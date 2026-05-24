const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("chatApi", {
  sendMessage: async (message) => ipcRenderer.invoke("chat:send", message)
});
