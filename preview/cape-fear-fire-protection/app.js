(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
$$('[data-x]').forEach(a=>a.addEventListener('click',e=>e.preventDefault()));
const mb=$('.mb'),nav=$('#nav');
const menu=o=>{nav.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);mb.textContent=o?'Close':'Menu'};
mb.addEventListener('click',()=>menu(!nav.classList.contains('open')));
nav.addEventListener('click',e=>e.target.closest('a')&&menu(false));
addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menu(false);mb.focus()}});

/* smoke: a small fluid solver on a coarse grid, inked by a shader */
const hero=$('#hero'),cv=$('#smoke'),hood=$('#hood'),fan=$('#fan'),stat=$('#stat'),burns=$$('.burn');
let W,H,cell,u,v,d,u0,v0,d0,p,dv,cw,src=[],mouth,fanOn=1,pull=1,hx=63,tx=63,raf=0,seen=true,tick=0;
const gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false});let G=null,c2=null,img=null;
function shader(){
 if(!gl){c2=cv.getContext('2d');return}
 const mk=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};
 const der=gl.getExtension('OES_standard_derivatives');
 const pr=gl.createProgram();
 gl.attachShader(pr,mk(gl.VERTEX_SHADER,'attribute vec2 a;varying vec2 t;void main(){t=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0,1);}'));
 gl.attachShader(pr,mk(gl.FRAGMENT_SHADER,(der?'#extension GL_OES_standard_derivatives:enable\n':'')+`precision highp float;varying vec2 t;uniform sampler2D s;uniform vec2 r;
 float cub(vec2 q){q=q*r-.5;vec2 f=fract(q);q-=f;vec2 f2=f*f,f3=f2*f;vec2 w0=(1.-f)*(1.-f)*(1.-f)/6.,w1=(4.-6.*f2+3.*f3)/6.,w2=(1.+3.*f+3.*f2-3.*f3)/6.,w3=f3/6.;vec2 a=w0+w1,b=w2+w3;vec2 h0=(q-.5+w1/a)/r,h1=(q+1.5+w3/b)/r;
 return mix(mix(texture2D(s,vec2(h0.x,h0.y)).r,texture2D(s,vec2(h1.x,h0.y)).r,b.x),mix(texture2D(s,vec2(h0.x,h1.y)).r,texture2D(s,vec2(h1.x,h1.y)).r,b.x),b.y);}
 void main(){float x=cub(t);float e=${der?'max(fwidth(x)*.8,.0006)':'.008'};float a=smoothstep(.085-e,.085+e,x),b=smoothstep(.2-e,.2+e,x),c=smoothstep(.36-e,.36+e,x);
 vec3 k=mix(vec3(.63,.05,.07),vec3(.36,.035,.045),b);k=mix(k,vec3(.105,.035,.035),c);gl_FragColor=vec4(k*a,a);}`));
 gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){return}
 gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 const a=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
 gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());for(const[k,x]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,x);
 gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);G={r:gl.getUniformLocation(pr,'r')};
}
function size(){
 const r=hero.getBoundingClientRect(),w=hero.clientWidth;cell=clamp(w/150,6,13);
 const nw=Math.ceil(w/cell),nh=Math.ceil(r.height/cell);
 cw=w;if(nw!==W||nh!==H){const oW=W,oH=H,od=d;W=nw;H=nh;const n=W*H;[u,v,d,u0,v0,d0,p,dv]=Array.from({length:8},()=>new Float32Array(n));
  if(od)for(let y=0;y<H;y++)for(let x=0;x<W;x++)d[y*W+x]=od[Math.min(oH-1,y*oH/H|0)*oW+Math.min(oW-1,x*oW/W|0)]}
 const q=Math.min(devicePixelRatio||1,2);
 if(G){cv.width=w*q;cv.height=r.height*q;gl.viewport(0,0,cv.width,cv.height)}else{cv.width=W;cv.height=H;c2=c2||cv.getContext('2d');img=c2&&c2.createImageData(W,H)}
 mouth=Math.round(hood.offsetHeight*.93/cell);layout();
}
function layout(){
 const rg=$('.range').offsetTop;
 src=burns.filter(b=>b.offsetParent!==null&&b.classList.contains('on')).map(b=>{const w=$('.pan',b).getBoundingClientRect().width;return{x:(b.offsetLeft)/cell,y:(rg-w*.45)/cell,w:w*.3/cell}});
}
const I=(x,y)=>y*W+x;
function adv(o,s,k){
 for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x;let a=x-u0[i],b=y-v0[i];a=a<.5?.5:a>W-1.5?W-1.5:a;b=b<.5?.5:b>H-1.5?H-1.5:b;const x0=a|0,y0=b|0,f=a-x0,g=b-y0,j=y0*W+x0;
  o[i]=((s[j]*(1-f)+s[j+1]*f)*(1-g)+(s[j+W]*(1-f)+s[j+W+1]*f)*g)*k}
}
function step(){
 tick++;pull+=((fanOn?1:0)-pull)*.06;
 const hw=hood.offsetWidth/cell,cx=hx/100*cw/cell,m0=clamp(Math.round(cx-hw*.42),1,W-2),m1=clamp(Math.round(cx+hw*.42),1,W-2),my=clamp(mouth,2,H-4);
 for(const s of src){const wob=Math.sin(tick*.045+s.x)*.05+Math.sin(tick*.11+s.x*2)*.04;
  for(let y=-1;y<=1;y++)for(let x=-Math.ceil(s.w);x<=s.w;x++){const X=Math.round(s.x+x),Y=Math.round(s.y+y);if(X<1||X>W-2||Y<1||Y>H-2)continue;const i=I(X,Y),f=1-Math.abs(x)/(s.w+1);d[i]=Math.min(1,d[i]+.075*f);v[i]-=.05*f;u[i]+=wob*f}}
 for(let i=0;i<W*H;i++)v[i]-=d[i]*.017;
 for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x;p[i]=(v[i+1]-v[i-1]-u[i+W]+u[i-W])*.5}
 for(let y=2;y<H-2;y++)for(let x=2;x<W-2;x++){const i=y*W+x;if(d[i]<.01)continue;let a=(Math.abs(p[i+1])-Math.abs(p[i-1]))*.5,b=(Math.abs(p[i+W])-Math.abs(p[i-W]))*.5;const l=Math.sqrt(a*a+b*b)+1e-5;a/=l;b/=l;u[i]+=b*p[i]*.17;v[i]-=a*p[i]*.17}
 for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x;dv[i]=(u[i+1]-u[i-1]+v[i+W]-v[i-W])*.5}
 const S=.85*pull;for(let x=m0;x<=m1;x++)for(let k=-1;k<1;k++)dv[I(x,my+k)]+=S*Math.min(1,150/W);
 for(let i=0;i<W*H;i++)p[i]*=.0;
 for(let k=0;k<22;k++)for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x;const l=x>1?p[i-1]:0,r=x<W-2?p[i+1]:0,t=y>1?p[i-W]:p[i],b=y<H-2?p[i+W]:p[i];p[i]+=1.75*((l+r+t+b-dv[i])*.25-p[i])}
 for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x;const t=y>1?p[i-W]:p[i],b=y<H-2?p[i+W]:p[i];u[i]=clamp((u[i]-(p[i+1]-p[i-1])*.5)*.996,-4,4);v[i]=clamp((v[i]-(b-t)*.5)*.996,-4,4)}
 for(let x=0;x<W;x++){v[I(x,1)]=Math.max(0,v[I(x,1)]);v[I(x,H-2)]=Math.min(0,v[I(x,H-2)])}
 u0.set(u);v0.set(v);d0.set(d);adv(u,u0,1);const vv=v0.slice();adv(v,vv,1);adv(d,d0,.9972);
 if(pull>.05)for(let x=m0;x<=m1;x++)for(let y=Math.max(1,my-3);y<=my;y++)d[I(x,y)]*=1-.5*pull;
 for(let y=0;y<H;y++){d[I(0,y)]=d[I(1,y)]=0;d[I(W-1,y)]=d[I(W-2,y)]=0}
}
let bytes;
function draw(){
 const n=W*H;
 if(G){if(!bytes||bytes.length!==n)bytes=new Uint8Array(n);for(let i=0;i<n;i++)bytes[i]=Math.min(255,d[i]*255);gl.texImage2D(gl.TEXTURE_2D,0,gl.LUMINANCE,W,H,0,gl.LUMINANCE,gl.UNSIGNED_BYTE,bytes);gl.uniform2f(G.r,W,H);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLES,0,3)}
 else if(img){for(let i=0;i<n;i++){const x=d[i],j=i*4;img.data[j]=x>.3?40:x>.17?92:150;img.data[j+1]=9;img.data[j+2]=11;img.data[j+3]=clamp((x-.06)*9,0,1)*255}c2.putImageData(img,0,0)}
}
const place=()=>{hood.style.setProperty('--hx',hx.toFixed(2))};
function loop(){raf=0;if(!seen||document.hidden)return;hx+=(tx-hx)*.16;place();step();draw();raf=requestAnimationFrame(loop)}
const go=()=>{if(calm){hx=tx;place();for(let i=0;i<170;i++)step();draw()}else if(!raf)raf=requestAnimationFrame(loop)};
const edge=()=>hood.offsetWidth/2/cw*100;
function aim(x){tx=clamp(x,edge(),100-edge());hood.setAttribute('aria-valuenow',Math.round(tx));go()}
let grab=null;
hood.addEventListener('pointerdown',e=>{grab=e.clientX-hx/100*cw;hood.setPointerCapture(e.pointerId)});
hood.addEventListener('pointermove',e=>{if(grab!==null)aim((e.clientX-grab)/cw*100)});
for(const t of['pointerup','pointercancel'])hood.addEventListener(t,()=>grab=null);
hood.addEventListener('keydown',e=>{const k={ArrowLeft:-5,ArrowDown:-5,ArrowRight:5,ArrowUp:5}[e.key];if(k)aim(tx+k);else if(e.key==='Home')aim(0);else if(e.key==='End')aim(100);else return;e.preventDefault()});
hero.addEventListener('click',e=>{if(e.target===hero||e.target===cv)aim((e.clientX-hero.getBoundingClientRect().left)/cw*100)});
burns.forEach((b,i)=>{const k=$('.knob',b);const set=o=>{b.classList.toggle('on',o);k.setAttribute('aria-pressed',o);$('span',k).textContent=o?'On':'Off'};set(k.getAttribute('aria-pressed')==='true');k.addEventListener('click',()=>{set(!b.classList.contains('on'));layout();stat.textContent=`Burner ${i+1} ${b.classList.contains('on')?'on':'off'}`;go()})});
fan.addEventListener('click',()=>{fanOn=+!fanOn;fan.setAttribute('aria-pressed',!!fanOn);$('b',fan).textContent=fanOn?'On':'Off';stat.textContent=fanOn?'Hood fan on':'Hood fan off';go()});
shader();size();hx=tx=innerWidth<=820?67:63;place();hood.setAttribute('aria-valuenow',Math.round(tx));
for(let i=0;i<(calm?0:130);i++)step();draw();go();
new ResizeObserver(()=>{size();aim(tx);draw()}).observe(hero);
new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen&&!calm)go()}).observe(hero);
document.addEventListener('visibilitychange',()=>!calm&&go());

/* tag: punch holes; one small swing, settled in 0.8 s */
const tag=$('#tag'),f=$('#f');let sw=null;
const nudge=d=>{if(calm)return;sw&&sw.cancel();sw=tag.animate([0,-d,d*.45,0].map(r=>({transform:`rotate(${r}deg)`})),{duration:800,easing:'ease-out'})};
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){nudge(1);o.disconnect()}},{threshold:.3}).observe(tag);
const picks=()=>$$('[aria-pressed=true]',tag).map(b=>b.dataset.s);
let auto='';
tag.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const o=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',o);
 if(o&&!calm){const c=document.createElement('i');c.className='chad';const i=$('i',b);c.style.left=i.offsetLeft+1+'px';c.style.top=i.offsetTop+1+'px';tag.append(c);c.animate([{transform:'none'},{transform:'translate(-26px,40px) rotateX(120deg)',offset:.3},{transform:'translate(-60px,520px) rotateX(900deg)',opacity:0}],{duration:1100,easing:'cubic-bezier(.4,0,.9,.6)'}).onfinish=()=>c.remove();nudge(.5)}
 const l=picks(),t=l.length?'I would like to ask about:\n'+l.map(s=>s).join('\n'):'';if(!f.m.value||f.m.value===auto){f.m.value=t;auto=t}
 $('#ask').textContent=l.length?`Ask about ${l.length===1?'this':`these ${l.length}`}`:'Ask about these'});

/* filters */
const F=$$('.fil'),fst=$('#fst'),all=$('#all');
const upd=()=>{const n=F.filter(b=>b.getAttribute('aria-pressed')==='true').length;fst.textContent=n?`${n} of ${F.length} filters clean`:'Tap a filter to clean it.';all.textContent=n===F.length?'Start over':'Clean them all'};
F.forEach(b=>b.addEventListener('click',()=>{b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');upd()}));
all.addEventListener('click',()=>{const o=F.some(b=>b.getAttribute('aria-pressed')!=='true');F.filter(b=>(b.getAttribute('aria-pressed')==='true')!==o).forEach((b,i)=>setTimeout(()=>{b.setAttribute('aria-pressed',o);upd()},calm?0:i*90))});

/* spray booth: paint the door, set off the system */
const sc=$('#stage'),pc=$('#paint'),ac=$('#agent'),gun=$('#gun'),bst=$('#bst'),fb=$('#fire'),coat=$('#coat');
const px=pc.getContext('2d'),ax=ac.getContext('2d'),door=new Path2D($('#dr').getAttribute('d'));
const base=document.createElement('canvas');base.width=1350;base.height=1080;const bx=base.getContext('2d');bx.scale(1.5,1.5);bx.clip(door,'evenodd');
let k=1,ox=0,oy=0,q=1,col='#D5181F',spray=false,gx=640,gy=330,mist=[],puff=[],emit=0,busy=false,br=0,pass=null;
const map=()=>{const w=sc.clientWidth,h=sc.clientHeight;q=Math.min(devicePixelRatio||1,2);k=Math.max(w/900,h/720);ox=(w-900*k)/2;oy=(h-720*k)/2;for(const c of[pc,ac]){c.width=w*q;c.height=h*q}show();aimGun()};
const show=()=>{px.setTransform(1,0,0,1,0,0);px.clearRect(0,0,pc.width,pc.height);px.setTransform(k*q,0,0,k*q,ox*q,oy*q);px.drawImage(base,0,0,900,720)};
const aimGun=()=>{gun.style.setProperty('--gx',ox+gx*k+26+'px');gun.style.setProperty('--gy',oy+gy*k-gun.clientWidth*.39+'px')};
const dab=(x,y,a=.2)=>{const g=bx.createRadialGradient(x,y,4,x,y,46);g.addColorStop(0,col);g.addColorStop(1,col+'00');bx.globalAlpha=a;bx.fillStyle=g;bx.fillRect(x-46,y-46,92,92);bx.globalAlpha=.55;bx.fillStyle=col;for(let i=0;i<5;i++){const t=Math.random()*6.28,r=30+Math.random()*30;bx.beginPath();bx.arc(x+Math.cos(t)*r,y+Math.sin(t)*r,.6+Math.random()*1.500,0,7);bx.fill()}bx.globalAlpha=1};
const line=(x0,y0,x1,y1)=>{const n=Math.max(1,Math.hypot(x1-x0,y1-y0)/9|0);for(let i=1;i<=n;i++)dab(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n)};
const coatAt=t=>{const row=Math.min(4,t*5|0),f=t*5-row,x=row%2?632-f*350:282+f*350;return[x,268+row*56]};
function booth(){br=0;
 if(pass!==null){const t0=pass;pass=Math.min(1,pass+.0125);for(let i=1;i<=6;i++){const[x,y]=coatAt(t0+(pass-t0)*i/6);dab(x,y,.34);gx=x;gy=y}aimGun();if(pass===1){pass=null;gx=628;gy=300;aimGun();busy=false;coat.disabled=fb.disabled=false;bst.textContent='Door painted'}}
 else if(spray)dab(gx,gy,.13);
 if(spray||pass!==null)for(let i=0;i<3;i++)mist.push({x:gx+30,y:gy,u:-4-Math.random()*4,v:(Math.random()-.5)*3.4,r:2+Math.random()*2.500,l:1});
 if(emit>0){emit--;for(const x of[250,450,650])for(let i=0;i<2;i++){const s=(Math.random()-.5);puff.push({x:x+s*16,y:164,u:s*7,v:6+Math.random()*5,r:8,m:34+Math.random()*34,l:1,d:.0085+Math.random()*.006})}if(emit===28){bx.clearRect(0,0,900,720)}}
 show();ax.setTransform(1,0,0,1,0,0);ax.clearRect(0,0,ac.width,ac.height);ax.setTransform(k*q,0,0,k*q,ox*q,oy*q);
 mist=mist.filter(m=>(m.x+=m.u,m.y+=m.v,m.l-=.07)>0);ax.fillStyle=col;for(const m of mist){ax.globalAlpha=m.l*.8;ax.beginPath();ax.arc(m.x,m.y,m.r,0,7);ax.fill()}ax.globalAlpha=1;
 puff=puff.filter(o=>{o.x+=o.u;o.y+=o.v;o.u*=.965;o.v*=.955;if(o.y>600)o.v*=.6;o.l-=o.d;o.s=Math.min(1,(1-o.l)*7)*Math.min(1,o.l*2.600)*o.m+4;return o.l>0});
 for(const[c,d]of[['#180c0b',5],['#fff',0]]){ax.fillStyle=c;ax.beginPath();for(const o of puff){ax.moveTo(o.x+o.s+d,o.y);ax.arc(o.x,o.y,o.s+d,0,7)}ax.fill()}
 if(busy&&pass===null&&!emit&&!puff.length){busy=false;coat.disabled=fb.disabled=false;bst.textContent='Booth clear'}
 if(spray||pass!==null||emit||mist.length||puff.length)br=requestAnimationFrame(booth)}
const run=()=>{if(!br)br=requestAnimationFrame(booth)};
const at=e=>{const r=sc.getBoundingClientRect();return[(e.clientX-r.left-ox)/k,(e.clientY-r.top-oy)/k]};
sc.addEventListener('pointerdown',e=>{if(busy)return;spray=true;[gx,gy]=at(e);aimGun();dab(gx,gy,.3);try{sc.setPointerCapture(e.pointerId)}catch(_){}run()});
sc.addEventListener('pointermove',e=>{if(busy||(!spray&&e.pointerType!=='mouse'))return;const[x,y]=at(e);if(spray)line(gx,gy,x,y);gx=x;gy=y;aimGun()});
for(const t of['pointerup','pointercancel','lostpointercapture'])sc.addEventListener(t,()=>spray=false);
$$('.sw button').forEach(b=>{b.style.setProperty('--c',b.dataset.c);b.addEventListener('click',()=>{$$('.sw button').forEach(o=>o.setAttribute('aria-pressed',o===b));col=b.dataset.c;$('#cup').setAttribute('fill',col)})});
coat.addEventListener('click',()=>{if(busy)return;if(calm){for(let i=0;i<=480;i++)dab(...coatAt(i/480),.34);show();bst.textContent='Door painted';return}busy=true;coat.disabled=fb.disabled=true;pass=0;run()});
fb.addEventListener('click',()=>{if(busy)return;if(calm){bx.clearRect(0,0,900,720);show();bst.textContent='Booth clear';return}busy=true;coat.disabled=fb.disabled=true;bst.textContent='System set off';emit=70;run()});
for(let i=0;i<=250;i++)dab(...coatAt(i/480),.34);gx=coatAt(250/480)[0];gy=coatAt(250/480)[1];
new ResizeObserver(map).observe(sc);

f.addEventListener('submit',e=>{e.preventDefault();$('#note').textContent='This is a design preview. Please contact Cape Fear Fire Protection at 910-641-3700.'});
})();
