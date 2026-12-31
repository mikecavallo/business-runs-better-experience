(()=>{
const hero=document.getElementById('hero'),cv=document.getElementById('leaf'),x=cv.getContext('2d'),dial=document.getElementById('dial'),out=document.getElementById('temp'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cl=v=>v<0?0:v>1?1:v,mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
let M,W,H,img,T=90,auto=0,want=0;
const im=new Image;im.onload=()=>{size();play()};im.src='assets/leaf.webp';
function size(){
  if(!im.naturalWidth)return;W=Math.round(Math.min(1100,Math.max(520,cv.clientWidth*Math.min(devicePixelRatio||1,1.5))));H=Math.round(W*800/1500);cv.width=W;cv.height=H;
  const c=document.createElement('canvas');c.width=W;c.height=H*5;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0,W,H*5);const d=g.getImageData(0,0,W,H*5).data,n=W*H;M=[];
  for(let k=0;k<5;k++){const a=new Uint8Array(n);for(let i=0,o=k*n*4;i<n;i++,o+=4)a[i]=d[o];M.push(a)}
  img=x.createImageData(W,H);const p=img.data;for(let i=0;i<n;i++)p[i*4+3]=M[4][i];draw()}
function draw(){
  want=0;const f=(T-90)/70;hero.style.backgroundColor=`rgb(${mix([18,40,15],[112,36,8],Math.pow(f,.6)).map(Math.round)})`;dial.style.setProperty('--v',f);
  const s=T<97?'Green leaf':T<115?'Yellowing':T<145?'Leaf drying':'Stem drying';out.innerHTML=`<b>${Math.round(T)}&deg;F</b><span>${s}</span>`;dial.setAttribute('aria-valuetext',`${Math.round(T)} degrees, ${s}`);
  if(!M)return;
  const y=cl((T-91)/14)*1.3,dr=cl((T-102)/30),st=cl((T-130)/28),G=[74,132,44],Y=mix([240,204,58],[222,142,40],dr*.85),V=mix(mix([190,214,130],[245,220,140],dr*.5),[120,62,22],st);
  const R=new Float32Array(256),Gg=new Float32Array(256),B=new Float32Array(256);for(let i=0;i<256;i++){const c=mix(G,Y,cl((y-i/255)*5));R[i]=c[0];Gg[i]=c[1];B[i]=c[2]}
  const[a,b,o,v,al]=M,p=img.data,n=W*H,u=(1-dr)/204,w=dr/204;
  for(let i=0,j=0;i<n;i++,j+=4){if(!al[i])continue;const h=a[i]*u+b[i]*w,k=v[i]*.00294,q=1-k,c=o[i];p[j]=(R[c]*q+V[0]*k)*h;p[j+1]=(Gg[c]*q+V[1]*k)*h;p[j+2]=(B[c]*q+V[2]*k)*h}
  x.putImageData(img,0,0)}
const ask=()=>{if(!want)want=requestAnimationFrame(draw)};
function play(){if(calm){T=130;dial.value=130;draw();return}
  let l=0;const f=t=>{if(!auto)return;const d=l?Math.min(50,t-l):16;l=t;T=Math.min(130,T+d*(T<106?.0062:.012));dial.value=T;draw();if(T<130)auto=requestAnimationFrame(f);else auto=0};setTimeout(()=>{if(auto!==-1)auto=requestAnimationFrame(f)},500)}
const stop=()=>{if(auto>0)cancelAnimationFrame(auto);auto=auto?0:-1};
dial.addEventListener('pointerdown',stop);dial.addEventListener('keydown',stop);dial.addEventListener('input',()=>{if(auto>0)stop();T=+dial.value;ask()});
let rt,lw=innerWidth;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{if(innerWidth!==lw){lw=innerWidth;size()}},200)});
})();
