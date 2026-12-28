/* قرآن كريم — قراء سودانية: PWA service worker */
var CACHE='quran-sudanese-v20';
var SHELL=['.','index.html','manifest.webmanifest','quran.js','tajweed.js','tafsir.js','nawawi.js','timings.js','hisn.js',
 'ScheherazadeNew-Regular.woff2','ScheherazadeNew-Bold.woff2',
 'icon-192.png','icon-512.png','icon-maskable-512.png','apple-touch-icon.png',
 'salli_ala_muhammad.mp3','friday_salawat.mp3','khatm_alzain.m4a',
 'reciter-ahmed.jpg','reciter-hajali.jpg','reciter-alzain.jpg','reciter-maher.jpg','reciter-nourin.jpg'];
self.addEventListener('install',function(e){
 e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(SHELL);})
  .then(function(){return self.skipWaiting();}));});
self.addEventListener('activate',function(e){
 e.waitUntil(caches.keys().then(function(ks){return Promise.all(
  ks.filter(function(k){return k!==CACHE;}).map(function(k){return caches.delete(k);}));
 }).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){
 var url=new URL(e.request.url);
 if(e.request.method!=='GET')return;
 if(url.origin!==self.location.origin)return; /* تلاوة archive.org: بث مباشر بالنت */
 if(e.request.headers.has('range'))return; /* طلبات Range للصوت: شبكة مباشرة، لا تخزين 206 */
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(function(hit){
  var net=fetch(e.request).then(function(res){
   if(res&&res.status===200){var copy=res.clone();
    caches.open(CACHE).then(function(c){c.put(e.request,copy);});}
   return res;}).catch(function(){return hit;});
  return hit||net;}));});
