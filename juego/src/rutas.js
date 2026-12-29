/* Expedición: reglas puras, sin pantalla. El mismo código da las mismas rutas, salas y módulos en cualquier equipo. */
const BASE36=36**5,FIRMA_RETO=n=>(semilla('ruta1·'+n)%36).toString(36);
const codigoDe=n=>'E1-'+(n.toString(36).padStart(5,'0')+FIRMA_RETO(n)).toUpperCase();
const leeCodigo=t=>{const m=/^\s*(?:E1)?[-\s]*([0-9A-Z]{5})([0-9A-Z])\s*$/i.exec(String(t));if(!m)return null;const n=parseInt(m[1],36);return FIRMA_RETO(n)===m[2].toLowerCase()?n:null};
const dosDig=n=>String(n).padStart(2,'0'),fechaDe=d=>d.getFullYear()+'-'+dosDig(d.getMonth()+1)+'-'+dosDig(d.getDate());
const retoDelDia=(d=new Date())=>semilla('dia·'+fechaDe(d))%BASE36;
/* En un reto todos juegan con el mismo equipo: gana la mano, no las horas. */
const HEROE_RETO={vida:160,dano:1.6,vel:4.75,suerte:.04,escudo:65,dash:1.2,bombas:2};
const armasReto=sem=>{const r=Azar(semilla('armas'+sem)),l=r.mezcla([1,2,3,4,5,6,8,9]);return[l[0],l[1]]};
const PREMIOS=['modulo','cura','luces'];
/* Piso p: dos caminos, tres desde el sexto; cada cinco pisos, un guardián. */
function caminos(sem,p,rango=0){const r=Azar(semilla(sem+'·piso·'+p)),dif=4+p*7+rango*.6;
  const hace=(k,e,elite,premio)=>{const d=dif+(elite?9:0),m={n:0,e,i:k==='jefe'?9:PLAN.findIndex(q=>q[0]===k),k,dif:d,sem:r.e(1,1e9),elite,premio,p};m.meta={caza:5+piso(d/14),fragmentos:4,rescate:4,resistir:32,carrera:11,escolta:6+piso(d/16),limpiar:0,jefe:1}[k];return m};
  if(p%5===0)return[hace('jefe',r.e(0,9),false,'jefe')];
  const n=p>5?3:2,ks=r.mezcla(['limpiar','fragmentos','resistir','rescate','caza','carrera','escolta']),es=r.mezcla([0,1,2,3,4,5,6,7,8,9]),ps=r.mezcla(PREMIOS);
  /* Siempre hay un camino con módulo; el élite da dos */
  const l=ks.slice(0,n).map((k,i)=>{const elite=p>2&&i===1&&k!=='carrera'&&r()<.6;return hace(k,es[i],elite,elite?'doble':ps[i%3])});if(!l.some(m=>m.premio==='modulo'||m.premio==='doble'))l[0].premio='modulo';return l}
const oferta=(sem,clave)=>Azar(semilla(sem+'·mod·'+clave)).mezcla(MODS).slice(0,3);
const puntosPiso=(m,q)=>100+m.p*20+q.apagados*5+(m.elite?80:0)+(m.k==='jefe'?200:0);
const nuevaExp=(sem,reto)=>({sem,reto:reto?1:0,p:1,mods:{},v:null,ap:0,pts:0,lu:0});
/* Una expedición guardada se comprueba antes de seguirla. */
const validaExp=x=>!!x&&Number.isInteger(x.sem)&&x.sem>=0&&x.sem<BASE36&&Number.isInteger(x.p)&&x.p>0&&x.p<1e4&&x.mods&&typeof x.mods==='object'&&Object.entries(x.mods).every(([k,v])=>MODS.includes(k)&&Number.isInteger(v)&&v>=0&&v<1e3)&&(x.v===null||Number.isFinite(x.v))&&[x.ap,x.pts,x.lu].every(Number.isFinite);
function cierraExp(x){const g=x.p*6+piso(x.ap/6)+x.lu,c=codigoDe(x.sem),antes=S.retos[c]||0;S.luces+=g;if(x.reto){if(x.pts>antes)S.retos[c]=x.pts;const l=Object.entries(S.retos);if(l.length>40)S.retos=Object.fromEntries(l.slice(-40))}else S.record=max(S.record,x.p-1);S.exp=null;return{luces:g,codigo:c,mejor:max(antes,x.reto?x.pts:0),nuevo:!!x.reto&&x.pts>antes}}
/* Aula: diez preguntas. La primera respuesta escrita es la correcta; en pantalla se barajan. */
const AULA_LUCES=15;
function responde(e,bien){if(!bien)return 0;if(S.aula[e])return 0;S.aula[e]=1;let g=AULA_LUCES;if(Object.keys(S.aula).length===10)g+=100;S.luces+=g;return g}
