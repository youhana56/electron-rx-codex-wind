const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 840,
    title: 'Rx Codex — ECU Pharmacy Library',
    backgroundColor: '#F5F0E8',
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    }
  });
  const menu = Menu.buildFromTemplate([
    { label: '🏠 Home', click: () => win.loadFile('app.html') },
    { label: '⬅ Back', click: () => { if (win.webContents.canGoBack()) win.webContents.goBack(); } },
    { label: '↻ Reload', click: () => win.webContents.reload() }
  ]);
  Menu.setApplicationMenu(menu);
  win.loadFile('app.html');
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
