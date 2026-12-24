(()=>{
const $=s=>document.querySelector(s),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* radio groups: click plus arrow keys */
function radios(box,pick){const b=[...box.querySelectorAll('button')];
  const set=(i,focus)=>{b.forEach((x,j)=>{x.setAttribute('aria-checked',j===i);x.tabIndex=j===i?0:-1});if(focus)b[i].focus();pick(i,b[i])};
  b.forEach((x,i)=>{x.tabIndex=x.getAttribute('aria-checked')==='true'?0:-1;x.onclick=()=>set(i)});
  box.onkeydown=e=>{const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(!d)return;e.preventDefault();const i=b.indexOf(document.activeElement);set((i+d+b.length)%b.length,true)};
  return set}

/* ---- hero water ---- */
const IW=1280,IH=816,BX=210,BY=468,BW=780,BH=234,NX=240,NY=176;
const stage=$('#stage'),cv=$('#water'),cue=$('#cue');
const LIGHT={violet:[1,1,1,1],blue:[.06,.27,1,0],sea:[.09,.84,.68,0],white:[.5,.8,.96,0],red:[1,.07,.17,0],off:[0,0,0,-1]};
let gl,U={},from=LIGHT.off,to=LIGHT.off,front=2,s=1,ox=0,oy=0,dpr=1,vis=true,run=false,last=0,acc=0,tick=0,ready=false,touched=false;
let h0=new Float32Array(NX*NY),h1=new Float32Array(NX*NY),inside=new Uint8Array(NX*NY),px=new Uint8Array(NX*NY*4);
const load=u=>new Promise((r,j)=>{const i=new Image;i.onload=()=>r(i);i.onerror=j;i.src=u});
function fit(){const r=stage.getBoundingClientRect(),m=innerWidth<=860;s=Math.max(r.width/IW,r.height/IH);ox=(r.width-IW*s)*(m?.6:.5);oy=r.height-IH*s;
  const cx=m?575:560,cy=m?612:618;cue.style.transform=`translate(${ox+cx*s}px,${oy+cy*s}px) translate(-50%,-50%)`;
  if(gl){dpr=Math.min(devicePixelRatio||1,2);cv.width=r.width*dpr;cv.height=r.height*dpr;gl.viewport(0,0,cv.width,cv.height);wake()}}
function drop(gx,gy,rad,amp){const R=Math.ceil(rad);for(let y=-R;y<=R;y++)for(let x=-R;x<=R;x++){const d=Math.hypot(x,y)/rad;if(d>1)continue;const X=gx+x|0,Y=gy+y|0;if(X<1||Y<1||X>=NX-1||Y>=NY-1)continue;const k=Y*NX+X;if(inside[k])h1[k]-=amp*(.5+.5*Math.cos(d*Math.PI))}}
function step(){for(let y=1;y<NY-1;y++){let k=y*NX+1;for(let x=1;x<NX-1;x++,k++){if(!inside[k]){h0[k]=0;continue}
    const c=h1[k],l=inside[k-1]?h1[k-1]:c,r=inside[k+1]?h1[k+1]:c,u=inside[k-NX]?h1[k-NX]:c,d=inside[k+NX]?h1[k+NX]:c;h0[k]=((l+r+u+d)*.5-h0[k])*.987}}
  const t=h0;h0=h1;h1=t}
function pack(){for(let y=1;y<NY-1;y++)for(let x=1;x<NX-1;x++){const k=y*NX+x,q=k*4;if(!inside[k]){px[q]=px[q+1]=128;continue}
    const gx=(inside[k+1]?h1[k+1]:h1[k])-(inside[k-1]?h1[k-1]:h1[k]),gy=(inside[k+NX]?h1[k+NX]:h1[k])-(inside[k-NX]?h1[k-NX]:h1[k]);
    px[q]=Math.max(0,Math.min(255,128+gx*90));px[q+1]=Math.max(0,Math.min(255,128+gy*90))}}
const VS='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const FS=`precision highp float;
uniform sampler2D img,msk,wav;uniform vec4 map;uniform vec2 box0,box1;uniform vec4 A,B;uniform float front,H;
vec3 tone(vec3 c,vec4 t,float core){float L=dot(c,vec3(.3,.5,.2));
  if(t.a>.5)return c;
  if(t.a<-.5){float k=min(L,.62);return vec3(.075,.15,.235)+vec3(.27,.36,.44)*k*k*1.5;}
  float x=smoothstep(.1,.98,L);vec3 lo=t.rgb*.2+vec3(.0,.015,.04),mid=t.rgb*.88+.03,hi=mix(t.rgb,vec3(1.),.58);
  return x<.62?mix(lo,mid,x/.62):mix(mid,hi,(x-.62)/.38);}
void main(){
  vec2 q=vec2(gl_FragCoord.x,H-gl_FragCoord.y);vec2 src=(q-map.xy)/map.z;vec2 uv=src/vec2(1280.,816.);
  vec4 m=texture2D(msk,uv);vec2 g=vec2(0.);
  if(m.r>.01){g=(texture2D(wav,(src-box0)/box1).rg-.502)*2.;g*=step(.006,abs(g));}
  vec2 off=g*vec2(20.,9.);vec2 u2=(src+off)/vec2(1280.,816.);if(texture2D(msk,u2).r<.7)u2=uv;
  vec3 base=texture2D(img,uv).rgb,w=texture2D(img,u2).rgb;
  float d=length((src-vec2(893.,500.))*vec2(1.,2.67))/900.;float k=1.-smoothstep(front-.2,front,d);
  float core=0.;vec3 a=tone(w,A,core),b=tone(w,B,core);vec3 c=mix(a,b,k);
  float sp=g.x*.55-g.y*.85;float lit=mix(A.a<-.5?.45:1.,B.a<-.5?.45:1.,k);
  c+=max(sp,0.)*vec3(.85,.9,1.)*lit*.95;c*=1.-max(-sp,0.)*.55;
  float edge=smoothstep(.2,.0,abs(d-front+.1))*step(front,1.3)*step(.001,front);c+=edge*.12*(B.a<-.5?0.:1.);
  vec3 h=mix(tone(base,A,1.),tone(base,B,1.),k);
  vec3 dk=vec3(dot(base,vec3(.3,.5,.2)))*vec3(.62,.66,.72);
  if(A.a<-.5&&B.a<-.5)h=dk;else if(B.a<-.5)h=mix(h,dk,k);else if(A.a<-.5)h=mix(dk,h,k);
  vec3 o=mix(base,h,m.g);o=mix(o,c,m.r);gl_FragColor=vec4(o,1.);}`;
function sh(t,x){const o=gl.createShader(t);gl.shaderSource(o,x);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o}
function tex(n,src){const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+n);gl.bindTexture(gl.TEXTURE_2D,t);for(const [a,b] of [[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,b);
  if(src)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,src);return t}
function draw(){gl.activeTexture(gl.TEXTURE2);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,NX,NY,0,gl.RGBA,gl.UNSIGNED_BYTE,px);
  gl.uniform4f(U.map,ox*dpr,oy*dpr,s*dpr,0);gl.uniform1f(U.H,cv.height);gl.uniform4fv(U.A,from);gl.uniform4fv(U.B,to);gl.uniform1f(U.front,front);gl.drawArrays(gl.TRIANGLES,0,3)}
function frame(t){if(!run)return;const dt=Math.min(50,t-last);last=t;
  if(front<1.5)front=Math.min(1.5,front+dt/620);
  if(!calm){acc+=dt;let n=0;while(acc>8.3&&n<5){acc-=8.3;n++;if(++tick%34===0)drop((445+Math.random()*22-BX)/BW*NX,(548+Math.random()*10-BY)/BH*NY,3.4,.5+Math.random()*.35);step()}pack()}
  draw();if(vis&&(!calm||front<1.5))requestAnimationFrame(frame);else run=false}
function wake(){if(gl&&ready&&!run&&vis){run=true;last=performance.now();requestAnimationFrame(frame)}}
function light(name){const n=LIGHT[name];from=front>=1.2?to:from;to=n;front=calm?1.5:0;wake()}
const grid=e=>{const r=cv.getBoundingClientRect();return[((e.clientX-r.left-ox)/s-BX)/BW*NX,((e.clientY-r.top-oy)/s-BY)/BH*NY]};
const wet=(x,y)=>x>1&&y>1&&x<NX-1&&y<NY-1&&inside[(y|0)*NX+(x|0)];
let pv=null;
function hush(){if(!touched){touched=true;cue.classList.add('gone')}}
cv.addEventListener('pointerdown',e=>{const[x,y]=grid(e);if(wet(x,y)&&!calm){drop(x,y,8,3.2);hush()}pv=[x,y]});
cv.addEventListener('pointermove',e=>{const[x,y]=grid(e),w=wet(x,y);cv.style.cursor=w?'pointer':'';if(pv&&w&&!calm){const d=Math.hypot(x-pv[0],y-pv[1]),n=Math.min(12,Math.ceil(d/3));for(let i=1;i<=n;i++)drop(pv[0]+(x-pv[0])*i/n,pv[1]+(y-pv[1])*i/n,4,Math.min(.6,.12+d*.03));if(d>3)hush()}pv=[x,y]});
cv.addEventListener('pointerleave',()=>pv=null);
cv.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();if(!calm)drop(70+Math.random()*90,90+Math.random()*40,8,3.2);hush()}});
if(calm)cue.classList.add('gone');
(async()=>{fit();try{
  const[im,mk]=await Promise.all([load('assets/hero.webp'),load('assets/mask.webp')]);
  const c=document.createElement('canvas');c.width=NX;c.height=NY;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(mk,BX,BY,BW,BH,0,0,NX,NY);const d=x.getImageData(0,0,NX,NY).data;
  for(let k=0;k<NX*NY;k++)inside[k]=d[k*4]>90?1:0;
  for(let y=0;y<NY;y++)for(let X=(684-BX)/BW*NX|0;X<(745-BX)/BW*NX;X++){const k=y*NX+X;if(!inside[k]&&y>0&&(inside[y*NX+((680-BX)/BW*NX|0)]||y<60&&y>12))inside[k]=1}
  for(let k=0;k<px.length;k+=4){px[k]=px[k+1]=128;px[k+3]=255}
  gl=cv.getContext('webgl',{alpha:false,antialias:false});if(!gl)throw 0;
  const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(p);gl.useProgram(p);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.bindAttribLocation(p,0,'p');const loc=gl.getAttribLocation(p,'p');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
  for(const n of['img','msk','wav','map','box0','box1','A','B','front','H'])U[n]=gl.getUniformLocation(p,n);
  tex(0,im);tex(1,mk);tex(2);gl.uniform1i(U.img,0);gl.uniform1i(U.msk,1);gl.uniform1i(U.wav,2);gl.uniform2f(U.box0,BX,BY);gl.uniform2f(U.box1,BW,BH);
  if(calm)from=to=LIGHT.violet;ready=true;fit();cv.classList.add('on');
  if(!calm)setTimeout(()=>{if(to===LIGHT.off&&$('.lights [aria-checked=true]').dataset.l==='violet')light('violet')},900);
}catch(e){gl=null;cv.style.display='none';cue.classList.add('gone')}})();
addEventListener('resize',fit);
new IntersectionObserver(e=>{vis=e[0].isIntersecting;wake()}).observe(stage);
radios($('.lights'),(i,b)=>light(b.dataset.l));

/* ---- shapes ---- */
const FREE='M14 30C10 14 24 5 40 9s18 6 32 1 28 4 28 19-14 24-28 21-18-3-30 1S18 47 14 30Z';
const SH=[['Straight lines','p-rect','M8 12Q8 8 12 8H96Q100 8 100 12V48Q100 52 96 52H12Q8 52 8 48Z','Rectangular pool with a white umbrella and tall planters'],
['Freeform','p-free',FREE,'Freeform pool with a gazebo, a stone wall and a large oak behind it'],
['With a spa','p-spa','M6 18H66V6H102V54H66V52H6Z','Rectangular pool with a raised stone spa spilling into it'],
['With a cascade','p-fall','M12 34C8 18 22 14 34 16V5H70V15C86 11 102 18 100 34S80 54 56 52 16 50 12 34Z','Water falling from a stone wall into a blue pool']];
const view=$('#view'),box=$('#shapes');
box.innerHTML=SH.map((d,i)=>`<button role="radio" aria-checked="${i===1}"><svg viewBox="0 0 108 60" aria-hidden="true"><path class="o" d="${d[2]}"/><path class="w" d="${d[2]}"/></svg>${d[0]}</button>`).join('');
const pic=i=>{const m=new Image;m.src=`assets/${SH[i][1]}.webp`;m.alt=SH[i][3];m.width=1280;m.height=660;return m};
const poly=(i,k)=>{const p=box.querySelectorAll('.o')[i],L=p.getTotalLength(),r=view.clientWidth/view.clientHeight;let o=[];for(let j=0;j<216;j++){const a=p.getPointAtLength(L*j/216);o.push(`${(50+(a.x-54)*k).toFixed(2)}% ${(50+(a.y-30)*k*r).toFixed(2)}%`)}return`polygon(${o.join()})`};
view.append(Object.assign(pic(1),{loading:'lazy'}));let cur=1;
radios(box,i=>{if(i===cur)return;cur=i;const m=pic(i);const show=()=>{if(cur!==i)return;view.querySelectorAll('div').forEach(d=>d.remove());
  if(calm){view.replaceChildren(m);return}
  const dim=document.createElement('div'),cop=document.createElement('div');dim.className='dim';cop.className='cop';view.append(dim,cop,m);
  const z=innerWidth<=860?1.35:1,open=(e,g)=>e.animate([{clipPath:poly(i,.1*z*g),easing:'cubic-bezier(.23,1,.32,1)'},{clipPath:poly(i,.6*z*g),offset:.5,easing:'cubic-bezier(.7,0,.3,1)'},{clipPath:poly(i,6*z*g)}],{duration:1000,fill:'both'});
  dim.animate([{opacity:0},{opacity:1}],{duration:260,fill:'both'});open(cop,1.07);
  open(m,1).onfinish=e=>{if(view.lastChild===m)view.replaceChildren(m);e.target.cancel()}};
  m.decode().then(show,show)});
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();SH.forEach((_,i)=>pic(i))}},{rootMargin:'400px'}).observe(view);

/* ---- eight steps ---- */
const ST=['The pool layout is carefully marked for precision.','The dig begins.','The hole is prepared to the proper shape and depth.','The pool is set in place.','The pool is filled with water and the backfill begins.','Plumbing and electrical equipment goes in.','Concrete is poured around the pool.','Your pool is ready for years of enjoyment.'];
const cut=$('#cut'),now=$('#now'),track=$('#track'),next=$('#next');
track.innerHTML=ST.map((t,i)=>`<button role="radio" aria-checked="${!i}" aria-label="Step ${i+1}: ${t}"><b>${i+1}</b></button>`).join('');
let at=0;const go=radios(track,i=>{at=i;for(let k=2;k<=8;k++)cut.classList.toggle('s'+k,i+1>=k);[...track.children].forEach((b,j)=>b.classList.toggle('done',j<=i));now.textContent=ST[i];next.textContent=i===7?'Start again':'Next step'});
go(0);next.onclick=()=>go((at+1)%8);

/* ---- form: preview only ---- */
$('#picks').innerHTML=['A new pool','A spa or hot tub','Outdoor living space','Service'].map(t=>`<button type="button" aria-pressed="false">${t}</button>`).join('');
$('#picks').onclick=e=>{const b=e.target.closest('button');if(b)b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true')};
$('#form').onsubmit=e=>{e.preventDefault();$('#msg').innerHTML='This is a design preview. Please contact Prestige Pools of Wilmington at <span class="nw">910-509-2370.</span>'};
})();
