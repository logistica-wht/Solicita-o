const {contextBridge,ipcRenderer,webUtils}=require("electron");
contextBridge.exposeInMainWorld("nfDesktop",{
  caminho:arquivo=>webUtils.getPathForFile(arquivo),
  vizinhos:caminhos=>ipcRenderer.invoke("nf:vizinhos",caminhos)
});
