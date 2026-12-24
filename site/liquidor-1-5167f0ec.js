(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var vh=0,Bl=1,Sh=2;var ur=1,Eh=2,ws=3,gi=0,Vt=1,Fn=2,Oi=0,bs=1,ki=2,Tl=3,Il=4,wh=5;var Zi=100,bh=101,Ch=102,Bh=103,Th=104,Ih=200,Dh=201,Rh=202,Lh=203,Dl=204,Rl=205,Fh=206,Nh=207,Uh=208,Ph=209,Gh=210,Oh=211,kh=212,Zh=213,Wh=214,ha=0,ua=1,da=2,As=3,fa=4,pa=5,ma=6,ga=7,Ll=0,Qh=1,zh=2,Nn=0,Fl=1,Nl=2,Ul=3,Pl=4,Gl=5,Ol=6,kl=7;var Zl=300,ti=301,Ai=302,dr=303,fr=304,Aa=1e3,bn=1001,xa=1002,yt=1003,Za=1004;var Wl=1005;var zt=1006,Hh=1007;var Wi=1008;var Kt=1009,Ql=1010,zl=1011,Cs=1012,Wa=1013,xn=1014,rn=1015,Mn=1016,Qa=1017,za=1018,Qi=1020,Hl=35902,ql=35899,Vl=1021,Yl=1022,yn=1023,Bn=1026,Un=1027,Ha=1028,qa=1029,xi=1030,Va=1031;var Ya=1033,pr=33776,mr=33777,gr=33778,Ar=33779,Ja=35840,Ka=35841,ja=35842,Xa=35843,$a=36196,eo=37492,to=37496,no=37488,io=37489,xr=37490,so=37491,ro=37808,ao=37809,oo=37810,lo=37811,co=37812,ho=37813,uo=37814,fo=37815,po=37816,mo=37817,go=37818,Ao=37819,xo=37820,Mo=37821,yo=36492,_o=36494,vo=36495,So=36283,Eo=36284,Mr=36285,wo=36286;var Hs=2300,Ma=2301,la=2302,yl=2303,_l=2400,vl=2401,Sl=2402;var qh=3200;var bo=0,Vh=1,ni="",Dt="srgb",qs="srgb-linear",Vs="linear",lt="srgb";var ca=7680;var Yh=519,Jh=512,Kh=513,jh=514,Jl=515,Xh=516,$h=517,Kl=518,jl=519,Xl=35044,Bs=35048;var $l="300 es",on=2e3,xs=2001;function Sd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Ed={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ed.Float16Array=Float16Array);function wd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ys(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function eu(){let i=Ys("canvas");return i.style.display="block",i}var Qc={},Ms=null;function Js(...i){let e="THREE."+i.shift();Ms?Ms("log",e,...i):console.log(e,...i)}function tu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Oe(...i){i=tu(i);let e="THREE."+i.shift();if(Ms)Ms("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ue(...i){i=tu(i);let e="THREE."+i.shift();if(Ms)Ms("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Cn(...i){let e=i.join(" ");e in Qc||(Qc[e]=!0,Oe(...i))}function nu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var iu={[ha]:ha,[da]:ma,[fa]:fa,[As]:pa,[ua]:ua,[ma]:da,[ga]:ga,[pa]:As},Tn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Jo=Math.PI/180,ya=180/Math.PI;function zi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gt[i&255]+Gt[i>>8&255]+Gt[i>>16&255]+Gt[i>>24&255]+"-"+Gt[e&255]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[t&63|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[n&255]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]).toLowerCase()}function et(i,e,t){return Math.max(e,Math.min(t,i))}function bd(i,e){return(i%e+e)%e}function Ko(i,e,t){return(1-t)*i+t*e}function Co(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Bo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function su(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Bo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function ru(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Bo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ze=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],g=r[a+1],A=r[a+2],S=r[a+3];if(d!==S||l!==h||c!==g||u!==A){let m=l*h+c*g+u*A+d*S;m<0&&(h=-h,g=-g,A=-A,S=-S,m=-m);let p=1-o;if(m<.9995){let E=Math.acos(m),B=Math.sin(E);p=Math.sin(p*E)/B,o=Math.sin(o*E)/B,l=l*p+h*o,c=c*p+g*o,u=u*p+A*o,d=d*p+S*o}else{l=l*p+h*o,c=c*p+g*o,u=u*p+A*o,d=d*p+S*o;let E=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=E,c*=E,u*=E,d*=E}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[a],h=r[a+1],g=r[a+2],A=r[a+3];return e[t]=o*A+u*d+l*g-c*h,e[t+1]=l*A+u*h+c*d-o*g,e[t+2]=c*A+u*g+o*h-l*d,e[t+3]=u*A-o*d-l*h-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),d=o(r/2),h=l(n/2),g=l(s/2),A=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*g*A,this._y=c*g*d-h*u*A,this._z=c*u*A+h*g*d,this._w=c*u*d-h*g*A;break;case"YXZ":this._x=h*u*d+c*g*A,this._y=c*g*d-h*u*A,this._z=c*u*A-h*g*d,this._w=c*u*d+h*g*A;break;case"ZXY":this._x=h*u*d-c*g*A,this._y=c*g*d+h*u*A,this._z=c*u*A+h*g*d,this._w=c*u*d-h*g*A;break;case"ZYX":this._x=h*u*d-c*g*A,this._y=c*g*d+h*u*A,this._z=c*u*A-h*g*d,this._w=c*u*d+h*g*A;break;case"YZX":this._x=h*u*d+c*g*A,this._y=c*g*d+h*u*A,this._z=c*u*A-h*g*d,this._w=c*u*d-h*g*A;break;case"XZY":this._x=h*u*d-c*g*A,this._y=c*g*d-h*u*A,this._z=c*u*A+h*g*d,this._w=c*u*d+h*g*A;break;default:Oe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){let g=.5/Math.sqrt(h+1);this._w=.25/g,this._x=(u-l)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(n>o&&n>d){let g=2*Math.sqrt(1+n-o-d);this._w=(u-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(o>d){let g=2*Math.sqrt(1+o-n-d);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+u)/g}else{let g=2*Math.sqrt(1+d-n-o);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(l+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return jo.copy(this).projectOnVector(e),this.sub(jo)}reflect(e){return this.sub(jo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jo=new G,zc=new hn,We=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],g=n[5],A=n[8],S=s[0],m=s[3],p=s[6],E=s[1],B=s[4],w=s[7],b=s[2],v=s[5],f=s[8];return r[0]=a*S+o*E+l*b,r[3]=a*m+o*B+l*v,r[6]=a*p+o*w+l*f,r[1]=c*S+u*E+d*b,r[4]=c*m+u*B+d*v,r[7]=c*p+u*w+d*f,r[2]=h*S+g*E+A*b,r[5]=h*m+g*B+A*v,r[8]=h*p+g*w+A*f,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*r,g=c*r-a*l,A=t*d+n*h+s*g;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/A;return e[0]=d*S,e[1]=(s*c-u*n)*S,e[2]=(o*n-s*a)*S,e[3]=h*S,e[4]=(u*t-s*l)*S,e[5]=(s*r-o*t)*S,e[6]=g*S,e[7]=(n*l-c*t)*S,e[8]=(a*t-n*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Cn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xo.makeScale(e,t)),this}rotate(e){return Cn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xo.makeRotation(-e)),this}translate(e,t){return Cn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Xo=new We,Hc=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qc=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cd(){let i={enabled:!0,workingColorSpace:qs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===lt&&(s.r=Vn(s.r),s.g=Vn(s.g),s.b=Vn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===lt&&(s.r=gs(s.r),s.g=gs(s.g),s.b=gs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ni?Vs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[qs]:{primaries:e,whitePoint:n,transfer:Vs,toXYZ:Hc,fromXYZ:qc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Dt},outputColorSpaceConfig:{drawingBufferColorSpace:Dt}},[Dt]:{primaries:e,whitePoint:n,transfer:lt,toXYZ:Hc,fromXYZ:qc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Dt}}}),i}var $e=Cd();function Vn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function gs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Xi,_a=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Xi===void 0&&(Xi=Ys("canvas")),Xi.width=e.width,Xi.height=e.height;let s=Xi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Xi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ys("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Vn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Vn(t[n]/255)*255):t[n]=Vn(t[n]);return{data:t,width:e.width,height:e.height}}else return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Bd=0,ys=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=zi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push($o(s[a].image)):r.push($o(s[a]))}else r=$o(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function $o(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_a.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Oe("Texture: Unable to serialize Texture."),{})}var Td=0,el=new G,Ht=class i extends Tn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=bn,s=bn,r=zt,a=Wi,o=yn,l=Kt,c=i.DEFAULT_ANISOTROPY,u=ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=zi(),this.name="",this.source=new ys(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(el).x}get height(){return this.source.getSize(el).y}get depth(){return this.source.getSize(el).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Oe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Oe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Aa:e.x=e.x-Math.floor(e.x);break;case bn:e.x=e.x<0?0:1;break;case xa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Aa:e.y=e.y-Math.floor(e.y);break;case bn:e.y=e.y<0?0:1;break;case xa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=Zl;Ht.DEFAULT_ANISOTROPY=1;var ft=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=et(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],g=l[5],A=l[9],S=l[2],m=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-S)<.01&&Math.abs(A-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+S)<.1&&Math.abs(A+m)<.1&&Math.abs(c+g+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let B=(c+1)/2,w=(g+1)/2,b=(p+1)/2,v=(u+h)/4,f=(d+S)/4,y=(A+m)/4;return B>w&&B>b?B<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(B),s=v/n,r=f/n):w>b?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=v/s,r=y/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=f/r,s=y/r),this.set(n,s,r,t),this}let E=Math.sqrt((m-A)*(m-A)+(d-S)*(d-S)+(h-u)*(h-u));return Math.abs(E)<.001&&(E=1),this.x=(m-A)/E,this.y=(d-S)/E,this.z=(h-u)/E,this.w=Math.acos((c+g+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},va=class extends Tn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ht({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ys(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},nn=class extends va{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ks=class extends Ht{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yt,this.minFilter=yt,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sa=class extends Ht{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yt,this.minFilter=yt,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var at=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,u,d,h,g,A,S,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,d,h,g,A,S,m)}set(e,t,n,s,r,a,o,l,c,u,d,h,g,A,S,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=g,p[7]=A,p[11]=S,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/$i.setFromMatrixColumn(e,0).length(),r=1/$i.setFromMatrixColumn(e,1).length(),a=1/$i.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,g=a*d,A=o*u,S=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=g+A*c,t[5]=h-S*c,t[9]=-o*l,t[2]=S-h*c,t[6]=A+g*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,g=l*d,A=c*u,S=c*d;t[0]=h+S*o,t[4]=A*o-g,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=g*o-A,t[6]=S+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,g=l*d,A=c*u,S=c*d;t[0]=h-S*o,t[4]=-a*d,t[8]=A+g*o,t[1]=g+A*o,t[5]=a*u,t[9]=S-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,g=a*d,A=o*u,S=o*d;t[0]=l*u,t[4]=A*c-g,t[8]=h*c+S,t[1]=l*d,t[5]=S*c+h,t[9]=g*c-A,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,g=a*c,A=o*l,S=o*c;t[0]=l*u,t[4]=S-h*d,t[8]=A*d+g,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=g*d+A,t[10]=h-S*d}else if(e.order==="XZY"){let h=a*l,g=a*c,A=o*l,S=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+S,t[5]=a*u,t[9]=g*d-A,t[2]=A*d-g,t[6]=o*u,t[10]=S*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Id,e,Dd)}lookAt(e,t,n){let s=this.elements;return $t.subVectors(e,t),$t.lengthSq()===0&&($t.z=1),$t.normalize(),ri.crossVectors(n,$t),ri.lengthSq()===0&&(Math.abs(n.z)===1?$t.x+=1e-4:$t.z+=1e-4,$t.normalize(),ri.crossVectors(n,$t)),ri.normalize(),Lr.crossVectors($t,ri),s[0]=ri.x,s[4]=Lr.x,s[8]=$t.x,s[1]=ri.y,s[5]=Lr.y,s[9]=$t.y,s[2]=ri.z,s[6]=Lr.z,s[10]=$t.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],g=n[13],A=n[2],S=n[6],m=n[10],p=n[14],E=n[3],B=n[7],w=n[11],b=n[15],v=s[0],f=s[4],y=s[8],R=s[12],T=s[1],N=s[5],z=s[9],L=s[13],W=s[2],V=s[6],U=s[10],F=s[14],q=s[3],Q=s[7],Y=s[11],he=s[15];return r[0]=a*v+o*T+l*W+c*q,r[4]=a*f+o*N+l*V+c*Q,r[8]=a*y+o*z+l*U+c*Y,r[12]=a*R+o*L+l*F+c*he,r[1]=u*v+d*T+h*W+g*q,r[5]=u*f+d*N+h*V+g*Q,r[9]=u*y+d*z+h*U+g*Y,r[13]=u*R+d*L+h*F+g*he,r[2]=A*v+S*T+m*W+p*q,r[6]=A*f+S*N+m*V+p*Q,r[10]=A*y+S*z+m*U+p*Y,r[14]=A*R+S*L+m*F+p*he,r[3]=E*v+B*T+w*W+b*q,r[7]=E*f+B*N+w*V+b*Q,r[11]=E*y+B*z+w*U+b*Y,r[15]=E*R+B*L+w*F+b*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],g=e[14],A=e[3],S=e[7],m=e[11],p=e[15],E=l*g-c*h,B=o*g-c*d,w=o*h-l*d,b=a*g-c*u,v=a*h-l*u,f=a*d-o*u;return t*(S*E-m*B+p*w)-n*(A*E-m*b+p*v)+s*(A*B-S*b+p*f)-r*(A*w-S*v+m*f)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],g=e[11],A=e[12],S=e[13],m=e[14],p=e[15],E=t*o-n*a,B=t*l-s*a,w=t*c-r*a,b=n*l-s*o,v=n*c-r*o,f=s*c-r*l,y=u*S-d*A,R=u*m-h*A,T=u*p-g*A,N=d*m-h*S,z=d*p-g*S,L=h*p-g*m,W=E*L-B*z+w*N+b*T-v*R+f*y;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/W;return e[0]=(o*L-l*z+c*N)*V,e[1]=(s*z-n*L-r*N)*V,e[2]=(S*f-m*v+p*b)*V,e[3]=(h*v-d*f-g*b)*V,e[4]=(l*T-a*L-c*R)*V,e[5]=(t*L-s*T+r*R)*V,e[6]=(m*w-A*f-p*B)*V,e[7]=(u*f-h*w+g*B)*V,e[8]=(a*z-o*T+c*y)*V,e[9]=(n*T-t*z-r*y)*V,e[10]=(A*v-S*w+p*E)*V,e[11]=(d*w-u*v-g*E)*V,e[12]=(o*R-a*N-l*y)*V,e[13]=(t*N-n*R+s*y)*V,e[14]=(S*B-A*b-m*E)*V,e[15]=(u*b-d*B+h*E)*V,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,h=r*c,g=r*u,A=r*d,S=a*u,m=a*d,p=o*d,E=l*c,B=l*u,w=l*d,b=n.x,v=n.y,f=n.z;return s[0]=(1-(S+p))*b,s[1]=(g+w)*b,s[2]=(A-B)*b,s[3]=0,s[4]=(g-w)*v,s[5]=(1-(h+p))*v,s[6]=(m+E)*v,s[7]=0,s[8]=(A+B)*f,s[9]=(m-E)*f,s[10]=(1-(h+S))*f,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=$i.set(s[0],s[1],s[2]).length(),o=$i.set(s[4],s[5],s[6]).length(),l=$i.set(s[8],s[9],s[10]).length();r<0&&(a=-a),pn.copy(this);let c=1/a,u=1/o,d=1/l;return pn.elements[0]*=c,pn.elements[1]*=c,pn.elements[2]*=c,pn.elements[4]*=u,pn.elements[5]*=u,pn.elements[6]*=u,pn.elements[8]*=d,pn.elements[9]*=d,pn.elements[10]*=d,t.setFromRotationMatrix(pn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=on,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),g=(n+s)/(n-s),A,S;if(l)A=r/(a-r),S=a*r/(a-r);else if(o===on)A=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===xs)A=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=A,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=on,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),g=-(n+s)/(n-s),A,S;if(l)A=1/(a-r),S=a/(a-r);else if(o===on)A=-2/(a-r),S=-(a+r)/(a-r);else if(o===xs)A=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=A,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},$i=new G,pn=new at,Id=new G(0,0,0),Dd=new G(1,1,1),ri=new G,Lr=new G,$t=new G,Vc=new at,Yc=new hn,Yn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-et(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,g),this._y=0);break;default:Oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Vc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yc.setFromEuler(this),this.setFromQuaternion(Yc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yn.DEFAULT_ORDER="XYZ";var _s=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Rd=0,Jc=new G,es=new hn,Wn=new at,Fr=new G,Us=new G,Ld=new G,Fd=new hn,Kc=new G(1,0,0),jc=new G(0,1,0),Xc=new G(0,0,1),$c={type:"added"},Nd={type:"removed"},ts={type:"childadded",child:null},tl={type:"childremoved",child:null},nl=!0,il=!0,qt=class i extends Tn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new G,t=new Yn,n=new hn,s=new G(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new at},normalMatrix:{value:new We}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=nl,this.matrixWorldAutoUpdate=il,this.matrixWorldNeedsUpdate=!1,this.layers=new _s,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return es.setFromAxisAngle(e,t),this.quaternion.multiply(es),this}rotateOnWorldAxis(e,t){return es.setFromAxisAngle(e,t),this.quaternion.premultiply(es),this}rotateX(e){return this.rotateOnAxis(Kc,e)}rotateY(e){return this.rotateOnAxis(jc,e)}rotateZ(e){return this.rotateOnAxis(Xc,e)}translateOnAxis(e,t){return Jc.copy(e).applyQuaternion(this.quaternion),this.position.add(Jc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kc,e)}translateY(e){return this.translateOnAxis(jc,e)}translateZ(e){return this.translateOnAxis(Xc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Fr.copy(e):Fr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(Us,Fr,this.up):Wn.lookAt(Fr,Us,this.up),this.quaternion.setFromRotationMatrix(Wn),s&&(Wn.extractRotation(s.matrixWorld),es.setFromRotationMatrix(Wn),this.quaternion.premultiply(es.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ue("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($c),ts.child=e,this.dispatchEvent(ts),ts.child=null):Ue("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Nd),tl.child=e,this.dispatchEvent(tl),tl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($c),ts.child=e,this.dispatchEvent(ts),ts.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,e,Ld),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,Fd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),g=a(e.animations),A=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),g.length>0&&(n.animations=g),A.length>0&&(n.nodes=A)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Cn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Cn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Cn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),il}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Cn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),il=e}};qt.DEFAULT_UP=new G(0,1,0);var Li=class extends qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ud={type:"move"},vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Li,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Li,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Li,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let S of e.hand.values()){let m=t.getJointPose(S,n),p=this._getHandJoint(c,S);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),g=.02,A=.005;c.inputState.pinching&&h>g+A?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=g-A&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ud)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Li;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},au={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mn={h:0,s:0,l:0},Bi={h:0,s:0,l:0};function sl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=$e.workingColorSpace){return this.r=e,this.g=t,this.b=n,$e.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=$e.workingColorSpace){if(e=bd(e,1),t=et(t,0,1),n=et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=sl(a,r,e+1/3),this.g=sl(a,r,e),this.b=sl(a,r,e-1/3)}return $e.colorSpaceToWorking(this,s),this}setStyle(e,t=Dt){function n(r){r!==void 0&&parseFloat(r)<1&&Oe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Oe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dt){let n=au[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vn(e.r),this.g=Vn(e.g),this.b=Vn(e.b),this}copyLinearToSRGB(e){return this.r=gs(e.r),this.g=gs(e.g),this.b=gs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dt){return $e.workingToColorSpace(Ot.copy(this),e),Math.round(et(Ot.r*255,0,255))*65536+Math.round(et(Ot.g*255,0,255))*256+Math.round(et(Ot.b*255,0,255))}getHexString(e=Dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.workingToColorSpace(Ot.copy(this),t);let n=Ot.r,s=Ot.g,r=Ot.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=$e.workingColorSpace){return $e.workingToColorSpace(Ot.copy(this),t),e.r=Ot.r,e.g=Ot.g,e.b=Ot.b,e}getStyle(e=Dt){$e.workingToColorSpace(Ot.copy(this),e);let t=Ot.r,n=Ot.g,s=Ot.b;return e!==Dt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(mn),this.setHSL(mn.h+e,mn.s+t,mn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(mn),e.getHSL(Bi),mn.s===0&&(mn.h=Bi.h),Bi.s===0&&(Bi.h=mn.h);let n=Ko(mn.h,Bi.h,t),s=Ko(mn.s,Bi.s,t),r=Ko(mn.l,Bi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ot=new Qe;Qe.NAMES=au;var Fi=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Qe(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ni=class extends qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},gn=new G,Qn=new G,rl=new G,zn=new G,ns=new G,is=new G,eh=new G,al=new G,ol=new G,ll=new G,cl=new ft,hl=new ft,ul=new ft,Ss=class i{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),gn.subVectors(e,t),s.cross(gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){gn.subVectors(s,t),Qn.subVectors(n,t),rl.subVectors(e,t);let a=gn.dot(gn),o=gn.dot(Qn),l=gn.dot(rl),c=Qn.dot(Qn),u=Qn.dot(rl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,g=(c*l-o*u)*h,A=(a*u-o*l)*h;return r.set(1-g-A,A,g)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,zn)===null?!1:zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,zn.x),l.addScaledVector(a,zn.y),l.addScaledVector(o,zn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return cl.setScalar(0),hl.setScalar(0),ul.setScalar(0),cl.fromBufferAttribute(e,t),hl.fromBufferAttribute(e,n),ul.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(cl,r.x),a.addScaledVector(hl,r.y),a.addScaledVector(ul,r.z),a}static isFrontFacing(e,t,n,s){return gn.subVectors(n,t),Qn.subVectors(e,t),gn.cross(Qn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gn.subVectors(this.c,this.b),Qn.subVectors(this.a,this.b),gn.cross(Qn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ns.subVectors(s,n),is.subVectors(r,n),al.subVectors(e,n);let l=ns.dot(al),c=is.dot(al);if(l<=0&&c<=0)return t.copy(n);ol.subVectors(e,s);let u=ns.dot(ol),d=is.dot(ol);if(u>=0&&d<=u)return t.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(ns,a);ll.subVectors(e,r);let g=ns.dot(ll),A=is.dot(ll);if(A>=0&&g<=A)return t.copy(r);let S=g*c-l*A;if(S<=0&&c>=0&&A<=0)return o=c/(c-A),t.copy(n).addScaledVector(is,o);let m=u*A-g*d;if(m<=0&&d-u>=0&&g-A>=0)return eh.subVectors(r,s),o=(d-u)/(d-u+(g-A)),t.copy(s).addScaledVector(eh,o);let p=1/(m+S+h);return a=S*p,o=h*p,t.copy(n).addScaledVector(ns,a).addScaledVector(is,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},In=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(An.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(An.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=An.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,An):An.fromBufferAttribute(r,a),An.applyMatrix4(e.matrixWorld),this.expandByPoint(An);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Nr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Nr.copy(n.boundingBox)),Nr.applyMatrix4(e.matrixWorld),this.union(Nr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,An),An.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ps),Ur.subVectors(this.max,Ps),ss.subVectors(e.a,Ps),rs.subVectors(e.b,Ps),as.subVectors(e.c,Ps),!dl(Pd,ss,rs,as,Ur)))return!1;ai.subVectors(rs,ss),oi.subVectors(as,rs),Ti.subVectors(ss,as);let t=[0,-ai.z,ai.y,0,-oi.z,oi.y,0,-Ti.z,Ti.y,ai.z,0,-ai.x,oi.z,0,-oi.x,Ti.z,0,-Ti.x,-ai.y,ai.x,0,-oi.y,oi.x,0,-Ti.y,Ti.x,0];return dl(t,ss,rs,as,Ur)?(Pr.crossVectors(ai,oi),t=[Pr.x,Pr.y,Pr.z],dl(t,ss,rs,as,Ur)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,An).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(An).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Hn=[new G,new G,new G,new G,new G,new G,new G,new G],An=new G,Nr=new In,ss=new G,rs=new G,as=new G,ai=new G,oi=new G,Ti=new G,Ps=new G,Ur=new G,Pr=new G,Ii=new G,Pd=[1,0,0,0,1,0,0,0,1];function dl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ii.fromArray(i,r);let o=s.x*Math.abs(Ii.x)+s.y*Math.abs(Ii.y)+s.z*Math.abs(Ii.z),l=e.dot(Ii),c=t.dot(Ii),u=n.dot(Ii);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var wt=new G,Gr=new Ze,Gd=0,ln=class extends Tn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Xl,this.updateRanges=[],this.gpuType=rn,this.version=0,this._normalizationScale=e!==void 0?Bo(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Gr.fromBufferAttribute(this,t),Gr.applyMatrix3(e),this.setXY(t,Gr.x,Gr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix3(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):su(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ru(e,this.array)}};var js=class extends ln{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Xs=class extends ln{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var cn=class extends ln{constructor(e,t,n){super(new Float32Array(e),t,n)}},Od=new In,Gs=new G,fl=new G,ci=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Od.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gs.subVectors(e,this.center);let t=Gs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Gs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gs.copy(e.center).add(fl)),this.expandByPoint(Gs.copy(e.center).sub(fl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},kd=0,an=new at,pl=new qt,os=new G,en=new In,Os=new In,En=new G,Or=new G,kr=new G,Jn=class i extends Tn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Sd(e)?Xs:js)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return an.makeRotationFromQuaternion(e),this.applyMatrix4(an),this}rotateX(e){return an.makeRotationX(e),this.applyMatrix4(an),this}rotateY(e){return an.makeRotationY(e),this.applyMatrix4(an),this}rotateZ(e){return an.makeRotationZ(e),this.applyMatrix4(an),this}translate(e,t,n){return an.makeTranslation(e,t,n),this.applyMatrix4(an),this}scale(e,t,n){return an.makeScale(e,t,n),this.applyMatrix4(an),this}lookAt(e){return pl.lookAt(e),pl.updateMatrix(),this.applyMatrix4(pl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new cn(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(Or.addVectors(this.boundingBox.min,en.min),kr.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Or),this.boundingBox.expandByPoint(kr)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(en.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Os.setFromBufferAttribute(o),this.morphTargetsRelative?(Or.addVectors(en.min,Os.min),kr.addVectors(en.max,Os.max),en.expandByPoint(Or),en.expandByPoint(kr)):(en.expandByPoint(Os.min),en.expandByPoint(Os.max))}en.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)En.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(En));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)En.fromBufferAttribute(o,c),l&&(os.fromBufferAttribute(e,c),En.add(os)),s=Math.max(s,n.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ln(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new G,l[R]=new G;let u=new G,d=new G,h=new G,g=new Ze,A=new Ze,S=new Ze,m=new G,p=new G;function E(R,T,N){c[R]=c[T]=c[N]=1,u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,T),h.fromBufferAttribute(n,N),g.fromBufferAttribute(r,R),A.fromBufferAttribute(r,T),S.fromBufferAttribute(r,N),d.sub(u),h.sub(u),A.sub(g),S.sub(g);let z=1/(A.x*S.y-S.x*A.y);isFinite(z)&&(m.copy(d).multiplyScalar(S.y).addScaledVector(h,-A.y).multiplyScalar(z),p.copy(h).multiplyScalar(A.x).addScaledVector(d,-S.x).multiplyScalar(z),o[R].add(m),o[T].add(m),o[N].add(m),l[R].add(p),l[T].add(p),l[N].add(p))}let B=this.groups;B.length===0&&(B=[{start:0,count:e.count}]);for(let R=0,T=B.length;R<T;++R){let N=B[R],z=N.start,L=N.count;for(let W=z,V=Math.min(e.count,z+L);W<V;W+=3)E(e.getX(W+0),e.getX(W+1),e.getX(W+2))}let w=new G,b=new G,v=new G,f=new G;function y(R){v.fromBufferAttribute(s,R),f.copy(v);let T=o[R];w.copy(T),w.sub(v.multiplyScalar(v.dot(T))).normalize(),w.lengthSq()===0&&(Math.abs(f.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(f,w).normalize()),b.crossVectors(f,T);let z=b.dot(l[R])<0?-1:1;a.setXYZW(R,w.x,w.y,w.z,z)}for(let R=0,T=n.count;R<T;++R)c[R]&&y(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ln(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,g=n.count;h<g;h++)n.setXYZ(h,0,0,0);let s=new G,r=new G,a=new G,o=new G,l=new G,c=new G,u=new G,d=new G;if(e)for(let h=0,g=e.count;h<g;h+=3){let A=e.getX(h+0),S=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,A),r.fromBufferAttribute(t,S),a.fromBufferAttribute(t,m),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,A),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(A,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,g=t.count;h<g;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)En.fromBufferAttribute(e,t),En.normalize(),e.setXYZ(t,En.x,En.y,En.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),g=0,A=0;for(let S=0,m=l.length;S<m;S++){o.isInterleavedBufferAttribute?g=l[S]*o.data.stride+o.offset:g=l[S]*u;for(let p=0;p<u;p++)h[A++]=c[g++]}return new ln(h,u,d)}if(this.index===null)return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],g=e(h,n);l.push(g)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let g=c[d];u.push(g.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,g=d.length;h<g;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ea=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Xl,this.updateRanges=[],this.version=0,this.uuid=zi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=th(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=th(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function th(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=zi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Qt=new G,$s=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Bo(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Js("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ln(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Js("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):su(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ru(e,this.data.array)}},ml=new G,Zd=new G,Wd=new We,tn=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ml.subVectors(n,t).cross(Zd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(ml),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Wd.getNormalMatrix(e),s=this.coplanarPoint(ml).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Qd=0,Kn=class extends Tn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=zi(),this.name="",this.type="Material",this.blending=bs,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dl,this.blendDst=Rl,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=As,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ca,this.stencilZFail=ca,this.stencilZPass=ca,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Oe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Oe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new tn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ze().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ze().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},jn=class extends Kn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ls,ks=new G,cs=new G,hs=new G,us=new Ze,Zs=new Ze,ou=new at,Zr=new G,Ws=new G,Wr=new G,nh=new Ze,gl=new Ze,ih=new Ze,hi=class extends qt{constructor(e=new jn){if(super(),this.isSprite=!0,this.type="Sprite",ls===void 0){ls=new Jn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ea(t,5);ls.setIndex([0,1,2,0,2,3]),ls.setAttribute("position",new $s(n,3,0,!1)),ls.setAttribute("uv",new $s(n,2,3,!1))}this.geometry=ls,this.material=e,this.center=new Ze(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ue('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),cs.setFromMatrixScale(this.matrixWorld),ou.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),hs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&cs.multiplyScalar(-hs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Qr(Zr.set(-.5,-.5,0),hs,a,cs,s,r),Qr(Ws.set(.5,-.5,0),hs,a,cs,s,r),Qr(Wr.set(.5,.5,0),hs,a,cs,s,r),nh.set(0,0),gl.set(1,0),ih.set(1,1);let o=e.ray.intersectTriangle(Zr,Ws,Wr,!1,ks);if(o===null&&(Qr(Ws.set(-.5,.5,0),hs,a,cs,s,r),gl.set(0,1),o=e.ray.intersectTriangle(Zr,Wr,Ws,!1,ks),o===null))return;let l=e.ray.origin.distanceTo(ks);l<e.near||l>e.far||t.push({distance:l,point:ks.clone(),uv:Ss.getInterpolation(ks,Zr,Ws,Wr,nh,gl,ih,new Ze),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Qr(i,e,t,n,s,r){us.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Zs.x=r*us.x-s*us.y,Zs.y=s*us.x+r*us.y):Zs.copy(us),i.copy(e),i.x+=Zs.x,i.y+=Zs.y,i.applyMatrix4(ou)}var qn=new G,Al=new G,zr=new G,Hr=new G,er=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qn.copy(this.origin).addScaledVector(this.direction,t),qn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Al.copy(e).add(t).multiplyScalar(.5),zr.copy(t).sub(e).normalize(),Hr.copy(this.origin).sub(Al);let r=e.distanceTo(t)*.5,a=-this.direction.dot(zr),o=Hr.dot(this.direction),l=-Hr.dot(zr),c=Hr.lengthSq(),u=Math.abs(1-a*a),d,h,g,A;if(u>0)if(d=a*l-o,h=a*o-l,A=r*u,d>=0)if(h>=-A)if(h<=A){let S=1/u;d*=S,h*=S,g=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),g=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),g=-d*d+h*(h+2*l)+c;else h<=-A?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),g=-d*d+h*(h+2*l)+c):h<=A?(d=0,h=Math.min(Math.max(-r,-l),r),g=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),g=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),g=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Al).addScaledVector(zr,h),g}intersectSphere(e,t){if(e.radius<0)return null;qn.subVectors(e.center,this.origin);let n=qn.dot(this.direction),s=qn.dot(qn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,qn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,g=e.z-a.z,A=t.x-a.x,S=t.y-a.y,m=t.z-a.z,p=n.x-a.x,E=n.y-a.y,B=n.z-a.z,w=Math.abs(l),b=Math.abs(c),v=Math.abs(u),f,y,R,T,N,z,L,W,V,U,F,q;if(w>=b&&w>=v?(R=l,z=d,V=A,q=p,l>=0?(f=c,y=u,T=h,N=g,L=S,W=m,U=E,F=B):(f=u,y=c,T=g,N=h,L=m,W=S,U=B,F=E)):b>=v?(R=c,z=h,V=S,q=E,c>=0?(f=u,y=l,T=g,N=d,L=m,W=A,U=B,F=p):(f=l,y=u,T=d,N=g,L=A,W=m,U=p,F=B)):(R=u,z=g,V=m,q=B,u>=0?(f=l,y=c,T=d,N=h,L=A,W=S,U=p,F=E):(f=c,y=l,T=h,N=d,L=S,W=A,U=E,F=p)),R===0)return null;let Q=f/R,Y=y/R,he=1/R,_e=T-Q*z,re=N-Y*z,k=L-Q*V,ae=W-Y*V,oe=U-Q*q,Me=F-Y*q,ne=oe*ae-Me*k,Ee=_e*Me-re*oe,Je=k*re-ae*_e;if(s){if(ne<0||Ee<0||Je<0)return null}else if((ne<0||Ee<0||Je<0)&&(ne>0||Ee>0||Je>0))return null;let Se=ne+Ee+Je;if(Se===0)return null;let ke=he*(ne*z+Ee*V+Je*q);return(Se>0?ke<0:ke>0)?null:this.at(ke/Se,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Dn=class extends Kn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Ll,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},sh=new at,Di=new er,qr=new ci,rh=new G,Vr=new G,Yr=new G,Jr=new G,ah=new G,oh=new G,lh=new G,Kr=new Ze,jr=new Ze,Xr=new Ze,xl=new ft,$r=new ft,ch=new G,ea=new G,Jt=class extends qt{constructor(e=new Jn,t=new Dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){$r.setScalar(0);for(let c=0,u=a.length;c<u;c++){let d=l[c];d!==0&&(xl.fromBufferAttribute(a[c],t),o?$r.addScaledVector(xl,d):$r.addScaledVector(xl.sub(n),d))}n.add($r)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qr.copy(n.boundingSphere),qr.applyMatrix4(r),Di.copy(e.ray).recast(e.near),!(qr.containsPoint(Di.origin)===!1&&(Di.intersectSphere(qr,rh)===null||Di.origin.distanceToSquared(rh)>(e.far-e.near)**2))&&(sh.copy(r).invert(),Di.copy(e.ray).applyMatrix4(sh),!(n.boundingBox!==null&&Di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Di)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let A=0,S=h.length;A<S;A++){let m=h[A],p=a[m.materialIndex],E=Math.max(m.start,g.start),B=Math.min(o.count,Math.min(m.start+m.count,g.start+g.count));for(let w=E,b=B;w<b;w+=3){let v=o.getX(w),f=o.getX(w+1),y=o.getX(w+2);s=ta(this,p,e,n,c,u,d,v,f,y),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let A=Math.max(0,g.start),S=Math.min(o.count,g.start+g.count);for(let m=A,p=S;m<p;m+=3){let E=o.getX(m),B=o.getX(m+1),w=o.getX(m+2);s=ta(this,a,e,n,c,u,d,E,B,w),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let A=0,S=h.length;A<S;A++){let m=h[A],p=a[m.materialIndex],E=Math.max(m.start,g.start),B=Math.min(l.count,Math.min(m.start+m.count,g.start+g.count));for(let w=E,b=B;w<b;w+=3){let v=w,f=w+1,y=w+2;s=ta(this,p,e,n,c,u,d,v,f,y),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let A=Math.max(0,g.start),S=Math.min(l.count,g.start+g.count);for(let m=A,p=S;m<p;m+=3){let E=m,B=m+1,w=m+2;s=ta(this,a,e,n,c,u,d,E,B,w),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function zd(i,e,t,n,s,r,a,o){let l;if(e.side===Vt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===gi,o),l===null)return null;ea.copy(o),ea.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ea);return c<t.near||c>t.far?null:{distance:c,point:ea.clone(),object:i}}function ta(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Vr),i.getVertexAttribute("position",l,Yr),i.getVertexAttribute("position",c,Jr);let u=zd(i,e,t,n,Vr,Yr,Jr,ch);if(u){let d=new G;Ss.getBarycoord(ch,Vr,Yr,Jr,d),s&&(i.getVertexAttribute("uv",o,Kr),i.getVertexAttribute("uv",l,jr),i.getVertexAttribute("uv",c,Xr),u.uv=new Ze().addScaledVector(Kr,d.x).addScaledVector(jr,d.y).addScaledVector(Xr,d.z)),r&&(i.getVertexAttribute("uv1",o,Kr),i.getVertexAttribute("uv1",l,jr),i.getVertexAttribute("uv1",c,Xr),u.uv1=new Ze().addScaledVector(Kr,d.x).addScaledVector(jr,d.y).addScaledVector(Xr,d.z)),a&&(i.getVertexAttribute("normal",o,ah),i.getVertexAttribute("normal",l,oh),i.getVertexAttribute("normal",c,lh),u.normal=new G().addScaledVector(ah,d.x).addScaledVector(oh,d.y).addScaledVector(lh,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new G,materialIndex:0};Ss.getNormal(Vr,Yr,Jr,h.normal),u.face=h,u.barycoord=d}return u}var tr=class extends Ht{constructor(e=null,t=1,n=1,s,r,a,o,l,c=yt,u=yt,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xn=class extends ln{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ds=new at,hh=new at,na=[],uh=new In,Hd=new at,Qs=new Jt,zs=new ci,Ui=class extends Jt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Xn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Hd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new In),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ds),uh.copy(e.boundingBox).applyMatrix4(ds),this.boundingBox.union(uh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ci),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ds),zs.copy(e.boundingSphere).applyMatrix4(ds),this.boundingSphere.union(zs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Qs.geometry=this.geometry,Qs.material=this.material,Qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zs.copy(this.boundingSphere),zs.applyMatrix4(n),e.ray.intersectsSphere(zs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ds),hh.multiplyMatrices(n,ds),Qs.matrixWorld=hh,Qs.raycast(e,na);for(let a=0,o=na.length;a<o;a++){let l=na[a];l.instanceId=r,l.object=this,t.push(l)}na.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Xn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new tr(new Float32Array(s*this.count),s,this.count,Ha,rn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ri=new ci,qd=new Ze(.5,.5),ia=new G,ui=class{constructor(e=new tn,t=new tn,n=new tn,s=new tn,r=new tn,a=new tn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=on,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],g=r[7],A=r[8],S=r[9],m=r[10],p=r[11],E=r[12],B=r[13],w=r[14],b=r[15];if(s[0].setComponents(c-a,g-u,p-A,b-E).normalize(),s[1].setComponents(c+a,g+u,p+A,b+E).normalize(),s[2].setComponents(c+o,g+d,p+S,b+B).normalize(),s[3].setComponents(c-o,g-d,p-S,b-B).normalize(),n)s[4].setComponents(l,h,m,w).normalize(),s[5].setComponents(c-l,g-h,p-m,b-w).normalize();else if(s[4].setComponents(c-l,g-h,p-m,b-w).normalize(),t===on)s[5].setComponents(c+l,g+h,p+m,b+w).normalize();else if(t===xs)s[5].setComponents(l,h,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ri.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ri.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ri)}intersectsSprite(e){Ri.center.set(0,0,0);let t=qd.distanceTo(e.center);return Ri.radius=.7071067811865476+t,Ri.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ri)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ia.x=s.normal.x>0?e.max.x:e.min.x,ia.y=s.normal.y>0?e.max.y:e.min.y,ia.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ia)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},dh=new at,wa=class i{constructor(){this.coordinateSystem=on,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];dh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ui),n[s].setFromProjectionMatrix(dh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ui),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var nr=class extends Ht{constructor(e=[],t=ti,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Pi=class extends Ht{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var $n=class extends Ht{constructor(e,t,n=xn,s,r,a,o=yt,l=yt,c,u=Bn,d=1){if(u!==Bn&&u!==Un)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ys(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ir=class extends $n{constructor(e,t=xn,n=ti,s,r,a=yt,o=yt,l,c=Bn){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},sr=class extends Ht{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Rn=class i extends Jn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,g=0;A("z","y","x",-1,-1,n,t,e,a,r,0),A("z","y","x",1,-1,n,t,-e,a,r,1),A("x","z","y",1,1,e,n,t,s,a,2),A("x","z","y",1,-1,e,n,-t,s,a,3),A("x","y","z",1,-1,e,t,n,s,r,4),A("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new cn(c,3)),this.setAttribute("normal",new cn(u,3)),this.setAttribute("uv",new cn(d,2));function A(S,m,p,E,B,w,b,v,f,y,R){let T=w/f,N=b/y,z=w/2,L=b/2,W=v/2,V=f+1,U=y+1,F=0,q=0,Q=new G;for(let Y=0;Y<U;Y++){let he=Y*N-L;for(let _e=0;_e<V;_e++){let re=_e*T-z;Q[S]=re*E,Q[m]=he*B,Q[p]=W,c.push(Q.x,Q.y,Q.z),Q[S]=0,Q[m]=0,Q[p]=v>0?1:-1,u.push(Q.x,Q.y,Q.z),d.push(_e/f),d.push(1-Y/y),F+=1}}for(let Y=0;Y<y;Y++)for(let he=0;he<f;he++){let _e=h+he+V*Y,re=h+he+V*(Y+1),k=h+(he+1)+V*(Y+1),ae=h+(he+1)+V*Y;l.push(_e,re,ae),l.push(re,k,ae),q+=6}o.addGroup(g,q,R),g+=q,h+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var rr=class i extends Jn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,d=e/o,h=t/l,g=[],A=[],S=[],m=[];for(let p=0;p<u;p++){let E=p*h-a;for(let B=0;B<c;B++){let w=B*d-r;A.push(w,-E,0),S.push(0,0,1),m.push(B/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let E=0;E<o;E++){let B=E+c*p,w=E+c*(p+1),b=E+1+c*(p+1),v=E+1+c*p;g.push(B,w,v),g.push(w,b,v)}this.setIndex(g),this.setAttribute("position",new cn(A,3)),this.setAttribute("normal",new cn(S,3)),this.setAttribute("uv",new cn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function Hi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(fh(s))s.isRenderTargetTexture?(Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(fh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function kt(i){let e={};for(let t=0;t<i.length;t++){let n=Hi(i[t]);for(let s in n)e[s]=n[s]}return e}function fh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Vd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ec(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}var lu={clone:Hi,merge:kt},Yd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ln=class extends Kn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yd,this.fragmentShader=Jd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Hi(e.uniforms),this.uniformsGroups=Vd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Qe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ze().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ft().fromArray(s.value);break;case"m3":this.uniforms[n].value=new We().fromArray(s.value);break;case"m4":this.uniforms[n].value=new at().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ba=class extends Ln{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},di=class extends Kn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bo,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ca=class extends Kn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ba=class extends Kn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function fs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function sa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var fi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ta=class extends fi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_l,endingEnd:_l}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case vl:r=e,o=2*t-n;break;case Sl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case vl:a=e,l=2*n-t;break;case Sl:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,g=this._weightNext,A=(n-t)/(s-t),S=A*A,m=S*A,p=-h*m+2*h*S-h*A,E=(1+h)*m+(-1.5-2*h)*S+(-.5+h)*A+1,B=(-1-g)*m+(1.5+g)*S+.5*A,w=g*m-g*S;for(let b=0;b!==o;++b)r[b]=p*a[u+b]+E*a[c+b]+B*a[l+b]+w*a[d+b];return r}},Ia=class extends fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},Da=class extends fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ra=class extends fi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let A=(n-t)/(s-t),S=1-A;for(let m=0;m!==o;++m)r[m]=a[c+m]*S+a[l+m]*A;return r}let h=o*2,g=e-1;for(let A=0;A!==o;++A){let S=a[c+A],m=a[l+A],p=g*h+A*2,E=d[p],B=d[p+1],w=e*h+A*2,b=u[w],v=u[w+1],f=jd(n,t,E,b,s);r[A]=cu(f,S,B,v,m)}return r}};function cu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Kd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function jd(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=cu(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Kd(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var sn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fs(t,this.TimeBufferType),this.values=fs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:fs(e.times,Array),values:fs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),sa(e.settings)&&(n.settings={inTangents:fs(e.settings.inTangents,Array),outTangents:fs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Da(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ia(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ta(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ra(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Hs:t=this.InterpolantFactoryMethodDiscrete;break;case Ma:t=this.InterpolantFactoryMethodLinear;break;case la:t=this.InterpolantFactoryMethodSmooth;break;case yl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Oe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hs;case this.InterpolantFactoryMethodLinear:return Ma;case this.InterpolantFactoryMethodSmooth:return la;case this.InterpolantFactoryMethodBezier:return yl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;sa(this.settings)&&(ph(this.settings.inTangents,e),ph(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;sa(this.settings)&&(mh(this.settings.inTangents,e),mh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ue("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ue("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ue("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ue("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&wd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ue("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===la,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,h=d-n,g=d+n;for(let A=0;A!==n;++A){let S=t[d+A];if(S!==t[h+A]||S!==t[g+A]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,h=a*n;for(let g=0;g!==n;++g)t[h+g]=t[d+g]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,sa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ph(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function mh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}sn.prototype.ValueTypeName="";sn.prototype.TimeBufferType=Float32Array;sn.prototype.ValueBufferType=Float32Array;sn.prototype.DefaultInterpolation=Ma;var pi=class extends sn{constructor(e,t,n){super(e,t,n)}};pi.prototype.ValueTypeName="bool";pi.prototype.ValueBufferType=Array;pi.prototype.DefaultInterpolation=Hs;pi.prototype.InterpolantFactoryMethodLinear=void 0;pi.prototype.InterpolantFactoryMethodSmooth=void 0;var La=class extends sn{constructor(e,t,n,s){super(e,t,n,s)}};La.prototype.ValueTypeName="color";var Fa=class extends sn{constructor(e,t,n,s){super(e,t,n,s)}};Fa.prototype.ValueTypeName="number";var Na=class extends fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)hn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ar=class extends sn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Na(this.times,this.values,this.getValueSize(),e)}};ar.prototype.ValueTypeName="quaternion";ar.prototype.InterpolantFactoryMethodSmooth=void 0;var mi=class extends sn{constructor(e,t,n){super(e,t,n)}};mi.prototype.ValueTypeName="string";mi.prototype.ValueBufferType=Array;mi.prototype.DefaultInterpolation=Hs;mi.prototype.InterpolantFactoryMethodLinear=void 0;mi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends sn{constructor(e,t,n,s){super(e,t,n,s)}};Ua.prototype.ValueTypeName="vector";var Pa=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let g=c[d],A=c[d+1];if(g.global&&(g.lastIndex=0),g.test(u))return A}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},hu=new Pa,Ga=class{constructor(e){this.manager=e!==void 0?e:hu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ga.DEFAULT_MATERIAL_NAME="__DEFAULT";var or=class extends qt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Gi=class extends or{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ml=new at,gh=new G,Ah=new G,Oa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ze(512,512),this.mapType=Kt,this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ui,this._frameExtents=new Ze(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;gh.setFromMatrixPosition(e.matrixWorld),t.position.copy(gh),Ah.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ah),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Ml.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ml,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===xs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ml)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ra=new G,aa=new hn,wn=new G,lr=class extends qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=on,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ra,aa,wn),wn.x===1&&wn.y===1&&wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ra,aa,wn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ra,aa,wn),wn.x===1&&wn.y===1&&wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ra,aa,wn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},li=new G,xh=new Ze,Mh=new Ze,Rt=class extends lr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ya*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Jo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ya*2*Math.atan(Math.tan(Jo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(li.x,li.y).multiplyScalar(-e/li.z),li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(li.x,li.y).multiplyScalar(-e/li.z)}getViewSize(e,t){return this.getViewBounds(e,xh,Mh),t.subVectors(Mh,xh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Jo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var cr=class extends lr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},El=class extends Oa{constructor(){super(new cr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ei=class extends or{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.shadow=new El}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ps=-90,ms=1,Es=class extends qt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rt(ps,ms,e,t);s.layers=this.layers,this.add(s);let r=new Rt(ps,ms,e,t);r.layers=this.layers,this.add(r);let a=new Rt(ps,ms,e,t);a.layers=this.layers,this.add(a);let o=new Rt(ps,ms,e,t);o.layers=this.layers,this.add(o);let l=new Rt(ps,ms,e,t);l.layers=this.layers,this.add(l);let c=new Rt(ps,ms,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===on)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===xs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),A=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=S,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,g),e.xr.enabled=A,n.texture.needsPMREMUpdate=!0}},ka=class extends Rt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var tc="\\[\\]\\.:\\/",Xd=new RegExp("["+tc+"]","g"),nc="[^"+tc+"]",$d="[^"+tc.replace("\\.","")+"]",ef=/((?:WC+[\/:])*)/.source.replace("WC",nc),tf=/(WCOD+)?/.source.replace("WCOD",$d),nf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nc),sf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nc),rf=new RegExp("^"+ef+tf+nf+sf+"$"),af=["material","materials","bones","map"],oa=["__proto__","constructor","prototype"],wl=class{constructor(e,t,n){let s=n||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},mt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Xd,"")}static parseTrackName(e){let t=rf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);af.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(oa.includes(n)||oa.includes(t.objectIndex)||oa.includes(s)||oa.includes(r)){Ue("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ue("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ue("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mt.Composite=wl;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var E0=new Float32Array(1);var yh=new at,hr=class{constructor(e,t,n=0,s=1/0){this.ray=new er(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new _s,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ue("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return yh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(yh),this}intersectObject(e,t=!0,n=[]){return bl(e,this,n,t),n.sort(_h),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)bl(e[s],this,n,t);return n.sort(_h),n}};function _h(i,e){return i.distance-e.distance}function bl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)bl(r[a],e,t,!0)}}var Cl=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function ic(i,e,t,n){let s=of(n);switch(t){case Vl:return i*e;case Ha:return i*e/s.components*s.byteLength;case qa:return i*e/s.components*s.byteLength;case xi:return i*e*2/s.components*s.byteLength;case Va:return i*e*2/s.components*s.byteLength;case Yl:return i*e*3/s.components*s.byteLength;case yn:return i*e*4/s.components*s.byteLength;case Ya:return i*e*4/s.components*s.byteLength;case pr:case mr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case gr:case Ar:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ka:case Xa:return Math.max(i,16)*Math.max(e,8)/4;case Ja:case ja:return Math.max(i,8)*Math.max(e,8)/2;case $a:case eo:case no:case io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case to:case xr:case so:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ao:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case oo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case lo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case co:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ho:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case uo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case fo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case po:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case mo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case go:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ao:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case xo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Mo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case yo:case _o:case vo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case So:case Eo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Mr:case wo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function of(i){switch(i){case Kt:case Ql:return{byteLength:1,components:1};case Cs:case zl:case Mn:return{byteLength:2,components:1};case Qa:case za:return{byteLength:2,components:4};case xn:case Wa:case rn:return{byteLength:4,components:1};case Hl:case ql:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ru(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function cf(i){let e=new WeakMap;function t(l,c){let u=l.array,d=l.usage,h=u.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,u,d),l.onUploadCallback();let A;if(u instanceof Float32Array)A=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)A=i.HALF_FLOAT;else if(u instanceof Uint16Array)A=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)A=i.SHORT;else if(u instanceof Uint32Array)A=i.UNSIGNED_INT;else if(u instanceof Int32Array)A=i.INT;else if(u instanceof Int8Array)A=i.BYTE;else if(u instanceof Uint8Array)A=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)A=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:A,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let d=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,d);else{h.sort(s);let g=0;for(let A=1;A<h.length;A++){let S=h[g],m=h[A];m.start<=S.start+S.count+1?S.count=Math.max(S.count,m.start+m.count-S.start):(++g,h[g]=m)}h.length=g+1;for(let A=0,S=h.length;A<S;A++){let m=h[A];i.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var hf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,uf=`#ifdef USE_ALPHAHASH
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
#endif`,df=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ff=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gf=`#ifdef USE_AOMAP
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
#endif`,Af=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xf=`#ifdef USE_BATCHING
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
#endif`,Mf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_f=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sf=`#ifdef USE_IRIDESCENCE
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
#endif`,Ef=`#ifdef USE_BUMPMAP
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
#endif`,wf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,If=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Df=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Rf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Lf=`#define PI 3.141592653589793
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
} // validated`,Ff=`vec3 transformedNormal = objectNormal;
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
#endif`,Nf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Uf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Of="gl_FragColor = linearToOutputTexel( gl_FragColor );",kf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zf=`#ifdef USE_ENVMAP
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
#endif`,Wf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Qf=`#ifdef USE_ENVMAP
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
#endif`,zf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hf=`#ifdef USE_ENVMAP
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
#endif`,qf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kf=`#ifdef USE_GRADIENTMAP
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
}`,jf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$f=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ep=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,tp=`#ifdef USE_ANISOTROPY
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
#endif`,np=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ap=`PhysicalMaterial material;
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
#endif`,op=`uniform sampler2D dfgLUT;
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
}`,lp=`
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
#endif`,cp=`#if defined( RE_IndirectDiffuse )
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
#endif`,hp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,up=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,dp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ap=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mp=`#if defined( USE_POINTS_UV )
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
#endif`,yp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_p=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ep=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wp=`#ifdef USE_MORPHTARGETS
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
#endif`,bp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Rp=`#ifdef USE_NORMALMAP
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
#endif`,Lp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Np=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Up=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Op=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yp=`float getShadowMask() {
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
}`,Jp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kp=`#ifdef USE_SKINNING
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
#endif`,jp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xp=`#ifdef USE_SKINNING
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
#endif`,$p=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,em=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,im=`#ifdef USE_TRANSMISSION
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
#endif`,sm=`#ifdef USE_TRANSMISSION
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
#endif`,rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hm=`uniform sampler2D t2D;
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
}`,um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dm=`uniform float backgroundBlurriness;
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
}`,fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mm=`#include <common>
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
}`,gm=`#if DEPTH_PACKING == 3200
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
}`,Am=`#define DISTANCE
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
}`,xm=`#define DISTANCE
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
}`,Mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ym=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_m=`uniform float scale;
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
}`,vm=`uniform vec3 diffuse;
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
}`,Sm=`#include <common>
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
}`,Em=`uniform vec3 diffuse;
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
}`,wm=`#define LAMBERT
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
}`,bm=`#define LAMBERT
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
}`,Cm=`#define MATCAP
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
}`,Bm=`#define MATCAP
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
}`,Tm=`#define NORMAL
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
}`,Im=`#define NORMAL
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
}`,Dm=`#define PHONG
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
}`,Rm=`#define PHONG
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
}`,Lm=`#define STANDARD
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
}`,Fm=`#define STANDARD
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
}`,Nm=`#define TOON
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
}`,Um=`#define TOON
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
}`,Pm=`uniform float size;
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
}`,Gm=`uniform vec3 diffuse;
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
}`,Om=`#include <common>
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
}`,km=`uniform vec3 color;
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
}`,Zm=`uniform float rotation;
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
}`,Wm=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:hf,alphahash_pars_fragment:uf,alphamap_fragment:df,alphamap_pars_fragment:ff,alphatest_fragment:pf,alphatest_pars_fragment:mf,aomap_fragment:gf,aomap_pars_fragment:Af,batching_pars_vertex:xf,batching_vertex:Mf,begin_vertex:yf,beginnormal_vertex:_f,bsdfs:vf,iridescence_fragment:Sf,bumpmap_pars_fragment:Ef,clipping_planes_fragment:wf,clipping_planes_pars_fragment:bf,clipping_planes_pars_vertex:Cf,clipping_planes_vertex:Bf,color_fragment:Tf,color_pars_fragment:If,color_pars_vertex:Df,color_vertex:Rf,common:Lf,defaultnormal_vertex:Ff,displacementmap_pars_vertex:Nf,displacementmap_vertex:Uf,emissivemap_fragment:Pf,emissivemap_pars_fragment:Gf,colorspace_fragment:Of,colorspace_pars_fragment:kf,envmap_fragment:Zf,envmap_common_pars_fragment:Wf,envmap_pars_fragment:Qf,envmap_pars_vertex:zf,envmap_physical_pars_fragment:tp,envmap_vertex:Hf,fog_vertex:qf,fog_pars_vertex:Vf,fog_fragment:Yf,fog_pars_fragment:Jf,gradientmap_pars_fragment:Kf,lightmap_pars_fragment:jf,lights_lambert_fragment:Xf,lights_lambert_pars_fragment:$f,lights_pars_begin:ep,lights_toon_fragment:np,lights_toon_pars_fragment:ip,lights_phong_fragment:sp,lights_phong_pars_fragment:rp,lights_physical_fragment:ap,lights_physical_pars_fragment:op,lights_fragment_begin:lp,lights_fragment_maps:cp,lights_fragment_end:hp,lightprobes_pars_fragment:up,logdepthbuf_fragment:dp,logdepthbuf_pars_fragment:fp,logdepthbuf_pars_vertex:pp,logdepthbuf_vertex:mp,map_fragment:gp,map_pars_fragment:Ap,map_particle_fragment:xp,map_particle_pars_fragment:Mp,metalnessmap_fragment:yp,metalnessmap_pars_fragment:_p,morphinstance_vertex:vp,morphcolor_vertex:Sp,morphnormal_vertex:Ep,morphtarget_pars_vertex:wp,morphtarget_vertex:bp,normal_fragment_begin:Cp,normal_fragment_maps:Bp,normal_pars_fragment:Tp,normal_pars_vertex:Ip,normal_vertex:Dp,normalmap_pars_fragment:Rp,clearcoat_normal_fragment_begin:Lp,clearcoat_normal_fragment_maps:Fp,clearcoat_pars_fragment:Np,iridescence_pars_fragment:Up,opaque_fragment:Pp,packing:Gp,premultiplied_alpha_fragment:Op,project_vertex:kp,dithering_fragment:Zp,dithering_pars_fragment:Wp,roughnessmap_fragment:Qp,roughnessmap_pars_fragment:zp,shadowmap_pars_fragment:Hp,shadowmap_pars_vertex:qp,shadowmap_vertex:Vp,shadowmask_pars_fragment:Yp,skinbase_vertex:Jp,skinning_pars_vertex:Kp,skinning_vertex:jp,skinnormal_vertex:Xp,specularmap_fragment:$p,specularmap_pars_fragment:em,tonemapping_fragment:tm,tonemapping_pars_fragment:nm,transmission_fragment:im,transmission_pars_fragment:sm,uv_pars_fragment:rm,uv_pars_vertex:am,uv_vertex:om,worldpos_vertex:lm,background_vert:cm,background_frag:hm,backgroundCube_vert:um,backgroundCube_frag:dm,cube_vert:fm,cube_frag:pm,depth_vert:mm,depth_frag:gm,distance_vert:Am,distance_frag:xm,equirect_vert:Mm,equirect_frag:ym,linedashed_vert:_m,linedashed_frag:vm,meshbasic_vert:Sm,meshbasic_frag:Em,meshlambert_vert:wm,meshlambert_frag:bm,meshmatcap_vert:Cm,meshmatcap_frag:Bm,meshnormal_vert:Tm,meshnormal_frag:Im,meshphong_vert:Dm,meshphong_frag:Rm,meshphysical_vert:Lm,meshphysical_frag:Fm,meshtoon_vert:Nm,meshtoon_frag:Um,points_vert:Pm,points_frag:Gm,shadow_vert:Om,shadow_frag:km,sprite_vert:Zm,sprite_frag:Wm},vr=class extends nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new nr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Rn(5,5,5),r=new Ln({name:"CubemapFromEquirect",uniforms:Hi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Vt,blending:Oi});r.uniforms.tEquirect.value=t;let a=new Jt(s,r),o=t.minFilter;return t.minFilter===Wi&&(t.minFilter=zt),new Es(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Do=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Es(1,10,null),this._boxMesh=new Jt(new Rn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ti||e.mapping===Ai?(this._cubemapMaterial===null&&(this._cubemapMaterial=du(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=uu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=du(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ro(i,e,t){return new vr(i,{minFilter:Wi,generateMipmaps:e,type:Mn,colorSpace:qs,depthBuffer:t})}function Is(i,e,t){return new Ln({name:i,uniforms:e,vertexShader:Ye.cube_vert,fragmentShader:t,side:Vt,blending:Oi,depthTest:!1,depthWrite:!1})}function uu(i){return Is(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function du(i){return Is(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Qm=256,fu=256,zm=512,ac=class{constructor(e){this._cubeMapGenerator=new Do(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Co(6/r),16),Qm),o=Math.min(2*a,fu),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ro(a,!1,!1),n.texture.minFilter=zt);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Hm());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ti||e.mapping===Ai?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Co(s),fu),zm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ro(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Hm(){return Is("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ye={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Gn={basic:{uniforms:kt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:kt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Qe(0)},envMapIntensity:{value:1}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:kt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:kt([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:kt([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new Qe(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:kt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:kt([ye.points,ye.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:kt([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:kt([ye.common,ye.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:kt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:kt([ye.sprite,ye.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distance:{uniforms:kt([ye.common,ye.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distance_vert,fragmentShader:Ye.distance_frag},shadow:{uniforms:kt([ye.lights,ye.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};Gn.physical={uniforms:kt([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var To={r:0,b:0,g:0},qm=new at,Lu=new We;Lu.set(-1,0,0,0,1,0,0,0,1);function Vm(i,e,t,n,s,r){let a=new Qe(0),o=s===!0?0:1,l,c,u=null,d=0,h=null,g=new WeakMap,A=null;function S(b){let v=b.isScene===!0?b.background:null;if(v&&v.isTexture){let f=v.mapping;(f===ti||f===Ai||f===dr||f===fr)&&b.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=m(b):v=e.get(v)}return v}function m(b){let v=b.background,f=g.get(b);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},g.set(b,f));let y=b.backgroundBlurriness;if(f.texture!==v||f.version!==v.pmremVersion||f.blurriness!==y){let R=v.image;if(!(R&&(v.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;A===null&&(A=new ac(i)),f.renderTarget=A.fromTexture(v,y,f.renderTarget),f.texture!==v&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),v.addEventListener("dispose",f.onTextureDispose),f.texture=v),f.version=v.pmremVersion,f.blurriness=y}return f.renderTarget.texture}function p(b){let v=!1,f=S(b);f===null?B(a,o):f&&f.isColor&&(B(f,1),v=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function E(b,v){let f=S(v);f&&f.isCubeTexture?(c===void 0&&(c=new Jt(new Rn(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:Hi(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:Vt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,R,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(qm.makeRotationFromEuler(v.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Lu),c.material.toneMapped=$e.getTransfer(f.colorSpace)!==lt,(u!==f||d!==f.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=f,d=f.version,h=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):f&&f.isTexture&&(l===void 0&&(l=new Jt(new rr(2,2),new Ln({name:"BackgroundMaterial",uniforms:Hi(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=$e.getTransfer(f.colorSpace)!==lt,f.matrixAutoUpdate===!0&&f.updateMatrix(),l.material.uniforms.uvTransform.value.copy(f.matrix),(u!==f||d!==f.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=f,d=f.version,h=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function B(b,v){b.getRGB(To,ec(i)),t.buffers.color.setClear(To.r,To.g,To.b,v,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,A!==null&&(A.dispose(),A=null)}return{getClearColor:function(){return a},setClearColor:function(b,v=1){a.set(b),o=v,B(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,B(a,o)},render:p,addToRenderList:E,dispose:w}}function Ym(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(N,z,L,W,V){let U=!1,F=d(N,W,L,z);r!==F&&(r=F,c(r.object)),U=g(N,W,L,V),U&&A(N,W,L,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,w(N,z,L,W),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function u(N){return i.deleteVertexArray(N)}function d(N,z,L,W){let V=W.wireframe===!0,U=n[z.id];U===void 0&&(U={},n[z.id]=U);let F=N.isInstancedMesh===!0?N.id:0,q=U[F];q===void 0&&(q={},U[F]=q);let Q=q[L.id];Q===void 0&&(Q={},q[L.id]=Q);let Y=Q[V];return Y===void 0&&(Y=h(l()),Q[V]=Y),Y}function h(N){let z=[],L=[],W=[];for(let V=0;V<t;V++)z[V]=0,L[V]=0,W[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:L,attributeDivisors:W,object:N,attributes:{},index:null}}function g(N,z,L,W){let V=r.attributes,U=z.attributes,F=0,q=L.getAttributes();for(let Q in q)if(q[Q].location>=0){let he=V[Q],_e=U[Q];if(_e===void 0&&(Q==="instanceMatrix"&&N.instanceMatrix&&(_e=N.instanceMatrix),Q==="instanceColor"&&N.instanceColor&&(_e=N.instanceColor)),he===void 0||he.attribute!==_e||_e&&he.data!==_e.data)return!0;F++}return r.attributesNum!==F||r.index!==W}function A(N,z,L,W){let V={},U=z.attributes,F=0,q=L.getAttributes();for(let Q in q)if(q[Q].location>=0){let he=U[Q];he===void 0&&(Q==="instanceMatrix"&&N.instanceMatrix&&(he=N.instanceMatrix),Q==="instanceColor"&&N.instanceColor&&(he=N.instanceColor));let _e={};_e.attribute=he,he&&he.data&&(_e.data=he.data),V[Q]=_e,F++}r.attributes=V,r.attributesNum=F,r.index=W}function S(){let N=r.newAttributes;for(let z=0,L=N.length;z<L;z++)N[z]=0}function m(N){p(N,0)}function p(N,z){let L=r.newAttributes,W=r.enabledAttributes,V=r.attributeDivisors;L[N]=1,W[N]===0&&(i.enableVertexAttribArray(N),W[N]=1),V[N]!==z&&(i.vertexAttribDivisor(N,z),V[N]=z)}function E(){let N=r.newAttributes,z=r.enabledAttributes;for(let L=0,W=z.length;L<W;L++)z[L]!==N[L]&&(i.disableVertexAttribArray(L),z[L]=0)}function B(N,z,L,W,V,U,F){F===!0?i.vertexAttribIPointer(N,z,L,V,U):i.vertexAttribPointer(N,z,L,W,V,U)}function w(N,z,L,W){S();let V=W.attributes,U=L.getAttributes(),F=z.defaultAttributeValues;for(let q in U){let Q=U[q];if(Q.location>=0){let Y=V[q];if(Y===void 0&&(q==="instanceMatrix"&&N.instanceMatrix&&(Y=N.instanceMatrix),q==="instanceColor"&&N.instanceColor&&(Y=N.instanceColor)),Y!==void 0){let he=Y.normalized,_e=Y.itemSize,re=e.get(Y);if(re===void 0)continue;let k=re.buffer,ae=re.type,oe=re.bytesPerElement,Me=ae===i.INT||ae===i.UNSIGNED_INT||Y.gpuType===Wa;if(Y.isInterleavedBufferAttribute){let ne=Y.data,Ee=ne.isInterleavedBuffer===!0?ne.stride:ne.itemSize,Je=Y.offset;if(ne.isInstancedInterleavedBuffer||ne.isInstancedBufferAttribute){for(let Se=0;Se<Q.locationSize;Se++)p(Q.location+Se,ne.meshPerAttribute);N.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Se=0;Se<Q.locationSize;Se++)m(Q.location+Se);i.bindBuffer(i.ARRAY_BUFFER,k);for(let Se=0;Se<Q.locationSize;Se++)B(Q.location+Se,_e/Q.locationSize,ae,he,Ee*oe,(Je+_e/Q.locationSize*Se)*oe,Me)}else{if(Y.isInstancedBufferAttribute){for(let ne=0;ne<Q.locationSize;ne++)p(Q.location+ne,Y.meshPerAttribute);N.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ne=0;ne<Q.locationSize;ne++)m(Q.location+ne);i.bindBuffer(i.ARRAY_BUFFER,k);for(let ne=0;ne<Q.locationSize;ne++)B(Q.location+ne,_e/Q.locationSize,ae,he,_e*oe,_e/Q.locationSize*ne*oe,Me)}}else if(F!==void 0){let he=F[q];if(he!==void 0)switch(he.length){case 2:i.vertexAttrib2fv(Q.location,he);break;case 3:i.vertexAttrib3fv(Q.location,he);break;case 4:i.vertexAttrib4fv(Q.location,he);break;default:i.vertexAttrib1fv(Q.location,he)}}}}E()}function b(){R();for(let N in n){let z=n[N];for(let L in z){let W=z[L];for(let V in W){let U=W[V];for(let F in U)u(U[F].object),delete U[F];delete W[V]}}delete n[N]}}function v(N){if(n[N.id]===void 0)return;let z=n[N.id];for(let L in z){let W=z[L];for(let V in W){let U=W[V];for(let F in U)u(U[F].object),delete U[F];delete W[V]}}delete n[N.id]}function f(N){for(let z in n){let L=n[z];for(let W in L){let V=L[W];if(V[N.id]===void 0)continue;let U=V[N.id];for(let F in U)u(U[F].object),delete U[F];delete V[N.id]}}}function y(N){for(let z in n){let L=n[z],W=N.isInstancedMesh===!0?N.id:0,V=L[W];if(V!==void 0){for(let U in V){let F=V[U];for(let q in F)u(F[q].object),delete F[q];delete V[U]}delete L[W],Object.keys(L).length===0&&delete n[z]}}}function R(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:T,dispose:b,releaseStatesOfGeometry:v,releaseStatesOfObject:y,releaseStatesOfProgram:f,initAttributes:S,enableAttribute:m,disableUnusedAttributes:E}}function Jm(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let g=0;g<u;g++)h+=c[g];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Km(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let f=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){return!(f!==yn&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(f){let y=f===Mn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(f!==Kt&&f!==rn&&!y&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Oe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),B=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),v=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:g,maxVertexTextures:A,maxTextureSize:S,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:E,maxVaryings:B,maxFragmentUniforms:w,maxSamples:b,samples:v}}function jm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new tn,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let g=d.length!==0||h||n!==0||s;return s=h,n=d.length,g},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,g){let A=d.clippingPlanes,S=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||A===null||A.length===0||r&&!m)r?u(null):c();else{let E=r?0:n,B=E*4,w=p.clippingState||null;l.value=w,w=u(A,h,B,g);for(let b=0;b!==B;++b)w[b]=t[b];p.clippingState=w,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,g,A){let S=d!==null?d.length:0,m=null;if(S!==0){if(m=l.value,A!==!0||m===null){let p=g+S*4,E=h.matrixWorldInverse;o.getNormalMatrix(E),(m===null||m.length<p)&&(m=new Float32Array(p));for(let B=0,w=g;B!==S;++B,w+=4)a.copy(d[B]).applyMatrix4(E,o),a.normal.toArray(m,w),m[w+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,m}}var pu=256,Xm=3,$m=20,Fu=256,Nu=16,eg=3,tg=new G,ng=new Qe,Lo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Do(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=tg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,g=l.autoClearDepth,A=l.autoClearStencil,S=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(e.background=l.getClearColor(ng));let m=new Es(n,s,u);return m.position.copy(o),m.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=g,l.autoClearStencil=A,e.background=S,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(pu,Co(e))}_fromTexture(e,t){e.mapping===ti||e.mapping===Ai?this._setSize(e.image.length===0?pu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ro(e,!1,!1),n=Math.log2(e)-Xm;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ro(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ig(),this._integrationMaterial=sg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Nu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-eg)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Fu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=rg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function ig(){return Is("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Fu}u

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
	`)}function sg(){return Is("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Nu}},`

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
	`)}function rg(){return Is("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$m}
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
	`)}function ag(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,g=!1){return h==null?null:g?a(h):r(h)}function r(h){if(h&&h.isTexture){let g=h.mapping;if(g===dr||g===fr)if(e.has(h)){let A=e.get(h).texture;return o(A,h.mapping)}else{let A=h.image;if(A&&A.height>0){let S=new vr(A.height);return S.fromEquirectangularTexture(i,h),e.set(h,S),h.addEventListener("dispose",c),o(S.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let g=h.mapping,A=g===dr||g===fr,S=g===ti||g===Ai;if(A||S){let m=t.get(h),p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return n===null&&(n=new Lo(i)),m=A?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let E=h.image;return A&&E&&E.height>0||S&&E&&l(E)?(n===null&&(n=new Lo(i)),m=A?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,g){return g===dr?h.mapping=ti:g===fr&&(h.mapping=Ai),h}function l(h){let g=0,A=6;for(let S=0;S<A;S++)h[S]!==void 0&&g++;return g===A}function c(h){let g=h.target;g.removeEventListener("dispose",c);let A=e.get(g);A!==void 0&&(e.delete(g),A.dispose())}function u(h){let g=h.target;g.removeEventListener("dispose",u);let A=t.get(g);A!==void 0&&(t.delete(g),A.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function og(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Cn("WebGLRenderer: "+n+" extension not supported."),s}}}function lg(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(A=>delete s[A]);function o(A){l(A.target)}function l(A){A.index!==null&&e.remove(A.index);for(let m in A.attributes)e.remove(A.attributes[m]);A.removeEventListener("dispose",o),delete s[A.id],a.unregister(A);let S=r.get(A);S&&(e.remove(S),r.delete(A)),n.releaseStatesOfGeometry(A),A.isInstancedBufferGeometry===!0&&delete A._maxInstanceCount,t.memory.geometries--}function c(A,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),t.memory.geometries++),S}function u(A){let S=A.attributes;for(let m in S)e.update(S[m],i.ARRAY_BUFFER)}function d(A){let S=A.index,m=A.attributes.position,p=0;if(m===void 0)return;let E=S!==null?S.count:m.count-1,B=m.count>=65535?Xs:js,w=new B(Math.ceil(E/3)*6,1),b=w.array;if(S!==null){let f=S.array;p=S.version;for(let y=0,R=0;y<E;y+=3){let T=f[y+0],N=f[y+1],z=f[y+2];b[R++]=T,b[R++]=N,b[R++]=N,b[R++]=z,b[R++]=z,b[R++]=T}}else{p=m.version;for(let f=0,y=0;f<E;f+=3){let R=f+0,T=f+1,N=f+2;b[y++]=R,b[y++]=T,b[y++]=T,b[y++]=N,b[y++]=N,b[y++]=R}}w.version=p;let v=r.get(A);v&&e.remove(v),r.set(A,w)}function h(A){let S=r.get(A);if(S){let m=A.index;m!==null&&S.version<m.version&&d(A)}else d(A);return r.get(A)}function g(){for(let A in s){let S=s[A].deref();S!==void 0&&l(S)}}return{get:c,update:u,getWireframeAttribute:h,dispose:g}}function cg(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){i.drawElements(n,h,r,d*a),t.update(h,n,1)}function c(d,h,g){g!==0&&(i.drawElementsInstanced(n,h,r,d*a,g),t.update(h,n,g))}function u(d,h,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,g);let S=0;for(let m=0;m<g;m++)S+=h[m];t.update(S,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function hg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ue("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function ug(i,e,t){let n=new WeakMap,s=new ft;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let R=function(){f.dispose(),n.delete(o),o.removeEventListener("dispose",R)};h!==void 0&&h.texture.dispose();let g=o.morphAttributes.position!==void 0,A=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],B=0;g===!0&&(B=1),A===!0&&(B=2),S===!0&&(B=3);let w=o.attributes.position.count*B,b=1;w>e.maxTextureSize&&(b=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let v=new Float32Array(w*b*4*d),f=new Ks(v,w,b,d);f.type=rn,f.needsUpdate=!0;let y=B*4;for(let T=0;T<d;T++){let N=m[T],z=p[T],L=E[T],W=w*b*4*T;for(let V=0;V<N.count;V++){let U=V*y;g===!0&&(s.fromBufferAttribute(N,V),v[W+U+0]=s.x,v[W+U+1]=s.y,v[W+U+2]=s.z,v[W+U+3]=0),A===!0&&(s.fromBufferAttribute(z,V),v[W+U+4]=s.x,v[W+U+5]=s.y,v[W+U+6]=s.z,v[W+U+7]=0),S===!0&&(s.fromBufferAttribute(L,V),v[W+U+8]=s.x,v[W+U+9]=s.y,v[W+U+10]=s.z,v[W+U+11]=L.itemSize===4?s.w:1)}}h={count:d,texture:f,size:new Ze(w,b)},n.set(o,h),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let S=0;S<c.length;S++)g+=c[S];let A=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",A),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function dg(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==u&&(g.update(),r.set(g,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var fg={[Fl]:"LINEAR_TONE_MAPPING",[Nl]:"REINHARD_TONE_MAPPING",[Ul]:"CINEON_TONE_MAPPING",[Pl]:"ACES_FILMIC_TONE_MAPPING",[Ol]:"AGX_TONE_MAPPING",[kl]:"NEUTRAL_TONE_MAPPING",[Gl]:"CUSTOM_TONE_MAPPING"};function pg(i,e,t,n,s,r){let a=new nn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Jn;u.setAttribute("position",new cn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new cn([0,2,0,0,2,0],2));let d=new ba({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Jt(u,d),g=new cr(-1,1,1,-1,0,1),A=null,S=null,m=!1,p,E=null,B=[],w=!1,b=performance.now();this.setSize=function(v,f){a.setSize(v,f),o!==null&&o.setSize(v,f),l!==null&&l.setSize(v,f);for(let y=0;y<B.length;y++){let R=B[y];R.setSize&&R.setSize(v,f)}},this.setEffects=function(v){B=v,w=B.length>0&&B[0].isRenderPass===!0;let f=a.width,y=a.height;B.length>0&&o===null&&(o=new nn(f,y,{type:Mn,depthBuffer:!1,stencilBuffer:!1}),l=new nn(f,y,{type:Mn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&B.some(T=>T.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new $n(f,y),r===!0&&(c.format=Un,c.type=Qi)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let T=0;T<B.length;T++){let N=B[T];N.setSize&&N.setSize(f,y),R&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(v,f){if(m||v.toneMapping===Nn&&B.length===0)return!1;if(E=f,f!==null){let y=f.width,R=f.height;(a.width!==y||a.height!==R)&&this.setSize(y,R)}return w===!1&&v.setRenderTarget(a),p=v.toneMapping,v.toneMapping=Nn,!0},this.hasRenderPass=function(){return w},this.end=function(v){v.toneMapping=p,m=!0;let f=performance.now(),y=(f-b)/1e3;b=f;let R=a,T=o;for(let N=0;N<B.length;N++){let z=B[N];z.enabled!==!1&&(z.render(v,T,R,y),z.needsSwap!==!1&&(R=T,T=T===o?l:o))}if(A!==v.outputColorSpace||S!==v.toneMapping){A=v.outputColorSpace,S=v.toneMapping,d.defines={},$e.getTransfer(A)===lt&&(d.defines.SRGB_TRANSFER="");let N=fg[S];N&&(d.defines[N]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=R.texture,v.setRenderTarget(E),v.render(h,g),E=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Uu=new Ht,Pu=new $n(1,1),Gu=new ir(1),Ou=new Ks,ku=new Sa,Zu=new nr,mu=[],gu=[],Au=new Float32Array(16),xu=new Float32Array(9),Mu=new Float32Array(4);function Ds(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=mu[s];if(r===void 0&&(r=new Float32Array(s),mu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ct(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Bt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function No(i,e){let t=gu[e];t===void 0&&(t=new Int32Array(e),gu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function mg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2fv(this.addr,e),Bt(t,e)}}function Ag(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ct(t,e))return;i.uniform3fv(this.addr,e),Bt(t,e)}}function xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4fv(this.addr,e),Bt(t,e)}}function Mg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(Ct(t,n))return;Mu.set(n),i.uniformMatrix2fv(this.addr,!1,Mu),Bt(t,n)}}function yg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(Ct(t,n))return;xu.set(n),i.uniformMatrix3fv(this.addr,!1,xu),Bt(t,n)}}function _g(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(Ct(t,n))return;Au.set(n),i.uniformMatrix4fv(this.addr,!1,Au),Bt(t,n)}}function vg(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2iv(this.addr,e),Bt(t,e)}}function Eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;i.uniform3iv(this.addr,e),Bt(t,e)}}function wg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4iv(this.addr,e),Bt(t,e)}}function bg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Cg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2uiv(this.addr,e),Bt(t,e)}}function Bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;i.uniform3uiv(this.addr,e),Bt(t,e)}}function Tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4uiv(this.addr,e),Bt(t,e)}}function Uo(i){return i.version===0&&(i.compareFunction=jl,i.needsUpdate=!0),i}function Ig(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Uo(Pu):r=Uu,t.setTexture2D(e||r,s)}function Dg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ku,s)}function Rg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Uo(Gu):r=Zu,t.setTextureCube(e||r,s)}function Lg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ou,s)}function Fg(i){switch(i){case 5126:return mg;case 35664:return gg;case 35665:return Ag;case 35666:return xg;case 35674:return Mg;case 35675:return yg;case 35676:return _g;case 5124:case 35670:return vg;case 35667:case 35671:return Sg;case 35668:case 35672:return Eg;case 35669:case 35673:return wg;case 5125:return bg;case 36294:return Cg;case 36295:return Bg;case 36296:return Tg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ig;case 35679:case 36299:case 36307:return Dg;case 35680:case 36300:case 36308:case 36293:return Rg;case 36289:case 36303:case 36311:case 36292:return Lg}}function Ng(i,e){i.uniform1fv(this.addr,e)}function Ug(i,e){let t=Ds(e,this.size,2);i.uniform2fv(this.addr,t)}function Pg(i,e){let t=Ds(e,this.size,3);i.uniform3fv(this.addr,t)}function Gg(i,e){let t=Ds(e,this.size,4);i.uniform4fv(this.addr,t)}function Og(i,e){let t=Ds(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function kg(i,e){let t=Ds(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Zg(i,e){let t=Ds(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Wg(i,e){i.uniform1iv(this.addr,e)}function Qg(i,e){i.uniform2iv(this.addr,e)}function zg(i,e){i.uniform3iv(this.addr,e)}function Hg(i,e){i.uniform4iv(this.addr,e)}function qg(i,e){i.uniform1uiv(this.addr,e)}function Vg(i,e){i.uniform2uiv(this.addr,e)}function Yg(i,e){i.uniform3uiv(this.addr,e)}function Jg(i,e){i.uniform4uiv(this.addr,e)}function Kg(i,e,t){let n=this.cache,s=e.length,r=No(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Uo(Pu):a=Uu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function jg(i,e,t){let n=this.cache,s=e.length,r=No(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ku,r[a])}function Xg(i,e,t){let n=this.cache,s=e.length,r=No(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Uo(Gu):a=Zu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function $g(i,e,t){let n=this.cache,s=e.length,r=No(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),Bt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Ou,r[a])}function eA(i){switch(i){case 5126:return Ng;case 35664:return Ug;case 35665:return Pg;case 35666:return Gg;case 35674:return Og;case 35675:return kg;case 35676:return Zg;case 5124:case 35670:return Wg;case 35667:case 35671:return Qg;case 35668:case 35672:return zg;case 35669:case 35673:return Hg;case 5125:return qg;case 36294:return Vg;case 36295:return Yg;case 36296:return Jg;case 35678:case 36198:case 36298:case 36306:case 35682:return Kg;case 35679:case 36299:case 36307:return jg;case 35680:case 36300:case 36308:case 36293:return Xg;case 36289:case 36303:case 36311:case 36292:return $g}}var oc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Fg(t.type)}},lc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=eA(t.type)}},cc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},sc=/(\w+)(\])?(\[|\.)?/g;function yu(i,e){i.seq.push(e),i.map[e.id]=e}function tA(i,e,t){let n=i.name,s=n.length;for(sc.lastIndex=0;;){let r=sc.exec(n),a=sc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){yu(t,c===void 0?new oc(o,i,e):new lc(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new cc(o),yu(t,d)),t=d}}}var Ts=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);tA(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function _u(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var nA=37297,iA=0;function sA(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var vu=new We;function rA(i){$e._getMatrix(vu,$e.workingColorSpace,i);let e=`mat3( ${vu.elements.map(t=>t.toFixed(4))} )`;switch($e.getTransfer(i)){case Vs:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return Oe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Su(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+sA(i.getShaderSource(e),o)}else return r}function aA(i,e){let t=rA(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var oA={[Fl]:"Linear",[Nl]:"Reinhard",[Ul]:"Cineon",[Pl]:"ACESFilmic",[Ol]:"AgX",[kl]:"Neutral",[Gl]:"Custom"};function lA(i,e){let t=oA[e];return t===void 0?(Oe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Io=new G;function cA(){$e.getLuminanceCoefficients(Io);let i=Io.x.toFixed(4),e=Io.y.toFixed(4),t=Io.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hA(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_r).join(`
`)}function uA(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function dA(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function _r(i){return i!==""}function Eu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function wu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var fA=/^[ \t]*#include +<([\w\d./]+)>/gm;function hc(i){return i.replace(fA,pA)}function pA(i,e){let t=Ye[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return hc(t)}var mA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bu(i){return i.replace(mA,gA)}function gA(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var AA={[ur]:"SHADOWMAP_TYPE_PCF",[ws]:"SHADOWMAP_TYPE_VSM"};function xA(i){return AA[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var MA={[Ai]:"ENVMAP_MODE_REFRACTION"};function yA(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":MA[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var _A={[Ll]:"ENVMAP_BLENDING_MULTIPLY",[Qh]:"ENVMAP_BLENDING_MIX",[zh]:"ENVMAP_BLENDING_ADD"};function vA(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":_A[i.combine]||"ENVMAP_BLENDING_NONE"}function SA(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=xA(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=yA(t),d=vA(t),h=hA(t),g=uA(r),A=s.createProgram(),S,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(_r).join(`
`),S.length>0&&(S+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(_r).join(`
`),m.length>0&&(m+=`
`)):(S=[Cu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_r).join(`
`),m=[Cu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Nn?"#define TONE_MAPPING":"",t.toneMapping!==Nn?Ye.tonemapping_pars_fragment:"",t.toneMapping!==Nn?lA("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,aA("linearToOutputTexel",t.outputColorSpace),cA(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_r).join(`
`)),a=hc(a),a=Eu(a,t),a=wu(a,t),o=hc(o),o=Eu(o,t),o=wu(o,t),a=bu(a),o=bu(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,S=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,m=["#define varying in",t.glslVersion===$l?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$l?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let E=p+S+a,B=p+m+o,w=_u(s,s.VERTEX_SHADER,E),b=_u(s,s.FRAGMENT_SHADER,B);s.attachShader(A,w),s.attachShader(A,b),t.index0AttributeName!==void 0?s.bindAttribLocation(A,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(A,0,"position"),s.linkProgram(A);function v(T){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(A)||"",z=s.getShaderInfoLog(w)||"",L=s.getShaderInfoLog(b)||"",W=N.trim(),V=z.trim(),U=L.trim(),F=!0,q=!0;if(s.getProgramParameter(A,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,A,w,b);else{let Q=Su(s,w,"vertex"),Y=Su(s,b,"fragment");Ue("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(A,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+W+`
`+Q+`
`+Y)}else W!==""?Oe("WebGLProgram: Program Info Log:",W):(V===""||U==="")&&(q=!1);q&&(T.diagnostics={runnable:F,programLog:W,vertexShader:{log:V,prefix:S},fragmentShader:{log:U,prefix:m}})}s.deleteShader(w),s.deleteShader(b),f=new Ts(s,A),y=dA(s,A)}let f;this.getUniforms=function(){return f===void 0&&v(this),f};let y;this.getAttributes=function(){return y===void 0&&v(this),y};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(A,nA)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(A),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=iA++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=w,this.fragmentShader=b,this}var EA=0,uc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new dc(e),t.set(e,n)),n}},dc=class{constructor(e){this.id=EA++,this.code=e,this.usedTimes=0}};function wA(i){return i===xi||i===xr||i===Mr}function bA(i,e,t,n,s,r){let a=new _s,o=new uc,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(f){return l.add(f),f===0?"uv":`uv${f}`}function A(f,y,R,T,N,z){let L=T.fog,W=N.geometry,V=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?T.environment:null,U=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,F=e.get(f.envMap||V,U),q=h[f.type],Q=n.precision;f.precision!==null&&(Q=n.getMaxPrecision(f.precision),Q!==f.precision&&Oe("WebGLProgram.getParameters:",f.precision,"not supported, using",Q,"instead."));let Y=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,he=Y!==void 0?Y.length:0,_e=0;W.morphAttributes.position!==void 0&&(_e=1),W.morphAttributes.normal!==void 0&&(_e=2),W.morphAttributes.color!==void 0&&(_e=3);let re,k,ae,oe;if(q){let xe=Gn[q];re=xe.vertexShader,k=xe.fragmentShader}else{re=f.vertexShader,k=f.fragmentShader;let xe=o.getVertexShaderStage(f),Ve=o.getFragmentShaderStage(f);o.update(f,xe,Ve),ae=xe.id,oe=Ve.id}let Me=i.getRenderTarget(),ne=i.state.buffers.depth.getReversed(),Ee=N.isInstancedMesh===!0,Je=N.isBatchedMesh===!0,Se=!!f.map,ke=!!f.matcap,qe=!!F,Fe=qe&&F.isPMREMTexture===!0,nt=!!f.aoMap,tt=!!f.lightMap,ht=!!f.bumpMap&&f.wireframe===!1,ze=!!f.normalMap,It=!!f.displacementMap,st=!!f.emissiveMap,gt=!!f.metalnessMap,Nt=!!f.roughnessMap,Te=f.anisotropy>0,I=f.clearcoat>0,Mt=f.diffuseRoughness>0,je=f.dispersion>0,ot=f.retroreflectivity>0,le=f.iridescence>0,ct=f.sheen>0,De=f.transmission>0,Le=Te&&!!f.anisotropyMap,_=I&&!!f.clearcoatMap,x=I&&!!f.clearcoatNormalMap,P=I&&!!f.clearcoatRoughnessMap,te=Mt&&!!f.diffuseRoughnessMap,$=le&&!!f.iridescenceMap,ue=le&&!!f.iridescenceThicknessMap,fe=ct&&!!f.sheenColorMap,K=ct&&!!f.sheenRoughnessMap,j=!!f.specularMap,de=!!f.specularColorMap,be=!!f.specularIntensityMap,C=De&&!!f.transmissionMap,J=De&&!!f.thicknessMap,ie=!!f.gradientMap,ce=!!f.alphaMap,ge=f.alphaTest>0,Ae=!!f.alphaHash,Pe=!!f.extensions,se=Nn;f.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(se=i.toneMapping);let He=Fe?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Re={shaderID:q,shaderType:f.type,shaderName:f.name,vertexShader:re,fragmentShader:k,defines:f.defines,customVertexShaderID:ae,customFragmentShaderID:oe,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:Q,batching:Je,batchingColor:Je&&N._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&N.instanceColor!==null,instancingMorph:Ee&&N.morphTexture!==null,outputColorSpace:Me===null?i.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:$e.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:Se,matcap:ke,envMap:qe,envMapMode:qe&&F.mapping,envMapPMREM:Fe,envMapMaxLod:Fe?He.length-1:null,envMapSize:Fe?He[0].width:null,aoMap:nt,lightMap:tt,bumpMap:ht,normalMap:ze,displacementMap:It,emissiveMap:st,normalMapObjectSpace:ze&&f.normalMapType===Vh,normalMapTangentSpace:ze&&f.normalMapType===bo,packedNormalMap:ze&&f.normalMapType===bo&&wA(f.normalMap.format),metalnessMap:gt,roughnessMap:Nt,anisotropy:Te,anisotropyMap:Le,clearcoat:I,clearcoatMap:_,clearcoatNormalMap:x,clearcoatRoughnessMap:P,diffuseRoughness:Mt,diffuseRoughnessMap:te,dispersion:je,retroreflection:ot,iridescence:le,iridescenceMap:$,iridescenceThicknessMap:ue,sheen:ct,sheenColorMap:fe,sheenRoughnessMap:K,specularMap:j,specularColorMap:de,specularIntensityMap:be,transmission:De,transmissionMap:C,thicknessMap:J,gradientMap:ie,opaque:f.transparent===!1&&f.blending===bs&&f.alphaToCoverage===!1,alphaMap:ce,alphaTest:ge,alphaHash:Ae,combine:f.combine,mapUv:Se&&g(f.map.channel),aoMapUv:nt&&g(f.aoMap.channel),lightMapUv:tt&&g(f.lightMap.channel),bumpMapUv:ht&&g(f.bumpMap.channel),normalMapUv:ze&&g(f.normalMap.channel),displacementMapUv:It&&g(f.displacementMap.channel),emissiveMapUv:st&&g(f.emissiveMap.channel),metalnessMapUv:gt&&g(f.metalnessMap.channel),roughnessMapUv:Nt&&g(f.roughnessMap.channel),anisotropyMapUv:Le&&g(f.anisotropyMap.channel),clearcoatMapUv:_&&g(f.clearcoatMap.channel),clearcoatNormalMapUv:x&&g(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:P&&g(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&g(f.diffuseRoughnessMap.channel),iridescenceMapUv:$&&g(f.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&g(f.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&g(f.sheenColorMap.channel),sheenRoughnessMapUv:K&&g(f.sheenRoughnessMap.channel),specularMapUv:j&&g(f.specularMap.channel),specularColorMapUv:de&&g(f.specularColorMap.channel),specularIntensityMapUv:be&&g(f.specularIntensityMap.channel),transmissionMapUv:C&&g(f.transmissionMap.channel),thicknessMapUv:J&&g(f.thicknessMap.channel),alphaMapUv:ce&&g(f.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(ze||Te),vertexNormals:!!W.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!W.attributes.uv&&(Se||ce),fog:!!L,useFog:f.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||W.attributes.normal===void 0&&ze===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ne,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:_e,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(xe=>xe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:se,decodeVideoTexture:Se&&f.map.isVideoTexture===!0&&$e.getTransfer(f.map.colorSpace)===lt,decodeVideoTextureEmissive:st&&f.emissiveMap.isVideoTexture===!0&&$e.getTransfer(f.emissiveMap.colorSpace)===lt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Fn,flipSided:f.side===Vt,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Pe&&f.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&f.extensions.multiDraw===!0||Je)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Re.vertexUv1s=l.has(1),Re.vertexUv2s=l.has(2),Re.vertexUv3s=l.has(3),l.clear(),Re}function S(f){let y=[];if(f.shaderID?y.push(f.shaderID):(y.push(f.customVertexShaderID),y.push(f.customFragmentShaderID)),f.defines!==void 0)for(let R in f.defines)y.push(R),y.push(f.defines[R]);return f.isRawShaderMaterial===!1&&(m(y,f),p(y,f)),y.push(f.customProgramCacheKey),y.join()}function m(f,y){f.push(y.precision),f.push(y.outputColorSpace),f.push(y.envMapMode),f.push(y.envMapPMREM),f.push(y.envMapMaxLod),f.push(y.envMapSize),f.push(y.mapUv),f.push(y.alphaMapUv),f.push(y.lightMapUv),f.push(y.aoMapUv),f.push(y.bumpMapUv),f.push(y.normalMapUv),f.push(y.displacementMapUv),f.push(y.emissiveMapUv),f.push(y.metalnessMapUv),f.push(y.roughnessMapUv),f.push(y.anisotropyMapUv),f.push(y.clearcoatMapUv),f.push(y.clearcoatNormalMapUv),f.push(y.clearcoatRoughnessMapUv),f.push(y.diffuseRoughnessMapUv),f.push(y.iridescenceMapUv),f.push(y.iridescenceThicknessMapUv),f.push(y.sheenColorMapUv),f.push(y.sheenRoughnessMapUv),f.push(y.specularMapUv),f.push(y.specularColorMapUv),f.push(y.specularIntensityMapUv),f.push(y.transmissionMapUv),f.push(y.thicknessMapUv),f.push(y.combine),f.push(y.fogExp2),f.push(y.sizeAttenuation),f.push(y.morphTargetsCount),f.push(y.numSunLights),f.push(y.numDirLights),f.push(y.numPointLights),f.push(y.numSpotLights),f.push(y.numSpotLightMaps),f.push(y.numHemiLights),f.push(y.numRectAreaLights),f.push(y.numSunLightShadows),f.push(y.numDirLightShadows),f.push(y.numPointLightShadows),f.push(y.numSpotLightShadows),f.push(y.numSpotLightShadowsWithMaps),f.push(y.numLightProbeGrids),f.push(y.shadowMapType),f.push(y.toneMapping),f.push(y.numClippingPlanes),f.push(y.numClipIntersection),f.push(y.depthPacking)}function p(f,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function E(f){let y=h[f.type],R;if(y){let T=Gn[y];R=lu.clone(T.uniforms)}else R=f.uniforms;return R}function B(f,y){let R=u.get(y);return R!==void 0?++R.usedTimes:(R=new SA(i,y,f,s),c.push(R),u.set(y,R)),R}function w(f){if(--f.usedTimes===0){let y=c.indexOf(f);c[y]=c[c.length-1],c.pop(),u.delete(f.cacheKey),f.destroy()}}function b(f){o.remove(f)}function v(){o.dispose()}return{getParameters:A,getProgramCacheKey:S,getUniforms:E,acquireProgram:B,releaseProgram:w,releaseShaderCache:b,programs:c,dispose:v}}function CA(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function BA(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Bu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Tu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let g=0;return h.isInstancedMesh&&(g+=2),h.isSkinnedMesh&&(g+=1),g}function o(h,g,A,S,m,p){let E=i[e];return E===void 0?(E={id:h.id,object:h,geometry:g,material:A,materialVariant:a(h),groupOrder:S,renderOrder:h.renderOrder,z:m,group:p},i[e]=E):(E.id=h.id,E.object=h,E.geometry=g,E.material=A,E.materialVariant=a(h),E.groupOrder=S,E.renderOrder=h.renderOrder,E.z=m,E.group=p),e++,E}function l(h,g,A,S,m,p,E){E.reversedDepth===!0&&(m=-m);let B=o(h,g,A,S,m,p);A.transmission>0?n.push(B):A.transparent===!0?s.push(B):t.push(B)}function c(h,g,A,S,m,p){let E=o(h,g,A,S,m,p);A.transmission>0?n.unshift(E):A.transparent===!0?s.unshift(E):t.unshift(E)}function u(h,g){t.length>1&&t.sort(h||BA),n.length>1&&n.sort(g||Bu),s.length>1&&s.sort(g||Bu)}function d(){for(let h=e,g=i.length;h<g;h++){let A=i[h];if(A.id===null)break;A.id=null,A.object=null,A.geometry=null,A.material=null,A.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function TA(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Tu,i.set(n,[a])):s>=r.length?(a=new Tu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function IA(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new Qe};break;case"SpotLight":t={position:new G,direction:new G,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function DA(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var RA=0;function LA(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function FA(i){let e=new IA,t=DA(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new at,a=new at;function o(c){let u=0,d=0,h=0,g=0,A=0,S=0,m=0,p=0,E=0,B=0,w=0,b=0,v=0,f=0,y=0,R=0;c.sort(LA);for(let N=0,z=c.length;N<z;N++){let L=c[N],W=L.color,V=L.intensity,U=L.distance,F=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===xi?F=L.shadow.map.texture:F=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=W.r*V,d+=W.g*V,h+=W.b*V;else if(L.isSunLight){let q=e.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Q=L.shadow,Y=t.get(L);Y.shadowIntensity=Q.intensity,Y.shadowBias=Q.bias,Y.shadowNormalBias=Q.normalBias,Y.shadowRadius=Q.radius,Y.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[A]=Y,n.sunShadowMap[A]=F;let he=Q.getViewportCount();for(let _e=0;_e<he;_e++)n.sunShadowMatrix[S+_e]=Q.getMatrix(_e),n.sunShadowCascade[S+_e]=Q._cascadeData[_e];S+=he,A++}n.sun[g]=q,g++}else if(L.isDirectionalLight){let q=e.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Q=L.shadow,Y=t.get(L);Y.shadowIntensity=Q.intensity,Y.shadowBias=Q.bias,Y.shadowNormalBias=Q.normalBias,Y.shadowRadius=Q.radius,Y.shadowMapSize=Q.mapSize,n.directionalShadow[m]=Y,n.directionalShadowMap[m]=F,n.directionalShadowMatrix[m]=L.shadow.matrix,b++}n.directional[m]=q,m++}else if(L.isSpotLight){let q=e.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(W).multiplyScalar(V),q.distance=U,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,n.spot[E]=q;let Q=L.shadow;if(L.map&&(n.spotLightMap[y]=L.map,y++,Q.updateMatrices(L),L.castShadow&&R++),n.spotLightMatrix[E]=Q.matrix,L.castShadow){let Y=t.get(L);Y.shadowIntensity=Q.intensity,Y.shadowBias=Q.bias,Y.shadowNormalBias=Q.normalBias,Y.shadowRadius=Q.radius,Y.shadowMapSize=Q.mapSize,n.spotShadow[E]=Y,n.spotShadowMap[E]=F,f++}E++}else if(L.isRectAreaLight){let q=e.get(L);q.color.copy(W).multiplyScalar(V),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),n.rectArea[B]=q,B++}else if(L.isPointLight){let q=e.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){let Q=L.shadow,Y=t.get(L);Y.shadowIntensity=Q.intensity,Y.shadowBias=Q.bias,Y.shadowNormalBias=Q.normalBias,Y.shadowRadius=Q.radius,Y.shadowMapSize=Q.mapSize,Y.shadowCameraNear=Q.camera.near,Y.shadowCameraFar=Q.camera.far,n.pointShadow[p]=Y,n.pointShadowMap[p]=F,n.pointShadowMatrix[p]=L.shadow.matrix,v++}n.point[p]=q,p++}else if(L.isHemisphereLight){let q=e.get(L);q.skyColor.copy(L.color).multiplyScalar(V),q.groundColor.copy(L.groundColor).multiplyScalar(V),n.hemi[w]=q,w++}}B>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ye.LTC_FLOAT_1,n.rectAreaLTC2=ye.LTC_FLOAT_2):(n.rectAreaLTC1=ye.LTC_HALF_1,n.rectAreaLTC2=ye.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let T=n.hash;(T.sunLength!==g||T.directionalLength!==m||T.pointLength!==p||T.spotLength!==E||T.rectAreaLength!==B||T.hemiLength!==w||T.numSunShadows!==A||T.numDirectionalShadows!==b||T.numPointShadows!==v||T.numSpotShadows!==f||T.numSpotMaps!==y)&&(n.sun.length=g,n.directional.length=m,n.spot.length=E,n.rectArea.length=B,n.point.length=p,n.hemi.length=w,n.sunShadow.length=A,n.sunShadowMap.length=A,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=v,n.pointShadowMap.length=v,n.pointShadowMatrix.length=v,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+y-R,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=R,T.sunLength=g,T.directionalLength=m,T.pointLength=p,T.spotLength=E,T.rectAreaLength=B,T.hemiLength=w,T.numSunShadows=A,T.numDirectionalShadows=b,T.numPointShadows=v,T.numSpotShadows=f,T.numSpotMaps=y,n.version=RA++)}function l(c,u){let d=0,h=0,g=0,A=0,S=0,m=0,p=u.matrixWorldInverse;for(let E=0,B=c.length;E<B;E++){let w=c[E];if(w.isSunLight){let b=n.sun[d];b.direction.setFromMatrixPosition(w.matrixWorld),b.direction.transformDirection(p),d++}else if(w.isDirectionalLight){let b=n.directional[h];b.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),h++}else if(w.isSpotLight){let b=n.spot[A];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),A++}else if(w.isRectAreaLight){let b=n.rectArea[S];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(p),a.identity(),r.copy(w.matrixWorld),r.premultiply(p),a.extractRotation(r),b.halfWidth.set(w.width*.5,0,0),b.halfHeight.set(0,w.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),S++}else if(w.isPointLight){let b=n.point[g];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(p),g++}else if(w.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(w.matrixWorld),b.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function Iu(i){let e=new FA(i),t=[],n=[],s=[];function r(d){u.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function NA(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Iu(i),e.set(s,[o])):r>=a.length?(o=new Iu(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var UA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,PA=`uniform sampler2D shadow_pass;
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
}`,GA=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],OA=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Du=new at,yr=new G,rc=new G;function kA(i,e,t){let n=new ui,s=new Ze,r=new Ze,a=new ft,o=new Ca,l=new Ba,c={},u=t.maxTextureSize,d={[gi]:Vt,[Vt]:gi,[Fn]:Fn},h=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:UA,fragmentShader:PA}),g=h.clone();g.defines.HORIZONTAL_PASS=1;let A=new Jn;A.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Jt(A,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ur;let p=this.type;this.render=function(v,f,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||v.length===0)return;this.type===Eh&&(Oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ur);let R=i.getRenderTarget(),T=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Oi),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let L=p!==this.type;L&&f.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(V=>V.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,V=v.length;W<V;W++){let U=v[W],F=U.shadow;if(F===void 0){Oe("WebGLShadowMap:",U,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let q=F.getFrameExtents();s.multiply(q),r.copy(F.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/q.x),s.x=r.x*q.x,F.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/q.y),s.y=r.y*q.y,F.mapSize.y=r.y));let Q=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=Q,F.map===null||L===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===ws){if(U.isPointLight){Oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new nn(s.x,s.y,{format:xi,type:Mn,minFilter:zt,magFilter:zt,generateMipmaps:!1}),F.map.texture.name=U.name+".shadowMap",F.map.depthTexture=new $n(s.x,s.y,rn),F.map.depthTexture.name=U.name+".shadowMapDepth",F.map.depthTexture.format=Bn,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=yt,F.map.depthTexture.magFilter=yt}else U.isPointLight?(F.map=new vr(s.x),F.map.depthTexture=new ir(s.x,xn)):(F.map=new nn(s.x,s.y),F.map.depthTexture=new $n(s.x,s.y,xn)),F.map.depthTexture.name=U.name+".shadowMap",F.map.depthTexture.format=Bn,this.type===ur?(F.map.depthTexture.compareFunction=Q?Kl:Jl,F.map.depthTexture.minFilter=zt,F.map.depthTexture.magFilter=zt):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=yt,F.map.depthTexture.magFilter=yt);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let Y=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();U.isPointLight!==!0&&F.updateMatrices(U,y);let he=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:y.layers;for(let _e=0;_e<Y;_e++){let re=F.getCamera(_e);if(U.isPointLight){let k=F.camera,ae=F.matrix,oe=U.distance||k.far;oe!==k.far&&(k.far=oe,k.updateProjectionMatrix()),yr.setFromMatrixPosition(U.matrixWorld),k.position.copy(yr),rc.copy(k.position),rc.add(GA[_e]),k.up.copy(OA[_e]),k.lookAt(rc),k.updateMatrixWorld(),ae.makeTranslation(-yr.x,-yr.y,-yr.z),Du.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Du,k.coordinateSystem,k.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,_e),i.clear();else{_e===0&&(i.setRenderTarget(F.map),i.clear());let k=F.getViewport(_e);a.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),z.viewport(a)}n=F.getFrustum(_e),w(f,y,re,U,he,this.type)}F.isPointLightShadow!==!0&&this.type===ws&&E(F,y),F.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(R,T,N)};function E(v,f){let y=e.update(S);h.defines.VSM_SAMPLES!==v.blurSamples&&(h.defines.VSM_SAMPLES=v.blurSamples,g.defines.VSM_SAMPLES=v.blurSamples,h.needsUpdate=!0,g.needsUpdate=!0),v.mapPass===null?v.mapPass=new nn(s.x,s.y,{format:xi,type:Mn}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),h.uniforms.shadow_pass.value=v.map.depthTexture,h.uniforms.resolution.value.set(v.map.width,v.map.height),h.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(f,null,y,h,S,null),g.uniforms.shadow_pass.value=v.mapPass.texture,g.uniforms.resolution.value.set(v.map.width,v.map.height),g.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(f,null,y,g,S,null)}function B(v,f,y,R){let T=null,N=y.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(N!==void 0)T=N;else if(T=y.isPointLight===!0?l:o,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let z=T.uuid,L=f.uuid,W=c[z];W===void 0&&(W={},c[z]=W);let V=W[L];V===void 0&&(V=T.clone(),W[L]=V,f.addEventListener("dispose",b)),T=V}if(T.visible=f.visible,T.wireframe=f.wireframe,R===ws?T.side=f.shadowSide!==null?f.shadowSide:f.side:T.side=f.shadowSide!==null?f.shadowSide:d[f.side],T.alphaMap=f.alphaMap,T.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,T.map=f.map,T.clipShadows=f.clipShadows,T.clippingPlanes=f.clippingPlanes,T.clipIntersection=f.clipIntersection,T.displacementMap=f.displacementMap,T.displacementScale=f.displacementScale,T.displacementBias=f.displacementBias,T.wireframeLinewidth=f.wireframeLinewidth,T.linewidth=f.linewidth,y.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let z=i.properties.get(T);z.light=y}return T}function w(v,f,y,R,T,N){if(v.visible===!1)return;if(v.layers.test(T)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&N===ws)&&(!v.frustumCulled||v.intersectsFrustum(n))){v.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,v.matrixWorld);let W=e.update(v),V=v.material;if(Array.isArray(V)){let U=W.groups;for(let F=0,q=U.length;F<q;F++){let Q=U[F],Y=V[Q.materialIndex];if(Y&&Y.visible){let he=B(v,Y,R,N);v.onBeforeShadow(i,v,f,y,W,he,Q),i.renderBufferDirect(y,null,W,he,v,Q),v.onAfterShadow(i,v,f,y,W,he,Q)}}}else if(V.visible){let U=B(v,V,R,N);v.onBeforeShadow(i,v,f,y,W,U,null),i.renderBufferDirect(y,null,W,U,v,null),v.onAfterShadow(i,v,f,y,W,U,null)}}let L=v.children;for(let W=0,V=L.length;W<V;W++)w(L[W],f,y,R,T,N)}function b(v){v.target.removeEventListener("dispose",b);for(let y in c){let R=c[y],T=v.target.uuid;T in R&&(R[T].dispose(),delete R[T])}}}function ZA(i,e){function t(){let C=!1,J=new ft,ie=null,ce=new ft(0,0,0,0);return{setMask:function(ge){ie!==ge&&!C&&(i.colorMask(ge,ge,ge,ge),ie=ge)},setLocked:function(ge){C=ge},setClear:function(ge,Ae,Pe,se,He){He===!0&&(ge*=se,Ae*=se,Pe*=se),J.set(ge,Ae,Pe,se),ce.equals(J)===!1&&(i.clearColor(ge,Ae,Pe,se),ce.copy(J))},reset:function(){C=!1,ie=null,ce.set(-1,0,0,0)}}}function n(){let C=!1,J=!1,ie=null,ce=null,ge=null;return{setReversed:function(Ae){if(J!==Ae){let Pe=e.get("EXT_clip_control");Ae?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),J=Ae;let se=ge;ge=null,this.setClear(se)}},getReversed:function(){return J},setTest:function(Ae){Ae?ne(i.DEPTH_TEST):Ee(i.DEPTH_TEST)},setMask:function(Ae){ie!==Ae&&!C&&(i.depthMask(Ae),ie=Ae)},setFunc:function(Ae){if(J&&(Ae=iu[Ae]),ce!==Ae){switch(Ae){case ha:i.depthFunc(i.NEVER);break;case ua:i.depthFunc(i.ALWAYS);break;case da:i.depthFunc(i.LESS);break;case As:i.depthFunc(i.LEQUAL);break;case fa:i.depthFunc(i.EQUAL);break;case pa:i.depthFunc(i.GEQUAL);break;case ma:i.depthFunc(i.GREATER);break;case ga:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ce=Ae}},setLocked:function(Ae){C=Ae},setClear:function(Ae){ge!==Ae&&(ge=Ae,J&&(Ae=1-Ae),i.clearDepth(Ae))},reset:function(){C=!1,ie=null,ce=null,ge=null,J=!1}}}function s(){let C=!1,J=null,ie=null,ce=null,ge=null,Ae=null,Pe=null,se=null,He=null;return{setTest:function(Re){C||(Re?ne(i.STENCIL_TEST):Ee(i.STENCIL_TEST))},setMask:function(Re){J!==Re&&!C&&(i.stencilMask(Re),J=Re)},setFunc:function(Re,xe,Ve){(ie!==Re||ce!==xe||ge!==Ve)&&(i.stencilFunc(Re,xe,Ve),ie=Re,ce=xe,ge=Ve)},setOp:function(Re,xe,Ve){(Ae!==Re||Pe!==xe||se!==Ve)&&(i.stencilOp(Re,xe,Ve),Ae=Re,Pe=xe,se=Ve)},setLocked:function(Re){C=Re},setClear:function(Re){He!==Re&&(i.clearStencil(Re),He=Re)},reset:function(){C=!1,J=null,ie=null,ce=null,ge=null,Ae=null,Pe=null,se=null,He=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,u={},d={},h={},g=new WeakMap,A=[],S=null,m=!1,p=null,E=null,B=null,w=null,b=null,v=null,f=null,y=new Qe(0,0,0),R=0,T=!1,N=null,z=null,L=null,W=null,V=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,q=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(Q)[1]),F=q>=1):Q.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),F=q>=2);let Y=null,he={},_e=i.getParameter(i.SCISSOR_BOX),re=i.getParameter(i.VIEWPORT),k=new ft().fromArray(_e),ae=new ft().fromArray(re);function oe(C,J,ie,ce){let ge=new Uint8Array(4),Ae=i.createTexture();i.bindTexture(C,Ae),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pe=0;Pe<ie;Pe++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,ce,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(J+Pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return Ae}let Me={};Me[i.TEXTURE_2D]=oe(i.TEXTURE_2D,i.TEXTURE_2D,1),Me[i.TEXTURE_CUBE_MAP]=oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[i.TEXTURE_2D_ARRAY]=oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Me[i.TEXTURE_3D]=oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ne(i.DEPTH_TEST),a.setFunc(As),ze(!1),It(Bl),ne(i.CULL_FACE),tt(Oi);function ne(C){u[C]!==!0&&(i.enable(C),u[C]=!0)}function Ee(C){u[C]!==!1&&(i.disable(C),u[C]=!1)}function Je(C,J){return C===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===J&&h[i.READ_FRAMEBUFFER]===J?!1:(i.bindFramebuffer(i.FRAMEBUFFER,J),h[i.DRAW_FRAMEBUFFER]=J,h[i.READ_FRAMEBUFFER]=J,!0):h[C]===J?!1:(i.bindFramebuffer(C,J),h[C]=J,!0)}function Se(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),h[C]||null}function ke(C,J){let ie=A,ce=!1;if(C){ie=g.get(J),ie===void 0&&(ie=[],g.set(J,ie));let ge=C.textures;if(ie.length!==ge.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let Ae=0,Pe=ge.length;Ae<Pe;Ae++)ie[Ae]=i.COLOR_ATTACHMENT0+Ae;ie.length=ge.length,ce=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,ce=!0);ce&&i.drawBuffers(ie)}function qe(C){return S!==C?(i.useProgram(C),S=C,!0):!1}let Fe={[Zi]:i.FUNC_ADD,[bh]:i.FUNC_SUBTRACT,[Ch]:i.FUNC_REVERSE_SUBTRACT};Fe[Bh]=i.MIN,Fe[Th]=i.MAX;let nt={[Ih]:i.ZERO,[Dh]:i.ONE,[Rh]:i.SRC_COLOR,[Dl]:i.SRC_ALPHA,[Gh]:i.SRC_ALPHA_SATURATE,[Uh]:i.DST_COLOR,[Fh]:i.DST_ALPHA,[Lh]:i.ONE_MINUS_SRC_COLOR,[Rl]:i.ONE_MINUS_SRC_ALPHA,[Ph]:i.ONE_MINUS_DST_COLOR,[Nh]:i.ONE_MINUS_DST_ALPHA,[Oh]:i.CONSTANT_COLOR,[kh]:i.ONE_MINUS_CONSTANT_COLOR,[Zh]:i.CONSTANT_ALPHA,[Wh]:i.ONE_MINUS_CONSTANT_ALPHA};function tt(C,J,ie,ce,ge,Ae,Pe,se,He,Re){if(C===Oi){m===!0&&(Ee(i.BLEND),m=!1);return}if(m===!1&&(ne(i.BLEND),m=!0),C!==wh){if(C!==p||Re!==T){if((E!==Zi||b!==Zi)&&(i.blendEquation(i.FUNC_ADD),E=Zi,b=Zi),Re)switch(C){case bs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ki:i.blendFunc(i.ONE,i.ONE);break;case Tl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Il:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ue("WebGLState: Invalid blending: ",C);break}else switch(C){case bs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ki:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Tl:Ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Il:Ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ue("WebGLState: Invalid blending: ",C);break}B=null,w=null,v=null,f=null,y.set(0,0,0),R=0,p=C,T=Re}return}ge=ge||J,Ae=Ae||ie,Pe=Pe||ce,(J!==E||ge!==b)&&(i.blendEquationSeparate(Fe[J],Fe[ge]),E=J,b=ge),(ie!==B||ce!==w||Ae!==v||Pe!==f)&&(i.blendFuncSeparate(nt[ie],nt[ce],nt[Ae],nt[Pe]),B=ie,w=ce,v=Ae,f=Pe),(se.equals(y)===!1||He!==R)&&(i.blendColor(se.r,se.g,se.b,He),y.copy(se),R=He),p=C,T=!1}function ht(C,J){C.side===Fn?Ee(i.CULL_FACE):ne(i.CULL_FACE);let ie=C.side===Vt;J&&(ie=!ie),ze(ie),C.blending===bs&&C.transparent===!1?tt(Oi):tt(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let ce=C.stencilWrite;o.setTest(ce),ce&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),gt(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?ne(i.SAMPLE_ALPHA_TO_COVERAGE):Ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function ze(C){N!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),N=C)}function It(C){C!==vh?(ne(i.CULL_FACE),C!==z&&(C===Bl?i.cullFace(i.BACK):C===Sh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ee(i.CULL_FACE),z=C}function st(C){C!==L&&(F&&i.lineWidth(C),L=C)}function gt(C,J,ie){C?(ne(i.POLYGON_OFFSET_FILL),(W!==J||V!==ie)&&(W=J,V=ie,a.getReversed()&&(J=-J,ie=-ie),i.polygonOffset(J,ie))):Ee(i.POLYGON_OFFSET_FILL)}function Nt(C){C?ne(i.SCISSOR_TEST):Ee(i.SCISSOR_TEST)}function Te(C){C===void 0&&(C=i.TEXTURE0+U-1),Y!==C&&(i.activeTexture(C),Y=C)}function I(C,J,ie){ie===void 0&&(Y===null?ie=i.TEXTURE0+U-1:ie=Y);let ce=he[ie];ce===void 0&&(ce={type:void 0,texture:void 0},he[ie]=ce),(ce.type!==C||ce.texture!==J)&&(Y!==ie&&(i.activeTexture(ie),Y=ie),i.bindTexture(C,J||Me[C]),ce.type=C,ce.texture=J)}function Mt(){let C=he[Y];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function je(){try{i.compressedTexImage2D(...arguments)}catch(C){Ue("WebGLState:",C)}}function ot(){try{i.compressedTexImage3D(...arguments)}catch(C){Ue("WebGLState:",C)}}function le(){try{i.texSubImage2D(...arguments)}catch(C){Ue("WebGLState:",C)}}function ct(){try{i.texSubImage3D(...arguments)}catch(C){Ue("WebGLState:",C)}}function De(){try{i.compressedTexSubImage2D(...arguments)}catch(C){Ue("WebGLState:",C)}}function Le(){try{i.compressedTexSubImage3D(...arguments)}catch(C){Ue("WebGLState:",C)}}function _(){try{i.texStorage2D(...arguments)}catch(C){Ue("WebGLState:",C)}}function x(){try{i.texStorage3D(...arguments)}catch(C){Ue("WebGLState:",C)}}function P(){try{i.texImage2D(...arguments)}catch(C){Ue("WebGLState:",C)}}function te(){try{i.texImage3D(...arguments)}catch(C){Ue("WebGLState:",C)}}function $(C){return d[C]!==void 0?d[C]:i.getParameter(C)}function ue(C,J){d[C]!==J&&(i.pixelStorei(C,J),d[C]=J)}function fe(C){k.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),k.copy(C))}function K(C){ae.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),ae.copy(C))}function j(C,J){let ie=c.get(J);ie===void 0&&(ie=new WeakMap,c.set(J,ie));let ce=ie.get(C);ce===void 0&&(ce=i.getUniformBlockIndex(J,C.name),i.uniformBlockBinding(J,ce,ce),ie.set(C,ce))}function de(C,J,ie){let ge=c.get(J).get(C);l[ge]!==ie&&(i.bindBufferBase(i.UNIFORM_BUFFER,ge,ie),l[ge]=ie)}function be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},Y=null,he={},h={},l={},g=new WeakMap,A=[],S=null,m=!1,p=null,E=null,B=null,w=null,b=null,v=null,f=null,y=new Qe(0,0,0),R=0,T=!1,N=null,z=null,L=null,W=null,V=null,k.set(0,0,i.canvas.width,i.canvas.height),ae.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ne,disable:Ee,bindFramebuffer:Je,getBoundFramebuffer:Se,drawBuffers:ke,useProgram:qe,setBlending:tt,setMaterial:ht,setFlipSided:ze,setCullFace:It,setLineWidth:st,setPolygonOffset:gt,setScissorTest:Nt,activeTexture:Te,bindTexture:I,unbindTexture:Mt,compressedTexImage2D:je,compressedTexImage3D:ot,texImage2D:P,texImage3D:te,pixelStorei:ue,getParameter:$,updateUBOMapping:j,uniformBlockBinding:de,texStorage2D:_,texStorage3D:x,texSubImage2D:le,texSubImage3D:ct,compressedTexSubImage2D:De,compressedTexSubImage3D:Le,scissor:fe,viewport:K,reset:be}}function WA(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ze,u=new WeakMap,d=new Set,h,g=new WeakMap,A=new Set,S=new FinalizationRegistry(_=>A.delete(_)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(_,x){return m?new OffscreenCanvas(_,x):Ys("canvas")}function E(_,x,P){let te=1,$=Le(_);if(($.width>P||$.height>P)&&(te=P/Math.max($.width,$.height)),te<1)if(typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&_ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&_ instanceof ImageBitmap||typeof VideoFrame<"u"&&_ instanceof VideoFrame){let ue=Math.floor(te*$.width),fe=Math.floor(te*$.height);h===void 0&&(h=p(ue,fe));let K=x?p(ue,fe):h;return K.width=ue,K.height=fe,K.getContext("2d").drawImage(_,0,0,ue,fe),Oe("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+ue+"x"+fe+")."),K}else return"data"in _&&Oe("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),_;return _}function B(_){return _.type===rn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:_.generateMipmaps}function w(_){i.generateMipmap(_)}function b(_){return _.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:_.isWebGL3DRenderTarget?i.TEXTURE_3D:_.isWebGLArrayRenderTarget||_.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(_,x,P,te,$,ue=!1){if(_!==null){if(i[_]!==void 0)return i[_];Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+_+"'")}let fe;te&&(fe=e.get("EXT_texture_norm16"),fe||Oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=x;if(x===i.RED&&(P===i.FLOAT&&(K=i.R32F),P===i.HALF_FLOAT&&(K=i.R16F),P===i.UNSIGNED_BYTE&&(K=i.R8),P===i.UNSIGNED_SHORT&&fe&&(K=fe.R16_EXT),P===i.SHORT&&fe&&(K=fe.R16_SNORM_EXT)),x===i.RED_INTEGER&&(P===i.UNSIGNED_BYTE&&(K=i.R8UI),P===i.UNSIGNED_SHORT&&(K=i.R16UI),P===i.UNSIGNED_INT&&(K=i.R32UI),P===i.BYTE&&(K=i.R8I),P===i.SHORT&&(K=i.R16I),P===i.INT&&(K=i.R32I)),x===i.RG&&(P===i.FLOAT&&(K=i.RG32F),P===i.HALF_FLOAT&&(K=i.RG16F),P===i.UNSIGNED_BYTE&&(K=i.RG8),P===i.UNSIGNED_SHORT&&fe&&(K=fe.RG16_EXT),P===i.SHORT&&fe&&(K=fe.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(P===i.UNSIGNED_BYTE&&(K=i.RG8UI),P===i.UNSIGNED_SHORT&&(K=i.RG16UI),P===i.UNSIGNED_INT&&(K=i.RG32UI),P===i.BYTE&&(K=i.RG8I),P===i.SHORT&&(K=i.RG16I),P===i.INT&&(K=i.RG32I)),x===i.RGB_INTEGER&&(P===i.UNSIGNED_BYTE&&(K=i.RGB8UI),P===i.UNSIGNED_SHORT&&(K=i.RGB16UI),P===i.UNSIGNED_INT&&(K=i.RGB32UI),P===i.BYTE&&(K=i.RGB8I),P===i.SHORT&&(K=i.RGB16I),P===i.INT&&(K=i.RGB32I)),x===i.RGBA_INTEGER&&(P===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),P===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),P===i.UNSIGNED_INT&&(K=i.RGBA32UI),P===i.BYTE&&(K=i.RGBA8I),P===i.SHORT&&(K=i.RGBA16I),P===i.INT&&(K=i.RGBA32I)),x===i.RGB&&(P===i.UNSIGNED_SHORT&&fe&&(K=fe.RGB16_EXT),P===i.SHORT&&fe&&(K=fe.RGB16_SNORM_EXT),P===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),P===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),x===i.RGBA){let j=ue?Vs:$e.getTransfer($);P===i.FLOAT&&(K=i.RGBA32F),P===i.HALF_FLOAT&&(K=i.RGBA16F),P===i.UNSIGNED_BYTE&&(K=j===lt?i.SRGB8_ALPHA8:i.RGBA8),P===i.UNSIGNED_SHORT&&fe&&(K=fe.RGBA16_EXT),P===i.SHORT&&fe&&(K=fe.RGBA16_SNORM_EXT),P===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),P===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function f(_,x){let P;return _?x===null||x===xn||x===Qi?P=i.DEPTH24_STENCIL8:x===rn?P=i.DEPTH32F_STENCIL8:x===Cs&&(P=i.DEPTH24_STENCIL8,Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===xn||x===Qi?P=i.DEPTH_COMPONENT24:x===rn?P=i.DEPTH_COMPONENT32F:x===Cs&&(P=i.DEPTH_COMPONENT16),P}function y(_,x){return B(_)===!0||_.isFramebufferTexture&&_.minFilter!==yt&&_.minFilter!==zt?Math.log2(Math.max(x.width,x.height))+1:_.mipmaps.length>0?_.mipmaps.length:_.isCompressedTexture&&Array.isArray(_.image)?x.mipmaps.length:1}function R(_){let x=new WeakRef(_);n.get(_).__ref=x,A.add(x),S.register(_,x,x)}function T(_){let x=n.get(_).__ref;x!==void 0&&(A.delete(x),S.unregister(x))}function N(_){L(_.target)}function z(_){W(_.target)}function L(_){_.removeEventListener("dispose",N),T(_),U(_),_.isVideoTexture&&u.delete(_),_.isHTMLTexture&&d.delete(_)}function W(_){_.removeEventListener("dispose",z),T(_),q(_)}function V(){for(let _ of A){let x=_.deref();x!==void 0&&(x.isRenderTarget===!0?W(x):L(x))}A.clear(),d.clear()}function U(_){let x=n.get(_);if(x.__webglInit===void 0)return;let P=_.source,te=g.get(P);if(te){let $=te[x.__cacheKey];$.usedTimes--,$.usedTimes===0&&F(_),Object.keys(te).length===0&&g.delete(P)}n.remove(_)}function F(_){let x=n.get(_);i.deleteTexture(x.__webglTexture);let P=_.source,te=g.get(P);delete te[x.__cacheKey],a.memory.textures--}function q(_){let x=n.get(_);x.__depthDisposeCallback&&x.__depthDisposeCallback();let P=_.depthTexture;if(P&&P.renderTarget===_&&L(P),_.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(x.__webglFramebuffer[$]))for(let ue=0;ue<x.__webglFramebuffer[$].length;ue++)i.deleteFramebuffer(x.__webglFramebuffer[$][ue]);else i.deleteFramebuffer(x.__webglFramebuffer[$]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[$])}else{if(Array.isArray(x.__webglFramebuffer))for(let $=0;$<x.__webglFramebuffer.length;$++)i.deleteFramebuffer(x.__webglFramebuffer[$]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let $=0;$<x.__webglColorRenderbuffer.length;$++)x.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[$]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let te=_.textures;for(let $=0,ue=te.length;$<ue;$++){let fe=n.get(te[$]);fe.__webglTexture&&(i.deleteTexture(fe.__webglTexture),a.memory.textures--),n.remove(te[$])}n.remove(_)}let Q=0;function Y(){Q=0}function he(){return Q}function _e(_){Q=_}function re(){let _=Q;return _>=s.maxTextures&&Oe("WebGLTextures: Trying to use "+(_+1)+" texture units while this GPU supports only "+s.maxTextures),Q+=1,_}function k(_){let x=[];return x.push(_.wrapS),x.push(_.wrapT),x.push(_.wrapR||0),x.push(_.magFilter),x.push(_.minFilter),x.push(_.anisotropy),x.push(_.internalFormat),x.push(_.format),x.push(_.type),x.push(_.generateMipmaps),x.push(_.mipmapsAutoUpdate),x.push(_.premultiplyAlpha),x.push(_.flipY),x.push(_.unpackAlignment),x.push(_.colorSpace),x.join()}function ae(_,x){let P=n.get(_);if(_.isVideoTexture&&ct(_),_.isRenderTargetTexture===!1&&_.isExternalTexture!==!0&&_.version>0&&P.__version!==_.version){let te=_.image;if(te===null)Oe("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Oe("WebGLRenderer: Texture marked for update but image is incomplete");else{tt(P,_,x);return}}else _.isExternalTexture&&(P.__webglTexture=_.sourceTexture?_.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,P.__webglTexture,i.TEXTURE0+x)}function oe(_,x){let P=n.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&P.__version!==_.version){tt(P,_,x);return}else _.isExternalTexture&&(P.__webglTexture=_.sourceTexture?_.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,P.__webglTexture,i.TEXTURE0+x)}function Me(_,x){let P=n.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&P.__version!==_.version){tt(P,_,x);return}t.bindTexture(i.TEXTURE_3D,P.__webglTexture,i.TEXTURE0+x)}function ne(_,x){let P=n.get(_);if(_.version>0&&P.__version!==_.version){ht(P,_,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+x)}let Ee={[Aa]:i.REPEAT,[bn]:i.CLAMP_TO_EDGE,[xa]:i.MIRRORED_REPEAT},Je={[yt]:i.NEAREST,[Za]:i.NEAREST_MIPMAP_NEAREST,[Wl]:i.NEAREST_MIPMAP_LINEAR,[zt]:i.LINEAR,[Hh]:i.LINEAR_MIPMAP_NEAREST,[Wi]:i.LINEAR_MIPMAP_LINEAR},Se={[Jh]:i.NEVER,[jl]:i.ALWAYS,[Kh]:i.LESS,[Jl]:i.LEQUAL,[jh]:i.EQUAL,[Kl]:i.GEQUAL,[Xh]:i.GREATER,[$h]:i.NOTEQUAL};function ke(_,x){let P=x.magFilter,te=x.minFilter;if(x.type===rn&&x.format!==Bn&&x.format!==Un&&e.has("OES_texture_float_linear")===!1&&((P!==yt||te!==yt&&te!==Za)&&Cn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),P=yt,te=te!==yt&&te!==zt&&x.mipmaps.length>0?Za:yt),i.texParameteri(_,i.TEXTURE_WRAP_S,Ee[x.wrapS]),i.texParameteri(_,i.TEXTURE_WRAP_T,Ee[x.wrapT]),(_===i.TEXTURE_3D||_===i.TEXTURE_2D_ARRAY)&&i.texParameteri(_,i.TEXTURE_WRAP_R,Ee[x.wrapR]),i.texParameteri(_,i.TEXTURE_MAG_FILTER,Je[P]),i.texParameteri(_,i.TEXTURE_MIN_FILTER,Je[te]),x.compareFunction&&(i.texParameteri(_,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(_,i.TEXTURE_COMPARE_FUNC,Se[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===yt||x.minFilter!==Wl&&x.minFilter!==Wi||x.type===rn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(_,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function qe(_,x){let P=!1;_.__webglInit===void 0&&(_.__webglInit=!0,x.addEventListener("dispose",N),R(x));let te=x.source,$=g.get(te);$===void 0&&($={},g.set(te,$));let ue=k(x);if(ue!==_.__cacheKey){$[ue]===void 0&&($[ue]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,P=!0),$[ue].usedTimes++;let fe=$[_.__cacheKey];fe!==void 0&&($[_.__cacheKey].usedTimes--,fe.usedTimes===0&&F(x)),_.__cacheKey=ue,_.__webglTexture=$[ue].texture}return P}function Fe(_,x,P){return Math.floor(Math.floor(_/P)/x)}function nt(_,x,P,te){let ue=_.updateRanges;if(ue.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,P,te,x.data);else{ue.sort((be,C)=>be.start-C.start);let fe=0;for(let be=1;be<ue.length;be++){let C=ue[fe],J=ue[be],ie=C.start+C.count,ce=Fe(J.start,x.width,4),ge=Fe(C.start,x.width,4);J.start<=ie+1&&ce===ge&&Fe(J.start+J.count-1,x.width,4)===ce?C.count=Math.max(C.count,J.start+J.count-C.start):(++fe,ue[fe]=J)}ue.length=fe+1;let K=t.getParameter(i.UNPACK_ROW_LENGTH),j=t.getParameter(i.UNPACK_SKIP_PIXELS),de=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let be=0,C=ue.length;be<C;be++){let J=ue[be],ie=Math.floor(J.start/4),ce=Math.ceil(J.count/4),ge=ie%x.width,Ae=Math.floor(ie/x.width),Pe=ce,se=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ae),t.texSubImage2D(i.TEXTURE_2D,0,ge,Ae,Pe,se,P,te,x.data)}_.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,K),t.pixelStorei(i.UNPACK_SKIP_PIXELS,j),t.pixelStorei(i.UNPACK_SKIP_ROWS,de)}}function tt(_,x,P){let te=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(te=i.TEXTURE_3D);let $=qe(_,x),ue=x.source;t.bindTexture(te,_.__webglTexture,i.TEXTURE0+P);let fe=n.get(ue);if(ue.version!==fe.__version||$===!0){if(t.activeTexture(i.TEXTURE0+P),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let se=$e.getPrimaries($e.workingColorSpace),He=x.colorSpace===ni?null:$e.getPrimaries(x.colorSpace),Re=x.colorSpace===ni||se===He?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let j=E(x.image,!1,s.maxTextureSize);j=De(x,j);let de=r.convert(x.format,x.colorSpace),be=r.convert(x.type),C=v(x.internalFormat,de,be,x.normalized,x.colorSpace,x.isVideoTexture);ke(te,x);let J,ie=x.mipmaps,ce=x.isVideoTexture!==!0,ge=fe.__version===void 0||$===!0,Ae=ue.dataReady,Pe=y(x,j);if(x.isDepthTexture)C=f(x.format===Un,x.type),ge&&(ce?t.texStorage2D(i.TEXTURE_2D,1,C,j.width,j.height):t.texImage2D(i.TEXTURE_2D,0,C,j.width,j.height,0,de,be,null));else if(x.isDataTexture)if(ie.length>0){ce&&ge&&t.texStorage2D(i.TEXTURE_2D,Pe,C,ie[0].width,ie[0].height);for(let se=0,He=ie.length;se<He;se++)J=ie[se],ce?Ae&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,J.width,J.height,de,be,J.data):t.texImage2D(i.TEXTURE_2D,se,C,J.width,J.height,0,de,be,J.data);x.generateMipmaps=!1}else ce?(ge&&t.texStorage2D(i.TEXTURE_2D,Pe,C,j.width,j.height),Ae&&nt(x,j,de,be)):t.texImage2D(i.TEXTURE_2D,0,C,j.width,j.height,0,de,be,j.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ce&&ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,C,ie[0].width,ie[0].height,j.depth);for(let se=0,He=ie.length;se<He;se++)if(J=ie[se],x.format!==yn)if(de!==null)if(ce){if(Ae)if(x.layerUpdates.size>0){let Re=ic(J.width,J.height,x.format,x.type);for(let xe of x.layerUpdates){let Ve=J.data.subarray(xe*Re/J.data.BYTES_PER_ELEMENT,(xe+1)*Re/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,xe,J.width,J.height,1,de,Ve)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,J.width,J.height,j.depth,de,J.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,C,J.width,J.height,j.depth,0,J.data,0,0);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?Ae&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,J.width,J.height,j.depth,de,be,J.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,C,J.width,J.height,j.depth,0,de,be,J.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{ce&&ge&&t.texStorage2D(i.TEXTURE_2D,Pe,C,ie[0].width,ie[0].height);for(let se=0,He=ie.length;se<He;se++)J=ie[se],x.format!==yn?de!==null?ce?Ae&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,J.width,J.height,de,J.data):t.compressedTexImage2D(i.TEXTURE_2D,se,C,J.width,J.height,0,J.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?Ae&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,J.width,J.height,de,be,J.data):t.texImage2D(i.TEXTURE_2D,se,C,J.width,J.height,0,de,be,J.data)}else if(x.isDataArrayTexture)if(ce){if(ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,C,j.width,j.height,j.depth),Ae)if(x.layerUpdates.size>0){let se=ic(j.width,j.height,x.format,x.type);for(let He of x.layerUpdates){let Re=j.data.subarray(He*se/j.data.BYTES_PER_ELEMENT,(He+1)*se/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,He,j.width,j.height,1,de,be,Re)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,de,be,j.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,C,j.width,j.height,j.depth,0,de,be,j.data);else if(x.isData3DTexture)ce?(ge&&t.texStorage3D(i.TEXTURE_3D,Pe,C,j.width,j.height,j.depth),Ae&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,de,be,j.data)):t.texImage3D(i.TEXTURE_3D,0,C,j.width,j.height,j.depth,0,de,be,j.data);else if(x.isFramebufferTexture){if(ge)if(ce)t.texStorage2D(i.TEXTURE_2D,Pe,C,j.width,j.height);else{let se=j.width,He=j.height;for(let Re=0;Re<Pe;Re++)t.texImage2D(i.TEXTURE_2D,Re,C,se,He,0,de,be,null),se>>=1,He>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let se=i.canvas;if(se.getAttribute("content")!=="drawable"&&se.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==se){se.appendChild(j),d.add(x),se.onpaint=Ve=>{let Et=Ve.changedElements;for(let dn of d)Et.includes(dn.image)&&(dn.needsUpdate=!0)},se.requestPaint();return}let He;try{He=se.getElementImageDefaultSize(j)}catch(Ve){if(Ve.name!=="InvalidStateError")throw Ve;se.requestPaint();return}let Re=Math.ceil(He.width),xe=Math.ceil(He.height);if(Re===0||xe===0)return;(ge||_.__width!==Re||_.__height!==xe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Re,xe,0,i.RGBA,i.UNSIGNED_BYTE,null),_.__width=Re,_.__height=xe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,j,{width:Re,height:xe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ie.length>0){if(ce&&ge){let se=Le(ie[0]);t.texStorage2D(i.TEXTURE_2D,Pe,C,se.width,se.height)}for(let se=0,He=ie.length;se<He;se++)J=ie[se],ce?Ae&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,de,be,J):t.texImage2D(i.TEXTURE_2D,se,C,de,be,J);x.generateMipmaps=!1}else if(ce){if(ge){let se=Le(j);t.texStorage2D(i.TEXTURE_2D,Pe,C,se.width,se.height)}Ae&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,de,be,j)}else t.texImage2D(i.TEXTURE_2D,0,C,de,be,j);B(x)&&x.mipmapsAutoUpdate===!0&&w(te),fe.__version=ue.version,x.onUpdate&&x.onUpdate(x)}_.__version=x.version}function ht(_,x,P){if(x.image.length!==6)return;let te=qe(_,x),$=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,_.__webglTexture,i.TEXTURE0+P);let ue=n.get($);if($.version!==ue.__version||te===!0){t.activeTexture(i.TEXTURE0+P);let fe=$e.getPrimaries($e.workingColorSpace),K=x.colorSpace===ni?null:$e.getPrimaries(x.colorSpace),j=x.colorSpace===ni||fe===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let de=x.isCompressedTexture||x.image[0].isCompressedTexture,be=x.image[0]&&x.image[0].isDataTexture,C=[];for(let xe=0;xe<6;xe++)!de&&!be?C[xe]=E(x.image[xe],!0,s.maxCubemapSize):C[xe]=be?x.image[xe].image:x.image[xe],C[xe]=De(x,C[xe]);let J=C[0],ie=r.convert(x.format,x.colorSpace),ce=r.convert(x.type),ge=v(x.internalFormat,ie,ce,x.normalized,x.colorSpace),Ae=x.isVideoTexture!==!0,Pe=ue.__version===void 0||te===!0,se=$.dataReady,He=y(x,J);ke(i.TEXTURE_CUBE_MAP,x);let Re;if(x.isDepthTexture){if(ge=f(x.format===Un,x.type),Pe)if(Ae)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ge,J.width,J.height);else for(let xe=0;xe<6;xe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ge,J.width,J.height,0,ie,ce,null)}else if(de){Ae&&Pe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,He,ge,J.width,J.height);for(let xe=0;xe<6;xe++){Re=C[xe].mipmaps;for(let Ve=0;Ve<Re.length;Ve++){let Et=Re[Ve];x.format!==yn?ie!==null?Ae?se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ve,0,0,Et.width,Et.height,ie,Et.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ve,ge,Et.width,Et.height,0,Et.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ae?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ve,0,0,Et.width,Et.height,ie,ce,Et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ve,ge,Et.width,Et.height,0,ie,ce,Et.data)}}}else{if(Re=x.mipmaps,Ae&&Pe){Re.length>0&&He++;let xe=Le(C[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,He,ge,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(be){Ae?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,C[xe].width,C[xe].height,ie,ce,C[xe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ge,C[xe].width,C[xe].height,0,ie,ce,C[xe].data);for(let Ve=0;Ve<Re.length;Ve++){let dn=Re[Ve].image[xe].image;Ae?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ve+1,0,0,dn.width,dn.height,ie,ce,dn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ve+1,ge,dn.width,dn.height,0,ie,ce,dn.data)}}else{Ae?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,ie,ce,C[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ge,ie,ce,C[xe]);for(let Ve=0;Ve<Re.length;Ve++){let Et=Re[Ve];Ae?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ve+1,0,0,ie,ce,Et.image[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ve+1,ge,ie,ce,Et.image[xe])}}}B(x)&&x.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),ue.__version=$.version,x.onUpdate&&x.onUpdate(x)}_.__version=x.version}function ze(_,x,P,te,$,ue){let fe=r.convert(P.format,P.colorSpace),K=r.convert(P.type),j=v(P.internalFormat,fe,K,P.normalized,P.colorSpace),de=n.get(x),be=n.get(P);if(be.__renderTarget=x,!de.__hasExternalTextures){let C=Math.max(1,x.width>>ue),J=Math.max(1,x.height>>ue);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?t.texImage3D($,ue,j,C,J,x.depth,0,fe,K,null):t.texImage2D($,ue,j,C,J,0,fe,K,null)}t.bindFramebuffer(i.FRAMEBUFFER,_),le(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,$,be.__webglTexture,0,ot(x)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,$,be.__webglTexture,ue),t.bindFramebuffer(i.FRAMEBUFFER,null)}function It(_,x,P){if(i.bindRenderbuffer(i.RENDERBUFFER,_),x.depthBuffer){let te=x.depthTexture,$=te&&te.isDepthTexture?te.type:null,ue=f(x.stencilBuffer,$),fe=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;le(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot(x),ue,x.width,x.height):P?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot(x),ue,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ue,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,_)}else{let te=x.textures;for(let $=0;$<te.length;$++){let ue=te[$],fe=r.convert(ue.format,ue.colorSpace),K=r.convert(ue.type),j=v(ue.internalFormat,fe,K,ue.normalized,ue.colorSpace);le(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot(x),j,x.width,x.height):P?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot(x),j,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,j,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function st(_,x,P){let te=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,_),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=n.get(x.depthTexture);$.__renderTarget=x;let ue=te?x.depthTexture.image[0]:x.depthTexture.image;(!$.__webglTexture||ue.width!==x.width||ue.height!==x.height)&&(ue.width=x.width,ue.height=x.height,x.depthTexture.needsUpdate=!0),te?ne(x.depthTexture,0):ae(x.depthTexture,0);let fe=$.__webglTexture,K=ot(x),j=te?i.TEXTURE_CUBE_MAP_POSITIVE_X+P:i.TEXTURE_2D,de=x.depthTexture.format===Un?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Bn)le(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,j,fe,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,de,j,fe,0);else if(x.depthTexture.format===Un)le(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,j,fe,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,de,j,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function gt(_){let x=n.get(_),P=_.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==_.depthTexture){let te=_.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),te){let $=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,te.removeEventListener("dispose",$)};te.addEventListener("dispose",$),x.__depthDisposeCallback=$}x.__boundDepthTexture=te}if(_.depthTexture&&!x.__autoAllocateDepthBuffer)if(P)for(let te=0;te<6;te++)st(x.__webglFramebuffer[te],_,te);else _.texture.mipmaps.length>0?st(x.__webglFramebuffer[0],_,0):st(x.__webglFramebuffer,_,0);else if(P){x.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[te]),x.__webglDepthbuffer[te]===void 0)x.__webglDepthbuffer[te]=i.createRenderbuffer(),It(x.__webglDepthbuffer[te],_,!1);else{let $=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=x.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,ue)}}else if(_.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),It(x.__webglDepthbuffer,_,!1);else{let $=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,ue)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Nt(_,x,P){let te=n.get(_);x!==void 0&&ze(te.__webglFramebuffer,_,_.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),P!==void 0&&gt(_)}function Te(_){let x=_.texture,P=n.get(_),te=n.get(x);_.addEventListener("dispose",z),R(_);let $=_.textures,ue=_.isWebGLCubeRenderTarget===!0,fe=$.length>1;if(fe||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=x.version,a.memory.textures++),ue){P.__webglFramebuffer=[];for(let K=0;K<6;K++)if(x.mipmaps.length>0){P.__webglFramebuffer[K]=[];for(let j=0;j<x.mipmaps.length;j++)P.__webglFramebuffer[K][j]=i.createFramebuffer()}else P.__webglFramebuffer[K]=i.createFramebuffer()}else{if(x.mipmaps.length>0){P.__webglFramebuffer=[];for(let K=0;K<x.mipmaps.length;K++)P.__webglFramebuffer[K]=i.createFramebuffer()}else P.__webglFramebuffer=i.createFramebuffer();if(fe)for(let K=0,j=$.length;K<j;K++){let de=n.get($[K]);de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture(),a.memory.textures++)}if(_.samples>0&&le(_)===!1){P.__webglMultisampledFramebuffer=i.createFramebuffer(),P.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let K=0;K<$.length;K++){let j=$[K];P.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,P.__webglColorRenderbuffer[K]);let de=r.convert(j.format,j.colorSpace),be=r.convert(j.type),C=v(j.internalFormat,de,be,j.normalized,j.colorSpace,_.isXRRenderTarget===!0),J=ot(_);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,C,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,P.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),_.depthBuffer&&(P.__webglDepthRenderbuffer=i.createRenderbuffer(),It(P.__webglDepthRenderbuffer,_,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ue){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),ke(i.TEXTURE_CUBE_MAP,x);for(let K=0;K<6;K++)if(x.mipmaps.length>0)for(let j=0;j<x.mipmaps.length;j++)ze(P.__webglFramebuffer[K][j],_,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,j);else ze(P.__webglFramebuffer[K],_,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);B(x)?w(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let K=0,j=$.length;K<j;K++){let de=$[K],be=n.get(de),C=i.TEXTURE_2D;(_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(C=_.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(C,be.__webglTexture),ke(C,de),ze(P.__webglFramebuffer,_,de,i.COLOR_ATTACHMENT0+K,C,0),B(de)&&w(C)}t.unbindTexture()}else{let K=i.TEXTURE_2D;if((_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(K=_.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,te.__webglTexture),ke(K,x),x.mipmaps.length>0)for(let j=0;j<x.mipmaps.length;j++)ze(P.__webglFramebuffer[j],_,x,i.COLOR_ATTACHMENT0,K,j);else ze(P.__webglFramebuffer,_,x,i.COLOR_ATTACHMENT0,K,0);B(x)?w(K):x.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}_.depthBuffer&&gt(_)}function I(_){let x=_.textures;for(let P=0,te=x.length;P<te;P++){let $=x[P];if(B($)&&$.mipmapsAutoUpdate===!0){let ue=b(_),fe=n.get($).__webglTexture;t.bindTexture(ue,fe),w(ue),t.unbindTexture()}}}let Mt=[];function je(_){if(_.samples>0){if(le(_)===!1){let x=_.textures,P=_.width,te=_.height,$=i.COLOR_BUFFER_BIT,ue=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=n.get(_),K=x.length>1;if(K)for(let de=0;de<x.length;de++)t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),_.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let de=0;de<x.length;de++){if(_.resolveDepthBuffer&&(_.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),_.stencilBuffer&&_.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,fe.__webglColorRenderbuffer[de]);let be=n.get(x[de]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,be,0)}i.blitFramebuffer(0,0,P,te,0,0,P,te,$,i.NEAREST),l===!0&&(Mt.length=0,Mt.push(i.COLOR_ATTACHMENT0+de),_.depthBuffer&&_.storeMultisampledDepthBuffer===!1&&Mt.push(ue),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Mt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let de=0;de<x.length;de++){t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,fe.__webglColorRenderbuffer[de]);let be=n.get(x[de]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,be,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(_.depthBuffer&&_.storeMultisampledDepthBuffer===!1&&l){let x=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function ot(_){return Math.min(s.maxSamples,_.samples)}function le(_){let x=n.get(_);return _.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function ct(_){let x=a.render.frame;u.get(_)!==x&&(u.set(_,x),_.update())}function De(_,x){let P=_.colorSpace,te=_.format,$=_.type;return _.isCompressedTexture===!0||_.isVideoTexture===!0||P!==qs&&P!==ni&&($e.getTransfer(P)===lt?(te!==yn||$!==Kt)&&Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ue("WebGLTextures: Unsupported texture color space:",P)),x}function Le(_){return typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement?(c.width=_.naturalWidth||_.width,c.height=_.naturalHeight||_.height):typeof VideoFrame<"u"&&_ instanceof VideoFrame?(c.width=_.displayWidth,c.height=_.displayHeight):(c.width=_.width,c.height=_.height),c}this.allocateTextureUnit=re,this.resetTextureUnits=Y,this.getTextureUnits=he,this.setTextureUnits=_e,this.setTexture2D=ae,this.setTexture2DArray=oe,this.setTexture3D=Me,this.setTextureCube=ne,this.rebindTextures=Nt,this.setupRenderTarget=Te,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=je,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=ze,this.useMultisampledRTT=le,this.dispose=V}function QA(i,e){function t(n,s=ni){let r,a=$e.getTransfer(s);if(n===Kt)return i.UNSIGNED_BYTE;if(n===Qa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===za)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ql)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ql)return i.BYTE;if(n===zl)return i.SHORT;if(n===Cs)return i.UNSIGNED_SHORT;if(n===Wa)return i.INT;if(n===xn)return i.UNSIGNED_INT;if(n===rn)return i.FLOAT;if(n===Mn)return i.HALF_FLOAT;if(n===Vl)return i.ALPHA;if(n===Yl)return i.RGB;if(n===yn)return i.RGBA;if(n===Bn)return i.DEPTH_COMPONENT;if(n===Un)return i.DEPTH_STENCIL;if(n===Ha)return i.RED;if(n===qa)return i.RED_INTEGER;if(n===xi)return i.RG;if(n===Va)return i.RG_INTEGER;if(n===Ya)return i.RGBA_INTEGER;if(n===pr||n===mr||n===gr||n===Ar)if(a===lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===pr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===pr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===gr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ar)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ja||n===Ka||n===ja||n===Xa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ja)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ka)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ja)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$a||n===eo||n===to||n===no||n===io||n===xr||n===so)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$a||n===eo)return a===lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===to)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===no)return r.COMPRESSED_R11_EAC;if(n===io)return r.COMPRESSED_SIGNED_R11_EAC;if(n===xr)return r.COMPRESSED_RG11_EAC;if(n===so)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ro||n===ao||n===oo||n===lo||n===co||n===ho||n===uo||n===fo||n===po||n===mo||n===go||n===Ao||n===xo||n===Mo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ro)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ao)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===lo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===co)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ho)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===uo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===po)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===mo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===go)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ao)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Mo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===yo||n===_o||n===vo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===yo)return a===lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_o)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===So||n===Eo||n===Mr||n===wo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===So)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Eo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Mr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var zA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,HA=`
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

}`,fc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new sr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ln({vertexShader:zA,fragmentShader:HA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Jt(new rr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pc=class extends Tn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,g=null,A=null,S=typeof XRWebGLBinding<"u",m=new fc,p={},E=t.getContextAttributes(),B=null,w=null,b=[],v=[],f=new Ze,y=null,R=null,T=new Rt;T.viewport=new ft;let N=new Rt;N.viewport=new ft;let z=[T,N],L=new ka,W=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let ae=b[k];return ae===void 0&&(ae=new vs,b[k]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(k){let ae=b[k];return ae===void 0&&(ae=new vs,b[k]=ae),ae.getGripSpace()},this.getHand=function(k){let ae=b[k];return ae===void 0&&(ae=new vs,b[k]=ae),ae.getHandSpace()};function U(k){let ae=v.indexOf(k.inputSource);if(ae===-1)return;let oe=b[ae];oe!==void 0&&(oe.update(k.inputSource,k.frame,c||a),oe.dispatchEvent({type:k.type,data:k.inputSource}))}function F(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",q);for(let k=0;k<b.length;k++){let ae=v[k];ae!==null&&(v[k]=null,b[k].disconnect(ae))}W=null,V=null,m.reset();for(let k in p)delete p[k];if(e.setRenderTarget(B),g=null,h=null,d=null,s=null,w=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(f.width,f.height,!1),R!==null){let k=R.camera;k.fov=R.fov,k.zoom=R.zoom,k.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&Oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){o=k,n.isPresenting===!0&&Oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return h!==null?h:g},this.getBinding=function(){return d===null&&S&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return A},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(B=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",F),s.addEventListener("inputsourceschange",q),E.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(f),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,Me=null,ne=null;E.depth&&(ne=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=E.stencil?Un:Bn,Me=E.stencil?Qi:xn);let Ee={colorFormat:t.RGBA8,depthFormat:ne,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Ee),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),w=new nn(h.textureWidth,h.textureHeight,{format:yn,type:Kt,depthTexture:new $n(h.textureWidth,h.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let oe={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),w=new nn(g.framebufferWidth,g.framebufferHeight,{format:yn,type:Kt,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),re.setContext(s),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q(k){for(let ae=0;ae<k.removed.length;ae++){let oe=k.removed[ae],Me=v.indexOf(oe);Me>=0&&(v[Me]=null,b[Me].disconnect(oe))}for(let ae=0;ae<k.added.length;ae++){let oe=k.added[ae],Me=v.indexOf(oe);if(Me===-1){for(let Ee=0;Ee<b.length;Ee++)if(Ee>=v.length){v.push(oe),Me=Ee;break}else if(v[Ee]===null){v[Ee]=oe,Me=Ee;break}if(Me===-1)break}let ne=b[Me];ne&&ne.connect(oe)}}function Q(k,ae){ae===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(ae.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let ae=k.near,oe=k.far;m.texture!==null&&(m.depthNear>0&&(ae=m.depthNear),m.depthFar>0&&(oe=m.depthFar)),L.near=N.near=T.near=ae,L.far=N.far=T.far=oe,(W!==L.near||V!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),W=L.near,V=L.far),L.layers.mask=k.layers.mask|6,T.layers.mask=L.layers.mask&-5,N.layers.mask=L.layers.mask&-3;let Me=k.parent,ne=L.cameras;Q(L,Me);for(let Ee=0;Ee<ne.length;Ee++)Q(ne[Ee],Me);L.projectionMatrix.copy(T.projectionMatrix),L.projectionMatrixInverse.copy(T.projectionMatrixInverse),R===null&&k.isPerspectiveCamera&&(R={camera:k,fov:k.fov,zoom:k.zoom}),Y(k,L,Me)};function Y(k,ae,oe){oe===null?k.matrix.copy(ae.matrixWorld):(k.matrix.copy(oe.matrixWorld),k.matrix.invert(),k.matrix.multiply(ae.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(ae.projectionMatrix),k.projectionMatrixInverse.copy(ae.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=ya*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&g===null))return l},this.setFoveation=function(k){l=k,h!==null&&(h.fixedFoveation=k),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=k)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(k){return p[k]};let he=null;function _e(k,ae){if(u=ae.getViewerPose(c||a),A=ae,u!==null){let oe=u.views;g!==null&&(e.setRenderTargetFramebuffer(w,g.framebuffer),e.setRenderTarget(w));let Me=!1;oe.length!==L.cameras.length&&(L.cameras.length=0,Me=!0);for(let Se=0;Se<oe.length;Se++){let ke=oe[Se],qe=null;if(g!==null)qe=g.getViewport(ke);else{let nt=d.getViewSubImage(h,ke);qe=nt.viewport,Se===0&&(e.setRenderTargetTextures(w,nt.colorTexture,nt.depthStencilTexture),e.setRenderTarget(w))}let Fe=z[Se];Fe===void 0&&(Fe=new Rt,Fe.layers.enable(Se),Fe.viewport=new ft,z[Se]=Fe),Fe.matrix.fromArray(ke.transform.matrix),Fe.matrix.decompose(Fe.position,Fe.quaternion,Fe.scale),Fe.projectionMatrix.fromArray(ke.projectionMatrix),Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert(),Fe.viewport.set(qe.x,qe.y,qe.width,qe.height),Se===0&&(L.matrix.copy(Fe.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Me===!0&&L.cameras.push(Fe)}let ne=s.enabledFeatures;if(ne&&ne.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){d=n.getBinding();let Se=d.getDepthInformation(oe[0]);Se&&Se.isValid&&Se.texture&&m.init(Se,s.renderState)}if(ne&&ne.includes("camera-access")&&S){e.state.unbindTexture(),d=n.getBinding();for(let Se=0;Se<oe.length;Se++){let ke=oe[Se].camera;if(ke){let qe=p[ke];qe||(qe=new sr,p[ke]=qe);let Fe=d.getCameraImage(ke);qe.sourceTexture=Fe}}}}for(let oe=0;oe<b.length;oe++){let Me=v[oe],ne=b[oe];Me!==null&&ne!==void 0&&ne.update(Me,ae,c||a)}he&&he(k,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),A=null}let re=new Ru;re.setAnimationLoop(_e),this.setAnimationLoop=function(k){he=k},this.dispose=function(){}}},qA=new at,Wu=new We;Wu.set(-1,0,0,0,1,0,0,0,1);function VA(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,ec(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,E,B,w){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&g(m,p,w)):p.isMeshMatcapMaterial?(r(m,p),A(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),S(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,E,B):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Vt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Vt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let E=e.get(p),B=E.envMap,w=E.envMapRotation;B&&(m.envMap.value=B,m.envMapRotation.value.setFromMatrix4(qA.makeRotationFromEuler(w)).transpose(),B.isCubeTexture&&B.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Wu),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,E,B){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*E,m.scale.value=B*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function g(m,p,E){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Vt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function A(m,p){p.matcap&&(m.matcap.value=p.matcap)}function S(m,p){let E=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function YA(i,e,t,n){let s={},r={};function a(E,B){let w=B.program;n.uniformBlockBinding(E,w,s[E.id])}function o(E,B){let w=s[E.id];w===void 0&&(A(E),w=l(E),s[E.id]=w,E.addEventListener("dispose",m));let b=B.program;n.updateUBOMapping(E,b);let v=e.render.frame;r[E.id]!==v&&(c(E),r[E.id]=v)}function l(E){let B=i.createBuffer(),w=E.__size,b=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,B),i.bufferData(i.UNIFORM_BUFFER,w,b),i.bindBuffer(i.UNIFORM_BUFFER,null),B}function c(E){let B=s[E.id],w=E.uniforms,b=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,B);for(let v=0,f=w.length;v<f;v++){let y=w[v];if(Array.isArray(y))for(let R=0,T=y.length;R<T;R++)u(y[R],v,R,b);else u(y,v,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(E,B,w,b){if(h(E,B,w,b)===!0){let v=E.__offset,f=E.value;if(Array.isArray(f)){let y=0;for(let R=0;R<f.length;R++){let T=f[R],N=S(T,!0);d(T,E.__data,y),y+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(f,E.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,E.__data)}}function d(E,B,w){typeof E=="number"||typeof E=="boolean"?B[w]=E:E.isMatrix3?(B[w]=E.elements[0],B[w+1]=E.elements[1],B[w+2]=E.elements[2],B[w+3]=0,B[w+4]=E.elements[3],B[w+5]=E.elements[4],B[w+6]=E.elements[5],B[w+7]=0,B[w+8]=E.elements[6],B[w+9]=E.elements[7],B[w+10]=E.elements[8],B[w+11]=0):ArrayBuffer.isView(E)?B.set(E.subarray(0,B.length-w),w):E.toArray(B,w)}function h(E,B,w,b){let v=E.value,f=B+"_"+w;if(Array.isArray(v)){b[f]===void 0&&(b[f]=[]);let y=b[f],R=!1;for(let T=0;T<v.length;T++)g(v[T],y,T)===!0&&(R=!0);return R}return g(v,b,f)}function g(E,B,w){if(B[w]===void 0)return typeof E=="number"||typeof E=="boolean"?B[w]=E:ArrayBuffer.isView(E)?B[w]=E.slice():B[w]=E.clone(),!0;{let b=B[w];if(typeof E=="number"||typeof E=="boolean"){if(b!==E)return B[w]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(b.equals(E)===!1)return b.copy(E),!0}}return!1}function A(E){let B=E.uniforms,w=0,b=16;for(let f=0,y=B.length;f<y;f++){let R=Array.isArray(B[f])?B[f]:[B[f]];for(let T=0,N=R.length;T<N;T++){let z=R[T],L=Array.isArray(z.value)?z.value:[z.value],W=Array.isArray(B[f])||Array.isArray(z.value),V=w;for(let F=0,q=L.length;F<q;F++){let Q=L[F],Y=S(Q,W),he=w%b,_e=he%Y.boundary,re=he+_e;w+=_e,re!==0&&b-re<Y.storage&&(w+=b-re),F===0&&(V=w),w+=Y.storage}let U=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new U((w-V)/Float32Array.BYTES_PER_ELEMENT),z.__offset=V}}let v=w%b;return v>0&&(w+=b-v),E.__size=w,E.__cache={},this}function S(E,B){let w={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(w.boundary=4,w.storage=4):E.isVector2?(w.boundary=8,w.storage=8):E.isVector3||E.isColor?(w.boundary=16,w.storage=12):E.isVector4?(w.boundary=16,w.storage=16):E.isMatrix3?(w.boundary=16,w.storage=48):E.isMatrix4?(w.boundary=16,w.storage=64):E.isTexture?Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(w.boundary=16,w.storage=E.byteLength):Oe("WebGLRenderer: Unsupported uniform value type.",E),B===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(E){let B=E.target;B.removeEventListener("dispose",m),i.deleteBuffer(s[B.id]),delete s[B.id],delete r[B.id]}function p(){for(let E in s)i.deleteBuffer(s[E]);s={},r={}}return{bind:a,update:o,dispose:p}}var JA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pn=null;function KA(){return Pn===null&&(Pn=new tr(JA,16,16,xi,Mn),Pn.name="DFG_LUT",Pn.minFilter=zt,Pn.magFilter=zt,Pn.wrapS=bn,Pn.wrapT=bn,Pn.generateMipmaps=!1,Pn.needsUpdate=!0),Pn}var Fo=class{constructor(e={}){let{canvas:t=eu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:g=Kt}=e;this.isWebGLRenderer=!0;let A;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");A=n.getContextAttributes().alpha}else A=a;let S=g,m=new Set([Ya,Va,qa]),p=new Set([Kt,xn,Cs,Qi,Qa,za]),E=new Uint32Array(4),B=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,v=null,f=[],y=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Nn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,N=!1,z=null,L=null,W=null,V=null;this._outputColorSpace=Dt;let U=0,F=0,q=null,Q=-1,Y=null,he=new ft,_e=new ft,re=null,k=new Qe(0),ae=0,oe=t.width,Me=t.height,ne=1,Ee=null,Je=null,Se=new ft(0,0,oe,Me),ke=new ft(0,0,oe,Me),qe=!1,Fe=new ui,nt=new wa,tt=!1,ht=!1,ze=new at,It=new G,st=new ft,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Nt=!1;function Te(){return q===null?ne:1}let I=n;function Mt(M,D){return t.getContext(M,D)}let je,ot,le,ct,De,Le,_,x,P,te,$,ue,fe,K,j,de,be,C,J,ie,ce,ge,Ae;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",He,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",xe,!1),I===null){let D="webgl2";if(I=Mt(D,M),I===null)throw Mt(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pe()}catch(M){throw t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Ue("WebGLRenderer: "+M.message),M}function Pe(){je=new og(I),je.init(),ce=new QA(I,je),ot=new Km(I,je,e,ce),le=new ZA(I,je),ot.reversedDepthBuffer&&h&&le.buffers.depth.setReversed(!0),L=I.createFramebuffer(),W=I.createFramebuffer(),V=I.createFramebuffer(),ct=new hg(I),De=new CA,Le=new WA(I,je,le,De,ot,ce,ct),_=new ag(T),x=new cf(I),ge=new Ym(I,x),P=new lg(I,x,ct,ge),te=new dg(I,P,x,ge,ct),C=new ug(I,ot,Le),j=new jm(De),$=new bA(T,_,je,ot,ge,j),ue=new VA(T,De),fe=new TA,K=new NA(je),be=new Vm(T,_,le,te,A,l),de=new kA(T,te,ot),Ae=new YA(I,ct,ot,le),J=new Jm(I,je,ct),ie=new cg(I,je,ct),ct.programs=$.programs,T.capabilities=ot,T.extensions=je,T.properties=De,T.renderLists=fe,T.shadowMap=de,T.state=le,T.info=ct}S!==Kt&&(R=new pg(S,t.width,t.height,o,s,r));let se=new pc(T,I);this.xr=se,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let M=je.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=je.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(M){M===void 0||M===ne||(ne=M,this.setSize(oe,Me,!1))},this.getSize=function(M){return M.set(oe,Me)},this.setSize=function(M,D,H=!0){if(se.isPresenting){Oe("WebGLRenderer: Can't change size while VR device is presenting.");return}oe=M,Me=D,t.width=Math.floor(M*ne),t.height=Math.floor(D*ne),H===!0&&(t.style.width=M+"px",t.style.height=D+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,M,D)},this.getDrawingBufferSize=function(M){return M.set(oe*ne,Me*ne).floor()},this.setDrawingBufferSize=function(M,D,H){oe=M,Me=D,ne=H,t.width=Math.floor(M*H),t.height=Math.floor(D*H),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,M,D)},this.setEffects=function(M){if(S===Kt){Ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let D=0;D<M.length;D++)if(M[D].isOutputPass===!0){Oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(he)},this.getViewport=function(M){return M.copy(Se)},this.setViewport=function(M,D,H,O){M.isVector4?Se.set(M.x,M.y,M.z,M.w):Se.set(M,D,H,O),le.viewport(he.copy(Se).multiplyScalar(Te()).round())},this.getScissor=function(M){return M.copy(ke)},this.setScissor=function(M,D,H,O){M.isVector4?ke.set(M.x,M.y,M.z,M.w):ke.set(M,D,H,O),le.scissor(_e.copy(ke).multiplyScalar(Te()).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(M){le.setScissorTest(qe=M)},this.setOpaqueSort=function(M){Ee=M},this.setTransparentSort=function(M){Je=M},this.getClearColor=function(M){return M.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(M=!0,D=!0,H=!0){let O=0;if(M){let Z=!1;if(q!==null){let pe=q.texture.format;Z=m.has(pe)}if(Z){let pe=q.texture.type,Ce=p.has(pe),me=be.getClearColor(),ve=be.getClearAlpha(),Ne=me.r,Ge=me.g,Xe=me.b;Ce?(E[0]=Ne,E[1]=Ge,E[2]=Xe,E[3]=ve,I.clearBufferuiv(I.COLOR,0,E)):(B[0]=Ne,B[1]=Ge,B[2]=Xe,B[3]=ve,I.clearBufferiv(I.COLOR,0,B))}else O|=I.COLOR_BUFFER_BIT}D&&(O|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(O|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&I.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),z=M},this.dispose=function(){t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),R!==null&&R.dispose(),be.dispose(),fe.dispose(),K.dispose(),Le.dispose(),De.dispose(),_.dispose(),te.dispose(),P.dispose(),ge.dispose(),Ae.dispose(),$.dispose(),se.dispose(),se.removeEventListener("sessionstart",Lc),se.removeEventListener("sessionend",Fc),wi.stop()};function He(M){M.preventDefault(),Js("WebGLRenderer: Context Lost."),N=!0}function Re(){Js("WebGLRenderer: Context Restored."),N=!1;let M=ct.autoReset,D=de.enabled,H=de.autoUpdate,O=de.needsUpdate,Z=de.type;Pe(),ct.autoReset=M,de.enabled=D,de.autoUpdate=H,de.needsUpdate=O,de.type=Z}function xe(M){Ue("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Ve(M){let D=M.target;D.removeEventListener("dispose",Ve),Et(D)}function Et(M){dn(M),De.remove(M)}function dn(M){let D=De.get(M).programs;D!==void 0&&(D.forEach(function(H){$.releaseProgram(H)}),(M.isShaderMaterial||M.isNodeMaterial)&&$.releaseShaderCache(M))}this.renderBufferDirect=function(M,D,H,O,Z,pe){D===null&&(D=gt);let Ce=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,me=yd(M,D,H,O,Z);le.setMaterial(O,Ce);let ve=H.index,Ne=1;if(O.wireframe===!0){if(ve=P.getWireframeAttribute(H),ve===void 0)return;Ne=2}let Ge=H.drawRange,Xe=H.attributes.position,Ie=Ge.start*Ne,Ke=(Ge.start+Ge.count)*Ne;pe!==null&&(Ie=Math.max(Ie,pe.start*Ne),Ke=Math.min(Ke,(pe.start+pe.count)*Ne)),ve!==null?(Ie=Math.max(Ie,0),Ke=Math.min(Ke,ve.count)):Xe!=null&&(Ie=Math.max(Ie,0),Ke=Math.min(Ke,Xe.count));let _t=Ke-Ie;if(_t<0||_t===1/0)return;ge.setup(Z,O,me,H,ve);let dt,ut=J;if(ve!==null&&(dt=x.get(ve),ut=ie,ut.setIndex(dt)),Z.isMesh)O.wireframe===!0?(le.setLineWidth(O.wireframeLinewidth*Te()),ut.setMode(I.LINES)):ut.setMode(I.TRIANGLES);else if(Z.isLine){let Ut=O.linewidth;Ut===void 0&&(Ut=1),le.setLineWidth(Ut*Te()),Z.isLineSegments?ut.setMode(I.LINES):Z.isLineLoop?ut.setMode(I.LINE_LOOP):ut.setMode(I.LINE_STRIP)}else Z.isPoints?ut.setMode(I.POINTS):Z.isSprite&&ut.setMode(I.TRIANGLES);if(Z.isBatchedMesh)if(je.get("WEBGL_multi_draw"))ut.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Ut=Z._multiDrawStarts,Be=Z._multiDrawCounts,Wt=Z._multiDrawCount,rt=ve?x.get(ve).bytesPerElement:1,bi=De.get(O).currentProgram.getUniforms();for(let Pt=0;Pt<Wt;Pt++)bi.setValue(I,"_gl_DrawID",Pt),ut.render(Ut[Pt]/rt,Be[Pt])}else if(Z.isInstancedMesh)ut.renderInstances(Ie,_t,Z.count);else if(H.isInstancedBufferGeometry){let Ut=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Be=Math.min(H.instanceCount,Ut);ut.renderInstances(Ie,_t,Be)}else ut.render(Ie,_t)};function Rc(M,D,H,O){z!==null&&M.isNodeMaterial&&z.setObject(O,M),tt===!0&&j.setState(M,H,!1),M.transparent===!0&&M.side===Fn&&M.forceSinglePass===!1?(M.side=Vt,M.needsUpdate=!0,Ns(M,D,O),M.side=gi,M.needsUpdate=!0,Ns(M,D,O),M.side=Fn):Ns(M,D,O)}this.compile=function(M,D,H=null){H===null&&(H=M),z!==null&&z.renderStart(M,D,H),v=K.get(H),v.init(D),y.push(v),H.traverseVisible(function(Z){Z.isLight&&Z.layers.test(D.layers)&&(v.pushLight(Z),Z.castShadow&&v.pushShadow(Z))}),M!==H&&M.traverseVisible(function(Z){Z.isLight&&Z.layers.test(D.layers)&&(v.pushLight(Z),Z.castShadow&&v.pushShadow(Z))}),v.setupLights(),z!==null&&z.updateLights(v.state.lightsArray),ht=this.localClippingEnabled,tt=j.init(this.clippingPlanes,ht),tt===!0&&j.setGlobalState(this.clippingPlanes,D),z!==null&&de.render(v.state.shadowsArray,H,D);let O=new Set;return M.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let pe=Z.material;if(pe)if(Array.isArray(pe))for(let Ce=0;Ce<pe.length;Ce++){let me=pe[Ce];Rc(me,H,D,Z),O.add(me)}else Rc(pe,H,D,Z),O.add(pe)}),v=y.pop(),z!==null&&z.renderEnd(),O},this.compileAsync=function(M,D,H=null){let O=this.compile(M,D,H);return new Promise(Z=>{function pe(){if(O.forEach(function(Ce){let ve=De.get(Ce).currentProgram;(ve===void 0||ve.isReady())&&O.delete(Ce)}),O.size===0){Z(M);return}setTimeout(pe,10)}je.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Vo=null;function xd(M){Vo&&Vo(M)}function Lc(){wi.stop()}function Fc(){wi.start()}let wi=new Ru;wi.setAnimationLoop(xd),typeof self<"u"&&wi.setContext(self),this.setAnimationLoop=function(M){Vo=M,se.setAnimationLoop(M),M===null?wi.stop():wi.start()},se.addEventListener("sessionstart",Lc),se.addEventListener("sessionend",Fc),this.render=function(M,D){if(D!==void 0&&D.isCamera!==!0){Ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;z!==null&&z.renderStart(M,D);let H=se.enabled===!0&&se.isPresenting===!0,O=R!==null&&(q===null||H)&&R.begin(T,q);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(D),D=se.getCamera()),M.isScene===!0&&M.onBeforeRender(T,M,D,q),v=K.get(M,y.length),v.init(D),v.state.textureUnits=Le.getTextureUnits(),y.push(v),ze.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?nt.setFromArrayCamera(D):Fe.setFromProjectionMatrix(ze,on,D.reversedDepth),ht=this.localClippingEnabled,tt=j.init(this.clippingPlanes,ht),b=fe.get(M,f.length),b.init(),f.push(b),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let Ce=T.xr.getDepthSensingMesh();Ce!==null&&Yo(Ce,D,-1/0,T.sortObjects)}Yo(M,D,0,T.sortObjects),b.finish(),z!==null&&z.updateLights(v.state.lightsArray),T.sortObjects===!0&&b.sort(Ee,Je),Nt=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Nt&&be.addToRenderList(b,M),this.info.autoReset===!0&&this.info.reset(),tt===!0&&j.beginShadows();let Z=v.state.shadowsArray;if(de.render(Z,M,D),tt===!0&&j.endShadows(),(O&&R.hasRenderPass())===!1){let Ce=b.opaque,me=b.transmissive;if(v.setupLights(),D.isArrayCamera){let ve=D.cameras;if(me.length>0)for(let Ne=0,Ge=ve.length;Ne<Ge;Ne++){let Xe=ve[Ne];Uc(Ce,me,M,Xe)}Nt&&be.render(M);for(let Ne=0,Ge=ve.length;Ne<Ge;Ne++){let Xe=ve[Ne];Nc(b,M,Xe,Xe.viewport)}}else me.length>0&&Uc(Ce,me,M,D),Nt&&be.render(M),Nc(b,M,D)}q!==null&&F===0&&(Le.updateMultisampleRenderTarget(q),Le.updateRenderTargetMipmap(q)),O&&R.end(T),M.isScene===!0&&M.onAfterRender(T,M,D),ge.resetDefaultState(),Q=-1,Y=null,y.pop(),y.length>0?(v=y[y.length-1],Le.setTextureUnits(v.state.textureUnits),tt===!0&&j.setGlobalState(T.clippingPlanes,v.state.camera)):v=null,f.pop(),f.length>0?b=f[f.length-1]:b=null,z!==null&&z.renderEnd()};function Yo(M,D,H,O){if(M.visible===!1)return;if(M.layers.test(D.layers)){if(M.isGroup)H=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(D);else if(M.isLight)v.pushLight(M),M.castShadow&&v.pushShadow(M);else if(M.isSprite){let Ce=D.isArrayCamera?nt:Fe;if(!M.frustumCulled||M.intersectsFrustum(Ce)){O&&st.setFromMatrixPosition(M.matrixWorld).applyMatrix4(ze);let me=te.update(M),ve=M.material;ve.visible&&b.push(M,me,ve,H,st.z,null,D)}}else if(M.isMesh||M.isLine||M.isPoints){let Ce=D.isArrayCamera?nt:Fe;if(!M.frustumCulled||M.intersectsFrustum(Ce)){let me=te.update(M),ve=M.material;if(O&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),st.copy(M.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),st.copy(me.boundingSphere.center)),st.applyMatrix4(M.matrixWorld).applyMatrix4(ze)),Array.isArray(ve)){let Ne=me.groups;for(let Ge=0,Xe=Ne.length;Ge<Xe;Ge++){let Ie=Ne[Ge],Ke=ve[Ie.materialIndex];Ke&&Ke.visible&&b.push(M,me,Ke,H,st.z,Ie,D)}}else ve.visible&&b.push(M,me,ve,H,st.z,null,D)}}}let pe=M.children;for(let Ce=0,me=pe.length;Ce<me;Ce++)Yo(pe[Ce],D,H,O)}function Nc(M,D,H,O){let{opaque:Z,transmissive:pe,transparent:Ce}=M;v.setupLightsView(H),tt===!0&&j.setGlobalState(T.clippingPlanes,H),O&&le.viewport(he.copy(O)),Z.length>0&&Dr(Z,D,H),pe.length>0&&Dr(pe,D,H),Ce.length>0&&Dr(Ce,D,H),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function Uc(M,D,H,O){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[O.id]===void 0){let Ie=je.has("EXT_color_buffer_half_float")||je.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[O.id]=new nn(1,1,{generateMipmaps:!0,type:Ie?Mn:Kt,minFilter:Wi,samples:Math.max(4,ot.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$e.workingColorSpace})}let pe=v.state.transmissionRenderTarget[O.id],Ce=O.viewport||he;pe.setSize(Ce.z*T.transmissionResolutionScale,Ce.w*T.transmissionResolutionScale);let me=T.getRenderTarget(),ve=T.getActiveCubeFace(),Ne=T.getActiveMipmapLevel();T.setRenderTarget(pe),T.getClearColor(k),ae=T.getClearAlpha(),ae<1&&T.setClearColor(16777215,.5),T.clear(),Nt&&be.render(H);let Ge=T.toneMapping;T.toneMapping=Nn;let Xe=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),v.setupLightsView(O),tt===!0&&j.setGlobalState(T.clippingPlanes,O),Dr(M,H,O),Le.updateMultisampleRenderTarget(pe),Le.updateRenderTargetMipmap(pe),je.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let Ke=0,_t=D.length;Ke<_t;Ke++){let dt=D[Ke],{object:ut,geometry:Ut,material:Be,group:Wt}=dt;if(Be.side===Fn&&ut.layers.test(O.layers)){let rt=Be.side;Be.side=Vt,Be.needsUpdate=!0,Pc(ut,H,O,Ut,Be,Wt),Be.side=rt,Be.needsUpdate=!0,Ie=!0}}Ie===!0&&(Le.updateMultisampleRenderTarget(pe),Le.updateRenderTargetMipmap(pe))}T.setRenderTarget(me,ve,Ne),T.setClearColor(k,ae),Xe!==void 0&&(O.viewport=Xe),T.toneMapping=Ge}function Dr(M,D,H){let O=D.isScene===!0?D.overrideMaterial:null;for(let Z=0,pe=M.length;Z<pe;Z++){let Ce=M[Z],{object:me,geometry:ve,group:Ne}=Ce,Ge=Ce.material;Ge.allowOverride===!0&&O!==null&&(Ge=O),me.layers.test(H.layers)&&Pc(me,D,H,ve,Ge,Ne)}}function Pc(M,D,H,O,Z,pe){z!==null&&Z.isNodeMaterial&&z.setObject(M,Z),M.onBeforeRender(T,D,H,O,Z,pe),M.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),Z.onBeforeRender(T,D,H,O,M,pe),Z.transparent===!0&&Z.side===Fn&&Z.forceSinglePass===!1?(Z.side=Vt,Z.needsUpdate=!0,T.renderBufferDirect(H,D,O,Z,M,pe),Z.side=gi,Z.needsUpdate=!0,T.renderBufferDirect(H,D,O,Z,M,pe),Z.side=Fn):T.renderBufferDirect(H,D,O,Z,M,pe),M.onAfterRender(T,D,H,O,Z,pe)}function Gc(M){let D=0;for(let H of M)H.texture!==null&&D++;return D}function Ns(M,D,H){D.isScene!==!0&&(D=gt);let O=De.get(M),Z=v.state.lights,pe=v.state.shadowsArray,Ce=Z.state.version,me=$.getParameters(M,Z.state,pe,D,H,v.state.lightProbeGridArray),ve=$.getProgramCacheKey(me),Ne=O.programs;O.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?D.environment:null,O.fog=D.fog;let Ge=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;O.envMap=_.get(M.envMap||O.environment,Ge),O.envMapRotation=O.environment!==null&&M.envMap===null?D.environmentRotation:M.envMapRotation,Ne===void 0&&(M.addEventListener("dispose",Ve),Ne=new Map,O.programs=Ne,O.programVariants=new Map);let Xe=Ne.get(ve);if(Xe!==void 0){if(O.currentProgram===Xe&&O.lightsStateVersion===Ce)return kc(M,me),Xe}else me.uniforms=$.getUniforms(M),z!==null&&M.isNodeMaterial&&z.build(M,H,me),M.onBeforeCompile(me,T),Xe=$.acquireProgram(me,ve),Ne.set(ve,Xe),O.uniforms=me.uniforms;let Ie=O.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ie.clippingPlanes=j.uniform),kc(M,me),O.needsLights=vd(M),O.lightsStateVersion=Ce,O.needsLights&&(Ie.ambientLightColor.value=Z.state.ambient,Ie.sunLights.value=Z.state.sun,Ie.sunLightShadows.value=Z.state.sunShadow,Ie.directionalLights.value=Z.state.directional,Ie.directionalLightShadows.value=Z.state.directionalShadow,Ie.spotLights.value=Z.state.spot,Ie.spotLightShadows.value=Z.state.spotShadow,Ie.rectAreaLights.value=Z.state.rectArea,Ie.ltc_1.value=Z.state.rectAreaLTC1,Ie.ltc_2.value=Z.state.rectAreaLTC2,Ie.pointLights.value=Z.state.point,Ie.pointLightShadows.value=Z.state.pointShadow,Ie.hemisphereLights.value=Z.state.hemi,Ie.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ie.sunShadowCascade.value=Z.state.sunShadowCascade,Ie.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ie.spotLightMatrix.value=Z.state.spotLightMatrix,Ie.spotLightMap.value=Z.state.spotLightMap,Ie.pointShadowMatrix.value=Z.state.pointShadowMatrix),O.numLightProbeGrids=Gc(v.state.lightProbeGridArray),O.currentProgram=Xe,O.uniformsList=null,Xe}function Md(M,D,H,O,Z){let pe=De.get(M),Ce=pe.currentProgram.id+","+O+","+Z,me=pe.programVariants.get(Ce);return me===void 0?(me=Ns(M,D,H),pe.programVariants.set(Ce,me)):(pe.currentProgram=me,pe.uniformsList=null,pe.outputColorSpace=O,pe.toneMapping=Z),me}function Oc(M){if(M.uniformsList===null){let D=M.currentProgram.getUniforms();M.uniformsList=Ts.seqWithValue(D.seq,M.uniforms)}return M.uniformsList}function kc(M,D){let H=De.get(M);H.outputColorSpace=D.outputColorSpace,H.batching=D.batching,H.batchingColor=D.batchingColor,H.instancing=D.instancing,H.instancingColor=D.instancingColor,H.instancingMorph=D.instancingMorph,H.skinning=D.skinning,H.morphTargets=D.morphTargets,H.morphNormals=D.morphNormals,H.morphColors=D.morphColors,H.morphTargetsCount=D.morphTargetsCount,H.numClippingPlanes=D.numClippingPlanes,H.numIntersection=D.numClipIntersection,H.vertexAlphas=D.vertexAlphas,H.vertexTangents=D.vertexTangents,H.toneMapping=D.toneMapping}function yd(M,D,H,O,Z){D.isScene!==!0&&(D=gt),Le.resetTextureUnits();let pe=D.fog,Ce=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?D.environment:null,me=q===null?T.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:$e.workingColorSpace,ve=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Ne=_.get(O.envMap||Ce,ve),Ge=O.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Xe=!!H.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Ie=!!H.morphAttributes.position,Ke=!!H.morphAttributes.normal,_t=!!H.morphAttributes.color,dt=Nn;O.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(dt=T.toneMapping);let ut=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Ut=ut!==void 0?ut.length:0,Be=De.get(O),Wt=v.state.lights;if(tt===!0&&(ht===!0||M!==Y)){let pt=M===Y&&O.id===Q;j.setState(O,M,pt)}let rt=!1,bi=!1;O.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==Wt.state.version||Z.isBatchedMesh&&Be.batching===!1||!Z.isBatchedMesh&&Be.batching===!0||Z.isBatchedMesh&&Be.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Be.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Be.instancing===!1||!Z.isInstancedMesh&&Be.instancing===!0||Z.isSkinnedMesh&&Be.skinning===!1||!Z.isSkinnedMesh&&Be.skinning===!0||Z.isInstancedMesh&&Be.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Be.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Be.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Be.instancingMorph===!1&&Z.morphTexture!==null||Be.envMap!==Ne||O.fog===!0&&Be.fog!==pe||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==j.numPlanes||Be.numIntersection!==j.numIntersection)||Be.vertexAlphas!==Ge||Be.vertexTangents!==Xe||Be.morphTargets!==Ie||Be.morphNormals!==Ke||Be.morphColors!==_t||Be.morphTargetsCount!==Ut||Be.numLightProbeGrids!==Gc(v.state.lightProbeGridArray)?rt=!0:(Be.outputColorSpace!==me||Be.toneMapping!==dt)&&(bi=!0):(rt=!0,Be.__version=O.version);let Pt=Be.currentProgram;(rt===!0||bi===!0)&&(Pt=bi===!0?Md(O,D,Z,me,dt):Ns(O,D,Z),z&&O.isNodeMaterial&&z.onUpdateProgram(O,Pt,Be));let Rr=!1,si=!1,Ci=!1,it=Pt.getUniforms(),Tt=Be.uniforms;if(le.useProgram(Pt.program)&&(Rr=!0,si=!0,Ci=!0),O.id!==Q&&(Q=O.id,si=!0),Rr||Y!==M){le.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),it.setValue(I,"projectionMatrix",M.projectionMatrix),it.setValue(I,"viewMatrix",M.matrixWorldInverse);let bt=it.map.cameraPosition;bt!==void 0&&bt.setValue(I,It.setFromMatrixPosition(M.matrixWorld)),ot.logarithmicDepthBuffer&&it.setValue(I,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&it.setValue(I,"isOrthographic",M.isOrthographicCamera===!0),Y!==M&&(Y=M,si=!0,Ci=!0)}if(Be.needsLights&&(Wt.state.sunShadowMap.length>0&&it.setValue(I,"sunShadowMap",Wt.state.sunShadowMap,Le),Wt.state.directionalShadowMap.length>0&&it.setValue(I,"directionalShadowMap",Wt.state.directionalShadowMap,Le),Wt.state.spotShadowMap.length>0&&it.setValue(I,"spotShadowMap",Wt.state.spotShadowMap,Le),Wt.state.pointShadowMap.length>0&&it.setValue(I,"pointShadowMap",Wt.state.pointShadowMap,Le)),Z.isSkinnedMesh){it.setOptional(I,Z,"bindMatrix"),it.setOptional(I,Z,"bindMatrixInverse");let pt=Z.skeleton;pt&&(pt.boneTexture===null&&pt.computeBoneTexture(),it.setValue(I,"boneTexture",pt.boneTexture,Le))}Z.isBatchedMesh&&(it.setOptional(I,Z,"batchingTexture"),it.setValue(I,"batchingTexture",Z._matricesTexture,Le),it.setOptional(I,Z,"batchingIdTexture"),it.setValue(I,"batchingIdTexture",Z._indirectTexture,Le),it.setOptional(I,Z,"batchingColorTexture"),Z._colorsTexture!==null&&it.setValue(I,"batchingColorTexture",Z._colorsTexture,Le));let fn=H.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&C.update(Z,H,Pt),(si||Be.receiveShadow!==Z.receiveShadow)&&(Be.receiveShadow=Z.receiveShadow,it.setValue(I,"receiveShadow",Z.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&D.environment!==null&&(Tt.envMapIntensity.value=D.environmentIntensity),Tt.dfgLUT!==void 0&&(Tt.dfgLUT.value=KA()),si){if(it.setValue(I,"toneMappingExposure",T.toneMappingExposure),Be.needsLights&&_d(Tt,Ci),pe&&O.fog===!0&&ue.refreshFogUniforms(Tt,pe),ue.refreshMaterialUniforms(Tt,O,ne,Me,v.state.transmissionRenderTarget[M.id]),Be.needsLights&&Be.numLightProbeGrids>0){let pt=w,bt=0;for(let Sn of v.state.lightProbeGridArray)Sn.texture!==null&&(pt.textures[bt]=Sn.texture,pt.min[bt]=Sn.boundingBox.min,pt.max[bt]=Sn.boundingBox.max,pt.resolution[bt]=Sn.resolution,pt.intensity[bt]=Sn.intensity,bt++);for(let Sn in pt)pt[Sn].length=bt;Tt.probesSH.value=pt.textures,Tt.probesMin.value=pt.min,Tt.probesMax.value=pt.max,Tt.probesResolution.value=pt.resolution,Tt.probesIntensity.value=pt.intensity}Ts.upload(I,Oc(Be),Tt,Le)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(Ts.upload(I,Oc(Be),Tt,Le),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&it.setValue(I,"center",Z.center),it.setValue(I,"modelViewMatrix",Z.modelViewMatrix),it.setValue(I,"normalMatrix",Z.normalMatrix),it.setValue(I,"modelMatrix",Z.matrixWorld),O.uniformsGroups!==void 0){let pt=O.uniformsGroups;for(let bt=0,Sn=pt.length;bt<Sn;bt++){let Wc=pt[bt];Ae.update(Wc,Pt),Ae.bind(Wc,Pt)}}return Pt}function _d(M,D){M.ambientLightColor.needsUpdate=D,M.sunLights.needsUpdate=D,M.sunLightShadows.needsUpdate=D,M.directionalLights.needsUpdate=D,M.directionalLightShadows.needsUpdate=D,M.pointLights.needsUpdate=D,M.pointLightShadows.needsUpdate=D,M.spotLights.needsUpdate=D,M.spotLightShadows.needsUpdate=D,M.rectAreaLights.needsUpdate=D,M.hemisphereLights.needsUpdate=D}function vd(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(M,D,H){let O=De.get(M);O.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),De.get(M.texture).__webglTexture=D,De.get(M.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:H,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,D){let H=De.get(M);H.__webglFramebuffer=D,H.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(M,D=0,H=0){q=M,U=D,F=H;let O=null,Z=!1,pe=!1;if(M){let me=De.get(M);if(me.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(I.FRAMEBUFFER,me.__webglFramebuffer),he.copy(M.viewport),_e.copy(M.scissor),re=M.scissorTest,le.viewport(he),le.scissor(_e),le.setScissorTest(re),Q=-1;return}else if(me.__webglFramebuffer===void 0)Le.setupRenderTarget(M);else if(me.__hasExternalTextures)Le.rebindTextures(M,De.get(M.texture).__webglTexture,De.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Ge=M.depthTexture;if(me.__boundDepthTexture!==Ge){if(Ge!==null&&De.has(Ge)&&(M.width!==Ge.image.width||M.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Le.setupDepthRenderbuffer(M)}}let ve=M.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(pe=!0);let Ne=De.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ne[D])?O=Ne[D][H]:O=Ne[D],Z=!0):M.samples>0&&Le.useMultisampledRTT(M)===!1?O=De.get(M).__webglMultisampledFramebuffer:Array.isArray(Ne)?O=Ne[H]:O=Ne,he.copy(M.viewport),_e.copy(M.scissor),re=M.scissorTest}else he.copy(Se).multiplyScalar(ne).round(),_e.copy(ke).multiplyScalar(ne).round(),re=qe;if(H!==0&&(O=L),le.bindFramebuffer(I.FRAMEBUFFER,O)&&le.drawBuffers(M,O),le.viewport(he),le.scissor(_e),le.setScissorTest(re),Z){let me=De.get(M.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+D,me.__webglTexture,H)}else if(pe){let me=D;for(let ve=0;ve<M.textures.length;ve++){let Ne=De.get(M.textures[ve]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+ve,Ne.__webglTexture,H,me)}}else if(M!==null&&H!==0){let me=De.get(M.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,me.__webglTexture,H)}Q=-1};function Zc(M){let D=De.get(M);return(D.__readFormat!==M.format||D.__readType!==M.type)&&(D.__readFormat=M.format,D.__readType=M.type,D.__formatReadable=ot.textureFormatReadable(M.format),D.__typeReadable=ot.textureTypeReadable(M.type)),D}this.readRenderTargetPixels=function(M,D,H,O,Z,pe,Ce,me=0){if(!(M&&M.isWebGLRenderTarget)){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=De.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ce!==void 0&&(ve=ve[Ce]),Array.isArray(ve)&&(ve=ve[0]),ve){let Ne=le.getBoundFramebuffer(I.READ_FRAMEBUFFER);le.bindFramebuffer(I.READ_FRAMEBUFFER,ve);try{let Ge=M.textures[me],Xe=Ge.format,Ie=Ge.type;M.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+me);let Ke=Zc(Ge);if(Ke.__formatReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ke.__typeReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=M.width-O&&H>=0&&H<=M.height-Z&&I.readPixels(D,H,O,Z,ce.convert(Xe),ce.convert(Ie),pe)}finally{le.bindFramebuffer(I.READ_FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(M,D,H,O,Z,pe,Ce,me=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=De.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ce!==void 0&&(ve=ve[Ce]),Array.isArray(ve)&&(ve=ve[0]),ve)if(D>=0&&D<=M.width-O&&H>=0&&H<=M.height-Z){let Ne=le.getBoundFramebuffer(I.READ_FRAMEBUFFER);le.bindFramebuffer(I.READ_FRAMEBUFFER,ve);let Ge=M.textures[me],Xe=Ge.format,Ie=Ge.type;M.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+me);let Ke=Zc(Ge);if(Ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _t=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,_t),I.bufferData(I.PIXEL_PACK_BUFFER,pe.byteLength,I.STREAM_READ),I.readPixels(D,H,O,Z,ce.convert(Xe),ce.convert(Ie),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),le.bindFramebuffer(I.READ_FRAMEBUFFER,Ne);let dt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await nu(I,dt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,_t),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,pe),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(_t),I.deleteSync(dt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,D=null,H=0){let O=Math.pow(2,-H),Z=Math.floor(M.image.width*O),pe=Math.floor(M.image.height*O),Ce=D!==null?D.x:0,me=D!==null?D.y:0;Le.setTexture2D(M,0),le.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,H,0,0,Ce,me,Z,pe),le.unbindTexture()},this.copyTextureToTexture=function(M,D,H=null,O=null,Z=0,pe=0){let Ce,me,ve,Ne,Ge,Xe,Ie,Ke,_t,dt=M.isCompressedTexture?M.mipmaps[pe]:M.image;if(H!==null)Ce=H.max.x-H.min.x,me=H.max.y-H.min.y,ve=H.isBox3?H.max.z-H.min.z:1,Ne=H.min.x,Ge=H.min.y,Xe=H.isBox3?H.min.z:0;else{let it=Math.pow(2,-Z);Ce=Math.floor(M.width*it),me=Math.floor(M.height*it),M.isDataArrayTexture?ve=dt.depth:M.isData3DTexture?ve=Math.floor(dt.depth*it):ve=1,Ne=0,Ge=0,Xe=0}O!==null?(Ie=O.x,Ke=O.y,_t=O.z):(Ie=0,Ke=0,_t=0);let ut=ce.convert(D.format),Ut=ce.convert(D.type),Be;D.isData3DTexture?(Le.setTexture3D(D,0),Be=I.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Le.setTexture2DArray(D,0),Be=I.TEXTURE_2D_ARRAY):(Le.setTexture2D(D,0),Be=I.TEXTURE_2D),le.activeTexture(I.TEXTURE0),le.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,D.flipY),le.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),le.pixelStorei(I.UNPACK_ALIGNMENT,D.unpackAlignment);let Wt=le.getParameter(I.UNPACK_ROW_LENGTH),rt=le.getParameter(I.UNPACK_IMAGE_HEIGHT),bi=le.getParameter(I.UNPACK_SKIP_PIXELS),Pt=le.getParameter(I.UNPACK_SKIP_ROWS),Rr=le.getParameter(I.UNPACK_SKIP_IMAGES);le.pixelStorei(I.UNPACK_ROW_LENGTH,dt.width),le.pixelStorei(I.UNPACK_IMAGE_HEIGHT,dt.height),le.pixelStorei(I.UNPACK_SKIP_PIXELS,Ne),le.pixelStorei(I.UNPACK_SKIP_ROWS,Ge),le.pixelStorei(I.UNPACK_SKIP_IMAGES,Xe);let si=M.isDataArrayTexture||M.isData3DTexture,Ci=D.isDataArrayTexture||D.isData3DTexture;if(M.isDepthTexture){let it=De.get(M),Tt=De.get(D),fn=De.get(it.__renderTarget),pt=De.get(Tt.__renderTarget);le.bindFramebuffer(I.READ_FRAMEBUFFER,fn.__webglFramebuffer),le.bindFramebuffer(I.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let bt=0;bt<ve;bt++)si&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,De.get(M).__webglTexture,Z,Xe+bt),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,De.get(D).__webglTexture,pe,_t+bt)),I.blitFramebuffer(Ne,Ge,Ne+Ce,Ge+me,Ie,Ke,Ie+Ce,Ke+me,I.DEPTH_BUFFER_BIT,I.NEAREST);le.bindFramebuffer(I.READ_FRAMEBUFFER,null),le.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(Z!==0||M.isRenderTargetTexture||De.has(M)){let it=De.get(M),Tt=De.get(D);le.bindFramebuffer(I.READ_FRAMEBUFFER,W),le.bindFramebuffer(I.DRAW_FRAMEBUFFER,V);for(let fn=0;fn<ve;fn++)si?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,it.__webglTexture,Z,Xe+fn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,it.__webglTexture,Z),Ci?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Tt.__webglTexture,pe,_t+fn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Tt.__webglTexture,pe),Z!==0?I.blitFramebuffer(Ne,Ge,Ne+Ce,Ge+me,Ie,Ke,Ie+Ce,Ke+me,I.COLOR_BUFFER_BIT,I.NEAREST):Ci?I.copyTexSubImage3D(Be,pe,Ie,Ke,_t+fn,Ne,Ge,Ce,me):I.copyTexSubImage2D(Be,pe,Ie,Ke,Ne,Ge,Ce,me);le.bindFramebuffer(I.READ_FRAMEBUFFER,null),le.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Ci?M.isDataTexture||M.isData3DTexture?I.texSubImage3D(Be,pe,Ie,Ke,_t,Ce,me,ve,ut,Ut,dt.data):D.isCompressedArrayTexture?I.compressedTexSubImage3D(Be,pe,Ie,Ke,_t,dt.width,dt.height,ve,ut,dt.data):I.texSubImage3D(Be,pe,Ie,Ke,_t,Ce,me,ve,ut,Ut,dt):M.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,pe,Ie,Ke,Ce,me,ut,Ut,dt.data):M.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,pe,Ie,Ke,dt.width,dt.height,ut,dt.data):I.texSubImage2D(I.TEXTURE_2D,pe,Ie,Ke,Ce,me,ut,Ut,dt);le.pixelStorei(I.UNPACK_ROW_LENGTH,Wt),le.pixelStorei(I.UNPACK_IMAGE_HEIGHT,rt),le.pixelStorei(I.UNPACK_SKIP_PIXELS,bi),le.pixelStorei(I.UNPACK_SKIP_ROWS,Pt),le.pixelStorei(I.UNPACK_SKIP_IMAGES,Rr),pe===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&I.generateMipmap(Be),le.unbindTexture()},this.initRenderTarget=function(M){De.get(M).__webglFramebuffer===void 0&&Le.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Le.setTextureCube(M,0):M.isData3DTexture?Le.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Le.setTexture2DArray(M,0):Le.setTexture2D(M,0),le.unbindTexture()},this.resetState=function(){U=0,F=0,q=null,le.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return on}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}};var xc=matchMedia("(prefers-reduced-motion: reduce)"),Mc=0,yc=0,mc=0,gc=0,Ac=0;addEventListener("pointermove",i=>{i.pointerType==="mouse"&&(Mc=i.clientX/innerWidth*2-1,yc=i.clientY/innerHeight*2-1)},{passive:!0});function zu(i,e,t){if(window.__SCATTO||xc.matches)return;Ac||(Ac=t),mc+=(Mc-mc)*.06,gc+=(yc-gc)*.06;let n=Math.pow(1-Math.min(1,(t-Ac)/2400),3),s=i.x-e.x,r=i.y-e.y,a=i.z-e.z,o=Math.hypot(s,r,a),l=mc*.11+n*.8,c=Math.cos(l),u=Math.sin(l),d=1+n*1.1;i.set(e.x+(s*c+a*u)*d,e.y+(r-gc*.06*o+n*o*.22)*d,e.z+(a*c-s*u)*d)}function jA(){let i=[-70,120,-44,90];for(let e of document.querySelectorAll(".scena")){let t=0;for(let n of e.querySelectorAll("h1, h2")){let s=[[]];for(let r of[...n.childNodes])r.nodeName==="BR"?s.push([]):s[s.length-1].push(r);n.replaceChildren(...s.flatMap(r=>{let a=document.createElement("span");return a.className="riga",a.style.setProperty("--dx",i[t%4]+"px"),a.style.setProperty("--n",t++),a.append(...r),[a," "]}))}}}function XA(){let i=document.getElementById("corsa");if(!i||xc.matches)return;let e=!1,t=()=>{e=!1;let s=i.scrollLeft+i.clientWidth/2;for(let r of i.children){let a=Math.max(-1,Math.min(1,(r.offsetLeft+r.offsetWidth/2-s)/r.offsetWidth));r.style.setProperty("--ry",(-a*28).toFixed(2)+"deg"),r.style.setProperty("--s",(1-Math.abs(a)*.1).toFixed(3))}},n=()=>{e||(e=!0,requestAnimationFrame(t))};i.addEventListener("scroll",n,{passive:!0}),addEventListener("resize",n),new MutationObserver(n).observe(i,{childList:!0}),n()}function $A(){let i=document.getElementById("parole");if(!i||xc.matches||!matchMedia("(pointer: fine)").matches)return;let e=0,t=0;(function n(){e+=(Mc-e)*.05,t+=(yc-t)*.05,i.style.translate=`${(-e*22).toFixed(1)}px ${(-t*12).toFixed(1)}px`,requestAnimationFrame(n)})()}jA();XA();$A();var qi=(i,e=0,t=1)=>i<e?e:i>t?t:i,Hu=i=>i*i*(3-2*i),vt=(i,e,t)=>i+(e-i)*t,Lt=i=>{let e=Math.sin(i*127.1+311.7)*43758.5453;return e-Math.floor(e)},ii=(i,e,t)=>Hu(qi((i-e)/(t-e)));function qu({sezione:i,G:e,F:t,calm:n,stretto:s}){let r=[...i.querySelectorAll("[data-atto]")],a=t.idee,o=Math.round(t.regole/t.grano),l=s(),K=Math.min(1,Math.sqrt(150/a)),c=Math.round((l?10:13)/K),u=1.55*K,d=Array.from({length:a},(re,k)=>k).sort((re,k)=>Lt(re+41)-Lt(k+41)),h=new Uint8Array(a);d.forEach((re,k)=>h[re]=k<t.scartate?0:k<t.scartate+t.osservate?1:2);let nA=Math.min(t.ammesse,16),g=[[.435,.77],[.26,.47],[.61,.31],[.78,.62],[.13,.69],[.52,.54],[.35,.15],[.7,.85],[.17,.23],[.87,.38],[.43,.08],[.9,.77]];for(let e=12;e<40;e++)g.push([Lt(e+60),Lt(e+90)]);g=[...new Set(g.map(e=>Math.min(a-1,Math.floor(e[0]*a/c)*c+Math.floor(e[1]*c))))].slice(0,Math.min(28,t.in_prova+nA));let A=g.length?g[0]:Math.floor(a/2),gA=g.slice(g.length-nA),nC=Math.ceil(Math.sqrt(nA)),pA=e=>[(e%nC-(nC-1)/2)*4/nC,(Math.floor(e/nC)-(Math.ceil(nA/nC)-1)/2)*4/nC];[...h.keys()].filter(re=>h[re]===2).forEach(re=>h[re]=3),g.forEach(re=>{if(h[re]===3){h[re]=2;return}let k=h.indexOf(3);h[k]=h[re],h[re]=2});for(let re;(re=h.indexOf(3))>=0;)h[re]=1;let m=re=>(re%c-(c-1)/2)*u,p=re=>(Math.floor(re/c)-(a/c-1)/2)*u,E=re=>1.1+Lt(re+3)*2.3,B=c*u,w=null,b,v,f,y,R,T=new at,N=new Qe,z=new hn,L=new G,W=new G;function V(){w=new Ni,w.fog=new Fi(0,26,70),b=new Rt(36,1,.1,200),w.add(new Gi(14674175,658712,1.2));let re=new ei(16777215,2);re.position.set(8,18,10),w.add(re);let k=new ei(7181055,1.4);k.position.set(-18,6,-12),w.add(k);let ae=new Rn(1,1,1),oe=(Je,Se)=>{let ke=new Ui(ae,Se,Je);return ke.instanceMatrix.setUsage(Bs),ke.instanceColor=new Xn(new Float32Array(Je*3),3),ke.frustumCulled=!1,w.add(ke),ke};v=oe(a,new di({roughness:.62,metalness:.04})),f=oe(o,new Dn({fog:!0})),y=oe(260,new Dn({transparent:!0,blending:ki,depthWrite:!1}));let Me=document.createElement("canvas");Me.width=512,Me.height=80;let ne=Me.getContext("2d");ne.font="900 54px Arc, sans-serif",ne.textAlign="center",ne.textBaseline="middle",ne.fillStyle="#7ea2ff",ne.fillText("CAPITAL",256,42);let Ee=new Pi(Me);Ee.colorSpace=Dt,R=new hi(new jn({map:Ee,transparent:!0,depthTest:!1})),R.scale.set(6,.94,1),w.add(R)}let U=(re,k,ae,oe,Me,ne,Ee,Je,Se,ke,qe)=>{T.compose(L.set(ae,oe,Me),z,W.set(ne,Ee,Je)),re.setMatrixAt(k,T),re.instanceColor.setXYZ(k,Se,ke,qe)},F=l?0:B/2+6.4,q=l?a/c*u/2+5.4:0,Q=l?[[[0,9,36],[0,4,0]],[[8,20,42],[0,3.6,0]],[[-8,19,40],[0,-3.4,0]],[[-6,17,36],[0,-3.6,0]],[[m(A)+3,6,p(A)+15],[m(A),1.6,p(A)]],[[1,19,43],[0,1.6,6]]]:[[[0,7,31],[0,4,0]],[[14,13,25],[-2,.6,0]],[[-15,12,24],[2,.4,0]],[[-6,16,23],[1,0,0]],[[m(A)+6,5,p(A)+14],[m(A)-2.5,1.8,p(A)]],[[8,13.4,31.5],[5,5.2,0]]],Y=(re,k)=>{let ae=Math.min(4,Math.floor(re)),oe=Hu(qi((re-ae-.15)/.7));return Q[ae][k].map((Me,ne)=>vt(Me,Q[ae+1][k][ne],oe))};function he(){let re=i.getBoundingClientRect(),k=re.height-innerHeight;return qi(-re.top/k)*5}function _e(re){let k=i.getBoundingClientRect(),ae=innerHeight;if(k.bottom<0||k.top>ae)return!1;let oe=he();if(r.forEach((Te,I)=>{let Mt=oe-I,je=I===0&&k.top>0?qi(1.2-k.top/ae*1.6):qi(1.6-Math.abs(Mt)*(s()?3.3:2.6));Te.style.opacity=je,Te.style.transform=`translate3d(${(Te.dataset.lato==="dx"?1:-1)*Mt*-5}vw,${Mt*-5}vh,0)`,Te.style.visibility=je>.01?"visible":"hidden"}),!e)return!0;w||V();let Me=n.matches?0:re,ne=ii(oe,.35,1.05),Ee=qi((oe-1.25)/.75),Je=ii(oe,2.15,2.8),Se=ii(oe,3.1,3.8),ke=ii(oe,4.1,4.8);b.aspect=e.w/e.h;let qe=Y(oe,0),Fe=Y(oe,1),nt=Math.sin(Me*18e-5)*.06;b.position.set(qe[0]*Math.cos(nt)+qe[2]*Math.sin(nt),qe[1],qe[2]*Math.cos(nt)-qe[0]*Math.sin(nt)),b.lookAt(Fe[0],Fe[1],Fe[2]),b.updateProjectionMatrix();let tt=vt(-B/2-1.5,B/2+1.5,Ee);for(let Te=0;Te<a;Te++){let I=m(Te),Mt=p(Te),up=0,lato=1.12*K,je=h[Te],ot=ii(ne,Lt(Te+7)*.5,Lt(Te+7)*.5+.5),le=E(Te)*ot,ct=.4,De=.52,Le=.98,_=.55+Lt(Te)*.3,x=je===0?ii(tt-I,0,2.6):0,P=Math.max(0,1-Math.abs(tt-I)/1.1)*(Ee>0&&Ee<1?1:0);if(je===0&&(le=vt(le,.1,x),ct=vt(ct,.26,x),De=vt(De,.06,x),Le=vt(Le,.05,x),_=vt(_,.8,x)),je===1&&(ct=vt(ct,.1,Je),De=vt(De,.24,Je),Le=vt(Le,.72,Je),le=vt(le,.7,Je),_=vt(_,.8,Je)),je===2){let te=.85+.15*Math.sin(Me*.005);ct=vt(ct,1,Se),De=vt(De,.25*te,Se),Le=vt(Le,.05,Se),le=vt(le,3.7,Se),_=vt(_,te,Se);let am=gA.indexOf(Te);if(am>=0&&ke>0){let q0=pA(am);I=vt(I,F+q0[0],ke);Mt=vt(Mt,q+q0[1],ke);up=Math.sin(ke*Math.PI)*5;lato=vt(lato,Math.min(1.5,3/nC),ke);le=vt(le,Math.min(2.6,4/nC),ke);ct=vt(ct,.75,ke);De=vt(De,.86,ke);Le=vt(Le,1.3,ke)}}else _*=vt(1,.38,Se*(1-ke*.5));_+=P*1.4,U(v,Te,I,le/2+up,Mt,lato,Math.max(.02,le),lato,ct*_,De*_,Le*_)}v.count=ne>0?a:0,v.instanceMatrix.needsUpdate=v.instanceColor.needsUpdate=!0;let ht=0;if(oe<1.15)for(let Te=0;Te<o;Te++){let I=Te%a,Mt=Me*9e-5*(.5+Lt(Te))+Lt(Te+1)*6.283,je=4+Lt(Te+2)*13,ot=ii(oe,.2+Lt(Te+5)*.45,.62+Lt(Te+5)*.45),le=vt(Math.cos(Mt)*je,m(I)+(Lt(Te+8)-.5)*.9*K,ot),ct=vt(1+Lt(Te+3)*10,Lt(Te+6)*E(I),ot),De=vt(Math.sin(Mt)*je*.8,p(I)+(Lt(Te+9)-.5)*.9*K,ot),Le=.1*(1-ii(oe,.85,1.15))+.001,_=(.3+Lt(Te+4)*.7)*(l?1:vt(.3,1,qi((le+9)/9))),x=Lt(Te+12)<.12;U(f,ht++,le,ct,De,Le,Le,Le,x?1*_:.45*_,x?.36*_:.6*_,x?.12*_:1*_)}f.count=ht,f.instanceMatrix.needsUpdate=f.instanceColor.needsUpdate=!0;let ze=0,It=a/c*u;if(Ee>0&&Ee<1)for(let Te=0;Te<9;Te++)U(y,ze++,tt,2.6,0,.05+Te*.05,6.4,It+1.4,.3/(Te+1),.1/(Te+1),.03/(Te+1));if(Se>.01)for(let Te of g){let Se1=gA.includes(Te)?Se*(1-ke):Se,k1=Math.max(.6,K)*(g.length>8?.7:1);for(let I=0;I<6;I++)U(y,ze++,m(Te),11,p(Te),(.3+I*.34)*k1,22,(.3+I*.34)*k1,.22*Se1/(I+1),.08*Se1/(I+1),.03*Se1/(I+1))};let st=ii(oe,3.9,4.6),gt=4.6,Nt=.7+.3*Math.sin(Me*.003);if(st>.01){for(let[Te,I,Mt,je]of[[0,-gt/2,gt,.09],[0,gt/2,gt,.09],[-gt/2,0,.09,gt],[gt/2,0,.09,gt]])U(y,ze++,F+Te,.06,q+I,Mt,.09,je,.3*st*Nt,.5*st*Nt,1.3*st*Nt);U(y,ze++,F,.02,q,gt,.02,gt,.03*st,.05*st,.15*st)}for(let Te=-8;Te<=8;Te++)U(y,ze++,Te*3.1,-.06,0,.03,.02,60,.05,.06,.12),U(y,ze++,0,-.06,Te*3.1,60,.02,.03,.05,.06,.12);return y.count=ze,y.instanceMatrix.needsUpdate=y.instanceColor.needsUpdate=!0,R.position.set(F,nA?4.6:1.5,q),R.material.opacity=st,R.visible=st>.01,e.renderer.render(w,b),!0}return{disegna:_e,atto:he,get visibile(){let re=i.getBoundingClientRect();return re.bottom>0&&re.top<innerHeight}}}(()=>{let i=matchMedia("(prefers-reduced-motion: reduce)").matches;for(let e of document.querySelectorAll(".linee")){let t=e.querySelector(".pista"),n=[...t.children],s=e.querySelector(".barra-linee i"),r=null,a=l=>{let c=t.scrollLeft,u=t.scrollWidth-t.clientWidth,d=n.map(g=>Math.min(u,g.offsetLeft-n[0].offsetLeft)),h=l>0?d.find(g=>g>c+8)??u:[...d].reverse().find(g=>g<c-8)??0;t.scrollTo({left:h,behavior:i?"auto":"smooth"})},o=()=>{let l=t.scrollWidth,c=t.clientWidth/l;s.style.width=c*100+"%",s.style.left=t.scrollLeft/l*100+"%"};e.querySelector("[data-lp]").addEventListener("click",()=>a(-1)),e.querySelector("[data-ln]").addEventListener("click",()=>a(1)),t.addEventListener("scroll",o,{passive:!0}),addEventListener("resize",o),document.fonts.ready.then(o),t.addEventListener("keydown",l=>{let c=l.key==="ArrowRight"?1:l.key==="ArrowLeft"?-1:0;c&&(l.preventDefault(),a(c))}),t.addEventListener("pointerdown",l=>{l.pointerType==="mouse"&&!l.target.closest("a")&&(r={x:l.clientX,l:t.scrollLeft},t.classList.add("presa"))}),addEventListener("pointermove",l=>{r&&(t.scrollLeft=r.l-(l.clientX-r.x))});for(let l of["pointerup","pointercancel"])addEventListener(l,()=>{r=null,t.classList.remove("presa")});o()}})();var On={f:["AQUBBQAFAwMUAgUHBwEDBQQDBQAFBQAIAAMAMAQABwkBAwUDAQMBAAYHAAcACAUBAwAGAAcHBwkBMAkABAUBBAUACQkAAwkFAAcAAQkECQcCBAkGAAMFAAMJBQAJBwQJAAYFCQEAAwEECQgDBwMJBQEBAQQCCQMHAQgFMQYFAwAHBwMAAQkHIQEAAQcIAwIXAAkDAAM3AwYBCAEVBQMJBwUBCAUFBQUAAQIFBQADAQACAisIBQADJQMBAQACHgIEBwcDBwMCAwYJBQIBAgUFCQIBAwUFBQMCCQcECQAGBQEFAAUFBQcABwQFKQICAwgJAAcFCTEGBQABBggDBgcCCQcFAwUEMgEJBQkHBgMHCAYCAyMDBAMGAwIEAwUABwQBBQgJFQMEBgUABwQHAgEIBQYIAwcIAgQDAQcDBQMABQkDBAkENwcJBAUGAAQHCQkJAQUHBgIDBQMBAwMFCQAHOwcGBwIJHQIsAwcJCQIHCQUBCQEFAgkBAwUHBwEJAgUDAwcJCQcuBwMBBgcHBwgGCQkJAwUCCQUFBAYEBwEHBwUJBBQIBAkCAQcDAwIHBQQBAwQEBAMJCQQHAwkFAQYEAQAJBwkbAggXAgcHBgYFAAgBAQQJAwIHAQUCAQcGAwgABAQJCAQBBQMEBAkaBRQhAwUBBggHBQcFBAcFAQgDCQMICQUGCQkCBgYACQgFAQEJBwIHCQQCAwgFAQUBMzEJBQcBBwcJBQgGCQgFAQMHBQYJBwcCVgADBQIECQUDBwcHCS4HBQMbBAEDAQEHCQM1BgIBBwYFEwcDBAIHAwkCAwMGAQcHBQkHCCUBBwQJBAUEAwMHBwEHGAUDCQgDAgMBAgMDAwEDAQUCAQkrCAkIBAQGCQYJBxYBCQYDAQcEBgkyBwYJBwAFAgcHBQYFBAgGAwgBAwcJCAcGBQcIAxcGIAQFAQEEBAMGAgMGAQIDCSoFCAkHAwcGBQkGAgIJAwkzBggIBAcFBgEIAQIIBQkHBQdhAAEJAgYHCQMBAgUJBQEBEgkBBgMDCQEDBgcJAQUDCQEHAQgBCQUCAwkDAQkBCQcHBwEDAQMDAgIHBwIBAgQFAgQFBAUHBQcBCAQJBAQ6AgEGCQUSBAYRBAgBBwMFBwUEBwkJBwQIAgMFBAIFBwMJCVoABgQCAwEHAgYDAwMIAQgCCQMEAwQDBgYBCQcEBwQDAQYGBwkBBgQBCAUEAQgHAQkFCAkIBQEBBAcHBgMHAQgFAQcCAgcGCQMyAQUGAwYHBgEBBQMJCQcFBwcJCAIFBQIDAQMFAwQHBQQCAgkDCAkDAwkBCQYCAQUGAQMCBwEDCAEGAwABAgUCAwcBBgQCUgCEiYGGg4KEh4WGhIWIg4IAh7GJiYKDh4mHhYWJg4GDgYSEiIeDgYmDhYWGgYeDiIGBh4aFg7mHg4mCiYeFgoOBhYGGhIWFiIGFiYGHiIWHhYeIhISDg4WFhYmDhYOBh4WDg4SFg4mBhYKBiYSEh4KFiISJh4OEhoeHhoW2iYGDhYmBh4WFgYODiIOBg62BgYWDkYmHhYSdgYeeidoAg4iHhIWDhomGh4mBiYGHhYOBh4WZiYOBhYGHgYOBh4OEhYeFgYiHiYaBg4OFgYOpiIWBg4GGh4GFg4eCgZOJgoSIh4SFh4OFhoOHhYWGh4eIh4KEhoOJgYGJiYWHh4KBhYWJgYSDiYSBiYaGg+8AkYiHmoWHhYmFgYGHh4O6iYGDhoODgYiBhYeCg4mJg4iGiYagiYGJ6gCGhYmFu4OFg4eJiYOCg4iJiYGDiImCiYSEiIKHg4OBhYSIiYGIhImGh4kAgYOBgYOGiIGFhYmBgoWDhoeIgYiGgYOGiYWHhYKFh4GJh4eHhIGEgYmFhYGGhImEiYeCsoGEhoKBgYOJhYODiIeDhYGFgYeDh4aDg4mJgoWFh4eDiYGDhYmpiIWHiYOJhoiEg4GDiLWJhaSGhYGJs4Wqh4eF4QCJgoSBgoaJiIOGgoGHg4mDhYSHtoKFh4WDh4eDhoGCm84Ah4iBiIeHh4mEgYOFr4WGAIOEhYmIs4WJAIiDgYGJgYmBg4iBgoWggqyIAImrg4GGg7GIm4GEhoeHgoGDgpuHgYKCgYOBg4OGiYGDq4OFhYODhoSFiYmBiYWxhoSBh4eDhIGEgYODh4WEgYGThYWFhACFhYWBiYOFiQCIgYmJgYGHnIWGhwCIg4mqg4mDh4eDgYaCAIWGiIODAIO2m4iEhYmJgYKBnoeFh4iJvYmFiZqjhoiyh4mFgYKFAIaBgoWHiQCJgYOBgYcAgYmBiYWGg4cAg4eDhgCJg4eEg4OHiIKFhYOEhYeGmYWBiaKHh4WHn4WCh4GCiYGBhYiFgomDiYOHgoeJgYcAg4WBhYODiYIAgYGCiKiFhwCFiIKGiYadAIOJhYOFg4UAhbiHg4OCgYGtnYaFh4eigYajAIKJg4UAiYWHiYOJgoKHAIOHAImBAISDiIGuiYeDh4eCg6WDh4GHiLeHh4iDg4eBAIgAhwCIgwCJggCHhoWHiYaCAIWDhwCEgYEAgYaIAIkAhomHhImJh4cAh4GDAIamAIQAhoMAhYOFgoGFhYiYAIiBAImIAIGJAA==","AwcGAAUBAAUDBQcDAgcBBgMJCAUBAQkDCAAFBwYACAcFCAAICQAEAAEFAwEyCQMHBgcABwcDAAcFAAEGAAYABwcuCAcDCAMdBgkEAQUACQUACQkAAwUIAAcBAAkCCQMJBgAJAAMDBAAHCQMCBQAGAgkBCQADAQMHMQYCCAkHCQEFCQUTLAQDAQUFAQADAQECAQEBAAMHAQABBwgDBwgxAAkEAwEHAAMDAQUFBQMHBQEBIwYDBAAFBgYjAwIAAQIABQUCBggJAgAIAwEJBwMIBwEAAwMCBgUFBwQJOgkFAQcFBQMCNwcJBwEFBQkHBwYHBwkDCTkFCAEGAAUBJQMFKQQDBQAFBwEHAAcFAgQIAQUABwkGBAUECQUHCQkJAwkIBQUHAAMGBwUyBSMDBQgDAgcJBAgCAwEGAwUECAUIAQkDCAkHAQcFAwElBwUTBgcHCQUdCQUABAQFAQUJBwMJBAkJAAcIAwIEAwEHBwkBAwIJBwQCAQQDAAQFCQEBBwMEAwIXCQAECQkGBQkDCAUBBwUHBQUFBwkBCQYEAQQFCAMAAgkJAwcDBwcJBQkEBQQDBAEGCQkIAQYJKgUEBgMJBwMGBgQCAgUFAQkDAwEECQMFCAkGAQYHBAkDAwgFCQMIAQcCAQMBAgQHAwUCAzcTBAk6AggEBgUEBwkIARkBAQMEAQkJBgIBBQQABwUGKwcHAwcBBiUAAQECBwMJBQgGAwEJAQEEAgYHBwIIMAU5BAkJBwEBAwkJHAMDCQEABAgDGgcFBwEFAgQICQEDBQcIAwQHBQUGHQkBAQkBBwkGBQEGBgUHBwIJBAABCQQzCQcHBwUHAQMHCQMJCQMIBAkFBgMBAwMDAwgBAAIEAwcbBAEDBQQHAwEHJQkDAwUDAwMFAisIBAYBBgkGBxMJCTQEBgQBBAEqAQMBBAIDBQMJCAIGBAYCCR8IBwcBAzIeBAYHAwUCARUJCQUFAwgJCAYBBQcCAwUGBQQBCQQFAwUIAgYHAQUFBwQGGwMDAWAAAgcBBwgHCBcGBAYBCSoFCQMFAwgFBggCBQcJBSIBAwQECQEGBgYIBwMJBwcHAgIDCQgDCQUDAQUBCQgHBQQFBR0FBgcDAzMFCSoDCQcEAy0vIQMGCAkjAwIFAAMFAQEDAQkCCQECBAQCBgQEAQUEBwkECAMHBwkBCAECBgkJCAkCBQkFAwYBAQUrBAUGAwcBAQUJAQcJCAcFCQMHCAkBBQMJODUJAwQFAQIDBAgFBDoHCQEHCQgHCQIIAQIDBwkFAgEIBwYBLQEHCAMDBQUDCQMBAwYIBwYBCAYFBQEVNwIDAQEFHyYDAwYdAW4AAQQEBQcBB3EAhoGCgYSJg4OwiYaDgYWFmYGFhISBiYGGh4WHgYeBg4WFhpOJhoeIiYGIhYOJiYOEpYeIiIGGibmFh4OBiYSDh4OGh4enhYiFh4eDhIUAiIWBgoiDh4mIg4WFgYODhIKHhIiFhYGDg4GGgoeHg4SFiYmHg4SHgomFiIGJiYGIhYOFiaSJhoOHg4eFhbWFg4GGp4eBhoOIlIaBgYmHiIaHiYWDh4GBhYODh4eJhYmIhaSChYKpmYmDpIOChImDgYaXiYmIpImJh4eDgYiCh4Ojg9YAh4eFhYGHh4eJgoWCg4GFiYiFh4OFiYWBhYSHhYWDg4OBh56JrayJg4aEh6iFhIeHg4SDiYaCiIWDhYOHgoeHgYOHiZuHp4mHh4OHg4aGgYaGqoOBgoaCgoGFhIODt4WDhoeFiIaGgYiGiIaFiYWHgoYAgYWDhYeFgYODh5OHh4iGiYeDhYmFhYGCiYmGs4aFiYWGgoeFh4eJg4WCh4OHhdoAiIeFh4OGgYmFg4OHg4iBiImBh4iJhYWIiIGJgoiDgYiJhYeGifAAhoeJgoeBiIeJh4eJhIWDhYmwiYOHhYmJhoGDh4WBhYOJiYWBgYKFiYOHggCBg4GBiIKDiImHhYGCsoGBg4mDg4WBhYGDhYWJqYiHiYODhYeBhYiCgoWFiYmDiYWkpImFgoeHvYeDhIODg4SDg4SIgYeDhYmHiYOEgoeIiYmJiJmCiIeJh4iCgoWJiYOIg4KBg4WEhoOJiIWBiIODhYmFhISFg4eJhYOChIKGg4WEh4iHiYODhoGGhLeDg4OIiIeDk4GEiYSBhIeDhqvmAImHg4eDgYKDhYOJhQCBh4Svg6qBhYSBiYeBm4eChYIAgYODhYGEgYeHh4iTh4IAgYmIoKyGgoiGgYWJhgCDiISBg4GJgYODhYOGhImJhbGBh4OFhIGThYGJgYOHhIiBhYGFiYeth4iJgYSHhIiIhoOEhYOHgoGJiYmIh4WFh4eBh4eGhYGBiIeJgoGzhYmFg4GBg4UAiIaJhoiHh4aJhIWIgoSGAIiBgYmJiIWHggCIg4OJhomBiIGJhrqHhIMAiJuBAJuFhYeEh4SvgYmJiIWJiIeJpYO6gYeFiIUAgYOCh4GHiIMAgYOHg4iFhYEAgYaDh4aFhIGEhwCHgwCDhYSFhoWHh4WBgYmDgoWBhIeFg4mBgYaGiYmFhZeDhrIAg4OJhYiGhYkAhoWBgoUAgoadhYSFhYIAhYWFgomBh4YAuIeDg62igYaJh4eDgYWJt4cAhreJAImCh4KBhYeFiACHhYOIhoWHAIGFhYmCgYSFiACIiYeHh4eDhYeFh4KJg4S7gYOHiYeDiYGCh4EAiACBAIiDhomDAIKkhwCBhIEAhYOHAIQAh64AiYkAiYeEiYEAh4QAhoUAiQCGgYGBAIOBmIGEgocAiACIAA=="],e:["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iaUDZ2opOAnSAKoCajE4CGo4Coa5BmoFATC1AmoeAgNks2c44WovHwSpAK0Aai8vBWo9OIWvBKkAai49CWe5A2otJgdqKQIHai4KCWofGwWxBWpCE5pqL0IF0gFks2dqKwIBtwFqPS+HsQDAAKwBrgDIAOAAZDJnajQXhzyIajwGgbAHajgShdIBhQC3AbgEajAfB2QyZ6UAsQGdABMJmAC0A74FswG5BGezALEGaikHCbkBajRyhWouNwevAbECalEVg2evAWoaCAVqNAqHuAK5Amo1boa+A7EAtQNkMmevAGouIAdqNgqBoACpAbQAajVHh2o4YYOTAGQyZ2ouSANqLgUFajFLBrkBajcWhGo4cIGHAGouCy5qCwEHZLNnajEKB6oEajEqBK8BaiQLBL4CsAWqA2pACYNkMmdqQgueajkDgmoiAwW+AmoBBwdqFRIBwwBqNHOFai8DB2oxfwhkMmdqMFoRaj0khqUAnwBqMVoHtAInBrUCajQzhmfNAKkAsAVcg7kAtQDDAIIB0gBnwwCqAqoArACMAGotDAO0AGonAwRqMHEJZDJnuAFqWAGBah8dArADai4VB7cAakINhRoFajkMgWe4AGpHLIdqMS0FvgFqYAGDajoCgT+HsQKxA2ewAmo0GYWqAWo3EImfAbABai0UCc4AtQFnaj07hL4AakIZsmowTwJqNxKDaiYPAWoxTQOfAKIAZ2o0UIOxALUBmwC0AGokCQW5AGo0O4elALEAZDJnqgGqAGo9DYfMALYAai4iBGouWwmCAJAAZ7MAaikBO2pbBImwAWovOjNqNWSEvwBqHgMBvABnuABqUQiHajVdh2oxPgivALAAaj0VgrEAtQBnawNd","mw6xC7EKsQmxCLEHsQaxBbEEsQOxArEBsQCyBrIFsgSyA7ICsgGyADWBZLFksWSxuZ9noCaxCrEJsQixB7EGsQWxBLEDsQKxAbEAN4VksWSxZLFnmAKeBmYxBziIZ7EMsQuxCrEJsQixB7EGsQWxBLEDsQKxAbEAM4xksWSxZLGvcixTZ7EJsQixB7EGsQWxBLEDsQKxAbEAN4NksWSxZLFnoQixBbEEsQOxArEBsQAzgWSxZLFksWegJbEHsQaxBbEEsQOxArEBsQBksWSxZLFnoQexC7EKsQmxCLEHsQaxBbEEsQOxArEBsQBksWSxZLGxSGeeBWYxMzSJOIctWmeLALEAOYRksWSxZ7EKsQmxCLEHsQaxBbEEsQOxArEBsQA1hziFZLFksWSxZ4wNkgBmMS9npgtmMQNksWSxZ48CsgAyiDiBLlBnigGOATqHL1Vnmw2iA6pnMG1nsQ2xDLELsQqxCbEIsQexBrEFsQSxA7ECsQGxADKLZLFksWSxZ58IsQixB7EGsQWxBLEDsQKxAbEAZLFksWSxMXNnsRGxELEPsQ6xDbEMsQuxCrEJsQixB7EGsQWxBLEDsQKxAbEAM4JksWSxZLFnsQSxA7ECsQGxADKLN4dksWSxZLFnsQA6iWSxZLFksWeYAbEGsQWxBLEDsQKxAbEAZLFksWSxZ6YKsQKxAbEANIpksWSxZLFnjQGwBLADsAKwAbAAsQKxAbEAMolksGSwZLBnsAewBrAFsASwA7ACsAGwADaIZLBksGSwZ7ALsAqwCbAIsAewBrAFsASwA7ACsAGwAGSwZLBksGeQAbANsAywC7AKsAmwCLAHsAawBbAEsAOwArABsABksGSwZLBnsAmwCLAHsAawBbAEsAOwArABsAAyhjSFZLBksGSwZ7ASsBGwELAPsA6wDbAMsAuwCrAJsAiwB7AGsAWwBLADsAKwAbAAZLBksGSwZ5MCsAGwADaFZLBksGSwZ5EFsAA0gWSwZLCsJrEAtyVoZ7AEsAOwArABsAAzh2SwZLBksK0rrh+vcrSCZ7AJsAiwB7AGsAWwBLADsAKwAbAAZLBksGSwti5nrwuvCq8JrwivB68GrwWvBK8DrwKvAa8AsAOwArABsABkr2SvZK+wAGevAa8AMolkr2SvZDFnrxKvEa8Qrw+vDq8NrwyvC68KrwmvCK8HrwavBa8ErwOvAq8BrwBkr2SvZK9nnAWvAq8BrwCyAbIAZDFkMmQyZ6YJrwivB68GrwWvBK8DrwKvAa8AZK9kr2SvZ68Orw2vDK8LrwqvCa8IrwevBq8FrwSvA68CrwGvADSDZK9kr2SvZ5EErwavBa8ErwOvAq8BrwBkr2SvZK9nrwKvAa8AMok0i2SvZK9kr2evCq8JrwivB68GrwWvBK8DrwKvAa8AMYxkr2SvZDFnmACdAa8HrwavBa8ErwOvAq8BrwBkr2SvZK9nrwOvAq8BrwA1imSvZK9kr2efB68Prw6vDa8MrwuvCq8JrwivB68GrwWvBK8DrwKvAa8AMIdkr2SvZK9nrwSvA68CrwGvADeLZK9kr2SvZ4wMqAs3h2dlfLICsgGyAAAEAQUBAQEDAQQBBQIBAgUCBQMFNYQ3i2SyZLJksmemArIMsguyCrIJsgiyB7IGsgWyBLIDsgKyAbIAZLJksmSyZ2YxA7IOsg2yDLILsgqyCbIIsgeyBrIFsgSyA7ICsgGyADeFZLJksmSxZ5QAsRSxE7ESsRGxELEPsQ6xDbEMsQuxCrEJsQixB7EGsQWxBLEDsQKxAbEAZLFksWSxZ5ALZ6AEsQKxAbEAZLFksWSxZ7EHsQaxBbEEsQOxArEBsQA2hzmHZLFksWSxZ4sJsBKwEbAQsA+wDrANsAywC7AKsAmwCLAHsAawBbAEsAOwArABsACxCrEJsQixB7EGsQWxBLEDsQKxAbEAZLBksGSwZ54EsAGwAGSwZLBksGeSALAAOIlksGewA7ACsAGwADOBZLBksGSwZ44AsAawBbAEsAOwArABsAAxh2SwZLBksGedBq8JrwivB68GrwWvBK8DrwKvAa8AsASwA7ACsAGwAGSvZK9kr2dmLxoygTWIZ2V8smayBbIEsgOyArIBsgCzAAACAAYAAQAHAAEAAQEUAgkCFwIhAwRksmSyZLJnlQCyCrIJsgiyB7IGsgWyBLIDsgKyAbIANIhksmSyZLJnsgayBbIEsgOyArIBsgA4g2SyZLJksmdmMgs0ijSDOYtnogOyE7ISshGyELIPsg6yDbIMsguyCrIJsgiyB7IGsgWyBLIDsgKyAbIAZLJksmSyZ7Igsh+yHrIdshyyG7IashmyGLIXshayFbIUshOyErIRshCyD7IOsg2yDLILsgqyCbIIsgeyBrIFsgSyA7ICsgGyAGSyZLJksmeyArIBsgAziGSyZLJksmeyCLIHsgayBbIEsgOyArIBsgBksmSyZLJnsgeyBrIFsgSyA7ICsgGyADSHOYRksmSyZLJnsQexBrEFsQSxA7ECsQGxALIEsgOyArIBsgA6jGSxZLFksWewBLADsAKwAbAAsRKxEbEQsQ+xDrENsQyxC7EKsQmxCLEHsQaxBbEEsQOxArEBsQBksGSwZLBnjwilAGYwAzmIZ4oRrwCwBbAEsAOwArABsAA2iGSwZK9kr2evBa8ErwOvAq8BrwAwijSHZK9kr2SvZ2V8sgeyBrIFsgSyA7ICsgGyALMMswuzCrMJswizB7MGswWzBLMDswKzAbMAAAMACAAHAAEBAQEFAQMBIgIBAwczhWSyZLJksmexA7ECsQGxALIAOIVksWSxZLFnsQSxA7ECsQGxADOMN4RksWSxZLFnjwKxEbEQsQ+xDrENsQyxC7EKsQmxCLEHsQaxBbEEsQOxArEBsQBksWSxZLFnsQmxCLEHsQaxBbEEsQOxArEBsQAzhTqHZLFksWSxZ5IAsQKxAbEAM4xksWSxZLFnjAKxBrEFsQSxA7ECsQGxADmMZLFksWSxZ7AJsAiwB7AGsAWwBLADsAKwAbAAsQGxADSBZLBksGSwZ7AFsASwA7ACsAGwADOHM4JksGSwZLBnrQStA60CrQGtAK4BrgCvBq8FrwSvA68CrwGvALABsAAxhWStZK1krWdlfLAMsAuwCrAJsAiwB7AGsAWwBLADsAKwAbAAsQGxAAACAQMCBgMBAwUDA2SwZLBksGerDLAFsASwA7ACsAGwAGSwZLBksGewDrANsAywC7AKsAmwCLAHsAawBbAEsAOwArABsAA0gTaHZLBksGSwZ6EDsAKwAbAAtwC1ALQAtgBksGSwZLBnrgKuAa4ArwavBa8ErwOvAq8BrwBmNwc0iWSuZK5krmdlfLACsAGwALIBsgAAAQEHAgUCAgIGAgMCAQMCNIc0i2SwZLBksGsDk2dmMAkyhjeFZLBnowGvCq8JrwivB68GrwWvBK8DrwKvAa8AsABkr2SvZK9nZXyuA64CrgGuAK8GrwWvBK8DrwKvAa8AsQWxBLEDsQKxAbEAsgKyAbIAswAABgAHAQcBCQIGAwRkrmSuZK5rA7JnrgquCa4IrgeuBq4FrgSuA64CrgGuADKDZK5krmSuZ64ErgOuAq4BrgCQBTOCZK5krmSuZ6wCrAGsAK0ErQOtAq0BrQCuAq4BrgBkrGSsZKxnZXusAGYuBLABsACxAbEAmAAABgAIAAEBCAEHAQUBCQEBAQcCBwMIBAFksGSwZK5rA95nngGpAakArgKuAa4AZKlkqWSpZ2V5Zi0DsAiwB7AGsAWwBLADsAKwAbAAAAcBAwEJAQMCBwMDBAcEBwQDBAEFAgUEBgg3iGSwZLBkrWsEH2esAawArQGtAJMAM4lkrWSsZKxnZXzGAMIAwwC7ALcAAAEBBQEFAgMCBgIGAwU0iWRCZENkRmsEmWdliaYDpgKmAaYApwBmPwKrAFuBW4Nbg1uFW4FbhFuBW4dbh1uHW4hbk1uHW4JcgVyJXIhcoFysXIZcglyIXIZcgVyFXIlchl2DXYhdhF2BXYNdgV2JXYFdg12DXYVdg12GXYRdiV2JXYVdsV2BXYddg12FXYRdgV2TXYVdgV2JXYFdg12HXYRdiF2BXYVdgV2FXYldh12tXYddiF2JXYFdhF2HXYRdiF2IXYZdg12EXYVdg12HXYJdgV2JXYldiV2IXYddhV2FXYddh12BXYddh12GXYVdgV2BXYhdh12JXYJdgV2zXYVdiV2FXYNdgV2BXYNdhV6IXoZeiV6GXoheh16HXoZeiV6EXoVeiF6CXoRehl+IX4FfgV+JX4lfiF+FX4dfgmCIYINgg2CJYIZgiWCBYIhggWCJYIZgumCHYIRgg2GIYZthgWKbYoVihWKHYoRih2KEYq9igWKJYoliiGKFYoliiGKHYolipWKDYrpigWKHYoViiGKFY4Fjg2OCY4djgWOHY4hjg2SmZCtkP2sD7Wdlc64GrgWuBK4DrgKuAa4ArwGvALADsAKwAbAAsQGxALMDswKzAbMAAAEABQE9AQkCIwIJAwcDBQQBBQUFBQYDBgYGBgcFCAcJAwkJCQMKBwsDDAcMBwwDDAE3gmSuZK5krmsFgGeuA64CrgGuAJQBMIlkrmSuZK5nZXS4AbgAuQC6BboEugO6AroBugC0ALUEtQO1ArUBtQC2ArYBtgC3AGYxD7ICsgGyAAADAQgBBAEIAigDAQMFBAMFEAYBBgMHBQgCCS0KAQsFNItksmSyZLFrBzZnsASwA7ACsAGwALEArQKtAa0ArgCvAKIAZK1krWStZ2VxuwO7ArsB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"],r:[861,861],m:[50,50],n:[[[24,24,43,27,61,34,62,62,86,86,86,18,36,5,5,-1,-10,-1,-1,-62,-23,-41,-9,-25,-52,-69,-28,-28,-65,-44,-14,-14,-22,-49,-29,-37,0,21,52,67,16,16,16,16,96,96,96,96,-29,-29,0,43,43,-46,-49,-66,-24,-8,-8,2,-2,31,70,24],[140,140,140,140,140,140,140,140,140,140,140,140,140,140,140,140,38,38,48,48,48,9,9,9,9,9,9,9,9,9,-106,-106,-106,-106,-106,-106,-106,-106,-106,-106,-106,-106,-106,-106,-106,-106,-133,-133,-179,-179,-179,-237,-237,-237,-237,-237,-285,-285,-257,-257,-257,-257,-257,140]],[[74,26,19,19,17,17,17,-12,25,25,25,25,-30,-30,32,32,-27,-30,-30,-30,5,18,67,11,25,44,46,9,37,37,-10,17,17,-34,-8,-20,-20,-56,-101,-57,-92,-122,-97,-97,-97,-190,-190,-190,-92,-101,-109,-87,-123,-148,-166,-94,-94,-119,-119,-119,-119,-66,-66,24],[140,140,140,140,140,208,182,182,182,91,94,196,196,-6,-6,-6,-6,-6,253,253,253,91,91,91,91,91,91,91,111,236,194,194,-21,-21,-21,-21,-225,-225,-225,-321,-321,-321,-321,-181,-181,-264,-315,-315,-315,-315,-315,-315,-315,-53,-53,-250,-82,-82,63,-77,-121,-121,-56,140]]]};var Ei=JSON.parse(document.getElementById("fatti").textContent),Ki=Ei.machine,xt=(i,e=document)=>e.querySelector(i),un=(i,e=document)=>[...e.querySelectorAll(i)],_n=matchMedia("(prefers-reduced-motion: reduce)"),Ft=(i,e=0,t=1)=>i<e?e:i>t?t:i,Fs=i=>i*i*(3-2*i),At=(i,e,t)=>i+(e-i)*t,bc=(i,e=0)=>Number(i).toLocaleString("en-US",{minimumFractionDigits:e,maximumFractionDigits:e}),jt=(i,e,t)=>{let n=document.createElement(i);return e&&(n.className=e),t!=null&&(n.textContent=t),n},vn=()=>innerWidth<=820;for(let i of un("[data-f]")){let e=i.dataset.f.split(".").reduce((t,n)=>t?.[n],Ei);e!=null&&(i.textContent=e)}var ad=Ei.plate.contact_line.trim();for(let i of un("[data-mail]"))i.href="mailto:"+ad;xt("[data-posta]").textContent=ad;var Mi=16384,Br=i=>(100+i/100).toFixed(2),Vu=i=>Uint8Array.from(atob(i),e=>e.charCodeAt(0)),X=null,we={held:!1,pause:0,slow:0,crash:0,mine:null,last:0,side:0,pulses:[],ghosts:[]};function t0(){X={q:new Int16Array(Mi),o:new Uint8Array(Mi),n:new Uint32Array(Mi),vuoti:Array.from({length:Mi},(i,e)=>Mi-1-e),liv:new Map,f:On.f.map(Vu),e:On.e.map(Vu),pezzo:0,k:0,giro:0,resto:0,base:-On.m[0],fuori:On.r[0],bid:0,ask:1,tot:0,conta:0,passi:0,a:On.n[0][0][0],b:On.n[0][1][0],meta:vn()},od(0),qo()}var br=(i,e)=>{let t=X.vuoti.pop();return X.q[t]=i,X.o[t]=e,X.n[t]=++X.conta,t},yi=i=>{i>=0&&X.vuoti.push(i)},Yu=i=>X.meta&&i.a.filter(e=>e>=0).length*2>i.a.length;function Cc(i){return[(i&63)*1.5,i&64?1:0,i>>7]}function od(i){let e=X.f[i],t=new Map,n=we.mine,s=0;for(let r of e){if(!r){s++;continue}let a=X.base+s,o=t.get(a);o||t.set(a,o={s:r>>7,a:[],c:[]}),o.c.push(r)}for(let[r,a]of X.liv){let o=t.get(r);a.a.forEach((l,c)=>{l<0||n&&l===n.i||(o&&c<o.c.length?o.a[c]=l:yi(l))})}for(let[,r]of t)r.c.forEach((a,o)=>{let[l,c]=Cc(a);r.a[o]>=0?(X.q[r.a[o]]=l,X.o[r.a[o]]=c):(r.a[o]=X.meta&&o%2&&!c?-1:br(l,c),ee&&r.a[o]>=0&&(ee.seq[r.a[o]]=X.n[r.a[o]],ee.drop[r.a[o]]=0))});if(X.liv=t,n){let r=t.get(n.p);r&&r.s===n.s?r.a.push(n.i):r?(yi(n.i),we.mine=null):t.set(n.p,{s:n.s,a:[n.i]})}}var _c=(i,e)=>{let t=we.mine?i.a.indexOf(we.mine.i):-1;return t>=0&&t<=e?e+1:e};function qo(){let i=-1e9,e=1e9,t=0,n=we.mine;for(let[s,r]of X.liv)n&&s===n.p&&r.a.length===1&&r.a[0]===n.i||(t+=r.a.length,r.s?s<e&&(e=s):s>i&&(i=s));i>-1e9&&(X.bid=i),e<1e9&&(X.ask=e),X.tot=Math.round((t+X.fuori)*(X.meta?.5:1))}function ld(i){let e=X.e[X.pezzo],t=a=>X.base+a,n=(a,o)=>{let l=X.liv.get(a);if(!l||!l.a.length||l.s!==o&&l.a.length===1&&we.mine?.i===l.a[0]){let c=l?.a[0];X.liv.set(a,l={s:o,a:[]}),c>=0&&(yi(c),we.mine=null)}return l};for(;;){let a=e[X.k++];if(a===void 0){X.pezzo=0,X.k=0,X.passi=0;break}if(a===103)break;if(a<100){let[o,l,c]=Cc(e[X.k++]),u=n(t(a),c);u.a.push(!l&&Yu(u)?-1:br(o,l))}else if(a>127){let o=t(a-128),l=X.liv.get(o),c=e[X.k++];if(!l)continue;let[u]=l.a.splice(_c(l,c),1);u>=0&&X.o[u]&&we.ghosts.push({s:l.s,p:o,q:X.q[u],t:i,v:X.passi}),yi(u??-1),l.a.length?l.a.some(d=>d>=0)||(l.a[0]=br(12,0)):X.liv.delete(o)}else if(a===100){let o=e[X.k++],l=o>>7,c=t(o&127);we.last=c,we.side=l,we.pulses.push({p:c,s:l,t:i}),we.mine&&we.mine.s===(l?1:0)&&we.mine.p===c&&(we.mine.v=1)}else if(a===101){X.base+=e[X.k++]-128;for(let[o,l]of X.liv)if(o<X.base||o>=X.base+100){if(we.mine&&l.a.includes(we.mine.i)){l.a.forEach(c=>c!==we.mine.i&&yi(c)),l.a=[we.mine.i];continue}l.a.forEach(yi),X.liv.delete(o)}}else if(a===102){let o=X.liv.get(t(e[X.k++])),l=e[X.k++];if(o){let c=o.a[_c(o,0)];c>=0&&(X.q[c]=l*1.5)}}else if(a===104)we.ritiro=X.passi,we.pause=i+900,we.slow=70,X.stato=1,ji(Ki.cut);else if(a===105)X.stato=0,we.crash=0,ji(Ki.back);else if(a===106){let o=t(e[X.k++]),l=e[X.k++],[c,u,d]=Cc(e[X.k++]),h=n(o,d);h.a.splice(_c(h,l),0,!u&&Yu(h)?-1:br(c,u))}else a===107&&(X.fuori=e[X.k++]*256+e[X.k++])}let s=On.n[X.pezzo],r=Math.min(s[0].length-1,X.passi++/25|0);X.a=s[0][r],X.b=s[1][r],we.pulses.length>64&&we.pulses.splice(0,we.pulses.length-64),we.ghosts=we.ghosts.filter(a=>X.stato&&a.v>=we.ritiro-1).slice(-16),qo(),n0()}function n0(){let i=we.mine;if(!i)return;let e=X.liv.get(i.p);if(!e){we.mine=null;return}(i.s?X.bid>=i.p||X.ask>i.p:X.ask<=i.p||X.bid<i.p)&&(i.v=1),e.a[0]===i.i&&i.v&&(e.a.shift(),e.a.length||X.liv.delete(i.p),yi(i.i),we.mine=null,we.pulses.push({p:i.p,s:i.s,t:performance.now()}),ji(Ki.filled,{p:Br(i.p)}))}function ji(i,e={},t=!0){let n=i.replace(/\{(\w)\}/g,(s,r)=>e[r]);for(let s of un("[data-voce]"))s.textContent=n;t&&(xt("#annuncio").textContent=n)}function i0(i,e){if(!(we.held||i<we.pause)){X.resto+=e*.06*(we.slow>0?.25:1);for(let t=0;X.resto>=1&&t<6;t++)if(X.resto--,we.slow>0&&(we.slow-=4),ld(i),i<we.pause){X.resto=0;break}X.resto>6&&(X.resto=0)}}function cd(){X&&(we.held&&hd(),X.base=X.bid-On.m[1],X.pezzo=1,X.k=X.passi=X.resto=0,X.stato=0,we.pause=we.slow=0,X.fuori=On.r[1],od(1),qo(),we.crash=1,we.ghosts.length=0,ji(Ki.falling))}function hd(){we.held=!we.held;for(let i of un("[data-hold]"))i.textContent=we.held?"Run":"Hold",i.setAttribute("aria-pressed",we.held);we.held&&X&&ji(Ki.held)}function s0(){let i=we.mine;if(!i)return;let e=X.liv.get(i.p),t=e?e.a.indexOf(i.i):-1;t>=0&&(e.a.splice(t,1),e.a.length||X.liv.delete(i.p)),yi(i.i),we.mine=null}function r0(i,e){s0(),qo(),e=i?Math.max(e,X.ask):Math.min(e,X.bid);let t=br(12,3),n=X.liv.get(e);n||X.liv.set(e,n={s:i,a:[]}),n.a.push(t),we.mine={i:t,s:i,p:e,v:0},ud(!0)}function ud(i){let e=we.mine;if(!e)return;let t=X.liv.get(e.p),n=0,s=0;if(t)for(let r of t.a){if(r===e.i)break;r>=0&&(n++,s+=X.q[r])}Math.abs(e.p-(e.s?X.ask:X.bid))>24?ji(Ki.far,{p:Br(e.p)},i):ji(Ki.queued,{p:Br(e.p),n:bc(n),q:bc(s)},i)}var Ju=0,Ku=i=>(i>0?"+":i<0?"\u2212":"")+Math.abs(i);function a0(i){if(!(i-Ju<160||!X)){Ju=i;for(let e of un("[data-ultimo]"))e.textContent=Br(we.last),e.classList.toggle("ask",!!we.side);for(let e of un("[data-resting]"))e.textContent=bc(X.tot);xt("[data-inv]").textContent=Ku(X.a),xt("[data-stato]").textContent=X.stato?"quotes withdrawn":"lots of inventory, illustrative",xt("[data-pos]").textContent=Ku(X.b),xt("[data-pos-label]").textContent=X.b===0?"flat, illustrative":(X.b>0?"lots long":"lots short")+", illustrative",we.mine&&ud(!1)}}var ko=.46,Zo=.42,vc=.0082,Bc=44,St=i=>{let e=Math.sin(i*127.1+311.7)*43758.5453;return e-Math.floor(e)},Vi=i=>new Qe(i),Xt={bid:Vi("#2f6bff"),ask:Vi("#ff5a1f"),mbid:Vi("#a9c6ff"),mask:Vi("#ffc4a6"),you:Vi("#ffffff"),dim:Vi("#1b2438"),steel:Vi("#76839f")},ee=null;function o0(){let i=xt("#scena3d"),e;try{e=new Fo({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return document.documentElement.classList.add("niente3d"),null}e.setClearColor(0,0);let t=new Ni;t.fog=new Fi(0,34,84);let n=new Rt(36,1,.1,400);t.add(new Gi(14674175,658712,1.35));let s=new ei(16777215,1.9);s.position.set(7,18,14),t.add(s);let r=new ei(7181055,1.3);r.position.set(-18,7,-10),t.add(r);let a=new Rn(1,1,1),o=(v,f)=>{let y=new Ui(a,f,v);return y.instanceMatrix.setUsage(Bs),y.instanceColor=new Xn(new Float32Array(v*3),3),y.instanceColor.setUsage(Bs),y.frustumCulled=!1,y.count=0,t.add(y),y},l=vn()?4e3:9e3,c=vn()?44:92,u=c*2*Bc,d=o(l,new di({roughness:.33,metalness:.22})),h=o(u,new Dn({fog:!0})),g=()=>new Dn({transparent:!0,blending:ki,depthWrite:!1}),A=o(64,g()),S=o(16,g()),m=o(64,g()),p=new Jt(a,new di({color:725024,roughness:.35,metalness:.7}));p.visible=!1,t.add(p);let E=new Map,B=(v,f="#8f9bb8",y=256)=>{let R=v+f;if(E.has(R))return E.get(R);let T=document.createElement("canvas");T.width=y,T.height=72;let N=T.getContext("2d");N.font="800 50px Arc, sans-serif",N.textAlign="center",N.textBaseline="middle",N.fillStyle=f,N.fillText(v,y/2,38);let z=new Pi(T);return z.colorSpace=Dt,E.set(R,z),z},w=Array.from({length:12},()=>{let v=new hi(new jn({transparent:!0,depthWrite:!1}));return v.scale.set(2.7,.76,1),t.add(v),v}),b=new hi(new jn({map:B("YOU","#ffffff"),transparent:!0,depthTest:!1}));return b.scale.set(3.6,1.01,1),b.visible=!1,t.add(b),ee={renderer:e,sc:t,cam:n,live:d,hist:h,beams:A,ghosts:S,lines:m,pack:p,tags:w,label:B,you:b,CAP:l,ROWS:c,CAPH:u,rows:[],lastRow:0,center:0,seq:new Uint32Array(Mi).fill(4294967295),drop:new Float32Array(Mi),tgt:l0(l,u),cur:null,morph:0,shot:0,w:1,h:1},Wo(),addEventListener("resize",Wo),ee}function l0(i,e){let t=vn(),n=t?34:48,s=t?24:34,r=t?.474:.336,a=new Float32Array(i*6),o=new Float32Array(i*3);for(let d=0;d<i;d++){let h,g,A,S=r*.8,m,p=r*.8,E;if(d<n*s){let B=d%n,w=d/n|0;h=(B-(n-1)/2)*r,A=(w-(s-1)/2)*r;let b=.5+.25*Math.sin(B*.21+w*.13)+.25*Math.sin(w*.27-B*.09+1.7),v=Math.min(1,Math.min(B,n-1-B,w,s-1-w)/4),f=St(d);m=.1+v*(.16+b*.3+f*.42),E=f>.965?Xt.ask:Xt.dim.clone().lerp(Xt.bid,v*(.45+.55*f)).lerp(Xt.mbid,v*b*b*.75),g=m/2}else{let B=d-n*s,w=B%4,b=(B/4|0)%46/45-.5,v=1+(B/184|0)*.42,f=n*r/2+v,y=s*r/2+v;h=w<2?b*2*(f-.8):w===2?-f:f,A=w<2?w?y:-y:b*2*(y-.8),S=w<2?.14:.42,p=w<2?.42:.14,m=.12,g=-.2,E=Xt.steel}a.set([h,g,A,S,m,p],d*6),o.set([E.r,E.g,E.b],d*3)}let l=new Float32Array(e*6),c=new Float32Array(e),u=0;for(let d=0;u<e;d++){let h=d%4,g=St(d*3+1)-.5,A=9.4,S=6.9,m=h<2?g*15:h===2?-A:A,p=h<2?h?S:-S:g*10,E=h<2?0:h===2?-1:1,B=h<2?h?1:-1:0,w=0,b=8+(St(d*7)*18|0),v=St(d*11)>.5?1:-1,f=34+(St(d*5)*30|0);for(let y=0;y<f&&u<e;y++,u++){if(y===b){let R=E;E=E?Math.abs(E)*Math.sign(E)*.7:v*.7,B=R?v*.7:B*.7}m+=E*.34,p+=B*.34,w+=.34,l.set([m,-.95,p,Math.abs(E)>Math.abs(B)?.34:.07,.05,Math.abs(B)>=Math.abs(E)?.34:.07],u*6),c[u]=w}}return{a,ac:o,b:l,bd:c}}function Wo(){if(!ee)return;let i=ee.renderer.domElement,e=i.clientWidth||innerWidth,t=i.clientHeight||innerHeight;e===ee.w&&t===ee.h||(ee.w=e,ee.h=t,ee.renderer.setPixelRatio(Math.min(devicePixelRatio||1,vn()?1.5:1.8)),ee.renderer.setSize(e,t,!1),ee.cam.aspect=e/t)}var Po=(function(S,K,F,P,X){let M=matchMedia("(max-width:820px)"),B=S.map(s=>[s.on||[0,0],s.nf||1]),D=[...document.querySelectorAll("[data-shot]")],p=0,go=()=>{p=0;S.forEach((s,q)=>{K&&K.includes(q)||(s.on=B[q][0],s.nf=B[q][1])});let k=document.getElementById("scena3d"),C=k&&k.clientHeight;if(!M.matches||!C)return;let R=innerWidth*2.164;D.forEach((e,q)=>{let s=S[q],f=e.firstElementChild;if(!s||K&&K.includes(q))return;let y=f.getBoundingClientRect().top,h=f.clientHeight,I=[],w=q?null:document.querySelector("#parole span");w&&I.push([0,w.getBoundingClientRect().bottom]);for(let n of f.querySelectorAll("*")){if(!/^(BUTTON|SELECT|INPUT|OUTPUT)$/.test(n.tagName)&&![...n.childNodes].some(c=>c.nodeType===3&&c.data.trim())||X&&n.closest(X))continue;let r=n.getBoundingClientRect();r.width>2&&r.height>2&&I.push([r.top-y,r.bottom-y])}I.sort((a,b)=>a[0]-b[0]).push([h,h]);let m=56,a=0,b=0;for(let[t,u]of I)t-m>b-a&&(a=m,b=t),m=Math.max(m,u);a+=P&&P[q]||0;let g=b-a,G=g+R-h,z=Math.min(1,Math.max(.5,g/C/(G/R)));s.nf=B[q][1]/z;s.on=[B[q][0][0],(a+b)/2/C-.5+(B[q][0][1]-(a+G/2)/R+.5)*z]});F&&F(D)},t=()=>{p||(p=requestAnimationFrame(go))},O=new ResizeObserver(t);D.forEach(e=>{for(let n of e.firstElementChild.children)O.observe(n)});{let k=document.getElementById("scena3d");k&&O.observe(k)}addEventListener("resize",t);document.fonts.ready.then(t);return S})([{p:[0,12,31],l:[0,3.4,-7],o:[0,-.06],on:[0,-.14]},{p:[-24,16,30],l:[-4,2.5,-8],o:[.21,.02],on:[0,-.18]},{p:[24,13,29],l:[4,3,-7],o:[-.21,0],on:[0,.04]},{p:[0,36,15],l:[0,0,-11],o:[0,.02],on:[0,0]},{p:[0,21,17],l:[0,0,.5],o:[0,.03],on:[0,0]},{p:[9,14,17],l:[0,0,0],o:[.03,-.02],on:[0,-.02]}]),Sc=new G,Ec=new G,Sr=new G,Yi=new G,Rs=[0,0],ju=!0;function c0(i,e){let t=Math.min(Math.floor(i),Po.length-1),n=Math.min(t+1,Po.length-1),s=i-t,r=Po[t],a=Po[n],o=ee.w/ee.h;Sr.fromArray(r.p).lerp(new G().fromArray(a.p),s),Yi.fromArray(r.l).lerp(new G().fromArray(a.l),s);let l=Ft(i-3.2),c=o<.62?At(1.5,1.95,l):o<1?At(1.3,1.5,l):o<1.45?1.18:1;ee.cam.fov=o<1?46:36,Sr.sub(Yi).multiplyScalar(o<1?c*At(r.nf||1,a.nf||1,s):c).add(Yi);let u=_n.matches?0:Math.sin(e*16e-5)*(i>4.2?.5:.07);Sr.sub(Yi).applyAxisAngle(new G(0,1,0),u).add(Yi);let d=o<1?r.on:r.o,h=o<1?a.on:a.o;zu(Sr,Yi,e);let g=ju||window.__SCATTO?1:.085;ju=!1,Sc.lerp(Sr,g),Ec.lerp(Yi,g),Rs[0]=At(Rs[0],At(d[0],h[0],s),g),Rs[1]=At(Rs[1],At(d[1],h[1],s),g),ee.cam.position.copy(Sc),ee.cam.lookAt(Ec);let A=Sc.distanceTo(Ec);ee.sc.fog.near=A-5,ee.sc.fog.far=A+48,ee.cam.setViewOffset(ee.w,ee.h,-Rs[0]*ee.w,-Rs[1]*ee.h,ee.w,ee.h)}var Ls=(i,e)=>(i-ee.center)*ko+(e?Zo:-Zo);function dd(i,e){let t=Ft(e-3.15,0,1)/.85,n=Ft(t);ee.morph=n;let s=(X.bid+X.ask)/2;if(ee.center=Math.abs(s-ee.center)>60?s:ee.center+(s-ee.center)*(we.crash?.06:.03),!we.held&&i-ee.lastRow>120&&n<1){ee.lastRow=i;let U=[],F=Math.round(ee.center);for(let[q,Q]of X.liv)if(Math.abs(q-F)<Bc){let Y=0;for(let he of Q.a)he>=0&&(Y+=X.q[he]);Y&&U.push(q,Y,Q.s)}ee.rows.unshift(U),ee.rows.length>ee.ROWS&&ee.rows.pop()}let r=ee.live.instanceMatrix.array,a=ee.live.instanceColor.array,o=ee.tgt,l=0,c=(U,F,q,Q,Y,he,_e,re,k,ae,oe,Me)=>{let ne=q*16;U[ne]=_e,U[ne+5]=re,U[ne+10]=k,U[ne+12]=Q,U[ne+13]=Y,U[ne+14]=he,U[ne+15]=1;let Ee=q*3;F[Ee]=ae,F[Ee+1]=oe,F[Ee+2]=Me},u=.5+.5*Math.sin(i*.008),d=null;for(let U=0;U<2;U++){let F=U?X.ask:X.bid;for(let q=0;q<90;q++){let Q=U?F+q:F-q;if(Math.abs(Q-ee.center)>Bc)break;let Y=X.liv.get(Q);if(!Y||Y.s!==U)continue;let he=0,_e=Ls(Q,U);for(let re of Y.a){if(re<0)continue;if(l>=ee.CAP)break;let k=X.q[re]*vc,ae=X.o[re];ee.seq[re]!==X.n[re]&&(ee.seq[re]=X.n[re],ee.drop[re]=_n.matches?0:1.6+St(re)*2.2),ee.drop[re]*=.87;let oe=ae===3?Xt.you:ae===1?U?Xt.mask:Xt.mbid:U?Xt.ask:Xt.bid,Me=_e,ne=he+k/2+ee.drop[re],Ee=0,Je=.37,Se=Math.max(k-.022,.016),ke=ae===3?1.5:.92,qe=ae===0?.74+.36*St(re):ae===3?1+u:1.05,Fe=oe.r*qe,nt=oe.g*qe,tt=oe.b*qe;if(ae===3&&(d=[_e,he+k+1.2,0]),he+=k,n>0){let ht=Fs(Ft(n*1.45-St(re+9)*.45)),ze=l*6,It=l*3;if(Me=At(Me,o.a[ze],ht),ne=At(ne,o.a[ze+1],ht)+Math.sin(ht*Math.PI)*(2+St(re)*6),Ee=At(Ee,o.a[ze+2],ht)+Math.sin(ht*Math.PI)*(St(re+3)-.5)*9,Je=At(Je,o.a[ze+3],ht),Se=At(Se,o.a[ze+4],ht),ke=At(ke,o.a[ze+5],ht),Fe=At(Fe,o.ac[It],ht),nt=At(nt,o.ac[It+1],ht),tt=At(tt,o.ac[It+2],ht),ht>.98&&o.a[ze+4]>.3){let st=Math.pow(Math.max(0,Math.sin(o.a[ze]*.9-i*.0042)),14);Fe+=st*.7,nt+=st*.7,tt+=st*.7}}c(r,a,l,Me,ne,Ee,Je,Se,ke,Fe,nt,tt),l++}}}ee.live.count=l,ee.live.instanceMatrix.needsUpdate=!0,ee.live.instanceColor.needsUpdate=!0;let h=ee.hist.instanceMatrix.array,g=ee.hist.instanceColor.array,A=0,S=_n.matches?0:Ft((i-ee.lastRow)/120);for(let U=0;U<ee.rows.length;U++){let F=ee.rows[U],q=-1.7-(U+S)*.56,Q=Math.pow(1-U/ee.ROWS,2.4)*.72*(1-.72*Ft(1-Math.abs(e-3)));for(let Y=0;Y<F.length&&A<ee.CAPH;Y+=3,A++){let he=F[Y+2],_e=F[Y+1]*vc*.55,re=he?Xt.ask:Xt.bid,k=Ls(F[Y],he),ae=_e,oe=q,Me=.4,ne=.045+_e*.02,Ee=.09,Je=Q*1.25,Se=re.r*Je,ke=re.g*Je,qe=re.b*Je;if(n>0){let Fe=Fs(Ft(n*1.45-St(A)*.45)),nt=A*6;k=At(k,o.b[nt],Fe),ae=At(ae,o.b[nt+1],Fe),oe=At(oe,o.b[nt+2],Fe),Me=At(Me,o.b[nt+3],Fe),ne=At(ne,o.b[nt+4],Fe),Ee=At(Ee,o.b[nt+5],Fe);let tt=Math.pow(Math.max(0,Math.sin(o.bd[A]*.75-i*.0046)),18);Se=At(Se,.022+tt*.12,Fe),ke=At(ke,.05+tt*.35,Fe),qe=At(qe,.14+tt*1,Fe)}c(h,g,A,k,ae,oe,Me,ne,Ee,Se,ke,qe)}}ee.hist.count=A,ee.hist.instanceMatrix.needsUpdate=!0,ee.hist.instanceColor.needsUpdate=!0;let m=ee.beams.instanceMatrix.array,p=ee.beams.instanceColor.array,E=0;for(let U of we.pulses){let F=(i-U.t)/620;if(F>1||F<0||n>.1)continue;let q=U.s?Xt.ask:Xt.bid,Q=2+9*Fs(F),Y=(1-F)*.9;c(m,p,E++,Ls(U.p,U.s?1:0),Q/2,.1,.09+(1-F)*.08,Q,.09,q.r*Y+Y*.25,q.g*Y+Y*.25,q.b*Y+Y*.25)}ee.beams.count=E,ee.beams.instanceMatrix.needsUpdate=!0,ee.beams.instanceColor.needsUpdate=!0;let B=ee.ghosts.instanceMatrix.array,w=ee.ghosts.instanceColor.array,b=0;we.ghosts=we.ghosts.filter(U=>i-U.t<1400);for(let U of we.ghosts){if(b>=16)break;let F=(i-U.t)/1400,q=1-F;c(B,w,b++,Ls(U.p,U.s),1.4+U.q*vc+Fs(F)*9,0,.42,.5+F,1,q,q*.5,q*.35)}ee.ghosts.count=b,ee.ghosts.instanceMatrix.needsUpdate=!0,ee.ghosts.instanceColor.needsUpdate=!0;let v=ee.lines.instanceMatrix.array,f=ee.lines.instanceColor.array,y=0,R=1-n,T=Math.round(ee.center/5)*5;for(let U=T-40;U<=T+40;U+=5){let F=U>s?1:0;c(v,f,y++,Ls(U,F),-.02,-18,.025,.01,40,.09*R,.12*R,.2*R)}let N=we.pulses.length?Ft(1-(i-we.pulses[we.pulses.length-1].t)/240):0,z=(s-ee.center)*ko;c(v,f,y++,z,.03,-12,.05,.03,30,(.35+N)*R,(.45+N)*R,(.8+N)*R),c(v,f,y++,z,2.4,0,.05,4.8,.05,(.3+N)*R,(.4+N)*R,(.7+N)*R),ee.lines.count=y,ee.lines.instanceMatrix.needsUpdate=!0,ee.lines.instanceColor.needsUpdate=!0;let L=0,W=Math.round(ee.center/10)*10;for(let U=W-40;U<=W+40&&L<ee.tags.length;U+=10){let F=U>s?1:0,q=ee.tags[L++],Q=ee.label(Br(U),F?"#ff8a5c":"#7ea2ff");q.material.map!==Q&&(q.material.map=Q,q.material.needsUpdate=!0),q.position.set(Ls(U,F),-.55,1.7),q.material.opacity=R*.9*Ft(e*1.6-.2)*Ft(Math.abs(e-3)*2.5-.4),q.visible=q.material.opacity>.02}for(;L<ee.tags.length;L++)ee.tags[L].visible=!1;ee.you.visible=!!d&&n<.05,d&&ee.you.position.set(...d),ee.pack.visible=n>.02;let V=Fs(Ft((n-.25)/.75));ee.pack.scale.set(17.6*V+.01,.7*V+.01,12.6*V+.01),ee.pack.position.set(0,-.58,0)}var fd=un("[data-shot]"),kn=[];function wc(){kn=fd.map((i,e)=>i.offsetTop+(e===0?innerHeight/2:i.offsetHeight/2))}function h0(){let i=scrollY+innerHeight/2;if(i<=kn[0])return 0;for(let e=0;e<kn.length-1;e++)if(i<kn[e+1]){let t=(i-kn[e])/(kn[e+1]-kn[e]);return e+Fs(Ft((t-.2)/.6))}return kn.length-1}var Oo=un("#parole span");function Xu(){let i=innerWidth-2*parseFloat(getComputedStyle(Oo[0]).left);for(let n of Oo){n.style.fontSize="100px";let s=n.offsetWidth,r=Math.min(100*i/s,innerHeight*.34);n.style.fontSize=r+"px",n.style.left=(innerWidth-n.offsetWidth)/2+"px"}Oo[0].style.top=vn()?"12vh":"11vh";let e=xt("[data-posta]"),t=innerWidth-2*parseFloat(getComputedStyle(xt(".piede")).paddingLeft);for(let n of un(".carta .n")){n.style.fontSize="";let s=n.closest(".carta").clientWidth-48,r=n.scrollWidth;r>s&&(n.style.fontSize=parseFloat(getComputedStyle(n).fontSize)*s/r+"px")}e.style.fontSize="100px",e.style.fontSize=100*t/e.offsetWidth+"px"}function u0(i){Oo.forEach((e,t)=>{let n=i-t,s=Ft(1.25-Math.abs(n)*2.1);t===3&&(s*=.3),t===4||t===5?s*=vn()?.28:.16:t>0&&(s*=vn()&&t>1?.5:.92),e.style.opacity=s,e.style.transform=`translate3d(${-n*26}vw,0,0)`}),fd.forEach((e,t)=>e.firstElementChild.style.setProperty("--o",Ft(1.55-Math.abs(i-t)*2.2)))}var d0=Ei.lab.rows,Zt=xt("#corsa"),p0=xt("#punti"),Zn=d0.map((i,e)=>{let t=jt("article","carta t"+(i.k??e)),n=jt("canvas");n.setAttribute("aria-hidden","true");let s=jt("div","n",i.n),r=jt("p","u",i.u),a=jt("div","cl");a.append(jt("b",null,i.c),jt("span",null,i.l));let o=jt("div","quadro");o.append(n),t.append(o,s,r,a),Zt.append(t);let l=jt("i");return p0.append(l),l.addEventListener("click",()=>Si(e)),{c:t,cv:n,g:n.getContext("2d"),seen:!1,dot:l,st:{}}}),Yt=0,wr=!_n.matches,Cr=0,Ir=!1;function Si(i,e=!0){Yt=(i+Zn.length)%Zn.length,Cr=0;let t=Zn[Yt].c;Zt.scrollTo({left:t.offsetLeft-(Zt.clientWidth-t.offsetWidth)/2,behavior:e&&!_n.matches?"smooth":"auto"}),Ic()}function Ic(){Zn.forEach((i,e)=>{i.c.classList.toggle("attiva",e===Yt),i.dot.classList.toggle("on",e===Yt),e!==Yt&&i.dot.style.removeProperty("--p")})}Zt.addEventListener("scroll",()=>{let i=Zt.scrollLeft+Zt.clientWidth/2,e=0,t=1e9;Zn.forEach((n,s)=>{let r=Math.abs(n.c.offsetLeft+n.c.offsetWidth/2-i);r<t&&(t=r,e=s)}),e!==Yt&&(Yt=e,Cr=0,Ic())},{passive:!0});var _i=null;Zt.addEventListener("pointerdown",i=>{if(i.pointerType!=="mouse"){Ir=!0;return}_i={x:i.clientX,l:Zt.scrollLeft},Zt.style.scrollSnapType="none",Zt.style.cursor="grabbing"});addEventListener("pointermove",i=>{_i&&(Zt.scrollLeft=_i.l-(i.clientX-_i.x))});addEventListener("pointerup",i=>{if(Ir=!1,!_i)return;let e=i.clientX-_i.x;_i=null,Zt.style.scrollSnapType="",Zt.style.cursor="",Math.abs(e)>60?Si(Yt+(e<0?1:-1)):Si(Yt)});Zt.addEventListener("pointerenter",i=>{i.pointerType==="mouse"&&(Ir=!0)});Zt.addEventListener("pointerleave",i=>{i.pointerType==="mouse"&&(Ir=!1)});Zt.addEventListener("keydown",i=>{i.key==="ArrowRight"&&(i.preventDefault(),Si(Yt+1)),i.key==="ArrowLeft"&&(i.preventDefault(),Si(Yt-1))});xt("[data-prev]").addEventListener("click",()=>Si(Yt-1));xt("[data-next]").addEventListener("click",()=>Si(Yt+1));xt("[data-play]").addEventListener("click",i=>{wr=!wr,i.target.textContent=wr?"Pause":"Play",i.target.setAttribute("aria-pressed",!wr)});new IntersectionObserver(i=>i.forEach(e=>{let t=Zn.find(n=>n.c===e.target);t&&(t.seen=e.isIntersecting)}),{threshold:.02}).observe;var m0=new IntersectionObserver(i=>i.forEach(e=>{let t=Zn.find(n=>n.c===e.target);t&&(t.seen=e.isIntersecting)}),{threshold:.02});Zn.forEach(i=>m0.observe(i.c));Ic();function g0(i){let e=Math.min(devicePixelRatio||1,2),t=i.cv.clientWidth,n=i.cv.clientHeight;return(i.cv.width!==Math.round(t*e)||i.cv.height!==Math.round(n*e))&&(i.cv.width=Math.round(t*e),i.cv.height=Math.round(n*e),i.st={}),i.g.setTransform(e,0,0,e,0,0),[t,n]}var $u=(i,e,t,n,s,r)=>{i.beginPath(),i.roundRect?i.roundRect(e,t,n,s,r):i.rect(e,t,n,s)},A0=[(i,e,t,n,s)=>{let r=e<700,a=t*(r?.55:.72),o=t*(r?.26:.22),l=e*(r?.3:.36),c=e*(r?.4:.28),u=l+c*.5;i.clearRect(0,0,e,t),s.p||=Array.from({length:160},(h,g)=>({x:St(g)*e,y:St(g+5)-.5,v:.14+St(g+9)*.22,bad:!1})),s.last||=n,s.next||=n+900;let d=Math.min(48,n-s.last);if(s.last=n,n>s.next){let h=s.p[St(n)*s.p.length|0];h.bad=!0,h.x=0,s.next=n+1100}for(let h of s.p)h.x+=h.v*d*(e/1e3),h.bad&&h.x>u&&(h.bad=!1,h.x=-St(n)*60,s.ring={t:n,x:u,y:a+h.y*o}),h.x>e&&(h.x=-20),i.fillStyle=h.bad?"#fff":h.y>0?"#ff5a1f":"#2f6bff",i.fillRect(h.x,a+h.y*o*(h.bad?.8:1),h.bad?12:9,h.bad?12:3);i.fillStyle="rgba(8,12,22,.86)",$u(i,l,a-o*.75,c,o*1.5,5),i.fill(),i.strokeStyle="#cfe0ff",i.lineWidth=2,i.stroke();for(let h=0;h<84;h++){let g=h%14,A=h/14|0,S=St(h+Math.floor(n/160))>.7;i.fillStyle=S?"#7ea2ff":"#1b2742",i.fillRect(l+c*(.05+g*.065),a-o*.62+A*o*.21,c*.045,o*.13)}if(s.ring){let h=(n-s.ring.t)/700;h<1&&(i.strokeStyle=`rgba(255,255,255,${1-h})`,i.lineWidth=3,i.beginPath(),i.arc(s.ring.x,s.ring.y,8+h*46,0,7),i.stroke())}i.textAlign="left",i.fillStyle="#fff",i.font="800 "+(r?15:22)+"px Arc, sans-serif",i.fillText("11 injected faults, 11 found",r?18:36,r?22:t-30)},(i,e,t,n,s)=>{i.clearRect(0,0,e,t);let r=e<700?18:40,a=e/r;s.h||=Array.from({length:r},(u,d)=>3+Math.abs(d-r/2)*.55+St(d)*4),s.f||=[],s.last||=n;let o=Math.min(48,n-s.last);s.last=n;for(let u=0;u<2;u++)s.f.length<40&&s.f.push({i:Math.random()*r|0,y:-20-Math.random()*200});let l=t,c=t*(e<700?.024:.0135);i.fillStyle="rgba(0,10,40,.34)",s.h.forEach((u,d)=>{for(let h=0;h<u;h++)i.fillRect(d*a+2,l-(h+1)*c,a-4,c-2)}),i.fillStyle="rgba(255,255,255,.55)",s.f=s.f.filter(u=>{u.y+=o*1.1;let d=l-(s.h[u.i]+1)*c;return u.y>=d?(s.h[u.i]++,s.h[u.i]>26&&(s.h[u.i]=4+St(u.i+n)*4),!1):(i.globalAlpha=Ft(e<700?u.y/(t*.2):(u.y-t*.56)/(t*.1)),i.fillRect(u.i*a+2,u.y,a-4,c-2),i.globalAlpha=1,!0)})},(i,e,t,n)=>{i.clearRect(0,0,e,t);let s=e*.08,r=e*.92,a=u=>s+(r-s)*u/120,o=t*(e<700?.62:.66);i.strokeStyle="#1d2740",i.lineWidth=1;for(let u=0;u<=120;u+=10)i.beginPath(),i.moveTo(a(u),o-t*.12),i.lineTo(a(u),o+t*.12),i.stroke();i.fillStyle="#6f7c9c",i.font="600 12px Arc, sans-serif",i.textAlign="center";for(let u=0;u<=120;u+=20)i.fillText(u+" ns",a(u),o+t*.12+18);let l=n%3200/3200*130,c=(u,d,h,g,A)=>{i.strokeStyle=d,i.lineWidth=4,i.setLineDash(h),i.beginPath(),i.moveTo(s,A),i.lineTo(a(Math.min(u,l)),A),l>=u&&(i.lineTo(a(u),A-34),i.lineTo(r,A-34)),i.stroke(),i.setLineDash([]),l>=u&&(i.fillStyle=d,i.textAlign="left",i.font="800 15px Arc, sans-serif",i.fillText(g,Math.min(a(u)+10,e-i.measureText(g).width-10),A-44))};c(65,"#2f6bff",[],"median 65 ns",o-8),c(101,"#ff5a1f",[10,7],"p99 101 ns",o+t*.075),i.fillStyle="#fff",i.fillRect(a(Math.min(l,120)),o-t*.13,2,t*.26)},(i,e,t,n)=>{i.clearRect(0,0,e,t);let s=Math.max(74,e*.1),r=s*1.5,a=n*.06%r,o=e<700?(t-s)/2:t*.46,l=Math.floor(n*.06/r);for(let c=-1;c<e/r+1;c++){let u=c*r-a+e*.02,d=l+c;i.strokeStyle="#0b0300",i.lineWidth=6,i.beginPath(),i.moveTo(u+s,o+s/2),i.lineTo(u+r,o+s/2),i.stroke(),i.fillStyle="#0b0300",i.fillRect(u,o,s,s),i.fillStyle="#ff5a1f";for(let h=0;h<25;h++)St(d*31+h)>.52&&i.fillRect(u+s*.14+h%5*s*.148,o+s*.14+(h/5|0)*s*.148,s*.11,s*.11)}},(i,e,t,n)=>{i.clearRect(0,0,e,t);let s=Math.min(e*(e<700?.3:.24),260),r=s*.72,a=t*(e<700?.42:.36)-r/2,o=e*.09,l=e*.91-s,c=a+r/2;i.strokeStyle="#3a4a70",i.lineWidth=6,i.beginPath(),i.moveTo(o+s,c),i.bezierCurveTo(e*.45,c+r*.8,e*.55,c+r*.8,l,c),i.stroke();let u=d=>{let h=1-d,g=[[o+s,c],[e*.45,c+r*.8],[e*.55,c+r*.8],[l,c]],A=[h*h*h,3*h*h*d,3*h*d*d,d*d*d];return[0,1].map(S=>A.reduce((m,p,E)=>m+p*g[E][S],0))};for(let d=0;d<6;d++){let h=(n*55e-5+d/6)%1,[g,A]=u(d%2?h:1-h);i.fillStyle=d%2?"#2f6bff":"#ff5a1f",i.fillRect(g-8,A-5,16,10)}for(let d of[o,l]){i.fillStyle="#0d1424",$u(i,d,a,s,r,8),i.fill(),i.strokeStyle="#46598a",i.lineWidth=2,i.stroke(),i.fillStyle="#05070c",i.fillRect(d+s*.32,a+r*.24,s*.36,r*.5);for(let h=0;h<16;h++)i.fillStyle=St(h+Math.floor(n/130)+d)>.62?"#cfe0ff":"#27365c",i.fillRect(d+s*.36+h%4*s*.075,a+r*.3+(h/4|0)*r*.1,s*.05,r*.06);i.fillStyle="#8e9bb9",i.font="700 12px Arc, sans-serif",i.textAlign="center",i.fillText("Arty A7-35T",d+s/2,a+r+22)}},(i,e,t,n,s)=>{if(!s.bg){let o=document.createElement("canvas"),l=Math.min(devicePixelRatio||1,2);o.width=e*l,o.height=t*l;let c=o.getContext("2d"),u=Math.round(Ei.giudizio.regole/Ei.giudizio.punto);c.scale(l,l);let d=Math.sqrt(e*t/u),h=Math.floor(e/d);c.fillStyle="#3d4763";for(let g=0;g<u;g++)c.fillRect(g%h*d,(g/h|0)*d,d*.62,d*.62);s.bg=o}i.clearRect(0,0,e,t);let r=n%9e3/7600,a=Math.min(r,1.02)*e;i.drawImage(s.bg,0,0,e,t),i.fillStyle="rgba(255,255,255,.52)",i.fillRect(0,0,a,t),i.fillStyle="#ff5a1f",i.fillRect(a,0,4,t)}],ed=xt(".testata"),x0=()=>{let i=xt("#prove").getBoundingClientRect();ed.classList.toggle("chiara",i.top<30&&i.bottom>30),ed.classList.toggle("piena",scrollY>kn[kn.length-1]-innerHeight/3)};addEventListener("scroll",x0,{passive:!0});var M0=un(".f").map(i=>{for(let n of[...i.children])n.hidden&&n.remove();let e=i.textContent.split(" ");i.textContent="";let t=e.map((n,s)=>{let r=jt("span",null,n);return i.append(r),s<e.length-1&&i.append(" "),r});return{p:i,s:t}});function y0(){let i=innerHeight;for(let e of M0){let t=e.p.getBoundingClientRect().top,n=_n.matches?1:Ft((i*.92-t)/(i*.45));e.s.forEach((s,r)=>s.classList.toggle("si",r<n*e.s.length))}}var Qo=[["longarini","LONGARINI","#ffc20a"],["paritas","PARITAS","#62b089"],["potestas","POTESTAS","#d9a200"],["execution-authority","EXECUTION AUTHORITY","#ff3b3b"],["fusor","FUSOR","#e2703e"],["certamen","CERTAMEN","#f3efe6"],["concordgrid","CONCORDGRID","#b673ff"]].filter(i=>Ei.links.some(e=>e.name===i[1])),Dc=xt("#giostra"),Tr=xt("#palco"),_0=i=>(i==="longarini"?"/":"/"+i),pd=Qo.map(([i,e,t])=>{let n=jt("a","anta");n.href=_0(i),n.style.setProperty("--c",t),n.draggable=!1;let s=jt("i",null,e[0]);return s.setAttribute("aria-hidden","true"),n.append(jt("b",null,e),s,jt("span",null,PIATTAFORME[i]?.fn||"")),Dc.append(n),n}),Ji=0,zo=0,vi=null,Ho=0,Tc=400;function td(){let i=Math.min(vn()?270:440,innerWidth*.68),e=Math.min(Tr.clientHeight*.9,i*1.25);Tc=Math.round(i/2/Math.tan(Math.PI/Qo.length)+(vn()?24:70)),pd.forEach((t,n)=>{t.style.setProperty("--w",i+"px"),t.style.setProperty("--h",e+"px"),t.style.transform=`rotateY(${n*360/Qo.length}deg) translateZ(${Tc}px)`})}Tr.addEventListener("pointerdown",i=>{vi={x:i.clientX,a:Ji},Ho=0});addEventListener("pointermove",i=>{if(!vi)return;let e=i.clientX-vi.x;Ho=Math.max(Ho,Math.abs(e));let t=vi.a+e*.22;zo=t-Ji,Ji=t});addEventListener("pointerup",()=>vi=null);addEventListener("pointercancel",()=>vi=null);Dc.addEventListener("click",i=>{Ho>6&&i.preventDefault()},!0);pd.forEach((i,e)=>i.addEventListener("focus",()=>{Ji=-e*360/Qo.length,zo=0,vi=null}));function v0(i){vi||(Ji+=zo,zo*=.94,!_n.matches&&!(matchMedia("(hover: hover)").matches&&Tr.matches(":hover"))&&!Tr.contains(document.activeElement)&&(Ji+=i*.0052)),Dc.style.transform=`translateZ(${-Tc}px) rotateX(-6deg) rotateY(${Ji}deg)`}for(let i of un("[data-shock]"))i.addEventListener("click",cd);for(let i of un("[data-hold]"))i.addEventListener("click",hd);addEventListener("keydown",i=>{!i.target.closest("button,a,input")&&(i.key==="s"||i.key==="S")&&cd()});var nd=new hr,id=new Ze,S0=new tn(new G(0,0,1),0),Er=new G;xt("#storia").addEventListener("click",i=>{if(!ee||!X||ee.morph>.05||i.target.closest("button,a")||(id.set(i.clientX/ee.w*2-1,-(i.clientY/ee.h)*2+1),nd.setFromCamera(id,ee.cam),!nd.ray.intersectPlane(S0,Er)||Er.y<-2||Er.y>16))return;let e=Er.x>((X.bid+X.ask)/2-ee.center)*ko?1:0,t=Math.round((Er.x-(e?Zo:-Zo))/ko+ee.center);r0(e,t)});var Go=null,sd=performance.now(),md=!0,rd=0,gd=!1;new IntersectionObserver(i=>md=i[0].isIntersecting).observe(xt("#storia"));new IntersectionObserver(i=>gd=i[0].isIntersecting).observe(Tr);function Ad(i){requestAnimationFrame(Ad);let e=Math.min(60,i-sd);if(sd=i,rd++,document.hidden)return;Go||=X&&qu({sezione:xt("#giudice"),G:ee,F:Ei.giudizio,calm:_n,stretto:vn});let t=Go&&Go.visibile,n=t?xt("#giudice").getBoundingClientRect():null,s=t&&n.top<innerHeight*.5;if(xt("#scena3d").style.opacity=t?Ft(Math.abs(n.top-innerHeight*.5)/(innerHeight*.42)):1,xt("#parole").style.visibility=s?"hidden":"",t&&(ee&&Wo(),s&&Go.disegna(i)),md&&!s){let a=h0();u0(a),X&&((!_n.matches||rd%30===0)&&i0(i,_n.matches?50:e),a0(i),ee&&(Wo(),c0(a,i),dd(i,a),ee.renderer.render(ee.sc,ee.cam)))}let r=!1;Zn.forEach((a,o)=>{if(!a.seen)return;r=!0;let[l,c]=g0(a);l&&c&&A0[d0[o].k??o](a.g,l,c,_n.matches?6e3:i,a.st)}),r&&wr&&!Ir&&!_i&&(Cr+=e,Zn[Yt].dot.style.setProperty("--p",Math.min(1,Cr/7e3)),Cr>7e3&&Si(Yt+1)),y0(),gd&&v0(e)}(async()=>{await Promise.all([420,700,900].map(n=>document.fonts.load(n+" 40px Arc"))).catch(()=>{}),Xu(),wc(),td();let i=matchMedia("(pointer: coarse)").matches,e=innerWidth,t=innerHeight;if(addEventListener("resize",()=>{(!i||innerWidth!==e||Math.abs(innerHeight-t)>160)&&(e=innerWidth,t=innerHeight,Xu(),td()),wc()}),new ResizeObserver(wc).observe(document.body),t0(),o0(),ee){let n=performance.now();for(let s=0;s<ee.ROWS;s++){for(let r=0;r<3;r++)ld(n);ee.lastRow=-1e9,dd(n,0)}we.pulses.length=0;for(let s=0;s<Mi;s++)ee.seq[s]=X.n[s];ee.drop.fill(0),ee.center=(X.bid+X.ask)/2}window.__pronto=1,requestAnimationFrame(Ad)})();})();
