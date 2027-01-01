(()=>{
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const G=["Antique", "Aquaview", "Bamboo", "Bubbles", "Clear", "Double Satin Etch", "Double Satin Etch, Ultra Clear", "Glue Chip", "Grey", "Glacier", "Serenity", "Storm", "Text Flutex", "Master Carre", "Master Point", "Niagra", "P5", "Paint", "Rivuletta", "Satin Etch", "Satin Etch Bamboo", "Satin Etch Coral", "Satin Etch Dots", "Satin Etch Ice", "Satin Etch Linen", "Satin Etch Lines", "Satin Etch Ultra Clear", "Ultra Clear", "WTN 101 301", "WTN 102 302", "WTN 103 303", "WTN 104 304", "WTN 105 305"],C=["Burst", "Circles & Lines", "Circles-Regular", "Corrugated", "Dots", "Facet", "Flutes", "Forme", "Hard Rain", "Linear Wave", "Moire", "Natural", "Notch Hole", "Organic Burst", "Organic Wave", "Raindrop Neg", "Raindrop Reg", "Rhyti Lg", "Rhyti Reg", "Rockface", "Sand 1", "Sand 2", "Sand 3", "Squares", "Swirl", "Tall Grass", "Water 1", "Water 2", "Water Drop", "Wave Reg", "Wave Sm"],M=[["Aged Bronze", "AgedBronze", "#7f6b4c"], ["Aged Pewter", "AgedPewter", "#4c483c"], ["Black", "Black", "#292d2c"], ["Bone", "Bone", "#d9cebb"], ["Brushed Nickel", "BrushedNickel", "#c5c6bf"], ["Champagne", "Champagne", "#8a7750"], ["Chrome", "Chrome", "#cad2d4"], ["Gold", "Gold", "#eddd8b"], ["Oil Rubbed Bronze", "OilRubbedBronze", "#514c49"], ["Platinum", "Platinum", "#cbcfce"], ["White", "White", "#eff0f4"], ["Wrought Iron", "WroughtIron", "#292d2c"]],K=["#cc0033", "#990134", "#993400", "#cd0067", "#9a3334", "#993365", "#653366", "#feff99", "#ffcc9a", "#ffcc33", "#ffcc66", "#ff9934", "#ccff9a", "#989933", "#ffcc00", "#cd9933", "#9a6600", "#663200", "#663332", "#66cdcc", "#999967", "#019966", "#009899", "#019934", "#666666", "#006599", "#336799", "#ccccff", "#0099cb", "#669acc", "#343399", "#ffffcd", "#ffcccb", "#cd9967", "#cccccc", "#cccc9a", "#999999", "#000000", "#6766cc", "#0066cb", "#006766", "#fe9800", "#ffff67", "#013334", "#003466"];
// how each sample behaves: [bend, frost, clear where the sample is dark, surface light, grey tint]
const B={Clear:[0,0,0,0,0],'Ultra Clear':[0,0,0,0,0],Grey:[0,0,0,0,.5],'Satin Etch':[0,13,0,0,0],'Double Satin Etch':[0,20,0,0,0],'Double Satin Etch, Ultra Clear':[0,20,0,0,0],'Satin Etch Ultra Clear':[0,13,0,0,0],P5:[60,7,0,.35,0],Serenity:[80,5,0,.35,0],Glacier:[95,.8,0,.35,0],Storm:[80,2,0,.4,0],Aquaview:[110,1,0,.3,0],'Text Flutex':[130,2,0,.3,0],Rivuletta:[62,.8,0,.35,0],Niagra:[62,.8,0,.3,0],Bamboo:[60,4,0,.45,0],'Master Carre':[90,1,0,.5,0],'Master Point':[70,3,0,.35,0]};
const beh=(n,cast)=>cast?[80,2,0,.4,0]:B[n]||(/^Satin|^WTN/.test(n)?[40,12,1,.5,0]:[70,2,0,.4,0]);
/* ---- the glass door ---- */
const stage=$('#stage'),bg=$('#bg'),pane=$('#pane'),cv=$('#gl'),hero=$('#door');
const gl=cv.getContext('webgl2',{alpha:false,antialias:false,preserveDrawingBuffer:true});
let pr,U={},tbg,tsw,sw=0,box={},t=.38,cur={k:'g',i:15},metal=6,pending=0,ready=false,tick=0;
const VS=`#version 300 es
in vec2 p;void main(){gl_Position=vec4(p,0,1);}`,FS=`#version 300 es
precision highp float;uniform sampler2D bg,sw;uniform vec2 sz,o,sc;uniform vec4 b;uniform float tint,px,has;out vec4 c;
float H(vec2 q){return dot(textureLod(sw,q,1.).rgb,vec3(.333));}
float H3(vec2 q){return dot(textureLod(sw,q,2.6).rgb,vec3(.333));}
void main(){vec2 f=vec2(gl_FragCoord.x,sz.y*px-gl_FragCoord.y)/px;vec2 q=f/vec2(380.,256.);vec2 d=vec2(0);float li=0.,clr=0.;
 if(has>.5){vec2 e=vec2(1.6/400.,1.6/270.),e3=e*3.5;d=.55*vec2(H(q+vec2(e.x,0))-H(q-vec2(e.x,0)),H(q+vec2(0,e.y))-H(q-vec2(0,e.y)));d+=1.7*vec2(H3(q+vec2(e3.x,0))-H3(q-vec2(e3.x,0)),H3(q+vec2(0,e3.y))-H3(q-vec2(0,e3.y)));
  float a=dot(textureLod(sw,q,5.5).rgb,vec3(.333));li=H(q)-a;clr=b.z*smoothstep(.02,.10,-li);}
 vec2 r=f-d*b.x;float R=b.y*(1.-clr);vec3 s=vec3(0);float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.99,78.23)))*43758.5)*6.283;
 if(R<.4)s=textureLod(bg,o+r*sc,0.).rgb;else{float L=clamp(log2(R*sc.x*float(textureSize(bg,0).x)*.55),0.,6.);for(int i=0;i<14;i++){float k=(float(i)+.5)/14.,a=float(i)*2.39996+n;s+=textureLod(bg,o+(r+vec2(cos(a),sin(a))*sqrt(k)*R)*sc,L).rgb;}s/=14.;s=mix(s,vec3(.86,.93,.97),.13*smoothstep(3.,13.,R));}
 s*=mix(vec3(1),vec3(.50,.53,.54),tint);s*=vec3(.955,.992,.98);s+=li*b.w;
 float g=(f.x*.62+f.y)/sz.y;s+=.10*smoothstep(.30,.31,g)*(1.-smoothstep(.52,.53,g))+.07*smoothstep(.57,.575,g)*(1.-smoothstep(.62,.625,g));
 float m=min(min(f.x,sz.x-f.x),min(f.y,sz.y-f.y));s=mix(s,vec3(.36,.72,.64),.75*(1.-smoothstep(2.,5.,m)));s=mix(s,vec3(.86,1.,.96),.85*(1.-smoothstep(.6,1.6,m)));
 c=vec4(s,1);}`;
const tex=(u)=>{const x=gl.createTexture();gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,x);return x};
const load=(u,im,wrap)=>{gl.activeTexture(gl.TEXTURE0+u);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);for(const a of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,a,wrap)};
if(gl){pr=gl.createProgram();for(const[y,s]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const h=gl.createShader(y);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))console.warn(gl.getShaderInfoLog(h));gl.attachShader(pr,h)}gl.linkProgram(pr);gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const a=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);for(const n of['sz','o','sc','b','tint','px','has','bg','sw'])U[n]=gl.getUniformLocation(pr,n);gl.uniform1i(U.bg,0);gl.uniform1i(U.sw,1);tbg=tex(0);tsw=tex(1)}
const small=()=>innerWidth<=820;
function size(){const w=stage.clientWidth,h=stage.clientHeight,iw=small()?1100:2400,ih=small()?1400:1500,s=Math.max(w/iw,h/ih),py=small()?1:.62,px=small()?.5:1;box={w,h,iw,ih,s,x:(w-iw*s)*px,y:(h-ih*s)*py};
 const[a,b,top,bot,wd]=small()?[.03,.97,.465,.892,.37]:[.445,.985,.145,.872,.215],X=v=>box.x+v*iw*s,Y=v=>box.y+v*ih*s;box.pw=Math.round(wd*iw*s);box.pt=Math.round(Math.max(Y(top),small()?0:78));box.ph=Math.round(Y(bot)-box.pt);box.a=Math.max(X(a),0);box.b=Math.min(X(b),w-6)-box.pw;
 pane.style.width=box.pw+'px';pane.style.height=box.ph+'px';const r=Math.min(devicePixelRatio||1,1.5);box.r=r;cv.width=box.pw*r;cv.height=box.ph*r;place()}
function place(){const x=box.a+(box.b-box.a)*t;box.px=x;pane.style.transform=`translate(${x}px,${box.pt}px)`;pane.setAttribute('aria-valuenow',Math.round(t*100));ask()}
const ask=()=>{if(!tick)tick=requestAnimationFrame(()=>{tick=0;draw()})};
function draw(){if(!gl||!ready)return;const n=cur.k=='g'?G[cur.i]:C[cur.i],b=beh(n,cur.k=='c'),k=box.iw*box.s,kh=box.ih*box.s;gl.viewport(0,0,cv.width,cv.height);gl.uniform2f(U.sz,box.pw,box.ph);gl.uniform1f(U.px,box.r);gl.uniform2f(U.sc,1/k,1/kh);gl.uniform2f(U.o,(box.px-box.x)/k,(box.pt-box.y)/kh);gl.uniform4f(U.b,b[0],b[1],b[2],b[3]);gl.uniform1f(U.tint,b[4]);gl.uniform1f(U.has,b[3]>0?1:0);gl.drawArrays(gl.TRIANGLES,0,3)}
const full=(k,i)=>k=='g'?G[i]:C[i]+(/^Cast/.test(C[i])?'':' cast glass');
function label(){$('#gname').textContent=full(cur.k,cur.i);$('#mname').textContent='with '+M[metal][0];$$('#sw button').forEach((e,i)=>e.setAttribute('aria-pressed',cur.k=='g'&&cur.i==i));$$('#mt button').forEach((e,i)=>e.setAttribute('aria-pressed',metal==i))}
function glass(k,i){const id=++pending,im=new Image;im.onload=()=>{if(id!=pending)return;cur={k,i};if(small()&&k=='g'){const e=$$('#sw button')[i],w=$('#sw');w.scrollTo({left:e.offsetLeft-w.clientWidth/2+27,behavior:calm?'auto':'smooth'})}if(gl)load(1,im,gl.MIRRORED_REPEAT);else{cv.style.background=`url(${im.src})`;cv.style.opacity=.55}label();ask()};im.src=`assets/${k}${i}.webp`}
function setMetal(i){metal=i;const h=`assets/handle-${M[i][1]}.webp`,c=`assets/clamp-${M[i][1]}.webp`,p=new Image,q=new Image;let n=0;p.onload=q.onload=()=>{if(++n==2&&metal==i){$('#handle').src=h;$$('.clamp').forEach(e=>e.src=c)}};p.src=h;q.src=c;label()}
$('#sw').innerHTML=G.map((n,i)=>`<button type="button" style="--i:${i}" aria-label="${n}" title="${n}" aria-pressed="false"></button>`).join('');
$('#mt').innerHTML=M.map((m,i)=>`<button type="button" style="--c:${m[2]}" aria-label="${m[0]}" title="${m[0]}" aria-pressed="false"></button>`).join('');
$('#sw').onclick=e=>{const b=e.target.closest('button');if(b)glass('g',$$('#sw button').indexOf(b))};
$('#mt').onclick=e=>{const b=e.target.closest('button');if(b)setMetal($$('#mt button').indexOf(b))};
let drag=null;const used=()=>pane.classList.add('used');
pane.onpointerdown=e=>{if(e.button)return;drag={x:e.clientX,t};pane.setPointerCapture(e.pointerId)};
pane.onpointermove=e=>{if(!drag)return;const d=e.clientX-drag.x;if(Math.abs(d)>3)used();t=Math.min(1,Math.max(0,drag.t+d/(box.b-box.a)));place()};
pane.onpointerup=pane.onpointercancel=()=>drag=null;
pane.onkeydown=e=>{const d={ArrowLeft:-.05,ArrowDown:-.05,ArrowRight:.05,ArrowUp:.05}[e.key];if(d||e.key=='Home'||e.key=='End'){e.preventDefault();used();t=e.key=='Home'?0:e.key=='End'?1:Math.min(1,Math.max(0,t+d));place()}};
pane.ondragstart=e=>e.preventDefault();
function start(){size();if(gl)load(0,bg,gl.CLAMP_TO_EDGE);if(!ready){ready=true;glass('g',15);label();if(!calm&&scrollY<200){const t0=performance.now(),T=t,go=n=>{if(drag||pane.matches('.used'))return;const k=Math.min(1,(n-t0)/1300),e=1-Math.pow(1-k,4);t=1+(T-1)*e;place();if(k<1)requestAnimationFrame(go)};t=1;place();requestAnimationFrame(go)}}else ask()}
bg.addEventListener('load',()=>{start();mir()});if(bg.complete&&bg.naturalWidth)start();
addEventListener('resize',()=>{size();mir()});
/* ---- mirror ---- */
const mc=$('#mirror'),mx=mc.getContext('2d'),bev=$('#bev'),frm=$('#frm');let look=.5,mt=0;
function mir(){if(!bg.naturalWidth)return;const W=900,H=1080,on=frm.getAttribute('aria-pressed')=='true',f=on?78:0,x0=f,y0=f,w=W-2*f,h=H-2*f,b=bev.value*1.15,iw=bg.naturalWidth,ih=bg.naturalHeight,s=(h*1.28)/ih,dw=iw*s,ox=-(dw-w)*(1-(small()?.5:.13)+(look-.5)*.16);
 const im=(dx,dy)=>{mx.save();mx.translate(x0+w,y0);mx.scale(-1,1);mx.drawImage(bg,ox+dx-( small()?0:0),-h*.2+dy,dw,ih*s);mx.restore()};
 mx.clearRect(0,0,W,H);mx.save();mx.beginPath();mx.rect(x0,y0,w,h);mx.clip();im(0,0);mx.fillStyle='#dff3ee14';mx.fillRect(0,0,W,H);
 if(b>2){const X=x0+w,Y=y0+h,S=[[[x0,y0],[X,y0],[X-b,y0+b],[x0+b,y0+b],0,-b*.9,'#ffffff4a'],[[x0,Y],[X,Y],[X-b,Y-b],[x0+b,Y-b],0,b*.9,'#04214a33'],[[x0,y0],[x0+b,y0+b],[x0+b,Y-b],[x0,Y],b*.9,0,'#ffffff2b'],[[X,y0],[X-b,y0+b],[X-b,Y-b],[X,Y],-b*.9,0,'#04214a1f']];
 for(const[a,c,d,e,dx,dy,l]of S){mx.save();mx.beginPath();mx.moveTo(...a);mx.lineTo(...c);mx.lineTo(...d);mx.lineTo(...e);mx.closePath();mx.clip();im(dx,dy);mx.fillStyle=l;mx.fillRect(0,0,W,H);mx.restore()}
 mx.strokeStyle='#ffffffb0';mx.lineWidth=2.5;mx.strokeRect(x0+b,y0+b,w-2*b,h-2*b);mx.lineWidth=1.5;mx.beginPath();for(const[p,q]of[[x0,y0],[X,y0],[x0,Y],[X,Y]]){mx.moveTo(p,q);mx.lineTo(p==x0?p+b:p-b,q==y0?q+b:q-b)}mx.stroke()}
 const g=mx.createLinearGradient(x0,y0,X1(w,x0),h*.8);g.addColorStop(0,'#fff0');g.addColorStop(.36,'#fff0');g.addColorStop(.365,'#ffffff2e');g.addColorStop(.47,'#ffffff24');g.addColorStop(.475,'#fff0');g.addColorStop(.50,'#fff0');g.addColorStop(.505,'#ffffff1f');g.addColorStop(.53,'#ffffff1f');g.addColorStop(.535,'#fff0');mx.fillStyle=g;mx.fillRect(x0,y0,w,h);mx.restore();
 if(!on){mx.strokeStyle='#bfe5dc';mx.lineWidth=5;mx.strokeRect(2.5,2.5,W-5,H-5)}else{const P=[['#8d5a2c',[[0,0],[W,0],[W-f,f],[f,f]]],['#5c3615',[[0,H],[W,H],[W-f,H-f],[f,H-f]]],['#7a4a21',[[0,0],[f,f],[f,H-f],[0,H]]],['#6a3f1a',[[W,0],[W-f,f],[W-f,H-f],[W,H]]]];for(const[c,p]of P){mx.fillStyle=c;mx.beginPath();p.forEach((q,i)=>i?mx.lineTo(...q):mx.moveTo(...q));mx.fill()}for(const[i,c,l]of[[3,'#c08a50',4],[20,'#3f220a80',5],[26,'#c9965c90',3],[f-16,'#3f220a90',4],[f-7,'#d9b072',10],[f,'#3a200b',3]]){mx.strokeStyle=c;mx.lineWidth=l;mx.strokeRect(i,i,W-2*i,H-2*i)}}}
const X1=(w,x)=>x+w,mask=()=>{if(!mt)mt=requestAnimationFrame(()=>{mt=0;mir()})};
bev.oninput=()=>{bev.style.setProperty('--p',bev.value+'%');bev.setAttribute('aria-valuetext',bev.value<8?'None':bev.value<40?'Narrow':bev.value<75?'Medium':'Wide');mask()};
frm.onclick=()=>{const v=frm.getAttribute('aria-pressed')!='true';frm.setAttribute('aria-pressed',v);mask()};
$('#mirrors').addEventListener('pointermove',e=>{const r=mc.getBoundingClientRect();look=Math.min(1.3,Math.max(-.3,(e.clientX-r.left)/r.width));mask()});
/* ---- table tops ---- */
let edge='bevel',th='34';const a1=$('#top1'),a2=$('#top2'),TH={38:'3/8',12:'1/2',34:'3/4',1:'1'},ED={bevel:'a beveled',mitre:'a mitred',polished:'a polished'};let tk=0;
function top(){const id=++tk,src=`assets/tab-${edge}-${th}.webp`,i=new Image;i.onload=()=>{if(id!=tk)return;a2.hidden=false;a2.classList.remove('on');a2.src=src;a2.decode().catch(()=>0).then(()=>{if(id!=tk)return;void a2.offsetWidth;a2.classList.add('on');setTimeout(()=>{if(id!=tk)return;a1.src=src;a1.alt=`Illustration: a glass table top, ${TH[th]} inch thick, with ${ED[edge]} edge`;a1.decode().catch(()=>0).then(()=>{if(id==tk)a2.hidden=true})},calm?0:380)})};i.src=src}
for(const[id,f]of[['#edge',v=>edge=v],['#thick',v=>th=v]])$(id).onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('button',$(id)).forEach(x=>x.setAttribute('aria-pressed',x==b));f(b.dataset.v);top()};
/* ---- cast shelf ---- */
$('#shelf').innerHTML=C.map((n,i)=>`<button type="button" aria-label="${n}: try it on the door"><img src="assets/c${i}.webp" width="400" height="270" alt="" loading="lazy"><span>${n}</span></button>`).join('');
$('#shelf').onclick=e=>{const b=e.target.closest('button');if(!b)return;glass('c',$$('#shelf button').indexOf(b));hero.scrollIntoView({behavior:calm?'auto':'smooth'});pane.focus({preventScroll:true})};
$('#all').onclick=e=>{const o=$('#shelf').classList.toggle('open');e.target.setAttribute('aria-expanded',o);e.target.textContent=o?'Show fewer':'Show all 31 textures'};
/* ---- color ---- */
$('#chart').innerHTML=K.map((c,i)=>`<button type="button" style="--c:${c}" aria-label="Color ${i+1}" aria-pressed="${c=='#009899'}"></button>`).join('');
$('#chart').onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('#chart button').forEach(x=>x.setAttribute('aria-pressed',x==b));$('#gwall').style.setProperty('--c',b.style.getPropertyValue('--c'))};
/* ---- photos ---- */
const P={com:[['4164','Storefront windows'],['fj11','Retail entrances'],['fj08','Glass doors on a retail building'],['fj007','A store front with arched glass'],['lamborg','Office and showroom windows'],['mawa','Interior glass wall'],['4170','A run of storefront glass'],['7025','Office building windows']],
 r0:[['130','Frameless door in satin glass',2,5],['sh24','Frameless corner shower',2,5],['028','Satin glass door',2,5],['sh01','Shower enclosure',2,4],['sh10','Shower enclosure over a tub wall',2,4],['sh27','Frameless shower with a towel bar',2,4],['132','Frameless panel and door',3,4],['glassblock','Shower door between glass block',3,4]],
 r1:[['357','Porch windows',6,5],['068','Patio door and windows',6,5]],r2:[['mirror2','Oval mirror',3,7],['5002','Vanity mirror and shower door',3,7]],
 v:[1,2,3,4,5,6].map(i=>['v'+i,'Color Vision glass'])};
const ph=(g,i)=>{const p=P[g][i];return`<button class="ph" type="button" data-g="${g}" data-i="${i}" style="${p[2]?`grid-column:span ${p[2]};grid-row:span ${p[3]}`:''}" aria-label="Open photo: ${p[1]}"><img src="assets/${p[0]}.webp" alt="${p[1]}" loading="lazy"></button>`},all=g=>P[g].map((_,i)=>ph(g,i)).join('');
$('#reel').innerHTML=all('com');$('#cpics').innerHTML=all('v');$('#rpics').innerHTML=all('r0');
const tabs=$$('.tabs button');tabs.forEach((b,i)=>{b.onclick=()=>{tabs.forEach((x,j)=>{x.setAttribute('aria-selected',i==j);x.tabIndex=i==j?0:-1;$('#p'+j).hidden=i!=j});$('#rpics').innerHTML=all('r'+i)};b.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:2}[e.key];if(d){const n=tabs[(i+d)%3];n.focus();n.click()}}});
const lb=$('#lb'),li=$('img',lb);let lg,ln,back;const show=()=>{const p=P[lg][ln];li.src=`assets/${p[0]}.webp`;li.alt=p[1];$('p',lb).textContent=`${p[1]} (${ln+1} of ${P[lg].length})`},step=d=>{ln=(ln+d+P[lg].length)%P[lg].length;show()};
document.addEventListener('click',e=>{const b=e.target.closest('.ph');if(b){lg=b.dataset.g;ln=+b.dataset.i;back=b;show();lb.showModal()}});
$('.x',lb).onclick=()=>lb.close();$('.pv',lb).onclick=()=>step(-1);$('.nx',lb).onclick=()=>step(1);lb.onclick=e=>{if(e.target==lb)lb.close()};lb.onkeydown=e=>{if(e.key=='ArrowLeft')step(-1);if(e.key=='ArrowRight')step(1)};lb.onclose=()=>back&&back.focus();
let sx=null;lb.ontouchstart=e=>sx=e.touches[0].clientX;lb.ontouchend=e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50)step(d<0?1:-1)};
/* ---- menu, form ---- */
const bu=$('.burger'),nav=$('#nav'),sb=$('.sub button'),close=()=>{nav.classList.remove('open');bu.setAttribute('aria-expanded',false);sb.setAttribute('aria-expanded',false)};
bu.onclick=()=>bu.setAttribute('aria-expanded',nav.classList.toggle('open'));sb.onclick=()=>sb.setAttribute('aria-expanded',sb.getAttribute('aria-expanded')!='true');
document.addEventListener('click',e=>{if(!e.target.closest('header')||e.target.closest('#nav a'))close()});document.addEventListener('keydown',e=>{if(e.key=='Escape')close()});
$('#ask').onclick=()=>{const c=$('#form').c,l=`I'd like to ask about ${full(cur.k,cur.i)} glass with ${M[metal][0]}.`.replace('glass glass','glass');if(!c.value||/^I'd like to ask about/.test(c.value))c.value=l};
$('#form').onsubmit=e=>{e.preventDefault();$('#msg').textContent='This is a design preview. Please contact Lemons Glass and Mirror at 336.274.5654.'};
mir();
})();
