(()=>{"use strict";
const $=s=>document.querySelector(s),still=matchMedia("(prefers-reduced-motion:reduce)").matches,phone=matchMedia("(max-width:820px)"),cl=(v,a,b)=>Math.min(b,Math.max(a,v));
/* ---- the freezer window ---- */
const temp=$("#temp"),deg=$("#deg"),room=$("#room"),sec=$("#top"),cv=$("#ice"),g=cv.getContext("webgl",{alpha:false,antialias:false});
let want=40,now=40,kick=()=>{};
const say=()=>{const t=Math.round(now);deg.textContent=(t<0?"−"+-t:t)+"°F";room.textContent=t>32?"Cooler":"Freezer";temp.setAttribute("aria-valuetext",t+" degrees, "+room.textContent)};
const FS=`precision highp float;uniform sampler2D ice,pic,soft,wipe;uniform vec2 res,isz,psz,off,mouse;uniform float cold,ph,tt;varying vec2 v;
vec2 fit(vec2 p,vec2 s,vec2 o){float k=max(res.x/s.x,res.y/s.y);return (p*res-(res-s*k)*o)/(s*k);}
float T(vec2 u){return texture2D(ice,vec2(u.x,clamp(u.y,.002,.998)*.5)).r;}float H(vec2 u){return texture2D(ice,vec2(u.x,clamp(u.y,.002,.998)*.5+.5)).r;}
vec2 pu(vec2 p){if(ph>.5){vec2 r=vec2(res.x,res.y*.64);float k=max(r.x/psz.x,r.y/psz.y);return (p*res-(r-psz*k)*off)/(psz*k);}return fit(p,psz,off);}
void main(){vec2 u=fit(v,isz,vec2(0.,ph>.5?1.:.5));vec2 e=1.2/isz;float h=H(u);vec2 n=vec2(H(u+vec2(e.x,0.))-H(u-vec2(e.x,0.)),H(u+vec2(0.,e.y))-H(u-vec2(0.,e.y)));
float side=ph>.5?smoothstep(tt-.23,tt-.05,v.y):1.-smoothstep(.47,.70,v.x);
float w=texture2D(wipe,v).r*(1.-side);
float t=T(u)-h*.035;float c=max(cold,side*1.12)-w*1.25;
float d=c-t;float on=smoothstep(0.,.018,d);float thick=smoothstep(0.,.42,d);
float fog=max(smoothstep(-.16,.02,d)*.38*step(.0,cold-.02),side*.9)*(1.-w);
vec2 q=pu(v);vec3 clear=texture2D(pic,clamp(q,0.,1.)).rgb;vec2 r=q+n*.05;vec3 blur=(texture2D(soft,r,1.).rgb+texture2D(soft,r+vec2(.02,.013),1.).rgb+texture2D(soft,r-vec2(.02,.013),1.).rgb+texture2D(soft,r+vec2(-.013,.02),1.).rgb)*.25;
vec3 tint=mix(vec3(.80,.88,.945),vec3(.955,.98,1.),h);
vec2 l=normalize(mouse-v+vec2(.001))*.9+vec2(-.35,-.55);float lit=dot(n,l);float spec=pow(clamp(lit*2.4,0.,1.),1.6);
vec3 body=mix(blur*.55+vec3(.40,.46,.51),tint,.34+.50*thick+.12*h);body+=lit*mix(.62,.30,side)+spec*mix(.35,.12,side);
float rim=smoothstep(0.,.012,d)*(1.-smoothstep(.012,.05,d));body+=rim*.16;
body=mix(body,mix(body,vec3(.905,.945,.97),.62),side);
vec3 misty=mix(clear,blur*.6+vec3(.37,.40,.42),fog);
gl_FragColor=vec4(mix(misty,clamp(body,0.,1.),on),1.);}`;
const pic=im=>im.complete&&im.naturalWidth?Promise.resolve(im):new Promise((r,j)=>{im.onload=()=>r(im);im.onerror=j});
if(g)(async()=>{
 const small=phone.matches,ship=$("#ship"),im=new Image;im.src=small?"assets/ice-m.webp":"assets/ice.webp";await Promise.all([pic(ship),pic(im)]);
 const sh=(t,s)=>{const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(x));return x},P=g.createProgram();g.attachShader(P,sh(g.VERTEX_SHADER,"attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x,-a.y)*.5+.5;gl_Position=vec4(a,0.,1.);}"));g.attachShader(P,sh(g.FRAGMENT_SHADER,FS));g.linkProgram(P);g.useProgram(P);
 g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(P,0,"a");g.linkProgram(P);g.useProgram(P);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
 const U=n=>g.getUniformLocation(P,n),tex=(i,src,mip)=>{const t=g.createTexture();g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,src);for(const k of[g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,k,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);if(mip){g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR)}else g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR)};
 const lo=document.createElement("canvas");lo.width=lo.height=128;const lx=lo.getContext("2d");lx.imageSmoothingQuality="high";lx.drawImage(ship,0,0,128,128);
 const wp=document.createElement("canvas"),wx=wp.getContext("2d",{willReadFrequently:true});wp.width=256;wp.height=256;wx.fillStyle="#000";wx.fillRect(0,0,256,256);
 tex(0,im);tex(1,ship);tex(2,lo,1);tex(3,wp);["ice","pic","soft","wipe"].forEach((n,i)=>g.uniform1i(U(n),i));
 g.uniform2f(U("isz"),im.naturalWidth,im.naturalHeight/2);g.uniform2f(U("psz"),ship.naturalWidth,ship.naturalHeight);
 let W,H,run=0,last=0,wet=0,mx=.7,my=.2,tx=.7,ty=.2,seen=true,dirty=true;
 const size=()=>{const d=Math.min(small?2:1.5,devicePixelRatio||1);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;g.viewport(0,0,cv.width,cv.height);g.uniform2f(U("res"),W,H);g.uniform1f(U("ph"),phone.matches?1:0);g.uniform1f(U("tt"),($("h1").getBoundingClientRect().top-cv.getBoundingClientRect().top)/H);const o=phone.matches?[.5,.3]:[.7,.5];g.uniform2f(U("off"),o[0],o[1]);dirty=true;kick()};
 const frame=t=>{run=0;const dt=Math.min(.05,(t-last)/1000||0);last=t;const df=want-now;if(Math.abs(df)>.05)now+=still?df:df*Math.min(1,dt*3.2);else now=want;mx+=(tx-mx)*Math.min(1,dt*6);my+=(ty-my)*Math.min(1,dt*6);
  if(wet>0){wet-=dt;wx.globalAlpha=cl(dt*(.12+(40-now)/50*.42),.004,1);wx.fillStyle="#000";wx.fillRect(0,0,256,256);wx.globalAlpha=1;if(wet<=0)wx.fillRect(0,0,256,256);g.activeTexture(g.TEXTURE3);g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,wp)}
  const k=(40-now)/50;g.uniform1f(U("cold"),k<=0?-.4:.10+Math.pow(k,.85)*1.0);g.uniform2f(U("mouse"),mx,my);g.drawArrays(g.TRIANGLES,0,3);say();
  if(seen&&(now!==want||wet>0||Math.abs(tx-mx)+Math.abs(ty-my)>.002))kick()};
 kick=()=>{if(!run){run=1;if(performance.now()-last>120)last=performance.now();requestAnimationFrame(frame)}};
 let lp=null;sec.addEventListener("pointermove",e=>{const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;tx=x;ty=y;if(e.target.closest("input,a")){lp=null;kick();return}
  const R=(phone.matches?46:62),rx=R/W*256,ry=R/H*256;const pts=lp?Math.min(40,Math.ceil(Math.hypot((x-lp[0])*W,(y-lp[1])*H)/12)):1;for(let i=1;i<=pts;i++){const a=lp?lp[0]+(x-lp[0])*i/pts:x,b=lp?lp[1]+(y-lp[1])*i/pts:y;wx.save();wx.translate(a*256,b*256);wx.scale(rx,ry);const q=wx.createRadialGradient(0,0,.25,0,0,1);q.addColorStop(0,"rgba(255,255,255,.75)");q.addColorStop(1,"rgba(255,255,255,0)");wx.fillStyle=q;wx.fillRect(-1,-1,2,2);wx.restore()}lp=[x,y];wet=12;kick()});
 sec.addEventListener("pointerleave",()=>lp=null);sec.addEventListener("pointerup",e=>{if(e.pointerType!=="mouse")lp=null});sec.addEventListener("pointercancel",()=>lp=null);
 new IntersectionObserver(([e])=>{seen=e.isIntersecting;if(seen)kick()}).observe(cv);new ResizeObserver(()=>{if(cv.clientWidth!==W||Math.abs(cv.clientHeight-H)>70)size()}).observe(cv);
 size();sec.classList.add("gl");if(temp.value==="40"){want=8;temp.value=8;if(still)now=8}kick();
})().catch(e=>console.warn(e));
temp.addEventListener("input",()=>{want=+temp.value;if(!sec.classList.contains("gl")){now=want;say()}kick()});say();

/* ---- 11,000 positions, one for one ---- */
const rk=$("#rack"),q=rk.getContext("2d"),pal=$("#pal"),num=$("#num"),ask=$("#ask"),MAX=11000;let N=1,vn=1,cells=[],rw,rh,rr=0,dpr,ROWS,COLS,CW=1.18,CH=1.3;
const lay=()=>{dpr=Math.min(2,devicePixelRatio||1);rw=rk.clientWidth;rh=rk.clientHeight;rk.width=rw*dpr;rk.height=rh*dpr;const asp=rw/rh;ROWS=Math.max(1,Math.round(Math.sqrt(MAX/asp*CW/CH)));COLS=Math.ceil(MAX/ROWS);cells=[];for(let c=0;c<COLS;c++)for(let r=0;r<ROWS;r++)cells.push([c,r,Math.max((c+1)/COLS,(r+1)/ROWS)+((c*7+r*13)%11)*1e-6]);cells.sort((a,b)=>a[2]-b[2]);cells.length=MAX};
const pallet=(x,y,s,k,full)=>{const w=s,h=s*1.08;if(s<9){q.fillStyle=full?(k%5===0?"#ffffff":k%3?"#bfe3f7":"#9fcfea"):"#2a3c66";q.fillRect(x,y-h,w,h);return}
 q.strokeStyle="#4a628c";q.lineWidth=Math.max(1,s*.022);q.beginPath();q.moveTo(x-s*.09,y-h*1.12);q.lineTo(x-s*.09,y+s*.02);q.stroke();q.fillStyle="#c9321c";q.fillRect(x-s*.09,y,s*1.18,Math.max(1.5,s*.045));if(!full)return;
 const ph=s*.13;q.fillStyle="#c79a62";q.fillRect(x,y-ph,w,ph*.32);q.fillRect(x,y-ph*.28,w,ph*.28);for(let i=0;i<3;i++)q.fillRect(x+i*w*.42,y-ph,w*.16,ph);
 const bh=(h-ph)/4;for(let r=0;r<4;r++)for(let c=0;c<3;c++){q.fillStyle=(r*3+c+k)%4===0?"#ffffff":(r+c+k)%2?"#dbeefa":"#bfe0f3";const g1=Math.max(.5,s*.008);q.fillRect(x+c*w/3+g1,y-ph-(r+1)*bh+g1,w/3-2*g1,bh-2*g1);if(s>70){q.fillStyle="#8fbbd6";q.fillRect(x+(c+.33)*w/3,y-ph-(r+1)*bh+g1,w*.11,bh*.2);q.fillRect(x+(c+.14)*w/3,y-ph-r*bh-bh*.24,w*.12,bh*.07)}}
 if(s>40){const gr=q.createLinearGradient(x,0,x+w,0);gr.addColorStop(0,"rgba(255,255,255,.0)");gr.addColorStop(.3,"rgba(255,255,255,.42)");gr.addColorStop(.42,"rgba(255,255,255,.04)");gr.addColorStop(1,"rgba(23,38,74,.16)");q.fillStyle=gr;q.fillRect(x,y-h,w,h-ph)}};
const drawR=()=>{rr=0;const L=Math.log(vn),Lt=Math.log(N);vn=still||Math.abs(L-Lt)<.004?N:Math.exp(L+(Lt-L)*.16);const n=Math.round(vn);q.setTransform(dpr,0,0,dpr,0,0);q.clearRect(0,0,rw,rh);
 const ex=cells[Math.max(0,n-1)][2],f=cl(ex*1.0,0,1),vc=Math.max(COLS*f*(1+.35*(1-f)),phone.matches?2.1:4.2),vr=Math.max(ROWS*f*(1+.35*(1-f)),1.22),s=Math.min(rw/(vc*CW),rh/(vr*CH)),x0=s*.12,y0=rh-Math.max(3,s*.06);
 for(let i=0;i<MAX;i++){const c=cells[i],x=x0+c[0]*CW*s,y=y0-c[1]*CH*s;if(x>rw||y<-s*.2)continue;pallet(x,y,s,c[0]*3+c[1]*5,i<n)}
 num.textContent=n.toLocaleString("en-US");$("#unit").textContent=n===1?"pallet":"pallets";if(vn!==N)go()};
const go=()=>{if(!rr)rr=requestAnimationFrame(drawR)};
const nice=v=>v<30?Math.round(v):v<200?Math.round(v/5)*5:v<2000?Math.round(v/50)*50:v>10700?MAX:Math.round(v/250)*250;
pal.addEventListener("input",()=>{N=cl(nice(Math.exp(pal.value/1000*Math.log(MAX))),1,MAX);pal.style.setProperty("--p",pal.value/10+"%");const t=N.toLocaleString("en-US")+(N===1?" pallet":" pallets");ask.textContent="Ask about "+t;pal.setAttribute("aria-valuetext",t);go()});
ask.onclick=()=>{$("#msg").value=`I have ${N.toLocaleString("en-US")} ${N===1?"pallet":"pallets"} to keep cold. The product is `};
new ResizeObserver(()=>{if(rk.clientWidth!==rw||Math.abs(rk.clientHeight-rh)>70){lay();go()}}).observe(rk);
let played=still;new IntersectionObserver(([e],o)=>{if(e.isIntersecting&&!played){played=1;o.disconnect();if(pal.value==="0"){pal.value=395;pal.dispatchEvent(new Event("input"))}}},{threshold:.6}).observe(rk);

/* ---- menus and services ---- */
const menu=$("#menu"),bg=$(".burger");bg.onclick=()=>{const o=menu.classList.toggle("on");bg.setAttribute("aria-expanded",o)};
const subs=[...document.querySelectorAll(".sub")],shut=k=>subs.forEach(s=>{if(s!==k){s.classList.remove("on");s.children[1].setAttribute("aria-expanded",false)}});
subs.forEach(s=>s.children[1].onclick=()=>{shut(s);s.children[1].setAttribute("aria-expanded",s.classList.toggle("on"))});
const closeAll=()=>{shut();menu.classList.remove("on");bg.setAttribute("aria-expanded",false)};
document.addEventListener("click",e=>{const a=e.target.closest("a");if(a&&a.hasAttribute("data-x")){e.preventDefault();return}if(a&&a.closest("#menu"))closeAll();else if(!e.target.closest("header"))closeAll()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeAll()});
const tabs=[...document.querySelectorAll("[role=tab]")],pick=(n,f)=>tabs.forEach((t,i)=>{const on=i===n;t.setAttribute("aria-selected",on);t.tabIndex=on?0:-1;$("#p"+i).hidden=!on;if(on&&f)t.focus()});
tabs.forEach((t,i)=>{t.onclick=()=>{pick(i);if(phone.matches)$(".panels").scrollIntoView({behavior:still?"auto":"smooth",block:"start"})};t.onkeydown=e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();pick((i+d+tabs.length)%tabs.length,1)}}});
document.querySelectorAll("[data-s]").forEach(a=>a.addEventListener("click",()=>pick(+a.dataset.s)));
document.querySelectorAll("[data-ask]").forEach(a=>a.addEventListener("click",()=>$("#subj").value=a.dataset.ask));

/* ---- export and import ---- */
const S={out:["Going out",[["Arrive by truck or rail","CSX rail service, full truckload and cross docking."],["Blast freeze","From one pallet up, with several start and finish times."],["Inspect and stamp","USDA inspectors on site, export stamping and labeling."],["Hold","Cooler or freezer, −10 to 40 degrees."],["Load the container","Export papers prepared here, reefers plugged in while they wait."]]],
in:["Coming in",[["Off the ship","We are already on terminal."],["Unload the container","Container drayage and hand unloading."],["Clear customs","Customs approved, bonded warehouse."],["Hold","Cooler or freezer, −10 to 40 degrees."],["Out by road or rail","Orders staged and wrapped, near I-40, I-95 and US 17, 74, 76 and 421."]]]};
const steps=$("#steps"),put=(k,a)=>{$("#wayh").textContent=S[k][0];steps.className="";steps.innerHTML=S[k][1].map((s,i)=>`<li style="--i:${i}"><b>${s[0]}</b>${s[1]}</li>`).join("");steps.style.setProperty("--from",k==="in"?"28px":"-28px");if(a){void steps.offsetWidth;steps.className="sw"}document.querySelectorAll("[data-w]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.w===k))};
document.querySelectorAll("[data-w]").forEach(b=>b.onclick=()=>put(b.dataset.w,1));put("out");
$("#form").addEventListener("submit",e=>{e.preventDefault();$("#ok").textContent="This is a design preview. Please contact Port of Wilmington Cold Storage at 910-726-1174."});
})();
