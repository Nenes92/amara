/* Opt-in Web Push for the selected antiparasitic care program. */
(() => {
 'use strict';
 const storage='amara:care-push-v1', pendingKey='amara:care-push-pending',hour=8, zone='Europe/Rome';
 const handoff=new URLSearchParams(location.hash.slice(1)).get('amaraPair');
 if(handoff){try{pairing(handoff);sessionStorage.setItem(pendingKey,handoff);history.replaceState(history.state,'',location.pathname+location.search)}catch{}}
 const pending=()=>sessionStorage.getItem(pendingKey);
 const supported=()=>('Notification' in window)&&('PushManager' in window)&&('serviceWorker' in navigator);
 const read=()=>{try{return JSON.parse(localStorage.getItem(storage)||'null')}catch{return null}};
 const write=value=>value?localStorage.setItem(storage,JSON.stringify(value)):localStorage.removeItem(storage);
 let app, busy=false, changed=false, last='', lastSync=0;
 function pairing(link){
  let u;try{u=new URL(link.trim())}catch{}
  const params=u&&new URLSearchParams(u.hash.slice(1));
  const once=params?.get('once'),token=once||params?.get('key');
  if(!u||u.protocol!=='https:'||!/^amara-reminders\.[a-z0-9-]+\.workers\.dev$/i.test(u.hostname)||u.username||u.password||u.port||u.pathname!=='/'||u.search||!/^[-\w]{43}$/.test(token||''))throw Error('Collegamento privato di Vita di Amara non valido.');
  return {url:u.origin+'/',token,once:!!once};
 }
 async function request(config,body){
  const {url,token}=pairing(config.link);
  const authorization=config.credential||token;
  const response=await fetch(url,{method:'POST',headers:{Authorization:'Bearer '+authorization,'Content-Type':'application/json'},body:JSON.stringify(body),redirect:'error',signal:AbortSignal.timeout(15000)});
  const data=await response.json();
  if(!response.ok)throw Object.assign(Error(data.error||'Servizio promemoria non disponibile.'),{code:data.code});
  return data;
 }
 function snapshot(p){
  const task=app.task(p.plan);
  return {op:'save',owner:p.device,device:p.device,hour,zone,tasks:task?[task]:[]};
 }
 async function refresh(p, renew=false){
  if(!supported()||Notification.permission!=='granted')throw Error('Consenti le notifiche nel browser.');
  const registration=await navigator.serviceWorker.ready;
  const data=snapshot(p);
  let subscription=await registration.pushManager.getSubscription();
  async function subscribe(){
   const {publicKey}=await request(p,{op:'config',device:p.device});
   const key=Uint8Array.from(atob(publicKey.replace(/-/g,'+').replace(/_/g,'/').padEnd(Math.ceil(publicKey.length/4)*4,'=')),c=>c.charCodeAt(0));
   return registration.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:key});
  }
  if(renew&&subscription){await subscription.unsubscribe();subscription=null}
  subscription ||= await subscribe();
  try{await request(p,{...data,subscription:subscription.toJSON()})}
  catch(e){
   if(e.code!=='subscription-expired')throw e;
   await subscription.unsubscribe();
   subscription=await subscribe();
   await request(p,{...data,subscription:subscription.toJSON()});
  }
  last=JSON.stringify(data);lastSync=Date.now();
 }
 async function sync(){
  const p=read();
  if(!p||p.account!==app?.account()||!supported()||Notification.permission!=='granted'||!navigator.onLine)return;
  if(busy){changed=true;return}
  if(last===JSON.stringify(snapshot(p))&&Date.now()-lastSync<3600000)return;
  busy=true;
  try{await refresh(p);app.status('')}
  catch(e){app.status('Promemoria da sincronizzare. '+e.message)}
  finally{busy=false;if(changed){changed=false;void sync()}}
 }
 async function enable(plan, link){
  if(busy)throw Error('Sincronizzazione in corso. Riprova tra un attimo.');
  const account=app.account(),previous=read();
  if(!account||!supported())throw Error('Apri Vita di Amara in un browser che supporta le notifiche.');
  const connection=pairing(link);
  if(previous&&(previous.account!==account||pairing(previous.link).url!==connection.url))throw Error('Disattiva prima i promemoria già collegati su questo dispositivo.');
  busy=true;
  try{
   if(await Notification.requestPermission()!=='granted')throw Error('Consenti le notifiche nel browser.');
   const p=previous?{...previous,plan}:{account,plan,link,device:crypto.randomUUID()};
   if(!previous&&connection.once){
    const draft=JSON.parse(sessionStorage.getItem('amara:care-push-draft')||'null');
    if(draft?.link===link)p.device=draft.device;
    else sessionStorage.setItem('amara:care-push-draft',JSON.stringify({link,device:p.device}));
    const pairingResult=await request(p,{op:'pair',device:p.device});
    p.credential=pairingResult.credential;
    p.link=connection.url+'#key='+p.credential.split('.')[1];
   }
   await refresh(p);
   write(p);sessionStorage.removeItem(pendingKey);sessionStorage.removeItem('amara:care-push-draft');
  }finally{busy=false;if(changed){changed=false;void sync()}}
 }
 async function disable(){
  const p=read();
  if(!p||busy)return false;
  busy=true;
  try{
   const registration=await navigator.serviceWorker.ready;
   const subscription=await registration.pushManager.getSubscription();
   await subscription?.unsubscribe();
   try{await request(p,{op:'remove',device:p.device})}catch{}
   write(null);last='';return true;
  }finally{busy=false}
 }
 function init(callbacks){
  app=callbacks;
  window.addEventListener('online',()=>void sync());
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)void sync()});
  setInterval(()=>{if(!document.hidden)void sync()},60000);
 }
 window.AmaraCarePush={init,read,enable,disable,sync,pending};
})();
