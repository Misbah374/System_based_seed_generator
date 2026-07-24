const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const os = require("os");

function createWindow() {
    const win = new BrowserWindow({
        width: 900,
        height: 600,
        webPreferences: {
            preload: path.join(__dirname, "preload.js")
        }
    });

    win.loadFile("index.html");
}

ipcMain.handle("get-system-info", () => {
    return {
        hostname: os.hostname(),
        platform: os.platform(),
        cpuCount: os.cpus().length,
        totalMemory: os.totalmem()
    };
});

app.whenReady().then(createWindow);