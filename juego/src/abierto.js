/* El espacio libre, sin pantalla: dónde estás, qué llevas, qué has visto y qué te encargaron. Se prueba en Node.
   Regla de la casa: perder nunca borra nada. Lo que llevabas queda donde caíste y se puede volver por ello. */
const BODEGA0=40,PESO={mi:1,ci:1,re:4},VISTAS=['mundo','fauna','otra','flora','reliquia'],PARTES=['bod','mot','cas','sen'],ENCARGOS=['caza','senal','mineral','registro','viaje'];
const nuevaAbi=()=>({en:0,v:1,bod:{mi:0,ci:0,re:0},me:{bod:0,mot:0,cas:0,sen:0},per:null,bit:{},enc:[],ech:[],se:{},con:{},ha:{},viajes:0,pu:-1,dip:-1,ru:-1});
const eraSis=s=>s.id<10?s.id%10:s.id%8;
/* Una copia dañada o ajena se limpia campo por campo */
function arreglaAbi(x){const b=nuevaAbi();if(!x||typeof x!=='object')return b;const N=(v,a,z,d=a)=>Number.isFinite(v)?lim(v,a,z):d,E=(v,a,z,d=a)=>piso(N(v,a,z,d)),O=o=>o&&typeof o==='object'?o:{},car=o=>({mi:E(O(o).mi,0,999),ci:E(O(o).ci,0,999),re:E(O(o).re,0,99)});
  b.en=E(x.en,0,23);b.v=N(x.v,.05,1,1);b.bod=car(x.bod);for(const k of PARTES)b.me[k]=E(O(x.me)[k],0,5);b.viajes=E(x.viajes,0,1e6);b.pu=E(x.pu,-1,23);b.dip=E(x.dip,-1,1e6);b.ru=E(x.ru,-1,23);
  if(x.per&&typeof x.per==='object')b.per={s:E(x.per.s,0,23),t:['mundo','luna'].includes(x.per.t)?x.per.t:'vuelo',x:N(x.per.x,-500,500,0),y:N(x.per.y,-200,200,0),z:N(x.per.z,-500,500,0),b:car(x.per.b)};
  for(const k in O(x.bit))if(/^(1?\d|2[0-3])[a-e]$/.test(k))b.bit[k]=1;for(const k in O(x.se)){const v=x.se[k];if(/^(1?\d|2[0-3])$/.test(k)&&Array.isArray(v))b.se[k]=[E(v[0],0,1e6),E(v[1],0,255)]}
  for(const k of GENTE){b.con[k]=E(O(x.con)[k],0,5);b.ha[k]=E(O(x.ha)[k],0,1e6)}
  if(Array.isArray(x.enc))b.enc=x.enc.filter(e=>e&&ENCARGOS.includes(e.k)&&/^\d+\.\d+\.\d$/.test(e.q)).slice(0,3).map(e=>({q:e.q,k:e.k,n:E(e.n,1,99),h:E(e.h,0,99),d:E(e.d,0,23),cr:E(e.cr,0,9999),lu:E(e.lu,0,999),f:E(e.f,0,3)}));
  if(Array.isArray(x.ech))b.ech=x.ech.filter(q=>/^\d+\.\d+\.\d$/.test(q)).slice(-12);return b}
/* ---- Rutas y riesgo ---- */
let _enl=null;
/* Balizas: cada sistema con sus tres vecinos, en los dos sentidos, y sin dejar a nadie aislado */
function enlaces(){const l=S.sis;if(_enl&&_enl.l===l)return _enl.m;const m=l.map(()=>new Set()),une=(a,b)=>{m[a].add(b);m[b].add(a)};for(const s of l)for(const o of vecinos(l,s))une(s.id,o.id);
  for(;;){const q=[0],vi=new Set(q);for(let i=0;i<q.length;i++)for(const k of m[q[i]])if(!vi.has(k)){vi.add(k);q.push(k)}if(vi.size===l.length)break;let b=null,d=9;for(const a of l)if(vi.has(a.id))for(const o of l)if(!vi.has(o.id)){const e=hyp(a.x-o.x,a.y-o.y);if(e<d){d=e;b=[a.id,o.id]}}une(...b)}
  const r=m.map(s=>[...s]);_enl={l,m:r};return r}
function lejania(de){const m=enlaces(),d=S.sis.map(()=>99),q=de.slice();q.forEach(i=>d[i]=0);for(let i=0;i<q.length;i++)for(const k of m[q[i]])if(d[k]===99){d[k]=d[q[i]]+1;q.push(k)}return d}
/* El siguiente salto hacia el rumbo puesto, o null si ya se llegó */
function salto(){const a=S.abi;if(a.ru<0||a.ru===a.en)return null;const d=lejania([a.ru]);return{id:enlaces()[a.en].reduce((m,k)=>d[k]<d[m]?k:m),n:d[a.en]}}
/* De 0 (en casa) a 5 (lejos y en guerra). Cuanto más lejos, más pelea y mejor paga */
function peligro(s){if(s.dueno===0)return 0;const f=s.dueno>0?S.fac[s.dueno-1]:null;return lim(lejania(mios().map(q=>q.id))[s.id]+(f?(f.guerra?2:f.trato?-1:0):0),f&&f.trato?0:1,5)}
const difLibre=s=>lim(S.nivel*.5+peligro(s)*8,2,100),paga2=s=>1+peligro(s)*.3;
/* ---- La nave ---- */
const cabeBod=()=>BODEGA0+S.abi.me.bod*20,pesoBod=()=>Object.keys(PESO).reduce((a,k)=>a+S.abi.bod[k]*PESO[k],0),apego=k=>S.abi.con[k]||0;
/* Sube a bordo lo que quepa y dice cuánto subió */
function mete(k,n){const q=max(0,min(Math.round(n),piso((cabeBod()-pesoBod())/PESO[k])));S.abi.bod[k]+=q;if(k==='mi'&&q)cuentaEnc('mineral');return q}
const costoParte=k=>{const f=1.6**S.abi.me[k];return{cr:Math.round(110*f),mi:Math.round(50*f)}};
function mejoraParte(k){const c=costoParte(k);if(S.abi.me[k]>=5||!alcanza(c))return false;paga(c);S.abi.me[k]++;return true}
/* Se vende a precio de mercado, y venderlo todo de golpe lo baja un poco */
function valeBod(){const b=S.abi.bod,k=1+apego('ilan')*.04;return Math.round((b.mi*S.precios.mi*.92+b.re*45)*k)}
function vendeBod(){const v=valeBod(),b=S.abi.bod;S.precios.mi=max(1.05,S.precios.mi*(1-min(.3,b.mi*.0025)));suma({cr:v});b.mi=b.re=0;return v}
function guardaBod(){const b=S.abi.bod,n=min(b.mi,piso(capa()-S.res.mi));suma({mi:max(0,n)});b.mi-=max(0,n);return max(0,n)}
function estudia(){const b=S.abi.bod,ci=Math.round(b.ci+b.re*20*(1+tec('lab')));suma({ci});S.luces+=b.re*2;b.ci=b.re=0;return ci}
/* Lo perdido se junta en un solo sitio: el último donde caíste */
function pierde(t,b,p={x:0,y:0,z:0}){if(!(b.mi||b.ci||b.re))return;const v=S.abi.per?S.abi.per.b:{mi:0,ci:0,re:0};S.abi.per={s:S.abi.en,t,x:p.x,y:p.y,z:p.z,b:{mi:v.mi+b.mi,ci:v.ci+b.ci,re:v.re+b.re}}}
/* Recoge lo que quepa; lo demás se queda esperando */
function recupera(){const p=S.abi.per;if(!p)return 0;let n=0;for(const k of['re','ci','mi']){const q=mete(k,p.b[k]);p.b[k]-=q;n+=q}if(!(p.b.mi||p.b.ci||p.b.re))S.abi.per=null;return n}
/* ---- Señales: lo que aparece en cada sistema cambia cada cuatro ciclos ---- */
/* Qué deja cada opción. mi, ci y re van a la bodega; rel es la relación con quien manda ahí; pir, cuántos piratas llegan; v, golpe al casco */
const SENALES=[[{re:1,mi:6},{rel:5,luces:6}],[{mor:4,rel:6},{luces:4}],[{mi:14,pir:2},{ci:14}],[{v:-.14,cr:90,rel:4},{ci:4}],[{mor:5,luces:9},{re:1}],[{cr:80,rel:-4},{rel:6,pir:2}],[{ci:8,re:1,v:-.08},{ci:16}],[{rel:9,v:-.12},{mi:12,re:1,pir:1}]];
const turnoSen=()=>piso(S.ciclo/4);
function senales(s){const r=Azar(semilla(S.sem+':s'+s.id+'.'+turnoSen())),v=S.abi.se[s.id],h2=v&&v[0]===turnoSen()?v[1]:0,n=3+(peligro(s)>2?1:0);return r.mezcla([0,1,2,3,4,5,6,7]).slice(0,n).map((k,i)=>({k,i,ya:!!(h2>>i&1)}))}
function resuelve(s,q,op){const t=turnoSen(),v=S.abi.se[s.id];S.abi.se[s.id]=[t,(v&&v[0]===t?v[1]:0)|1<<q.i];const d=SENALES[q.k][op],g=paga2(s),o={},f=s.dueno>0?s.dueno-1:(q.k+s.id)%3;
  for(const k of['mi','ci','re'])if(d[k])o[k]=mete(k,k==='re'?d[k]:d[k]*g*(k==='ci'?1+apego('nahia')*.06:1+apego('cabo')*.05));if(d.cr){o.cr=Math.round(d.cr*g);suma({cr:o.cr})}if(d.luces){o.luces=d.luces;S.luces+=d.luces}if(d.rel){o.rel=[f,d.rel];S.fac[f].rel=lim(S.fac[f].rel+d.rel,0,100)}if(d.mor){o.mor=d.mor;S.moral=lim(S.moral+d.mor,5,100)}
  if(d.v)o.v=d.v;if(d.pir)o.pir=d.pir;cuentaEnc('senal');return o}
/* ---- Bitácora: cinco cosas por ver en cada sistema ---- */
const llaveVista=(s,k)=>s.id+'abcde'[VISTAS.indexOf(k)],visto=(s,k)=>!!S.abi.bit[llaveVista(s,k)];
function descubre(s,k){const q=llaveVista(s,k);if(S.abi.bit[q])return 0;S.abi.bit[q]=1;const ci=Math.round((k==='mundo'?12:9)*(1+tec('explora')));suma({ci});S.luces+=3;cuentaEnc('registro');return ci}
/* Nombres propios para lo que nadie había nombrado; se leen igual en todas las lenguas */
function nombreVista(s,k){if(k==='mundo')return s.n;const r=Azar(semilla(S.sem+k+s.id)),a=['Ae','Bru','Cala','Dor','Eri','Fila','Gno','Hala','Iri','Lumi','Mora','Nebu','Oro','Pela','Quil','Rhe','Sola','Tene','Umbra','Vela'],b=['ria','nis','thus','gera','phora','dyx','mia','lops','nella','ptera'],c=['minor','alba','vigil','errans','lenta','tacita','nocturna','fidelis','gelida','antiqua'];return r.d(a)+r.d(b)+' '+r.d(c)}
/* ---- Encargos: cortos, medianos y largos ---- */
function ofertas(s){const r=Azar(semilla(S.sem+':e'+s.id+'.'+S.ciclo)),l=lejania([s.id]),des=S.sis.filter(o=>o.id!==s.id&&o.id!==7&&(o.dueno>=0)&&l[o.id]>1&&l[o.id]<6),ks=r.mezcla(ENCARGOS.filter(k=>k!=='viaje'||des.length)).slice(0,3);
  return ks.map((k,i)=>{const o={q:s.id+'.'+S.ciclo+'.'+i,k,h:0,d:0,f:max(0,s.dueno)};if(k==='viaje'){const d=r.d(des);o.d=d.id;o.n=1;o.cr=70*l[d.id]}else{o.n={caza:r.e(3,6),senal:r.e(2,3),mineral:r.e(4,7)*5,registro:r.e(2,4)}[k];o.cr={caza:30,senal:48,mineral:4.4,registro:38}[k]*o.n}o.cr=Math.round(o.cr*(1+S.nivel*.02)*(1+peligro(s)*.12)/5)*5;o.lu=max(4,Math.round(o.cr/13));return o}).filter(o=>!S.abi.ech.includes(o.q)&&!S.abi.enc.some(e=>e.q===o.q))}
const tomaEnc=o=>S.abi.enc.length<3&&(S.abi.enc.push(o),true);
function dejaEnc(o){S.abi.enc=S.abi.enc.filter(e=>e!==o);S.abi.ech=S.abi.ech.concat(o.q).slice(-12)}
function cuentaEnc(k,n=1){for(const e of S.abi.enc)if(k==='mineral'&&e.k===k)e.h=min(e.n,S.abi.bod.mi);else if(e.k===k&&(k!=='viaje'||e.d===S.abi.en))e.h=min(e.n,e.h+n)}
/* Al atracar se cobra lo cumplido. El mineral encargado sale de la bodega */
function cobraEnc(){cuentaEnc('mineral',0);const l=[];for(const e of S.abi.enc.slice())if(e.h>=e.n){if(e.k==='mineral'){if(S.abi.bod.mi<e.n)continue;S.abi.bod.mi-=e.n}suma({cr:e.cr});S.luces+=e.lu;if(e.f>0)S.fac[e.f-1].rel=min(100,S.fac[e.f-1].rel+3);dejaEnc(e);l.push(e)}return l}
/* ---- Llegar y fundar ---- */
function llegaA(id){const s=S.sis[id];S.abi.en=id;S.abi.viajes++;if(S.abi.ru===id)S.abi.ru=-1;const nuevo=!s.vis&&s.dueno!==0;if(nuevo){s.vis=true;anota('e_explora',s.n)}cuentaEnc('viaje');return nuevo}
const abreBaliza=id=>id!==7||S.sis[7].vis||S.nivel>70;
const COLONIA={cr:90,mi:60,al:40},puedeFundar=s=>s.dueno===-1&&s.id!==7&&enlaces()[s.id].some(k=>S.sis[k].dueno===0);
function tomaSis(s){s.dueno=0;s.vis=true;s.obras[5]={k:'solar',l:1};s.obras[6]={k:'habitat',l:1};S.luces+=12;anota('e_colonia',s.n)}
/* Hablar con la tripulación: una vez por ciclo cuenta, y la confianza se nota en el viaje */
function conversa(k){if(S.abi.ha[k]===S.ciclo||apego(k)>=5)return false;S.abi.ha[k]=S.ciclo;S.abi.con[k]=apego(k)+1;return true}
