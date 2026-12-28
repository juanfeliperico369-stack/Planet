// Humo: abre el juego en Chromium, recorre pantallas y juega misiones con un piloto simple. Uso: node tools/humo.mjs [carpeta de capturas]
import{readFileSync as lee,mkdirSync}from'node:fs';import{createRequire}from'node:module';const{chromium}=createRequire('/opt/node22/lib/node_modules/')('playwright');
const R=new URL('..',import.meta.url).pathname,S=process.argv[2];if(S)mkdirSync(S,{recursive:true});
const b=await chromium.launch(),fallas=[];
const abre=async(op)=>{const c=await b.newContext(op),p=await c.newPage();p.on('pageerror',e=>fallas.push(e.message+' '+(e.stack||'').split('\n')[1]));p.on('console',m=>m.type()==='error'&&!/404|favicon/.test(m.text())&&fallas.push(m.text()));
  const h=lee(R+'dist/jugar/index.html','utf8').replace(/<meta http-equiv[^>]*>/,'').replace('\n})();</script>','\nwindow.__e=s=>eval(s)})();</script>');await p.route('http://juego.local/**',r=>r.request().url().endsWith('/')?r.fulfill({contentType:'text/html',body:h}):r.fulfill({status:204,body:''}));await p.goto('http://juego.local/');await p.waitForTimeout(400);return p};
const{recorrido}=await import('./humo-propio.mjs');
await recorrido({abre,foto:async(p,n)=>S&&p.screenshot({path:`${S}/${n}.png`}),fallas});
await b.close();console.log(fallas.length?'✗ '+[...new Set(fallas)].join('\n✗ '):'Humo limpio');process.exit(fallas.length?1:0);
