/* Vida: lo que separa un muñeco de alguien. Cada personaje camina, respira, mira y descansa a su manera.
   Nada se mueve en línea recta de una pose a otra: todo pasa por resortes de segundo orden, así que hay inercia, retraso y asiento.
   za zancada · re rebote · ca vaivén de cadera · ho giro de hombros · br balanceo de brazos · in inclinación · an ancho del paso · pu puntas hacia afuera · li soltura (1 suelto, 0 rígido) · as asimetría · fr rapidez de reacción · ge gestos en reposo */
const VIVO={
  _:{za:1,re:1,ca:1,ho:1,br:1,in:0,an:1,pu:.1,li:.5,as:0,fr:1,ge:['mira','cuello','estira']},
  nahia:{za:1.02,re:.95,ca:1.25,ho:1.05,br:1.05,in:-.02,an:.75,pu:.06,li:.6,as:.05,fr:1.25,ge:['pelo','mide','mira']},
  cabo:{za:.86,re:1.7,ca:1.9,ho:1.6,br:1.25,in:.03,an:1.45,pu:.22,li:.15,as:0,fr:.75,ge:['toca','ladea','martillo']},
  sool:{za:1.12,re:.45,ca:.6,ho:.5,br:.55,in:.02,an:.7,pu:.02,li:.95,as:0,fr:.6,ge:['palma','cielo','respira']},
  varek:{za:1.08,re:.6,ca:.35,ho:.55,br:.5,in:.05,an:.95,pu:.2,li:.1,as:.12,fr:.95,ge:['solapa','firme','mira']},
  ilan:{za:1,re:1.25,ca:1.5,ho:1.35,br:1.35,in:.04,an:1,pu:.28,li:.8,as:.08,fr:1.1,ge:['sombrero','moneda','encoge']},
  eco:{za:1.18,re:.3,ca:.5,ho:.4,br:.5,in:-.03,an:.6,pu:0,li:1,as:0,fr:.7,ge:['manos','cielo','ladea']}};
/* Caras: altura e inclinación de las cejas, párpado de arriba y de abajo, boca abierta y sonrisa */
const CARAS={calma:[0,0,.44,.72,0,.14],feliz:[.5,.1,.55,.45,.25,1],esfuerzo:[-.7,-.8,.42,.5,.35,-.35],dolor:[-.3,.9,.12,.25,.55,-.8],triste:[.1,.9,.42,.8,.05,-.7],alerta:[1,.2,.92,.95,.3,-.1],picaro:[.25,-.35,.36,.5,0,.7],firme:[-.35,-.4,.36,.6,0,-.06]};
const BASE={nahia:'firme',cabo:'calma',sool:'calma',varek:'firme',ilan:'picaro',eco:'calma'};
/* Resorte de segundo orden: f rapidez, z freno (menos de 1 se pasa y vuelve), r anticipación. Estable con cualquier paso de tiempo */
const muelle=(s,k,x,D,f,z,r=0)=>{const o=s[k]||(s[k]={x,y:x,v:0});if(D<=0)return o.y;const w=TAU*f,k1=z/(PI*f),k2=max(1/(w*w),D*D/2+D*k1/2,D*k1),k3=r*z/w,xd=(x-o.x)/D;o.x=x;o.y+=D*o.v;o.v+=D*(x+k3*xd-o.y-k1*o.v)/k2;return o.y},golpeM=(s,k,v)=>{if(s[k])s[k].v+=v};
const suav1=k=>{k=lim(k,0,1);return k*k*(3-2*k)},mez3=(a,b,k)=>a.map((v,i)=>mez(v,b[i],k)),corre=(M,y)=>por(M,mate(0,-y,0));
/* Hueso con el eje de la bisagra fijo: los dos huesos de un brazo comparten plano y la manga no se retuerce */
const bisagra=(a,b,x)=>{const y=uni(b.map((v,i)=>v-a[i])),k=x[0]*y[0]+x[1]*y[1]+x[2]*y[2];x=uni(x.map((v,i)=>v-y[i]*k));return new Float32Array([...x,0,...y,0,...cruz(x,y),0,...a,1])};
Object.assign(Cuerpos,{
  emo(o,k,t=1.2){if(o)o.emo={k,t}},
  heroe(R,j,t,re,q,id,fl,ex={}){
    const o=Cuerpos.de(q),an=q.an,H=o.H,P=VIVO[q.fig]||VIVO._,L=[],g=q.g||1,fino=Forma.fino>=.9,qu=A.calma?.35:1,V=an.V||(an.V={t,s:{},f:azar()*6,ay:q.a||0,bl:azar.n(1,4),bk:0,sa:0,sx:0,sy:0,pe:azar()<.5?-1:1,pt:azar.n(2,6),gt:azar.n(2.5,6),ge:null,ca:CARAS[BASE[q.fig]||'calma'].slice(),vi:j.v,re:0}),s=V.s,D=lim(t-V.t,0,.05);V.t=t;
    R=por(R,mate(0,0,0,0,0,0,H.s));const pon=(m,M,k=0,M2)=>m&&L.push({m,M:por(R,M),...(M2?{M2:por(R,M2)}:0),id:id+k*2/255,fl,et:2.2,...ex});
    /* Velocidad vista desde el cuerpo, en estaturas por segundo */
    const a=q.a||0,ve=an.v/(g*H.s),vx=(an.vx*sin(a)-an.vy*cos(a))/(g*H.s),vz=(an.vx*cos(a)+an.vy*sin(a))/(g*H.s),v=suav1(ve/.7),ru=suav1((ve-1.3)/1.5),qt=1-v,dx=ve>.03?vx/ve:0,dz=ve>.03?vz/ve:1,at=dz<-.25?-1:1,cae=q.cae||0,ro=suav1(cae/.5),tu=suav1((cae-.42)/.58),fe=q.fes?1:0;
    /* El cuerpo gira detrás de la mirada */
    let da=(a-V.ay)%TAU;da=da>PI?da-TAU:da<-PI?da+TAU:da;V.ay=a-lim(da*Math.exp(-D*13*P.fr),-1,1);const gir=a-V.ay;
    /* Paso sin patinar: la fase avanza según la zancada; apoyo recto, vuelo en arco */
    const Az=max(.05,(.155+.075*ru)*v)*P.za*H.cad/.488,du=mez(.62,.38,ru);V.f=(V.f+ve*D*du/(2*Az))%1;const p0=V.f,cic=k=>cos((p0-k)*TAU*2);
    /* Heridas, retrocesos y ánimo */
    if(j.v!=null){if(V.vi!=null&&j.v<V.vi-.5){golpeM(s,'inc',2.6*qu);golpeM(s,'rol',azar.n(-2,2)*qu);golpeM(s,'hy',-.5*qu);if(!j.emo||j.emo.k!=='triste')Cuerpos.emo(j,'dolor',.55)}V.vi=j.v}
    if(re>V.re+.02){golpeM(s,'cul',1.5*qu);golpeM(s,'inc',.8*qu);golpeM(s,'gto',(azar()<.5?-1:1)*.5*qu)}V.re=re||0;
    const can=j.max?suav1((.38-j.v/j.max)/.25):0,ata=q.at>0&&q.at<1;let em=j.emo&&j.emo.t>0?j.emo.k:cae?'dolor':fe?'feliz':ata||re>0?'esfuerzo':can>.5?'triste':V.ge&&V.ge.e||q.emo||BASE[q.fig]||'calma';if(j.emo&&j.emo.t>0)j.emo.t-=D;
    /* Reposo: el peso pasa de una pierna a la otra y cada tanto llega un gesto propio */
    if((V.pt-=D)<0){V.pe*=-1;V.pt=azar.n(3.5,8)}const quieto=qt>.9&&!ata&&!cae&&!fe&&!(re>0);if(!quieto&&V.ge)V.ge.t=max(V.ge.t,V.ge.d-.25);if(!V.ge&&quieto&&(V.gt-=D)<0){const k=q.pose===1&&azar()<.4?'saluda':P.ge[azar.e(0,P.ge.length-1)];V.ge={k,t:0,d:GESTOS[k][0],e:GESTOS[k][1]};V.gt=azar.n(4,9)}
    let gk='',ge=0,gt=0;if(V.ge){V.ge.t+=D;gk=V.ge.k;gt=V.ge.t;ge=min(suav1(gt/.45),suav1((V.ge.d-gt)/.4));if(gt>=V.ge.d)V.ge=null}
    const rs=1.5+can*1.6+ru*1.2,res=sin(t*rs+(q.de||0)),pes=muelle(s,'pes',V.pe*qt*(q.pose===2?.4:1),D,.7,.9);
    /* Golpe de arma: carga, golpe, seguimiento y vuelta */
    const u=ata?q.at:-1,car=u<0?0:suav1(u/.3)*(1-suav1((u-.3)/.12)),gol=u<0?0:suav1((u-.3)/.12)*(1-suav1((u-.56)/.44));
    /* Cadera */
    const reb=mez(cic(.31)*.011,-cic(.19)*.026,ru)*v*P.re*(at>0?1:.7),hy=muelle(s,'hy',H.cad-.012-.014*v-.022*ru-can*.02-(j.da>0?.075:0)-car*.035-gol*.045-ro*.2-(q.pose===2?.01:0)+(fe?max(0,sin(t*7+(q.de||0)))*.06*qu*(P.re>.5?1:.3):0),D,5.5,.62,.2)+reb,
      inc=muelle(s,'inc',-(vz*.055+ru*.13*at+car*-.1+gol*.26+can*.1+(j.da>0?.35*at:0)+P.in*v+ro*.35),D,2.6*P.fr,mez(.75,.42,P.li),.6),rol=muelle(s,'rol',-vx*.045,D,2.6*P.fr,.55,.6),hx=pes*.017*P.ca+sin((p0-.06)*TAU)*-.011*v*P.ca*(1-ru*.5),
      yg=ve>.05?lim(Math.atan2(dx*at,dz*at),-.75,.75)*v:0,py=gir*.8+yg+cos(p0*TAU)*-.13*v*P.ca**.4*at+car*-.22+gol*.25,pr=sin((p0-.06)*TAU)*.045*v*P.ca-pes*.055*P.ca,
      B0=ro?por(mate(0,.06*tu,-.1*tu),mate(0,0,0,.35*tu,-1.5*tu,.1*tu)):UNO,Tp=por(B0,mate(hx,hy,-.02*ro+gol*.03,py,inc*.35,pr));
    /* Pecho: respira, contragira y llega tarde */
    const gto=muelle(s,'gto',cos((p0-.05)*TAU)*.17*v*P.ho*at+car*-.55+gol*.75-py*.62+gir*.35,D,3.4*P.fr,mez(.8,.45,P.li),.2),cul=muelle(s,'cul',0,D,4.5,.5),am=1+res*.014,
      Tc0=por(Tp,mate(0,H.ci,0,gto,inc*.65+res*.006-.02*qt+(gk==='estira'?ge*.16:0)+(gk==='encoge'?ge*.03:0),rol-pr*1.25+pes*.02)),Tc=por(Tc0,mate(0,res*.0025,0,0,0,0,am,1,am)),pT=corre(Tc,H.ci);
    pon(o.torso,Tp,0,pT);
    /* Mirada: primero los ojos, luego la cabeza y al final el tronco */
    if((V.sa-=D)<0){V.sa=azar.n(.5,2.6);const l=azar()<.3?1:.35;V.sx=azar.n(-.45,.45)*l;V.sy=azar.n(-.14,.16)*l}let mx=(q.mira?q.mira[0]:0)+(quieto?V.sx:V.sx*.2),my=(q.mira?q.mira[1]:0)+(quieto?V.sy:0);const gg=GESTOS[gk];if(gg&&gg[2]){mx=mez(mx,gg[2][0],ge);my=mez(my,gg[2][1],ge)}mx=lim(mx,-1.1,1.1);
    const cy=muelle(s,'cy',mx*.72,D,1.9*P.fr,.85,.1),cp=muelle(s,'cp',my*.7-can*.22-ro*.3+(j.emo&&j.emo.t>0&&j.emo.k==='dolor'?-.2:0),D,2.2*P.fr,.75,.1),cr=muelle(s,'cr',(gk==='ladea'?.3*ge*V.pe:0)+pes*-.03+(P.li>.7?sin(t*.6)*.04*qt:0)-rol*.4,D,1.8,.6),cu=[0,H.ci+H.cu-H.ci,.004],
      C=por(Tc0,mate(cu[0],cu[1]-.004-can*.01,cu[2]+can*.012,cy-gto*.8-py*.75+gir*.1,cp-inc*.85+cul*.25,cr-(rol-pr*.25)*.8,H.cb)),
      ey=lim(mx-cy,-.5,.5),ep=lim(my-cp,-.32,.32);
    const cara=fino&&(o.ojo||o.luzojo);pon(cara?o.craneo:o.cabeza,C,1);
    if(cara){const E=CARAS[em]||CARAS.calma,k=min(1,D*11);for(let i=0;i<6;i++)V.ca[i]=mez(V.ca[i],E[i],k);if((V.bl-=D)<0){V.bl=azar.n(2.2,5.6)*(azar()<.15?.08:1);V.bk=.0001}let pa=1;if(V.bk){V.bk+=D;pa=V.bk<.07?1-V.bk/.07:V.bk<.11?0:suav1((V.bk-.11)/.18);if(V.bk>.29)V.bk=0}if(gk==='respira'||cae>.9)pa*=1-(cae>.9?1:ge);
      const[ce,ci2,pu,pb,bo,so]=V.ca,hab=q.habla?abs(sin(t*13)*sin(t*7.3+1))*.8:0;
      if(o.luzojo){const cb=o.cab==='cabo',X=cb?.0255:.024,Y=cb?.076:.088,Z=cb?.0685:.0635;for(const l of[-1,1])pon(o.luzojo,por(C,mate(l*X+ey*.02,Y+ep*.02+ce*.002,Z,0,0,l*ci2*-.35,1,max(.07,pa*(.35+pu*1.05)*(1-max(0,so-.6)*.6)))),2);const m=por(C,mate(0,cb?.0475:.0535,cb?.0685:.064,0,0,0,1,1+(bo+hab)*3.2));pon(o.lab,m,2,por(m,mate(0,so*.0075/(1+(bo+hab)*3.2),0)))}
      else{const K=o.ca;for(const l of[-1,1]){const O=por(C,mate(l*K.ex,K.ey,K.ez));pon(o.ojo,por(O,mate(0,0,0,ey,ep)),2);pon(o.par,por(O,mate(0,0,0,0,mez(-.12,pu,pa)+ep*.55*pa)),1);pon(o.parb,por(O,mate(0,0,0,0,-mez(.05,pb,pa),PI)),1);pon(l>0?o.cej2:o.cej1,por(C,mate(l*.0225,K.ey+.0195+ce*.0042+(l>0&&em==='picaro'?.003:0)-(1-pa)*.0015,.0545,0,0,-l*ci2*-.24)),1)}
        const by=1+(bo+hab)*4,m=por(C,mate(0,K.V-.041,.0725,0,0,0,1-(bo+hab)*.12,by));pon(o.boca,m,1,por(m,mate(0,so*.0052/by,0)))}}
    /* Pelo, antenas y hojas: siguen a la cabeza con retraso */
    const vt=sin(t*1.7+(q.de||0))*.05+sin(t*4.3)*.02,cx=muelle(s,'cx',-vz*.2-cy*.0+vt*.6,D,2.3,.28,-.2),cz=muelle(s,'cz',-vx*.2+cy*.35+vt,D,2.1,.28,-.2),
      cu1=(m,x,y,z,f,k=1)=>{if(!m)return;const M=por(C,mate(x,y,z));pon(m,M,k,por(M,mate(0,0,0,0,cx*f,cz*f)))};
    if(o.cab==='nahia')cu1(o.mech,.034,.129,.05,1.1);else cu1(o.mech,0,.088,-.052,1.2);cu1(o.hoj,0,.156,-.004,-.7);cu1(o.ante2,o.cab==='cabo'?0:.046,o.cab==='cabo'?.126:.128,o.cab==='cabo'?0:-.028,-1.6);if(o.halo)pon(o.halo,por(C,mate(0,.202+res*.006,-.012,t*.6,.22+cx*.2,cz*.25)),1);
    /* Tela: cuelga recta aunque el cuerpo se incline, se abre al correr y sigue de largo al frenar */
    const te=muelle(s,'te',-lim(vz*.3,-.25,1.15)-gol*.3+vt*.5,D,1.25,.36,-.35),tr2=muelle(s,'tr',-lim(vx*.24,-.7,.7)+gir*.35+vt*.7,D,1.2,.36,-.35),col=(m,B,x,y,z,f=1,ex2=0,k=1)=>{if(!m)return;const M=por(B,mate(x,y,z)),w=por(M,mate(0,0,0,0,lim(te*f-inc*.8+ex2,-1.5,.35)*(1-tu)-tu*.12,(tr2-rol)*f));pon(m,M,k,w)};
    col(o.capa,Tc,0,H.hy+(o.cab==='varek'?.012:-.004),o.cab==='sool'?-.03:-.045,o.cab==='sool'?.6:1);col(o.cinta,Tc,.022,H.hy+.03,-.052,1.35,sin(t*6)*.06*v);if(o.panu)pon(o.panu,por(Tc,mate(0,H.hy+.03,0)),1);for(const l of[-1,1])col(l>0?o.cin2:o.cin1,Tc,0,H.hy-.01,-.045,1.15,sin(t*2.3+l)*.09);
    /* Piernas */
    const pi2=[];for(const l of[-1,1]){const p=(p0+(l>0?.5:0))%1,ap=p<du,w=(p-du)/(1-du),as=1+(l>0?P.as:-P.as)*.5;let z,y=H.to,pit;if(ap){const k=p/du;z=Az*(1-2*k);pit=k<.18?.32*(1-k/.18)*(1-ru*.6):-suav1((k-.6)/.4)*(.62+.2*ru);y+=suav1((k-.6)/.4)*(.035+.022*ru)}else{const k=suav1(w);z=Az*(2*k-1);const h2=sin(w*PI);y+=h2*(.036+.13*ru)*P.re**.4*as+(1-w)*(.035+.022*ru)*(1-w);pit=-.75*(1-w)**2*(1+.3*ru)+.34*w}
      if(at<0)pit*=-.5;const no=l*(H.cx*(.86+.22*P.an)+.03*qt*P.an+(qt*abs(pes)>0&&l!==Math.sign(pes)?.014*qt:0)),zq=qt*(l===Math.sign(pes)?-.012:.03);let F=[mez(no,no+dx*z,v),mez(H.to,y,v),mez(zq,dz*z,v)],pp=pit*v;
      if(gol||car){F[2]+=l>0?.1*suav1((u-.18)/.2)*(1-suav1((u-.6)/.4)):-.05*(car+gol)}if(ro){F=mez3(F,[l*(H.cx+.03),H.to+.012,-.17],ro);pp=mez(pp,-1.1,ro)}if(j.da>0){F=[l*H.cx-dx*.05*l,H.to+.09,-l*.16];pp=-.5}
      const h1=llevaP(Tp,[l*H.cx,0,0]),fg=yg+l*(P.pu+.06*qt)+gir*.5*v,Fw=llevaP(B0,F),po=uni([sin(fg)+l*.16,.06,cos(fg)]),k=dobla(h1,Fw,H.mu,H.pi,ro?llevaP(B0,po).map((c,i)=>c-B0[12+i]):po),X=cruz(k[1].map((c,i)=>c-h1[i]),po),M=bisagra(h1,k[0],X);
      pon(o.pierna,M,0,corre(bisagra(k[0],k[1],X),H.mu));const Mp=por(tu?mate(...k[1],.35*tu,-1.5*tu):mate(...k[1]),mate(0,0,0,fg,pp)),de=ro?.5:max(0,-pp)*.95*(ap?1:.3);pon(o.pie,Mp,1,por(Mp,mate(0,-.036,.068,0,de)).length?por(por(Mp,mate(0,-.036,.068,0,de)),mate(0,.036,-.068)):0);pi2.push([k[0][2]-h1[2],k[0][0]-h1[0]])}
    for(const l of[-1,1]){const k=pi2[l>0?1:0];col(l>0?o.fal2:o.fal1,Tp,0,.07,0,.75,lim(k[0]*2.2,-.5,.75)+max(0,-te)*.0)}
    /* Brazo hasta un punto. eje: por dónde pasa lo que agarra; sin eje, la mano va suelta y pal dice a dónde mira la palma */
    const hom=l=>llevaP(Tc,[l*H.hx,H.hy-.012+(gk==='encoge'?ge*.03:0)+res*.002,0]),brazo=(l,pt,po,{eje,yh,pal=[-l,0,.25],mano=o.palma}={})=>{const h1=hom(l),ma=H.mn||1;let y=yh||uni(pt.map((c,i)=>c-h1[i]-[l*.05,-.17,-.02][i])),Mm,mu;if(eje){const e=uni(eje),k=y[0]*e[0]+y[1]*e[1]+y[2]*e[2];y=uni(y.map((c,i)=>c-e[i]*k));const x=e.map(c=>c*-l),z=cruz(x,y);mu=pt.map((c,i)=>c-y[i]*.041*ma-z[i]*.014*ma);Mm=new Float32Array([...x,0,...y,0,...z,0,...mu,1])}else mu=pt;
      const e=dobla(h1,mu,H.br,H.an,po),X=cruz(po,e[1].map((c,i)=>c-h1[i])),M=bisagra(h1,e[0],X);mu=e[1];if(Mm){Mm.set(mu,12)}else{const w=uni(uni(e[1].map((c,i)=>c-e[0][i])).map((c,i)=>c+(yh?yh[i]*.8:0)));Mm=hueso(mu,mu.map((c,i)=>c+w[i]),pal)}
      pon(o.brazo,M,2,corre(bisagra(e[0],mu,X),H.br));pon(mano,por(Mm,mate(0,0,0,0,0,0,-l*ma,ma,ma)),2);return llevaP(Mm,[0,.041*ma,.014*ma])};
    const loc=(x,y,z)=>llevaP(Tc,[x,y,z]),suelto=l=>{const p=(p0+(l>0?.5:0)-.07)%1,b=-cos(p*TAU)*v*P.br*at,do2=ru*.9;return[loc(l*(H.hx+.055+.02*P.an-.03*ru+(q.pose===1?.0:0)),H.hy-.245+do2*.115+abs(b)*.02+gol*.06,.035+b*(.1+.055*ru)+do2*.075+can*.03),[l*(.55-ru*.2),-.25-ru*.5,-1],{pal:[-l,0,.3+ru*.3],mano:ru>.5?o.puno:o.palma}]},
      izq=(b,f)=>{/* La mano libre va del reposo al gesto */if(gg&&gg[3]&&ge>0){const k=gg[3](gt,loc,C,V),w=ge;brazo(1,mez3(b[0],k[0],w),uni(mez3(b[1],k[1],w)),w>.5?{mano:o[k[2]]||o.palma,pal:k[3],yh:k[4]}:b[2])}else brazo(1,...b);if(gk==='moneda'&&ge>.9){const c=(gt*1.3)%1,h2=loc(.12,.2,.2);pon(Cuerpos.moneda(),mate(h2[0],h2[1]+.03+.3*4*c*(1-c)*suav1((V.ge?V.ge.d-gt:0)*4),h2[2],0,t*17,0),3)}},en=o.mano;
    if(fe){/* Celebra a su modo */const b=sin(t*7+(q.de||0));for(const l of[-1,1]){const arr=l<0||P.re>1.1||q.fig==='nahia',pt=arr?loc(l*(.15+.02*b),H.hy+.2+.03*b,.05):suelto(l)[0],m=brazo(l,pt,[l,-.4,-.5],{eje:l<0?[.25,1,.1]:null,pal:[0,0,1],mano:l<0?o.puno:o.puno});if(l<0&&o.arma)pon(o.arma,hueso(m,m.map((c,i)=>c+[.15,1,.12][i])),3)}return L}
    if(q.pose===2){/* Llama a quien pasa */const b=suav1(.5+.8*sin(t*.7+(q.de||0)));for(const l of[-1,1]){const al=l>0?b:b*((q.de|0)%2),x=sin(t*7+l)*.05*al,k=suelto(l);brazo(l,mez3(k[0],loc(l*.19+x,H.hy+.23,.05),al),[l,-.35,-.6],{pal:al>.4?[0,0,1]:[-l,0,.3]})}return L}
    if(ro>.05){for(const l of[-1,1]){const k=suelto(l);brazo(l,mez3(k[0],loc(l*.14,H.hy-.1+tu*.18,.16),ro),[l,-.3,-.6],{pal:[0,-1,.2]})}if(o.arma)pon(o.arma,por(UNO,mate(-.26,.04,.12,.8,0,1.4)),3);return L}
    if(en==='fusil'||en==='regla'){const des=q.pose===1||(quieto&&q.des)?1:0,re2=min(.12,re||0),ba=muelle(s,'ba',des,D,1.6,.8);/* Baja el arma cuando no hay peligro */const G=por(Tc,mate(mez(-.052,-.06,ba),mez(H.hy-.075,H.hy-.15,ba)+sin(p0*TAU*2)*.006*v,mez(.15,.13,ba)-re2*.55,mez(-gto*.35,.85,ba),mez(-inc*.8,-.5,ba)+cul*.35+re2*.9-res*.006,mez(0,.15,ba)));pon(o.arma,G,3);const dir=(x,y,z)=>[0,1,2].map(i=>G[i]*x+G[4+i]*y+G[8+i]*z);
      brazo(-1,llevaP(G,[0,-.02,-.002]),[-1,-.75,-.5],{eje:dir(0,1,-.25),yh:dir(.15,-.1,1),mano:o.puno});izq([llevaP(G,[.004,.004,.125]),[.75,-1,-.1],{eje:dir(0,0,1),yh:dir(-.85,.5,.1),mano:o.puno}]);return L}
    if(en==='pistolas'){const ba=muelle(s,'ba',quieto?1:0,D,2,.7);for(const l of[-1,1]){const r2=(q.la||1)===l?min(.12,re||0):0,k=suelto(l),ap=loc(l*.07,H.hy-.03,.27-r2*.5),pt=mez3(ap,k[0],ba*.92),G=por(Tc0,mate(0,0,0,mez(-gto*.4-l*.06,l*.1,ba),mez(-inc*.8,-1.15,ba)+r2*4));G.set(pt,12);const dir=(x,y,z)=>[0,1,2].map(i=>G[i]*x+G[4+i]*y+G[8+i]*z),ge2=l>0&&gg&&gg[3]&&ge>.02;if(ge2)izq(k);else{brazo(l,pt,uni(mez3([l,-.9,-.3],k[1],ba)),{eje:dir(0,1,-.2),yh:dir(0,-.1,1),mano:o.puno});pon(o.arma,G,3)}}return L}
    if(en==='orbe'){const ab=gk==='manos'?ge:0,c=loc(sin(t*.9)*.02,H.hy-.03+sin(t*2.1)*.014+ab*.07+fe*.2,.23-min(.12,re||0)*.8+gol*.1);pon(o.arma,mate(c[0],c[1],c[2],t*1.1,t*.7,0,.8+.06*sin(t*3)+(re||0)*3),3);for(const l of[-1,1]){const k=suelto(l),f=.55+.45*qt;brazo(l,mez3(k[0],[c[0]+l*(.088+ab*.03)+(l>0?sin(t*1.4):-sin(t*1.4))*.01,c[1]-.035+sin(t*1.7+l)*.016,c[2]-.045],f),[l,-.8,-.3],{pal:uni([-l,.55,.25]),yh:[-l*.1,.25,.6]})}return L}
    /* Armas de golpe */
    const de=en==='baston'?[[-H.hx-.085,H.hy-.17,.12],[0,1,.05]]:en==='martillo'?[[-H.hx-.075,H.hy-.2,.09],[.08,.72,-.62]]:[[-H.hx-.06,H.hy-.225,.07],[-.1,-.35,.95]],ca=[[-H.hx-.05,H.hy+.16,-.05],[.2,.7,-.72]],go=[[.06,H.hy-.13,.27],[.5,-.22,.95]],sg=[[.15,H.hy-.2,.17],[.95,-.3,.1]],mz=(a,b,k)=>a.map((c,i)=>mez3(c,b[i],suav1(k))),gv=u<0?de:u<.3?mz(de,ca,u/.3):u<.44?mz(ca,go,(u-.3)/.14):u<.6?mz(go,sg,(u-.44)/.16):mz(sg,de,(u-.6)/.4);
    let pt=gv[0].slice(),ej=gv[1];if(u<0){const p=(p0-.07)%1,b=-cos(p*TAU)*v*P.br*at;pt[2]+=b*.05;pt[1]+=res*.003+ru*.05;if(gk==='martillo'){pt=mez3(pt,[-.02,H.hy-.06,.2],ge);ej=mez3(ej,[sin(gt*9)*.7,cos(gt*9)*.7+.4,.2],ge)}if(en==='baston'&&qt>.5){/* El bastón se apoya en el suelo y acompaña la respiración */ej=[0,1,.03]}}
    const w=[0,1,2].map(i=>u<0&&en==='baston'?ej[i]:Tc0[i]*ej[0]+Tc0[4+i]*ej[1]+Tc0[8+i]*ej[2]),mn=brazo(-1,loc(...pt),uni([-1,-.55,-.7]),{eje:w,yh:u<0?null:undefined,mano:o.puno}),vw=uni(w);pon(o.arma,hueso(mn,mn.map((c,i)=>c+vw[i]),u<0?[1,0,.3]:[0,0,1]),3);
    if((en==='martillo'||en==='baston')&&u>0){brazo(1,mn.map((c,i)=>c-vw[i]*(en==='martillo'?.085:-.1)),[1,-.7,-.3],{eje:w,mano:o.puno})}else izq(suelto(1));return L},
  moneda(){const m=Cuerpos._mo;return m&&m.v===Luz.v?m:Cuerpos._mo=(()=>{const F=new Forma();F.cano([0,-.002,0],[0,.002,0],.014,lineal('#ffd76b'),mMe,16);return F.sube()})()},
  /* Brazos y arma en primera persona, con el mismo modelo */
  mano(cam,w,h2,F,j,re,ar){const o=Cuerpos.traje(S.lleva.t,ar),V=j.Vm||(j.Vm={s:{},t:0,a:j.a}),ah=performance.now()/1000,D=lim(ah-V.t,0,.05);V.t=ah;const b=A.calma?0:1,s1=V.s;if(re>(V.re||0)+.02)golpeM(s1,'k',2.2);V.re=re||0;const gi=difAng(V.a,j.a)/max(D,.001);V.a=j.a;
    const k=muelle(s1,'k',0,D,4,.45),lx=muelle(s1,'x',lim(gi*-.004,-.03,.03)*b,D,2.4,.55),vv=muelle(s1,'v',j._an?min(1,j._an.v/4):0,D,2,.9),r2=min(.12,re||0),mx=w/2/F,my=h2/2/F,ci=A.zurdo?-1:1,z=.26,X=ci*min(mx*.44,.3)*z+sin(j.paso*1.5)*.0045*b*vv+lx,Y=-min(my*.66,.6)*z+(abs(sin(j.paso*1.5))*.004*vv+sin(ah*1.6)*.0012)*b,Z=z-r2*.32-k*.01,s=.5,c=cam,p=[0,1,2].map(i=>c.e[i]+c.r[i]*X+c.u[i]*Y+c.f[i]*Z),R=por(new Float32Array([...c.r.map(v=>-v*s),0,...c.u.map(v=>v*s),0,...c.f.map(v=>v*s),0,...p,1]),mate(0,0,0,ci*.1-lx*5,-.03+r2*.9+k*.06,lx*6)),L=[],pon=(m,M,k,M2)=>L.push({m,M:por(R,M),...(M2?{M2:por(R,M2)}:0),id:(242+k*2)/255,fl:0,et:2.2,som:false});
    pon(o.arma,UNO,3);for(const[l,pt,ej,yh,at]of[[-1,[0,-.02,-.002],[0,1,-.25],[ci*.12,-.05,1],[-ci*.07,-.1,-.14]],[1,[.004,.004,.125],[0,0,1],[-ci*.85,.5,.1],[ci*.14,-.13,.02]]]){const m=l*ci,e=uni(ej),q=yh[0]*e[0]+yh[1]*e[1]+yh[2]*e[2],y=uni(yh.map((v,i)=>v-e[i]*q)),x=e.map(v=>v*-m),zz=cruz(x,y),mu=pt.map((v,i)=>v-y[i]*.041-zz[i]*.014),d=uni(at.map((v,i)=>v-mu[i])),co=mu.map((v,i)=>v+d[i]*HU.an*1.1);pon(o.puno,por(new Float32Array([...x,0,...y,0,...zz,0,...mu,1]),mate(0,0,0,0,0,0,-m,1,1)),1);pon(o.ante,por(hueso(co,mu),mate(0,0,0,0,0,0,1.1)),1);pon(o.manga,por(hueso(uni(d.map((v,i)=>v-(i===1?.18:0))).map((v,i)=>co[i]+v*HU.br*1.1),co),mate(0,0,0,0,0,0,1.1)),1)}return L},
  /* Gente que espera ayuda: cuatro personas distintas */
  gente(R,c,t,su,id,ex={}){const k=abs(piso(c.x*7+c.y*13))%4,o='g'+k+su;if(!FIGURAS[o])FIGURAS[o]={c:[mezcla(su,['#f0644b','#5cc4c0','#f3d36b','#8f6bd9'][k],.55),['#e8dcc0','#2b3550','#f6c65b','#dfe9ee'][k],'#5cc4c0'],ropa:'tela',piel:PIEL[k],pelo:['#1c1512','#3b2a24','#15100e','#6b4326'][k],panta:['#38405a','#4a3a34','#2c3a3a','#3b3350'][k],h:{s:[1,.92,1.05,.96][k],hx:[.104,.092,.114,.098][k],cb:1.14},b:[[1,1,1,1,0],[.9,.92,.88,1.05,0],[1.1,1.08,1.15,1.05,.8],[.95,.95,.9,1,0]][k],g:[1,1],cab:'g'+k,mano:''};const an=c.si?Cuerpos.an(c,c.x,c.y,t):c._gv||(c._gv={f:0,v:0,vx:0,vy:0});return Cuerpos.heroe(R,c,t,0,{fig:o,an,a:c.si?c.a:0,g:c.si?1.22:1,pose:c.si?0:2,fes:c.ale>0,emo:c.si?'feliz':'triste',de:k*2+1},id,0,ex)}
});
/* Gestos en reposo: duración, cara, a dónde mira y qué hace la mano libre. La cabeza va en C */
const enC=(C,p)=>llevaP(C,p),GESTOS={
  mira:[1.8,null,[.75,.08]],cuello:[1.7,null,[-.2,.12],(t,l,C)=>[enC(C,[.055,.0+sin(t*9)*.008,-.045]),[1,.1,-.4],'palma',[-1,0,.3]]],estira:[1.9,'calma',[0,.3]],
  saluda:[2.2,'feliz',[0,.05],(t,l)=>[l(.24+sin(t*9)*.035,.36,.1),[1,-.6,-.4],'palma',[0,0,1],[0,1,0]]],
  pelo:[2,'calma',[-.35,-.12],(t,l,C)=>[enC(C,[.07,.095+.02*sin(t*3),.02-min(.06,t*.035)]),[1,-.2,.1],'palma',[-1,0,-.2]]],
  mide:[2.6,'firme',[.1,.05],(t,l)=>[l(.05,.235,.27),[1,-.7,0],'palma',[-1,0,0],[0,1,.1]]],
  toca:[1.9,'alerta',[0,.1],(t,l,C)=>[enC(C,[.1+.02*abs(sin(t*9)),.09,.03]),[1,-.3,.1],'puno',[-1,0,0]]],
  ladea:[2,'alerta',[.3,.05]],martillo:[2.1,'feliz',[-.1,-.1]],
  palma:[3,'feliz',[.3,-.32],(t,l)=>[l(.1,.1+.012*sin(t*2),.21),[1,-.8,-.2],'palma',[0,1,0]]],
  cielo:[3,'calma',[-.15,.45]],respira:[3.2,'calma',[0,.18]],
  solapa:[2,'firme',[0,-.12],(t,l)=>[l(.05,.17-.03*suav1(t-.6),.1),[1,-.6,.1],'puno',[0,0,-1]]],
  firme:[2.2,'firme',[.5,.05],(t,l)=>[l(.04,.03,-.12),[1,-.3,-.6],'puno',[0,0,-1]]],
  sombrero:[2,'picaro',[0,-.08],(t,l,C)=>[enC(C,[.085,.155+.012*sin(min(PI,t*2.4)),.075]),[1,-.5,.1],'puno',[-1,0,-.3]]],
  moneda:[3.1,'picaro',[.25,.1],(t,l)=>[l(.12,.17+.02*sin(t*8.2),.2),[1,-.8,-.2],'puno',[0,1,0]]],
  encoge:[1.6,'picaro',[.2,.05],(t,l)=>[l(.21,.1,.14),[.6,-1,-.3],'palma',[0,1,.2]]],
  manos:[3,'calma',[0,-.28]]};
