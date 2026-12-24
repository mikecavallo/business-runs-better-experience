(()=>{'use strict';
const $=s=>document.querySelector(s),RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(v,a,b)=>v<a?a:v>b?b:v,mix=(a,b,t)=>a+(b-a)*t,ease=t=>1-Math.pow(1-t,3),io=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;

/* ---------- the note ---------- */
const COL=[['Teal','2a6c83'],['Navy','1a2c5e'],['Red','a32424'],['Seafoam','78baa8'],['Yellow','e2b02e'],['Black','20262a']];
const T={what:{v:'boat',o:[['boat','boat'],['trailer','trailer'],['both','boat and trailer']]},
 where:{v:'home',o:[['home','at home'],['marina','at a marina'],['storage','in storage'],['other','somewhere else']]},
 job:{v:'paint',o:[['paint','new paint'],['gel','gelcoat repair'],['glass','fiberglass repair'],['rest','a full restoration'],['insp','a pre-purchase inspection'],['trl','trailer repair'],['newt','a new trailer']]}};
let open='job',tint=null;
const sent=$('#sent'),opts=$('#opts'),word=k=>T[k].o.find(o=>o[0]===T[k].v)[1];
function note(focus){
 sent.textContent='';
 const tok=k=>{const b=document.createElement('button');b.type='button';b.textContent=word(k);b.dataset.k=k;b.setAttribute('aria-expanded',open===k);b.setAttribute('aria-controls','opts');b.onclick=()=>{open=k;note(true)};return b};
 sent.append('My ',tok('what'),T.what.v==='both'?' are ':' is ',tok('where'),T.what.v==='both'?' and they need ':' and it needs ',tok('job'),tint&&T.job.v==='paint'?`, in ${tint.toLowerCase()}.`:'.');
 opts.textContent='';
 for(const[v,t]of T[open].o){const b=document.createElement('button');b.type='button';b.textContent=t;b.setAttribute('aria-pressed',T[open].v===v);b.onclick=()=>{T[open].v=v;note();[...opts.children].find(x=>x.getAttribute('aria-pressed')==='true').focus({preventScroll:true})};opts.append(b)}
 if(focus)sent.querySelector(`[data-k=${open}]`).focus({preventScroll:true});
}
function pick(job){T.job.v=job;T.what.v=job==='trl'||job==='newt'?'trailer':'boat';open='job';note();$('#note').scrollIntoView({behavior:RM?'auto':'smooth'})}
note();
document.querySelectorAll('[data-job]').forEach(b=>b.onclick=()=>pick(b.dataset.job));
$('#form').addEventListener('submit',e=>{e.preventDefault();let bad;for(const i of e.target.querySelectorAll('[required]')){const m=!i.value.trim();i.parentNode.classList.toggle('bad',m);i.setAttribute('aria-invalid',m);if(m&&!bad)bad=i}
 const d=$('#done');if(bad){d.textContent='Add your name and a phone or email.';bad.focus();return}d.textContent='This is a design preview. Please contact Wilmington Boat Services at 910-795-8547.'});

/* ---------- how deep ---------- */
{const cv=$('#cutc'),cx=cv.getContext('2d'),N=14,im=[],box=$('#cut'),rg=$('#drange');let cur=6,to=6,raf=0,on;
 const fw=p=>p<100?1+p/100*2.4:p<200?3.4+(p-100)/100*5.2:8.6+(p-200)/100*4.4,inv=v=>v<3.4?(v-1)/2.4*100:v<8.6?100+(v-3.4)/5.2*100:200+(v-8.6)/4.4*100;
 const Z=[['paint','Boat painting','The mark stays in the color. That is a painting job.','Ask about painting'],['gel','Gelcoat repair','You can see the hard white layer under the paint. That is the gelcoat, and it can be filled and faired.','Ask about gelcoat repair'],['glass','Fiberglass repair','You can see the strands. The damage has reached the hull itself, so get it looked at before the next trip.','Ask about fiberglass repair']];
 let z=-1;
 const draw=()=>{const w=cv.clientWidth,h=cv.clientHeight,r=Math.min(devicePixelRatio||1,2);if(cv.width!==Math.round(w*r)||cv.height!==Math.round(h*r)){cv.width=Math.round(w*r);cv.height=Math.round(h*r)}
  const a=Math.floor(cur),f=cur-a,s=Math.max(cv.width/1800,cv.height/608),dw=1800*s,dh=608*s,x=(cv.width-dw)/2;cx.clearRect(0,0,cv.width,cv.height);
  const p=(i,o)=>{const g=im[clamp(i,0,N-1)];if(g&&g.complete&&g.naturalWidth){cx.globalAlpha=o;cx.drawImage(g,x,0,dw,dh)}};p(a,1);if(f>.02)p(a+1,f)};
 const say=()=>{const n=to<3.4?0:to<8.6?1:2;if(n===z)return;z=n;$('#dname').textContent=Z[n][1];$('#dtext').textContent=Z[n][2];$('#dask').textContent=Z[n][3];document.querySelectorAll('.lay').forEach((l,i)=>l.classList.toggle('on',i===n));document.querySelectorAll('.ticks button').forEach((l,i)=>{l.classList.toggle('on',i===n);l.setAttribute('aria-pressed',i===n)});rg.setAttribute('aria-valuetext',Z[n][1])};
 const step=()=>{cur+=(to-cur)*(RM?1:.22);if(Math.abs(to-cur)<.01)cur=to;draw();raf=cur===to?0:requestAnimationFrame(step)};
 const set=v=>{to=clamp(v,1,13);rg.value=inv(to);say();if(!raf)raf=requestAnimationFrame(step)};
 const load=()=>{if(on)return;on=1;for(let i=1;i<N;i++){im[i]=new Image;im[i].onload=draw;im[i].src=`assets/cut-${i}.webp`}};
 new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){load();o.disconnect()}},{rootMargin:'900px'}).observe(box);
 rg.oninput=()=>set(fw(+rg.value));document.querySelectorAll('.ticks button').forEach(b=>b.onclick=()=>set(fw(+b.dataset.d)));
 let d=null;box.onpointerdown=e=>{d={x:e.clientX,v:inv(to)};box.setPointerCapture(e.pointerId)};box.onpointermove=e=>{if(d)set(fw(clamp(d.v+(e.clientX-d.x)/Math.min(box.clientWidth*.6,620)*300,0,300)))};box.onpointerup=box.onpointercancel=()=>d=null;
 $('#dask').onclick=()=>pick(Z[z][0]);addEventListener('resize',draw);say();draw()}

/* ---------- the boat ---------- */
const LO=[480.6,492.3,502.8,512.1,520.4,527.8,534.4,540.4,545.7,550.5,554.9,558.9,562.5,565.8,568.8,571.6,574.2,576.6,578.8,580.8,582.7,584.4,586,587.4,588.7,589.9,591,592,592.8,593.6,594.2,594.8,595.3,595.8,596.2,596.5,596.8,597,597.3,597.5,597.8,598,598.3,598.7,599,599.4,599.9,600.4,600.9,601.5,602,602.6,603.1,603.5,603.9,604.5];
const HI=[489.9,490.8,491.7,492.6,493.6,494.5,495.5,496.5,497.6,498.6,499.7,500.8,501.9,503,504.2,505.4,506.6,507.9,509.1,510.4,511.7,513,514.3,515.7,517,518.4,519.8,521.2,522.6,524,525.4,526.8,528.2,529.6,531,532.4,533.7,535.1,536.5,537.9,539.2,540.6,541.9,543.3,544.6,545.9,547.2,548.5,549.8,551.1,552.4,553.7,554.9,556.2,557.5,558.8];
const at=(a,x)=>{const t=clamp((x-270)/20,0,a.length-1.001),i=t|0;return mix(a[i],a[i+1],t-i)};
const BOW=286,STERN=1368,TW=12;
const st=$('#stage'),gl=$('#gl'),ov=$('#over'),ox=ov.getContext('2d'),gun=$('#gun'),cue=$('#cue'),status=$('#status'),go=$('#go'),lead=$('#lead');
let col=0;const rgb=h=>[0,2,4].map(i=>parseInt(h.slice(i,i+2),16)/255);
const pf=$('.paints');COL.forEach(([n,h],i)=>{const l=document.createElement('label');l.title=n;l.innerHTML=`<input type="radio" name="paint" value="${i}"${i?'':' checked'}><span style="--c:#${h}"></span><b class="vh">${n}</b>`;pf.append(l)});

const G=gl.getContext('webgl',{alpha:false,antialias:false,powerPreference:'high-performance'});
if(!G){$('#still').src='assets/river.webp';go.hidden=true;gun.hidden=true;cue.hidden=true;lead.textContent='We are experts in boat painting.';status.textContent='Pick a color to put it in your note.';$('#simnote').hidden=true;pf.onchange=e=>{tint=COL[e.target.value][0];note()};return}
const VS='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const FS=`precision highp float;uniform sampler2D B,M,P;uniform vec2 v,r;uniform float s,t,w,g;uniform vec3 a,b;uniform float u;
float h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
vec2 cov(vec2 q){vec2 c=texture2D(P,vec2((q.x-200.)/1240.,(q.y-460.)/160.)).rg;c.r=clamp(c.r+(h(floor(q*1.6))-.5)*2.4*c.r*(1.-c.r),0.,1.);c.r=smoothstep(.08,.92,c.r);return c;}
void main(){vec2 q=v+vec2(gl_FragCoord.x,r.y-gl_FragCoord.y)/s;
 float d=smoothstep(655.,800.,q.y)*w;q.x+=d*(sin(q.y*.11+t*1.1)*1.5+sin(q.y*.047-t*.7+q.x*.01)*1.8);q.y+=d*sin(q.x*.022+t*.9)*1.1;
 vec3 o=texture2D(B,vec2(clamp(q.x/1600.,.001,.999),min(q.y/1200.,.999))).rgb;
 vec2 m=(q-vec2(200.,460.))/vec2(1240.,360.);
 if(m.x>0.&&m.x<1.&&m.y>0.&&m.y<1.){vec2 k=texture2D(M,m).rg*1.5;
  float rf=step(655.,q.y);vec2 c=cov(vec2(q.x,rf>.5?clamp(2.*(622.+(q.x-380.)*.0268)-q.y,490.,600.):q.y));
  float K=k.r+k.g;vec3 pr=vec3(.502,.5216,.5255);
  o+=K*(mix(pr,a,u)-pr)*(1.-c.r)+K*(b-pr)*c.r;
  o+=k.r*c.g*.09*(1.-rf);
  o+=k.r*.30*exp(-pow((q.x+(q.y-540.)*.7-g)/34.,2.));}
 float e=smoothstep(1010.,1200.,q.y);o=mix(o,vec3(.051,.106,.118),e);
 gl_FragColor=vec4(o,1.);}`;
const sh=(t,s)=>{const o=G.createShader(t);G.shaderSource(o,s);G.compileShader(o);if(!G.getShaderParameter(o,G.COMPILE_STATUS))console.warn(G.getShaderInfoLog(o));return o};
const pr=G.createProgram();G.attachShader(pr,sh(G.VERTEX_SHADER,VS));G.attachShader(pr,sh(G.FRAGMENT_SHADER,FS));G.linkProgram(pr);G.useProgram(pr);
G.bindBuffer(G.ARRAY_BUFFER,G.createBuffer());G.bufferData(G.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),G.STATIC_DRAW);G.enableVertexAttribArray(0);G.bindAttribLocation(pr,0,'p');G.vertexAttribPointer(G.getAttribLocation(pr,'p'),2,G.FLOAT,false,0,0);
const U={};for(const n of'B M P v r s t w g a b u'.split(' '))U[n]=G.getUniformLocation(pr,n);
const tex=(n,src)=>{G.activeTexture(G.TEXTURE0+n);G.bindTexture(G.TEXTURE_2D,G.createTexture());for(const[k,v]of[[G.TEXTURE_WRAP_S,G.CLAMP_TO_EDGE],[G.TEXTURE_WRAP_T,G.CLAMP_TO_EDGE],[G.TEXTURE_MIN_FILTER,G.LINEAR],[G.TEXTURE_MAG_FILTER,G.LINEAR]])G.texParameteri(G.TEXTURE_2D,k,v);if(src)G.texImage2D(G.TEXTURE_2D,0,G.RGB,G.RGB,G.UNSIGNED_BYTE,src)};
const pc=document.createElement('canvas');pc.width=620;pc.height=80;const px=pc.getContext('2d',{willReadFrequently:false});px.fillStyle='#000';px.fillRect(0,0,620,80);
const load=s=>new Promise((y,n)=>{const i=new Image;i.onload=()=>y(i);i.onerror=n;i.src=s});

let W=0,H=0,D=1,phone=false,cam={x:0,y:0,s:1},view=null,phase='spray',vis=true,ready=false;
let wet=0,dirty=true,under=0,A=rgb(COL[0][1]),B=rgb(COL[0][1]),Bt=B.slice(),sweep=-999,touched=false;
let pos={x:STERN-20,y:575},down=false,hand=null,peel=0,mist=[],drop=null,job=0,tape=true;
const NX=56,NY=3,cells=new Float32Array(NX*NY);
const cellXY=(i,j)=>{const x=BOW+(STERN-BOW)*(i+.5)/NX;return[x,mix(at(HI,x),at(LO,x),(j+.5)/NY)]};
const filled=()=>{let n=0;for(const c of cells)if(c>.6)n++;return n/cells.length};

function frameFor(full){ // camera that suits the space
 const need=phone?330:352;
 if(!phone){const s=Math.max(W/1600,(H-0)/1200);const by=H-need;return{s,x:(1600-W/s)/2,y:clamp(790-by/s,0,Math.max(0,1200-H/s))}}
 if(full){const s=W/1240;return{s,x:208,y:clamp(700-(H-need)*.80/s,0,400)}}
 const s=clamp((H-need)/690,.5,.72);return{s,x:1600-W/s-140,y:clamp(790-(H-need)/s,0,400)}}
function size(){W=st.clientWidth;H=st.clientHeight;phone=W<861;D=Math.min(devicePixelRatio||1,2);for(const c of[gl,ov]){c.width=Math.round(W*D);c.height=Math.round(H*D)}G.viewport(0,0,gl.width,gl.height);
 const keep=phone&&view&&!view.full?cam.x:null;view=frameFor(phase==='done');view.full=phase==='done';if(keep!==null&&W<861)view.x=clamp(keep,190,1600-W/view.s-20);cam={...view};kick()}
const sx=x=>(x-cam.x)*cam.s,sy=y=>(y-cam.y)*cam.s,ix=x=>x/cam.s+cam.x,iy=y=>y/cam.s+cam.y;

function stamp(x,y,k){const R=(phone?66:58)/2,cx=(x-200)/2,cy=(y-460)/2;const g=px.createRadialGradient(cx,cy,0,cx,cy,R);const a=.30*k;g.addColorStop(0,`rgba(255,255,0,${a})`);g.addColorStop(.55,`rgba(255,255,0,${a*.72})`);g.addColorStop(1,'rgba(255,255,0,0)');px.globalCompositeOperation='lighter';px.fillStyle=g;px.fillRect(cx-R,cy-R,2*R,2*R);
 for(let i=0;i<NX;i++){const X=BOW+(STERN-BOW)*(i+.5)/NX;if(Math.abs(X-x)>R*2)continue;for(let j=0;j<NY;j++){const[,Y]=cellXY(i,j),q=Math.hypot(X-x,Y-y)/(R*2);if(q<1)cells[i*NY+j]=Math.min(1,cells[i*NY+j]+a*(q<.55?1-.28*q/.55:.72*(1-(q-.55)/.45)))}}
 wet=1.2;dirty=true}
const snap=(x,y)=>{x=clamp(x,BOW-10,STERN+6);const h=at(HI,x),l=at(LO,x),p=Math.min(18,(l-h)/2);return[x,clamp(y,h+p,l-p)]};
function line(x0,y0,x1,y1,k=1){const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)/9));for(let i=1;i<=n;i++)stamp(...snap(mix(x0,x1,i/n),mix(y0,y1,i/n)),k)}
function puff(n){if(RM)return;for(let i=0;i<n;i++){const a=Math.random()*6.283,v=2+Math.random()*5.5;mist.push({x:pos.x+Math.cos(a)*22,y:pos.y+Math.sin(a)*22,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.8-.3,l:.6+Math.random()*.4,r:.6+Math.random()*1.7})}if(mist.length>240)mist.splice(0,mist.length-240)}
function clearPaint(){px.globalCompositeOperation='source-over';px.fillStyle='#000';px.fillRect(0,0,620,80);cells.fill(0);dirty=true;wet=0}
function allPaint(){px.globalCompositeOperation='source-over';px.fillStyle='rgb(255,120,0)';px.fillRect(0,0,620,80);cells.fill(1);wet=1.4;dirty=true}

const say=t=>{if(status.textContent!==t)status.textContent=t};
function setPhase(p){phase=p;
 if(p==='spray'){say('Hold and drag along the hull.');go.textContent='Spray it for me'}
 if(p==='tape'){say('Full coverage. Now grab the tape and pull.');go.textContent='Pull the tape';cue.textContent='Pull the tape'}
 if(p==='done'){say('Clean line. Try another color.');go.textContent='Start over'}
 gun.setAttribute('aria-label',p==='tape'?'Masking tape. Press the left arrow key to pull it.':'Spray gun. Left and right arrow keys paint the hull.');
 kick()}
/* timed moves, one at a time */
function run(ms,f,end){const id=++job;const t0=performance.now();const tick=n=>{if(id!==job)return;const t=clamp((n-t0)/ms,0,1);f(t);kick();if(t<1)requestAnimationFrame(tick);else end&&end()};if(RM){f(1);kick();end&&end()}else requestAnimationFrame(tick)}
let camJob=0;function moveCam(to,ms){const id=++camJob,a={...cam},t0=performance.now();view=to;if(RM){cam={...to};return kick()}const tick=n=>{if(id!==camJob)return;const t=clamp((n-t0)/ms,0,1),e=io(t);cam={x:mix(a.x,to.x,e),y:mix(a.y,to.y,e),s:a.s*Math.pow(to.s/a.s,e)};cam.full=to.full;kick();if(t<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)}
function done4(){ // enough paint: level it out, then the tape is ready
 if(phase!=='spray')return;phase='level';down=false;gun.classList.remove('down');
 const s0=px.globalCompositeOperation;run(420,t=>{px.globalCompositeOperation='lighter';px.fillStyle='rgba(255,60,0,.10)';px.fillRect(0,0,620,80);dirty=true;wet=Math.max(wet,.8)},()=>{allPaint();if(phone){const v=frameFor(false);moveCam(v,700)}hand=null;peel=0;setPhase('tape')})}
function auto(){touched=true;job++;const x0=pos.x>1000?STERN:BOW,x1=x0===STERN?BOW:STERN;let px0=x0,py=at(HI,x0)+20;if(phone)moveCam({...frameFor(false),x:clamp((x0===STERN?1600:190),190,1600-W/frameFor(false).s-20)},200);
 run(phone?2100:1900,t=>{const e=t<.08?t*t*6:t,x=mix(x0,x1,clamp(e,0,1)),y=mix(at(HI,x),at(LO,x),.5+.22*Math.sin(t*26));pos={x,y};line(px0,py,x,y,1.5);px0=x;py=y;puff(3);gun.classList.add('on');if(phone){const v=frameFor(false);cam={...v,x:clamp(x-W/v.s/2,190,1600-W/v.s-20)};view={...cam}}},done4)}
function endPeel(){tape=false;const f=front();drop={x:f[0],y:f[1],len:Math.min(260,(STERN-BOW)*.35),t:0,h:hand||{x:f[0]+40,y:f[1]+60}};hand=null;peel=1;setPhase('done');moveCam(Object.assign(frameFor(true),{full:true}),phone?1000:1);
 tint=COL[col][0];T.job.v='paint';note();
 run(1300,t=>{sweep=mix(1500,120,ease(t))},()=>{sweep=-999});if(!RM)run2(620,t=>{if(drop)drop.t=t},()=>{drop=null});else drop=null}
function run2(ms,f,end){const t0=performance.now();const k=n=>{const t=clamp((n-t0)/ms,0,1);f(t);kick();t<1?requestAnimationFrame(k):end()};requestAnimationFrame(k)}
const front=()=>{const x=Math.min(1359,mix(STERN,BOW-6,peel));return[x,at(LO,x)+TW/2-1.5]};
function autoPeel(){touched=true;const p0=peel;run(1150,t=>{peel=mix(p0,1,io(t));const f=front(),a=Math.sin(t*3.1);hand={x:f[0]+34+a*50,y:f[1]+40+a*70};if(phone){const v=frameFor(false);cam={...v,x:clamp(f[0]-W/v.s*.45,190,1600-W/v.s-20)}}},endPeel)}
function restart(){job++;camJob++;under=0;sweep=-999;drop=null;hand=null;peel=0;tape=true;clearPaint();pos={x:STERN-20,y:575};moveCam(frameFor(false),phone?700:1);setPhase('spray');touched=false;setTimeout(()=>{if(!touched&&phase==='spray')demo()},phone?750:250)}
function demo(){const x1=phone?STERN-190:STERN-330;let ax=STERN+4,ay=575;run(RM?1:1250,t=>{const e=io(t),x=mix(STERN+4,x1,e),y=mix(at(HI,x),at(LO,x),.5+.16*Math.sin(t*9));line(ax,ay,x,y,1.5);ax=x;ay=y;pos={x,y};puff(3)},()=>{gun.classList.add('on','wait');cue.classList.add('on');cue.textContent='Hold and drag';kick()})}

go.onclick=()=>{if(phase==='spray')auto();else if(phase==='tape')autoPeel();else if(phase==='done')restart()};
pf.onchange=e=>{col=+e.target.value;const c=rgb(COL[col][1]);tint=phase==='done'?COL[col][0]:tint;gun.style.setProperty('--c','#'+COL[col][1]);
 if(phase==='done'){note();A=Bt.slice();under=1;clearPaint();B=c;Bt=c;let a=BOW,b=at(LO,BOW);const right=pos.x<800;const x0=right?BOW:STERN,x1=right?STERN:BOW;a=x0;b=mix(at(HI,x0),at(LO,x0),.5);sweep=-999;
  run(900,t=>{const x=mix(x0,x1,t),y=mix(at(HI,x),at(LO,x),.5);line(a,b,x,y,2.6);a=x;b=y;pos={x,y};puff(4)},()=>{allPaint();under=0});say(COL[col][0]+'. Try another, or put it in your note.')}
 else{const f=B.slice();Bt=c;run2(RM?1:260,t=>{B=f.map((v,i)=>mix(v,c[i],t))},()=>{B=c})}};
gun.style.setProperty('--c','#'+COL[0][1]);

/* pointer */
let last=null,pid=null;
const local=e=>{const r=st.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
const stopHint=()=>{touched=true;gun.classList.remove('wait');cue.classList.remove('on')};
st.addEventListener('dragstart',e=>e.preventDefault());
st.addEventListener('pointerdown',e=>{if(!ready||e.button||e.target.closest('a,button,label,input'))return;const[X,Y]=local(e),x=ix(X),y=iy(Y);if(y>860)return;
 if(phase==='tape'){const f=front();if(Math.hypot(x-f[0],y-f[1])<(phone?150:170)||(x>f[0]-60&&Math.abs(y-f[1])<130)){job++;hand={x,y,gx:x-f[0]};pid=e.pointerId;st.setPointerCapture(pid);stopHint();kick()}return}
 if(phase!=='spray')return;job++;camJob++;stopHint();down=true;pid=e.pointerId;st.setPointerCapture(pid);[pos.x,pos.y]=snap(x,y);last=[pos.x,pos.y];stamp(pos.x,pos.y,1);gun.classList.add('on','down');kick()});
st.addEventListener('pointermove',e=>{const[X,Y]=local(e);
 if(hand&&e.pointerId===pid){hand.X=X;hand.x=ix(X);hand.y=iy(Y);pull();kick();return}
 if(down&&e.pointerId===pid){const evs=e.getCoalescedEvents?.()||[];for(const c of evs.length?evs:[e]){const[a,b]=local(c),q=snap(ix(a),iy(b));line(last[0],last[1],q[0],q[1],phone?1.5:1.25);last=q}pos={x:last[0],y:last[1]};pos.X=X;puff(3);if(filled()>.93)done4();kick();return}
 if(e.pointerType==='mouse'&&ready&&phase==='spray'&&touched&&!down){const y=iy(Y);const near=y>430&&y<720;gun.classList.toggle('on',near);if(near){[pos.x,pos.y]=snap(ix(X),y);kick()}}});
function pull(){const p=clamp((STERN-(hand.x)+12)/(STERN-BOW),0,1);peel=Math.max(peel,p);if(peel>.80){const h={...hand};const p0=peel;hand=h;pid=null;run(380,t=>{peel=mix(p0,1,t);const f=front();hand={x:mix(h.x,f[0]-10,t),y:h.y+t*30}},endPeel)}}
const up=e=>{if(e.pointerId!==pid)return;pid=null;if(down){down=false;gun.classList.remove('down');if(filled()>.86)done4();else if(phase==='spray')say(filled()<.45?'Keep going, toward the bow.':'Nearly there. Catch the grey spots.')}if(hand&&phase==='tape'){say('Keep pulling, all the way to the bow.');const h={...hand},f=front();run(260,t=>{hand={x:mix(h.x,f[0]+46,ease(t)),y:mix(h.y,f[1]+66,ease(t))}})}kick()};
st.addEventListener('pointerup',up);st.addEventListener('pointercancel',up);
gun.onkeydown=e=>{const k={ArrowLeft:-1,ArrowRight:1,ArrowDown:-1,ArrowUp:1}[e.key];if(!k&&e.key!=='Enter'&&e.key!==' ')return;e.preventDefault();stopHint();
 if(!k)return go.click();
 if(phase==='tape'){job++;if(k<0){peel=Math.min(1,peel+.09);const f=front();hand={x:f[0]+50,y:f[1]+70};if(phone)cam.x=clamp(f[0]-W/cam.s*.5,190,1600-W/cam.s-20);peel>=.99?endPeel():kick()}return}
 if(phase!=='spray')return;job++;const x=clamp(pos.x+k*44,BOW,STERN),y=mix(at(HI,x),at(LO,x),.5);for(let i=0;i<3;i++)line(pos.x,pos.y,x,y,1.6);pos={x,y};puff(10);if(phone)cam.x=clamp(x-W/cam.s*.5,190,1600-W/cam.s-20);gun.setAttribute('aria-valuenow',Math.round(filled()*100));gun.setAttribute('aria-valuetext',Math.round(filled()*100)+' percent painted');if(filled()>.93)done4();kick()};

/* overlay: tape, ribbon, mist */
const hex=(c,k=1)=>`rgb(${c.map(v=>Math.round(clamp(v*k,0,1)*255)).join()})`,TP=[.93,.80,.42];
const TE=1359;
function along(x0,x1,dy){ox.beginPath();for(let x=x0,f=1;;x=Math.min(x+12,x1)){const y=sy(at(LO,x)+TW/2-1.5+dy);f?ox.moveTo(sx(x),y):ox.lineTo(sx(x),y);f=0;if(x>=x1)break}}
function drawTape(){const s=cam.s,xe=Math.min(TE,mix(STERN,BOW-4,peel)),x0=BOW-4;if(xe<=x0+1)return;ox.lineCap='butt';ox.lineJoin='round';
 along(x0,xe,2.4);ox.strokeStyle='rgba(10,20,24,.24)';ox.lineWidth=TW*s;ox.stroke();
 along(x0,xe,0);ox.strokeStyle=hex(TP);ox.lineWidth=TW*s;ox.stroke();
 const g=ox.createLinearGradient(sx(BOW),0,sx(STERN),0),c=B.map(v=>Math.round(v*255)).join();for(let i=0;i<NX;i+=2)g.addColorStop((i+.5)/NX,`rgba(${c},${(cells[i*NY+2]*.68).toFixed(3)})`);
 along(x0,xe,-TW*.24);ox.strokeStyle=g;ox.lineWidth=TW*.52*s;ox.stroke();
 along(x0,xe,TW*.44);ox.strokeStyle='rgba(255,246,205,.55)';ox.lineWidth=TW*.10*s;ox.stroke();
 if(phase==='tape'||hand){const f=front();ribbon(f,hand||{x:f[0]+(34+Math.sin(clock*2.4)*5),y:f[1]+42+Math.sin(clock*2.4)*7},Math.max(84,peel*(STERN-BOW)),1)}}
const bez=(a,b,c,d,t)=>{const u=1-t;return u*u*u*a+3*u*u*t*b+3*u*t*t*c+t*t*t*d};
function ribbon(f,h,len,al){const s=cam.s,dx=h.x-f[0],dy=h.y-f[1],d=Math.hypot(dx,dy)||1,P=[];
 const c1=[f[0]+Math.max(16,d*.34),f[1]+2],c2=[mix(f[0],h.x,.92),mix(f[1],h.y,.52)+6];
 for(let i=0;i<=40;i++)P.push([bez(f[0],c1[0],c2[0],h.x,i/40),bez(f[1],c1[1],c2[1],h.y,i/40)]);
 const L=clamp(len-d,0,170);if(L>16){let ux=h.x-c2[0],uy=h.y-c2[1];const q=Math.hypot(ux,uy)||1;ux/=q;uy/=q;const sw=Math.sin(clock*1.7)*10;
  const e=[h.x+L*.34+sw,h.y+L*.78],k1=[h.x+ux*L*.42,h.y+uy*L*.42],k2=[e[0]-L*.34,e[1]-L*.10];for(let i=1;i<=30;i++)P.push([bez(h.x,k1[0],k2[0],e[0],i/30),bez(h.y,k1[1],k2[1],e[1],i/30)])}
 const n=P.length,E=[];for(let i=0;i<n;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(n-1,i+1)],an=Math.atan2(b[1]-a[1],b[0]-a[0]),tw=.62+.38*Math.cos(i*.085+.2),w=TW*.5*tw*s,nx=-Math.sin(an)*w,ny=Math.cos(an)*w,x=sx(P[i][0]),y=sy(P[i][1]);E.push([x+nx,y+ny,x-nx,y-ny,.80+.20*Math.sin(an*1.3+i*.07)])}
 ox.globalAlpha=al;for(let i=1;i<n;i++){const a=E[i-1],b=E[i];ox.beginPath();ox.moveTo(a[0],a[1]);ox.lineTo(b[0],b[1]);ox.lineTo(b[2],b[3]);ox.lineTo(a[2],a[3]);ox.closePath();ox.fillStyle=ox.strokeStyle=hex([.99,.89,.56],b[4]);ox.lineWidth=.8;ox.fill();ox.stroke()}
 ox.globalAlpha=1}
let clock=0,raf=0,prev=0;
const kick=()=>{if(!raf&&vis)raf=requestAnimationFrame(tick)};
function tick(n){raf=0;if(!ready)return;const dt=Math.min(.05,(n-prev)/1000||.016);prev=n;clock+=dt;
 if(down){stamp(pos.x,pos.y,.35);puff(4);if(phone&&pos.X!==undefined){const e=pos.X/W,v=e<.36?-(.36-e)/.36:e>.72?(e-.72)/.28:0;if(v){const o=cam.x;cam.x=clamp(cam.x+v*620*dt,190,1600-W/cam.s-20);const q=snap(pos.x+cam.x-o,pos.y);line(last[0],last[1],q[0],q[1],1.5);last=q;pos.x=q[0]}}if(filled()>.93)done4()}
 if(hand&&pid!==null&&phone&&hand.X!==undefined){const e=hand.X/W,v=e<.5?-(.5-e)/.5:0;if(v){const o=cam.x;cam.x=clamp(cam.x+v*760*dt,190,1600-W/cam.s-20);hand.x+=cam.x-o;pull()}}
 if(wet>0){wet-=dt;px.globalCompositeOperation='multiply';px.fillStyle='rgb(255,243,255)';px.fillRect(0,0,620,80);dirty=true}
 if(dirty){G.activeTexture(G.TEXTURE2);G.texImage2D(G.TEXTURE_2D,0,G.RGB,G.RGB,G.UNSIGNED_BYTE,pc);dirty=false}
 G.uniform2f(U.v,cam.x,cam.y);G.uniform2f(U.r,gl.width,gl.height);G.uniform1f(U.s,cam.s*D);G.uniform1f(U.t,clock);G.uniform1f(U.w,RM?0:1);G.uniform1f(U.g,sweep);G.uniform3fv(U.a,A);G.uniform3fv(U.b,B);G.uniform1f(U.u,under);G.drawArrays(G.TRIANGLES,0,3);
 ox.setTransform(D,0,0,D,0,0);ox.clearRect(0,0,W,H);if(tape)drawTape();
 if(drop){const k=drop.t,f=[drop.x+k*30,drop.y+k*k*190];ribbon(f,{x:drop.h.x+k*50,y:drop.h.y+k*k*260},drop.len,1-k*k)}
 if(down&&!RM){const x=sx(pos.x),y=sy(pos.y),R=92*cam.s,c=B.map(v=>Math.round((v*.8+.2)*255)).join(),g=ox.createRadialGradient(x,y,0,x,y,R);g.addColorStop(0,`rgba(${c},.34)`);g.addColorStop(.6,`rgba(${c},.16)`);g.addColorStop(1,`rgba(${c},0)`);ox.fillStyle=g;ox.fillRect(x-R,y-R,2*R,2*R)}
 if(mist.length){ox.fillStyle=hex(B.map(v=>v*.9+.1));for(const m of mist){m.x+=m.vx;m.y+=m.vy;m.vx*=.93;m.vy=m.vy*.93+.02;m.l-=.03;if(m.l>0){ox.globalAlpha=m.l*.75;ox.beginPath();ox.arc(sx(m.x),sy(m.y),m.r*Math.max(.8,cam.s),0,7);ox.fill()}}ox.globalAlpha=1;mist=mist.filter(m=>m.l>0)}
 const tp=phase==='tape';gun.classList.toggle('grab',tp&&!hand||!!pid&&tp);let gx=sx(pos.x),gy=sy(pos.y);if(tp){const f=front();gx=sx(f[0]+40);gy=sy(f[1]+50);gun.classList.toggle('on',!hand);gun.classList.toggle('wait',!hand&&!touchedTape);cue.classList.toggle('on',!hand&&!touchedTape)}else if(phase==='done')gun.classList.remove('on','wait'),cue.classList.remove('on');if(hand)touchedTape=true;if(phase==='spray')touchedTape=false;
 gx=clamp(gx,34,W-34);gun.style.transform=`translate(${gx}px,${gy}px)`;const cw=cue.offsetWidth;cue.style.transform=`translate(${clamp(gx-cw/2,12,W-cw-12)}px,${phone&&(tp||W<380)?gy-94:gy+48}px)`;
 if(!RM||down||wet>0||mist.length)kick()}
let touchedTape=false;
new IntersectionObserver(e=>{vis=e[0].isIntersecting;prev=performance.now();kick()}).observe(st);
document.addEventListener('visibilitychange',()=>{prev=performance.now();kick()});
new ResizeObserver(()=>{if(ready&&(st.clientWidth!==W||st.clientHeight!==H))size()}).observe(st);
gl.addEventListener('webglcontextlost',e=>{e.preventDefault();st.classList.remove('live');$('#still').src='assets/river.webp';ready=false;go.hidden=true});
Promise.all([load('assets/hull.webp'),load('assets/map.webp')]).then(([a,b])=>{tex(0,a);tex(1,b);tex(2,pc);G.uniform1i(U.B,0);G.uniform1i(U.M,1);G.uniform1i(U.P,2);ready=true;size();setPhase('spray');st.classList.add('live');setTimeout(()=>{if(!touched)demo()},350)}).catch(()=>{$('#still').src='assets/river.webp'});
})();
