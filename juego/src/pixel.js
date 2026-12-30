/* Figuras en píxeles: media figura escrita a mano y reflejada. 5 contorno · 6 cuerpo · 1 principal · 2 detalle · 3 luz */
const FIG={heroe:'...555|..5111|.51133|.51333|.51133|..5111|.52111|521112|521122|.55111|..5115|..515.|..555.',
 e0:'....55|..5566|.56611|566133|566133|.56611|..5566|..5.55|......',e1:'......|5...55|.5.566|..5663|555666|..5663|.5.566|5...55',e2:'...556|...563|.55566|566666|561116|561116|566666|555555',
 e3:'...555|..5663|..5633|..5666|.55566|561666|561633|561666|.55666|..5665|..565.|..555.',e4:'5.....|55..55|.55566|..5633|..5663|.55566|55.565|5...5.',e5:'..5555|.56666|.56336|556666|511111|511111|511331|511111|.51111|.55555|..566.|..555.',
 e6:'...555|.55666|566116|561331|561331|566116|.56666|555656|5.5.55',e7:'....55|...563|...563|...566|..5566|..5666|...566|...566|..55.5|..5..5',
 /* 8 sembrador de minas · 9 cuidador que repara · 10 espejo que salta */
 e8:'..5555|.56666|566336|561336|566666|.51115|511111|515115|.55.55',e9:'....55|..5511|.56111|.56616|566336|566336|.56666|..5616|...566|....55',e10:'5....5|55..56|.55566|.56336|..5633|..5633|.56336|.55566|55..56|5....5',
 gente:'...555|..5111|..5144|..5444|...544|..5222|.52222|.52222|..5222|..5225|..525.|..555.',jefe:'5...55|55.566|.55661|..5613|.56133|5561333|566133|.56613|..5666|.55656|55.5.5|5..5.5'};
const _fig={};
function figura(n,pal){const k=n+Object.values(pal).join();if(_fig[k])return _fig[k];const f=FIG[n].split('|').map(l=>l.slice(0,6)),c=document.createElement('canvas');c.width=16;c.height=16;const x=c.getContext('2d'),oy=16-f.length;
  f.forEach((l,j)=>[...l].forEach((p,i)=>{if(p==='.')return;x.fillStyle=pal[p]||'#111';x.fillRect(2+i,oy+j,1,1);x.fillStyle=pal[p]||'#111';x.fillRect(13-i,oy+j,1,1)}));
  /* Luz desde la izquierda: un brillo suave por píxel */
  const d=x.getImageData(0,0,16,16),q=d.data;for(let j=0;j<16;j++)for(let i=0;i<16;i++){const o=(j*16+i)*4;if(q[o+3]&&i>8){q[o]*=.78;q[o+1]*=.78;q[o+2]*=.84}}x.putImageData(d,0,0);
  const b=document.createElement('canvas');b.width=b.height=16;const y=b.getContext('2d');y.drawImage(c,0,0);y.globalCompositeOperation='source-in';y.fillStyle='#fff';y.fillRect(0,0,16,16);
  return _fig[k]={c,b,p:new Uint32Array(x.getImageData(0,0,16,16).data.buffer),pb:new Uint32Array(y.getImageData(0,0,16,16).data.buffer)}}
function pinturaC(dib){const c=document.createElement('canvas');c.width=c.height=16;const x=c.getContext('2d');dib(x);return{c,b:c,p:new Uint32Array(x.getImageData(0,0,16,16).data.buffer),pb:new Uint32Array(x.getImageData(0,0,16,16).data.buffer)}}
const hex=c=>{c=c.replace('#','');if(c.length===3)c=[...c].map(q=>q+q).join('');return[parseInt(c.slice(0,2),16),parseInt(c.slice(2,4),16),parseInt(c.slice(4,6),16)]};
const mezcla=(a,b,t)=>{a=hex(a);b=hex(b);return'#'+a.map((v,i)=>Math.round(mez(v,b[i],t)).toString(16).padStart(2,'0')).join('')};
const bola=(c,r)=>pinturaC(x=>{x.fillStyle='#1b2340';x.beginPath();x.arc(8,8,r+1,0,TAU);x.fill();x.fillStyle=c;x.beginPath();x.arc(8,8,r,0,TAU);x.fill();x.fillStyle='#fff';x.fillRect(6,5,3,2)});
