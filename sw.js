
function cleanInstallName(value){return String(value||'').replace(/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g,'').trim().replace(/\s+/g,' ').slice(0,70);}
function namedManifest(name){
 const n=cleanInstallName(name);if(!n)return null;
 const manifest={"id":"./","name":"Amara","short_name":"Amara","lang":"it","description":"Diario personale del tuo cane","start_url":"./","scope":"./","display":"standalone","background_color":"#f3ead9","theme_color":"#f3ead9","icons":[{"src":"icon-192.svg?v=10","sizes":"192x192","type":"image/svg+xml","purpose":"any"},{"src":"icon-512.svg?v=10","sizes":"512x512","type":"image/svg+xml","purpose":"any maskable"}],"share_target":{"action":"./share-inbox","method":"POST","enctype":"multipart/form-data","params":{"files":[{"name":"media","accept":["image/*","video/*"]}]}}};
 const q='appName='+encodeURIComponent(n);
 manifest.name=n;manifest.short_name=n;manifest.start_url='./?'+q;
 manifest.share_target.action='./share-inbox?'+q;
 return manifest;
}
function namedManifestResponse(name){
 const data=namedManifest(name);
 return data?new Response(JSON.stringify(data),{headers:{'Content-Type':'application/manifest+json; charset=utf-8','Cache-Control':'no-store'}}):new Response('Invalid name',{status:400});
}


function saveSharedFiles(row){
 return new Promise((resolve,reject)=>{
  const r=indexedDB.open('amara-share-inbox-v1',1);
  r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains('shares'))r.result.createObjectStore('shares',{keyPath:'id'});};
  r.onerror=()=>reject(r.error);
  r.onsuccess=()=>{const db=r.result;try{
   const tx=db.transaction('shares','readwrite');tx.objectStore('shares').put(row);
   tx.oncomplete=()=>{db.close();resolve();};
   tx.onerror=tx.onabort=()=>{db.close();reject(tx.error);};
  }catch(e){db.close();reject(e);}};
 });
}
async function receiveSharedFiles(request){
 const name=cleanInstallName(new URL(request.url).searchParams.get('appName'));const suffix=name?'&appName='+encodeURIComponent(name):'';
 try{
  const form=await request.formData();
  const files=form.getAll('media').filter(f=>f instanceof Blob&&f.size&&/^(image|video)\//.test(f.type));
  if(!files.length)return Response.redirect(new URL('index.html?shareError=empty'+suffix,BASE).href,303);
  const id=crypto.randomUUID();
  await saveSharedFiles({id,files,createdAt:Date.now()});
  return Response.redirect(new URL('index.html?shared='+encodeURIComponent(id)+suffix,BASE).href,303);
 }catch(e){return Response.redirect(new URL('index.html?shareError=failed'+suffix,BASE).href,303);}
}

const CACHE='amara-shell-v201';
const BASE=new URL('./',self.location.href);
const FILES=['./','index.html','cloud-sync.js','care-push.js','manifest.webmanifest?v=12','icon-192.svg?v=10','icon-512.svg?v=10'].map(p=>new URL(p,BASE).href);
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('amara-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',event=>{const request=event.request;const url=new URL(request.url);if(request.method==='GET'&&url.origin===BASE.origin&&url.pathname===new URL('manifest.webmanifest',BASE).pathname&&url.searchParams.has('appName')){event.respondWith(Promise.resolve(namedManifestResponse(url.searchParams.get('appName'))));return;}if(request.method==='POST'&&url.origin===BASE.origin&&url.pathname===new URL('share-inbox',BASE).pathname){event.respondWith(receiveSharedFiles(request));return;}if(request.method!=='GET'||url.origin!==BASE.origin||!url.pathname.startsWith(BASE.pathname))return;if(request.mode==='navigate'){event.respondWith(fetch(new Request(request,{cache:'no-cache'})).then(response=>{if(response.ok){const copy=response.clone();event.waitUntil(caches.open(CACHE).then(cache=>cache.put(new URL('index.html',BASE).href,copy)));}return response;}).catch(()=>caches.match(new URL('index.html',BASE).href)));return;}if(!FILES.includes(url.href))return;event.respondWith(fetch(new Request(request,{cache:'no-cache'})).then(response=>{if(response.ok){const copy=response.clone();event.waitUntil(caches.open(CACHE).then(cache=>cache.put(request,copy)));}return response;}).catch(()=>caches.match(request)));});
self.addEventListener('push',event=>{
 let p;try{p=event.data?.json()}catch{return}
 if(!p||!['today','tomorrow'].includes(p.occasion)||!/^\d{4}-\d{2}-\d{2}$/.test(p.date)||typeof p.body!=='string')return;
 event.waitUntil(self.registration.showNotification('🛡️ Vita di Amara · Antiparassitario',{
  body:p.body,
  icon:new URL('icon-192.svg?v=10',BASE).href,
  tag:'amara-antiparasite-'+p.date+'-'+p.occasion,
  data:{type:'amara-care-reminder'}
 }));
});
self.addEventListener('notificationclick',event=>{
 if(event.notification.data?.type!=='amara-care-reminder')return;
 event.notification.close();
 event.waitUntil((async()=>{
  const clients=await self.clients.matchAll({type:'window',includeUncontrolled:true});
  const diary=clients.find(client=>client.url.startsWith(BASE.href)&&client.frameType!=='nested');
  if(diary){await diary.focus();diary.postMessage({type:'amara-care-reminder'});return}
  await self.clients.openWindow(new URL('./?care=antiparassitario',BASE).href);
 })());
});
