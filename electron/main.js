const { app, ipcMain, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1920,
    height: 1080,
    frame: false,
    icon: path.join(__dirname, 'star-solid.ico'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  win.loadFile(
    path.join(__dirname, 'dist/organize-app/browser/index.html')
  );
  win.maximize();
}

app.whenReady().then(createWindow);

ipcMain.on('close-app', () => {
  app.quit();
});
