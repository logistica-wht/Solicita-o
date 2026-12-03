const { app, BrowserWindow, Menu } = require("electron");
const path = require("path");

if (!app.requestSingleInstanceLock()) app.quit();

function criarJanela() {
  const w = new BrowserWindow({
    width: 1280, height: 900,
    title: "Solicitação de Nota Fiscal",
    icon: path.join(__dirname, "icons", "icon-v3-512.png"),
    autoHideMenuBar: true
  });
  w.loadFile(path.join(__dirname, "index.html"));
}

Menu.setApplicationMenu(null);
app.whenReady().then(() => {
  criarJanela();
  app.on("activate", () => { if (!BrowserWindow.getAllWindows().length) criarJanela(); });
});
app.on("window-all-closed", () => { if (process.platform !== "darwin") app.quit(); });
