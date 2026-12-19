/* CAMVERO Reference: deep lessons + recorded walkthroughs from the user's own Premiere / DaVinci */
(function(){const CV=window.CV;if(!CV)return;const{C,esc,ic,toast}=CV;const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const T={deepH:['الشرح المفصّل','In-depth'],exH:['مثال تطبيقي كامل','Full worked example'],ctx:['المادة','Material'],res:['النتيجة','Result'],drH:['تمارين بمعايير تقييم','Exercises with criteria'],crit:['معيار النجاح','Pass criteria'],fxH:['مشاكل وحلولها','Problems & fixes'],recH:['شرح مصوّر من جهازك','Recorded on your computer'],
recP:['خطوات حقيقية صُوّرت داخل البرنامج على جهازك من لقطات G:\\2026. اضغط تشغيل أو تنقل بالأسهم، واضغط الصورة لتكبيرها.','Real steps captured inside the program on your computer using G:\\2026 footage. Press play or step through; tap the image to enlarge.'],
play:['تشغيل','Play'],pause:['إيقاف','Pause'],step:['خطوة','Step'],of:['من','of'],zoom:['تكبير المنطقة','Zoomed area'],walkT:['الشروحات المصوّرة','Recorded walkthroughs'],walkP:['كل الشروحات التي صُوّرت على جهازك، وكل واحدة مرتبطة بدرسها.','Every walkthrough captured on your computer, each linked to its lesson.'],open:['افتح الدرس','Open lesson'],steps:['خطوات','steps'],
names:{'dv-nodes':['العقد في دافنشي: كل الأنواع','DaVinci nodes: every type'],'dv-log2709':['تحويل S-Log3 إلى Rec.709 في دافنشي','S-Log3 to Rec.709 in Resolve'],'dv-qual':['الـ Qualifier: تلوين جزء بلونه','Qualifier: grade by colour'],'pr-log':['إدارة الألوان و Lumetri في بريمير','Colour management and Lumetri in Premiere']}};
const t=k=>T[k][CV.en()?1:0];const L=o=>o?(CV.en()&&o.en?o.en:o.ar):'';
const D={};(C.deep||[]).forEach(d=>D[d.id]=d);const R=C.rec||{};
const side=d=>CV.en()&&d.en&&d.en.deep?d.en:d.ar;
const W={};// player state per id
function player(id,lesson){const st=R[id];if(!st||!st.length)return'';const n=W[id]?.i||0;const s=st[n];
 return `<div class="wk" data-wk="${id}"><div class="wkv"><img src="${s.img}" alt="" data-wkimg loading="lazy"><span class="wkn mono" dir="ltr">${n+1} / ${st.length}</span></div>
 <div class="wkc"><b>${t('step')} ${n+1}</b><p>${esc(CV.en()&&s.en?s.en:s.ar)}</p>${s.zoom?`<figure><img src="${s.zoom}" alt="" loading="lazy" data-wkimg><figcaption>${t('zoom')}</figcaption></figure>`:''}</div>
 <div class="wkb"><button class="btn" data-wkp="${id}" aria-label="prev">${ic(CV.en()?'chevl':'chev')}</button><button class="btn p" data-wkplay="${id}">${W[id]?.on?t('pause'):t('play')}</button><button class="btn" data-wkn="${id}" aria-label="next">${ic(CV.en()?'chev':'chevl')}</button>
 <div class="wkd">${st.map((_,i)=>`<i class="${i==n?'on':''}" data-wkg="${id}:${i}"></i>`).join('')}</div>${lesson?`<a class="btn" href="#/e/${lesson}">${t('open')}</a>`:''}</div></div>`}
function redraw(id){const el=$(`[data-wk="${id}"]`);if(!el)return;const lesson=el.querySelector('a.btn')?.getAttribute('href')?.slice(4);el.outerHTML=player(id,lesson)}
function go(id,i){const st=R[id];W[id]=W[id]||{};W[id].i=(i+st.length)%st.length;redraw(id)}
function tick(){for(const id in W){if(W[id].on){if(!$(`[data-wk="${id}"]`)){W[id].on=false;continue}const st=R[id];if(W[id].i>=st.length-1){W[id].on=false;redraw(id)}else go(id,W[id].i+1)}}}
setInterval(tick,4500);
CV.hooks.entry.unshift(e=>{const d=D[e.id];if(!d)return'';const a=side(d);let h='';
 if(d.rec&&d.rec.length)h+=`<section class="blk" id="rec"><h2>${ic('film')}${t('recH')}</h2><p style="color:var(--mu);margin-top:-4px">${t('recP')}</p>${d.rec.map(r=>`<h3 class="wkh">${esc((T.names[r]||[r,r])[CV.en()?1:0])}</h3>${player(r)}`).join('')}</section>`;
 if(a.deep)h+=`<section class="blk deep" id="deep"><h2>${ic('book')}${t('deepH')}</h2>${a.deep.map(s=>`<h3>${esc(s.h)}</h3>${(s.p||[]).map(p=>`<p>${esc(p)}</p>`).join('')}${s.list?`<ul class="okl">${s.list.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}${s.tbl?`<div class="tw"><table class="kt dt"><thead><tr>${s.tbl[0].map(c=>`<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${s.tbl.slice(1).map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:''}`).join('')}</section>`;
 if(a.ex)h+=`<section class="blk exb" id="exw"><h2>${ic('bolt')}${t('exH')}</h2><h3>${esc(a.ex.t)}</h3><p><b>${t('ctx')}:</b> ${esc(a.ex.ctx)}</p><ol class="steps">${a.ex.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol><p class="xres"><b>${t('res')}:</b> ${esc(a.ex.res)}</p></section>`;
 if(a.dr)h+=`<section class="blk" id="drl"><h2>${ic('check')}${t('drH')}</h2><ol class="drl">${a.dr.map((x,i)=>`<li><label><input type="checkbox" data-drk="${e.id}:${i}" ${CV.st.get('dr_'+e.id+'_'+i)?'checked':''}> <span>${esc(x.t)}</span></label><small><b>${t('crit')}:</b> ${esc(x.c)}</small></li>`).join('')}</ol></section>`;
 if(a.fx)h+=`<section class="blk" id="fxs"><h2>${ic('alert')}${t('fxH')}</h2><div class="fxl">${a.fx.map(f=>`<details><summary>${esc(f[0])}</summary><p>${esc(f[1])}</p></details>`).join('')}</div></section>`;
 return h});
CV.hooks.after.push(h=>{if(h[0]!='e')return;const toc=document.querySelector('.toc');if(!toc)return;const add=[['rec','recH'],['deep','deepH'],['exw','exH'],['drl','drH'],['fxs','fxH']].filter(x=>document.getElementById(x[0]));const first=toc.querySelector('a');add.reverse().forEach(([id,k])=>{const a=document.createElement('a');a.href='#';a.dataset.go=id;a.textContent=t(k);toc.insertBefore(a,toc.querySelector('a[data-go=ov]')?.nextSibling||first)})});
CV.P.walk=()=>`<div class="ph1"><div><h1>${t('walkT')}</h1><p class="lead">${t('walkP')}</p></div></div>`+Object.keys(R).map(id=>{const les=(C.deep||[]).find(d=>(d.rec||[]).includes(id));return `<section class="blk fade"><h2>${ic('film')}${esc((T.names[id]||[id,id])[CV.en()?1:0])} <small style="color:var(--mu);font-weight:400">· ${R[id].length} ${t('steps')}</small></h2>${player(id,les&&les.id)}</section>`}).join('');
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-wkp],[data-wkn],[data-wkplay],[data-wkg],[data-wkimg],[data-drk]');if(!b)return;const d=b.dataset;
 if(d.wkp){go(d.wkp,(W[d.wkp]?.i||0)-1);if(W[d.wkp])W[d.wkp].on=false}else if(d.wkn){go(d.wkn,(W[d.wkn]?.i||0)+1);W[d.wkn].on=false}
 else if(d.wkplay){const id=d.wkplay;W[id]=W[id]||{i:0};W[id].on=!W[id].on;if(W[id].on&&W[id].i>=R[id].length-1)W[id].i=0;redraw(id)}
 else if(d.wkg){const[id,i]=d.wkg.split(':');go(id,+i);W[id].on=false}
 else if(d.wkimg!=null){const o=document.createElement('div');o.className='lbx';o.innerHTML=`<img src="${b.src}" alt="">`;o.onclick=()=>o.remove();document.body.appendChild(o)}
 else if(d.drk){const[id,i]=d.drk.split(':');CV.st.set('dr_'+id+'_'+i,b.checked)}});
document.addEventListener('keydown',ev=>{const el=$('[data-wk]');if(!el||/INPUT|TEXTAREA/.test(document.activeElement.tagName))return;const id=el.dataset.wk;if(ev.key=='ArrowRight'&&location.hash.startsWith('#/walk')===false&&ev.altKey){go(id,(W[id]?.i||0)+(CV.en()?1:-1))}});
})();
