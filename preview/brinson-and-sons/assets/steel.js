(()=>{var Gl=0,Ao=1,Hl=2;var Ti=1,Wl=2,is=3,ci=0,Be=1,je=2,Ai=0,ss=1,wo=2,Eo=3,Ro=4,Xl=5;var wi=100,ql=101,Yl=102,Zl=103,Jl=104,$l=200,Kl=201,jl=202,Ql=203,Co=204,Io=205,tc=206,ec=207,nc=208,ic=209,sc=210,rc=211,ac=212,oc=213,lc=214,yr=0,Mr=1,Sr=2,Xi=3,br=4,Tr=5,Ar=6,wr=7,Po=0,cc=1,hc=2,Fn=0,Lo=1,Do=2,No=3,Uo=4,Fo=5,Oo=6,Ps=7;var Bo=300,Kn=301,hi=302,Ls=303,Ds=304,qi=1e3,In=1001,Er=1002,Te=1003,jr=1004;var zo=1005;var Ye=1006,uc=1007;var Ei=1008;var Qe=1009,ko=1010,Vo=1011,rs=1012,Qr=1013,Sn=1014,fn=1015,bn=1016,ta=1017,ea=1018,Ri=1020,Go=35902,Ho=35899,Wo=1021,Xo=1022,Tn=1023,Ln=1026,On=1027,qo=1028,na=1029,ui=1030,ia=1031;var sa=1033,Ns=33776,Us=33777,Fs=33778,Os=33779,ra=35840,aa=35841,oa=35842,la=35843,ca=36196,ha=37492,ua=37496,da=37488,fa=37489,Bs=37490,pa=37491,ma=37808,ga=37809,_a=37810,xa=37811,va=37812,ya=37813,Ma=37814,Sa=37815,ba=37816,Ta=37817,Aa=37818,wa=37819,Ea=37820,Ra=37821,Ca=36492,Ia=36494,Pa=36495,La=36283,Da=36284,zs=36285,Na=36286;var ps=2300,Rr=2301,_r=2302,xo=2303,vo=2400,yo=2401,Mo=2402;var dc=3200;var Ua=0,fc=1,jn="",sn="srgb",ms="srgb-linear",gs="linear",le="srgb";var xr=7680;var pc=519,mc=512,gc=513,_c=514,Yo=515,xc=516,vc=517,Zo=518,Jo=519,yc=35044;var $o="300 es",hn=2e3,Yi=2001;function hh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var uh={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(uh.Float16Array=Float16Array);function dh(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Zi(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Mc(){let i=Zi("canvas");return i.style.display="block",i}var ml={},Ji=null;function Ko(...i){let t="THREE."+i.shift();Ji?Ji("log",t,...i):console.log(t,...i)}function Sc(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function kt(...i){i=Sc(i);let t="THREE."+i.shift();if(Ji)Ji("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ft(...i){i=Sc(i);let t="THREE."+i.shift();if(Ji)Ji("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Pn(...i){let t=i.join(" ");t in ml||(ml[t]=!0,kt(...i))}function bc(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Tc={[yr]:yr,[Sr]:Ar,[br]:br,[Xi]:Tr,[Mr]:Mr,[Ar]:Sr,[wr]:wr,[Tr]:Xi},Dn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ya=Math.PI/180,Cr=180/Math.PI;function ks(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ve[i&255]+Ve[i>>8&255]+Ve[i>>16&255]+Ve[i>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[n&255]+Ve[n>>8&255]+Ve[n>>16&255]+Ve[n>>24&255]).toLowerCase()}function ee(i,t,e){return Math.max(t,Math.min(e,i))}function fh(i,t){return(i%t+t)%t}function Za(i,t,e){return(1-e)*i+e*t}function Fa(i){return Math.pow(2,Math.floor(Math.log2(i)))}function jo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ph(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=jo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function mh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=jo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var qt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Nn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],m=n[s+3],u=r[a+0],g=r[a+1],_=r[a+2],S=r[a+3];if(m!==S||l!==u||c!==g||h!==_){let f=l*u+c*g+h*_+m*S;f<0&&(u=-u,g=-g,_=-_,S=-S,f=-f);let p=1-o;if(f<.9995){let T=Math.acos(f),C=Math.sin(T);p=Math.sin(p*T)/C,o=Math.sin(o*T)/C,l=l*p+u*o,c=c*p+g*o,h=h*p+_*o,m=m*p+S*o}else{l=l*p+u*o,c=c*p+g*o,h=h*p+_*o,m=m*p+S*o;let T=1/Math.sqrt(l*l+c*c+h*h+m*m);l*=T,c*=T,h*=T,m*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],m=r[a],u=r[a+1],g=r[a+2],_=r[a+3];return t[e]=o*_+h*m+l*g-c*u,t[e+1]=l*_+h*u+c*m-o*g,t[e+2]=c*_+h*g+o*u-l*m,t[e+3]=h*_-o*m-l*u-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),m=o(r/2),u=l(n/2),g=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=u*h*m+c*g*_,this._y=c*g*m-u*h*_,this._z=c*h*_+u*g*m,this._w=c*h*m-u*g*_;break;case"YXZ":this._x=u*h*m+c*g*_,this._y=c*g*m-u*h*_,this._z=c*h*_-u*g*m,this._w=c*h*m+u*g*_;break;case"ZXY":this._x=u*h*m-c*g*_,this._y=c*g*m+u*h*_,this._z=c*h*_+u*g*m,this._w=c*h*m-u*g*_;break;case"ZYX":this._x=u*h*m-c*g*_,this._y=c*g*m+u*h*_,this._z=c*h*_-u*g*m,this._w=c*h*m+u*g*_;break;case"YZX":this._x=u*h*m+c*g*_,this._y=c*g*m+u*h*_,this._z=c*h*_-u*g*m,this._w=c*h*m-u*g*_;break;case"XZY":this._x=u*h*m-c*g*_,this._y=c*g*m-u*h*_,this._z=c*h*_+u*g*m,this._w=c*h*m+u*g*_;break;default:kt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],m=e[10],u=n+o+m;if(u>0){let g=.5/Math.sqrt(u+1);this._w=.25/g,this._x=(h-l)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(n>o&&n>m){let g=2*Math.sqrt(1+n-o-m);this._w=(h-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(o>m){let g=2*Math.sqrt(1+o-n-m);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+h)/g}else{let g=2*Math.sqrt(1+m-n-o);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),m=2*(r*n-a*e);return this.x=e+l*c+a*m-o*h,this.y=n+l*h+o*c-r*m,this.z=s+l*m+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ja.copy(this).projectOnVector(t),this.sub(Ja)}reflect(t){return this.sub(Ja.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ja=new G,gl=new Nn,Vt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],m=n[7],u=n[2],g=n[5],_=n[8],S=s[0],f=s[3],p=s[6],T=s[1],C=s[4],A=s[7],E=s[2],b=s[5],d=s[8];return r[0]=a*S+o*T+l*E,r[3]=a*f+o*C+l*b,r[6]=a*p+o*A+l*d,r[1]=c*S+h*T+m*E,r[4]=c*f+h*C+m*b,r[7]=c*p+h*A+m*d,r[2]=u*S+g*T+_*E,r[5]=u*f+g*C+_*b,r[8]=u*p+g*A+_*d,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],m=h*a-o*c,u=o*l-h*r,g=c*r-a*l,_=e*m+n*u+s*g;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/_;return t[0]=m*S,t[1]=(s*c-h*n)*S,t[2]=(o*n-s*a)*S,t[3]=u*S,t[4]=(h*e-s*l)*S,t[5]=(s*r-o*e)*S,t[6]=g*S,t[7]=(n*l-c*e)*S,t[8]=(a*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Pn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($a.makeScale(t,e)),this}rotate(t){return Pn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($a.makeRotation(-t)),this}translate(t,e){return Pn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($a.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},$a=new Vt,_l=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xl=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gh(){let i={enabled:!0,workingColorSpace:ms,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===le&&(s.r=qn(s.r),s.g=qn(s.g),s.b=qn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===le&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===jn?gs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ms]:{primaries:t,whitePoint:n,transfer:gs,toXYZ:_l,fromXYZ:xl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:t,whitePoint:n,transfer:le,toXYZ:_l,fromXYZ:xl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),i}var te=gh();function qn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Wi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ii,Ir=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ii===void 0&&(Ii=Zi("canvas")),Ii.width=t.width,Ii.height=t.height;let s=Ii.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ii}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Zi("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=qn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(qn(e[n]/255)*255):e[n]=qn(e[n]);return{data:e,width:t.width,height:t.height}}else return kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},_h=0,$i=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_h++}),this.uuid=ks(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ka(s[a].image)):r.push(Ka(s[a]))}else r=Ka(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ka(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ir.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(kt("Texture: Unable to serialize Texture."),{})}var xh=0,ja=new G,Ze=class i extends Dn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=In,s=In,r=Ye,a=Ei,o=Tn,l=Qe,c=i.DEFAULT_ANISOTROPY,h=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xh++}),this.uuid=ks(),this.name="",this.source=new $i(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ja).x}get height(){return this.source.getSize(ja).y}get depth(){return this.source.getSize(ja).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bo)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case qi:t.x=t.x-Math.floor(t.x);break;case In:t.x=t.x<0?0:1;break;case Er:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case qi:t.y=t.y-Math.floor(t.y);break;case In:t.y=t.y<0?0:1;break;case Er:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ze.DEFAULT_IMAGE=null;Ze.DEFAULT_MAPPING=Bo;Ze.DEFAULT_ANISOTROPY=1;var xe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ee(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],m=l[8],u=l[1],g=l[5],_=l[9],S=l[2],f=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(m-S)<.01&&Math.abs(_-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(m+S)<.1&&Math.abs(_+f)<.1&&Math.abs(c+g+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let C=(c+1)/2,A=(g+1)/2,E=(p+1)/2,b=(h+u)/4,d=(m+S)/4,y=(_+f)/4;return C>A&&C>E?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=b/n,r=d/n):A>E?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=b/s,r=y/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=d/r,s=y/r),this.set(n,s,r,e),this}let T=Math.sqrt((f-_)*(f-_)+(m-S)*(m-S)+(u-h)*(u-h));return Math.abs(T)<.001&&(T=1),this.x=(f-_)/T,this.y=(m-S)/T,this.z=(u-h)/T,this.w=Math.acos((c+g+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Pr=class extends Dn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ze({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ye,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new $i(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},rn=class extends Pr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},_s=class extends Ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Te,this.minFilter=Te,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Lr=class extends Ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Te,this.minFilter=Te,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Se=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,m,u,g,_,S,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,m,u,g,_,S,f)}set(t,e,n,s,r,a,o,l,c,h,m,u,g,_,S,f){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=m,p[14]=u,p[3]=g,p[7]=_,p[11]=S,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Pi.setFromMatrixColumn(t,0).length(),r=1/Pi.setFromMatrixColumn(t,1).length(),a=1/Pi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let u=a*h,g=a*m,_=o*h,S=o*m;e[0]=l*h,e[4]=-l*m,e[8]=c,e[1]=g+_*c,e[5]=u-S*c,e[9]=-o*l,e[2]=S-u*c,e[6]=_+g*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,g=l*m,_=c*h,S=c*m;e[0]=u+S*o,e[4]=_*o-g,e[8]=a*c,e[1]=a*m,e[5]=a*h,e[9]=-o,e[2]=g*o-_,e[6]=S+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,g=l*m,_=c*h,S=c*m;e[0]=u-S*o,e[4]=-a*m,e[8]=_+g*o,e[1]=g+_*o,e[5]=a*h,e[9]=S-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,g=a*m,_=o*h,S=o*m;e[0]=l*h,e[4]=_*c-g,e[8]=u*c+S,e[1]=l*m,e[5]=S*c+u,e[9]=g*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,g=a*c,_=o*l,S=o*c;e[0]=l*h,e[4]=S-u*m,e[8]=_*m+g,e[1]=m,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=g*m+_,e[10]=u-S*m}else if(t.order==="XZY"){let u=a*l,g=a*c,_=o*l,S=o*c;e[0]=l*h,e[4]=-m,e[8]=c*h,e[1]=u*m+S,e[5]=a*h,e[9]=g*m-_,e[2]=_*m-g,e[6]=o*h,e[10]=S*m+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vh,t,yh)}lookAt(t,e,n){let s=this.elements;return en.subVectors(t,e),en.lengthSq()===0&&(en.z=1),en.normalize(),ti.crossVectors(n,en),ti.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),ti.crossVectors(n,en)),ti.normalize(),qs.crossVectors(en,ti),s[0]=ti.x,s[4]=qs.x,s[8]=en.x,s[1]=ti.y,s[5]=qs.y,s[9]=en.y,s[2]=ti.z,s[6]=qs.z,s[10]=en.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],m=n[5],u=n[9],g=n[13],_=n[2],S=n[6],f=n[10],p=n[14],T=n[3],C=n[7],A=n[11],E=n[15],b=s[0],d=s[4],y=s[8],D=s[12],R=s[1],U=s[5],B=s[9],P=s[13],N=s[2],X=s[6],q=s[10],k=s[14],Q=s[3],W=s[7],tt=s[11],_t=s[15];return r[0]=a*b+o*R+l*N+c*Q,r[4]=a*d+o*U+l*X+c*W,r[8]=a*y+o*B+l*q+c*tt,r[12]=a*D+o*P+l*k+c*_t,r[1]=h*b+m*R+u*N+g*Q,r[5]=h*d+m*U+u*X+g*W,r[9]=h*y+m*B+u*q+g*tt,r[13]=h*D+m*P+u*k+g*_t,r[2]=_*b+S*R+f*N+p*Q,r[6]=_*d+S*U+f*X+p*W,r[10]=_*y+S*B+f*q+p*tt,r[14]=_*D+S*P+f*k+p*_t,r[3]=T*b+C*R+A*N+E*Q,r[7]=T*d+C*U+A*X+E*W,r[11]=T*y+C*B+A*q+E*tt,r[15]=T*D+C*P+A*k+E*_t,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],m=t[6],u=t[10],g=t[14],_=t[3],S=t[7],f=t[11],p=t[15],T=l*g-c*u,C=o*g-c*m,A=o*u-l*m,E=a*g-c*h,b=a*u-l*h,d=a*m-o*h;return e*(S*T-f*C+p*A)-n*(_*T-f*E+p*b)+s*(_*C-S*E+p*d)-r*(_*A-S*b+f*d)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],m=t[9],u=t[10],g=t[11],_=t[12],S=t[13],f=t[14],p=t[15],T=e*o-n*a,C=e*l-s*a,A=e*c-r*a,E=n*l-s*o,b=n*c-r*o,d=s*c-r*l,y=h*S-m*_,D=h*f-u*_,R=h*p-g*_,U=m*f-u*S,B=m*p-g*S,P=u*p-g*f,N=T*P-C*B+A*U+E*R-b*D+d*y;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/N;return t[0]=(o*P-l*B+c*U)*X,t[1]=(s*B-n*P-r*U)*X,t[2]=(S*d-f*b+p*E)*X,t[3]=(u*b-m*d-g*E)*X,t[4]=(l*R-a*P-c*D)*X,t[5]=(e*P-s*R+r*D)*X,t[6]=(f*A-_*d-p*C)*X,t[7]=(h*d-u*A+g*C)*X,t[8]=(a*B-o*R+c*y)*X,t[9]=(n*R-e*B-r*y)*X,t[10]=(_*b-S*A+p*T)*X,t[11]=(m*A-h*b-g*T)*X,t[12]=(o*D-a*U-l*y)*X,t[13]=(e*U-n*D+s*y)*X,t[14]=(S*C-_*E-f*T)*X,t[15]=(h*E-m*C+u*T)*X,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,m=o+o,u=r*c,g=r*h,_=r*m,S=a*h,f=a*m,p=o*m,T=l*c,C=l*h,A=l*m,E=n.x,b=n.y,d=n.z;return s[0]=(1-(S+p))*E,s[1]=(g+A)*E,s[2]=(_-C)*E,s[3]=0,s[4]=(g-A)*b,s[5]=(1-(u+p))*b,s[6]=(f+T)*b,s[7]=0,s[8]=(_+C)*d,s[9]=(f-T)*d,s[10]=(1-(u+S))*d,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Pi.set(s[0],s[1],s[2]).length(),o=Pi.set(s[4],s[5],s[6]).length(),l=Pi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),gn.copy(this);let c=1/a,h=1/o,m=1/l;return gn.elements[0]*=c,gn.elements[1]*=c,gn.elements[2]*=c,gn.elements[4]*=h,gn.elements[5]*=h,gn.elements[6]*=h,gn.elements[8]*=m,gn.elements[9]*=m,gn.elements[10]*=m,e.setFromRotationMatrix(gn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=hn,l=!1){let c=this.elements,h=2*r/(e-t),m=2*r/(n-s),u=(e+t)/(e-t),g=(n+s)/(n-s),_,S;if(l)_=r/(a-r),S=a*r/(a-r);else if(o===hn)_=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===Yi)_=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=m,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=hn,l=!1){let c=this.elements,h=2/(e-t),m=2/(n-s),u=-(e+t)/(e-t),g=-(n+s)/(n-s),_,S;if(l)_=1/(a-r),S=a/(a-r);else if(o===hn)_=-2/(a-r),S=-(a+r)/(a-r);else if(o===Yi)_=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=m,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=_,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Pi=new G,gn=new Se,vh=new G(0,0,0),yh=new G(1,1,1),ti=new G,qs=new G,en=new G,vl=new Se,yl=new Nn,Yn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],m=s[2],u=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-m,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ee(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return vl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return yl.setFromEuler(this),this.setFromQuaternion(yl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yn.DEFAULT_ORDER="XYZ";var xs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Mh=0,Ml=new G,Li=new Nn,Vn=new Se,Ys=new G,hs=new G,Sh=new G,bh=new Nn,Sl=new G(1,0,0),bl=new G(0,1,0),Tl=new G(0,0,1),Al={type:"added"},Th={type:"removed"},Di={type:"childadded",child:null},Qa={type:"childremoved",child:null},to=!0,eo=!0,an=class i extends Dn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mh++}),this.uuid=ks(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new Yn,n=new Nn,s=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Se},normalMatrix:{value:new Vt}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=to,this.matrixWorldAutoUpdate=eo,this.matrixWorldNeedsUpdate=!1,this.layers=new xs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Li.setFromAxisAngle(t,e),this.quaternion.multiply(Li),this}rotateOnWorldAxis(t,e){return Li.setFromAxisAngle(t,e),this.quaternion.premultiply(Li),this}rotateX(t){return this.rotateOnAxis(Sl,t)}rotateY(t){return this.rotateOnAxis(bl,t)}rotateZ(t){return this.rotateOnAxis(Tl,t)}translateOnAxis(t,e){return Ml.copy(t).applyQuaternion(this.quaternion),this.position.add(Ml.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Sl,t)}translateY(t){return this.translateOnAxis(bl,t)}translateZ(t){return this.translateOnAxis(Tl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ys.copy(t):Ys.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vn.lookAt(hs,Ys,this.up):Vn.lookAt(Ys,hs,this.up),this.quaternion.setFromRotationMatrix(Vn),s&&(Vn.extractRotation(s.matrixWorld),Li.setFromRotationMatrix(Vn),this.quaternion.premultiply(Li.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ft("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Al),Di.child=t,this.dispatchEvent(Di),Di.child=null):Ft("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Th),Qa.child=t,this.dispatchEvent(Qa),Qa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Al),Di.child=t,this.dispatchEvent(Di),Di.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,t,Sh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,bh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let m=l[c];r(t.shapes,m)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),m=a(t.shapes),u=a(t.skeletons),g=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),m.length>0&&(n.shapes=m),u.length>0&&(n.skeletons=u),g.length>0&&(n.animations=g),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Pn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),to}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Pn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),to=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Pn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),eo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Pn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),eo=t}};an.DEFAULT_UP=new G(0,1,0);var un=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ah={type:"move"},Ki=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let S of t.hand.values()){let f=e.getJointPose(S,n),p=this._getHandJoint(c,S);f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=f.radius),p.visible=f!==null}let h=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],u=h.position.distanceTo(m.position),g=.02,_=.005;c.inputState.pinching&&u>g+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=g-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ah)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new un;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ac={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_n={h:0,s:0,l:0},_i={h:0,s:0,l:0};function no(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Wt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=te.workingColorSpace){if(t=fh(t,1),e=ee(e,0,1),n=ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=no(a,r,t+1/3),this.g=no(a,r,t),this.b=no(a,r,t-1/3)}return te.colorSpaceToWorking(this,s),this}setStyle(t,e=sn){function n(r){r!==void 0&&parseFloat(r)<1&&kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=sn){let n=Ac[t.toLowerCase()];return n!==void 0?this.setHex(n,e):kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qn(t.r),this.g=qn(t.g),this.b=qn(t.b),this}copyLinearToSRGB(t){return this.r=Wi(t.r),this.g=Wi(t.g),this.b=Wi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=sn){return te.workingToColorSpace(Ge.copy(this),t),Math.round(ee(Ge.r*255,0,255))*65536+Math.round(ee(Ge.g*255,0,255))*256+Math.round(ee(Ge.b*255,0,255))}getHexString(t=sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.workingToColorSpace(Ge.copy(this),e);let n=Ge.r,s=Ge.g,r=Ge.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let m=a-o;switch(c=h<=.5?m/(a+o):m/(2-a-o),a){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.workingToColorSpace(Ge.copy(this),e),t.r=Ge.r,t.g=Ge.g,t.b=Ge.b,t}getStyle(t=sn){te.workingToColorSpace(Ge.copy(this),t);let e=Ge.r,n=Ge.g,s=Ge.b;return t!==sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(_n),this.setHSL(_n.h+t,_n.s+e,_n.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(_n),t.getHSL(_i),_n.s===0&&(_n.h=_i.h),_i.s===0&&(_i.h=_n.h);let n=Za(_n.h,_i.h,e),s=Za(_n.s,_i.s,e),r=Za(_n.l,_i.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ge=new Wt;Wt.NAMES=Ac;var ji=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},xn=new G,Gn=new G,io=new G,Hn=new G,Ni=new G,Ui=new G,wl=new G,so=new G,ro=new G,ao=new G,oo=new xe,lo=new xe,co=new xe,vs=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),xn.subVectors(t,e),s.cross(xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){xn.subVectors(s,e),Gn.subVectors(n,e),io.subVectors(t,e);let a=xn.dot(xn),o=xn.dot(Gn),l=xn.dot(io),c=Gn.dot(Gn),h=Gn.dot(io),m=a*c-o*o;if(m===0)return r.set(0,0,0),null;let u=1/m,g=(c*l-o*h)*u,_=(a*h-o*l)*u;return r.set(1-g-_,_,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Hn)===null?!1:Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Hn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hn.x),l.addScaledVector(a,Hn.y),l.addScaledVector(o,Hn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return oo.setScalar(0),lo.setScalar(0),co.setScalar(0),oo.fromBufferAttribute(t,e),lo.fromBufferAttribute(t,n),co.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(oo,r.x),a.addScaledVector(lo,r.y),a.addScaledVector(co,r.z),a}static isFrontFacing(t,e,n,s){return xn.subVectors(n,e),Gn.subVectors(t,e),xn.cross(Gn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xn.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),xn.cross(Gn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ni.subVectors(s,n),Ui.subVectors(r,n),so.subVectors(t,n);let l=Ni.dot(so),c=Ui.dot(so);if(l<=0&&c<=0)return e.copy(n);ro.subVectors(t,s);let h=Ni.dot(ro),m=Ui.dot(ro);if(h>=0&&m<=h)return e.copy(s);let u=l*m-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Ni,a);ao.subVectors(t,r);let g=Ni.dot(ao),_=Ui.dot(ao);if(_>=0&&g<=_)return e.copy(r);let S=g*c-l*_;if(S<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(Ui,o);let f=h*_-g*m;if(f<=0&&m-h>=0&&g-_>=0)return wl.subVectors(r,s),o=(m-h)/(m-h+(g-_)),e.copy(s).addScaledVector(wl,o);let p=1/(f+S+u);return a=S*p,o=u*p,e.copy(n).addScaledVector(Ni,a).addScaledVector(Ui,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},si=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,vn):vn.fromBufferAttribute(r,a),vn.applyMatrix4(t.matrixWorld),this.expandByPoint(vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zs.copy(n.boundingBox)),Zs.applyMatrix4(t.matrixWorld),this.union(Zs)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,vn),vn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(us),Js.subVectors(this.max,us),Fi.subVectors(t.a,us),Oi.subVectors(t.b,us),Bi.subVectors(t.c,us),!ho(wh,Fi,Oi,Bi,Js)))return!1;ei.subVectors(Oi,Fi),ni.subVectors(Bi,Oi),xi.subVectors(Fi,Bi);let e=[0,-ei.z,ei.y,0,-ni.z,ni.y,0,-xi.z,xi.y,ei.z,0,-ei.x,ni.z,0,-ni.x,xi.z,0,-xi.x,-ei.y,ei.x,0,-ni.y,ni.x,0,-xi.y,xi.x,0];return ho(e,Fi,Oi,Bi,Js)?($s.crossVectors(ei,ni),e=[$s.x,$s.y,$s.z],ho(e,Fi,Oi,Bi,Js)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Wn=[new G,new G,new G,new G,new G,new G,new G,new G],vn=new G,Zs=new si,Fi=new G,Oi=new G,Bi=new G,ei=new G,ni=new G,xi=new G,us=new G,Js=new G,$s=new G,vi=new G,wh=[1,0,0,0,1,0,0,0,1];function ho(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){vi.fromArray(i,r);let o=s.x*Math.abs(vi.x)+s.y*Math.abs(vi.y)+s.z*Math.abs(vi.z),l=t.dot(vi),c=e.dot(vi),h=n.dot(vi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Pe=new G,Ks=new qt,Eh=0,He=class extends Dn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Eh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=yc,this.updateRanges=[],this.gpuType=fn,this.version=0,this._normalizationScale=t!==void 0?jo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ks.fromBufferAttribute(this,e),Ks.applyMatrix3(t),this.setXY(e,Ks.x,Ks.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ph(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):mh(t,this.array)}};var ys=class extends He{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ms=class extends He{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Oe=class extends He{constructor(t,e,n){super(new Float32Array(t),e,n)}},Rh=new si,ds=new G,uo=new G,Qi=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Rh.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ds.subVectors(t,this.center);let e=ds.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ds,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(uo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ds.copy(t.center).add(uo)),this.expandByPoint(ds.copy(t.center).sub(uo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ch=0,cn=new Se,fo=new an,zi=new G,nn=new si,fs=new si,Rn=new G,js=new G,Qs=new G,dn=class i extends Dn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ch++}),this.uuid=ks(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hh(t)?Ms:ys)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return cn.makeRotationFromQuaternion(t),this.applyMatrix4(cn),this}rotateX(t){return cn.makeRotationX(t),this.applyMatrix4(cn),this}rotateY(t){return cn.makeRotationY(t),this.applyMatrix4(cn),this}rotateZ(t){return cn.makeRotationZ(t),this.applyMatrix4(cn),this}translate(t,e,n){return cn.makeTranslation(t,e,n),this.applyMatrix4(cn),this}scale(t,e,n){return cn.makeScale(t,e,n),this.applyMatrix4(cn),this}lookAt(t){return fo.lookAt(t),fo.updateMatrix(),this.applyMatrix4(fo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zi).negate(),this.translate(zi.x,zi.y,zi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Oe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(js.addVectors(this.boundingBox.min,nn.min),Qs.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(js),this.boundingBox.expandByPoint(Qs)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(nn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];fs.setFromBufferAttribute(o),this.morphTargetsRelative?(js.addVectors(nn.min,fs.min),Qs.addVectors(nn.max,fs.max),nn.expandByPoint(js),nn.expandByPoint(Qs)):(nn.expandByPoint(fs.min),nn.expandByPoint(fs.max))}nn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Rn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Rn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Rn.fromBufferAttribute(o,c),l&&(zi.fromBufferAttribute(t,c),Rn.add(zi)),s=Math.max(s,n.distanceToSquared(Rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new He(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new G,l[D]=new G;let h=new G,m=new G,u=new G,g=new qt,_=new qt,S=new qt,f=new G,p=new G;function T(D,R,U){c[D]=c[R]=c[U]=1,h.fromBufferAttribute(n,D),m.fromBufferAttribute(n,R),u.fromBufferAttribute(n,U),g.fromBufferAttribute(r,D),_.fromBufferAttribute(r,R),S.fromBufferAttribute(r,U),m.sub(h),u.sub(h),_.sub(g),S.sub(g);let B=1/(_.x*S.y-S.x*_.y);isFinite(B)&&(f.copy(m).multiplyScalar(S.y).addScaledVector(u,-_.y).multiplyScalar(B),p.copy(u).multiplyScalar(_.x).addScaledVector(m,-S.x).multiplyScalar(B),o[D].add(f),o[R].add(f),o[U].add(f),l[D].add(p),l[R].add(p),l[U].add(p))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let D=0,R=C.length;D<R;++D){let U=C[D],B=U.start,P=U.count;for(let N=B,X=Math.min(t.count,B+P);N<X;N+=3)T(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let A=new G,E=new G,b=new G,d=new G;function y(D){b.fromBufferAttribute(s,D),d.copy(b);let R=o[D];A.copy(R),A.sub(b.multiplyScalar(b.dot(R))).normalize(),A.lengthSq()===0&&(Math.abs(d.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(d,A).normalize()),E.crossVectors(d,R);let B=E.dot(l[D])<0?-1:1;a.setXYZW(D,A.x,A.y,A.z,B)}for(let D=0,R=n.count;D<R;++D)c[D]&&y(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,g=n.count;u<g;u++)n.setXYZ(u,0,0,0);let s=new G,r=new G,a=new G,o=new G,l=new G,c=new G,h=new G,m=new G;if(t)for(let u=0,g=t.count;u<g;u+=3){let _=t.getX(u+0),S=t.getX(u+1),f=t.getX(u+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,S),a.fromBufferAttribute(e,f),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,f),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let u=0,g=e.count;u<g;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Rn.fromBufferAttribute(t,e),Rn.normalize(),t.setXYZ(e,Rn.x,Rn.y,Rn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,m=o.normalized,u=new c.constructor(l.length*h),g=0,_=0;for(let S=0,f=l.length;S<f;S++){o.isInterleavedBufferAttribute?g=l[S]*o.data.stride+o.offset:g=l[S]*h;for(let p=0;p<h;p++)u[_++]=c[g++]}return new He(u,h,m)}if(this.index===null)return kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,m=c.length;h<m;h++){let u=c[h],g=t(u,n);l.push(g)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let m=0,u=c.length;m<u;m++){let g=c[m];h.push(g.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],m=r[c];for(let u=0,g=m.length;u<g;u++)h.push(m[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let m=a[c];this.addGroup(m.start,m.count,m.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var po=new G,Ih=new G,Ph=new Vt,yn=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=po.subVectors(n,e).cross(Ih.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(po),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ph.getNormalMatrix(t),s=this.coplanarPoint(po).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Lh=0,Zn=class extends Dn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lh++}),this.uuid=ks(),this.name="",this.type="Material",this.blending=ss,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Co,this.blendDst=Io,this.blendEquation=wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=Xi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xr,this.stencilZFail=xr,this.stencilZPass=xr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){kt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Wt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new yn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new qt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Xn=new G,mo=new G,tr=new G,er=new G,Dr=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Xn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xn.copy(this.origin).addScaledVector(this.direction,e),Xn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){mo.copy(t).add(e).multiplyScalar(.5),tr.copy(e).sub(t).normalize(),er.copy(this.origin).sub(mo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(tr),o=er.dot(this.direction),l=-er.dot(tr),c=er.lengthSq(),h=Math.abs(1-a*a),m,u,g,_;if(h>0)if(m=a*l-o,u=a*o-l,_=r*h,m>=0)if(u>=-_)if(u<=_){let S=1/h;m*=S,u*=S,g=m*(m+a*u+2*o)+u*(a*m+u+2*l)+c}else u=r,m=Math.max(0,-(a*u+o)),g=-m*m+u*(u+2*l)+c;else u=-r,m=Math.max(0,-(a*u+o)),g=-m*m+u*(u+2*l)+c;else u<=-_?(m=Math.max(0,-(-a*r+o)),u=m>0?-r:Math.min(Math.max(-r,-l),r),g=-m*m+u*(u+2*l)+c):u<=_?(m=0,u=Math.min(Math.max(-r,-l),r),g=u*(u+2*l)+c):(m=Math.max(0,-(a*r+o)),u=m>0?r:Math.min(Math.max(-r,-l),r),g=-m*m+u*(u+2*l)+c);else u=a>0?-r:r,m=Math.max(0,-(a*u+o)),g=-m*m+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(mo).addScaledVector(tr,u),g}intersectSphere(t,e){if(t.radius<0)return null;Xn.subVectors(t.center,this.origin);let n=Xn.dot(this.direction),s=Xn.dot(Xn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(t.min.z-u.z)*m,l=(t.max.z-u.z)*m):(o=(t.max.z-u.z)*m,l=(t.min.z-u.z)*m),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Xn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,m=t.x-a.x,u=t.y-a.y,g=t.z-a.z,_=e.x-a.x,S=e.y-a.y,f=e.z-a.z,p=n.x-a.x,T=n.y-a.y,C=n.z-a.z,A=Math.abs(l),E=Math.abs(c),b=Math.abs(h),d,y,D,R,U,B,P,N,X,q,k,Q;if(A>=E&&A>=b?(D=l,B=m,X=_,Q=p,l>=0?(d=c,y=h,R=u,U=g,P=S,N=f,q=T,k=C):(d=h,y=c,R=g,U=u,P=f,N=S,q=C,k=T)):E>=b?(D=c,B=u,X=S,Q=T,c>=0?(d=h,y=l,R=g,U=m,P=f,N=_,q=C,k=p):(d=l,y=h,R=m,U=g,P=_,N=f,q=p,k=C)):(D=h,B=g,X=f,Q=C,h>=0?(d=l,y=c,R=m,U=u,P=_,N=S,q=p,k=T):(d=c,y=l,R=u,U=m,P=S,N=_,q=T,k=p)),D===0)return null;let W=d/D,tt=y/D,_t=1/D,bt=R-W*B,Yt=U-tt*B,J=P-W*X,xt=N-tt*X,Mt=q-W*Q,It=k-tt*Q,ut=Mt*xt-It*J,Ot=bt*It-Yt*Mt,ue=J*Yt-xt*bt;if(s){if(ut<0||Ot<0||ue<0)return null}else if((ut<0||Ot<0||ue<0)&&(ut>0||Ot>0||ue>0))return null;let Lt=ut+Ot+ue;if(Lt===0)return null;let ne=_t*(ut*B+Ot*X+ue*Q);return(Lt>0?ne<0:ne>0)?null:this.at(ne/Lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Si=class extends Zn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Po,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},El=new Se,yi=new Dr,nr=new Qi,Rl=new G,ir=new G,sr=new G,rr=new G,Cl=new G,Il=new G,Pl=new G,ar=new qt,or=new qt,lr=new qt,go=new xe,cr=new xe,Ll=new G,hr=new G,we=class extends an{constructor(t=new dn,e=new Si){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){cr.setScalar(0);for(let c=0,h=a.length;c<h;c++){let m=l[c];m!==0&&(go.fromBufferAttribute(a[c],e),o?cr.addScaledVector(go,m):cr.addScaledVector(go.sub(n),m))}n.add(cr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),nr.copy(n.boundingSphere),nr.applyMatrix4(r),yi.copy(t.ray).recast(t.near),!(nr.containsPoint(yi.origin)===!1&&(yi.intersectSphere(nr,Rl)===null||yi.origin.distanceToSquared(Rl)>(t.far-t.near)**2))&&(El.copy(r).invert(),yi.copy(t.ray).applyMatrix4(El),!(n.boundingBox!==null&&yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,yi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,m=r.attributes.normal,u=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,S=u.length;_<S;_++){let f=u[_],p=a[f.materialIndex],T=Math.max(f.start,g.start),C=Math.min(o.count,Math.min(f.start+f.count,g.start+g.count));for(let A=T,E=C;A<E;A+=3){let b=o.getX(A),d=o.getX(A+1),y=o.getX(A+2);s=ur(this,p,t,n,c,h,m,b,d,y),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let _=Math.max(0,g.start),S=Math.min(o.count,g.start+g.count);for(let f=_,p=S;f<p;f+=3){let T=o.getX(f),C=o.getX(f+1),A=o.getX(f+2);s=ur(this,a,t,n,c,h,m,T,C,A),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,S=u.length;_<S;_++){let f=u[_],p=a[f.materialIndex],T=Math.max(f.start,g.start),C=Math.min(l.count,Math.min(f.start+f.count,g.start+g.count));for(let A=T,E=C;A<E;A+=3){let b=A,d=A+1,y=A+2;s=ur(this,p,t,n,c,h,m,b,d,y),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let _=Math.max(0,g.start),S=Math.min(l.count,g.start+g.count);for(let f=_,p=S;f<p;f+=3){let T=f,C=f+1,A=f+2;s=ur(this,a,t,n,c,h,m,T,C,A),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function Dh(i,t,e,n,s,r,a,o){let l;if(t.side===Be?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ci,o),l===null)return null;hr.copy(o),hr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(hr);return c<e.near||c>e.far?null:{distance:c,point:hr.clone(),object:i}}function ur(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,ir),i.getVertexAttribute("position",l,sr),i.getVertexAttribute("position",c,rr);let h=Dh(i,t,e,n,ir,sr,rr,Ll);if(h){let m=new G;vs.getBarycoord(Ll,ir,sr,rr,m),s&&(i.getVertexAttribute("uv",o,ar),i.getVertexAttribute("uv",l,or),i.getVertexAttribute("uv",c,lr),h.uv=new qt().addScaledVector(ar,m.x).addScaledVector(or,m.y).addScaledVector(lr,m.z)),r&&(i.getVertexAttribute("uv1",o,ar),i.getVertexAttribute("uv1",l,or),i.getVertexAttribute("uv1",c,lr),h.uv1=new qt().addScaledVector(ar,m.x).addScaledVector(or,m.y).addScaledVector(lr,m.z)),a&&(i.getVertexAttribute("normal",o,Cl),i.getVertexAttribute("normal",l,Il),i.getVertexAttribute("normal",c,Pl),h.normal=new G().addScaledVector(Cl,m.x).addScaledVector(Il,m.y).addScaledVector(Pl,m.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new G,materialIndex:0};vs.getNormal(ir,sr,rr,u.normal),h.face=u,h.barycoord=m}return h}var Nr=class extends Ze{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Te,h=Te,m,u){super(null,a,o,l,c,h,s,r,m,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mi=new Qi,Nh=new qt(.5,.5),dr=new G,ri=class{constructor(t=new yn,e=new yn,n=new yn,s=new yn,r=new yn,a=new yn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=hn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],m=r[5],u=r[6],g=r[7],_=r[8],S=r[9],f=r[10],p=r[11],T=r[12],C=r[13],A=r[14],E=r[15];if(s[0].setComponents(c-a,g-h,p-_,E-T).normalize(),s[1].setComponents(c+a,g+h,p+_,E+T).normalize(),s[2].setComponents(c+o,g+m,p+S,E+C).normalize(),s[3].setComponents(c-o,g-m,p-S,E-C).normalize(),n)s[4].setComponents(l,u,f,A).normalize(),s[5].setComponents(c-l,g-u,p-f,E-A).normalize();else if(s[4].setComponents(c-l,g-u,p-f,E-A).normalize(),e===hn)s[5].setComponents(c+l,g+u,p+f,E+A).normalize();else if(e===Yi)s[5].setComponents(l,u,f,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(t){Mi.center.set(0,0,0);let e=Nh.distanceTo(t.center);return Mi.radius=.7071067811865476+e,Mi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(dr.x=s.normal.x>0?t.max.x:t.min.x,dr.y=s.normal.y>0?t.max.y:t.min.y,dr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(dr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Dl=new Se,Ur=class i{constructor(){this.coordinateSystem=hn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Dl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ri),n[s].setFromProjectionMatrix(Dl,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ri),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ss=class extends Ze{constructor(t=[],e=Kn,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Jn=class extends Ze{constructor(t,e,n=Sn,s,r,a,o=Te,l=Te,c,h=Ln,m=1){if(h!==Ln&&h!==On)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:m};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new $i(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},bs=class extends Jn{constructor(t,e=Sn,n=Kn,s,r,a=Te,o=Te,l,c=Ln){let h={width:t,height:t,depth:1},m=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ts=class extends Ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},$n=class i extends dn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],m=[],u=0,g=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Oe(c,3)),this.setAttribute("normal",new Oe(h,3)),this.setAttribute("uv",new Oe(m,2));function _(S,f,p,T,C,A,E,b,d,y,D){let R=A/d,U=E/y,B=A/2,P=E/2,N=b/2,X=d+1,q=y+1,k=0,Q=0,W=new G;for(let tt=0;tt<q;tt++){let _t=tt*U-P;for(let bt=0;bt<X;bt++){let Yt=bt*R-B;W[S]=Yt*T,W[f]=_t*C,W[p]=N,c.push(W.x,W.y,W.z),W[S]=0,W[f]=0,W[p]=b>0?1:-1,h.push(W.x,W.y,W.z),m.push(bt/d),m.push(1-tt/y),k+=1}}for(let tt=0;tt<y;tt++)for(let _t=0;_t<d;_t++){let bt=u+_t+X*tt,Yt=u+_t+X*(tt+1),J=u+(_t+1)+X*(tt+1),xt=u+(_t+1)+X*tt;l.push(bt,Yt,xt),l.push(Yt,J,xt),Q+=6}o.addGroup(g,Q,D),g+=Q,u+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ts=class i extends dn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],m=[],u=[],g=[],_=0,S=[],f=n/2,p=0;T(),a===!1&&(t>0&&C(!0),e>0&&C(!1)),this.setIndex(h),this.setAttribute("position",new Oe(m,3)),this.setAttribute("normal",new Oe(u,3)),this.setAttribute("uv",new Oe(g,2));function T(){let A=new G,E=new G,b=0,d=(e-t)/n;for(let y=0;y<=r;y++){let D=[],R=y/r,U=R*(e-t)+t;for(let B=0;B<=s;B++){let P=B/s,N=P*l+o,X=Math.sin(N),q=Math.cos(N);E.x=U*X,E.y=-R*n+f,E.z=U*q,m.push(E.x,E.y,E.z),A.set(X,d,q).normalize(),u.push(A.x,A.y,A.z),g.push(P,1-R),D.push(_++)}S.push(D)}for(let y=0;y<s;y++)for(let D=0;D<r;D++){let R=S[D][y],U=S[D+1][y],B=S[D+1][y+1],P=S[D][y+1];(t>0||D!==0)&&(h.push(R,U,P),b+=3),(e>0||D!==r-1)&&(h.push(U,B,P),b+=3)}c.addGroup(p,b,0),p+=b}function C(A){let E=_,b=new qt,d=new G,y=0,D=A===!0?t:e,R=A===!0?1:-1;for(let B=1;B<=s;B++)m.push(0,f*R,0),u.push(0,R,0),g.push(.5,.5),_++;let U=_;for(let B=0;B<=s;B++){let N=B/s*l+o,X=Math.cos(N),q=Math.sin(N);d.x=D*q,d.y=f*R,d.z=D*X,m.push(d.x,d.y,d.z),u.push(0,R,0),b.x=X*.5+.5,b.y=q*.5*R+.5,g.push(b.x,b.y),_++}for(let B=0;B<s;B++){let P=E+B,N=U+B;A===!0?h.push(N,N+1,P):h.push(N+1,N,P),y+=3}c.addGroup(p,y,A===!0?1:2),p+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Mn=class i extends dn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,m=t/o,u=e/l,g=[],_=[],S=[],f=[];for(let p=0;p<h;p++){let T=p*u-a;for(let C=0;C<c;C++){let A=C*m-r;_.push(A,-T,0),S.push(0,0,1),f.push(C/o),f.push(1-p/l)}}for(let p=0;p<l;p++)for(let T=0;T<o;T++){let C=T+c*p,A=T+c*(p+1),E=T+1+c*(p+1),b=T+1+c*p;g.push(C,A,b),g.push(A,E,b)}this.setIndex(g),this.setAttribute("position",new Oe(_,3)),this.setAttribute("normal",new Oe(S,3)),this.setAttribute("uv",new Oe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var As=class extends Zn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Wt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Ci(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Nl(s))s.isRenderTargetTexture?(kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Nl(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function We(i){let t={};for(let e=0;e<i.length;e++){let n=Ci(i[e]);for(let s in n)t[s]=n[s]}return t}function Nl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Uh(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Qo(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}var wc={clone:Ci,merge:We},Fh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Oh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Un=class extends Zn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fh,this.fragmentShader=Oh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ci(t.uniforms),this.uniformsGroups=Uh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Wt().setHex(s.value);break;case"v2":this.uniforms[n].value=new qt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new xe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Vt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Se().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Fr=class extends Un{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},bi=class extends Zn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ua,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Or=class extends Zn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Br=class extends Zn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ki(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function fr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ai=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},zr=class extends ai{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vo,endingEnd:vo}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case yo:r=t,o=2*e-n;break;case Mo:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case yo:a=t,l=2*n-e;break;case Mo:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,m=this._offsetNext,u=this._weightPrev,g=this._weightNext,_=(n-e)/(s-e),S=_*_,f=S*_,p=-u*f+2*u*S-u*_,T=(1+u)*f+(-1.5-2*u)*S+(-.5+u)*_+1,C=(-1-g)*f+(1.5+g)*S+.5*_,A=g*f-g*S;for(let E=0;E!==o;++E)r[E]=p*a[h+E]+T*a[c+E]+C*a[l+E]+A*a[m+E];return r}},kr=class extends ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),m=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*m+a[l+u]*h;return r}},Vr=class extends ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Gr=class extends ai{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,m=this.outTangents;if(!h||!m){let _=(n-e)/(s-e),S=1-_;for(let f=0;f!==o;++f)r[f]=a[c+f]*S+a[l+f]*_;return r}let u=o*2,g=t-1;for(let _=0;_!==o;++_){let S=a[c+_],f=a[l+_],p=g*u+_*2,T=m[p],C=m[p+1],A=t*u+_*2,E=h[A],b=h[A+1],d=zh(n,e,T,E,s);r[_]=Ec(d,S,C,b,f)}return r}};function Ec(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Bh(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function zh(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Ec(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Bh(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var on=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ki(e,this.TimeBufferType),this.values=ki(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ki(t.times,Array),values:ki(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),fr(t.settings)&&(n.settings={inTangents:ki(t.settings.inTangents,Array),outTangents:ki(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Vr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new kr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new zr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Gr(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ps:e=this.InterpolantFactoryMethodDiscrete;break;case Rr:e=this.InterpolantFactoryMethodLinear;break;case _r:e=this.InterpolantFactoryMethodSmooth;break;case xo:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ps;case this.InterpolantFactoryMethodLinear:return Rr;case this.InterpolantFactoryMethodSmooth:return _r;case this.InterpolantFactoryMethodBezier:return xo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;fr(this.settings)&&(Ul(this.settings.inTangents,t),Ul(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;fr(this.settings)&&(Fl(this.settings.inTangents,t),Fl(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ft("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ft("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ft("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ft("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&dh(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ft("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===_r,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let m=o*n,u=m-n,g=m+n;for(let _=0;_!==n;++_){let S=e[m+_];if(S!==e[u+_]||S!==e[g+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let m=o*n,u=a*n;for(let g=0;g!==n;++g)e[u+g]=e[m+g]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,fr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ul(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Fl(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}on.prototype.ValueTypeName="";on.prototype.TimeBufferType=Float32Array;on.prototype.ValueBufferType=Float32Array;on.prototype.DefaultInterpolation=Rr;var oi=class extends on{constructor(t,e,n){super(t,e,n)}};oi.prototype.ValueTypeName="bool";oi.prototype.ValueBufferType=Array;oi.prototype.DefaultInterpolation=ps;oi.prototype.InterpolantFactoryMethodLinear=void 0;oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Hr=class extends on{constructor(t,e,n,s){super(t,e,n,s)}};Hr.prototype.ValueTypeName="color";var Wr=class extends on{constructor(t,e,n,s){super(t,e,n,s)}};Wr.prototype.ValueTypeName="number";var Xr=class extends ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Nn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ws=class extends on{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Xr(this.times,this.values,this.getValueSize(),t)}};ws.prototype.ValueTypeName="quaternion";ws.prototype.InterpolantFactoryMethodSmooth=void 0;var li=class extends on{constructor(t,e,n){super(t,e,n)}};li.prototype.ValueTypeName="string";li.prototype.ValueBufferType=Array;li.prototype.DefaultInterpolation=ps;li.prototype.InterpolantFactoryMethodLinear=void 0;li.prototype.InterpolantFactoryMethodSmooth=void 0;var qr=class extends on{constructor(t,e,n,s){super(t,e,n,s)}};qr.prototype.ValueTypeName="vector";var vr={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Ol(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Ol(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Ol(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Yr=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,m){return c.push(h,m),this},this.removeHandler=function(h){let m=c.indexOf(h);return m!==-1&&c.splice(m,2),this},this.getHandler=function(h){for(let m=0,u=c.length;m<u;m+=2){let g=c[m],_=c[m+1];if(g.global&&(g.lastIndex=0),g.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Rc=new Yr,es=class{constructor(t){this.manager=t!==void 0?t:Rc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};es.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vi=new WeakMap,Zr=class extends es{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=vr.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let m=Vi.get(a);m===void 0&&(m=[],Vi.set(a,m)),m.push({onLoad:e,onError:s})}return a}let o=Zi("img");function l(){h(),e&&e(this);let m=Vi.get(this)||[];for(let u=0;u<m.length;u++){let g=m[u];g.onLoad&&g.onLoad(this)}Vi.delete(this),r.manager.itemEnd(t)}function c(m){h(),s&&s(m),vr.remove(`image:${t}`);let u=Vi.get(this)||[];for(let g=0;g<u.length;g++){let _=u[g];_.onError&&_.onError(m)}Vi.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),vr.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Es=class extends es{constructor(t){super(t)}load(t,e,n,s){let r=new Ze,a=new Zr(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Jr=class extends an{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var _o=new Se,Bl=new G,zl=new G,$r=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qt(512,512),this.mapType=Qe,this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ri,this._frameExtents=new qt(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Bl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Bl),zl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(zl),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){_o.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(_o,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Yi||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(_o)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},pr=new G,mr=new Nn,Cn=new G,Rs=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(pr,mr,Cn),Cn.x===1&&Cn.y===1&&Cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pr,mr,Cn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(pr,mr,Cn),Cn.x===1&&Cn.y===1&&Cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pr,mr,Cn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ii=new G,kl=new qt,Vl=new qt,qe=class extends Rs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Cr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ya*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cr*2*Math.atan(Math.tan(Ya*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ii.x,ii.y).multiplyScalar(-t/ii.z),ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ii.x,ii.y).multiplyScalar(-t/ii.z)}getViewSize(t,e){return this.getViewBounds(t,kl,Vl),e.subVectors(Vl,kl)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ya*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Cs=class extends Rs{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},So=class extends $r{constructor(){super(new Cs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Is=class extends Jr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new So}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Gi=-90,Hi=1,ns=class extends an{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qe(Gi,Hi,t,e);s.layers=this.layers,this.add(s);let r=new qe(Gi,Hi,t,e);r.layers=this.layers,this.add(r);let a=new qe(Gi,Hi,t,e);a.layers=this.layers,this.add(a);let o=new qe(Gi,Hi,t,e);o.layers=this.layers,this.add(o);let l=new qe(Gi,Hi,t,e);l.layers=this.layers,this.add(l);let c=new qe(Gi,Hi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Yi)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,m=t.getRenderTarget(),u=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=S,t.setRenderTarget(n,5,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(m,u,g),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Kr=class extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var tl="\\[\\]\\.:\\/",kh=new RegExp("["+tl+"]","g"),el="[^"+tl+"]",Vh="[^"+tl.replace("\\.","")+"]",Gh=/((?:WC+[\/:])*)/.source.replace("WC",el),Hh=/(WCOD+)?/.source.replace("WCOD",Vh),Wh=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",el),Xh=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",el),qh=new RegExp("^"+Gh+Hh+Wh+Xh+"$"),Yh=["material","materials","bones","map"],gr=["__proto__","constructor","prototype"],bo=class{constructor(t,e,n){let s=n||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ye=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(kh,"")}static parseTrackName(t){let e=qh.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Yh.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(gr.includes(n)||gr.includes(e.objectIndex)||gr.includes(s)||gr.includes(r)){Ft("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ft("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ft("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=bo;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Hm=new Float32Array(1);var To=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function nl(i,t,e,n){let s=Zh(n);switch(e){case Wo:return i*t;case qo:return i*t/s.components*s.byteLength;case na:return i*t/s.components*s.byteLength;case ui:return i*t*2/s.components*s.byteLength;case ia:return i*t*2/s.components*s.byteLength;case Xo:return i*t*3/s.components*s.byteLength;case Tn:return i*t*4/s.components*s.byteLength;case sa:return i*t*4/s.components*s.byteLength;case Ns:case Us:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fs:case Os:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case aa:case la:return Math.max(i,16)*Math.max(t,8)/4;case ra:case oa:return Math.max(i,8)*Math.max(t,8)/2;case ca:case ha:case da:case fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ua:case Bs:case pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ga:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case _a:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case xa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case va:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ya:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ma:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Sa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ba:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ta:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Aa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case wa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ea:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ra:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ca:case Ia:case Pa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case La:case Da:return Math.ceil(i/4)*Math.ceil(t/4)*8;case zs:case Na:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Zh(i){switch(i){case Qe:case ko:return{byteLength:1,components:1};case rs:case Vo:case bn:return{byteLength:2,components:1};case ta:case ea:return{byteLength:2,components:4};case Sn:case Qr:case fn:return{byteLength:4,components:1};case Go:case Ho:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function $c(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function $h(i){let t=new WeakMap;function e(l,c){let h=l.array,m=l.usage,u=h.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,h,m),l.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=i.HALF_FLOAT;else if(h instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let m=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,m);else{u.sort(s);let g=0;for(let _=1;_<u.length;_++){let S=u[g],f=u[_];f.start<=S.start+S.count+1?S.count=Math.max(S.count,f.start+f.count-S.start):(++g,u[g]=f)}u.length=g+1;for(let _=0,S=u.length;_<S;_++){let f=u[_];i.bufferSubData(h,f.start*m.BYTES_PER_ELEMENT,m,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let m=t.get(l);(!m||m.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Kh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jh=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Qh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,eu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,iu=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,su=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ru=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,au=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ou=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cu=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,hu=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,uu=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,du=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,fu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_u=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,yu=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Mu=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Su=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Au=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Eu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ru=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Cu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Iu=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Pu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Du=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Nu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Uu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ou=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Bu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ku=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vu=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Gu=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Hu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wu=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qu=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yu=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Zu=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Ju=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,$u=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ku=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ju=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Qu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,td=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ed=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,id=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,ad=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,od=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ld=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hd=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ud=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dd=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,fd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,md=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,gd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_d=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,vd=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,yd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Md=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Td=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ad=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,wd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ed=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Id=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ld=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Dd=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Nd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Ud=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Fd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Od=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Bd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zd=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,kd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hd=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wd=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Xd=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,qd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Yd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Zd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Jd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$d=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kd=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qd=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ef=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nf=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,sf=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,rf=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,af=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,of=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cf=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,hf=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,uf=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,df=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ff=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,pf=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mf=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,gf=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_f=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,xf=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,vf=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,yf=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mf=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Sf=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bf=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Tf=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Af=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,wf=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ef=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Rf=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Cf=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,If=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Jt={alphahash_fragment:Kh,alphahash_pars_fragment:jh,alphamap_fragment:Qh,alphamap_pars_fragment:tu,alphatest_fragment:eu,alphatest_pars_fragment:nu,aomap_fragment:iu,aomap_pars_fragment:su,batching_pars_vertex:ru,batching_vertex:au,begin_vertex:ou,beginnormal_vertex:lu,bsdfs:cu,iridescence_fragment:hu,bumpmap_pars_fragment:uu,clipping_planes_fragment:du,clipping_planes_pars_fragment:fu,clipping_planes_pars_vertex:pu,clipping_planes_vertex:mu,color_fragment:gu,color_pars_fragment:_u,color_pars_vertex:xu,color_vertex:vu,common:yu,defaultnormal_vertex:Mu,displacementmap_pars_vertex:Su,displacementmap_vertex:bu,emissivemap_fragment:Tu,emissivemap_pars_fragment:Au,colorspace_fragment:wu,colorspace_pars_fragment:Eu,envmap_fragment:Ru,envmap_common_pars_fragment:Cu,envmap_pars_fragment:Iu,envmap_pars_vertex:Pu,envmap_physical_pars_fragment:Gu,envmap_vertex:Lu,fog_vertex:Du,fog_pars_vertex:Nu,fog_fragment:Uu,fog_pars_fragment:Fu,gradientmap_pars_fragment:Ou,lightmap_pars_fragment:Bu,lights_lambert_fragment:zu,lights_lambert_pars_fragment:ku,lights_pars_begin:Vu,lights_toon_fragment:Hu,lights_toon_pars_fragment:Wu,lights_phong_fragment:Xu,lights_phong_pars_fragment:qu,lights_physical_fragment:Yu,lights_physical_pars_fragment:Zu,lights_fragment_begin:Ju,lights_fragment_maps:$u,lights_fragment_end:Ku,lightprobes_pars_fragment:ju,logdepthbuf_fragment:Qu,logdepthbuf_pars_fragment:td,logdepthbuf_pars_vertex:ed,logdepthbuf_vertex:nd,map_fragment:id,map_pars_fragment:sd,map_particle_fragment:rd,map_particle_pars_fragment:ad,metalnessmap_fragment:od,metalnessmap_pars_fragment:ld,morphinstance_vertex:cd,morphcolor_vertex:hd,morphnormal_vertex:ud,morphtarget_pars_vertex:dd,morphtarget_vertex:fd,normal_fragment_begin:pd,normal_fragment_maps:md,normal_pars_fragment:gd,normal_pars_vertex:_d,normal_vertex:xd,normalmap_pars_fragment:vd,clearcoat_normal_fragment_begin:yd,clearcoat_normal_fragment_maps:Md,clearcoat_pars_fragment:Sd,iridescence_pars_fragment:bd,opaque_fragment:Td,packing:Ad,premultiplied_alpha_fragment:wd,project_vertex:Ed,dithering_fragment:Rd,dithering_pars_fragment:Cd,roughnessmap_fragment:Id,roughnessmap_pars_fragment:Pd,shadowmap_pars_fragment:Ld,shadowmap_pars_vertex:Dd,shadowmap_vertex:Nd,shadowmask_pars_fragment:Ud,skinbase_vertex:Fd,skinning_pars_vertex:Od,skinning_vertex:Bd,skinnormal_vertex:zd,specularmap_fragment:kd,specularmap_pars_fragment:Vd,tonemapping_fragment:Gd,tonemapping_pars_fragment:Hd,transmission_fragment:Wd,transmission_pars_fragment:Xd,uv_pars_fragment:qd,uv_pars_vertex:Yd,uv_vertex:Zd,worldpos_vertex:Jd,background_vert:$d,background_frag:Kd,backgroundCube_vert:jd,backgroundCube_frag:Qd,cube_vert:tf,cube_frag:ef,depth_vert:nf,depth_frag:sf,distance_vert:rf,distance_frag:af,equirect_vert:of,equirect_frag:lf,linedashed_vert:cf,linedashed_frag:hf,meshbasic_vert:uf,meshbasic_frag:df,meshlambert_vert:ff,meshlambert_frag:pf,meshmatcap_vert:mf,meshmatcap_frag:gf,meshnormal_vert:_f,meshnormal_frag:xf,meshphong_vert:vf,meshphong_frag:yf,meshphysical_vert:Mf,meshphysical_frag:Sf,meshtoon_vert:bf,meshtoon_frag:Tf,points_vert:Af,points_frag:wf,shadow_vert:Ef,shadow_frag:Rf,sprite_vert:Cf,sprite_frag:If},Hs=class extends rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ss(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new $n(5,5,5),r=new Un({name:"CubemapFromEquirect",uniforms:Ci(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Be,blending:Ai});r.uniforms.tEquirect.value=e;let a=new we(s,r),o=e.minFilter;return e.minFilter===Ei&&(e.minFilter=Ye),new ns(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},za=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ns(1,10,null),this._boxMesh=new we(new $n(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Kn||t.mapping===hi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ic(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cc(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ic(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ka(i,t,e){return new Hs(i,{minFilter:Ei,generateMipmaps:t,type:bn,colorSpace:ms,depthBuffer:e})}function ls(i,t,e){return new Un({name:i,uniforms:t,vertexShader:Jt.cube_vert,fragmentShader:e,side:Be,blending:Ai,depthTest:!1,depthWrite:!1})}function Cc(i){return ls(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Ic(i){return ls(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Pf=256,Pc=256,Lf=512,rl=class{constructor(t){this._cubeMapGenerator=new za(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Fa(6/r),16),Pf),o=Math.min(2*a,Pc),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ka(a,!1,!1),n.texture.minFilter=Ye);let m=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Df());let u=this._blurMaterial.uniforms;return u.envMap.value=m.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(m.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Kn||t.mapping===hi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Fa(s),Pc),Lf);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ka(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Df(){return ls("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var yt={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},zn={basic:{uniforms:We([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:We([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Wt(0)},envMapIntensity:{value:1}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:We([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:We([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:We([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:We([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:We([yt.points,yt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:We([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:We([yt.common,yt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:We([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:We([yt.sprite,yt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distance:{uniforms:We([yt.common,yt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distance_vert,fragmentShader:Jt.distance_frag},shadow:{uniforms:We([yt.lights,yt.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};zn.physical={uniforms:We([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var Oa={r:0,b:0,g:0},Nf=new Se,Kc=new Vt;Kc.set(-1,0,0,0,1,0,0,0,1);function Uf(i,t,e,n,s,r){let a=new Wt(0),o=s===!0?0:1,l,c,h=null,m=0,u=null,g=new WeakMap,_=null;function S(E){let b=E.isScene===!0?E.background:null;if(b&&b.isTexture){let d=b.mapping;(d===Kn||d===hi||d===Ls||d===Ds)&&E.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=f(E):b=t.get(b)}return b}function f(E){let b=E.background,d=g.get(E);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},g.set(E,d));let y=E.backgroundBlurriness;if(d.texture!==b||d.version!==b.pmremVersion||d.blurriness!==y){let D=b.image;if(!(D&&(b.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;_===null&&(_=new rl(i)),d.renderTarget=_.fromTexture(b,y,d.renderTarget),d.texture!==b&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),b.addEventListener("dispose",d.onTextureDispose),d.texture=b),d.version=b.pmremVersion,d.blurriness=y}return d.renderTarget.texture}function p(E){let b=!1,d=S(E);d===null?C(a,o):d&&d.isColor&&(C(d,1),b=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function T(E,b){let d=S(b);d&&d.isCubeTexture?(c===void 0&&(c=new we(new $n(1,1,1),new Un({name:"BackgroundCubeMaterial",uniforms:Ci(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:Be,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,D,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Nf.makeRotationFromEuler(b.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Kc),c.material.toneMapped=te.getTransfer(d.colorSpace)!==le,(h!==d||m!==d.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=d,m=d.version,u=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):d&&d.isTexture&&(l===void 0&&(l=new we(new Mn(2,2),new Un({name:"BackgroundMaterial",uniforms:Ci(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=te.getTransfer(d.colorSpace)!==le,d.matrixAutoUpdate===!0&&d.updateMatrix(),l.material.uniforms.uvTransform.value.copy(d.matrix),(h!==d||m!==d.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=d,m=d.version,u=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function C(E,b){E.getRGB(Oa,Qo(i)),e.buffers.color.setClear(Oa.r,Oa.g,Oa.b,b,r)}function A(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(E,b=1){a.set(E),o=b,C(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,C(a,o)},render:p,addToRenderList:T,dispose:A}}function Ff(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(U,B,P,N,X){let q=!1,k=m(U,N,P,B);r!==k&&(r=k,c(r.object)),q=g(U,N,P,X),q&&_(U,N,P,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,A(U,B,P,N),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function m(U,B,P,N){let X=N.wireframe===!0,q=n[B.id];q===void 0&&(q={},n[B.id]=q);let k=U.isInstancedMesh===!0?U.id:0,Q=q[k];Q===void 0&&(Q={},q[k]=Q);let W=Q[P.id];W===void 0&&(W={},Q[P.id]=W);let tt=W[X];return tt===void 0&&(tt=u(l()),W[X]=tt),tt}function u(U){let B=[],P=[],N=[];for(let X=0;X<e;X++)B[X]=0,P[X]=0,N[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:P,attributeDivisors:N,object:U,attributes:{},index:null}}function g(U,B,P,N){let X=r.attributes,q=B.attributes,k=0,Q=P.getAttributes();for(let W in Q)if(Q[W].location>=0){let _t=X[W],bt=q[W];if(bt===void 0&&(W==="instanceMatrix"&&U.instanceMatrix&&(bt=U.instanceMatrix),W==="instanceColor"&&U.instanceColor&&(bt=U.instanceColor)),_t===void 0||_t.attribute!==bt||bt&&_t.data!==bt.data)return!0;k++}return r.attributesNum!==k||r.index!==N}function _(U,B,P,N){let X={},q=B.attributes,k=0,Q=P.getAttributes();for(let W in Q)if(Q[W].location>=0){let _t=q[W];_t===void 0&&(W==="instanceMatrix"&&U.instanceMatrix&&(_t=U.instanceMatrix),W==="instanceColor"&&U.instanceColor&&(_t=U.instanceColor));let bt={};bt.attribute=_t,_t&&_t.data&&(bt.data=_t.data),X[W]=bt,k++}r.attributes=X,r.attributesNum=k,r.index=N}function S(){let U=r.newAttributes;for(let B=0,P=U.length;B<P;B++)U[B]=0}function f(U){p(U,0)}function p(U,B){let P=r.newAttributes,N=r.enabledAttributes,X=r.attributeDivisors;P[U]=1,N[U]===0&&(i.enableVertexAttribArray(U),N[U]=1),X[U]!==B&&(i.vertexAttribDivisor(U,B),X[U]=B)}function T(){let U=r.newAttributes,B=r.enabledAttributes;for(let P=0,N=B.length;P<N;P++)B[P]!==U[P]&&(i.disableVertexAttribArray(P),B[P]=0)}function C(U,B,P,N,X,q,k){k===!0?i.vertexAttribIPointer(U,B,P,X,q):i.vertexAttribPointer(U,B,P,N,X,q)}function A(U,B,P,N){S();let X=N.attributes,q=P.getAttributes(),k=B.defaultAttributeValues;for(let Q in q){let W=q[Q];if(W.location>=0){let tt=X[Q];if(tt===void 0&&(Q==="instanceMatrix"&&U.instanceMatrix&&(tt=U.instanceMatrix),Q==="instanceColor"&&U.instanceColor&&(tt=U.instanceColor)),tt!==void 0){let _t=tt.normalized,bt=tt.itemSize,Yt=t.get(tt);if(Yt===void 0)continue;let J=Yt.buffer,xt=Yt.type,Mt=Yt.bytesPerElement,It=xt===i.INT||xt===i.UNSIGNED_INT||tt.gpuType===Qr;if(tt.isInterleavedBufferAttribute){let ut=tt.data,Ot=ut.isInterleavedBuffer===!0?ut.stride:ut.itemSize,ue=tt.offset;if(ut.isInstancedInterleavedBuffer||ut.isInstancedBufferAttribute){for(let Lt=0;Lt<W.locationSize;Lt++)p(W.location+Lt,ut.meshPerAttribute);U.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Lt=0;Lt<W.locationSize;Lt++)f(W.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Lt=0;Lt<W.locationSize;Lt++)C(W.location+Lt,bt/W.locationSize,xt,_t,Ot*Mt,(ue+bt/W.locationSize*Lt)*Mt,It)}else{if(tt.isInstancedBufferAttribute){for(let ut=0;ut<W.locationSize;ut++)p(W.location+ut,tt.meshPerAttribute);U.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let ut=0;ut<W.locationSize;ut++)f(W.location+ut);i.bindBuffer(i.ARRAY_BUFFER,J);for(let ut=0;ut<W.locationSize;ut++)C(W.location+ut,bt/W.locationSize,xt,_t,bt*Mt,bt/W.locationSize*ut*Mt,It)}}else if(k!==void 0){let _t=k[Q];if(_t!==void 0)switch(_t.length){case 2:i.vertexAttrib2fv(W.location,_t);break;case 3:i.vertexAttrib3fv(W.location,_t);break;case 4:i.vertexAttrib4fv(W.location,_t);break;default:i.vertexAttrib1fv(W.location,_t)}}}}T()}function E(){D();for(let U in n){let B=n[U];for(let P in B){let N=B[P];for(let X in N){let q=N[X];for(let k in q)h(q[k].object),delete q[k];delete N[X]}}delete n[U]}}function b(U){if(n[U.id]===void 0)return;let B=n[U.id];for(let P in B){let N=B[P];for(let X in N){let q=N[X];for(let k in q)h(q[k].object),delete q[k];delete N[X]}}delete n[U.id]}function d(U){for(let B in n){let P=n[B];for(let N in P){let X=P[N];if(X[U.id]===void 0)continue;let q=X[U.id];for(let k in q)h(q[k].object),delete q[k];delete X[U.id]}}}function y(U){for(let B in n){let P=n[B],N=U.isInstancedMesh===!0?U.id:0,X=P[N];if(X!==void 0){for(let q in X){let k=X[q];for(let Q in k)h(k[Q].object),delete k[Q];delete X[q]}delete P[N],Object.keys(P).length===0&&delete n[B]}}}function D(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:y,releaseStatesOfProgram:d,initAttributes:S,enableAttribute:f,disableUnusedAttributes:T}}function Of(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let g=0;g<h;g++)u+=c[g];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Bf(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let d=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==Tn&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(d){let y=d===bn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(d!==Qe&&d!==fn&&!y&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(kt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:m,maxTextures:g,maxVertexTextures:_,maxTextureSize:S,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:T,maxVaryings:C,maxFragmentUniforms:A,maxSamples:E,samples:b}}function zf(i){let t=this,e=null,n=0,s=!1,r=!1,a=new yn,o=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,u){let g=m.length!==0||u||n!==0||s;return s=u,n=m.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,u){e=h(m,u,0)},this.setState=function(m,u,g){let _=m.clippingPlanes,S=m.clipIntersection,f=m.clipShadows,p=i.get(m);if(!s||_===null||_.length===0||r&&!f)r?h(null):c();else{let T=r?0:n,C=T*4,A=p.clippingState||null;l.value=A,A=h(_,u,C,g);for(let E=0;E!==C;++E)A[E]=e[E];p.clippingState=A,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(m,u,g,_){let S=m!==null?m.length:0,f=null;if(S!==0){if(f=l.value,_!==!0||f===null){let p=g+S*4,T=u.matrixWorldInverse;o.getNormalMatrix(T),(f===null||f.length<p)&&(f=new Float32Array(p));for(let C=0,A=g;C!==S;++C,A+=4)a.copy(m[C]).applyMatrix4(T,o),a.normal.toArray(f,A),f[A+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,f}}var Lc=256,kf=3,Vf=20,jc=256,Qc=16,Gf=3,Hf=new G,Wf=new Wt,os=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new za(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Hf}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,u=l.autoClearColor,g=l.autoClearDepth,_=l.autoClearStencil,S=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(t.background=l.getClearColor(Wf));let f=new ns(n,s,h);return f.position.copy(o),f.update(l,t),l.autoClear=m,l.autoClearColor=u,l.autoClearDepth=g,l.autoClearStencil=_,t.background=S,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Lc,Fa(t))}_fromTexture(t,e){t.mapping===Kn||t.mapping===hi?this._setSize(t.image.length===0?Lc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ka(t,!1,!1),n=Math.log2(t)-kf;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ka(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Xf(),this._integrationMaterial=qf());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Qc);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Gf)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(jc*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Yf());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Xf(){return ls("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${jc}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function qf(){return ls("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qc}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Yf(){return ls("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Vf}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Zf(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,g=!1){return u==null?null:g?a(u):r(u)}function r(u){if(u&&u.isTexture){let g=u.mapping;if(g===Ls||g===Ds)if(t.has(u)){let _=t.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let S=new Hs(_.height);return S.fromEquirectangularTexture(i,u),t.set(u,S),u.addEventListener("dispose",c),o(S.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let g=u.mapping,_=g===Ls||g===Ds,S=g===Kn||g===hi;if(_||S){let f=e.get(u),p=f!==void 0?f.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new os(i)),f=_?n.fromEquirectangular(u,f):n.fromCubemap(u,f),f.texture.pmremVersion=u.pmremVersion,e.set(u,f),f.texture;if(f!==void 0)return f.texture;{let T=u.image;return _&&T&&T.height>0||S&&T&&l(T)?(n===null&&(n=new os(i)),f=_?n.fromEquirectangular(u):n.fromCubemap(u),f.texture.pmremVersion=u.pmremVersion,e.set(u,f),u.addEventListener("dispose",h),f.texture):null}}}return u}function o(u,g){return g===Ls?u.mapping=Kn:g===Ds&&(u.mapping=hi),u}function l(u){let g=0,_=6;for(let S=0;S<_;S++)u[S]!==void 0&&g++;return g===_}function c(u){let g=u.target;g.removeEventListener("dispose",c);let _=t.get(g);_!==void 0&&(t.delete(g),_.dispose())}function h(u){let g=u.target;g.removeEventListener("dispose",h);let _=e.get(g);_!==void 0&&(e.delete(g),_.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function Jf(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Pn("WebGLRenderer: "+n+" extension not supported."),s}}}function $f(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let f in _.attributes)t.remove(_.attributes[f]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let S=r.get(_);S&&(t.remove(S),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),e.memory.geometries++),S}function h(_){let S=_.attributes;for(let f in S)t.update(S[f],i.ARRAY_BUFFER)}function m(_){let S=_.index,f=_.attributes.position,p=0;if(f===void 0)return;let T=S!==null?S.count:f.count-1,C=f.count>=65535?Ms:ys,A=new C(Math.ceil(T/3)*6,1),E=A.array;if(S!==null){let d=S.array;p=S.version;for(let y=0,D=0;y<T;y+=3){let R=d[y+0],U=d[y+1],B=d[y+2];E[D++]=R,E[D++]=U,E[D++]=U,E[D++]=B,E[D++]=B,E[D++]=R}}else{p=f.version;for(let d=0,y=0;d<T;d+=3){let D=d+0,R=d+1,U=d+2;E[y++]=D,E[y++]=R,E[y++]=R,E[y++]=U,E[y++]=U,E[y++]=D}}A.version=p;let b=r.get(_);b&&t.remove(b),r.set(_,A)}function u(_){let S=r.get(_);if(S){let f=_.index;f!==null&&S.version<f.version&&m(_)}else m(_);return r.get(_)}function g(){for(let _ in s){let S=s[_].deref();S!==void 0&&l(S)}}return{get:c,update:h,getWireframeAttribute:u,dispose:g}}function Kf(i,t,e){let n;function s(m){n=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function l(m,u){i.drawElements(n,u,r,m*a),e.update(u,n,1)}function c(m,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,m*a,g),e.update(u,n,g))}function h(m,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,m,0,g);let S=0;for(let f=0;f<g;f++)S+=u[f];e.update(S,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function jf(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ft("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Qf(i,t,e){let n=new WeakMap,s=new xe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==m){let D=function(){d.dispose(),n.delete(o),o.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],C=0;g===!0&&(C=1),_===!0&&(C=2),S===!0&&(C=3);let A=o.attributes.position.count*C,E=1;A>t.maxTextureSize&&(E=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let b=new Float32Array(A*E*4*m),d=new _s(b,A,E,m);d.type=fn,d.needsUpdate=!0;let y=C*4;for(let R=0;R<m;R++){let U=f[R],B=p[R],P=T[R],N=A*E*4*R;for(let X=0;X<U.count;X++){let q=X*y;g===!0&&(s.fromBufferAttribute(U,X),b[N+q+0]=s.x,b[N+q+1]=s.y,b[N+q+2]=s.z,b[N+q+3]=0),_===!0&&(s.fromBufferAttribute(B,X),b[N+q+4]=s.x,b[N+q+5]=s.y,b[N+q+6]=s.z,b[N+q+7]=0),S===!0&&(s.fromBufferAttribute(P,X),b[N+q+8]=s.x,b[N+q+9]=s.y,b[N+q+10]=s.z,b[N+q+11]=P.itemSize===4?s.w:1)}}u={count:m,texture:d,size:new qt(A,E)},n.set(o,u),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let S=0;S<c.length;S++)g+=c[S];let _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function tp(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,m=c.geometry,u=t.get(c,m);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var ep={[Lo]:"LINEAR_TONE_MAPPING",[Do]:"REINHARD_TONE_MAPPING",[No]:"CINEON_TONE_MAPPING",[Uo]:"ACES_FILMIC_TONE_MAPPING",[Oo]:"AGX_TONE_MAPPING",[Ps]:"NEUTRAL_TONE_MAPPING",[Fo]:"CUSTOM_TONE_MAPPING"};function np(i,t,e,n,s,r){let a=new rn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new dn;h.setAttribute("position",new Oe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Oe([0,2,0,0,2,0],2));let m=new Fr({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new we(h,m),g=new Cs(-1,1,1,-1,0,1),_=null,S=null,f=!1,p,T=null,C=[],A=!1,E=performance.now();this.setSize=function(b,d){a.setSize(b,d),o!==null&&o.setSize(b,d),l!==null&&l.setSize(b,d);for(let y=0;y<C.length;y++){let D=C[y];D.setSize&&D.setSize(b,d)}},this.setEffects=function(b){C=b,A=C.length>0&&C[0].isRenderPass===!0;let d=a.width,y=a.height;C.length>0&&o===null&&(o=new rn(d,y,{type:bn,depthBuffer:!1,stencilBuffer:!1}),l=new rn(d,y,{type:bn,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&C.some(R=>R.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new Jn(d,y),r===!0&&(c.format=On,c.type=Ri)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let R=0;R<C.length;R++){let U=C[R];U.setSize&&U.setSize(d,y),D&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(b,d){if(f||b.toneMapping===Fn&&C.length===0)return!1;if(T=d,d!==null){let y=d.width,D=d.height;(a.width!==y||a.height!==D)&&this.setSize(y,D)}return A===!1&&b.setRenderTarget(a),p=b.toneMapping,b.toneMapping=Fn,!0},this.hasRenderPass=function(){return A},this.end=function(b){b.toneMapping=p,f=!0;let d=performance.now(),y=(d-E)/1e3;E=d;let D=a,R=o;for(let U=0;U<C.length;U++){let B=C[U];B.enabled!==!1&&(B.render(b,R,D,y),B.needsSwap!==!1&&(D=R,R=R===o?l:o))}if(_!==b.outputColorSpace||S!==b.toneMapping){_=b.outputColorSpace,S=b.toneMapping,m.defines={},te.getTransfer(_)===le&&(m.defines.SRGB_TRANSFER="");let U=ep[S];U&&(m.defines[U]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=D.texture,b.setRenderTarget(T),b.render(u,g),T=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),m.dispose()}}var th=new Ze,eh=new Jn(1,1),nh=new bs(1),ih=new _s,sh=new Lr,rh=new Ss,Dc=[],Nc=[],Uc=new Float32Array(16),Fc=new Float32Array(9),Oc=new Float32Array(4);function cs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Dc[s];if(r===void 0&&(r=new Float32Array(s),Dc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function De(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ne(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ga(i,t){let e=Nc[t];e===void 0&&(e=new Int32Array(t),Nc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ip(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function sp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2fv(this.addr,t),Ne(e,t)}}function rp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;i.uniform3fv(this.addr,t),Ne(e,t)}}function ap(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4fv(this.addr,t),Ne(e,t)}}function op(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,n))return;Oc.set(n),i.uniformMatrix2fv(this.addr,!1,Oc),Ne(e,n)}}function lp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,n))return;Fc.set(n),i.uniformMatrix3fv(this.addr,!1,Fc),Ne(e,n)}}function cp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,n))return;Uc.set(n),i.uniformMatrix4fv(this.addr,!1,Uc),Ne(e,n)}}function hp(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function up(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2iv(this.addr,t),Ne(e,t)}}function dp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3iv(this.addr,t),Ne(e,t)}}function fp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4iv(this.addr,t),Ne(e,t)}}function pp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function mp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2uiv(this.addr,t),Ne(e,t)}}function gp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3uiv(this.addr,t),Ne(e,t)}}function _p(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4uiv(this.addr,t),Ne(e,t)}}function Ha(i){return i.version===0&&(i.compareFunction=Jo,i.needsUpdate=!0),i}function xp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ha(eh):r=th,e.setTexture2D(t||r,s)}function vp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||sh,s)}function yp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ha(nh):r=rh,e.setTextureCube(t||r,s)}function Mp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ih,s)}function Sp(i){switch(i){case 5126:return ip;case 35664:return sp;case 35665:return rp;case 35666:return ap;case 35674:return op;case 35675:return lp;case 35676:return cp;case 5124:case 35670:return hp;case 35667:case 35671:return up;case 35668:case 35672:return dp;case 35669:case 35673:return fp;case 5125:return pp;case 36294:return mp;case 36295:return gp;case 36296:return _p;case 35678:case 36198:case 36298:case 36306:case 35682:return xp;case 35679:case 36299:case 36307:return vp;case 35680:case 36300:case 36308:case 36293:return yp;case 36289:case 36303:case 36311:case 36292:return Mp}}function bp(i,t){i.uniform1fv(this.addr,t)}function Tp(i,t){let e=cs(t,this.size,2);i.uniform2fv(this.addr,e)}function Ap(i,t){let e=cs(t,this.size,3);i.uniform3fv(this.addr,e)}function wp(i,t){let e=cs(t,this.size,4);i.uniform4fv(this.addr,e)}function Ep(i,t){let e=cs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Rp(i,t){let e=cs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Cp(i,t){let e=cs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ip(i,t){i.uniform1iv(this.addr,t)}function Pp(i,t){i.uniform2iv(this.addr,t)}function Lp(i,t){i.uniform3iv(this.addr,t)}function Dp(i,t){i.uniform4iv(this.addr,t)}function Np(i,t){i.uniform1uiv(this.addr,t)}function Up(i,t){i.uniform2uiv(this.addr,t)}function Fp(i,t){i.uniform3uiv(this.addr,t)}function Op(i,t){i.uniform4uiv(this.addr,t)}function Bp(i,t,e){let n=this.cache,s=t.length,r=Ga(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ha(eh):a=th;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function zp(i,t,e){let n=this.cache,s=t.length,r=Ga(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||sh,r[a])}function kp(i,t,e){let n=this.cache,s=t.length,r=Ga(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ha(nh):a=rh;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Vp(i,t,e){let n=this.cache,s=t.length,r=Ga(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ih,r[a])}function Gp(i){switch(i){case 5126:return bp;case 35664:return Tp;case 35665:return Ap;case 35666:return wp;case 35674:return Ep;case 35675:return Rp;case 35676:return Cp;case 5124:case 35670:return Ip;case 35667:case 35671:return Pp;case 35668:case 35672:return Lp;case 35669:case 35673:return Dp;case 5125:return Np;case 36294:return Up;case 36295:return Fp;case 36296:return Op;case 35678:case 36198:case 36298:case 36306:case 35682:return Bp;case 35679:case 36299:case 36307:return zp;case 35680:case 36300:case 36308:case 36293:return kp;case 36289:case 36303:case 36311:case 36292:return Vp}}var al=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Sp(e.type)}},ol=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Gp(e.type)}},ll=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},il=/(\w+)(\])?(\[|\.)?/g;function Bc(i,t){i.seq.push(t),i.map[t.id]=t}function Hp(i,t,e){let n=i.name,s=n.length;for(il.lastIndex=0;;){let r=il.exec(n),a=il.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Bc(e,c===void 0?new al(o,i,t):new ol(o,i,t));break}else{let m=e.map[o];m===void 0&&(m=new ll(o),Bc(e,m)),e=m}}}var as=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Hp(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function zc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Wp=37297,Xp=0;function qp(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var kc=new Vt;function Yp(i){te._getMatrix(kc,te.workingColorSpace,i);let t=`mat3( ${kc.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(i)){case gs:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return kt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Vc(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+qp(i.getShaderSource(t),o)}else return r}function Zp(i,t){let e=Yp(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Jp={[Lo]:"Linear",[Do]:"Reinhard",[No]:"Cineon",[Uo]:"ACESFilmic",[Oo]:"AgX",[Ps]:"Neutral",[Fo]:"Custom"};function $p(i,t){let e=Jp[t];return e===void 0?(kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ba=new G;function Kp(){te.getLuminanceCoefficients(Ba);let i=Ba.x.toFixed(4),t=Ba.y.toFixed(4),e=Ba.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gs).join(`
`)}function Qp(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function tm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Gs(i){return i!==""}function Gc(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Hc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var em=/^[ \t]*#include +<([\w\d./]+)>/gm;function cl(i){return i.replace(em,nm)}function nm(i,t){let e=Jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return cl(e)}var im=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wc(i){return i.replace(im,sm)}function sm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xc(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var rm={[Ti]:"SHADOWMAP_TYPE_PCF",[is]:"SHADOWMAP_TYPE_VSM"};function am(i){return rm[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var om={[hi]:"ENVMAP_MODE_REFRACTION"};function lm(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":om[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var cm={[Po]:"ENVMAP_BLENDING_MULTIPLY",[cc]:"ENVMAP_BLENDING_MIX",[hc]:"ENVMAP_BLENDING_ADD"};function hm(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":cm[i.combine]||"ENVMAP_BLENDING_NONE"}function um(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=am(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=lm(e),m=hm(e),u=jp(e),g=Qp(r),_=s.createProgram(),S,f,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Gs).join(`
`),S.length>0&&(S+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Gs).join(`
`),f.length>0&&(f+=`
`)):(S=[Xc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gs).join(`
`),f=[Xc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fn?"#define TONE_MAPPING":"",e.toneMapping!==Fn?Jt.tonemapping_pars_fragment:"",e.toneMapping!==Fn?$p("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,Zp("linearToOutputTexel",e.outputColorSpace),Kp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Gs).join(`
`)),a=cl(a),a=Gc(a,e),a=Hc(a,e),o=cl(o),o=Gc(o,e),o=Hc(o,e),a=Wc(a),o=Wc(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,f=["#define varying in",e.glslVersion===$o?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$o?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let T=p+S+a,C=p+f+o,A=zc(s,s.VERTEX_SHADER,T),E=zc(s,s.FRAGMENT_SHADER,C);s.attachShader(_,A),s.attachShader(_,E),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function b(R){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(_)||"",B=s.getShaderInfoLog(A)||"",P=s.getShaderInfoLog(E)||"",N=U.trim(),X=B.trim(),q=P.trim(),k=!0,Q=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,A,E);else{let W=Vc(s,A,"vertex"),tt=Vc(s,E,"fragment");Ft("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+N+`
`+W+`
`+tt)}else N!==""?kt("WebGLProgram: Program Info Log:",N):(X===""||q==="")&&(Q=!1);Q&&(R.diagnostics={runnable:k,programLog:N,vertexShader:{log:X,prefix:S},fragmentShader:{log:q,prefix:f}})}s.deleteShader(A),s.deleteShader(E),d=new as(s,_),y=tm(s,_)}let d;this.getUniforms=function(){return d===void 0&&b(this),d};let y;this.getAttributes=function(){return y===void 0&&b(this),y};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(_,Wp)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Xp++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=E,this}var dm=0,hl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ul(t),e.set(t,n)),n}},ul=class{constructor(t){this.id=dm++,this.code=t,this.usedTimes=0}};function fm(i){return i===ui||i===Bs||i===zs}function pm(i,t,e,n,s,r){let a=new xs,o=new hl,l=new Set,c=[],h=new Map,m=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(d){return l.add(d),d===0?"uv":`uv${d}`}function _(d,y,D,R,U,B){let P=R.fog,N=U.geometry,X=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?R.environment:null,q=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,k=t.get(d.envMap||X,q),Q=u[d.type],W=n.precision;d.precision!==null&&(W=n.getMaxPrecision(d.precision),W!==d.precision&&kt("WebGLProgram.getParameters:",d.precision,"not supported, using",W,"instead."));let tt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,_t=tt!==void 0?tt.length:0,bt=0;N.morphAttributes.position!==void 0&&(bt=1),N.morphAttributes.normal!==void 0&&(bt=2),N.morphAttributes.color!==void 0&&(bt=3);let Yt,J,xt,Mt;if(Q){let gt=zn[Q];Yt=gt.vertexShader,J=gt.fragmentShader}else{Yt=d.vertexShader,J=d.fragmentShader;let gt=o.getVertexShaderStage(d),Ht=o.getFragmentShaderStage(d);o.update(d,gt,Ht),xt=gt.id,Mt=Ht.id}let It=i.getRenderTarget(),ut=i.state.buffers.depth.getReversed(),Ot=U.isInstancedMesh===!0,ue=U.isBatchedMesh===!0,Lt=!!d.map,ne=!!d.matcap,de=!!k,$t=de&&k.isPMREMTexture===!0,Ee=!!d.aoMap,se=!!d.lightMap,Re=!!d.bumpMap&&d.wireframe===!1,he=!!d.normalMap,Ce=!!d.displacementMap,ce=!!d.emissiveMap,Me=!!d.metalnessMap,tn=!!d.roughnessMap,Ie=d.anisotropy>0,L=d.clearcoat>0,Fe=d.diffuseRoughness>0,oe=d.dispersion>0,fe=d.retroreflectivity>0,rt=d.iridescence>0,pe=d.sheen>0,Pt=d.transmission>0,Ut=Ie&&!!d.anisotropyMap,M=L&&!!d.clearcoatMap,x=L&&!!d.clearcoatNormalMap,F=L&&!!d.clearcoatRoughnessMap,et=Fe&&!!d.diffuseRoughnessMap,j=rt&&!!d.iridescenceMap,st=rt&&!!d.iridescenceThicknessMap,ct=pe&&!!d.sheenColorMap,$=pe&&!!d.sheenRoughnessMap,K=!!d.specularMap,at=!!d.specularColorMap,Tt=!!d.specularIntensityMap,w=Pt&&!!d.transmissionMap,Z=Pt&&!!d.thicknessMap,nt=!!d.gradientMap,z=!!d.alphaMap,ht=d.alphaTest>0,pt=!!d.alphaHash,Dt=!!d.extensions,it=Fn;d.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(it=i.toneMapping);let Bt=$t?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,At={shaderID:Q,shaderType:d.type,shaderName:d.name,vertexShader:Yt,fragmentShader:J,defines:d.defines,customVertexShaderID:xt,customFragmentShaderID:Mt,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:W,batching:ue,batchingColor:ue&&U._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&U.instanceColor!==null,instancingMorph:Ot&&U.morphTexture!==null,outputColorSpace:It===null?i.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:te.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:Lt,matcap:ne,envMap:de,envMapMode:de&&k.mapping,envMapPMREM:$t,envMapMaxLod:$t?Bt.length-1:null,envMapSize:$t?Bt[0].width:null,aoMap:Ee,lightMap:se,bumpMap:Re,normalMap:he,displacementMap:Ce,emissiveMap:ce,normalMapObjectSpace:he&&d.normalMapType===fc,normalMapTangentSpace:he&&d.normalMapType===Ua,packedNormalMap:he&&d.normalMapType===Ua&&fm(d.normalMap.format),metalnessMap:Me,roughnessMap:tn,anisotropy:Ie,anisotropyMap:Ut,clearcoat:L,clearcoatMap:M,clearcoatNormalMap:x,clearcoatRoughnessMap:F,diffuseRoughness:Fe,diffuseRoughnessMap:et,dispersion:oe,retroreflection:fe,iridescence:rt,iridescenceMap:j,iridescenceThicknessMap:st,sheen:pe,sheenColorMap:ct,sheenRoughnessMap:$,specularMap:K,specularColorMap:at,specularIntensityMap:Tt,transmission:Pt,transmissionMap:w,thicknessMap:Z,gradientMap:nt,opaque:d.transparent===!1&&d.blending===ss&&d.alphaToCoverage===!1,alphaMap:z,alphaTest:ht,alphaHash:pt,combine:d.combine,mapUv:Lt&&g(d.map.channel),aoMapUv:Ee&&g(d.aoMap.channel),lightMapUv:se&&g(d.lightMap.channel),bumpMapUv:Re&&g(d.bumpMap.channel),normalMapUv:he&&g(d.normalMap.channel),displacementMapUv:Ce&&g(d.displacementMap.channel),emissiveMapUv:ce&&g(d.emissiveMap.channel),metalnessMapUv:Me&&g(d.metalnessMap.channel),roughnessMapUv:tn&&g(d.roughnessMap.channel),anisotropyMapUv:Ut&&g(d.anisotropyMap.channel),clearcoatMapUv:M&&g(d.clearcoatMap.channel),clearcoatNormalMapUv:x&&g(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&g(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&g(d.diffuseRoughnessMap.channel),iridescenceMapUv:j&&g(d.iridescenceMap.channel),iridescenceThicknessMapUv:st&&g(d.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&g(d.sheenColorMap.channel),sheenRoughnessMapUv:$&&g(d.sheenRoughnessMap.channel),specularMapUv:K&&g(d.specularMap.channel),specularColorMapUv:at&&g(d.specularColorMap.channel),specularIntensityMapUv:Tt&&g(d.specularIntensityMap.channel),transmissionMapUv:w&&g(d.transmissionMap.channel),thicknessMapUv:Z&&g(d.thicknessMap.channel),alphaMapUv:z&&g(d.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(he||Ie),vertexNormals:!!N.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!N.attributes.uv&&(Lt||z),fog:!!P,useFog:d.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||N.attributes.normal===void 0&&he===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:ut,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:bt,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(gt=>gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:Lt&&d.map.isVideoTexture===!0&&te.getTransfer(d.map.colorSpace)===le,decodeVideoTextureEmissive:ce&&d.emissiveMap.isVideoTexture===!0&&te.getTransfer(d.emissiveMap.colorSpace)===le,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===je,flipSided:d.side===Be,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Dt&&d.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&d.extensions.multiDraw===!0||ue)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return At.vertexUv1s=l.has(1),At.vertexUv2s=l.has(2),At.vertexUv3s=l.has(3),l.clear(),At}function S(d){let y=[];if(d.shaderID?y.push(d.shaderID):(y.push(d.customVertexShaderID),y.push(d.customFragmentShaderID)),d.defines!==void 0)for(let D in d.defines)y.push(D),y.push(d.defines[D]);return d.isRawShaderMaterial===!1&&(f(y,d),p(y,d)),y.push(d.customProgramCacheKey),y.join()}function f(d,y){d.push(y.precision),d.push(y.outputColorSpace),d.push(y.envMapMode),d.push(y.envMapPMREM),d.push(y.envMapMaxLod),d.push(y.envMapSize),d.push(y.mapUv),d.push(y.alphaMapUv),d.push(y.lightMapUv),d.push(y.aoMapUv),d.push(y.bumpMapUv),d.push(y.normalMapUv),d.push(y.displacementMapUv),d.push(y.emissiveMapUv),d.push(y.metalnessMapUv),d.push(y.roughnessMapUv),d.push(y.anisotropyMapUv),d.push(y.clearcoatMapUv),d.push(y.clearcoatNormalMapUv),d.push(y.clearcoatRoughnessMapUv),d.push(y.diffuseRoughnessMapUv),d.push(y.iridescenceMapUv),d.push(y.iridescenceThicknessMapUv),d.push(y.sheenColorMapUv),d.push(y.sheenRoughnessMapUv),d.push(y.specularMapUv),d.push(y.specularColorMapUv),d.push(y.specularIntensityMapUv),d.push(y.transmissionMapUv),d.push(y.thicknessMapUv),d.push(y.combine),d.push(y.fogExp2),d.push(y.sizeAttenuation),d.push(y.morphTargetsCount),d.push(y.numSunLights),d.push(y.numDirLights),d.push(y.numPointLights),d.push(y.numSpotLights),d.push(y.numSpotLightMaps),d.push(y.numHemiLights),d.push(y.numRectAreaLights),d.push(y.numSunLightShadows),d.push(y.numDirLightShadows),d.push(y.numPointLightShadows),d.push(y.numSpotLightShadows),d.push(y.numSpotLightShadowsWithMaps),d.push(y.numLightProbeGrids),d.push(y.shadowMapType),d.push(y.toneMapping),d.push(y.numClippingPlanes),d.push(y.numClipIntersection),d.push(y.depthPacking)}function p(d,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function T(d){let y=u[d.type],D;if(y){let R=zn[y];D=wc.clone(R.uniforms)}else D=d.uniforms;return D}function C(d,y){let D=h.get(y);return D!==void 0?++D.usedTimes:(D=new um(i,y,d,s),c.push(D),h.set(y,D)),D}function A(d){if(--d.usedTimes===0){let y=c.indexOf(d);c[y]=c[c.length-1],c.pop(),h.delete(d.cacheKey),d.destroy()}}function E(d){o.remove(d)}function b(){o.dispose()}return{getParameters:_,getProgramCacheKey:S,getUniforms:T,acquireProgram:C,releaseProgram:A,releaseShaderCache:E,programs:c,dispose:b}}function mm(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function gm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function qc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Yc(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let g=0;return u.isInstancedMesh&&(g+=2),u.isSkinnedMesh&&(g+=1),g}function o(u,g,_,S,f,p){let T=i[t];return T===void 0?(T={id:u.id,object:u,geometry:g,material:_,materialVariant:a(u),groupOrder:S,renderOrder:u.renderOrder,z:f,group:p},i[t]=T):(T.id=u.id,T.object=u,T.geometry=g,T.material=_,T.materialVariant=a(u),T.groupOrder=S,T.renderOrder=u.renderOrder,T.z=f,T.group=p),t++,T}function l(u,g,_,S,f,p,T){T.reversedDepth===!0&&(f=-f);let C=o(u,g,_,S,f,p);_.transmission>0?n.push(C):_.transparent===!0?s.push(C):e.push(C)}function c(u,g,_,S,f,p){let T=o(u,g,_,S,f,p);_.transmission>0?n.unshift(T):_.transparent===!0?s.unshift(T):e.unshift(T)}function h(u,g){e.length>1&&e.sort(u||gm),n.length>1&&n.sort(g||qc),s.length>1&&s.sort(g||qc)}function m(){for(let u=t,g=i.length;u<g;u++){let _=i[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:m,sort:h}}function _m(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Yc,i.set(n,[a])):s>=r.length?(a=new Yc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function xm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new Wt};break;case"SpotLight":e={position:new G,direction:new G,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function vm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var ym=0;function Mm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Sm(i){let t=new xm,e=vm(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new Se,a=new Se;function o(c){let h=0,m=0,u=0,g=0,_=0,S=0,f=0,p=0,T=0,C=0,A=0,E=0,b=0,d=0,y=0,D=0;c.sort(Mm);for(let U=0,B=c.length;U<B;U++){let P=c[U],N=P.color,X=P.intensity,q=P.distance,k=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ui?k=P.shadow.map.texture:k=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=N.r*X,m+=N.g*X,u+=N.b*X;else if(P.isSunLight){let Q=t.get(P);if(Q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,tt=e.get(P);tt.shadowIntensity=W.intensity,tt.shadowBias=W.bias,tt.shadowNormalBias=W.normalBias,tt.shadowRadius=W.radius,tt.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[_]=tt,n.sunShadowMap[_]=k;let _t=W.getViewportCount();for(let bt=0;bt<_t;bt++)n.sunShadowMatrix[S+bt]=W.getMatrix(bt),n.sunShadowCascade[S+bt]=W._cascadeData[bt];S+=_t,_++}n.sun[g]=Q,g++}else if(P.isDirectionalLight){let Q=t.get(P);if(Q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,tt=e.get(P);tt.shadowIntensity=W.intensity,tt.shadowBias=W.bias,tt.shadowNormalBias=W.normalBias,tt.shadowRadius=W.radius,tt.shadowMapSize=W.mapSize,n.directionalShadow[f]=tt,n.directionalShadowMap[f]=k,n.directionalShadowMatrix[f]=P.shadow.matrix,E++}n.directional[f]=Q,f++}else if(P.isSpotLight){let Q=t.get(P);Q.position.setFromMatrixPosition(P.matrixWorld),Q.color.copy(N).multiplyScalar(X),Q.distance=q,Q.coneCos=Math.cos(P.angle),Q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Q.decay=P.decay,n.spot[T]=Q;let W=P.shadow;if(P.map&&(n.spotLightMap[y]=P.map,y++,W.updateMatrices(P),P.castShadow&&D++),n.spotLightMatrix[T]=W.matrix,P.castShadow){let tt=e.get(P);tt.shadowIntensity=W.intensity,tt.shadowBias=W.bias,tt.shadowNormalBias=W.normalBias,tt.shadowRadius=W.radius,tt.shadowMapSize=W.mapSize,n.spotShadow[T]=tt,n.spotShadowMap[T]=k,d++}T++}else if(P.isRectAreaLight){let Q=t.get(P);Q.color.copy(N).multiplyScalar(X),Q.halfWidth.set(P.width*.5,0,0),Q.halfHeight.set(0,P.height*.5,0),n.rectArea[C]=Q,C++}else if(P.isPointLight){let Q=t.get(P);if(Q.color.copy(P.color).multiplyScalar(P.intensity),Q.distance=P.distance,Q.decay=P.decay,P.castShadow){let W=P.shadow,tt=e.get(P);tt.shadowIntensity=W.intensity,tt.shadowBias=W.bias,tt.shadowNormalBias=W.normalBias,tt.shadowRadius=W.radius,tt.shadowMapSize=W.mapSize,tt.shadowCameraNear=W.camera.near,tt.shadowCameraFar=W.camera.far,n.pointShadow[p]=tt,n.pointShadowMap[p]=k,n.pointShadowMatrix[p]=P.shadow.matrix,b++}n.point[p]=Q,p++}else if(P.isHemisphereLight){let Q=t.get(P);Q.skyColor.copy(P.color).multiplyScalar(X),Q.groundColor.copy(P.groundColor).multiplyScalar(X),n.hemi[A]=Q,A++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=m,n.ambient[2]=u;let R=n.hash;(R.sunLength!==g||R.directionalLength!==f||R.pointLength!==p||R.spotLength!==T||R.rectAreaLength!==C||R.hemiLength!==A||R.numSunShadows!==_||R.numDirectionalShadows!==E||R.numPointShadows!==b||R.numSpotShadows!==d||R.numSpotMaps!==y)&&(n.sun.length=g,n.directional.length=f,n.spot.length=T,n.rectArea.length=C,n.point.length=p,n.hemi.length=A,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+y-D,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=D,R.sunLength=g,R.directionalLength=f,R.pointLength=p,R.spotLength=T,R.rectAreaLength=C,R.hemiLength=A,R.numSunShadows=_,R.numDirectionalShadows=E,R.numPointShadows=b,R.numSpotShadows=d,R.numSpotMaps=y,n.version=ym++)}function l(c,h){let m=0,u=0,g=0,_=0,S=0,f=0,p=h.matrixWorldInverse;for(let T=0,C=c.length;T<C;T++){let A=c[T];if(A.isSunLight){let E=n.sun[m];E.direction.setFromMatrixPosition(A.matrixWorld),E.direction.transformDirection(p),m++}else if(A.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),u++}else if(A.isSpotLight){let E=n.spot[_];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),_++}else if(A.isRectAreaLight){let E=n.rectArea[S];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(p),a.identity(),r.copy(A.matrixWorld),r.premultiply(p),a.extractRotation(r),E.halfWidth.set(A.width*.5,0,0),E.halfHeight.set(0,A.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),S++}else if(A.isPointLight){let E=n.point[g];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(p),g++}else if(A.isHemisphereLight){let E=n.hemi[f];E.direction.setFromMatrixPosition(A.matrixWorld),E.direction.transformDirection(p),f++}}}return{setup:o,setupView:l,state:n}}function Zc(i){let t=new Sm(i),e=[],n=[],s=[];function r(m){h.camera=m,e.length=0,n.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):e.push(m)}function o(m){n.push(m)}function l(){t.setup(e),s.sort((m,u)=>m.priority-u.priority||m.id-u.id)}function c(m){t.setupView(e,m)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function bm(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Zc(i),t.set(s,[o])):r>=a.length?(o=new Zc(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Tm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Am=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,wm=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],Em=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Jc=new Se,Vs=new G,sl=new G;function Rm(i,t,e){let n=new ri,s=new qt,r=new qt,a=new xe,o=new Or,l=new Br,c={},h=e.maxTextureSize,m={[ci]:Be,[Be]:ci,[je]:je},u=new Un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qt},radius:{value:4}},vertexShader:Tm,fragmentShader:Am}),g=u.clone();g.defines.HORIZONTAL_PASS=1;let _=new dn;_.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new we(_,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ti;let p=this.type;this.render=function(b,d,y){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||b.length===0)return;this.type===Wl&&(kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ti);let D=i.getRenderTarget(),R=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Ai),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let P=p!==this.type;P&&d.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(X=>X.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,X=b.length;N<X;N++){let q=b[N],k=q.shadow;if(k===void 0){kt("WebGLShadowMap:",q,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let Q=k.getFrameExtents();s.multiply(Q),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,k.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=W,k.map===null||P===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===is){if(q.isPointLight){kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new rn(s.x,s.y,{format:ui,type:bn,minFilter:Ye,magFilter:Ye,generateMipmaps:!1}),k.map.texture.name=q.name+".shadowMap",k.map.depthTexture=new Jn(s.x,s.y,fn),k.map.depthTexture.name=q.name+".shadowMapDepth",k.map.depthTexture.format=Ln,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Te,k.map.depthTexture.magFilter=Te}else q.isPointLight?(k.map=new Hs(s.x),k.map.depthTexture=new bs(s.x,Sn)):(k.map=new rn(s.x,s.y),k.map.depthTexture=new Jn(s.x,s.y,Sn)),k.map.depthTexture.name=q.name+".shadowMap",k.map.depthTexture.format=Ln,this.type===Ti?(k.map.depthTexture.compareFunction=W?Zo:Yo,k.map.depthTexture.minFilter=Ye,k.map.depthTexture.magFilter=Ye):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Te,k.map.depthTexture.magFilter=Te);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let tt=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();q.isPointLight!==!0&&k.updateMatrices(q,y);let _t=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:y.layers;for(let bt=0;bt<tt;bt++){let Yt=k.getCamera(bt);if(q.isPointLight){let J=k.camera,xt=k.matrix,Mt=q.distance||J.far;Mt!==J.far&&(J.far=Mt,J.updateProjectionMatrix()),Vs.setFromMatrixPosition(q.matrixWorld),J.position.copy(Vs),sl.copy(J.position),sl.add(wm[bt]),J.up.copy(Em[bt]),J.lookAt(sl),J.updateMatrixWorld(),xt.makeTranslation(-Vs.x,-Vs.y,-Vs.z),Jc.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Jc,J.coordinateSystem,J.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,bt),i.clear();else{bt===0&&(i.setRenderTarget(k.map),i.clear());let J=k.getViewport(bt);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),B.viewport(a)}n=k.getFrustum(bt),A(d,y,Yt,q,_t,this.type)}k.isPointLightShadow!==!0&&this.type===is&&T(k,y),k.needsUpdate=!1}p=this.type,f.needsUpdate=!1,i.setRenderTarget(D,R,U)};function T(b,d){let y=t.update(S);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,g.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),b.mapPass===null?b.mapPass=new rn(s.x,s.y,{format:ui,type:bn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(d,null,y,u,S,null),g.uniforms.shadow_pass.value=b.mapPass.texture,g.uniforms.resolution.value.set(b.map.width,b.map.height),g.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(d,null,y,g,S,null)}function C(b,d,y,D){let R=null,U=y.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(U!==void 0)R=U;else if(R=y.isPointLight===!0?l:o,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let B=R.uuid,P=d.uuid,N=c[B];N===void 0&&(N={},c[B]=N);let X=N[P];X===void 0&&(X=R.clone(),N[P]=X,d.addEventListener("dispose",E)),R=X}if(R.visible=d.visible,R.wireframe=d.wireframe,D===is?R.side=d.shadowSide!==null?d.shadowSide:d.side:R.side=d.shadowSide!==null?d.shadowSide:m[d.side],R.alphaMap=d.alphaMap,R.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,R.map=d.map,R.clipShadows=d.clipShadows,R.clippingPlanes=d.clippingPlanes,R.clipIntersection=d.clipIntersection,R.displacementMap=d.displacementMap,R.displacementScale=d.displacementScale,R.displacementBias=d.displacementBias,R.wireframeLinewidth=d.wireframeLinewidth,R.linewidth=d.linewidth,y.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let B=i.properties.get(R);B.light=y}return R}function A(b,d,y,D,R,U){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&U===is)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,b.matrixWorld);let N=t.update(b),X=b.material;if(Array.isArray(X)){let q=N.groups;for(let k=0,Q=q.length;k<Q;k++){let W=q[k],tt=X[W.materialIndex];if(tt&&tt.visible){let _t=C(b,tt,D,U);b.onBeforeShadow(i,b,d,y,N,_t,W),i.renderBufferDirect(y,null,N,_t,b,W),b.onAfterShadow(i,b,d,y,N,_t,W)}}}else if(X.visible){let q=C(b,X,D,U);b.onBeforeShadow(i,b,d,y,N,q,null),i.renderBufferDirect(y,null,N,q,b,null),b.onAfterShadow(i,b,d,y,N,q,null)}}let P=b.children;for(let N=0,X=P.length;N<X;N++)A(P[N],d,y,D,R,U)}function E(b){b.target.removeEventListener("dispose",E);for(let y in c){let D=c[y],R=b.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}function Cm(i,t){function e(){let w=!1,Z=new xe,nt=null,z=new xe(0,0,0,0);return{setMask:function(ht){nt!==ht&&!w&&(i.colorMask(ht,ht,ht,ht),nt=ht)},setLocked:function(ht){w=ht},setClear:function(ht,pt,Dt,it,Bt){Bt===!0&&(ht*=it,pt*=it,Dt*=it),Z.set(ht,pt,Dt,it),z.equals(Z)===!1&&(i.clearColor(ht,pt,Dt,it),z.copy(Z))},reset:function(){w=!1,nt=null,z.set(-1,0,0,0)}}}function n(){let w=!1,Z=!1,nt=null,z=null,ht=null;return{setReversed:function(pt){if(Z!==pt){let Dt=t.get("EXT_clip_control");pt?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),Z=pt;let it=ht;ht=null,this.setClear(it)}},getReversed:function(){return Z},setTest:function(pt){pt?ut(i.DEPTH_TEST):Ot(i.DEPTH_TEST)},setMask:function(pt){nt!==pt&&!w&&(i.depthMask(pt),nt=pt)},setFunc:function(pt){if(Z&&(pt=Tc[pt]),z!==pt){switch(pt){case yr:i.depthFunc(i.NEVER);break;case Mr:i.depthFunc(i.ALWAYS);break;case Sr:i.depthFunc(i.LESS);break;case Xi:i.depthFunc(i.LEQUAL);break;case br:i.depthFunc(i.EQUAL);break;case Tr:i.depthFunc(i.GEQUAL);break;case Ar:i.depthFunc(i.GREATER);break;case wr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}z=pt}},setLocked:function(pt){w=pt},setClear:function(pt){ht!==pt&&(ht=pt,Z&&(pt=1-pt),i.clearDepth(pt))},reset:function(){w=!1,nt=null,z=null,ht=null,Z=!1}}}function s(){let w=!1,Z=null,nt=null,z=null,ht=null,pt=null,Dt=null,it=null,Bt=null;return{setTest:function(At){w||(At?ut(i.STENCIL_TEST):Ot(i.STENCIL_TEST))},setMask:function(At){Z!==At&&!w&&(i.stencilMask(At),Z=At)},setFunc:function(At,gt,Ht){(nt!==At||z!==gt||ht!==Ht)&&(i.stencilFunc(At,gt,Ht),nt=At,z=gt,ht=Ht)},setOp:function(At,gt,Ht){(pt!==At||Dt!==gt||it!==Ht)&&(i.stencilOp(At,gt,Ht),pt=At,Dt=gt,it=Ht)},setLocked:function(At){w=At},setClear:function(At){Bt!==At&&(i.clearStencil(At),Bt=At)},reset:function(){w=!1,Z=null,nt=null,z=null,ht=null,pt=null,Dt=null,it=null,Bt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},m={},u={},g=new WeakMap,_=[],S=null,f=!1,p=null,T=null,C=null,A=null,E=null,b=null,d=null,y=new Wt(0,0,0),D=0,R=!1,U=null,B=null,P=null,N=null,X=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,Q=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(W)[1]),k=Q>=1):W.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),k=Q>=2);let tt=null,_t={},bt=i.getParameter(i.SCISSOR_BOX),Yt=i.getParameter(i.VIEWPORT),J=new xe().fromArray(bt),xt=new xe().fromArray(Yt);function Mt(w,Z,nt,z){let ht=new Uint8Array(4),pt=i.createTexture();i.bindTexture(w,pt),i.texParameteri(w,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(w,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Dt=0;Dt<nt;Dt++)w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,z,0,i.RGBA,i.UNSIGNED_BYTE,ht):i.texImage2D(Z+Dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ht);return pt}let It={};It[i.TEXTURE_2D]=Mt(i.TEXTURE_2D,i.TEXTURE_2D,1),It[i.TEXTURE_CUBE_MAP]=Mt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[i.TEXTURE_2D_ARRAY]=Mt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),It[i.TEXTURE_3D]=Mt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ut(i.DEPTH_TEST),a.setFunc(Xi),he(!1),Ce(Ao),ut(i.CULL_FACE),se(Ai);function ut(w){h[w]!==!0&&(i.enable(w),h[w]=!0)}function Ot(w){h[w]!==!1&&(i.disable(w),h[w]=!1)}function ue(w,Z){return w===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Z&&u[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),u[i.DRAW_FRAMEBUFFER]=Z,u[i.READ_FRAMEBUFFER]=Z,!0):u[w]===Z?!1:(i.bindFramebuffer(w,Z),u[w]=Z,!0)}function Lt(w){return w===i.FRAMEBUFFER&&(w=i.DRAW_FRAMEBUFFER),u[w]||null}function ne(w,Z){let nt=_,z=!1;if(w){nt=g.get(Z),nt===void 0&&(nt=[],g.set(Z,nt));let ht=w.textures;if(nt.length!==ht.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let pt=0,Dt=ht.length;pt<Dt;pt++)nt[pt]=i.COLOR_ATTACHMENT0+pt;nt.length=ht.length,z=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,z=!0);z&&i.drawBuffers(nt)}function de(w){return S!==w?(i.useProgram(w),S=w,!0):!1}let $t={[wi]:i.FUNC_ADD,[ql]:i.FUNC_SUBTRACT,[Yl]:i.FUNC_REVERSE_SUBTRACT};$t[Zl]=i.MIN,$t[Jl]=i.MAX;let Ee={[$l]:i.ZERO,[Kl]:i.ONE,[jl]:i.SRC_COLOR,[Co]:i.SRC_ALPHA,[sc]:i.SRC_ALPHA_SATURATE,[nc]:i.DST_COLOR,[tc]:i.DST_ALPHA,[Ql]:i.ONE_MINUS_SRC_COLOR,[Io]:i.ONE_MINUS_SRC_ALPHA,[ic]:i.ONE_MINUS_DST_COLOR,[ec]:i.ONE_MINUS_DST_ALPHA,[rc]:i.CONSTANT_COLOR,[ac]:i.ONE_MINUS_CONSTANT_COLOR,[oc]:i.CONSTANT_ALPHA,[lc]:i.ONE_MINUS_CONSTANT_ALPHA};function se(w,Z,nt,z,ht,pt,Dt,it,Bt,At){if(w===Ai){f===!0&&(Ot(i.BLEND),f=!1);return}if(f===!1&&(ut(i.BLEND),f=!0),w!==Xl){if(w!==p||At!==R){if((T!==wi||E!==wi)&&(i.blendEquation(i.FUNC_ADD),T=wi,E=wi),At)switch(w){case ss:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wo:i.blendFunc(i.ONE,i.ONE);break;case Eo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ro:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ft("WebGLState: Invalid blending: ",w);break}else switch(w){case ss:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Eo:Ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ro:Ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ft("WebGLState: Invalid blending: ",w);break}C=null,A=null,b=null,d=null,y.set(0,0,0),D=0,p=w,R=At}return}ht=ht||Z,pt=pt||nt,Dt=Dt||z,(Z!==T||ht!==E)&&(i.blendEquationSeparate($t[Z],$t[ht]),T=Z,E=ht),(nt!==C||z!==A||pt!==b||Dt!==d)&&(i.blendFuncSeparate(Ee[nt],Ee[z],Ee[pt],Ee[Dt]),C=nt,A=z,b=pt,d=Dt),(it.equals(y)===!1||Bt!==D)&&(i.blendColor(it.r,it.g,it.b,Bt),y.copy(it),D=Bt),p=w,R=!1}function Re(w,Z){w.side===je?Ot(i.CULL_FACE):ut(i.CULL_FACE);let nt=w.side===Be;Z&&(nt=!nt),he(nt),w.blending===ss&&w.transparent===!1?se(Ai):se(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),a.setFunc(w.depthFunc),a.setTest(w.depthTest),a.setMask(w.depthWrite),r.setMask(w.colorWrite);let z=w.stencilWrite;o.setTest(z),z&&(o.setMask(w.stencilWriteMask),o.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),o.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),Me(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?ut(i.SAMPLE_ALPHA_TO_COVERAGE):Ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function he(w){U!==w&&(w?i.frontFace(i.CW):i.frontFace(i.CCW),U=w)}function Ce(w){w!==Gl?(ut(i.CULL_FACE),w!==B&&(w===Ao?i.cullFace(i.BACK):w===Hl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ot(i.CULL_FACE),B=w}function ce(w){w!==P&&(k&&i.lineWidth(w),P=w)}function Me(w,Z,nt){w?(ut(i.POLYGON_OFFSET_FILL),(N!==Z||X!==nt)&&(N=Z,X=nt,a.getReversed()&&(Z=-Z,nt=-nt),i.polygonOffset(Z,nt))):Ot(i.POLYGON_OFFSET_FILL)}function tn(w){w?ut(i.SCISSOR_TEST):Ot(i.SCISSOR_TEST)}function Ie(w){w===void 0&&(w=i.TEXTURE0+q-1),tt!==w&&(i.activeTexture(w),tt=w)}function L(w,Z,nt){nt===void 0&&(tt===null?nt=i.TEXTURE0+q-1:nt=tt);let z=_t[nt];z===void 0&&(z={type:void 0,texture:void 0},_t[nt]=z),(z.type!==w||z.texture!==Z)&&(tt!==nt&&(i.activeTexture(nt),tt=nt),i.bindTexture(w,Z||It[w]),z.type=w,z.texture=Z)}function Fe(){let w=_t[tt];w!==void 0&&w.type!==void 0&&(i.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)}function oe(){try{i.compressedTexImage2D(...arguments)}catch(w){Ft("WebGLState:",w)}}function fe(){try{i.compressedTexImage3D(...arguments)}catch(w){Ft("WebGLState:",w)}}function rt(){try{i.texSubImage2D(...arguments)}catch(w){Ft("WebGLState:",w)}}function pe(){try{i.texSubImage3D(...arguments)}catch(w){Ft("WebGLState:",w)}}function Pt(){try{i.compressedTexSubImage2D(...arguments)}catch(w){Ft("WebGLState:",w)}}function Ut(){try{i.compressedTexSubImage3D(...arguments)}catch(w){Ft("WebGLState:",w)}}function M(){try{i.texStorage2D(...arguments)}catch(w){Ft("WebGLState:",w)}}function x(){try{i.texStorage3D(...arguments)}catch(w){Ft("WebGLState:",w)}}function F(){try{i.texImage2D(...arguments)}catch(w){Ft("WebGLState:",w)}}function et(){try{i.texImage3D(...arguments)}catch(w){Ft("WebGLState:",w)}}function j(w){return m[w]!==void 0?m[w]:i.getParameter(w)}function st(w,Z){m[w]!==Z&&(i.pixelStorei(w,Z),m[w]=Z)}function ct(w){J.equals(w)===!1&&(i.scissor(w.x,w.y,w.z,w.w),J.copy(w))}function $(w){xt.equals(w)===!1&&(i.viewport(w.x,w.y,w.z,w.w),xt.copy(w))}function K(w,Z){let nt=c.get(Z);nt===void 0&&(nt=new WeakMap,c.set(Z,nt));let z=nt.get(w);z===void 0&&(z=i.getUniformBlockIndex(Z,w.name),i.uniformBlockBinding(Z,z,z),nt.set(w,z))}function at(w,Z,nt){let ht=c.get(Z).get(w);l[ht]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,ht,nt),l[ht]=nt)}function Tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},m={},tt=null,_t={},u={},l={},g=new WeakMap,_=[],S=null,f=!1,p=null,T=null,C=null,A=null,E=null,b=null,d=null,y=new Wt(0,0,0),D=0,R=!1,U=null,B=null,P=null,N=null,X=null,J.set(0,0,i.canvas.width,i.canvas.height),xt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ut,disable:Ot,bindFramebuffer:ue,getBoundFramebuffer:Lt,drawBuffers:ne,useProgram:de,setBlending:se,setMaterial:Re,setFlipSided:he,setCullFace:Ce,setLineWidth:ce,setPolygonOffset:Me,setScissorTest:tn,activeTexture:Ie,bindTexture:L,unbindTexture:Fe,compressedTexImage2D:oe,compressedTexImage3D:fe,texImage2D:F,texImage3D:et,pixelStorei:st,getParameter:j,updateUBOMapping:K,uniformBlockBinding:at,texStorage2D:M,texStorage3D:x,texSubImage2D:rt,texSubImage3D:pe,compressedTexSubImage2D:Pt,compressedTexSubImage3D:Ut,scissor:ct,viewport:$,reset:Tt}}function Im(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new qt,h=new WeakMap,m=new Set,u,g=new WeakMap,_=new Set,S=new FinalizationRegistry(M=>_.delete(M)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(M,x){return f?new OffscreenCanvas(M,x):Zi("canvas")}function T(M,x,F){let et=1,j=Ut(M);if((j.width>F||j.height>F)&&(et=F/Math.max(j.width,j.height)),et<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){let st=Math.floor(et*j.width),ct=Math.floor(et*j.height);u===void 0&&(u=p(st,ct));let $=x?p(st,ct):u;return $.width=st,$.height=ct,$.getContext("2d").drawImage(M,0,0,st,ct),kt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+st+"x"+ct+")."),$}else return"data"in M&&kt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),M;return M}function C(M){return M.type===fn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:M.generateMipmaps}function A(M){i.generateMipmap(M)}function E(M){return M.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?i.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(M,x,F,et,j,st=!1){if(M!==null){if(i[M]!==void 0)return i[M];kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let ct;et&&(ct=t.get("EXT_texture_norm16"),ct||kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=x;if(x===i.RED&&(F===i.FLOAT&&($=i.R32F),F===i.HALF_FLOAT&&($=i.R16F),F===i.UNSIGNED_BYTE&&($=i.R8),F===i.UNSIGNED_SHORT&&ct&&($=ct.R16_EXT),F===i.SHORT&&ct&&($=ct.R16_SNORM_EXT)),x===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&($=i.R8UI),F===i.UNSIGNED_SHORT&&($=i.R16UI),F===i.UNSIGNED_INT&&($=i.R32UI),F===i.BYTE&&($=i.R8I),F===i.SHORT&&($=i.R16I),F===i.INT&&($=i.R32I)),x===i.RG&&(F===i.FLOAT&&($=i.RG32F),F===i.HALF_FLOAT&&($=i.RG16F),F===i.UNSIGNED_BYTE&&($=i.RG8),F===i.UNSIGNED_SHORT&&ct&&($=ct.RG16_EXT),F===i.SHORT&&ct&&($=ct.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&($=i.RG8UI),F===i.UNSIGNED_SHORT&&($=i.RG16UI),F===i.UNSIGNED_INT&&($=i.RG32UI),F===i.BYTE&&($=i.RG8I),F===i.SHORT&&($=i.RG16I),F===i.INT&&($=i.RG32I)),x===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&($=i.RGB8UI),F===i.UNSIGNED_SHORT&&($=i.RGB16UI),F===i.UNSIGNED_INT&&($=i.RGB32UI),F===i.BYTE&&($=i.RGB8I),F===i.SHORT&&($=i.RGB16I),F===i.INT&&($=i.RGB32I)),x===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&($=i.RGBA8UI),F===i.UNSIGNED_SHORT&&($=i.RGBA16UI),F===i.UNSIGNED_INT&&($=i.RGBA32UI),F===i.BYTE&&($=i.RGBA8I),F===i.SHORT&&($=i.RGBA16I),F===i.INT&&($=i.RGBA32I)),x===i.RGB&&(F===i.UNSIGNED_SHORT&&ct&&($=ct.RGB16_EXT),F===i.SHORT&&ct&&($=ct.RGB16_SNORM_EXT),F===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),x===i.RGBA){let K=st?gs:te.getTransfer(j);F===i.FLOAT&&($=i.RGBA32F),F===i.HALF_FLOAT&&($=i.RGBA16F),F===i.UNSIGNED_BYTE&&($=K===le?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT&&ct&&($=ct.RGBA16_EXT),F===i.SHORT&&ct&&($=ct.RGBA16_SNORM_EXT),F===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function d(M,x){let F;return M?x===null||x===Sn||x===Ri?F=i.DEPTH24_STENCIL8:x===fn?F=i.DEPTH32F_STENCIL8:x===rs&&(F=i.DEPTH24_STENCIL8,kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Sn||x===Ri?F=i.DEPTH_COMPONENT24:x===fn?F=i.DEPTH_COMPONENT32F:x===rs&&(F=i.DEPTH_COMPONENT16),F}function y(M,x){return C(M)===!0||M.isFramebufferTexture&&M.minFilter!==Te&&M.minFilter!==Ye?Math.log2(Math.max(x.width,x.height))+1:M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?x.mipmaps.length:1}function D(M){let x=new WeakRef(M);n.get(M).__ref=x,_.add(x),S.register(M,x,x)}function R(M){let x=n.get(M).__ref;x!==void 0&&(_.delete(x),S.unregister(x))}function U(M){P(M.target)}function B(M){N(M.target)}function P(M){M.removeEventListener("dispose",U),R(M),q(M),M.isVideoTexture&&h.delete(M),M.isHTMLTexture&&m.delete(M)}function N(M){M.removeEventListener("dispose",B),R(M),Q(M)}function X(){for(let M of _){let x=M.deref();x!==void 0&&(x.isRenderTarget===!0?N(x):P(x))}_.clear(),m.clear()}function q(M){let x=n.get(M);if(x.__webglInit===void 0)return;let F=M.source,et=g.get(F);if(et){let j=et[x.__cacheKey];j.usedTimes--,j.usedTimes===0&&k(M),Object.keys(et).length===0&&g.delete(F)}n.remove(M)}function k(M){let x=n.get(M);i.deleteTexture(x.__webglTexture);let F=M.source,et=g.get(F);delete et[x.__cacheKey],a.memory.textures--}function Q(M){let x=n.get(M);x.__depthDisposeCallback&&x.__depthDisposeCallback();let F=M.depthTexture;if(F&&F.renderTarget===M&&P(F),M.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(x.__webglFramebuffer[j]))for(let st=0;st<x.__webglFramebuffer[j].length;st++)i.deleteFramebuffer(x.__webglFramebuffer[j][st]);else i.deleteFramebuffer(x.__webglFramebuffer[j]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[j])}else{if(Array.isArray(x.__webglFramebuffer))for(let j=0;j<x.__webglFramebuffer.length;j++)i.deleteFramebuffer(x.__webglFramebuffer[j]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let j=0;j<x.__webglColorRenderbuffer.length;j++)x.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[j]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let et=M.textures;for(let j=0,st=et.length;j<st;j++){let ct=n.get(et[j]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),a.memory.textures--),n.remove(et[j])}n.remove(M)}let W=0;function tt(){W=0}function _t(){return W}function bt(M){W=M}function Yt(){let M=W;return M>=s.maxTextures&&kt("WebGLTextures: Trying to use "+(M+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,M}function J(M){let x=[];return x.push(M.wrapS),x.push(M.wrapT),x.push(M.wrapR||0),x.push(M.magFilter),x.push(M.minFilter),x.push(M.anisotropy),x.push(M.internalFormat),x.push(M.format),x.push(M.type),x.push(M.generateMipmaps),x.push(M.mipmapsAutoUpdate),x.push(M.premultiplyAlpha),x.push(M.flipY),x.push(M.unpackAlignment),x.push(M.colorSpace),x.join()}function xt(M,x){let F=n.get(M);if(M.isVideoTexture&&pe(M),M.isRenderTargetTexture===!1&&M.isExternalTexture!==!0&&M.version>0&&F.__version!==M.version){let et=M.image;if(et===null)kt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)kt("WebGLRenderer: Texture marked for update but image is incomplete");else{se(F,M,x);return}}else M.isExternalTexture&&(F.__webglTexture=M.sourceTexture?M.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+x)}function Mt(M,x){let F=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&F.__version!==M.version){se(F,M,x);return}else M.isExternalTexture&&(F.__webglTexture=M.sourceTexture?M.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+x)}function It(M,x){let F=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&F.__version!==M.version){se(F,M,x);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+x)}function ut(M,x){let F=n.get(M);if(M.version>0&&F.__version!==M.version){Re(F,M,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+x)}let Ot={[qi]:i.REPEAT,[In]:i.CLAMP_TO_EDGE,[Er]:i.MIRRORED_REPEAT},ue={[Te]:i.NEAREST,[jr]:i.NEAREST_MIPMAP_NEAREST,[zo]:i.NEAREST_MIPMAP_LINEAR,[Ye]:i.LINEAR,[uc]:i.LINEAR_MIPMAP_NEAREST,[Ei]:i.LINEAR_MIPMAP_LINEAR},Lt={[mc]:i.NEVER,[Jo]:i.ALWAYS,[gc]:i.LESS,[Yo]:i.LEQUAL,[_c]:i.EQUAL,[Zo]:i.GEQUAL,[xc]:i.GREATER,[vc]:i.NOTEQUAL};function ne(M,x){let F=x.magFilter,et=x.minFilter;if(x.type===fn&&x.format!==Ln&&x.format!==On&&t.has("OES_texture_float_linear")===!1&&((F!==Te||et!==Te&&et!==jr)&&Pn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),F=Te,et=et!==Te&&et!==Ye&&x.mipmaps.length>0?jr:Te),i.texParameteri(M,i.TEXTURE_WRAP_S,Ot[x.wrapS]),i.texParameteri(M,i.TEXTURE_WRAP_T,Ot[x.wrapT]),(M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY)&&i.texParameteri(M,i.TEXTURE_WRAP_R,Ot[x.wrapR]),i.texParameteri(M,i.TEXTURE_MAG_FILTER,ue[F]),i.texParameteri(M,i.TEXTURE_MIN_FILTER,ue[et]),x.compareFunction&&(i.texParameteri(M,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(M,i.TEXTURE_COMPARE_FUNC,Lt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Te||x.minFilter!==zo&&x.minFilter!==Ei||x.type===fn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(M,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function de(M,x){let F=!1;M.__webglInit===void 0&&(M.__webglInit=!0,x.addEventListener("dispose",U),D(x));let et=x.source,j=g.get(et);j===void 0&&(j={},g.set(et,j));let st=J(x);if(st!==M.__cacheKey){j[st]===void 0&&(j[st]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),j[st].usedTimes++;let ct=j[M.__cacheKey];ct!==void 0&&(j[M.__cacheKey].usedTimes--,ct.usedTimes===0&&k(x)),M.__cacheKey=st,M.__webglTexture=j[st].texture}return F}function $t(M,x,F){return Math.floor(Math.floor(M/F)/x)}function Ee(M,x,F,et){let st=M.updateRanges;if(st.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,F,et,x.data);else{st.sort((Tt,w)=>Tt.start-w.start);let ct=0;for(let Tt=1;Tt<st.length;Tt++){let w=st[ct],Z=st[Tt],nt=w.start+w.count,z=$t(Z.start,x.width,4),ht=$t(w.start,x.width,4);Z.start<=nt+1&&z===ht&&$t(Z.start+Z.count-1,x.width,4)===z?w.count=Math.max(w.count,Z.start+Z.count-w.start):(++ct,st[ct]=Z)}st.length=ct+1;let $=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),at=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let Tt=0,w=st.length;Tt<w;Tt++){let Z=st[Tt],nt=Math.floor(Z.start/4),z=Math.ceil(Z.count/4),ht=nt%x.width,pt=Math.floor(nt/x.width),Dt=z,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(i.UNPACK_SKIP_ROWS,pt),e.texSubImage2D(i.TEXTURE_2D,0,ht,pt,Dt,it,F,et,x.data)}M.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,$),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,at)}}function se(M,x,F){let et=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(et=i.TEXTURE_3D);let j=de(M,x),st=x.source;e.bindTexture(et,M.__webglTexture,i.TEXTURE0+F);let ct=n.get(st);if(st.version!==ct.__version||j===!0){if(e.activeTexture(i.TEXTURE0+F),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let it=te.getPrimaries(te.workingColorSpace),Bt=x.colorSpace===jn?null:te.getPrimaries(x.colorSpace),At=x.colorSpace===jn||it===Bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let K=T(x.image,!1,s.maxTextureSize);K=Pt(x,K);let at=r.convert(x.format,x.colorSpace),Tt=r.convert(x.type),w=b(x.internalFormat,at,Tt,x.normalized,x.colorSpace,x.isVideoTexture);ne(et,x);let Z,nt=x.mipmaps,z=x.isVideoTexture!==!0,ht=ct.__version===void 0||j===!0,pt=st.dataReady,Dt=y(x,K);if(x.isDepthTexture)w=d(x.format===On,x.type),ht&&(z?e.texStorage2D(i.TEXTURE_2D,1,w,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,w,K.width,K.height,0,at,Tt,null));else if(x.isDataTexture)if(nt.length>0){z&&ht&&e.texStorage2D(i.TEXTURE_2D,Dt,w,nt[0].width,nt[0].height);for(let it=0,Bt=nt.length;it<Bt;it++)Z=nt[it],z?pt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Z.width,Z.height,at,Tt,Z.data):e.texImage2D(i.TEXTURE_2D,it,w,Z.width,Z.height,0,at,Tt,Z.data);x.generateMipmaps=!1}else z?(ht&&e.texStorage2D(i.TEXTURE_2D,Dt,w,K.width,K.height),pt&&Ee(x,K,at,Tt)):e.texImage2D(i.TEXTURE_2D,0,w,K.width,K.height,0,at,Tt,K.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){z&&ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,w,nt[0].width,nt[0].height,K.depth);for(let it=0,Bt=nt.length;it<Bt;it++)if(Z=nt[it],x.format!==Tn)if(at!==null)if(z){if(pt)if(x.layerUpdates.size>0){let At=nl(Z.width,Z.height,x.format,x.type);for(let gt of x.layerUpdates){let Ht=Z.data.subarray(gt*At/Z.data.BYTES_PER_ELEMENT,(gt+1)*At/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,gt,Z.width,Z.height,1,at,Ht)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Z.width,Z.height,K.depth,at,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,w,Z.width,Z.height,K.depth,0,Z.data,0,0);else kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Z.width,Z.height,K.depth,at,Tt,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,w,Z.width,Z.height,K.depth,0,at,Tt,Z.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{z&&ht&&e.texStorage2D(i.TEXTURE_2D,Dt,w,nt[0].width,nt[0].height);for(let it=0,Bt=nt.length;it<Bt;it++)Z=nt[it],x.format!==Tn?at!==null?z?pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,Z.width,Z.height,at,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,it,w,Z.width,Z.height,0,Z.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?pt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Z.width,Z.height,at,Tt,Z.data):e.texImage2D(i.TEXTURE_2D,it,w,Z.width,Z.height,0,at,Tt,Z.data)}else if(x.isDataArrayTexture)if(z){if(ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,w,K.width,K.height,K.depth),pt)if(x.layerUpdates.size>0){let it=nl(K.width,K.height,x.format,x.type);for(let Bt of x.layerUpdates){let At=K.data.subarray(Bt*it/K.data.BYTES_PER_ELEMENT,(Bt+1)*it/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Bt,K.width,K.height,1,at,Tt,At)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,at,Tt,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,w,K.width,K.height,K.depth,0,at,Tt,K.data);else if(x.isData3DTexture)z?(ht&&e.texStorage3D(i.TEXTURE_3D,Dt,w,K.width,K.height,K.depth),pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,at,Tt,K.data)):e.texImage3D(i.TEXTURE_3D,0,w,K.width,K.height,K.depth,0,at,Tt,K.data);else if(x.isFramebufferTexture){if(ht)if(z)e.texStorage2D(i.TEXTURE_2D,Dt,w,K.width,K.height);else{let it=K.width,Bt=K.height;for(let At=0;At<Dt;At++)e.texImage2D(i.TEXTURE_2D,At,w,it,Bt,0,at,Tt,null),it>>=1,Bt>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let it=i.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==it){it.appendChild(K),m.add(x),it.onpaint=Ht=>{let be=Ht.changedElements;for(let $e of m)be.includes($e.image)&&($e.needsUpdate=!0)},it.requestPaint();return}let Bt;try{Bt=it.getElementImageDefaultSize(K)}catch(Ht){if(Ht.name!=="InvalidStateError")throw Ht;it.requestPaint();return}let At=Math.ceil(Bt.width),gt=Math.ceil(Bt.height);if(At===0||gt===0)return;(ht||M.__width!==At||M.__height!==gt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,At,gt,0,i.RGBA,i.UNSIGNED_BYTE,null),M.__width=At,M.__height=gt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:At,height:gt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(nt.length>0){if(z&&ht){let it=Ut(nt[0]);e.texStorage2D(i.TEXTURE_2D,Dt,w,it.width,it.height)}for(let it=0,Bt=nt.length;it<Bt;it++)Z=nt[it],z?pt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,at,Tt,Z):e.texImage2D(i.TEXTURE_2D,it,w,at,Tt,Z);x.generateMipmaps=!1}else if(z){if(ht){let it=Ut(K);e.texStorage2D(i.TEXTURE_2D,Dt,w,it.width,it.height)}pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at,Tt,K)}else e.texImage2D(i.TEXTURE_2D,0,w,at,Tt,K);C(x)&&x.mipmapsAutoUpdate===!0&&A(et),ct.__version=st.version,x.onUpdate&&x.onUpdate(x)}M.__version=x.version}function Re(M,x,F){if(x.image.length!==6)return;let et=de(M,x),j=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,M.__webglTexture,i.TEXTURE0+F);let st=n.get(j);if(j.version!==st.__version||et===!0){e.activeTexture(i.TEXTURE0+F);let ct=te.getPrimaries(te.workingColorSpace),$=x.colorSpace===jn?null:te.getPrimaries(x.colorSpace),K=x.colorSpace===jn||ct===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let at=x.isCompressedTexture||x.image[0].isCompressedTexture,Tt=x.image[0]&&x.image[0].isDataTexture,w=[];for(let gt=0;gt<6;gt++)!at&&!Tt?w[gt]=T(x.image[gt],!0,s.maxCubemapSize):w[gt]=Tt?x.image[gt].image:x.image[gt],w[gt]=Pt(x,w[gt]);let Z=w[0],nt=r.convert(x.format,x.colorSpace),z=r.convert(x.type),ht=b(x.internalFormat,nt,z,x.normalized,x.colorSpace),pt=x.isVideoTexture!==!0,Dt=st.__version===void 0||et===!0,it=j.dataReady,Bt=y(x,Z);ne(i.TEXTURE_CUBE_MAP,x);let At;if(x.isDepthTexture){if(ht=d(x.format===On,x.type),Dt)if(pt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ht,Z.width,Z.height);else for(let gt=0;gt<6;gt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ht,Z.width,Z.height,0,nt,z,null)}else if(at){pt&&Dt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Bt,ht,Z.width,Z.height);for(let gt=0;gt<6;gt++){At=w[gt].mipmaps;for(let Ht=0;Ht<At.length;Ht++){let be=At[Ht];x.format!==Tn?nt!==null?pt?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ht,0,0,be.width,be.height,nt,be.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ht,ht,be.width,be.height,0,be.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ht,0,0,be.width,be.height,nt,z,be.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ht,ht,be.width,be.height,0,nt,z,be.data)}}}else{if(At=x.mipmaps,pt&&Dt){At.length>0&&Bt++;let gt=Ut(w[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Bt,ht,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(Tt){pt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,w[gt].width,w[gt].height,nt,z,w[gt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ht,w[gt].width,w[gt].height,0,nt,z,w[gt].data);for(let Ht=0;Ht<At.length;Ht++){let $e=At[Ht].image[gt].image;pt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ht+1,0,0,$e.width,$e.height,nt,z,$e.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ht+1,ht,$e.width,$e.height,0,nt,z,$e.data)}}else{pt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,nt,z,w[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ht,nt,z,w[gt]);for(let Ht=0;Ht<At.length;Ht++){let be=At[Ht];pt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ht+1,0,0,nt,z,be.image[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ht+1,ht,nt,z,be.image[gt])}}}C(x)&&x.mipmapsAutoUpdate===!0&&A(i.TEXTURE_CUBE_MAP),st.__version=j.version,x.onUpdate&&x.onUpdate(x)}M.__version=x.version}function he(M,x,F,et,j,st){let ct=r.convert(F.format,F.colorSpace),$=r.convert(F.type),K=b(F.internalFormat,ct,$,F.normalized,F.colorSpace),at=n.get(x),Tt=n.get(F);if(Tt.__renderTarget=x,!at.__hasExternalTextures){let w=Math.max(1,x.width>>st),Z=Math.max(1,x.height>>st);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,st,K,w,Z,x.depth,0,ct,$,null):e.texImage2D(j,st,K,w,Z,0,ct,$,null)}e.bindFramebuffer(i.FRAMEBUFFER,M),rt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,j,Tt.__webglTexture,0,fe(x)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,j,Tt.__webglTexture,st),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(M,x,F){if(i.bindRenderbuffer(i.RENDERBUFFER,M),x.depthBuffer){let et=x.depthTexture,j=et&&et.isDepthTexture?et.type:null,st=d(x.stencilBuffer,j),ct=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;rt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe(x),st,x.width,x.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe(x),st,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,st,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,M)}else{let et=x.textures;for(let j=0;j<et.length;j++){let st=et[j],ct=r.convert(st.format,st.colorSpace),$=r.convert(st.type),K=b(st.internalFormat,ct,$,st.normalized,st.colorSpace);rt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe(x),K,x.width,x.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe(x),K,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,K,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ce(M,x,F){let et=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,M),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(x.depthTexture);j.__renderTarget=x;let st=et?x.depthTexture.image[0]:x.depthTexture.image;(!j.__webglTexture||st.width!==x.width||st.height!==x.height)&&(st.width=x.width,st.height=x.height,x.depthTexture.needsUpdate=!0),et?ut(x.depthTexture,0):xt(x.depthTexture,0);let ct=j.__webglTexture,$=fe(x),K=et?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,at=x.depthTexture.format===On?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Ln)rt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,K,ct,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,at,K,ct,0);else if(x.depthTexture.format===On)rt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,K,ct,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,at,K,ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Me(M){let x=n.get(M),F=M.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==M.depthTexture){let et=M.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),et){let j=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,et.removeEventListener("dispose",j)};et.addEventListener("dispose",j),x.__depthDisposeCallback=j}x.__boundDepthTexture=et}if(M.depthTexture&&!x.__autoAllocateDepthBuffer)if(F)for(let et=0;et<6;et++)ce(x.__webglFramebuffer[et],M,et);else M.texture.mipmaps.length>0?ce(x.__webglFramebuffer[0],M,0):ce(x.__webglFramebuffer,M,0);else if(F){x.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[et]),x.__webglDepthbuffer[et]===void 0)x.__webglDepthbuffer[et]=i.createRenderbuffer(),Ce(x.__webglDepthbuffer[et],M,!1);else{let j=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=x.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,st)}}else if(M.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Ce(x.__webglDepthbuffer,M,!1);else{let j=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,st)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function tn(M,x,F){let et=n.get(M);x!==void 0&&he(et.__webglFramebuffer,M,M.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Me(M)}function Ie(M){let x=M.texture,F=n.get(M),et=n.get(x);M.addEventListener("dispose",B),D(M);let j=M.textures,st=M.isWebGLCubeRenderTarget===!0,ct=j.length>1;if(ct||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=x.version,a.memory.textures++),st){F.__webglFramebuffer=[];for(let $=0;$<6;$++)if(x.mipmaps.length>0){F.__webglFramebuffer[$]=[];for(let K=0;K<x.mipmaps.length;K++)F.__webglFramebuffer[$][K]=i.createFramebuffer()}else F.__webglFramebuffer[$]=i.createFramebuffer()}else{if(x.mipmaps.length>0){F.__webglFramebuffer=[];for(let $=0;$<x.mipmaps.length;$++)F.__webglFramebuffer[$]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(ct)for(let $=0,K=j.length;$<K;$++){let at=n.get(j[$]);at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture(),a.memory.textures++)}if(M.samples>0&&rt(M)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let $=0;$<j.length;$++){let K=j[$];F.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[$]);let at=r.convert(K.format,K.colorSpace),Tt=r.convert(K.type),w=b(K.internalFormat,at,Tt,K.normalized,K.colorSpace,M.isXRRenderTarget===!0),Z=fe(M);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,w,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,F.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),M.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),Ce(F.__webglDepthRenderbuffer,M,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(st){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),ne(i.TEXTURE_CUBE_MAP,x);for(let $=0;$<6;$++)if(x.mipmaps.length>0)for(let K=0;K<x.mipmaps.length;K++)he(F.__webglFramebuffer[$][K],M,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,K);else he(F.__webglFramebuffer[$],M,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);C(x)?A(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(ct){for(let $=0,K=j.length;$<K;$++){let at=j[$],Tt=n.get(at),w=i.TEXTURE_2D;(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(w=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(w,Tt.__webglTexture),ne(w,at),he(F.__webglFramebuffer,M,at,i.COLOR_ATTACHMENT0+$,w,0),C(at)&&A(w)}e.unbindTexture()}else{let $=i.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&($=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture($,et.__webglTexture),ne($,x),x.mipmaps.length>0)for(let K=0;K<x.mipmaps.length;K++)he(F.__webglFramebuffer[K],M,x,i.COLOR_ATTACHMENT0,$,K);else he(F.__webglFramebuffer,M,x,i.COLOR_ATTACHMENT0,$,0);C(x)?A($):x.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}M.depthBuffer&&Me(M)}function L(M){let x=M.textures;for(let F=0,et=x.length;F<et;F++){let j=x[F];if(C(j)&&j.mipmapsAutoUpdate===!0){let st=E(M),ct=n.get(j).__webglTexture;e.bindTexture(st,ct),A(st),e.unbindTexture()}}}let Fe=[];function oe(M){if(M.samples>0){if(rt(M)===!1){let x=M.textures,F=M.width,et=M.height,j=i.COLOR_BUFFER_BIT,st=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=n.get(M),$=x.length>1;if($)for(let at=0;at<x.length;at++)e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer),M.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let at=0;at<x.length;at++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ct.__webglColorRenderbuffer[at]);let Tt=n.get(x[at]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Tt,0)}i.blitFramebuffer(0,0,F,et,0,0,F,et,j,i.NEAREST),l===!0&&(Fe.length=0,Fe.push(i.COLOR_ATTACHMENT0+at),M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&Fe.push(st),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Fe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let at=0;at<x.length;at++){e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,ct.__webglColorRenderbuffer[at]);let Tt=n.get(x[at]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,Tt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&l){let x=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function fe(M){return Math.min(s.maxSamples,M.samples)}function rt(M){let x=n.get(M);return M.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function pe(M){let x=a.render.frame;h.get(M)!==x&&(h.set(M,x),M.update())}function Pt(M,x){let F=M.colorSpace,et=M.format,j=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||F!==ms&&F!==jn&&(te.getTransfer(F)===le?(et!==Tn||j!==Qe)&&kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ft("WebGLTextures: Unsupported texture color space:",F)),x}function Ut(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(c.width=M.naturalWidth||M.width,c.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(c.width=M.displayWidth,c.height=M.displayHeight):(c.width=M.width,c.height=M.height),c}this.allocateTextureUnit=Yt,this.resetTextureUnits=tt,this.getTextureUnits=_t,this.setTextureUnits=bt,this.setTexture2D=xt,this.setTexture2DArray=Mt,this.setTexture3D=It,this.setTextureCube=ut,this.rebindTextures=tn,this.setupRenderTarget=Ie,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=he,this.useMultisampledRTT=rt,this.dispose=X}function Pm(i,t){function e(n,s=jn){let r,a=te.getTransfer(s);if(n===Qe)return i.UNSIGNED_BYTE;if(n===ta)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ea)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Go)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ho)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ko)return i.BYTE;if(n===Vo)return i.SHORT;if(n===rs)return i.UNSIGNED_SHORT;if(n===Qr)return i.INT;if(n===Sn)return i.UNSIGNED_INT;if(n===fn)return i.FLOAT;if(n===bn)return i.HALF_FLOAT;if(n===Wo)return i.ALPHA;if(n===Xo)return i.RGB;if(n===Tn)return i.RGBA;if(n===Ln)return i.DEPTH_COMPONENT;if(n===On)return i.DEPTH_STENCIL;if(n===qo)return i.RED;if(n===na)return i.RED_INTEGER;if(n===ui)return i.RG;if(n===ia)return i.RG_INTEGER;if(n===sa)return i.RGBA_INTEGER;if(n===Ns||n===Us||n===Fs||n===Os)if(a===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ns)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Us)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Os)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ns)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Us)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Os)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ra||n===aa||n===oa||n===la)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ra)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===aa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===oa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===la)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ca||n===ha||n===ua||n===da||n===fa||n===Bs||n===pa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ca||n===ha)return a===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ua)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===da)return r.COMPRESSED_R11_EAC;if(n===fa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Bs)return r.COMPRESSED_RG11_EAC;if(n===pa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ma||n===ga||n===_a||n===xa||n===va||n===ya||n===Ma||n===Sa||n===ba||n===Ta||n===Aa||n===wa||n===Ea||n===Ra)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ma)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ga)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_a)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xa)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===va)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ya)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ma)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sa)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ba)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ta)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Aa)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wa)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ea)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ra)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ca||n===Ia||n===Pa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ca)return a===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ia)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Pa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===La||n===Da||n===zs||n===Na)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===La)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Da)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zs)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Na)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ri?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Lm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Dm=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,dl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ts(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Un({vertexShader:Lm,fragmentShader:Dm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new we(new Mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fl=class extends Dn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,m=null,u=null,g=null,_=null,S=typeof XRWebGLBinding<"u",f=new dl,p={},T=e.getContextAttributes(),C=null,A=null,E=[],b=[],d=new qt,y=null,D=null,R=new qe;R.viewport=new xe;let U=new qe;U.viewport=new xe;let B=[R,U],P=new Kr,N=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let xt=E[J];return xt===void 0&&(xt=new Ki,E[J]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(J){let xt=E[J];return xt===void 0&&(xt=new Ki,E[J]=xt),xt.getGripSpace()},this.getHand=function(J){let xt=E[J];return xt===void 0&&(xt=new Ki,E[J]=xt),xt.getHandSpace()};function q(J){let xt=b.indexOf(J.inputSource);if(xt===-1)return;let Mt=E[xt];Mt!==void 0&&(Mt.update(J.inputSource,J.frame,c||a),Mt.dispatchEvent({type:J.type,data:J.inputSource}))}function k(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",Q);for(let J=0;J<E.length;J++){let xt=b[J];xt!==null&&(b[J]=null,E[J].disconnect(xt))}N=null,X=null,f.reset();for(let J in p)delete p[J];if(t.setRenderTarget(C),g=null,u=null,m=null,s=null,A=null,Yt.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(d.width,d.height,!1),D!==null){let J=D.camera;J.fov=D.fov,J.zoom=D.zoom,J.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:g},this.getBinding=function(){return m===null&&S&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(C=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",k),s.addEventListener("inputsourceschange",Q),T.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(d),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,It=null,ut=null;T.depth&&(ut=T.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=T.stencil?On:Ln,It=T.stencil?Ri:Sn);let Ot={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};m=this.getBinding(),u=m.createProjectionLayer(Ot),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),A=new rn(u.textureWidth,u.textureHeight,{format:Tn,type:Qe,depthTexture:new Jn(u.textureWidth,u.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:T.stencil,colorSpace:t.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Mt={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,Mt),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),A=new rn(g.framebufferWidth,g.framebufferHeight,{format:Tn,type:Qe,colorSpace:t.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Yt.setContext(s),Yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function Q(J){for(let xt=0;xt<J.removed.length;xt++){let Mt=J.removed[xt],It=b.indexOf(Mt);It>=0&&(b[It]=null,E[It].disconnect(Mt))}for(let xt=0;xt<J.added.length;xt++){let Mt=J.added[xt],It=b.indexOf(Mt);if(It===-1){for(let Ot=0;Ot<E.length;Ot++)if(Ot>=b.length){b.push(Mt),It=Ot;break}else if(b[Ot]===null){b[Ot]=Mt,It=Ot;break}if(It===-1)break}let ut=E[It];ut&&ut.connect(Mt)}}function W(J,xt){xt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(xt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let xt=J.near,Mt=J.far;f.texture!==null&&(f.depthNear>0&&(xt=f.depthNear),f.depthFar>0&&(Mt=f.depthFar)),P.near=U.near=R.near=xt,P.far=U.far=R.far=Mt,(N!==P.near||X!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),N=P.near,X=P.far),P.layers.mask=J.layers.mask|6,R.layers.mask=P.layers.mask&-5,U.layers.mask=P.layers.mask&-3;let It=J.parent,ut=P.cameras;W(P,It);for(let Ot=0;Ot<ut.length;Ot++)W(ut[Ot],It);P.projectionMatrix.copy(R.projectionMatrix),P.projectionMatrixInverse.copy(R.projectionMatrixInverse),D===null&&J.isPerspectiveCamera&&(D={camera:J,fov:J.fov,zoom:J.zoom}),tt(J,P,It)};function tt(J,xt,Mt){Mt===null?J.matrix.copy(xt.matrixWorld):(J.matrix.copy(Mt.matrixWorld),J.matrix.invert(),J.matrix.multiply(xt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(xt.projectionMatrix),J.projectionMatrixInverse.copy(xt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Cr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&g===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=J)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(P)},this.getCameraTexture=function(J){return p[J]};let _t=null;function bt(J,xt){if(h=xt.getViewerPose(c||a),_=xt,h!==null){let Mt=h.views;g!==null&&(t.setRenderTargetFramebuffer(A,g.framebuffer),t.setRenderTarget(A));let It=!1;Mt.length!==P.cameras.length&&(P.cameras.length=0,It=!0);for(let Lt=0;Lt<Mt.length;Lt++){let ne=Mt[Lt],de=null;if(g!==null)de=g.getViewport(ne);else{let Ee=m.getViewSubImage(u,ne);de=Ee.viewport,Lt===0&&(t.setRenderTargetTextures(A,Ee.colorTexture,Ee.depthStencilTexture),t.setRenderTarget(A))}let $t=B[Lt];$t===void 0&&($t=new qe,$t.layers.enable(Lt),$t.viewport=new xe,B[Lt]=$t),$t.matrix.fromArray(ne.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(ne.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(de.x,de.y,de.width,de.height),Lt===0&&(P.matrix.copy($t.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),It===!0&&P.cameras.push($t)}let ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){m=n.getBinding();let Lt=m.getDepthInformation(Mt[0]);Lt&&Lt.isValid&&Lt.texture&&f.init(Lt,s.renderState)}if(ut&&ut.includes("camera-access")&&S){t.state.unbindTexture(),m=n.getBinding();for(let Lt=0;Lt<Mt.length;Lt++){let ne=Mt[Lt].camera;if(ne){let de=p[ne];de||(de=new Ts,p[ne]=de);let $t=m.getCameraImage(ne);de.sourceTexture=$t}}}}for(let Mt=0;Mt<E.length;Mt++){let It=b[Mt],ut=E[Mt];It!==null&&ut!==void 0&&ut.update(It,xt,c||a)}_t&&_t(J,xt),xt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xt}),_=null}let Yt=new $c;Yt.setAnimationLoop(bt),this.setAnimationLoop=function(J){_t=J},this.dispose=function(){}}},Nm=new Se,ah=new Vt;ah.set(-1,0,0,0,1,0,0,0,1);function Um(i,t){function e(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function n(f,p){p.color.getRGB(f.fogColor.value,Qo(i)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function s(f,p,T,C,A){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(f,p):p.isMeshLambertMaterial?(r(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(f,p),m(f,p)):p.isMeshPhongMaterial?(r(f,p),h(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(f,p),u(f,p),p.isMeshPhysicalMaterial&&g(f,p,A)):p.isMeshMatcapMaterial?(r(f,p),_(f,p)):p.isMeshDepthMaterial?r(f,p):p.isMeshDistanceMaterial?(r(f,p),S(f,p)):p.isMeshNormalMaterial?r(f,p):p.isLineBasicMaterial?(a(f,p),p.isLineDashedMaterial&&o(f,p)):p.isPointsMaterial?l(f,p,T,C):p.isSpriteMaterial?c(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,e(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,e(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===Be&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,e(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===Be&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,e(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,e(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);let T=t.get(p),C=T.envMap,A=T.envMapRotation;C&&(f.envMap.value=C,f.envMapRotation.value.setFromMatrix4(Nm.makeRotationFromEuler(A)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(ah),f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap&&(f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,f.lightMapTransform)),p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,f.aoMapTransform))}function a(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,e(p.map,f.mapTransform))}function o(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function l(f,p,T,C){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*T,f.scale.value=C*.5,p.map&&(f.map.value=p.map,e(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function c(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,e(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function h(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function m(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function u(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,f.roughnessMapTransform)),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function g(f,p,T){f.ior.value=p.ior,p.diffuseRoughness>0&&(f.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Be&&f.clearcoatNormalScale.value.negate())),p.dispersion>0&&(f.dispersion.value=p.dispersion),p.retroreflectivity>0&&(f.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=T.texture,f.transmissionSamplerSize.value.set(T.width,T.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,f.specularIntensityMapTransform))}function _(f,p){p.matcap&&(f.matcap.value=p.matcap)}function S(f,p){let T=t.get(p).light;f.referencePosition.value.setFromMatrixPosition(T.matrixWorld),f.nearDistance.value=T.shadow.camera.near,f.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Fm(i,t,e,n){let s={},r={};function a(T,C){let A=C.program;n.uniformBlockBinding(T,A,s[T.id])}function o(T,C){let A=s[T.id];A===void 0&&(_(T),A=l(T),s[T.id]=A,T.addEventListener("dispose",f));let E=C.program;n.updateUBOMapping(T,E);let b=t.render.frame;r[T.id]!==b&&(c(T),r[T.id]=b)}function l(T){let C=i.createBuffer(),A=T.__size,E=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,A,E),i.bindBuffer(i.UNIFORM_BUFFER,null),C}function c(T){let C=s[T.id],A=T.uniforms,E=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let b=0,d=A.length;b<d;b++){let y=A[b];if(Array.isArray(y))for(let D=0,R=y.length;D<R;D++)h(y[D],b,D,E);else h(y,b,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(T,C,A,E){if(u(T,C,A,E)===!0){let b=T.__offset,d=T.value;if(Array.isArray(d)){let y=0;for(let D=0;D<d.length;D++){let R=d[D],U=S(R,!0);m(R,T.__data,y),y+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else m(d,T.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,T.__data)}}function m(T,C,A){typeof T=="number"||typeof T=="boolean"?C[A]=T:T.isMatrix3?(C[A]=T.elements[0],C[A+1]=T.elements[1],C[A+2]=T.elements[2],C[A+3]=0,C[A+4]=T.elements[3],C[A+5]=T.elements[4],C[A+6]=T.elements[5],C[A+7]=0,C[A+8]=T.elements[6],C[A+9]=T.elements[7],C[A+10]=T.elements[8],C[A+11]=0):ArrayBuffer.isView(T)?C.set(T.subarray(0,C.length-A),A):T.toArray(C,A)}function u(T,C,A,E){let b=T.value,d=C+"_"+A;if(Array.isArray(b)){E[d]===void 0&&(E[d]=[]);let y=E[d],D=!1;for(let R=0;R<b.length;R++)g(b[R],y,R)===!0&&(D=!0);return D}return g(b,E,d)}function g(T,C,A){if(C[A]===void 0)return typeof T=="number"||typeof T=="boolean"?C[A]=T:ArrayBuffer.isView(T)?C[A]=T.slice():C[A]=T.clone(),!0;{let E=C[A];if(typeof T=="number"||typeof T=="boolean"){if(E!==T)return C[A]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(E.equals(T)===!1)return E.copy(T),!0}}return!1}function _(T){let C=T.uniforms,A=0,E=16;for(let d=0,y=C.length;d<y;d++){let D=Array.isArray(C[d])?C[d]:[C[d]];for(let R=0,U=D.length;R<U;R++){let B=D[R],P=Array.isArray(B.value)?B.value:[B.value],N=Array.isArray(C[d])||Array.isArray(B.value),X=A;for(let k=0,Q=P.length;k<Q;k++){let W=P[k],tt=S(W,N),_t=A%E,bt=_t%tt.boundary,Yt=_t+bt;A+=bt,Yt!==0&&E-Yt<tt.storage&&(A+=E-Yt),k===0&&(X=A),A+=tt.storage}let q=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new q((A-X)/Float32Array.BYTES_PER_ELEMENT),B.__offset=X}}let b=A%E;return b>0&&(A+=E-b),T.__size=A,T.__cache={},this}function S(T,C){let A={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(A.boundary=4,A.storage=4):T.isVector2?(A.boundary=8,A.storage=8):T.isVector3||T.isColor?(A.boundary=16,A.storage=12):T.isVector4?(A.boundary=16,A.storage=16):T.isMatrix3?(A.boundary=16,A.storage=48):T.isMatrix4?(A.boundary=16,A.storage=64):T.isTexture?kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(A.boundary=16,A.storage=T.byteLength):kt("WebGLRenderer: Unsupported uniform value type.",T),C===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function f(T){let C=T.target;C.removeEventListener("dispose",f),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function p(){for(let T in s)i.deleteBuffer(s[T]);s={},r={}}return{bind:a,update:o,dispose:p}}var Om=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Bn=null;function Bm(){return Bn===null&&(Bn=new Nr(Om,16,16,ui,bn),Bn.name="DFG_LUT",Bn.minFilter=Ye,Bn.magFilter=Ye,Bn.wrapS=In,Bn.wrapT=In,Bn.generateMipmaps=!1,Bn.needsUpdate=!0),Bn}var Va=class{constructor(t={}){let{canvas:e=Mc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:u=!1,outputBufferType:g=Qe}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let S=g,f=new Set([sa,ia,na]),p=new Set([Qe,Sn,rs,Ri,ta,ea]),T=new Uint32Array(4),C=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,b=null,d=[],y=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,U=!1,B=null,P=null,N=null,X=null;this._outputColorSpace=sn;let q=0,k=0,Q=null,W=-1,tt=null,_t=new xe,bt=new xe,Yt=null,J=new Wt(0),xt=0,Mt=e.width,It=e.height,ut=1,Ot=null,ue=null,Lt=new xe(0,0,Mt,It),ne=new xe(0,0,Mt,It),de=!1,$t=new ri,Ee=new Ur,se=!1,Re=!1,he=new Se,Ce=new G,ce=new xe,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tn=!1;function Ie(){return Q===null?ut:1}let L=n;function Fe(v,I){return e.getContext(v,I)}let oe,fe,rt,pe,Pt,Ut,M,x,F,et,j,st,ct,$,K,at,Tt,w,Z,nt,z,ht,pt;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Bt,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",gt,!1),L===null){let I="webgl2";if(L=Fe(I,v),L===null)throw Fe(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Dt()}catch(v){throw e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Ft("WebGLRenderer: "+v.message),v}function Dt(){oe=new Jf(L),oe.init(),z=new Pm(L,oe),fe=new Bf(L,oe,t,z),rt=new Cm(L,oe),fe.reversedDepthBuffer&&u&&rt.buffers.depth.setReversed(!0),P=L.createFramebuffer(),N=L.createFramebuffer(),X=L.createFramebuffer(),pe=new jf(L),Pt=new mm,Ut=new Im(L,oe,rt,Pt,fe,z,pe),M=new Zf(R),x=new $h(L),ht=new Ff(L,x),F=new $f(L,x,pe,ht),et=new tp(L,F,x,ht,pe),w=new Qf(L,fe,Ut),K=new zf(Pt),j=new pm(R,M,oe,fe,ht,K),st=new Um(R,Pt),ct=new _m,$=new bm(oe),Tt=new Uf(R,M,rt,et,_,l),at=new Rm(R,et,fe),pt=new Fm(L,pe,fe,rt),Z=new Of(L,oe,pe),nt=new Kf(L,oe,pe),pe.programs=j.programs,R.capabilities=fe,R.extensions=oe,R.properties=Pt,R.renderLists=ct,R.shadowMap=at,R.state=rt,R.info=pe}S!==Qe&&(D=new np(S,e.width,e.height,o,s,r));let it=new fl(R,L);this.xr=it,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let v=oe.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=oe.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(v){v===void 0||v===ut||(ut=v,this.setSize(Mt,It,!1))},this.getSize=function(v){return v.set(Mt,It)},this.setSize=function(v,I,H=!0){if(it.isPresenting){kt("WebGLRenderer: Can't change size while VR device is presenting.");return}Mt=v,It=I,e.width=Math.floor(v*ut),e.height=Math.floor(I*ut),H===!0&&(e.style.width=v+"px",e.style.height=I+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,v,I)},this.getDrawingBufferSize=function(v){return v.set(Mt*ut,It*ut).floor()},this.setDrawingBufferSize=function(v,I,H){Mt=v,It=I,ut=H,e.width=Math.floor(v*H),e.height=Math.floor(I*H),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,v,I)},this.setEffects=function(v){if(S===Qe){Ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let I=0;I<v.length;I++)if(v[I].isOutputPass===!0){kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(_t)},this.getViewport=function(v){return v.copy(Lt)},this.setViewport=function(v,I,H,O){v.isVector4?Lt.set(v.x,v.y,v.z,v.w):Lt.set(v,I,H,O),rt.viewport(_t.copy(Lt).multiplyScalar(Ie()).round())},this.getScissor=function(v){return v.copy(ne)},this.setScissor=function(v,I,H,O){v.isVector4?ne.set(v.x,v.y,v.z,v.w):ne.set(v,I,H,O),rt.scissor(bt.copy(ne).multiplyScalar(Ie()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(v){rt.setScissorTest(de=v)},this.setOpaqueSort=function(v){Ot=v},this.setTransparentSort=function(v){ue=v},this.getClearColor=function(v){return v.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(v=!0,I=!0,H=!0){let O=0;if(v){let V=!1;if(Q!==null){let dt=Q.texture.format;V=f.has(dt)}if(V){let dt=Q.texture.type,Et=p.has(dt),ft=Tt.getClearColor(),St=Tt.getClearAlpha(),Nt=ft.r,zt=ft.g,Qt=ft.b;Et?(T[0]=Nt,T[1]=zt,T[2]=Qt,T[3]=St,L.clearBufferuiv(L.COLOR,0,T)):(C[0]=Nt,C[1]=zt,C[2]=Qt,C[3]=St,L.clearBufferiv(L.COLOR,0,C))}else O|=L.COLOR_BUFFER_BIT}I&&(O|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(O|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&L.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),B=v},this.dispose=function(){e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),D!==null&&D.dispose(),Tt.dispose(),ct.dispose(),$.dispose(),Ut.dispose(),Pt.dispose(),M.dispose(),et.dispose(),F.dispose(),ht.dispose(),pt.dispose(),j.dispose(),it.dispose(),it.removeEventListener("sessionstart",lt),it.removeEventListener("sessionend",wt),vt.stop()};function Bt(v){v.preventDefault(),Ko("WebGLRenderer: Context Lost."),U=!0}function At(){Ko("WebGLRenderer: Context Restored."),U=!1;let v=pe.autoReset,I=at.enabled,H=at.autoUpdate,O=at.needsUpdate,V=at.type;Dt(),pe.autoReset=v,at.enabled=I,at.autoUpdate=H,at.needsUpdate=O,at.type=V}function gt(v){Ft("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Ht(v){let I=v.target;I.removeEventListener("dispose",Ht),be(I)}function be(v){$e(v),Pt.remove(v)}function $e(v){let I=Pt.get(v).programs;I!==void 0&&(I.forEach(function(H){j.releaseProgram(H)}),(v.isShaderMaterial||v.isNodeMaterial)&&j.releaseShaderCache(v))}this.renderBufferDirect=function(v,I,H,O,V,dt){I===null&&(I=Me);let Et=V.isMesh&&V.matrixWorld.determinantAffine()<0,ft=wn(v,I,H,O,V);rt.setMaterial(O,Et);let St=H.index,Nt=1;if(O.wireframe===!0){if(St=F.getWireframeAttribute(H),St===void 0)return;Nt=2}let zt=H.drawRange,Qt=H.attributes.position,Ct=zt.start*Nt,Kt=(zt.start+zt.count)*Nt;dt!==null&&(Ct=Math.max(Ct,dt.start*Nt),Kt=Math.min(Kt,(dt.start+dt.count)*Nt)),St!==null?(Ct=Math.max(Ct,0),Kt=Math.min(Kt,St.count)):Qt!=null&&(Ct=Math.max(Ct,0),Kt=Math.min(Kt,Qt.count));let Ae=Kt-Ct;if(Ae<0||Ae===1/0)return;ht.setup(V,O,ft,H,St);let _e,ge=Z;if(St!==null&&(_e=x.get(St),ge=nt,ge.setIndex(_e)),V.isMesh)O.wireframe===!0?(rt.setLineWidth(O.wireframeLinewidth*Ie()),ge.setMode(L.LINES)):ge.setMode(L.TRIANGLES);else if(V.isLine){let ze=O.linewidth;ze===void 0&&(ze=1),rt.setLineWidth(ze*Ie()),V.isLineSegments?ge.setMode(L.LINES):V.isLineLoop?ge.setMode(L.LINE_LOOP):ge.setMode(L.LINE_STRIP)}else V.isPoints?ge.setMode(L.POINTS):V.isSprite&&ge.setMode(L.TRIANGLES);if(V.isBatchedMesh)if(oe.get("WEBGL_multi_draw"))ge.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let ze=V._multiDrawStarts,Rt=V._multiDrawCounts,Xe=V._multiDrawCount,ae=St?x.get(St).bytesPerElement:1,mi=Pt.get(O).currentProgram.getUniforms();for(let ke=0;ke<Xe;ke++)mi.setValue(L,"_gl_DrawID",ke),ge.render(ze[ke]/ae,Rt[ke])}else if(V.isInstancedMesh)ge.renderInstances(Ct,Ae,V.count);else if(H.isInstancedBufferGeometry){let ze=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Rt=Math.min(H.instanceCount,ze);ge.renderInstances(Ct,Ae,Rt)}else ge.render(Ct,Ae)};function An(v,I,H,O){B!==null&&v.isNodeMaterial&&B.setObject(O,v),se===!0&&K.setState(v,H,!1),v.transparent===!0&&v.side===je&&v.forceSinglePass===!1?(v.side=Be,v.needsUpdate=!0,jt(v,I,O),v.side=ci,v.needsUpdate=!0,jt(v,I,O),v.side=je):jt(v,I,O)}this.compile=function(v,I,H=null){H===null&&(H=v),B!==null&&B.renderStart(v,I,H),b=$.get(H),b.init(I),y.push(b),H.traverseVisible(function(V){V.isLight&&V.layers.test(I.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),v!==H&&v.traverseVisible(function(V){V.isLight&&V.layers.test(I.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),b.setupLights(),B!==null&&B.updateLights(b.state.lightsArray),Re=this.localClippingEnabled,se=K.init(this.clippingPlanes,Re),se===!0&&K.setGlobalState(this.clippingPlanes,I),B!==null&&at.render(b.state.shadowsArray,H,I);let O=new Set;return v.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let dt=V.material;if(dt)if(Array.isArray(dt))for(let Et=0;Et<dt.length;Et++){let ft=dt[Et];An(ft,H,I,V),O.add(ft)}else An(dt,H,I,V),O.add(dt)}),b=y.pop(),B!==null&&B.renderEnd(),O},this.compileAsync=function(v,I,H=null){let O=this.compile(v,I,H);return new Promise(V=>{function dt(){if(O.forEach(function(Et){let St=Pt.get(Et).currentProgram;(St===void 0||St.isReady())&&O.delete(Et)}),O.size===0){V(v);return}setTimeout(dt,10)}oe.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let Y=null;function ot(v){Y&&Y(v)}function lt(){vt.stop()}function wt(){vt.start()}let vt=new $c;vt.setAnimationLoop(ot),typeof self<"u"&&vt.setContext(self),this.setAnimationLoop=function(v){Y=v,it.setAnimationLoop(v),v===null?vt.stop():vt.start()},it.addEventListener("sessionstart",lt),it.addEventListener("sessionend",wt),this.render=function(v,I){if(I!==void 0&&I.isCamera!==!0){Ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;B!==null&&B.renderStart(v,I);let H=it.enabled===!0&&it.isPresenting===!0,O=D!==null&&(Q===null||H)&&D.begin(R,Q);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(I),I=it.getCamera()),v.isScene===!0&&v.onBeforeRender(R,v,I,Q),b=$.get(v,y.length),b.init(I),b.state.textureUnits=Ut.getTextureUnits(),y.push(b),he.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?Ee.setFromArrayCamera(I):$t.setFromProjectionMatrix(he,hn,I.reversedDepth),Re=this.localClippingEnabled,se=K.init(this.clippingPlanes,Re),E=ct.get(v,d.length),E.init(),d.push(E),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let Et=R.xr.getDepthSensingMesh();Et!==null&&Zt(Et,I,-1/0,R.sortObjects)}Zt(v,I,0,R.sortObjects),E.finish(),B!==null&&B.updateLights(b.state.lightsArray),R.sortObjects===!0&&E.sort(Ot,ue),tn=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,tn&&Tt.addToRenderList(E,v),this.info.autoReset===!0&&this.info.reset(),se===!0&&K.beginShadows();let V=b.state.shadowsArray;if(at.render(V,v,I),se===!0&&K.endShadows(),(O&&D.hasRenderPass())===!1){let Et=E.opaque,ft=E.transmissive;if(b.setupLights(),I.isArrayCamera){let St=I.cameras;if(ft.length>0)for(let Nt=0,zt=St.length;Nt<zt;Nt++){let Qt=St[Nt];mt(Et,ft,v,Qt)}tn&&Tt.render(v);for(let Nt=0,zt=St.length;Nt<zt;Nt++){let Qt=St[Nt];Gt(E,v,Qt,Qt.viewport)}}else ft.length>0&&mt(Et,ft,v,I),tn&&Tt.render(v),Gt(E,v,I)}Q!==null&&k===0&&(Ut.updateMultisampleRenderTarget(Q),Ut.updateRenderTargetMipmap(Q)),O&&D.end(R),v.isScene===!0&&v.onAfterRender(R,v,I),ht.resetDefaultState(),W=-1,tt=null,y.pop(),y.length>0?(b=y[y.length-1],Ut.setTextureUnits(b.state.textureUnits),se===!0&&K.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,d.pop(),d.length>0?E=d[d.length-1]:E=null,B!==null&&B.renderEnd()};function Zt(v,I,H,O){if(v.visible===!1)return;if(v.layers.test(I.layers)){if(v.isGroup)H=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(I);else if(v.isLight)b.pushLight(v),v.castShadow&&b.pushShadow(v);else if(v.isSprite){let Et=I.isArrayCamera?Ee:$t;if(!v.frustumCulled||v.intersectsFrustum(Et)){O&&ce.setFromMatrixPosition(v.matrixWorld).applyMatrix4(he);let ft=et.update(v),St=v.material;St.visible&&E.push(v,ft,St,H,ce.z,null,I)}}else if(v.isMesh||v.isLine||v.isPoints){let Et=I.isArrayCamera?Ee:$t;if(!v.frustumCulled||v.intersectsFrustum(Et)){let ft=et.update(v),St=v.material;if(O&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),ce.copy(v.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),ce.copy(ft.boundingSphere.center)),ce.applyMatrix4(v.matrixWorld).applyMatrix4(he)),Array.isArray(St)){let Nt=ft.groups;for(let zt=0,Qt=Nt.length;zt<Qt;zt++){let Ct=Nt[zt],Kt=St[Ct.materialIndex];Kt&&Kt.visible&&E.push(v,ft,Kt,H,ce.z,Ct,I)}}else St.visible&&E.push(v,ft,St,H,ce.z,null,I)}}}let dt=v.children;for(let Et=0,ft=dt.length;Et<ft;Et++)Zt(dt[Et],I,H,O)}function Gt(v,I,H,O){let{opaque:V,transmissive:dt,transparent:Et}=v;b.setupLightsView(H),se===!0&&K.setGlobalState(R.clippingPlanes,H),O&&rt.viewport(_t.copy(O)),V.length>0&&Xt(V,I,H),dt.length>0&&Xt(dt,I,H),Et.length>0&&Xt(Et,I,H),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function mt(v,I,H,O){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[O.id]===void 0){let Ct=oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[O.id]=new rn(1,1,{generateMipmaps:!0,type:Ct?bn:Qe,minFilter:Ei,samples:Math.max(4,fe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:te.workingColorSpace})}let dt=b.state.transmissionRenderTarget[O.id],Et=O.viewport||_t;dt.setSize(Et.z*R.transmissionResolutionScale,Et.w*R.transmissionResolutionScale);let ft=R.getRenderTarget(),St=R.getActiveCubeFace(),Nt=R.getActiveMipmapLevel();R.setRenderTarget(dt),R.getClearColor(J),xt=R.getClearAlpha(),xt<1&&R.setClearColor(16777215,.5),R.clear(),tn&&Tt.render(H);let zt=R.toneMapping;R.toneMapping=Fn;let Qt=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),b.setupLightsView(O),se===!0&&K.setGlobalState(R.clippingPlanes,O),Xt(v,H,O),Ut.updateMultisampleRenderTarget(dt),Ut.updateRenderTargetMipmap(dt),oe.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let Kt=0,Ae=I.length;Kt<Ae;Kt++){let _e=I[Kt],{object:ge,geometry:ze,material:Rt,group:Xe}=_e;if(Rt.side===je&&ge.layers.test(O.layers)){let ae=Rt.side;Rt.side=Be,Rt.needsUpdate=!0,re(ge,H,O,ze,Rt,Xe),Rt.side=ae,Rt.needsUpdate=!0,Ct=!0}}Ct===!0&&(Ut.updateMultisampleRenderTarget(dt),Ut.updateRenderTargetMipmap(dt))}R.setRenderTarget(ft,St,Nt),R.setClearColor(J,xt),Qt!==void 0&&(O.viewport=Qt),R.toneMapping=zt}function Xt(v,I,H){let O=I.isScene===!0?I.overrideMaterial:null;for(let V=0,dt=v.length;V<dt;V++){let Et=v[V],{object:ft,geometry:St,group:Nt}=Et,zt=Et.material;zt.allowOverride===!0&&O!==null&&(zt=O),ft.layers.test(H.layers)&&re(ft,I,H,St,zt,Nt)}}function re(v,I,H,O,V,dt){B!==null&&V.isNodeMaterial&&B.setObject(v,V),v.onBeforeRender(R,I,H,O,V,dt),v.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),V.onBeforeRender(R,I,H,O,v,dt),V.transparent===!0&&V.side===je&&V.forceSinglePass===!1?(V.side=Be,V.needsUpdate=!0,R.renderBufferDirect(H,I,O,V,v,dt),V.side=ci,V.needsUpdate=!0,R.renderBufferDirect(H,I,O,V,v,dt),V.side=je):R.renderBufferDirect(H,I,O,V,v,dt),v.onAfterRender(R,I,H,O,V,dt)}function me(v){let I=0;for(let H of v)H.texture!==null&&I++;return I}function jt(v,I,H){I.isScene!==!0&&(I=Me);let O=Pt.get(v),V=b.state.lights,dt=b.state.shadowsArray,Et=V.state.version,ft=j.getParameters(v,V.state,dt,I,H,b.state.lightProbeGridArray),St=j.getProgramCacheKey(ft),Nt=O.programs;O.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,O.fog=I.fog;let zt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;O.envMap=M.get(v.envMap||O.environment,zt),O.envMapRotation=O.environment!==null&&v.envMap===null?I.environmentRotation:v.envMapRotation,Nt===void 0&&(v.addEventListener("dispose",Ht),Nt=new Map,O.programs=Nt,O.programVariants=new Map);let Qt=Nt.get(St);if(Qt!==void 0){if(O.currentProgram===Qt&&O.lightsStateVersion===Et)return ln(v,ft),Qt}else ft.uniforms=j.getUniforms(v),B!==null&&v.isNodeMaterial&&B.build(v,H,ft),v.onBeforeCompile(ft,R),Qt=j.acquireProgram(ft,St),Nt.set(St,Qt),O.uniforms=ft.uniforms;let Ct=O.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Ct.clippingPlanes=K.uniform),ln(v,ft),O.needsLights=fi(v),O.lightsStateVersion=Et,O.needsLights&&(Ct.ambientLightColor.value=V.state.ambient,Ct.sunLights.value=V.state.sun,Ct.sunLightShadows.value=V.state.sunShadow,Ct.directionalLights.value=V.state.directional,Ct.directionalLightShadows.value=V.state.directionalShadow,Ct.spotLights.value=V.state.spot,Ct.spotLightShadows.value=V.state.spotShadow,Ct.rectAreaLights.value=V.state.rectArea,Ct.ltc_1.value=V.state.rectAreaLTC1,Ct.ltc_2.value=V.state.rectAreaLTC2,Ct.pointLights.value=V.state.point,Ct.pointLightShadows.value=V.state.pointShadow,Ct.hemisphereLights.value=V.state.hemi,Ct.sunShadowMatrix.value=V.state.sunShadowMatrix,Ct.sunShadowCascade.value=V.state.sunShadowCascade,Ct.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ct.spotLightMatrix.value=V.state.spotLightMatrix,Ct.spotLightMap.value=V.state.spotLightMap,Ct.pointShadowMatrix.value=V.state.pointShadowMatrix),O.numLightProbeGrids=me(b.state.lightProbeGridArray),O.currentProgram=Qt,O.uniformsList=null,Qt}function Ke(v,I,H,O,V){let dt=Pt.get(v),Et=dt.currentProgram.id+","+O+","+V,ft=dt.programVariants.get(Et);return ft===void 0?(ft=jt(v,I,H),dt.programVariants.set(Et,ft)):(dt.currentProgram=ft,dt.uniformsList=null,dt.outputColorSpace=O,dt.toneMapping=V),ft}function kn(v){if(v.uniformsList===null){let I=v.currentProgram.getUniforms();v.uniformsList=as.seqWithValue(I.seq,v.uniforms)}return v.uniformsList}function ln(v,I){let H=Pt.get(v);H.outputColorSpace=I.outputColorSpace,H.batching=I.batching,H.batchingColor=I.batchingColor,H.instancing=I.instancing,H.instancingColor=I.instancingColor,H.instancingMorph=I.instancingMorph,H.skinning=I.skinning,H.morphTargets=I.morphTargets,H.morphNormals=I.morphNormals,H.morphColors=I.morphColors,H.morphTargetsCount=I.morphTargetsCount,H.numClippingPlanes=I.numClippingPlanes,H.numIntersection=I.numClipIntersection,H.vertexAlphas=I.vertexAlphas,H.vertexTangents=I.vertexTangents,H.toneMapping=I.toneMapping}function wn(v,I,H,O,V){I.isScene!==!0&&(I=Me),Ut.resetTextureUnits();let dt=I.fog,Et=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?I.environment:null,ft=Q===null?R.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:te.workingColorSpace,St=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Nt=M.get(O.envMap||Et,St),zt=O.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Qt=!!H.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Ct=!!H.morphAttributes.position,Kt=!!H.morphAttributes.normal,Ae=!!H.morphAttributes.color,_e=Fn;O.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(_e=R.toneMapping);let ge=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ze=ge!==void 0?ge.length:0,Rt=Pt.get(O),Xe=b.state.lights;if(se===!0&&(Re===!0||v!==tt)){let ve=v===tt&&O.id===W;K.setState(O,v,ve)}let ae=!1,mi=!1;O.version===Rt.__version?Rt.needsLights&&Rt.lightsStateVersion!==Xe.state.version||V.isBatchedMesh&&Rt.batching===!1||!V.isBatchedMesh&&Rt.batching===!0||V.isBatchedMesh&&Rt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Rt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Rt.instancing===!1||!V.isInstancedMesh&&Rt.instancing===!0||V.isSkinnedMesh&&Rt.skinning===!1||!V.isSkinnedMesh&&Rt.skinning===!0||V.isInstancedMesh&&Rt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Rt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Rt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Rt.instancingMorph===!1&&V.morphTexture!==null||Rt.envMap!==Nt||O.fog===!0&&Rt.fog!==dt||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==K.numPlanes||Rt.numIntersection!==K.numIntersection)||Rt.vertexAlphas!==zt||Rt.vertexTangents!==Qt||Rt.morphTargets!==Ct||Rt.morphNormals!==Kt||Rt.morphColors!==Ae||Rt.morphTargetsCount!==ze||Rt.numLightProbeGrids!==me(b.state.lightProbeGridArray)?ae=!0:(Rt.outputColorSpace!==ft||Rt.toneMapping!==_e)&&(mi=!0):(ae=!0,Rt.__version=O.version);let ke=Rt.currentProgram;(ae===!0||mi===!0)&&(ke=mi===!0?Ke(O,I,V,ft,_e):jt(O,I,V),B&&O.isNodeMaterial&&B.onUpdateProgram(O,ke,Rt));let Xs=!1,Qn=!1,gi=!1,ie=ke.getUniforms(),Ue=Rt.uniforms;if(rt.useProgram(ke.program)&&(Xs=!0,Qn=!0,gi=!0),O.id!==W&&(W=O.id,Qn=!0),Xs||tt!==v){rt.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),ie.setValue(L,"projectionMatrix",v.projectionMatrix),ie.setValue(L,"viewMatrix",v.matrixWorldInverse);let Le=ie.map.cameraPosition;Le!==void 0&&Le.setValue(L,Ce.setFromMatrixPosition(v.matrixWorld)),fe.logarithmicDepthBuffer&&ie.setValue(L,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&ie.setValue(L,"isOrthographic",v.isOrthographicCamera===!0),tt!==v&&(tt=v,Qn=!0,gi=!0)}if(Rt.needsLights&&(Xe.state.sunShadowMap.length>0&&ie.setValue(L,"sunShadowMap",Xe.state.sunShadowMap,Ut),Xe.state.directionalShadowMap.length>0&&ie.setValue(L,"directionalShadowMap",Xe.state.directionalShadowMap,Ut),Xe.state.spotShadowMap.length>0&&ie.setValue(L,"spotShadowMap",Xe.state.spotShadowMap,Ut),Xe.state.pointShadowMap.length>0&&ie.setValue(L,"pointShadowMap",Xe.state.pointShadowMap,Ut)),V.isSkinnedMesh){ie.setOptional(L,V,"bindMatrix"),ie.setOptional(L,V,"bindMatrixInverse");let ve=V.skeleton;ve&&(ve.boneTexture===null&&ve.computeBoneTexture(),ie.setValue(L,"boneTexture",ve.boneTexture,Ut))}V.isBatchedMesh&&(ie.setOptional(L,V,"batchingTexture"),ie.setValue(L,"batchingTexture",V._matricesTexture,Ut),ie.setOptional(L,V,"batchingIdTexture"),ie.setValue(L,"batchingIdTexture",V._indirectTexture,Ut),ie.setOptional(L,V,"batchingColorTexture"),V._colorsTexture!==null&&ie.setValue(L,"batchingColorTexture",V._colorsTexture,Ut));let mn=H.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&w.update(V,H,ke),(Qn||Rt.receiveShadow!==V.receiveShadow)&&(Rt.receiveShadow=V.receiveShadow,ie.setValue(L,"receiveShadow",V.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&I.environment!==null&&(Ue.envMapIntensity.value=I.environmentIntensity),Ue.dfgLUT!==void 0&&(Ue.dfgLUT.value=Bm()),Qn){if(ie.setValue(L,"toneMappingExposure",R.toneMappingExposure),Rt.needsLights&&pn(Ue,gi),dt&&O.fog===!0&&st.refreshFogUniforms(Ue,dt),st.refreshMaterialUniforms(Ue,O,ut,It,b.state.transmissionRenderTarget[v.id]),Rt.needsLights&&Rt.numLightProbeGrids>0){let ve=A,Le=0;for(let En of b.state.lightProbeGridArray)En.texture!==null&&(ve.textures[Le]=En.texture,ve.min[Le]=En.boundingBox.min,ve.max[Le]=En.boundingBox.max,ve.resolution[Le]=En.resolution,ve.intensity[Le]=En.intensity,Le++);for(let En in ve)ve[En].length=Le;Ue.probesSH.value=ve.textures,Ue.probesMin.value=ve.min,Ue.probesMax.value=ve.max,Ue.probesResolution.value=ve.resolution,Ue.probesIntensity.value=ve.intensity}as.upload(L,kn(Rt),Ue,Ut)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(as.upload(L,kn(Rt),Ue,Ut),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&ie.setValue(L,"center",V.center),ie.setValue(L,"modelViewMatrix",V.modelViewMatrix),ie.setValue(L,"normalMatrix",V.normalMatrix),ie.setValue(L,"modelMatrix",V.matrixWorld),O.uniformsGroups!==void 0){let ve=O.uniformsGroups;for(let Le=0,En=ve.length;Le<En;Le++){let pl=ve[Le];pt.update(pl,ke),pt.bind(pl,ke)}}return ke}function pn(v,I){v.ambientLightColor.needsUpdate=I,v.sunLights.needsUpdate=I,v.sunLightShadows.needsUpdate=I,v.directionalLights.needsUpdate=I,v.directionalLightShadows.needsUpdate=I,v.pointLights.needsUpdate=I,v.pointLightShadows.needsUpdate=I,v.spotLights.needsUpdate=I,v.spotLightShadows.needsUpdate=I,v.rectAreaLights.needsUpdate=I,v.hemisphereLights.needsUpdate=I}function fi(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(v,I,H){let O=Pt.get(v);O.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),Pt.get(v.texture).__webglTexture=I,Pt.get(v.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:H,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,I){let H=Pt.get(v);H.__webglFramebuffer=I,H.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(v,I=0,H=0){Q=v,q=I,k=H;let O=null,V=!1,dt=!1;if(v){let ft=Pt.get(v);if(ft.__useDefaultFramebuffer!==void 0){rt.bindFramebuffer(L.FRAMEBUFFER,ft.__webglFramebuffer),_t.copy(v.viewport),bt.copy(v.scissor),Yt=v.scissorTest,rt.viewport(_t),rt.scissor(bt),rt.setScissorTest(Yt),W=-1;return}else if(ft.__webglFramebuffer===void 0)Ut.setupRenderTarget(v);else if(ft.__hasExternalTextures)Ut.rebindTextures(v,Pt.get(v.texture).__webglTexture,Pt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let zt=v.depthTexture;if(ft.__boundDepthTexture!==zt){if(zt!==null&&Pt.has(zt)&&(v.width!==zt.image.width||v.height!==zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ut.setupDepthRenderbuffer(v)}}let St=v.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(dt=!0);let Nt=Pt.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Nt[I])?O=Nt[I][H]:O=Nt[I],V=!0):v.samples>0&&Ut.useMultisampledRTT(v)===!1?O=Pt.get(v).__webglMultisampledFramebuffer:Array.isArray(Nt)?O=Nt[H]:O=Nt,_t.copy(v.viewport),bt.copy(v.scissor),Yt=v.scissorTest}else _t.copy(Lt).multiplyScalar(ut).round(),bt.copy(ne).multiplyScalar(ut).round(),Yt=de;if(H!==0&&(O=P),rt.bindFramebuffer(L.FRAMEBUFFER,O)&&rt.drawBuffers(v,O),rt.viewport(_t),rt.scissor(bt),rt.setScissorTest(Yt),V){let ft=Pt.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+I,ft.__webglTexture,H)}else if(dt){let ft=I;for(let St=0;St<v.textures.length;St++){let Nt=Pt.get(v.textures[St]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+St,Nt.__webglTexture,H,ft)}}else if(v!==null&&H!==0){let ft=Pt.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ft.__webglTexture,H)}W=-1};function pi(v){let I=Pt.get(v);return(I.__readFormat!==v.format||I.__readType!==v.type)&&(I.__readFormat=v.format,I.__readType=v.type,I.__formatReadable=fe.textureFormatReadable(v.format),I.__typeReadable=fe.textureTypeReadable(v.type)),I}this.readRenderTargetPixels=function(v,I,H,O,V,dt,Et,ft=0){if(!(v&&v.isWebGLRenderTarget)){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Pt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Et!==void 0&&(St=St[Et]),Array.isArray(St)&&(St=St[0]),St){let Nt=rt.getBoundFramebuffer(L.READ_FRAMEBUFFER);rt.bindFramebuffer(L.READ_FRAMEBUFFER,St);try{let zt=v.textures[ft],Qt=zt.format,Ct=zt.type;v.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ft);let Kt=pi(zt);if(Kt.__formatReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Kt.__typeReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=v.width-O&&H>=0&&H<=v.height-V&&L.readPixels(I,H,O,V,z.convert(Qt),z.convert(Ct),dt)}finally{rt.bindFramebuffer(L.READ_FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(v,I,H,O,V,dt,Et,ft=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Pt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Et!==void 0&&(St=St[Et]),Array.isArray(St)&&(St=St[0]),St)if(I>=0&&I<=v.width-O&&H>=0&&H<=v.height-V){let Nt=rt.getBoundFramebuffer(L.READ_FRAMEBUFFER);rt.bindFramebuffer(L.READ_FRAMEBUFFER,St);let zt=v.textures[ft],Qt=zt.format,Ct=zt.type;v.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ft);let Kt=pi(zt);if(Kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ae=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ae),L.bufferData(L.PIXEL_PACK_BUFFER,dt.byteLength,L.STREAM_READ),L.readPixels(I,H,O,V,z.convert(Qt),z.convert(Ct),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),rt.bindFramebuffer(L.READ_FRAMEBUFFER,Nt);let _e=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await bc(L,_e,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ae),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,dt),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(Ae),L.deleteSync(_e),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,I=null,H=0){let O=Math.pow(2,-H),V=Math.floor(v.image.width*O),dt=Math.floor(v.image.height*O),Et=I!==null?I.x:0,ft=I!==null?I.y:0;Ut.setTexture2D(v,0),rt.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,H,0,0,Et,ft,V,dt),rt.unbindTexture()},this.copyTextureToTexture=function(v,I,H=null,O=null,V=0,dt=0){let Et,ft,St,Nt,zt,Qt,Ct,Kt,Ae,_e=v.isCompressedTexture?v.mipmaps[dt]:v.image;if(H!==null)Et=H.max.x-H.min.x,ft=H.max.y-H.min.y,St=H.isBox3?H.max.z-H.min.z:1,Nt=H.min.x,zt=H.min.y,Qt=H.isBox3?H.min.z:0;else{let ie=Math.pow(2,-V);Et=Math.floor(v.width*ie),ft=Math.floor(v.height*ie),v.isDataArrayTexture?St=_e.depth:v.isData3DTexture?St=Math.floor(_e.depth*ie):St=1,Nt=0,zt=0,Qt=0}O!==null?(Ct=O.x,Kt=O.y,Ae=O.z):(Ct=0,Kt=0,Ae=0);let ge=z.convert(I.format),ze=z.convert(I.type),Rt;I.isData3DTexture?(Ut.setTexture3D(I,0),Rt=L.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Ut.setTexture2DArray(I,0),Rt=L.TEXTURE_2D_ARRAY):(Ut.setTexture2D(I,0),Rt=L.TEXTURE_2D),rt.activeTexture(L.TEXTURE0),rt.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,I.flipY),rt.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),rt.pixelStorei(L.UNPACK_ALIGNMENT,I.unpackAlignment);let Xe=rt.getParameter(L.UNPACK_ROW_LENGTH),ae=rt.getParameter(L.UNPACK_IMAGE_HEIGHT),mi=rt.getParameter(L.UNPACK_SKIP_PIXELS),ke=rt.getParameter(L.UNPACK_SKIP_ROWS),Xs=rt.getParameter(L.UNPACK_SKIP_IMAGES);rt.pixelStorei(L.UNPACK_ROW_LENGTH,_e.width),rt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,_e.height),rt.pixelStorei(L.UNPACK_SKIP_PIXELS,Nt),rt.pixelStorei(L.UNPACK_SKIP_ROWS,zt),rt.pixelStorei(L.UNPACK_SKIP_IMAGES,Qt);let Qn=v.isDataArrayTexture||v.isData3DTexture,gi=I.isDataArrayTexture||I.isData3DTexture;if(v.isDepthTexture){let ie=Pt.get(v),Ue=Pt.get(I),mn=Pt.get(ie.__renderTarget),ve=Pt.get(Ue.__renderTarget);rt.bindFramebuffer(L.READ_FRAMEBUFFER,mn.__webglFramebuffer),rt.bindFramebuffer(L.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Le=0;Le<St;Le++)Qn&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Pt.get(v).__webglTexture,V,Qt+Le),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Pt.get(I).__webglTexture,dt,Ae+Le)),L.blitFramebuffer(Nt,zt,Nt+Et,zt+ft,Ct,Kt,Ct+Et,Kt+ft,L.DEPTH_BUFFER_BIT,L.NEAREST);rt.bindFramebuffer(L.READ_FRAMEBUFFER,null),rt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(V!==0||v.isRenderTargetTexture||Pt.has(v)){let ie=Pt.get(v),Ue=Pt.get(I);rt.bindFramebuffer(L.READ_FRAMEBUFFER,N),rt.bindFramebuffer(L.DRAW_FRAMEBUFFER,X);for(let mn=0;mn<St;mn++)Qn?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ie.__webglTexture,V,Qt+mn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ie.__webglTexture,V),gi?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ue.__webglTexture,dt,Ae+mn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ue.__webglTexture,dt),V!==0?L.blitFramebuffer(Nt,zt,Nt+Et,zt+ft,Ct,Kt,Ct+Et,Kt+ft,L.COLOR_BUFFER_BIT,L.NEAREST):gi?L.copyTexSubImage3D(Rt,dt,Ct,Kt,Ae+mn,Nt,zt,Et,ft):L.copyTexSubImage2D(Rt,dt,Ct,Kt,Nt,zt,Et,ft);rt.bindFramebuffer(L.READ_FRAMEBUFFER,null),rt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else gi?v.isDataTexture||v.isData3DTexture?L.texSubImage3D(Rt,dt,Ct,Kt,Ae,Et,ft,St,ge,ze,_e.data):I.isCompressedArrayTexture?L.compressedTexSubImage3D(Rt,dt,Ct,Kt,Ae,_e.width,_e.height,St,ge,_e.data):L.texSubImage3D(Rt,dt,Ct,Kt,Ae,Et,ft,St,ge,ze,_e):v.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,dt,Ct,Kt,Et,ft,ge,ze,_e.data):v.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,dt,Ct,Kt,_e.width,_e.height,ge,_e.data):L.texSubImage2D(L.TEXTURE_2D,dt,Ct,Kt,Et,ft,ge,ze,_e);rt.pixelStorei(L.UNPACK_ROW_LENGTH,Xe),rt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ae),rt.pixelStorei(L.UNPACK_SKIP_PIXELS,mi),rt.pixelStorei(L.UNPACK_SKIP_ROWS,ke),rt.pixelStorei(L.UNPACK_SKIP_IMAGES,Xs),dt===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&L.generateMipmap(Rt),rt.unbindTexture()},this.initRenderTarget=function(v){Pt.get(v).__webglFramebuffer===void 0&&Ut.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Ut.setTextureCube(v,0):v.isData3DTexture?Ut.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Ut.setTexture2DArray(v,0):Ut.setTexture2D(v,0),rt.unbindTexture()},this.resetState=function(){q=0,k=0,Q=null,rt.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}};var oh="data:image/webp;base64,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";var lh="data:image/webp;base64,UklGRjz3AABXRUJQVlA4IDD3AACQTQmdASoABAAEPlUokEajoiGho/HK4HAKiWdgGKpSP2PGj/S6uCGn//zWMb///s+6xevp388SfwypGi5O8IzEbYeDPwMDqv6h+sX+n8XTm39y/ab4BPMh/IeYfRc8yakD/qeTD9Z/3Vv5eP+Trp5N+nf+vRs439bf8PXl8o2PLnD9+/bjzv9k/p6/oH/m/fT3Xf/N62/VP51fNN9aH9N3+voeP//fBv2L/0/uz7IPqH/F/+f+16K/o/9j///8PtNf/+k/5X/+9BP8H/wPePtE//PS37wzg///1quB///px+f/GL//9udf5Orf//tA/Gf/+AVJS9JGr4rfEY7klClz1XnVzmrbZBiw6+WV/cm9fIra50cKIKXcFZsfQWUw4ueLkfEWZWhc49djLnTsHmCvPclkZfBqGsunpyYlUPdqlOaanm1GYJ0QDYiP4vIz62+ONehthcWgNiEWa4Q4I208ayPhP8naI+DAU4Wk1CLpNK3BYsMiCHJz272e8V8+ttmGOF1/MnjfsNJNQL3nwzPEdoLTjaiSh7G7fCv/jsn7azxptTiDQThl5mF6H44MUURacJmXfdy09e72z0hamiLd2O0CZemwK7LzNL4Pkl8gmmdXak2xpROmgWshNVn/lwvSN4sQH+ucRMQVc72UQH+ams9ZPahmRA51EV32w9HXtck6rxdkLyN7ttBjcgtgs3NUH9LM0Y3HrExLzM+S4GqO9+me1XUuC/Xq6MxZskeBnod3/M+3jDiboosng91pTK9juAZkGNnXv7N3QuqDHFgM+Z7dB6J84VFqN4CCAaqvICGE+XZGjX1u7fPJv8sTxst6XQnEUyVV04Vt50wLiIlOwDvf4o9L1v3N0gMfHyr+TTpHcdRXQrUL8pZmbcq6M00+dYmGDwsdEbyLIFPgpmg4q56a72QaKtUVD5OSSfsRvF8xW6PN4JZjpZ/HaSBa+wXG65yPrZ94og8JQ7++72SHjbyRQhhmHqJqPgbyVf+jw6rft8ErE7+fIrhgBklGGnbVBIR+yd7Q0nuFMhNha/bRhhm6nIIQpTX7shYBxVpLI/RHjwqzddOxWyVwkdu9C7u5T4ativq1mq7EQJw1/gmVKJpceFhrJGdwkJL907P+lDE5M6GqtExvwio/oU3d8rRJjzCiNuBLld4D+hd146cai3JCt0N37Zg48XQ+D3HGyeecPwoMpCpsd1lq7OwnFSvKvqmvfLdf0zXJOLwvJW4g3yIBbvTHk2v6gjfL/hu8I7raXaghAQ0OlfDlXZ95FdHEH+tZbU9lJuNoM55V3xue+qjxiL809wjT9W8zkfYEe6HFElqlooll4Y3OU74mYtzNTH4WOnqNSzLLJ/KD34e5kCyeD4HFVU+fOOF1bMFSAEOsfJ/GylV2OuwRBu1hGBoJGVf/JrZIoNt4M9cvKBhvXyp4qYsgsmmIBfdd5g0IDNRX030pOQ2LwkT7vh6ws9xMHvtxd65H9c4N0GtWVXVk2BbYAVG36AElf61/DbaGhJwurPO8IQ7U8q0IbnGyNCUrH/oM8ATc+3I6yTAYL2i5vqgu/Zb1Ihn/qBmnIjZWU22DfrdyRmbuQ6HldZ7wFghBlS41m+lV2vSwJBaOO2E6XvZNrtIX7+A64PhFYrFuYqjV7ZaQWQyRJnH+ClOd3UAnZNF9mKfBDjtjJPgIxL40m9SEXxixftV1J4qlgo2QqbLatElFPM8MZTX0x+kGsDbaatCgQw3KOde4sQi/LzaY4BUcD5cOeFWIMcrCNAonOcPOubzZv7pzJsIhpJJ93LhnAXVJ4fLMsyZnkCl9O9J4z5k8Qttzo3bOBbyD5Ai34GF23CGhaq2UFyY/QMpr3gTptguIoY8YK2bY00BYNNGrBPjJMtJCExJshkYrFvP/jBDQ/R7TXkXElaDeFVgfZ7a4b2Uyr9jaIjksD5yKj3v7qh1l2/8YeYsiSf3AxD58fkgS+9i4JJLySFKISOGydEsB3PhP/tf21uz8PjOrYM19YNHBSI7NHVsAsNkfPaUiR+rKX5mvuuz3WbinYYAobgGSqSbQk1IGRBbYuVlfx0VenB3pTsyXF6VgJDo2FLM1grKvNvbUnNHhBsLORKDec9tppJxrkDfCV4S1m9lWPle8HQJQvKLtxLFChIoc7Tq6mJR228005Tc9nU7oK5dQDznO2R7Juwc89NGEpOru8M+zpAPyXHaMCMbKfMQuFN3pmgWk/c0OPoDzkAkYM2YzHUuhLTTobM8Y6ge1SLVv7vZ0VD14Gx4YicYbjhD3pvHMdZrRPFUuyiJiZZ6knPRGefcJsYVnm6VkVRoQZutspUflJBkh2vsADtXzY68rHTU44JPpeN75Wak+ciMXn6IMoRpczBTQj3/7Lvq+HZs2e9ciNb9quVIWPgXylxIHuX4234WxSyklYBrT6jWZ5S3O1bza/ZX/Vk8dSVEtC/0sv3RkpC7JXHI9NMV8PJ28wR7R9EmcVA67RRz9v9YzDQ0Rozz5yldkuI23XO8lPOI4Df5RFb49EIqcoVQmCNwJj6ZOwjK1ftWjKvyUQnrGS+bt83nJQWlWlWG2dk+ZlsBCrTS+QqhzX2ouQ02e7dS3LzYKTIdUsY9DojfHqkmYSmLkpeoL6jxO2ja9qFcNx9wVnFZpgPbk0D98qVQ9ld5Wj07Xl8+g++6aFm1uYxrllXEfH+ttIeYwZSayZjggnt3PSZZ2KG4oqrdCJUmr6BKtWbT7ej863pI+crN2kP2qxpyCDTlodYb1ji96pReJAMBk480RrhvW2U99/jOlUTVKOMQTksN3ACbg/QF67p4X8xIbj8N9u25sRx6xoIyDOB3dSnplvaPbLuncfT54q0WzqMidH5olnpGOZMiFi+GThWVo4D6WSQFkcZgCyyIxMGsffSVULM3OALggos9IDyMyskt8DzWVzP1k4uXE1Zz2kcAG8kDkG776X3+uw5zYvB7WHxsXAAGmGNwnyaa4jT4eaLK1QD0T8nPYQLtL5KNqp+MusQKVNbMqHFSqeDXqB/tcaFZemhv1fvhMMuLy9HbbvT3pMga+u044Dq0lrJVQZk+qpR3yuoy+PX0nwnZAodzss77WKk1xRmO8lwWuVN+30WSu48TotTit3FxVVWWZwf1CvTrfMvlLLM9GMAsTZeSkbcAU8kgE70BwABgPzpxHyqkd4KCXJR4i+AaG80wrRjgT20BnXkm3R8hhR3hP2fxNzPdO9oDj6GFOKQakpZV+FHOBznhv7yjXcX6g2S7d7tftTojnCaKCU/oLpDlADY9tP0QnEthaLowbT8AL0CbV1bUMwE1cGVXdG7VqwHryq/9Nbfxt8UsHbOYhnIGp3V29LzE1uoWgaNe6b2KuZYycB811flK1ixziHbt1T0mqeJ7jyoBtzOOhUaRTXsrPpsVVWP+bX4lEtAmCCC+PhwvtwUZraGotb28ZZrp2Upx6z6V2J2T9Q+/9nMObZkRk5X0cFHkGQQx6MnXLsMLmdFQ6PrLPpDTxB5wN4+NMb3x6uBLqwuKOpaRQ/KSL53mjXKxB1atYW3WgeVYXrmI1ucKK498iPoJJO5bLeizt+1nNoBZW3RbjF9+We+a3eTP6Z/6HQusJEBlfZV4E97tUDSurHlaaxBfPwGLQqHz5rIPNISzJ+kCYCFPz6te049yb4MS0FVdfB5DFSZDFZg3j+8NAl+R2o8jofC3Ool5hRQ2Do36ukrgfI/ZYj8xCbE4xAKRMUgFGJqRVe0kMlxsmnD4ecbj3U7RiFBKHF3JumppgOv9H/l3YfSwe7P9HMTUpaW7Wlsk93iZIeVMfj5yVQijiFOHiHbiwMsHtJYOsiE1CsUWA+Fib53vPjJw/Ml7uUtJLVX6Nl9EMbA4clzor6aCTBI1i+4qrcF2Te0mJJ9p6mwjNkcEWOqePUd6K2G3cScKgmX5mcu9XdUziKCX4vWe9Eyym8q+uCd1O7U0IJoGRz7LkzqyxGc/jSaVNgUhZHIxgeTCHITn5xTNAF5drlzLroAvLAW5cfEB57GGVGRMmbeCxVYXcUAHjF8eTzOOkg2tQgWTEHuglMC75DRwDQGjZc0Lo8QE3h8Ek0Cd4Z3wbtmsB1uOzj4yfq5Ex2d9fMCTyVNLHahIk3TEobNAiehiP9A7z5VZhP9nXu/lqoux/vRbp4Evm9JlLSd4EyMLZMefIh89wN3OUXa2PolC4DQNsUnutEnS3TM2oQLOKRo+7niAQXq5JZ5iUeXRs4Zv5Ai2jO1YQZeJQdf3ddtYCFChTtiqT7cRnsDTeIupOLR190Vv8YO5Jd+IvXzJOCtPA+/SW5zJMad4ShktSV2peprKYzNoqp16tmFm00msPlWDEHCyncKp4f4g9j9OCh0pIvSAzp9E5iQaLzPo6feOr/DOw04HTsAAl9cDDHDwiV8Gap7+Lnrm6jmYEuANZbY0+LJDOcedyZr45AdPf2IwyE7nV4UAYkoiFAeReybQx4/SqORfBo8/7XCNrEYtZW0AM9wihhsnkkiRXobwYYGlXGdWtJhnQBxI22l49e+K+ouc8JJq6MXei0p9JLGx0ch/3OTeUSd2vbiZizXSwnJ+mWVF6NHO7doHCN5xyVLQgdROntoGB5bsrB6eo+hml655izUix5+haHcUna/ynpojgSFZXIy8KUqBJ+HmGd+PAFYje3EDs0F3YWdmUAg56zI3/6T2v/zmolnTDAqy1mvOKQiTIQFUbkh7UHtOr1dTaFNzX5vwmPLWW0iRI8x84TeNgCO1yIZviirfvl7I+OWgez571iiiuwI2l2WOar+D3yQgCAI1/WanrywLMNIJMrat+F1LRKcTWZOj9ov9BAKywWk7HhsB3SQ0itJv2b2kjjjjDB3THnvNYjFKWw3KUonduh1mJGJV2hsHO9shXQPgtBmhPwzwLsE9vd1KZvDG+5FgN1UsPDo4Q7GmKMUF6Apf7tbsRnf57V0aJFRKfHdPswD8GqLg5E+Or2747gpy8tQhI9ZqGowJ6100dZg5yScPvIta7mgo3nElLa6/ymSUzwhKaqwn6dZMYBGorXQfhjPORsmq1KxKOt2TfiXmcwCr6iATYSgQbzGYeZ21kr3XC7IYmw5HmzY4tGh/VTr0ztewbzDLVwJSXX+xy7rilBHfBjVSjdQGn6JgCm7ld+oi6DHGs/AtBPXJm9mmHo7ER86ZAybLC1/8mlzs49Xzpuv0sBR8Jk1VoRk3e06Pb1qzw4sGAqKuWGPTJkStgybqavOcIy03IkEPWqct0kUy5+3crlQeR5uvzB6vp3k9rCaI7zihx+WQKkTPaClqbgF2e0sdGbmo1R6/r8VOKO6y7vb75+cDeTc6ms7I4xtAWGRfUvyQOR5PKdCK7ATgmzmQ3qmII0oyaAO25Fz6F/522hlEPGe1wBeorRkqy/raQAbwOnevW8BUt6uGRAvmtC8y8Q3o/GVStm7AIrC537NsZb9jhOjj5VBBu6mn34L1vW1ktI1zpHrdEvplqX1m6eb80DqV11hOYGqCA2oiSVwiL/gJ4Obt8sj9yKUfuSkGWaFxLgRKtp/FGd0l07Eq+V+xqnORXQfxugIfk9AEvLzfHiR1gU7VK6uJt/0fvyeSilltRv/7bWkj/3HCWmczEbkKQgmFGryBRcTSL/pbmlAluiR6v3Oyzc1zRgjfu1Qvljg9GHONkdr2m7UhDeHT3FOWl7cDb9Lj6cz540WBlKd84+0vcU+xFD55NvGFn40bfhP+bKcDmpE8WTNB2MRFHa40IBN5BhZhRnZjlgdO39FM/tapFv+batcpWcT3deAWlp+ze+SQkXTQgOGxF7Po9lO3jXqGgfyRKPI/kV+mfgMsVnOqJFZEiesOcWwMYrK9uimy5tSS7odo2Ei9D5DsmotKYKHPcceQJVMx96c+vBlHGXe4oMOPSxmlny1qN5y4G9JNNhBwl+FAuchiAenDUg7ufLWmH5HEuFa+8HbgBYW9WlfN9vd+aR6FPS5OjofAL6juDiZuWIYNoJZaJBA2W0Mjjh29Y1ZFsgFzw/lDV+u5QVrwf7l65aL7iaclteAGwVlcp7xKlfJsPizpBKKJraAo8KAJ7yMPzORiFAxCP6RYVrUTXml+N537J58D15tAtJKGlP1feCBiHp3bdPJ8TjC8GzQcyMdCEy4fXKjtMiZf/3gi5eItR7AeYfFMeNetBvGOrLXS/ayfnHgCo+bX0ju1xSUx2h8eEP0f90zsgv7vVxACCeEnO27Q0rGoAxm4BEvxV/VCn++16jWvQpCI8IhnUjgogdeHmSuK/iyQ6h3WseAqQftqLKTeAvsWTNrkCLbPnFWDwSbSprAhNiq0MyvyoxbQw9bdqV5jgiYjuRpXDbvVjAFmYLGBa+SRBl7aNQtiK9PR/LcjILUX38VIrowVmKvhGwgoYDrzf9p9ZV0CgE100Zr4kE7NDXdL9ZnNDFdaX/5tGdbK0s8ER0pX8SX++Xwqka+blkCDzOQjKgEQxTisCcsdmOMPT0wICifCeTSOk6f50gYAqBE4DJ6+6Xw0OLcA8cA2yzMSFKz29fWWBbCJvlqvT0pT1nI/B7uhQZQwXgXDabP5yNP3CAi2ghtKcYNe3Onp1BzP17XXUgivCV2WfYvLeE095wmvbQpn7mlkcWTgnoUO5utE+CkLd7xdhA4iStrZ9qh8N3B3KG8Ivx0uc3xKB1O/r7jPovahiQt7d9FMaJMuMOknVfIt0+bQG5cCtZwWDqw6kANcwLxrYh3bLM3FxkT+3OIST+n/godioBDEepJ+TzASjzJRfrFxqgJlYEAVSNWpptkrpZ1rcUvaYziCTuMc7zzqpnNzphkO8Nwq7Y0G9kniLY++VPIVh2Ip/NxOfGUo7UM5E86f2SZhHuHz1wGqTPfMfUzKPWfLIFlyMOSDQniPVzD1HKfpshLc0Q09XPKRAdGEaFvFWBzoEBdyzz6Q+VMHWiPIdLl0COswRk4c5feQbkNkt1zJ6XrcaBDhMjMciyFJjX23g776+UZhPfL2TEk/UHLZKk7xRwWGTlI2YsRCqfnyArIb3O+sV/waG7+YtNeWy9I4dKUO4RF5CpFUD8SJ6djqniu9mqxkKCQhjYc0A1KhyWBkhV4+uvkpgYHGpfWqANo5bn2+3LFKzCcWmn8PjyXG1qRDkUSwnS6/477dZiqU18FGgYNHiFc6p7hd+wRzsG5O8y7fSSbEizpgVg3xq2pj/L9qMNAsAx/edfXn0BhGVS13aZrL9OWTSWytxQIHauYRTliJEE7N5NuK23aHsNYUNTPsoclM9yiYJf/xDXfM+RfU8Vc/4Xgm2zOTxTNBmK7hJGk0noxPAUXwsRuACHH/8qVauNPCu7A2wLgNON/oDX7Pbfmjs1B2TWW4L45nlNU7DFsQzMxF8O87Beu543qhj5rcNjaqe3TpNR7uSRA4zah/cgJ7GrQSmS4su94oqhliKgEUNXeZtqew34Tv1jjDet+cdDSREg6kAvj2kpb2jY6h0fsJGSubyn3FQ2NQ7Dsl0FDwswdXDP5MEirv2VEE6N94icD4quuu50dW63i0jy60iSqhCPRcR4L5yS+3Jk1uLgL/xH7buKkR6OREc0m+9e1xb9Uj6z1obkpbIdHLOcXs8mPpDM3yFioBWr5zCBxk+GNP5Hpw3IkFELxp6uvStI0OUxjxsey5dHotFP0IJ0k/xarjrkYHzRbDGYUDhTvjFXVYMDKOR/Sn88FsmR53Qo7CAtD1lXmz5l/w6/TtdiHlo+E7P5kHzGSr3AF1xDKVGyZ1yZeKVl/3TedE0iPsiLn3PBGtr2XreSag5lV745iMY2WaxuqxBO7VkrHdrKTWs22Uq/fx96sih9ANtn4gnjoD5DAbvW054ZvG5vKj8fxvvcrommim6qLNBVPA1h7yn6UgffThVhT5h4wskc88YuSbT1xwEV7+tTElZUl92+LhfPui3pagiWWdkwey72bpLC0bQbLn+lLbwmdoa4nujyr8foKM4zUTEk0Wbq5yWoSEr4tZlZqwtCZ90p0N5Y/CTMdg/6uEJ8OWYaDZx7LyEYKNu9ipyPioon6MEMEO3aTWXNaMv8r5Yqv86W/AfLPJLfmB1Z8MUR/rdtNa9Cz0gfy51MZ/m3TtP3WcjUh8XLSvqCAefj3mQ0fDXCV/pnLcyhli8exaJAkvyrJfU6P9ofvUY1YAKCzPCkGhq6xPLhUcZ0sEKqTCCybexr1QIOV8p8mhoKt3IFpdDeyAqEhfTvOfBcH1ti/KX6o+MBMQ4puqZnk1wGsXoS7SZ+l/zjVoyJxcNJObTSEotdsPgVHU3sWwWuSrVTsSEjBqI3uWuXceEtnSN2FRQ81Xsj3z3IQURaVNykY/4R1rudPmP6NHNeEelCYk1uDicmqqKTABzkx6k+0142TKfWJx5zQLJYea3VjefTlhWJ7h0Buyw1Ovlo18anaQHeihJKKLWpSFnoJPAhen2/xVOnZBhvaVyALpxvm/6FfEtmv7xu6LDTy74OKOdVllZVtos8m6LK2f1njUZVBUfnAEi+Eyw3YLPgv3ADLaCvmXT3qNgFgwOKBIGr42a2FBhH9sYKwzO0GfhixaNKmPRj8zcHj3uLTamfsirz88vM9bAQwz25t/rv0Cc2OoAdyp+LO4O3ZwiQMbQQMp10AeobdF3eQ7Yh72gKyJA551j65d1QkHOM7b6pLw3j5G0qjPeEZMpJtnEQPn6rSrsH+aZj/AZmkXAvWphIni/aqq1QmVUDaWFZppG+PZ93Bv7OkIkfEvz0J1b9j9avHVn7pWNvMkfoSuEwEkrpNT2vnse3g3b6f2SgKg0A+0jgMW0Zc+/pMEqi4bgBRkYzGo0srhksglqAI9PHC98Qv/YZg849sz0N6zF87yn+X3hXjZrjR5Fdtb9UlZVuwMqwkZxGjGGIrW4VU5eQAooPmv68ARnxmXp54ffrOIw2rQr9LOWoOf0vW1bi0Y1S8CWagKrrf4jAZ93h4iSTmP87P83nvHXbTz6bYwlkTmRrEb4d1lfY4KqclKmcv/vqt2aukbBwIVu64onhI5fvfVdhax4eOJhblBkX0zukL0voTXyRXB2Pcje7wjVZVHJTrCbbwR4sLZApcIwb3bZ7gBVP+C4eattIDVBx+4WTloJy6XMCe0adxEcEnpf4jGV7lpWpN7lmtuftVjNwzARtG9s2p92VQdwtAYzX4ksnvGVRWyaRQljqMvSiWLqpTCN5qCHpTB/viHncWXUkcphLtY5C/0Ls4KxiIgtDzOWnzwj0ePrgTDqB3BCxrzi2roEibsGcT6HsqftFTKImKFQaw2J4duGaUXnkjU/yjFADxOaQkxXAqHvtscB96g5uzubh+tpr53Q0x6p6Vu2Y0LJzCbvxq3cvK2EqCqU3cb++2xPGu7r24qHEedspqh2fJmUtjTmaapozkMN9c04e6sjyvn5y/SW/asswhcAnx5hbiSwadoKEFYY3VqZ4B99PXJnsmgPmfA60aqH9eWH6pzinMG7XMVEhNBfsXwbeEtIHUph/iYqe7WdMewpuMDL7ecVlfpdEAnDirCVeq/IrTLXsOAqncEtXAZSXMtxNZKU06ZJgLsQWw0w4+pBZFjLxArqazs3Xz1I2DuGa1f/7KRLAmmKtf0tCi+SdvqWt78J/WhZpmE4H0bmEugaRHl8A3ug7eW3eHlcGv0Ze78NqGIy1rLgGBRy8ENV3BLFor404L0+exBrkprysCwosauPwmVVhop9NjLlccb1vdEBie6KXeqz5DnUdzcLJIk4aMudNFLhar9VD3TPyBsm7z9BjIRI+pqNQiy3C5SK9h+Ah6lmdy2pkF4zsgpu15IZXFPuF8duqHU8ZdTrA/TbrrybbPCFrv8vvKWwE37GxvvrK3uJVJO/SBBeTvMbGZuZzwOyapYyhc626iQUNYZkR6IR6MpOIKT8y5i3L+GZOAYXNIpUvYNfSZRKNQ+hs+Glxa/3/gKGMp1hmwzd5EdH1tHYeBPMNNuFfZ2i61zL/Kb6jnQuQx4ufGE27P2C4nRMqYfl8jpH0X2TuUOqDm/kYjypZut1l67bBgzvxJbpHE0mJC6zmvdpSrYRo0mdkoVJifuZ+3j5zNf5D5NuLORvOsTMxgKSnZ5MzetxmFcmbX9Ja8LFeIJbcM26jjyWfuCKzf+yMEVlTRCow/jSkbWDmzxljkmtE084BdXJIeNg2/Hz97QT5dctmSpdL3qfOSNUzBOqCWu0GqLIxEAjPLhIO9y1ZugygYu4s5oxO/PsiFaCfwBQRlmQo74K5bYnsuqUJyCgXTFkkGIYKNLvzzErSvb7JzE3pCF08+zhLFj6cvGVGKzUnTviJCkkJ8Hs9qU0425QT0H4DQN7YgBWTgbjN3ROBXTNqrSL7yqz8NIsiIDNlJHLxydJQkxu4qaNq2h6GQZJfCtrrTLh0Ept2T25/ywbJhde9ABWl/M7O9lk66e9kTy8qq2xwXqz0w0dz/hzwDE1tdG+qpX8ZLh9/93jWzsL/15xgVVTZJnbzsOH56I0ENoog2XKXqQd+7XtsP87W+RjrH6N1ieQvXI5w4nh3SrQLjNMlthz/A0DL7wV3bITsmTkPoiiohe+Ikg3i5pIuT3XvUgsrhIVFrf6JWQtjs/RA/LFS3wkq1lzVtAR81vwm+jLa0euCWH0zLMflid3V+ZuLM7GfPvBYdzIUhU2JjUl62BPrai4uGGeLpluy+THwOefUpdI2E73eSfVF1d/DI/UvZgZD+/CpTsBXlF5L1cf4XAqbF5FHM2YqbxkyO0XvKnCjtbPmTkeu6mfYPlnl9uIrRZl1X7kb5k0uKzQg2lqxpYDbTVm+yIQXi2lSfRAkBf+xC1SYVsr2UnJ3Y3WB0xTON9BEFYea7ja/Vc6zxdTQIyOiQSTWVs13F0PjBi3kpTTBD3guFEboNBwlGcUGHtjjN03lddtV5mb0jzNzso/eqpZDYlzUEPwHvjo3UTixsCO6uF7Xyaq+oIFjJxFc+CKgsM5EMlfUMgwNJqZkFq4bY5icGnRdcXkeXjwQfmm5477EO08fF8b/ALSweMFHbQzdbtx3xUP30xYGaBfPzhNZ8TIIwo9gpk82f+qHao32pLqAg/euPVb5lqP/2iwfE3+7liybTrsZ+I/h7u/+Kao7yLfUEVHvDS8wI1KHitGMhz34n/CbU6vnLkJi87qeJyhlvhxkqSIa+NUwngb+87zstrO7HNX9ub6Yv9VsBhZwtAGnEdx/1yWKvrx7fnPL7Nxx1di/4h3TVwpzw+UetfrgOsa3Rq5vFOVZhSpvOGhMM8kr1NK9YJhs/aXqzT2+jx9ZviYRvhFypoe/2b3PQg2jcvXXS6wKh/1bQGNBcCbX4sfKxw+brV2xV7viVHxqfdPAIlHZogqF1grb9G8WNCSkqA2p8PRv4R5mELmNG2yoc7gySSzykDJk74kKcLZKOMTBWnftabtgOIqVdVX1vKRu7vHlvbKQNFM2mVjSfSavFslsSkjMY6Rpv+HXjs1GJuE+oxQO4VYwzHLSaXW7950BpAMUsgdyq5bkNz/CFEfxjjEivRUYq6MSvWpDWJtxffeF9vQAmwcsQ34VRLK3293pmORJcqMkx9HwfHd60KvwyuNHjxq4sge7UPEhoPyjk1+OfKcVmh1fVkGMkP7A3HF4gAWw/uq5TVdCI6W/aBbvsNIw3WGJ19cIieQbwIHRq1QtBrXxchH6YdjJYDGk/D4z8VoJH41JdMnjMj6EI1MCjDaJRecmcm/ROCM6+7iCVl9eoNRJKQ1204Cr90b7dqWwxIGFkiZT4k+lBDxugYr4BwebUzNjCpe8LEhPhg61+xahQ2Qbzd3C25nr4SZOP8FtS70rnjv4m0EFF1MS5avO0opSfmIbulx+cOpC11nbJTuBxgvmAIWKYXax+12EpgKewt3V889o2wPUiKc8y5SpKE62Qo5cjg1zhyAO97GQHoqsdx+ZiBHON0TTvjeJkPr7LV1olruxcVuwdPpAJysy79lORDs8e6dB/8Eg97TDUKPbJuac0zhASaKnFC0ZSemFPmA0xhVommC7+a/q1+Cfmsb3ZopnzxbjQpKyGYpQN0q3LkJ/k7nDfFyF08oJQQYxoysP9eWiK3Z9dDDzPuA2u5CijbLb6uS11jA2hbyNs+2qy4GUh/zEZczavsCb12dxSLN5BtdfzmSqjogwTYohKaqKKh2aEWYGajxAlvomPjOdP/F+FhmfzV4GrtcfgUmgN3HXJEoEpu29TTPEW9eKpRE25ZEBzy8Q3wROTb4Ms8qEtL2GxC/3kwR/QQGxgKevfrRHQ3M6Sb9HxzAp9WRPgdmoSg/Ud6AMoHqzXmpcZAZaLpg/CU68tivmyS+jN9rMdRRT/DtCBc+c3fOpzCjczrQsrKT/tzmMPKepFvK8yoCdP2OBs5KOzqRLBDYQ3PRwGNYcATAnR5DjdsVSEeSp99yl1iJKBjwjumqr5EM9ECl4DE4fgvhn/gR8eGicXBZsVwVlXUqYW3Nc4xKjfLapPwPmG5l5LAozfQnpYd4plnTwAnqpYdAzInXo2AQFu3lthJNuMmjTxe1jFYXsuLGF8LvKNoaYwKO6/U+yKBbuiv6xwfuG0P+el7UuaShiBg7qk+xqYUNID3JEPO8M1wt6HUYUI4/2cFVgCaA2Vi3jpNxMP6l5PGcipD504AAvQ2858keZFWmHCLL32WD16e+ap8uwwFCwLfevqxNPSBlzr+wSDxDpO1VkTD626uajHo2HmrBfIpvOnueUlX17TJsVUmQFjItCwkv5RPPEyeiSZu+l309aKja0MxdKLwG97Q6tUQN128FbJF7JiG97wb1L94J899nvqoAwtW3f6/uWTKcEehJalq+HQ+c9bKCGRgkeEAF8kW9lF5Lj6Sx/mFf5iAGqnpyx7+HJxjSq+V5o+rXtivJIIWnbFJHrgTaL1w5augMFa9WQf1/EQE2KfHMUAe9tAA1Q4xmkW9kgAc0SSiqj+MhewmcPPJxRfP4bv1AGqSmj/g4RDXIiMBTy1U5kc2pg97iU9JPcgO3nB0leHKWu8QMg37dIKfdT4WP24zeinoWkKDCJJ6COzyNpB/A+JdOANgiV5EeCLrkuz/H0f0dVr4s8ljZYA7pNTDTTBZb7AygkYrEAOyKw+85Iv0h7R873E5UgphdrIgCDOiSowXuP/k4ySx/zBuFVsxEaonHQRi5UzVpSNXjRc4OCozLz4+F7Bq7E6M63FGwx/3+XkYQwjDaItczjqWamTe5hGwh1i8YZfB5WtlFGykVlTwmLKUvKUARxYAoCFGMWI2dVtZkqKbxzT7Si/tgtI9EQJw6gRx1rYigFnOnt5YlJrW40X1MgY9ltjKbD+B85GataEGdDo24KBASJaef6PfJbLw9qR81Gd0qoff1zWS82qtn2gzXFMxsMTWCOu7F1go/QsUlQUfQnKVlFRKSZor2SuWNaf6CHToLa6i9igxJKniMYKi4OYhW5UsMCw1P63xWcw8uvkmOGKTCDk6Fp5sV/S2b8SF/cbZ+nY/2Thihj3FzYxjHXRnxSCKtRgQaK/7vO2QkrifgO0fcDeZ17kf4063r99fCWGJUmNLi5BrDFHsQlBFX6tHNKpHKwm/fW5cbwegmTcgCLLzLpzq40cz/YPuufmC47uAWmAnjqY64W84+ASeyjSDCV6BjIjYLezZ7ohEHwPBDIJe25m/s/EdWn0LhNX7v1bWUCbVyMl2HzjOWTHhJ8+YJG6FFO3Fwyk3YPXDVoM+RAPoDt2CW5DuTmJ7xfe3gbgkLUuEtwgcnHO5tOeAjfbSx4XFHtw7thVPxOeCzROZOW5N4nI2ecaUTQrfPBiY5ocnwVoO/NGKTQl34lZTiZXdDlln3b8jxXXSSxHL2myNlbapNNOfIOfXQMPGc6XfPbYnk0pMuBvE5Sd8L5sIMow9BBz+Juy8maJqHwlmayRZhJK3a8LgzxMIfrzuh5nzEokthuGe3Oh3bQTf8T7t/9FuVRJZrZVG+qx5Q8KWwRsGIJ9fjfcTsGq3AErChJqPAsdVwsSA8guYiABYUU6eORkuGxfOlzIgL+aNoI/bc1b/IZYLdxjDUDpqEYP4u1Lw3lV+NpdcPYQALfF4bqh/PxxQzXWiiYqFT7ckBjeoluGPBI59eirxM+j3sIuYwZcxfPsmjHnVC9lcHkNzzdl28rcr+dz/PNhQLsosvp6JXIj1eIWZedbRIIb8TbPB8YpfFbQiSy603sc7Wa1JqMXk9Z2P1cmqyN9dVMlp7fZW2XyglAVCfqpuQHdmDxxPWbSyiSnmGwyjrm36arJOs/KikPHYL10QtUcs9y2gtIXnvP/geY4HxJ4fHlI8cAScmcW/ubwHaxk0esALOglZ2WLKoDAKtrfi8Q0B20XybZle2DpC7yT59q7VL/ODQEUy9BiBwvC3VKCluurAxBxn0EUBZve1Pk9odtnafhdOxQhCJ/yRL5jU9E9sil7v2HCCFRZRBKwb/C/sa5sqlI4RUjTetSu34soAhKmNjhb6QoLVoR0+Zk+FxdZhO44Uez8GyQk1bYWhbxObSk5GKmFq998YY/0pW3XyLIGmXLl0QJtRFL4g8Onkw2PJHewp55FUDdP51O7slwGiICNcg7sFdhKY7urxMdsNAhbTX2YoNly/3mNQNY/CPEGzaCwlILg1W4UBwTFBsacvNRxL9NdlIIjRcBHLiCy817DdU9e9TcrOCUoTW43Ba8fbgAdmhf5nNNDNbZUqiFzYVpfZsFNTXE9v+RSc0hCK5jcaBpRH0oCpXoyfs+S6CmTS+eCGW1GrRQkICEjmpUmeD7pwETBXy7LdXhC+vHJOPJ2lOuSFcPhx3dzJpJPoJJ+1WhYmusTdHf1LoNyLGPCcWNvk1TpRcRhh8ve0a6N8iFM255gwLHSpCOGtPzGSOv12nCAYBF1YLGG+pk251IHj0eos4PHf0bboUHAVbDLnE4uwe1TbKrelm1AjtBZ2U13+fmAi2QoOS2WsnwP1HkLW++UJ7rQzApn+R/FaYSydoUxBjJDoBLHqdGu9sawuq2WeLfFs+REtfdOYu/uoVGkGk4pcWNYqDF5gqanuY3PGMwb8htyoGOyiwbCIpshs2K8Ya9Haq0gB0EPk7umewtJQ0yYbOAbZ2BAcavs1UAGvQlRrLq5WvI/Q93ePokrZgJgHVeAuK+kFmTXvqLDxmPH5AluBM7Rz5FUe7p03gJmGniG51i7zVNJQ5xAdX9UKiLn1SgygRmjPJGqWcTlvzIItZm/mn93sngcmCTiUq9K/gsp/7L9J0zIusDYppo4QaNXTKPntn/Qt7myixSS9CSOlicImX+ruiXEjMJTrt6cyZHKwlzT1wZ9P9OHaQcDL/5MLcLu9/lKnhDgBE+snNf2RNUrNYSjiAms8nOovEmaBxHXMKgN3+mvrLDdKdM6rm7n2Qn1MrHZmiUrM6WoLaALj2u/Y5mB+amdyzCr0FsGU1mhwYHNjXdCooG0619T3JML4vjVOCmIkDVoayDH3JcdNYRImkCa/6gEmmhQsm9ObutfheIXJubOrxCyaEnuXW02mp40tLxmm1CA+XovglbmwVZaAjrToVUDpVg4F/mGz/41DBm7Y6aKAXNr6sItBZvFTMzaTYH4SYi6LhXDK5Lil1V0EQwLIfilwCt6xvCMmipVDekBvvbdcP+9rR/aYs91YhjDH92+9Aj93Zm04vFJgGahiQRb+doP26is9u7HU30f9gxZYxjygHWo7VErdtzKF2TJ19a9mwtLIQXfjiP6skEbgdpruVqCP8evtKfRv+LQbI01r/vGLoH/nQawDs8cheAocT5r0BN8GP+3IVSfm9VmcXqfB8cPuPN7xSlQq6AgR1krlJl1DCac6U/4xj7fnOlCbhg6Z6q2xPvurzCcZZfjKj0FrTcUdsGlwKw1d/qDiTqOarqH+8S4Bac9r08cvlJRC/BDd94oyYXe5K9WoSBRzuPaJBKL/ncLGyDl8bGj3XU9U3Kyc8JkZrIQqkXACOXc+WuE9iX2fFIWR4Zxr1fatuZyuQxYhvs7AhFpcGk6jHNMWOH3bqOQ0iLPBdupYK8Mrl9QkiH9QPp0VtDxqCiUU0sE4bglnoIXoSvkDsFrvDSaSzyDA6Z4K6WR6po88lB6DVnYv9lk305C+vSDgGG2DU36ZM+uyw//xgiR0fXSatuzaiMTtmV1Q3kurq923tF++4fGpxiG0HmhiAZyAC0R3e3emm3KgxBbZ2u5MziH/A3Pc8gzbunfcmxZyrsQ9VRNI7wDVr3535j5pV9VCzth1z3M7szNas8P0qlZ25/ALYhCv0k3gonsIgkM7MjELB7bOBdZEo4reXe410vMEUspCdQ8REsfogOA2V7g97HtnDFjmx1U3mX77GEUYM/7Ws01HXPmLBe8ICiNrmVUwRMZmL5CSg2u04zidt9o0UM34vaVbaJ0S1TFE3RQGER0ZmE15R5kxUAXIkMjxMisMA2uzrE9X252kZ4/pTIQcCjNsMHhRN/6Nla7myHy0XLvkGS29Q/zyJWHUu99eSCBZ0BW+JdcFN/53kjLiQwC+r+Zb4ZhnFfgZa5TllgKjJ77xn77zngfbk3oi0SJfnFGwR0kGXV9ch81q6+eR4CKE+4r267n81qe+5dlbOntWSFP6gCFgRn494jD3PX488fUkm+uOVMgncf5FIQTwxvraWMIgwOJSqEBoHQpoQqSGkbg0x1u5u1vIW8WpFCkRHG8Y1Vcf7FeWnTqGwGULT443AGzvrwR6iKzxg9EvZhXLtKfgLfqsuKaYLs/HJx5xE97Y7DZ0Un3WT/4kulv7xkA+i1jAPpp59R0LelWdK8bMhrD15rSnp2Dr5UxD9nUD6X6Xjmjd21XaPMcsE4QLQ7GSHn3IBcRQsqwhGn3k+0Lnloh6TQP6FOAs8b33ex8wH0Q7VR4OhNSnPvrPYBW1+WmWnzYfuAN1/78UCbV2dqh2HXRgsyH+OJ24PzL4p2Vi6JtmiWvfKa1plVAwA3WPMVRe5/F3mJfxdj+P+XCph9WP8QDcYpXETOeHlcjCGhgJlTqwwgucKBFr+84zwSoUiR3c40QcgF7M/Z3lM4LlC6RM1gF6+b6DhjfEoRVs1cETFn5ODQCexAk9ZdYICNSGimDF5PPTj03B7b25oEZ6nkgnla7j6zr7gWiTbDTvfdkaRB4pL/6QTtnx5dmzSh7oOI8Z4XUfgJEPLcqs+4gsLFFb1YFW9lCfaxH4fhJ9dXs1JNb8/vKQF3CEr2FFHL/vmxDOxzIqMd8mBlvwv+m065dtOkp06/QugzlwCwG88rpLNV8dM1IzlpdsejtEP9/QH6aEmirt070QDNR6AUDCnj/OvIJSO7PndE5Y4k/fIJ9aCtk2MMrEXouHJ1q7E6OdsUN8oZyUHLEde0pWfiUza+N6ILHuVTM9pnf6VymNXoBASJA6YMbyMJ8xr4vYnaiKviyXHO5GLAEyaNSXWQOWWGwWjbO/ePPzOGTXN3Fgeh5UwQbpKvqgezalZ7+eU5zIWEt9JdmA8+Jtr5rq66d4pWNf0vUWVg9/ffZs1hH3ZfF/SIyNjy2opnyxZdBZgGf/FEtGL1IgMnCuKGqoDzFw5aIHdVnQ1dI1q0CuBeczvyxLxFWMs3s4/fSI/NoygBdxaNuZU4Tf8ekZsjSBhLCp2i2KNNXd1cC2w0bjL6vXDies0EORPosB4nQBPpCTt/n/znJAINTEP3jeIybOIVpDPdSymDdjrk15vERejUvsLy/BhQc0+D9sPrR+/lHinX3XePsKZrHWLpGNtFK4fwrQJQFPLWfObFDLVVb2fSENelo4F07hWZljnWh+oWVas+YapHOoa3D6Dv42/ZjeSdRmilU1jcmUBD6MRSykZqucH4v7InS8WgRRNaQG3Zp5B+pMUv2DCHq3KrCS2fyU6s5dkNw6eziCOggsLWd2E2nwNR6bngIXZFyVGr6REICDQJkQ880gDtVv9muHwuDlAUjGoP+bpbAXrtH83GK8FEVunsakQIW8kZ8GVE73C3BeLSo0umE0PGUHlXRYRQ5Kdzg+Bn1WdUformdXqHx65jQ7eTElTLbNXVLYokncZhcg6lZe42ciiT6wXNt1784Il/eak9h63nVuuoYHfhJbR8ShDbT0blxwyflZo8Is0TGJN+fnl0P18arlZLCBBx3WiO4rdkh1vFe0XN1Jwr9HFxwU7Zs/dZGeF0KYtjKKZs4y4KOV98o6KwkB27bFBqPIy1RwOat2fn8ZetlqzsGpGNhoJs51/XFdK2hNGXpe6TwKo+etwLpXvzjT5HNo1CJTUd4IhxMo20aAJwzbu0Y/EaDQ9DN1GpcqWntIzD53/e32G+FlfLmKRPNzIog1+NhFBIlOekr9pHi4qSauo72Y53qFvIXekke9riQ9bVMFs7XxwQPSb1Wdr4f5LV8X1ptSvwKV0WTSTzNRTOj3DXUixfHBi265PN/m3x0wFWoTAYUaPBbYlZUx2C6U8tufE2E/JD6ulj6oRnnrzn/IP1IXcJpBAm3vataXZiE6P8fDVRXF9y0GHyCWQlk9Qnmroq5yDmc0DNOhzCaXHbc0xpZgiER4UmBj5zA7rTmZOWSCBOB9+zZWYRQTRVHupxRJYbdsA0TCxD2kolnOcHe4qfekf3QO1janhkBblPUxsq9Knhx3TsI11LIj8FgFOodbPsU6Z3rr1lDhJEsKaI5AvPRplXNhXClOBZdkGLUZsGa2x83Q9IJFNWhpj87dZuEwjTAvIuvcpEpAnvVkIY6jY2IabztQquAU5oM7DYVxe7wl8oFsJVjQw5wpqc8An3V/Usdvm8AdbJFYWNsDvxq6/1sCdSUsF3nOKKSD1UdNRdyyxU58fztySOaCKIOgrieta0hlnnz/msSAUeRoLWgRJWPfYyrxhhNkEaMlNWgcHHRwiw4AvTVGrRVIpX+9k4ubvlgnyeKk8Ud1uoOG45QjYneqF1cY/QloS0S8iGw8ijyOE+Onqh4RNX4ELxtXu5kfTHFvTpE5T//22TQ9DqMbPBsHp2TlDlH2ODWDRi8uRL7eRBrngxodmh3ZZejXoDZqfcv145kwqrbrd/YqeQJ99IXoru4Q1wRsFl5G6aaYFYDzrG0wc5X65RCNepkERonFbWe7sChWu0wuFmxA+GOpWWj8bVIUsP0VIVvmVtjGPj8xPVviQ8zHT6HMvIEWv/wfHEzoH1CxV9VjH/y7cMvKlFNr3NrTty1v7aK9vAiyPvMZkchHOeie4g08riu0qMGbxTI/yQO9QTI3/y4k7B25jZJBz7gXW0VIbehZp1m1MJykR16ISPto0vbhxlkyyYOzaAlXgCwWS1Hns2jYhZU4WBOm7kWhF8gJD5ZBf//jjHVs5+y+Z8b7fyDPXxWRMgGFyGjDoQ90owdRmila3DCgvJwHykDeWQs1ZVtvpgZcSzL60eVfJ54hbyWsNj6jxERc1vwluK0JuVliVGrlhVQw5hUvhxIhY4LMCzY7JHWonO1OzwbeEcD5DTiZ0UWKySeHEKHOssKue+qnwazlRHXrkCQCRT+NM8FSK9x3+31JHVXVsCILWpSeZmpCPJD9q9R++c1OyoeRw2YKnJP55ZSAvxzqUZ0lPfNB4axLmsjKOKHy66ZvKifr86+0/HnO5Y+WhmnSPOlhvV5yyNSHHWrYhj8bex96Zgc5NSSyhSFdr61D0Fjitp16ColdbkBebT/17w1CCoEkItQ17GvOSWVtxuNQ2zc3KHqF9sjPwp9BvCtYr7Pgtl1Uyxra13Rsi8AzEokaKP1n36ZoYL0b9qhvmoZ81b5wHlUDz/8DrFIjV4nGf+gv8liMttiG3U4TZCYMeX1bgpq+gHvNkij3aYz5RgRcG82ScrXKq2UEMarCWaYpWIYEsc516uMcWMWx1VDifg7Lndw9mIjrjny340JbnDj0FMPfK1lFToIexEHa8fnit/JUBV0PkCMvGS7044Oxb1XRgFFy5+7ctfEZQClI1d9Y0mbHfEz5K3Wmy8OkKKG1kuXYieJJbUpJig+Ek1vitLC/vihmuaDlae9uaE55CvuwjulEheB/ajY9YGwq1wc2/zBGTvUtT8K+welg2zPHhPdSusXEH+SbqvI/8oAJPgL3unA708RZSnp/WNGwgDvz/D9jgmiYK4z55DYk/0gD0TtSsvJO0oTXnsJ2lG0RM7xi970j3hc3cIhLU2tQTQ4XcNG2ZYgJyB/S9V5FJ4v3LqlW0R0EiYno5u7BNLtMa9nUBPNaA53DnPoNEb9ClBjAGITVC1rNiaatsH3AdXuPjjTSrdr8HbJBAGDWTf7feAc/SMW7ooi9zNS0jETjSL9r7eeMXVtedSkkT3zbuW5WQQarILSWDK3VxX5lGy6W9EXTakv2ScqbE3T/CdcyK5j75Ppc1qU8VJpaNcWhts/A0JMjCvBudyJHB15BCkx/2tLigcCavHBPzZkodcNX80q8/VWjH6V3Z8YSwFD4qug2Fgz8iPfsjcxIuQe9I0CTsWhDoYIVG4U07F6liBnQMrIPCI3/G6v9w6x2ubDfgf/3Bp0wNcktC7231aVaOzIfZ2iToS2BF4XGBQR6Zolgq+3OlilswS2MZF0X6nszdHmE99+0fUZ0in/1HRmxflkK03jWHqbFXbiwWRaqprrhco/zxKF6oZgJna3/EUhlP4C/SlpOW1ESMWfXZGHmGjPnT6lKb8HR6ei5BY+qdwqZ+iF8sNLqZgkYk2cV4U4kIubaMSEB+z9bn9WqwtqmzXbdw9VOB836rna4LRlA1jeCCyfa4cr5nj6BY+Uq0t74zqCFchEcmpy8mHKtmTm39zZyhZoqX1jWCFmzVz15jqcKdbPqdfCsWDXXFPlAY9X3jdMljSONks+BqLN9BmUOEBYFKxYpHDo7LYZKKnObcMAe3780o6F6N+wfgfmqVGbf/i2DSklDJo25wa44kShKCqL7nrnDSgUCnSCrQLJ4ENHZskHshvLnfYURNgfO+a4dcA6T6EOK/rHhHOMtcJYZKKRzUpOSNDlj2oF36w+wn4btzSMNywifT0ESeATp+2k6iyU9njGoo/4J/CigbOhYHigI/J0tcsMHm1nLIkXAW4vQRvxRdMIRY7Vo/yee3nuZ2oVqLhSg+cRp5cXSHO28Pf+CtnPOgkjF8sOkMktl4Su28XVnIcemouSi8SmJQqtxdO1+ht6H44kS7w6m8gnixZe9GpVpN3Qx+u/jrDdekLyo4UL8S0jWO4/9mSTV8J3i+DG2O3QBbt3v8rC+nqSzFgE0IhThVA3Vv4MtcdN6cyU9SMUFmQY+R0g+xYcC3kmILx6sxn3nCYJEPo8ESV1t+Pqtd88f82TFdObIonZctfDKi0JlT56G9shavy1MswLje4yzhv4ajl5+8qnXhGr7g7B4KteDVqrrNwVVcjj9elyvuaHHa8yr7vvBlv0nA9IFSEVdxdjIMygXWlB7CBp8efp5lckrx8Kv0uBOOxgCKo/6dv2NrpKxATbkxgJF3Mn2pkDAAC6U/w4AdnvKxZAM7YA4c7u4wCOLvHKG4xNWaGixGTs5pufSBEpKDc+th5iBxmYYCeQyrmC22Jhqw4FdSevBTPzEJEU0otLXebdMLTH0dpkZwR8ieh/bmGFrCBI24SKuSlomIn5VkJw3ZAFzyJUkmZfYlRFA28gyId0JqrAx7My9I+VGpR29JMu8vsB5EaGHOnoXvS3ia/m7oifFcI4FrQcjaYGFXwMEXCjlfoPCDd3frVYHk0VL7VvuG2i+Aa8AJLxL9KwuQDXnNwAXcuwujuQwHh7JQIQb6DmRKdwrNUXY4P3co5xtwxkG6jVb0K483laoYI7G6ajuJ/GXnzEE/H6PEt+vZ6gTc3I494WWsKiR3zcRW/iV5wc8HA343j8k0nDrdrGjOIy4FvWhrv7onmvT3Tnnus/ue9J9Sz/fGt+2KVsxdrptEG2O2AdbaZFORvh7d6C+4wRtgpAVrguDOY1/TOxqosnjaicuAiKQ5irSkw61ubfZSDdZgf/eJumvPpNqo74GJ506Uisd6kX/f9+trKc71Uxt7LZdmJhO90okzDQ4KiUoEDljracq1zhfwzMk5EeI3KfPuDixwBFIuVJtOMd+/kmws+3Wm+u3G9UChHifjNuTerKC/0lMSFT9XMgiID9e1GVBUL1fGFwPcYn3VeD/qcuSTJbREq2KmrdYC+mFOcw8Wy8ZuVHhqNNbXCgG5eEwa6dH2fQucg9dFywhYX/31YB51byTRXx0hU3CZE1T1xCiP7NpM8FfExYXuHC5SOxV9DLms48iKDaPE4zbLkDk1oOA9nWDffqvQdwu6XiMNsBmh1nbhAss7kddsfk5e6YQmtt0jzLEjaGExvUbdP2tPhrnO1BIfuaIDmgNzvfhHDRimDqbquq2Lr5f+cmESmyocJWu62XoFCRg5EsSZfQF1VqhTXD0VWbUALlI3N9mxp2xKTeKW6uCg3sBQ7rPT8vZ8Cs/UVn10y3nxP6sZN7JKq151KYzhKaCcRL/7DPF2/9neAxhPr0qLimu9u4/UNvyqsuq/n7qsXCEBSFXLWWS+HnRopmVT9tp4csIfWuLybiqNMTR4k0DNRL2DUAz7mKWrji1YMZs+zW7Vm0jbFq06oybq43HOJDyk3mzo5sWD0MfGctFJMv0o5whpCZ3wU7Ijo/7KHgjhhi1xa9Z6E5cnvGWVUvow8/HwmLJpgmDgM1s35mAvR02v0NbUmp8/lvIMMu7gOT+yJaawpHqjJ30u05tygUDII/zs6JV4TZ/rJj6cxZKasS0xXrUSZ7bPjLpRBgNlvDncWyyylB68Oj5nfRxGmUC1eq/ZtZecASnnq4eks7KO2MvkstQd6paIvfG7l+J+zYPeU8NlVrqzLF5i4w376eon/oQdkj8ozaCFVqoYMFim1NfvuPz6YuEwTD0KntPbLh9hc+B7g8CHY+pMlPLJzwVbW5AarNct+oGIaENAPw1ypzO+xBDvyFUfXDktSr78VA1FOtNCzC6aPT9o1MWT3HXtbxtuwUBW425K7kp9kdvKmorPDiJYFsKI8BMuB6nkZZSWt3hLLQVMuw1nYtYhY6efq4QP/BjJbTjQBrpQGMmp/XQe8czIM18BYA74yn+n1fZbbPJ0urDThn71teWiisr/NgOqi0SJwxTHPIpUboFTEQw9OPbtYmPAPLCDIKyoLkO87CZrgmdQ5k0/Rd3QaYZNjbez6oh6Ip1v9NkvoLumS3X5/fRyYRYW7nA0/09BjBYIQiW4FfrH6vkdH9817ZMKTb3Ge7vvVa9hxbN2p6236WRAdxjOvQ3OZvthX0QcjxCG+aXgEHjWiKosgizbevWJcgRzxx/KzGYK3uhyra0f/l/BB4saebharPRGlinzjZEave2fDmTh+iXGUGagEyS7VQCCKyqz6Td6cvjvNTFb8tFjrM55p3Ptrc1OMalYodpnpEL/NNidhBLCu6KXbMsJ31Lv94PiQpcS60wY0uJiFDNtlFcg/kx9O/HCfUSPD1vplu5XhZ+3qDEN06iLX8uAzyzAxAsRqez2nP+tCKAxN3aT/mvdbRBLM3Q6XOQRO94YtHlVVLglumM+znKlFJMzWouMj6EQNmCgCh9ZxIjPVOurgm/ISU+cMZPnCHbocIXF5hHcZze22Rt2L4Pw15wmDYiT3ynWine/3il8Eip+0YAl+W6wmA1toxdUZBHEgjHuiCzlbtZhk06Nw6BHr+I7eecYvAI4fnKYPnM0fnuYqXl3yyPQIxDesEwVSjr5djlgg/LNAV+B47VkcHXOtgzpH9ZbwIkcSnaneyhv0cxCR7VSFBAC/4vnsBbRFE13wB+deprCsBhJMamUQIx+d65zdYwnyuZ92M3NoNIodMdqwrt/RSmkFMBSm9se/pUvIJ2GM3HBI4xUCAlyAPuNdNWGoj+ZsB8Z3I+ymMJAOcNZe6nEQiBa6mQe1rlDlVr0tmWMab4rgozz9dKY4T9Uq3qxHd28pUkZvWTc0RhFqXtQwD9UJKpFzx8W1hsdkEBuQRf03+FwHY+T/+9zPhTiXQ7s17KVOsflWTPPmjWQEIQbnpCxf5y5V7yZWuF/gv28/RinajM9D1+dg//1AQxTX+IlvNop3YELs5Xic0gmJweDA7qVX37x7cBC3E0zmNXNCTdFu3CWmRkLmNxuGj3odmb4TvE3/2d25Ul58ZJitwYNniwqPGIYR3KUDE8PsgUMGWWN9JVplDbzCPBLgJiRRsZ8pdILbQgiAbgnTAi44GzTGQG0NjlZd3pIiZ3cleb6xQdEdvepATEUm5wuPoP8Sh5RmaOKbnqJ/eo52LkVQT/PxVW5ciy2r2s83FR10Cpqxo/u6Xa6ebqZfh5oeZ90e1VbSl8+/DgfsF5dRxVI03GYucqTLQzI038f1JbTZvB5xAhy3QPORU3yqXTPwa9JnN+AEz9Tbq87REfUoFxEyK76MZuRJrZiYensjgtOTuhGmoY/WYJ7///KfOdtbFNwJlBFMK/KHuVos7dGc2JJJ4Lx8u2KmQcRA5cJuwTIj+iQg6f6QCtPI0itXACJZ5IH+4rr8BF05fPD9pOL+89VcTHBOzoXfawm4Evk9IYDpwtQMeRu9WujqKgqVFhZddtBz7zGm2i5T3hc7fGyLSkmM6O+cGeuZ/1q7Zg2xOMonklEOMVh5elxj8Uh2jm7NIdLmtAXHF02SjcOLHyqEMuNl/v/s4wX4d2Vadjh3yDUx1ZJYi02A1qCzf7s8wMh5kGklveX38AHfsA/E6aR0m0edlqfBnQr3qMVIXSAdcoueXN0dO8PWpTUWXIfuQxX8bIyiJtUdAzhgtWOqC5pUvBvFzPN2Mdn8RVVDmCvjOKwrP7Rx5m1j58UxCQ2IH8oUgZmOyDnFJ5nEfJNs/iWDDtxcfK3OJWVDdeKZfrDhFtcEZG1HwU7wNAiXM8F6o+vcQEKmo6t2U60zZgneoe+GhCzhBi1PClwC4yaDcgU5eJ0Z2vAzAaoRph6G2X6Xzk123ubXIEgGjnsCDNEQ8EIJF6kjWkgZhDbTciVOUOGQqvSWv2wPWh7FyAoj+2M0u5cfrNGmL5WmLtOe5Zj3ZiwlbrpVbQxCW5/T5ltDlC5bUefKIdlwx/gJwa2tIB0uZkmWAqCOR/WZ3tNqtp85pZJUzQ81a40VcH7tkmUUgLEU6O7jFn9TpoNB4kqem9YnhKZPRTOw9RP1pkzXCw3/MB9gp6mvcnFHVTmtBqFfoJve1Xr71Jgeb3d85P/ZY5Yw2d4d3T/WOouf+OwHS2fdHuKRmONHl3nuBxUTcVm0bAq1pQ5Q6/HoZyzmLd3TgeDeZVtCAZbUg/k+DH1T7nWrqQX+b0IAQXWy5kMBebeeN8daKTevff0oZJcgiwIinB1uZPVse89Sx979AUNPaRDVwCpTQ/l/TU1r0AHlrYz1zf7DNX4UwYOr5rfVKWH/mgFnP0y9fSEMIsXBeIEaZFyEj2CoKs4AAD+8TKCw5uCovBV/+cQ/80j/ryf0nf/UE//4o5f/JPX9cofNEQAKyhvSmO09PE4i6Fsfayk58vN6oN67vBmLvIcB/sZvvD/fORU6ZkQXoZ2x051zhtH1+yu5cWmuEyV7rNx8m/VTVQ5C/Y2J44OeZBsWhtZVjDC767R1+0xBTrt8sdA+kYaBGy+X8kdoSl9xScbiv2IDccyVLFL1V6UoGMNvTk7ieTNu7kSJmvSwB6EgTqSlgs6J8TSRq8pgwreWjf2jonhqWnv4WOsECdJZ96DJWmk/I1YJCMCnjGaaGw9CqFLDQ2KFt4/s0Z+wVLeTh/iEo/bIair0oFBtjACwwKqoECtNcoXLDayn1iLt5vABYLZgskWEeG1eJ9mj29jYGJpdC7/1wqFq2Va0fzI+JsvPCXYAzc5wsklTFAKbQK2avWyUWCMuOlbO1FYTvukCkoLimk7OBtFgVLT0PAdsfH/n30zIpnvLRHXfp/vnhXq0NKaCIJ8tTNYnuIgkRUEd9sZ0rRZRfFevQF7Swflkzv9UVe1S8X+nITswmZcbR2RkjVMGA8joE0uFsjuHG3mHbWN1rv5KlHmOWwePeN14x4Qbi83zNziGoC7JWBF8Zh00W+WyCBZIkg079vC57B02oGJdXanWGHie2ROBDX0vYZwF3sYB+YIiJyoEl+hIaX2j3hChQXLZ97ESEyuoUvC0oPdoA8n0q9e/ueRLOVfqby5Y5B84CYkI0l9Y0bEKWElWDxnQ/8PcYi2hhE93nMTwNe0MfgSspPibkWIEhiggU2JWf12eJ/QVv8mKU9J/A/T98+e1NJklIJJ3/vHIc0a/rkzuNmFKDbDOz2EzatH6a6qLjk7+ROIbL1IzPzp58S46HpsFpcgFBS0pfIgpP1LuR1LHw+GXOQYBTfk89MBOdVvPgLPmLcpdIVzwIAykNg37JyhQjv+DoGnaEPCAPGKnOPY6AxC+quOtPElTbbDxIYtKVDt75TtFV8vMbxEv2foivroAN4hyIG2RXMvD0MdhpMLaQxTvVYXGJEK+ne7iuaxXus2QjwjKkj2So2MQe/1oaGfEC+HxkTqrV48zkTZ+ZNWYABlSl/HMYQRUmkUrxM9ih7WCy+8oaRO3vbn45vuhl5Cj/rSruMyx5KPq9GBFThpLbYUfYsbKwP3DscilKK2ZJTfpWsiJQ8gRXdymOjk8FlzLgrVQy+YeIl+m32jhh2cMj6qCCrIp+DO0njvHkP6Ax+ezfvIOc7BDaO5hQVA86kwau+05F8DDjjOEyJ7n75BKI0Et0h2H+WAUIBYtY79aA7jphQ4CgSDtH716govhRxKYL6QD0IqWHnfbTLGR/47l8KsbAcaYXza0UqQwmasLxOBMjsRQ7GeKu84PXZRIIn0rn2aHgmZBn3KG8xCME2RY3VRY3fWPJPe94RG0sRJmQ7zSO51We9UTvfgu/ip6N6GOj3vmAmUR91GWlm0X02jFE39wpSx1B2NPlCadcfmS1e+PzHIgnRvaixHm47YGF07Le4d+Is/8NqYI42njfEJZOu4C/9JtxizPpsZRlh6IhK/D2+I7nnm1sXN7v6sSgiGKRD8mj3KWsnop1kyzh3yB5roXnfJNuDi8k0iUHn+jHPs+TrZQmEQXGOmQqKI1kMFzRw0LJS9PkU6cnQT5vY997aYYNl9zjm8CAHwFs8eF1abihLCqKOBcmIB0ufgWgnB79zhCBVe2i5+TQE0OxpDRML+gJ+sMqulmUQafEUJx2FIrn9Q/Iox63hUhN4fB3ki4wox0sv6UW3t8gLHmvRTXSGDvobroLYozEOo++TfF1rXYPp/4ZKIyePLzk9yA/EWkxLOkOzGvCMGBzPco8f5RoAH9cFZulVmmo88NU/F0gmP5Crkkg6SRg57mPNaA0ZywiaX/Z+je3nG5+HpCK510lx+KXrtVVcQYGGw6FX3Ap5K1l5EAPSZLsIMHh+yIii6fOqge4x42pX9Bb2bOeK+rl3AdD8SYTaXcpuakKSXAmHjcaR+EX95sAC3Y5sjxRFE+dL0rnWp694OoGiWEUBFxV5qnISxtiHANM0+8iCx2ZbyY8BVBizCJESAPqvcDOx7I5iLQ3z1Mi3kggxVH/DmXLWhvrpwzSmkf3ShRiHqRvqbtXHtQu82BVLKlcex5LHLyFhGibjEkdAR8MjWJ6uBojTiSCEID93cDl9aOZ/oRXzYo+6pW6FK5kbp4XttXBphi5MUEs/cSwpE3FwEOux/dxvpmIJ6OsEmvmqmxQJomVq6tjXsDATW3adKC4lF6blbv2xZf3deO2GL2SpOyhMFLaPf/YwixzBUMVohjbTxwgW9q8dAt86vf4CKn+/pF6Ty/Eji6zlFIqqFxY89aCpNns4srZ87kTVOVPP2tXhYr2WT0yVp6tGnkvS0c1CwpMVQIwF7KxApa7j1Ighm/3tlpOWFDVH2p2+1aON+smtLE8+C47OYDK7YE2Ut50w40RzjWhp8VR9CtGoGEsvwyErxzHBRYUTH0yl930Q5HuUz5n8jrIw/q6D48opZsxQ7JfL1bFYjBzkaTdW4GkUVufweDGvt5N6Oa0f2cVL5IAd8Ot/rmfDCnZ8swORsx1wCU9VJi8+SxMg6Zbh+PAxx43E5Z59aNL8VyI4C3u+8gQU0jYLvGja82LnQzrkcBQA9MqROnAxWH/Er6tbmuZHkKCWherTYsx/w0r+9qWbi0fXAI+40djSaUntZfzIas47Rn1TRA6F9OxCx3RZ1//jkco/QAe1a8rUUyDCzKd27fXUk8vK/1L4ENQVyPDfOKHwelFWZgWz8emF4HqCGRfhbHndup0xbYO6W4G9kpoDBEPmeLLXgQ/xTmpq7ZVR5Wa6S3nS0c7MBIpRsdwLchk5kcP0ySLaR7zHLU64CY5ythVQ9kZJ8f4BWgmRIt1UMBX8/XSrNP8mkWORKGJ7paAzpj2Ic5Z9OyTyTIjO9HitnIBYvjzCGWo4SLDCn/DWPwxxHS7+IS3aBhmde1zllWMiULIJ2Qa967Gqu53bP9MoD/gWRn8/YSJvfOwRIs2RBpTOZfneekeOl99moLFxdyhkYWRKNEtTk7teBucaJU01KUPKs9eUy3E4edaozNcerepuI5cox+l7yGngeUIZrbV7f6aAN6TwyKmnZ8AnswGz3Iql2RiTQ5/0wOaJ1Pr82H3QPNJBS0xlnHWvAvbs82NjqV/g4k79ggjX82lPyOedu+Px5XTbfY2YGOSn24kuBCnQ59Yx8Iq+JWszg9gQPSFkHf5h9MPmve50BPow2uVV4gd4jJn1LUvbCBR6WxHK+95/15vWBGrKsIAH1jnYgyWeyFsKONvGjCPoowVEiTinJAd3yAmscsSQlwtP/9TR7dUkz+gAl/RaJjgTIJKKMfWi9AL5lkSL6b2qEoPAe7L8WgLLG9OAB4kMND1BwgE3YVXJLctMcv44wr3i248lB3bEi+d50R42OWIxZXfjpA8jMODtDlGdYA2cDQ85ACShXGn3tewSBEjTEnO/FWS0Neq7LZFPe/CXt0MH7UcbavEx5Doc59WaL7IY5GYYISfI6JFV3F9YT/9pCJdDHhlmd26zylarQKPwbLJiDX8rvvjP9DpfR3U+tNx4ofnHSm10Jd1AOtN3lAZCWjRemxvX/Xe4qMOgsQX8QNPjenBf4fh0cbB2efmeV5KTET3q6H7cpe58mBIEGJTytnvrMSz95TCOLimuYkZsMe1XMRQy9v7AlwQHvNY3cfk905qZ0wk0/rrPfDKHoEY1s1mWCCKimTWHgYrzP5fOpqzR9DyDKftmo6zJDpmbPDFMtnpCP6A24UmBwiQ1tESkDOZD2vw3pbUNaFp7MOqp/D6NPdMh69rp13WDrvuJxnfNpH2EgTVViogyavtQ2+/NQJYKF4S0+YWr0sCpiyBgcdWSsZhcr6FS+7Yzr2tLuiTw4RII7FpZJrDwaglYvXivbdS+4zKH3fA4/J+4A/Lb5E6r7omnIAnFFZWLVkDpjnoZ6jT9rjwjUNBqhizak+yfTQuXwQV8Zx2/xgNVHnk0Zhm2IvgrzUS/0RvyahIU7HUBHLvlzjCxiaJdEWFx1BrlHZoGffSET/vkD1qe31fjXuiHOu+X2TO+TZnquG7ffEccalGYgPjl5PNpoqkWRz5bzkj6H7NFL3ABpkP1cwx9ThSDvytR/fYDAj3HgEgewjIHOE4ObriMrww4XMjObSUvWPVr6Y1G3ZJQyUYRlXQqo38E91yzvFpaixEasJ4WZgcZ8NnE5FkeU1PA83UKIy8wXRB9IypT0S6nG8qKDYG3jsxWvi4Ho6H2WdguqyYtT9T7cQfaEJGCP6LkMmO99IdQxZZ+qNhj/hFu++GzRsylvI9HR5HluasaRDJSz+9HV2RYuVdhCIgN2AERTiECd7it2bcbzHnisYRD7WR2XS2VZB7L3e8t8gq2GXEH/zOOpbHIWHFOyms/9Sal4wvgKg6W0Zq8Ju0BS7TZDdFSIOMxWvxsd60VfMPOegEk18N/fP4xKgWoOhkd/2WNue6BnuubEM2QignIYjnQ2teKMk2cw5T0uNEh5mfRstnTVBvAPSTamUw/aS/5em6iPg4BXDxHaStdiCOzgOltnhn5fu3gmwdYnUj3yFMhpzJ9NplZysNOTu6lFx3bC5CBSgKivpjw4a4ssATXAADraG1GUvWPipOSn0Av3eDLuZgVv+UjTdtyWMoxvfdVjcL7B3IgA0oM5+O19XdFXBSnp5C1vNvWOmNeDD4zk2hKymm98fZypNebeYuPHQmkUGwzI5squswm1P5v3tkKxSGmhPlu4PoARkMGAOhuQDPriunMl8NHnkWgYQ5UPwtSjYh+DmQmYIA/JKnlEjJrhxH0ixQUs4lsw6MBG9dCAYXhAl9hFEGMIUEng3VSyt1XY2Pqls/zxntTN7Ptfa13vsPPnN9wSARyVNSuap7kg3Lp7NGPsidHuADsZ8vR7unbUrcBJfDxiVBeLL37IwVaWHJtafewAa659GWa2/jalsWmwyFYjH5BCmzhpfZv5B7093x6mLXl1C61oihxQdIqPMy8QE4O4I05/P50lQJpOAJpcv7FJ01GFQfWLPQdtZq4Kx4RMDZTeyTj//WtkxBSM2c85f6Ye5s6OcYUG4YxKkqAlXfERFiImyJ7ls2xJ5sjTHBkYX+6oJkK06hYmJ5HsP2/mPGoKsTd2sk1AQI2aMy/yu3ciiyN2exl0AGtV600x+IAB9jxyiCV/k1Ojs/zNFvQw02eR/kAc8+eNMuPZMeUFz/EmCIsQzC6jc8MrScPOY4PbMumhVW+mY4RNKO+8SCPoRFSceGrXbjWnWGhezt39HfW3ZX8zHuBqUGk7ExASOH61BnR5Vjolyw/vyOl9nSLHUzCCzQazoLp4FnO/ZFVB9DH0vL40knV5KfmaIXp2QfnJBUJO2xFGuTWZTbufqaVCRQC9NrKB4TakfazK16J9A3befL1eTr6UdcVaKmm9zW543Gv44/hqbHomS9L4+Jh3q+ApvUjiGylk3GMkCH8qum5h6202PPr1FnMJZ5VyxiItTOq8yLuitJaI1nbhCVhG6jrxhkNlEFHtlkKefp8ChADo+F9mCyXcSRlbzBfk9TgAcxrfQNIhSJjwZj4tL/KFy3lwwDoKNR1Qg4gQo6j45pcbziOcFhUKIiQderLANkCeubOZ86uloSE37xEZHPbNd7DApEf91hTQXSTuE6l3CA+QMppH440R9FkowEznsuubKsAOLkVWtEhP6gf1tLPuhs7dB/MkLMANC/vNDMyrSWIfhn8doXQDS7XZ4eCdMeyzMuQe8pjfDxYSGcFr5OWuTFhEaNgvsgc+IrhB9GTIozie0U5ILC1P52N6rzYn7HlsaEigzXGJKdPh6UntO38ScDYwu5Z1SUTELbjyIe635X5h2B9kgVOE3REiDnyxYFA8epKoTssWyeu48RTBEnBLSukLV/pKBED6ZbHrbKxTAfqV96JwCHc5BJU0GHJ6mjc5B8bpI4p1F1V2DErr4tvrL60FFLNsNry+B+B/ucEnSmYp/KLBt2xPTAceR3mHDhV3lLEZYqVumewXawwnwgt8JnWM4tGAZw5NZFd70vOFntGW+wcYwYe0wIoNJYF+7aF4UeRuIn5UOWUwl50W6g8l8TWOdlmjN5BwMZz3/Tk0TVEJI2tORQljUepzSvsq4RMij9gQ/F8kngnL/uJ1Xy7J6KOjpXUdzyzLIyuZpuFXJbVWO0efwAGRtaPJeS47lARfp0ExQVFQXioUPr8ALZMCKiMzVO9nySZMKkyyFcy/wlApemw+2XB/JmsiIt8bvjEpa1lhSDFnylMJumqF3N4K/jl0B2dSfztzucBVirLZvbHwQg39gl6nNVVswvxqTo6dzZyUvnzjm0PIlzURZk9TE0v2aGcxAAFZAM0sDbOOIpIoxucH8sek8cjKNLaz0/sc1BGXSZboQISXRt/ePl2GfdakRXtqVS7GPF1e5EXZf7ueU5K7i2RaadXLGVNC5Ri+HHJgsleOv66YZtt40TVaKeoC0Y/y1McleSms7KiLoA5WNM716+uGP/t+Elkkd4bORWUnlBNAs1tSrVVEfsIIZRzpK9YauXrBjMuZ6+Ruam75dBcAlhNADTEjbtURMSg+UQx23TORrFB7l30MUwrMkEQYuo7M+VSVIcESftxl6WNJpRN1vtWXxdqZcyaeCVMKUXIkZQ0kWb0nKjPIOQpZBXFhVz3rKLhIvpOrG4QY8H/gGNQ7CM4Eg8KAu/ZsWns8XN6eWhEhnOEgcn4JnlfN/tje1A1L6+IATeD+K8qIIN4BldHFwm09gXset/S+udWPb1lXJv79q6SEBTcTEsl3QCBWELZKqaovrzwR55oFZ2VtA9EguaJYKG+CI3T1K4VZeL0GxV4zLLbOYwAA2o0NnS9p4fMKj7USMJ1w06TdH9zGlwBoEg5CNIOISHfV/K5AWu/r4ElLHVr+1aF0UMMJYwsNZu4L70umgPbosGl4EPymIegpbHMeKPeVuXzHSXHlXwiOZE0oMrIbqPJKg5l17kGbksCUSkBuNKLnYpzKfT/wEnrRX9zZy+7sZk72rTNpb26lncik9kbaYYGvFaPcOQC0QB4mVwaeRuma7TI9Lm3DPhmITQPfhPAS0SBeeDYnA/MMDjOULONuXFkEzRIOQV831aVek/9r/SioQSYgik+BciXtdCNTPwBlkYighq/t4I9GJkBiKNnJtt97zh57YedlrXuEl45GgsotChmvvRVDL1SM4snbUnXyOUdfBlbzEU3uvFhmSffqH6/XeJg9VLPv3pty4pFWNt4z6tr5cW6qGkPfu4KDBiadAwwQSz/rk/kieB3veDSk+LNnRtRnFahe44/rIEULpKii4zqMypWV93xojBNRtv6wAZCdEoOp1Dx0RzpvxJVlmf6k7hVwVDxybtp3FygyGuwc60+DTUrm2c3rGyuN9Y26qLlGaa7F7j2vWYe1OKPrU6rHbAigG2B1n25JFH0UJpYdkGDHCMpCEku8Mt/LLyghlX9jXlzGg0WD6Q0KwY+Nvc5P7CFQyGgm8UMnQ0XMWHthwUC5VhQZPYpVhK8noqK/hI10m2Jh5172FGIMPmNp9Z2qQ7V52qN9SCc8nLuWrCcgmaPfVYwAXscIqby7X5GfSl5UwERAbov6dXfAGbYwevjn1LNxvc8PT26yauO+jyNOexAsvyddYP+Nk5XgcJFyELhfv+qgLbPszwOAizjqKGB7lG9gRPzy5PfblUvsJn4L6w9eEJRzy0q/GKhKmniTUDMBagRfhbM8fBmlp5GcKsa/Z/jRlMNV+1wPt6euiJfkRqMfAmVF5rK4uVxSFqeczhdDpgmY0j/dlrEslkFpmHasdYfu/YdL6mBjdHaYKGlR8G2XZVVEgTj8FnB04sedAuY79fIyE7DCzU0BnQHQAkDGVCGwxJWX6h8zokmEvlvbk9wW4F4WNIkTo87/qSxR1gzoF8iDJ/PvfmB+oSuyRxigEbJEEd3hRSy80wmoDPk36OSBFl7az4TQCUXDXIaY2ahbj0KolVz3xQK0btCty6LxNroQ8QObm/E2Th+cFQMnKZ1AZw37yl1Hd8koVHzOKldoTMDn3ZqgMsqAKNwy1/zUoqRo1DIIEEvhRvR+Vqub/0sSZHUfXZA3U01a1plEzWtePB4Q+9vNHJnATR9cG9KcIA02u6Xh5MjBX/SY5SKJVgeLVYQcV0M21jD3mtDK+IzGN73RaUJSJ9vam+ofxME3onYPrOrF5K1oaBjy8RqrPLXvldJNEpzcYE+hyNT+v9prNpzi9T/zN4C+pWemssHUrmqB1NaApL9BUP2eBUiJByCGMgNIFnP1UXUbEV684WzSlpugyu6lIvx4rW9ZHHCb7YyW5Z3HO/ySOdZL1uXkCUhrsLHZh5Ex8VJA67Er5mazuePsAoqwW0Goqhh8R/oiJqAmTSxEprUurvE/0ejU/YqxA5Vr/7VOiqyDuCj678xzXcnq3UBS5dwACcuUf2hyFkFRUBHnBXrJJ8HN5DOFtTNOtdo+7LduMqpGuQoESmT/9Vli5wgKvFoMyJZzma0tqhvOwzRFQY2DQeUGBlplDbasuWuRpC5vr4uwLuASD5T0dfqmvN1rh7FgmBOzGJsUBgCM9JZsHN+/yrdmcwcSOy1wbw5qZDQyzx+KbRNg1b0C6YocbMsVzDKijmXwCld249A0HhjtBKd2f2rSr1y6m+kFaxQ2CIEDi/HyFnuH990wXkd667xLoKrOaM4cUL1LONDNJBWzn2v/N15UW5GzhP2vQJiihrok6bySEKzNCk2uuUIcRysV6pzdXBC8d9qxX3nzmcxacX4KAvUWx5ghRVVsNDZ6OTO17JX2mOqV/S+bJtAvDGQqh8ij3KS2UspfTWVtfz9ZGLWoGZs2hpAZovrP169qEJKJe64HYxIa1qBeVjPYt7DPKmRXKwma8bg+KVU7Z8xcamB88+vwU9LIpA6IEAUBTOA0ME6eLjB9zVuazz2+VBdwmsNgsy8DNfThGbwu7JPgHu0IKsGICS/GP4Xkg2V1QXUDRu54by3dq0eEwg5hC3gpHfZySFuwScOX3o1LdXu9Be1Vd3ZHPyTIQrlqHyekxdGwNR96Blga/CAL5ZmLEIsNsnm5JH7ZaNWo2uj3SwHGSLKR96sgG72dnq6MDLJ5pVSfQq60Dwt2+hcfrfDFT9T37rRNQpoBqOBWifA56OdkzoaL4HsM47jn6sm5G53tinFVJOxLK5ixqroxhzP301n3fclgJVDzAV2Nyhz76kPz/ybC65Azz1UJ7tQqLK8DU9AI8Myv+K56Yxe3GWcAVTYzJxrt1gmFZtJox6tUYcouzNFfmlgroXi8NK2A736fLHt4XFyQuGauSbUnZsAT9oSdanisHABxqPgc31ZeAm+8klLJVEWfo0ndAZgz038gDZhJqzZ9NreWaZwsC3GsHKMFMBMnkojagSB7S2eo37GP2qDqg4SKMHS9DM9356TtdMq1C6FOZ32wxnjhsGOZVAAbcRJZ4P5OKTXH7aLnFbyH9awo8MmsNHAe+UcycjNlf/egyxCUREicoI3a5dcmDLKq7bhpuXBT2ZUxI6UDzpcjUSy5rztpIodAxARjjf4nZa0HzMr2/q85Mlb4/EL99tN8KMH8VbVyu0LGoHlBZmMXNZdKKMJe+Dvoez60JKAGP3KTWIlqR+rv7pTsxoXqNgHVRrwoqfqo/pXBtVlJe78+Gm4RRDmgh9dixohUwQnbfJIaSoV2rdFhjDvh1Vj95Twaxt9n8oZzyBpFpoUP6Z1hwdorpHbSZDi6HIPUcwlcDbSxYgjVvMvxbGhIOXWyg96s18xXw9fh0x94XbFLp16ZK6gZDjX0t79FG8W3I8Y5lPiHHoO3Eal+0Uy170rknKF+IzIZ1VDACz6I2smWm+grmcwurMwFVWOorm4rJ++KOPl5zBBaLeWCpH78DwQlFnyIz0etcoPo2OzYOYmhJpwoJnhIPRj/omCrcSYwo5kjkeehpi+qoNd7Vei6s0XgEdYqc5Qwn2Do8j+eo9r4782uynqA1S/RW8lQ8kbw0S+8/vJkJb6shc/5nD7T/iMkGAQ2jFo7nEcvE6TT4PRYTSihFJ6zWRErx7J0lH/VJ+TmrCxM2WBNRDSHFOhg8AzeuEJe0kymIceiwDaXzqPgV15657QNbc76dtuLJO0OL7TAQRY2BHFf5R8ug3sdylj+nZq8bbEmMgp8vmLnJlcypm+EX5Rw2UODBKqZGa85aoqvT0rFEPyhKiVF46zEAWAEvNRMnjMvBKi7W5ADbzeuw/jtvGLk8EO62ZkIiZthaHeUFG1rc8jX48BDfPnpIDPkgM9COnojvS8mlhGPb+kqygUhCMOUA0FrwKqNplD+XwhOibWkcEJrJayVCSRj3I9+ym+vGMz9RLzBjJGu0Sx/qDJQm9FQkpaU2rD2EY2L/MRO15qMlPgx5p9AFh6+HuIHDiAjE5mOIdKbNx7QAaxSczTTNyccW+5UDo0tBSeLvAWRzFddYtCY7prgPgwGilB+qRQRg7tAyZkSs/jJmavgZ9y4T/bJyaddlDnNd3QclRWZ8t/OtX2SyuuwFhGYGlwkWjCy0MpokaV4ANzBKTbIN46X/KKKeilVe4qEA1cptXCUw/6TXCPtMovEQcELE2gSRgIeHc7S2oPNRsV6REBm/I0B1MxkYePONLzCnOJQRfHDcUEUIWfHdNIxSN7rMj3YPY/76Ht3230kI8e+mrm1AAlPy32Rt5so8n3zPNpEjJ2Ftc3dw7CGmH7zTYdYVtMHpUOyFhEDctcxt/YAnZCOBL7GgZPC+LURiUlwpQBcpHj4/wgxn3kAAuiuq42vVkD8SJ962G1ynid82qNkZEDuXv/srbISXQLLNLKaHRNROzgF9aUTu9sq2micEeq6hOhdnzjtyD14xjRFqVn7CBnDlM2IhxzpDwYVIarRicYlb5u7QK5zJczOFKp0XezN5Ww79m6+OElWXEwo6SOJZWQXA81NiNTjys2yDkCgPKyT7xa2WYKI2Iz3/0EtO7HAv/Sv6aWLfotGd6SZtkhGyjFzRXuCE9YKp2IZEKko4QhAtTmsls13HvxxBM+StCVxZHz01r4N2/gru/0+TwRjI9dReS+FBKfyux1RwEF3YhwiLpKlktqEWA6TAKAP+s4o6YCvJmHEr9+J86Ol80bA2Q9Dh3AHf7+wPqdNUpO8c/L3O9+cYjsYR0g8iYlosAI2cfEbn/XXrAlAwCg9BbI4B3XvkwRcgrtQvS6/szeemCG/KM0llpLDOm0DImwitkqo0zR0LL0+8lnFgGDK92BaUOdky7vr/4VSRCpD2RDb4rc+LN9f7yOgHc24FacF0b9/PEpUiWlnHhl+4wuL+VdB/b9A0ZweQjTLvHvc5cZTVDGNRRfgItIVgdoCbveEILzIrAcD0OGmK7MMwM1M0m0CIm6Q+lLq27P1CtmbJU2DDxxayDPcHyrzwvr9j7gwLm+QHcgjgVV1tJymXz0augN4G8Qdf+FoIaH29OW+mmkpBApIjg+229OKsijKHmtjrf9wlTwUUoNs2vE1iItwcgBuZbFbXycaZZMKLklyClaroUYzQss5qPDHknHDtpmARL9/9k5EQQQeJiAw3ORloquyQTUWMPsmiofk9iugaBoS8W5sVL8V23u+j4sAgIZdQuQbhz0yCvTDqI8lCOzTemSBw3bZY3yUdfcYhWJ3msoWi7Ueit3gnC33WGWTtYlqD5Xz76fPnwkiRKBMuPYXkKLvdaUPkBtWwRlXp3vB9CQl6IPZ0cuhqVv47oJUWnNFxx8zQUv9lqaA38a/xdPH0uD8VL2TkSjlQN4aa1eu/v34P75vtsluPz30CZL2qeZJa0rsCt95Jt4aRqzaOYg10eLGh4V7LBx4VU2ira/YpZoJS+0nb/bboiLSWcPexjS0oRGuGmnv65H8vKhvU/d5l58FEPVh8/ziuCzUmgUPo6r3xacJUGRK8+zsdRCS8TnDkI1OaHKrhSmWBPiSH+o8p/nGXcuLyRJOXaoR+IYC6S2JK2fX/wt7Q7c6jSV6Be72qgx0zA4lNmYv+rhhyboUCsoKsaQ5LFkpybJGoY2DgghSbFjzoboAVEm9KF3rop6lgAO0RUDLEz0d4XcDBuHxLwWQHj6PjlA9CaC5vUuYtps6H6O8ba/U498xOYKjU/phv7h9jeDBUyObUSnipT6y4OwExYNyG5OTTTERVRLmzIyM+vlq03oqEd2kycjsF9hh9KDwhJCvqM5zADTz0a9MIcapqjuG2LEeu+Qs38+tOOkqZjurb8xCaoHmJUIYHRj5NDHcm+hOEB1ibv5x0HcrKoBAqd4m4MHgkc2KxCVaapd0MDIIj/3lohOs777qXb4RfTf7bYya7X4q6B8RPxNA/RO14vBOXYnXEysf4iUBRRZGfPjGn6nI5d/S6dTQw098nnzTA0ihBtKyMPUks2D0pVQcM8TcVDR988M3mFGYtmIcol2ctfCmefyXBy69IPkdpNODXU7r/Sa7yCa6m0HFS1NSZRprFJ6gLsSXnvQbMFYYrzeXf2VTgOtrXxyzsVAd5XnVeovXecaTfmx9rUHr5taYcVDrLDSee98WI/eR3g3O/aYkYlT6LkQ5+eS314wYX2+Bq7K/wX/Mf4X9FIh6On0BbOuYklVslgJme9c8r3A4lGyGiTeGhlk1ZhnEzyn5ols+X5AhM+dM5yuMLAdZQzqiiRcvBp4bX675aziosULGo+hki3cJNBax0yE5MW+UHfp51HD6AVSjOkCEiskisn19KFIxbilS5pPKGo/Vk2j0MtchihrKVgp6GaxJ+AtwguoQ1xscWZj0R8dWtoBYoVGIDuxDAErqyOF9yN4S34NvvVlho6r86ZoJJLryuyhYgnoJP9mP7L+kf1fqFCMsDMqpsQETmJKSrIstRVvL1g+NBZV+ERxqnWy5U0LYnz7z+YwA08v1g4EUtwwrDcjyiD9YH6OvTGyeCrEkpp8f55qHCCO7AZFp+KV0WuDghgpgEIi/Xh96fCppJ2LYy6pSPVTQGZc1cMXZiGRHp/kLqnOR0LhusDNzovzF5f0EZAcxqMu4+NczXqnmYch06S+rh+CJXlR4eHnM7jbuCM1hNVd/lbQ0pjfJOudOFHOtDmuZZioRTyGjRGwENcw5vgVkl6Cf80IiY0V1pwlCs7l44cxhuKUW8udTWT1jkWNiVxHkS3G4nhlYFtt+Y2vyav/K3aW0ioYy8s0Ut4C5j+dkoHucJRpLov4hyA9Q4fJsW71l2/rRxyysKtStTrK51tfDtHge7W5Ni0AwIjFu4upisfRbhcRdcEqbWw0SEeKht7Dcyn0EmmxskvzYDthRMmBkXHaQG9efrJ5aqZH0b95rO0fikR3sAfbvqJKGd4n4O6OqgIlifhTaIia8/IVHkjPccayZ1uSfFfGJiZlq9GRRFtKyDBx7+J076JFjd8EZqDDEtpINQ8p8SXm/GLfiMzB8vDR/CzUeJNudp4ikz79eE5Yie2V2IdI+38FUVjX9NK2WcBaFNuEV/pAefZEnP+LthYHPgpjv6kAmXn7TOJFAmqQWreD+LaMFu9CPzXoeEXpCZIyd3l2R46qX9zsgSqR2wW3WrjfuHWcNsUJavG+rrf6BwKKbPPmqKaLclDq1D0+D/KOpbVPvHgFgObqNH3HlPWS6CboTQnebogz7sIjAQbiY/hGtmSEP7Fy5NDZmw0A5cUM0swMADM2R7eDXv0mON86LJC+XMTBWTbmlWus+kZmkenlbUikZoRgp/DJ31TFEFPBqAWBUAdHbrm7sjCS7aPj8jvI4K9Yrkhcd0JkP2jqOXaanBNGTgNP9AzhdoJpy6LybuiChpDdpKarkNg9OwwMPGECfna7S5yp3Ca0PkFWbbdT01L/Bi+eHjrnVm4j/VWZDG3TNKI2L/3SnX89PMkJA25ZsCX1sz/O/fN/90OFRRJBqoOoBPKQx2rpMpzYbZ1Oav2Ied7M8IP1RXFBIoEeSifjVsVGI2B0OW0VWwgjz4N0i80AAlXvl0hEi9OTsgOfnXv7SIJ0puIL2RPwKcmsaHXBTbIEniCy5+Cc5RjgAi2M+UznmqgCCouq32pxyxHurzCBi77AckME5a+XaHaSwXJxVf7b6c2GwjCY1471FV6ycm5XJeFheuMsW4eTPtS6gVMoReBToVrxHLgNsIYcbbvOx/YSUfO6DAbuJlWvp4FEhl87yRGU1vAlOoj8Jl7mcqPfrjxB4Y7SCemSPauteIjsADtzWqPygydlFgKYwo4/rWFDpjPxANvleaZap6xFYvNubDt9Md+M2nqJvdB/Vb+UDrIfkBhQ8NQR+Sj7S0p0sNDgLNygnFOnuIpW4Wxw1zvyUs1EFaIE3HEHkEneTCTeD+onmHIeH9x9r7FjfzO9cD6IerHj3AQPPYwP/oVH4J2SEyEf+Q7gb2y/piIzfOnbWQhJKJJXl7JTHdOuFPm7fKwwQds4LRxhujOOgTAsxK3Fn8nsZKgJMUQptYvQGXYwUtxm1q3An/lyO2FgcHwsvIB30eL7ew4Lc9KyA7iTZWQb1BY+PPAgifPFRHD6q8sbLJI336pyJw4OThp8wL118mh0zmRMKAFsQkCQbWknehoj6G35OTC3ROMPSIv6tEqnans809lYZANU4nOOBxbKAtKWMqLqJMGi5273nbSL6jg8PDYASa3MaK7mOn2+MiHpiFjc7n/XLm2yOiOsnAsv6+QlyVHzzuBS5g3OFszCu5+4VXO4niebHTUSvc5IAzwG558rMXIKI/1rsG/Up5UNrKvIe7j68in0wNLC/tw7/Oq25Nx93q0A+Ka/evmigOH1ZQy8alGrE7rnaaFa8n9WTOcLT1GVp9kOWZV3EyLlWSvPiPl0i6O/F7Vg2/Q3n59hR3h/ndS0IuIuNPg1d4XgxnMYfMgQHmiC2yTbAieDs4vkaE+PacdP5lXiq4JJcleiQCGyooJvEVgNnPkuPGNzGsZrz0b1KvO3w6yxB9PNFg+VxndN8chvj6Q5psvVo+oEmg0zUKZ9lm+kW4tDnJzSTZAko3rQb98Mua0SUiHhLIMfR7d+Q5iH5X0sktopJFYYl6Ay+YGzQ5k85dGgQarvGSWalfy4/zMR8wnmBAFVkHlTDBK+iazWYBCMSp9Iq6VDLbFcCXxQX2QIDa6zolL+zMsy37xqPhdidUiwMrV/cVAlnOT0XSUMhm7oLPYshpNpSAz+9WZFc8pZFLonKhXl+c/QTQ101cWwNMczJoZx1g6ZWTWioL798hbDtD1Um10wkPCqpRzIi78pxfjSDhYZk4+JlpPLgfdrhhdtGRGd3Yq+dTUhMEODAH/KkUyC9WhNDmDHLcjX3EPapzNq0NkgKHJvMLacW8w7raeVMW2l+zKZdsEUqre/S1drM7UXpUiHgBRNHccHOt+1yAGS1eVGF6aNIdpF00bbbi6Mv4eq3NrzE6GlR2kzEWcFvX/WICpwSZxoNDG/AYgxsRq/dy4247xfllLALFLopEsg/bm6OYwIwnlgRTKjX47+xmGGVRIv6JEL6eloNMojpYcsjhDTfPadNDIm8bTwb5Cx2DdkrIFWz2rHOHpCbJQE2BeXGyc4WoR9A5pE1JlwKc3NtOPWyDGACG7CiGzB2xoGIFejpAF9lgYMIP1timOK5uPG1qP8YKBOfgkIctqaStCFT8Wt6kQtKJSezyezxol5EX1gn/0NddaikXW91HEzaFZKpAjQAzXp76ETYfI1mTVJf6vFlnSojZ3ozsHzTO0VuT6egvo/l6s8EyVJmDFpYSecqIRhUMabvxNg/94mUShsLS5tk3sIl9SRe+iQ7AKMJ0nTHQwGPv+jtkqmmw8RB2TyGQLGZrulh+KqhtXVNkUDbkThS+/c6sV3Sk5/tIG5r/JTBL+0TFtyYavYACkkq8QfS6IO93qU1rhQc8sVk4xh7IepPFj/nb5Sf9Q58Q2ZtE4HywIwoSjCQOueTU7iXyom1o6NI7lWRx68gTd2qSZ7pozp0KzOnIZv6ZXFcJVDE6y7l2tswOkohE8vDyof81invocl8P0SQmVFAOvxWpRCNBJrc+tOn2greW9DhMDMfoq5Ks86LxlhFhEb1R2EQLth4q3llLtVR3gwW/jH/zd1GVDQwrlPtaus2dI5sR34bEP0zWpWs8hxA+AAWIlc9KJMKAvJ3wDknaeuMYCpx6OVFTliRy8t3AUTxBItZ+nJS+CbnkBoWnfqk7+7pZdSZkearV7O9OQy870i7DgO2dVH+No/H4wvxhoBQ/n56j1gja9i4424k2scy0A4r26xYluwlQqa1Fos8B+PrUj0/5RwY7pgsnIGAaeQu7ALX3WMCgTUIB+ukYK1N0m8FC9+ldwHRRczc998abaDQyhEeM4hy8AkYBdkxvUxmDRBnMji5iq9/vm+LPvy/+7FF1kG09r0z+CA5Y1LQiieD8LJAmv3zfSZJ/LTbu4uUsLgXxGWBOWY62GDfhistK+ngK+6j+Rh7Z3S7ccLtjpTUnH+ZPRa+QhKhL0e9mFJm6vEjs4erJVOTjac9emjWIdxXbzSgTMvfnhkddughsOpRkbB6T9U59AsfsR5FoDnBT2ysrlkZSPcxm3I3itj//x2w5RUG8a3Da1RWXEnJjMckPmHQuBOtkr40uLfLcS3GZrNN25SX+D8o0A8yNTMrSY5L6n7gkZemWKmkETth8D3xqvEtYzvQqlAxhLgYoJtqND1uCwGmFS/SSAHHkzZVJfJIzvw8kFldfCtv8EDRT83gTQAopPuTmF4J3EfcQv4699qggA00yYkHbpjtdw9L9YVcazcoO3YrJiUHouV3chNnZeBwt9sf1Jp3zvrDaR3gzWgJuQVqxbHGAh9ZnGm3BCEQgAOhHREwG31u8UHvFZQWkfxaQ6gzblOTkwCW9/3z5S09ErbG1KBv1g4CgY6mXtN4tWBrjcsuN6rtMtZCyXoSUopgzomIvp88qjkaJgzFh6osMGXsuCPMg7bvsGwQlwrvWiq8ApLlg+fTYZWGGfruK0LVo4du+l6HbWqZzBY78SzvUmykTy2XAvI1DOOuVNMppPylTKo542IPmG5C9k1UClDU9Vyu+1721y4NTCTfqIZIkz+YdAYgvf8na/iXFYRg847ScWK43bXr94yTEqHUWc8n4b/gcU9FFCT5lNnA1Pzh9/A1emEtFD2ytJqHmfT6bWUTqOTBZnqyXZuWHDL0GzVmLHK0DnR0x71bF/FIXIYBpNR9A35ky7GRp70vaLC6GsRjOEXgt52TG/EchUXr2+eA2O39IKWq1wMc9us8bh62HGM9iWmzn/SQrmWAVdvzzT6aq+GDG/MVPT9618X6/aoIMtTHcxS1iqBhrKP8HHKISGLrxZ+ejb90t0dIPXNaiHhg8s92A05j5qImiHWw22GpSe4G9Ef5kWes9fsB0+nU2vDOMa+9/zWZXk0Q77Zebw3BbsAdr0yGRVek9oLR2qDRYI7gjvrnz9ODYRopw1bRZe9rkc3U8JKPtzDG/lG6ZabehWUlrbkFlE4qLaKjNiglkeD6fxrk1bL565vUdtgi7Pl7HYA8ANsCbksivyWeDvh9ExBG+bboNjpsOILG+B4hcJQSowKzhg43BVb5bRZhXQOHiu0j5TYLZq42G9+xwmRNa2p+O+eoPjiQPjCU8Q3g2OL5hCP4zU0H9dQ+KKgYKGauViCgQY7iF5gYJHJGSlD1pSCzDFuU0Z3WVVG/92sP3ViQatTXS/7QOa8lamFT3LX6wSO3FkieGhcDjoddWfJoq1br3CGaUZMaaCzC5oC97OhG6Ur8pOEMWuQE2yua6qYfBwsl02NXb/1uFXyPU2QLT0O5BjsdUmz+eTfIi18tV7DrftTjwdyOJr+tGivv7I6W5v6z4mUNGgpy3JtQ2M41gBAB4VuGN5+E8g/clOuzlswiHzwQ/Z6CppULO4rDdlBMuJnRTSsLxkA46AwQY8XSlt9eRwtZ5tMkMMCkP+TL+zB/KMrr4wkrgz8Av73NsVEKhsNwa6/mqjDHPw6J0R1QTTeSsJraaBLhs/rP3bpIaLiGJwJKf8IJN1Gr1EzYlLvLjIODc/I7Wqtb/imsfVPogGnQR7xuIhRJgX3lJrSQlNDDbHEfsthXYT4xxJmE4MDcmS0lF56C9ERHJ9YGB/eoKq1a9QJY/A876mYBIF9qGkMJtIiQzMurZihHbW+GBTeaIm04bDyR5RsGtYG/wRrZNblE8zRxQsu+bdlBCVxHcbUkoG1LlIR5uKcAjWlGwCNOWpOOFA2UgEp+moZtqNT7R4nlDhwzZc0BMPqGW3A7gsMG2rbT4uZpe17VpSq4L+nzILFoicjfSXJ4TD3QeJjuLw0wcb+0qGPrAyZbx4W7Z98KlzNpFHVp5+2AE3jYZKVp7FgHocRxn5HZmRav0cRZDRzrSSmtKbeD5KFZdIY9RZx1I1no7MgUP717idbV+B009c/m1zs5jLI+trDKm/KLGdrVauKaDcpBChusy58Bc00S8iVzFZs38lqzYrvaUqKT6hFFqsfekzlAQNPKtNHM0LhsXwSQ0PNMahhhg+5WZQS6nOhX/YoEnfkXTvzY1JboGDBsuYwNo6lFsg6HLQGHuc0SNsZH7E/Fcg9zG1edLlGm1V+lpe14Sn7DQ5IYcskK2oryTpBi7z/VYCcFiJk9Abm3W270BIwi53f0Oxs9dKyf1EIYz5q/dAAqMffYS8Xwu7v8ElFLJJAN8hgjBXKpcfKaA/k6yK9e3uwg385DBVLMbiPVT9FDTV4YfBIg1CLnYmyfRSsIBO78tUsfbtvbaHwl8sV/E8oz0agJlYLacGjspdTjN9LwUUVAVOfV3DlfbzyRXOFeGo9VO1Y4lZDn5FG9buCUQeLRzHdrkXcHEi5GKI2ZmUhybZTkqVCehXIYil7GFWGba5BBvnGIRFBgJox24qnCkF5NDPMbcPBOXImdk05b6FZdu6pyhuw0aFNE5M59CstKNuqo0g9CWOBku4lEasVTCLYck/GZaRtOAAGAoPEWzGzk9wQxbS3dCp9BQ3NLRqUCnF5difjClhrbJ9X7jjoBUHQxHAYZbLI3ugsMijIqpq9Kd7wzwNvXPNaiTriNXWrhSdKLh1x7mXXNnzM/iY/u5i1Z1LjFRGuIkJBPz81yG9MW4EE5hngdqkMRJFhWf/WXouRWFAc+wiZomn/DI5uvfe/C0BPP22eRfo3YQCbXEWx5U+gMxsn9huBzswYAi8Dm2ZqwJrTbn8aGvUp3riHnF74vOyLrvESwh2hz+3bOAIKYSIFAs62iT30O5PVuv1u89yvf8Gmfci/+S0xn4WBig79loN/BGVEsP25cn01HWhIaNhnI/CVKP7YnThTFr5QqleIlR4jAwqgYnE62nzRvq4X0vQ8Ai1RjPXWQxP55jhQmCkN3F8TrfXLS4GvfzcBUBuGv/sQKIfzME9sAnqQo+P9xbt/rAZo8F8LWK8Pubwx7wfotzI4B4BG9SMS1p/M6JJR3ZNfIRyzGo+Br7y2/goBgeQvfHwXE2TkZ4hSPWBBbJcNe73jCPHyt0glWEHHidJlEEClGBHvH5yijf13gtuX+5XPPk6UkFoKBvJIRu8WMQEB7y6FoYL1WG/U0JWVZjmj69wAhqKfg77ES1XcsZ0cbqLXrcDFPgLPf9takWN/v3rTe8LsizkaDrDrao0ojV+QBMs0j43rcA0knFyiuu54p67JQPYXY6TsTEzcso3S3TKN+hfB4Tk7vGfSFDcWilUoLDkEHELV8attK+tu2rdv41qgvAuOKT4JFEkv+J/smDkGmZT0J8t6R8ahd2RAXf1f9uTjV9NG1W6LUw1FjjJ3a2M8ComJTqOf7XFzkBeEvjkskk3ZnRDQwmgyhzuuX7AtGzO0qwcyBmszutM5T6+QVUruGQP44ScLGUQCoi+43aKahfnQWWIo/RFMBhhsrJFVzcKrGoZUdqhO2flpmGu/OF2sek+vmqELrMlf0xPjPOh3dHZAoiA+ZxiuzDh+3dsA6Nb4uQSRWxlCuXDkotObt5AXMA+wGmDiLtuX5RHTWsinBrZyd/qj0BtNSdyFwNqATVBkB+Xlh/Z+ofUOa2FO8l5gqGnV25DIXWZAWg8/+sd6eLsKV9NKHkuc/IiXo6mCeGhZLo5jqayRpn1Rgvef4praUJWOmFNgfo6SDtxOEJ9fbJt0f1z63Q2C/acZi3xMzElBY+jqaZRXsNaN1i9rvPs5+vxicjh1IFHKkQ4Mpz1d4KC4pjpTdNyp4OMqaMWZcROVA6DUHGSTUQw1rpUMaAAtkcss9k3+nNDahXWx6bmBTchtb8Imhz+6zUCZ9I21MbjCYi2A9/sIQNsfPxC0vi6yM++GLoHjxGVoyFBAKO7bjy4c7NUAajlczJ2AedjownPkWhrL+g+9y3oDfxGZaO4d17jRmrkeYia90+p/wDxYBh8Tww9GyA8GmNFwI2MWYGed5WAKul2jA4WVnZAhmd7Kr+VL3b0Qim+3icx8AdbqFejM1s3OxpX94GfttXS0nUPR4X1dLN0joAVA08zQ0xwBRBZHqSe/zgRQe3Hy+eIb2P0ovlPsTSchUTNsEejP7EEvd7IyYsz8rGCJknDXj28JL+839Vf4y5saAAJfKAOVi53J1mmfkWpourkEfjuVzTxSf3NrM6pj9iwrlQ/INTkTMKykRwSzgBAcRwe9ebWoVQXwNV66uDE8PpO752LGh6T8awg384gEDazcB+89srxqynm8il5jiRN6zwjiJqwZrcdM/TTU7P/zzSlVFDJnswaU8aVxo1/QdNi34bQvMYSmQTfV05+F0UGWh5smW6ut1qD4eYC0N7Hdhka0mQvVaPJ0jjb3tUu0MR03wJlpkrRSWZotcFyhsFgtelxRiR74v3m2El3oasSiPSBOxzUThxI1wP+mryz5JAuRRGgp67c+zMLcohpRWIhfpYpFQi7QNJio9RhqnLNcSN7FNU5KuKU9gMOAERNeAtqU9HNU81tJ9ry+W32s5SgwCzyx5SJKOppN2YJx37J9mIJngi7eYk10w//AsfKl5QE1vOFuMHr4AJxjNwpwgW77uho2tSe8vFdyYkA8ahOFEELgOPDgoAtBdv6quV1VA8ZAIyCXDvSNSAgp/slajbpskSIPFdfenFZjjz2Qt3NwDkYafVaTAWYZApTNKIm6Glm7M5Mvi6k2eQlf400nWDfGh8KuqdSJcc3JYHxSo7cXS1rncwoCOPncsBuNGycCsX/dCZb5mHb1ovkovqs6KCwAB6GZdgeptGjbsV5hsjutUHjie5FL6M4y0QgAbKrx9CcK661xDTJrqItPAjCG2fRrRY+0kzOYgoBuL6kpbazLGeX22Q8TS2Wp9zQJtJbTkXl+bk3ofbrlUDZarqtAEIGpRB7YSSr89Ygj52Ih2izRFO/YP3S+tnz4hbZ5BwV2Txc5uNq8KP5O9gaB4KXTpTC1IdCftw4jvx7P4h6uqxhrs47rQKhz30DKK8o5rh4Z3DUQMSir5nsYlv3tHQvAi19arJ3czOIzyrGmO8ySGFcQHeFUb/mWDU6gZ1hIF9pL+nirZJpVBbCEE/Yr5TPsau7Fc6SddHSVmLaqs3GsHW/xuT+84Sfdy5DuTXa8fejZ7KD+J686Vj2IvpR8ZO56HEwjp486GGqOKC285BeJEaqGmhIAN3CWmijBbTEVAx5Z3AzelpglXIKnZHSDTlyeMv4798i83F3OcKVxmLqXL3EkYkPdAJw+KQEQL62fPruoruQz6dLiwxWmhvRuux60eZVr+XcUS/XHAQQYqumcPRnEK6yY/kLKjyxvbJikjntJU+ttM/ryePMQm2NHwHfPuu/222fLKJDC5SeUQ0HImLagHlkFveiw3/4/2YdKVdUmfB9rW8nMRyfMCs7b5DXYhQm7BXEHHG3mjisu7+/jStQYKKZ+xjIjkFeYNjB/vSkS4tb3qPRsFnAMO80+3cD7rEBXUfGsZKhCNwQ+ujK4018dLyW5A2xoWFLmxDLrknaLF051Yz9XEwWWRgC2Vq2/5XhXLZ6Z02inCogF6NTImN68Xc2RpSNVhKrRGeselMo58McVAi63Oe84jcErgclZEIyTx0JwG0U0qeF+hWPmWhPQZ5TpcxDoeGzBKd9mfTySwHHReC04kayMSjr0WFmOdYx0yf1zQZSfI7EyGPpNGdx6CLQegyYDHYqOkTzHthDhCYDMmedvGgn1t0jH1tKbCHDhVyc7zuGVf5CCxv0C7NYdR3E+VkDaqRK8a14QkpLrEmwX4zwGjp3uzYcABWGabuIjmE/dKq/229hKUxSc0rZzDgj+EEnEbnDZaN3EWETq8EphuNrkI9rRYgbFrtISx9KkCYEq/E/CzZfggTBaKYa+/E7BEs/Vy4pME6H+xa59QgJFfeUH3eyzmsJHdnWdhukVhOaPQGKc2f/roYWYtNOaMpxZmEC8vsLlDK1gKAien17UQT0R4wSaEYBb16hv/zOAmnjkm1F/WK1a1InmLaFzko3gO5krd82Ni0Xth7TVo3r5Mw9EaNNx+rl4upkGfvJX72FMlrPTxaCMKgMVlggp29AZeCBrsjIaoBjaJ5pCy5dWhwPW2yQBSjEQUjomrZKfO2YqkoOdr5sthI26qWjJCT4W6O3ClbdicJIpK4QUWtW4Svj4ET/ckC84vZUx4GPKDddbm+9gFC6nXPnEL2epNMxeEGVykatNG8MiHYlL2x2/meO32FlQNHZsDmCOdmpX9BVQ5T4jHOCPdRkjLZHSyAlqsi6AhzQU33SX4yEgEkUkl7AswpTeg8rOVCbxjxKDbYsn+fF+EcZZpY7IFKeif/p3xAD5pb/9mQf4P+7WManHdVb8VNOKqAFKxqJWj/75dXIciy9z3oH90cHiunU7aXen1MZvRIM4F3YUQr+GYyYYHRgSseHHPJ8hkFGAwN+bV9CvWNDSXPjrQRWsRg5xXsNuv4SI7SvVeQAgYjzbiJO2x8ZCqLZobcz9cWwseq1J1c4rzWTUUA+PD4TqOXTWE5h36DZqjD6WngFriaF/kfrUS0wWagwR7uP5ad7WT1WRXkssqaDY8iLbkrozLkwGQDmo+ko2IeEXJ7zuSKfQ06xxqOi5o2xyqOgA86Jw97s0w2L/MlmBbES/FIVUkJ6RZOO8snfgPcHOlR/+s5kjvBHzX5qb44hhAiLEKcIClpYLyjFQY+6LmRwmBbs/q4VN3HhoBICA6NkhZHtjj66KqISlISBi9yG18CF3Jc7eM7O1bLbygIsZQStyohYVRokbhN2J6YhcEfAccnJlaqZsatHvQciySIAnX6YRaRbSaHiECm4ga48o+ow+QOA1DtNl72KUDe/xVXGXd+m95e/n5eGkLy6ci5UdiUFQVd7bxDU2ZKb83dG49zwdFpFtyp1Q5ANLhIW531RqE4DrEAesLTtDii4p1TFCbnR1GynJ9RhXVdTPEwh0ReqpdcEm69De4YNhpLl70hsWB0btNVodovcR0tZrXzRE/CT72O4d+q7DBcAZTgn2QwcvTVttybNLrBVcpEWiitqDVSrZ8Q5dZmlalrnWry/+gm8AgCTqWLNfqgk4POTQ+4JrNS2ckXckQJMXaSxt1N30RmAP6aaIe1kKmHEAkVxzEcQmx2iScFKiNItMVkjDE6e006XHOABJeBbh3Td0bywz8ji5s0EdBAeL0KJyqw/GoZrV8WsApDzPXV+BqGoEoh1RRvCzBdDbfEuj188li5qqmpiq/MYhSE1C3AgGplW1WvjxhzxX2SsK2/CiwHuJpAZkH0dJtK9Osl2xM1H1gWrp0Hk+KfMZaOu/63SpeI9WU0LeLGshB8BAKBd1gRNBqPlqytJ01u8FpAti+mJZUTojMQH+beCkRoVm4TSBoIFQGGibkisiqSWWAzqCPwV9hc2ZJzSza/eCFRv9kwUdqjDjzb75lyt5ew7XLJejDUdM3Dc7lSYOVqw7ZyjhjUcjFUEVzIJ6Im+zAc7RXVFtCCvwbwXcIX1RgNDPTNec12PWxy+7mCikIiq2lBZpux2KGdmPY3UYDxnUC3NLRUOrkB29DE63lxp1wAvNANtmQtBZjgqd2y1u+KxCvK8cTzoArmMqd45ahmFQzDQSm92d6QAM3hP0kXIWuqCVyMsjzKmQcJXGqWwhNXSKLenmrLaI6JF1GW/28EKn/XZZ6UqKbch2HwP+TrX84ssKjsj7LU+9zcFt5STQeC04NgE8Yvoon1EmVW+9OD6yrbndhZCxMta+mkT1wMOfOvff/dFq/dTpiiHkyFophSmClLssO+bUKJfpdI3iB8HyyghHBMqTo8C4VRBvOWdZUVc4CniDCVm4ZcWLsjB0JGH+/ayYUVu/8R2owBPhPyLVZL7PSRcY/DVMBRbc/05YDt8zUE95D5M50FgCKlwXCRneVAEiHY9/lHzjGhMrWb39J8pMy6X12CGWsSnhyWzCH0A4vEgPhRuEkKsCIfB+MIL7VdR/PZ//wdskRyDe802AERLqsuZ4ci54c7kRf6cYEe/Ns6NEst35kWDPDLZqLkhDRUihTxudfqLGNlgykRmmJqD7gKd9RLTDGEZsfR5yB2mafKe9uP/Olhn2StRbYf31QlrMo28fTD8iHPmQ15w75rfUr0t4uqe10HizeekmveammpRrFNR0VnBKHjamIWNeIIdNwGJxFxCEUPhHymjZ9P7/t+GdT4aeg+Qn9kqN6a9zx1UuE4Zq0ujW/FPqh+iBq/pSoUWgVvW25rel60xcofGN/wms65xPxoN3LE4FVttHxdBH4n7BKY6+6aEOTGzbBXi+CpriPFPcsDZU/UwFC8rmaqScQwr6DbqTx/JOtbN1i7CnHrj7w5dTnLlJeGsSK2bcIqNr70OmP8sm2GU5fb+25Y2p+/XqpNOosqXl8gdtKUUPiCoSg+fqNZMn3p515oTJOxCQRTgxvgueX7DchtyjS9JKUhkWtK3p8bsj580rVh5IeTsUhQYeunHuLsA6kjD5NND0EEmIGsVPn4IHRxRniTQ7JISHczqVtt8So+Uo5+OMGbl/g/DFqdY6wDlzKmlIVnl/cAdSM0BCHT2DuCGOgGiFUC/WWo/ii3yZnDvE0QgaGCOhi5wbfy60t7URl9uy7U13YylEEHkIQh8PUp3g26RPm/mPg6VemO3FD/RgL7vGA1+Qdu8UYt8g2+PxJ+7qF4ELH1JJvLqcBRi75rXAyhyhpzDdc9Tykv3CEnNtjH2fEWd4hNxoXzMKfK1qC75vmzdc+RtJn3eEiYKErfvoztXnJwcP/lP6SaARxdzvLaZU5CjhXywECr7DID0FlMG770ke9eTC677DZTUq5fMISMPRDtuRph3NJpwB1nrbSPoUrRy/QSsxRRIJq6O1arV3JLA2odtwUlJ6efMlcPEFJiOc1RzXwuj5m5cGSpssDjZ80IYsu1UBVw6XrIGzhSU+8PhRD9l/tTFGncV+jcbwLfuc7RW8aS56GEEhfrq2irbIHtb4rVJ8dl8AEkoqoYPUVFIXGgyQAuPmZrjbcqw3zh+LeivOGfsAZXQzS1dUqTEZknXQ4v111sFQZ6msOkNEKhBXLV/Su0HWq+TaKDecGCpYN2RGLWcSm+fiJpWU9m6AXxGmkJNailRcUd2yJ6EMurQt0ZTUuQCwz2q0lm0G5HbsIUthO0OjaXiBr4LEaNc2dZ1XiQ+idQwx594uokXRP+gdv959HzlKQSp93gPq/1YLRSHntROqmwG4xXh4e0pXOWt8EZUfTLRga60QCQfsPrj2buMnwUjrkmRx6hub9WAcY98JRRQY2h4GpEyArIUoSQUmB2zXY2PGPEbU3r8iR48X/3Ctyk166ZCjmwQBrurGRqc6Pg4jj6ISMDhsESjQ5XW7p8MT6K74t4z9B6gz0BnTRgWJKSx4OX4JINTZf9v3NlNjqa0lPZrq8R2kFBkV+ivTLf2iuQEzYLGl0EoQlmHQgzZXHS+wSJkzpXmddZ4ykjsGlrYnnloNF0SFFCwZNhtI62TzfAvRYK1GKWpjlqaD1uQBQJDp7Tgfw9Vq2TB+U9D/OiBjtuTDLA+fhjoKziwqp3qKxvykhwMkm93qvm8S05piKhZbpJZrI3IS30ko9ia/mCoCcixIvao3PUMaEdu1NzMj4ze4kexsxW+JjLD6J2azCIh52/ST1vlH6bPCCg5aF8v7dL58shRwm/7M4x0OHFuxUzBBMdTHKH+bGPZdj0mGmUeDpJwROfZ3IedFOR+eil0stZKxRtL8XIVnIZ/ewNam99U7kT6L3sk3LyJd9o/G29b5JR3VzjFPxHze1KruY+0g2PQOQXQXImfUO6J5yP8MS61LNRP8z6MryIcFGKAMfuEMJA55KMHMsSrZOYFKqF++ZpmTJmyOObb5RThKwc+BKIUl+qh/FSZg2CtpqnjEBkmqn87NSmuRUu9aBD607PxpcDzwBFZD19FinvTyq41ObM5jrlilcQLCki5RKgWl/+HEDUuT3UJZgJRxEEc5xRdpbge654DDSuwRBm1g3BJHeC4o1kCCEvhQOK/8GqSrHFOlTtfV+RD9jxYJ83c4bDYn0Sut3THtlzYCX8uUDOzEQfXdU/y078KwHLsRwUuVCNU/VF3B9sMxicHPlcnZTlbRa0basXQyYzzbYtFmsOFBg06kwl4iio62FIYkEECS1qqmp5kxyCwkejDDA/UwlSMLsLtYkIbSMc8EH7MhxxP1ojdPWP5WFYYfcNLca3VmMptWg6me8ihkDDyxPncW7+OhsmNaC3Q2Ivf9CzwslDxczbAY1OEUrLfd+Sa9GMYRQfrYJsdcebWt0BUhZJXiL34yxnXu0yl4ieQCC3IuA/E0N3a8gqkerub+kl89aMpD+9N+DNtlGzRrEsrrb9X5MIZnB9jO0ZwVbvJSwa57THPZfBHnc8Nl5+pfOeqeeM3dK3CJiZgbxbH5KBIn0N6v2he9N5MpC/UkzghAZwc65s7mHFvOAVa+vo9agfEopt4zZB3nNxA9kjT6agloWMrPDy6Tse6hID9HrxXpQDTHLM8rbjqnwDo7OxS2I+8jlfVSdJ1dJ+8AHedmlHGzBACXJMu9majwHObrA28oqt6VM0Ehppd6RW6QNd5qbBkeV91nviYSPEFhFY4w0cRwPiB1ETL2BpyR6cyazJ8Ne0QuMU/xcFzO7yVVADeL5kzgaIQ8Yf1fHLT2SnHdo1HKq/1FIk6em3wxwmTYsM42OIJy3tW5iAcUfY5OtoaMHAteWOt5EFqJhvfevoAKV1WXF08WMSsgAMC1MsoKHEWxIOwpFLBoW0kLNBkWRWoIsl5GjX5nnxC6VyaMHsZxuBVU72sC9SSGkSn+mlYXrkjR/Z6g/YTlfmYyZAyYT5eW+bwOJwq3tTCRBkcGZVNVb4hpeiJcHzjfTJUJ61531xwGtTtMMKN21C7iHGWLGnHy43TlCkbub3m7Xw2rQDwbkUPKHxf/YegpwzeDrB6MTbPNKX5JXUyAOvHVztsbEelhI0JUYBj4p1bR+5mpZ5jJsEzQ4B9mQ4EzljiJ1eiRvUC3TGmFOsepXHnCaDp/mC7i8g55/RyKei5pyovWTFlQ5TVFLJ8Ikf+6VxPcL55BeFOnEgFTQAWCUPDTHBiVx6OAE0mUCSW7T/F7kVqw4U1g5+dXFdMdu6VAcs37H7CtPg8Sddeu5ukszemcb8YPuZXsM2Bx/040tUUl0JHvKA4hso7AbuWjG9xZAuCWgS9T7WZ7g4HkDxjU4VPf1DsUnwck4N6Xl/KYiSGR4bPQxhwP21BIIuL4r+ybsXzIOyhS+eVvokiOHT8R2VNww7S1dXhCUJRAEs07d1O0eEfJ7V7T46OR7gNqbSJndvsw7fNzeJPgtQh4VEVN39ECwAv1iXQDOXJ8dAsZWNn4urY2tXJQLFe3LW7EtsjNjRitMBwHpZ2Drr1YkvT6kvgX0rJYo4OwgWDC9ICCmBy+1ZwgUub1z31JFxVvXGU38bjrQPTDxw9Z7QpJAuTR9qlgbZtFlORoBdXY4SRoA9M0mauqagcUT9Li2I8ZGaJEnfQiukxAGsA8EQP5YMk9HHqAgFAtUDVk8VCWTyfV6I3O5IMj+yeTU8Bb+CXKVU1h+R3hIi7+br5YlCAX6GkvtV5EEkaDzhzOagX4ZfYhXm+ujFzWffyx1k4C98459bmHoW++wTq1habiPjkfpuwdeCqfmx8m0CJ0GI7P0TQ+r2u4VcxlofiWaqGf8xGDMVJWHzVnzJyKhJtie4wvmLCg/EIk7PcBX+zczK/Pe4QGLQzZehSCFnz8G+iqXG67JK80ybJOtnxzgGrwKvVXFX1CeraJc+oBHeScShTxgbUYMSDexotv4W/tQOe88Ihl05cyJZnWSEAt3Rakx2l25QdR5Z3S0EG43VZkC3o42hKXORBGBlDA7Rnl5gWhDs7VROTQQMut8r95cYKBfg5V/LVylEwRaTWvQztzlMNiELO1/Ci6UNmzDzWbK6wh1rF52PFgdwXDDvY5t6tbsfsaLo1Aruy2PYKQwY80nNbzP+u7z4Fy6ZRv1zKnFdV7XWP8vNVtYn2Zj2b4q3FNVC155INib0+y1asztlHI/XkrrmX56cj3OM9ImPPWwtRtMpoAj0DN5J9h5qjb2gXvVab4XgliYDvUYaVU0GbCSdYsI+Y6q0UWiLbrmhge8TXB3B3QeC3XW/hW3e/nWfyHzrjxadKBn/+VZF8cC7xYsm2PBqa8A/NtZtKmmlnx6wgOt4lRbTOR8kNmznsuIFVm3asE+/JttUdSel7Xob4W7bWr75U/rymwmA9Uk4koDjJ5ZxOhPKouZcW/EUmRCvt5CsUQPWulm0vuNx0Ofxwy03+8FXVd4UpXVq7HJO6gz6+ATCRIFvVxOX5qenXYnAgZA/VJBbh4JDaQr3taP5i/oN3cSfgDaV5199D6RY2PJRopE273xUKUi8QL9/QsFG3XxFQOiF+w/lbltWpUVMLisbiCtIBR4NCD9Igs2LzskJc9ONznSI7RSEuwzA+kEuydrVx097SZXPQBS9GDSxIftoFynyyns6sm2t1xjDuOvAHea7UMUR9PZBWP3jv62b4Om86e10BHygvQDNod7V4q+6G353NSopruwunDPfIOL+B+1gM0rInErhAJMFLI4S+IsujWD0KgVYOOGUetO/mguHELUxFhWXZJ/o4VVC0YYOqnJlX9hIsQHo6PIkZiNnIAO63H/kWPRVOFSYVdx+VFp9jkFg/jtH5+0RbCZ0GGE8xvUbQuXaTd7gi1jnqioyb8dvZQNmnwKt7Sbf4KpXuFsbKn8maiBiUEtqXPGIkEwDqc7PzCcfQ7XbAbfxS6e9ioFTrlPloaxq10D0gT9As2Krk2/Uck3Kwy46nDO1XGZb5kUhOs4WOSWadRvbbMRx92Rt36GYIc4uAlF1gXFLTh8HU7N/GrtEkY9PCR3ryce53PVJC5VZaGMtSSEDZBACnmmJX2x+MSxJGnYdw1IKcAfuVKnWWwOw+XSbwNkUUtnVPfOLqk8Bs7Uq6mh+DRcYO6r/haLVIJ7t5Iw2hWEbfHumMsd7y1fcHAq4Hjwa4EsLhb/qoWsa1POAQKocbY64KoiobSnTYNxBkn4txWRHo/IKno1qk1f64NETbL5s4lEidvfW4jgShtFQ+VHnHHsDwITh6DPYnQ3rMPZ8QaUovd1Yuzl/zCUA26nwo9TFBduoGpGYceoJiELKk8QWVu22MDpP5n/q4h3cA5qLggQgrI+VaSIx31OAq8EJ4zc0YQihSiRkNs1v63s5qH3zG+BEudnQZdFo/QxmBK2n1xnleZOGPfAW5zB2dnPcDLI1X9/kdHeOhlrfJImbH1cJb+w/PGTA5day7C8iYAHhFQybqHjNXjOqyq0KgvI77nE5CY537eHlHb/fZ6dsUWH1rol0rCSOHOP7ZmMi9Dp2EDWwo3jPjhT1tjaHnWgTdYMFAEeSmDWW7FzOy6VX7HK/eT+doVfmHP1fwUMR/nLsTZKHzJ2z172v1man7tUNQwJ4ISG/ZAIVtoLHOt1g5pAWgw0d3kjPMIi2CHGH0ffma9PJ9ngJbnYk0lu3DgSuWfhvRXzFozF9tmk3fVNvgsdycRnqPrAsH1+yL3qr90Y4sRZti/tng8cASULkT+adDXEzfLmBemv8vdnOJIkyMEEc67ydiZtdNuZ0r5bWc48/zub2pMQJI5mFfDUVenYRGXHun0doR/fvTeNa2tQGfY5obsrGuSDldmaaqigmMHpv07p0SbachPoQwCK1DOkRO7PndVuDDD/ym9uzMOybBAhtzLAIOs3efYOOzFOibFDxfB/D7Ml8KMTvac2qRGkvZDEreoHfzQcqPOuwqhm1ndTMzyXCIWab6bCtlY4T+frZAyraWwMoW5selHkjX7X/lk8cKhfnyTDtaVafC2PztK2CdoOAYmSWsVRqGt2B4elPfwUJDyhvWjMGGn6hqYLojH4tA+U3yxwzG8tFxrqZTia+bu9cAprcUQLMFkn+7kQ79tV9nHX6ytP+ecT3ssaMW9niICpiE0/aYprRRVfHrl/+/JWP9DrLge839LeCjk/6M5AA5KJT6zs0NIF3jffWi/NVB+mLLrDHb9Eld8hA52Kd0VMb5Zyw1d28ZAsgQ3QYBu/w+tzyU18+o5brued1zRmfyvSCYjD8LRkcwnEDskCjxKXEv2vyAjofC/qsgXmZ5uPYTT8l4pj8DmHn//cNH30VlGqTtVmHjkjAixznn9kQgWpDfVpnjz1FgEoCDXS4yZ76GcEoweuU3ZreqqZlz+ro11zofKFCBQPcVMaGdvhhmKAlXtJIv87RYdOmPKEqp2dQWn+u8GIrQ1p9IGnxCnYwqV8du4rZRZ/GbYRY9HOMgAa9xB2Iprw75o55h0ZVoBu/8CqcgSOmpJu0mXSKm0QjprLjhpu+T6ccBU85GWEcAk47xQiuKXcw4OVEY3Yl+zLiRz0iOp4QTnxIeYt27PMXCXTSzkZy8ZaFwsnFqFDXXeD0FZCJnM6ZH2pvD0yjIsiH3MICpJCAaNqwnkvmGGprXAUUitfqiBoGBKmHkg3iChqu8G7NaO3XAhQAWSypqSQP7ZooZtFdPQGZdLzd03kQvex05ZstDDFSucLu24vydEsUrRQvbUU4um6VSlJ5labu6YrzJWaJPY5HK/4EuciUsI6Bh34fg40oZgDhFn+GD2/j9wMnUeo2ryAj8KiGw9VTB6wVRfzitID0R9iTPr/Rg6ggMRa9oyw7DnSsVX1AIZ9pg9C/pId1287tKktVTI08QUR5R20k5gOiMsgvzQUspH49RY3KN6HfcuZSmfwAKjFZt8zwqIyLbNmkNLTwvB9I2cQTA3UQJ0IN3Q3rcQC5Yl3bBd9jphPHxC3c3qF76pJhTNuamvBoFCkYn+ly9sTTIfq4MvQRHBkBUjkATnE6d3DrQC1DethUlnvrBxvZx6/K14eVipQSKyc1uNBEjtWMQeo4cihrmjBClVtDvAieFqWBzdu0Py9qbW9AbGkJXfW2rLd29CjPueJPr6EgkCtyi7kGRrWij77+sCJ8LqONqF5KYGDNNwuSxcHaH5nf9OLl7R2QVckdobfFDQ2FnXtz1xir8EBq5mPe0ACL0FY2St3rhQxFlkZ14ovyJ/G61q6qVFkrydby3+vSjzVCRFJXZ9UniuJvW3BGN/452B5TGdTKAXMsRE9QJ8CbcnCVm/pqVMVeyLvNt71KY7186WPh1U22rq5z0Xvk+QfJj90XkN+PQWYOBqKRAEh2sD1kHH6IKM7XeMpRZPts6hjOMdy0SmtqLEhfGHzqX8NcaXvIYOAHykoRpkyglYITmeH9/nV5TdnEFJ84rY6hcih/DWiOkF7WraISTjZBjTIHz7V+SIIhgj0rG0KPmx1FYdfujMm26iY8FjNII6aAjXjU4xPvpTgfVnZAwJNnw9kNxxJ/Bwf9QAHZ2vCkrwTy9KfUZJbfeYKMLMh6vaDBzxqpn6fZsW1qsNcMtvhh32q5pd4UHUFFGBIF2r84YH2VYztK3tyeGe5HQprgKU92gWqk2RUX6xnnIL0I84OhI5a42ANM4WmpOkt9Z143WugCdNf4CVLQKvRbAFL3TpZUzTsaeF8Fq0bwEneBETm+Q6Xcc+E3U/bhgl15ZhPcqBEwf+NH/Cw1Wbp8I9NJH1XSyBtJloBRkFSfx1IDN/K+i3zE4epQ0INkBE7JU9sSY0NeVIKeat5AmJZoJfImyfssumH5ss9UgVNOkvL3zeF4HFHN+e3OJLiDJE0uxnepPmDK4yaxTlMSSyQSbYcwVY0SRAi0BpEwuJzRlMxSnsLQDK9tQ+CYjOVsX9/7fV6ceRvH2I43b6sc011Tuv1iw18f0ELFKCnOmKbdvlrnO2R3bHTFt0bnGJQqsHYs00Fw72hArzieAILV5F2fJ6HDBx0Mv4Og31DT0JwLCXSMLgZF6scBzH6iMSgORFROPmTKnOTIBZYsym6P7B3Qqfl59iup3M8zQQD9MdeS0AF93M5L+d8Cny8K3sYGiG+kgzOA6M8AyfvpOJvv7Ce3xrttJ6UxrVk4VdR5vNasDrZv9Ubm2dGGspX/se06JFobQCyx0Sj4BN1F9ORbjIsKbWPI2g1F69v9BZZKNxTXooRJo4N/12c5wEOKZ5WoKo4Y31Yiarmz0+KA+esBmYUZ3YRoTOaDm/dlt+DtatzITtUQMGzHt+is+bek5+7hcfKvauIRwW0KiWsPjsjiY/5fgaIv4bvTHHjm7xTlx1DlTzolRY5OyVQRCzFIa58KRyCgU8MY8Jp5iFRaHF3YGkH1FU2ZaVzlunRYFs65J0BPYz3EYP4bhaptlNrPRCdGz88jbjPAPIzCzYOZu5suvshdroRSVWgibuU3Q+rZHbeVTXN3pypf/X62rRAlVfk71tr5ctUTqvF8H/N7OVNZEpinB08VaYW+cee6WOiufyAgvLzTD4R6XWbgF7U1edGKZDCKmtlg+QtnaNbQ9Ix9BwBZ3jye+5GabwGz4tfZP7axCPwYNKIbBYYTQItL5MSjBU01bi+WHt+n5msOMr0Z3TjEtF6pj6cHo6XLrT2qvYB9apkZ6GwT3I7tWa2+l/kfqMtv/ma4ZiQ1itHMbdlGqRKa4Te16RPY+BigDOwX62slVRy00FGAzlcSMz3vLk/PW2JuowYXtT+wetgNH3ai4TF4KWM2b4iIvAdLBTxZl/4PtoZYewop7zpViHgGMV0Y8erxka+Qg+YuFjMDqvV9yU33HLssTVjYdC1XOkDPPXLZQpvnYAdTDM5pHq3vBiPuYOF8cLLY9Eq9+fjoKuJRVKwo51ZiH54IVgHRv9DhKZNqGS7jIJrY7fh0G6wzPgp1Oae832uK7HihjwO+1jwt6EdzjUtIAADn4/u7AwvPv5K7/PXsq5DGpii/JaMmad0ZDcPHNfwtP9DZvuDC/xmKIqj7AMufUjiC0ks8XXX5r6/+3vAlYcP5jJfyDTGND7HOWZauHTzjlsVk+GjbtR1r0bk3bTgCEx9neq+Y6yo9PwcjcShPvQpMLD0fHS7agcP+7cAUfG9sNZd5Sh6jqw7y+YWHr7F611I6KIUJOwnIXrLRKFAPvAtOxoF64t22030+fBjfOLWbE2w8O15yXCudc15oubg+2LQtD80JShftgf/jEKJ+Yp3Sq4NlC5CIV0ZnXMChBfnoc4dEn0K4AhYaToSyi7PcGmcP0LLtkG1ky0agZ8PId5lF9xKWebDeAt5AanlGxqDruyDPJazKUQDPCoXFqON06n8lFrDKLmROlcsc/+9844/IjBfT+jXPUBWVj2LbgWYF9dyoSmZu78hG8n8f115rWsK6+phA5cXTDs27qStX0jUDmDWagr25R8Htad8Xqrd4TofpT68aal1xZLReLwpaCvyChmP4DRWaQAOIuG2ZLJbv5BRTrVJk8cih2X1HpSyMsfGgMlvmCJE/In00Jfb25So/ZK3ABhrYHMlYxlsFVF6a/k0zvjjkEukU2Pmow76Wp12DZJNbaWxl5BMsL2gNmzKkCeYYSp+Cv0WrEmjl1hQrcQ6g+4BViOWlIRD6/kpiEhLsAQLCoHSFSm/1cjwBE4y4vtJnnDlWyJ15AGWJD8SDQs6XLwUB7YRhLSdVH6MMgcC2aa59DwoOivXcghKReJ6rmfQMNO0pqwk4XTxzZe8B/c+CYjHmNl07+b/eQmE7WBCjG86NiqqvKMYsIoDV/jKcKxgm8/Mtwn/O8YrocHGtz0nCdkibPvSJJsTnqOlrRRG0Uq3dDpcvweo3ADd8/tG7UqzCy7xACzadAjD6ndBZXeeG5bvMMgEIq/qQwwtOh2Cu45iQfkA11FbYtRiVK0v+okaVOGFbQYItvWCbZNyiIgKY/mHRshGZEi7kHvV/K5ZKT6V/gDtta0mgOF1GSuddZB+xZLmX4B+ZnCLzLUQ/sZKQWN6zK6v2+JlGtuL2CkLIALZh9OO7hJddXOk6rySPNr7EA1u0wEpvf8D7kig3XGruCHEP7UwAtn41LgXFlH9QQy+eOMbEHktJ3vYITuTe82VhsHQWAnwb02UchZJ8YTwQKb5REZ2xtbU3rf/ImlVdv8CkcfofXrYrcnaOBq3NtVrjdNHCG3hvBM5LqnlNaGdALeoQz6qzv3hER8UTQfwrkh6U6ZYBJgY0disIIg5zhBWAa6EWCF0hqQGECiyp+LW5MYKNAeyjsRXZtoqZcGbl3ovpbGsM7nQHzh4srkhp7DymPRz5Ow3iA2GX2btsr6Cdc2zJ9yOF04HQwMi1EuPUBsBzXTN6p3piPpy1n1/FH+5XFryeE9MhwRDC7D2fbqpeLCHAV6axwTtJLz7BqAU8O5+WDV/j+QCRD2DYjLrs1qkO13e5/i6LG6/9gsrW1cFKiwSwKTuQJyH6bVQcgLL48T+ncT7PPAWXYsQ5qJBRMnkZa98cKUzxVL59QDCMkq8LXOcaX06pA69GTC0v+c8ZWArbYty4kO056+WmJLq0qrYdoEe9jM4I2mdGeBqsEBmBI/IAJqXpzPzEkC/JpVlWvcZVStwISorULQhz2YwtSfxXT74B6OX1zmECptImRAEObWPZZMHjBOTEiQC8VBFu7uRmM2lnTRgC0r1hoKr/xDGJWPyXi9DP+XLQTvieIJxRBQFkOpCiUjgwxc0zzrHt3HiYNlutuHNOJsAwKntWTishDHDL1n/MP8b1/vEGSG3nfk9zmhxLvStVSDH34jkUjDghxEj8sf45jX9d46qhWfZBeOpdVc3ZR6wtBthd7aEDu1hfVb1mQ5AlazdGuur/WPib1TpiU94q8PZaJSI0I6pP58dMXA9Q1vp87xzGjFPFZzJ6bcKlh3yt6fDyG9bEhKaTe3HFw+Twb76emX1qfI5ARZSCqCDQ4rxvCKoES5hDe7JO7llqTwInpCnqN/jxOwACBSiMHms6FyOIxC8RyAATos56rY8Vpd2Cc6WY1fkyhiLNV6tDqamKVKolWwORYe+1M5mCc1fM0znvdwRVmRJIHs96D5el7Ohkw9QO2Wv4goVRGFEtkSwTUsRPMAfWhOd1Z/jdUBOiEQp5d6gUHFJz1DuAklsaqtoPB1hVBgFcpU9DeFbba3zpOS+W4LRWeoq6CnTUltZENe5qNeGz9KPSOkWcTJYAXMqV0Wp8jw5k0Cj7xHLRFMFtAhArAcZ7qlKtzH/JbMGmTyViFUIR04cZBObTe7QKqmB5978OdLuhZghaldQ72b/KsC4P7r6RPuoHFCFVUneeHzR0v+MgAGxitJBDhDvSRZPLHKAPmubs2Zr/VimsK24+T7E7PQLBe0Q0OYohBGB4PejGXD/HvKDjen2jPTSoCaakqZ19FStefO2JNGtDkzsQHHdq4XSkedW72WD4uKmZEHFH7EZQ4J6faF6PrrcPD46T9ZMlDI7fjwu6kw1/Fp+90UyWtLwQOGATz7Gy/++oSheeXR3RLly8yOZOvoYGmbjBE8cmf/XJirILLPDPH6NAnNLowgIxvydRXHFGlcB7YZbitg3kIgUfcMdLFeh3Y+t1AVMZVC7oz2dnwafi8gC4uquEYx0v4uUnLNMqYiSV8++hCvXvWjvlbMv+tAxWr+yoiVkgj9txAXwgYnlHP/AbCzpdntFQk5hd0YTRbLYJGn5YL4P9zM4WHpiMjUN1W5GqVEouflGB76gMy8saiKC3D6XOp5tYwX1URRr940SsNdNlyzntTf/DgftQUafMSJEGaM/7j3Q1km35wsONuXGUH5byly193xQWjwaFtndyMNGDwIWbFasiKZg/kjH1GELGnsLu0jAPPsJuxmKqlFhG7Kc5tZjTnvFH5mvjKWZweet1mbir9PogJSpBjxPiAGXqVhLgtgIQCfjaGgzXkO255SeiNnOLmEGcaCrlXJh346to1FVO4wmnt1mp8Y/ykGUl9kyuA9B/11lC9WuVu3JYcBElfRy1tbJRWDKflM4RsuWvdamkuyxu8Guh5LlbQ9qV11WeuyKnWdqqgS8sCaL5FtIbJAaxd/eP0HAJVENm6UzxW2gEMRvLtX+nvh509WJD1YLZO408b1eE8Qpzwuo1myJIcWYDirwc4J0aDAK/8iETHvZhMdhHevkhsIPQWxqwj3/DJ70ef8VVNi017Ucl55QogqMM2inxVOwCRbWY6lOabPDOeXCkyd+yqaER11gfhNmCqWmUJAA5HcjO/BhSOpHmNzjJPcKi8DCNJMdn1ONyGbFjjcU/YGeJUCOwXfntl4BreLc2v2JhVF6h2DzGz9FuSM4GE+tMGBL+fvVIIfXB9iIu98Wctdw1AYQF3bwY3TnSnaZ4agv60EmXexl71B5mepklOo4kUzEW3fzpnnB8sS/LEao8w/YiNfP6mQskkjZvDQOKGMAHBAVXIyRTSmJH2mXS07UjzFdjGkDwnHTbwAGQKMXOslFAPDmIU2FjhDfdmJaBZRTer9JA/gWNP0Hfy5o1frdSz3B9dTtgIhQ1WVYSujQmRgPhUBkBB3Viebh5IDh5MPKT1cwEKEl8UTG9p5QagXCq0t/CvsA2bL8OdSewDzduH66aX4yrrbL+zU1H4h6YIofyJucnuErygY/h0z5irRzgmyTRP51+MGBRLw8/qUhqwrIR7lWOTastPvWwk1yIF30uLy6/mFBV77r9PhJ11PcNdfXUyzwMh8+JUFjyxBl7kEL9wifoYC6JXVFEEAg++1EWfzgzcu9oT0vEeqAT1Ig4dU6YplTMPy1NPKo6juAlcaYYYgDfGuAoRMO5zwA72J1mCpfyqd+/UGnTjtEQ+OZXGCaGb02aGxxZsF2yEJ718v1TOJzz09V5fFU5xPSz5RPcBtGFrQZU2ByB5nqFI0A8Mj1IcpLmDhHmSuLALOEnQ92Ud9colaYPMdh2Ea7n+Z2F8W2F3Y2PQyMlc8ZUdLIyggFyZevVv8gqENM6uyDNyQLJ0bbGqEjPsOqEU/bYmz5Itx98wUynyute/IVXZ3liDIPiMNg5ZreuSwxASv3Lqk/Vwl9EuqBtuABPag+Xs+T+ZnyNh+k5CjkpEIySCkiMp/Ew2fUCskibDK872NlWJ2UUuxiOJqYLEhLkbuk3rkyR1C6YaMRJEgeYgEYibaalcmA8WO9twCxUsXw6qF0Vi/9l3ee2R1o1YdOJGXsCOquX5d6O1oJBBMvBb/YJQxd6IrGBMqJgFEFUWTixqwf2Ja6f78dpLQxXebCTpEfNTGf5VJeFm7SbQzCae+Oqxy1iQ0nhjTeHT+LbBgXm/CPaMvOm3QQ6RVh66VWC8NecFAbHDx2m+P99U1EafOp66/6LBF+MPNblb1g/zw/r0i3Yb84M4JdUbyA15rRT8+h2qfhEX3GKMc57262zR6wIT+5zxSPS188E4HGwlBPJQjZzacAMJ+N3lfLQuzmHie/MTR+HMowUVbDPFNHYmGG988MnnvSzRSabdSiMQTqohRKAvfxkHi0GPEuTffqQXlxMOVKjDYjyGZ5fHCD1f84yi+BHHWZ+/KjhhbUL6nv4p1XwSAEPnjunVbn20pBRtaLTWdYKdOX8o2QgPGoH/NSpNyAHeWTG4lGKZSoZP6/vbvarpre3hEPopX0kJzNMLA56j8qe7N6ClbfTWGP837sZjdhbluAf/c66TVe5cCqno3gquUBKptqtAICQ1axHJidtzucajaKJeD+WbaSsELQETmMGOKTM84+3yb89KQnhqxUcgq+FL0+yvPpJ9jSp4r5VWuDpW6v6P2oEUfgsZE3mgfIkIaPjuvktg49bXoBbgmQEfNEMVfp1/OFaJz4dkhwdY5rvpsVHyOrKR9ZHzrq3vZXUkxe/eueTk3QQzxD8W7LjErug0SVUUCtmz38IoKo5g/VgPUjR2e+P9ECvcPk6OlON1qBMkebBwro5GtRwNYaaVypuJGiFEEovw+cecAFqK3vWsO/kX74nna+JxHjSmZr0m09vsnzAoVJYhsTbRt4sydnfvA1XqsU1et8SwjDyyKiHuoEBKb4QvmaQzwMmjhhSV07ArD4yDxKLrKJ6lhmJ7CFCQNAiSiwXB3LWB/2CI+Ym1o+dGi82AxI/1rmcpDQNEY2qCSzY/uvdBO3Bp0+MbLgiUsS+F7gDju88siBjZksVx6XWjr/KkLM4qloaxBr8eOVmF0t+WHt2LkG8ZCT3kxRk/iXJ6s214kYVxcc/X6laDU6ILBs0TA/HIqGZCdJ6tustY7p/Y76AzPp1+XoYX+w3cNCZlGHiWBz5ZCeTZrqoXm/bM71kMDJ6wG1eWWsgGD1kGcBjTcyUYsoczkyOFdKtj+sDpgXtcu9hwo8fKSka4hrNdfLhFHIoAiV4AS/xG2rZ5MXjXk05na7CGLkSzAs0YIKCCDurY7K1kNkWq07ucVyrAJlzgV4vN+H++guznxByzlPtitWgARWEZE0wafffxVNwDOCNuyf0wmWRJ9lX7ExDzV1QZrIX5BEI/ZxDLK3f/AcNeVPst8A+984Mx5UQH0YEdsQGRuQKGNV/JCxyGJLSz0qu+ncUfQ7bRpI57byCCQdGxw1GC6oMZZLkUNy0G6NQ93h3UsuR7MNP6P7YWo27yqNd6XapzFdSPpvW09SbSAFFqNa2nUH9fh8W/tMimXjKZ09PSIEPc45PLzrzHfRciPOcRWWHgjkPu95IarbFXFNGORONMz+DHZLawWLHKtVTGvwkecGbLt/g+FDGionDSVmzBxjnSDVYWcypW0KSkckj0x56CSnB4GpCuFQRdsEKZHYAc+NmHqPOte//gwIVFraYMI3kimJDX8YdK4qiVxvaCy+Ak0tv7bs9uC90U3sk7WvpfEw9h1UUNZ72hpolAB7TU4JBTIOG0uG2swy0ytvwAvnIo3EOilPBNDlFs44P/kpmVLWZv/uM1LujFAX3wWJqUR6Wy8o1PQxz7v0Zi/oovQqCBp8prEThwY5RITj7l7QOf7iFIePuQP+s+aTGl5UHffRRF2RWLkRy8tY9w6NO/miQqR2bw/140ySruspKLBUSwhw0P47y6mCyCtR2cVf3FozdCIkQOG1p3oSFNMUwj/Rcp9OvpzIHm6q+3ckP7K9j0kxfkc29vQuoHr86qZL8oh3bMRqlAO5MBTHZsLSg5PrLYrXCMuO4mWavKad1mFDMz9T2X/ziM13rhrjI/O2byW4u6YURfqXWtRrl9UR2p953vKfkhsRlZ2a9vkyKMTI8ZMhRp3stWyjaHyOfz9OSbtD52aEFS6WVWkTNrgPiYawoM8vMlzjE1+vywQHoCUCmamgpIKpZ8Ac3EDmi+LLQJRS0QS9jewdvoBFJHrjW7MrpB382eOkdU7krb2YeR1o9rguZEEg19bUIb4/Kb+lw8wDmTS8PqB/DOZ/yKZcO7Wjd9wleJCI5g2sbuCpRhIz0i/yiAXin54Dp826sBc5Wt7VSRMoUVJvEwK8HTtku3zQCF4HIaDnJZCxG2jFfstCKcpjSALAckijrkC/8ZBey0MB6Lhfdsk02LUoTC2c15sbqgnzmuhVvH9t82TFTTrspEVYf37qHwvbcuhU9w1kOBnVTlpzrqlpV3MOpPzovOQOSsIHwMBCQJPzELmlSmdjfKuNdmEhK2RmGptmYax2erlNv8ZaDlrjbDdNzn8N7OHcFthWKP4btsk9U+XWvMmpa3iCMEuAEVUEMUJWXyvmzM+dQU4XqBt4E9H9M5YrHHGlquTiWgcQMTsZXTzGIPeUKkUFxQcR7xgSE5jv3xYGrPx7Q/6Co/sG7AupYGXYzxFoJ/X2KuKLVBs1RRWeZOhbsDME8oPfUrAZqjPzl6XQ7xXyLSSjq7GbE/HVrwVhsDTUzFpuQhmwUo5p6aazOSqN/Fs05cLQXEtT3qRd5x5pFsjNop68Sr27rw4XSn4obDyfr42t+hFFLZLPv4bUDO/4f7AlpWVSbCOBI9hgSXcO1GqDX+7g3jxoTcWk92jmVAwwDJqFe+LapUTAiP9//eqrbFoIQtAE8r5rnGuehx6EgKGv2lOxdP5MOWiyDbloTUHjAVvu/cxbCUvOCPqOgcEBdBJwO5jnxxZ4pa/ZzYpfgMeEpHJxJtB1qxjsVQF2gyd0gjoMqHn/7dqP2GgWLWWDbT2FQ721zw5fS/lHHGKNj9Kp5qT7Kc7T/PvCKdE4t4PEBiyAu4Y4E3jRE5HDeGUia71zNptacRQYi/h/jahGuKGwG0C/loQ2w3+xlIRQHLqHA/P4NVZQqG0XOB51dAu/chk8Z7EDKhJs2AIyZ8+gD4bD1aHwQiO3ueU2vKgLoc5fl3Q8Wuheiw+L+fge2OPYYxOimV7Fi10/6H23sm29AJojVUdENYavyt3qY8GfG3VAMYOYGb0cahzpwXNicVbmowhX8PVoZFIR81SxHo68rCHQenZC6wKHgzot3b8Hb7x4MK9ADb7sxO/RmIPae13G03mBs8MX5gJQCvrTSRUKzp7gawE0eWo8QpMdiuiHhhocQHHWSqm8szoAaoaJ/z6nz2Rx2P1cHKP41HUEgRY8zHUKjDlTHNT0P1drQOnboCOd7QwzlzJ0IwkB210PfOhEDQe7wvEo1r51IFhOw3m6Thl2TTMGATbdDNZsVMmoVL/4VWoznNLKo2aTkQNkLOxYtgTjW7xvyATUQkuusi34Hg//n2soWHrONDqhyHXI806WaeD7FQJ7EyHTwuCnrgltUIWtyyiVz0ZM2SG1bq0dglXsMPZbNF5fDdoPUx3Ej9rdI5Nr6K9glFSC8j/of82eztygfV8uoxLc2EFxUaNyKHqo3hMc9RRokl3Ij68bIWqQxHht2rSWfx2/X/idL4m/91H18oqHaKiB6/MFfteAcKjBYuK2IQ8VnTRj4BThMdb3u2jsBvuIZ4JtItfsysqdHtVgR1IC9vW2Yt5kNDghGZ3m00rO+zyqXhL2o4fAy+vQSRUwLK/11+njtYGQfIPMhaKai+9YOH2/y6AkuRnf5tny1bBwAdc0LKfYItD+ZXvZfc1Dg48utF1d381oYJ9vTm9CcbxGTmujCM0Skzy5uYiqXqTCQRNHiHEF9jP1QblAVAgF4Agw9SYqWOVxFHPwQgelxSaLeUx8bLw9uSNwfNF44yVc1qkv1/GpQCCFeNAQ8dtdlv5LiCmDaqFRpzmzp+f2RcL4Da/edVVEJTZggE7tu9hre720/Pa3lQW7B9n3hfQQvsjZuZA7bSaAkoIUklk/CAjFMviPVDQG2VaT6XtJl1kqLgr2P+FmO6x612qQplX1WHlze5kSeehBedTrA45CnLWnKAb/8NbZ5LmGIKVPUxXm1dhDXxUTWh5pneFACgWLvZKA9JaBWI04Ssn+w5hSv7zQP3wIoqZSHZjbJHmWzQmB2omqT5Ljg+nAClYaN0y/25g6uQ1IV39FTzAba6GMAtwpyDefRr90aicvKyCftSKW7DP58z9WkQUBctVbAtB6bF+c4jymgMjQH0K/gf+wFf2lFHfwrXS4tmWlAQDkAl8xs0GoVRkF1mV2HXFp9vOCgepX7Crbt/o74YjDqZu9JntnqaXaeIFVHFG9qbodCObpV+q8g9Ka2O9kwKdwFvjDwG5QuT8fUY1xmjTFfmDQzIMke+xDSO6YAVkJkNlWTK3h6+wR8U8kOxoF4/f+ncbyuBQxsDBYMyj/BaqmBUCfp2KZKr3xbqRXj2Md4fDIMwrja5Jlrij+rr0SenawAEDpWTYOLJjB+7C5D7gzTmakXmh3RtNjAN2X04eqqTdZrQEA+eHHEcscLaxGT3zTRJJUtAnOAfGm/eWCe8k+3TlbAJ2oViNsN1ZJkKSd7NMT20I8uHtdKcrBUd42UV3Yt2AXjZTWXwdinmbqiMRQzjlircDylkZVIpL03reBjwDrOyHm1OCD3FGZWnvnbhtxFoB/7swP5mTXAGwpGVr6LI2fuems7A8FbhpeWNsAB/2lwyM9lttQzvKaM+2pWrqAjVLjqRgpO4x0lvfceWQDydN1oDKaz7PWWeouO+zGiU5jsPRq1w61NFMXLC+WHVO4iKa2pgbIln/fxPhkHpir8ItfLyRJklSMjzbbtBkLSfhNV5hjnKXVpAVcabJxzZnwmSvKgWMCcP3oefKcPwuqruecBUzrCSl0f4sbvyGfH20Ws0dESQlymNs5zQqd4boJJcExc0JIlh+MyuWR3bMNBKOwRLhlmVyeHXddbhJ43u3Mqw0XCbIGeh6mdncytOe1VsvM4hNeNBzi1kVUfqV3UYWov5O4rsoCCIXagsjORPWmCmyjDcMNYBmkJ3A6ESZDb+QY6QZRE9A5YitmCGLuAq4Sed5VCqrI3387PmuJVfe1TN43Wfqb0hb28G6OANAJsbEIwVOsQuRIISPO3ZVS7rX35sNzqX/Qsy2SDbiXvJejRRS6EGc7Cwt/bFJxjnTTXgWrXbq0hyCpdNvCZ8DD+uCQGbMs+5zN2xcjQwu9t+wBGtZIpXkJFtqn21+Mv5KAUaMAlIVNW2FmYFp+6quFJsIZpAbjTUo+NZA3vMB28zIErjux4SmgQI80JXVgGeIlNmjPA2oym9J6U80jpLkNDCKVylZpaYGCzpheYNn3ZRTmIlXinZXyH4ZaG7/OPU4cA7y5cVbxSDRNaTGzRbDTiuIz8PqGCizntvQNQ9SnNOTuy5mySFu1w4NryTtl9ttr/3OlXDX3j+o8GeMaDzxfcdOHJHu8rBHyuCq6ethIJMyN2awMtiF+hDcTnRITXlzAwAfwlB7GC3vmoaON9EgNBfGtMITKm31tfb68+yvvDIjtvz6jKjcDJs2AKbc9mpT3RrKJjne6R1Rkox7CCGDadgqSNg/GOV4FZK+uvfAUaw5n1lYuuQBj8qx2Hb1FCI4J/1aWfFO0U71cehsJnG6jVgD85XGWi2SmDPZC7SlrIGvIuVjlm1runD4DuhJBTgdjYSv6OLPy3ghm9imEcgfMcDHTp/UrV7SWCto8jzvEQhQJLgfPn7Ko8ejbXH44V0dht7M0ZiILLrqCCplqALpDLHMGgUsFnRrNiXAWPjQP/k75EVBeJsIwbe4MN4G9rTnbjVmLdPtqeV1Z4JA8UEnLFYfEh8ZCffj6+T6/u4rXw1xwNYxqWHLapzSV8g5jUonZOaU6EdfPeGx2Via+JDqAMDucOKd0GavFr63v0ur1bz5BCpCClBscwOnjgQgb39tZuMqmuM6G8iwEbYVYOMCbE0sy3dT/vughLbzdI/NxN5jQT/LgtG05kcOu7ABLQ+6zX6jTjDcyB5ySAKS0TV8owjwEEzde1XdnsCnXzK/9D6vF0fsNYSRFt9iY6TxAKOWLq8GsxnV/aN9TAIBBhdrwLHD7nqrtiy4Eb+qJoSBB4H4AnqNuhgtMj1g3J/NJK6VgEwhS5mq9tjGN4O+goy5Sxiog5x3nOni6U61DKDubVQdf1A+F4jQLi1qXLjtNyDmf/xtgIh8R2uBJKKKnBDCmhqElEEo0yproXtzsXNtDusEXyNmQNOU+JbMJRxd8y33eg7tOBKRQGV6YT9FYqxcqvgQ+dCnBpveN6NLChhy+6cysiHEaagTgGElpiSU6gSpoIx7aVEF7PokXOq4dfn6NPH8o60e5M7Hh02fZxJ6CFRNivhFXhNaXfbkDXcGm3Dk2VF2w5+dtoCQ+muAGikWXVtZ+wL3N96cgkzBWxE5NCu6FLdOCDp268ZoGX8n3LEiSRqAlm8p6Jd+Ys9f2gzf7Agfu4sUVMYeJhYZ7v8h5gtQsstQiR42e/fxvO9JPDP2uLah+bZwSGdC4R0OAbwFpYQM58JuKxstIe0DEK9IKFL/3hlLlyYouxPBCFslljU/HiTwTMZBcpmWaSCgg6/qmkb6vJOIB5Q4cKD3kC+kUAPuhLZzzqbcKzlgHWjlK3WZYNKOtnrvDnvyXEjBFrFOpx8tuCP76/ojijvAVPZbr9CZ1XIOAjfV4ojD2ZbcPuPTTdA8qJ9sqjZtpYzr1A5q+YRT1/5hGOTg3jQb0JVjHoOg2qTVur97UQicDHD0oL+MhPSBbSPSkCjRfS/mSCfIfd1GUSxFdf2xXYPPzQY5+RwarP4Cl1eyhGDbCHhsT+4RNalZsEP27wATL/J2bKfSdll98j4zJY5Hnkict/sGAHm6onO9ZpPzt4dlXlibp5NmWFGRwQuNByyjJXYh+KNB+0JUIPHHqxU3+o7xp3Mu//N+yM6QvoD4B7xzRrPYYAZFg8JMIZl1/SAfLPF7j358rCVQYxb52Oinx98xkelRmZe0FxCXlVKPTx2KPr28HkhkVXH+NhK9MQccOutrhh3uIWOQxHKJ9/x6e+3OIx8hthwcjAAIxwpEjAYPxqujxohVVo1ow0wfni0ba9IGpzNEt9ul4ycLGKpV7NHOHZbO7xglNru3WYCQ3Zjd66i14qverZmu0AkO1H1RCPG+SoYHK7L8k6QvE6lYM1A5y+qmIABsJ1SG817pioCjPc0ZNca9KGMM2s17uGiYN0JsOe/gBqT8Qaw4zkesOvJ3YL6qQyrMqcuSLLxvqnidjqhRC8pfebTvHztkfs3YQc4uEQ5gFhgphWTmQsWdxlUlqlx4azf9RUQSHEjzDqj5jp1kEXoz6VXZlcgMjQRaMT0BGYtALLcrx/q+pCJ/tyaggJfj1S465K7uKx1cBkS2zgRBt21USc796ZIcN/pXSR9w9Z6+0CxJLP5+dOXQ+AcIt6SgyHIA6Xu+BslhANR+efgS9sQLNOonPfxvfrK+FxYmxwy31HLPysANtdJWo+4PgMKENneXLgBEezdeFVIStiZCVtKrcmMYCfDf/vcIF3AkA5dQ9wWT1dAoEeXEZiSZG92mdtxdvQ9jcmrBIQ76UKh5zh6Bwp++FiG7RMl0DRHTGq7vnZw3LSH6PQHKOa0TW4r7PlNPXwU9oBvmoW3poSagduw4837Q0rHsOyVgHeUd2AmDkhpeDQ31NRA6JEjsyMZQK1OSXSNYzA3uDixejdUIdYVAgmqNArX3BMY+zUyUtNzH0ZMBbBjTwnuyQznwoSDx4jHLvRDtE+cYZ88xwjPLPdOYwgKSoR6ZMduu7RFcwSAiTG9S7vBP6UZqtD8Uw0crTjO72m8eM6DiXxYR5LooiP8uTcqZuQANTBILRvlTNMgCP/8Chmq2HUHulB0ATa9dH0cT2Hrz/SAhewHDkKyhRo9tEyFyymxHabJTWflj07ixpNzxCakqQAyIbmu0PQwtTkcLNpfSuNLfvtiSC+PEVD5AAJAYDQ8M+27H6F9zxnXm+B1hQArNhwb3aEsxMX7SRI8Af4M8gCgXnL9bs9nkxwvNGgSQPl6LZLANXigf6aUPKsykDcKQfygSWyj1eJYMkC55GRnMLCTML1rvtHmnPQ/FUM7lKrr/CJu4mugkHiNDv0EI7ZiF7KNCPUToAaqBp1/8wxD7bpJwrl58GYAoWGlwiLiae9vHAG334ScUfitBXlTmCJIP6JMXiGRv/GItMQClom4g8I+IMhGoe98+E+3DkPwI33QOkppnWbGhvbMlUYp4teig3ST2Q1GAzIIMY8NH6vn2mlAH1pmgXxkcdWNRTMyiIG+HZJa+Mub4Wbm54lf4mJd5EMtYny+SM7yKOEFwIImEn8ciRv4eqyvBRFN89PEj9TtLEYQHDMdFqly8HxcBVIZ2uar5ObhYWDTBV+FDMbsRkau41ZMbwGfRPbZfhtmvCM/gNX969LnHPzEkYDcLU1BjIRuR7zHn6U5Dlw0rUKFiSq2boMhsDbjA1Tn8ytkw+5LJ8xzpSrIe4Dz9x5bixthIlxwIvq8YYT5dViETpHUm2Tk5z+N7nYkoLnA2WNVgEPLzaL88PQgMU4fd9dFoGVkV+vyriMLZLvjd9xiO0bicqsMPoiX6zXiVjqvW/Udb33U4OMV/ncBWVs5DBFlr6M3NmkY1cIxFrTglHTyHyoYiiwQsDX2gY80Kzls6D8t3OxIAKna8TuIAK283YVUJb9I+wxFWc62UN2A0D9xnLjLEG6SHXJKvQlxJRYy19acr3epCsxi4xFtEhoycqTs+jC/GdPXDb+ibb8csJfujZ3TdOWYfSZLPq3JR/YyfV8CclJrPEy1d+PyA3IwO5SdJjcESAUALBgm9N5Oz7xoku0XJMdGScGDp8CEW6h7IzLB3254nsctPuqmhoYYzN4pz6W9qIuaesxvJ3gzgZghSORuRk2yafgh8Bx/nl9jGi4j0fwmzs8XAToE41uiyekbYyc75FBFcInu8bKiRUjddrZD6bnJOC/NPKuyU7ppzSZX2iV0KcUIyy2lqya04pPi+d+/MPzK54q/PTGpXjPFGG617vBt1m9EUcNxKGeccvUCEsYXTBcHwxQHuEE3mGu5bMzqcpbPKZqmR8B4NgjzHS+UlkTh2Wn2amQ2RomKZYs53pda3bFzYxTEc2vMR95dSlK3Tn9S9nJ+JmkLMKdeLxRzu0BZn7V7Dm1IUi2lc9r3eB3wFRgtMzMhhq4Av/yrRlgHrxly9ZQL+xehQOm3lk7wNSTeukr90kionm/aPJ3mPBTqNdib4n9rncl98o1vuhDhmP4kuTBiaIhxJWajQu10xZG61wG1RFbeSldCq1oWJt2cRVcsYVgWsYZD3jaPcBEXC/26T9HDSzbBPBLOYYYERJx8nPuBIpkElgWMf3laqXjeMHSjg3aU4t2l8I7TVXyXsOmkDO7YRib/LzML8LGPEJJqq5vyocpKAxnjQnIbRj8fFQccK8GbGzJjvMj512pzgmdr3hBjxwYJ94tPjH2KMhmwpd6FM2XrLvdxy39p4wPwtpSkRHsR0BIQrCUSEkT7RgqKzbyE3VLqXHSDEblFGzaMl9T+nnLKuiVxj//KZNnzbnEcwKcUKBqJiW0ObdcA+7/lG1lEWu1vILzXrO5cuGrbAAildewk3LKAA9DdCz8m0VBXGCJGZH6luS1p05r/cDl4NUP7kD3oI0tK1/IFUIakRhxN4l1abCUWTl11FHFloXSr6qoIItfg7D2mbLstRpClaLPpXuIQ6rzcnWwX/ore4h/6ctB1HgRVe+C4EzsYMDoVqF82rkHdQFSylhZck6iMCPwsCHeny/+uSZpj58guDQJDez54eBtpWno9vLJOV53GkRUv7OgtCmqxLEY2ZgdAq+/FbFwLDv9qKs+zNstOG+g0nEcYwaFOyGsF8PgJ3TBxmiBVBU/bKqXl6yJDIR9hN8vdufYSPiNwaYKSpR/+mix+H0x2V9Bct+KXnG64UJAMroFe7+Cl+yLvJ5hSlxp//ltWdzmimFZa91sx6/i0zDyRt25V3NRB4Ws2bH4bvT6WyN2LJZOOATSUSlA6B/m+Ax1i7naoKnuC9PLiBmEROQ9zmrsF/3xTJ2tgOCYnC9aOCIlQnGVHTDBDJ1EKb/SMsIJGhIw2cArc1D618mHTQ9saKa7HJFtNPJfA7HrZwypf8endsCy0RtbliFuWXJjJJkGZhG7e9YCeYTnVh67DC/1MEPdHYye1l60kkgLvLLKJw8GQzr2DIkVOWMllXEznzZpFTeiIzmHe4KumLCnY+2mD7wdRVU6OyI1rgqcJHB4vLSQ5KhGAE1w7aU8pDRJPzIE2OzFoMkayIzrtIcmF+msw0/4iyDEnqv7cCundBBhUt1c9ri/E4yKryV0Qp69A3m/wi8yA0P6BqXMXs7Nf6wSnUIebYL+RGD/NQ2b1d7srF3TVyGjdY+i3+ZvlU2TJOFGy0JWEGQ82ftDMpPBBoApo7R/nZ1G8f50p5A8cT6gyaI3umB/kffhg90yV12Bq11D822V9+J1eXHVTqG/mrrvknadS7QF9Lvv//BZ+fKL5ASwQpJIPyXjKFtkhkuYxkm3/4ukZSY0YRjQ2nokPzGWWaqyP8LMSwxq2QdSyMjlBD4FRwi8UtZlZJ24AamNDB/GAXR/xgfpYrMGsBdMqyMwV05BTOrKTg4yku+bFdi50vvI2M8elac6e1YcA8sM0VUK4pVHzo2uiea3htPgFOeFwFceAvWoWuoOe9qwP/2pdGuN4TYAdlLFKVEt/2pIKPfkjeEEmaYW8aGfx3SLGIa2RxhqWgq8XmY+zO//161mRv3lTy5NO5mCvv4fL5ARglHAzzE/KjwCkFbw6P4tqjH92bD4K62UHwsN3dCPIoP0xNruvTUJt95umBLlywGd1/zTVNpDjvC7TLQu2r48o0RULcquhexRVMcKjgYUusf1RsB7ponsiYXmgqvGFsVkfA0LGNqZHG3GQH4hwIUUXr7obLvn5hMxVvtyFvWTCvOpE6GhA/E5S/sNbS+4oNJ5ouT3cCZV+nkFsKZYobu9ctJOI6CO5XKwCZVLd6lCEMmvaP7dwm4T09m40hDO+Wn+FK/SaIW5aVsWaGYv0EJjqyqe5q8QykDmOvOL1Mv+Kpc7VCAFuPx0+NuHLQibYMs4Z9ehwmTlb3C+sljYUvzcxrFHtoCYCyTDqaIl5YpMVIkIirkxEqn3d3Y/5Qj6D/MEE12wempKZtfa8lQX6YtijNKsvhMJ4xQlX+qdR9f4UmeDzlQWj93vYkOKMW+Qd2CjGnGyxTrPCL6wTF5ZD+FH2h5SsBOOlUOjSbZZQLWLAPf8jCNPtce5+DPJwlQxOPNqEO3evIyslF2ftPH/B8t8jjedg2Wv6RF6AIxDz/aS6RpgmgHmoVy0b7ptJm6QDqil4owZwx8cCtRAHn6PUsGpALBHbeJAY4RzsaYtFoysbH8+Ywca6s3o2oDvdzPf8UzWyGfFDEIUbI/u7EU62Va2BXPAKg52vSk1+UCviqNnuHDcs6oCAVud2KprrWuf2GetFr5eRR5amcvqwdfJ2+ewjWTy3GqUd3Cn76/shYVn/rmJvIYi9JqAqMy8CnHnk6tDU/xSRs+YSvgPHJUf8Xpo3E+mDDJlz6ALEJMOku5wDq6hfw/cXRFuFlA881GKqQ81hh/fCpKeBWSPG3O5uw1Gu6/mDv0nXBM1lVwwB4uVoB2ap0y7sQMjp7/NTIAYH224XTF30R2emy514MwkvDBSzhp+I2fMbmDT3Qf1s0Ti6D3kukdQC/vkF04z3HfE3kZ7sjeFKoqg4vfLdwxby31cmgkw7uBi6kgspbj07oC8Ad/5BzgihRStcwAAB3mCLZs2DFQA/m8UXtY4y+fnoo8AjPDlbBWjWhei9tgKqytBNLyS+mUs4jOKcMbX7pyRlqM+UWNLP20PyG/OxiboFxjXD1eDUIbvpw77yrhGs/f2mgglF+fgKhJAsuwo8yeeGnqs7uFjEvjRi3ej/qbiL9jHVoXA/92NGE39GnEbx66MmjOKPc0HTb/3GRzDQ7VuDCLnGFE30ci+5l5uGuYvRyjntuVHkjTnpzwigYC1iI/7PHc+Nuy+I82Dq/Q2eFw47ie2k0Z/QEFZCqQc8b9pOJwA40AL6wDcsKrbcxPvCDdMO+QoRbfgBwqtpMmJZDsvXrASuYO8AOGJBSRbHTO3tGWbeZXARBhW5TFrAAKuCubb49NCH9Fpa/N3bWqnRijMYk9sy08U4CYp+w78nDaWSDs68MYGv5FUYMXCpq3xuaF+0QTvA16DiJXIAl5ijsJAOPuFCah6c2KmwYYrDyMZlZpImSwRWwW0PxFHBIjsUOJha1Cao6kVOHFvf9i2SLkh3bpZL1P7R1dLZdx9oWl7lLb58A0hNCEnJLg8SnHqjSlyk9+mjrM7VW+IqrbxIA3EtrIvjXL47oQsjcHvKv5xqAjJ8/GTMj/cIVVNO1CONySgOVdi0ne2dFJmQZBy8at2LXEP2oZbAyNTERI6Q9E5ZeaTvczEqKVJPvd4ZjOmtma90UYOpwM3Lmf6yQ22ucIVTmkmJ6DcwI7+ulXZNqzUrWpO8BJg7yhj4pCudgM+I2lVbU/WvQhBD6CW4+Y+Q+ROX/5P9m+G+EuLwv93EmiMXqD5eiKUU02fFW/6ywtBZGVVd98ivs8qXjgWwCzuISJ0rHCVIM0Yb/h7fqhnKaioOVTCC67g/Dr+oAGW/0BNAhcThZmw39o3RII7ywls8tJJXRqNsR4/+IM2qbHvDV06v/p6N0QWA3NxQjZBt5QSNyFSCAChm+1G4m1WgABQFIKECDgqRu7NHeqjpmk19IhjQpaKxsrJEsw9qI962yF2DufAtNFmZOCgIlpcYmXMgeMJo36BiI88fKIV7ov7VqhLFez6ea5yFrWCaNe6t/a3lCePQz47eQ9AA2G/Jm6XGB35tMVp9PpndEwCXAyVsC38U9bqbvJ5kpgmNZ2OuOQaljAEGChAy2PRFp7qscHMBs73Rr9KPKbrYaydQaZxK7kEdJFDD+pswp/pLsxl6MfcxS40dC4i/6oNkoArIAl2+hEvK2p21j5yV0cf4bqoQnFyrOd2ncWoLqQDw0FUYB07c+5t2MEJkcQS/HPUN2VDmXNdEDqxfckfm6jPc73iHITPO+ISoPWsL6UqEaBaO8wDrz+1lbh/KHbvvWbLmTXoXJk4YXfN0s6mF+Pfm36bNEkJ4WaMTCy4O2Z+40H0DRUgHJKkCMMhD1kgM0qci7AfKTY5inwJC+cW/qla6zXutxZM5pc6O6dpUKi+AM00h4sT4CtAeN9/duxOBGtsBo1aHJd1bMk6Sz/RZP750Lwnpvug1hiZvnEjHkA7GBVs6Xr33pi9jEQ2gWQhtwZR/hjCr35nun2YRNTJFC8TO2/4QSVItNuD8gxagqqdGk9vaWeEoQ4AL5UMgC8779GIMbM5UNuokHyig1sT2zn3DSaE9TpuPp2Epd2FBNr1Ee0aKTUUjMrusUDRPwHPUrbT9qciCTrn8XWWiH7QkTMaUT245564iUQVzPCHgBp+WGL1fKCkt4OhQU/qqb8Fs4lcSTiU0EFVvtgEimUG9L11xQYQUeRhktjZa3P7WesnwqRDIqnWLm2IrIPxPAGXA2wgLSU41fwiVATTfwL8ub+ly8veJ8be6McwhyYAsGpIscwjXHDFvTxkaAFYFs52+W9F9VbVOzbp5s2aEYZKM3DcdJYobEfHzVmVw/QuoZWE0x2kk9hPNV5eRcPaDM85Uxu9fG+vXlO+ujNQgouxTZbfdUok8iWroz7lTiR7IaJxdiPUJO/WS46VgxoIzmbT9vuezp9E+/OGlDA5a8isdxsEwlX6QppYZDfDErfjIMUagJQCdVOAkU2msTuQv0KnBl2EF86qtPKzffeyO3AZfQ7bwL0161DzTWWKzaZO/1Zd6kWNLmPKOVz/05ydaDVh3B+RBRb7JrQTxlKh0bfd9COFK6sQk7IybTebZfzJUjJAiqwT5WAQTjlS2L43sbPMSakR+DQahlVxEht0NMnnmP0jdwI0g63k31AD5kP85xo0B3jaEf1njkBlXFIbm9FwE1lperifAg1MeiKCL5CbA6JBot99z3KBSzOyKEaOqy4Hk4CbEi7bGLKdpnXEuQ1EmLwj6TwDnaq8LsGUyBdwBsh96BQH5yTk2KURUDGt0NzPn43LKAaXK2UiVGaiWtAYyLeNcYRHXzASmZWiZoCjM7P84AQLJuFsRETPd0h6BMJiHWIcPEjqJGIWPaJMEKoawK++WsKNylpW5T3g8gfCvN+/5bRor+cs26HbTWe0BkT0WtxLmwDGvpyfCmhCYvgC5KBIGhW/bak9U1yJa8rQ8baR1wmMHfEenZ/HeQV79+itoYeb3zypemv4G5hSQqLuCrI1d5rvt1CoKnEN6nOa8p31t9rOLNOBxetnd2ekuBTyZ+9TaqQVZ3+zkSb6tO+A28SC44UYo3o4DLMs/bRC1teFd8SLCKuJHi4hFewrjeT7nw6BhNDF/rptTv9VsnyLvfkMNWPOohxZD1tWuOo9sPo8j62mYEoz1oghuk2x58u0oRpCa1v3ueQZXuG0a7dwiGgOWTjWDBt8toX+oTZC7eydivhXOzh1kZQ6w42YC2uF/HDGJKL5v2FYMwkIQKXfhEAV9yZIXb85kggnwFkg/i7pMtxdi/kTn9zfLB8oHmcPmjUPvl/fD0bpDIyQUPpwXcIDelHfnzd9oolHGNqQgpDwKPbiP5W/8c5sbrMdCX/BpHHb5ySaOW4nJjyOd/fEuYbFY3swiNdPAb/SXsIlRpQ2/S8uWMgQgdHRUZCoqDZEq188+2oUTzvj9Iz+Dqr3qffesGKC+YnE19cYP+1eW99E319Ek5C6KuIE+GKh3xCDRqs5OLVSareoV3AQCHvxTwZjAyTEwonBg5PhH6B92wmA0XyvXOEZqGJp6HIKJt/iy0VZApDd1CR/7XdDMIXVo7HLFv96zQ8t+3lvnjj8EUkK6z2EsFTG3nEcVmzsjyfYgLaEzwPD4M5ir4XaZ3pgvHbdeKt8bzZJDLL1PRKAtXMHVAIncgzBJfxjrxnc69MublJ/3q0IbIKvGmzT+dovS7rTHPoRXf+0VaDRXcrEHyfVaMvZ5wAS7cGVB5BlInQYMrA6MZ7p7cj1y8dirf0u9u4/6PVTokqN6F1MpMWg6G2ohMsnZdnFUmYO/YYQm/fDA00ys0igD81jRvmaF3SaAywC8lI63MRcvNoap5+ii/+K170cphzBnhefbrtSyThuZ+QAkfx0+uzYb700OOP9P0y3yKVvMkePWLPv4ZxvRjeGaDPTQqlNAdImwvaBFiBikdsYTTt2QHxNVTjexDZnbtUGtlMpcvBNUeosDd9VtQbNzl+lx9TiP7ImTj6VHaKuLZUXdZ748n4v9XVMHHt882SZ3D11b3p4X1BsL9HN0mzE4Iz2MRuO64g+11hwrUG7UM7VxdGEXfgSKjAf3fanJcQeK608YHFC+LAm+q13diM8rfKVoi6rVL7BFTCI3uM6cQtzl9a7ZWu0/AsOJSKmSNAcqtsVW7z44I4wi9TdvmKn7AzkjWncNDUicl7wxXySYfPsugqXrUBgyy8SM5yXcDpFu6/41QHzy0z6AQgXFQ4zlekheJ2f6ygW9bbqfcIrm4//ojlYVLs/WhHBCiDKqNMie09RpgiYp1LFejMYVAvPoqBv/CRFcHmiKgJ8BbHA9VqP8odjErZ1wtc/MI2wDDxQqCb8bF3OLL7Ay7leNmEPA4xyELx8QrbNxnGCTUh61j+v7SJ85QQXX6u8pg/hofOxUL4YJek7Na3NCGe7j022RWlLwkQ01jAAbqUwHLUoIj083wid4NiGMshdnp5VZdiY/ujK/FyXx3gZEVLgEPglXFdzozajPLhNzSpJmfQoGeltpJlbZWmqoLOB9aSR1X2clwXFy2aKzKHkgF8oRqsxRhD3UEqeR6Dha534qHhMFKPqsEbbuHyzunljjMBl6wo+0lnn05Ni8pH1s4k/JHj03ihzRsUohfKp6lWhSZJeTJGjvggb0gPueE2eQivXN/AXzO6xkDwq8ONdb/RS24kdp9qEewgLobMS5kvzhIoz3JWXoCy6F9vMMQgggLuuWpIsvAT4y3xe0Si2YsYZVuR79qwseDhaZFx6lXdCU+8lRl+OBCtIFlLYeBku8Q3UmK6E/cJ+zCtP4Sbepiz1LUWBNU5O/pKb3Ffr8mAYWsKjAeHH6fcNXYKK6KWPy/b/lW5hkoW7XlDmK9QwT+IYJK/hXG0cH5+eoq84+qZ2iho2+swxY0ot3ZSx0Nz5h3eU6djyD8JUUlTgyvKBWpQgMT91NRf1WChYmK/ZK6kjuZjqpdBoc1hZZNm1kkWaz5IEZjkcuhKsaB7BNUo6U1Hv25Bucu+6p0OCE0WGl/1e62CKeXgNpGOHHoa6itCZA9xqCEczdhi3RZ3H+HRjMyWigNbiEVQW6bG7R5symn5hWUK7UyAfSb2fQzAKV2wWAPOuhgY72DDiIEIe8ff/IKVLgm0q7skHYTI525JjPs9T/V9NJP9wJx7xLOgZqoELkXft5g1uti23LhvUgnQpb0l46uGgUP17QG/yw80FEOLWl4PaIg3bae82mzPiF9mP49J9eCqAzk7Cj8++8elx1/uMUKgkOTXIzO49B07O6ZE9fVIj+0xA793QrZphdkvcP3RWuysYlxX7MyDaFkE9UWDlbwh2PME4QykDefEx0wn9/d1TS651iXAMtzVUwyjGFoLzKfr9LgqV5NvFxljfYASdBEVK/b0vPSiAvfKPnyy9lgI21SC4gmFRoJ5XdslZmqqcRiNHDtRkI6J8/VdXpIKtQCkNyRbHV+S6wvojwHwBaADvpLtAsMJA7ygFHkcTrLozB3S9eAeobV0rlYDwp/D+fsBMqmBL2DpmPMv7MJDG2SAE1d0ywocx9+QGEa/7PZtXRvcLrCJwhihUwj4h7gA6ByGYMEErf2E12p1KV7m0VCgemv9iKHmYAAx7AXAH/P6ygRII8AyF9UDYY5rKnUXl5P+j5DHvNeawR87oAAinrIDIDya+9xZ4CbbDzdXFNf59TtX+H+JTNqrrLg1FB18efs1cbaPvzf0YeNeeRTzkji6QTiFmlQPl3/bEIww9iyr11gCOwoupQKJzD/W2+aAWj4Pm2xjNSRv0wztIp2aEQPaZJbbWlGU0lzPhyG4JHKa1q4C2r7cC6IzB+CCeOSHwELKhV3Qqq9Oyde14lkRYgYFf+51LrAB0jLLJM7iOBE+SPbTR6JVdaodFDCFMj0D0AzaubrLg7zA2GxkJLoSbTRv6iIGiUCTgyV/k9REEF0+2dAo/GRqPdRHWZgro+AoEdPwK1YHRCzN7jZAU54IEj3aEH1ShoyUhWaaxqh37dOiXuzkwF7yqZEexGfWaPtHGcpwfhsfaQqBXhh/UfTKXe1/oJJMnoKrIVJbKEtbcox5GJ+ZZZ4ImeD5UkzFWIaqocpTCvRChW1Y1tcIUxj5ld10GTS9L23VvpPfDXyOFM+dlI9h12fqhE/xaAvpyzzeK2HVQSUh6BLPv+Thp3OrCQVCVi7THqYlalOUtexbKSl1l3dhCeZsYmUluK9LmGHuhIdcimJtV211D/pPk2D+9lQbVXs+CdwO9bk2VA20SLkJnlDUvYm6jM6M9N9FHQqt7ou1yvPTnIikV3Ufdv+9SnLZwxh9a8XGfnve7+e9TaUb3RzJg7X+K+C/gP8zHvWbkyzm362uynQzUqskXl2UMwFpqRGZE6aZ7Kohp8OPsWh4v/7ur2f6FRfvhdQGJmeF3adQWT7NdwZqtRdq6DydfL8mNOGOl3JG7duKtikZ/7Suz2PvJUwqTNsqK0Dz+dPDVZXz0CiZhRNPrOv9sdY1CFAWIns7WMA2hpxcNPGvRU/bZ6SkL5nHhmRVQ4gwxMFlNXdHljHZquYtua60t+PbM+ZUdIjiTUR8yiGu8KMDfPsfig3+pyp270D6k8eIb7pqn+p7rzkE+dAAXnzj+e6Ec/PTuTQEp3UMCFMiZlncnwisPoH88ntNOIvVt5CrexUp3ZlSCoZuTh4XpPVLatPcqN3LlfNAKpWqSd0MMzb/XQHRtKMnC0Cu8DJIrQJwYWGlZ2xkq4OAEehaMC5J/EGmyt+wFZvBuTkdnraPZVhh0AVdYb9JFzjRwf57qCNrB+MKTZMGQnQcmF8/JNzhTLim0hzgvesp8FHfAE0OF9XDG3z0RJT/DvFJgwi6n5bL2PL/uZFyPbadRp6vbFaGCtnzNCp3pE0dJSZevRIeEcr75/bHUV2lNUReIB0SV/8C4o0i3+ZqTzBRXv6FbMdG1WcYy1HXCiyOoCRW7Y7S+4YKfvs5doUu1HKhzRAL7FhkQCIaqYrzukCj5PoPF2rJ4PJHkI1bBWPEfAJGxCJ0a/5a+Jx3tiYMut5XpZlOLHtIVNPyzc3/PrFb3p3e9z8EzU4GGnel6nAaOu/h5mPRzneHrhbP8efQYDP/qtIRRyO0ShmJklxfr47X0QUepuQ/9koxYDK4+aJQTm55RK6d95wgXk5XjS775JclVjW2qVTXBzvSOKKkg2yLIP1QC1D/5HXaPPacC5Ydy1PP2GCrTAQS+0v2gd1pkOgvMlzKQwXBU2CqYfbyREp7n82w4Lpl51ttm7F9LHnD3TjkPGcZF3MS7o5S3b1DzuYmB90qkb7I8eikS1w2UKvVECQIY0AH35DSwbV9h/HhBYI5gELnIb3FkXFZYxQGgdBq5b2cOOzrJ8Eo75Wrc2e8ACNu6LVzK+Osq36czyAEEVFGz9jXzTE9WtZwQLK7ys/ZXETnfRdtAHU3NLgyDqt3vV/CXt1Rqpyaso4CexYo5mCQNvAxDX4JuKQD7OM9QA+RU9NCRVqIVWSsQYQD1HYYjyAIiUW4TjE2nJF3E1Y5S7Dyetkbq2EvjiNbnnCc2Ji7dHD1B4TrEhjVm2VPlXYPx5OmMDlTwZND0pAE7bdgFmQ7lo9b4g81+jxwAjPtu8cjELQffNcyAD9yJbGMxUWYV1YBIEJxzzMIV3UbvWc53h3ngASLlRbUiyDPTOLLUgCdSaRt1ZqQfTe2OqPhU/PFKnHyX2Hwx3wtQh8UmvoHh0JAtsmnTLKOS97rvPkL23bHZX2e410Ieuo1qBPir1atlf+MyLinSGhqoUne+57qULg6DBQ5pdQvagR1jfSwutgkIt0F+gRm9Pb2snQdv4Di6QZtxk6hjUwwgiIPKjHhnVsUIpC2RwnzUyOhig1r0P7NKj4pQc9Sr16XactuOheKvBfTmqcanCPLYGBbiFDHbuxJWmgca2xryvzazoTWKOTmbDv6sccogV+WpXQpyG+f4hcY2Q6pMWrvWegNwfOcpWX8ru/6TENyilks8/VGG9uU8g5dnPOeLhvKboSAK2BCMw0kt11c9P348dEv2RqREpsn2+HPP2Ljpj2K8DaZNmjiYuvgffikW7948VnPSpqfIasYrdgtJtbDWqtYAG3KfedoSuCXV4G22YT4LJt5HrgHGdopAmDv8Q8qqMwSFFnRA72+xDdBP306lbvOwAwLGkyI2+5B7bqRRORLEblMyduJ3qLTpKXBc8FB1ZH5oNn2XlaNjQ/9AKNmpZxo25q1CUZNA95OMZGbcABVf2V/LSczl0DuSPKhaU23aeqIGLyG0WrdBUZuP5dQ5sHIOB8s9sxxnlTBLfsIdUThgosiBs9e2TMrFxF92WoNIi7mV5h2tvCncQSNFsBt0wdxw/Tav5kYxVoCnI2WlQEQ0gZ+BIFNdHWINFi344/wmnaiV+KHHJwjlSLDSRbOlTHRINdViMCgWzSH5KnViKxYZ4x0LMmOwQvrEHhE/2ie9xz4UG0CpRMHIMESlNyT5Gc3lic3E9P7Ng/kfNsgpsmC8IIJHTw+Q0QOgK7Is/WBC9TM8R2dfqPlwIGpNMqNNt+RtU/k0+QkhMzvrqqNWyU2+wkWmJmgvsiTiZ35kRWiMxNjCWeEoVwvDCz+niJAMb20WI7dqRCSlzu2F9Uyl/n4F6k8DcwJYZBBS6JfHSEtTUAFiBh6+PvNRkpK2/WccuiIuWy6oBAVMcSxPMsaC4Bu0ou790cGu93OCCRAvDN0F3mHLggylf6uFQLeRowauAXbAnoBycqev9FaPWVgoG8Ke8MDjC0BX0RVV0ucdUJ28DbTBL+I7/6hhfKrBY75Vf0Y2cWCEOi49Gl0BFE43NNYG/Ka/Hnsf7Jm09iIhUFl235g9azB2re06kcA1RKB4SoctMESKGreiOHYVfNjj4lLNfTAANT2SU0YYpjDMDgEJlwlXLhi48AzMPAE0F4pDWLmlfvMtiBOSaQ/2YpVGDqEUBut2MZoVUpyiy4UTapDIYQG1KxJ8uApkUgqtNuXSualx5I1m1tNJvY3VJfzi0OdYsmOkFCw9Q+n8m+wEyFQt0wKiPCdLymqQQBT8qb+imTfpfhpo2dsxR67YOD21HvnJJh/DiwP7R/BdH6IJMW1FytO8u7POL2Dhyds94tZXA6ZYRNKVhaWJ0wm4Qw6fOZeKnhntT9vVkBwlLwiPqG/TzcrLL/pTwP1S0MY0ZgyEqmFMMvMMF7KJ2mgSRNhq7Qz0JPA5djOJlrlb917lor6AOqVeI8ZUU8T/DKh/ip2u7QC5OOE0QUb6NkH1W2NeXlsQyHXLMbMXekiX7jHB0DHacICV3oOuFc0XoA40zxcnsMkRg5vuOuMGskDpXSRhGQIP8+SDtcsO7yWYjcM/11sdev9gC9XbhFhxd4AA2Q9ogIDfHfjb089IhO2XCJLoNuZ2gtgNZS0tP6QmEPM+63B1CAo88RtP6XVvwu6g5cILN9KEMAtlcFkBVVcrzROnKeWqkeohFhk4q4VlNCfCGRtbMQCryEBTjbuusDHKtkiriabCankjLJkYzCtqrKIAJh3id/NXoqIXzxGXUj4aWhmaz7OdMOO4QOyIduJoYwOzUOZLduJO84JzNgMckFaPatwGej/9BgQldHlp849N5jelk9R9dyZLmn//VmSaHqk7/qMZTBukYrQnatZEvcNSF1tgbMHXLa0eDPqSHVrvigIUJbXqm5FWYVF7Sxhs7q/rWyB81OwfPKb/6TzGHzQmMXHUDu2OF0As8fP5J0dLsTdcy1bjADkGDkESXWOxgNgnztF+AiI9EMvy5YBfH1z9Djy1vAqMcxMt5i+ZKJMDEKRt0Mr3e5NXNYlrAKUeqVMkx01JAMuqbY28TKOaiJ77vss0YVrFnnphpAM1th4QOeI8JL0ZuWsEJWDerpaAt+6qW1sigxIgc5nMgFiAAAA";var Wa=2.3,Xa=1.35,qa=3.3,ch=.07,Gm=.022,Ws=ch*Math.PI/2,di=(i,t,e)=>(e=Math.min(1,Math.max(0,(e-i)/(t-i))),e*e*(3-2*e)),Je=(i,t,e)=>i+(t-i)*e;window.makeSteel=(i,{reduced:t,onJoin:e})=>{let n=new Va({canvas:i,alpha:!0,antialias:!0,powerPreference:"high-performance"});n.toneMapping=Ps,n.toneMappingExposure=1.02,n.shadowMap.enabled=!0,n.shadowMap.type=Ti;let s=new ji,r=new qe(30,1,.1,80),a=new un;s.add(a);let o=new os(n),l=new ji,c=new Wt("#ff8412"),h=new Wt("#2f62c9"),m=c.clone(),u=(Y,ot)=>{let lt=new Si({side:je});return lt.color.set(Y).multiplyScalar(ot),lt},g=new we(new $n(30,16,30),u("#8f99a8",.62));g.material.side=Be,l.add(g);let _=new we(new Mn(29,29),u("#fff",1));_.rotation.x=-Math.PI/2,_.position.y=-7.5,l.add(_);let S=new we(new ts(14,14,3.4,40,1,!0),u("#fff",1));S.material=_.material,S.position.y=-6.2,l.add(S);let f=(Y,ot,lt,wt,vt,Zt,Gt)=>{let mt=new we(new Mn(wt,vt),u(Zt,Gt));mt.position.set(Y,ot,lt),mt.lookAt(0,0,0),l.add(mt)};f(-3,7.6,-1,9,4,"#fff",7),f(6,7.5,3,5,4,"#fff",3),f(-13,3,4,3.5,9,"#fff",6),f(11,-2.5,9,9,6,"#cfd8e6",1.5),f(3,-5,12,9,3,"#e8edf5",1.1),f(13.5,-3,1,4,6,"#ffffff",2.4),f(12,3,9,5,6,"#fff",3.4),f(2,2,-14,14,1.6,"#fff",4),f(13,1,-2,8,8,"#0a1030",.5),f(-9,0,-11,8,7,"#0a1030",.5),f(3,6.5,-9,10,4,"#141c3c",.5),f(-8,2,13,8,6,"#141c3c",.6);let p=null,T=Y=>{m.copy(c).lerp(h,Y),_.material.color.copy(m).lerp(new Wt("#d3e2f6"),.88).multiplyScalar(.66);let ot=o.fromScene(l,.02,.1,60);s.environment=ot.texture,p?.dispose(),p=ot},C=new Is("#fff",1.5);C.position.set(-3.5,9,4.5),C.castShadow=!0,C.shadow.mapSize.set(2048,2048),Object.assign(C.shadow.camera,{left:-8,right:8,top:8,bottom:-8,near:1,far:24}),C.shadow.radius=5,C.shadow.bias=-4e-4,C.shadow.normalBias=.03,s.add(C);let A=-1.15,E=new we(new Mn(60,60),new As({color:"#1a0f3a",opacity:.34}));E.rotation.x=-Math.PI/2,E.position.y=A,E.receiveShadow=!0,s.add(E);let b=new Es,d=2,y=Y=>{let ot=b.load(Y,()=>{--d||An()});return ot.wrapS=ot.wrapT=qi,ot.anisotropy=8,ot},D=y(oh),R=y(lh),B=(Y=>new bi({color:"#e6ebf1",metalness:1,roughness:.86,roughnessMap:R,normalMap:D,normalScale:new qt(.85,.85),vertexColors:!0,...Y}))({side:je}),P=new bi({color:"#dfe5ec",metalness:1,roughness:.3}),N=[],X=[Xa,Wa,Xa,Wa];{let Y=22,ot=7;for(let lt=0;lt<4;lt++){let wt=X[lt]-(lt===0||lt===3?Ws*.5:Ws);for(let vt=0;vt<=Y;vt++)N.push({k:lt,len:wt,f:vt/Y,ds:vt?wt/Y:0});if(lt<3)for(let vt=1;vt<ot;vt++)N.push({k:lt,b:lt,ds:Ws/ot,f:-1})}for(let lt=1;lt<N.length;lt++)N[lt].f===0&&(N[lt].ds=Ws/7)}let q=N.length,k=21,Q=q*k*2+(q*2+k*2)*2,W=new Float32Array(Q*3),tt=new Float32Array(Q*2),_t=new Float32Array(Q*3).fill(1),bt=[],Yt=0;N.forEach((Y,ot)=>{Yt+=Y.ds,Y.s=Yt});let J=(Y,ot,lt)=>Y*k+ot+lt*q*k;for(let Y=0;Y<q-1;Y++)for(let ot=0;ot<k-1;ot++){let lt=J(Y,ot,0),wt=J(Y+1,ot,0),vt=J(Y,ot+1,0),Zt=J(Y+1,ot+1,0),Gt=q*k;bt.push(lt,wt,vt,wt,Zt,vt,lt+Gt,vt+Gt,wt+Gt,wt+Gt,vt+Gt,Zt+Gt)}let xt=[],Mt=q*k*2,It=Y=>{let ot=Mt;return Y.forEach(([lt,wt],vt)=>{xt.push([Mt,lt,wt,0],[Mt+1,lt,wt,1]),vt&&bt.push(Mt-2,Mt-1,Mt,Mt-1,Mt+1,Mt),Mt+=2}),ot};It([...Array(q)].map((Y,ot)=>[ot,0])),It([...Array(q)].map((Y,ot)=>[ot,k-1]).reverse()),It([...Array(k)].map((Y,ot)=>[0,ot]).reverse()),It([...Array(k)].map((Y,ot)=>[q-1,ot]));for(let Y=0;Y<q;Y++)for(let ot=0;ot<k;ot++)for(let lt=0;lt<2;lt++){let wt=J(Y,ot,lt);tt[wt*2]=N[Y].s/1.8,tt[wt*2+1]=ot/(k-1)*qa/1.8}let ut=new dn;ut.setAttribute("position",new He(W,3)),ut.setAttribute("uv",new He(tt,2)),ut.setAttribute("color",new He(_t,3)),ut.setIndex(bt);let Ot=new we(ut,B);Ot.castShadow=Ot.receiveShadow=!0,Ot.frustumCulled=!1,a.add(Ot);let ue=new Float32Array(q),Lt=new Float32Array(q),ne=new Float32Array(q),de=N.findIndex(Y=>Y.k===1&&Y.f===0),$t=N.findIndex(Y=>Y.k===1&&Y.f===1);function Ee(Y){let ot=Math.PI/2,lt=[di(0,.4,Y)*ot,di(.26,.68,Y)*ot,di(.6,1,Y)*ot],wt=Wa-Ws;for(let mt=de;mt<=$t;mt++)ue[mt]=-wt/2+N[mt].f*wt,Lt[mt]=0,ne[mt]=0;let vt=0,Zt=wt/2,Gt=0;for(let mt=$t+1;mt<q;mt++){let Xt=N[mt],re=Xt.f===-1||Xt.f===0?Xt.f===0?Xt.k-1:Xt.b:-1,me=re>=0?lt[re]/7:0;vt+=me;let jt=vt-me/2;Zt+=Math.cos(jt)*Xt.ds,Gt+=Math.sin(jt)*Xt.ds,ue[mt]=Zt,Lt[mt]=Gt,ne[mt]=vt}vt=0,Zt=-wt/2,Gt=0;for(let mt=de-1;mt>=0;mt--){let Xt=N[mt+1].ds,re=N[mt+1].f===-1||N[mt+1].f===0,me=re?lt[0]/7:0;vt+=me;let jt=vt-me/2;Zt-=Math.cos(jt)*Xt,Gt+=Math.sin(jt)*Xt,ue[mt]=Zt,Lt[mt]=Gt,ne[mt]=-vt}for(let mt=0;mt<q;mt++){let Xt=N[mt],re=Math.sin(ne[mt]),me=-Math.cos(ne[mt]);for(let jt=0;jt<k;jt++){let Ke=jt/(k-1),kn=(Ke-.5)*qa,ln=Xt.f>=0?.1*(1-Math.max(Math.abs(2*Xt.f-1),Math.abs(2*Ke-1))):0;for(let wn=0;wn<2;wn++){let pn=J(mt,jt,wn),fi=ln-(wn?Gm:0);W[pn*3]=ue[mt]+re*fi,W[pn*3+1]=Lt[mt]+me*fi,W[pn*3+2]=kn;let pi=wn?Je(1,.16+.5*Math.pow(Math.abs(2*Ke-1),6),di(.45,1,Y)):1,v=pi*(Xt.f<0?.8:1);_t[pn*3]=_t[pn*3+1]=_t[pn*3+2]=v}}}for(let[mt,Xt,re,me]of xt){let jt=J(Xt,re,me);W[mt*3]=W[jt*3],W[mt*3+1]=W[jt*3+1],W[mt*3+2]=W[jt*3+2]}ut.attributes.position.needsUpdate=ut.attributes.color.needsUpdate=!0,ut.computeVertexNormals()}let se=(Y,ot,lt,wt,vt,Zt)=>{let Gt=new Mn(1,1,ot,lt),mt=Gt.attributes.position,Xt=[],re=new G;for(let jt=0;jt<mt.count;jt++){let Ke=Gt.attributes.uv.getX(jt),kn=Gt.attributes.uv.getY(jt),ln=Y(Ke,kn,re)??1;mt.setXYZ(jt,re.x,re.y,re.z),Gt.attributes.uv.setXY(jt,Ke*wt/1.8,kn*vt/1.8),Xt.push(ln,ln,ln)}Gt.setAttribute("color",new Oe(Xt,3)),Gt.computeVertexNormals();let me=new we(Gt,B);return me.castShadow=me.receiveShadow=!0,me},Re=(Y,ot,lt,wt,vt,Zt,Gt)=>{let mt=new we(new $n(Y,ot,lt),P);mt.position.set(wt,vt,Zt),mt.castShadow=mt.receiveShadow=!0,Gt.add(mt)},he=(Y,ot,lt,wt,vt)=>{for(let mt of[-.03,.03])Re(ot+.1*2,.1,.05,0,vt+lt/2+.1/2,wt+mt,Y),Re(ot+.1*2,.1,.05,0,vt-lt/2-.1/2,wt+mt,Y),Re(.1,lt,.05,ot/2+.1/2,vt,wt+mt,Y),Re(.1,lt,.05,-ot/2-.1/2,vt,wt+mt,Y);for(let mt of[-1,1])for(let Xt of[-1,1]){let re=new we(new ts(.035,.035,.17,12),P);re.rotation.x=Math.PI/2,re.position.set(mt*(ot/2+.1/2),vt+Xt*(lt/2+.1/2),wt),Y.add(re)}},Ce=Xa/2-ch*.2,ce=Wa+.03,Me=Xa+.03,tn=(Y,ot)=>.05*(1-Math.max(Math.abs(2*Y-1),Math.abs(2*ot-1))),Ie=new un,L=.42,Fe=-qa/2;a.add(Ie);{let Y=Ce-Me/2,ot=Fe,lt=Y+Me+L,wt=7,vt=(mt,Xt,re,me)=>{let jt=Math.PI/2;if(mt<.45){let Ke=mt/.45*jt;re.set(me,lt-Math.cos(Ke)*Xt,ot-Math.sin(Ke)*Xt)}else re.set(me,lt+(mt-.45)/.55*wt,ot-Xt)},Zt=L+Me,Gt=L;Ie.add(se((mt,Xt,re)=>vt(Xt,Zt,re,(mt-.5)*ce),2,60,ce,9),se((mt,Xt,re)=>vt(Xt,Gt,re,(.5-mt)*ce),2,60,ce,5));for(let mt of[-1,1])Ie.add(se((Xt,re,me)=>vt(re,mt>0?Je(Zt,Gt,Xt):Je(Gt,Zt,Xt),me,mt*ce/2),6,60,Me,9));he(Ie,ce,Me,Fe-.02,Ce)}let oe=new un,fe=7;a.add(oe);{let Y=(ot,lt,wt,vt)=>oe.add(se((Zt,Gt,mt)=>{mt.set(Je(ot,wt,Zt)*ce/2,Ce+Je(lt,vt,Zt)*Me/2,Fe-Gt*fe)},20,60,2.4,fe));Y(1,1,-1,1),Y(1,-1,1,1),Y(-1,1,-1,-1);for(let ot=0;ot<3;ot++)he(oe,ce,Me,Fe-.02-ot*2.3,Ce)}let rt=new un,pe=qa/2,Pt=1.25,Ut=3.05,M=1.75,x=Ce+.12;a.add(rt);{let Y=(wt,vt,Zt,Gt)=>{let mt=di(0,1,wt);Gt.set(vt*Je(ce,Ut,mt)/2,Je(Ce,x,mt)+Zt*Je(Me,M,mt)/2,pe+wt*Pt)};rt.add(se((wt,vt,Zt)=>Y(vt,2*wt-1,1,Zt),16,24,2.6,1.3),se((wt,vt,Zt)=>Y(vt,1-2*wt,-1,Zt),16,24,2.6,1.3),se((wt,vt,Zt)=>Y(vt,1,1-2*wt,Zt),16,24,1.5,1.3),se((wt,vt,Zt)=>Y(vt,-1,2*wt-1,Zt),16,24,1.5,1.3));let ot=new we(new Mn(ce-.14,Me-.14),new Si({color:"#0a0f26"}));ot.position.set(0,Ce,pe-.35),rt.add(ot),he(rt,ce,Me,pe+.02,Ce);let lt=.13;for(let wt of[-1,1])Re(Ut+lt*2,lt,.09,0,x+wt*(M/2+lt/2),pe+Pt,rt);for(let wt of[-1,1])Re(lt,M,.09,wt*(Ut/2+lt/2),x,pe+Pt,rt);for(let wt=1;wt<6;wt++)Re(Ut,.022,.12,0,x-M/2+M*wt/6,pe+Pt-.02,rt)}let F=15,et=34,j=[],st=new Float32Array(F*(et+1)*2*3),ct=[],$=new Float32Array(st.length),K=["#ffffff","#ffffff","#08104a","#ffffff","#e9eefc"].map(Y=>new Wt(Y));for(let Y=0;Y<F;Y++){let ot=K[(Y*3+(Y>>2))%5];j.push({x:-Ut/2+.16+(Ut-.32)*(Y*7%F)/(F-1),y:x-M/2+M*(1+(Y*2+(Y>>1))%5)/6,len:2.5+Y*37%11/11*1.7,ph:Y*1.93,sp:7+Y*5%7*.55});for(let lt=0;lt<=et;lt++)for(let wt=0;wt<2;wt++){let vt=(Y*(et+1)+lt)*2+wt;ot.toArray($,vt*3),lt<et&&!wt&&ct.push(vt,vt+1,vt+2,vt+1,vt+3,vt+2)}}let at=new dn;at.setAttribute("position",new He(st,3)),at.setAttribute("color",new He($,3)),at.setIndex(ct);let Tt=new we(at,new bi({vertexColors:!0,side:je,roughness:.55,metalness:0,envMapIntensity:.75}));Tt.castShadow=!0,Tt.frustumCulled=!1,rt.add(Tt);function w(Y,ot){j.forEach((lt,wt)=>{let vt=Math.min(1,Math.max(0,ot*1.5-wt%5*.1)),Zt=lt.len/et,Gt=lt.x,mt=lt.y,Xt=pe+Pt+.07,re=lt.x/Ut*.5;for(let me=0;me<=et;me++){let jt=me/et,Ke=Math.sin(jt*7.5-Y*lt.sp+lt.ph)*(.25+jt*.75),kn=Math.sin(jt*4.1-Y*lt.sp*.62+lt.ph*2.1)*jt,ln=Je(-1.52,.1-.42*jt*jt+Ke*.62,vt),wn=Je(0,re+kn*.42,vt),pn=.05;me&&(Xt+=Math.cos(ln)*Math.cos(wn)*Zt,Gt+=Math.cos(ln)*Math.sin(wn)*Zt,mt+=Math.sin(ln)*Zt);let fi=Math.max(mt,A-a.position.y+.02+wt*.002),pi=vt*Ke*.7,v=(wt*(et+1)+me)*2*3,I=Math.cos(pi)*pn,H=Math.sin(pi)*pn;st[v]=Gt-I,st[v+1]=fi-H,st[v+2]=Xt,st[v+3]=Gt+I,st[v+4]=fi+H,st[v+5]=Xt}}),at.attributes.position.needsUpdate=!0,at.computeVertexNormals()}let Z=!1,nt=Y=>{Y!==Z&&(Z=Y,e?.(Y))},z={p:0,tp:0,v:0,j:0,a:0,c:0,tc:0,yaw:0,tyaw:0},ht=0,pt=0,Dt=!0,it=0,Bt=-1,At=!0;function gt(){let Y=1-Math.pow(1-z.j,3);Ie.position.set(0,0,-(1-Y)*5),Ie.visible=At&&z.j>.001,oe.position.copy(Ie.position),oe.visible=!At&&z.j>.001,rt.position.set(0,0,(1-Y)*4.4),rt.visible=z.j>.001;let ot=1-di(.05,.5,z.p);a.rotation.y=(At?-.62-.2*ot:-.5-.72*ot)+z.yaw,a.scale.setScalar(At?1-.12*ot:Je(.92,1,Y)-.1*ot);let lt=(ue[0]+ue[q-1])/2*(1-di(.35,.8,z.p));a.position.set((At?Je(-.75,.35,Y):.1)-lt*Math.cos(a.rotation.y),Je(-.62,-.5,di(.3,1,z.p)),Je(.2,-.9,Y)+lt*Math.sin(a.rotation.y))}function Ht(){let Y=i.getBoundingClientRect();if(!Y.width)return;At=Y.width>800&&Y.width>Y.height*1.02;let ot=Math.min(devicePixelRatio||1,At?1.75:2);n.setPixelRatio(ot),n.setSize(Y.width,Y.height,!1);let lt=Y.width/Y.height;r.aspect=lt,At?(r.fov=30,r.position.set(0,4.3,12.7*Math.max(1,1.5/lt)),r.lookAt(0,.35,0),r.setViewOffset(Y.width,Y.height,-Y.width*Je(.2,.255,Math.min(1,Math.max(0,(lt-1.2)/.5))),-Y.height*.05,Y.width,Y.height)):(r.fov=34,r.position.set(0,5.2,16.6*Math.max(1,.61/lt)),r.lookAt(0,.2,0),r.setViewOffset(Y.width,Y.height,-Y.width*.05,-Y.height*(Y.width>600?.175:.115),Y.width,Y.height)),r.updateProjectionMatrix(),An()}function be(){gt(),n.render(s,r)}function $e(Y){let ot=Math.min(.034,Math.max(.001,(Y-pt)/1e3));pt=Y;let lt=!1;if(t){z.p=z.tp,z.c=z.tc;let mt=z.p>.985;nt(mt),z.j=z.a=mt?1:0,Ee(z.p),Bt!==z.c&&T(Bt=z.c),w(1.3,z.a),be(),ht=0;return}let wt=(z.tp-z.p)*150-z.v*21;z.v+=wt*ot,z.p+=z.v*ot,Math.abs(z.tp-z.p)+Math.abs(z.v)>8e-4?lt=!0:(z.p=z.tp,z.v=0),Ee(Math.min(1,Math.max(0,z.p)));let vt=z.tp>.985&&z.p>.97,Zt=0;z.j=Math.min(1,Math.max(0,z.j+(vt?ot/.75:-ot/.4))),nt(vt);let Gt=vt&&z.j===1?1:0;z.a+=(Gt-z.a)*(1-Math.exp(-ot*(Gt?2.6:7))),z.a<.002&&!Gt&&(z.a=0),(z.j>0&&z.j<1||z.a>0||vt)&&(lt=!0),Math.abs(z.tc-z.c)>.004?(z.c+=(z.tc-z.c)*(1-Math.exp(-ot*6)),lt=!0):z.c=z.tc,(Math.abs(Bt-z.c)>.01||z.c!==Bt&&z.c===z.tc)&&T(Bt=z.c),z.yaw+=(z.tyaw-z.yaw)*(1-Math.exp(-ot*5)),Math.abs(z.tyaw-z.yaw)>.0015&&(lt=!0),it+=ot,z.j>0&&w(it,z.a),be(),ht=lt&&Dt?requestAnimationFrame($e):0}function An(){!ht&&Dt&&d<=0&&(pt=performance.now(),ht=requestAnimationFrame($e))}return new IntersectionObserver(Y=>{Dt=Y[0].isIntersecting,Dt&&An()}).observe(i),new ResizeObserver(Ht).observe(i),T(Bt=0),Ee(0),Ht(),{set(Y){z.tp=Y,An()},jump(Y){z.p=z.tp=Y,z.v=0,An()},cool(Y){z.tc=Y?1:0,An()},yaw(Y){z.tyaw=Y,An()},st:z,info:()=>n.info.render}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
