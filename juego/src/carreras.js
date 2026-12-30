/* Vehículos, pistas y obras: las reglas, sin pantalla. Se prueban en Node.
   Todos conducen con la misma función, también los rivales: nadie corre con trampa. */
/* v: velocidad · ac: empuje · gi: giro · ag: agarre · c: precio · m: medallas con las que se gana sin pagar */
const VEH=[{k:'vence',v:9.6,ac:13,gi:4.6,ag:5,c:null,m:0},{k:'arrie',v:7.6,ac:12,gi:3.8,ag:9,c:{cr:180,mi:120},m:6},{k:'cante',v:5.8,ac:12,gi:3.6,ag:12,c:{cr:260,mi:200},m:14}];
/* Lo que se construye a mano sobre un mundo. En los tuyos, además, la colonia lo siente */
const OBM=[{k:'mjard',c:{al:12,mi:6},so:0},{k:'domo',c:{mi:24,cr:12},so:1},{k:'mfaro',c:{mi:12,en:10},so:.2},{k:'estatua',c:{mi:20,cr:30},so:.45}],TOPE_OB=24,TOPE_TA=200;
const NP=36,VUELTAS=[3,2,3],lugarDe=(id,lu)=>id+(lu?'l':'m'),tipoCarr=(id,lu)=>lu?1:id%3;
/* La pista: un anillo que ondula, distinto en cada mundo y siempre a la misma distancia de la nave */
function hacePista(sem,G){const r=Azar(sem),p=r()*6,q=r()*6,c=G/2;return Array.from({length:NP},(_,i)=>{const a=i*TAU/NP,R=13.2+2.2*sin(2*a+p)+sin(3*a+q);return{x:c+cos(a)*R,y:c+sin(a)*R}})}
const lejosDe=(P,x,y)=>{let m=99;for(const p of P)m=min(m,hyp(p.x-x,p.y-y));return m};
/* Deja el paso libre: quita roca y suelo que quema a los lados de la pista */
function abrePista(g,G,P){for(let i=0;i<NP;i++){const a=P[i],b=P[(i+1)%NP];for(let k=0;k<5;k++){const X=mez(a.x,b.x,k/5),Y=mez(a.y,b.y,k/5);for(let y=piso(Y-3);y<=Y+3;y++)for(let x=piso(X-3);x<=X+3;x++)if(hyp(x+.5-X,y+.5-Y)<2.75)g[y*G+x]=0}}}
/* Un paso de conducción. u: {x,y,a,vx,vy,k,im} · (ax,ay): hacia dónde se quiere ir · mu(dx,dy): mueve y dice si pudo */
function conduceV(u,D,ax,ay,mu,fa=1){const V=VEH[u.k],m=min(1,hyp(ax,ay)),tb=u.im>0?1.42:1,ve=hyp(u.vx,u.vy);let gas=0;u.gi=0;
  if(m>.12){const d=difAng(u.a,Math.atan2(ay,ax)),q=lim(d,-V.gi*D,V.gi*D);u.a+=q;u.gi=lim(d,-1,1);gas=abs(d)>2.4&&ve>2.5?-.5:m*max(.2,cos(d))}else if(u.im>0)gas=1;
  const c=cos(u.a),s=sin(u.a);let f=u.vx*c+u.vy*s,l=(u.vy*c-u.vx*s)*Math.exp(-V.ag*D);f+=(gas*V.v*tb*fa-f)*min(1,V.ac/V.v*D*(gas?1.25:1));u.vx=f*c-l*s;u.vy=f*s+l*c;
  let to=0;if(!mu(u.vx*D,0)){u.vx*=-.2;to=1}if(!mu(0,u.vy*D)){u.vy*=-.2;to=1}u.to=to;return f}
/* Cuánta pista se ha hecho, siempre en orden: por el medio no vale */
function cuentaPista(u,P){for(let i=0;i<3;i++){const p=P[u.n%NP],q=P[(u.n+1)%NP];if(hyp(p.x-u.x,p.y-u.y)<3||hyp(q.x-u.x,q.y-u.y)<2.6)u.n++;else break}}
/* Hacia dónde conduce un rival: sigue el trazo por su carril, y si se clava en la roca vuelve al centro de la pista */
function gobierna(u,P){u.cl=u.to?(u.cl||0)+1:max(0,(u.cl||0)-.5);const c=P[u.n%NP],a=u.cl>14?0:hyp(c.x-u.x,c.y-u.y)>3.4?0:1,p=P[(u.n+a)%NP],q=P[(u.n+a+1)%NP],l=hyp(q.x-p.x,q.y-p.y)||1,o=a?u.of||0:0,x=p.x-(q.y-p.y)/l*o-u.x,y=p.y+(q.x-p.x)/l*o-u.y,d=hyp(x,y)||1;return[x/d,y/d]}
const ritmoRival=(i,dif)=>.82+i*.05+dif*.0009;
/* Medalla por puesto o por tiempo: 3 oro, 2 plata, 1 bronce, 0 nada */
const medPuesto=p=>max(0,4-p),MED_T=[1.1,1.28,1.55],medTiempo=(t,par)=>t<=par*MED_T[0]?3:t<=par*MED_T[1]?2:t<=par*MED_T[2]?1:0;
const medallas=()=>Object.values(S.abi.ca).reduce((a,b)=>a+b,0);
/* Se paga cada medalla la primera vez; repetir deja poco. Las medallas también entregan vehículos */
function premiaCarr(lug,m,dif){const o=S.abi.ca[lug]||0;let cr=m?8:0,lu=0;for(let k=o+1;k<=m;k++){cr+=35*k+Math.round(dif*.6);lu+=2*k}if(m>o)S.abi.ca[lug]=m;S.res.cr+=cr;S.luces+=lu;const n=medallas(),ve=[];VEH.slice(0,3).forEach((v,i)=>{if(!S.abi.ve[i]&&n>=v.m){S.abi.ve[i]=1;ve.push(i)}});return{cr,lu,ve,mejor:m>o}}
function compraVeh(i){const v=VEH[i];if(S.abi.ve[i]||!v.c||!alcanza(v.c))return false;paga(v.c);S.abi.ve[i]=1;return true}
/* Construir a mano: se paga y queda guardado en el mundo */
function ponObra(lug,i,x,y,s){const l=S.abi.ob[lug]||(S.abi.ob[lug]=[]),o=OBM[i];if(l.length>=TOPE_OB||!alcanza(o.c))return false;paga(o.c);l.push([i,+x.toFixed(1),+y.toFixed(1)]);if(s&&s.dueno===0&&lug.endsWith('m')){if(i===0)s.eco=min(100,s.eco+2);if(i===1)S.pob+=4;if(i===2)s.def+=1;if(i===3)S.moral=min(100,S.moral+2)}return true}
/* El terreno cambiado: casilla abierta, o casilla + GG si se levantó roca */
function cambiaTierra(lug,q,abre,GG){const l=S.abi.ta[lug]||(S.abi.ta[lug]=[]),i=l.findIndex(v=>v%GG===q);if(i>=0){l.splice(i,1)}if(l.length>=TOPE_TA)return false;l.push(abre?q:q+GG);return true}
