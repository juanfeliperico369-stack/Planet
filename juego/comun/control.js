/* Un solo lector para teclado, ratón, mando y pantalla táctil. Todo se puede reasignar en Ajustes. */
const Control={tec:{},antes:{},mx:0,my:0,ax:0,ay:0,giro:0,raton:null,tactil:matchMedia('(pointer:coarse)').matches,palos:{},bot:{},pad:null,_pb:{},
  /* Para jugar entre varios en un equipo: mandos que son de otra persona, y si las flechas también lo son */
  ajenos:new Set(),sinFlechas:false,
  limpiar(){Control.tec={};Control.bot={};Control.palos={};Control.antes={};Control.giro=0;Control._clic=false},
  esta(a){return!!(Control.tec[A.teclas[a]]||Control.bot[a]||Control._pb[a]||(a==='fuego'&&Control._clic))},
  /* true solo en el instante en que se pulsa */
  pulso(a){const v=Control.esta(a),r=v&&!Control.antes[a];Control.antes[a]=v;return r},
  leer(){const p=Control.palos,g=Control.pad,k=Control.esta,f=Control.sinFlechas?{}:Control.tec;let x=(k('der')||f.ArrowRight?1:0)-(k('izq')||f.ArrowLeft?1:0),y=(k('abajo')||f.ArrowDown?1:0)-(k('arriba')||f.ArrowUp?1:0);
    if(p.m){x=p.m.x;y=p.m.y}else if(g&&hyp(g[0],g[1])>.18){x=g[0];y=g[1]}const n=hyp(x,y);if(n>1){x/=n;y/=n}Control.mx=x;Control.my=y;
    Control.ax=p.a?p.a.x:g&&hyp(g[2],g[3])>.2?g[2]:0;Control.ay=p.a?p.a.y:g&&hyp(g[2],g[3])>.2?g[3]:0;return Control},
  mando(){const l=mandos();let g=null;const ju=enJuego()&&!dialogo.abiertos;for(const x of l)if(x&&x.connected&&!(ju&&Control.ajenos.has(x.index))){g=x;break}if(!g){Control.pad=null;return}
    Control.pad=g.axes;const b=i=>g.buttons[i]&&g.buttons[i].pressed,P=Control._pb,a={...P};P.fuego=b(7)||b(5);P.dash=b(0);P.cambio=b(3);P.bomba=b(2)||b(6);P.vista=b(8);P.pausa=b(9);P.si=b(0);P.no=b(1);
    const dir=(b(12)||g.axes[1]<-.6)?-1:(b(13)||g.axes[1]>.6)?1:(b(14))?-1:b(15)?1:0;
    if(!enJuego()||dialogo.abiertos){if(dir&&!Control._dir)mueveFoco(dir);if(P.si&&!a.si)document.activeElement&&document.activeElement.click();if(P.no&&!a.no)atras()}Control._dir=dir},
  /* Palancas y botones táctiles sobre el juego. botones: [[acción, símbolo, etiqueta]] */
  tactiles(botones,{mirar=true}={}){const caja=h('div',{class:'tactil'});
    const palo=(k,cl)=>{const z=h('div',{class:'palo '+cl,'aria-hidden':'true'},h('i')),i=z.firstChild;let id=null,ox,oy;const R=()=>46*A.botones;
      const mov=e=>{let x=(e.clientX-ox)/R(),y=(e.clientY-oy)/R();const n=hyp(x,y);if(n>1){x/=n;y/=n}Control.palos[k]={x,y,n};i.style.transform=`translate(${x*34}px,${y*34}px)`};
      z.onpointerdown=e=>{id=e.pointerId;z.setPointerCapture(id);const r=z.getBoundingClientRect();ox=r.left+r.width/2;oy=r.top+r.height/2;mov(e)};z.onpointermove=e=>{if(e.pointerId===id)mov(e)};
      z.onpointerup=z.onpointercancel=e=>{if(e.pointerId===id){id=null;delete Control.palos[k];i.style.transform=''}};return z};
    caja.append(palo('m','pm'));if(mirar)caja.append(palo('a','pa'));
    caja.append(h('div',{class:'botones'},botones.map(([a,s,et])=>{const b=h('button',{type:'button','aria-label':et,title:et,'data-a':a},s);b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);Control.bot[a]=true;b.classList.add('on')};b.onpointerup=b.onpointercancel=()=>{Control.bot[a]=false;b.classList.remove('on')};return b})));return caja},
  /* Ratón: apunta y dispara; en primera persona gira con el puntero capturado. */
  ratonEn(c){c.onpointermove=e=>{if(e.pointerType==='touch')return;const r=c.getBoundingClientRect();Control.raton={x:e.clientX-r.left,y:e.clientY-r.top,t:performance.now()};if(document.pointerLockElement===c)Control.giro+=e.movementX*.0028};
    c.onpointerdown=e=>{if(e.pointerType==='touch')return;Control._clic=true;if(c.dataset.captura==='1'&&c.requestPointerLock){try{const p=c.requestPointerLock();p&&p.catch&&p.catch(()=>{})}catch(_){}}};addEventListener('pointerup',()=>Control._clic=false)}};
const enJuego=()=>!!(Reloj.escena&&Reloj.escena.juego);
function mueveFoco(d){const z=[...document.querySelectorAll('.velo')].pop()||document.body,l=[...z.querySelectorAll('button:not([disabled]),a[href],input,select,textarea')].filter(e=>e.offsetParent);if(!l.length)return;l[(l.indexOf(document.activeElement)+d+l.length)%l.length].focus()}
function atras(){const v=[...document.querySelectorAll('.velo')].pop();if(v){v.cerrar&&v.cerrar();return true}if(enJuego()){Reloj.escena.pausar();return true}return volver()}
let capturaTecla=null;
addEventListener('keydown',e=>{if(capturaTecla){e.preventDefault();capturaTecla(e.code);capturaTecla=null;return}
  if(e.code==='Escape'){e.preventDefault();if(!e.repeat)atras();return}
  if(enJuego()&&!dialogo.abiertos){if(/^(Arrow|Space|Tab)/.test(e.code)||Object.values(A.teclas).includes(e.code))e.preventDefault();Control.tec[e.code]=true;Control.tactil=false;document.body.classList.remove('dedos')}
  else if(/^Arrow(Up|Down)/.test(e.code)&&!/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)){e.preventDefault();mueveFoco(e.code==='ArrowDown'?1:-1)}});
addEventListener('keyup',e=>{Control.tec[e.code]=false});addEventListener('blur',()=>Control.limpiar());
addEventListener('pointerdown',e=>{if(e.pointerType==='touch'&&!Control.tactil){Control.tactil=true}document.body.classList.toggle('dedos',Control.tactil)},true);
addEventListener('contextmenu',e=>{if(e.target.closest('canvas,.tactil'))e.preventDefault()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&enJuego()&&!Reloj.escena.enRed)Reloj.escena.pausar(true)});
window.alAtras=()=>!!atras();
/* Dentro de un marco ajeno el navegador puede negar los mandos: se juega sin ellos. */
function mandos(){try{return navigator.getGamepads?[...navigator.getGamepads()]:[]}catch(e){return[]}}
