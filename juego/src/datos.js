/* Datos del juego. Los nombres propios vienen del proyecto original de Juan Felipe Rico Vieira (2024). */
/* Cada era: mundo, bioma, colores [cielo, medio, suelo, acento], escala musical, quién habla en [inicio, decisión, cierre] y el arma que entrega. */
/* Colores que informan: los mismos de siempre, más serenos. Las paletas de visión (1 en adelante) no se tocan */
Object.assign(PALETAS[0],{a:'#8ad2d6',r:'#f28473',o:'#f2d596'});
const ERAS=[
  {m:'Terranova', bio:0,c:['#22365a','#5b9aa8','#eed3b3','#e8957f'],mu:['lidia',146.8,76],v:['nahia','cabo','nahia'],arma:1},
  {m:'Luna Helix',bio:1,c:['#2a2e4c','#8089ae','#d9d5cd','#efc48f'],mu:['dorica',130.8,80],v:['cabo','nahia','cabo'],arma:2},
  {m:'Asterion',  bio:2,c:['#3a2c49','#b27f73','#ecc59c','#8ecfcb'],mu:['frigia',138.6,74],v:['nahia','eco','nahia'],arma:3},
  {m:'Verdia-9',  bio:3,c:['#1d4147','#62a48e','#cfdcae','#f0dc9c'],mu:['lidia',164.8,84],v:['sool','sool','sool'],arma:4},
  {m:'Cinturón Nox',bio:1,c:['#272343','#6f629a','#b39cbc','#e99b90'],mu:['menor',123.5,92],v:['cabo','varek','nahia'],arma:5},
  {m:'Kryon Prime',bio:4,c:['#27355f','#7a9ccb','#e6eef3','#ec9d9f'],mu:['menor',110,100],v:['varek','varek','varek'],arma:6},
  {m:'Solara',    bio:5,c:['#58364c','#d99478','#f6dcab','#7dbab9'],mu:['mayor',146.8,96],v:['ilan','ilan','nahia'],arma:7},
  {m:'Erebos',    bio:6,c:['#161c38','#436591','#9fd0de','#cbb0ef'],mu:['penta',98,62],v:['eco','eco','eco'],arma:8},
  {m:'Las Anclas',bio:2,c:['#35233a','#a2636f','#efb48f','#8ecfcb'],mu:['frigia',116.5,108],v:['nahia','varek','cabo'],arma:9},
  {m:'Órbita común',bio:0,c:['#1d2e52','#5e9ba6','#eb9f8b','#f5e8cc'],mu:['lidia',130.8,88],v:['eco','nahia','eco'],arma:null}];
/* Diez misiones por era: clase y meta. Las eras cambian el mundo, los rivales y la dificultad. */
const PLAN=[['limpiar',3],['caza',5],['fragmentos',4],['entrega',1],['escolta',6],['rescate',4],['carrera',12],['acuerdo',1],['resistir',45],['jefe',1]];
const TERRESTRE={limpiar:1,fragmentos:1,rescate:1,resistir:1,jefe:1};
const CIVIL={entrega:1,acuerdo:1};
/* Efecto de cada decisión de era: [opción A, opción B]. t = tratos (con quién), r = recursos. "luz" suma hacia compartir; "muro", hacia cerrar. */
const DECIDE=[{a:{luz:1,ci:40},b:{muro:1,mi:60}},{a:{luz:1,ci:50},b:{muro:1,cr:120}},{a:{luz:1,rel:[1,8]},b:{muro:1,ci:70}},{a:{luz:1,rel:[1,14],eco:8},b:{muro:1,al:90}},{a:{luz:1,rel:[2,12]},b:{muro:1,mi:110}},
  {a:{luz:1,rel:[2,16]},b:{muro:1,flota:8}},{a:{luz:1,rel:[0,14]},b:{muro:1,cr:260}},{a:{luz:1,ci:120},b:{muro:1,en:90}},{a:{luz:1,rel:[2,14]},b:{muro:1,flota:14}},{a:{luz:1},b:{muro:1}}];
const FACCIONES=[{id:'astra',n:'Astra Union',c:'#f6c65b',s:'ilan'},{id:'verdant',n:'Verdant Collective',c:'#7fcf8a',s:'sool'},{id:'kryon',n:'Kryon Remnant',c:'#ef6f6f',s:'varek'}];
const VOCES={nahia:{n:'Nahia Orrego',c:'#f0644b',p:'#b97a56'},cabo:{n:'Cabo',c:'#f2a34e',p:'#8fa0ad'},sool:{n:'Sool',c:'#7fcf8a',p:'#4f9f78'},varek:{n:'Varek',c:'#ef5a5a',p:'#8d9cc0'},ilan:{n:'Ilán Teo',c:'#f6c65b',p:'#d8a27a'},eco:{n:'Eco',c:'#c58cf0',p:'#6fb7c9'}};
/* Recursos: color e icono propios. cr créditos, en energía, mi mineral, al alimento, ci ciencia */
const REC={cr:['#f6c65b','M12 3v18M7 7h7a3 3 0 010 6H8a3 3 0 000 6h9'],en:['#f2a34e','M13 2L5 14h6l-1 8 9-13h-7z'],mi:['#b9c3d6','M6 8l6-5 6 5-6 13zM6 8h12'],al:['#8fd17c','M12 21V9m0 4c-5 0-7-3-7-7 5 0 7 3 7 7zm0-3c0-4 2-6 7-6 0 4-2 6-7 6z'],ci:['#6fc7e8','M9 3h6M10 3v6l-5 10a2 2 0 002 2h10a2 2 0 002-2L14 9V3M8 15h8']};
const ico=(k,c)=>h('span',{class:'ico-c',estilo:'color:'+(c||REC[k][0]),html:`<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${REC[k]?REC[k][1]:k}"/></svg>`});
/* Edificios: produce por ciclo, gasta energía, costo base [mineral, crédito] */
const OBRAS={solar:{p:{en:9},e:0,c:[18,20]},mina:{p:{mi:10},e:3,c:[14,30]},huerto:{p:{al:11},e:2,c:[16,24]},lab:{p:{ci:7},e:4,c:[26,40]},habitat:{p:{cr:6},e:2,c:[24,30],pob:90},mercado:{p:{cr:11},e:2,c:[30,44]},almacen:{p:{},e:0,c:[30,20],cap:150},bosque:{p:{},e:0,c:[8,30],eco:3},escudo:{p:{},e:3,c:[40,40],def:6},astillero:{p:{},e:4,c:[44,60],flota:2}};
/* Lo que cada clase de mundo favorece. La luz cae con el cuadrado de la distancia: solar usa 1/d². */
const CLASES={hogar:{f:{}},mineral:{f:{mina:1.6,huerto:.6}},ruinas:{f:{lab:1.6}},habitable:{f:{huerto:1.6,habitat:1.3}},cinturon:{f:{mina:1.9,huerto:.3}},helado:{f:{lab:1.3,huerto:.5}},estelar:{f:{solar:1.4,mercado:1.3}},anomalia:{f:{lab:1.9,habitat:.7}}};
/* Tecnologías: rama, costo, requisito y efecto (se muestra con números, así se lee igual en todas las lenguas) */
const TECS=[
  {id:'cult',c:40,k:'huerto',v:.3},{id:'fusion',c:70,k:'solar',v:.35,r:'cult'},{id:'suelo',c:140,k:'eco',v:2,r:'fusion'},{id:'clima',c:260,k:'todo',v:.15,r:'suelo'},
  {id:'forja',c:45,k:'mina',v:.3},{id:'casco',c:80,k:'casco',v:30,r:'forja'},{id:'motor',c:150,k:'nave',v:.15,r:'casco'},{id:'canon',c:270,k:'dano',v:.2,r:'motor'},
  {id:'mapas',c:35,k:'explora',v:.4},{id:'lengua',c:75,k:'trato',v:.5,r:'mapas'},{id:'archivo',c:150,k:'lab',v:.4,r:'lengua'},{id:'mareas',c:320,k:'final',v:1,r:'archivo'},
  {id:'traje',c:50,k:'vida',v:20},{id:'reflejo',c:90,k:'dash',v:.25,r:'traje'},{id:'prisma',c:160,k:'escudo',v:25,r:'reflejo'},{id:'eco',c:280,k:'bomba',v:1,r:'prisma'}];
/* Armas: daño, cadencia, velocidad, balas, dispersión y rasgo */
const ARMAS=[{d:11,c:.2,v:13},{d:6,c:.085,v:14,s:.09},{d:8,c:.62,v:12,n:6,s:.34},{d:44,c:.8,v:26,at:4},{d:30,c:.7,v:7.5,ex:1.5,t:.24},{d:17,c:.5,v:10,vu:1,at:9},{d:7,c:.1,v:16,re:2},{d:52,c:1,v:6,ex:2.3,t:.26,s:.05},{d:11,c:.34,v:9,n:3,s:.5,gu:1},{d:15,c:.16,v:17,at:2,s:.03}];
/* Módulos de expedición: se eligen de a uno y duran la partida */
const MODS=['fuerza','ritmo','piel','venda','pies','doble','rebote','frio','iman','escudo','eco','critico','furia','cadena','satelite','recarga','espinas','aliento'];
/* Cosméticos: se ganan en la era indicada (nivel) o se compran con luces. Colores [principal, detalle, visor] */
const TRAJES=[['Terranova',0,'#f0644b','#f6e3b5','#5cc4c0'],['Helix',11,'#c9c3b4','#6b7190','#f2a34e'],['Asterion',21,'#a3543f','#e9a55f','#5cc4c0'],['Verdia',31,'#2f8f6b','#b9cf73','#f3d36b'],['Nox',41,'#4b3a63','#8d6f86','#f0644b'],['Kryon',51,'#5b7fb5','#dfe9ee','#ef5a5a'],['Solara',61,'#e0713f','#f7cf78','#2f7f83'],['Erebos',71,'#1d3a5c','#6fb7c9','#c58cf0'],['Ancla',81,'#2a2a33','#f0844b','#fff'],['Jano',91,'#2f7f83','#f0644b','#f6e3b5'],['Medellín',16,'#1f9d55','#ffd23f','#e4572e'],['Eco',100,'#f3eee2','#c58cf0','#05070f']];
const NAVES=[['Colibrí',0,0],['Helix',14,1],['Faro',24,2],['Semilla',34,3],['Nox',44,4],['Varek',54,5],['Heraldo',64,6],['Hondura',74,7],['Yunque',84,8],['Epimeteo',97,9]];
const PIELES=[['Vigilia',0],['Obsidiana',18],['Carta',38],['Aurora',58],['Hielo',78]];
const precio=n=>40+n*6;
