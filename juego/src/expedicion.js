/* Pantallas de la expedición y del Aula */
const copia=async t=>{try{await navigator.clipboard.writeText(t);aviso(T('copiado'))}catch(e){const a=h('textarea',{},t);document.body.append(a);a.select();try{document.execCommand('copy');aviso(T('copiado'))}catch(_){aviso(t)}a.remove()}};
const modBot=(k,n=0)=>[h('b',{},T('mod_'+k)+(n?' +'+n:'')),h('small',{},T('md_'+k))];
const eligeMod=(tit,l,mods)=>dialogo(tit,T('eligeTxt'),l.map(k=>[modBot(k,mods[k]),k,'mod']));
const listaMods=mods=>{const l=Object.entries(mods).filter(q=>q[1]>0);return l.length?h('ul',{class:'fichas'},l.map(([k,n])=>h('li',{title:T('md_'+k)},T('mod_'+k)+(n>1?' ×'+n:'')))):null};
/* ---- Entrada: libre, reto de hoy o un código ---- */
function expedicion(){const hoy=retoDelDia(),ch=codigoDe(hoy),en=h('input',{type:'text',placeholder:'E1-000000',maxlength:12,autocomplete:'off',autocapitalize:'characters',spellcheck:'false','aria-label':T('codigo')}),va=(sem,reto)=>async()=>{if(S.exp&&!await dialogo(T('expedicion'),T('pierdeExp'),[[T('empezar'),1,'peligro'],[T('volver'),0]]))return;S.exp=nuevaExp(sem,reto);guardar();ruta()},c=h('canvas',{'aria-hidden':'true'}),mis=Object.entries(S.retos).sort((a,b)=>b[1]-a[1]).slice(0,8);
  if(!validaExp(S.exp))S.exp=null;musicaMenu();
  marco('expedicion',h('section',{class:'cartel'},c,h('div',{class:'txt'},h('p',{class:'suave'},T('record',S.record)),h('h1',{'data-foco':1},T('expedicion')),h('p',{},T('expTxt')))),
    S.exp&&h('div',{class:'ficha'},h('div',{class:'crece'},h('h2',{},T('piso',S.exp.p)+(S.exp.reto?' · '+codigoDe(S.exp.sem):'')),listaMods(S.exp.mods)),boton(T('seguir'),()=>ruta(),'fuerte grande')),
    h('div',{class:'tres'},
      h('section',{class:'carta'},h('h2',{},T('expLibre')),h('p',{},T('libreTxt')),boton(T('empezar'),va(azar.e(0,BASE36-1),0),S.exp?'':'fuerte')),
      h('section',{class:'carta'},h('h2',{},T('retoHoy')),h('p',{},T('retoTxt')),h('p',{class:'cod'},ch,S.retos[ch]?' · '+num(S.retos[ch])+' '+T('puntos'):''),boton(T('empezar'),va(hoy,1))),
      h('section',{class:'carta'},h('h2',{},T('codigo')),h('p',{},T('codigoTxt')),h('div',{class:'fila'},en,boton(T('empezar'),()=>{const n=leeCodigo(en.value);n==null?aviso(T('noVale')):va(n,1)()})))),
    mis.length?h('section',{},h('h2',{},T('misRetos')),mis.map(([k,v])=>h('div',{class:'pide'},h('span',{class:'crece cod'},k),h('b',{},num(v)),boton(T('copiar'),()=>copia(k),'chico')))):null);
  fondo(c,(x,w,h2,t)=>paisaje(x,w,h2,piso(t/14)%10,t))}
/* ---- Elegir camino ---- */
function ruta(){const x=S.exp;if(!validaExp(x))return expedicion();const l=caminos(x.sem,x.p,x.reto?0:S.rango),H=x.reto?HEROE_RETO:heroe(),tope=Math.round((H.vida)*(1+.2*(x.mods.piel||0))),vi=x.v==null?tope:min(tope,x.v);musicaMenu(l[0].e);const cs=[];
  marco('expedicion',h('div',{class:'cabeza'},h('div',{},h('h1',{'data-foco':1},T('piso',x.p)),h('small',{},(x.reto?codigoDe(x.sem)+' · ':'')+num(x.pts)+' '+T('puntos'))),boton(T('dejar'),async()=>{if(await dialogo(T('dejar'),T('dejarTxt'),[[T('dejar'),1,'peligro'],[T('volver'),0]]))acabaExp()},'chico')),
    h('div',{class:'vida',role:'img','aria-label':T('at_vida')+' '+Math.round(vi)+' / '+tope},h('i',{estilo:`width:${vi/tope*100}%`}),h('b',{},Math.round(vi)+' / '+tope)),listaMods(x.mods),
    h('p',{class:'suave'},T(l.length>1?'eligeRuta':'guardianTxt')),
    h('div',{class:'tres'},l.map(m=>{const c=h('canvas',{'aria-hidden':'true'});cs.push([c,m]);return h('section',{class:'carta ruta'+(m.elite?' elite':'')},c,h('h2',{},ico(SIM[m.k],'inherit'),' ',T('m_'+tipoDe(m))),h('p',{class:'suave'},ERAS[m.e].m+(m.elite?' · '+T('elite'):'')),h('p',{},T('d_'+tipoDe(m))),h('p',{class:'botin'},T('pr_'+m.premio)),boton(T('empezar'),()=>juegaPiso(m),'fuerte'))})));
  Reloj.poner({paso(){},pinta(t){for(const[c,m]of cs)if(c.isConnected){const[x,w,h2]=lienzo(c,1.2);paisaje(x,w,h2,m.e,A.calma?0:t)}}})}
function juegaPiso(m){const x=S.exp,ex={mods:x.mods,hv:x.v,exp:true,elite:m.elite,sale:()=>ruta()};if(x.reto){ex.hero=HEROE_RETO;ex.armas=armasReto(x.sem)}
  /* Quien sale a mitad de un piso vuelve a elegir camino con lo que tenía al entrar */
  const antes=JSON.stringify(x);ex.sale=()=>{S.exp=JSON.parse(antes);ruta()};ex.reinicia=()=>{S.exp=JSON.parse(antes);juegaPiso(m)};
  lanzar(m,async(ok,q)=>{sinJuego();x.ap+=q.apagados;if(!ok){x.pts+=q.apagados*5;return acabaExp()}
    x.pts+=puntosPiso(m,q);x.v=q.v+18;const tope=(x.reto?HEROE_RETO:heroe()).vida*(1+.2*(x.mods.piel||0));if(m.premio==='cura')x.v=min(tope,x.v+tope*.6);if(m.premio==='jefe')x.v=min(tope,x.v+tope*.5);if(m.premio==='luces')x.lu+=20+x.p*2;
    const n=m.premio==='doble'?2:m.premio==='modulo'||m.premio==='jefe'?1:0;for(let i=0;i<n;i++){const k=await eligeMod(T('piso',x.p),oferta(m.sem,i),x.mods);x.mods[k]=(x.mods[k]||0)+1;if(k==='piel')x.v+=25}
    if(!n)aviso(T('pr_'+m.premio));x.p++;S.exp=x;guardar();ruta()},ex)}
async function acabaExp(){const x=S.exp,r=cierraExp(x);guardar();const tx='Planets At War · '+r.codigo+' · '+T('piso',x.p)+' · '+num(x.pts)+' '+T('puntos');
  const s=await dialogo(T('finExp'),h('div',{},h('p',{class:'gran'},T('piso',x.p)+' · '+num(x.pts)),h('p',{},'+'+r.luces+' '+T('luces')+' · '+(x.reto?T('mejor')+' '+num(r.mejor):T('record',S.record))),h('p',{class:'cod'},r.codigo),h('p',{class:'suave'},T('mismoTxt')),boton(T('copiar'),()=>copia(tx),'chico')),[[T('reintentar'),1],[T('volver'),0]]);if(s){S.exp=nuevaExp(x.sem,1);guardar();ruta()}else expedicion()}
/* ---- Aula: diez fichas de ciencia real, cada una con su pregunta ---- */
function aula(){musicaMenu();const ab=e=>S.nivel>e*10+10||S.todo||S.aula[e],n=Object.keys(S.aula).length;
  marco('aula',h('div',{class:'cabeza'},h('div',{},h('h1',{'data-foco':1},T('aula')),h('small',{},n+' / 10'))),h('p',{class:'suave'},T('aulaTxt')),h('div',{class:'tres'},ERAS.map((E,e)=>{const c=T('q'+(e+1));return h('section',{class:'carta'+(S.aula[e]?' ya':'')},h('h2',{},(S.aula[e]?'✓ ':'')+(e+1)+'. '+E.m),h('p',{},ab(e)?c[0]:T('aulaCierra',e*10+10)),boton(T(S.aula[e]?'repasar':'responder'),()=>pregunta(e),ab(e)&&!S.aula[e]?'fuerte':'',{disabled:!ab(e)}))})));fondo(h('canvas'),()=>{})}
async function pregunta(e){const q=T('q'+(e+1));await dialogo(ERAS[e].m,T('c'+(e+1)),[[T('seguir'),1]],'ancha');const v=await dialogo(T('aula'),q[0],azar.mezcla([1,2,3]).map(i=>[q[i],i,'mod']).concat([[T('volver'),0,'']]));if(!v)return aula();const bien=v===1,g=responde(e,bien);bien?Son.bien():Son.mal();guardar();
  const r=await dialogo(T(bien?'acierto':'casi'),h('div',{},h('p',{},T('c'+(e+1))),g?h('p',{class:'gran'},'+'+g+' '+T('luces')):null),bien?[[T('seguir'),0]]:[[T('reintentar'),1],[T('volver'),0]],'ancha');r?pregunta(e):aula()}
