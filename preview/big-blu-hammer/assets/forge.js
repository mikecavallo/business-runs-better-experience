// Hold the treadle: a hot bar is drawn out under the hammer. Renders, shader and sound are our own illustration.
(()=>{const box=document.querySelector('.stage'),cv=document.querySelector('#forge'),bt=document.querySelector('#treadle'),bf=document.querySelector('#fire'),bs=document.querySelector('#sound'),say=document.querySelector('#say'),hint=document.querySelector('#hint');
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const g=cv.getContext('webgl',{alpha:false,antialias:false,premultipliedAlpha:false});if(!g)return;
const VS='attribute vec2 a;varying vec2 q;void main(){q=a*.5+.5;q.y=1.-q.y;gl_Position=vec4(a,0.,1.);}';
const FS=`precision highp float;varying vec2 q;uniform sampler2D A,G,R,Q,S;uniform vec2 fs,fo,sh;uniform float lift,I,t,x0,x1,hm,wm,zc,flash;
const vec3 cp=vec3(-1.05,-3.36,1.02),cr=vec3(.96228,-.27207,0.),cu=vec3(.06826,.24143,.96801),cf=vec3(.26337,.9315,-.25089);
float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float no(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+1.),f.x),f.y);}
float fb(vec2 p){return no(p)*.5+no(p*2.1+7.)*.3+no(p*4.3+3.)*.2;}
vec4 row(float x,float y){float u=clamp((x-x0)/(x1-x0),0.,1.)*511.,i=floor(u);return mix(texture2D(S,vec2((i+.5)/512.,y)),texture2D(S,vec2((min(i+1.,511.)+.5)/512.,y)),u-i);}
vec2 hw(float x){vec4 s=row(x,.25);return vec2(s.r+s.g/255.,s.b+s.a/255.)*vec2(.15,.18);}
float sd(vec3 p){vec2 s=hw(p.x);float r=min(s.x,s.y)*.26;vec2 d=abs(vec2(p.y,p.z-zc))-s.yx+r;float e=length(max(d,0.))+min(max(d.x,d.y),0.)-r;vec2 k=vec2(e,p.x-x1+.014);return length(max(k,0.))+min(max(k.x,k.y),0.)-.014;}
vec3 heat(float T){vec3 c=mix(vec3(.03,.008,.006),vec3(.34,.022,.010),smoothstep(.12,.36,T));c=mix(c,vec3(.80,.115,.014),smoothstep(.32,.54,T));c=mix(c,vec3(1.,.36,.035),smoothstep(.50,.70,T));c=mix(c,vec3(1.,.70,.20),smoothstep(.68,.86,T));return mix(c,vec3(1.,.96,.74),smoothstep(.84,1.04,T));}
vec3 scr(vec3 a,vec3 b){return 1.-(1.-a)*(1.-clamp(b,0.,1.));}
void main(){vec2 u=q*fs+fo+sh;
 float hz=I*smoothstep(.20,.0,abs(u.y-.44))*smoothstep(.0,.2,u.x)*smoothstep(.78,.6,u.x)*step(u.y,.50);
 vec2 w=u+vec2(no(vec2(u.x*46.,u.y*30.+t*2.6))-.5,no(vec2(u.x*38.+9.,u.y*26.+t*2.2))-.5)*.0042*hz;
 vec3 gw=texture2D(G,w).rgb;float G1=clamp(I*1.02+flash*.4,0.,1.25);vec3 c=scr(texture2D(A,w).rgb*(1.-.42*I),pow(gw,vec3(1.18))*G1);
 float by=mix(.602,.503,(u.x-.136)/.610);c*=1.-.45*smoothstep(.07,.0,abs(u.y-by-.055))*smoothstep(.075,.0,abs(u.x-.545))*step(u.y,.70);
 vec3 d=normalize(cf+cr*(2.*u.x-1.)*.3103448+cu*(1.-2.*u.y)*.3103448*.56);
 vec3 lo=(vec3(x0,-wm,zc-hm)-cp)/d,hi=(vec3(x1,wm,zc+hm)-cp)/d,a=min(lo,hi),b=max(lo,hi);float n=max(max(a.x,a.y),a.z),f=min(min(b.x,b.y),b.z);
 if(n<f){float s=n,e=1.,mn=1.,ms=n;vec3 p;for(int i=0;i<34;i++){p=cp+d*s;e=sd(p);if(e<mn){mn=e;ms=s;}if(e<.0005||s>f)break;s+=max(e*.82,.0007);}p=cp+d*ms;float cov=1.-smoothstep(.0006,.0036,mn);
  if(cov>.0){vec3 bg=c;vec4 z=row(p.x,.75);float T=z.r,o=sd(p);const float k=.0045;vec3 N=normalize(vec3(sd(p+vec3(k,0,0))-o,sd(p+vec3(0,k,0))-o,sd(p+vec3(0,0,k))-o));vec2 S2=hw(p.x);
   float cy=p.y/S2.y,cz=(p.z-zc)/S2.x,tx=p.x-x1,up=step(.70,N.z),en=smoothstep(.5,.9,N.x);
   float co=up>.5?cy:cz,core=1.-pow(abs(clamp(co,-1.,1.)),2.6);if(en>.5)core=1.-pow(max(abs(cy),abs(cz)),3.);
   vec2 m=mix(vec2(tx,p.z*1.3+3.),vec2(tx,p.y),up);if(en>.5)m=vec2(p.y*1.2+5.,p.z);
   float ns=fb(m*vec2(26.,60.)+fb(m*vec2(17.,30.))*1.6),th=.985-z.g*.62,fl=smoothstep(th,th+.035,ns),rim=fl*(1.-smoothstep(th+.03,th+.085,ns));fl*=smoothstep(.10,.3,T);
   float edge=smoothstep(.74,.985,max(abs(N.y),abs(N.z)));edge=1.-edge;edge*=1.-en;fl*=1.-edge;rim*=1.-edge;
   float Tm=T*(.90+.115*core)-.030*(fb(m*vec2(9.,16.))-.5)*2.-.085*up*(1.-.55*smoothstep(.0,.08,abs(p.x)))-fl*(.10+.13*rim)+edge*.075*T;
   float ld=max(0.,dot(N,normalize(vec3(-.55,-.55,.75))));vec3 cold=vec3(.10,.10,.112)*(.25+1.05*ld+.5*pow(max(0.,dot(reflect(d,N),normalize(vec3(-.4,-.5,.8)))),14.))*(.72+.55*ns);
   vec3 h=heat(Tm)*(up*-.20+1.0+edge*.16-.10*en-.05*fl);h+=vec3(1.,.55,.2)*edge*.20*smoothstep(.35,.8,T);
   h+=cold*.35*(1.-smoothstep(.4,.7,Tm));c=mix(cold+heat(Tm)*.6,h,smoothstep(.14,.40,Tm));
   float sd2=smoothstep(.052,.040,abs(p.x));c*=1.-.24*sd2*up*smoothstep(.22,.10,lift);c=mix(bg,c,cov);}}
 vec2 r=vec2((u.x*1800.-813.)/273.,(u.y+lift*.7665)*1008./612.);
 float lip=u.x>.4831?mix(.3069,.2908,(u.x-.4831)/.172):mix(.3069,.262,(.4831-u.x)/.043);
 if(u.y>lip&&r.x>0.&&r.x<1.&&r.y>0.&&r.y<1.){vec4 k=texture2D(R,r);vec3 gl=texture2D(Q,r).rgb;c=mix(c,scr(k.rgb*(1.-.35*I),gl*(I*(.92-lift*1.0)+flash*.45)),k.a);}
 vec2 l=(u-vec2(.55,.545))*vec2(1.,.62);c+=vec3(1.,.34,.06)*exp(-dot(l,l)*16.)*.17*I*I+vec3(1.,.62,.25)*exp(-dot(l,l)*130.)*flash*.40;
 gl_FragColor=vec4(c,1.);}`;
const VP='attribute vec4 p;attribute vec4 k;uniform vec2 fs,fo,sh;varying vec4 c;varying vec2 e;void main(){vec2 u=(p.xy-fo-sh)/fs;gl_Position=vec4(u.x*2.-1.,1.-u.y*2.,0.,1.);e=p.zw;c=k;}';
const FP='precision mediump float;varying vec4 c;varying vec2 e;void main(){float a=max(0.,1.-dot(e,e));gl_FragColor=vec4(c.rgb*a*c.a,a*c.a*c.a);}';
const mk=(v,f)=>{const P=g.createProgram();for(const[k,s]of[[g.VERTEX_SHADER,v],[g.FRAGMENT_SHADER,f]]){const o=g.createShader(k);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw g.getShaderInfoLog(o);g.attachShader(P,o)}g.linkProgram(P);const U={};return{P,u:n=>U[n]===undefined?(U[n]=g.getUniformLocation(P,n)):U[n]}};
let M,K;try{M=mk(VS,FS);K=mk(VP,FP)}catch(e){console.warn(e);return}
const tri=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,tri);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const pb=g.createBuffer();
// ---- the bar: slices from the hand (0) to the tip (N-1), volume kept
const N=128,HOT=.44,X0=-1.5,NT=512,tex=new Uint8Array(NT*8),fa=[0,1,2,3].map(()=>new Float32Array(NT)),fb=new Float32Array(NT);let seg,hand,handTo,dir,pass,done,rot,out,mode='idle';
const TH=.128,min=d=>Math.min(TH,.044+.085*d);
const fresh=()=>{seg=[];const D=.9/N;for(let i=0;i<N;i++){const d=(N-i-.5)*D;seg.push({v:TH*TH*D,h:TH,w:TH,T:Math.max(0,Math.min(1,1-(d-HOT*.72)*2.9)),s:.42})}dir=-1;pass=0;done=false;rot=0};
const len=()=>{let s=0;for(const k of seg)s+=k.v/(k.h*k.w);return s};
const heatUp=()=>{let d=0;for(let i=N-1;i>=0;i--){const k=seg[i],l=k.v/(k.h*k.w);k.T=Math.max(k.T,Math.max(0,Math.min(1,1-(d-.42)*2.9)));k.s=.42;d+=l}};
fresh();let L=len(),tipTo=.042,tip=.042;out=0;
const at=x=>{let e=tip-out;for(let i=N-1;i>=0;i--){const k=seg[i],l=k.v/(k.h*k.w);if(x<=e&&x>e-l)return k;e-=l}return null};
const slices=f=>{let e=tip-out;for(let i=N-1;i>=0;i--){const k=seg[i],l=k.v/(k.h*k.w);f(k,e-l/2,l,tip-out-e+l/2);e-=l}};
const soft=T=>{const x=Math.max(0,Math.min(1,(T-.36)/.34));return x*x*(3-2*x)};
let lift=.235,flash=0,shk=0,phase=-1,hold=false,want=0,seen=false,ready=false,vis=true,raf=0,last=0,T0=performance.now(),I=1,Sp=[],moved=0,fire=0,blows=0,q=1,slow=0;
const tell=s=>{if(say.textContent!==s)say.textContent=s};
const AC=window.AudioContext||window.webkitAudioContext;let ac=null,snd=false;
const thump=hot=>{if(!snd||!ac)return;const t=ac.currentTime,o=ac.createGain();o.gain.value=.5;o.connect(ac.destination);const b=ac.createOscillator(),bg=ac.createGain();b.frequency.setValueAtTime(105,t);b.frequency.exponentialRampToValueAtTime(38,t+.16);bg.gain.setValueAtTime(1,t);bg.gain.exponentialRampToValueAtTime(.001,t+.30);b.connect(bg).connect(o);b.start(t);b.stop(t+.32);
 const n=ac.createBufferSource(),B=ac.createBuffer(1,ac.sampleRate*.09,ac.sampleRate),d=B.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,3);n.buffer=B;const nf=ac.createBiquadFilter();nf.type='lowpass';nf.frequency.value=hot?900:2600;const ng=ac.createGain();ng.gain.value=.55;n.connect(nf).connect(ng).connect(o);n.start(t);
 for(const[f,a,s]of hot?[[412,.05,.22],[1130,.025,.12]]:[[618,.14,.7],[1490,.09,.5],[2710,.05,.35]]){const r=ac.createOscillator(),rg=ac.createGain();r.frequency.value=f*(1+Math.random()*.01);rg.gain.setValueAtTime(a,t);rg.gain.exponentialRampToValueAtTime(.0005,t+s);r.connect(rg).connect(o);r.start(t);r.stop(t+s)}
 const h=ac.createBufferSource(),H=ac.createBuffer(1,ac.sampleRate*.16,ac.sampleRate),e=H.getChannelData(0);for(let i=0;i<e.length;i++)e[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/e.length);h.buffer=H;const hf=ac.createBiquadFilter();hf.type='highpass';hf.frequency.value=3200;const hg=ac.createGain();hg.gain.value=.05;h.connect(hf).connect(hg).connect(o);h.start(t+.07)};
bs.onclick=()=>{snd=!snd;if(snd&&!ac&&AC)ac=new AC();if(ac&&snd)ac.resume();bs.setAttribute('aria-pressed',snd);bs.textContent=snd?'Sound is on':'Sound is off'};
const dieH=()=>{let m=.0;slices((k,x)=>{if(Math.abs(x)<.047)m=Math.max(m,k.h)});return m};
const spark=(n,T)=>{const dh=dieH();for(let i=0;i<n;i++){const s=Math.random()<.5?-1:1,big=Math.random()<.16,low=Math.random()<.62,v=(big?.35:.9)+Math.random()*(big?.5:1.5),a=(low?-1:1)*(.10+Math.pow(Math.random(),1.6)*(low?.75:.55));Sp.push({x:.5425+s*(.026+Math.random()*.008),y:low?.600+Math.random()*.004:.558-dh*.77,vx:s*v*Math.cos(a),vy:-v*Math.sin(a)*.95,l:0,m:(big?.75:.24)+Math.random()*(big?.7:.40),b:big,T:T*(.9+Math.random()*.2),z:(big?.0017:.0009)+Math.random()*(big?.0016:.0008)})}if(Sp.length>460)Sp.splice(0,Sp.length-460)};
const over=(x,y)=>{if(x>.5425+(tip-out)*.408+.012)return 1;const h=(at((x-.5425)/.42)||{h:.1}).h,lo=.600-(x-.5425)*.133,hi=lo-h*.77-.034;return y>lo?Math.min(1,(y-lo)/.006):y<hi?Math.min(1,(hi-y)/.006):0};
const strike=()=>{blows++;const m=at(0);let T=m?m.T:0,s=0,c=0,mv=0;const old=len();slices((k,x,l,d)=>{if(Math.abs(x)<.047){const e=soft(k.T),lo=min(d),h=Math.max(lo,k.h*(1-.43*e)),r=h/k.h;if(r<.995)mv++;k.h=Math.max(h,lo);k.w=Math.min(.155,k.w*(1+(1-r)*.13));k.T-=.008+.012*e;k.s=.08;c++;s+=k.T}else if(Math.abs(x)<.10)k.s=Math.max(.12,k.s-.25)});
 tip+=len()-old;T=c?s/c:0;const hot=soft(T);thump(hot>.15);if(!calm){shk=1;flash=.35+.65*hot;spark(Math.round((34+96*hot)*(q<.8?.6:1)),Math.max(.35,T))}
 if(c&&hot<.06){tell('Too cold to move. Back into the fire.');mode='cold'}else if(c)mode='go';
 // move the bar along: work back from the tip, turn it a quarter, work out again
 const reach=Math.min(.535,len()-.40),step=.052;if(dwell>0){dwell--;turn=1;tipTo=dir>0?tip:Math.max(.036,Math.min(tip,.036))}else{tipTo=tip-dir*step;if(tipTo>reach||tipTo<.036){dir=-dir;tipTo=Math.max(.036,Math.min(reach,tipTo));turn=1;pass++;dwell=2}}
 let left=0;slices((k,x,l,d)=>{if(d<.46&&(k.h>min(d)*1.07||k.w>min(d)*1.07))left++});if(!left&&!done){done=true;mode='done';tell('Drawn out. Put in a fresh bar.');bf.textContent='Fresh bar'}
 if(!seen){seen=true}label()};
let turn=0,dwell=0;const label=()=>{bf.hidden=!(mode==='cold'||mode==='done'||blows>3);bf.classList.toggle('call',mode==='cold'||mode==='done');bf.textContent=done?'Fresh bar':'Back into the fire';hint.textContent=mode==='cold'?'Too cold to move':mode==='done'?'Drawn out':hold||blows<2?'':hint.textContent;hint.classList.toggle('off',!hint.textContent)};
const refire=()=>{if(fire)return;hold=false;fire=.0001;tell(done?'A fresh bar, yellow hot.':'Hot again.');if(calm){if(done)fresh();else heatUp();tip=tipTo=.042;fire=0;mode='idle';hint.textContent='';label();still()}else kick()};bf.onclick=refire;
const ease=x=>x<0?0:x>1?1:x*x*(3-2*x);
const P=.40,step=dt=>{
 if(fire){fire+=dt;const D=1.9;if(fire<D*.42)out=ease(fire/(D*.42))*1.5;else{if(out!==0&&!fire.d&&fire-dt<D*.42){if(done)fresh();else heatUp();turn=0;tip=tipTo=.042;dir=-1;mode='idle';hint.textContent='';label()}out=(1-ease((fire-D*.42)/(D*.5)))*1.5}if(fire>D){fire=0;out=0}}
 for(const k of seg){k.T=Math.max(0,k.T-dt*(.009+.046*Math.pow(Math.max(0,k.T),2.4))*Math.pow(.10/Math.max(.05,(k.h+k.w)/2),.55));k.s=Math.min(.62,k.s+dt*.045)}
 const w=(hold||want>0)&&!fire;if(phase<0&&w)phase=0;
 const h0=dieH(),top=.235;if(phase>=0){const a=phase;phase+=dt;const hit=.15;if(a<hit){const x=Math.min(1,phase/hit);lift=top+(h0-top)*x*x}
  if(a<hit&&phase>=hit){lift=dieH();strike();lift=dieH();if(want>0)want--}
  if(phase>hit){const x=Math.min(1,(phase-hit-.03)/(P-hit-.03));if(x>0)lift=h0+(top-h0)*ease(x)}
  if(phase>=P)phase=(hold||want>0)&&!fire?0:-1}else lift=top+Math.sin((performance.now()-T0)/900)*.003;
 if(phase>.2||phase<0){tip+=(tipTo-tip)*Math.min(1,dt*17);if(turn>0){const d=Math.min(turn,dt*7);turn-=d;if(turn<=0){for(const k of seg){const h=k.h;k.h=k.w;k.w=h}turn=0}}}
 flash*=Math.exp(-dt*15);shk*=Math.exp(-dt*11);
 for(const p of Sp){p.l+=dt;p.vx*=Math.exp(-dt*(p.b?1.2:2.4));p.vy=p.vy*Math.exp(-dt*1.4)+dt*(p.b?1.9:1.1);p.x+=p.vx*dt*.62;p.y+=p.vy*dt;if(p.y>.742&&p.y<.775&&Math.abs(p.x-.543)<.085&&p.vy>0){p.y=.741;p.vy*=-.38;p.vx*=.7}}Sp=Sp.filter(p=>p.l<p.m&&p.y<1.1)};
let fs=[1,1],fo=[0,0];const size=()=>{const W=box.clientWidth,H=box.clientHeight,d=Math.min(devicePixelRatio||1,W<700?1.7:1.25)*q,w=Math.round(W*d),h=Math.round(H*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}const A=1800/1008,a=W/H;const cx=W<760?.56:.5;if(a>A){fs=[1,A/a];fo=[0,(1-A/a)*.55]}else{fs=[a/A,1];fo=[Math.max(0,Math.min(1-a/A,cx-a/A/2)),0]}};
const attr=(P,n,s,st,o)=>{const l=g.getAttribLocation(P,n);g.enableVertexAttribArray(l);g.vertexAttribPointer(l,s,g.FLOAT,false,st,o)};
const heatOf=T=>T>.75?[1,.90,.62]:T>.5?[1,.50,.12]:T>.3?[.95,.22,.04]:[.5,.08,.02];
const draw=now=>{size();g.viewport(0,0,cv.width,cv.height);
 const xt=tip-out,x0=X0;let hm=0,wm=0,E=0,n=0;const A=[];slices((k,x,l,d)=>{A.push([x,k,l]);if(Math.abs(x)<.3){E+=Math.pow(Math.max(0,k.T),2.2)*l;n+=l}});let j=0;const tn=turn>0&&turn<1?1-turn:0;
 for(let i=NT-1;i>=0;i--){const x=x0+(xt-x0)*i/(NT-1);while(j<A.length-1&&A[j][0]-A[j][2]/2>x)j++;const k=A[j][1],past=x<A[A.length-1][0]-A[A.length-1][2]/2;let h=k.h,w=k.w;if(tn){const r=Math.sin(tn*Math.PI/2);const a=h+(w-h)*r;w=w+(h-w)*r;h=a}fa[0][i]=h;fa[1][i]=w;fa[2][i]=past?0:k.T;fa[3][i]=k.s}
 const blur=(f,rad)=>{for(let n=0;n<3;n++){let s=0,c=0;for(let i=0;i<=rad&&i<NT;i++){s+=f[i];c++}for(let i=0;i<NT;i++){fb[i]=s/c;const o=i-rad,m=i+rad+1;if(m<NT){s+=f[m];c++}if(o>=0){s-=f[o];c--}}f.set(fb)}};
 const px=(xt-x0)/(NT-1);blur(fa[0],Math.round(.0085/px));blur(fa[1],Math.round(.011/px));blur(fa[2],Math.round(.012/px));blur(fa[3],Math.round(.008/px));
 for(let i=0;i<NT;i++){const h=fa[0][i],w=fa[1][i];hm=Math.max(hm,h);wm=Math.max(wm,w);const a=h/2/.15*255,b=w/2/.18*255,o=i*4,m=(NT+i)*4;tex[o]=a;tex[o+1]=(a-Math.floor(a))*255;tex[o+2]=b;tex[o+3]=(b-Math.floor(b))*255;tex[m]=Math.max(0,fa[2][i])*255;tex[m+1]=fa[3][i]*255}
 const target=Math.min(1,E/.30*1.0);I+=(target-I)*.5;const dh=Math.max(.03,dieH()||TH);zcS+=(dh/2-zcS)*(phase>=0?.9:.25);
 const sy=shk*Math.sin(now*.09)*.0042,sx=shk*Math.sin(now*.061)*.0016;
 g.disable(g.BLEND);g.useProgram(M.P);g.activeTexture(g.TEXTURE4);g.bindTexture(g.TEXTURE_2D,sT);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,NT,2,0,g.RGBA,g.UNSIGNED_BYTE,tex);
 g.bindBuffer(g.ARRAY_BUFFER,tri);attr(M.P,'a',2,0,0);g.uniform2fv(M.u('fs'),fs);g.uniform2fv(M.u('fo'),fo);g.uniform2f(M.u('sh'),sx,sy);for(const[k,v]of[['lift',lift],['I',I],['t',(now-T0)/1000%400],['x0',x0],['x1',xt],['hm',hm/2+.006],['wm',wm/2+.006],['zc',zcS],['flash',flash]])g.uniform1f(M.u(k),v);g.drawArrays(g.TRIANGLES,0,3);
 if(Sp.length){const B=new Float32Array(Sp.length*48);let o=0;for(const p of Sp){const ov=over(p.x,p.y);if(ov<=0){o+=48;continue}const f=1-p.l/p.m,c=heatOf(p.T*(.35+.65*f)),asp=1.7857;let vx=p.vx*.62*asp,vy=p.vy;const s=Math.hypot(vx,vy)||1,L=p.z*(p.b?1.5:1)+s*(p.b?.012:.022);vx/=s;vy/=s;const W=p.z*(p.b?1:.9);const V=[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]];for(const[a,b]of V){B[o++]=p.x+(vx*a*L-vy*b*W)/asp;B[o++]=p.y+vy*a*L+vx*b*W;B[o++]=a;B[o++]=b;B[o++]=c[0];B[o++]=c[1];B[o++]=c[2];B[o++]=Math.min(1,f*1.7)*ov}}
  g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.useProgram(K.P);g.bindBuffer(g.ARRAY_BUFFER,pb);g.bufferData(g.ARRAY_BUFFER,B,g.DYNAMIC_DRAW);attr(K.P,'p',4,32,0);attr(K.P,'k',4,32,16);g.uniform2fv(K.u('fs'),fs);g.uniform2fv(K.u('fo'),fo);g.uniform2f(K.u('sh'),sx,sy);g.drawArrays(g.TRIANGLES,0,Sp.length*6)}
 if(!calm)box.parentNode.style.setProperty('--j',(shk*Math.sin(now*.09)*3.2).toFixed(2)+'px')};
let zcS=TH/2,sT;const still=()=>{if(ready)draw(T0)};
const loop=now=>{raf=0;if(!vis||!ready)return;const el=now-last,dt=Math.min(.05,el/1000);last=now;let r=dt;while(r>0){const d=Math.min(r,.0125);step(d);r-=d}draw(now);if(el>34)slow++;else slow=Math.max(0,slow-.3);if(slow>14&&q>.45){q*=.76;slow=0}
 const calmNow=!hold&&!want&&phase<0&&!fire&&!Sp.length&&shk<.01;if(calmNow){idle+=el;if(idle>16000&&I<.05){return}}else idle=0;raf=requestAnimationFrame(loop)};let idle=0;
const kick=()=>{idle=0;if(calm){still();return}if(!raf&&vis&&ready){last=performance.now();raf=requestAnimationFrame(loop)}};
const press=v=>{if(v&&fire)return;hold=v;bt.classList.toggle('down',v);if(v){hint.textContent=mode==='cold'?'Too cold to move':'';hint.classList.toggle('off',!hint.textContent);if(calm){for(let i=0;i<4;i++){strike();tip=tipTo;if(turn){for(const k of seg){const h=k.h;k.h=k.w;k.w=h}turn=0}for(const k of seg)k.T=Math.max(0,k.T-.03)}hold=false;bt.classList.remove('down');if(mode==='go')tell('Four blows. The bar is longer and thinner.')}kick()}};
let byKey=false,byPtr=0;bt.addEventListener('pointerdown',e=>{if(e.button)return;byPtr=performance.now();try{bt.setPointerCapture(e.pointerId)}catch(_){ }press(true)});for(const k of['pointerup','pointercancel','lostpointercapture'])bt.addEventListener(k,()=>{if(hold&&!calm&&performance.now()-byPtr<330&&k==='pointerup')want=Math.max(want,1);press(false)});
bt.addEventListener('contextmenu',e=>e.preventDefault());bt.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat&&!byKey){byKey=true;press(true);if(!calm)want=Math.max(want,1)}}});bt.addEventListener('keyup',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();byKey=false;press(false)}});bt.addEventListener('blur',()=>{byKey=false;press(false)});
bt.addEventListener('click',e=>{if(e.detail===0&&!byKey&&performance.now()-byPtr>600){if(calm)press(true);else{want=3;kick()}}});
cv.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'){press(true);addEventListener('pointerup',()=>press(false),{once:true})}});cv.addEventListener('click',e=>{if(e.pointerType!=='mouse'&&!fire){want=2;kick()}});
new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(!vis)press(false);else kick()}).observe(box);addEventListener('resize',()=>{if(ready)kick()});document.addEventListener('visibilitychange',()=>{if(document.hidden)press(false)});
cv.addEventListener('webglcontextlost',()=>{ready=false;box.classList.remove('live');document.querySelector('.acts').hidden=true});
const img=s=>new Promise((y,n)=>{const i=new Image;i.onload=()=>y(i);i.onerror=n;i.src=s});
Promise.all(['base','glow','ram','ramglow'].map(n=>img('assets/'+n+'.webp'))).then(a=>{g.useProgram(M.P);const tx=(u,im)=>{g.activeTexture(g.TEXTURE0+u);const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);if(im)g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,im);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);return t};a.forEach((im,i)=>{tx(i,im);g.uniform1i(M.u('AGRQ'[i]),i)});sT=tx(4);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.NEAREST);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.NEAREST);g.uniform1i(M.u('S'),4);ready=true;draw(performance.now());box.classList.add('live');document.querySelector('.acts').hidden=false;label();if(!AC)bs.hidden=true;kick();
 if(!calm)setTimeout(()=>{if(!blows&&!hold&&vis&&!document.hidden){want=2;kick()}},900)}).catch(()=>{});
window.__f=()=>({blows,tip:+tip.toFixed(3),len:+len().toFixed(3),mode,done,q,T:+((at(0)||{}).T||0).toFixed(2),h:+dieH().toFixed(3),I:+I.toFixed(2),sparks:Sp.length,raf:!!raf,snd,lift:+lift.toFixed(3)})})();
