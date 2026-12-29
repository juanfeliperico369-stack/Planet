/* Naves de verdad: cascos torneados, alas con perfil, cabinas de vidrio, motores y torretas, hechos con las mismas medidas del dibujo clásico.
   La nariz mira hacia +z y las medidas de choque no cambian. */
/* Une secciones cerradas de igual número de puntos con normales lisas; con `tapa` cierra las puntas */
Forma.prototype.une=function(S2,col,m,tapa=true){const k=S2.length,n=S2[0].length,ce=S2.map(s=>[0,1,2].map(i=>s.reduce((a,p)=>a+p[i],0)/n)),P=[],N=[];for(let j=0;j<k;j++)for(let i=0;i<=n;i++){const q=i%n,a=S2[j][(q+1)%n],b=S2[j][(q+n-1)%n],c=S2[min(k-1,j+1)][q],d=S2[max(0,j-1)][q],p=S2[j][q];let o=cruz(a.map((v,r)=>v-b[r]),c.map((v,r)=>v-d[r]));if(hyp(...o)<1e-6)o=p.map((v,r)=>v-ce[j][r]);o=uni(o);if(o.reduce((s,v,r)=>s+v*(p[r]-ce[j][r]),0)<0)o=o.map(v=>-v);P.push(p);N.push(o)}
  const w=n+1;for(let j=0;j<k-1;j++)for(let i=0;i<n;i++){const q=j*w+i;this.liso(P,N,q,q+1,q+w+1,col,m).liso(P,N,q,q+w+1,q+w,col,m)}
  if(tapa)for(const j of[0,k-1]){const v=uni(ce[j].map((q,r)=>q-ce[j?j-1:1][r]));for(let i=0;i<n;i++)this.tri(ce[j],S2[j][i],S2[j][(i+1)%n],v,col,m)}return this};
/* Ala o aleta: va de la raíz a la punta; cada extremo es [x,y,z centro,cuerda,grueso] y `v` la pone de pie */
Forma.prototype.ala=function(a,b,col,m,v=false,k=5,n=12){const S2=[];for(let j=0;j<=k;j++){const t=j/k,q=a.map((w,i)=>mez(w,b[i],t)),e=j===k?.35:1,s=[];for(let i=0;i<n;i++){const u=i*TAU/n,z=q[2]+q[3]/2*cos(u)*(j===k?.9:1),g=q[4]*sin(u)*(.62+.38*cos(u))*e;s.push(v?[q[0]+g,q[1],z]:[q[0],q[1]+g,z])}S2.push(s)}return this.une(S2,col,m)};
/* Sección de esquinas suaves en z */
const marcoS=(x,y,z,a,b,e,n=20)=>Array.from({length:n},(_,i)=>{const u=(i+.5)*TAU/n;return[x+a*potn(cos(u),e),y+b*potn(sin(u),e),z]});

const Naves={
  tn:(c,k,o='#0c1020')=>lineal(mezcla(c,o,k)),
  caza({i,c,malo}){const p=CASCOS[i%CASCOS.length],F=new Forma(),c1=lineal(c[0]),c2=lineal(c[1]),c3=lineal(c[2]),os=Naves.tn(c[1],.6),L=p.n+p.t,ap=lim(p.h/p.w,.5,1.15),zt=-p.t,mL=mLu(malo?1.5:1),lz=malo?lineal(C.r):c3,gl2=malo?lineal(mezcla(C.r,'#14060c',.55)):lineal('#17335c');
    /* Fuselaje, franja, nariz y toma de la quilla */
    F.torno([0,0,zt],[0,0,p.n],[[.001,0],[p.w*.6,0],[p.w*.74,.03],[p.w*.92,.16],[p.w,.34],[p.w*.94,.48],[p.w*.74,.66],[p.w*.46,.83],[p.w*.2,.95],[p.w*.07,.99],[.001,1]],c1,mPin,22,ap);
    for(const[z,g]of[[.2,1.0],[.5,.95]])F.torno([0,0,zt+L*z],[0,0,zt+L*(z+.035)],[[p.w*g*.96,0],[p.w*g+.035,.15],[p.w*g+.035,.85],[p.w*g*.94,1]],z<.4?c2:c3,mPin,22,ap);
    F.torno([0,0,p.n-L*.1],[0,0,p.n+.02],[[p.w*.36,0],[p.w*.31,.3],[p.w*.14,.85],[.001,1]],c2,mMe,16,ap).tubo([0,0,p.n],[0,0,p.n+.45],.022,.01,AC,mMe,6);
    F.masa([0,-p.w*ap*.72,zt+L*.36],[p.w*.46,p.w*ap*.36,L*.25],.45,.5,os,mMe,null,14,8).masa([0,-p.w*ap*.8,zt+L*.62],[p.w*.3,p.w*ap*.16,.07],.35,.4,TI,mMe,null,10,6);
    /* Lomo y cabina de vidrio con sus nervios */
    const yc=p.w*ap*.74,zc=p.n*.36,lc=min(1.05,p.n*.36),wc=max(.26,p.w*.5),hc=max(.26,p.h*.6);F.masa([0,yc*.92,zt+L*.33],[wc*.72,hc*.62,L*.27],.7,.7,c2,mPin,null,14,8).masa([0,yc-.03,zc],[wc*1.14,hc*.42,lc*1.1],.55,.75,TI,mMe,null,18,8).masa([0,yc,zc],[wc,hc,lc],.95,.95,gl2,mVi,null,20,12);
    for(const k of[-.38,.22])F.torno([0,yc,zc+lc*k-.025],[0,yc,zc+lc*k+.025],[[wc*.9,0],[wc*Math.sqrt(1-k*k)+.018,.1],[wc*Math.sqrt(1-k*k)+.018,.9],[wc*.9,1]],TI,mMe,18,hc/wc);if(malo)F.masa([0,yc+hc*.12,zc+lc*.72],[wc*.62,hc*.2,lc*.3],.6,.8,lz,mLu(2),null,12,6);
    for(const s of[-1,1]){/* Alas con filo de color, punta con luz y cañón bajo la raíz */
      const zr=zt+L*.36,cr=min(L*.5,2.3),rx=p.w*.72,ct=cr*.42,zp=p.d-.05;F.ala([s*rx,-p.w*ap*.1,zr,cr,.13],[s*p.s,p.a,zp,ct,.055],c1,mPin).ala([s*mez(rx,p.s,.5),mez(-p.w*ap*.1,p.a,.5)+.012,mez(zr,zp,.5)-.05,(cr+ct)*.36,.105],[s*mez(rx,p.s,.86),mez(-p.w*ap*.1,p.a,.86)+.012,mez(zr,zp,.86)-.03,ct*.92,.074],c3,mPin,false,3);
      F.tubo([s*p.s,p.a,zp-ct*.62],[s*p.s,p.a,zp+ct*.7],.075,.05,c2,mMe,10).masa([s*p.s,p.a,zp+ct*.74],[.05,.05,.07],1,1,lz,mL,null,8,6);
      const xk=mez(rx,p.s,.34),yk=mez(-p.w*ap*.1,p.a,.34)-.16;F.masa([s*xk,yk+.03,zr+.05],[.085,.09,.34],.4,.5,os,mMe,null,12,8).cano([s*xk,yk,zr+.3],[s*xk,yk,zr+1.15],.045,PL,mMe,10).masa([s*xk,yk,zr+1.14],[.026,.026,.02],1,1,lz,mLu(1.6),null,8,5);
      /* Tomas de aire a los lados */
      F.masa([s*p.w*.88,p.w*ap*.12,zt+L*.44],[p.w*.24,p.w*ap*.34,L*.17],.35,.45,c2,mPin,null,12,8).masa([s*p.w*.9,p.w*ap*.12,zt+L*.605],[p.w*.17,p.w*ap*.24,.05],.35,.4,TI,mMe,null,10,6);
      if(p.g){const xf=p.s*.55,q=(xf-rx)/(p.s-rx),y0=mez(-p.w*ap*.1,p.a,q);F.ala([s*xf,y0,p.d*.7-.25,1.05,.07],[s*(xf+.12),p.a+1.02,p.d-.7,.5,.035],c2,mPin,true,4).masa([s*(xf+.12),p.a+1.03,p.d-.7],[.04,.05,.2],.6,.8,lz,mLu(.8),null,8,6)}
      /* Motores: uno a cada lado, con boquilla y fuego adentro */
      const xm=p.w*.52,rm=max(.2,p.w*.36);F.torno([s*xm,0,zt+L*.16],[s*xm,0,zt-.28],[[rm*.8,0],[rm,.25],[rm*1.04,.62],[rm*.86,1],[rm*.66,.98],[rm*.6,.72]],AC,mMe,16).torno([s*xm,0,zt-.02],[s*xm,0,zt-.09],[[rm*.68,0],[rm*.68,.5],[.001,1]],[1,.52,.16],mLu(2.2),14)}
    if(!p.g)F.ala([0,p.w*ap*.7,zt+.62,1.15,.075],[0,p.w*ap*.7+.95,zt+.05,.5,.035],c2,mPin,true,4).masa([0,p.w*ap*.7+.98,zt+.05],[.04,.05,.18],.6,.8,lz,mLu(.8),null,8,6);
    return F},
  torreta({c}){const F=new Forma(),c1=lineal(c[0]);return F.torno([0,-1.3,0],[0,.35,0],[[1.75,0],[1.75,.3],[1.5,.42],[1.42,.8],[1.2,1],[.001,1]],Naves.tn(c[0],.62),mMe,22).torno([0,-.35,0],[0,-.2,0],[[1.5,0],[1.6,.2],[1.6,.8],[1.45,1]],c1,mPin,22)},
  /* Cabeza de la torreta: gira aparte y mira a quien vuela */
  canon({c}){const F=new Forma(),c1=lineal(c[0]);F.masa([0,.75,-.1],[1.02,.72,1.12],.75,.8,c1,mPin,null,20,12).masa([0,.78,.72],[.6,.36,.42],.4,.5,TI,mMe,null,14,8).masa([0,1.12,.74],[.17,.12,.12],1,1,lineal(C.r),mLu(2),null,10,6);for(const s of[-1,1])F.cano([s*.36,.72,.7],[s*.36,.72,2.55],.15,PL,mMe,12).torno([s*.36,.72,1.5],[s*.36,.72,1.85],[[.15,0],[.23,.2],[.23,.8],[.15,1]],TI,mMe,12).masa([s*1.02,.7,-.15],[.2,.42,.6],.4,.5,Naves.tn(c[0],.5),mMe,null,12,8);return F},
  carga({c}){const F=new Forma(),c1=lineal(c[0]),c2=lineal(c[1]),os=Naves.tn(c[1],.55),r=Azar(41),co=[c[0],c[1],C.o,C.a].map(v=>lineal(mezcla(v,'#39404f',.3)));
    F.une([-11,-9.6,-6,2,6].map((z,i)=>marcoS(0,-.4,z,[1.7,2,2,2,1.7][i],[1.5,1.8,1.6,1.6,1.4][i],.4)),os,mMe).une([5.4,6.4,8.6,10.2,11].map((z,i)=>marcoS(0,-.1-i*.12,z,[2.1,2.6,2.3,1.5,.5][i],[1.9,2.2,1.9,1.2,.4][i],.62)),c1,mPin).masa([0,1.15,8.6],[1.35,.62,1.2],.7,.8,lineal('#17335c'),mVi,null,20,10).masa([0,1,7.5],[1.7,.8,.9],.5,.6,c2,mPin);
    for(let i=0;i<4;i++)for(const s of[-1,1])for(const y of[-1.55,1.05]){const z=-7.4+i*3.2;F.masa([s*2.55,y,z],[1.3,1.18,1.45],.16,.16,co[piso(r()*4)],mPin,null,16,10);for(const q of[-.75,0,.75])F.masa([s*2.55,y,z+q],[1.34,1.22,.07],.14,.14,TI,mMe,null,12,6);F.masa([s*3.86,y+.5,z],[.04,.1,.3],.3,.3,lineal(C.o),mLu(1),null,8,4)}
    for(let i=0;i<5;i++)F.torno([0,-.4,-9.2+i*3.2],[0,-.4,-8.95+i*3.2],[[2.4,0],[2.55,.2],[2.55,.8],[2.4,1]],AC,mMe,20,.95);
    for(const[x,y]of[[-1.5,.6],[1.5,.6],[0,-1.7]])F.torno([x,y,-9.6],[x,y,-12.1],[[.8,0],[1.05,.3],[1.12,.7],[.92,1],[.7,.98],[.66,.7]],AC,mMe,18).torno([x,y,-11.2],[x,y,-11.45],[[.72,0],[.72,.5],[.001,1]],[1,.52,.16],mLu(2.4),16);
    return F.tubo([0,1.6,7],[0,3.3,6.6],.06,.03,AC,mMe,8).masa([0,3.35,6.6],[.1,.1,.1],1,1,lineal(C.r),mLu(2),null,8,6)},
  /* Nave nodriza: 28 de ancho, 18 de alto y 92 de largo, como su caja de choque */
  nodriza({c}){const F=new Forma(),r=Azar(77),c1=lineal(c[0]),c2=lineal(c[1]),os=Naves.tn(c[1],.45),lu=lineal(c[2]||C.a),es=z=>mez(1,.45,(z+46)/92),zs=[-46,-44,-34,-18,0,18,34,43,46];
    F.une(zs.map((z,i)=>marcoS(0,0,z,14*es(z)*(i===0||i===8?.86:1),9*es(z)*(i===0||i===8?.8:1),.34,28)),c1,mPin);
    /* Cubierta plana de las torretas, quilla y costillas */
    F.une([-42,-39,30,36].map((z,i)=>marcoS(0,mez(6.2,5.4,i/3),z,[6.6,7.6,7,5][i],[2.2,2.7,3.4,1.6][i],.26,20)),c2,mPin).une([-40,-30,8,24].map((z,i)=>marcoS(0,-8.6*es(z),z,[3,4.6,3.6,1][i],[2,3.4,2.6,.8][i],.4,18)),os,mMe);
    for(let i=0;i<8;i++){const z=-38+i*10,e=es(z);F.une([z-.8,z-.5,z+.5,z+.8].map((q,k)=>marcoS(0,0,q,14*e+(k%3?.55:0),9*e+(k%3?.55:0),.34,24)),i%2?c2:os,mMe,false)}
    /* Planchas, tubos y ventanas a los costados */
    for(let i=0;i<64;i++){const z=r.n(-41,38),e=es(z),s=i%2?1:-1,y=r.n(-.62,.62)*9*e,X=14*e*(1-abs(y/(9*e))**5.9)**.17;if(i%3)F.masa([s*(X-.1),y,z],[r.n(.3,.8),r.n(.4,1.3),r.n(1,3.4)],.2,.2,r()<.5?c2:os,mPin,null,8,6);else for(let k=0;k<5;k++)F.masa([s*(X+.02),y,z+k*.62],[.1,.16,.2],.3,.3,lu,mLu(1.7),null,8,4)}
    for(const s of[-1,1]){F.tubo([s*8.4,7.4,-38],[s*5.4,5,26],.55,.4,AC,mMe,10).ala([s*11,-1,-26,22,1.5],[s*22,-3,-34,9,.5],c2,mPin,false,5,14).tubo([s*22,-3,-40],[s*22,-3,-27],.8,.45,os,mMe,12).masa([s*22,-3,-26],[.5,.5,.6],1,1,lineal(C.r),mLu(2),null,10,6);
      F.torno([s*3.2,-1,40],[s*3.2,-1,54],[[1.1,0],[1.1,.3],[.8,.34],[.8,.95],[.62,1],[.4,.9]],AC,mMe,16)}
    for(const[x,y,q]of[[-7.6,0,3.4],[7.6,0,3.4],[0,2.8,3],[0,-3.8,3]])F.torno([x,y,-43],[x,y,-50],[[q*.8,0],[q,.25],[q*1.06,.65],[q*.88,1],[q*.7,.97],[q*.64,.6]],AC,mMe,24).torno([x,y,-46.8],[x,y,-47.6],[[q*.7,0],[q*.7,.5],[.001,1]],lineal(C.r),mLu(2.2),20);
    return F},
  puente({c}){const F=new Forma(),c1=lineal(c[0]),c2=lineal(c[1]);F.une([-9,-8,3,8.4].map((z,i)=>marcoS(0,-3.4,z,[4.6,5.2,4.4,2.6][i],[2.5,3,2.8,1.4][i],.3)),c2,mPin).une([-7,-6.2,1.4,4.6].map((z,i)=>marcoS(0,.6,z,[3.2,3.7,3.2,2][i],[2,2.4,2.2,1.1][i],.34)),c1,mPin).une([-5.6,-5,.2,2.2].map((z,i)=>marcoS(0,3.8,z,[2.6,3,2.7,1.8][i],[1.1,1.4,1.2,.7][i],.36)),c2,mPin).masa([0,4,.9],[2.5,.34,1.5],.4,.6,lineal(C.a),mLu(1.5),null,18,6);
    for(let i=0;i<6;i++)for(const s of[-1,1])F.masa([s*3.68,1,-5+i*1.1],[.07,.22,.32],.3,.3,lineal(C.o),mLu(1.6),null,8,4);
    return F.tubo([0,5,-3.6],[0,10,-4],.22,.08,AC,mMe,8).masa([0,10,-4],[.24,.24,.24],1,1,lineal(C.r),mLu(2.4),null,10,6).torno([1.6,5,-2.6],[1.9,6.8,-2],[[.12,0],[.12,.6],[1.2,.9],[1.3,1],[.1,.72]],PL,mMe,18)},
  nucleo(){const F=new Forma(),ro=lineal(C.r);F.masa([0,0,0],[.82,.82,.82],1,1,ro,mLu(1.5),null,26,16);for(const[a,b]of[[[0,-.1,0],[0,.1,0]],[[-.1,0,0],[.1,0,0]],[[0,0,-.1],[0,0,.1]]])F.torno(a,b,[[1.02,0],[1.16,.1],[1.16,.9],[1.02,1],[1,.5],[1.02,0]],AC,mMe,30);for(let i=0;i<8;i++){const p=[i&1?1:-1,i&2?1:-1,i&4?1:-1].map(v=>v*.62);F.tubo(p.map(v=>v*.9),p.map(v=>v*1.55),.15,.03,PL,mMe,8)}return F},
  /* Malla lista para la tarjeta de video de una pieza del vuelo; lo que se ve de lejos lleva curvas más simples */
  malla(m,parte){return M3.guarda(m,parte?'_4':'_3',()=>{const a=Forma.fino,k=m.k;Forma.fino=Luz.nivel<2?.5:k.q==='caza'?(k.malo?.6:1):.42;const F=Naves[parte||k.q](k);Forma.fino=a;return F})},
  /* Cabina por dentro, hecha a la medida de la pantalla: `P` pone un punto por su lugar en la pantalla (-1 a 1) y su distancia */
  cabina(c,w,h2,j){const t=TRAJES[S.lleva.t]||TRAJES[0],tx=w/2/c.F,ty=h2/2/c.F,k=[w,h2,S.lleva.t].join(),q=min(tx,ty),P=(u,v,z)=>[u*tx*z,v*ty*z,z],al=h2>w,vt=al?-.76:-.66;let o=Naves._c;if(!o||o.k!==k||o.v!==Luz.v){Naves.sueltaCabina();const M=f=>{const F=new Forma();f(F);return F.sube()},c1=lineal(mezcla(t[2],'#0c0f18',.3)),os=lineal('#232a3a'),de=lineal(mezcla(t[3],'#0c0f18',.12)),mG=[2,.3,0,0],alto=ty*(1+vt)*.62,cy=vt*ty-alto*.86;
      let o0;o=Naves._c={k,v:Luz.v,marco:M(F=>{for(const s of[-1,1])F.tubo(P(s*1.02,1.1,1.2),P(s*.985,vt+.02,1.02),.034*q/.6,.04*q/.6,os,mG,14).tubo(P(s*.985,1.1,1.18),P(s*.95,vt+.02,1),.006,.006,de,mLu(.25),6).masa(P(s*.97,vt-.02,1),[.075*q/.6,.05*q/.6,.07],.5,.6,c1,mG,null,14,8);F.tubo(P(-1.05,1.03,1.2),P(1.05,1.03,1.2),.034*q/.6,.034*q/.6,os,mG,14)}),
        tablero:M(F=>{F.masa([0,cy,1.06],[tx*1.16,alto,.2],.4,.3,os,mG,null,28,14).masa([0,vt*ty-.004,1.0],[tx*.98,.014,.15],.4,.35,c1,mG,null,24,8).masa([0,vt*ty-.02,.858],[tx*.9,.004,.004],.5,.5,de,mLu(.5),null,20,6);
          /* Tres pantallas con marco, luces y perillas */
          const y=P(0,vt-(al?.075:.13),.85)[1],hs=min(.052,ty*.085);for(const[u,a,co]of[[0,.2,C.a],[-.55,.17,C.o],[.55,.17,C.r]]){F.masa([u*tx*.85,y,.862],[a*tx,hs,.02],.25,.25,TI,mMe,null,14,8).masa([u*tx*.85,y,.842],[a*tx*.86,hs*.76,.004],.2,.2,lineal(mezcla(co,'#081020',.8)),mLu(.5),null,12,6);if(u)for(let i=0;i<3;i++)F.masa([u*tx*.85-a*tx*(.18-.12*i),y+hs*(.4-i*.4),.837],[a*tx*(.56-.12*i),hs*.09,.002],.3,.3,lineal(co),mLu(1.1),null,8,4)}
          for(let i=0;i<8;i++){const u=(i<4?-1:1)*(.24+(i%4)*.045)*tx;F.masa([u,y+hs*.3,.85],[.0075,.0075,.007],1,1,lineal([C.r,C.o,C.a,'#dfe6f2'][i%4]),mLu(i%3?.6:1.5),null,8,5).cano([u,y-hs*.5,.862],[u,y-hs*.5,.835],.008,AC,mMe,10)}o0=[y,hs]}),
        luz:M(F=>F.masa([0,0,0],[.2*tx*.86*.075,.02,.002],.3,.3,lineal(C.a),mLu(1.8),null,8,4)),palanca:M(F=>F.tubo([0,-.16,0],[0,0,0],.014,.012,AC,mMe,10).masa([0,.03,0],[.017,.05,.02],.6,.7,TI,mMe,null,12,8).masa([0,.079,.002],[.009,.007,.009],1,1,lineal(C.r),mLu(1.3),null,8,5))};o.y=o0[0];o.hs=o0[1]}
    const R=new Float32Array([...c.r,0,...c.u,0,...c.f,0,...c.e,1]),tr=Cuerpos.traje(S.lleva.t,S.arma[0]),L=[],pon=(m,M,i=0,et=3)=>L.push({m,M:por(R,M),id:(242+i*2)/255,fl:0,et,som:false});pon(o.marco,UNO);pon(o.tablero,UNO,1);
    for(let i=0;i<9;i++)if(i/9<j.vel/50)pon(o.luz,mate((i-4)*.2*tx*.86*.21,o.y,.836,0,0,0,1,o.hs/.052*(.55+i*.08),1),2);
    /* Las dos manos: una en la palanca, que se inclina con el giro, y otra en el acelerador */
    const s=.5,gx=lim(-(j.r||0)*.5,-.4,.4),mano=(p,d)=>{const l=.15*s,v=uni(d),e=p.map((a,i)=>a+v[i]*l);pon(tr.puno,hueso(p,p.map((a,i)=>a+v[i]),[0,-1,0]),4,2);pon(tr.ante,por(hueso(e,p),mate(0,0,0,0,0,0,s)),4,2)},p=P(.3,vt-.06,.72),p2=P(-.3,vt-.08,.72);pon(o.palanca,mate(p[0],p[1],.72,0,-.1,-gx),3);mano([p[0]+gx*.03+.004,p[1]+.02,.712],[.55,-.75,-.75]);pon(o.palanca,mate(p2[0],p2[1],.72+(this.tuF=mez(this.tuF||0,j.vel>40?.05:0,.12)),0,.15),3);mano([p2[0]-.004,p2[1]+.02,.712+this.tuF],[-.55,-.75,-.75]);return L},
  sueltaCabina(){const o=Naves._c;if(o&&o.v===Luz.v&&Luz.gl)for(const q of['marco','tablero','luz','palanca'])M3.borra(o[q]);Naves._c=null}};
