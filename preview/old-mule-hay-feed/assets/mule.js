/* The mule from the Old Mule logo, redrawn with a jointed kicking leg. Coordinates are the logo's own. */
window.Mule=(()=>{
const P=s=>new Path2D(s),K='#14181b',G='#a9aeb0',L='#ced3d4',R='#d8202a',D='#a9121b';
const body=P('M175 119C177 115.5 181 115.5 183 118 186 123 187 124.5 190 124 194 123.5 196 120 200 120L222 101 226 96 234 106 222 117 206.5 127C206 132 206 137 204.5 141 202 145 198 147 194 147 184 148 178 143 175 139 170 137 167.5 133 168 128 168.5 124 171 120 175 119Z'),
head=P('M225 91.5C225 95 224 99 222 103 222 110 221 115 220.5 118 223 122.5 228 122.5 235 120 236 125 236 130 235 135L249 135C249 125 248 115 243 106 242 99 239 95 236.5 91.5 232 94 229 94 225 91.5Z'),
tail=P('M176 118C169 115 164 121 162 127 159 128 156 130 153.5 134L158 132.5 156 137 160.5 134.5 159.5 140 164 135C167 131 170 126 176 121Z'),
hoof=P('M181 170C190 167 196 171 200 168L204 163C211 167 214 172 213.5 176 211 180 205 180 197 180 190 179.4 185 180.4 181 179.8 177 178 178 173 181 170Z'),
e1=P('M225 93C220 82 220 68 220 58 226 65 230 76 229.7 86L229.4 93Z'),i1=P('M226.2 91C223.6 84 223.2 77 224 71 227 77 228.2 84 227.6 91Z'),
e2=P('M232.6 92C233 82 236 76 240 70 242 66 244 62 245.5 58 247 68 246 78 242 85 240 89 238 92 236 94Z'),i2=P('M236.2 90.6C236.4 84 240 78 243.6 73 243.4 81 240 88 236.8 91Z'),
muz=P('M235 134C240 131 246 132 250 135 252 132.6 256 133 255.6 136 255 141 252 145 250 145 247 152 242 156 238 156 235 155 234 152 234 151 229 152 226 149 226 146 227 141 231 138 234 137Z'),
mou=P('M229 146.4C230 143 233 141 235.4 140.6 236 144 235.6 147 235 149 232 149.6 229 148.6 229 146.4Z'),
kh=P('M-14.5-13.5C-12-15.6-9-15.4-8-15.2-3-14.6 3-12.6 7.4-10.4 6-7 4-4.6 2-2.6L-5 .6C-9-4-13-9-14.5-13.5Z');
const line=(c,p,w,col)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.stroke()};
const mix=(a,b,t)=>a+(b-a)*t,rad=Math.PI/180;
/* k: 0 = the logo's kick, 1 = foot planted and wound up */
function leg(k){const a=mix(161.6,112,k)*rad,b=mix(258.7,103,k)*rad,d=mix(168,66,k)*rad,p=[175,132];let x=175,y=132;for(const [A,l] of [[a,11],[b,18],[d,14.3]]){x+=Math.cos(A)*l;y+=Math.sin(A)*l;p.push(x,y)}return {p,h:mix(0,-180,k)*rad}}
return {leg,draw(c,o){
 const g=leg(o.k),p=g.p;c.save();c.lineJoin=c.lineCap='round';c.translate(196,177);c.rotate(o.pitch);c.translate(-196,-177);
 c.fillStyle=K;c.fill(tail);
 const S=[[181,146,183,152,179.6,158,182.4,165.5,185,168],[198.6,146,197.6,154,198.8,159,197,164.6,202,165.4],[194.2,146,194.4,154,193,159,194.4,166.6,191.6,168.6]];
 S.forEach((s,i)=>{line(c,s,i?6:6.6,K);line(c,s,i?3.5:4,L)});c.save();c.translate(196,177);c.rotate(-o.pitch);c.translate(-196,-177);c.fillStyle=K;c.fill(hoof);c.restore();
 c.save();c.translate(p[6],p[7]);c.rotate(g.h);c.fillStyle=K;c.fill(kh);c.restore();
 line(c,p.slice(0,4),11,K);line(c,p.slice(2),7.4,K);
 c.strokeStyle=K;c.lineWidth=2.6;c.stroke(body);c.save();c.translate(224,106);c.rotate(o.nod);c.translate(-224,-106);
 for(const [e,i,s] of [[e1,i1,1],[e2,i2,-1]]){c.save();c.translate(230,93);c.rotate(o.ear*s);c.translate(-230,-93);c.lineWidth=2.6;c.strokeStyle=K;c.stroke(e);c.fillStyle=L;c.fill(e);c.lineWidth=1.6;c.stroke(i);c.fillStyle=R;c.fill(i);c.restore()}
 c.strokeStyle=K;c.lineWidth=2.6;c.stroke(head);c.restore();
 c.fillStyle=G;c.fill(body);c.save();c.clip(body);c.strokeStyle=L;c.lineWidth=3.6;c.stroke(body);c.restore();
 line(c,p.slice(0,4),8.4,G);line(c,p.slice(2),4.8,L);
 c.save();c.translate(224,106);c.rotate(o.nod);c.translate(-224,-106);
 c.fillStyle=G;c.fill(head);c.save();c.clip(head);c.strokeStyle=L;c.lineWidth=3.2;c.stroke(head);c.restore();c.fillStyle=G;c.beginPath();c.ellipse(224.6,105,3.4,7,.5,0,7);c.fill();
 line(c,[222.6,109,219,113.4,215.4,116.2],1.5,K);
 for(const [x,y,r] of [[241,101,5.1],[231.6,106,4.7]]){c.beginPath();c.arc(x,y,r,0,7);c.fillStyle='#fff';c.fill();c.lineWidth=1.7;c.strokeStyle=K;c.stroke();c.beginPath();c.arc(x+o.look[0]*(r-2.4),y+o.look[1]*(r-2.4),1.45,0,7);c.fillStyle=K;c.fill()}
 c.save();c.translate(242,134);c.rotate(o.jaw);c.translate(-242,-134);c.lineWidth=2.4;c.strokeStyle=K;c.stroke(muz);c.fillStyle=R;c.fill(muz);c.save();c.clip(muz);c.strokeStyle=D;c.lineWidth=5;c.beginPath();c.arc(236,140,15,.1,1.3);c.stroke();c.restore();
 c.fillStyle=K;c.fill(mou);c.fillStyle='#fff';c.beginPath();c.ellipse(232.6,146.6,2,1.2,.3,0,7);c.ellipse(234.4,143.8,.9,1.5,.4,0,7);c.fill();c.fillStyle=K;c.beginPath();c.ellipse(241.6,143.4,2.2,5,.42,0,7);c.fill();c.beginPath();c.ellipse(242.6,137,1,1.5,.3,0,7);c.fill();c.restore();
 c.restore();c.restore()}}})();
