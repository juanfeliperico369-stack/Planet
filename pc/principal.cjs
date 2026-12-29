// Programa de PC: una sola ventana con el juego adentro. Sin internet, sin permisos y sin menús. Igual en los dos juegos.
const{app,BrowserWindow,ipcMain,shell,session,screen}=require('electron'),fs=require('node:fs'),ruta=require('node:path'),J=require('./datos.json');
app.setName(J.titulo);app.setPath('userData',ruta.join(app.getPath('appData'),J.titulo));
if(!app.requestSingleInstanceLock())app.quit();else{
  let v;const D=()=>app.getPath('userData'),F=()=>ruta.join(D(),'partida.json'),E=()=>ruta.join(D(),'ventana.json');
  const lee=f=>{try{return JSON.parse(fs.readFileSync(f,'utf8'))}catch(e){return null}};
  // Se escribe al lado y se cambia de nombre: un corte de luz nunca deja la partida a medias. La anterior queda de respaldo.
  const pon=(f,o)=>{try{const t=f+'.nuevo';fs.writeFileSync(t,JSON.stringify(o));if(fs.existsSync(f))fs.copyFileSync(f,f+'.anterior');fs.renameSync(t,f)}catch(e){console.error(e.message)}};
  const mio=e=>v&&e.sender===v.webContents;
  ipcMain.on('partida:lee',e=>{e.returnValue=mio(e)?lee(F())||lee(F()+'.anterior'):null});
  ipcMain.on('partida:pon',(e,o)=>{if(mio(e)&&o&&typeof o==='object'&&o.datos&&JSON.stringify(o).length<5e6)pon(F(),o);e.returnValue=true});
  ipcMain.on('salir',e=>{if(mio(e))app.quit()});
  app.on('second-instance',()=>{if(v){if(v.isMinimized())v.restore();v.focus()}});app.on('window-all-closed',()=>app.quit());
  app.whenReady().then(()=>{const s=session.defaultSession;s.setPermissionRequestHandler((w,p,ok)=>ok(p==='fullscreen'||p==='clipboard-sanitized-write'));s.setPermissionCheckHandler((w,p)=>p==='fullscreen'||p==='clipboard-sanitized-write');
    // Nada sale a internet: solo se leen archivos del propio juego
    s.webRequest.onBeforeRequest((d,ok)=>ok({cancel:!/^(file|data|blob|devtools):/.test(d.url)}));
    const a=lee(E())||{llena:true},m=screen.getPrimaryDisplay().workAreaSize;
    v=new BrowserWindow({title:J.titulo,width:Math.min(1280,m.width),height:Math.min(800,m.height),minWidth:360,minHeight:420,backgroundColor:J.color,fullscreen:a.llena!==false,autoHideMenuBar:true,show:false,icon:ruta.join(__dirname,'icono.png'),webPreferences:{preload:ruta.join(__dirname,'previo.cjs'),contextIsolation:true,sandbox:true,nodeIntegration:false,spellcheck:false,devTools:false,backgroundThrottling:true}});
    v.removeMenu&&v.removeMenu();v.once('ready-to-show',()=>v.show());const w=v.webContents;
    w.on('before-input-event',(e,k)=>{if(k.type==='keyDown'&&(k.key==='F11'||(k.key==='Enter'&&k.alt))){v.setFullScreen(!v.isFullScreen());e.preventDefault()}});
    for(const n of['enter-full-screen','leave-full-screen'])v.on(n,()=>pon(E(),{llena:v.isFullScreen()}));
    // Los enlaces del juego se abren en el navegador; la ventana nunca navega a otro lado
    w.setWindowOpenHandler(({url})=>{if(J.enlaces.some(u=>u&&url.startsWith(u)))shell.openExternal(url);return{action:'deny'}});w.on('will-navigate',e=>e.preventDefault());
    w.on('render-process-gone',(e,d)=>{if(d.reason!=='clean-exit')v.reload()});
    v.loadFile(ruta.join(__dirname,'juego.html'))})}
