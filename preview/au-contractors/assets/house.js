(()=>{"use strict";
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],still=matchMedia("(prefers-reduced-motion:reduce)").matches,phone=matchMedia("(max-width:900px)"),cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
/* page: menu, links that go nowhere, form, photo shelf */
const bg=$(".burger");bg.onclick=()=>{const o=bg.getAttribute("aria-expanded")!=="true";bg.setAttribute("aria-expanded",o);$("#menu").classList.toggle("on",o)};$$("#menu a").forEach(a=>a.addEventListener("click",()=>{bg.setAttribute("aria-expanded",false);$("#menu").classList.remove("on")}));
$("#form").addEventListener("submit",e=>{e.preventDefault();$("#ok").textContent="This is a design preview. Please contact AU Contractors, Inc. at (910) 352-4917."});
const shelf=$("#shelf"),dlg=$("#big");$$("#jump button").forEach((b,i)=>b.onclick=()=>shelf.scrollTo({left:$("#g"+i).offsetLeft-shelf.offsetLeft-(i?parseFloat(getComputedStyle(shelf).paddingLeft):0),behavior:still?"auto":"smooth"}));
const pics=$$("#shelf button"),bi=dlg.querySelector("img"),bt=dlg.querySelector("p");let pi=0;const show=i=>{pi=(i+pics.length)%pics.length;const m=pics[pi].firstChild;bi.src=m.src;bi.alt=m.alt;bi.width=m.getAttribute("width");bi.height=m.getAttribute("height");bt.textContent=m.alt};
let moved=0;pics.forEach((b,i)=>b.onclick=()=>{if(moved>6)return;show(i);dlg.showModal()});$("#prev").onclick=()=>show(pi-1);$("#next").onclick=()=>show(pi+1);$("#shut").onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target===dlg)dlg.close()};dlg.onkeydown=e=>{if(e.key==="ArrowLeft")show(pi-1);if(e.key==="ArrowRight")show(pi+1)};
{let d=null;shelf.addEventListener("pointerdown",e=>{moved=0;if(e.pointerType==="mouse")d=[e.clientX,shelf.scrollLeft]});addEventListener("pointermove",e=>{if(d){moved=Math.abs(e.clientX-d[0]);shelf.scrollLeft=d[1]-(e.clientX-d[0])}});addEventListener("pointerup",()=>d=null);shelf.addEventListener("dragstart",e=>e.preventDefault());
new IntersectionObserver(()=>{}).disconnect();shelf.addEventListener("scroll",()=>{let k=0;for(let i=0;i<4;i++)if($("#g"+i).offsetLeft-shelf.offsetLeft<shelf.scrollLeft+shelf.clientWidth*.5)k=i;$$("#jump button").forEach((b,i)=>b.setAttribute("aria-pressed",i===k))},{passive:true})}
/* picks go into the message */
const picks=new Set,ask=$("#ask"),msg=$("#form textarea");let own=false;msg.addEventListener("input",()=>own=true);
const sync=()=>{const l=[...picks];ask.hidden=!l.length;if(!own)msg.value=l.length?"I would like a free estimate for: "+l.join(", ")+".":"";ask.textContent=l.length>1?`Ask about these ${l.length} jobs`:"Ask about this job"};
/* ---------- matrices ---------- */
const mul=(a,b)=>{const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o};
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],norm=a=>{const l=Math.hypot(...a)||1;return[a[0]/l,a[1]/l,a[2]/l]};
const look=(e,t)=>{const z=norm(sub(e,t)),x=norm(cross([0,1,0],z)),y=cross(z,x);return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,e),-dot(y,e),-dot(z,e),1])};
const persp=(f,a,sx,sy)=>{const n=2,r=90,k=1/Math.tan(f/2);return new Float32Array([k/a,0,0,0,0,k,0,0,-sx,-sy,(r+n)/(n-r),-1,0,0,2*r*n/(n-r),0])};
const ortho=(s,n,f)=>new Float32Array([1/s,0,0,0,0,1/s,0,0,0,0,2/(n-f),0,0,0,(f+n)/(n-f),1]);
const hinge=(x,z,a)=>{const c=Math.cos(a),s=Math.sin(a);return new Float32Array([c,0,-s,0,0,1,0,0,s,0,c,0,x-c*x-s*z,0,z+s*x-c*z,1])};
const hex=h=>[1,3,5].map(i=>(parseInt(h.slice(i,i+2),16)/255)**2.2),tone=(c,k)=>c[0]<0?[c[0],c[1]*k,c[2]]:c.map(v=>v*k);
const C=Object.fromEntries(Object.entries({grass:"#6fae4c",soil:"#8a6647",ply:"#d9b27c",stud:"#c99a5f",conc:"#b9bcb8",white:"#fbfbf7",brick:"#a8523c",cop:"#d07a3e",shin:"#4c545c",metal:"#c3ccd2",ond:"#b23a2c",rub:"#23272b",cedar:"#c98f55",deck:"#b9804c",glass:"#7fb4cc",door:"#c8352b",oak:"#a9683a",tileA:"#e9eef0",tileB:"#4f6570",leaf:"#3f8a45",leaf2:"#57a04a",bark:"#6d5140",porc:"#ffffff",green:"#2f7a4f",ink:"#22303a",chrome:"#aeb9bf"}).map(([k,v])=>[k,hex(v)]));
const EXT=[-1,1,0],INT=[-2,1,0];
/* ---------- geometry ---------- */
let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
class Geo{constructor(){this.a=[];this.f=0;this.T=null}
 tri(p,q,r,c){if(this.T){p=this.T(p);q=this.T(q);r=this.T(r)}const n=norm(cross(sub(q,p),sub(r,p)));for(const v of[p,q,r])this.a.push(...v,...n,...c,this.f)}
 quad(p,q,r,s,c){this.tri(p,q,r,c);this.tri(p,r,s,c)}
 box(x,y,z,w,h,d,c,k=1){w/=2;d/=2;const b=[[x-w,y,z-d],[x+w,y,z-d],[x+w,y,z+d],[x-w,y,z+d]],t=[[x-w*k,y+h,z-d*k],[x+w*k,y+h,z-d*k],[x+w*k,y+h,z+d*k],[x-w*k,y+h,z+d*k]];this.quad(t[3],t[2],t[1],t[0],c);this.quad(b[0],b[1],b[2],b[3],c);for(let i=0;i<4;i++){const j=(i+1)%4;this.quad(b[j],b[i],t[i],t[j],c)}return this}
 bar(p,q,w,c,h=w){const d=norm(sub(q,p)),u=norm(cross(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),v=cross(u,d),k=(o,a,b)=>o.map((m,i)=>m+(u[i]*a*w+v[i]*b*h)/2),A=[[1,1],[-1,1],[-1,-1],[1,-1]];for(let i=0;i<4;i++){const j=(i+1)%4;this.quad(k(p,...A[i]),k(p,...A[j]),k(q,...A[j]),k(q,...A[i]),c)}this.quad(...A.map(a=>k(p,...a)),c);this.quad(...A.map(a=>k(q,...a)),c);return this}
 blob(x,y,z,r,c,n=9,m=6){const s=Array.from({length:(n+1)*(m+1)},(_,i)=>.88+rnd()*.24),P=(i,j)=>{const a=i%n/n*6.2832,b=j/m*3.1416,q=r*(j%m?s[j*(n+1)+i%n]:1);return[x+Math.sin(b)*Math.cos(a)*q,y+Math.cos(b)*q*.86,z+Math.sin(b)*Math.sin(a)*q]};for(let i=0;i<n;i++)for(let j=0;j<m;j++)this.quad(P(i,j),P(i+1,j),P(i+1,j+1),P(i,j+1),tone(c,.9+rnd()*.2));return this}
 /* wall in local space: u along, y up, w out; holes [u0,u1,y0,y1] */
 spans(u0,u1,y,hs){let S=[[u0,u1]];for(const h of hs)if(y>h[2]&&y<h[3])S=S.flatMap(([a,b])=>[[a,Math.min(b,h[0])],[Math.max(a,h[1]),b]].filter(q=>q[1]-q[0]>.01));return S}
 siding(u0,u1,y0,y1,hs,c,lim){const n=Math.round((y1-y0)/.2),d=(y1-y0)/n;for(let i=0;i<n;i++){const y=y0+i*d,l=lim?lim(y+d*.5):[u0,u1];if(l[1]<=l[0])continue;for(const[a,b]of this.spans(l[0],l[1],y+d/2,hs)){this.quad([a,y,.06],[b,y,.06],[b,y+d,.015],[a,y+d,.015],c);this.quad([a,y,.0],[b,y,.0],[b,y,.06],[a,y,.06],tone(c,.8))}}}
 flat(u0,u1,y0,y1,hs,w,c){const U=[u0,u1,...hs.flatMap(h=>[h[0],h[1]])].filter(v=>v>=u0&&v<=u1).sort((a,b)=>a-b),Y=[y0,y1,...hs.flatMap(h=>[h[2],h[3]])].filter(v=>v>=y0&&v<=y1).sort((a,b)=>a-b);for(let i=1;i<U.length;i++)for(let j=1;j<Y.length;j++){const a=U[i-1],b=U[i],e=Y[j-1],f=Y[j];if(b-a<.001||f-e<.001||hs.some(h=>(a+b)/2>h[0]&&(a+b)/2<h[1]&&(e+f)/2>h[2]&&(e+f)/2<h[3]))continue;this.quad([a,e,w],[b,e,w],[b,f,w],[a,f,w],c)}}
 lb(u0,u1,y0,y1,w0,w1,c){const p=[[u0,y0],[u1,y0],[u1,y1],[u0,y1]];this.quad(...p.map(q=>[...q,w1]),c);this.quad(...p.map(q=>[...q,w0]),c);for(let i=0;i<4;i++){const j=(i+1)%4;this.quad([...p[i],w0],[...p[j],w0],[...p[j],w1],[...p[i],w1],c)}}}
const LS=3.45/Math.cos(Math.atan(.62)),F=1,E=3.8,XL=-3.5,XR=5,Z=3,MID=.75,SL=.62,RG=E+SL*Z,OV=.45;
const TF=p=>[p[0],p[1],Z+p[2]],TB=p=>[p[0],p[1],-Z-p[2]],TR=p=>[XR+p[2],p[1],p[0]],TL=p=>[XL-p[2],p[1],p[0]],WF=p=>[p[0],p[1],1.8+p[2]],WL=p=>[-6.7-p[2],p[1],p[0]],WB=p=>[p[0],p[1],-2.2-p[2]];
const parts={};const G=(id,grp="S")=>{const k=id+"|"+grp;return parts[k]||(parts[k]=new Geo)};
const wF=[[-2.7,-1.7,1.95,3.2],[1.7,2.7,1.95,3.2],[3.3,4.3,1.95,3.2]],door=[-.45,.5,F,3.1],wB=[[-2.7,-1.8,2.2,3.15],[.4,1.8,1.9,3.2],[2.8,4.2,1.9,3.2]],fr=[-.85,.85,F,3.12],wW=[-5.9,-4.4,1.95,3.05],wS=[-.9,.5,1.95,3.05];
/* shell */
{const s=G("shell");s.box(0,-.32,.6,22,.32,14,C.grass);s.box(0,-1,.6,21.6,.7,13.6,C.soil,.97);
 for(let i=0;i<190;i++){const x=(rnd()-.5)*21,z=(rnd()-.5)*13+.6;if(x>-7&&x<9.5&&z>-3.4&&z<3.2)continue;const h=.09+rnd()*.13;s.box(x,0,z,.05,h,.05,tone(C.grass,.8+rnd()*.35),.2)}
 for(const x of[-3.3,.7,4.8])for(const z of[-2.8,2.8])s.box(x,0,z,.42,.8,.42,C.conc);for(const x of[-6.5])for(const z of[-2,1.6])s.box(x,0,z,.4,.8,.4,C.conc);
 s.box(.75,.78,0,8.6,.2,6.1,C.stud);s.box(-5.1,.78,-.2,3.25,.2,4.05,C.stud);s.box(.75,.96,0,8.4,.04,5.9,C.ply);
 for(let i=0;i<4;i++)s.box(.02,0,3.35+i*.32,1.5,.92-i*.23,.34,tone(C.conc,1.05));for(let i=0;i<4;i++)s.box(.02+(i%2)*.12,0,5.05+i*.68,1.15,.06,.5,tone(C.conc,1.1));
 s.T=TB;s.siding(XL,XR,F,E,wB,EXT);s.flat(XL,XR,F,E,wB,-.12,INT);
 s.T=TR;s.siding(-Z,Z,F,E,[fr],EXT);s.flat(-Z,Z,F,E,[fr],-.12,INT);s.siding(-Z,Z,E,RG,[],EXT,y=>{const h=(RG-y)/SL;return[-h,h]});
 s.T=TL;s.siding(-Z,Z,F,E,[],EXT);s.flat(-Z,Z,F,E,[],-.12,INT);s.siding(-Z,Z,E,RG,[],EXT,y=>{const h=(RG-y)/SL;return[-h,h]});
 s.T=WF;s.siding(-6.7,XL,F,3.5,[wW],EXT);s.T=WB;s.siding(-6.7,XL,F,3.5,[],EXT);s.T=WL;s.siding(-2.2,1.8,F,3.5,[wS],EXT);s.T=null;
 s.box(-5.15,3.5,-.2,3.5,.14,4.4,C.ply);s.box(-5.1,1,-.2,3,.02,3.8,C.ply);
 s.box(-.9,F,0,.12,2.78,5.8,INT);s.box(.75,E-.05,0,8.4,.05,5.9,C.white);
 for(const sg of[1,-1]){s.T=RT(sg);s.lb(XL-.35,XR+.35,0,LS,-.08,0,C.ply);for(let i=0;i<14;i++)s.lb(XL+.1+i*.64,XL+.18+i*.64,0,LS,-.2,-.08,C.stud);s.T=null}
 s.box(-1.7,4.4,-1.2,.95,2.35,.8,C.brick);for(let i=0;i<11;i++)s.box(-1.7,4.52+i*.2,-1.2,.965,.025,.815,tone(C.conc,.8));s.box(-1.7,6.72,-1.2,1.1,.12,.95,C.conc);s.box(-1.7,4.75,-1.2,1.08,.22,.94,C.cop,.94);
 /* sofa, rug, lamp */s.box(3.2,1.02,.5,2.6,.03,1.9,hex("#e7b74a"));s.box(3.3,1.12,-1.1,2.2,.38,.85,C.green);s.box(3.3,1.5,-1.44,2.2,.45,.2,C.green);for(const x of[2.15,4.45])s.box(x,1.12,-1.1,.2,.62,.85,C.green);s.box(1,1.02,-2.5,.05,1.5,.05,C.ink);s.box(1,2.45,-2.5,.5,.4,.5,hex("#ffe3a0"),.65);s.box(3.2,1.05,.55,1,.36,.6,C.oak);
 /* tree and bushes */s.bar([-9,0,-1.6],[-8.9,3.3,-1.6],.62,C.bark);s.bar([-8.9,3.1,-1.6],[-9.9,5,-2.1],.34,C.bark);s.bar([-8.9,3.1,-1.6],[-8,5,-1.9],.34,C.bark);s.bar([-8.9,3.1,-1.6],[-8.8,5.2,-.9],.3,C.bark);
 s.blob(-10,5.7,-2.3,1.35,C.leaf);s.blob(-7.9,5.8,-2.1,1.4,C.leaf2);s.blob(-8.9,6.7,-1.7,1.6,C.leaf2);s.blob(-8.9,5.6,-3,1.3,C.leaf);
 for(const[x,z,r]of[[-6.2,2.7,.5],[-5.2,2.75,.42],[-4.3,2.7,.5],[9.9,4.6,.6],[-10,5.6,.55]])s.blob(x,r*.7,z,r,rnd()>.5?C.leaf:C.leaf2,8,5)}
function RT(sg){const c=Math.cos(Math.atan(SL)),q=Math.sin(Math.atan(SL)),ye=E-OV*SL+.12,ze=Z+OV;return p=>[p[0],ye+p[1]*q+p[2]*c,sg*(ze-p[1]*c+p[2]*q)]}
/* front leaves */
for(const[g,a,b]of[["L",XL,MID],["R",MID,XR]]){const s=G("shell",g);s.T=TF;const h=[...wF,door];s.siding(a,b,F,E-.02,h,EXT);s.flat(a,b,F,E-.02,h,-.12,INT);s.lb(a,a+.02,F,E-.02,-.12,.03,INT);s.lb(b-.02,b,F,E-.02,-.12,.03,INT);if(g==="L"){s.lb(door[0]+.03,door[1]-.03,F+.03,3.07,-.06,0,C.door);for(const y of[1.25,2.15])for(const u of[-.32,.1])s.lb(u,u+.28,y,y+.68,0,.03,tone(C.door,.85));s.lb(.32,.4,1.95,2.03,0,.08,C.cop)}}
/* windows and trim */
const win=(g,T,h,f)=>{g.T=T;g.f=f;const[a,b,c,d]=h,m=(a+b)/2,n=(c+d)/2;g.lb(a,b,c,d,-.05,-.03,[-3,1,0]);for(const q of[[a,a+.07,c,d],[b-.07,b,c,d],[a,b,c,c+.07],[a,b,d-.07,d],[m-.025,m+.025,c,d],[a,b,n-.035,n+.035]])g.lb(...q,-.09,.02,C.white);g.T=null};
const cas=(g,T,h,f,sill=1)=>{g.T=T;g.f=f;const[a,b,c,d]=h,t=.13;for(const q of[[a-t,a,c,d+t],[b,b+t,c,d+t],[a-t-.05,b+t+.05,d,d+t+.05]])g.lb(...q,0,.1,C.white);if(sill)g.lb(a-t-.06,b+t+.06,c-.1,c,0,.15,C.white);for(const q of[[a-.1,a,c,d+.1],[b,b+.1,c,d+.1],[a-.1,b+.1,d,d+.1]])g.lb(...q,-.17,-.12,C.white);g.T=null};
win(G("win","L"),TF,wF[0],0);win(G("win","R"),TF,wF[1],.3);win(G("win","R"),TF,wF[2],.6);wB.forEach((h,i)=>win(G("win"),TB,h,i*.3));win(G("win"),WF,wW,.1);win(G("win"),WL,wS,.4);win(G("win"),TR,[fr[0],0,F,fr[3]],.7);win(G("win"),TR,[0,fr[1],F,fr[3]],1);
cas(G("trim","L"),TF,wF[0],0);cas(G("trim","L"),TF,door,.2,0);cas(G("trim","R"),TF,wF[1],.4);cas(G("trim","R"),TF,wF[2],.6);wB.forEach((h,i)=>cas(G("trim"),TB,h,i*.2));cas(G("trim"),WF,wW,.1);cas(G("trim"),WL,wS,.3);cas(G("trim"),TR,fr,.8,0);
{const t=G("trim");const post=(T,u,y1,f)=>{t.T=T;t.f=f;t.lb(u-.09,u+.09,F,y1,0,.11,C.white);t.T=null};for(const[T,u,y,f]of[[TR,Z-.04,E,.7],[TR,-Z+.04,E,.9],[TB,XR-.04,E,.9],[TB,XL+.04,E,.5],[WF,-6.66,3.5,0],[WL,1.76,3.5,0],[WL,-2.16,3.5,.2]])post(T,u,y,f);
 for(const g of["L","R"]){const q=G("trim",g);q.T=TF;q.f=.5;const u=g==="L"?XL+.05:XR-.05;q.lb(u-.09,u+.09,F,E-.02,0,.11,C.white);q.T=null}
 for(const sg of[1,-1]){t.T=RT(sg);for(const x of[XL-.36,XR+.36]){t.f=x>0?1:.4;t.lb(x-.035,x+.035,0,LS,-.24,.02,C.white)}t.f=.6;t.lb(XL-.36,XR+.36,-.05,0,-.24,.02,C.white);t.T=null}
 t.f=.2;t.box(-5.15,3.42,2.02,3.56,.24,.05,C.white);t.box(-6.92,3.42,-.2,.05,.24,4.45,C.white);t.T=TR;t.f=1;t.lb(-.3,.3,4.45,4.95,0,.09,C.white);t.lb(-.2,.2,4.52,4.88,.09,.1,C.conc);t.T=null;
 /* inside: base and crown */const run=(x,z,w,d,f)=>{t.f=f;t.box(x,F+.03,z,w,.17,d,C.white);t.box(x,E-.2,z,w,.15,d,C.white)};run(2.05,-2.84,5.7,.06,.3);run(-2.2,-2.84,2.5,.06,.2);run(4.84,-1.9,.06,2,.6);run(4.84,1.9,.06,2,.7);run(-.81,0,.06,5.7,.4);run(-3.34,.9,.06,3.8,.1)}
/* flooring, tile, bath */
{const f=G("floor");for(let r=0;r<26;r++){let x=-.82-rnd()*.9;f.f=r/26;while(x<4.85){const w=1+rnd()*1.1,a=Math.max(x,-.82),b=Math.min(x+w,4.86);if(b>a+.02)f.box((a+b)/2,F,-2.85+r*.222+.1,b-a-.015,.045,.21,tone(C.oak,.82+rnd()*.4));x+=w}}
 const t=G("tile");for(let i=0;i<6;i++)for(let j=0;j<14;j++){t.f=j/14*.6;t.box(-3.17+i*.42,F,-2.68+j*.42,.4,.04,.4,(i+j)%2?C.tileA:C.tileB)}for(let j=0;j<12;j++)for(let i=0;i<5;i++){t.f=.5+j/24;const o=j%2*.25;const a=Math.max(-3,-3+i*.5-o),b=Math.min(-.7,-3+i*.5-o+.48);t.box(-3.34,F+.1+j*.2,(a+b)/2,.04,.185,b-a,j===8?C.tileB:C.tileA)}
 for(let j=0;j<12;j++)for(let i=0;i<4;i++){const a=Math.max(-3.3,-3.3+i*.5-j%2*.25),b=Math.min(-1.55,-3.3+i*.5-j%2*.25+.48);if(F+.1+j*.2>2.05&&F+.1+j*.2<3.1&&b>-2.8&&a<-1.7)continue;if(b<=a)continue;t.f=.5+j/24;t.box((a+b)/2,F+.1+j*.2,-2.85,b-a,.185,.04,j===8?C.tileB:C.tileA)}
 const b=G("bath");b.f=0;b.box(-2.9,F+.04,-1.75,.86,.56,2,C.porc);b.box(-2.9,F+.605,-1.75,.62,.01,1.7,hex("#bcd6de"));b.box(-2.9,F+.6,-2.66,.05,.35,.05,C.chrome);b.box(-3.25,F+1,-1.9,.05,1.2,.05,C.chrome);b.box(-3.1,F+2.2,-1.9,.3,.05,.3,C.chrome);
 b.f=.5;b.box(-3,F+.04,.2,.5,.42,.4,C.porc,.9);b.box(-3,F+.46,.2,.62,.06,.46,C.porc);b.box(-3.24,F+.46,.2,.2,.5,.52,C.porc);b.f=1;b.box(-1.2,F+.04,-1.2,.55,.78,1.3,hex("#3f7f8c"));b.box(-1.2,F+.82,-1.2,.62,.07,1.4,C.porc);b.box(-1,F+1.1,-1.2,.05,1.05,1.1,[-3,1.25,0])}
/* four roofs */
{const sh=G("shingle"),me=G("metal"),on=G("ondura"),W=XR-XL+.76,x0=XL-.38;for(const sg of[1,-1]){sh.T=me.T=on.T=RT(sg);const n=13,d=(LS+.04)/n;for(let r=0;r<n;r++){let x=x0-(r%2?.27:0);while(x<x0+W-.01){const a=Math.max(x,x0),b=Math.min(x+.54,x0+W);sh.f=r/n*.85+(a-x0)/W*.15;const v=r*d-.05,c=tone(C.shin,.78+rnd()*.55);if(b-a>.03){sh.quad([a,v,.09],[b-.02,v,.09],[b-.02,v+d,.035],[a,v+d,.035],c);sh.quad([a,v,.01],[b-.02,v,.01],[b-.02,v,.09],[a,v,.09],tone(c,.5))}x+=.54}}
 const m=18,w=W/m;for(let i=0;i<m;i++){me.f=i/m;me.lb(x0+i*w,x0+(i+1)*w,-.06,LS,.02,.05,tone(C.metal,.97+(i%2)*.05));me.lb(x0+i*w-.025,x0+i*w+.025,-.06,LS,.05,.13,C.metal)}me.lb(x0+W-.03,x0+W+.02,-.06,LS,.05,.13,C.metal);
 const k=99,wv=W/k,wa=i=>.07+Math.sin(i*1.5708*.9)*.045;for(let i=0;i<k;i++)for(let j=0;j<2;j++){on.f=(Math.floor(i/11)/9*.7+j*.3);const a=x0+i*wv,b=a+wv,v0=j*LS/2-.06,v1=(j+1)*LS/2+.02,o=j*.012;on.quad([a,v0,wa(i)+o],[b,v0,wa(i+1)+o],[b,v1,wa(i+1)+o],[a,v1,wa(i)+o],C.ond)}
 }sh.T=me.T=on.T=null;const top=RG+.24;for(const[g,c]of[[sh,tone(C.shin,.9)],[me,C.metal],[on,tone(C.ond,.9)]]){g.f=1;g.bar([x0,top,0],[x0+W,top,0],.34,c,.07)}
 const ep=G("epdm");for(let i=0;i<4;i++){ep.f=i/3;ep.box(-5.15,3.64,-1.85+i*1.1,3.56,.035+i%2*.008,1.13,tone(C.rub,1+i*.12))}ep.f=1;ep.box(-5.15,3.64,2,3.6,.07,.06,C.metal);ep.box(-6.92,3.64,-.2,.06,.07,4.45,C.metal)}
/* gutters */
{const g=G("gutter"),y=E-OV*SL-.06;for(const s of[1,-1]){g.f=0;for(let i=0;i<6;i++){g.f=i/7;g.box(XL+.36+i*1.55-.03,y,s*(Z+OV+.1),1.55,.17,.17,tone(C.white,.97))}g.f=1;for(const x of[XL-.18,XR+.18]){g.bar([x,y+.05,s*(Z+OV+.08)],[x,y-.35,s*(Z+.1)],.11,C.white);g.bar([x,y-.3,s*(Z+.1)],[x,.12,s*(Z+.1)],.11,C.white);g.bar([x,.14,s*(Z+.1)],[x+Math.sign(x)*.4,.08,s*(Z+.35)],.11,C.white)}}}
/* deck, pergola, fence */
{const d=G("deck");for(const x of[5.4,7.2,9])for(const z of[-2.3,0,2.3]){d.f=0;d.box(x,0,z,.16,.7,.16,C.stud)}d.f=.1;for(const z of[-2.3,0,2.3])d.box(7.15,.66,z,4.1,.16,.08,C.stud);for(let i=0;i<20;i++){d.f=.15+i/20*.55;d.box(5.2+i*.205,.82,0,.19,.06,4.9,tone(C.deck,.9+rnd()*.22))}
 for(const z of[-2.4,2.4])for(let i=0;i<14;i++){d.f=.75+i/60;d.box(5.3+i*.29,.88,z,.06,.8,.06,C.deck)}d.f=1;for(const z of[-2.4,2.4])d.box(7.2,1.66,z,4.1,.07,.14,C.deck);for(let i=0;i<3;i++)d.box(9.45+i*.3,0,0,.32,.62-i*.2,2,C.deck);
 const p=G("pergola");for(const x of[5.7,8.8])for(const z of[-1.9,1.9]){p.f=0;p.box(x,.88,z,.2,2.6,.2,C.white)}p.f=.3;for(const z of[-1.9,1.9])for(const o of[-.1,.1])p.box(7.25,3.36,z+o,4.2,.24,.06,C.white);for(let i=0;i<13;i++){p.f=.4+i/20;p.box(5.4+i*.31,3.6,0,.07,.2,4.9,C.white)}for(let i=0;i<9;i++){p.f=1;p.box(7.25,3.8,-2.1+i*.525,4.3,.05,.05,C.white)}
 const f=G("fence");const pts=[];for(let z=3;z>-6;z-=.23)pts.push([-10.6,z,0]);for(let x=-10.6;x<10.6;x+=.23)pts.push([x,-6,1]);for(let z=-6;z<-2.2;z+=.23)pts.push([10.6,z,0]);pts.forEach(([x,z,a],i)=>{f.f=i/pts.length;f.box(x,.06,z,a?.2:.05,1.5+rnd()*.03,a?.05:.2,tone(C.cedar,.84+rnd()*.3));if(i%10===0)f.box(x,0,z,.14,1.72,.14,tone(C.cedar,.8));if(i%2===0)for(const y of[.4,1.25])f.box(x+(a?.23:.06),y,z+(a?.06:0),a?.5:.05,.09,a?.05:.5,tone(C.cedar,.75))})}
/* crawlspace */
{const c=G("crawl");for(let i=0;i<6;i++){c.f=i/6*.6;c.box(-2.65+i*1.4,.02,0,1.44,.03+i%2*.01,5.7,hex("#f3f6f7"))}for(const x of[-1.3,2.75])for(const z of[-2.8,0,2.8])for(let k=0;k<4;k++){c.f=.6+k*.12;c.box(x,.05+k*.185,z,.42,.175,.42,tone(C.conc,1+k%2*.08))}}
/* treehouse, from their photos */
{const t=G("more");t.f=0;for(const[x,z]of[[-10,.2],[-7.8,.2]])t.box(x,0,z,.16,2.4,.16,C.cedar);t.f=.15;for(let i=0;i<13;i++){t.f=.15+i/50;t.box(-10.1+i*.2,2.4,-.7,.19,.09,2.2,tone(C.cedar,.9+rnd()*.2))}t.f=.5;const T=(x,y,z)=>0;for(let i=0;i<7;i++){t.f=.45+i*.04;t.box(-8.9,2.5+i*.2,-.9,1.7,.19,1.4,tone(C.white,i%2?.96:1),.985)}t.f=.8;for(const x of[-9.3,-8.5]){t.box(x,3,-.19,.36,.5,.04,C.ink);t.box(x,2.96,-.18,.46,.06,.08,C.white);t.box(x,3.48,-.18,.46,.06,.08,C.white)}
 t.f=.9;for(const s of[1,-1])t.quad([-10,3.8,-.9+s*.95],[-7.8,3.8,-.9+s*.95],[-7.8,4.5,-.9],[-10,4.5,-.9],C.shin);for(const x of[-9.75,-8.05])t.tri([x,3.9,-1.6],[x,3.9,-.2],[x,4.42,-.9],C.white);t.f=1;for(let i=0;i<12;i++)t.box(-10.1+i*.21,2.5,.37,.05,.55,.05,C.cedar);t.box(-8.95,3.03,.37,2.4,.06,.1,C.cedar);for(const x of[-9.3,-8.8])t.bar([x,0,1.3],[x,2.5,.45],.07,C.cedar);for(let i=1;i<8;i++)t.box(-9.05,i*.31,1.3-i*.106,.5,.05,.07,C.cedar)}
/* ---------- shaders ---------- */
const VX=`uniform mat4 M;uniform float g;uniform vec3 dv;vec4 place(vec3 p,float f){float a=clamp(g*3.-f*2.,0.,1.),e=1.-pow(1.-a,3.);if(a<=0.)return vec4(0.,-1e4,0.,1.);return M*vec4(p,1.)+vec4(dv*(1.-e),0.);}`;
const V1=`#version 300 es
precision highp float;in vec3 p,n,c;in float f;uniform mat4 VP,LP;out vec3 N,K,W;out vec4 S;out vec3 L;${VX}
void main(){vec4 w=place(p,f);W=w.xyz;L=p;N=mat3(M)*n;K=c;S=LP*w;gl_Position=VP*w;}`;
const F1=`#version 300 es
precision highp float;in vec3 N,K,W,L;in vec4 S;out vec4 o;uniform highp sampler2DShadow sh;uniform vec3 eye,key,eA,eB,iA,iB;uniform float ew,iw;
float shade(float nl){vec3 q=S.xyz/S.w*.5+.5;if(q.x<0.||q.x>1.||q.y<0.||q.y>1.||q.z>1.)return 1.;float b=max(.0016*(1.-nl),.0006),s=0.;for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)s+=texture(sh,vec3(q.xy+vec2(i,j)/2048.,q.z-b));return s/9.;}
float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
void main(){vec3 v=normalize(eye-W),n=normalize(N);if(dot(n,v)<0.)n=-n;vec3 k=K;float gl=0.;
if(K.r<-2.5){k=mix(vec3(.12,.24,.32),vec3(.55,.75,.86),pow(1.-max(dot(n,v),0.),2.)*.7+.2+.12*step(.5,fract((L.x+L.z+L.y)*.35)))*K.g;gl=1.;}
else if(K.r<-1.5){float e=step(L.x+L.y*.25,mix(-4.5,6.6,iw));k=mix(iA,iB,e)*K.g;}
else if(K.r<0.){float e=step(L.x*.8-L.z*.35+L.y*.12,mix(-8.,7.,ew));k=mix(eA,eB,e)*K.g;}
k*=.97+.06*hs(floor(L.xz*9.)+floor(L.y*9.));
float nl=max(dot(n,key),0.),s=shade(nl);vec3 amb=mix(vec3(.36,.40,.34),vec3(.66,.78,.92),n.y*.5+.5);
vec3 c=k*(amb*.78+nl*s*vec3(1.34,1.24,1.02));c+=pow(max(dot(n,normalize(key+v)),0.),60.)*s*(.12+gl*.8);c=c/(1.+c*.16);o=vec4(pow(clamp(c,0.,1.),vec3(1./2.2)),1.);}`;
const VS=`#version 300 es
precision highp float;in vec3 p;in float f;uniform mat4 LP;${VX}
void main(){gl_Position=LP*place(p,f);}`,FS=`#version 300 es
precision mediump float;void main(){}`;
const cv=$("#house"),hero=$(".hero"),say=$("#say"),btn=Object.fromEntries($$("#trades [data-t]").map(b=>[b.dataset.t,b]));
const NAME=t=>btn[t].dataset.n||btn[t].textContent.trim();
let start;try{
const g=cv.getContext("webgl2",{antialias:true,alpha:true,premultipliedAlpha:true});if(!g)throw Error("no webgl2");
const prog=(v,f)=>{const P=g.createProgram();for(const[T,s]of[[g.VERTEX_SHADER,v],[g.FRAGMENT_SHADER,f]]){const x=g.createShader(T);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(x));g.attachShader(P,x)}["p","n","c","f"].forEach((a,i)=>g.bindAttribLocation(P,i,a));g.linkProgram(P);if(!g.getProgramParameter(P,g.LINK_STATUS))throw Error(g.getProgramInfoLog(P));const U={};return{P,u:n=>U[n]===undefined?U[n]=g.getUniformLocation(P,n):U[n]}};
const A=prog(V1,F1),D=prog(VS,FS),L=Object.entries(parts).map(([k,q])=>{const v=g.createVertexArray();g.bindVertexArray(v);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array(q.a),g.STATIC_DRAW);[3,3,3,1].reduce((o,s,i)=>{g.enableVertexAttribArray(i);g.vertexAttribPointer(i,s,g.FLOAT,false,40,o*4);return o+s},0);const[id,grp]=k.split("|");return{v,n:q.a.length/10,id,grp}});
const SZ=2048,tx=g.createTexture(),fb=g.createFramebuffer();g.bindTexture(g.TEXTURE_2D,tx);g.texStorage2D(g.TEXTURE_2D,1,g.DEPTH_COMPONENT24,SZ,SZ);for(const[k,x]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_COMPARE_MODE,g.COMPARE_REF_TO_TEXTURE]])g.texParameteri(g.TEXTURE_2D,k,x);g.bindFramebuffer(g.FRAMEBUFFER,fb);g.framebufferTexture2D(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.TEXTURE_2D,tx,0);g.drawBuffers([g.NONE]);
/* ---------- state ---------- */
const DV={floor:[0,.4,5],tile:[0,3,0],bath:[0,3.5,0],shingle:[0,3.2,0],metal:[0,1.2,3.4],ondura:[0,3,0],epdm:[0,2.5,0],gutter:[0,-1.6,1.2],win:[0,0,1.6],trim:[0,1.4,0],deck:[0,2.2,0],pergola:[0,3,0],fence:[0,-1.7,0],crawl:[-6,0,0],more:[0,3.4,0]};
const TIME={shingle:2,metal:1.8,ondura:1.8,epdm:1.2,floor:1.7,tile:1.8,bath:1.4,win:1.3,trim:1.5,gutter:1.3,deck:1.9,pergola:1.7,fence:2,crawl:1.5,more:2.2};
const EX=["#f1c04b","#7fb0c8","#f4f3ec","#8fb68c"].map(hex),IN=["#cfe0d2","#f3d9a4","#c3d7e6"].map(hex),RAW=hex("#c9c6bd");
const st={};for(const k in DV)st[k]=0;let ew=0,iw=0,eA=RAW,eB=EX[0],iA=RAW,iB=IN[0],ei=0,ii=0,roof="shingle";
const V={film:[.4,.2,1.08,0,1.9,0],home:[.46,.3,1.08,0,1.9,0],in:[-.05,.09,.72,.6,2.15,0],bath:[.05,.13,.54,-1.7,2.1,-.6],roof:[.42,.62,.8,.6,3.4,0],epdm:[-.5,.55,.62,-4.4,2.8,0],yard:[.86,.34,.8,4.6,1.5,0],low:[.24,.02,.56,.4,1.2,0],back:[.2,.42,1.09,0,1.2,0],tree:[-.42,.2,.56,-7,2.6,0]};
const VIEW={shingle:"roof",metal:"roof",ondura:"roof",epdm:"epdm",ext:"home",int:"in",trim:"home",fence:"back",floor:"in",tile:"bath",win:"home",pergola:"yard",deck:"yard",crawl:"low",bath:"bath",gutter:"home",more:"tree"};
let cam=[...V.film,1],to=[...V.film,1],open=1,oT=1,Y=0,YT=0,jobs=[],busy=true,W=1,H=1,q=1,last=0,auto=null,vis=true,run=false;
const wake=()=>{busy=true;if(!run&&vis){run=true;last=0;requestAnimationFrame(tick)}};
const go=(v,o)=>{const p=V[v][2]<1;to=[...V[v],p?0:1];oT=o;YT=0;hero.classList.toggle("play",p)};
const paint=(t,s=1.5)=>{if(t==="ext"){if(ew>=1){eA=eB;ei=(ei+1)%EX.length;eB=EX[ei]}ew=0;jobs.push({f:v=>ew=v,t:0,s})}else{if(iw>=1){iA=iB;ii=(ii+1)%IN.length;iB=IN[ii]}iw=0;jobs.push({f:v=>iw=v,t:0,s})}};
const work=(t,s)=>{jobs=jobs.filter(j=>j.k!==t);if(t==="ext"||t==="int"){jobs=jobs.filter(j=>{if(j.k)return 1;j.f(1)});return paint(t,s)}if(["shingle","metal","ondura"].includes(t)){for(const r of["shingle","metal","ondura"])if(r!==t&&st[r]>0){jobs=jobs.filter(j=>j.k!==r);jobs.push({k:r,f:v=>st[r]=1-v,t:0,s:.7})}roof=t}st[t]=0;jobs.push({k:t,f:v=>st[t]=v,t:0,s:s||TIME[t],d:["shingle","metal","ondura"].includes(t)&&!auto?.45:0})};
const lit=t=>$$("#trades .now").forEach(b=>b.classList.remove("now"))||btn[t]&&btn[t].classList.add("now");
const finish=()=>{auto&&auto.forEach(clearTimeout);auto=null;jobs.forEach(j=>j.f(1));jobs=[];for(const k in st)if(!["metal","ondura","more"].includes(k)||k===roof)st[k]=1;ew=iw=1;lit()};
const pick=t=>{const b=btn[t];if(auto)finish();if(b.getAttribute("aria-pressed")==="true"&&t!=="ext"&&t!=="int"){b.setAttribute("aria-pressed",false);picks.delete(NAME(t));say.textContent="Taken off your list: "+NAME(t)+".";sync();return}b.setAttribute("aria-pressed",true);picks.add(NAME(t));sync();lit(t);const inside=["int","floor","tile","bath"].includes(t);go(VIEW[t],inside?1:0);lab();if(still){work(t);jobs.forEach(j=>j.f(1));jobs=[];cam=[...to];open=oT}else work(t);say.textContent="Added to your list: "+NAME(t)+". "+(t==="ext"||t==="int"?"Press again for another color.":"Drag the house to look around.");wake()};
for(const t in btn)btn[t].onclick=()=>pick(t);
const door=$("#open");door.onclick=()=>{if(auto)finish();const o=oT<.5;go(o?"in":"home",o?1:0);if(still){cam=[...to];open=oT}lab();wake()};const lab=()=>door.textContent=oT>.5?"Close the house":"Open the house";
/* ---------- drawing ---------- */
const size=()=>{const d=Math.min(2,devicePixelRatio||1)*q;W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d};
const draw=()=>{const ph=phone.matches,a=W/H,f=.5,base=ph?Math.max(30,25/Math.min(a,1.15)):Math.max(37,52/Math.max(a,1)),d=base*cam[2],yaw=cam[0]+Y,el=cam[1],t=[cam[3],cam[4],cam[5]],e=[t[0]+Math.sin(yaw)*Math.cos(el)*d,t[1]+Math.sin(el)*d,t[2]+Math.cos(yaw)*Math.cos(el)*d];
 const VP=mul(persp(f,a,ph?0:.22*cam[6],ph?.02:a<1.15?-.47:-.16),look(e,t)),key=norm([.62,.86,.7]),LP=mul(ortho(13.5,10,80),look(key.map((v,i)=>v*45+(i===1?1:0)),[0,1,0])),ML=hinge(XL,Z,-open*2.05),MR=hinge(XR,Z,open*2.05),I=hinge(0,0,0);
 const all=P=>{for(const m of L){const s=m.id==="shell"?1:st[m.id];if(s<=0)continue;g.uniformMatrix4fv(P.u("M"),false,m.grp==="L"?ML:m.grp==="R"?MR:I);g.uniform1f(P.u("g"),s);g.uniform3fv(P.u("dv"),DV[m.id]||[0,0,0]);g.bindVertexArray(m.v);g.drawArrays(g.TRIANGLES,0,m.n)}};
 g.enable(g.DEPTH_TEST);g.bindFramebuffer(g.FRAMEBUFFER,fb);g.viewport(0,0,SZ,SZ);g.clear(g.DEPTH_BUFFER_BIT);g.useProgram(D.P);g.uniformMatrix4fv(D.u("LP"),false,LP);g.enable(g.POLYGON_OFFSET_FILL);g.polygonOffset(1.5,3);all(D);g.disable(g.POLYGON_OFFSET_FILL);
 g.bindFramebuffer(g.FRAMEBUFFER,null);g.viewport(0,0,cv.width,cv.height);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);g.useProgram(A.P);g.bindTexture(g.TEXTURE_2D,tx);g.uniformMatrix4fv(A.u("VP"),false,VP);g.uniformMatrix4fv(A.u("LP"),false,LP);for(const[k,v]of Object.entries({eye:e,key,eA,eB,iA,iB}))g.uniform3fv(A.u(k),v);g.uniform1f(A.u("ew"),ew);g.uniform1f(A.u("iw"),iw);all(A)};
let slow=0;const tick=n=>{const dt=last?Math.min(.05,(n-last)/1e3):.016;if(last&&n-last>45&&!/[?&]hq/.test(location.search)){if(++slow>14&&q>.6){q*=.8;slow=0;size()}}last=n;
 jobs=jobs.filter(j=>{if(j.d>0){j.d-=dt;return 1}j.t+=dt/j.s;j.f(cl(j.t));return j.t<1});const k=1-Math.exp(-dt*3.2);let m=0;for(let i=0;i<7;i++){const v=to[i]-cam[i];m+=Math.abs(v);cam[i]+=v*k}const y=YT-Y;Y+=y*(1-Math.exp(-dt*9));m+=Math.abs(y);const o=oT-open;open+=o*(1-Math.exp(-dt*3.6));m+=Math.abs(o);
 draw();if(vis&&(jobs.length||m>.002||auto||drag))requestAnimationFrame(tick);else run=false};
/* look around */
let drag=null;cv.addEventListener("pointerdown",e=>{drag=[e.clientX,YT];cv.setPointerCapture(e.pointerId);wake()});cv.addEventListener("pointermove",e=>{if(drag){YT=drag[1]-(e.clientX-drag[0])*.0075;wake()}});for(const e of["pointerup","pointercancel"])cv.addEventListener(e,()=>drag=null);
cv.addEventListener("keydown",e=>{const d={ArrowLeft:.2,ArrowRight:-.2}[e.key];if(d){e.preventDefault();YT+=d;if(still)Y=YT;wake()}});
new ResizeObserver(()=>{size();draw()}).observe(cv);new IntersectionObserver(([e])=>{vis=e.isIntersecting;if(vis)wake()}).observe(cv);
/* the house builds itself once */
size();if(still){finish();cam=[...V.home,1];to=[...cam];open=oT=0;lab();say.textContent="Press a trade to see the job. Drag the house to look around.";draw()}
else{const Q=[[.25,"crawl",.9],[.5,"floor",1.3],[1,"tile",1.3],[1.6,"int",1.1],[1.9,"bath",1],[3,"",0],[3.5,"ext",1.4],[4,"win",1],[4.4,"trim",1.2],[4.9,"shingle",1.6],[5.5,"epdm",.9],[6,"gutter",1],[6.3,"deck",1.4],[6.9,"pergola",1.3],[7.3,"fence",1.6]];
 auto=Q.map(([t,id,s])=>setTimeout(()=>{if(!id){go("home",0);lab();return}lit(id);work(id,s);wake()},t*1e3));auto.push(setTimeout(()=>{auto=null;lit();say.textContent="Press a trade to see the job. Drag the house to look around."},9e3));wake()}
hero.dataset.ready=1;
}catch(e){hero.classList.add("flat");console.warn(e.message);for(const t in btn)btn[t].onclick=()=>{const b=btn[t],o=b.getAttribute("aria-pressed")!=="true";b.setAttribute("aria-pressed",o);picks[o?"add":"delete"](NAME(t));sync()};say.textContent="Press the jobs you have in mind."}
ask.onclick=()=>$("#contact").scrollIntoView({behavior:still?"auto":"smooth"});sync();
})();
