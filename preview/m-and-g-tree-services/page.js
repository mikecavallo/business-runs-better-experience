/* Below the first screen: the fourteen rings, and the form that only previews. */
(function(){
"use strict";
var c=document.getElementById("rings"),calm=matchMedia("(prefers-reduced-motion: reduce)").matches,g=c&&c.getContext("2d");
if(g){var S=900,M=450,N=14,w=[],sum=0,i;for(i=0;i<N;i++){var q=.75+.5*Math.abs(Math.sin(i*2.3+1));w.push(q);sum+=q}
  function edge(a,r){return r*(1+.045*Math.sin(a*2+.6)+.028*Math.sin(a*3+2.1)+.012*Math.sin(a*7+1))}
  function loop(r,k){g.beginPath();for(var a=0;a<=6.3;a+=.03){var e=edge(a,r)+(k?Math.sin(a*41+k)*.9:0);g[a?"lineTo":"moveTo"](M+4+Math.cos(a)*e,M-8+Math.sin(a)*e)}g.closePath()}
  function draw(t){g.clearRect(0,0,S,S);var full=388,r=0,R=[0],n=t*N;for(i=0;i<N;i++){r+=w[i]/sum*full;R.push(r)}
    var f=Math.min(N-1,Math.floor(n)),now=n>=N?full:R[f]+(R[f+1]-R[f])*(n-f);if(now<4)return;
    loop(now+20,3);g.fillStyle="#4a3426";g.fill();loop(now+6,0);g.fillStyle="#b98a55";g.fill();loop(now,0);var h=g.createRadialGradient(M,M,10,M,M,full);h.addColorStop(0,"#b57a43");h.addColorStop(.35,"#dcae74");h.addColorStop(1,"#f0d3a2");g.fillStyle=h;g.fill();
    for(i=1;i<=N;i++)if(R[i]<=now+.5){for(var j=4;j>0;j--){loop(Math.max(2,R[i]-j*3),i);g.strokeStyle="rgba(122,72,30,"+(.1*(5-j)*.55)+")";g.lineWidth=3;g.stroke()}loop(R[i],i);g.strokeStyle="#7a481e";g.lineWidth=3.4;g.stroke()}
    g.strokeStyle="rgba(84,46,18,.55)";g.lineWidth=2.5;[.7,2.9,4.6].forEach(function(a,k){g.beginPath();g.moveTo(M+4+Math.cos(a)*now*.12,M-8+Math.sin(a)*now*.12);for(var z=.2;z<=[.72,.5,.6][k];z+=.06)g.lineTo(M+4+Math.cos(a+Math.sin(z*19)*.022)*now*z,M-8+Math.sin(a+Math.sin(z*19)*.022)*now*z);g.stroke()})}
  if(calm||!window.IntersectionObserver)draw(1);else{var on=new IntersectionObserver(function(e){if(!e[0].isIntersecting)return;on.disconnect();var t0=performance.now();(function f(t){var k=Math.min(1,Math.max(0,(t-t0)/2600));draw(1-Math.pow(1-k,1.6));if(k<1)requestAnimationFrame(f)})(t0)},{threshold:.35});on.observe(c);draw(.07)}}
document.getElementById("form").addEventListener("submit",function(e){e.preventDefault();document.getElementById("fm").textContent="This is a design preview. Please contact M and G Professional Tree Services at (980) 989-9977."});
})();
