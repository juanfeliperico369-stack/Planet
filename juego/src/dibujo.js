/* Arte de papel cortado: paisajes, personajes y edificios. Todo es código; no hay imágenes ajenas. */
function loma(x,w,h2,base,al,n,c,f=0){x.fillStyle=c;x.beginPath();x.moveTo(0,h2);for(let i=0;i<=w+12;i+=12)x.lineTo(i,base-al*(.5+.5*sin(i/w*n*TAU+f))-al*.3*sin(i/w*n*3.1*TAU+f*2));x.lineTo(w,h2);x.closePath();x.fill()}
function paisaje(x,w,h2,e,t=0,suelo=true){const E=ERAS[e],[ci,me,su,ac]=E.c,r=Azar(e*77+5),g=x.createLinearGradient(0,0,0,h2);g.addColorStop(0,mezcla(ci,'#000000',.35));g.addColorStop(1,mezcla(ci,me,.7));x.fillStyle=g;x.fillRect(0,0,w,h2);
  for(let i=0;i<70;i++){const b=.35+.5*abs(sin(t*.7+i*2.1));x.fillStyle=`rgba(255,250,235,${b})`;const s=r.n(.8,2.2);x.fillRect(r()*w,r()*h2*.65,s,s)}
  const u=min(w,h2);planetaPapel(x,w*.76,h2*.3,u*.2,[ac,su,me],-.5+sin(t*.05)*.1,.32);planetaPapel(x,w*.18+cos(t*.06)*u*.03,h2*.2,u*.065,[me,su,ac],1.4);planetaPapel(x,w*.42,h2*.1+sin(t*.09)*4,u*.03,[su,ac,me],0);
  const l1=mezcla(ci,me,.55),l2=mezcla(me,su,.25),l3=mezcla(me,su,.6),tinta=mezcla(ci,'#000000',.3);loma(x,w,h2,h2*.66,u*.12,1.3,l1,e);
  const R=Azar(e*31+2),B=E.bio;for(let i=0;i<7;i++){const X=(i+.3+R()*.5)*w/7,Y=h2*.7,s=u*R.n(.1,.24);x.fillStyle=mezcla(l1,l2,R());
    if(B===0){x.beginPath();x.arc(X,Y,s*.5,PI,0);x.fill();x.fillStyle=ac;x.fillRect(X-s*.05,Y-s*.75,s*.1,s*.3)}else if(B===1){x.beginPath();x.ellipse(X,Y+s*.2,s,s*.28,0,0,TAU);x.fill();x.fillStyle=tinta;x.beginPath();x.ellipse(X,Y+s*.2,s*.7,s*.15,0,0,TAU);x.fill()}
    else if(B===2){x.fillRect(X-s*.5,Y-s,s*.22,s*1.3);x.fillRect(X+s*.28,Y-s,s*.22,s*1.3);x.beginPath();x.arc(X,Y-s,s*.5,PI,0);x.arc(X,Y-s,s*.28,0,PI,true);x.fill()}else if(B===3){x.fillRect(X-s*.05,Y-s*1.1,s*.1,s*1.4);x.beginPath();x.arc(X,Y-s*1.2,s*.46,PI,0);x.fill();x.fillStyle=su;x.beginPath();x.arc(X,Y-s*1.2,s*.28,PI,0);x.fill()}
    else if(B===4){x.beginPath();x.moveTo(X-s*.2,Y+s*.3);x.lineTo(X,Y-s*1.5);x.lineTo(X+s*.2,Y+s*.3);x.fill()}else if(B===5){x.beginPath();x.moveTo(X-s*1.1,Y+s*.4);x.quadraticCurveTo(X,Y-s*.8,X+s*.3,Y-s*.1);x.lineTo(X+s,Y+s*.4);x.fill()}else{x.beginPath();x.moveTo(X-s*.6,Y+s*.3);x.lineTo(X-s*.2,Y-s*.8);x.lineTo(X+s*.1,Y-s*.3);x.lineTo(X+s*.3,Y-s*.6);x.lineTo(X+s*.6,Y+s*.3);x.fill()}}
  loma(x,w,h2,h2*.8,u*.08,1.7,l2,e*2+1);if(suelo){loma(x,w,h2,h2*.92,u*.06,2.1,l3,e+3);loma(x,w,h2,h2*.99,u*.03,1.2,tinta,e)}}
/* Personajes. Cada uno se reconoce por la silueta, no solo por el color. */
/* Edificios en el planeta */
function edificio(x,k,l,X,Y,s,t,c){const K='#10131c',[ci,me,su,ac]=c;x.save();x.translate(X,Y);x.scale(s,s);x.lineWidth=.05;x.lineJoin='round';x.strokeStyle=K;const R=(c2,a,b,w,h2)=>{x.fillStyle=c2;x.fillRect(a,b,w,h2);x.strokeRect(a,b,w,h2)},A2=(c2,a,b,r,i=PI,f=0)=>{x.fillStyle=c2;x.beginPath();x.arc(a,b,r,i,f);x.closePath();x.fill();x.stroke()},P=(c2,...p)=>{x.fillStyle=c2;x.beginPath();for(let i=0;i<p.length;i+=2)x.lineTo(p[i],p[i+1]);x.closePath();x.fill();x.stroke()},pa='#f6e3b5',h3=.5+l*.1;
  if(k==='solar')for(const q of[-.32,.1]){R(K,q+.12,-.4,.05,.4);P('#2f5d8a',q-.12,-.32,q+.32,-.72-l*.03,q+.42,-.6,q-.02,-.2)}
  else if(k==='mina'){P('#6b7190',-.4,0,-.12,-h3-.3,.12,-h3-.3,.4,0);x.beginPath();x.moveTo(-.28,-.3);x.lineTo(.2,-.6);x.moveTo(.28,-.3);x.lineTo(-.2,-.6);x.stroke();A2(ac,0,-h3-.36,.12,t*2,t*2+5)}
  else if(k==='huerto'){A2('#bfe6d8',0,0,.46);x.fillStyle='#4f9f5f';for(let i=-3;i<4;i++){x.beginPath();x.ellipse(i*.11,-.12-(i%2?.08:0),.05,.13,0,0,TAU);x.fill()}x.beginPath();x.moveTo(0,0);x.lineTo(0,-.46);x.stroke()}
  else if(k==='lab'){R(pa,-.3,-h3,.6,h3);A2(me,0,-h3,.3);P(K,.05,-h3-.18,.4,-h3-.42,.46,-h3-.32,.1,-h3-.06);R('#6fc7e8',-.18,-.3,.36,.12)}
  else if(k==='habitat'){for(let i=0;i<min(3,1+l/2|0);i++){const a=-.36+i*.28,b=.45+((i*7+l)%3)*.18+l*.06;R(i%2?pa:su,a,-b,.24,b);x.fillStyle=ac;for(let j=0;j<b/.17-1;j++)if((j+i+l)%3)x.fillRect(a+.07,-b+.07+j*.17,.1,.07)}}
  else if(k==='mercado'){R(pa,-.4,-.36,.8,.36);for(let i=0;i<4;i++)P(i%2?pa:ac,-.46+i*.23,-.36,-.4+i*.2,-.58,-.2+i*.2,-.58,-.23+i*.23,-.36);R(K,-.08,-.24,.16,.24)}
  else if(k==='almacen'){for(let i=0;i<min(3,l);i++)A2(i%2?su:me,-.24+i*.24,-.02,.2);R('#8d6f86',-.42,-.2,.84,.2)}
  else if(k==='bosque'){for(let i=0;i<2+l;i++){const a=-.38+i*.76/(1+l),b=.4+(i*5%3)*.12;R('#5c3b2e',a-.02,-b*.4,.05,b*.4);P(i%2?'#2f8f6b':'#6fae5c',a-.15,-b*.3,a,-b-.12+sin(t+i)*.01,a+.15,-b*.3)}}
  else if(k==='escudo'){R('#59637a',-.12,-.5,.24,.5);x.globalAlpha=.25+.1*sin(t*3);A2(C.a,0,0,.62+l*.05);x.globalAlpha=1;A2(C.a,0,-.55,.13,0,TAU)}
  else if(k==='astillero'){P('#59637a',-.45,0,-.4,-.85,-.3,-.85,-.32,-.1,.3,-.1,.3,0);R(ac,-.44,-.92,.7,.09);P(pa,-.05,-.14,.02,-.62,.12,-.74,.22,-.62,.29,-.14);R(C.a,.06,-.5,.12,.12)}
  x.restore()}
