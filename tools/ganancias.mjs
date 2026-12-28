// Simulación de ganancias a 36 meses. Uso: node tools/ganancias.mjs · Cambia los supuestos en tools/ganancias.json y vuelve a correrlo.
import{readFileSync as lee,writeFileSync as pon}from'node:fs';const R=new URL('..',import.meta.url).pathname,G=JSON.parse(lee(R+'tools/ganancias.json')),P=JSON.parse(lee(R+'package.json'));
const n=(v,d=0)=>v.toLocaleString('es-CO',{maximumFractionDigits:d,minimumFractionDigits:d}),filas=['escenario,mes,descargas_movil,ventas_pc,anuncios_usd,desbloqueo_usd,donaciones_usd,pc_usd,ingreso_usd,costo_usd,acumulado_usd'],res=[];
for(const[e,s]of Object.entries(G.escenarios)){let ac=0,t={d:0,p:0,a:0,u:0,o:0,s:0,c:0},cero=null;const an=[0,0,0];for(let m=1;m<=36;m++){
  const cae=k=>k*Math.max(G.piso,Math.pow(G.caida,m-1)),d=cae(s.descargasMes1),w=cae(s.visitasWebMes1),pc=m>=G.mesPC?s.ventasPCMes1*Math.max(G.piso,Math.pow(G.caidaPC,m-G.mesPC)):0;
  const a=d*s.nivelesPorPersona*s.anunciosServidos*s.ecpm/1000,u=d*s.compraDesbloqueo*G.precioDesbloqueo*(1-G.comisionMovil)*(1-G.impuestos),o=w*s.donan*G.donacionMedia*.94,v=pc*G.precioPC*G.descuentoMedio*(1-G.devoluciones)*(1-G.impuestos)*(1-G.comisionPC),i=a+u+o+v,c=G.costoMes+(m===1?G.costoInicial:0)+(m===G.mesPC?G.costoPC:0);
  ac+=i-c;an[Math.ceil(m/12)-1]+=i-c;if(cero===null&&ac>=0)cero=m;t.d+=d;t.p+=pc;t.a+=a;t.u+=u;t.o+=o;t.s+=v;t.c+=c;filas.push([e,m,Math.round(d),Math.round(pc),...[a,u,o,v,i,c,ac].map(x=>x.toFixed(2))].join(','))}res.push({e,s,t,ac,an,cero})}
pon(R+'docs/ganancias.csv',filas.join('\n')+'\n');const f=k=>'| '+k.join(' | ')+' |',cab=res.map(r=>r.e),raya='|---|'+res.map(()=>'---:|').join('');
const valor=r=>(r.t.a+r.t.u)/r.t.d,tabla=(t,g)=>f([t,...res.map(g)]);
pon(R+'docs/GANANCIAS.md',`# ${P.nombre} · simulación de ganancias

> La arma \`node tools/ganancias.mjs\` con los supuestos de \`tools/ganancias.json\`. El detalle mes a mes está en \`docs/ganancias.csv\` y se abre en Excel. Es una simulación, no una promesa: el juego todavía no tiene ventas ni descargas medidas.

## La conclusión
- Una descarga de Android deja entre **US$ ${n(valor(res[0]),3)}** y **US$ ${n(valor(res[2]),3)}**. Con un anuncio por nivel y un solo pago de US$ ${G.precioDesbloqueo}, el dinero depende del **volumen** de descargas.
- En tres años queda, después de costos: **${res.map(r=>r.e+' US$ '+n(r.ac)).join(' · ')}**.
- ${G.lectura}

## Tres escenarios a 36 meses (en dólares)
${f(['',...cab])}
${raya}
${tabla('Descargas de móvil',r=>n(r.t.d))}
${tabla('Copias de PC',r=>n(r.t.p))}
${tabla('Anuncios',r=>n(r.t.a))}
${tabla('Desbloqueo de US$ '+G.precioDesbloqueo,r=>n(r.t.u))}
${tabla('Donaciones',r=>n(r.t.o))}
${tabla('PC (Steam y otras)',r=>n(r.t.s))}
${tabla('Costos',r=>n(-r.t.c))}
${tabla('**Queda**',r=>'**'+n(r.ac)+'**')}
${tabla('Año 1 / 2 / 3',r=>r.an.map(x=>n(x)).join(' / '))}
${tabla('Mes en que se recupera lo gastado',r=>r.cero??'no en 36 meses')}

## Los supuestos
${f(['',...cab,'De dónde sale'])}
${raya}---|
${[['descargasMes1','Descargas de móvil en el mes 1','Supuesto. No hay audiencia previa'],['nivelesPorPersona','Niveles que supera una persona, en promedio','Supuesto. Se mide en la prueba cerrada'],['anunciosServidos','Anuncios que sí llegan','Supuesto: sin internet no hay anuncio'],['ecpm','US$ por cada mil anuncios','Supuesto prudente para Latinoamérica. En EE. UU. un intersticial de iPhone llega a US$ 23 [1]'],['compraDesbloqueo','Personas que pagan el desbloqueo','Supuesto. Muy por debajo de los promedios de AppsFlyer [2], que miden juegos con tienda agresiva'],['visitasWebMes1','Visitas a la web en el mes 1','Supuesto'],['donan','Visitas que donan','Supuesto'],['ventasPCMes1','Copias de PC en su primer mes','Supuesto. El juego de pago mediano de 2026 en Steam vendió cerca de US$ 1.728 en total [3]']].map(([k,t,o])=>f([t,...res.map(r=>k==='anunciosServidos'||k==='donan'||k==='compraDesbloqueo'?n(r.s[k]*100,1)+' %':n(r.s[k],k==='ecpm'?1:0)),o])).join('\n')}

Comunes: precio de PC US$ ${G.precioPC}; ${n(G.descuentoMedio*100)} % de ese precio en promedio por las rebajas; ${n(G.devoluciones*100)} % de devoluciones; ${n(G.impuestos*100)} % de impuestos a la venta; comisión de ${n(G.comisionMovil*100)} % en móvil y ${n(G.comisionPC*100)} % en PC; las descargas caen ${n((1-G.caida)*100)} % cada mes hasta un piso de ${n(G.piso*100)} %. Costos: US$ ${G.costoInicial} al empezar, US$ ${G.costoPC} al entrar a PC (mes ${G.mesPC}) y US$ ${G.costoMes} al mes. **No incluye** el sueldo del autor, la publicidad ni el impuesto de renta.

## Qué mueve la aguja
1. **Llegar a más gente.** Duplicar las descargas duplica todo lo del móvil. Subir el precio del desbloqueo casi no se nota.
2. **Que la gente llegue al nivel 10.** Es un anuncio más por nivel y es cuando alguien decide pagar.
3. **PC.** Una sola copia deja lo mismo que ${n(G.precioPC*G.descuentoMedio*(1-G.devoluciones)*(1-G.impuestos)*(1-G.comisionPC)/valor(res[1]))} descargas de móvil del escenario ${res[1].e}.

## Fuentes
1. [Playio, eCPM de juegos 2026](https://blog.playio.co/mobile-game-ecpm-benchmarks-2026).
2. [AppsFlyer 2026, resumido por GameDev Reports](https://gamedevreports.substack.com/p/appsflyer-app-monetization-in-2026).
3. [Mezha, estadísticas de Steam 2026](https://mezha.ua/en/news/steam-games-statistics-315726/). Es una estimación hecha a partir de las reseñas.
`);console.log(P.nombre,res.map(r=>`${r.e}: ${n(r.ac)} USD`).join(' · '));
