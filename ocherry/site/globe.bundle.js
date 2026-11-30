(()=>{var $1=0,Qa=1,J1=2;var Dr=1,K1=2,Xi=3,oi=0,At=1,Sn=2,_i=0,qi=1,ja=2,e0=3,t0=4,Q1=5;var xi=100,j1=101,e2=102,t2=103,n2=104,i2=200,r2=201,s2=202,o2=203,n0=204,i0=205,a2=206,l2=207,c2=208,u2=209,h2=210,f2=211,d2=212,p2=213,m2=214,Ns=0,Ds=1,Fs=2,Bi=3,Us=4,Os=5,Bs=6,zs=7,r0=0,g2=1,_2=2,bn=0,s0=1,o0=2,a0=3,l0=4,c0=5,u0=6,h0=7;var f0=300,yi=301,Yi=302,fo=303,po=304,ks=1e3,_n=1001,Gs=1002,bt=1003,x2=1004;var Fr=1005;var Ft=1006,mo=1007;var Gn=1008;var Xt=1009,d0=1010,p0=1011,Zi=1012,go=1013,fn=1014,en=1015,dn=1016,_o=1017,xo=1018,vi=1020,m0=35902,g0=35899,_0=1021,x0=1022,pn=1023,Bn=1026,Vn=1027,yo=1028,vo=1029,ai=1030,Mo=1031;var So=1033,Ur=33776,Or=33777,Br=33778,zr=33779,bo=35840,Eo=35841,wo=35842,Ao=35843,To=36196,Ro=37492,Co=37496,Po=37488,Io=37489,kr=37490,Lo=37491,No=37808,Do=37809,Fo=37810,Uo=37811,Oo=37812,Bo=37813,zo=37814,ko=37815,Go=37816,Vo=37817,Ho=37818,Wo=37819,Xo=37820,qo=37821,Yo=36492,Zo=36494,$o=36495,Jo=36283,Ko=36284,Gr=36285,Qo=36286;var dr=2300,Vs=2301,Is=2302,qa=2303,Ya=2400,Za=2401,$a=2402;var y2=3200;var y0=0,v2=1,Hn="",Gt="srgb",pr="srgb-linear",mr="linear",Je="srgb";var Ls=7680;var M2=519,S2=512,b2=513,E2=514,v0=515,w2=516,A2=517,M0=518,S0=519,T2=35044;var b0="300 es",Qt=2e3,gr=2001;function hc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function fc(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function _r(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function R2(){let i=_r("canvas");return i.style.display="block",i}var S1={},zi=null;function E0(...i){let e="THREE."+i.shift();zi?zi("log",e,...i):console.log(e,...i)}function C2(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Re(...i){i=C2(i);let e="THREE."+i.shift();if(zi)zi("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Pe(...i){i=C2(i);let e="THREE."+i.shift();if(zi)zi("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function fr(...i){let e=i.join(" ");e in S1||(S1[e]=!0,Re(...i))}function P2(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var I2={[Ns]:Ns,[Fs]:Bs,[Us]:Us,[Bi]:Os,[Ds]:Ds,[Bs]:Fs,[zs]:zs,[Os]:Bi},xn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Ct=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ea=Math.PI/180,Hs=180/Math.PI;function Vr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ct[i&255]+Ct[i>>8&255]+Ct[i>>16&255]+Ct[i>>24&255]+"-"+Ct[e&255]+Ct[e>>8&255]+"-"+Ct[e>>16&15|64]+Ct[e>>24&255]+"-"+Ct[t&63|128]+Ct[t>>8&255]+"-"+Ct[t>>16&255]+Ct[t>>24&255]+Ct[n&255]+Ct[n>>8&255]+Ct[n>>16&255]+Ct[n>>24&255]).toLowerCase()}function He(i,e,t){return Math.max(e,Math.min(t,i))}function dc(i,e){return(i%e+e)%e}function wa(i,e,t){return(1-t)*i+t*e}function L2(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function w0(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function pc(i,e){if(e.constructor===Float32Array)return i;let t=w0(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function mc(i,e){if(e.constructor===Float32Array)return i;let t=w0(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ye=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let c=n[r+0],l=n[r+1],u=n[r+2],f=n[r+3],h=s[o+0],d=s[o+1],g=s[o+2],v=s[o+3];if(f!==v||c!==h||l!==d||u!==g){let m=c*h+l*d+u*g+f*v;m<0&&(h=-h,d=-d,g=-g,v=-v,m=-m);let p=1-a;if(m<.9995){let M=Math.acos(m),A=Math.sin(M);p=Math.sin(p*M)/A,a=Math.sin(a*M)/A,c=c*p+h*a,l=l*p+d*a,u=u*p+g*a,f=f*p+v*a}else{c=c*p+h*a,l=l*p+d*a,u=u*p+g*a,f=f*p+v*a;let M=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=M,l*=M,u*=M,f*=M}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],c=n[r+1],l=n[r+2],u=n[r+3],f=s[o],h=s[o+1],d=s[o+2],g=s[o+3];return e[t]=a*g+u*f+c*d-l*h,e[t+1]=c*g+u*h+l*f-a*d,e[t+2]=l*g+u*d+a*h-c*f,e[t+3]=u*g-a*f-c*h-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(r/2),f=a(s/2),h=c(n/2),d=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=h*u*f+l*d*g,this._y=l*d*f-h*u*g,this._z=l*u*g+h*d*f,this._w=l*u*f-h*d*g;break;case"YXZ":this._x=h*u*f+l*d*g,this._y=l*d*f-h*u*g,this._z=l*u*g-h*d*f,this._w=l*u*f+h*d*g;break;case"ZXY":this._x=h*u*f-l*d*g,this._y=l*d*f+h*u*g,this._z=l*u*g+h*d*f,this._w=l*u*f-h*d*g;break;case"ZYX":this._x=h*u*f-l*d*g,this._y=l*d*f+h*u*g,this._z=l*u*g-h*d*f,this._w=l*u*f+h*d*g;break;case"YZX":this._x=h*u*f+l*d*g,this._y=l*d*f+h*u*g,this._z=l*u*g-h*d*f,this._w=l*u*f-h*d*g;break;case"XZY":this._x=h*u*f-l*d*g,this._y=l*d*f-h*u*g,this._z=l*u*g+h*d*f,this._w=l*u*f+h*d*g;break;default:Re("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],f=t[10],h=n+a+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-c)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(He(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-n*l,this._z=s*u+o*l+n*c-r*a,this._w=o*u-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,r=-r,s=-s,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(b1.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(b1.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*n),u=2*(a*t-s*r),f=2*(s*n-o*t);return this.x=t+c*l+o*f-a*u,this.y=n+c*u+a*l-s*f,this.z=r+c*f+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Aa.copy(this).projectOnVector(e),this.sub(Aa)}reflect(e){return this.sub(Aa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Aa=new W,b1=new yn,Ie=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,s,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l)}set(e,t,n,r,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],h=n[2],d=n[5],g=n[8],v=r[0],m=r[3],p=r[6],M=r[1],A=r[4],S=r[7],T=r[2],E=r[5],_=r[8];return s[0]=o*v+a*M+c*T,s[3]=o*m+a*A+c*E,s[6]=o*p+a*S+c*_,s[1]=l*v+u*M+f*T,s[4]=l*m+u*A+f*E,s[7]=l*p+u*S+f*_,s[2]=h*v+d*M+g*T,s[5]=h*m+d*A+g*E,s[8]=h*p+d*S+g*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*s*u+n*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=u*o-a*l,h=a*c-u*s,d=l*s-o*c,g=t*f+n*h+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=f*v,e[1]=(r*l-u*n)*v,e[2]=(a*n-r*o)*v,e[3]=h*v,e[4]=(u*t-r*c)*v,e[5]=(r*s-a*t)*v,e[6]=d*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return fr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ta.makeScale(e,t)),this}rotate(e){return fr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ta.makeRotation(-e)),this}translate(e,t){return fr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ta.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ta=new Ie,E1=new Ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),w1=new Ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gc(){let i={enabled:!0,workingColorSpace:pr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Je&&(r.r=On(r.r),r.g=On(r.g),r.b=On(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Je&&(r.r=Oi(r.r),r.g=Oi(r.g),r.b=Oi(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Hn?mr:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[pr]:{primaries:e,whitePoint:n,transfer:mr,toXYZ:E1,fromXYZ:w1,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:e,whitePoint:n,transfer:Je,toXYZ:E1,fromXYZ:w1,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}}),i}var Ge=gc();function On(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Oi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var bi,Ws=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{bi===void 0&&(bi=_r("canvas")),bi.width=e.width,bi.height=e.height;let r=bi.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=bi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=_r("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=On(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(On(t[n]/255)*255):t[n]=On(t[n]);return{data:t,width:e.width,height:e.height}}else return Re("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_c=0,ki=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_c++}),this.uuid=Vr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ra(r[o].image)):s.push(Ra(r[o]))}else s=Ra(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Ra(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ws.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Re("Texture: Unable to serialize Texture."),{})}var xc=0,Ca=new W,Bt=class i extends xn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=_n,r=_n,s=Ft,o=Gn,a=pn,c=Xt,l=i.DEFAULT_ANISOTROPY,u=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xc++}),this.uuid=Vr(),this.name="",this.source=new ki(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ca).x}get height(){return this.source.getSize(Ca).y}get depth(){return this.source.getSize(Ca).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Re(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Re(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==f0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ks:e.x=e.x-Math.floor(e.x);break;case _n:e.x=e.x<0?0:1;break;case Gs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ks:e.y=e.y-Math.floor(e.y);break;case _n:e.y=e.y<0?0:1;break;case Gs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bt.DEFAULT_IMAGE=null;Bt.DEFAULT_MAPPING=f0;Bt.DEFAULT_ANISOTROPY=1;var ut=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],u=c[4],f=c[8],h=c[1],d=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(l+1)/2,S=(d+1)/2,T=(p+1)/2,E=(u+h)/4,_=(f+v)/4,b=(g+m)/4;return A>S&&A>T?A<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(A),r=E/n,s=_/n):S>T?S<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),n=E/r,s=b/r):T<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),n=_/s,r=b/s),this.set(n,r,s,t),this}let M=Math.sqrt((m-g)*(m-g)+(f-v)*(f-v)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(f-v)/M,this.z=(h-u)/M,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this.w=He(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this.w=He(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xs=class extends xn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ft,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new Bt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ft,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new ki(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vt=class extends Xs{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},xr=class extends Bt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=bt,this.minFilter=bt,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var qs=class extends Bt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=bt,this.minFilter=bt,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var je=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,s,o,a,c,l,u,f,h,d,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l,u,f,h,d,g,v,m)}set(e,t,n,r,s,o,a,c,l,u,f,h,d,g,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=f,p[14]=h,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Ei.setFromMatrixColumn(e,0).length(),s=1/Ei.setFromMatrixColumn(e,1).length(),o=1/Ei.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let h=o*u,d=o*f,g=a*u,v=a*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=d+g*l,t[5]=h-v*l,t[9]=-a*c,t[2]=v-h*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let h=c*u,d=c*f,g=l*u,v=l*f;t[0]=h+v*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=v+h*a,t[10]=o*c}else if(e.order==="ZXY"){let h=c*u,d=c*f,g=l*u,v=l*f;t[0]=h-v*a,t[4]=-o*f,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=v-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let h=o*u,d=o*f,g=a*u,v=a*f;t[0]=c*u,t[4]=g*l-d,t[8]=h*l+v,t[1]=c*f,t[5]=v*l+h,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let h=o*c,d=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=v-h*f,t[8]=g*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*f+g,t[10]=h-v*f}else if(e.order==="XZY"){let h=o*c,d=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=h*f+v,t[5]=o*u,t[9]=d*f-g,t[2]=g*f-d,t[6]=a*u,t[10]=v*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yc,e,vc)}lookAt(e,t,n){let r=this.elements;return zt.subVectors(e,t),zt.lengthSq()===0&&(zt.z=1),zt.normalize(),Zn.crossVectors(n,zt),Zn.lengthSq()===0&&(Math.abs(n.z)===1?zt.x+=1e-4:zt.z+=1e-4,zt.normalize(),Zn.crossVectors(n,zt)),Zn.normalize(),ls.crossVectors(zt,Zn),r[0]=Zn.x,r[4]=ls.x,r[8]=zt.x,r[1]=Zn.y,r[5]=ls.y,r[9]=zt.y,r[2]=Zn.z,r[6]=ls.z,r[10]=zt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],h=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],M=n[3],A=n[7],S=n[11],T=n[15],E=r[0],_=r[4],b=r[8],D=r[12],I=r[1],L=r[5],k=r[9],V=r[13],C=r[2],R=r[6],U=r[10],O=r[14],K=r[3],H=r[7],Q=r[11],ee=r[15];return s[0]=o*E+a*I+c*C+l*K,s[4]=o*_+a*L+c*R+l*H,s[8]=o*b+a*k+c*U+l*Q,s[12]=o*D+a*V+c*O+l*ee,s[1]=u*E+f*I+h*C+d*K,s[5]=u*_+f*L+h*R+d*H,s[9]=u*b+f*k+h*U+d*Q,s[13]=u*D+f*V+h*O+d*ee,s[2]=g*E+v*I+m*C+p*K,s[6]=g*_+v*L+m*R+p*H,s[10]=g*b+v*k+m*U+p*Q,s[14]=g*D+v*V+m*O+p*ee,s[3]=M*E+A*I+S*C+T*K,s[7]=M*_+A*L+S*R+T*H,s[11]=M*b+A*k+S*U+T*Q,s[15]=M*D+A*V+S*O+T*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],f=e[6],h=e[10],d=e[14],g=e[3],v=e[7],m=e[11],p=e[15],M=c*d-l*h,A=a*d-l*f,S=a*h-c*f,T=o*d-l*u,E=o*h-c*u,_=o*f-a*u;return t*(v*M-m*A+p*S)-n*(g*M-m*T+p*E)+r*(g*A-v*T+p*_)-s*(g*S-v*E+m*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],o=e[5],a=e[9],c=e[2],l=e[6],u=e[10];return t*(o*u-a*l)-n*(s*u-a*c)+r*(s*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=e[9],h=e[10],d=e[11],g=e[12],v=e[13],m=e[14],p=e[15],M=t*a-n*o,A=t*c-r*o,S=t*l-s*o,T=n*c-r*a,E=n*l-s*a,_=r*l-s*c,b=u*v-f*g,D=u*m-h*g,I=u*p-d*g,L=f*m-h*v,k=f*p-d*v,V=h*p-d*m,C=M*V-A*k+S*L+T*I-E*D+_*b;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/C;return e[0]=(a*V-c*k+l*L)*R,e[1]=(r*k-n*V-s*L)*R,e[2]=(v*_-m*E+p*T)*R,e[3]=(h*E-f*_-d*T)*R,e[4]=(c*I-o*V-l*D)*R,e[5]=(t*V-r*I+s*D)*R,e[6]=(m*S-g*_-p*A)*R,e[7]=(u*_-h*S+d*A)*R,e[8]=(o*k-a*I+l*b)*R,e[9]=(n*I-t*k-s*b)*R,e[10]=(g*E-v*S+p*M)*R,e[11]=(f*S-u*E-d*M)*R,e[12]=(a*D-o*L-c*b)*R,e[13]=(t*L-n*D+r*b)*R,e[14]=(v*A-g*T-m*M)*R,e[15]=(u*T-f*A+h*M)*R,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+n,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,f=a+a,h=s*l,d=s*u,g=s*f,v=o*u,m=o*f,p=a*f,M=c*l,A=c*u,S=c*f,T=n.x,E=n.y,_=n.z;return r[0]=(1-(v+p))*T,r[1]=(d+S)*T,r[2]=(g-A)*T,r[3]=0,r[4]=(d-S)*E,r[5]=(1-(h+p))*E,r[6]=(m+M)*E,r[7]=0,r[8]=(g+A)*_,r[9]=(m-M)*_,r[10]=(1-(h+v))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let o=Ei.set(r[0],r[1],r[2]).length(),a=Ei.set(r[4],r[5],r[6]).length(),c=Ei.set(r[8],r[9],r[10]).length();s<0&&(o=-o),an.copy(this);let l=1/o,u=1/a,f=1/c;return an.elements[0]*=l,an.elements[1]*=l,an.elements[2]*=l,an.elements[4]*=u,an.elements[5]*=u,an.elements[6]*=u,an.elements[8]*=f,an.elements[9]*=f,an.elements[10]*=f,t.setFromRotationMatrix(an),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,r,s,o,a=Qt,c=!1){let l=this.elements,u=2*s/(t-e),f=2*s/(n-r),h=(t+e)/(t-e),d=(n+r)/(n-r),g,v;if(c)g=s/(o-s),v=o*s/(o-s);else if(a===Qt)g=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===gr)g=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Qt,c=!1){let l=this.elements,u=2/(t-e),f=2/(n-r),h=-(t+e)/(t-e),d=-(n+r)/(n-r),g,v;if(c)g=1/(o-s),v=o/(o-s);else if(a===Qt)g=-2/(o-s),v=-(o+s)/(o-s);else if(a===gr)g=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ei=new W,an=new je,yc=new W(0,0,0),vc=new W(1,1,1),Zn=new W,ls=new W,zt=new W,A1=new je,T1=new yn,ei=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],f=r[2],h=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-He(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(He(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-He(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(He(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Re("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return A1.makeRotationFromQuaternion(e),this.setFromRotationMatrix(A1,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return T1.setFromEuler(this),this.setFromQuaternion(T1,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ei.DEFAULT_ORDER="XYZ";var yr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Mc=0,R1=new W,wi=new yn,In=new je,cs=new W,sr=new W,Sc=new W,bc=new yn,C1=new W(1,0,0),P1=new W(0,1,0),I1=new W(0,0,1),L1={type:"added"},Ec={type:"removed"},Ai={type:"childadded",child:null},Pa={type:"childremoved",child:null},Ht=class i extends xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mc++}),this.uuid=Vr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new W,t=new ei,n=new yn,r=new W(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new je},normalMatrix:{value:new Ie}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wi.setFromAxisAngle(e,t),this.quaternion.multiply(wi),this}rotateOnWorldAxis(e,t){return wi.setFromAxisAngle(e,t),this.quaternion.premultiply(wi),this}rotateX(e){return this.rotateOnAxis(C1,e)}rotateY(e){return this.rotateOnAxis(P1,e)}rotateZ(e){return this.rotateOnAxis(I1,e)}translateOnAxis(e,t){return R1.copy(e).applyQuaternion(this.quaternion),this.position.add(R1.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(C1,e)}translateY(e){return this.translateOnAxis(P1,e)}translateZ(e){return this.translateOnAxis(I1,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?cs.copy(e):cs.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?In.lookAt(sr,cs,this.up):In.lookAt(cs,sr,this.up),this.quaternion.setFromRotationMatrix(In),r&&(In.extractRotation(r.matrixWorld),wi.setFromRotationMatrix(In),this.quaternion.premultiply(wi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Pe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(L1),Ai.child=e,this.dispatchEvent(Ai),Ai.child=null):Pe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ec),Pa.child=e,this.dispatchEvent(Pa),Pa.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),In.multiply(e.parent.matrixWorld)),e.applyMatrix4(In),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(L1),Ai.child=e,this.dispatchEvent(Ai),Ai.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,e,Sc),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,bc,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];s(e.shapes,f)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ht.DEFAULT_UP=new W(0,1,0);Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Un=class extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},wc={type:"move"},Gi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,g=.005;l.inputState.pinching&&h>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(wc)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Un;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},N2={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},us={h:0,s:0,l:0};function Ia(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ve=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ge.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Ge.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ge.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Ge.workingColorSpace){if(e=dc(e,1),t=He(t,0,1),n=He(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Ia(o,s,e+1/3),this.g=Ia(o,s,e),this.b=Ia(o,s,e-1/3)}return Ge.colorSpaceToWorking(this,r),this}setStyle(e,t=Gt){function n(s){s!==void 0&&parseFloat(s)<1&&Re("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Re("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Re("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){let n=N2[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Re("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=On(e.r),this.g=On(e.g),this.b=On(e.b),this}copyLinearToSRGB(e){return this.r=Oi(e.r),this.g=Oi(e.g),this.b=Oi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return Ge.workingToColorSpace(Pt.copy(this),e),Math.round(He(Pt.r*255,0,255))*65536+Math.round(He(Pt.g*255,0,255))*256+Math.round(He(Pt.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ge.workingColorSpace){Ge.workingToColorSpace(Pt.copy(this),t);let n=Pt.r,r=Pt.g,s=Pt.b,o=Math.max(n,r,s),a=Math.min(n,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(r-s)/f+(r<s?6:0);break;case r:c=(s-n)/f+2;break;case s:c=(n-r)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Ge.workingColorSpace){return Ge.workingToColorSpace(Pt.copy(this),t),e.r=Pt.r,e.g=Pt.g,e.b=Pt.b,e}getStyle(e=Gt){Ge.workingToColorSpace(Pt.copy(this),e);let t=Pt.r,n=Pt.g,r=Pt.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL($n),this.setHSL($n.h+e,$n.s+t,$n.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL($n),e.getHSL(us);let n=wa($n.h,us.h,t),r=wa($n.s,us.s,t),s=wa($n.l,us.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pt=new Ve;Ve.NAMES=N2;var vr=class extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ln=new W,Ln=new W,La=new W,Nn=new W,Ti=new W,Ri=new W,N1=new W,Na=new W,Da=new W,Fa=new W,Ua=new ut,Oa=new ut,Ba=new ut,jn=class i{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ln.subVectors(e,t),r.cross(ln);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){ln.subVectors(r,t),Ln.subVectors(n,t),La.subVectors(e,t);let o=ln.dot(ln),a=ln.dot(Ln),c=ln.dot(La),l=Ln.dot(Ln),u=Ln.dot(La),f=o*l-a*a;if(f===0)return s.set(0,0,0),null;let h=1/f,d=(l*c-a*u)*h,g=(o*u-a*c)*h;return s.set(1-d-g,g,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Nn)===null?!1:Nn.x>=0&&Nn.y>=0&&Nn.x+Nn.y<=1}static getInterpolation(e,t,n,r,s,o,a,c){return this.getBarycoord(e,t,n,r,Nn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Nn.x),c.addScaledVector(o,Nn.y),c.addScaledVector(a,Nn.z),c)}static getInterpolatedAttribute(e,t,n,r,s,o){return Ua.setScalar(0),Oa.setScalar(0),Ba.setScalar(0),Ua.fromBufferAttribute(e,t),Oa.fromBufferAttribute(e,n),Ba.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Ua,s.x),o.addScaledVector(Oa,s.y),o.addScaledVector(Ba,s.z),o}static isFrontFacing(e,t,n,r){return ln.subVectors(n,t),Ln.subVectors(e,t),ln.cross(Ln).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ln.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),ln.cross(Ln).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;Ti.subVectors(r,n),Ri.subVectors(s,n),Na.subVectors(e,n);let c=Ti.dot(Na),l=Ri.dot(Na);if(c<=0&&l<=0)return t.copy(n);Da.subVectors(e,r);let u=Ti.dot(Da),f=Ri.dot(Da);if(u>=0&&f<=u)return t.copy(r);let h=c*f-u*l;if(h<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),t.copy(n).addScaledVector(Ti,o);Fa.subVectors(e,s);let d=Ti.dot(Fa),g=Ri.dot(Fa);if(g>=0&&d<=g)return t.copy(s);let v=d*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Ri,a);let m=u*g-d*f;if(m<=0&&f-u>=0&&d-g>=0)return N1.subVectors(s,r),a=(f-u)/(f-u+(d-g)),t.copy(r).addScaledVector(N1,a);let p=1/(m+v+h);return o=v*p,a=h*p,t.copy(n).addScaledVector(Ti,o).addScaledVector(Ri,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},vn=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,cn):cn.fromBufferAttribute(s,o),cn.applyMatrix4(e.matrixWorld),this.expandByPoint(cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),hs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),hs.copy(n.boundingBox)),hs.applyMatrix4(e.matrixWorld),this.union(hs)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,cn),cn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(or),fs.subVectors(this.max,or),Ci.subVectors(e.a,or),Pi.subVectors(e.b,or),Ii.subVectors(e.c,or),Jn.subVectors(Pi,Ci),Kn.subVectors(Ii,Pi),hi.subVectors(Ci,Ii);let t=[0,-Jn.z,Jn.y,0,-Kn.z,Kn.y,0,-hi.z,hi.y,Jn.z,0,-Jn.x,Kn.z,0,-Kn.x,hi.z,0,-hi.x,-Jn.y,Jn.x,0,-Kn.y,Kn.x,0,-hi.y,hi.x,0];return!za(t,Ci,Pi,Ii,fs)||(t=[1,0,0,0,1,0,0,0,1],!za(t,Ci,Pi,Ii,fs))?!1:(ds.crossVectors(Jn,Kn),t=[ds.x,ds.y,ds.z],za(t,Ci,Pi,Ii,fs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Dn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Dn=[new W,new W,new W,new W,new W,new W,new W,new W],cn=new W,hs=new vn,Ci=new W,Pi=new W,Ii=new W,Jn=new W,Kn=new W,hi=new W,or=new W,fs=new W,ds=new W,fi=new W;function za(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){fi.fromArray(i,s);let a=r.x*Math.abs(fi.x)+r.y*Math.abs(fi.y)+r.z*Math.abs(fi.z),c=e.dot(fi),l=t.dot(fi),u=n.dot(fi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var dt=new W,ps=new Ye,Ac=0,hn=class extends xn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ac++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=T2,this.updateRanges=[],this.gpuType=en,this.version=0,this._normalizationScale=e!==void 0?w0(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ps.fromBufferAttribute(this,t),ps.applyMatrix3(e),this.setXY(t,ps.x,ps.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)dt.fromBufferAttribute(this,t),dt.applyMatrix3(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)dt.fromBufferAttribute(this,t),dt.applyMatrix4(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dt.fromBufferAttribute(this,t),dt.applyNormalMatrix(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dt.fromBufferAttribute(this,t),dt.transformDirection(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):pc(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):mc(e,this.array)}};var Mr=class extends hn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Sr=class extends hn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var gt=class extends hn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Tc=new vn,ar=new W,ka=new W,zn=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Tc.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ar.subVectors(e,this.center);let t=ar.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(ar,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ka.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ar.copy(e.center).add(ka)),this.expandByPoint(ar.copy(e.center).sub(ka))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Rc=0,Kt=new je,Ga=new Ht,Li=new W,kt=new vn,lr=new vn,St=new W,jt=class i extends xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rc++}),this.uuid=Vr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hc(e)?Sr:Mr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ie().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Kt.makeRotationFromQuaternion(e),this.applyMatrix4(Kt),this}rotateX(e){return Kt.makeRotationX(e),this.applyMatrix4(Kt),this}rotateY(e){return Kt.makeRotationY(e),this.applyMatrix4(Kt),this}rotateZ(e){return Kt.makeRotationZ(e),this.applyMatrix4(Kt),this}translate(e,t,n){return Kt.makeTranslation(e,t,n),this.applyMatrix4(Kt),this}scale(e,t,n){return Kt.makeScale(e,t,n),this.applyMatrix4(Kt),this}lookAt(e){return Ga.lookAt(e),Ga.updateMatrix(),this.applyMatrix4(Ga.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Li).negate(),this.translate(Li.x,Li.y,Li.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new gt(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Re("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Pe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];kt.setFromBufferAttribute(s),this.morphTargetsRelative?(St.addVectors(this.boundingBox.min,kt.min),this.boundingBox.expandByPoint(St),St.addVectors(this.boundingBox.max,kt.max),this.boundingBox.expandByPoint(St)):(this.boundingBox.expandByPoint(kt.min),this.boundingBox.expandByPoint(kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Pe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Pe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let n=this.boundingSphere.center;if(kt.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];lr.setFromBufferAttribute(a),this.morphTargetsRelative?(St.addVectors(kt.min,lr.min),kt.expandByPoint(St),St.addVectors(kt.max,lr.max),kt.expandByPoint(St)):(kt.expandByPoint(lr.min),kt.expandByPoint(lr.max))}kt.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)St.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(St));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)St.fromBufferAttribute(a,l),c&&(Li.fromBufferAttribute(e,l),St.add(Li)),r=Math.max(r,n.distanceToSquared(St))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Pe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Pe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new hn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let D=0;D<n.count;D++)a[D]=new W,c[D]=new W;let u=new W,f=new W,h=new W,d=new Ye,g=new Ye,v=new Ye,m=new W,p=new W;function M(D,I,L){l[D]=l[I]=l[L]=1,u.fromBufferAttribute(n,D),f.fromBufferAttribute(n,I),h.fromBufferAttribute(n,L),d.fromBufferAttribute(s,D),g.fromBufferAttribute(s,I),v.fromBufferAttribute(s,L),f.sub(u),h.sub(u),g.sub(d),v.sub(d);let k=1/(g.x*v.y-v.x*g.y);isFinite(k)&&(m.copy(f).multiplyScalar(v.y).addScaledVector(h,-g.y).multiplyScalar(k),p.copy(h).multiplyScalar(g.x).addScaledVector(f,-v.x).multiplyScalar(k),a[D].add(m),a[I].add(m),a[L].add(m),c[D].add(p),c[I].add(p),c[L].add(p))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let D=0,I=A.length;D<I;++D){let L=A[D],k=L.start,V=L.count;for(let C=k,R=k+V;C<R;C+=3)M(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let S=new W,T=new W,E=new W,_=new W;function b(D){E.fromBufferAttribute(r,D),_.copy(E);let I=a[D];S.copy(I),S.sub(E.multiplyScalar(E.dot(I))).normalize(),T.crossVectors(_,I);let k=T.dot(c[D])<0?-1:1;o.setXYZW(D,S.x,S.y,S.z,k)}for(let D=0,I=n.count;D<I;++D)l[D]&&b(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new hn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let r=new W,s=new W,o=new W,a=new W,c=new W,l=new W,u=new W,f=new W;if(e)for(let h=0,d=e.count;h<d;h+=3){let g=e.getX(h+0),v=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,d=t.count;h<d;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)St.fromBufferAttribute(e,t),St.normalize(),e.setXYZ(t,St.x,St.y,St.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,f=a.normalized,h=new l.constructor(c.length*u),d=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*u;for(let p=0;p<u;p++)h[g++]=l[d++]}return new hn(h,u,f)}if(this.index===null)return Re("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,f=l.length;u<f;u++){let h=l[u],d=e(h,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){let d=l[f];u.push(d.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],f=s[l];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Va=new W,Cc=new W,Pc=new Ie,un=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Va.subVectors(n,t).cross(Cc.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Va),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Pc.getNormalMatrix(e),r=this.coplanarPoint(Va).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ic=0,ti=class extends xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ic++}),this.uuid=Vr(),this.name="",this.type="Material",this.blending=qi,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=n0,this.blendDst=i0,this.blendEquation=xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=Bi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=M2,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ls,this.stencilZFail=Ls,this.stencilZPass=Ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Re(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Re(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new un().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ye().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ye().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Fn=new W,Ha=new W,ms=new W,gs=new W,br=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fn.copy(this.origin).addScaledVector(this.direction,t),Fn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ha.copy(e).add(t).multiplyScalar(.5),ms.copy(t).sub(e).normalize(),gs.copy(this.origin).sub(Ha);let s=e.distanceTo(t)*.5,o=-this.direction.dot(ms),a=gs.dot(this.direction),c=-gs.dot(ms),l=gs.lengthSq(),u=Math.abs(1-o*o),f,h,d,g;if(u>0)if(f=o*c-a,h=o*a-c,g=s*u,f>=0)if(h>=-g)if(h<=g){let v=1/u;f*=v,h*=v,d=f*(f+o*h+2*a)+h*(o*f+h+2*c)+l}else h=s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;else h=-s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;else h<=-g?(f=Math.max(0,-(-o*s+a)),h=f>0?-s:Math.min(Math.max(-s,-c),s),d=-f*f+h*(h+2*c)+l):h<=g?(f=0,h=Math.min(Math.max(-s,-c),s),d=h*(h+2*c)+l):(f=Math.max(0,-(o*s+a)),h=f>0?s:Math.min(Math.max(-s,-c),s),d=-f*f+h*(h+2*c)+l);else h=o>0?-s:s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Ha).addScaledVector(ms,h),d}intersectSphere(e,t){if(e.radius<0)return null;Fn.subVectors(e.center,this.origin);let n=Fn.dot(this.direction),r=Fn.dot(Fn)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-h.z)*f,c=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,c=(e.min.z-h.z)*f),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Fn)!==null}intersectTriangle(e,t,n,r,s){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,f=e.x-o.x,h=e.y-o.y,d=e.z-o.z,g=t.x-o.x,v=t.y-o.y,m=t.z-o.z,p=n.x-o.x,M=n.y-o.y,A=n.z-o.z,S=Math.abs(c),T=Math.abs(l),E=Math.abs(u),_,b,D,I,L,k,V,C,R,U,O,K;if(S>=T&&S>=E?(D=c,k=f,R=g,K=p,c>=0?(_=l,b=u,I=h,L=d,V=v,C=m,U=M,O=A):(_=u,b=l,I=d,L=h,V=m,C=v,U=A,O=M)):T>=E?(D=l,k=h,R=v,K=M,l>=0?(_=u,b=c,I=d,L=f,V=m,C=g,U=A,O=p):(_=c,b=u,I=f,L=d,V=g,C=m,U=p,O=A)):(D=u,k=d,R=m,K=A,u>=0?(_=c,b=l,I=f,L=h,V=g,C=v,U=p,O=M):(_=l,b=c,I=h,L=f,V=v,C=g,U=M,O=p)),D===0)return null;let H=_/D,Q=b/D,ee=1/D,_e=I-H*k,Ee=L-Q*k,Y=V-H*R,ce=C-Q*R,ye=U-H*K,Ae=O-Q*K,me=ye*ce-Ae*Y,De=_e*Ae-Ee*ye,ht=Y*Ee-ce*_e;if(r){if(me<0||De<0||ht<0)return null}else if((me<0||De<0||ht<0)&&(me>0||De>0||ht>0))return null;let Ce=me+De+ht;if(Ce===0)return null;let Ke=ee*(me*k+De*R+ht*K);return(Ce>0?Ke<0:Ke>0)?null:this.at(Ke/Ce,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ni=class extends ti{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=r0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},D1=new je,di=new br,_s=new zn,F1=new W,xs=new W,ys=new W,vs=new W,Wa=new W,Ms=new W,U1=new W,Ss=new W,Ut=class extends Ht{constructor(e=new jt,t=new ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Ms.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=a[c],f=s[c];u!==0&&(Wa.fromBufferAttribute(f,e),o?Ms.addScaledVector(Wa,u):Ms.addScaledVector(Wa.sub(t),u))}t.add(Ms)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_s.copy(n.boundingSphere),_s.applyMatrix4(s),di.copy(e.ray).recast(e.near),!(_s.containsPoint(di.origin)===!1&&(di.intersectSphere(_s,F1)===null||di.origin.distanceToSquared(F1)>(e.far-e.near)**2))&&(D1.copy(s).invert(),di.copy(e.ray).applyMatrix4(D1),!(n.boundingBox!==null&&di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,di)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=h.length;g<v;g++){let m=h[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),A=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let S=M,T=A;S<T;S+=3){let E=a.getX(S),_=a.getX(S+1),b=a.getX(S+2);r=bs(this,p,e,n,l,u,f,E,_,b),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let M=a.getX(m),A=a.getX(m+1),S=a.getX(m+2);r=bs(this,o,e,n,l,u,f,M,A,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=h.length;g<v;g++){let m=h[g],p=o[m.materialIndex],M=Math.max(m.start,d.start),A=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let S=M,T=A;S<T;S+=3){let E=S,_=S+1,b=S+2;r=bs(this,p,e,n,l,u,f,E,_,b),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let M=m,A=m+1,S=m+2;r=bs(this,o,e,n,l,u,f,M,A,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Lc(i,e,t,n,r,s,o,a){let c;if(e.side===At?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,e.side===oi,a),c===null)return null;Ss.copy(a),Ss.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ss);return l<t.near||l>t.far?null:{distance:l,point:Ss.clone(),object:i}}function bs(i,e,t,n,r,s,o,a,c,l){i.getVertexPosition(a,xs),i.getVertexPosition(c,ys),i.getVertexPosition(l,vs);let u=Lc(i,e,t,n,xs,ys,vs,U1);if(u){let f=new W;jn.getBarycoord(U1,xs,ys,vs,f),r&&(u.uv=jn.getInterpolatedAttribute(r,a,c,l,f,new Ye)),s&&(u.uv1=jn.getInterpolatedAttribute(s,a,c,l,f,new Ye)),o&&(u.normal=jn.getInterpolatedAttribute(o,a,c,l,f,new W),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new W,materialIndex:0};jn.getNormal(xs,ys,vs,h.normal),u.face=h,u.barycoord=f}return u}var Er=class extends Bt{constructor(e=null,t=1,n=1,r,s,o,a,c,l=bt,u=bt,f,h){super(null,o,a,c,l,u,r,s,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wr=class extends hn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ni=new je,O1=new je,Es=[],B1=new vn,Nc=new je,cr=new Ut,ur=new zn,Ar=class extends Ut{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new wr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Nc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new vn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ni),B1.copy(e.boundingBox).applyMatrix4(Ni),this.boundingBox.union(B1)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new zn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ni),ur.copy(e.boundingSphere).applyMatrix4(Ni),this.boundingSphere.union(ur)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(cr.geometry=this.geometry,cr.material=this.material,cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ur.copy(this.boundingSphere),ur.applyMatrix4(n),e.ray.intersectsSphere(ur)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ni),O1.multiplyMatrices(n,Ni),cr.matrixWorld=O1,cr.raycast(e,Es);for(let o=0,a=Es.length;o<a;o++){let c=Es[o];c.instanceId=s,c.object=this,t.push(c)}Es.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new wr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Er(new Float32Array(r*this.count),r,this.count,yo,en));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;return s[c]=a,s.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},pi=new zn,Dc=new Ye(.5,.5),ws=new W,mi=class{constructor(e=new un,t=new un,n=new un,r=new un,s=new un,o=new un){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Qt,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],f=s[5],h=s[6],d=s[7],g=s[8],v=s[9],m=s[10],p=s[11],M=s[12],A=s[13],S=s[14],T=s[15];if(r[0].setComponents(l-o,d-u,p-g,T-M).normalize(),r[1].setComponents(l+o,d+u,p+g,T+M).normalize(),r[2].setComponents(l+a,d+f,p+v,T+A).normalize(),r[3].setComponents(l-a,d-f,p-v,T-A).normalize(),n)r[4].setComponents(c,h,m,S).normalize(),r[5].setComponents(l-c,d-h,p-m,T-S).normalize();else if(r[4].setComponents(l-c,d-h,p-m,T-S).normalize(),t===Qt)r[5].setComponents(l+c,d+h,p+m,T+S).normalize();else if(t===gr)r[5].setComponents(c,h,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pi)}intersectsSprite(e){pi.center.set(0,0,0);let t=Dc.distanceTo(e.center);return pi.radius=.7071067811865476+t,pi.applyMatrix4(e.matrixWorld),this.intersectsSphere(pi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ws.x=r.normal.x>0?e.max.x:e.min.x,ws.y=r.normal.y>0?e.max.y:e.min.y,ws.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ws)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},z1=new je,Ys=class i{constructor(){this.coordinateSystem=Qt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];z1.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new mi),n[r].setFromProjectionMatrix(z1,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new mi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Vi=class extends ti{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Zs=new W,$s=new W,k1=new je,hr=new br,As=new zn,Xa=new W,G1=new W,Js=class extends Ht{constructor(e=new jt,t=new Vi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Zs.fromBufferAttribute(t,r-1),$s.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Zs.distanceTo($s);e.setAttribute("lineDistance",new gt(n,1))}else Re("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),As.copy(n.boundingSphere),As.applyMatrix4(r),As.radius+=s,e.ray.intersectsSphere(As)===!1)return;k1.copy(r).invert(),hr.copy(e.ray).applyMatrix4(k1);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=d,m=g-1;v<m;v+=l){let p=u.getX(v),M=u.getX(v+1),A=Ts(this,e,hr,c,p,M,v);A&&t.push(A)}if(this.isLineLoop){let v=u.getX(g-1),m=u.getX(d),p=Ts(this,e,hr,c,v,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=d,m=g-1;v<m;v+=l){let p=Ts(this,e,hr,c,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){let v=Ts(this,e,hr,c,g-1,d,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Ts(i,e,t,n,r,s,o){let a=i.geometry.attributes.position;if(Zs.fromBufferAttribute(a,r),$s.fromBufferAttribute(a,s),t.distanceSqToSegment(Zs,$s,Xa,G1)>n)return;Xa.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Xa);if(!(l<e.near||l>e.far))return{distance:l,point:G1.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var V1=new W,H1=new W,Tr=class extends Js{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)V1.fromBufferAttribute(t,r),H1.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+V1.distanceTo(H1);e.setAttribute("lineDistance",new gt(n,1))}else Re("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Rr=class extends Bt{constructor(e=[],t=yi,n,r,s,o,a,c,l,u){super(e,t,n,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var kn=class extends Bt{constructor(e,t,n=fn,r,s,o,a=bt,c=bt,l,u=Bn,f=1){if(u!==Bn&&u!==Vn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,r,s,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ki(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Cr=class extends kn{constructor(e,t=fn,n=yi,r,s,o=bt,a=bt,c,l=Bn){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,r,s,o,a,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Pr=class extends Bt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Hi=class i extends jt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],f=[],h=0,d=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(f,2));function g(v,m,p,M,A,S,T,E,_,b,D){let I=S/_,L=T/b,k=S/2,V=T/2,C=E/2,R=_+1,U=b+1,O=0,K=0,H=new W;for(let Q=0;Q<U;Q++){let ee=Q*L-V;for(let _e=0;_e<R;_e++){let Ee=_e*I-k;H[v]=Ee*M,H[m]=ee*A,H[p]=C,l.push(H.x,H.y,H.z),H[v]=0,H[m]=0,H[p]=E>0?1:-1,u.push(H.x,H.y,H.z),f.push(_e/_),f.push(1-Q/b),O+=1}}for(let Q=0;Q<b;Q++)for(let ee=0;ee<_;ee++){let _e=h+ee+R*Q,Ee=h+ee+R*(Q+1),Y=h+(ee+1)+R*(Q+1),ce=h+(ee+1)+R*Q;c.push(_e,Ee,ce),c.push(Ee,Y,ce),K+=6}a.addGroup(d,K,D),d+=K,h+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ir=class i extends jt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(r),l=a+1,u=c+1,f=e/a,h=t/c,d=[],g=[],v=[],m=[];for(let p=0;p<u;p++){let M=p*h-o;for(let A=0;A<l;A++){let S=A*f-s;g.push(S,-M,0),v.push(0,0,1),m.push(A/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){let A=M+l*p,S=M+l*(p+1),T=M+1+l*(p+1),E=M+1+l*p;d.push(A,S,E),d.push(S,T,E)}this.setIndex(d),this.setAttribute("position",new gt(g,3)),this.setAttribute("normal",new gt(v,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var gi=class i extends jt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],f=new W,h=new W,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let M=[],A=p/n,S=o+A*a,T=e*Math.cos(S),E=Math.sqrt(e*e-T*T),_=0;p===0&&o===0?_=.5/t:p===n&&c===Math.PI&&(_=-.5/t);for(let b=0;b<=t;b++){let D=b/t,I=r+D*s;f.x=-E*Math.cos(I),f.y=T,f.z=E*Math.sin(I),g.push(f.x,f.y,f.z),h.copy(f).normalize(),v.push(h.x,h.y,h.z),m.push(D+_,1-A),M.push(l++)}u.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){let A=u[p][M+1],S=u[p][M],T=u[p+1][M],E=u[p+1][M+1];(p!==0||o>0)&&d.push(A,S,E),(p!==n-1||c<Math.PI)&&d.push(S,T,E)}this.setIndex(d),this.setAttribute("position",new gt(g,3)),this.setAttribute("normal",new gt(v,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Mi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(W1(r))r.isRenderTargetTexture?(Re("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(W1(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function It(i){let e={};for(let t=0;t<i.length;t++){let n=Mi(i[t]);for(let r in n)e[r]=n[r]}return e}function W1(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Fc(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function A0(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ge.workingColorSpace}var D2={clone:Mi,merge:It},Uc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Oc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mn=class extends ti{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Uc,this.fragmentShader=Oc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Mi(e.uniforms),this.uniformsGroups=Fc(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new Ve().setHex(r.value);break;case"v2":this.uniforms[n].value=new Ye().fromArray(r.value);break;case"v3":this.uniforms[n].value=new W().fromArray(r.value);break;case"v4":this.uniforms[n].value=new ut().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Ie().fromArray(r.value);break;case"m4":this.uniforms[n].value=new je().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ks=class extends Mn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Qs=class extends ti{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=y2,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},js=class extends ti{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Di(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Rs(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ii=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},eo=class extends ii{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ya,endingEnd:Ya}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Za:s=e,a=2*t-n;break;case $a:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Za:o=e,c=2*n-t;break;case $a:o=1,c=n+r[1]-r[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,g=(n-t)/(r-t),v=g*g,m=v*g,p=-h*m+2*h*v-h*g,M=(1+h)*m+(-1.5-2*h)*v+(-.5+h)*g+1,A=(-1-d)*m+(1.5+d)*v+.5*g,S=d*m-d*v;for(let T=0;T!==a;++T)s[T]=p*o[u+T]+M*o[l+T]+A*o[c+T]+S*o[f+T];return s}},to=class extends ii{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(r-t),f=1-u;for(let h=0;h!==a;++h)s[h]=o[l+h]*f+o[c+h]*u;return s}},no=class extends ii{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},io=class extends ii{interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let g=(n-t)/(r-t),v=1-g;for(let m=0;m!==a;++m)s[m]=o[l+m]*v+o[c+m]*g;return s}let h=a*2,d=e-1;for(let g=0;g!==a;++g){let v=o[l+g],m=o[c+g],p=d*h+g*2,M=f[p],A=f[p+1],S=e*h+g*2,T=u[S],E=u[S+1],_=zc(n,t,M,T,r);s[g]=F2(_,v,A,E,m)}return s}};function F2(i,e,t,n,r){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function Bc(i,e,t,n,r){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function zc(i,e,t,n,r){let s=(i-e)/(r-e);for(let o=0;o<8;o++){let a=F2(s,e,t,n,r)-i;if(Math.abs(a)<1e-10)break;let c=Bc(s,e,t,n,r);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-a/c))}return s}var Wt=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Di(t,this.TimeBufferType),this.values=Di(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Di(e.times,Array),values:Di(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),Rs(e.settings)&&(n.settings={inTangents:Di(e.settings.inTangents,Array),outTangents:Di(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new no(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new to(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new eo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new io(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case dr:t=this.InterpolantFactoryMethodDiscrete;break;case Vs:t=this.InterpolantFactoryMethodLinear;break;case Is:t=this.InterpolantFactoryMethodSmooth;break;case qa:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Re("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dr;case this.InterpolantFactoryMethodLinear:return Vs;case this.InterpolantFactoryMethodSmooth:return Is;case this.InterpolantFactoryMethodBezier:return qa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Rs(this.settings)&&(X1(this.settings.inTangents,e),X1(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Rs(this.settings)&&(q1(this.settings.inTangents,e),q1(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Pe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(Pe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Pe("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Pe("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&fc(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){Pe("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Is,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let f=a*n,h=f-n,d=f+n;for(let g=0;g!==n;++g){let v=t[f+g];if(v!==t[h+g]||v!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*n,h=o*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,Rs(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function X1(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function q1(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Wt.prototype.ValueTypeName="";Wt.prototype.TimeBufferType=Float32Array;Wt.prototype.ValueBufferType=Float32Array;Wt.prototype.DefaultInterpolation=Vs;var ri=class extends Wt{constructor(e,t,n){super(e,t,n)}};ri.prototype.ValueTypeName="bool";ri.prototype.ValueBufferType=Array;ri.prototype.DefaultInterpolation=dr;ri.prototype.InterpolantFactoryMethodLinear=void 0;ri.prototype.InterpolantFactoryMethodSmooth=void 0;var ro=class extends Wt{constructor(e,t,n,r){super(e,t,n,r)}};ro.prototype.ValueTypeName="color";var so=class extends Wt{constructor(e,t,n,r){super(e,t,n,r)}};so.prototype.ValueTypeName="number";var oo=class extends ii{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)yn.slerpFlat(s,0,o,l-a,o,l,c);return s}},Lr=class extends Wt{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new oo(this.times,this.values,this.getValueSize(),e)}};Lr.prototype.ValueTypeName="quaternion";Lr.prototype.InterpolantFactoryMethodSmooth=void 0;var si=class extends Wt{constructor(e,t,n){super(e,t,n)}};si.prototype.ValueTypeName="string";si.prototype.ValueBufferType=Array;si.prototype.DefaultInterpolation=dr;si.prototype.InterpolantFactoryMethodLinear=void 0;si.prototype.InterpolantFactoryMethodSmooth=void 0;var ao=class extends Wt{constructor(e,t,n,r){super(e,t,n,r)}};ao.prototype.ValueTypeName="vector";var lo=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){let d=l[f],g=l[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},U2=new lo,co=class{constructor(e){this.manager=e!==void 0?e:U2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};co.DEFAULT_MATERIAL_NAME="__DEFAULT";var Cs=new W,Ps=new yn,gn=new W,Nr=class extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=Qt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Cs,Ps,gn),gn.x===1&&gn.y===1&&gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cs,Ps,gn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Cs,Ps,gn),gn.x===1&&gn.y===1&&gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cs,Ps,gn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Qn=new W,Y1=new Ye,Z1=new Ye,Dt=class extends Nr{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Hs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ea*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hs*2*Math.atan(Math.tan(Ea*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qn.x,Qn.y).multiplyScalar(-e/Qn.z),Qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qn.x,Qn.y).multiplyScalar(-e/Qn.z)}getViewSize(e,t){return this.getViewBounds(e,Y1,Z1),t.subVectors(Z1,Y1)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ea*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var uo=class extends Nr{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Fi=-90,Ui=1,Wi=class extends Ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Dt(Fi,Ui,e,t);r.layers=this.layers,this.add(r);let s=new Dt(Fi,Ui,e,t);s.layers=this.layers,this.add(s);let o=new Dt(Fi,Ui,e,t);o.layers=this.layers,this.add(o);let a=new Dt(Fi,Ui,e,t);a.layers=this.layers,this.add(a);let c=new Dt(Fi,Ui,e,t);c.layers=this.layers,this.add(c);let l=new Dt(Fi,Ui,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===Qt)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===gr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ho=class extends Dt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var T0="\\[\\]\\.:\\/",kc=new RegExp("["+T0+"]","g"),R0="[^"+T0+"]",Gc="[^"+T0.replace("\\.","")+"]",Vc=/((?:WC+[\/:])*)/.source.replace("WC",R0),Hc=/(WCOD+)?/.source.replace("WCOD",Gc),Wc=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",R0),Xc=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",R0),qc=new RegExp("^"+Vc+Hc+Wc+Xc+"$"),Yc=["material","materials","bones","map"],Ja=class{constructor(e,t,n){let r=n||rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},rt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(kc,"")}static parseTrackName(e){let t=qc.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Yc.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Re("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Pe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Pe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Pe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Pe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Pe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;Pe("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rt.Composite=Ja;rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rt.prototype.GetterByBindingType=[rt.prototype._getValue_direct,rt.prototype._getValue_array,rt.prototype._getValue_arrayElement,rt.prototype._getValue_toArray];rt.prototype.SetterByBindingTypeAndVersioning=[[rt.prototype._setValue_direct,rt.prototype._setValue_direct_setNeedsUpdate,rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_array,rt.prototype._setValue_array_setNeedsUpdate,rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_arrayElement,rt.prototype._setValue_arrayElement_setNeedsUpdate,rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_fromArray,rt.prototype._setValue_fromArray_setNeedsUpdate,rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Dh=new Float32Array(1);var Ka=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};function C0(i,e,t,n){let r=Zc(n);switch(t){case _0:return i*e;case yo:return i*e/r.components*r.byteLength;case vo:return i*e/r.components*r.byteLength;case ai:return i*e*2/r.components*r.byteLength;case Mo:return i*e*2/r.components*r.byteLength;case x0:return i*e*3/r.components*r.byteLength;case pn:return i*e*4/r.components*r.byteLength;case So:return i*e*4/r.components*r.byteLength;case Ur:case Or:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Br:case zr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Eo:case Ao:return Math.max(i,16)*Math.max(e,8)/4;case bo:case wo:return Math.max(i,8)*Math.max(e,8)/2;case To:case Ro:case Po:case Io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Co:case kr:case Lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case No:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Do:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Fo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Uo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Oo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Bo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case zo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ko:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Go:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Vo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Wo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Xo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case qo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Yo:case Zo:case $o:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Jo:case Ko:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Gr:case Qo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Zc(i){switch(i){case Xt:case d0:return{byteLength:1,components:1};case Zi:case p0:case dn:return{byteLength:2,components:1};case _o:case xo:return{byteLength:2,components:4};case fn:case go:case en:return{byteLength:4,components:1};case m0:case g0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Re("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function rl(){let i=null,e=!1,t=null,n=null;function r(s,o){n=i.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Jc(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,f=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let u=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,u);else{f.sort((d,g)=>d.start-g.start);let h=0;for(let d=1;d<f.length;d++){let g=f[h],v=f[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++h,f[h]=v)}f.length=h+1;for(let d=0,g=f.length;d<g;d++){let v=f[d];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var Kc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qc=`#ifdef USE_ALPHAHASH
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
#endif`,jc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,e7=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,t7=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,n7=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,i7=`#ifdef USE_AOMAP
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
#endif`,r7=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,s7=`#ifdef USE_BATCHING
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
#endif`,o7=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,a7=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,l7=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,c7=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,u7=`#ifdef USE_IRIDESCENCE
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
#endif`,h7=`#ifdef USE_BUMPMAP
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
#endif`,f7=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,d7=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,p7=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,m7=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,g7=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_7=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,x7=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,y7=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,v7=`#define PI 3.141592653589793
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
} // validated`,M7=`vec3 transformedNormal = objectNormal;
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
#endif`,S7=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,b7=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,E7=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,w7=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,A7="gl_FragColor = linearToOutputTexel( gl_FragColor );",T7=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,R7=`#ifdef USE_ENVMAP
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
#endif`,C7=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,P7=`#ifdef USE_ENVMAP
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
#endif`,I7=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,L7=`#ifdef USE_ENVMAP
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
#endif`,N7=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,D7=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,F7=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,U7=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,O7=`#ifdef USE_GRADIENTMAP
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
}`,B7=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,z7=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,k7=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,G7=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,V7=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,H7=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,W7=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,X7=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,q7=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Y7=`PhysicalMaterial material;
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
#endif`,Z7=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,$7=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,J7=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,K7=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Q7=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,j7=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,e8=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t8=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n8=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,i8=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,r8=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,s8=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,o8=`#if defined( USE_POINTS_UV )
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
#endif`,a8=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,l8=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,c8=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,u8=`#if defined( USE_MORPHCOLORS )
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
#endif`,h8=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f8=`#ifdef USE_MORPHTARGETS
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
#endif`,d8=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p8=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,m8=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,g8=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_8=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x8=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,y8=`#ifdef USE_NORMALMAP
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
#endif`,v8=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,M8=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,S8=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,b8=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,E8=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,w8=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,A8=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,T8=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,R8=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,C8=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,P8=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,I8=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,L8=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N8=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D8=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,F8=`float getShadowMask() {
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
}`,U8=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,O8=`#ifdef USE_SKINNING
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
#endif`,B8=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,z8=`#ifdef USE_SKINNING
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
#endif`,k8=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,G8=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,V8=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,H8=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,W8=`#ifdef USE_TRANSMISSION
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
#endif`,X8=`#ifdef USE_TRANSMISSION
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
#endif`,q8=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y8=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z8=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$8=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,J8=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,K8=`uniform sampler2D t2D;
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
}`,Q8=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j8=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n3=`#include <common>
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
}`,i3=`#if DEPTH_PACKING == 3200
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
}`,r3=`#define DISTANCE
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
}`,s3=`#define DISTANCE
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
}`,o3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,a3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l3=`uniform float scale;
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
}`,c3=`uniform vec3 diffuse;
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
}`,u3=`#include <common>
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
}`,h3=`uniform vec3 diffuse;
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
}`,f3=`#define LAMBERT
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
}`,d3=`#define LAMBERT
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
}`,p3=`#define MATCAP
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
}`,m3=`#define MATCAP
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
}`,g3=`#define NORMAL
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
}`,_3=`#define NORMAL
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
}`,x3=`#define PHONG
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
}`,y3=`#define PHONG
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
}`,v3=`#define STANDARD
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
}`,M3=`#define STANDARD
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
}`,S3=`#define TOON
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
}`,b3=`#define TOON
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
}`,E3=`uniform float size;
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
}`,w3=`uniform vec3 diffuse;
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
}`,A3=`#include <common>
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
}`,T3=`uniform vec3 color;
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
}`,R3=`uniform float rotation;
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
}`,C3=`uniform vec3 diffuse;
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
}`,Oe={alphahash_fragment:Kc,alphahash_pars_fragment:Qc,alphamap_fragment:jc,alphamap_pars_fragment:e7,alphatest_fragment:t7,alphatest_pars_fragment:n7,aomap_fragment:i7,aomap_pars_fragment:r7,batching_pars_vertex:s7,batching_vertex:o7,begin_vertex:a7,beginnormal_vertex:l7,bsdfs:c7,iridescence_fragment:u7,bumpmap_pars_fragment:h7,clipping_planes_fragment:f7,clipping_planes_pars_fragment:d7,clipping_planes_pars_vertex:p7,clipping_planes_vertex:m7,color_fragment:g7,color_pars_fragment:_7,color_pars_vertex:x7,color_vertex:y7,common:v7,defaultnormal_vertex:M7,displacementmap_pars_vertex:S7,displacementmap_vertex:b7,emissivemap_fragment:E7,emissivemap_pars_fragment:w7,colorspace_fragment:A7,colorspace_pars_fragment:T7,envmap_fragment:R7,envmap_common_pars_fragment:C7,envmap_pars_fragment:P7,envmap_pars_vertex:I7,envmap_physical_pars_fragment:V7,envmap_vertex:L7,fog_vertex:N7,fog_pars_vertex:D7,fog_fragment:F7,fog_pars_fragment:U7,gradientmap_pars_fragment:O7,lightmap_pars_fragment:B7,lights_lambert_fragment:z7,lights_lambert_pars_fragment:k7,lights_pars_begin:G7,lights_toon_fragment:H7,lights_toon_pars_fragment:W7,lights_phong_fragment:X7,lights_phong_pars_fragment:q7,lights_physical_fragment:Y7,lights_physical_pars_fragment:Z7,lights_fragment_begin:$7,lights_fragment_maps:J7,lights_fragment_end:K7,lightprobes_pars_fragment:Q7,logdepthbuf_fragment:j7,logdepthbuf_pars_fragment:e8,logdepthbuf_pars_vertex:t8,logdepthbuf_vertex:n8,map_fragment:i8,map_pars_fragment:r8,map_particle_fragment:s8,map_particle_pars_fragment:o8,metalnessmap_fragment:a8,metalnessmap_pars_fragment:l8,morphinstance_vertex:c8,morphcolor_vertex:u8,morphnormal_vertex:h8,morphtarget_pars_vertex:f8,morphtarget_vertex:d8,normal_fragment_begin:p8,normal_fragment_maps:m8,normal_pars_fragment:g8,normal_pars_vertex:_8,normal_vertex:x8,normalmap_pars_fragment:y8,clearcoat_normal_fragment_begin:v8,clearcoat_normal_fragment_maps:M8,clearcoat_pars_fragment:S8,iridescence_pars_fragment:b8,opaque_fragment:E8,packing:w8,premultiplied_alpha_fragment:A8,project_vertex:T8,dithering_fragment:R8,dithering_pars_fragment:C8,roughnessmap_fragment:P8,roughnessmap_pars_fragment:I8,shadowmap_pars_fragment:L8,shadowmap_pars_vertex:N8,shadowmap_vertex:D8,shadowmask_pars_fragment:F8,skinbase_vertex:U8,skinning_pars_vertex:O8,skinning_vertex:B8,skinnormal_vertex:z8,specularmap_fragment:k8,specularmap_pars_fragment:G8,tonemapping_fragment:V8,tonemapping_pars_fragment:H8,transmission_fragment:W8,transmission_pars_fragment:X8,uv_pars_fragment:q8,uv_pars_vertex:Y8,uv_vertex:Z8,worldpos_vertex:$8,background_vert:J8,background_frag:K8,backgroundCube_vert:Q8,backgroundCube_frag:j8,cube_vert:e3,cube_frag:t3,depth_vert:n3,depth_frag:i3,distance_vert:r3,distance_frag:s3,equirect_vert:o3,equirect_frag:a3,linedashed_vert:l3,linedashed_frag:c3,meshbasic_vert:u3,meshbasic_frag:h3,meshlambert_vert:f3,meshlambert_frag:d3,meshmatcap_vert:p3,meshmatcap_frag:m3,meshnormal_vert:g3,meshnormal_frag:_3,meshphong_vert:x3,meshphong_frag:y3,meshphysical_vert:v3,meshphysical_frag:M3,meshtoon_vert:S3,meshtoon_frag:b3,points_vert:E3,points_frag:w3,shadow_vert:A3,shadow_frag:T3,sprite_vert:R3,sprite_frag:C3},pe={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ie}},envmap:{envMap:{value:null},envMapRotation:{value:new Ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ie},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0},uvTransform:{value:new Ie}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}}},wn={basic:{uniforms:It([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:It([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Ve(0)},envMapIntensity:{value:1}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:It([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:It([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:It([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new Ve(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:It([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:It([pe.points,pe.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:It([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:It([pe.common,pe.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:It([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:It([pe.sprite,pe.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ie}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distance:{uniforms:It([pe.common,pe.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distance_vert,fragmentShader:Oe.distance_frag},shadow:{uniforms:It([pe.lights,pe.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};wn.physical={uniforms:It([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ie},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ie},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ie},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ie},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ie},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ie}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};var jo={r:0,b:0,g:0},P3=new je,sl=new Ie;sl.set(-1,0,0,0,1,0,0,0,1);function I3(i,e,t,n,r,s){let o=new Ve(0),a=r===!0?0:1,c,l,u=null,f=0,h=null;function d(M){let A=M.isScene===!0?M.background:null;if(A&&A.isTexture){let S=M.backgroundBlurriness>0;A=e.get(A,S)}return A}function g(M){let A=!1,S=d(M);S===null?m(o,a):S&&S.isColor&&(m(S,1),A=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(M,A){let S=d(A);S&&S.isCubeTexture?(l===void 0&&(l=new Ut(new Hi(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:Mi(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:At,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=S,l.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(P3.makeRotationFromEuler(A.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(sl),l.material.toneMapped=Ge.getTransfer(S.colorSpace)!==Je,(u!==S||f!==S.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=S,f=S.version,h=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Ut(new Ir(2,2),new Mn({name:"BackgroundMaterial",uniforms:Mi(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=Ge.getTransfer(S.colorSpace)!==Je,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=S,f=S.version,h=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function m(M,A){M.getRGB(jo,A0(i)),t.buffers.color.setClear(jo.r,jo.g,jo.b,A,s)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,A=1){o.set(M),a=A,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,m(o,a)},render:g,addToRenderList:v,dispose:p}}function L3(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null),s=r,o=!1;function a(L,k,V,C,R){let U=!1,O=f(L,C,V,k);s!==O&&(s=O,l(s.object)),U=d(L,C,V,R),U&&g(L,C,V,R),R!==null&&e.update(R,i.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,S(L,k,V,C),R!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(R).buffer))}function c(){return i.createVertexArray()}function l(L){return i.bindVertexArray(L)}function u(L){return i.deleteVertexArray(L)}function f(L,k,V,C){let R=C.wireframe===!0,U=n[k.id];U===void 0&&(U={},n[k.id]=U);let O=L.isInstancedMesh===!0?L.id:0,K=U[O];K===void 0&&(K={},U[O]=K);let H=K[V.id];H===void 0&&(H={},K[V.id]=H);let Q=H[R];return Q===void 0&&(Q=h(c()),H[R]=Q),Q}function h(L){let k=[],V=[],C=[];for(let R=0;R<t;R++)k[R]=0,V[R]=0,C[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:V,attributeDivisors:C,object:L,attributes:{},index:null}}function d(L,k,V,C){let R=s.attributes,U=k.attributes,O=0,K=V.getAttributes();for(let H in K)if(K[H].location>=0){let ee=R[H],_e=U[H];if(_e===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(_e=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(_e=L.instanceColor)),ee===void 0||ee.attribute!==_e||_e&&ee.data!==_e.data)return!0;O++}return s.attributesNum!==O||s.index!==C}function g(L,k,V,C){let R={},U=k.attributes,O=0,K=V.getAttributes();for(let H in K)if(K[H].location>=0){let ee=U[H];ee===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(ee=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(ee=L.instanceColor));let _e={};_e.attribute=ee,ee&&ee.data&&(_e.data=ee.data),R[H]=_e,O++}s.attributes=R,s.attributesNum=O,s.index=C}function v(){let L=s.newAttributes;for(let k=0,V=L.length;k<V;k++)L[k]=0}function m(L){p(L,0)}function p(L,k){let V=s.newAttributes,C=s.enabledAttributes,R=s.attributeDivisors;V[L]=1,C[L]===0&&(i.enableVertexAttribArray(L),C[L]=1),R[L]!==k&&(i.vertexAttribDivisor(L,k),R[L]=k)}function M(){let L=s.newAttributes,k=s.enabledAttributes;for(let V=0,C=k.length;V<C;V++)k[V]!==L[V]&&(i.disableVertexAttribArray(V),k[V]=0)}function A(L,k,V,C,R,U,O){O===!0?i.vertexAttribIPointer(L,k,V,R,U):i.vertexAttribPointer(L,k,V,C,R,U)}function S(L,k,V,C){v();let R=C.attributes,U=V.getAttributes(),O=k.defaultAttributeValues;for(let K in U){let H=U[K];if(H.location>=0){let Q=R[K];if(Q===void 0&&(K==="instanceMatrix"&&L.instanceMatrix&&(Q=L.instanceMatrix),K==="instanceColor"&&L.instanceColor&&(Q=L.instanceColor)),Q!==void 0){let ee=Q.normalized,_e=Q.itemSize,Ee=e.get(Q);if(Ee===void 0)continue;let Y=Ee.buffer,ce=Ee.type,ye=Ee.bytesPerElement,Ae=ce===i.INT||ce===i.UNSIGNED_INT||Q.gpuType===go;if(Q.isInterleavedBufferAttribute){let me=Q.data,De=me.isInterleavedBuffer===!0?me.stride:me.itemSize,ht=Q.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let Ce=0;Ce<H.locationSize;Ce++)p(H.location+Ce,me.meshPerAttribute);L.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Ce=0;Ce<H.locationSize;Ce++)m(H.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Ce=0;Ce<H.locationSize;Ce++)A(H.location+Ce,_e/H.locationSize,ce,ee,De*ye,(ht+_e/H.locationSize*Ce)*ye,Ae)}else{if(Q.isInstancedBufferAttribute){for(let me=0;me<H.locationSize;me++)p(H.location+me,Q.meshPerAttribute);L.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let me=0;me<H.locationSize;me++)m(H.location+me);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let me=0;me<H.locationSize;me++)A(H.location+me,_e/H.locationSize,ce,ee,_e*ye,_e/H.locationSize*me*ye,Ae)}}else if(O!==void 0){let ee=O[K];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(H.location,ee);break;case 3:i.vertexAttrib3fv(H.location,ee);break;case 4:i.vertexAttrib4fv(H.location,ee);break;default:i.vertexAttrib1fv(H.location,ee)}}}}M()}function T(){D();for(let L in n){let k=n[L];for(let V in k){let C=k[V];for(let R in C){let U=C[R];for(let O in U)u(U[O].object),delete U[O];delete C[R]}}delete n[L]}}function E(L){if(n[L.id]===void 0)return;let k=n[L.id];for(let V in k){let C=k[V];for(let R in C){let U=C[R];for(let O in U)u(U[O].object),delete U[O];delete C[R]}}delete n[L.id]}function _(L){for(let k in n){let V=n[k];for(let C in V){let R=V[C];if(R[L.id]===void 0)continue;let U=R[L.id];for(let O in U)u(U[O].object),delete U[O];delete R[L.id]}}}function b(L){for(let k in n){let V=n[k],C=L.isInstancedMesh===!0?L.id:0,R=V[C];if(R!==void 0){for(let U in R){let O=R[U];for(let K in O)u(O[K].object),delete O[K];delete R[U]}delete V[C],Object.keys(V).length===0&&delete n[k]}}}function D(){I(),o=!0,s!==r&&(s=r,l(s.object))}function I(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:D,resetDefaultState:I,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function N3(i,e,t){let n;function r(c){n=c}function s(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function a(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let h=0;for(let d=0;d<u;d++)h+=l[d];t.update(h,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function D3(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(_){return!(_!==pn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let b=_===dn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Xt&&_!==en&&!b&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Re("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Re("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Re("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:A,maxFragmentUniforms:S,maxSamples:T,samples:E}}function F3(i){let e=this,t=null,n=0,r=!1,s=!1,o=new un,a=new Ie,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||r;return r=h,n=f.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!r||g===null||g.length===0||s&&!m)s?u(null):l();else{let M=s?0:n,A=M*4,S=p.clippingState||null;c.value=S,S=u(g,h,A,d);for(let T=0;T!==A;++T)S[T]=t[T];p.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,g){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let p=d+v*4,M=h.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let A=0,S=d;A!==v;++A,S+=4)o.copy(f[A]).applyMatrix4(M,a),o.normal.toArray(m,S),m[S+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var Xr=class extends Vt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Rr(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Hi(5,5,5),s=new Mn({name:"CubemapFromEquirect",uniforms:Mi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:At,blending:_i});s.uniforms.tEquirect.value=t;let o=new Ut(r,s),a=t.minFilter;return t.minFilter===Gn&&(t.minFilter=Ft),new Wi(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},O2=256,U3=3,O3=20,ol=256,al=16,B3=3,z3=new W,k3=new Ve,ta=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Wi(1,10,null),this._boxMesh=new Ut(new Hi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=z3}=s,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,h=c.autoClearColor,d=c.autoClearDepth,g=c.autoClearStencil,v=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(e.background=c.getClearColor(k3));let m=new Wi(n,r,u);return m.position.copy(a),m.update(c,e),c.autoClear=f,c.autoClearColor=h,c.autoClearDepth=d,c.autoClearStencil=g,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=k2(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=z2(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(O2,L2(e))}_fromTexture(e,t){e.mapping===yi||e.mapping===Yi?this._setSize(e.image.length===0?O2:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=B2(e,!1,!1),n=Math.log2(e)-U3;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=B2(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===yi||e.mapping===Yi?(this._cubemapMaterial===null&&(this._cubemapMaterial=k2()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=z2()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=G3(),this._integrationMaterial=V3());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/al);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-B3)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(ol*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=H3());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(s,0,n)}};function B2(i,e,t){return new Xr(i,{minFilter:Gn,generateMipmaps:e,type:dn,colorSpace:pr,depthBuffer:t})}function qr(i,e,t){return new Mn({name:i,uniforms:e,vertexShader:Oe.cube_vert,fragmentShader:t,side:At,blending:_i,depthTest:!1,depthWrite:!1})}function G3(){return qr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ol}u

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
	`)}function V3(){return qr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:al}},`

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
	`)}function H3(){return qr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${O3}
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
	`)}function z2(){return qr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function k2(){return qr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function W3(i){let e=new WeakMap,t=new WeakMap,n=null;function r(h,d=!1){return h==null?null:d?o(h):s(h)}function s(h){if(h&&h.isTexture){let d=h.mapping;if(d===fo||d===po)if(e.has(h)){let g=e.get(h).texture;return a(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let v=new Xr(g.height);return v.fromEquirectangularTexture(i,h),e.set(h,v),h.addEventListener("dispose",l),a(v.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,g=d===fo||d===po,v=d===yi||d===Yi;if(g||v){let m=t.get(h),p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return n===null&&(n=new ta(i)),m=g?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let M=h.image;return g&&M&&M.height>0||v&&M&&c(M)?(n===null&&(n=new ta(i)),m=g?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,d){return d===fo?h.mapping=yi:d===po&&(h.mapping=Yi),h}function c(h){let d=0,g=6;for(let v=0;v<g;v++)h[v]!==void 0&&d++;return d===g}function l(h){let d=h.target;d.removeEventListener("dispose",l);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:f}}function X3(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&fr("WebGLRenderer: "+n+" extension not supported."),r}}}function q3(i,e,t,n){let r={},s=new WeakMap,o=new FinalizationRegistry(g=>delete r[g]);function a(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete r[g.id],o.unregister(g);let v=s.get(g);v&&(e.remove(v),s.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,v){return r[v.id]!==void 0||(v.addEventListener("dispose",a),r[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function u(g){let v=g.attributes;for(let m in v)e.update(v[m],i.ARRAY_BUFFER)}function f(g){let v=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let M=v!==null?v.array.length:m.array.length/3-1,A=m.count>=65535?Sr:Mr,S=new A(Math.ceil(M/3)*6,1),T=S.array;if(v!==null){let _=v.array;p=v.version;for(let b=0,D=0;b<M;b+=3){let I=_[b+0],L=_[b+1],k=_[b+2];T[D++]=I,T[D++]=L,T[D++]=L,T[D++]=k,T[D++]=k,T[D++]=I}}else{p=m.version;for(let _=0,b=0;_<M;_+=3){let D=_+0,I=_+1,L=_+2;T[b++]=D,T[b++]=I,T[b++]=I,T[b++]=L,T[b++]=L,T[b++]=D}}S.version=p;let E=s.get(g);E&&e.remove(E),s.set(g,S)}function h(g){let v=s.get(g);if(v){let m=g.index;m!==null&&v.version<m.version&&f(g)}else f(g);return s.get(g)}function d(){for(let g in r){let v=r[g].deref();v!==void 0&&c(v)}}return{get:l,update:u,getWireframeAttribute:h,dispose:d}}function Y3(i,e,t){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,h){i.drawElements(n,h,s,f*o),t.update(h,n,1)}function l(f,h,d){d!==0&&(i.drawElementsInstanced(n,h,s,f*o,d),t.update(h,n,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,f,0,d);let v=0;for(let m=0;m<d;m++)v+=h[m];t.update(v,n,1)}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Z3(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:Pe("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function $3(i,e,t){let n=new WeakMap,r=new ut;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==f){let D=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",D)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],A=0;d===!0&&(A=1),g===!0&&(A=2),v===!0&&(A=3);let S=a.attributes.position.count*A,T=1;S>e.maxTextureSize&&(T=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let E=new Float32Array(S*T*4*f),_=new xr(E,S,T,f);_.type=en,_.needsUpdate=!0;let b=A*4;for(let I=0;I<f;I++){let L=m[I],k=p[I],V=M[I],C=S*T*4*I;for(let R=0;R<L.count;R++){let U=R*b;d===!0&&(r.fromBufferAttribute(L,R),E[C+U+0]=r.x,E[C+U+1]=r.y,E[C+U+2]=r.z,E[C+U+3]=0),g===!0&&(r.fromBufferAttribute(k,R),E[C+U+4]=r.x,E[C+U+5]=r.y,E[C+U+6]=r.z,E[C+U+7]=0),v===!0&&(r.fromBufferAttribute(V,R),E[C+U+8]=r.x,E[C+U+9]=r.y,E[C+U+10]=r.z,E[C+U+11]=V.itemSize===4?r.w:1)}}h={count:f,texture:_,size:new Ye(S,T)},n.set(a,h),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function J3(i,e,t,n,r){let s=new WeakMap;function o(l){let u=r.render.frame,f=l.geometry,h=e.get(l,f);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return h}function a(){s=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var K3={[s0]:"LINEAR_TONE_MAPPING",[o0]:"REINHARD_TONE_MAPPING",[a0]:"CINEON_TONE_MAPPING",[l0]:"ACES_FILMIC_TONE_MAPPING",[u0]:"AGX_TONE_MAPPING",[h0]:"NEUTRAL_TONE_MAPPING",[c0]:"CUSTOM_TONE_MAPPING"};function Q3(i,e,t,n,r,s){let o=new Vt(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new jt;u.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new gt([0,2,0,0,2,0],2));let f=new Ks({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ut(u,f),d=new uo(-1,1,1,-1,0,1),g=null,v=null,m=!1,p,M=null,A=[],S=!1;this.setSize=function(T,E){o.setSize(T,E),a!==null&&a.setSize(T,E),c!==null&&c.setSize(T,E);for(let _=0;_<A.length;_++){let b=A[_];b.setSize&&b.setSize(T,E)}},this.setEffects=function(T){A=T,S=A.length>0&&A[0].isRenderPass===!0;let E=o.width,_=o.height;A.length>0&&a===null&&(a=new Vt(E,_,{type:dn,depthBuffer:!1,stencilBuffer:!1}),c=new Vt(E,_,{type:dn,depthBuffer:!1,stencilBuffer:!1}));let b=r===!0&&A.some(D=>D.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&l===null&&(l=new kn(E,_),s===!0&&(l.format=Vn,l.type=vi)),o.dispose(),o.depthTexture=b?l:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let D=0;D<A.length;D++){let I=A[D];I.setSize&&I.setSize(E,_),b&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(l)}},this.begin=function(T,E){if(m||T.toneMapping===bn&&A.length===0)return!1;if(M=E,E!==null){let _=E.width,b=E.height;(o.width!==_||o.height!==b)&&this.setSize(_,b)}return S===!1&&T.setRenderTarget(o),p=T.toneMapping,T.toneMapping=bn,!0},this.hasRenderPass=function(){return S},this.end=function(T,E){T.toneMapping=p,m=!0;let _=o,b=a;for(let D=0;D<A.length;D++){let I=A[D];I.enabled!==!1&&(I.render(T,b,_,E),I.needsSwap!==!1&&(_=b,b=b===a?c:a))}if(g!==T.outputColorSpace||v!==T.toneMapping){g=T.outputColorSpace,v=T.toneMapping,f.defines={},Ge.getTransfer(g)===Je&&(f.defines.SRGB_TRANSFER="");let D=K3[v];D&&(f.defines[D]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=_.texture,T.setRenderTarget(M),T.render(h,d),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var ll=new Bt,cl=new kn(1,1),ul=new Cr(1),hl=new xr,fl=new qs,dl=new Rr,G2=[],V2=[],H2=new Float32Array(16),W2=new Float32Array(9),X2=new Float32Array(4);function Ji(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=G2[r];if(s===void 0&&(s=new Float32Array(r),G2[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function _t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function xt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ia(i,e){let t=V2[e];t===void 0&&(t=new Int32Array(e),V2[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function j3(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function e5(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2fv(this.addr,e),xt(t,e)}}function t5(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_t(t,e))return;i.uniform3fv(this.addr,e),xt(t,e)}}function n5(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4fv(this.addr,e),xt(t,e)}}function i5(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),xt(t,e)}else{if(_t(t,n))return;X2.set(n),i.uniformMatrix2fv(this.addr,!1,X2),xt(t,n)}}function r5(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),xt(t,e)}else{if(_t(t,n))return;W2.set(n),i.uniformMatrix3fv(this.addr,!1,W2),xt(t,n)}}function s5(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),xt(t,e)}else{if(_t(t,n))return;H2.set(n),i.uniformMatrix4fv(this.addr,!1,H2),xt(t,n)}}function o5(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function a5(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2iv(this.addr,e),xt(t,e)}}function l5(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;i.uniform3iv(this.addr,e),xt(t,e)}}function c5(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4iv(this.addr,e),xt(t,e)}}function u5(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function h5(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2uiv(this.addr,e),xt(t,e)}}function f5(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;i.uniform3uiv(this.addr,e),xt(t,e)}}function d5(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4uiv(this.addr,e),xt(t,e)}}function ra(i){return i.version===0&&(i.compareFunction=S0,i.needsUpdate=!0),i}function p5(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=ra(cl):s=ll,t.setTexture2D(e||s,r)}function m5(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||fl,r)}function g5(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=ra(ul):s=dl,t.setTextureCube(e||s,r)}function _5(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||hl,r)}function x5(i){switch(i){case 5126:return j3;case 35664:return e5;case 35665:return t5;case 35666:return n5;case 35674:return i5;case 35675:return r5;case 35676:return s5;case 5124:case 35670:return o5;case 35667:case 35671:return a5;case 35668:case 35672:return l5;case 35669:case 35673:return c5;case 5125:return u5;case 36294:return h5;case 36295:return f5;case 36296:return d5;case 35678:case 36198:case 36298:case 36306:case 35682:return p5;case 35679:case 36299:case 36307:return m5;case 35680:case 36300:case 36308:case 36293:return g5;case 36289:case 36303:case 36311:case 36292:return _5}}function y5(i,e){i.uniform1fv(this.addr,e)}function v5(i,e){let t=Ji(e,this.size,2);i.uniform2fv(this.addr,t)}function M5(i,e){let t=Ji(e,this.size,3);i.uniform3fv(this.addr,t)}function S5(i,e){let t=Ji(e,this.size,4);i.uniform4fv(this.addr,t)}function b5(i,e){let t=Ji(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function E5(i,e){let t=Ji(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function w5(i,e){let t=Ji(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function A5(i,e){i.uniform1iv(this.addr,e)}function T5(i,e){i.uniform2iv(this.addr,e)}function R5(i,e){i.uniform3iv(this.addr,e)}function C5(i,e){i.uniform4iv(this.addr,e)}function P5(i,e){i.uniform1uiv(this.addr,e)}function I5(i,e){i.uniform2uiv(this.addr,e)}function L5(i,e){i.uniform3uiv(this.addr,e)}function N5(i,e){i.uniform4uiv(this.addr,e)}function D5(i,e,t){let n=this.cache,r=e.length,s=ia(t,r);_t(n,s)||(i.uniform1iv(this.addr,s),xt(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=ra(cl):o=ll;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function F5(i,e,t){let n=this.cache,r=e.length,s=ia(t,r);_t(n,s)||(i.uniform1iv(this.addr,s),xt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||fl,s[o])}function U5(i,e,t){let n=this.cache,r=e.length,s=ia(t,r);_t(n,s)||(i.uniform1iv(this.addr,s),xt(n,s));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=ra(ul):o=dl;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function O5(i,e,t){let n=this.cache,r=e.length,s=ia(t,r);_t(n,s)||(i.uniform1iv(this.addr,s),xt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||hl,s[o])}function B5(i){switch(i){case 5126:return y5;case 35664:return v5;case 35665:return M5;case 35666:return S5;case 35674:return b5;case 35675:return E5;case 35676:return w5;case 5124:case 35670:return A5;case 35667:case 35671:return T5;case 35668:case 35672:return R5;case 35669:case 35673:return C5;case 5125:return P5;case 36294:return I5;case 36295:return L5;case 36296:return N5;case 35678:case 36198:case 36298:case 36306:case 35682:return D5;case 35679:case 36299:case 36307:return F5;case 35680:case 36300:case 36308:case 36293:return U5;case 36289:case 36303:case 36311:case 36292:return O5}}var L0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=x5(t.type)}},N0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=B5(t.type)}},D0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},P0=/(\w+)(\])?(\[|\.)?/g;function q2(i,e){i.seq.push(e),i.map[e.id]=e}function z5(i,e,t){let n=i.name,r=n.length;for(P0.lastIndex=0;;){let s=P0.exec(n),o=P0.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){q2(t,l===void 0?new L0(a,i,e):new N0(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new D0(a),q2(t,f)),t=f}}}var $i=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);z5(a,c,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function Y2(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var k5=37297,G5=0;function V5(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Z2=new Ie;function H5(i){Ge._getMatrix(Z2,Ge.workingColorSpace,i);let e=`mat3( ${Z2.elements.map(t=>t.toFixed(4))} )`;switch(Ge.getTransfer(i)){case mr:return[e,"LinearTransferOETF"];case Je:return[e,"sRGBTransferOETF"];default:return Re("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function $2(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+V5(i.getShaderSource(e),a)}else return s}function W5(i,e){let t=H5(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var X5={[s0]:"Linear",[o0]:"Reinhard",[a0]:"Cineon",[l0]:"ACESFilmic",[u0]:"AgX",[h0]:"Neutral",[c0]:"Custom"};function q5(i,e){let t=X5[e];return t===void 0?(Re("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ea=new W;function Y5(){Ge.getLuminanceCoefficients(ea);let i=ea.x.toFixed(4),e=ea.y.toFixed(4),t=ea.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Z5(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wr).join(`
`)}function $5(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function J5(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Wr(i){return i!==""}function J2(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function K2(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var K5=/^[ \t]*#include +<([\w\d./]+)>/gm;function F0(i){return i.replace(K5,Q5)}function Q5(i,e){let t=Oe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return F0(t)}var j5=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Q2(i){return i.replace(j5,eu)}function eu(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function j2(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var tu={[Dr]:"SHADOWMAP_TYPE_PCF",[Xi]:"SHADOWMAP_TYPE_VSM"};function nu(i){return tu[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var iu={[Yi]:"ENVMAP_MODE_REFRACTION"};function ru(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":iu[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var su={[r0]:"ENVMAP_BLENDING_MULTIPLY",[g2]:"ENVMAP_BLENDING_MIX",[_2]:"ENVMAP_BLENDING_ADD"};function ou(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":su[i.combine]||"ENVMAP_BLENDING_NONE"}function au(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=nu(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=ru(t),f=ou(t),h=Z5(t),d=$5(s),g=r.createProgram(),v,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Wr).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Wr).join(`
`),m.length>0&&(m+=`
`)):(v=[j2(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wr).join(`
`),m=[j2(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bn?"#define TONE_MAPPING":"",t.toneMapping!==bn?Oe.tonemapping_pars_fragment:"",t.toneMapping!==bn?q5("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,W5("linearToOutputTexel",t.outputColorSpace),Y5(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wr).join(`
`)),o=F0(o),o=J2(o,t),o=K2(o,t),a=F0(a),a=J2(a,t),a=K2(a,t),o=Q2(o),a=Q2(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===b0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===b0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=p+v+o,A=p+m+a,S=Y2(r,r.VERTEX_SHADER,M),T=Y2(r,r.FRAGMENT_SHADER,A);r.attachShader(g,S),r.attachShader(g,T),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function E(I){if(i.debug.checkShaderErrors){let L=r.getProgramInfoLog(g)||"",k=r.getShaderInfoLog(S)||"",V=r.getShaderInfoLog(T)||"",C=L.trim(),R=k.trim(),U=V.trim(),O=!0,K=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,g,S,T);else{let H=$2(r,S,"vertex"),Q=$2(r,T,"fragment");Pe("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+C+`
`+H+`
`+Q)}else C!==""?Re("WebGLProgram: Program Info Log:",C):(R===""||U==="")&&(K=!1);K&&(I.diagnostics={runnable:O,programLog:C,vertexShader:{log:R,prefix:v},fragmentShader:{log:U,prefix:m}})}r.deleteShader(S),r.deleteShader(T),_=new $i(r,g),b=J5(r,g)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=r.getProgramParameter(g,k5)),D},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=G5++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=T,this}var lu=0,U0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new O0(e),t.set(e,n)),n}},O0=class{constructor(e){this.id=lu++,this.code=e,this.usedTimes=0}};function cu(i){return i===ai||i===kr||i===Gr}function uu(i,e,t,n,r,s){let o=new yr,a=new U0,c=new Set,l=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,b,D,I,L,k){let V=I.fog,C=L.geometry,R=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?I.environment:null,U=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,O=e.get(_.envMap||R,U),K=h[_.type],H=n.precision;_.precision!==null&&(H=n.getMaxPrecision(_.precision),H!==_.precision&&Re("WebGLProgram.getParameters:",_.precision,"not supported, using",H,"instead."));let Q=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,ee=Q!==void 0?Q.length:0,_e=0;C.morphAttributes.position!==void 0&&(_e=1),C.morphAttributes.normal!==void 0&&(_e=2),C.morphAttributes.color!==void 0&&(_e=3);let Ee,Y,ce,ye;if(K){let de=wn[K];Ee=de.vertexShader,Y=de.fragmentShader}else{Ee=_.vertexShader,Y=_.fragmentShader;let de=a.getVertexShaderStage(_),Qe=a.getFragmentShaderStage(_);a.update(_,de,Qe),ce=de.id,ye=Qe.id}let Ae=i.getRenderTarget(),me=i.state.buffers.depth.getReversed(),De=L.isInstancedMesh===!0,ht=L.isBatchedMesh===!0,Ce=!!_.map,Ke=!!_.matcap,et=!!O,Be=et&&O.isPMREMTexture===!0,Et=!!_.aoMap,pt=!!_.lightMap,Ot=!!_.bumpMap&&_.wireframe===!1,lt=!!_.normalMap,mn=!!_.displacementMap,yt=!!_.emissiveMap,Yt=!!_.metalnessMap,Zt=!!_.roughnessMap,$t=_.anisotropy>0,F=_.clearcoat>0,Jt=_.diffuseRoughness>0,ot=_.dispersion>0,at=_.retroreflectivity>0,fe=_.iridescence>0,mt=_.sheen>0,Te=_.transmission>0,Le=$t&&!!_.anisotropyMap,w=F&&!!_.clearcoatMap,x=F&&!!_.clearcoatNormalMap,z=F&&!!_.clearcoatRoughnessMap,te=Jt&&!!_.diffuseRoughnessMap,j=fe&&!!_.iridescenceMap,re=fe&&!!_.iridescenceThicknessMap,ue=mt&&!!_.sheenColorMap,Z=mt&&!!_.sheenRoughnessMap,$=!!_.specularMap,oe=!!_.specularColorMap,P=!!_.specularIntensityMap,J=Te&&!!_.transmissionMap,q=Te&&!!_.thicknessMap,ae=!!_.gradientMap,ie=!!_.alphaMap,se=_.alphaTest>0,be=!!_.alphaHash,Ue=!!_.extensions,ne=bn;_.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(ne=i.toneMapping);let we=Be?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Fe={shaderID:K,shaderType:_.type,shaderName:_.name,vertexShader:Ee,fragmentShader:Y,defines:_.defines,customVertexShaderID:ce,customFragmentShaderID:ye,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:H,batching:ht,batchingColor:ht&&L._colorsTexture!==null,instancing:De,instancingColor:De&&L.instanceColor!==null,instancingMorph:De&&L.morphTexture!==null,outputColorSpace:Ae===null?i.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:Ge.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ce,matcap:Ke,envMap:et,envMapMode:et&&O.mapping,envMapPMREM:Be,envMapMaxLod:Be?we.length-1:null,envMapSize:Be?we[0].width:null,aoMap:Et,lightMap:pt,bumpMap:Ot,normalMap:lt,displacementMap:mn,emissiveMap:yt,normalMapObjectSpace:lt&&_.normalMapType===v2,normalMapTangentSpace:lt&&_.normalMapType===y0,packedNormalMap:lt&&_.normalMapType===y0&&cu(_.normalMap.format),metalnessMap:Yt,roughnessMap:Zt,anisotropy:$t,anisotropyMap:Le,clearcoat:F,clearcoatMap:w,clearcoatNormalMap:x,clearcoatRoughnessMap:z,diffuseRoughness:Jt,diffuseRoughnessMap:te,dispersion:ot,retroreflection:at,iridescence:fe,iridescenceMap:j,iridescenceThicknessMap:re,sheen:mt,sheenColorMap:ue,sheenRoughnessMap:Z,specularMap:$,specularColorMap:oe,specularIntensityMap:P,transmission:Te,transmissionMap:J,thicknessMap:q,gradientMap:ae,opaque:_.transparent===!1&&_.blending===qi&&_.alphaToCoverage===!1,alphaMap:ie,alphaTest:se,alphaHash:be,combine:_.combine,mapUv:Ce&&d(_.map.channel),aoMapUv:Et&&d(_.aoMap.channel),lightMapUv:pt&&d(_.lightMap.channel),bumpMapUv:Ot&&d(_.bumpMap.channel),normalMapUv:lt&&d(_.normalMap.channel),displacementMapUv:mn&&d(_.displacementMap.channel),emissiveMapUv:yt&&d(_.emissiveMap.channel),metalnessMapUv:Yt&&d(_.metalnessMap.channel),roughnessMapUv:Zt&&d(_.roughnessMap.channel),anisotropyMapUv:Le&&d(_.anisotropyMap.channel),clearcoatMapUv:w&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:x&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:j&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:re&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:Z&&d(_.sheenRoughnessMap.channel),specularMapUv:$&&d(_.specularMap.channel),specularColorMapUv:oe&&d(_.specularColorMap.channel),specularIntensityMapUv:P&&d(_.specularIntensityMap.channel),transmissionMapUv:J&&d(_.transmissionMap.channel),thicknessMapUv:q&&d(_.thicknessMap.channel),alphaMapUv:ie&&d(_.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(lt||$t),vertexNormals:!!C.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!C.attributes.uv&&(Ce||ie),fog:!!V,useFog:_.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||C.attributes.normal===void 0&&lt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:me,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:_e,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:k.filter(de=>de.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:Ce&&_.map.isVideoTexture===!0&&Ge.getTransfer(_.map.colorSpace)===Je,decodeVideoTextureEmissive:yt&&_.emissiveMap.isVideoTexture===!0&&Ge.getTransfer(_.emissiveMap.colorSpace)===Je,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Sn,flipSided:_.side===At,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ue&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&_.extensions.multiDraw===!0||ht)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Fe.vertexUv1s=c.has(1),Fe.vertexUv2s=c.has(2),Fe.vertexUv3s=c.has(3),c.clear(),Fe}function v(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let D in _.defines)b.push(D),b.push(_.defines[D]);return _.isRawShaderMaterial===!1&&(m(b,_),p(b,_),b.push(i.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function m(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function p(_,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function M(_){let b=h[_.type],D;if(b){let I=wn[b];D=D2.clone(I.uniforms)}else D=_.uniforms;return D}function A(_,b){let D=u.get(b);return D!==void 0?++D.usedTimes:(D=new au(i,b,_,r),l.push(D),u.set(b,D)),D}function S(_){if(--_.usedTimes===0){let b=l.indexOf(_);l[b]=l[l.length-1],l.pop(),u.delete(_.cacheKey),_.destroy()}}function T(_){a.remove(_)}function E(){a.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:M,acquireProgram:A,releaseProgram:S,releaseShaderCache:T,programs:l,dispose:E}}function hu(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function fu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function el(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function tl(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function a(h,d,g,v,m,p){let M=i[e];return M===void 0?(M={id:h.id,object:h,geometry:d,material:g,materialVariant:o(h),groupOrder:v,renderOrder:h.renderOrder,z:m,group:p},i[e]=M):(M.id=h.id,M.object=h,M.geometry=d,M.material=g,M.materialVariant=o(h),M.groupOrder=v,M.renderOrder=h.renderOrder,M.z=m,M.group=p),e++,M}function c(h,d,g,v,m,p,M){M.reversedDepth===!0&&(m=-m);let A=a(h,d,g,v,m,p);g.transmission>0?n.push(A):g.transparent===!0?r.push(A):t.push(A)}function l(h,d,g,v,m,p){let M=a(h,d,g,v,m,p);g.transmission>0?n.unshift(M):g.transparent===!0?r.unshift(M):t.unshift(M)}function u(h,d){t.length>1&&t.sort(h||fu),n.length>1&&n.sort(d||el),r.length>1&&r.sort(d||el)}function f(){for(let h=e,d=i.length;h<d;h++){let g=i[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:c,unshift:l,finish:f,sort:u}}function du(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new tl,i.set(n,[o])):r>=s.length?(o=new tl,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function pu(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new W,color:new Ve};break;case"SpotLight":t={position:new W,direction:new W,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new W,halfWidth:new W,halfHeight:new W};break}return i[e.id]=t,t}}}function mu(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var gu=0;function _u(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function xu(i){let e=new pu,t=mu(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new W);let r=new W,s=new je,o=new je;function a(l){let u=0,f=0,h=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,M=0,A=0,S=0,T=0,E=0,_=0,b=0,D=0,I=0;l.sort(_u);for(let k=0,V=l.length;k<V;k++){let C=l[k],R=C.color,U=C.intensity,O=C.distance,K=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===ai?K=C.shadow.map.texture:K=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=R.r*U,f+=R.g*U,h+=R.b*U;else if(C.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(C.sh.coefficients[H],U);I++}else if(C.isSunLight){let H=e.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Q=C.shadow,ee=t.get(C);ee.shadowIntensity=Q.intensity,ee.shadowBias=Q.bias,ee.shadowNormalBias=Q.normalBias,ee.shadowRadius=Q.radius,ee.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[g]=ee,n.sunShadowMap[g]=K;let _e=Q.getViewportCount();for(let Ee=0;Ee<_e;Ee++)n.sunShadowMatrix[v+Ee]=Q.getMatrix(Ee),n.sunShadowCascade[v+Ee]=Q._cascadeData[Ee];v+=_e,g++}n.sun[d]=H,d++}else if(C.isDirectionalLight){let H=e.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Q=C.shadow,ee=t.get(C);ee.shadowIntensity=Q.intensity,ee.shadowBias=Q.bias,ee.shadowNormalBias=Q.normalBias,ee.shadowRadius=Q.radius,ee.shadowMapSize=Q.mapSize,n.directionalShadow[m]=ee,n.directionalShadowMap[m]=K,n.directionalShadowMatrix[m]=C.shadow.matrix,T++}n.directional[m]=H,m++}else if(C.isSpotLight){let H=e.get(C);H.position.setFromMatrixPosition(C.matrixWorld),H.color.copy(R).multiplyScalar(U),H.distance=O,H.coneCos=Math.cos(C.angle),H.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),H.decay=C.decay,n.spot[M]=H;let Q=C.shadow;if(C.map&&(n.spotLightMap[b]=C.map,b++,Q.updateMatrices(C),C.castShadow&&D++),n.spotLightMatrix[M]=Q.matrix,C.castShadow){let ee=t.get(C);ee.shadowIntensity=Q.intensity,ee.shadowBias=Q.bias,ee.shadowNormalBias=Q.normalBias,ee.shadowRadius=Q.radius,ee.shadowMapSize=Q.mapSize,n.spotShadow[M]=ee,n.spotShadowMap[M]=K,_++}M++}else if(C.isRectAreaLight){let H=e.get(C);H.color.copy(R).multiplyScalar(U),H.halfWidth.set(C.width*.5,0,0),H.halfHeight.set(0,C.height*.5,0),n.rectArea[A]=H,A++}else if(C.isPointLight){let H=e.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),H.distance=C.distance,H.decay=C.decay,C.castShadow){let Q=C.shadow,ee=t.get(C);ee.shadowIntensity=Q.intensity,ee.shadowBias=Q.bias,ee.shadowNormalBias=Q.normalBias,ee.shadowRadius=Q.radius,ee.shadowMapSize=Q.mapSize,ee.shadowCameraNear=Q.camera.near,ee.shadowCameraFar=Q.camera.far,n.pointShadow[p]=ee,n.pointShadowMap[p]=K,n.pointShadowMatrix[p]=C.shadow.matrix,E++}n.point[p]=H,p++}else if(C.isHemisphereLight){let H=e.get(C);H.skyColor.copy(C.color).multiplyScalar(U),H.groundColor.copy(C.groundColor).multiplyScalar(U),n.hemi[S]=H,S++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pe.LTC_FLOAT_1,n.rectAreaLTC2=pe.LTC_FLOAT_2):(n.rectAreaLTC1=pe.LTC_HALF_1,n.rectAreaLTC2=pe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let L=n.hash;(L.sunLength!==d||L.directionalLength!==m||L.pointLength!==p||L.spotLength!==M||L.rectAreaLength!==A||L.hemiLength!==S||L.numSunShadows!==g||L.numDirectionalShadows!==T||L.numPointShadows!==E||L.numSpotShadows!==_||L.numSpotMaps!==b||L.numLightProbes!==I)&&(n.sun.length=d,n.directional.length=m,n.spot.length=M,n.rectArea.length=A,n.point.length=p,n.hemi.length=S,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-D,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=I,L.sunLength=d,L.directionalLength=m,L.pointLength=p,L.spotLength=M,L.rectAreaLength=A,L.hemiLength=S,L.numSunShadows=g,L.numDirectionalShadows=T,L.numPointShadows=E,L.numSpotShadows=_,L.numSpotMaps=b,L.numLightProbes=I,n.version=gu++)}function c(l,u){let f=0,h=0,d=0,g=0,v=0,m=0,p=u.matrixWorldInverse;for(let M=0,A=l.length;M<A;M++){let S=l[M];if(S.isSunLight){let T=n.sun[f];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(p),f++}else if(S.isDirectionalLight){let T=n.directional[h];T.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(p),h++}else if(S.isSpotLight){let T=n.spot[g];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(p),g++}else if(S.isRectAreaLight){let T=n.rectArea[v];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(p),o.identity(),s.copy(S.matrixWorld),s.premultiply(p),o.extractRotation(s),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),v++}else if(S.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(p),d++}else if(S.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(p),m++}}}return{setup:a,setupView:c,state:n}}function nl(i){let e=new xu(i),t=[],n=[],r=[];function s(f){u.camera=f,t.length=0,n.length=0,r.length=0}function o(f){f.isLightProbeGrid?r.push(f):t.push(f)}function a(f){n.push(f)}function c(){e.setup(t),r.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function l(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function yu(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new nl(i),e.set(r,[a])):s>=o.length?(a=new nl(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var vu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mu=`uniform sampler2D shadow_pass;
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
}`,Su=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],bu=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],il=new je,Hr=new W,I0=new W;function Eu(i,e,t){let n=new mi,r=new Ye,s=new Ye,o=new ut,a=new Qs,c=new js,l={},u=t.maxTextureSize,f={[oi]:At,[At]:oi,[Sn]:Sn},h=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:vu,fragmentShader:Mu}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let g=new jt;g.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ut(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dr;let p=this.type;this.render=function(E,_,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===K1&&(Re("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Dr);let D=i.getRenderTarget(),I=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),k=i.state;k.setBlending(_i),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let V=p!==this.type;V&&_.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(R=>R.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,R=E.length;C<R;C++){let U=E[C],O=U.shadow;if(O===void 0){Re("WebGLShadowMap:",U,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);let K=O.getFrameExtents();r.multiply(K),s.copy(O.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/K.x),r.x=s.x*K.x,O.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/K.y),r.y=s.y*K.y,O.mapSize.y=s.y));let H=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=H,O.map===null||V===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Xi){if(U.isPointLight){Re("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Vt(r.x,r.y,{format:ai,type:dn,minFilter:Ft,magFilter:Ft,generateMipmaps:!1}),O.map.texture.name=U.name+".shadowMap",O.map.depthTexture=new kn(r.x,r.y,en),O.map.depthTexture.name=U.name+".shadowMapDepth",O.map.depthTexture.format=Bn,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=bt,O.map.depthTexture.magFilter=bt}else U.isPointLight?(O.map=new Xr(r.x),O.map.depthTexture=new Cr(r.x,fn)):(O.map=new Vt(r.x,r.y),O.map.depthTexture=new kn(r.x,r.y,fn)),O.map.depthTexture.name=U.name+".shadowMap",O.map.depthTexture.format=Bn,this.type===Dr?(O.map.depthTexture.compareFunction=H?M0:v0,O.map.depthTexture.minFilter=Ft,O.map.depthTexture.magFilter=Ft):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=bt,O.map.depthTexture.magFilter=bt);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==r.x||O.map.height!==r.y)&&O.map.setSize(r.x,r.y);let Q=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();U.isPointLight!==!0&&O.updateMatrices(U,b);let ee=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:b.layers;for(let _e=0;_e<Q;_e++){let Ee=O.getCamera(_e);if(U.isPointLight){let Y=O.camera,ce=O.matrix,ye=U.distance||Y.far;ye!==Y.far&&(Y.far=ye,Y.updateProjectionMatrix()),Hr.setFromMatrixPosition(U.matrixWorld),Y.position.copy(Hr),I0.copy(Y.position),I0.add(Su[_e]),Y.up.copy(bu[_e]),Y.lookAt(I0),Y.updateMatrixWorld(),ce.makeTranslation(-Hr.x,-Hr.y,-Hr.z),il.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),O._frustum.setFromProjectionMatrix(il,Y.coordinateSystem,Y.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,_e),i.clear();else{_e===0&&(i.setRenderTarget(O.map),i.clear());let Y=O.getViewport(_e);o.set(s.x*Y.x,s.y*Y.y,s.x*Y.z,s.y*Y.w),k.viewport(o)}n=O.getFrustum(_e),S(_,b,Ee,U,ee,this.type)}O.isPointLightShadow!==!0&&this.type===Xi&&M(O,b),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(D,I,L)};function M(E,_){let b=e.update(v);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new Vt(r.x,r.y,{format:ai,type:dn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(_,null,b,h,v,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(_,null,b,d,v,null)}function A(E,_,b,D){let I=null,L=b.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)I=L;else if(I=b.isPointLight===!0?c:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let k=I.uuid,V=_.uuid,C=l[k];C===void 0&&(C={},l[k]=C);let R=C[V];R===void 0&&(R=I.clone(),C[V]=R,_.addEventListener("dispose",T)),I=R}if(I.visible=_.visible,I.wireframe=_.wireframe,D===Xi?I.side=_.shadowSide!==null?_.shadowSide:_.side:I.side=_.shadowSide!==null?_.shadowSide:f[_.side],I.alphaMap=_.alphaMap,I.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,I.map=_.map,I.clipShadows=_.clipShadows,I.clippingPlanes=_.clippingPlanes,I.clipIntersection=_.clipIntersection,I.displacementMap=_.displacementMap,I.displacementScale=_.displacementScale,I.displacementBias=_.displacementBias,I.wireframeLinewidth=_.wireframeLinewidth,I.linewidth=_.linewidth,b.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let k=i.properties.get(I);k.light=b}return I}function S(E,_,b,D,I,L){if(E.visible===!1)return;if(E.layers.test(I)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&L===Xi)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,E.matrixWorld);let C=e.update(E),R=E.material;if(Array.isArray(R)){let U=C.groups;for(let O=0,K=U.length;O<K;O++){let H=U[O],Q=R[H.materialIndex];if(Q&&Q.visible){let ee=A(E,Q,D,L);E.onBeforeShadow(i,E,_,b,C,ee,H),i.renderBufferDirect(b,null,C,ee,E,H),E.onAfterShadow(i,E,_,b,C,ee,H)}}}else if(R.visible){let U=A(E,R,D,L);E.onBeforeShadow(i,E,_,b,C,U,null),i.renderBufferDirect(b,null,C,U,E,null),E.onAfterShadow(i,E,_,b,C,U,null)}}let V=E.children;for(let C=0,R=V.length;C<R;C++)S(V[C],_,b,D,I,L)}function T(E){E.target.removeEventListener("dispose",T);for(let b in l){let D=l[b],I=E.target.uuid;I in D&&(D[I].dispose(),delete D[I])}}}function wu(i,e){function t(){let P=!1,J=new ut,q=null,ae=new ut(0,0,0,0);return{setMask:function(ie){q!==ie&&!P&&(i.colorMask(ie,ie,ie,ie),q=ie)},setLocked:function(ie){P=ie},setClear:function(ie,se,be,Ue,ne){ne===!0&&(ie*=Ue,se*=Ue,be*=Ue),J.set(ie,se,be,Ue),ae.equals(J)===!1&&(i.clearColor(ie,se,be,Ue),ae.copy(J))},reset:function(){P=!1,q=null,ae.set(-1,0,0,0)}}}function n(){let P=!1,J=!1,q=null,ae=null,ie=null;return{setReversed:function(se){if(J!==se){let be=e.get("EXT_clip_control");se?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),J=se;let Ue=ie;ie=null,this.setClear(Ue)}},getReversed:function(){return J},setTest:function(se){se?me(i.DEPTH_TEST):De(i.DEPTH_TEST)},setMask:function(se){q!==se&&!P&&(i.depthMask(se),q=se)},setFunc:function(se){if(J&&(se=I2[se]),ae!==se){switch(se){case Ns:i.depthFunc(i.NEVER);break;case Ds:i.depthFunc(i.ALWAYS);break;case Fs:i.depthFunc(i.LESS);break;case Bi:i.depthFunc(i.LEQUAL);break;case Us:i.depthFunc(i.EQUAL);break;case Os:i.depthFunc(i.GEQUAL);break;case Bs:i.depthFunc(i.GREATER);break;case zs:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ae=se}},setLocked:function(se){P=se},setClear:function(se){ie!==se&&(ie=se,J&&(se=1-se),i.clearDepth(se))},reset:function(){P=!1,q=null,ae=null,ie=null,J=!1}}}function r(){let P=!1,J=null,q=null,ae=null,ie=null,se=null,be=null,Ue=null,ne=null;return{setTest:function(we){P||(we?me(i.STENCIL_TEST):De(i.STENCIL_TEST))},setMask:function(we){J!==we&&!P&&(i.stencilMask(we),J=we)},setFunc:function(we,Fe,de){(q!==we||ae!==Fe||ie!==de)&&(i.stencilFunc(we,Fe,de),q=we,ae=Fe,ie=de)},setOp:function(we,Fe,de){(se!==we||be!==Fe||Ue!==de)&&(i.stencilOp(we,Fe,de),se=we,be=Fe,Ue=de)},setLocked:function(we){P=we},setClear:function(we){ne!==we&&(i.clearStencil(we),ne=we)},reset:function(){P=!1,J=null,q=null,ae=null,ie=null,se=null,be=null,Ue=null,ne=null}}}let s=new t,o=new n,a=new r,c={},l=new WeakMap,u={},f={},h={},d=new WeakMap,g=[],v=null,m=!1,p=null,M=null,A=null,S=null,T=null,E=null,_=null,b=new Ve(0,0,0),D=0,I=!1,L=null,k=null,V=null,C=null,R=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,K=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(H)[1]),O=K>=1):H.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),O=K>=2);let Q=null,ee={},_e=i.getParameter(i.SCISSOR_BOX),Ee=i.getParameter(i.VIEWPORT),Y=new ut().fromArray(_e),ce=new ut().fromArray(Ee);function ye(P,J,q,ae){let ie=new Uint8Array(4),se=i.createTexture();i.bindTexture(P,se),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let be=0;be<q;be++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,ae,0,i.RGBA,i.UNSIGNED_BYTE,ie):i.texImage2D(J+be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ie);return se}let Ae={};Ae[i.TEXTURE_2D]=ye(i.TEXTURE_2D,i.TEXTURE_2D,1),Ae[i.TEXTURE_CUBE_MAP]=ye(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[i.TEXTURE_2D_ARRAY]=ye(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ae[i.TEXTURE_3D]=ye(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),me(i.DEPTH_TEST),o.setFunc(Bi),Ot(!1),lt(Qa),me(i.CULL_FACE),Et(_i);function me(P){u[P]!==!0&&(i.enable(P),u[P]=!0)}function De(P){u[P]!==!1&&(i.disable(P),u[P]=!1)}function ht(P,J){return h[P]!==J?(i.bindFramebuffer(P,J),h[P]=J,P===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=J),P===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=J),!0):!1}function Ce(P,J){let q=g,ae=!1;if(P){q=d.get(J),q===void 0&&(q=[],d.set(J,q));let ie=P.textures;if(q.length!==ie.length||q[0]!==i.COLOR_ATTACHMENT0){for(let se=0,be=ie.length;se<be;se++)q[se]=i.COLOR_ATTACHMENT0+se;q.length=ie.length,ae=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,ae=!0);ae&&i.drawBuffers(q)}function Ke(P){return v!==P?(i.useProgram(P),v=P,!0):!1}let et={[xi]:i.FUNC_ADD,[j1]:i.FUNC_SUBTRACT,[e2]:i.FUNC_REVERSE_SUBTRACT};et[t2]=i.MIN,et[n2]=i.MAX;let Be={[i2]:i.ZERO,[r2]:i.ONE,[s2]:i.SRC_COLOR,[n0]:i.SRC_ALPHA,[h2]:i.SRC_ALPHA_SATURATE,[c2]:i.DST_COLOR,[a2]:i.DST_ALPHA,[o2]:i.ONE_MINUS_SRC_COLOR,[i0]:i.ONE_MINUS_SRC_ALPHA,[u2]:i.ONE_MINUS_DST_COLOR,[l2]:i.ONE_MINUS_DST_ALPHA,[f2]:i.CONSTANT_COLOR,[d2]:i.ONE_MINUS_CONSTANT_COLOR,[p2]:i.CONSTANT_ALPHA,[m2]:i.ONE_MINUS_CONSTANT_ALPHA};function Et(P,J,q,ae,ie,se,be,Ue,ne,we){if(P===_i){m===!0&&(De(i.BLEND),m=!1);return}if(m===!1&&(me(i.BLEND),m=!0),P!==Q1){if(P!==p||we!==I){if((M!==xi||T!==xi)&&(i.blendEquation(i.FUNC_ADD),M=xi,T=xi),we)switch(P){case qi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ja:i.blendFunc(i.ONE,i.ONE);break;case e0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case t0:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Pe("WebGLState: Invalid blending: ",P);break}else switch(P){case qi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ja:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case e0:Pe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case t0:Pe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Pe("WebGLState: Invalid blending: ",P);break}A=null,S=null,E=null,_=null,b.set(0,0,0),D=0,p=P,I=we}return}ie=ie||J,se=se||q,be=be||ae,(J!==M||ie!==T)&&(i.blendEquationSeparate(et[J],et[ie]),M=J,T=ie),(q!==A||ae!==S||se!==E||be!==_)&&(i.blendFuncSeparate(Be[q],Be[ae],Be[se],Be[be]),A=q,S=ae,E=se,_=be),(Ue.equals(b)===!1||ne!==D)&&(i.blendColor(Ue.r,Ue.g,Ue.b,ne),b.copy(Ue),D=ne),p=P,I=!1}function pt(P,J){P.side===Sn?De(i.CULL_FACE):me(i.CULL_FACE);let q=P.side===At;J&&(q=!q),Ot(q),P.blending===qi&&P.transparent===!1?Et(_i):Et(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),s.setMask(P.colorWrite);let ae=P.stencilWrite;a.setTest(ae),ae&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),yt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?me(i.SAMPLE_ALPHA_TO_COVERAGE):De(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(P){L!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),L=P)}function lt(P){P!==$1?(me(i.CULL_FACE),P!==k&&(P===Qa?i.cullFace(i.BACK):P===J1?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):De(i.CULL_FACE),k=P}function mn(P){P!==V&&(O&&i.lineWidth(P),V=P)}function yt(P,J,q){P?(me(i.POLYGON_OFFSET_FILL),(C!==J||R!==q)&&(C=J,R=q,o.getReversed()&&(J=-J,q=-q),i.polygonOffset(J,q))):De(i.POLYGON_OFFSET_FILL)}function Yt(P){P?me(i.SCISSOR_TEST):De(i.SCISSOR_TEST)}function Zt(P){P===void 0&&(P=i.TEXTURE0+U-1),Q!==P&&(i.activeTexture(P),Q=P)}function $t(P,J,q){q===void 0&&(Q===null?q=i.TEXTURE0+U-1:q=Q);let ae=ee[q];ae===void 0&&(ae={type:void 0,texture:void 0},ee[q]=ae),(ae.type!==P||ae.texture!==J)&&(Q!==q&&(i.activeTexture(q),Q=q),i.bindTexture(P,J||Ae[P]),ae.type=P,ae.texture=J)}function F(){let P=ee[Q];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Jt(){try{i.compressedTexImage2D(...arguments)}catch(P){Pe("WebGLState:",P)}}function ot(){try{i.compressedTexImage3D(...arguments)}catch(P){Pe("WebGLState:",P)}}function at(){try{i.texSubImage2D(...arguments)}catch(P){Pe("WebGLState:",P)}}function fe(){try{i.texSubImage3D(...arguments)}catch(P){Pe("WebGLState:",P)}}function mt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Pe("WebGLState:",P)}}function Te(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Pe("WebGLState:",P)}}function Le(){try{i.texStorage2D(...arguments)}catch(P){Pe("WebGLState:",P)}}function w(){try{i.texStorage3D(...arguments)}catch(P){Pe("WebGLState:",P)}}function x(){try{i.texImage2D(...arguments)}catch(P){Pe("WebGLState:",P)}}function z(){try{i.texImage3D(...arguments)}catch(P){Pe("WebGLState:",P)}}function te(P){return f[P]!==void 0?f[P]:i.getParameter(P)}function j(P,J){f[P]!==J&&(i.pixelStorei(P,J),f[P]=J)}function re(P){Y.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),Y.copy(P))}function ue(P){ce.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),ce.copy(P))}function Z(P,J){let q=l.get(J);q===void 0&&(q=new WeakMap,l.set(J,q));let ae=q.get(P);ae===void 0&&(ae=i.getUniformBlockIndex(J,P.name),i.uniformBlockBinding(J,ae,ae),q.set(P,ae))}function $(P,J,q){let ie=l.get(J).get(P);c[ie]!==q&&(i.bindBufferBase(i.UNIFORM_BUFFER,ie,q),c[ie]=q)}function oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},Q=null,ee={},h={},c={},d=new WeakMap,g=[],v=null,m=!1,p=null,M=null,A=null,S=null,T=null,E=null,_=null,b=new Ve(0,0,0),D=0,I=!1,L=null,k=null,V=null,C=null,R=null,Y.set(0,0,i.canvas.width,i.canvas.height),ce.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:me,disable:De,bindFramebuffer:ht,drawBuffers:Ce,useProgram:Ke,setBlending:Et,setMaterial:pt,setFlipSided:Ot,setCullFace:lt,setLineWidth:mn,setPolygonOffset:yt,setScissorTest:Yt,activeTexture:Zt,bindTexture:$t,unbindTexture:F,compressedTexImage2D:Jt,compressedTexImage3D:ot,texImage2D:x,texImage3D:z,pixelStorei:j,getParameter:te,updateUBOMapping:Z,uniformBlockBinding:$,texStorage2D:Le,texStorage3D:w,texSubImage2D:at,texSubImage3D:fe,compressedTexSubImage2D:mt,compressedTexSubImage3D:Te,scissor:re,viewport:ue,reset:oe}}function Au(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ye,u=new WeakMap,f=new Set,h,d=new WeakMap,g=new Set,v=new FinalizationRegistry(w=>g.delete(w)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(w,x){return m?new OffscreenCanvas(w,x):_r("canvas")}function M(w,x,z){let te=1,j=Le(w);if((j.width>z||j.height>z)&&(te=z/Math.max(j.width,j.height)),te<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let re=Math.floor(te*j.width),ue=Math.floor(te*j.height);h===void 0&&(h=p(re,ue));let Z=x?p(re,ue):h;return Z.width=re,Z.height=ue,Z.getContext("2d").drawImage(w,0,0,re,ue),Re("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+re+"x"+ue+")."),Z}else return"data"in w&&Re("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),w;return w}function A(w){return w.generateMipmaps}function S(w){i.generateMipmap(w)}function T(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(w,x,z,te,j,re=!1){if(w!==null){if(i[w]!==void 0)return i[w];Re("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ue;te&&(ue=e.get("EXT_texture_norm16"),ue||Re("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=x;if(x===i.RED&&(z===i.FLOAT&&(Z=i.R32F),z===i.HALF_FLOAT&&(Z=i.R16F),z===i.UNSIGNED_BYTE&&(Z=i.R8),z===i.UNSIGNED_SHORT&&ue&&(Z=ue.R16_EXT),z===i.SHORT&&ue&&(Z=ue.R16_SNORM_EXT)),x===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.R8UI),z===i.UNSIGNED_SHORT&&(Z=i.R16UI),z===i.UNSIGNED_INT&&(Z=i.R32UI),z===i.BYTE&&(Z=i.R8I),z===i.SHORT&&(Z=i.R16I),z===i.INT&&(Z=i.R32I)),x===i.RG&&(z===i.FLOAT&&(Z=i.RG32F),z===i.HALF_FLOAT&&(Z=i.RG16F),z===i.UNSIGNED_BYTE&&(Z=i.RG8),z===i.UNSIGNED_SHORT&&ue&&(Z=ue.RG16_EXT),z===i.SHORT&&ue&&(Z=ue.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RG8UI),z===i.UNSIGNED_SHORT&&(Z=i.RG16UI),z===i.UNSIGNED_INT&&(Z=i.RG32UI),z===i.BYTE&&(Z=i.RG8I),z===i.SHORT&&(Z=i.RG16I),z===i.INT&&(Z=i.RG32I)),x===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),z===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),z===i.UNSIGNED_INT&&(Z=i.RGB32UI),z===i.BYTE&&(Z=i.RGB8I),z===i.SHORT&&(Z=i.RGB16I),z===i.INT&&(Z=i.RGB32I)),x===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),z===i.UNSIGNED_INT&&(Z=i.RGBA32UI),z===i.BYTE&&(Z=i.RGBA8I),z===i.SHORT&&(Z=i.RGBA16I),z===i.INT&&(Z=i.RGBA32I)),x===i.RGB&&(z===i.UNSIGNED_SHORT&&ue&&(Z=ue.RGB16_EXT),z===i.SHORT&&ue&&(Z=ue.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),x===i.RGBA){let $=re?mr:Ge.getTransfer(j);z===i.FLOAT&&(Z=i.RGBA32F),z===i.HALF_FLOAT&&(Z=i.RGBA16F),z===i.UNSIGNED_BYTE&&(Z=$===Je?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&ue&&(Z=ue.RGBA16_EXT),z===i.SHORT&&ue&&(Z=ue.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function _(w,x){let z;return w?x===null||x===fn||x===vi?z=i.DEPTH24_STENCIL8:x===en?z=i.DEPTH32F_STENCIL8:x===Zi&&(z=i.DEPTH24_STENCIL8,Re("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===fn||x===vi?z=i.DEPTH_COMPONENT24:x===en?z=i.DEPTH_COMPONENT32F:x===Zi&&(z=i.DEPTH_COMPONENT16),z}function b(w,x){return A(w)===!0||w.isFramebufferTexture&&w.minFilter!==bt&&w.minFilter!==Ft?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function D(w){let x=new WeakRef(w);n.get(w).__ref=x,g.add(x),v.register(w,x,x)}function I(w){let x=n.get(w).__ref;x!==void 0&&(g.delete(x),v.unregister(x))}function L(w){V(w.target)}function k(w){C(w.target)}function V(w){w.removeEventListener("dispose",L),I(w),U(w),w.isVideoTexture&&u.delete(w),w.isHTMLTexture&&f.delete(w)}function C(w){w.removeEventListener("dispose",k),I(w),K(w)}function R(){for(let w of g){let x=w.deref();x!==void 0&&(x.isRenderTarget===!0?C(x):V(x))}g.clear(),f.clear()}function U(w){let x=n.get(w);if(x.__webglInit===void 0)return;let z=w.source,te=d.get(z);if(te){let j=te[x.__cacheKey];j.usedTimes--,j.usedTimes===0&&O(w),Object.keys(te).length===0&&d.delete(z)}n.remove(w)}function O(w){let x=n.get(w);i.deleteTexture(x.__webglTexture);let z=w.source,te=d.get(z);delete te[x.__cacheKey],o.memory.textures--}function K(w){let x=n.get(w);x.__depthDisposeCallback&&x.__depthDisposeCallback();let z=w.depthTexture;if(z&&z.renderTarget===w&&V(z),w.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(x.__webglFramebuffer[j]))for(let re=0;re<x.__webglFramebuffer[j].length;re++)i.deleteFramebuffer(x.__webglFramebuffer[j][re]);else i.deleteFramebuffer(x.__webglFramebuffer[j]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[j])}else{if(Array.isArray(x.__webglFramebuffer))for(let j=0;j<x.__webglFramebuffer.length;j++)i.deleteFramebuffer(x.__webglFramebuffer[j]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let j=0;j<x.__webglColorRenderbuffer.length;j++)x.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[j]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let te=w.textures;for(let j=0,re=te.length;j<re;j++){let ue=n.get(te[j]);ue.__webglTexture&&(i.deleteTexture(ue.__webglTexture),o.memory.textures--),n.remove(te[j])}n.remove(w)}let H=0;function Q(){H=0}function ee(){return H}function _e(w){H=w}function Ee(){let w=H;return w>=r.maxTextures&&Re("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+r.maxTextures),H+=1,w}function Y(w){let x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.mipmapsAutoUpdate),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function ce(w,x){let z=n.get(w);if(w.isVideoTexture&&mt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&z.__version!==w.version){let te=w.image;if(te===null)Re("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Re("WebGLRenderer: Texture marked for update but image is incomplete");else{pt(z,w,x);return}}else w.isExternalTexture&&(z.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+x)}function ye(w,x){let z=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){pt(z,w,x);return}else w.isExternalTexture&&(z.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+x)}function Ae(w,x){let z=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){pt(z,w,x);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+x)}function me(w,x){let z=n.get(w);if(w.version>0&&z.__version!==w.version){Ot(z,w,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+x)}let De={[ks]:i.REPEAT,[_n]:i.CLAMP_TO_EDGE,[Gs]:i.MIRRORED_REPEAT},ht={[bt]:i.NEAREST,[x2]:i.NEAREST_MIPMAP_NEAREST,[Fr]:i.NEAREST_MIPMAP_LINEAR,[Ft]:i.LINEAR,[mo]:i.LINEAR_MIPMAP_NEAREST,[Gn]:i.LINEAR_MIPMAP_LINEAR},Ce={[S2]:i.NEVER,[S0]:i.ALWAYS,[b2]:i.LESS,[v0]:i.LEQUAL,[E2]:i.EQUAL,[M0]:i.GEQUAL,[w2]:i.GREATER,[A2]:i.NOTEQUAL};function Ke(w,x){if(x.type===en&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===Ft||x.magFilter===mo||x.magFilter===Fr||x.magFilter===Gn||x.minFilter===Ft||x.minFilter===mo||x.minFilter===Fr||x.minFilter===Gn)&&Re("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,De[x.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,De[x.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,De[x.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,ht[x.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,ht[x.minFilter]),x.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Ce[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===bt||x.minFilter!==Fr&&x.minFilter!==Gn||x.type===en&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function et(w,x){let z=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",L),D(x));let te=x.source,j=d.get(te);j===void 0&&(j={},d.set(te,j));let re=Y(x);if(re!==w.__cacheKey){j[re]===void 0&&(j[re]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),j[re].usedTimes++;let ue=j[w.__cacheKey];ue!==void 0&&(j[w.__cacheKey].usedTimes--,ue.usedTimes===0&&O(x)),w.__cacheKey=re,w.__webglTexture=j[re].texture}return z}function Be(w,x,z){return Math.floor(Math.floor(w/z)/x)}function Et(w,x,z,te){let re=w.updateRanges;if(re.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,z,te,x.data);else{re.sort((P,J)=>P.start-J.start);let ue=0;for(let P=1;P<re.length;P++){let J=re[ue],q=re[P],ae=J.start+J.count,ie=Be(q.start,x.width,4),se=Be(J.start,x.width,4);q.start<=ae+1&&ie===se&&Be(q.start+q.count-1,x.width,4)===ie?J.count=Math.max(J.count,q.start+q.count-J.start):(++ue,re[ue]=q)}re.length=ue+1;let Z=t.getParameter(i.UNPACK_ROW_LENGTH),$=t.getParameter(i.UNPACK_SKIP_PIXELS),oe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let P=0,J=re.length;P<J;P++){let q=re[P],ae=Math.floor(q.start/4),ie=Math.ceil(q.count/4),se=ae%x.width,be=Math.floor(ae/x.width),Ue=ie,ne=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,se),t.pixelStorei(i.UNPACK_SKIP_ROWS,be),t.texSubImage2D(i.TEXTURE_2D,0,se,be,Ue,ne,z,te,x.data)}w.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Z),t.pixelStorei(i.UNPACK_SKIP_PIXELS,$),t.pixelStorei(i.UNPACK_SKIP_ROWS,oe)}}function pt(w,x,z){let te=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(te=i.TEXTURE_3D);let j=et(w,x),re=x.source;t.bindTexture(te,w.__webglTexture,i.TEXTURE0+z);let ue=n.get(re);if(re.version!==ue.__version||j===!0){if(t.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let ne=Ge.getPrimaries(Ge.workingColorSpace),we=x.colorSpace===Hn?null:Ge.getPrimaries(x.colorSpace),Fe=x.colorSpace===Hn||ne===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let $=M(x.image,!1,r.maxTextureSize);$=Te(x,$);let oe=s.convert(x.format,x.colorSpace),P=s.convert(x.type),J=E(x.internalFormat,oe,P,x.normalized,x.colorSpace,x.isVideoTexture);Ke(te,x);let q,ae=x.mipmaps,ie=x.isVideoTexture!==!0,se=ue.__version===void 0||j===!0,be=re.dataReady,Ue=b(x,$);if(x.isDepthTexture)J=_(x.format===Vn,x.type),se&&(ie?t.texStorage2D(i.TEXTURE_2D,1,J,$.width,$.height):t.texImage2D(i.TEXTURE_2D,0,J,$.width,$.height,0,oe,P,null));else if(x.isDataTexture)if(ae.length>0){ie&&se&&t.texStorage2D(i.TEXTURE_2D,Ue,J,ae[0].width,ae[0].height);for(let ne=0,we=ae.length;ne<we;ne++)q=ae[ne],ie?be&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,q.width,q.height,oe,P,q.data):t.texImage2D(i.TEXTURE_2D,ne,J,q.width,q.height,0,oe,P,q.data);x.generateMipmaps=!1}else ie?(se&&t.texStorage2D(i.TEXTURE_2D,Ue,J,$.width,$.height),be&&Et(x,$,oe,P)):t.texImage2D(i.TEXTURE_2D,0,J,$.width,$.height,0,oe,P,$.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ie&&se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,J,ae[0].width,ae[0].height,$.depth);for(let ne=0,we=ae.length;ne<we;ne++)if(q=ae[ne],x.format!==pn)if(oe!==null)if(ie){if(be)if(x.layerUpdates.size>0){let Fe=C0(q.width,q.height,x.format,x.type);for(let de of x.layerUpdates){let Qe=q.data.subarray(de*Fe/q.data.BYTES_PER_ELEMENT,(de+1)*Fe/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,de,q.width,q.height,1,oe,Qe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,q.width,q.height,$.depth,oe,q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,J,q.width,q.height,$.depth,0,q.data,0,0);else Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,q.width,q.height,$.depth,oe,P,q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,J,q.width,q.height,$.depth,0,oe,P,q.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{ie&&se&&t.texStorage2D(i.TEXTURE_2D,Ue,J,ae[0].width,ae[0].height);for(let ne=0,we=ae.length;ne<we;ne++)q=ae[ne],x.format!==pn?oe!==null?ie?be&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,q.width,q.height,oe,q.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,J,q.width,q.height,0,q.data):Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?be&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,q.width,q.height,oe,P,q.data):t.texImage2D(i.TEXTURE_2D,ne,J,q.width,q.height,0,oe,P,q.data)}else if(x.isDataArrayTexture)if(ie){if(se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,J,$.width,$.height,$.depth),be)if(x.layerUpdates.size>0){let ne=C0($.width,$.height,x.format,x.type);for(let we of x.layerUpdates){let Fe=$.data.subarray(we*ne/$.data.BYTES_PER_ELEMENT,(we+1)*ne/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,we,$.width,$.height,1,oe,P,Fe)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,oe,P,$.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,J,$.width,$.height,$.depth,0,oe,P,$.data);else if(x.isData3DTexture)ie?(se&&t.texStorage3D(i.TEXTURE_3D,Ue,J,$.width,$.height,$.depth),be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,oe,P,$.data)):t.texImage3D(i.TEXTURE_3D,0,J,$.width,$.height,$.depth,0,oe,P,$.data);else if(x.isFramebufferTexture){if(se)if(ie)t.texStorage2D(i.TEXTURE_2D,Ue,J,$.width,$.height);else{let ne=$.width,we=$.height;for(let Fe=0;Fe<Ue;Fe++)t.texImage2D(i.TEXTURE_2D,Fe,J,ne,we,0,oe,P,null),ne>>=1,we>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in i){let ne=i.canvas;if(ne.hasAttribute("layoutsubtree")||ne.setAttribute("layoutsubtree","true"),$.parentNode!==ne){ne.appendChild($),f.add(x),ne.onpaint=we=>{let Fe=we.changedElements;for(let de of f)Fe.includes(de.image)&&(de.needsUpdate=!0)},ne.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,$);else{let Fe=i.RGBA,de=i.RGBA,Qe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Fe,de,Qe,$)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ae.length>0){if(ie&&se){let ne=Le(ae[0]);t.texStorage2D(i.TEXTURE_2D,Ue,J,ne.width,ne.height)}for(let ne=0,we=ae.length;ne<we;ne++)q=ae[ne],ie?be&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,oe,P,q):t.texImage2D(i.TEXTURE_2D,ne,J,oe,P,q);x.generateMipmaps=!1}else if(ie){if(se){let ne=Le($);t.texStorage2D(i.TEXTURE_2D,Ue,J,ne.width,ne.height)}be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,oe,P,$)}else t.texImage2D(i.TEXTURE_2D,0,J,oe,P,$);A(x)&&x.mipmapsAutoUpdate===!0&&S(te),ue.__version=re.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function Ot(w,x,z){if(x.image.length!==6)return;let te=et(w,x),j=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+z);let re=n.get(j);if(j.version!==re.__version||te===!0){t.activeTexture(i.TEXTURE0+z);let ue=Ge.getPrimaries(Ge.workingColorSpace),Z=x.colorSpace===Hn?null:Ge.getPrimaries(x.colorSpace),$=x.colorSpace===Hn||ue===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let oe=x.isCompressedTexture||x.image[0].isCompressedTexture,P=x.image[0]&&x.image[0].isDataTexture,J=[];for(let de=0;de<6;de++)!oe&&!P?J[de]=M(x.image[de],!0,r.maxCubemapSize):J[de]=P?x.image[de].image:x.image[de],J[de]=Te(x,J[de]);let q=J[0],ae=s.convert(x.format,x.colorSpace),ie=s.convert(x.type),se=E(x.internalFormat,ae,ie,x.normalized,x.colorSpace),be=x.isVideoTexture!==!0,Ue=re.__version===void 0||te===!0,ne=j.dataReady,we=b(x,q);Ke(i.TEXTURE_CUBE_MAP,x);let Fe;if(x.isDepthTexture){if(se=_(x.format===Vn,x.type),Ue)if(be)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,se,q.width,q.height);else for(let de=0;de<6;de++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,se,q.width,q.height,0,ae,ie,null)}else if(oe){be&&Ue&&t.texStorage2D(i.TEXTURE_CUBE_MAP,we,se,q.width,q.height);for(let de=0;de<6;de++){Fe=J[de].mipmaps;for(let Qe=0;Qe<Fe.length;Qe++){let vt=Fe[Qe];x.format!==pn?ae!==null?be?ne&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Qe,0,0,vt.width,vt.height,ae,vt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Qe,se,vt.width,vt.height,0,vt.data):Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):be?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Qe,0,0,vt.width,vt.height,ae,ie,vt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Qe,se,vt.width,vt.height,0,ae,ie,vt.data)}}}else{if(Fe=x.mipmaps,be&&Ue){Fe.length>0&&we++;let de=Le(J[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,we,se,de.width,de.height)}for(let de=0;de<6;de++)if(P){be?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,J[de].width,J[de].height,ae,ie,J[de].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,se,J[de].width,J[de].height,0,ae,ie,J[de].data);for(let Qe=0;Qe<Fe.length;Qe++){let qn=Fe[Qe].image[de].image;be?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Qe+1,0,0,qn.width,qn.height,ae,ie,qn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Qe+1,se,qn.width,qn.height,0,ae,ie,qn.data)}}else{be?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,ae,ie,J[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,se,ae,ie,J[de]);for(let Qe=0;Qe<Fe.length;Qe++){let vt=Fe[Qe];be?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Qe+1,0,0,ae,ie,vt.image[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Qe+1,se,ae,ie,vt.image[de])}}}A(x)&&x.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),re.__version=j.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function lt(w,x,z,te,j,re){let ue=s.convert(z.format,z.colorSpace),Z=s.convert(z.type),$=E(z.internalFormat,ue,Z,z.normalized,z.colorSpace),oe=n.get(x),P=n.get(z);if(P.__renderTarget=x,!oe.__hasExternalTextures){let J=Math.max(1,x.width>>re),q=Math.max(1,x.height>>re);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,re,$,J,q,x.depth,0,ue,Z,null):t.texImage2D(j,re,$,J,q,0,ue,Z,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),fe(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,j,P.__webglTexture,0,at(x)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,j,P.__webglTexture,re),t.bindFramebuffer(i.FRAMEBUFFER,null)}function mn(w,x,z){if(i.bindRenderbuffer(i.RENDERBUFFER,w),x.depthBuffer){let te=x.depthTexture,j=te&&te.isDepthTexture?te.type:null,re=_(x.stencilBuffer,j),ue=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;fe(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at(x),re,x.width,x.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,at(x),re,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,re,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,w)}else{let te=x.textures;for(let j=0;j<te.length;j++){let re=te[j],ue=s.convert(re.format,re.colorSpace),Z=s.convert(re.type),$=E(re.internalFormat,ue,Z,re.normalized,re.colorSpace);fe(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at(x),$,x.width,x.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,at(x),$,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,$,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function yt(w,x,z){let te=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(x.depthTexture);j.__renderTarget=x;let re=te?x.depthTexture.image[0]:x.depthTexture.image;(!j.__webglTexture||re.width!==x.width||re.height!==x.height)&&(re.width=x.width,re.height=x.height,x.depthTexture.needsUpdate=!0),te?me(x.depthTexture,0):ce(x.depthTexture,0);let ue=j.__webglTexture,Z=at(x),$=te?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,oe=x.depthTexture.format===Vn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Bn)fe(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,$,ue,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,oe,$,ue,0);else if(x.depthTexture.format===Vn)fe(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,$,ue,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,oe,$,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Yt(w){let x=n.get(w),z=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){let te=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),te){let j=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,te.removeEventListener("dispose",j)};te.addEventListener("dispose",j),x.__depthDisposeCallback=j}x.__boundDepthTexture=te}if(w.depthTexture&&!x.__autoAllocateDepthBuffer)if(z)for(let te=0;te<6;te++)yt(x.__webglFramebuffer[te],w,te);else w.texture.mipmaps.length>0?yt(x.__webglFramebuffer[0],w,0):yt(x.__webglFramebuffer,w,0);else if(z){x.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[te]),x.__webglDepthbuffer[te]===void 0)x.__webglDepthbuffer[te]=i.createRenderbuffer(),mn(x.__webglDepthbuffer[te],w,!1);else{let j=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=x.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,re)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),mn(x.__webglDepthbuffer,w,!1);else{let j=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,re)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Zt(w,x,z){let te=n.get(w);x!==void 0&&lt(te.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Yt(w)}function $t(w){let x=w.texture,z=n.get(w),te=n.get(x);w.addEventListener("dispose",k),D(w);let j=w.textures,re=w.isWebGLCubeRenderTarget===!0,ue=j.length>1;if(ue||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=x.version,o.memory.textures++),re){z.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(x.mipmaps.length>0){z.__webglFramebuffer[Z]=[];for(let $=0;$<x.mipmaps.length;$++)z.__webglFramebuffer[Z][$]=i.createFramebuffer()}else z.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(x.mipmaps.length>0){z.__webglFramebuffer=[];for(let Z=0;Z<x.mipmaps.length;Z++)z.__webglFramebuffer[Z]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(ue)for(let Z=0,$=j.length;Z<$;Z++){let oe=n.get(j[Z]);oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&fe(w)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Z=0;Z<j.length;Z++){let $=j[Z];z.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[Z]);let oe=s.convert($.format,$.colorSpace),P=s.convert($.type),J=E($.internalFormat,oe,P,$.normalized,$.colorSpace,w.isXRRenderTarget===!0),q=at(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,J,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,z.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),mn(z.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(re){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),Ke(i.TEXTURE_CUBE_MAP,x);for(let Z=0;Z<6;Z++)if(x.mipmaps.length>0)for(let $=0;$<x.mipmaps.length;$++)lt(z.__webglFramebuffer[Z][$],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,$);else lt(z.__webglFramebuffer[Z],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);A(x)?S(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(ue){for(let Z=0,$=j.length;Z<$;Z++){let oe=j[Z],P=n.get(oe),J=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(J=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,P.__webglTexture),Ke(J,oe),lt(z.__webglFramebuffer,w,oe,i.COLOR_ATTACHMENT0+Z,J,0),A(oe)&&S(J)}t.unbindTexture()}else{let Z=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Z=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,te.__webglTexture),Ke(Z,x),x.mipmaps.length>0)for(let $=0;$<x.mipmaps.length;$++)lt(z.__webglFramebuffer[$],w,x,i.COLOR_ATTACHMENT0,Z,$);else lt(z.__webglFramebuffer,w,x,i.COLOR_ATTACHMENT0,Z,0);A(x)?S(Z):x.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&Yt(w)}function F(w){let x=w.textures;for(let z=0,te=x.length;z<te;z++){let j=x[z];if(A(j)&&j.mipmapsAutoUpdate===!0){let re=T(w),ue=n.get(j).__webglTexture;t.bindTexture(re,ue),S(re),t.unbindTexture()}}}let Jt=[];function ot(w){if(w.samples>0){if(fe(w)===!1){let x=w.textures,z=w.width,te=w.height,j=i.COLOR_BUFFER_BIT,re=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=n.get(w),Z=x.length>1;if(Z)for(let oe=0;oe<x.length;oe++)t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let oe=0;oe<x.length;oe++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ue.__webglColorRenderbuffer[oe]);let P=n.get(x[oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,P,0)}i.blitFramebuffer(0,0,z,te,0,0,z,te,j,i.NEAREST),c===!0&&(Jt.length=0,Jt.push(i.COLOR_ATTACHMENT0+oe),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&Jt.push(re),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Jt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let oe=0;oe<x.length;oe++){t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,ue.__webglColorRenderbuffer[oe]);let P=n.get(x[oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,P,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&c){let x=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function at(w){return Math.min(r.maxSamples,w.samples)}function fe(w){let x=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function mt(w){let x=o.render.frame;u.get(w)!==x&&(u.set(w,x),w.update())}function Te(w,x){let z=w.colorSpace,te=w.format,j=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||z!==pr&&z!==Hn&&(Ge.getTransfer(z)===Je?(te!==pn||j!==Xt)&&Re("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Pe("WebGLTextures: Unsupported texture color space:",z)),x}function Le(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=Ee,this.resetTextureUnits=Q,this.getTextureUnits=ee,this.setTextureUnits=_e,this.setTexture2D=ce,this.setTexture2DArray=ye,this.setTexture3D=Ae,this.setTextureCube=me,this.rebindTextures=Zt,this.setupRenderTarget=$t,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=fe,this.dispose=R}function Tu(i,e){function t(n,r=Hn){let s,o=Ge.getTransfer(r);if(n===Xt)return i.UNSIGNED_BYTE;if(n===_o)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===m0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===g0)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===d0)return i.BYTE;if(n===p0)return i.SHORT;if(n===Zi)return i.UNSIGNED_SHORT;if(n===go)return i.INT;if(n===fn)return i.UNSIGNED_INT;if(n===en)return i.FLOAT;if(n===dn)return i.HALF_FLOAT;if(n===_0)return i.ALPHA;if(n===x0)return i.RGB;if(n===pn)return i.RGBA;if(n===Bn)return i.DEPTH_COMPONENT;if(n===Vn)return i.DEPTH_STENCIL;if(n===yo)return i.RED;if(n===vo)return i.RED_INTEGER;if(n===ai)return i.RG;if(n===Mo)return i.RG_INTEGER;if(n===So)return i.RGBA_INTEGER;if(n===Ur||n===Or||n===Br||n===zr)if(o===Je)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ur)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Or)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Br)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===zr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ur)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Or)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Br)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===zr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bo||n===Eo||n===wo||n===Ao)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===bo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Eo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ao)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===To||n===Ro||n===Co||n===Po||n===Io||n===kr||n===Lo)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===To||n===Ro)return o===Je?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Co)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Po)return s.COMPRESSED_R11_EAC;if(n===Io)return s.COMPRESSED_SIGNED_R11_EAC;if(n===kr)return s.COMPRESSED_RG11_EAC;if(n===Lo)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===No||n===Do||n===Fo||n===Uo||n===Oo||n===Bo||n===zo||n===ko||n===Go||n===Vo||n===Ho||n===Wo||n===Xo||n===qo)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===No)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Do)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fo)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Uo)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oo)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Bo)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zo)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ko)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Go)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vo)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ho)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wo)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xo)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qo)return o===Je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yo||n===Zo||n===$o)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Yo)return o===Je?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$o)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jo||n===Ko||n===Gr||n===Qo)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Jo)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ko)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Gr)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Ru=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cu=`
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

}`,B0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Pr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Mn({vertexShader:Ru,fragmentShader:Cu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ut(new Ir(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},z0=class extends xn{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,h=null,d=null,g=null,v=typeof XRWebGLBinding<"u",m=new B0,p={},M=t.getContextAttributes(),A=null,S=null,T=[],E=[],_=new Ye,b=null,D=null,I=new Dt;I.viewport=new ut;let L=new Dt;L.viewport=new ut;let k=[I,L],V=new ho,C=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ce=T[Y];return ce===void 0&&(ce=new Gi,T[Y]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(Y){let ce=T[Y];return ce===void 0&&(ce=new Gi,T[Y]=ce),ce.getGripSpace()},this.getHand=function(Y){let ce=T[Y];return ce===void 0&&(ce=new Gi,T[Y]=ce),ce.getHandSpace()};function U(Y){let ce=E.indexOf(Y.inputSource);if(ce===-1)return;let ye=T[ce];ye!==void 0&&(ye.update(Y.inputSource,Y.frame,l||o),ye.dispatchEvent({type:Y.type,data:Y.inputSource}))}function O(){r.removeEventListener("select",U),r.removeEventListener("selectstart",U),r.removeEventListener("selectend",U),r.removeEventListener("squeeze",U),r.removeEventListener("squeezestart",U),r.removeEventListener("squeezeend",U),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",K);for(let Y=0;Y<T.length;Y++){let ce=E[Y];ce!==null&&(E[Y]=null,T[Y].disconnect(ce))}C=null,R=null,m.reset();for(let Y in p)delete p[Y];if(e.setRenderTarget(A),d=null,h=null,f=null,r=null,S=null,Ee.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(_.width,_.height,!1),D!==null){let Y=D.camera;Y.fov=D.fov,Y.zoom=D.zoom,Y.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&Re("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&Re("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(A=e.getRenderTarget(),r.addEventListener("select",U),r.addEventListener("selectstart",U),r.addEventListener("selectend",U),r.addEventListener("squeeze",U),r.addEventListener("squeezestart",U),r.addEventListener("squeezeend",U),r.addEventListener("end",O),r.addEventListener("inputsourceschange",K),M.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Ae=null,me=null;M.depth&&(me=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=M.stencil?Vn:Bn,Ae=M.stencil?vi:fn);let De={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(De),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new Vt(h.textureWidth,h.textureHeight,{format:pn,type:Xt,depthTexture:new kn(h.textureWidth,h.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ye={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,ye),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new Vt(d.framebufferWidth,d.framebufferHeight,{format:pn,type:Xt,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),Ee.setContext(r),Ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(Y){for(let ce=0;ce<Y.removed.length;ce++){let ye=Y.removed[ce],Ae=E.indexOf(ye);Ae>=0&&(E[Ae]=null,T[Ae].disconnect(ye))}for(let ce=0;ce<Y.added.length;ce++){let ye=Y.added[ce],Ae=E.indexOf(ye);if(Ae===-1){for(let De=0;De<T.length;De++)if(De>=E.length){E.push(ye),Ae=De;break}else if(E[De]===null){E[De]=ye,Ae=De;break}if(Ae===-1)break}let me=T[Ae];me&&me.connect(ye)}}function H(Y,ce){ce===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ce.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let ce=Y.near,ye=Y.far;m.texture!==null&&(m.depthNear>0&&(ce=m.depthNear),m.depthFar>0&&(ye=m.depthFar)),V.near=L.near=I.near=ce,V.far=L.far=I.far=ye,(C!==V.near||R!==V.far)&&(r.updateRenderState({depthNear:V.near,depthFar:V.far}),C=V.near,R=V.far),V.layers.mask=Y.layers.mask|6,I.layers.mask=V.layers.mask&-5,L.layers.mask=V.layers.mask&-3;let Ae=Y.parent,me=V.cameras;H(V,Ae);for(let De=0;De<me.length;De++)H(me[De],Ae);V.projectionMatrix.copy(I.projectionMatrix),V.projectionMatrixInverse.copy(I.projectionMatrixInverse),D===null&&Y.isPerspectiveCamera&&(D={camera:Y,fov:Y.fov,zoom:Y.zoom}),Q(Y,V,Ae)};function Q(Y,ce,ye){ye===null?Y.matrix.copy(ce.matrixWorld):(Y.matrix.copy(ye.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ce.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ce.projectionMatrix),Y.projectionMatrixInverse.copy(ce.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Hs*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(Y){c=Y,h!==null&&(h.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(V)},this.getCameraTexture=function(Y){return p[Y]};let ee=null;function _e(Y,ce){if(u=ce.getViewerPose(l||o),g=ce,u!==null){let ye=u.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let Ae=!1;ye.length!==V.cameras.length&&(V.cameras.length=0,Ae=!0);for(let Ce=0;Ce<ye.length;Ce++){let Ke=ye[Ce],et=null;if(d!==null)et=d.getViewport(Ke);else{let Et=f.getViewSubImage(h,Ke);et=Et.viewport,Ce===0&&(e.setRenderTargetTextures(S,Et.colorTexture,Et.depthStencilTexture),e.setRenderTarget(S))}let Be=k[Ce];Be===void 0&&(Be=new Dt,Be.layers.enable(Ce),Be.viewport=new ut,k[Ce]=Be),Be.matrix.fromArray(Ke.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(Ke.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(et.x,et.y,et.width,et.height),Ce===0&&(V.matrix.copy(Be.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Ae===!0&&V.cameras.push(Be)}let me=r.enabledFeatures;if(me&&me.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let Ce=f.getDepthInformation(ye[0]);Ce&&Ce.isValid&&Ce.texture&&m.init(Ce,r.renderState)}if(me&&me.includes("camera-access")&&v){e.state.unbindTexture(),f=n.getBinding();for(let Ce=0;Ce<ye.length;Ce++){let Ke=ye[Ce].camera;if(Ke){let et=p[Ke];et||(et=new Pr,p[Ke]=et);let Be=f.getCameraImage(Ke);et.sourceTexture=Be}}}}for(let ye=0;ye<T.length;ye++){let Ae=E[ye],me=T[ye];Ae!==null&&me!==void 0&&me.update(Ae,ce,l||o)}ee&&ee(Y,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),g=null}let Ee=new rl;Ee.setAnimationLoop(_e),this.setAnimationLoop=function(Y){ee=Y},this.dispose=function(){}}},Pu=new je,pl=new Ie;pl.set(-1,0,0,0,1,0,0,0,1);function Iu(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,A0(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,M,A,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(m,p):p.isMeshLambertMaterial?(s(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(m,p),f(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(m,p),h(m,p),p.isMeshPhysicalMaterial&&d(m,p,S)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,M,A):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===At&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===At&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=e.get(p),A=M.envMap,S=M.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(Pu.makeRotationFromEuler(S)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(pl),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,A){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=A*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===At&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Lu(i,e,t,n){let r={},s={};function o(M,A){let S=A.program;n.uniformBlockBinding(M,S,r[M.id])}function a(M,A){let S=r[M.id];S===void 0&&(g(M),S=c(M),r[M.id]=S,M.addEventListener("dispose",m));let T=A.program;n.updateUBOMapping(M,T);let E=e.render.frame;s[M.id]!==E&&(l(M),s[M.id]=E)}function c(M){let A=i.createBuffer(),S=M.__size,T=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,S,T),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function l(M){let A=r[M.id],S=M.uniforms,T=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let E=0,_=S.length;E<_;E++){let b=S[E];if(Array.isArray(b))for(let D=0,I=b.length;D<I;D++)u(b[D],E,D,T);else u(b,E,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,A,S,T){if(h(M,A,S,T)===!0){let E=M.__offset,_=M.value;if(Array.isArray(_)){let b=0;for(let D=0;D<_.length;D++){let I=_[D],L=v(I,!0);f(I,M.__data,b),b+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,M.__data)}}function f(M,A,S){typeof M=="number"||typeof M=="boolean"?A[S]=M:M.isMatrix3?(A[S]=M.elements[0],A[S+1]=M.elements[1],A[S+2]=M.elements[2],A[S+3]=0,A[S+4]=M.elements[3],A[S+5]=M.elements[4],A[S+6]=M.elements[5],A[S+7]=0,A[S+8]=M.elements[6],A[S+9]=M.elements[7],A[S+10]=M.elements[8],A[S+11]=0):ArrayBuffer.isView(M)?A.set(M.subarray(0,A.length-S),S):M.toArray(A,S)}function h(M,A,S,T){let E=M.value,_=A+"_"+S;if(Array.isArray(E)){T[_]===void 0&&(T[_]=[]);let b=T[_],D=!1;for(let I=0;I<E.length;I++)d(E[I],b,I)===!0&&(D=!0);return D}return d(E,T,_)}function d(M,A,S){if(A[S]===void 0)return typeof M=="number"||typeof M=="boolean"?A[S]=M:ArrayBuffer.isView(M)?A[S]=M.slice():A[S]=M.clone(),!0;{let T=A[S];if(typeof M=="number"||typeof M=="boolean"){if(T!==M)return A[S]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(T.equals(M)===!1)return T.copy(M),!0}}return!1}function g(M){let A=M.uniforms,S=0,T=16;for(let _=0,b=A.length;_<b;_++){let D=Array.isArray(A[_])?A[_]:[A[_]];for(let I=0,L=D.length;I<L;I++){let k=D[I],V=Array.isArray(k.value)?k.value:[k.value],C=Array.isArray(A[_])||Array.isArray(k.value),R=S;for(let O=0,K=V.length;O<K;O++){let H=V[O],Q=v(H,C),ee=S%T,_e=ee%Q.boundary,Ee=ee+_e;S+=_e,Ee!==0&&T-Ee<Q.storage&&(S+=T-Ee),O===0&&(R=S),S+=Q.storage}let U=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new U((S-R)/Float32Array.BYTES_PER_ELEMENT),k.__offset=R}}let E=S%T;return E>0&&(S+=T-E),M.__size=S,M.__cache={},this}function v(M,A){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=16,S.storage=48):M.isMatrix4?(S.boundary=16,S.storage=64):M.isTexture?Re("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(S.boundary=16,S.storage=M.byteLength):Re("WebGLRenderer: Unsupported uniform value type.",M),A===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(M){let A=M.target;A.removeEventListener("dispose",m),i.deleteBuffer(r[A.id]),delete r[A.id],delete s[A.id]}function p(){for(let M in r)i.deleteBuffer(r[M]);r={},s={}}return{bind:o,update:a,dispose:p}}var Nu=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),En=null;function Du(){return En===null&&(En=new Er(Nu,16,16,ai,dn),En.name="DFG_LUT",En.minFilter=Ft,En.magFilter=Ft,En.wrapS=_n,En.wrapT=_n,En.generateMipmaps=!1,En.needsUpdate=!0),En}var na=class{constructor(e={}){let{canvas:t=R2(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Xt}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let v=d,m=new Set([So,Mo,vo]),p=new Set([Xt,fn,Zi,vi,_o,xo]),M=new Uint32Array(4),A=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},T=null,E=null,_=[],b=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,L=!1,k=null,V=null,C=null,R=null;this._outputColorSpace=Gt;let U=0,O=0,K=null,H=-1,Q=null,ee=new ut,_e=new ut,Ee=null,Y=new Ve(0),ce=0,ye=t.width,Ae=t.height,me=1,De=null,ht=null,Ce=new ut(0,0,ye,Ae),Ke=new ut(0,0,ye,Ae),et=!1,Be=new mi,Et=new Ys,pt=!1,Ot=!1,lt=new je,mn=new W,yt=new ut,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Zt=!1;function $t(){return K===null?me:1}let F=n;function Jt(y,N){return t.getContext(y,N)}let ot,at,fe,mt,Te,Le,w,x,z,te,j,re,ue,Z,$,oe,P,J,q,ae,ie,se,be;try{let y={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",we,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",de,!1),F===null){let N="webgl2";if(F=Jt(N,y),F===null)throw Jt(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ue()}catch(y){throw t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",de,!1),Pe("WebGLRenderer: "+y.message),y}function Ue(){ot=new X3(F),ot.init(),ie=new Tu(F,ot),at=new D3(F,ot,e,ie),fe=new wu(F,ot),at.reversedDepthBuffer&&h&&fe.buffers.depth.setReversed(!0),V=F.createFramebuffer(),C=F.createFramebuffer(),R=F.createFramebuffer(),mt=new Z3(F),Te=new hu,Le=new Au(F,ot,fe,Te,at,ie,mt),w=new W3(I),x=new Jc(F),se=new L3(F,x),z=new q3(F,x,mt,se),te=new J3(F,z,x,se,mt),J=new $3(F,at,Le),$=new F3(Te),j=new uu(I,w,ot,at,se,$),re=new Iu(I,Te),ue=new du,Z=new yu(ot),P=new I3(I,w,fe,te,g,c),oe=new Eu(I,te,at),be=new Lu(F,mt,at,fe),q=new N3(F,ot,mt),ae=new Y3(F,ot,mt),mt.programs=j.programs,I.capabilities=at,I.extensions=ot,I.properties=Te,I.renderLists=ue,I.shadowMap=oe,I.state=fe,I.info=mt}v!==Xt&&(D=new Q3(v,t.width,t.height,a,r,s));let ne=new z0(I,F);this.xr=ne,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let y=ot.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=ot.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(y){y!==void 0&&(me=y,this.setSize(ye,Ae,!1))},this.getSize=function(y){return y.set(ye,Ae)},this.setSize=function(y,N,X=!0){if(ne.isPresenting){Re("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=y,Ae=N,t.width=Math.floor(y*me),t.height=Math.floor(N*me),X===!0&&(t.style.width=y+"px",t.style.height=N+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,y,N)},this.getDrawingBufferSize=function(y){return y.set(ye*me,Ae*me).floor()},this.setDrawingBufferSize=function(y,N,X){ye=y,Ae=N,me=X,t.width=Math.floor(y*X),t.height=Math.floor(N*X),this.setViewport(0,0,y,N)},this.setEffects=function(y){if(v===Xt){Pe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let N=0;N<y.length;N++)if(y[N].isOutputPass===!0){Re("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(ee)},this.getViewport=function(y){return y.copy(Ce)},this.setViewport=function(y,N,X,B){y.isVector4?Ce.set(y.x,y.y,y.z,y.w):Ce.set(y,N,X,B),fe.viewport(ee.copy(Ce).multiplyScalar($t()).round())},this.getScissor=function(y){return y.copy(Ke)},this.setScissor=function(y,N,X,B){y.isVector4?Ke.set(y.x,y.y,y.z,y.w):Ke.set(y,N,X,B),fe.scissor(_e.copy(Ke).multiplyScalar($t()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(y){fe.setScissorTest(et=y)},this.setOpaqueSort=function(y){De=y},this.setTransparentSort=function(y){ht=y},this.getClearColor=function(y){return y.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(y=!0,N=!0,X=!0){let B=0;if(y){let G=!1;if(K!==null){let he=K.texture.format;G=m.has(he)}if(G){let he=K.texture.type,xe=p.has(he),le=P.getClearColor(),ge=P.getClearAlpha(),Se=le.r,Ne=le.g,ze=le.b;xe?(M[0]=Se,M[1]=Ne,M[2]=ze,M[3]=ge,F.clearBufferuiv(F.COLOR,0,M)):(A[0]=Se,A[1]=Ne,A[2]=ze,A[3]=ge,F.clearBufferiv(F.COLOR,0,A))}else B|=F.COLOR_BUFFER_BIT}N&&(B|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(B|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&F.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),k=y},this.dispose=function(){t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",de,!1),P.dispose(),ue.dispose(),Z.dispose(),Le.dispose(),Te.dispose(),w.dispose(),te.dispose(),z.dispose(),se.dispose(),be.dispose(),j.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",f1),ne.removeEventListener("sessionend",d1),li.stop()};function we(y){y.preventDefault(),E0("WebGLRenderer: Context Lost."),L=!0}function Fe(){E0("WebGLRenderer: Context Restored."),L=!1;let y=mt.autoReset,N=oe.enabled,X=oe.autoUpdate,B=oe.needsUpdate,G=oe.type;Ue(),mt.autoReset=y,oe.enabled=N,oe.autoUpdate=X,oe.needsUpdate=B,oe.type=G}function de(y){Pe("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Qe(y){let N=y.target;N.removeEventListener("dispose",Qe),vt(N)}function vt(y){qn(y),Te.remove(y)}function qn(y){let N=Te.get(y).programs;N!==void 0&&(N.forEach(function(X){j.releaseProgram(X)}),y.isShaderMaterial&&j.releaseShaderCache(y))}this.renderBufferDirect=function(y,N,X,B,G,he){N===null&&(N=Yt);let xe=G.isMesh&&G.matrixWorld.determinantAffine()<0,le=lc(y,N,X,B,G);fe.setMaterial(B,xe);let ge=X.index,Se=1;if(B.wireframe===!0){if(ge=z.getWireframeAttribute(X),ge===void 0)return;Se=2}let Ne=X.drawRange,ze=X.attributes.position,ve=Ne.start*Se,ke=(Ne.start+Ne.count)*Se;he!==null&&(ve=Math.max(ve,he.start*Se),ke=Math.min(ke,(he.start+he.count)*Se)),ge!==null?(ve=Math.max(ve,0),ke=Math.min(ke,ge.count)):ze!=null&&(ve=Math.max(ve,0),ke=Math.min(ke,ze.count));let ft=ke-ve;if(ft<0||ft===1/0)return;se.setup(G,B,le,X,ge);let it,tt=q;if(ge!==null&&(it=x.get(ge),tt=ae,tt.setIndex(it)),G.isMesh)B.wireframe===!0?(fe.setLineWidth(B.wireframeLinewidth*$t()),tt.setMode(F.LINES)):tt.setMode(F.TRIANGLES);else if(G.isLine){let Tt=B.linewidth;Tt===void 0&&(Tt=1),fe.setLineWidth(Tt*$t()),G.isLineSegments?tt.setMode(F.LINES):G.isLineLoop?tt.setMode(F.LINE_LOOP):tt.setMode(F.LINE_STRIP)}else G.isPoints?tt.setMode(F.POINTS):G.isSprite&&tt.setMode(F.TRIANGLES);if(G.isBatchedMesh)if(ot.get("WEBGL_multi_draw"))tt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Tt=G._multiDrawStarts,Me=G._multiDrawCounts,Nt=G._multiDrawCount,Ze=ge?x.get(ge).bytesPerElement:1,ci=Te.get(B).currentProgram.getUniforms();for(let Rt=0;Rt<Nt;Rt++)ci.setValue(F,"_gl_DrawID",Rt),tt.render(Tt[Rt]/Ze,Me[Rt])}else if(G.isInstancedMesh)tt.renderInstances(ve,ft,G.count);else if(X.isInstancedBufferGeometry){let Tt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Me=Math.min(X.instanceCount,Tt);tt.renderInstances(ve,ft,Me)}else tt.render(ve,ft)};function h1(y,N,X,B){k!==null&&y.isNodeMaterial&&k.setObject(B,y),pt===!0&&$.setState(y,X,!1),y.transparent===!0&&y.side===Sn&&y.forceSinglePass===!1?(y.side=At,y.needsUpdate=!0,rr(y,N,B),y.side=oi,y.needsUpdate=!0,rr(y,N,B),y.side=Sn):rr(y,N,B)}this.compile=function(y,N,X=null){X===null&&(X=y),k!==null&&k.renderStart(y,N,X),E=Z.get(X),E.init(N),b.push(E),X.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(E.pushLight(G),G.castShadow&&E.pushShadow(G))}),y!==X&&y.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(E.pushLight(G),G.castShadow&&E.pushShadow(G))}),E.setupLights(),k!==null&&k.updateLights(E.state.lightsArray),Ot=this.localClippingEnabled,pt=$.init(this.clippingPlanes,Ot),pt===!0&&$.setGlobalState(this.clippingPlanes,N),k!==null&&oe.render(E.state.shadowsArray,X,N);let B=new Set;return y.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let he=G.material;if(he)if(Array.isArray(he))for(let xe=0;xe<he.length;xe++){let le=he[xe];h1(le,X,N,G),B.add(le)}else h1(he,X,N,G),B.add(he)}),E=b.pop(),k!==null&&k.renderEnd(),B},this.compileAsync=function(y,N,X=null){let B=this.compile(y,N,X);return new Promise(G=>{function he(){if(B.forEach(function(xe){let ge=Te.get(xe).currentProgram;(ge===void 0||ge.isReady())&&B.delete(xe)}),B.size===0){G(y);return}setTimeout(he,10)}ot.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let Sa=null;function oc(y){Sa&&Sa(y)}function f1(){li.stop()}function d1(){li.start()}let li=new rl;li.setAnimationLoop(oc),typeof self<"u"&&li.setContext(self),this.setAnimationLoop=function(y){Sa=y,ne.setAnimationLoop(y),y===null?li.stop():li.start()},ne.addEventListener("sessionstart",f1),ne.addEventListener("sessionend",d1),this.render=function(y,N){if(N!==void 0&&N.isCamera!==!0){Pe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;k!==null&&k.renderStart(y,N);let X=ne.enabled===!0&&ne.isPresenting===!0,B=D!==null&&(K===null||X)&&D.begin(I,K);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(N),N=ne.getCamera()),y.isScene===!0&&y.onBeforeRender(I,y,N,K),E=Z.get(y,b.length),E.init(N),E.state.textureUnits=Le.getTextureUnits(),b.push(E),lt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Et.setFromArrayCamera(N):Be.setFromProjectionMatrix(lt,Qt,N.reversedDepth),Ot=this.localClippingEnabled,pt=$.init(this.clippingPlanes,Ot),T=ue.get(y,_.length),T.init(),_.push(T),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){let xe=I.xr.getDepthSensingMesh();xe!==null&&ba(xe,N,-1/0,I.sortObjects)}ba(y,N,0,I.sortObjects),T.finish(),k!==null&&k.updateLights(E.state.lightsArray),I.sortObjects===!0&&T.sort(De,ht),Zt=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,Zt&&P.addToRenderList(T,y),this.info.autoReset===!0&&this.info.reset(),pt===!0&&$.beginShadows();let G=E.state.shadowsArray;if(oe.render(G,y,N),pt===!0&&$.endShadows(),(B&&D.hasRenderPass())===!1){let xe=T.opaque,le=T.transmissive;if(E.setupLights(),N.isArrayCamera){let ge=N.cameras;if(le.length>0)for(let Se=0,Ne=ge.length;Se<Ne;Se++){let ze=ge[Se];m1(xe,le,y,ze)}Zt&&P.render(y);for(let Se=0,Ne=ge.length;Se<Ne;Se++){let ze=ge[Se];p1(T,y,ze,ze.viewport)}}else le.length>0&&m1(xe,le,y,N),Zt&&P.render(y),p1(T,y,N)}K!==null&&O===0&&(Le.updateMultisampleRenderTarget(K),Le.updateRenderTargetMipmap(K)),B&&D.end(I),y.isScene===!0&&y.onAfterRender(I,y,N),se.resetDefaultState(),H=-1,Q=null,b.pop(),b.length>0?(E=b[b.length-1],Le.setTextureUnits(E.state.textureUnits),pt===!0&&$.setGlobalState(I.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,k!==null&&k.renderEnd()};function ba(y,N,X,B){if(y.visible===!1)return;if(y.layers.test(N.layers)){if(y.isGroup)X=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(N);else if(y.isLight)E.pushLight(y),y.castShadow&&E.pushShadow(y);else if(y.isSprite){let xe=N.isArrayCamera?Et:Be;if(!y.frustumCulled||y.intersectsFrustum(xe)){B&&yt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(lt);let le=te.update(y),ge=y.material;ge.visible&&T.push(y,le,ge,X,yt.z,null,N)}}else if(y.isMesh||y.isLine||y.isPoints){let xe=N.isArrayCamera?Et:Be;if(!y.frustumCulled||y.intersectsFrustum(xe)){let le=te.update(y),ge=y.material;if(B&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),yt.copy(y.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),yt.copy(le.boundingSphere.center)),yt.applyMatrix4(y.matrixWorld).applyMatrix4(lt)),Array.isArray(ge)){let Se=le.groups;for(let Ne=0,ze=Se.length;Ne<ze;Ne++){let ve=Se[Ne],ke=ge[ve.materialIndex];ke&&ke.visible&&T.push(y,le,ke,X,yt.z,ve,N)}}else ge.visible&&T.push(y,le,ge,X,yt.z,null,N)}}}let he=y.children;for(let xe=0,le=he.length;xe<le;xe++)ba(he[xe],N,X,B)}function p1(y,N,X,B){let{opaque:G,transmissive:he,transparent:xe}=y;E.setupLightsView(X),pt===!0&&$.setGlobalState(I.clippingPlanes,X),B&&fe.viewport(ee.copy(B)),G.length>0&&os(G,N,X),he.length>0&&os(he,N,X),xe.length>0&&os(xe,N,X),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function m1(y,N,X,B){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[B.id]===void 0){let ve=ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[B.id]=new Vt(1,1,{generateMipmaps:!0,type:ve?dn:Xt,minFilter:Gn,samples:Math.max(4,at.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ge.workingColorSpace})}let he=E.state.transmissionRenderTarget[B.id],xe=B.viewport||ee;he.setSize(xe.z*I.transmissionResolutionScale,xe.w*I.transmissionResolutionScale);let le=I.getRenderTarget(),ge=I.getActiveCubeFace(),Se=I.getActiveMipmapLevel();I.setRenderTarget(he),I.getClearColor(Y),ce=I.getClearAlpha(),ce<1&&I.setClearColor(16777215,.5),I.clear(),Zt&&P.render(X);let Ne=I.toneMapping;I.toneMapping=bn;let ze=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),E.setupLightsView(B),pt===!0&&$.setGlobalState(I.clippingPlanes,B),os(y,X,B),Le.updateMultisampleRenderTarget(he),Le.updateRenderTargetMipmap(he),ot.has("WEBGL_multisampled_render_to_texture")===!1){let ve=!1;for(let ke=0,ft=N.length;ke<ft;ke++){let it=N[ke],{object:tt,geometry:Tt,material:Me,group:Nt}=it;if(Me.side===Sn&&tt.layers.test(B.layers)){let Ze=Me.side;Me.side=At,Me.needsUpdate=!0,g1(tt,X,B,Tt,Me,Nt),Me.side=Ze,Me.needsUpdate=!0,ve=!0}}ve===!0&&(Le.updateMultisampleRenderTarget(he),Le.updateRenderTargetMipmap(he))}I.setRenderTarget(le,ge,Se),I.setClearColor(Y,ce),ze!==void 0&&(B.viewport=ze),I.toneMapping=Ne}function os(y,N,X){let B=N.isScene===!0?N.overrideMaterial:null;for(let G=0,he=y.length;G<he;G++){let xe=y[G],{object:le,geometry:ge,group:Se}=xe,Ne=xe.material;Ne.allowOverride===!0&&B!==null&&(Ne=B),le.layers.test(X.layers)&&g1(le,N,X,ge,Ne,Se)}}function g1(y,N,X,B,G,he){k!==null&&G.isNodeMaterial&&k.setObject(y,G),y.onBeforeRender(I,N,X,B,G,he),y.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),G.onBeforeRender(I,N,X,B,y,he),G.transparent===!0&&G.side===Sn&&G.forceSinglePass===!1?(G.side=At,G.needsUpdate=!0,I.renderBufferDirect(X,N,B,G,y,he),G.side=oi,G.needsUpdate=!0,I.renderBufferDirect(X,N,B,G,y,he),G.side=Sn):I.renderBufferDirect(X,N,B,G,y,he),y.onAfterRender(I,N,X,B,G,he)}function _1(y){let N=0;for(let X of y)X.texture!==null&&N++;return N}function rr(y,N,X){N.isScene!==!0&&(N=Yt);let B=Te.get(y),G=E.state.lights,he=E.state.shadowsArray,xe=G.state.version,le=j.getParameters(y,G.state,he,N,X,E.state.lightProbeGridArray),ge=j.getProgramCacheKey(le),Se=B.programs;B.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?N.environment:null,B.fog=N.fog;let Ne=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;B.envMap=w.get(y.envMap||B.environment,Ne),B.envMapRotation=B.environment!==null&&y.envMap===null?N.environmentRotation:y.envMapRotation,Se===void 0&&(y.addEventListener("dispose",Qe),Se=new Map,B.programs=Se,B.programVariants=new Map);let ze=Se.get(ge);if(ze!==void 0){if(B.currentProgram===ze&&B.lightsStateVersion===xe)return y1(y,le),ze}else le.uniforms=j.getUniforms(y),k!==null&&y.isNodeMaterial&&k.build(y,X,le),y.onBeforeCompile(le,I),ze=j.acquireProgram(le,ge),Se.set(ge,ze),B.uniforms=le.uniforms;let ve=B.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(ve.clippingPlanes=$.uniform),y1(y,le),B.needsLights=uc(y),B.lightsStateVersion=xe,B.needsLights&&(ve.ambientLightColor.value=G.state.ambient,ve.lightProbe.value=G.state.probe,ve.sunLights.value=G.state.sun,ve.sunLightShadows.value=G.state.sunShadow,ve.directionalLights.value=G.state.directional,ve.directionalLightShadows.value=G.state.directionalShadow,ve.spotLights.value=G.state.spot,ve.spotLightShadows.value=G.state.spotShadow,ve.rectAreaLights.value=G.state.rectArea,ve.ltc_1.value=G.state.rectAreaLTC1,ve.ltc_2.value=G.state.rectAreaLTC2,ve.pointLights.value=G.state.point,ve.pointLightShadows.value=G.state.pointShadow,ve.hemisphereLights.value=G.state.hemi,ve.sunShadowMatrix.value=G.state.sunShadowMatrix,ve.sunShadowCascade.value=G.state.sunShadowCascade,ve.directionalShadowMatrix.value=G.state.directionalShadowMatrix,ve.spotLightMatrix.value=G.state.spotLightMatrix,ve.spotLightMap.value=G.state.spotLightMap,ve.pointShadowMatrix.value=G.state.pointShadowMatrix),B.numLightProbeGrids=_1(E.state.lightProbeGridArray),B.currentProgram=ze,B.uniformsList=null,ze}function ac(y,N,X,B,G){let he=Te.get(y),xe=he.currentProgram.id+","+B+","+G,le=he.programVariants.get(xe);return le===void 0?(le=rr(y,N,X),he.programVariants.set(xe,le)):(he.currentProgram=le,he.uniformsList=null,he.outputColorSpace=B,he.toneMapping=G),le}function x1(y){if(y.uniformsList===null){let N=y.currentProgram.getUniforms();y.uniformsList=$i.seqWithValue(N.seq,y.uniforms)}return y.uniformsList}function y1(y,N){let X=Te.get(y);X.outputColorSpace=N.outputColorSpace,X.batching=N.batching,X.batchingColor=N.batchingColor,X.instancing=N.instancing,X.instancingColor=N.instancingColor,X.instancingMorph=N.instancingMorph,X.skinning=N.skinning,X.morphTargets=N.morphTargets,X.morphNormals=N.morphNormals,X.morphColors=N.morphColors,X.morphTargetsCount=N.morphTargetsCount,X.numClippingPlanes=N.numClippingPlanes,X.numIntersection=N.numClipIntersection,X.vertexAlphas=N.vertexAlphas,X.vertexTangents=N.vertexTangents,X.toneMapping=N.toneMapping}function lc(y,N,X,B,G){N.isScene!==!0&&(N=Yt),Le.resetTextureUnits();let he=N.fog,xe=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?N.environment:null,le=K===null?I.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Ge.workingColorSpace,ge=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Se=w.get(B.envMap||xe,ge),Ne=B.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ze=!!X.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),ve=!!X.morphAttributes.position,ke=!!X.morphAttributes.normal,ft=!!X.morphAttributes.color,it=bn;B.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(it=I.toneMapping);let tt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Tt=tt!==void 0?tt.length:0,Me=Te.get(B),Nt=E.state.lights;if(pt===!0&&(Ot===!0||y!==Q)){let ct=y===Q&&B.id===H;$.setState(B,y,ct)}let Ze=!1,ci=!1;B.version===Me.__version?Me.needsLights&&Me.lightsStateVersion!==Nt.state.version||G.isBatchedMesh&&Me.batching===!1||!G.isBatchedMesh&&Me.batching===!0||G.isBatchedMesh&&Me.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Me.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Me.instancing===!1||!G.isInstancedMesh&&Me.instancing===!0||G.isSkinnedMesh&&Me.skinning===!1||!G.isSkinnedMesh&&Me.skinning===!0||G.isInstancedMesh&&Me.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Me.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Me.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Me.instancingMorph===!1&&G.morphTexture!==null||Me.envMap!==Se||B.fog===!0&&Me.fog!==he||Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==$.numPlanes||Me.numIntersection!==$.numIntersection)||Me.vertexAlphas!==Ne||Me.vertexTangents!==ze||Me.morphTargets!==ve||Me.morphNormals!==ke||Me.morphColors!==ft||Me.morphTargetsCount!==Tt||Me.numLightProbeGrids!==_1(E.state.lightProbeGridArray)?Ze=!0:(Me.outputColorSpace!==le||Me.toneMapping!==it)&&(ci=!0):(Ze=!0,Me.__version=B.version);let Rt=Me.currentProgram;(Ze===!0||ci===!0)&&(Rt=ci===!0?ac(B,N,G,le,it):rr(B,N,G),k&&B.isNodeMaterial&&k.onUpdateProgram(B,Rt,Me));let as=!1,Yn=!1,ui=!1,We=Rt.getUniforms(),wt=Me.uniforms;if(fe.useProgram(Rt.program)&&(as=!0,Yn=!0,ui=!0),B.id!==H&&(H=B.id,Yn=!0),as||Q!==y){fe.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),We.setValue(F,"projectionMatrix",y.projectionMatrix),We.setValue(F,"viewMatrix",y.matrixWorldInverse);let Mt=We.map.cameraPosition;Mt!==void 0&&Mt.setValue(F,mn.setFromMatrixPosition(y.matrixWorld)),at.logarithmicDepthBuffer&&We.setValue(F,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&We.setValue(F,"isOrthographic",y.isOrthographicCamera===!0),Q!==y&&(Q=y,Yn=!0,ui=!0)}if(Me.needsLights&&(Nt.state.sunShadowMap.length>0&&We.setValue(F,"sunShadowMap",Nt.state.sunShadowMap,Le),Nt.state.directionalShadowMap.length>0&&We.setValue(F,"directionalShadowMap",Nt.state.directionalShadowMap,Le),Nt.state.spotShadowMap.length>0&&We.setValue(F,"spotShadowMap",Nt.state.spotShadowMap,Le),Nt.state.pointShadowMap.length>0&&We.setValue(F,"pointShadowMap",Nt.state.pointShadowMap,Le)),G.isSkinnedMesh){We.setOptional(F,G,"bindMatrix"),We.setOptional(F,G,"bindMatrixInverse");let ct=G.skeleton;ct&&(ct.boneTexture===null&&ct.computeBoneTexture(),We.setValue(F,"boneTexture",ct.boneTexture,Le))}G.isBatchedMesh&&(We.setOptional(F,G,"batchingTexture"),We.setValue(F,"batchingTexture",G._matricesTexture,Le),We.setOptional(F,G,"batchingIdTexture"),We.setValue(F,"batchingIdTexture",G._indirectTexture,Le),We.setOptional(F,G,"batchingColorTexture"),G._colorsTexture!==null&&We.setValue(F,"batchingColorTexture",G._colorsTexture,Le));let on=X.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&J.update(G,X,Rt),(Yn||Me.receiveShadow!==G.receiveShadow)&&(Me.receiveShadow=G.receiveShadow,We.setValue(F,"receiveShadow",G.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&N.environment!==null&&(wt.envMapIntensity.value=N.environmentIntensity),wt.dfgLUT!==void 0&&(wt.dfgLUT.value=Du()),Yn){if(We.setValue(F,"toneMappingExposure",I.toneMappingExposure),Me.needsLights&&cc(wt,ui),he&&B.fog===!0&&re.refreshFogUniforms(wt,he),re.refreshMaterialUniforms(wt,B,me,Ae,E.state.transmissionRenderTarget[y.id]),Me.needsLights&&Me.numLightProbeGrids>0){let ct=S,Mt=0;for(let Pn of E.state.lightProbeGridArray)Pn.texture!==null&&(ct.textures[Mt]=Pn.texture,ct.min[Mt]=Pn.boundingBox.min,ct.max[Mt]=Pn.boundingBox.max,ct.resolution[Mt]=Pn.resolution,Mt++);for(let Pn in ct)ct[Pn].length=Mt;wt.probesSH.value=ct.textures,wt.probesMin.value=ct.min,wt.probesMax.value=ct.max,wt.probesResolution.value=ct.resolution}$i.upload(F,x1(Me),wt,Le)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&($i.upload(F,x1(Me),wt,Le),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&We.setValue(F,"center",G.center),We.setValue(F,"modelViewMatrix",G.modelViewMatrix),We.setValue(F,"normalMatrix",G.normalMatrix),We.setValue(F,"modelMatrix",G.matrixWorld),B.uniformsGroups!==void 0){let ct=B.uniformsGroups;for(let Mt=0,Pn=ct.length;Mt<Pn;Mt++){let M1=ct[Mt];be.update(M1,Rt),be.bind(M1,Rt)}}return Rt}function cc(y,N){y.ambientLightColor.needsUpdate=N,y.lightProbe.needsUpdate=N,y.sunLights.needsUpdate=N,y.sunLightShadows.needsUpdate=N,y.directionalLights.needsUpdate=N,y.directionalLightShadows.needsUpdate=N,y.pointLights.needsUpdate=N,y.pointLightShadows.needsUpdate=N,y.spotLights.needsUpdate=N,y.spotLightShadows.needsUpdate=N,y.rectAreaLights.needsUpdate=N,y.hemisphereLights.needsUpdate=N}function uc(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(y,N,X){let B=Te.get(y);B.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Te.get(y.texture).__webglTexture=N,Te.get(y.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:X,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,N){let X=Te.get(y);X.__webglFramebuffer=N,X.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(y,N=0,X=0){K=y,U=N,O=X;let B=null,G=!1,he=!1;if(y){let le=Te.get(y);if(le.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(F.FRAMEBUFFER,le.__webglFramebuffer),ee.copy(y.viewport),_e.copy(y.scissor),Ee=y.scissorTest,fe.viewport(ee),fe.scissor(_e),fe.setScissorTest(Ee),H=-1;return}else if(le.__webglFramebuffer===void 0)Le.setupRenderTarget(y);else if(le.__hasExternalTextures)Le.rebindTextures(y,Te.get(y.texture).__webglTexture,Te.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Ne=y.depthTexture;if(le.__boundDepthTexture!==Ne){if(Ne!==null&&Te.has(Ne)&&(y.width!==Ne.image.width||y.height!==Ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Le.setupDepthRenderbuffer(y)}}let ge=y.texture;(ge.isData3DTexture||ge.isDataArrayTexture||ge.isCompressedArrayTexture)&&(he=!0);let Se=Te.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Se[N])?B=Se[N][X]:B=Se[N],G=!0):y.samples>0&&Le.useMultisampledRTT(y)===!1?B=Te.get(y).__webglMultisampledFramebuffer:Array.isArray(Se)?B=Se[X]:B=Se,ee.copy(y.viewport),_e.copy(y.scissor),Ee=y.scissorTest}else ee.copy(Ce).multiplyScalar(me).floor(),_e.copy(Ke).multiplyScalar(me).floor(),Ee=et;if(X!==0&&(B=V),fe.bindFramebuffer(F.FRAMEBUFFER,B)&&fe.drawBuffers(y,B),fe.viewport(ee),fe.scissor(_e),fe.setScissorTest(Ee),G){let le=Te.get(y.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,le.__webglTexture,X)}else if(he){let le=N;for(let ge=0;ge<y.textures.length;ge++){let Se=Te.get(y.textures[ge]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+ge,Se.__webglTexture,X,le)}}else if(y!==null&&X!==0){let le=Te.get(y.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,le.__webglTexture,X)}H=-1};function v1(y){let N=Te.get(y);return(N.__readFormat!==y.format||N.__readType!==y.type)&&(N.__readFormat=y.format,N.__readType=y.type,N.__formatReadable=at.textureFormatReadable(y.format),N.__typeReadable=at.textureTypeReadable(y.type)),N}this.readRenderTargetPixels=function(y,N,X,B,G,he,xe,le=0){if(!(y&&y.isWebGLRenderTarget)){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=Te.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&xe!==void 0&&(ge=ge[xe],Array.isArray(ge)&&(ge=ge[0])),ge){fe.bindFramebuffer(F.FRAMEBUFFER,ge);try{let Se=y.textures[le],Ne=Se.format,ze=Se.type;y.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+le);let ve=v1(Se);if(ve.__formatReadable===!1){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ve.__typeReadable===!1){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=y.width-B&&X>=0&&X<=y.height-G&&F.readPixels(N,X,B,G,ie.convert(Ne),ie.convert(ze),he)}finally{let Se=K!==null?Te.get(K).__webglFramebuffer:null;fe.bindFramebuffer(F.FRAMEBUFFER,Se)}}},this.readRenderTargetPixelsAsync=async function(y,N,X,B,G,he,xe,le=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=Te.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&xe!==void 0&&(ge=ge[xe],Array.isArray(ge)&&(ge=ge[0])),ge)if(N>=0&&N<=y.width-B&&X>=0&&X<=y.height-G){fe.bindFramebuffer(F.FRAMEBUFFER,ge);let Se=y.textures[le],Ne=Se.format,ze=Se.type;y.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+le);let ve=v1(Se);if(ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ke=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ke),F.bufferData(F.PIXEL_PACK_BUFFER,he.byteLength,F.STREAM_READ),F.readPixels(N,X,B,G,ie.convert(Ne),ie.convert(ze),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let ft=K!==null?Te.get(K).__webglFramebuffer:null;fe.bindFramebuffer(F.FRAMEBUFFER,ft);let it=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await P2(F,it,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ke),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,he),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ke),F.deleteSync(it),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,N=null,X=0){let B=Math.pow(2,-X),G=Math.floor(y.image.width*B),he=Math.floor(y.image.height*B),xe=N!==null?N.x:0,le=N!==null?N.y:0;Le.setTexture2D(y,0),F.copyTexSubImage2D(F.TEXTURE_2D,X,0,0,xe,le,G,he),fe.unbindTexture()},this.copyTextureToTexture=function(y,N,X=null,B=null,G=0,he=0){let xe,le,ge,Se,Ne,ze,ve,ke,ft,it=y.isCompressedTexture?y.mipmaps[he]:y.image;if(X!==null)xe=X.max.x-X.min.x,le=X.max.y-X.min.y,ge=X.isBox3?X.max.z-X.min.z:1,Se=X.min.x,Ne=X.min.y,ze=X.isBox3?X.min.z:0;else{let We=Math.pow(2,-G);xe=Math.floor(it.width*We),le=Math.floor(it.height*We),y.isDataArrayTexture?ge=it.depth:y.isData3DTexture?ge=Math.floor(it.depth*We):ge=1,Se=0,Ne=0,ze=0}B!==null?(ve=B.x,ke=B.y,ft=B.z):(ve=0,ke=0,ft=0);let tt=ie.convert(N.format),Tt=ie.convert(N.type),Me;N.isData3DTexture?(Le.setTexture3D(N,0),Me=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Le.setTexture2DArray(N,0),Me=F.TEXTURE_2D_ARRAY):(Le.setTexture2D(N,0),Me=F.TEXTURE_2D),fe.activeTexture(F.TEXTURE0),fe.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),fe.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),fe.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);let Nt=fe.getParameter(F.UNPACK_ROW_LENGTH),Ze=fe.getParameter(F.UNPACK_IMAGE_HEIGHT),ci=fe.getParameter(F.UNPACK_SKIP_PIXELS),Rt=fe.getParameter(F.UNPACK_SKIP_ROWS),as=fe.getParameter(F.UNPACK_SKIP_IMAGES);fe.pixelStorei(F.UNPACK_ROW_LENGTH,it.width),fe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,it.height),fe.pixelStorei(F.UNPACK_SKIP_PIXELS,Se),fe.pixelStorei(F.UNPACK_SKIP_ROWS,Ne),fe.pixelStorei(F.UNPACK_SKIP_IMAGES,ze);let Yn=y.isDataArrayTexture||y.isData3DTexture,ui=N.isDataArrayTexture||N.isData3DTexture;if(y.isDepthTexture){let We=Te.get(y),wt=Te.get(N),on=Te.get(We.__renderTarget),ct=Te.get(wt.__renderTarget);fe.bindFramebuffer(F.READ_FRAMEBUFFER,on.__webglFramebuffer),fe.bindFramebuffer(F.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let Mt=0;Mt<ge;Mt++)Yn&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Te.get(y).__webglTexture,G,ze+Mt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Te.get(N).__webglTexture,he,ft+Mt)),F.blitFramebuffer(Se,Ne,Se+xe,Ne+le,ve,ke,ve+xe,ke+le,F.DEPTH_BUFFER_BIT,F.NEAREST);fe.bindFramebuffer(F.READ_FRAMEBUFFER,null),fe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(G!==0||y.isRenderTargetTexture||Te.has(y)){let We=Te.get(y),wt=Te.get(N);fe.bindFramebuffer(F.READ_FRAMEBUFFER,C),fe.bindFramebuffer(F.DRAW_FRAMEBUFFER,R);for(let on=0;on<ge;on++)Yn?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,We.__webglTexture,G,ze+on):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,We.__webglTexture,G),ui?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,wt.__webglTexture,he,ft+on):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,wt.__webglTexture,he),G!==0?F.blitFramebuffer(Se,Ne,Se+xe,Ne+le,ve,ke,ve+xe,ke+le,F.COLOR_BUFFER_BIT,F.NEAREST):ui?F.copyTexSubImage3D(Me,he,ve,ke,ft+on,Se,Ne,xe,le):F.copyTexSubImage2D(Me,he,ve,ke,Se,Ne,xe,le);fe.bindFramebuffer(F.READ_FRAMEBUFFER,null),fe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ui?y.isDataTexture||y.isData3DTexture?F.texSubImage3D(Me,he,ve,ke,ft,xe,le,ge,tt,Tt,it.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(Me,he,ve,ke,ft,xe,le,ge,tt,it.data):F.texSubImage3D(Me,he,ve,ke,ft,xe,le,ge,tt,Tt,it):y.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,he,ve,ke,xe,le,tt,Tt,it.data):y.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,he,ve,ke,it.width,it.height,tt,it.data):F.texSubImage2D(F.TEXTURE_2D,he,ve,ke,xe,le,tt,Tt,it);fe.pixelStorei(F.UNPACK_ROW_LENGTH,Nt),fe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ze),fe.pixelStorei(F.UNPACK_SKIP_PIXELS,ci),fe.pixelStorei(F.UNPACK_SKIP_ROWS,Rt),fe.pixelStorei(F.UNPACK_SKIP_IMAGES,as),he===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&F.generateMipmap(Me),fe.unbindTexture()},this.initRenderTarget=function(y){Te.get(y).__webglFramebuffer===void 0&&Le.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Le.setTextureCube(y,0):y.isData3DTexture?Le.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Le.setTexture2DArray(y,0):Le.setTexture2D(y,0),fe.unbindTexture()},this.resetState=function(){U=0,O=0,K=null,fe.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ge._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ge._getUnpackColorSpace()}};function sa(i,e){return i==null||e==null?NaN:i<e?-1:i>e?1:i>=e?0:NaN}function Fu(i,e){return i==null||e==null?NaN:e<i?-1:e>i?1:e>=i?0:NaN}function ml(i){let e,t,n;i.length!==2?(e=sa,t=(a,c)=>sa(i(a),c),n=(a,c)=>i(a)-c):(e=i===sa||i===Fu?i:Uu,t=i,n=i);function r(a,c,l=0,u=a.length){if(l<u){if(e(c,c)!==0)return u;do{let f=l+u>>>1;t(a[f],c)<0?l=f+1:u=f}while(l<u)}return l}function s(a,c,l=0,u=a.length){if(l<u){if(e(c,c)!==0)return u;do{let f=l+u>>>1;t(a[f],c)<=0?l=f+1:u=f}while(l<u)}return l}function o(a,c,l=0,u=a.length){let f=r(a,c,l,u-1);return f>l&&n(a[f-1],c)>-n(a[f],c)?f-1:f}return{left:r,center:o,right:s}}function Uu(){return 0}function Ou(i){return i===null?NaN:+i}var gl=ml(sa),vf=gl.right,Mf=gl.left,Sf=ml(Ou).center;var bf=_l(xl),Ef=_l(Bu);function _l(i){return function(e,t,n=t){if(!((t=+t)>=0))throw new RangeError("invalid rx");if(!((n=+n)>=0))throw new RangeError("invalid ry");let{data:r,width:s,height:o}=e;if(!((s=Math.floor(s))>=0))throw new RangeError("invalid width");if(!((o=Math.floor(o!==void 0?o:r.length/s))>=0))throw new RangeError("invalid height");if(!s||!o||!t&&!n)return e;let a=t&&i(t),c=n&&i(n),l=r.slice();return a&&c?(Ki(a,l,r,s,o),Ki(a,r,l,s,o),Ki(a,l,r,s,o),Qi(c,r,l,s,o),Qi(c,l,r,s,o),Qi(c,r,l,s,o)):a?(Ki(a,r,l,s,o),Ki(a,l,r,s,o),Ki(a,r,l,s,o)):c&&(Qi(c,r,l,s,o),Qi(c,l,r,s,o),Qi(c,r,l,s,o)),e}}function Ki(i,e,t,n,r){for(let s=0,o=n*r;s<o;)i(e,t,s,s+=n,1)}function Qi(i,e,t,n,r){for(let s=0,o=n*r;s<n;++s)i(e,t,s,s+o,n)}function Bu(i){let e=xl(i);return(t,n,r,s,o)=>{r<<=2,s<<=2,o<<=2,e(t,n,r+0,s+0,o),e(t,n,r+1,s+1,o),e(t,n,r+2,s+2,o),e(t,n,r+3,s+3,o)}}function xl(i){let e=Math.floor(i);if(e===i)return zu(i);let t=i-e,n=2*i+1;return(r,s,o,a,c)=>{if(!((a-=c)>=o))return;let l=e*s[o],u=c*e,f=u+c;for(let h=o,d=o+u;h<d;h+=c)l+=s[Math.min(a,h)];for(let h=o,d=a;h<=d;h+=c)l+=s[Math.min(a,h+u)],r[h]=(l+t*(s[Math.max(o,h-f)]+s[Math.min(a,h+f)]))/n,l-=s[Math.max(o,h-u)]}}function zu(i){let e=2*i+1;return(t,n,r,s,o)=>{if(!((s-=o)>=r))return;let a=i*n[r],c=o*i;for(let l=r,u=r+c;l<u;l+=o)a+=n[Math.min(s,l)];for(let l=r,u=s;l<=u;l+=o)a+=n[Math.min(s,l+c)],t[l]=a/e,a-=n[Math.max(r,l-c)]}}var tn=class{constructor(){this._partials=new Float64Array(32),this._n=0}add(e){let t=this._partials,n=0;for(let r=0;r<this._n&&r<32;r++){let s=t[r],o=e+s,a=Math.abs(e)<Math.abs(s)?e-(o-s):s-(o-e);a&&(t[n++]=a),e=o}return t[n]=e,this._n=n+1,this}valueOf(){let e=this._partials,t=this._n,n,r,s,o=0;if(t>0){for(o=e[--t];t>0&&(n=o,r=e[--t],o=n+r,s=r-(o-n),!s););t>0&&(s<0&&e[t-1]<0||s>0&&e[t-1]>0)&&(r=s*2,n=o+r,r==n-o&&(o=n))}return o}};var ku=Array.prototype,wf=ku.slice;var Af=Math.sqrt(50),Tf=Math.sqrt(10),Rf=Math.sqrt(2);function*Gu(i){for(let e of i)yield*e}function k0(i){return Array.from(Gu(i))}var Cf=Vu(Math.random);function Vu(i){return function(t,n=0,r=t.length){let s=r-(n=+n);for(;s;){let o=i()*s--|0,a=t[s+n];t[s+n]=t[o+n],t[o+n]=a}return t}}var nt=1e-6,Ol=1e-12,Xe=Math.PI,Lt=Xe/2,yl=Xe/4,sn=Xe*2,Wn=180/Xe,qt=Xe/180,st=Math.abs,rs=Math.atan,tr=Math.atan2,$e=Math.cos;var Bl=Math.exp;var zl=Math.log;var qe=Math.sin,Hu=Math.sign||function(i){return i>0?1:i<0?-1:0},Cn=Math.sqrt,kl=Math.tan;function Gl(i){return i>1?0:i<-1?Xe:Math.acos(i)}function Rn(i){return i>1?Lt:i<-1?-Lt:Math.asin(i)}function rn(){}function ha(i,e){i&&Ml.hasOwnProperty(i.type)&&Ml[i.type](i,e)}var vl={Feature:function(i,e){ha(i.geometry,e)},FeatureCollection:function(i,e){for(var t=i.features,n=-1,r=t.length;++n<r;)ha(t[n].geometry,e)}},Ml={Sphere:function(i,e){e.sphere()},Point:function(i,e){i=i.coordinates,e.point(i[0],i[1],i[2])},MultiPoint:function(i,e){for(var t=i.coordinates,n=-1,r=t.length;++n<r;)i=t[n],e.point(i[0],i[1],i[2])},LineString:function(i,e){X0(i.coordinates,e,0)},MultiLineString:function(i,e){for(var t=i.coordinates,n=-1,r=t.length;++n<r;)X0(t[n],e,0)},Polygon:function(i,e){Sl(i.coordinates,e)},MultiPolygon:function(i,e){for(var t=i.coordinates,n=-1,r=t.length;++n<r;)Sl(t[n],e)},GeometryCollection:function(i,e){for(var t=i.geometries,n=-1,r=t.length;++n<r;)ha(t[n],e)}};function X0(i,e,t){var n=-1,r=i.length-t,s;for(e.lineStart();++n<r;)s=i[n],e.point(s[0],s[1],s[2]);e.lineEnd()}function Sl(i,e){var t=-1,n=i.length;for(e.polygonStart();++t<n;)X0(i[t],e,1);e.polygonEnd()}function ji(i,e){i&&vl.hasOwnProperty(i.type)?vl[i.type](i,e):ha(i,e)}var Nf=new tn,Df=new tn;function q0(i){return[tr(i[1],i[0]),Rn(i[2])]}function nr(i){var e=i[0],t=i[1],n=$e(t);return[n*$e(e),n*qe(e),qe(t)]}function oa(i,e){return i[0]*e[0]+i[1]*e[1]+i[2]*e[2]}function fa(i,e){return[i[1]*e[2]-i[2]*e[1],i[2]*e[0]-i[0]*e[2],i[0]*e[1]-i[1]*e[0]]}function G0(i,e){i[0]+=e[0],i[1]+=e[1],i[2]+=e[2]}function aa(i,e){return[i[0]*e,i[1]*e,i[2]*e]}function Y0(i){var e=Cn(i[0]*i[0]+i[1]*i[1]+i[2]*i[2]);i[0]/=e,i[1]/=e,i[2]/=e}function Z0(i,e){function t(n,r){return n=i(n,r),e(n[0],n[1])}return i.invert&&e.invert&&(t.invert=function(n,r){return n=e.invert(n,r),n&&i.invert(n[0],n[1])}),t}function $0(i,e){return st(i)>Xe&&(i-=Math.round(i/sn)*sn),[i,e]}$0.invert=$0;function Wu(i,e,t){return(i%=sn)?e||t?Z0(El(i),wl(e,t)):El(i):e||t?wl(e,t):$0}function bl(i){return function(e,t){return e+=i,st(e)>Xe&&(e-=Math.round(e/sn)*sn),[e,t]}}function El(i){var e=bl(i);return e.invert=bl(-i),e}function wl(i,e){var t=$e(i),n=qe(i),r=$e(e),s=qe(e);function o(a,c){var l=$e(c),u=$e(a)*l,f=qe(a)*l,h=qe(c),d=h*t+u*n;return[tr(f*r-d*s,u*t-h*n),Rn(d*r+f*s)]}return o.invert=function(a,c){var l=$e(c),u=$e(a)*l,f=qe(a)*l,h=qe(c),d=h*r-f*s;return[tr(f*r+h*s,u*t+d*n),Rn(d*t-u*n)]},o}function Xu(i,e,t,n,r,s){if(t){var o=$e(e),a=qe(e),c=n*t;r==null?(r=e+n*sn,s=e-c/2):(r=Al(o,r),s=Al(o,s),(n>0?r<s:r>s)&&(r+=n*sn));for(var l,u=r;n>0?u>s:u<s;u-=c)l=q0([o,-a*$e(u),-a*qe(u)]),i.point(l[0],l[1])}}function Al(i,e){e=nr(e),e[0]-=i,Y0(e);var t=Gl(-e[1]);return((-e[2]<0?-t:t)+sn-nt)%sn}function Vl(){var i=[],e;return{point:function(t,n,r){e.push([t,n,r])},lineStart:function(){i.push(e=[])},lineEnd:rn,rejoin:function(){i.length>1&&i.push(i.pop().concat(i.shift()))},result:function(){var t=i;return i=[],e=null,t}}}function ua(i,e){return st(i[0]-e[0])<nt&&st(i[1]-e[1])<nt}function la(i,e,t,n){this.x=i,this.z=e,this.o=t,this.e=n,this.v=!1,this.n=this.p=null}function Hl(i,e,t,n,r){var s=[],o=[],a,c;if(i.forEach(function(g){if(!((v=g.length-1)<=0)){var v,m=g[0],p=g[v],M;if(ua(m,p)){if(!m[2]&&!p[2]){for(r.lineStart(),a=0;a<v;++a)r.point((m=g[a])[0],m[1]);r.lineEnd();return}p[0]+=2*nt}s.push(M=new la(m,g,null,!0)),o.push(M.o=new la(m,null,M,!1)),s.push(M=new la(p,g,null,!1)),o.push(M.o=new la(p,null,M,!0))}}),!!s.length){for(o.sort(e),Tl(s),Tl(o),a=0,c=o.length;a<c;++a)o[a].e=t=!t;for(var l=s[0],u,f;;){for(var h=l,d=!0;h.v;)if((h=h.n)===l)return;u=h.z,r.lineStart();do{if(h.v=h.o.v=!0,h.e){if(d)for(a=0,c=u.length;a<c;++a)r.point((f=u[a])[0],f[1]);else n(h.x,h.n.x,1,r);h=h.n}else{if(d)for(u=h.p.z,a=u.length-1;a>=0;--a)r.point((f=u[a])[0],f[1]);else n(h.x,h.p.x,-1,r);h=h.p}h=h.o,u=h.z,d=!d}while(!h.v);r.lineEnd()}}}function Tl(i){if(e=i.length){for(var e,t=0,n=i[0],r;++t<e;)n.n=r=i[t],r.p=n,n=r;n.n=r=i[0],r.p=n}}function V0(i){return st(i[0])<=Xe?i[0]:Hu(i[0])*((st(i[0])+Xe)%sn-Xe)}function qu(i,e){var t=V0(e),n=e[1],r=qe(n),s=[qe(t),-$e(t),0],o=0,a=0,c=new tn;r===1?n=Lt+nt:r===-1&&(n=-Lt-nt);for(var l=0,u=i.length;l<u;++l)if(h=(f=i[l]).length)for(var f,h,d=f[h-1],g=V0(d),v=d[1]/2+yl,m=qe(v),p=$e(v),M=0;M<h;++M,g=S,m=E,p=_,d=A){var A=f[M],S=V0(A),T=A[1]/2+yl,E=qe(T),_=$e(T),b=S-g,D=b>=0?1:-1,I=D*b,L=I>Xe,k=m*E;if(c.add(tr(k*D*qe(I),p*_+k*$e(I))),o+=L?b+D*sn:b,L^g>=t^S>=t){var V=fa(nr(d),nr(A));Y0(V);var C=fa(s,V);Y0(C);var R=(L^b>=0?-1:1)*Rn(C[2]);(n>R||n===R&&(V[0]||V[1]))&&(a+=L^b>=0?1:-1)}}return(o<-nt||o<nt&&c<-Ol)^a&1}function Wl(i,e,t,n){return function(r){var s=e(r),o=Vl(),a=e(o),c=!1,l,u,f,h={point:d,lineStart:v,lineEnd:m,polygonStart:function(){h.point=p,h.lineStart=M,h.lineEnd=A,u=[],l=[]},polygonEnd:function(){h.point=d,h.lineStart=v,h.lineEnd=m,u=k0(u);var S=qu(l,n);u.length?(c||(r.polygonStart(),c=!0),Hl(u,Zu,S,t,r)):S&&(c||(r.polygonStart(),c=!0),r.lineStart(),t(null,null,1,r),r.lineEnd()),c&&(r.polygonEnd(),c=!1),u=l=null},sphere:function(){r.polygonStart(),r.lineStart(),t(null,null,1,r),r.lineEnd(),r.polygonEnd()}};function d(S,T){i(S,T)&&r.point(S,T)}function g(S,T){s.point(S,T)}function v(){h.point=g,s.lineStart()}function m(){h.point=d,s.lineEnd()}function p(S,T){f.push([S,T]),a.point(S,T)}function M(){a.lineStart(),f=[]}function A(){p(f[0][0],f[0][1]),a.lineEnd();var S=a.clean(),T=o.result(),E,_=T.length,b,D,I;if(f.pop(),l.push(f),f=null,!!_){if(S&1){if(D=T[0],(b=D.length-1)>0){for(c||(r.polygonStart(),c=!0),r.lineStart(),E=0;E<b;++E)r.point((I=D[E])[0],I[1]);r.lineEnd()}return}_>1&&S&2&&T.push(T.pop().concat(T.shift())),u.push(T.filter(Yu))}}return h}}function Yu(i){return i.length>1}function Zu(i,e){return((i=i.x)[0]<0?i[1]-Lt-nt:Lt-i[1])-((e=e.x)[0]<0?e[1]-Lt-nt:Lt-e[1])}var Rl=Wl(function(){return!0},$u,Ku,[-Xe,-Lt]);function $u(i){var e=NaN,t=NaN,n=NaN,r;return{lineStart:function(){i.lineStart(),r=1},point:function(s,o){var a=s>0?Xe:-Xe,c=st(s-e);st(c-Xe)<nt?(i.point(e,t=(t+o)/2>0?Lt:-Lt),i.point(n,t),i.lineEnd(),i.lineStart(),i.point(a,t),i.point(s,t),r=0):n!==a&&c>=Xe&&(st(e-n)<nt&&(e-=n*nt),st(s-a)<nt&&(s-=a*nt),t=Ju(e,t,s,o),i.point(n,t),i.lineEnd(),i.lineStart(),i.point(a,t),r=0),i.point(e=s,t=o),n=a},lineEnd:function(){i.lineEnd(),e=t=NaN},clean:function(){return 2-r}}}function Ju(i,e,t,n){var r,s,o=qe(i-t);return st(o)>nt?rs((qe(e)*(s=$e(n))*qe(t)-qe(n)*(r=$e(e))*qe(i))/(r*s*o)):(e+n)/2}function Ku(i,e,t,n){var r;if(i==null)r=t*Lt,n.point(-Xe,r),n.point(0,r),n.point(Xe,r),n.point(Xe,0),n.point(Xe,-r),n.point(0,-r),n.point(-Xe,-r),n.point(-Xe,0),n.point(-Xe,r);else if(st(i[0]-e[0])>nt){var s=i[0]<e[0]?Xe:-Xe;r=t*s/2,n.point(-s,r),n.point(0,r),n.point(s,r)}else n.point(e[0],e[1])}function Qu(i){var e=$e(i),t=2*qt,n=e>0,r=st(e)>nt;function s(u,f,h,d){Xu(d,i,t,h,u,f)}function o(u,f){return $e(u)*$e(f)>e}function a(u){var f,h,d,g,v;return{lineStart:function(){g=d=!1,v=1},point:function(m,p){var M=[m,p],A,S=o(m,p),T=n?S?0:l(m,p):S?l(m+(m<0?Xe:-Xe),p):0;if(!f&&(g=d=S)&&u.lineStart(),S!==d&&(A=c(f,M),(!A||ua(f,A)||ua(M,A))&&(M[2]=1)),S!==d)v=0,S?(u.lineStart(),A=c(M,f),u.point(A[0],A[1])):(A=c(f,M),u.point(A[0],A[1],2),u.lineEnd()),f=A;else if(r&&f&&n^S){var E;!(T&h)&&(E=c(M,f,!0))&&(v=0,n?(u.lineStart(),u.point(E[0][0],E[0][1]),u.point(E[1][0],E[1][1]),u.lineEnd()):(u.point(E[1][0],E[1][1]),u.lineEnd(),u.lineStart(),u.point(E[0][0],E[0][1],3)))}S&&(!f||!ua(f,M))&&u.point(M[0],M[1]),f=M,d=S,h=T},lineEnd:function(){d&&u.lineEnd(),f=null},clean:function(){return v|(g&&d)<<1}}}function c(u,f,h){var d=nr(u),g=nr(f),v=[1,0,0],m=fa(d,g),p=oa(m,m),M=m[0],A=p-M*M;if(!A)return!h&&u;var S=e*p/A,T=-e*M/A,E=fa(v,m),_=aa(v,S),b=aa(m,T);G0(_,b);var D=E,I=oa(_,D),L=oa(D,D),k=I*I-L*(oa(_,_)-1);if(!(k<0)){var V=Cn(k),C=aa(D,(-I-V)/L);if(G0(C,_),C=q0(C),!h)return C;var R=u[0],U=f[0],O=u[1],K=f[1],H;U<R&&(H=R,R=U,U=H);var Q=U-R,ee=st(Q-Xe)<nt,_e=ee||Q<nt;if(!ee&&K<O&&(H=O,O=K,K=H),_e?ee?O+K>0^C[1]<(st(C[0]-R)<nt?O:K):O<=C[1]&&C[1]<=K:Q>Xe^(R<=C[0]&&C[0]<=U)){var Ee=aa(D,(-I+V)/L);return G0(Ee,_),[C,q0(Ee)]}}}function l(u,f){var h=n?i:Xe-i,d=0;return u<-h?d|=1:u>h&&(d|=2),f<-h?d|=4:f>h&&(d|=8),d}return Wl(o,a,s,n?[0,-i]:[-Xe,i-Xe])}function ju(i,e,t,n,r,s){var o=i[0],a=i[1],c=e[0],l=e[1],u=0,f=1,h=c-o,d=l-a,g;if(g=t-o,!(!h&&g>0)){if(g/=h,h<0){if(g<u)return;g<f&&(f=g)}else if(h>0){if(g>f)return;g>u&&(u=g)}if(g=r-o,!(!h&&g<0)){if(g/=h,h<0){if(g>f)return;g>u&&(u=g)}else if(h>0){if(g<u)return;g<f&&(f=g)}if(g=n-a,!(!d&&g>0)){if(g/=d,d<0){if(g<u)return;g<f&&(f=g)}else if(d>0){if(g>f)return;g>u&&(u=g)}if(g=s-a,!(!d&&g<0)){if(g/=d,d<0){if(g>f)return;g>u&&(u=g)}else if(d>0){if(g<u)return;g<f&&(f=g)}return u>0&&(i[0]=o+u*h,i[1]=a+u*d),f<1&&(e[0]=o+f*h,e[1]=a+f*d),!0}}}}}var Yr=1e9,ca=-Yr;function eh(i,e,t,n){function r(l,u){return i<=l&&l<=t&&e<=u&&u<=n}function s(l,u,f,h){var d=0,g=0;if(l==null||(d=o(l,f))!==(g=o(u,f))||c(l,u)<0^f>0)do h.point(d===0||d===3?i:t,d>1?n:e);while((d=(d+f+4)%4)!==g);else h.point(u[0],u[1])}function o(l,u){return st(l[0]-i)<nt?u>0?0:3:st(l[0]-t)<nt?u>0?2:1:st(l[1]-e)<nt?u>0?1:0:u>0?3:2}function a(l,u){return c(l.x,u.x)}function c(l,u){var f=o(l,1),h=o(u,1);return f!==h?f-h:f===0?u[1]-l[1]:f===1?l[0]-u[0]:f===2?l[1]-u[1]:u[0]-l[0]}return function(l){var u=l,f=Vl(),h,d,g,v,m,p,M,A,S,T,E,_={point:b,lineStart:k,lineEnd:V,polygonStart:I,polygonEnd:L};function b(R,U){r(R,U)&&u.point(R,U)}function D(){for(var R=0,U=0,O=d.length;U<O;++U)for(var K=d[U],H=1,Q=K.length,ee=K[0],_e,Ee,Y=ee[0],ce=ee[1];H<Q;++H)_e=Y,Ee=ce,ee=K[H],Y=ee[0],ce=ee[1],Ee<=n?ce>n&&(Y-_e)*(n-Ee)>(ce-Ee)*(i-_e)&&++R:ce<=n&&(Y-_e)*(n-Ee)<(ce-Ee)*(i-_e)&&--R;return R}function I(){u=f,h=[],d=[],E=!0}function L(){var R=D(),U=E&&R,O=(h=k0(h)).length;(U||O)&&(l.polygonStart(),U&&(l.lineStart(),s(null,null,1,l),l.lineEnd()),O&&Hl(h,a,R,s,l),l.polygonEnd()),u=l,h=d=g=null}function k(){_.point=C,d&&d.push(g=[]),T=!0,S=!1,M=A=NaN}function V(){h&&(C(v,m),p&&S&&f.rejoin(),h.push(f.result())),_.point=b,S&&u.lineEnd()}function C(R,U){var O=r(R,U);if(d&&g.push([R,U]),T)v=R,m=U,p=O,T=!1,O&&(u.lineStart(),u.point(R,U));else if(O&&S)u.point(R,U);else{var K=[M=Math.max(ca,Math.min(Yr,M)),A=Math.max(ca,Math.min(Yr,A))],H=[R=Math.max(ca,Math.min(Yr,R)),U=Math.max(ca,Math.min(Yr,U))];ju(K,H,i,e,t,n)?(S||(u.lineStart(),u.point(K[0],K[1])),u.point(H[0],H[1]),O||u.lineEnd(),E=!1):O&&(u.lineStart(),u.point(R,U),E=!1)}M=R,A=U,S=O}return _}}var J0=i=>i,H0=new tn,K0=new tn,Xl,ql,Q0,j0,Xn={point:rn,lineStart:rn,lineEnd:rn,polygonStart:function(){Xn.lineStart=th,Xn.lineEnd=ih},polygonEnd:function(){Xn.lineStart=Xn.lineEnd=Xn.point=rn,H0.add(st(K0)),K0=new tn},result:function(){var i=H0/2;return H0=new tn,i}};function th(){Xn.point=nh}function nh(i,e){Xn.point=Yl,Xl=Q0=i,ql=j0=e}function Yl(i,e){K0.add(j0*i-Q0*e),Q0=i,j0=e}function ih(){Yl(Xl,ql)}var ir=1/0,da=ir,ns=-ir,pa=ns,ma={point:rh,lineStart:rn,lineEnd:rn,polygonStart:rn,polygonEnd:rn,result:function(){var i=[[ir,da],[ns,pa]];return ns=pa=-(da=ir=1/0),i}};function rh(i,e){i<ir&&(ir=i),i>ns&&(ns=i),e<da&&(da=e),e>pa&&(pa=e)}var e1=0,t1=0,Zr=0,ga=0,_a=0,er=0,n1=0,i1=0,$r=0,Zl,$l,An,Tn,nn={point:Si,lineStart:Cl,lineEnd:Pl,polygonStart:function(){nn.lineStart=ah,nn.lineEnd=lh},polygonEnd:function(){nn.point=Si,nn.lineStart=Cl,nn.lineEnd=Pl},result:function(){var i=$r?[n1/$r,i1/$r]:er?[ga/er,_a/er]:Zr?[e1/Zr,t1/Zr]:[NaN,NaN];return e1=t1=Zr=ga=_a=er=n1=i1=$r=0,i}};function Si(i,e){e1+=i,t1+=e,++Zr}function Cl(){nn.point=sh}function sh(i,e){nn.point=oh,Si(An=i,Tn=e)}function oh(i,e){var t=i-An,n=e-Tn,r=Cn(t*t+n*n);ga+=r*(An+i)/2,_a+=r*(Tn+e)/2,er+=r,Si(An=i,Tn=e)}function Pl(){nn.point=Si}function ah(){nn.point=ch}function lh(){Jl(Zl,$l)}function ch(i,e){nn.point=Jl,Si(Zl=An=i,$l=Tn=e)}function Jl(i,e){var t=i-An,n=e-Tn,r=Cn(t*t+n*n);ga+=r*(An+i)/2,_a+=r*(Tn+e)/2,er+=r,r=Tn*i-An*e,n1+=r*(An+i),i1+=r*(Tn+e),$r+=r*3,Si(An=i,Tn=e)}function Kl(i){this._context=i}Kl.prototype={_radius:4.5,pointRadius:function(i){return this._radius=i,this},polygonStart:function(){this._line=0},polygonEnd:function(){this._line=NaN},lineStart:function(){this._point=0},lineEnd:function(){this._line===0&&this._context.closePath(),this._point=NaN},point:function(i,e){switch(this._point){case 0:{this._context.moveTo(i,e),this._point=1;break}case 1:{this._context.lineTo(i,e);break}default:{this._context.moveTo(i+this._radius,e),this._context.arc(i,e,this._radius,0,sn);break}}},result:rn};var r1=new tn,W0,Ql,jl,Jr,Kr,is={point:rn,lineStart:function(){is.point=uh},lineEnd:function(){W0&&ec(Ql,jl),is.point=rn},polygonStart:function(){W0=!0},polygonEnd:function(){W0=null},result:function(){var i=+r1;return r1=new tn,i}};function uh(i,e){is.point=ec,Ql=Jr=i,jl=Kr=e}function ec(i,e){Jr-=i,Kr-=e,r1.add(Cn(Jr*Jr+Kr*Kr)),Jr=i,Kr=e}var Il,xa,Ll,Nl,ya=class{constructor(e){this._append=e==null?tc:hh(e),this._radius=4.5,this._=""}pointRadius(e){return this._radius=+e,this}polygonStart(){this._line=0}polygonEnd(){this._line=NaN}lineStart(){this._point=0}lineEnd(){this._line===0&&(this._+="Z"),this._point=NaN}point(e,t){switch(this._point){case 0:{this._append`M${e},${t}`,this._point=1;break}case 1:{this._append`L${e},${t}`;break}default:{if(this._append`M${e},${t}`,this._radius!==Ll||this._append!==xa){let n=this._radius,r=this._;this._="",this._append`m0,${n}a${n},${n} 0 1,1 0,${-2*n}a${n},${n} 0 1,1 0,${2*n}z`,Ll=n,xa=this._append,Nl=this._,this._=r}this._+=Nl;break}}}result(){let e=this._;return this._="",e.length?e:null}};function tc(i){let e=1;this._+=i[0];for(let t=i.length;e<t;++e)this._+=arguments[e]+i[e]}function hh(i){let e=Math.floor(i);if(!(e>=0))throw new RangeError(`invalid digits: ${i}`);if(e>15)return tc;if(e!==Il){let t=10**e;Il=e,xa=function(r){let s=1;this._+=r[0];for(let o=r.length;s<o;++s)this._+=Math.round(arguments[s]*t)/t+r[s]}}return xa}function nc(i,e){let t=3,n=4.5,r,s;function o(a){return a&&(typeof n=="function"&&s.pointRadius(+n.apply(this,arguments)),ji(a,r(s))),s.result()}return o.area=function(a){return ji(a,r(Xn)),Xn.result()},o.measure=function(a){return ji(a,r(is)),is.result()},o.bounds=function(a){return ji(a,r(ma)),ma.result()},o.centroid=function(a){return ji(a,r(nn)),nn.result()},o.projection=function(a){return arguments.length?(r=a==null?(i=null,J0):(i=a).stream,o):i},o.context=function(a){return arguments.length?(s=a==null?(e=null,new ya(t)):new Kl(e=a),typeof n!="function"&&s.pointRadius(n),o):e},o.pointRadius=function(a){return arguments.length?(n=typeof a=="function"?a:(s.pointRadius(+a),+a),o):n},o.digits=function(a){if(!arguments.length)return t;if(a==null)t=null;else{let c=Math.floor(a);if(!(c>=0))throw new RangeError(`invalid digits: ${a}`);t=c}return e===null&&(s=new ya(t)),o},o.projection(i).digits(t).context(e)}function a1(i){return function(e){var t=new s1;for(var n in i)t[n]=i[n];return t.stream=e,t}}function s1(){}s1.prototype={constructor:s1,point:function(i,e){this.stream.point(i,e)},sphere:function(){this.stream.sphere()},lineStart:function(){this.stream.lineStart()},lineEnd:function(){this.stream.lineEnd()},polygonStart:function(){this.stream.polygonStart()},polygonEnd:function(){this.stream.polygonEnd()}};function l1(i,e,t){var n=i.clipExtent&&i.clipExtent();return i.scale(150).translate([0,0]),n!=null&&i.clipExtent(null),ji(t,i.stream(ma)),e(ma.result()),n!=null&&i.clipExtent(n),i}function ic(i,e,t){return l1(i,function(n){var r=e[1][0]-e[0][0],s=e[1][1]-e[0][1],o=Math.min(r/(n[1][0]-n[0][0]),s/(n[1][1]-n[0][1])),a=+e[0][0]+(r-o*(n[1][0]+n[0][0]))/2,c=+e[0][1]+(s-o*(n[1][1]+n[0][1]))/2;i.scale(150*o).translate([a,c])},t)}function fh(i,e,t){return ic(i,[[0,0],e],t)}function dh(i,e,t){return l1(i,function(n){var r=+e,s=r/(n[1][0]-n[0][0]),o=(r-s*(n[1][0]+n[0][0]))/2,a=-s*n[0][1];i.scale(150*s).translate([o,a])},t)}function ph(i,e,t){return l1(i,function(n){var r=+e,s=r/(n[1][1]-n[0][1]),o=-s*n[0][0],a=(r-s*(n[1][1]+n[0][1]))/2;i.scale(150*s).translate([o,a])},t)}var Dl=16,mh=$e(30*qt);function Fl(i,e){return+e?_h(i,e):gh(i)}function gh(i){return a1({point:function(e,t){e=i(e,t),this.stream.point(e[0],e[1])}})}function _h(i,e){function t(n,r,s,o,a,c,l,u,f,h,d,g,v,m){var p=l-n,M=u-r,A=p*p+M*M;if(A>4*e&&v--){var S=o+h,T=a+d,E=c+g,_=Cn(S*S+T*T+E*E),b=Rn(E/=_),D=st(st(E)-1)<nt||st(s-f)<nt?(s+f)/2:tr(T,S),I=i(D,b),L=I[0],k=I[1],V=L-n,C=k-r,R=M*V-p*C;(R*R/A>e||st((p*V+M*C)/A-.5)>.3||o*h+a*d+c*g<mh)&&(t(n,r,s,o,a,c,L,k,D,S/=_,T/=_,E,v,m),m.point(L,k),t(L,k,D,S,T,E,l,u,f,h,d,g,v,m))}}return function(n){var r,s,o,a,c,l,u,f,h,d,g,v,m={point:p,lineStart:M,lineEnd:S,polygonStart:function(){n.polygonStart(),m.lineStart=T},polygonEnd:function(){n.polygonEnd(),m.lineStart=M}};function p(b,D){b=i(b,D),n.point(b[0],b[1])}function M(){f=NaN,m.point=A,n.lineStart()}function A(b,D){var I=nr([b,D]),L=i(b,D);t(f,h,u,d,g,v,f=L[0],h=L[1],u=b,d=I[0],g=I[1],v=I[2],Dl,n),n.point(f,h)}function S(){m.point=p,n.lineEnd()}function T(){M(),m.point=E,m.lineEnd=_}function E(b,D){A(r=b,D),s=f,o=h,a=d,c=g,l=v,m.point=A}function _(){t(f,h,u,d,g,v,s,o,r,a,c,l,Dl,n),m.lineEnd=S,S()}return m}}var xh=a1({point:function(i,e){this.stream.point(i*qt,e*qt)}});function yh(i){return a1({point:function(e,t){var n=i(e,t);return this.stream.point(n[0],n[1])}})}function vh(i,e,t,n,r){function s(o,a){return o*=n,a*=r,[e+i*o,t-i*a]}return s.invert=function(o,a){return[(o-e)/i*n,(t-a)/i*r]},s}function Ul(i,e,t,n,r,s){if(!s)return vh(i,e,t,n,r);var o=$e(s),a=qe(s),c=o*i,l=a*i,u=o/i,f=a/i,h=(a*t-o*e)/i,d=(a*e+o*t)/i;function g(v,m){return v*=n,m*=r,[c*v-l*m+e,t-l*v-c*m]}return g.invert=function(v,m){return[n*(u*v-f*m+h),r*(d-f*v-u*m)]},g}function Mh(i){return Sh(function(){return i})()}function Sh(i){var e,t=150,n=480,r=250,s=0,o=0,a=0,c=0,l=0,u,f=0,h=1,d=1,g=null,v=Rl,m=null,p,M,A,S=J0,T=.5,E,_,b,D,I;function L(R){return b(R[0]*qt,R[1]*qt)}function k(R){return R=b.invert(R[0],R[1]),R&&[R[0]*Wn,R[1]*Wn]}L.stream=function(R){return D&&I===R?D:D=xh(yh(u)(v(E(S(I=R)))))},L.preclip=function(R){return arguments.length?(v=R,g=void 0,C()):v},L.postclip=function(R){return arguments.length?(S=R,m=p=M=A=null,C()):S},L.clipAngle=function(R){return arguments.length?(v=+R?Qu(g=R*qt):(g=null,Rl),C()):g*Wn},L.clipExtent=function(R){return arguments.length?(S=R==null?(m=p=M=A=null,J0):eh(m=+R[0][0],p=+R[0][1],M=+R[1][0],A=+R[1][1]),C()):m==null?null:[[m,p],[M,A]]},L.scale=function(R){return arguments.length?(t=+R,V()):t},L.translate=function(R){return arguments.length?(n=+R[0],r=+R[1],V()):[n,r]},L.center=function(R){return arguments.length?(s=R[0]%360*qt,o=R[1]%360*qt,V()):[s*Wn,o*Wn]},L.rotate=function(R){return arguments.length?(a=R[0]%360*qt,c=R[1]%360*qt,l=R.length>2?R[2]%360*qt:0,V()):[a*Wn,c*Wn,l*Wn]},L.angle=function(R){return arguments.length?(f=R%360*qt,V()):f*Wn},L.reflectX=function(R){return arguments.length?(h=R?-1:1,V()):h<0},L.reflectY=function(R){return arguments.length?(d=R?-1:1,V()):d<0},L.precision=function(R){return arguments.length?(E=Fl(_,T=R*R),C()):Cn(T)},L.fitExtent=function(R,U){return ic(L,R,U)},L.fitSize=function(R,U){return fh(L,R,U)},L.fitWidth=function(R,U){return dh(L,R,U)},L.fitHeight=function(R,U){return ph(L,R,U)};function V(){var R=Ul(t,0,0,h,d,f).apply(null,e(s,o)),U=Ul(t,n-R[0],r-R[1],h,d,f);return u=Wu(a,c,l),_=Z0(e,U),b=Z0(u,_),E=Fl(_,T),C()}function C(){return D=I=null,L}return function(){return e=i.apply(this,arguments),L.invert=e.invert&&k,V()}}function rc(i){return function(e,t){var n=$e(e),r=$e(t),s=i(n*r);return s===1/0?[2,0]:[s*r*qe(e),s*qe(t)]}}function ss(i){return function(e,t){var n=Cn(e*e+t*t),r=i(n),s=qe(r),o=$e(r);return[tr(e*s,n*o),Rn(n&&t*s/n)]}}var bh=rc(function(i){return Cn(2/(1+i))});bh.invert=ss(function(i){return 2*Rn(i/2)});var Eh=rc(function(i){return(i=Gl(i))&&i/qe(i)});Eh.invert=ss(function(i){return i});function wh(i,e){return[i,zl(kl((Lt+e)/2))]}wh.invert=function(i,e){return[i,2*rs(Bl(e))-Lt]};function o1(i,e){return[i,e]}o1.invert=o1;function sc(){return Mh(o1).scale(152.63)}var Qr=1.340264,jr=-.081106,es=893e-6,ts=.003796,va=Cn(3)/2,Ah=12;function Th(i,e){var t=Rn(va*qe(e)),n=t*t,r=n*n*n;return[i*$e(t)/(va*(Qr+3*jr*n+r*(7*es+9*ts*n))),t*(Qr+jr*n+r*(es+ts*n))]}Th.invert=function(i,e){for(var t=e,n=t*t,r=n*n*n,s=0,o,a,c;s<Ah&&(a=t*(Qr+jr*n+r*(es+ts*n))-e,c=Qr+3*jr*n+r*(7*es+9*ts*n),t-=o=a/c,n=t*t,r=n*n*n,!(st(o)<Ol));++s);return[va*i*(Qr+3*jr*n+r*(7*es+9*ts*n))/$e(t),Rn(qe(t)/va)]};function Rh(i,e){var t=$e(e),n=$e(i)*t;return[t*qe(i)/n,qe(e)/n]}Rh.invert=ss(rs);function Ch(i,e){var t=e*e,n=t*t;return[i*(.8707-.131979*t+n*(-.013791+n*(.003971*t-.001529*n))),e*(1.007226+t*(.015085+n*(-.044475+.028874*t-.005916*n)))]}Ch.invert=function(i,e){var t=e,n=25,r;do{var s=t*t,o=s*s;t-=r=(t*(1.007226+s*(.015085+o*(-.044475+.028874*s-.005916*o)))-e)/(1.007226+s*(.015085*3+o*(-.044475*7+.028874*9*s-.005916*11*o)))}while(st(r)>nt&&--n>0);return[i/(.8707+(s=t*t)*(-.131979+s*(-.013791+s*s*s*(.003971-.001529*s)))),t]};function Ph(i,e){return[$e(e)*qe(i),qe(e)]}Ph.invert=ss(Rn);function Ih(i,e){var t=$e(e),n=1+$e(i)*t;return[t*qe(i)/n,qe(e)/n]}Ih.invert=ss(function(i){return 2*rs(i)});function Lh(i,e){return[zl(kl((Lt+e)/2)),-i]}Lh.invert=function(i,e){return[-e,2*rs(Bl(i))-Lt]};var c1={type:"FeatureCollection",features:[{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:1},geometry:{type:"Polygon",coordinates:[[[-59.57209469261153,-80.0401787250963],[-59.86584937197463,-80.54965667106187],[-60.159655727770115,-81.00032683707931],[-62.25539343936708,-80.86317758577667],[-64.48812537296985,-80.92193368929257],[-65.74166642928995,-80.58882740673914],[-65.74166642928995,-80.54965667106187],[-66.29003089055504,-80.25577280061799],[-64.03768775089765,-80.29494353629528],[-61.88324561221705,-80.39287037548829],[-61.138975796133366,-79.9813709451481],[-60.61011918805832,-79.62867929475613],[-59.57209469261153,-80.0401787250963]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:1},geometry:{type:"Polygon",coordinates:[[[-159.20818356019765,-79.49705942170873],[-161.12760128481477,-79.6342086730113],[-162.4398467682184,-79.28146534618703],[-163.02740780337697,-78.92877369579497],[-163.06660437727044,-78.86996591584685],[-163.71289567772874,-78.59566741324153],[-163.71289567772874,-78.59566660579729],[-163.10580095116381,-78.2233379111344],[-161.2451134918464,-78.38017588314017],[-160.2462080556445,-78.69364512142268],[-159.48240454815448,-79.04633757925899],[-159.20818356019765,-79.49705942170873]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:0},geometry:{type:"Polygon",coordinates:[[[-45.154757656421026,-78.04706960058674],[-43.92082780615567,-78.47810272233326],[-43.489949713706096,-79.08555999136854],[-43.37243750667446,-79.51664478954737],[-43.33326677099711,-80.02612273551293],[-44.88053666846429,-80.33964365022771],[-46.50617387550193,-80.59435678499432],[-48.386420864441874,-80.82948455192236],[-50.482106899606464,-81.02544158317313],[-52.8519880845117,-80.96668547965731],[-54.16425940613152,-80.63352752067159],[-53.987991095583965,-80.2220280903314],[-51.8531343247422,-79.94772958772609],[-50.99132646341059,-79.61462330517276],[-50.364594692574656,-79.18348683056165],[-49.91413123228645,-78.8112090048867],[-49.30695899107312,-78.45856903092692],[-48.66061601418244,-78.04701792415446],[-48.66061601418244,-78.0470187315987],[-48.151396450378314,-78.04706960058674],[-46.66285681821094,-77.83147552506504],[-45.154757656421026,-78.04706960058674]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:1},geometry:{type:"Polygon",coordinates:[[[-121.21151139385714,-73.50099049900605],[-119.91885127829205,-73.65772511814734],[-118.72414303269201,-73.48135345473521],[-119.29211870001195,-73.83409678155948],[-120.23221716370998,-74.08880991632617],[-121.62282995668426,-74.0104684449717],[-122.6217345854419,-73.65777760202388],[-122.62173539288624,-73.65777679457963],[-122.40624467022911,-73.32461883559392],[-121.21151139385714,-73.50099049900605]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:1},geometry:{type:"Polygon",coordinates:[[[-125.55956640689533,-73.48135345473521],[-124.03188187726687,-73.87326751723675],[-124.61946875064154,-73.83409678155948],[-125.91218054263891,-73.7361182659341],[-127.28312964568192,-73.46176889434082],[-127.28313045312625,-73.46176808689657],[-126.55847184309731,-73.24622568780717],[-125.55956640689533,-73.48135345473521]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:1},geometry:{type:"Polygon",coordinates:[[[-98.98154964882391,-71.93333424899978],[-97.88474321164512,-72.07053517673475],[-96.78793677446623,-71.95297129327072],[-96.20034990109147,-72.5212053427522],[-96.98376461463624,-72.44286387139765],[-98.19808325884685,-72.48203460707492],[-99.43201310911212,-72.44286387139765],[-100.78345516640921,-72.50161997491355],[-101.80186845580135,-72.30566294366278],[-102.3307250638764,-71.89416432076686],[-102.3307250638764,-71.89416351332261],[-101.70396745482445,-71.71779184991038],[-100.4309185453141,-71.85499277764534],[-98.98154964882391,-71.93333424899978]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:1},geometry:{type:"Polygon",coordinates:[[[-68.45134599473033,-70.95582285576674],[-68.33383378769878,-71.4064930217842],[-68.51012793646234,-71.79840708428574],[-68.78429724798698,-72.17073577894864],[-69.95947099473642,-72.3078850302513],[-71.07588863797005,-72.50384206150207],[-72.38813412137378,-72.48425669366353],[-71.8984999254082,-72.0923426311619],[-73.07362199572555,-72.22949188246454],[-74.19003963895906,-72.3666928101995],[-74.9538948228815,-72.07275726332325],[-75.01262508818121,-71.66125783298307],[-73.91581865100233,-71.26934457792578],[-73.91581865100233,-71.26934377048153],[-73.23033077665065,-71.15177988701751],[-72.07471655952347,-71.19095062269479],[-71.78096188016036,-70.68147267672921],[-71.72217993842835,-70.30919565849851],[-71.74179114448319,-69.5057821656568],[-71.17381547716315,-69.03547495536841],[-70.25325151231581,-68.87874033622721],[-69.72444658067306,-69.25101735445782],[-69.48942216660959,-69.62334604912081],[-69.05851823594384,-70.07401621513819],[-68.72554114447107,-70.50515268974928],[-68.45134599473033,-70.95582285576674]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:0},geometry:{type:"Polygon",coordinates:[[[-58.614142829001025,-64.15246713013323],[-59.04507259788289,-64.36800952922263],[-59.78934241396658,-64.21122323364915],[-60.61192786318861,-64.30920174927454],[-61.297415737540376,-64.54432951620248],[-62.02210018578543,-64.79909432740146],[-62.5117602199671,-65.09302987427762],[-62.64885779483737,-65.48494232189066],[-62.590127529537654,-65.85721934012136],[-62.120078701410904,-66.1903256226748],[-62.80556657576258,-66.42550506603504],[-63.745690070232456,-66.50384653738959],[-64.29410620792996,-66.8370044963753],[-64.88169308130472,-67.15047373465772],[-65.50842485214048,-67.58161020926883],[-65.6650819566334,-67.95388722749954],[-65.31254533553809,-68.36533498140741],[-64.78371456567933,-68.67890757255451],[-63.9611032782411,-68.91398366305026],[-63.19729977075099,-69.22755625419734],[-62.78595536970775,-69.61941864026659],[-62.570516323482934,-69.99174733492958],[-62.27673580590363,-70.38366139743113],[-61.80666113956059,-70.71676767998457],[-61.5129064601974,-71.08904469821518],[-61.37580888532713,-72.01007375095321],[-61.08197669131545,-72.38235076918392],[-61.00366105817719,-72.77426483168546],[-60.69026933454316,-73.166178894187],[-60.827366909413456,-73.6952422079912],[-61.37580888532713,-74.10674163833147],[-61.963369920485604,-74.4398479208848],[-63.29520077172796,-74.57699717218748],[-63.745690070232456,-74.92974049901181],[-64.35283647322967,-75.26284678156526],[-65.86098731145188,-75.63512379979588],[-67.19281816269404,-75.79191009536945],[-68.44628170436584,-76.00745249445886],[-69.79772376166284,-76.22299489354828],[-70.60072384304635,-76.63449432388845],[-72.20677568224536,-76.67366505956564],[-73.96953630236976,-76.63449432388845],[-75.55597693551394,-76.7128874716752],[-77.2403702460677,-76.7128874716752],[-76.92697852243367,-77.10480153417674],[-75.39929399280513,-77.2810698447243],[-74.2828763495715,-77.55542002376191],[-73.65611874051936,-77.90811167415387],[-74.77253638375308,-78.22163258886877],[-76.49610042998401,-78.12365407324329],[-77.92585812041938,-78.37841888444225],[-77.98466590036747,-78.78991831478244],[-78.02378495961247,-79.1818331847283],[-76.84863705107912,-79.51493946728166],[-76.63322384307048,-79.88721648551237],[-75.36009741891175,-80.25954518017527],[-73.24485185412462,-80.41633147574885],[-71.44294633653922,-80.69062997835408],[-70.01316280788777,-81.00415089306887],[-68.19164608424765,-81.31767180778367],[-65.70427853052666,-81.47445810335725],[-63.25603003605087,-81.74875660596248],[-61.55202551944248,-82.04269215283864],[-59.69141557477346,-82.37585011182435],[-58.71212134462641,-82.84610564568044],[-58.22248714866083,-83.21843434034335],[-57.00811682801802,-82.86569101351908],[-55.36289425314163,-82.57175546664284],[-53.619770677288244,-82.25823455192804],[-51.54364417174611,-82.00352141716145],[-49.761349860215546,-81.72917123812384],[-47.27393063006238,-81.7095858702853],[-44.825707973802594,-81.84673512158787],[-42.80836340999247,-82.08191456494819],[-42.16202043310187,-81.65082976676939],[-40.771433478343596,-81.35689421989323],[-38.24481767429697,-81.33730885205459],[-36.266669684380304,-81.1217147765329],[-34.38639685722427,-80.90617237744348],[-32.31029618989831,-80.76902312614092],[-30.097097947701997,-80.5926514627287],[-28.549802212018704,-80.33793832796209],[-29.25490129242513,-79.98519500113775],[-29.685805223090966,-79.63250335074568],[-29.685805223090966,-79.26022633251506],[-31.624808315546545,-79.29939706819225],[-33.681323615034046,-79.45613168733354],[-35.63991207532828,-79.45613168733354],[-35.91410722506902,-79.08385466910292],[-35.777009650198636,-78.339248148765],[-35.32654618991043,-78.12365407324329],[-33.896762661258805,-77.88852630631533],[-32.21236935070522,-77.65345021581957],[-30.99805070649461,-77.35951466894342],[-29.78373206228406,-77.06557912206718],[-28.88277930349139,-76.67366505956564],[-27.511751878355653,-76.49734507258579],[-26.16033565927475,-76.36014414485084],[-25.474821946706868,-76.28180267349637],[-23.92755204923978,-76.24258026138682],[-22.45859778491095,-76.10543101008425],[-21.224693772861798,-75.90947397883339],[-20.010375128651162,-75.67434621190543],[-18.91354285325619,-75.43921844497739],[-17.522981736714115,-75.12569753026258],[-16.641588507543958,-74.79253957127688],[-15.701490851290174,-74.49860402440072],[-15.407710333710867,-74.10674163833147],[-16.4653201969964,-73.87161387140341],[-16.112783575901176,-73.46011444106324],[-15.446855231171952,-73.14654184991616],[-14.408804897508986,-72.9505848186653],[-13.311972622113984,-72.71545705173735],[-12.293507656289563,-72.40193613702255],[-11.510067104528616,-72.01007375095321],[-11.020432908563123,-71.53976654066491],[-10.295774298534184,-71.2654163616273],[-9.101015183946089,-71.32422414157551],[-8.611380987980596,-71.65733042412894],[-7.416621873392444,-71.69650115980613],[-7.377451137715155,-71.32422414157551],[-6.868231573911117,-70.93231007907397],[-5.790984666354689,-71.03028859469936],[-5.53637488445267,-71.40261728936227],[-4.341667446296782,-71.46137339287817],[-3.048981492515622,-71.28505340589824],[-1.795492112627812,-71.16743784600192],[-.65948910155555,-71.22624562595013],[-.228636847322065,-71.6377450562903],[.868195428072994,-71.30463877373688],[1.886686232113533,-71.12826711032474],[3.022637566753417,-70.99111785902208],[4.139055209987049,-70.85391693128713],[5.157546014027673,-70.61878916435919],[6.273911980828984,-70.46205454521788],[7.135719842160512,-70.24651214612848],[7.742866245157728,-69.89376881930411],[8.487110223025326,-70.1485336305031],[9.525134718472202,-70.01133270276813],[10.249845004933434,-70.48163991305651],[10.81782067225339,-70.8343315634485],[11.953823683325652,-70.63837453219773],[12.404287143613942,-70.24651214612848],[13.422777947654453,-69.97216196709095],[14.734997592842006,-70.03091807060677],[15.12675662604667,-70.40324676526977],[15.949342075268703,-70.03091807060677],[17.026588982825075,-69.91335418714274],[18.201711053142304,-69.87418345146557],[19.259372592860103,-69.89376881930411],[20.375738559661443,-70.01133270276813],[21.452985467217815,-70.07014048271634],[21.92303429534465,-70.40324676526977],[22.569403110451418,-70.69718231214593],[23.666183709414128,-70.5208106487338],[24.84135745616365,-70.48163991305651],[25.977308790803647,-70.48163991305651],[27.09372643403725,-70.46205454521788],[28.092580193806867,-70.32485361748293],[29.150241733524666,-70.2072897340189],[30.03158328626253,-69.93293955498139],[30.971732618948607,-69.75661956800155],[31.990171746556854,-69.65864105237617],[32.754052768695345,-69.38429087333856],[33.30244306817664,-68.83564219169571],[33.87041873549671,-68.50258758557466],[34.90849490737574,-68.65927052828357],[35.30020226414817,-69.01201385510794],[36.16201012547978,-69.24714162203598],[37.20003462092663,-69.16874847424914],[37.90510786311697,-69.5214401246412],[38.6494035174168,-69.7762049358401],[39.66789432145734,-69.54107716891214],[40.02043094255245,-69.10994069430103],[40.92135786312909,-68.93362070732118],[41.959434035008115,-68.60051442476777],[42.938702426939216,-68.4633134970328],[44.113876173688624,-68.26740814221432],[44.89729088723348,-68.05186574312492],[45.719928012887834,-67.81673797619688],[46.503342726432635,-67.60119557710746],[47.44344038268636,-67.71875946057149],[48.34441897969518,-67.36606781017943],[48.9907361183696,-67.0917176311419],[49.93088545105567,-67.11130299898053],[50.75347090027768,-66.8761752320525],[50.94932457866392,-66.52348358166043],[51.791547072156874,-66.2491334026229],[52.614132521378934,-66.05317637137213],[53.61303795758087,-65.89639007579855],[54.53355024599594,-65.8180486044441],[55.41494347516621,-65.8768047079599],[56.355041131419995,-65.97478322358539],[57.15809288923569,-66.2491334026229],[57.25596805199646,-66.68021820080173],[58.13736128116662,-67.01332448335515],[58.744507684163835,-67.28767466239267],[59.93931847518431,-67.40523854585669],[60.60522098169733,-67.67958872489422],[61.42780643091939,-67.95388722749954],[62.38748945501183,-68.01269500744765],[63.19048953639523,-67.81673797619688],[64.05234907415914,-67.40523854585669],[64.99244673041281,-67.62072926851381],[65.97171512234385,-67.73834482841013],[66.91186445502987,-67.85590871187415],[67.8911328469608,-67.9343018596609],[68.8900382831628,-67.9343018596609],[69.71262373238486,-68.97279144299837],[69.67345299670754,-69.22755625419734],[69.55594078967582,-69.67822642021471],[68.59625776558349,-69.93293955498139],[67.81273969917405,-70.30526824964429],[67.94988895047672,-70.69718231214593],[69.06630659371032,-70.67754526787499],[68.9291573424077,-71.06945933037653],[68.41998945503585,-71.44178802503953],[67.94988895047672,-71.85328745537971],[68.71376997261521,-72.16680837009451],[69.86930667509378,-72.2647868857199],[71.02489505400465,-72.08841522230776],[71.57328535348606,-71.69650115980613],[71.9062882831748,-71.32422414157551],[72.45462690622392,-71.01070322686073],[73.08141035349209,-70.71676767998457],[73.3360201353942,-70.3640243531602],[73.86487674346913,-69.87418345146557],[74.49155683787271,-69.7762049358401],[75.62755984894497,-69.73703420016291],[76.62646528514685,-69.61941864026659],[77.6449044127551,-69.4626840211254],[78.13453860872059,-69.07076995862376],[78.42837080273213,-68.69844126396086],[79.11385867708393,-68.32621592216245],[80.09312706901486,-68.07150278739584],[80.93534956250787,-67.87554575614507],[81.48379153842151,-67.54238779715936],[82.05176720574147,-67.36606781017943],[82.77642581577041,-67.20928151460592],[83.77533125197229,-67.3072600302313],[84.67620649611663,-67.20928151460592],[85.65552656447986,-67.0917176311419],[86.75235883987486,-67.15047373465772],[87.4770174499038,-66.8761752320525],[87.98628869014024,-66.20991099051335],[88.35841067907396,-66.48426116955096],[88.8284078307685,-66.95456837983924],[89.67063032426151,-67.15047373465772],[90.63036502478619,-67.22886688244456],[91.59009972531081,-67.11130299898053],[92.60853885291917,-67.18969614676729],[93.54863650917295,-67.20928151460592],[94.175419956441,-67.11130299898053],[95.01759077350167,-67.17011077892866],[95.78147179564016,-67.38565317801806],[96.68239871621668,-67.24850392671549],[97.75964562377303,-67.24850392671549],[98.68020958862044,-67.11130299898053],[99.71818240763506,-67.24850392671549],[100.38418826701266,-66.91534596772976],[100.89335615438452,-66.58223968517635],[101.57889570516855,-66.30788950613874],[102.83241092327253,-65.5632837932452],[103.47867638551466,-65.70048472098007],[104.24255740765315,-65.97478322358539],[104.90845991416623,-66.32752655040966],[106.18156050010882,-66.93493133556831],[107.16088056847221,-66.95456837983924],[108.08139285688722,-66.95456837983924],[109.15863976444368,-66.8370044963753],[110.23583499556773,-66.69980356864036],[111.05847212122214,-66.42550506603504],[111.74395999557382,-66.13156951915889],[112.86037763880736,-66.09234710704932],[113.60467329310737,-65.8768047079599],[114.388088006652,-66.07276173921078],[114.8973075704562,-66.38628265392558],[115.60238081264643,-66.69980356864036],[116.69916141160925,-66.66063283296309],[117.38470096239323,-66.91534596772976],[118.57946007698129,-67.17011077892866],[119.83292361865298,-67.26808929455404],[120.87099979053218,-67.18969614676729],[121.65441450407693,-66.8761752320525],[122.32036868702235,-66.5626543173377],[123.22129560759888,-66.48426116955096],[124.12227420460763,-66.62146209728581],[125.1602470236223,-66.71938893647899],[126.10039635630832,-66.5626543173377],[127.00142662974937,-66.5626543173377],[127.88276818248724,-66.66063283296309],[128.80328047090242,-66.75861134858847],[129.70425906791118,-66.58223968517635],[130.78145429903535,-66.42550506603504],[131.79994510307594,-66.38628265392558],[132.93589643771585,-66.38628265392558],[133.85646040256327,-66.28830413830019],[134.7573873231398,-66.20996266694564],[135.03158247288044,-65.72007008881872],[135.0707532085577,-65.30857065847853],[135.69748497939358,-65.58286916108375],[135.8738049663734,-66.0335910035335],[136.20670454319767,-66.44509043387367],[136.618048944241,-66.77819671642712],[137.46027143773395,-66.95456837983924],[138.59622277237392,-66.89576059989113],[139.90844241756136,-66.8761752320525],[140.80942101457018,-66.81736745210438],[142.12169233619008,-66.81736745210438],[143.06184166887616,-66.79778208426575],[144.3740613140637,-66.8370044963753],[145.49042728086502,-66.91534596772976],[146.1955521994876,-67.22886688244456],[145.9996985211014,-67.60119557710746],[146.64606733620823,-67.89513112398362],[147.72326256733228,-68.13025889091168],[148.8396285341336,-68.38502370211063],[150.13231448791478,-68.56129201265819],[151.48370486877965,-68.71812998466407],[152.50224734925243,-68.87481292737299],[153.63819868389245,-68.8945016480762],[154.28456749899917,-68.56129201265819],[155.16585737530474,-68.83564219169571],[155.92979007387552,-69.14921478284288],[156.8111316266134,-69.38429087333856],[158.0255277854724,-69.48226938896394],[159.18101281151874,-69.59983327242796],[159.67069868391658,-69.99174733492958],[160.8066500185565,-70.22687510185754],[161.5704793642627,-70.5796184286819],[162.68689700749624,-70.73635304782312],[163.84243370997487,-70.71676767998457],[164.9196806175312,-70.77552378350038],[166.1144397321194,-70.75593841566175],[167.30909549384288,-70.8343315634485],[168.42561648994106,-70.97148081475115],[169.46358930895568,-71.2066602581115],[170.50166548083493,-71.40261728936227],[171.20679039945745,-71.69650115980613],[171.0892265159935,-72.08841522230776],[170.56042158435073,-72.44115854913203],[170.10995812406244,-72.89182871514947],[169.75736982653504,-73.24452036554155],[169.2873209984081,-73.65601979588172],[167.9751013532206,-73.81280609145523],[167.38748864162963,-74.16549774184729],[166.09480268784844,-74.3810401409367],[165.64439090399244,-74.77295420343825],[164.95885135320847,-75.14528289810123],[164.23419274317953,-75.45880381281603],[163.82279666570392,-75.8703032431562],[163.56823856023422,-76.24258026138682],[163.4702600446088,-76.69330210383656],[163.48989708887981,-77.06557912206718],[164.05787275619977,-77.45744150813653],[164.2733634788569,-77.82977020279942],[164.74346398341604,-78.18251352962378],[166.60412560451712,-78.31961110449416],[166.99578128485732,-78.75074757910517],[165.19387576727203,-78.90748300569071],[163.66621707585958,-79.12302540478012],[161.76638471908117,-79.16224781688967],[160.92416222558822,-79.73048186637106],[160.74789391504058,-80.20073740022715],[160.3169641461587,-80.57306609489007],[159.78821089094825,-80.94539478955305],[161.1200159039744,-81.27850107210648],[161.6292871442109,-81.69000050244665],[162.49099165267776,-82.06227752067727],[163.70533613510455,-82.39543547966299],[165.09594892807885,-82.7089563943778],[166.60412560451712,-83.02247730909258],[168.895665318068,-83.33599822380737],[169.40478152900764,-83.82589080193439],[172.28393395414932,-84.04143320102379],[172.477048781624,-84.11791432081569],[173.2240832868354,-84.41371021925441],[175.98567182851306,-84.15899708448774],[178.27721154206407,-84.47251799920252],[180.00000000000014,-84.71338],[180.00000000000014,-90],[-180,-90],[-180,-84.71338],[-179.94249935617904,-84.72144337355249],[-179.0586773346912,-84.13941171664918],[-177.25677181710583,-84.4529326313639],[-177.14080667326587,-84.41794122714832],[-176.8619929423891,-84.33381199537715],[-176.52395156055178,-84.2318107924755],[-176.23030346383024,-84.14320347486859],[-176.0846728180777,-84.09925912875833],[-175.93410061348723,-84.10159102776555],[-175.82988216866264,-84.11791432081569],[-174.3825028148157,-84.53432301222365],[-173.11655941474547,-84.11791432081569],[-172.8891055980128,-84.06101856886235],[-169.95122290757135,-83.88464690545021],[-168.99998898015875,-84.11791432081569],[-168.53019853419335,-84.23739023227456],[-167.02209937240343,-84.57049651482791],[-164.18214352115515,-84.8252096495946],[-161.92977454328147,-85.13873056430938],[-158.07137956442486,-85.37391000766972],[-155.1922529774992,-85.0995598286322],[-150.94209896543802,-85.29551685988297],[-148.5330728830716,-85.60903777459777],[-145.88891822633298,-85.31510222772161],[-143.10771847860045,-85.040752048684],[-142.89227943237563,-84.57049651482791],[-146.8290683664633,-84.53127410271844],[-150.06073157448395,-84.29614633579038],[-150.90292822976085,-83.90423227328884],[-153.5862011383002,-83.68868987419944],[-153.40990698953647,-83.23801970818198],[-153.03775916238652,-82.82652027784181],[-152.66563717345275,-82.4541915831789],[-152.86151669005505,-82.04269215283864],[-154.52629879455398,-81.7683936502334],[-155.2901798166924,-81.41565032340905],[-156.8374497141596,-81.10212940869425],[-154.40878658752223,-81.16093718864246],[-152.09766150613282,-81.00415089306887],[-150.64829260964262,-81.33730885205459],[-148.86599829811206,-81.04337330517843],[-147.2207498850195,-80.67104461051545],[-146.41774899619185,-80.33793832796209],[-146.7702864247313,-79.92643889762184],[-148.06294654029628,-79.65208871858431],[-149.5319008046251,-79.35820484814045],[-151.58841610411253,-79.29939706819225],[-153.3903216216978,-79.16224781688967],[-155.32937639058576,-79.06426930126429],[-155.97566769104418,-78.69193979915705],[-157.26830196839308,-78.37841888444225],[-158.0517683583701,-78.0256755576179],[-158.36513424378805,-76.88920745865505],[-157.87547420960647,-76.98723765071271],[-156.97457312724606,-77.30075856542751],[-155.32937639058576,-77.20272837336984],[-153.74283240457683,-77.06557912206718],[-152.92024695535468,-77.496663920246],[-151.3337804839943,-77.3987370810529],[-150.00194963275186,-77.1831430055312],[-148.74848609108034,-76.90884450292597],[-147.61248308000808,-76.57573822037253],[-146.1044089489901,-76.47775970474714],[-146.1435280082349,-76.10543101008425],[-146.49609127499053,-75.73315399185354],[-146.202309949967,-75.38041066502919],[-144.90962399618584,-75.20403900161705],[-144.32203712281108,-75.53719696060277],[-142.7943525931825,-75.341239929352],[-141.6387642142717,-75.08647511815303],[-140.20900652383625,-75.06688975031449],[-138.85759030475538,-74.96891123468902],[-137.50619992389056,-74.73378346776104],[-136.42890133990193,-74.51824106867164],[-135.2145826956913,-74.30269866958224],[-134.43119382036252,-74.36145477309806],[-133.74565426957867,-74.4398479208848],[-132.25716792873206,-74.30269866958224],[-130.9253112392736,-74.47901865656209],[-129.55428381413788,-74.45943328872345],[-128.24203833073415,-74.32228403742079],[-126.89062211165326,-74.42026255304626],[-125.40208247948588,-74.51824106867164],[-124.0114955247277,-74.47901865656209],[-122.56215246645371,-74.49860402440072],[-121.07361283428624,-74.51824106867164],[-119.70255957093441,-74.47901865656209],[-118.68414547409803,-74.18508310968593],[-117.4698009916713,-74.02834849054463],[-116.2163116117835,-74.24389088963403],[-115.02155249719542,-74.0675192262219],[-113.94433142785516,-73.71482757582984],[-113.29798845096448,-74.02834849054463],[-112.94545182986937,-74.3810401409367],[-112.29908301476269,-74.71419809992241],[-111.26105851931581,-74.42026255304626],[-110.06632524294373,-74.79253957127688],[-108.71490902386283,-74.91010345474089],[-107.55934648316813,-75.18445363377842],[-106.14914832235512,-75.12569753026258],[-104.87607357462876,-74.94932586685046],[-103.36794857462276,-74.98849660252765],[-102.01650651732567,-75.12569753026258],[-100.64553076862231,-75.30201751724243],[-100.11669999876337,-74.87093271906363],[-100.76304297565396,-74.53782643651027],[-101.25270300983563,-74.18508310968593],[-102.54533728718461,-74.10674163833147],[-103.11331295450455,-73.73441294366847],[-103.32875200072938,-73.36208424900556],[-103.68128862182449,-72.61753021254424],[-102.91748511433445,-72.75467946384683],[-101.60523963093083,-72.81343556736273],[-100.31252783893346,-72.75467946384683],[-99.13737993040012,-72.91141408298812],[-98.11888912635959,-73.20534962986427],[-97.68803687212602,-73.55804128025633],[-96.33659481482894,-73.61684906020446],[-95.04396053748005,-73.47969980890187],[-93.67290727412822,-73.28374277765101],[-92.43900326207904,-73.166178894187],[-91.42056413447071,-73.40130666111504],[-90.08873328322835,-73.3229135133283],[-89.22695126011303,-72.55872243259606],[-88.42395117872962,-73.0093925986135],[-87.26833696160261,-73.18576426202563],[-86.01482174349863,-73.08778574640024],[-85.19223629427648,-73.47969980890187],[-83.87999081087295,-73.51887054457907],[-82.66564632844623,-73.63643442804309],[-81.47091305207414,-73.85197682713249],[-80.68744666209699,-73.47969980890187],[-80.295790981757,-73.12695648207753],[-79.296885545555,-73.51887054457907],[-77.92585812041938,-73.42089202895369],[-76.90736731637875,-73.63643442804309],[-76.22187944202707,-73.96954071059652],[-74.8900485907848,-73.87161387140341],[-73.85202409533792,-73.65601979588172],[-72.8335332912975,-73.40130666111504],[-71.61921464708678,-73.26415740981247],[-70.20904232449007,-73.14654184991616],[-68.93591590033134,-73.0093925986135],[-67.95662167018426,-72.79385019952409],[-67.3690606350255,-72.4803292848093],[-67.13403622096203,-72.04924448663049],[-67.25154842799387,-71.6377450562903],[-67.56494015162798,-71.24583099378876],[-67.91747677272309,-70.85391693128713],[-68.23084265814092,-70.46205454521788],[-68.48545244004302,-70.10931121839351],[-68.54420854355885,-69.71739715589197],[-68.44628170436584,-69.32553476982272],[-67.97623287623901,-68.95320607515973],[-67.58449968125043,-68.54170664481956],[-67.42784257675751,-68.1498442587503],[-67.62367041692761,-67.71875946057149],[-67.74118262395925,-67.32684539806995],[-67.25154842799387,-66.8761752320525],[-66.70318396672866,-66.58223968517635],[-66.05681515162198,-66.20996266694564],[-65.37132727727021,-65.89639007579855],[-64.5682755194544,-65.60250620535469],[-64.17654232446583,-65.17142302206436],[-63.62815202498453,-64.89707284302685],[-63.00139441593248,-64.64230803182787],[-62.04168555362406,-64.58355192831205],[-61.414927944572014,-64.27003101359725],[-60.709854702381705,-64.07407398234648],[-59.88726925315976,-63.95651009888246],[-59.1625848049147,-63.70174528768349],[-58.59455746116228,-63.38822437296869],[-57.81114274761751,-63.27066048950467],[-57.22358171245904,-63.525425300703645],[-57.59572953960878,-63.858531583257076],[-58.614142829001025,-64.15246713013323]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:0},geometry:{type:"Polygon",coordinates:[[[-67.75,-53.85],[-66.45,-54.45],[-65.05,-54.69999999999988],[-65.5,-55.2],[-66.45,-55.25],[-66.95992,-54.89680999999989],[-67.29102999999989,-55.30124],[-68.14863,-55.61182999999988],[-69.2321,-55.49906],[-69.95809,-55.19843],[-71.00568,-55.05383],[-72.2639,-54.49514],[-73.2852,-53.957519999999896],[-74.66253,-52.83749],[-73.8381,-53.0474299999999],[-72.43418,-53.7154],[-71.10773,-54.07433],[-70.59178,-53.61583],[-70.26748,-52.93123],[-69.34565,-52.5183],[-68.63411,-52.63625],[-68.63401022758319,-52.636370458874374],[-68.25,-53.09999999999988],[-67.75,-53.85]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:.5},geometry:{type:"Polygon",coordinates:[[[-58.55,-51.1],[-57.75,-51.55],[-58.05,-51.9],[-59.4,-52.2],[-59.85,-51.85],[-60.7,-52.3],[-61.2,-51.85],[-60,-51.25],[-59.15,-51.5],[-58.55,-51.1]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:.5},geometry:{type:"Polygon",coordinates:[[[70.28,-49.71],[68.745,-49.775],[68.72,-49.2425],[68.8675,-48.83],[68.935,-48.625],[69.58000000000013,-48.94],[70.525,-49.065],[70.56,-49.255],[70.28,-49.71]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:0},geometry:{type:"Polygon",coordinates:[[[145.3979781434949,-40.79254851660599],[146.36412072162366,-41.13769540788334],[146.90858361225085,-41.00054615658078],[147.68925947488415,-40.80825815202269],[148.28906782449607,-40.87543751400213],[148.3598645367359,-42.062445163746446],[148.0173014670731,-42.407023614268624],[147.91405195535387,-43.21152231218851],[147.564564243764,-42.937688897473876],[146.87034305235497,-43.634597263362096],[146.66332726459368,-43.58085377377856],[146.04837772032036,-43.54974456153889],[145.43192955951062,-42.693776137056275],[145.2950903668017,-42.03360971452757],[144.71807132383069,-41.1625517718158],[144.74375451067968,-40.70397511165771],[145.3979781434949,-40.79254851660599]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:0},geometry:{type:"Polygon",coordinates:[[[173.02037479074082,-40.919052422856424],[173.24723432850223,-41.331998793300784],[173.95840538970285,-40.92670053483563],[174.2475867048083,-41.349155368821755],[174.24851688058945,-41.770008233406756],[173.87644656808808,-42.233184096038826],[173.22273969959585,-42.970038344088664],[172.71124637277077,-43.37228769304859],[173.08011274647023,-43.8533436012536],[172.30858361235252,-43.865694268571346],[171.45292524646365,-44.24251881284374],[171.18513797432726,-44.89710418068489],[170.61669721911662,-45.90892872495971],[169.83142215400935,-46.35577483498761],[169.33233117093428,-46.641235446967855],[168.41135379462864,-46.6199447568636],[167.76374474514685,-46.29019744240921],[166.67688602118423,-46.219917494492265],[166.50914432196467,-45.85270476662622],[167.04642418850327,-45.11094125750867],[168.3037634625969,-44.12397307716614],[168.94940880765157,-43.93581918719143],[169.66781456937318,-43.555325616226355],[170.52491987536618,-43.03168832781283],[171.12508996000403,-42.51275359473787],[171.56971398344322,-41.767424411792135],[171.94870893787194,-41.51441659929117],[172.09722700427878,-40.956104424809766],[172.798579543344,-40.49396209082347],[173.02037479074082,-40.919052422856424]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:0},geometry:{type:"Polygon",coordinates:[[[174.61200890533055,-36.15639739354056],[175.3366158389272,-37.20909799575827],[175.3575964704377,-36.52619394302121],[175.80888675364267,-36.79894215265769],[175.9584900251277,-37.555381768546155],[176.76319542877675,-37.8812533505787],[177.4388131045607,-37.961248467766495],[178.01035444570888,-37.579824721020216],[178.51709354076283,-37.6953732236248],[178.27473107331403,-38.5828125953732],[177.97046023997936,-39.166342868812976],[177.20699262929932,-39.145775648760846],[176.9399805036472,-39.44973642350158],[177.0329464053403,-39.87994272233149],[176.88582360260526,-40.065977878582174],[176.50801720611938,-40.60480803808959],[176.0124402204403,-41.28962411882151],[175.239567499083,-41.68830779395326],[175.06789839100944,-41.42589487077517],[174.65097293527865,-41.28182097754545],[175.22763024322367,-40.459235528323404],[174.90015669179016,-39.90893320084723],[173.8240466657442,-39.50885426204351],[173.8522619977755,-39.14660247167747],[174.5748018740804,-38.797683200842755],[174.74347374908106,-38.02780771255847],[174.6970166364508,-37.38112883885796],[174.2920284365794,-36.711092217761546],[174.31900353423558,-36.534823907213905],[173.84099653553582,-36.121980889634116],[173.0541711774596,-35.23712533950044],[172.6360054873538,-34.529106540669474],[173.00704227120949,-34.450661716450355],[173.55129845610767,-35.00618336358805],[174.32939049712624,-35.26549570082862],[174.61200890533055,-36.15639739354056]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:1},geometry:{type:"Polygon",coordinates:[[[167.12001142808688,-22.159990736583524],[166.7400346214449,-22.399976088146985],[166.18973229396872,-22.129708347260475],[165.4743754417522,-21.67960662199829],[164.8298153017757,-21.14981983814195],[164.16799523341373,-20.444746595951642],[164.0296057477361,-20.105645847252347],[164.45996707586275,-20.120011895429542],[165.02003624904214,-20.459991143477737],[165.46000939357518,-20.80002206795824],[165.77998986232646,-21.080004978115596],[166.59999148993384,-21.70001881275354],[167.12001142808688,-22.159990736583524]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:.5},geometry:{type:"Polygon",coordinates:[[[178.3736000000002,-17.33992],[178.71806000000018,-17.62846],[178.55271,-18.15059],[177.9326600000002,-18.28799],[177.38146,-18.16432],[177.28504000000018,-17.72465],[177.67087000000012,-17.38114],[178.12557000000018,-17.50481],[178.3736000000002,-17.33992]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:1.5},geometry:{type:"Polygon",coordinates:[[[179.36414266196428,-16.80135407694685],[178.72505936299726,-17.012041674368035],[178.59683859511725,-16.63915],[179.09660936299733,-16.433984277547438],[179.4135093629973,-16.379054277547397],[180.00000000000014,-16.06713266364244],[180.00000000000014,-16.55521656663916],[179.36414266196428,-16.80135407694685]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:1.5},geometry:{type:"Polygon",coordinates:[[[-179.9173693847653,-16.50178313564936],[-180,-16.55521656663916],[-180,-16.06713266364244],[-179.7933201090486,-16.02088225674123],[-179.9173693847653,-16.50178313564936]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:1.5},geometry:{type:"Polygon",coordinates:[[[167.8448767438451,-16.466333103097156],[167.5151811058229,-16.59784962327997],[167.18000776597782,-16.15999521247096],[167.21680138576963,-15.891846205308454],[167.8448767438451,-16.466333103097156]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:1},geometry:{type:"Polygon",coordinates:[[[167.1077124372015,-14.933920179913954],[167.27002811103026,-15.740020847234874],[167.0012073102479,-15.614602146062495],[166.79315799384094,-15.668810723536723],[166.64985924709558,-15.392703545801197],[166.62913699774649,-14.626497084209603],[167.1077124372015,-14.933920179913954]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:0},geometry:{type:"Polygon",coordinates:[[[50.05651085795725,-13.555761407122006],[50.217431268114154,-14.758788750876846],[50.476536899625586,-15.226512139550593],[50.377111443895984,-15.706069431219134],[50.20027469259324,-16.000263360256824],[49.860605503138714,-15.41425261806691],[49.67260664246098,-15.7102035458025],[49.86334435405021,-16.451036879138755],[49.77456424337274,-16.87504200609365],[49.49861209493409,-17.106035658438316],[49.435618523970305,-17.953064060134423],[49.041792433474,-19.118781019774474],[48.54854088724815,-20.49688811613413],[47.930749139198696,-22.391501153251085],[47.547723423051394,-23.781958916928488],[47.09576134622668,-24.94162973399048],[46.2824776548172,-25.178462823184148],[45.40950768411048,-25.60143442149308],[44.833573846217604,-25.346101169538926],[44.03972049334973,-24.98834522878228],[43.7637683449112,-24.460677178649973],[43.69777754087451,-23.574116306250573],[43.34565433123768,-22.776903985283866],[43.25418704608106,-22.05741301848417],[43.43329756040478,-21.336475111580185],[43.89368289569299,-21.163307386970146],[43.89637007017214,-20.830459486578164],[44.374325392439715,-20.072366224856353],[44.4643974139245,-19.435454196859055],[44.23242190936625,-18.961994724200878],[44.04297610858421,-18.331387220943185],[43.963084344261034,-17.409944756746754],[44.31246870298642,-16.85049570075492],[44.44651736835149,-16.216219170804536],[44.944936557806585,-16.179373874580435],[45.50273196796499,-15.97437346767859],[45.87299360533629,-15.793454278224672],[46.31224327981724,-15.780018405828855],[46.882182651564364,-15.210182386946343],[47.705129835812414,-14.594302666891764],[48.005214878131284,-14.091232598530382],[47.86904747904222,-13.663868503476635],[48.29382775248146,-13.78406788498748],[48.845060255738844,-13.089174899958692],[48.863508742067125,-12.487867933810477],[49.1946513201934,-12.040556735891968],[49.54351891459581,-12.469832858940592],[49.80898074727921,-12.895284925999562],[50.05651085795725,-13.555761407122006]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:0},geometry:{type:"Polygon",coordinates:[[[143.56181115130002,-13.763655694232213],[143.92209923723894,-14.548310642152003],[144.56371382057486,-14.171176039285882],[144.8949080751335,-14.594457696188641],[145.37472374896348,-14.984976495018373],[145.27199100156733,-15.428205254785794],[145.48525963763578,-16.285672295804773],[145.63703331927698,-16.784918308176614],[145.8889042502677,-16.90692636481765],[146.16030887266456,-17.761654554925244],[146.0636739442787,-18.28007252367732],[146.38747846901967,-18.95827402107591],[147.47108157774792,-19.48072275154678],[148.1776017600425,-19.95593922290277],[148.84841352762325,-20.39120981209726],[148.7174654481956,-20.633468926681616],[149.28942020080214,-21.260510756111103],[149.67833703023067,-22.342511895438392],[150.07738244038862,-22.12278370533332],[150.4829390810152,-22.556142266533016],[150.72726525289121,-22.40240488046466],[150.89955447815234,-23.462236830338682],[151.60917524638424,-24.076256198830762],[152.07353966695914,-24.457886651306197],[152.85519738180594,-25.26750131602303],[153.13616214417684,-26.07117319102619],[153.16194868389042,-26.641319268502443],[153.0929089703486,-27.260299574494525],[153.56946902894416,-28.110066827102116],[153.51210818910025,-28.995077406532758],[153.33909549378708,-29.45820159273245],[153.06924116435889,-30.35024016695482],[153.08960167868182,-30.92364185966545],[152.8915775901394,-31.640445651986056],[152.4500024762054,-32.550002536755244],[151.70911746643677,-33.04134205498643],[151.34397179586242,-33.81602345147385],[151.01055545471522,-34.310360202777986],[150.71413943908905,-35.17345997491681],[150.32821984273326,-35.67187916437193],[150.07521203023228,-36.420205580390515],[149.94612430236722,-37.109052422841245],[149.99728397033616,-37.42526051203524],[149.4238822776255,-37.772681166333484],[148.30462243061592,-37.80906137466698],[147.3817330263153,-38.21921721776755],[146.92212283751135,-38.60653207779512],[146.31792199115486,-39.035756524411454],[145.48965213438058,-38.593767999019065],[144.87697635312819,-38.417448012039216],[145.03221235573292,-37.896187839510986],[144.48568240781404,-38.08532358169927],[143.6099735861961,-38.80946542740533],[142.745426873953,-38.538267510737526],[142.17832970598195,-38.380034275059856],[141.60658165910476,-38.30851409276788],[140.6385787294133,-38.01933277766257],[139.99215823787435,-37.40293629328511],[139.80658816951407,-36.64360279718828],[139.5741475770653,-36.13836231867067],[139.0828080588341,-35.73275400161178],[138.12074791885632,-35.612296237939404],[138.44946170466503,-35.127261244447894],[138.2075643251067,-34.38472258884593],[137.7191703635162,-35.07682504653103],[136.82940555231474,-35.26053476332862],[137.35237104710856,-34.7073385556441],[137.50388634658836,-34.130267836240776],[137.89011600153768,-33.640478610978434],[137.81032759007914,-32.90000701266811],[136.99683719294043,-33.752771498348636],[136.37206912653167,-34.09476612725628],[135.98904341038437,-34.8901180966605],[135.20821251845413,-34.47867034275261],[135.2392183778292,-33.94795338311508],[134.61341678277464,-33.22277800876314],[134.0859037619392,-32.84807219821478],[134.2739026226171,-32.61723357516698],[132.99077680880984,-32.011224053680195],[132.28808068250495,-31.98264698662277],[131.32633060112093,-31.495803318001066],[129.5357938986397,-31.590422865527486],[128.24093753470228,-31.948488864877874],[127.10286746633832,-32.28226694105105],[126.14871382050123,-32.21596607842061],[125.08862348846569,-32.728751316052836],[124.22164798390494,-32.95948658623607],[124.0289465678886,-33.483847344701715],[123.65966678273074,-33.890179131812744],[122.8110364116337,-33.91446705498993],[122.1830644064228,-34.003402194964224],[121.2991907085026,-33.82103606540623],[120.58026818245807,-33.93017669040664],[119.89369510302825,-33.976065362281815],[119.29889936734881,-34.50936614353397],[119.00734093635802,-34.46414926527855],[118.5057178081008,-34.7468193499151],[118.02497195848954,-35.064732761374714],[117.29550744025747,-35.02545867283287],[116.625109084135,-35.02509693780685],[115.56434695847972,-34.386427911111554],[115.0268087097796,-34.19651702243894],[115.04861616420683,-33.62342538832203],[115.54512332566716,-33.48725798923296],[115.71467370001673,-33.25957162855495],[115.6793786967614,-32.90036874769413],[115.80164513556397,-32.20506235120703],[115.68961063035525,-31.61243702568379],[115.16090905157702,-30.601594333622458],[114.9970430847795,-30.03072478609417],[115.04003787644635,-29.461095472940798],[114.64197431850206,-28.810230808224716],[114.61649783738218,-28.516398614213045],[114.17357913620847,-28.11807667410733],[114.04888390508822,-27.33476531342714],[113.47749759323696,-26.543134047147902],[113.3389530782625,-26.116545098578484],[113.77835778204027,-26.54902516042918],[113.44096235560662,-25.62127817149316],[113.93690107631167,-25.9112346330829],[114.23285200404726,-26.298446140245886],[114.21616051641698,-25.786281019801123],[113.72125532435777,-24.998938897402127],[113.62534386602405,-24.683971042583153],[113.39352339076268,-24.38476449961327],[113.50204389857558,-23.806350192970257],[113.70699262904517,-23.560215345964068],[113.8434184102957,-23.05998748137874],[113.73655154831616,-22.47547535572538],[114.14975630092201,-21.755881036061012],[114.22530724493268,-22.517488295178723],[114.64776207891882,-21.829519952077007],[115.46016727097933,-21.49517343514856],[115.94737267462702,-21.06868783944371],[116.71161543179156,-20.701681817306834],[117.16631635952771,-20.62359872811382],[117.44154503791432,-20.74689869556225],[118.22955895393298,-20.374208265873236],[118.83608523974274,-20.263310642174844],[118.98780724495177,-20.044202569257322],[119.25249393115072,-19.95294198982984],[119.80522505094459,-19.976506442954985],[120.85622033089672,-19.68370777758919],[121.39985639860723,-19.239755547769732],[121.65513797412908,-18.705317885007133],[122.24166548064184,-18.197648614171854],[122.28662397673574,-17.798603204014015],[122.31277225147542,-17.254967136303463],[123.01257449757193,-16.40519988369587],[123.43378909718311,-17.26855803799623],[123.85934451710668,-17.069035332917267],[123.50324222218327,-16.596506036040466],[123.81707319549187,-16.111316013251994],[124.25828657439988,-16.327943617419564],[124.37972619028582,-15.567059828353976],[124.92615278534012,-15.075100192935409],[125.16727501841396,-14.68039560309009],[125.67008670461385,-14.510070082256021],[125.68579634003052,-14.230655612853838],[126.12514936737611,-14.347340996968953],[126.14282270721989,-14.095986830301229],[126.58258914602376,-13.952791436420497],[127.06586714081735,-13.817967624570926],[127.80463341686195,-14.276906019755131],[128.35968997610897,-14.869169610252271],[128.98554324759593,-14.875990899314758],[129.62147342337963,-14.969783623924556],[129.40960005098302,-14.420669854391122],[129.88864057832862,-13.618703301653497],[130.33946577364296,-13.357375583553477],[130.18350630098607,-13.107520033422304],[130.61779503796706,-12.536392103732481],[131.22349450086003,-12.183648776908214],[131.73509118054952,-12.302452894747162],[132.57529829318312,-12.114040622611014],[132.55721154188106,-11.603012383676699],[131.82469811414373,-11.2737818335452],[132.35722374891142,-11.128519382372744],[133.01956058159644,-11.376411228076847],[133.5508459819891,-11.786515394745138],[134.393068475482,-12.042365411022175],[134.678632440327,-11.941182956594702],[135.29849124566803,-12.248606052299053],[135.8826933127277,-11.962266940969798],[136.25838097548947,-12.04934172938161],[136.49247521377166,-11.857208754120393],[136.95162031468502,-12.351958916882836],[136.68512495335577,-12.887223402562057],[136.30540652887518,-13.291229750219898],[135.9617582541342,-13.324509372615893],[136.07761681533256,-13.724278252825783],[135.78383629775325,-14.223989353088214],[135.42866417861123,-14.7154322241839],[135.50018436090326,-14.997740573794445],[136.2951745952814,-15.550264987859123],[137.0653601421595,-15.870762220933358],[137.58047081924482,-16.215082289294088],[138.30321740127906,-16.80760426195276],[138.5851640158634,-16.806622409739177],[139.10854292211556,-17.06267913174537],[139.26057498591823,-17.371600843986187],[140.21524539607825,-17.710804945550066],[140.87546349503927,-17.369068698803943],[141.0711104676963,-16.832047214426723],[141.27409549373883,-16.388870131091693],[141.39822228410387,-15.840531508042588],[141.70218305884467,-15.044921156476931],[141.5633801617087,-14.56133310308961],[141.63552046118812,-14.270394789286286],[141.51986860571898,-13.698078301653823],[141.6509200380111,-12.944687595270565],[141.8426912782463,-12.74154753993129],[141.68699018775087,-12.407614434461152],[141.92862918514757,-11.877465915578796],[142.11848839738806,-11.328042087451621],[142.14370649634637,-11.042736504768243],[142.51526004452498,-10.668185723516729],[142.79731001197408,-11.157354831591533],[142.8667631369743,-11.784706719614931],[143.1159468934857,-11.905629571177911],[143.1586316265588,-12.325655612846205],[143.5221236512999,-12.834358412327433],[143.59715783098764,-13.400422051652598],[143.56181115130002,-13.763655694232213]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:1.5},geometry:{type:"Polygon",coordinates:[[[162.11902469304087,-10.482719008021135],[162.39864586817222,-10.82636728276212],[161.70003218001838,-10.820011081590238],[161.31979699121482,-10.204751478723225],[161.91738325423805,-10.446700534713756],[162.11902469304087,-10.482719008021135]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:1.5},geometry:{type:"Polygon",coordinates:[[[120.71560875863045,-10.239581394087878],[120.2950142762069,-10.258649997603627],[118.96780846565471,-9.557969252158045],[119.90030968636157,-9.361340427287516],[120.42575564990537,-9.665921319215798],[120.7755017436568,-9.969675388227458],[120.71560875863045,-10.239581394087878]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:1},geometry:{type:"Polygon",coordinates:[[[160.85222863183796,-9.872937106977105],[160.46258833235729,-9.895209649294841],[159.8494474632142,-9.794027194867368],[159.64000288313522,-9.63997975020527],[159.70294477766672,-9.242949720906779],[160.36295617089846,-9.40030445723555],[160.68851769433726,-9.610162448772911],[160.85222863183796,-9.872937106977105]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:1.5},geometry:{type:"Polygon",coordinates:[[[161.67998172428915,-9.599982191611375],[161.52939660059056,-9.78431202559645],[160.78825320866056,-8.91754322676492],[160.57999718652442,-8.320008640173967],[160.92002811100494,-8.320008640173967],[161.28000613835,-9.120011488484451],[161.67998172428915,-9.599982191611375]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:1},geometry:{type:"Polygon",coordinates:[[[124.43595014861941,-10.140000909061442],[123.57998172413667,-10.359987481327963],[123.45998904835503,-10.23999480554619],[123.55000939340746,-9.90001555749798],[123.98000898650812,-9.290026950724695],[124.96868248911628,-8.892790215697133],[125.08624637258029,-8.656887302284673],[125.94707238169835,-8.432094821815014],[126.64470421763852,-8.39824675866386],[126.9572432801398,-8.273344821814362],[127.3359281759746,-8.397316582882652],[126.96799197805652,-8.668256117388935],[125.92588504445868,-9.10600717533336],[125.0885201356011,-9.393173109579322],[124.43595014861941,-10.140000909061442]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:1},geometry:{type:"Polygon",coordinates:[[[117.90001834520777,-8.095681247594925],[118.2606164897405,-8.362383314653329],[118.87845991422213,-8.28068287519983],[119.12650678922316,-8.705824883665073],[117.97040164598931,-8.906639499551346],[117.27773074754904,-9.040894870645573],[116.74014082241669,-9.03293670007264],[117.08373742072533,-8.457157891476626],[117.63202436734215,-8.449303073768192],[117.90001834520777,-8.095681247594925]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:1},geometry:{type:"Polygon",coordinates:[[[122.90353722543611,-8.094234307490751],[122.75698286345633,-8.649807631060739],[121.25449059457017,-8.933666273639943],[119.92439090380961,-8.810417982623875],[119.92092858284607,-8.444858900591171],[120.71509199430764,-8.236964613480964],[121.34166873584658,-8.536739597206108],[122.00736453663043,-8.460620212440162],[122.90353722543611,-8.094234307490751]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:1},geometry:{type:"Polygon",coordinates:[[[159.8750272971986,-8.337320244991716],[159.91740197167795,-8.538289890174866],[159.1336771995394,-8.1141814103554],[158.58611372297477,-7.754823500197716],[158.21114953026486,-7.421872246941248],[158.35997765526545,-7.320017998893931],[158.82000125552779,-7.560003350457393],[159.64000288313522,-8.020026950719668],[159.8750272971986,-8.337320244991716]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:1.5},geometry:{type:"Polygon",coordinates:[[[157.53842573468924,-7.347819919466943],[157.33941979393327,-7.404767347852655],[156.90203047101485,-7.176874281445407],[156.49135786359133,-6.765943291860495],[156.54282759015402,-6.59933847415148],[157.1400004417189,-7.021638278840655],[157.53842573468924,-7.347819919466943]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:0},geometry:{type:"Polygon",coordinates:[[[108.62347863162901,-6.777673841990691],[110.53922732955331,-6.877357679881698],[110.75957563684594,-6.465186455921753],[112.61481123255643,-6.946035658397605],[112.97876834518812,-7.59421314863458],[114.47893517462117,-7.776527601760293],[115.70552697150114,-8.370806573116866],[114.56451134649652,-8.751816908404834],[113.4647335144609,-8.348947442257426],[112.55967247930104,-8.376180922075264],[111.52206139531253,-8.302128594600958],[110.58614953007432,-8.122604668819022],[109.4276672709552,-7.740664157749762],[108.69365522668139,-7.641600437046222],[108.27776329959639,-7.766657403192582],[106.45410200401616,-7.354899590690962],[106.28062422081237,-6.924899997590302],[105.36548628135554,-6.851416110871256],[106.05164594932708,-5.8959188777945],[107.2650085795402,-5.954985039904059],[108.0720910990747,-6.345762220895253],[108.48684614464938,-6.421984958525769],[108.62347863162901,-6.777673841990691]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:1.5},geometry:{type:"Polygon",coordinates:[[[134.72462446506668,-6.214400730009302],[134.21013390516893,-6.895237725454706],[134.11277550673103,-6.142467136259015],[134.29033572808586,-5.783057549669039],[134.4996252788679,-5.445042006047899],[134.72700158095213,-5.73758228925216],[134.72462446506668,-6.214400730009302]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:1},geometry:{type:"Polygon",coordinates:[[[155.88002566957843,-6.81999684003776],[155.5999910829888,-6.919990736522493],[155.16699425681517,-6.535931491729315],[154.72919152243836,-5.900828138862209],[154.51411421123973,-5.139117526880014],[154.6525036969173,-5.042430922061939],[154.75999067608447,-5.339983819198494],[155.06291792217937,-5.566791680527501],[155.54774620994178,-6.200654799019659],[156.01996544822484,-6.540013929880402],[155.88002566957843,-6.81999684003776]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:1},geometry:{type:"Polygon",coordinates:[[[151.98279585185455,-5.478063246282346],[151.4591068870087,-5.560280450058741],[151.30139041565386,-5.840728448106788],[150.7544470562767,-6.083762709175474],[150.2411967307539,-6.317753594593086],[149.70996300679334,-6.316513360218053],[148.8900647320505,-6.026040134305433],[148.31893680236075,-5.747142429226145],[148.4018257997569,-5.437755629094724],[149.29841190002085,-5.583741550319317],[149.8455619651273,-5.505503431829339],[149.9962504416903,-5.026101169457675],[150.1397558941649,-5.001348158389888],[150.23690758687357,-5.532220147324281],[150.80746707580815,-5.455842380396888],[151.089672072554,-5.113692722192383],[151.64788089417092,-4.757073662946183],[151.53786176982155,-4.167807305521976],[152.13679162008438,-4.14879037843852],[152.33874311748102,-4.312966403829861],[152.31869266175178,-4.867661228050764],[151.98279585185455,-5.478063246282346]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:1.5},geometry:{type:"Polygon",coordinates:[[[127.24921512258899,-3.45906503663889],[126.87492272349888,-3.79098276124958],[126.18380211802733,-3.607376397316571],[125.98903364471929,-3.177273451351326],[127.00065148326505,-3.129317722184496],[127.24921512258899,-3.45906503663889]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:1},geometry:{type:"Polygon",coordinates:[[[130.4713440288518,-3.09376433676762],[130.83483605359285,-3.858472181822762],[129.99054650280814,-3.446300957862832],[129.15524865124243,-3.362636813982263],[128.59068362845366,-3.428679294451257],[127.89889122936236,-3.393435967628207],[128.1358793478528,-2.843650404475014],[129.37099775606097,-2.802154229344652],[130.4713440288518,-3.09376433676762]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:1.5},geometry:{type:"Polygon",coordinates:[[[153.14003787659877,-4.499983412294114],[152.8272921083683,-4.766427097190999],[152.638673130503,-4.176127211120928],[152.40602583232496,-3.789742526874562],[151.95323693258362,-3.462062269711822],[151.38427941305005,-3.035421644710112],[150.66204959533886,-2.741486097833956],[150.93996544820456,-2.500002129734028],[151.4799841656546,-2.779985039891386],[151.82001509013512,-2.999971612157907],[152.2399894553711,-3.240008640153661],[152.64001671774255,-3.659983005389748],[153.01999352438472,-3.980015150573294],[153.14003787659877,-4.499983412294114]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:0},geometry:{type:"Polygon",coordinates:[[[134.1433679546478,-1.151867364103595],[134.4226273947531,-2.769184665542397],[135.45760298069476,-3.367752780779128],[136.2933142437188,-2.30704233155619],[137.44073774632753,-1.703513278819372],[138.3297274110448,-1.70268645590275],[139.18492068904297,-2.051295668143638],[139.92668419816042,-2.409051608900285],[141.00021040259188,-2.600151055515639],[142.7352466167915,-3.289152927263217],[144.58397098203326,-3.861417738463402],[145.27317955951,-4.373737888205028],[145.82978641172573,-4.876497897972683],[145.98192182839298,-5.465609226100028],[147.6480733583476,-6.083659356310818],[147.8911076194162,-6.61401458092233],[146.9709053895949,-6.721656589386356],[147.19187381407497,-7.388024183789994],[148.0846358583494,-8.044108168167611],[148.7341052593936,-9.104663588093771],[149.30683515848446,-9.07143564213007],[149.26663089416135,-9.514406019736029],[150.03872846903428,-9.684318129111702],[149.7387984560123,-9.872937106977105],[150.80162763895916,-10.29368661869752],[150.69057498596388,-10.582712904505968],[150.0283931825758,-10.652476088099945],[149.782310012002,-10.393267103723943],[148.9231376487173,-10.280922539921363],[147.91301842670802,-10.130440769087471],[147.13544315001226,-9.492443536012019],[146.5678808941506,-8.942554619994155],[146.04848107318494,-8.06741423913131],[144.74416792213808,-7.630128269077474],[143.8970878440097,-7.915330498896282],[143.28637576718435,-8.245491224809072],[143.4139132020807,-8.983068942911032],[142.62843143124425,-9.326820570516503],[142.06825890520028,-9.159595635620036],[141.0338517600139,-9.117892754760518],[140.14341515519263,-8.297167657100957],[139.12776655492812,-8.096042982621029],[138.88147667862503,-8.38093515384611],[137.61447391169284,-8.411682631059762],[138.03909915583526,-7.597882175327356],[138.6686214540148,-7.320224704623087],[138.40791385310237,-6.232849216337485],[137.92783979711086,-5.393365573756],[135.98925011611348,-4.546543877789063],[135.16459760959972,-4.462931410340872],[133.66288048719795,-3.538853448097527],[133.3677047059468,-4.024818617370315],[132.98395551974735,-4.112978610860281],[132.756940952689,-3.74628264731713],[132.75378869031928,-3.311787204607072],[131.9898043153162,-2.820551039240556],[133.0668445171435,-2.460417982598443],[133.78003095920357,-2.47984832114021],[133.69621178602617,-2.214541517753688],[132.2323734884943,-2.21252613689434],[131.83622195854477,-1.617161960459697],[130.94283979708288,-1.432522067880811],[130.51955814018007,-.937720228686075],[131.86753787651364,-.695461114101818],[132.3801164084168,-.369537855636977],[133.98554813042844,-.780210463060456],[134.1433679546478,-1.151867364103595]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:0},geometry:{type:"Polygon",coordinates:[[[125.24050052297159,1.419836127117605],[124.43703535369744,.427881171058957],[123.68550499887678,.235593166500877],[122.7230831238729,.431136786293337],[121.05672488818911,.381217352699352],[120.18308312386276,.237246812334206],[120.04086958219548,-.519657891444865],[120.93590538949078,-1.408905938323372],[121.47582075407618,-.955962009285116],[123.34056481332848,-.615672702643181],[123.2583992859845,-1.076213067228338],[122.82271528533167,-.930950616055881],[122.38852990121538,-1.516858005381124],[121.50827355355554,-1.904482924002423],[122.45457238168436,-3.186058444840967],[122.27189619353257,-3.529500013852712],[123.17096276254657,-4.683693129091722],[123.16233279835379,-5.340603936386046],[122.62851525277873,-5.634591159694494],[122.23639448454807,-5.282933037948297],[122.71956912647707,-4.46417164471589],[121.73823367725444,-4.851331475446585],[121.48946333220132,-4.574552504091315],[121.61917117725395,-4.188477878438675],[120.89818159391771,-3.602105401222829],[120.97238895068878,-2.62764291749491],[120.30545291552991,-2.931603692235726],[120.39004723519176,-4.097579034037309],[120.43071658740539,-5.528241062037779],[119.79654341031957,-5.673400160345651],[119.36690555224496,-5.379878024927805],[119.6536063986002,-4.459417412944958],[119.49883548388598,-3.494411716326525],[119.07834435432702,-3.487021986508765],[118.76776899625284,-2.801999200047689],[119.18097374885875,-2.147103773612798],[119.32339399625513,-1.353147067880485],[119.82599897672591,.154254462073482],[120.03570193896635,.566477362465704],[120.88577925016764,1.309222723796836],[121.666816847827,1.013943589681077],[122.92756676645186,.875192368977366],[124.0775224142429,.917101955566139],[125.06598921112183,1.643259182131544],[125.24050052297159,1.419836127117605]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:1},geometry:{type:"Polygon",coordinates:[[[128.68824873262074,1.132385972494006],[128.63595218314137,.258485826006179],[128.1201697124362,.356412665199272],[127.96803429576889,-.252077325037533],[128.37999881399972,-.780003757331301],[128.10001590384238,-.899996433113074],[127.69647464407504,-.266598402511505],[127.39949018769377,1.011721503092559],[127.60051150930909,1.810690822757181],[127.93237755748757,2.174596258956555],[128.00415612194084,1.628531398928331],[128.59455936087548,1.540810655112864],[128.68824873262074,1.132385972494006]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:0},geometry:{type:"Polygon",coordinates:[[[105.81765506390937,-5.852355645372413],[104.71038414919153,-5.873284600450646],[103.86821333213081,-5.037314955264989],[102.58426069540698,-4.220258884298204],[102.15617313030108,-3.61414600994685],[101.39911339722508,-2.799777113459186],[100.90250288290022,-2.05026213949786],[100.14198082886068,-.650347588710972],[99.2637398620603,.183141587724649],[98.97001102091335,1.042882391764536],[98.60135135294311,1.823506577965532],[97.69959760944991,2.453183905442017],[97.1769421732499,3.30879059489861],[96.42401655475729,3.868859768077911],[95.38087609251355,4.97078217205366],[95.29302615761733,5.479820868344817],[95.93686282754177,5.439513251157095],[97.4848820332771,5.246320909033912],[98.36916914265569,4.268370266126368],[99.14255862833593,3.59034963624083],[99.69399783732243,3.174328518075157],[100.64143354696168,2.099381211755698],[101.65801232300745,2.083697414555189],[102.49827111207324,1.398700466310203],[103.07684044801314,.56136139566884],[103.83839603069836,.104541734208667],[103.43764529827499,-.711945896002945],[104.01078860882407,-1.059211521004329],[104.36999148968496,-1.084843031421116],[104.53949018760224,-1.782371514496802],[104.88789269411407,-2.340425306816755],[105.622111444117,-2.42884368246807],[106.10859337771271,-3.06177662517895],[105.8574459167742,-4.305524997579809],[105.81765506390937,-5.852355645372413]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:0},geometry:{type:"Polygon",coordinates:[[[117.87562706916597,1.827640692548897],[118.99674726773819,.902219143066048],[117.8118583517178,.784241848143722],[117.47833865770608,.102474676917012],[117.52164350796662,-.80372323975331],[116.56004845587952,-1.487660821136231],[116.53379682827526,-2.483517347832901],[116.14808393764864,-4.012726332214015],[116.00085778204911,-3.657037448749108],[114.86480309454456,-4.106984144714417],[114.46865156459509,-3.495703627133835],[113.75567182826413,-3.43916961020652],[113.25699425664757,-3.118775729996955],[112.06812625534079,-3.478392022316086],[111.70329064336008,-2.994442233902646],[111.04824018762824,-3.049425957861203],[110.223846063276,-2.934032484553484],[110.07093550012436,-1.592874037282499],[109.57194786991406,-1.314906507984489],[109.09187381392255,-.459506524257151],[108.95265750532823,.415375474444346],[109.06913618371411,1.341933905437642],[109.6632601257738,2.006466986494985],[110.39613528853712,1.663774725751381],[111.1688529805975,1.850636704918784],[111.3700810079421,2.697303371588859],[111.79692833867293,2.885896511238073],[112.99561486211527,3.102394924324869],[113.71293541875875,3.893509426281128],[114.20401655482843,4.52587392823682],[114.59996137904872,4.900011298029924],[115.45071048386981,5.447729803891562],[116.22074100145105,6.143191229675523],[116.72510298061977,6.924771429873999],[117.12962609260049,6.928052883324568],[117.64339318244632,6.422166449403207],[117.68907514859231,5.987490139180181],[118.34769127815227,5.708695786965464],[119.18190392463995,5.407835598162151],[119.11069380094179,5.016128241389765],[118.43972700406411,4.966518866389606],[118.61832075406485,4.478202419447541],[117.88203494677018,4.137551377779488],[117.31323245653354,3.234428208830579],[118.04832970588544,2.287690131027361],[117.87562706916597,1.827640692548897]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:0},geometry:{type:"Polygon",coordinates:[[[126.37681359263749,8.414706325713254],[126.4785128113879,7.750354112168978],[126.53742394420058,7.189380601424574],[126.19677290253256,6.274294338400026],[125.8314205262291,7.293715318221842],[125.3638521668523,6.786485297060892],[125.68316084198372,6.049656887227243],[125.39651167206065,5.58100332277229],[124.21978763234242,6.161355495626168],[123.93871951710693,6.885135606306122],[124.24366214406129,7.360610459823661],[123.61021243702757,7.833527329942754],[123.29607140512528,7.418875637232773],[122.82550581267546,7.457374579290203],[122.08549930225573,6.899424139834835],[121.91992801319262,7.192119452335973],[122.31235884001714,8.034962063016408],[122.94239790251967,8.316236883981091],[123.48768761606354,8.693009751821194],[123.84115441293986,8.240324204944386],[124.60146976125023,8.514157619659017],[124.76461225799571,8.96040945071546],[125.47139082245164,8.986996975129628],[125.41211795461285,9.760334784377548],[126.22271447154318,9.286074327018838],[126.30663699758517,8.78248749433456],[126.37681359263749,8.414706325713254]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:1},geometry:{type:"Polygon",coordinates:[[[81.2180196471443,6.197141424988303],[80.34835696810447,5.968369859232141],[79.87246870312859,6.763463446474915],[79.69516686393516,8.200843410673372],[80.14780073437967,9.824077663609557],[80.83881798698664,9.268426825391174],[81.3043192890718,8.564206244333675],[81.78795901889143,7.523055324733178],[81.63732221876066,6.481775214051936],[81.2180196471443,6.197141424988303]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:1},geometry:{type:"Polygon",coordinates:[[[-60.935,10.11],[-61.77,10],[-61.95,10.09],[-61.66,10.365],[-61.68,10.76],[-61.104999999999876,10.89],[-60.895,10.855],[-60.935,10.11]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:1},geometry:{type:"Polygon",coordinates:[[[123.98243777882587,10.278778591345713],[123.6231832215328,9.950090643753299],[123.30992068897942,9.318268744336677],[122.99588300994165,9.0221886255204],[122.38005496631948,9.713360907424203],[122.58608890186716,9.981044826696106],[122.83708133350879,10.261156927934238],[122.94741051645192,10.88186839440803],[123.49884972543848,10.940624497923949],[123.33777428598475,10.267383938025347],[124.07793582570125,11.23272553145371],[123.98243777882587,10.278778591345713]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:1},geometry:{type:"Polygon",coordinates:[[[118.50458092659036,9.316382554558004],[117.17427453010075,8.367499904814665],[117.6644771668214,9.06688873945285],[118.38691369026176,9.684499619989225],[118.98734215706108,10.376292019080495],[119.51149620979757,11.369668077027214],[119.68967654833997,10.554291490109861],[119.029458449379,10.003653265823772],[118.50458092659036,9.316382554558004]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:1},geometry:{type:"Polygon",coordinates:[[[121.88354780485909,11.89175507247198],[122.48382124236153,11.582187404827508],[123.12021650603603,11.58366018314787],[123.10083784392654,11.165933742716476],[122.63771365772672,10.741308498574128],[122.00261030485959,10.441016750526089],[121.96736697803655,10.905691229694625],[122.03837039600555,11.415840969279941],[121.88354780485909,11.89175507247198]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:0},geometry:{type:"Polygon",coordinates:[[[125.50255171112352,12.16269460697825],[125.78346479706218,11.046121934447754],[125.01188398651229,11.31145457605038],[125.0327612651582,10.975816148314706],[125.27744917206022,10.358722032101312],[124.80181928924574,10.134678859899893],[124.7601680848185,10.837995103392203],[124.45910119028608,10.889929917845535],[124.30252160044174,11.49537099857713],[124.89101281138156,11.415582587118493],[124.87799035044398,11.794189968304906],[124.26676150929566,12.557760931849685],[125.22711632700785,12.535720933477194],[125.50255171112352,12.16269460697825]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:1.5},geometry:{type:"Polygon",coordinates:[[[121.52739383350351,13.06959015548452],[121.26219038298157,12.205560207564403],[120.83389611214662,12.70449616134242],[120.3234363139675,13.46641347905377],[121.18012820850211,13.429697373910443],[121.52739383350351,13.06959015548452]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:0},geometry:{type:"Polygon",coordinates:[[[121.3213082215236,18.504064642810903],[121.93760135303646,18.21855235439847],[122.24600630095429,18.478949896717097],[122.33695682178805,18.224882717354063],[122.17427941293326,17.810282701076375],[122.51565392465338,17.093504746971973],[122.25231082569391,16.262444362854012],[121.66278608610824,15.9310175643501],[121.50506961475347,15.124813544164624],[121.72882856657728,14.328376369682246],[122.25892540902734,14.218202216035976],[122.70127566944572,14.336541245984336],[123.95029503794032,13.78213064214097],[123.85510704965864,13.237771104378382],[124.1812886902849,12.997527370653472],[124.07741906137832,12.536676947474575],[123.29803510955227,13.027525539598898],[122.92865197153,13.552919826710408],[122.67135501514869,13.18583628992505],[122.03464969288055,13.784481919810247],[121.12638471891862,13.636687323455547],[120.62863732308332,13.857655747935553],[120.67938357959392,14.271015529838309],[120.99181928923056,14.525392767794983],[120.6933362163127,14.756670640517285],[120.56414513558306,14.396279201713824],[120.07042850146641,14.970869452367197],[119.92092858284607,15.40634674729074],[119.88377322802828,16.363704331929966],[120.28648766487882,16.03462881109533],[120.39004723519176,17.59908112229951],[120.71586714079197,18.505227362537454],[121.3213082215236,18.504064642810903]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:1},geometry:{type:"Polygon",coordinates:[[[-65.59100379094289,18.228034979723873],[-65.84716386581366,17.975905666571805],[-66.59993445500945,17.981822618069288],[-67.18416236028517,17.946553453030134],[-67.2424275376944,18.374460150622866],[-67.10067908391775,18.520601101144422],[-66.28243445500814,18.51476166429532],[-65.77130286320934,18.426679185453935],[-65.59100379094289,18.228034979723873]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:1},geometry:{type:"Polygon",coordinates:[[[-76.90256140817561,17.868237819891675],[-77.20634131540348,17.701116237859793],[-77.76602291534056,17.86159739834224],[-78.33771928578548,18.225967922432318],[-78.2177266100039,18.454532782459324],[-77.79736467152568,18.52421845140472],[-77.5696007961991,18.49052541755043],[-76.89661861846204,18.400866807524096],[-76.36535905628543,18.160700588447554],[-76.19965857614153,17.886867173732924],[-76.90256140817561,17.868237819891675]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:0},geometry:{type:"Polygon",coordinates:[[[-72.57967281766363,19.871500555902344],[-71.71236141629294,19.714455878167314],[-71.58730445014658,19.884910590082058],[-70.80670610216168,19.88028554939197],[-70.21436499701608,19.622885240146104],[-69.95081519232755,19.647999986239995],[-69.76925004747008,19.293267116772483],[-69.2221258205798,19.313214219637047],[-69.25434607611373,19.015196234609988],[-68.8094119940807,18.97907440843784],[-68.31794328476892,18.612197577381636],[-68.68931596543453,18.205142320218556],[-69.16494584824883,18.422648423735126],[-69.62398759629752,18.380712998930363],[-69.95293392605149,18.42830699307106],[-70.13323299831794,18.24591502529688],[-70.51713721381427,18.184290879788904],[-70.66929846869758,18.42688589118299],[-70.99995012071716,18.28332876227634],[-71.40020992703384,17.598564357976528],[-71.65766191271192,17.757572740138727],[-71.70830481635795,18.044997056546208],[-72.37247616238926,18.21496084235409],[-72.84441118029488,18.145611070218337],[-73.45455481636503,18.217906398994813],[-73.92243323433556,18.030992743394933],[-74.45803361682471,18.342549953682663],[-74.36992529976712,18.664907538319397],[-73.44954220243275,18.526052964751102],[-72.69493709989067,18.44579946540179],[-72.33488155789703,18.66842153571531],[-72.79164954292483,19.10162506761796],[-72.7841047838103,19.48359141690341],[-73.41502234566164,19.639550889560297],[-73.18979061551758,19.915683905511997],[-72.57967281766363,19.871500555902344]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:1},geometry:{type:"Polygon",coordinates:[[[110.3391878601515,18.678395087147578],[109.47520958866372,18.197700913968617],[108.65520796105616,18.5076819930714],[108.62621748254051,19.367887885001863],[109.11905561730808,19.82103851976936],[110.21159874882287,20.10125397387199],[110.78655073450224,20.077534491450052],[111.01005130416465,19.69592987719082],[110.57064660038677,19.255879218009312],[110.3391878601515,18.678395087147578]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:.5},geometry:{type:"Polygon",coordinates:[[[-155.54211,19.08348],[-155.68817,18.916190000000114],[-155.93665,19.05939],[-155.90806,19.338880000000103],[-156.07347,19.70294],[-156.02368,19.81422],[-155.85008,19.97729],[-155.91907,20.17395],[-155.86108,20.26721],[-155.78505,20.2487],[-155.40214,20.07975],[-155.22452,19.99302],[-155.06226,19.8591],[-154.80741,19.50871000000012],[-154.83147,19.45328],[-155.22217,19.23972000000012],[-155.54211,19.08348]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:1.5},geometry:{type:"Polygon",coordinates:[[[-156.07926,20.64397],[-156.41445,20.57241],[-156.58673,20.783],[-156.70167,20.8643],[-156.71055,20.92676],[-156.61258,21.01249],[-156.25711,20.91745],[-155.99566,20.76404],[-156.07926,20.64397]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:1.5},geometry:{type:"Polygon",coordinates:[[[-156.75824,21.17684],[-156.78933,21.06873],[-157.32521,21.09777],[-157.25027,21.21958],[-156.75824,21.17684]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:1},geometry:{type:"Polygon",coordinates:[[[-157.65283,21.32217],[-157.70703,21.26442],[-157.7786,21.27729],[-158.12667,21.31244],[-158.2538,21.53919],[-158.29265,21.57912],[-158.0252,21.71696],[-157.94161,21.65272],[-157.65283,21.32217]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:1.5},geometry:{type:"Polygon",coordinates:[[[-159.34512,21.982],[-159.46372,21.88299],[-159.80051,22.06533],[-159.74877,22.1382],[-159.5962,22.23618],[-159.36569,22.21494],[-159.34512,21.982]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:0},geometry:{type:"Polygon",coordinates:[[[-79.6795236884603,22.765303249598816],[-79.28148596873203,22.399201565027028],[-78.3474344550564,22.512166246017074],[-77.99329586456017,22.277193508385892],[-77.14642249216101,21.657851467367806],[-76.52382483590844,21.206819566324327],[-76.19462012399313,21.22056549731397],[-75.59822241891263,21.016624457274077],[-75.67106035022812,20.73509125414796],[-74.93389604358444,20.693905137611324],[-74.17802486845125,20.284627793859755],[-74.29664811877714,20.050378526280696],[-74.96159461129298,19.92343537035569],[-75.63468014189462,19.873774318923154],[-76.32365617542601,19.952890936762117],[-77.7554809231531,19.85548086189189],[-77.08510840524667,20.413353786698792],[-77.49265458851653,20.67310537361385],[-78.1372922431415,20.739948838783477],[-78.48282670766116,21.028613389565805],[-78.71986650258398,21.598113511638417],[-79.28499996612786,21.559175319906473],[-80.21747534861854,21.827324327068965],[-80.51753455272143,22.037078965741756],[-81.82094336620321,22.19205658618506],[-82.1699918281187,22.387109279870742],[-81.79500179719258,22.636964830002086],[-82.77589799674078,22.688150336187107],[-83.4944587877593,22.16851797127609],[-83.90880042187564,22.154565334557304],[-84.05215084505332,21.910575059491322],[-84.54703019889644,21.801227728761575],[-84.97491105827316,21.89602814380106],[-84.44706214062779,22.20494985604188],[-84.23035702181184,22.56575470630375],[-83.77823991569011,22.788118394455637],[-83.26754757356562,22.98304189706073],[-82.5104361640575,23.078746649665135],[-82.26815121125705,23.188610744717664],[-81.40445716014685,23.117271429938768],[-80.61876868358118,23.10598012948296],[-79.6795236884603,22.765303249598816]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:1},geometry:{type:"Polygon",coordinates:[[[-77.53465999999989,23.75975],[-77.78,23.71],[-78.03405,24.28615],[-78.40848,24.57564],[-78.19087,25.2103],[-77.89,25.17],[-77.54,24.340000000000117],[-77.53465999999989,23.75975]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:1},geometry:{type:"Polygon",coordinates:[[[121.17563235889273,22.790857245367135],[120.74707970589625,21.970571397382088],[120.22008344938368,22.814860948166682],[120.10618859261243,23.556262722258225],[120.6946798035523,24.538450832613734],[121.4950443868888,25.29545888925736],[121.95124393116154,24.99759593352698],[121.77781782438993,24.394273586519432],[121.17563235889273,22.790857245367135]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:1.5},geometry:{type:"Polygon",coordinates:[[[-77.82,26.58],[-78.91,26.42],[-78.97999999999988,26.79],[-78.51,26.87],[-77.85,26.84],[-77.82,26.58]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:1.5},geometry:{type:"Polygon",coordinates:[[[-77,26.590000000000117],[-77.17255,25.87918],[-77.35641,26.00735],[-77.34,26.53],[-77.78802,26.92516],[-77.79,27.04],[-77,26.590000000000117]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:1.5},geometry:{type:"Polygon",coordinates:[[[134.63842817600388,34.149233710256425],[134.76637902235856,33.80633474378368],[134.20341596897092,33.20117788342961],[133.7929500672765,33.52198517509768],[133.28026818250888,33.289570420864834],[133.01485802625788,32.704567369104694],[132.36311486219276,32.98938202568138],[132.37117638563026,33.46364248303999],[132.9243725933148,34.06029857028213],[133.49296837782228,33.94462087659667],[133.90410607313638,34.3649311386427],[134.63842817600388,34.149233710256425]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:1},geometry:{type:"Polygon",coordinates:[[[34.57647382990061,35.671595567358764],[33.90080447768426,35.24575592705759],[33.97361657078349,35.058506374647976],[34.004880812320124,34.97809784600187],[32.979827101378504,34.571869411755415],[32.490296258277596,34.70165477145653],[32.25666710788599,35.103232326796615],[32.73178022637754,35.14002594658842],[32.80247358575289,35.14550364841139],[32.94696089044092,35.3867033961337],[33.66722700372506,35.3732158473056],[34.57647382990061,35.671595567358764]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:1},geometry:{type:"Polygon",coordinates:[[[23.69998009613309,35.70500438083562],[24.246665073348765,35.368022365860156],[25.025015496528965,35.42499563246207],[25.76920779796427,35.35401805270908],[25.745023227651643,35.179997666966216],[26.290002882601726,35.299990342748],[26.164997592887744,35.00499542900988],[24.72498213064236,34.91998769788961],[24.735007358506948,35.08499054619767],[23.51497846852817,35.27999156345095],[23.69998009613309,35.70500438083562]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:1},geometry:{type:"Polygon",coordinates:[[[15.520376010813834,38.23115509699156],[15.16024295417182,37.44404551853782],[15.30989790208909,37.1342194687318],[15.099988234119536,36.6199872909954],[14.335228712632016,36.996630967754726],[13.826732618880015,37.104531358380115],[12.431003859108785,37.612949937483705],[12.57094363775522,38.126381130519604],[13.74115644700467,38.03496552179544],[14.761249220446246,38.143873602850505],[15.520376010813834,38.23115509699156]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:1},geometry:{type:"Polygon",coordinates:[[[9.21001183435635,41.209991360024304],[9.809975213264977,40.5000088567661],[9.669518670295645,39.17737641047188],[9.21481774255949,39.240473334300134],[8.806935662479702,38.90661774347848],[8.4283024430772,39.17184703221662],[8.38825320805094,40.37831085871878],[8.159998406617746,40.9500072291637],[8.709990675500194,40.89998444270523],[9.21001183435635,41.209991360024304]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:0},geometry:{type:"Polygon",coordinates:[[[140.9763875673053,37.14207428644016],[140.59976972876214,36.343983466124456],[140.7740743348826,35.842877102190215],[140.25327925024519,35.138113918593746],[138.97552778539622,34.66760000257611],[137.21759891169128,34.60628591566177],[135.7929830262689,33.46480520276671],[135.12098270074543,33.84907115328906],[135.07943484918277,34.59654490817482],[133.340316196832,34.37593821872085],[132.15677086805132,33.90493337659652],[130.98614464734348,33.8857614202162],[132.00003624891005,33.149992377244615],[131.33279015515737,31.450354519164847],[130.68631798718602,31.029579169228327],[130.20241987520498,31.41823761649539],[130.44767622286216,32.31947459566564],[129.8146916037189,32.61030955660436],[129.40846316947253,33.29605581311759],[130.35393517468466,33.604150702441785],[130.87845096244715,34.23274282484013],[131.88422936414392,34.74971385348792],[132.61767296766251,35.43339305270939],[134.6083008159778,35.73161774346579],[135.67753787652893,35.527134100886826],[136.72383060114245,37.30498423924038],[137.3906116070045,36.827390651998826],[138.85760216690622,37.827484646143546],[139.4264046571429,38.215962225897556],[140.0547900738121,39.43880748143647],[139.88337934789988,40.56331248632361],[140.30578250545372,41.19500519465964],[141.3689734234267,41.378559882160374],[141.91426313697056,39.991616115878685],[141.88460086483505,39.18086456965142],[140.95948937394584,38.17400096287659],[140.9763875673053,37.14207428644016]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:1},geometry:{type:"Polygon",coordinates:[[[9.56001631026922,42.15249197037946],[9.229752231491858,41.38000682226445],[8.775723097375447,41.58361196549441],[8.544212680707801,42.256516628583],[8.746009148807588,42.62812185319396],[9.39000084802899,43.009984849614824],[9.56001631026922,42.15249197037946]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:0},geometry:{type:"Polygon",coordinates:[[[143.91016198137956,44.17409983985374],[144.61342654843966,43.9608828802175],[145.32082523008316,44.38473297787553],[145.54313724180278,43.262088324550604],[144.0596618999999,42.98835826270064],[143.18384972551726,41.99521474869917],[141.61149092017249,42.67879059505617],[141.06728641170665,41.58459381770791],[139.95510623592108,41.56955597591096],[139.81754357316,42.563758856774484],[140.31208703019328,43.33327261003265],[141.38054894426008,43.38882477474638],[141.67195234595394,44.772125352551484],[141.967644891528,45.55148346616136],[143.14287031470982,44.510358384776964],[143.91016198137956,44.17409983985374]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:1},geometry:{type:"Polygon",coordinates:[[[-63.6645,46.55001],[-62.9393,46.41587],[-62.01208,46.44314],[-62.50391,46.03339000000011],[-62.87433,45.96818],[-64.1428,46.39265],[-64.39261,46.72747],[-64.01486,47.03601],[-63.6645,46.55001]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:1},geometry:{type:"Polygon",coordinates:[[[-61.806305,49.10506000000012],[-62.29318,49.08717],[-63.58926,49.40069],[-64.51912,49.87304],[-64.17322,49.95718],[-62.85829,49.70641000000012],[-61.835585,49.28855],[-61.806305,49.10506000000012]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:1},geometry:{type:"Polygon",coordinates:[[[-123.51000158755117,48.51001089130341],[-124.01289078839959,48.3708462591415],[-125.65501277733837,48.825004584338586],[-125.95499446679277,49.179995835967645],[-126.8500044358719,49.530000311880514],[-127.02999344954442,49.81499583597005],[-128.05933630436624,49.99495901142657],[-128.44458410710206,50.53913768167604],[-128.35841365625544,50.770648098343685],[-127.30858109602998,50.55257355407204],[-126.69500097721232,50.400903225295394],[-125.7550066738232,50.29501821552947],[-125.4150015875588,49.95000051533259],[-124.92076818911936,49.47527497008349],[-123.92250870832112,49.06248362893581],[-123.51000158755117,48.51001089130341]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:0},geometry:{type:"Polygon",coordinates:[[[-56.13403581401704,50.687009792679305],[-56.795881720595276,49.81230866149096],[-56.14310502788422,50.150117499382844],[-55.47149227560297,49.93581533466846],[-55.82240108908101,49.58712860777899],[-54.93514258484558,49.31301097268684],[-54.4737753973437,49.55669118915918],[-53.47654944519127,49.24913890237406],[-53.786013759971325,48.51678050393372],[-53.08613399922626,48.687803656603535],[-52.958648240762244,48.1571642116144],[-52.6480987209041,47.53554840757559],[-53.06915829121834,46.655498765645035],[-53.52145626485296,46.61829173439483],[-54.17893551290254,46.80706574155698],[-53.96186865906057,47.62520701760192],[-54.24048214376205,47.75227936460763],[-55.4007730780115,46.884993801453135],[-55.99748084168584,46.91972036395322],[-55.291219041552694,47.389562486351],[-56.250798712780636,47.63254507098739],[-57.325229254777014,47.57280711525809],[-59.26601518414688,47.6033478867424],[-59.419494188053704,47.899453843774864],[-58.7965864732075,48.25152537697937],[-59.231624518456556,48.52318838153789],[-58.39180497906523,49.12558055276426],[-57.35868974468596,50.71827403421594],[-56.73865007183201,51.28743825947862],[-55.87097693543521,51.63209422464928],[-55.406974249886616,51.588272610065644],[-55.60021826844209,51.31707469339801],[-56.13403581401704,50.687009792679305]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:1},geometry:{type:"Polygon",coordinates:[[[-132.7100078844312,54.04000931542345],[-132.71000850490572,54.040009263721345],[-132.7100076974615,54.040009263721345],[-132.7100078844312,54.04000931542345],[-131.7499895840034,54.12000438090914],[-132.049480347351,52.984621487024526],[-131.1790425218266,52.180432847698285],[-131.57782954982312,52.18237071390925],[-132.18042842677858,52.639707139692405],[-132.54999243231387,53.10001496033223],[-133.05461117875552,53.41146881775529],[-133.2396644827927,53.851080227262315],[-133.1800040417118,54.169975490935315],[-132.7100078844312,54.04000931542345]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:0},geometry:{type:"Polygon",coordinates:[[[143.64800744036282,50.747600409541604],[144.6541475770857,48.97639069273748],[143.1739278505173,49.30655141865037],[142.5586682476501,47.861575018905],[143.5334924664041,46.83672801369249],[143.50527713437262,46.13790761980948],[142.74770063697392,46.740764878926456],[142.09203006405457,45.96675527605879],[141.90692508358504,46.80592886004655],[142.01844282447095,47.780132961612935],[141.90444461483506,48.85918854429957],[142.13580000220574,49.61516307229735],[142.1799833518153,50.95234243428192],[141.59407596249005,51.93543488220254],[141.68254601457366,53.30196645772887],[142.60693403541083,53.762145087287905],[142.20974897681546,54.22547597921695],[142.654786411713,54.36588084575388],[142.91461551327663,53.704577541714826],[143.26084760963212,52.74076040303913],[143.23526777564766,51.75666026468875],[143.64800744036282,50.747600409541604]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:0},geometry:{type:"Polygon",coordinates:[[[-6.788856573910806,52.260117906292436],[-8.561616583683502,51.6693012558994],[-9.97708574059024,51.820454820353035],[-9.166282517930767,52.86462881124265],[-9.688524542672383,53.88136261658536],[-8.327987433291923,54.66451894796859],[-7.572167934590993,55.13162221945498],[-6.73384701173606,55.1728600124238],[-5.661948614921926,54.554603176483766],[-6.197884894220977,53.86756500916334],[-6.032985398777498,53.15316417094431],[-6.788856573910806,52.260117906292436]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:1},geometry:{type:"Polygon",coordinates:[[[12.690006137755631,55.60999095318087],[12.089991082414713,54.80001455343802],[11.043543328504313,55.36486379660417],[10.903913608451688,55.779954738988835],[12.370904168353377,56.11140737570892],[12.690006137755631,55.60999095318087]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:1},geometry:{type:"Polygon",coordinates:[[[-153.00631405333692,57.11584219016589],[-154.00509029845813,56.73467682558106],[-154.5164027577701,56.9927489284467],[-154.67099280497115,57.4611957871725],[-153.7627795074415,57.81657461204375],[-153.2287294179212,57.968968410872435],[-152.56479061583514,57.901427313866975],[-152.14114722390644,57.591058661522084],[-153.00631405333692,57.11584219016589]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:0},geometry:{type:"Polygon",coordinates:[[[-3.005004848635195,58.635000108466244],[-4.073828497728016,57.55302480735523],[-3.055001796877661,57.69001902936094],[-1.959280564776833,57.68479970969949],[-2.219988165689387,56.87001740175353],[-3.119003058271119,55.973793036515474],[-2.085009324543051,55.909998480851186],[-1.114991013992238,54.624986477265395],[-.430484991854115,54.46437612570216],[.184981316742125,53.32501414653095],[.469976840831777,52.92999949809189],[1.681530795914824,52.739520168664],[1.559987827164292,52.09999848083609],[1.050561557630999,51.806760565795685],[1.449865349950301,51.28942780212188],[.550333693045673,50.765738837276075],[-.78751746255864,50.774988918656305],[-2.489997524414463,50.50001862243124],[-2.956273972983951,50.6968799912471],[-3.617448085942328,50.22835561787272],[-4.542507900399158,50.341837063185665],[-5.245023159191049,49.959999904981174],[-5.776566941745301,50.159677639356914],[-4.309989793301924,51.21000112568916],[-3.414850633142038,51.426008612669165],[-4.984367234710788,51.593466091510976],[-5.267295701508885,51.99140045837467],[-4.222346564134853,52.301355699261364],[-4.770013393564113,52.84000499125554],[-4.579999152026915,53.49500377055509],[-3.092079637047021,53.40444082296355],[-2.945008510744373,53.9849997015466],[-3.630005458989331,54.615012925833014],[-4.844169073903004,54.79097117778693],[-5.082526617849226,55.06160065369937],[-4.719112107756644,55.50847260194328],[-5.047980922862138,55.783985500707445],[-5.58639767091114,55.31114614523682],[-5.644998745130181,56.275014960344805],[-6.149980841486354,56.78500967063346],[-5.786824713555205,57.81884837506456],[-5.009998745127575,58.63001333275005],[-4.211494513353585,58.55084503847905],[-3.005004848635195,58.635000108466244]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:1.5},geometry:{type:"Polygon",coordinates:[[[-165.5791641917336,59.90998688418756],[-166.1927701487673,59.75444082298907],[-166.848337368822,59.94140615502104],[-167.45527706609008,60.213069159579476],[-166.46779212142465,60.384169826897875],[-165.67442969466367,60.29360687930634],[-165.5791641917336,59.90998688418756]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:1.5},geometry:{type:"Polygon",coordinates:[[[-79.26582,62.158675],[-79.65752,61.63308],[-80.09956,61.718100000000135],[-80.36215,62.01649],[-80.315395,62.085565000000116],[-79.92939,62.3856],[-79.52002,62.36371],[-79.26582,62.158675]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:1.5},geometry:{type:"Polygon",coordinates:[[[-81.89824999999988,62.7108],[-83.06857,62.15922000000012],[-83.77461999999989,62.18231],[-83.99367,62.4528],[-83.25048,62.91409000000013],[-81.87699,62.90458],[-81.89824999999988,62.7108]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:1.5},geometry:{type:"Polygon",coordinates:[[[-171.7316568675394,63.78251536727592],[-171.11443356024535,63.59219106714491],[-170.49111243394074,63.694975490973604],[-169.68250545965358,63.43111562769124],[-168.6894394603007,63.29750621200051],[-168.77194088445472,63.18859813094545],[-169.52943986720516,62.9769314642779],[-170.29055620021597,63.19443756779455],[-170.671385667991,63.37582184513897],[-171.55306311753878,63.31778921167509],[-171.79111060289128,63.40584585230059],[-171.7316568675394,63.78251536727592]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:.5},geometry:{type:"Polygon",coordinates:[[[-85.16130794954995,65.6572846543929],[-84.97576371940588,65.21751821558891],[-84.46401201041942,65.37177236598026],[-83.88262630891967,65.10961782496364],[-82.7875768704387,64.76669302027469],[-81.64201371939265,64.45513580998696],[-81.55344031444437,63.97960928003724],[-80.81736121287886,64.0574856635011],[-80.10345130076652,63.725981350348604],[-80.9910198635956,63.41124603947489],[-82.54717810741701,63.65172231714524],[-83.10879757356506,64.1018757188398],[-84.10041663281388,63.5697118190981],[-85.52340471061905,63.0523790554241],[-85.8667687649824,63.63725291610356],[-87.22198320183665,63.54123810490515],[-86.35275977247127,64.03583323837071],[-86.22488644076515,64.82291697860828],[-85.88384782585479,65.73877838811705],[-85.16130794954995,65.6572846543929]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:0},geometry:{type:"Polygon",coordinates:[[[-14.508695441129134,66.45589223903139],[-14.739637417041536,65.80874827744037],[-13.609732224979695,65.12667104761994],[-14.909833746794817,64.36408193628864],[-17.79443803554335,63.678749091233925],[-18.656245896874964,63.496382961675835],[-19.972754685942732,63.643634955491535],[-22.76297197111009,63.96017894149537],[-21.778484259517597,64.40211579045547],[-23.955043911219065,64.89112986923348],[-22.1844026351703,65.08496816676032],[-22.227423265053233,65.37859365504275],[-24.326184047939222,65.61118927678845],[-23.650514695723075,66.26251902939524],[-22.134922451250816,66.4104686550468],[-20.57628373867948,65.73211212835153],[-19.056841600001576,66.2766008571949],[-17.79862382655901,65.99385325790976],[-16.16781897629204,66.5267923041358],[-14.508695441129134,66.45589223903139]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:1},geometry:{type:"Polygon",coordinates:[[[-75.86588,67.14886],[-76.98687,67.09873],[-77.2364,67.58809000000011],[-76.81166,68.14856000000012],[-75.89521,68.28721],[-75.1145,68.01036],[-75.10333,67.58202],[-75.21597,67.44425],[-75.86588,67.14886]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:0},geometry:{type:"Polygon",coordinates:[[[-175.01425,66.58435],[-174.33983,66.3355600000001],[-174.57182,67.06219],[-171.85731,66.91308],[-169.89958,65.97724],[-170.89107,65.54139],[-172.53025,65.43791],[-172.555,64.46079],[-172.95533,64.25269],[-173.89184,64.2826],[-174.65392,64.63125],[-175.98353,64.92288],[-176.20716,65.35667],[-177.22266,65.52024],[-178.35993,65.39052],[-178.90332,65.74044],[-178.68611,66.11211],[-179.88377,65.87456],[-179.43268,65.40411],[-180,64.97970870219845],[-180,68.96363636363645],[-177.55,68.20000000000013],[-174.92825,67.20589],[-175.01425,66.58435]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:1.5},geometry:{type:"Polygon",coordinates:[[[-95.64768120380043,69.10769035832178],[-96.2695212038006,68.75704035832175],[-97.61740120380057,69.06003035832171],[-98.43180120380055,68.95070035832171],[-99.79740120380055,69.40003035832171],[-98.91740120380055,69.71003035832189],[-98.21826120380061,70.14354035832184],[-97.15740120380048,69.8600303583219],[-96.55740120380045,69.68003035832177],[-96.25740120380044,69.49003035832177],[-95.64768120380043,69.10769035832178]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:1},geometry:{type:"Polygon",coordinates:[[[180.00000000000014,70.83219920854668],[178.9034250000001,70.78114],[178.7253,71.0988],[180.00000000000014,71.51571433642826],[180.00000000000014,70.83219920854668]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:0},geometry:{type:"Polygon",coordinates:[[[-178.69378,70.89302],[-180,70.83219920854668],[-180,71.51571433642826],[-179.871875,71.55762],[-179.02433,71.55553],[-177.577945,71.26948],[-177.663575,71.13277],[-178.69378,70.89302]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:0},geometry:{type:"Polygon",coordinates:[[[-90.54711914062494,69.49768066406259],[-90.55151367187494,68.47509765625003],[-89.21508789062491,69.25872802734386],[-88.0195922851562,68.61511230468756],[-88.31750488281244,67.87347412109375],[-87.35009765624994,67.19873046875006],[-86.30609130859366,67.92150878906264],[-85.57659912109372,68.7844848632813],[-85.52191162109378,69.88208007812497],[-84.10076904296872,69.80548095703128],[-82.62249755859372,69.65832519531261],[-81.28039550781247,69.16210937500003],[-81.22021484374997,68.66571044921884],[-81.96429443359366,68.13250732421875],[-81.25927734375003,67.5972900390625],[-81.38647460937491,67.11090087890622],[-83.34448242187503,66.41168212890625],[-84.7354125976562,66.25732421875011],[-85.76940917968744,66.55828857421886],[-86.06762695312497,66.05627441406261],[-87.03137207031241,65.21307373046889],[-87.32318115234366,64.77569580078136],[-88.48291015624997,64.09912109375009],[-89.91442871093741,64.03271484375006],[-90.70397949218744,63.610290527343864],[-90.77001953124997,62.96032714843747],[-91.93341064453122,62.83508300781256],[-93.15698242187497,62.024719238281364],[-94.24151611328116,60.898681640625],[-94.62927246093741,60.110290527343835],[-94.68450927734366,58.948913574218835],[-93.2150268554687,58.7821044921875],[-92.7645874023437,57.845703125000085],[-92.29699707031244,57.08709716796881],[-90.89770507812497,57.284729003906335],[-89.03948974609372,56.8516845703125],[-88.03979492187494,56.47167968750014],[-87.32421874999989,55.99908447265625],[-86.07122802734378,55.72387695312503],[-85.01177978515616,55.30267333984389],[-83.36047363281241,55.24487304687514],[-82.27282714843741,55.148315429687585],[-82.4362182617187,54.28228759765625],[-82.125,53.277099609375],[-81.4006958007812,52.15789794921878],[-79.91290283203122,51.208496093750085],[-79.14300537109372,51.533874511718835],[-78.60192871093741,52.56207275390628],[-79.1242065429687,54.14147949218764],[-79.82958984374991,54.66772460937514],[-78.2286987304687,55.136474609375085],[-77.09558105468747,55.8375244140625],[-76.54138183593747,56.5343017578125],[-76.62310791015622,57.20269775390631],[-77.3021850585937,58.05212402343764],[-78.5169067382812,58.80468750000006],[-77.33666992187497,59.85272216796878],[-77.77270507812491,60.757873535156364],[-78.10681152343753,62.31970214843753],[-77.41058349609375,62.55047607421878],[-75.69622802734372,62.27850341796878],[-74.66821289062491,62.181091308593835],[-73.83990478515622,62.44390869140631],[-72.90850830078116,62.1051025390625],[-71.67700195312491,61.52532958984381],[-71.37371826171872,61.13708496093747],[-69.5903930664062,61.061523437500114],[-69.62030029296872,60.221313476562614],[-69.2879028320312,58.95727539062506],[-68.37451171874997,58.801086425781335],[-67.64978027343744,58.212097167968835],[-66.20178222656241,58.76727294921878],[-65.24517822265628,59.870727539062585],[-64.58349609374991,60.33569335937506],[-63.80468749999997,59.44268798828131],[-62.502380371093665,58.167114257812614],[-61.396484375,56.967529296875085],[-61.798583984374915,56.339477539062614],[-60.46850585937494,55.77551269531264],[-59.56958007812494,55.2041015625],[-57.975097656249915,54.94549560546878],[-57.333190917968665,54.62652587890639],[-56.93688964843747,53.7802734375],[-56.15808105468744,53.64752197265625],[-55.756286621093665,53.27050781250006],[-55.68328857421872,52.146728515625085],[-56.409179687499915,51.77069091796875],[-57.126892089843665,51.419677734375114],[-58.77478027343744,51.06427001953131],[-60.03308105468747,50.24291992187503],[-61.72357177734372,50.080505371093864],[-63.86248779296872,50.291076660156364],[-65.36328124999997,50.29827880859381],[-66.39898681640616,50.228881835937585],[-67.23632812499991,49.51147460937503],[-68.51110839843741,49.068481445312614],[-69.95361328125,47.74487304687503],[-71.10449218749997,46.82171630859378],[-70.25518798828116,46.98608398437497],[-68.65002441406247,48.30010986328128],[-66.55242919921875,49.133117675781335],[-65.05621337890616,49.23291015625014],[-64.17102050781241,48.742492675781335],[-65.11547851562503,48.070922851562614],[-64.79852294921872,46.993103027343864],[-64.47210693359366,46.238525390625085],[-63.173278808593665,45.73907470703125],[-61.52069091796869,45.88391113281256],[-60.51812744140622,47.00787353515628],[-60.44860839843747,46.28271484375003],[-59.80279541015622,45.92047119140625],[-61.03979492187497,45.26531982421878],[-63.25469970703122,44.670288085937585],[-64.24658203124994,44.26550292968753],[-65.36407470703116,43.54528808593753],[-66.12341308593744,43.61871337890628],[-66.16168212890622,44.465087890625114],[-64.42547607421866,45.292114257812614],[-66.0260009765625,45.259277343750085],[-67.13739013671872,45.13751220703125],[-66.96459960937497,44.80969238281256],[-68.03247070312494,44.32531738281264],[-69.05999755859372,43.98010253906247],[-70.11608886718747,43.68408203124997],[-70.6900024414062,43.03009033203128],[-70.81488037109366,42.86529541015628],[-70.82501220703116,42.33508300781256],[-70.49499511718747,41.805114746093864],[-70.0800170898437,41.780090332031335],[-70.18499755859366,42.14508056640628],[-69.88488769531244,41.92291259765631],[-69.96502685546872,41.63708496093764],[-70.64001464843744,41.475097656250085],[-71.1203002929687,41.49450683593753],[-71.85998535156247,41.32012939453125],[-72.29498291015616,41.270080566406364],[-72.87640380859372,41.220703125000114],[-73.71002197265622,40.93109130859381],[-72.24121093749991,41.11950683593753],[-71.94500732421866,40.93011474609378],[-73.34490966796866,40.63012695312506],[-73.9819946289062,40.62811279296889],[-73.95227050781247,40.75067138671881],[-74.25671386718741,40.47351074218756],[-73.96240234374991,40.42767333984375],[-74.17840576171866,39.709289550781335],[-74.90600585937494,38.939514160156364],[-74.98040771484372,39.19647216796872],[-75.20001220703128,39.248474121093835],[-75.52807617187503,39.49847412109381],[-75.32000732421872,38.960083007812585],[-75.08349609374997,38.78131103515631],[-75.05670166015622,38.404113769531364],[-75.37738037109366,38.01550292968753],[-75.94018554687497,37.21691894531256],[-76.03118896484375,37.2567138671875],[-75.72198486328122,37.93707275390625],[-76.23278808593747,38.31927490234389],[-76.34997558593747,39.150085449218864],[-76.54272460937497,38.71771240234389],[-76.32928466796872,38.08331298828139],[-76.9600219726562,38.23291015625],[-76.30157470703116,37.918090820312585],[-76.25872802734372,36.96649169921881],[-75.97180175781241,36.897277832031335],[-75.8679809570312,36.55133056640639],[-75.7274780273437,35.550720214843864],[-76.36309814453116,34.80847167968753],[-77.39758300781247,34.51208496093753],[-78.05487060546872,33.925476074218864],[-78.55432128906247,33.86132812500006],[-79.06060791015622,33.49407958984375],[-79.2034912109375,33.158508300781364],[-80.30126953124991,32.50927734375014],[-80.86499023437491,32.03332519531256],[-81.33630371093741,31.44049072265628],[-81.49041748046866,30.730102539062642],[-81.31372070312494,30.03552246093753],[-80.97998046874997,29.180114746093807],[-80.53558349609364,28.472106933593807],[-80.53002929687497,28.040100097656307],[-80.05651855468744,26.880126953125142],[-80.08801269531247,26.205688476562642],[-80.13146972656244,25.816894531250057],[-80.38098144531247,25.20629882812503],[-80.67999267578116,25.080078125000057],[-81.17211914062494,25.201293945312642],[-81.33001708984366,25.640075683593807],[-81.71002197265622,25.870117187500085],[-82.23999023437489,26.73010253906253],[-82.70507812499997,27.49511718750003],[-82.85528564453122,27.88629150390625],[-82.65002441406244,28.550109863281307],[-82.92999267578116,29.100097656250142],[-83.70959472656247,29.93670654296875],[-84.09997558593744,30.09008789062503],[-85.10882568359372,29.63629150390625],[-85.2877807617187,29.68609619140628],[-85.7730102539062,30.152709960937585],[-86.40002441406241,30.400085449218835],[-87.53027343749994,30.27447509765625],[-88.41778564453122,30.384887695312642],[-89.18048095703116,30.31610107421878],[-89.60491943359372,30.176330566406307],[-89.41369628906247,29.894287109375114],[-89.4299926757812,29.488708496093807],[-89.21759033203128,29.29107666015628],[-89.40820312499991,29.159729003906335],[-89.77929687499994,29.307128906250057],[-90.15460205078122,29.11749267578125],[-90.88018798828116,29.148681640625085],[-91.62670898437497,29.67712402343753],[-92.4990844726562,29.552307128906364],[-93.2263793945312,29.783874511718892],[-93.84838867187497,29.713684082031392],[-94.69000244140622,29.48010253906253],[-95.60028076171872,28.73870849609378],[-96.59399414062494,28.307495117187557],[-97.14001464843741,27.830078125000057],[-97.36999511718744,27.38012695312503],[-97.38000488281244,26.690124511718864],[-97.3300170898437,26.210083007812642],[-97.14019775390614,25.86950683593753],[-97.1386108398437,25.86791992187497],[-97.1417846679687,25.865905761718807],[-97.52807617187491,24.99212646484378],[-97.70288085937491,24.27227783203128],[-97.77600097656247,22.932678222656392],[-97.87237548828128,22.44427490234378],[-97.69897460937491,21.898681640625114],[-97.3889770507812,21.41107177734378],[-97.1892700195312,20.635498046875],[-96.52551269531244,19.890930175781307],[-96.29211425781241,19.320495605468835],[-95.90087890624997,18.828125],[-94.83898925781241,18.562683105468835],[-94.4257202148437,18.144287109375142],[-93.54858398437491,18.423889160156392],[-92.78607177734372,18.524902343750057],[-92.03729248046866,18.7047119140625],[-91.40789794921878,18.876098632812614],[-90.7717895507812,19.284118652343892],[-90.53350830078122,19.867492675781307],[-90.45147705078122,20.707519531250085],[-90.27862548828116,20.999877929687557],[-89.60131835937491,21.26171875000003],[-88.54388427734366,21.493713378906335],[-87.65838623046864,21.45892333984375],[-87.05187988281241,21.543518066406364],[-86.81201171874991,21.33148193359372],[-86.84588623046866,20.84991455078128],[-87.38330078124994,20.255493164062614],[-87.62097167968747,19.646484375000114],[-87.4367065429687,19.472473144531307],[-87.58648681640616,19.040100097656335],[-87.83721923828116,18.25988769531247],[-88.09057617187497,18.516723632812585],[-88.29998779296872,18.500122070312585],[-88.29632568359366,18.353271484375085],[-88.10681152343741,18.348693847656335],[-88.12341308593741,18.076721191406364],[-88.28527832031253,17.644287109375057],[-88.19787597656247,17.489501953125142],[-88.30261230468741,17.1317138671875],[-88.23950195312503,17.036071777343864],[-88.35540771484372,16.5308837890625],[-88.55181884765616,16.265502929687614],[-88.73242187499991,16.233703613281392],[-88.93060302734366,15.887329101562642],[-88.60461425781247,15.706481933593864],[-88.51831054687497,15.855529785156278],[-88.22497558593741,15.72772216796875],[-88.12109374999997,15.688720703125114],[-87.90179443359366,15.864501953125028],[-87.61560058593744,15.878906250000114],[-87.52288818359366,15.797302246093892],[-87.36767578124997,15.846923828125],[-86.90319824218741,15.7567138671875],[-86.44091796874997,15.782897949218807],[-86.11920166015628,15.893493652343778],[-86.0018920898437,16.005493164062557],[-85.6832885742187,15.953674316406364],[-85.44396972656241,15.885681152343778],[-85.18237304687491,15.9093017578125],[-84.98370361328122,15.995910644531278],[-84.52697753906247,15.857299804687585],[-84.36822509765616,15.8350830078125],[-84.06298828124994,15.648315429687642],[-83.77398681640616,15.424072265625],[-83.41040039062494,15.270874023437642],[-83.14721679687497,14.995910644531307],[-83.23321533203122,14.899902343749972],[-83.28417968749991,14.676696777343864],[-83.18212890624991,14.310729980468736],[-83.41247558593744,13.9700927734375],[-83.51977539062494,13.567687988281293],[-83.5521850585937,13.127075195312528],[-83.49847412109366,12.869323730468892],[-83.47332763671878,12.419128417968835],[-83.62609863281244,12.320922851562614],[-83.71960449218747,11.893127441406378],[-83.65087890624991,11.629089355468821],[-83.85540771484372,11.373291015625057],[-83.80889892578116,11.103088378906364],[-83.6555786132812,10.938903808593906],[-83.4022827148437,10.395507812499986],[-83.01568603515622,9.993103027343778],[-82.54620361328122,9.566284179687571],[-82.18707275390616,9.207519531250071],[-82.20758056640616,8.9957275390625],[-81.80859375000003,8.950683593750156],[-81.71411132812497,9.032104492187628],[-81.43920898437491,8.786315917968764],[-80.94732666015628,8.858520507812614],[-80.5219116210937,9.111083984375142],[-79.9146118164062,9.312683105468892],[-79.57330322265622,9.611694335937585],[-79.02117919921866,9.552917480468807],[-79.05841064453122,9.454711914062571],[-78.50091552734372,9.420471191406236],[-78.05590820312497,9.2476806640625],[-77.7294921875,8.9468994140625],[-77.35327148437491,8.670471191406378],[-76.83660888671878,8.638671875],[-76.08630371093747,9.336914062500142],[-75.67462158203116,9.44329833984385],[-75.66467285156247,9.77410888671875],[-75.4804077148437,10.619079589843764],[-74.90692138671866,11.0831298828125],[-74.2766723632812,11.10211181640635],[-74.19720458984366,11.31048583984375],[-73.41467285156247,11.227111816406236],[-72.62780761718747,11.73211669921885],[-72.23822021484372,11.955688476562628],[-71.7540893554687,12.437316894531406],[-71.39978027343741,12.376098632812486],[-71.13739013671872,12.11309814453125],[-71.33160400390616,11.776306152343793],[-71.35998535156247,11.540100097656406],[-71.94702148437494,11.423278808593821],[-71.6207885742187,10.969482421875028],[-71.6329956054687,10.446472167968764],[-72.07409667968747,9.865722656250057],[-71.69561767578116,9.072326660156364],[-71.2645874023437,9.137329101562571],[-71.0399780273437,9.860107421875156],[-71.35009765624991,10.211914062500057],[-71.40057373046878,10.969116210937543],[-70.15521240234372,11.375488281250142],[-70.29382324218744,11.846923828125085],[-69.9431762695312,12.162292480468736],[-69.5842895507812,11.459716796875071],[-68.88299560546872,11.443481445312557],[-68.23327636718747,10.885681152343892],[-68.19409179687491,10.554687500000085],[-67.29620361328116,10.545898437500071],[-66.22778320312497,10.648681640625043],[-65.65521240234375,10.200927734375128],[-64.89038085937491,10.077270507812571],[-64.32940673828122,10.389709472656335],[-64.31799316406241,10.641479492187585],[-63.07928466796869,10.701721191406307],[-61.88092041015622,10.715698242187614],[-62.7301025390625,10.420288085937642],[-62.38848876953122,9.948303222656293],[-61.58868408203119,9.87310791015625],[-60.830505371093665,9.381286621093835],[-60.67120361328122,8.580322265625014],[-60.15008544921869,8.602905273437585],[-59.75830078124994,8.367126464843807],[-59.101684570312415,7.99932861328125],[-58.48291015624997,7.347717285156378],[-58.454895019531165,6.832885742187585],[-58.078125,6.809082031250128],[-57.54217529296869,6.321289062500043],[-57.147399902343665,5.973083496093864],[-55.94927978515622,5.772888183593764],[-55.84179687499997,5.953125],[-55.033203124999915,6.025329589843849],[-53.95800781249997,5.756530761718807],[-53.618408203125,5.646484375000057],[-52.882080078125,5.409912109375],[-51.82330322265622,4.565917968750014],[-51.657775878906165,4.156311035156349],[-51.31707763671872,4.203491210937656],[-51.06970214843747,3.650512695312628],[-50.508789062499915,1.901489257812642],[-49.97399902343744,1.736511230468892],[-49.94708251953119,1.046325683593793],[-50.69927978515622,.223083496093764],[-50.38818359374994,-.078369140624986],[-48.62048339843747,-.235412597656207],[-48.58441162109372,-1.237792968749929],[-47.82489013671869,-.581604003906207],[-46.566589355468665,-.940979003906236],[-44.90570068359369,-1.551696777343722],[-44.41760253906244,-2.137695312499943],[-44.581604003906165,-2.691284179687429],[-43.418701171874915,-2.383117675781236],[-41.47259521484372,-2.911987304687443],[-39.97857666015625,-2.872985839843707],[-38.500305175781165,-3.700622558593736],[-37.22320556640622,-4.820922851562415],[-36.45288085937494,-5.109375],[-35.5977783203125,-5.149475097656179],[-35.235412597656165,-5.464904785156222],[-34.895996093749915,-6.738220214843693],[-34.72998046874994,-7.343200683593665],[-35.12817382812497,-8.996398925781165],[-35.636901855468665,-9.649291992187429],[-37.0465087890625,-11.040710449218679],[-37.68359374999994,-12.171203613281193],[-38.42388916015622,-13.038085937499929],[-38.67388916015619,-13.057678222656222],[-38.95318603515625,-13.793395996093679],[-38.88232421874997,-15.666992187499943],[-39.161010742187415,-17.208374023437486],[-39.26727294921869,-17.86767578124993],[-39.583496093749915,-18.26220703124993],[-39.76080322265619,-19.59912109374997],[-40.774719238281165,-20.90447998046878],[-40.94470214843744,-21.937316894531207],[-41.75408935546869,-22.370605468749986],[-41.988281249999915,-22.970092773437486],[-43.074707031249915,-22.96771240234365],[-44.64782714843744,-23.35198974609378],[-45.35211181640619,-23.79681396484372],[-46.47210693359369,-24.08898925781253],[-47.64898681640625,-24.88519287109368],[-48.495483398437415,-25.87701416015618],[-48.6409912109375,-26.62371826171865],[-48.47467041015625,-27.175903320312415],[-48.6614990234375,-28.18609619140622],[-48.88842773437494,-28.674072265624957],[-49.58728027343744,-29.224487304687415],[-50.69689941406247,-30.984375],[-51.57617187499994,-31.777709960937457],[-52.256103515624915,-32.24530029296871],[-52.71209716796869,-33.19659423828121],[-53.37359619140622,-33.76831054687504],[-53.806396484374915,-34.39678955078121],[-54.93579101562497,-34.95257568359378],[-55.67401123046869,-34.75268554687503],[-56.21520996093744,-34.85980224609371],[-57.13970947265628,-34.430480957031236],[-57.81781005859372,-34.462524414062486],[-58.42700195312497,-33.90948486328122],[-58.495422363281165,-34.43151855468747],[-57.22576904296872,-35.288024902343736],[-57.36230468749994,-35.97741699218746],[-56.73748779296872,-36.4130859374999],[-56.78820800781247,-36.90148925781243],[-57.749084472656165,-38.18389892578118],[-59.23181152343747,-38.7202148437499],[-61.237426757812415,-38.92840576171865],[-62.335876464843665,-38.82769775390615],[-62.12579345703119,-39.42407226562503],[-62.33050537109372,-40.17260742187503],[-62.145996093749915,-40.676879882812415],[-62.74578857421878,-41.028686523437415],[-63.77050781249994,-41.16680908203119],[-64.7321166992187,-40.80261230468754],[-65.11798095703122,-41.064270019531165],[-64.97857666015622,-42.0579833984374],[-64.30340576171866,-42.35900878906254],[-63.75592041015628,-42.04370117187493],[-63.45800781249994,-42.56311035156246],[-64.37878417968747,-42.873474121093665],[-65.18182373046866,-43.49530029296869],[-65.32879638671866,-44.501281738281236],[-65.565185546875,-45.03680419921868],[-66.50988769531247,-45.03961181640621],[-67.29382324218741,-45.551879882812415],[-67.58050537109366,-46.30169677734371],[-66.59698486328116,-47.03387451171865],[-65.64099121093747,-47.23608398437493],[-65.98510742187491,-48.13330078124993],[-67.16619873046872,-48.69732666015621],[-67.8161010742187,-49.869689941406214],[-68.72869873046872,-50.264221191406214],[-69.13848876953122,-50.73248291015622],[-68.81549072265622,-51.77111816406246],[-68.1500244140625,-52.34997558593753],[-68.57147216796866,-52.29937744140623],[-69.46130371093747,-52.291870117187415],[-69.9426879882812,-52.537902832031236],[-70.84509277343747,-52.899169921874915],[-71.00628662109366,-53.83319091796866],[-71.42980957031241,-53.85638427734367],[-72.55792236328116,-53.53137207031242],[-73.70269775390625,-52.835083007812415],[-74.94677734374991,-52.26269531249992],[-75.26000976562494,-51.62927246093743],[-74.97662353515616,-51.043395996093736],[-75.47967529296872,-50.37829589843748],[-75.60797119140616,-48.673706054687486],[-75.18267822265622,-47.71191406249997],[-74.12658691406247,-46.93920898437494],[-75.64440917968741,-46.64758300781253],[-74.6920776367187,-45.763977050781165],[-74.35168457031241,-44.103027343749986],[-73.2402954101562,-44.45489501953128],[-72.71771240234372,-42.38330078124993],[-73.38891601562497,-42.11749267578115],[-73.70129394531241,-43.36578369140618],[-74.33190917968747,-43.22497558593747],[-74.01788330078122,-41.79479980468743],[-73.67712402343747,-39.94219970703128],[-73.21759033203116,-39.25860595703128],[-73.50549316406241,-38.28289794921869],[-73.58801269531244,-37.15631103515618],[-73.1666870117187,-37.123779296874915],[-72.55310058593744,-35.50878906249997],[-71.86169433593747,-33.90911865234365],[-71.43847656249997,-32.41888427734372],[-71.668701171875,-30.92059326171865],[-71.36999511718747,-30.09570312500003],[-71.48980712890616,-28.86138916015622],[-70.90509033203122,-27.640380859375043],[-70.72497558593741,-25.70587158203122],[-70.4039916992187,-23.628906249999915],[-70.09118652343744,-21.39331054687493],[-70.16442871093744,-19.756408691406165],[-70.37249755859366,-18.34790039062497],[-71.37518310546866,-17.773803710937486],[-71.46197509765616,-17.363403320312457],[-73.44451904296872,-16.359375],[-75.23779296874994,-15.265686035156193],[-76.0092163085937,-14.649291992187415],[-76.4234008789062,-13.823181152343707],[-76.25921630859366,-13.534973144531207],[-77.10620117187491,-12.222717285156207],[-78.09210205078116,-10.3776855468749],[-79.03692626953128,-8.386596679687486],[-79.44592285156241,-7.930786132812443],[-79.76049804687494,-7.194274902343707],[-80.53747558593747,-6.541687011718707],[-81.25,-6.136779785156236],[-80.92626953124994,-5.690490722656179],[-81.41088867187491,-4.736694335937486],[-81.09960937499991,-4.036376953124957],[-80.30249023437497,-3.404785156249986],[-79.7702026367187,-2.657470703124972],[-79.9865112304687,-2.220703124999986],[-80.36871337890616,-2.685180664062429],[-80.96771240234366,-2.246887207031193],[-80.76477050781241,-1.965026855468736],[-80.93359375000003,-1.057373046874943],[-80.58331298828128,-.906677246093679],[-80.39929199218747,-.283691406249972],[-80.02081298828116,.360473632812571],[-80.09057617187497,.768493652343864],[-79.54278564453122,.982910156250142],[-78.85528564453122,1.380920410156335],[-78.99090576171872,1.691284179687628],[-78.61779785156244,1.766479492187486],[-78.66210937499991,2.267272949218849],[-78.42761230468741,2.629699707031378],[-77.93151855468744,2.696716308593764],[-77.51037597656244,3.325073242187585],[-77.12768554687494,3.849670410156406],[-77.4962768554687,4.087707519531406],[-77.30761718749991,4.668090820312628],[-77.53320312499997,5.582885742187656],[-77.31878662109378,5.845275878906349],[-77.47668457031241,6.691101074218778],[-77.88159179687497,7.223876953125071],[-78.21490478515622,7.512329101562628],[-78.42907714843747,8.052124023437642],[-78.18200683593747,8.319274902343835],[-78.43548583984372,8.387695312500028],[-78.62207031249994,8.718078613281307],[-79.12030029296872,8.996093749999986],[-79.55780029296866,8.932495117187585],[-79.76049804687494,8.584472656250156],[-80.16448974609372,8.333312988281264],[-80.38262939453116,8.298522949218864],[-80.48071289062494,8.090270996093892],[-80.00360107421872,7.547485351562514],[-80.27661132812503,7.419677734375],[-80.4210815429687,7.271484375],[-80.88641357421872,7.220520019531392],[-81.05950927734372,7.817871093750114],[-81.18969726562497,7.647888183593835],[-81.51947021484372,7.706726074218736],[-81.72131347656241,8.108886718750071],[-82.13140869140628,8.17547607421885],[-82.39086914062491,8.29248046875],[-82.82000732421872,8.290893554687614],[-82.85089111328122,8.073913574218764],[-82.96569824218744,8.225097656250128],[-83.50842285156253,8.4468994140626],[-83.71148681640622,8.656921386718878],[-83.59631347656241,8.830505371093892],[-83.63262939453122,9.051513671875085],[-83.90991210937494,9.2908935546876],[-84.30340576171878,9.487487792968793],[-84.64758300781253,9.615478515625057],[-84.71337890624994,9.908081054687571],[-84.97558593749997,10.08673095703125],[-84.91137695312494,9.796081542968778],[-85.11090087890622,9.557128906250071],[-85.33947753906253,9.834472656250085],[-85.66070556640622,9.93328857421885],[-85.7974243164062,10.134887695312585],[-85.79168701171866,10.439270019531307],[-85.65930175781241,10.754272460937656],[-85.9417114257812,10.895324707031321],[-85.71252441406241,11.088500976562528],[-86.05841064453116,11.403503417968878],[-86.52587890624997,11.8068847656251],[-86.74591064453114,12.14410400390635],[-87.16748046875003,12.458312988281236],[-87.66851806640616,12.909912109375114],[-87.55749511718741,13.064697265625028],[-87.39239501953122,12.914123535156378],[-87.31658935546864,12.984680175781364],[-87.48937988281247,13.297485351562614],[-87.79309082031253,13.384521484374986],[-87.9041137695312,13.149108886718878],[-88.48327636718744,13.163879394531278],[-88.84320068359372,13.25970458984385],[-89.25671386718747,13.458679199218878],[-89.81237792968741,13.520690917968906],[-90.09558105468747,13.735473632812486],[-90.60858154296866,13.909912109375085],[-91.23242187500003,13.927917480468736],[-91.68969726562494,14.126281738281236],[-92.22772216796872,14.538879394531264],[-93.359375,15.615478515625114],[-93.87518310546872,15.940307617187614],[-94.69158935546878,16.20111083984375],[-95.25018310546872,16.12829589843753],[-96.05340576171866,15.752075195312642],[-96.55737304687494,15.65350341796875],[-97.26361083984366,15.9171142578125],[-98.01300048828114,16.10729980468753],[-98.94769287109374,16.566101074218864],[-99.6973876953124,16.706298828125114],[-100.82952880859378,17.171081542968835],[-101.66607666015618,17.649108886718864],[-101.91851806640618,17.916076660156307],[-102.47808837890622,17.97589111328125],[-103.50097656249996,18.292297363281392],[-103.9174804687499,18.748718261718892],[-104.99200439453116,19.316284179687585],[-105.49298095703118,19.946899414062614],[-105.73138427734366,20.43408203125],[-105.39770507812491,20.531677246093864],[-105.50061035156243,20.81689453125],[-105.27069091796878,21.0762939453125],[-105.26580810546866,21.42211914062503],[-105.60308837890622,21.87127685546875],[-105.69342041015615,22.269104003906392],[-106.02868652343744,22.77368164062503],[-106.90991210937497,23.767883300781364],[-107.91540527343741,24.548889160156307],[-108.40191650390621,25.172302246093892],[-109.26019287109368,25.5806884765625],[-109.44409179687496,25.824890136718807],[-109.2916259765624,26.442871093750057],[-109.80139160156241,26.67608642578125],[-110.39172363281243,27.16210937500003],[-110.6409912109374,27.859924316406392],[-111.17889404296878,27.941284179687557],[-111.75958251953118,28.46807861328128],[-112.22821044921868,28.954528808593864],[-112.27178955078116,29.266906738281307],[-112.80950927734371,30.021118164062614],[-113.16381835937497,30.786926269531364],[-113.14868164062491,31.171081542968892],[-113.87188720703128,31.56768798828128],[-114.20568847656246,31.524108886718864],[-114.77642822265618,31.799682617187585],[-114.93670654296874,31.393493652343892],[-114.77117919921866,30.913696289062557],[-114.67388916015615,30.1627197265625],[-114.3309936523437,29.750488281250142],[-113.58880615234366,29.061706542968835],[-113.42401123046866,28.826293945312557],[-113.27191162109368,28.75488281249997],[-113.14001464843741,28.411315917968864],[-112.96228027343744,28.42529296874997],[-112.76159667968741,27.78027343750003],[-112.45788574218746,27.525878906250057],[-112.2448730468749,27.171875],[-111.61651611328116,26.66290283203122],[-111.28460693359372,25.73272705078128],[-110.98779296874994,25.294677734375085],[-110.71002197265624,24.826110839843892],[-110.65502929687493,24.298706054687614],[-110.17279052734371,24.265686035156364],[-109.77178955078122,23.81127929687503],[-109.40911865234365,23.364685058593892],[-109.43341064453121,23.185729980468835],[-109.85418701171872,22.81829833984378],[-110.03131103515616,22.823120117187557],[-110.29498291015624,23.43109130859372],[-110.94952392578118,24.001098632812557],[-111.67059326171866,24.484497070312642],[-112.18200683593747,24.738525390625114],[-112.1489868164062,25.47027587890628],[-112.30072021484371,26.012084960937642],[-112.77728271484371,26.32208251953125],[-113.46459960937497,26.768310546875085],[-113.59667968749996,26.639526367187557],[-113.84887695312491,26.900085449218835],[-114.4656982421874,27.14208984375003],[-115.0551147460937,27.722717285156307],[-114.98217773437496,27.798278808593835],[-114.5703124999999,27.74151611328125],[-114.19927978515628,28.115112304687614],[-114.16198730468753,28.56610107421878],[-114.93182373046871,29.279479980468807],[-115.51867675781243,29.556274414062585],[-115.8873901367187,30.180908203125057],[-116.25830078124997,30.836486816406335],[-116.72149658203122,31.635681152343864],[-117.1276855468749,32.5352783203125],[-117.29589843749997,33.046325683593835],[-117.94390869140621,33.62127685546889],[-118.41058349609366,33.74090576171875],[-118.51989746093753,34.027893066406364],[-119.08099365234374,34.078125],[-119.43878173828121,34.348510742187614],[-120.3677978515624,34.447082519531335],[-120.6228027343749,34.60852050781264],[-120.74432373046866,35.15692138671875],[-121.71459960937493,36.16168212890639],[-122.54748535156246,37.551879882812585],[-122.51202392578122,37.78350830078122],[-122.95318603515622,38.11370849609378],[-123.72711181640615,38.951721191406364],[-123.8651123046874,39.767089843750114],[-124.39801025390622,40.31329345703131],[-124.17877197265615,41.142089843750085],[-124.21368408203115,41.99969482421889],[-124.53277587890615,42.76611328125003],[-124.14208984375001,43.70849609374997],[-123.89892578124996,45.52349853515639],[-124.0795898437499,46.864685058593835],[-124.3956909179687,47.72027587890628],[-124.68719482421866,48.18450927734378],[-124.56610107421878,48.379699707031335],[-123.11999511718749,48.04010009765625],[-122.5872802734374,47.09613037109389],[-122.34002685546876,47.36010742187514],[-122.5,48.18011474609375],[-122.84002685546866,49.00012207031256],[-122.97418212890615,49.002685546875114],[-124.91021728515622,49.98468017578128],[-125.62457275390618,50.41668701171878],[-127.43560791015628,50.830688476562614],[-127.99267578124996,51.715881347656364],[-127.85028076171879,52.32971191406247],[-129.12969970703116,52.75549316406253],[-129.30517578124991,53.56170654296878],[-130.5148925781249,54.287719726562585],[-130.53607177734366,54.80267333984381],[-131.08581542968744,55.17889404296889],[-131.96722412109372,55.497924804687585],[-132.2499999999999,56.37011718750006],[-133.5391845703124,57.178894042968864],[-134.0780029296874,58.12310791015625],[-135.03820800781253,58.187683105468835],[-136.62799072265628,58.212280273437585],[-137.79998779296872,58.500122070312614],[-139.8677978515625,59.537902832031335],[-140.82519531250003,59.727478027343835],[-142.57440185546866,60.08447265625003],[-143.9588012695312,59.99932861328139],[-145.9254760742187,60.45867919921875],[-147.11437988281244,60.884704589843864],[-148.2243041992187,60.67309570312503],[-148.01800537109378,59.97827148437506],[-148.5708007812499,59.914306640625],[-149.72778320312506,59.70568847656253],[-150.6082153320313,59.36828613281256],[-151.7163085937499,59.155883789062614],[-151.859375,59.7451171875],[-151.4097290039062,60.72589111328125],[-150.3469238281249,61.03369140625014],[-150.62109375000006,61.284484863281364],[-151.89581298828125,60.72729492187506],[-152.5783081054687,60.06170654296889],[-154.0191040039063,59.35028076171872],[-153.28747558593747,58.86468505859375],[-154.23248291015614,58.146484375000085],[-155.30749511718744,57.7279052734375],[-156.3082885742187,57.42291259765622],[-156.5560913085938,56.98010253906256],[-158.1171874999999,56.46368408203139],[-158.4332885742187,55.99407958984389],[-159.60327148437506,55.56671142578128],[-160.2896728515625,55.643676757812614],[-161.22302246093741,55.36468505859372],[-162.23779296874997,55.02429199218756],[-163.06939697265622,54.68988037109375],[-164.78558349609366,54.404296875000114],[-164.94219970703128,54.572326660156364],[-163.8483276367187,55.03948974609375],[-162.86999511718747,55.34808349609372],[-161.80419921875,55.895080566406364],[-160.56359863281256,56.00811767578131],[-160.07049560546864,56.41809082031264],[-158.6843872070312,57.01672363281256],[-158.46112060546878,57.2169189453125],[-157.72277832031244,57.57012939453139],[-157.55029296874997,58.32830810546889],[-157.0416870117187,58.91888427734378],[-158.19470214843747,58.615905761718864],[-158.51721191406244,58.78790283203131],[-159.05859374999994,58.42431640625003],[-159.7116088867188,58.93151855468756],[-159.98120117187494,58.57269287109375],[-160.35528564453125,59.07110595703128],[-161.35498046875006,58.6708984375],[-161.9688110351562,58.67169189453128],[-162.05499267578114,59.26690673828139],[-161.87408447265614,59.63372802734375],[-162.51800537109364,59.98968505859378],[-163.81829833984378,59.798095703125114],[-164.66217041015625,60.26751708984372],[-165.3463745117187,60.50750732421875],[-165.3507690429687,61.073913574218864],[-166.1213989257812,61.50012207031253],[-165.734375,62.075073242187614],[-164.919189453125,62.63311767578131],[-164.5625,63.14648437499997],[-163.7532958984374,63.219482421875114],[-163.06719970703122,63.05950927734372],[-162.26049804687506,63.54187011718747],[-161.53442382812494,63.45587158203125],[-160.7725219726562,63.766113281250085],[-160.9583129882812,64.22290039062509],[-161.51800537109375,64.40289306640628],[-160.77770996093744,64.78869628906247],[-161.39190673828114,64.77728271484375],[-162.45300292968744,64.55950927734378],[-162.75781250000006,64.33868408203134],[-163.54638671874994,64.55908203125],[-164.96081542968747,64.44708251953139],[-166.42529296874997,64.68670654296878],[-166.84497070312503,65.08892822265622],[-168.11047363281241,65.67010498046875],[-166.70520019531247,66.08831787109386],[-164.47467041015616,66.57672119140628],[-163.6525268554687,66.57672119140628],[-163.78851318359375,66.07727050781261],[-161.67779541015622,66.11608886718753],[-162.48968505859364,66.73547363281259],[-163.7197265624999,67.1165161132813],[-164.430908203125,67.61627197265634],[-165.39019775390616,68.0429077148438],[-166.76440429687497,68.35888671874997],[-166.20471191406247,68.8831176757813],[-164.4307861328124,68.91552734375006],[-163.16857910156247,69.37109375000014],[-162.93048095703116,69.85809326171875],[-161.9088745117188,70.33331298828136],[-160.9348144531249,70.4476928710938],[-159.0391845703125,70.89172363281256],[-158.1196899414062,70.82470703124997],[-156.5808105468749,71.35791015625009],[-155.06781005859364,71.1478881835938],[-154.34417724609375,70.69647216796886],[-153.9000244140625,70.89007568359386],[-152.21002197265614,70.830078125],[-152.2700195312499,70.60009765625006],[-150.73999023437506,70.43011474609378],[-149.71997070312506,70.5300903320313],[-147.61328124999994,70.21411132812511],[-145.6900024414062,70.12011718749997],[-144.9199829101562,69.99011230468753],[-143.58941650390625,70.15252685546889],[-142.07250976562503,69.85192871093764],[-140.98590087890628,69.71209716796886],[-139.12048339843741,69.4711303710938],[-137.54638671874994,68.99011230468756],[-136.50360107421866,68.89807128906264],[-135.62567138671878,69.3151245117188],[-134.4146118164063,69.62750244140628],[-132.92919921874997,69.50531005859384],[-131.4312744140624,69.94451904296878],[-129.7946777343749,70.19372558593764],[-129.10772705078122,69.779296875],[-128.36151123046866,70.01287841796886],[-128.13818359375003,70.48388671875],[-127.44708251953121,70.37731933593756],[-125.75628662109378,69.48071289062509],[-124.42480468749997,70.15850830078128],[-124.28961181640616,69.39971923828122],[-123.06109619140618,69.56372070312511],[-122.68341064453115,69.85552978515636],[-121.47229003906253,69.79791259765634],[-119.94281005859371,69.37792968750011],[-117.60260009765622,69.0112915039063],[-116.22637939453116,68.84149169921878],[-115.24688720703128,68.90588378906264],[-113.89788818359366,68.39892578124997],[-115.30480957031247,67.90270996093753],[-113.49719238281244,67.68829345703125],[-110.7979125976562,67.80609130859386],[-109.94610595703121,67.98107910156253],[-108.88018798828121,67.38153076171889],[-107.79241943359371,67.88751220703134],[-108.8129882812499,68.31170654296884],[-108.16717529296866,68.65393066406264],[-106.95001220703118,68.70007324218761],[-106.15002441406247,68.80010986328128],[-105.34277343749991,68.561279296875],[-104.33789062499993,68.0181274414063],[-103.22106933593744,68.09790039062511],[-101.45428466796878,67.64691162109378],[-99.90197753906243,67.80572509765639],[-98.44317626953122,67.78167724609386],[-98.55859374999997,68.4039306640625],[-97.66949462890616,68.57867431640628],[-96.11987304687491,68.239501953125],[-96.12579345703116,67.2935180664063],[-95.48937988281247,68.09069824218747],[-94.6849975585937,68.0639038085938],[-94.23278808593744,69.06909179687509],[-95.30407714843747,69.6857299804688],[-96.47131347656241,70.08990478515634],[-96.39111328124991,71.19488525390636],[-95.20880126953122,71.92047119140622],[-93.88989257812491,71.76007080078122],[-92.87811279296872,71.3187255859375],[-91.51959228515622,70.1912841796875],[-92.40692138671864,69.70007324218761],[-90.54711914062494,69.49768066406259]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:0},geometry:{type:"Polygon",coordinates:[[[-114.16717,73.12145],[-114.66634,72.65277],[-112.44102,72.9554],[-111.05039,72.4504],[-109.92035,72.96113000000011],[-109.00654,72.63335],[-108.18835,71.65089],[-107.68599,72.06548],[-108.39639,73.08953],[-107.51645,73.23598],[-106.52259,73.07601],[-105.40246,72.67259],[-104.77484,71.6984],[-104.46476,70.99297],[-102.78537,70.49776],[-100.98078,70.0243200000001],[-101.08929,69.58447],[-102.73116,69.50402],[-102.09329,69.11962],[-102.4302399999999,68.75282],[-104.24,68.91],[-105.96,69.18],[-107.12254,69.11922],[-109,68.78000000000011],[-111.9668,68.60446],[-113.3132,68.53554],[-113.85496,69.00744],[-115.22,69.28],[-116.10794,69.16821],[-117.34,69.96],[-116.67473,70.06655],[-115.13112,70.2373],[-113.72141,70.19237],[-112.4161,70.3663800000001],[-114.35,70.6],[-116.48684,70.52045],[-117.9048,70.54056],[-118.43238,70.9092],[-116.11311,71.30918],[-117.65568,71.2952],[-119.40199,71.55859],[-118.56267,72.30785],[-117.86642,72.70594],[-115.18909,73.31459],[-114.16717,73.12145]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:1.5},geometry:{type:"Polygon",coordinates:[[[-104.5,73.42],[-105.38,72.76],[-106.94,73.46],[-106.6,73.6],[-105.26,73.64],[-104.5,73.42]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:1},geometry:{type:"Polygon",coordinates:[[[-76.34,73.10268498995302],[-76.25140380859375,72.82638549804688],[-77.31443786621091,72.85554504394528],[-78.39167022705081,72.87665557861328],[-79.48625183105466,72.74220275878909],[-79.77583312988284,72.80290222167966],[-80.87609863281244,73.3331832885743],[-80.83388519287107,73.69318389892578],[-80.35305786132812,73.75971984863278],[-78.06443786621094,73.65193176269534],[-76.34,73.10268498995302]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:0},geometry:{type:"Polygon",coordinates:[[[-86.56217851433405,73.15744700793854],[-85.77437130404456,72.53412588163383],[-84.85011247428815,73.34027822538704],[-82.31559017610107,73.75095083281067],[-80.60008765330755,72.71654368762412],[-80.74894161652449,72.06190664335068],[-78.77063859731078,72.35217316353425],[-77.82462398955951,72.74961660429105],[-75.60584469267573,72.2436784939375],[-74.22861609566499,71.7671442735579],[-74.09914079455771,71.33084015571765],[-72.24222571479757,71.55692454699451],[-71.20001542833512,70.92001251899723],[-68.7860542466849,70.52502370877434],[-67.91497046575685,70.1219475368977],[-66.96903337265417,69.18608734809189],[-68.80512285020055,68.72019847276442],[-66.44986609563395,68.06716339789202],[-64.86231441919514,67.84753856065171],[-63.4249344549967,66.92847321234066],[-61.851981370680505,66.86212067327793],[-62.16317684594222,66.16025136988961],[-63.9184443833841,64.99866852483294],[-65.14886023625374,65.42603261988668],[-66.72121904159854,66.38804108343228],[-68.01501603867396,66.26272573512449],[-68.14128740097925,65.68978913030446],[-67.08964616562332,65.108455105237],[-65.73208045109968,64.6484056667586],[-65.3201676093012,64.38273712834615],[-64.6694062974496,63.392926744227566],[-65.01380388045891,62.674185085695996],[-66.27504472519038,62.945098781986076],[-68.78318620469264,63.74567007105182],[-67.36968075221316,62.88396556258479],[-66.32829728866713,62.280074774822054],[-66.16556820338016,61.93089712182589],[-68.87736650254456,62.3301492377129],[-71.02343705919392,62.91070811629584],[-72.23537858751908,63.397836005295176],[-71.88627844917121,63.67998932560894],[-73.37830624051841,64.19396312118391],[-74.83441891142269,64.67907562932379],[-74.81850257027665,64.38909332951795],[-77.70997982452013,64.22954234481679],[-78.55594885935409,64.57290639918014],[-77.89728105336204,65.3091922064747],[-76.01827429879711,65.32696889918324],[-73.95979529488264,65.45476471624099],[-74.29388342964955,65.81177134872931],[-73.94491248238265,66.31057811142674],[-72.65116716173941,67.28457550726387],[-72.926059943316,67.72692576768236],[-73.31161780464575,68.06943716091283],[-74.84330725777673,68.55462718370129],[-76.86910091826667,68.89473562283035],[-76.22864905465727,69.14776927354751],[-77.28736996123703,69.76954010688328],[-78.16863399932652,69.82648753526888],[-78.95724219431673,70.16688019477542],[-79.49245500356366,69.87180776638891],[-81.30547095409179,69.74318512641435],[-84.94470618359858,69.9666340196444],[-87.06000342481781,70.26000112576537],[-88.68171322300142,70.41074127876081],[-89.51341956252304,70.7620376654809],[-88.46772111688077,71.21818553332133],[-89.8881512112876,71.22255219184996],[-90.20516028518193,72.23507436796072],[-89.43657670770506,73.12946421985245],[-88.40824154331281,73.53788890247131],[-85.82615108920103,73.80381582304523],[-86.56217851433405,73.15744700793854]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:0},geometry:{type:"Polygon",coordinates:[[[-100.35642,73.84389],[-99.16387,73.63339],[-97.38,73.76],[-97.12,73.47],[-98.05359,72.99052],[-96.54,72.56],[-96.72,71.66],[-98.35966,71.27285],[-99.32286,71.35639],[-100.01482,71.73827],[-102.5,72.51],[-102.48,72.83],[-100.43836,72.70588],[-101.54,73.36],[-100.35642,73.84389]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:1},geometry:{type:"Polygon",coordinates:[[[143.60385,73.21244],[142.08763,73.20544],[140.038155,73.31692],[139.86312,73.36983],[140.81171,73.76506000000012],[142.06207,73.85758],[143.48283,73.47525],[143.60385,73.21244]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:.5},geometry:{type:"Polygon",coordinates:[[[-93.19629553910013,72.77199249947327],[-94.26904659704718,72.02459625923598],[-95.40985551632266,72.06188080513468],[-96.03374508338246,72.9402768012319],[-96.01826799191102,73.4374299180958],[-95.49579342322394,73.86241689726418],[-94.50365759965243,74.13490672473921],[-92.42001217321177,74.10002513294228],[-90.5097928535425,73.85673248971204],[-92.00396521682981,72.96624420845859],[-93.19629553910013,72.77199249947327]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:0},geometry:{type:"Polygon",coordinates:[[[-120.46,71.4],[-123.09219,70.90164000000013],[-123.62,71.34],[-125.92896,71.86868],[-125.59271,72.19452],[-124.80729,73.02256],[-123.94,73.68],[-124.91775,74.29275],[-121.53788,74.44893],[-120.10978,74.24135],[-117.55564,74.18577],[-116.58442,73.89607],[-115.51081,73.47519],[-116.76794,73.22292],[-119.22,72.52],[-120.46,71.82000000000014],[-120.46,71.4]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:1},geometry:{type:"Polygon",coordinates:[[[150.73167,75.08406],[149.575925,74.68892],[147.977465,74.778355],[146.11919,75.17298],[146.358485,75.49682],[148.22223,75.345845],[150.73167,75.08406]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:1.5},geometry:{type:"Polygon",coordinates:[[[-93.61275590694041,74.97999726022442],[-94.15690873897384,74.59234650338686],[-95.6086805895657,74.66686391875186],[-96.82093217648449,74.92762319609659],[-96.28858740922982,75.37782827422336],[-94.85081987178924,75.64721751576099],[-93.97774654821794,75.29648956979605],[-93.61275590694041,74.97999726022442]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:0},geometry:{type:"Polygon",coordinates:[[[145.086285,75.562625],[144.3,74.82],[140.61381,74.84768],[138.95544,74.61148],[136.97439,75.26167],[137.51176,75.94917],[138.831075,76.13676],[141.471615,76.09289],[145.086285,75.562625]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:0},geometry:{type:"Polygon",coordinates:[[[-98.5,76.72],[-97.735585,76.25656000000012],[-97.704415,75.74344],[-98.16,75],[-99.80874,74.89744],[-100.88366,75.0573600000001],[-100.86292,75.64075],[-102.50209,75.5638],[-102.56552,76.3366],[-101.48973,76.30537],[-99.98349,76.64634],[-98.57699,76.58859],[-98.5,76.72]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:0},geometry:{type:"Polygon",coordinates:[[[-108.21141,76.20168],[-107.8194299999999,75.84552],[-106.92893,76.01282],[-105.881,75.9694],[-105.70498,75.47951],[-106.31347,75.00527],[-109.7,74.85],[-112.22307,74.41696],[-113.74381,74.39427],[-113.87135,74.72029],[-111.79421,75.1625],[-116.31221,75.04343000000011],[-117.7104,75.2222],[-116.34602,76.19903],[-115.40487,76.47887],[-112.59056,76.14134],[-110.81422,75.54919],[-109.0671,75.47321],[-110.49726,76.42982],[-109.5811,76.79417],[-108.54859,76.67832],[-108.21141,76.20168]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:0},geometry:{type:"Polygon",coordinates:[[[57.5356925799924,70.72046397570224],[56.94497928246395,70.63274323188668],[53.6773751157842,70.76265778266855],[53.41201663596544,71.20666168892029],[51.601894565645665,71.4747590196504],[51.45575361512422,72.01488108996514],[52.47827518088363,72.22944163684105],[52.44416873557097,72.77473135038477],[54.42761355979761,73.62754751249767],[53.50828982932521,73.74981395130015],[55.902458937407715,74.62748647734543],[55.631932814359715,75.08141225859717],[57.86864383324885,75.60939036732321],[61.170044386647504,76.25188345000822],[64.49836836127022,76.43905548776928],[66.21097700385522,76.80978221303121],[68.15705976753478,76.939696763813],[68.85221113472514,76.54481130645453],[68.18057254422766,76.23364166940902],[64.63732628770308,75.73775462513623],[61.583507521414816,75.26088450794688],[58.47708214705338,74.30905630156283],[56.98678551618801,73.33304352486616],[55.4193359719109,72.37126760526607],[55.62283776227642,71.54059479439042],[57.5356925799924,70.72046397570224]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:0},geometry:{type:"Polygon",coordinates:[[[-94.68408586299947,77.09787832305838],[-93.57392106807305,76.77629588490609],[-91.60502315953664,76.7785179714947],[-90.74184587274922,76.44959747995674],[-90.9696614245079,76.07401317005946],[-89.82223792189919,75.84777374948573],[-89.1870828925999,75.61016551380763],[-87.83827633334971,75.56618886992723],[-86.37919226758859,75.48242137318218],[-84.78962521029052,75.69920400664651],[-82.75344458690998,75.78431509063117],[-81.12853084992429,75.713983466282],[-80.05751095245915,75.3368488634159],[-79.83393286814842,74.9231273464872],[-80.45777075877592,74.65730377877779],[-81.94884253612562,74.44245901152442],[-83.22889360221143,74.56402781849087],[-86.09745235873322,74.41003205026115],[-88.15035030796034,74.39230703398508],[-89.7647220527584,74.51555532500123],[-92.42244096552943,74.83775788034109],[-92.76828548864273,75.38681997344216],[-92.88990597204176,75.88265534128274],[-93.89382402217592,76.31924367950063],[-95.96245744503582,76.44138092722244],[-97.12137895382958,76.7510777859477],[-96.74512285031227,77.16138865834515],[-94.68408586299947,77.09787832305838]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:.5},geometry:{type:"Polygon",coordinates:[[[-116.19858659550735,77.64528677032621],[-116.33581336145849,76.87696157501065],[-117.1060505847688,76.53003184681921],[-118.04041215703825,76.48117178008718],[-119.8993175868857,76.05321340606199],[-121.4999950771265,75.9000186225328],[-122.85492448615908,76.11654287383578],[-122.85492529360323,76.11654287383578],[-121.15753536032825,76.86450755482835],[-119.10393897182115,77.51221995717464],[-117.57013078496597,77.4983189968882],[-116.19858659550735,77.64528677032621]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:0},geometry:{type:"Polygon",coordinates:[[[106.97027587890628,76.97430419921875],[107.24011230468759,76.4801025390625],[108.15393066406259,76.72332763671878],[111.07727050781253,76.71008300781253],[113.33148193359378,76.22229003906256],[114.13427734375003,75.84771728515625],[113.88549804687509,75.327880859375],[112.77929687500003,75.03192138671872],[110.15130615234384,74.47668457031256],[109.40008544921884,74.18011474609372],[110.64007568359378,74.04010009765622],[112.11932373046878,73.78771972656253],[113.01947021484384,73.97692871093753],[113.52972412109378,73.3350830078125],[113.96887207031253,73.5949096679688],[115.56787109375009,73.75292968750003],[118.77630615234384,73.58770751953125],[119.02008056640634,73.1201171875],[123.20068359375009,72.97131347656247],[123.25787353515628,73.73510742187506],[125.38012695312509,73.56011962890622],[126.97650146484384,73.56549072265625],[128.59130859375003,73.03869628906253],[129.05169677734384,72.398681640625],[128.46008300781253,71.9801025390625],[129.71612548828134,71.193115234375],[131.28869628906253,70.78710937500006],[132.25347900390628,71.83630371093753],[133.85772705078134,71.38647460937503],[135.56207275390628,71.6552734375],[137.49768066406253,71.34771728515625],[138.23413085937509,71.62811279296875],[139.86987304687509,71.4879150390625],[139.14788818359378,72.41632080078125],[140.46807861328128,72.84948730468753],[149.50012207031253,72.20007324218756],[150.35131835937509,71.6065063476563],[152.96887207031259,70.84228515625],[157.00689697265628,71.031494140625],[158.99792480468759,70.86669921875],[159.83032226562503,70.45330810546878],[159.70867919921884,69.72210693359378],[160.94067382812503,69.43731689453125],[162.27911376953134,69.64208984375003],[164.05249023437509,69.66827392578122],[165.94049072265634,69.47210693359372],[167.83569335937509,69.58270263671878],[169.57769775390634,68.69390869140622],[170.81689453125009,69.01367187499997],[170.00830078125003,69.65289306640628],[170.45349121093753,70.09710693359378],[173.64392089843764,69.81750488281256],[175.72412109374997,69.87731933593747],[178.60009765625003,69.4000854492188],[180.00000000000014,68.96372213254719],[180.00000000000014,64.97958425748152],[179.99291992187514,64.97430419921875],[178.70727539062503,64.53491210937506],[177.4113159179689,64.60827636718747],[178.31311035156264,64.07592773437497],[178.90832519531253,63.2520751953125],[179.37048339843759,62.98272705078122],[179.4865112304689,62.56909179687503],[179.22827148437514,62.30407714843756],[177.36431884765628,62.52191162109372],[174.56927490234378,61.769287109375],[173.68011474609384,61.65270996093753],[172.15008544921878,60.95007324218747],[170.69848632812503,60.3363037109375],[170.33087158203128,59.88189697265625],[168.90051269531253,60.573486328125],[166.29510498046878,59.7886962890625],[165.84008789062503,60.16009521484378],[164.87689208984378,59.731689453125],[163.53930664062509,59.86871337890625],[163.21710205078128,59.21112060546881],[162.01727294921878,58.2432861328125],[162.05310058593759,57.839111328125],[163.19189453125009,57.61511230468753],[163.05792236328128,56.1593017578125],[162.12969970703134,56.122314453125],[161.70147705078134,55.28570556640631],[162.11749267578134,54.85528564453128],[160.36889648437503,54.34448242187503],[160.02172851562503,53.20269775390622],[158.53088378906259,52.95867919921875],[158.23132324218753,51.94268798828131],[156.78991699218753,51.01110839843753],[156.42010498046878,51.70007324218756],[155.99188232421878,53.15887451171878],[155.43371582031253,55.381103515625],[155.91448974609384,56.76788330078128],[156.75830078125009,57.36468505859378],[156.81048583984384,57.83209228515628],[158.36431884765628,58.05572509765628],[160.15069580078128,59.31488037109381],[161.87207031250003,60.34307861328125],[163.66967773437509,61.14093017578125],[164.47369384765628,62.55072021484372],[163.25848388671878,62.46630859374997],[162.65789794921878,61.64251708984381],[160.12152099609384,60.5443115234375],[159.30230712890628,61.77410888671878],[156.72070312500003,61.43450927734378],[154.21807861328128,59.75830078125],[155.04388427734384,59.14508056640625],[152.81188964843759,58.88391113281256],[151.26568603515628,58.78088378906253],[151.33807373046878,59.50408935546881],[149.78369140625009,59.65570068359378],[148.54492187500003,59.16448974609381],[145.48730468750009,59.33648681640625],[142.19787597656259,59.04010009765628],[138.95849609375003,57.08807373046872],[135.12628173828128,54.72967529296878],[136.70172119140628,54.60369873046878],[137.19348144531259,53.977294921875],[138.16467285156253,53.75512695312503],[138.80468750000003,54.25469970703122],[139.90148925781253,54.189697265625],[141.34527587890628,53.0897216796875],[141.37927246093759,52.23889160156253],[140.59747314453128,51.23968505859375],[140.51312255859384,50.04547119140622],[140.06207275390628,48.44671630859381],[138.55468750000003,46.99969482421881],[138.21972656250009,46.30792236328122],[136.86230468750003,45.14349365234372],[135.51531982421884,43.98907470703125],[134.86950683593753,43.39831542968753],[133.53692626953134,42.81152343750003],[132.90631103515628,42.79852294921875],[132.27807617187509,43.28448486328122],[130.93591308593753,42.55267333984375],[130.78009033203128,42.22009277343747],[130.40008544921884,42.28009033203125],[129.96588134765634,41.94128417968753],[129.66748046875009,41.60107421875],[129.70532226562509,40.88287353515625],[129.18811035156253,40.66192626953128],[129.01049804687509,40.4854736328125],[128.63348388671884,40.18988037109378],[127.96752929687509,40.0255126953125],[127.53350830078128,39.75689697265628],[127.50207519531259,39.32391357421875],[127.38549804687503,39.21350097656253],[127.78332519531253,39.05090332031253],[128.34967041015634,38.61230468750003],[129.21289062500003,37.4324951171875],[129.46051025390634,36.78430175781253],[129.46832275390628,35.63208007812503],[129.09149169921878,35.08251953125],[128.18591308593753,34.89050292968753],[127.38647460937509,34.4757080078125],[126.48571777343759,34.39007568359375],[126.37390136718753,34.93469238281247],[126.55932617187503,35.6846923828125],[126.11749267578128,36.72552490234375],[126.86029052734378,36.89392089843747],[126.17468261718753,37.74969482421878],[125.68908691406253,37.94012451171875],[125.56848144531259,37.75207519531253],[125.27532958984384,37.66912841796878],[125.24011230468753,37.85729980468756],[124.98107910156253,37.94891357421878],[124.71228027343759,38.10827636718753],[124.98608398437509,38.54852294921881],[125.22192382812509,38.66589355468753],[125.13287353515628,38.84869384765625],[125.38671875000009,39.38787841796872],[125.32110595703134,39.55151367187497],[124.73748779296878,39.6602783203125],[124.26568603515634,39.92852783203125],[122.86767578125009,39.63787841796878],[122.13153076171884,39.17047119140625],[121.05468750000003,38.89752197265625],[121.58612060546884,39.36090087890625],[121.37689208984384,39.75030517578125],[122.16870117187503,40.42248535156253],[121.64050292968759,40.94647216796875],[120.76867675781253,40.59350585937497],[119.63970947265628,39.89807128906256],[119.02349853515634,39.25231933593753],[118.04272460937503,39.20428466796872],[117.53271484375009,38.7376708984375],[118.05969238281253,38.0615234375],[118.87829589843753,37.89727783203122],[118.91168212890628,37.44848632812497],[119.70288085937503,37.156494140625],[120.82348632812509,37.87048339843747],[121.71130371093753,37.48107910156256],[122.35791015625003,37.45452880859378],[122.52008056640634,36.93072509765622],[121.10430908203128,36.65130615234372],[120.63708496093753,36.11151123046881],[119.66467285156259,35.60992431640625],[119.15130615234384,34.909912109375],[120.22747802734378,34.36047363281247],[120.62048339843753,33.376708984375],[121.22912597656253,32.46032714843753],[121.90808105468759,31.69232177734375],[121.89190673828128,30.94927978515622],[121.26428222656259,30.676330566406307],[121.50347900390628,30.14288330078125],[122.09210205078128,29.832519531250057],[121.93847656250003,29.01812744140625],[121.68450927734378,28.22552490234375],[121.12567138671878,28.13568115234375],[120.39550781250003,27.05328369140628],[119.58551025390634,25.74090576171875],[118.65692138671884,24.5474853515625],[117.28167724609378,23.62451171875],[115.89068603515634,22.78289794921875],[114.76391601562509,22.6680908203125],[114.15252685546884,22.22387695312503],[113.80688476562503,22.54827880859372],[113.24108886718759,22.051513671875],[111.84368896484384,21.55047607421875],[110.78552246093753,21.39727783203122],[110.44409179687503,20.34112548828125],[109.88989257812509,20.282470703125],[109.62768554687503,21.00830078125],[109.86450195312509,21.39508056640622],[108.52288818359384,21.71527099609375],[108.05029296875003,21.55249023437503],[106.71508789062509,20.69689941406247],[105.88171386718753,19.752075195312557],[105.66210937500003,19.058288574218807],[106.42687988281253,18.004089355468807],[107.36187744140634,16.697509765625],[108.26947021484378,16.0797119140625],[108.87707519531259,15.276672363281307],[109.33532714843759,13.426086425781222],[109.20007324218759,11.6668701171875],[108.36608886718759,11.008300781250028],[107.22088623046878,10.364501953124972],[106.40509033203128,9.530883789062543],[105.15832519531259,8.59967041015625],[104.79528808593753,9.241088867187486],[105.07629394531259,9.918518066406264],[104.33447265625003,10.4866943359375],[103.49731445312509,10.632690429687486],[103.09069824218753,11.153686523437486],[102.58508300781253,12.186706542968736],[101.68707275390628,12.645874023437557],[100.83190917968753,12.627075195312543],[100.97851562500003,13.412719726562543],[100.09790039062503,13.406921386718722],[100.01867675781259,12.307128906250057],[99.47888183593753,10.846496582031222],[99.15368652343759,9.963073730468778],[99.22247314453134,9.239318847656278],[99.87390136718759,9.207885742187472],[100.27972412109384,8.295288085937528],[100.45928955078134,7.429687499999986],[101.01727294921884,6.856872558593793],[101.62310791015628,6.740722656250057],[102.14129638671884,6.2216796875],[102.37127685546878,6.128295898437486],[102.96173095703134,5.524475097656278],[103.38128662109378,4.855102539062543],[103.43872070312503,4.181701660156278],[103.33209228515628,3.726684570312514],[103.42950439453134,3.38287353515625],[103.50250244140628,2.791076660156293],[103.85467529296878,2.5155029296875],[104.24792480468753,1.631286621093778],[104.22888183593759,1.2930908203125],[103.51971435546884,1.226318359374986],[102.57373046875003,1.967102050781293],[101.39068603515628,2.760925292968778],[101.27368164062503,3.270324707031236],[100.69549560546884,3.939086914062528],[100.55749511718759,4.767272949218793],[100.19671630859378,5.3125],[100.30627441406253,6.040710449218793],[100.08587646484378,6.4644775390625],[99.69067382812503,6.848327636718736],[99.51971435546884,7.343505859375014],[98.98828125000003,7.908081054687514],[98.50390625000003,8.38232421875],[98.33972167968753,7.794494628906264],[98.15008544921878,8.350097656250014],[98.25927734375003,8.973876953124986],[98.55352783203128,9.933105468750014],[98.45727539062503,10.675292968750043],[98.76452636718759,11.441284179687543],[98.42828369140628,12.0330810546875],[98.50970458984384,13.122497558593778],[98.10369873046884,13.6405029296875],[97.77770996093753,14.8372802734375],[97.59710693359384,16.1007080078125],[97.16467285156253,16.92871093750003],[96.50592041015634,16.42730712890622],[95.36932373046884,15.714477539062528],[94.80847167968759,15.80352783203125],[94.18890380859378,16.038085937500057],[94.53350830078128,17.27728271484378],[94.32489013671884,18.21350097656253],[93.54107666015628,19.366516113281307],[93.66333007812503,19.72711181640622],[93.07830810546884,19.85528564453122],[92.36853027343753,20.6708984375],[92.08288574218759,21.192321777343807],[92.02532958984378,21.70172119140625],[91.83489990234378,22.18292236328122],[91.41711425781259,22.76507568359375],[90.49609375000003,22.80511474609375],[90.58709716796878,22.39288330078128],[90.27288818359384,21.83648681640625],[89.84747314453134,22.03912353515625],[89.70208740234378,21.85711669921878],[89.41888427734384,21.96630859375003],[89.03210449218753,22.05572509765625],[88.88891601562509,21.69067382812503],[88.20849609375009,21.70330810546872],[86.97570800781253,21.49548339843753],[87.03308105468759,20.7432861328125],[86.49932861328128,20.151672363281307],[85.06030273437509,19.47869873046875],[83.94110107421878,18.30212402343747],[83.18927001953128,17.67132568359378],[82.19287109375003,17.01672363281253],[82.19128417968759,16.556701660156307],[81.69268798828134,16.310302734375],[80.79211425781253,15.952087402343722],[80.32489013671878,15.8992919921875],[80.02508544921884,15.136474609375028],[80.23327636718759,13.835876464843722],[80.28631591796884,13.006286621093736],[79.86248779296884,12.056274414062514],[79.85809326171884,10.357299804687514],[79.34051513671878,10.308898925781307],[78.88549804687503,9.546081542968736],[79.18969726562509,9.216674804687486],[78.27807617187509,8.933105468750028],[77.94128417968753,8.252929687500014],[77.53991699218759,7.965515136718793],[76.59307861328128,8.899291992187486],[76.13012695312503,10.2996826171875],[75.74652099609384,11.30828857421875],[75.39611816406253,11.78131103515625],[74.86492919921878,12.741882324218778],[74.61669921875009,13.992675781249986],[74.44390869140634,14.617309570312557],[73.53430175781259,15.99072265625],[73.11987304687503,17.9287109375],[72.82092285156253,19.20831298828122],[72.82452392578128,20.41949462890625],[72.63067626953134,21.35607910156247],[71.17529296875009,20.75750732421878],[70.47052001953134,20.877319335937557],[69.16412353515628,22.08929443359375],[69.64489746093753,22.45068359375003],[69.34967041015634,22.843322753906307],[68.17669677734378,23.69207763671878],[67.44372558593753,23.94488525390628],[67.14550781250003,24.663696289062557],[66.37292480468753,25.425292968750057],[64.53051757812503,25.23712158203128],[62.905700683593835,25.21850585937503],[61.497497558593835,25.07830810546875],[59.616088867187585,25.380126953125],[58.52587890625003,25.61010742187503],[57.397277832031335,25.73992919921872],[56.970886230468835,26.96612548828128],[56.492126464843835,27.14331054687503],[55.72369384765628,26.964721679687557],[54.71508789062503,26.48071289062503],[53.493103027343835,26.8125],[52.48370361328128,27.58087158203128],[51.52087402343753,27.86572265625003],[50.85308837890628,28.81451416015625],[50.115112304687585,30.147888183593807],[49.57690429687503,29.9857177734375],[48.94128417968753,30.317077636718807],[48.56811523437503,29.9268798828125],[47.974487304687585,29.97589111328125],[48.18328857421878,29.534484863281307],[48.093872070312585,29.306274414062557],[48.41607666015628,28.55212402343747],[48.80767822265628,27.689697265625057],[49.29968261718753,27.461303710937557],[49.470886230468835,27.110107421875],[50.15252685546878,26.68969726562497],[50.21307373046878,26.27709960937503],[50.113281250000085,25.944091796875057],[50.239929199218835,25.60809326171878],[50.52752685546878,25.327880859375],[50.660705566406335,24.99987792968747],[50.81011962890628,24.75488281249997],[50.74389648437503,25.48248291015628],[51.01348876953128,26.007080078125],[51.286499023437585,26.11468505859378],[51.589111328125085,25.80108642578125],[51.60668945312503,25.21569824218747],[51.389709472656335,24.62750244140625],[51.57952880859378,24.24548339843753],[51.757507324218835,24.29412841796878],[51.79449462890628,24.0198974609375],[52.57708740234378,24.17749023437503],[53.40411376953128,24.15130615234372],[54.008117675781335,24.12188720703128],[54.693115234375085,24.79791259765625],[55.439086914062585,25.4390869140625],[56.07092285156253,26.055480957031307],[56.36212158203128,26.39587402343747],[56.48571777343753,26.30908203124997],[56.39147949218753,25.89611816406253],[56.26110839843753,25.71472167968753],[56.39691162109378,24.92468261718753],[56.845275878906335,24.241699218750057],[57.40350341796878,23.878723144531307],[58.13708496093753,23.7479248046875],[58.72930908203128,23.565673828125],[59.18048095703128,22.99249267578122],[59.45007324218753,22.66027832031253],[59.80810546875003,22.53369140625],[59.80627441406253,22.31048583984378],[59.442321777343835,21.71447753906247],[59.282470703125085,21.43389892578122],[58.86108398437503,21.11407470703125],[58.488098144531335,20.42907714843753],[58.034301757812585,20.48150634765625],[57.82647705078128,20.24310302734378],[57.66589355468753,19.73608398437497],[57.78869628906253,19.06768798828128],[57.694519042968835,18.944702148437557],[57.23431396484378,18.94812011718753],[56.60968017578128,18.57427978515628],[56.51232910156253,18.08709716796875],[56.28350830078128,17.87609863281253],[55.661499023437585,17.88427734375003],[55.270080566406335,17.63232421875003],[55.27490234375003,17.228271484375057],[54.791076660156335,16.95068359374997],[54.23931884765628,17.04510498046875],[53.57049560546878,16.70770263671875],[53.108703613281335,16.65112304687497],[52.385314941406335,16.38250732421875],[52.191711425781335,15.9384765625],[52.168273925781335,15.597473144531278],[51.17248535156253,15.175292968750028],[49.57470703125003,14.708679199218722],[48.67932128906253,14.003295898437514],[48.23907470703128,13.948120117187557],[47.938903808593835,14.007324218750043],[47.354492187500085,13.592285156250043],[46.71710205078128,13.399719238281264],[45.87768554687503,13.347900390624986],[45.625122070312585,13.29107666015625],[45.40649414062503,13.026916503906264],[45.144287109375085,12.953918457031222],[44.989685058593835,12.69970703125],[44.49468994140628,12.721679687500043],[44.17510986328128,12.585876464843793],[43.48309326171878,12.636901855468793],[43.222900390625085,13.22088623046875],[43.251525878906335,13.767700195312486],[43.08807373046878,14.062683105468736],[42.892272949218835,14.802307128906278],[42.604919433593835,15.213317871093778],[42.805114746093835,15.262084960937557],[42.70251464843753,15.718872070312528],[42.82373046875003,15.91168212890625],[42.77947998046878,16.347900390625],[42.64971923828128,16.77471923828122],[42.348083496093835,17.075927734375],[42.27087402343753,17.47467041015628],[41.754516601562585,17.8331298828125],[41.22149658203128,18.67169189453125],[40.93927001953128,19.48651123046875],[40.24768066406253,20.1746826171875],[39.801696777343835,20.33892822265625],[39.13952636718753,21.29187011718753],[39.023681640625085,21.98687744140625],[39.06628417968753,22.57971191406253],[38.49291992187503,23.68847656249997],[38.023925781250085,24.07867431640628],[37.483703613281335,24.2855224609375],[37.15490722656253,24.85852050781253],[37.20947265625003,25.08447265624997],[36.931701660156335,25.60308837890622],[36.63970947265628,25.82629394531253],[36.24908447265628,26.57012939453125],[35.640319824218835,27.37652587890622],[35.130310058593835,28.0634765625],[34.63232421875003,28.05847167968753],[34.78790283203128,28.60748291015628],[34.832275390625085,28.957519531250057],[34.95611572265628,29.35668945312503],[34.92272949218753,29.50128173828128],[34.641723632812585,29.09948730468753],[34.426696777343835,28.344116210937557],[34.15447998046878,27.82330322265628],[33.921508789062585,27.64868164062503],[33.58807373046878,27.97149658203128],[33.13690185546878,28.41772460937503],[32.42327880859378,29.85107421875003],[32.320495605468835,29.76049804687503],[32.73492431640628,28.705322265625],[33.34887695312503,27.69989013671878],[34.10467529296878,26.142272949218807],[34.473876953125085,25.59869384765622],[34.795104980468835,25.03387451171878],[35.692504882812585,23.926696777343807],[35.49371337890628,23.75250244140625],[35.52612304687503,23.10247802734375],[36.69067382812503,22.20489501953128],[36.866271972656335,22.0001220703125],[37.188720703125085,21.01892089843753],[36.969482421875085,20.83752441406253],[37.11468505859378,19.80810546875],[37.481872558593835,18.61407470703122],[37.862670898437585,18.367919921875057],[38.410095214843835,17.99829101562497],[38.99072265625003,16.840698242187557],[39.266113281250085,15.9227294921875],[39.814270019531335,15.435729980468778],[41.17932128906253,14.4910888671875],[41.73492431640628,13.921081542968764],[42.27691650390628,13.344116210937514],[42.58972167968753,13.00048828125],[43.081298828125085,12.69970703125],[43.317871093750085,12.390075683593778],[43.286499023437585,11.97491455078125],[42.71588134765628,11.735717773437486],[43.14532470703128,11.462097167968736],[43.47070312500003,11.277709960937528],[43.66668701171878,10.864318847656307],[44.117919921875085,10.445678710937486],[44.614318847656335,10.442321777343722],[45.55688476562503,10.698120117187486],[46.64550781250003,10.816528320312543],[47.525695800781335,11.127319335937528],[48.02172851562503,11.193115234375028],[48.37890625000003,11.375488281250057],[48.948303222656335,11.410705566406236],[49.26788330078128,11.430480957031278],[49.72869873046878,11.578918457031222],[50.258911132812585,11.679687500000028],[50.732116699218835,12.021911621093736],[51.111328125000085,12.024719238281278],[51.133911132812585,11.748291015624972],[51.041503906250085,11.166503906250028],[51.04528808593753,10.640930175781264],[50.834289550781335,10.279724121093722],[50.55249023437503,9.198730468749972],[50.07092285156253,8.08172607421875],[49.452697753906335,6.804687500000028],[48.594482421875085,5.339111328125057],[47.74090576171878,4.219482421875043],[46.564880371093835,2.855285644531236],[45.564086914062585,2.045898437499986],[44.06829833984378,1.052917480468807],[43.136108398437585,.29229736328125],[42.041687011718835,-.919189453124943],[41.811096191406335,-1.446411132812472],[41.58508300781253,-1.6832275390625],[40.884887695312585,-2.082519531249986],[40.637878417968835,-2.499816894531207],[40.26312255859378,-2.573120117187514],[40.121276855468835,-3.277709960937528],[39.80010986328128,-3.68109130859375],[39.60491943359378,-4.346496582031278],[39.20227050781253,-4.676696777343722],[38.74047851562503,-5.90887451171875],[38.799682617187585,-6.475585937499957],[39.44012451171878,-6.840026855468736],[39.470092773437585,-7.099975585937472],[39.19470214843753,-7.703918457031207],[39.252075195312585,-8.0078125],[39.18652343750003,-8.485473632812472],[39.535888671875085,-9.112304687499957],[39.949707031250085,-10.098388671875028],[40.31671142578128,-10.317077636718693],[40.478515625000085,-10.765380859375014],[40.437316894531335,-11.761718749999957],[40.560913085937585,-12.639099121093707],[40.59967041015628,-14.201904296874986],[40.77551269531253,-14.691711425781236],[40.47729492187503,-15.406311035156236],[40.08929443359378,-16.100708007812514],[39.45269775390628,-16.720886230468764],[38.53833007812503,-17.101013183593764],[37.41107177734378,-17.586303710937486],[36.281311035156335,-18.659606933593764],[35.896484375000085,-18.84228515624997],[35.198486328125085,-19.55279541015625],[34.786499023437585,-19.78399658203128],[34.701904296875085,-20.49700927734372],[35.176086425781335,-21.254272460937514],[35.373474121093835,-21.84082031249997],[35.38592529296878,-22.140014648437486],[35.562683105468835,-22.09002685546872],[35.53387451171878,-23.070800781249986],[35.371887207031335,-23.53527832031253],[35.60748291015628,-23.706481933593707],[35.45867919921878,-24.12261962890625],[35.04071044921878,-24.47827148437503],[34.21588134765628,-24.81628417968747],[33.01330566406253,-25.357482910156207],[32.57470703125003,-25.72729492187503],[32.660278320312585,-26.148498535156236],[32.916076660156335,-26.215881347656207],[32.83007812500003,-26.742187500000014],[32.58032226562503,-27.470092773437486],[32.46228027343753,-28.301025390624986],[32.203491210937585,-28.752380371093707],[31.521118164062585,-29.25738525390625],[31.32568359375003,-29.401977539062514],[30.90167236328128,-29.909912109375014],[30.62292480468753,-30.42370605468747],[30.055725097656335,-31.14019775390622],[28.925476074218807,-32.171997070312486],[28.21972656250003,-32.77191162109379],[27.46472167968753,-33.22698974609378],[26.41949462890628,-33.614929199218764],[25.90972900390625,-33.6669921875],[25.78070068359375,-33.94458007812497],[25.17291259765625,-33.796875],[24.677917480468807,-33.98718261718746],[23.5941162109375,-33.79449462890625],[22.988281250000057,-33.9163818359375],[22.57427978515628,-33.86407470703121],[21.542907714843807,-34.25878906249996],[20.689086914062557,-34.41717529296878],[20.071289062500057,-34.795104980468764],[19.61651611328125,-34.81909179687497],[19.19329833984378,-34.46258544921879],[18.85528564453125,-34.44427490234379],[18.424682617187557,-33.997802734374986],[18.37750244140625,-34.136474609374986],[18.24450683593753,-33.86767578125003],[18.25012207031253,-33.28137207031246],[17.92529296875003,-32.61120605468753],[18.24792480468753,-32.42907714843746],[18.2216796875,-31.661621093750014],[17.56689453125,-30.725708007812543],[17.06451416015628,-29.878601074218736],[17.062927246093807,-29.87597656250003],[16.345092773437557,-28.57672119140622],[15.6019287109375,-27.82122802734372],[15.210510253906307,-27.090881347656207],[14.98968505859375,-26.117309570312486],[14.743286132812528,-25.39288330078122],[14.408081054687557,-23.853027343750014],[14.385681152343807,-22.656677246093707],[14.257690429687557,-22.111206054687486],[13.86871337890625,-21.69897460937503],[13.352478027343722,-20.872802734375014],[12.826904296875057,-19.67309570312503],[12.608703613281307,-19.04528808593753],[11.794921875000057,-18.069091796875014],[11.73431396484375,-17.30187988281253],[11.64007568359375,-16.673095703125014],[11.778686523437528,-15.793823242187528],[12.123718261718778,-14.878295898437528],[12.175720214843807,-14.449096679687486],[12.500122070312528,-13.547729492187528],[12.738525390625,-13.137878417968722],[13.31292724609375,-12.483581542968736],[13.63372802734375,-12.038574218749972],[13.738708496093807,-11.29779052734375],[13.686523437500057,-10.731079101562457],[13.387329101562528,-10.37359619140625],[13.121093750000057,-9.766906738281207],[12.875488281250028,-9.166870117187472],[12.9290771484375,-8.9591064453125],[13.236511230468722,-8.562622070312472],[12.933105468750028,-7.59649658203125],[12.728271484375057,-6.927124023437514],[12.227478027343778,-6.294372558593778],[12.322509765624972,-6.100097656250014],[12.182312011718807,-5.789916992187472],[11.915100097656222,-5.037902832031278],[11.093688964843807,-3.97882080078125],[10.066284179687557,-2.969482421875028],[9.405273437500028,-2.144287109374957],[8.798095703125057,-1.111328125000014],[8.830078125,-.778991699218778],[9.048522949218807,-.45928955078125],[9.291320800781278,.268676757812528],[9.492919921875028,1.010070800781278],[9.305725097656307,1.160888671874986],[9.6492919921875,2.283874511718764],[9.7952880859375,3.073486328124986],[9.40447998046875,3.7344970703125],[8.948120117187557,3.904113769531307],[8.744873046875057,4.352294921875014],[8.488891601562528,4.495727539062514],[8.50030517578125,4.7720947265625],[7.462097167968807,4.412109375000028],[7.082702636718778,4.4647216796875],[6.698120117187472,4.240722656250014],[5.898315429687528,4.262512207031222],[5.3629150390625,4.888122558593722],[5.03369140625,5.611877441406236],[4.32568359375,6.27069091796875],[3.57427978515625,6.25830078125],[2.691711425781307,6.258911132812543],[1.86529541015625,6.142272949218778],[1.06011962890625,5.92889404296875],[-.50762939453125,5.343505859374972],[-1.063598632812472,5.000488281249986],[-1.964721679687472,4.710510253906278],[-2.856079101562443,4.994506835937514],[-3.311096191406193,4.984313964843778],[-4.008789062499943,5.179870605468736],[-4.64990234375,5.168273925781278],[-5.834411621093693,4.993713378906236],[-6.528686523437443,4.705078125000028],[-7.518920898437472,4.338317871093793],[-7.712097167968693,4.36468505859375],[-7.974121093749972,4.355895996093736],[-9.004821777343693,4.832519531250057],[-9.913391113281222,5.59368896484375],[-10.765380859374943,6.140686035156222],[-11.438781738281193,6.785888671875014],[-11.708190917968693,6.860107421875043],[-12.428100585937528,7.262878417968736],[-12.948974609375,7.798706054687528],[-13.124023437499943,8.163879394531293],[-13.24652099609375,8.903076171875043],[-13.685180664062472,9.494873046875],[-14.073974609374943,9.886291503906278],[-14.330078125,10.01568603515625],[-14.579711914062443,10.214477539062543],[-14.693176269531278,10.656311035156293],[-14.839477539062443,10.876708984375043],[-15.13031005859375,11.040527343750028],[-15.6641845703125,11.45849609375],[-16.08520507812497,11.524719238281293],[-16.314697265625,11.806518554687528],[-16.308898925781193,11.958679199218736],[-16.61376953125,12.170898437500014],[-16.67742919921872,12.3848876953125],[-16.84149169921875,13.151489257812528],[-16.71368408203122,13.595092773437486],[-17.12609863281253,14.373474121093736],[-17.625,14.729675292968722],[-17.18518066406247,14.919494628906278],[-16.700683593749943,15.621520996093807],[-16.463012695312443,16.13507080078128],[-16.5496826171875,16.67388916015628],[-16.27050781249997,17.16711425781253],[-16.146301269531193,18.108520507812557],[-16.25689697265625,19.09667968750003],[-16.37762451171875,19.593872070312557],[-16.27777099609375,20.09252929687503],[-16.53631591796875,20.56787109374997],[-17.06341552734375,20.99987792968747],[-17.02038574218747,21.42230224609375],[-16.97320556640625,21.88568115234375],[-16.58911132812497,22.1583251953125],[-16.261901855468693,22.6793212890625],[-16.326416015625,23.01788330078125],[-15.98260498046875,23.7235107421875],[-15.426025390624972,24.359130859375],[-15.089294433593722,24.52032470703128],[-14.8245849609375,25.10351562500003],[-14.800903320312472,25.63629150390625],[-14.439880371093778,26.254516601562557],[-13.7738037109375,26.61889648437503],[-13.139892578125,27.64007568359378],[-12.618774414062472,28.03833007812503],[-11.68890380859375,28.14868164062503],[-10.90087890625,28.83227539062503],[-10.399597167968722,29.09869384765625],[-9.564819335937443,29.93371582031247],[-9.814697265624972,31.177673339843807],[-9.434814453124943,32.03808593749997],[-9.300720214843778,32.56469726562506],[-8.657409667968722,33.24029541015622],[-7.6541748046875,33.69708251953131],[-6.912475585937472,34.11047363281253],[-6.244323730468722,35.14587402343753],[-5.929992675781222,35.76007080078131],[-5.19378662109375,35.75531005859381],[-4.591003417968693,35.3306884765625],[-3.64007568359375,35.39990234375],[-2.604309082031193,35.17907714843753],[-2.169921874999943,35.16851806640631],[-1.208618164062443,35.71490478515625],[-.127380371093722,35.888671875],[.503906250000057,36.30133056640625],[1.466918945312557,36.60571289062497],[3.161682128906307,36.78387451171875],[4.815673828125,36.86511230468747],[5.320129394531307,36.71649169921878],[6.261901855468807,37.1107177734375],[7.330505371093722,37.1185302734375],[7.737121582031307,36.88568115234378],[8.421081542968778,36.94647216796872],[9.510070800781278,37.35009765625],[10.210083007812528,37.2301025390625],[10.180725097656307,36.72412109375003],[11.028930664062557,37.09210205078125],[11.10009765625,36.90008544921878],[10.60009765625,36.41009521484381],[10.59332275390625,35.947509765625],[10.93951416015625,35.6990966796875],[10.807922363281278,34.83349609374997],[10.149719238281278,34.33068847656253],[10.339721679687557,33.78588867187497],[10.856872558593778,33.76867675781253],[11.108520507812528,33.29327392578128],[11.488891601562557,33.13708496093756],[12.663330078125057,32.79290771484381],[13.083312988281278,32.87890625000003],[13.918701171875,32.71209716796878],[15.2457275390625,32.26507568359372],[15.713928222656278,31.37628173828125],[16.6116943359375,31.18231201171878],[18.0211181640625,30.763488769531307],[19.08648681640628,30.2664794921875],[19.57409667968753,30.52587890625],[20.05328369140622,30.98590087890622],[19.8203125,31.75189208984372],[20.13409423828128,32.23828125],[20.8544921875,32.70690917968747],[21.543090820312557,32.84332275390628],[22.895874023437557,32.63848876953128],[23.23687744140628,32.19152832031256],[23.609130859375057,32.18731689453128],[23.92749023437497,32.01672363281247],[24.92108154296878,31.89947509765628],[25.16491699218753,31.56927490234372],[26.49530029296878,31.585693359375],[27.45770263671872,31.321289062500057],[28.45050048828125,31.02587890625],[28.91351318359375,30.870117187500057],[29.683471679687585,31.18688964843753],[30.095092773437585,31.47351074218747],[30.97692871093753,31.55590820312497],[31.688110351562585,31.4296875],[31.96051025390628,30.933715820312557],[32.192504882812585,31.26031494140625],[32.993896484375085,31.02410888671878],[33.773498535156335,30.967529296875],[34.265502929687585,31.219482421875],[34.55651855468753,31.54888916015625],[34.488098144531335,31.60552978515625],[34.75268554687503,32.07287597656253],[34.955505371093835,32.82751464843753],[35.09851074218753,33.0806884765625],[35.126098632812585,33.09088134765625],[35.482299804687585,33.905517578125],[35.97967529296878,34.61010742187503],[35.99847412109378,34.6448974609375],[35.905090332031335,35.41009521484372],[36.14990234375003,35.82147216796878],[35.78210449218753,36.27508544921872],[36.16088867187503,36.65069580078128],[35.551086425781335,36.56549072265625],[34.71447753906253,36.79547119140628],[34.026916503906335,36.22009277343753],[32.50927734375003,36.10748291015628],[31.69970703125003,36.64428710937503],[30.621704101562585,36.67791748046872],[30.391113281250085,36.26312255859378],[29.700073242187585,36.14428710937503],[28.73291015625003,36.6768798828125],[27.64129638671875,36.65887451171875],[27.04888916015625,37.65350341796881],[26.31829833984378,38.20812988281253],[26.80468750000003,38.98590087890622],[26.170898437500057,39.46368408203122],[27.28009033203128,40.42010498046881],[28.82012939453125,40.46008300781247],[29.240112304687585,41.2200927734375],[31.145874023437585,41.08770751953122],[32.34808349609378,41.736328125],[33.51330566406253,42.01910400390628],[35.16772460937503,42.04028320312503],[36.913085937500085,41.33551025390628],[38.347717285156335,40.94873046875006],[39.51269531250003,41.10290527343753],[40.37347412109378,41.01367187500006],[41.554077148437585,41.53570556640628],[41.703308105468835,41.96307373046872],[41.45349121093753,42.64508056640625],[40.87548828125003,43.013671875],[40.32147216796878,43.12872314453128],[39.95507812500003,43.43511962890628],[38.68011474609378,44.28009033203128],[37.53912353515628,44.65728759765631],[36.67547607421878,45.24468994140625],[37.40332031250003,45.40447998046878],[38.233093261718835,46.24090576171875],[37.67370605468753,46.63671875000003],[39.14770507812503,47.04467773437503],[39.12127685546878,47.26348876953131],[38.22369384765628,47.10229492187503],[37.42510986328128,47.02227783203128],[36.75988769531253,46.69873046874997],[35.823730468750085,46.64587402343753],[34.962280273437585,46.2733154296875],[35.02087402343753,45.65130615234381],[35.510070800781335,45.41009521484378],[36.530090332031335,45.47009277343753],[36.334716796875085,45.11328125],[35.24011230468753,44.94012451171878],[33.882507324218835,44.36151123046875],[33.32647705078128,44.56488037109381],[33.546875,45.03491210937503],[32.454284667968835,45.32751464843753],[32.630920410156335,45.51928710937503],[33.58807373046878,45.85168457031247],[33.29870605468753,46.0806884765625],[31.744079589843835,46.33349609375],[31.67529296875003,46.706298828125],[30.74890136718753,46.58312988281256],[30.377685546875085,46.03247070312503],[29.603271484375085,45.29327392578128],[29.62652587890628,45.03552246093747],[29.1417236328125,44.8203125],[28.837890625,44.91387939453125],[28.55810546875003,43.70751953125006],[28.03912353515628,43.29327392578125],[27.673889160156307,42.57788085937503],[27.996704101562557,42.00750732421881],[28.115478515625,41.6229248046875],[28.988525390625057,41.2999267578125],[28.8065185546875,41.05487060546881],[27.61907958984375,40.9998779296875],[27.1925048828125,40.69067382812506],[26.358093261718807,40.15209960937503],[26.04327392578128,40.61767578125003],[26.056884765625,40.82409667968747],[25.44769287109378,40.85247802734378],[24.9259033203125,40.94708251953128],[23.714904785156307,40.68707275390625],[24.40808105468753,40.12512207031253],[23.90008544921878,39.96209716796875],[23.34307861328122,39.96112060546872],[22.8140869140625,40.47607421875003],[22.626281738281307,40.25653076171878],[22.84967041015625,39.6593017578125],[23.35009765625003,39.19012451171878],[22.97308349609375,38.97088623046878],[23.53009033203122,38.51007080078128],[24.02508544921878,38.22009277343747],[24.040100097656307,37.65509033203128],[23.11511230468753,37.92010498046875],[23.410095214843807,37.41009521484378],[22.77508544921875,37.30511474609378],[23.15429687500003,36.42248535156253],[22.49011230468747,36.41009521484381],[21.67010498046878,36.84509277343747],[21.29510498046878,37.64508056640628],[21.12011718750003,38.31030273437506],[20.73010253906247,38.77008056640622],[20.21771240234375,39.34027099609381],[20.15008544921875,39.62512207031256],[19.98010253906253,39.69512939453131],[19.960083007812557,39.91510009765625],[19.4061279296875,40.25091552734378],[19.31909179687503,40.72729492187506],[19.40368652343753,41.40948486328125],[19.540100097656307,41.7200927734375],[19.37188720703125,41.87768554687503],[19.1624755859375,41.955078125],[18.882080078125,42.28149414062506],[18.4500732421875,42.4801025390625],[17.50988769531253,42.85009765624997],[16.93011474609375,43.21008300781256],[16.015502929687557,43.50732421875003],[15.17449951171875,44.24328613281253],[15.37628173828125,44.31787109375006],[14.920288085937528,44.73852539062503],[14.901672363281278,45.07611083984378],[14.258728027343807,45.23388671874997],[13.9522705078125,44.80212402343753],[13.6571044921875,45.13708496093756],[13.67950439453125,45.48413085937497],[13.715087890625,45.50030517578128],[13.93768310546875,45.59112548828131],[13.1417236328125,45.7366943359375],[12.328674316406278,45.38189697265622],[12.383911132812557,44.88549804687506],[12.261474609374972,44.60052490234378],[12.589294433593778,44.09149169921872],[13.52691650390625,43.58770751953128],[14.0299072265625,42.76110839843747],[15.142700195312557,41.955078125],[15.926330566406307,41.9613037109375],[16.16992187499997,41.74029541015622],[15.8892822265625,41.54107666015622],[16.78509521484378,41.17968750000003],[17.519287109375,40.87707519531253],[18.376708984375057,40.35571289062503],[18.480285644531307,40.16888427734378],[18.29351806640628,39.81091308593747],[17.73852539062497,40.27770996093753],[16.86968994140628,40.44232177734378],[16.44873046875003,39.79547119140622],[17.17150878906253,39.42468261718747],[17.052917480468807,38.90289306640628],[16.63507080078128,38.84368896484381],[16.10107421875,37.98590087890625],[15.684082031250028,37.90887451171878],[15.688110351562557,38.21472167968753],[15.892089843750057,38.75091552734372],[16.10931396484378,38.9644775390625],[15.718872070312528,39.54412841796878],[15.413696289062528,40.04827880859381],[14.998474121093778,40.17309570312503],[14.703308105468778,40.60467529296875],[14.060729980468778,40.78649902343753],[13.62811279296875,41.18829345703131],[12.888122558593807,41.25311279296878],[12.106689453125057,41.70452880859372],[11.191894531250028,42.35552978515625],[10.5120849609375,42.93151855468756],[10.200073242187528,43.92010498046872],[9.7025146484375,44.03631591796878],[8.888916015625,44.36627197265625],[8.428710937500028,44.2313232421875],[7.850891113281278,43.76727294921875],[7.435302734375057,43.69390869140622],[6.529296875000057,43.12890625000003],[4.556884765625028,43.39971923828125],[3.100524902343778,43.07531738281253],[2.986083984375028,42.47308349609381],[3.039489746093778,41.89208984375003],[2.091918945312528,41.22607421874997],[.810485839843778,41.01470947265628],[.721313476562528,40.67828369140622],[.106689453125057,40.12408447265631],[-.278686523437443,39.31011962890628],[.111328125000028,38.738525390625],[-.46710205078125,38.29248046874997],[-.683410644531278,37.64227294921872],[-1.438293457031222,37.44311523437506],[-2.14642333984375,36.67407226562506],[-3.415710449218693,36.65887451171875],[-4.368896484374943,36.67791748046872],[-4.995178222656193,36.32470703125],[-5.377075195312472,35.94689941406256],[-5.866394042968722,36.0299072265625],[-6.236694335937472,36.36767578124997],[-6.520202636718693,36.94287109375],[-7.453674316406222,37.09790039062497],[-7.8555908203125,36.83831787109372],[-8.382812499999943,36.97888183593747],[-8.898803710937472,36.86889648437503],[-8.746093749999972,37.65148925781253],[-8.840026855468693,38.26629638671878],[-9.287475585937443,38.35852050781253],[-9.526489257812472,38.73748779296875],[-9.4468994140625,39.39208984375],[-9.048278808593778,39.75512695312497],[-8.977294921875,40.15930175781247],[-8.768676757812443,40.76068115234372],[-8.790771484375,41.184326171875],[-8.990783691406193,41.54351806640628],[-9.034790039062472,41.88067626953122],[-8.984375,42.5928955078125],[-9.392883300781222,43.02667236328128],[-7.978210449218722,43.74847412109375],[-6.754516601562443,43.56787109375003],[-5.41180419921875,43.57427978515628],[-4.3477783203125,43.40350341796872],[-3.51751708984375,43.45587158203122],[-1.901306152343722,43.42291259765628],[-1.384216308593722,44.02270507812506],[-1.19378662109375,46.014892578125],[-2.225708007812443,47.06451416015628],[-2.963195800781193,47.5703125],[-4.491577148437472,47.95507812500003],[-4.592285156249972,48.68408203125006],[-3.295776367187472,48.90167236328128],[-1.616516113281193,48.64447021484378],[-1.933410644531193,49.77648925781253],[-.989379882812443,49.34747314453122],[1.33868408203125,50.1273193359375],[1.63909912109375,50.94671630859375],[2.513488769531307,51.14849853515625],[3.315124511718807,51.34588623046881],[3.830322265625057,51.6204833984375],[4.70611572265625,53.0919189453125],[6.074279785156278,53.51049804687503],[6.9052734375,53.48229980468756],[7.100524902343778,53.69390869140628],[7.936279296874972,53.74829101562497],[8.1217041015625,53.52789306640631],[8.80072021484375,54.0208740234375],[8.572082519531307,54.39569091796875],[8.526306152343807,54.96289062499997],[8.120300292968778,55.51770019531253],[8.090087890625057,56.54010009765625],[8.256713867187472,56.81011962890628],[8.543518066406278,57.110107421875],[9.42449951171875,57.172119140625],[9.775695800781307,57.44787597656256],[10.580078125,57.7301025390625],[10.546081542968807,57.21588134765625],[10.250122070312528,56.89007568359372],[10.370117187500028,56.610107421875],[10.912292480468807,56.45867919921875],[10.66790771484375,56.08148193359375],[10.370117187500028,56.19012451171875],[9.650085449218778,55.4700927734375],[9.921875,54.98309326171881],[9.939697265625028,54.59667968749997],[10.950073242187557,54.36370849609372],[10.93951416015625,54.00872802734381],[11.956298828124972,54.19647216796878],[12.518493652343722,54.47052001953122],[13.647521972656307,54.07550048828122],[14.119689941406307,53.75708007812497],[14.802917480468807,54.05072021484375],[16.363525390625,54.51330566406253],[17.622924804687557,54.85168457031256],[18.62091064453128,54.68267822265628],[18.696289062500057,54.43872070312503],[19.66070556640628,54.42608642578125],[19.88848876953122,54.86608886718756],[21.26849365234378,55.19049072265628],[21.055908203125,56.0311279296875],[21.09051513671875,56.78387451171875],[21.581909179687557,57.41192626953122],[22.52447509765625,57.75347900390625],[23.3184814453125,57.00628662109378],[24.1207275390625,57.02569580078122],[24.31292724609378,57.79351806640625],[24.42907714843753,58.38348388671875],[24.061279296875057,58.25750732421878],[23.426696777343807,58.61267089843753],[23.339904785156307,59.18731689453125],[24.60430908203122,59.46588134765625],[25.86431884765625,59.61108398437503],[26.949279785156307,59.44592285156247],[27.98107910156247,59.47552490234375],[29.11767578125,60.028076171875],[28.070129394531307,60.50347900390625],[26.25531005859372,60.42388916015628],[24.49670410156253,60.05731201171881],[22.86968994140625,59.84649658203125],[22.2908935546875,60.39190673828125],[21.322326660156307,60.72027587890628],[21.54492187499997,61.705322265625],[21.059326171875,62.60748291015625],[21.53607177734375,63.18988037109375],[22.442687988281307,63.81787109374997],[24.73052978515628,64.90228271484372],[25.3980712890625,65.11151123046872],[25.29412841796875,65.53448486328122],[23.90350341796878,66.00689697265628],[22.183288574218807,65.72387695312497],[21.213500976562557,65.02612304687503],[21.36968994140628,64.41369628906256],[19.7789306640625,63.60968017578122],[17.847900390625057,62.74951171875003],[17.11968994140625,61.34130859375003],[17.831481933593807,60.63671875],[18.78771972656253,60.08190917968753],[17.86932373046878,58.95391845703131],[16.829284667968807,58.71990966796872],[16.44769287109378,57.04107666015625],[15.879882812500057,56.10430908203128],[14.666687011718778,56.20092773437503],[14.100708007812557,55.40789794921875],[12.942871093750057,55.36187744140628],[12.6251220703125,56.30712890625],[11.7880859375,57.44189453125],[11.027282714843778,58.85607910156247],[10.356689453125057,59.46990966796875],[8.382080078125028,58.31329345703125],[7.04888916015625,58.07891845703131],[5.6658935546875,58.58807373046878],[5.308288574218778,59.66333007812503],[4.99212646484375,61.97113037109378],[5.912902832031278,62.61450195312506],[8.55352783203125,63.45410156250003],[10.5277099609375,64.48608398437506],[12.358276367187472,65.87969970703122],[14.761291503906278,67.81072998046875],[16.4359130859375,68.56329345703128],[19.184082031250057,69.81750488281256],[21.378479003906307,70.25531005859378],[23.023681640625057,70.20208740234378],[24.546691894531307,71.030517578125],[26.370117187500057,70.98632812500006],[28.16552734375,71.18548583984375],[31.29351806640628,70.45391845703122],[30.00549316406253,70.18627929687503],[31.10107421875003,69.55810546875006],[32.13269042968753,69.90588378906253],[33.775512695312585,69.301513671875],[36.514099121093835,69.0634765625],[40.29248046875003,67.93249511718747],[41.059875488281335,67.45727539062497],[41.12609863281253,66.7916870117188],[40.01593017578128,66.26629638671878],[38.38287353515628,65.99951171875],[33.91870117187503,66.75970458984378],[33.184509277343835,66.63250732421878],[34.81488037109378,65.90008544921878],[34.94390869140628,64.41448974609372],[36.231323242187585,64.10949707031247],[37.012878417968835,63.84991455078122],[37.142089843750085,64.33471679687503],[36.517700195312585,64.78027343750003],[37.17608642578128,65.143310546875],[39.593505859375085,64.52087402343753],[40.43572998046878,64.76452636718753],[39.762695312500085,65.4968872070313],[42.093078613281335,66.47631835937497],[43.01611328125003,66.41870117187506],[43.949890136718835,66.06909179687506],[44.532287597656335,66.75628662109378],[43.698486328125085,67.35247802734375],[44.187927246093835,67.9505004882813],[43.45288085937503,68.57092285156253],[46.25012207031253,68.25012207031253],[46.821289062500085,67.68988037109372],[45.555297851562585,67.56652832031253],[45.562072753906335,67.01007080078128],[46.349121093750085,66.66772460937497],[47.894287109375085,66.884521484375],[48.13867187500003,67.52252197265625],[50.227722167968835,67.99871826171878],[53.717529296875085,68.85748291015625],[54.471679687500085,68.80828857421875],[53.48590087890628,68.20129394531253],[54.726318359375085,68.09710693359375],[55.44268798828128,68.438720703125],[57.317077636718835,68.46630859375003],[58.802124023437585,68.88092041015622],[59.94152832031253,68.27850341796875],[61.077880859375085,68.94067382812503],[60.030090332031335,69.52008056640622],[60.550109863281335,69.85009765625003],[63.50408935546878,69.54748535156253],[64.88812255859378,69.23492431640622],[68.51208496093753,68.09228515625003],[69.18072509765628,68.61572265625],[68.16448974609378,69.14428710937503],[68.13531494140628,69.35650634765622],[66.93011474609384,69.45471191406253],[67.25988769531259,69.92871093749997],[66.72491455078128,70.70892333984372],[66.69470214843753,71.02911376953128],[68.54010009765634,71.93450927734375],[69.19628906250003,72.84350585937503],[69.94012451171878,73.04010009765625],[72.58752441406253,72.77630615234372],[72.79608154296878,72.22009277343756],[71.84808349609384,71.40911865234372],[72.47009277343759,71.09027099609378],[72.79187011718759,70.39111328125003],[72.56469726562509,69.02087402343753],[73.66790771484384,68.40789794921872],[73.23870849609378,67.74047851562503],[71.28009033203134,66.32012939453125],[72.42309570312503,66.17272949218753],[72.82067871093759,66.53271484375],[73.92108154296878,66.7894897460938],[74.18652343750009,67.2843017578125],[75.05212402343753,67.76049804687503],[74.46929931640628,68.32910156250006],[74.93591308593759,68.98931884765628],[73.84228515625003,69.07147216796872],[73.60192871093759,69.627685546875],[74.39990234375003,70.63189697265625],[73.10107421875003,71.44708251953125],[74.89093017578128,72.12127685546878],[74.65930175781253,72.83227539062497],[75.15808105468753,72.8551025390625],[75.68347167968753,72.30047607421878],[75.28912353515628,71.335693359375],[76.35913085937503,71.15289306640625],[75.90307617187503,71.87408447265628],[77.57672119140634,72.26727294921878],[79.65209960937509,72.32012939453128],[81.50012207031253,71.75012207031256],[80.61071777343753,72.58288574218747],[80.51110839843759,73.64831542968756],[82.25012207031259,73.85009765625003],[84.65527343750009,73.805908203125],[86.82232666015634,73.93688964843753],[86.00970458984384,74.45971679687497],[87.16687011718759,75.11651611328122],[88.31567382812509,75.1439208984375],[90.26007080078128,75.64007568359372],[92.90069580078128,75.77331542968747],[93.23431396484378,76.04730224609372],[95.86010742187509,76.1400756835938],[96.67828369140628,75.91552734375],[98.92248535156253,76.44689941406247],[100.75970458984384,76.43029785156247],[101.03527832031253,76.86187744140625],[101.99090576171884,77.2874755859375],[104.35168457031253,77.69787597656253],[106.06671142578134,77.3739013671875],[104.70507812500003,77.12750244140628],[106.97027587890628,76.97430419921875]],[[49.11029052734378,41.28228759765625],[49.618896484375085,40.57287597656253],[50.08489990234378,40.52630615234375],[50.39288330078128,40.25653076171878],[49.56927490234378,40.17608642578122],[49.39532470703128,39.39947509765628],[49.223327636718835,39.04931640624997],[48.85650634765628,38.81549072265625],[48.88330078125003,38.32031250000006],[49.19970703125003,37.5828857421875],[50.14788818359378,37.37469482421875],[50.842285156250085,36.87292480468756],[52.264099121093835,36.70050048828131],[53.825927734375085,36.965087890625],[53.921691894531335,37.19891357421875],[53.73547363281253,37.90612792968756],[53.88092041015628,38.95208740234378],[53.101074218750085,39.29071044921875],[53.35791015625003,39.97528076171878],[52.69409179687503,40.03369140624997],[52.915283203125085,40.87652587890628],[53.858276367187585,40.631103515625],[54.736877441406335,40.95111083984381],[54.008300781250085,41.55133056640628],[53.72167968750003,42.12329101562497],[52.91668701171878,41.86810302734375],[52.81469726562503,41.135498046875],[52.50250244140628,41.7833251953125],[52.44628906250003,42.02728271484375],[52.69207763671878,42.44390869140631],[52.50152587890628,42.79229736328122],[51.34252929687503,43.13311767578131],[50.891296386718835,44.03112792968747],[50.339111328125085,44.28411865234381],[50.305725097656335,44.60992431640625],[51.278503417968835,44.51489257812503],[51.31689453125003,45.24609374999997],[52.16748046875003,45.40850830078122],[53.040893554687585,45.25909423828125],[53.22088623046878,46.23468017578122],[53.04272460937503,46.85308837890628],[52.042114257812585,46.80468749999997],[51.192077636718835,47.04870605468753],[50.034118652343835,46.609130859375],[49.10131835937503,46.39947509765622],[48.645507812500085,45.80627441406256],[47.675903320312585,45.64147949218756],[46.68212890625003,44.60931396484381],[47.59088134765628,43.66027832031253],[47.492492675781335,42.9866943359375],[48.584472656250085,41.80889892578125],[49.11029052734378,41.28228759765625]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:1.5},geometry:{type:"Polygon",coordinates:[[[-93.84000301794401,77.5199972602345],[-94.29560828324517,77.49134267852878],[-96.16965410031,77.55511139597698],[-96.43630449093612,77.83462921824372],[-94.4225772773863,77.82000478790508],[-93.72065629756597,77.63433136668033],[-93.84000301794401,77.5199972602345]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:1},geometry:{type:"Polygon",coordinates:[[[-110.18693803591307,77.69701487905039],[-112.05119116905848,77.40922882761694],[-113.53427893761916,77.73220652944124],[-112.72458675825395,78.05105011668203],[-111.26444332563086,78.15295604116164],[-109.85445187054711,77.99632477488493],[-110.18693803591307,77.69701487905039]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:1},geometry:{type:"Polygon",coordinates:[[[24.72412,77.85385],[22.49032,77.44493],[20.72601,77.67704],[21.41611,77.93504],[20.8119,78.25463],[22.88426,78.45494],[23.28134,78.07954],[24.72412,77.85385]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:1.5},geometry:{type:"Polygon",coordinates:[[[-109.6631457182026,78.60197256134569],[-110.88131425661896,78.40691986765992],[-112.54209143761518,78.40790171987351],[-112.5258908760917,78.55055451121515],[-111.50001034223341,78.84999359813057],[-110.96366065147603,78.8044408230653],[-109.6631457182026,78.60197256134569]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:1},geometry:{type:"Polygon",coordinates:[[[-95.83029496944926,78.05694122996334],[-97.30984290239803,77.8505972358218],[-98.12428931353409,78.08285696075768],[-98.55286780474657,78.45810537384503],[-98.63198442258545,78.87193024363839],[-97.33723141151253,78.83198436147669],[-96.7543987699087,78.76581268992709],[-95.5592779202945,78.41831452098029],[-95.83029496944926,78.05694122996334]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:.5},geometry:{type:"Polygon",coordinates:[[[-100.06019182005224,78.32475434031582],[-99.67093909381353,77.9075446642075],[-101.30394019245293,78.0189848904449],[-102.94980872273305,78.3432286648603],[-105.17613277873156,78.38033234324584],[-104.21042945027718,78.67742015249178],[-105.41958045125855,78.91833567983653],[-105.49228919149326,79.30159393992912],[-103.52928239623785,79.16534902619165],[-100.82515804726873,78.8004617377787],[-100.06019182005224,78.32475434031582]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:.5},geometry:{type:"Polygon",coordinates:[[[105.07547,78.30689],[99.43814,77.921],[101.2649,79.23399],[102.08635,79.34641],[102.837815,79.28129],[105.37243,78.7133400000001],[105.07547,78.30689]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:0},geometry:{type:"Polygon",coordinates:[[[18.25183,79.70175],[21.54383,78.95611],[19.02737,78.5626],[18.47172,77.82669],[17.59441,77.63796],[17.1182,76.80941],[15.91315,76.77045],[13.76259,77.38035],[14.669560000000104,77.73565],[13.170600000000121,78.02493],[11.22231,78.8693],[10.4445300000001,79.65239],[13.17077,80.01046],[13.71852,79.66039],[15.14282,79.67431],[15.52255,80.01608],[16.99085,80.05086],[18.25183,79.70175]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:0},geometry:{type:"Polygon",coordinates:[[[25.44762535981198,80.4073403998946],[27.4075057309135,80.05640574820055],[25.92465050629818,79.51783397085455],[23.024465773213706,79.4000117052291],[20.075188429451885,79.56682322866726],[19.897266473071,79.84236196564751],[18.462263624757895,79.85988027619442],[17.368015170977543,80.3188961860271],[20.455992059010697,80.59815562613224],[21.90794477711549,80.35767934846206],[22.919252557067438,80.6571442735935],[25.44762535981198,80.4073403998946]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:1,min_zoom:1},geometry:{type:"Polygon",coordinates:[[[51.136186557831394,80.54728017854103],[49.79368452332082,80.41542776154822],[48.8944112485776,80.33956675894379],[48.754936557821765,80.17546824820093],[47.58611901224421,80.01018117951534],[46.50282596210971,80.24724681265437],[47.07245527526297,80.55942414012947],[44.84695804218123,80.5898098823171],[46.79913862487123,80.77191762971373],[48.318477410684665,80.78400991486996],[48.52280602396675,80.51456899690024],[49.097189568890855,80.75398590770834],[50.039767693894674,80.91888540315182],[51.52293297710375,80.69972565380192],[51.136186557831394,80.54728017854103]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:0},geometry:{type:"Polygon",coordinates:[[[99.93976,78.88094],[97.75794,78.7562],[94.97259,79.04474500000012],[93.31288,79.42650000000012],[92.5454,80.14379],[91.18107000000012,80.34146],[93.77766,81.0246],[95.940895,81.2504],[97.88385,80.7469750000001],[100.186655,79.780135],[99.93976,78.88094]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:0},geometry:{type:"Polygon",coordinates:[[[-87.02,79.66],[-85.81435,79.3369],[-87.18756,79.0393],[-89.03535,78.28723],[-90.80436,78.21533],[-92.87669,78.34333],[-93.95116,78.75099],[-93.93573999999987,79.11373],[-93.14524,79.38010000000011],[-94.974,79.37248],[-96.07614,79.7050200000001],[-96.70972,80.15777000000011],[-96.01644,80.60233],[-95.32345,80.9072900000001],[-94.29843,80.97727],[-94.73542,81.20646],[-92.40984,81.2573900000001],[-91.13289,80.72345],[-89.45,80.50932203389829],[-87.81,80.3200000000001],[-87.02,79.66]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:0},geometry:{type:"Polygon",coordinates:[[[-68.5,83.10632151676583],[-65.82735,83.02801000000014],[-63.68,82.9],[-61.85,82.62860000000015],[-61.89388,82.36165],[-64.334,81.92775],[-66.75342,81.72527],[-67.65755,81.50141],[-65.48031,81.50657],[-67.84,80.9],[-69.4697,80.61683000000014],[-71.18,79.8],[-73.2428,79.63415],[-73.88,79.43016220480209],[-76.90773,79.32309],[-75.52924,79.19766],[-76.22046,79.01907],[-75.39344999999989,78.52581],[-76.34353999999988,78.18296],[-77.88851,77.89991],[-78.36269,77.50859],[-79.75951,77.20968],[-79.61965,76.98336],[-77.91089,77.022045],[-77.88911,76.777955],[-80.56125,76.17812],[-83.17439,76.45403],[-86.11184,76.29901],[-87.6,76.42],[-89.49068,76.47239],[-89.6161,76.95213],[-87.76739,77.1783300000001],[-88.26,77.9],[-87.65,77.9702222222223],[-84.97634,77.53873],[-86.34,78.18],[-87.96192,78.37181],[-87.15198,78.75867],[-85.37868,78.9969],[-85.09495,79.34543],[-86.50734,79.73624],[-86.93179,80.25145],[-84.19844,80.20836],[-83.40869565217383,80.10000000000011],[-81.84823,80.46442],[-84.1,80.58],[-87.59895,80.51627],[-89.36663,80.85569],[-90.2,81.26],[-91.36786,81.5531],[-91.58702,81.89429],[-90.1,82.085],[-88.93227,82.11751],[-86.97024,82.27961],[-85.5,82.65227345805704],[-84.260005,82.6],[-83.18,82.32],[-82.42,82.86],[-81.1,83.02],[-79.30664,83.13056],[-76.25,83.1720588235294],[-75.71878,83.06404],[-72.83153,83.23324],[-70.665765,83.16978075838293],[-68.5,83.10632151676583]]]}},{type:"Feature",properties:{featurecla:"Land",scalerank:0,min_zoom:0},geometry:{type:"Polygon",coordinates:[[[-27.10046,83.51966],[-20.84539,82.72669],[-22.69182,82.34165],[-26.51753,82.29765000000012],[-31.9,82.2000000000001],[-31.39646,82.02154],[-27.85666,82.1317800000001],[-24.84448,81.78697000000011],[-22.90327999999988,82.0931700000001],[-22.07175,81.73449000000011],[-23.169609999999892,81.15271],[-20.62363,81.52462],[-15.768179999999887,81.91245],[-12.77018,81.71885],[-12.20855,81.29154],[-16.28533,80.58004],[-16.85,80.35],[-20.04624,80.17708],[-17.73035,80.12912],[-18.9,79.4],[-19.70499,78.75128],[-19.67353,77.63859],[-18.47285,76.98565],[-20.03503,76.94434],[-21.67944,76.62795],[-19.83407,76.09808],[-19.59896,75.24838],[-20.66818,75.15585],[-19.37281,74.29561],[-21.59422,74.2238200000001],[-20.43454,73.81713],[-20.76234,73.46436],[-22.17221,73.30955],[-23.56593,73.30663],[-22.31311,72.62928],[-22.29954,72.18409],[-24.27834,72.59788],[-24.79296,72.3302000000001],[-23.44296,72.08016],[-22.13281,71.46898000000013],[-21.75355999999988,70.66369],[-23.53603,70.471],[-24.30702,70.85649],[-25.54341,71.43094],[-25.20135,70.75226],[-26.36276,70.22646],[-23.72742,70.18401],[-22.34902,70.12946],[-25.02927,69.2588],[-27.74737,68.47046],[-30.67371,68.12503000000012],[-31.77665,68.12078000000011],[-32.81105,67.73547],[-34.20196,66.67974],[-36.35284,65.9789],[-37.04378,65.93768],[-38.37505,65.69213],[-39.81222,65.45848],[-40.66899,64.83997],[-40.68281,64.13902],[-41.1887,63.48246],[-42.81938,62.68233],[-42.41666,61.9009300000001],[-42.86619,61.07404],[-43.3784,60.09772],[-44.7875,60.03676],[-46.26364,60.85328],[-48.26294,60.85843],[-49.23308,61.40681],[-49.90039,62.38336],[-51.63325,63.62691],[-52.14014,64.27842000000012],[-52.27659,65.1767],[-53.66166,66.09957],[-53.30161,66.8365],[-53.96910999999989,67.18899],[-52.9804,68.35759],[-51.47535999999988,68.72958000000011],[-51.08041,69.14781],[-50.87122,69.9291],[-52.013585,69.574925],[-52.55792,69.42616],[-53.45629,69.283625],[-54.68336,69.61003],[-54.75001,70.28932],[-54.35884,70.821315],[-53.431315,70.835755],[-51.39014,70.56978000000012],[-53.10937,71.20485],[-54.00422,71.54719],[-55,71.4065369672725],[-55.83468,71.65444],[-54.71819,72.58625],[-55.326339999999874,72.95861],[-56.12003,73.6497700000001],[-57.32363,74.71026],[-58.59679,75.09861],[-58.58515999999989,75.51727000000011],[-61.26861,76.10238],[-63.391649999999885,76.1752],[-66.06427,76.13486],[-68.50438,76.06141],[-69.66485,76.37975],[-71.40257,77.0085700000001],[-68.77671,77.32312],[-66.76397,77.37595],[-71.04293,77.63595],[-73.297,78.04419],[-73.15937999999989,78.43271],[-69.37345,78.91388],[-65.7107,79.39436],[-65.3239,79.75814],[-68.02298,80.11721],[-67.15129,80.51582],[-63.68925,81.2139600000001],[-62.23444,81.3211],[-62.65116,81.77042],[-60.28249,82.0336300000001],[-57.20744,82.19074],[-54.13442,82.19962],[-53.04328,81.88833],[-50.39061,82.43883],[-48.00386,82.06481],[-46.59984,81.9859450000001],[-44.523,81.6607],[-46.9007,82.19979],[-46.76379,82.62796],[-43.40644,83.22516],[-39.89753,83.18018],[-38.62214,83.54905],[-35.08787,83.64513],[-27.10046,83.51966]]]}}]};var Ma=(i,e)=>{let t=i*Math.PI/180,n=e*Math.PI/180;return[Math.cos(t)*Math.sin(n),Math.sin(t),Math.cos(t)*Math.cos(n)]},u1=(i,e)=>{for(let t=0;t<i.length-1;t++)e.push(...i[t],...i[t+1])};window.createGlobe=(i,{color:e="#ff1f8a",size:t=210,step:n=1.4,dot:r=.011,lat:s=23,lng:o=-23}={})=>{let c=new vr,l=new Dt(50,1,.1,100);l.position.set(0,0,2.25);let u=new na({antialias:!0,alpha:!0});u.setSize(t,t),u.domElement.style.cssText="display:block;pointer-events:none;image-rendering:auto",i.appendChild(u.domElement);let f=[],h=(R,U)=>{let O=new R({color:new Ve(e),...U});return f.push(O),O},d=(R,U,O)=>{let K=new jt;return K.setAttribute("position",new gt(R.map(H=>H*.863*U),3)),new Tr(K,h(Vi,{transparent:!0,opacity:O}))};[[1.045,.17],[1.1,.07]].forEach(([R,U])=>c.add(new Ut(new gi(.863*R,48,48),h(ni,{transparent:!0,opacity:U,side:At,depthWrite:!1}))));let g=new Un;g.rotation.set(s*Math.PI/180,o*Math.PI/180,0),c.add(g),g.add(new Ut(new gi(.863,64,64),new ni({color:0})));let v=[];for(let R=-75;R<=75;R+=15)u1(Array.from({length:73},(U,O)=>Ma(R,O*5-180)),v);for(let R=-180;R<180;R+=15)u1(Array.from({length:37},(U,O)=>Ma(O*5-90,R)),v);g.add(d(v,1.002,.2));let m=[];c1.features.forEach(R=>{let U=R.geometry;(U.type==="Polygon"?[U.coordinates]:U.coordinates).forEach(K=>K.forEach(H=>u1(H.map(([Q,ee])=>Ma(ee,Q)),m)))}),g.add(d(m,1.004,.55));let p=2048,M=1024,A=document.createElement("canvas");A.width=p,A.height=M;let S=A.getContext("2d",{willReadFrequently:!0});S.fillStyle="#000",S.fillRect(0,0,p,M),S.fillStyle="#fff",S.beginPath();let T=nc(sc().fitSize([p,M],{type:"Sphere"}),S);c1.features.forEach(R=>T(R)),S.fill();let E=S.getImageData(0,0,p,M).data,_=(R,U)=>{let O=Math.round((R+180)/360*p)%p,K=Math.max(0,Math.min(M-1,Math.round((90-U)/180*M)));return E[(K*p+O)*4]>128},b=[];for(let R=-90;R<=90;R+=n){let U=Math.cos(Math.abs(R)*Math.PI/180),O=U>.01?n/Math.max(.3,U):360;for(let K=-180;K<180;K+=O)_(K,R)&&b.push(Ma(R,K))}let D=new Ar(new gi(r,6,4),h(ni,{}),b.length),I=new je;b.forEach((R,U)=>{I.setPosition(R[0]*.863,R[1]*.863,R[2]*.863),D.setMatrixAt(U,I)}),g.add(D);let L=1,k=1,V=performance.now(),C=R=>{let U=Math.min((R-V)/1e3,.05);V=R,L+=(k-L)*Math.min(1,U*4),g.rotation.y-=.2*L*U,u.render(c,l),requestAnimationFrame(C)};return requestAnimationFrame(C),{setColor:R=>f.forEach(U=>U.color.set(R)),setRatio:R=>{u.setPixelRatio(R),u.setSize(t,t)},spin:R=>{k=R?1:0}}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
