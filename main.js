const {app,BrowserWindow,ipcMain,Menu}=require("electron");
const path=require("path");
const fs=require("fs/promises");

// Devolve as planilhas das pastas onde estão os arquivos selecionados
ipcMain.handle("nf:vizinhos",async(_e,caminhos)=>{
  const pastas=[...new Set(caminhos.map(c=>path.dirname(c)))],saida=[];
  for(const pasta of pastas){
    for(const d of await fs.readdir(pasta,{withFileTypes:true})){
      if(!d.isFile()||!/\.(xlsx|xlsm|ods|csv)$/i.test(d.name)||d.name.startsWith("~$"))continue;
      try{
        const p=path.join(pasta,d.name),s=await fs.stat(p);
        if(s.size>150*1024*1024)continue;
        saida.push({name:d.name,lastModified:Math.floor(s.mtimeMs),data:await fs.readFile(p)});
      }catch(e){/* arquivo bloqueado ou sem permissão: ignora */}
    }
  }
  return saida;
});

function criarJanela(){
  const w=new BrowserWindow({width:1280,height:900,title:"Solicitação de Nota Fiscal",
    icon:path.join(__dirname,"icons","icon-v3-512.png"),
    webPreferences:{preload:path.join(__dirname,"preload.js"),contextIsolation:true,nodeIntegration:false}});
  w.webContents.on("will-navigate",e=>e.preventDefault());
  w.webContents.setWindowOpenHandler(()=>({action:"deny"}));
  w.loadFile("index.html");
  w.maximize();
}
app.whenReady().then(()=>{Menu.setApplicationMenu(null);criarJanela()});
app.on("window-all-closed",()=>app.quit());
