// CAMVERO Remote - web client (phone, tablet, or another PC)
{
const $ = id => document.getElementById(id);
const LS = {
  get(k, d) { try { const v = localStorage.getItem('cvr-' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('cvr-' + k, JSON.stringify(v)); } catch {} }
};
const ALPHA = 'abcdefghjkmnpqrstuvwxyz23456789';
const isTouch = matchMedia('(pointer:coarse)').matches;
const isPC = !isTouch || location.hash === '#pc';
if (isPC) document.body.classList.add('pcmode');
const prefs = Object.assign({ quality: 'auto', speed: 2.25, turn: '', server: '', mode: 'pad' }, LS.get('prefs', {}));
const savePrefs = () => LS.set('prefs', prefs);

// ---------- helpers ----------
const normId = s => String(s || '').toLowerCase().replace(/^cvbh-/, '').replace(/[^a-z0-9]/g, '');
const fmtId = id => normId(id).toUpperCase().replace(/(.{4})(?=.)/g, '$1-');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const randId = n => Array.from(crypto.getRandomValues(new Uint8Array(n)), b => ALPHA[b % ALPHA.length]).join('');
let toastT, recording = false;
function toast(t, ms = 1800) { const el = $('toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), ms); }
function msg(t, cls = '') { const el = $('cMsg'); el.textContent = t; el.className = 'msg ' + cls; }
function serverOpts(s) {
  s = String(s || '').trim(); if (!s) return {};
  try { const u = new URL(/^\w+:\/\//.test(s) ? s : 'https://' + s); return { host: u.hostname, port: +u.port || (u.protocol === 'https:' ? 443 : 80), path: u.pathname || '/', secure: u.protocol === 'https:' }; } catch { return {}; }
}
function iceServers() {
  const list = [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun1.l.google.com:19302'] }, { urls: 'stun:stun.cloudflare.com:3478' }];
  for (const line of String(prefs.turn || '').split(/\n+/)) {
    const [urls, username, credential] = line.trim().split('|');
    if (urls && /^turns?:/.test(urls)) list.push({ urls, username, credential });
  }
  return list;
}
const deviceName = () => /android/i.test(navigator.userAgent) ? 'جوال أندرويد' : /iphone|ipad/i.test(navigator.userAgent) ? 'آيفون / آيباد' : location.hash === '#pc' ? 'CAMVERO Remote (ويندوز)' : 'متصفح كمبيوتر';

// ---------- saved devices ----------
function renderSaved() {
  const list = LS.get('devices', []);
  $('savedWrap').hidden = !list.length;
  $('savedList').innerHTML = list.map((d, i) => `<div class="dev"><span class="ico"><svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg></span><div><b>${esc(d.name || 'كمبيوتر')}</b><small>${esc(fmtId(d.id))}</small></div><button class="pill p sm" data-go="${i}">اتصال</button><button class="del" data-del="${i}" aria-label="حذف">✕</button></div>`).join('');
}
$('savedList').addEventListener('click', e => {
  const list = LS.get('devices', []);
  const go = e.target.closest('[data-go]'), del = e.target.closest('[data-del]');
  if (go) { const d = list[+go.dataset.go]; connect(d.id, d.pin, true); }
  if (del) { list.splice(+del.dataset.del, 1); LS.set('devices', list); renderSaved(); }
});
function rememberDevice(id, pin, name) {
  const list = LS.get('devices', []).filter(d => normId(d.id) !== normId(id));
  list.unshift({ id: normId(id), pin, name, t: Date.now() });
  LS.set('devices', list.slice(0, 12));
}

// ---------- connect form ----------
$('fConnect').addEventListener('submit', e => { e.preventDefault(); connect($('inId').value, $('inPin').value, $('inSave').checked); });
$('inId').addEventListener('input', e => { const v = normId(e.target.value).slice(0, 10); const f = fmtId(v); if (e.target.value !== f) e.target.value = f; });
$('pQuality').value = prefs.quality; $('pQuality').onchange = e => { prefs.quality = e.target.value; savePrefs(); };
$('pSpeed').value = prefs.speed; $('pSpeed').oninput = e => { prefs.speed = +e.target.value; savePrefs(); };
$('pServer').value = prefs.server; $('pServer').onchange = e => { prefs.server = e.target.value.trim(); savePrefs(); };
$('pTurn').value = prefs.turn; $('pTurn').onchange = e => { prefs.turn = e.target.value.trim(); savePrefs(); };

// QR scanning with the phone camera (needs HTTPS + BarcodeDetector, i.e. Chrome on Android)
let scanStream = null, scanning = false;
if ('BarcodeDetector' in window && window.isSecureContext && navigator.mediaDevices) $('btnScan').hidden = false;
$('btnScan').onclick = async () => {
  try {
    const det = new BarcodeDetector({ formats: ['qr_code'] });
    scanStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
    $('scanVid').srcObject = scanStream; await $('scanVid').play();
    $('vScan').hidden = false; scanning = true;
    const tick = async () => {
      if (!scanning) return;
      try {
        const codes = await det.detect($('scanVid'));
        const hit = codes.map(c => c.rawValue).find(v => /#c=/.test(v));
        if (hit) { stopScan(); const p = parseHash(hit.slice(hit.indexOf('#'))); if (p) return connect(p.id, p.pin, true); }
      } catch {}
      setTimeout(tick, 250);
    };
    tick();
  } catch { msg('تعذّر فتح الكاميرا. امسح الكود بتطبيق الكاميرا أو اكتب الرقم والرمز.', 'bad'); }
};
function stopScan() { scanning = false; $('vScan').hidden = true; if (scanStream) scanStream.getTracks().forEach(t => t.stop()); scanStream = null; }
$('scanClose').onclick = stopScan;

// PWA install
let installEvt = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; $('installBtn').hidden = false; });
$('installBtn').onclick = async () => { if (!installEvt) return; installEvt.prompt(); await installEvt.userChoice; installEvt = null; $('installBtn').hidden = true; };
if ('serviceWorker' in navigator && window.isSecureContext && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});

function parseHash(h) {
  const m = /#c=([a-z0-9]+)-(\d{6})/i.exec(h || '');
  return m ? { id: m[1], pin: m[2] } : null;
}

// ---------- session state ----------
let peer = null, conn = null, call = null, hostName = '', screens = [], curScreen = null, connectT = null, pingT = null;
let audioOn = false, quality = prefs.quality, pending = null;

function connect(rawId, pin, save) {
  const id = normId(rawId);
  pin = String(pin || '').trim();
  if (id.length < 6) return msg('رقم الجهاز غير صحيح', 'bad');
  if (!/^\d{6}$/.test(pin)) return msg('رمز الدخول يتكون من 6 أرقام', 'bad');
  disconnect(true);
  pending = { id, pin, save };
  msg('جاري الاتصال…');
  $('btnGo').disabled = true;
  showSession(true);
  $('loadTxt').textContent = 'جاري الوصول إلى الكمبيوتر…';
  peer = new Peer('cvc-' + randId(14), Object.assign({ debug: 1, config: { iceServers: iceServers() } }, serverOpts(prefs.server)));
  const p = peer;
  connectT = setTimeout(() => fail('انتهت المهلة. تأكد أن البرنامج يعمل على الكمبيوتر ومتصل بالإنترنت.'), 25000);
  p.on('open', () => {
    if (peer !== p) return;
    conn = p.connect('cvbh-' + id, { reliable: true, serialization: 'json' });
    conn.on('open', () => conn.send({ t: 'auth', pin, name: deviceName(), quality }));
    conn.on('data', onData);
    conn.on('close', () => { if (peer === p) fail('انقطع الاتصال بالكمبيوتر.'); });
    conn.on('error', () => {});
  });
  p.on('call', c => {
    call = c;
    c.answer();
    c.on('stream', s => attachStream(s));
    c.on('close', () => { if (peer === p) fail('توقف بث الشاشة.'); });
    const pc = c.peerConnection;
    if (pc) pc.addEventListener('connectionstatechange', () => {
      if (pc.connectionState === 'disconnected') $('hStat').textContent = 'الاتصال ضعيف…';
      if (pc.connectionState === 'failed' && peer === p) fail('تعذّر الاتصال المباشر بين الجهازين. جرّب شبكة أخرى أو أضف خادم TURN في الإعدادات.');
    });
  });
  p.on('error', err => {
    if (peer !== p) return;
    if (err.type === 'peer-unavailable') fail('الكمبيوتر غير متصل الآن، أو رقم الجهاز غير صحيح.');
    else if (['network', 'server-error', 'socket-error', 'socket-closed'].includes(err.type)) fail('لا يوجد اتصال بالإنترنت أو خادم الإشارة غير متاح.');
    else console.warn(err);
  });
}

function fail(t) { if (!peer) return; disconnect(true); msg(t, 'bad'); showSession(false); }
function disconnect(quiet) {
  clearTimeout(connectT); clearInterval(pingT);
  try { if (conn && conn.open) { conn.send({ t: 'release' }); conn.send({ t: 'bye' }); } } catch {}
  const p = peer, c = call; peer = null;
  setTimeout(() => { try { c && c.close(); } catch {} try { p && p.destroy(); } catch {} }, 150);
  conn = null; call = null;
  $('vid').srcObject = null;
  $('btnGo').disabled = false;
  closeSheets();
  if (!quiet) { showSession(false); msg('تم قطع الاتصال.'); }
}

function onData(m) {
  if (!m || typeof m !== 'object') return;
  switch (m.t) {
    case 'hello': {
      clearTimeout(connectT);
      hostName = m.name || 'كمبيوتر'; screens = m.screens || []; curScreen = m.screen; audioOn = !!m.audio; quality = m.quality || quality;
      $('hName').textContent = hostName;
      $('bScreens').hidden = screens.length < 2;
      $('bSound').hidden = !audioOn;
      if (pending && pending.save) rememberDevice(pending.id, pending.pin, hostName);
      msg('');
      $('loadTxt').textContent = 'جاري استقبال الشاشة…';
      pingT = setInterval(() => conn && conn.open && conn.send({ t: 'ping', ts: performance.now() }), 2000);
      history.replaceState(null, '', location.pathname + (location.hash === '#pc' ? '#pc' : ''));
      break;
    }
    case 'pong': $('hStat').textContent = `${Math.round(performance.now() - m.ts)} ms · ${qName(quality)}`; break;
    case 'c': setCursor(m.x, m.y); break;
    case 'clip': $('clipTxt').value = m.s || ''; $('clipMsg').textContent = m.s ? 'تم جلب النص من الكمبيوتر' : 'حافظة الكمبيوتر فارغة'; break;
    case 'screen': curScreen = m.id; break;
    case 'bye': {
      const R = { pin: 'رمز الدخول غير صحيح.', busy: 'هناك جهاز آخر يتحكم بهذا الكمبيوتر الآن.', denied: 'تم رفض الطلب من الكمبيوتر.',
        locked: `محاولات خاطئة كثيرة. حاول بعد ${Math.ceil((m.wait || 300) / 60)} دقائق.`, kicked: 'تم قطع الاتصال من الكمبيوتر.',
        capture: 'تعذّر تصوير الشاشة على الكمبيوتر.', timeout: 'انتهت المهلة.' };
      fail(R[m.reason] || 'انتهى الاتصال.');
      if (m.reason === 'pin') { const list = LS.get('devices', []).filter(d => pending && normId(d.id) !== pending.id); LS.set('devices', list); renderSaved(); }
      break;
    }
  }
}
const qName = q => ({ saver: 'توفير', auto: 'تلقائي', high: 'عالية' }[q] || q);
const sendM = m => { try { if (conn && conn.open) conn.send(m); } catch {} };

function attachStream(s) {
  const v = $('vid');
  v.srcObject = s;
  v.muted = true;
  v.play().catch(() => {});
  if (audioOn) { v.muted = false; v.play().catch(() => { v.muted = true; }); }
  syncSound();
  v.onloadedmetadata = v.onresize = () => { layout(); $('loading').hidden = true; };
}

// ---------- views ----------
function showSession(on) {
  $('vConnect').hidden = on; $('vSession').hidden = !on;
  $('loading').hidden = !on ? true : false;
  document.documentElement.style.overflow = on ? 'hidden' : '';
  if (on) { view = { s: 1, x: 0, y: 0 }; applyMode(); $('rot').hidden = !isTouch; setTimeout(() => $('rot').hidden = true, 7000); try { screen.orientation.lock('landscape').catch(() => {}); } catch {} }
  else { try { document.fullscreenElement && document.exitFullscreen(); } catch {} renderSaved(); }
}
$('bExit').onclick = () => disconnect(false);
$('bFull').onclick = () => { const d = document.documentElement; if (document.fullscreenElement) document.exitFullscreen(); else (d.requestFullscreen || d.webkitRequestFullscreen).call(d).catch?.(() => {}); };
$('bHide').onclick = () => { $('hud').classList.add('off'); $('dock').classList.add('off'); $('bShow').hidden = false; closeSheets(); };
$('bShow').onclick = () => { $('hud').classList.remove('off'); $('dock').classList.remove('off'); $('bShow').hidden = true; };
function syncSound() { $('bSound').classList.toggle('muted', $('vid').muted); }
$('bSound').onclick = () => { const v = $('vid'); v.muted = !v.muted; v.play().catch(() => {}); syncSound(); };
$('bScreens').onclick = () => pick('اختر الشاشة', screens.map(s => ({ v: s.id, t: s.name, d: `${s.w}×${s.h}` })), curScreen, v => { sendM({ t: 'screen', id: v }); curScreen = v; });
$('bQual').onclick = () => pick('جودة البث', [
  { v: 'saver', t: 'توفير البيانات', d: '15 إطار · مناسب لبيانات الجوال' },
  { v: 'auto', t: 'تلقائي', d: '30 إطار · وضوح عالٍ للنصوص' },
  { v: 'high', t: 'أعلى جودة', d: '60 إطار · للشبكات السريعة' }], quality, v => { quality = v; sendM({ t: 'quality', q: v }); });
function pick(title, items, cur, fn) {
  $('pickTitle').textContent = title;
  $('pickList').innerHTML = items.map(i => `<button data-v="${esc(i.v)}" class="${i.v === cur ? 'on' : ''}"><b>${esc(i.t)}</b><small>${esc(i.d || '')}</small></button>`).join('');
  $('pickList').onclick = e => { const b = e.target.closest('[data-v]'); if (!b) return; fn(b.dataset.v); closeSheets(); };
  openSheet('sPick');
}

// ---------- sheets ----------
function openSheet(id) {
  const was = !$(id).hidden;
  closeSheets();
  if (was) return;
  $(id).hidden = false;
  document.querySelectorAll(`[data-sheet="${id}"]`).forEach(b => b.classList.add('act'));
}
function closeSheets() {
  document.querySelectorAll('.sheet').forEach(s => s.hidden = true);
  document.querySelectorAll('.dk[data-sheet]').forEach(b => b.classList.remove('act'));
  $('prGroups').classList.remove('editing'); $('prEdit').textContent = 'تخصيص';
  recording = false;
}
document.querySelectorAll('[data-sheet]').forEach(b => b.onclick = () => openSheet(b.dataset.sheet));
document.querySelectorAll('[data-close]').forEach(b => b.onclick = closeSheets);

// ---------- layout / zoom ----------
let view = { s: 1, x: 0, y: 0 }, fit = { w: 0, h: 0, x: 0, y: 0 };
function layout() {
  const v = $('vid'), st = $('stage');
  const vw = v.videoWidth || 16, vh = v.videoHeight || 9, W = st.clientWidth, Hh = st.clientHeight;
  const k = Math.min(W / vw, Hh / vh);
  fit = { w: vw * k, h: vh * k, x: (W - vw * k) / 2, y: (Hh - vh * k) / 2 };
  $('frame').style.width = fit.w + 'px'; $('frame').style.height = fit.h + 'px';
  clampView(); applyView();
}
function clampView() {
  const st = $('stage'), W = st.clientWidth, Hh = st.clientHeight;
  view.s = Math.min(6, Math.max(1, view.s));
  const w = fit.w * view.s, h = fit.h * view.s;
  const minX = Math.min(W - w, (W - w) / 2), maxX = Math.max(0, (W - w) / 2);
  const minY = Math.min(Hh - h, (Hh - h) / 2), maxY = Math.max(0, (Hh - h) / 2);
  view.x = Math.min(maxX, Math.max(minX, view.x));
  view.y = Math.min(maxY, Math.max(minY, view.y));
}
function applyView() {
  if (view.s === 1) { view.x = fit.x; view.y = fit.y; }
  $('frame').style.transform = `translate(${view.x}px,${view.y}px) scale(${view.s})`;
  $('cur').style.transform = `scale(${1 / view.s})`;
}
addEventListener('resize', () => { if (!$('vSession').hidden) layout(); });
// screen point -> normalized remote coords
function toRemote(cx, cy) {
  const r = $('frame').getBoundingClientRect();
  return { x: Math.min(1, Math.max(0, (cx - r.left) / r.width)), y: Math.min(1, Math.max(0, (cy - r.top) / r.height)) };
}
let curPos = { x: .5, y: .5 };
function setCursor(x, y) {
  curPos = { x, y };
  const c = $('cur'); c.style.left = (x * 100) + '%'; c.style.top = (y * 100) + '%';
  if (view.s > 1 && mode === 'pad' && !gesture) followCursor();
}
function followCursor() {
  const st = $('stage'), W = st.clientWidth, Hh = st.clientHeight, m = 60;
  const px = view.x + curPos.x * fit.w * view.s, py = view.y + curPos.y * fit.h * view.s;
  let dx = 0, dy = 0;
  if (px < m) dx = m - px; else if (px > W - m) dx = W - m - px;
  if (py < m + 50) dy = m + 50 - py; else if (py > Hh - m - 80) dy = Hh - m - 80 - py;
  if (dx || dy) { view.x += dx; view.y += dy; clampView(); applyView(); }
}

// ---------- pointer input ----------
let mode = isPC ? 'direct' : prefs.mode;
function applyMode() {
  $('vSession').classList.toggle('pad', mode === 'pad');
  $('dModeTxt').textContent = mode === 'pad' ? 'لوحة لمس' : 'لمس مباشر';
  $('dMode').hidden = isPC && !isTouch;
}
$('dMode').onclick = () => { mode = mode === 'pad' ? 'touch' : 'pad'; prefs.mode = mode; savePrefs(); applyMode(); toast(mode === 'pad' ? 'لوحة لمس: حرّك إصبعك لتحريك المؤشر، المس للنقر' : 'لمس مباشر: المس أي مكان على الشاشة للنقر عليه'); };

const stage = $('stage');
let rafMove = null, lastMove = null;
function queueMove(x, y) { lastMove = { x, y }; if (!rafMove) rafMove = requestAnimationFrame(() => { rafMove = null; sendM({ t: 'mv', x: lastMove.x, y: lastMove.y }); }); }

// Mouse (PC viewer or tablet with mouse)
stage.addEventListener('pointerdown', e => {
  if (e.pointerType !== 'mouse') return;
  e.preventDefault(); stage.setPointerCapture(e.pointerId);
  const p = toRemote(e.clientX, e.clientY); sendM({ t: 'mv', x: p.x, y: p.y });
  sendM({ t: 'bd', b: e.button === 2 ? 2 : e.button === 1 ? 1 : 0 });
});
stage.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const p = toRemote(e.clientX, e.clientY); queueMove(p.x, p.y); });
stage.addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') return; sendM({ t: 'bu', b: e.button === 2 ? 2 : e.button === 1 ? 1 : 0 }); });
stage.addEventListener('contextmenu', e => e.preventDefault());
let wheelAcc = { x: 0, y: 0 }, wheelRaf = null;
stage.addEventListener('wheel', e => {
  e.preventDefault();
  const k = e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? 800 : 1.2;
  wheelAcc.y += -e.deltaY * k; wheelAcc.x += e.deltaX * k;
  if (!wheelRaf) wheelRaf = requestAnimationFrame(() => { wheelRaf = null; const dy = Math.round(wheelAcc.y), dx = Math.round(wheelAcc.x); wheelAcc = { x: 0, y: 0 }; if (dx || dy) sendM({ t: 'wh', dx, dy }); });
}, { passive: false });

// Touch gestures
let touches = new Map(), gesture = null, lastTap = 0, lastTapPos = null, lpT = null;
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const mid = (a, b) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
stage.addEventListener('touchstart', e => {
  e.preventDefault();
  for (const t of e.changedTouches) touches.set(t.identifier, { x: t.clientX, y: t.clientY, sx: t.clientX, sy: t.clientY });
  const pts = [...touches.values()];
  clearTimeout(lpT);
  if (pts.length === 1) {
    const p = pts[0], now = performance.now();
    const dbl = now - lastTap < 320 && lastTapPos && dist(lastTapPos, p) < 40;
    gesture = { kind: 'one', t0: now, moved: false, dragArmed: dbl, dragging: false, lx: p.x, ly: p.y, lt: now };
    if (mode === 'touch') { const r = toRemote(p.x, p.y); sendM({ t: 'mv', x: r.x, y: r.y }); }
    lpT = setTimeout(() => { if (gesture && gesture.kind === 'one' && !gesture.moved) { gesture.long = true; sendM({ t: 'click', b: 2 }); navigator.vibrate?.(25); } }, 550);
  } else if (pts.length === 2) {
    if (gesture && gesture.dragging) sendM({ t: 'bu', b: 0 });
    const [a, b] = pts;
    gesture = { kind: 'two', t0: performance.now(), d0: dist(a, b), m0: mid(a, b), s0: view.s, v0: { x: view.x, y: view.y }, mode: null, moved: false, lm: mid(a, b) };
  } else if (pts.length === 3) { gesture = { kind: 'three', t0: performance.now() }; }
}, { passive: false });

stage.addEventListener('touchmove', e => {
  e.preventDefault();
  for (const t of e.changedTouches) { const o = touches.get(t.identifier); if (o) { o.x = t.clientX; o.y = t.clientY; } }
  const pts = [...touches.values()];
  if (!gesture) return;
  if (gesture.kind === 'one' && pts.length === 1) {
    const p = pts[0];
    if (!gesture.moved && Math.hypot(p.x - p.sx, p.y - p.sy) < 7) return;
    if (gesture.long) return;
    gesture.moved = true; clearTimeout(lpT);
    if (mode === 'pad') {
      if (gesture.dragArmed && !gesture.dragging) { gesture.dragging = true; sendM({ t: 'bd', b: 0 }); }
      const now = performance.now(), dx = p.x - gesture.lx, dy = p.y - gesture.ly, dt = Math.max(1, now - gesture.lt);
      const v = Math.hypot(dx, dy) / dt; // px per ms
      const k = prefs.speed * (1 + Math.min(2.2, v * 1.4)) / view.s;
      gesture.lx = p.x; gesture.ly = p.y; gesture.lt = now;
      gesture.ax = (gesture.ax || 0) + dx * k; gesture.ay = (gesture.ay || 0) + dy * k;
      const ix = Math.trunc(gesture.ax), iy = Math.trunc(gesture.ay);
      if (ix || iy) { gesture.ax -= ix; gesture.ay -= iy; sendM({ t: 'rel', dx: ix, dy: iy }); }
    } else {
      if (!gesture.dragging) { gesture.dragging = true; const r = toRemote(p.sx, p.sy); sendM({ t: 'mv', x: r.x, y: r.y }); sendM({ t: 'bd', b: 0 }); }
      const r = toRemote(p.x, p.y); queueMove(r.x, r.y);
    }
  } else if (gesture.kind === 'two' && pts.length >= 2) {
    const [a, b] = pts, d = dist(a, b), m = mid(a, b);
    if (!gesture.mode) {
      if (Math.abs(d - gesture.d0) > 24) gesture.mode = 'zoom';
      else if (dist(m, gesture.m0) > 10) gesture.mode = 'scroll';
      else return;
    }
    gesture.moved = true;
    if (gesture.mode === 'zoom') {
      const s = Math.min(6, Math.max(1, gesture.s0 * d / gesture.d0));
      // keep the point under the fingers fixed
      const fx = (gesture.m0.x - gesture.v0.x) / gesture.s0, fy = (gesture.m0.y - gesture.v0.y) / gesture.s0;
      view.s = s; view.x = m.x - fx * s; view.y = m.y - fy * s;
      if (s === 1) { view.x = fit.x; view.y = fit.y; }
      clampView(); applyView();
    } else {
      const dy = m.y - gesture.lm.y, dx = m.x - gesture.lm.x;
      gesture.lm = m;
      if (view.s > 1 && mode === 'touch') { view.x += dx; view.y += dy; clampView(); applyView(); }
      else {
        gesture.wy = (gesture.wy || 0) + dy * 4; gesture.wx = (gesture.wx || 0) - dx * 4;
        const wy = Math.trunc(gesture.wy / 30) * 30, wx = Math.trunc(gesture.wx / 30) * 30;
        if (wy || wx) { gesture.wy -= wy; gesture.wx -= wx; sendM({ t: 'wh', dy: wy, dx: wx }); }
      }
    }
  }
}, { passive: false });

function touchEnd(e) {
  e.preventDefault();
  for (const t of e.changedTouches) touches.delete(t.identifier);
  clearTimeout(lpT);
  if (!gesture) return;
  const now = performance.now();
  if (gesture.kind === 'one' && touches.size === 0) {
    if (gesture.dragging) sendM({ t: 'bu', b: 0 });
    else if (!gesture.moved && !gesture.long && now - gesture.t0 < 350) {
      const p = gesture; sendM({ t: 'click', b: 0 });
      lastTap = now; lastTapPos = { x: p.lx, y: p.ly };
    }
    gesture = null;
  } else if (gesture.kind === 'two' && touches.size === 0) {
    if (!gesture.moved && now - gesture.t0 < 400) sendM({ t: 'click', b: 2 });
    gesture = null;
  } else if (gesture.kind === 'three' && touches.size === 0) {
    if (now - gesture.t0 < 400) { $('kbIn').focus(); toast('الكيبورد'); }
    gesture = null;
  } else if (touches.size === 0) gesture = null;
}
stage.addEventListener('touchend', touchEnd, { passive: false });
stage.addEventListener('touchcancel', touchEnd, { passive: false });

// ---------- keyboard ----------
const mods = { ControlLeft: false, AltLeft: false, ShiftLeft: false, MetaLeft: false };
const MOD_LABEL = { ControlLeft: 'Ctrl', AltLeft: 'Alt', ShiftLeft: 'Shift', MetaLeft: 'Win' };
function activeMods() { return Object.keys(mods).filter(k => mods[k]); }
function renderMods() {
  const html = Object.keys(mods).map(k => `<button class="mk ${mods[k] ? 'on' : ''}" data-mod="${k}">${MOD_LABEL[k]}</button>`).join('');
  $('modsRow').innerHTML = html;
  const on = activeMods();
  $('modBar').hidden = !on.length;
  $('modBar').innerHTML = on.map(k => `<span>${MOD_LABEL[k]}</span>`).join('');
}
$('modsRow').addEventListener('click', e => { const b = e.target.closest('[data-mod]'); if (!b) return; mods[b.dataset.mod] = !mods[b.dataset.mod]; renderMods(); });
function clearMods() { let ch = false; for (const k in mods) { if (mods[k]) ch = true; mods[k] = false; } if (ch) renderMods(); }
function pressKey(code) { const keys = [...activeMods(), code]; sendM({ t: 'combo', keys }); clearMods(); }
const charCode = ch => /^[a-z]$/i.test(ch) ? 'Key' + ch.toUpperCase() : /^[0-9]$/.test(ch) ? 'Digit' + ch : ({ ' ': 'Space', '-': 'Minus', '=': 'Equal', '[': 'BracketLeft', ']': 'BracketRight', ';': 'Semicolon', "'": 'Quote', ',': 'Comma', '.': 'Period', '/': 'Slash', '\\': 'Backslash', '`': 'Backquote' }[ch]);
function sendText(s) {
  if (!s) return;
  if (activeMods().length && s.length === 1 && charCode(s)) return pressKey(charCode(s));
  sendM({ t: 'text', s });
}
const KEYS = [['Esc', 'Escape'], ['Tab', 'Tab'], ['Enter', 'Enter'], ['⌫', 'Backspace'], ['Del', 'Delete'], ['Space', 'Space'],
  ['Home', 'Home'], ['End', 'End'], ['PgUp', 'PageUp'], ['PgDn', 'PageDown'], ['Ins', 'Insert'], ['PrtSc', 'PrintScreen'],
  ['←', 'ArrowLeft'], ['↑', 'ArrowUp'], ['↓', 'ArrowDown'], ['→', 'ArrowRight'],
  ...Array.from({ length: 12 }, (_, i) => ['F' + (i + 1), 'F' + (i + 1)]),
  ['Vol−', 'AudioVolumeDown'], ['Vol+', 'AudioVolumeUp'], ['Mute', 'AudioVolumeMute'], ['⏯', 'MediaPlayPause']];
$('kgrid').innerHTML = KEYS.map(([l, c]) => `<button data-k="${c}">${l}</button>`).join('')
  + `<button data-combo="MetaLeft">Win</button><button data-combo="AltLeft,Tab">Alt+Tab</button><button data-combo="MetaLeft,KeyD">Win+D</button><button data-combo="AltLeft,F4">Alt+F4</button><button data-combo="ControlLeft,ShiftLeft,Escape">مدير المهام</button>`;
$('kgrid').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.k) pressKey(b.dataset.k);
  else if (b.dataset.combo) sendM({ t: 'combo', keys: b.dataset.combo.split(',') });
  navigator.vibrate?.(8);
});
renderMods();

// Phone keyboard via a hidden textarea. A sentinel lets us see Backspace even when the box is empty.
const kb = $('kbIn'), BASE = '  ';
let composing = false;
function resetKb() { kb.value = BASE; try { kb.setSelectionRange(BASE.length, BASE.length); } catch {} }
resetKb();
$('dKb').onclick = () => { if (document.activeElement === kb) { kb.blur(); } else { closeSheets(); resetKb(); kb.focus(); } };
kb.addEventListener('focus', () => $('dKb').classList.add('act'));
kb.addEventListener('blur', () => $('dKb').classList.remove('act'));
kb.addEventListener('compositionstart', () => composing = true);
kb.addEventListener('compositionend', () => { composing = false; flushKb(); });
kb.addEventListener('input', () => { if (!composing) flushKb(); });
function flushKb() {
  const v = kb.value;
  if (v.length < BASE.length) { for (let i = 0; i < BASE.length - v.length; i++) pressKey('Backspace'); }
  else if (v.startsWith(BASE)) {
    const s = v.slice(BASE.length);
    if (s === '\n') pressKey('Enter');
    else if (s) s.split(/(\n)/).forEach(part => part === '\n' ? pressKey('Enter') : sendText(part));
  } else sendText(v.replace(/^ +/, ''));
  resetKb();
}
kb.addEventListener('keydown', e => {
  if (e.key === 'Enter') { e.preventDefault(); pressKey('Enter'); }
  else if (e.key === 'Backspace' && kb.value === BASE) { e.preventDefault(); pressKey('Backspace'); }
  else if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Tab', 'Escape'].includes(e.key)) { e.preventDefault(); pressKey(e.key === 'Escape' ? 'Escape' : e.key); }
});

// Physical keyboard (PC viewer, tablet with keyboard): forward every key by its physical code.
const down = new Set();
function typingInUi(e) { const t = e.target; return t !== kb && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT'); }
addEventListener('keydown', e => {
  if ($('vSession').hidden || !conn || typingInUi(e) || e.target === kb) return;
  if (recording) return recordKey(e);
  e.preventDefault();
  if (!e.code || e.code === 'Unidentified') return;
  down.add(e.code); sendM({ t: 'kd', code: e.code });
}, true);
addEventListener('keyup', e => {
  if ($('vSession').hidden || !conn || typingInUi(e) || e.target === kb) return;
  e.preventDefault();
  if (down.delete(e.code)) sendM({ t: 'ku', code: e.code });
}, true);
addEventListener('blur', () => { if (down.size) { down.clear(); sendM({ t: 'release' }); } });

// ---------- Premiere panel ----------
let custom = LS.get('custom', []);
const keyLabel = c => ({ ControlLeft: 'Ctrl', ShiftLeft: 'Shift', AltLeft: 'Alt', MetaLeft: 'Win', ArrowLeft: '←', ArrowRight: '→', ArrowUp: '↑', ArrowDown: '↓', Backquote: '`', Equal: '=', Minus: '-', Comma: ',', Period: '.', Semicolon: ';', Quote: "'", Backslash: '\\', Slash: '/', BracketLeft: '[', BracketRight: ']', Delete: 'Del', Escape: 'Esc' }[c] || c.replace(/^Key|^Digit/, ''));
function renderPr() {
  const g = window.PR_GROUPS || [];
  const btn = (it, cu, i) => `<button class="pb ${cu ? 'cu' : ''}" data-keys="${it[1].join(',')}">${esc(it[0])}<kbd>${esc(it[2] || it[1].map(keyLabel).join('+'))}</kbd>${cu ? `<span class="x" data-delc="${i}" role="button" aria-label="حذف">✕</span>` : ''}</button>`;
  $('prGroups').innerHTML =
    `<div class="grp">أزراري</div><div class="pgrid">${custom.map((c, i) => btn([c.n, c.k], true, i)).join('')}<button class="pb add" id="addCu">+ زر جديد</button></div>`
    + g.map(gr => `<div class="grp">${esc(gr.name)}</div><div class="pgrid">${gr.items.map(it => btn(it)).join('')}</div>`).join('');
}
$('prGroups').addEventListener('click', e => {
  const del = e.target.closest('[data-delc]');
  if (del) { e.stopPropagation(); custom.splice(+del.dataset.delc, 1); LS.set('custom', custom); renderPr(); $('prGroups').classList.add('editing'); return; }
  if (e.target.closest('#addCu')) return openCustom();
  const b = e.target.closest('[data-keys]'); if (!b) return;
  sendM({ t: 'combo', keys: b.dataset.keys.split(',') });
  navigator.vibrate?.(10);
  b.animate?.([{ transform: 'scale(.95)' }, { transform: 'none' }], { duration: 160 });
});
$('prEdit').onclick = () => { const on = $('prGroups').classList.toggle('editing'); $('prEdit').textContent = on ? 'تم' : 'تخصيص'; };
// shuttle (J K L) + jog strip
$('shuttle').innerHTML = [['J', 'KeyJ', 'رجوع'], ['◀', 'ArrowLeft', 'إطار'], ['▶❚❚', 'Space', 'تشغيل', 'play'], ['▶', 'ArrowRight', 'إطار'], ['L', 'KeyL', 'تقديم']]
  .map(([l, c, t, cls]) => `<button class="sc ${cls || ''}" data-k="${c}" title="${t}">${l}</button>`).join('');
$('shuttle').addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) { sendM({ t: 'combo', keys: [b.dataset.k] }); navigator.vibrate?.(8); } });
{
  const jog = $('jog'); let jx = null, acc = 0;
  jog.addEventListener('pointerdown', e => { jx = e.clientX; acc = 0; jog.setPointerCapture(e.pointerId); });
  jog.addEventListener('pointermove', e => {
    if (jx == null) return;
    acc += e.clientX - jx; jx = e.clientX;
    jog.querySelector('.jogTicks').style.backgroundPositionX = acc + 'px';
    while (Math.abs(acc) >= 14) { const dir = acc > 0 ? 1 : -1; acc -= dir * 14; sendM({ t: 'combo', keys: [dir > 0 ? 'ArrowRight' : 'ArrowLeft'] }); navigator.vibrate?.(4); }
  });
  const end = () => jx = null; jog.addEventListener('pointerup', end); jog.addEventListener('pointercancel', end);
}
// custom button editor
const CU_MODS = { ControlLeft: false, ShiftLeft: false, AltLeft: false };

const PICK_KEYS = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map(c => ['Key' + c, c]).concat([...'0123456789'].map(c => ['Digit' + c, c]))
  .concat(KEYS.filter(k => !/Vol|Mute|⏯/.test(k[0])).map(([l, c]) => [c, l])).concat([['Backquote', '`'], ['Equal', '='], ['Minus', '-'], ['Comma', ','], ['Period', '.'], ['Semicolon', ';'], ['Quote', "'"], ['Backslash', '\\'], ['BracketLeft', '['], ['BracketRight', ']'], ['Slash', '/']]);
$('cuKey').innerHTML = PICK_KEYS.map(([c, l]) => `<option value="${c}">${esc(l)}</option>`).join('');
function renderCuMods() { $('cuMods').innerHTML = Object.keys(CU_MODS).map(k => `<button type="button" class="mk ${CU_MODS[k] ? 'on' : ''}" data-cm="${k}">${MOD_LABEL[k]}</button>`).join(''); }
$('cuMods').addEventListener('click', e => { const b = e.target.closest('[data-cm]'); if (b) { CU_MODS[b.dataset.cm] = !CU_MODS[b.dataset.cm]; renderCuMods(); } });
function openCustom() { for (const k in CU_MODS) CU_MODS[k] = false; renderCuMods(); $('cuName').value = ''; closeSheets(); $('sCustom').hidden = false; recording = isPC; }
function recordKey(e) {
  if (e.target === $('cuName')) return;
  e.preventDefault();
  if (/Control|Shift|Alt|Meta/.test(e.code)) return;
  CU_MODS.ControlLeft = e.ctrlKey; CU_MODS.ShiftLeft = e.shiftKey; CU_MODS.AltLeft = e.altKey; renderCuMods();
  if ([...$('cuKey').options].some(o => o.value === e.code)) $('cuKey').value = e.code;
}
$('cuSave').onclick = () => {
  const keys = [...Object.keys(CU_MODS).filter(k => CU_MODS[k]), $('cuKey').value];
  const n = $('cuName').value.trim() || keys.map(keyLabel).join('+');
  custom.push({ n, k: keys }); LS.set('custom', custom); recording = false;
  renderPr(); closeSheets(); openSheet('sPr'); toast('تمت إضافة الزر');
};
document.querySelectorAll('#sCustom [data-close]').forEach(b => b.addEventListener('click', () => recording = false));

// ---------- clipboard ----------
$('clipSend').onclick = () => { sendM({ t: 'clip-set', s: $('clipTxt').value }); $('clipMsg').textContent = 'تم إرسال النص إلى حافظة الكمبيوتر، الصقه بـ Ctrl+V'; };
$('clipGet').onclick = () => { sendM({ t: 'clip-get' }); $('clipMsg').textContent = 'جاري الجلب…'; };
$('clipType').onclick = () => { sendText($('clipTxt').value); $('clipMsg').textContent = 'تمت كتابة النص في الكمبيوتر'; };

// ---------- boot ----------
renderSaved(); renderPr();
const fromHash = parseHash(location.hash);
if (fromHash) {
  $('inId').value = fmtId(fromHash.id); $('inPin').value = fromHash.pin;
  history.replaceState(null, '', location.pathname);
  connect(fromHash.id, fromHash.pin, true);
}
document.addEventListener('visibilitychange', () => { if (document.hidden && conn) { down.clear(); sendM({ t: 'release' }); } });
}
