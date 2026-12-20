// CAMVERO Reference: Workflow Integration plugin for DaVinci Resolve Studio
const { app, BrowserWindow, ipcMain, shell } = require('electron');
const path = require('path'); const fs = require('fs');
const WI = require('./WorkflowIntegration.node');
const PLUGIN_ID = 'com.camvero.reference';
let win = null, R = null;

async function resolve() {
  if (R) return R;
  if (!(await WI.Initialize(PLUGIN_ID))) throw new Error('تعذر الاتصال بدافنشي');
  R = await WI.GetResolve(); if (!R) throw new Error('تعذر الحصول على Resolve');
  return R;
}
async function pm() { return (await resolve()).GetProjectManager(); }
async function proj() { const p = await (await pm()).GetCurrentProject(); if (!p) throw new Error('لا يوجد مشروع مفتوح'); return p; }
async function tl() { const t = await (await proj()).GetCurrentTimeline(); if (!t) throw new Error('افتح Timeline أولاً'); return t; }
async function item() { const i = await (await tl()).GetCurrentVideoItem(); if (!i) throw new Error('ضع رأس التشغيل على لقطة في التايملاين'); return i; }
async function graph() { const i = await item(); const g = await i.GetNodeGraph(); if (!g) throw new Error('تعذر الوصول لشجرة العقد'); return g; }
const B = '\\'; const G = 'G:' + B + '2026' + B;
const PRACTICE = [
  G + 'جامع الحسن' + B + 'فيديو التعريف والمراكز' + B + 'Footage' + B + 'C9144.MP4',
  G + 'تصوير المركز' + B + 'درس - في الصدق - الشيخ عبدالله المناعي 2026-07-02' + B + 'Footage' + B + 'C7599.MP4',
  G + 'جامع الحسن' + B + 'فيديو التعريف والمراكز' + B + 'Footage' + B + 'C9145.MP4',
  G + 'تصوير المركز' + B + 'درس - في الصدق - الشيخ عبدالله المناعي 2026-07-02' + B + 'Footage' + B + 'C7600.MP4'
];
const DRX = { nodes: 'nodes_window.drx', qual: 'qualifier_floor.drx', tree: 'pro_tree.drx' };

async function status() {
  try {
    const r = await resolve(); const p = await (await r.GetProjectManager()).GetCurrentProject();
    const out = { ok: true, page: await r.GetCurrentPage(), project: p ? await p.GetName() : null };
    if (p) { const t = await p.GetCurrentTimeline(); if (t) { out.timeline = await t.GetName(); const i = await t.GetCurrentVideoItem(); if (i) { out.clip = await i.GetName(); const g = await i.GetNodeGraph(); if (g) out.nodes = await g.GetNumNodes(); } } }
    return out;
  } catch (e) { return { ok: false, error: String(e.message || e) }; }
}

const A = {
  async page(name) { await (await resolve()).OpenPage(name); return 'تم فتح صفحة ' + name; },
  async practice() {
    const m = await pm(); let p = await m.LoadProject('CAMVERO_Practice');
    if (p) { await (await resolve()).OpenPage('color'); return 'تم فتح مشروع التدريب CAMVERO_Practice'; }
    p = await m.CreateProject('CAMVERO_Practice'); if (!p) throw new Error('تعذر إنشاء المشروع');
    await p.SetSetting('timelineResolutionWidth', '1920'); await p.SetSetting('timelineResolutionHeight', '1080'); await p.SetSetting('timelineFrameRate', '25');
    const mp = await p.GetMediaPool(); const items = await mp.ImportMedia(PRACTICE);
    if (!items || !items.length) throw new Error('لم أجد اللقطات في G:\\2026. تأكد أن القرص G متصل');
    const t = await mp.CreateTimelineFromClips('01 Practice Edit', items); await (await resolve()).OpenPage('color'); await m.SaveProject();
    return 'أُنشئ مشروع التدريب بـ ' + items.length + ' لقطات من G:\\2026';
  },
  async drx(key) {
    const f = path.join(__dirname, 'drx', DRX[key]); const g = await graph();
    let ok = await g.ApplyGradeFromDRX(f, 0);
    if (!ok) { const t = await tl(); ok = await t.ApplyGradeFromDRX(f, 0, [await item()]); }
    if (!ok) throw new Error('لم يُطبّق التلوين'); await (await resolve()).OpenPage('color');
    return 'طُبّق المثال على اللقطة الحالية. افتح محرر العقد لترى كل عقدة وإعداداتها';
  },
  async lut() {
    const g = await graph(); const ok = await g.SetLUT(1, 'Sony SLog3 to Rec709.ilut');
    if (!ok) throw new Error('تعذر وضع LUT'); await g.SetNodeLabel(1, 'LUT S-LOG3'); await (await resolve()).OpenPage('color');
    return 'وُضع LUT التحويل Sony S-Log3 إلى Rec.709 على العقدة 01';
  },
  async reset() { const g = await graph(); await g.ResetAllGrades(); return 'أُعيدت اللقطة إلى حالتها الخام. جرّب الخطوات بنفسك'; },
  async markers(steps) {
    const t = await tl(); const i = await item(); const start = await i.GetStart(); const dur = await i.GetDuration();
    const n = steps.length; let ok = 0;
    for (let k = 0; k < n; k++) { const f = Math.floor(start + (dur * k) / Math.max(n, 1)) - (await t.GetStartFrame()); if (await t.AddMarker(f, 'Yellow', 'خطوة ' + (k + 1), steps[k], 1)) ok++; }
    return 'أُضيفت ' + ok + ' علامات بخطوات الدرس على اللقطة الحالية (Markers)';
  },
  async save() { await (await pm()).SaveProject(); return 'حُفظ المشروع'; }
};

function createWindow() {
  win = new BrowserWindow({ width: 1180, height: 860, title: 'المونتاج · CAMVERO Montage', backgroundColor: '#0a0b0e', webPreferences: { preload: path.join(__dirname, 'preload.js') } });
  win.setMenu(null);
  win.webContents.setWindowOpenHandler(({ url }) => { if (/^https?:/.test(url)) shell.openExternal(url); return { action: 'deny' }; });
  win.on('close', () => app.quit());
  win.loadFile('index.html');
}
app.whenReady().then(() => {
  ipcMain.handle('cv:status', status);
  ipcMain.handle('cv:run', async (e, action, arg) => { try { if (!A[action]) throw new Error('أمر غير معروف'); return { ok: true, msg: await A[action](arg) }; } catch (err) { return { ok: false, msg: String(err.message || err) }; } });
  createWindow();
});
app.on('window-all-closed', () => { try { WI.CleanUp(); } catch (e) {} app.quit(); });
