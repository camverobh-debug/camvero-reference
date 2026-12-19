// CAMVERO Reference: UXP panel for Adobe Premiere Pro
const ppro = require('premierepro');
const { entrypoints } = require('uxp');
const $ = s => document.querySelector(s);

const B = '\\', G = 'G:' + B + '2026' + B;
const PRACTICE = [
  G + 'جامع الحسن' + B + 'فيديو التعريف والمراكز' + B + 'Footage' + B + 'C9144.MP4',
  G + 'تصوير المركز' + B + 'درس - في الصدق - الشيخ عبدالله المناعي 2026-07-02' + B + 'Footage' + B + 'C7599.MP4',
  G + 'جامع الحسن' + B + 'فيديو التعريف والمراكز' + B + 'Footage' + B + 'C9145.MP4',
  G + 'تصوير المركز' + B + 'درس - في الصدق - الشيخ عبدالله المناعي 2026-07-02' + B + 'Footage' + B + 'C7600.MP4'
];
const INTRINSIC = ['AE.ADBE Opacity', 'AE.ADBE Motion', 'AE.ADBE Time Remapping'];

function toast(m, bad) { const t = $('#toast'); t.textContent = m; t.style.borderColor = bad ? '#e5484d' : '#f5a524'; t.style.display = 'block'; clearTimeout(toast.h); toast.h = setTimeout(() => t.style.display = 'none', 4500); }
const norm = s => String(s).toLowerCase().replace(/[^a-z0-9]/g, '');

async function proj() { const p = await ppro.Project.getActiveProject(); if (!p) throw new Error('افتح مشروعاً في بريمير أولاً'); return p; }
async function seq(p) { const s = await (p || await proj()).getActiveSequence(); if (!s) throw new Error('افتح Sequence أولاً'); return s; }
async function selected(s) {
  const sel = await s.getSelection(); const items = await sel.getTrackItems();
  const v = items.filter(i => { try { return !(ppro.AudioClipTrackItem && i instanceof ppro.AudioClipTrackItem) && !!i.createAddVideoTransitionAction; } catch (e) { return true; } });
  if (!v.length) throw new Error('حدد لقطة فيديو في التايملاين أولاً (اضغط عليها مرة)');
  return v;
}
function tx(p, name, fn) { let ok = false; p.lockedAccess(() => { ok = p.executeTransaction(ca => fn(ca), name); }); return ok; }

async function findVideoFilter(want) {
  const mn = await ppro.VideoFilterFactory.getMatchNames(); const dn = await ppro.VideoFilterFactory.getDisplayNames();
  const w = norm(want); let i = dn.findIndex(d => norm(d) == w); if (i < 0) i = dn.findIndex(d => norm(d).includes(w)); if (i < 0) i = mn.findIndex(m => norm(m).includes(w));
  if (i < 0) throw new Error('لم أجد المؤثر ' + want + ' في هذه النسخة'); return [mn[i], dn[i] || mn[i]];
}
async function findTransition(want) {
  const mn = await ppro.TransitionFactory.getVideoTransitionMatchNames(); const w = norm(want);
  const c = mn.filter(m => norm(m).includes(w)).sort((a, b) => a.length - b.length);
  if (!c.length) throw new Error('لم أجد الانتقال ' + want); return c[0];
}
async function addEffect(want, values) {
  const p = await proj(), s = await seq(p), items = await selected(s); const [mn, dn] = await findVideoFilter(want);
  let n = 0;
  for (const it of items) {
    const chain = await it.getComponentChain(); const comp = await ppro.VideoFilterFactory.createComponent(mn);
    if (tx(p, 'CAMVERO: ' + dn, ca => ca.addAction(chain.createInsertComponentAction(comp, chain.getComponentCount())))) n++;
    if (values) await setParams(p, await it.getComponentChain(), mn, values);
  }
  return 'أُضيف ' + dn + ' إلى ' + n + ' لقطة. افتح Effect Controls لترى إعداداته';
}
async function setParams(p, chain, mn, values) {
  const cnt = chain.getComponentCount(); let comp = null;
  for (let i = cnt; i >= 0; i--) { try { const c = chain.getComponentAtIndex(i); if (c && await c.getMatchName() == mn) { comp = c; break; } } catch (e) {} }
  if (!comp) return 0; let done = 0; const left = Object.assign({}, values);
  for (let i = 0; i < comp.getParamCount(); i++) {
    const prm = comp.getParam(i); const k = Object.keys(left).find(k => norm(prm.displayName) == norm(k)); if (!k) continue;
    try { const kf = prm.createKeyframe(left[k]); if (tx(p, 'CAMVERO: ' + k, ca => ca.addAction(prm.createSetValueAction(kf, true)))) { done++; delete left[k]; } } catch (e) {}
  }
  return done;
}
async function addTransition(want, all, atStart) {
  const p = await proj(), s = await seq(p); const mn = await findTransition(want); const secs = parseFloat($('#tdur') ? $('#tdur').value : '1') || 1;
  let targets;
  if (all) { const tr = await s.getVideoTrack(0); targets = await tr.getTrackItems(ppro.Constants.TrackItemType.CLIP, false); targets = targets.slice(0, -1); if (!targets.length) throw new Error('V1 يحتاج لقطتين على الأقل'); }
  else targets = await selected(s);
  let n = 0;
  for (const it of targets) {
    const t = ppro.TransitionFactory.createVideoTransition(mn); const o = ppro.AddTransitionOptions();
    o.setApplyToStart(!!atStart); o.setDuration(ppro.TickTime.createWithSeconds(secs));
    if (tx(p, 'CAMVERO: ' + want, ca => ca.addAction(it.createAddVideoTransitionAction(t, o)))) n++;
  }
  return 'أُضيف ' + want + ' (' + secs + ' ث) على ' + n + (all ? ' قطعة' : ' لقطة') + '. شغّل المقطع حول القطع لترى النتيجة';
}

const A = {
  async practice() {
    const p = await proj(); const root = await p.getRootItem(); let items = await root.getItems();
    const names = PRACTICE.map(f => f.split(B).pop());
    const have = () => items.filter(i => names.includes(i.name));
    if (have().length < names.length) {
      const miss = PRACTICE.filter(f => !items.some(i => i.name == f.split(B).pop()));
      const ok = await p.importFiles(miss, true, null, false); if (!ok) throw new Error('تعذر الاستيراد. تأكد أن القرص G متصل');
      items = await root.getItems();
    }
    const clips = names.map(n => items.find(i => i.name == n)).filter(Boolean).map(i => ppro.ClipProjectItem.cast(i));
    const sq = await p.createSequenceFromMedia('CAMVERO Practice ' + new Date().toISOString().slice(5, 16).replace('T', ' '), clips);
    if (sq) await p.setActiveSequence(sq);
    return 'جاهز: ' + clips.length + ' لقطات من G:\\2026 في Sequence جديد. مشروعك الحالي لم يتغير إلا بإضافة السيكوانس';
  },
  async lumetri(kind) {
    const v = kind == 'look' ? { Temperature: 12, Tint: 3, Saturation: 115, Contrast: 20, Highlights: -30, Shadows: 10, Blacks: -12, Vignette: -1 } : { Saturation: 110, Contrast: 15, Highlights: -35, Blacks: -10 };
    return (await addEffect('Lumetri Color', v)) + '. لـ S-Log3: Lumetri > Settings > Override Media Color Space = Sony S-Log3';
  },
  async fx(name) { return addEffect(name); },
  async trans(name) { return addTransition(name, false, false); },
  async transStart(name) { return addTransition(name, false, true); },
  async transall(name) { return addTransition(name, true, false); },
  async markers(steps) {
    const p = await proj(), s = await seq(p); const m = await ppro.Markers.getMarkers(s); const pos = await s.getPlayerPosition();
    const ok = tx(p, 'CAMVERO: steps', ca => steps.forEach((st, k) => ca.addAction(m.createAddMarkerAction('خطوة ' + (k + 1), ppro.Marker.MARKER_TYPE_COMMENT, ppro.TickTime.createWithSeconds(pos.seconds + k * 2), ppro.TickTime.TIME_ZERO, st))));
    if (!ok) throw new Error('تعذر إضافة العلامات'); return 'أُضيفت ' + steps.length + ' علامات بخطوات الدرس من رأس التشغيل (كل ثانيتين)';
  },
  async reset() {
    const p = await proj(), s = await seq(p), items = await selected(s); let n = 0;
    for (const it of items) {
      const chain = await it.getComponentChain(); const cnt = chain.getComponentCount(); const rm = [];
      for (let i = 0; i <= cnt; i++) { try { const c = chain.getComponentAtIndex(i); if (c && !INTRINSIC.includes(await c.getMatchName())) rm.push(c); } catch (e) {} }
      if (rm.length && tx(p, 'CAMVERO: remove effects', ca => rm.forEach(c => ca.addAction(chain.createRemoveComponentAction(c))))) n += rm.length;
      for (const pos of [ppro.Constants.TransitionPosition.START, ppro.Constants.TransitionPosition.END]) { try { tx(p, 'CAMVERO: remove transition', ca => ca.addAction(it.createRemoveVideoTransitionAction(pos))); } catch (e) {} }
    }
    return 'حُذف ' + n + ' مؤثر والانتقالات من اللقطة المحددة. Ctrl+Z يعيدها';
  },
  async listTrans() {
    const mn = await ppro.TransitionFactory.getVideoTransitionMatchNames();
    $('#tl').innerHTML = ''; mn.forEach(m => { const b = document.createElement('button'); b.textContent = m.replace(/^(AE\.|PR\.)?ADBE\s*/, ''); b.onclick = () => run('transRaw', m); $('#tl').appendChild(b); });
    return 'في نسختك ' + mn.length + ' انتقال فيديو. اضغط أي واحد ليُطبّق على نهاية اللقطة المحددة';
  },
  async transRaw(mn) {
    const p = await proj(), s = await seq(p), items = await selected(s); const secs = parseFloat($('#tdur').value) || 1; let n = 0;
    for (const it of items) { const t = ppro.TransitionFactory.createVideoTransition(mn); const o = ppro.AddTransitionOptions(); o.setDuration(ppro.TickTime.createWithSeconds(secs)); if (tx(p, 'CAMVERO: ' + mn, ca => ca.addAction(it.createAddVideoTransitionAction(t, o)))) n++; }
    return 'طُبّق ' + mn + ' على ' + n + ' لقطة';
  },
  async listFx() {
    const dn = await ppro.VideoFilterFactory.getDisplayNames(); const q = norm($('#fq').value);
    const f = dn.filter(d => !q || norm(d).includes(q)).slice(0, 60);
    $('#fl').innerHTML = ''; f.forEach(d => { const b = document.createElement('button'); b.textContent = d; b.onclick = () => run('fx', d); $('#fl').appendChild(b); });
    return 'وُجد ' + f.length + ' مؤثر' + (q ? ' مطابق' : '');
  }
};

async function run(a, arg) {
  try { if (!A[a]) throw new Error('أمر غير معروف: ' + a); const m = await A[a](arg); toast(m); status(); return { ok: true, msg: m }; }
  catch (e) { const m = String(e && e.message || e); toast(m, true); return { ok: false, msg: m }; }
}

async function status() {
  const el = $('#st');
  try {
    const p = await ppro.Project.getActiveProject(); if (!p) { el.textContent = 'لا يوجد مشروع مفتوح'; el.className = ''; return; }
    let t = p.name; const s = await p.getActiveSequence();
    if (s) { t += ' › ' + s.name; try { const n = (await (await s.getSelection()).getTrackItems()).length; t += ' › ' + n + ' محدد'; } catch (e) {} }
    el.textContent = t; el.className = 'ok';
  } catch (e) { el.textContent = String(e.message || e); el.className = ''; }
}

const CARDS = [
  { t: '1. جهّز مشروع التدريب', tag: 'setup', p: 'يستورد 4 لقطات من G:\\2026 (جامع الحسن ودرس الشيخ المناعي) إلى المشروع المفتوح، وينشئ منها Sequence جديداً. لا يمس أي Sequence موجود.', b: [['practice', null, 'جهّز لقطات التدريب', 1]] },
  { t: '2. تلوين S-Log3 بـ Lumetri', tag: 'lumetri', p: 'حدد لقطة Log في التايملاين ثم اضغط. يضيف Lumetri Color بقيم المثال المصوّر، وتكمل أنت تحويل اللون.', s: ['حدد اللقطة C9145 في التايملاين.', 'اضغط "أضف Lumetri بقيم المثال".', 'Lumetri Color > Settings > Override Media Color Space = Sony S-Log3/S-Gamut3.Cine.', 'افتح Lumetri Scopes وراقب ألا تتجاوز القمم 100.'], b: [['lumetri', 'base', 'أضف Lumetri بقيم المثال', 1], ['lumetri', 'look', 'لوك دافئ سينمائي']], les: 'lumetri' },
  { t: '3. الانتقالات (Transitions)', tag: 'trans-basic', p: 'انتقالات بريمير 2026 من كل المجلدات (Dissolve و Lights & Blurs و Slide و Animation و Grunge و Wipe). حدد لقطة ثم اختر الانتقال. يُطبّق على نهايتها بالمدة التي تكتبها. "على كل القطعات" يضعه بين كل لقطتين في V1.', s: ['حدد لقطة في التايملاين.', 'اكتب المدة بالثواني (مثلاً 1 أو 0.5).', 'اضغط نوع الانتقال، ثم شغّل حول القطع.', 'جرّب "عرض كل الانتقالات" لتجربة كل نوع في نسختك.'], trans: 1, les: 'trans-basic' },
  { t: '4. المؤثرات (Effects)', tag: 'fx', p: 'أشهر المؤثرات بضغطة على اللقطة المحددة، أو ابحث في كل مؤثرات نسختك.', b: [['fx', 'Gaussian Blur', 'Gaussian Blur'], ['fx', 'Warp Stabilizer', 'Warp Stabilizer'], ['fx', 'Ultra Key', 'Ultra Key'], ['fx', 'Crop', 'Crop'], ['fx', 'Transform', 'Transform'], ['fx', 'Sharpen', 'Sharpen']], fx: 1, les: 'fx-pack' },
  { t: '5. نظّف اللقطة', tag: 'reset', p: 'يحذف كل المؤثرات المضافة والانتقالات من اللقطة المحددة لتعيد التجربة بنفسك. Ctrl+Z يعيدها.', b: [['reset', null, 'احذف المؤثرات والانتقالات']] }
];
const TR = ['Cross Dissolve', 'Film Dissolve', 'Dip to Black', 'Dip to White', 'Blur Dissolve', 'Luma Fade', 'Morph Cut', 'Light Leak', 'Flash', 'Cross Zoom', 'Zoom Blur', 'Directional Blur', 'Lens Blur', 'Whip', 'Push', 'Slide', 'Split', '3D Roll', 'Spin Motion', 'Pop Motion', 'Glitch', 'VHS Damage', 'Page Peel', 'Linear Wipe', 'Soft Wipe', 'Clock Wipe'];

function render() {
  let h = '<p class="intro">كل زر يعمل على المشروع المفتوح في بريمير. جرّب المثال، ادرس النتيجة في Effect Controls، ثم احذفه ونفّذه بيدك. الشرح الكامل والمصوّر في تبويب الدورة.</p>';
  for (const c of CARDS) {
    h += '<div class="card"><h3>' + c.t + '<span class="tag">' + c.tag + '</span></h3><p>' + c.p + '</p>';
    if (c.s) h += '<ol>' + c.s.map(x => '<li>' + x + '</li>').join('') + '</ol>';
    h += '<div class="row">';
    (c.b || []).forEach(b => { h += '<button class="' + (b[3] ? 'p' : '') + '" data-a="' + b[0] + '" data-g="' + (b[1] || '') + '">' + b[2] + '</button>'; });
    if (c.trans) {
      h += '</div><div class="row" style="align-items:center"><span style="margin-left:6px">المدة (ثانية):</span><input id="tdur" value="1" style="width:60px;margin:0 0 6px 6px"></div><div class="row">';
      TR.forEach((t, i) => { h += '<button class="' + (i == 0 ? 'p' : '') + '" data-a="trans" data-g="' + t + '">' + t + '</button>'; });
      h += '<button data-a="transall" data-g="Film Dissolve">Film Dissolve على كل القطعات</button><button data-a="transall" data-g="Dip to Black">Dip to Black على كل القطعات</button><button data-a="transStart" data-g="Dip to Black">Fade in من الأسود (بداية اللقطة)</button><button data-a="listTrans">عرض كل الانتقالات</button></div><div id="tl"></div><div class="row">';
    }
    if (c.fx) h += '</div><input id="fq" placeholder="ابحث عن مؤثر: blur, key, glow..."><div class="row"><button data-a="listFx">ابحث</button></div><div id="fl" style="display:flex;flex-wrap:wrap;max-height:160px;overflow-y:scroll"></div><div class="row">';
    if (c.les) h += '<button data-les="' + c.les + '">الشرح المفصّل والمصوّر</button>';
    h += '</div></div>';
  }
  h += '<div class="card"><h3>صفحات بريمير</h3><p>اختصارات مساحات العمل: Alt+Shift+1 تعلم، 2 تجميع، 3 مونتاج، 4 ألوان، 5 مؤثرات، 6 صوت، 7 جرافيكس.</p></div>';
  $('#prac').innerHTML = h;
}

function tab(n) { $('#t1').className = n == 1 ? 'on' : ''; $('#t2').className = n == 2 ? 'on' : ''; $('#prac').style.display = n == 1 ? 'block' : 'none'; $('#course').style.display = n == 2 ? 'flex' : 'none'; }
function openLesson(id) { $('#wv').src = 'plugin:/course/index.html?host=pr#/e/' + id; tab(2); }

document.addEventListener('click', ev => {
  const b = ev.target.closest ? ev.target.closest('[data-a],[data-les]') : null; if (!b) return;
  if (b.dataset.les) return openLesson(b.dataset.les);
  run(b.dataset.a, b.dataset.g || null);
});
$('#t1').onclick = () => tab(1); $('#t2').onclick = () => tab(2);

// Messages from the course (webview): {cv:'apply', action, arg}
window.addEventListener('message', async e => {
  let m = e.data; if (typeof m == 'string') { try { m = JSON.parse(m); } catch (x) { return; } }
  if (!m || m.cv != 'apply') return;
  const r = await run(m.action, m.arg);
  try { $('#wv').postMessage({ cv: 'result', ok: r.ok, msg: r.msg }); } catch (x) {}
});

entrypoints.setup({ panels: { camvero: { show() { status(); } } } });
render(); status(); setInterval(status, 4000);
