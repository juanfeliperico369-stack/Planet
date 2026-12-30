// Prueba corta: sintaxis, textos alineados en las nueve lenguas y reglas de la economía. Unos dos segundos.
import{readFileSync as lee}from'node:fs';import vm from'node:vm';
const R=new URL('..',import.meta.url).pathname,L=['es','en','pt','fr','it','ru','ja','zh','hi'];let mal=0;const ok=(c,m)=>{if(!c){mal++;console.log('✗ '+m)}};
const g=t=>{const o={};for(const l of t.split('\n')){const i=l.indexOf(':');if(i>0&&l[0]!=='#')o[l.slice(0,i).trim()]=l.slice(i+1).split('|').map(s=>s.trim())}return o};
for(const c of['comun/','']){const cl=g(lee(R+`juego/textos/${c}claves.txt`,'utf8')),es=g(lee(R+`juego/textos/${c}es.txt`,'utf8'));for(const k in cl)ok(es[k]&&es[k].length===cl[k].length,`${c}es ${k}: ${es[k]?.length} de ${cl[k].length}`);
  for(const l of L){let o={};try{o=g(lee(R+`juego/textos/${c}${l}.txt`,'utf8'))}catch{ok(false,`falta ${c}${l}.txt`);continue}for(const k in es){ok(o[k]&&o[k].length===es[k].length,`${c}${l} ${k}: ${o[k]?.length} de ${es[k].length}`);o[k]?.forEach((t,i)=>{ok(t.length>0,`${c}${l} ${k}[${i}] vacío`);const h=s=>(s.match(/\{\d\}/g)||[]).sort().join();ok(!es[k][i]||h(t)===h(es[k][i]),`${c}${l} ${k}[${i}] pierde {n}`)})}}}
const html=lee(R+'dist/jugar/index.html','utf8'),js=html.slice(html.indexOf('<script>')+8,html.lastIndexOf('</script>'));try{new vm.Script(js)}catch(e){ok(false,'sintaxis: '+e.message)}
// Dos funciones de archivo con el mismo nombre se pisan en silencio
{const v={};for(const f of JSON.parse(lee(R+'juego/juego.json','utf8')).guiones)for(const m of lee(R+`juego/${f}.js`,'utf8').matchAll(/^(?:async )?(?:function|class|const|let|var) ([\w$]+)/gm)){ok(!v[m[1]],`nombre repetido ${m[1]}: ${v[m[1]]} y ${f}`);v[m[1]]=f}}
// Toda clave usada en el código existe en los textos
const claves=new Set();for(const c of['comun/','']){const cl=g(lee(R+`juego/textos/${c}claves.txt`,'utf8')),es=g(lee(R+`juego/textos/${c}es.txt`,'utf8'));Object.values(cl).flat().forEach(k=>claves.add(k));Object.keys(es).forEach(k=>claves.add(k))}
const cod=js.slice(js.indexOf('/* === '));for(const[,k]of cod.matchAll(/\bT\('([A-Za-z_0-9]+)'\s*[,)]/g))ok(claves.has(k),'clave sin texto: '+k);
try{const{propias}=await import('./prueba-propia.mjs');await propias(ok,R)}catch(e){ok(false,e.stack)}
console.log(mal?`${mal} fallas`:'Todo en orden');process.exit(mal?1:0);
