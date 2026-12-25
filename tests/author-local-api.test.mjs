import test from 'node:test';
import assert from 'node:assert/strict';

globalThis.location={hostname:'127.0.0.1'};
const {AuthorAPI}=await import('../src/scripts/author-api.js');

test('local login connects to the loopback filesystem backend',async()=>{
  globalThis.fetch=async(url,options)=>{
    assert.equal(url,'http://127.0.0.1:8081/api/v1');
    assert.equal(JSON.parse(options.body).action,'info');
    assert.ok(options.signal);
    return {ok:true,json:async()=>({repo:'kaban.blog',type:'local_fs'})};
  };
  await new AuthorAPI({type:'local'}).verify();
});

test('an absent or timed-out local backend gives actionable feedback instead of Failed to fetch',async()=>{
  for(const error of [new TypeError('Failed to fetch'),new DOMException('Timed out','TimeoutError')]){
    globalThis.fetch=async()=>{throw error;};
    await assert.rejects(new AuthorAPI({type:'local'}).verify(),/Нет соединения.*npm run dev.*npm run cms/);
  }
});

test('an HTTP failure is distinct from a network failure and grants no session',async()=>{
  globalThis.fetch=async()=>({ok:false});
  await assert.rejects(new AuthorAPI({type:'local'}).verify(),/не выполнил запрос/);
});

test('a local backend for another repository or git mode is rejected',async()=>{
  for(const info of [{repo:'other',type:'local_fs'},{repo:'kaban.blog',type:'local_git'}]){
    globalThis.fetch=async()=>({ok:true,json:async()=>info});
    await assert.rejects(new AuthorAPI({type:'local'}).verify(),/другой локальный репозиторий/);
  }
});
