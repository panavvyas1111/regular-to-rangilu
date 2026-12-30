/* The fire behind "Choose a topic". Made for CA Panav Vyas. (c) 2026. */
(()=>{'use strict';
const cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},{sin,cos,PI,random:rnd,hypot,min,max,floor}=Math;
/* one outline r(angle)=R*shape(angle,t), shared by the cut-out and by the shader, so edge and flame always agree */
const LOBES=[[2,.075,.4,.23],[3,.06,2.1,-.31],[5,.045,4.4,.47],[7,.022,1.3,-.6],[11,.012,5.2,.8]],UP=.12;
const shape=(th,t)=>{let s=1;for(const[k,a,p,v]of LOBES)s+=a*sin(k*th+p+v*t);return s*(1-UP*sin(th))};
const hole=(cx,cy,R,t,W,H,n=150)=>{let p='';for(let i=0;i<=n;i++){const th=-PI+(i%n)/n*PI*2,r=R*shape(th,t);p+=`,${(cx+r*cos(th)).toFixed(1)}px ${(cy+r*sin(th)).toFixed(1)}px`}return`polygon(evenodd,0 0,${W}px 0,${W}px ${H}px,0 ${H}px,0 0${p},0 0)`};
const f=x=>Number.isInteger(x)?x.toFixed(1):String(+x.toFixed(4));
const FRAG=`#version 300 es
precision highp float;uniform vec2 uRes,uC;uniform float uDpr,uT,uR,uS,uFlame,uGlow,uFlash,uHeat;uniform vec4 uB;out vec4 o;
const vec3 HOT=vec3(1.,.965,.86),GOLD=vec3(.96,.74,.31),ROSE=vec3(.84,.27,.60),VIO=vec3(.42,.13,.74),DEEP=vec3(.13,.07,.42),CHAR=vec3(.035,.02,.09),SCORCH=vec3(.16,.05,.22);
float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x),u.y);}
float fbm(vec2 p){return (vn(p)*.5+vn(p*2.03+vec2(17.1,9.4))*.25+vn(p*4.1+vec2(3.7,28.))*.125)/.875;}
float shp(float th,float t,out float dF){float s=1.,ds=0.,g;${LOBES.map(([k,a,p,v])=>`g=${f(k)}*th+${f(p)}+${f(v)}*t;s+=${f(a)}*sin(g);ds+=${f(a*k)}*cos(g);`).join('')}float b=1.-${f(UP)}*sin(th);dF=ds*b-s*${f(UP)}*cos(th);return s*b;}
void over(inout vec4 r,vec3 c,float a){a=clamp(a,0.,1.);r=vec4(c*a,a)+r*(1.-a);}
void main(){vec2 p=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y)/uDpr;float s=uS,t=uT;vec4 r=vec4(0.);
if(uHeat>.001){vec2 h=uB.zw*.5,q=abs(p-(uB.xy+h))-h+h.y;float d=length(max(q,0.))+min(max(q.x,q.y),0.)-h.y;float z=exp(-max(d,0.)/(64.*s))*smoothstep(0.,5.,d)*(.7+.3*vn(p/(22.*s)+vec2(0.,t*1.9)));r.rgb+=(mix(ROSE,GOLD,exp(-max(d,0.)/(20.*s)))*z*uHeat*.85);}
if(uR>0.){vec2 dv=p-uC;float d=max(length(dv),.001),th=atan(dv.y,dv.x),dF,R=uR*shp(th,t,dF),sl=uR*dF/max(d,uR*.45),sd=(d-R)/sqrt(1.+sl*sl);
if(sd<420.*s&&sd>-420.*s){float n1=vn(p/(11.*s)+vec2(0.,t*.06)),n2=vn(p/(3.6*s)-vec2(t*.1,0.)),x=sd+((n1-.5)*1.5+(n2-.5)*.5)*6.*s,xo=max(x,0.),lw=7.*s,out_=smoothstep(-1.5,1.5,x),rim=smoothstep(-lw-1.,-lw+1.,x),ins=1.-rim,xi=max(-x-lw,0.),down=smoothstep(-.3,.75,dv.y/d),fh=(70.+min(uR*.08,190.))*s;
/* inside: warm light and tongues of flame over the page being revealed */
if(x<0.){over(r,VIO,exp(-xi/(95.*s))*.30*uGlow*ins);over(r,ROSE,exp(-xi/(40.*s))*.42*uGlow*ins);over(r,GOLD,exp(-xi/(15.*s))*.8*uGlow*ins);
if(-x<fh*1.3&&uFlame>.001){vec2 q=vec2(p.x/(30.*s),p.y/(50.*s)+t*2.1);float fl=fbm(q+vec2(vn(q*.45+t*.4)*1.6,0.)),g=smoothstep(0.,.28,fl*mix(.32,1.28,down)+x/fh);vec3 c=mix(DEEP,VIO,smoothstep(0.,.3,g));c=mix(c,ROSE,smoothstep(.22,.55,g));c=mix(c,GOLD,smoothstep(.5,.85,g));c=mix(c,HOT,smoothstep(.88,1.,g)*down);over(r,c,smoothstep(0.,.45,g)*.94*uFlame*(1.-out_));}}
/* outside: heat ahead of the front, scorch, charred rim with live cracks */
r.rgb+=(ROSE*exp(-xo/(120.*s))*.30+GOLD*exp(-xo/(34.*s))*.30)*out_*uGlow;
float big=vn(p/(55.*s)+3.1),c0=16.*s*(.65+.7*n1),sw=58.*s*(.35+big),sc=1.-smoothstep(c0,c0+sw,x);over(r,mix(CHAR,SCORCH,smoothstep(c0,c0+sw,x)),sc*out_*.86);
float ch=(1.-smoothstep(c0-1.5,c0+1.5,x))*rim;over(r,CHAR,ch);float ck=smoothstep(.56,.78,vn(p/(4.5*s)+vec2(t*.2,-t*.12)));r.rgb+=mix(ROSE,GOLD,ck)*ck*ch*(1.-smoothstep(0.,c0,x))*1.25;
float lip=rim*(1.-smoothstep(.5,3.5*s,x));over(r,mix(GOLD,HOT,smoothstep(-lw,-lw*.25,x)),lip);r.rgb+=GOLD*exp(-abs(x)/(10.*s))*.4*uGlow*out_;}}
if(uFlash>.002){vec2 q=(p-uC)/(170.*s);float g=exp(-dot(q,q));over(r,HOT,g*uFlash*.8);r.rgb+=GOLD*g*uFlash*.5;}
o=vec4(min(r.rgb,vec3(1.)),clamp(r.a,0.,1.));}`;
const PV=`#version 300 es
in vec2 aP;in float aS,aR,aF,aK,aL,aD;uniform vec2 uRes;uniform float uDpr;out float vR,vF,vK,vL,vD;void main(){vec2 c=aP*uDpr/uRes*2.-1.;gl_Position=vec4(c.x,-c.y,0,1);gl_PointSize=aS*uDpr;vR=aR;vF=aF;vK=aK;vL=aL;vD=aD;}`;
const PF=`#version 300 es
precision highp float;in float vR,vF,vK,vL,vD;out vec4 o;const vec3 HOT=vec3(1.,.965,.86),GOLD=vec3(.96,.74,.31),ROSE=vec3(.84,.27,.60),VIO=vec3(.42,.13,.74);
void main(){vec2 q=gl_PointCoord*2.-1.;float fade=smoothstep(0.,.08,vL)*(1.-smoothstep(.65,1.,vL));
if(vK>2.5){float m=1.-smoothstep(.72,.86,length(q));o=vec4(mix(VIO,GOLD,step(.55,vD))*m,m)*fade;return;}
if(vK>1.5){float d=dot(q,q);float g=exp(-d*6.),c=exp(-d*34.);o=vec4(mix(ROSE,GOLD,step(.35,vD))*g+HOT*c,g*.55)*fade*(1.-vL*.4);return;}
float a0=cos(vR),b0=sin(vR);q=mat2(a0,-b0,b0,a0)*q;float fl=abs(cos(vF));q.x/=max(.2,fl);float a=atan(q.y,q.x),l=length(q),e=.66+.13*sin(3.*a+vD*6.28)+.08*sin(5.*a+vD*17.)+.05*sin(8.*a+vD*31.),m=1.-smoothstep(e-.1,e,l);if(m<.01)discard;float rim=smoothstep(e-.42,e-.04,l),sh=.55+.45*sin(q.x*5.+vD*20.)*cos(q.y*4.-vD*9.);vec3 c=vK<.5?vec3(.06,.03,.13)*(.7+.5*sh)+mix(ROSE,GOLD,step(.4,vD))*rim*(1.-vL)*1.4:mix(vec3(.52,.32,.10),vec3(1.,.86,.52),sh*fl)+HOT*pow(sh,6.)*.35;o=vec4(c*m*fade,m*fade);}`;
let cv,gl,F,P,fv,pv,pb,bad=false;const N=900,ST=8,pd=new Float32Array(N*ST),ve=new Float32Array(N*2),pm=new Float32Array(N*6);let n=0,carry=0;
const prog=(v,fr,at)=>{const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);return x},p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,v));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,fr));at.forEach((a,i)=>gl.bindAttribLocation(p,i,a));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error((gl.getProgramInfoLog(p)||'')+gl.getAttachedShaders(p).map(s=>gl.getShaderInfoLog(s)).join());const u={};return{p,u:(k,...a)=>{u[k]??=gl.getUniformLocation(p,k);gl['uniform'+a.length+'f'](u[k],...a)}}};
const warm=()=>{if(gl||bad)return!bad;try{cv=document.createElement('canvas');gl=cv.getContext('webgl2',{antialias:false,alpha:true,premultipliedAlpha:true,depth:false});if(!gl)throw Error('no webgl2');F=prog(`#version 300 es
in vec2 a;void main(){gl_Position=vec4(a,0,1);}`,FRAG,['a']);P=prog(PV,PF,['aP','aS','aR','aF','aK','aL','aD']);fv=gl.createVertexArray();gl.bindVertexArray(fv);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
 pv=gl.createVertexArray();gl.bindVertexArray(pv);pb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,pb);gl.bufferData(gl.ARRAY_BUFFER,pd.byteLength,gl.DYNAMIC_DRAW);[[2,0],[1,8],[1,12],[1,16],[1,20],[1,24],[1,28]].forEach(([z,o],i)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,z,gl.FLOAT,false,ST*4,o)});gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);cv.addEventListener('webglcontextlost',()=>{bad=true});cv.width=cv.height=8;gl.viewport(0,0,8,8);gl.useProgram(F.p);gl.bindVertexArray(fv);gl.drawArrays(gl.TRIANGLES,0,3)}catch(e){bad=true;console.warn('fire',e.message)}return!bad};
const spawn=(x,y,vx,vy,k,s,life)=>{if(n>=N)return;const i=n++,o=i*ST,m=i*6;pd.set([x,y,s,rnd()*6.28,rnd()*6.28,k,0,rnd()],o);ve[i*2]=vx;ve[i*2+1]=vy;pm.set([(rnd()-.5)*6,(rnd()-.5)*9,0,life,k===2?-150:k===1?-40:-75,k===2?.7:1],m)};
const step=(dt,t)=>{for(let i=0;i<n;){const m=i*6,o=i*ST;pm[m+2]+=dt;if(pm[m+2]>=pm[m+3]){const j=--n;if(i!==j){pd.copyWithin(o,j*ST,j*ST+ST);ve.copyWithin(i*2,j*2,j*2+2);pm.copyWithin(m,j*6,j*6+6)}continue}const sd=pd[o+7]*10,k=Math.exp(-pm[m+5]*dt);ve[i*2]=(ve[i*2]+(sin(pd[o+1]*.011+t*1.7+sd)*40+sin(pd[o]*.006-t*1.1+sd*.7)*24)*dt)*k;ve[i*2+1]=(ve[i*2+1]+pm[m+4]*dt)*k;pd[o]+=ve[i*2]*dt;pd[o+1]+=ve[i*2+1]*dt;pd[o+3]+=pm[m]*dt;pd[o+4]+=pm[m+1]*dt;pd[o+6]=pm[m+2]/pm[m+3];i++}};
let on=false;
/* btn catches, sheet() returns a frozen copy of the view, open() shows the new view under it */
const run=({btn,x,y,sheet,open,done,q=1})=>{if(on||!warm())return false;on=true;n=0;carry=0;const W=innerWidth,H=innerHeight,s=cl(min(W,H)/860,.72,1.45),dpr=min(devicePixelRatio||1,1.5,Math.sqrt(2.4e6/(W*H)))*q;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);
 const st=document.createElement('div');st.id='burn';st.setAttribute('aria-hidden','true');cv.style.cssText='position:absolute;inset:0;width:100%;height:100%';st.append(cv);document.body.append(st);
 const CH=.62,BT=2.15,TL=.85;let last=0,t=0,p=0,b=0,tail=0,R=0,flash=0,snap=null,ph=0,R1=0;
 const cover=()=>{let k=0;for(let i=0;i<=20;i++)for(const[a,c]of[[i/20*W,0],[i/20*W,H],[0,i/20*H],[W,i/20*H]]){const dx=a-x,dy=c-y;k=max(k,(hypot(dx,dy)+26*s)/shape(Math.atan2(dy,dx),t))}return k*1.04};
 const end=()=>{st.remove();on=false;for(const k of['--p','--jx','--jy'])btn.style.removeProperty(k);btn.classList.remove('lit')};
 const frame=now=>{const dt=last?min(.2,(now-last)/1000):1/60;last=now;t+=dt;let heat=0,r=null;
  if(ph===0){p=min(1,p+dt/CH);r=btn.getBoundingClientRect();btn.style.setProperty('--p',p.toFixed(3));const j=ss(.5,1,p)*1.8;btn.style.setProperty('--jx',((rnd()-.5)*2*j).toFixed(2)+'px');btn.style.setProperty('--jy',((rnd()-.5)*1.2*j).toFixed(2)+'px');heat=ss(.1,1,p);carry+=130*p*dt;for(;carry>=1;carry--)spawn(r.left+r.width*p-4+rnd()*6,r.top+r.height*(.15+rnd()*.7),(rnd()-.5)*90,-(70+rnd()*170),2,(6+rnd()*7)*s,.4+rnd()*.6);
   if(p>=1){ph=1;flash=1;snap=sheet();st.prepend(snap);snap.style.clipPath=hole(x,y,8*s,t,W,H);open();R1=cover()}}
  else if(ph===1){b+=dt;const k=cl(b/BT);R=10*s+(R1-10*s)*k**1.55;snap.style.clipPath=hole(x,y,R,t,W,H);carry+=(170+min(2*PI*R,3600)*.11)*dt;for(;carry>=1;carry--){const th=rnd()<.5?-PI/2+(rnd()-.5)*2.6:(rnd()*2-1)*PI,rr=R*shape(th,t),nx=cos(th),ny=sin(th),X=x+rr*nx,Y=y+rr*ny;if(X<-30||Y<-30||X>W+30||Y>H+30)continue;const a=rnd(),c=rnd();a<.3?spawn(X,Y,nx*(20+40*c),ny*20-(50+90*c),0,(5+8*rnd())*s,1+rnd()):a<.5?spawn(X,Y,nx*(15+35*c),ny*15-(30+70*c),1,(4+6*rnd())*s,1.1+rnd()):a<.66?spawn(X,Y,nx*(20+50*c),ny*20-(60+90*c),3,(4+6*rnd())*s,.9+rnd()*.8):spawn(X,Y,nx*(50+90*c),ny*(40+60*c)-(120+200*rnd()),2,(6+8*rnd())*s,.5+.8*rnd())}if(k>=1){ph=2;snap.remove();done&&done()}}
  else{tail+=dt;R*=1+dt*.5}
  flash*=Math.exp(-dt*5);step(dt,t);gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
  if(ph<2||tail<TL){const tl=cl(tail/TL);gl.useProgram(F.p);gl.bindVertexArray(fv);F.u('uRes',cv.width,cv.height);F.u('uDpr',dpr);F.u('uT',t);F.u('uC',x,y);F.u('uR',ph?max(R,.01):0);F.u('uS',s);F.u('uFlame',ph===1?ss(0,.35,b):1-tl);F.u('uGlow',1-tl);F.u('uFlash',flash);F.u('uB',r?r.left:0,r?r.top:0,r?r.width:1,r?r.height:1);F.u('uHeat',heat);gl.drawArrays(gl.TRIANGLES,0,3)}
  if(n){gl.useProgram(P.p);gl.bindVertexArray(pv);gl.bindBuffer(gl.ARRAY_BUFFER,pb);gl.bufferSubData(gl.ARRAY_BUFFER,0,pd,0,n*ST);P.u('uRes',cv.width,cv.height);P.u('uDpr',dpr);gl.drawArrays(gl.POINTS,0,n)}
  if(ph<2||tail<TL||n)requestAnimationFrame(frame);else end()};
 btn.classList.add('lit');requestAnimationFrame(frame);return true};
window.BONFIRE={warm,run,get on(){return on}}})();
