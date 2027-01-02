/* The rigging: one limb on a stretchy rope, through a block on the tree, down to your hand.
   Metres and seconds. x right, z up. Kept apart from the drawing so it can be tested alone. */
(function(root){
"use strict";
var G=9.8,K2=2.3,STIFF=46,ROPEDAMP=4.2,GROUND=.16;
function Rig(limb){
  var l=limb.line,t=l[6],b=l[0],c=[l[4][0]*.55+l[5][0]*.45,l[4][1]*.5+l[5][1]*.5-.05];
  this.limb=limb;this.home=c;this.tie0=[t[0]-c[0],t[1]-c[1]];this.butt0=[b[0]-c[0],b[1]-c[1]];this.tag0=[this.butt0[0]*.25,this.butt0[1]*.25];
  this.pts=l.map(function(p){return[p[0]-c[0],p[1]-c[1],GROUND]});
  /* soft leaf masses: centre of each bough and how far it reaches */
  this.soft=limb.parts.slice(1).map(function(q){var x=(q.box[0]+q.box[1])/2,z=(q.box[2]+q.box[3])/2;return[x-c[0],z-c[1],Math.min(q.box[1]-q.box[0],q.box[3]-q.box[2])*.34,(q.box[1]-q.box[0])*.44]});
  this.reset()}
Rig.EDGE=12.6;
Rig.BLOCK=[8.12,8.95];
Rig.prototype={
reset:function(){this.x=this.home[0];this.z=this.home[1];this.a=0;this.vx=this.vz=this.w=0;this.cut=false;this.T=0;this.bend=this.bendV=0;this.tag=0;this.v=0;this.down=false;this.hit=0;this.still=0;this.free=false;this.aw=0;this.ax=this.az=0;
  var p=this.at(this.tie0);this.L0=this.L=Math.hypot(p[0]-Rig.BLOCK[0],p[1]-Rig.BLOCK[1])-.43;this.took=0;this.run=0},
at:function(q){var c=Math.cos(this.a),s=Math.sin(this.a);return[this.x+q[0]*c-q[1]*s,this.z+q[0]*s+q[1]*c]},
block:function(){return[Rig.BLOCK[0]+this.bend*Rig.BLOCK[1],Rig.BLOCK[1]]},
/* furthest left the piece still reaches, leaves included */
left:function(){var m=99,i,p;for(i=0;i<this.soft.length;i++){p=this.at(this.soft[i]);m=Math.min(m,p[0]-this.soft[i][3])}for(i=0;i<this.pts.length;i++)m=Math.min(m,this.at(this.pts[i])[0]);return m},
clear:function(){return this.cut&&this.left()>6.75},
/* want: metres of rope the hand has let out; held: is a hand on it */
step:function(dt,want,held){
  var n=Math.max(1,Math.ceil(dt*600)),h=dt/n,i;for(i=0;i<n;i++)this.sub(h,want,held)},
sub:function(h,want,held){
  var out=this.L-this.L0,ok=this.cut&&this.safe(),B=this.block(),p=this.at(this.tie0),dx=B[0]-p[0],dz=B[1]-p[1],d=Math.hypot(dx,dz)||1e-6,j,q;
  /* the rope only ever runs as fast as the trunk wraps allow; near the house they hold it */
  var top=ok?(held?3.6:3.7):0,goal;
  if(!this.cut){goal=0}
  else if(held){goal=Math.max(this.free&&this.left()>7?-.7:0,Math.min(top,(want-out)*12))}
  else goal=this.down?0:top;
  var acc=goal>this.v?(held?14:5):16;this.v+=Math.max(-acc*h,Math.min(acc*h,goal-this.v));
  if(out+this.v*h<0&&this.v<0)this.v=0;if(d<this.L-.5&&this.v>0)this.v=0;this.L+=this.v*h;
  /* before the cut the limb only gives a little on its own wood */
  var str=d-this.L,rate,T=0;
  q=[p[0]-this.x,p[1]-this.z];var pvx=this.vx-this.w*q[1],pvz=this.vz+this.w*q[0];
  rate=-(pvx*dx+pvz*dz)/d-this.v;if(str>0)T=Math.max(0,STIFF*str+ROPEDAMP*rate);this.T=T;
  /* the tree answers the load */
  var load=this.cut?-T*dx/d*.00105-.0035*T/G:-.0052-this.took*.0016;
  this.bendV+=(44*(load-this.bend)-1.5*this.bendV)*h;this.bend+=this.bendV*h;
  if(!this.cut){return}
  var fx=T*dx/d,fz=T*dz/d-G,tq=q[0]*T*dz/d-q[1]*T*dx/d;
  /* tag line near the butt, led away from the house, held hard against a swing back */
  var bt=this.at(this.tag0),bx=bt[0]-this.x,bz=bt[1]-this.z,bv=this.vx-this.w*bz,lf=this.left();
  var F=lf>8.2&&bv>0?.6:Math.max(-3,Math.min(9.5,2.3+(7.3-lf)*7+Math.max(0,6.75-lf)*16-(lf>6.7?Math.max(0,this.at(this.butt0)[0]-Rig.EDGE)*30:0)-this.vx*(this.vx<0?11:4.2))),ty=Math.max(-.25,Math.min(.1,(1.1-bt[1])*.05));
  if(this.down||this.at(this.butt0)[0]>Rig.EDGE+.05)F=lf>6.7?Math.min(F,0):F;if(this.down)F=Math.min(F,lf>7?0:6);this.tag+=(F-this.tag)*Math.min(1,h*14);F=this.tag;fx+=F;fz+=F*ty;tq+=bx*F*ty-bz*F;
  /* leaves push a lot of air */
  var sp=Math.hypot(this.vx,this.vz);fx-=this.vx*(.34+.16*sp);fz-=this.vz*(.2+.13*sp);tq-=this.w*(2.1+1.6*Math.abs(this.w));
  /* the line on the butt also keeps the piece from tipping over backwards */
  if(this.a<-.95)tq+=(-.95-this.a)*26-this.w*2;
  /* ground */
  var self=this,touch=0;function press(c,k,dm){var u=self.at(c),pen=c[2]-u[1];if(pen<=0)return;var rx=u[0]-self.x,rz=u[1]-self.z,vx=self.vx-self.w*rz,vz=self.vz+self.w*rx,N=Math.max(0,k*pen-dm*vz),f=-Math.max(-1,Math.min(1,vx*9))*N*.42;fx+=f;fz+=N;tq+=rx*N-rz*f;touch+=N;if(vz<-self.hitv)self.hitv=-vz}
  this.hitv=0;for(j=0;j<this.pts.length;j+=2)press(this.pts[j],420,14);for(j=0;j<this.soft.length;j++)press(this.soft[j],17,2.6);
  if(touch>1.5&&!this.touched){this.touched=true;this.hit=Math.max(this.hit,Math.max(.25,sp))}
  this.ax=fx;this.az=fz;this.aw=tq/K2;
  this.vx+=fx*h;this.vz+=fz*h;this.w+=this.aw*h;this.x+=this.vx*h;this.z+=this.vz*h;this.a+=this.w*h;
  this.resting=touch;if(touch>6.5&&T<1.2&&Math.abs(this.w)<.12&&sp<.25){this.still+=h;if(this.still>.25)this.down=true}else this.still=0},
/* rope may run only once the piece hangs beside the house, not over it */
safe:function(){var l=this.left();if(!this.free&&l>6.9&&this.vx<2.5)this.free=true;return this.free?l>5.9:false},
makeCut:function(){this.cut=true}};
root.Rig=Rig;if(typeof module!=="undefined")module.exports=Rig;
})(typeof window!=="undefined"?window:globalThis);
