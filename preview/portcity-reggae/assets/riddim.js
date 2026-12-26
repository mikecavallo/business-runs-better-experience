// An original one-drop loop, rendered once in the browser into four separate stems.
window.Riddim=(()=>{
const BPM=148,B=60/BPM,BAR=B*4,BARS=16,LEN=BAR*BARS,SR=32000,TAIL=1.2,E=B/2;
const f=m=>440*2**((m-69)/12);
// two bars each: chord notes and a bass figure [eighth, note, length in eighths]
const EM={c:[64,67,71],b:[[2,40,1.6],[4,40,.9],[6,43,.9],[7,45,.9],[8,47,1.8],[11,45,.9],[12,43,.9],[14,38,1.6]]},
 AM={c:[64,69,72],b:[[2,45,1.6],[4,45,.9],[6,40,1.6],[8,45,1.6],[11,43,.9],[12,40,1.5],[14,43,1.5]]},
 C={c:[64,67,72],b:[[2,36,1.6],[4,36,.9],[6,40,.9],[7,43,.9],[8,43,1.8],[12,40,1.5],[14,36,1.5]]},
 D={c:[66,69,74],b:[[2,38,1.6],[4,38,.9],[6,42,.9],[7,45,.9],[8,45,1.8],[11,42,1],[12,40,1],[14,38,1.5]]};
const SONG=[EM,EM,AM,EM,C,D,EM,EM];
const swing=i=>i*E+(i%2?E*.16:0);
function noise(x){const b=x.createBuffer(1,SR,SR),d=b.getChannelData(0);let s=7;for(let i=0;i<SR;i++){s=(s*16807)%2147483647;d[i]=s/1073741823-1}return b}
function env(x,t,a,peak,dec,out){const g=x.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(.0006,t+a+dec);g.connect(out);return g}
function osc(x,type,fr,t,len,out,det=0){const o=x.createOscillator();o.type=type;o.frequency.value=fr;o.detune.value=det;o.connect(out);o.start(t);o.stop(t+len);return o}
const parts=[
 x=>{const N=noise(x),hit=(t,type,fr,q,peak,dec,off=0)=>{const s=x.createBufferSource();s.buffer=N;const w=x.createBiquadFilter();w.type=type;w.frequency.value=fr;w.Q.value=q;s.connect(w);w.connect(env(x,t,.001,peak,dec,x.destination));s.start(t,off,dec+.1)};
  const drum=(t,a,b,peak,dec)=>{const o=osc(x,"sine",a,t,dec+.1,env(x,t,.002,peak,dec,x.destination));o.frequency.exponentialRampToValueAtTime(b,t+.09)};
  for(let k=0;k<BARS;k++){const T=k*BAR;
   drum(T+2*B,150,52,.95,.34);hit(T+2*B,"bandpass",1750,3.2,.95,.07,.2);osc(x,"triangle",820,T+2*B,.06,env(x,T+2*B,.001,.3,.05,x.destination));
   for(let i=0;i<8;i++)hit(T+swing(i),"highpass",8200,.7,i%2?.1:.2,i==5?.16:.045,(i*.07)%.8);
   if(k%4==3){[5,6,7].forEach((i,n)=>drum(T+swing(i),[260,210,165][n],[180,140,105][n],.5,.22));hit(T+swing(7),"bandpass",2100,1.2,.35,.12,.4)}
   if(k%8==0)hit(T,"highpass",5200,.4,.11,.8,.1)}},
 x=>SONG.forEach((s,k)=>s.b.forEach(([i,n,l])=>{const t=k*2*BAR+swing(i),d=l*E*1.02,lp=x.createBiquadFilter();lp.type="lowpass";lp.frequency.setValueAtTime(1300,t);lp.frequency.exponentialRampToValueAtTime(420,t+.2);lp.Q.value=1.1;
   const g=x.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.62,t+.012);g.gain.linearRampToValueAtTime(.46,t+d*.7);g.gain.linearRampToValueAtTime(0,t+d+.03);g.connect(lp);lp.connect(x.destination);
   osc(x,"triangle",f(n),t,d+.06,g);const h=x.createGain();h.gain.value=.36;h.connect(g);osc(x,"sawtooth",f(n),t,d+.06,h);const s2=x.createGain();s2.gain.value=.55;s2.connect(g);osc(x,"sine",f(n),t,d+.06,s2)})),
 x=>SONG.forEach((s,k)=>{for(let q=0;q<2;q++)for(const b of[1,3]){const t=(k*2+q)*BAR+b*B,hp=x.createBiquadFilter(),lp=x.createBiquadFilter();hp.type="highpass";hp.frequency.value=420;lp.type="lowpass";lp.frequency.value=3400;hp.connect(lp);lp.connect(x.destination);
   s.c.forEach((n,j)=>{const at=t+j*.006,g=env(x,at,.002,.17,.12,hp);osc(x,"sawtooth",f(n+12),at,.2,g,-5);osc(x,"square",f(n+12),at,.2,g,6)});
   if((k*2+q)%4==3&&b==3){const at=t+E;s.c.forEach(n=>osc(x,"sawtooth",f(n+12),at,.16,env(x,at,.002,.1,.09,hp)))}}}),
 x=>SONG.forEach((s,k)=>{for(let q=0;q<2;q++)for(const i of[1,2,3,5,6,7]){const main=i%4==2,t=(k*2+q)*BAR+swing(i),d=main?.16:.09;s.c.forEach((n,j)=>{const m=main?n:n-12;const g=x.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(main?.1:.075,t+.008);g.gain.setValueAtTime(main?.1:.075,t+d);g.gain.linearRampToValueAtTime(0,t+d+.04);g.connect(x.destination);
   osc(x,"sine",f(m),t,d+.06,g);const h=x.createGain();h.gain.value=.6;h.connect(g);osc(x,"sine",f(m+12),t,d+.06,h);const h3=x.createGain();h3.gain.value=.34;h3.connect(g);osc(x,"sine",f(m+19),t,d+.06,h3)})}
   if(k%4==2){[[9,76,1],[10,79,1],[11,81,2],[13,79,1],[14,76,2.4]].forEach(([i,n,l])=>{const t=k*2*BAR+swing(i),g=env(x,t,.02,.13,l*E*1.3,x.destination);osc(x,"triangle",f(n),t,l*E*1.4,g);osc(x,"sine",f(n+12),t,l*E*1.4,g,4)})}})];
async function stem(p){const n=Math.ceil(LEN*SR),x=new OfflineAudioContext(1,n+Math.ceil(TAIL*SR),SR);p(x);const r=(await x.startRendering()).getChannelData(0),o=new Float32Array(n);o.set(r.subarray(0,n));for(let i=n;i<r.length;i++)o[i-n]+=r[i];
 const fps=50,w=SR/fps,en=new Float32Array(Math.floor(n/w));let mx=0;for(let k=0;k<en.length;k++){let s=0;for(let i=0;i<w;i++){const v=o[k*w+i];s+=v*v}en[k]=Math.sqrt(s/w);mx=Math.max(mx,en[k])}for(let k=0;k<en.length;k++)en[k]/=mx||1;return{o,en}}
let ready;const render=()=>ready||(ready=(async()=>{const r=[];for(const p of parts)r.push(await stem(p));return r})());
let ctx,ch=[],start=0,send,stems,on=false,master;
const MIX=[.95,.42,1.7,1.1],curve=(v,i)=>v<.02?0:Math.pow(v,1.7)*MIX[i];
return{LEN,BAR,render,get on(){return on},
 async play(v){const C=window.AudioContext||window.webkitAudioContext;if(!ctx){ctx=new C();master=ctx.createGain();const co=ctx.createDynamicsCompressor();co.threshold.value=-14;co.ratio.value=3.5;co.release.value=.18;master.connect(co);co.connect(ctx.destination);
   send=ctx.createGain();send.gain.value=0;const dl=ctx.createDelay(2),fb=ctx.createGain(),bp=ctx.createBiquadFilter(),wet=ctx.createGain();dl.delayTime.value=B*1.5;fb.gain.value=.62;bp.type="bandpass";bp.frequency.value=1100;bp.Q.value=.5;wet.gain.value=1.1;send.connect(dl);dl.connect(bp);bp.connect(fb);fb.connect(dl);bp.connect(wet);wet.connect(master);
   for(let i=0;i<4;i++){const g=ctx.createGain();g.connect(master);g.connect(send);ch.push(g)}}
  await ctx.resume();if(!stems)stems=await render();if(on)return;start=ctx.currentTime+.06;
  ch.forEach((g,i)=>{const b=ctx.createBuffer(1,stems[i].o.length,SR);b.copyToChannel(stems[i].o,0);const s=ctx.createBufferSource();s.buffer=b;s.loop=true;s.connect(g);s.start(start);g.src=s;g.gain.setValueAtTime(curve(v[i],i),ctx.currentTime)});master.gain.cancelScheduledValues(0);master.gain.setValueAtTime(.8,ctx.currentTime);on=true},
 stop(){if(!on)return;on=false;const t=ctx.currentTime;master.gain.setTargetAtTime(0,t,.05);ch.forEach(g=>g.src.stop(t+.3));setTimeout(()=>{if(!on)ctx.suspend()},420)},
 level(i,v){if(ctx)ch[i]&&ch[i].gain.setTargetAtTime(curve(v,i),ctx.currentTime,.015)},
 echo(d){if(ctx)send.gain.setTargetAtTime(d?.85:0,ctx.currentTime,.012)},
 pos(){return on?Math.max(0,ctx.currentTime-start-(ctx.outputLatency||0))%LEN:0},
 env(i){if(!on)return 0;const e=stems[i].en;return e[Math.min(e.length-1,Math.floor(this.pos()*50))]}}
})();
