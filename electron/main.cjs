const { app, BrowserWindow, shell } = require('electron');
const path = require('path');

const isDev = process.env.NODE_ENV === 'development';

let mainWindow;

function createWindow() {
    mainWindow = new BrowserWindow({
        width: 640,
        height: 860,
        minWidth: 560,
        minHeight: 600,
        title: '谷歌邮箱接码助手',
        icon: path.join(__dirname, '../public/favicon.png'),
        webPreferences: {
            preload: path.join(__dirname, 'preload.cjs'),
            contextIsolation: true,
            nodeIntegration: false,
        },
        // Hide default menu bar for a cleaner app feel
        autoHideMenuBar: true,
        backgroundColor: '#fafafa',
    });

    if (isDev) {
        // In dev mode, load the Vite dev server
        mainWindow.loadURL('http://127.0.0.1:5173');
        mainWindow.webContents.openDevTools({ mode: 'detach' });
    } else {
        // In production, load the built files
        mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));
    }

    // Open external links in the system browser, not in Electron
    mainWindow.webContents.setWindowOpenHandler(({ url }) => {
        shell.openExternal(url);
        return { action: 'deny' };
    });
}

app.whenReady().then(() => {
    createWindow();

    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
});

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});
