// Copia la partida a un archivo que Steam puede sincronizar, y la trae si la del archivo es más nueva. Igual en los dos juegos.
const{contextBridge,ipcRenderer}=require('electron'),S='_sello';
const junta=()=>{const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k!==S&&!k.endsWith('.luz'))o[k]=localStorage.getItem(k)}return o};
let antes='';try{const f=ipcRenderer.sendSync('partida:lee');if(f&&f.datos&&Number(f.sello)>Number(localStorage.getItem(S)||0)){for(const k of Object.keys(junta()))localStorage.removeItem(k);for(const[k,v]of Object.entries(f.datos))if(typeof v==='string')localStorage.setItem(k,v);localStorage.setItem(S,String(f.sello))}antes=JSON.stringify(junta())}catch(e){console.error(e.message)}
const guarda=()=>{const d=junta(),t=JSON.stringify(d);if(t===antes)return;antes=t;const sello=Date.now();localStorage.setItem(S,String(sello));ipcRenderer.sendSync('partida:pon',{sello,datos:d})};
setInterval(guarda,4000);addEventListener('pagehide',guarda);document.addEventListener('visibilitychange',guarda);
contextBridge.exposeInMainWorld('Escritorio',{salir(){guarda();ipcRenderer.send('salir')}});
