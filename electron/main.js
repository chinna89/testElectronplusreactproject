const path = require("node:path");
const { app, BrowserWindow, ipcMain } = require("electron");

const isDev = Boolean(process.env.VITE_DEV_SERVER_URL);

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 1100,
    height: 760,
    minWidth: 860,
    minHeight: 560,
    title: "Electron React Chat",
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false
    }
  });

  if (isDev) {
    mainWindow.loadURL(process.env.VITE_DEV_SERVER_URL);
    // Only open DevTools automatically when explicitly requested.
    // Set environment variable `OPEN_DEVTOOLS=1` to enable.
    if (process.env.OPEN_DEVTOOLS === "1") {
      mainWindow.webContents.openDevTools({ mode: "detach" });
    }
  } else {
    mainWindow.loadFile(path.join(app.getAppPath(), "dist", "index.html"));
  }
}

ipcMain.handle("chat:send", async (_event, message) => {
  const trimmed = String(message || "").trim();
  if (!trimmed) {
    return "Please type a message before sending.";
  }

  await new Promise((resolve) => setTimeout(resolve, 450));

  return `Echo Bot: ${trimmed}`;
});

app.whenReady().then(() => {
  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
