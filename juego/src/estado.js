/* Estado de la partida y reglas de la economía. Nada de aquí toca la pantalla: se prueba en Node. */
const LLAVE='planetsatwar.v4';
let S=null;
function sistemas(sem){const r=Azar(sem),fijos=[['Terranova','hogar',.5,.52,1],['Luna Helix','mineral',.58,.44,1],['Asterion','ruinas',.38,.36,1.5],['Verdia-9','habitable',.3,.62,1.1],['Cinturón Nox','cinturon',.66,.66,2.7],['Kryon Prime','helado',.82,.34,1.9],['Solara','estelar',.2,.26,.7],['Erebos','anomalia',.9,.8,9]];
  const l=fijos.map(([n,t,x,y,d],i)=>({id:i,n,t,x,y,d,dueno:i===0?0:i===5?3:-1,def:i===5?46:10+i*4,vis:i<2,eco:i===3?92:i===0?78:40,obras:Array(12).fill(null)}));
  const A1=['Au','Bel','Cor','Dra','El','Fen','Ga','Hy','Io','Kel','Lu','Mi','Nar','Or','Pha','Qui','Ro','Sa','Tau','Ul','Ve','Xan','Yr','Ze'],A2=['ria','thos','mede','lara','vex','nia','dor','phe','mir','quia','sa','ton'],cl=['mineral','habitable','helado','ruinas','estelar','cinturon'],usados={};let g=0;
  while(l.length<24&&g++<4000){const x=r.n(.05,.95),y=r.n(.08,.92);if(l.some(s=>hyp(s.x-x,(s.y-y)*.8)<.105))continue;const n=r.d(A1)+r.d(A2);if(usados[n])continue;usados[n]=1;const f=x<.4&&y<.5?1:x<.5?2:y<.5?3:-1;
    l.push({id:l.length,n,t:r.d(cl),x,y,d:+r.n(.6,3.4).toFixed(2),dueno:r()<.5?f:-1,def:r.e(12,40),vis:false,eco:r.e(30,80),obras:Array(12).fill(null)})}
  return l}
/* Rutas: cada sistema se une a sus tres vecinos más cercanos. */
const vecinos=(l,s)=>l.filter(o=>o!==s).sort((a,b)=>hyp(a.x-s.x,a.y-s.y)-hyp(b.x-s.x,b.y-s.y)).slice(0,3);
function nueva(){const sem=(Date.now()^Math.random()*1e9)>>>0,s={v:4,sem,nivel:1,xp:0,rango:1,puntos:0,at:{vida:0,dano:0,vel:0,suerte:0},luces:0,res:{cr:180,en:60,mi:90,al:80,ci:20},sis:sistemas(sem),fac:[{rel:44},{rel:57},{rel:27}],flota:6,pob:1200,moral:72,ciclo:1,
  precios:{mi:3,al:2.4,ci:7,en:2},tec:{},armas:[0],arma:[0,0],tiene:{t:[0],n:[0],p:[0]},lleva:{t:0,n:0,p:0},decide:{},luz:0,muro:0,vistas:{},cron:[],fallos:0,record:0,exp:null,anc:nuevaAnc(),gri:null,recGri:0,abi:nuevaAbi(),retos:{},aula:{},historia:false,final:null,todo:false,stats:{apagados:0,rescates:0,batallas:0,hechas:0}};
  const t=s.sis[0];t.obras[4]={k:'solar',l:1};t.obras[5]={k:'habitat',l:1};t.obras[6]={k:'huerto',l:1};t.obras[7]={k:'mina',l:1};return s}
function cargar(){const x=Bodega.lee(LLAVE);if(x&&x.v===4&&Array.isArray(x.sis))S=arreglaModos(Object.assign(nueva(),x));return!!S}
const guardar=()=>S&&Bodega.guarda(LLAVE,S);
function importar(t){const x=descifra(t);if(!x||x.v!==4||!Array.isArray(x.sis)||x.sis.length<8||!x.res||typeof x.nivel!=='number')throw Error('no vale');
  /* Una partida ajena es dato, no código: los nombres se limpian y los números se comprueban. */
  for(const s of x.sis)s.n=String(s.n).replace(/[<>&"]/g,'').slice(0,24);for(const k in x.res)x.res[k]=+x.res[k]||0;x.retos=Object.fromEntries(Object.entries(x.retos||{}).filter(([k,v])=>/^E1-[0-9A-Z]{6}$/.test(k)&&Number.isFinite(v)).slice(-40));x.aula=Object.fromEntries(Object.keys(x.aula||{}).filter(k=>/^\d$/.test(k)).map(k=>[k,1]));if(!validaExp(x.exp))x.exp=null;S=arreglaModos(Object.assign(nueva(),x));guardar()}
const tec=k=>TECS.reduce((a,t)=>a+(S.tec[t.id]&&t.k===k?t.v:0),0);
const mios=()=>S.sis.filter(s=>s.dueno===0);
const capa=()=>300+mios().reduce((a,s)=>a+s.obras.reduce((b,o)=>b+(o&&o.k==='almacen'?OBRAS.almacen.cap*o.l:0),0),0);
const costo=(k,l=0)=>{const c=OBRAS[k].c,f=1.65**l;return{mi:Math.round(c[0]*f),cr:Math.round(c[1]*f)}};
const alcanza=c=>Object.keys(c).every(k=>S.res[k]>=c[k]),paga=c=>{for(const k in c)S.res[k]-=c[k]};
function suma(c,f=1){const t=capa();for(const k in c)S.res[k]=lim(S.res[k]+c[k]*f,0,k==='cr'?1e7:k==='ci'?1e6:t)}
/* Producción de un mundo por ciclo. */
function produce(s){const o={cr:0,en:0,mi:0,al:0,ci:0,eco:0,def:0,flota:0,pob:0},f=CLASES[s.t].f,sol=lim(1/(s.d*s.d),.12,2);
  for(const b of s.obras)if(b){const B=OBRAS[b.k],m=b.l*(f[b.k]||1)*(1+tec(b.k)+tec('todo'))*(b.k==='solar'?sol:1)*(b.k==='huerto'?mez(.5,1.2,s.eco/100):1);for(const k in B.p)o[k]+=B.p[k]*m;o.en-=B.e*b.l;o.eco+=(B.eco||0)*b.l-(b.k==='mina'||b.k==='astillero'?.9*b.l:b.k==='bosque'?0:.22*b.l);o.def+=(B.def||0)*b.l;o.flota+=(B.flota||0)*b.l;o.pob+=(B.pob||0)*b.l}
  o.eco+=tec('eco');return o}
function balance(){const t={cr:0,en:0,mi:0,al:0,ci:0,flota:0,pob:0};for(const s of mios()){const p=produce(s);for(const k in t)t[k]+=p[k]}t.al-=S.pob/260;t.cr-=S.flota*.35;t.cr*=mez(.6,1.2,S.moral/100);return t}
const anota=(k,...p)=>{S.cron.unshift([S.ciclo,k,...p]);S.cron.length=min(S.cron.length,40)};
/* Un ciclo: produce, consume, mueve el mercado y deja actuar a las tres potencias. Devuelve lo que pasó. */
function ciclo(){const r=azar,ev=[];S.ciclo++;const b=balance(),sinLuz=S.res.en+b.en<0;for(const k of['mi','al','ci'])if(sinLuz&&b[k]>0)b[k]*=.5;
  suma({cr:b.cr,en:b.en,mi:b.mi,al:b.al,ci:b.ci});const hambre=S.res.al<=0,techo=900+b.pob*4;
  S.moral=lim(S.moral+(hambre?-7:1.5)+(sinLuz?-4:0),5,100);S.pob=max(200,Math.round(S.pob+(hambre?-S.pob*.04:(techo-S.pob)*.06)));S.flota=lim(S.flota+b.flota,0,40+mios().length*14);
  if(hambre)ev.push(['e_hambre']);if(sinLuz)ev.push(['e_luz']);
  for(const s of mios())s.eco=lim(s.eco+produce(s).eco,0,100);
  const base={mi:3,al:2.4,ci:7,en:2};for(const k in base)S.precios[k]=lim(S.precios[k]+(base[k]-S.precios[k])*.14+(r()-.5)*base[k]*.16,base[k]*.35,base[k]*3);
  S.fac.forEach((f,i)=>{const id=i+1,suyos=S.sis.filter(s=>s.dueno===id);f.rel=lim(f.rel+(f.trato?.4:f.guerra?.5:(45-f.rel)*.012),0,100);
    if(suyos.length&&r()<.16){const c=r.d(suyos),v=vecinos(S.sis,c).filter(s=>s.dueno===-1&&s.id>7);if(v.length){v[0].dueno=id;v[0].def=18+S.ciclo*.3|0;if(v[0].vis)ev.push(['e_crece',FACCIONES[i].n,v[0].n])}}
    if(!f.trato&&!f.guerra&&f.rel<22&&S.nivel>12&&r()<.18){f.guerra=true;ev.push(['e_guerra',FACCIONES[i].n])}
    if(f.guerra){if(f.rel>=40){f.guerra=false;ev.push(['e_paz',FACCIONES[i].n])}else if(r()<.3){const l=mios();const s=r.d(l),def=produce(s).def+S.flota*.8+12+fuerzaFl(),atq=r.n(8,20)+S.nivel*.5+S.ciclo*.12;if(atq>def){const o=s.obras.filter(Boolean);if(o.length>2){const x=r.d(o);x.l>1?x.l--:s.obras[s.obras.indexOf(x)]=null}S.flota=max(0,S.flota-4);S.moral=max(5,S.moral-5);ev.push(['e_ataque',FACCIONES[i].n,s.n])}else{S.flota=max(0,S.flota-1);ev.push(['e_defensa',s.n])}}}
    if(f.trato)suma({cr:6})});
  ev.push(...mueveAsedio());ev.forEach(e=>anota(...e));return ev}
/* Mercado: comprar sube el precio y vender lo baja, como en uno de verdad. */
function mercar(k,n){const p=S.precios[k],t=abs(n)*p*(n>0?1.08:.92);if(n>0){if(S.res.cr<t||S.res[k]+n>capa())return false;S.res.cr-=t;S.res[k]+=n;S.precios[k]*=1.06}else{if(S.res[k]<-n)return false;S.res[k]+=n;S.res.cr+=t;S.precios[k]*=.945}return true}
/* Niveles: los cien de la campaña y los que siguen, sin final. */
const eraDe=n=>n<=100?piso((n-1)/10):(semilla('mas'+piso((n-1)/10))%10);
function mision(n){const e=eraDe(n),i=(n-1)%10,[k,m]=PLAN[i],dif=n<=100?n:100+(n-100)*.6;const o={n,e,i,k,dif,sem:semilla(S.sem+':'+n)};
  o.meta={limpiar:0,caza:m+piso(dif/14),fragmentos:m+piso(dif/40),escolta:m+piso(dif/16),rescate:m,carrera:m+piso(dif/20),resistir:m+piso(dif/4),jefe:1}[k]||1;
  if(k==='entrega'){const f=30+min(260,dif*2.4);o.pide={mi:Math.round(f),al:Math.round(f*.8),...(n>30?{ci:Math.round(f*.35)}:{})}}
  if(k==='acuerdo'){o.fac=[1,0,1,1,2,2,0,2,2,1][e]??n%3;o.rel=min(85,46+piso(dif/3))}return o}
const xpDe=r=>60+r*34;
function premio(m,lim2){const luces=14+piso(m.dif*.5),xp=45+m.dif*3,rec={cr:60+m.dif*4,mi:20+m.dif,ci:10+m.dif*.8};suma(rec);S.luces+=luces;S.xp+=xp;let sube=0;while(S.xp>=xpDe(S.rango)){S.xp-=xpDe(S.rango);S.rango++;S.puntos++;sube++}
  const nuevos=[];if(m.n===S.nivel){S.nivel++;S.fallos=0;S.stats.hechas++;const L=S.nivel;if(m.i===9&&m.n<=100){const a=ERAS[m.e].arma;if(a!=null&&!S.armas.includes(a)){S.armas.push(a);/* Se estrena sola: la nueva en la primera ranura y la anterior en la segunda */S.arma=[a,S.arma[0]];nuevos.push(['arma',a])}const s=S.sis[min(7,m.e+1)];if(s)s.vis=true;if(m.e<7&&S.sis[m.e]&&S.sis[m.e].dueno===-1){S.sis[m.e].dueno=0;nuevos.push(['mundo',S.sis[m.e].n])}}
    TRAJES.forEach((t,i)=>{if(t[1]&&t[1]<=L-1&&!S.tiene.t.includes(i)){S.tiene.t.push(i);nuevos.push(['t',i])}});NAVES.forEach((t,i)=>{if(t[1]&&t[1]<=L-1&&!S.tiene.n.includes(i)){S.tiene.n.push(i);nuevos.push(['n',i])}});PIELES.forEach((t,i)=>{if(t[1]&&t[1]<=L-1&&!S.tiene.p.includes(i)){S.tiene.p.push(i);nuevos.push(['p',i])}})}
  return{luces,xp,rec,sube,nuevos}}
function abrirTodo(){S.todo=true;S.armas=ARMAS.map((_,i)=>i);S.tiene={t:TRAJES.map((_,i)=>i),n:NAVES.map((_,i)=>i),p:PIELES.map((_,i)=>i)};guardar()}
/* Fuerza del personaje a partir de rango, atributos y ciencia */
const heroe=()=>({vida:100+S.at.vida*10+tec('vida'),dano:1+S.at.dano*.06+tec('dano'),vel:4.4*(1+S.at.vel*.025),suerte:S.at.suerte*.02,escudo:40+tec('escudo'),dash:1.5*(1-tec('dash')),bombas:1+tec('bomba')});
