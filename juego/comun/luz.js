/* Luz: motor gráfico propio en WebGL2, sin librerías. Aquí vive lo que comparten las escenas: contexto, texturas de material hechas con ruido, resplandor, desenfoque de movimiento, tinta, etalonaje y tonos ACES.
   Si el equipo no puede, `Luz.lista()` da falso y el juego usa su dibujo clásico. */
const GLRUIDO=`#version 300 es
precision highp float;precision highp int;precision highp sampler2DArray;precision highp sampler2DShadow;
#define PI 3.14159265
float h1(float n){return fract(sin(n*91.345)*47453.545);}
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float h3(vec3 p){p=fract(p*.3183+vec3(.11,.17,.13));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
float vn3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+1.),f.x),f.y),f.z);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+17.;a*=.5;}return s;}
float fbm3(vec3 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vn3(p);p=p*2.03+17.;a*=.5;}return s;}
`;
const VSP=GLRUIDO+`out vec2 uv;void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);uv=p*.5+.5;gl_Position=vec4(p,1.,1.);}`;
/* Seis materiales sin costura: papel, roca, metal, hielo, tierra y tejido vivo. Salen normal (xy), rugosidad y oclusión. */
const FSMAT=GLRUIDO+`in vec2 uv;out vec4 o;uniform float uL;
float tn(vec2 p,float k){p*=k;vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
#define Q(a,b) h2(mod(i+vec2(a,b),k)+uL*7.3)
return mix(mix(Q(0,0),Q(1,0),f.x),mix(Q(0,1),Q(1,1),f.x),f.y);}
float tf(vec2 p,float k){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*tn(p,k);k*=2.;a*=.5;}return s;}
vec2 tv(vec2 p,float k){p*=k;vec2 i=floor(p),f=fract(p);float a=9.,b=9.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=vec2(x,y),c=mod(i+g,k);float d=length(g+vec2(h2(c+3.1),h2(c+8.7))-f);if(d<a){b=a;a=d;}else b=min(b,d);}return vec2(a,b);}
float H(vec2 p){int l=int(uL);if(l==0)return tf(p,24.)*.35+tn(p*vec2(1.,1.),96.)*.12;
if(l==1){float r=1.-abs(tf(p,6.)*2.-1.);return r*.75+tf(p,20.)*.35;}
if(l==2){vec2 g=p*4.;vec2 c=floor(g),f=fract(g);float s=step(.5,h2(c+5.))*.5;if(s>0.&&f.x>.5)f.x-=.5;f.x/=(s>0.?.5:1.);vec2 e=min(f,1.-f);float j=smoothstep(.02,.05,min(e.x*(s>0.?.5:1.),e.y));vec2 r=abs(e-vec2(.12,.1));float t=1.-smoothstep(.02,.035,length(r));return j*.8+t*.16+tn(p,64.)*.03;}
if(l==3){vec2 v=tv(p,5.);return smoothstep(0.,.12,v.y-v.x)*.5+tf(p,8.)*.4;}
if(l==4){vec2 v=tv(p,14.);return tf(p,8.)*.6+(1.-smoothstep(.1,.45,v.x))*.35*step(.4,tn(p,14.));}
vec2 v=tv(p,9.);return (1.-v.x)*.7+tf(p,16.)*.25;}
void main(){float e=1./256.,a=H(uv),b=H(uv+vec2(e,0)),c=H(uv+vec2(0,e));vec2 n=clamp(vec2(a-b,a-c)*(uL==0.?3.:6.),-1.,1.);
float m=(H(uv+vec2(.02,0))+H(uv-vec2(.02,0))+H(uv+vec2(0,.02))+H(uv-vec2(0,.02)))*.25;float R[6]=float[6](.88,.78,.34,.14,.86,.5);int l=int(uL);
o=vec4(n*.5+.5,clamp(R[l]+(tf(uv,10.)-.5)*(l==2?.4:.25),.05,1.),clamp(1.-(m-a)*3.,.25,1.));}`;
const FSBAJA=GLRUIDO+`in vec2 uv;out vec4 o;uniform sampler2D uT;uniform vec2 uP;uniform float uU;void main(){vec3 s=texture(uT,uv).rgb*4.;s+=texture(uT,uv+uP*vec2(-1,-1)).rgb+texture(uT,uv+uP*vec2(1,-1)).rgb+texture(uT,uv+uP*vec2(-1,1)).rgb+texture(uT,uv+uP).rgb;s/=8.;if(uU>0.){float l=max(s.r,max(s.g,s.b));s*=max(0.,l-uU)/max(l,.001);s=min(s,vec3(12.));}o=vec4(s,1);}`;
const FSSUBE=GLRUIDO+`in vec2 uv;out vec4 o;uniform sampler2D uT;uniform vec2 uP;void main(){vec3 s=vec3(0);for(int y=-1;y<2;y++)for(int x=-1;x<2;x++)s+=texture(uT,uv+uP*vec2(x,y)).rgb*float((2-abs(x))*(2-abs(y)));o=vec4(s/16.,1);}`;
/* Revelado: junta oclusión, niebla y resplandor; traza la tinta, desenfoca el movimiento, pasa a tonos ACES y etalona con la paleta del mundo */
const FSREV=GLRUIDO+`in vec2 uv;out vec4 o;uniform sampler2D uT,uN,uD,uAo,uV,uB;uniform vec2 uPx,uMb;uniform vec4 uPr;uniform vec3 uE,uR,uU,uF,uE0,uR0,uU0,uF0,uG0,uG1,uTi;uniform float uTm,uTinta,uBr,uGr,uEx,uSa,uCo,uHay,uVn,uLe;
float lin(vec2 u){float a=(uPr.w+uPr.z)/(uPr.w-uPr.z),b=-2.*uPr.w*uPr.z/(uPr.w-uPr.z);return b/(texture(uD,u).r*2.-1.-a);}
vec3 aces(vec3 c){const mat3 A=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);c=A*c;c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.432951)+.238081);return clamp(B*c,0.,1.);}
void main(){vec3 c;float d=1e3;if(uHay>0.){d=lin(uv);vec4 n=texture(uN,uv);vec2 ve=vec2(0);
 if(uMb.x>0.&&n.a<.9){vec2 q=uv*2.-1.;vec3 w=uE+(uR*q.x/uPr.x+uU*q.y/uPr.y+uF)*min(d,uPr.w*.9)-uE0;float z=dot(w,uF0);if(z>.05){vec2 p=vec2(dot(w,uR0)*uPr.x,dot(w,uU0)*uPr.y)/z;ve=(q-p)*.5*uMb.x;float l=length(ve);ve*=min(l,.045)/max(l,1e-5);}}
 float j=h2(gl_FragCoord.xy+fract(uTm)*61.)-.5;c=texture(uT,uv).rgb;if(dot(ve,ve)>1e-6){float s=1.;for(int i=0;i<6;i++){vec2 u=uv+ve*((float(i)+.5+j)/6.-.5);c+=min(texture(uT,u).rgb,vec3(8.));s+=1.;}c/=s;}
 float ao=0.;for(int i=0;i<4;i++)ao+=texture(uAo,uv+uPx*vec2(i%2==0?-1.2:1.2,i<2?-1.2:1.2)).r;ao*=.25;float lu=dot(c,vec3(.3,.6,.1));c*=mix(ao,1.,smoothstep(1.,3.,lu));
 if(uTinta>0.){vec2 p=uPx*max(.7,uTinta);float a=lin(uv+vec2(p.x,0)),b=lin(uv-vec2(p.x,0)),e=lin(uv+vec2(0,p.y)),f=lin(uv-vec2(0,p.y));float m=max(abs(a+b-2.*d),abs(e+f-2.*d))/max(min(d,min(min(a,b),min(e,f))),.05);vec4 n1=texture(uN,uv+p),n2=texture(uN,uv-p);
  float k=smoothstep(.05,.16,m)+step(.004,abs(n1.a-n2.a))*step(d,uPr.w*.6);if(n.a<.5)k+=smoothstep(.55,1.1,distance(n1.rgb,n2.rgb))*.8;c=mix(c,uTi,clamp(k,0.,1.)*.88*min(uTinta,1.)*(1.-smoothstep(uPr.w*.25,uPr.w*.75,min(d,min(a,b)))));}
 vec4 v=vec4(0);for(int i=0;i<4;i++)v+=texture(uV,uv+uPx*vec2(i%2==0?-1.7:1.7,i<2?-1.7:1.7));v*=.25;c=c*v.a+v.rgb;}else c=texture(uT,uv).rgb;
 c+=texture(uB,uv).rgb*uBr;c=aces(c*uEx);c=pow(c,vec3(1./2.2));
 float l=dot(c,vec3(.299,.587,.114));c=mix(vec3(l),c,uSa);c=(c-.5)*uCo+.5;c+=uG0*(1.-l)*(1.-l)*.16;c*=mix(vec3(1),uG1*1.25+.05,.16*l);
 vec2 q=uv-.5;c*=1.-dot(q,q)*uVn;c=c*(1.-uLe)+uLe*(uG0*.7+uG1*.3+.12);c+=(h2(floor(gl_FragCoord.xy)+fract(uTm*7.)*91.)-.5)*uGr+(vn(gl_FragCoord.xy*vec2(.33,.21))-.5)*uGr*.9;c=clamp(c,0.,1.);o=vec4(c,dot(c,vec3(.299,.587,.114)));}`;
const FSFX=GLRUIDO+`in vec2 uv;out vec4 o;uniform sampler2D uT;uniform vec2 uP;void main(){vec4 m=texture(uT,uv);float a=texture(uT,uv+uP*vec2(-1,-1)).a,b=texture(uT,uv+uP*vec2(1,-1)).a,c=texture(uT,uv+uP*vec2(-1,1)).a,d=texture(uT,uv+uP).a,lo=min(m.a,min(min(a,b),min(c,d))),hi=max(m.a,max(max(a,b),max(c,d)));if(hi-lo<max(.04,hi*.1)){o=vec4(m.rgb,1);return;}vec2 v=vec2(-((c+d)-(a+b)),(c+a)-(d+b));float r=max((a+b+c+d)*.03,.008);v=clamp(v/(min(abs(v.x),abs(v.y))+r),-6.,6.)*uP;vec3 A=.5*(texture(uT,uv+v*(-1./6.)).rgb+texture(uT,uv+v*(1./6.)).rgb),B=A*.5+.25*(texture(uT,uv-v*.5).rgb+texture(uT,uv+v*.5).rgb);float l=dot(B,vec3(.299,.587,.114));o=vec4(l<lo||l>hi?A:B,1);}`;
const Luz={gl:null,c:null,v:0,ok:null,nivel:0,_mal:0,_len:0,pr:{},
  /* 3 todo · 2 celular bueno · 1 celular modesto · 0 dibujo clásico */
  lista(){if(A.calidad==='baja')return false;if(Luz.ok===null)Luz.abre();if(!Luz.ok)return false;if(A.calidad==='alta'){Luz.nivel=3;return true}
    /* El reloj descarta los cuadros larguísimos; aquí se cuentan, para que un equipo muy lento no se quede trabado */
    const ah=performance.now(),du=ah-(Luz._u||ah);Luz._u=ah;if(du>65&&du<1500){if((Luz._len+=du>250?4:1)>14){Luz._len=0;Luz.nivel--;Reloj._ms=18;Bodega.guarda(JUEGO.id+'.luz',Luz.nivel);if(Luz.nivel<1)return false}}else if(du>5)Luz._len=max(0,Luz._len-.25);
    if(Reloj.fino<=.53&&Reloj._ms>27){if(++Luz._mal>90){Luz._mal=0;Luz.nivel--;Reloj.fino=.85;Reloj._ms=18;Bodega.guarda(JUEGO.id+'.luz',Luz.nivel)}}else Luz._mal=max(0,Luz._mal-1);return Luz.nivel>0},
  abre(){Luz.ok=false;try{const c=Luz.c=document.createElement('canvas'),gl=Luz.gl=c.getContext('webgl2',{alpha:false,antialias:false,depth:false,powerPreference:'high-performance'});if(!gl)return;if(!gl.getExtension('EXT_color_buffer_float')&&!gl.getExtension('EXT_color_buffer_half_float'))return;
      const q=gl.getExtension('WEBGL_debug_renderer_info'),n=q?gl.getParameter(q.UNMASKED_RENDERER_WEBGL):'';Luz.nombre=n;const g=Bodega.lee(JUEGO.id+'.luz');Luz.nivel=/swiftshader|llvmpipe|software|basic render/i.test(n)?0:g??(Control.tactil?2:3);
      c.addEventListener('webglcontextlost',e=>{e.preventDefault();Luz.ok=false});c.addEventListener('webglcontextrestored',()=>{gl.getExtension('EXT_color_buffer_float');gl.getExtension('EXT_color_buffer_half_float');Luz.vacio=gl.createVertexArray();Luz.v++;Luz.pr={};Luz.fb=null;Luz.mat=null;Luz.ok=true});Luz.v++;Luz.vacio=gl.createVertexArray();Luz.ok=true}catch(e){Luz.ok=false}},
  prog(n,vs,fs){const g=Luz.pr[n];if(g)return g;const gl=Luz.gl,p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);gl.attachShader(p,o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)&&!gl.isContextLost()){Luz.ok=false;throw Error('sombreador '+n+': '+gl.getShaderInfoLog(o))}}
    gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS)&&!gl.isContextLost()){Luz.ok=false;throw Error('enlace '+n+': '+gl.getProgramInfoLog(p))}const u={};for(let i=0,k=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<k;i++){const a=gl.getActiveUniform(p,i),b=a.name.replace('[0]','');u[b]={l:gl.getUniformLocation(p,a.name),t:a.type}}return Luz.pr[n]={p,u}},
  /* Usa un programa y le pasa valores por nombre; las texturas toman unidad en orden */
  usa(P,v){const gl=Luz.gl;gl.useProgram(P.p);P.n=0;Luz.da(P,v)},
  da(P,v){const gl=Luz.gl;for(const k in v){const u=P.u[k],x=v[k];if(!u)continue;switch(u.t){case gl.FLOAT:x.length?gl.uniform1fv(u.l,x):gl.uniform1f(u.l,x);break;case gl.FLOAT_VEC2:gl.uniform2fv(u.l,x);break;case gl.FLOAT_VEC3:gl.uniform3fv(u.l,x);break;case gl.FLOAT_VEC4:gl.uniform4fv(u.l,x);break;case gl.FLOAT_MAT4:gl.uniformMatrix4fv(u.l,false,x);break;default:gl.activeTexture(gl.TEXTURE0+P.n);gl.bindTexture(u.t===gl.SAMPLER_2D_ARRAY?gl.TEXTURE_2D_ARRAY:gl.TEXTURE_2D,x);gl.uniform1i(u.l,P.n++)}}},
  tex(w,h2,f,fil,env){const gl=Luz.gl,t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texStorage2D(gl.TEXTURE_2D,f.m||1,f.f,w,h2);Luz.filtro(gl.TEXTURE_2D,fil||gl.LINEAR,fil||gl.LINEAR,env||gl.CLAMP_TO_EDGE);return t},
  filtro(t,a,b,e){const gl=Luz.gl;gl.texParameteri(t,gl.TEXTURE_MIN_FILTER,a);gl.texParameteri(t,gl.TEXTURE_MAG_FILTER,b);gl.texParameteri(t,gl.TEXTURE_WRAP_S,e);gl.texParameteri(t,gl.TEXTURE_WRAP_T,e)},
  marco(col,z){const gl=Luz.gl,f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);col.forEach((t,i)=>gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0+i,gl.TEXTURE_2D,t,0));if(z)gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,z,0);gl.drawBuffers(col.length?col.map((_,i)=>gl.COLOR_ATTACHMENT0+i):[gl.NONE]);if(!col.length)gl.readBuffer(gl.NONE);return f},
  a(f,w,h2){const gl=Luz.gl;gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.viewport(0,0,w,h2)},
  tri(){const gl=Luz.gl;gl.bindVertexArray(Luz.vacio);gl.drawArrays(gl.TRIANGLES,0,3)},
  /* Lienzos de trabajo a la medida de la vista */
  medida(w,h2){const gl=Luz.gl;let F=Luz.fb;if(F&&F.w===w&&F.h===h2&&F.n===Luz.nivel)return F;if(F){F.tx.forEach(t=>gl.deleteTexture(t));F.fs.forEach(f=>gl.deleteFramebuffer(f))}Luz.c.width=w;Luz.c.height=h2;F=Luz.fb={w,h:h2,n:Luz.nivel,tx:[],fs:[]};const T=(...a)=>{const t=Luz.tex(...a);F.tx.push(t);return t},M=(...a)=>{const f=Luz.marco(...a);F.fs.push(f);return f},H={f:gl.RGBA16F},B={f:gl.RGBA8};
    F.col=T(w,h2,H);F.nor=T(w,h2,B,gl.NEAREST);F.z=T(w,h2,{f:gl.DEPTH_COMPONENT24},gl.NEAREST);F.esc=M([F.col,F.nor],F.z);F.sob=M([F.col],F.z);const m=F.mw=max(1,w>>1),k=F.mh=max(1,h2>>1);F.ao=T(m,k,B);F.fao=M([F.ao]);const q=Luz.nivel>2?1:2;F.vw=max(1,m/q|0);F.vh=max(1,k/q|0);F.vol=T(F.vw,F.vh,H);F.fvo=M([F.vol]);
    F.ref=T(m,k,H);F.rz=T(m,k,{f:gl.DEPTH_COMPONENT24},gl.NEAREST);F.fre=M([F.ref],F.rz);F.br=[];let a=w,b=h2;for(let i=0;i<5;i++){a=max(1,a>>1);b=max(1,b>>1);const t=T(a,b,H);F.br.push({t,f:M([t]),w:a,h:b})}F.ldr=T(w,h2,B);F.fld=M([F.ldr]);return F},
  materiales(){if(Luz.mat)return Luz.mat;const gl=Luz.gl,t=gl.createTexture(),p=Luz.prog('mat',VSP,FSMAT),f=gl.createFramebuffer();gl.bindTexture(gl.TEXTURE_2D_ARRAY,t);gl.texStorage3D(gl.TEXTURE_2D_ARRAY,9,gl.RGBA8,256,256,6);gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND);for(let i=0;i<6;i++){gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTextureLayer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,t,0,i);gl.viewport(0,0,256,256);Luz.usa(p,{uL:i});Luz.tri()}gl.deleteFramebuffer(f);gl.bindTexture(gl.TEXTURE_2D_ARRAY,t);gl.generateMipmap(gl.TEXTURE_2D_ARRAY);Luz.filtro(gl.TEXTURE_2D_ARRAY,gl.LINEAR_MIPMAP_LINEAR,gl.LINEAR,gl.REPEAT);return Luz.mat=t},
  resplandor(F,umbral){const b=Luz.prog('baja',VSP,FSBAJA),s=Luz.prog('sube',VSP,FSSUBE),gl=Luz.gl;gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND);let t=F.col,w=F.w,h2=F.h;F.br.forEach((q,i)=>{Luz.a(q.f,q.w,q.h);Luz.usa(b,{uT:t,uP:[1/w,1/h2],uU:i?0:umbral});Luz.tri();t=q.t;w=q.w;h2=q.h});gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);for(let i=F.br.length-1;i>0;i--){const q=F.br[i-1],r=F.br[i];Luz.a(q.f,q.w,q.h);Luz.usa(s,{uT:r.t,uP:[1/r.w,1/r.h]});Luz.tri()}gl.disable(gl.BLEND)},
  revela(F,o){const gl=Luz.gl;Luz.resplandor(F,o.umbral??1.1);Luz.a(F.fld,F.w,F.h);const P=Luz.prog('rev',VSP,FSREV);Luz.usa(P,{uT:F.col,uN:F.nor,uD:F.z,uAo:F.ao,uV:F.vol,uB:F.br[0].t,uPx:[1/F.w,1/F.h],uMb:[0,0],uTinta:0,uBr:.16,uGr:.03,uEx:1,uSa:1.12,uCo:1.05,uHay:1,uVn:.62,uLe:0,...o.v});Luz.tri();Luz.a(null,F.w,F.h);Luz.usa(Luz.prog('fx',VSP,FSFX),{uT:F.ldr,uP:[1/F.w,1/F.h]});Luz.tri()}};
/* Color en luz lineal */
const _lin={};const lineal=c=>_lin[c]||(_lin[c]=hex(c).map(v=>(v/255)**2.2));
