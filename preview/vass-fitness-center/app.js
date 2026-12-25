(()=>{'use strict';
const $=s=>document.querySelector(s),RM=matchMedia('(prefers-reduced-motion: reduce)'),G={"bar":[516,687,1133,293],"p45n":[1198,680,296,422],"s45n":[1057,984,612,266],"p45f":[493,590,249,269],"s45f":[406,799,429,110],"p25n":[1236,730,228,320],"s25n":[1108,998,501,250],"p25f":[524,622,191,204],"s25f":[428,805,374,104],"p10n":[1272,778,161,224],"s10n":[1155,1009,449,217],"p10f":[554,652,134,144],"s10f":[458,812,313,89],"sbar":[426,797,1273,453],"P":[1.240099,-0.229035,-0.746377,-0.743893,-0.0,2.972951,-0.102817,-0.102475,-1.396893,-0.203327,-0.6626,-0.660395,-0.242033,-1.407944,2.456845,2.648336],"TOP":0.018,"R":0.225,"SLOT":0.69},W=2000,H=1250;
const hero=$('#hero'),scene=$('#scene'),fore=$('#fore'),iron=$('#iron'),shade=$('#shade'),how=$('#how'),out=$('#lb'),lift=$('#lift'),tally=$('#tally');
/* --- camera: same one the pictures were made with --- */
const P=G.P,Y0=G.TOP+G.R;
const pj=(x,y,z)=>{const w=P[3]*x+P[7]*y+P[11]*z+P[15];return[((P[0]*x+P[4]*y+P[8]*z+P[12])/w*.5+.5)*W,(.5-(P[1]*x+P[5]*y+P[9]*z+P[13])/w*.5)*H]};
const T={45:.052,25:.044,10:.032},CAP=.37,X0=1.125;
const basis=(x,y,a,b)=>{const e=.02,c=pj(x,y,0),p=pj(x+a[0]*e,y+a[1]*e,a[2]*e),q=pj(x+b[0]*e,y+b[1]*e,b[2]*e);return[c,[(p[0]-c[0])/e,(p[1]-c[1])/e],[(q[0]-c[0])/e,(q[1]-c[1])/e]]};
const affine=(A,B)=>{const[c,p,q]=A,[d,r,s]=B,D=p[0]*q[1]-q[0]*p[1],i=[q[1]/D,-q[0]/D,-p[1]/D,p[0]/D];const a=r[0]*i[0]+s[0]*i[2],c2=r[0]*i[1]+s[0]*i[3],b=r[1]*i[0]+s[1]*i[2],e=r[1]*i[1]+s[1]*i[3];return[a,b,c2,e,d[0]-a*c[0]-c2*c[1],d[1]-b*c[0]-e*c[1]]};
/* bar columns: where each column of the picture sits along the bar */
const bx=G.bar[0],bw=G.bar[2],col=new Float32Array(bw+1);{let x=-1.16;for(let i=0;i<=bw;i++){while(x<1.16&&pj(x,Y0,0)[0]<bx+i)x+=.0008;col[i]=x}}
const colOf=x=>Math.max(0,Math.min(bw,Math.round(pj(x,Y0,0)[0]-bx)));
/* --- pictures --- */
const im={},names=['bar','p45n','p45f','p25n','p25f','p10n','p10f','s45n','s45f','s25n','s25f','s10n','s10f','sbar'];
const load=(k,s)=>new Promise((r,j)=>{const i=k==='wall'?$('#wall'):new Image;i.onload=()=>{im[k]=i;(i.decode?i.decode():Promise.resolve()).then(r,r)};i.onerror=j;i.src=s});
/* --- state --- */
let pairs=[{lb:45,k:1}],h=0,vh=0,b=0,vb=0,jx=0,vjx=0,phase='rest',t0=0,hold=false,min=0,reps=0,ready=false,shake=0,dust=[],scale=1,ox=0,oy=0,dpr=1,raf=0,last=0,slow=0,frames=0;
const lbs=()=>45+2*pairs.filter(p=>!p.out).reduce((a,p)=>a+p.lb,0),sag=()=>.014+.085*(lbs()-45)/540;
const TOPH=.33;
const ease=t=>1-Math.pow(1-t,3);
const yb=x=>{const a=Math.abs(x),L=.7;return h+b*(1-Math.min(a,L)**2/(L*L))-(a>L?b*(a-L)*1.05:0)};
const dyOf=x=>{const v=yb(x);return Math.abs(x)>.6?Math.max(phase==='rest'||phase==='slack'?0:-.004,v):v};
function slots(){let x=G.SLOT;for(const p of pairs){p.x=x+T[p.lb]/2;x+=T[p.lb]*(p.out?ease(1-p.k):1)}}
function pos(p,s){const k=p.k>=1?1:p.k,x1=p.x,far=1.3;if(k>=1)return[p.x,0,1];
 if(k<.34){const q=k/.34;return[far-.06*q,.16*(1-q)*(1-q),q]}const q=(k-.34)/.66,e=q*q*(1.6-.6*q);return[far-.06+(x1-far+.06)*e,0,1]}
/* --- drawing, in picture coordinates --- */
const RX=300,RY=0,RW=1500,RH=1180;let g,sg;
function size(){const w=hero.clientWidth,m=w<=760,hh=hero.clientHeight;
 if(m){const r=$('.stagegap').getBoundingClientRect(),t=hero.getBoundingClientRect().top,span=1270;scale=Math.max(w/span,0);const gy=r.top-t,gh=r.height;scale=Math.min(scale,gh/560);ox=(w-1160*scale)/2-480*scale;ox=Math.min(0,ox);oy=gy+gh-1110*scale}
 else{scale=Math.max(w/W,hh/H);ox=(w-W*scale)*.5;oy=hh-H*scale;if(hh/w>.72)oy=(hh-H*scale)*.5}
 if(m&&W*scale+ox<w)scale=(w-ox)/W;
 scene.style.transform=fore.style.transform=`translate(${ox}px,${oy}px) scale(${scale})`;
 const d=Math.min(devicePixelRatio||1,1.6)*dpr*scale;for(const[c,k]of[[iron,Math.min(1,d)],[shade,.5]]){c.width=Math.round(RW*k);c.height=Math.round(RH*k);c.style.cssText=`left:${RX}px;top:${RY}px;width:${RW}px;height:${RH}px`;c.k=k}
 g=iron.getContext('2d');sg=shade.getContext('2d')}
const at=i=>{const x=col[Math.min(bw,i)],o=pj(x,Y0,0),v=pj(x+jx,Y0+dyOf(x),0);return[v[0]-o[0],v[1]-o[1]]};
function strip(i,e){while(i<e){const n=Math.min(8,e-i),p=at(i),q=at(i+n),k=(q[1]-p[1])/n,X=bx+i-RX+p[0];g.save();g.transform(1,k,0,1,0,-k*X);const w=Math.min(n+3,bw-i);g.drawImage(im.bar,i,0,w,G.bar[3],X,G.bar[1]+p[1],w,G.bar[3]);g.restore();i+=n}}
/* where the bar comes out of a plate, show it only inside the round hole */
function hub(x,r){const c=pj(x+jx,Y0+dyOf(x),0),e=.01,u=pj(x+jx,Y0+dyOf(x)+e,0),w=pj(x+jx,Y0+dyOf(x),e),A=[(u[0]-c[0])/e*r,(u[1]-c[1])/e*r],B=[(w[0]-c[0])/e*r,(w[1]-c[1])/e*r],m=Math.ceil(Math.hypot(A[0],B[0]))+2,i=colOf(x);
 g.save();g.beginPath();for(let t=0;t<40;t++){const f=t/20*Math.PI;g.lineTo(c[0]-RX+A[0]*Math.cos(f)+B[0]*Math.sin(f),c[1]+A[1]*Math.cos(f)+B[1]*Math.sin(f))}g.clip();g.fillStyle='#0e0e0f';g.fillRect(c[0]-RX-m,c[1]-60,m*2,120);strip(Math.max(0,i-m),Math.min(bw,i+m));g.restore()}
function bars(a,z){strip(colOf(a),colOf(z))}
function plate(p,s,base){const side=s>0?'n':'f',k='p'+p.lb+side,q=G[k],[x,up,al]=pos(p,s);if(al<=0)return;const X=s*(x+(p.kick||0)),d=dyOf(X)+up,bk=(b*2/.7)*.55*(phase==='rest'||phase==='slack'?.6:1)*-s;const c=Math.cos(bk),n=Math.sin(bk);
 const A=affine(basis(s*(G.SLOT+.09),Y0,[0,1,0],[0,0,1]),basis(X+(p.k>=1?jx:0),Y0+d,[-n,c,0],[0,0,1]));
 g.save();g.globalAlpha=al;const K=iron.k;g.transform(A[0],A[1],A[2],A[3],A[4]-RX*1,A[5]);
 g.drawImage(im[k],q[0],q[1],q[2],q[3]);g.restore()}
function stamp(k,s,x,hh,al){const q=G[k],x0=s*(G.SLOT+.09),z=1+hh*.9;const A=k==='sbar'?[1,0,0,1,0,hh*-10]:affine(basis(x0,G.TOP,[1,0,0],[0,0,1]),(()=>{const r=basis(s*x,G.TOP,[1,0,0],[0,0,1]);return[r[0],r[1].map(v=>v*z),r[2].map(v=>v*z)]})());
 sg.save();sg.globalAlpha=al;sg.transform(...A.slice(0,4),A[4],A[5]);sg.drawImage(im[k],q[0],q[1],q[2],q[3]);sg.restore()}
function draw(){if(!ready)return;slots();
 sg.setTransform(1,0,0,1,0,0);sg.globalCompositeOperation='source-over';sg.fillStyle='#fff';sg.fillRect(0,0,shade.width,shade.height);sg.globalCompositeOperation='darken';sg.setTransform(shade.k,0,0,shade.k,-RX*shade.k,-RY*shade.k);
 const f=Math.max(.3,1-h*1.9);stamp('sbar',0,0,h,f);for(const p of pairs){const[x,up,al]=pos(p);for(const s of[-1,1])stamp('s'+p.lb+(s>0?'n':'f'),s,x,h+up,f*al*(1-up*3))}
 g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,iron.width,iron.height);const sh=shake?Math.sin(last*.09)*shake:0;g.setTransform(iron.k,0,0,iron.k,0,(sh-RY)*iron.k);
 const L=pairs.map((p,i)=>({p,x:pos(p)[0]})).sort((a,c)=>c.x-a.x);let x=-1.16;
 for(const{p,x:c}of L){const z=-(c+T[p.lb]*.46);if(-c>-1.13)bars(x,Math.max(x,-c),0);plate(p,-1);if(c<1.08)hub(z,.0268);x=Math.max(x,z)}
 bars(x,G.SLOT*.99,0);x=G.SLOT*.99;
 for(const{p,x:c}of L.slice().reverse()){const z=c-T[p.lb]*.46;if(z>x)bars(x,Math.min(z,1.16));plate(p,1);if(z<1.08)hub(z,.0268);x=Math.max(x,z)}
 if(x<1.14)bars(x,1.16,0);
 for(const d of dust){const a=d.l/d.L;g.globalAlpha=.13*a*(1-(1-a)**6);const r=d.r*(1.9-a);const q=g.createRadialGradient(d.x-RX,d.y,0,d.x-RX,d.y,r);q.addColorStop(0,'#f4f0ea');q.addColorStop(1,'rgba(244,240,234,0)');g.fillStyle=q;g.fillRect(d.x-RX-r,d.y-r,r*2,r*2)}g.globalAlpha=1;
 scene.style.translate=shake?`0 ${(sh*.45).toFixed(2)}px`:'none'}
function puff(x,n){if(RM.matches)return;for(const s of x)for(let i=0;i<n;i++){const o=pj(s,G.TOP,.02+Math.random()*.12),L=500+Math.random()*700;dust.push({x:o[0]+(Math.random()-.5)*130,y:o[1]-4,vx:(Math.random()-.5)*.16,vy:-.02-Math.random()*.05,r:26+Math.random()*60,l:L,L})}}
/* --- motion --- */
function step(dt){const s=dt/1000,W1=(lbs()-45)/540;let live=false;
 for(const p of pairs){if(p.out){p.k-=dt/300;live=true}else if(p.k<1){const o=p.k;p.k=Math.min(1,p.k+dt/(p.lb===45?520:p.lb===25?440:380));live=true;if(p.k>=1&&o<1){vjx+=.0;vb-=.22*p.lb/45;shake=Math.max(shake,p.lb/45*7);puff([-(p.x),p.x],2);for(const q of pairs)if(q!==p&&q.k>=1)q.vk=(q.vk||0)-.18*p.lb/45}}
  if(p.vk||p.kick){p.vk=(p.vk||0)+(-900*(p.kick||0)-26*(p.vk||0))*s;p.kick=(p.kick||0)+p.vk*s;if(Math.abs(p.kick)+Math.abs(p.vk)*.01<.00005)p.kick=p.vk=0;else live=true}}
 pairs=pairs.filter(p=>!(p.out&&p.k<=0));
 let target=0;
 if(phase==='slack'){live=true;const d=170+520*W1,q=Math.min(1,(last-t0)/d);b=sag()*q*(2-q);vb=0;if(q>=1){phase='rise';t0=last}}
 else if(phase==='rise'){live=true;const d=430+1150*W1,q=Math.min(1,(last-t0)/d);const e=q<.5?2*q*q:1-2*(1-q)*(1-q);h=TOPH*e+(W1>.45&&q<1?Math.sin(last*.055)*.0035*W1:0);target=sag()*(1+.35*Math.cos(q*Math.PI));if(q>=1){h=TOPH;phase='top';t0=last;vb+=.35*W1+.05;chalk();say(lbs()+' lb, up. '+(hold?'Let go to drop it.':''))}}
 else if(phase==='top'){live=true;target=sag();h=TOPH+(W1>.45?Math.sin(last*.06)*.0026*W1:0);if(!hold&&last-t0>min||last-t0>9000){phase='drop';vh=0;hold=false;lift.classList.remove('on')}}
 else if(phase==='drop'){live=true;target=0;vh-=9.4*s;h+=vh*s;if(h<=0){h=0;const v=-vh;if(v>.55){vb-=v*(.55+W1*1.1)*.5;shake=Math.max(shake,v*(5+15*W1));puff([-.9,-.8,-.72,.72,.8,.9],4+Math.round(6*W1));vh=v*(.27-.12*W1)}else{vh=0;phase='rest';say('Down. '+lbs()+' lb on the bar.')}}}
 if(phase!=='slack'){vb+=((target-b)*1050-13*vb)*s;b+=vb*s;b=Math.max(-.075,b);if(Math.abs(b-target)+Math.abs(vb)*.02>.0002)live=true;else if(phase==='rest'){b=vb=0}}
 if(shake){shake*=Math.pow(.0009,s);if(shake<.15)shake=0;else live=true}
 for(const d of dust){d.l-=dt;d.x+=d.vx*dt;d.y+=d.vy*dt;d.vx*=.985}dust=dust.filter(d=>d.l>0);if(dust.length)live=true;return live}
function tick(t){let dt=last?t-last:16;if(dt>120)dt=16;last=t;frames++;if(dt>30)slow++;if(frames>=40){if(slow>16&&dpr>.7){dpr=Math.max(.7,dpr*.8);size()}slow=frames=0}
 let live=false;for(let r=dt;r>0;r-=8)live=step(Math.min(8,r))||live;draw();raf=live?requestAnimationFrame(tick):0;if(!live)last=0}
const wake=()=>{if(!raf&&ready){last=0;raf=requestAnimationFrame(tick)}};
const say=s=>{how.textContent=s};
function chalk(){reps++;const n=(reps-1)%15;if(!n&&reps>1)tally.textContent='';const gp=Math.floor(n/5),i=n%5,x=6+gp*66,w=()=>Math.random()*3-1.5,p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',i<4?`M${x+i*12+w()} ${4+w()}L${x+i*12+w()} ${42+w()}`:`M${x-7} ${33+w()}L${x+45} ${12+w()}`);tally.append(p)}
const each=()=>pairs.filter(p=>!p.out).map(p=>p.lb).join(' + ');
function count(){const v=lbs();out.textContent=v}
document.querySelectorAll('[data-lb]').forEach(z=>z.addEventListener('click',()=>{const lb=+z.dataset.lb;if(phase!=='rest'){say('Set it down first.');return}
 if(pairs.filter(p=>!p.out).reduce((a,p)=>a+T[p.lb],0)+T[lb]>CAP){say('The bar is full. Take one off or lift it.');return}
 pairs.push({lb,k:RM.matches?1:0});count();say('Each side: '+each()+' lb.');wake()}));
$('#off').addEventListener('click',()=>{if(phase!=='rest'){say('Set it down first.');return}const L=pairs.filter(p=>!p.out);if(L.length<2){say('One pair stays on.');return}const p=L[L.length-1];p.k=1;p.out=1;if(RM.matches)pairs=pairs.filter(q=>q!==p);count();say('Each side: '+each()+' lb.');wake()});
function pull(m){if(!ready||phase!=='rest')return;for(const p of pairs)if(!p.out)p.k=1;min=m;
 if(RM.matches){h=TOPH;b=sag();phase='rm';draw();chalk();say(lbs()+' lb, up.');setTimeout(()=>{const f=()=>{if(hold)return setTimeout(f,100);h=b=0;phase='rest';draw();say('Down. '+lbs()+' lb on the bar.')};f()},900);return}
 phase='slack';t0=performance.now();say('Pull.');wake();if(raf&&!last)last=t0}
const drop=()=>{hold=false;lift.classList.remove('on')};
let pd=false;
lift.addEventListener('pointerdown',e=>{if(e.button)return;pd=true;hold=true;lift.classList.add('on');try{lift.setPointerCapture(e.pointerId)}catch(_){}pull(450)});
for(const n of['pointerup','pointercancel','lostpointercapture'])lift.addEventListener(n,drop);
lift.addEventListener('contextmenu',e=>e.preventDefault());
lift.addEventListener('keydown',e=>{if((e.key===' '||e.key==='Enter')){e.preventDefault();if(e.repeat)return;pd=true;hold=true;lift.classList.add('on');pull(450)}});
lift.addEventListener('keyup',e=>{if(e.key===' '||e.key==='Enter')drop()});lift.addEventListener('blur',drop);
lift.addEventListener('click',()=>{if(!pd)pull(700);pd=false});
/* press the barbell itself */
const over=e=>{const r=hero.getBoundingClientRect(),x=(e.clientX-r.left-ox)/scale,y=(e.clientY-r.top-oy)/scale;return ready&&!e.target.closest('a,button,.rack,h1,nav')&&x>490&&x<1660&&y>560-(h>0?260:0)&&y<1110};
hero.addEventListener('click',e=>{if(over(e))pull(650)});hero.addEventListener('mousemove',e=>{hero.style.cursor=over(e)?'pointer':''});
Promise.all([load('wall','assets/wall.webp'),...names.map(k=>load(k,`assets/${k}.webp`))]).then(()=>{ready=true;size();draw();hero.classList.add('ready');
 if(!RM.matches)setTimeout(()=>{if(pairs.length===1&&phase==='rest'&&!reps){pairs.push({lb:45,k:0});count();wake()}},650);else{pairs.push({lb:45,k:1});count();draw()}}).catch(()=>{how.textContent='';document.querySelector('.rack').style.display='none'});
size();let rz;const re=()=>{size();draw()};addEventListener('resize',()=>{cancelAnimationFrame(rz);rz=requestAnimationFrame(re)});document.fonts&&document.fonts.ready.then(re);
/* --- weight stack --- */
const slabs=[...document.querySelectorAll('.slab')],pin=$('#pin'),view=$('#view'),pics=[...view.children],said=[...document.querySelectorAll('.said p')];let cur=0;
const pinY=i=>slabs[i].offsetTop+slabs[i].offsetHeight/2-22;const seat=()=>{pin.style.transform=`translateY(${pinY(cur)-22}px)`};
function pick(i,f){if(i!==cur){pics.forEach((p,k)=>{p.className=k===cur?'was':''});void view.offsetWidth;pics[i].className='now';said[cur].className='';said[i].className='now';cur=i;if(view.scrollWidth>view.clientWidth)view.scrollTo({left:0,behavior:RM.matches?'auto':'smooth'})}
 slabs.forEach((s,k)=>{s.classList.toggle('up',k<=i);s.setAttribute('aria-checked',k===i);s.tabIndex=k===i?0:-1});seat();if(f)slabs[i].focus({preventScroll:true})}
slabs.forEach((s,i)=>{s.addEventListener('click',()=>pick(i));s.addEventListener('keydown',e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();pick((i+d+3)%3,1)}})});
let dg=null;pin.addEventListener('pointerdown',e=>{dg=e.clientY;pin.classList.add('drag');pin.setPointerCapture(e.pointerId)});
pin.addEventListener('pointermove',e=>{if(dg===null)return;const lo=pinY(0)-22,hi=pinY(2)-22,y=Math.max(lo,Math.min(hi,pinY(cur)-22+e.clientY-dg));pin.style.transform=`translateY(${y}px)`;pin.v=y});
const rel=()=>{if(dg===null)return;dg=null;pin.classList.remove('drag');if(pin.v!=null){let bst=0,m=1e9;slabs.forEach((s,i)=>{const d=Math.abs(pinY(i)-22-pin.v);if(d<m){m=d;bst=i}});pin.v=null;pick(bst)}};pin.addEventListener('pointerup',rel);pin.addEventListener('pointercancel',rel);
seat();addEventListener('resize',seat);addEventListener('load',seat);
/* --- small things --- */
$('#dim').addEventListener('click',e=>{const d=$('#team').classList.toggle('dark');e.currentTarget.setAttribute('aria-pressed',d);e.currentTarget.textContent=d?'Lights back on':'Dim the lights'});
document.addEventListener('click',e=>{const a=e.target.closest('[data-x]');if(a)e.preventDefault()});
const mb=$('.mb'),nav=$('#menu');const mo=o=>{nav.classList.toggle('open',o);mb.setAttribute('aria-expanded',o)};mb.addEventListener('click',()=>mo(!nav.classList.contains('open')));addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){mo(false);mb.focus()}});document.addEventListener('click',e=>{if(!e.target.closest('.mb,nav'))mo(false)});
})();
