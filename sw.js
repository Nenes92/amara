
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
 try{
  const form=await request.formData();
  const files=form.getAll('media').filter(f=>f instanceof Blob&&f.size&&/^(image|video)\//.test(f.type));
  if(!files.length)return Response.redirect(new URL('index.html?shareError=empty',BASE).href,303);
  const id=crypto.randomUUID();
  await saveSharedFiles({id,files,createdAt:Date.now()});
  return Response.redirect(new URL('index.html?shared='+encodeURIComponent(id),BASE).href,303);
 }catch(e){return Response.redirect(new URL('index.html?shareError=failed',BASE).href,303);}
}

const CACHE='amara-shell-v41';
const BASE=new URL('./',self.location.href);
const FILES=['./','index.html','manifest.webmanifest?v=11','icon-192.svg?v=10','icon-512.svg?v=10'].map(p=>new URL(p,BASE).href);
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('amara-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',event=>{const request=event.request;const url=new URL(request.url);if(request.method==='POST'&&url.origin===BASE.origin&&url.pathname===new URL('share-inbox',BASE).pathname){event.respondWith(receiveSharedFiles(request));return;}if(request.method!=='GET'||url.origin!==BASE.origin||!url.pathname.startsWith(BASE.pathname))return;if(request.mode==='navigate'){event.respondWith(fetch(new Request(request,{cache:'no-cache'})).then(response=>{if(response.ok){const copy=response.clone();event.waitUntil(caches.open(CACHE).then(cache=>cache.put(new URL('index.html',BASE).href,copy)));}return response;}).catch(()=>caches.match(new URL('index.html',BASE).href)));return;}if(!FILES.includes(url.href))return;event.respondWith(fetch(new Request(request,{cache:'no-cache'})).then(response=>{if(response.ok){const copy=response.clone();event.waitUntil(caches.open(CACHE).then(cache=>cache.put(request,copy)));}return response;}).catch(()=>caches.match(request)));});