(()=>{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
// ---- the wall clock: six linear light passes, summed on the page ----
const N=['amb','top','left','right','bottom','dial'],MAX={"amb": 0.1433, "top": 4.4883, "left": 1.96, "right": 1.9463, "bottom": 4.4336, "dial": 6.7734},GAIN={amb:.26,top:.6,left:.6,right:.6,bottom:.6,dial:.4};
const P=[.5162,.1029,.8538,.7661],DC=[.685,.4558],hero=$('.hero'),sc=$('.scene'),cv=$('.scene canvas'),say=$('#say'),fix=$('#fix');
const gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});const MQ=matchMedia('(max-width:980px),(max-aspect-ratio:23/20)');let U={},ready=false,W=1,H=1,view=[0,0,1,1],q=1;
const st={};N.forEach(n=>st[n]={v:0,warm:0,on:n==='amb',t0:0,seq:null});st.amb.v=1;
const VS='attribute vec2 p;varying vec2 u;uniform vec4 w;void main(){u=w.xy+(p*.5+.5)*w.zw;u.y=1.-u.y;gl_Position=vec4(p,0,1);}';
const FS='precision highp float;varying vec2 u;'+N.map((_,i)=>`uniform sampler2D t${i};`).join('')+'uniform vec4 a[6];float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}vec3 L(vec3 c){return pow(c,vec3(2.4));}void main(){vec3 c=vec3(0.);'+N.map((_,i)=>`if(a[${i}].x+a[${i}].y+a[${i}].z>0.)c+=L(texture2D(t${i},u).rgb)*a[${i}].rgb;`).join('')+'c=pow(1.-exp(-c),vec3(1./2.2));c+=(h(gl_FragCoord.xy)-.5)*.012;gl_FragColor=vec4(c,1.);}';
function place(){W=sc.clientWidth;H=sc.clientHeight;const ph=MQ.matches,z=ph?1.16:1,s=Math.max(W/2,H)*z,iw=2*s,ih=s;let x=(ph?.5:W<1100?.71:.725)*W-DC[0]*iw,y=(ph?H*.5-.435*ih:(H-ih)*.3);x=Math.min(0,Math.max(W-iw,x));y=Math.min(0,Math.max(H-ih,y));
 view=[x,y,iw,ih];const k=(P[2]-P[0])*iw/1040,hd=$('.hands'),S=600*k;hd.style.cssText=`left:${x+DC[0]*iw-S/2}px;top:${y+DC[1]*ih-S/2}px;width:${S}px;height:${S}px`;
 const X=v=>x+P[0]*iw+v*k,Y=v=>y+P[1]*ih+v*k;[['top',0,0,1040,232],['left',0,232,184,630],['dial',184,232,672,630],['right',856,232,184,630],['bottom',0,862,1040,168]].forEach(([n,a,b,c,d])=>{$(`[data-t=${n}]`).style.cssText=`left:${X(a)}px;top:${Y(b)}px;width:${c*k}px;height:${d*k}px`});
 const po=$('.poster');po.style.cssText=document.documentElement.classList.contains('nogl')?`left:${x}px;top:${y}px;width:${iw}px;height:${ih}px`:'';
 if(gl){const d=Math.min(devicePixelRatio||1,2)*q,c=Math.min(1,2000/(iw*d));cv.width=Math.round(W*d*c);cv.height=Math.round(H*d*c);draw()}}
function draw(){if(!gl||!ready)return;gl.viewport(0,0,cv.width,cv.height);const[x,y,iw,ih]=view;gl.uniform4f(U.w,-x/iw,(ih+y-H)/ih,W/iw,H/ih);
 const a=new Float32Array(24);N.forEach((n,i)=>{const s=st[n],g=GAIN[n]*MAX[n]*s.v,w=s.warm;a[i*4]=g;a[i*4+1]=g*(1-.38*w);a[i*4+2]=g*(1-.68*w)});gl.uniform4fv(U.a,a);gl.drawArrays(gl.TRIANGLES,0,3)}
// tube start: warm glow, one soft dip, then it holds. Never more than two dips a second in all.
function lamp(s,t){const e=(t-s.t0)/1e3;if(s.seq==='on'){if(e<.28){s.v=.10*e/.28;s.warm=1}else if(e<.44){s.v=.10+.5*(e-.28)/.16;s.warm=.5}else if(e<.62){s.v=.6-.22*Math.sin((e-.44)/.18*Math.PI);s.warm=.4}else if(e<1.7){const p=1-Math.pow(1-(e-.62)/1.08,3);s.v=.6+.4*p;s.warm=.4*(1-p)}else{s.v=1;s.warm=0;s.seq=null}}
 else if(s.seq==='off'){if(e<.3)s.v=s.from*Math.pow(1-e/.3,2);else{s.v=0;s.seq=null}}
 else if(s.seq==='try'){s.v=.035+.03*Math.sin(e*2.2);s.warm=1;return e<14}return s.seq}
// ---- hands ----
const now=()=>{const d=new Date;return(d.getHours()%12)*60+d.getMinutes()+d.getSeconds()/60};let shown=155,sw=null,first=true;
const hands=()=>{$('#hh').setAttribute('transform',`rotate(${(shown/2%360).toFixed(2)})`);$('#mh').setAttribute('transform',`rotate(${(shown*6%360).toFixed(2)})`)};hands();
function sweep(t){let to=now();while(to<=shown+.02)to+=720;if(to-shown>719)return;sw={a:shown,b:to,t0:t,d:Math.min(3600,1500+(to-shown)*4)}}
let raf=0,last=0,slow=0,auto=0;
function loop(t){raf=0;let busy=false;N.forEach(n=>{const s=st[n];if(s.seq&&lamp(s,t))busy=true});draw();
 if(sw){const p=Math.max(0,Math.min(1,(t-sw.t0)/sw.d)),e=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;shown=sw.a+(sw.b-sw.a)*e;hands();if(p>=1){sw=null;shown=now();hands()}else busy=true}
 if(last&&t-last>34&&t-last<500&&q>.4){if(++slow>5){slow=0;q=q>.75?.7:.4;place()}}last=busy?t:0;if(busy&&seen)raf=requestAnimationFrame(loop);else if(q<1&&!busy){q=1;place()}}
const wake=()=>{if(!raf&&seen)raf=requestAnimationFrame(loop)};let seen=true;
function set(n,on,quiet){const s=st[n];if(s.on===on&&s.seq!=='try')return;s.on=on;const b=$(`[data-t=${n}]`);b&&b.setAttribute('aria-pressed',String(on));const t=performance.now();
 if(RM){s.seq=null;s.v=+on;s.warm=0;if(n==='dial'&&on){shown=now();hands()}draw()}else{s.from=s.v;s.t0=t;s.seq=on?'on':'off';if(n==='dial'){if(on)sweep(t+650);else if(sw){sw=null;shown=((shown%720)+720)%720}else shown=now()}wake()}
 if(n==='dial'){clearTimeout(auto);if(document.documentElement.classList.contains('nogl'))$('.poster').style.opacity=on?1:.35}
 if(!quiet)tell(n,on)}
const TB=['top','left','right','bottom','dial'];
function tell(n,on){const lit=TB.filter(k=>st[k].on).length;fix.textContent=!st.dial.on?'Light the dial':lit<5?'Light the rest':'Switch it all off';
 say.textContent=n==='dial'&&on?'There it goes. The hands now show your time.':!st.dial.on&&lit===0?'All dark. The hands have stopped.':!st.dial.on?'The dial is dark and the hands have stopped.':lit<5?'Tap a dark part to light it again.':'Every part of the sign has its own tube. Tap one.'}
$$('.tubes button').forEach(b=>b.onclick=()=>set(b.dataset.t,!st[b.dataset.t].on));
fix.onclick=()=>{if(!st.dial.on)set('dial',true);else if(TB.some(k=>!st[k].on)){let d=0;TB.filter(k=>!st[k].on).forEach(k=>RM?set(k,true):setTimeout(()=>set(k,true),520*d++))}else{TB.forEach(k=>set(k,false,true));tell('all',false)}};
const up=()=>document.documentElement.classList.add('up');function start(){ready=true;up();place();if(RM){TB.forEach(k=>set(k,true,true));tell('dial',true);return}
 [['top',250],['left',820],['right',820],['bottom',1400]].forEach(([n,d])=>setTimeout(()=>set(n,true,true),d));setTimeout(()=>{if(!st.dial.on){st.dial.seq='try';st.dial.t0=performance.now();wake()}},1500);auto=setTimeout(()=>{if(!st.dial.on)set('dial',true)},9500)}
function nogl(){up();document.documentElement.classList.add('nogl');place();TB.forEach(k=>{st[k].on=true;$(`[data-t=${k}]`).setAttribute('aria-pressed','true')});shown=now();hands();tell('dial',true)}
if(!gl)nogl();else{const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o},p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(p);gl.useProgram(p);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(p,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);U={w:gl.getUniformLocation(p,'w'),a:gl.getUniformLocation(p,'a')};place();
 Promise.all(N.map((n,i)=>new Promise((ok,no)=>{const m=new Image;m.onload=()=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,m);[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]].forEach(a=>gl.texParameteri(gl.TEXTURE_2D,...a));gl.uniform1i(gl.getUniformLocation(p,'t'+i),i);ok()};m.onerror=no;m.src=`assets/l-${n}.webp`}))).then(start,nogl);cv.addEventListener('webglcontextlost',nogl)}
addEventListener('resize',place);new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen){last=0;wake()}}).observe(hero);
setInterval(()=>{if(st.dial.on&&!sw&&!document.hidden){shown=now();hands()}},5000);
// ---- the years: a split-flap that runs to each date in their story ----
const YR=[1904,1976,1979,1984,1997,2002,2005,2016],cards=$('#cards');let yi=0,run=0;cards.innerHTML='<div class="d"><i class="up"><b>0</b></i><i class="lo"><b>0</b></i><i class="ft"><b>0</b></i><i class="fb"><b>0</b></i></div>'.repeat(4);
const DG=[...cards.children].map(el=>({el,v:0,want:0,busy:false})),setD=(d,v)=>{d.v=v;d.el.querySelectorAll('b').forEach(b=>b.textContent=v)};
function spin(d){if(d.v===d.want||d.busy)return;const n=(d.v+1)%10,[u,l,f,b]=d.el.querySelectorAll('b'),left=(d.want-d.v+10)%10,s=left>2?46:left>1?70:130;d.busy=true;f.textContent=d.v;b.textContent=n;u.textContent=n;l.textContent=d.v;d.el.style.setProperty('--s',s+'ms');d.el.classList.remove('go');void d.el.offsetWidth;d.el.classList.add('go');setTimeout(()=>{setD(d,n);d.el.classList.remove('go');d.busy=false;spin(d)},s*2+12)}
function year(i,quiet){yi=(i+YR.length)%YR.length;const y=String(YR[yi]);DG.forEach((d,k)=>{d.want=+y[k];RM?setD(d,d.want):spin(d)});$$('.story span').forEach(s=>s.classList.toggle('on',s.dataset.y.split(' ').includes(y)));if(!quiet){const s=$('.story span.on');$('#yr').textContent=y+'. '+s.textContent}}
'1904'.split('').forEach((c,k)=>setD(DG[k],RM?+c:0));$('#prev').onclick=()=>year(yi-1);$('#next').onclick=()=>year(yi+1);cards.onclick=()=>year(yi+1);$$('.story b').forEach(b=>b.onclick=()=>year(YR.indexOf(+b.textContent)));
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();year(0,true)}},{threshold:.4}).observe(cards);
// ---- the door sign: their real hours ----
const DY=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],OD=[1,2,3,4,5,6,0],OPEN=[1,2,4,5],A=540,B=1080,grid=$('#grid'),tm=$('#time'),door=$('.door'),sign=$('#sign');
grid.innerHTML=OD.map(d=>`<button data-d="${d}" aria-pressed="false"><span>${DY[d]}</span><span class="bar">${OPEN.includes(d)?[[600,750],[810,1020]].map(([a,b])=>`<i style="left:${(a-A)/5.4}%;width:${(b-a)/5.4}%"></i>`).join('')+'<span class="vh">10am - 5pm</span>':`<em>${d===3?'Closed (house calls)':'Closed'}</em>`}</span></button>`).join('')+'<div class="cur"></div>';
const CLK='<svg viewBox="-50 -50 100 100"><circle r="46" fill="#fff" stroke="currentColor" stroke-width="5"/>'+[...Array(12)].map((_,i)=>`<path d="M0-39V-32" stroke="currentColor" stroke-width="4" transform="rotate(${i*30})"/>`).join('')+'<path d="M0 6V-22" stroke="#b3121d" stroke-width="7" transform="rotate(45)"/><path d="M0 7V-34" stroke="#b3121d" stroke-width="5" transform="rotate(180)"/><circle r="5" fill="#b3121d"/></svg>';
const FACE={open:['<strong>Open</strong>',''],lunch:[CLK+'<em>Closed for lunch until 1:30pm</em>',''],calls:['<strong>Closed</strong><em>House calls today</em>','shut'],shut:['<strong>Closed</strong>','shut']};let day=1,min=660,face='',side=0,isLive=false;
const T12=m=>`${Math.floor(m/60)%12||12}:${String(Math.floor(m%60)).padStart(2,'0')}${m<720?'am':'pm'}`;
function shop(d,m,live){day=d;min=m;isLive=!!live;const s=d===3?'calls':!OPEN.includes(d)?'shut':m>=750&&m<810?'lunch':m>=600&&m<1020?'open':'shut';
 if(s!==face){const F=sign.children,first=!face;if(!first)side++;const el=F[side%2];el.innerHTML=FACE[s][0];el.className='f'+(side%2?' k':'')+' '+FACE[s][1];sign.style.transform=`rotateY(${side*180}deg)`;face=s;if(!first){door.classList.remove('sw');void door.offsetWidth;door.classList.add('sw')}}
 grid.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.d===d)));const c=Math.max(A,Math.min(B,m));grid.querySelector('.cur').style.opacity=m<A||m>B?0:1;tm.value=c;tm.setAttribute('aria-valuetext',T12(c));const b=grid.querySelector('.bar'),g=grid.getBoundingClientRect(),r=b.getBoundingClientRect();grid.querySelector('.cur').style.left=r.left-g.left+(c-A)/540*r.width-1+'px';
 $('#when').textContent=`${live?'Right now, ':''}${DY[d]} ${T12(m)}: ${{open:'open',lunch:'closed for lunch until 1:30pm',calls:'closed, out on house calls',shut:'closed'}[s]}`}
function live(){const p=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',weekday:'long',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date).map(x=>[x.type,x.value]));shop(DY.indexOf(p.weekday),+p.hour*60+ +p.minute,true)}
live();$('#now').onclick=live;tm.oninput=()=>shop(day,+tm.value);let drag=false;const at=e=>{const r=grid.querySelector('.bar').getBoundingClientRect(),b=document.elementFromPoint(r.left+10,e.clientY)?.closest('#grid button');shop(b?+b.dataset.d:day,Math.round(Math.max(A,Math.min(B,A+(e.clientX-r.left)/r.width*540))/10)*10)};
grid.addEventListener('pointerdown',e=>{if(e.target.closest('.bar')){drag=true;at(e)}});grid.addEventListener('pointermove',e=>{if(drag&&e.buttons)at(e)});['pointerup','pointercancel','pointerleave'].forEach(n=>grid.addEventListener(n,()=>drag=false));
grid.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&(!e.target.closest('.bar')||!e.detail))shop(+b.dataset.d,Math.max(A,Math.min(B,min)))});addEventListener('resize',()=>shop(day,min,isLive));
// ---- menu, links that stay, form ----
const bg=$('.burger'),mn=$('#menu'),shut=()=>{mn.classList.remove('on');bg.setAttribute('aria-expanded','false')};bg.onclick=()=>bg.setAttribute('aria-expanded',String(mn.classList.toggle('on')));mn.onclick=e=>{if(e.target.matches('a:not([data-stay])'))shut()};addEventListener('keydown',e=>{if(e.key==='Escape')shut()});
const sy=document.createElement('p');sy.id='stay';sy.setAttribute('role','status');document.body.append(sy);let sT;$$('[data-stay]').forEach(a=>a.onclick=e=>{e.preventDefault();sy.textContent='This preview is the homepage only.';sy.classList.add('on');clearTimeout(sT);sT=setTimeout(()=>sy.classList.remove('on'),2600)});
$('form').onsubmit=e=>{e.preventDefault();const f=e.target,b=[...f.elements].find(x=>x.willValidate&&!x.checkValidity());if(b){b.focus();$('#fs').textContent=b.name==='email'?'Please enter a valid email address':'Please enter '+({name:'your name',subject:'a subject',message:'a message'})[b.name];return}$('#fs').textContent='Preview only. Nothing was sent.'};
window.__c=()=>({raf:!!raf,q,shown,sw:!!sw,face,y:YR[yi],d:DG.map(d=>d.v).join(''),st:TB.map(k=>+st[k].v.toFixed(2))});
})();
