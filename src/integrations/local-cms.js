import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const require=createRequire(import.meta.url);
const endpoint='http://127.0.0.1:8081/api/v1';
async function localInfo(){
  let response;
  try {
    response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'info',params:{}}),signal:AbortSignal.timeout(700)});
  } catch {return null;}
  try {return await response.json();}catch{return {type:'unknown'};}
}
export async function startLocalCMS(directory,logger){
  const existing=await localInfo();
  if(existing){
    if(existing.repo!==basename(directory)||existing.type!=='local_fs')throw new Error('Порт 8081 занят другим редактором. Останови его и перезапусти npm run dev.');
    logger.info('Локальный редактор уже работает на 127.0.0.1:8081.');
    return async()=>{};
  }
  const env={...process.env,PORT:'8081',BIND_HOST:'127.0.0.1',MODE:'fs',GIT_REPO_DIRECTORY:directory,ORIGIN:''};
  // Use Decap's local-origin allowlist even if an unrelated shell set ORIGIN.
  const child=spawn(process.execPath,[require.resolve('decap-server')],{cwd:directory,env,stdio:['ignore','pipe','pipe']});
  let failure;
  child.once('error',error=>{failure=error;});
  child.stderr.on('data',()=>{});
  child.stdout.on('data',()=>{});
  const stopAtExit=()=>child.kill();
  process.once('exit',stopAtExit);
  const stop=async()=>{
    process.removeListener('exit',stopAtExit);
    if(child.exitCode!==null||child.signalCode!==null)return;
    await new Promise(resolve=>{
      const timer=setTimeout(()=>{child.kill('SIGKILL');resolve();},1500);
      child.once('exit',()=>{clearTimeout(timer);resolve();});child.kill();
    });
  };
  for(let attempt=0;attempt<40;attempt++){
    if(failure||child.exitCode!==null)break;
    const info=await localInfo();
    if(info?.repo===basename(directory)&&info.type==='local_fs'){
      logger.info('Локальный редактор запущен на 127.0.0.1:8081.');
      return stop;
    }
    if(info)break;
    await new Promise(resolve=>setTimeout(resolve,100));
  }
  await stop();
  throw new Error('Не удалось запустить локальный редактор. Проверь порт 8081 и запусти npm run cms.');
}

export default function localCMS(){
  let directory,stop;
  return {name:'kaban-local-cms',hooks:{
    'astro:config:setup':({config})=>{directory=fileURLToPath(config.root);},
    'astro:server:setup':async({logger})=>{
      try {stop=await startLocalCMS(directory,logger);}catch(error){logger.error(error.message);}
    },
    'astro:server:done':async()=>{await stop?.();},
  }};
}
