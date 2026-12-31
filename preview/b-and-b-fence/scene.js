/* Fences drawn in inches. Each style: bay width, height, gap spots, and what gets through. */
(function(){
const T=Math.PI*2,W='#fdfdfb';
const lum=(h,k)=>{const n=parseInt(h.slice(1),16),f=v=>Math.max(0,Math.min(255,Math.round(k<0?v*(1+k):v+(255-v)*k)));return'#'+[n>>16,n>>8&255,n&255].map(v=>f(v).toString(16).padStart(2,'0')).join('')};
function box(c,x,y,w,h,col,r){const g=c.createLinearGradient(x,0,x+w,0);g.addColorStop(0,lum(col,.22));g.addColorStop(.35,col);g.addColorStop(1,lum(col,-.17));c.fillStyle=g;c.beginPath();c.roundRect?c.roundRect(x,y,w,h,r||.3):c.rect(x,y,w,h);c.fill()}
function rail(c,x,y,w,h,col){const g=c.createLinearGradient(0,y+h,0,y);g.addColorStop(0,lum(col,.2));g.addColorStop(.3,col);g.addColorStop(1,lum(col,-.24));c.fillStyle=g;c.fillRect(x,y,w,h)}
function gothic(c,x,y,w,col){c.fillStyle=lum(col,-.12);c.fillRect(x-.7,y,w+1.4,1);c.fillStyle=col;c.beginPath();c.moveTo(x+.2,y+1);c.bezierCurveTo(x-1,y+4,x+w*.36,y+4.6,x+w/2,y+8.6);c.bezierCurveTo(x+w*.64,y+4.6,x+w+1,y+4,x+w-.2,y+1);c.fill();c.fillStyle='rgba(0,0,0,.1)';c.beginPath();c.moveTo(x+w/2,y+8.6);c.bezierCurveTo(x+w*.64,y+4.6,x+w+1,y+4,x+w-.2,y+1);c.lineTo(x+w/2,y+1);c.fill()}
function flat(c,x,y,w,col){c.fillStyle=lum(col,.1);c.fillRect(x-.8,y,w+1.6,1.3);c.fillStyle=lum(col,-.12);c.beginPath();c.moveTo(x-.4,y+1.3);c.lineTo(x+w/2,y+3);c.lineTo(x+w+.4,y+1.3);c.fill()}
const F={
 rail:{bay:96,h:50,col:W,gap:48,draw(c,x,col){[8.5,24.5,40.5].forEach(y=>rail(c,x,y,96,5.5,col))},post(c,x,col){box(c,x-2.5,0,5,50,col);flat(c,x-2.5,50,5,col)}},
 tyler:{bay:72,h:46,col:W,draw(c,x,col){rail(c,x,7,72,3.5,col);rail(c,x,29,72,3.5,col);const n=14;for(let i=0;i<n;i++){const u=(i+.5)/n,X=x+2.5+67*u-1.5,h=46-11*Math.sin(Math.PI*u);box(c,X,2,3,h-2,col,1.4)}},post(c,x,col){box(c,x-2.5,0,5,48,col);gothic(c,x-2.5,48,5,col)}},
 albemarle:{bay:72,h:66,col:W,draw(c,x,col){c.fillStyle=lum(col,-.05);c.fillRect(x,3,72,60);for(let i=0;i<11;i++){const X=x+2.5+i*6.1;box(c,X,6,5.7,56,lum(col,-.035),.1)}rail(c,x,2,72,6,col);rail(c,x,60,72,6,col)},post(c,x,col){box(c,x-2.5,0,5,68,col);flat(c,x-2.5,68,5,col)}},
 flat:{bay:72,h:48,col:'#1b1d20',gap:36,draw(c,x,col){for(let i=1;i<16;i++)box(c,x+i*4.5-.4,2,.8,45,col,0);rail(c,x,6,72,1.4,col);rail(c,x,39,72,1.4,col);rail(c,x,46.4,72,1.6,col)},post(c,x,col){box(c,x-1.1,0,2.2,49,col,0);c.fillRect(x-1.5,49,3,1)}},
 puppy:{bay:72,h:48,col:'#1b1d20',draw(c,x,col){F.flat.draw(c,x,col);for(let i=0;i<16;i++)box(c,x+i*4.5+1.85,2,.8,19,col,0);rail(c,x,20,72,1.4,col)},post(c,x,col){F.flat.post(c,x,col)}},
 chain:{bay:96,h:48,col:'#8f999f',draw(c,x,col){c.save();c.beginPath();c.rect(x,1,96,46);c.clip();c.lineWidth=.42;c.strokeStyle=col;c.beginPath();for(let i=-48;i<100;i+=3){c.moveTo(x+i,0);c.lineTo(x+i+48,48);c.moveTo(x+i+48,0);c.lineTo(x+i,48)}c.stroke();c.strokeStyle=lum(col,.45);c.lineWidth=.12;c.stroke();c.restore();rail(c,x,46.6,96,1.8,col)},post(c,x,col){box(c,x-1.2,0,2.4,49.6,col,0);c.beginPath();c.arc(x,49.6,1.5,0,T);c.fill()}},
 wood:{bay:96,h:66,col:'#d5a769',draw(c,x,col){rail(c,x,10,96,3.5,lum(col,-.2));rail(c,x,48,96,3.5,lum(col,-.2));for(let i=0;i<17;i++){const X=x+i*5.65,h=60+6*Math.sin(Math.PI*(i+.5)/17),k=((i*37)%11-5)/60;box(c,X,1.5,5.5,h-1.5,lum(col,k),.5);c.strokeStyle='rgba(110,65,20,.2)';c.lineWidth=.2;c.beginPath();c.moveTo(X+1.7,3);c.quadraticCurveTo(X+2.5,h*.5,X+1.5,h-2);c.moveTo(X+3.8,3);c.quadraticCurveTo(X+3.1,h*.4,X+4,h-3);c.stroke();if(i%3==1){c.fillStyle='rgba(100,55,15,.45)';c.beginPath();c.ellipse(X+2.7,14+(i*13)%38,.5,.8,0,0,T);c.fill()}}},post(){}}};
window.FENCES=F;window.fenceLum=lum;
/* one bay with its left post, as a bitmap */
window.bayCanvas=function(k,s,col){const f=F[k],v=document.createElement('canvas'),pad=6;v.width=Math.ceil((f.bay+pad*2)*s);v.height=Math.ceil(82*s);const c=v.getContext('2d');c.scale(s,-s);c.translate(pad,-80);f.draw(c,0,col||f.col);f.post(c,0,col||f.col);v.pad=pad;return v};
})();
