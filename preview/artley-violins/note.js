// A computer-made bowed open string. kind: 0 violin, 1 viola, 2 cello. Returns mono samples.
export function note(f,kind,sr,sec=2.6){
  const n=Math.floor(sr*sec),o=new Float32Array(n),T=2*Math.PI;let seed=Math.round(f*97)|1;
  const rnd=()=>{seed=(seed*16807)%2147483647;return seed/1073741823.5-1};
  // broad body resonances [Hz, width, gain] for each size of box
  const R=[[[280,60,1.5],[460,90,1.6],[1000,260,.7],[2700,900,2.6]],[[220,50,1.5],[350,80,1.5],[850,240,.8],[2100,800,2]],[[100,28,1.5],[180,45,1.7],[420,140,.8],[1400,700,1.7]]][kind];
  const body=q=>{let g=.35;for(const[c,w,a]of R)g+=a/(1+((q-c)/w)**2);return g};
  const top=Math.min(kind===2?5200:8200,sr*.45),K=Math.min(60,Math.floor(top/f)),A=[],ph=[],ch=[];
  for(let k=1;k<=K;k++){A.push(body(k*f)/k*Math.exp(-k*f/(kind===2?5200:kind===1?7000:8500))*(k%7?1:.35));ph.push((rnd()+1)*Math.PI);ch.push(.5+.5*Math.abs(rnd()))}
  const at=kind===2?.16:kind===1?.12:.09,rel=.55;let p=0,w1=0,w2=0,s1=0,s2=0,lp=0,peak=0;
  for(let i=0;i<n;i++){
    const t=i/sr;
    if(i%64===0){s1+=(rnd()-s1)*.04;s2+=(rnd()-s2)*.03}
    w1+=(s1-w1)*.002;w2+=(s2-w2)*.002;                      // slow unevenness of a real bow arm
    p+=T*f*(1+w1*.0022-.006*Math.exp(-t/.03))/sr;if(p>T*1e4)p-=T*1e4;
    const env=(1-Math.exp(-t/(at*.45)))*(t>sec-rel?Math.pow((sec-t)/rel,1.8):1),press=(1+w2*.35);
    let v=0;for(let k=0;k<K;k++){const open=1-Math.exp(-t/(at*(.35+ch[k]*.05*k)));v+=A[k]*open*Math.sin((k+1)*p+ph[k])}
    lp+=(rnd()-lp)*.35;const hiss=(rnd()-lp)*.018*(1+2.2*Math.exp(-t/.07));
    o[i]=(v*press+hiss*3)*env;peak=Math.max(peak,Math.abs(o[i]));
  }
  for(let i=0;i<n;i++)o[i]*=.8/peak;
  return o;
}
export const HZ={C2:65.406,G2:97.999,C3:130.813,D3:146.832,G3:195.998,A3:220,D4:293.665,A4:440,E5:659.255};
