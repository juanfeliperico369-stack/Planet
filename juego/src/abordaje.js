/* Abordaje: la lanzadera se pegó a tu casco y la pelea sigue adentro. Tu tripulación pelea a tu lado; si caes, lo que llevabas te espera donde estabas. */
const BRECHAS=[[23.5,34.4],[15,28.6],[31,28.6],[15.2,21.4],[31,21.4]];
class Abordaje extends Nave{
  constructor(o){super(o);this.k='abordaje';this.meta=min(15,4+o.pel+piso(o.dif/20));this.sale0=0;this.ola=1.2;this.bre=[];this.pre=o.pel;Musica.poner({escala:ERAS[1].mu[0],raiz:ERAS[1].mu[1],bpm:ERAS[1].mu[2]+18,tension:1,densidad:.4,timbre:'sawtooth'})}
  get pelea(){return true}
  /* Los muebles siguen ahí, pero nadie se sienta a mirar el mapa ahora */
  poblar(){super.poblar();for(const c of this.cosas)c.f=null;for(const u of this.tri||[]){u.f=null;u.n=u.ro=VOCES[u.id].n;u.ca=azar.n(.4,1.4)}}
  rumbo(){let m=null,md=1e9;for(const e of this.ene){const d=hyp(e.x-this.j.x,e.y-this.j.y);if(d<md){md=d;m=e}}return md>5?m:null}
  paso(D){Paseo.prototype.paso.call(this,D);if(this.fin||this.tr||this.gano)return;Acto.pon(null);this.ola-=D;
    if(this.sale0<this.meta&&this.ola<=0&&this.ene.length<4+this.pre/2){const b=this.bre.length<1+piso(this.sale0/5)?azar.d(BRECHAS.filter(q=>!this.bre.includes(q)&&hyp(q[0]-this.j.x,q[1]-this.j.y)>4)):this.bre[this.bre.length-1];if(!this.bre.includes(b)){this.bre.push(b);this.sac=.8;Son.estalla(1.1);aviso(T('brecha'))}this.ola=1.5;this.sale0++;const e=this.crea(this.tipo(),b[0]+azar.n(-.4,.4),b[1]+azar.n(-.4,.1),{dor:false,su:.6});if(this.choca(e.x,e.y,.4)){e.x=b[0];e.y=b[1]-1}for(let i=0;i<10;i++)this.chispa(b[0],b[1],C.o,1.5)}
    if(this.sale0>=this.meta&&!this.ene.length)this.gana0()}
  hiere(e,d,b){const v=!e.x0;super.hiere(e,d,b);if(v&&e.x0){this.hecho=min(this.meta,this.hecho+1);cuentaEnc('caza')}}
  /* La tripulación dispara a lo que ve */
  andan(D){super.andan(D);for(const u of this.tri||[]){u.ca-=D;if(u.ca>0)continue;let m=null,md=8;for(const e of this.ene){const d=hyp(e.x-u.x,e.y-u.y);if(d<md&&this.ve(u.x,u.y,e.x,e.y)){md=d;m=e}}u.ca=m?1.1:.3;if(m){const a=Math.atan2(m.y-u.y,m.x-u.x);u.a=a;this.balas.push({x:u.x+cos(a)*.5,y:u.y+sin(a)*.5,vx:cos(a)*13,vy:sin(a)*13,d:this.H.dano*(4+apego(u.id)*.8),mio:true,v:1.2,r:.13,at:0,ex:0,re:0,ya:[]});Son.tiro(0)}}}
  gana0(){this.gano=1;const g=1+this.pre*.3,p={cr:Math.round(60*g),luces:6+this.pre*2};suma({cr:p.cr});S.luces+=p.luces;S.moral=min(100,S.moral+2);S.abi.v=lim(this.j.v/this.max,.2,1);guardar();Son.bien();aviso(T('abGana')+' · +'+p.cr+' '+T('r_cr')+' · +'+p.luces+' '+T('luces'));if(this.tri&&this.tri.length){const u=azar.d(this.tri);this.habla4(u,T('abVoz',GENTE.indexOf(u.id)))}
    for(const c of this.cosas)if(c.k==='timon'){c.n=T('pilotar');c.f=()=>this.vete('iris',()=>vuela('nave'))}this.gb=3.2}
  bomba(){Suelo.prototype.bomba.call(this)}
  acaba(ok){if(!ok&&!this.fin){const p=Libre.pos?Libre.pos.p:{x:0,y:0,z:0};pierde('vuelo',S.abi.bod,p);S.abi.bod={mi:0,ci:0,re:0};S.abi.v=1;guardar()}super.acaba(ok)}
  hud(x,w,h2){Suelo.prototype.hud.call(this,x,w,h2);this.rotulos(x,w,h2,this.gano?this.cerca2().filter(c=>c.f):(this.tri||[]))}
  salidas(){return this.gano?[[T('pilotar'),()=>this.vete('iris',()=>vuela('nave'))]]:[]}
}
function defiende(pel=1,dif=difLibre(S.sis[S.abi.en])){S.abi.lu='nave';const c=tableroLibre('abordaje',BOT4,true),j=new Abordaje({c,pel,dif,alFin:async()=>{sinJuego();await dialogo(T('caida'),T('abPierde'),[[T('seguir'),1]]);Libre.pos=null;aNave()}});Reloj.poner(j);c.focus({preventScroll:true});aviso(T('abAqui'));return j}
/* Quién atiende cada sistema de la nave */
async function puestos(){for(;;){const r=await dialogo(T('puestos'),h('p',{},T('puestosTxt')),[...PUESTOS.map((_,i)=>{const k=enPuesto(i);return[h('span',{class:'conCara'},k?retrato(k,44):null,h('span',{},h('b',{},T('sisNave',i)+' · '+(k?VOCES[k].n:'—')),h('small',{},T('puestoD',Math.round(bonoPuesto(i)*100),seArregla(i).toFixed(0))))),i+1,'mod']}),[T('volver'),0]],'ancha');if(!r)return;relevaPuesto(r-1);Son.toque();guardar()}}
