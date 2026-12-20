// node apps/build-apps.js  -> apps/out/mobile (phone + iPad PWA) and apps/out/windows-src (Electron)
const fs=require('fs'),path=require('path');const R=path.join(__dirname,'..'),O=path.join(__dirname,'out');
const cp=(a,b)=>fs.cpSync(a,b,{recursive:true});fs.rmSync(O,{recursive:true,force:true});
const html=fs.readFileSync(path.join(R,'dist/CAMVERO-Reference.html'),'utf8');const ver=JSON.parse(fs.readFileSync(path.join(R,'content/changelog.json'),'utf8'))[0].v;
const PWA=`<link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icons/icon-32.png"><link rel="apple-touch-icon" href="icons/icon-180.png">
<meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"><meta name="apple-mobile-web-app-title" content="CAMVERO">
<script>if('serviceWorker' in navigator&&/^https?:/.test(location.protocol))addEventListener('load',()=>navigator.serviceWorker.register('sw.js'))</script>`;
// mobile (phone + iPad)
const M=path.join(O,'mobile');fs.mkdirSync(M,{recursive:true});
fs.writeFileSync(path.join(M,'index.html'),html.replace('<!--PWA-->',()=>PWA));
cp(path.join(R,'dist/remote'),path.join(M,'remote'));cp(path.join(__dirname,'icons'),path.join(M,'icons'));
fs.writeFileSync(path.join(M,'manifest.webmanifest'),JSON.stringify({name:'المونتاج · CAMVERO Montage',short_name:'المونتاج',description:'مرجع بريمير برو ودافنشي ريزولف',lang:'ar',dir:'rtl',start_url:'./index.html',scope:'./',display:'standalone',orientation:'any',background_color:'#0a0b0e',theme_color:'#0a0b0e',
 icons:[{src:'icons/icon-192.png',sizes:'192x192',type:'image/png'},{src:'icons/icon-512.png',sizes:'512x512',type:'image/png'},{src:'icons/icon-maskable-512.png',sizes:'512x512',type:'image/png',purpose:'maskable'}],
 shortcuts:[{name:'التحكم عن بعد',url:'./index.html#/remote'},{name:'الاختصارات',url:'./index.html#/keys'}]},null,1));
const files=['./','index.html','manifest.webmanifest',...fs.readdirSync(path.join(M,'icons')).map(f=>'icons/'+f)];
fs.writeFileSync(path.join(M,'sw.js'),`const V='camvero-ref-${ver}-${Date.now()}';const F=${JSON.stringify(files)};
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=V&&x.startsWith('camvero-ref')).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin||u.pathname.includes('/remote/'))return;
e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{const c=n.clone();caches.open(V).then(x=>x.put(e.request,c));return n})))});`);
// windows (Electron)
const W=path.join(O,'windows-src');fs.mkdirSync(path.join(W,'app'),{recursive:true});
fs.writeFileSync(path.join(W,'app/index.html'),html.replace('<!--PWA-->','<link rel="icon" href="icon.png">'));
cp(path.join(R,'dist/remote'),path.join(W,'app/remote'));fs.copyFileSync(path.join(__dirname,'icons/icon-512.png'),path.join(W,'app/icon.png'));
fs.writeFileSync(path.join(W,'package.json'),JSON.stringify({name:'camvero-reference',productName:'CAMVERO Montage',version:ver,main:'main.js',description:'المونتاج · CAMVERO Montage',author:'CAMVERO.BH'},null,1));
fs.copyFileSync(path.join(__dirname,'main.js'),path.join(W,'main.js'));
console.log('apps built',ver);
