/* Only opaque identifiers and dates leave the device, never care names, notes or doses. */
(function(root){
'use strict';
const DAY=86400000;
function tasks(records,now,careState){
 const rows=records.events,plans=records.plans,profile=records.profile;
 if(profile?.boarding?.startedAt)return [];
 const items=[];
 const add=(id,kind,at,expires)=>{if(/^[\w-]{1,120}$/.test(id)&&Number.isSafeInteger(at)&&Number.isSafeInteger(expires)&&expires>now&&expires>at&&at<=now+370*DAY)items.push({id,kind,at,expires})};
 function dateHour(t,delta=0){const d=new Date(t);d.setDate(d.getDate()+delta);d.setHours(8,0,0,0);return +d}
 for(const p of plans){
  const c=careState(p,now,rows);if(!c||!Number.isFinite(c.next)||c.next>c.end)continue;
  const parasite=/antiparass|advantix|frontline|bravecto|simparica|nexgard|zecc|pulci|seresto|pipett/i.test(p.name||'');
  if(parasite){const at=dateHour(c.next),before=dateHour(c.next,-1);add('due-'+p.id,'parasite',at,dateHour(c.next,1));add('before-'+p.id,'parasite-tomorrow',before,at)}
  else add('care-'+p.id,'care',c.next,Math.min(c.next+DAY,c.end+1));
 }
 const parasiteEvent=e=>e.type==='parasite'||e.type==='dose'&&/antiparass|advantix|frontline|bravecto|simparica|nexgard|zecc|pulci|seresto|pipett/i.test(e.data?.product||e.title||'');
 const product=e=>String(e.data?.product||e.title||'').trim().toLowerCase();
 for(const e of rows){const follow=e.data?.followup;if(typeof follow!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(follow))continue;const t=Date.parse(follow+'T12:00:00');if(!Number.isFinite(t))continue;
  const parasite=parasiteEvent(e);if(parasite&&rows.some(x=>x.id!==e.id&&parasiteEvent(x)&&product(x)===product(e)&&Date.parse(x.at)>Date.parse(e.at)&&Date.parse(x.at)<=now))continue;
  const at=dateHour(t);if(parasite){
   if(!items.some(x=>x.kind==='parasite'&&x.at===at))add('eventdue-'+e.id,'parasite',at,dateHour(t,1));
   if(!items.some(x=>x.kind==='parasite-tomorrow'&&x.at===dateHour(t,-1)))add('eventbefore-'+e.id,'parasite-tomorrow',dateHour(t,-1),at);
  }else{add('visit-'+e.id,'followup',at,dateHour(t,1));add('beforevisit-'+e.id,'followup-tomorrow',dateHour(t,-1),at)}
 }

 return items.sort((a,b)=>a.at-b.at||a.id.localeCompare(b.id)).slice(0,200);
}
let job=null,previous='',checked=0;
function connection(owner){try{const u=new URL(localStorage.getItem('myplants:push-free:'+owner)),code=new URLSearchParams(u.hash.slice(1)).get('key');return u.protocol==='https:'&&/^my-plants-reminders\.[a-z0-9-]+\.workers\.dev$/i.test(u.hostname)&&!u.port&&!u.username&&!u.password&&u.pathname==='/'&&!u.search&&/^[-\w]{43}$/.test(code||'')?{url:u.origin+'/',code}:null}catch{return null}}
async function publish(ctx,calculate){
 if(job||!ctx.current()||!navigator.onLine)return;
 const owner=localStorage.getItem('myplants-profile-session-v1'),c=connection(owner);if(!owner||!c)return;
 // Require the Plants profile to belong to the same authenticated account, not merely share a browser.
 if(!await ctx.plantAccountMatches(owner)||!ctx.current())return;
 const desired=tasks(ctx.records,Date.now(),calculate),key=JSON.stringify([ctx.uid,desired]);
 if(key===previous&&Date.now()-checked<300000)return;
 if(Date.now()-checked<15000)return;
 checked=Date.now();
 async function call(d){const r=await fetch(c.url,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+c.code},body:JSON.stringify(d),cache:'no-store',redirect:'error',signal:AbortSignal.timeout(15000)});if(!r.ok)throw Error('Servizio promemoria non disponibile');return r.json()}
 job=(async()=>{try{const old=(await call({op:'amara-calendar-state'})).calendar;if(!await ctx.verify()||!ctx.current())return;if(JSON.stringify(old?.tasks)!==JSON.stringify(desired))await call({op:'amara-calendar-write',revision:old?.revision||0,tasks:desired});if(ctx.current())previous=key}catch{}finally{job=null}})();await job;
}
root.AmaraReminders={tasks,publish};
})(typeof window==='undefined'?globalThis:window);
