import{n as er,o as E,e1 as aa,df as m,e2 as Ht,e3 as hn,e4 as ds,e5 as Br,e6 as ps,dg as I,e7 as we,e8 as dn,e9 as T,ea as Pr,eb as la,ec as vn,ed as C,ee as nr,ef as W,eg as ua,eh as ca,ei as ha,ej as da,ek as f,el as pa,em as Wr,en as gt,eo as _,ep as Ne,eq as he,dS as J,er as fa,s as Gr,es as ma,et as In,eu as Ur,dZ as dt,ev as qe,ew as He,ex as x,ey as ga,X as Et,ez as V,a as ba,cK as ya,eA as fs,A as wa,eB as at,eC as se,eD as U,eE as ct,t as ka,cS as Na,p as ie,eF as it,eG as O,u as xa,J as Sa,eH as Z,M as Aa,N as va,O as Ia,S as Ca,Q as Ta,T as za,eI as Ie,eJ as Dt,eK as Cn,eL as xt,$ as Da,Y as La,a0 as $a,U as Ea,B as Fa,eM as _t,a2 as Ma,eN as Oa,eO as Ra,cP as _a,cU as Ba,aa as Pa,eP as Gt,eQ as Ce,eR as Ke,eS as ms,ab as Wa,ad as Ga,x as de,eT as Jt,ag as Ua,eU as gs,eV as Vr,eW as Va,al as ja,eX as es,ao as qa,am as Ha,eY as Ka,aq as Ja,eZ as Za,ar as Ya,e_ as Xa,ax as Qa,y as jr,e$ as tl,aA as el,V as nl,f0 as sl,f1 as il,aE as rl,aJ as ol,aM as al,E as ll,aV as ul,aW as cl,f2 as Te,cW as hl,b1 as dl,cX as pl,cY as fl,cZ as ml,a1 as gl,f3 as bl,bj as yl,f4 as Tn,f5 as wl,aw as bs,c$ as kl,cN as Nl,bm as xl,bn as Sl,bo as Al,L as vl,f6 as Ot,bq as Il,d2 as Cl,f7 as Tl,bv as zl,bu as Dl,H as sr,f8 as Ft,bw as Ll,d3 as $l,f9 as El,bz as Fl,by as Ml,bA as Ol,bx as Rl,bC as _l,F as Bl,bD as Pl,d4 as Wl,bE as Gl,bG as Ul,fa as qr,d5 as Vl,d6 as jl,bQ as ql,bS as Hl,bT as Kl,fb as pn,bV as Jl,bW as Zl,fc as le,fd as ys,P as Yl,d9 as Xl,fe as ir,b2 as Ql,b$ as tu,j as eu,R as nu,k as su,c0 as iu,c1 as ru,c2 as ou,c3 as au,c4 as lu,ff as fn,c7 as uu,di as cu,cb as hu,fg as du,cc as pu,ce as fu,cd as mu,dj as gu,cf as bu,cg as yu,fh as Hr,ch as wu,fi as ku,dn as Nu,dp as xu,fj as Kr,bH as Su,ci as Au,fk as ws,cj as vu,fl as Iu,cp as Cu,dD as Tu,cr as zu,dE as Du,cs as Lu,dH as $u,aO as Eu,cz as Fu,cA as Mu,cC as Ou,d8 as Ru,cH as _u,cI as Bu,fm as ze,fn as ue,bR as Pu,fo as Wu,fp as Je,dU as Gu,fq as rr,fr as Wt,fs as Uu,ft as st,fu as Jr,fv as ks,fw as Ge,fx as Vu,fy as ju,fz as St,fA as mn,fB as Ns,fC as be,fD as qu,fE as xe,fF as Hu,fG as Ku,fH as or,fI as Ju,fJ as ar,fK as Zu,fL as Yu,fM as Xu,fN as Qu,fO as tc,fP as ec,fQ as Zr,fR as xs,fS as nc,fT as sc,fU as ic,fV as rc,fW as oc,fX as ac,fY as lc,fZ as Pt,f_ as uc,f$ as cc,g0 as hc,g1 as dc,g2 as pc,g3 as lr,g4 as ns,g5 as fc,g6 as Ss,g7 as mc,g8 as gc,g9 as bc,ga as yc,gb as wc,gc as kc,gd as Nc,ge as xc,gf as Sc,gg as ur,gh as Ac}from"./index-B4yjI_Wl.js";import"./index-DZYoo_Cg.js";import"./___vite-browser-external_commonjs-proxy-BNKk_d_T.js";/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */class Ct extends Error{constructor(t){super(t),Object.setPrototypeOf(this,Ct.prototype)}}class mt extends Error{constructor(t){super(t),Object.setPrototypeOf(this,mt.prototype)}}class h extends Error{constructor(t){super(t),Object.setPrototypeOf(this,h.prototype)}}class F extends Error{constructor(t){super(t),Object.setPrototypeOf(this,F.prototype)}}class As extends Error{constructor(t){super(t),Object.setPrototypeOf(this,As.prototype)}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */class Yr{constructor(t){this.maxEntries=t||100,this.cache=new Map}get(t){let e;return this.cache.has(t)&&(e=this.cache.get(t),this.cache.delete(t),this.cache.set(t,e)),e}put(t,e){if(this.cache.has(t))this.cache.delete(t);else if(this.cache.size>=this.maxEntries){const s=this.cache.keys().next().value;this.cache.delete(s)}this.cache.set(t,e)}getMaxEntries(){return this.maxEntries}setMaxEntries(t){if(t<0)throw new Error(`The maxEntries of LRU caches must be at least 0, but got ${t}.`);if(this.maxEntries>t)for(let e=0;e<this.maxEntries-t;e++){const s=this.cache.keys().next().value;this.cache.delete(s)}this.maxEntries=t}}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */function ce(n,t){if(Array.isArray(n)){let e=[];for(let s=0;s<t;s++)e=e.concat(n);return e}else{const e=new Array(t);return e.fill(n),e}}function Tt(n,t){if(!n)throw new As(t)}function cr(n,t){let e=0;for(const s of n)s===t&&e++;return e}function lt(n){return n.length===1?n[0]:n}function G(n){return Array.isArray(n)?n:[n]}function Bt(n){const e=n.replace(/(.)([A-Z][a-z0-9]+)/g,"$1_$2").replace(/([a-z])([A-Z])/g,"$1_$2").toLowerCase();return e[0]!=="_"?e:"private"+e}function re(n){return n.length<=1||n.indexOf("_")===-1?n:n.replace(/[_]+(\w|$)/g,(t,e)=>e.toUpperCase())}let ft={};function vs(n){if(n==null)return null;const t={};return t.className=n.getClassName(),t.config=n.getConfig(),t}function ss(n){if(!(n==null||typeof n!="object"))if(Array.isArray(n))n.forEach(t=>ss(t));else{const t=Object.keys(n);for(const e of t){const s=n[e];s!=null&&typeof s=="object"&&(!Array.isArray(s)&&s.type==="ndarray"&&typeof s.value=="number"?n[e]=s.value:ss(s))}}}function Ze(n,t={},e={},s="object",i=!1){if(typeof n=="string"){const r=n;let o;if(r in e)o=e[r];else if(r in ft)o=ft[r];else if(o=t[r],o==null)throw new h(`Unknown ${s}: ${n}. This may be due to one of the following reasons:
1. The ${s} is defined in Python, in which case it needs to be ported to TensorFlow.js or your JavaScript code.
2. The custom ${s} is defined in JavaScript, but is not registered properly with tf.serialization.registerClass().`);return o}else{const r=n;if(r.className==null||r.config==null)throw new h(`${s}: Improper config format: ${JSON.stringify(r)}.
'className' and 'config' must set.`);const o=r.className;let a,l;if(o in e?[a,l]=e[o]:o in ft?[a,l]=ft.className:o in t&&([a,l]=t[o]),a==null)throw new h(`Unknown ${s}: ${o}. This may be due to one of the following reasons:
1. The ${s} is defined in Python, in which case it needs to be ported to TensorFlow.js or your JavaScript code.
2. The custom ${s} is defined in JavaScript, but is not registered properly with tf.serialization.registerClass().`);if(l!=null){const u={};for(const y of Object.keys(ft))u[y]=ft[y];for(const y of Object.keys(e))u[y]=e[y];const c=r.config;c.customObjects=u;const d=Object.assign({},ft);for(const y of Object.keys(e))ft[y]=e[y];ss(r.config);const p=l(a,r.config,e,i);return ft=Object.assign({},d),p}else{const u=Object.assign({},ft);for(const d of Object.keys(e))ft[d]=e[d];const c=new a(r.config);return ft=Object.assign({},u),c}}}function vc(n,t){return n<t?-1:n>t?1:0}function on(n,t){return-1*vc(n,t)}function Zt(n){if(n==null)return n;const t=[];for(const e of n)t.indexOf(e)===-1&&t.push(e);return t}function Ic(n){if(n==null)throw new h(`Invalid value in obj: ${JSON.stringify(n)}`);for(const t in n)if(n.hasOwnProperty(t))return!1;return!0}function pe(n,t,e){if(e!=null&&n.indexOf(e)<0)throw new h(`${e} is not a valid ${t}.  Valid values are ${n} or null/undefined.`)}function Is(n,t,e=0,s=1/0){return Tt(e>=0),Tt(s>=e),Array.isArray(n)&&n.length>=e&&n.length<=s&&n.every(i=>typeof i===t)}function nt(n,t){Array.isArray(n)?(E(n.length>0,()=>`${t} is unexpectedly an empty array.`),n.forEach((e,s)=>nt(e,`element ${s+1} of ${t}`))):E(Number.isInteger(n)&&n>0,()=>`Expected ${t} to be a positive integer, but got ${Xr(n)}.`)}function Xr(n){return n===null?"null":Array.isArray(n)?"["+n.map(t=>Xr(t)).join(",")+"]":typeof n=="string"?`"${n}"`:`${n}`}function Cc(n,t,e){let s=e!=null?e():er(),i;return(...o)=>{const a=e!=null?e():er();return a-s<t||(s=a,i=n(...o)),i}}function Qr(n){return n==="relu"?"relu":n==="linear"?"linear":n==="elu"?"elu":null}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */let Tc=0;function to(){return Tc++}const an={};function zn(n=""){return n in an||(an[n]=0),an[n]+=1,n+an[n].toString()}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */const zc=["channelsFirst","channelsLast"],Dc=["nearest","bilinear"],Lc=["valid","same","causal"],$c=["max","avg"],Ec=["sum","mul","concat","ave"];/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */const ye=new Map;function Y(n){pe(zc,"DataFormat",n)}function Fc(n){pe(Dc,"InterpolationFormat",n)}function pt(n){pe(Lc,"PaddingMode",n)}function eo(n){pe($c,"PoolMode",n)}const We=[],hr="/";function oe(n,t){We.push(n);try{const e=t();return We.pop(),e}catch(e){throw We.pop(),e}}function Mc(){return We.length===0?"":We.join(hr)+hr}function no(n){if(!io(n))throw new Error("Not a valid tensor name: '"+n+"'");return Mc()+n}function so(n){if(!io(n))throw new Error("Not a valid tensor name: '"+n+"'");ye.has(n)||ye.set(n,0);const t=ye.get(n);if(ye.set(n,ye.get(n)+1),t>0){const e=`${n}_${t}`;return ye.set(e,1),e}else return n}const Oc=new RegExp(/^[A-Za-z0-9][-A-Za-z0-9\._\/]*$/);function io(n){return!!n.match(Oc)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */function Rc(n){return n===parseInt(n.toString(),10)}function Yt(n,t,e){t==null&&(t=0),e==null&&(e=n.length);let s=1;for(let i=t;i<e;++i)s*=n[i];return s}function Se(n){if(n.length===0)return Number.NaN;let t=Number.POSITIVE_INFINITY;for(let e=0;e<n.length;e++){const s=n[e];s<t&&(t=s)}return t}function Qt(n){if(n.length===0)return Number.NaN;let t=Number.NEGATIVE_INFINITY;for(let e=0;e<n.length;e++){const s=n[e];s>t&&(t=s)}return t}function At(n,t){if(t<n)throw new h(`end (${t}) < begin (${n}) is forbidden.`);const e=[];for(let s=n;s<t;++s)e.push(s);return e}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */let Jn;function X(){return Jn==null&&(Jn=aa().epsilon()),Jn}function vt(){return"channelsLast"}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */function Lt(n,t){return T(n,t)}function Ye(n,t=-1){const e=n.shape.slice();return t<0&&(t=e.length+t+1),e.splice(t,0,1),I(n,e)}function _c(n,t){return m(()=>{if(n.shape.length!==2)throw new h(`repeat() expects a rank-2 tensor, but received a rank-${n.shape.length} tensor.`);const e=Ye(n,1);return is(e,[1,t,1])})}function Bc(n){const t=[Yt(n.shape)];return I(n,t)}function Pc(n){if(n.rank<=1)throw new h(`batchFlatten requires a minimum rank of 2. Got rank: ${n.rank}.`);const t=[n.shape[0],Yt(n.shape,1)];return I(n,t)}function ae(n,t,e){return m(()=>{switch(n.rank){case 1:return ps(n,t,e);case 2:return Br(n,[t,0],[e,n.shape[1]]);case 3:return ds(n,[t,0,0],[e,n.shape[1],n.shape[2]]);case 4:return hn(n,[t,0,0,0],[e,n.shape[1],n.shape[2],n.shape[3]]);case 5:return Ht(n,[t,0,0,0,0],[e,n.shape[1],n.shape[2],n.shape[3],n.shape[4]]);case 6:return Ht(n,[t,0,0,0,0,0],[e,n.shape[1],n.shape[2],n.shape[3],n.shape[4],n.shape[5]]);default:throw new h(`sliceAlongFirstAxis() received an unsupported tensor rank: ${n.rank}`)}})}function Zn(n,t,e){return m(()=>{switch(n.rank){case 1:return ps(n,t,e);case 2:return Br(n,[0,t],[n.shape[0],e]);case 3:return ds(n,[0,0,t],[n.shape[0],n.shape[1],e]);case 4:return hn(n,[0,0,0,t],[n.shape[0],n.shape[1],n.shape[2],e]);default:throw new h(`sliceAlongLastAxis() received an unsupported tensor rank: ${n.rank}`)}})}function ln(n,t,e,s){return m(()=>{switch(n.rank){case 1:return ps(n,t,e);case 2:switch(s){case 1:return ae(n,t,e);case 2:return Zn(n,t,e);default:throw new h(`The axis is not within the rank of the tensor ${s}`)}case 3:switch(s){case 1:return ae(n,t,e);case 2:return ds(n,[0,t,0],[n.shape[0],e,n.shape[2]]);case 3:return Zn(n,t,e);default:throw new h(`The axis is not within the rank of the tensor ${s}`)}case 4:switch(s){case 1:return ae(n,t,e);case 2:return hn(n,[0,t,0,0],[n.shape[0],e,n.shape[2],n.shape[3]]);case 3:return hn(n,[0,0,t,0],[n.shape[0],n.shape[1],e,n.shape[3]]);case 4:return Zn(n,t,e);default:throw new h(`The axis is not within the rank of the tensor ${s}`)}default:throw new h(`sliceAlongLastAxis() received an unsupported tensor rank: ${n.rank}`)}})}function Cs(n,t=-1){let e;return t<0&&(e=n[0].rank,e!==0?t=e:t=0),t===n[0].rank&&(t=-1),vn(n,t)}function dr(n,t){switch(n.rank){case 1:return da([n,t]);case 2:return ha([n,t],0);case 3:return ca([n,t],0);case 4:return ua([n,t],0);default:throw new h(`concatAlongFirstAxis() received an unsupported tensor rank: ${n.rank}`)}}function is(n,t){if(Array.isArray(t)||(t=[t]),n.rank!==t.length)throw new h(`The length of input n (${t.length}) does not match the number of dimensions in input x (${n.rank})`);return we(n,t)}function Dn(n,t=0,e=1,s,i){return la(n,t,e,s,i)}function $t(n,t,e,s){if(n.rank<2||t.rank<2)throw new F(`dot requires both inputs to be rank >= 2 but got x shape = ${n.shape} and y shape = ${t.shape}`);if(t.rank>=3){const i=n.shape.slice(-1)[0],r=t.shape.slice(-2)[0];if(i!==r)throw new F(`If rank y >= 3, then the second last dim of y must equal the last dim of x but got x shape = ${n.shape} and  y shape = ${t.shape}`)}if(n.rank===2&&t.rank===2)return nr({a:n,b:t,transposeA:!1,transposeB:!1,bias:s?rs(n.rank,s,vt()):null,activation:e});{const i=n.shape.slice(),r=i.pop();n=I(n,[-1,r]);const o=t.shape.slice(),a=o.pop(),l=o.pop(),u=[...o,a],c=Array.from({length:t.rank},(k,g)=>g===0?t.rank-2:g<=t.rank-2?g-1:g);t=I(W(t,c),[l,-1]);const d=[...i,...u];return I(nr({a:n,b:t,transposeA:!1,transposeB:!1,bias:s?rs(n.rank,s,vt()):null,activation:e}),d)}}function ro(n,t,e){return m(()=>(Array.isArray(t)?t=dn(t,"int32"):t=T(t,"int32"),Pr(n,t,e)))}function Xe(n){return f(n,n)}function rs(n,t,e){const s=t.shape;if(t.rank!==1&&t.rank!==n)throw new h(`Unexpected bias dimensions: ${t.rank}; expected it to be 1 or ${n}`);if(n===5){if(e==="channelsFirst")return s.length===1?I(t,[1,s[0],1,1,1]):I(t,[1,s[3],s[0],s[1],s[2]]);if(e==="channelsLast")return s.length===1?I(t,[1,1,1,1,s[0]]):I(t,[1].concat(s))}else if(n===4){if(e==="channelsFirst")return s.length===1?I(t,[1,s[0],1,1]):I(t,[1,s[2],s[0],s[1]]);if(e==="channelsLast")return s.length===1?I(t,[1,1,1,s[0]]):I(t,[1].concat(s))}else if(n===3){if(e==="channelsFirst")return s.length===1?I(t,[1,s[0],1]):I(t,[1,s[1],s[0]]);if(e==="channelsLast")return s.length===1?I(t,[1,1,s[0]]):I(t,[1].concat(s))}else if(n<3)return t;throw new h(`Unsupported input rank by biasAdd: ${t.rank}`)}function It(n,t,e){return m(()=>(e==null&&(e=vt()),Y(e),C(n,rs(n.rank,t,e))))}function Wc(n,t=1){if(t!==1)throw new F(`Support for alpha values other than 1 (${t}) is not implemented yet.`);return Wr(n)}function Gc(n){return m(()=>_(n,C(Ne(n),1)))}function oo(n,t,e,s){return m(()=>pa(n,t,e,s))}function Uc(n){return m(()=>{const t=C(.5,f(.2,n));return gt(t,0,1)})}function Qe(n,t,e=!1){return e?n():t()}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */const Vc=["fanIn","fanOut","fanAvg"],jc=["normal","uniform","truncatedNormal"];/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */function qc(n){pe(Vc,"FanMode",n)}function Hc(n){pe(jc,"Distribution",n)}class bt extends qe{fromConfigUsesCustomObjects(){return!1}getConfig(){return{}}}class Ts extends bt{apply(t,e){return dt(t,e)}}Ts.className="Zeros";x(Ts);class Ln extends bt{apply(t,e){return he(t,e)}}Ln.className="Ones";x(Ln);class zs extends bt{constructor(t){if(super(),typeof t!="object")throw new h(`Expected argument of type ConstantConfig but got ${t}`);if(t.value===void 0)throw new h(`config must have value set but got ${t}`);this.value=t.value}apply(t,e){return m(()=>f(J(this.value),he(t,e)))}getConfig(){return{value:this.value}}}zs.className="Constant";x(zs);class Ds extends bt{constructor(t){super(),this.DEFAULT_MINVAL=-.05,this.DEFAULT_MAXVAL=.05,this.minval=t.minval||this.DEFAULT_MINVAL,this.maxval=t.maxval||this.DEFAULT_MAXVAL,this.seed=t.seed}apply(t,e){return In(t,this.minval,this.maxval,e,this.seed)}getConfig(){return{minval:this.minval,maxval:this.maxval,seed:this.seed}}}Ds.className="RandomUniform";x(Ds);class Ls extends bt{constructor(t){super(),this.DEFAULT_MEAN=0,this.DEFAULT_STDDEV=.05,this.mean=t.mean||this.DEFAULT_MEAN,this.stddev=t.stddev||this.DEFAULT_STDDEV,this.seed=t.seed}apply(t,e){if(e=e||"float32",e!=="float32"&&e!=="int32")throw new F(`randomNormal does not support dType ${e}.`);return Dn(t,this.mean,this.stddev,e,this.seed)}getConfig(){return{mean:this.mean,stddev:this.stddev,seed:this.seed}}}Ls.className="RandomNormal";x(Ls);class $s extends bt{constructor(t){super(),this.DEFAULT_MEAN=0,this.DEFAULT_STDDEV=.05,this.mean=t.mean||this.DEFAULT_MEAN,this.stddev=t.stddev||this.DEFAULT_STDDEV,this.seed=t.seed}apply(t,e){if(e=e||"float32",e!=="float32"&&e!=="int32")throw new F(`truncatedNormal does not support dType ${e}.`);return Ur(t,this.mean,this.stddev,e,this.seed)}getConfig(){return{mean:this.mean,stddev:this.stddev,seed:this.seed}}}$s.className="TruncatedNormal";x($s);class Es extends bt{constructor(t){super(),this.gain=t.gain!=null?t.gain:1}apply(t,e){return m(()=>{if(t.length!==2||t[0]!==t[1])throw new h("Identity matrix initializer can only be used for 2D square matrices.");return f(this.gain,fa(t[0]))})}getConfig(){return{gain:this.gain}}}Es.className="Identity";x(Es);function Kc(n,t="channelsLast"){let e,s;if(Y(t),n.length===2)e=n[0],s=n[1];else if([3,4,5].indexOf(n.length)!==-1){if(t==="channelsFirst"){const i=Yt(n,2);e=n[1]*i,s=n[0]*i}else if(t==="channelsLast"){const i=Yt(n,0,n.length-2);e=n[n.length-2]*i,s=n[n.length-1]*i}}else{const i=Yt(n);e=Math.sqrt(i),s=Math.sqrt(i)}return[e,s]}class ut extends bt{constructor(t){if(super(),t.scale<0)throw new h(`scale must be a positive float. Got: ${t.scale}`);this.scale=t.scale==null?1:t.scale,this.mode=t.mode==null?"fanIn":t.mode,qc(this.mode),this.distribution=t.distribution==null?"normal":t.distribution,Hc(this.distribution),this.seed=t.seed}apply(t,e){const s=Kc(t),i=s[0],r=s[1];let o=this.scale;if(this.mode==="fanIn"?o/=Math.max(1,i):this.mode==="fanOut"?o/=Math.max(1,r):o/=Math.max(1,(i+r)/2),this.distribution==="normal"){const a=Math.sqrt(o);if(e=e||"float32",e!=="float32"&&e!=="int32")throw new F(`${this.getClassName()} does not support dType ${e}.`);return Ur(t,0,a,e,this.seed)}else{const a=Math.sqrt(3*o);return In(t,-a,a,e,this.seed)}}getConfig(){return{scale:this.scale,mode:this.mode,distribution:this.distribution,seed:this.seed}}}ut.className="VarianceScaling";x(ut);class $n extends ut{constructor(t){super({scale:1,mode:"fanAvg",distribution:"uniform",seed:t==null?null:t.seed})}getClassName(){return ut.className}}$n.className="GlorotUniform";x($n);class En extends ut{constructor(t){super({scale:1,mode:"fanAvg",distribution:"normal",seed:t==null?null:t.seed})}getClassName(){return ut.className}}En.className="GlorotNormal";x(En);class Fn extends ut{constructor(t){super({scale:2,mode:"fanIn",distribution:"normal",seed:t==null?null:t.seed})}getClassName(){return ut.className}}Fn.className="HeNormal";x(Fn);class Mn extends ut{constructor(t){super({scale:2,mode:"fanIn",distribution:"uniform",seed:t==null?null:t.seed})}getClassName(){return ut.className}}Mn.className="HeUniform";x(Mn);class On extends ut{constructor(t){super({scale:1,mode:"fanIn",distribution:"normal",seed:t==null?null:t.seed})}getClassName(){return ut.className}}On.className="LeCunNormal";x(On);class Rn extends ut{constructor(t){super({scale:1,mode:"fanIn",distribution:"uniform",seed:t==null?null:t.seed})}getClassName(){return ut.className}}Rn.className="LeCunUniform";x(Rn);class Fs extends bt{constructor(t){super(),this.DEFAULT_GAIN=1,this.ELEMENTS_WARN_SLOW=2e3,this.gain=t.gain==null?this.DEFAULT_GAIN:t.gain,this.seed=t.seed}apply(t,e){return m(()=>{if(t.length<2)throw new F("Shape must be at least 2D.");if(e!=="int32"&&e!=="float32"&&e!==void 0)throw new TypeError(`Unsupported data type ${e}.`);e=e;const s=Gr(t.slice(0,-1)),i=t[t.length-1],r=s*i;r>this.ELEMENTS_WARN_SLOW&&console.warn(`Orthogonal initializer is being called on a matrix with more than ${this.ELEMENTS_WARN_SLOW} (${r}) elements: Slowness may result.`);const o=[Math.max(i,s),Math.min(i,s)],a=Dn(o,0,1,e,this.seed),l=ma.qr(a,!1);let u=l[0];const d=l[1].flatten().stridedSlice([0],[Math.min(i,s)*Math.min(i,s)],[Math.min(i,s)+1]);return u=f(u,d.sign()),s<i&&(u=u.transpose()),f(J(this.gain),u.reshape(t))})}getConfig(){return{gain:this.gain,seed:this.seed}}}Fs.className="Orthogonal";x(Fs);const pr={constant:"Constant",glorotNormal:"GlorotNormal",glorotUniform:"GlorotUniform",heNormal:"HeNormal",heUniform:"HeUniform",identity:"Identity",leCunNormal:"LeCunNormal",leCunUniform:"LeCunUniform",ones:"Ones",orthogonal:"Orthogonal",randomNormal:"RandomNormal",randomUniform:"RandomUniform",truncatedNormal:"TruncatedNormal",varianceScaling:"VarianceScaling",zeros:"Zeros"};function fr(n,t={}){return Ze(n,He.getMap().classNameMap,t,"initializer")}function K(n){return vs(n)}function q(n){if(typeof n=="string"){const t=n in pr?pr[n]:n;if(t==="GlorotNormal")return new En;if(t==="GlorotUniform")return new $n;if(t==="HeNormal")return new Fn;if(t==="HeUniform")return new Mn;if(t==="LeCunNormal")return new On;if(t==="LeCunUniform")return new Rn;{const e={};return e.className=t,e.config={},fr(e)}}else return n instanceof bt?n:fr(n)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */function os(n){return Array.isArray(n)&&Array.isArray(n[0])}function gn(n){return n.length===0?[]:Array.isArray(n[0])?n:[n]}function D(n){let t;if(Array.isArray(n)){if(n.length!==1)throw new h(`Expected Tensor length to be 1; got ${n.length}`);t=n[0]}else t=n;return t}function P(n){if(Array.isArray(n)&&Array.isArray(n[0])){if(n.length===1)return n=n,n[0];throw new h(`Expected exactly 1 Shape; got ${n.length}`)}else return n}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */function bn(n){let t=0;for(const e of n)e.shape.length===0?t+=1:t+=e.shape.reduce((s,i)=>s*i);return t}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */const mr="Variable";class Jc{constructor(t,e="float32",s=mr,i=!0,r=null){this.dtype=e??"float32",this.shape=t.shape,this.id=to(),s=s??mr,this.originalName=no(s),this.name=so(this.originalName),this.trainable_=i,this.constraint=r,this.val=ga(t,this.trainable_,this.name,this.dtype)}read(){return this.assertNotDisposed(),this.val}write(t){return this.assertNotDisposed(),Zc(this.val,t),this.val.id!==t.id&&(this.val.assign(t),this.constraint!=null&&this.val.assign(this.constraint.apply(this.val))),this}dispose(){this.assertNotDisposed(),this.val.dispose()}assertNotDisposed(){if(this.val.isDisposed)throw new Error(`LayersVariable ${this.name} is already disposed.`)}get trainable(){return this.trainable_}set trainable(t){this.trainable_=t,this.val.trainable=t}}function Zc(n,t){if(n.shape.toString()!==t.shape.toString())throw new Error("Shape mismatch: "+JSON.stringify(n.shape)+" vs. "+JSON.stringify(t.shape))}function as(n){return n.map(t=>t.read())}function Ms(n){n.forEach(t=>{t[0].write(t[1])})}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */class Q{constructor(t){this.dtype=t.dtype,this.shape=t.shape,t.shape!=null?this.ndim=t.shape.length:this.ndim=t.ndim,this.maxNDim=t.maxNDim,this.minNDim=t.minNDim,this.axes=t.axes||{}}}class Mt{constructor(t,e,s,i,r,o,a){this.dtype=t,this.shape=e,this.sourceLayer=s,this.inputs=i,this.callArgs=r,this.outputTensorIndex=a,this.id=to(),o!=null&&(this.originalName=no(o),this.name=so(this.originalName)),this.rank=e.length}}let Yc=0;class _n{constructor(t,e){this.callArgs=e,this.id=Yc++,this.outboundLayer=t.outboundLayer,this.inboundLayers=t.inboundLayers,this.nodeIndices=t.nodeIndices,this.tensorIndices=t.tensorIndices,this.inputTensors=t.inputTensors,this.outputTensors=t.outputTensors,this.inputMasks=t.inputMasks,this.outputMasks=t.outputMasks,this.inputShapes=t.inputShapes,this.outputShapes=t.outputShapes;for(const s of t.inboundLayers)s!=null&&s.outboundNodes.push(this);t.outboundLayer.inboundNodes.push(this)}getConfig(){const t=[];for(const e of this.inboundLayers)e!=null?t.push(e.name):t.push(null);return{outboundLayer:this.outboundLayer?this.outboundLayer.name:null,inboundLayers:t,nodeIndices:this.nodeIndices,tensorIndices:this.tensorIndices}}}let Xc=0;class M extends qe{constructor(t={}){super(),this._callHook=null,this._addedWeightNames=[],this._stateful=!1,this.id=Xc++,this.activityRegularizer=null,this.inputSpec=null,this.supportsMasking=!1,this._trainableWeights=[],this._nonTrainableWeights=[],this._losses=[],this._updates=[],this._built=!1,this.inboundNodes=[],this.outboundNodes=[];let e=t.name;if(!e){const s=this.getClassName();e=Bt(s)+"_"+zn(s)}if(this.name=e,this.trainable_=t.trainable==null?!0:t.trainable,t.inputShape!=null||t.batchInputShape!=null){let s;if(t.batchInputShape!=null)s=t.batchInputShape;else if(t.inputShape!=null){let r=null;t.batchSize!=null&&(r=t.batchSize),s=[r].concat(t.inputShape)}this.batchInputShape=s;let i=t.dtype;i==null&&(i=t.inputDType),i==null&&(i="float32"),this.dtype=i}t.weights!=null?this.initialWeights=t.weights:this.initialWeights=null,this._refCount=null,this.fastWeightInitDuringBuild=!1}static nodeKey(t,e){return t.name+"_ib-"+e.toString()}getNodeAtIndex(t,e){if(this.inboundNodes.length===0)throw new mt(`The layer has never been called and thus has no defined ${e}.`);if(this.inboundNodes.length<=t)throw new h(`Asked to get ${e} at node ${t}, but the layer has only ${this.inboundNodes.length} inbound nodes.`);return this.inboundNodes[t]}getInputAt(t){return lt(this.getNodeAtIndex(t,"input").inputTensors)}getOutputAt(t){return lt(this.getNodeAtIndex(t,"output").outputTensors)}get input(){if(this.inboundNodes.length>1)throw new Ct(`Layer ${this.name} has multiple inbound nodes, hence the notion of "layer input" is ill-defined. Use \`getInputAt(nodeIndex)\` instead.`);if(this.inboundNodes.length===0)throw new Ct(`Layer ${this.name} is not connected, no input to return.`);return lt(this.getNodeAtIndex(0,"input").inputTensors)}get output(){if(this.inboundNodes.length===0)throw new Ct(`Layer ${this.name} has no inbound nodes.`);if(this.inboundNodes.length>1)throw new Ct(`Layer ${this.name} has multiple inbound nodes, hence the notion of "layer output" is ill-defined. Use \`getOutputAt(nodeIndex)\` instead.`);return lt(this.getNodeAtIndex(0,"output").outputTensors)}get losses(){return this._losses}calculateLosses(){return this.losses.map(t=>t())}get updates(){return this._updates}get built(){return this._built}set built(t){this._built=t}get trainable(){return this.trainable_}set trainable(t){this._trainableWeights.forEach(e=>e.trainable=t),this.trainable_=t}get trainableWeights(){return this.trainable_?this._trainableWeights.filter(t=>t.trainable):[]}set trainableWeights(t){this._trainableWeights=t}get nonTrainableWeights(){return this.trainable?this._trainableWeights.filter(t=>!t.trainable).concat(this._nonTrainableWeights):this._trainableWeights.concat(this._nonTrainableWeights)}set nonTrainableWeights(t){this._nonTrainableWeights=t}get weights(){return this.trainableWeights.concat(this.nonTrainableWeights)}get stateful(){return this._stateful}resetStates(){if(!this.stateful)throw new Error("Cannot call the resetStates() method of a non-stateful Layer object.")}assertInputCompatibility(t){const e=G(t);if(this.inputSpec==null||this.inputSpec.length===0)return;const s=G(this.inputSpec);if(e.length!==s.length)throw new h(`Layer ${this.name} expects ${s.length} inputs, but it received ${e.length} input tensors. Input received: ${t}`);for(let i=0;i<e.length;i++){const r=e[i],o=s[i];if(o==null)continue;const a=r.rank;if(o.ndim!=null&&a!==o.ndim)throw new h(`Input ${i} is incompatible with layer ${this.name}: expected ndim=${o.ndim}, found ndim=${a}`);if(o.maxNDim!=null&&a>o.maxNDim)throw new h(`Input ${i} is incompatible with layer ${this.name}: expected max_ndim=${o.maxNDim}, found ndim=${a}`);if(o.minNDim!=null&&a<o.minNDim)throw new h(`Input ${i} is incompatible with layer ${this.name}: expected min_ndim=${o.minNDim}, found ndim=${a}.`);if(o.dtype!=null&&r.dtype!==o.dtype)throw new h(`Input ${i} is incompatible with layer ${this.name} : expected dtype=${o.dtype}, found dtype=${r.dtype}.`);if(o.axes){const l=r.shape;for(const u in o.axes){const c=Number(u),d=o.axes[u],p=c>=0?l[c]:l[l.length+c];if(d!=null&&[d,null].indexOf(p)===-1)throw new h(`Input ${i} is incompatible with layer ${this.name}: expected axis ${c} of input shape to have value ${d} but got shape ${l}.`)}}if(o.shape!=null)for(let l=0;l<o.shape.length;++l){const u=o.shape[l],c=r.shape[l];if(u!=null&&c!=null&&u!==c)throw new h(`Input ${i} is incompatible with layer ${this.name}: expected shape=${o.shape}, found shape=${r.shape}.`)}}}call(t,e){return t}invokeCallHook(t,e){this._callHook!=null&&this._callHook(t,e)}setCallHook(t){this._callHook=t}clearCallHook(){this._callHook=null}apply(t,e){e=e||{},this.assertNotDisposed();const s=G(t),i=eh(t),r=nh(t);if(i===r)throw new h("Arguments to apply() must be all SymbolicTensors or all Tensors");return oe(this.name,()=>{if(!this.built){this.assertInputCompatibility(t);const o=[];for(const a of G(t))o.push(a.shape);this.build(lt(o)),this.built=!0,this.initialWeights&&this.setWeights(this.initialWeights),this._refCount===null&&r&&(this._refCount=1)}if(this.assertInputCompatibility(t),r){let o=this.call(t,e);this.supportsMasking&&this.setMaskMetadata(t,o);const a=G(o),l=[];for(let u of a)s.indexOf(u)!==-1&&(u=u.clone()),l.push(u);if(o=lt(l),this.activityRegularizer!=null)throw new F("Layer invocation in the presence of activity regularizer(s) is not supported yet.");return o}else{const o=Qc(t),a=this.computeOutputShape(o);let l;const u=th(t);if(this.warnOnIncompatibleInputShape(Array.isArray(t)?o[0]:o),a!=null&&a.length>0&&Array.isArray(a[0])?l=a.map((c,d)=>new Mt(u,c,this,G(t),e,this.name,d)):l=new Mt(u,a,this,G(t),e,this.name),this.addInboundNode(t,l,null,null,o,a,e),this._refCount++,this.activityRegularizer!=null)throw new F("Layer invocation in the presence of activity regularizer(s) is not supported yet.");return l}})}warnOnIncompatibleInputShape(t){if(this.batchInputShape!=null)if(t.length!==this.batchInputShape.length)console.warn(`The rank of the input tensor provided (shape: ${JSON.stringify(t)}) does not match that of the batchInputShape (${JSON.stringify(this.batchInputShape)}) of the layer ${this.name}`);else{let e=!1;this.batchInputShape.forEach((s,i)=>{s!=null&&t[i]!=null&&t[i]!==s&&(e=!0)}),e&&console.warn(`The shape of the input tensor (${JSON.stringify(t)}) does not match the expectation of layer ${this.name}: ${JSON.stringify(this.batchInputShape)}`)}}get outputShape(){if(this.inboundNodes==null||this.inboundNodes.length===0)throw new Ct(`The layer ${this.name} has never been called and thus has no defined output shape.`);const t=[];for(const e of this.inboundNodes){const s=JSON.stringify(e.outputShapes);t.indexOf(s)===-1&&t.push(s)}if(t.length===1){const e=this.inboundNodes[0].outputShapes;return Array.isArray(e)&&Array.isArray(e[0])&&e.length===1?e[0]:e}else throw new Ct(`The layer ${this.name} has multiple inbound nodes with different output shapes. Hence the notion of "output shape" is ill-defined for the layer.`)}countParams(){if(!this.built)throw new mt(`You tried to call countParams() on ${this.name}, but the layer is not built yet. Build it first by calling build(batchInputShape).`);return bn(this.weights)}build(t){this.built=!0}getWeights(t=!1){return as(t?this.trainableWeights:this.weights)}setWeights(t){m(()=>{const e=this.weights;if(e.length!==t.length)throw new h(`You called setWeights(weights) on layer "${this.name}" with a weight list of length ${t.length}, but the layer was expecting ${e.length} weights. Provided weights: ${t}...`);if(e.length===0)return;const s=[],i=as(e);for(let r=0;r<i.length;++r){const o=i[r],a=e[r],l=t[r];if(!Et(o.shape,l.shape))throw new h(`Layer weight shape ${o.shape} not compatible with provided weight shape ${l.shape}`);s.push([a,l])}Ms(s)})}addWeight(t,e,s,i,r,o,a,l){if(this._addedWeightNames.indexOf(t)!==-1)throw new h(`Duplicate weight name ${t} for layer ${this.name}`);this._addedWeightNames.push(t),s==null&&(s="float32"),this.fastWeightInitDuringBuild&&(i=l!=null?l():q("zeros"));const u=i.apply(e,s),c=new Jc(u,s,t,o,a);return u.dispose(),r!=null&&this.addLoss(()=>r.apply(c.read())),o==null&&(o=!0),o?this._trainableWeights.push(c):this._nonTrainableWeights.push(c),c}setFastWeightInitDuringBuild(t){this.fastWeightInitDuringBuild=t}addLoss(t){t==null||Array.isArray(t)&&t.length===0||(t=G(t),this._losses!==void 0&&this._losses!==null&&this.losses.push(...t))}computeOutputShape(t){return t}computeMask(t,e){if(!this.supportsMasking){if(e!=null)if(Array.isArray(e))e.forEach(s=>{if(s!=null)throw new TypeError(`Layer ${this.name} does not support masking, but was passed an inputMask.`)});else throw new TypeError(`Layer ${this.name} does not support masking, but was passed an inputMask.`);return null}return e}setMaskMetadata(t,e,s){if(!this.supportsMasking)return;const i=this.computeMask(t,s),r=G(e),o=G(i);if(r.length!==o.length)throw new Error(`${this.name} outputs ${r.length} tensors but ${r.length} masks for those tensors`);for(let a=0;a<r.length;a++)r[a].kerasMask=o[a]}addInboundNode(t,e,s,i,r,o,a=null){const l=G(t);e=G(e),s=G(s),i=G(i),r=gn(r),o=gn(o);const u=[],c=[],d=[];for(const p of l)u.push(p.sourceLayer),c.push(p.nodeIndex),d.push(p.tensorIndex);new _n({outboundLayer:this,inboundLayers:u,nodeIndices:c,tensorIndices:d,inputTensors:l,outputTensors:e,inputMasks:s,outputMasks:i,inputShapes:r,outputShapes:o},a);for(let p=0;p<e.length;p++)e[p].sourceLayer=this,e[p].nodeIndex=this.inboundNodes.length-1,e[p].tensorIndex=p}getConfig(){const t={name:this.name,trainable:this.trainable};return this.batchInputShape!=null&&(t.batchInputShape=this.batchInputShape),this.dtype!=null&&(t.dtype=this.dtype),t}disposeWeights(){return this.weights.forEach(t=>t.dispose()),this.weights.length}assertNotDisposed(){if(this._refCount===0)throw new Error(`Layer '${this.name}' is already disposed.`)}dispose(){if(!this.built)throw new Error(`Cannot dispose Layer ${this.name} because it has not been built yet.`);if(this._refCount===null)throw new Error(`Cannot dispose Layer ${this.name} because it has not been used yet.`);this.assertNotDisposed();let t=0;return--this._refCount===0&&(t=this.disposeWeights()),{refCountAfterDispose:this._refCount,numDisposedVariables:t}}}function Qc(n){n=G(n);const t=[];for(const e of n)t.push(e.shape);return lt(t)}function th(n){return"float32"}function ao(n,t,e){if((t==null||e!=null&&e>0)&&(t=n.sourceLayer,e=n.nodeIndex),t.inboundNodes.length===0)return[n];{const s=t.inboundNodes[e];if(s.inboundLayers.length===0)return s.inputTensors;{const i=[];for(let r=0;r<s.inboundLayers.length;r++){const o=s.inputTensors[r],a=s.inboundLayers[r],l=s.nodeIndices[r],u=ao(o,a,l);for(const c of u)i.indexOf(c)===-1&&i.push(c)}return i}}}function eh(n){let t=!0;for(const e of G(n))if(!(e instanceof Mt)){t=!1;break}return t}function nh(n){let t=!0;for(const e of G(n))if(e instanceof Mt){t=!1;break}return t}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */class De extends M{constructor(t){if(super({dtype:t.dtype,name:t.name!=null?t.name:zn("input").toString()}),t.batchSize==null&&(t.batchSize=null),t.sparse==null&&(t.sparse=!1),this.trainable=!1,this.built=!0,this.sparse=t.sparse,t.inputShape!=null&&t.batchInputShape!=null)throw new h("Only provide the inputShape OR batchInputShape argument to inputLayer, not both at the same time.");let e=t.batchInputShape;if(e==null){if(t.inputShape==null)throw new h("An InputLayer should be passed either a `batchInputShape` or an `inputShape`.");e=[t.batchSize].concat(t.inputShape)}else if(t.batchSize!=null)throw new h("Cannot specify batchSize if batchInputShape is specified when creating an InputLayer.");const s=t.dtype||"float32";this.batchInputShape=e,this.dtype=s,this.inputSpec=[{shape:e}];const i=new Mt(this.dtype,this.batchInputShape,this,[],{},this.name);i.nodeIndex=0,i.tensorIndex=0,new _n({outboundLayer:this,inboundLayers:[],nodeIndices:[],tensorIndices:[],inputTensors:[i],outputTensors:[i],inputMasks:[null],outputMasks:[null],inputShapes:[e],outputShapes:[e]})}apply(t,e){throw new h(`Cannot pass any input to an InputLayer's apply() method. InputLayer name: ${this.name}`)}dispose(){return{refCountAfterDispose:this._refCount,numDisposedVariables:0}}getConfig(){return{batchInputShape:this.batchInputShape,dtype:this.dtype,sparse:this.sparse,name:this.name}}}De.className="InputLayer";x(De);function lo(n){if(n.batchShape==null&&n.shape==null)throw new Error("Please provide to Input either a `shape` or a `batchShape` argument. Note that `shape` does not include the batch dimension.");if(n.batchShape!=null&&n.shape!=null)throw new h("Please provide either a `shape` or `batchShape` argument to Input, but not both.");let t=n.batchShape;n.shape!=null&&t==null&&(t=[null].concat(n.shape));let e=n.dtype;return e==null&&(e="float32"),new De({batchInputShape:t,name:n.name,dtype:e,sparse:n.sparse}).inboundNodes[0].outputTensors[0]}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */function sh(n,t){if(n.dtype==null||n.dtype===t.dtype)return t;try{return T(t,n.dtype)}catch{throw new h(`The dtype of the feed (${t.dtype}) can not be cast to the dtype of the key '${n.name}' (${n.dtype}).`)}}class Kt{constructor(t){if(this.id2Value={},this.id2Mask={},this.name2Id={},t instanceof Kt)for(const e in t.id2Value)this.id2Value[e]=t.id2Value[e],e in t.id2Mask&&(this.id2Mask[e]=t.id2Mask[e]);else{if(t==null)return;for(const e of t)this.add(e.key,e.value)}}add(t,e,s){if(this.id2Value[t.id]==null)this.id2Value[t.id]=sh(t,e),this.name2Id[t.name]=t.id,s!=null&&(this.id2Mask[t.id]=s);else throw new h(`Duplicate key: name=${t.name}, id=${t.id}`);return this}addFeed(t){this.add(t.key,t.value)}hasKey(t){return this.id2Value[t.id]!=null}names(){return Object.keys(this.name2Id)}getValue(t){if(t instanceof Mt){if(this.id2Value[t.id]==null)throw new h(`Nonexistent key: ${t.name}`);return this.id2Value[t.id]}else{const e=this.name2Id[t];if(e==null)throw new h(`Feed dict has no SymbolicTensor name: ${t}`);return this.id2Value[e]}}getMask(t){if(t instanceof Mt){if(this.id2Value[t.id]==null)throw new h(`Nonexistent key: ${t.name}`);return this.id2Mask[t.id]}else{const e=this.name2Id[t];if(e==null)throw new h(`Feed dict has no SymbolicTensor name: ${t}`);return this.id2Mask[e]}}disposeMasks(){this.id2Mask!=null&&V(this.id2Mask)}}const yn=new Yr,wn=new Yr;function ih(n){yn!=null&&yn.setMaxEntries(n),wn!=null&&wn.setMaxEntries(n)}function Pe(n,t,e,s){const i=e==null?!1:e.training,r=Array.isArray(n),o=r?n:[n],a=o.map(k=>k.name),l=[],u=t.names();for(const k of a)u.indexOf(k)!==-1?l.push(t.getValue(k)):l.push(null);const c=a.join(",")+"|"+t.names().sort().join(",");let d=yn.get(c),p;if(d==null){const k=rh(o,t);d=k.sorted,p=k.recipientCounts,yn.put(c,d),wn.put(c,p)}p={},i||Object.assign(p,wn.get(c));const y=new Kt(t);for(let k=0;k<d.length;++k){const g=d[k],w=g.sourceLayer;if(w instanceof De)continue;const S=[],b=[],A=[];let N=!1;for(const $ of g.inputs){const R=y.getValue($),ot=y.getMask($);S.push(R),b.push(ot),ot!=null&&(N=!0),i||(p[$.name]--,p[$.name]===0&&!t.hasKey($)&&a.indexOf($.name)===-1&&!R.isDisposed&&$.sourceLayer.stateful!==!0&&A.push(R))}N&&(e=e||{},e.mask=b[0]);const v=G(w.apply(S,e));let z=null;w.supportsMasking&&(z=w.computeMask(S,b));const B=ah(g),L=Array.isArray(B)?B:[B];for(let $=0;$<L.length;++$){y.hasKey(L[$])||y.add(L[$],v[$],Array.isArray(z)?z[0]:z);const R=a.indexOf(L[$].name);R!==-1&&(l[R]=v[$])}i||V(A)}return y.disposeMasks(),r?l:l[0]}function rh(n,t){E(n!=null&&n.length>0,()=>"Expected at least one fetch, got none");let e=[],s={};if(n.length===1){const i=gr(n[0],t);e=i.sorted,s=i.recipientMap}else{const i=new Set;for(const r of n){const{sorted:o,recipientMap:a}=gr(r,t);for(const l of o)i.has(l.name)||(e.push(l),i.add(l.name));for(const l in a)s[l]==null&&(s[l]=new Set),a[l].forEach(u=>s[l].add(u))}}return{sorted:e,recipientCounts:oh(s)}}function oh(n){const t={};for(const e in n)t[e]=n[e].size;return t}function gr(n,t){const e=new Set,s=[],i={};for(const a of t.names())e.add(a);const r=[],o=[];for(r.push(n);r.length>0;){const a=r[r.length-1];if(e.has(a.name)){r.pop();continue}const l=o[o.length-1]===r.length-1;if(a.inputs.length===0||l)r.pop(),s.push(a),e.add(a.name),l&&o.pop();else{o.push(r.length-1);for(const u of a.inputs)i[u.name]==null&&(i[u.name]=new Set),i[u.name].add(a.name),!e.has(u.name)&&r.push(u)}}return{sorted:s,recipientMap:i}}function ah(n){let t;if(n.sourceLayer.inboundNodes.length===1)t=n.sourceLayer.output;else{let e=null;for(let s=0;s<n.sourceLayer.inboundNodes.length;++s)for(const i of n.sourceLayer.inboundNodes[s].outputTensors)if(i.id===n.id){e=s;break}t=n.sourceLayer.getOutputAt(e)}return t}/**
 * @license
 * Copyright 2022 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const lh=ba();lh.registerFlag("TOPOLOGICAL_SORT_CACHE_MAX_ENTRIES",()=>100,ih);/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const uo={kernelName:ya,inputsToSave:["x"],gradFunc:(n,t)=>{const[e]=t;return{x:()=>f(n,fs(T(e,"float32"),-1))}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const uh={kernelName:wa,inputsToSave:["x"],gradFunc:(n,t)=>{const[e]=t;return{x:()=>{const s=at(T(e,"float32")),i=se(U(J(1),s));return ct(_(n,i))}}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const ch={kernelName:ka,inputsToSave:["x"],gradFunc:(n,t)=>{const[e]=t;return{x:()=>{const s=se(U(at(T(e,"float32")),1));return _(n,s)}}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const hh={kernelName:Na,inputsToSave:["a","b"],gradFunc:(n,t)=>{const[e,s]=t,i=ie(e.shape,s.shape);return{a:()=>{let a=n;const l=it(e.shape,i);return l.length>0&&(a=O(a,l)),I(a,e.shape)},b:()=>{let a=n;const l=it(s.shape,i);return l.length>0&&(a=O(a,l)),I(a,s.shape)}}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const dh={kernelName:xa,saveAllInputs:!0,gradFunc:(n,t)=>{const e={};return t.forEach((s,i)=>{e[i]=()=>n.clone()}),e}};/**
 * @license
 * Copyright 2020 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const ph={kernelName:Sa,inputsToSave:["x"],gradFunc:(n,t)=>{const[e]=t;return{x:()=>Z(e)}}};/**
 * @license
 * Copyright 2020 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const fh={kernelName:Aa,inputsToSave:["x"],gradFunc:(n,t)=>{const[e]=t;return{x:()=>Z(e)}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const mh={kernelName:va,inputsToSave:["x"],gradFunc:(n,t)=>{const[e]=t;return{x:()=>_(n,se(U(J(1),at(T(e,"float32")))))}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const gh={kernelName:Ia,inputsToSave:["x"],gradFunc:(n,t)=>{const[e]=t;return{x:()=>{const s=se(C(J(1),at(T(e,"float32"))));return _(n,s)}}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const bh={kernelName:Ca,inputsToSave:["a","b"],gradFunc:(n,t)=>{const[e,s]=t,i=ie(e.shape,s.shape);return{a:()=>{const a=C(at(e),at(s));let l=f(n,_(s,a));const u=it(e.shape,i);return u.length>0&&(l=O(l,u)),I(l,e.shape)},b:()=>{const a=C(at(e),at(s));let l=ct(f(n,_(e,a)));const u=it(s.shape,i);return u.length>0&&(l=O(l,u)),I(l,s.shape)}}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const yh={kernelName:Ta,inputsToSave:["x"],gradFunc:(n,t)=>{const[e]=t;return{x:()=>_(n,C(at(T(e,"float32")),1))}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const wh={kernelName:za,inputsToSave:["x"],gradFunc:(n,t)=>{const[e]=t;return{x:()=>_(n,U(J(1),at(T(e,"float32"))))}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function kh(n,t,e,s,i,r){const o=Dt(n,"dy","avgPool3dGrad"),a=Dt(t,"input","avgPool3dGrad");let l=o,u=a,c=!1;a.rank===4&&(c=!0,l=I(o,[1,o.shape[0],o.shape[1],o.shape[2],o.shape[3]]),u=I(a,[1,a.shape[0],a.shape[1],a.shape[2],a.shape[3]])),E(l.rank===5,()=>`Error in avgPool3dGrad: dy must be rank 5 but got rank ${l.rank}.`),E(u.rank===5,()=>`Error in avgPool3dGrad: input must be rank 5 but got rank ${u.rank}.`),Cn("avgPool3dGrad",i,r);const d={dy:l,input:u},p={filterSize:e,strides:s,pad:i,dimRoundingMode:r},y=xt.runKernel(Da,d,p);return c?I(y,[y.shape[1],y.shape[2],y.shape[3],y.shape[4]]):y}const Nh=Ie({avgPool3dGrad_:kh});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const xh={kernelName:La,inputsToSave:["x"],gradFunc:(n,t,e)=>{const[s]=t,{filterSize:i,strides:r,pad:o,dimRoundingMode:a}=e;return{x:()=>Nh(n,s,i,r,o,a)}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Sh(n,t,e,s,i){const r=Dt(n,"dy","avgPoolGrad"),o=Dt(t,"input","avgPoolGrad");E(o.rank===r.rank,()=>`Rank of input (${o.rank}) does not match rank of dy (${r.rank})`);let a=o,l=r,u=!1;o.rank===3&&(u=!0,a=I(o,[1,o.shape[0],o.shape[1],o.shape[2]]),l=I(r,[1,r.shape[0],r.shape[1],r.shape[2]])),E(l.rank===4,()=>`Error in avgPoolGrad: dy must be rank 4 but got rank ${l.rank}.`),E(a.rank===4,()=>`Error in avgPoolGrad: input must be rank 4 but got rank ${a.rank}.`);const c={dy:l,input:a},d={filterSize:e,strides:s,pad:i},p=xt.runKernel($a,c,d);return u?I(p,[p.shape[1],p.shape[2],p.shape[3]]):p}const Ah=Ie({avgPoolGrad_:Sh});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const vh={kernelName:Ea,inputsToSave:["x"],gradFunc:(n,t,e)=>{const[s]=t,{filterSize:i,strides:r,pad:o}=e;return{x:()=>Ah(n,s,i,r,o)}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Ih={kernelName:Fa,inputsToSave:["a","b"],gradFunc:(n,t,e)=>{const[s,i]=t,{transposeA:r,transposeB:o}=e;return!r&&!o?{a:()=>_t(n,i,!1,!0),b:()=>_t(s,n,!0,!1)}:!r&&o?{a:()=>_t(n,i,!1,!1),b:()=>_t(n,s,!0,!1)}:r&&!o?{a:()=>_t(i,n,!1,!0),b:()=>_t(s,n,!1,!1)}:{a:()=>_t(i,n,!0,!0),b:()=>_t(n,s,!0,!0)}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Ch={kernelName:Ma,gradFunc:(n,t,e)=>{const{blockShape:s,crops:i}=e;return{x:()=>Oa(n,s,i)}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Th={kernelName:Ra,gradFunc:(n,t,e)=>{const s=e,i=s.inputShape,r=s.shape,o=Array.from(r);for(let l=i.length-1;l>=0;l--)if(i[l]===r[l])o[l]=1;else if(i[l]!==1)throw new Error(`broadcastTo(): [${i}] cannot be broadcast to [${r}].`);const a=[];for(let l=0;l<o.length;l++)o[l]>1&&a.push(l);return{x:()=>O(n,a,!0)}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const zh={kernelName:_a,gradFunc:n=>({x:()=>n.clone()})};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Dh={kernelName:Ba,gradFunc:n=>({x:()=>Z(n)})};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Lh={kernelName:Pa,inputsToSave:["x"],gradFunc:(n,t,e)=>{const[s]=t,{clipValueMin:i,clipValueMax:r}=e;return{x:()=>Gt(Ce(Ke(s,i),ms(s,r)),n,Z(n))}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const $h={kernelName:Wa,inputsToSave:["x"],gradFunc:uo.gradFunc};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Eh={kernelName:Ga,saveAllInputs:!0,gradFunc:(n,t,e)=>{const s=t.map(l=>l.shape),{axis:i}=e,r=de(i,t[0].shape)[0],o=s.map(l=>l[r]);return Jt(n,o,r).map(l=>()=>l)}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Fh={kernelName:Ua,inputsToSave:["x","filter"],gradFunc:(n,t,e)=>{const[s,i]=t,{dilations:r,strides:o,pad:a,dataFormat:l}=e;return E(gs(r),()=>`Error in gradient of conv2D: dilation rates greater than 1 are not yet supported in gradients. Got dilations '${r}'`),{x:()=>Va(s.shape,n,i,o,a,l),filter:()=>Vr(s,n,i.shape,o,a,l)}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Mh={kernelName:ja,inputsToSave:["dy","filter"],gradFunc:(n,t,e)=>{const[s,i]=t,{strides:r,pad:o,dataFormat:a,dimRoundingMode:l}=e;return{dy:()=>es(n,i,r,o,a,1,l),filter:()=>Vr(n,s,i.shape,r,o,a,l)}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Oh(n,t,e,s,i){let r=n;n.rank===4&&(r=I(n,[1,n.shape[0],n.shape[1],n.shape[2],n.shape[3]]));let o=t;o.rank===4&&(o=I(t,[1,t.shape[0],t.shape[1],t.shape[2],t.shape[3]])),E(r.rank===5,()=>`Error in conv3dDerFilter: input must be rank 5, but got shape ${r.shape}.`),E(o.rank===5,()=>`Error in conv3dDerFilter: dy must be rank 5, but got shape ${o.shape}.`),E(e.length===5,()=>`Error in conv3dDerFilter: filterShape must be length 5, but got ${e}.`),E(r.shape[4]===e[3],()=>`Error in conv3dDerFilter: depth of input ${r.shape[4]}) must match input depth in filter (${e[3]}.`),E(o.shape[4]===e[4],()=>`Error in conv3dDerFilter: depth of dy (${o.shape[4]}) must match output depth for filter (${e[4]}).`);const a={x:r,dy:o},l={strides:s,pad:i,filterShape:e};return xt.runKernel(qa,a,l)}const Rh=Ie({conv3DBackpropFilter_:Oh});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const _h={kernelName:Ha,inputsToSave:["x","filter"],gradFunc:(n,t,e)=>{const{dilations:s,strides:i,pad:r}=e;E(gs(s),()=>`Error in gradient of conv3D: dilation rates greater than 1 are not yet supported in gradients. Got dilations '${s}'`);const[o,a]=t;return{x:()=>Ka(o.shape,n,a,i,r),filter:()=>Rh(o,n,a.shape,i,r)}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Bh={kernelName:Ja,inputsToSave:["x"],gradFunc:(n,t)=>{const[e]=t;return{x:()=>f(ct(Za(T(e,"float32"))),n)}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Ph={kernelName:Ya,inputsToSave:["x"],gradFunc:(n,t)=>{const[e]=t;return{x:()=>f(Xa(T(e,"float32")),n)}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Wh={kernelName:Qa,inputsToSave:["x"],gradFunc:(n,t,e)=>{const[s]=t,{axis:i,exclusive:r,reverse:o}=e;return{x:()=>{const a=jr([i],s.rank);let l=tl(n,i,r,!o);return a!=null&&(l=W(l,a)),l}}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Gh={kernelName:el,inputsToSave:["x","filter"],gradFunc:(n,t,e)=>{const{dilations:s,strides:i,pad:r,dimRoundingMode:o}=e,a=s??[1,1];E(gs(a),()=>`Error in gradient of depthwiseConv2dNative: dilation rates greater than 1 are not yet supported. Got dilations '${a}'`);const[l,u]=t;return E(l.rank===4,()=>`Error in gradient of depthwiseConv2dNative: input must be rank 4, but got rank ${l.rank}.`),E(u.rank===4,()=>`Error in gradient of depthwiseConv2dNative: filter must be rank 4, but got rank ${u.rank}.`),E(l.shape[3]===u.shape[2],()=>`Error in gradient of depthwiseConv2d: number of input channels (${l.shape[3]}) must match the inChannels dimension in filter ${u.shape[2]}.`),E(nl(i,a),()=>`Error in gradient of depthwiseConv2d: Either strides or dilations must be  1. Got strides ${i} and dilations '${a}'.`),Cn("depthwiseConv2d",r,o),{x:()=>il(l.shape,n,u,i,r,a,o),filter:()=>sl(l,n,u.shape,i,r,a,o)}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Uh={kernelName:rl,inputsToSave:["x","filter"],gradFunc:(n,t,e)=>{const[s,i]=t,r={x:s,filter:i,dy:n},o={x:s,filter:i,dy:n};return{x:()=>xt.runKernel(al,r,e),filter:()=>xt.runKernel(ol,o,e)}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Vh={kernelName:ll,outputsToSave:[!0],gradFunc:(n,t)=>{const[e]=t,s={dy:n,y:e};return{x:()=>xt.runKernel(ul,s)}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const jh={kernelName:cl,inputsToSave:["x"],gradFunc:(n,t)=>{const[e]=t,s=f(Te(ct(at(e))),2/Math.sqrt(Math.PI));return{x:()=>f(n,s)}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const qh={kernelName:hl,outputsToSave:[!0],gradFunc:(n,t)=>{const[e]=t;return{x:()=>f(n,e)}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Hh={kernelName:dl,inputsToSave:["input"],gradFunc:(n,t)=>{const[e]=t;return{input:()=>I(n,e.shape)}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Kh={kernelName:pl,inputsToSave:["x"],gradFunc:(n,t)=>{const[e]=t;return{x:()=>f(n,Te(e))}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Jh={kernelName:fl,gradFunc:n=>({x:()=>Z(n)})};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Zh={kernelName:ml,inputsToSave:["a","b"],gradFunc:(n,t)=>{const[e,s]=t,i=ie(e.shape,s.shape);return{a:()=>{const a=_(n,T(s,"float32")),l=it(e.shape,i);return l.length>0?I(O(a,l),e.shape):a},b:()=>{let a=f(n,T(e,"float32"));const l=it(s.shape,i);l.length>0&&(a=I(O(a,l),s.shape));const u=at(s);return ct(_(a,T(u,"float32")))}}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Yh={kernelName:gl,inputsToSave:["x","mean","variance","scale"],gradFunc:(n,t,e)=>{const{varianceEpsilon:s}=e,[i,r,o,a]=t,l=a??J(1),u=it(r.shape,i.shape),c=[];if(r.rank===1){for(let N=0;N<i.shape.length-1;++N)c.push(i.shape[N]);c.push(1)}const d=U(i,r),p=f(n,l),y=bl(C(o,J(s))),k=f(f(f(y,y),y),J(-.5));return{x:()=>r.rank===1?I(f(f(n,we(I(y,[1,1,1,r.shape[0]]),c)),l),i.shape):I(f(f(n,y),l),i.shape),mean:()=>{let N=f(f(y,J(-1)),p);return r.rank===1&&(N=O(N,u)),I(N,r.shape)},variance:()=>{let N=f(f(k,d),p);return r.rank===1&&(N=O(N,u)),I(N,r.shape)},scale:()=>{const N=f(d,y);let v=f(n,N);return r.rank===1&&(v=O(v,u)),I(v,r.shape)},offset:()=>{let N=n;return r.rank===1&&(N=O(N,u)),I(N,r.shape)}}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Xh={kernelName:yl,inputsToSave:["x","indices"],gradFunc:(n,t,e)=>{const[s,i]=t,{axis:r,batchDims:o}=e,a=de(r,s.shape)[0],l=(u,c,d)=>()=>{const p=u.shape,y=c.size,k=p.slice(0,a),g=k.length,w=p.slice(r,p.length).slice(1),S=w.length,b=br(0,g),A=br(g+1,g+1+S),N=yr([k,[y],w]),v=I(d,N),z=I(c,[y]),B=yr([[g],b,A]),L=W(v,B);let $=wl(L,z,u.shape[a]);const R=bs(B);return $=W($,R),$};if(o===1){const u=s.shape[0],c=s.split(u,0);return{x:()=>Tn(c.map((y,k)=>l(y,i.slice(k,1),n.slice(k,1))())).reshape(s.shape),indices:()=>i}}else return{x:l(s,i,n),indices:()=>i}}};function br(n,t){const e=[];for(let s=n;s<t;++s)e.push(s);return e}function yr(n){const t=[];for(let e=0;e<n.length;++e)for(let s=0;s<n[e].length;++s)t.push(n[e][s]);return t}/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Qh={kernelName:kl,inputsToSave:["a","b"],gradFunc:(n,t)=>{const[e,s]=t;return{a:()=>Z(e),b:()=>Z(s)}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const td={kernelName:Nl,gradFunc:n=>({x:()=>T(n,"float32")})};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const ed={kernelName:xl,gradFunc:n=>({x:()=>Z(n)})};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const nd={kernelName:Sl,gradFunc:n=>({x:()=>Z(n)})};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const sd={kernelName:Al,gradFunc:n=>({x:()=>Z(n)})};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const id={kernelName:vl,inputsToSave:["x"],gradFunc:(n,t,e)=>{const[s]=t,{alpha:i}=e,r=Ot(s,0);return{x:()=>Gt(r,n,f(n,i))}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const rd={kernelName:Il,inputsToSave:["x"],gradFunc:(n,t)=>{const[e]=t;return{x:()=>_(n,C(e,1))}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const od={kernelName:Cl,inputsToSave:["x"],gradFunc:(n,t)=>{const[e]=t;return{x:()=>_(n,T(e,"float32"))}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const ad={kernelName:Tl,inputsToSave:[],outputsToSave:[!0],gradFunc:(n,t,e)=>{const[s]=t,{axis:i}=e;return{logits:()=>{const o=Te(s);return U(n,f(O(n,i,!0),o))}}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function ld(n,t,e,s=5,i=1,r=1,o=.5){const a={x:n,y:t,dy:e},l={depthRadius:s,bias:i,alpha:r,beta:o};return xt.runKernel(zl,a,l)}const ud=Ie({localResponseNormalizationBackprop_:ld});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const cd={kernelName:Dl,inputsToSave:["x"],outputsToSave:[!0],gradFunc:(n,t,e)=>{const[s,i]=t,{depthRadius:r,bias:o,alpha:a,beta:l}=e;return{x:()=>ud(s,i,n,r,o,a,l)}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function co(n,t,e,s){return t.rank<e.rank&&(t=I(t,sr(t.shape,s))),n.rank<e.rank&&(n=I(n,sr(n.shape,s))),{x:()=>f(n,T(Ft(e,t),n.dtype))}}/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const wr={kernelName:Ll,inputsToSave:["x"],outputsToSave:[!0],gradFunc:(n,t,e)=>{const s=e,{reductionIndices:i}=s,r=t[0],o=t[1],a=de(i,r.shape),l=co(n,o,r,a);return{x:()=>l.x()}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const hd={kernelName:$l,inputsToSave:["a","b"],gradFunc:(n,t)=>{const[e,s]=t;return{a:()=>f(n,T(Ke(e,s),"float32")),b:()=>f(n,T(El(e,s),"float32"))}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function dd(n,t,e,s,i,r,o){const a=Dt(n,"dy","maxPool3dGrad"),l=Dt(t,"input","maxPool3dGrad"),u=Dt(e,"output","maxPool3dGrad");let c=a,d=l,p=u,y=!1;l.rank===4&&(y=!0,c=I(a,[1,a.shape[0],a.shape[1],a.shape[2],a.shape[3]]),d=I(l,[1,l.shape[0],l.shape[1],l.shape[2],l.shape[3]]),p=I(u,[1,u.shape[0],u.shape[1],u.shape[2],u.shape[3]])),E(c.rank===5,()=>`Error in maxPool3dGrad: dy must be rank 5 but got rank ${c.rank}.`),E(d.rank===5,()=>`Error in maxPool3dGrad: input must be rank 5 but got rank ${d.rank}.`),E(p.rank===5,()=>`Error in maxPool3dGrad: output must be rank 5 but got rank ${p.rank}.`),Cn("maxPool3dGrad",r,o);const k={dy:c,input:d,output:p},g={filterSize:s,strides:i,pad:r,dimRoundingMode:o},w=xt.runKernel(Fl,k,g);return y?I(w,[w.shape[1],w.shape[2],w.shape[3],w.shape[4]]):w}const pd=Ie({maxPool3dGrad_:dd});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const fd={kernelName:Ml,inputsToSave:["x"],outputsToSave:[!0],gradFunc:(n,t,e)=>{const[s,i]=t,{filterSize:r,strides:o,pad:a,dimRoundingMode:l}=e;return{x:()=>pd(n,s,i,r,o,a,l)}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function md(n,t,e,s,i,r,o){const a=Dt(n,"dy","maxPoolGrad"),l=Dt(t,"input","maxPoolGrad"),u=Dt(e,"output","maxPoolGrad");E(l.rank===a.rank,()=>`Rank of input (${l.rank}) does not match rank of dy (${a.rank})`),E(a.rank===4,()=>`Error in maxPoolGrad: dy must be rank 4 but got rank ${a.rank}.`),E(l.rank===4,()=>`Error in maxPoolGrad: input must be rank 4 but got rank ${l.rank}.`),Cn("maxPoolGrad",r,o);const c={dy:a,input:l,output:u},d={filterSize:s,strides:i,pad:r,dimRoundingMode:o};return xt.runKernel(Ol,c,d)}const gd=Ie({maxPoolGrad_:md});/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const bd={kernelName:Rl,inputsToSave:["x"],outputsToSave:[!0],gradFunc:(n,t,e)=>{const[s,i]=t,{filterSize:r,strides:o,pad:a}=e;return{x:()=>gd(n,s,i,r,o,a)}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const yd={kernelName:_l,inputsToSave:["x"],gradFunc:(n,t,e)=>{const[s]=t,{axis:i}=e,r=de(i,s.shape),a=Bl(s.shape,r)[1],l=Gr(a);return{x:()=>{const c=s.shape.slice();r.forEach(y=>{c[y]=1});const d=I(n,c);return _(f(d,he(s.shape,"float32")),l)}}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const wd={kernelName:Pl,inputsToSave:["x"],outputsToSave:[!0],gradFunc:(n,t,e)=>{const s=e,{axis:i}=s,[r,o]=t,a=de(i,r.shape),l=co(n,o,r,a);return{x:()=>l.x()}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const kd={kernelName:Wl,inputsToSave:["a","b"],gradFunc:(n,t)=>{const[e,s]=t;return{a:()=>f(n,T(ms(e,s),"float32")),b:()=>f(n,T(Ot(e,s),"float32"))}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Nd={kernelName:Gl,inputsToSave:["x"],gradFunc:(n,t,e)=>{const s=t[0],{paddings:i}=e,r=i.map(o=>o[0]);return{x:()=>Ht(n,r,s.shape)}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const xd={kernelName:Ul,inputsToSave:["a","b"],gradFunc:(n,t)=>{const[e,s]=t,i=ie(e.shape,s.shape);return{a:()=>{const a=it(e.shape,i);return a.length>0?I(O(n,a),e.shape):n},b:()=>{const a=f(n,ct(qr(_(e,s)))),l=it(s.shape,i);return l.length>0?I(O(a,l),s.shape):a}}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Sd={kernelName:Vl,inputsToSave:["a","b"],gradFunc:(n,t)=>{const[e,s]=t,i=ie(e.shape,s.shape);return{a:()=>{const a=f(n,T(s,"float32")),l=it(e.shape,i);return l.length>0?I(O(a,l),e.shape):a},b:()=>{const a=f(n,T(e,"float32")),l=it(s.shape,i);return l.length>0?I(O(a,l),s.shape):a}}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Ad={kernelName:jl,gradFunc:n=>({x:()=>ct(n)})};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const vd={kernelName:ql,inputsToSave:["indices"],gradFunc:(n,t)=>{const e=t[0];return{indices:()=>dt(e.shape,"float32")}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Id={kernelName:Hl,gradFunc:n=>({x:()=>Z(n)})};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Cd={kernelName:Kl,saveAllInputs:!0,gradFunc:(n,t,e)=>{const{axis:s}=e;return pn(n,s).map(r=>()=>r)}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const kr={kernelName:Jl,inputsToSave:["x"],gradFunc:(n,t,e)=>{const s=t[0],{paddings:i}=e,r=i.map(o=>o[0]);return{x:()=>Ht(n,r,s.shape)}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Td={kernelName:Zl,inputsToSave:["a","b"],outputsToSave:[!0],gradFunc:(n,t)=>{const[e,s,i]=t,r=e,o=s,a=ie(r.shape,o.shape);return{a:()=>{const c=T(o,"float32");let d=f(n,f(c,ys(r,U(c,J(1)))));const p=it(r.shape,a);return p.length>0&&(d=O(d,p)),I(d,r.shape)},b:()=>{const c=Ot(r,0),d=Gt(c,le(r),Z(r));let p=f(n,f(i,d));const y=it(o.shape,a);return y.length>0&&(p=O(p,y)),I(p,o.shape)}}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const zd={kernelName:Yl,inputsToSave:["x","alpha"],gradFunc:(n,t)=>{const[e,s]=t,i=Ot(e,0);return{x:()=>Gt(i,n,f(n,s)),alpha:()=>{let r=Gt(i,Z(n),f(n,e));const o=it(s.shape,n.shape);return o.length>0&&(r=O(r,o)),I(r,s.shape)}}}};/**
 * @license
 * Copyright 2022 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */function Dd(n,t,e){const s=n.shape.slice();s[e]=1;const i=I(t,s),r=ir(n,e,!0,!1),o=ir(n,e,!0,!0),a=f(r,o);return f(i,a)}function Ld(n,t,e){const s=n.shape.length,i=s-e.length,r=jr(e,s);let o=n;r!=null&&(o=W(n,r));const a=o.shape.slice(),u=a.splice(s-e.length,e.length).reduce((p,y)=>p*y,1);a.push(u);const c=o.reshape(a);let d=Dd(c,t,i);if(d=d.reshape(o.shape),r!=null){const p=bs(r);d=W(d,p)}return d}const $d={kernelName:Xl,inputsToSave:["x"],gradFunc:(n,t,e)=>{const[s]=t,{axis:i}=e;let r=[];return i==null?r=s.shape.map((o,a)=>a):typeof i=="number"?r=[i]:r=i,{x:()=>Ld(s,n,r)}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Ed={kernelName:Ql,inputsToSave:["a","b"],gradFunc:(n,t)=>{const[e,s]=t,i=ie(e.shape,s.shape);return{a:()=>{const a=_(n,T(s,"float32")),l=it(e.shape,i);return l.length>0?I(O(a,l),e.shape):a},b:()=>{let a=f(n,T(e,"float32"));const l=it(s.shape,i);l.length>0&&(a=I(O(a,l),s.shape));const u=at(s);return ct(_(a,T(u,"float32")))}}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Fd={kernelName:tu,inputsToSave:["x"],gradFunc:(n,t)=>{const[e]=t;return{x:()=>_(n,ct(at(e)))}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Md={kernelName:eu,inputsToSave:["x"],gradFunc:(n,t)=>{const[e]=t,s=f(ms(e,6),fs(e));return{x:()=>f(n,T(s,"float32"))}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Od={kernelName:nu,inputsToSave:["x"],gradFunc:(n,t)=>{const[e]=t;return{x:()=>f(n,T(fs(e),"float32"))}}};/**
 * @license
 * Copyright 2020 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Rd={kernelName:su,inputsToSave:["x"],gradFunc:(n,t)=>{const[e]=t;return{x:()=>I(n,e.shape)}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const _d={kernelName:iu,inputsToSave:["images"],gradFunc:(n,t,e)=>{const[s]=t,i={dy:n,images:s};return{images:()=>xt.runKernel(ru,i,e)}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Bd={kernelName:ou,inputsToSave:["images"],gradFunc:(n,t,e)=>{const[s]=t,i={dy:n,images:s};return{images:()=>xt.runKernel(au,i,e)}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Pd={kernelName:lu,gradFunc:(n,t,e)=>{const{dims:s}=e,i=de(s,n.shape);return{x:()=>fn(n,i)}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Wd={kernelName:uu,gradFunc:n=>({x:()=>Z(n)})};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Gd={kernelName:cu,inputsToSave:["x"],gradFunc:(n,t)=>{const[e]=t;return{x:()=>ct(_(n,f(ys(e,1.5),2)))}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Ud={kernelName:hu,inputsToSave:["condition"],gradFunc:(n,t)=>{const[e]=t;return{condition:()=>T(Z(e),"float32"),t:()=>f(n,T(e,n.dtype)),e:()=>f(n,T(du(e),n.dtype))}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Vd={kernelName:pu,inputsToSave:["x"],gradFunc:(n,t)=>{const[e]=t;return{x:()=>{const s=Ot(e,J(0)),i=J(fu),r=J(mu),o=f(n,r),a=f(f(n,i),Te(T(e,"float32")));return Gt(s,o,a)}}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const jd={kernelName:gu,outputsToSave:[!0],gradFunc:(n,t)=>{const[e]=t;return{x:()=>f(n,f(e,U(J(1),e)))}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const qd={kernelName:bu,gradFunc:n=>({x:()=>Z(n)})};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Hd={kernelName:yu,inputsToSave:["x"],gradFunc:(n,t)=>{const[e]=t;return{x:()=>f(Hr(T(e,"float32")),n)}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Kd={kernelName:wu,inputsToSave:["x"],gradFunc:(n,t)=>{const[e]=t;return{x:()=>f(ku(T(e,"float32")),n)}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Jd={kernelName:Nu,inputsToSave:["x"],gradFunc:(n,t,e)=>{const[s]=t,{begin:i,size:r}=e,o=s.shape,[a,l]=xu(s,i,r),u=[];for(let c=0;c<n.rank;c++)u.push([a[c],o[c]-a[c]-l[c]]);return{x:()=>Kr(n,u)}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Zd={kernelName:Su,outputsToSave:[!0],gradFunc:(n,t,e)=>{const[s]=t,{dim:i}=e,r=!0,o=f(n,s);return{logits:()=>U(o,f(O(o,[i],r),s))}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Yd={kernelName:Au,inputsToSave:["x"],gradFunc:(n,t)=>{const[e]=t;return{x:()=>f(n,ws(e))}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Nr={kernelName:vu,gradFunc:(n,t,e)=>{const{blockShape:s,paddings:i}=e;return{x:()=>Iu(n,s,i)}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const xr={kernelName:Cu,gradFunc:(n,t,e)=>{const{axis:s}=e;return{x:()=>vn(n,s)}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Xd={kernelName:Tu,inputsToSave:["x"],gradFunc:(n,t)=>{const[e]=t;return{x:()=>_(n,f(se(T(e,"float32")),2))}}};/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const Qd={kernelName:zu,inputsToSave:["x"],gradFunc:(n,t)=>{const[e]=t;return{x:()=>f(n,f(T(e,"float32"),2))}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const tp={kernelName:Du,inputsToSave:["a","b"],gradFunc:(n,t)=>{const[e,s]=t,i=J(2);return{a:()=>f(n,f(i,U(e,s))),b:()=>f(n,f(i,U(s,e)))}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const ep={kernelName:Lu,gradFunc:n=>({x:()=>Z(n)})};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const np={kernelName:$u,inputsToSave:["a","b"],gradFunc:(n,t)=>{const[e,s]=t,i=ie(e.shape,s.shape);return{a:()=>{let a=n;const l=it(e.shape,i);return l.length>0&&(a=O(a,l)),I(a,e.shape)},b:()=>{let a=n;const l=it(s.shape,i);return l.length>0&&(a=O(a,l)),I(ct(a),s.shape)}}}};/**
 * @license
 * Copyright 2020 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const sp={kernelName:Eu,inputsToSave:["x"],gradFunc:(n,t,e)=>{const[s]=t,i=s.shape.slice(),{axis:r}=e;de(r,s.shape).forEach(u=>{i[u]=1});const a=I(n,i),l=f(a,he(s.shape,"float32"));return{x:()=>l}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const ip={kernelName:Fu,inputsToSave:["x"],gradFunc:(n,t)=>{const[e]=t;return{x:()=>_(n,at(Hr(e)))}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const rp={kernelName:Mu,outputsToSave:[!0],gradFunc:(n,t)=>{const[e]=t;return{x:()=>f(U(J(1),at(e)),n)}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const op={kernelName:Ou,inputsToSave:["x"],gradFunc:(n,t,e)=>{const[s]=t,{reps:i}=e;return{x:()=>{let o=Z(s);if(s.rank===1)for(let a=0;a<i[0];++a)o=C(o,Ht(n,[a*s.shape[0]],[s.shape[0]]));else if(s.rank===2)for(let a=0;a<i[0];++a)for(let l=0;l<i[1];++l)o=C(o,Ht(n,[a*s.shape[0],l*s.shape[1]],[s.shape[0],s.shape[1]]));else if(s.rank===3)for(let a=0;a<i[0];++a)for(let l=0;l<i[1];++l)for(let u=0;u<i[2];++u)o=C(o,Ht(n,[a*s.shape[0],l*s.shape[1],u*s.shape[2]],[s.shape[0],s.shape[1],s.shape[2]]));else if(s.rank===4)for(let a=0;a<i[0];++a)for(let l=0;l<i[1];++l)for(let u=0;u<i[2];++u)for(let c=0;c<i[3];++c)o=C(o,Ht(n,[a*s.shape[0],l*s.shape[1],u*s.shape[2],c*s.shape[3]],[s.shape[0],s.shape[1],s.shape[2],s.shape[3]]));else throw new Error(`Gradient for tile operation is not implemented for rank-${s.rank} tensors yet.`);return o}}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const ap={kernelName:Ru,gradFunc:(n,t,e)=>{const s=e,{perm:i}=s,r=bs(i);return{x:()=>W(n,r)}}};/**
 * @license
 * Copyright 2020 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const lp={kernelName:_u,gradFunc:(n,t,e)=>{const s=e,{axis:i}=s;return{value:()=>Tn(n,i)}}};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const up={kernelName:Bu,inputsToSave:["segmentIds"],gradFunc:(n,t)=>{const[e]=t;return{x:()=>cp(n,e)}}};function cp(n,t){const e=ze(t,Z(t)),s=Pr(n,e);let i=Ke(t,J(0,"int32"));const r=s.rank-i.rank;for(let a=0;a<r;++a)i=ue(i,a+1);i=Ce(i,he(s.shape,"bool"));const o=Z(s);return Gt(i,s,o)}/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const hp={kernelName:Pu,gradFunc:n=>({x:()=>Z(n)})};/**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 */const dp=[uo,uh,ch,hh,dh,ph,fh,mh,gh,bh,yh,wh,xh,vh,Ih,Ch,Th,zh,Dh,Lh,$h,Eh,Mh,Fh,_h,Bh,Ph,Wh,Gh,Uh,Ed,Vh,jh,qh,Hh,Kh,Zh,Jh,Yh,Xh,Qh,td,ed,nd,sd,id,rd,od,ad,cd,wr,wr,hd,fd,bd,yd,wd,kd,Nd,xd,Sd,Ad,vd,Id,Cd,kr,kr,Td,zd,$d,Fd,Md,Od,Rd,_d,Bd,Pd,Wd,Gd,Ud,Vd,jd,qd,Hd,Kd,Jd,Zd,Yd,Nr,Nr,xr,xr,Xd,tp,Qd,ep,np,sp,ip,rp,op,ap,lp,up,hp];for(const n of dp)Wu(n);/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */function Os(n,t){return m(()=>se(O(f(n,n),t,!0)))}class tn extends qe{getConfig(){return{}}}class Rs extends tn{constructor(t){super(),this.defaultMaxValue=2,this.defaultAxis=0,this.maxValue=t.maxValue!=null?t.maxValue:this.defaultMaxValue,this.axis=t.axis!=null?t.axis:this.defaultAxis}apply(t){return m(()=>{const e=Os(t,this.axis),s=gt(e,0,this.maxValue);return f(t,_(s,C(X(),e)))})}getConfig(){return{maxValue:this.maxValue,axis:this.axis}}}Rs.className="MaxNorm";x(Rs);class _s extends tn{constructor(t){super(),this.defaultAxis=0,this.axis=t.axis!=null?t.axis:this.defaultAxis}apply(t){return m(()=>_(t,C(X(),Os(t,this.axis))))}getConfig(){return{axis:this.axis}}}_s.className="UnitNorm";x(_s);class Bs extends tn{apply(t){return Je(t)}}Bs.className="NonNeg";x(Bs);class Ps extends tn{constructor(t){super(),this.defaultMinValue=0,this.defaultMaxValue=1,this.defaultRate=1,this.defaultAxis=0,this.minValue=t.minValue!=null?t.minValue:this.defaultMinValue,this.maxValue=t.maxValue!=null?t.maxValue:this.defaultMaxValue,this.rate=t.rate!=null?t.rate:this.defaultRate,this.axis=t.axis!=null?t.axis:this.defaultAxis}apply(t){return m(()=>{const e=Os(t,this.axis),s=C(f(this.rate,gt(e,this.minValue,this.maxValue)),f(1-this.rate,e));return f(t,_(s,C(X(),e)))})}getConfig(){return{minValue:this.minValue,maxValue:this.maxValue,rate:this.rate,axis:this.axis}}}Ps.className="MinMaxNorm";x(Ps);const Sr={maxNorm:"MaxNorm",minMaxNorm:"MinMaxNorm",nonNeg:"NonNeg",unitNorm:"UnitNorm"};function tt(n){return vs(n)}function Ar(n,t={}){return Ze(n,He.getMap().classNameMap,t,"constraint")}function et(n){if(n==null)return null;if(typeof n=="string"){const e={className:n in Sr?Sr[n]:n,config:{}};return Ar(e)}else return n instanceof tn?n:Ar(n)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */function pp(n){return new Rs(n)}function fp(n){return new _s(n)}function mp(){return new Bs}function gp(n){return new Ps(n)}const $g=Object.freeze(Object.defineProperty({__proto__:null,maxNorm:pp,minMaxNorm:gp,nonNeg:mp,unitNorm:fp},Symbol.toStringTag,{value:"Module"}));/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */function bp(){return new Ts}function yp(){return new Ln}function wp(n){return new zs(n)}function kp(n){return new Ds(n)}function Np(n){return new Ls(n)}function xp(n){return new $s(n)}function Sp(n){return new Es(n)}function Ap(n){return new ut(n)}function vp(n){return new $n(n)}function Ip(n){return new En(n)}function Cp(n){return new Fn(n)}function Tp(n){return new Mn(n)}function zp(n){return new On(n)}function Dp(n){return new Rn(n)}function Lp(n){return new Fs(n)}const Eg=Object.freeze(Object.defineProperty({__proto__:null,constant:wp,glorotNormal:Ip,glorotUniform:vp,heNormal:Cp,heUniform:Tp,identity:Sp,leCunNormal:zp,leCunUniform:Dp,ones:yp,orthogonal:Lp,randomNormal:Np,randomUniform:kp,truncatedNormal:xp,varianceScaling:Ap,zeros:bp},Symbol.toStringTag,{value:"Module"}));/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */async function qt(n){if(n==null)return;const t=[],e=[],s=[];for(const i in n){const r=n[i];if(typeof r!="number"){const o=r;t.push(o.data()),e.push(i),s.push(o)}}if(t.length>0){const i=await Promise.all(t);for(let r=0;r<i.length;++r)n[e[r]]=i[r][0];V(s)}}function ho(n){if(n!=null)for(const t in n){const e=n[t];typeof e!="number"&&e.dispose()}}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */var vr;(function(n){n[n.SILENT=0]="SILENT",n[n.VERBOSE=1]="VERBOSE"})(vr||(vr={}));const $p=125;class Ae{constructor(){this.validationData=null}setParams(t){this.params=t}async onEpochBegin(t,e){}async onEpochEnd(t,e){}async onBatchBegin(t,e){}async onBatchEnd(t,e){}async onTrainBegin(t){}async onTrainEnd(t){}setModel(t){}}class Ep{constructor(t,e=10){t==null&&(t=[]),this.callbacks=t,this.queueLength=e}append(t){this.callbacks.push(t)}setParams(t){for(const e of this.callbacks)e.setParams(t)}setModel(t){for(const e of this.callbacks)e.setModel(t)}async onEpochBegin(t,e){e==null&&(e={});for(const s of this.callbacks)await s.onEpochBegin(t,e)}async onEpochEnd(t,e){e==null&&(e={});for(const s of this.callbacks)await s.onEpochEnd(t,e)}async onBatchBegin(t,e){e==null&&(e={});for(const s of this.callbacks)await s.onBatchBegin(t,e)}async onBatchEnd(t,e){e==null&&(e={});for(const s of this.callbacks)await s.onBatchEnd(t,e)}async onTrainBegin(t){t==null&&(t={});for(const e of this.callbacks)await e.onTrainBegin(t)}async onTrainEnd(t){t==null&&(t={});for(const e of this.callbacks)await e.onTrainEnd(t)}}class Fp extends Ae{constructor(){super()}async onEpochBegin(t){this.seen=0,this.totals={}}async onBatchEnd(t,e){e==null&&(e={});const s=e.size==null?0:e.size;this.seen+=s;for(const i in e){const r=e[i];if(typeof r=="number")this.totals.hasOwnProperty(i)||(this.totals[i]=0),this.totals[i]=this.totals[i]+r*s;else{let o;i in this.totals?o=this.totals[i]:this.totals[i]=0;const a=m(()=>C(this.totals[i],f(r,s)));this.totals[i]=a,o!=null&&o.dispose()}}}async onEpochEnd(t,e){if(e!=null)for(const s of this.params.metrics)this.totals[s]!=null&&(typeof this.totals[s]=="number"?e[s]=this.totals[s]/this.seen:m(()=>{const i=f(_(1,this.seen),this.totals[s]);e[s]=i,this.totals[s].dispose(),Wt(e[s])}))}}class Mp extends Ae{async onTrainBegin(t){this.epoch=[],this.history={}}async onEpochEnd(t,e){e==null&&(e={}),this.epoch.push(t);for(const s in e)this.history[s]==null&&(this.history[s]=[]),this.history[s].push(e[s])}async syncData(){const t=[],e=[],s=[];for(const r in this.history){const o=this.history[r];for(let a=0;a<o.length;++a)if(typeof o[a]!="number"){const l=o[a];t.push(l.data()),e.push(r),s.push(a)}}const i=await Promise.all(t);for(let r=0;r<i.length;++r)this.history[e[r]][s[r]].dispose(),this.history[e[r]][s[r]]=i[r][0]}}class Op extends Ae{constructor(t,e){if(super(),this.currentEpoch=0,this.nowFunc=t.nowFunc,this.nextFrameFunc=t.nextFrameFunc||Gu,this.yieldEvery=e||"auto",this.yieldEvery==="auto"&&(this.yieldEvery=$p),this.yieldEvery==="never"&&t.onYield!=null)throw new Error("yieldEvery is `never` but you provided an `onYield` callback. Either change `yieldEvery` or remove the callback");rr(this.yieldEvery)&&(this.maybeWait=Cc(this.maybeWait.bind(this),this.yieldEvery,this.nowFunc)),this.trainBegin=t.onTrainBegin,this.trainEnd=t.onTrainEnd,this.epochBegin=t.onEpochBegin,this.epochEnd=t.onEpochEnd,this.batchBegin=t.onBatchBegin,this.batchEnd=t.onBatchEnd,this.yield=t.onYield}async maybeWait(t,e,s){const i=[];this.yield!=null&&(await qt(s),i.push(this.yield(t,e,s))),i.push(this.nextFrameFunc()),await Promise.all(i)}async onEpochBegin(t,e){this.currentEpoch=t,this.epochBegin!=null&&(await qt(e),await this.epochBegin(t,e))}async onEpochEnd(t,e){const s=[];this.epochEnd!=null&&(await qt(e),s.push(this.epochEnd(t,e))),this.yieldEvery==="epoch"&&s.push(this.nextFrameFunc()),await Promise.all(s)}async onBatchBegin(t,e){this.batchBegin!=null&&(await qt(e),await this.batchBegin(t,e))}async onBatchEnd(t,e){const s=[];this.batchEnd!=null&&(await qt(e),s.push(this.batchEnd(t,e))),this.yieldEvery==="batch"?s.push(this.nextFrameFunc()):rr(this.yieldEvery)&&s.push(this.maybeWait(this.currentEpoch,t,e)),await Promise.all(s)}async onTrainBegin(t){this.trainBegin!=null&&(await qt(t),await this.trainBegin(t))}async onTrainEnd(t){this.trainEnd!=null&&(await qt(t),await this.trainEnd(t))}}function po(n,t){return n==null&&(n={}),n instanceof Ae?[n]:Array.isArray(n)&&n[0]instanceof Ae?n:G(n).map(s=>new Op(s,t))}class ht{constructor(){}static registerCallbackConstructor(t,e){E(t>=0&&Number.isInteger(t),()=>`Verbosity level is expected to be an integer >= 0, but got ${t}`),ht.checkForDuplicate(e),ht.constructors[t]==null&&(ht.constructors[t]=[]),ht.constructors[t].push(e)}static checkForDuplicate(t){for(const e in ht.constructors)ht.constructors[+e].forEach(i=>{if(i===t)throw new h("Duplicate callback constructor.")})}static clear(){ht.constructors={}}static createCallbacks(t){const e=[];for(const s in ht.constructors){const i=+s;t>=i&&e.push(...ht.constructors[i])}return e.map(s=>new s)}}ht.constructors={};function fo(n,t,e,s,i,r,o,a,l){const u=new Mp,c=[new Fp,...ht.createCallbacks(t)];n!=null&&c.push(...n),c.push(u);const d=new Ep(c);return d.setParams({epochs:e,initialEpoch:s,samples:i,steps:r,batchSize:o,verbose:t,doValidation:a,metrics:l}),{callbackList:d,history:u}}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */function kt(n,t={},e=!1){return Ze(n,He.getMap().classNameMap,t,"layer",e)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */function kn(n,t){return m(()=>{n.dtype!=="float32"&&(n=T(n,"float32"));const e=O(Xe(n),t,!0),s=Vu(e.shape,X()),i=se(ze(e,s));return _(n,i)})}function fe(n,t){return m(()=>st(Xe(U(t,n)),-1))}function Bn(n,t){return m(()=>st(Ne(U(t,n)),-1))}function Le(n,t){return m(()=>{const e=U(n,t),s=gt(Ne(n),X(),Number.MAX_VALUE),i=Ne(_(e,s));return f(100,st(i,-1))})}function Rp(n,t){return m(()=>{const e=gt(t,X(),Number.MAX_VALUE),s=le(C(1,e)),i=gt(n,X(),Number.MAX_VALUE),r=le(C(1,i));return st(Xe(U(s,r)),-1)})}function _p(n,t){return m(()=>{const e=ze(0,U(1,f(n,t)));return st(Xe(e),-1)})}function Bp(n,t){return m(()=>{const e=ze(0,U(1,f(n,t)));return st(e,-1)})}function Pp(n,t){return m(()=>{const e=O(f(n,t),-1),s=Ge(f(U(1,n),t),-1);return ze(0,C(1,U(s,e)))})}function Wp(n,t){return m(()=>{const e=Math.log(2),s=U(t,n),i=U(C(s,ks(f(-2,s))),e);return st(i,-1)})}function Ue(n,t,e=!1){return m(()=>{if(e)t=Jr(t);else{const s=O(t,t.shape.length-1,!0);t=_(t,s)}return t=gt(t,X(),1-X()),ct(O(f(T(n,"float32"),le(t)),t.shape.length-1))})}function Nn(n,t,e=!1){return m(()=>{const s=T(qr(Bc(n)),"int32");t=gt(t,X(),1-X());const i=t.shape,r=I(Uu(s,i[i.length-1]),i);return Ue(r,t,e)})}function Gp(n,t){if(!Et(n.shape,t.shape))throw new h(`logits and labels must have the same shape, but got shapes ${JSON.stringify(n.shape)} and ${JSON.stringify(t.shape)}`);return m(()=>{const e=Je(t),s=ct(Ne(t));return C(U(e,f(t,n)),ju(Te(s)))})}function Pn(n,t){return m(()=>{let e;return e=gt(t,X(),1-X()),e=le(_(e,U(1,e))),st(Gp(n,e),-1)})}function Up(n,t){return m(()=>{const e=gt(n,X(),1),s=gt(t,X(),1);return O(f(n,le(_(e,s))),-1)})}function Vp(n,t){return m(()=>{const e=le(C(X(),t));return st(U(t,f(n,e)),-1)})}function Ws(n,t){return m(()=>{const e=kn(n,-1),s=kn(t,-1),i=f(e,s);return ct(O(i,-1))})}const xn={meanSquaredError:fe,meanAbsoluteError:Bn,meanAbsolutePercentageError:Le,meanSquaredLogarithmicError:Rp,squaredHinge:_p,hinge:Bp,categoricalHinge:Pp,logcosh:Wp,categoricalCrossentropy:Ue,sparseCategoricalCrossentropy:Nn,binaryCrossentropy:Pn,kullbackLeiblerDivergence:Up,poisson:Vp,cosineProximity:Ws};function Yn(n){if(typeof n=="string"){if(n in xn)return xn[n];let t=`Unknown loss ${n}`;throw n.toLowerCase().includes("softmaxcrossentropy")&&(t=`Unknown loss ${n}. Use "categoricalCrossentropy" as the string name for tf.losses.softmaxCrossEntropy`),new h(t)}else return n}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */function Gs(n,t){return m(()=>{const e=f(.5,St(t)),s=Lt(Ot(t,e),n.dtype);return st(Ft(n,s),-1)})}function Us(n,t){return m(()=>Lt(Ft(mn(n,-1),mn(t,-1)),"float32"))}function mo(n,t){return m(()=>T(O(Ce(Ft(n,1),Ft(t,1))),"float32"))}function jp(n,t){return m(()=>T(O(Ce(Ft(n,1),Ft(t,0))),"float32"))}function qp(n,t){return m(()=>T(O(Ce(Ft(n,0),Ft(t,1))),"float32"))}function go(n,t){return m(()=>{const e=mo(n,t),s=qp(n,t),i=C(e,s);return T(Gt(Ot(i,0),_(e,i),0),"float32")})}function Hp(n,t){return m(()=>{const e=mo(n,t),s=jp(n,t),i=C(e,s);return T(Gt(Ot(i,0),_(e,i),0),"float32")})}function bo(n,t){return Pn(n,t)}function yo(n,t){return n.rank===t.rank&&(n=Ns(n,[n.rank-1])),t=mn(t,-1),t.dtype!==n.dtype&&(t=T(t,n.dtype)),T(Ft(n,t),"float32")}function Kp(n,t){return m(()=>{const e=n.sub(t).square().sum(),s=n.sub(n.mean()).square().sum();return J(1).sub(e.div(s))})}const Jp=fe,Zp=fe,Yp=Bn,Xp=Bn,Qp=Le,tf=Le,Vs=Ue,ef=Ws,wo=Nn,Sn={binaryAccuracy:Gs,categoricalAccuracy:Us,precision:go,categoricalCrossentropy:Vs,sparseCategoricalCrossentropy:wo,mse:Jp,MSE:Zp,mae:Yp,MAE:Xp,mape:Qp,MAPE:tf,cosine:ef};function nf(n){if(typeof n=="string"&&n in Sn)return Sn[n];if(typeof n!="string"&&n!=null)return n;throw new h(`Unknown metric ${n}`)}function un(n){if(Tt(n!==null,`Unknown LossOrMetricFn ${n}`),typeof n=="string")return n;{let t;for(const e of Object.keys(xn))if(xn[e]===n){t=e;break}if(t!==void 0)return t;for(const e of Object.keys(Sn))if(Sn[e]===n){t=e;break}return t!==void 0?t:n.name}}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */function sf(n){const t={Adagrad:()=>be.adagrad(.01),Adadelta:()=>be.adadelta(1,.95,X()),Adam:()=>be.adam(.001,.9,.999,X()),Adamax:()=>be.adamax(.002,.9,.999,X(),0),RMSProp:()=>be.rmsprop(.001,.9,0,X()),SGD:()=>be.sgd(.01)};if(t.adagrad=t.Adagrad,t.adadelta=t.Adadelta,t.adam=t.Adam,t.adamax=t.Adamax,t.rmsprop=t.RMSProp,t.sgd=t.SGD,n in t)return t[n]();throw new h(`Unknown Optimizer ${n}`)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */const Ir=1*1024*1024;function Cr(n,t,e=!1){if(n==null||typeof n!="object"||Object.getPrototypeOf(n)!==Object.prototype||!ls(n))throw new Error("User-defined metadata is expected to be a JSON object, but is not.");if(e){const s=JSON.stringify(n);s.length>Ir&&console.warn(`User-defined metadata of model "${t}" is too large in size (length=${s.length} when serialized). It is not recommended to store such large objects in user-defined metadata. Please make sure its serialized length is <= ${Ir}.`)}}function ls(n){if(n===null)return!0;if(typeof n=="object")if(Object.getPrototypeOf(n)===Object.prototype){const t=Object.keys(n);for(const e of t)if(typeof e!="string"||!ls(n[e]))return!1;return!0}else if(Array.isArray(n)){for(const t of n)if(!ls(t))return!1;return!0}else return!1;else{const t=typeof n;return t==="string"||t==="number"||t==="boolean"}}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */function rf(n,t,e,s=console.log){const i=af(n),r=["Layer (type)","Input Shape","Output shape","Param #"];i?(t=t||90,e=e||[.32,.61,.89,1]):(t=t||115,e=e||[.24,.48,.7,.8,1]),e[e.length-1]<=1&&(e=e.map(c=>Math.floor(t*c)));let o;if(!i){r.push("Receives inputs"),o=[];for(const c in n.nodesByDepth)o.push(...n.nodesByDepth[c])}s("_".repeat(t)),An(r,e,s),s("=".repeat(t));const a=n.layers;for(let c=0;c<a.length;++c)i?lf(a[c],e,s):uf(a[c],e,o,s),s((c===a.length-1?"=":"_").repeat(t));n.checkTrainableWeightsConsistency();const l=of(n),u=bn(n.nonTrainableWeights);s(`Total params: ${l+u}`),s(`Trainable params: ${l}`),s(`Non-trainable params: ${u}`),s("_".repeat(t))}function of(n){let t;return n.collectedTrainableWeights!=null?t=bn(n.collectedTrainableWeights):t=bn(n.trainableWeights),t}function af(n){let t=!0;const e=[],s=[];for(const i in n.nodesByDepth)e.push(n.nodesByDepth[i]);for(const i of e){if(i.length>1||i.length===1&&i[0].inboundLayers.length>1){t=!1;break}s.push(...i)}if(t)for(const i of n.layers){let r=!1;for(const o of i.inboundNodes)if(s.indexOf(o)!==-1)if(r){t=!1;break}else r=!0;if(!t)break}return t}function An(n,t,e=console.log){let s="";for(let i=0;i<n.length;++i)i>0&&(s=s.slice(0,s.length-1)+" "),s+=n[i],s=s.slice(0,t[i]),s+=" ".repeat(t[i]-s.length);e(s)}function lf(n,t,e){let s,i;try{i=n.inboundNodes.map(l=>JSON.stringify(l.inputShapes)).join(",")}catch{i="multiple"}try{s=JSON.stringify(n.outputShape)}catch{s="multiple"}const r=n.name,o=n.getClassName(),a=[`${r} (${o})`,i,s,n.countParams().toString()];An(a,t,e)}function uf(n,t,e,s){let i,r;try{r=n.inboundNodes.map(d=>JSON.stringify(d.inputShapes)).join(",")}catch{r="multiple"}try{i=JSON.stringify(n.outputShape)}catch{i="multiple"}const o=[];for(const d of n.inboundNodes)if(!(e!=null&&e.length>0&&e.indexOf(d)===-1))for(let p=0;p<d.inboundLayers.length;++p){const y=d.inboundLayers[p].name,k=d.nodeIndices[p],g=d.tensorIndices[p];o.push(`${y}[${k}][${g}]`)}const a=n.name,l=n.getClassName(),u=o.length===0?"":o[0],c=[`${a} (${l})`,r,i,n.countParams().toString(),u];An(c,t,s);for(let d=1;d<o.length;++d)An(["","","","",o[d]],t,s)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */function ko(n,t,e){return(n==="inboundNodes"||n==="outputLayers"||n==="inputLayers")&&t===0&&typeof e=="string"}function Ve(n,t){if(n===null)return null;if(typeof n=="string")return re(n);if(typeof n=="number"||typeof n=="boolean")return n;if(n instanceof Array){const e=[],s=n.length;for(let i=0;i<s;++i){const r=n[i];ko(t,i,r)?e.push(r):e.push(Ve(r,t))}return e}else{const e={};for(const s of Object.keys(n)){const i=n[s];if(s==="name"&&typeof i=="string")e[s]=i;else{const r=re(s);e[r]=Ve(i,r)}}return e}}function us(n,t){if(n==null)return null;if(typeof n=="string")return Bt(n);if(typeof n=="number"||typeof n=="boolean")return n;if(n instanceof Array){const e=[],s=n.length;for(let i=0;i<s;++i){const r=n[i];ko(t,i,r)?e.push(r):e.push(us(r,t))}return e}else{const e={};for(const s of Object.keys(n)){const i=n[s],r=Bt(s);(s==="name"||s==="className")&&typeof i=="string"?e[r]=i:e[r]=us(i,s)}return e}}/** @license See the LICENSE file. */const No="4.22.0";/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */const cf=n=>{const t=Object.keys(n);if(t.length===0)return!1;const e=t[0].split("/");return!isNaN(parseInt(e[e.length-1],10))};class wt extends M{constructor(t){if(super({}),this.containerNodes=new Set,this.name=t.name,this.name==null){const b=this.getClassName().toLowerCase();this.name=zn(b)}if(this.supportsMasking=!1,this.trainable_=!0,Array.isArray(t.inputs)?this.inputs=t.inputs.slice():this.inputs=[t.inputs],Array.isArray(t.outputs)?this.outputs=t.outputs.slice():this.outputs=[t.outputs],Zt(this.inputs).length!==this.inputs.length)throw new h(`The list of inputs passed to the model is redundant. All inputs should only appear once. Found: ${this.inputs.map(b=>b.name)}`);Zt(this.outputs).length!==this.outputs.length&&console.warn(`The list of outputs passed to the model is redundant. All outputs should only appear once. Found: ${this.outputs.map(b=>b.name)}`),this.inputLayers=[],this.inputLayersNodeIndices=[],this.inputLayersTensorIndices=[],this.outputLayers=[],this.outputLayersNodeIndices=[],this.outputLayersTensorIndices=[],this.layers=[],this.internalContainerRefs=[];for(const b of this.outputs){const A=b.sourceLayer,N=b.nodeIndex,v=b.tensorIndex;this.outputLayers.push(A),this.outputLayersNodeIndices.push(N),this.outputLayersTensorIndices.push(v)}for(const b of this.inputs){const A=b.sourceLayer,N=b.nodeIndex,v=b.tensorIndex;Tt(N===0,"input layer has >1 nodes"),Tt(v===0,"input layer has >1 tensors"),this.inputLayers.push(A),this.inputLayersNodeIndices.push(N),this.inputLayersTensorIndices.push(v)}this.inputNames=[],this.outputNames=[],this.feedInputShapes=[],this.feedInputNames=[],this.feedOutputNames=[];for(let b=0;b<this.inputLayers.length;b++){const A=this.inputLayers[b];if(!(A instanceof De))throw new TypeError(`Input layers to a LayersModel must be InputLayer objects. Received inputs: ${t.inputs}. Input ${b} (0-based) originates from layer type ${A.getClassName()}.`);this.inputNames.push(A.name),this.feedInputShapes.push(A.batchInputShape),this.feedInputNames.push(A.name)}for(const b of this.outputLayers)this.outputNames.push(b.name);this.internalInputShapes=this.inputs.map(b=>b.shape),this.internalOutputShapes=this.outputs.map(b=>b.shape);const e={},s={},i={},r={},o={},a=[],l=(b,A,N,v,z,B)=>{(v==null||z==null||B==null)&&(v=b.sourceLayer,z=b.nodeIndex,B=b.tensorIndex);const L=v.inboundNodes[z];if(N.indexOf(L)!==-1)throw new mt(`The tensor ${b.name} at layer "${v.name}" is part of a cycle.`);if(A.indexOf(L)!==-1)return;this.containerNodes.add(wt.nodeKey(v,z)),v.id in o||(o[v.id]=Object.keys(o).length),N.indexOf(L)===-1&&N.push(L);const $=L.inboundLayers.length;for(let R=0;R<$;R++){const ot=L.inputTensors[R],Ut=L.inboundLayers[R],Me=L.nodeIndices[R],Oe=L.tensorIndices[R];l(ot,A,N,Ut,Me,Oe)}for(A.push(L);N.indexOf(L)>=0;)N.splice(N.indexOf(L),1);a.push(L)},u=[],c=[];for(const b of this.outputs)l(b,u,c);const d=a.slice().reverse();for(const b of d){s[b.id]=b,b.id in e||(e[b.id]=0);let A=e[b.id];const N=i[b.outboundLayer.id]==null?0:i[b.outboundLayer.id];A=Math.max(A,N),i[b.outboundLayer.id]=A,r[b.outboundLayer.id]=b.outboundLayer,e[b.id]=A;for(let v=0;v<b.inboundLayers.length;v++){const z=b.inboundLayers[v],B=b.nodeIndices[v],L=z.inboundNodes[B],$=e[L.id]==null?0:e[L.id];e[L.id]=Math.max(A+1,$),s[L.id]=L}}const p={};for(const b in e){const A=e[b];A in p||(p[A]=[]),p[A].push(s[b])}const y={};for(const b in i){const A=i[b];A in y||(y[A]=[]),y[A].push(r[b])}let k=Object.keys(y).map(b=>parseInt(b,10)).sort(on);this.layers=[];for(const b of k){const A=y[b];A.sort((N,v)=>{const z=o[N.id],B=o[v.id];return z<B?-1:z>B?1:0});for(const N of A)N instanceof wt&&this.internalContainerRefs.push(N),this.layers.push(N)}this.layersByDepth=y,k=Object.keys(p).map(b=>parseInt(b,10)).sort(on);const g=this.inputs.slice(),w=[];for(const b of k)for(const A of p[b]){const N=A.outboundLayer;if(N!=null){for(const v of A.inputTensors)if(g.indexOf(v)===-1)throw new mt(`Graph disconnected: cannot obtain value for tensor ${v} at layer "${N.name}". The following previous layers were accessed without issue: ${w}`);for(const v of A.outputTensors)g.push(v);w.push(N.name)}}this.nodesByDepth=p;const S=this.layers.map(b=>b.name);for(const b of S){const A=S.filter(N=>N===b).length;if(A!==1)throw new mt(`The name "${b}" is used ${A} times in the model. All layer names should be unique. Layer names: `+JSON.stringify(S))}this.outboundNodes=[],this.inboundNodes=[],new _n({outboundLayer:this,inboundLayers:[],nodeIndices:[],tensorIndices:[],inputTensors:this.inputs,outputTensors:this.outputs,inputMasks:this.inputs.map(b=>null),outputMasks:this.outputs.map(b=>null),inputShapes:this.inputs.map(b=>b.shape),outputShapes:this.outputs.map(b=>b.shape)}),this.built=!0,this._refCount=1}assertNotDisposed(){if(this._refCount===0)throw new Error(`Container '${this.name}' is already disposed.`)}dispose(){this.assertNotDisposed();const t={refCountAfterDispose:null,numDisposedVariables:0};if(--this._refCount===0){for(const e of this.layers)t.numDisposedVariables+=e.dispose().numDisposedVariables;for(const e of this.internalContainerRefs)t.numDisposedVariables+=e.dispose().numDisposedVariables}return t.refCountAfterDispose=this._refCount,t}get trainable(){return this.trainable_}set trainable(t){this.layers.forEach(e=>{e._trainableWeights.forEach(s=>s.trainable=t)}),this.trainable_=t}get trainableWeights(){if(this._trainableWeights.length>0)throw new h("Container instance unexpectedly contains _trainableWeights.The trainable weights of a Container are a union of the trainable weights of its consituent Layers. Its own _trainableWeights must remain an empty Array.");if(!this.trainable)return[];let t=[];for(const e of this.layers)t=t.concat(e.trainableWeights);return t}get nonTrainableWeights(){const t=[];for(const e of this.layers)t.push(...e.nonTrainableWeights);if(!this.trainable){const e=[];for(const s of this.layers)e.push(...s.trainableWeights);return e.concat(t)}return t}get weights(){return this.trainableWeights.concat(this.nonTrainableWeights)}loadWeights(t,e=!0){const s={};let i=0;const r=cf(t);r&&this.parseWeights(t);for(const a of this.layers)for(const[l,u]of a.weights.entries()){const c=r?`${u.name.split("/").slice(0,-1).join("/")+"/"}${l}`:u.originalName;if(s[c]!=null)throw new h(`Duplicate weight name: ${c}`);s[c]=u,i++}const o=[];for(const a in t){let l=a;if(s[a]==null){const u=a.split("/");l=u.slice(0,-2).concat([u[u.length-1]]).join("/")}if(s[l]!=null)o.push([s[l],t[a]]);else if(e)throw new h(`Provided weight data has no target variable: ${a}`);delete s[l]}if(e){const a=[];for(const l in s)a.push(l);if(a.length>0)throw new h(`${a.length} of ${i} weights are not set: ${a}`)}Ms(o)}parseWeights(t){for(const e in Object.keys(t)){const s=e.split("/"),i=["vars","layer_checkpoint_dependencies"],r=s.map(o=>o.startsWith("_")?o.slice(1):o).filter(o=>!i.includes(o)).join("/");r!==e&&(t[r]=t[e],delete t[e])}}updatedConfig(){const t=this.getConfig(),e={};return e.className=this.getClassName(),e.config=t,e.kerasVersion=`tfjs-layers ${No}`,e.backend="TensorFlow.js",e}toJSON(t,e=!0){const s=us(this.updatedConfig());return e?JSON.stringify(s):s}call(t,e){return m(()=>{t=G(t);const s=new Kt;for(let i=0;i<this.inputs.length;++i)s.add(this.inputs[i],t[i]);return Pe(this.outputs,s,e)})}computeMask(t,e){return m(()=>{t=G(t);let s;return e==null?s=ce(null,t.length):s=G(e),this.runInternalGraph(t,s)[1]})}computeOutputShape(t){const e=gn(t);if(e.length!==this.inputLayers.length)throw new h(`Invalid inputShape argument ${t}: model has ${this.inputLayers.length} tensor inputs.`);const s={};for(let a=0;a<e.length;a++){const l=this.inputLayers[a],u=e[a],c=l.name+"_0_0";s[c]=u}const i=Object.keys(this.nodesByDepth).map(a=>parseInt(a,10)).sort(on);if(i.length>1)for(const a of i){const l=this.nodesByDepth[a];for(const u of l){const c=u.outboundLayer;if(this.inputLayers.map(g=>g.id).indexOf(c.id)!==-1)continue;const d=[];for(let g=0;g<u.inboundLayers.length;g++){const w=u.inboundLayers[g],S=u.nodeIndices[g],b=u.tensorIndices[g],A=`${w.name}_${S}_${b}`,N=s[A];d.push(N)}const p=c.computeOutputShape(lt(d)),y=gn(p),k=c.inboundNodes.indexOf(u);for(let g=0;g<y.length;g++){const w=`${c.name}_${k}_${g}`;s[w]=y[g]}}}const r=[],o=[];for(let a=0;a<this.outputLayers.length;a++){const l=this.outputLayers[a],u=this.outputLayersNodeIndices[a],c=this.outputLayersTensorIndices[a],d=`${l.name}_${u}_${c}`;o.push(d)}for(let a=0;a<o.length;a++){const l=o[a];Tt(l in s),r.push(s[l])}return lt(r)}runInternalGraph(t,e){e==null&&(e=ce(null,t.length));const s={};for(let l=0;l<this.inputs.length;++l){const u=this.inputs[l],c=t[l],d=e[l];s[u.id]=[c,d]}const i=Object.keys(this.nodesByDepth).map(l=>parseInt(l,10)).sort(on);for(const l of i){const u=this.nodesByDepth[l];for(const c of u){const d=c.outboundLayer,p=c.inputTensors,y=c.outputTensors,k=new Array;for(const g of p)g.id in s&&k.push(s[g.id]);if(k.length===p.length){let g={},w,S,b,A;if(c.callArgs!=null&&(g=c.callArgs),k.length===1){const[N,v]=k[0];g.mask==null&&(g.mask=v),b=G(d.call(N,g)),A=G(d.computeMask(N,v)),w=[N],S=[v]}else w=k.map(N=>N[0]),S=k.map(N=>N[1]),g.mask==null&&(g.mask=S),b=G(d.call(w,g)),A=G(d.computeMask(w,S));if(d.activityRegularizer)throw new F("LayersModel invocation with concrete Tensor value(s) in the presence of activity regularizer(s) is not supported yet.");for(let N=0;N<y.length;++N){const v=y[N],z=b[N],B=A[N];s[v.id]=[z,B]}}}}const r=[],o=[],a=[];for(const l of this.outputs){Tt(l.id in s,`Could not compute output ${l.name} : ${l.id}`);const[u,c]=s[l.id];a.push(u.shape),r.push(u),o.push(c)}return[r,o,a]}buildNodeConversionMap(t){const e={};let s;for(const i of this.layers){s=i instanceof wt?1:0;for(let r=0;r<i.inboundNodes.length;r++){const o=wt.nodeKey(i,r);this.containerNodes.has(o)&&(e[o]=s,s+=1)}}return e}getLayer(t,e){if(e!=null)return this.findLayer(e);if(t==null)throw new h("Provide either a layer name or layer index");if(typeof t=="number")return this.findLayer(t);for(const s of this.layers)if(s.name===t)return s;throw new h(`No such layer: ${t}`)}findLayer(t){if(this.layers.length<=t)throw new h(`Was asked to retrieve layer at index ${t}, but model only has ${this.layers.length} layer(s).`);return this.layers[t]}calculateLosses(){return m(()=>{const t=[];for(const e of this.layers)for(let s=0;s<e.inboundNodes.length;++s){const i=wt.nodeKey(e,s);this.containerNodes.has(i)&&t.push(...e.calculateLosses())}return t})}getConfig(){const t={name:this.name},e=this.buildNodeConversionMap(this.layers),s=[];for(const o of this.layers){const a=o.getClassName(),l=o.getConfig(),u=[];for(let d=0;d<o.inboundNodes.length;d++){const p=o.inboundNodes[d],y=wt.nodeKey(o,d);let k={};if(this.containerNodes.has(y)){if(p.callArgs)try{JSON.stringify(p.callArgs),k=p.callArgs}catch{console.warn(`Layer ${o.name} was passed non-serializable keyword arguments: ${p.callArgs}. They will not be included in the serialized model (and thus will be missing at deserialization time).`),k={}}if(p.inboundLayers.length>0){const g=[];for(let w=0;w<p.inboundLayers.length;w++){const S=p.inboundLayers[w],b=p.nodeIndices[w],A=p.tensorIndices[w],N=wt.nodeKey(S,b);let v=e[N];v==null&&(v=0),g.push([S.name,v,A,k])}u.push(g)}}}const c={};c.name=o.name,c.className=a,c.config=l,c.inboundNodes=u,s.push(c)}t.layers=s;const i=[];for(let o=0;o<this.inputLayers.length;o++){const a=this.inputLayers[o],l=this.inputLayersNodeIndices[o],u=wt.nodeKey(a,l);if(!this.containerNodes.has(u))continue;let c=e[u];c==null&&(c=0);const d=this.inputLayersTensorIndices[o];i.push([a.name,c,d])}t.inputLayers=i;const r=[];for(let o=0;o<this.outputLayers.length;o++){const a=this.outputLayers[o],l=this.outputLayersNodeIndices[o],u=wt.nodeKey(a,l);if(!this.containerNodes.has(u))continue;let c=e[u];c==null&&(c=0);const d=this.outputLayersTensorIndices[o];r.push([a.name,c,d])}return t.outputLayers=r,t}static fromConfig(t,e,s={},i=!1){const r={},o={};function a(w,S){w.name in o?o[w.name].push(S):o[w.name]=[S]}function l(w,S){const b=[];let A;for(const N of S){const v=N[0],z=N[1],B=N[2];if(A=N[3]==null?{}:N[3],!(v in r)){a(w,S);return}const L=r[v];if(L.inboundNodes.length<=z){a(w,S);return}const $=L.inboundNodes[z];b.push($.outputTensors[B])}b.length>0&&w.apply(lt(b),A)}function u(w){const S=w.name,b=kt(w,e.customObjects!=null?e.customObjects:{});b.setFastWeightInitDuringBuild(i),r[S]=b,w.inboundNodes.forEach(N=>{if(!(N instanceof Array))throw new h(`Corrupted configuration, expected array for nodeData: ${N}`);a(b,N)})}const c=e.name,d=e.layers;for(const w of d)u(w);for(;!Ic(o);)for(const w of d){const S=r[w.name];if(S.name in o){const b=o[S.name];delete o[S.name];for(const A of b)l(S,A)}}const p=[],y=[],k=e.inputLayers;for(const w of k){const S=w[0],b=w[1],A=w[2];Tt(S in r);const v=r[S].inboundNodes[b].outputTensors;p.push(v[A])}const g=e.outputLayers;for(const w of g){const S=w[0],b=w[1],A=w[2];Tt(S in r);const v=r[S].inboundNodes[b].outputTensors;y.push(v[A])}return new t({inputs:p,outputs:y,name:c})}get stateful(){if(this._stateful)throw new h("Container instance unexpectedly has _stateful = true. The statefulness of a Container is determined by the Layers it contains. Its _stateful property must remain the default false.");for(const t of this.layers)if(t.stateful)return!0;return!1}resetStates(){m(()=>{this.layers.forEach(t=>{t.stateful&&t.resetStates()})})}}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */function hf(n,t,e){const s=t.length;if(n==null||Array.isArray(n)&&n.length===0)return t.map(i=>null);if(s===1)return Array.isArray(n)&&n.length===1?n:typeof n=="object"&&t[0]in n?[n[t[0]]]:[n];if(Array.isArray(n)){if(n.length!==s)throw new Error(`Provided ${e} is an array of ${n.length} element(s), but the model has ${s} outputs. Make sure a set of weights is provided for each model output.`);return n}else if(typeof n=="object"&&Object.keys(n).length>0&&typeof n[Object.keys(n)[0]]=="object"){const i=[];return t.forEach(r=>{r in n?i.push(n[r]):i.push(null)}),i}else throw new Error(`The model has multiple (${s}) outputs, so ${e} must be either an array with ${s} elements or an object with ${t} keys. Provided ${e} not understood: ${JSON.stringify(n)}`)}function xo(n,t){return hf(n,t,"classWeight")}async function So(n,t,e,s){if(e!=null){const i=m(()=>{if(n.shape.length===1)return qu(n);if(n.shape.length===2){if(n.shape[1]>1)return mn(n,1);if(n.shape[1]===1)return I(n,[n.shape[0]]);throw new Error(`Encountered unexpected last-dimension size (${n.shape[1]}) during handling of class weights. The size is expected to be >= 1.`)}else throw new Error(`Unexpected rank of target (y) tensor (${n.rank}) during handling of class weights. The rank is expected to be 1 or 2.`)}),r=Array.from(await i.data());V(i);const o=[];return r.forEach(a=>{if(e[a]==null)throw new Error(`classWeight must contain all classes in the training data. The class ${a} exists in the data but not in classWeight`);o.push(e[a])}),dn(o,"float32")}else return null}function df(n,t){return f(n,t)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */const pf=32;function Ao(n,t){let e,s;const i=t;e=i.xs,s=i.ys,E(e!=null&&s!=null,()=>`A Dataset iterator for fitDataset() is expected to generate objects of the form \`{xs: xVal, ys: yVal}\`, where the two values may be \`tf.Tensor\`, an array of Tensors, or a map of string to Tensor.  The provided Dataset instead generates ${t}`);const r=Tr("input",n.inputNames,e),o=Tr("output",n.outputNames,s),a=r[0].shape[0];E(r.length===n.inputs.length,()=>`LayersModel has ${n.inputs.length} inputs, but the dataset provides ${r.length} inputs.  (Expected input keys: ${JSON.stringify(n.inputNames)})`),E(o.length===n.outputs.length,()=>`LayersModel has ${n.outputs.length} outputs, but the dataset provides ${o.length} outputs.  (Expected output keys: ${JSON.stringify(n.outputNames)})`);for(let l=0;l<r.length;l++)E(r[l].shape[0]===a,()=>`Batch size mismatch: input ${n.inputNames[l]} has ${r[l].shape[0]}; expected  ${a} based on input ${n.inputNames[0]}.`);for(let l=0;l<o.length;l++)E(o[l].shape[0]===a,()=>`Batch size mismatch: output ${n.outputNames[l]} has ${o[l].shape[0]}; expected  ${a} based on input ${n.inputNames[0]}.`);return{xs:r,ys:o}}function Tr(n,t,e){if(e instanceof xe)return[e];if(Array.isArray(e))return E(e.length===t.length,()=>`Received an array of ${e.length} Tensors, but expected ${t.length} to match the ${n} keys ${t}.`),e;{const s=[];for(const i of t){if(e[i]==null)throw new h(`The feature data generated by the dataset lacks the required ${n} key '${i}'.`);s.push(e[i])}return s}}function ff(n){if(n.length===3)throw new F("Validation with sample weights is not implemented yet.");return{xs:n[0],ys:n[1]}}async function mf(n,t,e){const s=e.batchesPerEpoch!=null;if(E(n.optimizer!=null,()=>"You must compile a model before training/testing. Use LayersModel.compile(modelCompileConfig)."),E(e!=null,()=>"For fitDataset(), the 2nd argument (config) is required, but it is not provided in this call."),E(e.epochs!=null&&e.epochs>0&&Number.isInteger(e.epochs),()=>`For fitDataset(), config.epochs is expected to be a positive integer, but got ${e.epochs}`),E(!s||e.batchesPerEpoch>0&&Number.isInteger(e.batchesPerEpoch),()=>`For fitDataset(), config.batchesPerEpoch is expected to be a positive integer if specified, but got ${e.batchesPerEpoch}`),E(e.validationSplit==null,()=>"`validationSplit` is not supported by `fitDataset()`. Use validationData instead."),n.isTraining)throw new Error("Cannot start training because another fit() call is ongoing.");n.isTraining=!0;try{const i=e.validationData!=null;let r,o;if(i)if(zr(e.validationData))E(e.validationBatches==null||e.validationBatches>0&&Number.isInteger(e.validationBatches),()=>`For fitDataset() with dataset-based validation, config.validationBatches is expected not to be provided, or to be a positive integer, but got ${e.validationBatches}`);else{const w=ff(e.validationData);r=w.xs,o=w.ys}const a=n.makeTrainFunction(),l=n.getDedupedMetricsNames();let u;i?u=l.slice().concat(l.map(w=>"val_"+w)):u=l.slice();const c=po(e.callbacks,e.yieldEvery),d=e.verbose==null?1:e.verbose,{callbackList:p,history:y}=fo(c,d,e.epochs,null,null,gf(t,e),null,i,u);p.setModel(n),n.history=y,await p.onTrainBegin(),n.stopTraining_=!1;let k=e.initialEpoch==null?0:e.initialEpoch,g=await t.iterator();for(;k<e.epochs;){const w={};await p.onEpochBegin(k);let S=0,b=0;for(s||(g=await t.iterator());!s||S<e.batchesPerEpoch;){const A=await g.next();if(s&&A.done){console.warn(`You provided \`batchesPerEpoch\` as ${e.batchesPerEpoch}, but your dataset iterator ran out of data after ${S} batches; interrupting training. Make sure that your dataset can generate at least \`batchesPerEpoch * epochs\` batches (in this case, ${e.batchesPerEpoch*e.epochs} batches). You may need to use the repeat() function when building your dataset.`);break}if(A.value!=null){const{xs:N,ys:v}=Ao(n,A.value),z={};z.batch=b,z.size=N[0].shape[0],await p.onBatchBegin(b,z);const B=[];if(e.classWeight!=null){const R=xo(e.classWeight,n.outputNames);for(let ot=0;ot<R.length;++ot)B.push(await So(v[ot],null,R[ot]))}const L=N.concat(v).concat(B),$=a(L);V(L);for(let R=0;R<l.length;++R){const ot=l[R],Ut=$[R];z[ot]=Ut,Wt(Ut)}await p.onBatchEnd(b,z),ho(z),b++,S++}if(s?S>=e.batchesPerEpoch:A.done){if(i){let N;zr(e.validationData)?N=G(await n.evaluateDataset(e.validationData,{batches:e.validationBatches})):N=G(n.evaluate(r,o,{batchSize:e.validationBatchSize==null?pf:e.validationBatchSize,verbose:0}));for(let v=0;v<n.metricsNames.length;++v)w[`val_${n.metricsNames[v]}`]=N[v]}break}if(n.stopTraining_)break}if(await p.onEpochEnd(k,w),k++,n.stopTraining_)break}return await p.onTrainEnd(),await n.history.syncData(),n.history}finally{n.isTraining=!1}}function gf(n,t){let e=null;return t.batchesPerEpoch!=null?e=t.batchesPerEpoch:Number.isFinite(n.size)&&(e=n.size),e}function zr(n){return typeof n.iterator=="function"}function bf(n){return typeof n.next=="function"}async function yf(n,t,e){e=e||{};const s=e.batches!=null,i=n.testFunction;let r=[];if(e.verbose>0)throw new F("Verbose mode is not implemented yet.");E(!s||e.batches>0&&Number.isInteger(e.batches),()=>`Test loop expects \`batches\` to be a positive integer, but received ${JSON.stringify(e.batches)}`);const o=bf(t)?t:await t.iterator();let a=0,l=0;for(;!s||l<e.batches;){const u=await o.next();if(r=m(()=>{if(u.value){const{xs:c,ys:d}=Ao(n,u.value),p=c.concat(d),y=m(()=>i(p));if(V(p),l===0)for(let g=0;g<y.length;++g)r.push(J(0));const k=p[0].shape[0];for(let g=0;g<y.length;++g){const w=y[g],S=r[g];r[g]=m(()=>C(r[g],f(k,w))),l>0&&V(S)}V(y),a+=k,++l}return r}),u.done){s&&console.warn(`Your dataset iterator ran out of data during evaluateDataset(). Interrupting evalution. Make sure that your dataset can generate at least \`batches\` batches (in this case, ${e.batches} batches). You may need to use the repeat() function when building your dataset.`);break}}for(let u=0;u<r.length;++u){const c=r[u];r[u]=_(r[u],a),V(c)}return lt(r)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */function Xn(n){E(n>0&&Number.isInteger(n),()=>`batchSize is required to be a positive integer, but got ${n}`)}function _e(n,t,e){return n==null?[null]:Array.isArray(n)?n.map(s=>ae(s,t,e-t)):ae(n,t,e-t)}function cs(n,t){return m(()=>n==null?null:Array.isArray(n)?n.map(e=>cs(e,t)):ro(n,t.dtype==="int32"?t:T(t,"int32")))}function Qn(n,t){const e=[];let s=0,i=null;for(;s<n;)i=s+t,i>=n&&(i=n),e.push([s,i]),s=i;return e}function vo(n){const t=[];n instanceof xe&&(n=[n]);for(let e=0;e<n.length;++e){const s=n[e];if(s.rank===1)t.push(Ye(s,1));else{if(s.rank===0)throw new Error("Expected tensor to be at least 1D, but received a 0D tensor (scalar).");t.push(s)}}return t}function yt(n,t){if(n==null)return;const e=[];if(t instanceof xe)e.push(t.id);else if(Array.isArray(t))t.forEach(i=>e.push(i.id));else if(t!=null)for(const i in t){const r=t[i];e.push(r.id)}const s=[];if(n instanceof xe)e.indexOf(n.id)===-1&&s.push(n);else if(Array.isArray(n))n.forEach(i=>{e.indexOf(i.id)===-1&&s.push(i)});else if(n!=null)for(const i in n){const r=n[i];e.indexOf(r.id)===-1&&s.push(r)}s.forEach(i=>{i.isDisposed||i.dispose()})}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */function wf(n){return n instanceof xe}function hs(n){return Array.isArray(n)}function Dr(n){return!wf(n)&&!hs(n)}function Lr(n,t,e,s=!0,i=""){if(t==null||t.length===0){if(n!=null){let o=!1;if(hs(n)&&n.length>0)o=!0;else if(Dr(n)){for(const a in n)if(n.hasOwnProperty(a)){o=!0;break}}else o=!0;if(o)throw new h(`Error when checking model ${i} expected no data, but got ${n}`)}return[]}if(n==null)return t.map(o=>null);let r;if(Dr(n)){n=n,r=[];for(const o of t){if(n[o]==null)throw new h(`No data provided for "${o}". Need data for each key in: ${t}`);r.push(n[o])}}else if(hs(n)){if(n=n,n.length!==t.length)throw new h(`Error when checking model ${i}: the Array of Tensors that you are passing to your model is not the size the model expected. Expected to see ${t.length} Tensor(s), but instead got the following list of Tensor(s): ${n}`);r=n}else{if(n=n,t.length>1)throw new h(`The model ${i} expects ${t.length} Tensor(s), but only received one Tensor. Found: Tensor with shape ${n.shape}`);r=[n]}if(r=vo(r),e!=null)for(let o=0;o<t.length;++o){if(e[o]==null)continue;const a=r[o];if(a.shape.length!==e[o].length)throw new h(`Error when checking ${i}: expected ${t[o]} to have ${e[o].length} dimension(s). but got array with shape ${a.shape}`);for(let l=0;l<e[o].length;++l){if(l===0&&!s)continue;const u=a.shape[l],c=e[o][l];if(c!=null&&c>=0&&u!==c)throw new h(`${i} expected a batch of elements where each example has shape [${e[o].slice(1,e[o].length)}] (i.e.,tensor shape [*,${e[o].slice(1,e[o].length)}]) but the ${i} received an input with ${a.shape[0]} examples, each with shape [${a.shape.slice(1,a.shape.length)}] (tensor shape [${a.shape}])`)}}return r}function kf(n,t,e){const s=Zt(n.map(r=>r.shape[0]));s.sort();const i=Zt(t.map(r=>r.shape[0]));if(i.sort(),s.length>1)throw new h(`All input Tensors (x) should have the same number of samples. Got array shapes: ${JSON.stringify(n.map(r=>r.shape))}`);if(i.length>1)throw new h(`All target Tensors (y) should have the same number of samples. Got array shapes: ${JSON.stringify(t.map(r=>r.shape))}`);if(s.length>0&&i.length>0&&!Et(s,i))throw new h(`Input Tensors should have the same number of samples as target Tensors. Found ${s[0]} input sample(s) and ${i[0]} target sample(s).`)}function Nf(n,t,e){const s=[fe,Pn,Ue];for(let i=0;i<n.length;++i){const r=n[i],o=t[i],a=e[i];if(o!=null){if(o===Ue&&r.shape[r.shape.length-1]===1)throw new h(`You are passing a target array of shape ${r.shape} while using a loss 'categorical_crossentropy'. 'categorical_crossentropy'expects targets to be binary matrices (1s and 0s) of shape [samples, classes].`);if(s.indexOf(o)!==-1){const l=r.shape.slice(1),u=a.slice(1);for(let c=0;c<l.length;++c){const d=l[c],p=u[c];if(p!=null&&d!==p)throw new h(`A target Tensor with shape ${r.shape} was passed for an output of shape ${a}, while using a loss function that expects targets to have the same shape as the output.`)}}}}}function $r(n,t,e,s=!0,i=""){let r;if(Array.isArray(n)){if(n.length!==t.length)throw new h(`Error when checking model ${i}: the Array of Tensors that you are passing to your model is not the size the the model expected. Expected to see ${t.length} Tensor(s), but instead got ${n.length} Tensors(s).`);r=n}else{if(t.length>1)throw new h(`The model expects ${t.length} ${i} Tensors, but only received one Tensor. Found: array with shape ${JSON.stringify(n.shape)}.`);r=[n]}if(e!=null)for(let o=0;o<t.length;++o){if(e[o]==null)continue;const a=r[o];if(a.shape.length!==e[o].length)throw new h(`Error when checking ${i}: expected ${t[o]} to have ${e[o].length} dimension(s), but got array with shape ${JSON.stringify(a.shape)}`);for(let l=0;l<e[o].length;++l){if(l===0&&!s)continue;const u=a.shape[l],c=e[o][l];if(c!=null&&c!==u)throw new h(`Error when checking ${i}: expected ${t[o]} to have shape ${JSON.stringify(e[o])} but got array with shape ${JSON.stringify(a.shape)}.`)}}}function xf(n,t){if(n==null||Array.isArray(n)&&n.length===0)return t.map(s=>[]);let e;if(typeof n=="string"||typeof n=="function")e=[n];else if(Array.isArray(n)||typeof n=="object")e=n;else throw new TypeError(`Type of metrics argument not understood. Expected an string,function, Array, or Object, found: ${n}`);if(Array.isArray(e))return t.map(s=>e);{const s=[];for(const i of t){let r=e.hasOwnProperty(i)?e[i]:[];Array.isArray(r)||(r=[r]),s.push(r)}return s}}const Sf="layers-model";class Xt extends wt{constructor(t){super(t),this.isTraining=!1}summary(t,e,s=console.log){if(!this.built)throw new h("This model has never been called, thus its weights have not been created yet. So no summary can be displayed. Build the model first (e.g., by calling it on some test data).");rf(this,t,e,s)}compile(t){if(t.loss==null&&(t.loss=[]),this.loss=t.loss,typeof t.optimizer=="string")this.optimizer_=sf(t.optimizer),this.isOptimizerOwned=!0;else{if(!(t.optimizer instanceof Hu))throw new h("User-defined optimizer must be an instance of tf.Optimizer.");this.optimizer_=t.optimizer,this.isOptimizerOwned=!1}let e=[];if(!Array.isArray(t.loss)&&typeof t.loss!="string"&&typeof t.loss!="function"){t.loss=t.loss;for(const o in t.loss)if(this.outputNames.indexOf(o)===-1)throw new h(`Unknown entry in loss dictionary: "${o}". Only expected the following keys: ${this.outputNames}`);for(const o of this.outputNames)t.loss[o]==null&&console.warn(`Output "${o}" is missing from loss dictionary. We assume this was done on purpose, and we will not be expecting data to be passed to ${o} during training`),e.push(Yn(t.loss[o]))}else if(Array.isArray(t.loss)){if(t.loss.length!==this.outputs.length)throw new h(`When passing an Array as loss, it should have one entry per model output. The model has ${this.outputs.length} output(s), but you passed loss=${t.loss}.`);e=t.loss.map(a=>Yn(a))}else{const o=Yn(t.loss);this.outputs.forEach(a=>{e.push(o)})}this.lossFunctions=e,this.feedOutputNames=[],this.feedOutputShapes=[],this.feedLossFns=[];for(let o=0;o<this.outputs.length;++o){const a=this.internalOutputShapes[o],l=this.outputNames[o];this.feedOutputNames.push(l),this.feedOutputShapes.push(a),this.feedLossFns.push(this.lossFunctions[o])}const s=[];this.metrics=t.metrics,this.metricsNames=["loss"],this.metricsTensors=[],oe("loss",()=>{for(let o=0;o<this.outputs.length;++o){if(s.indexOf(o)!==-1)continue;const a=this.lossFunctions[o];this.outputs.length>1&&(this.metricsTensors.push([a,o]),this.metricsNames.push(this.outputNames[o]+"_loss"))}});const i=xf(t.metrics,this.outputNames),r=(o,a,l)=>{this.outputNames.length>1&&(a=this.outputNames[o]+"_"+a),this.metricsNames.push(a),this.metricsTensors.push([l,o])};oe("metric",()=>{for(let o=0;o<this.outputs.length;++o){if(s.indexOf(o)!==-1)continue;const a=i[o];(u=>{const c="";let d,p,y;for(const k of u){if(typeof k=="string"&&["accuracy","acc","crossentropy","ce"].indexOf(k)!==-1){const w=this.internalOutputShapes[o];w[w.length-1]===1||this.lossFunctions[o]===Pn?["accuracy","acc"].indexOf(k)!==-1?p=Gs:["crossentropy","ce"].indexOf(k)!==-1&&(p=bo):this.lossFunctions[o]===Nn?["accuracy","acc"].indexOf(k)!==-1?p=yo:["crossentropy","ce"].indexOf(k)!==-1&&(p=wo):["accuracy","acc"].indexOf(k)!==-1?p=Us:["crossentropy","ce"].indexOf(k)!==-1&&(p=Vs);let S;["accuracy","acc"].indexOf(k)!==-1?S="acc":["crossentropy","ce"].indexOf(k)!==-1&&(S="ce"),y=p,d=c+S}else y=nf(k),d=c+un(k);let g;oe(d,()=>{g=y}),r(o,d,g)}})(a)}}),this.collectedTrainableWeights=this.trainableWeights}checkTrainableWeightsConsistency(){this.collectedTrainableWeights!=null&&this.trainableWeights.length!==this.collectedTrainableWeights.length&&console.warn("Discrepancy between trainableweights and collected trainable weights. Did you set `model.trainable` without calling `model.compile()` afterwards?")}evaluate(t,e,s={}){const i=s.batchSize==null?32:s.batchSize;Xn(i);const o=this.standardizeUserDataXY(t,e,!0,i);try{const a=o[0].concat(o[1]);this.makeTestFunction();const l=this.testFunction,u=this.testLoop(l,a,i,s.verbose,s.steps);return lt(u)}finally{yt(o[0],t),yt(o[1],e)}}async evaluateDataset(t,e){return this.makeTestFunction(),yf(this,t,e)}checkNumSamples(t,e,s,i="steps"){let r;if(s!=null){if(r=null,e!=null)throw new h(`If ${i} is set, batchSize must be null or undefined.Got batchSize = ${e}`)}else if(t!=null)Array.isArray(t)?r=t[0].shape[0]:r=t.shape[0];else throw new h(`Either the input data should have a defined shape, or ${i} shoud be specified.`);return r}execute(t,e){if(Array.isArray(e)&&e.length===0)throw new h("`outputs` is an empty Array, which is not allowed.");const s=Array.isArray(e),i=s?e:[e],r=this.retrieveSymbolicTensors(i),o=new Kt;if(t instanceof xe&&(t=[t]),Array.isArray(t)){if(t.length!==this.inputs.length)throw new h(`The number of inputs provided (${t.length}) does not match the number of inputs of this model (${this.inputs.length}).`);for(let l=0;l<this.inputs.length;++l)o.add(this.inputs[l],t[l])}else for(const l of this.inputs){const u=t[l.name];if(u==null)throw new h(`No value is provided for the model's input ${l.name}`);o.add(l,u)}const a=Pe(r,o);return s?a:a[0]}retrieveSymbolicTensors(t){const e=ce(null,t.length);let s=t.length;for(const i of this.layers){const r=Array.isArray(i.output)?i.output:[i.output],o=r.map(a=>a.name);for(let a=0;a<t.length;++a){const l=o.indexOf(t[a]);if(l!==-1&&(e[a]=r[l],s--),s===0)break}if(s===0)break}if(s>0){const i=[];throw e.forEach((r,o)=>{r==null&&i.push(t[o])}),new h(`Cannot find SymbolicTensors for output name(s): ${JSON.stringify(i)}`)}return e}predictLoop(t,e=32,s=!1){return m(()=>{const i=this.checkNumSamples(t);if(s)throw new F("Verbose predictLoop() is not implemented yet.");const r=Qn(i,e),o=this.outputs.map(a=>[]);for(let a=0;a<r.length;++a)m(()=>{const u=r[a][0],c=r[a][1],d=_e(t,u,c),p=[];if(Array.isArray(d))for(let k=0;k<d.length;++k)p.push({key:this.inputs[k],value:d[k]});else p.push({key:this.inputs[0],value:d});const y=new Kt(p);return Pe(this.outputs,y)}).forEach((u,c)=>o[c].push(u));return lt(o.map(a=>vn(a,0)))})}predict(t,e={}){const s=vo(t);$r(s,this.inputNames,this.feedInputShapes,!1);try{const i=e.batchSize==null?32:e.batchSize;return Xn(i),this.predictLoop(s,i)}finally{yt(s,t)}}predictOnBatch(t){$r(t,this.inputNames,this.feedInputShapes,!0);const e=(Array.isArray(t)?t[0]:t).shape[0];return this.predictLoop(t,e)}standardizeUserDataXY(t,e,s=!0,i){if(this.optimizer_==null)throw new mt("You must compile a model before training/testing. Use LayersModel.compile(modelCompileArgs).");const r=[];for(let o=0;o<this.feedOutputShapes.length;++o){const a=this.feedOutputShapes[o];this.feedLossFns[o]===Nn?r.push(a.slice(0,a.length-1).concat([1])):r.push(a)}if(t=Lr(t,this.feedInputNames,this.feedInputShapes,!1,"input"),e=Lr(e,this.feedOutputNames,r,!1,"target"),kf(t,e),Nf(e,this.feedLossFns,this.feedOutputShapes),this.stateful&&i!=null&&i>0&&t[0].shape[0]%i!==0)throw new h(`In a stateful network, you should only pass inputs with a number of samples that is divisible by the batch size ${i}. Found: ${t[0].shape[0]} sample(s).`);return[t,e]}async standardizeUserData(t,e,s,i,r=!0,o){const[a,l]=this.standardizeUserDataXY(t,e,r,o);if(s!=null)throw new Error("sample weight is not supported yet.");let u=null;if(i!=null){const c=xo(i,this.outputNames);u=[];for(let d=0;d<c.length;++d)u.push(await So(l[d],null,c[d]))}return[a,l,u]}testLoop(t,e,s,i=0,r){return m(()=>{const o=this.checkNumSamples(e,s,r,"steps"),a=[];if(i>0)throw new F("Verbose mode is not implemented yet.");if(r!=null)throw new F("steps mode in testLoop() is not implemented yet");{const l=Qn(o,s),u=dn(At(0,o));for(let c=0;c<l.length;++c){const d=l[c][0],p=l[c][1],y=ae(u,d,p-d),k=cs(e,y),g=t(k);if(c===0)for(let w=0;w<g.length;++w)a.push(J(0));for(let w=0;w<g.length;++w){const S=g[w];a[w]=C(a[w],f(p-d,S))}}for(let c=0;c<a.length;++c)a[c]=_(a[c],o)}return a})}getDedupedMetricsNames(){const t=this.metricsNames,e=[];for(let s=0;s<t.length;++s){const i=t[s];let r=i;if(cr(t,i)>1){const o=cr(t.slice(0,s),i);r+=`_${o}`}e.push(r)}return e}makeTrainFunction(){return t=>{const e=[],s=t.slice(0,this.inputs.length),i=t.slice(this.inputs.length,this.inputs.length+this.outputs.length),r=t.slice(this.inputs.length+this.outputs.length,this.inputs.length+this.outputs.length*2),o=[],a=()=>{const d=[];for(let g=0;g<this.inputs.length;++g)d.push({key:this.inputs[g],value:s[g]});const p=new Kt(d),y=Pe(this.outputs,p,{training:!0});let k;for(let g=0;g<this.lossFunctions.length;++g){const w=this.lossFunctions[g];let S=w(i[g],y[g]);r[g]!=null&&(S=df(S,r[g]));const b=st(S);e.push(b),g===0?k=S:k=C(k,S)}for(let g=0;g<this.metricsTensors.length;++g){let w;if(this.outputs.length>1&&g<this.outputs.length)w=e[g];else{const S=this.metricsTensors[g][0],b=this.metricsTensors[g][1];w=st(S(i[b],y[b]))}Wt(w),o.push(w)}return k=st(k),this.calculateLosses().forEach(g=>{k=C(k,g)}),k},l=this.collectedTrainableWeights.map(d=>d.read());return[this.optimizer_.minimize(a,!0,l)].concat(o)}}makeTestFunction(){this.testFunction=t=>m(()=>{const e=[];let s;const i=t.slice(0,this.inputs.length),r=t.slice(this.inputs.length,this.inputs.length+this.outputs.length),o=[];for(let u=0;u<this.inputs.length;++u)o.push({key:this.inputs[u],value:i[u]});const a=new Kt(o),l=Pe(this.outputs,a);for(let u=0;u<this.lossFunctions.length;++u){const c=this.lossFunctions[u],d=st(c(r[u],l[u]));u===0?s=d:s=C(s,d),e.push(s)}for(let u=0;u<this.metricsTensors.length;++u){const c=this.metricsTensors[u][0],d=this.metricsTensors[u][1],p=st(c(r[d],l[d]));e.push(p)}return e})}async fit(t,e,s={}){if(this.isTraining)throw new Error("Cannot start training because another fit() call is ongoing.");this.isTraining=!0;let i,r,o,a,l,u,c,d,p;try{const y=s.batchSize==null?32:s.batchSize;Xn(y);const g=await this.standardizeUserData(t,e,s.sampleWeight,s.classWeight,!1,y);i=g[0],r=g[1],p=g[2];let w=!1,S;if(s.validationData!=null&&s.validationData.length>0){if(w=!0,s.validationData.length===2)l=s.validationData[0],u=s.validationData[1];else throw s.validationData.length===3?new F("validationData including sample weights is not supported yet."):new h(`When passing validation data, it must contain 2 (valX, valY) or 3 (valX, valY, valSampleWeight) items; ${s.validationData} is invalid.`);const R=await this.standardizeUserData(l,u,null,null,!0,y);c=R[0],d=R[1],S=c.concat(d)}else if(s.validationSplit!=null&&s.validationSplit>0&&s.validationSplit<1){w=!0;const $=Math.floor(i[0].shape[0]*(1-s.validationSplit)),R=i[0].shape[0];c=_e(i,$,R),o=i,i=_e(i,0,$),d=_e(r,$,R),a=r,r=_e(r,0,$),S=c.concat(d)}else s.validationSteps!=null&&(w=!0);const b=i.concat(r).concat(p);this.checkTrainableWeightsConsistency();const A=this.makeTrainFunction(),N=this.getDedupedMetricsNames();let v,z;w?(this.makeTestFunction(),v=this.testFunction,z=N.slice().concat(N.map($=>"val_"+$))):(v=null,S=[],z=N.slice());const B=po(s.callbacks,s.yieldEvery);return await this.fitLoop(A,b,N,y,s.epochs,s.verbose,B,v,S,s.shuffle,z,s.initialEpoch,null,null)}finally{this.isTraining=!1,yt(i,t),yt(r,e),yt(o,t),yt(a,e),yt(c,l),yt(d,u),p!=null&&V(p)}}async fitLoop(t,e,s,i,r,o,a,l,u,c,d,p,y,k){i==null&&(i=32),r==null&&(r=1),c==null&&(c=!0),p==null&&(p=0);let g=!1;if(l!=null&&u!=null&&(g=!0),k!=null&&(g=!0,y==null))throw new h("Can only use `validationSteps` when doing step-wise training, i.e., `stepsPerEpoch` must be set.");const w=this.checkNumSamples(e,i,y,"steps_per_epoch");let S;w!=null&&(S=At(0,w)),o==null&&(o=1);const{callbackList:b,history:A}=fo(a,o,r,p,w,y,i,g,d);b.setModel(this),this.history=A,await b.onTrainBegin(),this.stopTraining_=!1;for(let N=p;N<r;++N){await b.onEpochBegin(N);const v={};if(y!=null)throw new F("stepsPerEpoch mode is not implemented yet.");{if(c==="batch")throw new F("batch shuffling is not implemneted yet");c&&Ku(S);const z=dn(S),B=Qn(w,i);for(let L=0;L<B.length;++L){const $={};if(await b.onBatchBegin(L,$),m(()=>{const R=B[L][0],ot=B[L][1],Ut=ae(z,R,ot-R);$.batch=L,$.size=ot-R;const Me=cs(e,Ut),Oe=t(Me);for(let Vt=0;Vt<s.length;++Vt){const jt=s[Vt],ge=Oe[Vt];$[jt]=ge,Wt(ge)}if(L===B.length-1&&g){const Vt=this.testLoop(l,u,i);for(let jt=0;jt<s.length;++jt){const ge=s[jt],Re=Vt[jt];Wt(Re),v["val_"+ge]=Re}}}),await b.onBatchEnd(L,$),ho($),this.stopTraining_)break}z.dispose()}if(await b.onEpochEnd(N,v),this.stopTraining_)break}return await b.onTrainEnd(),await this.history.syncData(),this.history}async fitDataset(t,e){return mf(this,t,e)}async trainOnBatch(t,e){const s=await this.standardizeUserData(t,e),i=s[0],r=s[1],a=this.makeTrainFunction()(i.concat(r)),l=[];for(const u of a){const c=await u.data();l.push(c[0])}return V(a),yt(s[0],t),yt(s[1],e),lt(l)}getNamedWeights(t){const e=[],s=t!=null&&t.trainableOnly,i=s?this.trainableWeights:this.weights,r=this.getWeights(s);for(let o=0;o<i.length;++o)s&&!i[o].trainable||e.push({name:i[o].originalName,tensor:r[o]});return e}set stopTraining(t){this.stopTraining_=t}get stopTraining(){return this.stopTraining_}get optimizer(){return this.optimizer_}set optimizer(t){this.optimizer_!==t&&(this.optimizer_=t,this.isOptimizerOwned=!1)}dispose(){const t=super.dispose();if(t.refCountAfterDispose===0&&this.optimizer!=null&&this.isOptimizerOwned){const e=or().numTensors;this.optimizer_.dispose(),t.numDisposedVariables+=e-or().numTensors}return t}getLossIdentifiers(){let t;if(typeof this.loss=="string")t=Bt(this.loss);else if(Array.isArray(this.loss)){for(const e of this.loss)if(typeof e!="string")throw new Error("Serialization of non-string loss is not supported.");t=this.loss.map(e=>Bt(e))}else{const e=Object.keys(this.loss);t={};const s=this.loss;for(const i of e)if(typeof s[i]=="string")t[i]=Bt(s[i]);else throw new Error("Serialization of non-string loss is not supported.")}return t}getMetricIdentifiers(){if(typeof this.metrics=="string"||typeof this.metrics=="function")return[Bt(un(this.metrics))];if(Array.isArray(this.metrics))return this.metrics.map(t=>Bt(un(t)));{const t={};for(const e in this.metrics)t[e]=Bt(un(this.metrics[e]));return t}}getTrainingConfig(){return{loss:this.getLossIdentifiers(),metrics:this.getMetricIdentifiers(),optimizer_config:{class_name:this.optimizer.getClassName(),config:this.optimizer.getConfig()}}}loadTrainingConfig(t){if(t.weighted_metrics!=null)throw new Error("Loading weight_metrics is not supported yet.");if(t.loss_weights!=null)throw new Error("Loading loss_weights is not supported yet.");if(t.sample_weight_mode!=null)throw new Error("Loading sample_weight_mode is not supported yet.");const e=Ve(t.optimizer_config),s=kt(e);let i;if(typeof t.loss=="string")i=re(t.loss);else if(Array.isArray(t.loss))i=t.loss.map(o=>re(o));else if(t.loss!=null){i={};for(const o in t.loss)i[o]=re(t.loss[o])}let r;if(Array.isArray(t.metrics))r=t.metrics.map(o=>re(o));else if(t.metrics!=null){r={};for(const o in t.metrics)r[o]=re(t.metrics[o])}this.compile({loss:i,metrics:r,optimizer:s})}async save(t,e){if(typeof t=="string"){const u=Ju(t);if(u.length===0)throw new h(`Cannot find any save handlers for URL '${t}'`);if(u.length>1)throw new h(`Found more than one (${u.length}) save handlers for URL '${t}'`);t=u[0]}if(t.save==null)throw new h("LayersModel.save() cannot proceed because the IOHandler provided does not have the `save` attribute defined.");const s=await ar(this.getNamedWeights(e)),a={modelTopology:this.toJSON(null,!1),format:Sf,generatedBy:`TensorFlow.js tfjs-layers v${No}`,convertedBy:null};if((e==null?!1:e.includeOptimizer)&&this.optimizer!=null){a.trainingConfig=this.getTrainingConfig();const u="optimizer",{data:c,specs:d}=await ar(await this.optimizer.getWeights(),u);s.specs.push(...d),s.data=Zu([s.data,c])}return this.userDefinedMetadata!=null&&(Cr(this.userDefinedMetadata,this.name,!0),a.userDefinedMetadata=this.userDefinedMetadata),a.weightData=s.data,a.weightSpecs=s.specs,t.save(a)}setUserDefinedMetadata(t){Cr(t,this.name),this.userDefinedMetadata=t}getUserDefinedMetadata(){return this.userDefinedMetadata}}Xt.className="Model";x(Xt);class Io extends Xt{}Io.className="Functional";x(Io);/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */async function Af(n,t){"modelTopology"in n||(n={modelTopology:n}),n=n;let e=n.modelTopology;e.model_config!=null&&(e=e.model_config);const s=Ve(e),i=kt(s,t);if(n.weightsManifest!=null){const r=await Qu(n.weightsManifest,n.pathPrefix,i.weights.map(a=>a.originalName)),o={};for(const a of i.weights)o[a.originalName]=r[a.originalName];i.loadWeights(o),V(r)}return i}async function Fg(n,t){if(t==null&&(t={}),typeof n=="string"){const e=Yu(n,t);if(e.length===0)e.push(Xu(n,t));else if(e.length>1)throw new h(`Found more than one (${e.length}) load handlers for URL '${n}'`);n=e[0]}return vf(n,void 0,t)}async function vf(n,t,e){if(e==null&&(e={}),n.load==null)throw new h("Cannot proceed with model loading because the IOHandler provided does not have the `load` method implemented.");const s=await n.load();let i=s.modelTopology;i.model_config!=null&&(i=i.model_config);const r=e.strict==null?!0:e.strict,o=s.weightData!=null&&s.weightSpecs!=null&&r,a=kt(Ve(i),t,o),l=s.trainingConfig;if(l!=null&&a.loadTrainingConfig(l),s.userDefinedMetadata!=null&&a.setUserDefinedMetadata(s.userDefinedMetadata),s.weightData!=null){if(s.weightSpecs==null)throw new h("LayersModel artifacts contains weight data, but not weight specs. Therefore loading of weights cannot proceed.");const{modelWeights:u,optimizerWeights:c}=If(s.weightData,s.weightSpecs);a.loadWeights(u,r),a.optimizer!=null&&c.length>0&&await a.optimizer.setWeights(c),V(u),V(c.map(d=>d.tensor))}return a}function If(n,t){const e=tc(n,t),s={},i=[];return t.forEach(r=>{r.group==="optimizer"?i.push({name:r.name,tensor:e[r.name]}):s[r.name]=e[r.name]}),{modelWeights:s,optimizerWeights:i}}class ve extends Xt{constructor(t){if(super({inputs:[],outputs:[]}),t=t||{},this.trainable=!0,this.built=!1,this.name=t.name!=null?t.name:zn("sequential_"),t.layers!=null)for(const e of t.layers)this.add(e)}checkShape(t){if(t.inboundNodes[0].outputTensors[0].shape.some(s=>s<0))throw new h(`Negative dimension size caused by adding layer ${t.name} with input shape [${t.inboundNodes[0].inputTensors[0].shape}]`)}add(t){const e=t instanceof ve||t instanceof Xt;let s;if(e){if(s=t,s.outputs.length!==1)throw new h("All layers in a Sequential model should have a single output tensor. For multi-output layers, use the functional API.");if(s.inputs.length!==1)throw new h("All layers in a Sequential model should have a single input tensor. For multi-input layers, use the functional API.")}if(this.outputs.length===0){if(t.inboundNodes.length===0){if(t.batchInputShape==null)throw new h("The first layer in a Sequential model must get an `inputShape` or `batchInputShape` argument.");const i=lo({batchShape:t.batchInputShape,dtype:t.dtype,name:t.name+"_input"});t.apply(i)}if(e)this.outputs=s.outputs,this.inputs=s.inputs;else{if(t.inboundNodes.length!==1)throw new h(`A layer added to a Sequential model must not already be connected somewhere else. LayersModel received layer ${t.name} which has ${t.inboundNodes.length} pre-existing inbound connections.`);if(t.inboundNodes[0].outputTensors.length!==1)throw new h("All layers in a Sequential model should have a single output tensor. For multi-output layers, use the functional API.");this.checkShape(t),this.outputs=[t.inboundNodes[0].outputTensors[0]],this.inputs=ao(this.outputs[0])}this.inboundNodes=[],new _n({outboundLayer:this,inboundLayers:[],nodeIndices:[],tensorIndices:[],inputTensors:this.inputs,outputTensors:this.outputs,inputMasks:ce(null,this.inputs.length),outputMasks:[null],inputShapes:this.inputs.map(i=>i.shape),outputShapes:this.outputs[0].shape})}else{const i=t.apply(this.outputs[0]);if(Array.isArray(i))throw new TypeError("All layers in a Sequential model should have a single output tensor. For multi-output layers, use the functional API.");this.checkShape(t),this.outputs=[i],this.inboundNodes[0].outputTensors=this.outputs,this.inboundNodes[0].outputShapes=[this.outputs[0].shape]}this.layers.push(t),this.built=!1}pop(){if(this.layers.length===0)throw new TypeError("There are no layers in the model.");if(this.layers.pop(),this.layers.length===0)this.outputs=[],this.inboundNodes=[],this.outboundNodes=[];else{const t=this.layers.length-1;this.layers[t].outboundNodes=[],this.outputs=[this.layers[t].output],this.inboundNodes[0].outputTensors=this.outputs,this.inboundNodes[0].outputShapes=[this.outputs[0].shape]}}call(t,e){return this.model==null&&this.build(),this.model.call(t,e)}build(t){if(P(t),this.inputs.length===0||this.outputs.length===0)throw new TypeError("Sequential model cannot be built: model is empty. Add some layers first.");this.model=new Xt({inputs:this.inputs,outputs:this.outputs[0],name:this.name+"_model"}),this.model.trainable=this.trainable,this.supportsMasking=this.model.supportsMasking,this.inputLayers=this.model.inputLayers,this.inputLayersNodeIndices=this.model.inputLayersNodeIndices,this.inputLayersTensorIndices=this.model.inputLayersTensorIndices,this.outputLayers=this.model.outputLayers,this.outputLayersNodeIndices=this.model.outputLayersNodeIndices,this.outputLayersTensorIndices=this.model.outputLayersTensorIndices,this.nodesByDepth=this.model.nodesByDepth,this.containerNodes=this.model.containerNodes,this.outputNames=this.model.outputNames,this.inputNames=this.model.inputNames,this.built=!0}countParams(){return this.built||this.build(),super.countParams()}summary(t,e,s=console.log){this.built||this.build(),super.summary(t,e,s)}setWeights(t){this.model==null&&this.build(),this.model.setWeights(t)}evaluate(t,e,s={}){if(!this.built)throw new mt("The model needs to be compiled before being used.");return this.model.evaluate(t,e,s)}async evaluateDataset(t,e){if(!this.built)throw new mt("The model needs to be compiled before being used.");return this.model.evaluateDataset(t,e)}predict(t,e={}){return this.model==null&&this.build(),this.model.predict(t,e)}predictOnBatch(t){return this.model==null&&this.build(),this.model.predictOnBatch(t)}compile(t){this.build(),this.model.compile(t),this.optimizer_=this.model.optimizer,this.isOptimizerOwned=this.model.isOptimizerOwned,this.loss=this.model.loss,this.metrics=this.model.metrics,this.metricsTensors=this.model.metricsTensors,this.metricsNames=this.model.metricsNames}get optimizer(){return this.model==null?void 0:this.model.optimizer}set optimizer(t){this.model.optimizer=t}async fit(t,e,s={}){if(!this.built)throw new mt("The model needs to be compiled before being used.");return this.model.fit(t,e,s)}async fitDataset(t,e){if(!this.built)throw new mt("The model needs to be compiled before being used.");return this.model.fitDataset(t,e)}async trainOnBatch(t,e){return this.model.trainOnBatch(t,e)}static fromConfig(t,e,s={},i=!1){let r,o={};if(e instanceof Array){if(e[0].className==null||e[0].className==="Merge")throw new h("Legacy serialization format not supported yet.");r=e}else E(e.layers!=null,()=>"When the config data for a Sequential model is not an Array, it must be an Object that contains the 'layers' field."),r=e.layers,delete e.layers,o=e;const a=new t(o);if(!(a instanceof ve))throw new F(`Sequential.fromConfig called on non-Sequential input: ${a}`);for(const l of r){const c=kt(l,void 0,i);i&&c.setFastWeightInitDuringBuild(!0),a.add(c)}return a}set stopTraining(t){if(this.model==null)throw new h("Cannot set the stopTraining property of a sequential model before it is compiled.");this.model.stopTraining=t}get stopTraining(){if(this.model==null)throw new h("Cannot get the stopTraining property of a sequential model before it is compiled.");return this.model.stopTraining}getConfig(){const t=[];for(const e of this.layers){const s={};s.className=e.getClassName(),s.config=e.getConfig(),t.push(s)}return{name:this.name,layers:t}}}ve.className="Sequential";x(ve);/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */function Mg(n){return new Xt(n)}function Og(n){return new ve(n)}function Cf(n){return lo(n)}function Rg(n,t){ht.registerCallbackConstructor(n,t)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */let rt=class extends qe{getConfig(){return{}}};class Co extends rt{apply(t,e=1){return Wc(t,e)}}Co.className="elu";x(Co);class To extends rt{apply(t){return ec(t)}}To.className="selu";x(To);class zo extends rt{apply(t){return Je(t)}}zo.className="relu";x(zo);class Do extends rt{apply(t){return m(()=>Zr(6,Je(t)))}}Do.className="relu6";x(Do);class Lo extends rt{apply(t){return t}}Lo.className="linear";x(Lo);class $o extends rt{apply(t){return ws(t)}}$o.className="sigmoid";x($o);class Eo extends rt{apply(t){return Uc(t)}}Eo.className="hardSigmoid";x(Eo);class Fo extends rt{apply(t){return ks(t)}}Fo.className="softplus";x(Fo);class Mo extends rt{apply(t){return Gc(t)}}Mo.className="softsign";x(Mo);class Oo extends rt{apply(t){return xs(t)}}Oo.className="tanh";x(Oo);let js=class extends rt{apply(t,e=-1){return Jr(t,e)}};js.className="softmax";x(js);class Ro extends rt{apply(t,e=-1){return nc(t,e)}}Ro.className="logSoftmax";x(Ro);class _o extends rt{apply(t){return m(()=>m(()=>{const e=Math.sqrt(2),s=f(.5,C(1,sc(_(t,e))));return f(t,s)}))}}_o.className="gelu";x(_o);class Bo extends rt{apply(t){return m(()=>f(.5,f(t,C(1,xs(f(se(_(2,Math.PI)),C(t,f(.044715,ys(t,3)))))))))}}Bo.className="gelu_new";x(Bo);class Po extends rt{apply(t){return m(()=>f(t,xs(ks(t))))}}Po.className="mish";x(Po);class Wo extends rt{apply(t,e=1){return m(()=>f(ws(f(t,e)),t))}}Wo.className="swish";x(Wo);function te(n){return n.getClassName()}function ts(n,t={}){return Ze(n,He.getMap().classNameMap,t,"activation")}function ee(n){if(n==null){const t={};return t.className="linear",t.config={},ts(t)}if(typeof n=="string"){const t={};return t.className=n,t.config={},ts(t)}else return n instanceof rt?n:ts(n)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */function qs(n){if(n!=null&&typeof n!="object")throw new Error(`Argument to L1L2 regularizer's constructor is expected to be an object, but received: ${n}`)}class Go extends qe{}class en extends Go{constructor(t){super(),qs(t),this.l1=t==null||t.l1==null?.01:t.l1,this.l2=t==null||t.l2==null?.01:t.l2,this.hasL1=this.l1!==0,this.hasL2=this.l2!==0}apply(t){return m(()=>{let e=dt([1]);return this.hasL1&&(e=C(e,O(f(this.l1,Ne(t))))),this.hasL2&&(e=C(e,O(f(this.l2,Xe(t))))),I(e,[])})}getConfig(){return{l1:this.l1,l2:this.l2}}static fromConfig(t,e){return new t({l1:e.l1,l2:e.l2})}}en.className="L1L2";x(en);function Tf(n){return qs(n),new en({l1:n!=null?n.l1:null,l2:0})}function zf(n){return qs(n),new en({l2:n!=null?n.l2:null,l1:0})}const Er={l1l2:"L1L2"};function j(n){return vs(n)}function Fr(n,t={}){return Ze(n,He.getMap().classNameMap,t,"regularizer")}function H(n){if(n==null)return null;if(typeof n=="string"){const e={className:n in Er?Er[n]:n,config:{}};return Fr(e)}else return n instanceof Go?n:Fr(n)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */class Hs extends M{constructor(t){super(t??{}),this.supportsMasking=!0,t!=null&&(this.maxValue=t.maxValue)}call(t,e){t=D(t);let s=Je(t);return this.maxValue!=null&&(s=gt(s,0,this.maxValue)),s}computeOutputShape(t){return t}getConfig(){const t={maxValue:this.maxValue},e=super.getConfig();return Object.assign(t,e),t}}Hs.className="ReLU";x(Hs);class Ks extends M{constructor(t){super(t??{}),this.DEFAULT_ALPHA=.3,t==null&&(t={}),this.alpha=t.alpha==null?this.DEFAULT_ALPHA:t.alpha}call(t,e){const s=D(t);return ic(s,this.alpha)}computeOutputShape(t){return t}getConfig(){const t={alpha:this.alpha},e=super.getConfig();return Object.assign(t,e),t}}Ks.className="LeakyReLU";x(Ks);class Js extends M{constructor(t){if(super(t??{}),this.DEFAULT_ALPHA_INITIALIZER="zeros",t==null&&(t={}),this.supportsMasking=!0,this.alphaInitializer=q(t.alphaInitializer||this.DEFAULT_ALPHA_INITIALIZER),this.alphaRegularizer=H(t.alphaRegularizer),this.alphaConstraint=et(t.alphaConstraint),t.sharedAxes==null)this.sharedAxes=null;else if(Array.isArray(t.sharedAxes))this.sharedAxes=t.sharedAxes;else if(typeof t.sharedAxes=="number")this.sharedAxes=[t.sharedAxes];else throw new h(`Expected sharedAxes to be a number or an array of numbers, but got ${t.sharedAxes}`)}build(t){t=P(t);const e=t.slice(1);if(this.sharedAxes!=null)for(const i of this.sharedAxes)e[i-1]=1;this.alpha=this.addWeight("alpha",e,"float32",this.alphaInitializer,this.alphaRegularizer,!0,this.alphaConstraint);const s={};if(this.sharedAxes!=null)for(let i=1;i<t.length;++i)s[i]=t[i];this.inputSpec=[new Q({ndim:t.length,axes:s})],this.built=!0}call(t,e){return t=D(t),rc(t,this.alpha.read())}getConfig(){const t={alphaInitializer:K(this.alphaInitializer),alphaRegularizer:j(this.alphaRegularizer),alphaConstraint:tt(this.alphaConstraint),sharedAxes:this.sharedAxes},e=super.getConfig();return Object.assign(t,e),t}}Js.className="PReLU";x(Js);class Zs extends M{constructor(t){if(super(t??{}),this.DEFAULT_ALPHA=1,t==null&&(t={}),t.alpha!=null&&t.alpha!==this.DEFAULT_ALPHA)throw new F(`Non-default alpha value (${t.alpha}) is not supported by the ELU layer yet.`);this.alpha=t.alpha==null?this.DEFAULT_ALPHA:t.alpha}call(t,e){const s=D(t);return Wr(s)}computeOutputShape(t){return t}getConfig(){const t={alpha:this.alpha},e=super.getConfig();return Object.assign(t,e),t}}Zs.className="ELU";x(Zs);class Ys extends M{constructor(t){super(t??{}),this.DEFAULT_THETA=1,t==null&&(t={}),this.theta=t.theta==null?this.DEFAULT_THETA:t.theta}call(t,e){const s=D(t);return f(s,T(Ot(s,this.theta),"float32"))}computeOutputShape(t){return t}getConfig(){const t={theta:this.theta},e=super.getConfig();return Object.assign(t,e),t}}Ys.className="ThresholdedReLU";x(Ys);class Xs extends M{constructor(t){super(t??{}),this.DEFAULT_AXIS=1,t==null&&(t={}),this.softmax=new js().apply,this.axis=t.axis==null?this.DEFAULT_AXIS:t.axis}call(t,e){return m(()=>{let s=D(t);const i=e.mask;if(i!=null){const r=f(U(he(s.shape),T(i,s.dtype)),J(-1e9));s=C(s,r)}return this.axis instanceof Array?this.axis.length>1?Te(U(s,oc(s,this.axis,!0))):this.softmax(s,this.axis[0]):this.softmax(s,this.axis)})}computeOutputShape(t){return t}getConfig(){const t={axis:this.axis},e=super.getConfig();return Object.assign(t,e),t}}Xs.className="Softmax";x(Xs);/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */function ke(n,t,e){if(typeof n=="number")return ce(n,t);if(n.length!==t)throw new h(`The ${e} argument must be an integer or tuple of ${t} integers. Received: ${n.length} elements.`);for(let s=0;s<t;++s){const i=n[s];if(!Rc(i))throw new h(`The ${e} argument must be an integer or tuple of ${t} integers. Received: ${JSON.stringify(n)} including a non-integer number ${i}`)}return n}function Nt(n,t,e,s,i=1){if(n==null)return n;const r=t+(t-1)*(i-1);let o;return e==="same"?o=n:o=n-r+1,Math.floor((o+s-1)/s)}function zt(n,t,e,s){if(n==null)return null;if(s==="valid")n=n*t+Qt([e-t,0]);else if(s==="same")n=n*t;else throw new h(`Unsupport padding mode: ${s}.`);return n}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */function Qs(n,t){return m(()=>(Y(t),t==="channelsFirst"?W(n,[0,2,3,1]):n))}function Uo(n,t){return m(()=>(Y(t),t==="channelsFirst"?W(n,[0,2,3,4,1]):n))}function Df(n,t,e,s=1,i="valid",r,o=1){return m(()=>{if(r==null&&(r=vt()),Y(r),n.shape.length!==3)throw new h(`The input of a conv1dWithBias operation should be 3, but is ${n.shape.length} instead.`);if(t.shape.length!==3)throw new h(`The kernel for a conv1dWithBias operation should be 3, but is ${t.shape.length} instead`);if(e!=null&&e.shape.length!==1)throw new h(`The bias for a conv1dWithBias operation should be 1, but is ${e.shape.length} instead`);if(r==="channelsFirst"&&(n=W(n,[0,2,1])),i==="causal")throw new F("The support for CAUSAL padding mode in conv1dWithBias is not implemented yet.");let a=hc(n,t,s,i==="same"?"same":"valid","NWC",o);return e!=null&&(a=It(a,e)),a})}function Mr(n,t,e,s=[1,1],i="valid",r,o,a=null){return m(()=>{if(r==null&&(r=vt()),Y(r),n.rank!==3&&n.rank!==4)throw new h(`conv2dWithBiasActivation expects input to be of rank 3 or 4, but received ${n.rank}.`);if(t.rank!==3&&t.rank!==4)throw new h(`conv2dWithBiasActivation expects kernel to be of rank 3 or 4, but received ${n.rank}.`);let l=Qs(n,r);if(i==="causal")throw new F("The support for CAUSAL padding mode in conv1dWithBias is not implemented yet.");return l=cc({x:l,filter:t,strides:s,pad:i==="same"?"same":"valid",dilations:o,dataFormat:"NHWC",bias:e,activation:a}),r==="channelsFirst"&&(l=W(l,[0,3,1,2])),l})}function Lf(n,t,e,s=[1,1,1],i="valid",r,o){return m(()=>{if(r==null&&(r=vt()),Y(r),n.rank!==4&&n.rank!==5)throw new h(`conv3dWithBias expects input to be of rank 4 or 5, but received ${n.rank}.`);if(t.rank!==4&&t.rank!==5)throw new h(`conv3dWithBias expects kernel to be of rank 4 or 5, but received ${n.rank}.`);let a=Uo(n,r);if(i==="causal")throw new F("The support for CAUSAL padding mode in conv3dWithBias is not implemented yet.");return a=dc(a,t,s,i==="same"?"same":"valid","NDHWC",o),e!=null&&(a=It(a,e)),r==="channelsFirst"&&(a=W(a,[0,4,1,2,3])),a})}class Wn extends M{constructor(t,e){if(super(e),this.bias=null,this.DEFAULT_KERNEL_INITIALIZER="glorotNormal",this.DEFAULT_BIAS_INITIALIZER="zeros",Wn.verifyArgs(e),this.rank=t,nt(this.rank,"rank"),this.rank!==1&&this.rank!==2&&this.rank!==3)throw new F(`Convolution layer for rank other than 1, 2, or 3 (${this.rank}) is not implemented yet.`);if(this.kernelSize=ke(e.kernelSize,t,"kernelSize"),this.strides=ke(e.strides==null?1:e.strides,t,"strides"),this.padding=e.padding==null?"valid":e.padding,pt(this.padding),this.dataFormat=e.dataFormat==null?"channelsLast":e.dataFormat,Y(this.dataFormat),this.activation=ee(e.activation),this.useBias=e.useBias==null?!0:e.useBias,this.biasInitializer=q(e.biasInitializer||this.DEFAULT_BIAS_INITIALIZER),this.biasConstraint=et(e.biasConstraint),this.biasRegularizer=H(e.biasRegularizer),this.activityRegularizer=H(e.activityRegularizer),this.dilationRate=ke(e.dilationRate==null?1:e.dilationRate,t,"dilationRate"),this.rank===1&&Array.isArray(this.dilationRate)&&this.dilationRate.length!==1)throw new h(`dilationRate must be a number or an array of a single number for 1D convolution, but received ${JSON.stringify(this.dilationRate)}`);if(this.rank===2){if(typeof this.dilationRate=="number")this.dilationRate=[this.dilationRate,this.dilationRate];else if(this.dilationRate.length!==2)throw new h(`dilationRate must be a number or array of two numbers for 2D convolution, but received ${JSON.stringify(this.dilationRate)}`)}else if(this.rank===3){if(typeof this.dilationRate=="number")this.dilationRate=[this.dilationRate,this.dilationRate,this.dilationRate];else if(this.dilationRate.length!==3)throw new h(`dilationRate must be a number or array of three numbers for 3D convolution, but received ${JSON.stringify(this.dilationRate)}`)}}static verifyArgs(t){if(Tt("kernelSize"in t,"required key 'kernelSize' not in config"),typeof t.kernelSize!="number"&&!Is(t.kernelSize,"number",1,3))throw new h(`BaseConv expects config.kernelSize to be number or number[] with length 1, 2, or 3, but received ${JSON.stringify(t.kernelSize)}.`)}getConfig(){const t={kernelSize:this.kernelSize,strides:this.strides,padding:this.padding,dataFormat:this.dataFormat,dilationRate:this.dilationRate,activation:te(this.activation),useBias:this.useBias,biasInitializer:K(this.biasInitializer),biasRegularizer:j(this.biasRegularizer),activityRegularizer:j(this.activityRegularizer),biasConstraint:tt(this.biasConstraint)},e=super.getConfig();return Object.assign(t,e),t}}class $e extends Wn{constructor(t,e){super(t,e),this.kernel=null,$e.verifyArgs(e),this.filters=e.filters,nt(this.filters,"filters"),this.kernelInitializer=q(e.kernelInitializer||this.DEFAULT_KERNEL_INITIALIZER),this.kernelConstraint=et(e.kernelConstraint),this.kernelRegularizer=H(e.kernelRegularizer)}build(t){t=P(t);const e=this.dataFormat==="channelsFirst"?1:t.length-1;if(t[e]==null)throw new h(`The channel dimension of the input should be defined. Found ${t[e]}`);const s=t[e],i=this.kernelSize.concat([s,this.filters]);this.kernel=this.addWeight("kernel",i,null,this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint),this.useBias&&(this.bias=this.addWeight("bias",[this.filters],null,this.biasInitializer,this.biasRegularizer,!0,this.biasConstraint)),this.inputSpec=[{ndim:this.rank+2,axes:{[e]:s}}],this.built=!0}call(t,e){return m(()=>{t=D(t);let s;const i=this.bias==null?null:this.bias.read(),r=Qr(this.activation.getClassName());if(r!=null&&this.rank===2)s=Mr(t,this.kernel.read(),i,this.strides,this.padding,this.dataFormat,this.dilationRate,r);else{if(this.rank===1)s=Df(t,this.kernel.read(),i,this.strides[0],this.padding,this.dataFormat,this.dilationRate[0]);else if(this.rank===2)s=Mr(t,this.kernel.read(),i,this.strides,this.padding,this.dataFormat,this.dilationRate);else if(this.rank===3)s=Lf(t,this.kernel.read(),i,this.strides,this.padding,this.dataFormat,this.dilationRate);else throw new F("convolutions greater than 3D are not implemented yet.");this.activation!=null&&(s=this.activation.apply(s))}return s})}computeOutputShape(t){t=P(t);const e=[],s=this.dataFormat==="channelsLast"?t.slice(1,t.length-1):t.slice(2);for(let r=0;r<s.length;++r){const o=Nt(s[r],this.kernelSize[r],this.padding,this.strides[r],typeof this.dilationRate=="number"?this.dilationRate:this.dilationRate[r]);e.push(o)}let i=[t[0]];return this.dataFormat==="channelsLast"?(i=i.concat(e),i.push(this.filters)):(i.push(this.filters),i=i.concat(e)),i}getConfig(){const t={filters:this.filters,kernelInitializer:K(this.kernelInitializer),kernelRegularizer:j(this.kernelRegularizer),kernelConstraint:tt(this.kernelConstraint)},e=super.getConfig();return Object.assign(t,e),t}static verifyArgs(t){if(!("filters"in t)||typeof t.filters!="number"||t.filters<1)throw new h(`Convolution layer expected config.filters to be a 'number' > 0 but got ${JSON.stringify(t.filters)}`)}}class Ee extends $e{constructor(t){super(2,t),Ee.verifyArgs(t)}getConfig(){const t=super.getConfig();return delete t.rank,t}static verifyArgs(t){if(typeof t.kernelSize!="number"&&!Is(t.kernelSize,"number",1,2))throw new h(`Conv2D expects config.kernelSize to be number or number[] with length 1 or 2, but received ${JSON.stringify(t.kernelSize)}.`)}}Ee.className="Conv2D";x(Ee);class Fe extends $e{constructor(t){super(3,t),Fe.verifyArgs(t)}getConfig(){const t=super.getConfig();return delete t.rank,t}static verifyArgs(t){if(typeof t.kernelSize!="number"&&!(Array.isArray(t.kernelSize)&&(t.kernelSize.length===1||t.kernelSize.length===3)))throw new h(`Conv3D expects config.kernelSize to be number or [number, number, number], but received ${JSON.stringify(t.kernelSize)}.`)}}Fe.className="Conv3D";x(Fe);class ti extends Ee{constructor(t){if(super(t),this.inputSpec=[new Q({ndim:4})],this.padding!=="same"&&this.padding!=="valid")throw new h(`Conv2DTranspose currently supports only padding modes 'same' and 'valid', but received padding mode ${this.padding}`)}build(t){if(t=P(t),t.length!==4)throw new h("Input should have rank 4; Received input shape: "+JSON.stringify(t));const e=this.dataFormat==="channelsFirst"?1:t.length-1;if(t[e]==null)throw new h("The channel dimension of the inputs should be defined. Found `None`.");const s=t[e],i=this.kernelSize.concat([this.filters,s]);this.kernel=this.addWeight("kernel",i,"float32",this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint),this.useBias&&(this.bias=this.addWeight("bias",[this.filters],"float32",this.biasInitializer,this.biasRegularizer,!0,this.biasConstraint)),this.inputSpec=[new Q({ndim:4,axes:{[e]:s}})],this.built=!0}call(t,e){return m(()=>{let s=D(t);if(s.shape.length!==4)throw new h(`Conv2DTranspose.call() expects input tensor to be rank-4, but received a tensor of rank-${s.shape.length}`);const i=s.shape,r=i[0];let o,a;this.dataFormat==="channelsFirst"?(o=2,a=3):(o=1,a=2);const l=i[o],u=i[a],c=this.kernelSize[0],d=this.kernelSize[1],p=this.strides[0],y=this.strides[1],k=zt(l,p,c,this.padding),g=zt(u,y,d,this.padding),w=[r,k,g,this.filters];this.dataFormat!=="channelsLast"&&(s=W(s,[0,2,3,1]));let S=ac(s,this.kernel.read(),w,this.strides,this.padding);return this.dataFormat!=="channelsLast"&&(S=W(S,[0,3,1,2])),this.bias!=null&&(S=It(S,this.bias.read(),this.dataFormat)),this.activation!=null&&(S=this.activation.apply(S)),S})}computeOutputShape(t){t=P(t);const e=t.slice();let s,i,r;this.dataFormat==="channelsFirst"?(s=1,i=2,r=3):(s=3,i=1,r=2);const o=this.kernelSize[0],a=this.kernelSize[1],l=this.strides[0],u=this.strides[1];return e[s]=this.filters,e[i]=zt(e[i],l,o,this.padding),e[r]=zt(e[r],u,a,this.padding),e}getConfig(){const t=super.getConfig();return delete t.dilationRate,t}}ti.className="Conv2DTranspose";x(ti);class ei extends Fe{constructor(t){if(super(t),this.inputSpec=[new Q({ndim:5})],this.padding!=="same"&&this.padding!=="valid")throw new h(`Conv3DTranspose currently supports only padding modes 'same' and 'valid', but received padding mode ${this.padding}`)}build(t){if(t=P(t),t.length!==5)throw new h("Input should have rank 5; Received input shape: "+JSON.stringify(t));const e=this.dataFormat==="channelsFirst"?1:t.length-1;if(t[e]==null)throw new h("The channel dimension of the inputs should be defined. Found `None`.");const s=t[e],i=this.kernelSize.concat([this.filters,s]);this.kernel=this.addWeight("kernel",i,"float32",this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint),this.useBias&&(this.bias=this.addWeight("bias",[this.filters],"float32",this.biasInitializer,this.biasRegularizer,!0,this.biasConstraint)),this.inputSpec=[new Q({ndim:5,axes:{[e]:s}})],this.built=!0}call(t,e){return m(()=>{let s=D(t);if(s.shape.length!==5)throw new h(`Conv3DTranspose.call() expects input tensor to be rank-4, but received a tensor of rank-${s.shape.length}`);const i=s.shape,r=i[0];let o,a,l;this.dataFormat==="channelsFirst"?(l=2,o=3,a=4):(l=1,o=2,a=3);const u=i[l],c=i[o],d=i[a],p=this.kernelSize[0],y=this.kernelSize[1],k=this.kernelSize[2],g=this.strides[0],w=this.strides[1],S=this.strides[2],b=zt(u,g,p,this.padding),A=zt(c,w,y,this.padding),N=zt(d,S,k,this.padding),v=[r,b,A,N,this.filters];this.dataFormat!=="channelsLast"&&(s=W(s,[0,2,3,4,1]));let z=lc(s,this.kernel.read(),v,this.strides,this.padding);return this.dataFormat!=="channelsLast"&&(z=W(z,[0,4,1,2,3])),this.bias!==null&&(z=It(z,this.bias.read(),this.dataFormat)),this.activation!==null&&(z=this.activation.apply(z)),z})}computeOutputShape(t){t=P(t);const e=t.slice();let s,i,r,o;this.dataFormat==="channelsFirst"?(s=1,i=2,r=3,o=4):(s=4,i=1,r=2,o=3);const a=this.kernelSize[0],l=this.kernelSize[1],u=this.kernelSize[2],c=this.strides[0],d=this.strides[1],p=this.strides[2];return e[s]=this.filters,e[i]=zt(e[i],c,a,this.padding),e[r]=zt(e[r],d,l,this.padding),e[o]=zt(e[o],p,u,this.padding),e}getConfig(){const t=super.getConfig();return delete t.dilationRate,t}}ei.className="Conv3DTranspose";x(ei);class Vo extends $e{constructor(t,e){if(super(t,e),this.DEFAULT_DEPTHWISE_INITIALIZER="glorotUniform",this.DEFAULT_POINTWISE_INITIALIZER="glorotUniform",this.depthwiseKernel=null,this.pointwiseKernel=null,e.filters==null)throw new h("The `filters` configuration field is required by SeparableConv, but is unspecified.");if(e.kernelInitializer!=null||e.kernelRegularizer!=null||e.kernelConstraint!=null)throw new h("Fields kernelInitializer, kernelRegularizer and kernelConstraint are invalid for SeparableConv2D. Use depthwiseInitializer, depthwiseRegularizer, depthwiseConstraint, pointwiseInitializer, pointwiseRegularizer and pointwiseConstraint instead.");if(e.padding!=null&&e.padding!=="same"&&e.padding!=="valid")throw new h(`SeparableConv${this.rank}D supports only padding modes: 'same' and 'valid', but received ${JSON.stringify(e.padding)}`);this.depthMultiplier=e.depthMultiplier==null?1:e.depthMultiplier,this.depthwiseInitializer=q(e.depthwiseInitializer||this.DEFAULT_DEPTHWISE_INITIALIZER),this.depthwiseRegularizer=H(e.depthwiseRegularizer),this.depthwiseConstraint=et(e.depthwiseConstraint),this.pointwiseInitializer=q(e.depthwiseInitializer||this.DEFAULT_POINTWISE_INITIALIZER),this.pointwiseRegularizer=H(e.pointwiseRegularizer),this.pointwiseConstraint=et(e.pointwiseConstraint)}build(t){if(t=P(t),t.length<this.rank+2)throw new h(`Inputs to SeparableConv${this.rank}D should have rank ${this.rank+2}, but received input shape: ${JSON.stringify(t)}`);const e=this.dataFormat==="channelsFirst"?1:t.length-1;if(t[e]==null||t[e]<0)throw new h(`The channel dimension of the inputs should be defined, but found ${JSON.stringify(t[e])}`);const s=t[e],i=this.kernelSize.concat([s,this.depthMultiplier]),r=[];for(let a=0;a<this.rank;++a)r.push(1);r.push(s*this.depthMultiplier,this.filters);const o=!0;this.depthwiseKernel=this.addWeight("depthwise_kernel",i,"float32",this.depthwiseInitializer,this.depthwiseRegularizer,o,this.depthwiseConstraint),this.pointwiseKernel=this.addWeight("pointwise_kernel",r,"float32",this.pointwiseInitializer,this.pointwiseRegularizer,o,this.pointwiseConstraint),this.useBias?this.bias=this.addWeight("bias",[this.filters],"float32",this.biasInitializer,this.biasRegularizer,o,this.biasConstraint):this.bias=null,this.inputSpec=[new Q({ndim:this.rank+2,axes:{[e]:s}})],this.built=!0}call(t,e){return m(()=>{t=D(t);let s;if(this.rank===1)throw new F("1D separable convolution is not implemented yet.");return this.rank===2&&(this.dataFormat==="channelsFirst"&&(t=W(t,[0,2,3,1])),s=uc(t,this.depthwiseKernel.read(),this.pointwiseKernel.read(),this.strides,this.padding,this.dilationRate,"NHWC")),this.useBias&&(s=It(s,this.bias.read(),this.dataFormat)),this.activation!=null&&(s=this.activation.apply(s)),this.dataFormat==="channelsFirst"&&(s=W(s,[0,3,1,2])),s})}getConfig(){const t=super.getConfig();return delete t.rank,delete t.kernelInitializer,delete t.kernelRegularizer,delete t.kernelConstraint,t.depthwiseInitializer=K(this.depthwiseInitializer),t.pointwiseInitializer=K(this.pointwiseInitializer),t.depthwiseRegularizer=j(this.depthwiseRegularizer),t.pointwiseRegularizer=j(this.pointwiseRegularizer),t.depthwiseConstraint=tt(this.depthwiseConstraint),t.pointwiseConstraint=tt(this.pointwiseConstraint),t}}Vo.className="SeparableConv";class ni extends Vo{constructor(t){super(2,t)}}ni.className="SeparableConv2D";x(ni);class nn extends $e{constructor(t){super(1,t),nn.verifyArgs(t),this.inputSpec=[{ndim:3}]}getConfig(){const t=super.getConfig();return delete t.rank,delete t.dataFormat,t}static verifyArgs(t){if(typeof t.kernelSize!="number"&&!Is(t.kernelSize,"number",1,1))throw new h(`Conv1D expects config.kernelSize to be number or number[] with length 1, but received ${JSON.stringify(t.kernelSize)}.`)}}nn.className="Conv1D";x(nn);class si extends M{constructor(t){super(t),typeof t.cropping=="number"?this.cropping=[[t.cropping,t.cropping],[t.cropping,t.cropping]]:typeof t.cropping[0]=="number"?this.cropping=[[t.cropping[0],t.cropping[0]],[t.cropping[1],t.cropping[1]]]:this.cropping=t.cropping,this.dataFormat=t.dataFormat===void 0?"channelsLast":t.dataFormat,this.inputSpec=[{ndim:4}]}computeOutputShape(t){return this.dataFormat==="channelsFirst"?[t[0],t[1],t[2]-this.cropping[0][0]-this.cropping[0][1],t[3]-this.cropping[1][0]-this.cropping[1][1]]:[t[0],t[1]-this.cropping[0][0]-this.cropping[0][1],t[2]-this.cropping[1][0]-this.cropping[1][1],t[3]]}call(t,e){return m(()=>{if(t=D(t),this.dataFormat==="channelsLast"){const s=ln(t,this.cropping[0][0],t.shape[1]-this.cropping[0][0]-this.cropping[0][1],2);return ln(s,this.cropping[1][0],t.shape[2]-this.cropping[1][1]-this.cropping[1][0],3)}else{const s=ln(t,this.cropping[0][0],t.shape[2]-this.cropping[0][0]-this.cropping[0][1],3);return ln(s,this.cropping[1][0],t.shape[3]-this.cropping[1][1]-this.cropping[1][0],4)}})}getConfig(){const t={cropping:this.cropping,dataFormat:this.dataFormat},e=super.getConfig();return Object.assign(t,e),t}}si.className="Cropping2D";x(si);class ii extends M{constructor(t){super(t),this.DEFAULT_SIZE=[2,2],this.inputSpec=[{ndim:4}],this.size=t.size==null?this.DEFAULT_SIZE:t.size,this.dataFormat=t.dataFormat==null?"channelsLast":t.dataFormat,Y(this.dataFormat),this.interpolation=t.interpolation==null?"nearest":t.interpolation,Fc(this.interpolation)}computeOutputShape(t){if(this.dataFormat==="channelsFirst"){const e=t[2]==null?null:this.size[0]*t[2],s=t[3]==null?null:this.size[1]*t[3];return[t[0],t[1],e,s]}else{const e=t[1]==null?null:this.size[0]*t[1],s=t[2]==null?null:this.size[1]*t[2];return[t[0],e,s,t[3]]}}call(t,e){return m(()=>{let s=D(t);const i=s.shape;if(this.dataFormat==="channelsFirst"){s=W(s,[0,2,3,1]);const r=this.size[0]*i[2],o=this.size[1]*i[3],a=this.interpolation==="nearest"?Pt.resizeNearestNeighbor(s,[r,o]):Pt.resizeBilinear(s,[r,o]);return W(a,[0,3,1,2])}else{const r=this.size[0]*i[1],o=this.size[1]*i[2];return this.interpolation==="nearest"?Pt.resizeNearestNeighbor(s,[r,o]):Pt.resizeBilinear(s,[r,o])}})}getConfig(){const t={size:this.size,dataFormat:this.dataFormat,interpolation:this.interpolation},e=super.getConfig();return Object.assign(t,e),t}}ii.className="UpSampling2D";x(ii);/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */function $f(n,t,e=[1,1],s="valid",i,r){return m(()=>{i==null&&(i=vt()),Y(i);let o=Qs(n,i);if(n.rank!==4)throw new h(`Input for depthwiseConv2d is required to be 4-D, but is instead ${n.rank}-D`);if(t.rank!==4)throw new h(`depthwiseKernel is required to be 4-D, but is instead ${t.rank}-D`);return o=pc(o,t,e,s==="same"?"same":"valid","NHWC",r),i==="channelsFirst"&&(o=W(o,[0,3,1,2])),o})}class ri extends Wn{constructor(t){super(2,t),this.depthwiseKernel=null,this.depthMultiplier=t.depthMultiplier==null?1:t.depthMultiplier,this.depthwiseInitializer=q(t.depthwiseInitializer||this.DEFAULT_KERNEL_INITIALIZER),this.depthwiseConstraint=et(t.depthwiseConstraint),this.depthwiseRegularizer=H(t.depthwiseRegularizer)}build(t){if(t=P(t),t.length<4)throw new h(`Inputs to DepthwiseConv2D should have rank 4. Received input shape: ${JSON.stringify(t)}.`);const e=this.dataFormat==="channelsFirst"?1:3;if(t[e]==null||t[e]<0)throw new h(`The channel dimension of the inputs to DepthwiseConv2D should be defined, but is not (${t[e]}).`);const s=t[e],i=[this.kernelSize[0],this.kernelSize[1],s,this.depthMultiplier];this.depthwiseKernel=this.addWeight("depthwise_kernel",i,null,this.depthwiseInitializer,this.depthwiseRegularizer,!0,this.depthwiseConstraint),this.useBias?this.bias=this.addWeight("bias",[s*this.depthMultiplier],null,this.biasInitializer,this.biasRegularizer,!0,this.biasConstraint):this.bias=null,this.built=!0}call(t,e){return m(()=>{t=D(t);let s=$f(t,this.depthwiseKernel.read(),this.strides,this.padding,this.dataFormat,null);return this.useBias&&(s=It(s,this.bias.read(),this.dataFormat)),this.activation!=null&&(s=this.activation.apply(s)),s})}computeOutputShape(t){t=P(t);const e=this.dataFormat==="channelsFirst"?t[2]:t[1],s=this.dataFormat==="channelsFirst"?t[3]:t[2],i=this.dataFormat==="channelsFirst"?t[1]*this.depthMultiplier:t[3]*this.depthMultiplier,r=Nt(e,this.kernelSize[0],this.padding,this.strides[0]),o=Nt(s,this.kernelSize[1],this.padding,this.strides[1]);return this.dataFormat==="channelsFirst"?[t[0],i,r,o]:[t[0],r,o,i]}getConfig(){const t=super.getConfig();return t.depthMultiplier=this.depthMultiplier,t.depthwiseInitializer=K(this.depthwiseInitializer),t.depthwiseRegularizer=j(this.depthwiseRegularizer),t.depthwiseConstraint=tt(this.depthwiseRegularizer),t}}ri.className="DepthwiseConv2D";x(ri);/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */function jo(n,t,e,s){if(Array.isArray(n)){if(t!=null||e!=null)throw new h("When inputs is an array, neither initialState or constants should be provided");s!=null&&(e=n.slice(n.length-s,n.length),n=n.slice(0,n.length-s)),n.length>1&&(t=n.slice(1,n.length)),n=n[0]}function i(r){return r==null||Array.isArray(r)?r:[r]}return t=i(t),e=i(e),{inputs:n,initialState:t,constants:e}}function qo(n,t,e,s=!1,i,r,o=!1,a=!1){return m(()=>{const l=t.shape.length;if(l<3)throw new h(`Input should be at least 3D, but is ${l}D.`);const u=[1,0].concat(At(2,l));t=W(t,u),o&&console.warn("Backend rnn(): the unroll = true option is not applicable to the imperative deeplearn.js backend."),i!=null&&(i=T(T(i,"bool"),"float32"),i.rank===l-1&&(i=ue(i,-1)),i=W(i,u)),s&&(t=fn(t,0),i!=null&&(i=fn(i,0)));const c=[];let d,p=e;const y=t.shape[0],k=pn(t);let g;i!=null&&(g=pn(i));for(let S=0;S<y;++S){const b=k[S],A=m(()=>n(b,p));if(i==null)d=A[0],p=A[1];else{const N=m(()=>{const v=g[S],z=U(St(v),v),B=C(f(A[0],v),f(p[0],z)),L=p.map(($,R)=>C(f(A[1][R],v),f($,z)));return{output:B,newStates:L}});d=N.output,p=N.newStates}a&&c.push(d)}let w;return a&&(w=Tn(c,1)),[d,w,p]})}class Rt extends M{constructor(t){super(t);let e;if(t.cell==null)throw new h("cell property is missing for the constructor of RNN.");if(Array.isArray(t.cell)?e=new Vn({cells:t.cell}):e=t.cell,e.stateSize==null)throw new h("The RNN cell should have an attribute `stateSize` (tuple of integers, one integer per RNN state).");this.cell=e,this.returnSequences=t.returnSequences==null?!1:t.returnSequences,this.returnState=t.returnState==null?!1:t.returnState,this.goBackwards=t.goBackwards==null?!1:t.goBackwards,this._stateful=t.stateful==null?!1:t.stateful,this.unroll=t.unroll==null?!1:t.unroll,this.supportsMasking=!0,this.inputSpec=[new Q({ndim:3})],this.stateSpec=null,this.states_=null,this.numConstants=null,this.keptStates=[]}getStates(){if(this.states_==null){const t=Array.isArray(this.cell.stateSize)?this.cell.stateSize.length:1;return At(0,t).map(e=>null)}else return this.states_}setStates(t){this.states_=t}computeOutputShape(t){os(t)&&(t=t[0]),t=t;let e=this.cell.stateSize;Array.isArray(e)||(e=[e]);const s=e[0];let i;if(this.returnSequences?i=[t[0],t[1],s]:i=[t[0],s],this.returnState){const r=[];for(const o of e)r.push([t[0],o]);return[i].concat(r)}else return i}computeMask(t,e){return m(()=>{Array.isArray(e)&&(e=e[0]);const s=this.returnSequences?e:null;if(this.returnState){const i=this.states.map(r=>null);return[s].concat(i)}else return s})}get states(){if(this.states_==null){const t=Array.isArray(this.cell.stateSize)?this.cell.stateSize.length:1,e=[];for(let s=0;s<t;++s)e.push(null);return e}else return this.states_}set states(t){this.states_=t}build(t){if(this.numConstants!=null)throw new F("Constants support is not implemented in RNN yet.");os(t)&&(t=t[0]),t=t;const e=this.stateful?t[0]:null,s=t.slice(2);this.inputSpec[0]=new Q({shape:[e,null,...s]});const i=[t[0]].concat(t.slice(2));this.cell.build(i);let r;if(Array.isArray(this.cell.stateSize)?r=this.cell.stateSize:r=[this.cell.stateSize],this.stateSpec!=null){if(!Et(this.stateSpec.map(o=>o.shape[o.shape.length-1]),r))throw new h(`An initialState was passed that is not compatible with cell.stateSize. Received stateSpec=${this.stateSpec}; However cell.stateSize is ${this.cell.stateSize}`)}else this.stateSpec=r.map(o=>new Q({shape:[null,o]}));this.stateful&&this.resetStates()}resetStates(t,e=!1){m(()=>{if(!this.stateful)throw new Ct("Cannot call resetStates() on an RNN Layer that is not stateful.");const s=this.inputSpec[0].shape[0];if(s==null)throw new h("If an RNN is stateful, it needs to know its batch size. Specify the batch size of your input tensors: \n- If using a Sequential model, specify the batch size by passing a `batchInputShape` option to your first layer.\n- If using the functional API, specify the batch size by passing a `batchShape` option to your Input layer.");if(this.states_==null)Array.isArray(this.cell.stateSize)?this.states_=this.cell.stateSize.map(i=>dt([s,i])):this.states_=[dt([s,this.cell.stateSize])];else if(t==null)V(this.states_),this.keptStates!=null&&(V(this.keptStates),this.keptStates=[]),Array.isArray(this.cell.stateSize)?this.states_=this.cell.stateSize.map(i=>dt([s,i])):this.states_[0]=dt([s,this.cell.stateSize]);else{if(Array.isArray(t)||(t=[t]),t.length!==this.states_.length)throw new h(`Layer ${this.name} expects ${this.states_.length} state(s), but it received ${t.length} state value(s). Input received: ${t}`);e===!0?this.keptStates.push(this.states_.slice()):V(this.states_);for(let i=0;i<this.states_.length;++i){const r=t[i],o=Array.isArray(this.cell.stateSize)?this.cell.stateSize[i]:this.cell.stateSize,a=[s,o];if(!Et(r.shape,a))throw new h(`State ${i} is incompatible with layer ${this.name}: expected shape=${a}, received shape=${r.shape}`);this.states_[i]=r}}this.states_=this.states_.map(i=>Wt(i.clone()))})}apply(t,e){let s=e==null?null:e.initialState,i=e==null?null:e.constants;e==null&&(e={});const r=jo(t,s,i,this.numConstants);t=r.inputs,s=r.initialState,i=r.constants;let o=[],a=[];if(s!=null){e.initialState=s,o=o.concat(s),this.stateSpec=[];for(const u of s)this.stateSpec.push(new Q({shape:u.shape}));a=a.concat(this.stateSpec)}if(i!=null&&(e.constants=i,o=o.concat(i),this.numConstants=i.length),o[0]instanceof Mt){const u=[t].concat(o),c=this.inputSpec.concat(a),d=this.inputSpec;this.inputSpec=c;const p=super.apply(u,e);return this.inputSpec=d,p}else return super.apply(t,e)}call(t,e){return m(()=>{const s=e==null?null:e.mask,i=e==null?null:e.training;let r=e==null?null:e.initialState;t=D(t),r==null&&(this.stateful?r=this.states_:r=this.getInitialState(t));const o=Array.isArray(this.cell.stateSize)?this.cell.stateSize.length:1;if(r.length!==o)throw new h(`RNN Layer has ${o} state(s) but was passed ${r.length} initial state(s).`);this.unroll&&console.warn("Ignoring unroll = true for RNN layer, due to imperative backend.");const a={training:i},u=qo((k,g)=>{const w=this.cell.call([k].concat(g),a);return[w[0],w.slice(1)]},t,r,this.goBackwards,s,null,this.unroll,this.returnSequences),c=u[0],d=u[1],p=u[2];this.stateful&&this.resetStates(p,i);const y=this.returnSequences?d:c;return this.returnState?[y].concat(p):y})}getInitialState(t){return m(()=>{let e=dt(t.shape);return e=O(e,[1,2]),e=Ye(e),Array.isArray(this.cell.stateSize)?this.cell.stateSize.map(s=>s>1?is(e,[1,s]):e):this.cell.stateSize>1?[is(e,[1,this.cell.stateSize])]:[e]})}get trainableWeights(){return this.trainable?this.cell.trainableWeights:[]}get nonTrainableWeights(){return this.trainable?this.cell.nonTrainableWeights:this.cell.weights}setFastWeightInitDuringBuild(t){super.setFastWeightInitDuringBuild(t),this.cell!=null&&this.cell.setFastWeightInitDuringBuild(t)}getConfig(){const t=super.getConfig(),e={returnSequences:this.returnSequences,returnState:this.returnState,goBackwards:this.goBackwards,stateful:this.stateful,unroll:this.unroll};this.numConstants!=null&&(e.numConstants=this.numConstants);const s=this.cell.getConfig();return this.getClassName()===Rt.className&&(e.cell={className:this.cell.getClassName(),config:s}),Object.assign(Object.assign(Object.assign({},s),t),e)}static fromConfig(t,e,s={}){const i=e.cell,r=kt(i,s);return new t(Object.assign(e,{cell:r}))}}Rt.className="RNN";x(Rt);class sn extends M{}class Gn extends sn{constructor(t){super(t),this.DEFAULT_ACTIVATION="tanh",this.DEFAULT_KERNEL_INITIALIZER="glorotNormal",this.DEFAULT_RECURRENT_INITIALIZER="orthogonal",this.DEFAULT_BIAS_INITIALIZER="zeros",this.units=t.units,nt(this.units,"units"),this.activation=ee(t.activation==null?this.DEFAULT_ACTIVATION:t.activation),this.useBias=t.useBias==null?!0:t.useBias,this.kernelInitializer=q(t.kernelInitializer||this.DEFAULT_KERNEL_INITIALIZER),this.recurrentInitializer=q(t.recurrentInitializer||this.DEFAULT_RECURRENT_INITIALIZER),this.biasInitializer=q(t.biasInitializer||this.DEFAULT_BIAS_INITIALIZER),this.kernelRegularizer=H(t.kernelRegularizer),this.recurrentRegularizer=H(t.recurrentRegularizer),this.biasRegularizer=H(t.biasRegularizer),this.kernelConstraint=et(t.kernelConstraint),this.recurrentConstraint=et(t.recurrentConstraint),this.biasConstraint=et(t.biasConstraint),this.dropout=Se([1,Qt([0,t.dropout==null?0:t.dropout])]),this.recurrentDropout=Se([1,Qt([0,t.recurrentDropout==null?0:t.recurrentDropout])]),this.dropoutFunc=t.dropoutFunc,this.stateSize=this.units,this.dropoutMask=null,this.recurrentDropoutMask=null}build(t){t=P(t),this.kernel=this.addWeight("kernel",[t[t.length-1],this.units],null,this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint),this.recurrentKernel=this.addWeight("recurrent_kernel",[this.units,this.units],null,this.recurrentInitializer,this.recurrentRegularizer,!0,this.recurrentConstraint),this.useBias?this.bias=this.addWeight("bias",[this.units],null,this.biasInitializer,this.biasRegularizer,!0,this.biasConstraint):this.bias=null,this.built=!0}call(t,e){return m(()=>{if(t=t,t.length!==2)throw new h(`SimpleRNNCell expects 2 input Tensors, got ${t.length}.`);let s=t[1];t=t[0];const i=e.training==null?!1:e.training;0<this.dropout&&this.dropout<1&&this.dropoutMask==null&&(this.dropoutMask=ne({ones:()=>St(t),rate:this.dropout,training:i,dropoutFunc:this.dropoutFunc})),0<this.recurrentDropout&&this.recurrentDropout<1&&this.recurrentDropoutMask==null&&(this.recurrentDropoutMask=ne({ones:()=>St(s),rate:this.recurrentDropout,training:i,dropoutFunc:this.dropoutFunc}));let r;const o=this.dropoutMask,a=this.recurrentDropoutMask;o!=null?r=$t(f(t,o),this.kernel.read()):r=$t(t,this.kernel.read()),this.bias!=null&&(r=It(r,this.bias.read())),a!=null&&(s=f(s,a));let l=C(r,$t(s,this.recurrentKernel.read()));return this.activation!=null&&(l=this.activation.apply(l)),[l,l]})}getConfig(){const t=super.getConfig(),e={units:this.units,activation:te(this.activation),useBias:this.useBias,kernelInitializer:K(this.kernelInitializer),recurrentInitializer:K(this.recurrentInitializer),biasInitializer:K(this.biasInitializer),kernelRegularizer:j(this.kernelRegularizer),recurrentRegularizer:j(this.recurrentRegularizer),biasRegularizer:j(this.biasRegularizer),activityRegularizer:j(this.activityRegularizer),kernelConstraint:tt(this.kernelConstraint),recurrentConstraint:tt(this.recurrentConstraint),biasConstraint:tt(this.biasConstraint),dropout:this.dropout,recurrentDropout:this.recurrentDropout};return Object.assign(Object.assign({},t),e)}}Gn.className="SimpleRNNCell";x(Gn);class oi extends Rt{constructor(t){t.cell=new Gn(t),super(t)}call(t,e){return m(()=>{this.cell.dropoutMask!=null&&(V(this.cell.dropoutMask),this.cell.dropoutMask=null),this.cell.recurrentDropoutMask!=null&&(V(this.cell.recurrentDropoutMask),this.cell.recurrentDropoutMask=null);const s=e==null?null:e.mask,i=e==null?null:e.training,r=e==null?null:e.initialState;return super.call(t,{mask:s,training:i,initialState:r})})}static fromConfig(t,e){return new t(e)}}oi.className="SimpleRNN";x(oi);class Un extends sn{constructor(t){if(super(t),this.DEFAULT_ACTIVATION="tanh",this.DEFAULT_RECURRENT_ACTIVATION="hardSigmoid",this.DEFAULT_KERNEL_INITIALIZER="glorotNormal",this.DEFAULT_RECURRENT_INITIALIZER="orthogonal",this.DEFAULT_BIAS_INITIALIZER="zeros",t.resetAfter)throw new h("GRUCell does not support reset_after parameter set to true.");this.units=t.units,nt(this.units,"units"),this.activation=ee(t.activation===void 0?this.DEFAULT_ACTIVATION:t.activation),this.recurrentActivation=ee(t.recurrentActivation===void 0?this.DEFAULT_RECURRENT_ACTIVATION:t.recurrentActivation),this.useBias=t.useBias==null?!0:t.useBias,this.kernelInitializer=q(t.kernelInitializer||this.DEFAULT_KERNEL_INITIALIZER),this.recurrentInitializer=q(t.recurrentInitializer||this.DEFAULT_RECURRENT_INITIALIZER),this.biasInitializer=q(t.biasInitializer||this.DEFAULT_BIAS_INITIALIZER),this.kernelRegularizer=H(t.kernelRegularizer),this.recurrentRegularizer=H(t.recurrentRegularizer),this.biasRegularizer=H(t.biasRegularizer),this.kernelConstraint=et(t.kernelConstraint),this.recurrentConstraint=et(t.recurrentConstraint),this.biasConstraint=et(t.biasConstraint),this.dropout=Se([1,Qt([0,t.dropout==null?0:t.dropout])]),this.recurrentDropout=Se([1,Qt([0,t.recurrentDropout==null?0:t.recurrentDropout])]),this.dropoutFunc=t.dropoutFunc,this.implementation=t.implementation,this.stateSize=this.units,this.dropoutMask=null,this.recurrentDropoutMask=null}build(t){t=P(t);const e=t[t.length-1];this.kernel=this.addWeight("kernel",[e,this.units*3],null,this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint),this.recurrentKernel=this.addWeight("recurrent_kernel",[this.units,this.units*3],null,this.recurrentInitializer,this.recurrentRegularizer,!0,this.recurrentConstraint),this.useBias?this.bias=this.addWeight("bias",[this.units*3],null,this.biasInitializer,this.biasRegularizer,!0,this.biasConstraint):this.bias=null,this.built=!0}call(t,e){return m(()=>{if(t=t,t.length!==2)throw new h(`GRUCell expects 2 input Tensors (inputs, h, c), got ${t.length}.`);const s=e.training==null?!1:e.training;let i=t[1];t=t[0],0<this.dropout&&this.dropout<1&&this.dropoutMask==null&&(this.dropoutMask=ne({ones:()=>St(t),rate:this.dropout,training:s,count:3,dropoutFunc:this.dropoutFunc})),0<this.recurrentDropout&&this.recurrentDropout<1&&this.recurrentDropoutMask==null&&(this.recurrentDropoutMask=ne({ones:()=>St(i),rate:this.recurrentDropout,training:s,count:3,dropoutFunc:this.dropoutFunc}));const r=this.dropoutMask,o=this.recurrentDropoutMask;let a,l,u;0<this.dropout&&this.dropout<1&&(t=f(t,r[0]));let c=$t(t,this.kernel.read());this.useBias&&(c=It(c,this.bias.read())),0<this.recurrentDropout&&this.recurrentDropout<1&&(i=f(i,o[0]));const d=this.recurrentKernel.read(),[p,y]=Jt(d,[2*this.units,this.units],d.rank-1),k=$t(i,p),[g,w,S]=Jt(c,3,c.rank-1),[b,A]=Jt(k,2,k.rank-1);a=this.recurrentActivation.apply(C(g,b)),l=this.recurrentActivation.apply(C(w,A));const N=$t(f(l,i),y);u=this.activation.apply(C(S,N));const v=C(f(a,i),f(C(1,ct(a)),u));return[v,v]})}getConfig(){const t=super.getConfig(),e={units:this.units,activation:te(this.activation),recurrentActivation:te(this.recurrentActivation),useBias:this.useBias,kernelInitializer:K(this.kernelInitializer),recurrentInitializer:K(this.recurrentInitializer),biasInitializer:K(this.biasInitializer),kernelRegularizer:j(this.kernelRegularizer),recurrentRegularizer:j(this.recurrentRegularizer),biasRegularizer:j(this.biasRegularizer),activityRegularizer:j(this.activityRegularizer),kernelConstraint:tt(this.kernelConstraint),recurrentConstraint:tt(this.recurrentConstraint),biasConstraint:tt(this.biasConstraint),dropout:this.dropout,recurrentDropout:this.recurrentDropout,implementation:this.implementation,resetAfter:!1};return Object.assign(Object.assign({},t),e)}}Un.className="GRUCell";x(Un);class ai extends Rt{constructor(t){t.implementation===0&&console.warn("`implementation=0` has been deprecated, and now defaults to `implementation=1`. Please update your layer call."),t.cell=new Un(t),super(t)}call(t,e){return m(()=>{this.cell.dropoutMask!=null&&(V(this.cell.dropoutMask),this.cell.dropoutMask=null),this.cell.recurrentDropoutMask!=null&&(V(this.cell.recurrentDropoutMask),this.cell.recurrentDropoutMask=null);const s=e==null?null:e.mask,i=e==null?null:e.training,r=e==null?null:e.initialState;return super.call(t,{mask:s,training:i,initialState:r})})}static fromConfig(t,e){return e.implmentation===0&&(e.implementation=1),new t(e)}}ai.className="GRU";x(ai);class rn extends sn{constructor(t){super(t),this.DEFAULT_ACTIVATION="tanh",this.DEFAULT_RECURRENT_ACTIVATION="hardSigmoid",this.DEFAULT_KERNEL_INITIALIZER="glorotNormal",this.DEFAULT_RECURRENT_INITIALIZER="orthogonal",this.DEFAULT_BIAS_INITIALIZER="zeros",this.units=t.units,nt(this.units,"units"),this.activation=ee(t.activation===void 0?this.DEFAULT_ACTIVATION:t.activation),this.recurrentActivation=ee(t.recurrentActivation===void 0?this.DEFAULT_RECURRENT_ACTIVATION:t.recurrentActivation),this.useBias=t.useBias==null?!0:t.useBias,this.kernelInitializer=q(t.kernelInitializer||this.DEFAULT_KERNEL_INITIALIZER),this.recurrentInitializer=q(t.recurrentInitializer||this.DEFAULT_RECURRENT_INITIALIZER),this.biasInitializer=q(t.biasInitializer||this.DEFAULT_BIAS_INITIALIZER),this.unitForgetBias=t.unitForgetBias,this.kernelRegularizer=H(t.kernelRegularizer),this.recurrentRegularizer=H(t.recurrentRegularizer),this.biasRegularizer=H(t.biasRegularizer),this.kernelConstraint=et(t.kernelConstraint),this.recurrentConstraint=et(t.recurrentConstraint),this.biasConstraint=et(t.biasConstraint),this.dropout=Se([1,Qt([0,t.dropout==null?0:t.dropout])]),this.recurrentDropout=Se([1,Qt([0,t.recurrentDropout==null?0:t.recurrentDropout])]),this.dropoutFunc=t.dropoutFunc,this.implementation=t.implementation,this.stateSize=[this.units,this.units],this.dropoutMask=null,this.recurrentDropoutMask=null}build(t){var e;t=P(t);const s=t[t.length-1];this.kernel=this.addWeight("kernel",[s,this.units*4],null,this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint),this.recurrentKernel=this.addWeight("recurrent_kernel",[this.units,this.units*4],null,this.recurrentInitializer,this.recurrentRegularizer,!0,this.recurrentConstraint);let i;if(this.useBias){if(this.unitForgetBias){const r=this.biasInitializer,o=this.units;i=new(e=class extends bt{apply(l,u){const c=r.apply([o]),d=new Ln().apply([o]),p=r.apply([o*2]);return dr(dr(c,d),p)}},e.className="CustomInit",e)}else i=this.biasInitializer;this.bias=this.addWeight("bias",[this.units*4],null,i,this.biasRegularizer,!0,this.biasConstraint)}else this.bias=null;this.built=!0}call(t,e){return m(()=>{const s=e.training==null?!1:e.training;if(t=t,t.length!==3)throw new h(`LSTMCell expects 3 input Tensors (inputs, h, c), got ${t.length}.`);let i=t[1];const r=t[2];t=t[0],0<this.dropout&&this.dropout<1&&this.dropoutMask==null&&(this.dropoutMask=ne({ones:()=>St(t),rate:this.dropout,training:s,count:4,dropoutFunc:this.dropoutFunc})),0<this.recurrentDropout&&this.recurrentDropout<1&&this.recurrentDropoutMask==null&&(this.recurrentDropoutMask=ne({ones:()=>St(i),rate:this.recurrentDropout,training:s,count:4,dropoutFunc:this.dropoutFunc}));const o=this.dropoutMask,a=this.recurrentDropoutMask;let l,u,c,d;0<this.dropout&&this.dropout<1&&(t=f(t,o[0]));let p=$t(t,this.kernel.read());0<this.recurrentDropout&&this.recurrentDropout<1&&(i=f(i,a[0])),p=C(p,$t(i,this.recurrentKernel.read())),this.useBias&&(p=It(p,this.bias.read()));const[y,k,g,w]=Jt(p,4,p.rank-1);l=this.recurrentActivation.apply(y),u=this.recurrentActivation.apply(k),c=C(f(u,r),f(l,this.activation.apply(g))),d=this.recurrentActivation.apply(w);const S=f(d,this.activation.apply(c));return[S,S,c]})}getConfig(){const t=super.getConfig(),e={units:this.units,activation:te(this.activation),recurrentActivation:te(this.recurrentActivation),useBias:this.useBias,kernelInitializer:K(this.kernelInitializer),recurrentInitializer:K(this.recurrentInitializer),biasInitializer:K(this.biasInitializer),unitForgetBias:this.unitForgetBias,kernelRegularizer:j(this.kernelRegularizer),recurrentRegularizer:j(this.recurrentRegularizer),biasRegularizer:j(this.biasRegularizer),activityRegularizer:j(this.activityRegularizer),kernelConstraint:tt(this.kernelConstraint),recurrentConstraint:tt(this.recurrentConstraint),biasConstraint:tt(this.biasConstraint),dropout:this.dropout,recurrentDropout:this.recurrentDropout,implementation:this.implementation};return Object.assign(Object.assign({},t),e)}}rn.className="LSTMCell";x(rn);class li extends Rt{constructor(t){t.implementation===0&&console.warn("`implementation=0` has been deprecated, and now defaults to `implementation=1`. Please update your layer call."),t.cell=new rn(t),super(t)}call(t,e){return m(()=>{this.cell.dropoutMask!=null&&(V(this.cell.dropoutMask),this.cell.dropoutMask=null),this.cell.recurrentDropoutMask!=null&&(V(this.cell.recurrentDropoutMask),this.cell.recurrentDropoutMask=null);const s=e==null?null:e.mask,i=e==null?null:e.training,r=e==null?null:e.initialState;return super.call(t,{mask:s,training:i,initialState:r})})}static fromConfig(t,e){return e.implmentation===0&&(e.implementation=1),new t(e)}}li.className="LSTM";x(li);class Vn extends sn{constructor(t){super(t),this.cells=t.cells}get stateSize(){const t=[];for(const e of this.cells.slice().reverse())Array.isArray(e.stateSize)?t.push(...e.stateSize):t.push(e.stateSize);return t}call(t,e){return m(()=>{t=t;let s=t.slice(1);const i=[];for(const a of this.cells.slice().reverse())Array.isArray(a.stateSize)?i.push(s.splice(0,a.stateSize.length)):i.push(s.splice(0,1));i.reverse();const r=[];let o;for(let a=0;a<this.cells.length;++a){const l=this.cells[a];s=i[a],a===0?o=[t[0]].concat(s):o=[o[0]].concat(s),o=l.call(o,e),r.push(o.slice(1))}s=[];for(const a of r.slice().reverse())s.push(...a);return[o[0]].concat(s)})}build(t){os(t)&&(t=t[0]),t=t;let e;this.cells.forEach((s,i)=>{oe(`RNNCell_${i}`,()=>{s.build(t),Array.isArray(s.stateSize)?e=s.stateSize[0]:e=s.stateSize,t=[t[0],e]})}),this.built=!0}getConfig(){const t=super.getConfig(),e=r=>({className:r.getClassName(),config:r.getConfig()}),i={cells:this.cells.map(e)};return Object.assign(Object.assign({},t),i)}static fromConfig(t,e,s={}){const i=[];for(const r of e.cells)i.push(kt(r,s));return new t({cells:i})}get trainableWeights(){if(!this.trainable)return[];const t=[];for(const e of this.cells)t.push(...e.trainableWeights);return t}get nonTrainableWeights(){const t=[];for(const e of this.cells)t.push(...e.nonTrainableWeights);if(!this.trainable){const e=[];for(const s of this.cells)e.push(...s.trainableWeights);return e.concat(t)}return t}getWeights(){const t=[];for(const e of this.cells)t.push(...e.weights);return as(t)}setWeights(t){const e=[];for(const s of this.cells){const i=s.weights.length,r=t.splice(i);for(let o=0;o<s.weights.length;++o)e.push([s.weights[o],r[o]])}Ms(e)}}Vn.className="StackedRNNCells";x(Vn);function ne(n){const{ones:t,rate:e,training:s=!1,count:i=1,dropoutFunc:r}=n,o=()=>r!=null?r(t(),e):oo(t(),e),a=()=>Qe(o,t,s);return!i||i<=1?Wt(a().clone()):Array(i).fill(void 0).map(a).map(u=>Wt(u.clone()))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */var Ef=function(n,t){var e={};for(var s in n)Object.prototype.hasOwnProperty.call(n,s)&&t.indexOf(s)<0&&(e[s]=n[s]);if(n!=null&&typeof Object.getOwnPropertySymbols=="function")for(var i=0,s=Object.getOwnPropertySymbols(n);i<s.length;i++)t.indexOf(s[i])<0&&Object.prototype.propertyIsEnumerable.call(n,s[i])&&(e[s[i]]=n[s[i]]);return e};class Ho extends Rt{constructor(t){if(t.unroll)throw new F("Unrolling is not possible with convolutional RNNs.");if(Array.isArray(t.cell))throw new F("It is not possible at the moment to stack convolutional cells.");super(t),this.inputSpec=[new Q({ndim:5})]}call(t,e){return m(()=>{if(this.cell.dropoutMask!=null&&(V(this.cell.dropoutMask),this.cell.dropoutMask=null),this.cell.recurrentDropoutMask!=null&&(V(this.cell.recurrentDropoutMask),this.cell.recurrentDropoutMask=null),e&&e.constants)throw new h("ConvRNN2D cell does not support constants");const s=e==null?null:e.mask,i=e==null?null:e.training,r=e==null?null:e.initialState;return super.call(t,{mask:s,training:i,initialState:r})})}computeOutputShape(t){let e=this.computeSingleOutputShape(t);return this.returnSequences||(e=[e[0],...e.slice(2)]),this.returnState&&(e=[e,...Array(2).fill([t[0],...e.slice(-3)])]),e}getInitialState(t){return m(()=>{const{stateSize:e}=this.cell,s=t.shape,i=this.computeSingleOutputShape(s),r=[i[0],...i.slice(2)],o=dt(r);return Array.isArray(e)?Array(e.length).fill(o):[o]})}resetStates(t,e=!1){m(()=>{if(!this.stateful)throw new Ct("Cannot call resetStates() on an RNN Layer that is not stateful.");const s=this.inputSpec[0].shape,i=this.computeSingleOutputShape(s),r=[i[0],...i.slice(2)];if(s[0]==null)throw new h("If an RNN is stateful, it needs to know its batch size. Specify the batch size of your input tensors: \n- If using a Sequential model, specify the batch size by passing a `batchInputShape` option to your first layer.\n- If using the functional API, specify the batch size by passing a `batchShape` option to your Input layer.");if(this.getStates()==null)Array.isArray(this.cell.stateSize)?this.states_=this.cell.stateSize.map(()=>dt(r)):this.states_=[dt(r)];else if(t==null)V(this.states_),this.keptStates!=null&&(V(this.keptStates),this.keptStates=[]),Array.isArray(this.cell.stateSize)?this.states_=this.cell.stateSize.map(()=>dt(r)):this.states_[0]=dt(r);else{if(Array.isArray(t)||(t=[t]),t.length!==this.states_.length)throw new h(`Layer ${this.name} expects ${this.states_.length} state(s), but it received ${t.length} state value(s). Input received: ${t}`);e?this.keptStates.push(this.states_.slice()):V(this.states_);for(let a=0;a<this.states_.length;++a){const l=t[a],u=r;if(!Et(l.shape,u))throw new h(`State ${a} is incompatible with layer ${this.name}: expected shape=${u}, received shape=${l.shape}`);this.states_[a]=l}}this.states_=this.states_.map(a=>Wt(a.clone()))})}computeSingleOutputShape(t){const{dataFormat:e,filters:s,kernelSize:i,padding:r,strides:o,dilationRate:a}=this.cell,l=e==="channelsFirst",u=t[l?3:2],c=t[l?4:3],d=Nt(u,i[0],r,o[0],a[0]),p=Nt(c,i[1],r,o[1],a[1]);return[...t.slice(0,2),...l?[s,d,p]:[d,p,s]]}}Ho.className="ConvRNN2D";class jn extends rn{constructor(t){const{filters:e,kernelSize:s,strides:i,padding:r,dataFormat:o,dilationRate:a}=t;super(Object.assign(Object.assign({},t),{units:e})),this.filters=e,nt(this.filters,"filters"),this.kernelSize=ke(s,2,"kernelSize"),this.kernelSize.forEach(l=>nt(l,"kernelSize")),this.strides=ke(i||1,2,"strides"),this.strides.forEach(l=>nt(l,"strides")),this.padding=r||"valid",pt(this.padding),this.dataFormat=o||"channelsLast",Y(this.dataFormat),this.dilationRate=ke(a||1,2,"dilationRate"),this.dilationRate.forEach(l=>nt(l,"dilationRate"))}build(t){var e;t=P(t);const s=this.dataFormat==="channelsFirst"?1:t.length-1;if(t[s]==null)throw new h(`The channel dimension of the input should be defined. Found ${t[s]}`);const i=t[s],r=4,o=this.kernelSize.concat([i,this.filters*r]);this.kernel=this.addWeight("kernel",o,null,this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint);const a=this.kernelSize.concat([this.filters,this.filters*r]);if(this.recurrentKernel=this.addWeight("recurrent_kernel",a,null,this.recurrentInitializer,this.recurrentRegularizer,!0,this.recurrentConstraint),this.useBias){let l;if(this.unitForgetBias){const u=this.biasInitializer,c=this.filters;l=new(e=class extends bt{apply(p,y){const k=u.apply([c]),g=he([c]),w=u.apply([c*2]);return Cs([k,g,w])}},e.className="CustomInit",e)}else l=this.biasInitializer;this.bias=this.addWeight("bias",[this.filters*r],null,l,this.biasRegularizer,!0,this.biasConstraint)}this.built=!0}call(t,e){return m(()=>{if(t.length!==3)throw new h(`ConvLSTM2DCell expects 3 input Tensors (inputs, h, c), got ${t.length}.`);const s=e.training||!1,i=t[0],r=t[1],o=t[2],a=4;0<this.dropout&&this.dropout<1&&this.dropoutMask==null&&(this.dropoutMask=ne({ones:()=>St(i),rate:this.dropout,training:s,count:a,dropoutFunc:this.dropoutFunc}));const l=this.dropoutMask,u=(Qi,Kn,tr)=>!Kn||!Kn[tr]?Qi:f(Kn[tr],Qi);let c=u(i,l,0),d=u(i,l,1),p=u(i,l,2),y=u(i,l,3);0<this.recurrentDropout&&this.recurrentDropout<1&&this.recurrentDropoutMask==null&&(this.recurrentDropoutMask=ne({ones:()=>St(r),rate:this.recurrentDropout,training:s,count:a,dropoutFunc:this.dropoutFunc}));const k=this.recurrentDropoutMask;let g=u(r,k,0),w=u(r,k,1),S=u(r,k,2),b=u(r,k,3);const A=3,[N,v,z,B]=Jt(this.kernel.read(),a,A),[L,$,R,ot]=this.useBias?Jt(this.bias.read(),a):[null,null,null,null];c=this.inputConv(c,N,L,this.padding),d=this.inputConv(d,v,$,this.padding),p=this.inputConv(p,z,R,this.padding),y=this.inputConv(y,B,ot,this.padding);const[Ut,Me,Oe,Vt]=Jt(this.recurrentKernel.read(),a,A);g=this.recurrentConv(g,Ut),w=this.recurrentConv(w,Me),S=this.recurrentConv(S,Oe),b=this.recurrentConv(b,Vt);const jt=this.recurrentActivation.apply(C(c,g)),ge=this.recurrentActivation.apply(C(d,w)),Re=C(f(ge,o),f(jt,this.activation.apply(C(p,S)))),Xi=f(this.recurrentActivation.apply(C(y,b)),this.activation.apply(Re));return[Xi,Xi,Re]})}getConfig(){const t=super.getConfig(),{units:e}=t,s=Ef(t,["units"]),i={filters:this.filters,kernelSize:this.kernelSize,padding:this.padding,dataFormat:this.dataFormat,dilationRate:this.dilationRate,strides:this.strides};return Object.assign(Object.assign({},s),i)}inputConv(t,e,s,i){const r=es(t,e,this.strides,i||"valid",this.dataFormat==="channelsFirst"?"NCHW":"NHWC",this.dilationRate);return s?It(r,s,this.dataFormat):r}recurrentConv(t,e){return es(t,e,1,"same",this.dataFormat==="channelsFirst"?"NCHW":"NHWC")}}jn.className="ConvLSTM2DCell";x(jn);class ui extends Ho{constructor(t){const e=new jn(t);super(Object.assign(Object.assign({},t),{cell:e}))}static fromConfig(t,e){return new t(e)}}ui.className="ConvLSTM2D";x(ui);/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */class qn extends M{constructor(t){super(t),this.rate=Math.max(Math.min(t.rate,1),0),this.noiseShape=t.noiseShape,this.seed=t.seed,this.supportsMasking=!0}getNoiseShape(t){if(this.noiseShape==null)return this.noiseShape;const e=t.shape,s=[];for(let i=0;i<this.noiseShape.length;++i)s.push(this.noiseShape[i]==null?e[i]:this.noiseShape[i]);return s}call(t,e){return m(()=>{this.invokeCallHook(t,e);const s=D(t);if(0<this.rate&&this.rate<1){const i=e.training==null?!1:e.training,r=this.getNoiseShape(s);return Qe(()=>oo(s,this.rate,r,this.seed),()=>s,i)}return t})}getConfig(){const t={rate:this.rate,noiseShape:this.noiseShape,seed:this.seed},e=super.getConfig();return Object.assign(t,e),t}dispose(){return super.dispose()}}qn.className="Dropout";x(qn);class ci extends qn{constructor(t){super(t),this.inputSpec=[{ndim:3}]}getNoiseShape(t){const e=t.shape;return[e[0],1,e[2]]}}ci.className="SpatialDropout1D";x(ci);class hi extends M{constructor(t){if(super(t),this.activation=null,this.useBias=!0,this.kernel=null,this.bias=null,this.DEFAULT_KERNEL_INITIALIZER="glorotNormal",this.DEFAULT_BIAS_INITIALIZER="zeros",t.batchInputShape==null&&t.inputShape==null&&t.inputDim!=null){let e=null;t.batchSize!=null&&(e=t.batchSize),this.batchInputShape=[e,t.inputDim]}this.units=t.units,nt(this.units,"units"),this.activation=ee(t.activation),t.useBias!=null&&(this.useBias=t.useBias),this.kernelInitializer=q(t.kernelInitializer||this.DEFAULT_KERNEL_INITIALIZER),this.biasInitializer=q(t.biasInitializer||this.DEFAULT_BIAS_INITIALIZER),this.kernelConstraint=et(t.kernelConstraint),this.biasConstraint=et(t.biasConstraint),this.kernelRegularizer=H(t.kernelRegularizer),this.biasRegularizer=H(t.biasRegularizer),this.activityRegularizer=H(t.activityRegularizer),this.supportsMasking=!0,this.inputSpec=[{minNDim:2}]}build(t){t=P(t);const e=t[t.length-1];this.kernel==null&&(this.kernel=this.addWeight("kernel",[e,this.units],null,this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint),this.useBias&&(this.bias=this.addWeight("bias",[this.units],null,this.biasInitializer,this.biasRegularizer,!0,this.biasConstraint))),this.inputSpec=[{minNDim:2,axes:{[-1]:e}}],this.built=!0}computeOutputShape(t){t=P(t);const e=t.slice();return e[e.length-1]=this.units,e}call(t,e){return m(()=>{this.invokeCallHook(t,e);const s=D(t),i=Qr(this.activation.getClassName());let r;return i!=null?r=$t(s,this.kernel.read(),i,this.bias?this.bias.read():null):(r=$t(s,this.kernel.read()),this.bias!=null&&(r=It(r,this.bias.read())),this.activation!=null&&(r=this.activation.apply(r))),r})}getConfig(){const t={units:this.units,activation:te(this.activation),useBias:this.useBias,kernelInitializer:K(this.kernelInitializer),biasInitializer:K(this.biasInitializer),kernelRegularizer:j(this.kernelRegularizer),biasRegularizer:j(this.biasRegularizer),activityRegularizer:j(this.activityRegularizer),kernelConstraint:tt(this.kernelConstraint),biasConstraint:tt(this.biasConstraint)},e=super.getConfig();return Object.assign(t,e),t}}hi.className="Dense";x(hi);class di extends M{constructor(t){t=t||{},super(t),this.inputSpec=[{minNDim:3}],this.dataFormat=t.dataFormat}computeOutputShape(t){t=P(t);for(const e of t.slice(1))if(e==null)throw new h(`The shape of the input to "Flatten" is not fully defined (got ${t.slice(1)}). Make sure to pass a complete "input_shape" or "batch_input_shape" argument to the first layer in your model.`);return[t[0],Yt(t,1)]}call(t,e){return m(()=>{this.invokeCallHook(t,e);let s=D(t);if(this.dataFormat==="channelsFirst"&&s.rank>1){const i=[0];for(let r=2;r<s.rank;++r)i.push(r);i.push(1),s=W(s,i)}return Pc(s)})}getConfig(){const t={};this.dataFormat!=null&&(t.dataFormat=this.dataFormat);const e=super.getConfig();return Object.assign(t,e),t}}di.className="Flatten";x(di);class pi extends M{constructor(t){super(t),this.supportsMasking=!0,this.activation=ee(t.activation)}call(t,e){return m(()=>{this.invokeCallHook(t,e);const s=D(t);return this.activation.apply(s)})}getConfig(){const t={activation:te(this.activation)},e=super.getConfig();return Object.assign(t,e),t}}pi.className="Activation";x(pi);class fi extends M{constructor(t){super(t),this.n=t.n,this.inputSpec=[{ndim:2}]}computeOutputShape(t){return[t[0],this.n,t[1]]}call(t,e){return m(()=>(t=D(t),_c(t,this.n)))}getConfig(){const t={n:this.n},e=super.getConfig();return Object.assign(t,e),t}}fi.className="RepeatVector";x(fi);class mi extends M{constructor(t){super(t),this.targetShape=t.targetShape;for(let e=0;e<this.targetShape.length;++e)this.isUnknown(this.targetShape[e])&&(this.targetShape[e]=null)}isUnknown(t){return t<0||t==null}fixUnknownDimension(t,e){const s="Total size of new array must be unchanged.",i=e.slice();let r=1,o=null;for(let l=0;l<i.length;++l){const u=i[l];if(this.isUnknown(u))if(o===null)o=l;else throw new h("Can only specifiy one unknown dimension.");else r*=u}const a=Yt(t);if(o!==null){if(r===0||a%r!==0)throw new h(s);i[o]=a/r}else if(a!==r)throw new h(s);return i}computeOutputShape(t){let e=!1;for(let s=0;s<t.length;++s)if(this.isUnknown(t[s])){e=!0;break}return e?t.slice(0,1).concat(this.targetShape):t.slice(0,1).concat(this.fixUnknownDimension(t.slice(1),this.targetShape))}call(t,e){return m(()=>{this.invokeCallHook(t,e);const s=D(t),i=s.shape,r=i.slice(0,1).concat(this.fixUnknownDimension(i.slice(1),this.targetShape));return I(s,r)})}getConfig(){const t={targetShape:this.targetShape},e=super.getConfig();return Object.assign(t,e),t}}mi.className="Reshape";x(mi);class gi extends M{constructor(t){if(super(t),t.dims==null)throw new Error("Required configuration field `dims` is missing during Permute constructor call.");if(!Array.isArray(t.dims))throw new Error(`Permute constructor requires \`dims\` to be an Array, but received ${t.dims} instead.`);const e=At(1,t.dims.length+1);if(!Et(t.dims.slice().sort(),e))throw new Error("Invalid permutation `dims`: "+JSON.stringify(t.dims)+" `dims` must contain consecutive integers starting from 1.");this.dims=t.dims,this.dimsIncludingBatch=[0].concat(this.dims),this.inputSpec=[new Q({ndim:this.dims.length+1})]}computeOutputShape(t){t=P(t);const e=t.slice();return this.dims.forEach((s,i)=>{e[i+1]=t[s]}),e}call(t,e){return W(D(t),this.dimsIncludingBatch)}getConfig(){const t={dims:this.dims},e=super.getConfig();return Object.assign(t,e),t}}gi.className="Permute";x(gi);class bi extends M{constructor(t){super(t??{}),this.supportsMasking=!0,t!=null?this.maskValue=t.maskValue==null?0:t.maskValue:this.maskValue=0}computeOutputShape(t){return t}getConfig(){const t=super.getConfig(),e={maskValue:this.maskValue};return Object.assign(e,t),e}computeMask(t,e){const s=D(t);return lr(ns(s,this.maskValue),-1)}call(t,e){return m(()=>{this.invokeCallHook(t,e);const s=D(t),o=lr(ns(s,this.maskValue),-1,!0);return f(s,T(o,s.dtype))})}}bi.className="Masking";x(bi);/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */class yi extends M{constructor(t){if(super(t),this.embeddings=null,this.DEFAULT_EMBEDDINGS_INITIALIZER="randomUniform",t.batchInputShape==null&&t.inputShape==null){let e=null;t.batchSize!=null&&(e=t.batchSize),t.inputLength==null?this.batchInputShape=[e,null]:this.batchInputShape=[e].concat(G(t.inputLength))}this.inputDim=t.inputDim,nt(this.inputDim,"inputDim"),this.outputDim=t.outputDim,nt(this.outputDim,"outputDim"),this.embeddingsInitializer=q(t.embeddingsInitializer||this.DEFAULT_EMBEDDINGS_INITIALIZER),this.embeddingsRegularizer=H(t.embeddingsRegularizer),this.activityRegularizer=H(t.activityRegularizer),this.embeddingsConstraint=et(t.embeddingsConstraint),this.maskZero=t.maskZero,this.supportsMasking=t.maskZero,this.inputLength=t.inputLength}build(t){this.embeddings=this.addWeight("embeddings",[this.inputDim,this.outputDim],this.dtype,this.embeddingsInitializer,this.embeddingsRegularizer,!0,this.embeddingsConstraint),this.built=!0}warnOnIncompatibleInputShape(t){}computeMask(t,e){return m(()=>this.maskZero?(t=D(t),ns(t,Z(t))):null)}computeOutputShape(t){if(t=P(t),this.inputLength==null)return[...t,this.outputDim];const e=G(this.inputLength);if(e.length!==t.length-1)throw new h(`"inputLength" is ${this.inputLength}, but received input shape has shape ${t}`);{let s=0;for(let i=0;i<e.length;++i){const r=e[i],o=t[i+1];if(r!=null&&o!=null&&r!==o)throw new h(`"inputLength" is ${this.inputLength}, but received input shape has shape ${t}`);r==null&&(e[s]=o),s++}}return[t[0],...e,this.outputDim]}call(t,e){return m(()=>{this.invokeCallHook(t,e);let s=D(t);s.dtype!=="int32"&&(s=Lt(s,"int32"));const i=ro(this.embeddings.read(),I(s,[s.size]));return I(i,P(this.computeOutputShape(s.shape)))})}getConfig(){const t={inputDim:this.inputDim,outputDim:this.outputDim,embeddingsInitializer:K(this.embeddingsInitializer),embeddingsRegularizer:j(this.embeddingsRegularizer),activityRegularizer:j(this.activityRegularizer),embeddingsConstraint:tt(this.embeddingsConstraint),maskZero:this.maskZero,inputLength:this.inputLength},e=super.getConfig();return Object.assign(t,e),t}}yi.className="Embedding";x(yi);/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */class me extends M{constructor(t){super(t||{}),this.supportsMasking=!0}mergeFunction(t){throw new F}computeElementwiseOpOutputShape(t,e){if(t==null||e==null)return null;if(t.length<e.length)return this.computeElementwiseOpOutputShape(e,t);if(e.length===0)return t;const s=t.slice(0,t.length-e.length);for(let i=0;i<e.length;++i){const r=t[t.length-e.length+i],o=e[i];if(r==null||o==null||r<0||o<0)s.push(null);else if(r===1)s.push(o);else if(o===1)s.push(r);else{if(r!==o)throw new h("Operands could not be broadcast together with shapes "+JSON.stringify(t)+" "+JSON.stringify(e));s.push(r)}}return s}build(t){if(Array.isArray(t)&&!Array.isArray(t[0])&&(t=[P(t)]),t=t,t.length<2)throw new h(`A merge layer should be called on an Array of at least 2 inputs. Got ${t.length} input(s).`);let e=[];for(const r of t)r!=null&&r[0]!==null&&e.push(r[0]);if(e=Zt(e),e.length>1)throw new h(`Can not merge tensors with different batch sizes. Got tensors with shapes: ${JSON.stringify(t)}.`);let s=t[0]==null?null:t[0].slice(1);for(let r=1;r<t.length;++r){const o=t[r]==null?null:t[r].slice(1);s=this.computeElementwiseOpOutputShape(s,o)}const i=t.map(r=>r.length);t.indexOf(null)===-1&&Zt(i).length===1?this.reshapeRequired=!1:this.reshapeRequired=!0}call(t,e){return m(()=>{if(t=t,this.reshapeRequired){const s=[],i=t.map(r=>r.rank);if(i.indexOf(null)===-1){const r=Qt(i);for(let o of t){const a=o.rank;for(let l=0;l<r-a;++l)o=Ye(o,1);s.push(o)}return this.mergeFunction(s)}else{let r=!1;for(const l of t){const u=l.rank;if(u==null){const c=l.shape,d=c[0],p=c.slice(1).concat([d]);let y=I(l,[d].concat(Yt(c.slice(1))));y=W(y,[1,0]),y=I(y,p),s.push(y),r=!0}else if(u>1){const c=At(1,u).concat([0]);s.push(W(l,c)),r=!0}else s.push(l)}let o=this.mergeFunction(s);const a=o.rank;if(r){if(a==null){const l=o.shape,u=l.length,c=l[u-1],d=[c].concat(l.slice(0,l.length-1));o=I(W(I(o,[-1,c]),[1,0]),d)}else if(a>1){const l=[a-1].concat(At(0,a-1));o=W(o,l)}}return o}}else return this.mergeFunction(t)})}computeOutputShape(t){t=t;let e;t[0]==null?e=null:e=t[0].slice(1);for(let i=1;i<t.length;++i){const r=t[i]==null?null:t[i].slice(1);e=this.computeElementwiseOpOutputShape(e,r)}let s=[];for(const i of t)i!=null&&i[0]!==null&&s.push(i[0]);return s=Zt(s),s.length===1?e=s.concat(e):e=[null].concat(e),e}computeMask(t,e){return m(()=>{if(e==null)return null;if(!Array.isArray(e))throw new h("`mask` should be an Array");if(!Array.isArray(t))throw new h("`inputs` should be an Array");if(e.length!==t.length)throw new h(`The Array 'inputs' and 'mask' are expected to have the same length, but have different lengths (${t.length} vs ${e.length})`);if(e.every(i=>i==null))return null;e=e.map(i=>i==null?i:ue(i,0));let s=e[0];for(let i=1;i<e.length-1;++i)s=Ce(s,e[i]);return s})}}class wi extends me{constructor(t){super(t)}mergeFunction(t){return m(()=>{let e=t[0].clone();for(let s=1;s<t.length;++s)e=C(e,t[s]);return e})}}wi.className="Add";x(wi);class ki extends me{constructor(t){super(t)}mergeFunction(t){return m(()=>{let e=t[0].clone();for(let s=1;s<t.length;++s)e=f(e,t[s]);return e})}}ki.className="Multiply";x(ki);class Ni extends me{constructor(t){super(t)}mergeFunction(t){return m(()=>{let e=t[0].clone();for(let s=1;s<t.length;++s)e=C(e,t[s]);return f(1/t.length,e)})}}Ni.className="Average";x(Ni);class xi extends me{constructor(t){super(t)}mergeFunction(t){return m(()=>{let e=t[0];for(let s=1;s<t.length;++s)e=ze(e,t[s]);return e})}}xi.className="Maximum";x(xi);class Si extends me{constructor(t){super(t)}mergeFunction(t){return m(()=>{let e=t[0];for(let s=1;s<t.length;++s)e=Zr(e,t[s]);return e})}}Si.className="Minimum";x(Si);class Ai extends me{constructor(t){super(t),this.DEFAULT_AXIS=-1,t==null&&(t={}),this.axis=t.axis==null?this.DEFAULT_AXIS:t.axis,this.supportsMasking=!0,this.reshapeRequired=!1}build(t){if(!(Array.isArray(t)&&Array.isArray(t[0]))||t.length===1)throw new h("A `Concatenate` layer should be called on a list of at least 2 inputs");t=t;let e=!0;for(const i of t)if(i!=null){e=!1;break}if(e)return;const s=[];for(let i=0;i<t.length;++i){const r=t[i].slice();r.splice(this.axis,1);let o=!1;for(const a of s)if(Et(a,r)){o=!0;break}o||s.push(r)}if(s.length>1)throw new h("A `Concatenate` layer requires inputs with matching shapes except for the concat axis. Got input shapes: "+JSON.stringify(t))}mergeFunction(t){return m(()=>Cs(t,this.axis))}computeOutputShape(t){if(!(Array.isArray(t)&&Array.isArray(t[0])))throw new h("A `Concatenate` layer should be called on a list of inputs.");const e=t,s=e[0].slice(),i=this.axis<0?s.length+this.axis:this.axis;for(const r of e.slice(1)){if(s[i]==null||r[i]==null){s[i]=null;break}s[i]+=r[i]}return s}computeMask(t,e){if(e==null)return null;if(!Array.isArray(e))throw new h("`mask` should be an array for Concatenate");if(!Array.isArray(t))throw new h("`inputs` should be an array for Concatenate");if(e.length!==t.length)throw new h(`Mismatch in the length of mask (${e.length}) and the legnth of inputs (${t.length})`);return m(()=>{let s=!0;if(e.forEach(o=>{if(o!=null){s=!1;return}}),s)return null;const i=[];for(let o=0;o<t.length;++o)e[o]==null?i.push(T(St(t[o]),"bool")):e[o].rank<t[o].rank?i.push(ue(e[o],-1)):i.push(e[o]);const r=vn(i,this.axis);return fc(r,-1,!1)})}getConfig(){const t={axis:this.axis},e=super.getConfig();return Object.assign(t,e),t}}Ai.className="Concatenate";x(Ai);function Be(n,t){for(;n<0;)n+=t;return n}function Ff(n,t,e){if(n.shape.length>3||t.shape.length>3)throw new F("batchDot is not implemented for tensors of 4D or higher rank yet");if(E(n.shape.length>=2,()=>`batchDot requires the rank of x to be >= 2, but got ${n.shape.length}`),E(n.shape.length>=2,()=>`batchDot requires the rank of y to be >= 2, but got ${t.shape.length}`),typeof e=="number"&&(e=[e,e]),n.dtype==="complex64"||t.dtype==="complex64")throw new F("batchDot is not implemented for complex64-type Tensors yet.");const s=n.shape.length,i=t.shape.length;e==null&&(e=[s-1,i-2]);const r=e;return m(()=>{let o;if(s>i){o=s-i;const l=[];for(let u=0;u<o;++u)l.push(1);t=I(t,t.shape.concat(l))}else if(i>s){o=i-s;const l=[];for(let u=0;u<o;++u)l.push(1);n=I(n,n.shape.concat(l))}else o=0;let a;if(n.shape.length===2&&t.shape.length===2)r[0]===r[1]?a=O(f(n,t),r[0]):a=O(f(W(n,[1,0]),t),r[1]);else{const l=r[0]!==n.shape.length-1,u=r[1]===t.shape.length-1;a=_t(n,t,l,u)}if(o>0){let l;s>i?l=s+i-3:l=s-1;const u=[];for(let c=l;c<l+o;++c)u.push(c);a=Ns(a,u)}return a.shape.length===1&&(a=ue(a,1)),a})}class vi extends me{constructor(t){super(t),this.axes=t.axes,this.normalize=t.normalize==null?!1:t.normalize,this.supportsMasking=!0,this.reshapeRequired=!1}build(t){E(Array.isArray(t)&&t.length===2&&Array.isArray(t[0])&&Array.isArray(t[1]),()=>"A `Dot` layer should be called on a list of exactly 2 inputs.");const e=t[0],s=t[1];if(e.length>3||s.length>3)throw new F("Dot layer does not support tensors of 4D or higher rank yet.");const i=this.interpretAxes(e,s);if(e[i[0]]!==s[i[1]])throw new h(`Dimension incompatibility: ${e[i[0]]} !== ${s[i[1]]}`)}mergeFunction(t){if(t.length!==2)throw new h(`A \`Dot\` layer must be called on exactly 2 inputs, but received ${t.length} input(s).`);let e=t[0],s=t[1],i;return Array.isArray(this.axes)?i=this.axes.map((r,o)=>Be(r,t[o].shape.length)):i=[Be(this.axes,e.shape.length),Be(this.axes,s.shape.length)],this.normalize&&(e=kn(e,i[0]),s=kn(s,i[1])),Ff(e,s,i)}interpretAxes(t,e){let s;return Array.isArray(this.axes)?s=this.axes:s=[Be(this.axes,t.length),Be(this.axes,e.length)],s}computeOutputShape(t){E(Array.isArray(t)&&t.length===2&&Array.isArray(t[0])&&Array.isArray(t[1]),()=>"A `Dot` layer should be called on a list of exactly 2 inputs.");const e=t[0].slice(),s=t[1].slice();if(e.length>3||s.length>3)throw new F("Dot layer does not support tensors of 4D or higher rank yet.");const i=this.interpretAxes(e,s);e.splice(i[0],1),s.splice(i[1],1),s.splice(0,1);const r=e.concat(s);return r.length===1&&r.push(1),r}computeMask(t,e){return null}getConfig(){const t={axes:this.axes,normalize:this.normalize},e=super.getConfig();return Object.assign(t,e),t}}vi.className="Dot";x(vi);/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */class Ii extends M{constructor(t){super(t),this.supportsMasking=!0,this.stddev=t.stddev}computeOutputShape(t){return t}getConfig(){const t=super.getConfig(),e={stddev:this.stddev};return Object.assign(e,t),e}call(t,e){return m(()=>{this.invokeCallHook(t,e);const s=D(t);return Qe(()=>C(Dn(s.shape,0,this.stddev),s),()=>s,e.training||!1)})}}Ii.className="GaussianNoise";x(Ii);class Ci extends M{constructor(t){super(t),this.supportsMasking=!0,this.rate=t.rate}computeOutputShape(t){return t}getConfig(){const t=super.getConfig(),e={rate:this.rate};return Object.assign(e,t),e}call(t,e){return m(()=>{this.invokeCallHook(t,e);const s=D(t);return this.rate>0&&this.rate<1?Qe(()=>{const r=Math.sqrt(this.rate/(1-this.rate));return f(s,Dn(s.shape,1,r))},()=>s,e.training||!1):s})}}Ci.className="GaussianDropout";x(Ci);class Ti extends M{constructor(t){super(t),this.supportsMasking=!0,this.rate=t.rate,this.noiseShape=t.noiseShape}_getNoiseShape(t){return this.noiseShape||D(t).shape}computeOutputShape(t){return t}getConfig(){const t=super.getConfig(),e={rate:this.rate};return Object.assign(e,t),e}call(t,e){return m(()=>{if(this.rate<1&&this.rate>0){const s=this._getNoiseShape(t);return Qe(()=>{const r=D(t),a=-1.6732632423543772*1.0507009873554805;let l=Ke(In(s),this.rate);l=Lt(l,"float32");const u=((1-this.rate)*(1+this.rate*a**2))**-.5,c=-u*a*this.rate,d=C(f(r,l),f(C(l,-1),a));return C(f(d,u),c)},()=>D(t),e.training||!1)}return t})}}Ti.className="AlphaDropout";x(Ti);/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */function je(n,t,e,s,i,r=.001){let o;if(n.rank===2)o=mc(n,t,e,s,i,r);else if(n.rank===3)o=gc(n,t,e,s,i,r);else if(n.rank===4)o=bc(n,t,e,s,i,r);else throw new F(`batchNormalization is not implemented for array of rank ${n.rank} yet`);return o}function Mf(n,t,e,s,i=.001){return m(()=>{const r=Ss(n,s),o=r.mean,a=r.variance;return[je(n,o,a,e,t,i),o,a]})}function Of(n,t,e,s,i=.001){return m(()=>{const r=Ss(n,s),o=r.mean,a=r.variance,l=[];for(const k of At(0,n.rank))s.indexOf(k)!==-1?l.push(1):l.push(n.shape[k]);const u=I(o,l),c=I(a,l),d=t==null?null:I(t,l),p=e==null?null:I(e,l);return[je(n,u,c,p,d,i),o,a]})}function Rf(n,t,e,s,i=.001){return Et(s.slice().sort(),At(0,n.rank-1))?Mf(n,t,e,s,i):Of(n,t,e,s,i)}class zi extends M{constructor(t){t==null&&(t={}),super(t),this.supportsMasking=!0,this.axis=t.axis==null?-1:t.axis,this.momentum=t.momentum==null?.99:t.momentum,this.epsilon=t.epsilon==null?.001:t.epsilon,this.center=t.center==null?!0:t.center,this.scale=t.scale==null?!0:t.scale,this.betaInitializer=q(t.betaInitializer||"zeros"),this.gammaInitializer=q(t.gammaInitializer||"ones"),this.movingMeanInitializer=q(t.movingMeanInitializer||"zeros"),this.movingVarianceInitializer=q(t.movingVarianceInitializer||"ones"),this.betaConstraint=et(t.betaConstraint),this.gammaConstraint=et(t.gammaConstraint),this.betaRegularizer=H(t.betaRegularizer),this.gammaRegularizer=H(t.gammaRegularizer)}build(t){t=P(t);const e=this.axis>=0?this.axis:this.axis+t.length,s=t[e];if(s==null)throw new h(`Axis ${e} of input tensor should have a defined dimension but the layer received an input with shape ${JSON.stringify(t)}.`);this.inputSpec=[new Q({ndim:t.length,axes:{[e]:s}})];const i=[s];this.scale&&(this.gamma=this.addWeight("gamma",i,null,this.gammaInitializer,this.gammaRegularizer,!0,this.gammaConstraint)),this.center&&(this.beta=this.addWeight("beta",i,null,this.betaInitializer,this.betaRegularizer,!0,this.betaConstraint)),this.movingMean=this.addWeight("moving_mean",i,null,this.movingMeanInitializer,null,!1),this.movingVariance=this.addWeight("moving_variance",i,null,this.movingVarianceInitializer,null,!1),this.built=!0}call(t,e){return m(()=>{const s=e.training==null?!1:e.training,i=D(t),r=i.shape,o=r.length,a=At(0,o),l=this.axis>=0?this.axis:this.axis+o;a.splice(l,1);const u=ce(1,o);u[l]=r[l];const c=a.slice();c.sort();const d=!Et(c,At(0,o).slice(0,o-1)),p=()=>{if(d){const b=I(this.movingMean.read(),u),A=I(this.movingVariance.read(),u),N=this.center?I(this.beta.read(),u):null,v=this.scale?I(this.gamma.read(),u):null;return je(i,b,A,N,v,this.epsilon)}else return je(i,this.movingMean.read(),this.movingVariance.read(),this.beta==null?null:this.beta.read(),this.gamma==null?null:this.gamma.read(),this.epsilon)};if(!s)return p();const[y,k,g]=Rf(i,this.gamma.read(),this.beta.read(),a,this.epsilon),w=(b,A,N)=>{m(()=>{const v=1-N,z=b.read(),B=f(U(z,A),v);b.write(U(z,B))})};return(()=>{w(this.movingMean,k,this.momentum),w(this.movingVariance,g,this.momentum)})(),y})}getConfig(){const t={axis:this.axis,momentum:this.momentum,epsilon:this.epsilon,center:this.center,scale:this.scale,betaInitializer:K(this.betaInitializer),gammaInitializer:K(this.gammaInitializer),movingMeanInitializer:K(this.movingMeanInitializer),movingVarianceInitializer:K(this.movingVarianceInitializer),betaRegularizer:j(this.betaRegularizer),gammaRegularizer:j(this.gammaRegularizer),betaConstraint:tt(this.betaConstraint),gammaConstraint:tt(this.gammaConstraint)},e=super.getConfig();return Object.assign(t,e),t}}zi.className="BatchNormalization";x(zi);class Di extends M{constructor(t){if(t==null&&(t={}),super(t),this.axis=t.axis==null?-1:t.axis,typeof this.axis=="number"){if(!Number.isInteger(this.axis))throw new Error(`Expected axis to be an integer, but received ${this.axis}`)}else if(Array.isArray(this.axis)){for(const e of this.axis)if(!Number.isInteger(e))throw new Error(`Expected axis to be an array of integers, but received ${JSON.stringify(this.axis)}`)}else throw new Error(`Expected axis to be an integer or an array of integers, but received ${JSON.stringify(this.axis)}`);this.epsilon=t.epsilon==null?.001:t.epsilon,this.center=t.center==null?!0:t.center,this.scale=t.scale==null?!0:t.scale,this.betaInitializer=q(t.betaInitializer||"zeros"),this.gammaInitializer=q(t.gammaInitializer||"ones"),this.betaRegularizer=H(t.betaRegularizer),this.gammaRegularizer=H(t.gammaRegularizer),this.supportsMasking=!0}build(t){t=P(t);const e=t.length;typeof this.axis=="number"&&(this.axis=[this.axis]);for(let r=0;r<this.axis.length;++r)this.axis[r]<0&&(this.axis[r]+=e);for(const r of this.axis)if(r<0||r>=e)throw new Error(`Invalid axis: ${r}`);if(this.axis.length!==Zt(this.axis).length)throw new Error(`Found duplicate axes in: ${this.axis}`);const s=this.axis.map(r=>t[r]),i=!0;this.scale?this.gamma=this.addWeight("gamma",s,"float32",this.gammaInitializer,this.gammaRegularizer,i):this.gamma=null,this.center?this.beta=this.addWeight("beta",s,"float32",this.betaInitializer,this.betaRegularizer,i):this.beta=null,this.built=!0}call(t,e){const s=D(t),i=s.shape,r=i.length;return m(()=>{let{mean:a,variance:l}=Ss(s,this.axis,!0);const u=ce(1,r);for(const g of this.axis)u[g]=i[g];const c=g=>g!=null&&g.shape.length!==r?I(g,u):g;let d=this.scale?c(this.gamma.read()):null,p=this.center?c(this.beta.read()):null;const y=[],k=[];for(let g=0;g<r;++g)this.axis.indexOf(g)!==-1?(y.push(i[g]),k.push(1)):(y.push(1),k.push(i[g]));return a=we(a,y),l=we(l,y),d!=null&&(d=we(d,k)),p!=null&&(p=we(p,k)),je(s,a,l,p,d,this.epsilon)})}getConfig(){const t={axis:this.axis,epsilon:this.epsilon,center:this.center,scale:this.scale,betaInitializer:K(this.betaInitializer),gammaInitializer:K(this.gammaInitializer),betaRegularizer:j(this.betaRegularizer),gammaRegularizer:j(this.gammaRegularizer)},e=super.getConfig();return Object.assign(t,e),t}}Di.className="LayerNormalization";x(Di);/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */function _f(n,t,e){return m(()=>{if(n.rank!==4)throw new h(`temporalPadding expects input tensor to be 4-D, but received a ${n.rank}-D tensor.`);if(t==null&&(t=[[1,1],[1,1]]),t.length!==2||t[0].length!==2||t[1].length!==2)throw new h("spatial2dPadding expects `padding` to be an Array of two Arrays, each of which is an Array of two integers.");if(e==null&&(e=vt()),e!=="channelsLast"&&e!=="channelsFirst")throw new h(`Unknown data format: ${e}. Supported data formats are 'channelsLast' and 'channelsFirst.`);let s;return e==="channelsFirst"?s=[[0,0],[0,0],t[0],t[1]]:s=[[0,0],t[0],t[1],[0,0]],Kr(n,s)})}class Li extends M{constructor(t){if(t==null&&(t={}),super(t),this.dataFormat=t.dataFormat==null?vt():t.dataFormat,t.padding==null)this.padding=[[1,1],[1,1]];else if(typeof t.padding=="number")this.padding=[[t.padding,t.padding],[t.padding,t.padding]];else{if(t.padding=t.padding,t.padding.length!==2)throw new h(`ZeroPadding2D expects padding to be a length-2 array, but received a length-${t.padding.length} array.`);let e,s;if(typeof t.padding[0]=="number")e=[t.padding[0],t.padding[0]],s=[t.padding[1],t.padding[1]];else{if(t.padding=t.padding,t.padding[0].length!==2)throw new h(`ZeroPadding2D expects height padding to be a length-2 array, but received a length-${t.padding[0].length} array.`);if(e=t.padding[0],t.padding[1].length!==2)throw new h(`ZeroPadding2D expects width padding to be a length-2 array, but received a length-${t.padding[1].length} array.`);s=t.padding[1]}this.padding=[e,s]}this.inputSpec=[new Q({ndim:4})]}computeOutputShape(t){t=P(t);let e,s;return this.dataFormat==="channelsFirst"?(t[2]!=null&&t[2]>=0?e=t[2]+this.padding[0][0]+this.padding[0][1]:e=null,t[3]!=null&&t[3]>=0?s=t[3]+this.padding[1][0]+this.padding[1][1]:s=null,[t[0],t[1],e,s]):(t[1]!=null&&t[1]>=0?e=t[1]+this.padding[0][0]+this.padding[0][1]:e=null,t[2]!=null&&t[2]>=0?s=t[2]+this.padding[1][0]+this.padding[1][1]:s=null,[t[0],e,s,t[3]])}call(t,e){return m(()=>_f(D(t),this.padding,this.dataFormat))}getConfig(){const t={padding:this.padding,dataFormat:this.dataFormat},e=super.getConfig();return Object.assign(t,e),t}}Li.className="ZeroPadding2D";x(Li);/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */function Hn(n,t,e,s,i,r){return m(()=>{Y(i),eo(r),pt(s),e==null&&(e=[1,1]),s==null&&(s="valid"),i==null&&(i=vt()),r==null&&(r="max"),n=Qs(n,i);let o;const a=s==="same"?"same":"valid";return r==="max"?o=yc(n,t,e,a):o=wc(n,t,e,a),i==="channelsFirst"&&(o=W(o,[0,3,1,2])),o})}function Ko(n,t,e,s,i,r){return m(()=>{Y(i),eo(r),pt(s),e==null&&(e=[1,1,1]),s==null&&(s="valid"),i==null&&(i=vt()),r==null&&(r="max"),n=Uo(n,i);let o;const a=s==="same"?"same":"valid";return r==="max"?o=kc(n,t,e,a):o=Nc(n,t,e,a),i==="channelsFirst"&&(o=W(o,[0,4,1,2,3])),o})}class Jo extends M{constructor(t){if(t.poolSize==null&&(t.poolSize=2),super(t),typeof t.poolSize=="number")this.poolSize=[t.poolSize];else if(Array.isArray(t.poolSize)&&t.poolSize.length===1&&typeof t.poolSize[0]=="number")this.poolSize=t.poolSize;else throw new h(`poolSize for 1D convolutional layer must be a number or an Array of a single number, but received ${JSON.stringify(t.poolSize)}`);if(nt(this.poolSize,"poolSize"),t.strides==null)this.strides=this.poolSize;else if(typeof t.strides=="number")this.strides=[t.strides];else if(Array.isArray(t.strides)&&t.strides.length===1&&typeof t.strides[0]=="number")this.strides=t.strides;else throw new h(`strides for 1D convolutional layer must be a number or an Array of a single number, but received ${JSON.stringify(t.strides)}`);nt(this.strides,"strides"),this.padding=t.padding==null?"valid":t.padding,pt(this.padding),this.inputSpec=[new Q({ndim:3})]}computeOutputShape(t){t=P(t);const e=Nt(t[1],this.poolSize[0],this.padding,this.strides[0]);return[t[0],e,t[2]]}call(t,e){return m(()=>{this.invokeCallHook(t,e),t=Ye(D(t),2);const s=this.poolingFunction(D(t),[this.poolSize[0],1],[this.strides[0],1],this.padding,"channelsLast");return Ns(s,[2])})}getConfig(){const t={poolSize:this.poolSize,padding:this.padding,strides:this.strides},e=super.getConfig();return Object.assign(t,e),t}}class $i extends Jo{constructor(t){super(t)}poolingFunction(t,e,s,i,r){return Y(r),pt(i),Hn(t,e,s,i,r,"max")}}$i.className="MaxPooling1D";x($i);class Ei extends Jo{constructor(t){super(t)}poolingFunction(t,e,s,i,r){return Y(r),pt(i),Hn(t,e,s,i,r,"avg")}}Ei.className="AveragePooling1D";x(Ei);class Zo extends M{constructor(t){if(t.poolSize==null&&(t.poolSize=[2,2]),super(t),this.poolSize=Array.isArray(t.poolSize)?t.poolSize:[t.poolSize,t.poolSize],t.strides==null)this.strides=this.poolSize;else if(Array.isArray(t.strides)){if(t.strides.length!==2)throw new h(`If the strides property of a 2D pooling layer is an Array, it is expected to have a length of 2, but received length ${t.strides.length}.`);this.strides=t.strides}else this.strides=[t.strides,t.strides];nt(this.poolSize,"poolSize"),nt(this.strides,"strides"),this.padding=t.padding==null?"valid":t.padding,this.dataFormat=t.dataFormat==null?"channelsLast":t.dataFormat,Y(this.dataFormat),pt(this.padding),this.inputSpec=[new Q({ndim:4})]}computeOutputShape(t){t=P(t);let e=this.dataFormat==="channelsFirst"?t[2]:t[1],s=this.dataFormat==="channelsFirst"?t[3]:t[2];return e=Nt(e,this.poolSize[0],this.padding,this.strides[0]),s=Nt(s,this.poolSize[1],this.padding,this.strides[1]),this.dataFormat==="channelsFirst"?[t[0],t[1],e,s]:[t[0],e,s,t[3]]}call(t,e){return m(()=>(this.invokeCallHook(t,e),this.poolingFunction(D(t),this.poolSize,this.strides,this.padding,this.dataFormat)))}getConfig(){const t={poolSize:this.poolSize,padding:this.padding,strides:this.strides,dataFormat:this.dataFormat},e=super.getConfig();return Object.assign(t,e),t}}class Fi extends Zo{constructor(t){super(t)}poolingFunction(t,e,s,i,r){return Y(r),pt(i),Hn(t,e,s,i,r,"max")}}Fi.className="MaxPooling2D";x(Fi);class Mi extends Zo{constructor(t){super(t)}poolingFunction(t,e,s,i,r){return Y(r),pt(i),Hn(t,e,s,i,r,"avg")}}Mi.className="AveragePooling2D";x(Mi);class Yo extends M{constructor(t){if(t.poolSize==null&&(t.poolSize=[2,2,2]),super(t),this.poolSize=Array.isArray(t.poolSize)?t.poolSize:[t.poolSize,t.poolSize,t.poolSize],t.strides==null)this.strides=this.poolSize;else if(Array.isArray(t.strides)){if(t.strides.length!==3)throw new h(`If the strides property of a 3D pooling layer is an Array, it is expected to have a length of 3, but received length ${t.strides.length}.`);this.strides=t.strides}else this.strides=[t.strides,t.strides,t.strides];nt(this.poolSize,"poolSize"),nt(this.strides,"strides"),this.padding=t.padding==null?"valid":t.padding,this.dataFormat=t.dataFormat==null?"channelsLast":t.dataFormat,Y(this.dataFormat),pt(this.padding),this.inputSpec=[new Q({ndim:5})]}computeOutputShape(t){t=P(t);let e=this.dataFormat==="channelsFirst"?t[2]:t[1],s=this.dataFormat==="channelsFirst"?t[3]:t[2],i=this.dataFormat==="channelsFirst"?t[4]:t[3];return e=Nt(e,this.poolSize[0],this.padding,this.strides[0]),s=Nt(s,this.poolSize[1],this.padding,this.strides[1]),i=Nt(i,this.poolSize[2],this.padding,this.strides[2]),this.dataFormat==="channelsFirst"?[t[0],t[1],e,s,i]:[t[0],e,s,i,t[4]]}call(t,e){return m(()=>(this.invokeCallHook(t,e),this.poolingFunction(D(t),this.poolSize,this.strides,this.padding,this.dataFormat)))}getConfig(){const t={poolSize:this.poolSize,padding:this.padding,strides:this.strides,dataFormat:this.dataFormat},e=super.getConfig();return Object.assign(t,e),t}}class Oi extends Yo{constructor(t){super(t)}poolingFunction(t,e,s,i,r){return Y(r),pt(i),Ko(t,e,s,i,r,"max")}}Oi.className="MaxPooling3D";x(Oi);class Ri extends Yo{constructor(t){super(t)}poolingFunction(t,e,s,i,r){return Y(r),pt(i),Ko(t,e,s,i,r,"avg")}}Ri.className="AveragePooling3D";x(Ri);class Xo extends M{constructor(t){super(t),this.inputSpec=[new Q({ndim:3})]}computeOutputShape(t){return[t[0],t[2]]}call(t,e){throw new F}}class _i extends Xo{constructor(t){super(t||{})}call(t,e){return m(()=>{const s=D(t);return st(s,1)})}}_i.className="GlobalAveragePooling1D";x(_i);class Bi extends Xo{constructor(t){super(t||{})}call(t,e){return m(()=>{const s=D(t);return Ge(s,1)})}}Bi.className="GlobalMaxPooling1D";x(Bi);class Qo extends M{constructor(t){super(t),this.dataFormat=t.dataFormat==null?"channelsLast":t.dataFormat,Y(this.dataFormat),this.inputSpec=[new Q({ndim:4})]}computeOutputShape(t){return t=t,this.dataFormat==="channelsLast"?[t[0],t[3]]:[t[0],t[1]]}call(t,e){throw new F}getConfig(){const t={dataFormat:this.dataFormat},e=super.getConfig();return Object.assign(t,e),t}}class Pi extends Qo{call(t,e){return m(()=>{const s=D(t);return this.dataFormat==="channelsLast"?st(s,[1,2]):st(s,[2,3])})}}Pi.className="GlobalAveragePooling2D";x(Pi);class Wi extends Qo{call(t,e){return m(()=>{const s=D(t);return this.dataFormat==="channelsLast"?Ge(s,[1,2]):Ge(s,[2,3])})}}Wi.className="GlobalMaxPooling2D";x(Wi);/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */class ta extends M{constructor(t){super(t),this.layer=t.layer}build(t){this.built=!0}get trainable(){return this.layer!=null?this.layer.trainable:!1}set trainable(t){this.layer!=null&&(this.layer.trainable=t)}get trainableWeights(){return this.layer.trainableWeights}get nonTrainableWeights(){return this.layer.nonTrainableWeights}get updates(){return this.layer._updates}get losses(){return this.layer.losses}getWeights(){return this.layer.getWeights()}setWeights(t){this.layer.setWeights(t)}getConfig(){const t={layer:{className:this.layer.getClassName(),config:this.layer.getConfig()}},e=super.getConfig();return Object.assign(t,e),t}setFastWeightInitDuringBuild(t){super.setFastWeightInitDuringBuild(t),this.layer!=null&&this.layer.setFastWeightInitDuringBuild(t)}static fromConfig(t,e,s={}){const i=e.layer,r=kt(i,s);delete e.layer;const o={layer:r};return Object.assign(o,e),new t(o)}}class Gi extends ta{constructor(t){super(t),this.supportsMasking=!0}build(t){if(t=P(t),t.length<3)throw new h(`TimeDistributed layer expects an input shape >= 3D, but received input shape ${JSON.stringify(t)}`);this.inputSpec=[{shape:t}];const e=[t[0]].concat(t.slice(2));this.layer.built||(this.layer.build(e),this.layer.built=!0),super.build(t)}computeOutputShape(t){t=P(t);const e=[t[0]].concat(t.slice(2)),s=this.layer.computeOutputShape(e),i=t[1];return[s[0],i].concat(s.slice(1))}call(t,e){return m(()=>(t=D(t),qo((o,a)=>[D(this.layer.call(o,e)),[]],t,[],!1,null,null,!1,!0)[1]))}}Gi.className="TimeDistributed";x(Gi);function Bf(n){pe(Ec,"BidirectionalMergeMode",n)}const Pf="concat";class Ui extends ta{constructor(t){super(t);const e=t.layer.getConfig(),s={};s.className=t.layer.getClassName(),s.config=e,this.forwardLayer=kt(s),e.goBackwards=e.goBackwards!==!0;const i={};if(i.className=t.layer.getClassName(),i.config=e,this.backwardLayer=kt(i),this.forwardLayer.name="forward_"+this.forwardLayer.name,this.backwardLayer.name="backward_"+this.backwardLayer.name,this.mergeMode=t.mergeMode===void 0?Pf:t.mergeMode,Bf(this.mergeMode),t.weights)throw new F("weights support is not implemented for Bidirectional layer yet.");this._stateful=t.layer.stateful,this.returnSequences=t.layer.returnSequences,this.returnState=t.layer.returnState,this.supportsMasking=!0,this._trainable=!0,this.inputSpec=t.layer.inputSpec,this.numConstants=null}get trainable(){return this._trainable}set trainable(t){this._trainable=t,this.forwardLayer!=null&&(this.forwardLayer.trainable=t),this.backwardLayer!=null&&(this.backwardLayer.trainable=t)}getWeights(){return this.forwardLayer.getWeights().concat(this.backwardLayer.getWeights())}setWeights(t){const e=t.length,s=Math.floor(e/2);this.forwardLayer.setWeights(t.slice(0,s)),this.backwardLayer.setWeights(t.slice(s))}computeOutputShape(t){let e=this.forwardLayer.computeOutputShape(t);Array.isArray(e)&&Array.isArray(e[0])||(e=[e]),e=e;let s,i,r;return this.returnState&&(r=e.slice(1)),s=e[0],s=s,this.mergeMode==="concat"?(s[s.length-1]*=2,i=[s]):this.mergeMode==null?i=[s,s.slice()]:i=[s],this.returnState?this.mergeMode==null?i.concat(r).concat(r.slice()):[s].concat(r).concat(r.slice()):lt(i)}apply(t,e){let s=e==null?null:e.initialState,i=e==null?null:e.constants;e==null&&(e={});const r=jo(t,s,i,this.numConstants);if(t=r.inputs,s=r.initialState,i=r.constants,Array.isArray(t)&&(s=t.slice(1),t=t[0]),(s==null||s.length===0)&&i==null)return super.apply(t,e);const o=[],a=[];if(s!=null){const u=s.length;if(u%2>0)throw new h("When passing `initialState` to a Bidrectional RNN, the state should be an Array containing the states of the underlying RNNs.");e.initialState=s,o.push(...s);const c=s.map(d=>new Q({shape:d.shape}));this.forwardLayer.stateSpec=c.slice(0,u/2),this.backwardLayer.stateSpec=c.slice(u/2),a.push(...c)}if(i!=null)throw new F("Support for constants in Bidirectional layers is not implemented yet.");const l=o[0]instanceof Mt;for(const u of o)if(u instanceof Mt!==l)throw new h("The initial state of a Bidirectional layer cannot be specified as a mix of symbolic and non-symbolic tensors");if(l){const u=[t].concat(o),c=this.inputSpec.concat(a),d=this.inputSpec;this.inputSpec=c;const p=super.apply(u,e);return this.inputSpec=d,p}else return super.apply(t,e)}call(t,e){return m(()=>{const s=e.initialState;let i,r;if(s==null)i=this.forwardLayer.call(t,e),r=this.backwardLayer.call(t,e);else{const l=s.slice(0,s.length/2),u=s.slice(s.length/2);i=this.forwardLayer.call(t,Object.assign(e,{initialState:l})),r=this.backwardLayer.call(t,Object.assign(e,{initialState:u}))}let o;this.returnState&&(Array.isArray(i)&&(o=i.slice(1).concat(r.slice(1))),i=i[0],r=r[0]),this.returnSequences&&(r=fn(r,1));let a;return this.mergeMode==="concat"?a=Cs([i,r]):this.mergeMode==="sum"?a=C(i,r):this.mergeMode==="ave"?a=f(.5,C(i,r)):this.mergeMode==="mul"?a=f(i,r):this.mergeMode==null&&(a=[i,r]),this.returnState?this.mergeMode==null?a.concat(o):[a].concat(o):a})}resetStates(t){this.forwardLayer.resetStates(),this.backwardLayer.resetStates()}build(t){oe(this.forwardLayer.name,()=>{this.forwardLayer.build(t)}),oe(this.backwardLayer.name,()=>{this.backwardLayer.build(t)}),this.built=!0}computeMask(t,e){Array.isArray(e)&&(e=e[0]);let s;if(this.returnSequences?this.mergeMode==null?s=[e,e]:s=e:this.mergeMode==null?s=[null,null]:s=null,this.returnState){const r=this.forwardLayer.states.map(o=>null);return Array.isArray(s)?s.concat(r).concat(r):[s].concat(r).concat(r)}else return s}get trainableWeights(){return this.forwardLayer.trainableWeights.concat(this.backwardLayer.trainableWeights)}get nonTrainableWeights(){return this.forwardLayer.nonTrainableWeights.concat(this.backwardLayer.nonTrainableWeights)}setFastWeightInitDuringBuild(t){super.setFastWeightInitDuringBuild(t),this.forwardLayer!=null&&this.forwardLayer.setFastWeightInitDuringBuild(t),this.backwardLayer!=null&&this.backwardLayer.setFastWeightInitDuringBuild(t)}getConfig(){const t={mergeMode:this.mergeMode},e=super.getConfig();return Object.assign(t,e),t}static fromConfig(t,e){const s=kt(e.layer);if(delete e.layer,e.numConstants!=null)throw new F("Deserialization of a Bidirectional layer with numConstants present is not supported yet.");const i=e;return i.layer=s,new t(i)}}Ui.className="Bidirectional";x(Ui);/**
 * @license
 * Copyright 2022 CodeSmith LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */class Vi extends M{constructor(t){super(t),this.scale=t.scale,t.offset?this.offset=t.offset:this.offset=0}getConfig(){const t={scale:this.scale,offset:this.offset},e=super.getConfig();return Object.assign(t,e),t}call(t,e){return m(()=>(t=D(t),t.dtype!=="float32"&&(t=Lt(t,"float32")),C(f(t,this.scale),this.offset)))}}Vi.className="Rescaling";x(Vi);/**
 * @license
 * Copyright 2022 CodeSmith LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */const{resizeBilinear:Wf,cropAndResize:Gf}=Pt;class ji extends M{constructor(t){super(t),this.height=t.height,this.width=t.width}centerCrop(t,e,s,i,r,o,a,l){return m(()=>{let u,c=!1;const d=e/o,p=s/a,y=(i+e)/o,k=(r+s)/a,g=[d,p,y,k],w=[];t.rank===3?(c=!0,u=Tn([t])):u=t;for(let v=0;v<u.shape[0];v++)w.push(g);const S=xc(w,[w.length,4]),b=Sc(0,w.length,1,"int32"),N=Gf(u,S,b,[i,r],"nearest");return Lt(c?D(pn(N)):N,l)})}upsize(t,e,s,i){return m(()=>{const r=Wf(t,[e,s]);return Lt(r,i)})}call(t,e){return m(()=>{const s=D(t),i=s.dtype,r=s.shape,o=r[r.length-3],a=r[r.length-2];let l=0;o!==this.height&&(l=Math.floor((o-this.height)/2));let u=0;return a!==this.width&&(u=Math.floor((a-this.width)/2),u===0&&(u=1)),l>=0&&u>=0?this.centerCrop(s,l,u,this.height,this.width,o,a,i):this.upsize(t,this.height,this.width,i)})}getConfig(){const t={height:this.height,width:this.width},e=super.getConfig();return Object.assign(t,e),t}computeOutputShape(t){t=P(t);const e=t.length-3,s=t.length-2;return t[e]=this.height,t[s]=this.width,t}}ji.className="CenterCrop";x(ji);/**
 * @license
 * Copyright 2022 CodeSmith LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */function Uf(n,t,e,s){let i=D(n);if(i.dtype!=="int32"&&(i=Lt(i,"int32")),t==="int")return i;const r=i.shape;if(i.rank===0&&(i=ue(i,-1)),t==="oneHot"&&i.shape[i.shape.length-1]!==1&&(i=ue(i,-1)),i.rank>2)throw new h(`When outputMode is not int, maximum output rank is 2 Received outputMode ${t} and input shape ${r} which would result in output rank ${i.rank}.`);const o=["multiHot","oneHot"].includes(t),a=i;let l;if(typeof s<"u"&&t==="count"?l=ur(a,s,e,o):l=ur(a,[],e,o),t!=="tfIdf")return l;if(s)return f(l,s);throw new h("When outputMode is 'tfIdf', weights must be provided.")}/**
 * @license
 * Copyright 2022 CodeSmith LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */class qi extends M{constructor(t){super(t),this.numTokens=t.numTokens,t.outputMode?this.outputMode=t.outputMode:this.outputMode="multiHot"}getConfig(){const t={numTokens:this.numTokens,outputMode:this.outputMode},e=super.getConfig();return Object.assign(t,e),t}computeOutputShape(t){return t=P(t),t==null?[this.numTokens]:this.outputMode==="oneHot"&&t[t.length-1]!==1?(t.push(this.numTokens),t):(t[t.length-1]=this.numTokens,t)}call(t,e){return m(()=>{t=D(t),t.dtype!=="int32"&&(t=Lt(t,"int32"));let s;if(typeof e.countWeights<"u"){if(this.outputMode!=="count")throw new h(`countWeights is not used when outputMode !== count.
              Received countWeights=${e.countWeights}`);s=D(e.countWeights)}const i=Ge(t),r=Ac(t),o=Ot(this.numTokens,i).bufferSync().get(0),a=Ke(r,0).bufferSync().get(0);if(!(o&&a))throw new h(`Input values must be between 0 < values <= numTokens with numTokens=${this.numTokens}`);return Uf(t,this.outputMode,this.numTokens,s)})}}qi.className="CategoryEncoding";x(qi);/**
 * @license
 * Copyright 2022 CodeSmith LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */const Vf=["bilinear","nearest"],Or=new Set(Vf);class Hi extends M{constructor(t){if(super(t),this.height=t.height,this.width=t.width,t.interpolation)if(Or.has(t.interpolation))this.interpolation=t.interpolation;else throw new h(`Invalid interpolation parameter: ${t.interpolation} is not implemented`);else this.interpolation="bilinear";this.cropToAspectRatio=!!t.cropToAspectRatio}computeOutputShape(t){t=P(t);const e=t[2];return[this.height,this.width,e]}getConfig(){const t={height:this.height,width:this.width,interpolation:this.interpolation,cropToAspectRatio:this.cropToAspectRatio},e=super.getConfig();return Object.assign(t,e),t}call(t,e){return m(()=>{const s=[this.height,this.width];if(this.interpolation==="bilinear")return Pt.resizeBilinear(t,s,!this.cropToAspectRatio);if(this.interpolation==="nearest")return Pt.resizeNearestNeighbor(t,s,!this.cropToAspectRatio);throw new Error(`Interpolation is ${this.interpolation} but only ${[...Or]} are supported`)})}}Hi.className="Resizing";x(Hi);/**
 * @license
 * Copyright 2023 CodeSmith LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */class ea{constructor(t){this.seed=t}next(){if(this.seed!==void 0)return this.seed++}}ea.className="RandomSeed";/**
 * @license
 * Copyright 2023 CodeSmith LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */class na extends M{constructor(t){super(t),this.randomGenerator=new ea(t.seed)}getConfig(){const t={seed:this.randomGenerator.seed},e=super.getConfig();return Object.assign(t,e),t}}na.className="BaseRandomLayer";/**
 * @license
 * Copyright 2023 CodeSmith LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */const jf=["bilinear","nearest"],Rr=new Set(jf);class Ki extends na{constructor(t){super(t);const{factor:e,interpolation:s="bilinear"}=t;if(this.factor=e,Array.isArray(this.factor)&&this.factor.length===2)this.widthLower=this.factor[0],this.widthUpper=this.factor[1];else if(!Array.isArray(this.factor)&&this.factor>0)this.widthLower=-this.factor,this.widthUpper=this.factor;else throw new h(`Invalid factor: ${this.factor}. Must be positive number or tuple of 2 numbers`);if(this.widthLower<-1||this.widthUpper<-1)throw new h(`factor must have values larger than -1. Got: ${this.factor}`);if(this.widthUpper<this.widthLower)throw new h(`factor cannot have upper bound less than lower bound.
        Got upper bound: ${this.widthUpper}.
        Got lower bound: ${this.widthLower}
      `);if(s)if(Rr.has(s))this.interpolation=s;else throw new h(`Invalid interpolation parameter: ${s} is not implemented`)}getConfig(){const t={factor:this.factor,interpolation:this.interpolation},e=super.getConfig();return Object.assign(t,e),t}computeOutputShape(t){t=P(t);const e=t[2];return[this.imgHeight,-1,e]}call(t,e){return m(()=>{const s=D(t);this.imgHeight=s.shape[s.shape.length-3];const i=s.shape[s.shape.length-2];this.widthFactor=In([1],1+this.widthLower,1+this.widthUpper,"float32",this.randomGenerator.next());let r=this.widthFactor.dataSync()[0]*i;r=Math.round(r);const o=[this.imgHeight,r];switch(this.interpolation){case"bilinear":return Pt.resizeBilinear(t,o);case"nearest":return Pt.resizeNearestNeighbor(t,o);default:throw new Error(`Interpolation is ${this.interpolation}
          but only ${[...Rr]} are supported`)}})}}Ki.className="RandomWidth";x(Ki);/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */function qf(n){return new De(n)}function Hf(n){return new Zs(n)}function Kf(n){return new Hs(n)}function Jf(n){return new Ks(n)}function Zf(n){return new Js(n)}function Yf(n){return new Xs(n)}function Xf(n){return new Ys(n)}function Qf(n){return new nn(n)}function tm(n){return new Ee(n)}function em(n){return new ti(n)}function nm(n){return new Fe(n)}function sm(n){return new ei(n)}function im(n){return new ni(n)}function rm(n){return new si(n)}function om(n){return new ii(n)}function am(n){return new ri(n)}function lm(n){return new pi(n)}function um(n){return new hi(n)}function cm(n){return new qn(n)}function hm(n){return new ci(n)}function dm(n){return new di(n)}function pm(n){return new fi(n)}function fm(n){return new mi(n)}function mm(n){return new gi(n)}function gm(n){return new yi(n)}function bm(n){return new wi(n)}function ym(n){return new Ni(n)}function wm(n){return new Ai(n)}function km(n){return new xi(n)}function Nm(n){return new Si(n)}function xm(n){return new ki(n)}function Sm(n){return new vi(n)}function Am(n){return new zi(n)}function vm(n){return new Di(n)}function Im(n){return new Li(n)}function Ji(n){return new Ei(n)}function Cm(n){return Ji(n)}function Tm(n){return Ji(n)}function Zi(n){return new Mi(n)}function zm(n){return Zi(n)}function Dm(n){return Zi(n)}function Yi(n){return new Ri(n)}function Lm(n){return Yi(n)}function $m(n){return Yi(n)}function Em(n){return new _i(n)}function Fm(n){return new Pi(n)}function sa(n){return new Bi(n)}function ia(n){return new Wi(n)}function ra(n){return new $i(n)}function oa(n){return new Fi(n)}function Mm(n){return new Oi(n)}function Om(n){return new ai(n)}function Rm(n){return new Un(n)}function _m(n){return new li(n)}function Bm(n){return new rn(n)}function Pm(n){return new oi(n)}function Wm(n){return new Gn(n)}function Gm(n){return new ui(n)}function Um(n){return new jn(n)}function Vm(n){return new Rt(n)}function jm(n){return new Vn(n)}function qm(n){return new Ui(n)}function Hm(n){return new Gi(n)}const Km=sa,Jm=ia,Zm=ra,Ym=oa;function Xm(n){return new Ii(n)}function Qm(n){return new Ci(n)}function tg(n){return new Ti(n)}function eg(n){return new bi(n)}function ng(n){return new Vi(n)}function sg(n){return new ji(n)}function ig(n){return new Hi(n)}function rg(n){return new qi(n)}function og(n){return new Ki(n)}const Gg=Object.freeze(Object.defineProperty({__proto__:null,Layer:M,RNN:Rt,RNNCell:sn,activation:lm,add:bm,alphaDropout:tg,average:ym,averagePooling1d:Ji,averagePooling2d:Zi,averagePooling3d:Yi,avgPool1d:Cm,avgPool2d:zm,avgPool3d:Lm,avgPooling1d:Tm,avgPooling2d:Dm,avgPooling3d:$m,batchNormalization:Am,bidirectional:qm,categoryEncoding:rg,centerCrop:sg,concatenate:wm,conv1d:Qf,conv2d:tm,conv2dTranspose:em,conv3d:nm,conv3dTranspose:sm,convLstm2d:Gm,convLstm2dCell:Um,cropping2D:rm,dense:um,depthwiseConv2d:am,dot:Sm,dropout:cm,elu:Hf,embedding:gm,flatten:dm,gaussianDropout:Qm,gaussianNoise:Xm,globalAveragePooling1d:Em,globalAveragePooling2d:Fm,globalMaxPool1d:Km,globalMaxPool2d:Jm,globalMaxPooling1d:sa,globalMaxPooling2d:ia,gru:Om,gruCell:Rm,input:Cf,inputLayer:qf,layerNormalization:vm,leakyReLU:Jf,lstm:_m,lstmCell:Bm,masking:eg,maxPool1d:Zm,maxPool2d:Ym,maxPooling1d:ra,maxPooling2d:oa,maxPooling3d:Mm,maximum:km,minimum:Nm,multiply:xm,permute:mm,prelu:Zf,randomWidth:og,reLU:Kf,repeatVector:pm,rescaling:ng,reshape:fm,resizing:ig,rnn:Vm,separableConv2d:im,simpleRNN:Pm,simpleRNNCell:Wm,softmax:Yf,spatialDropout1d:hm,stackedRNNCells:jm,thresholdedReLU:Xf,timeDistributed:Hm,upSampling2d:om,zeroPadding2d:Im},Symbol.toStringTag,{value:"Module"}));function ag(n,t){return Gs(n,t)}function lg(n,t){return bo(n,t)}function ug(n,t){return yo(n,t)}function cg(n,t){return Us(n,t)}function hg(n,t){return Vs(n,t)}function dg(n,t){return go(n,t)}function pg(n,t){return Hp(n,t)}function fg(n,t){return Ws(n,t)}function mg(n,t){return Bn(n,t)}function gg(n,t){return Le(n,t)}function bg(n,t){return Le(n,t)}function yg(n,t){return Le(n,t)}function wg(n,t){return fe(n,t)}function kg(n,t){return fe(n,t)}function Ng(n,t){return fe(n,t)}function xg(n,t){return Kp(n,t)}const Ug=Object.freeze(Object.defineProperty({__proto__:null,MAPE:bg,MSE:kg,binaryAccuracy:ag,binaryCrossentropy:lg,categoricalAccuracy:cg,categoricalCrossentropy:hg,cosineProximity:fg,mape:yg,meanAbsoluteError:mg,meanAbsolutePercentageError:gg,meanSquaredError:wg,mse:Ng,precision:dg,r2Score:xg,recall:pg,sparseCategoricalAccuracy:ug},Symbol.toStringTag,{value:"Module"}));/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */const Vg=Object.freeze(Object.defineProperty({__proto__:null,modelFromJSON:Af},Symbol.toStringTag,{value:"Module"}));/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */function Sg(n){return new en(n)}function Ag(n){return Tf(n)}function vg(n){return zf(n)}const jg=Object.freeze(Object.defineProperty({__proto__:null,l1:Ag,l1l2:Sg,l2:vg},Symbol.toStringTag,{value:"Module"}));/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Use of this source code is governed by an MIT-style
 * license that can be found in the LICENSE file or at
 * https://opensource.org/licenses/MIT.
 * =============================================================================
 */class Ig extends Ae{constructor(){super(...arguments),this.model=null}setModel(t){if(!(t instanceof Xt))throw new Error("model must be a LayersModel, not some other Container");this.model=t}}function cn(n,t){return n<t}function _r(n,t){return n>t}class Cg extends Ig{constructor(t){if(super(),t==null&&(t={}),t.restoreBestWeights)throw new F("restoreBestWeights = True is not implemented in EarlyStopping yet.");this.monitor=t.monitor||"val_loss",this.minDelta=Math.abs(t.minDelta||0),this.patience=t.patience||0,this.verbose=t.verbose||0,this.mode=t.mode||"auto",this.baseline=t.baseline,["auto","min","max"].indexOf(this.mode)===-1&&(console.warn(`EarlyStopping mode '${this.mode}' is invalid. Falling back to mode 'auto'.`),this.mode="auto"),this.mode==="min"?this.monitorFunc=cn:this.mode==="max"?this.monitorFunc=_r:this.monitor.indexOf("acc")!==-1?this.monitorFunc=_r:this.monitorFunc=cn,this.monitorFunc===cn&&(this.minDelta*=-1)}async onTrainBegin(t){this.wait=0,this.stoppedEpoch=0,this.baseline!=null?this.best=this.baseline:this.best=this.monitorFunc===cn?1/0:-1/0}async onEpochEnd(t,e){await qt(e);const s=this.getMonitorValue(e);s!=null&&(this.monitorFunc(s-this.minDelta,this.best)?(this.best=s,this.wait=0):(this.wait++,this.wait>=this.patience&&(this.stoppedEpoch=t,this.model.stopTraining=!0)))}async onTrainEnd(t){this.stoppedEpoch>0&&this.verbose&&console.log(`Epoch ${this.stoppedEpoch}: early stopping.`)}getMonitorValue(t){t==null&&(t={});const e=t[this.monitor];return e==null&&console.warn(`Metric for EarlyStopping ${this.monitor} is not available. Available metrics are: ${Object.keys(t)}`),e}}function Tg(n){return new Cg(n)}const qg={earlyStopping:Tg};export{Ig as Callback,Ep as CallbackList,Op as CustomCallback,Cg as EarlyStopping,Mp as History,Q as InputSpec,Jc as LayerVariable,Xt as LayersModel,Rt as RNN,ve as Sequential,Mt as SymbolicTensor,qg as callbacks,$g as constraints,Eg as initializers,Cf as input,Gg as layers,Fg as loadLayersModel,Ug as metrics,Mg as model,Vg as models,Rg as registerCallbackConstructor,jg as regularizers,Og as sequential,No as version_layers};
