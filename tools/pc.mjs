// Arma el programa de PC (Electron) con la versión de pago. Uso: npm run pc [-- windows|windows-arm|linux|mac|mac-intel …]. Sin nombres arma todos.
// Sale en dist/pc/, que no se publica ni se sube al repositorio: es lo que se vende. Descarga Electron una vez y revisa su suma.
import{fileURLToPath,pathToFileURL}from'node:url';import{createRequire}from'node:module';import{readFileSync as lee,writeFileSync as pon,mkdirSync as dir,rmSync,existsSync,cpSync,readdirSync,statSync,renameSync}from'node:fs';import{execFileSync}from'node:child_process';import{createHash}from'node:crypto';import{homedir}from'node:os';
const ELECTRON='45.8.2',EMPACA='20.3.1',R=fileURLToPath(new URL('..',import.meta.url)).replaceAll('\\','/'),J=JSON.parse(lee(R+'juego/juego.json')),V=JSON.parse(lee(R+'package.json')).version;
const TODOS={windows:['win32','x64'],'windows-arm':['win32','arm64'],linux:['linux','x64'],mac:['darwin','arm64'],'mac-intel':['darwin','x64']},q=process.argv.slice(2),malos=q.filter(x=>!TODOS[x]);if(malos.length){console.error('No conozco: '+malos.join(', ')+'. Hay: '+Object.keys(TODOS).join(', '));process.exit(1)}
if(!existsSync(R+'dist/pago/index.html')){console.error('Primero: npm run construir');process.exit(1)}
const G=process.env.ELECTRON_ZIPS||homedir()+'/.cache/juegos-electron',B=`https://github.com/electron/electron/releases/download/v${ELECTRON}/`,D=R+'dist/pc/',P=D+'_fuente/';dir(G,{recursive:true});rmSync(D,{recursive:true,force:true});dir(P,{recursive:true});const TMP=D+'_tmp';dir(TMP,{recursive:true});
const baja=(f,u)=>{if(!existsSync(`${G}/${f}`)){execFileSync('curl',['-sfL','-o',`${G}/${f}.parte`,B+u]);renameSync(`${G}/${f}.parte`,`${G}/${f}`)}};
baja('SUMAS-'+ELECTRON,'SHASUMS256.txt');const sumas=lee(`${G}/SUMAS-${ELECTRON}`,'utf8');
for(const f of['principal.cjs','previo.cjs'])cpSync(R+'pc/'+f,P+f);cpSync(R+'dist/pago/index.html',P+'juego.html');cpSync(R+'web/icono.png',P+'icono.png');
pon(P+'datos.json',JSON.stringify({titulo:J.titulo,color:J.color,enlaces:[J.hermano.url,J.sitio,J.dona].filter(Boolean)}));
pon(P+'package.json',JSON.stringify({name:J.id,productName:J.titulo,version:V,main:'principal.cjs',description:J.titulo,author:'Juan Felipe Rico Vieira'}));
// El empacador se instala una vez, fuera del proyecto
const H=`${G}/empaca-${EMPACA}`;if(!existsSync(H+'/node_modules/@electron/packager')){dir(H,{recursive:true});execFileSync('npm',['install','--no-audit','--no-fund','--silent','--prefix','.','@electron/packager@'+EMPACA],{cwd:H,shell:process.platform==='win32',stdio:['ignore','ignore','inherit']})}
const{packager}=await import(pathToFileURL(createRequire(H+'/x.js').resolve('@electron/packager')).href);
for(const k of q.length?q:Object.keys(TODOS)){const[so,ar]=TODOS[k],z=`electron-v${ELECTRON}-${so}-${ar}.zip`;baja(z,z);const s=createHash('sha256').update(lee(`${G}/${z}`)).digest('hex');if(!sumas.includes(`${s} *${z}`)){rmSync(`${G}/${z}`);throw new Error('La suma de '+z+' no coincide; se borró')}
  await packager({dir:P,name:J.titulo,platform:so,arch:ar,electronVersion:ELECTRON,electronZipDir:G,out:D,tmpdir:TMP,asar:true,overwrite:true,quiet:true,appBundleId:'com.onezero.'+J.id,appCategoryType:'public.app-category.games',appCopyright:'(c) 2024-2026 Juan Felipe Rico Vieira - Infinite Tree (OneZero)',win32metadata:{CompanyName:'Infinite Tree (OneZero)',FileDescription:J.titulo},...(so==='win32'?{icon:R+'pc/icono.ico'}:so==='darwin'?{icon:R+'pc/icono.icns'}:{executableName:J.id})});
  const c=`${D}${J.titulo}-${so}-${ar}`,L=so==='darwin'?`${c}/${J.titulo}.app/Contents/Frameworks/Electron Framework.framework/Versions/A/Resources`:c+'/locales';
  // Solo las lenguas del juego: pesa menos
  if(existsSync(L))for(const f of readdirSync(L))if(/\.(pak|lproj)$/.test(f)&&!/^(es|en|pt|fr|it|ru|ja|zh|hi)[-_.]/.test(f))rmSync(`${L}/${f}`,{recursive:true});
  if(process.env.SIN_ZIP){console.log(k,'armado');continue}const n=`${J.id}-${V}-${k}.zip`;execFileSync('zip',['-qry','-6',D+n,c.slice(D.length)],{cwd:D});console.log(n,Math.round(statSync(D+n).size/1048576)+' MB')}
rmSync(P,{recursive:true,force:true});rmSync(TMP,{recursive:true,force:true});
