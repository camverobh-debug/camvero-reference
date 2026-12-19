const { contextBridge, ipcRenderer } = require('electron/renderer')
contextBridge.exposeInMainWorld('cv', {
  status: () => ipcRenderer.invoke('cv:status'),
  run: (action, arg) => ipcRenderer.invoke('cv:run', action, arg)
})
