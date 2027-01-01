/* A horse and rider built from tapered capsules in meters: x along the track (0 = muzzle, negative = behind), y to the left, z up.
   The same body is drawn twice: once from above, once as the shadow a low sun throws on the sand. */
const HORSE=(()=>{
const TAU=Math.PI*2,mix=(a,b,t)=>a+(b-a)*t;
// two-bone leg: returns the middle joint
function ik(ax,az,bx,bz,l1,l2,dir){let dx=bx-ax,dz=bz-az,d=Math.hypot(dx,dz),m=l1+l2-.004;if(d>m){dx*=m/d;dz*=m/d;d=m}const a=Math.acos(Math.max(-1,Math.min(1,(l1*l1+d*d-l2*l2)/(2*l1*d)))),t=Math.atan2(dz,dx)+a*dir;return[ax+Math.cos(t)*l1,az+Math.sin(t)*l1]}
const D=.40; // share of the stride a foot is on the ground
// foot position relative to its mid-stance point, and lift
function foot(ph,st,go,lift){ph=((ph%1)+1)%1;const r=D*st/2;if(ph<D)return[mix(r,-r,ph/D)*go,0,0];const t=(ph-D)/(1-D),e=t*t*(3-2*t);return[mix(-r,r,e)*go,Math.sin(Math.PI*Math.pow(t,.82))*lift*go,Math.sin(Math.PI*t)*go]}
function pose(phase,stride,go,time){ // go 0 = halted square, 1 = trot
  const c=[],b=Math.sin(phase*TAU*2+.6)*.045*go,cap=(k,x1,y1,z1,r1,x2,y2,z2,r2)=>c.push([k,x1,y1,z1,r1,x2,y2,z2,r2]);
  const nod=Math.sin(phase*TAU*2)*.012*go,br=Math.sin(time*1.5)*.004;
  for(const[s,pf,ph]of[[1,0,.5],[-1,.5,0]]){ // left: fore 0, hind .5; right the other diagonal
    let[fx,fz,sw]=foot(phase+pf,stride,go,.2),mx=-1.02,px=mx+fx*.34,pz=1.07+b,hx=mx+.03+fx,y=s*.15;
    let fet=[hx-.05-sw*.05,.17+fz],kn=ik(px,pz,fet[0],fet[1],.47,.43,1);
    cap('L',mx+.02+fx*.12,y*.9,1.24+b,.15,px,y,pz-.02,.105);cap('L',px,y,pz-.02,.1,kn[0],y,kn[1],.058);cap('W',kn[0],y,kn[1],.052,fet[0],y,fet[1],.04);cap('H',fet[0],y,fet[1],.043,hx+.02-sw*.13,y,.05+fz-sw*.015,.058);
    [fx,fz,sw]=foot(phase+ph,stride,go,.16);mx=-2.28;px=mx+.2+fx*.25;pz=1.1+b;hx=mx-.05+fx;y=s*.16;
    fet=[hx-.05-sw*.03,.17+fz];kn=ik(px,pz,fet[0],fet[1],.52,.5,-1);
    cap('L',mx+.02,y*.95,1.3+b,.21,px,y,pz,.16);cap('L',px,y,pz,.15,kn[0],y,kn[1],.068);cap('W',kn[0],y,kn[1],.062,fet[0],y,fet[1],.043);cap('H',fet[0],y,fet[1],.045,hx+.03-sw*.12,y,.05+fz-sw*.015,.06)}
  // trunk
  cap('B',-.93,0,1.27+b,.235,-1.25,0,1.27+b,.29);cap('B',-1.25,0,1.27+b,.29,-1.72,0,1.25+b+br,.315);cap('B',-1.72,0,1.25+b+br,.315,-2.16,0,1.33+b,.285);cap('B',-2.16,0,1.33+b,.285,-2.42,0,1.33+b,.2);cap('B',-1.1,0,1.46+b,.13,-1.45,0,1.45+b,.14);
  // neck, arched, poll highest
  cap('N',-.98,0,1.4+b,.235,-.76,0,1.66+b,.165);cap('N',-.76,0,1.66+b,.165,-.6,0,1.87+b+nod,.122);cap('N',-.6,0,1.87+b+nod,.122,-.47,0,1.97+b+nod,.098);
  cap('D',-.44,0,1.95+b+nod,.092,-.31,0,1.78+b+nod,.112);cap('D',-.31,0,1.78+b+nod,.108,-.17,0,1.55+b+nod,.064);cap('D',-.17,0,1.55+b+nod,.064,-.15,0,1.5+b+nod,.058);
  for(const s of[1,-1])cap('E',-.49,s*.055,2.03+b+nod,.032,-.46,s*.07,2.17+b+nod,.01);
  // mane and tail
  cap('M',-.5,0,2.05+b+nod,.03,-.74,0,1.86+b,.045);cap('M',-.74,0,1.86+b,.045,-1.02,0,1.62+b,.04);
  const tw=Math.sin(phase*TAU+.8)*.07*go+Math.sin(time*.9)*.02,tb=.1*go;cap('T',-2.55,0,1.43+b,.06,-2.72-tb*.5,tw*.4,1.3+b,.085);cap('T',-2.72-tb*.5,tw*.4,1.3+b,.085,-2.8-tb,tw,.92+b,.095);cap('T',-2.8-tb,tw,.92+b,.095,-2.8-tb*1.4,tw*1.5,.5+b,.035);
  // tack and rider, sitting tall on the vertical
  const p=b*.8;cap('P',-1.36,.17,1.5+b,.16,-1.72,.17,1.48+b,.16);cap('P',-1.36,-.17,1.5+b,.16,-1.72,-.17,1.48+b,.16);cap('S',-1.38,0,1.62+b,.1,-1.66,0,1.63+b,.13);
  for(const s of[1,-1]){cap('R',-1.55,s*.13,1.7+p,.115,-1.24,s*.31,1.5+p,.082);cap('O',-1.24,s*.31,1.5+p,.075,-1.44,s*.33,1.06+b,.052);cap('O',-1.44,s*.33,1.06+b,.05,-1.27,s*.345,1.03+b,.038)}
  cap('C',-1.56,0,1.74+p,.15,-1.53,0,2.02+p,.15);cap('C',-1.53,.1,2.14+p,.115,-1.53,-.1,2.14+p,.115);
  for(const s of[1,-1]){cap('C',-1.52,s*.19,2.14+p,.068,-1.47,s*.25,1.84+p,.055);cap('C',-1.47,s*.25,1.84+p,.053,-1.2,s*.09,1.77+p,.042);cap('G',-1.2,s*.09,1.77+p,.045,-1.15,s*.07,1.77+p,.04)}
  cap('F',-1.51,0,2.28+p,.06,-1.5,0,2.4+p,.1);cap('K',-1.52,0,2.47+p,.118,-1.48,0,2.47+p,.115);cap('K',-1.44,0,2.43+p,.08,-1.37,0,2.41+p,.05);
  return c}
// outline of a tapered capsule in 2D, always the same winding so overlaps merge
function blob(p,x1,y1,r1,x2,y2,r2){const dx=x2-x1,dy=y2-y1,d=Math.hypot(dx,dy);if(d<=Math.abs(r1-r2)+1e-4){const q=r1>r2?[x1,y1,r1]:[x2,y2,r2];p.moveTo(q[0]+q[2],q[1]);p.arc(q[0],q[1],q[2],0,TAU);p.closePath();return}
  const a=Math.atan2(dy,dx),t=Math.acos((r1-r2)/d);p.moveTo(x1+Math.cos(a+t)*r1,y1+Math.sin(a+t)*r1);p.arc(x1,y1,r1,a+t,a-t+TAU);p.arc(x2,y2,r2,a-t,a+t);p.closePath()}
return{pose,blob,foot,D}})();
