/* CAMVERO Reference: live practice — color lab, scopes, before/after, tools, shortcut trainer */
(()=>{"use strict";
const CV=window.CV;if(!CV)return;const {P,esc,st,ic,C}=CV;const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const T={
labT:['مختبر التلوين الحي','Live color lab'],labP:['حرّك الإعدادات وشاهد الصورة والسكوبات تتغير فوراً، ثم صدّر النتيجة كملف LUT تستخدمه في بريمير ودافنشي.','Move the controls and watch the image and scopes update live, then export the grade as a LUT for Premiere and Resolve.'],
img:['الصورة','Image'],own:['صورة من جهازي','Image from my device'],reset:['إعادة الضبط','Reset'],exportLut:['تصدير LUT (.cube)','Export LUT (.cube)'],
exposure:['التعريض','Exposure'],contrast:['التباين','Contrast'],temp:['الحرارة','Temperature'],tint:['الصبغة','Tint'],shadows:['الظلال','Shadows'],highlights:['الإضاءات','Highlights'],
blacks:['الأسود','Blacks'],whites:['الأبيض','Whites'],sat:['التشبع','Saturation'],vib:['الحيوية','Vibrance'],tealS:['ظلال تيل','Teal shadows'],orangeH:['إضاءات برتقالية','Orange highlights'],fade:['بهتان فيلم','Film fade'],
looks:['لوكات جاهزة','Looks'],none:['بدون','None'],teal:['Teal & Orange','Teal & Orange'],film:['فيلم دافئ','Warm film'],bw:['أبيض وأسود','Black & white'],cold:['ليل بارد','Cold night'],bleach:['Bleach Bypass','Bleach Bypass'],
scopes:['السكوبات','Scopes'],wave:['Waveform','Waveform'],parade:['RGB Parade','RGB Parade'],vector:['Vectorscope','Vectorscope'],hist:['Histogram','Histogram'],
split:['قبل / بعد','Before / after'],challenge:['تحدّي المطابقة','Matching challenge'],chP:['الصورة الخام من أعمالك. حاول الوصول إلى النسخة المعدّلة النهائية، وراقب نسبة التطابق.','A raw photo from your work. Try to reach the final graded version and watch the match score.'],
match:['التطابق','Match'],showTarget:['أظهر الهدف','Show target'],start:['ابدأ التحدي','Start challenge'],
lutSaved:['نُزّل ملف LUT. في بريمير: Lumetri > Creative > Look > Browse. في دافنشي: انسخه لمجلد LUT ثم Refresh.','LUT downloaded. Premiere: Lumetri > Creative > Look > Browse. Resolve: copy to the LUT folder, then refresh.'],
how:['كيف تقرأ السكوبات','How to read the scopes'],
howW:['Waveform: السطوع من 0 (أسفل) إلى 100 (أعلى) عبر عرض الصورة. لا تدع الإشارة تلتصق بالحدين.','Waveform: brightness from 0 (bottom) to 100 (top) across the image. Do not let the trace flatten at either edge.'],
howP:['Parade: الأحمر والأخضر والأزرق متجاورة. إذا تساوت قيعانها فالظلال محايدة.','Parade: red, green and blue side by side. Aligned bottoms mean neutral shadows.'],
howV:['Vectorscope: المسافة عن المركز = التشبع، والاتجاه = اللون. الخط المائل هو خط البشرة.','Vectorscope: distance from centre is saturation, direction is hue. The diagonal is the skin tone line.'],
exT:['أمثلة قبل وبعد من أعمالك','Before & after from your work'],exP:['صور حقيقية من مجلد G:\\2026: الملف الخارج من الكاميرا والنسخة النهائية. اسحب الخط لترى الفرق، وقارن السكوبات.','Real photos from G:\\2026: straight out of camera vs final. Drag the line to compare, and compare the scopes.'],
before:['قبل','Before'],after:['بعد','After'],tryLab:['جرّبها في مختبر التلوين','Try it in the color lab'],liveEx:['مثال حي من أعمالك','Live example from your work'],
toolsT:['أدوات عملية','Practical tools'],toolsP:['أدوات يحتاجها المونتير يومياً.','Tools an editor needs every day.'],
calc:['حاسبة حجم الملف ومعدل البت','File size and bitrate calculator'],dur:['المدة (دقائق)','Duration (min)'],vbr:['معدل الفيديو (Mbps)','Video bitrate (Mbps)'],abr:['معدل الصوت (kbps)','Audio bitrate (kbps)'],size:['الحجم المتوقع','Estimated size'],
target:['أو حدد الحجم المطلوب (MB) لأحسب لك المعدل','Or enter a target size (MB) to get the bitrate'],need:['المعدل المطلوب','Required bitrate'],
tc:['محوّل التايم كود','Timecode converter'],fps:['معدل الإطارات','Frame rate'],frames:['عدد الإطارات','Frames'],secs:['الثواني','Seconds'],tcIn:['تايم كود (HH:MM:SS:FF)','Timecode (HH:MM:SS:FF)'],
folders:['منشئ مجلدات المشروع','Project folder generator'],foldersP:['اكتب اسم المشروع ونزّل ملف .bat. شغّله في المكان الذي تريده فيُنشئ هيكل المجلدات الاحترافي كاملاً.','Type the project name and download a .bat file. Run it where you want and it creates the full pro folder structure.'],
pname:['اسم المشروع','Project name'],dlBat:['تنزيل ملف الإنشاء (.bat)','Download creator (.bat)'],
safe:['حاسبة الأبعاد والمنصات','Resolution and platform calculator'],
drillT:['مدرّب الاختصارات','Shortcut trainer'],drillP:['يظهر لك أمر، اضغط اختصاره على لوحة المفاتيح، أو اختر الإجابة على الجوال.','You see a command: press its shortcut on the keyboard, or pick the answer on a phone.'],
score:['النتيجة','Score'],skip:['تخطَّ','Skip'],right:['صحيح','Correct'],wrong:['خطأ، الصحيح:','Wrong, correct is:'],pressNow:['اضغط الاختصار الآن...','Press the shortcut now...'],
streak:['متتالية','Streak'],
};
const t=k=>T[k]?(CV.en()?T[k][1]:T[k][0]):CV.u(k);
const ph=(a,b)=>`<div class="ph1"><div><h1>${a}</h1>${b?`<p class="lead">${b}</p>`:''}</div></div>`;
/* media helpers */
const b64u=d=>{if(!d||!d.startsWith('data:'))return d;const[h,b]=d.split(',');const bin=atob(b),a=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)a[i]=bin.charCodeAt(i);return URL.createObjectURL(new Blob([a],{type:h.slice(5).split(';')[0]}))};
const BA=((C.media&&C.media.ba&&C.media.ba.list)||[]).map(p=>p.map(b64u));const BAN=(C.media&&C.media.ba&&C.media.ba.notes)||[];
const POOL=((C.media&&C.media.pool&&C.media.pool.list)||[]);
/* ---------- grading engine ---------- */
const DEF={exposure:0,contrast:0,temp:0,tint:0,shadows:0,highlights:0,blacks:0,whites:0,sat:0,vib:0,tealS:0,orangeH:0,fade:0,bw:0};
const LOOKS={none:{},teal:{contrast:.15,tealS:.55,orangeH:.5,sat:.05,vib:.15},film:{temp:.25,contrast:.1,fade:.35,sat:-.12,highlights:-.15,orangeH:.2},bw:{bw:1,contrast:.25,blacks:-.05},cold:{temp:-.45,tint:.1,exposure:-.25,sat:-.2,tealS:.35},bleach:{sat:-.55,contrast:.4,blacks:-.08,whites:.05}};
const clamp=x=>x<0?0:x>1?1:x;
function grade(p){const ev=Math.pow(2,p.exposure),c=1+p.contrast,tr=p.temp*.09,tg=p.tint*.07,sat=1+p.sat,vib=p.vib,ts=p.tealS*.12,oh=p.orangeH*.12,fd=p.fade*.12;
return (r,g,b)=>{r*=ev;g*=ev;b*=ev;r+=tr;b-=tr;g-=tg;
 // shadows / highlights / blacks / whites on each channel
 const f=x=>{x=clamp(x);x=x+p.shadows*.35*x*(1-x)*(1-x)*2+p.highlights*.35*x*x*(1-x)*2;x=x+p.blacks*.15*(1-x)*(1-x)+p.whites*.15*x*x;x=(x-.5)*c+.5;return x};
 r=f(r);g=f(g);b=f(b);
 let l=.2126*r+.7152*g+.0722*b;
 // split toning
 const sh=clamp(1-l*2),hi=clamp(l*2-1);r+=-ts*sh+oh*hi;g+=ts*.35*sh+oh*.45*hi;b+=ts*sh-oh*.6*hi;
 l=.2126*r+.7152*g+.0722*b;
 const mx=Math.max(r,g,b),mn=Math.min(r,g,b),cs=mx-mn,s2=sat*(1+vib*(1-clamp(cs*2)));
 r=l+(r-l)*s2;g=l+(g-l)*s2;b=l+(b-l)*s2;
 if(p.bw){r=g=b=l}
 r=fd+r*(1-fd*1.4);g=fd+g*(1-fd*1.4);b=fd*1.05+b*(1-fd*1.4);
 return[clamp(r),clamp(g),clamp(b)]}}
/* ---------- scopes ---------- */
function drawScopes(data,w,h,cv,mode){const W=cv.width=cv.clientWidth*devicePixelRatio||600,H=cv.height=cv.clientHeight*devicePixelRatio||300;const x=cv.getContext('2d');x.fillStyle='#07080a';x.fillRect(0,0,W,H);
 x.strokeStyle='rgba(255,255,255,.08)';x.lineWidth=1;x.font=`${10*devicePixelRatio}px JetBrains Mono, monospace`;x.fillStyle='rgba(255,255,255,.35)';
 const step=Math.max(1,Math.floor(w*h/90000));
 if(mode=='wave'||mode=='parade'){for(let v=0;v<=100;v+=25){const y=H-(v/100)*H;x.beginPath();x.moveTo(0,y);x.lineTo(W,y);x.stroke();x.fillText(v,4,Math.max(10,y-3))}
  const OW=mode=='wave'?480:600,OH=200,acc=new Float32Array(OW*OH*3),sy=Math.max(1,Math.floor(h/160));let rows=0;
  for(let y=0;y<h;y+=sy){rows++;for(let px=0;px<w;px++){const i=y*w+px,r=data[i*4]/255,g=data[i*4+1]/255,b=data[i*4+2]/255;
   if(mode=='wave'){const X=Math.floor(px/w*OW),l=.2126*r+.7152*g+.0722*b,k=(Math.floor((1-l)*(OH-1))*OW+X)*3;acc[k]++;acc[k+1]++;acc[k+2]++}
   else{[r,g,b].forEach((v,ch)=>{const X=Math.floor((ch+px/w*.98+.01)/3*OW);acc[(Math.floor((1-v)*(OH-1))*OW+X)*3+ch]++})}}}
  const norm=Math.max(1,(w/(mode=='wave'?OW:OW/3))*rows/10),oc=document.createElement('canvas');oc.width=OW;oc.height=OH;const ox=oc.getContext('2d'),oi=ox.createImageData(OW,OH),od=oi.data;
  for(let i=0;i<OW*OH;i++){const k=i*3;const f=v=>Math.min(255,Math.sqrt(v/norm)*255);if(mode=='wave'){const v=f(acc[k]);od[i*4]=v*.55;od[i*4+1]=v;od[i*4+2]=v*.7}else{od[i*4]=f(acc[k])+f(acc[k+1])*.1;od[i*4+1]=f(acc[k+1]);od[i*4+2]=f(acc[k+2])+f(acc[k+1])*.1}od[i*4+3]=255}
  ox.putImageData(oi,0,0);x.globalCompositeOperation='lighter';x.imageSmoothingEnabled=true;x.drawImage(oc,0,0,W,H);x.globalCompositeOperation='source-over';
  if(mode=='parade'){x.strokeStyle='rgba(255,255,255,.15)';[1,2].forEach(i=>{x.beginPath();x.moveTo(W*i/3,0);x.lineTo(W*i/3,H);x.stroke()})}}
 else if(mode=='vector'){const R=Math.min(W,H)*.46,cx=W/2,cy=H/2;x.beginPath();x.arc(cx,cy,R,0,7);x.stroke();x.beginPath();x.arc(cx,cy,R*.5,0,7);x.stroke();
  const sk=-(123*Math.PI/180);x.strokeStyle='rgba(255,200,150,.45)';x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.cos(sk)*R,cy+Math.sin(sk)*R);x.stroke();
  [['R',.439,-.0],['G',-.368,-.291],['B',-.071,.439],['Y',.071,-.439],['C',-.439,.071],['M',.368,.291]].forEach(([n,cr,cb])=>{const X=cx+cb*R*2.05,Y=cy-cr*R*2.05;x.fillText(n,X-3,Y+3)});
  const img=x.getImageData(0,0,W,H),d=img.data;for(let i=0;i<w*h;i+=step){const r=data[i*4]/255,g=data[i*4+1]/255,b=data[i*4+2]/255;const cb=-.1146*r-.3854*g+.5*b,cr=.5*r-.4542*g-.0458*b;
   const X=Math.round(cx+cb*R*2.05),Y=Math.round(cy-cr*R*2.05);if(X<0||Y<0||X>=W||Y>=H)continue;const k=(Y*W+X)*4;d[k]=Math.min(255,d[k]+r*140+40);d[k+1]=Math.min(255,d[k+1]+g*140+40);d[k+2]=Math.min(255,d[k+2]+b*140+40)}x.putImageData(img,0,0)}
 else{const bins=[new Float32Array(256),new Float32Array(256),new Float32Array(256)];for(let i=0;i<w*h;i+=step)for(let c=0;c<3;c++)bins[c][data[i*4+c]]++;
  const mx=Math.max(...bins.map(b=>Math.max(...b.slice(2,254))))||1;['rgba(255,80,80,.6)','rgba(80,255,120,.55)','rgba(90,140,255,.6)'].forEach((col,c)=>{x.fillStyle=col;x.beginPath();x.moveTo(0,H);for(let i=0;i<256;i++)x.lineTo(i/255*W,H-Math.min(1,bins[c][i]/mx)*H*.95);x.lineTo(W,H);x.fill()});x.globalCompositeOperation='source-over'}}
/* ---------- lab state ---------- */
let L={p:{...DEF},src:0,own:null,scope:'wave',split:false,ch:null,showT:false,look:'none'};
let base=null,baseW=0,baseH=0,tgt=null,raf=0;
function loadImg(url,cb){const im=new Image();im.crossOrigin='anonymous';im.onload=()=>cb(im);im.src=url}
function prep(im){const mw=Math.min(900,im.width),sc=mw/im.width,w=Math.round(im.width*sc),h=Math.round(im.height*sc);const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.drawImage(im,0,0,w,h);return{w,h,d:x.getImageData(0,0,w,h)}}
function srcUrl(){if(L.ch!=null)return BA[L.ch][0];if(L.own)return L.own;return POOL[L.src%Math.max(1,POOL.length)]||''}
function setup(){const cv=$('#labc');if(!cv)return;const u=srcUrl();if(!u)return;loadImg(u,im=>{const r=prep(im);base=r.d;baseW=r.w;baseH=r.h;cv.width=r.w;cv.height=r.h;
 if(L.ch!=null)loadImg(BA[L.ch][1],im2=>{const c=document.createElement('canvas');c.width=r.w;c.height=r.h;const x=c.getContext('2d');x.drawImage(im2,0,0,r.w,r.h);tgt=x.getImageData(0,0,r.w,r.h);render()});else{tgt=null;render()}})}
function render(){cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{const cv=$('#labc');if(!cv||!base)return;const x=cv.getContext('2d');const out=x.createImageData(baseW,baseH),s=base.data,d=out.data,fn=grade(L.p);
 for(let i=0;i<s.length;i+=4){const o=fn(s[i]/255,s[i+1]/255,s[i+2]/255);d[i]=o[0]*255;d[i+1]=o[1]*255;d[i+2]=o[2]*255;d[i+3]=255}
 if(L.split){for(let y=0;y<baseH;y++)for(let X=0;X<baseW/2;X++){const k=(y*baseW+X)*4;d[k]=s[k];d[k+1]=s[k+1];d[k+2]=s[k+2]}}
 if(L.showT&&tgt){x.putImageData(tgt,0,0)}else x.putImageData(out,0,0);
 const sc=$('#scope');if(sc)drawScopes((L.showT&&tgt?tgt:out).data,baseW,baseH,sc,L.scope);
 if(tgt){let e=0,n=0;const td=tgt.data;for(let i=0;i<d.length;i+=16){e+=Math.abs(d[i]-td[i])+Math.abs(d[i+1]-td[i+1])+Math.abs(d[i+2]-td[i+2]);n+=3}const m=Math.max(0,100-(e/n)/1.6);const el=$('#mscore');if(el){el.textContent=m.toFixed(0)+'%';el.style.setProperty('--m',m+'%')}}})}
const SL=[['exposure',-2,2,.01],['contrast',-1,1,.01],['temp',-1,1,.01],['tint',-1,1,.01],['shadows',-1,1,.01],['highlights',-1,1,.01],['blacks',-1,1,.01],['whites',-1,1,.01],['sat',-1,1,.01],['vib',-1,1,.01],['tealS',0,1,.01],['orangeH',0,1,.01],['fade',0,1,.01]];
P.lab=()=>{const thumbs=POOL.slice(0,12).map((p,i)=>`<button class="lt ${L.ch==null&&!L.own&&L.src==i?'on':''}" data-lsrc="${i}" style="background-image:url('${p}')"></button>`).join('');
return ph(t('labT'),t('labP'))+`<div class="lab">
<div class="lv"><div class="lcv"><canvas id="labc"></canvas>${L.split?`<span class="sl b">${t('before')}</span><span class="sl a">${t('after')}</span>`:''}</div>
<div class="lbar"><div class="tabs" style="margin:0">${['wave','parade','vector','hist'].map(m=>`<button data-scope="${m}" class="${L.scope==m?'on':''}">${t(m=='hist'?'hist':m)}</button>`).join('')}</div>
<div class="tabs" style="margin:0"><button data-lsplit class="${L.split?'on':''}">${t('split')}</button>${L.ch!=null?`<button data-lshow class="${L.showT?'on':''}">${t('showTarget')}</button>`:''}</div></div>
<canvas id="scope" class="scope"></canvas>
${L.ch!=null?`<div class="mbar"><span>${t('match')}</span><b id="mscore" class="mono">0%</b><i></i></div>`:''}
<details class="blk how"><summary>${t('how')}</summary><ul class="okl"><li>${t('howW')}</li><li>${t('howP')}</li><li>${t('howV')}</li></ul></details></div>
<div class="lc"><div class="blk"><h4>${t('img')}</h4><div class="lts">${thumbs}</div><button class="btn" data-lown style="margin-top:10px;width:100%">${ic('cam')} ${t('own')}</button></div>
${BA.length?`<div class="blk"><h4>${t('challenge')}</h4><p style="color:var(--mu);font-size:13.5px;margin:0 0 10px">${t('chP')}</p><div class="lts">${BA.map((p,i)=>`<button class="lt ${L.ch==i?'on':''}" data-lch="${i}" style="background-image:url('${p[0]}')"></button>`).join('')}</div></div>`:''}
<div class="blk"><h4>${t('looks')}</h4><div class="tabs" style="margin:0">${Object.keys(LOOKS).map(k=>`<button data-look="${k}" class="${L.look==k?'on':''}">${t(k)}</button>`).join('')}</div></div>
<div class="blk sls">${SL.map(([k,a,b,s])=>`<label><span>${t(k)}<b class="mono" id="v-${k}">${(+L.p[k]).toFixed(2)}</b></span><input type="range" min="${a}" max="${b}" step="${s}" value="${L.p[k]}" data-sl="${k}"></label>`).join('')}
<div class="filters" style="margin:12px 0 0"><button class="btn" data-lreset>${t('reset')}</button><button class="btn p" data-lut>${ic('download')} ${t('exportLut')}</button></div></div></div></div>`};
/* ---------- LUT export ---------- */
function cube(){const N=33,fn=grade(L.p);let s=`TITLE "CAMVERO ${L.look}"\n# Created with CAMVERO Reference color lab\nLUT_3D_SIZE ${N}\nDOMAIN_MIN 0 0 0\nDOMAIN_MAX 1 1 1\n`;
 for(let b=0;b<N;b++)for(let g=0;g<N;g++)for(let r=0;r<N;r++){const o=fn(r/(N-1),g/(N-1),b/(N-1));s+=o.map(v=>v.toFixed(6)).join(' ')+'\n'}return s}
const dl=(name,text,type='text/plain')=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)};
/* ---------- before / after ---------- */
const baHTML=(i,lbl=true)=>{const p=BA[i];if(!p)return'';return `<div class="ba" style="--p:50%"><img src="${p[0]}" alt=""><img class="af" src="${p[1]}" alt=""><i class="bl"></i><input type="range" min="0" max="100" value="50" data-ba aria-label="${t('split')}">${lbl?`<span class="sl b">${t('before')}</span><span class="sl a">${t('after')}</span>`:''}</div>`};
P.examples=()=>ph(t('exT'),t('exP'))+BA.map((p,i)=>`<section class="blk fade">${baHTML(i)}<p style="margin:12px 0 10px">${esc(CV.L(BAN[i]||['','']))}</p><div class="exs"><div><h4>${t('before')} · Waveform</h4><canvas class="scope sm" data-sc="${i}-0"></canvas></div><div><h4>${t('after')} · Waveform</h4><canvas class="scope sm" data-sc="${i}-1"></canvas></div></div>
<div class="filters" style="margin:12px 0 0"><a class="btn" href="#/lab" data-gochal="${i}">${ic('palette')} ${t('challenge')}</a></div></section>`).join('');
CV.hooks.entry.push(e=>{if(e.topic!='color'||!BA.length)return'';const i=[...e.id].reduce((a,c)=>a+c.charCodeAt(0),0)%BA.length;
 return `<section class="blk" id="ex"><h2>${ic('layers')}${t('liveEx')}</h2>${baHTML(i)}<p style="color:var(--mu);margin:12px 0">${esc(CV.L(BAN[i]||['','']))}</p><a class="btn p" href="#/lab" data-gochal="${i}">${ic('palette')} ${t('tryLab')}</a></section>`});
/* ---------- tools ---------- */
const FPS=[['23.976',24000/1001],['24',24],['25',25],['29.97',30000/1001],['30',30],['50',50],['59.94',60000/1001],['60',60]];
const PLAT=[['YouTube 4K','3840×2160','16:9','45 Mbps (60fps: 68)'],['YouTube 1080p','1920×1080','16:9','12 Mbps (60fps: 15)'],['Instagram Reels / TikTok','1080×1920','9:16','10–16 Mbps'],['Instagram Feed','1080×1350','4:5','8–12 Mbps'],['X / Twitter','1920×1080','16:9','8–12 Mbps'],['Shorts','1080×1920','9:16','10–16 Mbps']];
P.tools=()=>ph(t('toolsT'),t('toolsP'))+`<div class="g2" style="margin-top:0">
<section class="blk"><h2>${ic('download')}${t('calc')}</h2><div class="fg"><label>${t('dur')}<input class="inp" type="number" id="cd" value="${st.get('cd',10)}" min="0" step="0.5"></label><label>${t('vbr')}<input class="inp" type="number" id="cv" value="${st.get('cv',20)}" min="0" step="0.5"></label><label>${t('abr')}<input class="inp" type="number" id="ca" value="${st.get('ca',320)}" min="0"></label></div>
<div class="res"><span>${t('size')}</span><b class="mono" id="cres"></b></div><div class="fg" style="margin-top:14px"><label>${t('target')}<input class="inp" type="number" id="ct" placeholder="MB"></label></div><div class="res"><span>${t('need')}</span><b class="mono" id="cneed">—</b></div></section>
<section class="blk"><h2>${ic('clock')}${t('tc')}</h2><div class="fg"><label>${t('fps')}<select class="inp" id="tf">${FPS.map((f,i)=>`<option value="${i}" ${i==st.get('tf',0)?'selected':''}>${f[0]}</option>`).join('')}</select></label><label>${t('tcIn')}<input class="inp" id="tci" dir="ltr" value="00:01:00:00"></label><label>${t('frames')}<input class="inp" type="number" id="tfr" dir="ltr"></label><label>${t('secs')}<input class="inp" type="number" id="tse" dir="ltr" step="0.001"></label></div></section>
<section class="blk"><h2>${ic('folder')}${t('folders')}</h2><p style="color:var(--mu)">${t('foldersP')}</p><div class="filters" style="margin:0"><input class="inp" id="pn" dir="ltr" value="${esc(st.get('pn','PROJECT_2026'))}"><button class="btn p" data-bat>${ic('download')} ${t('dlBat')}</button></div></section>
<section class="blk"><h2>${ic('film')}${t('safe')}</h2><table class="kt">${PLAT.map(p=>`<tr><td><b>${p[0]}</b></td><td class="mono" dir="ltr">${p[1]}</td><td class="mono" dir="ltr">${p[2]}</td><td class="mono" dir="ltr" style="color:var(--mu);white-space:nowrap">${p[3]}</td></tr>`).join('')}</table></section></div>`;
function calcUpd(){const d=+$('#cd').value||0,v=+$('#cv').value||0,a=+$('#ca').value||0;st.set('cd',d);st.set('cv',v);st.set('ca',a);const mb=(v*1e6+a*1e3)*d*60/8/1e6;$('#cres').textContent=mb>=1024?(mb/1024).toFixed(2)+' GB':mb.toFixed(0)+' MB';
 const T=+$('#ct').value;$('#cneed').textContent=T&&d?(Math.max(0,(T*8e6/(d*60)-a*1e3)/1e6)).toFixed(1)+' Mbps':'—'}
const tcF=()=>FPS[+$('#tf').value][1];const nom=()=>Math.round(tcF());
function tc2f(s){const m=s.match(/(\d+)[:;.](\d+)[:;.](\d+)[:;.](\d+)/);if(!m)return null;const[h,mi,se,fr]=m.slice(1).map(Number);return((h*3600+mi*60+se)*nom()+fr)}
function f2tc(f){const n=nom();f=Math.max(0,Math.round(f));const fr=f%n,s=Math.floor(f/n);return[Math.floor(s/3600),Math.floor(s/60)%60,s%60,fr].map(v=>String(v).padStart(2,'0')).join(':')}
function tcUpd(src){st.set('tf',+$('#tf').value);let f;if(src=='tci'||src=='tf')f=tc2f($('#tci').value);else if(src=='tfr')f=+$('#tfr').value;else f=(+$('#tse').value)*tcF();if(f==null)return;
 if(src!='tci')$('#tci').value=f2tc(f);if(src!='tfr')$('#tfr').value=Math.round(f);if(src!='tse')$('#tse').value=(f/tcF()).toFixed(3)}
const BATDIRS=['01_PROJECT\\Auto-Save','02_FOOTAGE\\A-CAM','02_FOOTAGE\\B-CAM','02_FOOTAGE\\DRONE','02_FOOTAGE\\PROXY','03_AUDIO\\DIALOGUE','03_AUDIO\\MUSIC','03_AUDIO\\SFX','04_GFX\\FONTS','04_GFX\\LOGOS','04_GFX\\MOGRT','05_STOCK','06_REFERENCE','07_COLOR\\LUTs','07_COLOR\\STILLS','07_COLOR\\PRESETS','08_EXPORT\\REVIEW','08_EXPORT\\FINAL','09_CACHE','10_ARCHIVE'];
/* ---------- shortcut trainer ---------- */
let D={q:null,score:0,n:0,streak:0,msg:''};
const keysOf=()=>C.lib.keys[CV.prog()].filter(k=>!/[\/،]| or | أو /.test(k.key)&&k.key.length<=18);
function nextQ(){const ks=keysOf();D.q=ks[Math.floor(Math.random()*ks.length)];const opts=new Set([D.q.key]);while(opts.size<4&&opts.size<ks.length)opts.add(ks[Math.floor(Math.random()*ks.length)].key);D.opts=[...opts].sort(()=>Math.random()-.5)}
const normK=s=>String(s).toLowerCase().replace(/\s+/g,'').replace(/cmd|command|meta/g,'ctrl').replace(/option/g,'alt').split('+').sort().join('+');
P.drill=()=>{if(!D.q)nextQ();const q=D.q;return ph(t('drillT')+' · '+(CV.prog()=='pr'?'Premiere Pro':'DaVinci Resolve'),t('drillP'))+`<section class="blk drill fade"><div class="dsc"><span>${t('score')} <b class="mono">${D.score}/${D.n}</b></span><span>${t('streak')} <b class="mono">${D.streak}</b></span></div>
<div class="dq"><small>${esc(CV.L(q.cat))}</small><h2>${esc(CV.en()?q.en:q.ar)}</h2><p class="dm ${D.ok?'ok':D.ok===false?'no':''}">${D.msg||t('pressNow')}</p></div>
<div class="op">${D.opts.map(o=>`<button data-dopt="${esc(o)}"><kbd>${esc(o)}</kbd></button>`).join('')}</div><div class="filters" style="justify-content:center;margin:16px 0 0"><button class="btn" data-dskip>${t('skip')}</button></div></section>`};
function answer(k){const ok=normK(k)==normK(D.q.key);D.n++;if(ok){D.score++;D.streak++;D.msg='✓ '+t('right')+' '+D.q.key;D.ok=true}else{D.streak=0;D.msg=t('wrong')+' '+D.q.key;D.ok=false}nextQ();CV.rerender()}
/* ---------- events ---------- */
document.addEventListener('input',ev=>{const el=ev.target;
 if(el.dataset.sl){L.p[el.dataset.sl]=+el.value;const v=$('#v-'+el.dataset.sl);if(v)v.textContent=(+el.value).toFixed(2);render()}
 if(el.dataset.ba!=null){el.parentElement.style.setProperty('--p',el.value+'%')}
 if(['cd','cv','ca','ct'].includes(el.id))calcUpd();
 if(['tci','tfr','tse'].includes(el.id))tcUpd(el.id);
 if(el.id=='pn')st.set('pn',el.value)});
document.addEventListener('change',ev=>{if(ev.target.id=='tf')tcUpd('tf')});
const fin=document.createElement('input');fin.type='file';fin.accept='image/*';fin.hidden=true;document.body.appendChild(fin);
fin.addEventListener('change',()=>{const f=fin.files[0];fin.value='';if(!f)return;if(L.own)URL.revokeObjectURL(L.own);L.own=URL.createObjectURL(f);L.ch=null;CV.rerender()});
document.addEventListener('click',ev=>{const b=ev.target.closest('button,a');if(!b)return;const d=b.dataset;
 if(d.scope){L.scope=d.scope;$$('[data-scope]').forEach(x=>x.classList.toggle('on',x==b));render();return}
 if('lsplit' in d){L.split=!L.split;CV.rerender();return}
 if('lshow' in d){L.showT=!L.showT;b.classList.toggle('on',L.showT);render();return}
 if(d.lsrc!=null){L.src=+d.lsrc;L.own=null;L.ch=null;CV.rerender();return}
 if(d.lch!=null){L.ch=+d.lch;L.own=null;L.p={...DEF};L.look='none';CV.rerender();return}
 if(d.gochal!=null){L.ch=+d.gochal;L.own=null;L.p={...DEF};L.look='none';return}
 if('lown' in d){fin.click();return}
 if(d.look){L.look=d.look;L.p={...DEF,...LOOKS[d.look]};CV.rerender();return}
 if('lreset' in d){L.p={...DEF};L.look='none';CV.rerender();return}
 if('lut' in d){dl(`CAMVERO_${L.look}_${Date.now().toString(36)}.cube`,cube());CV.toast(t('lutSaved'));return}
 if('bat' in d){const n=($('#pn').value||'PROJECT').replace(/[^\w\- ]/g,'_');const s=['@echo off','chcp 65001 >nul',`set P=%~dp0${n}`,...BATDIRS.map(x=>`mkdir "%P%\\${x}" 2>nul`),'echo CAMVERO: project folders created.','pause'].join('\r\n');dl(`create_${n}.bat`,s);return}
 if(d.dopt){answer(d.dopt);return}
 if('dskip' in d){D.msg='';D.ok=null;nextQ();CV.rerender();return}});
document.addEventListener('keydown',ev=>{if(!location.hash.startsWith('#/drill')||!D.q||/INPUT|TEXTAREA/.test(document.activeElement.tagName))return;if(['Control','Shift','Alt','Meta'].includes(ev.key))return;
 if((ev.ctrlKey||ev.metaKey)&&ev.key.toLowerCase()=='k')return;ev.preventDefault();
 const m=[];if(ev.ctrlKey||ev.metaKey)m.push('Ctrl');if(ev.shiftKey)m.push('Shift');if(ev.altKey)m.push('Alt');
 let k=ev.key;const map={' ':'Space','ArrowLeft':'Left','ArrowRight':'Right','ArrowUp':'Up','ArrowDown':'Down','Escape':'Esc'};k=map[k]||(k.length==1?k.toUpperCase():k);answer([...m,k].join('+'))},true);
/* ---------- after-route init ---------- */
CV.hooks.after.push(h=>{if(h[0]=='lab')setup();if(h[0]=='tools'){calcUpd();tcUpd('tci')}
 if(h[0]=='examples')$$('[data-sc]').forEach(cv=>{const[i,s]=cv.dataset.sc.split('-').map(Number);loadImg(BA[i][s],im=>{const r=prep(im);drawScopes(r.d.data,r.w,r.h,cv,'wave')})})});
})();
