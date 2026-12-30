/* Las Anclas (rol y mazmorra, para largo) y La Grieta (salas y ráfagas): datos y reglas. Nada de aquí toca la pantalla: se prueba en Node. */
Object.assign(TECLAS0,{hab2:'KeyR',hab3:'KeyF',hab4:'KeyC'});A.teclas={...TECLAS0,...A.teclas};
/* Escuadra. at: [golpe o tiro, daño, espera, alcance o velocidad, extra] · h: cuatro habilidades [clase, fuerza, espera, medida, tiempo] */
const NIVEL_HAB=[1,3,6,10];
const ESCUADRA={
  nahia:{v:112,at:['tiro',11,.27,15,1],h:[['lluvia',1.5,9,5,1.2],['rayo',3.4,8,9],['campo',.9,14,2.4,5],['lluvia',2.6,30,14,3]]},
  cabo:{v:180,at:['golpe',25,.7,1.95,1.5],h:[['golpe',3,7,2.6],['escudo',.6,15],['torre',.8,18,0,9],['golpe',7,32,4.4]]},
  sool:{v:122,at:['tiro',15,.52,9,1],h:[['cura',.26,13],['campo',.8,11,2.6,5],['abanico',1.1,8,9],['cura',.7,36]]},
  varek:{v:142,at:['golpe',16,.4,1.85,1.2],h:[['carga',2.8,6,5],['abanico',1.2,9,7],['escudo',.5,17],['rayo',9,32,12]]},
  ilan:{v:104,at:['tiro',8,.17,16,1],h:[['abanico',1,6,11],['carga',2.2,7,6],['campo',.7,13,2.8,5],['lluvia',2.2,30,18,3]]},
  eco:{v:116,at:['tiro',7,.42,11,3],h:[['golpe',2.2,7,3],['cura',.2,14],['rayo',3.6,9,10],['campo',1.8,32,4,7]]}};
const GENTE=Object.keys(ESCUADRA),PIEZAS=['arma','placa','nucleo'],BOLSA=36,CEROS=n=>Array(n).fill(0);
const xpEsc=n=>Math.round(50+n*26+n*n*2.2);
const nuevaAnc=()=>({eq:['nahia','cabo','sool'],p:Object.fromEntries(GENTE.map(k=>[k,{n:1,x:0,e:[null,null,null]}])),b:[],f:CEROS(10),es:{},ab:0});
/* Una pieza: t 0 arma, 1 placa, 2 núcleo · r rareza 0 a 4 · n nivel */
const valorPieza=i=>i?(4+i.n*1.1)*(1+i.r*.35)*(i.t===2?.45:1):0;
const piezaAl=(r,n,su=0)=>{const q=r()-su*.05;return{t:r.e(0,2),r:q<.04?4:q<.14?3:q<.34?2:q<.66?1:0,n:max(1,n+r.e(-1,1))}};
const fundir=i=>Math.round((6+i.n*3)*(1+i.r*.6));
const difAnc=(e,p)=>2+e*5+(p-1)*6,nivelAnc=(e,p)=>max(1,Math.round(difAnc(e,p)/2.6));
const abiertaAnc=e=>e===0||S.todo||S.anc.f[e-1]>=2||S.nivel>e*10;
const llega={nahia:[0,0],cabo:[0,0],sool:[0,0],varek:[3,51],ilan:[6,61],eco:[10,71]};
const disponible=k=>S.todo||S.anc.f.reduce((a,b)=>a+b,0)>=llega[k][0]||S.nivel>=llega[k][1];
/* Lo que vale cada quien con su nivel y lo que lleva puesto */
function fuerzaEsc(k){const p=S.anc.p[k],E=ESCUADRA[k],n=p.n,[a,b,c]=p.e.map(valorPieza);return{vida:Math.round(E.v*(1+.085*(n-1))*(1+b/100)*(1+.02*S.at.vida)),dano:(1+.1*(n-1))*(1+a/100)*(1+.02*S.at.dano),rec:1/(1+min(60,c)/100),cr:.05+min(.3,c*.004)}}
function ganaXp(k,x){const p=S.anc.p[k];let s=0;p.x+=x;while(p.x>=xpEsc(p.n)&&p.n<200){p.x-=xpEsc(p.n);p.n++;s++}return s}
function guardaPieza(i){const b=S.anc.b;b.push(i);if(b.length>BOLSA){let m=0;b.forEach((q,k)=>{if(valorPieza(q)<valorPieza(b[m]))m=k});const[z]=b.splice(m,1);S.anc.ab+=fundir(z);return z}return null}
function mejorEquipo(k){const p=S.anc.p[k];let c=0;for(let t=0;t<3;t++){let m=-1,v=valorPieza(p.e[t]);S.anc.b.forEach((q,i)=>{if(q.t===t&&valorPieza(q)>v){v=valorPieza(q);m=i}});if(m>=0){const[n]=S.anc.b.splice(m,1);if(p.e[t])S.anc.b.push(p.e[t]);p.e[t]=n;c++}}return c}
/* Cierra una bajada: experiencia para los tres, algo para quienes esperan, piezas y luces */
function premioAnc(e,p,{seg,caidos,sem}){const r=Azar(semilla('ancla'+e+'.'+p+'.'+sem)),A1=S.anc,k=e+'.'+p,primera=p>A1.f[e],es=1+(caidos?0:1)+(seg<=metaSeg(p)?1:0),nv=nivelAnc(e,p),x=Math.round((55+nv*21)*(1+.15*es)),sube={},pz=[];
  for(const q of GENTE){const en=A1.eq.includes(q);if(!en&&!disponible(q))continue;const n=ganaXp(q,Math.round(x*(en?1:.4)));if(n&&en)sube[q]=A1.p[q].n}
  for(let i=0;i<1+es;i++){const q=piezaAl(r,nv,es);if(i===0&&p%5===0)q.r=max(q.r,3);pz.push(q);guardaPieza(q)}const luces=(primera?16:5)+p*2+es*2;S.luces+=luces;if(primera)A1.f[e]=p;A1.es[k]=max(A1.es[k]||0,es);return{es,x,sube,pz,luces,primera}}
const metaSeg=p=>105+min(195,p*13);
const enteros=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b,validaPieza=i=>i===null||(!!i&&enteros(i.t,0,2)&&enteros(i.r,0,4)&&enteros(i.n,1,9999));
const validaAnc=a=>!!a&&Array.isArray(a.eq)&&a.eq.length===3&&new Set(a.eq).size===3&&a.eq.every(k=>GENTE.includes(k))&&!!a.p&&GENTE.every(k=>a.p[k]&&enteros(a.p[k].n,1,200)&&Number.isFinite(a.p[k].x)&&Array.isArray(a.p[k].e)&&a.p[k].e.length===3&&a.p[k].e.every(validaPieza))&&Array.isArray(a.b)&&a.b.length<=BOLSA&&a.b.every(i=>i&&validaPieza(i))&&Array.isArray(a.f)&&a.f.length===10&&a.f.every(v=>enteros(v,0,1e4))&&!!a.es&&typeof a.es==='object'&&Object.entries(a.es).every(([k,v])=>/^\d\.\d{1,4}$/.test(k)&&enteros(v,1,3))&&Number.isFinite(a.ab);

/* ---- La Grieta ---- */
const GASTO=[0,1.4,2.4,4.5,5,3,1.6,8,3,2.2],HABG={doble:[14,6],reves:[16,3.2],lento:[18,4.5],torre:[17,9]},MASC={tuerca:0,musgo:5,chispa:10},HEROE_GRI={vida:130,dano:1.5,vel:4.9,suerte:.05,escudo:60,dash:1,bombas:2};
const nuevaGri=(sem,hab,mas)=>{const r=Azar(semilla('gri'+sem));return{sem,p:1,v:null,en:200,pw:[0,r.d([1,2,6,8,9])],pr:[0,0],mods:{},mon:0,hab,mas,ap:0,pts:0,bo:2}};
const validaGri=g=>!!g&&enteros(g.sem,0,BASE36-1)&&enteros(g.p,1,9999)&&(g.v===null||Number.isFinite(g.v))&&[g.en,g.mon,g.ap,g.pts].every(v=>Number.isFinite(v)&&v>=0)&&enteros(g.bo,0,99)&&Array.isArray(g.pw)&&g.pw.length===2&&g.pw.every(v=>enteros(v,0,9))&&Array.isArray(g.pr)&&g.pr.length===2&&g.pr.every(v=>enteros(v,0,3))&&!!HABG[g.hab]&&MASC[g.mas]!=null&&!!g.mods&&typeof g.mods==='object'&&Object.entries(g.mods).every(([k,v])=>MODS.includes(k)&&enteros(v,0,999));
const eraGri=p=>piso((p-1)/5)%10,difGri=p=>3+p*3.4;
function cierraGri(g){const l=g.p*7+piso(g.ap/5)+piso(g.mon/12);S.luces+=l;const antes=S.recGri;S.recGri=max(S.recGri,g.p-1);S.gri=null;return{luces:l,nuevo:S.recGri>antes}}
/* Las dos partidas ajenas se comprueban antes de abrirse */
const arreglaModos=x=>{if(!validaAnc(x.anc))x.anc=nuevaAnc();if(!validaGri(x.gri))x.gri=null;if(!enteros(x.recGri,0,9999))x.recGri=0;x.abi=arreglaAbi(x.abi);return x};
