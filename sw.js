const C='hanilan-v2',F=['/','/icon-192.png','/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).catch(()=>{}));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
if(r.method!=='GET'||u.origin!==location.origin||r.mode!=='navigate')return;
e.respondWith(fetch(r).then(x=>{const y=x.clone();caches.open(C).then(c=>c.put('/',y));return x}).catch(()=>caches.match('/')))});
self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{}}catch(x){d={body:e.data?e.data.text():''}}
const pr=String(d.tag||'').indexOf('price-')===0;
const go=pr?'fav':(d.url||'').indexOf('prof')>-1?'prof':'msg';
e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{
if(!pr&&l.some(c=>c.visibilityState==='visible'&&c.focused))return;
return self.registration.showNotification(d.title||'Han İlan',{body:d.body||'',icon:'/icon-192.png',badge:'/icon-192.png',tag:d.tag||'hanilan',renotify:true,data:{go}})}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const go=(e.notification.data&&e.notification.data.go)||'msg';
e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{for(const c of l){if('focus' in c){c.postMessage({go});return c.focus()}}return clients.openWindow('/#'+go)}))});
