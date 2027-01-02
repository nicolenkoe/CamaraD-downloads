(()=>{
 if(!/^https?:$/.test(location.protocol))return;
 const build='0.76-test';
 let pending=false;
 async function check(){
  if(pending||document.hidden)return;
  try{if(localStorage.getItem('camarad.webUpdates')==='off')return}catch{}
  pending=true;
  try{
   const response=await fetch('./release.json?ts='+Date.now(),{cache:'no-store',signal:AbortSignal.timeout(9000)});
   if(!response.ok)return;
   const {version}=await response.json();
   if(!/^\d+\.\d+(-test)?$/.test(version)||version.localeCompare(build,'en',{numeric:true})<=0)return;
   const dest=new URL(location.href);
   if(dest.searchParams.get('build')===version)return;
   dest.searchParams.set('build',version);
   const menu=document.querySelector('#choiceStep');
   if(menu?.getClientRects().length&&!document.querySelector('dialog[open]')&&!document.body.dataset.played){
    location.replace(dest.href);
   }else if(!document.querySelector('#updateReady')){
    const button=document.createElement('button');
    button.id='updateReady';
    button.style.cssText='position:fixed;top:10%;left:50%;transform:translateX(-50%);z-index:99999;background:#103549;color:white;padding:10px;border:1px solid #61cbd7;border-radius:12px';
    button.textContent='Доступна '+version+' · Обновить';
    button.onclick=()=>{if(confirm('Перезапустить игру? Несохранённые изменения могут пропасть.'))location.replace(dest.href);else button.remove()};
    document.body.append(button);
   }
  }catch{}finally{pending=false}
 }
 for(const event of ['pointerdown','keydown'])window.addEventListener(event,()=>document.body.dataset.played='1',{once:true,capture:true});
 check();setInterval(check,300000);document.addEventListener('visibilitychange',check);
})();
