/* Jugar en compañía dentro de un Ancla, siempre sin servidor: hasta tres personas en el mismo equipo, o dos equipos en la misma red de casa. */
/* ---- Controles de quien acompaña ---- */
/* Un mando propio. Los mismos botones que el de la primera persona */
class ManoPad{constructor(i,n){this.i=i;this.n=n;this.a=0}
  viva(){const g=mandos()[this.i];return!!(g&&g.connected)}
  lee(s){const g=mandos()[this.i];if(!g||!g.connected)return null;const b=i=>!!(g.buttons[i]&&g.buttons[i].pressed),e=i=>g.axes[i]||0,m=hyp(e(0),e(1))>.18,l=max(1,hyp(e(0),e(1))),ap=hyp(e(2),e(3))>.25;let v=0;[b(0),b(2)||b(6),b(1),b(4),b(12),b(3),b(9)].forEach((q,i)=>v|=q?1<<i:0);const n=v&~this.a;this.a=v;if(n&64)setTimeout(()=>Reloj.escena===s&&s.pausar(),0);
    return{mx:m?e(0)/l:0,my:m?e(1)/l:0,ax:ap?e(2):0,ay:ap?e(3):0,ra:null,fu:b(7)||b(5),da:!!(n&1),h:[2,4,8,16].map(q=>!!(n&q)),re:!!(n&32),mi:true,au:A.autoFuego}}}
/* El lado derecho del mismo teclado */
const FLECHAS={da:['ShiftRight','Numpad0'],h:[['Digit7','Numpad1'],['Digit8','Numpad2'],['Digit9','Numpad3'],['Digit0','Numpad4']],re:['Minus','Numpad5'],fu:['Enter','NumpadEnter']};
class ManoFlechas{constructor(n){this.n=n;this.a={}}
  viva(){return true}
  lee(){const t=Control.tec,v=l=>l.some(c=>t[c]),pu=(k,l)=>{const q=v(l),r=q&&!this.a[k];this.a[k]=q;return r};let x=(t.ArrowRight?1:0)-(t.ArrowLeft?1:0),y=(t.ArrowDown?1:0)-(t.ArrowUp?1:0);const n=hyp(x,y);if(n>1){x/=n;y/=n}return{mx:x,my:y,ax:0,ay:0,ra:null,fu:v(FLECHAS.fu),da:pu('d',FLECHAS.da),h:FLECHAS.h.map((l,i)=>pu(i,l)),re:pu('r',FLECHAS.re),mi:true,au:A.autoFuego}}}
/* Quien entró por la red: su equipo manda palancas y botones; si se pausa o se va, su personaje sigue solo */
class ManoRed{constructor(n){this.n=n;this.red=true;this.k=null;this.p=0;this.t=0}
  viva(){return!!(Red.ca&&this.k&&!(this.k[4]&512))}
  toma(m){this.k=m;this.p|=m[4]&126}
  lee(){if(!this.viva())return null;const[mx,my,ax,ay,b]=this.k,p=this.p;this.p=0;const n=max(1,hyp(mx,my)),ra=b&256?Math.atan2(ay,ax):null;return{mx:mx/n,my:my/n,ax:ra==null?ax:0,ay:ra==null?ay:0,ra,fu:!!(b&1),da:!!(p&2),h:[4,8,16,32].map(q=>!!(p&q)),re:!!(p&64),mi:true,au:!!(b&128)}}}
/* Reparte los controles: si hay un mando para cada quien, uno por persona; si no, la primera usa teclado, ratón o pantalla */
function reparto(n){const g=mandos().filter(q=>q&&q.connected).map(q=>q.index),l=[],todos=g.length>=n,libres=todos?g.slice(1):g.slice();l.push(todos?'pad':Control.tactil?'dedos':'tec');for(let i=2;i<=n;i++)l.push(libres.length?libres.shift():Control.tactil&&!Control.tecladoVisto?null:l.includes('flechas')?null:'flechas');return l}
addEventListener('keydown',()=>Control.tecladoVisto=true,{once:true});
function manosDe(n){const l=reparto(n);Control.ajenos=new Set(l.slice(1).filter(Number.isInteger));Control.sinFlechas=l.includes('flechas');return[null,...l.slice(1).map((q,i)=>q==null?null:q==='flechas'?new ManoFlechas(i+2):new ManoPad(q,i+2))]}
const sueltaManos=()=>{Control.ajenos=new Set();Control.sinFlechas=false};

/* ---- Red de casa ---- */
/* Los dos equipos se hablan de forma directa (WebRTC) y el código se pasa a mano. Quien invita lleva la partida; nada sale de la red local. */
const VRED=1;
const Red={pc:null,ca:null,jefe:false,listo:false,al:null,mano:null,
  hay:()=>typeof RTCPeerConnection!=='undefined',
  nueva(){Red.cierra();const p=Red.pc=new RTCPeerConnection({iceServers:[]});p.onconnectionstatechange=()=>{if(/failed|closed|disconnected/.test(p.connectionState))setTimeout(()=>{if(Red.pc===p&&/failed|closed|disconnected/.test(p.connectionState))Red.cae()},2500)};return p},
  usa(c){Red.ca=c;c.onopen=()=>{Red.manda({hola:VRED});Red.abre&&Red.abre()};c.onclose=()=>Red.pc&&Red.cae();c.onmessage=e=>{if(typeof e.data!=='string'||e.data.length>90000)return;let m;try{m=JSON.parse(e.data)}catch(_){return}m&&typeof m==='object'&&Red.recibe(m)}},
  manda(m){const c=Red.ca;if(c&&c.readyState==='open'&&(c.bufferedAmount<60000||!m.s))try{c.send(JSON.stringify(m))}catch(e){}},
  /* Todo lo que llega se revisa: lo que no tiene la forma exacta se descarta */
  recibe(m){if('hola'in m){Red.listo=m.hola===VRED;if(!Red.listo){Red.cierra();aviso(T('otraVer'))}return}if(!Red.listo)return;
    /* Regalar una pieza: sale de una bolsa solo cuando la otra confirma que le cupo */
    if(m.r){const q=m.r,b=S.anc.b,ok=q&&[q.t,q.r,q.n,m.id].every(Number.isInteger)&&q.t>=0&&q.t<3&&q.r>=0&&q.r<5&&q.n>0&&q.n<100&&b.length<BOLSA;if(ok){b.push({t:q.t,r:q.r,n:q.n});guardar();Son.coge();aviso(T('teDieron',nomPieza(b[b.length-1])))}return Red.manda({rk:m.id,ok:ok?1:0})}
    if('rk'in m){const d=Red.dando;Red.dando=null;if(d&&d.id===m.rk){const i=S.anc.b.indexOf(d.p);if(m.ok&&i>=0){S.anc.b.splice(i,1);guardar();aviso(T('leDiste',nomPieza(d.p)))}else aviso(T('noCabe'))}return}
    if(Red.jefe){if(Array.isArray(m.i)&&m.i.length===5&&m.i.every(Number.isFinite)&&Red.mano)Red.mano.toma([...m.i.slice(0,4).map(v=>lim(v,-1,1)),m.i[4]&1023]);return}
    if(m.va){const v=sanaVa(m.va);if(v)entraAncla(v)}else if(m.s&&Red.al){const s=sanaFoto(m.s);if(s)Red.al.recibeFoto(s)}else if(m.f&&Red.al)Red.al.termina(!!m.f.ok);else if(m.x&&Red.al)Red.al.afuera()},
  cae(){if(!Red.pc)return;const inv=!Red.jefe,j=Red.al;Red.cierra();aviso(T('seFue'));if(inv&&(j||pantallaActual==='espera')){document.querySelectorAll('.velo').forEach(v=>v.cerrar&&v.cerrar());sinJuego();anclas()}},
  cierra(){const p=Red.pc,c=Red.ca;Red.pc=Red.ca=Red.al=Red.mano=Red.dando=null;Red.listo=Red.jefe=false;try{c&&c.close();p&&p.close()}catch(e){}},
  /* Código corto: solo lo indispensable de la descripción de sesión */
  async codigo(p){await new Promise(ok=>{if(p.iceGatheringState==='complete')return ok();p.addEventListener('icegatheringstatechange',()=>p.iceGatheringState==='complete'&&ok());setTimeout(ok,2500)});const s=p.localDescription.sdp,f=r=>(s.match(r)||[])[1]||'';const cs=[...s.matchAll(/a=candidate:\S+ 1 udp (\d+) (\S+) (\d+) typ host/gi)].slice(0,3).map(m=>m[2]+','+m[3]);
    const fp=f(/a=fingerprint:sha-256 (\S+)/i).replace(/:/g,''),b=btoa(String.fromCharCode(...fp.match(/../g).map(x=>parseInt(x,16))));return'PAW'+btoa([p.localDescription.type==='offer'?'o':'a',f(/a=ice-ufrag:(\S+)/),f(/a=ice-pwd:(\S+)/),b,cs.join(';')].join('|')).replace(/=+$/,'')},
  lee(t){t=t.replace(/\s+/g,'');if(!/^PAW[\w+/]{60,900}$/.test(t))throw Error('código');const[ty,u,w,b,c]=atob(t.slice(3)).split('|');if(!/^[oa]$/.test(ty)||!/^[\w+/]{4,32}$/.test(u)||!/^[\w+/]{20,64}$/.test(w)||!c)throw Error('código');const fp=[...atob(b)].map(x=>x.charCodeAt(0).toString(16).padStart(2,'0').toUpperCase());if(fp.length!==32)throw Error('código');
    const can=c.split(';').map((q,i)=>{const[ip,pu]=q.split(',');if(!/^[\w.:-]{3,80}$/.test(ip)||!(+pu>0&&+pu<65536))throw Error('código');return`a=candidate:${i+1} 1 udp ${2113937151-i} ${ip} ${+pu} typ host\r\n`}).join('');
    return{type:ty==='o'?'offer':'answer',sdp:`v=0\r\no=- 1 2 IN IP4 127.0.0.1\r\ns=-\r\nt=0 0\r\na=group:BUNDLE 0\r\nm=application 9 UDP/DTLS/SCTP webrtc-datachannel\r\nc=IN IP4 0.0.0.0\r\n${can}a=ice-ufrag:${u}\r\na=ice-pwd:${w}\r\na=fingerprint:sha-256 ${fp.join(':')}\r\na=setup:${ty==='o'?'actpass':'active'}\r\na=mid:0\r\na=sctp-port:5000\r\na=max-message-size:262144\r\n`}},
  async invita(){const p=Red.nueva();Red.jefe=true;Red.usa(p.createDataChannel('paw'));await p.setLocalDescription(await p.createOffer());return Red.codigo(p)},
  async responde(t){const o=Red.lee(t);if(o.type!=='offer')throw Error('código');const p=Red.nueva();p.ondatachannel=e=>Red.usa(e.channel);await p.setRemoteDescription(o);await p.setLocalDescription(await p.createAnswer());return Red.codigo(p)},
  async acepta(t){const o=Red.lee(t);if(o.type!=='answer')throw Error('código');await Red.pc.setRemoteDescription(o)}
};
/* ---- La foto de la partida: quien invita la manda veinte veces por segundo ---- */
const r2=v=>Math.round((v||0)*100)/100;
Anclas.prototype.fotoRed=function(){const col=c=>/^#[0-9a-f]{6}$/i.test(c)?c:'#ffffff';return{g:r2(this.seg),nu:this.esq.map(u=>this.numero(u)),tu:this.esq.findIndex(u=>u.mano&&u.mano.red),
  e:this.esq.map(u=>[u.x,u.y,u.a,u.v,u.es,u.caido?1:0,u.at,u.du||.5,u.da,u.dv,u.re||0,u.inv,...u.h].map(r2)),
  n:this.ene.slice(0,60).map(e=>[e._n||(e._n=this._nn=(this._nn||0)+1),e.t==='j'?99:e.t,e.x,e.y,e.a,e.v,e.mv,e.el?1:0,e.r,e.tel||0,e.fase||0,e.sa||0,e.fr||0,e.su||0].map(r2)),
  b:this.balas.slice(0,180).map(b=>[r2(b.x),r2(b.y),r2(b.vx),r2(b.vy),b.mio?1:0,r2(b.r),col(b.c)]),c:this.cosas.slice(0,60).map(c=>[c.k,r2(c.x),r2(c.y)]),z:this.zon.slice(0,12).map(z=>[r2(z.x),r2(z.y),r2(z.r),r2(z.t),col(z.c)]),q:this.nace.map(q=>[r2(q.x),r2(q.y),r2(q.t),r2(q.m),q.k==='j'?1:0]),
  r:this.rayos.slice(0,24).map(q=>[r2(q.x),r2(q.y),q.l==null?-1:r2(q.l),r2(q.a),r2(q.r),r2(q.t),r2(q.m),q.z?1:0,r2(q.an||.5),col(q.c)]),o:this.tor.slice(0,6).map(o=>[r2(o.x),r2(o.y),r2(o.a),col(o.c)]),
  h:this.sal.reduce((a,s,i)=>a|(s.hecha?1<<i:0),0),k:this.cerr?this.sal.indexOf(this.cerr):-1,a:this.abierta?1:0,j:(this.rotas||[]).slice(-200)}};
const hexOk=c=>typeof c==='string'&&/^#[0-9a-f]{6}$/i.test(c);
/* Lista de filas con números finitos; las posiciones de `tx` son textos que pasan su propia prueba */
function filas(l,max0,n,tx={}){return Array.isArray(l)&&l.length<=max0&&l.every(f=>Array.isArray(f)&&f.length===n&&f.every((v,i)=>tx[i]?tx[i](v):Number.isFinite(v)&&abs(v)<1e7))}
const dentroG=(l,a=0)=>l.every(f=>f[a]>=0&&f[a]<G&&f[a+1]>=0&&f[a+1]<G);
function sanaFoto(s){if(!s||typeof s!=='object'||!filas(s.e,3,16)||s.e.length!==3||!filas(s.n,60,14)||!filas(s.b,180,7,{6:hexOk})||!filas(s.c,60,3,{0:k=>/^(botin[0-4]|cofre|vida|sal|fuente)$/.test(k)})||!filas(s.z,12,5,{4:hexOk})||!filas(s.q,40,5)||!filas(s.r,24,10,{9:hexOk})||!filas(s.o,6,4,{3:hexOk}))return null;
  if(!dentroG(s.e)||!dentroG(s.n,2)||!dentroG(s.c,1)||!s.n.every(e=>e[1]===99||Number.isInteger(e[1])&&e[1]>=0&&e[1]<11))return null;if(![s.g,s.tu,s.h,s.k,s.a].every(Number.isFinite)||!Array.isArray(s.nu)||s.nu.length!==3||!s.nu.every(Number.isFinite)||!Array.isArray(s.j)||s.j.length>200||!s.j.every(v=>Number.isInteger(v)&&v>=0&&v<G*G))return null;return s}
function sanaVa(v){if(!v||![v.e,v.p,v.s].every(Number.isInteger)||v.e<0||v.e>9||v.p<1||v.p>999||!Array.isArray(v.eq)||v.eq.length!==3||!Number.isInteger(v.tu)||v.tu<0||v.tu>2)return null;const eq=[];for(const q of v.eq){if(!Array.isArray(q)||q.length!==6||!GENTE.includes(q[0])||!q.slice(1).every(n=>Number.isFinite(n)&&n>=0&&n<1e6))return null;eq.push({id:q[0],n:lim(q[1]|0,1,99),F:{vida:max(1,q[2]),dano:q[3],rec:q[4],cr:q[5]}})}return{e:v.e,p:v.p,sem:v.s,eq,tu:v.tu}}

/* ---- El Ancla vista por quien entró ---- */
class AnclasInv extends Anclas{
  constructor(o){super(o);this.enRed=true;this.nus=[1,2,0];this.ens=new Map();this.toma(o.tu);this._mudo=0;for(const u of this.esq){u.tx=u.x;u.ty=u.y}}
  gente(){return this.esq?this.esq.filter((u,i)=>!u.caido&&(u===this.j||this.nus&&this.nus[i])):[]}
  get varios(){return false}
  numero(u){return this.nus[u.i]}
  oleada(){}
  recibeFoto(s){if(this.fin)return;this._mudo=0;this.seg=s.g;this.nus=s.nu.map(n=>lim(n|0,0,3));if(s.tu>=0&&s.tu<3&&s.tu!==this.act)this.toma(s.tu|0);
    s.e.forEach((f,i)=>{const u=this.esq[i],yo=u===this.j,v0=u.v,ca=u.caido;[u.tx,u.ty]=f;if(!yo)u.a=f[2];u.v=f[3];u.es=f[4];u.caido=f[5];if(abs(f[6]-u.at)>.2||!f[6])u.at=f[6];u.du=max(.1,f[7]);u.da=f[8];u.dv=f[9];if(yo&&f[10]>(u.re||0)+.03)Son.tiro(u.id==='ilan'?1:u.id==='sool'?4:u.id==='eco'?6:0);u.re=f[10];u.inv=f[11];u.hm=u.hm||[];for(let n=0;n<4;n++){if(f[12+n]>(u.h[n]||0)+.3)u.hm[n]=f[12+n];u.h[n]=f[12+n]}
      if(yo&&u.v<v0-.5&&!this._pri){this.rojo=.3;this.sac=max(this.sac,.3);Son.dano()}if(!ca&&u.caido)Son.mal();if(hyp(u.x-u.tx,u.y-u.ty)>2.6){u.x=u.tx;u.y=u.ty}});
    const vis=new Set();for(const f of s.n){const[n,t,x,y,a,v,mv,el,r,tel,fase,sa,fr,su]=f;vis.add(n);let e=this.ens.get(n);if(!e){e={t:t===99?'j':t,x,y,g:0,es:0,dor:false,_n:n,ve:1.5,ca:1};this.ens.set(n,e)}if(v<e.v-.4){e.g=.1;this.chispa(x,y,'#fff',.7);const d=Math.round(e.v-v);this.nums.length<30&&this.nums.push({e,x:x+azar.n(-.3,.3),y:y-.6,t:.6,n:d});if(this.t-(this._gs||0)>.07){this._gs=this.t;Son.golpe()}}Object.assign(e,{tx:x,ty:y,a,v,mv:max(1,mv),el,r:lim(r,.1,2),tel,fase:lim(fase|0,0,2),sa,fr,su});if(t===99)this.boss=e}
    for(const[n,e]of this.ens)if(!vis.has(n)){this.ens.delete(n);if(e===this.boss)this.boss.v=0;for(let i=0;i<9;i++)this.chispa(e.x,e.y,i%2?C.o:C.r,1.3);Son.estalla(e.t==='j'?1.6:.4)}this.ene=[...this.ens.values()];
    this.balas=s.b.map(b=>({x:b[0],y:b[1],vx:b[2],vy:b[3],mio:!!b[4],r:lim(b[5],.05,1),c:b[6],v:1,ya:[],d:0}));this.cosas=s.c.map(c=>({k:c[0],x:c[1],y:c[2],fijo:c[0]==='fuente'?1:0}));this.zon=s.z.map(z=>({x:z[0],y:z[1],r:lim(z[2],.2,8),t:z[3],c:z[4]}));this.nace=s.q.map(q=>({x:q[0],y:q[1],t:q[2],m:max(.1,q[3]),k:q[4]?'j':0}));
    this.rayos=s.r.map(q=>({x:q[0],y:q[1],l:q[2]<0?null:lim(q[2],0,60),a:q[3],r:lim(q[4],0,12),t:q[5],m:max(.1,q[6]),z:q[7]?3.4:0,an:q[8],c:q[9]}));this.tor=s.o.map(o=>({x:o[0],y:o[1],a:o[2],c:o[3]}));
    this.sal.forEach((q,i)=>q.hecha=s.h>>i&1);const ce=s.k>=0&&s.k<this.sal.length?this.sal[s.k]:null;if(ce!==this.cerr){this.cerr=ce;ce?Son.nota(150,.35,{tipo:'square',v:.1,baja:80,corte:900}):Son.bien()}if(s.a&&!this.abierta)aviso(T('salidaAbierta'));this.abierta=!!s.a;
    const ro=this._ro||(this._ro=new Set());for(const k of s.j)if(!ro.has(k)){ro.add(k);if(this.g[k]===2){const n=this.cosas.length;Suelo.prototype.rompe.call(this,k%G,piso(k/G));this.cosas.length=n}}this._pri=0}
  rompe(){}
  paso(D){if(this.fin)return super.paso(D);this.t+=D;this._mudo+=D;const k=Control.leer(),j=this.j;for(const u of this.esq){for(let i=0;i<4;i++)if(u.h[i]>0)u.h[i]-=D;u.dv-=D;u.da-=D;u.inv-=D;u.re=max(0,(u.re||0)-D);if(u.at>0&&(u.at+=D/u.du)>=1)u.at=0;u.cae=u.caido?min(1,(u.cae||0)+D*1.25):max(0,(u.cae||0)-D*1.6)}
    this.sac*=.9;this.rojo=max(0,(this.rojo||0)-D);const pu=a=>Control.pulso(a),g=Control.pad&&mandos().find(q=>q&&q.connected),pb=i=>!!(g&&g.buttons[i]&&g.buttons[i].pressed),ra=Control.raton&&!Control.tactil&&!Control.pad?Math.atan2(Control.raton.y-(this.py||0),Control.raton.x-(this.pxx||0)):null;pu('vista');
    let b=(Control.esta('fuego')?1:0)|(pu('dash')?2:0)|(pu('cambio')||this._pide!=null?64:0)|(A.autoFuego&&(Control.tactil||Control.pad)?128:0)|(ra!=null?256:0),v=0;this._pide=null;['bomba','hab2','hab3','hab4'].forEach((a,i)=>{const m=i&&pb([0,1,4,12][i]);if(pu(a)||m&&!(this._mb&1<<i))b|=4<<i;if(m)v|=1<<i});this._mb=v;
    if(!j.caido){if((this._b=(this._b||0)-D)<=0){this._b=.12;this.bl=this.cerca(j.x,j.y,10)}const bl=this.bl&&this.bl.v>0?this.bl:null;if(hyp(k.ax,k.ay)>.25)j.a=Math.atan2(k.ay,k.ax);else if(ra!=null)j.a=ra;else if(bl&&A.autoMira)j.a=Math.atan2(bl.y-j.y,bl.x-j.x);else if(hyp(k.mx,k.my)>.1)j.a+=difAng(j.a,Math.atan2(k.my,k.mx))*min(1,16*D);
      /* Tu personaje responde al instante; el equipo que invita corrige con suavidad */if(j.da<=0)this.mueve(j,k.mx*this.H.vel*D,k.my*this.H.vel*D,.28)}
    this._en=(this._en||0)-D;if(this._en<=0||b&126){this._en=1/30;Red.manda({i:[r2(k.mx),r2(k.my),ra==null?r2(k.ax):r2(cos(ra)),ra==null?r2(k.ay):r2(sin(ra)),b]})}
    for(const u of this.esq){const q=min(1,(u===j&&u.da<=0?6:16)*D);u.x+=(u.tx-u.x)*q;u.y+=(u.ty-u.y)*q}for(const e of this.ene){const q=min(1,16*D);e.x+=(e.tx-e.x)*q;e.y+=(e.ty-e.y)*q;e.g-=D}
    for(const l of this.balas){l.x+=l.vx*D;l.y+=l.vy*D;if(this.solido(l.x,l.y))l.v=0}this.balas=this.balas.filter(l=>l.v>0);for(const q of this.rayos)q.t-=D;this.rayos=this.rayos.filter(q=>q.t>0);for(const q of this.nace)q.t=max(.01,q.t-D);for(const z of this.zon)z.t-=D;this.explora(D);this.polvo(D)}
  hud(x,w,h2){super.hud(x,w,h2);if(this._mudo>1&&!this.fin){x.textAlign='center';x.font='800 20px '+LET;textoHud(x,T('esperando'),w/2,h2*.4,'#f6e3b5')}}
  termina(ok){this.acaba(ok)}
  afuera(){if(!this.fin&&Red.al===this){Red.al=null;espera()}}
  async pausar(q){if(this.pausa||this.fin)return;Red.manda({i:[0,0,0,0,512]});this.pausa=true;const r=await dialogo(T('pausa'),T('pausaInv'),[[T('seguir'),0],[T('ajustes'),1],[T('salir'),3]]);if(r===1)await abrirAjustes();this.pausa=false;Control.limpiar();if(r===3&&Reloj.escena===this){Red.cierra();sinJuego();anclas()}}
}
/* Quien invita manda la foto, avisa el final y anuncia si se devuelve */
{const paso=Anclas.prototype.paso,acaba=Anclas.prototype.acaba;Anclas.prototype.paso=function(D){paso.call(this,D);if(Red.jefe&&this.esq.some(u=>u.mano&&u.mano.red)&&(this._fr=(this._fr||0)-D)<=0){this._fr=.05;Red.manda({s:this.fotoRed()})}};
 Anclas.prototype.acaba=function(ok){const y=this.fin;acaba.call(this,ok);if(!y&&this.fin&&Red.jefe){Red.manda({s:this.fotoRed()});Red.manda({f:{ok:ok?1:0}})}}}

/* ---- Pantallas ---- */
let nPer=1;
const conRed=()=>Red.jefe&&Red.listo&&Red.ca;
/* Arma la partida con quienes estén: personas de este equipo y, si hay red, quien entró */
function manosAncla(){const m=manosDe(nPer);while(m.length<3)m.push(null);Red.mano=null;if(conRed()){const i=m[2]?-1:2;if(i>0){let n=2;while(m.some(q=>q&&q.n===n))n++;m[i]=Red.mano=new ManoRed(n)}}return m}
function avisaRed(e,p,sem,m){const tu=m.findIndex(q=>q&&q.red);if(tu<0)return;Red.manda({va:{e,p,s:sem,tu,eq:S.anc.eq.map(id=>{const F=fuerzaEsc(id);return[id,S.anc.p[id].n,F.vida,F.dano,F.rec,F.cr]})}})}
function panelJuntos(re){const l=reparto(nPer),txt=q=>q==null?T('faltaMando'):q==='tec'?T('manoTec'):q==='dedos'?T('manoDedos'):q==='flechas'?T('manoFle'):T('manoPad');
  return h('section',{class:'juntos'},h('h2',{},T('juntos')),h('p',{class:'suave'},T('juntosTxt')),h('div',{class:'fila',role:'group','aria-label':T('personas')},[1,2,3].map(n=>boton(T('nPersonas',n),()=>{nPer=n;re()},'chico'+(nPer===n?' fuerte':''),{'aria-pressed':nPer===n?'true':'false',disabled:n===3&&!!conRed()}))),
    nPer>1&&h('ul',{class:'fichas'},l.map((q,i)=>h('li',{},h('b',{},i+1),' ',txt(q)))),
    conRed()?h('p',{},T('conectado')):null,h('div',{class:'fila'},conRed()?[boton(T('darPieza'),()=>darPieza().then(re),'chico'),boton(T('desconectar'),()=>{Red.cierra();re()},'chico')]:[boton(T('invitarWifi'),()=>invita().then(re),'chico'),boton(T('unirse'),()=>unirse(),'chico')]))}
/* Lo que en un mundo con servidores sería venta entre jugadores: aquí se regala de mano a mano, sin dinero */
async function darPieza(){const l=[...S.anc.b].sort((a,b)=>b.r-a.r||b.n-a.n);if(!l.length)return dialogo(T('darPieza'),T('sinPiezas'));let el=null;await dialogo(T('darPieza'),h('div',{class:'lista'},l.map(p=>h('div',{class:'pide'},h('b',{class:'crece',estilo:'color:'+RAREZA[p.r]},nomPieza(p)),boton(T('dar'),e=>{el=p;const v=[...document.querySelectorAll('.velo')].pop();v&&v.cerrar()},'chico')))),[[T('volver'),0]]);if(el&&conHilo()&&!Red.dando){const id=azar.e(1,1e6);Red.dando={id,p:el};Red.manda({r:{t:el.t,r:el.r,n:el.n},id});setTimeout(()=>{if(Red.dando&&Red.dando.id===id)Red.dando=null},8000)}}
const conHilo=()=>Red.listo&&Red.ca&&Red.ca.readyState==='open';
const areaCod=(v,ro)=>h('textarea',{rows:4,spellcheck:'false',autocomplete:'off',autocapitalize:'off',readonly:ro,'aria-label':T(ro?'tuCodigo':'suCodigo')},v||''),pasoCod=(t,...x)=>h('div',{class:'paso'},h('b',{},t),...x),mandaCod=a=>h('div',{},dibujaQR(a.value),h('div',{class:'fila'},boton(T('copiar'),()=>copia(a.value),'chico'),navigator.share&&boton(T('compartir'),()=>navigator.share({text:a.value}).catch(()=>{}),'chico')));
const cierraVelos=()=>{for(const v of[...document.querySelectorAll('.velo')].reverse())v.cerrar&&v.cerrar()};
async function invita(){if(!Red.hay())return dialogo(T('invitarWifi'),T('sinRed'));let ok=false,t;Red.abre=()=>{ok=true;if(nPer>2)nPer=2;setTimeout(cierraVelos,0)};try{t=await Red.invita()}catch(e){Red.cierra();return dialogo(T('invitarWifi'),T('sinRed'))}
  const a=areaCod(t,true),b=areaCod();await dialogo(T('invitarWifi'),h('div',{},h('p',{class:'suave'},T('redPasos',0)),pasoCod('1 · '+T('tuCodigo'),a,mandaCod(a)),pasoCod('2 · '+T('suCodigo'),b,boton(T('conectar'),async()=>{try{await Red.acepta(b.value);aviso(T('esperando'))}catch(e){aviso(T('noVale'))}},'fuerte'),botonQR(b))),[[T('volver'),0]],'ancha');if(ok)Son.bien();else Red.cierra()}
async function unirse(){if(!Red.hay())return dialogo(T('unirse'),T('sinRed'));let ok=false;Red.abre=()=>{ok=true;setTimeout(cierraVelos,0)};const b=areaCod(),s=h('div',{});
  await dialogo(T('unirse'),h('div',{},h('p',{class:'suave'},T('redPasos',0)),pasoCod('1 · '+T('suCodigo'),b,boton(T('listo'),async()=>{try{const a=areaCod(await Red.responde(b.value),true);s.replaceChildren(pasoCod('2 · '+T('tuCodigo'),a,mandaCod(a),h('p',{class:'suave'},T('esperando'))))}catch(e){aviso(T('noVale'))}},'fuerte'),botonQR(b)),s),[[T('volver'),0]],'ancha');if(ok){Son.bien();espera()}else Red.cierra()}
/* Sala de espera de quien entró */
function espera(){marco('espera',h('div',{class:'ficha'},h('div',{class:'crece'},h('h1',{'data-foco':1},T('conectado')),h('p',{},T('esperaTxt'))),boton(T('darPieza'),()=>darPieza()),boton(T('desconectar'),()=>{Red.cierra();anclas()})));const c=h('canvas',{'aria-hidden':'true',class:'fondo'});$('#vista').prepend(c);fondo(c,(x,w,h2,t)=>paisaje(x,w,h2,ancE??0,t))}
function entraAncla(v){cierraVelos();sueltaManos();const j=creaAncla(v.e,v.p,v.sem,{eq:v.eq,tu:v.tu,mods:{},alFin:ok=>finInv(ok,v)},AnclasInv);Red.al=j;j.reinicia=()=>{};j.sale=()=>{Red.cierra();anclas()}}
/* Quien entra gana lo suyo: luces, experiencia para su propia escuadra y una pieza */
async function finInv(ok,v){sinJuego();Red.al=null;const lu=ok?8+min(20,v.p)*2:2,x=Math.round((ok?60:20)+min(v.p,proxima(v.e))*(ok?14:5)),l=[];S.luces+=lu;for(const k of S.anc.eq)ganaXp(k,x);if(ok){const q=piezaAl(azar,nivelAnc(v.e,min(v.p,proxima(v.e))),1);guardaPieza(q);l.push(q)}guardar();ok?Son.bien():0;espera();await dialogo(T(ok?'logrado':'caida'),h('div',{class:'premio'},h('p',{class:'gran'},'+'+lu+' '+T('luces')),h('p',{},'+'+num(x)+' XP'),l.length?h('ul',{class:'fichas'},l.map(i=>h('li',{estilo:'border-color:'+RAREZA[i.r]},nomPieza(i)))):null),[[T('seguir'),1]])}
