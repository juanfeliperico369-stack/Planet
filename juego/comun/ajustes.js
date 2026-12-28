/* Ajustes y accesibilidad: la misma hoja para los dos juegos. Sale desde el menú y desde la pausa. */
function hojaAjustes(){
  const pon=(k,v)=>{A[k]=v;aplicarAjustes()};
  const barra=(k,a,b,p,f=v=>Math.round(v*100)+' %')=>{const s=h('output',{},f(A[k]));return h('label',{class:'aj'},h('span',{},T('a_'+k)),h('span',{class:'ctl'},h('input',{type:'range',min:a,max:b,step:p,value:A[k],oninput:e=>{pon(k,+e.target.value);s.textContent=f(A[k])}}),s))};
  const si=(k,ay)=>h('label',{class:'aj'},h('span',{},T('a_'+k),ay&&h('small',{},T(ay))),h('input',{type:'checkbox',role:'switch',checked:A[k],onchange:e=>pon(k,e.target.checked)}));
  const elige=(k,ops,fin)=>h('label',{class:'aj'},h('span',{},T('a_'+k)),h('select',{onchange:e=>{const v=e.target.value;pon(k,typeof A[k]==='number'?+v:v);fin&&fin()}},ops.map(([v,t])=>h('option',{value:v,selected:String(A[k])===String(v)},t))));
  const tecla=k=>{const nom=c=>c.replace(/^(Key|Digit)/,'').replace('Arrow','→ '),b=boton(nom(A.teclas[k]),()=>{b.textContent='…';capturaTecla=c=>{if(c!=='Escape'||k==='pausa'){for(const o in A.teclas)if(A.teclas[o]===c)A.teclas[o]=A.teclas[k];A.teclas[k]=c;aplicarAjustes()}lista.replaceChildren(...Object.keys(TECLAS0).map(tecla))}},'chico');return h('div',{class:'aj'},h('span',{},T('t_'+k)),b)};
  const lista=h('div',{},Object.keys(TECLAS0).map(tecla));
  const sec=(t,abre,...x)=>h('details',{open:abre},h('summary',{},T(t)),x);
  return h('div',{class:'ajustes'},
    elige('idioma',Object.entries(LENGUAS),()=>{const v=[...document.querySelectorAll('.velo')].pop();v&&v.cerrar&&v.cerrar();alCambiarIdioma()}),
    sec('s_sonido',true,barra('musica',0,1,.05),barra('sonido',0,1,.05)),
    sec('s_ver',true,barra('texto',.85,1.6,.05),si('contraste'),elige('paleta',[[0,T('p_0')],[1,T('p_1')],[2,T('p_2')]]),si('calma','ay_calma'),elige('calidad',[['auto','Auto'],['alta',T('alta')],['baja',T('baja')]])),
    sec('s_jugar',true,barra('velocidad',.5,1.2,.05),JUEGO.id==='planetsatwar'&&si('autoFuego','ay_fuego'),si('autoMira','ay_mira'),si('escudo','ay_escudo'),si('vibra')),
    sec('s_tactil',false,barra('botones',.8,1.6,.05),si('zurdo')),
    sec('s_teclas',false,h('p',{class:'suave'},T('ay_mando')),lista));
}
const abrirAjustes=()=>dialogo(T('ajustes'),hojaAjustes(),[[T('listo'),1]],'ancha');
/* La partida es del jugador: la copia, la guarda y la lleva a otro equipo. */
async function abrirPartida(leer,poner,borrar){
  const a=h('textarea',{rows:4,'aria-label':T('copia'),spellcheck:'false'},leer());
  const r=await dialogo(T('partida'),[h('p',{},T('partidaTxt')),a,h('div',{class:'fila'},boton(T('copiar'),async()=>{a.select();try{await navigator.clipboard.writeText(a.value);aviso(T('copiado'))}catch(e){document.execCommand&&document.execCommand('copy')}},'chico'))],[[T('cargar'),2],[T('borrar'),3,'peligro'],[T('volver'),0]]);
  if(r===2){try{poner(a.value);aviso(T('cargada'))}catch(e){aviso(T('noVale'))}}
  if(r===3&&await dialogo(T('borrar'),T('borrarTxt'),[[T('borrar'),1,'peligro'],[T('volver'),0]]))borrar();
}
