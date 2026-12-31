(()=>{const $=i=>document.getElementById(i),hero=$('top'),cv=$('sea'),rows=[...document.querySelectorAll('.doc')],say=$('say'),count=$('count'),again=$('again'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const INFO=JSON.parse($('info').textContent),N=rows.length;
const st=rows.map(()=>({t:-1,reach:0,max:0,wet:0,got:false,back:1})),fin={on:false,p:0,t:-1};
let gl,U={},W=0,H=0,S=1,sea=0,left=0,pitch=60,ok=false,vis=true,last=0,need=true;
const VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const FS=`precision highp float;uniform vec2 R;uniform float S,T,sea,pit,fin,go;uniform vec4 r[${N}];uniform vec4 q[${N}];uniform sampler2D A,M,X;
float lob(float y,float c){float d=abs(y-c)/(pit*1.3);return exp(-pow(d,2.7));}
void main(){vec2 p=vec2(gl_FragCoord.x,R.y*S-gl_FragCoord.y)/S;
 float y=p.y,wob=sin(y*.0071+T*.11)*17.+sin(y*.0173-T*.17+1.3)*9.+sin(y*.041+T*.23+.6)*4.+sin(y*.093-T*.3)*1.6;
 float base=sea+wob+sin(T*.55+p.y*.004)*13.;float f=base,m=base,wet=0.;float alive=1.;
 for(int i=0;i<${N};i++){float g=lob(p.y,r[i].x);f=min(f,base-r[i].y*g);float mm=base-r[i].z*g;if(r[i].w>.01&&p.x>mm)wet=max(wet,r[i].w*smoothstep(0.,26.,p.x-mm));
  if(abs(p.y-r[i].x)<pit*.5){float e=smoothstep(-6.,10.,p.x-(sea+wob*.2-q[i].x));alive=(1.-e*q[i].z)*q[i].y+0.;}}
 float d=p.x-f;float sf=sea+sin(T*.55)*13.-(base-f);
 vec3 mp=texture2D(M,p/512.).rgb;
 vec2 tu=vec2(p.x,p.y)/R;tu.y=1.-tu.y;float e=1.25;
 #define HT(o) (texture2D(M,(p+o)/512.).r*1.5+((texture2D(X,tu+vec2(o.x,-o.y)/R).r-.5)*alive+(texture2D(X,tu+vec2(o.x,-o.y)/R).g-.5)*fin)*17.)
 float h0=HT(vec2(0.)),hx=HT(vec2(e,0.)),hy=HT(vec2(0.,e));
 float tx=texture2D(X,tu).r-.5,tf=texture2D(X,tu).g-.5;float carve=clamp(-(tx*alive+tf*fin)*2.2,0.,1.);
 wet=max(wet,smoothstep(-34.,0.,d));
 vec3 n=normalize(vec3(h0-hx,h0-hy,2.1));vec3 L=normalize(vec3(-.62,-.6,.56));
 float li=max(dot(n,L),0.)/.56;vec3 al=mix(texture2D(A,p/512.).rgb,texture2D(A,p/512.,7.).rgb,.0);vec3 lo=texture2D(A,p/512.,2.6).rgb,av=texture2D(A,p/512.,9.).rgb;al=al-lo+mix(av,lo,.22);al*=al;
 vec3 c=al*mix(.30,1.06,clamp(li*.86,0.,1.35));c*=mix(vec3(1.),vec3(.40,.35,.31),smoothstep(.12,.75,carve));
 float sp=pow(max(dot(n,normalize(L+vec3(0.,0.,1.))),0.),40.);
 c=mix(c,c*vec3(.50,.47,.45)+vec3(.55,.68,.75)*(.035+sp*.10),wet*.92);
 float lac=texture2D(M,(p+vec2(-sf*.35,T*5.))/620.).g,bub=texture2D(M,(p+vec2(-sf*.6,0.))/300.).b;
 if(d<0.){float res=smoothstep(.80,.93,lac)*wet*(1.-smoothstep(-34.,0.,d))*.26*step(.12,wet)*smoothstep(.35,1.,wet);c=mix(c,vec3(.86,.88,.85),res);c*=1.-.38*smoothstep(-9.,0.,d);}
 else{float dep=1.-exp(-d/330.);
  vec2 cp=p/430.+vec2(T*.013,T*.02);float ca=texture2D(M,cp).g*texture2D(M,cp*1.31-vec2(T*.021,.2)).g;
  vec3 deep=vec3(.030,.235,.265),sh=c*vec3(.70,.93,.90)+vec3(.02,.05,.05);
  vec3 w=mix(sh,deep,dep*.94);w+=vec3(.20,.30,.27)*pow(ca,2.2)*(.25+.75*dep)*1.1;
  float th=mix(.50,.93,smoothstep(0.,430.,d));
  float s2=texture2D(M,(p+vec2(-sf*.35-5.,T*5.-6.))/620.).g;w*=1.-.30*smoothstep(th-.02,th+.1,s2)*(1.-dep*.5);
  float fo=smoothstep(th,th+.13,lac)*mix(.95,.55,dep);fo*=.72+.4*bub;
  float ed=1.-smoothstep(5.+bub*13.,17.+bub*20.,d);fo=max(fo,ed*(.78+.3*bub));
  c=mix(w,vec3(.90,.925,.91),clamp(fo,0.,1.));}
 c*=mix(1.05,.95,p.y/R.y);gl_FragColor=vec4(sqrt(clamp(c,0.,1.)),1.);}`;
function tex(u,img,opts){const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 if(img){gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,img);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)}
 else{for(const k of['WRAP_S','WRAP_T'])gl.texParameteri(gl.TEXTURE_2D,gl['TEXTURE_'+k],gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR)}}
function blur(a,w,h,r){const o=new Float32Array(a.length),k=1/(2*r+1);for(let y=0;y<h;y++){let s=0;for(let x=-r;x<=r;x++)s+=a[y*w+Math.min(w-1,Math.max(0,x))];for(let x=0;x<w;x++){o[y*w+x]=s*k;s+=a[y*w+Math.min(w-1,x+r+1)]-a[y*w+Math.max(0,x-r)]}}
 const q=new Float32Array(a.length);for(let x=0;x<w;x++){let s=0;for(let y=-r;y<=r;y++)s+=o[Math.min(h-1,Math.max(0,y))*w+x];for(let y=0;y<h;y++){q[y*w+x]=s*k;s+=o[Math.min(h-1,y+r+1)*w+x]-o[Math.max(0,y-r)*w+x]}}return q}
// the words are drawn once, then turned into a groove with a raised lip, like a finger leaves
function carve(draw,w,h,k){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.scale(k,k);x.lineJoin=x.lineCap='round';x.fillStyle=x.strokeStyle='#000';draw(x);
 const d=x.getImageData(0,0,w,h).data,a=new Float32Array(w*h);for(let i=0;i<a.length;i++)a[i]=d[i*4+3]/255;const r=Math.max(1,Math.round(1.1*k)),s=blur(blur(a,w,h,r),w,h,r),b=blur(blur(s,w,h,Math.round(3.6*k)),w,h,Math.round(2.4*k));
 for(let i=0;i<a.length;i++)a[i]=Math.max(0,b[i]-s[i]*.95)*.5-s[i]*.5;return a}
function layout(){const b=hero.getBoundingClientRect();W=Math.round(b.width);H=Math.round(b.height);const small=W<900;S=Math.min(devicePixelRatio||1,1.6)*q;cv.width=Math.round(W*S);cv.height=Math.round(H*S);cv.style.height=H+'px';
 const rc=rows.map(e=>{const r=e.getBoundingClientRect();return{x:r.left-b.left,y:r.top-b.top,h:r.height,w:r.width}});pitch=rc[0].h;left=rc[0].x;sea=small?W*.80:W*.775;
 const right=Math.max(...rows.map(e=>{const s=e.firstElementChild.getBoundingClientRect();return s.right-b.left}));sea=Math.max(sea,right+(small?34:70));
 rows.forEach((e,i)=>st[i].y=rc[i].y+rc[i].h/2);
 const k=Math.min(1,1500/W),w=Math.round(W*k),h=Math.round(H*k),cs=getComputedStyle(rows[0]),fs=parseFloat(cs.fontSize),font=`${fs}px Gochi`;
 const pen=x=>{x.font=font;x.textBaseline='alphabetic';x.lineWidth=fs*.03};
 const a=carve(x=>{pen(x);rows.forEach((e,i)=>{const s=e.firstElementChild.getBoundingClientRect(),y=st[i].y+fs*.29,X=s.left-b.left+parseFloat(getComputedStyle(e.firstElementChild).paddingLeft);x.fillText(e.firstElementChild.textContent,X,y);x.strokeText(e.firstElementChild.textContent,X,y);x.lineWidth=fs*.11;x.beginPath();x.ellipse(rc[i].x+fs*.36,st[i].y,fs*.25,fs*.235,.3,.35,6.45);x.stroke();x.lineWidth=fs*.03})},w,h,k);
 const big=small?fs*2:fs*2.3,mid=(st[0].y+st[N-1].y)/2;const f=carve(x=>{pen(x);x.font=`${big}px Gochi`;x.lineWidth=big*.07;const l=['All set!','See you soon.'];x.fillText(l[0],left+8,mid-big*.12);x.strokeText(l[0],left+8,mid-big*.12);x.font=`${big*.66}px Gochi`;x.lineWidth=big*.05;x.fillText(l[1],left+10,mid+big*.78);x.strokeText(l[1],left+10,mid+big*.78)},w,h,k);
 const px=new Uint8Array(w*h*3);for(let i=0;i<a.length;i++){px[i*3]=Math.max(0,Math.min(255,(a[i]+.5)*255));px[i*3+1]=Math.max(0,Math.min(255,(f[i]+.5)*255))}
 // flip rows for WebGL
 const fl=new Uint8Array(px.length);for(let y=0;y<h;y++)fl.set(px.subarray(y*w*3,(y+1)*w*3),(h-1-y)*w*3);
 gl.activeTexture(gl.TEXTURE2);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,w,h,0,gl.RGB,gl.UNSIGNED_BYTE,fl);gl.viewport(0,0,cv.width,cv.height);need=true}
let q=1,slow=0,frames=0;
const ez=x=>1-Math.pow(1-x,2.6),io=x=>x*x*(3-2*x);
function step(now){for(const s of st){if(s.t>=0){const t=(now-s.t)/1000,R=s.full;if(t<1.15)s.reach=R*ez(t/1.15);else if(t<1.4)s.reach=R;else if(t<4)s.reach=R*(1-io((t-1.4)/2.6));else{s.reach=0;s.t=-1}
   s.max=Math.max(s.max,s.reach);s.wet=1}else if(s.wet>0){s.wet=Math.max(0,s.wet-s.dt/9000);if(!s.wet)s.max=0}
  s.erase=s.got?Math.max(s.erase||0,s.reach):s.erase||0;if(!s.got&&s.back<1)s.back=Math.min(1,s.back+s.dt/700)}
 if(fin.t>=0){fin.p=Math.min(1,Math.max(0,(now-fin.t)/900));if(fin.p==1)fin.t=-1}if(!fin.on&&fin.p>0)fin.p=0}
function draw(now){if(!ok)return;const dt=Math.min(100,now-last);last=now;st.forEach(s=>s.dt=dt);step(now);const r=[],qv=[];for(const s of st){r.push(s.y,s.reach,s.max,s.wet);qv.push((s.erase||0)+(s.got&&s.reach==0&&s.t<0?1e4:0),s.got?1:s.back,s.got?1:0,0)}
 gl.uniform2f(U.R,W,H);gl.uniform1f(U.S,S);gl.uniform1f(U.T,calm?4:now/1000%4000);gl.uniform1f(U.sea,sea);gl.uniform1f(U.pit,pitch);gl.uniform1f(U.fin,fin.p);gl.uniform4fv(U.r,r);gl.uniform4fv(U.q,qv);gl.drawArrays(gl.TRIANGLES,0,3)}
let prev=0,tick=0;function loop(now){requestAnimationFrame(loop);if(!vis||document.hidden)return;const busy=st.some(s=>s.t>=0||s.back<1)||fin.t>=0;tick++;if(!busy&&!need&&(calm||tick%2))return;
 if(prev&&busy){const g=now-prev;frames++;if(g>42)slow++;if(frames==14){if(slow>7&&q>.42){q*=.7;layout()}frames=slow=0}}prev=now;need=false;draw(now)}
function tell(i){const g=st.filter(s=>s.got).length;count.textContent=g?`${g} of ${N} ready`:'Tap each one you have.';if(i>=0)say.innerHTML=INFO[i];again.hidden=!g}
function pick(i){const s=st[i];s.got=!s.got;rows[i].setAttribute('aria-pressed',s.got);if(s.got){s.erase=0;s.full=sea-left+(W<900?40:34);if(ok&&!calm){s.t=performance.now()}else s.erase=1e4}else{s.erase=0;s.back=0;s.t=-1;s.reach=0}
 const all=st.every(s=>s.got);if(all){say.innerHTML='That’s everything on the new client list. We reopen January 4th, 2027.';fin.on=true;if(ok)fin.t=performance.now()+(calm?0:3700);$('done').hidden=false}else{fin.on=false;fin.t=-1;fin.p=0;$('done').hidden=true}
 need=true;tell(all?-1:i)}
rows.forEach((e,i)=>e.onclick=()=>{touched=true;pick(i)});let touched=false;const intro=say.textContent;
again.onclick=()=>{st.forEach((s,i)=>{if(s.got){s.got=false;s.erase=0;s.back=0;s.t=-1;s.reach=0;rows[i].setAttribute('aria-pressed',false)}});fin.on=false;fin.p=0;fin.t=-1;$('done').hidden=true;need=true;say.textContent=intro;tell(-1);rows[0].focus({preventScroll:true})};
const pic=s=>new Promise((r,j)=>{const i=new Image;i.onload=()=>r(i);i.onerror=j;i.src=s});
(async()=>{try{gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'high-performance'});if(!gl)throw 0;
 const [a,m]=await Promise.all([pic('assets/sand.webp'),pic('assets/maps.webp'),document.fonts.load('40px Gochi')]);
 const pr=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h));gl.attachShader(pr,h)}
 gl.linkProgram(pr);gl.useProgram(pr);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,'a');gl.vertexAttribPointer(gl.getAttribLocation(pr,'a'),2,gl.FLOAT,false,0,0);
 for(const k of['R','S','T','sea','pit','fin','r','q','A','M','X'])U[k]=gl.getUniformLocation(pr,k);tex(0,a);tex(1,m);tex(2);gl.uniform1i(U.A,0);gl.uniform1i(U.M,1);gl.uniform1i(U.X,2);
 layout();ok=true;draw(performance.now());hero.classList.add('gl');requestAnimationFrame(loop);let z;new ResizeObserver(()=>{clearTimeout(z);z=setTimeout(()=>{if(hero.clientWidth!=W||Math.abs(hero.clientHeight-H)>2)layout()},120)}).observe(hero);
 new IntersectionObserver(e=>{vis=e[0].isIntersecting}).observe(hero);cv.addEventListener('webglcontextlost',e=>{e.preventDefault();ok=false;hero.classList.remove('gl')});
 // once: the first wave reaches in and slides back, touching nothing
 if(!calm)setTimeout(()=>{if(!touched&&!st[2].got){const s=st[2];s.full=(sea-left)*.42;s.t=performance.now()}},900)}catch(e){hero.classList.remove('gl');console.warn('sand drawing is off',e&&e.message||'')}})();
// the note keeps the height of its longest text, so nothing moves when it changes
const ALL='That’s everything on the new client list. We reopen January 4th, 2027.';function hold(){const g=say.cloneNode();g.removeAttribute('id');g.removeAttribute('aria-live');g.style.cssText='position:absolute;visibility:hidden;min-height:0;width:'+say.clientWidth+'px';say.parentNode.append(g);let m=0;for(const t of[intro,ALL,...INFO]){g.innerHTML=t;m=Math.max(m,g.offsetHeight)}g.remove();say.style.minHeight=m+'px'}
hold();document.fonts.ready.then(hold);let hw=innerWidth;addEventListener('resize',()=>{if(innerWidth!=hw){hw=innerWidth;hold()}});
document.querySelectorAll('.stay').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();menu(false)}));
const mb=$('mb'),ul=$('menu');function menu(v){ul.classList.toggle('on',v);mb.setAttribute('aria-expanded',v);mb.textContent=v?'Close':'Menu'}
mb.onclick=()=>menu(!ul.classList.contains('on'));ul.addEventListener('click',()=>menu(false));addEventListener('keydown',e=>{if(e.key=='Escape'&&ul.classList.contains('on')){menu(false);mb.focus()}});
$('form').onsubmit=e=>{e.preventDefault();$('note').textContent='This is a design preview. Please contact The Tax Ladies at (910) 754-8979.'};
})();
