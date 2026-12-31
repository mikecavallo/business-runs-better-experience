// The sheet: holes are cut out of a mask, the shop photograph is drawn only where the mask is open.
(()=>{
const $=s=>document.querySelector(s),cv=$('.field'),X=cv.getContext('2d'),disc=$('.disc'),what=$('.what'),run=$('.run'),turret=$('.turret');
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const T=[
 {n:'Punching',s:'round',i:'v-punch',at:[.12,.12],z:1.32,t:'Two Amada EMK3612 M2. 60" x 120" with no reposition, and 30 tons of punching force.'},
 {n:'Laser',s:'slot',i:'v-laser',at:[.4,.6],t:'Amada 4000 watt fiber laser. 60" x 120", up to 1" thick.'},
 {n:'Stamping',s:'square',i:'v-stamp',at:[.4,.45],t:'Nine presses and up to 200 tons of pressure, for consistent high volume production.'},
 {n:'Forming',s:'hex',i:'v-form',at:[.6,.5],t:'Thirteen press brakes, holding bends to plus or minus half a degree.'},
 {n:'Welding',s:'star',i:'v-weld',at:[.55,.45],t:'A robotic welding cell, with MIG, TIG and resistance spot welders.'},
 {n:'Inspection',s:'diamond',i:'v-inspect',at:[.4,.6],t:'A 3-dimensional laser inspection system, the Amada FabriVISION.'}];
function shape(c,k,x,y,r){
 if(k=='round'){c.moveTo(x+r,y);c.arc(x,y,r,0,7);return}
 if(k=='slot'){const w=r*.98,h=r*.62;c.roundRect(x-w*1.02,y-h,w*2.04,h*2,h);return}
 if(k=='square'){const a=r*.86;c.rect(x-a,y-a,a*2,a*2);return}
 const n=k=='hex'?6:k=='star'?10:4;for(let i=0;i<n;i++){const a=-Math.PI/2+i*2*Math.PI/n,q=k=='star'?(i%2?r*.55:r*1.14):k=='diamond'?r*1.1:r*1.04;c[i?'lineTo':'moveTo'](x+Math.cos(a)*q,y+Math.sin(a)*q)}c.closePath()}
let W=0,H=0,D=1,P=44,R=18,holes=[],cur=0,mask=document.createElement('canvas'),rim=document.createElement('canvas'),M=mask.getContext('2d'),Q=rim.getContext('2d'),spr,slugs=[],state='open',raf=0,hover=null,prog=null,t0=0,last=0,mode='';
const img=T.map(()=>null);
function load(i){if(img[i])return img[i];const m=new Image;m.src='assets/'+T[i].i+'.webp';m.onload=()=>{if(i==cur)paint()};return img[i]=m}
function sprite(){ // the cut edge of one hole: shade under the top lip, bright lower lip, burnished edge
 const z=Math.ceil(P*1.5),c=document.createElement('canvas');c.width=c.height=z*D;const g=c.getContext('2d');g.scale(D,D);const m=z/2,k=T[cur].s,th=Math.max(2,P*.075);
 g.save();g.beginPath();shape(g,k,m,m,R);g.clip();
 g.fillStyle='rgba(9,15,28,.62)';g.beginPath();g.rect(0,0,z,z);shape(g,k,m,m+th,R);g.fill('evenodd');
 g.strokeStyle='rgba(9,15,28,.35)';g.lineWidth=th*1.6;g.beginPath();shape(g,k,m,m+th*.5,R);g.stroke();
 g.fillStyle='rgba(255,255,255,.75)';g.beginPath();g.rect(0,0,z,z);shape(g,k,m,m-th*.45,R);g.fill('evenodd');g.restore();
 g.strokeStyle='rgba(70,82,98,.55)';g.lineWidth=.8;g.beginPath();shape(g,k,m,m,R+.4);g.stroke();
 g.save();g.beginPath();g.rect(0,m,z,m);g.clip();g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=1.200;g.beginPath();shape(g,k,m,m+.8,R+1);g.stroke();g.restore();
 spr=c;spr.z=z}
function lay(){
 const b=cv.getBoundingClientRect();if(!b.width)return;W=b.width;H=b.height;D=Math.min(devicePixelRatio||1,W*H>420000?1.5:2);
 for(const c of [cv,mask,rim]){c.width=Math.round(W*D);c.height=Math.round(H*D)}
 const small=innerWidth<=860,k=T[cur].s,tb=turret.getBoundingClientRect(),tx=tb.left-b.left+tb.width/2,ty=tb.top-b.top+tb.height/2,tr=tb.width/2;
 P=small?27:k=='star'?46:42;const nx=Math.floor(W/P),px=W/nx,flat=k=='square'||k=='diamond',py=flat?px:px*(k=='slot'?.7:.87),ny=Math.floor(H/py);
 R=px*(k=='slot'?.43:k=='square'?.44:k=='diamond'?.62:k=='star'?.5:.41);const oy=(H-(ny-1)*py)/2,old=new Map(holes.map(h=>[h.c+','+h.r,h.o]));holes=[];
 for(let r=0;r<ny;r++)for(let c=0;c<nx*(k=='diamond'?1:1);c++){const st=!flat&&r%2;if(st&&c==nx-1)continue;const x=px*(c+.5)+(st?px/2:0),y=oy+r*py;if(Math.hypot(x-tx,y-ty)<tr+R+7)continue;holes.push({c,r,x,y,o:0,i:0})}
 if(k=='diamond'){const e=[];for(const h of holes){const x=h.x+px/2,y=h.y+py/2;if(x<W-px*.4&&y<H-py*.4&&Math.hypot(x-tx,y-ty)>=tr+R+7)e.push({c:h.c+.5,r:h.r+.5,x,y,o:0,i:0})}holes.push(...e);holes.forEach(h=>{});R=px*.33}
 P=px;sprite();return old}
function part(){ // how the page starts: most of the program run, the last corner left for the visitor
 for(const h of holes)if(h.x/W*.62+(1-h.y/H)*.38>.36+.05*Math.sin(h.r*1.7))h.o=1;}
function redraw(){M.setTransform(D,0,0,D,0,0);M.clearRect(0,0,W,H);Q.setTransform(D,0,0,D,0,0);Q.clearRect(0,0,W,H);M.fillStyle='#000';M.beginPath();for(const h of holes)if(h.o){shape(M,T[cur].s,h.x,h.y,R);Q.drawImage(spr,h.x-spr.z/2,h.y-spr.z/2,spr.z,spr.z)}M.fill()}
function cut(h){h.o=1;M.beginPath();shape(M,T[cur].s,h.x,h.y,R);M.fill();Q.drawImage(spr,h.x-spr.z/2,h.y-spr.z/2,spr.z,spr.z);if(!still&&slugs.length<60)slugs.push({x:h.x,y:h.y,v:20+Math.random()*50,a:0,w:(Math.random()-.5)*7,s:1})}
let grow=0,fade=1;
function paint(){
 X.setTransform(D,0,0,D,0,0);X.globalCompositeOperation='source-over';X.clearRect(0,0,W,H);
 const m=img[cur];
 X.fillStyle='#1b2433';X.fillRect(0,0,W,H);
 if(m&&m.complete&&m.naturalWidth){const s=Math.max(W/m.naturalWidth,H/m.naturalHeight)*(T[cur].z||1),w=m.naturalWidth*s,h=m.naturalHeight*s;X.drawImage(m,(W-w)*T[cur].at[0],(H-h)*T[cur].at[1],w,h)}
 for(const g of slugs){X.save();X.translate(g.x,g.y);X.rotate(g.a);X.scale(g.s,g.s*(.35+.65*Math.abs(Math.cos(g.a*1.3))));X.beginPath();shape(X,T[cur].s,0,0,R);X.fillStyle='#c3cad1';X.fill();X.strokeStyle='#5d6978';X.lineWidth=1.500;X.stroke();X.restore()}
 X.globalCompositeOperation='destination-in';
 if(grow!=0){M.setTransform(D,0,0,D,0,0);M.clearRect(0,0,W,H);M.beginPath();for(const h of holes)if(h.o){const q=R*h.i;if(q>.3)shape(M,T[cur].s,h.x,h.y,q)}M.fill()}
 if(state=='done')X.drawImage(edge(),0,0,W,H);else X.drawImage(mask,0,0,W,H);
 X.globalCompositeOperation='source-over';
 if(fade>0){X.globalAlpha=fade;X.drawImage(rim,0,0,W,H);
  X.fillStyle='rgba(19,34,63,.5)';for(const h of holes)if(!h.o){X.beginPath();X.arc(h.x,h.y,1.300,0,7);X.fill()}X.globalAlpha=1}
 if(state=='done'){X.strokeStyle='rgba(19,34,63,.4)';X.lineWidth=1.500;}
 if(hover&&state=='open'){X.strokeStyle='#bb1d2b';X.lineWidth=2.500;X.beginPath();shape(X,T[cur].s,hover.x,hover.y,R+3);X.stroke()}
}
let ec=null;function edge(){ // the finished opening, a clean rectangle that steps round the turret
 if(ec&&ec.w==W&&ec.h==H)return ec.c;const c=document.createElement('canvas');c.width=cv.width;c.height=cv.height;const g=c.getContext('2d');g.scale(D,D);g.beginPath();g.roundRect(0,0,W,H,innerWidth<=860?0:6);g.fill();const b=cv.getBoundingClientRect(),t=turret.getBoundingClientRect();g.globalCompositeOperation='destination-out';g.beginPath();g.arc(t.left-b.left+t.width/2,t.top-b.top+t.height/2,t.width/2+9,0,7);g.fill();ec={c,w:W,h:H};return c}
function tick(t){
 const dt=Math.min(.04,(t-last)/1000||.016);last=t;let busy=false;
 if(prog){const n=Math.floor((t-prog.t)/prog.ms*prog.q.length);while(prog.k<Math.min(n,prog.q.length)){const h=prog.q[prog.k++];if(!h.o)cut(h);hover=h}if(prog.k>=prog.q.length){prog=null;hover=null}busy=true}
 for(const g of slugs){g.v+=1500*dt;g.y+=g.v*dt;g.a+=g.w*dt;g.s=Math.max(.55,g.s-dt*.55)}slugs=slugs.filter(g=>g.y<H+40);if(slugs.length)busy=true;
 if(state=='open'&&!prog&&!slugs.length&&holes.length&&holes.every(h=>h.o)){state='wait';t0=t}
 if(state=='wait'){busy=true;if(t-t0>420){state='grow';t0=t;grow=1}}
 if(state=='grow'){busy=true;let all=true;const cx=W*.5,cy=H*.5;for(const h of holes){const q=(t-t0-Math.hypot(h.x-cx,h.y-cy)*.7)/420,e=q<=0?0:q>=1?1:1-Math.pow(1-q,3);if(q<1)all=false;h.i=1+e*1.7}fade=Math.max(0,1-(t-t0)/380);if(all){state='done';grow=0;fade=0;label()}}
 if(state=='shut'){busy=true;const q=Math.min(1,(t-t0)/300);const e=1-Math.pow(1-q,3);for(const h of holes)h.i=(shutFrom)*(1-e);fade=0;if(q>=1){state='open';grow=0;fade=1;begin()}}
 paint();if(busy)raf=requestAnimationFrame(tick);else raf=0}
const go=()=>{if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}};
let shutFrom=1,next=0;
function begin(){cur=next;load(cur);slugs=[];hover=null;lay();holes.forEach(h=>h.o=0);redraw();paint();label()}
function label(){const d=state=='done';run.textContent=d?'Turn to the next tool':'Run the program'}
function tell(){const s=T[next];what.classList.add('swap');setTimeout(()=>{what.firstElementChild.textContent=s.n;what.lastElementChild.textContent=s.t;what.classList.remove('swap')},still?0:180)}
let ang=0;
function pick(i,focus){
 if(i==next&&state!='done'){if(focus)B[i].focus();return}
 const d=((i-next)%6+9)%6-3;next=i;load(i);ang-=d*60;disc.style.transform=`rotate(${ang}deg)`;B.forEach((b,k)=>{b.setAttribute('aria-checked',k==i);b.tabIndex=k==i?0:-1});if(focus)B[i].focus();tell();prog=null;slugs=[];hover=null;
 if(still){state='open';grow=0;fade=1;begin();return}
 shutFrom=state=='done'||state=='grow'?2.7:1;if(state=='done')holes.forEach(h=>h.o=1);state='shut';grow=1;t0=performance.now();go()}
function program(){
 if(state=='done'){pick((next+1)%6);return}if(state!='open'||prog)return;
 const q=holes.filter(h=>!h.o).sort((a,b)=>a.r-b.r||(Math.floor(a.r)%2?b.x-a.x:a.x-b.x));if(!q.length)return;
 if(still){q.forEach(cut);state='done';fade=0;label();paint();return}
 prog={q,k:0,t:performance.now(),ms:Math.max(700,q.length*7)};go()}
// turret drawing
const NS='http://www.w3.org/2000/svg';
function path(k,r){const p=[];const rec={moveTo:(x,y)=>p.push('M'+x.toFixed(1)+' '+y.toFixed(1)),lineTo:(x,y)=>p.push('L'+x.toFixed(1)+' '+y.toFixed(1)),closePath:()=>p.push('Z'),arc:(x,y,q)=>{p.length=0;p.push(`M${x-q} ${y}a${q} ${q} 0 1 0 ${2*q} 0a${q} ${q} 0 1 0 ${-2*q} 0`)},rect:(x,y,w,h)=>p.push(`M${x} ${y}h${w}v${h}h${-w}Z`),roundRect:(x,y,w,h,q)=>p.push(`M${x+q} ${y}h${w-2*q}a${q} ${q} 0 0 1 0 ${2*q}h${-(w-2*q)}a${q} ${q} 0 0 1 0 ${-2*q}Z`)};shape(rec,k,0,0,r);return p.join('')}
let bolts='';for(let i=0;i<6;i++){const a=(i*60+30)*Math.PI/180;bolts+=`<circle cx="${Math.sin(a)*104}" cy="${-Math.cos(a)*104}" r="6.500" fill="#7d8996"/><circle cx="${Math.sin(a)*104}" cy="${-Math.cos(a)*104}" r="3" fill="#26303c"/>`}
let labs='';T.forEach((s,i)=>{labs+=`<g transform="rotate(${i*60})"><path id="arc${i}" d="M-72 -123A142.500 142.500 0 0 1 72 -123" fill="none"/><text class="lab" text-anchor="middle"><textPath href="#arc${i}" startOffset="50%">${s.n}</textPath></text></g>`});
disc.innerHTML=`<svg class="wheel" viewBox="-158 -158 316 316" aria-hidden="true"><defs><radialGradient id="tg" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#5c6875"/><stop offset=".6" stop-color="#3d4854"/><stop offset="1" stop-color="#2b343f"/></radialGradient><linearGradient id="hg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eef1f3"/><stop offset="1" stop-color="#8f9aa6"/></linearGradient></defs><circle r="157" fill="url(#tg)"/><circle r="156" fill="none" stroke="#8a96a3" stroke-width="1.500"/><circle r="46" fill="url(#hg)"/><circle r="30" fill="none" stroke="#6f7b89" stroke-width="1.500"/><circle r="12" fill="#26303c"/>${bolts}${labs}</svg>`;
const B=T.map((s,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('role','radio');b.setAttribute('aria-label',s.n);b.setAttribute('aria-checked',i==0);b.tabIndex=i?-1:0;b.innerHTML=`<svg viewBox="-42 -42 84 84" aria-hidden="true"><circle class="cup" r="33"/><circle r="33" fill="none" stroke="#a9b3be" stroke-width="2"/><path class="tip" d="${path(s.s,19)}"/></svg>`;disc.append(b);b.onclick=()=>pick(i,true);return b});
function seat(){const r=turret.offsetWidth*(82/316);B.forEach((b,i)=>{b.style.transform=`rotate(${i*60}deg) translateY(${-r}px)`})}
disc.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(d){e.preventDefault();pick((next+d+6)%6,true)}});
run.onclick=program;
let down=false,px0=0,py0=0;
const at=e=>{const b=cv.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};
function near(x,y){let b=null,m=P*1.2;for(const h of holes){const d=Math.hypot(h.x-x,h.y-y);if(d<m){m=d;b=h}}return b}
function hit(x,y){let n=0;for(const h of holes)if(!h.o&&Math.hypot(h.x-x,h.y-y)<P*1.15){cut(h);n++}if(n)go()}
cv.addEventListener('pointerdown',e=>{if(state!='open'||prog)return;down=true;[px0,py0]=at(e);try{cv.setPointerCapture(e.pointerId)}catch(_){}hit(px0,py0)});
cv.addEventListener('pointermove',e=>{if(state!='open'||prog)return;const[x,y]=at(e);if(down){const n=Math.ceil(Math.hypot(x-px0,y-py0)/(P*.6))||1;for(let i=1;i<=n;i++)hit(px0+(x-px0)*i/n,py0+(y-py0)*i/n);px0=x;py0=y}const h=e.pointerType=='mouse'?near(x,y):null;if(h!=hover){hover=h;if(!raf)paint()}});
for(const n of ['pointerup','pointercancel','lostpointercapture'])cv.addEventListener(n,()=>down=false);
cv.addEventListener('pointerleave',()=>{if(hover&&!prog){hover=null;if(!raf)paint()}});
function first(){seat();ec=null;const o=holes.length&&state!='shut'?state:null;const cnt=holes.filter(h=>h.o).length/(holes.length||1);lay();if(o=='done'||o=='grow'||o=='wait'){holes.forEach(h=>h.o=1);state='done';fade=0;grow=0}else{state='open';fade=1;grow=0;prog=null;if(cur==0||cnt>.3)part()}redraw();paint();label()}
what.firstElementChild.textContent=T[0].n;what.lastElementChild.textContent=T[0].t;load(0);first();
let ow=innerWidth;addEventListener('resize',()=>{if(innerWidth==ow&&innerWidth<=860)return;ow=innerWidth;first()});
if(document.fonts)document.fonts.ready.then(()=>{const b=cv.getBoundingClientRect();if(Math.abs(b.height-H)>1||Math.abs(b.width-W)>1)first()});
addEventListener('load',()=>setTimeout(()=>T.forEach((_,i)=>load(i)),1200));
})();
