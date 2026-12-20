var V='renova-v4';
var FILES=['./','./index.html','./firebase-config.js','./calc.html','./walkaround.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./logo.jpg','./qr.svg',
'./forms/Renova_Free_Property_Survey.pdf','./forms/Renova_Classic_Care_Plan.pdf','./forms/Renova_Signature_Care_Plan.pdf','./forms/Renova_Platinum_Care_Plan.pdf','./docs/survey-1.jpg','./docs/survey-2.jpg','./docs/survey-3.jpg','./docs/classic-1.jpg','./docs/classic-2.jpg','./docs/classic-3.jpg','./docs/signature-1.jpg','./docs/signature-2.jpg','./docs/signature-3.jpg','./docs/platinum-1.jpg','./docs/platinum-2.jpg','./docs/platinum-3.jpg'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(FILES)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==V}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
// Network first (so updates arrive when there's signal), cache when offline
self.addEventListener('fetch',function(e){var u=new URL(e.request.url);if(e.request.method!=='GET'||(u.origin!==location.origin&&u.host!=='www.gstatic.com'))return;
 e.respondWith(fetch(e.request).then(function(r){if(r&&(r.ok||r.type==='opaque')){var cp=r.clone();caches.open(V).then(function(c){c.put(e.request,cp)})}return r}).catch(function(){return caches.match(e.request,{ignoreSearch:true}).then(function(m){return m||caches.match('./index.html')})}))});
