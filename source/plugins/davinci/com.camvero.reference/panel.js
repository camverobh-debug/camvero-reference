const $=s=>document.querySelector(s);
const toast=(m,err)=>{const t=$('#toast');t.textContent=m;t.className='show'+(err?' err':'');clearTimeout(toast.t);toast.t=setTimeout(()=>t.className='',4200)};
async function refresh(){const s=await window.cv.status();const el=$('#st');if(!s.ok){el.className='st';el.innerHTML='<i></i>'+s.error;return}
 el.className='st on';el.innerHTML='<i></i>'+[s.project,s.timeline,s.clip?s.clip+(s.nodes?' · '+s.nodes+' nodes':''):null].filter(Boolean).join('  ›  ')}
async function run(a,arg){const r=await window.cv.run(a,arg);toast(r.msg,!r.ok);refresh();return r}
const CARDS=[
{t:'1. افتح مشروع التدريب',l:null,p:'يفتح CAMVERO_Practice، أو ينشئه من لقطات G:\\2026 (جامع الحسن ودرس الشيخ المناعي) إذا لم يكن موجوداً.',s:[],a:[['practice',null,'افتح / أنشئ المشروع','p']]},
{t:'2. تحويل S-Log3 إلى Rec.709',l:'c-cm',p:'ضع رأس التشغيل على لقطة Log ثم اضغط. بعدها جرّب بنفسك: Shift+S وخفض Highlights حتى تنزل القمم تحت 1023 في Parade.',s:['صفحة Color، العقدة 01.','زر أيمن > LUT > Sony SLog3 to Rec709.','Shift+S عقدة قبلها: Highlights -45، Contrast 1.15، Saturation 58.'],a:[['lut',null,'طبّق LUT التحويل','p'],['reset',null,'أرجع اللقطة خام']]},
{t:'3. مثال العقد الكامل: نافذة + Outside',l:'c-nodes',p:'نفس الشجرة التي صُوّرت على جهازك: BALANCE ثم WINDOW FACE ثم OUTSIDE BG و PARALLEL ثم LUT. افتح كل عقدة وادرس إعداداتها.',s:['حدد اللقطة C9144 (الجامع).','اضغط "طبّق المثال".','Shift+H على عقدة WINDOW FACE لترى القناع.','Ctrl+D على كل عقدة لترى أثرها وحدها.'],a:[['drx','nodes','طبّق المثال','p'],['reset',null,'أرجع اللقطة خام'],['markers',null,'أضف الخطوات كعلامات']]},
{t:'4. الشجرة الاحترافية (11 عقدة)',l:'c-nodes',p:'قالب جاهز بأسماء وألوان: NR، EXPOSURE، BALANCE، LUT S-LOG3، CONTRAST، SKIN و SKY متوازيتين، WINDOWS، LOOK، GRAIN. طبّقه على أي لقطة وابدأ التلوين داخل كل عقدة.',s:['طبّق القالب.','EXPOSURE: Offset للسطوع.','BALANCE: القطارة على شيء أبيض.','SKIN: Qualifier للوجه.','LOOK: اللوك، و GRAIN في النهاية.'],a:[['drx','tree','طبّق القالب','p'],['markers',null,'أضف الخطوات كعلامات']]},
{t:'5. الـ Qualifier: تدفئة الأرضية',l:'c-qual',p:'مثال الممر C9145: اختيار الأرضية الخشبية بالقطارة، تنظيف القناع، ثم Temp 300 و Saturation 80.',s:['حدد اللقطة C9145 (الممر).','طبّق المثال.','افتح Qualifier وشاهد مجالات Hue و Sat و Lum.','Shift+H لترى القناع.'],a:[['drx','qual','طبّق المثال','p'],['reset',null,'أرجع اللقطة خام']]}
];
function render(){$('#prac').innerHTML=`<p class="intro">كل مثال يُطبَّق على اللقطة تحت رأس التشغيل في التايملاين الحالي. جرّب المثال، ادرس العقد، ثم اضغط "أرجع اللقطة خام" ونفّذه بنفسك خطوة بخطوة. الشرح الكامل والمصوّر في تبويب الدورة.</p>
<div class="pages">${[['media','Media'],['edit','Edit'],['color','Color'],['fairlight','Fairlight'],['deliver','Deliver']].map(p=>`<button class="btn" data-page="${p[0]}">${p[1]}</button>`).join('')}<button class="btn" data-a="save">حفظ المشروع</button></div>`+
CARDS.map((c,i)=>`<div class="card"><h3>${c.t}${c.l?`<span class="tag">${c.l}</span>`:''}</h3><p>${c.p}</p>${c.s.length?`<ol>${c.s.map(x=>`<li>${x}</li>`).join('')}</ol>`:''}<div class="row">${c.a.map(a=>`<button class="btn ${a[3]||''}" data-a="${a[0]}" data-arg="${a[1]||''}" data-i="${i}">${a[2]}</button>`).join('')}${c.l?`<button class="btn" data-les="${c.l}">الشرح المفصّل والمصوّر</button>`:''}</div></div>`).join('')}
function tab(n){document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.tab==n));$('#prac').style.display=n=='prac'?'':'none';$('#course').style.display=n=='course'?'block':'none'}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.tab)tab(d.tab);else if(d.page)run('page',d.page);else if(b.id=='ref')refresh();
 else if(d.les){$('#course').src='course/index.html#/e/'+d.les;tab('course')}
 else if(d.a){let arg=d.arg||null;if(d.a=='markers')arg=CARDS[+d.i].s;run(d.a,arg)}});
window.addEventListener('message',async e=>{const m=e.data||{};if(m.cv!='apply')return;const r=await run(m.action,m.arg);e.source&&e.source.postMessage({cv:'result',ok:r.ok,msg:r.msg},'*')});
render();refresh();setInterval(refresh,5000);
