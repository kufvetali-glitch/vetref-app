import{J as Di,p as Xu,b as el,j as Me,ba as yh,q as Yu,m as qu,r as Et,c8 as $u,aw as Zu,ai as Ku,a0 as Ju,aV as ju,$ as Qu,am as Ol,bt as ed,c9 as td,bW as nd,ca as id}from"./index-Ce5S9yZX.js";import{k as sd,D as rd}from"./sim3d-Dbqcy1zN.js";/* empty css                */import{H as ad}from"./hand-CNAA0ZRx.js";const Mh={name:"bone",size:24,node:[["path",{d:"M17 10c.7-.7 1.69 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .81.7 1.8 0 2.5l-7 7c-.7.7-1.69 0-2.5 0a2.5 2.5 0 0 0 0 5c.28 0 .5.22.5.5a2.5 2.5 0 1 0 5 0c0-.81-.7-1.8 0-2.5Z",key:"w610uw"}]]};Mh.node;const od=Di(Mh),Sh={name:"circle-question-mark",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9 9.5a3 2.5 0 016 0c0 2-2 2-3 3.5",key:"1awbb0"}],["path",{d:"M12 17h.01",key:"p32p05"}]],aliases:["help-circle","circle-help"]};Sh.node;const ld=Di(Sh),bh={name:"maximize-2",size:24,node:[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"m21 3-7 7",key:"1l2asr"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M9 21H3v-6",key:"wtvkvv"}]]};bh.node;const cd=Di(bh),wh={name:"minimize-2",size:24,node:[["path",{d:"m14 10 7-7",key:"oa77jy"}],["path",{d:"M20 10h-6V4",key:"mjg0md"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M4 14h6v6",key:"rmj7iw"}]]};wh.node;const hd=Di(wh),Eh={name:"slice",size:24,node:[["path",{d:"M11 16.586V19a1 1 0 0 1-1 1H2L18.37 3.63a1 1 0 1 1 3 3l-9.663 9.663a1 1 0 0 1-1.414 0L8 14",key:"1sllp5"}]]};Eh.node;const Th=Di(Eh),Ah={name:"tag",size:24,node:[["path",{d:"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",key:"vktsd0"}],["circle",{cx:"7.5",cy:"7.5",r:".5",fill:"currentColor",key:"kqv944"}]]};Ah.node;const ud=Di(Ah),Rh={name:"wand-sparkles",size:24,node:[["path",{d:"m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72",key:"ul74o6"}],["path",{d:"m14 7 3 3",key:"1r5n42"}],["path",{d:"M5 6v4",key:"ilb8ba"}],["path",{d:"M19 14v4",key:"blhpug"}],["path",{d:"M10 2v2",key:"7u0qdc"}],["path",{d:"M7 8H3",key:"zfb6yr"}],["path",{d:"M21 16h-4",key:"1cnmox"}],["path",{d:"M11 3H9",key:"1obp7u"}]],aliases:["wand-2"]};Rh.node;const dd=Di(Rh);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const tl="188",ns={ROTATE:0,DOLLY:1,PAN:2},es={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},fd=0,kl=1,pd=2,kr=1,md=2,Ls=3,Ai=0,on=1,Dt=2,is=0,Us=1,Bl=2,zl=3,Vl=4,gd=5,Qi=100,_d=101,vd=102,xd=103,yd=104,Md=200,Sd=201,bd=202,wd=203,Ch=204,Ph=205,Ed=206,Td=207,Ad=208,Rd=209,Cd=210,Pd=211,Ld=212,Dd=213,Id=214,so=0,ro=1,ao=2,Bs=3,oo=4,lo=5,co=6,ho=7,nl=0,Nd=1,Ud=2,Jn=0,Lh=1,Dh=2,Ih=3,il=4,Nh=5,Uh=6,Fh=7,Oh=300,ci=301,Ri=302,Br=303,zr=304,qr=1e3,Zn=1001,uo=1002,Ft=1003,va=1004,Hl=1005,dn=1006,Fd=1007,rs=1008,mn=1009,kh=1010,Bh=1011,zs=1012,sl=1013,On=1014,xn=1015,kn=1016,rl=1017,al=1018,as=1020,zh=35902,Vh=35899,Hh=1021,Gh=1022,Nn=1023,Qn=1026,qn=1027,ol=1028,ll=1029,Ci=1030,cl=1031,hl=1033,Vr=33776,Hr=33777,Gr=33778,Wr=33779,fo=35840,po=35841,mo=35842,go=35843,_o=36196,vo=37492,xo=37496,yo=37488,Mo=37489,$r=37490,So=37491,bo=37808,wo=37809,Eo=37810,To=37811,Ao=37812,Ro=37813,Co=37814,Po=37815,Lo=37816,Do=37817,Io=37818,No=37819,Uo=37820,Fo=37821,Oo=36492,ko=36494,Bo=36495,zo=36283,Vo=36284,Zr=36285,Ho=36286,Od=3200,Kr=0,kd=1,li="",un="srgb",Jr="srgb-linear",jr="linear",Tt="srgb",xa=7680,Bd=519,zd=512,Vd=513,Hd=514,Wh=515,Gd=516,Wd=517,Xh=518,Yh=519,qh=35044,Gl="300 es",Tn=2e3,Vs=2001;function Xd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yd(){const i=Qr("canvas");return i.style.display="block",i}const Wl={};function ea(...i){const e="THREE."+i.shift();console.log(e,...i)}function $h(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function at(...i){i=$h(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function xt(...i){i=$h(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Kn(...i){const e=i.join(" ");e in Wl||(Wl[e]=!0,at(...i))}function qd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const $d={[so]:so,[ao]:co,[oo]:oo,[Bs]:lo,[ro]:ro,[co]:ao,[ho]:ho,[lo]:Bs};class ui{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xr=Math.PI/180,Go=180/Math.PI;function di(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qt[i&255]+Qt[i>>8&255]+Qt[i>>16&255]+Qt[i>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[t&63|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[n&255]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]).toLowerCase()}function ft(i,e,t){return Math.max(e,Math.min(t,i))}function Zd(i,e){return(i%e+e)%e}function ya(i,e,t){return(1-t)*i+t*e}function Wo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ca(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=ca(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Kh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;const t=ca(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const Kd={DEG2RAD:Xr},bl=class bl{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};bl.prototype.isVector2=!0;let Ne=bl;class hi{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],m=r[a+0],f=r[a+1],_=r[a+2],S=r[a+3];if(u!==S||l!==m||c!==f||h!==_){let d=l*m+c*f+h*_+u*S;d<0&&(m=-m,f=-f,_=-_,S=-S,d=-d);let g=1-o;if(d<.9995){const E=Math.acos(d),R=Math.sin(E);g=Math.sin(g*E)/R,o=Math.sin(o*E)/R,l=l*g+m*o,c=c*g+f*o,h=h*g+_*o,u=u*g+S*o}else{l=l*g+m*o,c=c*g+f*o,h=h*g+_*o,u=u*g+S*o;const E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],m=r[a+1],f=r[a+2],_=r[a+3];return e[t]=o*_+h*u+l*f-c*m,e[t+1]=l*_+h*m+c*u-o*f,e[t+2]=c*_+h*f+o*m-l*u,e[t+3]=h*_-o*u-l*m-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),m=l(n/2),f=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=m*h*u+c*f*_,this._y=c*f*u-m*h*_,this._z=c*h*_+m*f*u,this._w=c*h*u-m*f*_;break;case"YXZ":this._x=m*h*u+c*f*_,this._y=c*f*u-m*h*_,this._z=c*h*_-m*f*u,this._w=c*h*u+m*f*_;break;case"ZXY":this._x=m*h*u-c*f*_,this._y=c*f*u+m*h*_,this._z=c*h*_+m*f*u,this._w=c*h*u-m*f*_;break;case"ZYX":this._x=m*h*u-c*f*_,this._y=c*f*u+m*h*_,this._z=c*h*_-m*f*u,this._w=c*h*u+m*f*_;break;case"YZX":this._x=m*h*u+c*f*_,this._y=c*f*u+m*h*_,this._z=c*h*_-m*f*u,this._w=c*h*u-m*f*_;break;case"XZY":this._x=m*h*u-c*f*_,this._y=c*f*u-m*h*_,this._z=c*h*_+m*f*u,this._w=c*h*u+m*f*_;break;default:at("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],m=n+o+u;if(m>0){const f=.5/Math.sqrt(m+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const wl=class wl{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ma.copy(this).projectOnVector(e),this.sub(Ma)}reflect(e){return this.sub(Ma.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};wl.prototype.isVector3=!0;let F=wl;const Ma=new F,Xl=new hi,El=class El{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],m=n[2],f=n[5],_=n[8],S=s[0],d=s[3],g=s[6],E=s[1],R=s[4],T=s[7],P=s[2],v=s[5],p=s[8];return r[0]=a*S+o*E+l*P,r[3]=a*d+o*R+l*v,r[6]=a*g+o*T+l*p,r[1]=c*S+h*E+u*P,r[4]=c*d+h*R+u*v,r[7]=c*g+h*T+u*p,r[2]=m*S+f*E+_*P,r[5]=m*d+f*R+_*v,r[8]=m*g+f*T+_*p,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,m=o*l-h*r,f=c*r-a*l,_=t*u+n*m+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const S=1/_;return e[0]=u*S,e[1]=(s*c-h*n)*S,e[2]=(o*n-s*a)*S,e[3]=m*S,e[4]=(h*t-s*l)*S,e[5]=(s*r-o*t)*S,e[6]=f*S,e[7]=(n*l-c*t)*S,e[8]=(a*t-n*r)*S,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Kn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sa.makeScale(e,t)),this}rotate(e){return Kn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sa.makeRotation(-e)),this}translate(e,t){return Kn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};El.prototype.isMatrix3=!0;let ot=El;const Sa=new ot,Yl=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ql=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jd(){const i={enabled:!0,workingColorSpace:Jr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Tt&&(s.r=jn(s.r),s.g=jn(s.g),s.b=jn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Tt&&(s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===li?jr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Jr]:{primaries:e,whitePoint:n,transfer:jr,toXYZ:Yl,fromXYZ:ql,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:e,whitePoint:n,transfer:Tt,toXYZ:Yl,fromXYZ:ql,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),i}const vt=Jd();function jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ss(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ui;class jd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ui===void 0&&(Ui=Qr("canvas")),Ui.width=e.width,Ui.height=e.height;const s=Ui.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ui}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Qr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=jn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(jn(t[n]/255)*255):t[n]=jn(t[n]);return{data:t,width:e.width,height:e.height}}else return at("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Qd=0;class ul{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=di(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ba(s[a].image)):r.push(ba(s[a]))}else r=ba(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function ba(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?jd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(at("Texture: Unable to serialize Texture."),{})}let ef=0;const wa=new F;class nn extends ui{constructor(e=nn.DEFAULT_IMAGE,t=nn.DEFAULT_MAPPING,n=Zn,s=Zn,r=dn,a=rs,o=Nn,l=mn,c=nn.DEFAULT_ANISOTROPY,h=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=di(),this.name="",this.source=new ul(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wa).x}get height(){return this.source.getSize(wa).y}get depth(){return this.source.getSize(wa).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){at(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){at(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Oh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qr:e.x=e.x-Math.floor(e.x);break;case Zn:e.x=e.x<0?0:1;break;case uo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qr:e.y=e.y-Math.floor(e.y);break;case Zn:e.y=e.y<0?0:1;break;case uo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=Oh;nn.DEFAULT_ANISOTROPY=1;const Tl=class Tl{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=ft(e.w,-1,1);this.w=2*Math.acos(t);const n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],h=l[4],u=l[8],m=l[1],f=l[5],_=l[9],S=l[2],d=l[6],g=l[10];if(Math.abs(h-m)<.01&&Math.abs(u-S)<.01&&Math.abs(_-d)<.01){if(Math.abs(h+m)<.1&&Math.abs(u+S)<.1&&Math.abs(_+d)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const R=(c+1)/2,T=(f+1)/2,P=(g+1)/2,v=(h+m)/4,p=(u+S)/4,b=(_+d)/4;return R>T&&R>P?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=v/n,r=p/n):T>P?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=v/s,r=b/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=p/r,s=b/r),this.set(n,s,r,t),this}let E=Math.sqrt((d-_)*(d-_)+(u-S)*(u-S)+(m-h)*(m-h));return Math.abs(E)<.001&&(E=1),this.x=(d-_)/E,this.y=(u-S)/E,this.z=(m-h)/E,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Tl.prototype.isVector4=!0;let wt=Tl;class tf extends ui{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new nn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new ul(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Un extends tf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Jh extends nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class nf extends nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const la=class la{constructor(e,t,n,s,r,a,o,l,c,h,u,m,f,_,S,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,m,f,_,S,d)}set(e,t,n,s,r,a,o,l,c,h,u,m,f,_,S,d){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=m,g[3]=f,g[7]=_,g[11]=S,g[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new la().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Fi.setFromMatrixColumn(e,0).length(),r=1/Fi.setFromMatrixColumn(e,1).length(),a=1/Fi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const m=a*h,f=a*u,_=o*h,S=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+_*c,t[5]=m-S*c,t[9]=-o*l,t[2]=S-m*c,t[6]=_+f*c,t[10]=a*l}else if(e.order==="YXZ"){const m=l*h,f=l*u,_=c*h,S=c*u;t[0]=m+S*o,t[4]=_*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-_,t[6]=S+m*o,t[10]=a*l}else if(e.order==="ZXY"){const m=l*h,f=l*u,_=c*h,S=c*u;t[0]=m-S*o,t[4]=-a*u,t[8]=_+f*o,t[1]=f+_*o,t[5]=a*h,t[9]=S-m*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const m=a*h,f=a*u,_=o*h,S=o*u;t[0]=l*h,t[4]=_*c-f,t[8]=m*c+S,t[1]=l*u,t[5]=S*c+m,t[9]=f*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const m=a*l,f=a*c,_=o*l,S=o*c;t[0]=l*h,t[4]=S-m*u,t[8]=_*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+_,t[10]=m-S*u}else if(e.order==="XZY"){const m=a*l,f=a*c,_=o*l,S=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=m*u+S,t[5]=a*h,t[9]=f*u-_,t[2]=_*u-f,t[6]=o*h,t[10]=S*u+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sf,e,rf)}lookAt(e,t,n){const s=this.elements;return fn.subVectors(e,t),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),ii.crossVectors(n,fn),ii.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),ii.crossVectors(n,fn)),ii.normalize(),js.crossVectors(fn,ii),s[0]=ii.x,s[4]=js.x,s[8]=fn.x,s[1]=ii.y,s[5]=js.y,s[9]=fn.y,s[2]=ii.z,s[6]=js.z,s[10]=fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],m=n[9],f=n[13],_=n[2],S=n[6],d=n[10],g=n[14],E=n[3],R=n[7],T=n[11],P=n[15],v=s[0],p=s[4],b=s[8],D=s[12],C=s[1],N=s[5],H=s[9],U=s[13],W=s[2],q=s[6],le=s[10],Y=s[14],ae=s[3],te=s[7],O=s[11],he=s[15];return r[0]=a*v+o*C+l*W+c*ae,r[4]=a*p+o*N+l*q+c*te,r[8]=a*b+o*H+l*le+c*O,r[12]=a*D+o*U+l*Y+c*he,r[1]=h*v+u*C+m*W+f*ae,r[5]=h*p+u*N+m*q+f*te,r[9]=h*b+u*H+m*le+f*O,r[13]=h*D+u*U+m*Y+f*he,r[2]=_*v+S*C+d*W+g*ae,r[6]=_*p+S*N+d*q+g*te,r[10]=_*b+S*H+d*le+g*O,r[14]=_*D+S*U+d*Y+g*he,r[3]=E*v+R*C+T*W+P*ae,r[7]=E*p+R*N+T*q+P*te,r[11]=E*b+R*H+T*le+P*O,r[15]=E*D+R*U+T*Y+P*he,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],m=e[10],f=e[14],_=e[3],S=e[7],d=e[11],g=e[15],E=l*f-c*m,R=o*f-c*u,T=o*m-l*u,P=a*f-c*h,v=a*m-l*h,p=a*u-o*h;return t*(S*E-d*R+g*T)-n*(_*E-d*P+g*v)+s*(_*R-S*P+g*p)-r*(_*T-S*v+d*p)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],m=e[10],f=e[11],_=e[12],S=e[13],d=e[14],g=e[15],E=t*o-n*a,R=t*l-s*a,T=t*c-r*a,P=n*l-s*o,v=n*c-r*o,p=s*c-r*l,b=h*S-u*_,D=h*d-m*_,C=h*g-f*_,N=u*d-m*S,H=u*g-f*S,U=m*g-f*d,W=E*U-R*H+T*N+P*C-v*D+p*b;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const q=1/W;return e[0]=(o*U-l*H+c*N)*q,e[1]=(s*H-n*U-r*N)*q,e[2]=(S*p-d*v+g*P)*q,e[3]=(m*v-u*p-f*P)*q,e[4]=(l*C-a*U-c*D)*q,e[5]=(t*U-s*C+r*D)*q,e[6]=(d*T-_*p-g*R)*q,e[7]=(h*p-m*T+f*R)*q,e[8]=(a*H-o*C+c*b)*q,e[9]=(n*C-t*H-r*b)*q,e[10]=(_*v-S*T+g*E)*q,e[11]=(u*T-h*v-f*E)*q,e[12]=(o*D-a*N-l*b)*q,e[13]=(t*N-n*D+s*b)*q,e[14]=(S*R-_*P-d*E)*q,e[15]=(h*P-u*R+m*E)*q,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,m=r*c,f=r*h,_=r*u,S=a*h,d=a*u,g=o*u,E=l*c,R=l*h,T=l*u,P=n.x,v=n.y,p=n.z;return s[0]=(1-(S+g))*P,s[1]=(f+T)*P,s[2]=(_-R)*P,s[3]=0,s[4]=(f-T)*v,s[5]=(1-(m+g))*v,s[6]=(d+E)*v,s[7]=0,s[8]=(_+R)*p,s[9]=(d-E)*p,s[10]=(1-(m+S))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Fi.set(s[0],s[1],s[2]).length();const o=Fi.set(s[4],s[5],s[6]).length(),l=Fi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Mn.copy(this);const c=1/a,h=1/o,u=1/l;return Mn.elements[0]*=c,Mn.elements[1]*=c,Mn.elements[2]*=c,Mn.elements[4]*=h,Mn.elements[5]*=h,Mn.elements[6]*=h,Mn.elements[8]*=u,Mn.elements[9]*=u,Mn.elements[10]*=u,t.setFromRotationMatrix(Mn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Tn,l=!1){const c=this.elements,h=2*r/(t-e),u=2*r/(n-s),m=(t+e)/(t-e),f=(n+s)/(n-s);let _,S;if(l)_=r/(a-r),S=a*r/(a-r);else if(o===Tn)_=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===Vs)_=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Tn,l=!1){const c=this.elements,h=2/(t-e),u=2/(n-s),m=-(t+e)/(t-e),f=-(n+s)/(n-s);let _,S;if(l)_=1/(a-r),S=a/(a-r);else if(o===Tn)_=-2/(a-r),S=-(a+r)/(a-r);else if(o===Vs)_=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=_,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};la.prototype.isMatrix4=!0;let bt=la;const Fi=new F,Mn=new bt,sf=new F(0,0,0),rf=new F(1,1,1),ii=new F,js=new F,fn=new F,$l=new bt,Zl=new hi;class ei{constructor(e=0,t=0,n=0,s=ei.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],m=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ft(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ft(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(m,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:at("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return $l.makeRotationFromQuaternion(e),this.setFromRotationMatrix($l,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zl.setFromEuler(this),this.setFromQuaternion(Zl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ei.DEFAULT_ORDER="XYZ";class dl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let af=0;const Kl=new F,Oi=new hi,zn=new bt,Qs=new F,gs=new F,of=new F,lf=new hi,Jl=new F(1,0,0),jl=new F(0,1,0),Ql=new F(0,0,1),ec={type:"added"},cf={type:"removed"},ki={type:"childadded",child:null},Ea={type:"childremoved",child:null};let Ta=!0,Aa=!0;class ln extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ln.DEFAULT_UP.clone();const e=new F,t=new ei,n=new hi,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new bt},normalMatrix:{value:new ot}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=Ta,this.matrixWorldAutoUpdate=Aa,this.matrixWorldNeedsUpdate=!1,this.layers=new dl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Oi.setFromAxisAngle(e,t),this.quaternion.multiply(Oi),this}rotateOnWorldAxis(e,t){return Oi.setFromAxisAngle(e,t),this.quaternion.premultiply(Oi),this}rotateX(e){return this.rotateOnAxis(Jl,e)}rotateY(e){return this.rotateOnAxis(jl,e)}rotateZ(e){return this.rotateOnAxis(Ql,e)}translateOnAxis(e,t){return Kl.copy(e).applyQuaternion(this.quaternion),this.position.add(Kl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Jl,e)}translateY(e){return this.translateOnAxis(jl,e)}translateZ(e){return this.translateOnAxis(Ql,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Qs.copy(e):Qs.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(gs,Qs,this.up):zn.lookAt(Qs,gs,this.up),this.quaternion.setFromRotationMatrix(zn),s&&(zn.extractRotation(s.matrixWorld),Oi.setFromRotationMatrix(zn),this.quaternion.premultiply(Oi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(xt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ec),ki.child=e,this.dispatchEvent(ki),ki.child=null):xt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cf),Ea.child=e,this.dispatchEvent(Ea),Ea.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zn.multiply(e.parent.matrixWorld)),e.applyMatrix4(zn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ec),ki.child=e,this.dispatchEvent(ki),ki.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,e,of),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,lf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),m=a(e.skeletons),f=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),m.length>0&&(n.skeletons=m),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ta}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ta=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Aa}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Aa=e}}ln.DEFAULT_UP=new F(0,1,0);class Zt extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}}const hf={type:"move"};class Ra{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const S of e.hand.values()){const d=t.getJointPose(S,n),g=this._getHandJoint(c,S);d!==null&&(g.matrix.fromArray(d.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=d.radius),g.visible=d!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],m=h.position.distanceTo(u.position),f=.02,_=.005;c.inputState.pinching&&m>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&m<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Zt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const jh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sn={h:0,s:0,l:0},_i={h:0,s:0,l:0};function Ca(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class ht{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=vt.workingColorSpace){return this.r=e,this.g=t,this.b=n,vt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=vt.workingColorSpace){if(e=Zd(e,1),t=ft(t,0,1),n=ft(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ca(a,r,e+1/3),this.g=Ca(a,r,e),this.b=Ca(a,r,e-1/3)}return vt.colorSpaceToWorking(this,s),this}setStyle(e,t=un){function n(r){r!==void 0&&parseFloat(r)<1&&at("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:at("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);at("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=un){const n=jh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):at("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=jn(e.r),this.g=jn(e.g),this.b=jn(e.b),this}copyLinearToSRGB(e){return this.r=ss(e.r),this.g=ss(e.g),this.b=ss(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=un){return vt.workingToColorSpace(en.copy(this),e),Math.round(ft(en.r*255,0,255))*65536+Math.round(ft(en.g*255,0,255))*256+Math.round(ft(en.b*255,0,255))}getHexString(e=un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.workingToColorSpace(en.copy(this),t);const n=en.r,s=en.g,r=en.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=vt.workingColorSpace){return vt.workingToColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=un){vt.workingToColorSpace(en.copy(this),e);const t=en.r,n=en.g,s=en.b;return e!==un?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Sn),this.setHSL(Sn.h+e,Sn.s+t,Sn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Sn),e.getHSL(_i),Sn.s===0&&(Sn.h=_i.h),_i.s===0&&(_i.h=Sn.h);const n=ya(Sn.h,_i.h,t),s=ya(Sn.s,_i.s,t),r=ya(Sn.l,_i.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const en=new ht;ht.NAMES=jh;class Qh extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const bn=new F,Vn=new F,Pa=new F,Hn=new F,Bi=new F,zi=new F,tc=new F,La=new F,Da=new F,Ia=new F,Na=new wt,Ua=new wt,Fa=new wt;class $n{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),bn.subVectors(e,t),s.cross(bn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){bn.subVectors(s,t),Vn.subVectors(n,t),Pa.subVectors(e,t);const a=bn.dot(bn),o=bn.dot(Vn),l=bn.dot(Pa),c=Vn.dot(Vn),h=Vn.dot(Pa),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const m=1/u,f=(c*l-o*h)*m,_=(a*h-o*l)*m;return r.set(1-f-_,_,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Hn)===null?!1:Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Hn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hn.x),l.addScaledVector(a,Hn.y),l.addScaledVector(o,Hn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Na.setScalar(0),Ua.setScalar(0),Fa.setScalar(0),Na.fromBufferAttribute(e,t),Ua.fromBufferAttribute(e,n),Fa.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Na,r.x),a.addScaledVector(Ua,r.y),a.addScaledVector(Fa,r.z),a}static isFrontFacing(e,t,n,s){return bn.subVectors(n,t),Vn.subVectors(e,t),bn.cross(Vn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bn.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),bn.cross(Vn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return $n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return $n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return $n.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return $n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return $n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Bi.subVectors(s,n),zi.subVectors(r,n),La.subVectors(e,n);const l=Bi.dot(La),c=zi.dot(La);if(l<=0&&c<=0)return t.copy(n);Da.subVectors(e,s);const h=Bi.dot(Da),u=zi.dot(Da);if(h>=0&&u<=h)return t.copy(s);const m=l*u-h*c;if(m<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Bi,a);Ia.subVectors(e,r);const f=Bi.dot(Ia),_=zi.dot(Ia);if(_>=0&&f<=_)return t.copy(r);const S=f*c-l*_;if(S<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(n).addScaledVector(zi,o);const d=h*_-f*u;if(d<=0&&u-h>=0&&f-_>=0)return tc.subVectors(r,s),o=(u-h)/(u-h+(f-_)),t.copy(s).addScaledVector(tc,o);const g=1/(d+S+m);return a=S*g,o=m*g,t.copy(n).addScaledVector(Bi,a).addScaledVector(zi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ii{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,wn):wn.fromBufferAttribute(r,a),wn.applyMatrix4(e.matrixWorld),this.expandByPoint(wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),er.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),er.copy(n.boundingBox)),er.applyMatrix4(e.matrixWorld),this.union(er)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,wn),wn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(_s),tr.subVectors(this.max,_s),Vi.subVectors(e.a,_s),Hi.subVectors(e.b,_s),Gi.subVectors(e.c,_s),!Oa(uf,Vi,Hi,Gi,tr)))return!1;si.subVectors(Hi,Vi),ri.subVectors(Gi,Hi),vi.subVectors(Vi,Gi);let t=[0,-si.z,si.y,0,-ri.z,ri.y,0,-vi.z,vi.y,si.z,0,-si.x,ri.z,0,-ri.x,vi.z,0,-vi.x,-si.y,si.x,0,-ri.y,ri.x,0,-vi.y,vi.x,0];return Oa(t,Vi,Hi,Gi,tr)?(nr.crossVectors(si,ri),t=[nr.x,nr.y,nr.z],Oa(t,Vi,Hi,Gi,tr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Gn=[new F,new F,new F,new F,new F,new F,new F,new F],wn=new F,er=new Ii,Vi=new F,Hi=new F,Gi=new F,si=new F,ri=new F,vi=new F,_s=new F,tr=new F,nr=new F,xi=new F,uf=[1,0,0,0,1,0,0,0,1];function Oa(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){xi.fromArray(i,r);const o=s.x*Math.abs(xi.x)+s.y*Math.abs(xi.y)+s.z*Math.abs(xi.z),l=e.dot(xi),c=t.dot(xi),h=n.dot(xi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const kt=new F,ir=new Ne;let df=0;class Kt extends ui{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:df++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=qh,this.updateRanges=[],this.gpuType=xn,this.version=0,this._normalizationScale=e!==void 0?ca(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ir.fromBufferAttribute(this,t),ir.applyMatrix3(e),this.setXY(t,ir.x,ir.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zh(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Kh(e,this.array)}}class eu extends Kt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class tu extends Kt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class At extends Kt{constructor(e,t,n){super(new Float32Array(e),t,n)}}const ff=new Ii,vs=new F,ka=new F;class us{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):ff.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vs.subVectors(e,this.center);const t=vs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(vs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ka.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vs.copy(e.center).add(ka)),this.expandByPoint(vs.copy(e.center).sub(ka))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let pf=0;const gn=new bt,Ba=new ln,Wi=new F,pn=new Ii,xs=new Ii,Cn=new F,sr=new F,rr=new F;class Xt extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Xd(e)?tu:eu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ot().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return gn.makeRotationFromQuaternion(e),this.applyMatrix4(gn),this}rotateX(e){return gn.makeRotationX(e),this.applyMatrix4(gn),this}rotateY(e){return gn.makeRotationY(e),this.applyMatrix4(gn),this}rotateZ(e){return gn.makeRotationZ(e),this.applyMatrix4(gn),this}translate(e,t,n){return gn.makeTranslation(e,t,n),this.applyMatrix4(gn),this}scale(e,t,n){return gn.makeScale(e,t,n),this.applyMatrix4(gn),this}lookAt(e){return Ba.lookAt(e),Ba.updateMatrix(),this.applyMatrix4(Ba.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wi).negate(),this.translate(Wi.x,Wi.y,Wi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new At(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&at("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(sr.addVectors(this.boundingBox.min,pn.min),rr.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(sr),this.boundingBox.expandByPoint(rr)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new us);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const n=this.boundingSphere.center;if(pn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];xs.setFromBufferAttribute(o),this.morphTargetsRelative?(sr.addVectors(pn.min,xs.min),rr.addVectors(pn.max,xs.max),pn.expandByPoint(sr),pn.expandByPoint(rr)):(pn.expandByPoint(xs.min),pn.expandByPoint(xs.max))}pn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Cn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Cn));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Cn.fromBufferAttribute(o,c),l&&(Wi.fromBufferAttribute(e,c),Cn.add(Wi)),s=Math.max(s,n.distanceToSquared(Cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Kt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new F,l[D]=new F;const h=new F,u=new F,m=new F,f=new Ne,_=new Ne,S=new Ne,d=new F,g=new F;function E(D,C,N){c[D]=c[C]=c[N]=1,h.fromBufferAttribute(n,D),u.fromBufferAttribute(n,C),m.fromBufferAttribute(n,N),f.fromBufferAttribute(r,D),_.fromBufferAttribute(r,C),S.fromBufferAttribute(r,N),u.sub(h),m.sub(h),_.sub(f),S.sub(f);const H=1/(_.x*S.y-S.x*_.y);isFinite(H)&&(d.copy(u).multiplyScalar(S.y).addScaledVector(m,-_.y).multiplyScalar(H),g.copy(m).multiplyScalar(_.x).addScaledVector(u,-S.x).multiplyScalar(H),o[D].add(d),o[C].add(d),o[N].add(d),l[D].add(g),l[C].add(g),l[N].add(g))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let D=0,C=R.length;D<C;++D){const N=R[D],H=N.start,U=N.count;for(let W=H,q=Math.min(e.count,H+U);W<q;W+=3)E(e.getX(W+0),e.getX(W+1),e.getX(W+2))}const T=new F,P=new F,v=new F,p=new F;function b(D){v.fromBufferAttribute(s,D),p.copy(v);const C=o[D];T.copy(C),T.sub(v.multiplyScalar(v.dot(C))).normalize(),T.lengthSq()===0&&(Math.abs(p.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(p,T).normalize()),P.crossVectors(p,C);const H=P.dot(l[D])<0?-1:1;a.setXYZW(D,T.x,T.y,T.z,H)}for(let D=0,C=n.count;D<C;++D)c[D]&&b(D);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Kt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let m=0,f=n.count;m<f;m++)n.setXYZ(m,0,0,0);const s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(e)for(let m=0,f=e.count;m<f;m+=3){const _=e.getX(m+0),S=e.getX(m+1),d=e.getX(m+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,S),a.fromBufferAttribute(t,d),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,d),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let m=0,f=t.count;m<f;m+=3)s.fromBufferAttribute(t,m+0),r.fromBufferAttribute(t,m+1),a.fromBufferAttribute(t,m+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(m+0,h.x,h.y,h.z),n.setXYZ(m+1,h.x,h.y,h.z),n.setXYZ(m+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Cn.fromBufferAttribute(e,t),Cn.normalize(),e.setXYZ(t,Cn.x,Cn.y,Cn.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,m=new c.constructor(l.length*h);let f=0,_=0;for(let S=0,d=l.length;S<d;S++){o.isInterleavedBufferAttribute?f=l[S]*o.data.stride+o.offset:f=l[S]*h;for(let g=0;g<h;g++)m[_++]=c[f++]}return new Kt(m,h,u)}if(this.index===null)return at("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Xt,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const m=c[h],f=e(m,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,m=c.length;u<m;u++){const f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let m=0,f=u.length;m<f;m++)h.push(u[m].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class mf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=qh,this.updateRanges=[],this.version=0,this.uuid=di()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=nc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=nc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function nc(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=di()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const rn=new F;class ta{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?ca(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ea("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Kt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ta(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ea("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zh(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Kh(e,this.data.array)}}const za=new F,gf=new F,_f=new ot;class Yn{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=za.subVectors(n,t).cross(gf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(za),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||_f.getNormalMatrix(e),s=this.coplanarPoint(za).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let vf=0;class fi extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vf++}),this.uuid=di(),this.name="",this.type="Material",this.blending=Us,this.side=Ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ch,this.blendDst=Ph,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ht(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xa,this.stencilZFail=xa,this.stencilZPass=xa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){at(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){at(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ht().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Yn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ne().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ne().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Xo extends fi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ht(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Xi;const ys=new F,Yi=new F,qi=new F,$i=new Ne,Ms=new Ne,nu=new bt,ar=new F,Ss=new F,or=new F,ic=new Ne,Va=new Ne,sc=new Ne;class rc extends ln{constructor(e=new Xo){if(super(),this.isSprite=!0,this.type="Sprite",Xi===void 0){Xi=new Xt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new mf(t,5);Xi.setIndex([0,1,2,0,2,3]),Xi.setAttribute("position",new ta(n,3,0,!1)),Xi.setAttribute("uv",new ta(n,2,3,!1))}this.geometry=Xi,this.material=e,this.center=new Ne(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&xt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Yi.setFromMatrixScale(this.matrixWorld),nu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),qi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Yi.multiplyScalar(-qi.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;lr(ar.set(-.5,-.5,0),qi,a,Yi,s,r),lr(Ss.set(.5,-.5,0),qi,a,Yi,s,r),lr(or.set(.5,.5,0),qi,a,Yi,s,r),ic.set(0,0),Va.set(1,0),sc.set(1,1);let o=e.ray.intersectTriangle(ar,Ss,or,!1,ys);if(o===null&&(lr(Ss.set(-.5,.5,0),qi,a,Yi,s,r),Va.set(0,1),o=e.ray.intersectTriangle(ar,or,Ss,!1,ys),o===null))return;const l=e.ray.origin.distanceTo(ys);l<e.near||l>e.far||t.push({distance:l,point:ys.clone(),uv:$n.getInterpolation(ys,ar,Ss,or,ic,Va,sc,new Ne),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}}function lr(i,e,t,n,s,r){$i.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ms.x=r*$i.x-s*$i.y,Ms.y=s*$i.x+r*$i.y):Ms.copy($i),i.copy(e),i.x+=Ms.x,i.y+=Ms.y,i.applyMatrix4(nu)}const Wn=new F,Ha=new F,cr=new F,hr=new F;class ha{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Wn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wn.copy(this.origin).addScaledVector(this.direction,t),Wn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ha.copy(e).add(t).multiplyScalar(.5),cr.copy(t).sub(e).normalize(),hr.copy(this.origin).sub(Ha);const r=e.distanceTo(t)*.5,a=-this.direction.dot(cr),o=hr.dot(this.direction),l=-hr.dot(cr),c=hr.lengthSq(),h=Math.abs(1-a*a);let u,m,f,_;if(h>0)if(u=a*l-o,m=a*o-l,_=r*h,u>=0)if(m>=-_)if(m<=_){const S=1/h;u*=S,m*=S,f=u*(u+a*m+2*o)+m*(a*u+m+2*l)+c}else m=r,u=Math.max(0,-(a*m+o)),f=-u*u+m*(m+2*l)+c;else m=-r,u=Math.max(0,-(a*m+o)),f=-u*u+m*(m+2*l)+c;else m<=-_?(u=Math.max(0,-(-a*r+o)),m=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+m*(m+2*l)+c):m<=_?(u=0,m=Math.min(Math.max(-r,-l),r),f=m*(m+2*l)+c):(u=Math.max(0,-(a*r+o)),m=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+m*(m+2*l)+c);else m=a>0?-r:r,u=Math.max(0,-(a*m+o)),f=-u*u+m*(m+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ha).addScaledVector(cr,m),f}intersectSphere(e,t){if(e.radius<0)return null;Wn.subVectors(e.center,this.origin);const n=Wn.dot(this.direction),s=Wn.dot(Wn)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,m=this.origin;return c>=0?(n=(e.min.x-m.x)*c,s=(e.max.x-m.x)*c):(n=(e.max.x-m.x)*c,s=(e.min.x-m.x)*c),h>=0?(r=(e.min.y-m.y)*h,a=(e.max.y-m.y)*h):(r=(e.max.y-m.y)*h,a=(e.min.y-m.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-m.z)*u,l=(e.max.z-m.z)*u):(o=(e.max.z-m.z)*u,l=(e.min.z-m.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Wn)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,m=e.y-a.y,f=e.z-a.z,_=t.x-a.x,S=t.y-a.y,d=t.z-a.z,g=n.x-a.x,E=n.y-a.y,R=n.z-a.z,T=Math.abs(l),P=Math.abs(c),v=Math.abs(h);let p,b,D,C,N,H,U,W,q,le,Y,ae;if(T>=P&&T>=v?(D=l,H=u,q=_,ae=g,l>=0?(p=c,b=h,C=m,N=f,U=S,W=d,le=E,Y=R):(p=h,b=c,C=f,N=m,U=d,W=S,le=R,Y=E)):P>=v?(D=c,H=m,q=S,ae=E,c>=0?(p=h,b=l,C=f,N=u,U=d,W=_,le=R,Y=g):(p=l,b=h,C=u,N=f,U=_,W=d,le=g,Y=R)):(D=h,H=f,q=d,ae=R,h>=0?(p=l,b=c,C=u,N=m,U=_,W=S,le=g,Y=E):(p=c,b=l,C=m,N=u,U=S,W=_,le=E,Y=g)),D===0)return null;const te=p/D,O=b/D,he=1/D,Q=C-te*H,Fe=N-O*H,G=U-te*q,I=W-O*q,se=le-te*ae,Ae=Y-O*ae,ie=se*I-Ae*G,be=Q*Ae-Fe*se,$=G*Fe-I*Q;if(s){if(ie<0||be<0||$<0)return null}else if((ie<0||be<0||$<0)&&(ie>0||be>0||$>0))return null;const Z=ie+be+$;if(Z===0)return null;const ye=he*(ie*H+be*q+$*ae);return(Z>0?ye<0:ye>0)?null:this.at(ye/Z,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class xf extends fi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ac=new bt,yi=new ha,ur=new us,oc=new F,dr=new F,fr=new F,pr=new F,lc=new F,cc=new F,hc=new F,mr=new Ne,gr=new Ne,_r=new Ne,Ga=new wt,vr=new wt,uc=new F,xr=new F;class it extends ln{constructor(e=new Xt,t=new xf){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){const s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);const l=this.morphTargetInfluences;if(a&&l){vr.setScalar(0);for(let c=0,h=a.length;c<h;c++){const u=l[c];u!==0&&(Ga.fromBufferAttribute(a[c],t),o?vr.addScaledVector(Ga,u):vr.addScaledVector(Ga.sub(n),u))}n.add(vr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ur.copy(n.boundingSphere),ur.applyMatrix4(r),yi.copy(e.ray).recast(e.near),!(ur.containsPoint(yi.origin)===!1&&(yi.intersectSphere(ur,oc)===null||yi.origin.distanceToSquared(oc)>(e.far-e.near)**2))&&(ac.copy(r).invert(),yi.copy(e.ray).applyMatrix4(ac),!(n.boundingBox!==null&&yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,yi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,m=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,S=m.length;_<S;_++){const d=m[_],g=a[d.materialIndex],E=Math.max(d.start,f.start),R=Math.min(o.count,Math.min(d.start+d.count,f.start+f.count));for(let T=E,P=R;T<P;T+=3){const v=o.getX(T),p=o.getX(T+1),b=o.getX(T+2);s=yr(this,g,e,n,c,h,u,v,p,b),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{const _=Math.max(0,f.start),S=Math.min(o.count,f.start+f.count);for(let d=_,g=S;d<g;d+=3){const E=o.getX(d),R=o.getX(d+1),T=o.getX(d+2);s=yr(this,a,e,n,c,h,u,E,R,T),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,S=m.length;_<S;_++){const d=m[_],g=a[d.materialIndex],E=Math.max(d.start,f.start),R=Math.min(l.count,Math.min(d.start+d.count,f.start+f.count));for(let T=E,P=R;T<P;T+=3){const v=T,p=T+1,b=T+2;s=yr(this,g,e,n,c,h,u,v,p,b),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{const _=Math.max(0,f.start),S=Math.min(l.count,f.start+f.count);for(let d=_,g=S;d<g;d+=3){const E=d,R=d+1,T=d+2;s=yr(this,a,e,n,c,h,u,E,R,T),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}}function yf(i,e,t,n,s,r,a,o){let l;if(e.side===on?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ai,o),l===null)return null;xr.copy(o),xr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(xr);return c<t.near||c>t.far?null:{distance:c,point:xr.clone(),object:i}}function yr(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,dr),i.getVertexAttribute("position",l,fr),i.getVertexAttribute("position",c,pr);const h=yf(i,e,t,n,dr,fr,pr,uc);if(h){const u=new F;$n.getBarycoord(uc,dr,fr,pr,u),s&&(i.getVertexAttribute("uv",o,mr),i.getVertexAttribute("uv",l,gr),i.getVertexAttribute("uv",c,_r),h.uv=new Ne().addScaledVector(mr,u.x).addScaledVector(gr,u.y).addScaledVector(_r,u.z)),r&&(i.getVertexAttribute("uv1",o,mr),i.getVertexAttribute("uv1",l,gr),i.getVertexAttribute("uv1",c,_r),h.uv1=new Ne().addScaledVector(mr,u.x).addScaledVector(gr,u.y).addScaledVector(_r,u.z)),a&&(i.getVertexAttribute("normal",o,lc),i.getVertexAttribute("normal",l,cc),i.getVertexAttribute("normal",c,hc),h.normal=new F().addScaledVector(lc,u.x).addScaledVector(cc,u.y).addScaledVector(hc,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const m={a:o,b:l,c,normal:new F,materialIndex:0};$n.getNormal(dr,fr,pr,m.normal),h.face=m,h.barycoord=u}return h}class iu extends nn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Ft,h=Ft,u,m){super(null,a,o,l,c,h,s,r,u,m),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class dc extends Kt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Zi=new bt,fc=new bt,Mr=[],pc=new Ii,Mf=new bt,bs=new it,ws=new us;class Sf extends it{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new dc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Mf)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ii),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zi),pc.copy(e.boundingBox).applyMatrix4(Zi),this.boundingBox.union(pc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new us),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zi),ws.copy(e.boundingSphere).applyMatrix4(Zi),this.boundingSphere.union(ws)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(bs.geometry=this.geometry,bs.material=this.material,bs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ws.copy(this.boundingSphere),ws.applyMatrix4(n),e.ray.intersectsSphere(ws)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Zi),fc.multiplyMatrices(n,Zi),bs.matrixWorld=fc,bs.raycast(e,Mr);for(let a=0,o=Mr.length;a<o;a++){const l=Mr[a];l.instanceId=r,l.object=this,t.push(l)}Mr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new dc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new iu(new Float32Array(s*this.count),s,this.count,ol,xn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Mi=new us,bf=new Ne(.5,.5),Sr=new F;class Hs{constructor(e=new Yn,t=new Yn,n=new Yn,s=new Yn,r=new Yn,a=new Yn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Tn,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],m=r[6],f=r[7],_=r[8],S=r[9],d=r[10],g=r[11],E=r[12],R=r[13],T=r[14],P=r[15];if(s[0].setComponents(c-a,f-h,g-_,P-E).normalize(),s[1].setComponents(c+a,f+h,g+_,P+E).normalize(),s[2].setComponents(c+o,f+u,g+S,P+R).normalize(),s[3].setComponents(c-o,f-u,g-S,P-R).normalize(),n)s[4].setComponents(l,m,d,T).normalize(),s[5].setComponents(c-l,f-m,g-d,P-T).normalize();else if(s[4].setComponents(c-l,f-m,g-d,P-T).normalize(),t===Tn)s[5].setComponents(c+l,f+m,g+d,P+T).normalize();else if(t===Vs)s[5].setComponents(l,m,d,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(e){Mi.center.set(0,0,0);const t=bf.distanceTo(e.center);return Mi.radius=.7071067811865476+t,Mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Sr.x=s.normal.x>0?e.max.x:e.min.x,Sr.y=s.normal.y>0?e.max.y:e.min.y,Sr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Sr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const mc=new bt;class fl{constructor(){this.coordinateSystem=Tn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];mc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Hs),n[s].setFromProjectionMatrix(mc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Hs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new fl().copy(this)}}class su extends fi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const na=new F,ia=new F,gc=new bt,Es=new ha,br=new us,Wa=new F,_c=new F;class wf extends ln{constructor(e=new Xt,t=new su){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)na.fromBufferAttribute(t,s-1),ia.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=na.distanceTo(ia);e.setAttribute("lineDistance",new At(n,1))}else at("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),br.copy(n.boundingSphere),br.applyMatrix4(s),br.radius+=r,e.ray.intersectsSphere(br)===!1)return;gc.copy(s).invert(),Es.copy(e.ray).applyMatrix4(gc);const o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,m=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let S=f,d=_-1;S<d;S+=c){const g=h.getX(S),E=h.getX(S+1),R=wr(this,e,Es,l,g,E,S);R&&t.push(R)}if(this.isLineLoop){const S=h.getX(_-1),d=h.getX(f),g=wr(this,e,Es,l,S,d,_-1);g&&t.push(g)}}else{const f=Math.max(0,a.start),_=Math.min(m.count,a.start+a.count);for(let S=f,d=_-1;S<d;S+=c){const g=wr(this,e,Es,l,S,S+1,S);g&&t.push(g)}if(this.isLineLoop){const S=wr(this,e,Es,l,_-1,f,_-1);S&&t.push(S)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function wr(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(na.fromBufferAttribute(o,s),ia.fromBufferAttribute(o,r),t.distanceSqToSegment(na,ia,Wa,_c)>n)return;Wa.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Wa);if(!(c<e.near||c>e.far))return{distance:c,point:_c.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}class ru extends nn{constructor(e=[],t=ci,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class au extends nn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class os extends nn{constructor(e,t,n=On,s,r,a,o=Ft,l=Ft,c,h=Qn,u=1){if(h!==Qn&&h!==qn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const m={width:e,height:t,depth:u};super(m,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ul(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class ou extends os{constructor(e,t=On,n=ci,s,r,a=Ft,o=Ft,l,c=Qn){const h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class lu extends nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class An extends Xt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let m=0,f=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new At(c,3)),this.setAttribute("normal",new At(h,3)),this.setAttribute("uv",new At(u,2));function _(S,d,g,E,R,T,P,v,p,b,D){const C=T/p,N=P/b,H=T/2,U=P/2,W=v/2,q=p+1,le=b+1;let Y=0,ae=0;const te=new F;for(let O=0;O<le;O++){const he=O*N-U;for(let Q=0;Q<q;Q++){const Fe=Q*C-H;te[S]=Fe*E,te[d]=he*R,te[g]=W,c.push(te.x,te.y,te.z),te[S]=0,te[d]=0,te[g]=v>0?1:-1,h.push(te.x,te.y,te.z),u.push(Q/p),u.push(1-O/b),Y+=1}}for(let O=0;O<b;O++)for(let he=0;he<p;he++){const Q=m+he+q*O,Fe=m+he+q*(O+1),G=m+(he+1)+q*(O+1),I=m+(he+1)+q*O;l.push(Q,Fe,I),l.push(Fe,G,I),ae+=6}o.addGroup(f,ae,D),f+=ae,m+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new An(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Zs extends Xt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],m=[],f=[];let _=0;const S=[],d=n/2;let g=0;E(),a===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(h),this.setAttribute("position",new At(u,3)),this.setAttribute("normal",new At(m,3)),this.setAttribute("uv",new At(f,2));function E(){const T=new F,P=new F;let v=0;const p=(t-e)/n;for(let b=0;b<=r;b++){const D=[],C=b/r,N=C*(t-e)+e;for(let H=0;H<=s;H++){const U=H/s,W=U*l+o,q=Math.sin(W),le=Math.cos(W);P.x=N*q,P.y=-C*n+d,P.z=N*le,u.push(P.x,P.y,P.z),T.set(q,p,le).normalize(),m.push(T.x,T.y,T.z),f.push(U,1-C),D.push(_++)}S.push(D)}for(let b=0;b<s;b++)for(let D=0;D<r;D++){const C=S[D][b],N=S[D+1][b],H=S[D+1][b+1],U=S[D][b+1];(e>0||D!==0)&&(h.push(C,N,U),v+=3),(t>0||D!==r-1)&&(h.push(N,H,U),v+=3)}c.addGroup(g,v,0),g+=v}function R(T){const P=_,v=new Ne,p=new F;let b=0;const D=T===!0?e:t,C=T===!0?1:-1;for(let H=1;H<=s;H++)u.push(0,d*C,0),m.push(0,C,0),f.push(.5,.5),_++;const N=_;for(let H=0;H<=s;H++){const W=H/s*l+o,q=Math.cos(W),le=Math.sin(W);p.x=D*le,p.y=d*C,p.z=D*q,u.push(p.x,p.y,p.z),m.push(0,C,0),v.x=q*.5+.5,v.y=le*.5*C+.5,f.push(v.x,v.y),_++}for(let H=0;H<s;H++){const U=P+H,W=N+H;T===!0?h.push(W,W+1,U):h.push(W+1,W,U),b+=3}c.addGroup(g,b,T===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zs(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Bn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){at("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],m=n[s+1]-h,f=(a-h)/m;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Ne:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new F,s=[],r=[],a=[],o=new F,l=new bt;for(let f=0;f<=e;f++){const _=f/e;s[f]=this.getTangentAt(_,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),m=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),m<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const _=Math.acos(ft(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,_))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ft(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],f*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class pl extends Bn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ne){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),m=l-this.aX,f=c-this.aY;l=m*h-f*u+this.aX,c=m*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Ef extends pl{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function ml(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let m=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;m*=h,f*=h,s(a,o,m,f)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const vc=new F,xc=new F,Xa=new ml,Ya=new ml,qa=new ml;class cu extends Bn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(xc.subVectors(s[0],s[1]).add(s[0]),c=xc);const u=s[o%r],m=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(vc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=vc),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(u),f),S=Math.pow(u.distanceToSquared(m),f),d=Math.pow(m.distanceToSquared(h),f);S<1e-4&&(S=1),_<1e-4&&(_=S),d<1e-4&&(d=S),Xa.initNonuniformCatmullRom(c.x,u.x,m.x,h.x,_,S,d),Ya.initNonuniformCatmullRom(c.y,u.y,m.y,h.y,_,S,d),qa.initNonuniformCatmullRom(c.z,u.z,m.z,h.z,_,S,d)}else this.curveType==="catmullrom"&&(Xa.initCatmullRom(c.x,u.x,m.x,h.x,this.tension),Ya.initCatmullRom(c.y,u.y,m.y,h.y,this.tension),qa.initCatmullRom(c.z,u.z,m.z,h.z,this.tension));return n.set(Xa.calc(l),Ya.calc(l),qa.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function yc(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Tf(i,e){const t=1-i;return t*t*e}function Af(i,e){return 2*(1-i)*i*e}function Rf(i,e){return i*i*e}function Fs(i,e,t,n){return Tf(i,e)+Af(i,t)+Rf(i,n)}function Cf(i,e){const t=1-i;return t*t*t*e}function Pf(i,e){const t=1-i;return 3*t*t*i*e}function Lf(i,e){return 3*(1-i)*i*i*e}function Df(i,e){return i*i*i*e}function Os(i,e,t,n,s){return Cf(i,e)+Pf(i,t)+Lf(i,n)+Df(i,s)}class hu extends Bn{constructor(e=new Ne,t=new Ne,n=new Ne,s=new Ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ne){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Os(e,s.x,r.x,a.x,o.x),Os(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class If extends Bn{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Os(e,s.x,r.x,a.x,o.x),Os(e,s.y,r.y,a.y,o.y),Os(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class uu extends Bn{constructor(e=new Ne,t=new Ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ne){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Nf extends Bn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class du extends Bn{constructor(e=new Ne,t=new Ne,n=new Ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ne){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Fs(e,s.x,r.x,a.x),Fs(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Uf extends Bn{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Fs(e,s.x,r.x,a.x),Fs(e,s.y,r.y,a.y),Fs(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class fu extends Bn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ne){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(yc(o,l.x,c.x,h.x,u.x),yc(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new Ne().fromArray(s))}return this}}var Yo=Object.freeze({__proto__:null,ArcCurve:Ef,CatmullRomCurve3:cu,CubicBezierCurve:hu,CubicBezierCurve3:If,EllipseCurve:pl,LineCurve:uu,LineCurve3:Nf,QuadraticBezierCurve:du,QuadraticBezierCurve3:Uf,SplineCurve:fu});class Ff extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yo[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Yo[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class Mc extends Ff{constructor(e){super(),this.type="Path",this.currentPoint=new Ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new uu(this.currentPoint.clone(),new Ne(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new du(this.currentPoint.clone(),new Ne(e,t),new Ne(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new hu(this.currentPoint.clone(),new Ne(e,t),new Ne(n,s),new Ne(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new fu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){const c=new pl(e,t,n,s,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class pu extends Mc{constructor(e){super(e),this.uuid=di(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Mc().fromJSON(s))}return this}}function Of(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=mu(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Hf(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let m=t;m<s;m+=t){const f=i[m],_=i[m+1];f<o&&(o=f),_<l&&(l=_),f>h&&(h=f),_>u&&(u=_)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Gs(r,a,t,o,l,c,0),a}function mu(i,e,t,n,s){let r;if(s===Qf(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Sc(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Sc(a/n|0,i[a],i[a+1],r);return r&&ls(r,r.next)&&(Xs(r),r=r.next),r}function Pi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ls(t,t.next)||It(t.prev,t,t.next)===0)){if(Xs(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Gs(i,e,t,n,s,r,a){if(!i)return;!a&&r&&qf(i,n,s,r);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?Bf(i,n,s,r):kf(i)){e.push(l.i,i.i,c.i),Xs(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=zf(Pi(i),e),Gs(i,e,t,n,s,r,2)):a===2&&Vf(i,e,t,n,s,r):Gs(Pi(i),e,t,n,s,r,1);break}}}function kf(i){const e=i.prev,t=i,n=i.next;if(It(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),m=Math.max(s,r,a),f=Math.max(o,l,c);let _=n.next;for(;_!==e;){if(_.x>=h&&_.x<=m&&_.y>=u&&_.y<=f&&Ds(s,o,r,l,a,c,_.x,_.y)&&It(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Bf(i,e,t,n){const s=i.prev,r=i,a=i.next;if(It(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,m=a.y,f=Math.min(o,l,c),_=Math.min(h,u,m),S=Math.max(o,l,c),d=Math.max(h,u,m),g=qo(f,_,e,t,n),E=qo(S,d,e,t,n);let R=i.prevZ,T=i.nextZ;for(;R&&R.z>=g&&T&&T.z<=E;){if(R.x>=f&&R.x<=S&&R.y>=_&&R.y<=d&&R!==s&&R!==a&&Ds(o,h,l,u,c,m,R.x,R.y)&&It(R.prev,R,R.next)>=0||(R=R.prevZ,T.x>=f&&T.x<=S&&T.y>=_&&T.y<=d&&T!==s&&T!==a&&Ds(o,h,l,u,c,m,T.x,T.y)&&It(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;R&&R.z>=g;){if(R.x>=f&&R.x<=S&&R.y>=_&&R.y<=d&&R!==s&&R!==a&&Ds(o,h,l,u,c,m,R.x,R.y)&&It(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;T&&T.z<=E;){if(T.x>=f&&T.x<=S&&T.y>=_&&T.y<=d&&T!==s&&T!==a&&Ds(o,h,l,u,c,m,T.x,T.y)&&It(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function zf(i,e){let t=i;do{const n=t.prev,s=t.next.next;!ls(n,s)&&_u(n,t,t.next,s)&&Ws(n,s)&&Ws(s,n)&&(e.push(n.i,t.i,s.i),Xs(t),Xs(t.next),t=i=s),t=t.next}while(t!==i);return Pi(t)}function Vf(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Kf(a,o)){let l=vu(a,o);a=Pi(a,a.next),l=Pi(l,l.next),Gs(a,e,t,n,s,r,0),Gs(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Hf(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=mu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Zf(c))}s.sort(Gf);for(let r=0;r<s.length;r++)t=Wf(s[r],t);return t}function Gf(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Wf(i,e){const t=Xf(i,e);if(!t)return e;const n=vu(t,i);return Pi(n,n.next),Pi(t,t.next)}function Xf(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(ls(i,t))return t;do{if(ls(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&gu(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){const u=Math.abs(s-t.y)/(n-t.x);Ws(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Yf(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function Yf(i,e){return It(i.prev,i,e.prev)<0&&It(e.next,i,i.next)<0}function qf(i,e,t,n){let s=i;do s.z===0&&(s.z=qo(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,$f(s)}function $f(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function qo(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Zf(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function gu(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Ds(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&gu(i,e,t,n,s,r,a,o)}function Kf(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Jf(i,e)&&(Ws(i,e)&&Ws(e,i)&&jf(i,e)&&(It(i.prev,i,e.prev)||It(i,e.prev,e))||ls(i,e)&&It(i.prev,i,i.next)>0&&It(e.prev,e,e.next)>0)}function It(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ls(i,e){return i.x===e.x&&i.y===e.y}function _u(i,e,t,n){const s=Tr(It(i,e,t)),r=Tr(It(i,e,n)),a=Tr(It(t,n,i)),o=Tr(It(t,n,e));return!!(s!==r&&a!==o||s===0&&Er(i,t,e)||r===0&&Er(i,n,e)||a===0&&Er(t,i,n)||o===0&&Er(t,e,n))}function Er(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Tr(i){return i>0?1:i<0?-1:0}function Jf(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&_u(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ws(i,e){return It(i.prev,i,i.next)<0?It(i,e,i.next)>=0&&It(i,i.prev,e)>=0:It(i,e,i.prev)<0||It(i,i.next,e)<0}function jf(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function vu(i,e){const t=$o(i.i,i.x,i.y),n=$o(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Sc(i,e,t,n){const s=$o(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Xs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function $o(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Qf(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class ep{static triangulate(e,t,n=2){return Of(e,t,n)}}class ts{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return ts.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];bc(e),wc(n,e);let a=e.length;t.forEach(bc);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,wc(n,t[l]);const o=ep.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function bc(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function wc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class gl extends Xt{constructor(e=new pu([new Ne(.5,.5),new Ne(-.5,.5),new Ne(-.5,-.5),new Ne(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new At(s,3)),this.setAttribute("uv",new At(r,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let m=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:f-.1,S=t.bevelOffset!==void 0?t.bevelOffset:0,d=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:tp;let R,T=!1,P,v,p,b;if(g){R=g.getSpacedPoints(h),T=!0,m=!1;const K=g.isCatmullRomCurve3?g.closed:!1;P=g.computeFrenetFrames(h,K),v=new F,p=new F,b=new F}m||(d=0,f=0,_=0,S=0);const D=o.extractPoints(c);let C=D.shape;const N=D.holes;!ts.isClockWise(C)&&(C=C.reverse());for(let K=0,ve=N.length;K<ve;K++){const j=N[K];ts.isClockWise(j)&&(N[K]=j.reverse())}function U(K){const j=10000000000000001e-36;let X=K[0];for(let de=1;de<=K.length;de++){const Ve=de%K.length,Ue=K[Ve],Ze=Ue.x-X.x,ge=Ue.y-X.y,we=Ze*Ze+ge*ge,L=Math.max(Math.abs(Ue.x),Math.abs(Ue.y),Math.abs(X.x),Math.abs(X.y)),Qe=j*L*L;if(we<=Qe){K.splice(Ve,1),de--;continue}X=Ue}}U(C),N.forEach(U);const W=N.length,q=C;for(let K=0;K<W;K++){const ve=N[K];C=C.concat(ve)}function le(K,ve,j){return ve||xt("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(ve,j)}const Y=C.length;function ae(K,ve,j){let X,de,Ve;const Ue=K.x-ve.x,Ze=K.y-ve.y,ge=j.x-K.x,we=j.y-K.y,L=Ue*Ue+Ze*Ze,Qe=Ue*we-Ze*ge;if(Math.abs(Qe)>Number.EPSILON){const V=Math.sqrt(L),Ie=Math.sqrt(ge*ge+we*we),ue=ve.x-Ze/V,st=ve.y+Ue/V,We=j.x-we/Ie,Be=j.y+ge/Ie,A=((We-ue)*we-(Be-st)*ge)/(Ue*we-Ze*ge);X=ue+Ue*A-K.x,de=st+Ze*A-K.y;const y=X*X+de*de;if(y<=2)return new Ne(X,de);Ve=Math.sqrt(y/2)}else{let V=!1;Ue>Number.EPSILON?ge>Number.EPSILON&&(V=!0):Ue<-Number.EPSILON?ge<-Number.EPSILON&&(V=!0):Math.sign(Ze)===Math.sign(we)&&(V=!0),V?(X=-Ze,de=Ue,Ve=Math.sqrt(L)):(X=Ue,de=Ze,Ve=Math.sqrt(L/2))}return new Ne(X/Ve,de/Ve)}const te=[];for(let K=0,ve=q.length,j=ve-1,X=K+1;K<ve;K++,j++,X++)j===ve&&(j=0),X===ve&&(X=0),te[K]=ae(q[K],q[j],q[X]);const O=[];let he,Q=te.concat();for(let K=0,ve=W;K<ve;K++){const j=N[K];he=[];for(let X=0,de=j.length,Ve=de-1,Ue=X+1;X<de;X++,Ve++,Ue++)Ve===de&&(Ve=0),Ue===de&&(Ue=0),he[X]=ae(j[X],j[Ve],j[Ue]);O.push(he),Q=Q.concat(he)}let Fe;if(d===0)Fe=ts.triangulateShape(q,N);else{const K=[],ve=[];for(let j=0;j<d;j++){const X=j/d,de=f*Math.cos(X*Math.PI/2),Ve=_*Math.sin(X*Math.PI/2)+S;for(let Ue=0,Ze=q.length;Ue<Ze;Ue++){const ge=le(q[Ue],te[Ue],Ve);be(ge.x,ge.y,-de),X===0&&K.push(ge)}for(let Ue=0,Ze=W;Ue<Ze;Ue++){const ge=N[Ue];he=O[Ue];const we=[];for(let L=0,Qe=ge.length;L<Qe;L++){const V=le(ge[L],he[L],Ve);be(V.x,V.y,-de),X===0&&we.push(V)}X===0&&ve.push(we)}}Fe=ts.triangulateShape(K,ve)}const G=Fe.length,I=_+S;for(let K=0;K<Y;K++){const ve=m?le(C[K],Q[K],I):C[K];T?(p.copy(P.normals[0]).multiplyScalar(ve.x),v.copy(P.binormals[0]).multiplyScalar(ve.y),b.copy(R[0]).add(p).add(v),be(b.x,b.y,b.z)):be(ve.x,ve.y,0)}for(let K=1;K<=h;K++)for(let ve=0;ve<Y;ve++){const j=m?le(C[ve],Q[ve],I):C[ve];T?(p.copy(P.normals[K]).multiplyScalar(j.x),v.copy(P.binormals[K]).multiplyScalar(j.y),b.copy(R[K]).add(p).add(v),be(b.x,b.y,b.z)):be(j.x,j.y,u/h*K)}for(let K=d-1;K>=0;K--){const ve=K/d,j=f*Math.cos(ve*Math.PI/2),X=_*Math.sin(ve*Math.PI/2)+S;for(let de=0,Ve=q.length;de<Ve;de++){const Ue=le(q[de],te[de],X);be(Ue.x,Ue.y,u+j)}for(let de=0,Ve=N.length;de<Ve;de++){const Ue=N[de];he=O[de];for(let Ze=0,ge=Ue.length;Ze<ge;Ze++){const we=le(Ue[Ze],he[Ze],X);T?be(we.x,we.y+R[h-1].y,R[h-1].x+j):be(we.x,we.y,u+j)}}}se(),Ae();function se(){const K=s.length/3;if(m){let ve=0,j=Y*ve;for(let X=0;X<G;X++){const de=Fe[X];$(de[2]+j,de[1]+j,de[0]+j)}ve=h+d*2,j=Y*ve;for(let X=0;X<G;X++){const de=Fe[X];$(de[0]+j,de[1]+j,de[2]+j)}}else{for(let ve=0;ve<G;ve++){const j=Fe[ve];$(j[2],j[1],j[0])}for(let ve=0;ve<G;ve++){const j=Fe[ve];$(j[0]+Y*h,j[1]+Y*h,j[2]+Y*h)}}n.addGroup(K,s.length/3-K,0)}function Ae(){const K=s.length/3;let ve=0;ie(q,ve),ve+=q.length;for(let j=0,X=N.length;j<X;j++){const de=N[j];ie(de,ve),ve+=de.length}n.addGroup(K,s.length/3-K,1)}function ie(K,ve){let j=K.length;for(;--j>=0;){const X=j;let de=j-1;de<0&&(de=K.length-1);for(let Ve=0,Ue=h+d*2;Ve<Ue;Ve++){const Ze=Y*Ve,ge=Y*(Ve+1),we=ve+X+Ze,L=ve+de+Ze,Qe=ve+de+ge,V=ve+X+ge;Z(we,L,Qe,V)}}}function be(K,ve,j){l.push(K),l.push(ve),l.push(j)}function $(K,ve,j){ye(K),ye(ve),ye(j);const X=s.length/3,de=E.generateTopUV(n,s,X-3,X-2,X-1);xe(de[0]),xe(de[1]),xe(de[2])}function Z(K,ve,j,X){ye(K),ye(ve),ye(X),ye(ve),ye(j),ye(X);const de=s.length/3,Ve=E.generateSideWallUV(n,s,de-6,de-3,de-2,de-1);xe(Ve[0]),xe(Ve[1]),xe(Ve[3]),xe(Ve[1]),xe(Ve[2]),xe(Ve[3])}function ye(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function xe(K){r.push(K.x),r.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return np(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Yo[s.type]().fromJSON(s)),new gl(n,e.options)}}const tp={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Ne(r,a),new Ne(o,l),new Ne(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],m=e[s*3],f=e[s*3+1],_=e[s*3+2],S=e[r*3],d=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Ne(a,1-l),new Ne(c,1-u),new Ne(m,1-_),new Ne(S,1-g)]:[new Ne(o,1-l),new Ne(h,1-u),new Ne(f,1-_),new Ne(d,1-g)]}};function np(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class ua extends Xt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,m=t/l,f=[],_=[],S=[],d=[];for(let g=0;g<h;g++){const E=g*m-a;for(let R=0;R<c;R++){const T=R*u-r;_.push(T,-E,0),S.push(0,0,1),d.push(R/o),d.push(1-g/l)}}for(let g=0;g<l;g++)for(let E=0;E<o;E++){const R=E+c*g,T=E+c*(g+1),P=E+1+c*(g+1),v=E+1+c*g;f.push(R,T,v),f.push(T,P,v)}this.setIndex(f),this.setAttribute("position",new At(_,3)),this.setAttribute("normal",new At(S,3)),this.setAttribute("uv",new At(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ua(e.width,e.height,e.widthSegments,e.heightSegments)}}class zt extends Xt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new F,m=new F,f=[],_=[],S=[],d=[];for(let g=0;g<=n;g++){const E=[],R=g/n,T=a+R*o,P=e*Math.cos(T),v=Math.sqrt(e*e-P*P);let p=0;g===0&&a===0?p=.5/t:g===n&&l===Math.PI&&(p=-.5/t);for(let b=0;b<=t;b++){const D=b/t,C=s+D*r;u.x=-v*Math.cos(C),u.y=P,u.z=v*Math.sin(C),_.push(u.x,u.y,u.z),m.copy(u).normalize(),S.push(m.x,m.y,m.z),d.push(D+p,1-R),E.push(c++)}h.push(E)}for(let g=0;g<n;g++)for(let E=0;E<t;E++){const R=h[g][E+1],T=h[g][E],P=h[g+1][E],v=h[g+1][E+1];(g!==0||a>0)&&f.push(R,T,v),(g!==n-1||l<Math.PI)&&f.push(T,P,v)}this.setIndex(f),this.setAttribute("position",new At(_,3)),this.setAttribute("normal",new At(S,3)),this.setAttribute("uv",new At(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ni extends Xt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],h=[],u=[],m=new F,f=new F,_=new F;for(let S=0;S<=n;S++){const d=a+S/n*o;for(let g=0;g<=s;g++){const E=g/s*r;f.x=(e+t*Math.cos(d))*Math.cos(E),f.y=(e+t*Math.cos(d))*Math.sin(E),f.z=t*Math.sin(d),c.push(f.x,f.y,f.z),m.x=e*Math.cos(E),m.y=e*Math.sin(E),_.subVectors(f,m).normalize(),h.push(_.x,_.y,_.z),u.push(g/s),u.push(S/n)}}for(let S=1;S<=n;S++)for(let d=1;d<=s;d++){const g=(s+1)*S+d-1,E=(s+1)*(S-1)+d-1,R=(s+1)*(S-1)+d,T=(s+1)*S+d;l.push(g,E,T),l.push(E,R,T)}this.setIndex(l),this.setAttribute("position",new At(c,3)),this.setAttribute("normal",new At(h,3)),this.setAttribute("uv",new At(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ni(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class _l extends Xt{constructor(e=1,t=.4,n=64,s=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:s,p:r,q:a},n=Math.floor(n),s=Math.floor(s);const o=[],l=[],c=[],h=[],u=new F,m=new F,f=new F,_=new F,S=new F,d=new F,g=new F;for(let R=0;R<=n;++R){const T=R/n*r*Math.PI*2;E(T,r,a,e,f),E(T+.01,r,a,e,_),d.subVectors(_,f),g.addVectors(_,f),S.crossVectors(d,g),g.crossVectors(S,d),S.normalize(),g.normalize();for(let P=0;P<=s;++P){const v=P/s*Math.PI*2,p=-t*Math.cos(v),b=t*Math.sin(v);u.x=f.x+(p*g.x+b*S.x),u.y=f.y+(p*g.y+b*S.y),u.z=f.z+(p*g.z+b*S.z),l.push(u.x,u.y,u.z),m.subVectors(u,f).normalize(),c.push(m.x,m.y,m.z),h.push(R/n),h.push(P/s)}}for(let R=1;R<=n;R++)for(let T=1;T<=s;T++){const P=(s+1)*(R-1)+(T-1),v=(s+1)*R+(T-1),p=(s+1)*R+T,b=(s+1)*(R-1)+T;o.push(P,v,b),o.push(v,p,b)}this.setIndex(o),this.setAttribute("position",new At(l,3)),this.setAttribute("normal",new At(c,3)),this.setAttribute("uv",new At(h,2));function E(R,T,P,v,p){const b=Math.cos(R),D=Math.sin(R),C=P/T*R,N=Math.cos(C);p.x=v*(2+N)*.5*b,p.y=v*(2+N)*D*.5,p.z=v*Math.sin(C)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _l(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}}function cs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(Ec(s))s.isRenderTargetTexture?(at("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Ec(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function an(i){const e={};for(let t=0;t<i.length;t++){const n=cs(i[t]);for(const s in n)e[s]=n[s]}return e}function Ec(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ip(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function xu(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}const sp={clone:cs,merge:an};var rp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ap=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Li extends fi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rp,this.fragmentShader=ap,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cs(e.uniforms),this.uniformsGroups=ip(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ht().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ne().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new wt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ot().fromArray(s.value);break;case"m4":this.uniforms[n].value=new bt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class op extends Li{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class _t extends fi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kr,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class lp extends fi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kr,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=nl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class cp extends fi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Od,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class hp extends fi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class up extends su{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}class yu extends ln{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ht(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const $a=new bt,Tc=new F,Ac=new F;class Mu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.mapType=mn,this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hs,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Tc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Tc),Ac.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ac),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){$a.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix($a,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Vs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply($a)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ar=new F,Rr=new hi,Pn=new F;class Su extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ar,Rr,Pn),Pn.x===1&&Pn.y===1&&Pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ar,Rr,Pn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){const s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ar,Rr,Pn),Pn.x===1&&Pn.y===1&&Pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ar,Rr,Pn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const ai=new F,Rc=new Ne,Cc=new Ne;class vn extends Su{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Go*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Xr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Go*2*Math.atan(Math.tan(Xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ai.x,ai.y).multiplyScalar(-e/ai.z),ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ai.x,ai.y).multiplyScalar(-e/ai.z)}getViewSize(e,t){return this.getViewBounds(e,Rc,Cc),t.subVectors(Cc,Rc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Xr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class dp extends Mu{constructor(){super(new vn(90,1,.5,500)),this.isPointLightShadow=!0}}class fp extends yu{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new dp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class bu extends Su{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class pp extends Mu{constructor(){super(new bu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Pc extends yu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new pp}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Ki=-90,Ji=1;class vl extends ln{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new vn(Ki,Ji,e,t);s.layers=this.layers,this.add(s);const r=new vn(Ki,Ji,e,t);r.layers=this.layers,this.add(r);const a=new vn(Ki,Ji,e,t);a.layers=this.layers,this.add(a);const o=new vn(Ki,Ji,e,t);o.layers=this.layers,this.add(o);const l=new vn(Ki,Ji,e,t);l.layers=this.layers,this.add(l);const c=new vn(Ki,Ji,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Tn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Vs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),m=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=S,e.setRenderTarget(n,5,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,m,f),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class mp extends vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Lc=new bt;class gp{constructor(e,t,n=0,s=1/0){this.ray=new ha(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new dl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):xt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Lc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Lc),this}intersectObject(e,t=!0,n=[]){return Zo(e,this,n,t),n.sort(Dc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Zo(e[s],this,n,t);return n.sort(Dc),n}}function Dc(i,e){return i.distance-e.distance}function Zo(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Zo(r[a],e,t,!0)}}class Ic{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ft(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(ft(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class _p extends ui{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Nc(i,e,t,n){const s=vp(n);switch(t){case Hh:return i*e;case ol:return i*e/s.components*s.byteLength;case ll:return i*e/s.components*s.byteLength;case Ci:return i*e*2/s.components*s.byteLength;case cl:return i*e*2/s.components*s.byteLength;case Gh:return i*e*3/s.components*s.byteLength;case Nn:return i*e*4/s.components*s.byteLength;case hl:return i*e*4/s.components*s.byteLength;case Vr:case Hr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Gr:case Wr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case po:case go:return Math.max(i,16)*Math.max(e,8)/4;case fo:case mo:return Math.max(i,8)*Math.max(e,8)/2;case _o:case vo:case yo:case Mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xo:case $r:case So:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Eo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case To:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ao:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ro:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Co:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Po:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Lo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Do:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Io:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case No:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Uo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Fo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Oo:case ko:case Bo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case zo:case Vo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Zr:case Ho:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function vp(i){switch(i){case mn:case kh:return{byteLength:1,components:1};case zs:case Bh:case kn:return{byteLength:2,components:1};case rl:case al:return{byteLength:2,components:4};case On:case sl:case xn:return{byteLength:4,components:1};case zh:case Vh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:tl}}));typeof window<"u"&&(window.__THREE__?at("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=tl);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function wu(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function xp(i){const e=new WeakMap;function t(l,c){const h=l.array,u=l.usage,m=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=i.HALF_FLOAT;else if(h instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:m}}function n(l,c,h){const u=c.array,m=c.updateRanges;if(i.bindBuffer(h,l),m.length===0)i.bufferSubData(h,0,u);else{m.sort(s);let f=0;for(let _=1;_<m.length;_++){const S=m[f],d=m[_];d.start<=S.start+S.count+1?S.count=Math.max(S.count,d.start+d.count-S.start):(++f,m[f]=d)}m.length=f+1;for(let _=0,S=m.length;_<S;_++){const d=m[_];i.bufferSubData(h,d.start*u.BYTES_PER_ELEMENT,u,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var yp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mp=`#ifdef USE_ALPHAHASH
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
#endif`,Sp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ep=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tp=`#ifdef USE_AOMAP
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
#endif`,Ap=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rp=`#ifdef USE_BATCHING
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
#endif`,Cp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ip=`#ifdef USE_IRIDESCENCE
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
#endif`,Np=`#ifdef USE_BUMPMAP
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
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Vp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Gp=`#define PI 3.141592653589793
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
} // validated`,Wp=`vec3 transformedNormal = objectNormal;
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
#endif`,Xp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$p=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jp=`#ifdef USE_ENVMAP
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
#endif`,jp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Qp=`#ifdef USE_ENVMAP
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
#endif`,e0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,t0=`#ifdef USE_ENVMAP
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
#endif`,n0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,i0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,s0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,r0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,a0=`#ifdef USE_GRADIENTMAP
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
}`,o0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,l0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,c0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,h0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,u0=`#ifdef USE_ANISOTROPY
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
#endif`,d0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,f0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,p0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,m0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,g0=`PhysicalMaterial material;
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
#endif`,_0=`uniform sampler2D dfgLUT;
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
}`,v0=`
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
#endif`,x0=`#if defined( RE_IndirectDiffuse )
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
#endif`,y0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,M0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,S0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,b0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,T0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,A0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,R0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,C0=`#if defined( USE_POINTS_UV )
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
#endif`,P0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,L0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,D0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,I0=`#if defined( USE_MORPHCOLORS )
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
#endif`,N0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U0=`#ifdef USE_MORPHTARGETS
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
#endif`,F0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,k0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,B0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,H0=`#ifdef USE_NORMALMAP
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
#endif`,G0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,W0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,X0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Y0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,q0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Z0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,K0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,J0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,j0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Q0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,em=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,im=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sm=`float getShadowMask() {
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
}`,rm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,am=`#ifdef USE_SKINNING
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
#endif`,om=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lm=`#ifdef USE_SKINNING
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
#endif`,cm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,um=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fm=`#ifdef USE_TRANSMISSION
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
#endif`,pm=`#ifdef USE_TRANSMISSION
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
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const xm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ym=`uniform sampler2D t2D;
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
}`,Mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sm=`uniform float backgroundBlurriness;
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
}`,bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Em=`#include <common>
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
}`,Tm=`#if DEPTH_PACKING == 3200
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
}`,Rm=`#define DISTANCE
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
}`,Cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lm=`uniform float scale;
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
}`,Dm=`uniform vec3 diffuse;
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
}`,Im=`#include <common>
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
}`,Nm=`uniform vec3 diffuse;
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
}`,Um=`#define LAMBERT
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
}`,Fm=`#define LAMBERT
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
}`,Om=`#define MATCAP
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
}`,km=`#define MATCAP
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
}`,Bm=`#define NORMAL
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
}`,zm=`#define NORMAL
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
}`,Vm=`#define PHONG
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
}`,Hm=`#define PHONG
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
}`,Gm=`#define STANDARD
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
}`,Wm=`#define STANDARD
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
}`,Xm=`#define TOON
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
}`,Ym=`#define TOON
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
}`,qm=`uniform float size;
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
}`,$m=`uniform vec3 diffuse;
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
}`,Zm=`#include <common>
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
}`,Km=`uniform vec3 color;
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
}`,Jm=`uniform float rotation;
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
}`,jm=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:yp,alphahash_pars_fragment:Mp,alphamap_fragment:Sp,alphamap_pars_fragment:bp,alphatest_fragment:wp,alphatest_pars_fragment:Ep,aomap_fragment:Tp,aomap_pars_fragment:Ap,batching_pars_vertex:Rp,batching_vertex:Cp,begin_vertex:Pp,beginnormal_vertex:Lp,bsdfs:Dp,iridescence_fragment:Ip,bumpmap_pars_fragment:Np,clipping_planes_fragment:Up,clipping_planes_pars_fragment:Fp,clipping_planes_pars_vertex:Op,clipping_planes_vertex:kp,color_fragment:Bp,color_pars_fragment:zp,color_pars_vertex:Vp,color_vertex:Hp,common:Gp,defaultnormal_vertex:Wp,displacementmap_pars_vertex:Xp,displacementmap_vertex:Yp,emissivemap_fragment:qp,emissivemap_pars_fragment:$p,colorspace_fragment:Zp,colorspace_pars_fragment:Kp,envmap_fragment:Jp,envmap_common_pars_fragment:jp,envmap_pars_fragment:Qp,envmap_pars_vertex:e0,envmap_physical_pars_fragment:u0,envmap_vertex:t0,fog_vertex:n0,fog_pars_vertex:i0,fog_fragment:s0,fog_pars_fragment:r0,gradientmap_pars_fragment:a0,lightmap_pars_fragment:o0,lights_lambert_fragment:l0,lights_lambert_pars_fragment:c0,lights_pars_begin:h0,lights_toon_fragment:d0,lights_toon_pars_fragment:f0,lights_phong_fragment:p0,lights_phong_pars_fragment:m0,lights_physical_fragment:g0,lights_physical_pars_fragment:_0,lights_fragment_begin:v0,lights_fragment_maps:x0,lights_fragment_end:y0,lightprobes_pars_fragment:M0,logdepthbuf_fragment:S0,logdepthbuf_pars_fragment:b0,logdepthbuf_pars_vertex:w0,logdepthbuf_vertex:E0,map_fragment:T0,map_pars_fragment:A0,map_particle_fragment:R0,map_particle_pars_fragment:C0,metalnessmap_fragment:P0,metalnessmap_pars_fragment:L0,morphinstance_vertex:D0,morphcolor_vertex:I0,morphnormal_vertex:N0,morphtarget_pars_vertex:U0,morphtarget_vertex:F0,normal_fragment_begin:O0,normal_fragment_maps:k0,normal_pars_fragment:B0,normal_pars_vertex:z0,normal_vertex:V0,normalmap_pars_fragment:H0,clearcoat_normal_fragment_begin:G0,clearcoat_normal_fragment_maps:W0,clearcoat_pars_fragment:X0,iridescence_pars_fragment:Y0,opaque_fragment:q0,packing:$0,premultiplied_alpha_fragment:Z0,project_vertex:K0,dithering_fragment:J0,dithering_pars_fragment:j0,roughnessmap_fragment:Q0,roughnessmap_pars_fragment:em,shadowmap_pars_fragment:tm,shadowmap_pars_vertex:nm,shadowmap_vertex:im,shadowmask_pars_fragment:sm,skinbase_vertex:rm,skinning_pars_vertex:am,skinning_vertex:om,skinnormal_vertex:lm,specularmap_fragment:cm,specularmap_pars_fragment:hm,tonemapping_fragment:um,tonemapping_pars_fragment:dm,transmission_fragment:fm,transmission_pars_fragment:pm,uv_pars_fragment:mm,uv_pars_vertex:gm,uv_vertex:_m,worldpos_vertex:vm,background_vert:xm,background_frag:ym,backgroundCube_vert:Mm,backgroundCube_frag:Sm,cube_vert:bm,cube_frag:wm,depth_vert:Em,depth_frag:Tm,distance_vert:Am,distance_frag:Rm,equirect_vert:Cm,equirect_frag:Pm,linedashed_vert:Lm,linedashed_frag:Dm,meshbasic_vert:Im,meshbasic_frag:Nm,meshlambert_vert:Um,meshlambert_frag:Fm,meshmatcap_vert:Om,meshmatcap_frag:km,meshnormal_vert:Bm,meshnormal_frag:zm,meshphong_vert:Vm,meshphong_frag:Hm,meshphysical_vert:Gm,meshphysical_frag:Wm,meshtoon_vert:Xm,meshtoon_frag:Ym,points_vert:qm,points_frag:$m,shadow_vert:Zm,shadow_frag:Km,sprite_vert:Jm,sprite_frag:jm};class xl extends Un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ru(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new An(5,5,5),r=new Li({name:"CubemapFromEquirect",uniforms:cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:is});r.uniforms.tEquirect.value=t;const a=new it(s,r),o=t.minFilter;return t.minFilter===rs&&(t.minFilter=dn),new vl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class Eu{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new vl(1,10,null),this._boxMesh=new it(new An(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ci||e.mapping===Ri?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fc(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Uc(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function sa(i,e,t){return new xl(i,{minFilter:rs,generateMipmaps:e,type:kn,colorSpace:Jr,depthBuffer:t})}function ds(i,e,t){return new Li({name:i,uniforms:e,vertexShader:ut.cube_vert,fragmentShader:t,side:on,blending:is,depthTest:!1,depthWrite:!1})}function Uc(i){return ds(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Fc(i){return ds(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const Qm=256,Oc=256,eg=512;class tg{constructor(e){this._cubeMapGenerator=new Eu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){const s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Wo(6/r),16),Qm),o=Math.min(2*a,Oc),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=sa(a,!1,!1),n.texture.minFilter=dn);const u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ng());const m=this._blurMaterial.uniforms;return m.envMap.value=u.texture,m.falloff.value=-.5/(h*h),m.level.value=Math.log2(u.width/o),m.sourceSize.value=o,m.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===ci||e.mapping===Ri?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Wo(s),Oc),eg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=sa(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function ng(){return ds("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const Xe={common:{diffuse:{value:new ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ht(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new ht(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},In={basic:{uniforms:an([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:an([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new ht(0)},envMapIntensity:{value:1}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:an([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new ht(0)},specular:{value:new ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:an([Xe.common,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.roughnessmap,Xe.metalnessmap,Xe.fog,Xe.lights,{emissive:{value:new ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:an([Xe.common,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.gradientmap,Xe.fog,Xe.lights,{emissive:{value:new ht(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:an([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:an([Xe.points,Xe.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:an([Xe.common,Xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:an([Xe.common,Xe.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:an([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:an([Xe.sprite,Xe.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distance:{uniforms:an([Xe.common,Xe.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distance_vert,fragmentShader:ut.distance_frag},shadow:{uniforms:an([Xe.lights,Xe.fog,{color:{value:new ht(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};In.physical={uniforms:an([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new ht(0)},specularColor:{value:new ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};const Cr={r:0,b:0,g:0},ig=new bt,Tu=new ot;Tu.set(-1,0,0,0,1,0,0,0,1);function sg(i,e,t,n,s,r){const a=new ht(0);let o=s===!0?0:1,l,c,h=null,u=0,m=null,f=new WeakMap,_=null;function S(P){let v=P.isScene===!0?P.background:null;if(v&&v.isTexture){const p=v.mapping;(p===ci||p===Ri||p===Br||p===zr)&&P.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=d(P):v=e.get(v)}return v}function d(P){const v=P.background;let p=f.get(P);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},f.set(P,p));const b=P.backgroundBlurriness;if(p.texture!==v||p.version!==v.pmremVersion||p.blurriness!==b){const D=v.image;if(!(D&&(v.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;_===null&&(_=new tg(i)),p.renderTarget=_.fromTexture(v,b,p.renderTarget),p.texture!==v&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),v.addEventListener("dispose",p.onTextureDispose),p.texture=v),p.version=v.pmremVersion,p.blurriness=b}return p.renderTarget.texture}function g(P){let v=!1;const p=S(P);p===null?R(a,o):p&&p.isColor&&(R(p,1),v=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function E(P,v){const p=S(v);p&&p.isCubeTexture?(c===void 0&&(c=new it(new An(1,1,1),new Li({name:"BackgroundCubeMaterial",uniforms:cs(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,D,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ig.makeRotationFromEuler(v.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Tu),c.material.toneMapped=vt.getTransfer(p.colorSpace)!==Tt,(h!==p||u!==p.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,u=p.version,m=i.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new it(new ua(2,2),new Li({name:"BackgroundMaterial",uniforms:cs(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=vt.getTransfer(p.colorSpace)!==Tt,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||u!==p.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,h=p,u=p.version,m=i.toneMapping),l.layers.enableAll(),P.unshift(l,l.geometry,l.material,0,0,null))}function R(P,v){P.getRGB(Cr,xu(i)),t.buffers.color.setClear(Cr.r,Cr.g,Cr.b,v,r)}function T(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(P,v=1){a.set(P),o=v,R(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(P){o=P,R(a,o)},render:g,addToRenderList:E,dispose:T}}function rg(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null);let r=s,a=!1;function o(N,H,U,W,q){let le=!1;const Y=u(N,W,U,H);r!==Y&&(r=Y,c(r.object)),le=f(N,W,U,q),le&&_(N,W,U,q),q!==null&&e.update(q,i.ELEMENT_ARRAY_BUFFER),(le||a)&&(a=!1,T(N,H,U,W),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function u(N,H,U,W){const q=W.wireframe===!0;let le=n[H.id];le===void 0&&(le={},n[H.id]=le);const Y=N.isInstancedMesh===!0?N.id:0;let ae=le[Y];ae===void 0&&(ae={},le[Y]=ae);let te=ae[U.id];te===void 0&&(te={},ae[U.id]=te);let O=te[q];return O===void 0&&(O=m(l()),te[q]=O),O}function m(N){const H=[],U=[],W=[];for(let q=0;q<t;q++)H[q]=0,U[q]=0,W[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:U,attributeDivisors:W,object:N,attributes:{},index:null}}function f(N,H,U,W){const q=r.attributes,le=H.attributes;let Y=0;const ae=U.getAttributes();for(const te in ae)if(ae[te].location>=0){const he=q[te];let Q=le[te];if(Q===void 0&&(te==="instanceMatrix"&&N.instanceMatrix&&(Q=N.instanceMatrix),te==="instanceColor"&&N.instanceColor&&(Q=N.instanceColor)),he===void 0||he.attribute!==Q||Q&&he.data!==Q.data)return!0;Y++}return r.attributesNum!==Y||r.index!==W}function _(N,H,U,W){const q={},le=H.attributes;let Y=0;const ae=U.getAttributes();for(const te in ae)if(ae[te].location>=0){let he=le[te];he===void 0&&(te==="instanceMatrix"&&N.instanceMatrix&&(he=N.instanceMatrix),te==="instanceColor"&&N.instanceColor&&(he=N.instanceColor));const Q={};Q.attribute=he,he&&he.data&&(Q.data=he.data),q[te]=Q,Y++}r.attributes=q,r.attributesNum=Y,r.index=W}function S(){const N=r.newAttributes;for(let H=0,U=N.length;H<U;H++)N[H]=0}function d(N){g(N,0)}function g(N,H){const U=r.newAttributes,W=r.enabledAttributes,q=r.attributeDivisors;U[N]=1,W[N]===0&&(i.enableVertexAttribArray(N),W[N]=1),q[N]!==H&&(i.vertexAttribDivisor(N,H),q[N]=H)}function E(){const N=r.newAttributes,H=r.enabledAttributes;for(let U=0,W=H.length;U<W;U++)H[U]!==N[U]&&(i.disableVertexAttribArray(U),H[U]=0)}function R(N,H,U,W,q,le,Y){Y===!0?i.vertexAttribIPointer(N,H,U,q,le):i.vertexAttribPointer(N,H,U,W,q,le)}function T(N,H,U,W){S();const q=W.attributes,le=U.getAttributes(),Y=H.defaultAttributeValues;for(const ae in le){const te=le[ae];if(te.location>=0){let O=q[ae];if(O===void 0&&(ae==="instanceMatrix"&&N.instanceMatrix&&(O=N.instanceMatrix),ae==="instanceColor"&&N.instanceColor&&(O=N.instanceColor)),O!==void 0){const he=O.normalized,Q=O.itemSize,Fe=e.get(O);if(Fe===void 0)continue;const G=Fe.buffer,I=Fe.type,se=Fe.bytesPerElement,Ae=I===i.INT||I===i.UNSIGNED_INT||O.gpuType===sl;if(O.isInterleavedBufferAttribute){const ie=O.data,be=ie.isInterleavedBuffer===!0?ie.stride:ie.itemSize,$=O.offset;if(ie.isInstancedInterleavedBuffer||ie.isInstancedBufferAttribute){for(let Z=0;Z<te.locationSize;Z++)g(te.location+Z,ie.meshPerAttribute);N.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Z=0;Z<te.locationSize;Z++)d(te.location+Z);i.bindBuffer(i.ARRAY_BUFFER,G);for(let Z=0;Z<te.locationSize;Z++)R(te.location+Z,Q/te.locationSize,I,he,be*se,($+Q/te.locationSize*Z)*se,Ae)}else{if(O.isInstancedBufferAttribute){for(let ie=0;ie<te.locationSize;ie++)g(te.location+ie,O.meshPerAttribute);N.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let ie=0;ie<te.locationSize;ie++)d(te.location+ie);i.bindBuffer(i.ARRAY_BUFFER,G);for(let ie=0;ie<te.locationSize;ie++)R(te.location+ie,Q/te.locationSize,I,he,Q*se,Q/te.locationSize*ie*se,Ae)}}else if(Y!==void 0){const he=Y[ae];if(he!==void 0)switch(he.length){case 2:i.vertexAttrib2fv(te.location,he);break;case 3:i.vertexAttrib3fv(te.location,he);break;case 4:i.vertexAttrib4fv(te.location,he);break;default:i.vertexAttrib1fv(te.location,he)}}}}E()}function P(){D();for(const N in n){const H=n[N];for(const U in H){const W=H[U];for(const q in W){const le=W[q];for(const Y in le)h(le[Y].object),delete le[Y];delete W[q]}}delete n[N]}}function v(N){if(n[N.id]===void 0)return;const H=n[N.id];for(const U in H){const W=H[U];for(const q in W){const le=W[q];for(const Y in le)h(le[Y].object),delete le[Y];delete W[q]}}delete n[N.id]}function p(N){for(const H in n){const U=n[H];for(const W in U){const q=U[W];if(q[N.id]===void 0)continue;const le=q[N.id];for(const Y in le)h(le[Y].object),delete le[Y];delete q[N.id]}}}function b(N){for(const H in n){const U=n[H],W=N.isInstancedMesh===!0?N.id:0,q=U[W];if(q!==void 0){for(const le in q){const Y=q[le];for(const ae in Y)h(Y[ae].object),delete Y[ae];delete q[le]}delete U[W],Object.keys(U).length===0&&delete n[H]}}}function D(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:C,dispose:P,releaseStatesOfGeometry:v,releaseStatesOfObject:b,releaseStatesOfProgram:p,initAttributes:S,enableAttribute:d,disableUnusedAttributes:E}}function ag(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let m=0;for(let f=0;f<h;f++)m+=c[f];t.update(m,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function og(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==Nn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){const b=p===kn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==mn&&p!==xn&&!b&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(at("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&at("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&at("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),v=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:m,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:_,maxTextureSize:S,maxCubemapSize:d,maxAttributes:g,maxVertexUniforms:E,maxVaryings:R,maxFragmentUniforms:T,maxSamples:P,samples:v}}function lg(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Yn,o=new ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,m){const f=u.length!==0||m||n!==0||s;return s=m,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,m){t=h(u,m,0)},this.setState=function(u,m,f){const _=u.clippingPlanes,S=u.clipIntersection,d=u.clipShadows,g=i.get(u);if(!s||_===null||_.length===0||r&&!d)r?h(null):c();else{const E=r?0:n,R=E*4;let T=g.clippingState||null;l.value=T,T=h(_,m,R,f);for(let P=0;P!==R;++P)T[P]=t[P];g.clippingState=T,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,m,f,_){const S=u!==null?u.length:0;let d=null;if(S!==0){if(d=l.value,_!==!0||d===null){const g=f+S*4,E=m.matrixWorldInverse;o.getNormalMatrix(E),(d===null||d.length<g)&&(d=new Float32Array(g));for(let R=0,T=f;R!==S;++R,T+=4)a.copy(u[R]).applyMatrix4(E,o),a.normal.toArray(d,T),d[T+3]=a.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,d}}const kc=256,cg=3,hg=20,Au=256,Ru=16,ug=3,dg=new F,fg=new ht;class Ys{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Eu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=dg}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,m=l.autoClearColor,f=l.autoClearDepth,_=l.autoClearStencil,S=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(e.background=l.getClearColor(fg));const d=new vl(n,s,h);return d.position.copy(o),d.update(l,e),l.autoClear=u,l.autoClearColor=m,l.autoClearDepth=f,l.autoClearStencil=_,e.background=S,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(kc,Wo(e))}_fromTexture(e,t){e.mapping===ci||e.mapping===Ri?this._setSize(e.image.length===0?kc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=sa(e,!1,!1),n=Math.log2(e)-cg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=sa(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=pg(),this._integrationMaterial=mg());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Ru);for(let a=0;a<=n;a++){const o=Ys.lodToRoughness(a,n);if(a>n-ug)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(Au*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=gg());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}}function pg(){return ds("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Au}u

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
	`)}function mg(){return ds("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ru}},`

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
	`)}function gg(){return ds("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${hg}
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
	`)}function _g(i){let e=new WeakMap,t=new WeakMap,n=null;function s(m,f=!1){return m==null?null:f?a(m):r(m)}function r(m){if(m&&m.isTexture){const f=m.mapping;if(f===Br||f===zr)if(e.has(m)){const _=e.get(m).texture;return o(_,m.mapping)}else{const _=m.image;if(_&&_.height>0){const S=new xl(_.height);return S.fromEquirectangularTexture(i,m),e.set(m,S),m.addEventListener("dispose",c),o(S.texture,m.mapping)}else return null}}return m}function a(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){const f=m.mapping,_=f===Br||f===zr,S=f===ci||f===Ri;if(_||S){let d=t.get(m);const g=d!==void 0?d.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==g)return n===null&&(n=new Ys(i)),d=_?n.fromEquirectangular(m,d):n.fromCubemap(m,d),d.texture.pmremVersion=m.pmremVersion,t.set(m,d),d.texture;if(d!==void 0)return d.texture;{const E=m.image;return _&&E&&E.height>0||S&&E&&l(E)?(n===null&&(n=new Ys(i)),d=_?n.fromEquirectangular(m):n.fromCubemap(m),d.texture.pmremVersion=m.pmremVersion,t.set(m,d),m.addEventListener("dispose",h),d.texture):null}}}return m}function o(m,f){return f===Br?m.mapping=ci:f===zr&&(m.mapping=Ri),m}function l(m){let f=0;const _=6;for(let S=0;S<_;S++)m[S]!==void 0&&f++;return f===_}function c(m){const f=m.target;f.removeEventListener("dispose",c);const _=e.get(f);_!==void 0&&(e.delete(f),_.dispose())}function h(m){const f=m.target;f.removeEventListener("dispose",h);const _=t.get(f);_!==void 0&&(t.delete(f),_.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function vg(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Kn("WebGLRenderer: "+n+" extension not supported."),s}}}function xg(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(const d in _.attributes)e.remove(_.attributes[d]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);const S=r.get(_);S&&(e.remove(S),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),t.memory.geometries++),S}function h(_){const S=_.attributes;for(const d in S)e.update(S[d],i.ARRAY_BUFFER)}function u(_){const S=_.index,d=_.attributes.position;let g=0;if(d===void 0)return;const E=S!==null?S.count:d.count-1,R=d.count>=65535?tu:eu,T=new R(Math.ceil(E/3)*6,1),P=T.array;if(S!==null){const p=S.array;g=S.version;for(let b=0,D=0;b<E;b+=3){const C=p[b+0],N=p[b+1],H=p[b+2];P[D++]=C,P[D++]=N,P[D++]=N,P[D++]=H,P[D++]=H,P[D++]=C}}else{g=d.version;for(let p=0,b=0;p<E;p+=3){const D=p+0,C=p+1,N=p+2;P[b++]=D,P[b++]=C,P[b++]=C,P[b++]=N,P[b++]=N,P[b++]=D}}T.version=g;const v=r.get(_);v&&e.remove(v),r.set(_,T)}function m(_){const S=r.get(_);if(S){const d=_.index;d!==null&&S.version<d.version&&u(_)}else u(_);return r.get(_)}function f(){for(const _ in s){const S=s[_].deref();S!==void 0&&l(S)}}return{get:c,update:h,getWireframeAttribute:m,dispose:f}}function yg(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,m){i.drawElements(n,m,r,u*a),t.update(m,n,1)}function c(u,m,f){f!==0&&(i.drawElementsInstanced(n,m,r,u*a,f),t.update(m,n,f))}function h(u,m,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,u,0,f);let S=0;for(let d=0;d<f;d++)S+=m[d];t.update(S,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Mg(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:xt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Sg(i,e,t){const n=new WeakMap,s=new wt;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let m=n.get(o);if(m===void 0||m.count!==u){let D=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",D)};m!==void 0&&m.texture.dispose();const f=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],E=o.morphAttributes.color||[];let R=0;f===!0&&(R=1),_===!0&&(R=2),S===!0&&(R=3);let T=o.attributes.position.count*R,P=1;T>e.maxTextureSize&&(P=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const v=new Float32Array(T*P*4*u),p=new Jh(v,T,P,u);p.type=xn,p.needsUpdate=!0;const b=R*4;for(let C=0;C<u;C++){const N=d[C],H=g[C],U=E[C],W=T*P*4*C;for(let q=0;q<N.count;q++){const le=q*b;f===!0&&(s.fromBufferAttribute(N,q),v[W+le+0]=s.x,v[W+le+1]=s.y,v[W+le+2]=s.z,v[W+le+3]=0),_===!0&&(s.fromBufferAttribute(H,q),v[W+le+4]=s.x,v[W+le+5]=s.y,v[W+le+6]=s.z,v[W+le+7]=0),S===!0&&(s.fromBufferAttribute(U,q),v[W+le+8]=s.x,v[W+le+9]=s.y,v[W+le+10]=s.z,v[W+le+11]=U.itemSize===4?s.w:1)}}m={count:u,texture:p,size:new Ne(T,P)},n.set(o,m),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let S=0;S<c.length;S++)f+=c[S];const _=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",m.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function bg(i,e,t,n,s){let r=new WeakMap;function a(c){const h=s.render.frame,u=c.geometry,m=e.get(c,u);if(r.get(m)!==h&&(e.update(m),r.set(m,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return m}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}const wg={[Lh]:"LINEAR_TONE_MAPPING",[Dh]:"REINHARD_TONE_MAPPING",[Ih]:"CINEON_TONE_MAPPING",[il]:"ACES_FILMIC_TONE_MAPPING",[Uh]:"AGX_TONE_MAPPING",[Fh]:"NEUTRAL_TONE_MAPPING",[Nh]:"CUSTOM_TONE_MAPPING"};function Eg(i,e,t,n,s,r){const a=new Un(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new Xt;h.setAttribute("position",new At([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new At([0,2,0,0,2,0],2));const u=new op({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new it(h,u),f=new bu(-1,1,1,-1,0,1);let _=null,S=null,d=!1,g,E=null,R=[],T=!1,P=performance.now();this.setSize=function(v,p){a.setSize(v,p),o!==null&&o.setSize(v,p),l!==null&&l.setSize(v,p);for(let b=0;b<R.length;b++){const D=R[b];D.setSize&&D.setSize(v,p)}},this.setEffects=function(v){R=v,T=R.length>0&&R[0].isRenderPass===!0;const p=a.width,b=a.height;R.length>0&&o===null&&(o=new Un(p,b,{type:kn,depthBuffer:!1,stencilBuffer:!1}),l=new Un(p,b,{type:kn,depthBuffer:!1,stencilBuffer:!1}));const D=s===!0&&R.some(C=>C.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new os(p,b),r===!0&&(c.format=qn,c.type=as)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let C=0;C<R.length;C++){const N=R[C];N.setSize&&N.setSize(p,b),D&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(v,p){if(d||v.toneMapping===Jn&&R.length===0)return!1;if(E=p,p!==null){const b=p.width,D=p.height;(a.width!==b||a.height!==D)&&this.setSize(b,D)}return T===!1&&v.setRenderTarget(a),g=v.toneMapping,v.toneMapping=Jn,!0},this.hasRenderPass=function(){return T},this.end=function(v){v.toneMapping=g,d=!0;const p=performance.now(),b=(p-P)/1e3;P=p;let D=a,C=o;for(let N=0;N<R.length;N++){const H=R[N];H.enabled!==!1&&(H.render(v,C,D,b),H.needsSwap!==!1&&(D=C,C=C===o?l:o))}if(_!==v.outputColorSpace||S!==v.toneMapping){_=v.outputColorSpace,S=v.toneMapping,u.defines={},vt.getTransfer(_)===Tt&&(u.defines.SRGB_TRANSFER="");const N=wg[S];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=D.texture,v.setRenderTarget(E),v.render(m,f),E=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}const Cu=new nn,Pu=new os(1,1),Lu=new ou(1),Du=new Jh,Iu=new nf,Nu=new ru,Bc=[],zc=[],Vc=new Float32Array(16),Hc=new Float32Array(9),Gc=new Float32Array(4);function fs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Bc[s];if(r===void 0&&(r=new Float32Array(s),Bc[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Gt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function da(i,e){let t=zc[e];t===void 0&&(t=new Int32Array(e),zc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Tg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ag(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2fv(this.addr,e),Wt(t,e)}}function Rg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;i.uniform3fv(this.addr,e),Wt(t,e)}}function Cg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4fv(this.addr,e),Wt(t,e)}}function Pg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,n))return;Gc.set(n),i.uniformMatrix2fv(this.addr,!1,Gc),Wt(t,n)}}function Lg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,n))return;Hc.set(n),i.uniformMatrix3fv(this.addr,!1,Hc),Wt(t,n)}}function Dg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,n))return;Vc.set(n),i.uniformMatrix4fv(this.addr,!1,Vc),Wt(t,n)}}function Ig(i,e){const t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ng(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2iv(this.addr,e),Wt(t,e)}}function Ug(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3iv(this.addr,e),Wt(t,e)}}function Fg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4iv(this.addr,e),Wt(t,e)}}function Og(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function kg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2uiv(this.addr,e),Wt(t,e)}}function Bg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3uiv(this.addr,e),Wt(t,e)}}function zg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4uiv(this.addr,e),Wt(t,e)}}function fa(i){return i.version===0&&(i.compareFunction=Yh,i.needsUpdate=!0),i}function Vg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=fa(Pu):r=Cu,t.setTexture2D(e||r,s)}function Hg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Iu,s)}function Gg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=fa(Lu):r=Nu,t.setTextureCube(e||r,s)}function Wg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Du,s)}function Xg(i){switch(i){case 5126:return Tg;case 35664:return Ag;case 35665:return Rg;case 35666:return Cg;case 35674:return Pg;case 35675:return Lg;case 35676:return Dg;case 5124:case 35670:return Ig;case 35667:case 35671:return Ng;case 35668:case 35672:return Ug;case 35669:case 35673:return Fg;case 5125:return Og;case 36294:return kg;case 36295:return Bg;case 36296:return zg;case 35678:case 36198:case 36298:case 36306:case 35682:return Vg;case 35679:case 36299:case 36307:return Hg;case 35680:case 36300:case 36308:case 36293:return Gg;case 36289:case 36303:case 36311:case 36292:return Wg}}function Yg(i,e){i.uniform1fv(this.addr,e)}function qg(i,e){const t=fs(e,this.size,2);i.uniform2fv(this.addr,t)}function $g(i,e){const t=fs(e,this.size,3);i.uniform3fv(this.addr,t)}function Zg(i,e){const t=fs(e,this.size,4);i.uniform4fv(this.addr,t)}function Kg(i,e){const t=fs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Jg(i,e){const t=fs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function jg(i,e){const t=fs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Qg(i,e){i.uniform1iv(this.addr,e)}function e_(i,e){i.uniform2iv(this.addr,e)}function t_(i,e){i.uniform3iv(this.addr,e)}function n_(i,e){i.uniform4iv(this.addr,e)}function i_(i,e){i.uniform1uiv(this.addr,e)}function s_(i,e){i.uniform2uiv(this.addr,e)}function r_(i,e){i.uniform3uiv(this.addr,e)}function a_(i,e){i.uniform4uiv(this.addr,e)}function o_(i,e,t){const n=this.cache,s=e.length,r=da(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=fa(Pu):a=Cu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function l_(i,e,t){const n=this.cache,s=e.length,r=da(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Iu,r[a])}function c_(i,e,t){const n=this.cache,s=e.length,r=da(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=fa(Lu):a=Nu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function h_(i,e,t){const n=this.cache,s=e.length,r=da(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Du,r[a])}function u_(i){switch(i){case 5126:return Yg;case 35664:return qg;case 35665:return $g;case 35666:return Zg;case 35674:return Kg;case 35675:return Jg;case 35676:return jg;case 5124:case 35670:return Qg;case 35667:case 35671:return e_;case 35668:case 35672:return t_;case 35669:case 35673:return n_;case 5125:return i_;case 36294:return s_;case 36295:return r_;case 36296:return a_;case 35678:case 36198:case 36298:case 36306:case 35682:return o_;case 35679:case 36299:case 36307:return l_;case 35680:case 36300:case 36308:case 36293:return c_;case 36289:case 36303:case 36311:case 36292:return h_}}class d_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Xg(t.type)}}class f_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=u_(t.type)}}class p_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Za=/(\w+)(\])?(\[|\.)?/g;function Wc(i,e){i.seq.push(e),i.map[e.id]=e}function m_(i,e,t){const n=i.name,s=n.length;for(Za.lastIndex=0;;){const r=Za.exec(n),a=Za.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Wc(t,c===void 0?new d_(o,i,e):new f_(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new p_(o),Wc(t,u)),t=u}}}class Yr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);m_(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Xc(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const g_=37297;let __=0;function v_(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Yc=new ot;function x_(i){vt._getMatrix(Yc,vt.workingColorSpace,i);const e=`mat3( ${Yc.elements.map(t=>t.toFixed(4))} )`;switch(vt.getTransfer(i)){case jr:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return at("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function qc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+v_(i.getShaderSource(e),o)}else return r}function y_(i,e){const t=x_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const M_={[Lh]:"Linear",[Dh]:"Reinhard",[Ih]:"Cineon",[il]:"ACESFilmic",[Uh]:"AgX",[Fh]:"Neutral",[Nh]:"Custom"};function S_(i,e){const t=M_[e];return t===void 0?(at("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Pr=new F;function b_(){vt.getLuminanceCoefficients(Pr);const i=Pr.x.toFixed(4),e=Pr.y.toFixed(4),t=Pr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function w_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Is).join(`
`)}function E_(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function T_(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Is(i){return i!==""}function $c(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Zc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const A_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ko(i){return i.replace(A_,R_)}function R_(i,e){const t=ut[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ko(t)}const C_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kc(i){return i.replace(C_,P_)}function P_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const L_={[kr]:"SHADOWMAP_TYPE_PCF",[Ls]:"SHADOWMAP_TYPE_VSM"};function D_(i){return L_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const I_={[Ri]:"ENVMAP_MODE_REFRACTION"};function N_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":I_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const U_={[nl]:"ENVMAP_BLENDING_MULTIPLY",[Nd]:"ENVMAP_BLENDING_MIX",[Ud]:"ENVMAP_BLENDING_ADD"};function F_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":U_[i.combine]||"ENVMAP_BLENDING_NONE"}function O_(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=D_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=N_(t),u=F_(t),m=w_(t),f=E_(r),_=s.createProgram();let S,d,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Is).join(`
`),S.length>0&&(S+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Is).join(`
`),d.length>0&&(d+=`
`)):(S=[Jc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Is).join(`
`),d=[Jc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Jn?"#define TONE_MAPPING":"",t.toneMapping!==Jn?ut.tonemapping_pars_fragment:"",t.toneMapping!==Jn?S_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,y_("linearToOutputTexel",t.outputColorSpace),b_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Is).join(`
`)),a=Ko(a),a=$c(a,t),a=Zc(a,t),o=Ko(o),o=$c(o,t),o=Zc(o,t),a=Kc(a),o=Kc(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,S=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,d=["#define varying in",t.glslVersion===Gl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const E=g+S+a,R=g+d+o,T=Xc(s,s.VERTEX_SHADER,E),P=Xc(s,s.FRAGMENT_SHADER,R);s.attachShader(_,T),s.attachShader(_,P),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function v(C){if(i.debug.checkShaderErrors){const N=s.getProgramInfoLog(_)||"",H=s.getShaderInfoLog(T)||"",U=s.getShaderInfoLog(P)||"",W=N.trim(),q=H.trim(),le=U.trim();let Y=!0,ae=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,T,P);else{const te=qc(s,T,"vertex"),O=qc(s,P,"fragment");xt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+W+`
`+te+`
`+O)}else W!==""?at("WebGLProgram: Program Info Log:",W):(q===""||le==="")&&(ae=!1);ae&&(C.diagnostics={runnable:Y,programLog:W,vertexShader:{log:q,prefix:S},fragmentShader:{log:le,prefix:d}})}s.deleteShader(T),s.deleteShader(P),p=new Yr(s,_),b=T_(s,_)}let p;this.getUniforms=function(){return p===void 0&&v(this),p};let b;this.getAttributes=function(){return b===void 0&&v(this),b};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(_,g_)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=__++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=P,this}let k_=0;class B_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new z_(e),t.set(e,n)),n}}class z_{constructor(e){this.id=k_++,this.code=e,this.usedTimes=0}}function V_(i){return i===Ci||i===$r||i===Zr}function H_(i,e,t,n,s,r){const a=new dl,o=new B_,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return l.add(p),p===0?"uv":`uv${p}`}function _(p,b,D,C,N,H){const U=C.fog,W=N.geometry,q=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?C.environment:null,le=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,Y=e.get(p.envMap||q,le),ae=m[p.type];let te=n.precision;p.precision!==null&&(te=n.getMaxPrecision(p.precision),te!==p.precision&&at("WebGLProgram.getParameters:",p.precision,"not supported, using",te,"instead."));const O=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,he=O!==void 0?O.length:0;let Q=0;W.morphAttributes.position!==void 0&&(Q=1),W.morphAttributes.normal!==void 0&&(Q=2),W.morphAttributes.color!==void 0&&(Q=3);let Fe,G,I,se;if(ae){const Le=In[ae];Fe=Le.vertexShader,G=Le.fragmentShader}else{Fe=p.vertexShader,G=p.fragmentShader;const Le=o.getVertexShaderStage(p),tt=o.getFragmentShaderStage(p);o.update(p,Le,tt),I=Le.id,se=tt.id}const Ae=i.getRenderTarget(),ie=i.state.buffers.depth.getReversed(),be=N.isInstancedMesh===!0,$=N.isBatchedMesh===!0,Z=!!p.map,ye=!!p.matcap,xe=!!Y,K=xe&&Y.isPMREMTexture===!0,ve=!!p.aoMap,j=!!p.lightMap,X=!!p.bumpMap&&p.wireframe===!1,de=!!p.normalMap,Ve=!!p.displacementMap,Ue=!!p.emissiveMap,Ze=!!p.metalnessMap,ge=!!p.roughnessMap,we=p.anisotropy>0,L=p.clearcoat>0,Qe=p.diffuseRoughness>0,V=p.dispersion>0,Ie=p.retroreflectivity>0,ue=p.iridescence>0,st=p.sheen>0,We=p.transmission>0,Be=we&&!!p.anisotropyMap,A=L&&!!p.clearcoatMap,y=L&&!!p.clearcoatNormalMap,z=L&&!!p.clearcoatRoughnessMap,me=Qe&&!!p.diffuseRoughnessMap,pe=ue&&!!p.iridescenceMap,Ee=ue&&!!p.iridescenceThicknessMap,Pe=st&&!!p.sheenColorMap,re=st&&!!p.sheenRoughnessMap,fe=!!p.specularMap,Te=!!p.specularColorMap,qe=!!p.specularIntensityMap,M=We&&!!p.transmissionMap,B=We&&!!p.thicknessMap,ne=!!p.gradientMap,_e=!!p.alphaMap,De=p.alphaTest>0,Re=!!p.alphaHash,ze=!!p.extensions;let ce=Jn;p.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(ce=i.toneMapping);const $e=K?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,Se={shaderID:ae,shaderType:p.type,shaderName:p.name,vertexShader:Fe,fragmentShader:G,defines:p.defines,customVertexShaderID:I,customFragmentShaderID:se,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:te,batching:$,batchingColor:$&&N._colorsTexture!==null,instancing:be,instancingColor:be&&N.instanceColor!==null,instancingMorph:be&&N.morphTexture!==null,outputColorSpace:Ae===null?i.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:vt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Z,matcap:ye,envMap:xe,envMapMode:xe&&Y.mapping,envMapPMREM:K,envMapMaxLod:K?$e.length-1:null,envMapSize:K?$e[0].width:null,aoMap:ve,lightMap:j,bumpMap:X,normalMap:de,displacementMap:Ve,emissiveMap:Ue,normalMapObjectSpace:de&&p.normalMapType===kd,normalMapTangentSpace:de&&p.normalMapType===Kr,packedNormalMap:de&&p.normalMapType===Kr&&V_(p.normalMap.format),metalnessMap:Ze,roughnessMap:ge,anisotropy:we,anisotropyMap:Be,clearcoat:L,clearcoatMap:A,clearcoatNormalMap:y,clearcoatRoughnessMap:z,diffuseRoughness:Qe,diffuseRoughnessMap:me,dispersion:V,retroreflection:Ie,iridescence:ue,iridescenceMap:pe,iridescenceThicknessMap:Ee,sheen:st,sheenColorMap:Pe,sheenRoughnessMap:re,specularMap:fe,specularColorMap:Te,specularIntensityMap:qe,transmission:We,transmissionMap:M,thicknessMap:B,gradientMap:ne,opaque:p.transparent===!1&&p.blending===Us&&p.alphaToCoverage===!1,alphaMap:_e,alphaTest:De,alphaHash:Re,combine:p.combine,mapUv:Z&&f(p.map.channel),aoMapUv:ve&&f(p.aoMap.channel),lightMapUv:j&&f(p.lightMap.channel),bumpMapUv:X&&f(p.bumpMap.channel),normalMapUv:de&&f(p.normalMap.channel),displacementMapUv:Ve&&f(p.displacementMap.channel),emissiveMapUv:Ue&&f(p.emissiveMap.channel),metalnessMapUv:Ze&&f(p.metalnessMap.channel),roughnessMapUv:ge&&f(p.roughnessMap.channel),anisotropyMapUv:Be&&f(p.anisotropyMap.channel),clearcoatMapUv:A&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:me&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:pe&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:re&&f(p.sheenRoughnessMap.channel),specularMapUv:fe&&f(p.specularMap.channel),specularColorMapUv:Te&&f(p.specularColorMap.channel),specularIntensityMapUv:qe&&f(p.specularIntensityMap.channel),transmissionMapUv:M&&f(p.transmissionMap.channel),thicknessMapUv:B&&f(p.thicknessMap.channel),alphaMapUv:_e&&f(p.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(de||we),vertexNormals:!!W.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!W.attributes.uv&&(Z||_e),fog:!!U,useFog:p.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||W.attributes.normal===void 0&&de===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ie,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Q,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter(Le=>Le.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:ce,decodeVideoTexture:Z&&p.map.isVideoTexture===!0&&vt.getTransfer(p.map.colorSpace)===Tt,decodeVideoTextureEmissive:Ue&&p.emissiveMap.isVideoTexture===!0&&vt.getTransfer(p.emissiveMap.colorSpace)===Tt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Dt,flipSided:p.side===on,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:ze&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&p.extensions.multiDraw===!0||$)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Se.vertexUv1s=l.has(1),Se.vertexUv2s=l.has(2),Se.vertexUv3s=l.has(3),l.clear(),Se}function S(p){const b=[];if(p.shaderID?b.push(p.shaderID):(b.push(p.customVertexShaderID),b.push(p.customFragmentShaderID)),p.defines!==void 0)for(const D in p.defines)b.push(D),b.push(p.defines[D]);return p.isRawShaderMaterial===!1&&(d(b,p),g(b,p)),b.push(p.customProgramCacheKey),b.join()}function d(p,b){p.push(b.precision),p.push(b.outputColorSpace),p.push(b.envMapMode),p.push(b.envMapPMREM),p.push(b.envMapMaxLod),p.push(b.envMapSize),p.push(b.mapUv),p.push(b.alphaMapUv),p.push(b.lightMapUv),p.push(b.aoMapUv),p.push(b.bumpMapUv),p.push(b.normalMapUv),p.push(b.displacementMapUv),p.push(b.emissiveMapUv),p.push(b.metalnessMapUv),p.push(b.roughnessMapUv),p.push(b.anisotropyMapUv),p.push(b.clearcoatMapUv),p.push(b.clearcoatNormalMapUv),p.push(b.clearcoatRoughnessMapUv),p.push(b.diffuseRoughnessMapUv),p.push(b.iridescenceMapUv),p.push(b.iridescenceThicknessMapUv),p.push(b.sheenColorMapUv),p.push(b.sheenRoughnessMapUv),p.push(b.specularMapUv),p.push(b.specularColorMapUv),p.push(b.specularIntensityMapUv),p.push(b.transmissionMapUv),p.push(b.thicknessMapUv),p.push(b.combine),p.push(b.fogExp2),p.push(b.sizeAttenuation),p.push(b.morphTargetsCount),p.push(b.numSunLights),p.push(b.numDirLights),p.push(b.numPointLights),p.push(b.numSpotLights),p.push(b.numSpotLightMaps),p.push(b.numHemiLights),p.push(b.numRectAreaLights),p.push(b.numSunLightShadows),p.push(b.numDirLightShadows),p.push(b.numPointLightShadows),p.push(b.numSpotLightShadows),p.push(b.numSpotLightShadowsWithMaps),p.push(b.numLightProbeGrids),p.push(b.shadowMapType),p.push(b.toneMapping),p.push(b.numClippingPlanes),p.push(b.numClipIntersection),p.push(b.depthPacking)}function g(p,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function E(p){const b=m[p.type];let D;if(b){const C=In[b];D=sp.clone(C.uniforms)}else D=p.uniforms;return D}function R(p,b){let D=h.get(b);return D!==void 0?++D.usedTimes:(D=new O_(i,b,p,s),c.push(D),h.set(b,D)),D}function T(p){if(--p.usedTimes===0){const b=c.indexOf(p);c[b]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function P(p){o.remove(p)}function v(){o.dispose()}return{getParameters:_,getProgramCacheKey:S,getUniforms:E,acquireProgram:R,releaseProgram:T,releaseShaderCache:P,programs:c,dispose:v}}function G_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function W_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function jc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Qc(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(m){let f=0;return m.isInstancedMesh&&(f+=2),m.isSkinnedMesh&&(f+=1),f}function o(m,f,_,S,d,g){let E=i[e];return E===void 0?(E={id:m.id,object:m,geometry:f,material:_,materialVariant:a(m),groupOrder:S,renderOrder:m.renderOrder,z:d,group:g},i[e]=E):(E.id=m.id,E.object=m,E.geometry=f,E.material=_,E.materialVariant=a(m),E.groupOrder=S,E.renderOrder=m.renderOrder,E.z=d,E.group=g),e++,E}function l(m,f,_,S,d,g,E){E.reversedDepth===!0&&(d=-d);const R=o(m,f,_,S,d,g);_.transmission>0?n.push(R):_.transparent===!0?s.push(R):t.push(R)}function c(m,f,_,S,d,g){const E=o(m,f,_,S,d,g);_.transmission>0?n.unshift(E):_.transparent===!0?s.unshift(E):t.unshift(E)}function h(m,f){t.length>1&&t.sort(m||W_),n.length>1&&n.sort(f||jc),s.length>1&&s.sort(f||jc)}function u(){for(let m=e,f=i.length;m<f;m++){const _=i[m];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function X_(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Qc,i.set(n,[a])):s>=r.length?(a=new Qc,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Y_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new ht};break;case"SpotLight":t={position:new F,direction:new F,color:new ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new ht,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new ht,groundColor:new ht};break;case"RectAreaLight":t={color:new ht,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function q_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let $_=0;function Z_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function K_(i){const e=new Y_,t=q_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new bt,a=new bt;function o(c){let h=0,u=0,m=0,f=0,_=0,S=0,d=0,g=0,E=0,R=0,T=0,P=0,v=0,p=0,b=0,D=0;c.sort(Z_);for(let N=0,H=c.length;N<H;N++){const U=c[N],W=U.color,q=U.intensity,le=U.distance;let Y=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Ci?Y=U.shadow.map.texture:Y=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=W.r*q,u+=W.g*q,m+=W.b*q;else if(U.isSunLight){const ae=e.get(U);if(ae.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const te=U.shadow,O=t.get(U);O.shadowIntensity=te.intensity,O.shadowBias=te.bias,O.shadowNormalBias=te.normalBias,O.shadowRadius=te.radius,O.shadowMapSize.copy(te.mapSize).multiply(te.getFrameExtents()),n.sunShadow[_]=O,n.sunShadowMap[_]=Y;const he=te.getViewportCount();for(let Q=0;Q<he;Q++)n.sunShadowMatrix[S+Q]=te.getMatrix(Q),n.sunShadowCascade[S+Q]=te._cascadeData[Q];S+=he,_++}n.sun[f]=ae,f++}else if(U.isDirectionalLight){const ae=e.get(U);if(ae.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const te=U.shadow,O=t.get(U);O.shadowIntensity=te.intensity,O.shadowBias=te.bias,O.shadowNormalBias=te.normalBias,O.shadowRadius=te.radius,O.shadowMapSize=te.mapSize,n.directionalShadow[d]=O,n.directionalShadowMap[d]=Y,n.directionalShadowMatrix[d]=U.shadow.matrix,P++}n.directional[d]=ae,d++}else if(U.isSpotLight){const ae=e.get(U);ae.position.setFromMatrixPosition(U.matrixWorld),ae.color.copy(W).multiplyScalar(q),ae.distance=le,ae.coneCos=Math.cos(U.angle),ae.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),ae.decay=U.decay,n.spot[E]=ae;const te=U.shadow;if(U.map&&(n.spotLightMap[b]=U.map,b++,te.updateMatrices(U),U.castShadow&&D++),n.spotLightMatrix[E]=te.matrix,U.castShadow){const O=t.get(U);O.shadowIntensity=te.intensity,O.shadowBias=te.bias,O.shadowNormalBias=te.normalBias,O.shadowRadius=te.radius,O.shadowMapSize=te.mapSize,n.spotShadow[E]=O,n.spotShadowMap[E]=Y,p++}E++}else if(U.isRectAreaLight){const ae=e.get(U);ae.color.copy(W).multiplyScalar(q),ae.halfWidth.set(U.width*.5,0,0),ae.halfHeight.set(0,U.height*.5,0),n.rectArea[R]=ae,R++}else if(U.isPointLight){const ae=e.get(U);if(ae.color.copy(U.color).multiplyScalar(U.intensity),ae.distance=U.distance,ae.decay=U.decay,U.castShadow){const te=U.shadow,O=t.get(U);O.shadowIntensity=te.intensity,O.shadowBias=te.bias,O.shadowNormalBias=te.normalBias,O.shadowRadius=te.radius,O.shadowMapSize=te.mapSize,O.shadowCameraNear=te.camera.near,O.shadowCameraFar=te.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=U.shadow.matrix,v++}n.point[g]=ae,g++}else if(U.isHemisphereLight){const ae=e.get(U);ae.skyColor.copy(U.color).multiplyScalar(q),ae.groundColor.copy(U.groundColor).multiplyScalar(q),n.hemi[T]=ae,T++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Xe.LTC_FLOAT_1,n.rectAreaLTC2=Xe.LTC_FLOAT_2):(n.rectAreaLTC1=Xe.LTC_HALF_1,n.rectAreaLTC2=Xe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=m;const C=n.hash;(C.sunLength!==f||C.directionalLength!==d||C.pointLength!==g||C.spotLength!==E||C.rectAreaLength!==R||C.hemiLength!==T||C.numSunShadows!==_||C.numDirectionalShadows!==P||C.numPointShadows!==v||C.numSpotShadows!==p||C.numSpotMaps!==b)&&(n.sun.length=f,n.directional.length=d,n.spot.length=E,n.rectArea.length=R,n.point.length=g,n.hemi.length=T,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=v,n.pointShadowMap.length=v,n.pointShadowMatrix.length=v,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+b-D,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=D,C.sunLength=f,C.directionalLength=d,C.pointLength=g,C.spotLength=E,C.rectAreaLength=R,C.hemiLength=T,C.numSunShadows=_,C.numDirectionalShadows=P,C.numPointShadows=v,C.numSpotShadows=p,C.numSpotMaps=b,n.version=$_++)}function l(c,h){let u=0,m=0,f=0,_=0,S=0,d=0;const g=h.matrixWorldInverse;for(let E=0,R=c.length;E<R;E++){const T=c[E];if(T.isSunLight){const P=n.sun[u];P.direction.setFromMatrixPosition(T.matrixWorld),P.direction.transformDirection(g),u++}else if(T.isDirectionalLight){const P=n.directional[m];P.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(g),m++}else if(T.isSpotLight){const P=n.spot[_];P.position.setFromMatrixPosition(T.matrixWorld),P.position.applyMatrix4(g),P.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(g),_++}else if(T.isRectAreaLight){const P=n.rectArea[S];P.position.setFromMatrixPosition(T.matrixWorld),P.position.applyMatrix4(g),a.identity(),r.copy(T.matrixWorld),r.premultiply(g),a.extractRotation(r),P.halfWidth.set(T.width*.5,0,0),P.halfHeight.set(0,T.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),S++}else if(T.isPointLight){const P=n.point[f];P.position.setFromMatrixPosition(T.matrixWorld),P.position.applyMatrix4(g),f++}else if(T.isHemisphereLight){const P=n.hemi[d];P.direction.setFromMatrixPosition(T.matrixWorld),P.direction.transformDirection(g),d++}}}return{setup:o,setupView:l,state:n}}function eh(i){const e=new K_(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,m)=>u.priority-m.priority||u.id-m.id)}function c(u){e.setupView(t,u)}const h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function J_(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new eh(i),e.set(s,[o])):r>=a.length?(o=new eh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const j_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Q_=`uniform sampler2D shadow_pass;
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
}`,ev=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],tv=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],th=new bt,Ts=new F,Ka=new F;function nv(i,e,t){let n=new Hs;const s=new Ne,r=new Ne,a=new wt,o=new cp,l=new hp,c={},h=t.maxTextureSize,u={[Ai]:on,[on]:Ai,[Dt]:Dt},m=new Li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:j_,fragmentShader:Q_}),f=m.clone();f.defines.HORIZONTAL_PASS=1;const _=new Xt;_.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const S=new it(_,m),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kr;let g=this.type;this.render=function(v,p,b){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||v.length===0)return;this.type===md&&(at("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=kr);const D=i.getRenderTarget(),C=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),H=i.state;H.setBlending(is),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const U=g!==this.type;U&&p.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(q=>q.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,q=v.length;W<q;W++){const le=v[W],Y=le.shadow;if(Y===void 0){at("WebGLShadowMap:",le,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);const ae=Y.getFrameExtents();s.multiply(ae),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ae.x),s.x=r.x*ae.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ae.y),s.y=r.y*ae.y,Y.mapSize.y=r.y));const te=i.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=te,Y.map===null||U===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===Ls){if(le.isPointLight){at("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new Un(s.x,s.y,{format:Ci,type:kn,minFilter:dn,magFilter:dn,generateMipmaps:!1}),Y.map.texture.name=le.name+".shadowMap",Y.map.depthTexture=new os(s.x,s.y,xn),Y.map.depthTexture.name=le.name+".shadowMapDepth",Y.map.depthTexture.format=Qn,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Ft,Y.map.depthTexture.magFilter=Ft}else le.isPointLight?(Y.map=new xl(s.x),Y.map.depthTexture=new ou(s.x,On)):(Y.map=new Un(s.x,s.y),Y.map.depthTexture=new os(s.x,s.y,On)),Y.map.depthTexture.name=le.name+".shadowMap",Y.map.depthTexture.format=Qn,this.type===kr?(Y.map.depthTexture.compareFunction=te?Xh:Wh,Y.map.depthTexture.minFilter=dn,Y.map.depthTexture.magFilter=dn):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Ft,Y.map.depthTexture.magFilter=Ft);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y)&&Y.map.setSize(s.x,s.y);const O=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();le.isPointLight!==!0&&Y.updateMatrices(le,b);const he=Y.camera.layers.mask&4294967294?Y.camera.layers:b.layers;for(let Q=0;Q<O;Q++){const Fe=Y.getCamera(Q);if(le.isPointLight){const G=Y.camera,I=Y.matrix,se=le.distance||G.far;se!==G.far&&(G.far=se,G.updateProjectionMatrix()),Ts.setFromMatrixPosition(le.matrixWorld),G.position.copy(Ts),Ka.copy(G.position),Ka.add(ev[Q]),G.up.copy(tv[Q]),G.lookAt(Ka),G.updateMatrixWorld(),I.makeTranslation(-Ts.x,-Ts.y,-Ts.z),th.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(th,G.coordinateSystem,G.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)i.setRenderTarget(Y.map,Q),i.clear();else{Q===0&&(i.setRenderTarget(Y.map),i.clear());const G=Y.getViewport(Q);a.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),H.viewport(a)}n=Y.getFrustum(Q),T(p,b,Fe,le,he,this.type)}Y.isPointLightShadow!==!0&&this.type===Ls&&E(Y,b),Y.needsUpdate=!1}g=this.type,d.needsUpdate=!1,i.setRenderTarget(D,C,N)};function E(v,p){const b=e.update(S);m.defines.VSM_SAMPLES!==v.blurSamples&&(m.defines.VSM_SAMPLES=v.blurSamples,f.defines.VSM_SAMPLES=v.blurSamples,m.needsUpdate=!0,f.needsUpdate=!0),v.mapPass===null?v.mapPass=new Un(s.x,s.y,{format:Ci,type:kn}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),m.uniforms.shadow_pass.value=v.map.depthTexture,m.uniforms.resolution.value.set(v.map.width,v.map.height),m.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(p,null,b,m,S,null),f.uniforms.shadow_pass.value=v.mapPass.texture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(p,null,b,f,S,null)}function R(v,p,b,D){let C=null;const N=b.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(N!==void 0)C=N;else if(C=b.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){const H=C.uuid,U=p.uuid;let W=c[H];W===void 0&&(W={},c[H]=W);let q=W[U];q===void 0&&(q=C.clone(),W[U]=q,p.addEventListener("dispose",P)),C=q}if(C.visible=p.visible,C.wireframe=p.wireframe,D===Ls?C.side=p.shadowSide!==null?p.shadowSide:p.side:C.side=p.shadowSide!==null?p.shadowSide:u[p.side],C.alphaMap=p.alphaMap,C.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,C.map=p.map,C.clipShadows=p.clipShadows,C.clippingPlanes=p.clippingPlanes,C.clipIntersection=p.clipIntersection,C.displacementMap=p.displacementMap,C.displacementScale=p.displacementScale,C.displacementBias=p.displacementBias,C.wireframeLinewidth=p.wireframeLinewidth,C.linewidth=p.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const H=i.properties.get(C);H.light=b}return C}function T(v,p,b,D,C,N){if(v.visible===!1)return;if(v.layers.test(C)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&N===Ls)&&(!v.frustumCulled||v.intersectsFrustum(n))){v.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,v.matrixWorld);const W=e.update(v),q=v.material;if(Array.isArray(q)){const le=W.groups;for(let Y=0,ae=le.length;Y<ae;Y++){const te=le[Y],O=q[te.materialIndex];if(O&&O.visible){const he=R(v,O,D,N);v.onBeforeShadow(i,v,p,b,W,he,te),i.renderBufferDirect(b,null,W,he,v,te),v.onAfterShadow(i,v,p,b,W,he,te)}}}else if(q.visible){const le=R(v,q,D,N);v.onBeforeShadow(i,v,p,b,W,le,null),i.renderBufferDirect(b,null,W,le,v,null),v.onAfterShadow(i,v,p,b,W,le,null)}}const U=v.children;for(let W=0,q=U.length;W<q;W++)T(U[W],p,b,D,C,N)}function P(v){v.target.removeEventListener("dispose",P);for(const b in c){const D=c[b],C=v.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}function iv(i,e){function t(){let M=!1;const B=new wt;let ne=null;const _e=new wt(0,0,0,0);return{setMask:function(De){ne!==De&&!M&&(i.colorMask(De,De,De,De),ne=De)},setLocked:function(De){M=De},setClear:function(De,Re,ze,ce,$e){$e===!0&&(De*=ce,Re*=ce,ze*=ce),B.set(De,Re,ze,ce),_e.equals(B)===!1&&(i.clearColor(De,Re,ze,ce),_e.copy(B))},reset:function(){M=!1,ne=null,_e.set(-1,0,0,0)}}}function n(){let M=!1,B=!1,ne=null,_e=null,De=null;return{setReversed:function(Re){if(B!==Re){const ze=e.get("EXT_clip_control");Re?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),B=Re;const ce=De;De=null,this.setClear(ce)}},getReversed:function(){return B},setTest:function(Re){Re?ie(i.DEPTH_TEST):be(i.DEPTH_TEST)},setMask:function(Re){ne!==Re&&!M&&(i.depthMask(Re),ne=Re)},setFunc:function(Re){if(B&&(Re=$d[Re]),_e!==Re){switch(Re){case so:i.depthFunc(i.NEVER);break;case ro:i.depthFunc(i.ALWAYS);break;case ao:i.depthFunc(i.LESS);break;case Bs:i.depthFunc(i.LEQUAL);break;case oo:i.depthFunc(i.EQUAL);break;case lo:i.depthFunc(i.GEQUAL);break;case co:i.depthFunc(i.GREATER);break;case ho:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=Re}},setLocked:function(Re){M=Re},setClear:function(Re){De!==Re&&(De=Re,B&&(Re=1-Re),i.clearDepth(Re))},reset:function(){M=!1,ne=null,_e=null,De=null,B=!1}}}function s(){let M=!1,B=null,ne=null,_e=null,De=null,Re=null,ze=null,ce=null,$e=null;return{setTest:function(Se){M||(Se?ie(i.STENCIL_TEST):be(i.STENCIL_TEST))},setMask:function(Se){B!==Se&&!M&&(i.stencilMask(Se),B=Se)},setFunc:function(Se,Le,tt){(ne!==Se||_e!==Le||De!==tt)&&(i.stencilFunc(Se,Le,tt),ne=Se,_e=Le,De=tt)},setOp:function(Se,Le,tt){(Re!==Se||ze!==Le||ce!==tt)&&(i.stencilOp(Se,Le,tt),Re=Se,ze=Le,ce=tt)},setLocked:function(Se){M=Se},setClear:function(Se){$e!==Se&&(i.clearStencil(Se),$e=Se)},reset:function(){M=!1,B=null,ne=null,_e=null,De=null,Re=null,ze=null,ce=null,$e=null}}}const r=new t,a=new n,o=new s;let l={};const c=new WeakMap;let h={},u={},m={},f=new WeakMap,_=[],S=null,d=!1,g=null,E=null,R=null,T=null,P=null,v=null,p=null,b=new ht(0,0,0),D=0,C=!1,N=null,H=null,U=null,W=null,q=null;const le=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,ae=0;const te=i.getParameter(i.VERSION);te.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(te)[1]),Y=ae>=1):te.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),Y=ae>=2);let O=null,he={};const Q=i.getParameter(i.SCISSOR_BOX),Fe=i.getParameter(i.VIEWPORT),G=new wt().fromArray(Q),I=new wt().fromArray(Fe);function se(M,B,ne,_e){const De=new Uint8Array(4),Re=i.createTexture();i.bindTexture(M,Re),i.texParameteri(M,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(M,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ze=0;ze<ne;ze++)M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY?i.texImage3D(B,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,De):i.texImage2D(B+ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,De);return Re}const Ae={};Ae[i.TEXTURE_2D]=se(i.TEXTURE_2D,i.TEXTURE_2D,1),Ae[i.TEXTURE_CUBE_MAP]=se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[i.TEXTURE_2D_ARRAY]=se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ae[i.TEXTURE_3D]=se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ie(i.DEPTH_TEST),a.setFunc(Bs),de(!1),Ve(kl),ie(i.CULL_FACE),j(is);function ie(M){h[M]!==!0&&(i.enable(M),h[M]=!0)}function be(M){h[M]!==!1&&(i.disable(M),h[M]=!1)}function $(M,B){return M===i.FRAMEBUFFER?m[i.DRAW_FRAMEBUFFER]===B&&m[i.READ_FRAMEBUFFER]===B?!1:(i.bindFramebuffer(i.FRAMEBUFFER,B),m[i.DRAW_FRAMEBUFFER]=B,m[i.READ_FRAMEBUFFER]=B,!0):m[M]===B?!1:(i.bindFramebuffer(M,B),m[M]=B,!0)}function Z(M){return M===i.FRAMEBUFFER&&(M=i.DRAW_FRAMEBUFFER),m[M]||null}function ye(M,B){let ne=_,_e=!1;if(M){ne=f.get(B),ne===void 0&&(ne=[],f.set(B,ne));const De=M.textures;if(ne.length!==De.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let Re=0,ze=De.length;Re<ze;Re++)ne[Re]=i.COLOR_ATTACHMENT0+Re;ne.length=De.length,_e=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,_e=!0);_e&&i.drawBuffers(ne)}function xe(M){return S!==M?(i.useProgram(M),S=M,!0):!1}const K={[Qi]:i.FUNC_ADD,[_d]:i.FUNC_SUBTRACT,[vd]:i.FUNC_REVERSE_SUBTRACT};K[xd]=i.MIN,K[yd]=i.MAX;const ve={[Md]:i.ZERO,[Sd]:i.ONE,[bd]:i.SRC_COLOR,[Ch]:i.SRC_ALPHA,[Cd]:i.SRC_ALPHA_SATURATE,[Ad]:i.DST_COLOR,[Ed]:i.DST_ALPHA,[wd]:i.ONE_MINUS_SRC_COLOR,[Ph]:i.ONE_MINUS_SRC_ALPHA,[Rd]:i.ONE_MINUS_DST_COLOR,[Td]:i.ONE_MINUS_DST_ALPHA,[Pd]:i.CONSTANT_COLOR,[Ld]:i.ONE_MINUS_CONSTANT_COLOR,[Dd]:i.CONSTANT_ALPHA,[Id]:i.ONE_MINUS_CONSTANT_ALPHA};function j(M,B,ne,_e,De,Re,ze,ce,$e,Se){if(M===is){d===!0&&(be(i.BLEND),d=!1);return}if(d===!1&&(ie(i.BLEND),d=!0),M!==gd){if(M!==g||Se!==C){if((E!==Qi||P!==Qi)&&(i.blendEquation(i.FUNC_ADD),E=Qi,P=Qi),Se)switch(M){case Us:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bl:i.blendFunc(i.ONE,i.ONE);break;case zl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:xt("WebGLState: Invalid blending: ",M);break}else switch(M){case Us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case zl:xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vl:xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:xt("WebGLState: Invalid blending: ",M);break}R=null,T=null,v=null,p=null,b.set(0,0,0),D=0,g=M,C=Se}return}De=De||B,Re=Re||ne,ze=ze||_e,(B!==E||De!==P)&&(i.blendEquationSeparate(K[B],K[De]),E=B,P=De),(ne!==R||_e!==T||Re!==v||ze!==p)&&(i.blendFuncSeparate(ve[ne],ve[_e],ve[Re],ve[ze]),R=ne,T=_e,v=Re,p=ze),(ce.equals(b)===!1||$e!==D)&&(i.blendColor(ce.r,ce.g,ce.b,$e),b.copy(ce),D=$e),g=M,C=!1}function X(M,B){M.side===Dt?be(i.CULL_FACE):ie(i.CULL_FACE);let ne=M.side===on;B&&(ne=!ne),de(ne),M.blending===Us&&M.transparent===!1?j(is):j(M.blending,M.blendEquation,M.blendSrc,M.blendDst,M.blendEquationAlpha,M.blendSrcAlpha,M.blendDstAlpha,M.blendColor,M.blendAlpha,M.premultipliedAlpha),a.setFunc(M.depthFunc),a.setTest(M.depthTest),a.setMask(M.depthWrite),r.setMask(M.colorWrite);const _e=M.stencilWrite;o.setTest(_e),_e&&(o.setMask(M.stencilWriteMask),o.setFunc(M.stencilFunc,M.stencilRef,M.stencilFuncMask),o.setOp(M.stencilFail,M.stencilZFail,M.stencilZPass)),Ze(M.polygonOffset,M.polygonOffsetFactor,M.polygonOffsetUnits),M.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):be(i.SAMPLE_ALPHA_TO_COVERAGE)}function de(M){N!==M&&(M?i.frontFace(i.CW):i.frontFace(i.CCW),N=M)}function Ve(M){M!==fd?(ie(i.CULL_FACE),M!==H&&(M===kl?i.cullFace(i.BACK):M===pd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):be(i.CULL_FACE),H=M}function Ue(M){M!==U&&(Y&&i.lineWidth(M),U=M)}function Ze(M,B,ne){M?(ie(i.POLYGON_OFFSET_FILL),(W!==B||q!==ne)&&(W=B,q=ne,a.getReversed()&&(B=-B,ne=-ne),i.polygonOffset(B,ne))):be(i.POLYGON_OFFSET_FILL)}function ge(M){M?ie(i.SCISSOR_TEST):be(i.SCISSOR_TEST)}function we(M){M===void 0&&(M=i.TEXTURE0+le-1),O!==M&&(i.activeTexture(M),O=M)}function L(M,B,ne){ne===void 0&&(O===null?ne=i.TEXTURE0+le-1:ne=O);let _e=he[ne];_e===void 0&&(_e={type:void 0,texture:void 0},he[ne]=_e),(_e.type!==M||_e.texture!==B)&&(O!==ne&&(i.activeTexture(ne),O=ne),i.bindTexture(M,B||Ae[M]),_e.type=M,_e.texture=B)}function Qe(){const M=he[O];M!==void 0&&M.type!==void 0&&(i.bindTexture(M.type,null),M.type=void 0,M.texture=void 0)}function V(){try{i.compressedTexImage2D(...arguments)}catch(M){xt("WebGLState:",M)}}function Ie(){try{i.compressedTexImage3D(...arguments)}catch(M){xt("WebGLState:",M)}}function ue(){try{i.texSubImage2D(...arguments)}catch(M){xt("WebGLState:",M)}}function st(){try{i.texSubImage3D(...arguments)}catch(M){xt("WebGLState:",M)}}function We(){try{i.compressedTexSubImage2D(...arguments)}catch(M){xt("WebGLState:",M)}}function Be(){try{i.compressedTexSubImage3D(...arguments)}catch(M){xt("WebGLState:",M)}}function A(){try{i.texStorage2D(...arguments)}catch(M){xt("WebGLState:",M)}}function y(){try{i.texStorage3D(...arguments)}catch(M){xt("WebGLState:",M)}}function z(){try{i.texImage2D(...arguments)}catch(M){xt("WebGLState:",M)}}function me(){try{i.texImage3D(...arguments)}catch(M){xt("WebGLState:",M)}}function pe(M){return u[M]!==void 0?u[M]:i.getParameter(M)}function Ee(M,B){u[M]!==B&&(i.pixelStorei(M,B),u[M]=B)}function Pe(M){G.equals(M)===!1&&(i.scissor(M.x,M.y,M.z,M.w),G.copy(M))}function re(M){I.equals(M)===!1&&(i.viewport(M.x,M.y,M.z,M.w),I.copy(M))}function fe(M,B){let ne=c.get(B);ne===void 0&&(ne=new WeakMap,c.set(B,ne));let _e=ne.get(M);_e===void 0&&(_e=i.getUniformBlockIndex(B,M.name),i.uniformBlockBinding(B,_e,_e),ne.set(M,_e))}function Te(M,B,ne){const De=c.get(B).get(M);l[De]!==ne&&(i.bindBufferBase(i.UNIFORM_BUFFER,De,ne),l[De]=ne)}function qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},O=null,he={},m={},l={},f=new WeakMap,_=[],S=null,d=!1,g=null,E=null,R=null,T=null,P=null,v=null,p=null,b=new ht(0,0,0),D=0,C=!1,N=null,H=null,U=null,W=null,q=null,G.set(0,0,i.canvas.width,i.canvas.height),I.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ie,disable:be,bindFramebuffer:$,getBoundFramebuffer:Z,drawBuffers:ye,useProgram:xe,setBlending:j,setMaterial:X,setFlipSided:de,setCullFace:Ve,setLineWidth:Ue,setPolygonOffset:Ze,setScissorTest:ge,activeTexture:we,bindTexture:L,unbindTexture:Qe,compressedTexImage2D:V,compressedTexImage3D:Ie,texImage2D:z,texImage3D:me,pixelStorei:Ee,getParameter:pe,updateUBOMapping:fe,uniformBlockBinding:Te,texStorage2D:A,texStorage3D:y,texSubImage2D:ue,texSubImage3D:st,compressedTexSubImage2D:We,compressedTexSubImage3D:Be,scissor:Pe,viewport:re,reset:qe}}function sv(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ne,h=new WeakMap,u=new Set;let m;const f=new WeakMap,_=new Set,S=new FinalizationRegistry(A=>_.delete(A));let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,y){return d?new OffscreenCanvas(A,y):Qr("canvas")}function E(A,y,z){let me=1;const pe=Be(A);if((pe.width>z||pe.height>z)&&(me=z/Math.max(pe.width,pe.height)),me<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const Ee=Math.floor(me*pe.width),Pe=Math.floor(me*pe.height);m===void 0&&(m=g(Ee,Pe));const re=y?g(Ee,Pe):m;return re.width=Ee,re.height=Pe,re.getContext("2d").drawImage(A,0,0,Ee,Pe),at("WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+Ee+"x"+Pe+")."),re}else return"data"in A&&at("WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),A;return A}function R(A){return A.type===xn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function T(A){i.generateMipmap(A)}function P(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(A,y,z,me,pe,Ee=!1){if(A!==null){if(i[A]!==void 0)return i[A];at("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Pe;me&&(Pe=e.get("EXT_texture_norm16"),Pe||at("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let re=y;if(y===i.RED&&(z===i.FLOAT&&(re=i.R32F),z===i.HALF_FLOAT&&(re=i.R16F),z===i.UNSIGNED_BYTE&&(re=i.R8),z===i.UNSIGNED_SHORT&&Pe&&(re=Pe.R16_EXT),z===i.SHORT&&Pe&&(re=Pe.R16_SNORM_EXT)),y===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(re=i.R8UI),z===i.UNSIGNED_SHORT&&(re=i.R16UI),z===i.UNSIGNED_INT&&(re=i.R32UI),z===i.BYTE&&(re=i.R8I),z===i.SHORT&&(re=i.R16I),z===i.INT&&(re=i.R32I)),y===i.RG&&(z===i.FLOAT&&(re=i.RG32F),z===i.HALF_FLOAT&&(re=i.RG16F),z===i.UNSIGNED_BYTE&&(re=i.RG8),z===i.UNSIGNED_SHORT&&Pe&&(re=Pe.RG16_EXT),z===i.SHORT&&Pe&&(re=Pe.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(re=i.RG8UI),z===i.UNSIGNED_SHORT&&(re=i.RG16UI),z===i.UNSIGNED_INT&&(re=i.RG32UI),z===i.BYTE&&(re=i.RG8I),z===i.SHORT&&(re=i.RG16I),z===i.INT&&(re=i.RG32I)),y===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(re=i.RGB8UI),z===i.UNSIGNED_SHORT&&(re=i.RGB16UI),z===i.UNSIGNED_INT&&(re=i.RGB32UI),z===i.BYTE&&(re=i.RGB8I),z===i.SHORT&&(re=i.RGB16I),z===i.INT&&(re=i.RGB32I)),y===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(re=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(re=i.RGBA16UI),z===i.UNSIGNED_INT&&(re=i.RGBA32UI),z===i.BYTE&&(re=i.RGBA8I),z===i.SHORT&&(re=i.RGBA16I),z===i.INT&&(re=i.RGBA32I)),y===i.RGB&&(z===i.UNSIGNED_SHORT&&Pe&&(re=Pe.RGB16_EXT),z===i.SHORT&&Pe&&(re=Pe.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(re=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(re=i.R11F_G11F_B10F)),y===i.RGBA){const fe=Ee?jr:vt.getTransfer(pe);z===i.FLOAT&&(re=i.RGBA32F),z===i.HALF_FLOAT&&(re=i.RGBA16F),z===i.UNSIGNED_BYTE&&(re=fe===Tt?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&Pe&&(re=Pe.RGBA16_EXT),z===i.SHORT&&Pe&&(re=Pe.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(re=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(re=i.RGB5_A1)}return(re===i.R16F||re===i.R32F||re===i.RG16F||re===i.RG32F||re===i.RGBA16F||re===i.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function p(A,y){let z;return A?y===null||y===On||y===as?z=i.DEPTH24_STENCIL8:y===xn?z=i.DEPTH32F_STENCIL8:y===zs&&(z=i.DEPTH24_STENCIL8,at("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===On||y===as?z=i.DEPTH_COMPONENT24:y===xn?z=i.DEPTH_COMPONENT32F:y===zs&&(z=i.DEPTH_COMPONENT16),z}function b(A,y){return R(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ft&&A.minFilter!==dn?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function D(A){const y=new WeakRef(A);n.get(A).__ref=y,_.add(y),S.register(A,y,y)}function C(A){const y=n.get(A).__ref;y!==void 0&&(_.delete(y),S.unregister(y))}function N(A){U(A.target)}function H(A){W(A.target)}function U(A){A.removeEventListener("dispose",N),C(A),le(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function W(A){A.removeEventListener("dispose",H),C(A),ae(A)}function q(){for(const A of _){const y=A.deref();y!==void 0&&(y.isRenderTarget===!0?W(y):U(y))}_.clear(),u.clear()}function le(A){const y=n.get(A);if(y.__webglInit===void 0)return;const z=A.source,me=f.get(z);if(me){const pe=me[y.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&Y(A),Object.keys(me).length===0&&f.delete(z)}n.remove(A)}function Y(A){const y=n.get(A);i.deleteTexture(y.__webglTexture);const z=A.source,me=f.get(z);delete me[y.__cacheKey],a.memory.textures--}function ae(A){const y=n.get(A);y.__depthDisposeCallback&&y.__depthDisposeCallback();const z=A.depthTexture;if(z&&z.renderTarget===A&&U(z),A.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(y.__webglFramebuffer[pe]))for(let Ee=0;Ee<y.__webglFramebuffer[pe].length;Ee++)i.deleteFramebuffer(y.__webglFramebuffer[pe][Ee]);else i.deleteFramebuffer(y.__webglFramebuffer[pe]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[pe])}else{if(Array.isArray(y.__webglFramebuffer))for(let pe=0;pe<y.__webglFramebuffer.length;pe++)i.deleteFramebuffer(y.__webglFramebuffer[pe]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let pe=0;pe<y.__webglColorRenderbuffer.length;pe++)y.__webglColorRenderbuffer[pe]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[pe]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const me=A.textures;for(let pe=0,Ee=me.length;pe<Ee;pe++){const Pe=n.get(me[pe]);Pe.__webglTexture&&(i.deleteTexture(Pe.__webglTexture),a.memory.textures--),n.remove(me[pe])}n.remove(A)}let te=0;function O(){te=0}function he(){return te}function Q(A){te=A}function Fe(){const A=te;return A>=s.maxTextures&&at("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),te+=1,A}function G(A){const y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.mipmapsAutoUpdate),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function I(A,y){const z=n.get(A);if(A.isVideoTexture&&st(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&z.__version!==A.version){const me=A.image;if(me===null)at("WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)at("WebGLRenderer: Texture marked for update but image is incomplete");else{j(z,A,y);return}}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+y)}function se(A,y){const z=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){j(z,A,y);return}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+y)}function Ae(A,y){const z=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){j(z,A,y);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+y)}function ie(A,y){const z=n.get(A);if(A.version>0&&z.__version!==A.version){X(z,A,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+y)}const be={[qr]:i.REPEAT,[Zn]:i.CLAMP_TO_EDGE,[uo]:i.MIRRORED_REPEAT},$={[Ft]:i.NEAREST,[va]:i.NEAREST_MIPMAP_NEAREST,[Hl]:i.NEAREST_MIPMAP_LINEAR,[dn]:i.LINEAR,[Fd]:i.LINEAR_MIPMAP_NEAREST,[rs]:i.LINEAR_MIPMAP_LINEAR},Z={[zd]:i.NEVER,[Yh]:i.ALWAYS,[Vd]:i.LESS,[Wh]:i.LEQUAL,[Hd]:i.EQUAL,[Xh]:i.GEQUAL,[Gd]:i.GREATER,[Wd]:i.NOTEQUAL};function ye(A,y){let z=y.magFilter,me=y.minFilter;if(y.type===xn&&y.format!==Qn&&y.format!==qn&&e.has("OES_texture_float_linear")===!1&&((z!==Ft||me!==Ft&&me!==va)&&Kn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=Ft,me=me!==Ft&&me!==dn&&y.mipmaps.length>0?va:Ft),i.texParameteri(A,i.TEXTURE_WRAP_S,be[y.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,be[y.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,be[y.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,$[z]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,$[me]),y.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Z[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ft||y.minFilter!==Hl&&y.minFilter!==rs||y.type===xn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const pe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,pe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function xe(A,y){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",N),D(y));const me=y.source;let pe=f.get(me);pe===void 0&&(pe={},f.set(me,pe));const Ee=G(y);if(Ee!==A.__cacheKey){pe[Ee]===void 0&&(pe[Ee]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),pe[Ee].usedTimes++;const Pe=pe[A.__cacheKey];Pe!==void 0&&(pe[A.__cacheKey].usedTimes--,Pe.usedTimes===0&&Y(y)),A.__cacheKey=Ee,A.__webglTexture=pe[Ee].texture}return z}function K(A,y,z){return Math.floor(Math.floor(A/z)/y)}function ve(A,y,z,me){const Ee=A.updateRanges;if(Ee.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,z,me,y.data);else{Ee.sort((qe,M)=>qe.start-M.start);let Pe=0;for(let qe=1;qe<Ee.length;qe++){const M=Ee[Pe],B=Ee[qe],ne=M.start+M.count,_e=K(B.start,y.width,4),De=K(M.start,y.width,4);B.start<=ne+1&&_e===De&&K(B.start+B.count-1,y.width,4)===_e?M.count=Math.max(M.count,B.start+B.count-M.start):(++Pe,Ee[Pe]=B)}Ee.length=Pe+1;const re=t.getParameter(i.UNPACK_ROW_LENGTH),fe=t.getParameter(i.UNPACK_SKIP_PIXELS),Te=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let qe=0,M=Ee.length;qe<M;qe++){const B=Ee[qe],ne=Math.floor(B.start/4),_e=Math.ceil(B.count/4),De=ne%y.width,Re=Math.floor(ne/y.width),ze=_e,ce=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,De),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re),t.texSubImage2D(i.TEXTURE_2D,0,De,Re,ze,ce,z,me,y.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,re),t.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Te)}}function j(A,y,z){let me=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(me=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(me=i.TEXTURE_3D);const pe=xe(A,y),Ee=y.source;t.bindTexture(me,A.__webglTexture,i.TEXTURE0+z);const Pe=n.get(Ee);if(Ee.version!==Pe.__version||pe===!0){if(t.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){const ce=vt.getPrimaries(vt.workingColorSpace),$e=y.colorSpace===li?null:vt.getPrimaries(y.colorSpace),Se=y.colorSpace===li||ce===$e?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let fe=E(y.image,!1,s.maxTextureSize);fe=We(y,fe);const Te=r.convert(y.format,y.colorSpace),qe=r.convert(y.type);let M=v(y.internalFormat,Te,qe,y.normalized,y.colorSpace,y.isVideoTexture);ye(me,y);let B;const ne=y.mipmaps,_e=y.isVideoTexture!==!0,De=Pe.__version===void 0||pe===!0,Re=Ee.dataReady,ze=b(y,fe);if(y.isDepthTexture)M=p(y.format===qn,y.type),De&&(_e?t.texStorage2D(i.TEXTURE_2D,1,M,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,M,fe.width,fe.height,0,Te,qe,null));else if(y.isDataTexture)if(ne.length>0){_e&&De&&t.texStorage2D(i.TEXTURE_2D,ze,M,ne[0].width,ne[0].height);for(let ce=0,$e=ne.length;ce<$e;ce++)B=ne[ce],_e?Re&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,B.width,B.height,Te,qe,B.data):t.texImage2D(i.TEXTURE_2D,ce,M,B.width,B.height,0,Te,qe,B.data);y.generateMipmaps=!1}else _e?(De&&t.texStorage2D(i.TEXTURE_2D,ze,M,fe.width,fe.height),Re&&ve(y,fe,Te,qe)):t.texImage2D(i.TEXTURE_2D,0,M,fe.width,fe.height,0,Te,qe,fe.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){_e&&De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,M,ne[0].width,ne[0].height,fe.depth);for(let ce=0,$e=ne.length;ce<$e;ce++)if(B=ne[ce],y.format!==Nn)if(Te!==null)if(_e){if(Re)if(y.layerUpdates.size>0){const Se=Nc(B.width,B.height,y.format,y.type);for(const Le of y.layerUpdates){const tt=B.data.subarray(Le*Se/B.data.BYTES_PER_ELEMENT,(Le+1)*Se/B.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,Le,B.width,B.height,1,Te,tt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,B.width,B.height,fe.depth,Te,B.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,M,B.width,B.height,fe.depth,0,B.data,0,0);else at("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?Re&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,B.width,B.height,fe.depth,Te,qe,B.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,M,B.width,B.height,fe.depth,0,Te,qe,B.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{_e&&De&&t.texStorage2D(i.TEXTURE_2D,ze,M,ne[0].width,ne[0].height);for(let ce=0,$e=ne.length;ce<$e;ce++)B=ne[ce],y.format!==Nn?Te!==null?_e?Re&&t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,B.width,B.height,Te,B.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,M,B.width,B.height,0,B.data):at("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?Re&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,B.width,B.height,Te,qe,B.data):t.texImage2D(i.TEXTURE_2D,ce,M,B.width,B.height,0,Te,qe,B.data)}else if(y.isDataArrayTexture)if(_e){if(De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,M,fe.width,fe.height,fe.depth),Re)if(y.layerUpdates.size>0){const ce=Nc(fe.width,fe.height,y.format,y.type);for(const $e of y.layerUpdates){const Se=fe.data.subarray($e*ce/fe.data.BYTES_PER_ELEMENT,($e+1)*ce/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$e,fe.width,fe.height,1,Te,qe,Se)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Te,qe,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,M,fe.width,fe.height,fe.depth,0,Te,qe,fe.data);else if(y.isData3DTexture)_e?(De&&t.texStorage3D(i.TEXTURE_3D,ze,M,fe.width,fe.height,fe.depth),Re&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Te,qe,fe.data)):t.texImage3D(i.TEXTURE_3D,0,M,fe.width,fe.height,fe.depth,0,Te,qe,fe.data);else if(y.isFramebufferTexture){if(De)if(_e)t.texStorage2D(i.TEXTURE_2D,ze,M,fe.width,fe.height);else{let ce=fe.width,$e=fe.height;for(let Se=0;Se<ze;Se++)t.texImage2D(i.TEXTURE_2D,Se,M,ce,$e,0,Te,qe,null),ce>>=1,$e>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const ce=i.canvas;if(ce.getAttribute("content")!=="drawable"&&ce.setAttribute("content","drawable"),fe.hasAttribute("drawable")||fe.setAttribute("drawable",""),fe.parentNode!==ce){ce.appendChild(fe),u.add(y),ce.onpaint=tt=>{const pt=tt.changedElements;for(const Lt of u)pt.includes(Lt.image)&&(Lt.needsUpdate=!0)},ce.requestPaint();return}let $e;try{$e=ce.getElementImageDefaultSize(fe)}catch(tt){if(tt.name!=="InvalidStateError")throw tt;ce.requestPaint();return}const Se=Math.ceil($e.width),Le=Math.ceil($e.height);if(Se===0||Le===0)return;(De||A.__width!==Se||A.__height!==Le)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Se,Le,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=Se,A.__height=Le),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,fe,{width:Se,height:Le}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ne.length>0){if(_e&&De){const ce=Be(ne[0]);t.texStorage2D(i.TEXTURE_2D,ze,M,ce.width,ce.height)}for(let ce=0,$e=ne.length;ce<$e;ce++)B=ne[ce],_e?Re&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,Te,qe,B):t.texImage2D(i.TEXTURE_2D,ce,M,Te,qe,B);y.generateMipmaps=!1}else if(_e){if(De){const ce=Be(fe);t.texStorage2D(i.TEXTURE_2D,ze,M,ce.width,ce.height)}Re&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te,qe,fe)}else t.texImage2D(i.TEXTURE_2D,0,M,Te,qe,fe);R(y)&&y.mipmapsAutoUpdate===!0&&T(me),Pe.__version=Ee.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function X(A,y,z){if(y.image.length!==6)return;const me=xe(A,y),pe=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+z);const Ee=n.get(pe);if(pe.version!==Ee.__version||me===!0){t.activeTexture(i.TEXTURE0+z);const Pe=vt.getPrimaries(vt.workingColorSpace),re=y.colorSpace===li?null:vt.getPrimaries(y.colorSpace),fe=y.colorSpace===li||Pe===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);const Te=y.isCompressedTexture||y.image[0].isCompressedTexture,qe=y.image[0]&&y.image[0].isDataTexture,M=[];for(let Le=0;Le<6;Le++)!Te&&!qe?M[Le]=E(y.image[Le],!0,s.maxCubemapSize):M[Le]=qe?y.image[Le].image:y.image[Le],M[Le]=We(y,M[Le]);const B=M[0],ne=r.convert(y.format,y.colorSpace),_e=r.convert(y.type);let De=v(y.internalFormat,ne,_e,y.normalized,y.colorSpace);const Re=y.isVideoTexture!==!0,ze=Ee.__version===void 0||me===!0,ce=pe.dataReady;let $e=b(y,B);ye(i.TEXTURE_CUBE_MAP,y);let Se;if(y.isDepthTexture){if(De=p(y.format===qn,y.type),ze)if(Re)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,De,B.width,B.height);else for(let Le=0;Le<6;Le++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,De,B.width,B.height,0,ne,_e,null)}else if(Te){Re&&ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,$e,De,B.width,B.height);for(let Le=0;Le<6;Le++){Se=M[Le].mipmaps;for(let tt=0;tt<Se.length;tt++){const pt=Se[tt];y.format!==Nn?ne!==null?Re?ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,tt,0,0,pt.width,pt.height,ne,pt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,tt,De,pt.width,pt.height,0,pt.data):at("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,tt,0,0,pt.width,pt.height,ne,_e,pt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,tt,De,pt.width,pt.height,0,ne,_e,pt.data)}}}else{if(Se=y.mipmaps,Re&&ze){Se.length>0&&$e++;const Le=Be(M[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,$e,De,Le.width,Le.height)}for(let Le=0;Le<6;Le++)if(qe){Re?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,M[Le].width,M[Le].height,ne,_e,M[Le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,De,M[Le].width,M[Le].height,0,ne,_e,M[Le].data);for(let tt=0;tt<Se.length;tt++){const Lt=Se[tt].image[Le].image;Re?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,tt+1,0,0,Lt.width,Lt.height,ne,_e,Lt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,tt+1,De,Lt.width,Lt.height,0,ne,_e,Lt.data)}}else{Re?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,ne,_e,M[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,De,ne,_e,M[Le]);for(let tt=0;tt<Se.length;tt++){const pt=Se[tt];Re?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,tt+1,0,0,ne,_e,pt.image[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,tt+1,De,ne,_e,pt.image[Le])}}}R(y)&&y.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),Ee.__version=pe.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function de(A,y,z,me,pe,Ee){const Pe=r.convert(z.format,z.colorSpace),re=r.convert(z.type),fe=v(z.internalFormat,Pe,re,z.normalized,z.colorSpace),Te=n.get(y),qe=n.get(z);if(qe.__renderTarget=y,!Te.__hasExternalTextures){const M=Math.max(1,y.width>>Ee),B=Math.max(1,y.height>>Ee);pe===i.TEXTURE_3D||pe===i.TEXTURE_2D_ARRAY?t.texImage3D(pe,Ee,fe,M,B,y.depth,0,Pe,re,null):t.texImage2D(pe,Ee,fe,M,B,0,Pe,re,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),ue(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,pe,qe.__webglTexture,0,Ie(y)):(pe===i.TEXTURE_2D||pe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,me,pe,qe.__webglTexture,Ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(A,y,z){if(i.bindRenderbuffer(i.RENDERBUFFER,A),y.depthBuffer){const me=y.depthTexture,pe=me&&me.isDepthTexture?me.type:null,Ee=p(y.stencilBuffer,pe),Pe=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ue(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie(y),Ee,y.width,y.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie(y),Ee,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Ee,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pe,i.RENDERBUFFER,A)}else{const me=y.textures;for(let pe=0;pe<me.length;pe++){const Ee=me[pe],Pe=r.convert(Ee.format,Ee.colorSpace),re=r.convert(Ee.type),fe=v(Ee.internalFormat,Pe,re,Ee.normalized,Ee.colorSpace);ue(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie(y),fe,y.width,y.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie(y),fe,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,fe,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ue(A,y,z){const me=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const pe=n.get(y.depthTexture);pe.__renderTarget=y;const Ee=me?y.depthTexture.image[0]:y.depthTexture.image;(!pe.__webglTexture||Ee.width!==y.width||Ee.height!==y.height)&&(Ee.width=y.width,Ee.height=y.height,y.depthTexture.needsUpdate=!0),me?ie(y.depthTexture,0):I(y.depthTexture,0);const Pe=pe.__webglTexture,re=Ie(y),fe=me?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,Te=y.depthTexture.format===qn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===Qn)ue(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Te,fe,Pe,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,Te,fe,Pe,0);else if(y.depthTexture.format===qn)ue(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Te,fe,Pe,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,Te,fe,Pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ze(A){const y=n.get(A),z=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){const me=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),me){const pe=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,me.removeEventListener("dispose",pe)};me.addEventListener("dispose",pe),y.__depthDisposeCallback=pe}y.__boundDepthTexture=me}if(A.depthTexture&&!y.__autoAllocateDepthBuffer)if(z)for(let me=0;me<6;me++)Ue(y.__webglFramebuffer[me],A,me);else A.texture.mipmaps.length>0?Ue(y.__webglFramebuffer[0],A,0):Ue(y.__webglFramebuffer,A,0);else if(z){y.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[me]),y.__webglDepthbuffer[me]===void 0)y.__webglDepthbuffer[me]=i.createRenderbuffer(),Ve(y.__webglDepthbuffer[me],A,!1);else{const pe=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=y.__webglDepthbuffer[me];i.bindRenderbuffer(i.RENDERBUFFER,Ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,Ee)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Ve(y.__webglDepthbuffer,A,!1);else{const pe=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,Ee)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(A,y,z){const me=n.get(A);y!==void 0&&de(me.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Ze(A)}function we(A){const y=A.texture,z=n.get(A),me=n.get(y);A.addEventListener("dispose",H),D(A);const pe=A.textures,Ee=A.isWebGLCubeRenderTarget===!0,Pe=pe.length>1;if(Pe||(me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture()),me.__version=y.version,a.memory.textures++),Ee){z.__webglFramebuffer=[];for(let re=0;re<6;re++)if(y.mipmaps.length>0){z.__webglFramebuffer[re]=[];for(let fe=0;fe<y.mipmaps.length;fe++)z.__webglFramebuffer[re][fe]=i.createFramebuffer()}else z.__webglFramebuffer[re]=i.createFramebuffer()}else{if(y.mipmaps.length>0){z.__webglFramebuffer=[];for(let re=0;re<y.mipmaps.length;re++)z.__webglFramebuffer[re]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(Pe)for(let re=0,fe=pe.length;re<fe;re++){const Te=n.get(pe[re]);Te.__webglTexture===void 0&&(Te.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&ue(A)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let re=0;re<pe.length;re++){const fe=pe[re];z.__webglColorRenderbuffer[re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[re]);const Te=r.convert(fe.format,fe.colorSpace),qe=r.convert(fe.type),M=v(fe.internalFormat,Te,qe,fe.normalized,fe.colorSpace,A.isXRRenderTarget===!0),B=Ie(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,B,M,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,z.__webglColorRenderbuffer[re])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Ve(z.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ee){t.bindTexture(i.TEXTURE_CUBE_MAP,me.__webglTexture),ye(i.TEXTURE_CUBE_MAP,y);for(let re=0;re<6;re++)if(y.mipmaps.length>0)for(let fe=0;fe<y.mipmaps.length;fe++)de(z.__webglFramebuffer[re][fe],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,fe);else de(z.__webglFramebuffer[re],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);R(y)?T(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(Pe){for(let re=0,fe=pe.length;re<fe;re++){const Te=pe[re],qe=n.get(Te);let M=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(M=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(M,qe.__webglTexture),ye(M,Te),de(z.__webglFramebuffer,A,Te,i.COLOR_ATTACHMENT0+re,M,0),R(Te)&&T(M)}t.unbindTexture()}else{let re=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(re=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,me.__webglTexture),ye(re,y),y.mipmaps.length>0)for(let fe=0;fe<y.mipmaps.length;fe++)de(z.__webglFramebuffer[fe],A,y,i.COLOR_ATTACHMENT0,re,fe);else de(z.__webglFramebuffer,A,y,i.COLOR_ATTACHMENT0,re,0);R(y)?T(re):y.mipmaps.length>0&&i.texParameteri(re,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&Ze(A)}function L(A){const y=A.textures;for(let z=0,me=y.length;z<me;z++){const pe=y[z];if(R(pe)&&pe.mipmapsAutoUpdate===!0){const Ee=P(A),Pe=n.get(pe).__webglTexture;t.bindTexture(Ee,Pe),T(Ee),t.unbindTexture()}}}const Qe=[];function V(A){if(A.samples>0){if(ue(A)===!1){const y=A.textures,z=A.width,me=A.height;let pe=i.COLOR_BUFFER_BIT;const Ee=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=n.get(A),re=y.length>1;if(re)for(let Te=0;Te<y.length;Te++)t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Te=0;Te<y.length;Te++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(pe|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(pe|=i.STENCIL_BUFFER_BIT)),re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Te]);const qe=n.get(y[Te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,qe,0)}i.blitFramebuffer(0,0,z,me,0,0,z,me,pe,i.NEAREST),l===!0&&(Qe.length=0,Qe.push(i.COLOR_ATTACHMENT0+Te),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Qe.push(Ee),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Qe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),re)for(let Te=0;Te<y.length;Te++){t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Te]);const qe=n.get(y[Te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,qe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){const y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Ie(A){return Math.min(s.maxSamples,A.samples)}function ue(A){const y=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function st(A){const y=a.render.frame;h.get(A)!==y&&(h.set(A,y),A.update())}function We(A,y){const z=A.colorSpace,me=A.format,pe=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||z!==Jr&&z!==li&&(vt.getTransfer(z)===Tt?(me!==Nn||pe!==mn)&&at("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):xt("WebGLTextures: Unsupported texture color space:",z)),y}function Be(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Fe,this.resetTextureUnits=O,this.getTextureUnits=he,this.setTextureUnits=Q,this.setTexture2D=I,this.setTexture2DArray=se,this.setTexture3D=Ae,this.setTextureCube=ie,this.rebindTextures=ge,this.setupRenderTarget=we,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=V,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=de,this.useMultisampledRTT=ue,this.dispose=q}function rv(i,e){function t(n,s=li){let r;const a=vt.getTransfer(s);if(n===mn)return i.UNSIGNED_BYTE;if(n===rl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===al)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===kh)return i.BYTE;if(n===Bh)return i.SHORT;if(n===zs)return i.UNSIGNED_SHORT;if(n===sl)return i.INT;if(n===On)return i.UNSIGNED_INT;if(n===xn)return i.FLOAT;if(n===kn)return i.HALF_FLOAT;if(n===Hh)return i.ALPHA;if(n===Gh)return i.RGB;if(n===Nn)return i.RGBA;if(n===Qn)return i.DEPTH_COMPONENT;if(n===qn)return i.DEPTH_STENCIL;if(n===ol)return i.RED;if(n===ll)return i.RED_INTEGER;if(n===Ci)return i.RG;if(n===cl)return i.RG_INTEGER;if(n===hl)return i.RGBA_INTEGER;if(n===Vr||n===Hr||n===Gr||n===Wr)if(a===Tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Vr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Vr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fo||n===po||n===mo||n===go)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===po)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===mo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===go)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_o||n===vo||n===xo||n===yo||n===Mo||n===$r||n===So)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_o||n===vo)return a===Tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===xo)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===yo)return r.COMPRESSED_R11_EAC;if(n===Mo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===$r)return r.COMPRESSED_RG11_EAC;if(n===So)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===bo||n===wo||n===Eo||n===To||n===Ao||n===Ro||n===Co||n===Po||n===Lo||n===Do||n===Io||n===No||n===Uo||n===Fo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===bo)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wo)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Eo)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===To)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ao)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ro)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Co)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Po)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Lo)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Do)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Io)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===No)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Uo)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fo)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Oo||n===ko||n===Bo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Oo)return a===Tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ko)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zo||n===Vo||n===Zr||n===Ho)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===zo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ho)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===as?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const av=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ov=`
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

}`;class lv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new lu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Li({vertexShader:av,fragmentShader:ov,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new it(new ua(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class cv extends ui{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,m=null,f=null,_=null;const S=typeof XRWebGLBinding<"u",d=new lv,g={},E=t.getContextAttributes();let R=null,T=null;const P=[],v=[],p=new Ne;let b=null,D=null;const C=new vn;C.viewport=new wt;const N=new vn;N.viewport=new wt;const H=[C,N],U=new mp;let W=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let I=P[G];return I===void 0&&(I=new Ra,P[G]=I),I.getTargetRaySpace()},this.getControllerGrip=function(G){let I=P[G];return I===void 0&&(I=new Ra,P[G]=I),I.getGripSpace()},this.getHand=function(G){let I=P[G];return I===void 0&&(I=new Ra,P[G]=I),I.getHandSpace()};function le(G){const I=v.indexOf(G.inputSource);if(I===-1)return;const se=P[I];se!==void 0&&(se.update(G.inputSource,G.frame,c||a),se.dispatchEvent({type:G.type,data:G.inputSource}))}function Y(){s.removeEventListener("select",le),s.removeEventListener("selectstart",le),s.removeEventListener("selectend",le),s.removeEventListener("squeeze",le),s.removeEventListener("squeezestart",le),s.removeEventListener("squeezeend",le),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",ae);for(let G=0;G<P.length;G++){const I=v[G];I!==null&&(v[G]=null,P[G].disconnect(I))}W=null,q=null,d.reset();for(const G in g)delete g[G];if(e.setRenderTarget(R),f=null,m=null,u=null,s=null,T=null,Fe.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(p.width,p.height,!1),D!==null){const G=D.camera;G.fov=D.fov,G.zoom=D.zoom,G.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&at("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&at("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return m!==null?m:f},this.getBinding=function(){return u===null&&S&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(R=e.getRenderTarget(),s.addEventListener("select",le),s.addEventListener("selectstart",le),s.addEventListener("selectend",le),s.addEventListener("squeeze",le),s.addEventListener("squeezestart",le),s.addEventListener("squeezeend",le),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",ae),E.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(p),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,Ae=null,ie=null;E.depth&&(ie=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=E.stencil?qn:Qn,Ae=E.stencil?as:On);const be={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:r};u=this.getBinding(),m=u.createProjectionLayer(be),s.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),T=new Un(m.textureWidth,m.textureHeight,{format:Nn,type:mn,depthTexture:new os(m.textureWidth,m.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{const se={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,se),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),T=new Un(f.framebufferWidth,f.framebufferHeight,{format:Nn,type:mn,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Fe.setContext(s),Fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function ae(G){for(let I=0;I<G.removed.length;I++){const se=G.removed[I],Ae=v.indexOf(se);Ae>=0&&(v[Ae]=null,P[Ae].disconnect(se))}for(let I=0;I<G.added.length;I++){const se=G.added[I];let Ae=v.indexOf(se);if(Ae===-1){for(let be=0;be<P.length;be++)if(be>=v.length){v.push(se),Ae=be;break}else if(v[be]===null){v[be]=se,Ae=be;break}if(Ae===-1)break}const ie=P[Ae];ie&&ie.connect(se)}}function te(G,I){I===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(I.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let I=G.near,se=G.far;d.texture!==null&&(d.depthNear>0&&(I=d.depthNear),d.depthFar>0&&(se=d.depthFar)),U.near=N.near=C.near=I,U.far=N.far=C.far=se,(W!==U.near||q!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),W=U.near,q=U.far),U.layers.mask=G.layers.mask|6,C.layers.mask=U.layers.mask&-5,N.layers.mask=U.layers.mask&-3;const Ae=G.parent,ie=U.cameras;te(U,Ae);for(let be=0;be<ie.length;be++)te(ie[be],Ae);U.projectionMatrix.copy(C.projectionMatrix),U.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&G.isPerspectiveCamera&&(D={camera:G,fov:G.fov,zoom:G.zoom}),O(G,U,Ae)};function O(G,I,se){se===null?G.matrix.copy(I.matrixWorld):(G.matrix.copy(se.matrixWorld),G.matrix.invert(),G.matrix.multiply(I.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(I.projectionMatrix),G.projectionMatrixInverse.copy(I.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Go*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(m===null&&f===null))return l},this.setFoveation=function(G){l=G,m!==null&&(m.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(U)},this.getCameraTexture=function(G){return g[G]};let he=null;function Q(G,I){if(h=I.getViewerPose(c||a),_=I,h!==null){const se=h.views;f!==null&&(e.setRenderTargetFramebuffer(T,f.framebuffer),e.setRenderTarget(T));let Ae=!1;se.length!==U.cameras.length&&(U.cameras.length=0,Ae=!0);for(let Z=0;Z<se.length;Z++){const ye=se[Z];let xe=null;if(f!==null)xe=f.getViewport(ye);else{const ve=u.getViewSubImage(m,ye);xe=ve.viewport,Z===0&&(e.setRenderTargetTextures(T,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(T))}let K=H[Z];K===void 0&&(K=new vn,K.layers.enable(Z),K.viewport=new wt,H[Z]=K),K.matrix.fromArray(ye.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(ye.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(xe.x,xe.y,xe.width,xe.height),Z===0&&(U.matrix.copy(K.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ae===!0&&U.cameras.push(K)}const ie=s.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){u=n.getBinding();const Z=u.getDepthInformation(se[0]);Z&&Z.isValid&&Z.texture&&d.init(Z,s.renderState)}if(ie&&ie.includes("camera-access")&&S){e.state.unbindTexture(),u=n.getBinding();for(let Z=0;Z<se.length;Z++){const ye=se[Z].camera;if(ye){let xe=g[ye];xe||(xe=new lu,g[ye]=xe);const K=u.getCameraImage(ye);xe.sourceTexture=K}}}}for(let se=0;se<P.length;se++){const Ae=v[se],ie=P[se];Ae!==null&&ie!==void 0&&ie.update(Ae,I,c||a)}he&&he(G,I),I.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:I}),_=null}const Fe=new wu;Fe.setAnimationLoop(Q),this.setAnimationLoop=function(G){he=G},this.dispose=function(){}}}const hv=new bt,Uu=new ot;Uu.set(-1,0,0,0,1,0,0,0,1);function uv(i,e){function t(d,g){d.matrixAutoUpdate===!0&&d.updateMatrix(),g.value.copy(d.matrix)}function n(d,g){g.color.getRGB(d.fogColor.value,xu(i)),g.isFog?(d.fogNear.value=g.near,d.fogFar.value=g.far):g.isFogExp2&&(d.fogDensity.value=g.density)}function s(d,g,E,R,T){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(d,g):g.isMeshLambertMaterial?(r(d,g),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(d,g),u(d,g)):g.isMeshPhongMaterial?(r(d,g),h(d,g),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(d,g),m(d,g),g.isMeshPhysicalMaterial&&f(d,g,T)):g.isMeshMatcapMaterial?(r(d,g),_(d,g)):g.isMeshDepthMaterial?r(d,g):g.isMeshDistanceMaterial?(r(d,g),S(d,g)):g.isMeshNormalMaterial?r(d,g):g.isLineBasicMaterial?(a(d,g),g.isLineDashedMaterial&&o(d,g)):g.isPointsMaterial?l(d,g,E,R):g.isSpriteMaterial?c(d,g):g.isShadowMaterial?(d.color.value.copy(g.color),d.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(d,g){d.opacity.value=g.opacity,g.color&&d.diffuse.value.copy(g.color),g.emissive&&d.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(d.map.value=g.map,t(g.map,d.mapTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,t(g.alphaMap,d.alphaMapTransform)),g.bumpMap&&(d.bumpMap.value=g.bumpMap,t(g.bumpMap,d.bumpMapTransform),d.bumpScale.value=g.bumpScale,g.side===on&&(d.bumpScale.value*=-1)),g.normalMap&&(d.normalMap.value=g.normalMap,t(g.normalMap,d.normalMapTransform),d.normalScale.value.copy(g.normalScale),g.side===on&&d.normalScale.value.negate()),g.displacementMap&&(d.displacementMap.value=g.displacementMap,t(g.displacementMap,d.displacementMapTransform),d.displacementScale.value=g.displacementScale,d.displacementBias.value=g.displacementBias),g.emissiveMap&&(d.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,d.emissiveMapTransform)),g.specularMap&&(d.specularMap.value=g.specularMap,t(g.specularMap,d.specularMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest);const E=e.get(g),R=E.envMap,T=E.envMapRotation;R&&(d.envMap.value=R,d.envMapRotation.value.setFromMatrix4(hv.makeRotationFromEuler(T)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Uu),d.reflectivity.value=g.reflectivity,d.ior.value=g.ior,d.refractionRatio.value=g.refractionRatio),g.lightMap&&(d.lightMap.value=g.lightMap,d.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,d.lightMapTransform)),g.aoMap&&(d.aoMap.value=g.aoMap,d.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,d.aoMapTransform))}function a(d,g){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,g.map&&(d.map.value=g.map,t(g.map,d.mapTransform))}function o(d,g){d.dashSize.value=g.dashSize,d.totalSize.value=g.dashSize+g.gapSize,d.scale.value=g.scale}function l(d,g,E,R){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,d.size.value=g.size*E,d.scale.value=R*.5,g.map&&(d.map.value=g.map,t(g.map,d.uvTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,t(g.alphaMap,d.alphaMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest)}function c(d,g){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,d.rotation.value=g.rotation,g.map&&(d.map.value=g.map,t(g.map,d.mapTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,t(g.alphaMap,d.alphaMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest)}function h(d,g){d.specular.value.copy(g.specular),d.shininess.value=Math.max(g.shininess,1e-4)}function u(d,g){g.gradientMap&&(d.gradientMap.value=g.gradientMap)}function m(d,g){d.metalness.value=g.metalness,g.metalnessMap&&(d.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,d.metalnessMapTransform)),d.roughness.value=g.roughness,g.roughnessMap&&(d.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,d.roughnessMapTransform)),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)}function f(d,g,E){d.ior.value=g.ior,g.diffuseRoughness>0&&(d.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),g.sheen>0&&(d.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),d.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(d.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,d.sheenColorMapTransform)),g.sheenRoughnessMap&&(d.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,d.sheenRoughnessMapTransform))),g.clearcoat>0&&(d.clearcoat.value=g.clearcoat,d.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(d.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,d.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(d.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===on&&d.clearcoatNormalScale.value.negate())),g.dispersion>0&&(d.dispersion.value=g.dispersion),g.retroreflectivity>0&&(d.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(d.iridescence.value=g.iridescence,d.iridescenceIOR.value=g.iridescenceIOR,d.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(d.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,d.iridescenceMapTransform)),g.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),g.transmission>0&&(d.transmission.value=g.transmission,d.transmissionSamplerMap.value=E.texture,d.transmissionSamplerSize.value.set(E.width,E.height),g.transmissionMap&&(d.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,d.transmissionMapTransform)),d.thickness.value=g.thickness,g.thicknessMap&&(d.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=g.attenuationDistance,d.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(d.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(d.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=g.specularIntensity,d.specularColor.value.copy(g.specularColor),g.specularColorMap&&(d.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,d.specularColorMapTransform)),g.specularIntensityMap&&(d.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,d.specularIntensityMapTransform))}function _(d,g){g.matcap&&(d.matcap.value=g.matcap)}function S(d,g){const E=e.get(g).light;d.referencePosition.value.setFromMatrixPosition(E.matrixWorld),d.nearDistance.value=E.shadow.camera.near,d.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function dv(i,e,t,n){let s={},r={};function a(E,R){const T=R.program;n.uniformBlockBinding(E,T,s[E.id])}function o(E,R){let T=s[E.id];T===void 0&&(_(E),T=l(E),s[E.id]=T,E.addEventListener("dispose",d));const P=R.program;n.updateUBOMapping(E,P);const v=e.render.frame;r[E.id]!==v&&(c(E),r[E.id]=v)}function l(E){const R=i.createBuffer(),T=E.__size,P=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,T,P),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function c(E){const R=s[E.id],T=E.uniforms,P=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let v=0,p=T.length;v<p;v++){const b=T[v];if(Array.isArray(b))for(let D=0,C=b.length;D<C;D++)h(b[D],v,D,P);else h(b,v,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(E,R,T,P){if(m(E,R,T,P)===!0){const v=E.__offset,p=E.value;if(Array.isArray(p)){let b=0;for(let D=0;D<p.length;D++){const C=p[D],N=S(C,!0);u(C,E.__data,b),b+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(p,E.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,E.__data)}}function u(E,R,T){typeof E=="number"||typeof E=="boolean"?R[T]=E:E.isMatrix3?(R[T]=E.elements[0],R[T+1]=E.elements[1],R[T+2]=E.elements[2],R[T+3]=0,R[T+4]=E.elements[3],R[T+5]=E.elements[4],R[T+6]=E.elements[5],R[T+7]=0,R[T+8]=E.elements[6],R[T+9]=E.elements[7],R[T+10]=E.elements[8],R[T+11]=0):ArrayBuffer.isView(E)?R.set(E.subarray(0,R.length-T),T):E.toArray(R,T)}function m(E,R,T,P){const v=E.value,p=R+"_"+T;if(Array.isArray(v)){P[p]===void 0&&(P[p]=[]);const b=P[p];let D=!1;for(let C=0;C<v.length;C++)f(v[C],b,C)===!0&&(D=!0);return D}return f(v,P,p)}function f(E,R,T){if(R[T]===void 0)return typeof E=="number"||typeof E=="boolean"?R[T]=E:ArrayBuffer.isView(E)?R[T]=E.slice():R[T]=E.clone(),!0;{const P=R[T];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return R[T]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(P.equals(E)===!1)return P.copy(E),!0}}return!1}function _(E){const R=E.uniforms;let T=0;const P=16;for(let p=0,b=R.length;p<b;p++){const D=Array.isArray(R[p])?R[p]:[R[p]];for(let C=0,N=D.length;C<N;C++){const H=D[C],U=Array.isArray(H.value)?H.value:[H.value],W=Array.isArray(R[p])||Array.isArray(H.value);let q=T;for(let Y=0,ae=U.length;Y<ae;Y++){const te=U[Y],O=S(te,W),he=T%P,Q=he%O.boundary,Fe=he+Q;T+=Q,Fe!==0&&P-Fe<O.storage&&(T+=P-Fe),Y===0&&(q=T),T+=O.storage}const le=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new le((T-q)/Float32Array.BYTES_PER_ELEMENT),H.__offset=q}}const v=T%P;return v>0&&(T+=P-v),E.__size=T,E.__cache={},this}function S(E,R){const T={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(T.boundary=4,T.storage=4):E.isVector2?(T.boundary=8,T.storage=8):E.isVector3||E.isColor?(T.boundary=16,T.storage=12):E.isVector4?(T.boundary=16,T.storage=16):E.isMatrix3?(T.boundary=16,T.storage=48):E.isMatrix4?(T.boundary=16,T.storage=64):E.isTexture?at("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(T.boundary=16,T.storage=E.byteLength):at("WebGLRenderer: Unsupported uniform value type.",E),R===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function d(E){const R=E.target;R.removeEventListener("dispose",d),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function g(){for(const E in s)i.deleteBuffer(s[E]);s={},r={}}return{bind:a,update:o,dispose:g}}const fv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ln=null;function pv(){return Ln===null&&(Ln=new iu(fv,16,16,Ci,kn),Ln.name="DFG_LUT",Ln.minFilter=dn,Ln.magFilter=dn,Ln.wrapS=Zn,Ln.wrapT=Zn,Ln.generateMipmaps=!1,Ln.needsUpdate=!0),Ln}class mv{constructor(e={}){const{canvas:t=Yd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:m=!1,outputBufferType:f=mn}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;const S=f,d=new Set([hl,cl,ll]),g=new Set([mn,On,zs,as,rl,al]),E=new Uint32Array(4),R=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]};let P=null,v=null;const p=[],b=[];let D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let N=!1,H=null,U=null,W=null,q=null;this._outputColorSpace=un;let le=0,Y=0,ae=null,te=-1,O=null;const he=new wt,Q=new wt;let Fe=null;const G=new ht(0);let I=0,se=t.width,Ae=t.height,ie=1,be=null,$=null;const Z=new wt(0,0,se,Ae),ye=new wt(0,0,se,Ae);let xe=!1;const K=new Hs,ve=new fl;let j=!1,X=!1;const de=new bt,Ve=new F,Ue=new wt,Ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ge=!1;function we(){return ae===null?ie:1}let L=n;function Qe(w,k){return t.getContext(w,k)}let V,Ie,ue,st,We,Be,A,y,z,me,pe,Ee,Pe,re,fe,Te,qe,M,B,ne,_e,De,Re;try{const w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${tl}`),t.addEventListener("webglcontextlost",$e,!1),t.addEventListener("webglcontextrestored",Se,!1),t.addEventListener("webglcontextcreationerror",Le,!1),L===null){const k="webgl2";if(L=Qe(k,w),L===null)throw Qe(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ze()}catch(w){throw t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),xt("WebGLRenderer: "+w.message),w}function ze(){V=new vg(L),V.init(),_e=new rv(L,V),Ie=new og(L,V,e,_e),ue=new iv(L,V),Ie.reversedDepthBuffer&&m&&ue.buffers.depth.setReversed(!0),U=L.createFramebuffer(),W=L.createFramebuffer(),q=L.createFramebuffer(),st=new Mg(L),We=new G_,Be=new sv(L,V,ue,We,Ie,_e,st),A=new _g(C),y=new xp(L),De=new rg(L,y),z=new xg(L,y,st,De),me=new bg(L,z,y,De,st),M=new Sg(L,Ie,Be),fe=new lg(We),pe=new H_(C,A,V,Ie,De,fe),Ee=new uv(C,We),Pe=new X_,re=new J_(V),qe=new sg(C,A,ue,me,_,l),Te=new nv(C,me,Ie),Re=new dv(L,st,Ie,ue),B=new ag(L,V,st),ne=new yg(L,V,st),st.programs=pe.programs,C.capabilities=Ie,C.extensions=V,C.properties=We,C.renderLists=Pe,C.shadowMap=Te,C.state=ue,C.info=st}S!==mn&&(D=new Eg(S,t.width,t.height,o,s,r));const ce=new cv(C,L);this.xr=ce,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const w=V.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=V.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(w){w===void 0||w===ie||(ie=w,this.setSize(se,Ae,!1))},this.getSize=function(w){return w.set(se,Ae)},this.setSize=function(w,k,oe=!0){if(ce.isPresenting){at("WebGLRenderer: Can't change size while VR device is presenting.");return}se=w,Ae=k,t.width=Math.floor(w*ie),t.height=Math.floor(k*ie),oe===!0&&(t.style.width=w+"px",t.style.height=k+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,w,k)},this.getDrawingBufferSize=function(w){return w.set(se*ie,Ae*ie).floor()},this.setDrawingBufferSize=function(w,k,oe){se=w,Ae=k,ie=oe,t.width=Math.floor(w*oe),t.height=Math.floor(k*oe),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,w,k)},this.setEffects=function(w){if(S===mn){xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let k=0;k<w.length;k++)if(w[k].isOutputPass===!0){at("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(he)},this.getViewport=function(w){return w.copy(Z)},this.setViewport=function(w,k,oe,J){w.isVector4?Z.set(w.x,w.y,w.z,w.w):Z.set(w,k,oe,J),ue.viewport(he.copy(Z).multiplyScalar(we()).round())},this.getScissor=function(w){return w.copy(ye)},this.setScissor=function(w,k,oe,J){w.isVector4?ye.set(w.x,w.y,w.z,w.w):ye.set(w,k,oe,J),ue.scissor(Q.copy(ye).multiplyScalar(we()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(w){ue.setScissorTest(xe=w)},this.setOpaqueSort=function(w){be=w},this.setTransparentSort=function(w){$=w},this.getClearColor=function(w){return w.copy(qe.getClearColor())},this.setClearColor=function(){qe.setClearColor(...arguments)},this.getClearAlpha=function(){return qe.getClearAlpha()},this.setClearAlpha=function(){qe.setClearAlpha(...arguments)},this.clear=function(w=!0,k=!0,oe=!0){let J=0;if(w){let ee=!1;if(ae!==null){const He=ae.texture.format;ee=d.has(He)}if(ee){const He=ae.texture.type,Je=g.has(He),Ge=qe.getClearColor(),Ye=qe.getClearAlpha(),nt=Ge.r,rt=Ge.g,gt=Ge.b;Je?(E[0]=nt,E[1]=rt,E[2]=gt,E[3]=Ye,L.clearBufferuiv(L.COLOR,0,E)):(R[0]=nt,R[1]=rt,R[2]=gt,R[3]=Ye,L.clearBufferiv(L.COLOR,0,R))}else J|=L.COLOR_BUFFER_BIT}k&&(J|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),oe&&(J|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&L.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),H=w},this.dispose=function(){t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),D!==null&&D.dispose(),qe.dispose(),Pe.dispose(),re.dispose(),Be.dispose(),We.dispose(),A.dispose(),me.dispose(),z.dispose(),De.dispose(),Re.dispose(),pe.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Al),ce.removeEventListener("sessionend",Rl),pi.stop()};function $e(w){w.preventDefault(),ea("WebGLRenderer: Context Lost."),N=!0}function Se(){ea("WebGLRenderer: Context Restored."),N=!1;const w=st.autoReset,k=Te.enabled,oe=Te.autoUpdate,J=Te.needsUpdate,ee=Te.type;ze(),st.autoReset=w,Te.enabled=k,Te.autoUpdate=oe,Te.needsUpdate=J,Te.type=ee}function Le(w){xt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function tt(w){const k=w.target;k.removeEventListener("dispose",tt),pt(k)}function pt(w){Lt(w),We.remove(w)}function Lt(w){const k=We.get(w).programs;k!==void 0&&(k.forEach(function(oe){pe.releaseProgram(oe)}),(w.isShaderMaterial||w.isNodeMaterial)&&pe.releaseShaderCache(w))}this.renderBufferDirect=function(w,k,oe,J,ee,He){k===null&&(k=Ze);const Je=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,Ge=Hu(w,k,oe,J,ee);ue.setMaterial(J,Je);let Ye=oe.index,nt=1;if(J.wireframe===!0){if(Ye=z.getWireframeAttribute(oe),Ye===void 0)return;nt=2}const rt=oe.drawRange,gt=oe.attributes.position;let et=rt.start*nt,mt=(rt.start+rt.count)*nt;He!==null&&(et=Math.max(et,He.start*nt),mt=Math.min(mt,(He.start+He.count)*nt)),Ye!==null?(et=Math.max(et,0),mt=Math.min(mt,Ye.count)):gt!=null&&(et=Math.max(et,0),mt=Math.min(mt,gt.count));const Nt=mt-et;if(Nt<0||Nt===1/0)return;De.setup(ee,J,Ge,oe,Ye);let Ct,Rt=B;if(Ye!==null&&(Ct=y.get(Ye),Rt=ne,Rt.setIndex(Ct)),ee.isMesh)J.wireframe===!0?(ue.setLineWidth(J.wireframeLinewidth*we()),Rt.setMode(L.LINES)):Rt.setMode(L.TRIANGLES);else if(ee.isLine){let Jt=J.linewidth;Jt===void 0&&(Jt=1),ue.setLineWidth(Jt*we()),ee.isLineSegments?Rt.setMode(L.LINES):ee.isLineLoop?Rt.setMode(L.LINE_LOOP):Rt.setMode(L.LINE_STRIP)}else ee.isPoints?Rt.setMode(L.POINTS):ee.isSprite&&Rt.setMode(L.TRIANGLES);if(ee.isBatchedMesh)if(V.get("WEBGL_multi_draw"))Rt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{const Jt=ee._multiDrawStarts,je=ee._multiDrawCounts,sn=ee._multiDrawCount,Mt=Ye?y.get(Ye).bytesPerElement:1,mi=We.get(J).currentProgram.getUniforms();for(let jt=0;jt<sn;jt++)mi.setValue(L,"_gl_DrawID",jt),Rt.render(Jt[jt]/Mt,je[jt])}else if(ee.isInstancedMesh)Rt.renderInstances(et,Nt,ee.count);else if(oe.isInstancedBufferGeometry){const Jt=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,je=Math.min(oe.instanceCount,Jt);Rt.renderInstances(et,Nt,je)}else Rt.render(et,Nt)};function ti(w,k,oe,J){H!==null&&w.isNodeMaterial&&H.setObject(J,w),j===!0&&fe.setState(w,oe,!1),w.transparent===!0&&w.side===Dt&&w.forceSinglePass===!1?(w.side=on,w.needsUpdate=!0,ms(w,k,J),w.side=Ai,w.needsUpdate=!0,ms(w,k,J),w.side=Dt):ms(w,k,J)}this.compile=function(w,k,oe=null){oe===null&&(oe=w),H!==null&&H.renderStart(w,k,oe),v=re.get(oe),v.init(k),b.push(v),oe.traverseVisible(function(ee){ee.isLight&&ee.layers.test(k.layers)&&(v.pushLight(ee),ee.castShadow&&v.pushShadow(ee))}),w!==oe&&w.traverseVisible(function(ee){ee.isLight&&ee.layers.test(k.layers)&&(v.pushLight(ee),ee.castShadow&&v.pushShadow(ee))}),v.setupLights(),H!==null&&H.updateLights(v.state.lightsArray),X=this.localClippingEnabled,j=fe.init(this.clippingPlanes,X),j===!0&&fe.setGlobalState(this.clippingPlanes,k),H!==null&&Te.render(v.state.shadowsArray,oe,k);const J=new Set;return w.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;const He=ee.material;if(He)if(Array.isArray(He))for(let Je=0;Je<He.length;Je++){const Ge=He[Je];ti(Ge,oe,k,ee),J.add(Ge)}else ti(He,oe,k,ee),J.add(He)}),v=b.pop(),H!==null&&H.renderEnd(),J},this.compileAsync=function(w,k,oe=null){const J=this.compile(w,k,oe);return new Promise(ee=>{function He(){if(J.forEach(function(Je){const Ye=We.get(Je).currentProgram;(Ye===void 0||Ye.isReady())&&J.delete(Je)}),J.size===0){ee(w);return}setTimeout(He,10)}V.get("KHR_parallel_shader_compile")!==null?He():setTimeout(He,10)})};let ga=null;function zu(w){ga&&ga(w)}function Al(){pi.stop()}function Rl(){pi.start()}const pi=new wu;pi.setAnimationLoop(zu),typeof self<"u"&&pi.setContext(self),this.setAnimationLoop=function(w){ga=w,ce.setAnimationLoop(w),w===null?pi.stop():pi.start()},ce.addEventListener("sessionstart",Al),ce.addEventListener("sessionend",Rl),this.render=function(w,k){if(k!==void 0&&k.isCamera!==!0){xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;H!==null&&H.renderStart(w,k);const oe=ce.enabled===!0&&ce.isPresenting===!0,J=D!==null&&(ae===null||oe)&&D.begin(C,ae);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(k),k=ce.getCamera()),w.isScene===!0&&w.onBeforeRender(C,w,k,ae),v=re.get(w,b.length),v.init(k),v.state.textureUnits=Be.getTextureUnits(),b.push(v),de.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?ve.setFromArrayCamera(k):K.setFromProjectionMatrix(de,Tn,k.reversedDepth),X=this.localClippingEnabled,j=fe.init(this.clippingPlanes,X),P=Pe.get(w,p.length),P.init(),p.push(P),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){const Je=C.xr.getDepthSensingMesh();Je!==null&&_a(Je,k,-1/0,C.sortObjects)}_a(w,k,0,C.sortObjects),P.finish(),H!==null&&H.updateLights(v.state.lightsArray),C.sortObjects===!0&&P.sort(be,$),ge=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,ge&&qe.addToRenderList(P,w),this.info.autoReset===!0&&this.info.reset(),j===!0&&fe.beginShadows();const ee=v.state.shadowsArray;if(Te.render(ee,w,k),j===!0&&fe.endShadows(),(J&&D.hasRenderPass())===!1){const Je=P.opaque,Ge=P.transmissive;if(v.setupLights(),k.isArrayCamera){const Ye=k.cameras;if(Ge.length>0)for(let nt=0,rt=Ye.length;nt<rt;nt++){const gt=Ye[nt];Pl(Je,Ge,w,gt)}ge&&qe.render(w);for(let nt=0,rt=Ye.length;nt<rt;nt++){const gt=Ye[nt];Cl(P,w,gt,gt.viewport)}}else Ge.length>0&&Pl(Je,Ge,w,k),ge&&qe.render(w),Cl(P,w,k)}ae!==null&&Y===0&&(Be.updateMultisampleRenderTarget(ae),Be.updateRenderTargetMipmap(ae)),J&&D.end(C),w.isScene===!0&&w.onAfterRender(C,w,k),De.resetDefaultState(),te=-1,O=null,b.pop(),b.length>0?(v=b[b.length-1],Be.setTextureUnits(v.state.textureUnits),j===!0&&fe.setGlobalState(C.clippingPlanes,v.state.camera)):v=null,p.pop(),p.length>0?P=p[p.length-1]:P=null,H!==null&&H.renderEnd()};function _a(w,k,oe,J){if(w.visible===!1)return;if(w.layers.test(k.layers)){if(w.isGroup)oe=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(k);else if(w.isLight)v.pushLight(w),w.castShadow&&v.pushShadow(w);else if(w.isSprite){const Je=k.isArrayCamera?ve:K;if(!w.frustumCulled||w.intersectsFrustum(Je)){J&&Ue.setFromMatrixPosition(w.matrixWorld).applyMatrix4(de);const Ge=me.update(w),Ye=w.material;Ye.visible&&P.push(w,Ge,Ye,oe,Ue.z,null,k)}}else if(w.isMesh||w.isLine||w.isPoints){const Je=k.isArrayCamera?ve:K;if(!w.frustumCulled||w.intersectsFrustum(Je)){const Ge=me.update(w),Ye=w.material;if(J&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ue.copy(w.boundingSphere.center)):(Ge.boundingSphere===null&&Ge.computeBoundingSphere(),Ue.copy(Ge.boundingSphere.center)),Ue.applyMatrix4(w.matrixWorld).applyMatrix4(de)),Array.isArray(Ye)){const nt=Ge.groups;for(let rt=0,gt=nt.length;rt<gt;rt++){const et=nt[rt],mt=Ye[et.materialIndex];mt&&mt.visible&&P.push(w,Ge,mt,oe,Ue.z,et,k)}}else Ye.visible&&P.push(w,Ge,Ye,oe,Ue.z,null,k)}}}const He=w.children;for(let Je=0,Ge=He.length;Je<Ge;Je++)_a(He[Je],k,oe,J)}function Cl(w,k,oe,J){const{opaque:ee,transmissive:He,transparent:Je}=w;v.setupLightsView(oe),j===!0&&fe.setGlobalState(C.clippingPlanes,oe),J&&ue.viewport(he.copy(J)),ee.length>0&&Ks(ee,k,oe),He.length>0&&Ks(He,k,oe),Je.length>0&&Ks(Je,k,oe),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function Pl(w,k,oe,J){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[J.id]===void 0){const et=V.has("EXT_color_buffer_half_float")||V.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[J.id]=new Un(1,1,{generateMipmaps:!0,type:et?kn:mn,minFilter:rs,samples:Math.max(4,Ie.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:vt.workingColorSpace})}const He=v.state.transmissionRenderTarget[J.id],Je=J.viewport||he;He.setSize(Je.z*C.transmissionResolutionScale,Je.w*C.transmissionResolutionScale);const Ge=C.getRenderTarget(),Ye=C.getActiveCubeFace(),nt=C.getActiveMipmapLevel();C.setRenderTarget(He),C.getClearColor(G),I=C.getClearAlpha(),I<1&&C.setClearColor(16777215,.5),C.clear(),ge&&qe.render(oe);const rt=C.toneMapping;C.toneMapping=Jn;const gt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),v.setupLightsView(J),j===!0&&fe.setGlobalState(C.clippingPlanes,J),Ks(w,oe,J),Be.updateMultisampleRenderTarget(He),Be.updateRenderTargetMipmap(He),V.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let mt=0,Nt=k.length;mt<Nt;mt++){const Ct=k[mt],{object:Rt,geometry:Jt,material:je,group:sn}=Ct;if(je.side===Dt&&Rt.layers.test(J.layers)){const Mt=je.side;je.side=on,je.needsUpdate=!0,Ll(Rt,oe,J,Jt,je,sn),je.side=Mt,je.needsUpdate=!0,et=!0}}et===!0&&(Be.updateMultisampleRenderTarget(He),Be.updateRenderTargetMipmap(He))}C.setRenderTarget(Ge,Ye,nt),C.setClearColor(G,I),gt!==void 0&&(J.viewport=gt),C.toneMapping=rt}function Ks(w,k,oe){const J=k.isScene===!0?k.overrideMaterial:null;for(let ee=0,He=w.length;ee<He;ee++){const Je=w[ee],{object:Ge,geometry:Ye,group:nt}=Je;let rt=Je.material;rt.allowOverride===!0&&J!==null&&(rt=J),Ge.layers.test(oe.layers)&&Ll(Ge,k,oe,Ye,rt,nt)}}function Ll(w,k,oe,J,ee,He){H!==null&&ee.isNodeMaterial&&H.setObject(w,ee),w.onBeforeRender(C,k,oe,J,ee,He),w.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),ee.onBeforeRender(C,k,oe,J,w,He),ee.transparent===!0&&ee.side===Dt&&ee.forceSinglePass===!1?(ee.side=on,ee.needsUpdate=!0,C.renderBufferDirect(oe,k,J,ee,w,He),ee.side=Ai,ee.needsUpdate=!0,C.renderBufferDirect(oe,k,J,ee,w,He),ee.side=Dt):C.renderBufferDirect(oe,k,J,ee,w,He),w.onAfterRender(C,k,oe,J,ee,He)}function Dl(w){let k=0;for(const oe of w)oe.texture!==null&&k++;return k}function ms(w,k,oe){k.isScene!==!0&&(k=Ze);const J=We.get(w),ee=v.state.lights,He=v.state.shadowsArray,Je=ee.state.version,Ge=pe.getParameters(w,ee.state,He,k,oe,v.state.lightProbeGridArray),Ye=pe.getProgramCacheKey(Ge);let nt=J.programs;J.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?k.environment:null,J.fog=k.fog;const rt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;J.envMap=A.get(w.envMap||J.environment,rt),J.envMapRotation=J.environment!==null&&w.envMap===null?k.environmentRotation:w.envMapRotation,nt===void 0&&(w.addEventListener("dispose",tt),nt=new Map,J.programs=nt,J.programVariants=new Map);let gt=nt.get(Ye);if(gt!==void 0){if(J.currentProgram===gt&&J.lightsStateVersion===Je)return Nl(w,Ge),gt}else Ge.uniforms=pe.getUniforms(w),H!==null&&w.isNodeMaterial&&H.build(w,oe,Ge),w.onBeforeCompile(Ge,C),gt=pe.acquireProgram(Ge,Ye),nt.set(Ye,gt),J.uniforms=Ge.uniforms;const et=J.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(et.clippingPlanes=fe.uniform),Nl(w,Ge),J.needsLights=Wu(w),J.lightsStateVersion=Je,J.needsLights&&(et.ambientLightColor.value=ee.state.ambient,et.sunLights.value=ee.state.sun,et.sunLightShadows.value=ee.state.sunShadow,et.directionalLights.value=ee.state.directional,et.directionalLightShadows.value=ee.state.directionalShadow,et.spotLights.value=ee.state.spot,et.spotLightShadows.value=ee.state.spotShadow,et.rectAreaLights.value=ee.state.rectArea,et.ltc_1.value=ee.state.rectAreaLTC1,et.ltc_2.value=ee.state.rectAreaLTC2,et.pointLights.value=ee.state.point,et.pointLightShadows.value=ee.state.pointShadow,et.hemisphereLights.value=ee.state.hemi,et.sunShadowMatrix.value=ee.state.sunShadowMatrix,et.sunShadowCascade.value=ee.state.sunShadowCascade,et.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,et.spotLightMatrix.value=ee.state.spotLightMatrix,et.spotLightMap.value=ee.state.spotLightMap,et.pointShadowMatrix.value=ee.state.pointShadowMatrix),J.numLightProbeGrids=Dl(v.state.lightProbeGridArray),J.currentProgram=gt,J.uniformsList=null,gt}function Vu(w,k,oe,J,ee){const He=We.get(w),Je=He.currentProgram.id+","+J+","+ee;let Ge=He.programVariants.get(Je);return Ge===void 0?(Ge=ms(w,k,oe),He.programVariants.set(Je,Ge)):(He.currentProgram=Ge,He.uniformsList=null,He.outputColorSpace=J,He.toneMapping=ee),Ge}function Il(w){if(w.uniformsList===null){const k=w.currentProgram.getUniforms();w.uniformsList=Yr.seqWithValue(k.seq,w.uniforms)}return w.uniformsList}function Nl(w,k){const oe=We.get(w);oe.outputColorSpace=k.outputColorSpace,oe.batching=k.batching,oe.batchingColor=k.batchingColor,oe.instancing=k.instancing,oe.instancingColor=k.instancingColor,oe.instancingMorph=k.instancingMorph,oe.skinning=k.skinning,oe.morphTargets=k.morphTargets,oe.morphNormals=k.morphNormals,oe.morphColors=k.morphColors,oe.morphTargetsCount=k.morphTargetsCount,oe.numClippingPlanes=k.numClippingPlanes,oe.numIntersection=k.numClipIntersection,oe.vertexAlphas=k.vertexAlphas,oe.vertexTangents=k.vertexTangents,oe.toneMapping=k.toneMapping}function Hu(w,k,oe,J,ee){k.isScene!==!0&&(k=Ze),Be.resetTextureUnits();const He=k.fog,Je=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?k.environment:null,Ge=ae===null?C.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:vt.workingColorSpace,Ye=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,nt=A.get(J.envMap||Je,Ye),rt=J.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,gt=!!oe.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),et=!!oe.morphAttributes.position,mt=!!oe.morphAttributes.normal,Nt=!!oe.morphAttributes.color;let Ct=Jn;J.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(Ct=C.toneMapping);const Rt=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,Jt=Rt!==void 0?Rt.length:0,je=We.get(J),sn=v.state.lights;if(j===!0&&(X===!0||w!==O)){const Pt=w===O&&J.id===te;fe.setState(J,w,Pt)}let Mt=!1,mi=!1;J.version===je.__version?je.needsLights&&je.lightsStateVersion!==sn.state.version||ee.isBatchedMesh&&je.batching===!1||!ee.isBatchedMesh&&je.batching===!0||ee.isBatchedMesh&&je.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&je.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&je.instancing===!1||!ee.isInstancedMesh&&je.instancing===!0||ee.isSkinnedMesh&&je.skinning===!1||!ee.isSkinnedMesh&&je.skinning===!0||ee.isInstancedMesh&&je.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&je.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&je.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&je.instancingMorph===!1&&ee.morphTexture!==null||je.envMap!==nt||J.fog===!0&&je.fog!==He||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==fe.numPlanes||je.numIntersection!==fe.numIntersection)||je.vertexAlphas!==rt||je.vertexTangents!==gt||je.morphTargets!==et||je.morphNormals!==mt||je.morphColors!==Nt||je.morphTargetsCount!==Jt||je.numLightProbeGrids!==Dl(v.state.lightProbeGridArray)?Mt=!0:(je.outputColorSpace!==Ge||je.toneMapping!==Ct)&&(mi=!0):(Mt=!0,je.__version=J.version);let jt=je.currentProgram;(Mt===!0||mi===!0)&&(jt=mi===!0?Vu(J,k,ee,Ge,Ct):ms(J,k,ee),H&&J.isNodeMaterial&&H.onUpdateProgram(J,jt,je));let Js=!1,ni=!1,gi=!1;const yt=jt.getUniforms(),Yt=je.uniforms;if(ue.useProgram(jt.program)&&(Js=!0,ni=!0,gi=!0),J.id!==te&&(te=J.id,ni=!0),Js||O!==w){ue.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),yt.setValue(L,"projectionMatrix",w.projectionMatrix),yt.setValue(L,"viewMatrix",w.matrixWorldInverse);const Vt=yt.map.cameraPosition;Vt!==void 0&&Vt.setValue(L,Ve.setFromMatrixPosition(w.matrixWorld)),Ie.logarithmicDepthBuffer&&yt.setValue(L,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&yt.setValue(L,"isOrthographic",w.isOrthographicCamera===!0),O!==w&&(O=w,ni=!0,gi=!0)}if(je.needsLights&&(sn.state.sunShadowMap.length>0&&yt.setValue(L,"sunShadowMap",sn.state.sunShadowMap,Be),sn.state.directionalShadowMap.length>0&&yt.setValue(L,"directionalShadowMap",sn.state.directionalShadowMap,Be),sn.state.spotShadowMap.length>0&&yt.setValue(L,"spotShadowMap",sn.state.spotShadowMap,Be),sn.state.pointShadowMap.length>0&&yt.setValue(L,"pointShadowMap",sn.state.pointShadowMap,Be)),ee.isSkinnedMesh){yt.setOptional(L,ee,"bindMatrix"),yt.setOptional(L,ee,"bindMatrixInverse");const Pt=ee.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),yt.setValue(L,"boneTexture",Pt.boneTexture,Be))}ee.isBatchedMesh&&(yt.setOptional(L,ee,"batchingTexture"),yt.setValue(L,"batchingTexture",ee._matricesTexture,Be),yt.setOptional(L,ee,"batchingIdTexture"),yt.setValue(L,"batchingIdTexture",ee._indirectTexture,Be),yt.setOptional(L,ee,"batchingColorTexture"),ee._colorsTexture!==null&&yt.setValue(L,"batchingColorTexture",ee._colorsTexture,Be));const yn=oe.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&M.update(ee,oe,jt),(ni||je.receiveShadow!==ee.receiveShadow)&&(je.receiveShadow=ee.receiveShadow,yt.setValue(L,"receiveShadow",ee.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&k.environment!==null&&(Yt.envMapIntensity.value=k.environmentIntensity),Yt.dfgLUT!==void 0&&(Yt.dfgLUT.value=pv()),ni){if(yt.setValue(L,"toneMappingExposure",C.toneMappingExposure),je.needsLights&&Gu(Yt,gi),He&&J.fog===!0&&Ee.refreshFogUniforms(Yt,He),Ee.refreshMaterialUniforms(Yt,J,ie,Ae,v.state.transmissionRenderTarget[w.id]),je.needsLights&&je.numLightProbeGrids>0){const Pt=T;let Vt=0;for(const Rn of v.state.lightProbeGridArray)Rn.texture!==null&&(Pt.textures[Vt]=Rn.texture,Pt.min[Vt]=Rn.boundingBox.min,Pt.max[Vt]=Rn.boundingBox.max,Pt.resolution[Vt]=Rn.resolution,Pt.intensity[Vt]=Rn.intensity,Vt++);for(const Rn in Pt)Pt[Rn].length=Vt;Yt.probesSH.value=Pt.textures,Yt.probesMin.value=Pt.min,Yt.probesMax.value=Pt.max,Yt.probesResolution.value=Pt.resolution,Yt.probesIntensity.value=Pt.intensity}Yr.upload(L,Il(je),Yt,Be)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Yr.upload(L,Il(je),Yt,Be),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&yt.setValue(L,"center",ee.center),yt.setValue(L,"modelViewMatrix",ee.modelViewMatrix),yt.setValue(L,"normalMatrix",ee.normalMatrix),yt.setValue(L,"modelMatrix",ee.matrixWorld),J.uniformsGroups!==void 0){const Pt=J.uniformsGroups;for(let Vt=0,Rn=Pt.length;Vt<Rn;Vt++){const Fl=Pt[Vt];Re.update(Fl,jt),Re.bind(Fl,jt)}}return jt}function Gu(w,k){w.ambientLightColor.needsUpdate=k,w.sunLights.needsUpdate=k,w.sunLightShadows.needsUpdate=k,w.directionalLights.needsUpdate=k,w.directionalLightShadows.needsUpdate=k,w.pointLights.needsUpdate=k,w.pointLightShadows.needsUpdate=k,w.spotLights.needsUpdate=k,w.spotLightShadows.needsUpdate=k,w.rectAreaLights.needsUpdate=k,w.hemisphereLights.needsUpdate=k}function Wu(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return le},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return ae},this.setRenderTargetTextures=function(w,k,oe){const J=We.get(w);J.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),We.get(w.texture).__webglTexture=k,We.get(w.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:oe,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,k){const oe=We.get(w);oe.__webglFramebuffer=k,oe.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(w,k=0,oe=0){ae=w,le=k,Y=oe;let J=null,ee=!1,He=!1;if(w){const Ge=We.get(w);if(Ge.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(L.FRAMEBUFFER,Ge.__webglFramebuffer),he.copy(w.viewport),Q.copy(w.scissor),Fe=w.scissorTest,ue.viewport(he),ue.scissor(Q),ue.setScissorTest(Fe),te=-1;return}else if(Ge.__webglFramebuffer===void 0)Be.setupRenderTarget(w);else if(Ge.__hasExternalTextures)Be.rebindTextures(w,We.get(w.texture).__webglTexture,We.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const rt=w.depthTexture;if(Ge.__boundDepthTexture!==rt){if(rt!==null&&We.has(rt)&&(w.width!==rt.image.width||w.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(w)}}const Ye=w.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(He=!0);const nt=We.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(nt[k])?J=nt[k][oe]:J=nt[k],ee=!0):w.samples>0&&Be.useMultisampledRTT(w)===!1?J=We.get(w).__webglMultisampledFramebuffer:Array.isArray(nt)?J=nt[oe]:J=nt,he.copy(w.viewport),Q.copy(w.scissor),Fe=w.scissorTest}else he.copy(Z).multiplyScalar(ie).round(),Q.copy(ye).multiplyScalar(ie).round(),Fe=xe;if(oe!==0&&(J=U),ue.bindFramebuffer(L.FRAMEBUFFER,J)&&ue.drawBuffers(w,J),ue.viewport(he),ue.scissor(Q),ue.setScissorTest(Fe),ee){const Ge=We.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ge.__webglTexture,oe)}else if(He){const Ge=k;for(let Ye=0;Ye<w.textures.length;Ye++){const nt=We.get(w.textures[Ye]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ye,nt.__webglTexture,oe,Ge)}}else if(w!==null&&oe!==0){const Ge=We.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ge.__webglTexture,oe)}te=-1};function Ul(w){const k=We.get(w);return(k.__readFormat!==w.format||k.__readType!==w.type)&&(k.__readFormat=w.format,k.__readType=w.type,k.__formatReadable=Ie.textureFormatReadable(w.format),k.__typeReadable=Ie.textureTypeReadable(w.type)),k}this.readRenderTargetPixels=function(w,k,oe,J,ee,He,Je,Ge=0){if(!(w&&w.isWebGLRenderTarget)){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=We.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Je!==void 0&&(Ye=Ye[Je]),Array.isArray(Ye)&&(Ye=Ye[0]),Ye){const nt=ue.getBoundFramebuffer(L.READ_FRAMEBUFFER);ue.bindFramebuffer(L.READ_FRAMEBUFFER,Ye);try{const rt=w.textures[Ge],gt=rt.format,et=rt.type;w.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ge);const mt=Ul(rt);if(mt.__formatReadable===!1){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(mt.__typeReadable===!1){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=w.width-J&&oe>=0&&oe<=w.height-ee&&L.readPixels(k,oe,J,ee,_e.convert(gt),_e.convert(et),He)}finally{ue.bindFramebuffer(L.READ_FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(w,k,oe,J,ee,He,Je,Ge=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ye=We.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Je!==void 0&&(Ye=Ye[Je]),Array.isArray(Ye)&&(Ye=Ye[0]),Ye)if(k>=0&&k<=w.width-J&&oe>=0&&oe<=w.height-ee){const nt=ue.getBoundFramebuffer(L.READ_FRAMEBUFFER);ue.bindFramebuffer(L.READ_FRAMEBUFFER,Ye);const rt=w.textures[Ge],gt=rt.format,et=rt.type;w.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ge);const mt=Ul(rt);if(mt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(mt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Nt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Nt),L.bufferData(L.PIXEL_PACK_BUFFER,He.byteLength,L.STREAM_READ),L.readPixels(k,oe,J,ee,_e.convert(gt),_e.convert(et),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),ue.bindFramebuffer(L.READ_FRAMEBUFFER,nt);const Ct=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await qd(L,Ct,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Nt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,He),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(Nt),L.deleteSync(Ct),He}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,k=null,oe=0){const J=Math.pow(2,-oe),ee=Math.floor(w.image.width*J),He=Math.floor(w.image.height*J),Je=k!==null?k.x:0,Ge=k!==null?k.y:0;Be.setTexture2D(w,0),ue.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,oe,0,0,Je,Ge,ee,He),ue.unbindTexture()},this.copyTextureToTexture=function(w,k,oe=null,J=null,ee=0,He=0){let Je,Ge,Ye,nt,rt,gt,et,mt,Nt;const Ct=w.isCompressedTexture?w.mipmaps[He]:w.image;if(oe!==null)Je=oe.max.x-oe.min.x,Ge=oe.max.y-oe.min.y,Ye=oe.isBox3?oe.max.z-oe.min.z:1,nt=oe.min.x,rt=oe.min.y,gt=oe.isBox3?oe.min.z:0;else{const yt=Math.pow(2,-ee);Je=Math.floor(w.width*yt),Ge=Math.floor(w.height*yt),w.isDataArrayTexture?Ye=Ct.depth:w.isData3DTexture?Ye=Math.floor(Ct.depth*yt):Ye=1,nt=0,rt=0,gt=0}J!==null?(et=J.x,mt=J.y,Nt=J.z):(et=0,mt=0,Nt=0);const Rt=_e.convert(k.format),Jt=_e.convert(k.type);let je;k.isData3DTexture?(Be.setTexture3D(k,0),je=L.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Be.setTexture2DArray(k,0),je=L.TEXTURE_2D_ARRAY):(Be.setTexture2D(k,0),je=L.TEXTURE_2D),ue.activeTexture(L.TEXTURE0),ue.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,k.flipY),ue.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),ue.pixelStorei(L.UNPACK_ALIGNMENT,k.unpackAlignment);const sn=ue.getParameter(L.UNPACK_ROW_LENGTH),Mt=ue.getParameter(L.UNPACK_IMAGE_HEIGHT),mi=ue.getParameter(L.UNPACK_SKIP_PIXELS),jt=ue.getParameter(L.UNPACK_SKIP_ROWS),Js=ue.getParameter(L.UNPACK_SKIP_IMAGES);ue.pixelStorei(L.UNPACK_ROW_LENGTH,Ct.width),ue.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ct.height),ue.pixelStorei(L.UNPACK_SKIP_PIXELS,nt),ue.pixelStorei(L.UNPACK_SKIP_ROWS,rt),ue.pixelStorei(L.UNPACK_SKIP_IMAGES,gt);const ni=w.isDataArrayTexture||w.isData3DTexture,gi=k.isDataArrayTexture||k.isData3DTexture;if(w.isDepthTexture){const yt=We.get(w),Yt=We.get(k),yn=We.get(yt.__renderTarget),Pt=We.get(Yt.__renderTarget);ue.bindFramebuffer(L.READ_FRAMEBUFFER,yn.__webglFramebuffer),ue.bindFramebuffer(L.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Vt=0;Vt<Ye;Vt++)ni&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,We.get(w).__webglTexture,ee,gt+Vt),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,We.get(k).__webglTexture,He,Nt+Vt)),L.blitFramebuffer(nt,rt,nt+Je,rt+Ge,et,mt,et+Je,mt+Ge,L.DEPTH_BUFFER_BIT,L.NEAREST);ue.bindFramebuffer(L.READ_FRAMEBUFFER,null),ue.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(ee!==0||w.isRenderTargetTexture||We.has(w)){const yt=We.get(w),Yt=We.get(k);ue.bindFramebuffer(L.READ_FRAMEBUFFER,W),ue.bindFramebuffer(L.DRAW_FRAMEBUFFER,q);for(let yn=0;yn<Ye;yn++)ni?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,yt.__webglTexture,ee,gt+yn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,yt.__webglTexture,ee),gi?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Yt.__webglTexture,He,Nt+yn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Yt.__webglTexture,He),ee!==0?L.blitFramebuffer(nt,rt,nt+Je,rt+Ge,et,mt,et+Je,mt+Ge,L.COLOR_BUFFER_BIT,L.NEAREST):gi?L.copyTexSubImage3D(je,He,et,mt,Nt+yn,nt,rt,Je,Ge):L.copyTexSubImage2D(je,He,et,mt,nt,rt,Je,Ge);ue.bindFramebuffer(L.READ_FRAMEBUFFER,null),ue.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else gi?w.isDataTexture||w.isData3DTexture?L.texSubImage3D(je,He,et,mt,Nt,Je,Ge,Ye,Rt,Jt,Ct.data):k.isCompressedArrayTexture?L.compressedTexSubImage3D(je,He,et,mt,Nt,Ct.width,Ct.height,Ye,Rt,Ct.data):L.texSubImage3D(je,He,et,mt,Nt,Je,Ge,Ye,Rt,Jt,Ct):w.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,He,et,mt,Je,Ge,Rt,Jt,Ct.data):w.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,He,et,mt,Ct.width,Ct.height,Rt,Ct.data):L.texSubImage2D(L.TEXTURE_2D,He,et,mt,Je,Ge,Rt,Jt,Ct);ue.pixelStorei(L.UNPACK_ROW_LENGTH,sn),ue.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Mt),ue.pixelStorei(L.UNPACK_SKIP_PIXELS,mi),ue.pixelStorei(L.UNPACK_SKIP_ROWS,jt),ue.pixelStorei(L.UNPACK_SKIP_IMAGES,Js),He===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&L.generateMipmap(je),ue.unbindTexture()},this.initRenderTarget=function(w){We.get(w).__webglFramebuffer===void 0&&Be.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Be.setTextureCube(w,0):w.isData3DTexture?Be.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Be.setTexture2DArray(w,0):Be.setTexture2D(w,0),ue.unbindTexture()},this.resetState=function(){le=0,Y=0,ae=null,ue.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}}const nh={type:"change"},yl={type:"start"},Fu={type:"end"},Lr=new ha,ih=new Yn,gv=Math.cos(70*Kd.DEG2RAD),Ht=new F,cn=2*Math.PI,St={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ja=1e-6;class _v extends _p{constructor(e,t=null){super(e,t),this.state=St.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ns.ROTATE,MIDDLE:ns.DOLLY,RIGHT:ns.PAN},this.touches={ONE:es.ROTATE,TWO:es.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new hi,this._lastTargetPosition=new F,this._quat=new hi().setFromUnitVectors(e.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ic,this._sphericalDelta=new Ic,this._scale=1,this._panOffset=new F,this._rotateStart=new Ne,this._rotateEnd=new Ne,this._rotateDelta=new Ne,this._panStart=new Ne,this._panEnd=new Ne,this._panDelta=new Ne,this._dollyStart=new Ne,this._dollyEnd=new Ne,this._dollyDelta=new Ne,this._dollyDirection=new F,this._mouse=new Ne,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=xv.bind(this),this._onPointerDown=vv.bind(this),this._onPointerUp=yv.bind(this),this._onContextMenu=Av.bind(this),this._onMouseWheel=bv.bind(this),this._onKeyDown=wv.bind(this),this._onTouchStart=Ev.bind(this),this._onTouchMove=Tv.bind(this),this._onMouseDown=Mv.bind(this),this._onMouseMove=Sv.bind(this),this._interceptControlDown=Rv.bind(this),this._interceptControlUp=Cv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=St.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(nh),this.update(),this.state=St.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;Ht.copy(t).sub(this.target),Ht.applyQuaternion(this._quat),this._spherical.setFromVector3(Ht),this.autoRotate&&this.state===St.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=cn:n>Math.PI&&(n-=cn),s<-Math.PI?s+=cn:s>Math.PI&&(s-=cn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Ht.setFromSpherical(this._spherical),Ht.applyQuaternion(this._quatInverse),t.copy(this.target).add(Ht),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Ht.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new F(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new F(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Ht.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Lr.origin.copy(this.object.position),Lr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Lr.direction))<gv?this.object.lookAt(this.target):(ih.setFromNormalAndCoplanarPoint(this.object.up,this.target),Lr.intersectPlane(ih,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ja||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ja||this._lastTargetPosition.distanceToSquared(this.target)>Ja?(this.dispatchEvent(nh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?cn/60*this.autoRotateSpeed*e:cn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Ht.setFromMatrixColumn(t,0),Ht.multiplyScalar(-e),this._panOffset.add(Ht)}_panUp(e,t){this.screenSpacePanning===!0?Ht.setFromMatrixColumn(t,1):(Ht.setFromMatrixColumn(t,0),Ht.crossVectors(this.object.up,Ht)),Ht.multiplyScalar(e),this._panOffset.add(Ht)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Ht.copy(s).sub(this.target);let r=Ht.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(cn*this._rotateDelta.x/t.clientHeight),this._rotateUp(cn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(cn*this._rotateDelta.x/t.clientHeight),this._rotateUp(cn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ne,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function vv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function xv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function yv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Fu),this.state=St.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Mv(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ns.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=St.DOLLY;break;case ns.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=St.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=St.ROTATE}break;case ns.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=St.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=St.PAN}break;default:this.state=St.NONE}this.state!==St.NONE&&this.dispatchEvent(yl)}function Sv(i){switch(this.state){case St.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case St.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case St.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function bv(i){this.enabled===!1||this.enableZoom===!1||this.state!==St.NONE||(i.preventDefault(),this.dispatchEvent(yl),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Fu))}function wv(i){this.enabled!==!1&&this._handleKeyDown(i)}function Ev(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case es.ROTATE:if(this.enableRotate===!1){this.state=St.NONE;break}this._handleTouchStartRotate(i),this.state=St.TOUCH_ROTATE;break;case es.PAN:if(this.enablePan===!1){this.state=St.NONE;break}this._handleTouchStartPan(i),this.state=St.TOUCH_PAN;break;default:this.state=St.NONE}break;case 2:switch(this.touches.TWO){case es.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=St.TOUCH_DOLLY_PAN;break;case es.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=St.TOUCH_DOLLY_ROTATE;break;default:this.state=St.NONE}break;default:this.state=St.NONE}this.state!==St.NONE&&this.dispatchEvent(yl)}function Tv(i){switch(this._trackPointer(i),this.state){case St.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case St.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case St.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case St.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=St.NONE}}function Av(i){this.enabled!==!1&&i.preventDefault()}function Rv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Cv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class Pv extends Qh{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new An;e.deleteAttribute("uv");const t=new _t({side:on}),n=new _t,s=new fp(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new it(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new Sf(e,n,6),o=new ln;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);const l=new it(e,ji(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const c=new it(e,ji(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const h=new it(e,ji(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);const u=new it(e,ji(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);const m=new it(e,ji(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const f=new it(e,ji(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function ji(i){return new lp({color:0,emissive:16777215,emissiveIntensity:i})}const x=(i,e,t)=>new F(i,e,t),Ce=(i,e,t)=>i+(e-i)*t,dt=(i,e,t)=>i.clone().lerp(e,t),Oe=i=>new cu(i,!1,"centripetal");class ke extends it{constructor(e,t,n,s,r=1){super(new Xt,e),this.n=t,this.m=n,this.radius=s;const a=(t+1)*(n+1);this.pos=new Kt(new Float32Array(a*3),3),this.nor=new Kt(new Float32Array(a*3),3);const o=new Float32Array(a*2),l=[];for(let c=0;c<=t;c++)for(let h=0;h<=n;h++){const u=c*(n+1)+h;o[u*2]=c/t*r,o[u*2+1]=h/n,c<t&&h<n&&l.push(u,u+1,u+n+1,u+1,u+n+2,u+n+1)}this.geometry.setAttribute("position",this.pos),this.geometry.setAttribute("normal",this.nor),this.geometry.setAttribute("uv",new Kt(o,2)),this.geometry.setIndex(l),this.frustumCulled=!1}update(e,t=0,n=1){const{n:s,m:r}=this,a=x(0,0,0),o=x(0,0,0),l=x(0,0,0),c=x(0,0,0),h=x(0,0,0);let u=null;for(let m=0;m<=s;m++){const f=m/s,_=Ce(t,n,f);e.getPoint(_,c),e.getTangent(_,a),u?o.copy(u):(o.set(0,1,0),Math.abs(a.y)>.9&&o.set(1,0,0)),o.addScaledVector(a,-o.dot(a)).normalize(),u=o.clone(),l.crossVectors(a,o);const S=this.radius(f);for(let d=0;d<=r;d++){const g=d/r*Math.PI*2,E=m*(r+1)+d;h.copy(o).multiplyScalar(Math.cos(g)).addScaledVector(l,Math.sin(g)),this.pos.setXYZ(E,c.x+h.x*S,c.y+h.y*S,c.z+h.z*S),this.nor.setXYZ(E,h.x,h.y,h.z)}}return this.pos.needsUpdate=this.nor.needsUpdate=!0,this.geometry.boundingSphere=null,this.geometry.boundingBox=null,this}}const qs=(i,e=.06)=>t=>{const n=Math.min(t,1-t)/e;return n>=1?i:i*Math.sqrt(Math.max(0,1-(1-n)**2))},ct=(...i)=>e=>{const t=e*(i.length-1),n=Math.min(i.length-2,Math.floor(t)),s=t-n,r=s*s*(3-2*s);return Ce(i[n],i[n+1],r)};class Fn extends it{constructor(e,t,n,s=3,r=1){super(new Xt,e),this.n=t,this.m=n,this.pos=new Kt(new Float32Array((t+1)*(n+1)*3),3);const a=[],o=[];for(let l=0;l<=t;l++)for(let c=0;c<=n;c++){const h=l*(n+1)+c;a.push(l/t*s,c/n*r),l<t&&c<n&&o.push(h,h+n+1,h+1,h+1,h+n+1,h+n+2)}this.geometry.setAttribute("position",this.pos),this.geometry.setAttribute("uv",new At(a,2)),this.geometry.setIndex(o),this.frustumCulled=!1}update(e,t,n){const{n:s,m:r}=this;for(let a=0;a<=s;a++){const o=e(a/s),l=t(a/s);for(let c=0;c<=r;c++){const h=c/r,u=Math.sin(h*Math.PI)*(1+.25*Math.sin(a*1.7));this.pos.setXYZ(a*(r+1)+c,Ce(o.x,l.x,h)+n.x*u,Ce(o.y,l.y,h)+n.y*u,Ce(o.z,l.z,h)+n.z*u)}}return this.pos.needsUpdate=!0,this.geometry.computeVertexNormals(),this.geometry.boundingSphere=null,this.geometry.boundingBox=null,this}}const Lv=[[-3.3,.34,.2,-.62],[-3,.56,.5,-.78],[-2.4,.84,.9,-.94],[-1.6,.98,1,-.98],[-.9,.97,.92,-.96],[-.2,.87,.8,-.93],[.6,.78,.68,-.92],[1.2,.72,.6,-.92],[1.8,.74,.54,-.95],[2.3,.6,.4,-.88],[2.62,.28,.05,-.62]];function ks(i){const e=Lv;let t=0;for(;t<e.length-2&&i>e[t+1][0];)t++;const n=Math.min(1,Math.max(0,(i-e[t][0])/(e[t+1][0]-e[t][0]))),s=l=>{const c=e[Math.max(0,t-1)][l],h=e[t][l],u=e[t+1][l],m=e[Math.min(e.length-1,t+2)][l];return .5*(2*h+(u-c)*n+(2*c-5*h+4*u-m)*n*n+(3*h-c-3*u+m)*n*n*n)},r=s(1),a=s(2),o=s(3);return{w:r,mid:(a+o)/2,h:(a-o)/2}}function lt(i,e,t=1){const n=ks(e),s=Math.min(.999,Math.abs(i)/(n.w*t));return n.mid+n.h*t*Math.sqrt(1-s*s)}function ja(i,e,t,n,s,r,a=0){const o=[],l=[],c=[],h=[];for(let m=0;m<=n;m++){const f=Ce(e,t,m/n),_=ks(f);for(let S=0;S<=s;S++){const d=S/s*Math.PI*2,g=Math.sin(d),E=a&&g<.25?1+a*(.25-g):1,R=Math.cos(d)*_.w*i*E,T=a&&g<-.75?_.mid-_.h*i*.75:_.mid+g*_.h*i;o.push(R,T,f),c.push(S/4,m/4);const P=r(R,T,f);if(l.push(P.r,P.g,P.b),m<n&&S<s){const v=m*(s+1)+S;h.push(v,v+1,v+s+1,v+1,v+s+2,v+s+1)}}}const u=new Xt;return u.setAttribute("position",new At(o,3)),u.setAttribute("color",new At(l,3)),u.setAttribute("uv",new At(c,2)),u.setIndex(h),u.computeVertexNormals(),u}class Jo extends it{constructor(e,t,n,s,r,a){super(new Xt,e),this.n=t,this.m=n,this.along=s,this.across=r,this.holes=[new wt(0,0,0,0),new wt(0,0,0,0)],this.ghost={value:0};const o=(t+1)*(n+1),l=new Float32Array(o*2),c=new Float32Array(o*2),h=new Float32Array(o*3),u=[];this.pos=new Kt(new Float32Array(o*3),3);for(let f=0;f<=t;f++)for(let _=0;_<=n;_++){const S=f*(n+1)+_,d=Ce(s[0],s[1],f/t),g=Ce(r[0],r[1],_/n),E=a==null?void 0:a(d,g);l.set([d,g],S*2),c.set([d*4,g*4],S*2),E&&h.set([E.r,E.g,E.b],S*3),f<t&&_<n&&u.push(S,S+n+1,S+1,S+1,S+n+1,S+n+2)}const m=this.geometry;m.setAttribute("position",this.pos),m.setAttribute("aFlat",new Kt(l,2)),m.setAttribute("uv",new Kt(c,2)),a&&m.setAttribute("color",new Kt(h,3)),m.setIndex(u),this.frustumCulled=!1,e.onBeforeCompile=f=>{f.uniforms.uHoles={value:this.holes},f.uniforms.uGhost=this.ghost,f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aFlat; varying vec2 vFlat;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vFlat = aFlat;`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vFlat; uniform vec4 uHoles[2]; uniform float uGhost;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
          for (int i = 0; i < 2; i++) { vec4 h = uHoles[i]; float q = (vFlat.x - h.x) / max(h.y, 1e-4); if (h.y > 0. && abs(q) < 1. && abs(vFlat.y - h.w) < h.z * (1. - q * q)) discard; }`).replace("#include <opaque_fragment>",`{ float rim = 1. - abs(dot(normalize(normal), normalize(vViewPosition)));
            diffuseColor.a *= mix(1., .05 + .5 * rim * rim, uGhost); }
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"patch"}update(e){const{n:t,m:n,along:s,across:r}=this;for(let a=0;a<=t;a++)for(let o=0;o<=n;o++){const l=e(Ce(s[0],s[1],a/t),Ce(r[0],r[1],o/n));this.pos.setXYZ(a*(n+1)+o,l.x,l.y,l.z)}return this.pos.needsUpdate=!0,this.geometry.computeVertexNormals(),this.geometry.boundingSphere=null,this.geometry.boundingBox=null,this}wide(e,t){const n=this.holes[e],s=(t-n.x)/Math.max(n.y,1e-4);return n.y>0&&Math.abs(s)<1?n.z*(1-s*s):0}inHole(e,t){return this.holes.some((n,s)=>Math.abs(t-n.w)<this.wide(s,e))}edge(e,t){const n=this.holes[e],s=t*Math.PI*2,r=n.x-Math.cos(s)*n.y*.999;return[r,n.w+Math.sign(Math.sin(s))*this.wide(e,r)]}}function Dv(i){let e=i;return()=>(e=e*16807%2147483647)/2147483647}function As(i,e,t=!0){const n=document.createElement("canvas");n.width=n.height=i,e(n.getContext("2d"),Dv(7),i);const s=new au(n);return s.wrapS=s.wrapT=qr,s.anisotropy=4,t&&(s.colorSpace=un),s}function sh(i,e,t,n,s,r,a){i.fillStyle=n,i.fillRect(0,0,t,t);for(let o=0;o<r;o++)i.fillStyle=s[Math.floor(e()*s.length)],i.globalAlpha=.05+e()*.16,i.beginPath(),i.arc(e()*t,e()*t,e()*a,0,7),i.fill();i.globalAlpha=1}function Qa(i,e,t,n,s,r){i.strokeStyle=n,i.lineCap="round";const a=(o,l,c,h,u)=>{if(u<0||h<.3)return;const m=t*(.05+e()*.07),f=o+Math.cos(c)*m,_=l+Math.sin(c)*m;i.lineWidth=h,i.beginPath(),i.moveTo(o,l),i.lineTo(f,_),i.stroke(),a(f,_,c+(e()-.5)*.7,h*.85,u-1),e()<.55&&a(f,_,c+(e()<.5?.8:-.8),h*.6,u-1)};for(let o=0;o<s;o++)a(e()*t,e()<.5?0:t,(e()<.5?1:-1)*Math.PI/2+(e()-.5),r,8)}function ra(i,e){const t=e>.01;i.transparent!==t&&(i.transparent=t,i.needsUpdate=!0)}function pa(){const i=new Zt,e=[],t=new Map,n=(v,p,b=!0)=>(i.add(p),v&&(t.set(v,[...t.get(v)??[],p]),b&&e.push({id:v,mesh:p})),p),s=(v,p)=>(p.visible=!1,i.add(p),e.push({id:v,mesh:p}),p),r=As(256,(v,p,b)=>sh(v,p,b,"#f6f3f1",["#e2d3cc","#ffffff","#d9bdb4"],420,14)),a=As(512,(v,p,b)=>{sh(v,p,b,"#ffffff",["#f3cfc6","#ffeae4","#e8b4a8"],300,26),v.globalAlpha=.45,Qa(v,p,b,"#cf4a40",9,2),v.globalAlpha=1}),o=As(512,(v,p,b)=>{v.clearRect(0,0,b,b),v.fillStyle="rgba(240,170,150,.5)",v.fillRect(0,0,b,b);for(let D=0;D<60;D++)v.fillStyle=`rgba(250,222,150,${.1+p()*.3})`,v.beginPath(),v.ellipse(p()*b,p()*b,10+p()*36,6+p()*14,p()*3,0,7),v.fill();Qa(v,p,b,"rgba(178,44,44,.8)",9,3)}),l=As(512,(v,p,b)=>{v.clearRect(0,0,b,b),v.fillStyle="rgba(250,214,160,.5)",v.fillRect(0,0,b,b);for(let D=0;D<26;D++){let C=p()*b,N=p()*b;v.strokeStyle=`rgba(247,211,120,${.55+p()*.4})`,v.lineWidth=7+p()*15,v.lineCap="round",v.beginPath(),v.moveTo(C,N);for(let H=0;H<7;H++)C+=(p()-.5)*130,N+=(p()-.3)*90,v.lineTo(C,N);v.stroke()}Qa(v,p,b,"rgba(190,50,45,.75)",7,2.4)}),c=As(128,(v,p,b)=>{v.fillStyle="#ffffff",v.fillRect(0,0,b,b);for(let D=0;D<b;D+=4)v.fillStyle=`rgba(0,60,60,${.05+p()*.08})`,v.fillRect(0,D,b,1),v.fillRect(D,0,1,b)}),h=(v,p=.42,b=r,D={})=>new _t({color:v,roughness:p,map:b,bumpMap:b,bumpScale:.6,...D}),u=(v,p=16777215,b=.9)=>new _t({color:p,map:v,transparent:!0,opacity:b,side:Dt,depthWrite:!1,roughness:.5}),m=12727085,f=5071528,_={skin:new wt(0,0,0,0),wall:new wt(0,0,0,0),window:new wt(.3,1,.42,1)};return{root:i,pick:e,parts:t,add:n,touchArea:s,mottled:r,gutTex:a,foldTex:o,netTex:l,cloth:c,flesh:h,fold:u,red:m,blue:f,lens:_,glass:{skin:{value:0},wall:{value:0}},opened:(v,p,b,D=!1)=>(v.onBeforeCompile=C=>{C.uniforms.uHole={value:p},C.uniforms.uGhost=b,C.vertexShader=C.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vAt;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vAt = position;`),C.fragmentShader=C.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vAt; uniform vec4 uHole; uniform float uGhost;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
          { float q = (vAt.z - uHole.x) / max(uHole.y, 1e-4);
            if (uHole.w > .5 && vAt.y > -.1 && abs(q) < 1. && abs(vAt.x) < uHole.z * ${D?"1.":"(1. - q * q)"}) discard; }`).replace("#include <opaque_fragment>",`{ float rim = 1. - abs(dot(normalize(normal), normalize(vViewPosition)));
            diffuseColor.a *= mix(1., .05 + .5 * rim * rim, uGhost); }
#include <opaque_fragment>`)},v.customProgramCacheKey=()=>`opened${D}`,v),at:new Map,paths:new Map,holdOn:(v,p,b,D,C)=>{if(v.visible=C>.02,!v.visible)return;const N=p.getPoint(b);v.position.copy(N).addScaledVector(D,(1-C)*.9);const H=p.getTangent(b),U=D.clone().addScaledVector(H,-D.dot(H)).normalize(),W=x(0,0,0).crossVectors(H,U);v.quaternion.setFromRotationMatrix(new bt().makeBasis(U,H.clone(),W.negate()))},tie:(v,p,b,D,C)=>{v.visible=C>.02,v.visible&&(v.position.copy(p.getPoint(b)),v.scale.setScalar(D*Ce(2.4,1,C)),v.quaternion.setFromUnitVectors(x(0,1,0),p.getTangent(b)))},half:(v,p)=>{const b=(p-v.x)/Math.max(v.y,1e-4);return Math.abs(b)<1?v.z*(1-b*b):0}}}const wi=-.25,Iv=1.75,Ei=(Iv-wi)/3,_n=.94,$t=["L","R"],Ot={L:1,R:-1},Ti={L:-.42,R:-.76};function Ml(i,e){const{root:t,add:n,touchArea:s,mottled:r,gutTex:a,netTex:o,cloth:l,flesh:c,fold:h,red:u,blue:m,lens:f,glass:_,opened:S,at:d,paths:g,half:E}=i;f.window.x=(e.cut[0]+e.cut[1])/2+.217;const R=e.species==="cat",[T,P]=e.cut,v=(T+P)/2,p=e.more??.38,b=e.open??[.36,.32],D=M=>new ht(M),C=D(R?8747888:12160863),N=D(4866877),H=D(R?14209220:15324856),U=D(15186084),W=D(14263450),q=D(11027773),le=D(16183268),Y=S(new _t({vertexColors:!0,roughness:.78,map:r,bumpMap:r,bumpScale:.8}),f.skin,_.skin,!!e.male),ae=S(new _t({vertexColors:!0,roughness:.5,map:r,side:Dt}),f.wall,_.wall),te=S(new _t({color:4165525,roughness:.95,map:l,side:Dt}),f.window,{value:0},!0),O=n("skin",new it(ja(1,-3.3,2.62,90,96,(M,B,ne)=>{const _e=ne>-1.9&&ne<2.1&&B>ks(ne).mid&&Math.abs(M)<.6,De=R?.6*Math.max(0,Math.sin(ne*14+Math.abs(M)*3)-.35):0;return _e?U:C.clone().lerp(N,De).lerp(H,Math.max(0,Math.min(1,(B-.1)*1.2)))}),Y)),he=n("rectus",new it(ja(_n,-1,2,60,120,(M,B,ne)=>{if(B<0)return q;const _e=ne<wi?.05:Ce(.045,.018,(ne-wi)/2);return Math.abs(M)<_e+.012?le:Math.abs(M)<.42?W:q.clone().lerp(W,.35)}),ae)),Q=n(null,new it(ja(1.03,-2.7,2.45,50,60,()=>D(16777215),1.1),te)),Fe=new Zt;t.add(Fe);const G=(M,...B)=>Fe.add(new ke(new _t({color:C,roughness:.85,map:r,transparent:!0}),40,18,ne=>M(ne)*Math.min(1,Math.sqrt(Math.max(0,(1-ne)/.05))),3).update(Oe(B.map(ne=>x(...ne))))),I=(M,B,ne,_e)=>{const De=new it(new zt(B,14,10),new _t({color:M,roughness:.4,transparent:!0}));De.position.set(0,ne,_e),Fe.add(De)};if(R){for(const M of[1,-1])G(ct(.38,.33,.18,.1,.09,.12),[M*.42,-.35,1.9],[M*.82,-.05,2.15],[M*1,.12,2.65],[M*.98,-.1,3.3],[M*.98,.06,3.72]),G(ct(.28,.24,.13,.095,.09,.12),[M*.5,-.05,-2.75],[M*.82,.1,-2.85],[M*.94,.2,-3.3],[M*.9,.15,-3.8],[M*.88,.28,-4.1]),G(ct(.15,.12,.05,.01),[M*.2,-.42,-4.2],[M*.27,-.62,-4.3],[M*.33,-.78,-4.36],[M*.35,-.86,-4.38]);G(ct(.42,.3,.34,.4,.36,.22),[0,-.2,-3.1],[0,-.25,-3.6],[0,-.3,-4],[0,-.28,-4.3],[0,-.2,-4.6],[0,-.14,-4.78]),G(ct(.12,.09,.085,.08,.05),[0,-.5,2.5],[0,-.75,3],[.2,-.95,3.7],[.65,-.95,4.3],[1.2,-.95,4.5]),I(13208198,.05,-.2,-4.82)}else{for(const M of[1,-1])G(ct(.42,.36,.2,.13,.12,.15),[M*.42,-.35,1.9],[M*.85,0,2.2],[M*1.02,.15,2.75],[M*.98,-.1,3.45],[M*.98,.08,3.95]),G(ct(.32,.28,.17,.12,.11,.15),[M*.5,-.05,-2.75],[M*.85,.1,-2.85],[M*.98,.2,-3.4],[M*.95,.15,-4],[M*.93,.3,-4.35]),G(ct(.03,.19,.16,.02),[M*.22,-.5,-4.35],[M*.42,-.55,-4.45],[M*.6,-.62,-4.35],[M*.72,-.66,-4.15]);G(ct(.5,.36,.33,.37,.36,.24,.19,.17),[0,-.2,-3.1],[0,-.25,-3.7],[0,-.32,-4.2],[0,-.3,-4.65],[0,-.22,-5.15]),G(ct(.14,.09,.05,.02),[0,-.5,2.5],[0,-.75,3],[.15,-.95,3.6],[.4,-.95,4.1]),I(2760736,.09,-.28,-5.2)}const se=new Zt;t.add(se);for(const M of[1,-1])for(const B of e.male?[]:R?[-1.35,-.6,.15,.95]:[-1.55,-.85,-.1,.65,1.3]){const ne=new it(new zt(.035,10,8),new _t({color:13074290,roughness:.6,transparent:!0}));ne.position.set(M*.36,lt(.36,B)+.008,B),se.add(ne)}const Ae=n("umbilicus",new it(new Ni(.035,.014,8,18),new _t({color:12154986,transparent:!0})));Ae.rotation.x=Math.PI/2,Ae.position.set(0,lt(0,wi)+.002,wi-.04);const ie=new it(new An(3.6,.1,10.5),new _t({color:7307142,metalness:.6,roughness:.5}));ie.position.set(0,-1.08,-.5),t.add(ie);const be=new _t({color:15722191,roughness:.7}),$=[],Z=(M,B,ne,_e,De,Re)=>{const ze=n(M,new it(B,be));return ze.position.set(ne,_e,De),Re&&ze.rotation.set(...Re),$.push(ze),ze},ye=M=>-.78+(M>1.3?(M-1.3)*.12:0),xe=new Zs(.085,.085,.15,14),K=new An(.03,.14,.1),ve=new An(.42,.02,.07);for(let M=0;M<23;M++){const B=-3.05+M*.187;Z("spine",xe,0,ye(B),B,[Math.PI/2,0,0]),Z("spine",K,0,ye(B)-.1,B+.02),M>12&&M<20&&Z("spine",ve,0,ye(B)+.02,B-.03)}for(const M of[1,-1]){for(let _e=0;_e<13;_e++){const De=-3.05+_e*.187,Re=_e===12,ze=Re?.55:1,ce=[];for(let Se=0;Se<=6;Se++){const Le=-Math.PI/2+Se/6*ze*Math.PI*.86,tt=De+Math.sin(Se/6*Math.PI*.6)*(Re?.42:.5),pt=ks(tt);ce.push(x(M*Math.max(.07,Math.cos(Le)*pt.w*.9),pt.mid+Math.sin(Le)*pt.h*(Se===0?.8:.9),tt))}const $e=n(Re?"lastrib":null,new ke(be,28,7,qs(Re?.03:.026,.05)).update(Oe(ce)));$.push($e)}const B=n("pubis",new ke(be,30,10,ct(.1,.12,.06,.1,.06)).update(Oe([x(M*.36,-.72,1.05),x(M*.32,-.62,1.45),x(M*.4,-.3,1.8),x(M*.3,.05,1.86),x(0,.24,1.84)])));$.push(B);const ne=n(null,new ke(be,20,8,()=>.055).update(Oe([x(M*.4,-.28,1.85),x(M*.36,-.15,2.3),x(M*.05,.1,2.25),x(M*.03,.2,1.9)])));$.push(ne)}const j=(M,B,ne,_e,De=[0,0,0],Re)=>{const ze=new zt(1,40,28);if(Re){const $e=ze.getAttribute("position"),Se=x(0,0,0);for(let Le=0;Le<$e.count;Le++)Se.fromBufferAttribute($e,Le),Re(Se),$e.setXYZ(Le,Se.x,Se.y,Se.z);ze.computeVertexNormals()}const ce=n(M,new it(ze,c(B)));return ce.position.set(...ne),ce.scale.set(..._e),ce.rotation.set(...De),ce};for(const M of $t)j(`kidney${M}`,10238770,[Ot[M]*.38,-.5,Ti[M]],[.17,.15,.29],[0,Ot[M]*.08,0],B=>{B.x*Ot[M]<0&&(B.x*=1-.75*Math.exp(-B.z*B.z*9))});j("liver",8007464,[-.22,.12,-1.42],[.62,.62,.3],[.1,0,0],M=>{M.z*=1+.25*Math.sin(M.x*6)}),j("liver",7612965,[.42,.1,-1.52],[.4,.55,.22]),j("liver",8007464,[-.44,-.38,-1.12],[.24,.24,.24]),n("stomach",new ke(c(14259594,.4,a),40,20,ct(.05,.3,.34,.26,.13,.1),2).update(Oe([x(.62,-.3,-1.1),x(.5,.05,-1),x(.18,.28,-.96),x(-.2,.22,-.98),x(-.5,.02,-1.05)]))),n("spleen",new ke(c(7023157),36,16,ct(.03,.12,.14,.17,.14,.03)).update(Oe([x(.62,-.42,-.85),x(.76,-.1,-.75),x(.66,.3,-.62),x(.36,.55,-.6),x(.05,.62,-.62)]))),n("aorta",new ke(c(u,.35,null),30,12,()=>.055).update(Oe([x(.05,-.62,-1.6),x(.05,-.62,0),x(.04,-.62,1.05)]))),n("cava",new ke(c(m,.35,null),30,12,()=>.066).update(Oe([x(-.12,-.5,-1.6),x(-.09,-.6,-.8),x(-.08,-.61,1.1)])));for(const M of[1,-1])n("aorta",new ke(c(u,.35,null),12,8,()=>.032).update(Oe([x(.04,-.62,1),x(M*.15,-.55,1.25),x(M*.34,-.42,1.6)]))),n("cava",new ke(c(m,.35,null),12,8,()=>.038).update(Oe([x(-.08,-.62,1.05),x(M*.15-.03,-.6,1.3),x(M*.36,-.46,1.62)])));for(const M of $t){const B=Ot[M],ne=Ti[M];n("renal",new ke(c(u,.35,null),14,8,()=>.022).update(Oe([x(.05,-.62,ne-.05),x(B*.16,-.58,ne-.04),x(B*.29,-.52,ne-.03)]))),n("renal",new ke(c(m,.35,null),14,8,()=>.028).update(Oe([x(-.09,-.59,ne+.03),x(B*.14,-.53,ne+.03),x(B*.29,-.49,ne+.02)])))}const X={L:c(15850892,.4,null),R:c(15850892,.4,null)},de={L:null,R:null};for(const M of $t){const B=Ot[M],ne=Ti[M],_e=Oe([x(B*.29,-.5,ne+.02),x(B*.23,-.53,ne+.2),x(B*.24,-.52,ne+.55),x(B*.27,-.48,.8),x(B*.25,-.33,1.22),x(B*.17,-.08,1.52),x(B*.08,.08,1.7)]);de[M]=_e,n(`ureter${M}`,new ke(X[M],70,8,()=>.019).update(_e),!1),s(`ureter${M}`,new ke(X[M],40,6,()=>.05).update(_e))}const Ve=c(13606290,.45,a),Ue=n("colon",new ke(Ve,70,14,M=>.115+.012*Math.sin(M*60),5)),Ze=c(14721684,.4,a),ge=n("duodenum",new ke(Ze,60,12,()=>.085,5)),we=c(14918806,.38,a,{transparent:!0}),L=n("intestine",new ke(we,620,10,qs(.088,.01),60)),Qe=[];{const M=ne=>{const _e=Math.sin(ne*127.1)*43758.5;return _e-Math.floor(_e)-.5};let B=0;for(let ne=0;ne<3;ne++){const _e=-.18+ne*.25,De=8;for(let Re=0;Re<De;Re++){const ze=(ne%2?1-Re/(De-1):Re/(De-1))*1.62-.6,ce=Re%2?1:-1;for(let $e=0;$e<5;$e++){B++;const Se=ks(ze).w*(ne===2?.6:.66);Qe.push(x(ce*(-1+$e/4*2)*Se+M(B)*.09,_e+M(B+50)*.13,ze+M(B+90)*.13))}}}}const V=n("omentum",new Fn(h(o,16777215,.96),26,22,2,2)),Ie=j("bladder",15120292,[0,.24,1.52],[.23,.16,.32],[0,0,0],M=>{if(M.z>0){const B=1-.62*M.z;M.x*=B,M.y*=B}}),ue=n("bladder",new ke(c(15120292),14,10,ct(.07,.05,.05))),st=M=>{const B=new Fn(M,72,3);return n(null,B),B},We=st(new _t({color:15979919,roughness:.5,side:Dt,map:r})),Be=st(new _t({color:10302255,roughness:.45,side:Dt,map:r})),A=new _t({color:5914544,roughness:.5}),y=new _t({color:2240586,roughness:.5}),z=(M,B,ne,_e)=>Array.from({length:_e},(De,Re)=>{const ze=Ce(T+.03,P+p-.06,Re/(_e-1)),ce=new Zt;ce.add(new ke(ne,12,6,()=>.0085).update(Oe([x(-B,lt(B,ze,M)-.01,ze),x(-B*.6,lt(0,ze,M)+.018,ze),x(B*.6,lt(0,ze,M)+.018,ze),x(B,lt(B,ze,M)-.01,ze)])));const $e=new it(new zt(.015,8,6),ne);return $e.position.set(B*.75,lt(B*.75,ze,M)+.012,ze),ce.add($e),t.add(ce),ce}),me=M=>Math.max(5,Math.round(M*(P+p-.09-T)/.957)),pe=z(_n,.07,A,me(11)),Ee=z(.97,.05,A,me(9)),Pe=z(1,.06,y,me(13)),re=Math.max(1.05,P+.12);function fe(M){const B=P+p*M.extend,ne=(Se,Le,tt,pt)=>{const Lt=(B-T)*Le;Se.set(T+Lt/2,Lt/2,.012+pt*tt,Le>.01?1:0)};ne(f.skin,M.skinCut,M.skinOpen,b[0]),ne(f.wall,M.wallCut,M.wallOpen,b[1]);const _e=(Se,Le)=>tt=>{const pt=tt*Math.PI*2,Lt=Se.x-Math.cos(pt)*Se.y*.999,ti=Math.sign(Math.sin(pt))*E(Se,Lt);return x(ti,lt(ti,Lt,Le),Lt)};We.visible=M.skinCut>.01,We.visible&&We.update(_e(f.skin,1),_e(f.skin,_n),x(0,0,0)),Be.visible=M.wallCut>.01,Be.visible&&Be.update(_e(f.wall,_n),_e(f.wall,.9),x(0,0,0)),_.skin.value=M.ghostSkin,_.wall.value=M.ghostWall,ra(Y,M.ghostSkin),Y.depthWrite=M.ghostSkin<.5,O.renderOrder=M.ghostSkin>.01?6:0,ra(ae,M.ghostWall),ae.depthWrite=M.ghostWall<.5,he.renderOrder=M.ghostWall>.01?5:0,Q.visible=M.drape>.5&&M.ghostSkin<.5,se.visible=!Q.visible,Fe.traverse(Se=>{const Le=Se.material;Le&&(Le.opacity=Ce(1,.12,M.ghostSkin),Le.depthWrite=M.ghostSkin<.5)}),se.children.forEach(Se=>{Se.material.opacity=1-M.ghostSkin*.8}),Ae.material.opacity=1-M.ghostSkin*.3,$.forEach(Se=>{Se.visible=M.bones>.5});const De=1-M.gut;if(L.visible=M.gut>.02,we.opacity=Math.min(1,M.gut*1.6),we.depthWrite=M.gut>.5,L.visible&&L.update(Oe(Qe.map(Se=>x(Se.x,Se.y,Ce(Se.z,-.75+(Se.z+.6)*.3,De))))),V.visible=M.omentum>.02,V.visible){const Se=Ce(-.55,1.12,M.omentum);V.update(Le=>{const tt=Ce(-.6,.6,Le);return x(tt,Math.min(.62,lt(tt,-.7,.84)),-.72)},Le=>{const tt=Ce(-.55,.55,Le),pt=Se+.08*Math.sin(Le*17);return x(tt,Math.min(.55,lt(tt,pt,.8)),pt)},x(0,.05+.1*(1-M.omentum),0))}const Re=M.colonPull,ze=M.duodPull;Ue.update(Oe([x(-.3,-.1,-.78),x(.2,-.08,-.82),x(Ce(.42,.1,Re),Ce(-.14,.4,Re),-.6),x(Ce(.24,-.05,Re),Ce(-.26,.55,Re),0),x(Ce(.17,-.05,Re),Ce(-.36,.3,Re),.6),x(Ce(.12,.05,Re),-.36,1.15),x(.02,-.38,1.7),x(0,-.36,2.45)])),ge.update(Oe([x(-.5,.02,-1.05),x(Ce(-.66,-.2,ze),Ce(-.05,.4,ze),-.7),x(Ce(-.66,.1,ze),Ce(-.2,.55,ze),0),x(Ce(-.56,.05,ze),Ce(-.25,.4,ze),.6),x(Ce(-.3,0,ze),-.2,.86),x(Ce(-.05,.1,ze),-.22,.6),x(.08,-.22,0)]));const ce=M.bladderFlip;Ie.position.set(0,Ce(.24,.62,ce),Ce(1.52,1.75,ce)),Ie.rotation.x=-1.5*ce,ue.update(Oe([x(0,Ce(.16,.38,ce),Ce(1.78,1.76,ce)),x(0,.1,2),x(0,.02,2.35)]));const $e=(Se,Le,tt=!0)=>Se.forEach((pt,Lt)=>{pt.visible=tt&&Le>(Lt+.5)/Se.length&&pt.children.length>0&&Ce(T+.03,P+p-.06,Lt/(Se.length-1))<B});$e(pe,M.sutWall,M.skinOpen>.02||M.ghostSkin>.5),$e(Ee,M.sutSub,M.sutSkin<.02&&M.skinOpen>.02),$e(Pe,M.sutSkin),d.set("bladder",Ie.position.clone().add(x(0,.12,0))),d.set("colon",x(Ce(.23,-.05,Re),Ce(-.15,.62,Re),.02)),d.set("duodenum",x(Ce(-.66,.1,ze),Ce(-.12,.62,ze),0));for(const Se of $t)d.set(`ureter${Se}`,de[Se].getPoint(.3)),d.set(`kidney${Se}`,x(Ot[Se]*.42,-.38,Ti[Se]));d.set("site-stab",x(0,lt(0,v,_n),v)),d.set("site-side",x(E(f.skin,v)*.62,lt(.1,v,_n),v)),d.set("wound",x(0,lt(0,v,.97),v)),d.set("linea",M.skinOpen>.1&&M.wallOpen<.05?x(0,lt(0,v+.12,_n),v+.12):M.skinOpen>.1?x(0,lt(0,f.wall.x+f.wall.y*.97,_n),f.wall.x+f.wall.y*.97):x(0,lt(0,re,_n),re)),d.set("omentum",x(.05,.6,Ce(-.55,v+.04,M.omentum))),d.set("sheath",x(E(f.wall,v)+.04,lt(.3,v,_n),v))}const Te=wi+Ei/2;for(const[M,B]of Object.entries({skin:x(.5,lt(.5,-1.2),-1.2),rectus:x(.3,lt(.3,.9,_n),.9),umbilicus:Ae.position.clone(),intestine:x(-.2,.42,.45),liver:x(-.4,.4,-1.35),stomach:x(.25,.5,-.98),spleen:x(.6,.42,-.62),aorta:x(.05,-.57,.75),cava:x(-.09,-.55,.6),renal:x(.17,-.55,Ti.L),lastrib:x(.74,-.5,-.8),pubis:x(0,.28,1.84),spine:x(0,-.7,.3),"zone-cranial":x(0,lt(0,Te)+.01,Te),"zone-middle":x(0,lt(0,Te+Ei)+.01,Te+Ei),"zone-caudal":x(0,lt(0,Te+Ei*2)+.01,Te+Ei*2)}))d.set(M,B);const qe=M=>Array.from({length:14},(B,ne)=>{const _e=Ce(T,P,ne/13);return x(0,lt(0,_e,M)+.01,_e)});return g.set("line-skin",qe(1)),g.set("line-linea",qe(_n)),{update:fe,MID:v,end:M=>P+p*M.extend,ureter:de,bladder:Ie,skinMat:Y,wallMat:ae,drape:Q,skin:O,teats:se}}const ps=()=>new _t({color:13226712,metalness:.95,roughness:.28});function hs(){const i=new Zt,e=ps();for(const n of[1,-1]){i.add(new ke(e,24,8,ct(.014,.022,.026,.02,.018,.018)).update(Oe([x(-.12,n*.012,0),x(.12,n*.02,0),x(.3,-n*.004,0),x(.62,-n*.07,0),x(.92,-n*.09,0)])));const s=new it(new Ni(.075,.017,8,20),e);s.position.set(1,-n*.1,0),i.add(s)}const t=new it(new Zs(.036,.036,.05,14),e);return t.rotation.x=Math.PI/2,t.position.x=.3,i.add(t),i}function Nv(){const i=new Zt,e=ps(),t=new pu;t.moveTo(0,0),t.quadraticCurveTo(.075,.06,.06,.26),t.lineTo(0,.28),t.lineTo(0,0);const n=new it(new gl(t,{depth:.008,bevelEnabled:!1}),e);i.add(n);const s=new it(new An(.075,1,.03),e);return s.position.set(.03,.76,.004),i.add(s),i}function Uv(){const i=new Zt,e=ps();for(const t of[1,-1]){i.add(new ke(e,22,8,ct(.006,.024,.026,.018,.018)).update(Oe([x(t*.03,0,0),x(t*.02,.28,0),x(-t*.01,.45,0),x(-t*.07,.75,0),x(-t*.09,.98,0)])));const n=new it(new Ni(.08,.017,8,20),e);n.position.set(-t*.1,1.07,0),i.add(n)}return i}function Fv(){const i=new Zt,e=ps();i.add(new ke(e,40,8,qs(.017,.03)).update(Oe([x(.1,.1,0),x(.085,.02,0),x(.03,0,0),x(0,.06,0),x(0,.5,0),x(0,1.2,0)])));const t=new it(new Zs(.035,.035,.42,12),e);return t.position.y=1.4,i.add(t),i}function Ov(){const i=new Zt,e=new _t({color:15331056,roughness:.45});i.add(new ke(e,30,14,n=>qs(.085,.07)(Math.min(n,.5))*(1+.1*Math.sin(n*9))).update(Oe([x(0,0,0),x(.02,.25,0),x(.12,.5,0),x(.35,.72,0)])));const t=new it(new zt(.24,20,14),e);t.scale.set(1.15,.75,.95),t.position.set(.52,.86,0),i.add(t);for(const n of[-.14,0,.14])i.add(new ke(e,16,10,qs(.075,.2)).update(Oe([x(.42,.75,n),x(.3,.62,n*1.2),x(.42,.56,n*1.2)])));return i}function kv(){const i=new Zt,e=ps();for(const t of[1,-1])i.add(new ke(e,20,8,ct(.008,.016,.026,.026,.018)).update(Oe([x(t*.012,0,0),x(t*.035,.3,0),x(t*.075,.7,0),x(t*.03,1.15,0),x(0,1.3,0)])));return i}function Bv(){const i=new Zt,e=new it(new Ni(.12,.009,8,24,Math.PI),ps());return e.rotation.z=Math.PI,e.position.set(.12,.12,0),i.add(e),i.add(new ke(new _t({color:5914544,roughness:.5}),40,6,()=>.007).update(Oe([x(.24,.12,0),x(.3,.4,.05),x(.2,.65,0),x(.38,1,0)]))),i}function jo(){const i=new Zt,e=new _t({color:5914544,roughness:.45});for(const n of[-.12,.12]){const s=new it(new Ni(1,.17,8,28),e);s.rotation.x=Math.PI/2,s.position.y=n,i.add(s)}const t=new it(new zt(.36,10,8),e);t.position.z=1.15,i.add(t);for(const n of[1,-1])i.add(new ke(e,10,6,()=>.13).update(Oe([x(0,0,1.15),x(n*.6,.3,1.7),x(n*1,.1,2.3)])));return i}const Si=[1.06,1.42],qt=1.24,oi={L:1.72,R:1.66},En={c1:.6,ligB:.665,c2:.73,cut:.8,c3:.87},eo=i=>Math.exp(-(i**4));function zv(){const i=pa(),{root:e,pick:t,parts:n,add:s,touchArea:r,mottled:a,flesh:o,red:l,blue:c,lens:h,at:u,paths:m,holdOn:f,tie:_}=i,S=Ml(i,{species:"dog",male:!0,cut:[-.25,.4]}),d=I=>new ht(I),g=d(15186084),E=d(11565672);h.window.set(0,0,0,0);const R=s("skin",new Jo(new _t({vertexColors:!0,roughness:.75,map:a,bumpMap:a,bumpScale:.7,side:Dt}),120,80,[.5,2.16],[-.5,.5],(I,se)=>{const Ae=Math.max(...$t.map(ie=>eo(Math.hypot((se-Ot[ie]*.13)/.2,(I-oi[ie])/.25))));return g.clone().lerp(E,Ae*.8)})),T={L:1,R:1};let P={x:0,z:qt,h:0};const v=(I,se)=>{const Ae=Math.min(1,Math.min(I-.5,2.16-I,.5-Math.abs(se))/.06);let ie=lt(se,I)+.004;const be=1/(1+Math.exp((.74-I)*60));let $=.115*Math.exp(-((se/.105)**2))*be+.03*Math.exp(-((se/.09)**2))*Math.exp(-(((I-.8)/.06)**2));for(const Z of $t)$=Math.max($,Ce(.1,.27,T[Z])*eo(Math.hypot((se-Ot[Z]*.13)/.185,(I-oi[Z])/.24)));$=Math.max($,P.h*eo(Math.hypot((se-P.x)/.17,(I-P.z)/.22)));for(const Z of $t){const ye=Math.min(1,Math.max(0,(I-1.14)/.4)),xe=(se-Ot[Z]*Ce(.3,.15,ye))/.1;I>1&&I<1.75&&($=Math.max($,.065*Math.exp(-(xe**2))*Math.min(1,(I-1)/.12)))}return ie+=$*Ae,x(se,ie,I)},p=I=>new _t({color:I,roughness:.5,side:Dt,map:a}),b=s(null,new Fn(p(15179918),60,2)),D=s("fascia",new Fn(p(15785938),60,2)),C=(I,se)=>x(0,lt(0,I)+se,I);s("penis",new ke(o(14256774,.4),60,14,ct(.05,.06,.06,.062,.07,.055,.02))).update(Oe([x(0,0,2.3),x(0,.22,2.2),C(1.9,-.01),C(1.6,.03),C(1.2,.03),C(.95,.035),C(.76,.04)]));const N=Oe([x(0,.02,2),x(0,-.08,2.35),x(0,.02,2.42),x(0,.26,2.28),C(1.95,.045),C(1.6,.088),C(1.2,.088),C(.95,.09),C(.77,.06)]);s("urethra",new ke(o(15915424,.35,null),80,9,()=>.018),!1).update(N),r("urethra",new ke(o(16777215),50,7,()=>.045)),t[t.length-1].mesh.update(N);const H=s("prostate",new it(new zt(1,26,18),o(13209468)));H.scale.set(.13,.1,.12),H.position.set(0,.08,1.95);const U={L:x(.3,.45,1.14),R:x(-.3,.45,1.14)};for(const I of $t){const se=Ot[I],Ae=U[I];s("testicularArtery",new ke(o(l,.35,null),50,7,()=>.015)).update(Oe([x(se*.05,-.6,-.06),x(se*.2,-.46,.35),x(se*.34,-.15,.8),x(se*.36,.2,1.05),Ae])),s("testicularArtery",new ke(o(c,.35,null),50,7,()=>.02)).update(Oe([I==="L"?x(.2,-.52,-.4):x(-.09,-.58,0),x(se*.24,-.46,.35),x(se*.38,-.15,.8),x(se*.39,.2,1.05),Ae])),s(`ductus${I}`,new ke(o(16051424,.4,null),50,7,()=>.017)).update(Oe([Ae,x(se*.36,.18,1.2),x(se*.33,0,1.45),x(se*.16,.1,1.72),x(se*.05,.14,1.88)]))}const W=()=>o(15984351,.35,a,{transparent:!0,opacity:.42,depthWrite:!1}),q=I=>({tunic:s(`cord${I}`,new ke(W(),50,12,ct(.045,.05,.048,.05)),!1),art:s(`cord${I}`,new ke(o(l,.35,null),70,7,()=>.013),!1),vein:s(`cord${I}`,new ke(o(c,.35,null),90,7,()=>.015),!1),duct:s(`cord${I}`,new ke(o(16051424,.4,null),50,7,()=>.013),!1),crem:s(`cremaster${I}`,new ke(o(11553346,.5),50,7,ct(.02,.022,.016)),!1)}),le=I=>{const se=s(`testis${I}`,new it(new zt(1,34,24),o(15917016,.28))),Ae=s(`testis${I}`,new it(new zt(1,30,20),W())),ie=s(`epididymis${I}`,new ke(o(15319208,.4),30,9,ct(.036,.024,.024,.04))),be={k:I,s:Ot[I],testis:se,coat:Ae,epi:ie,stump:q(I),end:q(I),fat:s(null,new ke(o(15781774,.6),40,12,ct(.03,.058,.052,.06,.04),3)),band:s(null,new Fn(new _t({color:15981007,roughness:.6,transparent:!0,opacity:.75,side:Dt,map:a}),10,8)),touch:r(`cord${I}`,new ke(o(16777215),30,8,()=>.075)),clamps:[0,1,2].map(()=>{const $=hs();return $.scale.setScalar(.8),e.add($),$}),ligs:[0,1].map(()=>{const $=jo();return e.add($),$})};return Ae.renderOrder=be.stump.tunic.renderOrder=be.end.tunic.renderOrder=2,be},Y={L:le("L"),R:le("R")},ae=new _t({color:5914544,roughness:.5}),te=Array.from({length:6},(I,se)=>{const Ae=s(null,new ke(ae,12,6,()=>.008));return Ae.userData.z=Ce(Si[0]+.05,Si[1]-.05,se/5),Ae});let O=null;const he=(I,se,Ae,ie)=>{const be=[];for(let $=0;$<=36;$++){const Z=$/36,ye=Z*Ae*Math.PI*2+ie;be.push(I.getPoint(Z).add(x(Math.cos(ye)*se,Math.sin(ye)*se*.5,Math.sin(ye)*se)))}return Oe(be)},Q=(I,se)=>Oe(I.getPoints(10).map(Ae=>Ae.add(se))),Fe=(I,se,Ae,ie,be,$)=>{for(const Z of Object.values(I))Z.visible=$;$&&(I.tunic.update(se,Ae,ie),I.art.update(he(se,.012,2,0),Ae,ie),I.vein.update(he(se,.024,9,2),Ae,ie),I.duct.update(Q(se,x(-be*.03,0,.014)),Ae,ie),I.crem.update(Q(se,x(be*.052,.01,0)),Ae,ie))};function G(I){O=I,S.update(I),R.ghost.value=I.ghostSkin;const se=R.material;ra(se,I.ghostSkin),se.depthWrite=I.ghostSkin<.5,R.renderOrder=I.ghostSkin>.01?7:0;const Ae=(Si[1]-Si[0])*I.cutS;R.holes[0].set(Si[0]+Ae/2,I.cutS>.01?Ae/2:0,.01+.12*I.openS,0),P={x:0,z:qt,h:0};const ie={L:x(0,0,0),R:x(0,0,0)};for(const Z of $t){const ye=Ot[Z],xe=I[`push${Z}`],K=I[`out${Z}`],ve=I[`strip${Z}`],j=I[`cut${Z}`],X=x(ye*.13,lt(.13,oi[Z])+.12,oi[Z]),de=x(0,lt(0,qt)+.17,qt),Ve=x(ye*.3,Ce(1.22,1.5,ve),qt+.04),Ue=dt(dt(X,de,xe),Ve,K).add(x(0,j*.9,j*1.4));ie[Z].copy(Ue),T[Z]=Math.max(0,1-Math.max(xe,K)),xe>0&&K<1&&(P={x:0,z:Ce(oi[Z],qt,xe),h:.31*xe*(1-K)})}R.update(v),h.skin.set(1.33,.78,.45,1);const be=I.cutS>.01;if(b.visible=D.visible=be,be){const Z=ye=>{const[xe,K]=R.edge(0,ye);return v(xe,K)};b.update(Z,ye=>Z(ye).add(x(0,-.035,0)),x(0,0,0)),D.update(ye=>Z(ye).add(x(0,-.035,0)),ye=>{const xe=Z(ye);return x(xe.x*.94,lt(0,xe.z)+0,xe.z)},x(0,0,0))}te.forEach((Z,ye)=>{const xe=Z.userData.z,K=Math.max(.03,R.wide(0,xe));if(Z.visible=I.sutF>(ye+.5)/6&&I.openS>.02,Z.visible){const ve=v(xe,K).y,j=lt(0,xe)+.13;Z.update(Oe([x(-K-.01,ve-.03,xe),x(-K*.5,j,xe),x(K*.5,j,xe),x(K+.01,ve-.03,xe)]))}});for(const Z of $t){const ye=Y[Z],{s:xe}=ye,K=I[`push${Z}`],ve=I[`out${Z}`],j=I[`strip${Z}`],X=I[`cut${Z}`],de=I[`drop${Z}`],Ve=ie[Z],Ue=U[Z],Ze=X<.97,ge=ve*(1-de),we=[x(xe*.36,.28,1.1),Ue],L=Oe([...we,x(xe*.24,lt(.24,1.35)-.035-.03*K,1.34),dt(x(xe*.17,lt(.17,1.5)+.02,1.5),x(xe*.08,lt(0,1.3)+.06,1.38),K),Ve.clone().add(x(0,0,Ce(-.14,.13,K)))]),Qe=x(xe*.3,Ce(1.22,1.5,j)-.13,qt+.04),V=Oe([...we,x(xe*.1,lt(0,qt)+.03,qt),dt(x(xe*.1,lt(0,qt)+.1,qt),Qe,.45),Qe]),Ie=Oe([...we,x(xe*.24,lt(.24,1.3)-.05,1.28),x(xe*.18,lt(.18,1.34)-.045,1.36),x(xe*.15,lt(.15,1.4)-.04,1.42)]),ue=Oe(L.points.map((Ee,Pe)=>dt(dt(Ee,V.points[Pe],ve),Ie.points[Pe],de)));Fe(ye.stump,ue,0,X>0?En.cut-.012:1,xe,!0),ye.stump.crem.visible=I.ghostSkin>.5||ve>.3;const st=x(0,X*.9,X*1.4),We=Oe(ue.points.map(Ee=>Ee.clone().add(st))),Be=X>0&&Ze;Fe(ye.end,We,En.cut+.012,1,xe,Be),ye.touch.update(ue,.45,X>0?En.cut:.95),ye.fat.visible=I[`out${Z}`]>.1&&j<.98&&X===0,ye.fat.visible&&ye.fat.update(ue,Ce(.4,.45,j),Ce(.96,.5,j));const A=x(.095,.095,.145);ye.testis.visible=ye.coat.visible=ye.epi.visible=Ze,ye.testis.position.copy(Ve),ye.testis.scale.copy(A),ye.testis.rotation.set(ge*1.25,0,0),ye.coat.position.copy(Ve),ye.coat.scale.copy(A).multiplyScalar(1.13),ye.coat.rotation.copy(ye.testis.rotation);const y=ye.testis.rotation,z=(Ee,Pe,re)=>x(Ee,Pe,re).applyEuler(y).add(Ve);if(ye.epi.update(Oe([z(-xe*.05,-.07,-.12),z(-xe*.075,-.07,-.02),z(-xe*.07,-.065,.08),z(-xe*.02,-.03,.15)])),ye.band.visible=ve>.05&&j<.95&&Ze,ye.band.material.opacity=.75*(1-j),ye.band.visible){const Ee=z(0,.02,.15),Pe=x(xe*.1,lt(.1,1.42)+.08,1.4);ye.band.update(re=>Ee.clone().add(x((re-.5)*.1,0,0)),re=>Pe.clone().add(x((re-.5)*.2,0,0)),x(0,0,.03))}const me=x(xe,.12,.3),pe=Ee=>I[`${Ee}${Z}`];f(ye.clamps[0],ue,En.c1,me,pe("c1")),f(ye.clamps[1],ue,En.c2,me,pe("c2")),f(ye.clamps[2],X>0?We:ue,En.c3,me,Ze?pe("c3"):0),_(ye.ligs[0],ue,En.c1,.052,pe("ligA")),_(ye.ligs[1],ue,En.ligB,.052,pe("ligB")),u.set(`testis${Z}`,Ve.clone().add(x(0,.05,0))),u.set(`epididymis${Z}`,z(-xe*.03,-.04,.14)),u.set(`cord${Z}`,ue.getPoint(.65)),u.set(`cremaster${Z}`,ue.getPoint(.7).add(x(xe*.05,.01,0)));for(const Ee of["c1","c2","c3","ligB","cut"])u.set(`site-${Ee}${Z}`,ue.getPoint(En[Ee]));u.set(`site-edge${Z}`,ue.getPoint(En.cut-.03)),u.set(`site-knot${Z}`,ue.getPoint(En.ligB).add(x(0,0,.09))),u.set(`ductus${Z}`,x(xe*.33,0,1.45)),m.set(`strip${Z}`,Array.from({length:12},(Ee,Pe)=>ue.getPoint(Ce(.92,.56,Pe/11)).add(x(0,0,.06))))}const $=Math.max(.02,R.wide(0,qt));u.set("site-fascia",v(qt,$).add(x(0,-.045,0))),u.set("site-urethra",C(qt,.1)),u.set("wound",x(0,lt(0,qt)+.12,qt)),m.set("line-skin",Array.from({length:12},(Z,ye)=>v(Ce(Si[0],Si[1],ye/11),0).add(x(0,.008,0)))),u.set("urethra",I.openS>.2?C(qt-.09,.1):C(1.5,.1)),u.set("site-front",v(qt,0).add(x(0,.01,0))),u.set("site-scrotum",v(oi.L,.13).add(x(0,.01,0))),u.set("site-prepuce",v(.86,0).add(x(0,.01,0))),u.set("scrotum",v(oi.R+.1,-.2)),u.set("fascia",u.get("site-fascia"))}for(const[I,se]of Object.entries({penis:C(1,.06),prostate:x(0,.16,1.95),testicularArtery:x(.34,-.15,.8),prepuce:x(0,lt(0,.76)+.08,.76),ring:U.R.clone(),skin:x(.4,lt(.4,.8),.8)}))u.set(I,se);return{root:e,pick:t,parts:n,update:G,anchor:I=>u.get(I)??null,path:I=>m.get(I)??null,inWound:(I,se)=>I==="skin"&&!!O&&se.y>0&&R.inHole(se.z,se.x),nameAt:(I,se)=>I!=="skin"||se.y<0?I:$t.some(Ae=>Math.hypot((se.x-Ot[Ae]*.13)/.2,(se.z-oi[Ae])/.25)<.95)?"scrotum":Math.abs(se.x)<.11&&se.z>.7&&se.z<1?"prepuce":I}}const Xn=[{k:"L",t:.8},{k:"R",t:.68},{k:"L",t:.52},{k:"R",t:.33},{k:"L",t:.25}],tn={a:.1,b:.74,mid:.42},Rs={near:.1,c1:.32,cut:.44,c2:.56};function Vv(i){const e=pa(),t=i==="cat",{root:n,pick:s,parts:r,add:a,mottled:o,gutTex:l,foldTex:c,cloth:h,flesh:u,fold:m,red:f,blue:_,lens:S,at:d,paths:g,holdOn:E,half:R}=e,T=Ml(e,{species:i,cut:[-.34,.98],more:.2,open:[.42,.38]}),{MID:P}=T,v=u(14255484,.34,l,{transparent:!0});let p=Xn.map($=>$.t),b=Xn.map(()=>1),D=.075;const C=$=>Z=>{let ye=D*Math.min(1,.45+Z*4);return Xn.forEach((xe,K)=>{xe.k===$&&(ye+=b[K]*.125*Math.exp(-(((Z-p[K])/.085)**4)))}),ye},N=$=>({k:$,s:Ot[$],horn:a(`horn${$}`,new ke(v,150,22,C($),7)),art:a("uterineArtery",new ke(u(f,.35,null),70,7,()=>.016)),ovary:a(`ovary${$}`,new it(new zt(.085,22,16),u(15980996,.4))),ped:a(`pedicle${$}`,new ke(u(15251872,.45),24,9,()=>.032)),pedV:a(`pedicle${$}`,new ke(u(_,.35,null),24,7,()=>.024)),sheet:a("broad",new Fn(m(c),30,7)),curve:Oe([x(0,0,0),x(0,1,0)])}),H={L:N("L"),R:N("R")},U=a("uterus",new ke(v,40,26,()=>Ce(.1,.135,(D-.05)/.025),2)),W=a("cervix",new it(new zt(.125,22,16),u(13596274,.4))),q=a("vagina",new ke(u(13929352),26,14,ct(.1,.11,.11,.09))),le=[1,-1].map($=>({s:$,m:a("uterineArtery",new ke(u(f,.35,null),30,7,()=>.02))}));let Y=Oe([x(0,0,1),x(0,0,1.5)]);const ae=($,Z,ye=0)=>{const xe=Y.getPoint($),K=Y.getTangent($),ve=x(0,-K.z,K.y);ve.y<0&&ve.negate(),ve.normalize();const j=Ce(.1,.135,(D-.05)/.025)+ye;return xe.addScaledVector(ve,Math.cos(Z)*j).add(x(Math.sin(Z)*j,0,0))},te=a("uterusWound",new Fn(new _t({color:7151394,roughness:.35,side:Dt,map:o}),30,10)),O=a("uterusWound",new ke(u(15771548,.35),90,9,()=>.017)),he=new _t({color:5914544,roughness:.5}),Q=Array.from({length:11},($,Z)=>{const ye=a(null,new ke(he,10,6,()=>.0085));return ye.userData.a=Ce(tn.a+.02,tn.b-.02,Z/10),ye}),Fe=t?[10129798,12757128,8221803,11774881,13351064]:[12159580,8020560,13674616,10122832,9072214],G=$=>{const Z=new Zt,ye=new _t({color:Fe[$],roughness:.35,map:o}),xe=new _t({color:14260880,roughness:.4}),K=(Ue,Ze,ge,we,L,Qe,V=ye)=>{const Ie=new it(new zt(1,20,14),V);return Ie.position.set(Ue,Ze,ge),Ie.scale.set(we,L,Qe),Z.add(Ie),Ie};K(0,0,-.03,.082,.085,.135),K(0,.005,.135,.066,.064,.07),K(0,-.012,t?.19:.2,.034,.03,t?.03:.042),K(0,-.004,t?.222:.243,.012,.009,.008,xe);for(const Ue of[1,-1]){K(Ue*.056,.022,.115,.02,.026,.032);for(const[Ze,ge]of[[.05,1],[-.11,1]])Z.add(new ke(ye,12,8,ct(.026,.02,.018)).update(Oe([x(Ue*.05,-.03,Ze),x(Ue*.075,-.085*ge,Ze+.02),x(Ue*.055,-.105,Ze+.055)])))}Z.add(new ke(ye,12,7,ct(.02,.012,.006)).update(Oe([x(0,.02,-.15),x(.02,-.03,-.2),x(.05,-.09,-.19)])));const ve=new it(new zt(1,26,18),u(14673618,.15,null,{transparent:!0,opacity:.38,depthWrite:!1}));ve.scale.set(.135,.135,.25),ve.position.z=.025,ve.renderOrder=3,Z.add(ve),Z.traverse(Ue=>{Ue!==Z&&(r.set("fetus",[...r.get("fetus")??[],Ue]),s.push({id:"fetus",mesh:Ue}))}),n.add(Z);const j=a("placenta",new ke(u(7285292,.55),14,20,Hv(.172))),X=a("umbilical",new ke(u(12159634,.35,null),40,8,()=>.021)),de=a("umbilical",new ke(u(12159634,.35,null),30,8,()=>.021)),Ve=a("placenta",new it(new zt(1,26,14),u(8006704,.4)));return Ve.scale.set(.15,.035,.12),{i:$,k:Xn[$].k,t:Xn[$].t,g:Z,sac:ve,band:j,cord:X,rest:de,disc:Ve}},I=Xn.map(($,Z)=>G(Z)),se=[0,1].map(()=>{const $=hs();return $.scale.setScalar(.62),n.add($),$}),Ae=a("swabs",new Fn(new _t({color:16054262,roughness:.95,map:h,side:Dt}),60,12,6,3));let ie=null;function be($){ie=$,T.update($);const Z=$.hornsOut;D=Ce(.075,.05,$.shrink);const ye=$.ghostU>.02;v.opacity=Ce(1,.42,$.ghostU),v.depthWrite=$.ghostU<.5,v.transparent=!0,I.forEach((ge,we)=>{const L=$[`b${we}`];p[we]=Ce(ge.t,1,Math.min(1,L)),b[we]=L<1?1:Math.max(0,1-(L-1)*3)});const xe=dt(x(0,Ce(.26,.12,$.shrink),1.08),x(0,1,.5),Z),K=dt(x(0,0,1.52),x(0,.42,1.12),Z);Y=Oe([xe,dt(xe,K,.5).add(x(0,.06*Z,.06*Z)),K]),U.update(Y),W.position.copy(K),q.update(Oe([K,x(0,Ce(-.03,.08,Z),1.8),x(0,-.12,2.1),x(0,-.1,2.5)]));for(const{s:ge,m:we}of le)we.update(Oe([ae(.02,ge*1.5,.012),ae(.4,ge*1.5,.012),ae(.8,ge*1.5,.012),K.clone().add(x(ge*.13,-.02,.05)),x(ge*.2,-.16,1.95)]));for(const ge of $t){const we=H[ge],{s:L}=we,Qe=Ti[ge]+.42,V=$.shrink,Ie=[x(L*.47,-.26,Qe),x(L*Ce(.57,.54,V),Ce(.1,-.12,V),Qe-.26+.2*V),x(L*Ce(.38,.5,V),Ce(.38,.05,V),Qe+.12),x(L*Ce(.27,.45,V),Ce(.34,.05,V),.5),x(L*.23,Ce(.3,.16,V),.82),xe],ue=[x(L*.36,.78,-.12),x(L*Ce(.72,.6,V),Ce(1.05,.98,V),-.42),x(L*Ce(1.12,.86,V),Ce(.95,.96,V),-.12),x(L*Ce(1,.78,V),1,.36),x(L*.45,1.06,.56),xe];we.curve=Oe(Ie.map((Be,A)=>dt(Be,ue[A],Z))),we.horn.update(we.curve),we.art.update(Oe(we.curve.getPoints(18).map((Be,A)=>Be.add(x(-L*(C(ge)(A/18)*.75),-C(ge)(A/18)*.72,0)))));const st=we.curve.getPoint(0);we.ovary.position.copy(st).add(x(0,0,-.06)),we.ovary.scale.set(.85,.8,1.3);const We=Oe([x(L*.07,-.58,Qe-.3),x(L*.22,Ce(-.46,.1,Z),Qe-.12),st]);we.ped.update(We),we.pedV.update(Oe(We.getPoints(8).map(Be=>Be.add(x(.035,0,.03))))),we.sheet.visible=$.broad>.03&&Z<.5,we.sheet.material.opacity=.6*$.broad,we.sheet.visible&&we.sheet.update(Be=>we.curve.getPoint(Be),Be=>x(L*Ce(.62,.3,Be*Be),Ce(-.46,-.38,Be),Ce(Qe,1.55,Be)),x(L*.03,-.05,0)),d.set(`horn${ge}`,we.curve.getPoint(.42).add(x(0,.12,0))),d.set(`ovary${ge}`,we.ovary.position.clone()),d.set(`pedicle${ge}`,We.getPoint(.4))}const ve=$.incOpen,j=Ce(tn.a,tn.b,$.incU),X=ge=>{const we=(ge-(tn.a+j)/2)/Math.max(.001,(j-tn.a)/2);return .008+.85*ve*Math.max(0,1-we*we)};if(te.visible=O.visible=$.incU>.02,te.visible){te.update(we=>{const L=Ce(tn.a,j,we);return ae(L,-X(L),.012)},we=>{const L=Ce(tn.a,j,we);return ae(L,X(L),.012)},x(0,0,0));const ge=[];for(let we=0;we<=48;we++){const L=we/48*Math.PI*2,Qe=(tn.a+j)/2-Math.cos(L)*(j-tn.a)/2;ge.push(ae(Qe,Math.sin(L)>=0?X(Qe):-X(Qe),.014))}O.update(Oe(ge))}Q.forEach((ge,we)=>{const L=ge.userData.a;if(ge.visible=$.sutU>(we+.5)/Q.length,ge.visible){const Qe=X(L)+.3;ge.update(Oe([ae(L-.02,-Qe,.002),ae(L,-Qe*.4,.026),ae(L,Qe*.4,.026),ae(L+.02,Qe,.002)]))}});const de=ae(tn.mid,0,0),Ve=x(.16,1.72,1.12);if(I.forEach((ge,we)=>{const L=$[`b${we}`],Qe=H[ge.k].curve,V=ge.g,Ie=Ot[ge.k];if(V.visible=L<2.97&&(ye||L>.9||$.incOpen>.3),L<1){const Te=Math.min(.995,p[we]);V.position.copy(Qe.getPoint(Te)),V.up.set(0,1,0),V.lookAt(V.position.clone().add(Qe.getTangent(Te)))}else if(L<2){const Te=L-1,qe=Qe.getPoint(.995);V.position.copy(Te<.4?dt(qe,Y.getPoint(tn.mid),Te/.4):dt(Y.getPoint(tn.mid),Ve,(Te-.4)/.6)),V.lookAt(V.position.clone().add(dt(x(-Ie*.6,-.1,.5),x(.75,.25,.5),Te)))}else V.position.copy(dt(Ve,x(1.9,1.7,2),L-2)),V.lookAt(V.position.clone().add(x(.75,.25,.5)));const ue=we===0?$.sac:L>1.6?0:1;ge.sac.visible=ue>.05,ge.sac.scale.set(.135,.135,.25).multiplyScalar(Ce(1.15,1,ue)),ge.sac.material.opacity=.38*ue;const st=we===0?$.placenta:$.placentas,We=we===0?$.placentaGone:$.placentas>.97?1:0,Be=we===0?$.cordCut:L>2.05?1:0,A=H[ge.k].curve,y=ge.t;ge.band.visible=ye&&st<.1,ge.band.visible&&ge.band.update(A,Math.max(0,y-.045),Math.min(1,y+.045));const z=V.localToWorld(x(0,-.085,-.03)),me=Oe([z,dt(z,de,.45).add(x(-.06,-.12,.1)),de.clone().add(x(0,.02,.02)),de.clone().add(x(Ie*.03,-.09,-.04))]),pe=L>1.55&&we===0;ge.cord.visible=L>1.55&&V.visible,ge.cord.visible&&ge.cord.update(me,0,Be>.5?Rs.cut-.02:1);const Ee=Oe([me.getPoint(Rs.cut+.02),me.getPoint(.7),me.getPoint(1)]),Pe=we===0&&Be>.5&&We<.5&&L>1.55,re=Oe([de.clone().add(x(.02,.32,.2)),de.clone().add(x(.05,.16,.1)),de.clone().add(x(0,-.06,0))]),fe=x(.05,.42,.35).multiplyScalar(st);if(ge.rest.visible=Pe,Pe&&ge.rest.update(Oe((L<2.05?Ee:re).points.map(Te=>Te.clone().add(fe)))),ge.disc.visible=we===0&&st>.12&&We<.5,ge.disc.visible&&(ge.disc.position.copy(de).add(x(.02,Ce(-.1,.3,st),Ce(0,.28,st))),ge.disc.rotation.set(.5,0,.3)),we===0){d.set("fetus",V.position.clone().add(x(0,.06,0))),d.set("site-face",V.localToWorld(x(0,.03,.2))),d.set("site-tail",V.localToWorld(x(0,.02,-.16)));for(const Te of["near","c1","cut","c2"])d.set(`site-cord-${Te}`,me.getPoint(Rs[Te]));d.set("umbilical",ge.rest.visible&&L>2.05?re.getPoint(.4).add(fe):me.getPoint(.6)),d.set("placenta",ge.disc.visible?ge.disc.position.clone():A.getPoint(y).add(x(0,.16,0))),E(se[0],me,Rs.c1,x(1,.1,.5),pe?$.cord1:0),E(se[1],me,Rs.c2,x(1,.1,.5),pe?$.cord2:0)}}),Ae.visible=$.swabs>.05,Ae.visible){const ge=S.skin;Ae.update(we=>{const L=we*Math.PI*2,Qe=ge.x-Math.cos(L)*ge.y*.98,V=Math.sign(Math.sin(L)||1)*R(ge,Qe);return x(V,lt(V,Qe)+.05,Qe)},we=>{const L=we*Math.PI*2,Qe=ge.x-Math.cos(L)*(ge.y+.3),V=Math.sin(L)*.82;return x(V,lt(Math.min(.8,Math.abs(V)),Qe,1.06)+.055+.012*Math.sin(L*9),Qe)},x(0,.05*$.swabs,0))}d.set("swabs",x(-.5,lt(.5,P+.3)+.06,P+.45)),d.set("uterus",ae(.55,.5)),d.set("cervix",K.clone().add(x(0,.1,0))),d.set("uterineArtery",ae(.4,1.5,.015)),d.set("site-ventral",ae(tn.mid,0,.01)),d.set("site-artery",ae(.4,1.25,.012));const Ue=H.L.curve,Ze=Xn[0].t;d.set("site-over",H.R.curve.getPoint(Xn[1].t).add(x(0,.2,0))),d.set("site-behind",Ue.getPoint(Ze-.13).add(x(0,.12,0))),d.set("site-ahead",Ue.getPoint(Math.min(.98,Ze+.13)).add(x(0,.12,0))),d.set("site-left",Ue.getPoint(Xn[4].t).add(x(0,.13,0))),d.set("uterusWound",d.get("site-ventral")),d.set("broad",dt(H.L.curve.getPoint(.3),x(.6,-.4,.3),.5)),g.set("line-uterus",Array.from({length:12},(ge,we)=>ae(Ce(tn.a,tn.b,we/11),0,.012)))}return d.set("vagina",x(0,-.05,2)),{root:n,pick:s,parts:r,update:be,anchor:$=>d.get($)??null,path:$=>g.get($)??null,inWound:($,Z)=>!!ie&&Z.y>-.1&&Math.abs(Z.x)<R(S[$],Z.z)&&S[$].w>.5}}const Hv=i=>e=>i*(.94+.06*Math.sin(e*Math.PI)),Bt=.24,Ut=.02,Cs={len:.36,wide:.13},Dn={clamp:.62,cut:.8,knot:.68},Dr=i=>Math.exp(-(i**4));function Gv(){const i=pa(),{root:e,pick:t,parts:n,add:s,touchArea:r,mottled:a,flesh:o,red:l,blue:c,at:h,paths:u,holdOn:m}=i,f=O=>new ht(O),_=f(8747888),S=f(4866877),d=f(12168865),g=f(14263443),E=(O,he)=>{const Q=Math.min(1,(he/1.02)**2+((O+.02)/1.02)**2);return .55+1.7*Math.sqrt(1-Q)},R={L:1,R:1},T={L:0,R:0},P=(O,he)=>{const Q=Math.hypot(he/1.02,(O+.02)/1.02);if(Q>=1)return x(he/Q,(O+.02)/Q-.02,.55);let Fe=0;for(const I of $t)Fe=Math.max(Fe,Ce(.1,.41+.05*T[I],R[I])*Dr(Math.hypot((he-Ot[I]*Bt)/Ce(.235,.2,T[I]),(O-Ut)/Ce(.3,.26,T[I]))));Fe=Math.max(Fe,.17*Dr(Math.hypot(he/.13,(O-.5)/.17)));const G=Math.hypot(he,O+.5);return Fe+=.05*Math.exp(-(((G-.085)/.045)**2))-.08*Math.exp(-((G/.05)**2)),x(he,O,E(O,he)+Fe)},v=s("skin",new Jo(new _t({vertexColors:!0,roughness:.82,map:a,bumpMap:a,bumpScale:.9,side:Dt}),130,130,[-1.04,1],[-1.02,1.02],(O,he)=>{const Q=Math.max(...$t.map(I=>Dr(Math.hypot((he-Ot[I]*Bt)/.27,(O-Ut)/.33)))),Fe=Math.exp(-((Math.hypot(he,O+.5)/.12)**2)),G=Dr(Math.hypot(he/.1,(O-.55)/.1));return _.clone().lerp(S,.55*Math.max(0,Math.sin(Math.hypot(he,O)*13)-.3)).lerp(d,Math.max(0,.5-Math.hypot(he,O)*.5)).lerp(g,Math.max(Q*.9,Fe,G*.8))})),p=s(null,new Jo(new _t({color:13203308,roughness:.45,map:a,side:Dt}),40,40,[-.5,.5],[-.6,.6]),!1);p.update((O,he)=>x(he,O,E(O,he)-.05));const b=new Zt;e.add(b);const D=(O,...he)=>b.add(new ke(new _t({color:_,roughness:.88,map:a}),40,22,Q=>O(Q)*Math.min(1,Math.sqrt(Math.max(0,(1-Q)/.06))),3).update(Oe(he.map(Q=>x(...Q)))));D(ct(.98,1.05,1.12,1.15,1,.7),[0,0,.62],[0,0,.1],[0,.02,-.8],[0,.05,-2.2],[0,0,-3.6],[0,-.1,-4.6]);for(const O of[1,-1])D(ct(.5,.5,.34,.2,.17,.2),[O*.72,.05,1],[O*1.15,.45,1.25],[O*1.6,.95,1],[O*1.85,1.35,.35],[O*1.95,1.7,-.3]);D(ct(.2,.17,.15,.13,.08),[0,-.85,1.35],[0,-1.05,1.9],[.1,-1.12,2.7],[.5,-1.13,3.4],[1.2,-1.13,3.6]);const C=new it(new An(6,.1,11),new _t({color:7307142,metalness:.6,roughness:.5}));C.position.set(0,-1.32,-.6),e.add(C);const N={L:x(.42,.82,.55),R:x(-.42,.82,.55)};s("penis",new ke(o(14256774,.4),40,14,ct(.075,.08,.085,.07,.02))).update(Oe([x(0,.02,1.15),x(0,.18,1.6),x(0,.36,1.95),x(0,.47,2.12),x(0,.52,2.24)]));const H=Oe([x(0,.1,.4),x(0,-.02,.95),x(0,.12,1.55),x(0,.29,1.98),x(0,.47,2.2)]);s("urethra",new ke(o(15915424,.35,null),50,9,()=>.026),!1).update(H),r("urethra",new ke(o(16777215),30,7,()=>.05)).update(H),s("rectum",new ke(o(13606290,.45),40,16,ct(.14,.13,.13,.09))).update(Oe([x(0,-.5,.2),x(0,-.5,1),x(0,-.52,1.7),x(0,-.5,2)]));const U=new _t({color:15722191,roughness:.7}),W=[];for(const O of[1,-1])W.push(s("pelvis",new ke(U,30,12,ct(.09,.1,.12,.09)).update(Oe([x(O*.02,.32,.6),x(O*.05,.3,1.2),x(O*.38,.05,1.55),x(O*.62,-.25,1.3)])))),W.push(s("pelvis",new ke(U,30,12,ct(.09,.1,.09)).update(Oe([x(O*.03,.34,.62),x(O*.4,.22,.5),x(O*.62,-.2,.9),x(O*.62,-.25,1.3)]))));const q=O=>{const he=s(`testis${O}`,new it(new zt(1,36,26),o(16049373,.25))),Q={k:O,s:Ot[O],testis:he,epi:s(`epididymis${O}`,new ke(o(14723986,.4),30,10,ct(.05,.034,.034,.06))),art:s(`cord${O}`,new ke(o(l,.35,null),80,7,()=>.017),!1),vein:s(`cord${O}`,new ke(o(c,.35,null),110,7,()=>.017),!1),duct:s(`ductus${O}`,new ke(o(16051424,.4,null),60,8,()=>.02),!1),ductTouch:r(`ductus${O}`,new ke(o(16777215),30,7,()=>.045)),touch:r(`cord${O}`,new ke(o(16777215),30,8,()=>.075)),lig:s(`tailLigament${O}`,new ke(o(16248550,.5),20,8,ct(.024,.014,.028)),!1),ligTouch:r(`tailLigament${O}`,new ke(o(16777215),14,7,()=>.07)),cuff:s(`tunic${O}`,new ke(o(15984351,.35,a,{transparent:!0,opacity:.72,side:Dt}),24,18,ct(.1,.12,.15))),rim:s(null,new Fn(new _t({color:15179918,roughness:.5,side:Dt,map:a}),50,2)),clamp:hs(),coil:s(null,new ke(o(11092810,.4,null),70,8,()=>.03)),knot:s(`knot${O}`,new it(new _l(.055,.026,90,10,2,3),o(11092810,.4,null)))};return Q.clamp.scale.setScalar(1.1),e.add(Q.clamp),Q.cuff.renderOrder=2,Q},le={L:q("L"),R:q("R")},Y=(O,he,Q,Fe)=>{const G=[];for(let I=0;I<=60;I++){const se=I/60,Ae=se*Q*Math.PI*2+Fe;G.push(O.getPoint(se).add(x(Math.cos(Ae)*he,Math.sin(Ae)*he,0)))}return Oe(G)};let ae=null;function te(O){ae=O;const he=O.ghostSkin;ra(v.material,he),v.ghost.value=he,v.material.depthWrite=he<.5,v.renderOrder=he>.01?7:0,p.visible=he<.5,W.forEach(Q=>{Q.visible=O.bones>.5}),$t.forEach((Q,Fe)=>{R[Q]=Math.max(0,1-O[`out${Q}`]),T[Q]=O[`tight${Q}`];const G=O[`skin${Q}`],I=Cs.len/2*G;v.holes[Fe].set(Ut+Cs.len/2-I,G>.01?I:0,.012+Cs.wide*O[`open${Q}`],Ot[Q]*(Bt+.02))}),v.update(P),$t.forEach((Q,Fe)=>{const G=le[Q],{s:I}=G,se=O[`out${Q}`],Ae=O[`cut${Q}`],ie=O[`drop${Q}`],be=1-O[`lig${Q}`],$=O[`knot${Q}`],Z=O[`wrap${Q}`],ye=Ae>.97,xe=E(Ut,Bt),K=x(I*Bt,Ut,xe+.13),ve=x(I*(Bt+.14),Ut-.02-.14*be,xe+Ce(.75,1.2,be)),j=dt(K,ve,se).add(x(I*Ae*1.6,-Ae*.2,Ae*1.3)),X=[x(I*.45,.62,.2),N[Q],x(I*.36,.7,1.2),x(I*.27,.36,xe-.3)],de=Oe([...X,x(I*Bt,Ut+.17,xe-.08),x(I*Bt,Ut+.13,xe+.06)]),Ve=ve.clone().add(x(-I*.02,.05,-.17)),Ue=Oe([...X,x(I*(Bt+.02),Ut+.04,xe+.08),dt(x(I*(Bt+.02),Ut+.03,xe+.1),Ve,.45),Ve].filter((y,z)=>z!==2)),Ze=Oe([...X,x(I*Bt,Ut+.14,xe-.2),x(I*(Bt+.01),Ut+.06,xe-.12)]),ge=Oe(de.points.map((y,z)=>dt(dt(y,Ue.points[z],se),Ze.points[z],ie))),we=Ae>0?Ce(Dn.cut,Dn.knot+.05,$):1,L=Y(ge,.014,2,0),Qe=Y(ge,.034,13,1),V=Oe(ge.getPoints(12).map((y,z)=>y.add(x(-I*Ce(.05,.055,z/12),-.03,0))));G.art.update(L,0,we),G.vein.update(Qe,0,we),G.duct.update(V,0,we),G.ductTouch.update(V,.4,we),G.touch.update(ge,.45,Math.min(.95,we)),G.testis.visible=G.epi.visible=!ye,G.testis.position.copy(j),G.testis.scale.set(.155,.16,.2),G.testis.rotation.set(.35*se,0,0);const Ie=(y,z,me)=>x(y,z,me).applyEuler(G.testis.rotation).add(j);G.epi.update(Oe([Ie(-I*.05,-.08,-.19),Ie(-I*.08,-.145,-.08),Ie(-I*.07,-.15,.06),Ie(-I*.03,-.11,.17)]));const ue=Ie(-I*.03,-.12,.18),st=x(I*(Bt+.02),Ut-.16,xe+Ce(.3,.07,se)),We=Oe([ue,dt(ue,st,.5).add(x(0,-.07*se,0)),st]);G.lig.visible=!ye&&(he>.5||se>.1),G.lig.update(We,be*.8,1),G.ligTouch.update(We);const Be=Oe([x(I*(Bt+.01),Ut+.06,xe-.04),x(I*(Bt+.02),Ut+.03,xe+.08),x(I*(Bt+.03),Ut+.01,xe+Ce(.3,.12,be))]);if(G.cuff.visible=se>.3&&ie<.5,G.cuff.update(Be),G.rim.visible=O[`skin${Q}`]>.02,G.rim.visible){const y=z=>{const[me,pe]=v.edge(Fe,z);return P(me,pe)};G.rim.update(y,z=>y(z).add(x(0,0,-.05)),x(0,0,0))}const A=x(I,.25,.1);if(m(G.clamp,ge,Dn.clamp,A,O[`clamp${Q}`]),G.coil.visible=Z>.03&&$<.6,G.coil.visible){const y=ge.getPoint(Dn.clamp),z=ge.getTangent(Dn.clamp),me=A.clone().normalize(),pe=x(0,0,0).crossVectors(me,z).normalize(),Ee=[];for(let Pe=0;Pe<=30;Pe++){const re=Pe/30*Z*Math.PI*3.1-Math.PI/2,fe=Ce(.1,.05,$);Ee.push(y.clone().addScaledVector(z,Math.cos(re)*fe).addScaledVector(pe,Math.sin(re)*fe).addScaledVector(me,-.09+Pe/30*.12))}G.coil.update(Oe(Ee))}G.knot.visible=$>.4,G.knot.position.copy(ge.getPoint(Dn.knot)),G.knot.scale.setScalar(Ce(1.5,.9,$)),G.knot.quaternion.setFromUnitVectors(x(0,0,1),ge.getTangent(Dn.knot)),h.set(`testis${Q}`,j.clone().add(x(0,0,.1))),h.set(`epididymis${Q}`,Ie(-I*.07,-.15,0)),h.set(`cord${Q}`,ge.getPoint(.6)),h.set(`ductus${Q}`,V.getPoint(he>.5?.42:.72)),h.set(`tailLigament${Q}`,We.getPoint(.5)),h.set(`tunic${Q}`,Be.getPoint(1).add(x(I*.1,0,0))),h.set(`site-wind${Q}`,ge.getPoint(Dn.clamp)),h.set(`site-end${Q}`,ge.getPoint(.93)),h.set(`site-cut${Q}`,ge.getPoint(Dn.cut)),h.set(`site-behind${Q}`,ge.getPoint(.54)),h.set(`knot${Q}`,ge.getPoint(Dn.knot)),u.set(`line${Q}`,Array.from({length:12},(y,z)=>P(Ut+Cs.len/2-z/11*Cs.len,I*(Bt+.02)).add(x(0,0,.01)))),h.set(`site-top${Q}`,P(Ut,I*(Bt+.02)).add(x(0,0,.01))),h.set(`scrotum${Q}`,P(Ut-.05,I*(Bt+.13)))}),h.set("scrotum",P(Ut-.1,-.4)),h.set("site-mid",P(Ut+.05,0).add(x(0,0,.01))),h.set("site-prepuce",P(.48,0).add(x(0,0,.01))),h.set("site-ahead",P(.82,0).add(x(0,0,.01)))}for(const[O,he]of Object.entries({anus:x(0,-.5,E(-.5,0)),prepuce:x(0,.58,E(.58,0)+.12),penis:x(0,.32,1.88),urethra:x(0,.08,1.45),rectum:x(0,-.5,1.3),pelvis:x(.4,.05,1.55),ring:N.R.clone(),skin:x(.7,.3,E(.3,.7))}))h.set(O,he);return{root:e,pick:t,parts:n,update:te,anchor:O=>h.get(O)??null,path:O=>u.get(O)??null,inWound:(O,he)=>O==="skin"&&!!ae&&he.z>1&&v.inHole(he.y,he.x),nameAt:(O,he)=>{if(O!=="skin")return O;if(Math.hypot(he.x,he.y+.5)<.16)return"anus";if(Math.hypot(he.x,he.y-.5)<.15)return"prepuce";const Q=$t.find(Fe=>Math.hypot((he.x-Ot[Fe]*Bt)/.26,(he.y-Ut)/.33)<1);return Q?`scrotum${Q}`:O}}}function Wv(i){const e=pa(),t=i==="cat",n=wi+(t?Ei:0),{root:s,pick:r,parts:a,add:o,touchArea:l,mottled:c,foldTex:h,flesh:u,fold:m,red:f,blue:_,lens:S,at:d,paths:g,holdOn:E,tie:R,half:T}=e,P=Ml(e,{species:i,cut:[n,n+Ei]}),{MID:v,ureter:p}=P,b=u(14716036,.36,c),D=u(15781774,.55,c,{transparent:!0,opacity:t?.22:.5,depthWrite:!1}),C=u(15919324,.5,null),N=.87,H={c1:.66,c2:.79,c3:.95,a:.66,b:.725},U=ie=>{const be=Ot[ie],$=X=>X.clone(),Z=(X,de)=>new ke(u(X,.35,null),60,7,()=>de),ye=o(`ovary${ie}`,new it(new zt(t?.09:.115,20,14),$(D))),xe=o(`ovary${ie}`,new it(new zt(.075,22,16),u(15980996,.4))),K=o(`susp${ie}`,new ke($(C),24,8,ct(.03,.022,.03)),!1),ve=o(`susp${ie}`,new ke($(C),10,7,ct(.028,.02,.008)),!1),j={k:ie,s:be,z:Ti[ie]+.42,ovary:xe,bursa:ye,susp:K,stub:ve,ped:o(`pedicle${ie}`,new ke($(D),40,12,ct(.05,.06,.055,.055,.06)),!1),pedEnd:o(`pedicle${ie}`,new ke($(D),10,12,()=>.06),!1),art:o(`pedicle${ie}`,Z(f,.017),!1),artEnd:o(`pedicle${ie}`,Z(f,.017),!1),vein:o(`pedicle${ie}`,Z(_,.023),!1),veinEnd:o(`pedicle${ie}`,Z(_,.023),!1),pedTouch:l(`pedicle${ie}`,new ke(D,24,8,()=>.085)),suspTouch:l(`susp${ie}`,new ke(C,16,7,()=>.07)),proper:o(`horn${ie}`,new ke($(C),10,8,()=>.026)),horn:o(`horn${ie}`,new ke($(b),60,14,ct(.036,.044,.046,.05,.056),4)),hornTouch:l(`horn${ie}`,new ke(b,30,8,()=>.08)),hornArt:o("uterineArtery",Z(f,.013)),sheet:o("broad",new Fn(m(h),34,8)),clamps:[0,1,2].map(()=>{const X=hs();return s.add(X),X}),ligs:[0,1].map(()=>{const X=jo();return s.add(X),X}),stumpC:Oe([x(0,0,0),x(0,1,0)]),ovC:Oe([x(0,0,0),x(0,1,0)]),hornC:Oe([x(0,0,0),x(0,1,0)]),O:x(0,0,0)};return j.pedEnd.renderOrder=j.ped.renderOrder=j.bursa.renderOrder=2,j},W={L:U("L"),R:U("R")},q=o("uterus",new ke(b.clone(),40,16,ct(.085,.085,.09),2)),le=o("uterus",new ke(b.clone(),24,16,ct(.088,.09,.095),1)),Y=o("cervix",new it(new zt(.115,22,16),u(13596274,.4))),ae=o("vagina",new ke(u(13929352),26,14,ct(.085,.1,.1,.08))),te=[1,-1].map(ie=>({s:ie,a:o("uterineArtery",new ke(u(f,.35,null),24,7,()=>.016)),b:o("uterineArtery",new ke(u(f,.35,null),24,7,()=>.016))})),O=[0,1].map(()=>{const ie=jo();return s.add(ie),ie}),he=hs();s.add(he);let Q=Oe([x(0,0,1),x(0,0,1.5)]);const Fe=t?{bif:.02,clamp:.2,cut:.32,l1:.56,l2:.44,near:.5}:{bif:.1,clamp:.4,cut:.56,l1:.8,l2:.68,near:.74},G={U:1.12,Cx:t?1.6:1.52},I=t?{U:.92,Cx:1.32,h1:.88,h2:.98,h1u:1,h2u:.95}:{U:.42,Cx:.96,h1:.34,h2:.5,h1u:.52,h2u:.44};let se=null;function Ae(ie){se=ie,P.update(ie);const be=ie.uterusLift*(1-ie.removed),$=dt(x(0,-.02,G.U),x(0,1.04,I.U),be),Z=dt(x(0,-.03,G.Cx),x(0,.3,I.Cx),be);Q=Oe([$,dt($,Z,.5).add(x(0,-.02*be,.05*be)),Z]);const ye=x(0,ie.removed*1.4,ie.removed*1.6),xe=ie.removed>.97,K=ie.cutU>.5,ve=j=>ie.removed>0?Oe(j.points.map(X=>X.clone().add(ye))):j;q.visible=!xe,q.update(ve(Q),0,K?Fe.cut-.05:Fe.cut),le.update(Q,K?Fe.cut+.05:Fe.cut,1),Y.position.copy(Z),ae.update(Oe([Z,x(0,Ce(-.06,.05,be),1.78),x(0,-.12,2.1),x(0,-.1,2.5)]));for(const{s:j,a:X,b:de}of te){const Ve=Oe([0,.33,.66,1].map(Ze=>Q.getPoint(Ze).add(x(j*.1,.01,0)))),Ue=Oe([...Ve.points,x(j*.16,Ve.points[3].y-.06,Ve.points[3].z+.22),x(j*.22,-.2,1.95)]);X.visible=!xe,X.update(ve(Ve),0,K?Fe.cut-.05:Fe.cut),de.update(Ue,(K?Fe.cut+.05:Fe.cut)*.55,1)}R(O[0],Q,Fe.l1,.1,ie.ligU1),R(O[1],Q,Fe.l2,.098,ie.ligU2),E(he,ve(Q),Fe.clamp,x(1,.35,0),xe?0:ie.clampU);for(const j of $t){const X=W[j],{s:de,z:Ve}=X,Ue=ce=>ie[`${ce}${j}`],Ze=Ue("lift"),ge=Ue("cut"),we=Ze*(1-Ue("drop")),L=x(de*.07,-.58,Ve-.32),Qe=x(de*.24,-.47,Ve-.14),V=x(de*.44,-.3,Ve),Ie=x(de*.15,.3,v),ue=x(de*.2,t?.84:.92,v),st=x(de*(t?.36:.4),t?1.34:1.52,v+.02),We=ce=>Oe([L,dt(Qe,Ie,ce),dt(dt(Qe,V,.5),ue,ce),dt(V,st,ce)]);X.stumpC=We(we);const Be=X.ovC.points[0]===void 0?V:dt(dt(V,st,Ze),x(de*.66,.78,v+.55),ge);X.O=Be;const A=Be.clone().add(x(de*.02,-.17,-.12));X.ovC=ge>0?Oe([A,dt(A,Be,.5),Be]):X.stumpC;const y=xe,z=(ce,$e,Se,Le)=>{const tt=[];for(let pt=0;pt<=24;pt++){const Lt=pt/24,ti=Lt*Se*Math.PI*2+Le;tt.push(ce.getPoint(Lt).add(x(Math.cos(ti)*$e,0,Math.sin(ti)*$e)))}return Oe(tt)},me=ge>0?N-.02:1;X.ped.update(X.stumpC,0,me),X.art.update(z(X.stumpC,.02,3,0),0,me),X.vein.update(z(X.stumpC,.028,2.2,2.6),0,me),X.pedTouch.update(X.stumpC,.1,me*.9);const pe=ge>0;if(X.pedEnd.visible=X.artEnd.visible=X.veinEnd.visible=pe&&!y,pe){const ce=ve(X.ovC);X.pedEnd.update(ce),X.artEnd.update(z(ce,.02,.6,0)),X.veinEnd.update(z(ce,.028,.5,2.6))}const Ee=Be.clone().add(ye);X.ovary.position.copy(Ee),X.bursa.position.copy(Ee),X.ovary.scale.set(.8,.75,1.35),X.bursa.scale.set(.85,.8,1.3),X.ovary.visible=X.bursa.visible=!y;const Pe=x(de*.66,-.52,-.92),re=Be.clone().add(x(de*.01,0,-.1)),fe=Oe([Pe,dt(Pe,re,.5).add(x(de*.05*(1-Ze),.02,0)),re]),Te=1-Ue("susp");X.susp.update(fe,0,Ce(1,.24,Te)),X.stub.visible=Te>.05&&!y,X.stub.update(ve(Oe([re,re.clone().add(x(de*.05,.03,-.07)),re.clone().add(x(de*.08,-.02,-.14))]))),X.suspTouch.update(fe,.05,Te>.5?.24:.9);const qe=Be.clone().add(x(0,-.01,.1)),M=Be.clone().add(x(-de*.01,-.03,.2)),B=dt(dt(x(de*.5,-.24,Ve+.55),x(de*.24,1.2,I.h1),Ze),x(de*.5,.95,I.h1u),Math.max(ge,0)*Math.max(Ze,be)),ne=dt(dt(x(de*.24,-.1,.94),x(de*.08,.45,I.h2),Ze),x(de*.2,1.05,I.h2u),be);X.hornC=Oe([M,B,ne,$]);const _e=ve(X.hornC);X.proper.update(ve(Oe([qe,dt(qe,M,.5),M]))),X.horn.update(_e),X.hornTouch.update(_e),X.hornArt.update(Oe(_e.getPoints(14).map((ce,$e)=>ce.add(x(de*.055,-.045,Math.sin($e*2)*.012)))));for(const ce of[X.proper,X.horn,X.hornArt])ce.visible=!y;if(X.sheet.visible=ie.broad>.03&&!y,X.sheet.material.opacity=.75*ie.broad,X.sheet.visible){const ce=Ue("window")*.12;X.sheet.update($e=>{const Se=Ce(ce,1,$e);return Se<.8?X.hornC.getPoint(Se/.8):Q.getPoint((Se-.8)/.2)},$e=>{const Se=Ce(ce,1,$e);return x(de*Ce(.62,.3,Se*Se),Ce(-.46,-.38,Se),Ce(Ve+.02,1.55,Se))},x(de*Ce(.03,-.26,Ze*(1-ge)),-.05,0))}const De=x(de,.1,.25);E(X.clamps[0],X.stumpC,H.c1,De,Ue("c1")),E(X.clamps[1],X.stumpC,H.c2,De,Ue("c2")),E(X.clamps[2],ge>0?ve(X.ovC):X.stumpC,ge>0?.45:H.c3,De,y?0:Ue("c3")),R(X.ligs[0],X.stumpC,H.a,.062,Ue("ligA")),R(X.ligs[1],X.stumpC,H.b,.062,Ue("ligB")),d.set(`ovary${j}`,X.O.clone()),d.set(`horn${j}`,X.hornC.getPoint(.45)),d.set(`pedicle${j}`,X.stumpC.getPoint(.45)),d.set(`susp${j}`,fe.getPoint(Te>.5?.12:.5)),d.set(`ureterEnd${j}`,p[j].getPoint(.86)),d.set(`site-c1${j}`,X.stumpC.getPoint(H.c1)),d.set(`site-c2${j}`,X.stumpC.getPoint(H.c2)),d.set(`site-c3${j}`,X.stumpC.getPoint(H.c3)),d.set(`site-ligB${j}`,X.stumpC.getPoint(H.b)),d.set(`site-cut${j}`,X.stumpC.getPoint(N)),d.set(`site-low${j}`,X.stumpC.getPoint(.5)),d.set(`site-edge${j}`,X.stumpC.getPoint(N-.03)),d.set(`site-knot${j}`,X.stumpC.getPoint(H.b).add(x(0,0,.09)));const Re=X.hornC.getPoint(.05),ze=x(de*.5,-.4,Ve+.2);d.set(`site-window${j}`,dt(Re,ze,.13).add(x(0,0,.03))),d.set(`site-cranial${j}`,X.stumpC.getPoint(.8).add(x(0,0,-.05))),g.set(`broad${j}`,Array.from({length:12},(ce,$e)=>{const Se=$e/11;return dt(X.hornC.getPoint(Ce(.08,.98,Se)),x(de*.5,-.4,Ce(Ve+.2,1.2,Se)),.16)}))}d.set("uterus",Q.getPoint(.4)),d.set("cervix",Z.clone()),d.set("stump",Q.getPoint(.75)),d.set("site-bif",Q.getPoint(Fe.bif)),d.set("site-lig1",Q.getPoint(Fe.l1)),d.set("site-lig2",Q.getPoint(Fe.l2)),d.set("site-cervix",Z.clone().add(x(0,.06,.08))),d.set("site-cutU",Q.getPoint(Fe.cut)),d.set("site-near",Q.getPoint(Fe.near)),d.set("site-clampU",Q.getPoint(Fe.clamp)),d.set("uterineArtery",Q.getPoint(.5).add(x(.1,.01,0))),d.set("broad",W.L.sheet.visible?dt(W.L.hornC.getPoint(.5),x(.5,-.4,.6),.45):W.L.hornC.getPoint(.5))}return d.set("vagina",x(0,-.05,2)),{root:s,pick:r,parts:a,update:Ae,anchor:ie=>d.get(ie)??null,path:ie=>g.get(ie)??null,inWound:(ie,be)=>!!se&&be.y>-.1&&Math.abs(be.x)<T(S[ie],be.z)&&S[ie].w>.5}}function Xv(i){return i.kind==="caesarean"?Vv(i.species):i.kind==="castration"?i.species==="cat"?Gv():zv():Wv(i.species)}const rh=i=>Math.min(1,Math.max(0,i)),ah=44;class Yv{constructor(e,t,n,s){this.host=e,this.on=s,this.scene=new Qh,this.camera=new vn(34,1,.05,60),this.ray=new gp,this.t0=0,this.dur=0,this.cam=null,this.raf=0,this.dirty=!0,this.dead=!1,this.mode={task:null,guided:!0},this.markers=new Map,this.labels=[],this.toolAnim=null,this.lineMesh=null,this.lineDone=null,this.lit=new Map,this.pulse=[],this.selected=null,this.down=null,this.calm=matchMedia("(prefers-reduced-motion: reduce)").matches,this.queue=[],this.queueDone=null,this.off={},this.pointerDown=h=>{var _;if(h.target!==this.renderer.domElement||!h.isPrimary){this.down=null;return}const{x:u,y:m}=this.xy(h),f=this.mode.task;if(this.down={x:u,y:m,t:performance.now(),task:null,p:0,moved:!1},(f==null?void 0:f.kind)==="drag"){const S=(_=this.screenPath(f.path))==null?void 0:_[0];S&&Math.hypot(S.x-u,S.y-m)<ah&&(this.down.task="drag",h.stopPropagation(),this.renderer.domElement.setPointerCapture(h.pointerId),this.use(f.tool,"wound",!0),this.moveTool(f.path,0))}if((f==null?void 0:f.kind)==="hold"){const S=this.meant(u,m);S&&f.target.includes(S)&&(this.down.task="hold",h.stopPropagation(),this.renderer.domElement.setPointerCapture(h.pointerId),this.use(f.tool,S,!0),this.dirty=!0)}},this.pointerMove=h=>{const u=this.down;if(!u||!h.isPrimary)return;const{x:m,y:f}=this.xy(h);Math.hypot(m-u.x,f-u.y)>9&&(u.moved=!0);const _=this.mode.task;if(u.task==="drag"&&(_==null?void 0:_.kind)==="drag"){h.stopPropagation();const S=this.screenPath(_.path);let d=u.p;S.forEach((g,E)=>{const R=E/(S.length-1);R>d&&R-u.p<.3&&Math.hypot(g.x-m,g.y-f)<30&&(d=R)}),d>u.p&&(u.p=d,this.advance(d),d>=.999&&(this.down=null,this.on.finished()))}},this.pointerUp=h=>{const u=this.down;if(this.down=null,!(!u||!h.isPrimary)){if(u.task){if(h.stopPropagation(),u.p<1){u.task==="hold"&&this.advance(0),this.on.progress(u.task==="drag"?u.p:0);for(const m of Object.values(this.tools))m.visible=!1;u.task==="drag"&&this.advance(0)}return}u.moved||performance.now()-u.t>700||this.on.tap(this.meant(u.x,u.y))}},this.pointerCancel=()=>{const h=this.down;this.down=null,h!=null&&h.task&&(this.advance(0),this.on.progress(0))},this.frame=h=>{var m,f,_,S;if(this.dead||(this.raf=requestAnimationFrame(this.frame),document.hidden))return;let u=this.dirty;if(this.dur>0){const d=rh((h-this.t0)/this.dur),g=d<.5?4*d*d*d:1-(-2*d+2)**3/2;for(const E of Object.keys(this.to))this.cur[E]=this.from[E]+(this.to[E]-this.from[E])*g;if(d>=1){this.dur=0;const E=this.queue.shift();if(((m=this.mode.task)==null?void 0:m.kind)==="drag"&&this.drawLine(this.mode.task.path,((f=this.down)==null?void 0:f.p)??0),E)this.go(E,900);else if(this.queueDone){const R=this.queueDone;this.queueDone=null,R()}}this.body.update(this.cur),this.applyHidden(),u=!0}if(this.cam){const d=this.cam,g=rh((h-d.t0)/d.dur),E=g*g*(3-2*g);this.camera.position.lerpVectors(d.a,d.b,E),this.controls.target.lerpVectors(d.ta,d.tb,E),g>=1&&(this.cam=null),u=!0}if(this.toolAnim){const d=this.toolAnim,g=(h-d.t0)/420;if(!d.keep){const E=g<1?1-g:g>2.6?g-2.6:0;d.g.position.copy(d.at).add(new F(.1*E,E*.8,0)),g>3.6&&(d.g.visible=!1,this.toolAnim=null),u=!0}}if(((_=this.down)==null?void 0:_.task)==="hold"&&((S=this.mode.task)==null?void 0:S.kind)==="hold"){const d=Math.min(1,(h-this.down.t)/this.mode.task.ms);this.down.p=d,this.advance(d),d>=1&&(this.down=null,this.on.finished()),u=!0}(this.pulse.length||this.markers.size)&&!this.calm&&(u=!0),this.controls.update(),!(!u&&!this.dirty)&&(this.dirty=!1,this.glow(h),this.renderer.render(this.scene,this.camera),this.placeNames())},this.cur={...n},this.from={...n},this.to={...n};const r=this.renderer=new mv({antialias:!0,powerPreference:"high-performance"});r.setPixelRatio(Math.min(devicePixelRatio,2)),r.toneMapping=il,r.toneMappingExposure=.92,r.domElement.className="sim-canvas",r.domElement.setAttribute("aria-hidden","true"),e.appendChild(r.domElement),this.lines=document.createElementNS("http://www.w3.org/2000/svg","svg"),this.lines.setAttribute("class","sim-lines"),e.appendChild(this.lines);const a=new Ys(r);this.scene.environment=a.fromScene(new Pv,.04).texture,a.dispose(),this.scene.environmentIntensity=.38,this.scene.background=new ht(1386027);const o=new Pc(16773600,2.1);o.position.set(1.5,7,-1.5),this.scene.add(o);const l=new Pc(13624575,.7);l.position.set(-4,3,4),this.scene.add(l),this.body=Xv(t),this.scene.add(this.body.root),this.body.update(this.cur),this.tools={scalpel:Nv(),scissors:Uv(),hook:Fv(),finger:Ov(),clamp:hs(),suture:Bv(),thumb:kv()},this.tools.clamp.rotation.z=Math.PI/2;for(const h of Object.values(this.tools))h.visible=!1,this.scene.add(h);this.dots={ring:oh(!0),dot:oh(!1)};const c=this.controls=new _v(this.camera,r.domElement);c.enableDamping=!this.calm,c.dampingFactor=.12,c.minDistance=.9,c.maxDistance=18,c.maxPolarAngle=1.7,c.zoomToCursor=!0,c.addEventListener("change",()=>{this.dirty=!0}),c.addEventListener("start",()=>{this.cam=null}),e.addEventListener("pointerdown",this.pointerDown,!0),e.addEventListener("pointermove",this.pointerMove,!0),e.addEventListener("pointerup",this.pointerUp,!0),e.addEventListener("pointercancel",this.pointerCancel,!0),this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(e),this.resize(),this.raf=requestAnimationFrame(this.frame)}state(e,t=900){this.queue=[],this.queueDone=null,this.go(e,t)}go(e,t){this.from={...this.cur},Object.assign(this.to={...this.to},e),this.t0=performance.now(),this.dur=this.calm?1:t,this.dirty=!0}play(e,t){this.queue=[...e],this.queueDone=t;const n=this.queue.shift();n&&this.go(n,900)}view(e,t=1e3){const n=new F(...e.at),s=new F(...e.pos),r=Math.max(1,.95/this.camera.aspect);if(s.sub(n).multiplyScalar(r).add(n),this.calm||t===0){this.camera.position.copy(s),this.controls.target.copy(n),this.controls.update(),this.dirty=!0;return}this.cam={a:this.camera.position.clone(),b:s,ta:this.controls.target.clone(),tb:n,t0:performance.now(),dur:t},this.dirty=!0}focus(e){const t=this.body.anchor(e);if(!t)return;const n=this.camera.position.clone().sub(this.controls.target).setLength(3.4);this.cam={a:this.camera.position.clone(),b:t.clone().add(n),ta:this.controls.target.clone(),tb:t.clone(),t0:performance.now(),dur:this.calm?1:700},this.dirty=!0}task(e,t){this.mode={task:e,guided:t},this.down=null;for(const n of this.markers.values())this.scene.remove(n),n.material.dispose();if(this.markers.clear(),(e==null?void 0:e.kind)==="tap"){const n=new Set([...(e.candidates??[]).map(s=>s.id),...e.target.filter(s=>s.startsWith("site-")||s.startsWith("zone-"))]);for(const s of n){const r=new rc(new Xo({map:this.dots.dot,depthTest:!1,transparent:!0,sizeAttenuation:!1}));r.renderOrder=20,r.scale.setScalar(.055),r.userData.right=e.target.includes(s),this.scene.add(r),this.markers.set(s,r)}}this.pulse=e&&t&&"target"in e?e.target:[],this.drawLine((e==null?void 0:e.kind)==="drag"?e.path:null,0),this.dirty=!0}select(e){this.selected=e,this.dirty=!0}hide(e){this.off=e,this.applyHidden(),this.dirty=!0}names(e){for(const t of this.labels)t.el.remove(),t.line.remove(),t.pin.remove();this.labels=e.filter(t=>this.body.anchor(t.id)).map(t=>{const n=document.createElement("span");n.className="sim-label",n.textContent=t.text,n.dir="auto",n.dataset.label=t.id,this.host.appendChild(n);const s=document.createElementNS("http://www.w3.org/2000/svg","line"),r=document.createElementNS("http://www.w3.org/2000/svg","circle");return r.setAttribute("r","3.5"),this.lines.append(s,r),{id:t.id,el:n,line:s,pin:r}}),this.dirty=!0}use(e,t,n=!1){for(const a of Object.values(this.tools))a.visible=!1;this.toolAnim=null;const s=this.body.anchor(t);if(e==="look"||!s||e==="clamp"&&!n)return;const r=this.tools[e];r.visible=!0,r.rotation.y=.5,r.position.copy(s),this.toolAnim={g:r,at:s.clone(),t0:performance.now(),keep:n},this.dirty=!0}screenOf(e){const t=this.body.anchor(e);return t?this.project(t):null}screenPath(e){var t;return((t=this.body.path(e))==null?void 0:t.map(n=>this.project(n)))??null}get busy(){return this.dur>0||!!this.cam||this.queue.length>0}dispose(){var e;this.dead=!0,cancelAnimationFrame(this.raf),this.ro.disconnect(),this.controls.dispose(),this.scene.traverse(t=>{var s,r;const n=t;(s=n.geometry)==null||s.dispose();for(const a of Array.isArray(n.material)?n.material:n.material?[n.material]:[])(r=a.map)==null||r.dispose(),a.dispose()}),(e=this.scene.environment)==null||e.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss(),this.host.replaceChildren(),this.host.removeEventListener("pointerdown",this.pointerDown,!0),this.host.removeEventListener("pointermove",this.pointerMove,!0),this.host.removeEventListener("pointerup",this.pointerUp,!0),this.host.removeEventListener("pointercancel",this.pointerCancel,!0)}xy(e){const t=this.renderer.domElement.getBoundingClientRect();return{x:e.clientX-t.left,y:e.clientY-t.top}}project(e){const t=e.clone().project(this.camera),n=this.renderer.domElement;return{x:(t.x+1)/2*n.clientWidth,y:(1-t.y)/2*n.clientHeight}}hits(e,t){var a,o,l,c;const n=this.renderer.domElement;this.camera.updateMatrixWorld(),this.ray.setFromCamera(new Ne(e/n.clientWidth*2-1,1-t/n.clientHeight*2),this.camera);const s=[];for(const{id:h,mesh:u}of this.body.pick)if(!(!(((a=this.body.parts.get(h))==null?void 0:a.some(f=>f.visible))??!0)||u.visible===!1&&((o=this.body.parts.get(h))!=null&&o.includes(u)))&&!(h==="skin"&&this.cur.ghostSkin>.5||h==="rectus"&&this.cur.ghostWall>.5)){for(const f of this.ray.intersectObject(u,!1))if(!(h==="skin"&&this.body.inWound("skin",f.point))&&!(h==="rectus"&&this.body.inWound("wall",f.point))){s.push({id:h==="rectus"&&Math.abs(f.point.x)<.07&&f.point.y>0?"linea":((c=(l=this.body).nameAt)==null?void 0:c.call(l,h,f.point))??h,d:f.distance,cover:h==="skin"||h==="rectus"});break}}s.sort((h,u)=>h.d-u.d);const r=s.findIndex(h=>h.cover);return(r>=0?s.slice(0,r+1):s).map(h=>h.id)}meant(e,t){const n=this.mode.task,s=n&&"target"in n?n.target:[];let r=null;for(const c of this.markers.keys()){const h=this.screenOf(c),u=Math.hypot(h.x-e,h.y-t);u<ah&&(!r||u<r.d)&&(r={id:c,d:u})}if(r)return r.id;const a=this.hits(e,t),o=a.find(c=>s.includes(c));if(o)return o;const l=a[0]??null;if(!l||!["L","R"].includes(l.slice(-1)))for(const c of[10,20])for(let h=0;h<8;h++){const u=this.hits(e+Math.cos(h*.785)*c,t+Math.sin(h*.785)*c).find(m=>s.includes(m));if(u)return u}return l}advance(e){const t=this.mode.task;if(!(!t||t.kind!=="drag"&&t.kind!=="hold")){if(t.drives){const n=t.from??0,s=t.to??1,r=n+(s-n)*e;this.cur[t.drives]=this.from[t.drives]=this.to[t.drives]=r,this.body.update(this.cur),this.applyHidden()}t.kind==="drag"&&(this.drawLine(t.path,e),this.moveTool(t.path,e)),this.on.progress(e),this.dirty=!0}}moveTool(e,t){const n=this.body.path(e),s=this.toolAnim;if(!n||!s)return;const r=t*(n.length-1),a=Math.min(n.length-2,Math.floor(r));s.at.copy(n[a]).lerp(n[a+1],r-a),s.g.position.copy(s.at)}drawLine(e,t){for(const l of[this.lineMesh,this.lineDone])l&&(this.scene.remove(l),l.geometry.dispose(),l.material.dispose());this.lineMesh=this.lineDone=null;const n=e&&this.body.path(e);if(!n)return;const s=new up({color:3530960,dashSize:.05,gapSize:.03,depthTest:!1,transparent:!0});this.lineMesh=new wf(new Xt().setFromPoints(n),s),this.lineMesh.computeLineDistances(),this.lineMesh.renderOrder=19,this.scene.add(this.lineMesh);let r=this.markers.get("line-start");r||(r=new rc(new Xo({map:this.dots.ring,depthTest:!1,transparent:!0,sizeAttenuation:!1})),r.renderOrder=21,r.scale.setScalar(.07),this.scene.add(r),this.markers.set("line-start",r));const a=t*(n.length-1),o=Math.min(n.length-2,Math.floor(a));r.position.copy(n[o]).lerp(n[o+1],a-o),r.userData.fixed=!0}applyHidden(){const e=(t,n)=>{if(this.off[n])for(const s of t)for(const r of this.body.parts.get(s)??[])r.visible=!1};e(["intestine","omentum","colon","duodenum","stomach","spleen","liver"],"gut"),e(["spine","lastrib","pubis"],"bones"),e(["broad"],"broad"),e(["aorta","cava","renal","uterineArtery","testicularArtery"],"vessels")}resize(){const e=this.host.clientWidth,t=this.host.clientHeight;!e||!t||(this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.lines.setAttribute("viewBox",`0 0 ${e} ${t}`),this.dirty=!0)}glow(e){for(const[s]of this.lit)s.emissive.setHex(0),s.emissiveIntensity=1;this.lit.clear();const t=(s,r,a)=>{for(const o of this.body.parts.get(s)??[]){const l=o.material;l!=null&&l.emissive&&s!=="skin"&&s!=="rectus"&&(l.emissive.setHex(r),l.emissiveIntensity=a,this.lit.set(l,1))}},n=this.calm?.5:.5+.5*Math.sin(e/260);for(const s of this.pulse)t(s,1362104,.08+.3*n);this.selected&&t(this.selected,3120127,.55);for(const[s,r]of this.markers){if(!r.userData.fixed){const o=this.body.anchor(s);o&&r.position.copy(o)}const a=this.mode.guided&&r.userData.right;r.material.map=a||r.userData.fixed?this.dots.ring:this.dots.dot,r.scale.setScalar(a||r.userData.fixed?.062+.016*n:.05)}}placeNames(){const e=this.host.clientWidth,t=this.host.clientHeight;if(!this.labels.length)return;const n=this.labels.map(s=>({l:s,p:this.project(this.body.anchor(s.id))}));for(const s of[!0,!1]){const r=n.filter(l=>l.p.x<e/2===s).sort((l,c)=>l.p.y-c.p.y);let a=8;const o=27;r.forEach((l,c)=>{var S;a=Math.max(a,Math.min(l.p.y-12,t-60-(r.length-c)*o));const{el:h,line:u,pin:m}=l.l,f=(((S=this.body.parts.get(l.l.id))==null?void 0:S.some(d=>d.visible))??!0)&&l.p.x>-20&&l.p.x<e+20&&l.p.y>-20&&l.p.y<t+20;if(h.style.display=u.style.display=m.style.display=f?"":"none",!f)return;h.style.top=`${a}px`,h.style.left=s?"6px":"auto",h.style.right=s?"auto":"6px";const _=h.offsetWidth;u.setAttribute("x1",String(s?6+_:e-6-_)),u.setAttribute("y1",String(a+12)),u.setAttribute("x2",String(l.p.x)),u.setAttribute("y2",String(l.p.y)),m.setAttribute("cx",String(l.p.x)),m.setAttribute("cy",String(l.p.y)),a+=o})}}}function oh(i){const e=document.createElement("canvas");e.width=e.height=96;const t=e.getContext("2d");t.beginPath(),t.arc(48,48,40,0,7),t.fillStyle=i?"rgba(20,200,184,.35)":"rgba(255,255,255,.25)",t.fill(),t.lineWidth=8,t.strokeStyle=i?"#35e0d0":"#ffffff",t.stroke(),t.beginPath(),t.arc(48,48,11,0,7),t.fillStyle=i?"#35e0d0":"#ffffff",t.fill();const n=new au(e);return n.colorSpace=un,n}function Ir(i,e,t=0){const n={...i.start};return i.steps.forEach((s,r)=>{r>e||(Object.assign(n,s.set),s.tasks.forEach((a,o)=>{(r<e||o<t)&&Object.assign(n,Ou(a))}))}),n}function Ou(i){const e={};if((i.kind==="drag"||i.kind==="hold")&&i.drives&&(e[i.drives]=i.to??1),i.kind==="play")for(const t of i.frames)Object.assign(e,t);return Object.assign(e,i.set)}function qv(i,e,t,n,s){var l;if(i.kind==="choice"||i.kind==="play"||!t)return null;const r=n.find(c=>c.id===t),a=i.kind==="drag"?t===i.path:i.target.includes(t);if(!s&&e!==i.tool)return{ok:!1,message:a?["المكان صحيح، لكن الأداة ليست المناسبة لهذه الخطوة.","Right place, but not the instrument for this step."]:["اختر الأداة المناسبة أولاً ثم المس المكان.","Choose the right instrument first, then touch the place."]};if(a)return{ok:!0};const o=i.kind==="tap"?(l=i.candidates)==null?void 0:l.find(c=>c.id===t):void 0;return o!=null&&o.why?{ok:!1,message:o.why}:r!=null&&r.danger&&i.tool!=="look"?{ok:!1,danger:!0,message:r.danger}:r?{ok:!1,message:[`هذا ${r.name[0]}. ${r.place[0]}`,`This is the ${r.name[1]}. ${r.place[1]}`]}:null}const lh=(i,e,t)=>Math.max(0,Math.round(100*(1-(e+t*2)/Math.max(1,i*1.5)))),$s={skinCut:0,skinOpen:0,wallCut:0,wallOpen:0,extend:0,drape:0,ghostSkin:1,ghostWall:1,omentum:0,gut:0,bones:1,liftL:0,suspL:1,windowL:0,c1L:0,c2L:0,c3L:0,ligAL:0,ligBL:0,cutL:0,holdL:0,dropL:0,liftR:0,suspR:1,windowR:0,c1R:0,c2R:0,c3R:0,ligAR:0,ligBR:0,cutR:0,holdR:0,dropR:0,broad:1,uterusLift:0,ligU1:0,ligU2:0,clampU:0,cutU:0,removed:0,duodPull:0,colonPull:0,bladderFlip:0,sutWall:0,sutSub:0,sutSkin:0},ku=["توقف: هذا هو الحالب. القبض عليه أو ربطه يسد الكلية. إذا شعرت ببنية مشدودة في عمق البطن فلا تسحبها.","Stop: this is the ureter. Clamping or tying it blocks the kidney. Never pull on a tethered structure deep in the abdomen."],ch=(i,e)=>({id:i,name:[`الحالب ${e[0]}`,`${e[1]} ureter`],danger:ku,place:["يخرج من نقير الكلية ويمتد إلى الخلف على جدار البطن الظهري، ثم يمر بجوار عنق الرحم ويدخل المثانة.","Leaves the hilus of the kidney, runs back along the dorsal wall of the abdomen, then passes beside the cervix into the bladder."],care:["يقترب من السويقة في موضعين: عند قاعدة سويقة المبيض قرب الكلية، وبجوار عنق الرحم. وهناك يُربط بالخطأ.","It comes close to your ligatures twice: at the base of the ovarian pedicle near the kidney, and beside the cervix. That is where it gets tied by mistake."],src:[["Y","142"],["Y","225"],["V","1762"]]}),hh=(i,e)=>({id:i,name:[`المبيض ${e[0]}`,`${e[1]} ovary`],place:["خلف القطب الخلفي للكلية في الجهة نفسها، داخل جراب من الصفاق فتحته شق إلى الداخل. ودهن الجراب في الكلاب يخفي المبيض غالباً.","Behind the caudal pole of the kidney on its side, inside a peritoneal bursa whose slit opens medially. In dogs, fat in the bursa often hides it."],care:["يجب أن يخرج كاملاً. بقاء جزء منه يعيد علامات الشبق.","It must come out whole. A piece left behind brings the signs of heat back."],src:[["V","2109"],["Y","225"],["M","694"]]}),uh=(i,e,t)=>({id:i,name:e,place:t,care:["علامة تدلك على المبيض: ابحث خلفها مباشرة.","Your landmark for the ovary: look just behind it."],src:[["V","2184"],["V","2109"]],danger:["هذه الكلية. ابتعد عنها: تمزق الصفاق حولها ينزف.","This is the kidney. Stay clear: tearing the peritoneum around it bleeds."]}),dh=(i,e)=>({id:i,name:[`الرباط المعلّق ${e[0]}`,`${e[1]} suspensory ligament`],place:["من القطب الأمامي للمبيض إلى الأمام والأعلى نحو الظهر، بجانب الكلية من الخارج، حتى الصفاق قرب آخر ضلع.","From the cranial pole of the ovary forwards and dorsally, lateral to the kidney, to the fascia near the last rib."],care:["هو ما يمنع المبيض من الخروج من الجرح. يُمدّ أو يُقطع بالإصبع بعيداً عن أوعية السويقة.","This is what keeps the ovary down. It is stretched or broken with a finger, away from the vessels of the pedicle."],src:[["Y","225"],["V","2109"],["V","2115"]]}),fh=(i,e,t)=>({id:i,name:[`سويقة المبيض ${e[0]}`,`${e[1]} ovarian pedicle`],place:[`في مسراق المبيض: شريان مبيضي واحد يخرج من الأبهر خلف الشريان الكلوي، ومعه ضفيرة أوردة. ${t[0]}`,`In the mesovarium: one ovarian artery that leaves the aorta behind the renal artery, with a plexus of veins. ${t[1]}`],care:["هذه هي الأوعية التي تربطها. والحالب قريب من قاعدتها.","These are the vessels you ligate. The ureter is close to the base."],src:[["V","2109"],["Y","225"]],danger:["هذه سويقة المبيض وفيها الشريان والأوردة. الشد أو الفرك هنا يمزق الأوعية.","This is the ovarian pedicle with its artery and veins. Pulling or rubbing here tears them."]}),ph=(i,e)=>({id:i,name:[`قرن الرحم ${e[0]}`,`${e[1]} uterine horn`],place:["يبدأ عند المبيض ويمتد إلى الخلف بمحاذاة جدار البطن، إلى الخارج من بقية الأحشاء، ثم يلتقي بالقرن الآخر ليكوّنا جسم الرحم. ويربطه بالمبيض الرباط الخاص.","Starts at the ovary and runs back along the body wall, lateral to the other organs, until it meets the other horn at the uterine body. The proper ligament ties it to the ovary."],care:["تعرفه بتفرعه وجداره العضلي والوعاء الممتد على طوله.","You know it by its fork, its muscular wall and the vessel running along it."],src:[["Y","225-226"],["V","2109"]]}),Nr=["الأيسر","Left"],Ur=["الأيمن","Right"],ma=[hh("ovaryR",Ur),hh("ovaryL",Nr),ph("hornR",Ur),ph("hornL",Nr),dh("suspR",Ur),dh("suspL",Nr),fh("pedicleR",["اليمنى","Right"],["ويصب الوريد المبيضي الأيمن في الوريد الأجوف الخلفي.","The right ovarian vein drains into the caudal vena cava."]),fh("pedicleL",["اليسرى","Left"],["ويصب الوريد المبيضي الأيسر في الوريد الكلوي الأيسر.","The left ovarian vein drains into the left renal vein."]),ch("ureterR",Ur),ch("ureterL",Nr),{id:"uterus",name:["جسم الرحم","Uterine body"],place:["على الخط الأوسط بين المثانة من جهة البطن والقولون من جهة الظهر، ويقع جزء منه في الحوض.","On the midline between the bladder ventrally and the colon dorsally, partly inside the pelvis."],care:["يُربط في الكلبة أمام عنق الرحم مباشرة.","In the bitch it is ligated just cranial to the cervix."],src:[["Y","225"],["V","2109"],["V","2116"]]},{id:"cervix",name:["عنق الرحم","Cervix"],place:["بين جسم الرحم والمهبل، موضوع بشكل مائل، ويمر الحالبان بجانبيه قبل دخول المثانة.","Between uterine body and vagina, lying obliquely. The ureters pass on both sides before they enter the bladder."],care:["تحسسه بإصبعك لتعرف أين تضع الرباط: أمامه لا عليه.","Feel for it to know where the ligature goes: in front of it, not on it."],src:[["V","2110"],["Y","225"]]},{id:"vagina",name:["المهبل","Vagina"],place:["خلف عنق الرحم داخل الحوض، ومن الشريان المهبلي يخرج شريان الرحم.","Behind the cervix inside the pelvis. The uterine artery is a branch of the vaginal artery."],src:[["V","2110"]]},{id:"uterineArtery",name:["شريان الرحم","Uterine artery"],place:["فرع من الشريان المهبلي، يدخل الرباط العريض عند عنق الرحم ويسير ملاصقاً لجسم الرحم، ثم يتصل بالشريان المبيضي.","A branch of the vaginal artery. It enters the mesometrium at the cervix, runs close to the uterine body and joins the ovarian artery."],care:["يُربط مع جسم الرحم في الجهتين، ويبقى ملتصقاً بالرحم عند تمزيق الرباط العريض.","Tied with the uterine body on both sides, and kept with the uterus when the broad ligament is torn."],src:[["V","2110"],["Y","225"]],danger:["هذا شريان الرحم. مزّق الرباط إلى الخارج منه حتى لا ينزف.","This is the uterine artery. Tear the ligament lateral to it, or it bleeds."]},{id:"broad",name:["الرباط العريض","Broad ligament"],place:["طية من الصفاق تربط المبيض وقرن الرحم وجسمه بجدار البطن من الأعلى والجانب.","A fold of peritoneum that ties ovary, horn and uterine body to the dorsolateral body wall."],care:["خلف أوعية المبيض مباشرة تفتح فيه نافذة لعزل السويقة.","A window just behind the ovarian vessels isolates the pedicle."],src:[["V","2109"],["Y","225-226"]]},{id:"bladder",name:["المثانة","Bladder"],place:["على الخط الأوسط أمام العانة، ملاصقة لجدار البطن السفلي، والرحم خلفها من جهة الظهر.","On the midline in front of the pubis against the ventral wall, with the uterus dorsal to it."],care:["إذا لم تجد الرحم فاقلب المثانة إلى الخلف خارج الجرح تجده تحتها.","If you cannot find the uterus, turn the bladder back out of the wound: it lies beneath."],src:[["Y","225"],["F","730"]]},{id:"colon",name:["القولون النازل","Descending colon"],place:["على الجهة اليسرى من الثنية القولونية اليسرى إلى مدخل الحوض. يلامس الكلية اليسرى في الأمام، ويقع في الخلف فوق الرحم من جهة الظهر.","On the left, from the left colic flexure to the pelvic inlet. In front it touches the left kidney; at the back it lies dorsal to the uterus."],care:["سحبه إلى اليمين يحجز الأمعاء بمسراقه ويكشف السويقة اليسرى.","Drawing it to the right holds the bowel behind its mesentery and shows the left pedicle."],src:[["V","1762"],["V","2116"]]},{id:"duodenum",name:["الاثنا عشر النازل","Descending duodenum"],place:["على الجهة اليمنى ملاصقاً لجدار البطن، من البواب إلى قرب مدخل الحوض، ثم ينعطف إلى اليسار.","On the right against the body wall, from the pylorus nearly to the pelvic inlet, where it turns to the left."],care:["سحبه إلى اليسار يكشف الكلية اليمنى والسويقة اليمنى.","Drawing it to the left shows the right kidney and the right pedicle."],src:[["V","1730-1731"],["V","2116"]]},{id:"intestine",name:["الأمعاء الدقيقة","Small intestine"],place:["تملأ وسط البطن تحت الثرب.","Fills the middle of the abdomen under the omentum."],care:["تُدفع بشاش رطب نحو الرأس لرؤية الرحم.","Pushed towards the head to see the uterus."],src:[["V","1605"],["Y","225"]]},{id:"omentum",name:["الثرب الكبير","Greater omentum"],place:["غشاء دهني معلّق بالانحناء الكبير للمعدة، يمتد إلى الخلف حتى المثانة ويغطي الأمعاء.","A fatty veil hanging from the greater curvature of the stomach, reaching back to the bladder over the bowel."],care:["أول ما تراه بعد فتح البطن، ويُدفع نحو الرأس.","The first thing you see on entering; push it towards the head."],src:[["V","1605"],["Y","225"]]},uh("kidneyR",["الكلية اليمنى","Right kidney"],["خلف الصفاق تحت العضلات القطنية، أقرب إلى الرأس من اليسرى، وقطبها الأمامي داخل حفرة في الفص المذنب للكبد.","Behind the peritoneum under the sublumbar muscles, nearer to the head than the left one, its front pole in a hollow of the caudate liver lobe."]),uh("kidneyL",["الكلية اليسرى","Left kidney"],["خلف الصفاق تحت العضلات القطنية، أبعد إلى الخلف من اليمنى وأكثر حركة منها.","Behind the peritoneum under the sublumbar muscles, further back than the right one and more mobile."]),{id:"renal",name:["الأوعية الكلوية","Renal vessels"],place:["بين الأبهر والوريد الأجوف ونقير الكلية، والوريد أقرب إلى البطن من الشريان.","Between aorta, vena cava and the hilus of the kidney, the vein ventral to the artery."],src:[["V","2184"]],danger:["هذه أوعية الكلية. لا تقبض هنا.","These are the renal vessels. Do not clamp here."]},{id:"aorta",name:["الأبهر البطني","Abdominal aorta"],place:["على الخط الأوسط تحت الفقرات. منه يخرج الشريان الكلوي ثم الشريان المبيضي خلفه.","On the midline beneath the vertebrae. It gives off the renal arteries and, behind them, the ovarian arteries."],src:[["V","2109"],["V","2184"]],danger:["هذا الأبهر. ابتعد فوراً.","This is the aorta. Move away at once."]},{id:"cava",name:["الوريد الأجوف الخلفي","Caudal vena cava"],place:["بجوار الأبهر على يمينه، ويسير نحو الرأس إلى الكبد.","Beside the aorta on its right, running forwards to the liver."],src:[["Y","142"],["V","2110"]],danger:["هذا الوريد الأجوف الخلفي. ابتعد فوراً.","This is the caudal vena cava. Move away at once."]},{id:"spleen",name:["الطحال","Spleen"],place:["في الربع الأمامي الأيسر من البطن. رأسه مثبت بالمعدة، وذيله حر ويمتد فوق الخط الأوسط خلف الأضلاع.","In the left cranial quarter. Its head is tied to the stomach; its tail is free and lies across the midline just behind the ribs."],src:[["V","1551"]],danger:["هذا الطحال، وهو ينزف بسهولة.","This is the spleen. It bleeds easily."]},{id:"stomach",name:["المعدة","Stomach"],place:["خلف الكبد. يدخلها المريء من اليسار، ويخرج منها الاثنا عشر نحو اليمين.","Behind the liver. The oesophagus enters on the left, the duodenum leaves towards the right."],src:[["V","1700"],["V","1731"]]},{id:"liver",name:["الكبد","Liver"],place:["خلف الحجاب الحاجز وملاصق لمعظمه. وفي فصه المذنب حفرة للكلية اليمنى.","Behind the diaphragm, touching most of it. Its caudate lobe has a hollow for the right kidney."],src:[["V","1592"],["V","2184"]]},{id:"linea",name:["الخط الأبيض","Linea alba"],place:["شريط ليفي على الخط الأوسط بين العضلتين المستقيمتين، من الرهابة إلى الارتفاق العاني. عريض أمام السرة، ويضيق ويثخن خلفها.","A fibrous band on the midline between the two rectus muscles, from the xiphoid to the pelvic symphysis. Wide in front of the umbilicus, narrower and thicker behind it."],care:["الفتح فيه لا يقطع عضلة، ولذلك نزفه قليل.","Entering here divides no muscle, so it bleeds little."],src:[["V","1564"],["V","1604"]]},{id:"rectus",name:["العضلة المستقيمة البطنية وغمدها","Rectus abdominis and its sheath"],place:["على جانبي الخط الأبيض، من غضروف الضلع الأول إلى حافة العانة. ويغطيها من الخارج الغمد الخارجي.","On both sides of the linea alba, from the first costal cartilage to the pubis, covered on the outside by the external sheath."],care:["الغمد الخارجي هو الطبقة التي تحمل قوة الغلق.","The external sheath is the layer that holds the closure."],src:[["V","1564-1565"]]},{id:"umbilicus",name:["السرة","Umbilicus"],place:["ندبة في الخط الأبيض على مستوى آخر الأضلاع.","A scar in the linea alba at the level of the last ribs."],care:["بداية قياس الشق.","Where you start measuring the incision."],src:[["V","1604"],["V","2114"]]},{id:"pubis",name:["حافة العانة","Brim of the pubis"],place:["نهاية جدار البطن من الخلف، وفوقها مباشرة المثانة.","The back end of the abdominal wall, with the bladder just in front."],care:["نهاية قياس الشق.","Where the measurement ends."],src:[["V","1564"],["V","2114"]]},{id:"lastrib",name:["آخر ضلع","Last rib"],place:["الضلع الثالث عشر. قرب أعلاه من جهة الظهر يثبت الرباط المعلّق للمبيض.","The 13th rib. The suspensory ligament of the ovary is anchored near its dorsal part."],src:[["V","2109"],["Y","225"]]},{id:"spine",name:["العمود الفقري","Spine"],place:["سقف البطن من جهة الظهر. والكلبة هنا مستلقية على ظهرها.","The dorsal roof of the abdomen. Here the dog lies on its back."],src:[["V","2184"]]},{id:"skin",name:["الجلد","Skin"],place:["يُحلق ويُعقم من أمام الرهابة إلى خلف العانة حتى يمكن توسيع الشق فوراً.","Clipped and prepared from in front of the xiphoid to behind the pubis, so the incision can be extended at once."],src:[["V","2114"],["C","259"]]}],$v={ghostSkin:1,ghostWall:1,omentum:0,gut:0,bones:0},Ke=i=>({kind:"tap",...i}),Sl={key:"spay-dog",model:{kind:"spay",species:"dog"},codes:["COL-uro-ohe_dog"],title:["تعقيم أنثى الكلب: محاكاة ثلاثية الأبعاد","Spaying a bitch: 3D simulation"],intro:["الكلبة مستلقية على ظهرها ورأسها إلى أعلى الشاشة، فيمينها على يسار الشاشة. أدر النموذج بإصبع، وكبّره بإصبعين، والمس أي عضو لتعرف موضعه.","The dog lies on its back with its head at the top, so its right side is on the left of the screen. Turn the model with one finger, zoom with two, and touch any organ to learn where it lies."],start:$s,structures:ma,steps:[{id:"anatomy",title:["اعرف المكان قبل الشق","Know the place before you cut"],text:["المبيض مربوط من ثلاث جهات: الرباط المعلّق إلى الأمام، والسويقة الوعائية إلى الظهر، والرباط الخاص إلى قرن الرحم. ومهمتك أن تحرر الأول وتربط الثانية وتخرج الثالث مع الرحم.","The ovary is held on three sides: the suspensory ligament in front, the vascular pedicle dorsally, and the proper ligament to the uterine horn. You free the first, tie the second and take the third out with the uterus."],src:[["Y","225"],["V","2109"]],place:["المبيضان خلف الكليتين. اليمنى أقرب إلى الرأس من اليسرى. والرحم على الخط الأوسط بين المثانة والقولون.","The ovaries lie behind the kidneys; the right kidney is nearer to the head than the left. The uterus is on the midline between bladder and colon."],placeSrc:[["V","2109"],["V","2184"],["Y","225"]],view:{pos:[0,5.7,2.3],at:[0,-.2,.42]},set:{...$s,colonPull:0},labels:["kidneyR","suspR","pedicleR","uterus","bladder","kidneyL","hornL","broad","colon"],tasks:[Ke({tool:"look",target:["ovaryR"],ask:["المس المبيض الأيمن.","Touch the right ovary."],done:["صحيح. خلف الكلية اليمنى مباشرة.","Right. Just behind the right kidney."]}),Ke({tool:"look",target:["ureterL","ureterR"],ask:["المس أحد الحالبين.","Touch one of the ureters."],done:["صحيح. لاحظ قربه من قاعدة السويقة ومن عنق الرحم.","Right. See how close it is to the base of the pedicle and to the cervix."]}),Ke({tool:"look",target:["cervix"],ask:["المس عنق الرحم.","Touch the cervix."],done:["صحيح. أمامه مباشرة ستضع رباط جسم الرحم.","Right. The ligature of the uterine body goes just in front of it."]})]},{id:"plan",title:["حدد موضع الشق","Plan the incision"],text:["قسّم المسافة من السرة إلى حافة العانة إلى ثلاثة أثلاث. في الكلبة البالغة أكثر من 5 أشهر يكون الشق في الثلث الأمامي، لأن إخراج المبيضين أصعب من إخراج جسم الرحم.","Divide the distance from umbilicus to pubic brim into thirds. In a bitch older than 5 months the incision goes in the cranial third, because the ovaries are harder to bring out than the uterine body."],src:[["V","2114"],["F","729-730"]],place:["على الخط الأوسط تماماً، فوق الخط الأبيض. السرة على مستوى آخر الأضلاع.","Exactly on the midline over the linea alba. The umbilicus is level with the last ribs."],placeSrc:[["V","1604"]],view:{pos:[0,5.6,2.7],at:[0,.4,.6]},set:{ghostSkin:0,ghostWall:0,omentum:1,gut:1,bones:0},labels:["umbilicus"],tasks:[Ke({tool:"scalpel",target:["zone-cranial"],ask:["في أي ثلث تفتح؟ المس مكان الشق.","Which third do you open? Touch the place."],done:["صحيح. الثلث الأمامي في الكلبة البالغة.","Right. The cranial third in an adult bitch."],set:{drape:1},candidates:[{id:"zone-cranial"},{id:"zone-middle",why:["الثلث الأوسط للقطط وللجراء قبل البلوغ. في الكلبة البالغة سيصعب عليك إخراج المبيضين.","The middle third is for cats and for puppies before puberty. In an adult bitch the ovaries would be hard to bring out."]},{id:"zone-caudal",why:["الثلث الخلفي للقطيطات قبل البلوغ. هنا أنت فوق المثانة وبعيد عن المبيضين.","The caudal third is for kittens before puberty. Here you are over the bladder, far from the ovaries."]}]})]},{id:"skin",title:["اقطع الجلد وما تحته","Cut skin and subcutis"],text:["شق واحد بطول 4 إلى 8 سم خلال الجلد والدهن حتى ترى الخط الأبيض. لا تسلخ الدهن جانبياً عن الصفاق.","One cut of 4 to 8 cm through skin and fat down to the linea alba. Do not strip the fat sideways off the fascia."],src:[["F","730"],["C","260"]],place:["الطبقات من الخارج إلى الداخل: الجلد، ثم الدهن تحت الجلد، ثم الخط الأبيض، ثم الصفاق.","Layers from outside in: skin, subcutaneous fat, linea alba, peritoneum."],placeSrc:[["V","1564-1565"]],view:{pos:[0,3.9,1.7],at:[0,.7,.1]},labels:[],tasks:[{kind:"drag",tool:"scalpel",path:"line-skin",drives:"skinCut",ask:["ضع إصبعك على بداية الخط واسحب المشرط إلى نهايته.","Put your finger on the start of the line and draw the scalpel to its end."],done:["ظهر الخط الأبيض في قاع الجرح.","The linea alba shows at the bottom of the wound."],set:{skinOpen:.5}}]},{id:"linea",title:["افتح الخط الأبيض","Open the linea alba"],text:["ارفع الخط الأبيض بالملقط بعيداً عن الأحشاء، واثقبه وحدّ المشرط إلى أعلى. تحسس من الداخل بحثاً عن التصاقات، ثم أطل الفتحة بالمقص.","Lift the linea alba with forceps away from the organs and stab it with the blade facing up. Feel inside for adhesions, then lengthen the opening with scissors."],src:[["F","730"],["C","260"]],place:["الشريط الأبيض بين العضلتين المستقيمتين. وخلف السرة يضيق، فالبقاء عليه يحتاج دقة.","The white band between the two rectus muscles. Behind the umbilicus it narrows, so staying on it needs care."],placeSrc:[["V","1564"],["V","1604"]],view:{pos:[.1,2.9,1.3],at:[0,.7,.08]},labels:["linea"],tasks:[Ke({tool:"scalpel",target:["site-stab","linea"],ask:["أين تثقب جدار البطن؟","Where do you stab the abdominal wall?"],done:["صحيح. على الخط الأوسط دون قطع عضلة.","Right. On the midline, dividing no muscle."],set:{wallCut:.12,wallOpen:.1},candidates:[{id:"site-stab"},{id:"site-side",why:["هنا العضلة المستقيمة: ستنزف وتلتئم أسوأ. ابقَ على الخط الأبيض.","This is the rectus muscle: it bleeds. Stay on the linea alba."]}]}),{kind:"drag",tool:"scissors",path:"line-linea",drives:"wallCut",from:.12,ask:["أطل الفتحة بالمقص على طول الخط الأبيض.","Lengthen the opening with scissors along the linea alba."],done:["دخلت البطن. أول ما تراه هو الثرب.","You are in. The first thing you see is the omentum."],set:{skinOpen:1,wallOpen:1}}]},{id:"find",title:["اعثر على قرن الرحم","Find the uterine horn"],text:["ادفع الثرب والأمعاء نحو الرأس. مرّر خطاف التعقيم على باطن جدار البطن خلف الكلية بمسافة 2 إلى 3 سم، ثم أدره نحو الخط الأوسط وارفع بلطف.","Push omentum and bowel towards the head. Slide the spay hook along the inside of the body wall 2 to 3 cm behind the kidney, turn it towards the midline and lift gently."],src:[["Y","225"],["F","730"]],warn:{text:["إذا شعرت بمقاومة قوية على الخطاف فتوقف، فقد يكون الحالب.","If the hook meets firm resistance, stop: it may be the ureter."],src:[["C","260"]]},place:["قرن الرحم أبعد الأعضاء إلى الجانب، ملاصق لجدار البطن خلف الكلية. والحالب أعمق منه وأقرب إلى الخط الأوسط.","The horn is the most lateral organ, against the body wall behind the kidney. The ureter is deeper and nearer to the midline."],placeSrc:[["Y","225"],["Y","142"]],view:{pos:[.3,3.6,1.6],at:[.1,.3,.2]},labels:["omentum"],tasks:[Ke({tool:"finger",target:["omentum","intestine"],ask:["ادفع الثرب نحو الرأس: المسه داخل الجرح.","Push the omentum towards the head: touch it in the wound."],done:["انكشف عمق البطن. جعلنا الجدار شفافاً لترى ما تحته.","The depth is in view. The wall is now see-through to show you what lies beneath."],set:{...$v}}),Ke({tool:"hook",target:["hornL"],ask:["التقط قرن الرحم الأيسر بالخطاف.","Catch the left uterine horn with the hook."],done:["صحيح. تأكد منه بتفرعه والوعاء على طوله.","Right. Confirm it by its fork and the vessel along it."],set:{liftL:.32}})]},{id:"suspensory",title:["حرّر الرباط المعلّق","Free the suspensory ligament"],text:["أمسك المبيض نفسه لا القرن، وشدّه إلى الخلف حتى يصبح الرباط شريطاً مشدوداً. اضغط بالسبابة عليه إلى أسفل وخلف بضغط ثابت، في أبعد نقطة عن المبيض، حتى ينقطع بفرقعة خفيفة.","Hold the ovary itself, not the horn, and draw it back until the ligament is a tight band. Press on it down and back with the index finger, steadily and as far from the ovary as you can, until it gives with a soft pop."],src:[["Y","226"],["V","2114-2115"]],warn:{text:["لا تحرّك إصبعك يميناً ويساراً، فذلك يمزق أوعية السويقة.","Do not rub from side to side: that tears the vessels of the pedicle."],src:[["C","260"]]},place:["يمتد من المبيض نحو آخر ضلع بجانب الكلية من الخارج. والأوعية إلى الداخل منه.","It runs from the ovary towards the last rib, lateral to the kidney. The vessels are medial to it."],placeSrc:[["Y","225"],["V","2115"]],view:{pos:[1.9,2.7,1],at:[.42,0,-.25]},set:{bones:1},labels:["suspL","kidneyL","pedicleL","lastrib"],tasks:[{kind:"hold",tool:"finger",target:["suspL"],ms:1700,drives:"suspL",from:1,to:.55,ask:["اضغط على الرباط المعلّق الأيسر واستمر حتى ينقطع.","Press on the left suspensory ligament and keep pressing until it gives."],done:["انقطع الرباط وخرج المبيض من الجرح.","The ligament gave way and the ovary comes out of the wound."],set:{suspL:0,liftL:1,bones:0}}]},{id:"clamps",title:["اعزل السويقة واقبض عليها","Isolate and clamp the pedicle"],text:["افتح نافذة في الرباط العريض خلف أوعية المبيض مباشرة. ثم ضع ثلاثة ملاقط: الأول في أعمق نقطة، والثاني فوقه بـ1 إلى 2 سم، والثالث بجوار المبيض دون أن يمسك نسيجه.","Open a window in the broad ligament just behind the ovarian vessels. Then place three clamps: the first as deep as possible, the second 1 to 2 cm above it, the third next to the ovary without catching it."],src:[["V","2114"],["Y","226"]],warn:{text:["ارفع السويقة أثناء إغلاق الملقط الأعمق حتى لا يدخل الحالب بين فكيه.","Lift the pedicle while closing the deepest clamp, so that the ureter stays out of its jaws."],src:[["Y","226"]]},place:["السويقة بين الأبهر والمبيض. قاعدتها قرب الكلية، وهناك يمر الحالب.","The pedicle runs between aorta and ovary. Its base is near the kidney, where the ureter passes."],placeSrc:[["V","2109"],["Y","225"]],view:{pos:[1.5,2.9,2.3],at:[.3,1,.12]},set:{ghostSkin:0,ghostWall:0},labels:["ovaryL","pedicleL","hornL"],tasks:[Ke({tool:"clamp",target:["site-windowL"],ask:["أين تفتح النافذة في الرباط العريض؟","Where do you open the window in the broad ligament?"],done:["صحيح. كل أوعية المبيض أصبحت أمام النافذة.","Right. All the ovarian vessels are now in front of the window."],set:{windowL:1},src:[["V","2116"]],candidates:[{id:"site-windowL"},{id:"site-cranialL",why:["هذا داخل مسراق المبيض نفسه: ستبقى أوعية خلف النافذة دون ربط وتنزف عند قطع الرباط العريض.","This is through the mesovarium itself: vessels behind the window stay untied and bleed when the broad ligament is cut."]}]}),Ke({tool:"clamp",target:["site-c1L"],ask:["ضع الملقط الأول.","Place the first clamp."],done:["الملقط الأعمق يهرس أخدوداً يجلس فيه الرباط.","The deepest clamp crushes a groove for the ligature."],set:{c1L:1},candidates:[{id:"site-c1L"},{id:"site-c2L",why:["ابدأ بالأعمق، وإلا لن يبقى مكان للرباط تحته.","Start with the deepest, or no room is left for the ligature."]},{id:"site-c3L",why:["هذا مكان الملقط الثالث بجوار المبيض. ابدأ بالأعمق.","This is the place of the third clamp, by the ovary. Start with the deepest."]}]}),Ke({tool:"clamp",target:["site-c2L"],ask:["ضع الملقط الثاني.","Place the second clamp."],done:["المسافة بين الأول والثاني تكفي للرباط النافذ.","The gap between the first two leaves room for the transfixing ligature."],set:{c2L:1},candidates:[{id:"site-c2L"},{id:"site-c3L",why:["بقي مكان الملقط الأوسط أولاً.","The middle clamp comes first."]}]}),Ke({tool:"clamp",target:["site-c3L"],ask:["ضع الملقط الثالث.","Place the third clamp."],done:["يمنع الثالث رجوع الدم من جهة المبيض.","The third stops back-bleeding from the ovary."],set:{c3L:1},candidates:[{id:"site-c3L"}]})]},{id:"ligate",title:["اربط السويقة مرتين","Ligate the pedicle twice"],text:["ارفع الملقط الأعمق وأنت تشد الرباط الدائري داخل الأخدود الذي تركه. ثم ضع رباطاً نافذاً بينه وبين الملقط التالي حتى لا ينزلق.","Take off the deepest clamp while tightening an encircling ligature into its groove. Then place a transfixing ligature between it and the next clamp so that it cannot slip."],src:[["V","2114-2115"],["Y","226"]],warn:{text:["الرباط الملاصق للملقط أو المشدود إلى أعلى أثناء العقد يبقى رخواً، وقد ينزف نزفاً خطيراً.","A ligature set too close to a clamp, or pulled upward while tying, stays loose and may bleed dangerously."],src:[["V","2116"]]},place:["الرباط الأول في أعمق نقطة من جهة الأبهر، والثاني أقرب إلى المبيض.","The first ligature is deepest, towards the aorta; the second is nearer to the ovary."],placeSrc:[["V","2115"]],view:{pos:[1.2,2.5,2],at:[.28,1,.1]},labels:["pedicleL","ovaryL"],tasks:[Ke({tool:"suture",target:["site-c1L"],ask:["أين يجلس الرباط الأول؟","Where does the first ligature sit?"],done:["رُفع الملقط الأول وجلس الرباط في أخدوده.","The first clamp is off and the ligature sits in its groove."],set:{c1L:0,ligAL:1},candidates:[{id:"site-c1L"},{id:"site-c3L",why:["هذا بجوار المبيض، وسيُقطع مع ما يخرج. اربط من جهة الأبهر.","This is by the ovary and leaves with it. Tie on the side of the aorta."]}]}),Ke({tool:"suture",target:["site-ligBL"],ask:["ضع الرباط النافذ.","Place the transfixing ligature."],done:["رباطان بينك وبين النزف.","Two ligatures now stand between you and bleeding."],set:{ligBL:1},candidates:[{id:"site-ligBL"},{id:"site-lowL",why:["أعمق من الرباط الأول تقترب من الحالب. ضعه فوق الأول.","Below the first tie you come close to the ureter. Place it above."]}]})]},{id:"cut",title:["اقطع وافحص الجدعة","Cut and check the stump"],text:["اقطع بين الملقط الثاني والثالث. أمسك حافة الجدعة بملقط الأنسجة لا من الخيط، ثم افتح الملقط ببطء. إذا بقيت جافة فأنزلها إلى البطن ثم اتركها.","Cut between the second and third clamps. Hold the edge of the stump with thumb forceps, not by the suture, and open the clamp slowly. If it stays dry, lower it into the abdomen and only then let go."],src:[["V","2116"],["Y","226-228"],["C","261"]],place:["تعود الجدعة إلى مكانها خلف الكلية. تذكر موضعها، فستعود لتفحصه قبل الإغلاق.","The stump returns to its place behind the kidney. Remember it: you will look there again before closing."],placeSrc:[["V","2109"],["C","262"]],view:{pos:[1.2,2.5,2.1],at:[.3,1.05,.12]},labels:["ovaryL"],tasks:[Ke({tool:"scalpel",target:["site-cutL"],ask:["أين تقطع السويقة؟","Where do you cut the pedicle?"],done:["قُطعت السويقة، والملقط الثاني ما زال يمسك الجدعة.","The pedicle is divided; the second clamp still holds the stump."],set:{cutL:1},candidates:[{id:"site-cutL"},{id:"site-ligBL",why:["لو قطعت هنا لقطعت الأربطة وبقيت الأوعية مفتوحة.","Cutting here goes through the ligatures and leaves the vessels open."]}]}),Ke({tool:"thumb",target:["site-edgeL"],ask:["من أين تمسك الجدعة قبل فتح الملقط؟","Where do you hold the stump before opening the clamp?"],done:["صحيح. فُتح الملقط والجدعة جافة، فأعدها إلى البطن.","Right. The clamp is open and the stump is dry, so it goes back into the abdomen."],set:{c2L:0,dropL:1},candidates:[{id:"site-edgeL"},{id:"site-knotL",why:["لا تمسك من الخيط: ستسحب العقدة.","Not by the suture: you would pull the knot off."]}]})]},{id:"right",title:["كرّر في الجهة اليمنى","Repeat on the right side"],text:["تتبّع القرن الأيسر إلى الخلف حتى التفرع، ثم تتبّع القرن الأيمن إلى الأمام حتى المبيض الأيمن. وكرّر الخطوات نفسها بالترتيب نفسه.","Follow the left horn back to the fork, then the right horn forwards to the right ovary. Repeat the same steps in the same order."],src:[["V","2116"]],warn:{text:["النسيج المبيضي المتروك يكون في الجهة اليمنى أكثر. تأكد من خروج المبيض كاملاً.","Ovarian tissue is left behind more often on the right. Make sure the whole ovary is out."],src:[["M","694"]]},place:["الكلية اليمنى أقرب إلى الرأس من اليسرى، والمبيض الأيمن خلفها. والاثنا عشر النازل يغطيهما.","The right kidney lies nearer to the head than the left, with the right ovary behind it. The descending duodenum covers them."],placeSrc:[["V","2184"],["V","2109"],["Y","142"]],view:{pos:[-1.5,3.8,2.5],at:[-.1,.5,.05]},set:{ghostSkin:1,ghostWall:1},labels:["ovaryR","kidneyR","suspR","pedicleR"],tasks:[Ke({tool:"finger",target:["hornR"],ask:["المس القرن الأيمن لتتبعه إلى المبيض.","Touch the right horn to follow it to the ovary."],done:["وصلت إلى المبيض الأيمن.","You have reached the right ovary."],set:{liftR:.32}}),{kind:"play",tool:"look",button:["نفّذ الجهة اليمنى","Perform the right side"],ask:["شاهد الخطوات نفسها متتابعة في الجهة اليمنى.","Watch the same steps in order on the right side."],done:["خرج المبيضان. بقي الرباط العريض وجسم الرحم.","Both ovaries are out. The broad ligament and the uterine body remain."],frames:[{suspR:.5},{suspR:0,liftR:1},{windowR:1},{c1R:1},{c2R:1},{c3R:1},{c1R:0,ligAR:1},{ligBR:1},{cutR:1},{c2R:0},{dropR:1}]}]},{id:"broad",title:["حرّر الرباط العريض","Free the broad ligament"],text:["مزّقه أو اقطعه من المبيض إلى جسم الرحم، بموازاة الرحم وإلى الخارج من أوعيته، حتى تبقى الأوعية مع الرحم. ويُربط إذا كانت الكلبة في شبق أو حاملاً.","Tear or cut it from the ovary to the uterine body, parallel to the uterus and lateral to its vessels, so that they stay with the uterus. Ligate it if the bitch is in heat or pregnant."],src:[["V","2116"],["Y","228"]],place:["بين قرن الرحم وجدار البطن. وقرب جسم الرحم يسير الحالبان عند قاعدته.","Between the horn and the body wall. Near the uterine body the ureters run at its base."],placeSrc:[["V","2109"],["Y","228"]],view:{pos:[1.5,3.4,2.2],at:[.2,.3,.6]},labels:["broad","uterineArtery","ureterL"],tasks:[{kind:"drag",tool:"finger",path:"broadL",drives:"broad",from:1,to:0,ask:["اتبع الخط من النافذة إلى جسم الرحم.","Follow the line from the window to the uterine body."],done:["تحرر القرنان، والأوعية بقيت مع الرحم.","Both horns are free and the vessels stay with the uterus."],set:{uterusLift:1,extend:1}}]},{id:"body",title:["اربط جسم الرحم واقطعه","Ligate and divide the uterine body"],text:["شدّ الرحم بلطف وتحسس عنق الرحم. ضع رباطين أمامه مباشرة بينهما 2 إلى 5 ملم، يشملان شرياني الرحم. ضع ملقطاً أمام مكان القطع، ثم اقطع أمام الرباط الأمامي بـ5 ملم.","Draw the uterus out gently and feel for the cervix. Place two ligatures just in front of it, 2 to 5 mm apart, taking in both uterine arteries. Clamp cranial to the cut, then divide 5 mm in front of the cranial ligature."],src:[["V","2116"],["F","730"],["C","262"]],warn:{text:["شاهد عنق المثانة قبل العقد، فالحالبان بجوار عنق الرحم. ووسّع الشق إلى الخلف إذا لم تره بوضوح.","See the bladder neck before you tie: the ureters are beside the cervix. Extend the incision if the view is poor."],src:[["C","262"],["V","2114"],["V","2117"]]},place:["جسم الرحم بين المثانة والقولون. وعلى جانبيه شريانا الرحم القادمان من الشريان المهبلي.","The uterine body lies between bladder and colon, with a uterine artery from the vaginal artery on each side."],placeSrc:[["Y","225"],["V","2110"]],view:{pos:[.9,2.9,2.9],at:[0,.6,.72]},labels:["uterus","cervix","bladder","uterineArtery"],tasks:[Ke({tool:"suture",target:["site-lig1"],ask:["أين تضع الرباط الأول لجسم الرحم؟","Where does the first ligature of the uterine body go?"],done:["صحيح. أمام عنق الرحم مباشرة.","Right. Just cranial to the cervix."],set:{ligU1:1},candidates:[{id:"site-lig1"},{id:"site-cervix",why:["هذا عنق الرحم نفسه: لا ينضغط جيداً، والحالبان بجواره.","This is the cervix itself: it does not compress well, and the ureters are beside it."]},{id:"site-bif",why:["قرب التفرع مكان الربط في القطة. في الكلبة اربط أمام عنق الرحم.","Near the fork is the place in cats. In the bitch tie just in front of the cervix."]}]}),Ke({tool:"suture",target:["site-lig2"],ask:["ضع الرباط الثاني أمام الأول.","Place the second ligature in front of the first."],done:["رباطان يشملان الشريانين في الجهتين.","Two ligatures that take in the artery on each side."],set:{ligU2:1,clampU:1},candidates:[{id:"site-lig2"}]}),Ke({tool:"scalpel",target:["site-cutU"],ask:["أين تقطع جسم الرحم؟","Where do you divide the uterine body?"],done:["خرج الرحم والمبيضان. افتح كل جراب وتأكد من مبيض كامل.","Uterus and ovaries are out. Open each bursa and check for a whole ovary."],set:{cutU:1,removed:1},candidates:[{id:"site-cutU"},{id:"site-near",why:["بين الرباطين أو ملاصقاً لهما سينزلق الرباط. اترك 5 ملم.","Between the ligatures or right against them, they slip off. Leave 5 mm."]},{id:"site-bif",why:["أمام الملقط سيتسرب محتوى الرحم. اقطع بين الملقط والرباط.","In front of the clamp the uterus leaks. Cut between clamp and ligature."]}]})]},{id:"inspect",title:["ابحث عن النزف قبل الإغلاق","Look for bleeding before closing"],text:["افحص ثلاثة أماكن: السويقة اليمنى والسويقة اليسرى وجدعة الرحم. وسيلتك هي الأمعاء نفسها: اسحبها بمسراقها فتنكشف كل جهة.","Check three places: right pedicle, left pedicle and uterine stump. Your retractor is the bowel itself: drawn over with its mesentery, it opens up each side."],src:[["V","2116"],["F","730"],["C","262"]],warn:{text:["إذا وجدت نزفاً فارفع الوعاء بملقط غير مسنن قبل القبض عليه. لا تقبض عشوائياً، فالحالب هناك.","If a vessel bleeds, lift it with non-toothed forceps before clamping. Never clamp blindly: the ureter is there."],src:[["V","2116"],["Y","235"]]},place:["السويقتان خلف الكليتين، وجدعة الرحم بين المثانة والقولون.","The pedicles are behind the kidneys, the uterine stump between bladder and colon."],placeSrc:[["V","2109"],["Y","225"]],view:{pos:[0,4.4,2.3],at:[0,0,.35]},set:{uterusLift:0},labels:["kidneyR","kidneyL","pedicleR","pedicleL","bladder"],tasks:[Ke({tool:"finger",target:["duodenum"],ask:["أي جزء من الأمعاء تسحبه لترى السويقة اليمنى؟","Which part of the bowel do you draw over to see the right pedicle?"],done:["الاثنا عشر إلى اليسار: السويقة اليمنى جافة.","Duodenum to the left: the right pedicle is dry."],set:{duodPull:1}}),Ke({tool:"finger",target:["colon"],ask:["والآن السويقة اليسرى: ماذا تسحب؟","Now the left pedicle: what do you draw over?"],done:["القولون إلى اليمين: السويقة اليسرى جافة.","Colon to the right: the left pedicle is dry."],set:{duodPull:0,colonPull:1}}),Ke({tool:"finger",target:["bladder"],ask:["اكشف جدعة الرحم: ماذا تقلب إلى الخلف؟","Show the uterine stump: what do you turn back?"],done:["خلف المثانة تظهر الجدعة جافة وعليها الرباطان.","Behind the bladder the stump is dry, with both ligatures on it."],set:{colonPull:0,bladderFlip:1}})]},{id:"close",title:["أغلق في ثلاث طبقات","Close in three layers"],text:["عدّ الشاش أولاً. خذ الغمد الخارجي للعضلة المستقيمة في كل غرزة وقلّل من أخذ العضلة، ثم أغلق ما تحت الجلد لإزالة الفراغ، ثم الجلد.","Count the swabs first. Take the external rectus sheath in every bite and as little muscle as you can, then close the subcutis to remove dead space, then the skin."],src:[["V","2116"],["C","262"]],place:["من الداخل إلى الخارج: الغمد الخارجي عند الخط الأبيض، ثم الدهن تحت الجلد، ثم الجلد.","From inside out: external sheath at the linea alba, subcutaneous fat, skin."],placeSrc:[["V","1564-1565"]],view:{pos:[.2,3.3,1.8],at:[0,.6,.22]},set:{bladderFlip:0,ghostSkin:0,ghostWall:0,omentum:1,gut:1},labels:[],tasks:[{kind:"choice",tool:"suture",ask:["أي طبقة تحمل قوة الغلق؟","Which layer holds the closure?"],done:["صحيح: الغمد الخارجي للعضلة المستقيمة.","Right: the external rectus sheath."],options:[{text:["الصفاق","Peritoneum"],why:["الصفاق لا يحمل قوة الغلق.","The peritoneum does not hold the closure."]},{text:["الغمد الخارجي للمستقيمة","External rectus sheath"],ok:!0,why:["",""]},{text:["العضلة المستقيمة","Rectus muscle"],why:["العضلة لا تحمل الغرز. قلّل من أخذها.","Muscle does not hold sutures. Take as little as possible."]}]},Ke({tool:"suture",target:["wound","linea","site-stab","rectus","omentum","intestine"],ask:["أغلق جدار البطن: المس الجرح.","Close the abdominal wall: touch the wound."],done:["أُغلق الخط الأبيض، وكل غرزة تأخذ الغمد الخارجي.","The linea alba is closed, the external sheath in every bite."],set:{wallOpen:0,sutWall:1,skinOpen:.5}}),Ke({tool:"suture",target:["wound","linea","site-stab","rectus"],ask:["أغلق ما تحت الجلد.","Close the subcutis."],done:["أُغلق الفراغ تحت الجلد.","The dead space is closed."],set:{skinOpen:.12,sutSub:1}}),Ke({tool:"suture",target:["wound","skin","linea","site-stab","rectus"],ask:["أغلق الجلد.","Close the skin."],done:["انتهت العملية.","The operation is finished."],set:{skinOpen:0,sutSkin:1}})]}]},aa={...$s,hornsOut:0,swabs:0,ghostU:1,incU:0,incOpen:0,sac:1,cord1:0,cord2:0,cordCut:0,placenta:0,placentaGone:0,placentas:0,shrink:0,sutU:0,b0:0,b1:0,b2:0,b3:0,b4:0};for(const i of Object.keys(aa))(/^(lift|susp|window|c[123]|lig|cut|hold|drop)/.test(i)||["uterusLift","clampU","cutU","removed"].includes(i))&&delete aa[i];const mh={place:["من المبيض إلى الخلف حتى جسم الرحم، ممتلئ بالأجنة ومنتفخ عند كل جنين، ويملأ معظم البطن.","From the ovary back to the uterine body, full of fetuses and bulging at each one. It takes up most of the abdomen."],care:["احمله على راحتي يديك: أطراف الأصابع قد تثقب الجدار. ولا تدع القرن الثقيل ينزلق عن الطاولة.","Carry it on your palms: fingertips can go through the wall. Do not let the heavy horn slide off the table."],src:[["C","271"],["V","2109-2110"]],danger:void 0},Zv={hornL:mh,hornR:mh,uterus:{place:["على الخط الأوسط بين القرنين وعنق الرحم. وجهه البطني هو ما تراه بعد إخراج الرحم.","On the midline between the horns and the cervix. Its ventral face is what you see once the uterus is out."],care:["هنا الشق المعتاد: على الخط الأوسط أصغر الأوعية، ومن شق واحد تصل إلى القرنين.","The usual incision goes here: the midline has the smallest vessels, and one cut reaches both horns."],src:[["V","2109-2110"],["Y","238"]]},uterineArtery:{place:["واحد على كل جانب من جسم الرحم، يسير نحو القرن.","One on each side of the uterine body, running towards the horn."],care:["ابقَ على الخط الأوسط حتى تبتعد عن الشريانين.","Stay on the midline to keep away from both arteries."],src:[["V","2109-2110"]],danger:["هذا شريان الرحم على جانب الجسم. الشق هنا ينزف بشدة. عد إلى الخط الأوسط.","This is the uterine artery on the side of the body. A cut here bleeds heavily. Go back to the midline."]},cava:{care:["يضغط عليه الرحم الثقيل والأم على ظهرها، فيقل الدم العائد إلى القلب.","With the mother on her back the heavy uterus presses on it, and less blood returns to the heart."],src:[["C","270"],["M","676"],["Y","238"]],danger:void 0}},Kv=[{id:"fetus",name:["الجنين","Fetus"],place:["داخل غشائه في قرن الرحم. رسمنا خمسة أجنة، والعدد الحقيقي يختلف.","In its sac inside the uterine horn. We drew five; the real number differs."],care:["يُدفع نحو الفتحة من خلفه، من جهة المبيض.","It is milked to the opening from behind, on the ovary side."],src:[["F","738"],["C","271"]],danger:["تحت هذا الموضع جنين. لا تقطع فوقه.","A fetus lies here. Do not cut over it."]},{id:"placenta",name:["المشيمة","Placenta"],place:["ملتصقة ببطانة الرحم حول الجنين. رسمناها شريطاً داكناً.","Attached to the lining of the uterus round the fetus. We drew it as a dark band."],care:["تُسحب بلطف من حبلها. نزعها بالقوة يسبب نزفاً شديداً.","Drawn out gently by its cord. Tearing it off causes heavy bleeding."],src:[["C","271-272"],["F","738"]]},{id:"umbilical",name:["الحبل السري","Umbilical cord"],place:["من بطن الجنين إلى المشيمة.","From the belly of the fetus to the placenta."],care:["يُقبض بملقطين ويُقطع بينهما، ويبقى 1 إلى 4 سم على المولود.","Clamped twice and cut between, leaving 1 to 4 cm on the newborn."],src:[["F","738"],["C","271"],["M","676"]]},{id:"swabs",name:["الشاش المبلل","Wet swabs"],place:["حول الرحم على حواف الجرح.","Round the uterus, on the edges of the wound."],care:["سجّل عدده الآن وطابقه قبل الإغلاق.","Write down the number now and match it before closing."],src:[["C","271-274"]]},{id:"uterusWound",name:["فتحة الرحم","Opening in the uterus"],place:["على الوجه البطني لجسم الرحم في الخط الأوسط، أمام عنق الرحم.","On the ventral face of the uterine body in the midline, in front of the cervix."],care:["يجب أن تكفي لخروج الرأس دون أن تتمزق.","It must be long enough for the head to pass without tearing."],src:[["V","2109-2110"],["Y","238"],["M","676"]]}],to=Sl.steps.find(i=>i.id==="close"),no={pos:[.9,4.1,3.4],at:[.08,.95,.5]},io={pos:[.9,3.5,3.1],at:[.12,1.1,.82]},Jv={hornsOut:1,swabs:1};function Bu(i){const e=i==="cat",t=e?["الصغير","kitten"]:["الجرو","puppy"],n=e?["القطة","queen"]:["الكلبة","bitch"],s=[{id:"anatomy",title:["اعرف المكان قبل الشق","Know the place before you cut"],text:[`الرحم الحامل يملأ البطن ويلاصق جدار البطن من الداخل. وهو ثقيل، فيضغط على الوريد الأجوف الخلفي ما دامت ${n[0]} على ظهرها.`,`The pregnant uterus fills the abdomen and lies against the inside of the wall. It is heavy, so it presses on the caudal vena cava for as long as the ${n[1]} is on her back.`],src:[["C","270-271"],["M","676"]],place:["القرنان يمتدان من المبيضين إلى جسم الرحم على الخط الأوسط، ثم عنق الرحم خلفه. ويسير شريان الرحم على كل جانب من الجسم.","The horns run from the ovaries to the uterine body on the midline, with the cervix behind it. A uterine artery runs along each side of the body."],placeSrc:[["V","2109-2110"]],view:{pos:[.3,5,2.2],at:[0,0,.5]},set:{...aa},labels:["hornL","hornR","ovaryL","fetus","placenta","cava","bladder"],tasks:[Ke({tool:"look",target:["hornL","fetus"],ask:["المس قرن الرحم الأيسر.","Touch the left uterine horn."],done:["صحيح. كل انتفاخ فيه جنين.","Right. Each bulge holds a fetus."]}),Ke({tool:"look",target:["cava"],ask:["المس الوريد الذي يضغط عليه الرحم.","Touch the vein the uterus presses on."],done:["صحيح: الوريد الأجوف الخلفي. لذلك تختصر وقت الاستلقاء على الظهر.","Right: the caudal vena cava. That is why time on the back is kept short."]}),Ke({tool:"look",target:["ovaryR"],ask:["المس المبيض الأيمن: هنا نهاية القرن.","Touch the right ovary: the horn ends here."],done:["صحيح. ستصل أصابعك إلى هنا وأنت تبحث عن جنين منسي.","Right. Your fingers will reach this far when you look for a forgotten fetus."]})]},{id:"plan",title:["الوقت والوضعية","Time and position"],text:[`الوقت تحت التخدير يضر الصغار: اجعل المدة من بدء التخدير إلى أول شق أقل من 30 دقيقة. احلق وعقّم مبدئياً و${n[0]} مستيقظة، وجهّز فريق المواليد قبل البدء.${e?" قد تستريح القطة ساعات بين صغير وآخر وتبقى ولادتها طبيعية.":""}`,`Time under anaesthesia harms the litter: aim for less than 30 minutes from induction to the first cut. Clip and do the first scrub while the ${n[1]} is awake, and have the newborn team ready.${e?" A queen can rest for hours between kittens and still be normal.":""}`],src:e?[["C","266-270"],["M","676"]]:[["C","267-270"],["M","676"]],place:["الشق على الخط الأوسط، من أمام السرة بقليل نحو العانة، بين صفي الغدد الثديية.","The cut is on the midline, from just in front of the umbilicus towards the pubis, between the two rows of mammary glands."],placeSrc:[["C","270-271"],["M","676"]],view:{pos:[.3,4.6,2.6],at:[0,.4,.4]},set:{ghostSkin:0,ghostWall:0,ghostU:0,bones:0},labels:["umbilicus"],tasks:[{kind:"choice",tool:"look",ask:[`${n[0]} على ظهرها والرحم ثقيل. ماذا تفعل؟`,`The ${n[1]} is on her back and the uterus is heavy. What do you do?`],done:["صحيح. اختصر الوقت وارفع الصدر قليلاً لتحرير الحجاب.","Right. Keep the time short and raise the chest a little to free the diaphragm."],options:[{text:["أبقيها على ظهرها طوال التحضير","Keep her on her back for the whole preparation"],why:["يضغط الرحم على الوريد الأجوف كل هذا الوقت.","The uterus presses on the vena cava all that time."]},{text:e?["أختصر الاستلقاء على الظهر وأرفع الصدر قليلاً","Keep the time on her back short and raise the chest a little"]:["أختصر الاستلقاء على الظهر، وأميل الكلبة الكبيرة 10 إلى 15 درجة","Keep the time on her back short, and tilt a large dog 10 to 15 degrees"],ok:!0,why:["",""]},{text:["أرفع الحوض وأخفض الصدر","Raise the pelvis and lower the chest"],why:["هكذا يندفع الرحم نحو الحجاب ويصعب التنفس.","That pushes the uterus against the diaphragm and makes breathing harder."]}]},{kind:"choice",tool:"look",ask:["من أين يبدأ شق الجلد؟","Where does the skin incision start?"],done:["صحيح، ويمتد نحو العانة، وأطول إذا كان العدد كبيراً.","Right, and it runs towards the pubis, longer for a big litter."],options:[{text:["من أمام السرة بقليل","Just in front of the umbilicus"],ok:!0,why:["",""]},{text:["من منتصف المسافة بين السرة والعانة","Halfway between umbilicus and pubis"],why:["شق قصير لا يسمح بإخراج الرحم الحامل دون شد.","Too short: the pregnant uterus would have to be pulled out."]},{text:["من الخاصرة","In the flank"],why:["نحاكي هنا طريق الخط الأوسط الذي تصفه الكتب.","Here we simulate the midline approach the books describe."]}]}]},{id:"skin",title:["اقطع الجلد وما تحته","Cut skin and subcutis"],text:["شق على الخط الأوسط بين الغدد الثديية. اربط أو أغلق أوردة الضرع التي تعبر الشق.","Cut on the midline between the mammary glands. Tie or seal the milk veins that cross."],src:[["C","270-271"],["M","676"]],place:["من أمام السرة نحو العانة. وتحت الجلد مباشرة خط أبيض رقيق متمدد.","From in front of the umbilicus towards the pubis. Right beneath lies a thin, stretched linea alba."],placeSrc:[["C","270-271"]],view:{pos:[0,4.3,2.2],at:[0,.7,.35]},set:{drape:1},labels:[],tasks:[{kind:"drag",tool:"scalpel",path:"line-skin",drives:"skinCut",ask:["ضع إصبعك على بداية الخط واسحب المشرط إلى نهايته.","Put your finger on the start of the line and draw the scalpel to its end."],done:["ظهر الخط الأبيض في قاع الجرح.","The linea alba shows at the bottom of the wound."],set:{skinOpen:.5}}]},{id:"linea",title:["ارفع الخط الأبيض ثم افتحه","Lift the linea alba, then open it"],text:["ارفع الخط الأبيض جيداً قبل الثقب، ثم أطل الفتحة بالمقص.","Lift the linea alba well before you stab it, then lengthen the opening with scissors."],src:[["C","270-271"],["M","676"]],warn:{text:["الخط الأبيض رقيق والرحم ملاصق له. ثقب غير محمي قد يدخل الرحم.","The linea is thin and the uterus lies against it. An unguarded stab can enter the uterus."],src:[["C","270-271"],["M","676"]]},place:["بين العضلتين المستقيمتين، والرحم تحته مباشرة.","Between the two rectus muscles, with the uterus directly beneath."],placeSrc:[["V","1564"],["C","271"]],view:{pos:[.1,3.5,1.9],at:[0,.7,.33]},labels:["linea"],tasks:[Ke({tool:"scalpel",target:["site-stab","linea"],ask:["الخط الأبيض مرفوع بالملقط. أين تثقبه؟","The linea is lifted with forceps. Where do you stab it?"],done:["صحيح. على الخط الأوسط وبعيداً عن الرحم.","Right. On the midline and clear of the uterus."],set:{wallCut:.12,wallOpen:.1},candidates:[{id:"site-stab"},{id:"site-side",why:["هنا العضلة المستقيمة: ستنزف. ابقَ على الخط الأبيض.","This is the rectus muscle: it bleeds. Stay on the linea alba."]}]}),{kind:"drag",tool:"scissors",path:"line-linea",drives:"wallCut",from:.12,ask:["أطل الفتحة بالمقص على طول الخط الأبيض.","Lengthen the opening with scissors along the linea alba."],done:["انفتح البطن وظهر الرحم.","The abdomen is open and the uterus shows."],set:{skinOpen:1,wallOpen:1}}]},{id:"out",title:["أخرج الرحم على راحتيك","Bring the uterus out on your palms"],text:["احمل كل قرن على راحتي يديك وأخرجه. إذا لم يخرج فأطل الشق ولا تشد. ثم أحطه بشاش مبلل وسجّل عدده.","Scoop each horn up on your palms and bring it out. If it does not come, lengthen the incision instead of pulling. Then pack wet swabs round it and write down their number."],src:[["C","271"]],warn:{text:["انتبه ألا ينزلق القرنان الثقيلان عن الطاولة.","Make sure that the heavy horns do not slide off the table."],src:[["C","271"]]},place:["القرنان على جانبي الشق، والجسم بينهما على الخط الأوسط ووجهه البطني نحوك.","The horns lie on both sides of the incision, with the body between them on the midline and its ventral face towards you."],placeSrc:[["V","2109-2110"],["C","271"]],view:no,labels:["hornL","hornR","uterus"],tasks:[{kind:"choice",tool:"finger",ask:["كيف تمسك القرن؟","How do you hold the horn?"],done:["صحيح. الراحتان توزعان الوزن.","Right. The palms spread the weight."],options:[{text:["بأطراف الأصابع","With the fingertips"],why:["قد تثقب أطراف الأصابع الجدار.","Fingertips can go through the wall."]},{text:["على راحتي اليدين","On both palms"],ok:!0,why:["",""]},{text:["بخطاف التعقيم","With a spay hook"],why:["الرحم الحامل ثقيل ويُحمل باليدين.","The pregnant uterus is heavy and is carried by hand."]}]},Ke({tool:"finger",target:["hornL","hornR","uterus","fetus"],ask:["المس الرحم داخل الجرح لتخرجه.","Touch the uterus in the wound to bring it out."],done:["خرج الرحم كله، ووُضع حوله الشاش المبلل.","The whole uterus is out, with wet swabs round it."],set:Jv})]},{id:"open",title:["افتح جسم الرحم","Open the uterine body"],text:["اختر موضعاً على الوجه البطني ليس تحته جنين مباشرة. ارفع الجدار واثقبه، ثم أطل الشق بالمقص على طول الجسم.","Choose a spot on the ventral face with no fetus directly beneath. Lift the wall, nick it, and lengthen the cut with scissors along the body."],src:[["Y","238"],["M","676"],["C","271"]],warn:{text:["اجعل الشق كافياً حتى لا يتمزق عند خروج الرأس.","Make the cut long enough that it does not tear when a head comes through."],src:[["Y","238"],["M","676"],["C","271"]]},place:["جسم الرحم على الخط الأوسط أمام عنق الرحم. الشريانان على جانبيه، فأصغر الأوعية في الوسط.","The uterine body, on the midline in front of the cervix. The arteries run along its sides, so the smallest vessels are in the middle."],placeSrc:[["V","2109-2110"]],view:io,labels:["uterus","uterineArtery"],tasks:[Ke({tool:"scalpel",target:["site-ventral"],ask:["أين تفتح الرحم؟","Where do you open the uterus?"],done:["صحيح. من هنا تصل إلى القرنين معاً.","Right. From here you reach both horns."],set:{incU:.14,incOpen:.25},candidates:[{id:"site-ventral"},{id:"site-artery",why:["هنا شريان الرحم. الشق على جانب الجسم ينزف بشدة.","The uterine artery is here. A cut on the side of the body bleeds heavily."]},{id:"site-over",why:["تحت هذا الموضع جنين مباشرة، والمشيمة حوله.","A fetus lies directly beneath, with its placenta round it."]}]}),{kind:"drag",tool:"scissors",path:"line-uterus",drives:"incU",from:.14,ask:["أطل الشق بالمقص على طول جسم الرحم.","Lengthen the cut with scissors along the uterine body."],done:["الفتحة تكفي لخروج الرأس.","The opening is long enough for a head."],set:{incOpen:.7}}]},{id:"deliver",title:[`أخرج ${t[0]} الأول`,`Deliver the first ${t[1]}`],text:["اعصر بلطف من خلف الجنين وادفعه نحو الفتحة. مزّق الغشاء ونظّف الوجه أولاً.","Squeeze gently behind the fetus and milk it to the opening. Break the sac and clear the face first."],src:[["F","738"],["C","271"],["M","676"]],place:["خلف الجنين يعني من جهة المبيض. والفتحة في الجهة الأخرى، في جسم الرحم.","Behind the fetus means on the ovary side. The opening is the other way, in the uterine body."],placeSrc:[["F","738"],["C","271"]],view:io,labels:["hornL","uterusWound"],tasks:[Ke({tool:"finger",target:["site-behind"],ask:["أين تضع أصابعك لتدفع الجنين إلى الفتحة؟","Where do you put your fingers to milk the fetus to the opening?"],done:["وصل الجنين إلى الفتحة داخل غشائه.","The fetus has reached the opening, still in its sac."],set:{b0:1.45,incOpen:1},candidates:[{id:"site-behind"},{id:"site-ahead",why:["الضغط هنا يدفعه نحو المبيض، بعيداً عن الفتحة.","Pressing here pushes it towards the ovary, away from the opening."]}]}),Ke({tool:"finger",target:["fetus","uterusWound"],ask:["المس الجنين لتخرجه من الفتحة.","Touch the fetus to lift it out."],done:[`خرج ${t[0]}، وما زال داخل الغشاء.`,`The ${t[1]} is out, still in its sac.`],set:{b0:2}}),Ke({tool:"finger",target:["site-face"],ask:["من أين تبدأ بإزالة الغشاء؟","Where do you start clearing the sac?"],done:["صحيح. الوجه أولاً حتى يستطيع التنفس.","Right. The face first, so that it can breathe."],set:{sac:0},candidates:[{id:"site-face"},{id:"site-tail",why:["ابدأ من الوجه: لا يتنفس والغشاء على أنفه.","Start at the face: it cannot breathe with the sac over its nose."]}]})]},{id:"cord",title:["اقبض الحبل السري واقطعه","Clamp and cut the cord"],text:["اقبض الحبل بملقطين واقطع بينهما، واترك 1 إلى 4 سم على المولود. ثم أنزله في منشفة معقمة إلى المساعد.","Clamp the cord twice and cut between, leaving 1 to 4 cm on the newborn. Then lower it into a sterile towel for the assistant."],src:[["F","738"],["C","271"],["M","676"]],warn:{text:["سلّم المولود دون أن تلمس شيئاً غير معقم.","Hand the newborn over without touching anything unsterile."],src:[["F","738"],["C","271"]]},place:["الحبل بين بطن المولود والمشيمة التي ما زالت داخل الرحم.","The cord runs from the belly of the newborn to the placenta, which is still in the uterus."],placeSrc:[["F","738"],["C","271"]],view:{pos:[1.3,2.5,2.9],at:[.05,1.4,1]},labels:["umbilical","fetus"],tasks:[Ke({tool:"clamp",target:["site-cord-c1"],ask:["ضع الملقط الأول من جهة المولود.","Place the first clamp, on the side of the newborn."],done:["بقي جزء من الحبل على المولود.","A length of cord stays on the newborn."],set:{cord1:1},candidates:[{id:"site-cord-c1"},{id:"site-cord-near",why:["قريب جداً من البطن. اترك 1 إلى 4 سم.","Too close to the belly. Leave 1 to 4 cm."]}]}),Ke({tool:"clamp",target:["site-cord-c2"],ask:["ضع الملقط الثاني من جهة المشيمة.","Place the second clamp, on the side of the placenta."],done:["الحبل مقبوض من الجهتين.","The cord is clamped on both sides."],set:{cord2:1},candidates:[{id:"site-cord-c2"}]}),Ke({tool:"scissors",target:["site-cord-cut"],ask:["أين تقطع الحبل؟","Where do you cut the cord?"],done:[`ذهب ${t[0]} إلى المساعد لينظف أنفه ويفركه ويعطيه الأكسجين.`,`The ${t[1]} goes to the assistant, who clears the nose, rubs it and gives oxygen.`],set:{cordCut:1,b0:3,cord1:0,cord2:0},src:[["M","678-680"],["F","738"]],candidates:[{id:"site-cord-cut"},{id:"site-cord-near",why:["هنا تقطع من جهة المولود قبل الملقط، فينزف.","This is on the newborn side of the clamp: it would bleed."]}]})]},{id:"placenta",title:["المشيمة","The placenta"],text:["اسحب المشيمة بلطف من حبلها. إذا كان عنق الرحم ما زال مغلقاً، كما في العملية المخططة، فلا مخرج للأغشية، فحاول إزالتها كلها.","Draw the placenta out gently by its cord. If the cervix is still closed, as in a planned operation, the membranes have no way out, so try to remove them all."],src:[["C","271-272"],["F","738"]],warn:{text:["نزع مشيمة ملتصقة بالقوة يسبب نزفاً شديداً.","Tearing off a placenta that holds causes heavy bleeding."],src:[["C","271-272"],["F","738"]]},place:["على بطانة الرحم في القرن الأيسر، حيث كان الجنين.","On the lining of the left horn, where the fetus lay."],placeSrc:[["C","271-272"]],view:{pos:[.8,3,2.9],at:[.05,1.05,.9]},set:{b0:3},labels:["umbilical","uterusWound"],tasks:[{kind:"hold",tool:"finger",target:["umbilical","placenta","uterusWound"],ms:1500,drives:"placenta",ask:["اضغط على الحبل واستمر: شد خفيف ثابت.","Press on the cord and keep pressing: a light, steady pull."],done:["خرجت المشيمة كاملة.","The placenta came out whole."],set:{placentaGone:1}},{kind:"choice",tool:"finger",ask:["عنق الرحم مفتوح، والمشيمة التالية ملتصقة ولا تخرج. ماذا تفعل؟","The cervix is open and the next placenta holds. What do you do?"],done:["صحيح. ستخرج وحدها فيما بعد.","Right. It will pass on its own later."],options:[{text:["أشد بقوة أكبر","Pull harder"],why:["قد يسبب ذلك نزفاً شديداً.","That can cause heavy bleeding."]},{text:["أكشطها عن البطانة","Scrape it off the lining"],why:["الكشط ينزع البطانة وينزف.","Scraping strips the lining and it bleeds."]},{text:["أتركها تخرج وحدها","Leave it to pass on its own"],ok:!0,why:["",""]}]}]},{id:"rest",title:["أخرج البقية وابحث عن المنسي","Deliver the rest and look for a forgotten one"],text:["كرّر الخطوات نفسها لكل جنين. وقبل الإغلاق مرّر أصابعك من عنق الرحم إلى كل مبيض، وتحسس داخل الحوض.","Repeat the same steps for each fetus. Before closing, run your fingers from the cervix to each ovary and feel inside the pelvis."],src:[["C","271-272"],["F","738"],["M","676"]],warn:{text:["نسيان جنين خطر حقيقي.","A forgotten fetus is a real risk."],src:[["C","272"],["F","738"],["M","676"]]},place:["أبعد مكانين: طرف القرن عند المبيض، وجسم الرحم داخل الحوض.","The two places furthest from view: the tip of the horn by the ovary, and the uterine body inside the pelvis."],placeSrc:[["C","272"],["M","676"]],view:no,labels:["hornL","hornR","ovaryL","ovaryR"],tasks:[{kind:"play",tool:"finger",button:["أخرج الأجنة التالية","Deliver the next ones"],ask:["أخرج الثاني والثالث والرابع بالطريقة نفسها.","Deliver the second, third and fourth in the same way."],done:["خرج أربعة. لا تغلق بعد.","Four are out. Do not close yet."],frames:[{b1:1},{b1:2},{b1:3,b2:1},{b2:2},{b2:3,b3:1},{b3:2},{b3:3}]},Ke({tool:"finger",target:["hornL","ovaryL","site-left"],ask:["بقي جنين واحد. المس القرن الذي هو فيه.","One fetus is left. Touch the horn that holds it."],done:["صحيح. كان قرب المبيض الأيسر، أبعد مكان عن الفتحة.","Right. It lay by the left ovary, the point furthest from the opening."],set:{b4:1.45}}),{kind:"play",tool:"finger",button:["أخرجه وأزل المشيمات","Deliver it and remove the placentas"],ask:["أخرج الجنين الأخير.","Deliver the last fetus."],done:["خرج الخمسة.","All five are out."],frames:[{b4:2},{b4:3,placentas:1,shrink:.35}]},Ke({tool:"finger",target:["cervix","vagina","uterus","uterusWound"],ask:["تحسس نحو الحوض: المس نهاية جسم الرحم عند العنق.","Feel towards the pelvis: touch the end of the uterine body at the cervix."],done:["الرحم فارغ من المبيضين إلى الحوض.","The uterus is empty from both ovaries to the pelvis."]})]},{id:"suture",title:["أغلق الرحم","Close the uterus"],text:[`اشفط الدم والجلطات. استخدم خيطاً أحادياً قابلاً للامتصاص 3-0 أو 4-0${e?"":"، و2-0 في الكلاب الكبيرة"}، بخياطة مستمرة من طبقة أو طبقتين. ثم اغسله وغطّه بالثرب.`,`Suck out blood and clots. Use 3-0 or 4-0 absorbable monofilament${e?"":", 2-0 in big dogs"}, continuous, in one or two layers. Then rinse and lay omentum on it.`],src:[["C","272"],["F","738"],["M","677"]],warn:{text:["أبعد الأغشية الجنينية عن خط الخياطة.","Keep fetal membranes out of the suture line."],src:[["C","272"],["F","738"]]},place:["على طول الشق في الخط الأوسط لجسم الرحم. جدار الرحم: مصلية ثم عضلة ثم بطانة.","Along the cut on the midline of the uterine body. Its wall is serosa, muscle and lining."],placeSrc:[["V","2109-2110"]],view:io,set:{incOpen:.35},labels:["uterineArtery"],tasks:[{kind:"drag",tool:"suture",path:"line-uterus",drives:"sutU",ask:["خِط الشق من أوله إلى آخره.","Sew the cut from one end to the other."],done:["أُغلق الرحم بخياطة مستمرة.","The uterus is closed with a continuous suture."],set:{incOpen:.02}}]},{id:"close",title:["قلّص الرحم وأغلق البطن","Shrink the uterus and close the abdomen"],text:["الأوكسيتوسين يقلّص الرحم ويخفف النزف. اغسل البطن حتى يصفو السائل، وبدّل القفازات، وخذ غرزاً واسعة في الخط الأبيض المتمدد. أغلق الجلد من الداخل حتى لا تضايق الخيوط الصغار.","Oxytocin makes the uterus shrink and lessens bleeding. Rinse until the fluid is clear, change gloves, and take wide bites in the stretched linea. Close the skin from inside, so that no suture ends disturb the litter."],src:[["C","272-274"],["F","738"],["Y","238"]],warn:{text:["اغسل كل المطهر عن الحلمات قبل أن يرضع الصغار.","Wash all antiseptic off the nipples before the litter nurses."],src:[["C","272-274"],["F","738"],["Y","238"]]},place:to.place,placeSrc:to.placeSrc,view:no,set:{shrink:.7},labels:["swabs"],tasks:[{kind:"choice",tool:"finger",ask:["ماذا تفعل قبل إغلاق جدار البطن؟","What do you do before closing the abdominal wall?"],done:["العدد مطابق. عاد الرحم إلى مكانه.","The count matches. The uterus is back in its place."],set:{hornsOut:0,swabs:0,shrink:1,gut:1,omentum:1},options:[{text:["أطابق عدد الشاش مع ما سجلته","Match the swab count with my note"],ok:!0,why:["",""]},{text:["أغلق فوراً لاختصار الوقت","Close at once to save time"],why:["شاشة منسية في البطن أخطر من دقيقة إضافية.","A swab left inside is worse than an extra minute."]}]},...to.tasks.slice(1).map((r,a,o)=>r.kind!=="tap"?r:{...r,target:[...new Set([...r.target,"uterus","hornL","hornR","bladder","skin"])],...a===o.length-1?{ask:["أغلق الجلد من الداخل.","Close the skin from inside."],done:["أُغلق الجلد بخياطة داخلية، فلا تظهر أطراف خيوط على السطح. انتهت العملية.","The skin is closed with a buried suture, so no ends show on the surface. The operation is finished."],set:{skinOpen:0}}:{}})]}];return{key:`csection-${i}`,model:{kind:"caesarean",species:i},codes:[`COL-uro-csection_${i}`],title:e?["العملية القيصرية للقطة: محاكاة ثلاثية الأبعاد","Caesarean in a queen: 3D simulation"]:["العملية القيصرية للكلبة: محاكاة ثلاثية الأبعاد","Caesarean in a bitch: 3D simulation"],intro:[`${n[0]} مستلقية على ظهرها ورأسها إلى أعلى الشاشة، فيمينها على يسار الشاشة. في الرحم خمسة أجنة.${e?" النموذج مكبّر عن الحجم الحقيقي.":""} أدر النموذج بإصبع، وكبّره بإصبعين، والمس أي عضو لتعرف موضعه.`,`The ${n[1]} lies on her back with her head at the top, so her right side is on the left of the screen. The uterus holds five fetuses.${e?" The model is larger than life.":""} Turn the model with one finger, zoom with two, and touch any organ to learn where it lies.`],start:aa,steps:s,structures:[...ma.filter(r=>!/^susp/.test(r.id)).map(r=>({...r,...Zv[r.id],...e&&r.id==="spine"?{place:["سقف البطن من جهة الظهر. والقطة هنا مستلقية على ظهرها.","The dorsal roof of the abdomen. Here the cat lies on its back."]}:{}})),...Kv]}}const jv=Bu("dog"),Qv=Bu("cat"),oa={ghostSkin:1,ghostWall:1,bones:1};for(const i of["L","R"]){for(const e of["tight","skin","open","out","clamp","wrap","cut","knot","drop"])oa[e+i]=0;oa[`lig${i}`]=1}const ex=[["R",["الأيمن","Right"],["اليمنى","Right"]],["L",["الأيسر","Left"],["اليسرى","Left"]]],bi=i=>ex.map(e=>i(...e)),tx=[...bi((i,e,t)=>({id:`testis${i}`,name:[`الخصية ${t[0]}`,`${t[1]} testis`],place:["داخل نصف الصفن في جهتها، في غلافين متصلين بالصفاق، وسطحها الغلالة البيضاء اللامعة.","In its half of the scrotum, inside two coats continuous with the peritoneum. Its own surface is the shiny white tunica albuginea."],care:["اضغط بلطف: الضغط الشديد قد يفجرها.","Press gently: a hard squeeze can burst it."],src:[["V","2143"],["Y","243"],["F","734"]]})),...bi((i,e)=>({id:`epididymis${i}`,name:[`البربخ ${e[0]}`,`${e[1]} epididymis`],place:["على طول الخصية، ومن ذيله يبدأ الأسهر.","Along the testis. The ductus deferens starts at its tail."],src:[["V","2143"]]})),...bi((i,e)=>({id:`tailLigament${i}`,name:[`رباط ذيل البربخ ${e[0]}`,`${e[1]} ligament of the epididymal tail`],place:["من ذيل البربخ إلى الغلاف الخارجي.","From the tail of the epididymis to the outer tunic."],care:["لا بد من قطعه حتى تخرج الخصية.","It must be broken to bring the testis out."],src:[["Y","243-244"],["F","727"],["Y","248"]]})),...bi((i,e)=>({id:`cord${i}`,name:[`أوعية الحبل المنوي ${e[0]}`,`Vessels of the ${e[1].toLowerCase()} spermatic cord`],place:["من الخصية نحو البطن والأمام حتى الحلقة الأربية: الشريان الخصوي داخل ضفيرة أوردته.","From the testis ventrally and forwards to the inguinal ring: the testicular artery inside its vein network."],care:["هذه هي الأوعية التي تعقدها.","These are the vessels you tie."],src:[["V","2143"]]})),...bi((i,e)=>({id:`ductus${i}`,name:[`الأسهر ${e[0]}`,`${e[1]} ductus deferens`],place:["بجانب الأوعية في الحبل المنوي، ومعه شريان صغير خاص به.","Beside the vessels in the cord, with a small artery of its own."],care:["يدخل في العقدة مع الأوعية.","It goes into the knot with the vessels."],src:[["V","2143"],["F","734-735"]]})),...bi((i,e)=>({id:`scrotum${i}`,name:[`نصف الصفن ${e[0]}`,`${e[1]} half of the scrotum`],place:["تحت الشرج مباشرة. جلده كثيف الشعر في القط، ويفصله عن النصف الآخر حاجز على الخط الأوسط.","Just below the anus. In the cat its skin is densely haired, and a septum on the midline separates it from the other half."],care:["يُنتف شعره، ويُفتح كل نصف بشق خاص به.","Its hair is plucked, and each half gets its own cut."],src:[["V","2143"],["F","734"],["Y","243"]]})),...bi((i,e)=>({id:`tunic${i}`,name:[`الغلالة الجدارية ${e[0]}`,`${e[1]} parietal tunic`],place:["الغلاف الخارجي للخصية والحبل، وفراغه متصل بالبطن عند الحلقة الأربية.","The outer coat of testis and cord. The space inside it is continuous with the abdomen at the inguinal ring."],care:["يمر الشق خلالها، ثم تُدفع إلى الخلف نحو الجسم.","The cut goes through it; it is then pushed back towards the body."],src:[["V","2143"],["Y","248"],["F","734"]]})),{id:"anus",name:["الشرج","Anus"],place:["بين الذيل والصفن. الصفن تحته مباشرة.","Between the tail and the scrotum, which lies just below it."],src:[["V","2143"]]},{id:"prepuce",name:["القلفة","Prepuce"],place:["على الخط الأوسط بجوار الصفن من جهة البطن، وفتحتها تتجه إلى الخلف.","On the midline next to the scrotum on the ventral side, opening backwards."],care:["ابقَ إلى جانب الخط الأوسط حتى لا تجرحها.","Stay to the side of the midline so that you do not cut it."],src:[["Y","243"],["F","734"]],danger:["هذه القلفة. اجعل الشق فوق الخصية إلى جانب الخط الأوسط.","This is the prepuce. Keep the cut over the testis, to the side of the midline."]},{id:"penis",name:["القضيب","Penis"],place:["تحت الشرج على الخط الأوسط، ويتجه إلى الخلف.","Below the anus on the midline, pointing backwards."],care:["وجود الأشواك عليه في قط بلا خصيتين ظاهرتين يعني خصية مخفية.","Spines on it in a cat with no testes to feel mean a hidden testis."],src:[["Y","243"],["F","727"],["F","734"]],danger:["هذا القضيب وفيه الإحليل. ابتعد عن الخط الأوسط.","This is the penis with the urethra in it. Stay off the midline."]},{id:"urethra",name:["الإحليل","Urethra"],place:["من المثانة خلال الحوض ثم داخل القضيب على الخط الأوسط.","From the bladder through the pelvis, then inside the penis on the midline."],src:[["Y","243"]],danger:["هذا الإحليل. ابتعد عن الخط الأوسط.","This is the urethra. Stay off the midline."]},{id:"rectum",name:["المستقيم","Rectum"],place:["في الحوض من جهة الظهر، وينتهي بالشرج.","In the pelvis on the dorsal side, ending at the anus."],src:[["V","2143"]]},{id:"ring",name:["الحلقة الأربية","Inguinal ring"],place:["في جدار البطن، ومنها يدخل الحبل المنوي إلى البطن.","In the abdominal wall, where the cord enters the abdomen."],care:["وعاء انسحب من هنا ينزف داخل البطن.","A vessel that slips back through here bleeds inside the abdomen."],src:[["V","2143"],["Y","250-251"]]},{id:"skin",name:["الجلد حول الصفن","Skin around the scrotum"],place:["ينتف شعر الصفن نفسه. وتُستخدم ماكينة الحلاقة بحذر في الصغار دون 16 إلى 20 أسبوعاً.","The hair of the scrotum itself is plucked. Clippers are used with care in kittens under 16 to 20 weeks."],src:[["F","734"],["Y","243"]]}],gh={pos:[1.5,1.4,5.7],at:[.2,.05,2.35]},nx={key:"castrate-cat",model:{kind:"castration",species:"cat"},codes:["SGX-uro-castration_cat"],title:["خصي ذكر القط: محاكاة ثلاثية الأبعاد","Castration of a tomcat: 3D simulation"],intro:["تنظر إلى القط من الخلف وهو على ظهره: الذيل والشرج إلى أسفل، والبطن إلى أعلى، ويساره على يمين الشاشة. النموذج مكبّر كثيراً عن الحجم الحقيقي. أدره بإصبع، وكبّره بإصبعين، والمس أي عضو لتعرف موضعه.","You look at the cat from behind as it lies on its back: tail and anus below, belly above, its left on the right of the screen. The model is drawn much larger than life. Turn it with one finger, zoom with two, and touch any organ to learn where it lies."],start:oa,structures:tx,steps:[{id:"anatomy",title:["اعرف المكان قبل الشق","Know the place before you cut"],text:["في القط يقع الصفن والقضيب تحت الشرج مباشرة. لذلك تُزال كل خصية من شق خاص بها في الصفن وبالطريقة المفتوحة.","In the cat, scrotum and penis lie just below the anus. So each testis is removed through its own cut in the scrotum, with the open technique."],src:[["Y","243"],["F","727"],["V","2143"]],warn:{text:["تحسس الخصيتين أولاً. إذا لم تجدهما في قط بالغ وعلى القضيب أشواك فهناك خصية مخفية.","Feel for both testes first. If you find none in an adult and the penis has spines, a testis is hidden."],src:[["F","734"],["Y","243"]]},place:["من الأسفل إلى الأعلى على الشاشة: الشرج، ثم الصفن، ثم القلفة. والحبل المنوي يسير من كل خصية نحو الحلقة الأربية.","From the bottom of the screen up: anus, scrotum, prepuce. From each testis the cord runs towards the inguinal ring."],placeSrc:[["V","2143"],["Y","243"]],view:{pos:[2.3,1.7,6],at:[0,.12,1.75]},set:{...oa},labels:["ring","prepuce","penis","anus","rectum","cordL","epididymisR"],tasks:[Ke({tool:"look",target:["testisL"],ask:["المس الخصية اليسرى.","Touch the left testis."],done:["صحيح. يسار القط على يمين الشاشة.","Right. The cat's left is on the right of the screen."]}),Ke({tool:"look",target:["ductusR","ductusL"],ask:["المس الأسهر في إحدى الجهتين.","Touch the ductus deferens on either side."],done:["صحيح. يسير بجانب الأوعية ويُعقد معها.","Right. It runs beside the vessels and is tied with them."]}),Ke({tool:"look",target:["penis","urethra","prepuce"],ask:["المس القضيب.","Touch the penis."],done:["صحيح. على الخط الأوسط، ولذلك تقطع إلى جانبه.","Right. It is on the midline, which is why you cut to the side of it."]})]},{id:"plan",title:["حدد موضع الشق","Plan the incision"],text:["شق لكل خصية، فوقها مباشرة وإلى جانب الخط الأوسط، حتى تبقى القلفة سليمة. انتف شعر الصفن أولاً.","One cut for each testis, straight over it and to the side of the midline so that the prepuce is safe. Pluck the scrotal hair first."],src:[["F","734"],["Y","248"]],place:["على قمة كل نصف من الصفن، تحت الشرج.","On the top of each half of the scrotum, below the anus."],placeSrc:[["V","2143"],["F","734"]],view:{pos:[.7,1.2,6.2],at:[0,.1,2.2]},set:{ghostSkin:0,bones:0},labels:["anus","prepuce"],tasks:[{kind:"choice",tool:"look",ask:["لماذا لا يُشق أمام الصفن كما في الكلب؟","Why not cut in front of the scrotum as in the dog?"],done:["صحيح. لا مكان لشق أمام الصفن.","Right. There is no room for a cut in front of the scrotum."],options:[{text:["لأن خصية القط أكبر","Because the cat has larger testes"],why:["السبب هو الموضع لا الحجم.","It is about position, not size."]},{text:["لأن الصفن والقضيب تحت الشرج مباشرة","Because scrotum and penis lie just below the anus"],ok:!0,why:["",""]},{text:["لأن القط ليس له إحليل هناك","Because the cat has no urethra there"],why:["الإحليل موجود داخل القضيب على الخط الأوسط، وهو سبب آخر للابتعاد عنه.","The urethra is there, in the penis on the midline: one more reason to stay off it."]}]},Ke({tool:"scalpel",target:["site-topL"],ask:["المس مكان الشق للخصية اليسرى.","Touch the place of the cut for the left testis."],done:["صحيح. فوق الخصية وإلى جانب الخط الأوسط.","Right. Over the testis, to the side of the midline."],candidates:[{id:"site-topL"},{id:"site-mid",why:["على الخط الأوسط حاجز الصفن، وفوقه القلفة. اقطع إلى الجانب.","The septum is on the midline and the prepuce is just above. Cut to the side."]},{id:"site-prepuce",why:["هذه القلفة. الشق فوق الخصية.","This is the prepuce. Cut over the testis."]}]})]},{id:"fix",title:["ثبّت الخصية","Fix the testis"],text:["اعصر الخصية إلى طرف الصفن بين إصبعيك حتى يشتد الجلد فوقها.","Squeeze the testis into the end of the scrotum between your fingers until the skin over it is tight."],src:[["F","734"],["Y","248"]],place:["الخصية الآن ملاصقة للجلد، والحبل خلفها.","The testis now lies against the skin, with its cord behind it."],placeSrc:[["V","2143"]],view:gh,labels:["scrotumL","prepuce"],tasks:[{kind:"hold",tool:"finger",target:["scrotumL","testisL"],ms:1200,drives:"tightL",ask:["اضغط على نصف الصفن الأيسر واستمر حتى يشتد الجلد.","Press on the left half of the scrotum and keep pressing until the skin is tight."],done:["الجلد مشدود فوق الخصية.","The skin is tight over the testis."]}]},{id:"cut",title:["شق الجلد والغلاف","Cut skin and tunic"],text:["اقطع 0.5 إلى 1 سم من الأمام إلى الخلف فوق الخصية، واجعل الشق يمر عبر الغلاف.","Cut 0.5 to 1 cm from front to back over the testis, and carry the cut through the tunic."],src:[["F","734"],["Y","248"]],place:["الطبقات: الجلد، الدارتوس، اللفافة المنوية، الغلالة الجدارية. وتحتها الغلالة البيضاء للخصية.","Layers: skin, dartos, spermatic fascia, parietal tunic. Beneath them is the white coat of the testis."],placeSrc:[["V","2143"]],view:gh,labels:["prepuce"],tasks:[{kind:"drag",tool:"scalpel",path:"lineL",drives:"skinL",ask:["اسحب المشرط على الخط من الأمام إلى الخلف.","Draw the scalpel along the line from front to back."],done:["ظهرت الخصية البيضاء: الغلاف مفتوح.","The white testis shows: the tunic is open."],set:{openL:.9}}]},{id:"out",title:["أخرج الخصية واقطع رباطها","Bring the testis out and break its ligament"],text:["اضغط بلطف حتى تخرج الخصية. ثم اقطع الرباط عند ذيل البربخ، وادفع الغلاف إلى الخلف نحو الجسم.","Press gently until the testis comes out. Then break the ligament at the tail of the epididymis and push the tunic back towards the body."],src:[["F","734"],["Y","248"]],warn:{text:["الضغط الشديد قد يفجر الخصية.","A hard squeeze can burst the testis."],src:[["F","734"]]},place:["الرباط بين ذيل البربخ والغلاف الخارجي، في طرف الخصية الأقرب إليك.","The ligament runs from the tail of the epididymis to the outer tunic, at the end of the testis nearest to you."],placeSrc:[["Y","243-244"],["F","727"]],view:{pos:[2.4,.6,5.6],at:[.3,0,2.6]},labels:["testisL","tunicL"],tasks:[Ke({tool:"finger",target:["testisL"],ask:["المس الخصية لتخرجها بلطف.","Touch the testis to bring it out gently."],done:["خرجت، والرباط ما زال يمسكها.","It is out, still held by its ligament."],set:{outL:1,openL:1}}),Ke({tool:"finger",target:["tailLigamentL"],ask:["المس الرباط الذي يجب قطعه.","Touch the ligament that has to be broken."],done:["انقطع الرباط ورجع الغلاف. الحبل الآن طويل: الأوعية والأسهر.","The ligament is broken and the tunic is back. The cord is long now: vessels and ductus."],set:{ligL:0}})]},{id:"wind",title:["لف الحبل حول الملقط","Wind the cord round the forceps"],text:["هناك ثلاث طرق آمنة: عقدة مربعة بين الأسهر والأوعية من 4 إلى 6 رميات، أو لف الحبل حول ملقط بعوضي منحنٍ، أو رباطان أو مشابك. سننفذ الثانية: لف الحبل حول الملقط واترك مسافة بينه وبين الخصية.","There are three safe ways: a square knot between ductus and vessels with 4 to 6 throws, winding the cord round a curved mosquito forceps, or two ligatures or clips. We do the second: wind the cord round the forceps and leave a length between it and the testis."],src:[["F","734-735"],["Y","249"]],place:["على الحبل خارج الصفن، والأوعية والأسهر معاً داخل اللفة.","On the cord outside the scrotum, with vessels and ductus together in the loop."],placeSrc:[["V","2143"],["F","734-735"]],view:{pos:[2.2,1.6,5.4],at:[.35,.02,2.65]},labels:["cordL","ductusL"],tasks:[Ke({tool:"clamp",target:["site-windL"],ask:["أين تلف الحبل حول الملقط؟","Where do you wind the cord round the forceps?"],done:["الحبل ملفوف حول الملقط، وبعده طول كافٍ لذيل قصير.","The cord is wound round the forceps, with enough length beyond it for a short tail."],set:{clampL:1,wrapL:1},candidates:[{id:"site-windL"},{id:"site-endL",why:["عند نهاية الحبل تماماً لا يبقى ذيل، وقد تنفلت العقدة عند إعادة الجدعة.","At the very end of the cord no tail is left, and the knot can slip off when the stump goes back."]}]})]},{id:"knot",title:["اقطع وأحكم العقدة","Cut and tighten the knot"],text:["اقطع الحبل من جهة الخصية. اسحب الطرف المقطوع من خلال اللفة، ثم أزلق العقدة عن الملقط وأحكمها ببطء.","Cut the cord on the side of the testis. Pull the cut end through the loop, then slide the knot off the forceps and tighten it slowly."],src:[["F","734-735"],["Y","249"]],warn:{text:["أحكم العقدة ببطء واترك ذيلاً قصيراً بعدها.","Snug the knot slowly and leave a short tail beyond it."],src:[["F","734"]]},place:["العقدة على الحبل بين الصفن ومكان القطع.","The knot sits on the cord between the scrotum and the cut."],placeSrc:[["F","734-735"]],view:{pos:[1.9,1.4,5.1],at:[.35,.02,2.6]},labels:["cordL"],tasks:[Ke({tool:"scalpel",target:["site-cutL"],ask:["أين تقطع الحبل؟","Where do you cut the cord?"],done:["خرجت الخصية، والطرف المقطوع جاهز ليُسحب من خلال اللفة.","The testis is off and the cut end is ready to be pulled through the loop."],set:{cutL:1},candidates:[{id:"site-cutL"},{id:"site-behindL",why:["هنا خلف اللفة من جهة الجسم: ستبقى الأوعية مفتوحة.","This is behind the loop, on the side of the body: the vessels would stay open."]}]}),{kind:"hold",tool:"clamp",target:["cordL","ductusL"],ms:2e3,drives:"knotL",ask:["اضغط على الحبل واستمر حتى تُحكم العقدة ببطء.","Press on the cord and keep pressing while the knot tightens slowly."],done:["العقدة محكمة وبعدها ذيل قصير.","The knot is tight, with a short tail beyond it."],set:{clampL:0}}]},{id:"back",title:["أعد الجدعة وكرّر","Return the stump and repeat"],text:["تأكد من عدم النزف، ثم اترك الجدعة تعود داخل الغلاف وقص أي نسيج بارز. وكرّر كل ذلك في الجهة الأخرى من شقها الخاص.","Check that nothing bleeds, then let the stump slip back inside the tunic and trim any tissue that sticks out. Repeat all of it on the other side, through its own cut."],src:[["F","734"]],place:["تعود الجدعة داخل الغلالة الجدارية باتجاه الحلقة الأربية.","The stump goes back inside the parietal tunic, towards the inguinal ring."],placeSrc:[["V","2143"],["F","734"]],view:{pos:[.6,1.2,5.9],at:[0,.05,2.3]},labels:["scrotumR"],tasks:[Ke({tool:"thumb",target:["cordL","ductusL","tunicL"],ask:["الجدعة جافة. المسها لتعيدها داخل الغلاف.","The stump is dry. Touch it to let it back inside the tunic."],done:["عادت الجدعة إلى الداخل.","The stump is back inside."],set:{dropL:1,openL:.45}}),{kind:"play",tool:"look",button:["نفّذ الجهة اليمنى","Perform the right side"],ask:["شاهد الخطوات نفسها متتابعة في الجهة اليمنى.","Watch the same steps in order on the right side."],done:["أُزيلت الخصيتان.","Both testes are removed."],frames:[{tightR:1},{skinR:1,openR:.9},{outR:1,openR:1},{ligR:0},{clampR:1,wrapR:1},{cutR:1},{knotR:1,clampR:0},{dropR:1,openR:.45}]}]},{id:"finish",title:["أنهِ العملية","Finish"],text:["شقا الصفن يُتركان مفتوحين لأنهما يلتئمان وحدهما. امنع اللعق بضعة أيام. النزف بسيط غالباً وداخل الصفن، أما شحوب اللثة أو بطء الإفاقة فيدل على وعاء انسحب إلى البطن ويحتاج جراحة.","The scrotal cuts are left open, as they heal by themselves. Stop licking for a few days. Bleeding is usually mild and inside the scrotum; pale gums or a slow recovery point to a vessel that went back into the abdomen, which needs surgery."],src:[["F","734"],["F","745"],["F","735"],["Y","250-251"]],place:["الشقان على جانبي الخط الأوسط، والقلفة سليمة بينهما من الأعلى.","The two cuts lie on both sides of the midline, with the prepuce unharmed above them."],placeSrc:[["F","734"],["Y","248"]],view:{pos:[.6,1.2,5.9],at:[0,.05,2.3]},labels:[],tasks:[{kind:"choice",tool:"look",ask:["كيف تغلق شقي الصفن؟","How do you close the scrotal cuts?"],done:["صحيح: يُتركان مفتوحين.","Right: they are left open."],set:{openL:.25,openR:.25},options:[{text:["غرز جلدية","Skin stitches"],why:["لا حاجة إلى غرز: الشقان صغيران ويلتئمان وحدهما.","No stitches are needed: the cuts are small and heal by themselves."]},{text:["يُتركان مفتوحين","Leave them open"],ok:!0,why:["",""]}]},{kind:"choice",tool:"look",ask:["حتى متى قد يبقى القط مخصباً؟","For how long may the cat stay fertile?"],done:["صحيح: حتى 7 أسابيع.","Right: up to 7 weeks."],options:[{text:["حتى 3 أيام","Up to 3 days"],why:["أقصر مما يذكره الكتاب: حتى 7 أسابيع.","Shorter than the book gives: up to 7 weeks."]},{text:["حتى 7 أسابيع","Up to 7 weeks"],ok:!0,why:["",""]},{text:["سنة كاملة","A whole year"],why:["أطول مما يذكره الكتاب: حتى 7 أسابيع.","Longer than the book gives: up to 7 weeks."]}]}]}]},Qo={...$s,cutS:0,openS:0,sutF:0};for(const i of["L","R"])for(const e of["push","out","strip","c1","c2","c3","ligA","ligB","cut","drop"])Qo[e+i]=0;const ix=["توقف: هذا هو الإحليل، على الخط الأوسط تحت الجلد مباشرة. إبقاء الخصية تحت المشرط يحميه.","Stop: this is the urethra, on the midline right under the skin. Keeping the testis under your blade protects it."],sx=["اليسرى","Left"],rx=["اليمنى","Right"],Ps=i=>[i("R",rx),i("L",sx)],_h=(...i)=>ma.filter(e=>i.includes(e.id)),ax=[...Ps((i,e)=>({id:`testis${i}`,name:[`الخصية ${e[0]}`,`${e[1]} testis`],place:[`داخل الصفن في غلافين متصلين بالصفاق.${i==="L"?" اليسرى تتدلى عادة أبعد إلى الخلف.":" اليمنى أقرب إلى الأمام عادة من اليسرى."}`,`In the scrotum, inside two coats continuous with the peritoneum.${i==="L"?" The left one usually hangs further back.":" The right one usually lies further forward than the left."}`],care:["تأكد من وجود الخصيتين باللمس قبل التخدير.","Feel for two testes before anaesthesia."],src:[["V","2143"],["Y","243-244"],["F","728"]]})),...Ps((i,e)=>({id:`epididymis${i}`,name:[`البربخ ${e[0]==="اليسرى"?"الأيسر":"الأيمن"}`,`${e[1]} epididymis`],place:["على طول الخصية، وذيله في طرفها الخلفي حيث يبدأ الأسهر. ويربطه رباط ذيل البربخ بالغلاف الخارجي.","Along the testis, with its tail at the back end, where the ductus deferens begins. The ligament of the tail ties it to the outer tunic."],care:["في الطريقة المفتوحة يُقطع رباط ذيل البربخ حتى تخرج الخصية.","In the open technique the ligament of the tail is broken to bring the testis out."],src:[["V","2143"],["Y","243-244"],["F","727"]]})),...Ps((i,e)=>({id:`cord${i}`,name:[`الحبل المنوي ${e[0]==="اليسرى"?"الأيسر":"الأيمن"}`,`${e[1]} spermatic cord`],place:["من الخصية إلى الأمام تحت الجلد حتى الحلقة الأربية. فيه الشريان الخصوي داخل ضفيرة أوردته، والأسهر مع شريانه، وأعصاب وأوعية لمفية.","From the testis forwards under the skin to the inguinal ring. It holds the testicular artery inside its vein network, the ductus deferens with its own artery, nerves and lymph vessels."],care:["فيه شريانان منفصلان، فيجب أن يشمل الرباط الجزأين.","It has two separate arteries, so the ligature must take in both parts."],src:[["V","2143"],["Y","243-244"]]})),...Ps((i,e)=>({id:`cremaster${i}`,name:[`العضلة المشمرة ${e[0]}`,`${e[1]} cremaster muscle`],place:["على السطح الخارجي للغلاف، على طول الحبل المنوي.","On the outside of the parietal tunic, along the spermatic cord."],care:["انقباضها قد يسحب رباطاً رخواً، ولذلك يمر الرباط الثاني من خلالها.","Its pull can take a loose tie off, so the second ligature is passed through it."],src:[["V","2143"],["Y","243-246"]]})),...Ps((i,e)=>({id:`ductus${i}`,name:[`الأسهر ${e[0]==="اليسرى"?"الأيسر":"الأيمن"}`,`${e[1]} ductus deferens`],place:["من ذيل البربخ داخل الحبل المنوي، ثم يدخل البطن من القناة الأربية، ويمر من جهة البطن للحالب عند الرباط الجانبي للمثانة، ويصل إلى البروستات.","From the tail of the epididymis inside the cord, through the inguinal canal into the abdomen, ventral to the ureter at the lateral ligament of the bladder, and into the prostate."],src:[["V","2143"]]})),{id:"scrotum",name:["الصفن","Scrotum"],place:["على ثلثي المسافة من الشرج إلى فتحة القلفة. جلده رقيق ومصطبغ، ويقسمه حاجز إلى نصفين.","Two-thirds of the way from the anus to the opening of the prepuce. Its skin is thin and pigmented, and a septum divides it in two."],care:["أبعد ماكينة الحلاقة والمطهر عن جلده: يتورم فيلعقه الكلب.","Keep clippers and antiseptic off its skin: it swells and the dog licks it."],src:[["V","2143"],["F","728"],["Y","244"]]},{id:"penis",name:["القضيب","Penis"],place:["على الخط الأوسط من الحوض إلى الأمام، تحت جلد مكان الشق مباشرة.","On the midline from the pelvis forwards, directly beneath the skin where you cut."],src:[["Y","245-247"]],danger:["هذا القضيب وعلى سطحه الإحليل. ابقَ فوق الخصية.","This is the penis, with the urethra on its surface. Stay over the testis."]},{id:"urethra",name:["الإحليل","Urethra"],place:["على الخط الأوسط على سطح القضيب من جهة الجلد، في قاع الجرح.","On the midline, on the side of the penis that faces the skin, at the bottom of the wound."],care:["خطره في موضعين: عند الشق وعند خياطة الصفاق.","It is at risk twice: at the incision and when you close the fascia."],src:[["Y","244-247"],["F","732-733"]],danger:ix},{id:"prepuce",name:["فتحة القلفة","Opening of the prepuce"],place:["على الخط الأوسط خلف السرة، وهي النهاية الأمامية للمسافة التي يُحدد منها موضع الصفن.","On the midline behind the umbilicus: the front end of the distance used to describe where the scrotum lies."],src:[["V","2143"]]},{id:"prostate",name:["البروستات","Prostate"],place:["حول الإحليل خلف عنق المثانة، ويدخلها الأسهران من سطحها الظهري.","Around the urethra behind the bladder neck. The two ductus enter its dorsal side."],src:[["V","2143"]]},{id:"testicularArtery",name:["الأوعية الخصوية","Testicular vessels"],place:["يخرج الشريان من الأبهر عند الفقرة القطنية الرابعة ويمر بالحلقة الأربية. ويصب الوريد الأيمن في الأجوف الخلفي والأيسر في الوريد الكلوي الأيسر.","The artery leaves the aorta at the fourth lumbar vertebra and passes through the inguinal ring. The right vein drains into the caudal vena cava, the left into the left renal vein."],care:["إذا انزلق الرباط فقد تنسحب إلى البطن وتنزف هناك والجرح شبه جاف.","If a tie slips they can pull back and bleed into the abdomen while the wound looks almost dry."],src:[["V","2143"],["Y","250-251"]]},{id:"ring",name:["الحلقة الأربية","Inguinal ring"],place:["في جدار البطن إلى جانب الخط الأوسط أمام الصفن. منها يمر الحبل المنوي إلى البطن.","In the abdominal wall beside the midline, in front of the scrotum. The cord passes through it into the abdomen."],care:["الفراغ داخل الغلاف متصل بالبطن عندها.","Here the space inside the tunic is continuous with the abdomen."],src:[["V","2143"]]},...["ureterL","ureterR"].map(i=>({..._h(i)[0],danger:ku,place:["من نقير الكلية إلى الخلف على جدار البطن الظهري حتى المثانة. ويعبر الأسهر من جهته البطنية قرب المثانة.","From the hilus of the kidney back along the dorsal wall to the bladder. Near the bladder the ductus deferens crosses on its ventral side."],care:void 0,src:[["V","2143"],["V","1762"]]})),{id:"bladder",name:["المثانة","Bladder"],place:["على الخط الأوسط أمام العانة، ملاصقة لجدار البطن السفلي.","On the midline in front of the pubis, against the ventral wall."],src:[["Y","225"]]},..._h("aorta","cava","renal","pubis","umbilicus").map(i=>({...i,...i.id==="aorta"?{place:["على الخط الأوسط تحت الفقرات. منه يخرج الشريانان الخصويان عند الفقرة القطنية الرابعة.","On the midline beneath the vertebrae. The testicular arteries leave it at the fourth lumbar vertebra."],src:[["V","2143"]]}:{},...["pubis","umbilicus"].includes(i.id)?{care:void 0}:{}})),{id:"kidneyR",name:["الكلية اليمنى","Right kidney"],place:["خلف الصفاق تحت العضلات القطنية، أقرب إلى الرأس من اليسرى.","Behind the peritoneum under the sublumbar muscles, nearer to the head than the left one."],src:[["V","2184"]]},{id:"kidneyL",name:["الكلية اليسرى","Left kidney"],place:["خلف الصفاق تحت العضلات القطنية، أبعد إلى الخلف من اليمنى.","Behind the peritoneum under the sublumbar muscles, further back than the right one."],src:[["V","2184"]]},{id:"fascia",name:["اللفافة المنوية","Spermatic fascia"],place:["بين الجلد والغلاف الخارجي للخصية.","Between the skin and the outer tunic of the testis."],care:["حافتاها الخارجيتان هما ما تخيطه، بعيداً عن الإحليل.","Its outer edges are what you suture, away from the urethra."],src:[["V","2143"],["Y","246-247"]]},{id:"skin",name:["الجلد","Skin"],place:["يُحلق من مقدمة الصفن إلى منتصف القضيب.","Clipped from the front of the scrotum to halfway along the penis."],src:[["F","728"],["Y","244"]]}],Fr={pos:[1,2.7,3.1],at:[.05,.85,1.3]},ox={key:"castrate-dog",model:{kind:"castration",species:"dog"},codes:["SGX-uro-castration_dog"],title:["خصي ذكر الكلب: محاكاة ثلاثية الأبعاد","Castration of a dog: 3D simulation"],intro:["الكلب مستلقٍ على ظهره ورأسه إلى أعلى الشاشة، فيمينه على يسار الشاشة. نحاكي الطريقة المغلقة بشق أمام الصفن. أدر النموذج بإصبع، وكبّره بإصبعين، والمس أي عضو لتعرف موضعه.","The dog lies on its back with its head at the top, so its right side is on the left of the screen. We simulate the closed technique through a cut in front of the scrotum. Turn the model with one finger, zoom with two, and touch any organ to learn where it lies."],start:Qo,structures:ax,steps:[{id:"anatomy",title:["اعرف المكان قبل الشق","Know the place before you cut"],text:["الخصية داخل غلاف متين متصل بالبطن عند الحلقة الأربية. والإحليل على الخط الأوسط تحت مكان الشق تماماً. لذلك تقطع فوق الخصية نفسها بعد دفعها إلى الأمام.","Each testis sits in a tough tunic that is continuous with the abdomen at the inguinal ring. The urethra lies on the midline exactly beneath the incision. That is why you cut over the testis itself, once it is pushed forward."],src:[["V","2143"],["Y","244-245"]],place:["الصفن على ثلثي المسافة من الشرج إلى فتحة القلفة. ومن كل خصية يسير الحبل المنوي إلى الأمام حتى الحلقة الأربية.","The scrotum lies two-thirds of the way from the anus to the opening of the prepuce. From each testis the cord runs forwards to the inguinal ring."],placeSrc:[["V","2143"]],view:{pos:[.4,3.8,3.3],at:[0,.2,1.3]},set:{...Qo,ghostSkin:1,ghostWall:1,bones:1},labels:["ring","scrotum","prostate","penis","testicularArtery","cordL","epididymisL","ductusL"],tasks:[Ke({tool:"look",target:["testisL"],ask:["المس الخصية اليسرى.","Touch the left testis."],done:["صحيح. وهي عادة أبعد إلى الخلف من اليمنى.","Right. It usually hangs further back than the right one."]}),Ke({tool:"look",target:["urethra"],ask:["المس الإحليل.","Touch the urethra."],done:["صحيح. هو تحت الجلد مباشرة على الخط الأوسط.","Right. It is just under the skin on the midline."]}),Ke({tool:"look",target:["cordL","cordR","cremasterL","cremasterR"],ask:["المس أحد الحبلين المنويين.","Touch one of the spermatic cords."],done:["صحيح. هذا ما ستربطه.","Right. This is what you will ligate."]})]},{id:"plan",title:["اختر الطريقة ومكان الشق","Choose the technique and the place"],text:["الطريقة المغلقة تبقي الغلاف الخارجي مغلقاً فلا يُفتح طريق إلى البطن، لكن الرباط يقع على نسيج أكثر. والمفتوحة تشق الغلاف وتربط الأوعية مباشرة، وتُنصح غالباً فوق نحو 20 كغ. كلبنا هنا أصغر من ذلك.","The closed technique keeps the outer tunic shut, so no path to the abdomen is opened, but the tie sits on more tissue. The open technique cuts the tunic and ties the vessels directly, and is often advised above about 20 kg. Our dog is smaller than that."],src:[["Y","244"]],warn:{text:["تحسس الخصيتين في الصفن قبل التخدير.","Feel for both testes in the scrotum before anaesthesia."],src:[["F","728"],["Y","244"]]},place:["الشق على الخط الأوسط أمام الصفن مباشرة، فوق القضيب.","The cut is on the midline just in front of the scrotum, over the penis."],placeSrc:[["Y","245-247"]],view:{pos:[.9,3.1,3.5],at:[0,.6,1.3]},set:{ghostSkin:0,ghostWall:0,bones:0},labels:["scrotum","prepuce"],tasks:[{kind:"choice",tool:"look",ask:["أي غلاف تبقيه مغلقاً في الطريقة المغلقة؟","Which coat stays shut in the closed technique?"],done:["صحيح: الغلالة الغمدية الجدارية.","Right: the parietal vaginal tunic."],options:[{text:["الغلالة الغمدية الجدارية","Parietal vaginal tunic"],ok:!0,why:["",""]},{text:["جلد الصفن","Scrotal skin"],why:["الجلد يُشق في الطريقتين، لكن أمام الصفن.","Skin is cut in both techniques, though in front of the scrotum."]},{text:["اللفافة المنوية","Spermatic fascia"],why:["تُشق اللفافة في الطريقتين للوصول إلى الخصية.","The fascia is cut in both techniques to reach the testis."]}]},Ke({tool:"scalpel",target:["site-front"],ask:["المس مكان الشق.","Touch the place of the incision."],done:["صحيح. على الخط الأوسط أمام الصفن.","Right. On the midline in front of the scrotum."],candidates:[{id:"site-front"},{id:"site-scrotum",why:["جلد الصفن رقيق ويتورم بسهولة فيلعقه الكلب. الشق المعتاد أمامه.","Scrotal skin is thin, swells easily and gets licked. The usual cut is in front of it."]},{id:"site-prepuce",why:["هنا القلفة، بعيداً عن الخصيتين.","This is the prepuce, far from the testes."]}]})]},{id:"push",title:["ادفع الخصية إلى الأمام","Push the testis forward"],text:["ادفع خصية واحدة من الصفن إلى الأمام حتى تصبح تحت مكان الشق، وثبتها هناك بيدك طوال القطع.","Push one testis out of the scrotum until it lies under the place of the cut, and hold it there while you cut."],src:[["Y","244-245"],["F","732-733"]],place:["الخصية الآن بين الجلد والقضيب، فهي بين مشرطك والإحليل.","The testis now lies between skin and penis, so it is between your blade and the urethra."],placeSrc:[["Y","244-245"]],view:Fr,labels:["scrotum"],tasks:[{kind:"hold",tool:"finger",target:["testisL","scrotum"],ms:1300,drives:"pushL",ask:["اضغط على نصف الصفن الأيسر واستمر حتى تصل الخصية إلى أمام الصفن.","Press on the left half of the scrotum and keep pressing until the testis is in front of it."],done:["الخصية ثابتة على الخط الأوسط أمام الصفن.","The testis is held on the midline in front of the scrotum."]}]},{id:"skin",title:["اقطع فوق الخصية","Cut over the testis"],text:["اقطع الجلد واللفافة فوق الخصية مباشرة. وتوقف عند الغلاف الأبيض اللامع دون أن تفتحه.","Cut skin and fascia straight over the testis. Stop at the shiny white tunic without opening it."],src:[["Y","244-245"],["F","732-733"]],warn:{text:["لا تقطع على الخط الأوسط إذا انزلقت الخصية من تحت المشرط: الإحليل تحته مباشرة.","Do not cut on the midline if the testis slips from under the blade: the urethra is right beneath."],src:[["Y","244-247"]]},place:["الطبقات: الجلد، ثم عضلة الدارتوس، ثم اللفافة المنوية، ثم الغلالة الجدارية.","Layers: skin, dartos, spermatic fascia, parietal tunic."],placeSrc:[["V","2143"]],view:{pos:[.7,2.5,2.6],at:[0,.85,1.27]},labels:[],tasks:[{kind:"drag",tool:"scalpel",path:"line-skin",drives:"cutS",ask:["ضع إصبعك على بداية الخط واسحب المشرط فوق الخصية.","Put your finger on the start of the line and draw the scalpel over the testis."],done:["ظهرت الخصية داخل غلافها.","The testis shows inside its tunic."],set:{openS:.85}}]},{id:"out",title:["أخرج الخصية داخل غلافها","Bring the testis out in its tunic"],text:["اعصر الخصية إلى الخارج والغلاف مغلق. ثم امسح الدهن عن الحبل بشاشة، ومزّق ارتباطاته بالصفن حتى يطول الحبل.","Squeeze the testis out with its tunic closed. Then wipe the fat off the cord with a swab and tear its attachments to the scrotum until the cord is long."],src:[["Y","245-246"],["F","734"]],place:["ارتباط الغلاف بالصفن في الطرف الخلفي للخصية. والعضلة المشمرة على سطح الحبل من الخارج.","The tunic is tied to the scrotum at the back end of the testis. The cremaster runs on the outside of the cord."],placeSrc:[["Y","243-246"],["V","2143"]],view:Fr,labels:["cordL","epididymisL"],tasks:[Ke({tool:"finger",target:["testisL"],ask:["المس الخصية لتعصرها إلى الخارج.","Touch the testis to squeeze it out."],done:["خرجت الخصية، والدهن والارتباطات ما زالت تشدها.","The testis is out, still held by fat and attachments."],set:{outL:1,openS:1}}),{kind:"drag",tool:"finger",path:"stripL",drives:"stripL",ask:["امسح الدهن عن الحبل من الخصية نحو الجرح.","Wipe the fat off the cord, from the testis towards the wound."],done:["أصبح الحبل طويلاً ونظيفاً، وتظهر فيه الأوعية والأسهر.","The cord is long and clean: you can see the vessels and the ductus."]}]},{id:"clamps",title:["ضع ثلاثة ملاقط","Place three clamps"],text:["ضع ثلاثة ملاقط على الحبل كله داخل غلافه: الأول في أعمق نقطة، ثم الثاني، ثم الثالث من جهة الخصية.","Place three clamps across the whole cord in its tunic: the first deepest, then the second, then the third on the side of the testis."],src:[["Y","245-246"],["F","734"]],place:["الأعمق هو الأقرب إلى الحلقة الأربية، ومنها يأتي الشريان.","Deepest means nearest to the inguinal ring, where the artery comes from."],placeSrc:[["V","2143"]],view:Fr,labels:["cordL","cremasterL"],tasks:[Ke({tool:"clamp",target:["site-c1L"],ask:["ضع الملقط الأول.","Place the first clamp."],done:["يهرس الملقط الأعمق أخدوداً يجلس فيه الرباط.","The deepest clamp crushes a groove for the ligature."],set:{c1L:1},candidates:[{id:"site-c1L"},{id:"site-c2L",why:["ابدأ بالأعمق، وإلا لن يبقى مكان للرباط تحته.","Start with the deepest, or no room is left for the ligature."]},{id:"site-c3L",why:["هذا مكان الملقط الثالث بجوار الخصية. ابدأ بالأعمق.","This is the place of the third clamp, by the testis. Start with the deepest."]}]}),Ke({tool:"clamp",target:["site-c2L"],ask:["ضع الملقط الثاني.","Place the second clamp."],done:["سيمسك هذا الملقط الجدعة بعد القطع.","This clamp will hold the stump after the cut."],set:{c2L:1},candidates:[{id:"site-c2L"},{id:"site-c3L",why:["بقي مكان الملقط الأوسط أولاً.","The middle clamp comes first."]}]}),Ke({tool:"clamp",target:["site-c3L"],ask:["ضع الملقط الثالث.","Place the third clamp."],done:["يمنع الثالث رجوع الدم من جهة الخصية.","The third stops back-bleeding from the testis."],set:{c3L:1},candidates:[{id:"site-c3L"}]})]},{id:"ligate",title:["اربط الحبل مرتين","Ligate the cord twice"],text:["ضع رباطاً دائرياً في أعمق أخدود بعد رفع ملقطه. ثم رباطاً ثانياً يمر عبر العضلة المشمرة حتى لا ينزلق.","Tie an encircling ligature in the deepest groove as its clamp comes off. Then a second one passed through the cremaster, so that it cannot slip."],src:[["Y","245-246"],["F","734"]],place:["العضلة المشمرة على السطح الخارجي للغلاف. تمرير الإبرة عبرها يثبت الرباط.","The cremaster lies on the outside of the tunic. Passing the needle through it anchors the ligature."],placeSrc:[["V","2143"],["Y","245-246"]],view:{pos:[.9,2.4,2.6],at:[.12,.98,1.27]},labels:["cremasterL","testisL"],tasks:[Ke({tool:"suture",target:["site-c1L"],ask:["أين يجلس الرباط الأول؟","Where does the first ligature sit?"],done:["رُفع الملقط الأول وجلس الرباط في أخدوده.","The first clamp is off and the ligature sits in its groove."],set:{c1L:0,ligAL:1},candidates:[{id:"site-c1L"},{id:"site-c3L",why:["هذا بجوار الخصية، وسيخرج معها. اربط من جهة الحلقة الأربية.","This is by the testis and leaves with it. Tie on the side of the inguinal ring."]}]}),Ke({tool:"suture",target:["cremasterL","site-ligBL"],ask:["ضع الرباط الثاني: من خلال أي بنية تمرر الإبرة؟","Place the second ligature: through which structure do you pass the needle?"],done:["صحيح: العضلة المشمرة. رباطان ثابتان على الحبل.","Right: the cremaster. Two secure ligatures on the cord."],set:{ligBL:1}})]},{id:"cut",title:["اقطع وافحص الجدعة","Cut and check the stump"],text:["اقطع بين الملقط الثاني والثالث. أمسك الجدعة بملقط الأنسجة، وافتح الملقط المرقئ، وانتظر. لا تعود إلى الجرح إلا الجدعة الجافة.","Cut between the second and third clamps. Hold the stump with thumb forceps, open the clamp and wait. Only a dry stump goes back."],src:[["Y","246"],["F","733"]],warn:{text:["إذا انزلق الرباط فقد تنسحب الأوعية إلى البطن وتنزف هناك، ويبقى الجرح شبه جاف.","If a tie slips, the vessels can pull back and bleed into the abdomen while the wound looks almost dry."],src:[["Y","250-251"]]},place:["تعود الجدعة تحت الجلد باتجاه الحلقة الأربية.","The stump slides back under the skin towards the inguinal ring."],placeSrc:[["V","2143"],["Y","246"]],view:Fr,labels:["testisL"],tasks:[Ke({tool:"scalpel",target:["site-cutL"],ask:["أين تقطع الحبل؟","Where do you cut the cord?"],done:["خرجت الخصية، والملقط الثاني ما زال يمسك الجدعة.","The testis is off; the second clamp still holds the stump."],set:{cutL:1,c3L:0},candidates:[{id:"site-cutL"},{id:"site-ligBL",why:["لو قطعت هنا لقطعت الرباط وبقيت الأوعية مفتوحة.","Cutting here goes through the ligature and leaves the vessels open."]}]}),Ke({tool:"thumb",target:["site-edgeL"],ask:["من أين تمسك الجدعة قبل فتح الملقط؟","Where do you hold the stump before opening the clamp?"],done:["الجدعة جافة، فعادت تحت الجلد.","The stump is dry, so it goes back under the skin."],set:{c2L:0,dropL:1},candidates:[{id:"site-edgeL"},{id:"site-knotL",why:["لا تمسك من الخيط: ستسحب العقدة.","Not by the suture: you would pull the knot off."]}]})]},{id:"right",title:["الخصية الثانية من الشق نفسه","The second testis through the same cut"],text:["ادفع الخصية الثانية إلى فتحة الجلد نفسها، واقطع اللفافة فوقها، وكرّر الخطوات بالترتيب نفسه.","Push the second testis to the same skin opening, cut the fascia over it and repeat the steps in the same order."],src:[["Y","246"],["F","733"]],place:["لا حاجة إلى شق ثانٍ في الجلد: كلتا الخصيتين تصلان إلى الخط الأوسط.","No second skin cut is needed: both testes reach the midline."],placeSrc:[["Y","246"],["F","733"]],view:{pos:[-1,2.7,3.1],at:[-.05,.85,1.3]},labels:["scrotum"],tasks:[{kind:"hold",tool:"finger",target:["testisR","scrotum"],ms:1300,drives:"pushR",ask:["ادفع الخصية اليمنى إلى الشق نفسه.","Push the right testis to the same incision."],done:["الخصية اليمنى تحت الشق.","The right testis is under the incision."]},{kind:"play",tool:"look",button:["نفّذ الجهة اليمنى","Perform the right side"],ask:["شاهد الخطوات نفسها متتابعة.","Watch the same steps in order."],done:["خرجت الخصيتان. بقي الإغلاق.","Both testes are out. Only the closure remains."],frames:[{outR:1},{stripR:1},{c1R:1},{c2R:1},{c3R:1},{c1R:0,ligAR:1},{ligBR:1},{cutR:1,c3R:0},{c2R:0,dropR:1}]}]},{id:"close",title:["أغلق بعيداً عن الإحليل","Close away from the urethra"],text:["اجمع الحافتين الخارجيتين لشقي اللفافة، وابقَ بعيداً عن الإحليل في الوسط. ثم أغلق ما تحت الجلد، ثم غرزة مدفونة في الجلد، لأن الخيوط الخارجية تحتك بالفخذين.","Join the outer edges of the two fascial cuts and stay off the urethra in the middle. Then close the subcutis, then a buried skin stitch, because loose skin sutures rub on the thighs."],src:[["Y","246-247"],["F","733"]],place:["في قاع الجرح القضيب، وعليه الإحليل على الخط الأوسط.","The penis lies at the bottom of the wound, with the urethra on it at the midline."],placeSrc:[["Y","245-247"]],view:{pos:[.6,2.3,2.5],at:[0,.75,1.25]},labels:["urethra"],tasks:[Ke({tool:"suture",target:["site-fascia"],ask:["أين تضع الغرز في اللفافة؟","Where do the fascial stitches go?"],done:["التقت حافتا اللفافة فوق الإحليل دون أن تلمسه.","The fascial edges meet over the urethra without touching it."],set:{sutF:1,openS:.45},candidates:[{id:"site-fascia"},{id:"site-urethra",why:["هذا الإحليل على الخط الأوسط. خذ الحافتين الخارجيتين فقط.","This is the urethra on the midline. Take the outer edges only."]}]}),Ke({tool:"suture",target:["wound","fascia","penis","site-fascia"],ask:["أغلق ما تحت الجلد: المس الجرح.","Close the subcutis: touch the wound."],done:["أُغلق الفراغ تحت الجلد.","The dead space is closed."],set:{openS:.15}}),{kind:"choice",tool:"suture",ask:["كيف تغلق الجلد هنا؟","How do you close the skin here?"],done:["انتهت العملية. امنع اللعق وقلّل الحركة.","The operation is finished. Stop licking and limit exercise."],set:{openS:0},options:[{text:["غرز خارجية رخوة","Loose external stitches"],why:["تحتك أطرافها بالفخذين فيلعقها الكلب.","Their ends rub on the thighs and the dog licks them."]},{text:["غرزة مدفونة في الجلد","A buried skin stitch"],ok:!0,why:["",""]}]}]},{id:"after",title:["ما تخبر به المالك","What to tell the owner"],text:["امنع اللعق وقلّل الحركة. معظم التورم الدموي في الصفن يزول بالراحة. وراقب شحوب اللثة أو بطء الإفاقة أو انتفاخ البطن، فهي تدل على نزف داخلي يحتاج جراحة فوراً.","Stop licking and limit exercise. Most scrotal blood swellings settle with rest. Watch for pale gums, slow recovery or a swelling belly: they mean bleeding inside that needs surgery at once."],src:[["F","745"],["F","735"],["Y","250-251"]],place:["الأوعية المنزلقة تنسحب نحو منشئها خلف الكلية.","Vessels that slip pull back towards their origin behind the kidney."],placeSrc:[["Y","250-251"],["V","2143"]],view:{pos:[.9,3.1,3.5],at:[0,.6,1.3]},labels:[],tasks:[{kind:"choice",tool:"look",ask:["حتى متى قد يبقى الكلب مخصباً بعد الخصي؟","For how long may the dog stay fertile after castration?"],done:["صحيح: حتى 3 أسابيع. أبعده عن الإناث في الشبق.","Right: up to 3 weeks. Keep him from females in heat."],options:[{text:["لا يبقى مخصباً أبداً","Not at all"],why:["يذكر الكتاب أنه قد يبقى مخصباً مدة بعد الخصي.","The book says he may stay fertile for a while."]},{text:["حتى 3 أسابيع","Up to 3 weeks"],ok:!0,why:["",""]},{text:["حتى 6 أشهر","Up to 6 months"],why:["أطول مما يذكره الكتاب: حتى 3 أسابيع.","Longer than the book gives: up to 3 weeks."]}]}]}]},lx=Object.fromEntries([...["ovaryL","ovaryR"].map(i=>[i,{place:["خلف القطب الخلفي للكلية في الجهة نفسها. طوله 8 إلى 9 ملم، بيضاوي ومتحرك، ودهن الجراب حوله قليل فتراه بسهولة.","Behind the caudal pole of the kidney on its side. It is 8 to 9 mm long, oval and mobile, with little fat in the bursa, so it is easily seen."],src:[["V","2109"]],care:["يجب أن يخرج كاملاً. بقاء جزء منه يعيد علامات الشبق.","It must come out whole. A piece left behind brings the signs of heat back."]}]),...["suspL","suspR"].map(i=>[i,{care:["رخو في القطة، وغالباً يخرج المبيض دون قطعه.","Loose in the cat: the ovary usually comes out without breaking it."],src:[["V","2109"],["M","693"],["C","261"]]}]),["uterus",{care:["يُربط في القطة أمام عنق الرحم بمسافة واضحة.","In the queen it is ligated well in front of the cervix."],src:[["Y","225"],["V","2109"],["M","693"]]}],["cervix",{place:["بين جسم الرحم والمهبل. وهو في القطة أقرب إلى مثلث المثانة منه في الكلبة، ويمر الحالبان بجانبيه.","Between uterine body and vagina. In the cat it lies nearer to the bladder trigone than in the dog, with a ureter on each side."],care:["لا تربط بجواره: الحالبان هنا.","Do not tie next to it: the ureters are here."],src:[["V","2110"],["M","693"]]}],["spine",{place:["سقف البطن من جهة الظهر. والقطة هنا مستلقية على ظهرها.","The dorsal roof of the abdomen. Here the cat lies on its back."]}]]),cx=.667,Ns=Object.fromEntries(Sl.steps.map(i=>[i.id,i])),hn=(i,e={},t=cx)=>{const n=Ns[i],{pos:s,at:r}=n.view;return{...n,view:{pos:[s[0],s[1],s[2]+t],at:[r[0],r[1],r[2]+t]},...e}},hx={key:"spay-cat",model:{kind:"spay",species:"cat"},codes:["COL-uro-ohe_cat"],title:["تعقيم أنثى القط: محاكاة ثلاثية الأبعاد","Spaying a queen: 3D simulation"],intro:["القطة مستلقية على ظهرها ورأسها إلى أعلى الشاشة، فيمينها على يسار الشاشة. النموذج مكبّر عن حجم القطة الحقيقي. أدره بإصبع، وكبّره بإصبعين، والمس أي عضو لتعرف موضعه.","The cat lies on its back with its head at the top, so its right side is on the left of the screen. The model is drawn larger than a real cat. Turn it with one finger, zoom with two, and touch any organ to learn where it lies."],start:$s,structures:ma.map(i=>({...i,...lx[i.id]})),steps:[hn("anatomy",{text:["ثلاثة فروق عن الكلبة: دهن الجراب قليل فترى المبيض بسهولة، والرباط المعلّق رخو، وعنق الرحم أقرب إلى مثلث المثانة فتربط جسم الرحم بعيداً أمامه.","Three differences from the bitch: little fat in the bursa, so you see the ovary easily; a loose suspensory ligament; and a cervix nearer to the bladder trigone, so the uterine body is tied well in front of it."],src:[["V","2109"],["M","693"]],tasks:[...Ns.anatomy.tasks.slice(0,2),Ke({tool:"look",target:["cervix"],ask:["المس عنق الرحم.","Touch the cervix."],done:["صحيح. لاحظ قربه من المثانة والحالبين. لذلك يكون الرباط أمامه بمسافة.","Right. See how close it is to the bladder and ureters. That is why the ligature goes well in front of it."]})]},0),hn("plan",{text:["قسّم المسافة من السرة إلى حافة العانة إلى ثلاثة أثلاث. في القطة يكون الشق في الثلث الأوسط، لأن جسم الرحم أبعد إلى الخلف وهو الجزء الذي يصعب الوصول إليه.","Divide the distance from umbilicus to pubic brim into thirds. In the cat the incision goes in the middle third, because the uterine body lies further back and is the part that is hard to reach."],src:[["F","730"],["M","693"]],tasks:[Ke({tool:"scalpel",target:["zone-middle"],ask:["في أي ثلث تفتح؟ المس مكان الشق.","Which third do you open? Touch the place."],done:["صحيح. الثلث الأوسط في القطة.","Right. The middle third in the cat."],set:{drape:1},candidates:[{id:"zone-cranial",why:["الثلث الأمامي للكلبة البالغة. في القطة سيصعب عليك الوصول إلى جسم الرحم.","The cranial third is for the adult bitch. In the cat the uterine body would be hard to reach."]},{id:"zone-middle"},{id:"zone-caudal",why:["الثلث الخلفي للقطيطات قبل البلوغ. هنا أنت فوق المثانة وبعيد عن المبيضين.","The caudal third is for kittens before puberty. Here you are over the bladder, far from the ovaries."]}]})]},0),hn("skin",{text:["شق واحد خلال الجلد والدهن حتى ترى الخط الأبيض. لا تسلخ الدهن جانبياً عن الصفاق: هذا الدهن يساعد على التئام الجرح في القطط.","One cut through skin and fat down to the linea alba. Do not strip the fat sideways off the fascia: in cats this fat helps the wound to heal."]}),hn("linea"),hn("find"),hn("suspensory",{id:"ovary",title:["أخرج المبيض","Bring out the ovary"],text:["ارفع القرن وتتبّعه إلى المبيض. يخرج المبيض غالباً دون قطع الرباط المعلّق لأنه رخو في القطة.","Lift the horn and follow it to the ovary. The ovary usually comes out without breaking the suspensory ligament, which is loose in the cat."],src:[["C","261"],["M","693"]],warn:{text:["إذا احتاج الرباط إلى قطع فابتعد بالمقص عن أوعية السويقة.","If the ligament has to be cut, keep the scissors away from the vessels of the pedicle."],src:[["C","261"],["M","693"]]},view:{pos:[1.9,2.9,1.7],at:[.38,.2,.2]},labels:["suspL","kidneyL","pedicleL","hornL"],tasks:[Ke({tool:"finger",target:["ovaryL"],ask:["المس المبيض الأيسر لترفعه خارج الجرح.","Touch the left ovary to lift it out of the wound."],done:["خرج المبيض والرباط المعلّق ما زال سليماً.","The ovary is out, with the suspensory ligament still whole."],set:{liftL:1,bones:0}}),{kind:"choice",tool:"scissors",ask:["وإذا كان الرباط مشدوداً ولم يخرج المبيض؟","And if the ligament is tight and the ovary does not come out?"],done:["صحيح: بالمقص، بعيداً عن الأوعية.","Right: with scissors, away from the vessels."],set:{suspL:0},options:[{text:["أشد القرن بقوة أكبر","Pull harder on the horn"],why:["الشد ينتقل إلى أوعية السويقة وقد يمزقها.","The pull goes to the vessels of the pedicle and may tear them."]},{text:["أقطع الرباط بالمقص بعيداً عن الأوعية","Cut the ligament with scissors, away from the vessels"],ok:!0,why:["",""]},{text:["أحرّك إصبعي عليه يميناً ويساراً","Rub it from side to side with a finger"],why:["الفرك يميناً ويساراً يمزق أوعية السويقة.","Rubbing from side to side tears the vessels of the pedicle."]}]}]}),hn("clamps",{text:["افتح نافذة في الرباط العريض خلف أوعية المبيض مباشرة. ثم ضع ثلاثة ملاقط: الأول في أعمق نقطة، والثاني فوقه، والثالث بجوار المبيض دون أن يمسك نسيجه.","Open a window in the broad ligament just behind the ovarian vessels. Then place three clamps: the first as deep as possible, the second above it, the third next to the ovary without catching it."],src:[["Y","226"],["C","261"]]}),hn("ligate"),hn("cut"),hn("right",{place:["الكلية اليمنى أقرب إلى الرأس من اليسرى، والمبيض الأيمن خلفها.","The right kidney lies nearer to the head than the left, with the right ovary behind it."],placeSrc:[["V","2184"],["V","2109"]],tasks:[Ns.right.tasks[0],{...Ns.right.tasks[1],frames:[{liftR:1},{suspR:0},{windowR:1},{c1R:1},{c2R:1},{c3R:1},{c1R:0,ligAR:1},{ligBR:1},{cutR:1},{c2R:0},{dropR:1}]}]}),hn("broad",{text:["مزّقه أو اقطعه من المبيض إلى جسم الرحم، بموازاة الرحم وإلى الخارج من أوعيته، حتى تبقى الأوعية مع الرحم. ويُربط إذا كانت القطة في شبق أو حاملاً.","Tear or cut it from the ovary to the uterine body, parallel to the uterus and lateral to its vessels, so that they stay with the uterus. Ligate it if the cat is in heat or pregnant."],src:[["Y","228"],["F","730"],["C","261-262"]]},.4),hn("body",{text:["شدّ الرحم بلطف نحو الرأس. ضع رباطين يشملان شرياني الرحم أمام عنق الرحم بمسافة واضحة. الرحم الطري قد يقطعه الملقط بدلاً من أن يهرسه، فاربط دون ملقط أو ضعه أمام الأربطة فقط.","Draw the uterus gently forwards. Place two ligatures that take in both uterine arteries, well in front of the cervix. A clamp may cut a soft uterus instead of crushing it, so tie without a clamp, or clamp only in front of the ligatures."],src:[["M","693"],["F","730"],["C","262"]],warn:{text:["شاهد عنق المثانة قبل العقد: عنق الرحم والحالبان قريبان منه في القطة.","See the bladder neck before you tie: in the cat the cervix and the ureters are close to it."],src:[["C","262"],["M","693"]]},view:{pos:[.9,2.9,3.4],at:[0,.6,1.12]},tasks:[Ke({tool:"suture",target:["site-lig1"],ask:["أين تضع الرباط الأول لجسم الرحم في القطة؟","Where does the first ligature of the uterine body go in the cat?"],done:["صحيح. أمام عنق الرحم بمسافة واضحة.","Right. Well in front of the cervix."],set:{ligU1:1},candidates:[{id:"site-lig1"},{id:"site-cervix",why:["هذا عنق الرحم، وهو في القطة ملاصق تقريباً لمثلث المثانة والحالبين. ابتعد عنه إلى الأمام.","This is the cervix, which in the cat lies close to the bladder trigone and the ureters. Go further forward."]}]}),Ke({tool:"suture",target:["site-lig2"],ask:["ضع الرباط الثاني أمام الأول.","Place the second ligature in front of the first."],done:["رباطان يشملان الشريانين، والملقط أمامهما فقط.","Two ligatures take in both arteries, with the clamp in front of them only."],set:{ligU2:1,clampU:1},candidates:[{id:"site-lig2"}]}),Ke({tool:"scalpel",target:["site-cutU"],ask:["أين تقطع جسم الرحم؟","Where do you divide the uterine body?"],done:["خرج الرحم والمبيضان. افتح كل جراب وتأكد من مبيض كامل.","Uterus and ovaries are out. Open each bursa and check for a whole ovary."],set:{cutU:1,removed:1},candidates:[{id:"site-cutU"},{id:"site-near",why:["بين الرباطين أو ملاصقاً لهما سينزلق الرباط. اترك مسافة.","Between the ligatures or right against them, they slip off. Leave a gap."]}]})]}),hn("inspect",{},.2),hn("close",{set:{...Ns.close.set}})]},ux=Object.fromEntries([Sl,ox,jv,hx,nx,Qv].map(i=>[i.key,i])),vh=[{id:"scalpel",name:["مشرط","Scalpel"]},{id:"scissors",name:["مقص","Scissors"]},{id:"hook",name:["خطاف التعقيم","Spay hook"]},{id:"finger",name:["الإصبع","Finger"]},{id:"clamp",name:["ملقط مرقئ","Haemostat"]},{id:"suture",name:["خيط وإبرة","Suture"]},{id:"thumb",name:["ملقط أنسجة","Thumb forceps"]}],dx=[{id:"gut",of:"intestine",name:["الأمعاء والمعدة","Bowel and stomach"]},{id:"vessels",of:"aorta",name:["الأوعية الكبيرة","Large vessels"]},{id:"broad",of:"broad",name:["الرباط العريض","Broad ligament"]},{id:"bones",name:["العظام","Bones"]}];function Or({src:i}){const{pick:e}=el();return Me.jsx("div",{className:"deep-src",children:i.map(([t,n])=>Me.jsxs("span",{children:[Me.jsx("bdi",{children:rd[t].short})," ",e("ص","p.")," ",Me.jsx("bdi",{children:n})]},t+n))})}function vx(){const{key:i=""}=Xu(),{pick:e}=el(),t=ux[i];return t?Me.jsx(fx,{sim:t},i):Me.jsx(yh,{title:e("لا توجد محاكاة لهذه العملية بعد","No simulation of this operation yet")??""})}function fx({sim:i}){const{pick:e,lang:t}=el(),n=Yu(),[s]=qu(),r=s.get("from"),a=Et.useCallback(V=>sd(t==="ar"?V[0]:V[1]),[t]),o=Et.useRef(null),l=Et.useRef(null),[c,h]=Et.useState(!1),[u,m]=Et.useState("look"),[f,_]=Et.useState(0),[S,d]=Et.useState(0),[g,E]=Et.useState("look"),[R,T]=Et.useState(!1),[P,v]=Et.useState(null),[p,b]=Et.useState(null),[D,C]=Et.useState(!0),[N,H]=Et.useState({}),[U,W]=Et.useState(null),[q,le]=Et.useState(0),[Y,ae]=Et.useState(!1),[te,O]=Et.useState(!1),[he,Q]=Et.useState(!1),[Fe,G]=Et.useState({}),[I,se]=Et.useState(0),[Ae,ie]=Et.useState(()=>{var V;return(V=$u()[i.key])==null?void 0:V.best}),be=i.steps[f],$=u==="look"?null:be.tasks[S]??null,Z=u==="guide",ye=Et.useMemo(()=>i.steps.reduce((V,Ie)=>V+Ie.tasks.length,0),[i]),xe=Object.values(Fe).reduce((V,Ie)=>V+Ie,0),K=U??(u==="look"||Ir(i,f,S).ghostSkin>.5),ve=Et.useRef({tap:V=>{},finished:()=>{}});Et.useEffect(()=>{try{l.current=new Yv(o.current,i.model,Ir(i,0),{tap:V=>ve.current.tap(V),progress:le,finished:()=>ve.current.finished()}),l.current.view(i.steps[0].view,0),o.current.sim=l.current}catch{h(!0)}return()=>{var V;(V=l.current)==null||V.dispose(),l.current=null}},[i]),Et.useEffect(()=>{var V;(V=l.current)==null||V.task(R||Y?null:$,Z)},[$,Z,R,Y]),Et.useEffect(()=>{var V;(V=l.current)==null||V.hide(N)},[N]),Et.useEffect(()=>{var V;(V=l.current)==null||V.select((p==null?void 0:p.id)??null)},[p]),Et.useEffect(()=>{var Ie;const V=!D||u==="test"?[]:[...be.labels,...p&&!be.labels.includes(p.id)?[p.id]:[]];(Ie=l.current)==null||Ie.names(V.map(ue=>({id:ue,text:a(i.structures.find(st=>st.id===ue).name)})))},[D,u,be,p,a,i]),Et.useEffect(()=>{if(!te)return;const V=Ie=>{Ie.key==="Escape"&&O(!1)};return document.documentElement.style.overflow="hidden",addEventListener("keydown",V),()=>{document.documentElement.style.overflow="",removeEventListener("keydown",V)}},[te]);const j=(V,Ie)=>{var ue,st,We,Be,A;m(V),_(Ie),d(0),v(null),b(null),T(!1),le(0),ae(!1),Q(!1),W(null),E(V==="guide"?i.steps[Ie].tasks[0].tool:"look"),(ue=l.current)==null||ue.use("look",""),(st=l.current)==null||st.state(Ir(i,Ie)),(We=l.current)==null||We.view(i.steps[Ie].view),(((Be=o.current)==null?void 0:Be.getBoundingClientRect().top)??0)<60&&((A=document.querySelector(".sim"))==null||A.scrollIntoView({block:"start"}))},X=V=>{G({}),se(0),j(V,0)},de=(V,Ie)=>{var st,We,Be;Ie&&((st=l.current)==null||st.use(V.tool,Ie)),le(0),v({ok:!0,text:V.done}),b(null),W(null);const ue=()=>{ae(!1),d(y=>y+1);const A=be.tasks[S+1];A&&Z&&E(A.tool)};if(ae(!0),V.kind==="play"){(We=l.current)==null||We.play(V.frames,ue);return}(Be=l.current)==null||Be.state(Ou(V),1100),setTimeout(ue,900)},Ve=V=>{var Ie;G(ue=>({...ue,[f]:(ue[f]??0)+1})),V&&(se(ue=>ue+1),(Ie=navigator.vibrate)==null||Ie.call(navigator,120))};ve.current={tap:V=>{const Ie=i.structures.find(st=>st.id===V)??null;if(!$||R){b(Ie);return}if(Y)return;const ue=qv($,g,V,i.structures,Z);if(ue){if(ue.ok){$.kind==="tap"?de($,V):$.kind==="hold"&&v({ok:!1,text:["المكان صحيح. استمر بالضغط ولا ترفع إصبعك.","Right place. Keep pressing and do not lift your finger."]});return}v({ok:!1,danger:ue.danger,text:ue.message}),Ve(ue.danger)}},finished:()=>{var V,Ie,ue;if($){if(!Z&&g!==$.tool){v({ok:!1,text:["الأداة ليست المناسبة لهذه الخطوة. اختر غيرها وأعد.","Not the instrument for this step. Choose another and repeat."]}),Ve(),le(0),(V=l.current)==null||V.state(Ir(i,f,S),300),(Ie=l.current)==null||Ie.task($,Z);return}(ue=l.current)==null||ue.use("look",""),de($)}}};const Ue=()=>{!$||Y||(u==="test"&&Ve(),de($,$.kind==="tap"||$.kind==="hold"?$.target[0]:void 0))},Ze=()=>{if(f+1<i.steps.length){j(u,f+1);return}Q(!0),u==="test"&&ie(id(i.key,lh(ye,xe,I))[i.key].best)},ge=()=>{var Ie;const V=!K;W(V),(Ie=l.current)==null||Ie.state({ghostSkin:V?1:0,ghostWall:V?1:0,..."ghostU"in i.start?{ghostU:V?1:0}:{}},500)},we=u!=="look"&&!Y&&S>=be.tasks.length,L=Me.jsxs("div",{className:"sim-view",role:"group","aria-label":e("ما يظهر في النموذج","What the model shows")??"",children:[Me.jsxs("button",{type:"button",className:`chip ${K?"on":""}`,"aria-pressed":K,onClick:ge,"data-sim-glass":!0,children:[Me.jsx(Zu,{size:16}),e("جدار شفاف","See-through wall")]}),u!=="test"&&Me.jsxs("button",{type:"button",className:`chip ${D?"on":""}`,"aria-pressed":D,onClick:()=>C(!D),children:[Me.jsx(ud,{size:16}),e("الأسماء","Names")]}),u!=="look"&&Me.jsxs("button",{type:"button",className:`chip ${R?"on":""}`,"aria-pressed":R,onClick:()=>{T(!R),b(null)},"data-testid":"sim-ask",children:[Me.jsx(ld,{size:16}),e("ما هذا العضو؟","What is this?")]}),u==="look"&&dx.filter(V=>!V.of||i.structures.some(Ie=>Ie.id===V.of)).map(V=>Me.jsxs("button",{type:"button",className:`chip ${N[V.id]?"":"on"}`,"aria-pressed":!N[V.id],onClick:()=>H({...N,[V.id]:!N[V.id]}),"data-sim-layer":V.id,children:[V.id==="bones"&&Me.jsx(od,{size:16}),a(V.name)]},V.id))]});if(c)return Me.jsx(yh,{title:e("هذا الجهاز لا يعرض الرسوم ثلاثية الأبعاد","This device cannot show 3D graphics")??"",hint:e("حدّث المتصفح أو جرّب جهازاً آخر. الشرح المكتوب متاح في صفحة العملية.","Update the browser or try another device. The written explanation is on the operation page.")??""});const Qe=lh(ye,xe,I);return Me.jsxs("div",{className:`sim ${te?"sim-full":""}`,"data-page":"surgery-sim","data-sim-mode":u,"data-sim-step":be.id,"data-sim-task":S,"data-sim-busy":Y||void 0,children:[Me.jsxs("div",{className:"sim-head",children:[Me.jsx("h2",{children:a(i.title)}),Me.jsx("div",{className:"seg",role:"group","aria-label":e("طريقة العرض","Mode")??"",children:[["look",["التشريح","Anatomy"]],["guide",["خطوة بخطوة","Step by step"]],["test",["اختبر نفسك","Test yourself"]]].map(([V,Ie])=>Me.jsx("button",{type:"button",className:u===V?"on":"","aria-pressed":u===V,onClick:()=>X(V),"data-sim-tab":V,children:a(Ie)},V))})]}),Me.jsxs("div",{className:"sim-stage",children:[Me.jsx("div",{ref:o,className:"sim-host",dir:"ltr",role:"img","aria-label":a(i.title)}),Me.jsxs("div",{className:"sim-corner",children:[Me.jsx("button",{type:"button",className:`sim-btn ${te?"on":""}`,onClick:()=>O(!te),"aria-label":te?e("تصغير","Exit full screen")??"":e("ملء الشاشة","Full screen")??"","data-testid":"sim-full",children:te?Me.jsx(hd,{size:20}):Me.jsx(cd,{size:20})}),Me.jsx("button",{type:"button",className:"sim-btn",onClick:()=>{var V;return(V=l.current)==null?void 0:V.view(be.view)},"aria-label":e("أعد زاوية النظر","Reset the view")??"",children:Me.jsx(Ku,{size:20})})]}),q>0&&q<1&&Me.jsx("div",{className:"sim-hold",role:"progressbar","aria-valuenow":Math.round(q*100),children:Me.jsx("span",{style:{inlineSize:`${q*100}%`}})})]}),Me.jsxs("div",{className:"sim-panel",children:[u==="look"&&L,p&&Me.jsxs("section",{className:"card stack sim-organ","data-testid":"sim-organ","data-organ":p.id,children:[Me.jsxs("div",{className:"row",style:{justifyContent:"space-between"},children:[Me.jsxs("h3",{children:[a(p.name)," ",Me.jsx("span",{className:"muted small",children:Me.jsx("bdi",{children:t==="ar"?p.name[1]:p.name[0]})})]}),Me.jsx("button",{type:"button",className:"icon-btn",onClick:()=>b(null),"aria-label":e("إغلاق","Close")??"",children:Me.jsx(Ju,{size:18})})]}),Me.jsxs("p",{children:[Me.jsx("strong",{children:e("الموضع: ","Where: ")}),a(p.place)]}),p.care&&Me.jsxs("p",{children:[Me.jsx("strong",{children:e("ما يهمك منه: ","Why it matters: ")}),a(p.care)]}),Me.jsx(Or,{src:p.src})]}),u==="look"&&Me.jsxs(Me.Fragment,{children:[!p&&Me.jsx("p",{className:"sim-intro",children:a(i.intro)}),Me.jsxs("button",{type:"button",className:"btn primary block",onClick:()=>X("guide"),"data-testid":"sim-start",children:[Me.jsx(Th,{size:18}),e("ابدأ العملية خطوة بخطوة","Start the operation step by step")]}),Me.jsxs("details",{className:"card sim-list",children:[Me.jsxs("summary",{children:[e("كل الأعضاء","All structures")," (",i.structures.length,")",Me.jsx(ju,{size:18,"aria-hidden":!0})]}),Me.jsx("div",{className:"sim-organs",children:i.structures.filter(V=>!["skin","rectus","linea","intestine","omentum","swabs","uterusWound"].includes(V.id)).map(V=>Me.jsx("button",{type:"button",className:`chip ${(p==null?void 0:p.id)===V.id?"on":""}`,onClick:()=>{var Ie,ue;b(V),(Ie=l.current)==null||Ie.focus(V.id),(ue=o.current)==null||ue.scrollIntoView({block:"center",behavior:"smooth"})},"data-sim-organ":V.id,children:a(V.name)},V.id))})]})]}),u!=="look"&&!he&&Me.jsxs("section",{className:"card stack sim-step","aria-live":"polite",children:[Me.jsxs("div",{className:"sim-count",children:[Me.jsx("h3",{children:a(be.title)}),Me.jsx("span",{className:"sim-n",children:Me.jsxs("bdi",{children:[f+1,"/",i.steps.length]})}),u==="test"&&Me.jsx("span",{className:xe?"quiz-no":"quiz-ok","data-testid":"sim-mistakes",children:e(`الأخطاء: ${xe}`,`Mistakes: ${xe}`)})]}),Me.jsx("div",{className:"course-bar",children:Me.jsx("span",{style:{inlineSize:`${(f+Math.min(1,S/be.tasks.length))/i.steps.length*100}%`}})}),P&&Me.jsxs("div",{className:`sim-note ${P.ok?"good":P.danger?"bad":"warn"}`,"data-testid":"sim-note","data-ok":P.ok,children:[P.ok?Me.jsx(Qu,{size:20,"aria-hidden":!0}):Me.jsx(Ol,{size:20,"aria-hidden":!0}),Me.jsx("span",{children:a(P.text)})]}),$&&!Y&&Me.jsxs("div",{className:"sim-task","data-testid":"sim-task",children:[Me.jsx("strong",{children:a($.ask)}),$.kind==="choice"&&Me.jsx("div",{className:"stack",style:{gap:8},children:$.options.map((V,Ie)=>Me.jsx("button",{type:"button",className:"quiz-a","data-sim-option":Ie,onClick:()=>{V.ok?de($):(v({ok:!1,text:V.why}),Ve())},children:a(V.text)},Ie))}),$.kind==="play"&&Me.jsxs("button",{type:"button",className:"btn primary",onClick:()=>de($),"data-testid":"sim-play",children:[Me.jsx(ed,{size:18}),a($.button)]}),$.kind!=="choice"&&$.kind!=="play"&&(Z?$.tool!=="look"&&Me.jsxs("span",{className:"sim-hand",children:[Me.jsx(xh,{id:$.tool}),e("في يدك: ","In your hand: "),a(vh.find(V=>V.id===$.tool).name)]}):Me.jsx("div",{className:"sim-tools",role:"group","aria-label":e("الأدوات","Instruments")??"",children:($.tool==="look"?[]:vh).map(V=>Me.jsxs("button",{type:"button",className:`chip ${g===V.id?"on":""}`,"aria-pressed":g===V.id,onClick:()=>E(V.id),"data-sim-tool":V.id,children:[Me.jsx(xh,{id:V.id}),a(V.name)]},V.id))})),Me.jsxs("button",{type:"button",className:"btn ghost small sim-show",onClick:Ue,"data-testid":"sim-show",children:[Me.jsx(dd,{size:16}),u==="test"?e("نفّذها عني (تُحسب خطأ)","Do it for me (counts as a mistake)"):e("نفّذها عني","Do it for me")]})]}),we&&Me.jsx("button",{type:"button",className:"btn primary block",onClick:Ze,"data-testid":"sim-next",children:f+1<i.steps.length?e(`التالي: ${i.steps[f+1].title[0]}`,`Next: ${i.steps[f+1].title[1]}`):e("إنهاء العملية","Finish the operation")}),L,(Z||we)&&Me.jsxs("div",{className:"sim-text",children:[Me.jsx("p",{children:a(be.text)}),Me.jsx(Or,{src:be.src}),Me.jsxs("div",{className:"sim-place",children:[Me.jsx(td,{size:18,"aria-hidden":!0}),Me.jsxs("div",{children:[Me.jsx("strong",{children:e("الموضع التشريحي","Exact place")}),Me.jsx("p",{children:a(be.place)}),Me.jsx(Or,{src:be.placeSrc})]})]}),be.warn&&Me.jsxs("div",{className:"deep-warn",children:[Me.jsx(Ol,{size:20,"aria-hidden":!0}),Me.jsxs("div",{children:[Me.jsx("p",{children:a(be.warn.text)}),Me.jsx(Or,{src:be.warn.src})]})]})]}),Z&&Me.jsx("div",{className:"step-dots",role:"group","aria-label":e("الخطوات","Steps")??"",children:i.steps.map((V,Ie)=>Me.jsx("button",{type:"button",className:Ie===f?"on":Ie<f?"done":"","aria-label":a(V.title),"aria-current":Ie===f?"step":void 0,onClick:()=>j("guide",Ie),"data-sim-go":V.id,children:Ie+1},V.id))})]}),he&&Me.jsxs("section",{className:"card stack sim-over","data-testid":"sim-over",children:[Me.jsx("h3",{children:e("انتهت العملية","Operation finished")}),u==="test"?Me.jsxs(Me.Fragment,{children:[Me.jsxs("div",{className:"sim-marks",children:[Me.jsx("bdi",{"data-testid":"sim-score",children:Qe}),Me.jsx("span",{children:e("من 100","out of 100")})]}),Me.jsx("p",{children:xe===0?e("أجريت كل الخطوات دون خطأ.","You did every step without a mistake."):e(`الأخطاء: ${xe}، منها ما كاد يصيب بنية خطرة: ${I}.`,`Mistakes: ${xe}, of which near a dangerous structure: ${I}.`)}),Ae!==void 0&&Me.jsx("p",{className:"muted small",children:e(`أفضل نتيجة على هذا الجهاز: ${Ae}`,`Best mark on this device: ${Ae}`)}),xe>0&&Me.jsxs("div",{className:"stack",style:{gap:8},children:[Me.jsx("strong",{children:e("راجع هذه الخطوات","Review these steps")}),Object.entries(Fe).map(([V,Ie])=>Me.jsxs("button",{type:"button",className:"quiz-a",onClick:()=>j("guide",Number(V)),children:[Me.jsx("span",{children:a(i.steps[Number(V)].title)}),Me.jsx("span",{className:"badge",children:Ie})]},V))]})]}):Me.jsx("p",{children:e("مررت بكل الخطوات. جرّب الآن أن تجريها وحدك: تختار الأداة والمكان دون علامات.","You went through every step. Now try it alone: you choose instrument and place without marks.")}),Me.jsx("button",{type:"button",className:"btn primary block",onClick:()=>X("test"),"data-testid":"sim-again",children:u==="test"?e("أعد الاختبار","Repeat the test"):e("اختبر نفسك","Test yourself")})]}),r&&Me.jsx("button",{type:"button",className:"btn block",onClick:()=>n(`/surgery/${r}?sp=${i.model.species}`),children:e("الشرح المكتوب للعملية","Written explanation of the operation")}),Me.jsx("p",{className:"muted small sim-foot",children:e("نموذج توضيحي من إعدادنا مبني على وصف الكتب المذكورة، وليس صورة طبق الأصل. ولم يراجعه طبيب بعد. الأحجام والمسافات تقريبية وتختلف من حيوان إلى آخر.","A schematic model of our own, built from the descriptions in the books named here. It is not an exact likeness and has not yet been reviewed by a veterinarian. Sizes and distances are approximate and differ between animals.")})]})]})}function xh({id:i}){if(i==="scalpel")return Me.jsx(Th,{size:16,"aria-hidden":!0});if(i==="scissors")return Me.jsx(nd,{size:16,"aria-hidden":!0});if(i==="finger")return Me.jsx(ad,{size:16,"aria-hidden":!0});const e={hook:"M8 21V8a4 4 0 1 1 8 0v2",clamp:"M5 3l9 11M19 3l-9 11M8.5 20a2.5 2.5 0 1 0 2-4M15.5 20a2.5 2.5 0 1 1-2-4",suture:"M4 14a8 8 0 0 0 15-4M19 10c2 5-6 6-4 11",thumb:"M9 21c-1-7 1-12 3-18 2 6 4 11 3 18",look:""}[i];return Me.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0,children:Me.jsx("path",{d:e})})}export{vx as default};
