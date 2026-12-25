(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],RM=matchMedia("(prefers-reduced-motion:reduce)").matches;
const list=$$("#list button"),qs=$$("#qs button"),names=list.map(b=>b.textContent),say=$("#say"),tag=$("#tag"),go=$("#go"),msg=$("#form textarea");
const cv=$("#street"),g=cv.getContext("2d"),lc=$("#lens"),lg=lc.getContext("2d");
const S=window.SCENE,picks=new Set,open=Array(20).fill(0);let art,cur=-1,q=0,qT=0;
// what the visitor picked goes into the message
let wrote="";
function sync(){const a=[...picks].map(i=>names[i]);list.forEach((b,i)=>b.setAttribute("aria-pressed",picks.has(i)));
 const t=a.length?"I would like more information about: "+a.join(", ")+".":"";if(msg.value===wrote)msg.value=t;else if(wrote&&msg.value.includes(wrote))msg.value=msg.value.replace(wrote,t).trim();else if(t&&!wrote)msg.value=(msg.value+"\n\n"+t).trim();wrote=t;
 go.hidden=!a.length;go.textContent=a.length>1?`Ask about these ${a.length} services`:"Ask about this service"}
function toggle(i){picks.has(i)?picks.delete(i):picks.add(i);say.textContent=names[i]+(picks.has(i)?" added to your message.":" taken off your message.");sync()}
// ---- the street
let cw=0,ch=0,d=1,s=1,ox=0,oy=0,phone=false,L={x:0,y:0,vx:0,vy:0,r:100},T={x:0,y:0},user=false,seen=true,tour=0,tT=0,car=-300;
const TOUR=[[1,0],[16,1],[2,2],[0,3]];
const mid=i=>{const [x,y]=S.win(i);return[x+S.WW/2,y+S.WH/2]},px=(x,y)=>[ox+x*s,oy+y*s];
function size(){const b=cv.getBoundingClientRect();if(!b.width)return;cw=b.width;ch=b.height;d=Math.min(devicePixelRatio||1,2);cv.width=cw*d;cv.height=ch*d;phone=innerWidth<=900;
 if(phone){s=cw/724;ox=-778*s;oy=-15*s}else{s=ch/1000;ox=cw-1600*s;oy=0}
 L.r=phone?Math.min(96,cw*.235):Math.min(150,ch*.158);if(cur>=0&&!user)aim(cur,true)}
function aim(i,jump){const [x,y]=px(...mid(i));T.x=x;T.y=y;if(jump||RM){L.x=x;L.y=y}}
function at(x,y){const X=(x-ox)/s,Y=(y-oy)/s;for(let i=0;i<20;i++){const [a,b]=S.win(i);if(X>a-14&&X<a+S.WW+14&&Y>b-18&&Y<b+S.WH+18)return i}return -1}
function ask(n){q=n;qT=performance.now();qs.forEach((b,i)=>b.setAttribute("aria-current",i===n))}
const scene=(c,z,sx,sy,sw,sh,dx,dy,dw,dh)=>c.drawImage(z,sx,sy,sw,sh,dx,dy,dw,dh);
function layer(c,big){ // draws the whole street in scene units
 const z=big?art.truth:art.plain;if(ox>0&&!phone){const m=ox/s+2;c.save();c.scale(-1,1);c.drawImage(z,0,0,m*z.width/S.W,z.height,-1,0,m,S.H);c.restore()}
 c.drawImage(z,0,0,S.W,S.H);
 if(!big)open.forEach((o,i)=>{if(o<=.01)return;const [x,y]=S.win(i),h=S.WH*o,k=art.tk;c.drawImage(art.truth,x*k,(y+S.WH-h)*k,S.WW*k,h*k,x,y+S.WH-h,S.WW,h)});
 // billboard
 const t=RM?1:Math.min(1,(performance.now()-qT)/500),str=qs[q].textContent,w=c;w.save();w.beginPath();w.rect(898,40,484,122);w.clip();w.fillStyle="#FFF3D0";w.fillRect(898,40,484,122);w.fillStyle="#10242B";w.textAlign="center";w.textBaseline="middle";w.font="800 48px Rokkitt,Rockwell,Georgia,serif";
 const words=str.split(" ");let a=str,b="";if(w.measureText(str).width>440){const n=Math.ceil(words.length/2);a=words.slice(0,n).join(" ");b=words.slice(n).join(" ")}
 const off=(1-(1-Math.pow(1-t,3)))*130;w.fillText(a,1140,(b?80:104)+off);if(b)w.fillText(b,1140,128+off);w.restore();
 // a car goes by
 c.save();c.translate(car,900);c.fillStyle="#C9402F";c.beginPath();c.moveTo(0,46);c.lineTo(4,26);c.quadraticCurveTo(30,22,44,4);c.lineTo(96,4);c.quadraticCurveTo(112,8,126,24);c.lineTo(158,30);c.lineTo(162,46);c.closePath();c.fill();c.fillStyle=big?"#FFE3A0":"#0B2028";c.beginPath();c.moveTo(38,24);c.lineTo(52,9);c.lineTo(70,9);c.lineTo(70,24);c.moveTo(76,24);c.lineTo(76,9);c.lineTo(94,9);c.lineTo(112,24);c.fill();
 c.fillStyle="#111";for(const x of[34,128]){c.beginPath();c.arc(x,47,14,0,7);c.fill()}c.fillStyle="#C9CFDA";for(const x of[34,128]){c.beginPath();c.arc(x,47,6,0,7);c.fill()}
 const f=c.createLinearGradient(160,0,330,0);f.addColorStop(0,"rgba(255,230,160,.6)");f.addColorStop(1,"rgba(255,230,160,0)");c.fillStyle=f;c.beginPath();c.moveTo(160,32);c.lineTo(330,18);c.lineTo(330,66);c.lineTo(160,42);c.fill();
 if(big){c.strokeStyle="#46E08A";c.lineWidth=3;const u=(performance.now()%1400)/1400;c.globalAlpha=1-u;c.beginPath();c.arc(80,-8,8+u*34,0,7);c.stroke();c.globalAlpha=1;c.fillStyle="#46E08A";c.beginPath();c.arc(80,-8,6,0,7);c.fill()}c.restore()}
let off;
function draw(){g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,cw,ch);g.save();g.translate(ox,oy);g.scale(s,s);layer(g,false);g.restore();
 const R=L.r,M=phone?1.9:1.75,D=Math.ceil(R*2*d*1.27);off=off||document.createElement("canvas");if(off.width!==D){off.width=off.height=D}
 const o=off.getContext("2d");o.setTransform(1,0,0,1,0,0);o.clearRect(0,0,D,D);o.save();o.translate(D/2,D/2);o.scale(d*M,d*M);o.translate(-L.x,-L.y);o.translate(ox,oy);o.scale(s,s);layer(o,true);o.restore();
 // shadow and handle
 const an=.86,hx=Math.cos(an),hy=Math.sin(an),HL=R*1.05;g.save();g.lineCap="round";g.globalAlpha=.35;g.fillStyle="#04141A";g.beginPath();g.ellipse(L.x+10,L.y+16,R*1.08,R*1.08,0,0,7);g.fill();g.globalAlpha=1;
 g.strokeStyle="#D9A62B";g.lineWidth=R*.13;g.beginPath();g.moveTo(L.x+hx*R,L.y+hy*R);g.lineTo(L.x+hx*(R*1.26),L.y+hy*(R*1.26));g.stroke();g.strokeStyle="#111";g.lineWidth=R*.23;g.beginPath();g.moveTo(L.x+hx*R*1.36,L.y+hy*R*1.36);g.lineTo(L.x+hx*(R+HL),L.y+hy*(R+HL));g.stroke();g.strokeStyle="rgba(255,255,255,.22)";g.lineWidth=R*.04;g.beginPath();g.moveTo(L.x+hx*R*1.4+R*.05,L.y+hy*R*1.4-R*.05);g.lineTo(L.x+hx*(R+HL*.95)+R*.05,L.y+hy*(R+HL*.95)-R*.05);g.stroke();
 // glass: rings squeezed toward the rim, like a real lens
 g.save();g.beginPath();g.arc(L.x,L.y,R,0,7);g.clip();for(let k=44;k>=0;k--){const f=k/44,h=D/2/d*(1-.2*f*f);if(k<44){g.beginPath();g.arc(L.x,L.y,R*(.4+.6*f),0,7);g.clip()}g.drawImage(off,L.x-h,L.y-h,h*2,h*2)}g.restore();
 const gl=g.createRadialGradient(L.x-R*.3,L.y-R*.4,R*.1,L.x,L.y,R);gl.addColorStop(0,"rgba(255,255,255,.10)");gl.addColorStop(.75,"rgba(255,255,255,0)");gl.addColorStop(1,"rgba(4,20,26,.42)");g.fillStyle=gl;g.beginPath();g.arc(L.x,L.y,R,0,7);g.fill();
 g.strokeStyle="#D9A62B";g.lineWidth=R*.115;g.beginPath();g.arc(L.x,L.y,R,0,7);g.stroke();g.strokeStyle="#7A5310";g.lineWidth=1.5;for(const r of[R*.945,R*1.055]){g.beginPath();g.arc(L.x,L.y,r,0,7);g.stroke()}
 g.strokeStyle="#FFE9A8";g.lineWidth=R*.03;g.beginPath();g.arc(L.x,L.y,R*1.01,3.5,4.9);g.stroke();g.strokeStyle="rgba(255,255,255,.55)";g.lineWidth=R*.05;g.beginPath();g.arc(L.x,L.y,R*.8,3.55,4.25);g.stroke();g.restore();
 const i=at(L.x,L.y);if(i>=0){if(tag.dataset.i!=i){tag.dataset.i=i;tag.textContent=names[i]}const w=tag.offsetWidth,up=L.y-R*1.1-38,lo=i<5||up<4,x=Math.max(8,Math.min(cw-w-8,lo?L.x+R*.25-w:L.x-w/2));tag.style.transform=`translate(${x}px,${lo?L.y+R*1.14:up}px)`}tag.classList.toggle("on",i>=0)}
let last=0;function loop(t){const dt=Math.min(.05,(t-last)/1000||.016);last=t;let more=!RM;
 if(!user&&!RM&&t-tT>2600){tT=t;const [w,n]=TOUR[tour++%TOUR.length];cur=w;aim(w);if(n!=null)ask(n)}
 if(RM){L.x=T.x;L.y=T.y;car=250}else{const k=user?260:46,c=user?30:12.5;for(const a of"xy"){L["v"+a]+=((T[a]-L[a])*k-L["v"+a]*c)*dt;L[a]+=L["v"+a]*dt}car+=dt*150;if(car>2300)car=-420}
 open.forEach((o,i)=>{const w=picks.has(i)?1:0;open[i]=RM?w:o+(w-o)*Math.min(1,dt*7);if(Math.abs(w-open[i])>.01)more=true});
 draw();if(seen&&more)requestAnimationFrame(loop);else run=false}
let run=false;const kick=()=>{if(art&&!run&&seen){run=true;last=performance.now();requestAnimationFrame(loop)}};
const pt=e=>{const b=cv.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};let down=null;
const take=()=>{if(!user){user=true;L.vx=L.vy=0}};
cv.addEventListener("pointermove",e=>{if(!art||e.pointerType!=="mouse"&&!down)return;take();[T.x,T.y]=pt(e);cur=at(T.x,T.y);kick()});
cv.addEventListener("pointerdown",e=>{if(!art)return;const [x,y]=pt(e);down={x,y,was:e.pointerType==="mouse"||at(x,y)===at(T.x,T.y)&&user};take();T.x=x;T.y=y;kick()});
addEventListener("pointerup",e=>{if(!down)return;const [x,y]=pt(e);if(Math.hypot(x-down.x,y-down.y)<8){const i=at(x,y);if(i>=0){cur=i;if(e.pointerType!=="mouse")aim(i);if(down.was)toggle(i);else say.textContent=names[i]+". Tap again to add it to your message."}}down=null;kick()});addEventListener("pointercancel",()=>down=null);
cv.addEventListener("keydown",e=>{const m={ArrowRight:1,ArrowLeft:-1,ArrowDown:5,ArrowUp:-5}[e.key];if(m){e.preventDefault();take();cur=cur<0?0:(cur+m+20)%20;aim(cur);say.textContent=names[cur]+". Press Enter to add it to your message.";kick()}else if((e.key==="Enter"||e.key===" ")&&cur>=0){e.preventDefault();toggle(cur);kick()}});
qs.forEach((b,i)=>b.addEventListener("click",()=>{take();ask(i);cur=+b.dataset.w;aim(cur);say.textContent=names[cur]+(phone?". Tap":". Press")+" the window to add it to your message.";if(phone)$(".view").scrollIntoView({behavior:RM?"auto":"smooth",block:"center"});kick()}));
// ---- the round lens beside the services
let li=0,lz=1,lrun=false;
function lens(){if(!art)return;const N=760,R=290,C=310,k=art.tk,[x,y]=S.win(li);lg.clearRect(0,0,N,N);lg.lineCap="round";lg.strokeStyle="#111";lg.lineWidth=62;lg.beginPath();lg.moveTo(C+R*.86,C+R*.86);lg.lineTo(706,706);lg.stroke();lg.strokeStyle="#10242B";lg.lineWidth=36;lg.beginPath();lg.moveTo(C+R*.7,C+R*.7);lg.lineTo(C+R*.86,C+R*.86);lg.stroke();
 lg.save();lg.beginPath();lg.arc(C,C,R,0,7);lg.clip();lg.fillStyle="#10242B";lg.fillRect(0,0,N,N);const z=1+.35*(1-lz),w=132*z;lg.globalAlpha=.25+.75*lz;lg.imageSmoothingQuality="high";lg.drawImage(art.truth,(x+52-w/2)*k,(y+60-w/2)*k,w*k,w*k,C-R,C-R,R*2,R*2);lg.restore();
 const e=lg.createRadialGradient(C,C,R*.7,C,C,R);e.addColorStop(0,"rgba(16,36,43,0)");e.addColorStop(1,"rgba(16,36,43,.4)");lg.fillStyle=e;lg.beginPath();lg.arc(C,C,R,0,7);lg.fill();lg.strokeStyle="#111";lg.lineWidth=30;lg.beginPath();lg.arc(C,C,R,0,7);lg.stroke();lg.strokeStyle="rgba(255,255,255,.7)";lg.lineWidth=13;lg.beginPath();lg.arc(C,C,R*.84,3.55,4.2);lg.stroke()}
function spin(){lz=RM?1:Math.min(1,lz+(1-lz)*.16+.004);lens();if(lz<1)requestAnimationFrame(spin);else lrun=false}
function show(i){if(i===li&&lz===1&&list[i].classList.contains("on"))return;li=i;lz=0;list.forEach((b,j)=>b.classList.toggle("on",j===i));if(!lrun){lrun=true;spin()}}
list.forEach((b,i)=>{b.addEventListener("pointerenter",e=>e.pointerType==="mouse"&&show(i));b.addEventListener("focus",()=>show(i));b.addEventListener("click",()=>{show(i);toggle(i)})});
// ---- offices on the radar
const os=$$(".o"),ob=$$("#ofs button"),sw=$(".sweep"),off0=[394,651];let ang=40,held=null,near=false,mt=0;
const A=os.map(o=>{const [x,y]=o.getAttribute("transform").match(/[\d.]+/g).map(Number);return Math.hypot(x-off0[0],y-off0[1])<5?0:(Math.atan2(y-off0[1],x-off0[0])*180/Math.PI+450)%360});
ob.forEach((b,i)=>b.addEventListener("click",()=>{held=held===i?null:i;ob.forEach((c,j)=>c.setAttribute("aria-pressed",j===held));os.forEach((o,j)=>o.classList.toggle("on",j===held));if(held!=null&&RM){ang=A[i];radar(0,true)}}));
function radar(t,once){const dt=Math.min(.05,(t-mt)/1000||0);mt=t;if(!once)ang=(ang+dt*62)%360;sw.style.setProperty("--a",ang+"deg");os.forEach((o,i)=>{const g=(ang-A[i]+360)%360;o.style.setProperty("--p",Math.max(0,1-g/70).toFixed(3))});if(near&&!once)requestAnimationFrame(radar)}
new IntersectionObserver(e=>{const n=e[0].isIntersecting;if(n&&!near&&!RM){near=true;requestAnimationFrame(radar)}near=n&&!RM}).observe($(".radar"));radar(0,true);
$("#bush").innerHTML=S.watch();new IntersectionObserver(e=>$("#bush").classList.toggle("see",e[0].isIntersecting),{rootMargin:"0px 0px -22% 0px"}).observe($("#bush"));
// ---- page
const bg=$(".burger"),nv=$("#menu");bg.addEventListener("click",()=>bg.setAttribute("aria-expanded",nv.classList.toggle("open")));nv.addEventListener("click",()=>{nv.classList.remove("open");bg.setAttribute("aria-expanded",false)});
$("#form").addEventListener("submit",e=>{e.preventDefault();$("#ok").textContent="This is a design preview. Please contact East Coast Private Investigations at 910.341.0006."});
if(matchMedia("(max-width:900px)").matches)say.textContent="Slide the glass sideways or tap a window. Tap again to add it to your message.";
ask(0);list[0].classList.add("on");
S.paint(innerWidth<700?1.5:1.6).then(a=>{art=a;size();cur=1;aim(1);if(RM){L.x=T.x;L.y=T.y}else{L.x=phone?cw*.1:cw*.46;L.y=ch*.8;tT=performance.now();tour=1}lens();new ResizeObserver(()=>{size();kick()}).observe(cv);new IntersectionObserver(e=>{seen=e[0].isIntersecting;kick()}).observe(cv);kick();document.fonts&&document.fonts.ready.then(kick)});
})();
