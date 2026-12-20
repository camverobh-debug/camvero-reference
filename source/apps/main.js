const {app,BrowserWindow,shell,Menu,session}=require('electron');const path=require('path');
// keep the data folder of earlier versions (favorites, notes, custom images) after the rename
app.setPath('userData',path.join(app.getPath('appData'),'CAMVERO Reference'));
if(!app.requestSingleInstanceLock())app.quit();
let win;
function create(){win=new BrowserWindow({width:1440,height:920,minWidth:900,minHeight:600,backgroundColor:'#0a0b0e',title:'المونتاج · CAMVERO Montage',icon:path.join(__dirname,'app/icon.png'),autoHideMenuBar:true,
 webPreferences:{contextIsolation:true,sandbox:true,nodeIntegration:false}});
 Menu.setApplicationMenu(null);
 win.loadFile(path.join(__dirname,'app/index.html'));
 // Remote control client opens in its own app window; any other external link opens in the browser
 win.webContents.setWindowOpenHandler(({url})=>{
  if(url.startsWith('file:')&&url.includes('/remote/'))return{action:'allow',overrideBrowserWindowOptions:{width:1280,height:820,backgroundColor:'#0a0b0e',autoHideMenuBar:true,title:'CAMVERO Remote',icon:path.join(__dirname,'app/icon.png')}};
  if(/^https?:/.test(url)){shell.openExternal(url);return{action:'deny'}}
  return{action:'deny'}});
 win.webContents.on('will-navigate',(e,url)=>{if(!url.startsWith('file:')){e.preventDefault();if(/^https?:/.test(url))shell.openExternal(url)}});
}
app.on('second-instance',()=>{if(win){if(win.isMinimized())win.restore();win.focus()}});
app.whenReady().then(()=>{session.defaultSession.setPermissionRequestHandler((wc,perm,cb)=>cb(['clipboard-sanitized-write','media','fullscreen'].includes(perm)));create()});
app.on('window-all-closed',()=>app.quit());
