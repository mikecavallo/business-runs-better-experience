// Ten pins and a ball. 1 unit = 20 cm across the pins; the lane is shortened so the pins read on a screen.
import * as C from './lib/cannon.js';
export const HEAD=-24,HALF=2.62,R=.54,COM=.73;
export const SPOTS=[];for(let r=0;r<4;r++)for(let i=0;i<=r;i++)SPOTS.push([(i-r/2)*1.524,HEAD-r*1.32]);
export function makeWorld(T={}){
 const{g=34,mb:MB=11,mp:MP=1.1,rp=.78,rb=.6,fr=.42,fp=.12}=T;
 const w=new C.World({gravity:new C.Vec3(0,-g,0)});w.solver.iterations=12;w.allowSleep=true;w.broadphase=new C.SAPBroadphase(w);
 const mf=new C.Material(),mp=new C.Material(),mb=new C.Material(),mw=new C.Material();
 const cm=(a,b,f,r)=>w.addContactMaterial(new C.ContactMaterial(a,b,{friction:f,restitution:r}));
 cm(mf,mp,fr,.22);cm(mp,mp,fp,rp);cm(mb,mp,.06,rb);cm(mw,mp,.2,.4);cm(mw,mb,.1,.1);
 const F=2,S=4,B=8,W=16;
 const floor=new C.Body({mass:0,material:mf});const pl=new C.Plane();pl.collisionFilterGroup=F;pl.collisionFilterMask=S|B|32;floor.addShape(pl);floor.quaternion.setFromEuler(-Math.PI/2,0,0);w.addBody(floor);
 const wall=(x,y,z,a,b,c)=>{const k=new C.Body({mass:0,material:mw}),s=new C.Box(new C.Vec3(a,b,c));s.collisionFilterGroup=W;s.collisionFilterMask=S|B;k.addShape(s);k.position.set(x,y,z);w.addBody(k)};
 wall(-HALF-1.15,1.6,HEAD-2.6,.12,1.7,4);wall(HALF+1.15,1.6,HEAD-2.6,.12,1.7,4);wall(0,1.5,HEAD-8.2,4.6,1.6,.3);
 const pins=SPOTS.map(([x,z])=>{const b=new C.Body({mass:MP,material:mp,linearDamping:.12,angularDamping:.18});
  const c=new C.Cylinder(.2,.17,.3,10);c.collisionFilterGroup=32;c.collisionFilterMask=F;b.addShape(c,new C.Vec3(0,.15-COM,0));
  for(const[r,y]of[[.2,.24],[.3,.57],[.24,.93],[.135,1.3],[.165,1.71]]){const s=new C.Sphere(r);s.collisionFilterGroup=S;s.collisionFilterMask=S|B|F|W;b.addShape(s,new C.Vec3(0,y-COM,0))}
  b.sleepSpeedLimit=.35;b.sleepTimeLimit=.35;b.home=[x,z];w.addBody(b);return b});
 const ball=new C.Body({mass:MB,material:mb,linearDamping:.02,angularDamping:.02});const s=new C.Sphere(R);s.collisionFilterGroup=B;s.collisionFilterMask=S|W;ball.addShape(s);ball.linearFactor.set(1,0,1);ball.allowSleep=false;w.addBody(ball);
 const o={w,pins,ball,up:new Array(10).fill(true),gutter:0,live:false,t:0};
 o.spot=i=>{const b=pins[i];b.position.set(b.home[0],COM,b.home[1]);b.quaternion.set(0,0,0,1);b.velocity.setZero();b.angularVelocity.setZero();b.type=C.Body.DYNAMIC;b.sleep();b.aabbNeedsUpdate=true};
 o.park=i=>{const b=pins[i];b.position.set(40+i*2,COM,60);b.quaternion.set(0,0,0,1);b.velocity.setZero();b.angularVelocity.setZero();b.sleep();b.aabbNeedsUpdate=true};
 o.hold=(x=0,z=0)=>{ball.position.set(x,R,z);ball.velocity.setZero();ball.angularVelocity.setZero();ball.aabbNeedsUpdate=true;o.gutter=0;s.collisionFilterMask=S|W;o.live=false};
 o.rack=()=>{for(let i=0;i<10;i++){o.up[i]=true;o.spot(i)}};
 o.roll=(vx,vz,hook=0)=>{ball.velocity.set(vx,0,vz);o.hook=hook;o.live=true;o.t=0};
 o.step=h=>{if(!o.live)return;const p=ball.position,v=ball.velocity;
  if(!o.gutter&&Math.abs(p.x)>HALF&&p.z>HEAD-4.4){o.gutter=Math.sign(p.x);s.collisionFilterMask=0}
  if(o.gutter){const gx=o.gutter*(HALF+.58);v.x+=((gx-p.x)*90-v.x*14)*h;p.y+=((R-.42)-p.y)*Math.min(1,h*14);if(p.z<HEAD-7)v.z*=.9}
  else if(p.z>HEAD-1)v.x+=o.hook*h;
  if(p.z>HEAD-.5||o.gutter){ball.angularVelocity.set(v.z/R,0,-v.x/R)}
  if(p.z<HEAD-7.2&&v.z<0){v.z*=.8;v.x*=.9}
  w.step(h);o.t+=h};
 const q=new C.Vec3(),Y=new C.Vec3(0,1,0);
 o.standing=()=>pins.map((b,i)=>{if(!o.up[i])return false;b.quaternion.vmult(Y,q);return q.y>.86&&b.position.y>.6});
 o.done=()=>{if(o.t>4.4)return true;if(o.t<1.9||(ball.position.z>HEAD-4.5&&ball.velocity.z<-1))return false;return pins.every((b,i)=>{if(!o.up[i])return true;b.quaternion.vmult(Y,q);return q.y<.5||b.position.y<.6||(b.velocity.lengthSquared()<.08&&b.angularVelocity.lengthSquared()<.12)})};
 return o}
export function score(rolls){ // rolls -> frames [{r:[..],tot}]
 const f=[];let i=0,t=0;for(let k=0;k<10;k++){const a=rolls[i],b=rolls[i+1],c=rolls[i+2];if(a===undefined){f.push({r:[],tot:null});continue}
  if(k===9){const r=[a,b,c].filter(x=>x!==undefined),full=b!==undefined&&(a+b<10||c!==undefined);if(full&&t!==null)t+=a+b+(c||0);else t=null;f.push({r,tot:t,end:full});break}
  if(a===10){if(t!==null)t=b!==undefined&&c!==undefined?t+10+b+c:null;f.push({r:[10],tot:t});i+=1}
  else if(b===undefined){f.push({r:[a],tot:null});i+=2;t=null}
  else{if(a+b===10)t=t!==null&&c!==undefined?t+10+c:null;else if(t!==null)t+=a+b;f.push({r:[a,b],tot:t});i+=2}}
 return f}
