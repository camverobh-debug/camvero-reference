// Adobe Premiere Pro default Windows shortcuts used by the remote panel.
// Each button: [label, keys (KeyboardEvent.code list), hint]
window.PR_GROUPS = [
  { id: 'play', name: 'التشغيل والتنقل', items: [
    ['تشغيل / إيقاف', ['Space'], 'Space'],
    ['إطار للخلف', ['ArrowLeft'], '←'],
    ['إطار للأمام', ['ArrowRight'], '→'],
    ['القطع السابق', ['ArrowUp'], '↑'],
    ['القطع التالي', ['ArrowDown'], '↓'],
    ['بداية التايم لاين', ['Home'], 'Home'],
    ['نهاية التايم لاين', ['End'], 'End'],
    ['تشغيل من In إلى Out', ['ControlLeft', 'ShiftLeft', 'Space'], 'Ctrl+Shift+Space'],
    ['5 إطارات للخلف', ['ShiftLeft', 'ArrowLeft'], 'Shift+←'],
    ['5 إطارات للأمام', ['ShiftLeft', 'ArrowRight'], 'Shift+→']
  ]},
  { id: 'edit', name: 'التحرير', items: [
    ['قص عند المؤشر', ['ControlLeft', 'KeyK'], 'Ctrl+K'],
    ['قص كل المسارات', ['ControlLeft', 'ShiftLeft', 'KeyK'], 'Ctrl+Shift+K'],
    ['حذف مع سحب الفراغ', ['ShiftLeft', 'Delete'], 'Shift+Del'],
    ['حذف', ['Delete'], 'Del'],
    ['قص البداية للمؤشر', ['KeyQ'], 'Q'],
    ['قص النهاية للمؤشر', ['KeyW'], 'W'],
    ['تراجع', ['ControlLeft', 'KeyZ'], 'Ctrl+Z'],
    ['إعادة', ['ControlLeft', 'ShiftLeft', 'KeyZ'], 'Ctrl+Shift+Z'],
    ['نسخ', ['ControlLeft', 'KeyC'], 'Ctrl+C'],
    ['لصق', ['ControlLeft', 'KeyV'], 'Ctrl+V'],
    ['لصق السمات', ['ControlLeft', 'AltLeft', 'KeyV'], 'Ctrl+Alt+V'],
    ['تحديد الكل', ['ControlLeft', 'KeyA'], 'Ctrl+A'],
    ['ربط / فك الصوت', ['ControlLeft', 'KeyL'], 'Ctrl+L'],
    ['تفعيل / تعطيل المقطع', ['ShiftLeft', 'KeyE'], 'Shift+E'],
    ['السرعة / المدة', ['ControlLeft', 'KeyR'], 'Ctrl+R'],
    ['انتقال فيديو افتراضي', ['ControlLeft', 'KeyD'], 'Ctrl+D'],
    ['انتقال صوت افتراضي', ['ControlLeft', 'ShiftLeft', 'KeyD'], 'Ctrl+Shift+D'],
    ['مطابقة الإطار', ['KeyF'], 'F'],
    ['تثبيت الالتقاط (Snap)', ['KeyS'], 'S']
  ]},
  { id: 'tools', name: 'الأدوات', items: [
    ['التحديد', ['KeyV'], 'V'],
    ['الشفرة', ['KeyC'], 'C'],
    ['تحديد المسار للأمام', ['KeyA'], 'A'],
    ['Ripple Edit', ['KeyB'], 'B'],
    ['Rolling Edit', ['KeyN'], 'N'],
    ['Rate Stretch', ['KeyR'], 'R'],
    ['Slip', ['KeyY'], 'Y'],
    ['Slide', ['KeyU'], 'U'],
    ['القلم', ['KeyP'], 'P'],
    ['اليد', ['KeyH'], 'H'],
    ['التكبير', ['KeyZ'], 'Z'],
    ['النص', ['KeyT'], 'T']
  ]},
  { id: 'mark', name: 'العلامات والمونتاج', items: [
    ['نقطة In', ['KeyI'], 'I'],
    ['نقطة Out', ['KeyO'], 'O'],
    ['ماركر', ['KeyM'], 'M'],
    ['مسح In و Out', ['ControlLeft', 'ShiftLeft', 'KeyX'], 'Ctrl+Shift+X'],
    ['الذهاب إلى In', ['ShiftLeft', 'KeyI'], 'Shift+I'],
    ['الذهاب إلى Out', ['ShiftLeft', 'KeyO'], 'Shift+O'],
    ['إدراج', ['Comma'], ','],
    ['استبدال', ['Period'], '.'],
    ['رفع (Lift)', ['Semicolon'], ';'],
    ['استخراج (Extract)', ['Quote'], "'"]
  ]},
  { id: 'view', name: 'العرض والصوت', items: [
    ['تكبير التايم لاين', ['Equal'], '='],
    ['تصغير التايم لاين', ['Minus'], '-'],
    ['ملاءمة التايم لاين', ['Backslash'], '\\'],
    ['تكبير اللوحة', ['Backquote'], '`'],
    ['ملء الشاشة', ['ControlLeft', 'Backquote'], 'Ctrl+`'],
    ['رندر In إلى Out', ['Enter'], 'Enter'],
    ['رفع الصوت', ['BracketRight'], ']'],
    ['خفض الصوت', ['BracketLeft'], '['],
    ['Audio Gain', ['KeyG'], 'G']
  ]},
  { id: 'file', name: 'الملف', items: [
    ['حفظ', ['ControlLeft', 'KeyS'], 'Ctrl+S'],
    ['حفظ باسم', ['ControlLeft', 'ShiftLeft', 'KeyS'], 'Ctrl+Shift+S'],
    ['تصدير', ['ControlLeft', 'KeyM'], 'Ctrl+M'],
    ['استيراد', ['ControlLeft', 'KeyI'], 'Ctrl+I'],
    ['تسلسل جديد', ['ControlLeft', 'KeyN'], 'Ctrl+N'],
    ['إغلاق النافذة', ['Escape'], 'Esc']
  ]}
];
