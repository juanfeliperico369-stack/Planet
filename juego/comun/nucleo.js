/* Núcleo común de Planets At War y Duo Blaster · Infinite Tree (OneZero). Sin librerías ni internet. */
const $=s=>document.querySelector(s);
const PI=Math.PI,TAU=PI*2,min=Math.min,max=Math.max,abs=Math.abs,sin=Math.sin,cos=Math.cos,hyp=Math.hypot,piso=Math.floor;
const lim=(n,a,b)=>n<a?a:n>b?b:n,mez=(a,b,t)=>a+(b-a)*t,difAng=(a,b)=>{let d=(b-a)%TAU;return d>PI?d-TAU:d<-PI?d+TAU:d};
/* Azar con semilla (mulberry32): la misma semilla da siempre el mismo mundo. */
function Azar(s){s>>>=0;const f=()=>{s=s+0x6D2B79F5>>>0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  f.e=(a,b)=>a+piso(f()*(b-a+1));f.d=l=>l[piso(f()*l.length)];f.n=(a,b)=>a+f()*(b-a);f.mezcla=l=>{l=l.slice();for(let i=l.length;i>1;){const j=piso(f()*i--);[l[i],l[j]]=[l[j],l[i]]}return l};return f}
const semilla=t=>{let h=2166136261;for(const c of String(t))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
const azar=Azar(Date.now()^Math.random()*1e9);

/* ---------- Página ---------- */
function h(et,at,...hijos){const e=document.createElement(et);for(const k in at||{}){const v=at[k];if(v==null||v===false)continue;
  if(k.startsWith('on'))e.addEventListener(k.slice(2),v);else if(k==='html')e.innerHTML=v;else if(k==='estilo')e.style.cssText=v;else e.setAttribute(k,v===true?'':v)}
  for(const x of hijos.flat(9))if(x!=null&&x!==false)e.append(x);return e}
const boton=(txt,fn,cl='',at={})=>h('button',{class:'b '+cl,type:'button',onclick:e=>{Son.toque();fn(e)},...at},txt);
let avisoT;function aviso(t){const a=$('#aviso');a.textContent=t;a.classList.add('ver');clearTimeout(avisoT);avisoT=setTimeout(()=>a.classList.remove('ver'),2800)}
/* Diálogo: devuelve una promesa con el valor del botón. Escape o el botón B del mando eligen el último. */
function dialogo(titulo,cuerpo,botones=[[T('ok'),1]],cl=''){return new Promise(ok=>{const previo=document.activeElement;
  const cerrar=v=>{caja.remove();dialogo.abiertos--;previo&&previo.isConnected&&previo.focus({preventScroll:true});ok(v)};
  const caja=h('div',{class:'velo',role:'dialog','aria-modal':'true','aria-label':titulo||' '},h('div',{class:'hoja '+cl},titulo&&h('h2',{},titulo),h('div',{class:'cuerpo'},typeof cuerpo==='string'?cuerpo.split('\n').map(p=>h('p',{},p)):cuerpo),
    h('div',{class:'fila fin'},botones.map(([t,v,c,des],i)=>boton(t,()=>cerrar(v),c||(i?'':'fuerte'),{disabled:des})))));
  caja.cerrar=()=>cerrar(botones[botones.length-1][1]);dialogo.abiertos++;$('#capas').append(caja);const f=caja.querySelector('.fin button:not([disabled])');f&&f.focus({preventScroll:true})})}
dialogo.abiertos=0;

/* ---------- Idiomas: claves.txt y un archivo por lengua, alineados por grupos ---------- */
const LENGUAS={es:'Español',en:'English',pt:'Português',fr:'Français',it:'Italiano',ru:'Русский',ja:'日本語',zh:'简体中文',hi:'हिन्दी'};
const TXT=(()=>{const lee=t=>{const o={};for(const l of t.split('\n')){const i=l.indexOf(':');if(i>0&&l[0]!=='#')o[l.slice(0,i).trim()]=l.slice(i+1).trim().split('|').map(s=>s.trim())}return o};
  const cl=lee(TEXTOS.claves),r={};for(const L in LENGUAS){r[L]={};const g=lee(TEXTOS[L]||'');for(const k in g)cl[k]?cl[k].forEach((c,i)=>r[L][c]=g[k][i]):r[L][k]=g[k]}return r})();
function T(k,...p){let t=TXT[A.idioma][k];if(t==null)t=TXT.es[k];if(t==null)return k;if(Array.isArray(t))return p.length?t[p[0]]:t;return p.length?t.replace(/\{(\d)\}/g,(_,i)=>p[i]):t}
const num=n=>new Intl.NumberFormat(A.idioma,{maximumFractionDigits:0}).format(n);

/* ---------- Guardado: todo queda en el equipo del jugador ---------- */
const Bodega={lee(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},
  guarda(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}};
const cifra=o=>btoa(unescape(encodeURIComponent(JSON.stringify(o)))),descifra=t=>JSON.parse(decodeURIComponent(escape(atob(t.trim()))));

/* ---------- Ajustes ---------- */
const TECLAS0={arriba:'KeyW',abajo:'KeyS',izq:'KeyA',der:'KeyD',fuego:'Space',dash:'ShiftLeft',cambio:'KeyQ',bomba:'KeyE',vista:'KeyV',pausa:'Escape'};
const A=Object.assign({idioma:(()=>{for(const l of navigator.languages||[navigator.language]){const c=l.slice(0,2).toLowerCase();if(LENGUAS[c])return c}return'es'})(),
  musica:.6,sonido:.8,texto:1,contraste:false,paleta:0,calma:matchMedia('(prefers-reduced-motion:reduce)').matches,zurdo:false,botones:1,velocidad:1,autoFuego:true,autoMira:true,escudo:false,vibra:true,calidad:'auto',teclas:{...TECLAS0}},Bodega.lee(JUEGO.id+'.ajustes')||{});
A.teclas={...TECLAS0,...A.teclas};
/* Los colores que informan (aliado, rival, botín) cambian con la paleta de visión; además cada uno tiene su forma. */
const PALETAS=[{a:'#4fc3c8',r:'#f0644b',o:'#f6c65b'},{a:'#5aa9ff',r:'#ff9f1c',o:'#fff3b0'},{a:'#36d6c3',r:'#ff5470',o:'#ffffff'}];
let C=PALETAS[A.paleta];
function aplicarAjustes(){C=PALETAS[A.paleta]||PALETAS[0];const r=document.documentElement;r.lang=A.idioma;r.style.setProperty('--tx',A.texto);r.style.setProperty('--bt',A.botones);
  for(const k in C)r.style.setProperty('--c-'+k,C[k]);r.classList.toggle('contraste',A.contraste);r.classList.toggle('quieto',A.calma);r.classList.toggle('zurdo',A.zurdo);Son.volumen();Bodega.guarda(JUEGO.id+'.ajustes',A)}
const vibra=n=>{if(A.vibra&&navigator.vibrate)try{navigator.vibrate(n)}catch(e){}};

/* ---------- Reloj: paso fijo, calidad que se acomoda sola al equipo ---------- */
const Reloj={escena:null,fino:1,_ms:16,_ac:0,_t:0,
  poner(e){const v=Reloj.escena;if(v&&v!==e&&v.libera)v.libera();Reloj.escena=e;Reloj._ac=0;Control.limpiar()},
  arrancar(){const D=1/60;const f=t=>{requestAnimationFrame(f);const dt=min(.1,(t-Reloj._t)/1000);Reloj._t=t;Control.mando();const e=Reloj.escena;if(!e||document.hidden)return;
    if(dt<.09&&dt>0){Reloj._ms+=(dt*1000-Reloj._ms)*.04;if(A.calidad==='auto'){if(Reloj._ms>25)Reloj.fino=max(.5,Reloj.fino-.004);else if(Reloj._ms<17.6)Reloj.fino=min(1,Reloj.fino+.0008)}else Reloj.fino=A.calidad==='alta'?1:.55}
    if(!e.pausa&&!dialogo.abiertos){Reloj._ac=min(.1,Reloj._ac+dt*(e.vel||A.velocidad));while(Reloj._ac>=D){e.paso(D);Reloj._ac-=D;if(Reloj.escena!==e)return}}
    e.pinta(t/1000)};requestAnimationFrame(f)}};
/* Lienzo a la medida de su caja; `tope` limita los píxeles para celulares modestos. */
function lienzo(c,tope=1.6){const r=c.getBoundingClientRect(),d=min(devicePixelRatio||1,tope)*Reloj.fino,w=max(1,r.width*d|0),al=max(1,r.height*d|0);if(abs(c.width-w)>2||abs(c.height-al)>2){c.width=w;c.height=al}
  const x=c.getContext('2d');x.setTransform(c.width/r.width||1,0,0,c.height/r.height||1,0,0);return[x,r.width||1,r.height||1]}

/* ---------- Canal: anuncios, tienda y donación. La tienda pone un `Puente`; sin él no se cobra ni se finge nada. ---------- */
const Canal={tipo:JUEGO.canal,puente:window.Puente||null,
  get abierto(){return Canal.tipo==='pago'},
  puedeVender(){return!!(Canal.puente&&Canal.puente.comprar)},
  /* Uno por nivel superado, nunca dentro de una partida. Sin red de anuncios: tarjeta de la casa. */
  async anuncio(libre){if(libre||Canal.abierto)return;if(Canal.puente&&Canal.puente.anuncio)return new Promise(ok=>{window.finAnuncio=ok;setTimeout(ok,45000);Canal.puente.anuncio()});
    await dialogo(T('casaTit'),[h('p',{},T('casaTxt')),h('p',{class:'suave'},JUEGO.hermano.nombre+' · '+T('hermanoTxt')),h('p',{},h('a',{href:JUEGO.hermano.url,target:'_blank',rel:'noopener'},JUEGO.hermano.url.replace('https://','')))],[[T('seguir'),1]])}};

/* ---------- Pantallas ---------- */
let pantallaActual='';
function pantalla(nombre,...nodos){pantallaActual=nombre;document.body.dataset.p=nombre;const v=$('#vista');v.replaceChildren(...nodos.flat(9).filter(Boolean));v.scrollTop=0;const f=v.querySelector('[data-foco],h1,h2');if(f){f.tabIndex<0&&f.setAttribute('tabindex','-1');f.focus({preventScroll:true})}}
