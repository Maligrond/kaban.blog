// Astro replaces <head> during navigation, while imported modules stay cached.
// Reattach author-only styles before inserting controls on each new page.
export function ensureAuthorStyles(document,css){
  let style=document.head.querySelector('style[data-kaban-author-styles]');
  if(!style){
    style=document.createElement('style');
    style.setAttribute('data-kaban-author-styles','');
    document.head.append(style);
  }
  if(style.textContent!==css)style.textContent=css;
  return style;
}
