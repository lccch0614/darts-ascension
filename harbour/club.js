(()=>{var Eu=0,Sl=1,Tu=2,tn=1,wu=2,ea=3,Li=0,It=1,jt=2,_i=0,br=1,Ml=2,bl=3,El=4,Au=5,Ji=100,Ru=101,Cu=102,Pu=103,Nu=104,Lu=200,Iu=201,Du=202,Uu=203,Ns=204,Ls=205,Ou=206,Fu=207,Bu=208,ku=209,zu=210,Vu=211,Gu=212,Hu=213,Wu=214,Is=0,Ds=1,Us=2,Tr=3,Os=4,Fs=5,Bs=6,ks=7,Rc=0,Xu=1,ju=2,ri=0,Cc=1,Pc=2,Nc=3,Lc=4,Ic=5,Dc=6,Uc=7,Oc=300,Qi=301,wr=302,jn=303,qn=304,fn=306,zs=1e3,vi=1001,Vs=1002,Tt=1003,qu=1004,Ca=1005,Ct=1006,Yn=1007,Zi=1008,Ft=1009,Fc=1010,Bc=1011,na=1012,Ro=1013,si=1014,ti=1015,yi=1016,Co=1017,Po=1018,sa=1020,kc=35902,zc=35899,Vc=1021,Gc=1022,qt=1023,Si=1026,$i=1027,Hc=1028,No=1029,Ar=1030,Lo=1031,Io=1033,rn=33776,an=33777,nn=33778,sn=33779,Gs=35840,Hs=35841,Ws=35842,Xs=35843,js=36196,qs=37492,Ys=37496,Js=37488,Ks=37489,Zs=37490,$s=37491,Qs=37808,eo=37809,to=37810,io=37811,ro=37812,ao=37813,no=37814,so=37815,oo=37816,lo=37817,co=37818,ho=37819,uo=37820,po=37821,fo=36492,mo=36494,go=36495,vo=36283,_o=36284,xo=36285,yo=36286,hn=2300,So=2301,Jn=2302,Tl=2303,wl=2400,Al=2401,Rl=2402,Yu=3200,Wc=0,Ju=1,Pi="",Lt="srgb",Rr="srgb-linear",un="linear",je="srgb",or=7680,Cl=519,Ku=512,Zu=513,$u=514,Do=515,Qu=516,ed=517,Uo=518,td=519,Pl=35044,Nl="300 es",ii=2e3,oa=2001;function id(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function rd(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function dn(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function ad(){let e=dn("canvas");return e.style.display="block",e}var Ll={},Cr=null;function Il(...e){let t="THREE."+e.shift();Cr?Cr("log",t,...e):console.log(t,...e)}function Xc(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let i=e[1];i&&i.isStackTrace?e[0]+=" "+i.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Le(...e){e=Xc(e);let t="THREE."+e.shift();if(Cr)Cr("warn",t,...e);else{let i=e[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...e)}}function Ne(...e){e=Xc(e);let t="THREE."+e.shift();if(Cr)Cr("error",t,...e);else{let i=e[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...e)}}function pn(...e){let t=e.join(" ");t in Ll||(Ll[t]=!0,Le(...e))}function nd(e,t,i){return new Promise(function(r,a){function n(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(n,i);break;default:r()}}setTimeout(n,i)})}var sd={[Is]:Ds,[Us]:Bs,[Os]:ks,[Tr]:Fs,[Ds]:Is,[Bs]:Us,[ks]:Os,[Fs]:Tr},Lr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,n=r.length;a<n;a++)r[a].call(this,e);e.target=null}}},At=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Kn=Math.PI/180,Mo=180/Math.PI;function Ir(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(At[e&255]+At[e>>8&255]+At[e>>16&255]+At[e>>24&255]+"-"+At[t&255]+At[t>>8&255]+"-"+At[t>>16&15|64]+At[t>>24&255]+"-"+At[i&63|128]+At[i>>8&255]+"-"+At[i>>16&255]+At[i>>24&255]+At[r&255]+At[r>>8&255]+At[r>>16&255]+At[r>>24&255]).toLowerCase()}function ze(e,t,i){return Math.max(t,Math.min(i,e))}function od(e,t){return(e%t+t)%t}function Zn(e,t,i){return(1-i)*e+i*t}function jr(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function Nt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var xe=class jc{constructor(t=0,i=0){jc.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let i=this.x,r=this.y,a=t.elements;return this.x=a[0]*i+a[3]*r+a[6],this.y=a[1]*i+a[4]*r+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=ze(this.x,t.x,i.x),this.y=ze(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=ze(this.x,t,i),this.y=ze(this.y,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(ze(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(ze(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){let r=Math.cos(i),a=Math.sin(i),n=this.x-t.x,s=this.y-t.y;return this.x=n*r-s*a+t.x,this.y=n*a+s*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Mi=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,n,s){let o=i[r+0],l=i[r+1],c=i[r+2],h=i[r+3],d=a[n+0],u=a[n+1],p=a[n+2],g=a[n+3];if(h!==g||o!==d||l!==u||c!==p){let v=o*d+l*u+c*p+h*g;v<0&&(d=-d,u=-u,p=-p,g=-g,v=-v);let f=1-s;if(v<.9995){let m=Math.acos(v),b=Math.sin(m);f=Math.sin(f*m)/b,s=Math.sin(s*m)/b,o=o*f+d*s,l=l*f+u*s,c=c*f+p*s,h=h*f+g*s}else{o=o*f+d*s,l=l*f+u*s,c=c*f+p*s,h=h*f+g*s;let m=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=m,l*=m,c*=m,h*=m}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,a,n){let s=i[r],o=i[r+1],l=i[r+2],c=i[r+3],h=a[n],d=a[n+1],u=a[n+2],p=a[n+3];return e[t]=s*p+c*h+o*u-l*d,e[t+1]=o*p+c*d+l*h-s*u,e[t+2]=l*p+c*u+s*d-o*h,e[t+3]=c*p-s*h-o*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,n=e._order,s=Math.cos,o=Math.sin,l=s(i/2),c=s(r/2),h=s(a/2),d=o(i/2),u=o(r/2),p=o(a/2);switch(n){case"XYZ":this._x=d*c*h+l*u*p,this._y=l*u*h-d*c*p,this._z=l*c*p+d*u*h,this._w=l*c*h-d*u*p;break;case"YXZ":this._x=d*c*h+l*u*p,this._y=l*u*h-d*c*p,this._z=l*c*p-d*u*h,this._w=l*c*h+d*u*p;break;case"ZXY":this._x=d*c*h-l*u*p,this._y=l*u*h+d*c*p,this._z=l*c*p+d*u*h,this._w=l*c*h-d*u*p;break;case"ZYX":this._x=d*c*h-l*u*p,this._y=l*u*h+d*c*p,this._z=l*c*p-d*u*h,this._w=l*c*h+d*u*p;break;case"YZX":this._x=d*c*h+l*u*p,this._y=l*u*h+d*c*p,this._z=l*c*p-d*u*h,this._w=l*c*h-d*u*p;break;case"XZY":this._x=d*c*h-l*u*p,this._y=l*u*h-d*c*p,this._z=l*c*p+d*u*h,this._w=l*c*h+d*u*p;break;default:Le("Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],c=t[6],h=t[10],d=i+s+h;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(c-o)*u,this._y=(a-l)*u,this._z=(n-r)*u}else if(i>s&&i>h){let u=2*Math.sqrt(1+i-s-h);this._w=(c-o)/u,this._x=.25*u,this._y=(r+n)/u,this._z=(a+l)/u}else if(s>h){let u=2*Math.sqrt(1+s-i-h);this._w=(a-l)/u,this._x=(r+n)/u,this._y=.25*u,this._z=(o+c)/u}else{let u=2*Math.sqrt(1+h-i-s);this._w=(n-r)/u,this._x=(a+l)/u,this._y=(o+c)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ze(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=t._x,o=t._y,l=t._z,c=t._w;return this._x=i*c+n*s+r*l-a*o,this._y=r*c+n*o+a*s-i*l,this._z=a*c+n*l+i*o-r*s,this._w=n*c-i*s-r*o-a*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=this.dot(e);s<0&&(i=-i,r=-r,a=-a,n=-n,s=-s);let o=1-t;if(s<.9995){let l=Math.acos(s),c=Math.sin(l);o=Math.sin(o*l)/c,t=Math.sin(t*l)/c,this._x=this._x*o+i*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+n*t,this._onChangeCallback()}else this._x=this._x*o+i*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+n*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class qc{constructor(t=0,i=0,r=0){qc.prototype.isVector3=!0,this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(Dl.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(Dl.setFromAxisAngle(t,i))}applyMatrix3(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[3]*r+n[6]*a,this.y=n[1]*i+n[4]*r+n[7]*a,this.z=n[2]*i+n[5]*r+n[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=t.elements,s=1/(n[3]*i+n[7]*r+n[11]*a+n[15]);return this.x=(n[0]*i+n[4]*r+n[8]*a+n[12])*s,this.y=(n[1]*i+n[5]*r+n[9]*a+n[13])*s,this.z=(n[2]*i+n[6]*r+n[10]*a+n[14])*s,this}applyQuaternion(t){let i=this.x,r=this.y,a=this.z,n=t.x,s=t.y,o=t.z,l=t.w,c=2*(s*a-o*r),h=2*(o*i-n*a),d=2*(n*r-s*i);return this.x=i+l*c+s*d-o*h,this.y=r+l*h+o*c-n*d,this.z=a+l*d+n*h-s*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[4]*r+n[8]*a,this.y=n[1]*i+n[5]*r+n[9]*a,this.z=n[2]*i+n[6]*r+n[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=ze(this.x,t.x,i.x),this.y=ze(this.y,t.y,i.y),this.z=ze(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=ze(this.x,t,i),this.y=ze(this.y,t,i),this.z=ze(this.z,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(ze(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){let r=t.x,a=t.y,n=t.z,s=i.x,o=i.y,l=i.z;return this.x=a*l-n*o,this.y=n*s-r*l,this.z=r*o-a*s,this}projectOnVector(t){let i=t.lengthSq();if(i===0)return this.set(0,0,0);let r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return $n.copy(this).projectOnVector(t),this.sub($n)}reflect(t){return this.sub($n.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(ze(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y,a=this.z-t.z;return i*i+r*r+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){let a=Math.sin(i)*t;return this.x=a*Math.sin(r),this.y=Math.cos(i)*t,this.z=a*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){let i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=a,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(t),this.y=i,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$n=new I,Dl=new Mi,Fe=class Yc{constructor(t,i,r,a,n,s,o,l,c){Yc.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,c)}set(t,i,r,a,n,s,o,l,c){let h=this.elements;return h[0]=t,h[1]=a,h[2]=o,h[3]=i,h[4]=n,h[5]=l,h[6]=r,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[3],l=r[6],c=r[1],h=r[4],d=r[7],u=r[2],p=r[5],g=r[8],v=a[0],f=a[3],m=a[6],b=a[1],M=a[4],S=a[7],D=a[2],A=a[5],C=a[8];return n[0]=s*v+o*b+l*D,n[3]=s*f+o*M+l*A,n[6]=s*m+o*S+l*C,n[1]=c*v+h*b+d*D,n[4]=c*f+h*M+d*A,n[7]=c*m+h*S+d*C,n[2]=u*v+p*b+g*D,n[5]=u*f+p*M+g*A,n[8]=u*m+p*S+g*C,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return i*s*h-i*o*c-r*n*h+r*o*l+a*n*c-a*s*l}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*s-o*c,u=o*l-h*n,p=c*n-s*l,g=i*d+r*u+a*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=d*v,t[1]=(a*c-h*r)*v,t[2]=(o*r-a*s)*v,t[3]=u*v,t[4]=(h*i-a*l)*v,t[5]=(a*n-o*i)*v,t[6]=p*v,t[7]=(r*l-c*i)*v,t[8]=(s*i-r*n)*v,this}transpose(){let t,i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,a,n,s,o){let l=Math.cos(n),c=Math.sin(n);return this.set(r*l,r*c,-r*(l*s+c*o)+s+t,-a*c,a*l,-a*(-c*s+l*o)+o+i,0,0,1),this}scale(t,i){return this.premultiply(Qn.makeScale(t,i)),this}rotate(t){return this.premultiply(Qn.makeRotation(-t)),this}translate(t,i){return this.premultiply(Qn.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<9;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Qn=new Fe,Ul=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ol=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ld(){let e={enabled:!0,workingColorSpace:Rr,spaces:{},convert:function(a,n,s){return this.enabled===!1||n===s||!n||!s||(this.spaces[n].transfer===je&&(a.r=xi(a.r),a.g=xi(a.g),a.b=xi(a.b)),this.spaces[n].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[n].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===je&&(a.r=Er(a.r),a.g=Er(a.g),a.b=Er(a.b))),a},workingToColorSpace:function(a,n){return this.convert(a,this.workingColorSpace,n)},colorSpaceToWorking:function(a,n){return this.convert(a,n,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Pi?un:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,n=this.workingColorSpace){return a.fromArray(this.spaces[n].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,n,s){return a.copy(this.spaces[n].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(a,n){return pn("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(a,n)},toWorkingColorSpace:function(a,n){return pn("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(a,n)}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Rr]:{primaries:t,whitePoint:r,transfer:un,toXYZ:Ul,fromXYZ:Ol,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:t,whitePoint:r,transfer:je,toXYZ:Ul,fromXYZ:Ol,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}}),e}var He=ld();function xi(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Er(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var lr,cd=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{lr===void 0&&(lr=dn("canvas")),lr.width=e.width,lr.height=e.height;let r=lr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=lr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=dn("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let n=0;n<a.length;n++)a[n]=xi(a[n]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(xi(t[i]/255)*255):t[i]=xi(t[i]);return{data:t,width:e.width,height:e.height}}else return Le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},hd=0,Oo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=Ir(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let n=0,s=r.length;n<s;n++)r[n].isDataTexture?a.push(es(r[n].image)):a.push(es(r[n]))}else a=es(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function es(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?cd.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Le("Texture: Unable to serialize Texture."),{})}var ud=0,ts=new I,zt=class on extends Lr{constructor(t=on.DEFAULT_IMAGE,i=on.DEFAULT_MAPPING,r=vi,a=vi,n=Ct,s=Zi,o=qt,l=Ft,c=on.DEFAULT_ANISOTROPY,h=Pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=Ir(),this.name="",this.source=new Oo(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=n,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ts).x}get height(){return this.source.getSize(ts).y}get depth(){return this.source.getSize(ts).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let r=t[i];if(r===void 0){Le(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let a=this[i];if(a===void 0){Le(`Texture.setValues(): property '${i}' does not exist.`);continue}a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[i]=r}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Oc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zs:t.x=t.x-Math.floor(t.x);break;case vi:t.x=t.x<0?0:1;break;case Vs:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zs:t.y=t.y-Math.floor(t.y);break;case vi:t.y=t.y<0?0:1;break;case Vs:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};zt.DEFAULT_IMAGE=null;zt.DEFAULT_MAPPING=Oc;zt.DEFAULT_ANISOTROPY=1;var pt=class Jc{constructor(t=0,i=0,r=0,a=1){Jc.prototype.isVector4=!0,this.x=t,this.y=i,this.z=r,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,a){return this.x=t,this.y=i,this.z=r,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=this.w,s=t.elements;return this.x=s[0]*i+s[4]*r+s[8]*a+s[12]*n,this.y=s[1]*i+s[5]*r+s[9]*a+s[13]*n,this.z=s[2]*i+s[6]*r+s[10]*a+s[14]*n,this.w=s[3]*i+s[7]*r+s[11]*a+s[15]*n,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,r,a,n,s=t.elements,o=s[0],l=s[4],c=s[8],h=s[1],d=s[5],u=s[9],p=s[2],g=s[6],v=s[10];if(Math.abs(l-h)<.01&&Math.abs(c-p)<.01&&Math.abs(u-g)<.01){if(Math.abs(l+h)<.1&&Math.abs(c+p)<.1&&Math.abs(u+g)<.1&&Math.abs(o+d+v-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;let m=(o+1)/2,b=(d+1)/2,M=(v+1)/2,S=(l+h)/4,D=(c+p)/4,A=(u+g)/4;return m>b&&m>M?m<.01?(r=0,a=.707106781,n=.707106781):(r=Math.sqrt(m),a=S/r,n=D/r):b>M?b<.01?(r=.707106781,a=0,n=.707106781):(a=Math.sqrt(b),r=S/a,n=A/a):M<.01?(r=.707106781,a=.707106781,n=0):(n=Math.sqrt(M),r=D/n,a=A/n),this.set(r,a,n,i),this}let f=Math.sqrt((g-u)*(g-u)+(c-p)*(c-p)+(h-l)*(h-l));return Math.abs(f)<.001&&(f=1),this.x=(g-u)/f,this.y=(c-p)/f,this.z=(h-l)/f,this.w=Math.acos((o+d+v-1)/2),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=ze(this.x,t.x,i.x),this.y=ze(this.y,t.y,i.y),this.z=ze(this.z,t.z,i.z),this.w=ze(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=ze(this.x,t,i),this.y=ze(this.y,t,i),this.z=ze(this.z,t,i),this.w=ze(this.w,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(ze(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},dd=class extends Lr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ct,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t),this.textures=[];let r={width:e,height:t,depth:i.depth},a=new zt(r),n=i.count;for(let s=0;s<n;s++)this.textures[s]=a.clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Ct,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Oo(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ai=class extends dd{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Kc=class extends zt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},pd=class extends zt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ft=class bo{constructor(t,i,r,a,n,s,o,l,c,h,d,u,p,g,v,f){bo.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,c,h,d,u,p,g,v,f)}set(t,i,r,a,n,s,o,l,c,h,d,u,p,g,v,f){let m=this.elements;return m[0]=t,m[4]=i,m[8]=r,m[12]=a,m[1]=n,m[5]=s,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=p,m[7]=g,m[11]=v,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new bo().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return this.determinant()===0?(t.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();let i=this.elements,r=t.elements,a=1/cr.setFromMatrixColumn(t,0).length(),n=1/cr.setFromMatrixColumn(t,1).length(),s=1/cr.setFromMatrixColumn(t,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*n,i[5]=r[5]*n,i[6]=r[6]*n,i[7]=0,i[8]=r[8]*s,i[9]=r[9]*s,i[10]=r[10]*s,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,a=t.y,n=t.z,s=Math.cos(r),o=Math.sin(r),l=Math.cos(a),c=Math.sin(a),h=Math.cos(n),d=Math.sin(n);if(t.order==="XYZ"){let u=s*h,p=s*d,g=o*h,v=o*d;i[0]=l*h,i[4]=-l*d,i[8]=c,i[1]=p+g*c,i[5]=u-v*c,i[9]=-o*l,i[2]=v-u*c,i[6]=g+p*c,i[10]=s*l}else if(t.order==="YXZ"){let u=l*h,p=l*d,g=c*h,v=c*d;i[0]=u+v*o,i[4]=g*o-p,i[8]=s*c,i[1]=s*d,i[5]=s*h,i[9]=-o,i[2]=p*o-g,i[6]=v+u*o,i[10]=s*l}else if(t.order==="ZXY"){let u=l*h,p=l*d,g=c*h,v=c*d;i[0]=u-v*o,i[4]=-s*d,i[8]=g+p*o,i[1]=p+g*o,i[5]=s*h,i[9]=v-u*o,i[2]=-s*c,i[6]=o,i[10]=s*l}else if(t.order==="ZYX"){let u=s*h,p=s*d,g=o*h,v=o*d;i[0]=l*h,i[4]=g*c-p,i[8]=u*c+v,i[1]=l*d,i[5]=v*c+u,i[9]=p*c-g,i[2]=-c,i[6]=o*l,i[10]=s*l}else if(t.order==="YZX"){let u=s*l,p=s*c,g=o*l,v=o*c;i[0]=l*h,i[4]=v-u*d,i[8]=g*d+p,i[1]=d,i[5]=s*h,i[9]=-o*h,i[2]=-c*h,i[6]=p*d+g,i[10]=u-v*d}else if(t.order==="XZY"){let u=s*l,p=s*c,g=o*l,v=o*c;i[0]=l*h,i[4]=-d,i[8]=c*h,i[1]=u*d+v,i[5]=s*h,i[9]=p*d-g,i[2]=g*d-p,i[6]=o*h,i[10]=v*d+u}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fd,t,md)}lookAt(t,i,r){let a=this.elements;return Ut.subVectors(t,i),Ut.lengthSq()===0&&(Ut.z=1),Ut.normalize(),Ei.crossVectors(r,Ut),Ei.lengthSq()===0&&(Math.abs(r.z)===1?Ut.x+=1e-4:Ut.z+=1e-4,Ut.normalize(),Ei.crossVectors(r,Ut)),Ei.normalize(),Pa.crossVectors(Ut,Ei),a[0]=Ei.x,a[4]=Pa.x,a[8]=Ut.x,a[1]=Ei.y,a[5]=Pa.y,a[9]=Ut.y,a[2]=Ei.z,a[6]=Pa.z,a[10]=Ut.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[4],l=r[8],c=r[12],h=r[1],d=r[5],u=r[9],p=r[13],g=r[2],v=r[6],f=r[10],m=r[14],b=r[3],M=r[7],S=r[11],D=r[15],A=a[0],C=a[4],_=a[8],w=a[12],W=a[1],T=a[5],k=a[9],B=a[13],R=a[2],U=a[6],O=a[10],L=a[14],Y=a[3],Q=a[7],J=a[11],ne=a[15];return n[0]=s*A+o*W+l*R+c*Y,n[4]=s*C+o*T+l*U+c*Q,n[8]=s*_+o*k+l*O+c*J,n[12]=s*w+o*B+l*L+c*ne,n[1]=h*A+d*W+u*R+p*Y,n[5]=h*C+d*T+u*U+p*Q,n[9]=h*_+d*k+u*O+p*J,n[13]=h*w+d*B+u*L+p*ne,n[2]=g*A+v*W+f*R+m*Y,n[6]=g*C+v*T+f*U+m*Q,n[10]=g*_+v*k+f*O+m*J,n[14]=g*w+v*B+f*L+m*ne,n[3]=b*A+M*W+S*R+D*Y,n[7]=b*C+M*T+S*U+D*Q,n[11]=b*_+M*k+S*O+D*J,n[15]=b*w+M*B+S*L+D*ne,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[12],s=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],p=t[14],g=t[3],v=t[7],f=t[11],m=t[15],b=l*p-c*u,M=o*p-c*d,S=o*u-l*d,D=s*p-c*h,A=s*u-l*h,C=s*d-o*h;return i*(v*b-f*M+m*S)-r*(g*b-f*D+m*A)+a*(g*M-v*D+m*C)-n*(g*S-v*A+f*C)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=i,a[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],p=t[11],g=t[12],v=t[13],f=t[14],m=t[15],b=i*o-r*s,M=i*l-a*s,S=i*c-n*s,D=r*l-a*o,A=r*c-n*o,C=a*c-n*l,_=h*v-d*g,w=h*f-u*g,W=h*m-p*g,T=d*f-u*v,k=d*m-p*v,B=u*m-p*f,R=b*B-M*k+S*T+D*W-A*w+C*_;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/R;return t[0]=(o*B-l*k+c*T)*U,t[1]=(a*k-r*B-n*T)*U,t[2]=(v*C-f*A+m*D)*U,t[3]=(u*A-d*C-p*D)*U,t[4]=(l*W-s*B-c*w)*U,t[5]=(i*B-a*W+n*w)*U,t[6]=(f*S-g*C-m*M)*U,t[7]=(h*C-u*S+p*M)*U,t[8]=(s*k-o*W+c*_)*U,t[9]=(r*W-i*k-n*_)*U,t[10]=(g*A-v*S+m*b)*U,t[11]=(d*S-h*A-p*b)*U,t[12]=(o*w-s*T-l*_)*U,t[13]=(i*T-r*w+a*_)*U,t[14]=(v*M-g*D-f*b)*U,t[15]=(h*D-d*M+u*b)*U,this}scale(t){let i=this.elements,r=t.x,a=t.y,n=t.z;return i[0]*=r,i[4]*=a,i[8]*=n,i[1]*=r,i[5]*=a,i[9]*=n,i[2]*=r,i[6]*=a,i[10]*=n,i[3]*=r,i[7]*=a,i[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),a=Math.sin(i),n=1-r,s=t.x,o=t.y,l=t.z,c=n*s,h=n*o;return this.set(c*s+r,c*o-a*l,c*l+a*o,0,c*o+a*l,h*o+r,h*l-a*s,0,c*l-a*o,h*l+a*s,n*l*l+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,a,n,s){return this.set(1,r,n,0,t,1,s,0,i,a,1,0,0,0,0,1),this}compose(t,i,r){let a=this.elements,n=i._x,s=i._y,o=i._z,l=i._w,c=n+n,h=s+s,d=o+o,u=n*c,p=n*h,g=n*d,v=s*h,f=s*d,m=o*d,b=l*c,M=l*h,S=l*d,D=r.x,A=r.y,C=r.z;return a[0]=(1-(v+m))*D,a[1]=(p+S)*D,a[2]=(g-M)*D,a[3]=0,a[4]=(p-S)*A,a[5]=(1-(u+m))*A,a[6]=(f+b)*A,a[7]=0,a[8]=(g+M)*C,a[9]=(f-b)*C,a[10]=(1-(u+v))*C,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,i,r){let a=this.elements;t.x=a[12],t.y=a[13],t.z=a[14];let n=this.determinant();if(n===0)return r.set(1,1,1),i.identity(),this;let s=cr.set(a[0],a[1],a[2]).length(),o=cr.set(a[4],a[5],a[6]).length(),l=cr.set(a[8],a[9],a[10]).length();n<0&&(s=-s),Ht.copy(this);let c=1/s,h=1/o,d=1/l;return Ht.elements[0]*=c,Ht.elements[1]*=c,Ht.elements[2]*=c,Ht.elements[4]*=h,Ht.elements[5]*=h,Ht.elements[6]*=h,Ht.elements[8]*=d,Ht.elements[9]*=d,Ht.elements[10]*=d,i.setFromRotationMatrix(Ht),r.x=s,r.y=o,r.z=l,this}makePerspective(t,i,r,a,n,s,o=ii,l=!1){let c=this.elements,h=2*n/(i-t),d=2*n/(r-a),u=(i+t)/(i-t),p=(r+a)/(r-a),g,v;if(l)g=n/(s-n),v=s*n/(s-n);else if(o===ii)g=-(s+n)/(s-n),v=-2*s*n/(s-n);else if(o===oa)g=-s/(s-n),v=-s*n/(s-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,i,r,a,n,s,o=ii,l=!1){let c=this.elements,h=2/(i-t),d=2/(r-a),u=-(i+t)/(i-t),p=-(r+a)/(r-a),g,v;if(l)g=1/(s-n),v=s/(s-n);else if(o===ii)g=-2/(s-n),v=-(s+n)/(s-n);else if(o===oa)g=-1/(s-n),v=-n/(s-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}},cr=new I,Ht=new ft,fd=new I(0,0,0),md=new I(1,1,1),Ei=new I,Pa=new I,Ut=new I,Fl=new ft,Bl=new Mi,Ii=class Zc{constructor(t=0,i=0,r=0,a=Zc.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,a=this._order){return this._x=t,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let a=t.elements,n=a[0],s=a[4],o=a[8],l=a[1],c=a[5],h=a[9],d=a[2],u=a[6],p=a[10];switch(i){case"XYZ":this._y=Math.asin(ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,n),this._z=0);break;case"ZXY":this._x=Math.asin(ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-ze(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,n)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ze(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Le("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return Fl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fl,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Bl.setFromEuler(this),this.setFromQuaternion(Bl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ii.DEFAULT_ORDER="XYZ";var $c=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},gd=0,kl=new I,hr=new Mi,di=new ft,Na=new I,qr=new I,vd=new I,_d=new Mi,zl=new I(1,0,0),Vl=new I(0,1,0),Gl=new I(0,0,1),Hl={type:"added"},xd={type:"removed"},ur={type:"childadded",child:null},is={type:"childremoved",child:null},Bt=class ln extends Lr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=Ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ln.DEFAULT_UP.clone();let t=new I,i=new Ii,r=new Mi,a=new I(1,1,1);function n(){r.setFromEuler(i,!1)}function s(){i.setFromQuaternion(r,void 0,!1)}i._onChange(n),r._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new ft},normalMatrix:{value:new Fe}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=ln.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $c,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return hr.setFromAxisAngle(t,i),this.quaternion.multiply(hr),this}rotateOnWorldAxis(t,i){return hr.setFromAxisAngle(t,i),this.quaternion.premultiply(hr),this}rotateX(t){return this.rotateOnAxis(zl,t)}rotateY(t){return this.rotateOnAxis(Vl,t)}rotateZ(t){return this.rotateOnAxis(Gl,t)}translateOnAxis(t,i){return kl.copy(t).applyQuaternion(this.quaternion),this.position.add(kl.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(zl,t)}translateY(t){return this.translateOnAxis(Vl,t)}translateZ(t){return this.translateOnAxis(Gl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?Na.copy(t):Na.set(t,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(qr,Na,this.up):di.lookAt(Na,qr,this.up),this.quaternion.setFromRotationMatrix(di),a&&(di.extractRotation(a.matrixWorld),hr.setFromRotationMatrix(di),this.quaternion.premultiply(hr.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(Ne("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hl),ur.child=t,this.dispatchEvent(ur),ur.child=null):Ne("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(xd),is.child=t,this.dispatchEvent(is),is.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),di.multiply(t.parent.matrixWorld)),t.applyMatrix4(di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hl),ur.child=t,this.dispatchEvent(ur),ur.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let n=this.children[r].getObjectByProperty(t,i);if(n!==void 0)return n}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,t,vd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,_d,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let i=t.x,r=t.y,a=t.z,n=this.matrix.elements;n[12]+=i-n[0]*i-n[4]*r-n[8]*a,n[13]+=r-n[1]*i-n[5]*r-n[9]*a,n[14]+=a-n[2]*i-n[6]*r-n[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].updateWorldMatrix(!1,!0)}}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),this.static!==!1&&(a.static=this.static),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];n(t.shapes,d)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(n(t.materials,this.material[l]));a.material=o}else a.material=n(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(n(t.animations,l))}}if(i){let o=s(t.geometries),l=s(t.materials),c=s(t.textures),h=s(t.images),d=s(t.shapes),u=s(t.skeletons),p=s(t.animations),g=s(t.nodes);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),c.length>0&&(r.textures=c),h.length>0&&(r.images=h),d.length>0&&(r.shapes=d),u.length>0&&(r.skeletons=u),p.length>0&&(r.animations=p),g.length>0&&(r.nodes=g)}return r.object=a,r;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),t.pivot!==null&&(this.pivot=t.pivot.clone()),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let a=t.children[r];this.add(a.clone())}return this}};Bt.DEFAULT_UP=new I(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yt=class extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},yd={type:"move"},rs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,n=null,s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){n=!0;for(let g of e.hand.values()){let v=t.getJointPose(g,i),f=this._getHandJoint(l,g);v!==null&&(f.matrix.fromArray(v.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=v.radius),f.visible=v!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=c.position.distanceTo(h.position),u=.02,p=.005;l.inputState.pinching&&d>u+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=u-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1));s!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(yd)))}return s!==null&&(s.visible=r!==null),o!==null&&(o.visible=a!==null),l!==null&&(l.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Yt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Qc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},La={h:0,s:0,l:0};function as(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}var Ge=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,He.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=He.workingColorSpace){return this.r=e,this.g=t,this.b=i,He.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=He.workingColorSpace){if(e=od(e,1),t=ze(t,0,1),i=ze(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,n=2*i-a;this.r=as(n,a,e+1/3),this.g=as(n,a,e),this.b=as(n,a,e-1/3)}return He.colorSpaceToWorking(this,r),this}setStyle(e,t=Lt){function i(a){a!==void 0&&parseFloat(a)<1&&Le("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,n=r[1],s=r[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Le("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(a,16),t);Le("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){let i=Qc[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Le("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xi(e.r),this.g=xi(e.g),this.b=xi(e.b),this}copyLinearToSRGB(e){return this.r=Er(e.r),this.g=Er(e.g),this.b=Er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return He.workingToColorSpace(Rt.copy(this),e),Math.round(ze(Rt.r*255,0,255))*65536+Math.round(ze(Rt.g*255,0,255))*256+Math.round(ze(Rt.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=He.workingColorSpace){He.workingToColorSpace(Rt.copy(this),t);let i=Rt.r,r=Rt.g,a=Rt.b,n=Math.max(i,r,a),s=Math.min(i,r,a),o,l,c=(s+n)/2;if(s===n)o=0,l=0;else{let h=n-s;switch(l=c<=.5?h/(n+s):h/(2-n-s),n){case i:o=(r-a)/h+(r<a?6:0);break;case r:o=(a-i)/h+2;break;case a:o=(i-r)/h+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=He.workingColorSpace){return He.workingToColorSpace(Rt.copy(this),t),e.r=Rt.r,e.g=Rt.g,e.b=Rt.b,e}getStyle(e=Lt){He.workingToColorSpace(Rt.copy(this),e);let t=Rt.r,i=Rt.g,r=Rt.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Ti),this.setHSL(Ti.h+e,Ti.s+t,Ti.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ti),e.getHSL(La);let i=Zn(Ti.h,La.h,t),r=Zn(Ti.s,La.s,t),a=Zn(Ti.l,La.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rt=new Ge;Ge.NAMES=Qc;var mn=class extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ii,this.environmentIntensity=1,this.environmentRotation=new Ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Wt=new I,pi=new I,ns=new I,fi=new I,dr=new I,pr=new I,Wl=new I,ss=new I,os=new I,ls=new I,cs=new pt,hs=new pt,us=new pt,Yr=class Sr{constructor(t=new I,i=new I,r=new I){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,a){a.subVectors(r,i),Wt.subVectors(t,i),a.cross(Wt);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(t,i,r,a,n){Wt.subVectors(a,i),pi.subVectors(r,i),ns.subVectors(t,i);let s=Wt.dot(Wt),o=Wt.dot(pi),l=Wt.dot(ns),c=pi.dot(pi),h=pi.dot(ns),d=s*c-o*o;if(d===0)return n.set(0,0,0),null;let u=1/d,p=(c*l-o*h)*u,g=(s*h-o*l)*u;return n.set(1-p-g,g,p)}static containsPoint(t,i,r,a){return this.getBarycoord(t,i,r,a,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(t,i,r,a,n,s,o,l){return this.getBarycoord(t,i,r,a,fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,fi.x),l.addScaledVector(s,fi.y),l.addScaledVector(o,fi.z),l)}static getInterpolatedAttribute(t,i,r,a,n,s){return cs.setScalar(0),hs.setScalar(0),us.setScalar(0),cs.fromBufferAttribute(t,i),hs.fromBufferAttribute(t,r),us.fromBufferAttribute(t,a),s.setScalar(0),s.addScaledVector(cs,n.x),s.addScaledVector(hs,n.y),s.addScaledVector(us,n.z),s}static isFrontFacing(t,i,r,a){return Wt.subVectors(r,i),pi.subVectors(t,i),Wt.cross(pi).dot(a)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,a){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,i,r,a){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wt.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Wt.cross(pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Sr.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return Sr.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,a,n){return Sr.getInterpolation(t,this.a,this.b,this.c,i,r,a,n)}containsPoint(t){return Sr.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Sr.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,a=this.b,n=this.c,s,o;dr.subVectors(a,r),pr.subVectors(n,r),ss.subVectors(t,r);let l=dr.dot(ss),c=pr.dot(ss);if(l<=0&&c<=0)return i.copy(r);os.subVectors(t,a);let h=dr.dot(os),d=pr.dot(os);if(h>=0&&d<=h)return i.copy(a);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return s=l/(l-h),i.copy(r).addScaledVector(dr,s);ls.subVectors(t,n);let p=dr.dot(ls),g=pr.dot(ls);if(g>=0&&p<=g)return i.copy(n);let v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),i.copy(r).addScaledVector(pr,o);let f=h*g-p*d;if(f<=0&&d-h>=0&&p-g>=0)return Wl.subVectors(n,a),o=(d-h)/(d-h+(p-g)),i.copy(a).addScaledVector(Wl,o);let m=1/(f+v+u);return s=v*m,o=u*m,i.copy(r).addScaledVector(dr,s).addScaledVector(pr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},da=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Xt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Xt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Xt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let n=0,s=a.count;n<s;n++)e.isMesh===!0?e.getVertexPosition(n,Xt):Xt.fromBufferAttribute(a,n),Xt.applyMatrix4(e.matrixWorld),this.expandByPoint(Xt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ia.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ia.copy(i.boundingBox)),Ia.applyMatrix4(e.matrixWorld),this.union(Ia)}let r=e.children;for(let a=0,n=r.length;a<n;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xt),Xt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Jr),Da.subVectors(this.max,Jr),fr.subVectors(e.a,Jr),mr.subVectors(e.b,Jr),gr.subVectors(e.c,Jr),wi.subVectors(mr,fr),Ai.subVectors(gr,mr),Gi.subVectors(fr,gr);let t=[0,-wi.z,wi.y,0,-Ai.z,Ai.y,0,-Gi.z,Gi.y,wi.z,0,-wi.x,Ai.z,0,-Ai.x,Gi.z,0,-Gi.x,-wi.y,wi.x,0,-Ai.y,Ai.x,0,-Gi.y,Gi.x,0];return!ds(t,fr,mr,gr,Da)||(t=[1,0,0,0,1,0,0,0,1],!ds(t,fr,mr,gr,Da))?!1:(Ua.crossVectors(wi,Ai),t=[Ua.x,Ua.y,Ua.z],ds(t,fr,mr,gr,Da))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},mi=[new I,new I,new I,new I,new I,new I,new I,new I],Xt=new I,Ia=new da,fr=new I,mr=new I,gr=new I,wi=new I,Ai=new I,Gi=new I,Jr=new I,Da=new I,Ua=new I,Hi=new I;function ds(e,t,i,r,a){for(let n=0,s=e.length-3;n<=s;n+=3){Hi.fromArray(e,n);let o=a.x*Math.abs(Hi.x)+a.y*Math.abs(Hi.y)+a.z*Math.abs(Hi.z),l=t.dot(Hi),c=i.dot(Hi),h=r.dot(Hi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var dt=new I,Oa=new xe,Sd=0,ni=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Pl,this.updateRanges=[],this.gpuType=ti,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Oa.fromBufferAttribute(this,t),Oa.applyMatrix3(e),this.setXY(t,Oa.x,Oa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)dt.fromBufferAttribute(this,t),dt.applyMatrix3(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)dt.fromBufferAttribute(this,t),dt.applyMatrix4(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)dt.fromBufferAttribute(this,t),dt.applyNormalMatrix(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)dt.fromBufferAttribute(this,t),dt.transformDirection(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=jr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Nt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=jr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=jr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=jr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=jr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),i=Nt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),i=Nt(i,this.array),r=Nt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),i=Nt(i,this.array),r=Nt(r,this.array),a=Nt(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Pl&&(e.usage=this.usage),e}},eh=class extends ni{constructor(e,t,i){super(new Uint16Array(e),t,i)}},th=class extends ni{constructor(e,t,i){super(new Uint32Array(e),t,i)}},at=class extends ni{constructor(e,t,i){super(new Float32Array(e),t,i)}},Md=new da,Kr=new I,ps=new I,Fo=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Md.setFromPoints(e).getCenter(i);let r=0;for(let a=0,n=e.length;a<n;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Kr.subVectors(e,this.center);let t=Kr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Kr,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ps.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Kr.copy(e.center).add(ps)),this.expandByPoint(Kr.copy(e.center).sub(ps))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},bd=0,kt=new ft,fs=new Bt,vr=new I,Ot=new da,Zr=new da,St=new I,Vt=class ih extends Lr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=Ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(id(t)?th:eh)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let n=new Fe().getNormalMatrix(t);r.applyNormalMatrix(n),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return kt.makeRotationFromQuaternion(t),this.applyMatrix4(kt),this}rotateX(t){return kt.makeRotationX(t),this.applyMatrix4(kt),this}rotateY(t){return kt.makeRotationY(t),this.applyMatrix4(kt),this}rotateZ(t){return kt.makeRotationZ(t),this.applyMatrix4(kt),this}translate(t,i,r){return kt.makeTranslation(t,i,r),this.applyMatrix4(kt),this}scale(t,i,r){return kt.makeScale(t,i,r),this.applyMatrix4(kt),this}lookAt(t){return fs.lookAt(t),fs.updateMatrix(),this.applyMatrix4(fs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vr).negate(),this.translate(vr.x,vr.y,vr.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let a=0,n=t.length;a<n;a++){let s=t[a];r.push(s.x,s.y,s.z||0)}this.setAttribute("position",new at(r,3))}else{let r=Math.min(t.length,i.count);for(let a=0;a<r;a++){let n=t[a];i.setXYZ(a,n.x,n.y,n.z||0)}t.length>i.count&&Le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new da);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){let n=i[r];Ot.setFromBufferAttribute(n),this.morphTargetsRelative?(St.addVectors(this.boundingBox.min,Ot.min),this.boundingBox.expandByPoint(St),St.addVectors(this.boundingBox.max,Ot.max),this.boundingBox.expandByPoint(St)):(this.boundingBox.expandByPoint(Ot.min),this.boundingBox.expandByPoint(Ot.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fo);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let r=this.boundingSphere.center;if(Ot.setFromBufferAttribute(t),i)for(let n=0,s=i.length;n<s;n++){let o=i[n];Zr.setFromBufferAttribute(o),this.morphTargetsRelative?(St.addVectors(Ot.min,Zr.min),Ot.expandByPoint(St),St.addVectors(Ot.max,Zr.max),Ot.expandByPoint(St)):(Ot.expandByPoint(Zr.min),Ot.expandByPoint(Zr.max))}Ot.getCenter(r);let a=0;for(let n=0,s=t.count;n<s;n++)St.fromBufferAttribute(t,n),a=Math.max(a,r.distanceToSquared(St));if(i)for(let n=0,s=i.length;n<s;n++){let o=i[n],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)St.fromBufferAttribute(o,c),l&&(vr.fromBufferAttribute(t,c),St.add(vr)),a=Math.max(a,r.distanceToSquared(St))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&Ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,a=i.normal,n=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ni(new Float32Array(4*r.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let _=0;_<r.count;_++)o[_]=new I,l[_]=new I;let c=new I,h=new I,d=new I,u=new xe,p=new xe,g=new xe,v=new I,f=new I;function m(_,w,W){c.fromBufferAttribute(r,_),h.fromBufferAttribute(r,w),d.fromBufferAttribute(r,W),u.fromBufferAttribute(n,_),p.fromBufferAttribute(n,w),g.fromBufferAttribute(n,W),h.sub(c),d.sub(c),p.sub(u),g.sub(u);let T=1/(p.x*g.y-g.x*p.y);isFinite(T)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(T),f.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(T),o[_].add(v),o[w].add(v),o[W].add(v),l[_].add(f),l[w].add(f),l[W].add(f))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let _=0,w=b.length;_<w;++_){let W=b[_],T=W.start,k=W.count;for(let B=T,R=T+k;B<R;B+=3)m(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let M=new I,S=new I,D=new I,A=new I;function C(_){D.fromBufferAttribute(a,_),A.copy(D);let w=o[_];M.copy(w),M.sub(D.multiplyScalar(D.dot(w))).normalize(),S.crossVectors(A,w);let W=S.dot(l[_])<0?-1:1;s.setXYZW(_,M.x,M.y,M.z,W)}for(let _=0,w=b.length;_<w;++_){let W=b[_],T=W.start,k=W.count;for(let B=T,R=T+k;B<R;B+=3)C(t.getX(B+0)),C(t.getX(B+1)),C(t.getX(B+2))}}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new ni(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let u=0,p=r.count;u<p;u++)r.setXYZ(u,0,0,0);let a=new I,n=new I,s=new I,o=new I,l=new I,c=new I,h=new I,d=new I;if(t)for(let u=0,p=t.count;u<p;u+=3){let g=t.getX(u+0),v=t.getX(u+1),f=t.getX(u+2);a.fromBufferAttribute(i,g),n.fromBufferAttribute(i,v),s.fromBufferAttribute(i,f),h.subVectors(s,n),d.subVectors(a,n),h.cross(d),o.fromBufferAttribute(r,g),l.fromBufferAttribute(r,v),c.fromBufferAttribute(r,f),o.add(h),l.add(h),c.add(h),r.setXYZ(g,o.x,o.y,o.z),r.setXYZ(v,l.x,l.y,l.z),r.setXYZ(f,c.x,c.y,c.z)}else for(let u=0,p=i.count;u<p;u+=3)a.fromBufferAttribute(i,u+0),n.fromBufferAttribute(i,u+1),s.fromBufferAttribute(i,u+2),h.subVectors(s,n),d.subVectors(a,n),h.cross(d),r.setXYZ(u+0,h.x,h.y,h.z),r.setXYZ(u+1,h.x,h.y,h.z),r.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)St.fromBufferAttribute(t,i),St.normalize(),t.setXYZ(i,St.x,St.y,St.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),p=0,g=0;for(let v=0,f=l.length;v<f;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let m=0;m<h;m++)u[g++]=c[p++]}return new ni(u,h,d)}if(this.index===null)return Le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new ih,r=this.index.array,a=this.attributes;for(let o in a){let l=a[o],c=t(l,r);i.setAttribute(o,c)}let n=this.morphAttributes;for(let o in n){let l=[],c=n[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=t(u,r);l.push(p)}i.morphAttributes[o]=l}i.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];i.addGroup(c.start,c.count,c.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let c=r[l];t.data.attributes[l]=c.toJSON(t.data)}let a={},n=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(a[l]=h,n=!0)}n&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let a=t.attributes;for(let c in a){let h=a[c];this.setAttribute(c,h.clone(i))}let n=t.morphAttributes;for(let c in n){let h=[],d=n[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(i));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let c=0,h=s.length;c<h;c++){let d=s[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ed=0,pa=class extends Lr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=Ir(),this.name="",this.type="Material",this.blending=br,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ns,this.blendDst=Ls,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=or,this.stencilZFail=or,this.stencilZPass=or,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Le(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Le(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==br&&(i.blending=this.blending),this.side!==Li&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ns&&(i.blendSrc=this.blendSrc),this.blendDst!==Ls&&(i.blendDst=this.blendDst),this.blendEquation!==Ji&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Tr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Cl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==or&&(i.stencilFail=this.stencilFail),this.stencilZFail!==or&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==or&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let n=[];for(let s in a){let o=a[s];delete o.metadata,n.push(o)}return n}if(t){let a=r(e.textures),n=r(e.images);a.length>0&&(i.textures=a),n.length>0&&(i.images=n)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},gi=new I,ms=new I,Fa=new I,Ri=new I,gs=new I,Ba=new I,vs=new I,Td=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gi.copy(this.origin).addScaledVector(this.direction,t),gi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){ms.copy(e).add(t).multiplyScalar(.5),Fa.copy(t).sub(e).normalize(),Ri.copy(this.origin).sub(ms);let a=e.distanceTo(t)*.5,n=-this.direction.dot(Fa),s=Ri.dot(this.direction),o=-Ri.dot(Fa),l=Ri.lengthSq(),c=Math.abs(1-n*n),h,d,u,p;if(c>0)if(h=n*o-s,d=n*s-o,p=a*c,h>=0)if(d>=-p)if(d<=p){let g=1/c;h*=g,d*=g,u=h*(h+n*d+2*s)+d*(n*h+d+2*o)+l}else d=a,h=Math.max(0,-(n*d+s)),u=-h*h+d*(d+2*o)+l;else d=-a,h=Math.max(0,-(n*d+s)),u=-h*h+d*(d+2*o)+l;else d<=-p?(h=Math.max(0,-(-n*a+s)),d=h>0?-a:Math.min(Math.max(-a,-o),a),u=-h*h+d*(d+2*o)+l):d<=p?(h=0,d=Math.min(Math.max(-a,-o),a),u=d*(d+2*o)+l):(h=Math.max(0,-(n*a+s)),d=h>0?a:Math.min(Math.max(-a,-o),a),u=-h*h+d*(d+2*o)+l);else d=n>0?-a:a,h=Math.max(0,-(n*d+s)),u=-h*h+d*(d+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(ms).addScaledVector(Fa,d),u}intersectSphere(e,t){gi.subVectors(e.center,this.origin);let i=gi.dot(this.direction),r=gi.dot(gi)-i*i,a=e.radius*e.radius;if(r>a)return null;let n=Math.sqrt(a-r),s=i-n,o=i+n;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,n,s,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),c>=0?(a=(e.min.y-d.y)*c,n=(e.max.y-d.y)*c):(a=(e.max.y-d.y)*c,n=(e.min.y-d.y)*c),i>n||a>r||((a>i||isNaN(i))&&(i=a),(n<r||isNaN(r))&&(r=n),h>=0?(s=(e.min.z-d.z)*h,o=(e.max.z-d.z)*h):(s=(e.max.z-d.z)*h,o=(e.min.z-d.z)*h),i>o||s>r)||((s>i||i!==i)&&(i=s),(o<r||r!==r)&&(r=o),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,gi)!==null}intersectTriangle(e,t,i,r,a){gs.subVectors(t,e),Ba.subVectors(i,e),vs.crossVectors(gs,Ba);let n=this.direction.dot(vs),s;if(n>0){if(r)return null;s=1}else if(n<0)s=-1,n=-n;else return null;Ri.subVectors(this.origin,e);let o=s*this.direction.dot(Ba.crossVectors(Ri,Ba));if(o<0)return null;let l=s*this.direction.dot(gs.cross(Ri));if(l<0||o+l>n)return null;let c=-s*Ri.dot(vs);return c<0?null:this.at(c/n,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tr=class extends pa{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=Rc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Xl=new ft,Wi=new Td,ka=new Fo,jl=new I,za=new I,Va=new I,Ga=new I,_s=new I,Ha=new I,ql=new I,Wa=new I,rt=class extends Bt{constructor(e=new Vt,t=new tr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,n=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let s=this.morphTargetInfluences;if(a&&s){Ha.set(0,0,0);for(let o=0,l=a.length;o<l;o++){let c=s[o],h=a[o];c!==0&&(_s.fromBufferAttribute(h,e),n?Ha.addScaledVector(_s,c):Ha.addScaledVector(_s.sub(t),c))}t.add(Ha)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ka.copy(i.boundingSphere),ka.applyMatrix4(a),Wi.copy(e.ray).recast(e.near),!(ka.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(ka,jl)===null||Wi.origin.distanceToSquared(jl)>(e.far-e.near)**2))&&(Xl.copy(a).invert(),Wi.copy(e.ray).applyMatrix4(Xl),!(i.boundingBox!==null&&Wi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Wi)))}_computeIntersections(e,t,i){let r,a=this.geometry,n=this.material,s=a.index,o=a.attributes.position,l=a.attributes.uv,c=a.attributes.uv1,h=a.attributes.normal,d=a.groups,u=a.drawRange;if(s!==null)if(Array.isArray(n))for(let p=0,g=d.length;p<g;p++){let v=d[p],f=n[v.materialIndex],m=Math.max(v.start,u.start),b=Math.min(s.count,Math.min(v.start+v.count,u.start+u.count));for(let M=m,S=b;M<S;M+=3){let D=s.getX(M),A=s.getX(M+1),C=s.getX(M+2);r=Xa(this,f,e,i,l,c,h,D,A,C),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let p=Math.max(0,u.start),g=Math.min(s.count,u.start+u.count);for(let v=p,f=g;v<f;v+=3){let m=s.getX(v),b=s.getX(v+1),M=s.getX(v+2);r=Xa(this,n,e,i,l,c,h,m,b,M),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(o!==void 0)if(Array.isArray(n))for(let p=0,g=d.length;p<g;p++){let v=d[p],f=n[v.materialIndex],m=Math.max(v.start,u.start),b=Math.min(o.count,Math.min(v.start+v.count,u.start+u.count));for(let M=m,S=b;M<S;M+=3){let D=M,A=M+1,C=M+2;r=Xa(this,f,e,i,l,c,h,D,A,C),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let p=Math.max(0,u.start),g=Math.min(o.count,u.start+u.count);for(let v=p,f=g;v<f;v+=3){let m=v,b=v+1,M=v+2;r=Xa(this,n,e,i,l,c,h,m,b,M),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}};function wd(e,t,i,r,a,n,s,o){let l;if(t.side===It?l=r.intersectTriangle(s,n,a,!0,o):l=r.intersectTriangle(a,n,s,t.side===Li,o),l===null)return null;Wa.copy(o),Wa.applyMatrix4(e.matrixWorld);let c=i.ray.origin.distanceTo(Wa);return c<i.near||c>i.far?null:{distance:c,point:Wa.clone(),object:e}}function Xa(e,t,i,r,a,n,s,o,l,c){e.getVertexPosition(o,za),e.getVertexPosition(l,Va),e.getVertexPosition(c,Ga);let h=wd(e,t,i,r,za,Va,Ga,ql);if(h){let d=new I;Yr.getBarycoord(ql,za,Va,Ga,d),a&&(h.uv=Yr.getInterpolatedAttribute(a,o,l,c,d,new xe)),n&&(h.uv1=Yr.getInterpolatedAttribute(n,o,l,c,d,new xe)),s&&(h.normal=Yr.getInterpolatedAttribute(s,o,l,c,d,new I),h.normal.dot(r.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new I,materialIndex:0};Yr.getNormal(za,Va,Ga,u.normal),h.face=u,h.barycoord=d}return h}var Ad=class extends zt{constructor(e=null,t=1,i=1,r,a,n,s,o,l=Tt,c=Tt,h,d){super(null,n,s,o,l,c,r,a,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xs=new I,Rd=new I,Cd=new Fe,Yi=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=xs.subVectors(i,t).cross(Rd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(xs),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Cd.getNormalMatrix(e),r=this.coplanarPoint(xs).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xi=new Fo,Pd=new xe(.5,.5),ja=new I,Bo=class{constructor(e=new Yi,t=new Yi,i=new Yi,r=new Yi,a=new Yi,n=new Yi){this.planes=[e,t,i,r,a,n]}set(e,t,i,r,a,n){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(r),s[4].copy(a),s[5].copy(n),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ii,i=!1){let r=this.planes,a=e.elements,n=a[0],s=a[1],o=a[2],l=a[3],c=a[4],h=a[5],d=a[6],u=a[7],p=a[8],g=a[9],v=a[10],f=a[11],m=a[12],b=a[13],M=a[14],S=a[15];if(r[0].setComponents(l-n,u-c,f-p,S-m).normalize(),r[1].setComponents(l+n,u+c,f+p,S+m).normalize(),r[2].setComponents(l+s,u+h,f+g,S+b).normalize(),r[3].setComponents(l-s,u-h,f-g,S-b).normalize(),i)r[4].setComponents(o,d,v,M).normalize(),r[5].setComponents(l-o,u-d,f-v,S-M).normalize();else if(r[4].setComponents(l-o,u-d,f-v,S-M).normalize(),t===ii)r[5].setComponents(l+o,u+d,f+v,S+M).normalize();else if(t===oa)r[5].setComponents(o,d,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(e){Xi.center.set(0,0,0);let t=Pd.distanceTo(e.center);return Xi.radius=.7071067811865476+t,Xi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(ja.x=r.normal.x>0?e.max.x:e.min.x,ja.y=r.normal.y>0?e.max.y:e.min.y,ja.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ja)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},rh=class extends zt{constructor(e=[],t=Qi,i,r,a,n,s,o,l,c){super(e,t,i,r,a,n,s,o,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ah=class extends zt{constructor(e,t,i,r,a,n,s,o,l){super(e,t,i,r,a,n,s,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},la=class extends zt{constructor(e,t,i=si,r,a,n,s=Tt,o=Tt,l,c=Si,h=1){if(c!==Si&&c!==$i)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,r,a,n,s,o,c,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Oo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Nd=class extends la{constructor(e,t=si,i=Qi,r,a,n=Tt,s=Tt,o,l=Si){let c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,i,r,a,n,s,o,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},nh=class extends zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ir=class sh extends Vt{constructor(t=1,i=1,r=1,a=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:a,heightSegments:n,depthSegments:s};let o=this;a=Math.floor(a),n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=0,p=0;g("z","y","x",-1,-1,r,i,t,s,n,0),g("z","y","x",1,-1,r,i,-t,s,n,1),g("x","z","y",1,1,t,r,i,a,s,2),g("x","z","y",1,-1,t,r,-i,a,s,3),g("x","y","z",1,-1,t,i,r,a,n,4),g("x","y","z",-1,-1,t,i,-r,a,n,5),this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(d,2));function g(v,f,m,b,M,S,D,A,C,_,w){let W=S/C,T=D/_,k=S/2,B=D/2,R=A/2,U=C+1,O=_+1,L=0,Y=0,Q=new I;for(let J=0;J<O;J++){let ne=J*T-B;for(let oe=0;oe<U;oe++){let Xe=oe*W-k;Q[v]=Xe*b,Q[f]=ne*M,Q[m]=R,c.push(Q.x,Q.y,Q.z),Q[v]=0,Q[f]=0,Q[m]=A>0?1:-1,h.push(Q.x,Q.y,Q.z),d.push(oe/C),d.push(1-J/_),L+=1}}for(let J=0;J<_;J++)for(let ne=0;ne<C;ne++){let oe=u+ne+U*J,Xe=u+ne+U*(J+1),We=u+(ne+1)+U*(J+1),q=u+(ne+1)+U*J;l.push(oe,Xe,q),l.push(Xe,We,q),Y+=6}o.addGroup(p,Y,w),p+=Y,u+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sh(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},oh=class lh extends Vt{constructor(t=1,i=32,r=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:i,thetaStart:r,thetaLength:a},i=Math.max(3,i);let n=[],s=[],o=[],l=[],c=new I,h=new xe;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=i;d++,u+=3){let p=r+d/i*a;c.x=t*Math.cos(p),c.y=t*Math.sin(p),s.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(s[u]/t+1)/2,h.y=(s[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=i;d++)n.push(d,d+1,0);this.setIndex(n),this.setAttribute("position",new at(s,3)),this.setAttribute("normal",new at(o,3)),this.setAttribute("uv",new at(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new lh(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Dr=class ch extends Vt{constructor(t=1,i=1,r=1,a=32,n=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:a,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:l};let c=this;a=Math.floor(a),n=Math.floor(n);let h=[],d=[],u=[],p=[],g=0,v=[],f=r/2,m=0;b(),s===!1&&(t>0&&M(!0),i>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new at(d,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(p,2));function b(){let S=new I,D=new I,A=0,C=(i-t)/r;for(let _=0;_<=n;_++){let w=[],W=_/n,T=W*(i-t)+t;for(let k=0;k<=a;k++){let B=k/a,R=B*l+o,U=Math.sin(R),O=Math.cos(R);D.x=T*U,D.y=-W*r+f,D.z=T*O,d.push(D.x,D.y,D.z),S.set(U,C,O).normalize(),u.push(S.x,S.y,S.z),p.push(B,1-W),w.push(g++)}v.push(w)}for(let _=0;_<a;_++)for(let w=0;w<n;w++){let W=v[w][_],T=v[w+1][_],k=v[w+1][_+1],B=v[w][_+1];(t>0||w!==0)&&(h.push(W,T,B),A+=3),(i>0||w!==n-1)&&(h.push(T,k,B),A+=3)}c.addGroup(m,A,0),m+=A}function M(S){let D=g,A=new xe,C=new I,_=0,w=S===!0?t:i,W=S===!0?1:-1;for(let k=1;k<=a;k++)d.push(0,f*W,0),u.push(0,W,0),p.push(.5,.5),g++;let T=g;for(let k=0;k<=a;k++){let B=k/a*l+o,R=Math.cos(B),U=Math.sin(B);C.x=w*U,C.y=f*W,C.z=w*R,d.push(C.x,C.y,C.z),u.push(0,W,0),A.x=R*.5+.5,A.y=U*.5*W+.5,p.push(A.x,A.y),g++}for(let k=0;k<a;k++){let B=D+k,R=T+k;S===!0?h.push(R,R+1,B):h.push(R+1,R,B),_+=3}c.addGroup(m,_,S===!0?1:2),m+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ch(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},li=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Le("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let n=1;n<=e;n++)i=this.getPoint(n/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,a=i.length,n;t?n=t:n=e*i[a-1];let s=0,o=a-1,l;for(;s<=o;)if(r=Math.floor(s+(o-s)/2),l=i[r]-n,l<0)s=r+1;else if(l>0)o=r-1;else{o=r;break}if(r=o,i[r]===n)return r/(a-1);let c=i[r],h=i[r+1]-c,d=(n-c)/h;return(r+d)/(a-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),n=this.getPoint(r),s=t||(a.isVector2?new xe:new I);return s.copy(n).sub(a).normalize(),s}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new I,r=[],a=[],n=[],s=new I,o=new ft;for(let u=0;u<=e;u++){let p=u/e;r[u]=this.getTangentAt(p,new I)}a[0]=new I,n[0]=new I;let l=Number.MAX_VALUE,c=Math.abs(r[0].x),h=Math.abs(r[0].y),d=Math.abs(r[0].z);c<=l&&(l=c,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),d<=l&&i.set(0,0,1),s.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],s),n[0].crossVectors(r[0],a[0]);for(let u=1;u<=e;u++){if(a[u]=a[u-1].clone(),n[u]=n[u-1].clone(),s.crossVectors(r[u-1],r[u]),s.length()>Number.EPSILON){s.normalize();let p=Math.acos(ze(r[u-1].dot(r[u]),-1,1));a[u].applyMatrix4(o.makeRotationAxis(s,p))}n[u].crossVectors(r[u],a[u])}if(t===!0){let u=Math.acos(ze(a[0].dot(a[e]),-1,1));u/=e,r[0].dot(s.crossVectors(a[0],a[e]))>0&&(u=-u);for(let p=1;p<=e;p++)a[p].applyMatrix4(o.makeRotationAxis(r[p],u*p)),n[p].crossVectors(r[p],a[p])}return{tangents:r,normals:a,binormals:n}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ko=class extends li{constructor(e=0,t=0,i=1,r=1,a=0,n=Math.PI*2,s=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=n,this.aClockwise=s,this.aRotation=o}getPoint(e,t=new xe){let i=t,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,n=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(n?a=0:a=r),this.aClockwise===!0&&!n&&(a===r?a=-r:a=a-r);let s=this.aStartAngle+e*a,o=this.aX+this.xRadius*Math.cos(s),l=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=o-this.aX,u=l-this.aY;o=d*c-u*h+this.aX,l=d*h+u*c+this.aY}return i.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ld=class extends ko{constructor(e,t,i,r,a,n){super(e,t,i,i,r,a,n),this.isArcCurve=!0,this.type="ArcCurve"}};function zo(){let e=0,t=0,i=0,r=0;function a(n,s,o,l){e=n,t=o,i=-3*n+3*s-2*o-l,r=2*n-2*s+o+l}return{initCatmullRom:function(n,s,o,l,c){a(s,o,c*(o-n),c*(l-s))},initNonuniformCatmullRom:function(n,s,o,l,c,h,d){let u=(s-n)/c-(o-n)/(c+h)+(o-s)/h,p=(o-s)/h-(l-s)/(h+d)+(l-o)/d;u*=h,p*=h,a(s,o,u,p)},calc:function(n){let s=n*n,o=s*n;return e+t*n+i*s+r*o}}}var qa=new I,ys=new zo,Ss=new zo,Ms=new zo,Id=class extends li{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new I){let i=t,r=this.points,a=r.length,n=(a-(this.closed?0:1))*e,s=Math.floor(n),o=n-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/a)+1)*a:o===0&&s===a-1&&(s=a-2,o=1);let l,c;this.closed||s>0?l=r[(s-1)%a]:(qa.subVectors(r[0],r[1]).add(r[0]),l=qa);let h=r[s%a],d=r[(s+1)%a];if(this.closed||s+2<a?c=r[(s+2)%a]:(qa.subVectors(r[a-1],r[a-2]).add(r[a-1]),c=qa),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(h),u),g=Math.pow(h.distanceToSquared(d),u),v=Math.pow(d.distanceToSquared(c),u);g<1e-4&&(g=1),p<1e-4&&(p=g),v<1e-4&&(v=g),ys.initNonuniformCatmullRom(l.x,h.x,d.x,c.x,p,g,v),Ss.initNonuniformCatmullRom(l.y,h.y,d.y,c.y,p,g,v),Ms.initNonuniformCatmullRom(l.z,h.z,d.z,c.z,p,g,v)}else this.curveType==="catmullrom"&&(ys.initCatmullRom(l.x,h.x,d.x,c.x,this.tension),Ss.initCatmullRom(l.y,h.y,d.y,c.y,this.tension),Ms.initCatmullRom(l.z,h.z,d.z,c.z,this.tension));return i.set(ys.calc(o),Ss.calc(o),Ms.calc(o)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new I().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Yl(e,t,i,r,a){let n=(r-t)*.5,s=(a-i)*.5,o=e*e,l=e*o;return(2*i-2*r+n+s)*l+(-3*i+3*r-2*n-s)*o+n*e+i}function Dd(e,t){let i=1-e;return i*i*t}function Ud(e,t){return 2*(1-e)*e*t}function Od(e,t){return e*e*t}function ra(e,t,i,r){return Dd(e,t)+Ud(e,i)+Od(e,r)}function Fd(e,t){let i=1-e;return i*i*i*t}function Bd(e,t){let i=1-e;return 3*i*i*e*t}function kd(e,t){return 3*(1-e)*e*e*t}function zd(e,t){return e*e*e*t}function aa(e,t,i,r,a){return Fd(e,t)+Bd(e,i)+kd(e,r)+zd(e,a)}var hh=class extends li{constructor(e=new xe,t=new xe,i=new xe,r=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new xe){let i=t,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(aa(e,r.x,a.x,n.x,s.x),aa(e,r.y,a.y,n.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Vd=class extends li{constructor(e=new I,t=new I,i=new I,r=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new I){let i=t,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(aa(e,r.x,a.x,n.x,s.x),aa(e,r.y,a.y,n.y,s.y),aa(e,r.z,a.z,n.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},uh=class extends li{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gd=class extends li{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dh=class extends li{constructor(e=new xe,t=new xe,i=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new xe){let i=t,r=this.v0,a=this.v1,n=this.v2;return i.set(ra(e,r.x,a.x,n.x),ra(e,r.y,a.y,n.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hd=class extends li{constructor(e=new I,t=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new I){let i=t,r=this.v0,a=this.v1,n=this.v2;return i.set(ra(e,r.x,a.x,n.x),ra(e,r.y,a.y,n.y),ra(e,r.z,a.z,n.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ph=class extends li{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){let i=t,r=this.points,a=(r.length-1)*e,n=Math.floor(a),s=a-n,o=r[n===0?n:n-1],l=r[n],c=r[n>r.length-2?r.length-1:n+1],h=r[n>r.length-3?r.length-1:n+2];return i.set(Yl(s,o.x,l.x,c.x,h.x),Yl(s,o.y,l.y,c.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new xe().fromArray(r))}return this}},Jl=Object.freeze({__proto__:null,ArcCurve:Ld,CatmullRomCurve3:Id,CubicBezierCurve:hh,CubicBezierCurve3:Vd,EllipseCurve:ko,LineCurve:uh,LineCurve3:Gd,QuadraticBezierCurve:dh,QuadraticBezierCurve3:Hd,SplineCurve:ph}),Wd=class extends li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Jl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let n=r[a]-i,s=this.curves[a],o=s.getLength(),l=o===0?0:1-n/o;return s.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let n=a[r],s=n.isEllipseCurve?e*2:n.isLineCurve||n.isLineCurve3?1:n.isSplineCurve?e*n.points.length:e,o=n.getPoints(s);for(let l=0;l<o.length;l++){let c=o[l];i&&i.equals(c)||(t.push(c),i=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Jl[r.type]().fromJSON(r))}return this}},Kl=class extends Wd{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new uh(this.currentPoint.clone(),new xe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new dh(this.currentPoint.clone(),new xe(e,t),new xe(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,n){let s=new hh(this.currentPoint.clone(),new xe(e,t),new xe(i,r),new xe(a,n));return this.curves.push(s),this.currentPoint.set(a,n),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ph(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,n){let s=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+s,t+o,i,r,a,n),this}absarc(e,t,i,r,a,n){return this.absellipse(e,t,i,i,r,a,n),this}ellipse(e,t,i,r,a,n,s,o){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,i,r,a,n,s,o),this}absellipse(e,t,i,r,a,n,s,o){let l=new ko(e,t,i,r,a,n,s,o);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Vo=class extends Kl{constructor(e){super(e),this.uuid=Ir(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Kl().fromJSON(r))}return this}};function Xd(e,t,i=2){let r=t&&t.length,a=r?t[0]*i:e.length,n=fh(e,0,a,i,!0),s=[];if(!n||n.next===n.prev)return s;let o,l,c;if(r&&(n=Kd(e,t,n,i)),e.length>80*i){o=e[0],l=e[1];let h=o,d=l;for(let u=i;u<a;u+=i){let p=e[u],g=e[u+1];p<o&&(o=p),g<l&&(l=g),p>h&&(h=p),g>d&&(d=g)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return ca(n,s,i,o,l,c,0),s}function fh(e,t,i,r,a){let n;if(a===op(e,t,i,r)>0)for(let s=t;s<i;s+=r)n=Zl(s/r|0,e[s],e[s+1],n);else for(let s=i-r;s>=t;s-=r)n=Zl(s/r|0,e[s],e[s+1],n);return n&&Pr(n,n.next)&&(ua(n),n=n.next),n}function er(e,t){if(!e)return e;t||(t=e);let i=e,r;do if(r=!1,!i.steiner&&(Pr(i,i.next)||st(i.prev,i,i.next)===0)){if(ua(i),i=t=i.prev,i===i.next)break;r=!0}else i=i.next;while(r||i!==t);return t}function ca(e,t,i,r,a,n,s){if(!e)return;!s&&n&&tp(e,r,a,n);let o=e;for(;e.prev!==e.next;){let l=e.prev,c=e.next;if(n?qd(e,r,a,n):jd(e)){t.push(l.i,e.i,c.i),ua(e),e=c.next,o=c.next;continue}if(e=c,e===o){s?s===1?(e=Yd(er(e),t),ca(e,t,i,r,a,n,2)):s===2&&Jd(e,t,i,r,a,n):ca(er(e),t,i,r,a,n,1);break}}}function jd(e){let t=e.prev,i=e,r=e.next;if(st(t,i,r)>=0)return!1;let a=t.x,n=i.x,s=r.x,o=t.y,l=i.y,c=r.y,h=Math.min(a,n,s),d=Math.min(o,l,c),u=Math.max(a,n,s),p=Math.max(o,l,c),g=r.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=p&&ta(a,o,n,l,s,c,g.x,g.y)&&st(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function qd(e,t,i,r){let a=e.prev,n=e,s=e.next;if(st(a,n,s)>=0)return!1;let o=a.x,l=n.x,c=s.x,h=a.y,d=n.y,u=s.y,p=Math.min(o,l,c),g=Math.min(h,d,u),v=Math.max(o,l,c),f=Math.max(h,d,u),m=Eo(p,g,t,i,r),b=Eo(v,f,t,i,r),M=e.prevZ,S=e.nextZ;for(;M&&M.z>=m&&S&&S.z<=b;){if(M.x>=p&&M.x<=v&&M.y>=g&&M.y<=f&&M!==a&&M!==s&&ta(o,h,l,d,c,u,M.x,M.y)&&st(M.prev,M,M.next)>=0||(M=M.prevZ,S.x>=p&&S.x<=v&&S.y>=g&&S.y<=f&&S!==a&&S!==s&&ta(o,h,l,d,c,u,S.x,S.y)&&st(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;M&&M.z>=m;){if(M.x>=p&&M.x<=v&&M.y>=g&&M.y<=f&&M!==a&&M!==s&&ta(o,h,l,d,c,u,M.x,M.y)&&st(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;S&&S.z<=b;){if(S.x>=p&&S.x<=v&&S.y>=g&&S.y<=f&&S!==a&&S!==s&&ta(o,h,l,d,c,u,S.x,S.y)&&st(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Yd(e,t){let i=e;do{let r=i.prev,a=i.next.next;!Pr(r,a)&&gh(r,i,i.next,a)&&ha(r,a)&&ha(a,r)&&(t.push(r.i,i.i,a.i),ua(i),ua(i.next),i=e=a),i=i.next}while(i!==e);return er(i)}function Jd(e,t,i,r,a,n){let s=e;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&ap(s,o)){let l=vh(s,o);s=er(s,s.next),l=er(l,l.next),ca(s,t,i,r,a,n,0),ca(l,t,i,r,a,n,0);return}o=o.next}s=s.next}while(s!==e)}function Kd(e,t,i,r){let a=[];for(let n=0,s=t.length;n<s;n++){let o=t[n]*r,l=n<s-1?t[n+1]*r:e.length,c=fh(e,o,l,r,!1);c===c.next&&(c.steiner=!0),a.push(rp(c))}a.sort(Zd);for(let n=0;n<a.length;n++)i=$d(a[n],i);return i}function Zd(e,t){let i=e.x-t.x;if(i===0&&(i=e.y-t.y,i===0)){let r=(e.next.y-e.y)/(e.next.x-e.x),a=(t.next.y-t.y)/(t.next.x-t.x);i=r-a}return i}function $d(e,t){let i=Qd(e,t);if(!i)return t;let r=vh(i,e);return er(r,r.next),er(i,i.next)}function Qd(e,t){let i=t,r=e.x,a=e.y,n=-1/0,s;if(Pr(e,i))return i;do{if(Pr(e,i.next))return i.next;if(a<=i.y&&a>=i.next.y&&i.next.y!==i.y){let d=i.x+(a-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(d<=r&&d>n&&(n=d,s=i.x<i.next.x?i:i.next,d===r))return s}i=i.next}while(i!==t);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0;i=s;do{if(r>=i.x&&i.x>=l&&r!==i.x&&mh(a<c?r:n,a,l,c,a<c?n:r,a,i.x,i.y)){let d=Math.abs(a-i.y)/(r-i.x);ha(i,e)&&(d<h||d===h&&(i.x>s.x||i.x===s.x&&ep(s,i)))&&(s=i,h=d)}i=i.next}while(i!==o);return s}function ep(e,t){return st(e.prev,e,t.prev)<0&&st(t.next,e,e.next)<0}function tp(e,t,i,r){let a=e;do a.z===0&&(a.z=Eo(a.x,a.y,t,i,r)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==e);a.prevZ.nextZ=null,a.prevZ=null,ip(a)}function ip(e){let t,i=1;do{let r=e,a;e=null;let n=null;for(t=0;r;){t++;let s=r,o=0;for(let c=0;c<i&&(o++,s=s.nextZ,!!s);c++);let l=i;for(;o>0||l>0&&s;)o!==0&&(l===0||!s||r.z<=s.z)?(a=r,r=r.nextZ,o--):(a=s,s=s.nextZ,l--),n?n.nextZ=a:e=a,a.prevZ=n,n=a;r=s}n.nextZ=null,i*=2}while(t>1);return e}function Eo(e,t,i,r,a){return e=(e-i)*a|0,t=(t-r)*a|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function rp(e){let t=e,i=e;do(t.x<i.x||t.x===i.x&&t.y<i.y)&&(i=t),t=t.next;while(t!==e);return i}function mh(e,t,i,r,a,n,s,o){return(a-s)*(t-o)>=(e-s)*(n-o)&&(e-s)*(r-o)>=(i-s)*(t-o)&&(i-s)*(n-o)>=(a-s)*(r-o)}function ta(e,t,i,r,a,n,s,o){return!(e===s&&t===o)&&mh(e,t,i,r,a,n,s,o)}function ap(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!np(e,t)&&(ha(e,t)&&ha(t,e)&&sp(e,t)&&(st(e.prev,e,t.prev)||st(e,t.prev,t))||Pr(e,t)&&st(e.prev,e,e.next)>0&&st(t.prev,t,t.next)>0)}function st(e,t,i){return(t.y-e.y)*(i.x-t.x)-(t.x-e.x)*(i.y-t.y)}function Pr(e,t){return e.x===t.x&&e.y===t.y}function gh(e,t,i,r){let a=Ja(st(e,t,i)),n=Ja(st(e,t,r)),s=Ja(st(i,r,e)),o=Ja(st(i,r,t));return!!(a!==n&&s!==o||a===0&&Ya(e,i,t)||n===0&&Ya(e,r,t)||s===0&&Ya(i,e,r)||o===0&&Ya(i,t,r))}function Ya(e,t,i){return t.x<=Math.max(e.x,i.x)&&t.x>=Math.min(e.x,i.x)&&t.y<=Math.max(e.y,i.y)&&t.y>=Math.min(e.y,i.y)}function Ja(e){return e>0?1:e<0?-1:0}function np(e,t){let i=e;do{if(i.i!==e.i&&i.next.i!==e.i&&i.i!==t.i&&i.next.i!==t.i&&gh(i,i.next,e,t))return!0;i=i.next}while(i!==e);return!1}function ha(e,t){return st(e.prev,e,e.next)<0?st(e,t,e.next)>=0&&st(e,e.prev,t)>=0:st(e,t,e.prev)<0||st(e,e.next,t)<0}function sp(e,t){let i=e,r=!1,a=(e.x+t.x)/2,n=(e.y+t.y)/2;do i.y>n!=i.next.y>n&&i.next.y!==i.y&&a<(i.next.x-i.x)*(n-i.y)/(i.next.y-i.y)+i.x&&(r=!r),i=i.next;while(i!==e);return r}function vh(e,t){let i=To(e.i,e.x,e.y),r=To(t.i,t.x,t.y),a=e.next,n=t.prev;return e.next=t,t.prev=e,i.next=a,a.prev=i,r.next=i,i.prev=r,n.next=r,r.prev=n,r}function Zl(e,t,i,r){let a=To(e,t,i);return r?(a.next=r.next,a.prev=r,r.next.prev=a,r.next=a):(a.prev=a,a.next=a),a}function ua(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function To(e,t,i){return{i:e,x:t,y:i,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function op(e,t,i,r){let a=0;for(let n=t,s=i-r;n<i;n+=r)a+=(e[s]-e[n])*(e[n+1]+e[s+1]),s=n;return a}var lp=class{static triangulate(e,t,i=2){return Xd(e,t,i)}},bs=class _h{static area(t){let i=t.length,r=0;for(let a=i-1,n=0;n<i;a=n++)r+=t[a].x*t[n].y-t[n].x*t[a].y;return r*.5}static isClockWise(t){return _h.area(t)<0}static triangulateShape(t,i){let r=[],a=[],n=[];$l(t),Ql(r,t);let s=t.length;i.forEach($l);for(let l=0;l<i.length;l++)a.push(s),s+=i[l].length,Ql(r,i[l]);let o=lp.triangulate(r,a);for(let l=0;l<o.length;l+=3)n.push(o.slice(l,l+3));return n}};function $l(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Ql(e,t){for(let i=0;i<t.length;i++)e.push(t[i].x),e.push(t[i].y)}var gn=class xh extends Vt{constructor(t=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:a};let n=t/2,s=i/2,o=Math.floor(r),l=Math.floor(a),c=o+1,h=l+1,d=t/o,u=i/l,p=[],g=[],v=[],f=[];for(let m=0;m<h;m++){let b=m*u-s;for(let M=0;M<c;M++){let S=M*d-n;g.push(S,-b,0),v.push(0,0,1),f.push(M/o),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<o;b++){let M=b+c*m,S=b+c*(m+1),D=b+1+c*(m+1),A=b+1+c*m;p.push(M,S,A),p.push(S,D,A)}this.setIndex(p),this.setAttribute("position",new at(g,3)),this.setAttribute("normal",new at(v,3)),this.setAttribute("uv",new at(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xh(t.width,t.height,t.widthSegments,t.heightSegments)}},yh=class Sh extends Vt{constructor(t=new Vo([new xe(0,.5),new xe(-.5,-.5),new xe(.5,-.5)]),i=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:i};let r=[],a=[],n=[],s=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(r),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(n,3)),this.setAttribute("uv",new at(s,2));function c(h){let d=a.length/3,u=h.extractPoints(i),p=u.shape,g=u.holes;bs.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,m=g.length;f<m;f++){let b=g[f];bs.isClockWise(b)===!0&&(g[f]=b.reverse())}let v=bs.triangulateShape(p,g);for(let f=0,m=g.length;f<m;f++){let b=g[f];p=p.concat(b)}for(let f=0,m=p.length;f<m;f++){let b=p[f];a.push(b.x,b.y,0),n.push(0,0,1),s.push(b.x,b.y)}for(let f=0,m=v.length;f<m;f++){let b=v[f],M=b[0]+d,S=b[1]+d,D=b[2]+d;r.push(M,S,D),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes;return cp(i,t)}static fromJSON(t,i){let r=[];for(let a=0,n=t.shapes.length;a<n;a++){let s=i[t.shapes[a]];r.push(s)}return new Sh(r,t.curveSegments)}};function cp(e,t){if(t.shapes=[],Array.isArray(e))for(let i=0,r=e.length;i<r;i++){let a=e[i];t.shapes.push(a.uuid)}else t.shapes.push(e.uuid);return t}var Mh=class bh extends Vt{constructor(t=1,i=32,r=16,a=0,n=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:a,phiLength:n,thetaStart:s,thetaLength:o},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let l=Math.min(s+o,Math.PI),c=0,h=[],d=new I,u=new I,p=[],g=[],v=[],f=[];for(let m=0;m<=r;m++){let b=[],M=m/r,S=0;m===0&&s===0?S=.5/i:m===r&&l===Math.PI&&(S=-.5/i);for(let D=0;D<=i;D++){let A=D/i;d.x=-t*Math.cos(a+A*n)*Math.sin(s+M*o),d.y=t*Math.cos(s+M*o),d.z=t*Math.sin(a+A*n)*Math.sin(s+M*o),g.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),f.push(A+S,1-M),b.push(c++)}h.push(b)}for(let m=0;m<r;m++)for(let b=0;b<i;b++){let M=h[m][b+1],S=h[m][b],D=h[m+1][b],A=h[m+1][b+1];(m!==0||s>0)&&p.push(M,S,A),(m!==r-1||l<Math.PI)&&p.push(S,D,A)}this.setIndex(p),this.setAttribute("position",new at(g,3)),this.setAttribute("normal",new at(v,3)),this.setAttribute("uv",new at(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bh(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},fa=class Eh extends Vt{constructor(t=1,i=.4,r=12,a=48,n=Math.PI*2,s=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:r,tubularSegments:a,arc:n,thetaStart:s,thetaLength:o},r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=new I,p=new I,g=new I;for(let v=0;v<=r;v++){let f=s+v/r*o;for(let m=0;m<=a;m++){let b=m/a*n;p.x=(t+i*Math.cos(f))*Math.cos(b),p.y=(t+i*Math.cos(f))*Math.sin(b),p.z=i*Math.sin(f),c.push(p.x,p.y,p.z),u.x=t*Math.cos(b),u.y=t*Math.sin(b),g.subVectors(p,u).normalize(),h.push(g.x,g.y,g.z),d.push(m/a),d.push(v/r)}}for(let v=1;v<=r;v++)for(let f=1;f<=a;f++){let m=(a+1)*v+f-1,b=(a+1)*(v-1)+f-1,M=(a+1)*(v-1)+f,S=(a+1)*v+f;l.push(m,b,S),l.push(b,M,S)}this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Eh(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};function Nr(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let a=e[i][r];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(Le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=a.clone():Array.isArray(a)?t[i][r]=a.slice():t[i][r]=a}}return t}function Pt(e){let t={};for(let i=0;i<e.length;i++){let r=Nr(e[i]);for(let a in r)t[a]=r[a]}return t}function hp(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function Th(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:He.workingColorSpace}var up={clone:Nr,merge:Pt},dp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,oi=class extends pa{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dp,this.fragmentShader=pp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Nr(e.uniforms),this.uniformsGroups=hp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},fp=class extends oi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},mt=class extends pa{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wc,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},mp=class extends pa{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},gp=class extends pa{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ka(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}var ma=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];i:{e:{let n;t:{r:if(!(e<r)){for(let s=i+2;;){if(r===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(a=r,r=t[++i],e<r)break e}n=t.length;break t}if(!(e>=a)){let s=t[1];e<s&&(i=2,a=s);for(let o=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(r=a,a=t[--i-1],e>=a)break e}n=i,i=0;break t}break i}for(;i<n;){let s=i+n>>>1;e<t[s]?n=s:i=s+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let n=0;n!==r;++n)t[n]=i[a+n];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},vp=class extends ma{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wl,endingEnd:wl}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,n=e+1,s=r[a],o=r[n];if(s===void 0)switch(this.getSettings_().endingStart){case Al:a=e,s=2*t-i;break;case Rl:a=r.length-2,s=t+r[a]-r[a+1];break;default:a=e,s=i}if(o===void 0)switch(this.getSettings_().endingEnd){case Al:n=e,o=2*i-t;break;case Rl:n=1,o=i+r[1]-r[0];break;default:n=e-1,o=t}let l=(i-t)*.5,c=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(o-i),this._offsetPrev=a*c,this._offsetNext=n*c}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,c=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(i-t)/(r-t),g=p*p,v=g*p,f=-d*v+2*d*g-d*p,m=(1+d)*v+(-1.5-2*d)*g+(-.5+d)*p+1,b=(-1-u)*v+(1.5+u)*g+.5*p,M=u*v-u*g;for(let S=0;S!==s;++S)a[S]=f*n[c+S]+m*n[l+S]+b*n[o+S]+M*n[h+S];return a}},_p=class extends ma{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,c=(i-t)/(r-t),h=1-c;for(let d=0;d!==s;++d)a[d]=n[l+d]*h+n[o+d]*c;return a}},xp=class extends ma{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},yp=class extends ma{interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,c=this.settings||this.DefaultSettings_,h=c.inTangents,d=c.outTangents;if(!h||!d){let g=(i-t)/(r-t),v=1-g;for(let f=0;f!==s;++f)a[f]=n[l+f]*v+n[o+f]*g;return a}let u=s*2,p=e-1;for(let g=0;g!==s;++g){let v=n[l+g],f=n[o+g],m=p*u+g*2,b=d[m],M=d[m+1],S=e*u+g*2,D=h[S],A=h[S+1],C=(i-t)/(r-t),_,w,W,T,k;for(let B=0;B<8;B++){_=C*C,w=_*C,W=1-C,T=W*W,k=T*W;let R=k*t+3*T*C*b+3*W*_*D+w*r-i;if(Math.abs(R)<1e-10)break;let U=3*T*(b-t)+6*W*C*(D-b)+3*_*(r-D);if(Math.abs(U)<1e-10)break;C=C-R/U,C=Math.max(0,Math.min(1,C))}a[g]=k*v+3*T*C*M+3*W*_*A+w*f}return a}},ci=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ka(t,this.TimeBufferType),this.values=Ka(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ka(e.times,Array),values:Ka(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new xp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _p(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new yp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case hn:t=this.InterpolantFactoryMethodDiscrete;break;case So:t=this.InterpolantFactoryMethodLinear;break;case Jn:t=this.InterpolantFactoryMethodSmooth;break;case Tl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Le("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hn;case this.InterpolantFactoryMethodLinear:return So;case this.InterpolantFactoryMethodSmooth:return Jn;case this.InterpolantFactoryMethodBezier:return Tl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,n=r-1;for(;a!==r&&i[a]<e;)++a;for(;n!==-1&&i[n]>t;)--n;if(++n,a!==0||n!==r){a>=n&&(n=Math.max(n,1),a=n-1);let s=this.getValueSize();this.times=i.slice(a,n),this.values=this.values.slice(a*s,n*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ne("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(Ne("KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let s=0;s!==a;s++){let o=i[s];if(typeof o=="number"&&isNaN(o)){Ne("KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(n!==null&&n>o){Ne("KeyframeTrack: Out of order keys.",this,s,o,n),e=!1;break}n=o}if(r!==void 0&&rd(r))for(let s=0,o=r.length;s!==o;++s){let l=r[s];if(isNaN(l)){Ne("KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Jn,a=e.length-1,n=1;for(let s=1;s<a;++s){let o=!1,l=e[s],c=e[s+1];if(l!==c&&(s!==1||l!==e[0]))if(r)o=!0;else{let h=s*i,d=h-i,u=h+i;for(let p=0;p!==i;++p){let g=t[h+p];if(g!==t[d+p]||g!==t[u+p]){o=!0;break}}}if(o){if(s!==n){e[n]=e[s];let h=s*i,d=n*i;for(let u=0;u!==i;++u)t[d+u]=t[h+u]}++n}}if(a>0){e[n]=e[a];for(let s=a*i,o=n*i,l=0;l!==i;++l)t[o+l]=t[s+l];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};ci.prototype.ValueTypeName="";ci.prototype.TimeBufferType=Float32Array;ci.prototype.ValueBufferType=Float32Array;ci.prototype.DefaultInterpolation=So;var ga=class extends ci{constructor(e,t,i){super(e,t,i)}};ga.prototype.ValueTypeName="bool";ga.prototype.ValueBufferType=Array;ga.prototype.DefaultInterpolation=hn;ga.prototype.InterpolantFactoryMethodLinear=void 0;ga.prototype.InterpolantFactoryMethodSmooth=void 0;var Sp=class extends ci{constructor(e,t,i,r){super(e,t,i,r)}};Sp.prototype.ValueTypeName="color";var Mp=class extends ci{constructor(e,t,i,r){super(e,t,i,r)}};Mp.prototype.ValueTypeName="number";var bp=class extends ma{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=(i-t)/(r-t),l=e*s;for(let c=l+s;l!==c;l+=4)Mi.slerpFlat(a,0,n,l-s,n,l,o);return a}},wh=class extends ci{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new bp(this.times,this.values,this.getValueSize(),e)}};wh.prototype.ValueTypeName="quaternion";wh.prototype.InterpolantFactoryMethodSmooth=void 0;var va=class extends ci{constructor(e,t,i){super(e,t,i)}};va.prototype.ValueTypeName="string";va.prototype.ValueBufferType=Array;va.prototype.DefaultInterpolation=hn;va.prototype.InterpolantFactoryMethodLinear=void 0;va.prototype.InterpolantFactoryMethodSmooth=void 0;var Ep=class extends ci{constructor(e,t,i,r){super(e,t,i,r)}};Ep.prototype.ValueTypeName="vector";var Tp=class{constructor(e,t,i){let r=this,a=!1,n=0,s=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(c){s++,a===!1&&r.onStart!==void 0&&r.onStart(c,n,s),a=!0},this.itemEnd=function(c){n++,r.onProgress!==void 0&&r.onProgress(c,n,s),n===s&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(c){r.onError!==void 0&&r.onError(c)},this.resolveURL=function(c){return o?o(c):c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);return h!==-1&&l.splice(h,2),this},this.getHandler=function(c){for(let h=0,d=l.length;h<d;h+=2){let u=l[h],p=l[h+1];if(u.global&&(u.lastIndex=0),u.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wp=new Tp,Ap=class{constructor(e){this.manager=e!==void 0?e:wp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ap.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ah=class extends Bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},vn=class extends Ah{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Es=new ft,ec=new I,tc=new I,Rp=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.mapType=Ft,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bo,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;ec.setFromMatrixPosition(e.matrixWorld),t.position.copy(ec),tc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tc),t.updateMatrixWorld(),Es.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Es,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===oa||t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Es)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Za=new I,$a=new Mi,$t=new I,Rh=class extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Za,$a,$t),$t.x===1&&$t.y===1&&$t.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Za,$a,$t.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(Za,$a,$t),$t.x===1&&$t.y===1&&$t.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Za,$a,$t.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ci=new I,ic=new xe,rc=new xe,Mt=class extends Rh{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Mo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Kn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Mo*2*Math.atan(Math.tan(Kn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z)}getViewSize(e,t){return this.getViewBounds(e,ic,rc),t.subVectors(rc,ic)}setViewOffset(e,t,i,r,a,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Kn*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,n=this.view;if(this.view!==null&&this.view.enabled){let o=n.fullWidth,l=n.fullHeight;a+=n.offsetX*r/o,t-=n.offsetY*i/l,r*=n.width/o,i*=n.height/l}let s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Go=class extends Rh{constructor(e=-1,t=1,i=1,r=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,n=i+e,s=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,n=a+l*this.view.width,s-=c*this.view.offsetY,o=s-c*this.view.height}this.projectionMatrix.makeOrthographic(a,n,s,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Cp=class extends Rp{constructor(){super(new Go(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ur=class extends Ah{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new Cp}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},_r=-90,xr=1,Pp=class extends Bt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Mt(_r,xr,e,t);r.layers=this.layers,this.add(r);let a=new Mt(_r,xr,e,t);a.layers=this.layers,this.add(a);let n=new Mt(_r,xr,e,t);n.layers=this.layers,this.add(n);let s=new Mt(_r,xr,e,t);s.layers=this.layers,this.add(s);let o=new Mt(_r,xr,e,t);o.layers=this.layers,this.add(o);let l=new Mt(_r,xr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,n,s,o]=t;for(let l of t)this.remove(l);if(e===ii)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===oa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,n,s,o,l,c]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(h,d,u),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Np=class extends Mt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Ho="\\[\\]\\.:\\/",Lp=new RegExp("["+Ho+"]","g"),Wo="[^"+Ho+"]",Ip="[^"+Ho.replace("\\.","")+"]",Dp=/((?:WC+[\/:])*)/.source.replace("WC",Wo),Up=/(WCOD+)?/.source.replace("WCOD",Ip),Op=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wo),Fp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wo),Bp=new RegExp("^"+Dp+Up+Op+Fp+"$"),kp=["material","materials","bones","map"],zp=class{constructor(e,t,i){let r=i||lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},lt=class Mr{constructor(t,i,r){this.path=i,this.parsedPath=r||Mr.parseTrackName(i),this.node=Mr.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new Mr.Composite(t,i,r):new Mr(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Lp,"")}static parseTrackName(t){let i=Bp.exec(t);if(i===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=r.nodeName.substring(a+1);kp.indexOf(n)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=n)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(n){for(let s=0;s<n.length;s++){let o=n[s];if(o.name===i||o.uuid===i)return o;let l=r(o.children);if(l)return l}return null},a=r(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)t[i++]=r[a]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,n=i.propertyIndex;if(t||(t=Mr.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Le("PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let c=i.objectIndex;switch(r){case"materials":if(!t.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){Ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(c!==void 0){if(t[c]===void 0){Ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let s=t[a];if(s===void 0){let c=i.nodeName;Ne("PropertyBinding: Trying to update property for track: "+c+"."+a+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};lt.Composite=zp;lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};lt.prototype.GetterByBindingType=[lt.prototype._getValue_direct,lt.prototype._getValue_array,lt.prototype._getValue_arrayElement,lt.prototype._getValue_toArray];lt.prototype.SetterByBindingTypeAndVersioning=[[lt.prototype._setValue_direct,lt.prototype._setValue_direct_setNeedsUpdate,lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_array,lt.prototype._setValue_array_setNeedsUpdate,lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_arrayElement,lt.prototype._setValue_arrayElement_setNeedsUpdate,lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_fromArray,lt.prototype._setValue_fromArray_setNeedsUpdate,lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var o_=new Float32Array(1);function ac(e,t,i,r){let a=Vp(r);switch(i){case Vc:return e*t;case Hc:return e*t/a.components*a.byteLength;case No:return e*t/a.components*a.byteLength;case Ar:return e*t*2/a.components*a.byteLength;case Lo:return e*t*2/a.components*a.byteLength;case Gc:return e*t*3/a.components*a.byteLength;case qt:return e*t*4/a.components*a.byteLength;case Io:return e*t*4/a.components*a.byteLength;case rn:case an:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case nn:case sn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Hs:case Xs:return Math.max(e,16)*Math.max(t,8)/4;case Gs:case Ws:return Math.max(e,8)*Math.max(t,8)/2;case js:case qs:case Js:case Ks:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ys:case Zs:case $s:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Qs:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case eo:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case to:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case io:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ro:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ao:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case no:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case so:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case oo:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case lo:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case co:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ho:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case uo:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case po:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case fo:case mo:case go:return Math.ceil(e/4)*Math.ceil(t/4)*16;case vo:case _o:return Math.ceil(e/4)*Math.ceil(t/4)*8;case xo:case yo:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function Vp(e){switch(e){case Ft:case Fc:return{byteLength:1,components:1};case na:case Bc:case yi:return{byteLength:2,components:1};case Co:case Po:return{byteLength:2,components:4};case si:case Ro:case ti:return{byteLength:4,components:1};case kc:case zc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}}));typeof window<"u"&&(window.__THREE__?Le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183");function Ch(){let e=null,t=!1,i=null,r=null;function a(n,s){i(n,s),r=e.requestAnimationFrame(a)}return{start:function(){t!==!0&&i!==null&&(r=e.requestAnimationFrame(a),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(n){i=n},setContext:function(n){e=n}}}function Gp(e){let t=new WeakMap;function i(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=e.createBuffer();e.bindBuffer(l,u),e.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=e.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=e.HALF_FLOAT:p=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=e.SHORT;else if(c instanceof Uint32Array)p=e.UNSIGNED_INT;else if(c instanceof Int32Array)p=e.INT;else if(c instanceof Int8Array)p=e.BYTE;else if(c instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function r(o,l,c){let h=l.array,d=l.updateRanges;if(e.bindBuffer(c,o),d.length===0)e.bufferSubData(c,0,h);else{d.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<d.length;p++){let g=d[u],v=d[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,d[u]=v)}d.length=u+1;for(let p=0,g=d.length;p<g;p++){let v=d[p];e.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function n(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,i(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(c.buffer,o,l),c.version=o.version}}return{get:a,remove:n,update:s}}var Hp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wp=`#ifdef USE_ALPHAHASH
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
#endif`,Xp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Kp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zp=`#ifdef USE_BATCHING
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
#endif`,$p=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ef=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rf=`#ifdef USE_IRIDESCENCE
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
#endif`,af=`#ifdef USE_BUMPMAP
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
#endif`,nf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,of=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,uf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,df=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,pf=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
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
} // validated`,ff=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,mf=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,gf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_f=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,bf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Ef=`#ifdef USE_ENVMAP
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
#endif`,Tf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Af=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Lf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,If=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Df=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Uf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,Of=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Ff=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,Gf=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		float v = 0.5 / ( gv + gl );
		return v;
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Hf=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Wf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Xf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$f=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qf=`#if defined( USE_POINTS_UV )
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
#endif`,em=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,im=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,am=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nm=`#ifdef USE_MORPHTARGETS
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
#endif`,sm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,om=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,lm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,um=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dm=`#ifdef USE_NORMALMAP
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
#endif`,pm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_m=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ym=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Em=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,wm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Am=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Rm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
}`,Cm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pm=`#ifdef USE_SKINNING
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
#endif`,Nm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lm=`#ifdef USE_SKINNING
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
#endif`,Im=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Um=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Om=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fm=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Bm=`#ifdef USE_TRANSMISSION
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
#endif`,km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wm=`uniform sampler2D t2D;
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
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ym=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jm=`#include <common>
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
}`,Km=`#if DEPTH_PACKING == 3200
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
}`,Zm=`#define DISTANCE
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
}`,$m=`#define DISTANCE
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
void main () {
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
}`,Qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,eg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tg=`uniform float scale;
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
}`,ig=`uniform vec3 diffuse;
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
}`,rg=`#include <common>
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
}`,ag=`uniform vec3 diffuse;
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
}`,ng=`#define LAMBERT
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
}`,sg=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,og=`#define MATCAP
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
}`,lg=`#define MATCAP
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
}`,cg=`#define NORMAL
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
}`,hg=`#define NORMAL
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
}`,ug=`#define PHONG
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
}`,dg=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,pg=`#define STANDARD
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
}`,fg=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <cube_uv_reflection_fragment>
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
}`,mg=`#define TOON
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
}`,gg=`#define TOON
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
}`,vg=`uniform float size;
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
}`,_g=`uniform vec3 diffuse;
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
}`,xg=`#include <common>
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
}`,yg=`uniform vec3 color;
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
}`,Sg=`uniform float rotation;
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
}`,Mg=`uniform vec3 diffuse;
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
}`,De={alphahash_fragment:Hp,alphahash_pars_fragment:Wp,alphamap_fragment:Xp,alphamap_pars_fragment:jp,alphatest_fragment:qp,alphatest_pars_fragment:Yp,aomap_fragment:Jp,aomap_pars_fragment:Kp,batching_pars_vertex:Zp,batching_vertex:$p,begin_vertex:Qp,beginnormal_vertex:ef,bsdfs:tf,iridescence_fragment:rf,bumpmap_pars_fragment:af,clipping_planes_fragment:nf,clipping_planes_pars_fragment:sf,clipping_planes_pars_vertex:of,clipping_planes_vertex:lf,color_fragment:cf,color_pars_fragment:hf,color_pars_vertex:uf,color_vertex:df,common:pf,cube_uv_reflection_fragment:ff,defaultnormal_vertex:mf,displacementmap_pars_vertex:gf,displacementmap_vertex:vf,emissivemap_fragment:_f,emissivemap_pars_fragment:xf,colorspace_fragment:yf,colorspace_pars_fragment:Sf,envmap_fragment:Mf,envmap_common_pars_fragment:bf,envmap_pars_fragment:Ef,envmap_pars_vertex:Tf,envmap_physical_pars_fragment:Of,envmap_vertex:wf,fog_vertex:Af,fog_pars_vertex:Rf,fog_fragment:Cf,fog_pars_fragment:Pf,gradientmap_pars_fragment:Nf,lightmap_pars_fragment:Lf,lights_lambert_fragment:If,lights_lambert_pars_fragment:Df,lights_pars_begin:Uf,lights_toon_fragment:Ff,lights_toon_pars_fragment:Bf,lights_phong_fragment:kf,lights_phong_pars_fragment:zf,lights_physical_fragment:Vf,lights_physical_pars_fragment:Gf,lights_fragment_begin:Hf,lights_fragment_maps:Wf,lights_fragment_end:Xf,logdepthbuf_fragment:jf,logdepthbuf_pars_fragment:qf,logdepthbuf_pars_vertex:Yf,logdepthbuf_vertex:Jf,map_fragment:Kf,map_pars_fragment:Zf,map_particle_fragment:$f,map_particle_pars_fragment:Qf,metalnessmap_fragment:em,metalnessmap_pars_fragment:tm,morphinstance_vertex:im,morphcolor_vertex:rm,morphnormal_vertex:am,morphtarget_pars_vertex:nm,morphtarget_vertex:sm,normal_fragment_begin:om,normal_fragment_maps:lm,normal_pars_fragment:cm,normal_pars_vertex:hm,normal_vertex:um,normalmap_pars_fragment:dm,clearcoat_normal_fragment_begin:pm,clearcoat_normal_fragment_maps:fm,clearcoat_pars_fragment:mm,iridescence_pars_fragment:gm,opaque_fragment:vm,packing:_m,premultiplied_alpha_fragment:xm,project_vertex:ym,dithering_fragment:Sm,dithering_pars_fragment:Mm,roughnessmap_fragment:bm,roughnessmap_pars_fragment:Em,shadowmap_pars_fragment:Tm,shadowmap_pars_vertex:wm,shadowmap_vertex:Am,shadowmask_pars_fragment:Rm,skinbase_vertex:Cm,skinning_pars_vertex:Pm,skinning_vertex:Nm,skinnormal_vertex:Lm,specularmap_fragment:Im,specularmap_pars_fragment:Dm,tonemapping_fragment:Um,tonemapping_pars_fragment:Om,transmission_fragment:Fm,transmission_pars_fragment:Bm,uv_pars_fragment:km,uv_pars_vertex:zm,uv_vertex:Vm,worldpos_vertex:Gm,background_vert:Hm,background_frag:Wm,backgroundCube_vert:Xm,backgroundCube_frag:jm,cube_vert:qm,cube_frag:Ym,depth_vert:Jm,depth_frag:Km,distance_vert:Zm,distance_frag:$m,equirect_vert:Qm,equirect_frag:eg,linedashed_vert:tg,linedashed_frag:ig,meshbasic_vert:rg,meshbasic_frag:ag,meshlambert_vert:ng,meshlambert_frag:sg,meshmatcap_vert:og,meshmatcap_frag:lg,meshnormal_vert:cg,meshnormal_frag:hg,meshphong_vert:ug,meshphong_frag:dg,meshphysical_vert:pg,meshphysical_frag:fg,meshtoon_vert:mg,meshtoon_frag:gg,points_vert:vg,points_frag:_g,shadow_vert:xg,shadow_frag:yg,sprite_vert:Sg,sprite_frag:Mg},ce={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},ei={basic:{uniforms:Pt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:De.meshbasic_vert,fragmentShader:De.meshbasic_frag},lambert:{uniforms:Pt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Ge(0)},envMapIntensity:{value:1}}]),vertexShader:De.meshlambert_vert,fragmentShader:De.meshlambert_frag},phong:{uniforms:Pt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:De.meshphong_vert,fragmentShader:De.meshphong_frag},standard:{uniforms:Pt([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag},toon:{uniforms:Pt([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new Ge(0)}}]),vertexShader:De.meshtoon_vert,fragmentShader:De.meshtoon_frag},matcap:{uniforms:Pt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:De.meshmatcap_vert,fragmentShader:De.meshmatcap_frag},points:{uniforms:Pt([ce.points,ce.fog]),vertexShader:De.points_vert,fragmentShader:De.points_frag},dashed:{uniforms:Pt([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:De.linedashed_vert,fragmentShader:De.linedashed_frag},depth:{uniforms:Pt([ce.common,ce.displacementmap]),vertexShader:De.depth_vert,fragmentShader:De.depth_frag},normal:{uniforms:Pt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:De.meshnormal_vert,fragmentShader:De.meshnormal_frag},sprite:{uniforms:Pt([ce.sprite,ce.fog]),vertexShader:De.sprite_vert,fragmentShader:De.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:De.background_vert,fragmentShader:De.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:De.backgroundCube_vert,fragmentShader:De.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:De.cube_vert,fragmentShader:De.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:De.equirect_vert,fragmentShader:De.equirect_frag},distance:{uniforms:Pt([ce.common,ce.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:De.distance_vert,fragmentShader:De.distance_frag},shadow:{uniforms:Pt([ce.lights,ce.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:De.shadow_vert,fragmentShader:De.shadow_frag}};ei.physical={uniforms:Pt([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag};var Qa={r:0,b:0,g:0},ji=new Ii,bg=new ft;function Eg(e,t,i,r,a,n){let s=new Ge(0),o=a===!0?0:1,l,c,h=null,d=0,u=null;function p(b){let M=b.isScene===!0?b.background:null;if(M&&M.isTexture){let S=b.backgroundBlurriness>0;M=t.get(M,S)}return M}function g(b){let M=!1,S=p(b);S===null?f(s,o):S&&S.isColor&&(f(S,1),M=!0);let D=e.xr.getEnvironmentBlendMode();D==="additive"?i.buffers.color.setClear(0,0,0,1,n):D==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,n),(e.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function v(b,M){let S=p(M);S&&(S.isCubeTexture||S.mapping===fn)?(c===void 0&&(c=new rt(new ir(1,1,1),new oi({name:"BackgroundCubeMaterial",uniforms:Nr(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:It,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(D,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),ji.copy(M.backgroundRotation),ji.x*=-1,ji.y*=-1,ji.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),c.material.uniforms.envMap.value=S,c.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(bg.makeRotationFromEuler(ji)),c.material.toneMapped=He.getTransfer(S.colorSpace)!==je,(h!==S||d!==S.version||u!==e.toneMapping)&&(c.material.needsUpdate=!0,h=S,d=S.version,u=e.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new rt(new gn(2,2),new oi({name:"BackgroundMaterial",uniforms:Nr(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=He.getTransfer(S.colorSpace)!==je,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||d!==S.version||u!==e.toneMapping)&&(l.material.needsUpdate=!0,h=S,d=S.version,u=e.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function f(b,M){b.getRGB(Qa,Th(e)),i.buffers.color.setClear(Qa.r,Qa.g,Qa.b,M,n)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(b,M=1){s.set(b),o=M,f(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,f(s,o)},render:g,addToRenderList:v,dispose:m}}function Tg(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},a=u(null),n=a,s=!1;function o(T,k,B,R,U){let O=!1,L=d(T,R,B,k);n!==L&&(n=L,c(n.object)),O=p(T,R,B,U),O&&g(T,R,B,U),U!==null&&t.update(U,e.ELEMENT_ARRAY_BUFFER),(O||s)&&(s=!1,S(T,k,B,R),U!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return e.createVertexArray()}function c(T){return e.bindVertexArray(T)}function h(T){return e.deleteVertexArray(T)}function d(T,k,B,R){let U=R.wireframe===!0,O=r[k.id];O===void 0&&(O={},r[k.id]=O);let L=T.isInstancedMesh===!0?T.id:0,Y=O[L];Y===void 0&&(Y={},O[L]=Y);let Q=Y[B.id];Q===void 0&&(Q={},Y[B.id]=Q);let J=Q[U];return J===void 0&&(J=u(l()),Q[U]=J),J}function u(T){let k=[],B=[],R=[];for(let U=0;U<i;U++)k[U]=0,B[U]=0,R[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:B,attributeDivisors:R,object:T,attributes:{},index:null}}function p(T,k,B,R){let U=n.attributes,O=k.attributes,L=0,Y=B.getAttributes();for(let Q in Y)if(Y[Q].location>=0){let J=U[Q],ne=O[Q];if(ne===void 0&&(Q==="instanceMatrix"&&T.instanceMatrix&&(ne=T.instanceMatrix),Q==="instanceColor"&&T.instanceColor&&(ne=T.instanceColor)),J===void 0||J.attribute!==ne||ne&&J.data!==ne.data)return!0;L++}return n.attributesNum!==L||n.index!==R}function g(T,k,B,R){let U={},O=k.attributes,L=0,Y=B.getAttributes();for(let Q in Y)if(Y[Q].location>=0){let J=O[Q];J===void 0&&(Q==="instanceMatrix"&&T.instanceMatrix&&(J=T.instanceMatrix),Q==="instanceColor"&&T.instanceColor&&(J=T.instanceColor));let ne={};ne.attribute=J,J&&J.data&&(ne.data=J.data),U[Q]=ne,L++}n.attributes=U,n.attributesNum=L,n.index=R}function v(){let T=n.newAttributes;for(let k=0,B=T.length;k<B;k++)T[k]=0}function f(T){m(T,0)}function m(T,k){let B=n.newAttributes,R=n.enabledAttributes,U=n.attributeDivisors;B[T]=1,R[T]===0&&(e.enableVertexAttribArray(T),R[T]=1),U[T]!==k&&(e.vertexAttribDivisor(T,k),U[T]=k)}function b(){let T=n.newAttributes,k=n.enabledAttributes;for(let B=0,R=k.length;B<R;B++)k[B]!==T[B]&&(e.disableVertexAttribArray(B),k[B]=0)}function M(T,k,B,R,U,O,L){L===!0?e.vertexAttribIPointer(T,k,B,U,O):e.vertexAttribPointer(T,k,B,R,U,O)}function S(T,k,B,R){v();let U=R.attributes,O=B.getAttributes(),L=k.defaultAttributeValues;for(let Y in O){let Q=O[Y];if(Q.location>=0){let J=U[Y];if(J===void 0&&(Y==="instanceMatrix"&&T.instanceMatrix&&(J=T.instanceMatrix),Y==="instanceColor"&&T.instanceColor&&(J=T.instanceColor)),J!==void 0){let ne=J.normalized,oe=J.itemSize,Xe=t.get(J);if(Xe===void 0)continue;let We=Xe.buffer,q=Xe.type,ae=Xe.bytesPerElement,fe=q===e.INT||q===e.UNSIGNED_INT||J.gpuType===Ro;if(J.isInterleavedBufferAttribute){let ue=J.data,Re=ue.stride,Ce=J.offset;if(ue.isInstancedInterleavedBuffer){for(let Ie=0;Ie<Q.locationSize;Ie++)m(Q.location+Ie,ue.meshPerAttribute);T.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Ie=0;Ie<Q.locationSize;Ie++)f(Q.location+Ie);e.bindBuffer(e.ARRAY_BUFFER,We);for(let Ie=0;Ie<Q.locationSize;Ie++)M(Q.location+Ie,oe/Q.locationSize,q,ne,Re*ae,(Ce+oe/Q.locationSize*Ie)*ae,fe)}else{if(J.isInstancedBufferAttribute){for(let ue=0;ue<Q.locationSize;ue++)m(Q.location+ue,J.meshPerAttribute);T.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ue=0;ue<Q.locationSize;ue++)f(Q.location+ue);e.bindBuffer(e.ARRAY_BUFFER,We);for(let ue=0;ue<Q.locationSize;ue++)M(Q.location+ue,oe/Q.locationSize,q,ne,oe*ae,oe/Q.locationSize*ue*ae,fe)}}else if(L!==void 0){let ne=L[Y];if(ne!==void 0)switch(ne.length){case 2:e.vertexAttrib2fv(Q.location,ne);break;case 3:e.vertexAttrib3fv(Q.location,ne);break;case 4:e.vertexAttrib4fv(Q.location,ne);break;default:e.vertexAttrib1fv(Q.location,ne)}}}}b()}function D(){w();for(let T in r){let k=r[T];for(let B in k){let R=k[B];for(let U in R){let O=R[U];for(let L in O)h(O[L].object),delete O[L];delete R[U]}}delete r[T]}}function A(T){if(r[T.id]===void 0)return;let k=r[T.id];for(let B in k){let R=k[B];for(let U in R){let O=R[U];for(let L in O)h(O[L].object),delete O[L];delete R[U]}}delete r[T.id]}function C(T){for(let k in r){let B=r[k];for(let R in B){let U=B[R];if(U[T.id]===void 0)continue;let O=U[T.id];for(let L in O)h(O[L].object),delete O[L];delete U[T.id]}}}function _(T){for(let k in r){let B=r[k],R=T.isInstancedMesh===!0?T.id:0,U=B[R];if(U!==void 0){for(let O in U){let L=U[O];for(let Y in L)h(L[Y].object),delete L[Y];delete U[O]}delete B[R],Object.keys(B).length===0&&delete r[k]}}}function w(){W(),s=!0,n!==a&&(n=a,c(n.object))}function W(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:w,resetDefaultState:W,dispose:D,releaseStatesOfGeometry:A,releaseStatesOfObject:_,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:f,disableUnusedAttributes:b}}function wg(e,t,i){let r;function a(c){r=c}function n(c,h){e.drawArrays(r,c,h),i.update(h,r,1)}function s(c,h,d){d!==0&&(e.drawArraysInstanced(r,c,h,d),i.update(h,r,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,c,0,h,0,d);let u=0;for(let p=0;p<d;p++)u+=h[p];i.update(u,r,1)}function l(c,h,d,u){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)s(c[g],h[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(r,c,0,h,0,u,0,d);let g=0;for(let v=0;v<d;v++)g+=h[v]*u[v];i.update(g,r,1)}}this.setMode=a,this.render=n,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Ag(e,t,i,r){let a;function n(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(C){return!(C!==qt&&r.convert(C)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let _=C===yi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Ft&&r.convert(C)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==ti&&!_)}function l(C){if(C==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=i.precision!==void 0?i.precision:"highp",h=l(c);h!==c&&(Le("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=i.logarithmicDepthBuffer===!0,u=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_TEXTURE_SIZE),f=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),b=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),M=e.getParameter(e.MAX_VARYING_VECTORS),S=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),D=e.getParameter(e.MAX_SAMPLES),A=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:S,maxSamples:D,samples:A}}function Rg(e){let t=this,i=null,r=0,a=!1,n=!1,s=new Yi,o=new Fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||r!==0||a;return a=u,r=d.length,p},this.beginShadows=function(){n=!0,h(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(d,u){i=h(d,u,0)},this.setState=function(d,u,p){let g=d.clippingPlanes,v=d.clipIntersection,f=d.clipShadows,m=e.get(d);if(!a||g===null||g.length===0||n&&!f)n?h(null):c();else{let b=n?0:r,M=b*4,S=m.clippingState||null;l.value=S,S=h(g,u,M,p);for(let D=0;D!==M;++D)S[D]=i[D];m.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function h(d,u,p,g){let v=d!==null?d.length:0,f=null;if(v!==0){if(f=l.value,g!==!0||f===null){let m=p+v*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(f===null||f.length<m)&&(f=new Float32Array(m));for(let M=0,S=p;M!==v;++M,S+=4)s.copy(d[M]).applyMatrix4(b,o),s.normal.toArray(f,S),f[S+3]=s.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,f}}var Ni=4,nc=[.125,.215,.35,.446,.526,.582],Ki=20,Cg=256,$r=new Go,sc=new Ge,Ts=null,ws=0,As=0,Rs=!1,Pg=new I,oc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,r=100,a={}){let{size:n=256,position:s=Pg}=a;Ts=this._renderer.getRenderTarget(),ws=this._renderer.getActiveCubeFace(),As=this._renderer.getActiveMipmapLevel(),Rs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(n);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,i,r,o,s),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Ts,ws,As),this._renderer.xr.enabled=Rs,e.scissorTest=!1,yr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Qi||e.mapping===wr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ts=this._renderer.getRenderTarget(),ws=this._renderer.getActiveCubeFace(),As=this._renderer.getActiveMipmapLevel(),Rs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Ct,minFilter:Ct,generateMipmaps:!1,type:yi,format:qt,colorSpace:Rr,depthBuffer:!1},r=lc(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lc(e,t,i);let{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Ng(a)),this._blurMaterial=Ig(a,e,t),this._ggxMaterial=Lg(a,e,t)}return r}_compileMaterial(e){let t=new rt(new Vt,e);this._renderer.compile(t,$r)}_sceneToCubeUV(e,t,i,r,a){let n=new Mt(90,1,t,i),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(sc),l.toneMapping=ri,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(r),l.clearDepth(),l.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new rt(new ir,new tr({name:"PMREM.Background",side:It,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,u=d.material,p=!1,g=e.background;g?g.isColor&&(u.color.copy(g),e.background=null,p=!0):(u.color.copy(sc),p=!0);for(let v=0;v<6;v++){let f=v%3;f===0?(n.up.set(0,s[v],0),n.position.set(a.x,a.y,a.z),n.lookAt(a.x+o[v],a.y,a.z)):f===1?(n.up.set(0,0,s[v]),n.position.set(a.x,a.y,a.z),n.lookAt(a.x,a.y+o[v],a.z)):(n.up.set(0,s[v],0),n.position.set(a.x,a.y,a.z),n.lookAt(a.x,a.y,a.z+o[v]));let m=this._cubeSize;yr(r,f*m,v>2?m:0,m,m),l.setRenderTarget(r),p&&l.render(d,n),l.render(e,n)}l.toneMapping=h,l.autoClear=c,e.background=g}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Qi||e.mapping===wr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=hc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cc());let a=r?this._cubemapMaterial:this._equirectMaterial,n=this._lodMeshes[0];n.material=a;let s=a.uniforms;s.envMap.value=e;let o=this._cubeSize;yr(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(n,$r)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let a=1;a<r;a++)this._applyGGXFilter(e,a-1,a);t.autoClear=i}_applyGGXFilter(e,t,i){let r=this._renderer,a=this._pingPongRenderTarget,n=this._ggxMaterial,s=this._lodMeshes[i];s.material=n;let o=n.uniforms,l=i/(this._lodMeshes.length-1),c=t/(this._lodMeshes.length-1),h=Math.sqrt(l*l-c*c),d=0+l*1.25,u=h*d,{_lodMax:p}=this,g=this._sizeLods[i],v=3*g*(i>p-Ni?i-p+Ni:0),f=4*(this._cubeSize-g);o.envMap.value=e.texture,o.roughness.value=u,o.mipInt.value=p-t,yr(a,v,f,3*g,2*g),r.setRenderTarget(a),r.render(s,$r),o.envMap.value=a.texture,o.roughness.value=0,o.mipInt.value=p-i,yr(e,v,f,3*g,2*g),r.setRenderTarget(e),r.render(s,$r)}_blur(e,t,i,r,a){let n=this._pingPongRenderTarget;this._halfBlur(e,n,t,i,r,"latitudinal",a),this._halfBlur(n,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,n,s){let o=this._renderer,l=this._blurMaterial;n!=="latitudinal"&&n!=="longitudinal"&&Ne("blur direction must be either latitudinal or longitudinal!");let c=3,h=this._lodMeshes[r];h.material=l;let d=l.uniforms,u=this._sizeLods[i]-1,p=isFinite(a)?Math.PI/(2*u):2*Math.PI/(2*Ki-1),g=a/p,v=isFinite(a)?1+Math.floor(c*g):Ki;v>Ki&&Le(`sigmaRadians, ${a}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${Ki}`);let f=[],m=0;for(let A=0;A<Ki;++A){let C=A/g,_=Math.exp(-C*C/2);f.push(_),A===0?m+=_:A<v&&(m+=2*_)}for(let A=0;A<f.length;A++)f[A]=f[A]/m;d.envMap.value=e.texture,d.samples.value=v,d.weights.value=f,d.latitudinal.value=n==="latitudinal",s&&(d.poleAxis.value=s);let{_lodMax:b}=this;d.dTheta.value=p,d.mipInt.value=b-i;let M=this._sizeLods[r],S=3*M*(r>b-Ni?r-b+Ni:0),D=4*(this._cubeSize-M);yr(t,S,D,3*M,2*M),o.setRenderTarget(t),o.render(h,$r)}};function Ng(e){let t=[],i=[],r=[],a=e,n=e-Ni+1+nc.length;for(let s=0;s<n;s++){let o=Math.pow(2,a);t.push(o);let l=1/o;s>e-Ni?l=nc[s-e+Ni-1]:s===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,v=3,f=2,m=1,b=new Float32Array(v*g*p),M=new Float32Array(f*g*p),S=new Float32Array(m*g*p);for(let A=0;A<p;A++){let C=A%3*2/3-1,_=A>2?0:-1,w=[C,_,0,C+2/3,_,0,C+2/3,_+1,0,C,_,0,C+2/3,_+1,0,C,_+1,0];b.set(w,v*g*A),M.set(u,f*g*A);let W=[A,A,A,A,A,A];S.set(W,m*g*A)}let D=new Vt;D.setAttribute("position",new ni(b,v)),D.setAttribute("uv",new ni(M,f)),D.setAttribute("faceIndex",new ni(S,m)),r.push(new rt(D,null)),a>Ni&&a--}return{lodMeshes:r,sizeLods:t,sigmas:i}}function lc(e,t,i){let r=new ai(e,t,i);return r.texture.mapping=fn,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function yr(e,t,i,r,a){e.viewport.set(t,i,r,a),e.scissor.set(t,i,r,a)}function Lg(e,t,i){return new oi({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Cg,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:_n(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:_i,depthTest:!1,depthWrite:!1})}function Ig(e,t,i){let r=new Float32Array(Ki),a=new I(0,1,0);return new oi({name:"SphericalGaussianBlur",defines:{n:Ki,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:_n(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:_i,depthTest:!1,depthWrite:!1})}function cc(){return new oi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_n(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:_i,depthTest:!1,depthWrite:!1})}function hc(){return new oi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_n(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_i,depthTest:!1,depthWrite:!1})}function _n(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}var Ph=class extends ai{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new rh(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ir(5,5,5),a=new oi({name:"CubemapFromEquirect",uniforms:Nr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:It,blending:_i});a.uniforms.tEquirect.value=t;let n=new rt(r,a),s=t.minFilter;return t.minFilter===Zi&&(t.minFilter=Ct),new Pp(1,10,this).update(e,n),t.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,i,r);e.setRenderTarget(a)}};function Dg(e){let t=new WeakMap,i=new WeakMap,r=null;function a(u,p=!1){return u==null?null:p?s(u):n(u)}function n(u){if(u&&u.isTexture){let p=u.mapping;if(p===jn||p===qn)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let v=new Ph(g.height);return v.fromEquirectangularTexture(e,u),t.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function s(u){if(u&&u.isTexture){let p=u.mapping,g=p===jn||p===qn,v=p===Qi||p===wr;if(g||v){let f=i.get(u),m=f!==void 0?f.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return r===null&&(r=new oc(e)),f=g?r.fromEquirectangular(u,f):r.fromCubemap(u,f),f.texture.pmremVersion=u.pmremVersion,i.set(u,f),f.texture;if(f!==void 0)return f.texture;{let b=u.image;return g&&b&&b.height>0||v&&b&&l(b)?(r===null&&(r=new oc(e)),f=g?r.fromEquirectangular(u):r.fromCubemap(u),f.texture.pmremVersion=u.pmremVersion,i.set(u,f),u.addEventListener("dispose",h),f.texture):null}}}return u}function o(u,p){return p===jn?u.mapping=Qi:p===qn&&(u.mapping=wr),u}function l(u){let p=0,g=6;for(let v=0;v<g;v++)u[v]!==void 0&&p++;return p===g}function c(u){let p=u.target;p.removeEventListener("dispose",c);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let g=i.get(p);g!==void 0&&(i.delete(p),g.dispose())}function d(){t=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:a,dispose:d}}function Ug(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let a=e.getExtension(r);return t[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&pn("WebGLRenderer: "+r+" extension not supported."),a}}}function Og(e,t,i,r){let a={},n=new WeakMap;function s(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",s),delete a[u.id];let p=n.get(u);p&&(t.remove(p),n.delete(u)),r.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,i.memory.geometries--}function o(d,u){return a[u.id]===!0||(u.addEventListener("dispose",s),a[u.id]=!0,i.memory.geometries++),u}function l(d){let u=d.attributes;for(let p in u)t.update(u[p],e.ARRAY_BUFFER)}function c(d){let u=[],p=d.index,g=d.attributes.position,v=0;if(g===void 0)return;if(p!==null){let b=p.array;v=p.version;for(let M=0,S=b.length;M<S;M+=3){let D=b[M+0],A=b[M+1],C=b[M+2];u.push(D,A,A,C,C,D)}}else{let b=g.array;v=g.version;for(let M=0,S=b.length/3-1;M<S;M+=3){let D=M+0,A=M+1,C=M+2;u.push(D,A,A,C,C,D)}}let f=new(g.count>=65535?th:eh)(u,1);f.version=v;let m=n.get(d);m&&t.remove(m),n.set(d,f)}function h(d){let u=n.get(d);if(u){let p=d.index;p!==null&&u.version<p.version&&c(d)}else c(d);return n.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function Fg(e,t,i){let r;function a(u){r=u}let n,s;function o(u){n=u.type,s=u.bytesPerElement}function l(u,p){e.drawElements(r,p,n,u*s),i.update(p,r,1)}function c(u,p,g){g!==0&&(e.drawElementsInstanced(r,p,n,u*s,g),i.update(p,r,g))}function h(u,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,p,0,n,u,0,g);let v=0;for(let f=0;f<g;f++)v+=p[f];i.update(v,r,1)}function d(u,p,g,v){if(g===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<u.length;m++)c(u[m]/s,p[m],v[m]);else{f.multiDrawElementsInstancedWEBGL(r,p,0,n,u,0,v,0,g);let m=0;for(let b=0;b<g;b++)m+=p[b]*v[b];i.update(m,r,1)}}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Bg(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(n,s,o){switch(i.calls++,s){case e.TRIANGLES:i.triangles+=o*(n/3);break;case e.LINES:i.lines+=o*(n/2);break;case e.LINE_STRIP:i.lines+=o*(n-1);break;case e.LINE_LOOP:i.lines+=o*n;break;case e.POINTS:i.points+=o*n;break;default:Ne("WebGLInfo: Unknown draw mode:",s);break}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:a,update:r}}function kg(e,t,i){let r=new WeakMap,a=new pt;function n(s,o,l){let c=s.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=r.get(o);if(u===void 0||u.count!==d){let p=function(){_.dispose(),r.delete(o),o.removeEventListener("dispose",p)};u!==void 0&&u.texture.dispose();let g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,f=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],b=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],S=0;g===!0&&(S=1),v===!0&&(S=2),f===!0&&(S=3);let D=o.attributes.position.count*S,A=1;D>t.maxTextureSize&&(A=Math.ceil(D/t.maxTextureSize),D=t.maxTextureSize);let C=new Float32Array(D*A*4*d),_=new Kc(C,D,A,d);_.type=ti,_.needsUpdate=!0;let w=S*4;for(let W=0;W<d;W++){let T=m[W],k=b[W],B=M[W],R=D*A*4*W;for(let U=0;U<T.count;U++){let O=U*w;g===!0&&(a.fromBufferAttribute(T,U),C[R+O+0]=a.x,C[R+O+1]=a.y,C[R+O+2]=a.z,C[R+O+3]=0),v===!0&&(a.fromBufferAttribute(k,U),C[R+O+4]=a.x,C[R+O+5]=a.y,C[R+O+6]=a.z,C[R+O+7]=0),f===!0&&(a.fromBufferAttribute(B,U),C[R+O+8]=a.x,C[R+O+9]=a.y,C[R+O+10]=a.z,C[R+O+11]=B.itemSize===4?a.w:1)}}u={count:d,texture:_,size:new xe(D,A)},r.set(o,u),o.addEventListener("dispose",p)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",s.morphTexture,i);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(e,"morphTargetBaseInfluence",g),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,i),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:n}}function zg(e,t,i,r,a){let n=new WeakMap;function s(c){let h=a.render.frame,d=c.geometry,u=t.get(c,d);if(n.get(u)!==h&&(t.update(u),n.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),n.get(c)!==h&&(i.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&i.update(c.instanceColor,e.ARRAY_BUFFER),n.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;n.get(p)!==h&&(p.update(),n.set(p,h))}return u}function o(){n=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),r.releaseStatesOfObject(h),i.remove(h.instanceMatrix),h.instanceColor!==null&&i.remove(h.instanceColor)}return{update:s,dispose:o}}var Vg={[Cc]:"LINEAR_TONE_MAPPING",[Pc]:"REINHARD_TONE_MAPPING",[Nc]:"CINEON_TONE_MAPPING",[Lc]:"ACES_FILMIC_TONE_MAPPING",[Dc]:"AGX_TONE_MAPPING",[Uc]:"NEUTRAL_TONE_MAPPING",[Ic]:"CUSTOM_TONE_MAPPING"};function Gg(e,t,i,r,a){let n=new ai(t,i,{type:e,depthBuffer:r,stencilBuffer:a}),s=new ai(t,i,{type:yi,depthBuffer:!1,stencilBuffer:!1}),o=new Vt;o.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new at([0,2,0,0,2,0],2));let l=new fp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new rt(o,l),h=new Go(-1,1,1,-1,0,1),d=null,u=null,p=!1,g,v=null,f=[],m=!1;this.setSize=function(b,M){n.setSize(b,M),s.setSize(b,M);for(let S=0;S<f.length;S++){let D=f[S];D.setSize&&D.setSize(b,M)}},this.setEffects=function(b){f=b,m=f.length>0&&f[0].isRenderPass===!0;let M=n.width,S=n.height;for(let D=0;D<f.length;D++){let A=f[D];A.setSize&&A.setSize(M,S)}},this.begin=function(b,M){if(p||b.toneMapping===ri&&f.length===0)return!1;if(v=M,M!==null){let S=M.width,D=M.height;(n.width!==S||n.height!==D)&&this.setSize(S,D)}return m===!1&&b.setRenderTarget(n),g=b.toneMapping,b.toneMapping=ri,!0},this.hasRenderPass=function(){return m},this.end=function(b,M){b.toneMapping=g,p=!0;let S=n,D=s;for(let A=0;A<f.length;A++){let C=f[A];if(C.enabled!==!1&&(C.render(b,D,S,M),C.needsSwap!==!1)){let _=S;S=D,D=_}}if(d!==b.outputColorSpace||u!==b.toneMapping){d=b.outputColorSpace,u=b.toneMapping,l.defines={},He.getTransfer(d)===je&&(l.defines.SRGB_TRANSFER="");let A=Vg[u];A&&(l.defines[A]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=S.texture,b.setRenderTarget(v),b.render(c,h),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){n.dispose(),s.dispose(),o.dispose(),l.dispose()}}var Nh=new zt,wo=new la(1,1),Lh=new Kc,Ih=new pd,Dh=new rh,uc=[],dc=[],pc=new Float32Array(16),fc=new Float32Array(9),mc=new Float32Array(4);function Or(e,t,i){let r=e[0];if(r<=0||r>0)return e;let a=t*i,n=uc[a];if(n===void 0&&(n=new Float32Array(a),uc[a]=n),t!==0){r.toArray(n,0);for(let s=1,o=0;s!==t;++s)o+=i,e[s].toArray(n,o)}return n}function xt(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function yt(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function xn(e,t){let i=dc[t];i===void 0&&(i=new Int32Array(t),dc[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function Hg(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function Wg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(xt(i,t))return;e.uniform2fv(this.addr,t),yt(i,t)}}function Xg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(xt(i,t))return;e.uniform3fv(this.addr,t),yt(i,t)}}function jg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(xt(i,t))return;e.uniform4fv(this.addr,t),yt(i,t)}}function qg(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(xt(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),yt(i,t)}else{if(xt(i,r))return;mc.set(r),e.uniformMatrix2fv(this.addr,!1,mc),yt(i,r)}}function Yg(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(xt(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),yt(i,t)}else{if(xt(i,r))return;fc.set(r),e.uniformMatrix3fv(this.addr,!1,fc),yt(i,r)}}function Jg(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(xt(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),yt(i,t)}else{if(xt(i,r))return;pc.set(r),e.uniformMatrix4fv(this.addr,!1,pc),yt(i,r)}}function Kg(e,t){let i=this.cache;i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function Zg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(xt(i,t))return;e.uniform2iv(this.addr,t),yt(i,t)}}function $g(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(xt(i,t))return;e.uniform3iv(this.addr,t),yt(i,t)}}function Qg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(xt(i,t))return;e.uniform4iv(this.addr,t),yt(i,t)}}function e0(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function t0(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(xt(i,t))return;e.uniform2uiv(this.addr,t),yt(i,t)}}function i0(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(xt(i,t))return;e.uniform3uiv(this.addr,t),yt(i,t)}}function r0(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(xt(i,t))return;e.uniform4uiv(this.addr,t),yt(i,t)}}function a0(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;this.type===e.SAMPLER_2D_SHADOW?(wo.compareFunction=i.isReversedDepthBuffer()?Uo:Do,n=wo):n=Nh,i.setTexture2D(t||n,a)}function n0(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(t||Ih,a)}function s0(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTextureCube(t||Dh,a)}function o0(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(t||Lh,a)}function l0(e){switch(e){case 5126:return Hg;case 35664:return Wg;case 35665:return Xg;case 35666:return jg;case 35674:return qg;case 35675:return Yg;case 35676:return Jg;case 5124:case 35670:return Kg;case 35667:case 35671:return Zg;case 35668:case 35672:return $g;case 35669:case 35673:return Qg;case 5125:return e0;case 36294:return t0;case 36295:return i0;case 36296:return r0;case 35678:case 36198:case 36298:case 36306:case 35682:return a0;case 35679:case 36299:case 36307:return n0;case 35680:case 36300:case 36308:case 36293:return s0;case 36289:case 36303:case 36311:case 36292:return o0}}function c0(e,t){e.uniform1fv(this.addr,t)}function h0(e,t){let i=Or(t,this.size,2);e.uniform2fv(this.addr,i)}function u0(e,t){let i=Or(t,this.size,3);e.uniform3fv(this.addr,i)}function d0(e,t){let i=Or(t,this.size,4);e.uniform4fv(this.addr,i)}function p0(e,t){let i=Or(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function f0(e,t){let i=Or(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function m0(e,t){let i=Or(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function g0(e,t){e.uniform1iv(this.addr,t)}function v0(e,t){e.uniform2iv(this.addr,t)}function _0(e,t){e.uniform3iv(this.addr,t)}function x0(e,t){e.uniform4iv(this.addr,t)}function y0(e,t){e.uniform1uiv(this.addr,t)}function S0(e,t){e.uniform2uiv(this.addr,t)}function M0(e,t){e.uniform3uiv(this.addr,t)}function b0(e,t){e.uniform4uiv(this.addr,t)}function E0(e,t,i){let r=this.cache,a=t.length,n=xn(i,a);xt(r,n)||(e.uniform1iv(this.addr,n),yt(r,n));let s;this.type===e.SAMPLER_2D_SHADOW?s=wo:s=Nh;for(let o=0;o!==a;++o)i.setTexture2D(t[o]||s,n[o])}function T0(e,t,i){let r=this.cache,a=t.length,n=xn(i,a);xt(r,n)||(e.uniform1iv(this.addr,n),yt(r,n));for(let s=0;s!==a;++s)i.setTexture3D(t[s]||Ih,n[s])}function w0(e,t,i){let r=this.cache,a=t.length,n=xn(i,a);xt(r,n)||(e.uniform1iv(this.addr,n),yt(r,n));for(let s=0;s!==a;++s)i.setTextureCube(t[s]||Dh,n[s])}function A0(e,t,i){let r=this.cache,a=t.length,n=xn(i,a);xt(r,n)||(e.uniform1iv(this.addr,n),yt(r,n));for(let s=0;s!==a;++s)i.setTexture2DArray(t[s]||Lh,n[s])}function R0(e){switch(e){case 5126:return c0;case 35664:return h0;case 35665:return u0;case 35666:return d0;case 35674:return p0;case 35675:return f0;case 35676:return m0;case 5124:case 35670:return g0;case 35667:case 35671:return v0;case 35668:case 35672:return _0;case 35669:case 35673:return x0;case 5125:return y0;case 36294:return S0;case 36295:return M0;case 36296:return b0;case 35678:case 36198:case 36298:case 36306:case 35682:return E0;case 35679:case 36299:case 36307:return T0;case 35680:case 36300:case 36308:case 36293:return w0;case 36289:case 36303:case 36311:case 36292:return A0}}var C0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=l0(t.type)}},P0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=R0(t.type)}},N0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,n=r.length;a!==n;++a){let s=r[a];s.setValue(e,t[s.id],i)}}},Cs=/(\w+)(\])?(\[|\.)?/g;function gc(e,t){e.seq.push(t),e.map[t.id]=t}function L0(e,t,i){let r=e.name,a=r.length;for(Cs.lastIndex=0;;){let n=Cs.exec(r),s=Cs.lastIndex,o=n[1],l=n[2]==="]",c=n[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===a){gc(i,c===void 0?new C0(o,e,t):new P0(o,e,t));break}else{let h=i.map[o];h===void 0&&(h=new N0(o),gc(i,h)),i=h}}}var cn=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=e.getActiveUniform(t,n),o=e.getUniformLocation(t,s.name);L0(s,o,this)}let r=[],a=[];for(let n of this.seq)n.type===e.SAMPLER_2D_SHADOW||n.type===e.SAMPLER_CUBE_SHADOW||n.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(n):a.push(n);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,n=t.length;a!==n;++a){let s=t[a],o=i[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let n=e[r];n.id in t&&i.push(n)}return i}};function vc(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}var I0=37297,D0=0;function U0(e,t){let i=e.split(`
`),r=[],a=Math.max(t-6,0),n=Math.min(t+6,i.length);for(let s=a;s<n;s++){let o=s+1;r.push(`${o===t?">":" "} ${o}: ${i[s]}`)}return r.join(`
`)}var _c=new Fe;function O0(e){He._getMatrix(_c,He.workingColorSpace,e);let t=`mat3( ${_c.elements.map(i=>i.toFixed(4))} )`;switch(He.getTransfer(e)){case un:return[t,"LinearTransferOETF"];case je:return[t,"sRGBTransferOETF"];default:return Le("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function xc(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(r&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let s=parseInt(n[1]);return i.toUpperCase()+`

`+a+`

`+U0(e.getShaderSource(t),s)}else return a}function F0(e,t){let i=O0(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}var B0={[Cc]:"Linear",[Pc]:"Reinhard",[Nc]:"Cineon",[Lc]:"ACESFilmic",[Dc]:"AgX",[Uc]:"Neutral",[Ic]:"Custom"};function k0(e,t){let i=B0[t];return i===void 0?(Le("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var en=new I;function z0(){He.getLuminanceCoefficients(en);let e=en.x.toFixed(4),t=en.y.toFixed(4),i=en.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function V0(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ia).join(`
`)}function G0(e){let t=[];for(let i in e){let r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function H0(e,t){let i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let n=e.getActiveAttrib(t,a),s=n.name,o=1;n.type===e.FLOAT_MAT2&&(o=2),n.type===e.FLOAT_MAT3&&(o=3),n.type===e.FLOAT_MAT4&&(o=4),i[s]={type:n.type,location:e.getAttribLocation(t,s),locationSize:o}}return i}function ia(e){return e!==""}function yc(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Sc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var W0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ao(e){return e.replace(W0,j0)}var X0=new Map;function j0(e,t){let i=De[t];if(i===void 0){let r=X0.get(t);if(r!==void 0)i=De[r],Le('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,r);else throw new Error("Can not resolve #include <"+t+">")}return Ao(i)}var q0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mc(e){return e.replace(q0,Y0)}function Y0(e,t,i,r){let a="";for(let n=parseInt(t);n<parseInt(i);n++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function bc(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var J0={[tn]:"SHADOWMAP_TYPE_PCF",[ea]:"SHADOWMAP_TYPE_VSM"};function K0(e){return J0[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Z0={[Qi]:"ENVMAP_TYPE_CUBE",[wr]:"ENVMAP_TYPE_CUBE",[fn]:"ENVMAP_TYPE_CUBE_UV"};function $0(e){return e.envMap===!1?"ENVMAP_TYPE_CUBE":Z0[e.envMapMode]||"ENVMAP_TYPE_CUBE"}var Q0={[wr]:"ENVMAP_MODE_REFRACTION"};function ev(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":Q0[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var tv={[Rc]:"ENVMAP_BLENDING_MULTIPLY",[Xu]:"ENVMAP_BLENDING_MIX",[ju]:"ENVMAP_BLENDING_ADD"};function iv(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":tv[e.combine]||"ENVMAP_BLENDING_NONE"}function rv(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let i=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function av(e,t,i,r){let a=e.getContext(),n=i.defines,s=i.vertexShader,o=i.fragmentShader,l=K0(i),c=$0(i),h=ev(i),d=iv(i),u=rv(i),p=V0(i),g=G0(n),v=a.createProgram(),f,m,b=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(f=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g].filter(ia).join(`
`),f.length>0&&(f+=`
`),m=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g].filter(ia).join(`
`),m.length>0&&(m+=`
`)):(f=[bc(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ia).join(`
`),m=[bc(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.envMap?"#define "+h:"",i.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==ri?"#define TONE_MAPPING":"",i.toneMapping!==ri?De.tonemapping_pars_fragment:"",i.toneMapping!==ri?k0("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",De.colorspace_pars_fragment,F0("linearToOutputTexel",i.outputColorSpace),z0(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(ia).join(`
`)),s=Ao(s),s=yc(s,i),s=Sc(s,i),o=Ao(o),o=yc(o,i),o=Sc(o,i),s=Mc(s),o=Mc(o),i.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,m=["#define varying in",i.glslVersion===Nl?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Nl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=b+f+s,S=b+m+o,D=vc(a,a.VERTEX_SHADER,M),A=vc(a,a.FRAGMENT_SHADER,S);a.attachShader(v,D),a.attachShader(v,A),i.index0AttributeName!==void 0?a.bindAttribLocation(v,0,i.index0AttributeName):i.morphTargets===!0&&a.bindAttribLocation(v,0,"position"),a.linkProgram(v);function C(T){if(e.debug.checkShaderErrors){let k=a.getProgramInfoLog(v)||"",B=a.getShaderInfoLog(D)||"",R=a.getShaderInfoLog(A)||"",U=k.trim(),O=B.trim(),L=R.trim(),Y=!0,Q=!0;if(a.getProgramParameter(v,a.LINK_STATUS)===!1)if(Y=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,v,D,A);else{let J=xc(a,D,"vertex"),ne=xc(a,A,"fragment");Ne("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(v,a.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+U+`
`+J+`
`+ne)}else U!==""?Le("WebGLProgram: Program Info Log:",U):(O===""||L==="")&&(Q=!1);Q&&(T.diagnostics={runnable:Y,programLog:U,vertexShader:{log:O,prefix:f},fragmentShader:{log:L,prefix:m}})}a.deleteShader(D),a.deleteShader(A),_=new cn(a,v),w=H0(a,v)}let _;this.getUniforms=function(){return _===void 0&&C(this),_};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let W=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return W===!1&&(W=a.getProgramParameter(v,I0)),W},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(v),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=D0++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=D,this.fragmentShader=A,this}var nv=0,sv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),n=this._getShaderCacheForMaterial(e);return n.has(r)===!1&&(n.add(r),r.usedTimes++),n.has(a)===!1&&(n.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ov(e),t.set(e,i)),i}},ov=class{constructor(e){this.id=nv++,this.code=e,this.usedTimes=0}};function lv(e,t,i,r,a,n){let s=new $c,o=new sv,l=new Set,c=[],h=new Map,d=r.logarithmicDepthBuffer,u=r.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return l.add(_),_===0?"uv":`uv${_}`}function v(_,w,W,T,k){let B=T.fog,R=k.geometry,U=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?T.environment:null,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,L=t.get(_.envMap||U,O),Y=L&&L.mapping===fn?L.image.height:null,Q=p[_.type];_.precision!==null&&(u=r.getMaxPrecision(_.precision),u!==_.precision&&Le("WebGLProgram.getParameters:",_.precision,"not supported, using",u,"instead."));let J=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,ne=J!==void 0?J.length:0,oe=0;R.morphAttributes.position!==void 0&&(oe=1),R.morphAttributes.normal!==void 0&&(oe=2),R.morphAttributes.color!==void 0&&(oe=3);let Xe,We,q,ae;if(Q){let qe=ei[Q];Xe=qe.vertexShader,We=qe.fragmentShader}else Xe=_.vertexShader,We=_.fragmentShader,o.update(_),q=o.getVertexShaderID(_),ae=o.getFragmentShaderID(_);let fe=e.getRenderTarget(),ue=e.state.buffers.depth.getReversed(),Re=k.isInstancedMesh===!0,Ce=k.isBatchedMesh===!0,Ie=!!_.map,Ze=!!_.matcap,Be=!!L,gt=!!_.aoMap,vt=!!_.lightMap,wt=!!_.bumpMap,P=!!_.normalMap,bt=!!_.displacementMap,Ue=!!_.emissiveMap,it=!!_.metalnessMap,ye=!!_.roughnessMap,$e=_.anisotropy>0,E=_.clearcoat>0,x=_.dispersion>0,V=_.iridescence>0,j=_.sheen>0,K=_.transmission>0,X=$e&&!!_.anisotropyMap,ge=E&&!!_.clearcoatMap,le=E&&!!_.clearcoatNormalMap,be=E&&!!_.clearcoatRoughnessMap,Se=V&&!!_.iridescenceMap,ee=V&&!!_.iridescenceThicknessMap,te=j&&!!_.sheenColorMap,Me=j&&!!_.sheenRoughnessMap,we=!!_.specularMap,de=!!_.specularColorMap,ke=!!_.specularIntensityMap,N=K&&!!_.transmissionMap,se=K&&!!_.thicknessMap,re=!!_.gradientMap,_e=!!_.alphaMap,Z=_.alphaTest>0,$=!!_.alphaHash,ve=!!_.extensions,Ae=ri;_.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(Ae=e.toneMapping);let _t={shaderID:Q,shaderType:_.type,shaderName:_.name,vertexShader:Xe,fragmentShader:We,defines:_.defines,customVertexShaderID:q,customFragmentShaderID:ae,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:u,batching:Ce,batchingColor:Ce&&k._colorsTexture!==null,instancing:Re,instancingColor:Re&&k.instanceColor!==null,instancingMorph:Re&&k.morphTexture!==null,outputColorSpace:fe===null?e.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:Rr,alphaToCoverage:!!_.alphaToCoverage,map:Ie,matcap:Ze,envMap:Be,envMapMode:Be&&L.mapping,envMapCubeUVHeight:Y,aoMap:gt,lightMap:vt,bumpMap:wt,normalMap:P,displacementMap:bt,emissiveMap:Ue,normalMapObjectSpace:P&&_.normalMapType===Ju,normalMapTangentSpace:P&&_.normalMapType===Wc,metalnessMap:it,roughnessMap:ye,anisotropy:$e,anisotropyMap:X,clearcoat:E,clearcoatMap:ge,clearcoatNormalMap:le,clearcoatRoughnessMap:be,dispersion:x,iridescence:V,iridescenceMap:Se,iridescenceThicknessMap:ee,sheen:j,sheenColorMap:te,sheenRoughnessMap:Me,specularMap:we,specularColorMap:de,specularIntensityMap:ke,transmission:K,transmissionMap:N,thicknessMap:se,gradientMap:re,opaque:_.transparent===!1&&_.blending===br&&_.alphaToCoverage===!1,alphaMap:_e,alphaTest:Z,alphaHash:$,combine:_.combine,mapUv:Ie&&g(_.map.channel),aoMapUv:gt&&g(_.aoMap.channel),lightMapUv:vt&&g(_.lightMap.channel),bumpMapUv:wt&&g(_.bumpMap.channel),normalMapUv:P&&g(_.normalMap.channel),displacementMapUv:bt&&g(_.displacementMap.channel),emissiveMapUv:Ue&&g(_.emissiveMap.channel),metalnessMapUv:it&&g(_.metalnessMap.channel),roughnessMapUv:ye&&g(_.roughnessMap.channel),anisotropyMapUv:X&&g(_.anisotropyMap.channel),clearcoatMapUv:ge&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:le&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:te&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:Me&&g(_.sheenRoughnessMap.channel),specularMapUv:we&&g(_.specularMap.channel),specularColorMapUv:de&&g(_.specularColorMap.channel),specularIntensityMapUv:ke&&g(_.specularIntensityMap.channel),transmissionMapUv:N&&g(_.transmissionMap.channel),thicknessMapUv:se&&g(_.thicknessMap.channel),alphaMapUv:_e&&g(_.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(P||$e),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!R.attributes.uv&&(Ie||_e),fog:!!B,useFog:_.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||R.attributes.normal===void 0&&P===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ue,skinning:k.isSkinnedMesh===!0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:oe,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:n.numPlanes,numClipIntersection:n.numIntersection,dithering:_.dithering,shadowMapEnabled:e.shadowMap.enabled&&W.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ae,decodeVideoTexture:Ie&&_.map.isVideoTexture===!0&&He.getTransfer(_.map.colorSpace)===je,decodeVideoTextureEmissive:Ue&&_.emissiveMap.isVideoTexture===!0&&He.getTransfer(_.emissiveMap.colorSpace)===je,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===jt,flipSided:_.side===It,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ve&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ve&&_.extensions.multiDraw===!0||Ce)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return _t.vertexUv1s=l.has(1),_t.vertexUv2s=l.has(2),_t.vertexUv3s=l.has(3),l.clear(),_t}function f(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let W in _.defines)w.push(W),w.push(_.defines[W]);return _.isRawShaderMaterial===!1&&(m(w,_),b(w,_),w.push(e.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function m(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapCubeUVHeight),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.morphAttributeCount),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function b(_,w){s.disableAll(),w.instancing&&s.enable(0),w.instancingColor&&s.enable(1),w.instancingMorph&&s.enable(2),w.matcap&&s.enable(3),w.envMap&&s.enable(4),w.normalMapObjectSpace&&s.enable(5),w.normalMapTangentSpace&&s.enable(6),w.clearcoat&&s.enable(7),w.iridescence&&s.enable(8),w.alphaTest&&s.enable(9),w.vertexColors&&s.enable(10),w.vertexAlphas&&s.enable(11),w.vertexUv1s&&s.enable(12),w.vertexUv2s&&s.enable(13),w.vertexUv3s&&s.enable(14),w.vertexTangents&&s.enable(15),w.anisotropy&&s.enable(16),w.alphaHash&&s.enable(17),w.batching&&s.enable(18),w.dispersion&&s.enable(19),w.batchingColor&&s.enable(20),w.gradientMap&&s.enable(21),_.push(s.mask),s.disableAll(),w.fog&&s.enable(0),w.useFog&&s.enable(1),w.flatShading&&s.enable(2),w.logarithmicDepthBuffer&&s.enable(3),w.reversedDepthBuffer&&s.enable(4),w.skinning&&s.enable(5),w.morphTargets&&s.enable(6),w.morphNormals&&s.enable(7),w.morphColors&&s.enable(8),w.premultipliedAlpha&&s.enable(9),w.shadowMapEnabled&&s.enable(10),w.doubleSided&&s.enable(11),w.flipSided&&s.enable(12),w.useDepthPacking&&s.enable(13),w.dithering&&s.enable(14),w.transmission&&s.enable(15),w.sheen&&s.enable(16),w.opaque&&s.enable(17),w.pointsUvs&&s.enable(18),w.decodeVideoTexture&&s.enable(19),w.decodeVideoTextureEmissive&&s.enable(20),w.alphaToCoverage&&s.enable(21),_.push(s.mask)}function M(_){let w=p[_.type],W;if(w){let T=ei[w];W=up.clone(T.uniforms)}else W=_.uniforms;return W}function S(_,w){let W=h.get(w);return W!==void 0?++W.usedTimes:(W=new av(e,w,_,a),c.push(W),h.set(w,W)),W}function D(_){if(--_.usedTimes===0){let w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function A(_){o.remove(_)}function C(){o.dispose()}return{getParameters:v,getProgramCacheKey:f,getUniforms:M,acquireProgram:S,releaseProgram:D,releaseShaderCache:A,programs:c,dispose:C}}function cv(){let e=new WeakMap;function t(s){return e.has(s)}function i(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function r(s){e.delete(s)}function a(s,o,l){e.get(s)[o]=l}function n(){e=new WeakMap}return{has:t,get:i,remove:r,update:a,dispose:n}}function hv(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function Ec(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Tc(){let e=[],t=0,i=[],r=[],a=[];function n(){t=0,i.length=0,r.length=0,a.length=0}function s(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,g,v,f,m){let b=e[t];return b===void 0?(b={id:u.id,object:u,geometry:p,material:g,materialVariant:s(u),groupOrder:v,renderOrder:u.renderOrder,z:f,group:m},e[t]=b):(b.id=u.id,b.object=u,b.geometry=p,b.material=g,b.materialVariant=s(u),b.groupOrder=v,b.renderOrder=u.renderOrder,b.z=f,b.group=m),t++,b}function l(u,p,g,v,f,m){let b=o(u,p,g,v,f,m);g.transmission>0?r.push(b):g.transparent===!0?a.push(b):i.push(b)}function c(u,p,g,v,f,m){let b=o(u,p,g,v,f,m);g.transmission>0?r.unshift(b):g.transparent===!0?a.unshift(b):i.unshift(b)}function h(u,p){i.length>1&&i.sort(u||hv),r.length>1&&r.sort(p||Ec),a.length>1&&a.sort(p||Ec)}function d(){for(let u=t,p=e.length;u<p;u++){let g=e[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:i,transmissive:r,transparent:a,init:n,push:l,unshift:c,finish:d,sort:h}}function uv(){let e=new WeakMap;function t(r,a){let n=e.get(r),s;return n===void 0?(s=new Tc,e.set(r,[s])):a>=n.length?(s=new Tc,n.push(s)):s=n[a],s}function i(){e=new WeakMap}return{get:t,dispose:i}}function dv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new I,color:new Ge};break;case"SpotLight":i={position:new I,direction:new I,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new I,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":i={direction:new I,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":i={color:new Ge,position:new I,halfWidth:new I,halfHeight:new I};break}return e[t.id]=i,i}}}function pv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}var fv=0;function mv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function gv(e){let t=new dv,i=pv(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)r.probe.push(new I);let a=new I,n=new ft,s=new ft;function o(c){let h=0,d=0,u=0;for(let w=0;w<9;w++)r.probe[w].set(0,0,0);let p=0,g=0,v=0,f=0,m=0,b=0,M=0,S=0,D=0,A=0,C=0;c.sort(mv);for(let w=0,W=c.length;w<W;w++){let T=c[w],k=T.color,B=T.intensity,R=T.distance,U=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===Ar?U=T.shadow.map.texture:U=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)h+=k.r*B,d+=k.g*B,u+=k.b*B;else if(T.isLightProbe){for(let O=0;O<9;O++)r.probe[O].addScaledVector(T.sh.coefficients[O],B);C++}else if(T.isDirectionalLight){let O=t.get(T);if(O.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let L=T.shadow,Y=i.get(T);Y.shadowIntensity=L.intensity,Y.shadowBias=L.bias,Y.shadowNormalBias=L.normalBias,Y.shadowRadius=L.radius,Y.shadowMapSize=L.mapSize,r.directionalShadow[p]=Y,r.directionalShadowMap[p]=U,r.directionalShadowMatrix[p]=T.shadow.matrix,b++}r.directional[p]=O,p++}else if(T.isSpotLight){let O=t.get(T);O.position.setFromMatrixPosition(T.matrixWorld),O.color.copy(k).multiplyScalar(B),O.distance=R,O.coneCos=Math.cos(T.angle),O.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),O.decay=T.decay,r.spot[v]=O;let L=T.shadow;if(T.map&&(r.spotLightMap[D]=T.map,D++,L.updateMatrices(T),T.castShadow&&A++),r.spotLightMatrix[v]=L.matrix,T.castShadow){let Y=i.get(T);Y.shadowIntensity=L.intensity,Y.shadowBias=L.bias,Y.shadowNormalBias=L.normalBias,Y.shadowRadius=L.radius,Y.shadowMapSize=L.mapSize,r.spotShadow[v]=Y,r.spotShadowMap[v]=U,S++}v++}else if(T.isRectAreaLight){let O=t.get(T);O.color.copy(k).multiplyScalar(B),O.halfWidth.set(T.width*.5,0,0),O.halfHeight.set(0,T.height*.5,0),r.rectArea[f]=O,f++}else if(T.isPointLight){let O=t.get(T);if(O.color.copy(T.color).multiplyScalar(T.intensity),O.distance=T.distance,O.decay=T.decay,T.castShadow){let L=T.shadow,Y=i.get(T);Y.shadowIntensity=L.intensity,Y.shadowBias=L.bias,Y.shadowNormalBias=L.normalBias,Y.shadowRadius=L.radius,Y.shadowMapSize=L.mapSize,Y.shadowCameraNear=L.camera.near,Y.shadowCameraFar=L.camera.far,r.pointShadow[g]=Y,r.pointShadowMap[g]=U,r.pointShadowMatrix[g]=T.shadow.matrix,M++}r.point[g]=O,g++}else if(T.isHemisphereLight){let O=t.get(T);O.skyColor.copy(T.color).multiplyScalar(B),O.groundColor.copy(T.groundColor).multiplyScalar(B),r.hemi[m]=O,m++}}f>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ce.LTC_FLOAT_1,r.rectAreaLTC2=ce.LTC_FLOAT_2):(r.rectAreaLTC1=ce.LTC_HALF_1,r.rectAreaLTC2=ce.LTC_HALF_2)),r.ambient[0]=h,r.ambient[1]=d,r.ambient[2]=u;let _=r.hash;(_.directionalLength!==p||_.pointLength!==g||_.spotLength!==v||_.rectAreaLength!==f||_.hemiLength!==m||_.numDirectionalShadows!==b||_.numPointShadows!==M||_.numSpotShadows!==S||_.numSpotMaps!==D||_.numLightProbes!==C)&&(r.directional.length=p,r.spot.length=v,r.rectArea.length=f,r.point.length=g,r.hemi.length=m,r.directionalShadow.length=b,r.directionalShadowMap.length=b,r.pointShadow.length=M,r.pointShadowMap.length=M,r.spotShadow.length=S,r.spotShadowMap.length=S,r.directionalShadowMatrix.length=b,r.pointShadowMatrix.length=M,r.spotLightMatrix.length=S+D-A,r.spotLightMap.length=D,r.numSpotLightShadowsWithMaps=A,r.numLightProbes=C,_.directionalLength=p,_.pointLength=g,_.spotLength=v,_.rectAreaLength=f,_.hemiLength=m,_.numDirectionalShadows=b,_.numPointShadows=M,_.numSpotShadows=S,_.numSpotMaps=D,_.numLightProbes=C,r.version=fv++)}function l(c,h){let d=0,u=0,p=0,g=0,v=0,f=h.matrixWorldInverse;for(let m=0,b=c.length;m<b;m++){let M=c[m];if(M.isDirectionalLight){let S=r.directional[d];S.direction.setFromMatrixPosition(M.matrixWorld),a.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(a),S.direction.transformDirection(f),d++}else if(M.isSpotLight){let S=r.spot[p];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(f),S.direction.setFromMatrixPosition(M.matrixWorld),a.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(a),S.direction.transformDirection(f),p++}else if(M.isRectAreaLight){let S=r.rectArea[g];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(f),s.identity(),n.copy(M.matrixWorld),n.premultiply(f),s.extractRotation(n),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(s),S.halfHeight.applyMatrix4(s),g++}else if(M.isPointLight){let S=r.point[u];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(f),u++}else if(M.isHemisphereLight){let S=r.hemi[v];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(f),v++}}}return{setup:o,setupView:l,state:r}}function wc(e){let t=new gv(e),i=[],r=[];function a(h){c.camera=h,i.length=0,r.length=0}function n(h){i.push(h)}function s(h){r.push(h)}function o(){t.setup(i)}function l(h){t.setupView(i,h)}let c={lightsArray:i,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:a,state:c,setupLights:o,setupLightsView:l,pushLight:n,pushShadow:s}}function vv(e){let t=new WeakMap;function i(a,n=0){let s=t.get(a),o;return s===void 0?(o=new wc(e),t.set(a,[o])):n>=s.length?(o=new wc(e),s.push(o)):o=s[n],o}function r(){t=new WeakMap}return{get:i,dispose:r}}var _v=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xv=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,yv=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],Sv=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Ac=new ft,Qr=new I,Ps=new I;function Mv(e,t,i){let r=new Bo,a=new xe,n=new xe,s=new pt,o=new mp,l=new gp,c={},h=i.maxTextureSize,d={[Li]:It,[It]:Li,[jt]:jt},u=new oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:_v,fragmentShader:xv}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new Vt;g.setAttribute("position",new ni(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new rt(g,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tn;let m=this.type;this.render=function(A,C,_){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||A.length===0)return;this.type===wu&&(Le("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=tn);let w=e.getRenderTarget(),W=e.getActiveCubeFace(),T=e.getActiveMipmapLevel(),k=e.state;k.setBlending(_i),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let B=m!==this.type;B&&C.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(U=>U.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,U=A.length;R<U;R++){let O=A[R],L=O.shadow;if(L===void 0){Le("WebGLShadowMap:",O,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;a.copy(L.mapSize);let Y=L.getFrameExtents();a.multiply(Y),n.copy(L.mapSize),(a.x>h||a.y>h)&&(a.x>h&&(n.x=Math.floor(h/Y.x),a.x=n.x*Y.x,L.mapSize.x=n.x),a.y>h&&(n.y=Math.floor(h/Y.y),a.y=n.y*Y.y,L.mapSize.y=n.y));let Q=e.state.buffers.depth.getReversed();if(L.camera._reversedDepth=Q,L.map===null||B===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===ea){if(O.isPointLight){Le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new ai(a.x,a.y,{format:Ar,type:yi,minFilter:Ct,magFilter:Ct,generateMipmaps:!1}),L.map.texture.name=O.name+".shadowMap",L.map.depthTexture=new la(a.x,a.y,ti),L.map.depthTexture.name=O.name+".shadowMapDepth",L.map.depthTexture.format=Si,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Tt,L.map.depthTexture.magFilter=Tt}else O.isPointLight?(L.map=new Ph(a.x),L.map.depthTexture=new Nd(a.x,si)):(L.map=new ai(a.x,a.y),L.map.depthTexture=new la(a.x,a.y,si)),L.map.depthTexture.name=O.name+".shadowMap",L.map.depthTexture.format=Si,this.type===tn?(L.map.depthTexture.compareFunction=Q?Uo:Do,L.map.depthTexture.minFilter=Ct,L.map.depthTexture.magFilter=Ct):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Tt,L.map.depthTexture.magFilter=Tt);L.camera.updateProjectionMatrix()}let J=L.map.isWebGLCubeRenderTarget?6:1;for(let ne=0;ne<J;ne++){if(L.map.isWebGLCubeRenderTarget)e.setRenderTarget(L.map,ne),e.clear();else{ne===0&&(e.setRenderTarget(L.map),e.clear());let oe=L.getViewport(ne);s.set(n.x*oe.x,n.y*oe.y,n.x*oe.z,n.y*oe.w),k.viewport(s)}if(O.isPointLight){let oe=L.camera,Xe=L.matrix,We=O.distance||oe.far;We!==oe.far&&(oe.far=We,oe.updateProjectionMatrix()),Qr.setFromMatrixPosition(O.matrixWorld),oe.position.copy(Qr),Ps.copy(oe.position),Ps.add(yv[ne]),oe.up.copy(Sv[ne]),oe.lookAt(Ps),oe.updateMatrixWorld(),Xe.makeTranslation(-Qr.x,-Qr.y,-Qr.z),Ac.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),L._frustum.setFromProjectionMatrix(Ac,oe.coordinateSystem,oe.reversedDepth)}else L.updateMatrices(O);r=L.getFrustum(),S(C,_,L.camera,O,this.type)}L.isPointLightShadow!==!0&&this.type===ea&&b(L,_),L.needsUpdate=!1}m=this.type,f.needsUpdate=!1,e.setRenderTarget(w,W,T)};function b(A,C){let _=t.update(v);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new ai(a.x,a.y,{format:Ar,type:yi})),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(C,null,_,u,v,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(C,null,_,p,v,null)}function M(A,C,_,w){let W=null,T=_.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(T!==void 0)W=T;else if(W=_.isPointLight===!0?l:o,e.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let k=W.uuid,B=C.uuid,R=c[k];R===void 0&&(R={},c[k]=R);let U=R[B];U===void 0&&(U=W.clone(),R[B]=U,C.addEventListener("dispose",D)),W=U}if(W.visible=C.visible,W.wireframe=C.wireframe,w===ea?W.side=C.shadowSide!==null?C.shadowSide:C.side:W.side=C.shadowSide!==null?C.shadowSide:d[C.side],W.alphaMap=C.alphaMap,W.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,W.map=C.map,W.clipShadows=C.clipShadows,W.clippingPlanes=C.clippingPlanes,W.clipIntersection=C.clipIntersection,W.displacementMap=C.displacementMap,W.displacementScale=C.displacementScale,W.displacementBias=C.displacementBias,W.wireframeLinewidth=C.wireframeLinewidth,W.linewidth=C.linewidth,_.isPointLight===!0&&W.isMeshDistanceMaterial===!0){let k=e.properties.get(W);k.light=_}return W}function S(A,C,_,w,W){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&W===ea)&&(!A.frustumCulled||r.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,A.matrixWorld);let k=t.update(A),B=A.material;if(Array.isArray(B)){let R=k.groups;for(let U=0,O=R.length;U<O;U++){let L=R[U],Y=B[L.materialIndex];if(Y&&Y.visible){let Q=M(A,Y,w,W);A.onBeforeShadow(e,A,C,_,k,Q,L),e.renderBufferDirect(_,null,k,Q,A,L),A.onAfterShadow(e,A,C,_,k,Q,L)}}}else if(B.visible){let R=M(A,B,w,W);A.onBeforeShadow(e,A,C,_,k,R,null),e.renderBufferDirect(_,null,k,R,A,null),A.onAfterShadow(e,A,C,_,k,R,null)}}let T=A.children;for(let k=0,B=T.length;k<B;k++)S(T[k],C,_,w,W)}function D(A){A.target.removeEventListener("dispose",D);for(let C in c){let _=c[C],w=A.target.uuid;w in _&&(_[w].dispose(),delete _[w])}}}function bv(e,t){function i(){let N=!1,se=new pt,re=null,_e=new pt(0,0,0,0);return{setMask:function(Z){re!==Z&&!N&&(e.colorMask(Z,Z,Z,Z),re=Z)},setLocked:function(Z){N=Z},setClear:function(Z,$,ve,Ae,_t){_t===!0&&(Z*=Ae,$*=Ae,ve*=Ae),se.set(Z,$,ve,Ae),_e.equals(se)===!1&&(e.clearColor(Z,$,ve,Ae),_e.copy(se))},reset:function(){N=!1,re=null,_e.set(-1,0,0,0)}}}function r(){let N=!1,se=!1,re=null,_e=null,Z=null;return{setReversed:function($){if(se!==$){let ve=t.get("EXT_clip_control");$?ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.ZERO_TO_ONE_EXT):ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.NEGATIVE_ONE_TO_ONE_EXT),se=$;let Ae=Z;Z=null,this.setClear(Ae)}},getReversed:function(){return se},setTest:function($){$?fe(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function($){re!==$&&!N&&(e.depthMask($),re=$)},setFunc:function($){if(se&&($=sd[$]),_e!==$){switch($){case Is:e.depthFunc(e.NEVER);break;case Ds:e.depthFunc(e.ALWAYS);break;case Us:e.depthFunc(e.LESS);break;case Tr:e.depthFunc(e.LEQUAL);break;case Os:e.depthFunc(e.EQUAL);break;case Fs:e.depthFunc(e.GEQUAL);break;case Bs:e.depthFunc(e.GREATER);break;case ks:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}_e=$}},setLocked:function($){N=$},setClear:function($){Z!==$&&(Z=$,se&&($=1-$),e.clearDepth($))},reset:function(){N=!1,re=null,_e=null,Z=null,se=!1}}}function a(){let N=!1,se=null,re=null,_e=null,Z=null,$=null,ve=null,Ae=null,_t=null;return{setTest:function(qe){N||(qe?fe(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(qe){se!==qe&&!N&&(e.stencilMask(qe),se=qe)},setFunc:function(qe,ui,Kt){(re!==qe||_e!==ui||Z!==Kt)&&(e.stencilFunc(qe,ui,Kt),re=qe,_e=ui,Z=Kt)},setOp:function(qe,ui,Kt){($!==qe||ve!==ui||Ae!==Kt)&&(e.stencilOp(qe,ui,Kt),$=qe,ve=ui,Ae=Kt)},setLocked:function(qe){N=qe},setClear:function(qe){_t!==qe&&(e.clearStencil(qe),_t=qe)},reset:function(){N=!1,se=null,re=null,_e=null,Z=null,$=null,ve=null,Ae=null,_t=null}}}let n=new i,s=new r,o=new a,l=new WeakMap,c=new WeakMap,h={},d={},u=new WeakMap,p=[],g=null,v=!1,f=null,m=null,b=null,M=null,S=null,D=null,A=null,C=new Ge(0,0,0),_=0,w=!1,W=null,T=null,k=null,B=null,R=null,U=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,L=0,Y=e.getParameter(e.VERSION);Y.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(Y)[1]),O=L>=1):Y.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),O=L>=2);let Q=null,J={},ne=e.getParameter(e.SCISSOR_BOX),oe=e.getParameter(e.VIEWPORT),Xe=new pt().fromArray(ne),We=new pt().fromArray(oe);function q(N,se,re,_e){let Z=new Uint8Array(4),$=e.createTexture();e.bindTexture(N,$),e.texParameteri(N,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(N,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let ve=0;ve<re;ve++)N===e.TEXTURE_3D||N===e.TEXTURE_2D_ARRAY?e.texImage3D(se,0,e.RGBA,1,1,_e,0,e.RGBA,e.UNSIGNED_BYTE,Z):e.texImage2D(se+ve,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Z);return $}let ae={};ae[e.TEXTURE_2D]=q(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=q(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=q(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=q(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),s.setClear(1),o.setClear(0),fe(e.DEPTH_TEST),s.setFunc(Tr),wt(!1),P(Sl),fe(e.CULL_FACE),gt(_i);function fe(N){h[N]!==!0&&(e.enable(N),h[N]=!0)}function ue(N){h[N]!==!1&&(e.disable(N),h[N]=!1)}function Re(N,se){return d[N]!==se?(e.bindFramebuffer(N,se),d[N]=se,N===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=se),N===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=se),!0):!1}function Ce(N,se){let re=p,_e=!1;if(N){re=u.get(se),re===void 0&&(re=[],u.set(se,re));let Z=N.textures;if(re.length!==Z.length||re[0]!==e.COLOR_ATTACHMENT0){for(let $=0,ve=Z.length;$<ve;$++)re[$]=e.COLOR_ATTACHMENT0+$;re.length=Z.length,_e=!0}}else re[0]!==e.BACK&&(re[0]=e.BACK,_e=!0);_e&&e.drawBuffers(re)}function Ie(N){return g!==N?(e.useProgram(N),g=N,!0):!1}let Ze={[Ji]:e.FUNC_ADD,[Ru]:e.FUNC_SUBTRACT,[Cu]:e.FUNC_REVERSE_SUBTRACT};Ze[Pu]=e.MIN,Ze[Nu]=e.MAX;let Be={[Lu]:e.ZERO,[Iu]:e.ONE,[Du]:e.SRC_COLOR,[Ns]:e.SRC_ALPHA,[zu]:e.SRC_ALPHA_SATURATE,[Bu]:e.DST_COLOR,[Ou]:e.DST_ALPHA,[Uu]:e.ONE_MINUS_SRC_COLOR,[Ls]:e.ONE_MINUS_SRC_ALPHA,[ku]:e.ONE_MINUS_DST_COLOR,[Fu]:e.ONE_MINUS_DST_ALPHA,[Vu]:e.CONSTANT_COLOR,[Gu]:e.ONE_MINUS_CONSTANT_COLOR,[Hu]:e.CONSTANT_ALPHA,[Wu]:e.ONE_MINUS_CONSTANT_ALPHA};function gt(N,se,re,_e,Z,$,ve,Ae,_t,qe){if(N===_i){v===!0&&(ue(e.BLEND),v=!1);return}if(v===!1&&(fe(e.BLEND),v=!0),N!==Au){if(N!==f||qe!==w){if((m!==Ji||S!==Ji)&&(e.blendEquation(e.FUNC_ADD),m=Ji,S=Ji),qe)switch(N){case br:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ml:e.blendFunc(e.ONE,e.ONE);break;case bl:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case El:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Ne("WebGLState: Invalid blending: ",N);break}else switch(N){case br:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ml:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case bl:Ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case El:Ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ne("WebGLState: Invalid blending: ",N);break}b=null,M=null,D=null,A=null,C.set(0,0,0),_=0,f=N,w=qe}return}Z=Z||se,$=$||re,ve=ve||_e,(se!==m||Z!==S)&&(e.blendEquationSeparate(Ze[se],Ze[Z]),m=se,S=Z),(re!==b||_e!==M||$!==D||ve!==A)&&(e.blendFuncSeparate(Be[re],Be[_e],Be[$],Be[ve]),b=re,M=_e,D=$,A=ve),(Ae.equals(C)===!1||_t!==_)&&(e.blendColor(Ae.r,Ae.g,Ae.b,_t),C.copy(Ae),_=_t),f=N,w=!1}function vt(N,se){N.side===jt?ue(e.CULL_FACE):fe(e.CULL_FACE);let re=N.side===It;se&&(re=!re),wt(re),N.blending===br&&N.transparent===!1?gt(_i):gt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),s.setFunc(N.depthFunc),s.setTest(N.depthTest),s.setMask(N.depthWrite),n.setMask(N.colorWrite);let _e=N.stencilWrite;o.setTest(_e),_e&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ue(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?fe(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)}function wt(N){W!==N&&(N?e.frontFace(e.CW):e.frontFace(e.CCW),W=N)}function P(N){N!==Eu?(fe(e.CULL_FACE),N!==T&&(N===Sl?e.cullFace(e.BACK):N===Tu?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):ue(e.CULL_FACE),T=N}function bt(N){N!==k&&(O&&e.lineWidth(N),k=N)}function Ue(N,se,re){N?(fe(e.POLYGON_OFFSET_FILL),(B!==se||R!==re)&&(B=se,R=re,s.getReversed()&&(se=-se),e.polygonOffset(se,re))):ue(e.POLYGON_OFFSET_FILL)}function it(N){N?fe(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)}function ye(N){N===void 0&&(N=e.TEXTURE0+U-1),Q!==N&&(e.activeTexture(N),Q=N)}function $e(N,se,re){re===void 0&&(Q===null?re=e.TEXTURE0+U-1:re=Q);let _e=J[re];_e===void 0&&(_e={type:void 0,texture:void 0},J[re]=_e),(_e.type!==N||_e.texture!==se)&&(Q!==re&&(e.activeTexture(re),Q=re),e.bindTexture(N,se||ae[N]),_e.type=N,_e.texture=se)}function E(){let N=J[Q];N!==void 0&&N.type!==void 0&&(e.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function x(){try{e.compressedTexImage2D(...arguments)}catch(N){Ne("WebGLState:",N)}}function V(){try{e.compressedTexImage3D(...arguments)}catch(N){Ne("WebGLState:",N)}}function j(){try{e.texSubImage2D(...arguments)}catch(N){Ne("WebGLState:",N)}}function K(){try{e.texSubImage3D(...arguments)}catch(N){Ne("WebGLState:",N)}}function X(){try{e.compressedTexSubImage2D(...arguments)}catch(N){Ne("WebGLState:",N)}}function ge(){try{e.compressedTexSubImage3D(...arguments)}catch(N){Ne("WebGLState:",N)}}function le(){try{e.texStorage2D(...arguments)}catch(N){Ne("WebGLState:",N)}}function be(){try{e.texStorage3D(...arguments)}catch(N){Ne("WebGLState:",N)}}function Se(){try{e.texImage2D(...arguments)}catch(N){Ne("WebGLState:",N)}}function ee(){try{e.texImage3D(...arguments)}catch(N){Ne("WebGLState:",N)}}function te(N){Xe.equals(N)===!1&&(e.scissor(N.x,N.y,N.z,N.w),Xe.copy(N))}function Me(N){We.equals(N)===!1&&(e.viewport(N.x,N.y,N.z,N.w),We.copy(N))}function we(N,se){let re=c.get(se);re===void 0&&(re=new WeakMap,c.set(se,re));let _e=re.get(N);_e===void 0&&(_e=e.getUniformBlockIndex(se,N.name),re.set(N,_e))}function de(N,se){let re=c.get(se).get(N);l.get(se)!==re&&(e.uniformBlockBinding(se,re,N.__bindingPointIndex),l.set(se,re))}function ke(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),h={},Q=null,J={},d={},u=new WeakMap,p=[],g=null,v=!1,f=null,m=null,b=null,M=null,S=null,D=null,A=null,C=new Ge(0,0,0),_=0,w=!1,W=null,T=null,k=null,B=null,R=null,Xe.set(0,0,e.canvas.width,e.canvas.height),We.set(0,0,e.canvas.width,e.canvas.height),n.reset(),s.reset(),o.reset()}return{buffers:{color:n,depth:s,stencil:o},enable:fe,disable:ue,bindFramebuffer:Re,drawBuffers:Ce,useProgram:Ie,setBlending:gt,setMaterial:vt,setFlipSided:wt,setCullFace:P,setLineWidth:bt,setPolygonOffset:Ue,setScissorTest:it,activeTexture:ye,bindTexture:$e,unbindTexture:E,compressedTexImage2D:x,compressedTexImage3D:V,texImage2D:Se,texImage3D:ee,updateUBOMapping:we,uniformBlockBinding:de,texStorage2D:le,texStorage3D:be,texSubImage2D:j,texSubImage3D:K,compressedTexSubImage2D:X,compressedTexSubImage3D:ge,scissor:te,viewport:Me,reset:ke}}function Ev(e,t,i,r,a,n,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xe,h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,x){return p?new OffscreenCanvas(E,x):dn("canvas")}function v(E,x,V){let j=1,K=$e(E);if((K.width>V||K.height>V)&&(j=V/Math.max(K.width,K.height)),j<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let X=Math.floor(j*K.width),ge=Math.floor(j*K.height);d===void 0&&(d=g(X,ge));let le=x?g(X,ge):d;return le.width=X,le.height=ge,le.getContext("2d").drawImage(E,0,0,X,ge),Le("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+X+"x"+ge+")."),le}else return"data"in E&&Le("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),E;return E}function f(E){return E.generateMipmaps}function m(E){e.generateMipmap(E)}function b(E){return E.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?e.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function M(E,x,V,j,K=!1){if(E!==null){if(e[E]!==void 0)return e[E];Le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let X=x;if(x===e.RED&&(V===e.FLOAT&&(X=e.R32F),V===e.HALF_FLOAT&&(X=e.R16F),V===e.UNSIGNED_BYTE&&(X=e.R8)),x===e.RED_INTEGER&&(V===e.UNSIGNED_BYTE&&(X=e.R8UI),V===e.UNSIGNED_SHORT&&(X=e.R16UI),V===e.UNSIGNED_INT&&(X=e.R32UI),V===e.BYTE&&(X=e.R8I),V===e.SHORT&&(X=e.R16I),V===e.INT&&(X=e.R32I)),x===e.RG&&(V===e.FLOAT&&(X=e.RG32F),V===e.HALF_FLOAT&&(X=e.RG16F),V===e.UNSIGNED_BYTE&&(X=e.RG8)),x===e.RG_INTEGER&&(V===e.UNSIGNED_BYTE&&(X=e.RG8UI),V===e.UNSIGNED_SHORT&&(X=e.RG16UI),V===e.UNSIGNED_INT&&(X=e.RG32UI),V===e.BYTE&&(X=e.RG8I),V===e.SHORT&&(X=e.RG16I),V===e.INT&&(X=e.RG32I)),x===e.RGB_INTEGER&&(V===e.UNSIGNED_BYTE&&(X=e.RGB8UI),V===e.UNSIGNED_SHORT&&(X=e.RGB16UI),V===e.UNSIGNED_INT&&(X=e.RGB32UI),V===e.BYTE&&(X=e.RGB8I),V===e.SHORT&&(X=e.RGB16I),V===e.INT&&(X=e.RGB32I)),x===e.RGBA_INTEGER&&(V===e.UNSIGNED_BYTE&&(X=e.RGBA8UI),V===e.UNSIGNED_SHORT&&(X=e.RGBA16UI),V===e.UNSIGNED_INT&&(X=e.RGBA32UI),V===e.BYTE&&(X=e.RGBA8I),V===e.SHORT&&(X=e.RGBA16I),V===e.INT&&(X=e.RGBA32I)),x===e.RGB&&(V===e.UNSIGNED_INT_5_9_9_9_REV&&(X=e.RGB9_E5),V===e.UNSIGNED_INT_10F_11F_11F_REV&&(X=e.R11F_G11F_B10F)),x===e.RGBA){let ge=K?un:He.getTransfer(j);V===e.FLOAT&&(X=e.RGBA32F),V===e.HALF_FLOAT&&(X=e.RGBA16F),V===e.UNSIGNED_BYTE&&(X=ge===je?e.SRGB8_ALPHA8:e.RGBA8),V===e.UNSIGNED_SHORT_4_4_4_4&&(X=e.RGBA4),V===e.UNSIGNED_SHORT_5_5_5_1&&(X=e.RGB5_A1)}return(X===e.R16F||X===e.R32F||X===e.RG16F||X===e.RG32F||X===e.RGBA16F||X===e.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function S(E,x){let V;return E?x===null||x===si||x===sa?V=e.DEPTH24_STENCIL8:x===ti?V=e.DEPTH32F_STENCIL8:x===na&&(V=e.DEPTH24_STENCIL8,Le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===si||x===sa?V=e.DEPTH_COMPONENT24:x===ti?V=e.DEPTH_COMPONENT32F:x===na&&(V=e.DEPTH_COMPONENT16),V}function D(E,x){return f(E)===!0||E.isFramebufferTexture&&E.minFilter!==Tt&&E.minFilter!==Ct?Math.log2(Math.max(x.width,x.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?x.mipmaps.length:1}function A(E){let x=E.target;x.removeEventListener("dispose",A),_(x),x.isVideoTexture&&h.delete(x)}function C(E){let x=E.target;x.removeEventListener("dispose",C),W(x)}function _(E){let x=r.get(E);if(x.__webglInit===void 0)return;let V=E.source,j=u.get(V);if(j){let K=j[x.__cacheKey];K.usedTimes--,K.usedTimes===0&&w(E),Object.keys(j).length===0&&u.delete(V)}r.remove(E)}function w(E){let x=r.get(E);e.deleteTexture(x.__webglTexture);let V=E.source,j=u.get(V);delete j[x.__cacheKey],s.memory.textures--}function W(E){let x=r.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),r.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(x.__webglFramebuffer[j]))for(let K=0;K<x.__webglFramebuffer[j].length;K++)e.deleteFramebuffer(x.__webglFramebuffer[j][K]);else e.deleteFramebuffer(x.__webglFramebuffer[j]);x.__webglDepthbuffer&&e.deleteRenderbuffer(x.__webglDepthbuffer[j])}else{if(Array.isArray(x.__webglFramebuffer))for(let j=0;j<x.__webglFramebuffer.length;j++)e.deleteFramebuffer(x.__webglFramebuffer[j]);else e.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&e.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&e.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let j=0;j<x.__webglColorRenderbuffer.length;j++)x.__webglColorRenderbuffer[j]&&e.deleteRenderbuffer(x.__webglColorRenderbuffer[j]);x.__webglDepthRenderbuffer&&e.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let V=E.textures;for(let j=0,K=V.length;j<K;j++){let X=r.get(V[j]);X.__webglTexture&&(e.deleteTexture(X.__webglTexture),s.memory.textures--),r.remove(V[j])}r.remove(E)}let T=0;function k(){T=0}function B(){let E=T;return E>=a.maxTextures&&Le("WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+a.maxTextures),T+=1,E}function R(E){let x=[];return x.push(E.wrapS),x.push(E.wrapT),x.push(E.wrapR||0),x.push(E.magFilter),x.push(E.minFilter),x.push(E.anisotropy),x.push(E.internalFormat),x.push(E.format),x.push(E.type),x.push(E.generateMipmaps),x.push(E.premultiplyAlpha),x.push(E.flipY),x.push(E.unpackAlignment),x.push(E.colorSpace),x.join()}function U(E,x){let V=r.get(E);if(E.isVideoTexture&&it(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&V.__version!==E.version){let j=E.image;if(j===null)Le("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)Le("WebGLRenderer: Texture marked for update but image is incomplete");else{ae(V,E,x);return}}else E.isExternalTexture&&(V.__webglTexture=E.sourceTexture?E.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,V.__webglTexture,e.TEXTURE0+x)}function O(E,x){let V=r.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){ae(V,E,x);return}else E.isExternalTexture&&(V.__webglTexture=E.sourceTexture?E.sourceTexture:null);i.bindTexture(e.TEXTURE_2D_ARRAY,V.__webglTexture,e.TEXTURE0+x)}function L(E,x){let V=r.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){ae(V,E,x);return}i.bindTexture(e.TEXTURE_3D,V.__webglTexture,e.TEXTURE0+x)}function Y(E,x){let V=r.get(E);if(E.isCubeDepthTexture!==!0&&E.version>0&&V.__version!==E.version){fe(V,E,x);return}i.bindTexture(e.TEXTURE_CUBE_MAP,V.__webglTexture,e.TEXTURE0+x)}let Q={[zs]:e.REPEAT,[vi]:e.CLAMP_TO_EDGE,[Vs]:e.MIRRORED_REPEAT},J={[Tt]:e.NEAREST,[qu]:e.NEAREST_MIPMAP_NEAREST,[Ca]:e.NEAREST_MIPMAP_LINEAR,[Ct]:e.LINEAR,[Yn]:e.LINEAR_MIPMAP_NEAREST,[Zi]:e.LINEAR_MIPMAP_LINEAR},ne={[Ku]:e.NEVER,[td]:e.ALWAYS,[Zu]:e.LESS,[Do]:e.LEQUAL,[$u]:e.EQUAL,[Uo]:e.GEQUAL,[Qu]:e.GREATER,[ed]:e.NOTEQUAL};function oe(E,x){if(x.type===ti&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Ct||x.magFilter===Yn||x.magFilter===Ca||x.magFilter===Zi||x.minFilter===Ct||x.minFilter===Yn||x.minFilter===Ca||x.minFilter===Zi)&&Le("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(E,e.TEXTURE_WRAP_S,Q[x.wrapS]),e.texParameteri(E,e.TEXTURE_WRAP_T,Q[x.wrapT]),(E===e.TEXTURE_3D||E===e.TEXTURE_2D_ARRAY)&&e.texParameteri(E,e.TEXTURE_WRAP_R,Q[x.wrapR]),e.texParameteri(E,e.TEXTURE_MAG_FILTER,J[x.magFilter]),e.texParameteri(E,e.TEXTURE_MIN_FILTER,J[x.minFilter]),x.compareFunction&&(e.texParameteri(E,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(E,e.TEXTURE_COMPARE_FUNC,ne[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Tt||x.minFilter!==Ca&&x.minFilter!==Zi||x.type===ti&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||r.get(x).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");e.texParameterf(E,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,a.getMaxAnisotropy())),r.get(x).__currentAnisotropy=x.anisotropy}}}function Xe(E,x){let V=!1;E.__webglInit===void 0&&(E.__webglInit=!0,x.addEventListener("dispose",A));let j=x.source,K=u.get(j);K===void 0&&(K={},u.set(j,K));let X=R(x);if(X!==E.__cacheKey){K[X]===void 0&&(K[X]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,V=!0),K[X].usedTimes++;let ge=K[E.__cacheKey];ge!==void 0&&(K[E.__cacheKey].usedTimes--,ge.usedTimes===0&&w(x)),E.__cacheKey=X,E.__webglTexture=K[X].texture}return V}function We(E,x,V){return Math.floor(Math.floor(E/V)/x)}function q(E,x,V,j){let K=E.updateRanges;if(K.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,x.width,x.height,V,j,x.data);else{K.sort((Se,ee)=>Se.start-ee.start);let X=0;for(let Se=1;Se<K.length;Se++){let ee=K[X],te=K[Se],Me=ee.start+ee.count,we=We(te.start,x.width,4),de=We(ee.start,x.width,4);te.start<=Me+1&&we===de&&We(te.start+te.count-1,x.width,4)===we?ee.count=Math.max(ee.count,te.start+te.count-ee.start):(++X,K[X]=te)}K.length=X+1;let ge=e.getParameter(e.UNPACK_ROW_LENGTH),le=e.getParameter(e.UNPACK_SKIP_PIXELS),be=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,x.width);for(let Se=0,ee=K.length;Se<ee;Se++){let te=K[Se],Me=Math.floor(te.start/4),we=Math.ceil(te.count/4),de=Me%x.width,ke=Math.floor(Me/x.width),N=we;e.pixelStorei(e.UNPACK_SKIP_PIXELS,de),e.pixelStorei(e.UNPACK_SKIP_ROWS,ke),i.texSubImage2D(e.TEXTURE_2D,0,de,ke,N,1,V,j,x.data)}E.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,ge),e.pixelStorei(e.UNPACK_SKIP_PIXELS,le),e.pixelStorei(e.UNPACK_SKIP_ROWS,be)}}function ae(E,x,V){let j=e.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(j=e.TEXTURE_2D_ARRAY),x.isData3DTexture&&(j=e.TEXTURE_3D);let K=Xe(E,x),X=x.source;i.bindTexture(j,E.__webglTexture,e.TEXTURE0+V);let ge=r.get(X);if(X.version!==ge.__version||K===!0){i.activeTexture(e.TEXTURE0+V);let le=He.getPrimaries(He.workingColorSpace),be=x.colorSpace===Pi?null:He.getPrimaries(x.colorSpace),Se=x.colorSpace===Pi||le===be?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let ee=v(x.image,!1,a.maxTextureSize);ee=ye(x,ee);let te=n.convert(x.format,x.colorSpace),Me=n.convert(x.type),we=M(x.internalFormat,te,Me,x.colorSpace,x.isVideoTexture);oe(j,x);let de,ke=x.mipmaps,N=x.isVideoTexture!==!0,se=ge.__version===void 0||K===!0,re=X.dataReady,_e=D(x,ee);if(x.isDepthTexture)we=S(x.format===$i,x.type),se&&(N?i.texStorage2D(e.TEXTURE_2D,1,we,ee.width,ee.height):i.texImage2D(e.TEXTURE_2D,0,we,ee.width,ee.height,0,te,Me,null));else if(x.isDataTexture)if(ke.length>0){N&&se&&i.texStorage2D(e.TEXTURE_2D,_e,we,ke[0].width,ke[0].height);for(let Z=0,$=ke.length;Z<$;Z++)de=ke[Z],N?re&&i.texSubImage2D(e.TEXTURE_2D,Z,0,0,de.width,de.height,te,Me,de.data):i.texImage2D(e.TEXTURE_2D,Z,we,de.width,de.height,0,te,Me,de.data);x.generateMipmaps=!1}else N?(se&&i.texStorage2D(e.TEXTURE_2D,_e,we,ee.width,ee.height),re&&q(x,ee,te,Me)):i.texImage2D(e.TEXTURE_2D,0,we,ee.width,ee.height,0,te,Me,ee.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){N&&se&&i.texStorage3D(e.TEXTURE_2D_ARRAY,_e,we,ke[0].width,ke[0].height,ee.depth);for(let Z=0,$=ke.length;Z<$;Z++)if(de=ke[Z],x.format!==qt)if(te!==null)if(N){if(re)if(x.layerUpdates.size>0){let ve=ac(de.width,de.height,x.format,x.type);for(let Ae of x.layerUpdates){let _t=de.data.subarray(Ae*ve/de.data.BYTES_PER_ELEMENT,(Ae+1)*ve/de.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,Ae,de.width,de.height,1,te,_t)}x.clearLayerUpdates()}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,0,de.width,de.height,ee.depth,te,de.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Z,we,de.width,de.height,ee.depth,0,de.data,0,0);else Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?re&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,0,de.width,de.height,ee.depth,te,Me,de.data):i.texImage3D(e.TEXTURE_2D_ARRAY,Z,we,de.width,de.height,ee.depth,0,te,Me,de.data)}else{N&&se&&i.texStorage2D(e.TEXTURE_2D,_e,we,ke[0].width,ke[0].height);for(let Z=0,$=ke.length;Z<$;Z++)de=ke[Z],x.format!==qt?te!==null?N?re&&i.compressedTexSubImage2D(e.TEXTURE_2D,Z,0,0,de.width,de.height,te,de.data):i.compressedTexImage2D(e.TEXTURE_2D,Z,we,de.width,de.height,0,de.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?re&&i.texSubImage2D(e.TEXTURE_2D,Z,0,0,de.width,de.height,te,Me,de.data):i.texImage2D(e.TEXTURE_2D,Z,we,de.width,de.height,0,te,Me,de.data)}else if(x.isDataArrayTexture)if(N){if(se&&i.texStorage3D(e.TEXTURE_2D_ARRAY,_e,we,ee.width,ee.height,ee.depth),re)if(x.layerUpdates.size>0){let Z=ac(ee.width,ee.height,x.format,x.type);for(let $ of x.layerUpdates){let ve=ee.data.subarray($*Z/ee.data.BYTES_PER_ELEMENT,($+1)*Z/ee.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,$,ee.width,ee.height,1,te,Me,ve)}x.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,te,Me,ee.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,we,ee.width,ee.height,ee.depth,0,te,Me,ee.data);else if(x.isData3DTexture)N?(se&&i.texStorage3D(e.TEXTURE_3D,_e,we,ee.width,ee.height,ee.depth),re&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,te,Me,ee.data)):i.texImage3D(e.TEXTURE_3D,0,we,ee.width,ee.height,ee.depth,0,te,Me,ee.data);else if(x.isFramebufferTexture){if(se)if(N)i.texStorage2D(e.TEXTURE_2D,_e,we,ee.width,ee.height);else{let Z=ee.width,$=ee.height;for(let ve=0;ve<_e;ve++)i.texImage2D(e.TEXTURE_2D,ve,we,Z,$,0,te,Me,null),Z>>=1,$>>=1}}else if(ke.length>0){if(N&&se){let Z=$e(ke[0]);i.texStorage2D(e.TEXTURE_2D,_e,we,Z.width,Z.height)}for(let Z=0,$=ke.length;Z<$;Z++)de=ke[Z],N?re&&i.texSubImage2D(e.TEXTURE_2D,Z,0,0,te,Me,de):i.texImage2D(e.TEXTURE_2D,Z,we,te,Me,de);x.generateMipmaps=!1}else if(N){if(se){let Z=$e(ee);i.texStorage2D(e.TEXTURE_2D,_e,we,Z.width,Z.height)}re&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,te,Me,ee)}else i.texImage2D(e.TEXTURE_2D,0,we,te,Me,ee);f(x)&&m(j),ge.__version=X.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function fe(E,x,V){if(x.image.length!==6)return;let j=Xe(E,x),K=x.source;i.bindTexture(e.TEXTURE_CUBE_MAP,E.__webglTexture,e.TEXTURE0+V);let X=r.get(K);if(K.version!==X.__version||j===!0){i.activeTexture(e.TEXTURE0+V);let ge=He.getPrimaries(He.workingColorSpace),le=x.colorSpace===Pi?null:He.getPrimaries(x.colorSpace),be=x.colorSpace===Pi||ge===le?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let Se=x.isCompressedTexture||x.image[0].isCompressedTexture,ee=x.image[0]&&x.image[0].isDataTexture,te=[];for(let $=0;$<6;$++)!Se&&!ee?te[$]=v(x.image[$],!0,a.maxCubemapSize):te[$]=ee?x.image[$].image:x.image[$],te[$]=ye(x,te[$]);let Me=te[0],we=n.convert(x.format,x.colorSpace),de=n.convert(x.type),ke=M(x.internalFormat,we,de,x.colorSpace),N=x.isVideoTexture!==!0,se=X.__version===void 0||j===!0,re=K.dataReady,_e=D(x,Me);oe(e.TEXTURE_CUBE_MAP,x);let Z;if(Se){N&&se&&i.texStorage2D(e.TEXTURE_CUBE_MAP,_e,ke,Me.width,Me.height);for(let $=0;$<6;$++){Z=te[$].mipmaps;for(let ve=0;ve<Z.length;ve++){let Ae=Z[ve];x.format!==qt?we!==null?N?re&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,ve,0,0,Ae.width,Ae.height,we,Ae.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,ve,ke,Ae.width,Ae.height,0,Ae.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?re&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,ve,0,0,Ae.width,Ae.height,we,de,Ae.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,ve,ke,Ae.width,Ae.height,0,we,de,Ae.data)}}}else{if(Z=x.mipmaps,N&&se){Z.length>0&&_e++;let $=$e(te[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,_e,ke,$.width,$.height)}for(let $=0;$<6;$++)if(ee){N?re&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,te[$].width,te[$].height,we,de,te[$].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,ke,te[$].width,te[$].height,0,we,de,te[$].data);for(let ve=0;ve<Z.length;ve++){let Ae=Z[ve].image[$].image;N?re&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,ve+1,0,0,Ae.width,Ae.height,we,de,Ae.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,ve+1,ke,Ae.width,Ae.height,0,we,de,Ae.data)}}else{N?re&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,we,de,te[$]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,ke,we,de,te[$]);for(let ve=0;ve<Z.length;ve++){let Ae=Z[ve];N?re&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,ve+1,0,0,we,de,Ae.image[$]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,ve+1,ke,we,de,Ae.image[$])}}}f(x)&&m(e.TEXTURE_CUBE_MAP),X.__version=K.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function ue(E,x,V,j,K,X){let ge=n.convert(V.format,V.colorSpace),le=n.convert(V.type),be=M(V.internalFormat,ge,le,V.colorSpace),Se=r.get(x),ee=r.get(V);if(ee.__renderTarget=x,!Se.__hasExternalTextures){let te=Math.max(1,x.width>>X),Me=Math.max(1,x.height>>X);K===e.TEXTURE_3D||K===e.TEXTURE_2D_ARRAY?i.texImage3D(K,X,be,te,Me,x.depth,0,ge,le,null):i.texImage2D(K,X,be,te,Me,0,ge,le,null)}i.bindFramebuffer(e.FRAMEBUFFER,E),Ue(x)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,j,K,ee.__webglTexture,0,bt(x)):(K===e.TEXTURE_2D||K>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,j,K,ee.__webglTexture,X),i.bindFramebuffer(e.FRAMEBUFFER,null)}function Re(E,x,V){if(e.bindRenderbuffer(e.RENDERBUFFER,E),x.depthBuffer){let j=x.depthTexture,K=j&&j.isDepthTexture?j.type:null,X=S(x.stencilBuffer,K),ge=x.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ue(x)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,bt(x),X,x.width,x.height):V?e.renderbufferStorageMultisample(e.RENDERBUFFER,bt(x),X,x.width,x.height):e.renderbufferStorage(e.RENDERBUFFER,X,x.width,x.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ge,e.RENDERBUFFER,E)}else{let j=x.textures;for(let K=0;K<j.length;K++){let X=j[K],ge=n.convert(X.format,X.colorSpace),le=n.convert(X.type),be=M(X.internalFormat,ge,le,X.colorSpace);Ue(x)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,bt(x),be,x.width,x.height):V?e.renderbufferStorageMultisample(e.RENDERBUFFER,bt(x),be,x.width,x.height):e.renderbufferStorage(e.RENDERBUFFER,be,x.width,x.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ce(E,x,V){let j=x.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(e.FRAMEBUFFER,E),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=r.get(x.depthTexture);if(K.__renderTarget=x,(!K.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),j){if(K.__webglInit===void 0&&(K.__webglInit=!0,x.depthTexture.addEventListener("dispose",A)),K.__webglTexture===void 0){K.__webglTexture=e.createTexture(),i.bindTexture(e.TEXTURE_CUBE_MAP,K.__webglTexture),oe(e.TEXTURE_CUBE_MAP,x.depthTexture);let Se=n.convert(x.depthTexture.format),ee=n.convert(x.depthTexture.type),te;x.depthTexture.format===Si?te=e.DEPTH_COMPONENT24:x.depthTexture.format===$i&&(te=e.DEPTH24_STENCIL8);for(let Me=0;Me<6;Me++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,te,x.width,x.height,0,Se,ee,null)}}else U(x.depthTexture,0);let X=K.__webglTexture,ge=bt(x),le=j?e.TEXTURE_CUBE_MAP_POSITIVE_X+V:e.TEXTURE_2D,be=x.depthTexture.format===$i?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(x.depthTexture.format===Si)Ue(x)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,be,le,X,0,ge):e.framebufferTexture2D(e.FRAMEBUFFER,be,le,X,0);else if(x.depthTexture.format===$i)Ue(x)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,be,le,X,0,ge):e.framebufferTexture2D(e.FRAMEBUFFER,be,le,X,0);else throw new Error("Unknown depthTexture format")}function Ie(E){let x=r.get(E),V=E.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==E.depthTexture){let j=E.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),j){let K=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,j.removeEventListener("dispose",K)};j.addEventListener("dispose",K),x.__depthDisposeCallback=K}x.__boundDepthTexture=j}if(E.depthTexture&&!x.__autoAllocateDepthBuffer)if(V)for(let j=0;j<6;j++)Ce(x.__webglFramebuffer[j],E,j);else{let j=E.texture.mipmaps;j&&j.length>0?Ce(x.__webglFramebuffer[0],E,0):Ce(x.__webglFramebuffer,E,0)}else if(V){x.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(i.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer[j]),x.__webglDepthbuffer[j]===void 0)x.__webglDepthbuffer[j]=e.createRenderbuffer(),Re(x.__webglDepthbuffer[j],E,!1);else{let K=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,X=x.__webglDepthbuffer[j];e.bindRenderbuffer(e.RENDERBUFFER,X),e.framebufferRenderbuffer(e.FRAMEBUFFER,K,e.RENDERBUFFER,X)}}else{let j=E.texture.mipmaps;if(j&&j.length>0?i.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=e.createRenderbuffer(),Re(x.__webglDepthbuffer,E,!1);else{let K=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,X=x.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,X),e.framebufferRenderbuffer(e.FRAMEBUFFER,K,e.RENDERBUFFER,X)}}i.bindFramebuffer(e.FRAMEBUFFER,null)}function Ze(E,x,V){let j=r.get(E);x!==void 0&&ue(j.__webglFramebuffer,E,E.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),V!==void 0&&Ie(E)}function Be(E){let x=E.texture,V=r.get(E),j=r.get(x);E.addEventListener("dispose",C);let K=E.textures,X=E.isWebGLCubeRenderTarget===!0,ge=K.length>1;if(ge||(j.__webglTexture===void 0&&(j.__webglTexture=e.createTexture()),j.__version=x.version,s.memory.textures++),X){V.__webglFramebuffer=[];for(let le=0;le<6;le++)if(x.mipmaps&&x.mipmaps.length>0){V.__webglFramebuffer[le]=[];for(let be=0;be<x.mipmaps.length;be++)V.__webglFramebuffer[le][be]=e.createFramebuffer()}else V.__webglFramebuffer[le]=e.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){V.__webglFramebuffer=[];for(let le=0;le<x.mipmaps.length;le++)V.__webglFramebuffer[le]=e.createFramebuffer()}else V.__webglFramebuffer=e.createFramebuffer();if(ge)for(let le=0,be=K.length;le<be;le++){let Se=r.get(K[le]);Se.__webglTexture===void 0&&(Se.__webglTexture=e.createTexture(),s.memory.textures++)}if(E.samples>0&&Ue(E)===!1){V.__webglMultisampledFramebuffer=e.createFramebuffer(),V.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let le=0;le<K.length;le++){let be=K[le];V.__webglColorRenderbuffer[le]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,V.__webglColorRenderbuffer[le]);let Se=n.convert(be.format,be.colorSpace),ee=n.convert(be.type),te=M(be.internalFormat,Se,ee,be.colorSpace,E.isXRRenderTarget===!0),Me=bt(E);e.renderbufferStorageMultisample(e.RENDERBUFFER,Me,te,E.width,E.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+le,e.RENDERBUFFER,V.__webglColorRenderbuffer[le])}e.bindRenderbuffer(e.RENDERBUFFER,null),E.depthBuffer&&(V.__webglDepthRenderbuffer=e.createRenderbuffer(),Re(V.__webglDepthRenderbuffer,E,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(X){i.bindTexture(e.TEXTURE_CUBE_MAP,j.__webglTexture),oe(e.TEXTURE_CUBE_MAP,x);for(let le=0;le<6;le++)if(x.mipmaps&&x.mipmaps.length>0)for(let be=0;be<x.mipmaps.length;be++)ue(V.__webglFramebuffer[le][be],E,x,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+le,be);else ue(V.__webglFramebuffer[le],E,x,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);f(x)&&m(e.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(ge){for(let le=0,be=K.length;le<be;le++){let Se=K[le],ee=r.get(Se),te=e.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(te=E.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(te,ee.__webglTexture),oe(te,Se),ue(V.__webglFramebuffer,E,Se,e.COLOR_ATTACHMENT0+le,te,0),f(Se)&&m(te)}i.unbindTexture()}else{let le=e.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(le=E.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(le,j.__webglTexture),oe(le,x),x.mipmaps&&x.mipmaps.length>0)for(let be=0;be<x.mipmaps.length;be++)ue(V.__webglFramebuffer[be],E,x,e.COLOR_ATTACHMENT0,le,be);else ue(V.__webglFramebuffer,E,x,e.COLOR_ATTACHMENT0,le,0);f(x)&&m(le),i.unbindTexture()}E.depthBuffer&&Ie(E)}function gt(E){let x=E.textures;for(let V=0,j=x.length;V<j;V++){let K=x[V];if(f(K)){let X=b(E),ge=r.get(K).__webglTexture;i.bindTexture(X,ge),m(X),i.unbindTexture()}}}let vt=[],wt=[];function P(E){if(E.samples>0){if(Ue(E)===!1){let x=E.textures,V=E.width,j=E.height,K=e.COLOR_BUFFER_BIT,X=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ge=r.get(E),le=x.length>1;if(le)for(let Se=0;Se<x.length;Se++)i.bindFramebuffer(e.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Se,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,ge.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Se,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer);let be=E.texture.mipmaps;be&&be.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let Se=0;Se<x.length;Se++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(K|=e.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(K|=e.STENCIL_BUFFER_BIT)),le){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ge.__webglColorRenderbuffer[Se]);let ee=r.get(x[Se]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ee,0)}e.blitFramebuffer(0,0,V,j,0,0,V,j,K,e.NEAREST),l===!0&&(vt.length=0,wt.length=0,vt.push(e.COLOR_ATTACHMENT0+Se),E.depthBuffer&&E.resolveDepthBuffer===!1&&(vt.push(X),wt.push(X),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,wt)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,vt))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),le)for(let Se=0;Se<x.length;Se++){i.bindFramebuffer(e.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Se,e.RENDERBUFFER,ge.__webglColorRenderbuffer[Se]);let ee=r.get(x[Se]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,ge.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Se,e.TEXTURE_2D,ee,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let x=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[x])}}}function bt(E){return Math.min(a.maxSamples,E.samples)}function Ue(E){let x=r.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function it(E){let x=s.render.frame;h.get(E)!==x&&(h.set(E,x),E.update())}function ye(E,x){let V=E.colorSpace,j=E.format,K=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||V!==Rr&&V!==Pi&&(He.getTransfer(V)===je?(j!==qt||K!==Ft)&&Le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ne("WebGLTextures: Unsupported texture color space:",V)),x}function $e(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=k,this.setTexture2D=U,this.setTexture2DArray=O,this.setTexture3D=L,this.setTextureCube=Y,this.rebindTextures=Ze,this.setupRenderTarget=Be,this.updateRenderTargetMipmap=gt,this.updateMultisampleRenderTarget=P,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=Ue,this.isReversedDepthBuffer=function(){return i.buffers.depth.getReversed()}}function Tv(e,t){function i(r,a=Pi){let n,s=He.getTransfer(a);if(r===Ft)return e.UNSIGNED_BYTE;if(r===Co)return e.UNSIGNED_SHORT_4_4_4_4;if(r===Po)return e.UNSIGNED_SHORT_5_5_5_1;if(r===kc)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===zc)return e.UNSIGNED_INT_10F_11F_11F_REV;if(r===Fc)return e.BYTE;if(r===Bc)return e.SHORT;if(r===na)return e.UNSIGNED_SHORT;if(r===Ro)return e.INT;if(r===si)return e.UNSIGNED_INT;if(r===ti)return e.FLOAT;if(r===yi)return e.HALF_FLOAT;if(r===Vc)return e.ALPHA;if(r===Gc)return e.RGB;if(r===qt)return e.RGBA;if(r===Si)return e.DEPTH_COMPONENT;if(r===$i)return e.DEPTH_STENCIL;if(r===Hc)return e.RED;if(r===No)return e.RED_INTEGER;if(r===Ar)return e.RG;if(r===Lo)return e.RG_INTEGER;if(r===Io)return e.RGBA_INTEGER;if(r===rn||r===an||r===nn||r===sn)if(s===je)if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(r===rn)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===an)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===nn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===sn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(r===rn)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===an)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===nn)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===sn)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Gs||r===Hs||r===Ws||r===Xs)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(r===Gs)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Hs)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ws)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Xs)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===js||r===qs||r===Ys||r===Js||r===Ks||r===Zs||r===$s)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(r===js||r===qs)return s===je?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(r===Ys)return s===je?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC;if(r===Js)return n.COMPRESSED_R11_EAC;if(r===Ks)return n.COMPRESSED_SIGNED_R11_EAC;if(r===Zs)return n.COMPRESSED_RG11_EAC;if(r===$s)return n.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===Qs||r===eo||r===to||r===io||r===ro||r===ao||r===no||r===so||r===oo||r===lo||r===co||r===ho||r===uo||r===po)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(r===Qs)return s===je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===eo)return s===je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===to)return s===je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===io)return s===je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===ro)return s===je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===ao)return s===je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===no)return s===je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===so)return s===je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===oo)return s===je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===lo)return s===je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===co)return s===je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===ho)return s===je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===uo)return s===je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===po)return s===je?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===fo||r===mo||r===go)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(r===fo)return s===je?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===mo)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===go)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===vo||r===_o||r===xo||r===yo)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(r===vo)return n.COMPRESSED_RED_RGTC1_EXT;if(r===_o)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===xo)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===yo)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===sa?e.UNSIGNED_INT_24_8:e[r]!==void 0?e[r]:null}return{convert:i}}var wv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Av=`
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

}`,Rv=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new nh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new oi({vertexShader:wv,fragmentShader:Av,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rt(new gn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cv=class extends Lr{constructor(e,t){super();let i=this,r=null,a=1,n=null,s="local-floor",o=1,l=null,c=null,h=null,d=null,u=null,p=null,g=typeof XRWebGLBinding<"u",v=new Rv,f={},m=t.getContextAttributes(),b=null,M=null,S=[],D=[],A=new xe,C=null,_=new Mt;_.viewport=new pt;let w=new Mt;w.viewport=new pt;let W=[_,w],T=new Np,k=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ae=S[q];return ae===void 0&&(ae=new rs,S[q]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(q){let ae=S[q];return ae===void 0&&(ae=new rs,S[q]=ae),ae.getGripSpace()},this.getHand=function(q){let ae=S[q];return ae===void 0&&(ae=new rs,S[q]=ae),ae.getHandSpace()};function R(q){let ae=D.indexOf(q.inputSource);if(ae===-1)return;let fe=S[ae];fe!==void 0&&(fe.update(q.inputSource,q.frame,l||n),fe.dispatchEvent({type:q.type,data:q.inputSource}))}function U(){r.removeEventListener("select",R),r.removeEventListener("selectstart",R),r.removeEventListener("selectend",R),r.removeEventListener("squeeze",R),r.removeEventListener("squeezestart",R),r.removeEventListener("squeezeend",R),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",O);for(let q=0;q<S.length;q++){let ae=D[q];ae!==null&&(D[q]=null,S[q].disconnect(ae))}k=null,B=null,v.reset();for(let q in f)delete f[q];e.setRenderTarget(b),u=null,d=null,h=null,r=null,M=null,We.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){a=q,i.isPresenting===!0&&Le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){s=q,i.isPresenting===!0&&Le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||n},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",R),r.addEventListener("selectstart",R),r.addEventListener("selectend",R),r.addEventListener("squeeze",R),r.addEventListener("squeezestart",R),r.addEventListener("squeezeend",R),r.addEventListener("end",U),r.addEventListener("inputsourceschange",O),m.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(A),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,fe=null,ue=null;m.depth&&(ue=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=m.stencil?$i:Si,fe=m.stencil?sa:si);let Re={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:a};h=this.getBinding(),d=h.createProjectionLayer(Re),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new ai(d.textureWidth,d.textureHeight,{format:qt,type:Ft,depthTexture:new la(d.textureWidth,d.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ae={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};u=new XRWebGLLayer(r,t,ae),r.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new ai(u.framebufferWidth,u.framebufferHeight,{format:qt,type:Ft,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(o),l=null,n=await r.requestReferenceSpace(s),We.setContext(r),We.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function O(q){for(let ae=0;ae<q.removed.length;ae++){let fe=q.removed[ae],ue=D.indexOf(fe);ue>=0&&(D[ue]=null,S[ue].disconnect(fe))}for(let ae=0;ae<q.added.length;ae++){let fe=q.added[ae],ue=D.indexOf(fe);if(ue===-1){for(let Ce=0;Ce<S.length;Ce++)if(Ce>=D.length){D.push(fe),ue=Ce;break}else if(D[Ce]===null){D[Ce]=fe,ue=Ce;break}if(ue===-1)break}let Re=S[ue];Re&&Re.connect(fe)}}let L=new I,Y=new I;function Q(q,ae,fe){L.setFromMatrixPosition(ae.matrixWorld),Y.setFromMatrixPosition(fe.matrixWorld);let ue=L.distanceTo(Y),Re=ae.projectionMatrix.elements,Ce=fe.projectionMatrix.elements,Ie=Re[14]/(Re[10]-1),Ze=Re[14]/(Re[10]+1),Be=(Re[9]+1)/Re[5],gt=(Re[9]-1)/Re[5],vt=(Re[8]-1)/Re[0],wt=(Ce[8]+1)/Ce[0],P=Ie*vt,bt=Ie*wt,Ue=ue/(-vt+wt),it=Ue*-vt;if(ae.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(it),q.translateZ(Ue),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Re[10]===-1)q.projectionMatrix.copy(ae.projectionMatrix),q.projectionMatrixInverse.copy(ae.projectionMatrixInverse);else{let ye=Ie+Ue,$e=Ze+Ue,E=P-it,x=bt+(ue-it),V=Be*Ze/$e*ye,j=gt*Ze/$e*ye;q.projectionMatrix.makePerspective(E,x,V,j,ye,$e),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function J(q,ae){ae===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ae.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let ae=q.near,fe=q.far;v.texture!==null&&(v.depthNear>0&&(ae=v.depthNear),v.depthFar>0&&(fe=v.depthFar)),T.near=w.near=_.near=ae,T.far=w.far=_.far=fe,(k!==T.near||B!==T.far)&&(r.updateRenderState({depthNear:T.near,depthFar:T.far}),k=T.near,B=T.far),T.layers.mask=q.layers.mask|6,_.layers.mask=T.layers.mask&-5,w.layers.mask=T.layers.mask&-3;let ue=q.parent,Re=T.cameras;J(T,ue);for(let Ce=0;Ce<Re.length;Ce++)J(Re[Ce],ue);Re.length===2?Q(T,_,w):T.projectionMatrix.copy(_.projectionMatrix),ne(q,T,ue)};function ne(q,ae,fe){fe===null?q.matrix.copy(ae.matrixWorld):(q.matrix.copy(fe.matrixWorld),q.matrix.invert(),q.matrix.multiply(ae.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ae.projectionMatrix),q.projectionMatrixInverse.copy(ae.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Mo*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(d===null&&u===null))return o},this.setFoveation=function(q){o=q,d!==null&&(d.fixedFoveation=q),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(T)},this.getCameraTexture=function(q){return f[q]};let oe=null;function Xe(q,ae){if(c=ae.getViewerPose(l||n),p=ae,c!==null){let fe=c.views;u!==null&&(e.setRenderTargetFramebuffer(M,u.framebuffer),e.setRenderTarget(M));let ue=!1;fe.length!==T.cameras.length&&(T.cameras.length=0,ue=!0);for(let Ce=0;Ce<fe.length;Ce++){let Ie=fe[Ce],Ze=null;if(u!==null)Ze=u.getViewport(Ie);else{let gt=h.getViewSubImage(d,Ie);Ze=gt.viewport,Ce===0&&(e.setRenderTargetTextures(M,gt.colorTexture,gt.depthStencilTexture),e.setRenderTarget(M))}let Be=W[Ce];Be===void 0&&(Be=new Mt,Be.layers.enable(Ce),Be.viewport=new pt,W[Ce]=Be),Be.matrix.fromArray(Ie.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(Ie.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(Ze.x,Ze.y,Ze.width,Ze.height),Ce===0&&(T.matrix.copy(Be.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),ue===!0&&T.cameras.push(Be)}let Re=r.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){h=i.getBinding();let Ce=h.getDepthInformation(fe[0]);Ce&&Ce.isValid&&Ce.texture&&v.init(Ce,r.renderState)}if(Re&&Re.includes("camera-access")&&g){e.state.unbindTexture(),h=i.getBinding();for(let Ce=0;Ce<fe.length;Ce++){let Ie=fe[Ce].camera;if(Ie){let Ze=f[Ie];Ze||(Ze=new nh,f[Ie]=Ze);let Be=h.getCameraImage(Ie);Ze.sourceTexture=Be}}}}for(let fe=0;fe<S.length;fe++){let ue=D[fe],Re=S[fe];ue!==null&&Re!==void 0&&Re.update(ue,ae,l||n)}oe&&oe(q,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),p=null}let We=new Ch;We.setAnimationLoop(Xe),this.setAnimationLoop=function(q){oe=q},this.dispose=function(){}}},qi=new Ii,Pv=new ft;function Nv(e,t){function i(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function r(f,m){m.color.getRGB(f.fogColor.value,Th(e)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function a(f,m,b,M,S){m.isMeshBasicMaterial?n(f,m):m.isMeshLambertMaterial?(n(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(n(f,m),d(f,m)):m.isMeshPhongMaterial?(n(f,m),h(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(n(f,m),u(f,m),m.isMeshPhysicalMaterial&&p(f,m,S)):m.isMeshMatcapMaterial?(n(f,m),g(f,m)):m.isMeshDepthMaterial?n(f,m):m.isMeshDistanceMaterial?(n(f,m),v(f,m)):m.isMeshNormalMaterial?n(f,m):m.isLineBasicMaterial?(s(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?l(f,m,b,M):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function n(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,i(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,i(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,i(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===It&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,i(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===It&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,i(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,i(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,i(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let b=t.get(m),M=b.envMap,S=b.envMapRotation;M&&(f.envMap.value=M,qi.copy(S),qi.x*=-1,qi.y*=-1,qi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),f.envMapRotation.value.setFromMatrix4(Pv.makeRotationFromEuler(qi)),f.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,i(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,i(m.aoMap,f.aoMapTransform))}function s(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,i(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,b,M){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*b,f.scale.value=M*.5,m.map&&(f.map.value=m.map,i(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,i(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,i(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,i(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function d(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function u(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,i(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,i(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,b){f.ior.value=m.ior,m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,i(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,i(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,i(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,i(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,i(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===It&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,i(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,i(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=b.texture,f.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,i(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,i(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,i(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,i(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,i(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function v(f,m){let b=t.get(m).light;f.referencePosition.value.setFromMatrixPosition(b.matrixWorld),f.nearDistance.value=b.shadow.camera.near,f.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function Lv(e,t,i,r){let a={},n={},s=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,M){let S=M.program;r.uniformBlockBinding(b,S)}function c(b,M){let S=a[b.id];S===void 0&&(g(b),S=h(b),a[b.id]=S,b.addEventListener("dispose",f));let D=M.program;r.updateUBOMapping(b,D);let A=t.render.frame;n[b.id]!==A&&(u(b),n[b.id]=A)}function h(b){let M=d();b.__bindingPointIndex=M;let S=e.createBuffer(),D=b.__size,A=b.usage;return e.bindBuffer(e.UNIFORM_BUFFER,S),e.bufferData(e.UNIFORM_BUFFER,D,A),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,M,S),S}function d(){for(let b=0;b<o;b++)if(s.indexOf(b)===-1)return s.push(b),b;return Ne("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let M=a[b.id],S=b.uniforms,D=b.__cache;e.bindBuffer(e.UNIFORM_BUFFER,M);for(let A=0,C=S.length;A<C;A++){let _=Array.isArray(S[A])?S[A]:[S[A]];for(let w=0,W=_.length;w<W;w++){let T=_[w];if(p(T,A,w,D)===!0){let k=T.__offset,B=Array.isArray(T.value)?T.value:[T.value],R=0;for(let U=0;U<B.length;U++){let O=B[U],L=v(O);typeof O=="number"||typeof O=="boolean"?(T.__data[0]=O,e.bufferSubData(e.UNIFORM_BUFFER,k+R,T.__data)):O.isMatrix3?(T.__data[0]=O.elements[0],T.__data[1]=O.elements[1],T.__data[2]=O.elements[2],T.__data[3]=0,T.__data[4]=O.elements[3],T.__data[5]=O.elements[4],T.__data[6]=O.elements[5],T.__data[7]=0,T.__data[8]=O.elements[6],T.__data[9]=O.elements[7],T.__data[10]=O.elements[8],T.__data[11]=0):(O.toArray(T.__data,R),R+=L.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,k,T.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(b,M,S,D){let A=b.value,C=M+"_"+S;if(D[C]===void 0)return typeof A=="number"||typeof A=="boolean"?D[C]=A:D[C]=A.clone(),!0;{let _=D[C];if(typeof A=="number"||typeof A=="boolean"){if(_!==A)return D[C]=A,!0}else if(_.equals(A)===!1)return _.copy(A),!0}return!1}function g(b){let M=b.uniforms,S=0,D=16;for(let C=0,_=M.length;C<_;C++){let w=Array.isArray(M[C])?M[C]:[M[C]];for(let W=0,T=w.length;W<T;W++){let k=w[W],B=Array.isArray(k.value)?k.value:[k.value];for(let R=0,U=B.length;R<U;R++){let O=B[R],L=v(O),Y=S%D,Q=Y%L.boundary,J=Y+Q;S+=Q,J!==0&&D-J<L.storage&&(S+=D-J),k.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=S,S+=L.storage}}}let A=S%D;return A>0&&(S+=D-A),b.__size=S,b.__cache={},this}function v(b){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?Le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Le("WebGLRenderer: Unsupported uniform value type.",b),M}function f(b){let M=b.target;M.removeEventListener("dispose",f);let S=s.indexOf(M.__bindingPointIndex);s.splice(S,1),e.deleteBuffer(a[M.id]),delete a[M.id],delete n[M.id]}function m(){for(let b in a)e.deleteBuffer(a[b]);s=[],a={},n={}}return{bind:l,update:c,dispose:m}}var Iv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qt=null;function Dv(){return Qt===null&&(Qt=new Ad(Iv,16,16,Ar,yi),Qt.name="DFG_LUT",Qt.minFilter=Ct,Qt.magFilter=Ct,Qt.wrapS=vi,Qt.wrapT=vi,Qt.generateMipmaps=!1,Qt.needsUpdate=!0),Qt}var yn=class{constructor(e={}){let{canvas:t=ad(),context:i=null,depth:r=!0,stencil:a=!1,alpha:n=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:u=Ft}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=n;let g=u,v=new Set([Io,Lo,No]),f=new Set([Ft,si,na,sa,Co,Po]),m=new Uint32Array(4),b=new Int32Array(4),M=null,S=null,D=[],A=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,w=!1;this._outputColorSpace=Lt;let W=0,T=0,k=null,B=-1,R=null,U=new pt,O=new pt,L=null,Y=new Ge(0),Q=0,J=t.width,ne=t.height,oe=1,Xe=null,We=null,q=new pt(0,0,J,ne),ae=new pt(0,0,J,ne),fe=!1,ue=new Bo,Re=!1,Ce=!1,Ie=new ft,Ze=new I,Be=new pt,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},vt=!1;function wt(){return k===null?oe:1}let P=i;function bt(y,F){return t.getContext(y,F)}try{let y={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r183"),t.addEventListener("webglcontextlost",$,!1),t.addEventListener("webglcontextrestored",ve,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),P===null){let F="webgl2";if(P=bt(F,y),P===null)throw bt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw Ne("WebGLRenderer: "+y.message),y}let Ue,it,ye,$e,E,x,V,j,K,X,ge,le,be,Se,ee,te,Me,we,de,ke,N,se,re;function _e(){Ue=new Ug(P),Ue.init(),N=new Tv(P,Ue),it=new Ag(P,Ue,e,N),ye=new bv(P,Ue),it.reversedDepthBuffer&&d&&ye.buffers.depth.setReversed(!0),$e=new Bg(P),E=new cv,x=new Ev(P,Ue,ye,E,it,N,$e),V=new Dg(_),j=new Gp(P),se=new Tg(P,j),K=new Og(P,j,$e,se),X=new zg(P,K,j,se,$e),we=new kg(P,it,x),ee=new Rg(E),ge=new lv(_,V,Ue,it,se,ee),le=new Nv(_,E),be=new uv,Se=new vv(Ue),Me=new Eg(_,V,ye,X,p,o),te=new Mv(_,X,it),re=new Lv(P,$e,it,ye),de=new wg(P,Ue,$e),ke=new Fg(P,Ue,$e),$e.programs=ge.programs,_.capabilities=it,_.extensions=Ue,_.properties=E,_.renderLists=be,_.shadowMap=te,_.state=ye,_.info=$e}_e(),g!==Ft&&(C=new Gg(g,t.width,t.height,r,a));let Z=new Cv(_,P);this.xr=Z,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let y=Ue.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Ue.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(y){y!==void 0&&(oe=y,this.setSize(J,ne,!1))},this.getSize=function(y){return y.set(J,ne)},this.setSize=function(y,F,H=!0){if(Z.isPresenting){Le("WebGLRenderer: Can't change size while VR device is presenting.");return}J=y,ne=F,t.width=Math.floor(y*oe),t.height=Math.floor(F*oe),H===!0&&(t.style.width=y+"px",t.style.height=F+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,y,F)},this.getDrawingBufferSize=function(y){return y.set(J*oe,ne*oe).floor()},this.setDrawingBufferSize=function(y,F,H){J=y,ne=F,oe=H,t.width=Math.floor(y*H),t.height=Math.floor(F*H),this.setViewport(0,0,y,F)},this.setEffects=function(y){if(g===Ft){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let F=0;F<y.length;F++)if(y[F].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(U)},this.getViewport=function(y){return y.copy(q)},this.setViewport=function(y,F,H,G){y.isVector4?q.set(y.x,y.y,y.z,y.w):q.set(y,F,H,G),ye.viewport(U.copy(q).multiplyScalar(oe).round())},this.getScissor=function(y){return y.copy(ae)},this.setScissor=function(y,F,H,G){y.isVector4?ae.set(y.x,y.y,y.z,y.w):ae.set(y,F,H,G),ye.scissor(O.copy(ae).multiplyScalar(oe).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(y){ye.setScissorTest(fe=y)},this.setOpaqueSort=function(y){Xe=y},this.setTransparentSort=function(y){We=y},this.getClearColor=function(y){return y.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor(...arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha(...arguments)},this.clear=function(y=!0,F=!0,H=!0){let G=0;if(y){let z=!1;if(k!==null){let ie=k.texture.format;z=v.has(ie)}if(z){let ie=k.texture.type,he=f.has(ie),me=Me.getClearColor(),pe=Me.getClearAlpha(),Pe=me.r,Oe=me.g,Ve=me.b;he?(m[0]=Pe,m[1]=Oe,m[2]=Ve,m[3]=pe,P.clearBufferuiv(P.COLOR,0,m)):(b[0]=Pe,b[1]=Oe,b[2]=Ve,b[3]=pe,P.clearBufferiv(P.COLOR,0,b))}else G|=P.COLOR_BUFFER_BIT}F&&(G|=P.DEPTH_BUFFER_BIT),H&&(G|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&P.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",$,!1),t.removeEventListener("webglcontextrestored",ve,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),Me.dispose(),be.dispose(),Se.dispose(),E.dispose(),V.dispose(),X.dispose(),se.dispose(),re.dispose(),ge.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",pl),Z.removeEventListener("sessionend",fl),ki.stop()};function $(y){y.preventDefault(),Il("WebGLRenderer: Context Lost."),w=!0}function ve(){Il("WebGLRenderer: Context Restored."),w=!1;let y=$e.autoReset,F=te.enabled,H=te.autoUpdate,G=te.needsUpdate,z=te.type;_e(),$e.autoReset=y,te.enabled=F,te.autoUpdate=H,te.needsUpdate=G,te.type=z}function Ae(y){Ne("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function _t(y){let F=y.target;F.removeEventListener("dispose",_t),qe(F)}function qe(y){ui(y),E.remove(y)}function ui(y){let F=E.get(y).programs;F!==void 0&&(F.forEach(function(H){ge.releaseProgram(H)}),y.isShaderMaterial&&ge.releaseShaderCache(y))}this.renderBufferDirect=function(y,F,H,G,z,ie){F===null&&(F=gt);let he=z.isMesh&&z.matrixWorld.determinant()<0,me=_u(y,F,H,G,z);ye.setMaterial(G,he);let pe=H.index,Pe=1;if(G.wireframe===!0){if(pe=K.getWireframeAttribute(H),pe===void 0)return;Pe=2}let Oe=H.drawRange,Ve=H.attributes.position,Te=Oe.start*Pe,Qe=(Oe.start+Oe.count)*Pe;ie!==null&&(Te=Math.max(Te,ie.start*Pe),Qe=Math.min(Qe,(ie.start+ie.count)*Pe)),pe!==null?(Te=Math.max(Te,0),Qe=Math.min(Qe,pe.count)):Ve!=null&&(Te=Math.max(Te,0),Qe=Math.min(Qe,Ve.count));let ct=Qe-Te;if(ct<0||ct===1/0)return;se.setup(z,G,me,H,pe);let nt,Ye=de;if(pe!==null&&(nt=j.get(pe),Ye=ke,Ye.setIndex(nt)),z.isMesh)G.wireframe===!0?(ye.setLineWidth(G.wireframeLinewidth*wt()),Ye.setMode(P.LINES)):Ye.setMode(P.TRIANGLES);else if(z.isLine){let ot=G.linewidth;ot===void 0&&(ot=1),ye.setLineWidth(ot*wt()),z.isLineSegments?Ye.setMode(P.LINES):z.isLineLoop?Ye.setMode(P.LINE_LOOP):Ye.setMode(P.LINE_STRIP)}else z.isPoints?Ye.setMode(P.POINTS):z.isSprite&&Ye.setMode(P.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)pn("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ye.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Ue.get("WEBGL_multi_draw"))Ye.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let ot=z._multiDrawStarts,Ee=z._multiDrawCounts,Dt=z._multiDrawCount,zi=pe?j.get(pe).bytesPerElement:1,Gt=E.get(G).currentProgram.getUniforms();for(let Zt=0;Zt<Dt;Zt++)Gt.setValue(P,"_gl_DrawID",Zt),Ye.render(ot[Zt]/zi,Ee[Zt])}else if(z.isInstancedMesh)Ye.renderInstances(Te,ct,z.count);else if(H.isInstancedBufferGeometry){let ot=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Ee=Math.min(H.instanceCount,ot);Ye.renderInstances(Te,ct,Ee)}else Ye.render(Te,ct)};function Kt(y,F,H){y.transparent===!0&&y.side===jt&&y.forceSinglePass===!1?(y.side=It,y.needsUpdate=!0,Ra(y,F,H),y.side=Li,y.needsUpdate=!0,Ra(y,F,H),y.side=jt):Ra(y,F,H)}this.compile=function(y,F,H=null){H===null&&(H=y),S=Se.get(H),S.init(F),A.push(S),H.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(S.pushLight(z),z.castShadow&&S.pushShadow(z))}),y!==H&&y.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(S.pushLight(z),z.castShadow&&S.pushShadow(z))}),S.setupLights();let G=new Set;return y.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ie=z.material;if(ie)if(Array.isArray(ie))for(let he=0;he<ie.length;he++){let me=ie[he];Kt(me,H,z),G.add(me)}else Kt(ie,H,z),G.add(ie)}),S=A.pop(),G},this.compileAsync=function(y,F,H=null){let G=this.compile(y,F,H);return new Promise(z=>{function ie(){if(G.forEach(function(he){E.get(he).currentProgram.isReady()&&G.delete(he)}),G.size===0){z(y);return}setTimeout(ie,10)}Ue.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let Wn=null;function vu(y){Wn&&Wn(y)}function pl(){ki.stop()}function fl(){ki.start()}let ki=new Ch;ki.setAnimationLoop(vu),typeof self<"u"&&ki.setContext(self),this.setAnimationLoop=function(y){Wn=y,Z.setAnimationLoop(y),y===null?ki.stop():ki.start()},Z.addEventListener("sessionstart",pl),Z.addEventListener("sessionend",fl),this.render=function(y,F){if(F!==void 0&&F.isCamera!==!0){Ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;let H=Z.enabled===!0&&Z.isPresenting===!0,G=C!==null&&(k===null||H)&&C.begin(_,k);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(F),F=Z.getCamera()),y.isScene===!0&&y.onBeforeRender(_,y,F,k),S=Se.get(y,A.length),S.init(F),A.push(S),Ie.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),ue.setFromProjectionMatrix(Ie,ii,F.reversedDepth),Ce=this.localClippingEnabled,Re=ee.init(this.clippingPlanes,Ce),M=be.get(y,D.length),M.init(),D.push(M),Z.enabled===!0&&Z.isPresenting===!0){let ie=_.xr.getDepthSensingMesh();ie!==null&&Xn(ie,F,-1/0,_.sortObjects)}Xn(y,F,0,_.sortObjects),M.finish(),_.sortObjects===!0&&M.sort(Xe,We),vt=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,vt&&Me.addToRenderList(M,y),this.info.render.frame++,Re===!0&&ee.beginShadows();let z=S.state.shadowsArray;if(te.render(z,y,F),Re===!0&&ee.endShadows(),this.info.autoReset===!0&&this.info.reset(),(G&&C.hasRenderPass())===!1){let ie=M.opaque,he=M.transmissive;if(S.setupLights(),F.isArrayCamera){let me=F.cameras;if(he.length>0)for(let pe=0,Pe=me.length;pe<Pe;pe++){let Oe=me[pe];gl(ie,he,y,Oe)}vt&&Me.render(y);for(let pe=0,Pe=me.length;pe<Pe;pe++){let Oe=me[pe];ml(M,y,Oe,Oe.viewport)}}else he.length>0&&gl(ie,he,y,F),vt&&Me.render(y),ml(M,y,F)}k!==null&&T===0&&(x.updateMultisampleRenderTarget(k),x.updateRenderTargetMipmap(k)),G&&C.end(_),y.isScene===!0&&y.onAfterRender(_,y,F),se.resetDefaultState(),B=-1,R=null,A.pop(),A.length>0?(S=A[A.length-1],Re===!0&&ee.setGlobalState(_.clippingPlanes,S.state.camera)):S=null,D.pop(),D.length>0?M=D[D.length-1]:M=null};function Xn(y,F,H,G){if(y.visible===!1)return;if(y.layers.test(F.layers)){if(y.isGroup)H=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(F);else if(y.isLight)S.pushLight(y),y.castShadow&&S.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||ue.intersectsSprite(y)){G&&Be.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Ie);let ie=X.update(y),he=y.material;he.visible&&M.push(y,ie,he,H,Be.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||ue.intersectsObject(y))){let ie=X.update(y),he=y.material;if(G&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Be.copy(y.boundingSphere.center)):(ie.boundingSphere===null&&ie.computeBoundingSphere(),Be.copy(ie.boundingSphere.center)),Be.applyMatrix4(y.matrixWorld).applyMatrix4(Ie)),Array.isArray(he)){let me=ie.groups;for(let pe=0,Pe=me.length;pe<Pe;pe++){let Oe=me[pe],Ve=he[Oe.materialIndex];Ve&&Ve.visible&&M.push(y,ie,Ve,H,Be.z,Oe)}}else he.visible&&M.push(y,ie,he,H,Be.z,null)}}let z=y.children;for(let ie=0,he=z.length;ie<he;ie++)Xn(z[ie],F,H,G)}function ml(y,F,H,G){let{opaque:z,transmissive:ie,transparent:he}=y;S.setupLightsView(H),Re===!0&&ee.setGlobalState(_.clippingPlanes,H),G&&ye.viewport(U.copy(G)),z.length>0&&Aa(z,F,H),ie.length>0&&Aa(ie,F,H),he.length>0&&Aa(he,F,H),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function gl(y,F,H,G){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[G.id]===void 0){let Ve=Ue.has("EXT_color_buffer_half_float")||Ue.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[G.id]=new ai(1,1,{generateMipmaps:!0,type:Ve?yi:Ft,minFilter:Zi,samples:Math.max(4,it.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:He.workingColorSpace})}let z=S.state.transmissionRenderTarget[G.id],ie=G.viewport||U;z.setSize(ie.z*_.transmissionResolutionScale,ie.w*_.transmissionResolutionScale);let he=_.getRenderTarget(),me=_.getActiveCubeFace(),pe=_.getActiveMipmapLevel();_.setRenderTarget(z),_.getClearColor(Y),Q=_.getClearAlpha(),Q<1&&_.setClearColor(16777215,.5),_.clear(),vt&&Me.render(H);let Pe=_.toneMapping;_.toneMapping=ri;let Oe=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),S.setupLightsView(G),Re===!0&&ee.setGlobalState(_.clippingPlanes,G),Aa(y,H,G),x.updateMultisampleRenderTarget(z),x.updateRenderTargetMipmap(z),Ue.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let Te=0,Qe=F.length;Te<Qe;Te++){let ct=F[Te],{object:nt,geometry:Ye,material:ot,group:Ee}=ct;if(ot.side===jt&&nt.layers.test(G.layers)){let Dt=ot.side;ot.side=It,ot.needsUpdate=!0,vl(nt,H,G,Ye,ot,Ee),ot.side=Dt,ot.needsUpdate=!0,Ve=!0}}Ve===!0&&(x.updateMultisampleRenderTarget(z),x.updateRenderTargetMipmap(z))}_.setRenderTarget(he,me,pe),_.setClearColor(Y,Q),Oe!==void 0&&(G.viewport=Oe),_.toneMapping=Pe}function Aa(y,F,H){let G=F.isScene===!0?F.overrideMaterial:null;for(let z=0,ie=y.length;z<ie;z++){let he=y[z],{object:me,geometry:pe,group:Pe}=he,Oe=he.material;Oe.allowOverride===!0&&G!==null&&(Oe=G),me.layers.test(H.layers)&&vl(me,F,H,pe,Oe,Pe)}}function vl(y,F,H,G,z,ie){y.onBeforeRender(_,F,H,G,z,ie),y.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),z.onBeforeRender(_,F,H,G,y,ie),z.transparent===!0&&z.side===jt&&z.forceSinglePass===!1?(z.side=It,z.needsUpdate=!0,_.renderBufferDirect(H,F,G,z,y,ie),z.side=Li,z.needsUpdate=!0,_.renderBufferDirect(H,F,G,z,y,ie),z.side=jt):_.renderBufferDirect(H,F,G,z,y,ie),y.onAfterRender(_,F,H,G,z,ie)}function Ra(y,F,H){F.isScene!==!0&&(F=gt);let G=E.get(y),z=S.state.lights,ie=S.state.shadowsArray,he=z.state.version,me=ge.getParameters(y,z.state,ie,F,H),pe=ge.getProgramCacheKey(me),Pe=G.programs;G.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?F.environment:null,G.fog=F.fog;let Oe=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;G.envMap=V.get(y.envMap||G.environment,Oe),G.envMapRotation=G.environment!==null&&y.envMap===null?F.environmentRotation:y.envMapRotation,Pe===void 0&&(y.addEventListener("dispose",_t),Pe=new Map,G.programs=Pe);let Ve=Pe.get(pe);if(Ve!==void 0){if(G.currentProgram===Ve&&G.lightsStateVersion===he)return xl(y,me),Ve}else me.uniforms=ge.getUniforms(y),y.onBeforeCompile(me,_),Ve=ge.acquireProgram(me,pe),Pe.set(pe,Ve),G.uniforms=me.uniforms;let Te=G.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Te.clippingPlanes=ee.uniform),xl(y,me),G.needsLights=yu(y),G.lightsStateVersion=he,G.needsLights&&(Te.ambientLightColor.value=z.state.ambient,Te.lightProbe.value=z.state.probe,Te.directionalLights.value=z.state.directional,Te.directionalLightShadows.value=z.state.directionalShadow,Te.spotLights.value=z.state.spot,Te.spotLightShadows.value=z.state.spotShadow,Te.rectAreaLights.value=z.state.rectArea,Te.ltc_1.value=z.state.rectAreaLTC1,Te.ltc_2.value=z.state.rectAreaLTC2,Te.pointLights.value=z.state.point,Te.pointLightShadows.value=z.state.pointShadow,Te.hemisphereLights.value=z.state.hemi,Te.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Te.spotLightMatrix.value=z.state.spotLightMatrix,Te.spotLightMap.value=z.state.spotLightMap,Te.pointShadowMatrix.value=z.state.pointShadowMatrix),G.currentProgram=Ve,G.uniformsList=null,Ve}function _l(y){if(y.uniformsList===null){let F=y.currentProgram.getUniforms();y.uniformsList=cn.seqWithValue(F.seq,y.uniforms)}return y.uniformsList}function xl(y,F){let H=E.get(y);H.outputColorSpace=F.outputColorSpace,H.batching=F.batching,H.batchingColor=F.batchingColor,H.instancing=F.instancing,H.instancingColor=F.instancingColor,H.instancingMorph=F.instancingMorph,H.skinning=F.skinning,H.morphTargets=F.morphTargets,H.morphNormals=F.morphNormals,H.morphColors=F.morphColors,H.morphTargetsCount=F.morphTargetsCount,H.numClippingPlanes=F.numClippingPlanes,H.numIntersection=F.numClipIntersection,H.vertexAlphas=F.vertexAlphas,H.vertexTangents=F.vertexTangents,H.toneMapping=F.toneMapping}function _u(y,F,H,G,z){F.isScene!==!0&&(F=gt),x.resetTextureUnits();let ie=F.fog,he=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?F.environment:null,me=k===null?_.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Rr,pe=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Pe=V.get(G.envMap||he,pe),Oe=G.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Ve=!!H.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Te=!!H.morphAttributes.position,Qe=!!H.morphAttributes.normal,ct=!!H.morphAttributes.color,nt=ri;G.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(nt=_.toneMapping);let Ye=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ot=Ye!==void 0?Ye.length:0,Ee=E.get(G),Dt=S.state.lights;if(Re===!0&&(Ce===!0||y!==R)){let ut=y===R&&G.id===B;ee.setState(G,y,ut)}let zi=!1;G.version===Ee.__version?(Ee.needsLights&&Ee.lightsStateVersion!==Dt.state.version||Ee.outputColorSpace!==me||z.isBatchedMesh&&Ee.batching===!1||!z.isBatchedMesh&&Ee.batching===!0||z.isBatchedMesh&&Ee.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ee.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ee.instancing===!1||!z.isInstancedMesh&&Ee.instancing===!0||z.isSkinnedMesh&&Ee.skinning===!1||!z.isSkinnedMesh&&Ee.skinning===!0||z.isInstancedMesh&&Ee.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ee.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ee.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ee.instancingMorph===!1&&z.morphTexture!==null||Ee.envMap!==Pe||G.fog===!0&&Ee.fog!==ie||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==ee.numPlanes||Ee.numIntersection!==ee.numIntersection)||Ee.vertexAlphas!==Oe||Ee.vertexTangents!==Ve||Ee.morphTargets!==Te||Ee.morphNormals!==Qe||Ee.morphColors!==ct||Ee.toneMapping!==nt||Ee.morphTargetsCount!==ot)&&(zi=!0):(zi=!0,Ee.__version=G.version);let Gt=Ee.currentProgram;zi===!0&&(Gt=Ra(G,F,z));let Zt=!1,Vi=!1,nr=!1,Je=Gt.getUniforms(),Et=Ee.uniforms;if(ye.useProgram(Gt.program)&&(Zt=!0,Vi=!0,nr=!0),G.id!==B&&(B=G.id,Vi=!0),Zt||R!==y){ye.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),Je.setValue(P,"projectionMatrix",y.projectionMatrix),Je.setValue(P,"viewMatrix",y.matrixWorldInverse);let ut=Je.map.cameraPosition;ut!==void 0&&ut.setValue(P,Ze.setFromMatrixPosition(y.matrixWorld)),it.logarithmicDepthBuffer&&Je.setValue(P,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Je.setValue(P,"isOrthographic",y.isOrthographicCamera===!0),R!==y&&(R=y,Vi=!0,nr=!0)}if(Ee.needsLights&&(Dt.state.directionalShadowMap.length>0&&Je.setValue(P,"directionalShadowMap",Dt.state.directionalShadowMap,x),Dt.state.spotShadowMap.length>0&&Je.setValue(P,"spotShadowMap",Dt.state.spotShadowMap,x),Dt.state.pointShadowMap.length>0&&Je.setValue(P,"pointShadowMap",Dt.state.pointShadowMap,x)),z.isSkinnedMesh){Je.setOptional(P,z,"bindMatrix"),Je.setOptional(P,z,"bindMatrixInverse");let ut=z.skeleton;ut&&(ut.boneTexture===null&&ut.computeBoneTexture(),Je.setValue(P,"boneTexture",ut.boneTexture,x))}z.isBatchedMesh&&(Je.setOptional(P,z,"batchingTexture"),Je.setValue(P,"batchingTexture",z._matricesTexture,x),Je.setOptional(P,z,"batchingIdTexture"),Je.setValue(P,"batchingIdTexture",z._indirectTexture,x),Je.setOptional(P,z,"batchingColorTexture"),z._colorsTexture!==null&&Je.setValue(P,"batchingColorTexture",z._colorsTexture,x));let bi=H.morphAttributes;if((bi.position!==void 0||bi.normal!==void 0||bi.color!==void 0)&&we.update(z,H,Gt),(Vi||Ee.receiveShadow!==z.receiveShadow)&&(Ee.receiveShadow=z.receiveShadow,Je.setValue(P,"receiveShadow",z.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&F.environment!==null&&(Et.envMapIntensity.value=F.environmentIntensity),Et.dfgLUT!==void 0&&(Et.dfgLUT.value=Dv()),Vi&&(Je.setValue(P,"toneMappingExposure",_.toneMappingExposure),Ee.needsLights&&xu(Et,nr),ie&&G.fog===!0&&le.refreshFogUniforms(Et,ie),le.refreshMaterialUniforms(Et,G,oe,ne,S.state.transmissionRenderTarget[y.id]),cn.upload(P,_l(Ee),Et,x)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(cn.upload(P,_l(Ee),Et,x),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Je.setValue(P,"center",z.center),Je.setValue(P,"modelViewMatrix",z.modelViewMatrix),Je.setValue(P,"normalMatrix",z.normalMatrix),Je.setValue(P,"modelMatrix",z.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let ut=G.uniformsGroups;for(let Xr=0,sr=ut.length;Xr<sr;Xr++){let yl=ut[Xr];re.update(yl,Gt),re.bind(yl,Gt)}}return Gt}function xu(y,F){y.ambientLightColor.needsUpdate=F,y.lightProbe.needsUpdate=F,y.directionalLights.needsUpdate=F,y.directionalLightShadows.needsUpdate=F,y.pointLights.needsUpdate=F,y.pointLightShadows.needsUpdate=F,y.spotLights.needsUpdate=F,y.spotLightShadows.needsUpdate=F,y.rectAreaLights.needsUpdate=F,y.hemisphereLights.needsUpdate=F}function yu(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(y,F,H){let G=E.get(y);G.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),E.get(y.texture).__webglTexture=F,E.get(y.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:H,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,F){let H=E.get(y);H.__webglFramebuffer=F,H.__useDefaultFramebuffer=F===void 0};let Su=P.createFramebuffer();this.setRenderTarget=function(y,F=0,H=0){k=y,W=F,T=H;let G=null,z=!1,ie=!1;if(y){let he=E.get(y);if(he.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(P.FRAMEBUFFER,he.__webglFramebuffer),U.copy(y.viewport),O.copy(y.scissor),L=y.scissorTest,ye.viewport(U),ye.scissor(O),ye.setScissorTest(L),B=-1;return}else if(he.__webglFramebuffer===void 0)x.setupRenderTarget(y);else if(he.__hasExternalTextures)x.rebindTextures(y,E.get(y.texture).__webglTexture,E.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Pe=y.depthTexture;if(he.__boundDepthTexture!==Pe){if(Pe!==null&&E.has(Pe)&&(y.width!==Pe.image.width||y.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");x.setupDepthRenderbuffer(y)}}let me=y.texture;(me.isData3DTexture||me.isDataArrayTexture||me.isCompressedArrayTexture)&&(ie=!0);let pe=E.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(pe[F])?G=pe[F][H]:G=pe[F],z=!0):y.samples>0&&x.useMultisampledRTT(y)===!1?G=E.get(y).__webglMultisampledFramebuffer:Array.isArray(pe)?G=pe[H]:G=pe,U.copy(y.viewport),O.copy(y.scissor),L=y.scissorTest}else U.copy(q).multiplyScalar(oe).floor(),O.copy(ae).multiplyScalar(oe).floor(),L=fe;if(H!==0&&(G=Su),ye.bindFramebuffer(P.FRAMEBUFFER,G)&&ye.drawBuffers(y,G),ye.viewport(U),ye.scissor(O),ye.setScissorTest(L),z){let he=E.get(y.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+F,he.__webglTexture,H)}else if(ie){let he=F;for(let me=0;me<y.textures.length;me++){let pe=E.get(y.textures[me]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+me,pe.__webglTexture,H,he)}}else if(y!==null&&H!==0){let he=E.get(y.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,he.__webglTexture,H)}B=-1},this.readRenderTargetPixels=function(y,F,H,G,z,ie,he,me=0){if(!(y&&y.isWebGLRenderTarget)){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pe=E.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&he!==void 0&&(pe=pe[he]),pe){ye.bindFramebuffer(P.FRAMEBUFFER,pe);try{let Pe=y.textures[me],Oe=Pe.format,Ve=Pe.type;if(y.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+me),!it.textureFormatReadable(Oe)){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!it.textureTypeReadable(Ve)){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=y.width-G&&H>=0&&H<=y.height-z&&P.readPixels(F,H,G,z,N.convert(Oe),N.convert(Ve),ie)}finally{let Pe=k!==null?E.get(k).__webglFramebuffer:null;ye.bindFramebuffer(P.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(y,F,H,G,z,ie,he,me=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pe=E.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&he!==void 0&&(pe=pe[he]),pe)if(F>=0&&F<=y.width-G&&H>=0&&H<=y.height-z){ye.bindFramebuffer(P.FRAMEBUFFER,pe);let Pe=y.textures[me],Oe=Pe.format,Ve=Pe.type;if(y.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+me),!it.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!it.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Te=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Te),P.bufferData(P.PIXEL_PACK_BUFFER,ie.byteLength,P.STREAM_READ),P.readPixels(F,H,G,z,N.convert(Oe),N.convert(Ve),0);let Qe=k!==null?E.get(k).__webglFramebuffer:null;ye.bindFramebuffer(P.FRAMEBUFFER,Qe);let ct=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await nd(P,ct,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Te),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ie),P.deleteBuffer(Te),P.deleteSync(ct),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,F=null,H=0){let G=Math.pow(2,-H),z=Math.floor(y.image.width*G),ie=Math.floor(y.image.height*G),he=F!==null?F.x:0,me=F!==null?F.y:0;x.setTexture2D(y,0),P.copyTexSubImage2D(P.TEXTURE_2D,H,0,0,he,me,z,ie),ye.unbindTexture()};let Mu=P.createFramebuffer(),bu=P.createFramebuffer();this.copyTextureToTexture=function(y,F,H=null,G=null,z=0,ie=0){let he,me,pe,Pe,Oe,Ve,Te,Qe,ct,nt=y.isCompressedTexture?y.mipmaps[ie]:y.image;if(H!==null)he=H.max.x-H.min.x,me=H.max.y-H.min.y,pe=H.isBox3?H.max.z-H.min.z:1,Pe=H.min.x,Oe=H.min.y,Ve=H.isBox3?H.min.z:0;else{let Et=Math.pow(2,-z);he=Math.floor(nt.width*Et),me=Math.floor(nt.height*Et),y.isDataArrayTexture?pe=nt.depth:y.isData3DTexture?pe=Math.floor(nt.depth*Et):pe=1,Pe=0,Oe=0,Ve=0}G!==null?(Te=G.x,Qe=G.y,ct=G.z):(Te=0,Qe=0,ct=0);let Ye=N.convert(F.format),ot=N.convert(F.type),Ee;F.isData3DTexture?(x.setTexture3D(F,0),Ee=P.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(x.setTexture2DArray(F,0),Ee=P.TEXTURE_2D_ARRAY):(x.setTexture2D(F,0),Ee=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,F.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,F.unpackAlignment);let Dt=P.getParameter(P.UNPACK_ROW_LENGTH),zi=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Gt=P.getParameter(P.UNPACK_SKIP_PIXELS),Zt=P.getParameter(P.UNPACK_SKIP_ROWS),Vi=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,nt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,nt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Pe),P.pixelStorei(P.UNPACK_SKIP_ROWS,Oe),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ve);let nr=y.isDataArrayTexture||y.isData3DTexture,Je=F.isDataArrayTexture||F.isData3DTexture;if(y.isDepthTexture){let Et=E.get(y),bi=E.get(F),ut=E.get(Et.__renderTarget),Xr=E.get(bi.__renderTarget);ye.bindFramebuffer(P.READ_FRAMEBUFFER,ut.__webglFramebuffer),ye.bindFramebuffer(P.DRAW_FRAMEBUFFER,Xr.__webglFramebuffer);for(let sr=0;sr<pe;sr++)nr&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,E.get(y).__webglTexture,z,Ve+sr),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,E.get(F).__webglTexture,ie,ct+sr)),P.blitFramebuffer(Pe,Oe,he,me,Te,Qe,he,me,P.DEPTH_BUFFER_BIT,P.NEAREST);ye.bindFramebuffer(P.READ_FRAMEBUFFER,null),ye.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(z!==0||y.isRenderTargetTexture||E.has(y)){let Et=E.get(y),bi=E.get(F);ye.bindFramebuffer(P.READ_FRAMEBUFFER,Mu),ye.bindFramebuffer(P.DRAW_FRAMEBUFFER,bu);for(let ut=0;ut<pe;ut++)nr?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Et.__webglTexture,z,Ve+ut):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Et.__webglTexture,z),Je?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,bi.__webglTexture,ie,ct+ut):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,bi.__webglTexture,ie),z!==0?P.blitFramebuffer(Pe,Oe,he,me,Te,Qe,he,me,P.COLOR_BUFFER_BIT,P.NEAREST):Je?P.copyTexSubImage3D(Ee,ie,Te,Qe,ct+ut,Pe,Oe,he,me):P.copyTexSubImage2D(Ee,ie,Te,Qe,Pe,Oe,he,me);ye.bindFramebuffer(P.READ_FRAMEBUFFER,null),ye.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Je?y.isDataTexture||y.isData3DTexture?P.texSubImage3D(Ee,ie,Te,Qe,ct,he,me,pe,Ye,ot,nt.data):F.isCompressedArrayTexture?P.compressedTexSubImage3D(Ee,ie,Te,Qe,ct,he,me,pe,Ye,nt.data):P.texSubImage3D(Ee,ie,Te,Qe,ct,he,me,pe,Ye,ot,nt):y.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ie,Te,Qe,he,me,Ye,ot,nt.data):y.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ie,Te,Qe,nt.width,nt.height,Ye,nt.data):P.texSubImage2D(P.TEXTURE_2D,ie,Te,Qe,he,me,Ye,ot,nt);P.pixelStorei(P.UNPACK_ROW_LENGTH,Dt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,zi),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Gt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Zt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Vi),ie===0&&F.generateMipmaps&&P.generateMipmap(Ee),ye.unbindTexture()},this.initRenderTarget=function(y){E.get(y).__webglFramebuffer===void 0&&x.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?x.setTextureCube(y,0):y.isData3DTexture?x.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?x.setTexture2DArray(y,0):x.setTexture2D(y,0),ye.unbindTexture()},this.resetState=function(){W=0,T=0,k=null,ye.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=He._getDrawingBufferColorSpace(e),t.unpackColorSpace=He._getUnpackColorSpace()}};var Sn=[{id:"brass",name:"Brass Rookie",grade:"\u5165\u9580",price:0,speed:1,zone:8,color:"#d2a372",text:"\u9EC3\u9285\u93E2\u8EAB\u53CA\u8C61\u7259\u767D\u93E2\u7FFC\u3002"},{id:"silver",name:"Silver Vector",grade:"\u7CBE\u826F",price:450,speed:.94,zone:10,color:"#75d8dc",text:"\u9280\u8272\u8ECA\u524A\u93E2\u8EAB\u53CA\u9752\u85CD\u93E2\u7FFC\u3002"},{id:"carbon",name:"Carbon Strike",grade:"\u7A00\u6709",price:1200,speed:.88,zone:12,color:"#c2ed79",text:"\u77F3\u58A8\u8272\u93E2\u8EAB\u53CA\u87A2\u5149\u9752\u93E2\u7FFC\u3002"},{id:"phantom",name:"Phantom X",grade:"\u53F2\u8A69",price:3e3,speed:.83,zone:14,color:"#ba9cf5",text:"\u555E\u9ED1\u93E2\u8EAB\u53CA\u6DF1\u7D2B\u7AF6\u8CFD\u93E2\u7FFC\u3002"},{id:"apex",name:"Apex Champion",grade:"\u50B3\u5947",price:6500,speed:.78,zone:16,color:"#f2b958",text:"\u91D1\u8272\u9226\u7CFB\u5916\u89C0\u53CA\u6A59\u7D05\u7AF6\u8CFD\u93E2\u7FFC\u3002"},{id:"crown",name:"Grand Final Edition",grade:"\u8CFD\u4E8B\u9650\u5B9A",price:null,speed:.79,zone:16,color:"#ffd98b",text:"\u4E16\u754C\u7E3D\u6C7A\u8CFD\u51A0\u8ECD\u5C08\u5C6C\u98DB\u93E2\u3002"}],_a=[{id:"barrel",label:"Barrel \xB7 \u93E2\u8EAB",name:"Micro Groove",stat:"precision",description:"\u7A0D\u6E1B X \u8EF8\u6383\u7784\u901F\u5EA6",price:300},{id:"shaft",label:"Shaft \xB7 \u93E2\u687F",name:"Carbon Link",stat:"stability",description:"\u7A0D\u6E1B Y \u8EF8\u6383\u7784\u901F\u5EA6",price:420},{id:"flight",label:"Flight \xB7 \u93E2\u7FFC",name:"Stable Wing",stat:"control",description:"\u6E1B\u6162\u96D9\u8EF8\u6307\u91DD",price:520},{id:"tip",label:"Tip \xB7 \u93E2\u91DD",name:"Flex Point",stat:"forgiveness",description:"\u52A0\u95CA\u9776\u9762\u6383\u7784\u7DDA\uFF0C\u65B9\u4FBF\u8FA8\u8B58",price:620},{id:"jade",slot:"flight",label:"Flight \xB7 \u93E2\u7FFC",name:"Harbour Jade",stat:"control",description:"\u6E1B\u6162\u96D9\u8EF8\u6307\u91DD \xB7 \u9999\u6E2F\u51A0\u8ECD\u9650\u5B9A",price:null}];var xa=[20,1,18,4,13,6,10,15,2,17,3,19,7,16,8,11,14,9,12,5],rr=[20,19,18,17,16,15,25],et={inner:9,outer:21,tripleIn:87,tripleOut:103,doubleIn:141,doubleOut:157},bn=e=>e.reduce((t,i)=>t+i,0);function Mn(e,t="S"){if(e===25)return{x:t==="D"?0:15,y:0};let i=xa.indexOf(e)*Math.PI/10,r={S:119,T:95,D:149}[t];return{x:Math.sin(i)*r,y:-Math.cos(i)*r}}function Di({x:e,y:t},i=!1){let r=Math.hypot(e,t);if(r>et.doubleOut)return{n:0,m:0,score:0,label:"MISS"};let a=r<=et.outer?25:xa[Math.floor((Math.atan2(e,-t)/(Math.PI/10)+20.5)%20)],n=r<=et.inner||r>=et.doubleIn?2:r>=et.tripleIn&&r<=et.tripleOut?3:1;return{n:a,m:n,score:a===25&&i?50:a*n,label:a===25?n===2?"D-BULL":"S-BULL":" SDT"[n]+a}}function En(e,t){return e.m>0&&(t==="open"||e.m===2||t==="master"&&e.m===3)}var Oh=xa.toSorted((e,t)=>t-e).flatMap(e=>["T","D","S"].map(t=>Mn(e,t)));Oh.push(Mn(25,"D"),Mn(25));var Xo=new Map;function Tn(e,t,i,r){let a=[e,t,i,Number(r)].join("/");if(Xo.has(a))return Xo.get(a);if(e<=0||e>60*t||!t||e===1&&i!=="open")return null;let n=Oh.map(l=>({p:l,h:Di(l,r)})),s=n.filter(({h:l})=>l.score===e&&En(l,i)).sort((l,c)=>Uh(c.h)-Uh(l.h))[0],o=s?[s]:null;if(!o&&t>1)for(let l of n.toSorted((c,h)=>h.h.score-c.h.score)){if(l.h.score>=e)continue;let c=Tn(e-l.h.score,t-1,i,r);if(c&&(!o||c.length+1<o.length)&&(o=[l,...c]),o?.length===Math.ceil(e/60)&&o.length<=2)break}return Xo.set(a,o),o}function Uh(e){return e.n===16&&e.m===2?125:e.n===25?40+e.m:e.m===2?68+e.n:45+e.m}function jo(e,t,i){if(!rr.includes(i.n)||e.marks[i.n]===3&&t.marks[i.n]===3)return 0;let r=e.marks[i.n];return e.marks[i.n]=Math.min(3,r+i.m),t.marks[i.n]<3&&(e.score+=Math.max(0,r+i.m-3)*i.n),t.marks[i.n]===3?e.marks[i.n]-r:i.m}function Fh(e,t){if(e.length!==3)return[];let i=e.map(a=>a.hit);if(i.every(a=>a.n===25))return["Hat Trick"];if(i.every(a=>a.n===20&&a.m===3))return["Ton 80"];if(t==="cricket")return e.every(a=>a.effective>0&&a.hit.m===3)&&new Set(i.map(a=>a.n)).size===3?["White Horse"]:[];if(i.every(a=>a.n===i[0].n&&a.m===i[0].m&&a.m>=2))return["Three in a Bed"];let r=bn(i.map(a=>a.score));return r>=151?["High Ton"]:r>=100?["Low Ton"]:[]}function Uv(e,t,i){let r=e.x-t.x,a=e.y-t.y,n=Math.hypot(r,a),s=i?-.45:.45,o=Math.max(0,Math.min(14,r*s+a*.893)),l=r-o*s,c=a-o*.893,h=Math.hypot(l,c),d=3.2+o/14*1.35;if(h>=d)return null;if(n<=.65)return{bounce:!0};let u=5.4*(1-h/d),p=h<.001?{x:.893,y:-s}:{x:l/h,y:c/h};return{x:p.x*u,y:p.y*u}}function Bh(e,t,i){let r=e.x,a=e.y,n=!1;for(let s of t){if(!s.hit.m)continue;let o=Uv({x:r,y:a},s.landing,i===1);if(o?.bounce)return{contact:"bounce",landing:{x:r,y:a}};o&&(n=!0,r+=o.x,a+=o.y)}return{contact:n?"brush":null,landing:{x:r,y:a}}}function qo(e,t,i){let r=Math.sin(e.x*.033+e.y*.025+(i+1)*1.57)*.24;return{angle:(t?Math.PI*.65:Math.PI*.35)+r,length:19+1.6*Math.cos(e.y*.05+i)}}function Ov(e,t){let{x:i,y:r}=t.landing,{angle:a,length:n}=t.pose,s=Math.cos(a),o=Math.sin(a),l=e.x-i,c=e.y-r;if(Math.hypot(l,c)<=.52)return{bounce:!0,part:"tip"};let d=l*s+c*o,u=Math.max(0,Math.min(1,d/n)),p=u<.22?2.15:u<.52?3.7:u<.72?2:4.35,g=l-u*n*s,v=c-u*n*o,f=Math.hypot(g,v);if(f>=p)return null;let m=u<.22?"tip":u<.52?"barrel":u<.72?"shaft":"flight",b={tip:4.1,barrel:5.8,shaft:3.6,flight:2.95}[m]*(1-f/p);return{part:m,x:f>1e-4?g/f*b:-o*b,y:f>1e-4?v/f*b:s*b}}function kh(e,t,i){let r={...e},a=[];for(let[n,s]of t.entries()){if(!s.hit.m)continue;let o=Ov(r,s);if(o){if(a.push({pin:n,part:o.part,at:{...r}}),o.bounce)return{landing:r,contact:"bounce",contacts:a};r.x+=o.x,r.y+=o.y}}return{landing:r,contact:a.length?"brush":null,contacts:a,pose:qo(r,i,t.length)}}var ya={"checkout-96":{name:"\u4E09\u93E2\u7D50 96",mode:"501",level:3,score:[96,32],description:"\u4F60\u53EA\u6709\u4E00\u8F2A\u4E09\u93E2\u3002\u5C0D\u624B\u5DF2\u7D93\u5269 D16\u3002"},"cricket-save":{name:"Cricket \u53CD\u64CA",mode:"cricket",level:3,score:[0,25],description:"\u843D\u5F8C 25 \u5206\u3002\u4F60\u5C1A\u6B20\u4E00\u500B 20\uFF0C\u5C0D\u624B\u5C1A\u6B20\u4E00\u500B Bull\u3002"}};function zh(e){let t=Object.hasOwn(ya,e)?ya[e]:null;return t?{mode:t.mode,level:t.level,out:"double",pressure:e}:null}function Vh(e){let t=ya[e.config.pressure];e.players.forEach((i,r)=>{if(i.score=t.score[r],e.mode==="cricket"){for(let a of Object.keys(i.marks))i.marks[a]=3;i.marks[r?25:20]=2}})}var Fv=4.3,Sa=3,Bv=.2,Gh={n:0,m:0,score:0,label:"BOUNCE OUT"};function kv(e,t){return t.some(i=>i.hit.m&&Math.hypot(i.landing.x-e.x,i.landing.y-e.y)<=Fv)}var zv=()=>({darts:0,points:0,marksHit:0,bulls:0,triples:0,distance:0,trained:0,awards:{}}),Hh=e=>({score:e==="501"?501:0,marks:Object.fromEntries(rr.map(t=>[t,0])),...zv()}),Yo=class{constructor(t){this.config=t,this.rules=t.rules??Sa,this.mode=t.mode,this.players=[Hh(this.mode),Hh(this.mode)],this.turn=t.first??0,this.first=this.turn,this.cork=t.cork&&!this.single?{pair:1,shots:[],winner:null}:null,this.log=[],t.pressure&&Vh(this),t.daily?.kind==="checkout"&&(this.players[0].score=t.daily.start),this.round=1,this.darts=[],this.history=[],this.startScore=this.active.score,this.result=null}get active(){return this.players[this.turn]}get rival(){return this.players[1-this.turn]}get single(){return!!this.config.daily||["practice","count"].includes(this.mode)}get deciding(){return this.cork!==null&&this.cork.winner===null}get turnEnded(){return this.darts.length===3||!!this.bust}get maxRounds(){return this.config.pressure?1:this.config.daily?this.config.daily.limit/3:{count:8,cricket:30,501:25,practice:1/0}[this.mode]}get fat(){return this.mode==="501"&&this.config.fat}get route(){return this.mode==="501"?Tn(this.active.score,3-this.darts.length,this.config.out,this.fat):null}canClinch(t,i){if(this.deciding||this.single||!i?.m)return!1;let r=this.players[t];if(this.mode==="501")return i.score===r.score&&En(i,this.config.out);if(this.mode!=="cricket")return!1;let a={score:r.score,marks:{...r.marks}},n=this.players[1-t];return jo(a,n,i),rr.every(s=>a.marks[s]===3)&&a.score>=n.score}onMatchPoint(t){return this.deciding||this.single||this.result?!1:this.mode==="501"?!!Tn(this.players[t].score,1,this.config.out,this.fat):this.mode!=="cricket"?!1:rr.some(i=>this.canClinch(t,{n:i,m:i===25?2:3,score:i*(i===25?2:3)}))}throwCork(t,i){let r=this.turn,a=Di(t),n=Math.hypot(t.x,t.y),s={hit:a,landing:t,entry:t,aim:i,contact:null},o=this.cork.shots[0];if(this.cork.shots.push({side:r,distance:n,valid:n<=et.doubleOut}),!o)return this.turn=1-r,{dart:s,awards:[],phase:"cork",side:r};let l=this.cork.shots[1],c=o.valid===l.valid&&(!l.valid||Math.abs(l.distance-o.distance)<=Bv);if(c)return this.cork.pair++,this.cork.shots=[],{dart:s,awards:[],phase:"cork",side:r,tied:c,previous:o,current:l};let h=!l.valid||o.valid&&o.distance<l.distance?o.side:l.side;return this.cork.winner=h,this.first=this.turn=h,this.startScore=this.active.score,{dart:s,awards:[],phase:"cork",side:r,winner:h,previous:o,current:l}}preview(t){if(this.deciding)return{landing:t,hit:Di(t),entry:t,contact:null};let i=Di(t,this.fat);if(this.rules===1){let a=i.m&&kv(t,this.darts);return{landing:t,hit:a?Gh:i,entry:t,contact:a?"bounce":null}}let r=this.rules===2?Bh(t,this.darts,this.turn):kh(t,this.darts,this.turn);return{...r,entry:t,hit:r.contact==="bounce"?Gh:Di(r.landing,this.fat)}}throw(t,i){if(this.result||this.darts.length>=3||this.bust)return null;if(this.mode!=="practice"&&this.log.push([t.x,t.y,i.x,i.y]),this.deciding)return this.throwCork(t,i);let r=this.preview(t),{hit:a,landing:n}=r,s=this.config.daily,o=this.active,l=[],c=0,h=!1;if(o.darts++,o.bulls+=+(a.n===25),o.triples+=+(a.m===3),a.n===25&&l.push("Bull"),this.mode==="501"){let p=o.score-a.score;h=p===0&&En(a,this.config.out),this.bust=p<0||p===0&&!h||p===1&&this.config.out!=="open",o.score=this.bust?this.startScore:p}else if(this.mode==="cricket")c=jo(o,this.rival,a),o.marksHit+=c,h=rr.every(p=>o.marks[p]===3)&&o.score>=this.rival.score;else if(o.score+=s?.kind==="power"&&a.n!==25&&a.m!==3?0:a.score,this.mode==="practice"){let{drill:p}=this.config,g=Di(i);o.distance+=Math.hypot(i.x-n.x,i.y-n.y);let v=p==="bull"?a.n===25:p==="triple"||p==="guided"?a.n===20&&a.m===3:p==="double"?a.m===2&&a.n===g.n:a.n>0&&a.n===g.n&&a.m===g.m;o.trained+=Number(v)}let d={...r,aim:i,effective:c};this.darts.push(d),this.bust||l.push(...Fh(this.darts,this.mode)),this.bust&&l.push("Bust"),h&&l.push("Game Shot");for(let p of l)o.awards[p]=(o.awards[p]??0)+1;let u=h||this.bust||this.darts.length===3;if(u){let p=this.mode==="501"?this.startScore-o.score:o.score-this.startScore;o.points+=p,this.history.push({round:this.round,turn:this.turn,darts:[...this.darts],points:p,bust:!!this.bust}),this.history.length>80&&this.history.shift(),h?this.result={winner:this.turn,reason:"checkout"}:this.round>=this.maxRounds&&(this.single||this.turn===1-this.first)&&(this.result={winner:this.config.pressure?1:this.single?+(s?.kind==="checkout"):this.decide(),reason:"roundLimit"})}return{dart:d,awards:l,end:u,result:this.result}}decide(){let[t,i]=this.players,r=this.mode==="501"?i.score-t.score:t.score-i.score||bn(Object.values(t.marks))-bn(Object.values(i.marks));return r===0?-1:+(r<0)}advance(){this.result||!this.turnEnded||((this.single||this.turn===1-this.first)&&this.round++,this.turn=this.single?0:1-this.turn,this.darts=[],this.bust=!1,this.startScore=this.active.score)}};function Wh(e,t,i=()=>{}){let r=new Yo(e);for(let[a,n,s,o]of t){if(r.result)return null;let l=r.turn,c=r.cork?.pair,h=r.throw({x:a,y:n},{x:s,y:o});i(r,h,l,c),h.end&&!r.result&&r.advance()}return r}var Xh=[40,54,62,76,82,96,104,121,130,141,152,161,170],Vv=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Hong_Kong",year:"numeric",month:"2-digit",day:"2-digit"});function Gv(e=new Date){let t=Object.fromEntries(Vv.formatToParts(e).map(({type:i,value:r})=>[i,r]));return`${t.year}-${t.month}-${t.day}`}function Ma(e=Gv()){if(typeof e!="string"||!/^\d{4}-\d{2}-\d{2}$/.test(e))return null;let t=Date.parse(e+"T00:00:00Z")/864e5;return!Number.isInteger(t)||t<0||new Date(t*864e5).toISOString().slice(0,10)!==e?null:t%2?{date:e,kind:"checkout",start:Xh[(t-1)/2%Xh.length],limit:9}:{date:e,kind:"power",start:0,limit:24}}function Jo(e){return{mode:e.kind==="checkout"?"501":"count",out:"double",daily:e}}var jh={arcade:{label:"\u4F11\u9592",speed:{X:1,Y:1},spread:1.12,limited:!1},competitive:{label:"\u7AF6\u6280",speed:{X:1.42,Y:1.55},spread:.88,limited:!1},champion:{label:"\u51A0\u8ECD",speed:{X:1.66,Y:1.86},spread:.73,limited:!0}};function hi(e,t="competitive"){return Object.hasOwn(jh,e)?e:t}var wn=[{name:"\u963F\u6717\u30FB\u6881",tier:"Beginner",style:"\u5B88\u52E2",spread:48,cricket:49,ppd:[10,15],mpr:[.8,1.3]},{name:"Mina Park",tier:"Amateur",style:"Bull \u5C08\u5BB6",spread:23,cricket:37,ppd:[15,20],mpr:[1.3,2]},{name:"\u96BC\u4EBA\u30FB\u68EE",tier:"Intermediate",style:"\u9032\u653B\u578B",spread:16.8,cricket:22,ppd:[20,25],mpr:[2,2.8]},{name:"Rhea Santos",tier:"Advanced",style:"\u5B88\u52E2",spread:14.1,cricket:15.8,ppd:[25,30],mpr:[2.8,3.5]},{name:"Elias Voss",tier:"Professional",style:"Triple \u5C08\u5BB6",spread:11.3,cricket:12,ppd:[30,35],mpr:[3.5,4.5]},{name:"Avery Cole",tier:"Elite",style:"Triple \u5C08\u5BB6",spread:9.4,cricket:9.6,ppd:[35,42],mpr:[4.5,5.5]},{name:"Inez Mora",tier:"Masters",style:"\u96D9\u500D\u5C08\u5BB6",double:16,spread:7.7,cricket:9.4,ppd:[40,49],mpr:[4.7,6]},{name:"Jules Mercer",tier:"Champion",style:"\u9032\u653B\u578B",double:20,spread:6.5,cricket:8.2,ppd:[44,55],mpr:[5,6.5]}];var An=["\u5730\u5340\u7D44","\u5168\u6E2F\u7D44","\u7CBE\u82F1\u7D44"],Rn={league:"\u806F\u8CFD",ranking:"\u5DE1\u8FF4\u7A4D\u5206\u8CFD"},Br=["\u4E5D\u9F8D\u30FB\u5F8C\u5DF7\u93E2\u9928","\u9999\u6E2F\u30FB\u7DAD\u6E2F\u8CFD\u9928","\u9996\u723E\u30FB\u4E9E\u6D32\u6703\u5834","\u67CF\u6797\u30FB\u5DE1\u8FF4\u8CFD\u9928","\u502B\u6566\u30FB\u5B63\u7D42\u7E3D\u6C7A\u8CFD"],ar=0,qh=[5,10,30,60,100],Fr={station:3,final:2},Hv=["\u6881\u5B50\u6717","Mina Park","\u68EE\u96BC\u4EBA","Rhea Santos","Elias Voss","Avery Cole","Inez Mora","Jules Mercer","\u4F55\u627F\u8ED2","Keira Shaw","\u91D1\u79C0\u598D","Niko Brandt","\u912D\u5609\u654F","Tara Reid","Yuna Sato"],Zo=Array.from({length:16},(e,t)=>t),Wv=["501","cricket","501","cricket","501"],kr=(e,t="\u4F60")=>e===ar?t:Hv[e-1],Ko=(e,t)=>Math.min(wn.length-1,Math.max(0,t*2+(e+2)%5-1));function Ui(e){return e^=e>>>16,e=Math.imul(e,2146121005),e^=e>>>15,e=Math.imul(e,2221713035),((e^e>>>16)>>>0)/4294967296}var Yh=e=>[0,...Array.from({length:7},(t,i)=>1+(i+e*4)%15)];function Jh(e,t){let[i,...r]=Yh(e),a=r.slice(t).concat(r.slice(0,t)),n=[i,...a];return n.slice(0,4).map((s,o)=>[s,n[7-o]])}function Kh(e,t,i){let[r,a]=e,n=.5+(Ko(r,i)-Ko(a,i))*.075,s=Math.floor(Ui(t+57)*3);return Ui(t)<n?[3,s]:[s,3]}function $o(e=0){return{league:{year:1,division:e>=4?2:e>=2?1:0,results:[],run:null,last:null},ranking:{year:1,stops:[],final:null,run:null,last:null}}}function Xv(e){let t=Yh(e.division).map(r=>({id:r,points:0,wins:0,played:0,diff:0,legsWon:0})),i=new Map(t.map(r=>[r.id,r]));return e.results.forEach((r,a)=>{Jh(e.division,a).forEach((n,s)=>{let[o,l]=s===0?r:Kh(n,e.year*10907+a*71+s*309,e.division),[c,h]=n.map(u=>i.get(u));c.played++,h.played++,c.diff+=o-l,h.diff+=l-o,c.legsWon+=o,h.legsWon+=l;let d=o>l?c:h;d.wins++,d.points+=2})}),t.sort((r,a)=>a.points-r.points||a.diff-r.diff||a.legsWon-r.legsWon||Ui(e.year*97+r.id*113)-Ui(e.year*97+a.id*113))}function Zh(e,t){return Zo.slice().sort((i,r)=>Ui(e*113117+t*3701+i*127)-Ui(e*113117+t*3701+r*127)||i-r)}function $h(e,t,i,r){let a=new Map,n=e,s=null;for(let o=0;n.length>1;o++){let l=[];for(let c=0;c<n.length;c+=2){let h=[n[c],n[c+1]],d=h.includes(ar);d&&o===r&&(s=h.find(v=>v!==ar));let u=Kh(h,t*6971+i*181+o*1559+c*331+h[0],1),p=d?o<r?ar:h.find(v=>v!==ar):h[u[0]>u[1]?0:1],g=h.find(v=>v!==p);a.set(g,o),l.push(p)}n=l}return a.set(n[0],Math.log2(e.length)),{ranks:a,faced:s}}function jv(e){let t=Zo.map(i=>({id:i,points:0,stops:[],wins:0}));e.stops.forEach((i,r)=>{let a=Zh(e.year,r);for(let[n,s]of $h(a,e.year,r,Math.max(0,i)).ranks)t[n].stops.push(n===0&&i===-1?0:qh[s]),s===4&&t[n].wins++});for(let i of t){let r=i.stops.slice().sort((a,n)=>n-a);i.points=r.slice(0,3).reduce((a,n)=>a+n,0),i.dropped=r[3]??0}return t.sort((i,r)=>r.points-i.points||r.wins-i.wins||r.dropped-i.dropped||Ui(e.year*113+i.id*127)-Ui(e.year*113+r.id*127))}var qv=[0,7,3,4,1,6,2,5];function Oi(e,t){let i=e.circuits[t];if(t==="league"){let h=i.results.length,d=Xv(i),u=d.findIndex(g=>g.id===ar)+1,p=u<=2&&i.division<2?1:u>=7&&i.division>0?-1:0;return{index:h,table:d,rank:u,movement:p,done:h===7,rival:h<7?Jh(i.division,h)[0][1]:null}}let r=i.stops.length,a=jv(i),n=a.findIndex(h=>h.id===ar)+1,s=r===4&&n<=8,o=r===4&&(!s||i.final!==null),l=s?qv.map(h=>a[h].id):Zh(i.year,r),c=o?null:$h(l,i.year,r,i.run?.round??0).faced;return{index:r,table:a,rank:n,final:s,done:o,rival:c}}function Fi(e,t){if(!Object.hasOwn(Rn,t))return null;let i=e.circuits[t],r=Oi(e,t);if(r.done||r.rival===null)return null;let a=i.run,n=t==="league"?i.division:r.final?2:Math.min(2,Math.floor(r.index/2)),s=a?.leg??0,o=a?.wins??[0,0];return{mode:Wv[s%5],level:Ko(r.rival,n),out:"double",fat:!1,first:a?.lastFirst==null?0:1-a.lastFirst,cork:s===0||o[0]===2&&o[1]===2,difficulty:a?.difficulty??hi(e.settings.difficulty),venue:t==="league"?"\u9999\u6E2F\u30FB\u806F\u8CFD\u93E2\u9928":Br[r.index],circuit:{kind:t,year:i.year,index:r.index,round:a?.round??0,leg:s,rival:r.rival,wins:[...o]}}}function Qo(e,t){let i=t.config.circuit,r=Fi(e,i.kind)?.circuit;if(!r||["year","index","round","leg","rival"].some(h=>i[h]!==r[h]))return null;let a=e.circuits[i.kind],n=a.run??={round:0,leg:0,wins:[0,0],difficulty:t.config.difficulty},s=t.result.winner;if(s>=0&&n.wins[s]++,n.leg++,n.lastFirst=t.first,!n.wins.includes(3))return s<0?"\u548C\u5C40 \xB7 \u52A0\u8CFD":"\u4E0B\u4E00\u5C40 \xB7 "+n.wins.join("\u2013");let o=n.wins[0]===3;if(i.kind==="league"){a.results.push(n.wins),a.run=null;let h=Oi(e,"league");return h.done?"\u806F\u8CFD\u5B8C\u5B63 \xB7 \u7B2C "+h.rank+" \u540D":o?"\u806F\u8CFD\u52DD\u51FA \xB7 +2 \u5206":"\u806F\u8CFD\u843D\u6557 \xB7 \u4E0B\u4E00\u5834"}let l=i.index===4?Fr.final:Fr.station;if(o&&n.round<l)return a.run={round:n.round+1,leg:0,wins:[0,0],difficulty:n.difficulty},"\u6649\u7D1A \xB7 "+(a.run.round===l?"\u6C7A\u8CFD":a.run.round===l-1?"\u6E96\u6C7A\u8CFD":"\u516B\u5F37");let c=n.round+Number(o);return i.index===4?a.final=c:a.stops.push(c),a.run=null,i.index===4?o?"\u5DE1\u8FF4\u7E3D\u51A0\u8ECD":"\u7E3D\u6C7A\u8CFD\u5B8C\u6210":"\u672C\u7AD9\u5B8C\u6210 \xB7 +"+qh[c]+" \u5206"}function el(e,t){if(!Object.hasOwn(Rn,t))return!1;let i=Oi(e,t);if(!i.done)return!1;let r=e.circuits[t],a={year:r.year,rank:i.rank};return t==="league"?(a.division=r.division,r.division+=i.movement,r.results=[]):(a.final=r.final,r.final=null,r.stops=[]),r.last=a,r.year++,!0}function Qh(e,t){let i=$o(t),r=(n,s,o)=>Number.isSafeInteger(n)&&n>=s&&n<=o,a=n=>Array.isArray(n)&&n.length===2&&n.every(s=>r(s,0,3))&&n.filter(s=>s===3).length===1;for(let n of Object.keys(Rn)){let s=e?.[n];if(!r(s?.year,1,999999))continue;let o=i[n];o.year=s.year,n==="league"?(r(s.division,0,2)&&(o.division=s.division),Array.isArray(s.results)&&s.results.length<=7&&s.results.every(a)&&(o.results=s.results)):(Array.isArray(s.stops)&&s.stops.length<=4&&s.stops.every(c=>r(c,-1,4))&&(o.stops=s.stops),o.stops.length===4&&r(s.final,0,3)&&(o.final=s.final));let l=s.run;r(l?.round,0,n==="league"?0:o.stops.length===4?Fr.final:Fr.station)&&r(l.leg,0,99999)&&Array.isArray(l.wins)&&l.wins.length===2&&l.wins.every(c=>r(c,0,2))&&l.wins[0]+l.wins[1]<=l.leg&&(o.run={round:l.round,leg:l.leg,wins:l.wins,difficulty:hi(l.difficulty)},[0,1].includes(l.lastFirst)&&(o.run.lastFirst=l.lastFirst)),r(s.last?.year,1,o.year-1)&&r(s.last.rank,1,16)&&(o.last={year:s.last.year,rank:s.last.rank},n==="league"&&r(s.last.division,0,2)&&(o.last.division=s.last.division),n==="ranking"&&r(s.last.final,0,3)&&(o.last.final=s.last.final))}return i}function eu(e){if(!e||!Object.hasOwn(Rn,e.kind))return null;let{kind:t,year:i,index:r,round:a,leg:n,rival:s,wins:o}=e;return![i,r,a,n,s].every(Number.isSafeInteger)||i<1||i>999999||r<0||r>(t==="league"?6:4)||a<0||a>(t==="league"?0:r===4?Fr.final:Fr.station)||n<0||s<1||s>=Zo.length||!Array.isArray(o)||o.length!==2||!o.every(l=>Number.isInteger(l)&&l>=0&&l<=2)?null:{kind:t,year:i,index:r,round:a,leg:n,rival:s,wins:o}}var au=[{name:"\u5730\u5340\u9152\u5427\u806F\u8CFD",en:"Local Bar League",venue:"\u4E5D\u9F8D\u30FB\u5F8C\u5DF7\u93E2\u9928",format:["501"],opponents:[0],out:"open",prize:360,color:"#d7ba75"},{name:"\u9999\u6E2F\u516C\u958B\u8CFD",en:"Hong Kong Open",venue:"\u9999\u6E2F\u30FB\u7DAD\u6E2F\u8CFD\u9928",format:["501","cricket","501"],opponents:[1],out:"open",prize:700,color:"#bff77c",reward:"Harbour Jade"},{name:"\u4E9E\u6D32\u9326\u6A19\u8CFD",en:"Asia Championship",venue:"\u9996\u723E\u30FB\u4E9E\u6D32\u6703\u5834",format:["cricket","501","cricket"],opponents:[2,3],out:"master",prize:1250,color:"#73d8ec"},{name:"\u4E16\u754C\u5DE1\u8FF4\u8CFD",en:"World Darts Tour",venue:"\u67CF\u6797\u30FB\u5DE1\u8FF4\u8CFD\u9928",format:["501","cricket","501","cricket","501"],opponents:[3,4],out:"double",prize:2350,color:"#ad9bf5"},{name:"\u4E16\u754C\u7E3D\u6C7A\u8CFD",en:"World Grand Final",venue:"\u502B\u6566\u30FB\u4E16\u754C\u4E3B\u5834",format:["501","cricket","501","cricket","501"],opponents:[4,5],out:"double",prize:5e3,color:"#ffd27b",reward:"Grand Final Edition"}],Cn=au.length;var tu=[[3,4,5],[3,5,4],[4,5,3]],iu=["501","cricket","501"],ru=["501","cricket","501","cricket","501"];function Pn(e,t){if(e!==Cn)return au[e];if(!t||!Number.isSafeInteger(t.year)||t.year<1||![1,2,3,4].includes(t.seed))return null;let i=tu[(t.year-1)%tu.length],r=t.seed<=2?0:1;return{name:"\u4E16\u754C\u885B\u5195\u8CFD",en:"WORLD TITLE DEFENSE",venue:"\u502B\u6566\u30FB\u885B\u5195\u8CFD\u9928",format:ru,formats:[iu,iu,ru],opponents:[i[r],t.seed===4?6:i[2],t.year%2?7:6],out:"double",prize:5400,color:"#ffd27b"}}function Nn(e,t){return e.formats?.[t]??e.format}var Ln=e=>typeof e=="string"&&/^[a-f0-9]{24}$/.test(e);function Jv(e){let t=Sn.find(r=>r.id===e?.equipped)?.id??"brass",i={};for(let r of _a){let a=r.slot??r.id;e?.parts?.[a]===r.id&&(i[a]=r.id)}return{equipped:t,parts:i}}function tl(e){if(!e||![1,2,Sa].includes(e.rules)||!Ln(e.id)||!Array.isArray(e.log)||e.log.length>1024)return null;let t=e.config;if(!t||!["501","cricket","count"].includes(t.mode))return null;let i={mode:t.mode,rules:e.rules,level:Number.isInteger(t.level)&&t.level>=0&&t.level<wn.length?t.level:0,difficulty:e.rules<Sa&&!t.difficulty?void 0:hi(t.difficulty),out:["double","master","open"].includes(t.out)?t.out:"open",fat:t.fat===!0,first:t.first===1?1:0,cork:t.cork===!0};if(t.pressure){let a=zh(t.pressure);if(!a||e.rules===1||a.mode!==i.mode)return null;Object.assign(i,a,{first:0,cork:!1,fat:!1})}else if(t.daily){let a=Ma(t.daily.date);if(!a||Jo(a).mode!==i.mode)return null;Object.assign(i,Jo(a),{first:0,cork:!1,fat:!1})}else if(t.circuit){let a=eu(t.circuit);if(!a||e.rules!==Sa||i.out!=="double"||i.fat||i.mode!==["501","cricket","501","cricket","501"][a.leg%5])return null;Object.assign(i,{circuit:a,venue:a.kind==="league"?"\u9999\u6E2F\u30FB\u806F\u8CFD\u93E2\u9928":Br[a.index]})}else if(t.career){let a=Number.isInteger(t.index)?Pn(t.index,t.season):null,n=a?Nn(a,t.stage):[];if(!a||!Number.isInteger(t.stage)||t.stage<0||t.stage>=a.opponents.length||!Number.isSafeInteger(t.leg)||t.leg<0||a.opponents[t.stage]!==i.level||n[t.leg%n.length]!==i.mode||i.out!==a.out)return null;Object.assign(i,{career:!0,index:t.index,stage:t.stage,leg:t.leg,venue:a.venue,season:t.season?{year:t.season.year,seed:t.season.seed}:null,wins:[0,1].map(s=>Number.isInteger(t.wins?.[s])&&t.wins[s]>=0&&t.wins[s]<=3?t.wins[s]:0)})}let r=a=>Number.isFinite(a)&&Math.abs(a)<2048;return e.log.some(a=>!Array.isArray(a)||a.length!==4||!a.every(r))?null:{id:e.id,rules:e.rules,config:i,gear:Jv(e.gear),log:e.log}}function nu(e){return Wh({...e.config,rules:e.rules},e.log)}var Kv="darts-ascension-3d-2",Px=Kv+"-backup",Ea=3;function rl(){return{version:Ea,name:"PLAYER 01",gold:150,xp:0,rating:900,owned:["brass"],equipped:"brass",ownedParts:[],parts:{},trophies:[],event:null,records:[],ledger:[],active:null,replays:[],bestReplay:null,dailyBest:{},pressureBest:{},season:{year:1,seed:4,titles:[]},lab:{},stats:{wins:0,losses:0,draws:0,darts:0,bulls:0,triples:0,cricketDarts:0,marks:0,scoreDarts:0,points:0,high:0,awards:{}},circuits:$o(),settings:{view:"3d",difficulty:"competitive",practiceAssist:!0,music:30,fx:70,voice:65,reduced:!1,skip:!1,skipFlight:!1}}}var ba=(e,t)=>typeof e=="string"?e.trim().slice(0,t):"",Jt=(e,t,i=1e9,r=0)=>Number.isFinite(e)?Math.min(i,Math.max(r,e)):t,zr=e=>Array.isArray(e)?e:[],il=(e,t)=>[...new Set(zr(e).filter(i=>t.includes(i)))],Zv=["Bull","Hat Trick","Low Ton","High Ton","Ton 80","Three in a Bed","White Horse","Game Shot","Bust"];function al(e){let t=JSON.parse(e);if(!t||Array.isArray(t)||![0,1,2,Ea].includes(t.version))throw new Error("\u7121\u6CD5\u8B80\u53D6\u6B64\u5B58\u6A94\u7248\u672C");if(typeof t.name!="string"||!Number.isFinite(t.gold))throw new Error("\u5B58\u6A94\u7F3A\u5C11\u73A9\u5BB6\u8CC7\u6599");let i=rl();i.name=ba(t.name,22)||i.name;for(let d of["gold","xp","rating"])i[d]=Math.floor(Jt(t[d],i[d]));i.owned=il(["brass",...zr(t.owned)],Sn.map(d=>d.id)),i.equipped=i.owned.includes(t.equipped)?t.equipped:"brass",i.ownedParts=il(t.ownedParts,_a.map(d=>d.id));for(let d of _a){let u=d.slot??d.id;t.parts?.[u]===d.id&&i.ownedParts.includes(d.id)&&(i.parts[u]=d.id)}i.trophies=il(t.trophies,[0,1,2,3,4]).sort(),i.trophies=i.trophies.filter((d,u)=>d===u),i.circuits=Qh(t.circuits,i.trophies.length);let r=t.season;Number.isSafeInteger(r?.year)&&r.year>=1&&r.year<1e5&&(i.season.year=r.year),[1,2,3,4].includes(r?.seed)&&(i.season.seed=r.seed),i.season.titles=zr(r?.titles).slice(0,20).filter(d=>Number.isSafeInteger(d?.year)&&d.year>=1&&d.year<i.season.year&&[1,2,3,4].includes(d.seed)&&Number.isSafeInteger(d.losses)&&d.losses>=0).map(({year:d,seed:u,losses:p,difficulty:g})=>({year:d,seed:u,losses:p,difficulty:hi(g)}));let a=t.event,n=Number.isInteger(a?.index)&&a.index>=0&&a.index<=i.trophies.length?Pn(a.index,a.season):null;if(n&&Number.isInteger(a.stage)&&a.stage>=0&&a.stage<n.opponents.length){let d=Math.ceil(Nn(n,a.stage).length/2);(a.index!==Cn||a.season.year===i.season.year&&a.season.seed===i.season.seed)&&Number.isSafeInteger(a.leg)&&a.leg>=0&&Array.isArray(a.wins)&&a.wins.length===2&&a.wins.every(p=>Number.isInteger(p)&&p>=0&&p<d)&&(i.event={index:a.index,stage:a.stage,leg:a.leg,wins:a.wins,difficulty:hi(a.difficulty,"arcade")},[0,1].includes(a.lastFirst)&&(i.event.lastFirst=a.lastFirst),a.index===Cn&&(i.event.season={year:a.season.year,seed:a.season.seed,losses:Math.floor(Jt(a.season.losses,0))},a.retry===!0&&(i.event.retry=!0)))}let s={legacy:"legacy",arcade:"oldArcade",competitive:"v111",champion:"oldChampion"},o=t.version===Ea?["legacy","v111","oldArcade","oldChampion","arcade","competitive","champion"]:Object.keys(s);for(let d of o){let u=t.lab?.[d];Array.isArray(u)&&u.length===3&&u.every(p=>Number.isInteger(p)&&p>=0&&p<=20)&&(i.lab[t.version===Ea?d:s[d]]=u)}for(let d of Object.keys(i.stats).filter(u=>u!=="awards"))i.stats[d]=Jt(t.stats?.[d],0);for(let d of Zv)i.stats.awards[d]=Jt(t.stats?.awards?.[d],0);i.settings.view=t.version===Ea&&t.settings?.view==="2d"?"2d":"3d",i.settings.practiceAssist=t.settings?.practiceAssist!==!1,i.settings.difficulty=hi(t.settings?.difficulty);for(let d of["music","fx","voice"])i.settings[d]=Jt(t.settings?.[d],i.settings[d],100);for(let d of["reduced","skip","skipFlight"])i.settings[d]=t.settings?.[d]===!0;i.records=zr(t.records).slice(0,120).filter(d=>d&&["501","cricket","count"].includes(d.mode)).map(d=>({id:Ln(d.id)?d.id:null,mode:d.mode,date:ba(d.date,30),winner:[-1,0,1].includes(d.winner)?d.winner:-1,score:Jt(d.score,0),rival:d.rival===null?null:Jt(d.rival,0),ppd:Jt(d.ppd,0,60),mpr:Jt(d.mpr,0,9),prize:Jt(d.prize,0),reason:ba(d.reason,20)})),i.ledger=zr(t.ledger).slice(0,100).filter(d=>d?.label).map(d=>({label:ba(d.label,70),amount:Jt(d.amount,0,1e9,-1e9),date:ba(d.date,30)}));let l=tl(t.active);if(l){let d=l.config,u=i.event,p=!d.career||u&&u.index===d.index&&u.stage===d.stage&&u.leg===d.leg&&(u.season?.year??null)===(d.season?.year??null),g=d.circuit?Fi(i,d.circuit.kind):null,v=!d.circuit||g&&g.level===d.level&&JSON.stringify(g.circuit)===JSON.stringify(d.circuit);p&&v&&nu(l)&&(i.active=l)}let c=new Set;i.replays=zr(t.replays).slice(0,45).map(tl).filter(d=>!d||c.has(d.id)?!1:(c.add(d.id),!0)),i.bestReplay=c.has(t.bestReplay)?t.bestReplay:null,i.active&&(c.has(i.active.id)||i.records.some(d=>d.id===i.active.id))&&(i.active=null);let h=Object.entries(t.dailyBest??{}).filter(([d])=>Ma(d)).sort(([d],[u])=>u.localeCompare(d));for(let[d,u]of h.slice(0,30)){let p=Ma(d);u&&Ln(u.id)&&Number.isInteger(u.darts)&&u.darts>0&&u.darts<=p.limit&&Number.isInteger(u.score)&&u.score>=0&&u.score<=(p.kind==="power"?1440:p.start)&&(i.dailyBest[d]={id:u.id,score:u.score,darts:u.darts})}for(let d of Object.keys(ya)){let u=t.pressureBest?.[d];u&&c.has(u.id)&&Number.isInteger(u.darts)&&u.darts>=1&&u.darts<=3&&(i.pressureBest[d]={id:u.id,darts:u.darts})}return i}var su=["501","Cricket","Count","Practice","96","Chase"],nl="ascension-harbour-1";function In(e=rl()){let t={...e,harbour:1,gear:Math.max(0,["brass","silver","carbon"].indexOf(e.equipped)),cup:0,titles:0,serial:0,paid:0,records3:{},recent:[],live:null,history:[],notice:""};if(e.active){let{config:i,log:r}=e.active;if(!i.daily&&!i.pressure&&!i.career&&!i.fat&&(i.mode!=="501"||i.out==="double")){let a=i.circuit?.kind||"quick";Dn(t,a,i.mode==="cricket"?"Cricket":i.mode==="count"?"Count":"501"),t.live.first=i.cork?-1:i.first,t.live.log=r.map(n=>n.slice(0,2)),t.notice="\u5DF2\u5E36\u5165\u820A\u5C40\uFF0C\u6309\u65B0\u898F\u5247\u91CD\u5EFA\u843D\u9EDE"}else t.notice="\u820A\u5C40\u8CFD\u4F8B\u5514\u76F8\u5BB9\uFF0C\u8ACB\u55BA 2.0 \u5B8C\u6210\u3002\u751F\u6DAF\u8CC7\u6599\u5DF2\u5E36\u5165\u3002"}return t}function sl(e){let t=JSON.parse(e);if(!t?.harbour)return In(al(e));if(t.harbour!==1||![0,1,2].includes(t.gear)||![0,1,2].includes(t.cup)||!Number.isSafeInteger(t.serial)||!Number.isSafeInteger(t.paid)||t.paid>t.serial||!Array.isArray(t.history))throw Error("save");let i=In(al(JSON.stringify({...t,active:null})));for(let a of["gear","cup","titles","serial","paid"])Number.isSafeInteger(t[a])&&t[a]>=0&&(i[a]=t[a]);for(let a of[...su,"T20","D16","Bull"])Number.isFinite(t.records3?.[a])&&(i.records3[a]=t.records3[a]);i.mute=!!t.mute,i.history=t.history.filter(a=>typeof a=="string").slice(0,12);function r(a){return(!a?.target||["T20","D16","Bull"].includes(a.target)&&Array.isArray(a.training)&&a.training.length===a.log?.length&&a.training.every(n=>Number.isFinite(n.x)&&Number.isFinite(n.y)&&typeof n.label=="string"))&&(a?.first==null||[-1,0,1].includes(a.first))&&su.includes(a?.mode)&&["quick","cup","league","ranking"].includes(a.route)&&[0,1,2].includes(a.gear)&&[a.id,a.seed,a.opp,a.level].every(n=>Number.isInteger(n)&&n>=0&&n<2147483647)&&a.opp<=15&&a.level<=8&&a.log?.length<=500&&Array.isArray(a.log)&&a.log.every(n=>Array.isArray(n)&&n.length===2&&n.every(s=>Number.isFinite(s)&&Math.abs(s)<2e3))}if(t.live){if(!r(t.live)||t.live.id!==t.serial||t.live.id<=t.paid)throw Error("match");let a=Fi(i,t.live.route);if(["league","ranking"].includes(t.live.route)&&(!a||JSON.stringify(a.circuit)!==JSON.stringify(t.live.config?.circuit)))throw Error("fixture");i.live={...t.live,config:a}}return i.recent=(t.recent||[]).filter(r).slice(0,5),i}function Dn(e,t,i){if(e.live)return!1;let r=Fi(e,t);if(["league","ranking"].includes(t)&&!r)return!1;r&&(i=r.mode==="501"?"501":"Cricket"),t==="cup"&&(i="501");let a=r?.circuit.rival??(t==="cup"?1+(e.cup+3*e.titles)%15:1+e.serial%6);return e.live={route:t,mode:i,id:++e.serial,seed:Math.floor(Math.random()*1e7),gear:e.gear,opp:a,level:r?.level??(t==="cup"?Math.min(7,e.cup*2+e.titles):1),config:r,log:[]},!0}function ol(e,t,i){if(!e.live||e.live.id!==t.id||e.paid>=t.id||i.winner<0)return!1;let r=i.winner===0,a=i.winner===2,n=a?"\u548C\u5C40":r?"\u52DD\u51FA":"\u843D\u6557",s=["Count","Practice","96","Chase"].includes(t.mode);if(t.config){let o=Qo(e,{config:t.config,first:i.starter,result:{winner:a?-1:i.winner}});if(!o)throw Error("\u8CFD\u7A0B\u4E0D\u7B26");n+=" \xB7 "+o}else t.route==="cup"&&!a&&(e.cup=r?e.cup+1:0,e.cup===3?(e.titles++,e.cup=0,n="\u6D77\u6E2F\u76C3\u51A0\u8ECD"):n+=r?" \xB7 \u6649\u7D1A":" \xB7 \u6DD8\u6C70");if(s&&r){let o=["96","Chase"].includes(t.mode),l=o?t.log.length:i.us,c=e.records3[t.mode];n=o?l+" \u93E2\u6536\u5C40":l+" \u5206",(c==null||(o?l<c:l>c))&&(e.records3[t.mode]=l,n+=" \xB7 \u500B\u4EBA\u65B0\u9AD8")}if(!s){let o=a?20:r?80:15;e.gold+=o,n+=" \xB7 +"+o+" G",e.rating+=Math.round(24*((a?.5:r?1:0)-1/(1+10**((820+t.level*120-e.rating)/400)))),a||e.stats[r?"wins":"losses"]++}return e.paid=t.id,e.live=null,e.recent=[t,...e.recent].slice(0,5),e.history=[t.mode+" \xB7 "+n,...e.history].slice(0,12),e.notice=n,!0}function Un(e){let[t,i,r,a,n,s,o,l,c,...h]=e.replaceAll(",","|").split("|").map(Number);return{side:t,turn:i,winner:r,bull:a,tie:n,us:s,them:o,slot:l,starter:c,marks:h}}function Vr(e){let[t,i,r,a,n,s,o,l,c,h,d,u,p,g]=e.split("|");return{entry:{x:+t,y:+i},landing:{x:+r,y:+a},pose:{angle:+n,length:+s},side:+o,slot:+l,hit:{m:+c?1:0},points:+c,label:h,part:d,bounce:+u,bull:+p,bust:+g,contact:+u?"bounce":d?"brush":null}}var ou=e=>["start",e.route,e.mode,e.opp,e.level,e.seed,e.gear,e.first===0||e.first===1?e.first:-1].join(",");var lu=`*{box-sizing:border-box}body{margin:0;background:#091516;color:#f4f3e9;font:16px system-ui,sans-serif;overflow:hidden;touch-action:manipulation}button{font:inherit;color:inherit;background:#233734;border:1px solid #48635b;border-radius:10px;padding:12px 16px;font-weight:650;cursor:pointer;min-height:46px}button:hover{border-color:#88f3cb;color:#9bffdf}button:disabled{opacity:.66;cursor:default}button.primary{background:#9befc7;color:#09271c;border-color:#9befc7}#world,#arena,#clubui,.scene-canvas,.club-canvas{position:fixed;inset:0;width:100%;height:100%}#world,#arena{display:grid;place-items:center}#board{width:min(94vw,58dvh);aspect-ratio:1}#clubui{pointer-events:none;display:flex;flex-direction:column;justify-content:space-between;padding:max(env(safe-area-inset-top),14px) 4vw max(env(safe-area-inset-bottom),14px);background:linear-gradient(#03100edb,transparent 26%,transparent 59%,#03100eae)}#clubui>*{pointer-events:auto}#clubui header,#clubui footer,.row{display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:space-between}#clubui header{flex-wrap:nowrap;text-shadow:0 2px 6px #000}small,#clubui b{color:#a4f0cb;font-size:13px;letter-spacing:1px}#clubui h1,#clubui h2,#clubui p{margin:4px 0 10px}#clubui h1{font-size:clamp(22px,4vw,42px);letter-spacing:-1px}#clubui p{color:#c5d6d1;font-size:14px;line-height:1.55}.panel,#clubui footer{background:#0a1919f2;box-shadow:0 12px 50px #0005;border:1px solid #49605a;border-radius:18px;padding:18px;width:min(100%,480px);overflow:auto;max-height:73dvh}.grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}.grid .wide,.wide{grid-column:1/-1;width:100%}#clubui footer{align-self:center;display:grid;padding:12px 16px;gap:7px;max-height:35dvh}.rail{height:6px;background:#49645e;border-radius:5px;margin:8px 4px;position:relative}.rail i{position:absolute;top:-7px;background:#ffe09d;width:5px;height:20px;transform:translateX(-50%);border-radius:3px}.value{font-size:28px;font-weight:800;font-variant-numeric:tabular-nums}.gold{color:#ffd386}.marks{font:14px monospace;white-space:pre;line-height:1.25}.score{background:#091818db;padding:8px 13px;border-radius:12px}.rank{display:grid;grid-template-columns:32px 1fr auto;padding:6px;border-bottom:1px solid #344743;font-size:14px}.active{color:#9bf6c5}.list{max-height:22dvh;overflow:auto;margin:8px 0}#fire{font-size:18px;touch-action:none}#clubui button:focus-visible{outline:2px solid #fc8}#clubui .notice{color:#ffda9c}#clubui .flash{animation:pop .35s ease-out}@keyframes pop{from{transform:scale(.91);opacity:.3}}@media(max-width:620px){#clubui{padding-left:12px;padding-right:12px}.panel{padding:14px;max-height:62dvh;align-self:center}#world{height:61dvh}#board{width:min(96vw,52dvh)}button{font-size:14px;padding:10px}#clubui footer{padding:10px 12px}.score{font-size:13px}.value{font-size:23px}#clubui header{gap:4px}.marks{font-size:12px}}@media(max-height:540px) and (orientation:landscape){#clubui footer{max-height:60dvh;width:42%;align-self:flex-end}#board{width:72dvh;transform:translateX(-22vw)}.panel{max-height:74dvh;width:55%}}
#clubui footer{grid-template-columns:minmax(0,1fr);justify-items:stretch}#fire{width:100%}#world .club-canvas{position:absolute}#clubui>section{align-self:flex-start}@media(max-width:620px){#clubui>section{align-self:center}}
`;var Qv=["Brass \xB7 \u5747\u8861","Vector \xB7 \u6A6B\u7A69\u7E31\u5FEB","Carbon \xB7 \u6A6B\u5FEB\u7E31\u7A69"],e_=["\u4E3B\u653B\u4E09\u500D","\u96D9\u500D\u6536\u93E2","\u5C01\u683C\u512A\u5148"],On={Count:"Count-Up",Practice:"\u4E09\u93E2\u7DF4\u7FD2",Chase:"\u9006\u8F49 81",96:"\u4E09\u93E2\u7D50 96",501:"501 Double Out",Cricket:"Cricket"},cu={cup:"\u6D77\u6E2F\u76C3",league:"\u806F\u8CFD",ranking:"\u5DE1\u8FF4\u8CFD",quick:"\u7DF4\u7FD2\u9928"},Gr=e=>String(e).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;"),tt=(e,t,i="")=>'<button class="'+i+'" data-act="'+e+'">'+t+"</button>",Hr=(e,t)=>tt(e,t,"primary wide"),hu=e=>new Promise(t=>setTimeout(t,e));window.enterClub=()=>{document.head.appendChild(document.createElement("style")).textContent=lu;let e=document.createElement("div");e.id="clubui",document.body.append(e);let t=window.lane,i=In(),r="",a,n,s,o,l="",c=0,h=0,d,u="",p=!1,g=0,v=!1;try{let B=localStorage.getItem(nl);B&&(i=sl(B))}catch{r="\u672A\u80FD\u8B80\u53D6\u9032\u5EA6\uFF0C\u8ACB\u532F\u5165\u5099\u4EFD"}function f(){try{localStorage.setItem(nl,JSON.stringify(i))}catch{r="\u53EA\u9650\u672C\u6B21\u904A\u73A9\uFF0C\u96E2\u958B\u524D\u8ACB\u532F\u51FA\u5B58\u6A94"}}function m(B,R=.09,U=B/2){if(!a||i.mute)return;let O=a.createOscillator(),L=a.createGain(),Y=a.currentTime;O.type="triangle",O.frequency.value=B,O.frequency.exponentialRampToValueAtTime(U,Y+R),L.gain.value=.19,L.gain.exponentialRampToValueAtTime(1e-4,Y+R),O.connect(L).connect(a.destination),O.start(),O.stop(Y+R)}function b(){try{a??=new AudioContext,a.resume()}catch{}}function M(B="home"){g++,cancelAnimationFrame(c),l="",e.dataset.phase="menu",p=!1,o=B,v=!1,t("gear,"+i.gear),t("room,"+({home:0,gear:2,results:3,train:0}[o]??1));let R=i.live;e.dataset.room=o,window.selectRoom=J=>{o==="home"&&["cup","league","ranking","gear"].includes(J)&&M(J)};let U="\u6D77\u6E2F\u93E2\u6703",O="",L="",Y=R?Hr("resume","\u7E7C\u7E8C "+cu[R.route]+" \xB7 "+On[R.mode]):"";if(o==="home"){O=Gr(i.notice)||"\u65B0\u79C0\u76EE\u6A19\u3000\u8D0F\u4E00\u5834\u6DD8\u6C70\u8CFD\uFF0C\u6311\u6230\u806F\u8CFD\u524D\u4E8C\u3002";let J=Oi(i,"ranking"),ne=Oi(i,"league");i.history.length&&(O+="<br>\u806F\u8CFD\u7B2C "+ne.rank+" \u540D \xB7 "+(ne.done?"\u67E5\u770B\u5347\u964D\u73ED":"\u722D\u53D6\u524D\u4E8C")+"\u3000\u5DE1\u8FF4\u7B2C "+J.rank+" \u540D \xB7 "+(J.final?"\u5B63\u7D42\u8CFD":J.done?"\u63DB\u5B63":"\u76EE\u6A19\u524D\u516B")),L='<div class="grid">'+(Y||Hr("cup","\u6D77\u6E2F\u76C3\u3000\u203A\u3000\u6311\u6230\u516B\u5F37"))+(R?tt("cup","\u6D77\u6E2F\u76C3"):"")+tt("league","\u806F\u8CFD \xB7 "+An[i.circuits.league.division])+tt("ranking","\u5DE1\u8FF4\u7A4D\u5206\u8CFD")+tt("train","\u5FEB\u901F\u8CFD\u53CA\u8A13\u7DF4")+tt("gear","\u88DD\u5099\u67B1")+tt("results","\u6392\u540D\u53CA\u91CD\u64AD")+tt("save","\u5B58\u6A94\u53CA\u8072\u97F3")+"</div>"}else if(o==="save")U="\u5B58\u6A94\u53CA\u8072\u97F3",O="\u532F\u5165\u6703\u66FF\u63DB\u9810\u89BD\u7248\u9032\u5EA6\u3002\u820A\u7248\u6A94\u6848\u4FDD\u6301\u4E0D\u8B8A\u3002",L='<div class="grid">'+tt("export","\u532F\u51FA JSON")+tt("import","\u532F\u5165 JSON")+tt("legacy","\u532F\u5165\u672C\u6A5F 3D 2.0")+tt("mute",i.mute?"\u958B\u555F\u97F3\u6548":"\u95DC\u9589\u97F3\u6548")+(R?tt("abandon","\u653E\u68C4\u672C\u5C40"):"")+"</div>";else if(o==="gear")U="\u88DD\u5099\u67B1",O="\u63DB\u93E2\u55BA\u4E0B\u4E00\u5C40\u751F\u6548\u3002\u6162\u8EF8\u66F4\u6613\u505C\u6E96\uFF0C\u53E6\u4E00\u8EF8\u9700\u8981\u66F4\u5FEB\u53CD\u61C9\u3002",L=Qv.map((J,ne)=>tt("gear"+ne,(ne===i.gear?"\u2713 ":"")+J,"wide")).join("")+'<input aria-label="\u65CB\u8F49\u98DB\u93E2" class="wide" type="range" min="0" max="360" value="0">';else if(o==="results")U="\u8CFD\u679C\u53CA\u91CD\u64AD",O="\u6D77\u6E2F\u76C3\u51A0\u8ECD \xD7 "+i.titles+"\u3000\u52DD "+i.stats.wins+"\u3000\u8CA0 "+i.stats.losses,L='<div class="row">'+tt("league","\u806F\u8CFD\u699C")+tt("ranking","\u5DE1\u8FF4\u699C")+'</div><div class="list">'+i.recent.map((J,ne)=>tt("watch"+ne,"\u25B7 "+Gr(i.history[ne]),"wide")).join("")+"</div>"+(i.recent.length?"":"\u5B8C\u6210\u9996\u5834\u5F8C\u53EF\u7747\u91CD\u64AD");else if(o==="train")U="\u5FEB\u901F\u8CFD\u53CA\u8A13\u7DF4",O="\u5148\u9396\u5DE6\u53F3\uFF0C\u518D\u9396\u4E0A\u4E0B\u3002Y \u8EF8\u5DE6\u7AEF\u4EE3\u8868\u9776\u9802\u3002\u9006\u8F49 81 \u8981\u55BA\u5C0D\u624B\u6536 32 \u524D\u4E00\u8F2A\u6E05\u96F6\u3002",L=Y+'<div class="grid">'+Object.entries(On).map(([J,ne])=>tt("go"+J,ne+(i.records3[J]!=null?" \u2022 PB "+i.records3[J]:" "))).join("")+"</div>",L+='<p>\u5C08\u9805\u4E09\u93E2 \xB7 \u6BCF\u6B21\u8A18\u9304\u547D\u4E2D\u6578\u53CA\u5E73\u5747\u504F\u5DEE</p><div class="row">'+["T20","D16","Bull"].map(J=>tt("drill"+J,J+"\u3000"+(i.records3[J]??0)+"/3")).join("")+"</div>";else if(o==="cup")U="\u6D77\u6E2F\u76C3 \xB7 "+["\u516B\u5F37","\u56DB\u5F37","\u6C7A\u8CFD"][i.cup],O="501 \u55AE\u5C40\u6DD8\u6C70 \xB7 \u5FC5\u9808\u96D9\u500D\u6536\u93E2\u3002\u596A\u51A0\u5F8C\u5C0D\u624B\u5BE6\u529B\u63D0\u5347\u3002",L=Y||Hr("play","\u8FCE\u6230 "+kr(1+(i.cup+3*i.titles)%15));else{let J=o==="league",ne=i.circuits[o],oe=Oi(i,o),Xe=Fi(i,o);U=cu[o]+" S"+ne.year+" \xB7 "+(J?An[ne.division]:oe.done?"\u5B8C\u5B63":Br[oe.index]),O=J?"\u4E03\u8F2A \xB7 \u52DD\u65B9\u5F97\u5169\u5206\uFF0C\u524D\u4E8C\u5347\u73ED\uFF0C\u5C3E\u4E8C\u964D\u73ED\u3002":"\u56DB\u7AD9\u53D6\u6700\u4F73\u4E09\u7AD9\uFF0C\u524D\u516B\u5165\u5B63\u7D42\u8CFD\u3002\u4F11\u7AD9\u96F6\u5206\u3002",L="<b>\u7B2C "+oe.rank+" \u540D\u3000"+(J?"\u5DF2\u8CFD "+oe.index+"/7":"\u7A4D\u5206 "+oe.table[oe.rank-1].points)+'</b><div class="list">'+oe.table.map((We,q)=>'<div class="rank '+(We.id?"":"active")+'"><span>'+(q+1)+"</span><span>"+kr(We.id)+"</span><span>"+We.points+" \u5206</span></div>").join("")+"</div>",oe.done?L+=Hr("next","\u4E0B\u4E00\u5B63 "+(J?["\u964D\u73ED","\u7559\u73ED","\u5347\u73ED"][oe.movement+1]:ne.final===3?"\u885B\u5195":"\u518D\u6311\u6230")):L+=Y||Hr("play",Xe.mode+" \xB7 \u5C0D "+kr(oe.rival)+"\u3000"+Xe.circuit.wins.join("\u2013")+" \u5148\u53D6\u4E09\u5C40")+(!J&&!ne.run&&!oe.final?tt("skip","\u4F11\u7AD9 \xB7 \u653E\u68C4\u672C\u7AD9\u7A4D\u5206","wide"):"")}e.innerHTML="<header><div><small>DARTS\u3000/\u3000ASCENSION</small><h1>"+U+"</h1></div>"+(o==="home"?'<div class="score">'+i.rating+" RT\u3000"+i.gold+" G</div>":tt("home","\u6703\u6240"))+'</header><section class="panel"><p class="notice">'+Gr(r)+"</p><p>"+O+"</p>"+L+"</section>";let Q=e.querySelector("input");Q&&(Q.oninput=()=>window.rotateGear?.(+Q.value))}function S(B,R=!1){if(s=B,g++,v=R,o="lane",p=!1,u="",n=Un(t(ou(s))),t("room,4"),R){k(g);return}for(let[U,O]of s.log){if(n.winner!==-1)break;t("throw,"+U+","+O),n=Un(t("commit"))}if(t("room,4"),n.winner!==-1)return T();_()}function D(){let B=!["501","Cricket"].includes(s.mode),R=Y=>n.marks.slice(Y*7,Y*7+7).map(Q=>["\xB7","/","X","\u2297"][Q]).join("  "),U=s.mode==="Cricket"?`<div class="marks">20 19 18 17 16 15 B
 `+R(0)+`
 `+R(1)+"</div>":"",O=!n.bull&&s.mode==="501"&&n.them<=40&&n.them%2===0?" \xB7 \u5C0D\u624B\u6709\u6536\u93E2\u6A5F\u6703":"",L=n.bull?n.tie?"\u5E73\u624B \xB7 \u91CD\u64F2":"Side Bull \xB7 \u8FD1\u725B\u5148\u624B":(s.target||On[s.mode])+" \xB7 "+(B?Math.floor(s.log.length/3)+1:Math.floor(n.turn/2)+1)+" \u56DE\u5408"+O;e.innerHTML='<header><div class="score"><b>'+L+'</b><div class="value">'+n.us+(B?"":'\u3000<span class="gold">'+n.them+"</span>")+"</div>"+U+(B?"":"<small>\u5C0D "+kr(s.opp)+" \xB7 "+e_[s.opp%3]+"</small>")+"</div>"+tt(v?"results":"home",v?"\u8DF3\u904E\u91CD\u64AD":"\u66AB\u505C")+'</header><footer><div class="row"><b id="phase"></b><span class="gold flash">'+Gr(u)+'</span></div><div class="rail"><i></i></div><button class="primary" id="fire">\u6E96\u5099</button></footer>',e.querySelector("#fire").onpointerdown=Y=>{Y.isPrimary&&Y.button===0&&(Y.preventDefault(),w())},e.querySelector("#fire").onclick=Y=>{Y.detail===0&&w()}}function A(B){l=B;let R=e.querySelector("#fire");R.disabled=!(B==="X"||B==="Y"),R.textContent={X:"\u9396\u5B9A X\u3000\uFF0F\u3000Space",Y:"\u9396\u5B9A Y \u4E26\u51FA\u93E2",AI:"\u5C0D\u624B\u6295\u64F2",flight:"\u98DB\u884C\u4E2D",replay:"\u91CD\u64AD\u4E2D"}[B],e.querySelector("#phase").textContent=B==="X"?"X\u3000\u5DE6 \u2192 \u53F3":B==="Y"?"Y\u3000\u4E0A \u2192 \u4E0B":v?"REPLAY":n.side?"\u5C0D\u624B":"\u7B2C "+(n.slot+1)+" \u93E2",e.dataset.phase=B}function C(B){A(B);let R=0,U=performance.now(),O=e.querySelector("i"),L=Y=>{document.hidden||(R+=Math.max(0,Math.min(16.67,Y-U))/1e3),U=Y,h=+t("aim,"+R+","+(B==="Y"?1:0)),O.style.left=(h/178+1)*50+"%",c=requestAnimationFrame(L)};L(U)}async function _(){let B=g;D(),n.side?(A("AI"),await hu(520),g===B&&await W(t("bot"),B)):C("X")}function w(){p||document.hidden||!["X","Y"].includes(l)||(b(),cancelAnimationFrame(c),l==="X"?(d=h,m(530),C("Y")):W(t("throw,"+d+","+h),g))}async function W(B,R){p=!0,A(v?"replay":"flight");let U=Vr(B),O=!n.bull&&["501","96","Chase"].includes(s.mode)&&U.points===(n.side?n.them:n.us)&&U.label[0]==="D";if(m(260,.13,890),await new Promise(Y=>{window.dartsArrived=Y,t(O?"close":"play")}),R!==g)return;n=Un(t("commit"));let L=Vr(t("last"));u=(L.bull?"\u725B "+Math.hypot(U.landing.x,U.landing.y).toFixed(1)+" \xB7 ":"")+(L.bust?"Bust \xB7 ":L.part&&!L.bounce?"\u64E6\u93E2 \xB7 ":"")+L.label,L.bull&&!n.bull&&(u+=n.side?" \u5C0D\u624B\u5148":" \u4F60\u5148"),e.querySelector("footer span").textContent=u,m(L.bust?85:L.contact==="bounce"?1200:L.part?840:L.points>40?610:195,.21,65),v||(s.target&&s.training.push({...L.landing,label:L.label}),s.log.push([U.entry.x,U.entry.y]),f()),await hu(n.slot===0||n.winner>=0?590:160),g===R&&(p=!1,(!n.slot||n.bull)&&t("reset"),!v&&(n.winner!==-1?T():_()))}function T(){ol(i,s,n),f(),m(n.winner===0?430:215,.45,n.winner===0?920:75),o="finish",l="",e.dataset.phase="done";let R=["Practice","Count","96","Chase"].includes(s.mode)?"\u9010\u93E2\u3000"+s.log.slice(-3).map(([U,O])=>Math.round(U)+" / "+Math.round(O)).join("\u3000\xB7\u3000"):"\u4F60\u3000"+n.us+"\u3000\u5C0D\u624B\u3000"+n.them;if(s.target){let[U,O]=s.target==="T20"?[0,-95]:s.target==="Bull"?[0,0]:[-120.54,87.58],L=s.training.reduce((J,ne)=>J+Math.hypot(ne.x-U,ne.y-O),0)/3,Y=s.training.filter(J=>s.target==="Bull"?J.label.endsWith("BULL"):J.label===s.target).length,Q=i.records3[s.target]||0;i.records3[s.target]=Math.max(Q,Y),i.notice=s.target+"\u3000"+Y+"/3\u3000"+(Y>Q?"\u500B\u4EBA\u65B0\u9AD8":"\u6700\u4F73 "+Q+"/3"),i.history[0]=i.notice,f(),R=s.training.map(J=>J.label).join(" \xB7 ")+"\u3000\u5E73\u5747\u504F\u5DEE "+(L*170/157).toFixed(1)+" mm"}e.innerHTML="<header><h1>"+On[s.mode]+'</h1></header><section class="panel flash"><b>'+Gr(u)+"</b><h2>"+Gr(i.notice)+"</h2><p>"+R+'</p><div class="grid">'+Hr(s.target?"drill"+s.target:s.route==="quick"?"go"+s.mode:s.route,s.route==="quick"?"\u518D\u6311\u6230":"\u8FD4\u56DE\u8CFD\u7A0B")+tt("watch0","\u91CD\u64AD")+tt("results","\u6392\u540D")+tt("home","\u6703\u6240")+tt("go96","\u7DF4\u7FD2\u6536\u93E2")+"</div></section>"}async function k(B){for(let[R,U]of s.log){if(B!==g||n.winner!==-1)break;D(),await W(t("throw,"+R+","+U),B)}B===g&&M("results")}window.addEventListener("keydown",B=>{B.code==="Space"&&o==="lane"&&(B.preventDefault(),B.repeat||w())},!0),e.onclick=B=>{let R=B.target.closest("button")?.dataset.act;if(!(!R||p&&!v)){if(b(),R==="resume")return S(i.live);if(R.startsWith("watch"))return S(i.recent[+R.slice(5)],!0);if(R.startsWith("drill")&&!i.live)return Dn(i,"quick","Practice"),i.live.target=R.slice(5),i.live.training=[],f(),S(i.live);if(R==="play"||R.startsWith("go")||R.startsWith("drill")){if(i.live)return r="\u8ACB\u5148\u5B8C\u6210\u73FE\u6709\u6BD4\u8CFD\uFF0C\u6216\u53BB\u5B58\u6A94\u9801\u653E\u68C4\u672C\u5C40\u3002",M();Dn(i,R==="play"?o:"quick",R.slice(2))&&(f(),S(i.live));return}if(R==="next")el(i,o);else if(R==="skip")confirm("\u78BA\u5B9A\u653E\u68C4\u672C\u7AD9\uFF1F")&&i.circuits.ranking.stops.push(-1);else if(R.startsWith("gear")&&R.length===5)i.gear=+R[4];else if(R==="mute")i.mute=!i.mute;else if(R==="abandon"){if(confirm("\u653E\u68C4\u4ECA\u5C40\uFF1F\u751F\u6DAF\u8CFD\u6703\u7576\u843D\u6557\u3002"))if(i.live.route==="quick")i.live=null;else{let U=i.live;ol(i,U,{winner:1,starter:0}),i.recent.shift(),i.history.shift()}}else if(R==="export"){let U=document.createElement("a");U.href=URL.createObjectURL(new Blob([JSON.stringify(i)])),U.download="harbour.json",U.click(),setTimeout(()=>URL.revokeObjectURL(U.href),1e3);return}else if(R==="legacy"||R==="import"){let U=O=>{try{let L=sl(O);confirm("\u7528\u532F\u5165\u5B58\u6A94\u66FF\u63DB\u9810\u89BD\u7248\u9032\u5EA6\uFF1F")&&(i=L,r="",f(),M())}catch{r="\u6435\u5514\u5230\u6709\u6548\u5B58\u6A94",M("save")}};if(R==="legacy")try{U(localStorage.getItem("darts-ascension-3d-2"))}catch{U(null)}else{let O=document.createElement("input");O.type="file",O.accept=".json",O.onchange=async()=>U(await O.files[0].text()),O.click()}return}else return M(R);f(),M(o)}},M()};var Ta=382,Fn=54,t_={tip:.09,barrel:.37,shaft:.62,flight:.9},Bi=({x:e,y:t},i=0)=>({x:e,y:-t,z:i});function uu(e,t,i){let r=Ta/t.width,a=t.left+t.width/2-e.left,n=t.top+t.height/2-e.top;return{x:(e.width/2-a)*r,y:(n-e.height/2)*r,z:i,aspect:e.width/e.height,fov:2*Math.atan(e.height*r/(2*i))*180/Math.PI}}function Bn(e,t,i){let{angle:r,length:a}=e.pose??qo(e.landing,t,i);return{x:Math.cos(r)*a,y:-Math.sin(r)*a,z:Math.sqrt(Fn**2-a**2)}}function du(e,t,i){let r=i?-1:1,a=Bi(e.landing),n={x:r*86,y:-108,z:290},s=(e.contacts??[]).map((o,l)=>{let c=t[o.pin],h=c?Bn(c,i,o.pin).z:Fn;return{...Bi(o.at,h*t_[o.part]),time:.72+l*.12,pin:o.pin}});return e.contact==="brush"&&s.length===0&&s.push({...Bi(e.entry,18),time:.8}),[{...n,time:0},...s,{...a,time:1}]}function kn(e,t){let i=e.findIndex(o=>o.time>=t);if(i<=0)return i===-1?e.at(-1):e[0];let r=e[i-1],a=e[i],n=(t-r.time)/(a.time-r.time),s=i===1?19*Math.sin(Math.PI*n):0;return{x:r.x+(a.x-r.x)*n,y:r.y+(a.y-r.y)*n+s,z:r.z+(a.z-r.z)*n}}var pu="#242a26",fu="#b6ac94",ll="#a54736",cl="#368165",ul=Math.PI*2;function hl(e,t,i){e.beginPath(),e.arc(0,0,t,0,ul),e.fillStyle=i,e.fill()}function dl(){let e=document.createElement("canvas");e.width=e.height=Ta*3;let t=e.getContext("2d");t.setTransform(3,0,0,3,e.width/2,e.height/2);let i=t.createRadialGradient(0,0,151,0,0,190);i.addColorStop(0,"#181c17"),i.addColorStop(.66,"#252923"),i.addColorStop(.91,"#353d34"),i.addColorStop(1,"#56594c"),hl(t,190,i);for(let[a,n]of xa.entries()){let s=(a-.5)*Math.PI/10-Math.PI/2,o=s+Math.PI/10;for(let[c,h,d]of[[et.outer,et.tripleIn,a%2?fu:pu],[et.tripleIn,et.tripleOut,a%2?cl:ll],[et.tripleOut,et.doubleIn,a%2?fu:pu],[et.doubleIn,et.doubleOut,a%2?cl:ll]])t.beginPath(),t.arc(0,0,h,s,o),t.arc(0,0,c,o,s,!0),t.closePath(),t.fillStyle=d,t.fill(),t.lineWidth=.78,t.strokeStyle="#141612",t.stroke();let l=a*Math.PI/10;t.font="bold 15px system-ui,sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillStyle="#f1ead5",t.fillText(String(n),Math.sin(l)*174,-Math.cos(l)*174)}hl(t,et.outer,cl),hl(t,et.inner,ll),t.beginPath();for(let a of[et.inner,et.outer,et.tripleIn,et.tripleOut,et.doubleIn,et.doubleOut,185])t.moveTo(a,0),t.arc(0,0,a,0,ul);t.strokeStyle="#100f0d",t.lineWidth=.8,t.stroke(),t.beginPath();for(let a=-154;a<=154;a+=3.1)for(let n=-154;n<=154;n+=3.1)Math.hypot(n,a)>et.doubleOut-1.5||(t.moveTo(n+.51,a),t.arc(n,a,.51,0,ul));t.fillStyle="#0b100d77",t.fill();let r=new ah(e);return r.colorSpace=Lt,r.anisotropy=2,r}function ht(e,t,i,r,a,n,s,o){let l=new rt(new ir(t,i,r),o);return l.position.set(a,n,s),e.add(l),l}function mu(e){let t=new Yt,i=new mt({color:4740173,roughness:.44,metalness:.58}),r=new mt({color:2370606,roughness:.87}),a=new mt({color:2176042,roughness:.7}),n=new mt({color:4016707,roughness:.57,metalness:.24}),s=new mt({color:4542792,roughness:.95}),o=new mt({color:2313536,roughness:.96}),l=new mt({color:3160628,roughness:.95}),c=e==="0"||e==="4"||e==="5",h=new tr({color:c?16761974:9437153}),d=new mt({color:8557704,metalness:.65,roughness:.32});ht(t,1110,860,28,0,85,-183,r),ht(t,1060,18,1160,0,-332,390,s);for(let v=-110;v<=930;v+=80)ht(t,1060,.5,1.3,0,-322.6,v,l);ht(t,295,2,635,0,-321.7,316,o),ht(t,258,2,8,0,-320.2,548,h);for(let v of[-1,1]){ht(t,2,1.5,629,v*143,-320.2,316,d),ht(t,27,840,920,v*530,83,274,r),ht(t,3,5,875,v*515,146,270,h),ht(t,147,300,31,v*368,-111,-152,n);for(let f=298;f<=438;f+=20)ht(t,3,300,8,v*f,-111,-133,i)}ht(t,441,42,132,0,-301,-34,n),ht(t,401,520,112,0,-26,-67,i),ht(t,397,522,4,0,-27,-8,a),ht(t,354,39,31,0,218,1,n),ht(t,328,2,5,0,198,13,h);for(let v of[-1,1]){ht(t,9,462,18,v*196,-25,-5,d),ht(t,3,164,4,v*195,-113,5,h),ht(t,2,198,54,v*201,-92,-54,n);let f=new rt(new Dr(3,3,2,12),d);f.rotation.x=Math.PI/2,f.position.set(v*181,189,-8),t.add(f)}let u=new rt(new fa(189,2.3,9,128),d);u.position.z=-.7;let p=new rt(new Dr(190.5,190.5,8,96),n);p.rotation.x=Math.PI/2,p.position.z=-4.6,t.add(u,p);let g=new rt(new gn(Ta,Ta),new mt({map:dl(),roughness:.79,alphaTest:.5}));return t.add(g),ht(t,301,10,17,0,-207,-.5,d),ht(t,269,56,15,0,-253,-2,r),ht(t,49,7,2,0,-251,6,h),t}function zn(e,t){let i=new Yt,r=new mt({color:14472380,roughness:.58}),a=new mt({color:e?8623252:12488518,metalness:.74,roughness:.36}),n=new mt({color:4278080,roughness:.42,metalness:.33}),s=new mt({color:t,roughness:.57,side:jt}),o=(h,d,u,p,g)=>{let v=new rt(new Dr(p,u,d-h,12),g);v.rotation.x=Math.PI/2,v.position.z=(h+d)/2,i.add(v)};o(0,8,.21,.87,r),o(8,26,1.25,1.52,a);for(let h=10;h<25;h+=3)o(h,h+.52,1.54,1.54,n);o(26,45,.76,.58,n);let l=new Vo;l.moveTo(38,0),l.lineTo(46,4.7),l.lineTo(Fn,6),l.lineTo(52,0),l.lineTo(38,0);let c=new yh(l);c.rotateY(-Math.PI/2);for(let h=0;h<4;h++){let d=new rt(c,s);d.rotation.z=h*Math.PI/2,i.add(d)}return i}var i_={home:"club",career:"schedule",league:"schedule",ranking:"schedule",training:"practice",lab:"practice",quick:"practice",pressure:"practice",daily:"practice",shop:"equipment",gear:"equipment",trophies:"trophies",records:"screen",replay:"screen",profile:"screen",settings:"screen",more:"club"},r_={club:{label:"\u6703\u6240\u5927\u5802",accent:6021045,from:[425,195,690],at:[-10,-18,0]},schedule:{label:"\u751F\u6DAF\u8CFD\u4E8B\u5340",accent:15120234,from:[275,140,555],at:[0,5,-30]},practice:{label:"\u7DF4\u7FD2\u93E2\u9053",accent:7980270,from:[265,125,621],at:[0,-22,-34]},equipment:{label:"\u88DD\u5099\u5DE5\u4F5C\u53F0",accent:14923635,from:[169,89,290],at:[1,6,8]},trophies:{label:"\u734E\u76C3\u5C55\u5EF3",accent:14990699,from:[233,128,489],at:[0,4,0]},screen:{label:"\u8CFD\u4E8B\u653E\u6620\u5BA4",accent:9286382,from:[254,141,544],at:[0,4,0]}};var Wr=(e,t=.7,i=.12)=>new mt({color:e,roughness:t,metalness:i});function Ke(e,t,i,r){let a=new rt(new ir(...i),t);return a.position.set(...r),e.add(a),a}function Vn(e,t,i,r,a,n,s,o){let l=new rt(new Dr(i,r,a,24),t);return l.position.set(n,s,o),e.add(l),l}function a_(e,t,i,r,a,n){Ke(e,t,[126,236,30],[a,-18,n-16]),Ke(e,t,[146,16,49],[a,-138,n-10]);let s=new rt(new oh(58,72),new mt({map:r,roughness:.8}));s.position.set(a,21,n),e.add(s);let o=new rt(new fa(59,1.8,9,72),i);o.position.copy(s.position),e.add(o),Ke(e,i,[87,2,4],[a,88,n+1])}function n_(e,t,i){let r=new Yt,a=Wr(3359294,.86),n=Wr(1845546),s=Wr(4609106,.52,.32),o=Wr(2113083,.98),l=Wr(6378049,.73),c=Wr(12618562,.32,.56),h=new tr({color:t}),d=new tr({color:16766618});Ke(r,a,[1e3,20,1150],[0,-159,290]),Ke(r,n,[1e3,450,22],[0,75,-140]),Ke(r,n,[25,450,905],[-479,75,250]),Ke(r,n,[25,450,905],[479,75,250]);for(let p=-420;p<=422;p+=84)Ke(r,s,[4,360,21],[p,40,-119]);for(let p=-40;p<=550;p+=100)Ke(r,n,[950,.5,2],[0,-148.8,p]);for(let p of[-429,429])Ke(r,h,[3,4,680],[p,109,214]),Ke(r,s,[12,317,14],[p,9,-101]);Ke(r,d,[520,6,28],[0,190,102]);let u=null;if(e==="club"||e==="practice"){let p=dl(),g=e==="club"?[-202,-4,194]:[-94,94];for(let v of g)a_(r,s,h,p,v,-77),Ke(r,o,[118,2,550],[v,-147.5,202]),Ke(r,h,[117,1,5],[v,-145.7,392]);if(e==="club"){Ke(r,l,[188,11,76],[187,-55,270]);for(let v of[111,261])Ke(r,s,[9,90,56],[v,-105,270])}}else if(e==="equipment"){Ke(r,s,[264,81,111],[0,-106,2]),Ke(r,l,[306,12,141],[0,-58,12]),Ke(r,o,[238,2,93],[0,-51,12]);let p=Ke(r,s,[104,5,68],[0,-43,14]);p.rotation.y=-.24,u=zn(!1,i),u.scale.setScalar(2.05),u.position.set(-47,-8,14),r.add(u),Ke(r,h,[220,2,2],[0,-57,84])}else if(e==="trophies")for(let[p,g]of[-130,0,130].entries()){let v=-138+p*19;Vn(r,s,43,48,21,g,v,4),Vn(r,c,17,20,7,g,v+16,4),Vn(r,c,7,10,21,g,v+29,4),Vn(r,c,31,12,39,g,v+55,4);for(let f of[-1,1]){let m=new rt(new fa(15,2.6,8,24),c);m.position.set(g+f*31,v+62,4),r.add(m)}}else{let p=e==="schedule"?[-137,0,137]:[0];for(let[g,v]of p.entries()){let f=e==="schedule"?111:295;Ke(r,s,[f+11,136,16],[v,10,-69]),Ke(r,n,[f,122,3],[v,11,-60]),Ke(r,h,[f-21,4,2],[v,55,-57]);for(let m=0;m<4;m++)Ke(r,s,[f-26,5,2],[v,-29+m*18,-57]),Ke(r,g===1?d:h,[f*.17,3,3],[v+(f-37)/2,-29+m*18,-55]);Ke(r,s,[5,97,15],[v,-104,-68])}}return{room:r,dart:u}}var Gn=class{constructor(){this.canvas=document.createElement("canvas"),this.canvas.className="club-canvas",this.canvas.setAttribute("aria-hidden","true");let t=this.canvas.getContext("webgl2",{antialias:!0});if(!t)throw new Error("WebGL2 unavailable");this.renderer=new yn({canvas:this.canvas,context:t,antialias:!0}),this.renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5)),this.scene=new mn,this.scene.background=new Ge(1386021),this.camera=new Mt(55,1,1,2200),this.scene.add(new vn(14349807,4608836,2.5));let i=new Ur(16766880,2.7);i.position.set(-220,300,290);let r=new Ur(9043942,1.6);r.position.set(290,100,180),this.scene.add(i,r),this.resize=new ResizeObserver(()=>this.draw()),this.canvas.addEventListener("webglcontextlost",()=>{this.hide(),this.lost=!0})}show(t,i,r,a){if(this.hide(),this.lost||!t.isConnected)return;let n=i_[i]??"club",s=r_[n],o=n==="equipment"?n+r:n;if(o!==this.key&&(this.removeRoom(),this.key=o,{room:this.room,dart:this.dart}=n_(n,s.accent,r),this.scene.add(this.room)),this.host=t,this.layout=s,t.prepend(this.canvas),t.dataset.world="ready",this.resize.observe(t),this.angle=0,this.dart?this.rotateDart(0):this.draw(),a)return;let l=performance.now(),c=h=>{this.angle=(1-Math.min(1,(h-l)/680))*.11,this.draw(),this.angle>0&&(this.frame=requestAnimationFrame(c))};this.frame=requestAnimationFrame(c)}draw(){if(!this.host)return;let{width:t,height:i}=this.host.getBoundingClientRect();if(!t||!i)return;let[r,a,n]=this.layout.from;this.camera.aspect=t/i,this.camera.fov=this.dart?41:Math.max(43,Math.min(63,40/this.camera.aspect)),this.camera.position.set(r+n*this.angle,a,n),this.camera.lookAt(new I(...this.layout.at)),this.camera.updateProjectionMatrix(),(t!==this.width||i!==this.height)&&(this.renderer.setSize(t,i,!1),this.width=t,this.height=i),this.renderer.render(this.scene,this.camera)}rotateDart(t){if(!this.dart)return;let i=t*Math.PI/180+1.1;this.dart.rotation.set(Math.PI/12,i,.1),this.dart.position.set(-52*Math.sin(i),-4,8-51*Math.cos(i)),this.draw()}hide(){cancelAnimationFrame(this.frame),this.resize.disconnect(),this.host&&delete this.host.dataset.world,this.canvas.remove(),this.host=null}removeRoom(){if(!this.room)return;let t=new Set,i=new Set,r=new Set;this.room.traverse(a=>{a.geometry&&t.add(a.geometry),a.material&&i.add(a.material),a.material?.map&&r.add(a.material.map)});for(let a of[...t,...i,...r])a.dispose();this.scene.remove(this.room)}};var s_=560,wa=new I(0,0,1),gu=({x:e,y:t,z:i})=>new I(e,t,i),Hn=class{constructor(t,{venue:i,color:r="#eee2c2",room:a=!1,onLost:n}={}){this.board=t,this.arena=t.parentElement,this.canvas=document.createElement("canvas"),this.canvas.className="scene-canvas",this.canvas.setAttribute("aria-hidden","true");let s={alpha:!0,antialias:!0},o=this.canvas.getContext("webgl2",s);if(!o)throw new Error("WebGL2 is unavailable");this.renderer=new yn({canvas:this.canvas,context:o,...s}),this.renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5)),this.renderer.setClearColor(1054737,0),this.scene=new mn,this.camera=new Mt(50,1,1,1800),this.roomCamera=new Mt(50,1,1,1800),this.transitionCamera=new Mt(50,1,1,1800),this.closeCamera=new Mt(42,1,1,1800),this.roomCamera.position.set(320,99,758),this.roomCamera.lookAt(0,-97,62),this.room=a,this.arena.dataset.camera=a?"room":"aim",this.scene.add(new vn(16773079,3621689,2.2),mu(i));let l=new Ur(16770248,2.15);l.position.set(-95,160,220),this.scene.add(l);let c=new Ur(9036989,1.35);c.position.set(180,36,85),this.scene.add(c),this.groups=[!1,!0].map(p=>{let g=Array.from({length:4},()=>zn(p,p?"#f5a078":r));return this.scene.add(...g),g.forEach(v=>v.visible=!1),g}),this.grip=new Yt;let h=new mt({color:13736051,roughness:.84}),d=new mt({color:2116688}),u=(p,g,v,f,m,b,M=h)=>{let S=new rt(new Mh(1,14,10),M);return S.position.set(p,g,v),S.scale.set(f,m,b),this.grip.add(S),S};u(9,-12,20,11,12,17),u(15,-29,42,12,16,30,d).rotation.x=.66,this.digits=[u(-3,-3,15,3.3,4,9),u(3,2,16,3.6,4,10),u(5,-5,21,3,4,9)],u(3,-11,14,6,3,7),u(5,-16,15,6,3,7),this.grip.visible=!1,this.scene.add(this.grip),this.pins=[],this.darts=[],this.frame=0,this.settleFrame=0,this.look=new Mi,this.tail=new I,this.canvas.addEventListener("webglcontextlost",this.onLost=p=>{p.preventDefault(),this.dispose(),n?.()}),this.arena.prepend(this.canvas),this.resize=new ResizeObserver(()=>this.fit()),this.resize.observe(this.arena),this.resize.observe(t),this.fit()}fit(){let t=this.canvas.getBoundingClientRect(),i=this.board.getBoundingClientRect();if(!t.width||!t.height||!i.width)return;let{x:r,y:a,z:n,aspect:s,fov:o}=uu(t,i,s_);this.camera.position.set(r,a,n),this.camera.aspect=this.closeCamera.aspect=this.roomCamera.aspect=this.transitionCamera.aspect=s,this.camera.fov=o,this.roomCamera.fov=Math.max(43,Math.min(54,36/s)),this.camera.updateProjectionMatrix(),this.roomCamera.updateProjectionMatrix(),this.closeCamera.updateProjectionMatrix(),this.renderer.setSize(t.width,t.height,!1),this.paint()}paint(){let t=this.oblique?this.closeCamera:this.cameraMoving?this.transitionCamera:this.room?this.roomCamera:this.camera;this.renderer.render(this.scene,t)}setRoom(t,i=!1){if(t===this.room&&!this.cameraMoving)return;let r=this.cameraMoving?this.transitionCamera:this.room?this.roomCamera:this.camera;if(this.room=t,cancelAnimationFrame(this.cameraFrame),this.cameraMoving=!1,this.arena.dataset.camera=t?"room":"aim",!i){this.paint();return}let a=t?this.roomCamera:this.camera,n=r.position.clone(),s=r.quaternion.clone(),o=r.fov,l=performance.now(),c=this.transitionCamera;this.cameraMoving=!0,this.arena.dataset.camera="moving";let h=d=>{let u=Math.min(1,(d-l)/270),p=u*u*(3-2*u);c.position.lerpVectors(n,a.position,p),c.quaternion.slerpQuaternions(s,a.quaternion,p),c.fov=o+(a.fov-o)*p,c.updateProjectionMatrix(),u<1?this.cameraFrame=requestAnimationFrame(h):(this.cameraMoving=!1,this.arena.dataset.camera=t?"room":"aim"),this.paint()};this.cameraFrame=requestAnimationFrame(h)}stopSettle(){cancelAnimationFrame(this.settleFrame),this.settleFrame=0;for(let{model:t,orientation:i}of this.pins)t.quaternion.copy(i)}setDarts(t,i,r=!1){this.stopSettle(),this.darts=t.slice();let a=Number(i);for(let s of this.groups)s.slice(0,3).forEach(o=>o.visible=!1);this.pins=t.map((s,o)=>{let l=this.groups[a][o];if(!s.hit.m)return{model:l,orientation:l.quaternion.clone()};let c=gu(Bn(s,a,o)),{x:h,y:d,z:u}=Bi(s.landing);return l.position.set(h,d,u),l.quaternion.setFromUnitVectors(wa,c.normalize()),l.visible=!0,{model:l,orientation:l.quaternion.clone()}});let n=this.pins.at(-1);if(r&&n?.model.visible){let s=performance.now(),o=l=>{let c=Math.min(1,(l-s)/190);n.model.quaternion.copy(n.orientation).multiply(this.look.setFromAxisAngle(wa,.18*Math.sin(c*18)*(1-c)**2)),this.paint(),c<1&&(this.settleFrame=requestAnimationFrame(o))};this.settleFrame=requestAnimationFrame(o)}this.paint()}aimCloseup(t){let i=t.landing;this.closeCamera.position.set(i.x+88,-i.y+29,117),this.closeCamera.lookAt(i.x+8,-i.y,23),this.oblique=!0,this.arena.dataset.closeup="true"}animate(t,i,r){this.stopSettle();let a=performance.now();return t.visible=!0,this.canvas.dataset.flight=this.oblique?"closeup":"3d",new Promise(n=>{this.complete=()=>{cancelAnimationFrame(this.frame),t.visible=!1,this.grip.visible=!1,this.oblique=!1,delete this.arena.dataset.closeup,delete this.canvas.dataset.flight,this.complete=null,this.stopSettle(),this.disposed||this.paint(),n()};let s=o=>{let l=Math.min(1,(o-a)/i);r(l),this.paint(),l<1?this.frame=requestAnimationFrame(s):this.complete()};r(0),this.paint(),this.frame=requestAnimationFrame(s)})}fly(t,i,{close:r=!1,reduced:a=!1,closeup:n=!1}={}){this.complete?.(),this.setRoom(!1);let s=Number(i),o=this.groups[s][3],l=du(t,this.darts,s);a&&(l[0]={...Bi(t.landing,90),time:0},l[0].x+=i?-16:16,l[0].y-=28),(n||r&&!a)&&(this.aimCloseup(t),l[0]={...Bi(t.entry,n?115:150),time:0});let c=gu(Bn(t,s,this.darts.length)).normalize(),h=a?160:n?1100:r?660:t.contact==="brush"?415:310,d=r||a?0:155;return this.animate(o,h+d,u=>{let p=u*(h+d),g=Math.max(0,(p-d)/h),v=r||n?1-(1-g)**1.6:g,f=kn(l,v),m=d?Math.sin(Math.PI*Math.min(1,p/d)):0;f.z+=m*39,f.y-=m*10,this.grip.visible=!!d&&g<.62;let b=Math.min(1,g*6);this.grip.scale.x=i?-1:1,this.grip.position.set(l[0].x,l[0].y-m*10+b*14-250*g*g,l[0].z+39*m-83*g),this.grip.rotation.x=g*1.6,this.digits.forEach((D,A)=>D.rotation.y=(A===0?-1:1)*(.1+b*.81));let M=kn(l,Math.max(0,v-.015)),S=kn(l,Math.min(1,v+.015));this.tail.set(M.x-S.x,M.y-S.y,M.z-S.z).normalize(),this.tail.lerp(c,Math.max(0,(v-.76)/.24)).normalize(),o.position.set(f.x,f.y,f.z),o.quaternion.setFromUnitVectors(wa,this.tail),o.quaternion.multiply(this.look.setFromAxisAngle(wa,Math.PI*2*v));for(let D of l){let A=this.pins[D.pin];if(!A||v<D.time||a)continue;let C=(v-D.time)*h/140,_=Math.max(0,1-C)*Math.sin(C*14)*.15;A.model.quaternion.copy(A.orientation).multiply(this.look.setFromAxisAngle(wa,_))}})}bounce(t,i){this.complete?.();let r=this.groups[Number(i)][3],a=Bi(t.landing),n=i?-1:1;return this.animate(r,240,s=>{r.position.set(a.x+s*n*32,a.y+39*s-124*s*s,2+100*s),r.rotation.set(s*3.2,s*n*2,.3)})}dispose(){if(this.disposed)return;this.disposed=!0,this.complete?.(),this.stopSettle(),cancelAnimationFrame(this.cameraFrame),this.resize?.disconnect(),this.canvas.removeEventListener("webglcontextlost",this.onLost),this.canvas.remove(),delete this.arena.dataset.view,delete this.arena.dataset.closeup,delete this.arena.dataset.camera;let t=new Set,i=new Set;this.scene.traverse(r=>{r.geometry&&t.add(r.geometry),r.material&&i.add(r.material)});for(let r of t)r.dispose();for(let r of i)r.map?.dispose(),r.dispose();this.renderer.dispose(),this.renderer.forceContextLoss()}};window.mountLane=e=>{let t=new Gn,i=document.querySelector("#world"),r=document.querySelector("#arena"),a=["#fac681","#76dfea","#9bea75"],n=0,s,o,l=[],c=0;t.canvas.addEventListener("pointerup",h=>{if(t.key!=="club")return;let d=t.canvas.getBoundingClientRect();for(let[u,p,g,v]of[[-202,21,-77,"cup"],[-4,21,-77,"league"],[194,21,-77,"ranking"],[187,-55,270,"gear"]]){let f=new I(u,p,g).project(t.camera),m=h.clientX-d.left-(1+f.x)*d.width/2,b=h.clientY-d.top-(1-f.y)*d.height/2;if(Math.hypot(m,b)<d.height*.091){window.selectRoom(v);break}}}),window.rotateGear=h=>t.rotateDart(h),window.lane=h=>{let[d,u]=h.split(",");if(d==="gear"){n=+u;return}if(d==="room"){if(c++,+u==4){t.hide(),r.hidden=!1,s??=new Hn(document.querySelector("#board"),{color:a[n],onLost:()=>location.reload()}),l=e("pins").split(";").filter(Boolean).map(Vr),s.setDarts(l,!!l[0]?.side);return}s?.dispose(),s=null,r.hidden=!0,t.show(i,["home","career","gear","trophies"][u],a[n],!1);return}if(d==="reset"){l=[],s.setDarts([],!1);return}if(d==="play"||d==="close"){let g=c,v=o,f=!!v.side;s.fly(v,f,{close:d==="close"}).then(async()=>{g===c&&(v.bounce&&await s.bounce(v,f),g===c&&(l.push(v),s.setDarts(l,f,!0),window.dartsArrived()))});return}d==="start"&&(n=+h.split(",").at(-1));let p=e(h);return(d==="throw"||d==="bot")&&(o=Vr(p)),p},window.enterClub()};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
