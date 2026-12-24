(()=>{'use strict';
const $=s=>document.querySelector(s),RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(v,a,b)=>v<a?a:v>b?b:v,mix=(a,b,t)=>a+(b-a)*t;

/* ---------- services, note and form ---------- */
const msg=$('#msg'),added=$('#added');let auto='';
const note=()=>{const s=[...document.querySelectorAll('#rows [aria-pressed=true]')].map(b=>b.dataset.say);
 const t=s.length?'My elevator needs '+(s.length>1?s.slice(0,-1).join(', ')+' and '+s.at(-1):s[0])+'.':'';
 if(auto&&msg.value.startsWith(auto))msg.value=(t+msg.value.slice(auto.length)).trimStart();else if(t)msg.value=t+(msg.value?' '+msg.value:'');auto=t;
 added.textContent='';if(t){added.append('Your note starts: “'+t+'” ');const a=document.createElement('a');a.href='#contact';a.textContent='Finish it';added.append(a)}else added.textContent="Press one and we'll start your note."};
document.querySelectorAll('#rows button').forEach(b=>b.onclick=()=>{b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');note()});
$('#form').addEventListener('submit',e=>{e.preventDefault();let bad;for(const i of e.target.querySelectorAll('[required]')){const m=!i.value.trim();i.parentNode.classList.toggle('bad',m);i.setAttribute('aria-invalid',m);if(m&&!bad)bad=i}
 const d=$('#done');if(bad){d.textContent='Add your name and a phone or email.';bad.focus();return}d.textContent='This is a design preview. Please contact Intercoastal Elevator at 910-408-2355.'});

/* ---------- trip counter ---------- */
{const F={0:[14,17,19,21,25,17,14],1:[4,12,4,4,4,4,14],2:[14,17,1,2,4,8,31],3:[31,2,4,2,1,17,14],4:[2,6,10,18,31,2,2],5:[31,16,30,1,1,17,14],6:[6,8,16,30,17,17,14],7:[31,1,2,4,8,8,8],8:[14,17,17,14,17,17,14],9:[14,17,17,15,1,2,12],T:[31,4,4,4,4,4,4],r:[0,0,22,25,16,16,16],i:[4,0,12,4,4,4,14],p:[0,0,30,17,30,16,16],s:[0,0,14,16,14,1,30],a:[0,0,14,1,15,17,15],d:[1,1,13,19,17,17,15],y:[0,0,17,17,15,1,14],t:[8,8,28,8,8,9,6],o:[0,0,14,17,17,17,14],k:[16,16,18,20,24,20,18],e:[0,0,14,17,31,16,14],Y:[17,17,17,10,4,4,4],b:[16,16,22,25,17,17,30]};
 const c=$('#lcd'),x=c.getContext('2d'),r=$('#per');
 const draw=()=>{const n=+r.value,y=Math.round(1213048/(n*365.25)),mid=t=>' '.repeat((16-t.length)>>1)+t,L=[mid(n+' Trips a day'),mid(`Takes ${y} years`)];
  const g=x.createLinearGradient(0,0,0,230);g.addColorStop(0,'#a9d21c');g.addColorStop(1,'#8dbb0c');x.fillStyle=g;x.fillRect(0,0,1000,230);
  const d=10,cw=60,x0=(1000-16*cw)/2+4;for(let l=0;l<2;l++)for(let i=0;i<16;i++){const ch=F[L[l][i]],X=x0+i*cw,Y=22+l*100;for(let q=0;q<7;q++)for(let p=0;p<5;p++){const on=ch&&ch[q]>>(4-p)&1;x.fillStyle=on?'rgba(18,34,20,.93)':'rgba(60,90,0,.07)';x.fillRect(X+p*d,Y+q*(d+1),d-1.2,d-.4)}}
  c.setAttribute('aria-label',`${n} trips a day would take ${y} years`);r.setAttribute('aria-valuetext',`${n} trips a day, ${y} years`);r.style.setProperty('--p',(n-2)/58*100+'%')};
 r.oninput=draw;draw()}

/* ---------- the hall ---------- */
const hall=$('#hall'),gl=$('#gl'),doors=$('#doors'),dial=$('#dial'),needle=$('#needle'),sector=$('#sector'),panel=$('#panel'),upB=$('#up'),dnB=$('#dn'),cue=$('#cue'),status=$('#status'),still=$('#still'),part=$('#partstill');
const NAME=['','Hoist and steel cable','Hydraulic valves','Controller keypad','Contactor and wiring'];
let W=0,H=0,s=200,ox=0,oy=0,D=1,phone=false,vw=0,vh=0;
function size(){W=hall.clientWidth;phone=W<861;
 if(phone){if(vw!==W){vw=W;vh=innerHeight}const w=$('.words').offsetHeight,f=$('.fine').offsetHeight,a=Math.min((W-32)/3.09,210);s=Math.max(a*.8,Math.min(a,(vh-hall.offsetTop-w-76)/3.5));ox=(W-3.09*s)/2+1.03*s;oy=w+4+3.24*s;H=Math.round(oy+.26*s+54+f+54);hall.style.height=H+'px';$('.ctas').style.bottom=f+36+'px'}
 else{hall.style.height='';$('.ctas').style.bottom='';H=hall.clientHeight;s=Math.min(H/3.8,W/6.1);ox=Math.min(W*.655,W-48-2.05*s);oy=H-.46*s}
 for(const[k,v]of Object.entries({s,ox,oy,ix:ox-5.2*s,iy:oy-4.3*s,iw:8.6*s}))hall.style.setProperty('--'+k,v+'px');
 D=Math.min(devicePixelRatio||1,2);const cw=Math.round(W*D),ch=Math.round(H*D);if(gl.width!==cw||gl.height!==ch){gl.width=cw;gl.height=ch;if(G)G.viewport(0,0,cw,ch)}kick()}

/* motion: everything has a mass, so targets can change at any time */
let target=1,pos=1,pv=0,o=0,ov=0,want=1,lift=0,lv=0,thud=0,seam=0,shown=1,prevShown=1,fade=1,hold=null,lit=null,tex={},ready=false,vis=true,used=false,arrived=true,dwell=0;
const go=(x,v,to,a,vm,dt)=>{const d=to-x,vd=Math.sign(d)*Math.min(vm,Math.sqrt(2*a*Math.abs(d))*.96);v+=clamp(vd-v,-a*1.35*dt,a*1.35*dt);x+=v*dt;if(Math.abs(to-x)<.0015&&Math.abs(v)<.06){x=to;v=0}return[x,v]};
const say=t=>{if(status.textContent!==t)status.textContent=t};
const caption=()=>say(want||hold?`Floor ${target}. ${NAME[target]}`:`Floor ${target}. Doors closed`);
function ride(n,b){used=true;cue.classList.remove('on');n=clamp(n,1,4);dial.setAttribute('aria-valuenow',n);dial.setAttribute('aria-valuetext',`Floor ${n}, ${NAME[n]}`);
 if(b){light(b);b.classList.add('press');setTimeout(()=>b.classList.remove('press'),160)}
 if(n===target&&pos===target){if(b){say(n===4?'Top floor. Press down.':'First floor. Press up.');thud=.5;setTimeout(()=>{light(null)},420)}want=1;kick();return}
 const from=target;target=n;want=1;arrived=false;
 if(!b)light(n>from?upB:dnB);
 if(RM||!G){prevShown=shown;shown=n;pos=n;o=1;fade=0;arrived=true;if(!G)part.src=`assets/part-${n}.webp`;light(null);caption();kick();return}
 say(`Going ${n>pos?'up':'down'} to floor ${n}`);kick()}
function light(b){lit=b;upB.classList.toggle('lit',b===upB);dnB.classList.toggle('lit',b===dnB)}
const toggle=()=>{used=true;if(pos!==target)return;want=o>.5&&want?0:1;if(!G||RM){o=want;if(!G)part.hidden=!want}caption();kick()};
upB.onclick=()=>ride(target+1,upB);dnB.onclick=()=>ride(target-1,dnB);

/* dial */
const ang=e=>{const r=dial.getBoundingClientRect(),x=e.clientX-(r.left+r.width/2),y=Math.max(0,r.bottom-.06*s-e.clientY);return clamp(Math.floor((180-Math.atan2(y,x)*180/Math.PI)/45),0,3)};
dial.onpointermove=e=>{if(e.pointerType==='mouse'){sector.style.setProperty('--sa',-90+45*ang(e)+'deg');dial.classList.add('over')}};dial.onpointerleave=()=>dial.classList.remove('over');
dial.onclick=e=>ride(ang(e)+1);
dial.onkeydown=e=>{const k={ArrowUp:1,ArrowRight:1,ArrowDown:-1,ArrowLeft:-1}[e.key];const n=k?target+k:e.key==='Home'?1:e.key==='End'?4:+e.key>=1&&+e.key<=4?+e.key:0;if(n){e.preventDefault();ride(n)}};

/* doors by hand */
let drag=null,noClick=false,over=false;
doors.onpointerenter=e=>{if(e.pointerType==='mouse'){over=true;kick()}};doors.onpointerleave=()=>{over=false;kick()};
doors.onpointerdown=e=>{if(e.button)return;noClick=false;drag={x:e.clientX,y:e.clientY,o,id:e.pointerId,side:e.clientX-hall.getBoundingClientRect().left<ox?-1:1,m:0,t:performance.now(),lx:e.clientX,v:0};doors.setPointerCapture(e.pointerId)};
doors.onpointermove=e=>{if(!drag||e.pointerId!==drag.id)return;const dx=e.clientX-drag.x;if(!drag.m&&Math.abs(dx)<5)return;if(!drag.m){drag.m=1;used=true;cue.classList.remove('on');doors.classList.add('held')}
 if(pos!==target||!arrived)return;const n=performance.now();drag.v=mix(drag.v,(e.clientX-drag.lx)*drag.side/(.884*s)/Math.max(.004,(n-drag.t)/1000),.4);drag.lx=e.clientX;drag.t=n;hold=clamp(drag.o+dx*drag.side/(.884*s),0,1);if(RM||!G)o=hold;kick()};
const drop=e=>{if(!drag||e.pointerId!==drag.id)return;if(drag.m){noClick=true;setTimeout(()=>noClick=false,60);if(hold!==null){const p=hold+drag.v*.18;want=p>.5?1:0;ov=clamp(drag.v,-2,2);if(!G||RM){o=want;if(!G)part.hidden=!want}}hold=null;caption()}drag=null;doors.classList.remove('held');kick()};
doors.onpointerup=drop;doors.onpointercancel=drop;doors.onlostpointercapture=drop;doors.onclick=()=>{if(!noClick)toggle()};hall.addEventListener('dragstart',e=>e.preventDefault());

/* picture */
const G=gl.getContext('webgl',{alpha:false,antialias:false,powerPreference:'high-performance'});let U={};
const FS=`precision highp float;uniform sampler2D A,S,P,Q;uniform vec2 r,c;uniform float s,o,lift,mx,seam,run,tm,thud,ph,back;uniform vec3 tint;
vec3 L(vec3 v){return pow(v,vec3(2.2));}float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
vec3 hall(vec2 w){float x=w.x<-5.2?-10.4-w.x:w.x>3.4?6.8-w.x:w.x;return L(texture2D(A,vec2((x+5.2)/8.6,clamp((4.3-w.y)/5.05,.0005,.9995))).rgb);}
float at(vec2 w,float i){vec2 u=vec2((w.x+3.6)/7.,(2.7-w.y)/3.45);u=clamp(u,.003,.997);return pow(texture2D(S,vec2(u.x,(i+u.y)/6.)).r,2.2);}
float spill(vec2 w){float a;if(o<.04)a=at(w,0.)*o/.04;else if(o<.12)a=mix(at(w,0.),at(w,1.),(o-.04)/.08);else if(o<.25)a=mix(at(w,1.),at(w,2.),(o-.12)/.13);else if(o<.45)a=mix(at(w,2.),at(w,3.),(o-.25)/.2);else if(o<.7)a=mix(at(w,3.),at(w,4.),(o-.45)/.25);else a=mix(at(w,4.),at(w,5.),(o-.7)/.3);
 return a*smoothstep(-3.6,-2.6,w.x);}
vec3 pic(vec2 w){vec2 u=vec2(w.x/1.768+.5,1.-(w.y-.034)/2.153);u=(u-.5)*.965+.5;float v=u.y+lift;float cut=step(0.,v)*step(v,1.);v=clamp(v,.002,.998);u.x=clamp(u.x,.002,.998);return L(mix(texture2D(Q,vec2(u.x,v)).rgb,texture2D(P,vec2(u.x,v)).rgb,mx))*mix(.03,1.,cut);}
float lamp(float z){float f=fract((z-run)/2.9);return smoothstep(.0,.05,f)*(1.-smoothstep(.70,.76,f));}
void main(){vec2 px=vec2(gl_FragCoord.x,r.y-gl_FragCoord.y);vec2 w=vec2(px.x-c.x,c.y-px.y)/s;w.y+=thud*.004;float g=o*.884;vec3 col=hall(w);float ax=abs(w.x);float aa=.9/s;
 bool inD=ax<.884&&w.y>.034&&w.y<2.187;
 float sp=spill(w);
 if(w.y<0.){float open=(1.-smoothstep(g-.01,g+.03+.18*-w.y,ax))*step(.004,o);col*=1.-.30*open;col+=sp*tint*1.9;
  vec3 a=vec3(0.);for(int i=0;i<6;i++){float f=float(i);float n=h(px+f*7.3)-.5;vec2 q=vec2(w.x+(mod(f,3.)-1.+n)*(.012+.05*-w.y),-w.y*1.02+.03+(floor(f/3.)*2.-1.+n)*(.02+.10*-w.y));a+=pic(q);}
  col+=a/6.*open*.42*exp(w.y*1.1)*back;
  col+=vec3(1.,.9,.7)*seam*lamp(.2-w.y)*.10*exp(-ax*ax/.006)*exp(w.y*3.);}
 else if(inD){float sd=w.x<0.?1.:-1.;vec3 dr=hall(vec2(clamp(w.x+sd*g,-.884,.884),w.y))*(1.-.35*smoothstep(.80,.884,ax));
  dr+=tint*(.05*exp(-max(ax-g,0.)*9.)+.02)*smoothstep(0.,.2,o)*back;
  float e=ax-g;dr+=vec3(1.,.93,.8)*smoothstep(.012,.0,e)*step(.004,o)*.5*back;
  vec3 im=pic(w)*1.12*back;im*=mix(.42,1.,smoothstep(0.,.10,g-ax));im*=mix(.55,1.,smoothstep(2.187,2.06,w.y));
  col=mix(im,dr,o<.002?1.:smoothstep(-aa,aa,e));
  if(o<.03){float l=lamp(w.y)*seam;col+=vec3(1.,.88,.62)*l*(1.6*smoothstep(.009,.002,ax)+.22*exp(-ax*ax/.0012));}}
 else col+=sp*tint*1.5;
 col=mix(col,vec3(.0035,.0145,.033),ph*smoothstep(-.34,-.72,w.y));
 col=mix(col,vec3(.0105,.040,.083),ph*smoothstep(3.75,4.25,w.y));
 col=col/(1.+max(vec3(0.),col-.8)*.55);
 gl_FragColor=vec4(pow(col,vec3(1./2.2))+(h(px+fract(tm)*60.)-.5)/160.,1.);}`;
let prog=null;if(G){const sh=(t,q)=>{const x=G.createShader(t);G.shaderSource(x,q);G.compileShader(x);return x},p=prog=G.createProgram();
 G.attachShader(p,sh(G.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));G.attachShader(p,sh(G.FRAGMENT_SHADER,FS));G.bindAttribLocation(p,0,'p');G.linkProgram(p)}
/* let the driver compile in the background; the still picture is on screen meanwhile */
const compiled=()=>new Promise((y,n)=>{const x=G.getExtension('KHR_parallel_shader_compile'),w=()=>{if(x&&!G.getProgramParameter(prog,x.COMPLETION_STATUS_KHR))return setTimeout(w,30);if(!G.getProgramParameter(prog,G.LINK_STATUS))return n(G.getProgramInfoLog(prog));
 G.useProgram(prog);G.bindBuffer(G.ARRAY_BUFFER,G.createBuffer());G.bufferData(G.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),G.STATIC_DRAW);G.enableVertexAttribArray(0);G.vertexAttribPointer(0,2,G.FLOAT,false,0,0);
 for(const k of'A S P Q r c s o lift mx seam run tm thud ph back tint'.split(' '))U[k]=G.getUniformLocation(prog,k);G.uniform1i(U.A,0);G.uniform1i(U.S,1);G.uniform1i(U.P,2);G.uniform1i(U.Q,3);y()};w()});
const load=u=>new Promise((y,n)=>{const i=new Image;i.onload=()=>y(i);i.onerror=n;i.src=u});
const mk=i=>{const t=G.createTexture();G.activeTexture(G.TEXTURE7);G.bindTexture(G.TEXTURE_2D,t);for(const[k,v]of[[G.TEXTURE_WRAP_S,G.CLAMP_TO_EDGE],[G.TEXTURE_WRAP_T,G.CLAMP_TO_EDGE],[G.TEXTURE_MIN_FILTER,G.LINEAR],[G.TEXTURE_MAG_FILTER,G.LINEAR]])G.texParameteri(G.TEXTURE_2D,k,v);G.texImage2D(G.TEXTURE_2D,0,G.RGB,G.RGB,G.UNSIGNED_BYTE,i);return t};
const bind=(n,t)=>{G.activeTexture(G.TEXTURE0+n);G.bindTexture(G.TEXTURE_2D,t)};
const TINT=[,[1,.86,.66],[1,.84,.70],[1,.92,.82],[1,.88,.86]];
let raf=0,last=0,clock=0,run=0,cueAt=0;const kick=()=>{if(!raf&&vis)raf=requestAnimationFrame(tick)};
function tick(n){raf=0;const dt=clamp((n-last)/1000,.001,.034);last=n;clock+=dt;let busy=false;
 if(!RM&&G&&ready){
  if(hold!==null){ov=(hold-o)*14;o+=(hold-o)*Math.min(1,dt*16);busy=true}
  else{const moving=pos!==target&&Math.abs(pos-target)>.02;const t=moving?0:arrived&&dwell<=0?(want?(over?.97:1):(over?.035:0)):0;const c=o;[o,ov]=go(o,ov,t,1.5,1.15,dt);o=clamp(o,0,1);if(t===0&&c>0&&o===0){thud=1}if(o!==t)busy=true}
  if(!arrived&&pos===target){arrived=true;light(null);caption();busy=true} /* called back to the floor it is on */
  if(o===0&&pos!==target){[pos,pv]=go(pos,pv,target,.95,1.35,dt);run+=pv*dt*2.9;seam=Math.min(1,seam+dt*5);busy=true;if(pos===target){arrived=true;dwell=.16;lift=(pv>=0?1:-1)*.03*Math.sign(lastDir);lv=0;light(null);thud=.7;caption()}else lastDir=Math.sign(target-pos)}
  else{seam=Math.max(0,seam-dt*4);if(seam>0)busy=true}
  if(dwell>0){dwell-=dt;busy=true}
  const f=clamp(Math.round(pos),1,4);if(o===0)shown=pos===target?target:f;
  lv+=(-90*lift-11*lv)*dt;lift+=lv*dt;if(Math.abs(lift)>.0002||Math.abs(lv)>.002)busy=true;else lift=lv=0;
  if(thud>.01){thud*=Math.exp(-dt*9);busy=true}else thud=0}
 if(RM&&fade<1){fade=Math.min(1,fade+dt/.25);busy=true}
 const wob=thud*Math.sin(clock*62),a=-67.5+45*(pos-1)+wob*1.6+(pv?Math.sin(clock*23)*.35:0);needle.style.setProperty('--a',a+'deg');panel.style.setProperty('--o',o);panel.style.transform=thud?`translateY(${(wob*.8).toFixed(2)}px)`:'';
 if(G&&ready){bind(0,tex.hall);bind(1,tex.spill);bind(2,tex[shown]);bind(3,tex[prevShown]);G.uniform2f(U.r,gl.width,gl.height);G.uniform2f(U.c,ox*D,oy*D);G.uniform1f(U.s,s*D);G.uniform1f(U.o,o);G.uniform1f(U.lift,lift);G.uniform1f(U.mx,RM?fade:1);G.uniform1f(U.seam,seam);G.uniform1f(U.run,run);G.uniform1f(U.tm,busy?clock:0);G.uniform1f(U.thud,wob);G.uniform1f(U.ph,phone?1:0);G.uniform1f(U.back,1);G.uniform3fv(U.tint,TINT[shown]);G.drawArrays(G.TRIANGLES,0,3)}
 if(busy)kick()}
let lastDir=1;
new IntersectionObserver(e=>{vis=e[0].isIntersecting;last=performance.now();kick()}).observe(hall);
new ResizeObserver(size).observe($('.view').parentNode);document.fonts?.ready.then(size);addEventListener('resize',size);
const fallback=()=>{ready=false;hall.classList.remove('live');part.hidden=false;o=1};
gl.addEventListener('webglcontextlost',e=>{e.preventDefault();fallback()});
size();
if(!G)fallback();else Promise.all(['hall','spill','part-1','part-2','part-3','part-4'].map(n=>load(`assets/${n}.webp`))).then(a=>compiled().then(()=>a)).then(a=>{tex.hall=mk(a[0]);tex.spill=mk(a[1]);for(let i=1;i<5;i++)tex[i]=mk(a[i+1]);ready=true;want=RM?1:0;if(RM)o=1;last=performance.now();size();tick(last);hall.classList.add('live');
 if(!RM)setTimeout(()=>{if(!used){want=1;kick()}},350)}).catch(fallback);
setTimeout(()=>{if(!used)cue.classList.add('on')},2300);
})();
