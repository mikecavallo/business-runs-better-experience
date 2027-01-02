// the river that runs down the page, seen from above
(()=>{const $=s=>document.querySelector(s),run=$('#run'),cv=$('#rv');if(!run)return;const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const SP=10;let W,H,N,PX,PY,PR,CW,CH,CS,G,mob,dpr,M=260,top0=0,PT,PB;          // centre line as points 10 px apart, with a radius at each
function boxes(r0){const o=[];run.querySelectorAll('h2:not(.split),.split>span,h3,p,li,table,legend,.who,.row a').forEach(e=>{if(e.closest('.book')||!e.textContent.trim()||e.querySelector('li'))return;const q=document.createRange();q.selectNodeContents(e);let l=1e5,t=1e5,r=-1e5,b=-1e5;for(const c of q.getClientRects()){if(c.width<2)continue;l=Math.min(l,c.left);r=Math.max(r,c.right);t=Math.min(t,c.top);b=Math.max(b,c.bottom)}if(r>l)o.push({l,r,t:t-r0,b:b-r0})});return o}
function course(){W=run.clientWidth;H=run.offsetHeight;mob=W<=820;const r0=run.getBoundingClientRect().top,K=[],bk=mob?27:74,B=boxes(r0),bt=$('#book').getBoundingClientRect().top-r0;PT=mob?210:290;PB=bt+(mob?40:70);
 run.querySelectorAll('[data-bend]').forEach(s=>{const r=s.getBoundingClientRect(),b=JSON.parse(mob&&s.dataset.bendM||s.dataset.bend);b.forEach(([t,x,w])=>K.push([x*W,r.top-r0+t*r.height,w*W]))});
 const first=K[0],lastK=K[K.length-1];K.unshift([first[0],-40,first[2]]);K.splice(1,0,[first[0],PT*.6,first[2]]);K.push([lastK[0],H+60,lastK[2]]);
 let X=[],Y=[],R=[];const put=(Q)=>{X=[];Y=[];R=[];let c=0;for(let i=1;i<Q.length;i++){const a=Q[i-1],b=Q[i],d=Math.hypot(b[0]-a[0],b[1]-a[1]);if(!d)continue;while(c<d){const t=c/d;X.push(a[0]+(b[0]-a[0])*t);Y.push(a[1]+(b[1]-a[1])*t);R.push(a[2]+(b[2]-a[2])*t);c+=SP}c-=d}};put(K);
 const sm=(v,n)=>{const o=v.slice(),L=v.length;for(let i=1;i<L-1;i++){const m=Math.min(n,i,L-1-i);let s=0;for(let j=-m;j<=m;j++)s+=o[i+j];v[i]=s/(2*m+1)}};
 sm(R,20);sm(X,mob?9:16);sm(Y,mob?9:16);
 // the words push the river aside; the current smooths it out again
 for(let it=0;it<46;it++){for(let i=0;i<X.length;i++){const need=Math.min(R[i],mob?60:150)+bk;for(const b of B){const x=X[i],y=Y[i],nx=Math.max(b.l,Math.min(x,b.r)),ny=Math.max(b.t,Math.min(y,b.b)),d=Math.hypot(x-nx,y-ny);if(d>=need)continue;
   if(d>.01){const k=(need-d)/d*.45;X[i]+=(x-nx)*k;Y[i]+=(y-ny)*k}else{const e=[x-b.l,b.r-x,y-b.t,b.b-y],m=Math.min(...e),j=e.indexOf(m);if(j===0)X[i]-=m+12;else if(j===1)X[i]+=m+12;else if(j===2)Y[i]-=m+12;else Y[i]+=m+12}}}
  const n=it<30?(mob?7:12):(mob?3:5);sm(X,n);sm(Y,n);if(it%6===5||it===45)put(X.map((x,i)=>[x,Y[i],R[i]]))}
 N=X.length;for(let i=0;i<N;i++){let m=1e5;for(const b of B)m=Math.min(m,Math.hypot(X[i]-Math.max(b.l,Math.min(X[i],b.r)),Y[i]-Math.max(b.t,Math.min(Y[i],b.b))));R[i]=Math.min(R[i],Math.max(mob?9:24,m-bk))}sm(R,6);
 PX=X;PY=Y;PR=R}
const at=(v,a)=>{const f=Math.min(N-1.01,Math.max(0,v/SP)),i=f|0,t=f-i;return a[i]*(1-t)+a[i+1]*t},dir=v=>{const i=Math.min(N-4,Math.max(3,v/SP|0)),x=PX[i+3]-PX[i-3],y=PY[i+3]-PY[i-3],l=Math.hypot(x,y)||1;return[x/l,y/l]},vAt=y=>{let i=0;while(i<N-1&&PY[i]<y)i++;return i*SP};
// for every cell of the page: how far inside the bank, how far across, how far along
function field(){CS=mob?8:12;CW=Math.ceil(W/CS)+2;CH=Math.ceil(H/CS)+2;G=new Float32Array(CW*CH*4);const ve=vAt(PB),xs=PX[6],xe=at(ve,PX),ys=vAt(0);
 for(let j=0;j<CH;j++)for(let i=0;i<CW;i++){const o=(j*CW+i)*4,y=j*CS;G[o]=-999;if(y<H/2){G[o+1]=xs-i*CS;G[o+2]=ys+y}else{G[o+1]=xe-i*CS;G[o+2]=ve+y-PB}}
 const sp=mob?70:190;for(let k=1;k<N-1;k++){const x=PX[k],y=PY[k],r=PR[k],E=Math.min(r,mob?90:230)+sp,i0=Math.max(0,Math.floor((x-E)/CS)),i1=Math.min(CW-1,Math.ceil((x+E)/CS)),j0=Math.max(0,Math.floor((y-E)/CS)),j1=Math.min(CH-1,Math.ceil((y+E)/CS));let tx=PX[k+1]-PX[k-1],ty=PY[k+1]-PY[k-1];const l=Math.hypot(tx,ty)||1;tx/=l;ty/=l;
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const dx=i*CS-x,dy=j*CS-y,s=r-Math.hypot(dx,dy),o=(j*CW+i)*4;if(s>G[o]){G[o]=s;G[o+1]=dy*tx-dx*ty;G[o+2]=k*SP+dx*tx+dy*ty;G[o+3]=r}}}}
const gl=cv.getContext('webgl2',{alpha:true,antialias:false,premultipliedAlpha:true,powerPreference:'high-performance'});
if(!gl){const flat=()=>{course();const s=Math.min(.5,4000/H);cv.width=W*s;cv.height=H*s;cv.style.height=H+'px';const x=cv.getContext('2d'),im=new Image();im.onload=()=>{x.scale(s,s);const path=e=>{x.beginPath();x.rect(0,0,W,PT+e);x.rect(0,PB-e,W,H);for(let i=0;i<N;i+=2){x.moveTo(PX[i]+PR[i]+e,PY[i]);x.arc(PX[i],PY[i],PR[i]+e,0,6.3)}};const p=x.createPattern(im,'repeat');p.setTransform(new DOMMatrix().scale(mob?.3:.5));
  path(mob?8:20);x.globalAlpha=.75;x.fillStyle=p;x.fill();x.globalAlpha=1;path(0);x.fillStyle=p;x.fill();x.fillStyle='rgba(24,74,56,.66)';x.fill();cv.dataset.ready=1};im.src='assets/bed-tile.webp'};flat();document.fonts.ready.then(flat);addEventListener('resize',flat);return}
const V=`attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`,F=`precision highp float;precision highp int;
uniform vec2 R;uniform float DP,Y0,T,WW,HH,TS,BK,MB,CS,PT,PB;uniform vec2 CD;uniform sampler2D geo,tile,hgt,wat,rok,fis;
uniform vec4 rk[8],rq[8],fs[6],fq[6];
vec4 cell(vec2 c){return texture2D(geo,(clamp(c,vec2(0.),CD-1.)+.5)/CD);}
vec4 fieldAt(vec2 p){vec2 f=p/CS,i=floor(f);f-=i;vec4 a=cell(i),b=cell(i+vec2(1.,0.)),c=cell(i+vec2(0.,1.)),d=cell(i+1.);return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}
float smax(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return max(a,b)+h*h*k*.25;}
vec3 lin(vec3 c){return c*c;}
void main(){vec2 P=vec2(gl_FragCoord.x/DP,Y0+(R.y-gl_FragCoord.y)/DP);vec4 g=fieldAt(P);
 float u=g.y,v=g.z,lip=MB>.5?34.:70.,s=smax(g.x,PT-P.y+lip*sin(P.x/WW*5.2+.6),MB>.5?120.:230.);s=smax(s,P.y-PB+lip*sin(P.x/WW*4.4+2.),MB>.5?120.:230.);if(s<-BK*1.5){gl_FragColor=vec4(0.);return;}
 vec2 wb=texture2D(wat,P/930.+.13).rg-.5,wc=texture2D(wat,P.yx/290.+.6).rg-.5;s+=(wb.x*.9+wc.y*.45)*BK*.62;
 vec3 tc=texture2D(tile,P/TS).rgb;float h=texture2D(hgt,P/TS).r;
 // the gravel bar: big stones last longest, then only paper
 float o=-s;vec3 dry=lin(tc)*3.1;vec3 wet=lin(tc)*1.25;vec3 bank=mix(wet,dry,smoothstep(0.,BK*.34,o+h*BK*.2));
 float ba=smoothstep(-.03,.10,h+.10-pow(max(o,0.)/BK,1.15));
 float h2=texture2D(hgt,(P-vec2(6.,8.)*BK/88.)/TS,1.5).r,sh=.30*smoothstep(-.03,.12,h2+.10-pow(max(o,0.)/BK,1.15));   // each stone's own shadow
 vec4 outc;float fw=smoothstep(-2.5,2.5,s);
 vec3 col=vec3(0.);
 if(fw>0.){
  float en0=smoothstep(PB-90.,PB+70.,P.y);
  float rf=smoothstep(.30,.85,.5+.5*sin(v/395.+1.)*sin(v/167.+2.)+.16*(wb.x+wc.x))*smoothstep(260.,620.,P.y)*(1.-en0);      // quick water and slow
  float sp=58.;vec2 q=vec2(u,v);
  vec2 a=texture2D(wat,(q*vec2(1.,.62)-vec2(0.,T*sp))/330.).rg-.5,b=texture2D(wat,(q.yx*vec2(.8,1.)-vec2(T*sp*1.25,0.))/171.+.3).gr-.5,c=texture2D(wat,(q*vec2(1.,.7)-vec2(T*3.,T*sp*.72))/660.+.6).rg-.5;
  vec2 gr=(a*.9+b*.5+c*.9)*mix(.7,1.35,rf);
  float deep=smoothstep(0.,min(max(g.w,30.)*.95,MB>.5?56.:140.),s);deep*=mix(1.,.62,rf);
  vec2 rp=P+gr*26.*deep;vec3 bed=lin(texture2D(tile,rp/TS).rgb)*1.9;
  // trout hold in the current, heads upstream
  vec4 tr=vec4(0.);for(int i=0;i<6;i++){float L=fs[i].w;if(L<=0.)continue;
   for(int k=0;k<2;k++){vec2 e=P+gr*9.-fs[i].xy-(k==0?vec2(.15,.20)*L:vec2(0.));if(dot(e,e)>L*L*.5)continue;
    vec2 d=vec2(e.x*fq[i].x+e.y*fq[i].y,-e.x*fq[i].y+e.y*fq[i].x)/L;float ta=clamp(d.y+.45,0.,1.);d.x-=sin(ta*5.2-fs[i].z)*fq[i].z*ta*ta;
    vec2 uv=vec2(d.x*2.7+.5,.5+d.y);if(uv.x<0.||uv.x>1.||uv.y<0.||uv.y>1.)continue;vec4 f=texture2D(fis,uv,k==0?2.5:0.);
    if(k==0)bed*=1.-.80*f.a;else tr=vec4(mix(tr.rgb,lin(f.rgb/max(f.a,.02)),f.a),max(tr.a,f.a));}}
  float ca=min(texture2D(wat,(P+gr*20.)/300.+vec2(.01,-.03)*T).b,texture2D(wat,(P.yx+gr*14.)/260.+vec2(-.02,.015)*T).b);
  bed*=.72+1.9*ca*(.35+.65*deep);
  vec3 ab=exp(-deep*vec3(1.75,.86,1.22)*1.05);col=bed*ab+vec3(.020,.078,.055)*(1.-ab.r)*1.1;
  col=mix(col,tr.rgb*vec3(1.35,1.58,1.12)*(.75+1.1*ca)+vec3(.006,.022,.014),tr.a*.93);
  // sky and leaves on the surface, sun on the ripples
  float sl=dot(gr,vec2(.62,.78));col+=vec3(.50,.66,.66)*smoothstep(.06,.42,sl)*.34+vec3(.10,.20,.08)*smoothstep(.02,.34,-sl)*.25;
  col+=vec3(1.,.97,.86)*pow(smoothstep(.20,.62,sl+.12*gr.x),3.)*1.5*(.5+.5*rf);
  float n1=texture2D(wat,(q*vec2(1.,.42)-vec2(0.,T*sp*1.15))/190.).r,n2=texture2D(wat,(q.yx*vec2(.55,1.)-vec2(T*sp*1.3,0.))/83.+.4).g,n3=texture2D(wat,(q*vec2(1.,.7)-vec2(0.,T*sp))/64.).b;
  float ng=(n1-.5)*1.1+(n2-.5)*.75+(n3-.25)*.22,lace=smoothstep(-.10,.26,ng);float fm=0.;
  fm+=smoothstep(.14,.46,ng+rf*.30-.16)*rf*smoothstep(6.,40.,s);
  fm+=smoothstep(10.,0.,abs(s-4.-4.*sin(v/40.+T*.7)))*lace*.40;
  // broken water round each rock
  for(int i=0;i<8;i++){float r=rk[i].z;if(r<=0.)continue;vec2 w=vec2(u-rq[i].z,v-rq[i].w)/r;if(abs(w.x)>2.2||w.y<-1.6||w.y>5.)continue;
   float d=length(w*vec2(1.,.95)),arm=abs(abs(w.x)-(.78+max(w.y,0.)*.17)),tail=smoothstep(-.9,.1,w.y)*exp(-max(w.y,0.)*.62);
   fm+=(smoothstep(.34,.0,arm)*tail*1.15+smoothstep(.55,.0,abs(w.x))*smoothstep(.5,1.,w.y)*exp(-max(w.y-.8,0.)*.8)*.7)*lace*1.25+smoothstep(.20,.0,abs(d-.98))*smoothstep(.5,-.7,w.y)*(.35+.65*lace)*.9;
   col*=1.-.42*smoothstep(1.35,.8,length((P-rk[i].xy)/r-vec2(.16,.22)));}
  fm=clamp(fm,0.,1.);col=mix(col,vec3(.93,.97,.94)*(.72+.38*lace),fm*.9);
  col*=mix(.80,1.,smoothstep(0.,16.,s));
 }
 // the pool above empties into it; at the end it goes deep
 float en=smoothstep(HH-(MB>.5?1500.:1050.),HH-(MB>.5?1150.:640.),P.y);col=mix(col,col*vec3(.30,.42,.40)+vec3(.004,.020,.015),en);
 float st=1.-smoothstep(0.,210.,P.y);col=mix(col,vec3(.010,.045,.032),st*.92);
 float al=max(ba,0.);vec3 bc=mix(vec3(.12,.11,.08),bank,ba);float bal=max(ba,sh*(1.-ba));
 col=mix(bc,col,fw);float A=mix(bal,1.,fw);
 for(int i=0;i<8;i++){float r=rk[i].z;if(r<=0.)continue;vec2 e=(P-rk[i].xy)/r;if(dot(e,e)>1.9)continue;vec2 d=vec2(e.x*rq[i].x+e.y*rq[i].y,-e.x*rq[i].y+e.y*rq[i].x)*.72;
  if(abs(d.x)>.98||abs(d.y)>.98)continue;float id=rk[i].w;vec2 cell=vec2(mod(id,4.),floor(id/4.));vec2 uv=(cell+.5+d*.5)/vec2(4.,2.);vec4 t=texture2D(rok,uv);float w=smoothstep(.35,.95,t.a);
  float in2=texture2D(rok,(cell+.5+d*.57)/vec2(4.,2.)).a;vec3 c=lin(t.rgb/max(t.a,.05))*mix(1.35,2.3,smoothstep(.2,1.,in2));col=mix(col,c,w);A=max(A,w);}
 col=col*(1.+col*.1)/(1.+col*.22);col=sqrt(max(col,0.));gl_FragColor=vec4(col*A,A);}`;
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o};
const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,V));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,F));gl.bindAttribLocation(pr,0,'p');gl.linkProgram(pr);gl.useProgram(pr);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
const U={},u=n=>U[n]||(U[n]=gl.getUniformLocation(pr,n)),an=gl.getExtension('EXT_texture_filter_anisotropic');
const tex=(i,n,src,rep)=>new Promise(ok=>{const im=new Image();im.onload=()=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!rep);gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,0);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);const w=rep?gl.REPEAT:gl.CLAMP_TO_EDGE;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,w);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,w);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);if(an)gl.texParameterf(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,4);gl.uniform1i(u(n),i);ok()};im.src='assets/'+src});
const gt=gl.createTexture();let q=1,ch=0,rocks=[],fish=[],ready=false,on=false,near=false,T=0,last=0,slow=0;
const rnd=s=>{s=Math.sin(s*127.1)*43758.5453;return s-Math.floor(s)};
function size(){course();field();dpr=Math.min(devicePixelRatio||1,mob?1.5:1.25)*q;M=mob?180:260;ch=innerHeight+2*M;cv.width=Math.round(W*dpr);cv.height=Math.round(ch*dpr);cv.style.height=ch+'px';gl.viewport(0,0,cv.width,cv.height);
 gl.activeTexture(gl.TEXTURE6);gl.bindTexture(gl.TEXTURE_2D,gt);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA32F,CW,CH,0,gl.RGBA,gl.FLOAT,G);for(const k of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,k,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.uniform1i(u('geo'),6);
 rocks=[];const BX=boxes(run.getBoundingClientRect().top),end=vAt(PB)-(mob?120:200);let v=vAt(PT)+(mob?60:80),i=0;while(v<end){const w=at(v,PR),sd=rnd(i+3)<.5?-1:1,r=Math.min(w*.62,(mob?14:32)+(mob?15:38)*rnd(i+9)**1.6),d=dir(v),u=sd*w*(.34+.58*rnd(i+5)),add=(u,v,r,k,a)=>{const x=at(v,PX)-d[1]*u,y=at(v,PY)+d[0]*u;if(!BX.some(b=>Math.hypot(x-Math.max(b.l,Math.min(x,b.r)),y-Math.max(b.t,Math.min(y,b.b)))<r+(mob?8:18)))rocks.push({x,y,r,k,a,u,v})};add(u,v,r,(i*3+(rnd(i)*8|0))%8,rnd(i+20)*6.28);if(rnd(i+31)<.45)add(u+sd*r*(.9+.4*rnd(i+2)),v+r*(.5+rnd(i+6)),r*.52,(i*5+1)%8,rnd(i+8)*6.28);v+=(mob?260:330)+(mob?300:360)*rnd(i+40);i++}
 if(!fish.length||fish.mob!==mob||Math.abs(fish.H-H)>40){fish=[];fish.mob=mob;fish.H=H;let v=vAt(mob?130:150),i=0;while(v<vAt(H)-200){const o=(rnd(i+70)-.5)*.9;fish.push({v,hv:v,o,ho:o,L:(mob?72:150)*(.82+.4*rnd(i+50)),p:rnd(i)*6,s:0,vx:0,x:0,y:0,i});v+=(mob?240:290)+(mob?220:260)*rnd(i+60);i++}}fish.forEach(place)}
const place=f=>{const d=dir(f.v),u=f.o*Math.min(at(f.v,PR),mob?110:260)*.8;f.x=at(f.v,PX)-d[1]*u;f.y=at(f.v,PY)+d[0]*u;f.a=Math.atan2(d[0],d[1])};
const ptr={x:-1e4,y:-1e4,t:0};
function swim(dt){const r0=run.getBoundingClientRect().top,px=ptr.x,py=ptr.y-r0;for(const f of fish){if(f.y<top0-300||f.y>top0+ch+300)continue;const w=Math.min(at(f.v,PR),mob?110:260),d=Math.hypot(f.x-px,f.y-py);
  if(d<(mob?90:135)&&f.s<.25&&py>-1e3){f.s=1;f.ho=Math.max(-.8,Math.min(.8,-f.o+(Math.random()-.5)*.5));f.hv=f.v-(mob?150:260)-Math.random()*(mob?90:180);if(f.hv<vAt(mob?100:120))f.hv=f.v+(mob?160:260)}
  f.s*=Math.exp(-dt*1.15);const k=.45+5.2*f.s,oo=f.o;f.v+=(f.hv+Math.sin(T*.35+f.i*2)*16-f.v)*Math.min(1,dt*k);f.o+=(f.ho+Math.sin(T*.5+f.i)*.10-f.o)*Math.min(1,dt*k);f.p+=dt*(4.2+17*f.s);
  const vx=dt?-((f.o-oo)*w*.8)/dt:0;f.vx+=(vx-f.vx)*Math.min(1,dt*6);place(f)}}
function draw(){top0=Math.round(-run.getBoundingClientRect().top-M);top0=Math.max(0,Math.min(H-ch,top0));cv.style.transform=`translateY(${top0}px)`;
 const o=(n,...v)=>gl['uniform'+v.length+'f'](u(n),...v);o('R',cv.width,cv.height);o('DP',cv.width/W);o('Y0',top0);o('T',T);o('CS',CS);o('CD',CW,CH);o('PT',PT);o('PB',PB);o('WW',W);o('HH',H);o('TS',mob?330:560);o('BK',mob?31:80);o('MB',mob?1:0);
 const a=[],b=[];for(const r of rocks){if(a.length>=32)break;if(r.y>top0-400&&r.y<top0+ch+120){a.push(r.x,r.y,r.r,r.k);b.push(Math.cos(r.a),Math.sin(r.a),r.u,r.v)}}while(a.length<32){a.push(0,0,0,0);b.push(1,0,0,0)}gl.uniform4fv(u('rk[0]'),a);gl.uniform4fv(u('rq[0]'),b);
 const c=[],d=[];for(const f of fish){if(c.length>=24)break;if(f.y>top0-100&&f.y<top0+ch+100){const g=-f.a+Math.max(-.7,Math.min(.7,f.vx/260));c.push(f.x,f.y,f.p,f.L);d.push(Math.cos(g),Math.sin(g),.055+.07*f.s,0)}}while(c.length<24){c.push(0,0,0,0);d.push(1,0,0,0)}gl.uniform4fv(u('fs[0]'),c);gl.uniform4fv(u('fq[0]'),d);
 gl.drawArrays(gl.TRIANGLES,0,3)}
function frame(n){if(!on)return;const dt=Math.min(.05,(n-last)/1000||.016);if(last&&n-last>30)slow++;else slow=Math.max(0,slow-.4);last=n;if(slow>26&&q>.55){q*=.8;slow=0;size()}T+=dt;swim(dt);draw();requestAnimationFrame(frame)}
const go=()=>{const w=ready&&near&&!document.hidden&&!rm;if(w&&!on){on=true;last=0;requestAnimationFrame(frame)}else if(!w)on=false};
addEventListener('pointermove',e=>{if(e.pointerType!=='touch'){ptr.x=e.clientX;ptr.y=e.clientY}},{passive:true});
addEventListener('pointerdown',e=>{ptr.x=e.clientX;ptr.y=e.clientY;if(e.pointerType==='touch')setTimeout(()=>{ptr.x=ptr.y=-1e4},260)},{passive:true});
document.addEventListener('pointerleave',()=>{ptr.x=ptr.y=-1e4});
if(rm)addEventListener('scroll',()=>{if(ready&&near)requestAnimationFrame(draw)},{passive:true});
new IntersectionObserver(e=>{near=e[0].isIntersecting;go();if(rm&&ready&&near)draw()},{rootMargin:'300px'}).observe(run);document.addEventListener('visibilitychange',go);
let rt;new ResizeObserver(()=>{clearTimeout(rt);rt=setTimeout(()=>{if(ready){size();draw()}},60)}).observe(run);addEventListener('resize',()=>{if(ready){size();draw()}});
Promise.all([tex(0,'tile','bed-tile.webp',1),tex(1,'hgt','bed-height.webp',1),tex(2,'wat','water.webp',1),tex(3,'rok','rocks.webp',0),tex(4,'fis','trout.webp',0),document.fonts.ready]).then(()=>{size();ready=true;T=40;draw();cv.dataset.ready=1;go()});
})();
