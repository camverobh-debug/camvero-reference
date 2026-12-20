(()=>{"use strict";
const C=window.CONTENT;const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const st={get:(k,d)=>{try{const v=localStorage.getItem('cv_'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem('cv_'+k,JSON.stringify(v))}catch(e){}}};
let lang=st.get('lang','ar'),theme=st.get('theme','dark'),prog=(window.parent!==window||window.uxpHost)?(new URLSearchParams(location.search).get('host')||(window.uxpHost?'pr':'dv')):st.get('prog','pr');
let favs=new Set(st.get('favs',[])),recent=st.get('recent',[]);
const en=()=>lang=='en',L=(a)=>Array.isArray(a)?(en()?a[1]??a[0]:a[0]):a;
const U={
home:['الرئيسية','Home'],ref:['المرجع','Reference'],tools:['الأدوات','Tools'],mine:['مساحتي','My space'],
search:['ابحث عن أداة، اختصار، مصطلح...','Search tools, shortcuts, terms...'],
heroT:['مرجعك الاحترافي في المونتاج والتلوين','Your professional reference for editing and color'],
heroP:['كل أداة في بريمير برو ودافنشي ريزولف: متى تستخدمها، كيف، اختصارها، وأخطاؤها الشائعة. افتح أي صفحة في أي وقت، بلا ترتيب ولا مدة.','Every tool in Premiere Pro and DaVinci Resolve: when to use it, how, its shortcut and common mistakes. Open any page any time, no order, no deadline.'],
browse:['تصفح المواضيع','Browse topics'],keysB:['لوحة الاختصارات','Shortcut map'],
entries:['صفحة مرجعية','reference pages'],shortcuts:['اختصار','shortcuts'],recipes:['وصفة مؤثرات','effect recipes'],terms:['مصطلح','terms'],
topics:['المواضيع','Topics'],topicsP:['كل موضوع يجمع أدواته في صفحات مستقلة','Each topic groups its tools into standalone pages'],
recent:['آخر ما فتحت','Recently opened'],favs:['المفضلة','Favorites'],all:['الكل','All'],
l1:['أساسي','Essential'],l2:['متوسط','Intermediate'],l3:['متقدم','Advanced'],
overview:['الفكرة','Overview'],steps:['الخطوات','Steps'],keysT:['الاختصارات','Shortcuts'],practice:['تطبيق عملي','Practice task'],mistakes:['أخطاء شائعة','Common mistakes'],
onpage:['في هذه الصفحة','On this page'],notes:['ملاحظاتي','My notes'],notesPh:['اكتب ملاحظاتك هنا، تُحفظ على جهازك','Write notes here, saved on this device'],related:['في نفس الموضوع','In this topic'],
prev:['السابق','Previous'],next:['التالي','Next'],fx:['وصفات المؤثرات','Effect recipes'],nodes:['ترتيب التلوين','Grade order'],presets:['إعدادات التصدير','Export presets'],
checks:['قوائم الفحص','Checklists'],tpl:['القوالب','Templates'],quiz:['اختبر نفسك','Test yourself'],compare:['بريمير أم دافنشي','Premiere vs Resolve'],glossary:['قاموس المصطلحات','Glossary'],
updates:['سجل التحديثات','Changelog'],noFav:['لم تضف شيئاً للمفضلة بعد. اضغط النجمة على أي صفحة.','No favorites yet. Tap the star on any page.'],
noRes:['لا نتائج. جرّب كلمة أخرى بالعربية أو الإنجليزية.','No results. Try another word in Arabic or English.'],
added:['أُضيفت للمفضلة','Added to favorites'],removed:['أُزيلت من المفضلة','Removed from favorites'],copied:['نُسخ','Copied'],copy:['نسخ','Copy'],
kbHelp:['اضغط Ctrl أو Shift أو Alt لتغيير الطبقة، ثم اضغط أي مفتاح مضاء لترى ما يفعله.','Toggle Ctrl, Shift or Alt to change the layer, then click any lit key to see what it does.'],
allKeys:['كل الاختصارات','All shortcuts'],task:['المهمة','Task'],where:['أين تجدها','Where'],whenPr:['اختر بريمير عندما','Choose Premiere when'],whenDv:['اختر دافنشي عندما','Choose Resolve when'],
round:['سير العمل المشترك: مونتاج في بريمير وتلوين في دافنشي','Shared workflow: edit in Premiere, grade in Resolve'],
show:['أظهر الإجابة','Show answer'],level:['المستوى','Level'],ver:['الإصدار','Version'],both:['كلاهما','Both'],
pages:['صفحات','pages'],reset:['إعادة','Reset'],download:['تنزيل','Download'],menu:['القائمة','Menu'],
noteSaved:['حُفظت الملاحظة','Note saved'],ofProg:['في','in'],fxP:['خطوات مختصرة لمؤثرات جاهزة يطلبها العملاء','Short steps for effects clients ask for'],
nodesP:['الترتيب الذي يمنع تعارض التعديلات ويحافظ على جودة الصورة','The order that prevents conflicts and protects image quality'],
presetsP:['إعدادات مجربة لكل منصة','Tested settings per platform'],checksP:['قبل البدء، أثناء التلوين، وقبل التسليم','Before starting, while grading, and before delivery'],
tplP:['هياكل جاهزة للنسخ أو التنزيل','Ready structures to copy or download'],quizP:['أسئلة سريعة للمراجعة الذاتية، بلا درجات','Quick self-review questions, no scores'],
glP:['المصطلحات بالعربية والإنجليزية مع تعريف مختصر','Terms in Arabic and English with short definitions'],
cmpP:['أين تجد كل شيء في البرنامجين، ومتى تختار كل واحد','Where everything lives in each app, and when to pick each'],
keysP:['خريطة تفاعلية لاختصارات البرنامج','Interactive map of the app shortcuts'],
chg:['تغيير الصورة','Change image'],practiceH:['تطبيق حي','Live practice'],walkT:['شروحات مصوّرة من جهازك','Recorded walkthroughs'],labT:['مختبر التلوين','Color lab'],exT:['أمثلة قبل وبعد','Before & after'],toolsT:['أدوات عملية','Practical tools'],drillT:['مدرّب الاختصارات','Shortcut trainer'],
rc:['التحكم عن بعد','Remote control'],rcP:['تحكم كامل بالكمبيوتر من الجوال أو الآيباد أو من كمبيوتر آخر، عبر الإنترنت: بث الشاشة، الماوس، لوحة المفاتيح، ولوحات أزرار بريمير ودافنشي.','Full control of your computer from a phone, iPad or another computer, over the internet: live screen, mouse, keyboard, and Premiere and Resolve button panels.'],
rcOpen:['افتح واجهة التحكم','Open remote control'],rcUrl:['رابط واجهة التحكم','Remote control link'],rcUrlP:['الصق رابط واجهة التحكم هنا مرة واحدة، ويُحفظ على هذا الجهاز.','Paste the remote control link here once; it is saved on this device.'],
rcSave:['حفظ الرابط','Save link'],rcNoUrl:['أضف رابط واجهة التحكم أولاً','Add the remote control link first'],rcSteps:['طريقة التشغيل','How to start'],
rc1:['على الكمبيوتر الذي تريد التحكم به: شغّل برنامج CAMVERO Remote.exe.','On the computer you want to control: run CAMVERO Remote.exe.'],
rc2:['سيظهر في البرنامج رمز QR ورمز دخول من 6 أرقام.','The app shows a QR code and a 6-digit access code.'],
rc3:['من الجوال أو الآيباد: امسح رمز QR، أو اضغط «افتح واجهة التحكم» هنا واكتب الرمز.','From the phone or iPad: scan the QR code, or tap Open remote control here and type the code.'],
rc4:['من كمبيوتر آخر: افتح CAMVERO Remote عليه واختر «التحكم بجهاز آخر».','From another computer: open CAMVERO Remote there and choose Control another device.'],
rcSafe:['الأمان','Security'],rcS1:['الاتصال مشفّر من طرف إلى طرف.','The connection is end-to-end encrypted.'],rcS2:['خمس محاولات خاطئة للرمز تقفل الدخول خمس دقائق.','Five wrong codes lock access for five minutes.'],rcS3:['اقطع أي اتصال فوراً بالاختصار Ctrl+Alt+Shift+Q على الكمبيوتر.','Cut any connection instantly with Ctrl+Alt+Shift+Q on the computer.'],
rcSaved:['حُفظ الرابط','Link saved'],rcPc:['من هذا الكمبيوتر','From this computer'],rcId:['رقم الجهاز (10 أحرف)','Device ID (10 chars)'],rcGo:['اتصال مباشر','Connect'],rcBad:['اكتب رقم الجهاز ورمز الدخول من 6 أرقام','Enter the device ID and the 6-digit code'],
rcUrlP2:['اتركه فارغاً لاستخدام النسخة المرفقة مع المرجع (مجلد remote بجانب الملف).','Leave empty to use the copy bundled with the reference (the remote folder next to the file).'],rst:['الصورة الأصلية','Original image'],imgSaved:['حُفظت الصورة على هذا الجهاز','Image saved on this device'],imgReset:['عادت الصورة الأصلية','Original image restored'],
imgErr:['تعذر فتح هذه الصورة','Could not open this image'],myImgs:['صوري','My images'],
myImgsP:['غيّر صورة الواجهة وكل موضوع من مكان واحد. لتغيير صورة صفحة معينة اضغط زر الكاميرا على غلافها أو بطاقتها. الصور تُحفظ على هذا الجهاز فقط.','Change the hero and every topic image in one place. To change a single page image, use the camera button on its cover or card. Images are saved on this device only.'],
heroImg:['صورة الواجهة','Hero image'],custom:['صور مخصصة','custom images'],resetAll:['إعادة كل الصور الأصلية','Restore all original images'],pageImgs:['صفحات بصور مخصصة','Pages with custom images']};
const u=k=>U[k]?L(U[k]):k;
const PROGN={pr:'Premiere Pro',dv:'DaVinci Resolve'};
/* icons */
const IC={home:'<path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z"/>',search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',moon:'<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',kb:'<rect x="2" y="6" width="20" height="13" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 15h10"/>',
folder:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12"/>',
layers:'<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',wand:'<path d="m15 4 1.5 3L20 8.5 16.5 10 15 13l-1.5-3L10 8.5 13.5 7zM4 20l9-9"/>',target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
nodes:'<rect x="3" y="4" width="6" height="5" rx="1"/><rect x="15" y="4" width="6" height="5" rx="1"/><rect x="9" y="15" width="6" height="5" rx="1"/><path d="M9 6.5h6M6 9v3.5h6V15M18 9v3.5h-6"/>',
type:'<path d="M5 6V4h14v2M12 4v16M9 20h6"/>',wave:'<path d="M3 12h2l2-6 3 14 3-10 2 6 2-4h4"/>',palette:'<path d="M12 3a9 9 0 1 0 0 18c1.2 0 2-.8 2-2 0-1.4-1-1.6-1-3 0-1.1.9-2 2-2h2a4 4 0 0 0 4-4c0-3.9-4-7-9-7z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7.5" r="1"/>',
download:'<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>',check:'<path d="M4 12l5 5L20 6"/>',list:'<path d="M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01"/>',book:'<path d="M4 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-6a3 3 0 0 0-3 3"/><path d="M20 4v14h-7"/>',
cmp:'<path d="M8 3v18M16 3v18M3 8h5M16 16h5M3 16h5M16 8h5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',chev:'<path d="m9 6 6 6-6 6"/>',chevl:'<path d="m15 6-6 6 6 6"/>',
file:'<path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4"/>',quiz:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.7M12 17h.01"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
alert:'<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17h.01"/>',bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',note:'<path d="M4 4h16v12l-4 4H4z"/><path d="M16 20v-4h4"/>',menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',film:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/>',
cam:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',remote:'<rect x="2" y="4" width="14" height="10" rx="1.5"/><path d="M6 18h6M9 14v4"/><rect x="17" y="9" width="5" height="11" rx="1.2"/><path d="M19.5 17.5h.01"/>',spark:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>'};
const ic=(n,c='')=>`<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true">${IC[n]||''}</svg>`;
const TIC={base:'folder',edit:'scissors',trans:'layers',fx:'wand',mask:'target',fusion:'nodes',text:'type',audio:'wave',color:'palette',out:'download'};
const TG={base:'linear-gradient(135deg,#202633,#0c0e13)',edit:'linear-gradient(135deg,#0f3a3a,#0a1214)',trans:'linear-gradient(135deg,#2a2160,#0d0b1a)',fx:'linear-gradient(135deg,#5a1e14,#120806)',mask:'linear-gradient(135deg,#4a3a0c,#120e04)',fusion:'linear-gradient(135deg,#3b1a55,#0e0714)',text:'linear-gradient(135deg,#4a1838,#12060e)',audio:'linear-gradient(135deg,#0c3448,#050e14)',color:'linear-gradient(120deg,#0d2b66 0%,#5b1c58 50%,#7a3d0c 100%)',out:'linear-gradient(135deg,#123d1c,#050f07)'};
/* data */
const E=C.entries,EID=Object.fromEntries(E.map(e=>[e.id,e]));
const T=id=>(C.topics[prog]||[]).find(t=>t.id==id);
const topicName=(p,id)=>{const t=(C.topics[p]||[]).find(t=>t.id==id);return t?(en()?t.en:t.ar):id};
const tx=(e)=>en()&&e.en&&e.en.t?e.en:e.ar;
const ofProg=p=>E.filter(e=>e.prog==p);
const b64u=d=>{try{const[h,b]=d.split(',');const bin=atob(b),a=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)a[i]=bin.charCodeAt(i);return URL.createObjectURL(new Blob([a],{type:h.slice(5).split(';')[0]}))}catch(e){return d}};
for(const k in (C.media||{})){const m=C.media[k];for(const f of ['img','v'])if(m[f]&&m[f].startsWith('data:'))m[f]=b64u(m[f])}
if(C.media&&C.media.pool)C.media.pool.list=C.media.pool.list.map(b64u);
const hsh=s=>{let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))>>>0;return h};
const POOL=(C.media&&C.media.pool&&C.media.pool.list)||[];
const OVR={};let DB=null;
const idb=()=>new Promise(r=>{try{const q=indexedDB.open('camvero',1);q.onupgradeneeded=()=>q.result.createObjectStore('img');q.onsuccess=()=>r(DB=q.result);q.onerror=()=>r(null)}catch(e){r(null)}});
const idbAll=async()=>{if(!DB)return;await new Promise(r=>{const tx=DB.transaction('img','readonly'),os=tx.objectStore('img'),c=os.openCursor();c.onsuccess=()=>{const k=c.result;if(k){OVR[k.key]=URL.createObjectURL(k.value);k.continue()}else r()};c.onerror=()=>r()})};
const idbPut=(k,v)=>new Promise(r=>{if(!DB)return r();const tx=DB.transaction('img','readwrite');v==null?tx.objectStore('img').delete(k):tx.objectStore('img').put(v,k);tx.oncomplete=r;tx.onerror=r});
const shrink=f=>new Promise((res,rej)=>{const u=URL.createObjectURL(f),im=new Image();im.onload=()=>{const sc=Math.min(1,1920/im.width);const c=document.createElement('canvas');c.width=Math.round(im.width*sc);c.height=Math.round(im.height*sc);c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);c.toBlob(b=>b?res(b):rej(),'image/jpeg',.86)};im.onerror=()=>{URL.revokeObjectURL(u);rej()};im.src=u});
let chgKey=null;const fin=document.createElement('input');fin.type='file';fin.accept='image/*';fin.hidden=true;document.body.appendChild(fin);
fin.addEventListener('change',async()=>{const f=fin.files[0];fin.value='';if(!f||!chgKey)return;try{const b=await shrink(f);await idbPut(chgKey,b);if(OVR[chgKey])URL.revokeObjectURL(OVR[chgKey]);OVR[chgKey]=URL.createObjectURL(b);toast(u('imgSaved'));shell();rerender()}catch(e){toast(u('imgErr'))}});
const chgBtn=(k,cls='')=>`<span class="chgw ${cls}"><button class="chg" data-chg="${esc(k)}" title="${u('chg')}" aria-label="${u('chg')}">${ic('cam')}<span>${u('chg')}</span></button>${OVR[k]?`<button class="chg r" data-rst="${esc(k)}" title="${u('rst')}" aria-label="${u('rst')}">${ic('clock')}</button>`:''}</span>`;
const media=id=>{if(OVR[id])return{img:OVR[id]};if(!C.media)return null;if(C.media[id]&&id!='pool')return C.media[id];if(/^(hero|topic):/.test(id))return null;return POOL.length?{img:POOL[hsh(id)%POOL.length]}:null};
const tcOf=(i)=>{const s=(i*137)%3600;return `00:${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}:${String((i*7)%25).padStart(2,'0')}`};
/* shell */
function shell(){document.documentElement.lang=lang;document.documentElement.dir=en()?'ltr':'rtl';document.documentElement.dataset.theme=theme;document.body.classList.toggle('dv',prog=='dv');
$('#top').innerHTML=`<button class="ib mb" id="mnu" aria-label="${u('menu')}">${ic('menu')}</button>
<a class="brand" href="#/"><span class="mk">${ic('film')}</span><span>CAMVERO<small>${en()?'MONTAGE':'المونتاج'}</small></span></a>
<div class="seg" role="tablist">${['pr','dv'].map(p=>`<button data-prog="${p}" class="${prog==p?'on':''}"><i class="dot" style="background:var(--${p})"></i><span>${PROGN[p]}</span><em>${p=='pr'?'Pr':'DaVinci'}</em></button>`).join('')}</div>
<button class="sbtn" id="sopen">${ic('search')}<span>${u('search')}</span><kbd>Ctrl K</kbd></button>
<a class="ib rcb" href="#/remote" title="${u('rc')}" aria-label="${u('rc')}">${ic('remote')}</a>
<button class="ib" id="lang" title="English / العربية">${ic('globe')}</button>
<button class="ib" id="theme" title="Theme">${ic(theme=='dark'?'sun':'moon')}</button>`;
const tp=C.topics[prog]||[];
$('#side').innerHTML=`<a class="nav" href="#/" data-r="/">${ic('home')}${u('home')}</a>
<a class="nav" href="#/favs" data-r="/favs">${ic('star')}${u('favs')}<span class="c">${favs.size||''}</span></a>
<a class="nav" href="#/remote" data-r="/remote">${ic('remote')}${u('rc')}</a>
<a class="nav" href="#/imgs" data-r="/imgs">${ic('cam')}${u('myImgs')}<span class="c">${Object.keys(OVR).length||''}</span></a>
<h6>${u('ref')} · ${PROGN[prog]}</h6>
${tp.map(t=>`<a class="nav" href="#/t/${t.id}" data-r="/t/${t.id}">${ic(TIC[t.id]||'folder')}${esc(en()?t.en:t.ar)}<span class="c">${E.filter(e=>e.prog==prog&&e.topic==t.id).length}</span></a>`).join('')}
<h6>${u('tools')}</h6>
<a class="nav" href="#/keys" data-r="/keys">${ic('kb')}${u('keysT')}</a>
<a class="nav" href="#/fx" data-r="/fx">${ic('wand')}${u('fx')}</a>
<a class="nav" href="#/nodes" data-r="/nodes">${ic('nodes')}${u('nodes')}</a>
<a class="nav" href="#/presets" data-r="/presets">${ic('download')}${u('presets')}</a>
<a class="nav" href="#/checks" data-r="/checks">${ic('check')}${u('checks')}</a>
<a class="nav" href="#/tpl" data-r="/tpl">${ic('file')}${u('tpl')}</a>
<a class="nav" href="#/quiz" data-r="/quiz">${ic('quiz')}${u('quiz')}</a>
<h6>${u('practiceH')}</h6>
<a class="nav" href="#/walk" data-r="/walk">${ic('film')}${u('walkT')}</a>
<a class="nav" href="#/lab" data-r="/lab">${ic('palette')}${u('labT')}</a>
<a class="nav" href="#/examples" data-r="/examples">${ic('layers')}${u('exT')}</a>
<a class="nav" href="#/tools" data-r="/tools">${ic('bolt')}${u('toolsT')}</a>
<a class="nav" href="#/drill" data-r="/drill">${ic('kb')}${u('drillT')}</a>
<h6>${u('both')}</h6>
<a class="nav" href="#/compare" data-r="/compare">${ic('cmp')}${u('compare')}</a>
<a class="nav" href="#/glossary" data-r="/glossary">${ic('book')}${u('glossary')}</a>
<a class="nav" href="#/updates" data-r="/updates">${ic('clock')}${u('updates')}</a>`;
markNav()}
function markNav(){const r=location.hash.slice(1)||'/';$$('.side .nav').forEach(a=>{const d=a.dataset.r;a.classList.toggle('on',d=='/'?r=='/':r.startsWith(d)||(r.startsWith('/e/')&&EID[r.slice(3)]&&d=='/t/'+EID[r.slice(3)].topic))})}
/* components */
function thumb(e,i){const m=media(e.id);const g=TG[e.topic]||TG.base;const op='';
return `<span class="thumb">${m?(m.v?`<video src="${esc(m.v)}" poster="${esc(m.img||'')}" muted loop playsinline preload="none"></video>`:`<img src="${esc(m.img)}" alt="" loading="lazy" style="${op}">`):`<span class="ph" style="--g:${g}"></span><span class="gi">${ic(TIC[e.topic]||'film')}</span>`}
<span class="pg">${e.prog=='pr'?'PR':'DR'}</span><span class="tc">${tcOf(i+1)}</span></span>`}
function card(e,i){const t=tx(e);return `<div class="card fade">${chgBtn(e.id,'tl')}<button class="fav ${favs.has(e.id)?'on':''}" data-fav="${e.id}" aria-label="${u('favs')}">${ic('star')}</button>
<a href="#/e/${e.id}">${thumb(e,i)}</a><a class="bd" href="#/e/${e.id}"><h3>${esc(t.t)}</h3><p>${esc(t.g)}</p>
<span class="meta"><span class="chip l${e.level}">${u('l'+e.level)}</span><span>${esc(topicName(e.prog,e.topic))}</span>${e.keys&&e.keys.length?`<span>· ${e.keys.length} ${ic('kb')}</span>`:''}</span></a></div>`}
const ruler=()=>`<div class="ruler">${Array.from({length:40},(_,i)=>`<i data-t="00:00:${String(i).padStart(2,'0')}:00"></i>`).join('')}</div>`;
function ph(title,lead,crumb){return `${crumb?`<div class="crumb">${crumb}</div>`:''}<div class="ph1"><div><h1>${title}</h1>${lead?`<p class="lead">${lead}</p>`:''}</div></div>`}
/* pages */
const P={};
P.home=()=>{const es=ofProg(prog),tp=C.topics[prog];const lib=C.lib;const hm=media('hero:'+prog);
const rc=recent.map(id=>EID[id]).filter(Boolean).slice(0,4);const fv=[...favs].map(id=>EID[id]).filter(Boolean).slice(0,4);
return `<section class="hero fade" ${hm?`data-img style="background-image:url('${esc(hm.img)}')"`:''}><div class="lb t"></div>${chgBtn('hero:'+prog,'hb')}<div class="hud"><span class="rec">REC</span><span>${PROGN[prog].toUpperCase()} · 4K · 23.976</span></div>
<div><h1>${u('heroT')}</h1><p>${u('heroP')}</p><div class="acts"><a class="btn p" href="#/t/${tp[0].id}">${ic('film')}${u('browse')}</a><a class="btn" href="#/keys">${ic('kb')}${u('keysB')}</a><button class="btn" data-s>${ic('search')}${u('search').split(/[,،]/)[0]}</button></div>${ruler()}</div></section>
<div class="stats"><div><b>${es.length}</b><span>${u('entries')}</span></div><div><b>${lib.keys[prog].length}</b><span>${u('shortcuts')}</span></div><div><b>${lib.fx[prog].length}</b><span>${u('recipes')}</span></div><div><b>${C.glossary.length}</b><span>${u('terms')}</span></div></div>
${rc.length?`<div class="sh"><div><h2>${u('recent')}</h2></div></div><div class="grid">${rc.map(card).join('')}</div>`:''}
<div class="sh"><div><h2>${u('topics')}</h2><p>${u('topicsP')}</p></div></div>
<div class="tgrid">${tp.map(t=>`<a class="topic fade" href="#/t/${t.id}" ${media('topic:'+t.id)?`style="--ti:url('${media('topic:'+t.id).img}')"`:''}><span class="ic">${ic(TIC[t.id]||'folder')}</span><span><b>${esc(en()?t.en:t.ar)}</b><small>${es.filter(e=>e.topic==t.id).length} ${u('pages')}</small></span>${chgBtn('topic:'+t.id,'tl')}</a>`).join('')}</div>
${fv.length?`<div class="sh"><div><h2>${u('favs')}</h2></div><a href="#/favs">${u('all')}</a></div><div class="grid">${fv.map(card).join('')}</div>`:''}
<div class="sh"><div><h2>${topicName(prog,'color')}</h2></div><a href="#/t/color">${u('all')}</a></div><div class="grid">${es.filter(e=>e.topic=='color').slice(0,8).map(card).join('')}</div>`};
let lvF=0;
P.t=(id)=>{const es=ofProg(prog).filter(e=>e.topic==id);if(!es.length)return P.home();const f=lvF?es.filter(e=>e.level==lvF):es;
const tm=media('topic:'+id);return `<div class="crumb"><a href="#/">${u('home')}</a>${ic(en()?'chev':'chevl')}<span>${esc(topicName(prog,id))}</span></div><section class="tban fade" style="${tm?`--ti:url('${esc(tm.img)}')`:`--tg:${TG[id]||TG.base}`}">${chgBtn('topic:'+id,'hb')}<div><span class="ic">${ic(TIC[id]||'folder')}</span><h1>${esc(topicName(prog,id))}</h1><p>${es.length} ${u('pages')} · ${PROGN[prog]}</p></div></section>`+
`<div class="filters">${[0,1,2,3].map(l=>`<button data-lv="${l}" class="${lvF==l?'on':''}">${l?u('l'+l):u('all')} <span class="mono">${l?es.filter(e=>e.level==l).length:es.length}</span></button>`).join('')}</div>
<div class="grid">${f.map(card).join('')}</div>`};
P.e=(id)=>{const e=EID[id];if(!e)return P.home();if(e.prog!=prog){prog=e.prog;st.set('prog',prog);shell()}
recent=[id,...recent.filter(x=>x!=id)].slice(0,12);st.set('recent',recent);
const t=tx(e),sib=E.filter(x=>x.prog==e.prog&&x.topic==e.topic),ix=sib.indexOf(e),pv=sib[ix-1],nx=sib[ix+1];const m=media(e.id);
const keys=(e.keys||[]).map(k=>`<tr><td><kbd>${esc(k[0])}</kbd></td><td>${esc(en()?k[2]||k[1]:k[1])}</td></tr>`).join('');
const sec=[['ov','overview','info'],['st','steps','list'],keys?['ky','keysT','kb']:null,t.x?['pr','practice','bolt']:null,t.w&&t.w.length?['mi','mistakes','alert']:null].filter(Boolean);
return `<div class="crumb"><a href="#/">${u('home')}</a>${ic(en()?'chev':'chevl')}<a href="#/t/${e.topic}">${esc(topicName(e.prog,e.topic))}</a>${ic(en()?'chev':'chevl')}<span>${esc(t.t)}</span></div>
<div class="ent"><article class="fade"><div class="cover">${chgBtn(e.id,'hb')}${m?`<img src="${esc(m.img)}" alt="" style="width:100%;height:100%;object-fit:cover;object-position:50% 28%"><div class="ph" style="background:linear-gradient(0deg,rgba(0,0,0,.55),transparent 60%)"></div>`:`<div class="ph" style="background:${TG[e.topic]||TG.base}"></div>`}
<div class="tl">${Array.from({length:9},(_,i)=>`<i style="--w:${[3,2,4,1,3,2,5,2,3][i]}"></i>`).join('')}<i class="ph2"></i>${Array.from({length:5},(_,i)=>`<i style="--w:${[2,3,1,4,2][i]}"></i>`).join('')}</div></div>
<div class="ph1"><div><h1>${esc(t.t)}</h1><p class="lead">${esc(t.g)}</p></div>
<button class="btn" data-fav="${e.id}">${ic('star')}${favs.has(e.id)?u('removed').split(' ')[0]:u('favs')}</button></div>
<div class="filters" style="margin-top:-4px"><span class="chip l${e.level}">${u('l'+e.level)}</span><span class="chip">${esc(e.ver||PROGN[e.prog])}</span><span class="chip">${esc(topicName(e.prog,e.topic))}</span></div>
<section class="blk" id="ov"><h2>${ic('info')}${u('overview')}</h2>${(t.p||[]).map(p=>`<p>${esc(p)}</p>`).join('')}</section>
<section class="blk" id="st"><h2>${ic('list')}${u('steps')}</h2><ol class="steps">${(t.s||[]).map(s=>`<li>${esc(s)}</li>`).join('')}</ol></section>
${(window.CV?.hooks.entry||[]).map(f=>f(e)).join('')}
${keys?`<section class="blk" id="ky"><h2>${ic('kb')}${u('keysT')}</h2><table class="kt">${keys}</table></section>`:''}
${t.x?`<section class="blk task" id="pr"><h2>${ic('bolt')}${u('practice')}</h2><p>${esc(t.x)}</p></section>`:''}
${t.w&&t.w.length?`<section class="blk" id="mi"><h2>${ic('alert')}${u('mistakes')}</h2><ul class="warn">${t.w.map(w=>`<li>${esc(w)}</li>`).join('')}</ul></section>`:''}
<div class="pn">${pv?`<a href="#/e/${pv.id}"><small>${u('prev')}</small>${esc(tx(pv).t)}</a>`:'<span></span>'}${nx?`<a href="#/e/${nx.id}"><small>${u('next')}</small>${esc(tx(nx).t)}</a>`:''}</div></article>
<aside class="aside"><div class="blk toc"><h4>${u('onpage')}</h4>${sec.map(s=>`<a href="#" data-go="${s[0]}">${u(s[1])}</a>`).join('')}</div>
<div class="blk"><h4>${u('notes')}</h4><textarea id="note" data-id="${e.id}" placeholder="${u('notesPh')}">${esc(st.get('note_'+e.id,''))}</textarea></div>
<div class="blk rel"><h4>${u('related')}</h4>${sib.filter(x=>x!=e).slice(0,7).map(x=>`<a href="#/e/${x.id}">${ic(TIC[x.topic]||'film')}${esc(tx(x).t)}</a>`).join('')}</div></aside></div>`};
const RC_DEFAULT=C.remoteUrl||'';const RC_LOCAL='remote/index.html';
const rcBase=()=>st.get('rcurl','')||RC_DEFAULT||RC_LOCAL;
P.remote=()=>{return ph(u('rc'),'')+`<div class="rcgrid"><section class="blk rch fade"><div class="rcv">${ic('remote')}</div><div><h2 style="margin:0 0 6px">${u('rc')}</h2><p style="color:var(--mu);margin:0 0 16px">${u('rcP')}</p>
<div class="filters" style="margin:0"><button class="btn p" data-rcopen>${ic('remote')}${u('rcOpen')}</button><button class="btn" data-rcpc>${ic('kb')}${u('rcPc')}</button></div>
<div class="filters" style="margin:14px 0 0"><input id="rcid" class="inp" dir="ltr" placeholder="${u('rcId')}" maxlength="14" style="max-width:220px"><input id="rcpin" class="inp" dir="ltr" placeholder="PIN" maxlength="6" inputmode="numeric" style="max-width:120px"><button class="btn" data-rcgo>${u('rcGo')}</button></div></div></section>
<section class="blk fade"><h2>${ic('list')}${u('rcSteps')}</h2><ol class="steps">${['rc1','rc2','rc3','rc4'].map(k=>`<li>${u(k)}</li>`).join('')}</ol></section>
<section class="blk fade"><h2>${ic('alert')}${u('rcSafe')}</h2><ul class="okl">${['rcS1','rcS2','rcS3'].map(k=>`<li>${u(k)}</li>`).join('')}</ul></section>
<section class="blk fade"><h2>${ic('globe')}${u('rcUrl')}</h2><p style="color:var(--mu)">${u('rcUrlP')} ${u('rcUrlP2')}</p><div class="filters" style="margin:0"><input id="rcurl" class="inp" dir="ltr" placeholder="https://..." value="${esc(st.get('rcurl',''))}"><button class="btn" data-rcsave>${u('rcSave')}</button></div></section></div>`};
P.imgs=()=>{const slots=[['hero:pr',u('heroImg')+' · Premiere Pro'],['hero:dv',u('heroImg')+' · DaVinci Resolve'],...[...new Map([...C.topics.pr,...C.topics.dv].map(t=>[t.id,t])).values()].map(t=>['topic:'+t.id,en()?t.en:t.ar])];
const pages=E.filter(e=>OVR[e.id]);const n=Object.keys(OVR).length;
return ph(u('myImgs'),u('myImgsP'))+`<div class="filters"><span class="chip">${n} ${u('custom')}</span>${n?`<button class="btn" data-rstall>${u('resetAll')}</button>`:''}</div>
<div class="grid">${slots.map(([k,n])=>{const m=media(k);return `<div class="card fade">${chgBtn(k,'tl')}<span class="thumb">${m?`<img src="${esc(m.img)}" alt="">`:`<span class="ph"></span>`}</span><div class="bd"><h3>${esc(n)}</h3>${OVR[k]?`<span class="meta"><span class="chip l1">${u('custom').replace(/s$/,'')}</span></span>`:''}</div></div>`}).join('')}</div>
${pages.length?`<div class="sh"><h2>${u('pageImgs')}</h2></div><div class="grid">${pages.map(card).join('')}</div>`:''}`};
P.favs=()=>{const f=[...favs].map(id=>EID[id]).filter(Boolean);return ph(u('favs'),'')+(f.length?`<div class="grid">${f.map(card).join('')}</div>`:`<div class="empty">${u('noFav')}</div>`)};
/* keyboard */
const ROWS=[[['Esc',1.5],'F1','F2','F3','F4','F5','F6','F7','F8','F9','F10','F11','F12'],['`','1','2','3','4','5','6','7','8','9','0','-','=',['Backspace',2]],[['Tab',1.5],'Q','W','E','R','T','Y','U','I','O','P','[',']',['\\',1.5]],[['Caps',1.8],'A','S','D','F','G','H','J','K','L',';',"'",['Enter',2.2]],[['Shift',2.4],'Z','X','C','V','B','N','M',',','.','/',['Shift',2.6]],[['Ctrl',1.5],['Alt',1.3],['Space',6.5],['Alt',1.3],['Ctrl',1.5],'Left','Up','Down','Right','Home','End',['Delete',1.4]]];
const KN={'←':'Left','→':'Right','↑':'Up','↓':'Down','DEL':'Delete','DELETE':'Delete','BACKSPACE':'Backspace','SPACE':'Space','ENTER':'Enter','RETURN':'Enter','ESC':'Esc','HOME':'Home','END':'End','TAB':'Tab','UP':'Up','DOWN':'Down','LEFT':'Left','RIGHT':'Right','CMD':'Ctrl','CTRL':'Ctrl','OPTION':'Alt','ALT':'Alt','SHIFT':'Shift'};
function parseKey(s){const out=[];String(s).split(/\s*[\/،]\s*|\s+or\s+|\s+أو\s+/).forEach(p=>{p=p.trim();if(!p)return;const parts=p.split('+').map(x=>x.trim());let base=parts.pop();if(base===''&&parts.length){base='+';parts.pop()}
const mods=parts.map(m=>KN[m.toUpperCase()]||m).filter(m=>['Ctrl','Shift','Alt'].includes(m));let b=KN[base.toUpperCase()]||base;if(/^[a-z]$/.test(b))b=b.toUpperCase();out.push({mods:mods.sort().join('+'),base:b})});return out}
let kmods=new Set(),ksel=null,kcat=0;
P.keys=()=>{const ks=C.lib.keys[prog];const cur=[...kmods].sort().join('+');const map={};
ks.forEach(k=>parseKey(k.key).forEach(p=>{if(p.mods==cur)(map[p.base]=map[p.base]||[]).push(k)}));
const cats=[...new Set(ks.map(k=>L(k.cat)))];
const row=r=>`<div class="kr">${r.map(k=>{const[n,w]=Array.isArray(k)?k:[k,1];const isM=['Ctrl','Shift','Alt'].includes(n);const has=!isM&&map[n];
return `<button class="ky ${has?'has':''} ${isM?'mod '+(kmods.has(n)?'on':''):''} ${ksel==n&&has?'sel':''}" style="--u:${w}" ${isM?`data-km="${n}"`:has?`data-k="${esc(n)}"`:''}>${esc(n=='Left'?'←':n=='Right'?'→':n=='Up'?'↑':n=='Down'?'↓':n)}</button>`}).join('')}</div>`;
const info=ksel&&map[ksel]?`<div class="blk kinfo fade"><h2>${ic('kb')}<kbd>${esc((cur?cur+'+':'')+ksel)}</kbd></h2><table class="kt">${map[ksel].map(k=>`<tr><td><span class="chip">${esc(L(k.cat))}</span></td><td>${esc(en()?k.en:k.ar)}</td></tr>`).join('')}</table></div>`:'';
const list=ks.filter(k=>!kcat||L(k.cat)==cats[kcat-1]);
return ph(u('keysT')+' · '+PROGN[prog],u('keysP'))+`<p style="color:var(--mu);margin-top:-6px">${u('kbHelp')}</p><div class="kb">${ROWS.map(row).join('')}</div>${info}
<div class="sh"><h2>${u('allKeys')}</h2></div><div class="tabs">${['all',...cats].map((c,i)=>`<button data-kc="${i}" class="${kcat==i?'on':''}">${i?esc(c):u('all')}</button>`).join('')}</div>
<div class="blk"><table class="kt">${list.map(k=>`<tr><td><kbd>${esc(k.key)}</kbd></td><td>${esc(en()?k.en:k.ar)}</td><td style="text-align:end"><span class="chip">${esc(L(k.cat))}</span></td></tr>`).join('')}</table></div>`};
P.fx=()=>ph(u('fx')+' · '+PROGN[prog],u('fxP'))+`<div class="grid">${C.lib.fx[prog].map((f,i)=>{const t=en()&&f.en.n?f.en:f.ar;return `<div class="blk fade" style="margin:0"><div class="filters" style="margin:0 0 8px"><span class="chip l${f.level}">${u('l'+f.level)}</span><span class="chip">${esc(t.g)}</span></div><h3 style="font-size:16px;margin-bottom:10px">${esc(t.n)}</h3><ol class="steps">${(t.s||f.ar.s).map(s=>`<li>${esc(s)}</li>`).join('')}</ol></div>`}).join('')}</div>`;
P.nodes=()=>ph(u('nodes')+' · '+PROGN[prog],u('nodesP'))+`<div class="blk"><ol class="steps">${C.lib.nodes[prog].map(n=>`<li><b class="mono">${esc(n.n)}</b><br><span style="color:var(--mu)">${esc(en()?n.en:n.ar)}</span></li>`).join('')}</ol></div>`;
P.presets=()=>ph(u('presets')+' · '+PROGN[prog],u('presetsP'))+`<div class="grid">${C.lib.presets[prog].map(p=>{const v=en()?p.v[1]:p.v[0];return `<div class="blk fade" style="margin:0"><h3 style="font-size:16px;margin-bottom:10px">${ic('download')} ${esc(L(p.n))}</h3><table class="kt">${v.map(x=>`<tr><td class="mono" style="white-space:normal;font-size:13px">${esc(x)}</td></tr>`).join('')}</table><button class="btn" style="margin-top:12px" data-copy="${esc(v.join('\n'))}">${u('copy')}</button></div>`}).join('')}</div>`;
P.checks=()=>ph(u('checks')+' · '+PROGN[prog],u('checksP'))+`<div class="grid">${C.lib.checks[prog].map(c=>{const ck=st.get('chk_'+prog+c.id,[]);return `<div class="blk chk fade" style="margin:0"><h3 style="font-size:16px;margin-bottom:8px">${esc(L(c.n))}</h3>${c.i.map((x,i)=>`<label><input type="checkbox" data-ck="${prog+c.id}" data-i="${i}" ${ck.includes(i)?'checked':''}><span>${esc(L(x))}</span></label>`).join('')}<button class="btn" style="margin-top:10px" data-ckr="${prog+c.id}">${u('reset')}</button></div>`}).join('')}</div>`;
P.tpl=()=>ph(u('tpl')+' · '+PROGN[prog],u('tplP'))+C.lib.templates[prog].map(t=>`<div class="blk fade"><h2>${ic('file')}${esc(L(t.n))}</h2><pre class="tpl">${esc(t.t)}</pre><div class="filters" style="margin:12px 0 0"><button class="btn" data-copy="${esc(t.t)}">${u('copy')}</button><button class="btn" data-dl="${esc(t.f||'template.txt')}" data-tx="${esc(t.t)}">${ic('download')}${u('download')}</button></div></div>`).join('');
P.quiz=()=>ph(u('quiz')+' · '+PROGN[prog],u('quizP'))+C.lib.quiz[prog].map((q,i)=>{const o=en()?q.o_en:q.o;return `<div class="blk q fade"><b>${i+1}. ${esc(L(q.q))}</b><div class="op">${o.map((x,j)=>`<button data-qa="${i}" data-j="${j}">${esc(x)}</button>`).join('')}</div><div class="ex" id="qx${i}" hidden>${esc(L(q.x))}</div></div>`}).join('');
P.compare=()=>{const c=C.compare;return ph(u('compare'),u('cmpP'))+`<table class="cmp"><thead><tr><th>${u('task')}</th><th><i class="pill" style="background:var(--pr)"></i>Premiere Pro</th><th><i class="pill" style="background:var(--dv)"></i>DaVinci Resolve</th></tr></thead><tbody>${c.rows.map(r=>`<tr><td>${esc(L(r.task))}</td><td>${esc(L(r.pr))}</td><td>${esc(L(r.dv))}</td></tr>`).join('')}</tbody></table>
<div class="g2"><div class="blk" style="margin:0"><h2><i class="pill" style="background:var(--pr)"></i>${u('whenPr')}</h2><ul class="okl" style="--c:var(--pr)">${c.when.pr.map(x=>`<li>${esc(L(x))}</li>`).join('')}</ul></div><div class="blk" style="margin:0"><h2><i class="pill" style="background:var(--dv)"></i>${u('whenDv')}</h2><ul class="okl" style="--c:var(--dv)">${c.when.dv.map(x=>`<li>${esc(L(x))}</li>`).join('')}</ul></div></div>
<div class="blk" style="margin-top:16px"><h2>${ic('cmp')}${u('round')}</h2><ol class="steps">${c.roundtrip.map(x=>`<li>${esc(L(x))}</li>`).join('')}</ol></div>`};
P.glossary=()=>ph(u('glossary'),u('glP'))+`<table class="cmp"><tbody>${C.glossary.map(g=>`<tr id="g-${esc(g[0])}"><td class="mono" style="direction:ltr">${esc(g[0])}</td><td>${esc(g[1])}</td><td style="color:var(--mu)">${esc(en()?g[3]:g[2])}</td></tr>`).join('')}</tbody></table>`;
P.updates=()=>ph(u('updates'),'')+C.changelog.map(c=>`<div class="blk"><h2>${ic('clock')}<span class="mono">${esc(c.v)}</span> · ${esc(c.d)}</h2><ul class="okl">${(en()?c.en:c.ar).map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`).join('');
/* router */
function route(){const h=(location.hash.slice(1)||'/').split('/').filter(Boolean);const [a,b]=h;let html;
if(!a)html=P.home();else if(a=='t')html=P.t(b);else if(a=='e')html=P.e(b);else if(P[a])html=P[a]();else html=P.home();
$('#main').innerHTML=html;markNav();try{(window.CV?.hooks.after||[]).forEach(f=>f(h))}catch(e){console.error(e)}document.body.classList.remove('nav-open');if(!route.keep)window.scrollTo(0,0);route.keep=false}
const rerender=()=>{route.keep=true;const y=scrollY;route();scrollTo(0,y)};
/* search */
const norm=s=>String(s||'').toLowerCase().replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي');
let IDX=null;function buildIdx(){IDX=[];
E.forEach(e=>IDX.push({k:e.prog=='pr'?'PR':'DR',t:tx(e).t,s:tx(e).g,h:'#/e/'+e.id,w:norm([e.ar.t,e.en&&e.en.t].join(' ')),b:norm([e.ar.g,e.en&&e.en.g,(e.keys||[]).map(k=>k.join(' ')).join(' '),(e.ar.s||[]).join(' '),(e.en&&e.en.s||[]).join(' ')].join(' '))}));
['pr','dv'].forEach(p=>{C.lib.keys[p].forEach(k=>IDX.push({k:'⌨ '+(p=='pr'?'PR':'DR'),t:k.key,s:en()?k.en:k.ar,h:'#/keys',p,w:norm(k.key+' '+k.ar+' '+k.en),b:''}));
C.lib.fx[p].forEach(f=>IDX.push({k:'FX '+(p=='pr'?'PR':'DR'),t:en()?f.en.n:f.ar.n,s:en()?f.en.g:f.ar.g,h:'#/fx',p,w:norm(f.ar.n+' '+f.en.n),b:norm((f.ar.s||[]).join(' '))}))});
C.glossary.forEach(g=>IDX.push({k:u('glossary').split(' ')[0],t:g[0]+' · '+g[1],s:en()?g[3]:g[2],h:'#/glossary',w:norm(g[0]+' '+g[1]),b:norm(g[2]+' '+g[3])}))}
let sres=[],si=0;
function openSearch(){if($('.ov'))return;buildIdx();const o=document.createElement('div');o.className='ov';o.innerHTML=`<div class="sx"><div class="ir">${ic('search')}<input id="sq" placeholder="${u('search')}" autocomplete="off"><kbd style="margin-inline-end:14px">Esc</kbd></div><div class="rs" id="sr"></div></div>`;document.body.appendChild(o);
o.addEventListener('click',ev=>{if(ev.target==o)o.remove()});const q=$('#sq');q.focus();q.addEventListener('input',()=>doSearch(q.value));doSearch('')}
/* Arabic spellings of tool names -> English term found in the content */
const ALIAS=[['lumetri','لوميتري|لومتري|لوميتري كلر|لومتري كلر|لوميتري كولر'],['fusion','فيوجن|فيوشن|فيوجين|فيوزن'],['node','نود|نودز|نودات|نوده|عقده|عقد'],['keyframe','كيفريم|كي فريم|كيفرام|كيفريمز|كي فريمز'],['fairlight','فيرلايت|فيرلايت|فير لايت'],['lut','لوت|لت|لوتات'],['magic mask','ماجيك ماسك|ماجك ماسك|ماجيك|ماجك'],['blur','بلور|بلر'],['chroma key','كروما كي|كروما كاي'],['ultra key','الترا كي|التراكي'],['track','تراكينج|تراكنج|تراكينغ|تراكينق|تراك'],['transition','ترانزشن|ترانزيشن|ترانزيشنز|ترانسشن'],['parade','بارايد|باريد|براد'],['waveform','ويف فورم|ويففورم|ويفورم'],['vector','فيكتور|فكتور|فيكتورسكوب'],['scope','سكوب|سكوبات|سكوبز'],['warp','وارب|ورب|وارپ'],['qualifier','كواليفاير|كوالفاير|كوليفاير'],['ripple','ريبل|ريبيل'],['render','رندر|ريندر'],['export','اكسبورت|اكسبورت|اكسپورت'],['proxy','بروكسي|بروكسى'],['multicam','ملتي كام|مالتي كام|ملتيكام|مالتيكام'],['nest','نست|نيست'],['speed ramp','سبيد رامب|سبيد رامپ|سبيد'],['adjustment','ادجستمنت|اجستمنت'],['essential graphics','اسنشال جرافيكس|اسينشال|اسنشال'],['mogrt','موجرت|موقرت'],['caption','كابشن|كابشنز|كابشن'],['hdr','اتش دي ار|اچ دي ار'],['noise','نويز|دي نويز|دينويز'],['glow','جلو|قلو|غلو'],['timeline','تايم لاين|تايملاين'],['timecode','تايم كود|تايمكود'],['curve','كيرف|كيرفز|كيرفس'],['wheel','ويلز|ويل'],['lift','ليفت'],['gamma','جاما|قاما|غاما'],['gain','جين|قين'],['hue','هيو'],['saturation','ساتشريشن|ساتوريشن|سترشن'],['stabiliz','ستابلايزر|ستابيلايزر|ستابلايز'],['dissolve','ديزولف|دسولف|كروس ديزولف'],['glitch','جلتش|قلتش|غلتش'],['power window','باور ويندو|باور وندو'],['window','ويندو|وندو'],['sequence','سيكوانس|سيكونس|سيكوينس'],['color warper','كلر وارب|كولر وارب|كلر واربر'],['grade','جريدنج|قريدنج|كلر جريدنج'],['mask','ماسك|ماسكات'],['cut','كت|كات'],['marker','ماركر|ماركرز'],['zoom','زوم'],['title','تايتل|تايتلز'],['text','تكست|تيكست'],['audio','اوديو|أوديو'],['clone','كلون'],['shake','شيك|شيك'],['particle','بارتكل|بارتيكل|بارتكلز'],['merge','ميرج|ميرچ'],['delivery','ديليفري|دليفري'],['look','لوك|لوكس']].flatMap(([en,ar])=>ar.split('|').map(a=>[norm(a),en]));
const alt=t=>{const o=[t];const s=t.replace(/^(ال|بال|وال)(?=..)/,'');for(const[a,e]of ALIAS)if(a==t||a==s)o.push(e);return o};
function doSearch(v){let n=' '+norm(v).trim().replace(/\s+/g,' ')+' ';const groups=[];for(const[a,e]of ALIAS)if(a.includes(' ')&&n.includes(' '+a+' ')){n=n.replace(' '+a+' ',' ');groups.push([a,e])}
const terms=n.trim().split(/\s+/).filter(Boolean);groups.push(...terms.map(alt));
if(!groups.length){sres=recent.map(id=>EID[id]).filter(Boolean).map(e=>({k:e.prog=='pr'?'PR':'DR',t:tx(e).t,s:tx(e).g,h:'#/e/'+e.id}));if(!sres.length)sres=IDX.filter(x=>x.h.startsWith('#/e/')).slice(0,8)}
else sres=IDX.map(x=>{let sc=0;for(const g of groups){let best=0;for(const t of g){const v=x.w.includes(t)?(x.w.startsWith(t)?6:4):x.b.includes(t)?1:0;if(v>best)best=v}if(!best)return null;sc+=best}return [sc,x]}).filter(Boolean).sort((a,b)=>b[0]-a[0]).slice(0,40).map(a=>a[1]);
si=0;const hl=s=>{let h=esc(s);groups.flat().forEach(t=>{if(t.length>1)h=h.replace(new RegExp('('+t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','ig'),'<mark>$1</mark>')});return h};
$('#sr').innerHTML=sres.length?sres.map((x,i)=>`<div class="r ${i==0?'on':''}" data-i="${i}"><span class="k">${esc(x.k)}</span><span><b>${hl(x.t)}</b><small>${esc(String(x.s||'').slice(0,110))}</small></span></div>`).join(''):`<div class="em">${u('noRes')}</div>`}
function pick(i){const x=sres[i];if(!x)return;if(x.p&&x.p!=prog){prog=x.p;st.set('prog',prog);shell()}$('.ov')?.remove();location.hash=x.h.slice(1);if(location.hash==x.h)route()}
/* toast */
let tt;const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),1800)};
/* events */
document.addEventListener('click',ev=>{const t=ev.target.closest('button,a,[data-i]');if(!t)return;const d=t.dataset;
if(d.prog){prog=d.prog;st.set('prog',prog);kmods.clear();ksel=null;kcat=0;shell();const h=location.hash;if(h.startsWith('#/e/')||h.startsWith('#/t/'))location.hash='/';else route();return}
if(t.id=='sopen'||'s' in d&&t.tagName=='BUTTON'&&!d.i){openSearch();return}
if(t.id=='lang'){lang=en()?'ar':'en';st.set('lang',lang);IDX=null;shell();rerender();return}
if(t.id=='theme'){theme=theme=='dark'?'light':'dark';st.set('theme',theme);shell();return}
if(t.id=='mnu'){document.body.classList.toggle('nav-open');return}
if('rcopen' in d){window.open(rcBase(),'_blank','noopener');return}
if('rcpc' in d){window.open(rcBase().split('#')[0]+'#pc','_blank','noopener');return}
if('rcgo' in d){const id=($('#rcid').value||'').toLowerCase().replace(/[^a-z0-9]/g,''),pin=($('#rcpin').value||'').replace(/\D/g,'');if(id.length!=10||pin.length!=6){toast(u('rcBad'));return}window.open(rcBase().split('#')[0]+'#c='+id+'-'+pin,'_blank','noopener');return}
if('rcsave' in d){const v=($('#rcurl').value||'').trim();if(v&&!/^https?:\/\//i.test(v)){toast(u('rcNoUrl'));return}st.set('rcurl',v);toast(u('rcSaved'));return}
if(d.chg){ev.preventDefault();ev.stopPropagation();chgKey=d.chg;fin.click();return}
if(d.rst){ev.preventDefault();ev.stopPropagation();idbPut(d.rst,null).then(()=>{URL.revokeObjectURL(OVR[d.rst]);delete OVR[d.rst];toast(u('imgReset'));shell();rerender()});return}
if('rstall' in d){Promise.all(Object.keys(OVR).map(k=>idbPut(k,null))).then(()=>{for(const k in OVR){URL.revokeObjectURL(OVR[k]);delete OVR[k]}toast(u('imgReset'));shell();rerender()});return}
if(d.fav){ev.preventDefault();const id=d.fav;if(favs.has(id)){favs.delete(id);toast(u('removed'))}else{favs.add(id);toast(u('added'))}st.set('favs',[...favs]);shell();rerender();return}
if(d.lv!=null&&t.tagName=='BUTTON'){lvF=+d.lv;rerender();return}
if(d.km){kmods.has(d.km)?kmods.delete(d.km):kmods.add(d.km);ksel=null;rerender();return}
if(d.k){ksel=d.k;rerender();return}
if(d.kc!=null){kcat=+d.kc;rerender();return}
if(d.copy!=null){navigator.clipboard?.writeText(d.copy).then(()=>toast(u('copied')),()=>{});return}
if(d.dl){const b=new Blob([d.tx],{type:'text/plain'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=d.dl;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);return}
if(d.qa!=null){const q=C.lib.quiz[prog][+d.qa],j=+d.j;const bs=$$(`[data-qa="${d.qa}"]`);bs.forEach((b,k)=>{b.classList.toggle('ok',k==q.a);b.classList.toggle('no',k==j&&j!=q.a)});$('#qx'+d.qa).hidden=false;return}
if(d.ckr){st.set('chk_'+d.ckr,[]);rerender();return}
if(d.go){ev.preventDefault();document.getElementById(d.go)?.scrollIntoView({behavior:'smooth',block:'start'});return}
if(t.classList.contains('r')&&$('.ov')){pick(+d.i);return}});
document.addEventListener('change',ev=>{const c=ev.target;if(c.dataset.ck){const k='chk_'+c.dataset.ck;let a=st.get(k,[]);const i=+c.dataset.i;a=c.checked?[...new Set([...a,i])]:a.filter(x=>x!=i);st.set(k,a)}});
let nt;document.addEventListener('input',ev=>{if(ev.target.id=='note'){clearTimeout(nt);const v=ev.target.value,id=ev.target.dataset.id;nt=setTimeout(()=>{st.set('note_'+id,v);toast(u('noteSaved'))},700)}});
document.addEventListener('keydown',ev=>{const ov=$('.ov');
if((ev.ctrlKey||ev.metaKey)&&ev.key.toLowerCase()=='k'||(!ov&&ev.key=='/'&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName))){ev.preventDefault();openSearch();return}
if(!ov)return;if(ev.key=='Escape'){ov.remove();return}
if(ev.key=='ArrowDown'||ev.key=='ArrowUp'){ev.preventDefault();si=Math.max(0,Math.min(sres.length-1,si+(ev.key=='ArrowDown'?1:-1)));$$('.sx .r').forEach((r,i)=>r.classList.toggle('on',i==si));$$('.sx .r')[si]?.scrollIntoView({block:'nearest'})}
if(ev.key=='Enter'){ev.preventDefault();pick(si)}});
document.addEventListener('mouseover',ev=>{const v=ev.target.closest('.card')?.querySelector('video');if(v)v.play().catch(()=>{})});
document.addEventListener('mouseout',ev=>{const v=ev.target.closest('.card')?.querySelector('video');if(v&&!ev.relatedTarget?.closest?.('.card'))v.pause()});
window.addEventListener('hashchange',route);
window.CV={P,U,u,ic,esc,st,toast:m=>toast(m),media,C,E,EID,tx,topicName,rerender:()=>rerender(),route:()=>route(),L,en,prog:()=>prog,setProg:p=>{prog=p;st.set('prog',p);shell()},idbPut,OVR,shrink,hooks:{entry:[],after:[]}};
(async()=>{await idb();await idbAll();shell();route()})();
})();
