/* Sonido: todo se sintetiza. No hay un solo archivo de audio. */
const Son={ctx:null,
  abrir(){if(Son.ctx){if(Son.ctx.state==='suspended')Son.ctx.resume();return}const X=window.AudioContext||window.webkitAudioContext;if(!X)return;const c=Son.ctx=new X();
    Son.gs=c.createGain();Son.gm=c.createGain();const k=c.createDynamicsCompressor();Son.gs.connect(k);Son.gm.connect(k);k.connect(c.destination);
    /* Eco corto: da espacio sin archivos de reverberación. */
    const d=c.createDelay(1),g=c.createGain(),f=c.createBiquadFilter();d.delayTime.value=.31;g.gain.value=.34;f.frequency.value=1900;Son.eco=c.createGain();Son.eco.connect(d);d.connect(f);f.connect(g);g.connect(d);f.connect(Son.gm);
    const n=c.createBuffer(1,c.sampleRate*2,c.sampleRate),b=n.getChannelData(0);for(let i=0;i<b.length;i++)b[i]=Math.random()*2-1;Son.ruidoB=n;Son.volumen();Musica._suena()},
  volumen(){if(!Son.ctx)return;Son.gs.gain.value=A.sonido*.5;Son.gm.gain.value=A.musica*.42},
  nota(f,d=.2,{tipo='triangle',v=.2,a=.005,baja=0,cu=0,mus=false,eco=0,corte=0}={}){const c=Son.ctx;if(!c||c.state!=='running')return;const t=c.currentTime+cu,o=c.createOscillator(),g=c.createGain();o.type=tipo;o.frequency.setValueAtTime(f,t);if(baja)o.frequency.exponentialRampToValueAtTime(max(20,baja),t+d);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0008,t+d);let s=o;if(corte){s=c.createBiquadFilter();s.frequency.value=corte;o.connect(s)}s.connect(g);g.connect(mus?Son.gm:Son.gs);if(eco){const e=c.createGain();e.gain.value=eco;g.connect(e);e.connect(Son.eco)}o.start(t);o.stop(t+d+.05)},
  ruido(d=.2,{v=.2,f=1200,baja=0,tipo='lowpass',q=1,cu=0}={}){const c=Son.ctx;if(!c||c.state!=='running')return;const t=c.currentTime+cu,s=c.createBufferSource(),g=c.createGain(),b=c.createBiquadFilter();s.buffer=Son.ruidoB;b.type=tipo;b.Q.value=q;b.frequency.setValueAtTime(f,t);if(baja)b.frequency.exponentialRampToValueAtTime(baja,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(b);b.connect(g);g.connect(Son.gs);s.start(t,Math.random());s.stop(t+d+.05)},
  toque(){Son.abrir();Son.nota(520,.07,{v:.12,baja:700})},
  tiro(k=0){Son.nota([720,900,300,1400,240,560,980,180,1100,640][k%10],.11,{tipo:k%3?'square':'sawtooth',v:.07,baja:130,corte:2600})},
  golpe(){Son.ruido(.09,{v:.16,f:2400,baja:500})},estalla(g=1){Son.ruido(.5*g,{v:.34,f:900,baja:70});Son.nota(110,.4*g,{v:.22,baja:32})},
  dano(){Son.nota(190,.22,{tipo:'sawtooth',v:.16,baja:70,corte:900});vibra(40)},
  bien(){[0,4,7,12].forEach((n,i)=>Son.nota(440*2**(n/12),.3,{v:.15,cu:i*.075,eco:.4}))},mal(){[0,-3,-7].forEach((n,i)=>Son.nota(300*2**(n/12),.4,{v:.15,cu:i*.14}))},
  coge(){Son.nota(880,.1,{v:.12});Son.nota(1318,.16,{v:.11,cu:.06})}};
/* Música que se compone sola: escala, raíz, pulso y tensión. Nunca repite dos veces la misma vuelta. */
const Musica={o:null,paso:0,t:0,_id:0,
  poner(o){Musica.o=o;Musica._suena()},
  _suena(){if(Musica._id||!Son.ctx)return;Musica.t=Son.ctx.currentTime+.1;const E={menor:[0,2,3,5,7,8,10],dorica:[0,2,3,5,7,9,10],lidia:[0,2,4,6,7,9,11],penta:[0,2,4,7,9],frigia:[0,1,3,5,7,8,10],mayor:[0,2,4,5,7,9,11]};
    Musica._id=setInterval(()=>{const c=Son.ctx,o=Musica.o;if(!o||c.state!=='running'||document.hidden||A.musica<.01){Musica.t=c.currentTime+.1;return}
      while(Musica.t<c.currentTime+.25){const p=Musica.paso++,e=E[o.escala]||E.penta,cu=Musica.t-c.currentTime,f=(g,oc=0)=>o.raiz*2**(oc+piso(g/e.length)+e[(g%e.length+e.length)%e.length]/12),neg=60/o.bpm/2,comp=piso(p/16),gr=[0,5,3,4,0,2,5,1][comp%8];
        if(p%16===0)for(const g of[0,2,4])Son.nota(f(gr+g),neg*17,{tipo:'triangle',v:.055,a:neg*4,cu,mus:true,corte:700+(o.tension||0)*900});
        if(p%8===0||(o.tension>.5&&p%8===5))Son.nota(f(gr,-1),neg*5,{tipo:'sine',v:.17,cu,mus:true});
        if(azar()<(o.densidad??.35)*(p%2?.6:1))Son.nota(f(gr+azar.d([0,2,4,6,7,9]),1),neg*3,{tipo:o.timbre||'triangle',v:.05,cu,mus:true,eco:.55,corte:2600});
        if(o.tension>.3){if(p%4===0)Son.nota(95,.14,{tipo:'sine',v:.24*o.tension,baja:38,cu,mus:true});if(p%8===4)Son.nota(210,.09,{tipo:'square',v:.045*o.tension,baja:90,cu,mus:true,corte:1500})}
        Musica.t+=neg}},90)}};
for(const e of['pointerdown','keydown'])addEventListener(e,()=>Son.abrir(),{passive:true});
document.addEventListener('visibilitychange',()=>{if(Son.ctx)document.hidden?Son.ctx.suspend():Son.ctx.resume()});
