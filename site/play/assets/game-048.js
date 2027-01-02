(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Xp="./?latest=1",Yp="./release.json",jp="0.48-test";let Hr=null;function Kp(i,e){const t=r=>String(r).match(/^(\d+)\.(\d+)(?:\.(\d+))?/),n=t(i),s=t(e);if(!n||!s)return null;for(let r=1;r<=3;r++){const o=Number(n[r]||0)-Number(s[r]||0);if(o)return o>0}return String(e).includes("-")&&!String(i).includes("-")}function gd(){let i=document.getElementById("appUpdateResult");if(!i){i=document.createElement("dialog"),i.id="appUpdateResult";const e=document.createElement("h2");e.id="appUpdateResultTitle",e.textContent="Обновление CamaraD",i.setAttribute("aria-labelledby",e.id);const t=document.createElement("p");t.setAttribute("role","status");const n=document.createElement("div");n.className="appUpdateActions";const s=document.createElement("a");s.href=Xp,s.target="_blank",s.rel="noopener",s.textContent="Открыть новую игру в другой вкладке";const r=document.createElement("button");r.type="button",r.textContent="Понятно",r.onclick=()=>i.close(),n.append(s,r),i.append(e,t,n),document.body.append(i)}return{dialog:i,status:i.querySelector('[role="status"]'),link:i.querySelector("a")}}function pf(i=jp){if(window.AndroidUpdates?.check)return window.AndroidUpdates.check(),Promise.resolve();if(Hr){const{dialog:o}=gd();return o.open||o.showModal(),Hr}const{dialog:e,status:t,link:n}=gd();t.textContent="Проверяем обновления…",n.hidden=!0,e.open||e.showModal();const s=new AbortController,r=setTimeout(()=>s.abort(),8e3);return Hr=(async()=>{try{const o=await fetch(Yp+"?check="+Date.now(),{cache:"no-store",credentials:"omit",signal:s.signal});if(!o.ok)throw Error("Unavailable");const a=await o.json();if(typeof a.version!="string"||!/^\d+\.\d+/.test(a.version))throw Error("Invalid release");const l=Kp(a.version,i);n.hidden=l===!1,t.textContent=l===!0?"Доступна версия "+a.version+". Сохраните игру перед переходом.":l===null?"Последняя опубликованная версия — "+a.version+".":"Новых обновлений нет. Ваша версия — "+i+"."}catch{t.textContent="Не удалось проверить обновления. Проверьте подключение к интернету.",n.hidden=!1}finally{clearTimeout(r),Hr=null}})(),Hr}function $p(){const i=()=>{const e=document.querySelector('.settingsPage[data-settings-page="4"]');if(!e||document.getElementById("checkAppUpdate"))return!1;const t=window.AndroidUpdates;if(t?.isStableOnly&&t?.setStableOnly){const s=document.createElement("label");s.className="updateChannelSetting";const r=document.createElement("input");r.type="checkbox",r.checked=t.isStableOnly(),s.append(r,document.createTextNode("Только стабильные версии")),r.onchange=()=>t.setStableOnly(r.checked),e.append(s)}const n=document.createElement("button");return n.id="checkAppUpdate",n.type="button",n.textContent="Проверить обновления",n.onclick=()=>pf(),e.append(n),!0};if(!i()){const e=new MutationObserver(()=>{i()&&e.disconnect()});e.observe(document.body,{childList:!0,subtree:!0})}}class Zp{constructor(){this.reset()}reset(){this.start=null,this.previous=null,this.frames=0,this.fps=null}sample(e,t=!0){if(!t||!Number.isFinite(e))return this.reset(),null;if(this.previous!==null&&(e<=this.previous||e-this.previous>2e3)&&this.reset(),this.start===null)return this.start=this.previous=e,this.fps;this.previous=e,this.frames++;const n=e-this.start;return n>=1e3&&(this.fps=Math.round(this.frames*1e3/n),this.start=e,this.frames=0),this.fps}}function Jp({getQuality:i=()=>"Высокое",version:e="0.48-test",endpoint:t="https://camarad-nicolenkoe.msk1.amvera.tech/healthz"}={}){const n=document.createElement("div");n.id="performanceHud",n.hidden=!0;const s=document.createElement("span");s.setAttribute("aria-hidden","true");const r=document.createElement("button");r.id="appVersionButton",r.type="button",r.textContent="v"+e.replace(/-test$/,""),r.title="Проверить обновления",r.setAttribute("aria-label","Проверить обновления, версия "+e),r.onclick=()=>pf(e),n.append(s,r),document.body.append(n);const o=new Zp;let a=null,l=-1/0,c=!1,d="",u=0;async function h(){if(c)return;c=!0;const f=new AbortController,g=setTimeout(()=>f.abort(),4e3),v=performance.now();try{const p=await fetch(t,{cache:"no-store",credentials:"omit",signal:f.signal});if(!p.ok||(await p.json()).ok!==!0)throw Error();a=Math.round(performance.now()-v)}catch{a=null}finally{clearTimeout(g),c=!1}}return document.addEventListener("visibilitychange",()=>{document.hidden&&(o.reset(),a=null,l=-1/0)}),{element:n,meter:o,sample(f){const g=!document.hidden&&document.getElementById("loading")?.classList.contains("hidden");n.hidden=!g;const v=o.sample(f,g);if(!g)return;if(window.AndroidMetrics?.latencyMs){const m=Number(window.AndroidMetrics.latencyMs());a=Number.isFinite(m)&&m>=0?m:null}else f-l>15e3&&(l=f,h());if(f-u<500&&d)return;u=f;const p=(v===null?"—":v)+" FPS · "+(a===null?"—":a)+" ms · "+i()+" · ";p!==d&&(s.textContent=p,d=p)}}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Pu="180",Qp=0,xd=1,em=2,mf=1,tm=2,Ai=3,fi=0,xn=1,Bt=2,ns=0,ur=1,hc=2,vd=3,yd=4,nm=5,Es=100,im=101,sm=102,rm=103,om=104,am=200,lm=201,cm=202,um=203,fc=204,pc=205,dm=206,hm=207,fm=208,pm=209,mm=210,gm=211,xm=212,vm=213,ym=214,mc=0,gc=1,xc=2,xr=3,vc=4,yc=5,_c=6,Mc=7,gf=0,_m=1,Mm=2,is=0,bm=1,Sm=2,wm=3,xf=4,Em=5,Tm=6,Am=7,_d="attached",Rm="detached",vf=300,vr=301,yr=302,bc=303,Sc=304,Ya=306,pi=1e3,Ri=1001,Fa=1002,vn=1003,yf=1004,eo=1005,ln=1006,Ea=1007,ui=1008,mi=1009,_f=1010,Mf=1011,xo=1012,Lu=1013,Is=1014,ei=1015,Io=1016,Iu=1017,Du=1018,vo=1020,bf=35902,Sf=35899,wf=1021,Ef=1022,Vn=1023,yo=1026,_o=1027,Nu=1028,Uu=1029,Tf=1030,Fu=1031,Ou=1033,Ta=33776,Aa=33777,Ra=33778,Ca=33779,wc=35840,Ec=35841,Tc=35842,Ac=35843,Rc=36196,Cc=37492,Pc=37496,Lc=37808,Ic=37809,Dc=37810,Nc=37811,Uc=37812,Fc=37813,Oc=37814,Bc=37815,kc=37816,zc=37817,Hc=37818,Vc=37819,Gc=37820,Wc=37821,qc=36492,Xc=36494,Yc=36495,jc=36283,Kc=36284,$c=36285,Zc=36286,Mo=2300,bo=2301,gl=2302,Md=2400,bd=2401,Sd=2402,Cm=2500,Pm=0,Af=1,Jc=2,Lm=3200,Im=3201,Rf=0,Dm=1,Qi="",Dt="srgb",_n="srgb-linear",Oa="linear",Et="srgb",Bs=7680,wd=519,Nm=512,Um=513,Fm=514,Cf=515,Om=516,Bm=517,km=518,zm=519,Qc=35044,Hm=35048,Ed="300 es",di=2e3,Ba=2001;class Pr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Td=1234567;const oo=Math.PI/180,_r=180/Math.PI;function Gn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function rt(i,e,t){return Math.max(e,Math.min(t,i))}function Bu(i,e){return(i%e+e)%e}function Vm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Gm(i,e,t){return i!==e?(t-i)/(e-i):0}function ao(i,e,t){return(1-t)*i+t*e}function Wm(i,e,t,n){return ao(i,e,1-Math.exp(-t*n))}function qm(i,e=1){return e-Math.abs(Bu(i,e*2)-e)}function Xm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Ym(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function jm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Km(i,e){return i+Math.random()*(e-i)}function $m(i){return i*(.5-Math.random())}function Zm(i){i!==void 0&&(Td=i);let e=Td+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Jm(i){return i*oo}function Qm(i){return i*_r}function eg(i){return(i&i-1)===0&&i!==0}function tg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ng(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ig(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),d=o((e+n)/2),u=r((e-n)/2),h=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*d,l*u,l*h,a*c);break;case"YZY":i.set(l*h,a*d,l*u,a*c);break;case"ZXZ":i.set(l*u,l*h,a*d,a*c);break;case"XZX":i.set(a*d,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*d,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*d,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function _t(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const vt={DEG2RAD:oo,RAD2DEG:_r,generateUUID:Gn,clamp:rt,euclideanModulo:Bu,mapLinear:Vm,inverseLerp:Gm,lerp:ao,damp:Wm,pingpong:qm,smoothstep:Xm,smootherstep:Ym,randInt:jm,randFloat:Km,randFloatSpread:$m,seededRandom:Zm,degToRad:Jm,radToDeg:Qm,isPowerOfTwo:eg,ceilPowerOfTwo:tg,floorPowerOfTwo:ng,setQuaternionFromProperEuler:ig,normalize:_t,denormalize:Qn};class ge{constructor(e=0,t=0){ge.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class si{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],d=n[s+2],u=n[s+3];const h=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u;return}if(a===1){e[t+0]=h,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(u!==v||l!==h||c!==f||d!==g){let p=1-a;const m=l*h+c*f+d*g+u*v,x=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){const M=Math.sqrt(_),S=Math.atan2(M,m*x);p=Math.sin(p*S)/M,a=Math.sin(a*S)/M}const y=a*x;if(l=l*p+h*y,c=c*p+f*y,d=d*p+g*y,u=u*p+v*y,p===1-a){const M=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=M,c*=M,d*=M,u*=M}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],d=n[s+3],u=r[o],h=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+d*u+l*f-c*h,e[t+1]=l*g+d*h+c*u-a*f,e[t+2]=c*g+d*f+a*h-l*u,e[t+3]=d*g-a*u-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),d=a(s/2),u=a(r/2),h=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=h*d*u+c*f*g,this._y=c*f*u-h*d*g,this._z=c*d*g+h*f*u,this._w=c*d*u-h*f*g;break;case"YXZ":this._x=h*d*u+c*f*g,this._y=c*f*u-h*d*g,this._z=c*d*g-h*f*u,this._w=c*d*u+h*f*g;break;case"ZXY":this._x=h*d*u-c*f*g,this._y=c*f*u+h*d*g,this._z=c*d*g+h*f*u,this._w=c*d*u-h*f*g;break;case"ZYX":this._x=h*d*u-c*f*g,this._y=c*f*u+h*d*g,this._z=c*d*g-h*f*u,this._w=c*d*u+h*f*g;break;case"YZX":this._x=h*d*u+c*f*g,this._y=c*f*u+h*d*g,this._z=c*d*g-h*f*u,this._w=c*d*u-h*f*g;break;case"XZY":this._x=h*d*u-c*f*g,this._y=c*f*u-h*d*g,this._z=c*d*g+h*f*u,this._w=c*d*u+h*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],d=t[6],u=t[10],h=n+a+u;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(d-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(d-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+d)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+o*a+s*c-r*l,this._y=s*d+o*l+r*a-n*c,this._z=r*d+o*c+n*l-s*a,this._w=o*d-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,a),u=Math.sin((1-t)*d)/c,h=Math.sin(t*d)/c;return this._w=o*u+this._w*h,this._x=n*u+this._x*h,this._y=s*u+this._y*h,this._z=r*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class A{constructor(e=0,t=0,n=0){A.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ad.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ad.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),d=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*d,this.y=n+l*d+a*c-r*u,this.z=s+l*u+r*d-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xl.copy(this).projectOnVector(e),this.sub(xl)}reflect(e){return this.sub(xl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const xl=new A,Ad=new si;class it{constructor(e,t,n,s,r,o,a,l,c){it.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){const d=this.elements;return d[0]=e,d[1]=s,d[2]=a,d[3]=t,d[4]=r,d[5]=l,d[6]=n,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],d=n[4],u=n[7],h=n[2],f=n[5],g=n[8],v=s[0],p=s[3],m=s[6],x=s[1],_=s[4],y=s[7],M=s[2],S=s[5],T=s[8];return r[0]=o*v+a*x+l*M,r[3]=o*p+a*_+l*S,r[6]=o*m+a*y+l*T,r[1]=c*v+d*x+u*M,r[4]=c*p+d*_+u*S,r[7]=c*m+d*y+u*T,r[2]=h*v+f*x+g*M,r[5]=h*p+f*_+g*S,r[8]=h*m+f*y+g*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8];return t*o*d-t*a*c-n*r*d+n*a*l+s*r*c-s*o*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],u=d*o-a*c,h=a*l-d*r,f=c*r-o*l,g=t*u+n*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=u*v,e[1]=(s*c-d*n)*v,e[2]=(a*n-s*o)*v,e[3]=h*v,e[4]=(d*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(vl.makeScale(e,t)),this}rotate(e){return this.premultiply(vl.makeRotation(-e)),this}translate(e,t){return this.premultiply(vl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const vl=new it;function Pf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function So(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sg(){const i=So("canvas");return i.style.display="block",i}const Rd={};function wo(i){i in Rd||(Rd[i]=!0,console.warn(i))}function rg(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Cd=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pd=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function og(){const i={enabled:!0,workingColorSpace:_n,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Et&&(s.r=Ii(s.r),s.g=Ii(s.g),s.b=Ii(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Et&&(s.r=dr(s.r),s.g=dr(s.g),s.b=dr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qi?Oa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return wo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return wo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_n]:{primaries:e,whitePoint:n,transfer:Oa,toXYZ:Cd,fromXYZ:Pd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Dt},outputColorSpaceConfig:{drawingBufferColorSpace:Dt}},[Dt]:{primaries:e,whitePoint:n,transfer:Et,toXYZ:Cd,fromXYZ:Pd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Dt}}}),i}const ut=og();function Ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function dr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ks;class ag{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ks===void 0&&(ks=So("canvas")),ks.width=e.width,ks.height=e.height;const s=ks.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ks}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=So("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ii(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ii(t[n]/255)*255):t[n]=Ii(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let lg=0;class ku{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=Gn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(yl(s[o].image)):r.push(yl(s[o]))}else r=yl(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function yl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ag.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let cg=0;const _l=new A;class qt extends Pr{constructor(e=qt.DEFAULT_IMAGE,t=qt.DEFAULT_MAPPING,n=Ri,s=Ri,r=ln,o=ui,a=Vn,l=mi,c=qt.DEFAULT_ANISOTROPY,d=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=Gn(),this.name="",this.source=new ku(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(_l).x}get height(){return this.source.getSize(_l).y}get depth(){return this.source.getSize(_l).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pi:e.x=e.x-Math.floor(e.x);break;case Ri:e.x=e.x<0?0:1;break;case Fa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case pi:e.y=e.y-Math.floor(e.y);break;case Ri:e.y=e.y<0?0:1;break;case Fa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}qt.DEFAULT_IMAGE=null;qt.DEFAULT_MAPPING=vf;qt.DEFAULT_ANISOTROPY=1;class ct{constructor(e=0,t=0,n=0,s=1){ct.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],d=l[4],u=l[8],h=l[1],f=l[5],g=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(d-h)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(d+h)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(c+1)/2,y=(f+1)/2,M=(m+1)/2,S=(d+h)/4,T=(u+v)/4,L=(g+p)/4;return _>y&&_>M?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=S/n,r=T/n):y>M?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=L/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=T/r,s=L/r),this.set(n,s,r,t),this}let x=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(h-d)*(h-d));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(u-v)/x,this.z=(h-d)/x,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ug extends Pr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new qt(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:ln,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new ku(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ni extends ug{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Lf extends qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class dg extends qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Fi{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,jn):jn.fromBufferAttribute(r,o),jn.applyMatrix4(e.matrixWorld),this.expandByPoint(jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qo.copy(n.boundingBox)),qo.applyMatrix4(e.matrixWorld),this.union(qo)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,jn),jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vr),Xo.subVectors(this.max,Vr),zs.subVectors(e.a,Vr),Hs.subVectors(e.b,Vr),Vs.subVectors(e.c,Vr),Wi.subVectors(Hs,zs),qi.subVectors(Vs,Hs),xs.subVectors(zs,Vs);let t=[0,-Wi.z,Wi.y,0,-qi.z,qi.y,0,-xs.z,xs.y,Wi.z,0,-Wi.x,qi.z,0,-qi.x,xs.z,0,-xs.x,-Wi.y,Wi.x,0,-qi.y,qi.x,0,-xs.y,xs.x,0];return!Ml(t,zs,Hs,Vs,Xo)||(t=[1,0,0,0,1,0,0,0,1],!Ml(t,zs,Hs,Vs,Xo))?!1:(Yo.crossVectors(Wi,qi),t=[Yo.x,Yo.y,Yo.z],Ml(t,zs,Hs,Vs,Xo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Mi=[new A,new A,new A,new A,new A,new A,new A,new A],jn=new A,qo=new Fi,zs=new A,Hs=new A,Vs=new A,Wi=new A,qi=new A,xs=new A,Vr=new A,Xo=new A,Yo=new A,vs=new A;function Ml(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){vs.fromArray(i,r);const a=s.x*Math.abs(vs.x)+s.y*Math.abs(vs.y)+s.z*Math.abs(vs.z),l=e.dot(vs),c=t.dot(vs),d=n.dot(vs);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}const hg=new Fi,Gr=new A,bl=new A;class vi{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):hg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gr.subVectors(e,this.center);const t=Gr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Gr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gr.copy(e.center).add(bl)),this.expandByPoint(Gr.copy(e.center).sub(bl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const bi=new A,Sl=new A,jo=new A,Xi=new A,wl=new A,Ko=new A,El=new A;class ja{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bi.copy(this.origin).addScaledVector(this.direction,t),bi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Sl.copy(e).add(t).multiplyScalar(.5),jo.copy(t).sub(e).normalize(),Xi.copy(this.origin).sub(Sl);const r=e.distanceTo(t)*.5,o=-this.direction.dot(jo),a=Xi.dot(this.direction),l=-Xi.dot(jo),c=Xi.lengthSq(),d=Math.abs(1-o*o);let u,h,f,g;if(d>0)if(u=o*l-a,h=o*a-l,g=r*d,u>=0)if(h>=-g)if(h<=g){const v=1/d;u*=v,h*=v,f=u*(u+o*h+2*a)+h*(o*u+h+2*l)+c}else h=r,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*l)+c;else h=-r,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*l)+c;else h<=-g?(u=Math.max(0,-(-o*r+a)),h=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+h*(h+2*l)+c):h<=g?(u=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(u=Math.max(0,-(o*r+a)),h=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+h*(h+2*l)+c);else h=o>0?-r:r,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Sl).addScaledVector(jo,h),f}intersectSphere(e,t){bi.subVectors(e.center,this.origin);const n=bi.dot(this.direction),s=bi.dot(bi)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l;const c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),d>=0?(r=(e.min.y-h.y)*d,o=(e.max.y-h.y)*d):(r=(e.max.y-h.y)*d,o=(e.min.y-h.y)*d),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-h.z)*u,l=(e.max.z-h.z)*u):(a=(e.max.z-h.z)*u,l=(e.min.z-h.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,bi)!==null}intersectTriangle(e,t,n,s,r){wl.subVectors(t,e),Ko.subVectors(n,e),El.crossVectors(wl,Ko);let o=this.direction.dot(El),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Xi.subVectors(this.origin,e);const l=a*this.direction.dot(Ko.crossVectors(Xi,Ko));if(l<0)return null;const c=a*this.direction.dot(wl.cross(Xi));if(c<0||l+c>o)return null;const d=-a*Xi.dot(El);return d<0?null:this.at(d/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class je{constructor(e,t,n,s,r,o,a,l,c,d,u,h,f,g,v,p){je.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,d,u,h,f,g,v,p)}set(e,t,n,s,r,o,a,l,c,d,u,h,f,g,v,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=d,m[10]=u,m[14]=h,m[3]=f,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new je().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Gs.setFromMatrixColumn(e,0).length(),r=1/Gs.setFromMatrixColumn(e,1).length(),o=1/Gs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const h=o*d,f=o*u,g=a*d,v=a*u;t[0]=l*d,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=h-v*c,t[9]=-a*l,t[2]=v-h*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){const h=l*d,f=l*u,g=c*d,v=c*u;t[0]=h+v*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*d,t[9]=-a,t[2]=f*a-g,t[6]=v+h*a,t[10]=o*l}else if(e.order==="ZXY"){const h=l*d,f=l*u,g=c*d,v=c*u;t[0]=h-v*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*d,t[9]=v-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const h=o*d,f=o*u,g=a*d,v=a*u;t[0]=l*d,t[4]=g*c-f,t[8]=h*c+v,t[1]=l*u,t[5]=v*c+h,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const h=o*l,f=o*c,g=a*l,v=a*c;t[0]=l*d,t[4]=v-h*u,t[8]=g*u+f,t[1]=u,t[5]=o*d,t[9]=-a*d,t[2]=-c*d,t[6]=f*u+g,t[10]=h-v*u}else if(e.order==="XZY"){const h=o*l,f=o*c,g=a*l,v=a*c;t[0]=l*d,t[4]=-u,t[8]=c*d,t[1]=h*u+v,t[5]=o*d,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*d,t[10]=v*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fg,e,pg)}lookAt(e,t,n){const s=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Yi.crossVectors(n,Rn),Yi.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Yi.crossVectors(n,Rn)),Yi.normalize(),$o.crossVectors(Rn,Yi),s[0]=Yi.x,s[4]=$o.x,s[8]=Rn.x,s[1]=Yi.y,s[5]=$o.y,s[9]=Rn.y,s[2]=Yi.z,s[6]=$o.z,s[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],d=n[1],u=n[5],h=n[9],f=n[13],g=n[2],v=n[6],p=n[10],m=n[14],x=n[3],_=n[7],y=n[11],M=n[15],S=s[0],T=s[4],L=s[8],E=s[12],b=s[1],C=s[5],w=s[9],I=s[13],N=s[2],F=s[6],B=s[10],Y=s[14],O=s[3],j=s[7],ue=s[11],ie=s[15];return r[0]=o*S+a*b+l*N+c*O,r[4]=o*T+a*C+l*F+c*j,r[8]=o*L+a*w+l*B+c*ue,r[12]=o*E+a*I+l*Y+c*ie,r[1]=d*S+u*b+h*N+f*O,r[5]=d*T+u*C+h*F+f*j,r[9]=d*L+u*w+h*B+f*ue,r[13]=d*E+u*I+h*Y+f*ie,r[2]=g*S+v*b+p*N+m*O,r[6]=g*T+v*C+p*F+m*j,r[10]=g*L+v*w+p*B+m*ue,r[14]=g*E+v*I+p*Y+m*ie,r[3]=x*S+_*b+y*N+M*O,r[7]=x*T+_*C+y*F+M*j,r[11]=x*L+_*w+y*B+M*ue,r[15]=x*E+_*I+y*Y+M*ie,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],d=e[2],u=e[6],h=e[10],f=e[14],g=e[3],v=e[7],p=e[11],m=e[15];return g*(+r*l*u-s*c*u-r*a*h+n*c*h+s*a*f-n*l*f)+v*(+t*l*f-t*c*h+r*o*h-s*o*f+s*c*d-r*l*d)+p*(+t*c*u-t*a*f-r*o*u+n*o*f+r*a*d-n*c*d)+m*(-s*a*d-t*l*u+t*a*h+s*o*u-n*o*h+n*l*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],u=e[9],h=e[10],f=e[11],g=e[12],v=e[13],p=e[14],m=e[15],x=u*p*c-v*h*c+v*l*f-a*p*f-u*l*m+a*h*m,_=g*h*c-d*p*c-g*l*f+o*p*f+d*l*m-o*h*m,y=d*v*c-g*u*c+g*a*f-o*v*f-d*a*m+o*u*m,M=g*u*l-d*v*l-g*a*h+o*v*h+d*a*p-o*u*p,S=t*x+n*_+s*y+r*M;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/S;return e[0]=x*T,e[1]=(v*h*r-u*p*r-v*s*f+n*p*f+u*s*m-n*h*m)*T,e[2]=(a*p*r-v*l*r+v*s*c-n*p*c-a*s*m+n*l*m)*T,e[3]=(u*l*r-a*h*r-u*s*c+n*h*c+a*s*f-n*l*f)*T,e[4]=_*T,e[5]=(d*p*r-g*h*r+g*s*f-t*p*f-d*s*m+t*h*m)*T,e[6]=(g*l*r-o*p*r-g*s*c+t*p*c+o*s*m-t*l*m)*T,e[7]=(o*h*r-d*l*r+d*s*c-t*h*c-o*s*f+t*l*f)*T,e[8]=y*T,e[9]=(g*u*r-d*v*r-g*n*f+t*v*f+d*n*m-t*u*m)*T,e[10]=(o*v*r-g*a*r+g*n*c-t*v*c-o*n*m+t*a*m)*T,e[11]=(d*a*r-o*u*r-d*n*c+t*u*c+o*n*f-t*a*f)*T,e[12]=M*T,e[13]=(d*v*s-g*u*s+g*n*h-t*v*h-d*n*p+t*u*p)*T,e[14]=(g*a*s-o*v*s-g*n*l+t*v*l+o*n*p-t*a*p)*T,e[15]=(o*u*s-d*a*s+d*n*l-t*u*l-o*n*h+t*a*h)*T,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,d=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,d*a+n,d*l-s*o,0,c*l-s*a,d*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,d=o+o,u=a+a,h=r*c,f=r*d,g=r*u,v=o*d,p=o*u,m=a*u,x=l*c,_=l*d,y=l*u,M=n.x,S=n.y,T=n.z;return s[0]=(1-(v+m))*M,s[1]=(f+y)*M,s[2]=(g-_)*M,s[3]=0,s[4]=(f-y)*S,s[5]=(1-(h+m))*S,s[6]=(p+x)*S,s[7]=0,s[8]=(g+_)*T,s[9]=(p-x)*T,s[10]=(1-(h+v))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=Gs.set(s[0],s[1],s[2]).length();const o=Gs.set(s[4],s[5],s[6]).length(),a=Gs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Kn.copy(this);const c=1/r,d=1/o,u=1/a;return Kn.elements[0]*=c,Kn.elements[1]*=c,Kn.elements[2]*=c,Kn.elements[4]*=d,Kn.elements[5]*=d,Kn.elements[6]*=d,Kn.elements[8]*=u,Kn.elements[9]*=u,Kn.elements[10]*=u,t.setFromRotationMatrix(Kn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=di,l=!1){const c=this.elements,d=2*r/(t-e),u=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s);let g,v;if(l)g=r/(o-r),v=o*r/(o-r);else if(a===di)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Ba)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=di,l=!1){const c=this.elements,d=2/(t-e),u=2/(n-s),h=-(t+e)/(t-e),f=-(n+s)/(n-s);let g,v;if(l)g=1/(o-r),v=o/(o-r);else if(a===di)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===Ba)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Gs=new A,Kn=new je,fg=new A(0,0,0),pg=new A(1,1,1),Yi=new A,$o=new A,Rn=new A,Ld=new je,Id=new si;class In{constructor(e=0,t=0,n=0,s=In.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],d=s[9],u=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ld.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ld,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Id.setFromEuler(this),this.setFromQuaternion(Id,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}In.DEFAULT_ORDER="XYZ";class If{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let mg=0;const Dd=new A,Ws=new si,Si=new je,Zo=new A,Wr=new A,gg=new A,xg=new si,Nd=new A(1,0,0),Ud=new A(0,1,0),Fd=new A(0,0,1),Od={type:"added"},vg={type:"removed"},qs={type:"childadded",child:null},Tl={type:"childremoved",child:null};class ht extends Pr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=Gn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ht.DEFAULT_UP.clone();const e=new A,t=new In,n=new si,s=new A(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new je},normalMatrix:{value:new it}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=ht.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new If,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.premultiply(Ws),this}rotateX(e){return this.rotateOnAxis(Nd,e)}rotateY(e){return this.rotateOnAxis(Ud,e)}rotateZ(e){return this.rotateOnAxis(Fd,e)}translateOnAxis(e,t){return Dd.copy(e).applyQuaternion(this.quaternion),this.position.add(Dd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nd,e)}translateY(e){return this.translateOnAxis(Ud,e)}translateZ(e){return this.translateOnAxis(Fd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Zo.copy(e):Zo.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(Wr,Zo,this.up):Si.lookAt(Zo,Wr,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),Ws.setFromRotationMatrix(Si),this.quaternion.premultiply(Ws.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Od),qs.child=e,this.dispatchEvent(qs),qs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vg),Tl.child=e,this.dispatchEvent(Tl),Tl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Si.multiply(e.parent.matrixWorld)),e.applyMatrix4(Si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Od),qs.child=e,this.dispatchEvent(qs),qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,e,gg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,xg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),d=o(e.images),u=o(e.shapes),h=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const l=[];for(const c in a){const d=a[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}ht.DEFAULT_UP=new A(0,1,0);ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const $n=new A,wi=new A,Al=new A,Ei=new A,Xs=new A,Ys=new A,Bd=new A,Rl=new A,Cl=new A,Pl=new A,Ll=new ct,Il=new ct,Dl=new ct;class Hn{constructor(e=new A,t=new A,n=new A){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),$n.subVectors(e,t),s.cross($n);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){$n.subVectors(s,t),wi.subVectors(n,t),Al.subVectors(e,t);const o=$n.dot($n),a=$n.dot(wi),l=$n.dot(Al),c=wi.dot(wi),d=wi.dot(Al),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const h=1/u,f=(c*l-a*d)*h,g=(o*d-a*l)*h;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ei.x),l.addScaledVector(o,Ei.y),l.addScaledVector(a,Ei.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Ll.setScalar(0),Il.setScalar(0),Dl.setScalar(0),Ll.fromBufferAttribute(e,t),Il.fromBufferAttribute(e,n),Dl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ll,r.x),o.addScaledVector(Il,r.y),o.addScaledVector(Dl,r.z),o}static isFrontFacing(e,t,n,s){return $n.subVectors(n,t),wi.subVectors(e,t),$n.cross(wi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),$n.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Hn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Hn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Hn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Hn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Hn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;Xs.subVectors(s,n),Ys.subVectors(r,n),Rl.subVectors(e,n);const l=Xs.dot(Rl),c=Ys.dot(Rl);if(l<=0&&c<=0)return t.copy(n);Cl.subVectors(e,s);const d=Xs.dot(Cl),u=Ys.dot(Cl);if(d>=0&&u<=d)return t.copy(s);const h=l*u-d*c;if(h<=0&&l>=0&&d<=0)return o=l/(l-d),t.copy(n).addScaledVector(Xs,o);Pl.subVectors(e,r);const f=Xs.dot(Pl),g=Ys.dot(Pl);if(g>=0&&f<=g)return t.copy(r);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Ys,a);const p=d*g-f*u;if(p<=0&&u-d>=0&&f-g>=0)return Bd.subVectors(r,s),a=(u-d)/(u-d+(f-g)),t.copy(s).addScaledVector(Bd,a);const m=1/(p+v+h);return o=v*m,a=h*m,t.copy(n).addScaledVector(Xs,o).addScaledVector(Ys,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},Jo={h:0,s:0,l:0};function Nl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ie{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ut.workingColorSpace){if(e=Bu(e,1),t=rt(t,0,1),n=rt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Nl(o,r,e+1/3),this.g=Nl(o,r,e),this.b=Nl(o,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=Dt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dt){const n=Df[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ii(e.r),this.g=Ii(e.g),this.b=Ii(e.b),this}copyLinearToSRGB(e){return this.r=dr(e.r),this.g=dr(e.g),this.b=dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dt){return ut.workingToColorSpace(on.copy(this),e),Math.round(rt(on.r*255,0,255))*65536+Math.round(rt(on.g*255,0,255))*256+Math.round(rt(on.b*255,0,255))}getHexString(e=Dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(on.copy(this),t);const n=on.r,s=on.g,r=on.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const d=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=d<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=Dt){ut.workingToColorSpace(on.copy(this),e);const t=on.r,n=on.g,s=on.b;return e!==Dt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ji),this.setHSL(ji.h+e,ji.s+t,ji.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ji),e.getHSL(Jo);const n=ao(ji.h,Jo.h,t),s=ao(ji.s,Jo.s,t),r=ao(ji.l,Jo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const on=new Ie;Ie.NAMES=Df;let yg=0;class ti extends Pr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=Gn(),this.name="",this.type="Material",this.blending=ur,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fc,this.blendDst=pc,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bs,this.stencilZFail=Bs,this.stencilZPass=Bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ur&&(n.blending=this.blending),this.side!==fi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==fc&&(n.blendSrc=this.blendSrc),this.blendDst!==pc&&(n.blendDst=this.blendDst),this.blendEquation!==Es&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==xr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Bs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Bs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class At extends ti{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=gf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ht=new A,Qo=new ge;let _g=0;class un{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_g++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Qc,this.updateRanges=[],this.gpuType=ei,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Qo.fromBufferAttribute(this,t),Qo.applyMatrix3(e),this.setXY(t,Qo.x,Qo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Qn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_t(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qn(t,this.array)),t}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qn(t,this.array)),t}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qn(t,this.array)),t}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),s=_t(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),s=_t(s,this.array),r=_t(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Qc&&(e.usage=this.usage),e}}class Nf extends un{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Uf extends un{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ge extends un{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Mg=0;const Bn=new je,Ul=new ht,js=new A,Cn=new Fi,qr=new Fi,$t=new A;class Je extends Pr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=Gn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pf(e)?Uf:Nf)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new it().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,t,n){return Bn.makeTranslation(e,t,n),this.applyMatrix4(Bn),this}scale(e,t,n){return Bn.makeScale(e,t,n),this.applyMatrix4(Bn),this}lookAt(e){return Ul.lookAt(e),Ul.updateMatrix(),this.applyMatrix4(Ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ge(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?($t.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint($t),$t.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint($t)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(e){const n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];qr.setFromBufferAttribute(a),this.morphTargetsRelative?($t.addVectors(Cn.min,qr.min),Cn.expandByPoint($t),$t.addVectors(Cn.max,qr.max),Cn.expandByPoint($t)):(Cn.expandByPoint(qr.min),Cn.expandByPoint(qr.max))}Cn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)$t.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared($t));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)$t.fromBufferAttribute(a,c),l&&(js.fromBufferAttribute(e,c),$t.add(js)),s=Math.max(s,n.distanceToSquared($t))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new un(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<n.count;L++)a[L]=new A,l[L]=new A;const c=new A,d=new A,u=new A,h=new ge,f=new ge,g=new ge,v=new A,p=new A;function m(L,E,b){c.fromBufferAttribute(n,L),d.fromBufferAttribute(n,E),u.fromBufferAttribute(n,b),h.fromBufferAttribute(r,L),f.fromBufferAttribute(r,E),g.fromBufferAttribute(r,b),d.sub(c),u.sub(c),f.sub(h),g.sub(h);const C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(v.copy(d).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(C),p.copy(u).multiplyScalar(f.x).addScaledVector(d,-g.x).multiplyScalar(C),a[L].add(v),a[E].add(v),a[b].add(v),l[L].add(p),l[E].add(p),l[b].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let L=0,E=x.length;L<E;++L){const b=x[L],C=b.start,w=b.count;for(let I=C,N=C+w;I<N;I+=3)m(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const _=new A,y=new A,M=new A,S=new A;function T(L){M.fromBufferAttribute(s,L),S.copy(M);const E=a[L];_.copy(E),_.sub(M.multiplyScalar(M.dot(E))).normalize(),y.crossVectors(S,E);const C=y.dot(l[L])<0?-1:1;o.setXYZW(L,_.x,_.y,_.z,C)}for(let L=0,E=x.length;L<E;++L){const b=x[L],C=b.start,w=b.count;for(let I=C,N=C+w;I<N;I+=3)T(e.getX(I+0)),T(e.getX(I+1)),T(e.getX(I+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new un(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);const s=new A,r=new A,o=new A,a=new A,l=new A,c=new A,d=new A,u=new A;if(e)for(let h=0,f=e.count;h<f;h+=3){const g=e.getX(h+0),v=e.getX(h+1),p=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,p),d.subVectors(o,r),u.subVectors(s,r),d.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),a.add(d),l.add(d),c.add(d),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),d.subVectors(o,r),u.subVectors(s,r),d.cross(u),n.setXYZ(h+0,d.x,d.y,d.z),n.setXYZ(h+1,d.x,d.y,d.z),n.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)$t.fromBufferAttribute(e,t),$t.normalize(),e.setXYZ(t,$t.x,$t.y,$t.z)}toNonIndexed(){function e(a,l){const c=a.array,d=a.itemSize,u=a.normalized,h=new c.constructor(l.length*d);let f=0,g=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*d;for(let m=0;m<d;m++)h[g++]=c[f++]}return new un(h,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Je,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let d=0,u=c.length;d<u;d++){const h=c[d],f=e(h,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let u=0,h=c.length;u<h;u++){const f=c[u];d.push(f.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(t))}const r=e.morphAttributes;for(const c in r){const d=[],u=r[c];for(let h=0,f=u.length;h<f;h++)d.push(u[h].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,d=o.length;c<d;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const kd=new je,ys=new ja,ea=new vi,zd=new A,ta=new A,na=new A,ia=new A,Fl=new A,sa=new A,Hd=new A,ra=new A;class J extends ht{constructor(e=new Je,t=new At){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){sa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const d=a[l],u=r[l];d!==0&&(Fl.fromBufferAttribute(u,e),o?sa.addScaledVector(Fl,d):sa.addScaledVector(Fl.sub(t),d))}t.add(sa)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(r),ys.copy(e.ray).recast(e.near),!(ea.containsPoint(ys.origin)===!1&&(ys.intersectSphere(ea,zd)===null||ys.origin.distanceToSquared(zd)>(e.far-e.near)**2))&&(kd.copy(r).invert(),ys.copy(e.ray).applyMatrix4(kd),!(n.boundingBox!==null&&ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ys)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=h.length;g<v;g++){const p=h[g],m=o[p.materialIndex],x=Math.max(p.start,f.start),_=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let y=x,M=_;y<M;y+=3){const S=a.getX(y),T=a.getX(y+1),L=a.getX(y+2);s=oa(this,m,e,n,c,d,u,S,T,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const x=a.getX(p),_=a.getX(p+1),y=a.getX(p+2);s=oa(this,o,e,n,c,d,u,x,_,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=h.length;g<v;g++){const p=h[g],m=o[p.materialIndex],x=Math.max(p.start,f.start),_=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let y=x,M=_;y<M;y+=3){const S=y,T=y+1,L=y+2;s=oa(this,m,e,n,c,d,u,S,T,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const x=p,_=p+1,y=p+2;s=oa(this,o,e,n,c,d,u,x,_,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function bg(i,e,t,n,s,r,o,a){let l;if(e.side===xn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===fi,a),l===null)return null;ra.copy(a),ra.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(ra);return c<t.near||c>t.far?null:{distance:c,point:ra.clone(),object:i}}function oa(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,ta),i.getVertexPosition(l,na),i.getVertexPosition(c,ia);const d=bg(i,e,t,n,ta,na,ia,Hd);if(d){const u=new A;Hn.getBarycoord(Hd,ta,na,ia,u),s&&(d.uv=Hn.getInterpolatedAttribute(s,a,l,c,u,new ge)),r&&(d.uv1=Hn.getInterpolatedAttribute(r,a,l,c,u,new ge)),o&&(d.normal=Hn.getInterpolatedAttribute(o,a,l,c,u,new A),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const h={a,b:l,c,normal:new A,materialIndex:0};Hn.getNormal(ta,na,ia,h.normal),d.face=h,d.barycoord=u}return d}class en extends Je{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],d=[],u=[];let h=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ge(c,3)),this.setAttribute("normal",new Ge(d,3)),this.setAttribute("uv",new Ge(u,2));function g(v,p,m,x,_,y,M,S,T,L,E){const b=y/T,C=M/L,w=y/2,I=M/2,N=S/2,F=T+1,B=L+1;let Y=0,O=0;const j=new A;for(let ue=0;ue<B;ue++){const ie=ue*C-I;for(let ae=0;ae<F;ae++){const fe=ae*b-w;j[v]=fe*x,j[p]=ie*_,j[m]=N,c.push(j.x,j.y,j.z),j[v]=0,j[p]=0,j[m]=S>0?1:-1,d.push(j.x,j.y,j.z),u.push(ae/T),u.push(1-ue/L),Y+=1}}for(let ue=0;ue<L;ue++)for(let ie=0;ie<T;ie++){const ae=h+ie+F*ue,fe=h+ie+F*(ue+1),te=h+(ie+1)+F*(ue+1),xe=h+(ie+1)+F*ue;l.push(ae,fe,xe),l.push(fe,te,xe),O+=6}a.addGroup(f,O,E),f+=O,h+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new en(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Mr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function pn(i){const e={};for(let t=0;t<i.length;t++){const n=Mr(i[t]);for(const s in n)e[s]=n[s]}return e}function Sg(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ff(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}const eu={clone:Mr,merge:pn};var wg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Eg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class gi extends ti{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wg,this.fragmentShader=Eg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Mr(e.uniforms),this.uniformsGroups=Sg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Of extends ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ki=new A,Vd=new ge,Gd=new ge;class tn extends Of{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=_r*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(oo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _r*2*Math.atan(Math.tan(oo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ki.x,Ki.y).multiplyScalar(-e/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ki.x,Ki.y).multiplyScalar(-e/Ki.z)}getViewSize(e,t){return this.getViewBounds(e,Vd,Gd),t.subVectors(Gd,Vd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(oo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ks=-90,$s=1;class Tg extends ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new tn(Ks,$s,e,t);s.layers=this.layers,this.add(s);const r=new tn(Ks,$s,e,t);r.layers=this.layers,this.add(r);const o=new tn(Ks,$s,e,t);o.layers=this.layers,this.add(o);const a=new tn(Ks,$s,e,t);a.layers=this.layers,this.add(a);const l=new tn(Ks,$s,e,t);l.layers=this.layers,this.add(l);const c=new tn(Ks,$s,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ba)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,d]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,d),e.setRenderTarget(u,h,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Bf extends qt{constructor(e=[],t=vr,n,s,r,o,a,l,c,d){super(e,t,n,s,r,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ag extends Ni{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Bf(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new en(5,5,5),r=new gi({name:"CubemapFromEquirect",uniforms:Mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xn,blending:ns});r.uniforms.tEquirect.value=t;const o=new J(s,r),a=t.minFilter;return t.minFilter===ui&&(t.minFilter=ln),new Tg(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}class Ve extends ht{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Rg={type:"move"};class Ol{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const v of e.hand.values()){const p=t.getJointPose(v,n),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=d.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Rg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ve;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class zu{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ie(e),this.density=t}clone(){return new zu(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class kf extends ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class zf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Qc,this.updateRanges=[],this.version=0,this.uuid=Gn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const fn=new A;class Eo{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Qn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_t(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Qn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Qn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Qn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Qn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),s=_t(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),s=_t(s,this.array),r=_t(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new un(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Eo(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Oi extends ti{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Zs;const Xr=new A,Js=new A,Qs=new A,er=new ge,Yr=new ge,Hf=new je,aa=new A,jr=new A,la=new A,Wd=new ge,Bl=new ge,qd=new ge;class us extends ht{constructor(e=new Oi){if(super(),this.isSprite=!0,this.type="Sprite",Zs===void 0){Zs=new Je;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new zf(t,5);Zs.setIndex([0,1,2,0,2,3]),Zs.setAttribute("position",new Eo(n,3,0,!1)),Zs.setAttribute("uv",new Eo(n,2,3,!1))}this.geometry=Zs,this.material=e,this.center=new ge(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Js.setFromMatrixScale(this.matrixWorld),Hf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Qs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Js.multiplyScalar(-Qs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;ca(aa.set(-.5,-.5,0),Qs,o,Js,s,r),ca(jr.set(.5,-.5,0),Qs,o,Js,s,r),ca(la.set(.5,.5,0),Qs,o,Js,s,r),Wd.set(0,0),Bl.set(1,0),qd.set(1,1);let a=e.ray.intersectTriangle(aa,jr,la,!1,Xr);if(a===null&&(ca(jr.set(-.5,.5,0),Qs,o,Js,s,r),Bl.set(0,1),a=e.ray.intersectTriangle(aa,la,jr,!1,Xr),a===null))return;const l=e.ray.origin.distanceTo(Xr);l<e.near||l>e.far||t.push({distance:l,point:Xr.clone(),uv:Hn.getInterpolation(Xr,aa,jr,la,Wd,Bl,qd,new ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function ca(i,e,t,n,s,r){er.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Yr.x=r*er.x-s*er.y,Yr.y=s*er.x+r*er.y):Yr.copy(er),i.copy(e),i.x+=Yr.x,i.y+=Yr.y,i.applyMatrix4(Hf)}const Xd=new A,Yd=new ct,jd=new ct,Cg=new A,Kd=new je,ua=new A,kl=new vi,$d=new je,zl=new ja;class Pg extends J{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=_d,this.bindMatrix=new je,this.bindMatrixInverse=new je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Fi),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ua),this.boundingBox.expandByPoint(ua)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new vi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ua),this.boundingSphere.expandByPoint(ua)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kl.copy(this.boundingSphere),kl.applyMatrix4(s),e.ray.intersectsSphere(kl)!==!1&&($d.copy(s).invert(),zl.copy(e.ray).applyMatrix4($d),!(this.boundingBox!==null&&zl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,zl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new ct,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===_d?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Rm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;Yd.fromBufferAttribute(s.attributes.skinIndex,e),jd.fromBufferAttribute(s.attributes.skinWeight,e),Xd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=jd.getComponent(r);if(o!==0){const a=Yd.getComponent(r);Kd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Cg.copy(Xd).applyMatrix4(Kd),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Vf extends ht{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Do extends qt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=vn,d=vn,u,h){super(null,o,a,l,c,d,s,r,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Zd=new je,Lg=new je;class Hu{constructor(e=[],t=[]){this.uuid=Gn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:Lg;Zd.multiplyMatrices(a,t[r]),Zd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Hu(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Do(t,e,e,Vn,ei);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Vf),this.bones.push(o),this.boneInverses.push(new je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const o=t[s];e.bones.push(o.uuid);const a=n[s];e.boneInverses.push(a.toArray())}return e}}class tu extends un{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const tr=new je,Jd=new je,da=[],Qd=new Fi,Ig=new je,Kr=new J,$r=new vi;class Dn extends J{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new tu(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ig)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Fi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,tr),Qd.copy(e.boundingBox).applyMatrix4(tr),this.boundingBox.union(Qd)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,tr),$r.copy(e.boundingSphere).applyMatrix4(tr),this.boundingSphere.union($r)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Kr.geometry=this.geometry,Kr.material=this.material,Kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$r.copy(this.boundingSphere),$r.applyMatrix4(n),e.ray.intersectsSphere($r)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,tr),Jd.multiplyMatrices(n,tr),Kr.matrixWorld=Jd,Kr.raycast(e,da);for(let o=0,a=da.length;o<a;o++){const l=da[o];l.instanceId=r,l.object=this,t.push(l)}da.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new tu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Do(new Float32Array(s*this.count),s,this.count,Nu,ei));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Hl=new A,Dg=new A,Ng=new it;class Ji{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Hl.subVectors(n,t).cross(Dg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Hl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Ng.getNormalMatrix(e),s=this.coplanarPoint(Hl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const _s=new vi,Ug=new ge(.5,.5),ha=new A;class Vu{constructor(e=new Ji,t=new Ji,n=new Ji,s=new Ji,r=new Ji,o=new Ji){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=di,n=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],d=r[4],u=r[5],h=r[6],f=r[7],g=r[8],v=r[9],p=r[10],m=r[11],x=r[12],_=r[13],y=r[14],M=r[15];if(s[0].setComponents(c-o,f-d,m-g,M-x).normalize(),s[1].setComponents(c+o,f+d,m+g,M+x).normalize(),s[2].setComponents(c+a,f+u,m+v,M+_).normalize(),s[3].setComponents(c-a,f-u,m-v,M-_).normalize(),n)s[4].setComponents(l,h,p,y).normalize(),s[5].setComponents(c-l,f-h,m-p,M-y).normalize();else if(s[4].setComponents(c-l,f-h,m-p,M-y).normalize(),t===di)s[5].setComponents(c+l,f+h,m+p,M+y).normalize();else if(t===Ba)s[5].setComponents(l,h,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(e){_s.center.set(0,0,0);const t=Ug.distanceTo(e.center);return _s.radius=.7071067811865476+t,_s.applyMatrix4(e.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(ha.x=s.normal.x>0?e.max.x:e.min.x,ha.y=s.normal.y>0?e.max.y:e.min.y,ha.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ha)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class sn extends ti{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ka=new A,za=new A,eh=new je,Zr=new ja,fa=new vi,Vl=new A,th=new A;class Qt extends ht{constructor(e=new Je,t=new sn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ka.fromBufferAttribute(t,s-1),za.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ka.distanceTo(za);e.setAttribute("lineDistance",new Ge(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fa.copy(n.boundingSphere),fa.applyMatrix4(s),fa.radius+=r,e.ray.intersectsSphere(fa)===!1)return;eh.copy(s).invert(),Zr.copy(e.ray).applyMatrix4(eh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,d=n.index,h=n.attributes.position;if(d!==null){const f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let v=f,p=g-1;v<p;v+=c){const m=d.getX(v),x=d.getX(v+1),_=pa(this,e,Zr,l,m,x,v);_&&t.push(_)}if(this.isLineLoop){const v=d.getX(g-1),p=d.getX(f),m=pa(this,e,Zr,l,v,p,g-1);m&&t.push(m)}}else{const f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=f,p=g-1;v<p;v+=c){const m=pa(this,e,Zr,l,v,v+1,v);m&&t.push(m)}if(this.isLineLoop){const v=pa(this,e,Zr,l,g-1,f,g-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function pa(i,e,t,n,s,r,o){const a=i.geometry.attributes.position;if(ka.fromBufferAttribute(a,s),za.fromBufferAttribute(a,r),t.distanceSqToSegment(ka,za,Vl,th)>n)return;Vl.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Vl);if(!(c<e.near||c>e.far))return{distance:c,point:th.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const nh=new A,ih=new A;class Fg extends Qt{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)nh.fromBufferAttribute(t,s),ih.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+nh.distanceTo(ih);e.setAttribute("lineDistance",new Ge(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Gu extends Qt{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Wu extends ti{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const sh=new je,nu=new ja,ma=new vi,ga=new A;class Gf extends ht{constructor(e=new Je,t=new Wu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ma.copy(n.boundingSphere),ma.applyMatrix4(s),ma.radius+=r,e.ray.intersectsSphere(ma)===!1)return;sh.copy(s).invert(),nu.copy(e.ray).applyMatrix4(sh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const h=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=h,v=f;g<v;g++){const p=c.getX(g);ga.fromBufferAttribute(u,p),rh(ga,p,l,s,e,t,this)}}else{const h=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=h,v=f;g<v;g++)ga.fromBufferAttribute(u,g),rh(ga,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function rh(i,e,t,n,s,r,o){const a=nu.distanceSqToPoint(i);if(a<t){const l=new A;nu.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class xi extends qt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Wf extends qt{constructor(e,t,n=Is,s,r,o,a=vn,l=vn,c,d=yo,u=1){if(d!==yo&&d!==_o)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:u};super(h,s,r,o,a,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ku(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class qf extends qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class No extends Je{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],l=[],c=[],d=t/2,u=Math.PI/2*e,h=t,f=2*u+h,g=n*2+r,v=s+1,p=new A,m=new A;for(let x=0;x<=g;x++){let _=0,y=0,M=0,S=0;if(x<=n){const E=x/n,b=E*Math.PI/2;y=-d-e*Math.cos(b),M=e*Math.sin(b),S=-e*Math.cos(b),_=E*u}else if(x<=n+r){const E=(x-n)/r;y=-d+E*t,M=e,S=0,_=u+E*h}else{const E=(x-n-r)/n,b=E*Math.PI/2;y=d+e*Math.sin(b),M=e*Math.cos(b),S=e*Math.sin(b),_=u+h+E*u}const T=Math.max(0,Math.min(1,_/f));let L=0;x===0?L=.5/s:x===g&&(L=-.5/s);for(let E=0;E<=s;E++){const b=E/s,C=b*Math.PI*2,w=Math.sin(C),I=Math.cos(C);m.x=-M*I,m.y=y,m.z=M*w,a.push(m.x,m.y,m.z),p.set(-M*I,S,M*w),p.normalize(),l.push(p.x,p.y,p.z),c.push(b+L,T)}if(x>0){const E=(x-1)*v;for(let b=0;b<s;b++){const C=E+b,w=E+b+1,I=x*v+b,N=x*v+b+1;o.push(C,w,I),o.push(w,N,I)}}}this.setIndex(o),this.setAttribute("position",new Ge(a,3)),this.setAttribute("normal",new Ge(l,3)),this.setAttribute("uv",new Ge(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new No(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Uo extends Je{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],l=[],c=new A,d=new ge;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,h=3;u<=t;u++,h+=3){const f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),d.x=(o[h]/e+1)/2,d.y=(o[h+1]/e+1)/2,l.push(d.x,d.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ge(o,3)),this.setAttribute("normal",new Ge(a,3)),this.setAttribute("uv",new Ge(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Uo(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class pt extends Je{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const d=[],u=[],h=[],f=[];let g=0;const v=[],p=n/2;let m=0;x(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(d),this.setAttribute("position",new Ge(u,3)),this.setAttribute("normal",new Ge(h,3)),this.setAttribute("uv",new Ge(f,2));function x(){const y=new A,M=new A;let S=0;const T=(t-e)/n;for(let L=0;L<=r;L++){const E=[],b=L/r,C=b*(t-e)+e;for(let w=0;w<=s;w++){const I=w/s,N=I*l+a,F=Math.sin(N),B=Math.cos(N);M.x=C*F,M.y=-b*n+p,M.z=C*B,u.push(M.x,M.y,M.z),y.set(F,T,B).normalize(),h.push(y.x,y.y,y.z),f.push(I,1-b),E.push(g++)}v.push(E)}for(let L=0;L<s;L++)for(let E=0;E<r;E++){const b=v[E][L],C=v[E+1][L],w=v[E+1][L+1],I=v[E][L+1];(e>0||E!==0)&&(d.push(b,C,I),S+=3),(t>0||E!==r-1)&&(d.push(C,w,I),S+=3)}c.addGroup(m,S,0),m+=S}function _(y){const M=g,S=new ge,T=new A;let L=0;const E=y===!0?e:t,b=y===!0?1:-1;for(let w=1;w<=s;w++)u.push(0,p*b,0),h.push(0,b,0),f.push(.5,.5),g++;const C=g;for(let w=0;w<=s;w++){const N=w/s*l+a,F=Math.cos(N),B=Math.sin(N);T.x=E*B,T.y=p*b,T.z=E*F,u.push(T.x,T.y,T.z),h.push(0,b,0),S.x=F*.5+.5,S.y=B*.5*b+.5,f.push(S.x,S.y),g++}for(let w=0;w<s;w++){const I=M+w,N=C+w;y===!0?d.push(N,N+1,I):d.push(N+1,N,I),L+=3}c.addGroup(m,L,y===!0?1:2),m+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Fo extends pt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Fo(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class qu extends Je{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),c(n),d(),this.setAttribute("position",new Ge(r,3)),this.setAttribute("normal",new Ge(r.slice(),3)),this.setAttribute("uv",new Ge(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const _=new A,y=new A,M=new A;for(let S=0;S<t.length;S+=3)f(t[S+0],_),f(t[S+1],y),f(t[S+2],M),l(_,y,M,x)}function l(x,_,y,M){const S=M+1,T=[];for(let L=0;L<=S;L++){T[L]=[];const E=x.clone().lerp(y,L/S),b=_.clone().lerp(y,L/S),C=S-L;for(let w=0;w<=C;w++)w===0&&L===S?T[L][w]=E:T[L][w]=E.clone().lerp(b,w/C)}for(let L=0;L<S;L++)for(let E=0;E<2*(S-L)-1;E++){const b=Math.floor(E/2);E%2===0?(h(T[L][b+1]),h(T[L+1][b]),h(T[L][b])):(h(T[L][b+1]),h(T[L+1][b+1]),h(T[L+1][b]))}}function c(x){const _=new A;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(x),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function d(){const x=new A;for(let _=0;_<r.length;_+=3){x.x=r[_+0],x.y=r[_+1],x.z=r[_+2];const y=p(x)/2/Math.PI+.5,M=m(x)/Math.PI+.5;o.push(y,1-M)}g(),u()}function u(){for(let x=0;x<o.length;x+=6){const _=o[x+0],y=o[x+2],M=o[x+4],S=Math.max(_,y,M),T=Math.min(_,y,M);S>.9&&T<.1&&(_<.2&&(o[x+0]+=1),y<.2&&(o[x+2]+=1),M<.2&&(o[x+4]+=1))}}function h(x){r.push(x.x,x.y,x.z)}function f(x,_){const y=x*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function g(){const x=new A,_=new A,y=new A,M=new A,S=new ge,T=new ge,L=new ge;for(let E=0,b=0;E<r.length;E+=9,b+=6){x.set(r[E+0],r[E+1],r[E+2]),_.set(r[E+3],r[E+4],r[E+5]),y.set(r[E+6],r[E+7],r[E+8]),S.set(o[b+0],o[b+1]),T.set(o[b+2],o[b+3]),L.set(o[b+4],o[b+5]),M.copy(x).add(_).add(y).divideScalar(3);const C=p(M);v(S,b+0,x,C),v(T,b+2,_,C),v(L,b+4,y,C)}}function v(x,_,y,M){M<0&&x.x===1&&(o[_]=x.x-1),y.x===0&&y.z===0&&(o[_]=M/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qu(e.vertices,e.indices,e.radius,e.details)}}class yi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const d=n[s],h=n[s+1]-d,f=(o-d)/h;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ge:new A);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new A,s=[],r=[],o=[],a=new A,l=new je;for(let f=0;f<=e;f++){const g=f/e;s[f]=this.getTangentAt(g,new A)}r[0]=new A,o[0]=new A;let c=Number.MAX_VALUE;const d=Math.abs(s[0].x),u=Math.abs(s[0].y),h=Math.abs(s[0].z);d<=c&&(c=d,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(rt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(rt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Xu extends yi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ge){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const d=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*d-f*u+this.aX,c=h*u+f*d+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Og extends Xu{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Yu(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,d,u){let h=(o-r)/c-(a-r)/(c+d)+(a-o)/d,f=(a-o)/d-(l-o)/(d+u)+(l-a)/u;h*=d,f*=d,s(o,a,h,f)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const xa=new A,Gl=new Yu,Wl=new Yu,ql=new Yu;class br extends yi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new A){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,d;this.closed||a>0?c=s[(a-1)%r]:(xa.subVectors(s[0],s[1]).add(s[0]),c=xa);const u=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?d=s[(a+2)%r]:(xa.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=xa),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(h),f),p=Math.pow(h.distanceToSquared(d),f);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),Gl.initNonuniformCatmullRom(c.x,u.x,h.x,d.x,g,v,p),Wl.initNonuniformCatmullRom(c.y,u.y,h.y,d.y,g,v,p),ql.initNonuniformCatmullRom(c.z,u.z,h.z,d.z,g,v,p)}else this.curveType==="catmullrom"&&(Gl.initCatmullRom(c.x,u.x,h.x,d.x,this.tension),Wl.initCatmullRom(c.y,u.y,h.y,d.y,this.tension),ql.initCatmullRom(c.z,u.z,h.z,d.z,this.tension));return n.set(Gl.calc(l),Wl.calc(l),ql.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new A().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function oh(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Bg(i,e){const t=1-i;return t*t*e}function kg(i,e){return 2*(1-i)*i*e}function zg(i,e){return i*i*e}function lo(i,e,t,n){return Bg(i,e)+kg(i,t)+zg(i,n)}function Hg(i,e){const t=1-i;return t*t*t*e}function Vg(i,e){const t=1-i;return 3*t*t*i*e}function Gg(i,e){return 3*(1-i)*i*i*e}function Wg(i,e){return i*i*i*e}function co(i,e,t,n,s){return Hg(i,e)+Vg(i,t)+Gg(i,n)+Wg(i,s)}class Xf extends yi{constructor(e=new ge,t=new ge,n=new ge,s=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ge){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(co(e,s.x,r.x,o.x,a.x),co(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class qg extends yi{constructor(e=new A,t=new A,n=new A,s=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new A){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(co(e,s.x,r.x,o.x,a.x),co(e,s.y,r.y,o.y,a.y),co(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Yf extends yi{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Xg extends yi{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class jf extends yi{constructor(e=new ge,t=new ge,n=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ge){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(lo(e,s.x,r.x,o.x),lo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Kf extends yi{constructor(e=new A,t=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new A){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(lo(e,s.x,r.x,o.x),lo(e,s.y,r.y,o.y),lo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class $f extends yi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],d=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(oh(a,l.x,c.x,d.x,u.x),oh(a,l.y,c.y,d.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new ge().fromArray(s))}return this}}var Ha=Object.freeze({__proto__:null,ArcCurve:Og,CatmullRomCurve3:br,CubicBezierCurve:Xf,CubicBezierCurve3:qg,EllipseCurve:Xu,LineCurve:Yf,LineCurve3:Xg,QuadraticBezierCurve:jf,QuadraticBezierCurve3:Kf,SplineCurve:$f});class Yg extends yi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ha[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const d=l[c];n&&n.equals(d)||(t.push(d),n=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Ha[s.type]().fromJSON(s))}return this}}class ah extends Yg{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Yf(this.currentPoint.clone(),new ge(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new jf(this.currentPoint.clone(),new ge(e,t),new ge(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new Xf(this.currentPoint.clone(),new ge(e,t),new ge(n,s),new ge(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new $f(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){const c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+c,t+d,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){const c=new Xu(e,t,n,s,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Ka extends ah{constructor(e){super(e),this.uuid=Gn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new ah().fromJSON(s))}return this}}function jg(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Zf(i,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Qg(i,e,r,t)),i.length>80*t){a=1/0,l=1/0;let d=-1/0,u=-1/0;for(let h=t;h<s;h+=t){const f=i[h],g=i[h+1];f<a&&(a=f),g<l&&(l=g),f>d&&(d=f),g>u&&(u=g)}c=Math.max(d-a,u-l),c=c!==0?32767/c:0}return To(r,o,t,a,l,c,0),o}function Zf(i,e,t,n,s){let r;if(s===u0(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=lh(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=lh(o/n|0,i[o],i[o+1],r);return r&&Sr(r,r.next)&&(Ro(r),r=r.next),r}function Ds(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Sr(t,t.next)||Ft(t.prev,t,t.next)===0)){if(Ro(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function To(i,e,t,n,s,r,o){if(!i)return;!o&&r&&s0(i,n,s,r);let a=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?$g(i,n,s,r):Kg(i)){e.push(l.i,i.i,c.i),Ro(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Zg(Ds(i),e),To(i,e,t,n,s,r,2)):o===2&&Jg(i,e,t,n,s,r):To(Ds(i),e,t,n,s,r,1);break}}}function Kg(i){const e=i.prev,t=i,n=i.next;if(Ft(e,t,n)>=0)return!1;const s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,d=Math.min(s,r,o),u=Math.min(a,l,c),h=Math.max(s,r,o),f=Math.max(a,l,c);let g=n.next;for(;g!==e;){if(g.x>=d&&g.x<=h&&g.y>=u&&g.y<=f&&to(s,a,r,l,o,c,g.x,g.y)&&Ft(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function $g(i,e,t,n){const s=i.prev,r=i,o=i.next;if(Ft(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,d=s.y,u=r.y,h=o.y,f=Math.min(a,l,c),g=Math.min(d,u,h),v=Math.max(a,l,c),p=Math.max(d,u,h),m=iu(f,g,e,t,n),x=iu(v,p,e,t,n);let _=i.prevZ,y=i.nextZ;for(;_&&_.z>=m&&y&&y.z<=x;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&to(a,d,l,u,c,h,_.x,_.y)&&Ft(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=f&&y.x<=v&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&to(a,d,l,u,c,h,y.x,y.y)&&Ft(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=m;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&to(a,d,l,u,c,h,_.x,_.y)&&Ft(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=x;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&to(a,d,l,u,c,h,y.x,y.y)&&Ft(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Zg(i,e){let t=i;do{const n=t.prev,s=t.next.next;!Sr(n,s)&&Qf(n,t,t.next,s)&&Ao(n,s)&&Ao(s,n)&&(e.push(n.i,t.i,s.i),Ro(t),Ro(t.next),t=i=s),t=t.next}while(t!==i);return Ds(t)}function Jg(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&a0(o,a)){let l=ep(o,a);o=Ds(o,o.next),l=Ds(l,l.next),To(o,e,t,n,s,r,0),To(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Qg(i,e,t,n){const s=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Zf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(o0(c))}s.sort(e0);for(let r=0;r<s.length;r++)t=t0(s[r],t);return t}function e0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function t0(i,e){const t=n0(i,e);if(!t)return e;const n=ep(t,i);return Ds(n,n.next),Ds(t,t.next)}function n0(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,o;if(Sr(i,t))return t;do{if(Sr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,c=o.y;let d=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Jf(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){const u=Math.abs(s-t.y)/(n-t.x);Ao(t,i)&&(u<d||u===d&&(t.x>o.x||t.x===o.x&&i0(o,t)))&&(o=t,d=u)}t=t.next}while(t!==a);return o}function i0(i,e){return Ft(i.prev,i,e.prev)<0&&Ft(e.next,i,i.next)<0}function s0(i,e,t,n){let s=i;do s.z===0&&(s.z=iu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,r0(s)}function r0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function iu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function o0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Jf(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function to(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Jf(i,e,t,n,s,r,o,a)}function a0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!l0(i,e)&&(Ao(i,e)&&Ao(e,i)&&c0(i,e)&&(Ft(i.prev,i,e.prev)||Ft(i,e.prev,e))||Sr(i,e)&&Ft(i.prev,i,i.next)>0&&Ft(e.prev,e,e.next)>0)}function Ft(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Sr(i,e){return i.x===e.x&&i.y===e.y}function Qf(i,e,t,n){const s=ya(Ft(i,e,t)),r=ya(Ft(i,e,n)),o=ya(Ft(t,n,i)),a=ya(Ft(t,n,e));return!!(s!==r&&o!==a||s===0&&va(i,t,e)||r===0&&va(i,n,e)||o===0&&va(t,i,n)||a===0&&va(t,e,n))}function va(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ya(i){return i>0?1:i<0?-1:0}function l0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Qf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ao(i,e){return Ft(i.prev,i,i.next)<0?Ft(i,e,i.next)>=0&&Ft(i,i.prev,e)>=0:Ft(i,e,i.prev)<0||Ft(i,i.next,e)<0}function c0(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function ep(i,e){const t=su(i.i,i.x,i.y),n=su(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function lh(i,e,t,n){const s=su(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ro(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function su(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function u0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class d0{static triangulate(e,t,n=2){return jg(e,t,n)}}class Ci{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return Ci.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];ch(e),uh(n,e);let o=e.length;t.forEach(ch);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,uh(n,t[l]);const a=d0.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function ch(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function uh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class ju extends Je{constructor(e=new Ka([new ge(.5,.5),new ge(-.5,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new Ge(s,3)),this.setAttribute("uv",new Ge(r,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:h0;let _,y=!1,M,S,T,L;m&&(_=m.getSpacedPoints(d),y=!0,h=!1,M=m.computeFrenetFrames(d,!1),S=new A,T=new A,L=new A),h||(p=0,f=0,g=0,v=0);const E=a.extractPoints(c);let b=E.shape;const C=E.holes;if(!Ci.isClockWise(b)){b=b.reverse();for(let ce=0,le=C.length;ce<le;ce++){const re=C[ce];Ci.isClockWise(re)&&(C[ce]=re.reverse())}}function I(ce){const re=10000000000000001e-36;let oe=ce[0];for(let be=1;be<=ce.length;be++){const ye=be%ce.length,Ee=ce[ye],tt=Ee.x-oe.x,He=Ee.y-oe.y,D=tt*tt+He*He,R=Math.max(Math.abs(Ee.x),Math.abs(Ee.y),Math.abs(oe.x),Math.abs(oe.y)),G=re*R*R;if(D<=G){ce.splice(ye,1),be--;continue}oe=Ee}}I(b),C.forEach(I);const N=C.length,F=b;for(let ce=0;ce<N;ce++){const le=C[ce];b=b.concat(le)}function B(ce,le,re){return le||console.error("THREE.ExtrudeGeometry: vec does not exist"),ce.clone().addScaledVector(le,re)}const Y=b.length;function O(ce,le,re){let oe,be,ye;const Ee=ce.x-le.x,tt=ce.y-le.y,He=re.x-ce.x,D=re.y-ce.y,R=Ee*Ee+tt*tt,G=Ee*D-tt*He;if(Math.abs(G)>Number.EPSILON){const Q=Math.sqrt(R),de=Math.sqrt(He*He+D*D),ee=le.x-tt/Q,Fe=le.y+Ee/Q,Se=re.x-D/de,De=re.y+He/de,Oe=((Se-ee)*D-(De-Fe)*He)/(Ee*D-tt*He);oe=ee+Ee*Oe-ce.x,be=Fe+tt*Oe-ce.y;const me=oe*oe+be*be;if(me<=2)return new ge(oe,be);ye=Math.sqrt(me/2)}else{let Q=!1;Ee>Number.EPSILON?He>Number.EPSILON&&(Q=!0):Ee<-Number.EPSILON?He<-Number.EPSILON&&(Q=!0):Math.sign(tt)===Math.sign(D)&&(Q=!0),Q?(oe=-tt,be=Ee,ye=Math.sqrt(R)):(oe=Ee,be=tt,ye=Math.sqrt(R/2))}return new ge(oe/ye,be/ye)}const j=[];for(let ce=0,le=F.length,re=le-1,oe=ce+1;ce<le;ce++,re++,oe++)re===le&&(re=0),oe===le&&(oe=0),j[ce]=O(F[ce],F[re],F[oe]);const ue=[];let ie,ae=j.concat();for(let ce=0,le=N;ce<le;ce++){const re=C[ce];ie=[];for(let oe=0,be=re.length,ye=be-1,Ee=oe+1;oe<be;oe++,ye++,Ee++)ye===be&&(ye=0),Ee===be&&(Ee=0),ie[oe]=O(re[oe],re[ye],re[Ee]);ue.push(ie),ae=ae.concat(ie)}let fe;if(p===0)fe=Ci.triangulateShape(F,C);else{const ce=[],le=[];for(let re=0;re<p;re++){const oe=re/p,be=f*Math.cos(oe*Math.PI/2),ye=g*Math.sin(oe*Math.PI/2)+v;for(let Ee=0,tt=F.length;Ee<tt;Ee++){const He=B(F[Ee],j[Ee],ye);Me(He.x,He.y,-be),oe===0&&ce.push(He)}for(let Ee=0,tt=N;Ee<tt;Ee++){const He=C[Ee];ie=ue[Ee];const D=[];for(let R=0,G=He.length;R<G;R++){const Q=B(He[R],ie[R],ye);Me(Q.x,Q.y,-be),oe===0&&D.push(Q)}oe===0&&le.push(D)}}fe=Ci.triangulateShape(ce,le)}const te=fe.length,xe=g+v;for(let ce=0;ce<Y;ce++){const le=h?B(b[ce],ae[ce],xe):b[ce];y?(T.copy(M.normals[0]).multiplyScalar(le.x),S.copy(M.binormals[0]).multiplyScalar(le.y),L.copy(_[0]).add(T).add(S),Me(L.x,L.y,L.z)):Me(le.x,le.y,0)}for(let ce=1;ce<=d;ce++)for(let le=0;le<Y;le++){const re=h?B(b[le],ae[le],xe):b[le];y?(T.copy(M.normals[ce]).multiplyScalar(re.x),S.copy(M.binormals[ce]).multiplyScalar(re.y),L.copy(_[ce]).add(T).add(S),Me(L.x,L.y,L.z)):Me(re.x,re.y,u/d*ce)}for(let ce=p-1;ce>=0;ce--){const le=ce/p,re=f*Math.cos(le*Math.PI/2),oe=g*Math.sin(le*Math.PI/2)+v;for(let be=0,ye=F.length;be<ye;be++){const Ee=B(F[be],j[be],oe);Me(Ee.x,Ee.y,u+re)}for(let be=0,ye=C.length;be<ye;be++){const Ee=C[be];ie=ue[be];for(let tt=0,He=Ee.length;tt<He;tt++){const D=B(Ee[tt],ie[tt],oe);y?Me(D.x,D.y+_[d-1].y,_[d-1].x+re):Me(D.x,D.y,u+re)}}}q(),K();function q(){const ce=s.length/3;if(h){let le=0,re=Y*le;for(let oe=0;oe<te;oe++){const be=fe[oe];Te(be[2]+re,be[1]+re,be[0]+re)}le=d+p*2,re=Y*le;for(let oe=0;oe<te;oe++){const be=fe[oe];Te(be[0]+re,be[1]+re,be[2]+re)}}else{for(let le=0;le<te;le++){const re=fe[le];Te(re[2],re[1],re[0])}for(let le=0;le<te;le++){const re=fe[le];Te(re[0]+Y*d,re[1]+Y*d,re[2]+Y*d)}}n.addGroup(ce,s.length/3-ce,0)}function K(){const ce=s.length/3;let le=0;ve(F,le),le+=F.length;for(let re=0,oe=C.length;re<oe;re++){const be=C[re];ve(be,le),le+=be.length}n.addGroup(ce,s.length/3-ce,1)}function ve(ce,le){let re=ce.length;for(;--re>=0;){const oe=re;let be=re-1;be<0&&(be=ce.length-1);for(let ye=0,Ee=d+p*2;ye<Ee;ye++){const tt=Y*ye,He=Y*(ye+1),D=le+oe+tt,R=le+be+tt,G=le+be+He,Q=le+oe+He;We(D,R,G,Q)}}}function Me(ce,le,re){l.push(ce),l.push(le),l.push(re)}function Te(ce,le,re){$e(ce),$e(le),$e(re);const oe=s.length/3,be=x.generateTopUV(n,s,oe-3,oe-2,oe-1);U(be[0]),U(be[1]),U(be[2])}function We(ce,le,re,oe){$e(ce),$e(le),$e(oe),$e(le),$e(re),$e(oe);const be=s.length/3,ye=x.generateSideWallUV(n,s,be-6,be-3,be-2,be-1);U(ye[0]),U(ye[1]),U(ye[3]),U(ye[1]),U(ye[2]),U(ye[3])}function $e(ce){s.push(l[ce*3+0]),s.push(l[ce*3+1]),s.push(l[ce*3+2])}function U(ce){r.push(ce.x),r.push(ce.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return f0(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ha[s.type]().fromJSON(s)),new ju(n,e.options)}}const h0={generateTopUV:function(i,e,t,n,s){const r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],d=e[s*3+1];return[new ge(r,o),new ge(a,l),new ge(c,d)]},generateSideWallUV:function(i,e,t,n,s,r){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],d=e[n*3+1],u=e[n*3+2],h=e[s*3],f=e[s*3+1],g=e[s*3+2],v=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(a-d)<Math.abs(o-c)?[new ge(o,1-l),new ge(c,1-u),new ge(h,1-g),new ge(v,1-m)]:[new ge(a,1-l),new ge(d,1-u),new ge(f,1-g),new ge(p,1-m)]}};function f0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Ku extends qu{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ku(e.radius,e.detail)}}class $u extends Je{constructor(e=[new ge(0,-.5),new ge(.5,0),new ge(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=rt(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],d=1/t,u=new A,h=new ge,f=new A,g=new A,v=new A;let p=0,m=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:p=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,f.x=m*1,f.y=-p,f.z=m*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:p=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let x=0;x<=t;x++){const _=n+x*d*s,y=Math.sin(_),M=Math.cos(_);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*y,u.y=e[S].y,u.z=e[S].x*M,o.push(u.x,u.y,u.z),h.x=x/t,h.y=S/(e.length-1),a.push(h.x,h.y);const T=l[3*S+0]*y,L=l[3*S+1],E=l[3*S+0]*M;c.push(T,L,E)}}for(let x=0;x<t;x++)for(let _=0;_<e.length-1;_++){const y=_+x*e.length,M=y,S=y+e.length,T=y+e.length+1,L=y+1;r.push(M,S,L),r.push(T,L,S)}this.setIndex(r),this.setAttribute("position",new Ge(o,3)),this.setAttribute("uv",new Ge(a,2)),this.setAttribute("normal",new Ge(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $u(e.points,e.segments,e.phiStart,e.phiLength)}}class Mn extends Je{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,d=l+1,u=e/a,h=t/l,f=[],g=[],v=[],p=[];for(let m=0;m<d;m++){const x=m*h-o;for(let _=0;_<c;_++){const y=_*u-r;g.push(y,-x,0),v.push(0,0,1),p.push(_/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<a;x++){const _=x+c*m,y=x+c*(m+1),M=x+1+c*(m+1),S=x+1+c*m;f.push(_,y,S),f.push(y,M,S)}this.setIndex(f),this.setAttribute("position",new Ge(g,3)),this.setAttribute("normal",new Ge(v,3)),this.setAttribute("uv",new Ge(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Zu extends Je{constructor(e=new Ka([new ge(0,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let d=0;d<e.length;d++)c(e[d]),this.addGroup(a,l,d),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ge(s,3)),this.setAttribute("normal",new Ge(r,3)),this.setAttribute("uv",new Ge(o,2));function c(d){const u=s.length/3,h=d.extractPoints(t);let f=h.shape;const g=h.holes;Ci.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){const x=g[p];Ci.isClockWise(x)===!0&&(g[p]=x.reverse())}const v=Ci.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){const x=g[p];f=f.concat(x)}for(let p=0,m=f.length;p<m;p++){const x=f[p];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let p=0,m=v.length;p<m;p++){const x=v[p],_=x[0]+u,y=x[1]+u,M=x[2]+u;n.push(_,y,M),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return p0(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const o=t[e.shapes[s]];n.push(o)}return new Zu(n,e.curveSegments)}}function p0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class ft extends Je{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const d=[],u=new A,h=new A,f=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){const x=[],_=m/n;let y=0;m===0&&o===0?y=.5/t:m===n&&l===Math.PI&&(y=-.5/t);for(let M=0;M<=t;M++){const S=M/t;u.x=-e*Math.cos(s+S*r)*Math.sin(o+_*a),u.y=e*Math.cos(o+_*a),u.z=e*Math.sin(s+S*r)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),h.copy(u).normalize(),v.push(h.x,h.y,h.z),p.push(S+y,1-_),x.push(c++)}d.push(x)}for(let m=0;m<n;m++)for(let x=0;x<t;x++){const _=d[m][x+1],y=d[m][x],M=d[m+1][x],S=d[m+1][x+1];(m!==0||o>0)&&f.push(_,y,S),(m!==n-1||l<Math.PI)&&f.push(y,M,S)}this.setIndex(f),this.setAttribute("position",new Ge(g,3)),this.setAttribute("normal",new Ge(v,3)),this.setAttribute("uv",new Ge(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ft(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class St extends Je{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],d=new A,u=new A,h=new A;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const v=g/s*r,p=f/n*Math.PI*2;u.x=(e+t*Math.cos(p))*Math.cos(v),u.y=(e+t*Math.cos(p))*Math.sin(v),u.z=t*Math.sin(p),a.push(u.x,u.y,u.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),h.subVectors(u,d).normalize(),l.push(h.x,h.y,h.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const v=(s+1)*f+g-1,p=(s+1)*(f-1)+g-1,m=(s+1)*(f-1)+g,x=(s+1)*f+g;o.push(v,p,x),o.push(p,m,x)}this.setIndex(o),this.setAttribute("position",new Ge(a,3)),this.setAttribute("normal",new Ge(l,3)),this.setAttribute("uv",new Ge(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new St(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Ns extends Je{constructor(e=new Kf(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new A,l=new A,c=new ge;let d=new A;const u=[],h=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Ge(u,3)),this.setAttribute("normal",new Ge(h,3)),this.setAttribute("uv",new Ge(f,2));function v(){for(let _=0;_<t;_++)p(_);p(r===!1?t:0),x(),m()}function p(_){d=e.getPointAt(_/t,d);const y=o.normals[_],M=o.binormals[_];for(let S=0;S<=s;S++){const T=S/s*Math.PI*2,L=Math.sin(T),E=-Math.cos(T);l.x=E*y.x+L*M.x,l.y=E*y.y+L*M.y,l.z=E*y.z+L*M.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=d.x+n*l.x,a.y=d.y+n*l.y,a.z=d.z+n*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let _=1;_<=t;_++)for(let y=1;y<=s;y++){const M=(s+1)*(_-1)+(y-1),S=(s+1)*_+(y-1),T=(s+1)*_+y,L=(s+1)*(_-1)+y;g.push(M,S,L),g.push(S,T,L)}}function x(){for(let _=0;_<=t;_++)for(let y=0;y<=s;y++)c.x=_/t,c.y=y/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Ns(new Ha[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class we extends ti{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rf,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class _i extends we{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ge(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return rt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class m0 extends ti{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Lm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class g0 extends ti{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class x0 extends sn{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}function _a(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function v0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function y0(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function dh(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function tp(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}class Oo{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class _0 extends Oo{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Md,endingEnd:Md}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case bd:r=e,a=2*t-n;break;case Sd:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case bd:o=e,l=2*n-t;break;case Sd:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}const c=(n-t)*.5,d=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),v=g*g,p=v*g,m=-h*p+2*h*v-h*g,x=(1+h)*p+(-1.5-2*h)*v+(-.5+h)*g+1,_=(-1-f)*p+(1.5+f)*v+.5*g,y=f*p-f*v;for(let M=0;M!==a;++M)r[M]=m*o[d+M]+x*o[c+M]+_*o[l+M]+y*o[u+M];return r}}class M0 extends Oo{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=(n-t)/(s-t),u=1-d;for(let h=0;h!==a;++h)r[h]=o[c+h]*u+o[l+h]*d;return r}}class b0 extends Oo{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class ri{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_a(t,this.TimeBufferType),this.values=_a(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:_a(e.times,Array),values:_a(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new b0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new M0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _0(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Mo:t=this.InterpolantFactoryMethodDiscrete;break;case bo:t=this.InterpolantFactoryMethodLinear;break;case gl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mo;case this.InterpolantFactoryMethodLinear:return bo;case this.InterpolantFactoryMethodSmooth:return gl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&v0(s))for(let a=0,l=s.length;a!==l;++a){const c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===gl,r=e.length-1;let o=1;for(let a=1;a<r;++a){let l=!1;const c=e[a],d=e[a+1];if(c!==d&&(a!==1||c!==e[0]))if(s)l=!0;else{const u=a*n,h=u-n,f=u+n;for(let g=0;g!==n;++g){const v=t[u+g];if(v!==t[h+g]||v!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];const u=a*n,h=o*n;for(let f=0;f!==n;++f)t[h+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}ri.prototype.ValueTypeName="";ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=bo;class Lr extends ri{constructor(e,t,n){super(e,t,n)}}Lr.prototype.ValueTypeName="bool";Lr.prototype.ValueBufferType=Array;Lr.prototype.DefaultInterpolation=Mo;Lr.prototype.InterpolantFactoryMethodLinear=void 0;Lr.prototype.InterpolantFactoryMethodSmooth=void 0;class np extends ri{constructor(e,t,n,s){super(e,t,n,s)}}np.prototype.ValueTypeName="color";class wr extends ri{constructor(e,t,n,s){super(e,t,n,s)}}wr.prototype.ValueTypeName="number";class S0 extends Oo{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t);let c=e*a;for(let d=c+a;c!==d;c+=4)si.slerpFlat(r,0,o,c-a,o,c,l);return r}}class Er extends ri{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new S0(this.times,this.values,this.getValueSize(),e)}}Er.prototype.ValueTypeName="quaternion";Er.prototype.InterpolantFactoryMethodSmooth=void 0;class Ir extends ri{constructor(e,t,n){super(e,t,n)}}Ir.prototype.ValueTypeName="string";Ir.prototype.ValueBufferType=Array;Ir.prototype.DefaultInterpolation=Mo;Ir.prototype.InterpolantFactoryMethodLinear=void 0;Ir.prototype.InterpolantFactoryMethodSmooth=void 0;class Tr extends ri{constructor(e,t,n,s){super(e,t,n,s)}}Tr.prototype.ValueTypeName="vector";class w0{constructor(e="",t=-1,n=[],s=Cm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Gn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(T0(n[o]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(ri.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);const d=y0(l);l=dh(l,1,d),c=dh(c,1,d),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new wr(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const c=e[a],d=c.name.match(r);if(d&&d.length>1){const u=d[1];let h=s[u];h||(s[u]=h=[]),h.push(c)}}const o=[];for(const a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,h,f,g,v){if(f.length!==0){const p=[],m=[];tp(f,p,m,g),p.length!==0&&v.push(new u(h,p,m))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let u=0;u<c.length;u++){const h=c[u].keys;if(!(!h||h.length===0))if(h[0].morphTargets){const f={};let g;for(g=0;g<h.length;g++)if(h[g].morphTargets)for(let v=0;v<h[g].morphTargets.length;v++)f[h[g].morphTargets[v]]=-1;for(const v in f){const p=[],m=[];for(let x=0;x!==h[g].morphTargets.length;++x){const _=h[g];p.push(_.time),m.push(_.morphTarget===v?1:0)}s.push(new wr(".morphTargetInfluence["+v+"]",p,m))}l=f.length*o}else{const f=".bones["+t[u].name+"]";n(Tr,f+".position",h,"pos",s),n(Er,f+".quaternion",h,"rot",s),n(Tr,f+".scale",h,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function E0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return wr;case"vector":case"vector2":case"vector3":case"vector4":return Tr;case"color":return np;case"quaternion":return Er;case"bool":case"boolean":return Lr;case"string":return Ir}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function T0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=E0(i.type);if(i.times===void 0){const t=[],n=[];tp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const Pi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class A0{constructor(e,t,n){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(d){a++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,u){return c.push(d,u),this},this.removeHandler=function(d){const u=c.indexOf(d);return u!==-1&&c.splice(u,2),this},this.getHandler=function(d){for(let u=0,h=c.length;u<h;u+=2){const f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(d))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const R0=new A0;class Dr{constructor(e){this.manager=e!==void 0?e:R0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Dr.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ti={};class C0 extends Error{constructor(e,t){super(e),this.response=t}}class ip extends Dr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Pi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ti[e]!==void 0){Ti[e].push({onLoad:t,onProgress:n,onError:s});return}Ti[e]=[],Ti[e].push({onLoad:t,onProgress:n,onError:s});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const d=Ti[e],u=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=h?parseInt(h):0,g=f!==0;let v=0;const p=new ReadableStream({start(m){x();function x(){u.read().then(({done:_,value:y})=>{if(_)m.close();else{v+=y.byteLength;const M=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:f});for(let S=0,T=d.length;S<T;S++){const L=d[S];L.onProgress&&L.onProgress(M)}m.enqueue(y),x()}},_=>{m.error(_)})}}});return new Response(p)}else throw new C0(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(d=>new DOMParser().parseFromString(d,a));case"json":return c.json();default:if(a==="")return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),h=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(h);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{Pi.add(`file:${e}`,c);const d=Ti[e];delete Ti[e];for(let u=0,h=d.length;u<h;u++){const f=d[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{const d=Ti[e];if(d===void 0)throw this.manager.itemError(e),c;delete Ti[e];for(let u=0,h=d.length;u<h;u++){const f=d[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const nr=new WeakMap;class P0 extends Dr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Pi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=nr.get(o);u===void 0&&(u=[],nr.set(o,u)),u.push({onLoad:t,onError:s})}return o}const a=So("img");function l(){d(),t&&t(this);const u=nr.get(this)||[];for(let h=0;h<u.length;h++){const f=u[h];f.onLoad&&f.onLoad(this)}nr.delete(this),r.manager.itemEnd(e)}function c(u){d(),s&&s(u),Pi.remove(`image:${e}`);const h=nr.get(this)||[];for(let f=0;f<h.length;f++){const g=h[f];g.onError&&g.onError(u)}nr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function d(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Pi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}}class Bo extends Dr{constructor(e){super(e)}load(e,t,n,s){const r=new qt,o=new P0(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class $a extends ht{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class L0 extends $a{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Xl=new je,hh=new A,fh=new A;class Ju{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.mapType=mi,this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vu,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;hh.setFromMatrixPosition(e.matrixWorld),t.position.copy(hh),fh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fh),t.updateMatrixWorld(),Xl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Xl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class I0 extends Ju{constructor(){super(new tn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=_r*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class sp extends $a{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.target=new ht,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new I0}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const ph=new je,Jr=new A,Yl=new A;class D0 extends Ju{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ge(4,2),this._viewportCount=6,this._viewports=[new ct(2,1,1,1),new ct(0,1,1,1),new ct(3,1,1,1),new ct(1,1,1,1),new ct(3,0,1,1),new ct(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Jr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Jr),Yl.copy(n.position),Yl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Yl),n.updateMatrixWorld(),s.makeTranslation(-Jr.x,-Jr.y,-Jr.z),ph.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ph,n.coordinateSystem,n.reversedDepth)}}class N0 extends $a{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new D0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Za extends Of{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class U0 extends Ju{constructor(){super(new Za(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class rp extends $a{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.target=new ht,this.shadow=new U0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class uo{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const jl=new WeakMap;class F0 extends Dr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Pi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(jl.has(o)===!0)s&&s(jl.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Pi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),jl.set(l,c),Pi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Pi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class O0 extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Qu="\\[\\]\\.:\\/",B0=new RegExp("["+Qu+"]","g"),ed="[^"+Qu+"]",k0="[^"+Qu.replace("\\.","")+"]",z0=/((?:WC+[\/:])*)/.source.replace("WC",ed),H0=/(WCOD+)?/.source.replace("WCOD",k0),V0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ed),G0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ed),W0=new RegExp("^"+z0+H0+V0+G0+"$"),q0=["material","materials","bones","map"];class X0{constructor(e,t,n){const s=n||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Mt{constructor(e,t,n){this.path=t,this.parsedPath=n||Mt.parseTrackName(t),this.node=Mt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Mt.Composite(e,t,n):new Mt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(B0,"")}static parseTrackName(e){const t=W0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);q0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=Mt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const o=e[s];if(o===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Mt.Composite=X0;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function mh(i,e,t,n){const s=Y0(n);switch(t){case wf:return i*e;case Nu:return i*e/s.components*s.byteLength;case Uu:return i*e/s.components*s.byteLength;case Tf:return i*e*2/s.components*s.byteLength;case Fu:return i*e*2/s.components*s.byteLength;case Ef:return i*e*3/s.components*s.byteLength;case Vn:return i*e*4/s.components*s.byteLength;case Ou:return i*e*4/s.components*s.byteLength;case Ta:case Aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ra:case Ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ec:case Ac:return Math.max(i,16)*Math.max(e,8)/4;case wc:case Tc:return Math.max(i,8)*Math.max(e,8)/2;case Rc:case Cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Pc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Lc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ic:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Dc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Nc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Uc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Fc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Bc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case kc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case zc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Hc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Vc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Gc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Wc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case qc:case Xc:case Yc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case jc:case Kc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case $c:case Zc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Y0(i){switch(i){case mi:case _f:return{byteLength:1,components:1};case xo:case Mf:case Io:return{byteLength:2,components:1};case Iu:case Du:return{byteLength:2,components:4};case Is:case Lu:case ei:return{byteLength:4,components:1};case bf:case Sf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Pu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Pu);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function op(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function j0(i){const e=new WeakMap;function t(a,l){const c=a.array,d=a.usage,u=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,d),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const d=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,d);else{u.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<u.length;f++){const g=u[h],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++h,u[h]=v)}u.length=h+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];i.bufferSubData(c,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=e.get(a);(!d||d.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var K0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$0=`#ifdef USE_ALPHAHASH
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
#endif`,Z0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,J0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Q0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ex=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tx=`#ifdef USE_AOMAP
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
#endif`,nx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ix=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,sx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ox=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ax=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lx=`#ifdef USE_IRIDESCENCE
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
#endif`,cx=`#ifdef USE_BUMPMAP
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
#endif`,ux=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,px=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,mx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,gx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,xx=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,vx=`#define PI 3.141592653589793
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
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,yx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,_x=`vec3 transformedNormal = objectNormal;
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
#endif`,Mx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ex="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ax=`#ifdef USE_ENVMAP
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
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Rx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cx=`#ifdef USE_ENVMAP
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
#endif`,Px=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lx=`#ifdef USE_ENVMAP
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
#endif`,Ix=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ux=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fx=`#ifdef USE_GRADIENTMAP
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
}`,Ox=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zx=`uniform bool receiveShadow;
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
#endif`,Hx=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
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
#endif`,Vx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Yx=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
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
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,jx=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif`,Kx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,$x=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ev=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,iv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sv=`#if defined( USE_POINTS_UV )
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
#endif`,rv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ov=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,av=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uv=`#ifdef USE_MORPHTARGETS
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
#endif`,dv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,xv=`#ifdef USE_NORMALMAP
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
#endif`,vv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_v=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,wv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ev=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Av=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Lv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Iv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dv=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Nv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Uv=`#ifdef USE_SKINNING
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
#endif`,Fv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ov=`#ifdef USE_SKINNING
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
#endif`,Bv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vv=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Gv=`#ifdef USE_TRANSMISSION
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
#endif`,Wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const jv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kv=`uniform sampler2D t2D;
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
}`,$v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Jv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ey=`#include <common>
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
}`,ty=`#if DEPTH_PACKING == 3200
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
}`,ny=`#define DISTANCE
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
}`,iy=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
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
	gl_FragColor = packDepthToRGBA( dist );
}`,sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ry=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oy=`uniform float scale;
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
}`,ay=`uniform vec3 diffuse;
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
}`,ly=`#include <common>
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
}`,cy=`uniform vec3 diffuse;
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
}`,uy=`#define LAMBERT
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
}`,dy=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,hy=`#define MATCAP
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
}`,fy=`#define MATCAP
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
}`,py=`#define NORMAL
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
}`,my=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,gy=`#define PHONG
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
}`,xy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,vy=`#define STANDARD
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
}`,yy=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,_y=`#define TOON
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
}`,My=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,by=`uniform float size;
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
}`,Sy=`uniform vec3 diffuse;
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
}`,wy=`#include <common>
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
}`,Ey=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Ty=`uniform float rotation;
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
}`,Ay=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:K0,alphahash_pars_fragment:$0,alphamap_fragment:Z0,alphamap_pars_fragment:J0,alphatest_fragment:Q0,alphatest_pars_fragment:ex,aomap_fragment:tx,aomap_pars_fragment:nx,batching_pars_vertex:ix,batching_vertex:sx,begin_vertex:rx,beginnormal_vertex:ox,bsdfs:ax,iridescence_fragment:lx,bumpmap_pars_fragment:cx,clipping_planes_fragment:ux,clipping_planes_pars_fragment:dx,clipping_planes_pars_vertex:hx,clipping_planes_vertex:fx,color_fragment:px,color_pars_fragment:mx,color_pars_vertex:gx,color_vertex:xx,common:vx,cube_uv_reflection_fragment:yx,defaultnormal_vertex:_x,displacementmap_pars_vertex:Mx,displacementmap_vertex:bx,emissivemap_fragment:Sx,emissivemap_pars_fragment:wx,colorspace_fragment:Ex,colorspace_pars_fragment:Tx,envmap_fragment:Ax,envmap_common_pars_fragment:Rx,envmap_pars_fragment:Cx,envmap_pars_vertex:Px,envmap_physical_pars_fragment:Hx,envmap_vertex:Lx,fog_vertex:Ix,fog_pars_vertex:Dx,fog_fragment:Nx,fog_pars_fragment:Ux,gradientmap_pars_fragment:Fx,lightmap_pars_fragment:Ox,lights_lambert_fragment:Bx,lights_lambert_pars_fragment:kx,lights_pars_begin:zx,lights_toon_fragment:Vx,lights_toon_pars_fragment:Gx,lights_phong_fragment:Wx,lights_phong_pars_fragment:qx,lights_physical_fragment:Xx,lights_physical_pars_fragment:Yx,lights_fragment_begin:jx,lights_fragment_maps:Kx,lights_fragment_end:$x,logdepthbuf_fragment:Zx,logdepthbuf_pars_fragment:Jx,logdepthbuf_pars_vertex:Qx,logdepthbuf_vertex:ev,map_fragment:tv,map_pars_fragment:nv,map_particle_fragment:iv,map_particle_pars_fragment:sv,metalnessmap_fragment:rv,metalnessmap_pars_fragment:ov,morphinstance_vertex:av,morphcolor_vertex:lv,morphnormal_vertex:cv,morphtarget_pars_vertex:uv,morphtarget_vertex:dv,normal_fragment_begin:hv,normal_fragment_maps:fv,normal_pars_fragment:pv,normal_pars_vertex:mv,normal_vertex:gv,normalmap_pars_fragment:xv,clearcoat_normal_fragment_begin:vv,clearcoat_normal_fragment_maps:yv,clearcoat_pars_fragment:_v,iridescence_pars_fragment:Mv,opaque_fragment:bv,packing:Sv,premultiplied_alpha_fragment:wv,project_vertex:Ev,dithering_fragment:Tv,dithering_pars_fragment:Av,roughnessmap_fragment:Rv,roughnessmap_pars_fragment:Cv,shadowmap_pars_fragment:Pv,shadowmap_pars_vertex:Lv,shadowmap_vertex:Iv,shadowmask_pars_fragment:Dv,skinbase_vertex:Nv,skinning_pars_vertex:Uv,skinning_vertex:Fv,skinnormal_vertex:Ov,specularmap_fragment:Bv,specularmap_pars_fragment:kv,tonemapping_fragment:zv,tonemapping_pars_fragment:Hv,transmission_fragment:Vv,transmission_pars_fragment:Gv,uv_pars_fragment:Wv,uv_pars_vertex:qv,uv_vertex:Xv,worldpos_vertex:Yv,background_vert:jv,background_frag:Kv,backgroundCube_vert:$v,backgroundCube_frag:Zv,cube_vert:Jv,cube_frag:Qv,depth_vert:ey,depth_frag:ty,distanceRGBA_vert:ny,distanceRGBA_frag:iy,equirect_vert:sy,equirect_frag:ry,linedashed_vert:oy,linedashed_frag:ay,meshbasic_vert:ly,meshbasic_frag:cy,meshlambert_vert:uy,meshlambert_frag:dy,meshmatcap_vert:hy,meshmatcap_frag:fy,meshnormal_vert:py,meshnormal_frag:my,meshphong_vert:gy,meshphong_frag:xy,meshphysical_vert:vy,meshphysical_frag:yy,meshtoon_vert:_y,meshtoon_frag:My,points_vert:by,points_frag:Sy,shadow_vert:wy,shadow_frag:Ey,sprite_vert:Ty,sprite_frag:Ay},Ce={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},li={basic:{uniforms:pn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:pn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Ie(0)}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:pn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:pn([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:pn([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new Ie(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:pn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:pn([Ce.points,Ce.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:pn([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:pn([Ce.common,Ce.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:pn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:pn([Ce.sprite,Ce.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distanceRGBA:{uniforms:pn([Ce.common,Ce.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distanceRGBA_vert,fragmentShader:st.distanceRGBA_frag},shadow:{uniforms:pn([Ce.lights,Ce.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};li.physical={uniforms:pn([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};const Ma={r:0,b:0,g:0},Ms=new In,Ry=new je;function Cy(i,e,t,n,s,r,o){const a=new Ie(0);let l=r===!0?0:1,c,d,u=null,h=0,f=null;function g(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?t:e).get(y)),y}function v(_){let y=!1;const M=g(_);M===null?m(a,l):M&&M.isColor&&(m(M,1),y=!0);const S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(_,y){const M=g(y);M&&(M.isCubeTexture||M.mapping===Ya)?(d===void 0&&(d=new J(new en(1,1,1),new gi({name:"BackgroundCubeMaterial",uniforms:Mr(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(S,T,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),Ms.copy(y.backgroundRotation),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),d.material.uniforms.envMap.value=M,d.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Ry.makeRotationFromEuler(Ms)),d.material.toneMapped=ut.getTransfer(M.colorSpace)!==Et,(u!==M||h!==M.version||f!==i.toneMapping)&&(d.material.needsUpdate=!0,u=M,h=M.version,f=i.toneMapping),d.layers.enableAll(),_.unshift(d,d.geometry,d.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new J(new Mn(2,2),new gi({name:"BackgroundMaterial",uniforms:Mr(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ut.getTransfer(M.colorSpace)!==Et,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||h!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,h=M.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,y){_.getRGB(Ma,Ff(i)),n.buffers.color.setClear(Ma.r,Ma.g,Ma.b,y,o)}function x(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),l=y,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,m(a,l)},render:v,addToRenderList:p,dispose:x}}function Py(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let r=s,o=!1;function a(b,C,w,I,N){let F=!1;const B=u(I,w,C);r!==B&&(r=B,c(r.object)),F=f(b,I,w,N),F&&g(b,I,w,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,y(b,C,w,I),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function d(b){return i.deleteVertexArray(b)}function u(b,C,w){const I=w.wireframe===!0;let N=n[b.id];N===void 0&&(N={},n[b.id]=N);let F=N[C.id];F===void 0&&(F={},N[C.id]=F);let B=F[I];return B===void 0&&(B=h(l()),F[I]=B),B}function h(b){const C=[],w=[],I=[];for(let N=0;N<t;N++)C[N]=0,w[N]=0,I[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:w,attributeDivisors:I,object:b,attributes:{},index:null}}function f(b,C,w,I){const N=r.attributes,F=C.attributes;let B=0;const Y=w.getAttributes();for(const O in Y)if(Y[O].location>=0){const ue=N[O];let ie=F[O];if(ie===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(ie=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(ie=b.instanceColor)),ue===void 0||ue.attribute!==ie||ie&&ue.data!==ie.data)return!0;B++}return r.attributesNum!==B||r.index!==I}function g(b,C,w,I){const N={},F=C.attributes;let B=0;const Y=w.getAttributes();for(const O in Y)if(Y[O].location>=0){let ue=F[O];ue===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(ue=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(ue=b.instanceColor));const ie={};ie.attribute=ue,ue&&ue.data&&(ie.data=ue.data),N[O]=ie,B++}r.attributes=N,r.attributesNum=B,r.index=I}function v(){const b=r.newAttributes;for(let C=0,w=b.length;C<w;C++)b[C]=0}function p(b){m(b,0)}function m(b,C){const w=r.newAttributes,I=r.enabledAttributes,N=r.attributeDivisors;w[b]=1,I[b]===0&&(i.enableVertexAttribArray(b),I[b]=1),N[b]!==C&&(i.vertexAttribDivisor(b,C),N[b]=C)}function x(){const b=r.newAttributes,C=r.enabledAttributes;for(let w=0,I=C.length;w<I;w++)C[w]!==b[w]&&(i.disableVertexAttribArray(w),C[w]=0)}function _(b,C,w,I,N,F,B){B===!0?i.vertexAttribIPointer(b,C,w,N,F):i.vertexAttribPointer(b,C,w,I,N,F)}function y(b,C,w,I){v();const N=I.attributes,F=w.getAttributes(),B=C.defaultAttributeValues;for(const Y in F){const O=F[Y];if(O.location>=0){let j=N[Y];if(j===void 0&&(Y==="instanceMatrix"&&b.instanceMatrix&&(j=b.instanceMatrix),Y==="instanceColor"&&b.instanceColor&&(j=b.instanceColor)),j!==void 0){const ue=j.normalized,ie=j.itemSize,ae=e.get(j);if(ae===void 0)continue;const fe=ae.buffer,te=ae.type,xe=ae.bytesPerElement,q=te===i.INT||te===i.UNSIGNED_INT||j.gpuType===Lu;if(j.isInterleavedBufferAttribute){const K=j.data,ve=K.stride,Me=j.offset;if(K.isInstancedInterleavedBuffer){for(let Te=0;Te<O.locationSize;Te++)m(O.location+Te,K.meshPerAttribute);b.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Te=0;Te<O.locationSize;Te++)p(O.location+Te);i.bindBuffer(i.ARRAY_BUFFER,fe);for(let Te=0;Te<O.locationSize;Te++)_(O.location+Te,ie/O.locationSize,te,ue,ve*xe,(Me+ie/O.locationSize*Te)*xe,q)}else{if(j.isInstancedBufferAttribute){for(let K=0;K<O.locationSize;K++)m(O.location+K,j.meshPerAttribute);b.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let K=0;K<O.locationSize;K++)p(O.location+K);i.bindBuffer(i.ARRAY_BUFFER,fe);for(let K=0;K<O.locationSize;K++)_(O.location+K,ie/O.locationSize,te,ue,ie*xe,ie/O.locationSize*K*xe,q)}}else if(B!==void 0){const ue=B[Y];if(ue!==void 0)switch(ue.length){case 2:i.vertexAttrib2fv(O.location,ue);break;case 3:i.vertexAttrib3fv(O.location,ue);break;case 4:i.vertexAttrib4fv(O.location,ue);break;default:i.vertexAttrib1fv(O.location,ue)}}}}x()}function M(){L();for(const b in n){const C=n[b];for(const w in C){const I=C[w];for(const N in I)d(I[N].object),delete I[N];delete C[w]}delete n[b]}}function S(b){if(n[b.id]===void 0)return;const C=n[b.id];for(const w in C){const I=C[w];for(const N in I)d(I[N].object),delete I[N];delete C[w]}delete n[b.id]}function T(b){for(const C in n){const w=n[C];if(w[b.id]===void 0)continue;const I=w[b.id];for(const N in I)d(I[N].object),delete I[N];delete w[b.id]}}function L(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:E,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:p,disableUnusedAttributes:x}}function Ly(i,e,t){let n;function s(c){n=c}function r(c,d){i.drawArrays(n,c,d),t.update(d,n,1)}function o(c,d,u){u!==0&&(i.drawArraysInstanced(n,c,d,u),t.update(d,n,u))}function a(c,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,u);let f=0;for(let g=0;g<u;g++)f+=d[g];t.update(f,n,1)}function l(c,d,u,h){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],d[g],h[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,d,0,h,0,u);let g=0;for(let v=0;v<u;v++)g+=d[v]*h[v];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Iy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Vn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const L=T===Io&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==mi&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==ei&&!L)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const u=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:M,maxSamples:S}}function Dy(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new Ji,a=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const f=u.length!==0||h||n!==0||s;return s=h,n=u.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){t=d(u,h,0)},this.setState=function(u,h,f){const g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?d(null):c();else{const x=r?0:n,_=x*4;let y=m.clippingState||null;l.value=y,y=d(g,h,_,f);for(let M=0;M!==_;++M)y[M]=t[M];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(u,h,f,g){const v=u!==null?u.length:0;let p=null;if(v!==0){if(p=l.value,g!==!0||p===null){const m=f+v*4,x=h.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let _=0,y=f;_!==v;++_,y+=4)o.copy(u[_]).applyMatrix4(x,a),o.normal.toArray(p,y),p[y+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function Ny(i){let e=new WeakMap;function t(o,a){return a===bc?o.mapping=vr:a===Sc&&(o.mapping=yr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===bc||a===Sc)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Ag(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const lr=4,gh=[.125,.215,.35,.446,.526,.582],Ts=20,Kl=new Za,xh=new Ie;let $l=null,Zl=0,Jl=0,Ql=!1;const ws=(1+Math.sqrt(5))/2,ir=1/ws,vh=[new A(-ws,ir,0),new A(ws,ir,0),new A(-ir,0,ws),new A(ir,0,ws),new A(0,ws,-ir),new A(0,ws,ir),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],Uy=new A;class ru{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){const{size:o=256,position:a=Uy}=r;$l=this._renderer.getRenderTarget(),Zl=this._renderer.getActiveCubeFace(),Jl=this._renderer.getActiveMipmapLevel(),Ql=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_h(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget($l,Zl,Jl),this._renderer.xr.enabled=Ql,e.scissorTest=!1,ba(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===vr||e.mapping===yr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),$l=this._renderer.getRenderTarget(),Zl=this._renderer.getActiveCubeFace(),Jl=this._renderer.getActiveMipmapLevel(),Ql=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ln,minFilter:ln,generateMipmaps:!1,type:Io,format:Vn,colorSpace:_n,depthBuffer:!1},s=yh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yh(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Fy(r)),this._blurMaterial=Oy(r,e,t)}return s}_compileMaterial(e){const t=new J(this._lodPlanes[0],e);this._renderer.compile(t,Kl)}_sceneToCubeUV(e,t,n,s,r){const l=new tn(90,1,t,n),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(xh),u.toneMapping=is,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const v=new At({name:"PMREM.Background",side:xn,depthWrite:!1,depthTest:!1}),p=new J(new en,v);let m=!1;const x=e.background;x?x.isColor&&(v.color.copy(x),e.background=null,m=!0):(v.color.copy(xh),m=!0);for(let _=0;_<6;_++){const y=_%3;y===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+d[_],r.y,r.z)):y===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+d[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+d[_]));const M=this._cubeSize;ba(s,y*M,_>2?M:0,M,M),u.setRenderTarget(s),m&&u.render(p,l),u.render(e,l)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=x}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===vr||e.mapping===yr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_h());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new J(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;ba(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Kl)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=vh[(s-r-1)%vh.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,u=new J(this._lodPlanes[s],c),h=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ts-1),v=r/g,p=isFinite(r)?1+Math.floor(d*v):Ts;p>Ts&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ts}`);const m=[];let x=0;for(let T=0;T<Ts;++T){const L=T/v,E=Math.exp(-L*L/2);m.push(E),T===0?x+=E:T<p&&(x+=2*E)}for(let T=0;T<m.length;T++)m[T]=m[T]/x;h.envMap.value=e.texture,h.samples.value=p,h.weights.value=m,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:_}=this;h.dTheta.value=g,h.mipInt.value=_-n;const y=this._sizeLods[s],M=3*y*(s>_-lr?s-_+lr:0),S=4*(this._cubeSize-y);ba(t,M,S,3*y,2*y),l.setRenderTarget(t),l.render(u,Kl)}}function Fy(i){const e=[],t=[],n=[];let s=i;const r=i-lr+1+gh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let l=1/a;o>i-lr?l=gh[o-i+lr-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),d=-c,u=1+c,h=[d,d,u,d,u,u,d,d,u,u,d,u],f=6,g=6,v=3,p=2,m=1,x=new Float32Array(v*g*f),_=new Float32Array(p*g*f),y=new Float32Array(m*g*f);for(let S=0;S<f;S++){const T=S%3*2/3-1,L=S>2?0:-1,E=[T,L,0,T+2/3,L,0,T+2/3,L+1,0,T,L,0,T+2/3,L+1,0,T,L+1,0];x.set(E,v*g*S),_.set(h,p*g*S);const b=[S,S,S,S,S,S];y.set(b,m*g*S)}const M=new Je;M.setAttribute("position",new un(x,v)),M.setAttribute("uv",new un(_,p)),M.setAttribute("faceIndex",new un(y,m)),e.push(M),s>lr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function yh(i,e,t){const n=new Ni(i,e,t);return n.texture.mapping=Ya,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ba(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Oy(i,e,t){const n=new Float32Array(Ts),s=new A(0,1,0);return new gi({name:"SphericalGaussianBlur",defines:{n:Ts,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:td(),fragmentShader:`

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
		`,blending:ns,depthTest:!1,depthWrite:!1})}function _h(){return new gi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:td(),fragmentShader:`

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
		`,blending:ns,depthTest:!1,depthWrite:!1})}function Mh(){return new gi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:td(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ns,depthTest:!1,depthWrite:!1})}function td(){return`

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
	`}function By(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===bc||l===Sc,d=l===vr||l===yr;if(c||d){let u=e.get(a);const h=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new ru(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||d&&f&&s(f)?(t===null&&(t=new ru(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let d=0;d<c;d++)a[d]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function ky(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&wo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function zy(i,e,t,n){const s={},r=new WeakMap;function o(u){const h=u.target;h.index!==null&&e.remove(h.index);for(const g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete s[h.id];const f=r.get(h);f&&(e.remove(f),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(u,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,t.memory.geometries++),h}function l(u){const h=u.attributes;for(const f in h)e.update(h[f],i.ARRAY_BUFFER)}function c(u){const h=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const x=f.array;v=f.version;for(let _=0,y=x.length;_<y;_+=3){const M=x[_+0],S=x[_+1],T=x[_+2];h.push(M,S,S,T,T,M)}}else if(g!==void 0){const x=g.array;v=g.version;for(let _=0,y=x.length/3-1;_<y;_+=3){const M=_+0,S=_+1,T=_+2;h.push(M,S,S,T,T,M)}}else return;const p=new(Pf(h)?Uf:Nf)(h,1);p.version=v;const m=r.get(u);m&&e.remove(m),r.set(u,p)}function d(u){const h=r.get(u);if(h){const f=u.index;f!==null&&h.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:d}}function Hy(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*o),t.update(f,n,1)}function c(h,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,h*o,g),t.update(f,n,g))}function d(h,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];t.update(p,n,1)}function u(h,f,g,v){if(g===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<h.length;m++)c(h[m]/o,f[m],v[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,r,h,0,v,0,g);let m=0;for(let x=0;x<g;x++)m+=f[x]*v[x];t.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function Vy(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Gy(i,e,t){const n=new WeakMap,s=new ct;function r(o,a,l){const c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=d!==void 0?d.length:0;let h=n.get(a);if(h===void 0||h.count!==u){let b=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",b)};var f=b;h!==void 0&&h.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let y=0;g===!0&&(y=1),v===!0&&(y=2),p===!0&&(y=3);let M=a.attributes.position.count*y,S=1;M>e.maxTextureSize&&(S=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const T=new Float32Array(M*S*4*u),L=new Lf(T,M,S,u);L.type=ei,L.needsUpdate=!0;const E=y*4;for(let C=0;C<u;C++){const w=m[C],I=x[C],N=_[C],F=M*S*4*C;for(let B=0;B<w.count;B++){const Y=B*E;g===!0&&(s.fromBufferAttribute(w,B),T[F+Y+0]=s.x,T[F+Y+1]=s.y,T[F+Y+2]=s.z,T[F+Y+3]=0),v===!0&&(s.fromBufferAttribute(I,B),T[F+Y+4]=s.x,T[F+Y+5]=s.y,T[F+Y+6]=s.z,T[F+Y+7]=0),p===!0&&(s.fromBufferAttribute(N,B),T[F+Y+8]=s.x,T[F+Y+9]=s.y,T[F+Y+10]=s.z,T[F+Y+11]=N.itemSize===4?s.w:1)}}h={count:u,texture:L,size:new ge(M,S)},n.set(a,h),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const v=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Wy(i,e,t,n){let s=new WeakMap;function r(l){const c=n.render.frame,d=l.geometry,u=e.get(l,d);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}const ap=new qt,bh=new Wf(1,1),lp=new Lf,cp=new dg,up=new Bf,Sh=[],wh=[],Eh=new Float32Array(16),Th=new Float32Array(9),Ah=new Float32Array(4);function Nr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Sh[s];if(r===void 0&&(r=new Float32Array(s),Sh[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Yt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ja(i,e){let t=wh[e];t===void 0&&(t=new Int32Array(e),wh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function qy(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Xy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2fv(this.addr,e),Yt(t,e)}}function Yy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;i.uniform3fv(this.addr,e),Yt(t,e)}}function jy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4fv(this.addr,e),Yt(t,e)}}function Ky(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,n))return;Ah.set(n),i.uniformMatrix2fv(this.addr,!1,Ah),Yt(t,n)}}function $y(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,n))return;Th.set(n),i.uniformMatrix3fv(this.addr,!1,Th),Yt(t,n)}}function Zy(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(Xt(t,n))return;Eh.set(n),i.uniformMatrix4fv(this.addr,!1,Eh),Yt(t,n)}}function Jy(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Qy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2iv(this.addr,e),Yt(t,e)}}function e_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3iv(this.addr,e),Yt(t,e)}}function t_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4iv(this.addr,e),Yt(t,e)}}function n_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function i_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2uiv(this.addr,e),Yt(t,e)}}function s_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3uiv(this.addr,e),Yt(t,e)}}function r_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4uiv(this.addr,e),Yt(t,e)}}function o_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(bh.compareFunction=Cf,r=bh):r=ap,t.setTexture2D(e||r,s)}function a_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||cp,s)}function l_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||up,s)}function c_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||lp,s)}function u_(i){switch(i){case 5126:return qy;case 35664:return Xy;case 35665:return Yy;case 35666:return jy;case 35674:return Ky;case 35675:return $y;case 35676:return Zy;case 5124:case 35670:return Jy;case 35667:case 35671:return Qy;case 35668:case 35672:return e_;case 35669:case 35673:return t_;case 5125:return n_;case 36294:return i_;case 36295:return s_;case 36296:return r_;case 35678:case 36198:case 36298:case 36306:case 35682:return o_;case 35679:case 36299:case 36307:return a_;case 35680:case 36300:case 36308:case 36293:return l_;case 36289:case 36303:case 36311:case 36292:return c_}}function d_(i,e){i.uniform1fv(this.addr,e)}function h_(i,e){const t=Nr(e,this.size,2);i.uniform2fv(this.addr,t)}function f_(i,e){const t=Nr(e,this.size,3);i.uniform3fv(this.addr,t)}function p_(i,e){const t=Nr(e,this.size,4);i.uniform4fv(this.addr,t)}function m_(i,e){const t=Nr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function g_(i,e){const t=Nr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function x_(i,e){const t=Nr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function v_(i,e){i.uniform1iv(this.addr,e)}function y_(i,e){i.uniform2iv(this.addr,e)}function __(i,e){i.uniform3iv(this.addr,e)}function M_(i,e){i.uniform4iv(this.addr,e)}function b_(i,e){i.uniform1uiv(this.addr,e)}function S_(i,e){i.uniform2uiv(this.addr,e)}function w_(i,e){i.uniform3uiv(this.addr,e)}function E_(i,e){i.uniform4uiv(this.addr,e)}function T_(i,e,t){const n=this.cache,s=e.length,r=Ja(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||ap,r[o])}function A_(i,e,t){const n=this.cache,s=e.length,r=Ja(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||cp,r[o])}function R_(i,e,t){const n=this.cache,s=e.length,r=Ja(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||up,r[o])}function C_(i,e,t){const n=this.cache,s=e.length,r=Ja(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||lp,r[o])}function P_(i){switch(i){case 5126:return d_;case 35664:return h_;case 35665:return f_;case 35666:return p_;case 35674:return m_;case 35675:return g_;case 35676:return x_;case 5124:case 35670:return v_;case 35667:case 35671:return y_;case 35668:case 35672:return __;case 35669:case 35673:return M_;case 5125:return b_;case 36294:return S_;case 36295:return w_;case 36296:return E_;case 35678:case 36198:case 36298:case 36306:case 35682:return T_;case 35679:case 36299:case 36307:return A_;case 35680:case 36300:case 36308:case 36293:return R_;case 36289:case 36303:case 36311:case 36292:return C_}}class L_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=u_(t.type)}}class I_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=P_(t.type)}}class D_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const ec=/(\w+)(\])?(\[|\.)?/g;function Rh(i,e){i.seq.push(e),i.map[e.id]=e}function N_(i,e,t){const n=i.name,s=n.length;for(ec.lastIndex=0;;){const r=ec.exec(n),o=ec.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Rh(t,c===void 0?new L_(a,i,e):new I_(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new D_(a),Rh(t,u)),t=u}}}class Pa{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);N_(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function Ch(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const U_=37297;let F_=0;function O_(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Ph=new it;function B_(i){ut._getMatrix(Ph,ut.workingColorSpace,i);const e=`mat3( ${Ph.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(i)){case Oa:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Lh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+O_(i.getShaderSource(e),a)}else return r}function k_(i,e){const t=B_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function z_(i,e){let t;switch(e){case bm:t="Linear";break;case Sm:t="Reinhard";break;case wm:t="Cineon";break;case xf:t="ACESFilmic";break;case Tm:t="AgX";break;case Am:t="Neutral";break;case Em:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Sa=new A;function H_(){ut.getLuminanceCoefficients(Sa);const i=Sa.x.toFixed(4),e=Sa.y.toFixed(4),t=Sa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function V_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(no).join(`
`)}function G_(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function W_(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function no(i){return i!==""}function Ih(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Dh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const q_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ou(i){return i.replace(q_,Y_)}const X_=new Map;function Y_(i,e){let t=st[e];if(t===void 0){const n=X_.get(e);if(n!==void 0)t=st[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ou(t)}const j_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nh(i){return i.replace(j_,K_)}function K_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Uh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function $_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===mf?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===tm?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ai&&(e="SHADOWMAP_TYPE_VSM"),e}function Z_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case vr:case yr:e="ENVMAP_TYPE_CUBE";break;case Ya:e="ENVMAP_TYPE_CUBE_UV";break}return e}function J_(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case yr:e="ENVMAP_MODE_REFRACTION";break}return e}function Q_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case gf:e="ENVMAP_BLENDING_MULTIPLY";break;case _m:e="ENVMAP_BLENDING_MIX";break;case Mm:e="ENVMAP_BLENDING_ADD";break}return e}function eM(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function tM(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=$_(t),c=Z_(t),d=J_(t),u=Q_(t),h=eM(t),f=V_(t),g=G_(r),v=s.createProgram();let p,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(no).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(no).join(`
`),m.length>0&&(m+=`
`)):(p=[Uh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(no).join(`
`),m=[Uh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==is?"#define TONE_MAPPING":"",t.toneMapping!==is?st.tonemapping_pars_fragment:"",t.toneMapping!==is?z_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,k_("linearToOutputTexel",t.outputColorSpace),H_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(no).join(`
`)),o=ou(o),o=Ih(o,t),o=Dh(o,t),a=ou(a),a=Ih(a,t),a=Dh(a,t),o=Nh(o),a=Nh(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Ed?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ed?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const _=x+p+o,y=x+m+a,M=Ch(s,s.VERTEX_SHADER,_),S=Ch(s,s.FRAGMENT_SHADER,y);s.attachShader(v,M),s.attachShader(v,S),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(C){if(i.debug.checkShaderErrors){const w=s.getProgramInfoLog(v)||"",I=s.getShaderInfoLog(M)||"",N=s.getShaderInfoLog(S)||"",F=w.trim(),B=I.trim(),Y=N.trim();let O=!0,j=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,M,S);else{const ue=Lh(s,M,"vertex"),ie=Lh(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+F+`
`+ue+`
`+ie)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(B===""||Y==="")&&(j=!1);j&&(C.diagnostics={runnable:O,programLog:F,vertexShader:{log:B,prefix:p},fragmentShader:{log:Y,prefix:m}})}s.deleteShader(M),s.deleteShader(S),L=new Pa(s,v),E=W_(s,v)}let L;this.getUniforms=function(){return L===void 0&&T(this),L};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(v,U_)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=F_++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=M,this.fragmentShader=S,this}let nM=0;class iM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new sM(e),t.set(e,n)),n}}class sM{constructor(e){this.id=nM++,this.code=e,this.usedTimes=0}}function rM(i,e,t,n,s,r,o){const a=new If,l=new iM,c=new Set,d=[],u=s.logarithmicDepthBuffer,h=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(E){return c.add(E),E===0?"uv":`uv${E}`}function p(E,b,C,w,I){const N=w.fog,F=I.geometry,B=E.isMeshStandardMaterial?w.environment:null,Y=(E.isMeshStandardMaterial?t:e).get(E.envMap||B),O=Y&&Y.mapping===Ya?Y.image.height:null,j=g[E.type];E.precision!==null&&(f=s.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));const ue=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ie=ue!==void 0?ue.length:0;let ae=0;F.morphAttributes.position!==void 0&&(ae=1),F.morphAttributes.normal!==void 0&&(ae=2),F.morphAttributes.color!==void 0&&(ae=3);let fe,te,xe,q;if(j){const Ke=li[j];fe=Ke.vertexShader,te=Ke.fragmentShader}else fe=E.vertexShader,te=E.fragmentShader,l.update(E),xe=l.getVertexShaderID(E),q=l.getFragmentShaderID(E);const K=i.getRenderTarget(),ve=i.state.buffers.depth.getReversed(),Me=I.isInstancedMesh===!0,Te=I.isBatchedMesh===!0,We=!!E.map,$e=!!E.matcap,U=!!Y,ce=!!E.aoMap,le=!!E.lightMap,re=!!E.bumpMap,oe=!!E.normalMap,be=!!E.displacementMap,ye=!!E.emissiveMap,Ee=!!E.metalnessMap,tt=!!E.roughnessMap,He=E.anisotropy>0,D=E.clearcoat>0,R=E.dispersion>0,G=E.iridescence>0,Q=E.sheen>0,de=E.transmission>0,ee=He&&!!E.anisotropyMap,Fe=D&&!!E.clearcoatMap,Se=D&&!!E.clearcoatNormalMap,De=D&&!!E.clearcoatRoughnessMap,Oe=G&&!!E.iridescenceMap,me=G&&!!E.iridescenceThicknessMap,Pe=Q&&!!E.sheenColorMap,Xe=Q&&!!E.sheenRoughnessMap,Be=!!E.specularMap,Ae=!!E.specularColorMap,ze=!!E.specularIntensityMap,k=de&&!!E.transmissionMap,_e=de&&!!E.thicknessMap,se=!!E.gradientMap,Z=!!E.alphaMap,ne=E.alphaTest>0,W=!!E.alphaHash,Le=!!E.extensions;let Ne=is;E.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Ne=i.toneMapping);const nt={shaderID:j,shaderType:E.type,shaderName:E.name,vertexShader:fe,fragmentShader:te,defines:E.defines,customVertexShaderID:xe,customFragmentShaderID:q,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:Te,batchingColor:Te&&I._colorsTexture!==null,instancing:Me,instancingColor:Me&&I.instanceColor!==null,instancingMorph:Me&&I.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:_n,alphaToCoverage:!!E.alphaToCoverage,map:We,matcap:$e,envMap:U,envMapMode:U&&Y.mapping,envMapCubeUVHeight:O,aoMap:ce,lightMap:le,bumpMap:re,normalMap:oe,displacementMap:h&&be,emissiveMap:ye,normalMapObjectSpace:oe&&E.normalMapType===Dm,normalMapTangentSpace:oe&&E.normalMapType===Rf,metalnessMap:Ee,roughnessMap:tt,anisotropy:He,anisotropyMap:ee,clearcoat:D,clearcoatMap:Fe,clearcoatNormalMap:Se,clearcoatRoughnessMap:De,dispersion:R,iridescence:G,iridescenceMap:Oe,iridescenceThicknessMap:me,sheen:Q,sheenColorMap:Pe,sheenRoughnessMap:Xe,specularMap:Be,specularColorMap:Ae,specularIntensityMap:ze,transmission:de,transmissionMap:k,thicknessMap:_e,gradientMap:se,opaque:E.transparent===!1&&E.blending===ur&&E.alphaToCoverage===!1,alphaMap:Z,alphaTest:ne,alphaHash:W,combine:E.combine,mapUv:We&&v(E.map.channel),aoMapUv:ce&&v(E.aoMap.channel),lightMapUv:le&&v(E.lightMap.channel),bumpMapUv:re&&v(E.bumpMap.channel),normalMapUv:oe&&v(E.normalMap.channel),displacementMapUv:be&&v(E.displacementMap.channel),emissiveMapUv:ye&&v(E.emissiveMap.channel),metalnessMapUv:Ee&&v(E.metalnessMap.channel),roughnessMapUv:tt&&v(E.roughnessMap.channel),anisotropyMapUv:ee&&v(E.anisotropyMap.channel),clearcoatMapUv:Fe&&v(E.clearcoatMap.channel),clearcoatNormalMapUv:Se&&v(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:De&&v(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Oe&&v(E.iridescenceMap.channel),iridescenceThicknessMapUv:me&&v(E.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&v(E.sheenColorMap.channel),sheenRoughnessMapUv:Xe&&v(E.sheenRoughnessMap.channel),specularMapUv:Be&&v(E.specularMap.channel),specularColorMapUv:Ae&&v(E.specularColorMap.channel),specularIntensityMapUv:ze&&v(E.specularIntensityMap.channel),transmissionMapUv:k&&v(E.transmissionMap.channel),thicknessMapUv:_e&&v(E.thicknessMap.channel),alphaMapUv:Z&&v(E.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(oe||He),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!F.attributes.uv&&(We||Z),fog:!!N,useFog:E.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ve,skinning:I.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:ae,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ne,decodeVideoTexture:We&&E.map.isVideoTexture===!0&&ut.getTransfer(E.map.colorSpace)===Et,decodeVideoTextureEmissive:ye&&E.emissiveMap.isVideoTexture===!0&&ut.getTransfer(E.emissiveMap.colorSpace)===Et,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Bt,flipSided:E.side===xn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Le&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&E.extensions.multiDraw===!0||Te)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return nt.vertexUv1s=c.has(1),nt.vertexUv2s=c.has(2),nt.vertexUv3s=c.has(3),c.clear(),nt}function m(E){const b=[];if(E.shaderID?b.push(E.shaderID):(b.push(E.customVertexShaderID),b.push(E.customFragmentShaderID)),E.defines!==void 0)for(const C in E.defines)b.push(C),b.push(E.defines[C]);return E.isRawShaderMaterial===!1&&(x(b,E),_(b,E),b.push(i.outputColorSpace)),b.push(E.customProgramCacheKey),b.join()}function x(E,b){E.push(b.precision),E.push(b.outputColorSpace),E.push(b.envMapMode),E.push(b.envMapCubeUVHeight),E.push(b.mapUv),E.push(b.alphaMapUv),E.push(b.lightMapUv),E.push(b.aoMapUv),E.push(b.bumpMapUv),E.push(b.normalMapUv),E.push(b.displacementMapUv),E.push(b.emissiveMapUv),E.push(b.metalnessMapUv),E.push(b.roughnessMapUv),E.push(b.anisotropyMapUv),E.push(b.clearcoatMapUv),E.push(b.clearcoatNormalMapUv),E.push(b.clearcoatRoughnessMapUv),E.push(b.iridescenceMapUv),E.push(b.iridescenceThicknessMapUv),E.push(b.sheenColorMapUv),E.push(b.sheenRoughnessMapUv),E.push(b.specularMapUv),E.push(b.specularColorMapUv),E.push(b.specularIntensityMapUv),E.push(b.transmissionMapUv),E.push(b.thicknessMapUv),E.push(b.combine),E.push(b.fogExp2),E.push(b.sizeAttenuation),E.push(b.morphTargetsCount),E.push(b.morphAttributeCount),E.push(b.numDirLights),E.push(b.numPointLights),E.push(b.numSpotLights),E.push(b.numSpotLightMaps),E.push(b.numHemiLights),E.push(b.numRectAreaLights),E.push(b.numDirLightShadows),E.push(b.numPointLightShadows),E.push(b.numSpotLightShadows),E.push(b.numSpotLightShadowsWithMaps),E.push(b.numLightProbes),E.push(b.shadowMapType),E.push(b.toneMapping),E.push(b.numClippingPlanes),E.push(b.numClipIntersection),E.push(b.depthPacking)}function _(E,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),E.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),E.push(a.mask)}function y(E){const b=g[E.type];let C;if(b){const w=li[b];C=eu.clone(w.uniforms)}else C=E.uniforms;return C}function M(E,b){let C;for(let w=0,I=d.length;w<I;w++){const N=d[w];if(N.cacheKey===b){C=N,++C.usedTimes;break}}return C===void 0&&(C=new tM(i,b,E,r),d.push(C)),C}function S(E){if(--E.usedTimes===0){const b=d.indexOf(E);d[b]=d[d.length-1],d.pop(),E.destroy()}}function T(E){l.remove(E)}function L(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:y,acquireProgram:M,releaseProgram:S,releaseShaderCache:T,programs:d,dispose:L}}function oM(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function aM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Fh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Oh(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,h,f,g,v,p){let m=i[e];return m===void 0?(m={id:u.id,object:u,geometry:h,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:p},i[e]=m):(m.id=u.id,m.object=u,m.geometry=h,m.material=f,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=v,m.group=p),e++,m}function a(u,h,f,g,v,p){const m=o(u,h,f,g,v,p);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):t.push(m)}function l(u,h,f,g,v,p){const m=o(u,h,f,g,v,p);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):t.unshift(m)}function c(u,h){t.length>1&&t.sort(u||aM),n.length>1&&n.sort(h||Fh),s.length>1&&s.sort(h||Fh)}function d(){for(let u=e,h=i.length;u<h;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:d,sort:c}}function lM(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new Oh,i.set(n,[o])):s>=r.length?(o=new Oh,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function cM(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new A,color:new Ie};break;case"SpotLight":t={position:new A,direction:new A,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new A,halfWidth:new A,halfHeight:new A};break}return i[e.id]=t,t}}}function uM(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let dM=0;function hM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function fM(i){const e=new cM,t=uM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new A);const s=new A,r=new je,o=new je;function a(c){let d=0,u=0,h=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,g=0,v=0,p=0,m=0,x=0,_=0,y=0,M=0,S=0,T=0;c.sort(hM);for(let E=0,b=c.length;E<b;E++){const C=c[E],w=C.color,I=C.intensity,N=C.distance,F=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)d+=w.r*I,u+=w.g*I,h+=w.b*I;else if(C.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(C.sh.coefficients[B],I);T++}else if(C.isDirectionalLight){const B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const Y=C.shadow,O=t.get(C);O.shadowIntensity=Y.intensity,O.shadowBias=Y.bias,O.shadowNormalBias=Y.normalBias,O.shadowRadius=Y.radius,O.shadowMapSize=Y.mapSize,n.directionalShadow[f]=O,n.directionalShadowMap[f]=F,n.directionalShadowMatrix[f]=C.shadow.matrix,x++}n.directional[f]=B,f++}else if(C.isSpotLight){const B=e.get(C);B.position.setFromMatrixPosition(C.matrixWorld),B.color.copy(w).multiplyScalar(I),B.distance=N,B.coneCos=Math.cos(C.angle),B.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),B.decay=C.decay,n.spot[v]=B;const Y=C.shadow;if(C.map&&(n.spotLightMap[M]=C.map,M++,Y.updateMatrices(C),C.castShadow&&S++),n.spotLightMatrix[v]=Y.matrix,C.castShadow){const O=t.get(C);O.shadowIntensity=Y.intensity,O.shadowBias=Y.bias,O.shadowNormalBias=Y.normalBias,O.shadowRadius=Y.radius,O.shadowMapSize=Y.mapSize,n.spotShadow[v]=O,n.spotShadowMap[v]=F,y++}v++}else if(C.isRectAreaLight){const B=e.get(C);B.color.copy(w).multiplyScalar(I),B.halfWidth.set(C.width*.5,0,0),B.halfHeight.set(0,C.height*.5,0),n.rectArea[p]=B,p++}else if(C.isPointLight){const B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),B.distance=C.distance,B.decay=C.decay,C.castShadow){const Y=C.shadow,O=t.get(C);O.shadowIntensity=Y.intensity,O.shadowBias=Y.bias,O.shadowNormalBias=Y.normalBias,O.shadowRadius=Y.radius,O.shadowMapSize=Y.mapSize,O.shadowCameraNear=Y.camera.near,O.shadowCameraFar=Y.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=C.shadow.matrix,_++}n.point[g]=B,g++}else if(C.isHemisphereLight){const B=e.get(C);B.skyColor.copy(C.color).multiplyScalar(I),B.groundColor.copy(C.groundColor).multiplyScalar(I),n.hemi[m]=B,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=h;const L=n.hash;(L.directionalLength!==f||L.pointLength!==g||L.spotLength!==v||L.rectAreaLength!==p||L.hemiLength!==m||L.numDirectionalShadows!==x||L.numPointShadows!==_||L.numSpotShadows!==y||L.numSpotMaps!==M||L.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+M-S,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=T,L.directionalLength=f,L.pointLength=g,L.spotLength=v,L.rectAreaLength=p,L.hemiLength=m,L.numDirectionalShadows=x,L.numPointShadows=_,L.numSpotShadows=y,L.numSpotMaps=M,L.numLightProbes=T,n.version=dM++)}function l(c,d){let u=0,h=0,f=0,g=0,v=0;const p=d.matrixWorldInverse;for(let m=0,x=c.length;m<x;m++){const _=c[m];if(_.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),u++}else if(_.isSpotLight){const y=n.spot[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),f++}else if(_.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(p),o.identity(),r.copy(_.matrixWorld),r.premultiply(p),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){const y=n.point[h];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(p),h++}else if(_.isHemisphereLight){const y=n.hemi[v];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(p),v++}}}return{setup:a,setupView:l,state:n}}function Bh(i){const e=new fM(i),t=[],n=[];function s(d){c.camera=d,t.length=0,n.length=0}function r(d){t.push(d)}function o(d){n.push(d)}function a(){e.setup(t)}function l(d){e.setupView(t,d)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function pM(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new Bh(i),e.set(s,[a])):r>=o.length?(a=new Bh(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const mM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function xM(i,e,t){let n=new Vu;const s=new ge,r=new ge,o=new ct,a=new m0({depthPacking:Im}),l=new g0,c={},d=t.maxTextureSize,u={[fi]:xn,[xn]:fi,[Bt]:Bt},h=new gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:mM,fragmentShader:gM}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const g=new Je;g.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new J(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mf;let m=this.type;this.render=function(S,T,L){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;const E=i.getRenderTarget(),b=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),w=i.state;w.setBlending(ns),w.buffers.depth.getReversed()===!0?w.buffers.color.setClear(0,0,0,0):w.buffers.color.setClear(1,1,1,1),w.buffers.depth.setTest(!0),w.setScissorTest(!1);const I=m!==Ai&&this.type===Ai,N=m===Ai&&this.type!==Ai;for(let F=0,B=S.length;F<B;F++){const Y=S[F],O=Y.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);const j=O.getFrameExtents();if(s.multiply(j),r.copy(O.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/j.x),s.x=r.x*j.x,O.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/j.y),s.y=r.y*j.y,O.mapSize.y=r.y)),O.map===null||I===!0||N===!0){const ie=this.type!==Ai?{minFilter:vn,magFilter:vn}:{};O.map!==null&&O.map.dispose(),O.map=new Ni(s.x,s.y,ie),O.map.texture.name=Y.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();const ue=O.getViewportCount();for(let ie=0;ie<ue;ie++){const ae=O.getViewport(ie);o.set(r.x*ae.x,r.y*ae.y,r.x*ae.z,r.y*ae.w),w.viewport(o),O.updateMatrices(Y,ie),n=O.getFrustum(),y(T,L,O.camera,Y,this.type)}O.isPointLightShadow!==!0&&this.type===Ai&&x(O,L),O.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(E,b,C)};function x(S,T){const L=e.update(v);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Ni(s.x,s.y)),h.uniforms.shadow_pass.value=S.map.texture,h.uniforms.resolution.value=S.mapSize,h.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(T,null,L,h,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(T,null,L,f,v,null)}function _(S,T,L,E){let b=null;const C=L.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)b=C;else if(b=L.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const w=b.uuid,I=T.uuid;let N=c[w];N===void 0&&(N={},c[w]=N);let F=N[I];F===void 0&&(F=b.clone(),N[I]=F,T.addEventListener("dispose",M)),b=F}if(b.visible=T.visible,b.wireframe=T.wireframe,E===Ai?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:u[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,L.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const w=i.properties.get(b);w.light=L}return b}function y(S,T,L,E,b){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===Ai)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,S.matrixWorld);const I=e.update(S),N=S.material;if(Array.isArray(N)){const F=I.groups;for(let B=0,Y=F.length;B<Y;B++){const O=F[B],j=N[O.materialIndex];if(j&&j.visible){const ue=_(S,j,E,b);S.onBeforeShadow(i,S,T,L,I,ue,O),i.renderBufferDirect(L,null,I,ue,S,O),S.onAfterShadow(i,S,T,L,I,ue,O)}}}else if(N.visible){const F=_(S,N,E,b);S.onBeforeShadow(i,S,T,L,I,F,null),i.renderBufferDirect(L,null,I,F,S,null),S.onAfterShadow(i,S,T,L,I,F,null)}}const w=S.children;for(let I=0,N=w.length;I<N;I++)y(w[I],T,L,E,b)}function M(S){S.target.removeEventListener("dispose",M);for(const L in c){const E=c[L],b=S.target.uuid;b in E&&(E[b].dispose(),delete E[b])}}}const vM={[mc]:gc,[xc]:_c,[vc]:Mc,[xr]:yc,[gc]:mc,[_c]:xc,[Mc]:vc,[yc]:xr};function yM(i,e){function t(){let k=!1;const _e=new ct;let se=null;const Z=new ct(0,0,0,0);return{setMask:function(ne){se!==ne&&!k&&(i.colorMask(ne,ne,ne,ne),se=ne)},setLocked:function(ne){k=ne},setClear:function(ne,W,Le,Ne,nt){nt===!0&&(ne*=Ne,W*=Ne,Le*=Ne),_e.set(ne,W,Le,Ne),Z.equals(_e)===!1&&(i.clearColor(ne,W,Le,Ne),Z.copy(_e))},reset:function(){k=!1,se=null,Z.set(-1,0,0,0)}}}function n(){let k=!1,_e=!1,se=null,Z=null,ne=null;return{setReversed:function(W){if(_e!==W){const Le=e.get("EXT_clip_control");W?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),_e=W;const Ne=ne;ne=null,this.setClear(Ne)}},getReversed:function(){return _e},setTest:function(W){W?K(i.DEPTH_TEST):ve(i.DEPTH_TEST)},setMask:function(W){se!==W&&!k&&(i.depthMask(W),se=W)},setFunc:function(W){if(_e&&(W=vM[W]),Z!==W){switch(W){case mc:i.depthFunc(i.NEVER);break;case gc:i.depthFunc(i.ALWAYS);break;case xc:i.depthFunc(i.LESS);break;case xr:i.depthFunc(i.LEQUAL);break;case vc:i.depthFunc(i.EQUAL);break;case yc:i.depthFunc(i.GEQUAL);break;case _c:i.depthFunc(i.GREATER);break;case Mc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Z=W}},setLocked:function(W){k=W},setClear:function(W){ne!==W&&(_e&&(W=1-W),i.clearDepth(W),ne=W)},reset:function(){k=!1,se=null,Z=null,ne=null,_e=!1}}}function s(){let k=!1,_e=null,se=null,Z=null,ne=null,W=null,Le=null,Ne=null,nt=null;return{setTest:function(Ke){k||(Ke?K(i.STENCIL_TEST):ve(i.STENCIL_TEST))},setMask:function(Ke){_e!==Ke&&!k&&(i.stencilMask(Ke),_e=Ke)},setFunc:function(Ke,Gt,kt){(se!==Ke||Z!==Gt||ne!==kt)&&(i.stencilFunc(Ke,Gt,kt),se=Ke,Z=Gt,ne=kt)},setOp:function(Ke,Gt,kt){(W!==Ke||Le!==Gt||Ne!==kt)&&(i.stencilOp(Ke,Gt,kt),W=Ke,Le=Gt,Ne=kt)},setLocked:function(Ke){k=Ke},setClear:function(Ke){nt!==Ke&&(i.clearStencil(Ke),nt=Ke)},reset:function(){k=!1,_e=null,se=null,Z=null,ne=null,W=null,Le=null,Ne=null,nt=null}}}const r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let d={},u={},h=new WeakMap,f=[],g=null,v=!1,p=null,m=null,x=null,_=null,y=null,M=null,S=null,T=new Ie(0,0,0),L=0,E=!1,b=null,C=null,w=null,I=null,N=null;const F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,Y=0;const O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(O)[1]),B=Y>=1):O.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),B=Y>=2);let j=null,ue={};const ie=i.getParameter(i.SCISSOR_BOX),ae=i.getParameter(i.VIEWPORT),fe=new ct().fromArray(ie),te=new ct().fromArray(ae);function xe(k,_e,se,Z){const ne=new Uint8Array(4),W=i.createTexture();i.bindTexture(k,W),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Le=0;Le<se;Le++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(_e,0,i.RGBA,1,1,Z,0,i.RGBA,i.UNSIGNED_BYTE,ne):i.texImage2D(_e+Le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ne);return W}const q={};q[i.TEXTURE_2D]=xe(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=xe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=xe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=xe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(i.DEPTH_TEST),o.setFunc(xr),re(!1),oe(xd),K(i.CULL_FACE),ce(ns);function K(k){d[k]!==!0&&(i.enable(k),d[k]=!0)}function ve(k){d[k]!==!1&&(i.disable(k),d[k]=!1)}function Me(k,_e){return u[k]!==_e?(i.bindFramebuffer(k,_e),u[k]=_e,k===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=_e),k===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=_e),!0):!1}function Te(k,_e){let se=f,Z=!1;if(k){se=h.get(_e),se===void 0&&(se=[],h.set(_e,se));const ne=k.textures;if(se.length!==ne.length||se[0]!==i.COLOR_ATTACHMENT0){for(let W=0,Le=ne.length;W<Le;W++)se[W]=i.COLOR_ATTACHMENT0+W;se.length=ne.length,Z=!0}}else se[0]!==i.BACK&&(se[0]=i.BACK,Z=!0);Z&&i.drawBuffers(se)}function We(k){return g!==k?(i.useProgram(k),g=k,!0):!1}const $e={[Es]:i.FUNC_ADD,[im]:i.FUNC_SUBTRACT,[sm]:i.FUNC_REVERSE_SUBTRACT};$e[rm]=i.MIN,$e[om]=i.MAX;const U={[am]:i.ZERO,[lm]:i.ONE,[cm]:i.SRC_COLOR,[fc]:i.SRC_ALPHA,[mm]:i.SRC_ALPHA_SATURATE,[fm]:i.DST_COLOR,[dm]:i.DST_ALPHA,[um]:i.ONE_MINUS_SRC_COLOR,[pc]:i.ONE_MINUS_SRC_ALPHA,[pm]:i.ONE_MINUS_DST_COLOR,[hm]:i.ONE_MINUS_DST_ALPHA,[gm]:i.CONSTANT_COLOR,[xm]:i.ONE_MINUS_CONSTANT_COLOR,[vm]:i.CONSTANT_ALPHA,[ym]:i.ONE_MINUS_CONSTANT_ALPHA};function ce(k,_e,se,Z,ne,W,Le,Ne,nt,Ke){if(k===ns){v===!0&&(ve(i.BLEND),v=!1);return}if(v===!1&&(K(i.BLEND),v=!0),k!==nm){if(k!==p||Ke!==E){if((m!==Es||y!==Es)&&(i.blendEquation(i.FUNC_ADD),m=Es,y=Es),Ke)switch(k){case ur:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hc:i.blendFunc(i.ONE,i.ONE);break;case vd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case yd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case ur:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case vd:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yd:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}x=null,_=null,M=null,S=null,T.set(0,0,0),L=0,p=k,E=Ke}return}ne=ne||_e,W=W||se,Le=Le||Z,(_e!==m||ne!==y)&&(i.blendEquationSeparate($e[_e],$e[ne]),m=_e,y=ne),(se!==x||Z!==_||W!==M||Le!==S)&&(i.blendFuncSeparate(U[se],U[Z],U[W],U[Le]),x=se,_=Z,M=W,S=Le),(Ne.equals(T)===!1||nt!==L)&&(i.blendColor(Ne.r,Ne.g,Ne.b,nt),T.copy(Ne),L=nt),p=k,E=!1}function le(k,_e){k.side===Bt?ve(i.CULL_FACE):K(i.CULL_FACE);let se=k.side===xn;_e&&(se=!se),re(se),k.blending===ur&&k.transparent===!1?ce(ns):ce(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);const Z=k.stencilWrite;a.setTest(Z),Z&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),ye(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function re(k){b!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),b=k)}function oe(k){k!==Qp?(K(i.CULL_FACE),k!==C&&(k===xd?i.cullFace(i.BACK):k===em?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ve(i.CULL_FACE),C=k}function be(k){k!==w&&(B&&i.lineWidth(k),w=k)}function ye(k,_e,se){k?(K(i.POLYGON_OFFSET_FILL),(I!==_e||N!==se)&&(i.polygonOffset(_e,se),I=_e,N=se)):ve(i.POLYGON_OFFSET_FILL)}function Ee(k){k?K(i.SCISSOR_TEST):ve(i.SCISSOR_TEST)}function tt(k){k===void 0&&(k=i.TEXTURE0+F-1),j!==k&&(i.activeTexture(k),j=k)}function He(k,_e,se){se===void 0&&(j===null?se=i.TEXTURE0+F-1:se=j);let Z=ue[se];Z===void 0&&(Z={type:void 0,texture:void 0},ue[se]=Z),(Z.type!==k||Z.texture!==_e)&&(j!==se&&(i.activeTexture(se),j=se),i.bindTexture(k,_e||q[k]),Z.type=k,Z.texture=_e)}function D(){const k=ue[j];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function R(){try{i.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Q(){try{i.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function de(){try{i.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ee(){try{i.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Fe(){try{i.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Se(){try{i.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function De(){try{i.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Oe(){try{i.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function me(){try{i.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Pe(k){fe.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),fe.copy(k))}function Xe(k){te.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),te.copy(k))}function Be(k,_e){let se=c.get(_e);se===void 0&&(se=new WeakMap,c.set(_e,se));let Z=se.get(k);Z===void 0&&(Z=i.getUniformBlockIndex(_e,k.name),se.set(k,Z))}function Ae(k,_e){const Z=c.get(_e).get(k);l.get(_e)!==Z&&(i.uniformBlockBinding(_e,Z,k.__bindingPointIndex),l.set(_e,Z))}function ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},j=null,ue={},u={},h=new WeakMap,f=[],g=null,v=!1,p=null,m=null,x=null,_=null,y=null,M=null,S=null,T=new Ie(0,0,0),L=0,E=!1,b=null,C=null,w=null,I=null,N=null,fe.set(0,0,i.canvas.width,i.canvas.height),te.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:ve,bindFramebuffer:Me,drawBuffers:Te,useProgram:We,setBlending:ce,setMaterial:le,setFlipSided:re,setCullFace:oe,setLineWidth:be,setPolygonOffset:ye,setScissorTest:Ee,activeTexture:tt,bindTexture:He,unbindTexture:D,compressedTexImage2D:R,compressedTexImage3D:G,texImage2D:Oe,texImage3D:me,updateUBOMapping:Be,uniformBlockBinding:Ae,texStorage2D:Se,texStorage3D:De,texSubImage2D:Q,texSubImage3D:de,compressedTexSubImage2D:ee,compressedTexSubImage3D:Fe,scissor:Pe,viewport:Xe,reset:ze}}function _M(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ge,d=new WeakMap;let u;const h=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,R){return f?new OffscreenCanvas(D,R):So("canvas")}function v(D,R,G){let Q=1;const de=He(D);if((de.width>G||de.height>G)&&(Q=G/Math.max(de.width,de.height)),Q<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const ee=Math.floor(Q*de.width),Fe=Math.floor(Q*de.height);u===void 0&&(u=g(ee,Fe));const Se=R?g(ee,Fe):u;return Se.width=ee,Se.height=Fe,Se.getContext("2d").drawImage(D,0,0,ee,Fe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+ee+"x"+Fe+")."),Se}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),D;return D}function p(D){return D.generateMipmaps}function m(D){i.generateMipmap(D)}function x(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(D,R,G,Q,de=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ee=R;if(R===i.RED&&(G===i.FLOAT&&(ee=i.R32F),G===i.HALF_FLOAT&&(ee=i.R16F),G===i.UNSIGNED_BYTE&&(ee=i.R8)),R===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(ee=i.R8UI),G===i.UNSIGNED_SHORT&&(ee=i.R16UI),G===i.UNSIGNED_INT&&(ee=i.R32UI),G===i.BYTE&&(ee=i.R8I),G===i.SHORT&&(ee=i.R16I),G===i.INT&&(ee=i.R32I)),R===i.RG&&(G===i.FLOAT&&(ee=i.RG32F),G===i.HALF_FLOAT&&(ee=i.RG16F),G===i.UNSIGNED_BYTE&&(ee=i.RG8)),R===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(ee=i.RG8UI),G===i.UNSIGNED_SHORT&&(ee=i.RG16UI),G===i.UNSIGNED_INT&&(ee=i.RG32UI),G===i.BYTE&&(ee=i.RG8I),G===i.SHORT&&(ee=i.RG16I),G===i.INT&&(ee=i.RG32I)),R===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),G===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),G===i.UNSIGNED_INT&&(ee=i.RGB32UI),G===i.BYTE&&(ee=i.RGB8I),G===i.SHORT&&(ee=i.RGB16I),G===i.INT&&(ee=i.RGB32I)),R===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),G===i.UNSIGNED_INT&&(ee=i.RGBA32UI),G===i.BYTE&&(ee=i.RGBA8I),G===i.SHORT&&(ee=i.RGBA16I),G===i.INT&&(ee=i.RGBA32I)),R===i.RGB&&(G===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),R===i.RGBA){const Fe=de?Oa:ut.getTransfer(Q);G===i.FLOAT&&(ee=i.RGBA32F),G===i.HALF_FLOAT&&(ee=i.RGBA16F),G===i.UNSIGNED_BYTE&&(ee=Fe===Et?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function y(D,R){let G;return D?R===null||R===Is||R===vo?G=i.DEPTH24_STENCIL8:R===ei?G=i.DEPTH32F_STENCIL8:R===xo&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Is||R===vo?G=i.DEPTH_COMPONENT24:R===ei?G=i.DEPTH_COMPONENT32F:R===xo&&(G=i.DEPTH_COMPONENT16),G}function M(D,R){return p(D)===!0||D.isFramebufferTexture&&D.minFilter!==vn&&D.minFilter!==ln?Math.log2(Math.max(R.width,R.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?R.mipmaps.length:1}function S(D){const R=D.target;R.removeEventListener("dispose",S),L(R),R.isVideoTexture&&d.delete(R)}function T(D){const R=D.target;R.removeEventListener("dispose",T),b(R)}function L(D){const R=n.get(D);if(R.__webglInit===void 0)return;const G=D.source,Q=h.get(G);if(Q){const de=Q[R.__cacheKey];de.usedTimes--,de.usedTimes===0&&E(D),Object.keys(Q).length===0&&h.delete(G)}n.remove(D)}function E(D){const R=n.get(D);i.deleteTexture(R.__webglTexture);const G=D.source,Q=h.get(G);delete Q[R.__cacheKey],o.memory.textures--}function b(D){const R=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(R.__webglFramebuffer[Q]))for(let de=0;de<R.__webglFramebuffer[Q].length;de++)i.deleteFramebuffer(R.__webglFramebuffer[Q][de]);else i.deleteFramebuffer(R.__webglFramebuffer[Q]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[Q])}else{if(Array.isArray(R.__webglFramebuffer))for(let Q=0;Q<R.__webglFramebuffer.length;Q++)i.deleteFramebuffer(R.__webglFramebuffer[Q]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let Q=0;Q<R.__webglColorRenderbuffer.length;Q++)R.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[Q]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const G=D.textures;for(let Q=0,de=G.length;Q<de;Q++){const ee=n.get(G[Q]);ee.__webglTexture&&(i.deleteTexture(ee.__webglTexture),o.memory.textures--),n.remove(G[Q])}n.remove(D)}let C=0;function w(){C=0}function I(){const D=C;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),C+=1,D}function N(D){const R=[];return R.push(D.wrapS),R.push(D.wrapT),R.push(D.wrapR||0),R.push(D.magFilter),R.push(D.minFilter),R.push(D.anisotropy),R.push(D.internalFormat),R.push(D.format),R.push(D.type),R.push(D.generateMipmaps),R.push(D.premultiplyAlpha),R.push(D.flipY),R.push(D.unpackAlignment),R.push(D.colorSpace),R.join()}function F(D,R){const G=n.get(D);if(D.isVideoTexture&&Ee(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&G.__version!==D.version){const Q=D.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(G,D,R);return}}else D.isExternalTexture&&(G.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+R)}function B(D,R){const G=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){q(G,D,R);return}t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+R)}function Y(D,R){const G=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){q(G,D,R);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+R)}function O(D,R){const G=n.get(D);if(D.version>0&&G.__version!==D.version){K(G,D,R);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+R)}const j={[pi]:i.REPEAT,[Ri]:i.CLAMP_TO_EDGE,[Fa]:i.MIRRORED_REPEAT},ue={[vn]:i.NEAREST,[yf]:i.NEAREST_MIPMAP_NEAREST,[eo]:i.NEAREST_MIPMAP_LINEAR,[ln]:i.LINEAR,[Ea]:i.LINEAR_MIPMAP_NEAREST,[ui]:i.LINEAR_MIPMAP_LINEAR},ie={[Nm]:i.NEVER,[zm]:i.ALWAYS,[Um]:i.LESS,[Cf]:i.LEQUAL,[Fm]:i.EQUAL,[km]:i.GEQUAL,[Om]:i.GREATER,[Bm]:i.NOTEQUAL};function ae(D,R){if(R.type===ei&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===ln||R.magFilter===Ea||R.magFilter===eo||R.magFilter===ui||R.minFilter===ln||R.minFilter===Ea||R.minFilter===eo||R.minFilter===ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,j[R.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,j[R.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,j[R.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,ue[R.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,ue[R.minFilter]),R.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,ie[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===vn||R.minFilter!==eo&&R.minFilter!==ui||R.type===ei&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function fe(D,R){let G=!1;D.__webglInit===void 0&&(D.__webglInit=!0,R.addEventListener("dispose",S));const Q=R.source;let de=h.get(Q);de===void 0&&(de={},h.set(Q,de));const ee=N(R);if(ee!==D.__cacheKey){de[ee]===void 0&&(de[ee]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),de[ee].usedTimes++;const Fe=de[D.__cacheKey];Fe!==void 0&&(de[D.__cacheKey].usedTimes--,Fe.usedTimes===0&&E(R)),D.__cacheKey=ee,D.__webglTexture=de[ee].texture}return G}function te(D,R,G){return Math.floor(Math.floor(D/G)/R)}function xe(D,R,G,Q){const ee=D.updateRanges;if(ee.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,G,Q,R.data);else{ee.sort((me,Pe)=>me.start-Pe.start);let Fe=0;for(let me=1;me<ee.length;me++){const Pe=ee[Fe],Xe=ee[me],Be=Pe.start+Pe.count,Ae=te(Xe.start,R.width,4),ze=te(Pe.start,R.width,4);Xe.start<=Be+1&&Ae===ze&&te(Xe.start+Xe.count-1,R.width,4)===Ae?Pe.count=Math.max(Pe.count,Xe.start+Xe.count-Pe.start):(++Fe,ee[Fe]=Xe)}ee.length=Fe+1;const Se=i.getParameter(i.UNPACK_ROW_LENGTH),De=i.getParameter(i.UNPACK_SKIP_PIXELS),Oe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let me=0,Pe=ee.length;me<Pe;me++){const Xe=ee[me],Be=Math.floor(Xe.start/4),Ae=Math.ceil(Xe.count/4),ze=Be%R.width,k=Math.floor(Be/R.width),_e=Ae,se=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ze),i.pixelStorei(i.UNPACK_SKIP_ROWS,k),t.texSubImage2D(i.TEXTURE_2D,0,ze,k,_e,se,G,Q,R.data)}D.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Se),i.pixelStorei(i.UNPACK_SKIP_PIXELS,De),i.pixelStorei(i.UNPACK_SKIP_ROWS,Oe)}}function q(D,R,G){let Q=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(Q=i.TEXTURE_3D);const de=fe(D,R),ee=R.source;t.bindTexture(Q,D.__webglTexture,i.TEXTURE0+G);const Fe=n.get(ee);if(ee.version!==Fe.__version||de===!0){t.activeTexture(i.TEXTURE0+G);const Se=ut.getPrimaries(ut.workingColorSpace),De=R.colorSpace===Qi?null:ut.getPrimaries(R.colorSpace),Oe=R.colorSpace===Qi||Se===De?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let me=v(R.image,!1,s.maxTextureSize);me=tt(R,me);const Pe=r.convert(R.format,R.colorSpace),Xe=r.convert(R.type);let Be=_(R.internalFormat,Pe,Xe,R.colorSpace,R.isVideoTexture);ae(Q,R);let Ae;const ze=R.mipmaps,k=R.isVideoTexture!==!0,_e=Fe.__version===void 0||de===!0,se=ee.dataReady,Z=M(R,me);if(R.isDepthTexture)Be=y(R.format===_o,R.type),_e&&(k?t.texStorage2D(i.TEXTURE_2D,1,Be,me.width,me.height):t.texImage2D(i.TEXTURE_2D,0,Be,me.width,me.height,0,Pe,Xe,null));else if(R.isDataTexture)if(ze.length>0){k&&_e&&t.texStorage2D(i.TEXTURE_2D,Z,Be,ze[0].width,ze[0].height);for(let ne=0,W=ze.length;ne<W;ne++)Ae=ze[ne],k?se&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,Ae.width,Ae.height,Pe,Xe,Ae.data):t.texImage2D(i.TEXTURE_2D,ne,Be,Ae.width,Ae.height,0,Pe,Xe,Ae.data);R.generateMipmaps=!1}else k?(_e&&t.texStorage2D(i.TEXTURE_2D,Z,Be,me.width,me.height),se&&xe(R,me,Pe,Xe)):t.texImage2D(i.TEXTURE_2D,0,Be,me.width,me.height,0,Pe,Xe,me.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){k&&_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Z,Be,ze[0].width,ze[0].height,me.depth);for(let ne=0,W=ze.length;ne<W;ne++)if(Ae=ze[ne],R.format!==Vn)if(Pe!==null)if(k){if(se)if(R.layerUpdates.size>0){const Le=mh(Ae.width,Ae.height,R.format,R.type);for(const Ne of R.layerUpdates){const nt=Ae.data.subarray(Ne*Le/Ae.data.BYTES_PER_ELEMENT,(Ne+1)*Le/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,Ne,Ae.width,Ae.height,1,Pe,nt)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,Ae.width,Ae.height,me.depth,Pe,Ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,Be,Ae.width,Ae.height,me.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?se&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,Ae.width,Ae.height,me.depth,Pe,Xe,Ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,Be,Ae.width,Ae.height,me.depth,0,Pe,Xe,Ae.data)}else{k&&_e&&t.texStorage2D(i.TEXTURE_2D,Z,Be,ze[0].width,ze[0].height);for(let ne=0,W=ze.length;ne<W;ne++)Ae=ze[ne],R.format!==Vn?Pe!==null?k?se&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,Ae.width,Ae.height,Pe,Ae.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,Be,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?se&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,Ae.width,Ae.height,Pe,Xe,Ae.data):t.texImage2D(i.TEXTURE_2D,ne,Be,Ae.width,Ae.height,0,Pe,Xe,Ae.data)}else if(R.isDataArrayTexture)if(k){if(_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Z,Be,me.width,me.height,me.depth),se)if(R.layerUpdates.size>0){const ne=mh(me.width,me.height,R.format,R.type);for(const W of R.layerUpdates){const Le=me.data.subarray(W*ne/me.data.BYTES_PER_ELEMENT,(W+1)*ne/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,W,me.width,me.height,1,Pe,Xe,Le)}R.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Pe,Xe,me.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Be,me.width,me.height,me.depth,0,Pe,Xe,me.data);else if(R.isData3DTexture)k?(_e&&t.texStorage3D(i.TEXTURE_3D,Z,Be,me.width,me.height,me.depth),se&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Pe,Xe,me.data)):t.texImage3D(i.TEXTURE_3D,0,Be,me.width,me.height,me.depth,0,Pe,Xe,me.data);else if(R.isFramebufferTexture){if(_e)if(k)t.texStorage2D(i.TEXTURE_2D,Z,Be,me.width,me.height);else{let ne=me.width,W=me.height;for(let Le=0;Le<Z;Le++)t.texImage2D(i.TEXTURE_2D,Le,Be,ne,W,0,Pe,Xe,null),ne>>=1,W>>=1}}else if(ze.length>0){if(k&&_e){const ne=He(ze[0]);t.texStorage2D(i.TEXTURE_2D,Z,Be,ne.width,ne.height)}for(let ne=0,W=ze.length;ne<W;ne++)Ae=ze[ne],k?se&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,Pe,Xe,Ae):t.texImage2D(i.TEXTURE_2D,ne,Be,Pe,Xe,Ae);R.generateMipmaps=!1}else if(k){if(_e){const ne=He(me);t.texStorage2D(i.TEXTURE_2D,Z,Be,ne.width,ne.height)}se&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Pe,Xe,me)}else t.texImage2D(i.TEXTURE_2D,0,Be,Pe,Xe,me);p(R)&&m(Q),Fe.__version=ee.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function K(D,R,G){if(R.image.length!==6)return;const Q=fe(D,R),de=R.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+G);const ee=n.get(de);if(de.version!==ee.__version||Q===!0){t.activeTexture(i.TEXTURE0+G);const Fe=ut.getPrimaries(ut.workingColorSpace),Se=R.colorSpace===Qi?null:ut.getPrimaries(R.colorSpace),De=R.colorSpace===Qi||Fe===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);const Oe=R.isCompressedTexture||R.image[0].isCompressedTexture,me=R.image[0]&&R.image[0].isDataTexture,Pe=[];for(let W=0;W<6;W++)!Oe&&!me?Pe[W]=v(R.image[W],!0,s.maxCubemapSize):Pe[W]=me?R.image[W].image:R.image[W],Pe[W]=tt(R,Pe[W]);const Xe=Pe[0],Be=r.convert(R.format,R.colorSpace),Ae=r.convert(R.type),ze=_(R.internalFormat,Be,Ae,R.colorSpace),k=R.isVideoTexture!==!0,_e=ee.__version===void 0||Q===!0,se=de.dataReady;let Z=M(R,Xe);ae(i.TEXTURE_CUBE_MAP,R);let ne;if(Oe){k&&_e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Z,ze,Xe.width,Xe.height);for(let W=0;W<6;W++){ne=Pe[W].mipmaps;for(let Le=0;Le<ne.length;Le++){const Ne=ne[Le];R.format!==Vn?Be!==null?k?se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,Le,0,0,Ne.width,Ne.height,Be,Ne.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,Le,ze,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,Le,0,0,Ne.width,Ne.height,Be,Ae,Ne.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,Le,ze,Ne.width,Ne.height,0,Be,Ae,Ne.data)}}}else{if(ne=R.mipmaps,k&&_e){ne.length>0&&Z++;const W=He(Pe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Z,ze,W.width,W.height)}for(let W=0;W<6;W++)if(me){k?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,Pe[W].width,Pe[W].height,Be,Ae,Pe[W].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,ze,Pe[W].width,Pe[W].height,0,Be,Ae,Pe[W].data);for(let Le=0;Le<ne.length;Le++){const nt=ne[Le].image[W].image;k?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,Le+1,0,0,nt.width,nt.height,Be,Ae,nt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,Le+1,ze,nt.width,nt.height,0,Be,Ae,nt.data)}}else{k?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,Be,Ae,Pe[W]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,ze,Be,Ae,Pe[W]);for(let Le=0;Le<ne.length;Le++){const Ne=ne[Le];k?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,Le+1,0,0,Be,Ae,Ne.image[W]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+W,Le+1,ze,Be,Ae,Ne.image[W])}}}p(R)&&m(i.TEXTURE_CUBE_MAP),ee.__version=de.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function ve(D,R,G,Q,de,ee){const Fe=r.convert(G.format,G.colorSpace),Se=r.convert(G.type),De=_(G.internalFormat,Fe,Se,G.colorSpace),Oe=n.get(R),me=n.get(G);if(me.__renderTarget=R,!Oe.__hasExternalTextures){const Pe=Math.max(1,R.width>>ee),Xe=Math.max(1,R.height>>ee);de===i.TEXTURE_3D||de===i.TEXTURE_2D_ARRAY?t.texImage3D(de,ee,De,Pe,Xe,R.depth,0,Fe,Se,null):t.texImage2D(de,ee,De,Pe,Xe,0,Fe,Se,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),ye(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,de,me.__webglTexture,0,be(R)):(de===i.TEXTURE_2D||de>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,de,me.__webglTexture,ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Me(D,R,G){if(i.bindRenderbuffer(i.RENDERBUFFER,D),R.depthBuffer){const Q=R.depthTexture,de=Q&&Q.isDepthTexture?Q.type:null,ee=y(R.stencilBuffer,de),Fe=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=be(R);ye(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se,ee,R.width,R.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se,ee,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,ee,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Fe,i.RENDERBUFFER,D)}else{const Q=R.textures;for(let de=0;de<Q.length;de++){const ee=Q[de],Fe=r.convert(ee.format,ee.colorSpace),Se=r.convert(ee.type),De=_(ee.internalFormat,Fe,Se,ee.colorSpace),Oe=be(R);G&&ye(R)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,De,R.width,R.height):ye(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Oe,De,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,De,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Te(D,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=n.get(R.depthTexture);Q.__renderTarget=R,(!Q.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),F(R.depthTexture,0);const de=Q.__webglTexture,ee=be(R);if(R.depthTexture.format===yo)ye(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,de,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,de,0);else if(R.depthTexture.format===_o)ye(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,de,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,de,0);else throw new Error("Unknown depthTexture format")}function We(D){const R=n.get(D),G=D.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==D.depthTexture){const Q=D.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),Q){const de=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,Q.removeEventListener("dispose",de)};Q.addEventListener("dispose",de),R.__depthDisposeCallback=de}R.__boundDepthTexture=Q}if(D.depthTexture&&!R.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");const Q=D.texture.mipmaps;Q&&Q.length>0?Te(R.__webglFramebuffer[0],D):Te(R.__webglFramebuffer,D)}else if(G){R.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[Q]),R.__webglDepthbuffer[Q]===void 0)R.__webglDepthbuffer[Q]=i.createRenderbuffer(),Me(R.__webglDepthbuffer[Q],D,!1);else{const de=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=R.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,ee)}}else{const Q=D.texture.mipmaps;if(Q&&Q.length>0?t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),Me(R.__webglDepthbuffer,D,!1);else{const de=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,ee)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function $e(D,R,G){const Q=n.get(D);R!==void 0&&ve(Q.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&We(D)}function U(D){const R=D.texture,G=n.get(D),Q=n.get(R);D.addEventListener("dispose",T);const de=D.textures,ee=D.isWebGLCubeRenderTarget===!0,Fe=de.length>1;if(Fe||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=R.version,o.memory.textures++),ee){G.__webglFramebuffer=[];for(let Se=0;Se<6;Se++)if(R.mipmaps&&R.mipmaps.length>0){G.__webglFramebuffer[Se]=[];for(let De=0;De<R.mipmaps.length;De++)G.__webglFramebuffer[Se][De]=i.createFramebuffer()}else G.__webglFramebuffer[Se]=i.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){G.__webglFramebuffer=[];for(let Se=0;Se<R.mipmaps.length;Se++)G.__webglFramebuffer[Se]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Fe)for(let Se=0,De=de.length;Se<De;Se++){const Oe=n.get(de[Se]);Oe.__webglTexture===void 0&&(Oe.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&ye(D)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Se=0;Se<de.length;Se++){const De=de[Se];G.__webglColorRenderbuffer[Se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[Se]);const Oe=r.convert(De.format,De.colorSpace),me=r.convert(De.type),Pe=_(De.internalFormat,Oe,me,De.colorSpace,D.isXRRenderTarget===!0),Xe=be(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe,Pe,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,G.__webglColorRenderbuffer[Se])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Me(G.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ee){t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),ae(i.TEXTURE_CUBE_MAP,R);for(let Se=0;Se<6;Se++)if(R.mipmaps&&R.mipmaps.length>0)for(let De=0;De<R.mipmaps.length;De++)ve(G.__webglFramebuffer[Se][De],D,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,De);else ve(G.__webglFramebuffer[Se],D,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0);p(R)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Fe){for(let Se=0,De=de.length;Se<De;Se++){const Oe=de[Se],me=n.get(Oe);let Pe=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Pe=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Pe,me.__webglTexture),ae(Pe,Oe),ve(G.__webglFramebuffer,D,Oe,i.COLOR_ATTACHMENT0+Se,Pe,0),p(Oe)&&m(Pe)}t.unbindTexture()}else{let Se=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Se=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Se,Q.__webglTexture),ae(Se,R),R.mipmaps&&R.mipmaps.length>0)for(let De=0;De<R.mipmaps.length;De++)ve(G.__webglFramebuffer[De],D,R,i.COLOR_ATTACHMENT0,Se,De);else ve(G.__webglFramebuffer,D,R,i.COLOR_ATTACHMENT0,Se,0);p(R)&&m(Se),t.unbindTexture()}D.depthBuffer&&We(D)}function ce(D){const R=D.textures;for(let G=0,Q=R.length;G<Q;G++){const de=R[G];if(p(de)){const ee=x(D),Fe=n.get(de).__webglTexture;t.bindTexture(ee,Fe),m(ee),t.unbindTexture()}}}const le=[],re=[];function oe(D){if(D.samples>0){if(ye(D)===!1){const R=D.textures,G=D.width,Q=D.height;let de=i.COLOR_BUFFER_BIT;const ee=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Fe=n.get(D),Se=R.length>1;if(Se)for(let Oe=0;Oe<R.length;Oe++)t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer);const De=D.texture.mipmaps;De&&De.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Oe=0;Oe<R.length;Oe++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(de|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(de|=i.STENCIL_BUFFER_BIT)),Se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Fe.__webglColorRenderbuffer[Oe]);const me=n.get(R[Oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,me,0)}i.blitFramebuffer(0,0,G,Q,0,0,G,Q,de,i.NEAREST),l===!0&&(le.length=0,re.length=0,le.push(i.COLOR_ATTACHMENT0+Oe),D.depthBuffer&&D.resolveDepthBuffer===!1&&(le.push(ee),re.push(ee),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,re)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,le))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Se)for(let Oe=0;Oe<R.length;Oe++){t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.RENDERBUFFER,Fe.__webglColorRenderbuffer[Oe]);const me=n.get(R[Oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.TEXTURE_2D,me,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const R=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function be(D){return Math.min(s.maxSamples,D.samples)}function ye(D){const R=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Ee(D){const R=o.render.frame;d.get(D)!==R&&(d.set(D,R),D.update())}function tt(D,R){const G=D.colorSpace,Q=D.format,de=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||G!==_n&&G!==Qi&&(ut.getTransfer(G)===Et?(Q!==Vn||de!==mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),R}function He(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=w,this.setTexture2D=F,this.setTexture2DArray=B,this.setTexture3D=Y,this.setTextureCube=O,this.rebindTextures=$e,this.setupRenderTarget=U,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=ye}function MM(i,e){function t(n,s=Qi){let r;const o=ut.getTransfer(s);if(n===mi)return i.UNSIGNED_BYTE;if(n===Iu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Du)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Sf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===_f)return i.BYTE;if(n===Mf)return i.SHORT;if(n===xo)return i.UNSIGNED_SHORT;if(n===Lu)return i.INT;if(n===Is)return i.UNSIGNED_INT;if(n===ei)return i.FLOAT;if(n===Io)return i.HALF_FLOAT;if(n===wf)return i.ALPHA;if(n===Ef)return i.RGB;if(n===Vn)return i.RGBA;if(n===yo)return i.DEPTH_COMPONENT;if(n===_o)return i.DEPTH_STENCIL;if(n===Nu)return i.RED;if(n===Uu)return i.RED_INTEGER;if(n===Tf)return i.RG;if(n===Fu)return i.RG_INTEGER;if(n===Ou)return i.RGBA_INTEGER;if(n===Ta||n===Aa||n===Ra||n===Ca)if(o===Et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wc||n===Ec||n===Tc||n===Ac)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ec)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Tc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ac)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Rc||n===Cc||n===Pc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Rc||n===Cc)return o===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Pc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Lc||n===Ic||n===Dc||n===Nc||n===Uc||n===Fc||n===Oc||n===Bc||n===kc||n===zc||n===Hc||n===Vc||n===Gc||n===Wc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Lc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ic)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Dc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Nc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Uc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Hc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qc||n===Xc||n===Yc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===qc)return o===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jc||n===Kc||n===$c||n===Zc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===jc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Kc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$c)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const bM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,SM=`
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

}`;class wM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new qf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new gi({vertexShader:bM,fragmentShader:SM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new J(new Mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class EM extends Pr{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,d=null,u=null,h=null,f=null,g=null;const v=typeof XRWebGLBinding<"u",p=new wM,m={},x=t.getContextAttributes();let _=null,y=null;const M=[],S=[],T=new ge;let L=null;const E=new tn;E.viewport=new ct;const b=new tn;b.viewport=new ct;const C=[E,b],w=new O0;let I=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let K=M[q];return K===void 0&&(K=new Ol,M[q]=K),K.getTargetRaySpace()},this.getControllerGrip=function(q){let K=M[q];return K===void 0&&(K=new Ol,M[q]=K),K.getGripSpace()},this.getHand=function(q){let K=M[q];return K===void 0&&(K=new Ol,M[q]=K),K.getHandSpace()};function F(q){const K=S.indexOf(q.inputSource);if(K===-1)return;const ve=M[K];ve!==void 0&&(ve.update(q.inputSource,q.frame,c||o),ve.dispatchEvent({type:q.type,data:q.inputSource}))}function B(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",Y);for(let q=0;q<M.length;q++){const K=S[q];K!==null&&(S[q]=null,M[q].disconnect(K))}I=null,N=null,p.reset();for(const q in m)delete m[q];e.setRenderTarget(_),f=null,h=null,u=null,s=null,y=null,xe.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",B),s.addEventListener("inputsourceschange",Y),x.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(T),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,Me=null,Te=null;x.depth&&(Te=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=x.stencil?_o:yo,Me=x.stencil?vo:Is);const We={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(We),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new Ni(h.textureWidth,h.textureHeight,{format:Vn,type:mi,depthTexture:new Wf(h.textureWidth,h.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const ve={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ve),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Ni(f.framebufferWidth,f.framebufferHeight,{format:Vn,type:mi,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),xe.setContext(s),xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Y(q){for(let K=0;K<q.removed.length;K++){const ve=q.removed[K],Me=S.indexOf(ve);Me>=0&&(S[Me]=null,M[Me].disconnect(ve))}for(let K=0;K<q.added.length;K++){const ve=q.added[K];let Me=S.indexOf(ve);if(Me===-1){for(let We=0;We<M.length;We++)if(We>=S.length){S.push(ve),Me=We;break}else if(S[We]===null){S[We]=ve,Me=We;break}if(Me===-1)break}const Te=M[Me];Te&&Te.connect(ve)}}const O=new A,j=new A;function ue(q,K,ve){O.setFromMatrixPosition(K.matrixWorld),j.setFromMatrixPosition(ve.matrixWorld);const Me=O.distanceTo(j),Te=K.projectionMatrix.elements,We=ve.projectionMatrix.elements,$e=Te[14]/(Te[10]-1),U=Te[14]/(Te[10]+1),ce=(Te[9]+1)/Te[5],le=(Te[9]-1)/Te[5],re=(Te[8]-1)/Te[0],oe=(We[8]+1)/We[0],be=$e*re,ye=$e*oe,Ee=Me/(-re+oe),tt=Ee*-re;if(K.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(tt),q.translateZ(Ee),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Te[10]===-1)q.projectionMatrix.copy(K.projectionMatrix),q.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const He=$e+Ee,D=U+Ee,R=be-tt,G=ye+(Me-tt),Q=ce*U/D*He,de=le*U/D*He;q.projectionMatrix.makePerspective(R,G,Q,de,He,D),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function ie(q,K){K===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(K.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let K=q.near,ve=q.far;p.texture!==null&&(p.depthNear>0&&(K=p.depthNear),p.depthFar>0&&(ve=p.depthFar)),w.near=b.near=E.near=K,w.far=b.far=E.far=ve,(I!==w.near||N!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),I=w.near,N=w.far),w.layers.mask=q.layers.mask|6,E.layers.mask=w.layers.mask&3,b.layers.mask=w.layers.mask&5;const Me=q.parent,Te=w.cameras;ie(w,Me);for(let We=0;We<Te.length;We++)ie(Te[We],Me);Te.length===2?ue(w,E,b):w.projectionMatrix.copy(E.projectionMatrix),ae(q,w,Me)};function ae(q,K,ve){ve===null?q.matrix.copy(K.matrixWorld):(q.matrix.copy(ve.matrixWorld),q.matrix.invert(),q.matrix.multiply(K.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(K.projectionMatrix),q.projectionMatrixInverse.copy(K.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=_r*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(q){l=q,h!==null&&(h.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(w)},this.getCameraTexture=function(q){return m[q]};let fe=null;function te(q,K){if(d=K.getViewerPose(c||o),g=K,d!==null){const ve=d.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Me=!1;ve.length!==w.cameras.length&&(w.cameras.length=0,Me=!0);for(let U=0;U<ve.length;U++){const ce=ve[U];let le=null;if(f!==null)le=f.getViewport(ce);else{const oe=u.getViewSubImage(h,ce);le=oe.viewport,U===0&&(e.setRenderTargetTextures(y,oe.colorTexture,oe.depthStencilTexture),e.setRenderTarget(y))}let re=C[U];re===void 0&&(re=new tn,re.layers.enable(U),re.viewport=new ct,C[U]=re),re.matrix.fromArray(ce.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(ce.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(le.x,le.y,le.width,le.height),U===0&&(w.matrix.copy(re.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),Me===!0&&w.cameras.push(re)}const Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const U=u.getDepthInformation(ve[0]);U&&U.isValid&&U.texture&&p.init(U,s.renderState)}if(Te&&Te.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let U=0;U<ve.length;U++){const ce=ve[U].camera;if(ce){let le=m[ce];le||(le=new qf,m[ce]=le);const re=u.getCameraImage(ce);le.sourceTexture=re}}}}for(let ve=0;ve<M.length;ve++){const Me=S[ve],Te=M[ve];Me!==null&&Te!==void 0&&Te.update(Me,K,c||o)}fe&&fe(q,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),g=null}const xe=new op;xe.setAnimationLoop(te),this.setAnimationLoop=function(q){fe=q},this.dispose=function(){}}}const bs=new In,TM=new je;function AM(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Ff(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,x,_,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),d(p,m)):m.isMeshStandardMaterial?(r(p,m),h(p,m),m.isMeshPhysicalMaterial&&f(p,m,y)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,x,_):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===xn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===xn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const x=e.get(m),_=x.envMap,y=x.envMapRotation;_&&(p.envMap.value=_,bs.copy(y),bs.x*=-1,bs.y*=-1,bs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),p.envMapRotation.value.setFromMatrix4(TM.makeRotationFromEuler(bs)),p.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,x,_){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=_*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function d(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function h(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,x){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===xn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const x=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function RM(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,_){const y=_.program;n.uniformBlockBinding(x,y)}function c(x,_){let y=s[x.id];y===void 0&&(g(x),y=d(x),s[x.id]=y,x.addEventListener("dispose",p));const M=_.program;n.updateUBOMapping(x,M);const S=e.render.frame;r[x.id]!==S&&(h(x),r[x.id]=S)}function d(x){const _=u();x.__bindingPointIndex=_;const y=i.createBuffer(),M=x.__size,S=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,M,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,y),y}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(x){const _=s[x.id],y=x.uniforms,M=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let S=0,T=y.length;S<T;S++){const L=Array.isArray(y[S])?y[S]:[y[S]];for(let E=0,b=L.length;E<b;E++){const C=L[E];if(f(C,S,E,M)===!0){const w=C.__offset,I=Array.isArray(C.value)?C.value:[C.value];let N=0;for(let F=0;F<I.length;F++){const B=I[F],Y=v(B);typeof B=="number"||typeof B=="boolean"?(C.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,w+N,C.__data)):B.isMatrix3?(C.__data[0]=B.elements[0],C.__data[1]=B.elements[1],C.__data[2]=B.elements[2],C.__data[3]=0,C.__data[4]=B.elements[3],C.__data[5]=B.elements[4],C.__data[6]=B.elements[5],C.__data[7]=0,C.__data[8]=B.elements[6],C.__data[9]=B.elements[7],C.__data[10]=B.elements[8],C.__data[11]=0):(B.toArray(C.__data,N),N+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,w,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,_,y,M){const S=x.value,T=_+"_"+y;if(M[T]===void 0)return typeof S=="number"||typeof S=="boolean"?M[T]=S:M[T]=S.clone(),!0;{const L=M[T];if(typeof S=="number"||typeof S=="boolean"){if(L!==S)return M[T]=S,!0}else if(L.equals(S)===!1)return L.copy(S),!0}return!1}function g(x){const _=x.uniforms;let y=0;const M=16;for(let T=0,L=_.length;T<L;T++){const E=Array.isArray(_[T])?_[T]:[_[T]];for(let b=0,C=E.length;b<C;b++){const w=E[b],I=Array.isArray(w.value)?w.value:[w.value];for(let N=0,F=I.length;N<F;N++){const B=I[N],Y=v(B),O=y%M,j=O%Y.boundary,ue=O+j;y+=j,ue!==0&&M-ue<Y.storage&&(y+=M-ue),w.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),w.__offset=y,y+=Y.storage}}}const S=y%M;return S>0&&(y+=M-S),x.__size=y,x.__cache={},this}function v(x){const _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function p(x){const _=x.target;_.removeEventListener("dispose",p);const y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(const x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}class CM{constructor(e={}){const{canvas:t=sg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),v=new Int32Array(4);let p=null,m=null;const x=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=is,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let M=!1;this._outputColorSpace=Dt;let S=0,T=0,L=null,E=-1,b=null;const C=new ct,w=new ct;let I=null;const N=new Ie(0);let F=0,B=t.width,Y=t.height,O=1,j=null,ue=null;const ie=new ct(0,0,B,Y),ae=new ct(0,0,B,Y);let fe=!1;const te=new Vu;let xe=!1,q=!1;const K=new je,ve=new A,Me=new ct,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let We=!1;function $e(){return L===null?O:1}let U=n;function ce(P,V){return t.getContext(P,V)}try{const P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Pu}`),t.addEventListener("webglcontextlost",se,!1),t.addEventListener("webglcontextrestored",Z,!1),t.addEventListener("webglcontextcreationerror",ne,!1),U===null){const V="webgl2";if(U=ce(V,P),U===null)throw ce(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let le,re,oe,be,ye,Ee,tt,He,D,R,G,Q,de,ee,Fe,Se,De,Oe,me,Pe,Xe,Be,Ae,ze;function k(){le=new ky(U),le.init(),Be=new MM(U,le),re=new Iy(U,le,e,Be),oe=new yM(U,le),re.reversedDepthBuffer&&h&&oe.buffers.depth.setReversed(!0),be=new Vy(U),ye=new oM,Ee=new _M(U,le,oe,ye,re,Be,be),tt=new Ny(y),He=new By(y),D=new j0(U),Ae=new Py(U,D),R=new zy(U,D,be,Ae),G=new Wy(U,R,D,be),me=new Gy(U,re,Ee),Se=new Dy(ye),Q=new rM(y,tt,He,le,re,Ae,Se),de=new AM(y,ye),ee=new lM,Fe=new pM(le),Oe=new Cy(y,tt,He,oe,G,f,l),De=new xM(y,G,re),ze=new RM(U,be,re,oe),Pe=new Ly(U,le,be),Xe=new Hy(U,le,be),be.programs=Q.programs,y.capabilities=re,y.extensions=le,y.properties=ye,y.renderLists=ee,y.shadowMap=De,y.state=oe,y.info=be}k();const _e=new EM(y,U);this.xr=_e,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const P=le.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=le.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(P){P!==void 0&&(O=P,this.setSize(B,Y,!1))},this.getSize=function(P){return P.set(B,Y)},this.setSize=function(P,V,$=!0){if(_e.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=P,Y=V,t.width=Math.floor(P*O),t.height=Math.floor(V*O),$===!0&&(t.style.width=P+"px",t.style.height=V+"px"),this.setViewport(0,0,P,V)},this.getDrawingBufferSize=function(P){return P.set(B*O,Y*O).floor()},this.setDrawingBufferSize=function(P,V,$){B=P,Y=V,O=$,t.width=Math.floor(P*$),t.height=Math.floor(V*$),this.setViewport(0,0,P,V)},this.getCurrentViewport=function(P){return P.copy(C)},this.getViewport=function(P){return P.copy(ie)},this.setViewport=function(P,V,$,z){P.isVector4?ie.set(P.x,P.y,P.z,P.w):ie.set(P,V,$,z),oe.viewport(C.copy(ie).multiplyScalar(O).round())},this.getScissor=function(P){return P.copy(ae)},this.setScissor=function(P,V,$,z){P.isVector4?ae.set(P.x,P.y,P.z,P.w):ae.set(P,V,$,z),oe.scissor(w.copy(ae).multiplyScalar(O).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(P){oe.setScissorTest(fe=P)},this.setOpaqueSort=function(P){j=P},this.setTransparentSort=function(P){ue=P},this.getClearColor=function(P){return P.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(P=!0,V=!0,$=!0){let z=0;if(P){let H=!1;if(L!==null){const pe=L.texture.format;H=pe===Ou||pe===Fu||pe===Uu}if(H){const pe=L.texture.type,Re=pe===mi||pe===Is||pe===xo||pe===vo||pe===Iu||pe===Du,ke=Oe.getClearColor(),Ue=Oe.getClearAlpha(),Ze=ke.r,Qe=ke.g,qe=ke.b;Re?(g[0]=Ze,g[1]=Qe,g[2]=qe,g[3]=Ue,U.clearBufferuiv(U.COLOR,0,g)):(v[0]=Ze,v[1]=Qe,v[2]=qe,v[3]=Ue,U.clearBufferiv(U.COLOR,0,v))}else z|=U.COLOR_BUFFER_BIT}V&&(z|=U.DEPTH_BUFFER_BIT),$&&(z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",se,!1),t.removeEventListener("webglcontextrestored",Z,!1),t.removeEventListener("webglcontextcreationerror",ne,!1),Oe.dispose(),ee.dispose(),Fe.dispose(),ye.dispose(),tt.dispose(),He.dispose(),G.dispose(),Ae.dispose(),ze.dispose(),Q.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",kt),_e.removeEventListener("sessionend",Kt),dn.stop()};function se(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Z(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const P=be.autoReset,V=De.enabled,$=De.autoUpdate,z=De.needsUpdate,H=De.type;k(),be.autoReset=P,De.enabled=V,De.autoUpdate=$,De.needsUpdate=z,De.type=H}function ne(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function W(P){const V=P.target;V.removeEventListener("dispose",W),Le(V)}function Le(P){Ne(P),ye.remove(P)}function Ne(P){const V=ye.get(P).programs;V!==void 0&&(V.forEach(function($){Q.releaseProgram($)}),P.isShaderMaterial&&Q.releaseShaderCache(P))}this.renderBufferDirect=function(P,V,$,z,H,pe){V===null&&(V=Te);const Re=H.isMesh&&H.matrixWorld.determinant()<0,ke=kr(P,V,$,z,H);oe.setMaterial(z,Re);let Ue=$.index,Ze=1;if(z.wireframe===!0){if(Ue=R.getWireframeAttribute($),Ue===void 0)return;Ze=2}const Qe=$.drawRange,qe=$.attributes.position;let at=Qe.start*Ze,wt=(Qe.start+Qe.count)*Ze;pe!==null&&(at=Math.max(at,pe.start*Ze),wt=Math.min(wt,(pe.start+pe.count)*Ze)),Ue!==null?(at=Math.max(at,0),wt=Math.min(wt,Ue.count)):qe!=null&&(at=Math.max(at,0),wt=Math.min(wt,qe.count));const Ot=wt-at;if(Ot<0||Ot===1/0)return;Ae.setup(H,z,ke,$,Ue);let It,Rt=Pe;if(Ue!==null&&(It=D.get(Ue),Rt=Xe,Rt.setIndex(It)),H.isMesh)z.wireframe===!0?(oe.setLineWidth(z.wireframeLinewidth*$e()),Rt.setMode(U.LINES)):Rt.setMode(U.TRIANGLES);else if(H.isLine){let Ye=z.linewidth;Ye===void 0&&(Ye=1),oe.setLineWidth(Ye*$e()),H.isLineSegments?Rt.setMode(U.LINES):H.isLineLoop?Rt.setMode(U.LINE_LOOP):Rt.setMode(U.LINE_STRIP)}else H.isPoints?Rt.setMode(U.POINTS):H.isSprite&&Rt.setMode(U.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)wo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Rt.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(le.get("WEBGL_multi_draw"))Rt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Ye=H._multiDrawStarts,Nt=H._multiDrawCounts,mt=H._multiDrawCount,Tn=Ue?D.get(Ue).bytesPerElement:1,Os=ye.get(z).currentProgram.getUniforms();for(let An=0;An<mt;An++)Os.setValue(U,"_gl_DrawID",An),Rt.render(Ye[An]/Tn,Nt[An])}else if(H.isInstancedMesh)Rt.renderInstances(at,Ot,H.count);else if($.isInstancedBufferGeometry){const Ye=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Nt=Math.min($.instanceCount,Ye);Rt.renderInstances(at,Ot,Nt)}else Rt.render(at,Ot)};function nt(P,V,$){P.transparent===!0&&P.side===Bt&&P.forceSinglePass===!1?(P.side=xn,P.needsUpdate=!0,ms(P,V,$),P.side=fi,P.needsUpdate=!0,ms(P,V,$),P.side=Bt):ms(P,V,$)}this.compile=function(P,V,$=null){$===null&&($=P),m=Fe.get($),m.init(V),_.push(m),$.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),P!==$&&P.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),m.setupLights();const z=new Set;return P.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const pe=H.material;if(pe)if(Array.isArray(pe))for(let Re=0;Re<pe.length;Re++){const ke=pe[Re];nt(ke,$,H),z.add(ke)}else nt(pe,$,H),z.add(pe)}),m=_.pop(),z},this.compileAsync=function(P,V,$=null){const z=this.compile(P,V,$);return new Promise(H=>{function pe(){if(z.forEach(function(Re){ye.get(Re).currentProgram.isReady()&&z.delete(Re)}),z.size===0){H(P);return}setTimeout(pe,10)}le.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Ke=null;function Gt(P){Ke&&Ke(P)}function kt(){dn.stop()}function Kt(){dn.start()}const dn=new op;dn.setAnimationLoop(Gt),typeof self<"u"&&dn.setContext(self),this.setAnimationLoop=function(P){Ke=P,_e.setAnimationLoop(P),P===null?dn.stop():dn.start()},_e.addEventListener("sessionstart",kt),_e.addEventListener("sessionend",Kt),this.render=function(P,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(V),V=_e.getCamera()),P.isScene===!0&&P.onBeforeRender(y,P,V,L),m=Fe.get(P,_.length),m.init(V),_.push(m),K.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),te.setFromProjectionMatrix(K,di,V.reversedDepth),q=this.localClippingEnabled,xe=Se.init(this.clippingPlanes,q),p=ee.get(P,x.length),p.init(),x.push(p),_e.enabled===!0&&_e.isPresenting===!0){const pe=y.xr.getDepthSensingMesh();pe!==null&&Fs(pe,V,-1/0,y.sortObjects)}Fs(P,V,0,y.sortObjects),p.finish(),y.sortObjects===!0&&p.sort(j,ue),We=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,We&&Oe.addToRenderList(p,P),this.info.render.frame++,xe===!0&&Se.beginShadows();const $=m.state.shadowsArray;De.render($,P,V),xe===!0&&Se.endShadows(),this.info.autoReset===!0&&this.info.reset();const z=p.opaque,H=p.transmissive;if(m.setupLights(),V.isArrayCamera){const pe=V.cameras;if(H.length>0)for(let Re=0,ke=pe.length;Re<ke;Re++){const Ue=pe[Re];hs(z,H,P,Ue)}We&&Oe.render(P);for(let Re=0,ke=pe.length;Re<ke;Re++){const Ue=pe[Re];bn(p,P,Ue,Ue.viewport)}}else H.length>0&&hs(z,H,P,V),We&&Oe.render(P),bn(p,P,V);L!==null&&T===0&&(Ee.updateMultisampleRenderTarget(L),Ee.updateRenderTargetMipmap(L)),P.isScene===!0&&P.onAfterRender(y,P,V),Ae.resetDefaultState(),E=-1,b=null,_.pop(),_.length>0?(m=_[_.length-1],xe===!0&&Se.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,x.pop(),x.length>0?p=x[x.length-1]:p=null};function Fs(P,V,$,z){if(P.visible===!1)return;if(P.layers.test(V.layers)){if(P.isGroup)$=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(V);else if(P.isLight)m.pushLight(P),P.castShadow&&m.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||te.intersectsSprite(P)){z&&Me.setFromMatrixPosition(P.matrixWorld).applyMatrix4(K);const Re=G.update(P),ke=P.material;ke.visible&&p.push(P,Re,ke,$,Me.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||te.intersectsObject(P))){const Re=G.update(P),ke=P.material;if(z&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Me.copy(P.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),Me.copy(Re.boundingSphere.center)),Me.applyMatrix4(P.matrixWorld).applyMatrix4(K)),Array.isArray(ke)){const Ue=Re.groups;for(let Ze=0,Qe=Ue.length;Ze<Qe;Ze++){const qe=Ue[Ze],at=ke[qe.materialIndex];at&&at.visible&&p.push(P,Re,at,$,Me.z,qe)}}else ke.visible&&p.push(P,Re,ke,$,Me.z,null)}}const pe=P.children;for(let Re=0,ke=pe.length;Re<ke;Re++)Fs(pe[Re],V,$,z)}function bn(P,V,$,z){const H=P.opaque,pe=P.transmissive,Re=P.transparent;m.setupLightsView($),xe===!0&&Se.setGlobalState(y.clippingPlanes,$),z&&oe.viewport(C.copy(z)),H.length>0&&fs(H,V,$),pe.length>0&&fs(pe,V,$),Re.length>0&&fs(Re,V,$),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function hs(P,V,$,z){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[z.id]===void 0&&(m.state.transmissionRenderTarget[z.id]=new Ni(1,1,{generateMipmaps:!0,type:le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float")?Io:mi,minFilter:ui,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ut.workingColorSpace}));const pe=m.state.transmissionRenderTarget[z.id],Re=z.viewport||C;pe.setSize(Re.z*y.transmissionResolutionScale,Re.w*y.transmissionResolutionScale);const ke=y.getRenderTarget(),Ue=y.getActiveCubeFace(),Ze=y.getActiveMipmapLevel();y.setRenderTarget(pe),y.getClearColor(N),F=y.getClearAlpha(),F<1&&y.setClearColor(16777215,.5),y.clear(),We&&Oe.render($);const Qe=y.toneMapping;y.toneMapping=is;const qe=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),m.setupLightsView(z),xe===!0&&Se.setGlobalState(y.clippingPlanes,z),fs(P,$,z),Ee.updateMultisampleRenderTarget(pe),Ee.updateRenderTargetMipmap(pe),le.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let wt=0,Ot=V.length;wt<Ot;wt++){const It=V[wt],Rt=It.object,Ye=It.geometry,Nt=It.material,mt=It.group;if(Nt.side===Bt&&Rt.layers.test(z.layers)){const Tn=Nt.side;Nt.side=xn,Nt.needsUpdate=!0,ps(Rt,$,z,Ye,Nt,mt),Nt.side=Tn,Nt.needsUpdate=!0,at=!0}}at===!0&&(Ee.updateMultisampleRenderTarget(pe),Ee.updateRenderTargetMipmap(pe))}y.setRenderTarget(ke,Ue,Ze),y.setClearColor(N,F),qe!==void 0&&(z.viewport=qe),y.toneMapping=Qe}function fs(P,V,$){const z=V.isScene===!0?V.overrideMaterial:null;for(let H=0,pe=P.length;H<pe;H++){const Re=P[H],ke=Re.object,Ue=Re.geometry,Ze=Re.group;let Qe=Re.material;Qe.allowOverride===!0&&z!==null&&(Qe=z),ke.layers.test($.layers)&&ps(ke,V,$,Ue,Qe,Ze)}}function ps(P,V,$,z,H,pe){P.onBeforeRender(y,V,$,z,H,pe),P.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),H.onBeforeRender(y,V,$,z,P,pe),H.transparent===!0&&H.side===Bt&&H.forceSinglePass===!1?(H.side=xn,H.needsUpdate=!0,y.renderBufferDirect($,V,z,H,P,pe),H.side=fi,H.needsUpdate=!0,y.renderBufferDirect($,V,z,H,P,pe),H.side=Bt):y.renderBufferDirect($,V,z,H,P,pe),P.onAfterRender(y,V,$,z,H,pe)}function ms(P,V,$){V.isScene!==!0&&(V=Te);const z=ye.get(P),H=m.state.lights,pe=m.state.shadowsArray,Re=H.state.version,ke=Q.getParameters(P,H.state,pe,V,$),Ue=Q.getProgramCacheKey(ke);let Ze=z.programs;z.environment=P.isMeshStandardMaterial?V.environment:null,z.fog=V.fog,z.envMap=(P.isMeshStandardMaterial?He:tt).get(P.envMap||z.environment),z.envMapRotation=z.environment!==null&&P.envMap===null?V.environmentRotation:P.envMapRotation,Ze===void 0&&(P.addEventListener("dispose",W),Ze=new Map,z.programs=Ze);let Qe=Ze.get(Ue);if(Qe!==void 0){if(z.currentProgram===Qe&&z.lightsStateVersion===Re)return Go(P,ke),Qe}else ke.uniforms=Q.getUniforms(P),P.onBeforeCompile(ke,y),Qe=Q.acquireProgram(ke,Ue),Ze.set(Ue,Qe),z.uniforms=ke.uniforms;const qe=z.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(qe.clippingPlanes=Se.uniform),Go(P,ke),z.needsLights=oi(P),z.lightsStateVersion=Re,z.needsLights&&(qe.ambientLightColor.value=H.state.ambient,qe.lightProbe.value=H.state.probe,qe.directionalLights.value=H.state.directional,qe.directionalLightShadows.value=H.state.directionalShadow,qe.spotLights.value=H.state.spot,qe.spotLightShadows.value=H.state.spotShadow,qe.rectAreaLights.value=H.state.rectArea,qe.ltc_1.value=H.state.rectAreaLTC1,qe.ltc_2.value=H.state.rectAreaLTC2,qe.pointLights.value=H.state.point,qe.pointLightShadows.value=H.state.pointShadow,qe.hemisphereLights.value=H.state.hemi,qe.directionalShadowMap.value=H.state.directionalShadowMap,qe.directionalShadowMatrix.value=H.state.directionalShadowMatrix,qe.spotShadowMap.value=H.state.spotShadowMap,qe.spotLightMatrix.value=H.state.spotLightMatrix,qe.spotLightMap.value=H.state.spotLightMap,qe.pointShadowMap.value=H.state.pointShadowMap,qe.pointShadowMatrix.value=H.state.pointShadowMatrix),z.currentProgram=Qe,z.uniformsList=null,Qe}function Vo(P){if(P.uniformsList===null){const V=P.currentProgram.getUniforms();P.uniformsList=Pa.seqWithValue(V.seq,P.uniforms)}return P.uniformsList}function Go(P,V){const $=ye.get(P);$.outputColorSpace=V.outputColorSpace,$.batching=V.batching,$.batchingColor=V.batchingColor,$.instancing=V.instancing,$.instancingColor=V.instancingColor,$.instancingMorph=V.instancingMorph,$.skinning=V.skinning,$.morphTargets=V.morphTargets,$.morphNormals=V.morphNormals,$.morphColors=V.morphColors,$.morphTargetsCount=V.morphTargetsCount,$.numClippingPlanes=V.numClippingPlanes,$.numIntersection=V.numClipIntersection,$.vertexAlphas=V.vertexAlphas,$.vertexTangents=V.vertexTangents,$.toneMapping=V.toneMapping}function kr(P,V,$,z,H){V.isScene!==!0&&(V=Te),Ee.resetTextureUnits();const pe=V.fog,Re=z.isMeshStandardMaterial?V.environment:null,ke=L===null?y.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:_n,Ue=(z.isMeshStandardMaterial?He:tt).get(z.envMap||Re),Ze=z.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Qe=!!$.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),qe=!!$.morphAttributes.position,at=!!$.morphAttributes.normal,wt=!!$.morphAttributes.color;let Ot=is;z.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Ot=y.toneMapping);const It=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Rt=It!==void 0?It.length:0,Ye=ye.get(z),Nt=m.state.lights;if(xe===!0&&(q===!0||P!==b)){const hn=P===b&&z.id===E;Se.setState(z,P,hn)}let mt=!1;z.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==Nt.state.version||Ye.outputColorSpace!==ke||H.isBatchedMesh&&Ye.batching===!1||!H.isBatchedMesh&&Ye.batching===!0||H.isBatchedMesh&&Ye.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ye.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ye.instancing===!1||!H.isInstancedMesh&&Ye.instancing===!0||H.isSkinnedMesh&&Ye.skinning===!1||!H.isSkinnedMesh&&Ye.skinning===!0||H.isInstancedMesh&&Ye.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ye.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ye.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ye.instancingMorph===!1&&H.morphTexture!==null||Ye.envMap!==Ue||z.fog===!0&&Ye.fog!==pe||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==Se.numPlanes||Ye.numIntersection!==Se.numIntersection)||Ye.vertexAlphas!==Ze||Ye.vertexTangents!==Qe||Ye.morphTargets!==qe||Ye.morphNormals!==at||Ye.morphColors!==wt||Ye.toneMapping!==Ot||Ye.morphTargetsCount!==Rt)&&(mt=!0):(mt=!0,Ye.__version=z.version);let Tn=Ye.currentProgram;mt===!0&&(Tn=ms(z,V,H));let Os=!1,An=!1,zr=!1;const Ut=Tn.getUniforms(),Fn=Ye.uniforms;if(oe.useProgram(Tn.program)&&(Os=!0,An=!0,zr=!0),z.id!==E&&(E=z.id,An=!0),Os||b!==P){oe.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Ut.setValue(U,"projectionMatrix",P.projectionMatrix),Ut.setValue(U,"viewMatrix",P.matrixWorldInverse);const Sn=Ut.map.cameraPosition;Sn!==void 0&&Sn.setValue(U,ve.setFromMatrixPosition(P.matrixWorld)),re.logarithmicDepthBuffer&&Ut.setValue(U,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&Ut.setValue(U,"isOrthographic",P.isOrthographicCamera===!0),b!==P&&(b=P,An=!0,zr=!0)}if(H.isSkinnedMesh){Ut.setOptional(U,H,"bindMatrix"),Ut.setOptional(U,H,"bindMatrixInverse");const hn=H.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),Ut.setValue(U,"boneTexture",hn.boneTexture,Ee))}H.isBatchedMesh&&(Ut.setOptional(U,H,"batchingTexture"),Ut.setValue(U,"batchingTexture",H._matricesTexture,Ee),Ut.setOptional(U,H,"batchingIdTexture"),Ut.setValue(U,"batchingIdTexture",H._indirectTexture,Ee),Ut.setOptional(U,H,"batchingColorTexture"),H._colorsTexture!==null&&Ut.setValue(U,"batchingColorTexture",H._colorsTexture,Ee));const On=$.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&me.update(H,$,Tn),(An||Ye.receiveShadow!==H.receiveShadow)&&(Ye.receiveShadow=H.receiveShadow,Ut.setValue(U,"receiveShadow",H.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(Fn.envMap.value=Ue,Fn.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&V.environment!==null&&(Fn.envMapIntensity.value=V.environmentIntensity),An&&(Ut.setValue(U,"toneMappingExposure",y.toneMappingExposure),Ye.needsLights&&Wo(Fn,zr),pe&&z.fog===!0&&de.refreshFogUniforms(Fn,pe),de.refreshMaterialUniforms(Fn,z,O,Y,m.state.transmissionRenderTarget[P.id]),Pa.upload(U,Vo(Ye),Fn,Ee)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Pa.upload(U,Vo(Ye),Fn,Ee),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&Ut.setValue(U,"center",H.center),Ut.setValue(U,"modelViewMatrix",H.modelViewMatrix),Ut.setValue(U,"normalMatrix",H.normalMatrix),Ut.setValue(U,"modelMatrix",H.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){const hn=z.uniformsGroups;for(let Sn=0,ml=hn.length;Sn<ml;Sn++){const gs=hn[Sn];ze.update(gs,Tn),ze.bind(gs,Tn)}}return Tn}function Wo(P,V){P.ambientLightColor.needsUpdate=V,P.lightProbe.needsUpdate=V,P.directionalLights.needsUpdate=V,P.directionalLightShadows.needsUpdate=V,P.pointLights.needsUpdate=V,P.pointLightShadows.needsUpdate=V,P.spotLights.needsUpdate=V,P.spotLightShadows.needsUpdate=V,P.rectAreaLights.needsUpdate=V,P.hemisphereLights.needsUpdate=V}function oi(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(P,V,$){const z=ye.get(P);z.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),ye.get(P.texture).__webglTexture=V,ye.get(P.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:$,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,V){const $=ye.get(P);$.__webglFramebuffer=V,$.__useDefaultFramebuffer=V===void 0};const hl=U.createFramebuffer();this.setRenderTarget=function(P,V=0,$=0){L=P,S=V,T=$;let z=!0,H=null,pe=!1,Re=!1;if(P){const Ue=ye.get(P);if(Ue.__useDefaultFramebuffer!==void 0)oe.bindFramebuffer(U.FRAMEBUFFER,null),z=!1;else if(Ue.__webglFramebuffer===void 0)Ee.setupRenderTarget(P);else if(Ue.__hasExternalTextures)Ee.rebindTextures(P,ye.get(P.texture).__webglTexture,ye.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const qe=P.depthTexture;if(Ue.__boundDepthTexture!==qe){if(qe!==null&&ye.has(qe)&&(P.width!==qe.image.width||P.height!==qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ee.setupDepthRenderbuffer(P)}}const Ze=P.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Re=!0);const Qe=ye.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Qe[V])?H=Qe[V][$]:H=Qe[V],pe=!0):P.samples>0&&Ee.useMultisampledRTT(P)===!1?H=ye.get(P).__webglMultisampledFramebuffer:Array.isArray(Qe)?H=Qe[$]:H=Qe,C.copy(P.viewport),w.copy(P.scissor),I=P.scissorTest}else C.copy(ie).multiplyScalar(O).floor(),w.copy(ae).multiplyScalar(O).floor(),I=fe;if($!==0&&(H=hl),oe.bindFramebuffer(U.FRAMEBUFFER,H)&&z&&oe.drawBuffers(P,H),oe.viewport(C),oe.scissor(w),oe.setScissorTest(I),pe){const Ue=ye.get(P.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ue.__webglTexture,$)}else if(Re){const Ue=V;for(let Ze=0;Ze<P.textures.length;Ze++){const Qe=ye.get(P.textures[Ze]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ze,Qe.__webglTexture,$,Ue)}}else if(P!==null&&$!==0){const Ue=ye.get(P.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ue.__webglTexture,$)}E=-1},this.readRenderTargetPixels=function(P,V,$,z,H,pe,Re,ke=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=ye.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Re!==void 0&&(Ue=Ue[Re]),Ue){oe.bindFramebuffer(U.FRAMEBUFFER,Ue);try{const Ze=P.textures[ke],Qe=Ze.format,qe=Ze.type;if(!re.textureFormatReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!re.textureTypeReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=P.width-z&&$>=0&&$<=P.height-H&&(P.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ke),U.readPixels(V,$,z,H,Be.convert(Qe),Be.convert(qe),pe))}finally{const Ze=L!==null?ye.get(L).__webglFramebuffer:null;oe.bindFramebuffer(U.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(P,V,$,z,H,pe,Re,ke=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=ye.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Re!==void 0&&(Ue=Ue[Re]),Ue)if(V>=0&&V<=P.width-z&&$>=0&&$<=P.height-H){oe.bindFramebuffer(U.FRAMEBUFFER,Ue);const Ze=P.textures[ke],Qe=Ze.format,qe=Ze.type;if(!re.textureFormatReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!re.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const at=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,at),U.bufferData(U.PIXEL_PACK_BUFFER,pe.byteLength,U.STREAM_READ),P.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ke),U.readPixels(V,$,z,H,Be.convert(Qe),Be.convert(qe),0);const wt=L!==null?ye.get(L).__webglFramebuffer:null;oe.bindFramebuffer(U.FRAMEBUFFER,wt);const Ot=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await rg(U,Ot,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,at),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,pe),U.deleteBuffer(at),U.deleteSync(Ot),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,V=null,$=0){const z=Math.pow(2,-$),H=Math.floor(P.image.width*z),pe=Math.floor(P.image.height*z),Re=V!==null?V.x:0,ke=V!==null?V.y:0;Ee.setTexture2D(P,0),U.copyTexSubImage2D(U.TEXTURE_2D,$,0,0,Re,ke,H,pe),oe.unbindTexture()};const fl=U.createFramebuffer(),pl=U.createFramebuffer();this.copyTextureToTexture=function(P,V,$=null,z=null,H=0,pe=null){pe===null&&(H!==0?(wo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pe=H,H=0):pe=0);let Re,ke,Ue,Ze,Qe,qe,at,wt,Ot;const It=P.isCompressedTexture?P.mipmaps[pe]:P.image;if($!==null)Re=$.max.x-$.min.x,ke=$.max.y-$.min.y,Ue=$.isBox3?$.max.z-$.min.z:1,Ze=$.min.x,Qe=$.min.y,qe=$.isBox3?$.min.z:0;else{const On=Math.pow(2,-H);Re=Math.floor(It.width*On),ke=Math.floor(It.height*On),P.isDataArrayTexture?Ue=It.depth:P.isData3DTexture?Ue=Math.floor(It.depth*On):Ue=1,Ze=0,Qe=0,qe=0}z!==null?(at=z.x,wt=z.y,Ot=z.z):(at=0,wt=0,Ot=0);const Rt=Be.convert(V.format),Ye=Be.convert(V.type);let Nt;V.isData3DTexture?(Ee.setTexture3D(V,0),Nt=U.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Ee.setTexture2DArray(V,0),Nt=U.TEXTURE_2D_ARRAY):(Ee.setTexture2D(V,0),Nt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,V.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,V.unpackAlignment);const mt=U.getParameter(U.UNPACK_ROW_LENGTH),Tn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Os=U.getParameter(U.UNPACK_SKIP_PIXELS),An=U.getParameter(U.UNPACK_SKIP_ROWS),zr=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,It.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,It.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ze),U.pixelStorei(U.UNPACK_SKIP_ROWS,Qe),U.pixelStorei(U.UNPACK_SKIP_IMAGES,qe);const Ut=P.isDataArrayTexture||P.isData3DTexture,Fn=V.isDataArrayTexture||V.isData3DTexture;if(P.isDepthTexture){const On=ye.get(P),hn=ye.get(V),Sn=ye.get(On.__renderTarget),ml=ye.get(hn.__renderTarget);oe.bindFramebuffer(U.READ_FRAMEBUFFER,Sn.__webglFramebuffer),oe.bindFramebuffer(U.DRAW_FRAMEBUFFER,ml.__webglFramebuffer);for(let gs=0;gs<Ue;gs++)Ut&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ye.get(P).__webglTexture,H,qe+gs),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ye.get(V).__webglTexture,pe,Ot+gs)),U.blitFramebuffer(Ze,Qe,Re,ke,at,wt,Re,ke,U.DEPTH_BUFFER_BIT,U.NEAREST);oe.bindFramebuffer(U.READ_FRAMEBUFFER,null),oe.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(H!==0||P.isRenderTargetTexture||ye.has(P)){const On=ye.get(P),hn=ye.get(V);oe.bindFramebuffer(U.READ_FRAMEBUFFER,fl),oe.bindFramebuffer(U.DRAW_FRAMEBUFFER,pl);for(let Sn=0;Sn<Ue;Sn++)Ut?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,On.__webglTexture,H,qe+Sn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,On.__webglTexture,H),Fn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,hn.__webglTexture,pe,Ot+Sn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,hn.__webglTexture,pe),H!==0?U.blitFramebuffer(Ze,Qe,Re,ke,at,wt,Re,ke,U.COLOR_BUFFER_BIT,U.NEAREST):Fn?U.copyTexSubImage3D(Nt,pe,at,wt,Ot+Sn,Ze,Qe,Re,ke):U.copyTexSubImage2D(Nt,pe,at,wt,Ze,Qe,Re,ke);oe.bindFramebuffer(U.READ_FRAMEBUFFER,null),oe.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Fn?P.isDataTexture||P.isData3DTexture?U.texSubImage3D(Nt,pe,at,wt,Ot,Re,ke,Ue,Rt,Ye,It.data):V.isCompressedArrayTexture?U.compressedTexSubImage3D(Nt,pe,at,wt,Ot,Re,ke,Ue,Rt,It.data):U.texSubImage3D(Nt,pe,at,wt,Ot,Re,ke,Ue,Rt,Ye,It):P.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,pe,at,wt,Re,ke,Rt,Ye,It.data):P.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,pe,at,wt,It.width,It.height,Rt,It.data):U.texSubImage2D(U.TEXTURE_2D,pe,at,wt,Re,ke,Rt,Ye,It);U.pixelStorei(U.UNPACK_ROW_LENGTH,mt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Tn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Os),U.pixelStorei(U.UNPACK_SKIP_ROWS,An),U.pixelStorei(U.UNPACK_SKIP_IMAGES,zr),pe===0&&V.generateMipmaps&&U.generateMipmap(Nt),oe.unbindTexture()},this.initRenderTarget=function(P){ye.get(P).__webglFramebuffer===void 0&&Ee.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Ee.setTextureCube(P,0):P.isData3DTexture?Ee.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Ee.setTexture2DArray(P,0):Ee.setTexture2D(P,0),oe.unbindTexture()},this.resetState=function(){S=0,T=0,L=null,oe.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}}function kh(){const i=new Ve;i.name="visible-silver-carp-cargo";const e=new we({color:"#c5cfc8",metalness:.8,roughness:.3}),t=new sn({color:"#e2ddba"}),n=new J(new ft(.027,20,14),new we({color:"#f4a139",roughness:.3,emissive:"#a54b0c",emissiveIntensity:.2}));n.scale.set(1,1.7,1),n.rotation.z=Math.PI/2,n.position.x=-.065,i.add(n);const s=new J(new pt(.004,.004,.045,10),new At({color:"#c5ff69"}));s.rotation.z=Math.PI/2,s.position.x=-.12,i.add(s);const r=new J(new pt(.025,.025,.055,24),new we({color:"#ed6f89",roughness:1}));r.rotation.z=Math.PI/2,r.position.x=.015,i.add(r);const o=new Qt(new Je().setFromPoints([new A(-.015,0,-.05),new A(.05,.005,0),new A(-.015,0,.05)]),new sn({color:"#c4cec9"}));i.add(o);for(const l of[-.05,0,.05]){i.add(new Qt(new Je().setFromPoints([new A(.015,.005,l),new A(.08,.005,l),new A(.092,.005,l+.008)]),t));const c=new J(new St(.011,.0016,6,20,Math.PI*1.65),e);c.rotation.x=Math.PI/2,c.position.set(.1,.006,l+.008),i.add(c)}const a=new J(new ft(.012,6,10),new we({color:"#65716c",metalness:.4,roughness:.8}));return a.scale.set(1,.55,1.7),a.position.set(.06,0,-.07),i.add(a),i.userData.plankton=r,i}function zh(i="#ed6f89"){return`<svg viewBox="0 0 280 100" role="img" aria-label="Снасть на толстолобика: поплавок, технопланктон, три крючка и грузило"><path d="M10 50H55 M100 50H132 L155 20 L155 80 L132 50" fill="none" stroke="#c9d5cc" stroke-width="2"/><ellipse cx="77" cy="50" rx="25" ry="16" fill="#ec9d37" stroke="#f5db8a"/><path d="M45 50H25" stroke="#caff78" stroke-width="5"/><rect x="133" y="35" width="40" height="30" rx="8" fill="${i}" stroke="#eed9ac"/><path d="M175 22H217 Q232 22 230 34 Q223 44 218 34 M175 50H240 Q255 50 253 62 Q246 72 241 62 M175 78H217 Q232 78 230 90 Q223 100 218 90" fill="none" stroke="#cbd5cd" stroke-width="2"/><path d="M156 20L190 8" stroke="#cbd5cd"/><ellipse cx="198" cy="8" rx="10" ry="6" fill="#697671"/></svg>`}const ho=[["Тихая заводь",3,4,10,5,15],["Берёзовый пруд",5,6,12,7,35],["Камышовое озеро",7,10,16,9,65],["Старый карьер",9,12,22,10,95],["Сосновые плёсы",11,15,28,12,140],["Золотой залив",14,19,35,14,210],["Дикий остров",18,24,42,15,290],["Большая вода",22,30,50,17,400],["Трофейное озеро",27,37,65,20,560],["Озеро легенд",32,45,80,0,0]].map((i,e)=>({id:e+1,name:i[0],min:i[1],max:i[2],rare:i[3],requiredCount:i[4],requiredKg:i[5]}));function nd(){try{return ho.find(i=>i.id===Number(localStorage.getItem("camarad-lake")))||ho[0]}catch{return ho[0]}}function dp(i,e,t){const n=i(),s=i(),r=n<.85?e.min+(e.max-e.min)*s:n<.98?e.max+(e.rare*.82-e.max)*s:e.rare*.82+e.rare*.18*s,o={silverCarp:60,carp:45,mirror:45,sazan:40,amur:45,catfish:100,pike:18}[t]||100;return Math.round(Math.min(o,r)*10)/10}function Hh(i){let e=1;for(const t of ho.slice(0,-1)){const n=i[t.id]||{};if(e===t.id&&n.count>=t.requiredCount&&n.kg>=t.requiredKg)e++;else break}return e}function PM(){let i={};try{i=JSON.parse(localStorage.getItem("camarad-lake-progress"))||{}}catch{}const e=nd(),t=document.createElement("section");t.id="lakeSelection",t.innerHTML='<h3>Водоём · уровень</h3><div class="lakeCards"></div><p role="status"></p>',document.getElementById("choiceStep").prepend(t);let n=new Set;function s(){const o=Hh(i),a=t.querySelector(".lakeCards");a.replaceChildren();for(const c of ho){const d=document.createElement("button");d.type="button",d.disabled=c.id>o,d.setAttribute("aria-pressed",String(c.id===e.id)),d.innerHTML=`<b>${c.id>o?"🔒 ":""}${c.id}. ${c.name}</b><small>${c.min}–${c.max} кг · трофеи до ${c.rare} кг</small>`,d.onclick=()=>{c.id!==e.id&&(localStorage.setItem("camarad-lake",String(c.id)),localStorage.removeItem("camarad-v5"),window.dispatchEvent(new Event("camarad-lake-change")),location.reload())},a.append(d)}const l=i[e.id]||{count:0,kg:0};t.querySelector("p").textContent=e.id===10?"Все водоёмы открыты":`Следующий уровень: ${l.count}/${e.requiredCount} рыб и ${l.kg.toFixed(1)}/${e.requiredKg} кг на этом водоёме.`}s();const r=document.createElement("button");return r.id="navLakes",r.textContent="≈ "+e.name,r.onclick=()=>document.getElementById("backToBait").click(),document.getElementById("mainNav").append(r),{current:e,record(o){if(n.has(o))return;n.add(o);const a=i[e.id]||{count:0,kg:0};a.count++,a.kg=Math.round((a.kg+o.weight)*1e3)/1e3,i[e.id]=a;try{localStorage.setItem("camarad-lake-progress",JSON.stringify(i))}catch{}s()},get stats(){return i},get unlocked(){return Hh(i)}}}const au=nd(),Qa=[[-205,5],[-210,42],[-212,95],[-204,150],[-196,204],[-200,247],[-191,265],[-152,260],[-117,254],[-84,258],[-56,270],[-29,279],[4,278],[30,294],[59,287],[83,300],[105,335],[126,360],[145,414],[162,457],[176,474]],el=[[235,5],[235,70],[238,135],[241,204],[246,275],[255,343],[261,409],[256,470],[231,506],[194,500],[176,474]];if(au.id>1){const i=au.id;for(const e of[Qa,el])for(const t of e){const n=Math.min(1,Math.max(0,(t[1]-5)/100));t[0]+=n*(Math.sin(t[1]*(.009+i*8e-4)+i)*18+Math.cos(t[1]*.017+i)*12),t[1]=5+(t[1]-5)*(.78+i*.035)}}const gt=[...Qa,...el.slice(0,-1).reverse()],he={x:0,z:8},As=Array.from({length:12},(i,e)=>({id:e+1,x:-205+(e+.5)*440/12,z:8,left:-205+e*440/12,right:-205+(e+1)*440/12}));function hp(i){const e=As.find(t=>t.id===Number(i));return e?(he.x=e.x,he.z=e.z,e):null}const tl=[he,{x:-145,z:92},{x:12,z:175},{x:210,z:432}];if(au.id>1){const i=Math.max(...gt.map(e=>e[1]));for(let e=1;e<4;e++){const t=i*(.15+e*.2),n=[];for(let s=0;s<gt.length;s++){const r=gt[s],o=gt[(s+1)%gt.length];r[1]>t!=o[1]>t&&n.push(r[0]+(t-r[1])/(o[1]-r[1])*(o[0]-r[0]))}tl[e]={x:(Math.min(...n)+Math.max(...n))/2,z:t}}}const LM=4,Ar=.45,IM=Ar;function ko(i,e){let t=1/0;for(let n=0;n<gt.length;n++){const s=gt[n],r=gt[(n+1)%gt.length],o=r[0]-s[0],a=r[1]-s[1],l=Math.max(0,Math.min(1,((i-s[0])*o+(e-s[1])*a)/(o*o+a*a)));t=Math.min(t,Math.hypot(i-s[0]-o*l,e-s[1]-a*l))}return t}function Bi(i,e,t=0){let n=!1;for(let s=0,r=gt.length-1;s<gt.length;r=s++){const o=gt[s],a=gt[r];o[1]>e!=a[1]>e&&i<(a[0]-o[0])*(e-o[1])/(a[1]-o[1])+o[0]&&(n=!n)}return n&&ko(i,e)>=t}function id(i,e,t,n){const s=Math.max(1,Math.ceil(Math.hypot(t,n)/.25));let r=0;for(let o=1;o<=s;o++){let a=o/s;if(Co(i+t*a,e+n*a)){r=a;continue}for(let l=0;l<20;l++){const c=(r+a)/2;Co(i+t*c,e+n*c)?r=c:a=c}return{x:i+t*r,z:e+n*r,hit:!0}}return{x:i+t,z:e+n,hit:!1}}function Va(i=1){const e=[];for(let t=0;t<gt.length;t++){const n=gt[t],s=gt[(t+1)%gt.length],r=s[0]-n[0],o=s[1]-n[1],a=Math.hypot(r,o);for(let l=0;l<a;l+=i){const c=n[0]+r*l/a,d=n[1]+o*l/a;let u=-o/a,h=r/a;Bi(c+u*.2,d+h*.2)||(u=-u,h=-h),e.push({x:c,z:d,nx:u,nz:h,segmentIndex:t})}}return e}function fp(i=1.5){return Va(i).filter(e=>e.segmentIndex!==gt.length-1)}const es=.5,cr=i=>{const e=Math.sin(i*127.13+45.7)*43758.5453;return e-Math.floor(e)},sd=[],rd=[];for(let i=0;i<gt.length-1;i++){const e=gt[i],t=gt[i+1],n=Math.hypot(t[0]-e[0],t[1]-e[1]),s=(t[0]-e[0])/n,r=(t[1]-e[1])/n;let o=-r,a=s;Bi(e[0]+s*n/2+o,e[1]+r*n/2+a)||(o=-o,a=-a);const l=Math.max(1,Math.floor(n/17));for(let c=0;c<l;c++){const d=i*113+c*7,u=n*(c+.5)/l+(cr(d)-.5)*Math.min(3,n/l*.15);rd.push({x:e[0]+s*u,z:e[1]+r*u,nx:o,nz:a,tx:s,tz:r,width:1+3*cr(d+2),length:4.5,segmentIndex:i})}}function DM(i,e,t){return rd.some(n=>{const s=i-n.x,r=e-n.z,o=s*n.tx+r*n.tz,a=s*n.nx+r*n.nz;return Math.abs(o)<n.width/2+t&&a>-1.5-t&&a<n.length+t})}for(const i of fp(.56)){const e=gt[i.segmentIndex],t=Math.hypot(i.x-e[0],i.z-e[1]),n=cr(i.segmentIndex+23)*Math.PI*2,s=Math.max(0,Math.min(LM,2+1.35*Math.sin(t*.23+n)+.9*Math.sin(t*.67-n))),r=[];for(let a=-.95;a<=s-es;a+=.47)r.push(a);const o=s-es;o-r.at(-1)>.15&&r.push(o);for(let a=0;a<r.length;a++){const l=r[a],c=i.segmentIndex*100003+Math.round(t/.56)*31+a*7,d=(cr(c)-.5)*.16,u=l===o?o:Math.min(l+d,o),h=i.x+i.nx*u,f=i.z+i.nz*u;DM(h,f,es)||sd.push({x:h,z:f,nx:i.nx,nz:i.nz,segmentIndex:i.segmentIndex,variant:Math.floor(cr(c+3)*4),seed:cr(c+5),radius:es})}}function NM(){return sd}function UM(){return rd}const ss=4,fo=new Map;for(const i of sd){const e=Math.floor(i.x/ss)+","+Math.floor(i.z/ss);fo.has(e)||fo.set(e,[]),fo.get(e).push(i)}function Co(i,e,t=0){if(!Bi(i,e,Ar+t))return!1;const n=es+Ar+t,s=Math.ceil(n/ss),r=Math.floor(i/ss),o=Math.floor(e/ss);for(let a=-s;a<=s;a++)for(let l=-s;l<=s;l++)for(const c of fo.get(r+a+","+(o+l))||[])if((i-c.x)**2+(e-c.z)**2<n*n)return!1;return!0}function pp(i,e,t=20){const n=Math.floor(i/ss),s=Math.floor(e/ss),r=Math.ceil((t+es+Ar)/ss);let o=1/0;for(let a=-r;a<=r;a++)for(let l=-r;l<=r;l++)for(const c of fo.get(n+a+","+(s+l))||[])o=Math.min(o,Math.max(0,Math.hypot(i-c.x,e-c.z)-es-Ar));return o<=t?o:1/0}function mp(i,e="whip"){const t=Number(i),n=e==="sea"?30:e==="silver"?20:12;return Math.round(Math.max(5,Math.min(e==="sea"?300:e==="silver"?70:12,Number.isFinite(t)?t:n))*10)/10}function hi(i=0,e=12,t="whip"){const n=Math.max(-55,Math.min(55,Number(i)||0))*Math.PI/180,s=mp(e,t);return{x:he.x-3.3+Math.sin(n)*s,z:2.5+Math.cos(n)*s}}const po=[{id:"roach",name:"Тарань",chance:.2,min:.08,max:.65,depth:.45,baits:["maggot","wheat","barley"]},{id:"vobla",name:"Вобла",chance:.16,min:.1,max:.8,depth:.5,baits:["maggot","worm","wheat"]},{id:"bream",name:"Лещ",chance:.18,min:.25,max:2.2,depth:.94,baits:["worm","maggot","semolina"]},{id:"rudd",name:"Краснопёрка",chance:.06,min:.08,max:.65,depth:.25,baits:["maggot","dough","wheat"]},{id:"tench",name:"Линь",chance:.03,min:.25,max:1.5,depth:.95,baits:["worm","corn","barley"]},{id:"silverCrucian",name:"Карась серебристый",chance:.24,min:.12,max:1.2,depth:.85,baits:["corn","dough","semolina"]},{id:"goldCrucian",name:"Карась золотой",chance:.02,min:.15,max:.9,depth:.9,baits:["worm","barley","dough"]},{id:"bleak",name:"Уклейка (верхоплавка)",chance:.11,min:.015,max:.09,depth:.15,baits:["maggot","dough","semolina"]}],La=[["maggot","Опарыш"],["worm","Червь"],["corn","Кукуруза"],["barley","Перловка"],["wheat","Пшеница"],["dough","Тесто"],["semolina","Манка"]],lu=[["pencil","Карандаш · 1 г"],["drop","Капля · 2 г"],["quill","Гусиное перо · 0,8 г"]],ts=[["strawberry","Клубника","#ed6f89"],["reeds","Камыш","#a6b95e"],["flea","Блоха","#d4a15b"],["honey","Мёд","#ebc653"],["gingerbread","Пряник","#ae784d"]],cu=[["nereis","Китайский червь · нереис"]],uu=[18,16,14,12,10],FM=[{id:"pelengas",name:"Пеленгас",min:.6,max:4.5},{id:"silverCarp",name:"Толстолобик",min:2,max:12},{id:"carp",name:"Карп",min:.4,max:4},{id:"sazan",name:"Сазан",min:.4,max:3.5},{id:"catfish",name:"Сом",min:.4,max:4},{id:"amur",name:"Белый амур",min:.4,max:4},{id:"perch",name:"Окунь",min:.08,max:.7},{id:"pike",name:"Щука",min:.2,max:1.8},{id:"zander",name:"Судак",min:.25,max:1.4},{id:"crayfish",name:"Рак",min:.03,max:.12,kind:"crayfish"},{id:"turtle",name:"Болотная черепаха",min:.2,max:1.2,kind:"turtle"},{id:"tin",name:"Консервная банка",min:.04,max:.15,kind:"debris"}],od=[...po,...FM],Jn=i=>od.find(e=>e.id===i);function hr(i){return!["crayfish","turtle","tin"].includes(i.fish)}function fr(i){const e=Number(i)||0;return e<1?Math.round(e*1e3)+" г":(Number.isInteger(e*10)?e.toFixed(1):String(Math.round(e*1e3)/1e3))+" кг"}function Zn(i){const e=i?.mode==="silver",t=i?.mode==="sea",n=e||t,s=t?"sea":e?"silver":"whip",r=t?cu:e?ts:La,o=r.some(d=>d[0]===i?.bait)?i.bait:r[0][0],a=t?"sea-rig":e?"tech":lu.some(d=>d[0]===i?.floatType)?i.floatType:"drop",l=n?[6,4,2]:uu,c=Math.max(n?.2:.08,Math.min(n?.45:.25,Number(i?.diameter)||(n?.3:.14)));return{mode:s,bait:o,floatType:a,distance:mp(i?.distance,s),depth:Math.round(Math.max(.2,Math.min(6,Number(i?.depth)||1))*10)/10,diameter:Math.round(c*100)/100,hook:l.includes(Number(i?.hook))?Number(i.hook):n?6:16,color:/^#[a-f0-9]{6}$/i.test(i?.color||"")?i.color:e?ts.find(d=>d[0]===o)?.[2]||"#ed6f89":"#f47724"}}function OM(i,e,t=2){if(e.mode==="silver")return Jn("silverCarp");if(e.mode==="sea")return Jn("pelengas");const n=i(),s=l=>Jn(l[Math.min(l.length-1,Math.floor(i()*l.length))]);if(n<.02)return s(["carp","sazan","catfish","amur"]);if(n<.04)return Jn("crayfish");if(n<.05)return Jn("turtle");if(n<.053)return Jn("tin");if(["maggot","worm"].includes(e.bait)){if(n<.153)return Jn("perch");if(n<.203)return s(["pike","zander"])}const r=Math.min(1,e.depth/Math.max(.3,t)),o=po.map(l=>l.chance*(l.baits.includes(e.bait)?1.35:.8)*(.55+.65*(1-Math.abs(r-l.depth))));let a=i()*o.reduce((l,c)=>l+c,0);for(let l=0;l<o.length;l++)if(a-=o[l],a<=0)return po[l];return po.at(-1)}function BM(i){return i*i*95}function kM({engine:i,load:e,getCount:t}){const n=document.querySelector("#baitStep .quickRig"),s=n.querySelector(".rigKindTabs"),r=document.createElement("button");r.type="button",r.textContent="Толстолобик",r.dataset.silverLoading="true",r.setAttribute("aria-pressed","false"),s.append(r);const o=document.createElement("section");o.className="silverLoading",o.hidden=!0,o.innerHTML='<h3>Снасть на толстолобика</h3><div class="silverLoadingPicture"></div><select aria-label="Технопланктон для завоза"></select><div class="silverLoadingActions"></div><output role="status"></output>',n.append(o);const a=o.querySelector("select");for(const[d,u]of ts)a.add(new Option(u,d));function l(){i.setMode("silver"),i.configure({bait:a.value,color:ts.find(d=>d[0]===a.value)?.[2]}),c()}a.onchange=l,r.onclick=()=>{for(const d of n.children)d!==s&&(d.hidden=d!==o);for(const d of s.querySelectorAll("button"))d.setAttribute("aria-pressed",String(d===r));a.value=i.profiles.silver.bait,c()},s.addEventListener("click",d=>{d.target.closest("button")!==r&&(o.hidden=!0)});function c(){const d=i.carrier?.rig||i.profiles.silver;o.querySelector(".silverLoadingPicture").innerHTML=zh(d.color);const u=o.querySelector(".silverLoadingActions");u.replaceChildren();for(const h of t()===1?["single"]:["left","right"]){const f=document.createElement("button");f.type="button",f.textContent=i.carrier?.side===h?"Снять снасть":h==="single"?"В бункер":h==="left"?"В левый":"В правый",f.onclick=()=>{i.carrier?.side===h?(i.carrier=null,e(null)):(l(),e(h)),c()},u.append(f)}for(const h of["single","left","right"]){const f=document.getElementById(h+"Hopper");if(!f)continue;let g=f.querySelector(".silverRigBadge");g||(g=document.createElement("div"),g.className="silverRigBadge",f.append(g)),g.hidden=i.carrier?.side!==h,g.innerHTML=zh(i.carrier?.rig.color)}o.querySelector("output").textContent=i.carrier?"Снасть в бункере · управляйте корабликом и откройте этот бункер на точке":"Выберите бункер для завоза"}return c(),{update:c}}const tc=.18;function zM(i){const e=Math.max(-1,Math.min(1,Number(i)||0)),t=Math.abs(e);if(t<=tc)return 0;const n=(t-tc)/(1-tc);return Math.sign(e)*n*n*(2-n)}function du(i){const e=Number(i);return Number.isFinite(e)?Math.round(Math.max(.5,Math.min(30,e))*10)/10:9}function HM(i,e,t=9){return i==="chinese"?.5:e?du(t):6}function VM(i,e=()=>{}){let t=!1,n=9;try{t=localStorage.getItem("camarad-6s-gt")==="true";const o=localStorage.getItem("camarad-6s-gt-speed");o!==null&&(n=du(o))}catch{}function s(o=!0){i.maxSpeed=HM(i.model,t,n),i.speed=Math.max(-i.maxSpeed,Math.min(i.maxSpeed,i.speed||0)),document.getElementById("throttle")?.setAttribute("aria-label","Круиз-контроль: внизу ноль, вверху "+i.maxSpeed+" метров в секунду."),o&&e()}s(!1);function r(){const o=document.querySelector("#sceneSettings form");if(!o||o.querySelector("#boat6SGT"))return!!o;const a=document.createElement("div");a.className="speedVersionSetting",a.innerHTML='<label><input id="boat6SGT" type="checkbox"> Версия кораблика 6S GT</label><label class="speedRangeRow" hidden>Максимальная скорость <output id="boatMaxSpeedValue" for="boatMaxSpeed"></output><input id="boatMaxSpeed" type="range" min="0.5" max="30" step="0.1" aria-label="Максимальная скорость кораблика"><span class="speedRangeEnds"><span>0,5 м/с</span><span>30 м/с</span></span></label><small>Без галочки — стандартные 6 м/с. Выбранная скорость сохраняется.</small>';const l=a.querySelector("#boat6SGT"),c=a.querySelector("#boatMaxSpeed"),d=a.querySelector(".speedRangeRow"),u=a.querySelector("output");function h(){l.checked=t,d.hidden=!t,c.disabled=!t,c.value=String(n),u.textContent=n.toFixed(1).replace(".",",")+" м/с",c.setAttribute("aria-valuetext",u.textContent)}return l.onchange=()=>{t=l.checked;try{localStorage.setItem("camarad-6s-gt",String(t))}catch{}h(),s()},c.oninput=()=>{n=du(c.value);try{localStorage.setItem("camarad-6s-gt-speed",String(n))}catch{}h(),s()},h(),o.insertBefore(a,o.querySelector(":scope > button")),!0}if(!r()){const o=new MutationObserver(()=>{r()&&o.disconnect()});o.observe(document.body,{childList:!0,subtree:!0})}return{apply:s,get enabled(){return t},get configured(){return n}}}function gp(i,e=globalThis.performance?.now()||Date.now(),t=Math.random){return i?(i.netCalled||(i.netCalled=!0,i.netStage="waiting",i.netDelay=1+t()*11,i.netCallMs=e,i.netCallCount=0),i.netCallCount=(i.netCallCount||0)+1,{elapsed:Math.max(0,(e-(i.netCallMs??e))/1e3),count:i.netCallCount}):{elapsed:0,count:1}}const hu=(i,e,t)=>Math.max(e,Math.min(t,i)),GM=6,WM=[{x:-125,z:85,radius:24,depth:2.4},{x:40,z:165,radius:30,depth:2.7},{x:175,z:300,radius:32,depth:2.5},{x:205,z:430,radius:24,depth:3.1}];function as(i,e){if(!Bi(i,e))return 0;const t=ko(i,e);if(t<=2)return .5+.15*t;const n=hu((t-2)/15,0,1),s=.8+2.8*(1-Math.exp(-(t-2)/36)),r=WM.reduce((l,c)=>l+c.depth*Math.exp(-((i-c.x)**2+(e-c.z)**2)/(2*c.radius*c.radius)),0),o=.45*Math.exp(-(((t-16)/5)**2)),a=.16*Math.sin(i*.075+e*.04)*Math.cos(e*.065);return hu(s+n*(r+o+a),.5,GM)}function xp(i,e){return hu(.5+.28*Math.sin(i*.035+e*.026)+.2*Math.cos(e*.047-i*.02),.12,.95)}const Vh=(i,e)=>{const t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)};function qM(i,e){const t=as(i,e);if(t<.4||t>5.5)return 0;const n=.5+.25*Math.sin(i*.27+e*.13)+.25*Math.cos(i*.11-e*.21);return n>.57?Math.min(t*.55,1.8)*Math.min(1,(n-.57)*4):0}function XM(i,e){const t=as(i.x,i.z);if(!t)return{time:e,x:i.x,z:i.z,depth:0,weeds:0,fish:[],hardness:0};const n=[],s=10,r=Math.floor(i.x/s),o=Math.floor(i.z/s);for(let a=r-2;a<=r+2;a++)for(let l=o-2;l<=o+2;l++){const c=Vh(a,l);if(c<.42)continue;const d=c*Math.PI*2,u=(a+.5)*s+Math.sin(e*.065+d)*3.6,h=(l+.5)*s+Math.cos(e*.055+d)*3.6,f=as(u,h);if(f<1.1)continue;const g=.5+(f-.7)*(.25+Vh(a+40,l-10)*.65),v=Math.max(.3,g*.58),p=Math.hypot(u-i.x,h-i.z);if(p>v||g>=t-.12)continue;const m=1-p/v;n.push({id:a+":"+l,depth:g,strength:m,size:.3+(c-.42)/.58*.7})}return{time:e,x:i.x,z:i.z,depth:t,weeds:qM(i.x,i.z),fish:n,hardness:xp(i.x,i.z)}}function Gh(i,e=5){return i>e*.86?[5,10,15,20].find(t=>t*.86>=i)||20:i<e*.32?[5,10,15,20].find(t=>t*.7>=i)||20:e}function Ga(i){return Number.isFinite(i.depth)&&i.depth>=0&&i.depth<=6?i.depth:as(i.x,i.z)}function nl(i,e,t,n){let s=null,r=2;for(let o=1;o<i.length;o++){const a=i[o];if(!a)continue;const l=Math.hypot(a.x-e,a.z-t);l<=r&&(s=a,r=l)}return s?(s.delivered=!0,s.depth=Ga(s),s.deliveryKinds=[...new Set([...s.deliveryKinds||[],n])],!0):!1}function ad(i){return{x:i.x,z:i.z,depth:Ga(i),delivered:i.delivered===!0,deliveryKinds:(Array.isArray(i.deliveryKinds)?i.deliveryKinds:[]).filter(e=>["bait","rig","spinner","central"].includes(e))}}function fu(i){if(!Array.isArray(i)||!i.length||i.length>60)throw Error("Добавьте от 1 до 60 переходов.");return i.map(e=>{if(!Number.isInteger(e.point)||e.point<1||e.point>30)throw Error("Выберите сохранённую точку.");return{point:e.point,left:!!e.left,right:!!e.right,single:!!e.single,spinner:!!e.spinner,central:!!e.central}})}class YM{constructor({navigate:e,act:t,onChange:n=()=>{}}){this.navigate=e,this.act=t,this.onChange=n,this.steps=[],this.index=0,this.status="idle",this.wait=0,this.returnHome=!0,this.message=""}get active(){return["navigating","working","returning"].includes(this.status)}start(e,t=!0){return this.active?!1:(this.steps=fu(e),this.returnHome=t,this.index=0,this.status="navigating",this.message="",this.next())}next(){return this.index>=this.steps.length?this.returnHome?(this.status="returning",this.navigate(0)?(this.onChange(),!0):(this.stop("Не удалось построить переход домой."),!1)):(this.status="completed",this.onChange(),!0):(this.status="navigating",this.navigate(this.steps[this.index].point)?(this.onChange(),!0):(this.stop("Путь к точке перекрыт или точка недоступна."),!1))}arrived(e){if(!this.active)return!1;if(this.status==="returning"&&e===0)return this.status="completed",this.message="Задание выполнено · кораблик дома",this.onChange(),!0;if(this.status!=="navigating"||this.steps[this.index]?.point!==e)return!1;this.status="working";try{this.wait=Math.max(.25,Number(this.act(this.steps[this.index]))||.25)}catch(t){return this.stop(t.message),!0}return this.onChange(),!0}tick(e){this.status==="working"&&(this.wait-=Math.max(0,Math.min(.25,e)),this.wait<=0&&(this.index++,this.next()))}stop(e="Маршрут остановлен"){this.active&&(this.status="stopped",this.message=e,this.wait=0,this.onChange())}}function jM({getPoints:i,getCount:e,navigate:t,act:n,stopBoat:s,canStart:r,onState:o=()=>{}}){let a=[],l=!0,c=!1;const d=document.createElement("section");d.id="routeMission",d.hidden=!0,d.setAttribute("aria-label","Маршрутное задание"),d.innerHTML='<header><b>Маршрутное задание</b><button id="foldRoute" aria-label="Свернуть маршрут">−</button></header><p class="routeHelp">Задайте порядок точек и действия. Можно выбрать несколько действий на одной точке.</p><div class="routeAvailable"></div><div class="routeRows"></div><button id="addRouteStep">＋ Добавить переход</button><label class="routeHome"><input type="checkbox" checked> После задания вернуться домой · H</label><p class="routeStatus" role="status"></p><footer><button id="startRoute">▶ Выполнить</button><button id="stopRoute">■ Стоп</button></footer>',document.body.append(d);const u=document.createElement("button");u.id="routeBadge",u.hidden=!0,document.body.append(u);const h=document.getElementById("navRoute");h.onclick=()=>{d.hidden=!d.hidden,c=d.hidden,p()},u.onclick=()=>{d.hidden=!1,c=!1,p()},d.querySelector("#foldRoute").onclick=()=>{d.hidden=!0,c=!0,p()};const f=new YM({navigate:t,act:n,onChange:()=>{o(f),p()}}),g=()=>i().map((m,x)=>m&&x>0?x:null).filter(m=>m!==null);function v(){return f.status==="navigating"?`Переход ${f.index+1}/${f.steps.length} → № ${f.steps[f.index].point}`:f.status==="working"?`Точка № ${f.steps[f.index].point} · выполняю действия`:f.status==="returning"?"Возвращение домой · H":f.message||"Задание готово к запуску"}function p(){const m=g();d.querySelector(".routeAvailable").textContent=m.length?"Сохранённые точки: "+m.map(_=>"№ "+_).join(" · "):"Сохраните GPS-точки, чтобы составить маршрут.";const x=d.querySelector(".routeRows");x.replaceChildren(),a.forEach((_,y)=>{e()===1&&(_.left||_.right)?(_.single=!0,_.left=_.right=!1):e()===2&&_.single&&(_.left=!0,_.single=!1);const M=document.createElement("fieldset");M.className="routeStep";const S=document.createElement("legend");S.textContent="Переход "+(y+1),M.append(S);const T=document.createElement("div");T.className="routeStepTop";const L=document.createElement("select");L.setAttribute("aria-label","Точка перехода "+(y+1));for(const b of m){const C=new Option("Точка № "+b,String(b));L.add(C)}m.includes(_.point)||L.add(new Option("Недоступная точка № "+_.point,String(_.point))),L.value=String(_.point),L.onchange=()=>{_.point=Number(L.value)},T.append(L);for(const[b,C,w]of[["↑","Выше",()=>{y&&([a[y-1],a[y]]=[a[y],a[y-1]],p())}],["↓","Ниже",()=>{y<a.length-1&&([a[y+1],a[y]]=[a[y],a[y+1]],p())}],["🗑","Удалить переход",()=>{a.splice(y,1),p()}]]){const I=document.createElement("button");I.type="button",I.textContent=b,I.setAttribute("aria-label",C),I.onclick=w,T.append(I)}M.append(T);const E=e()===1?[["single","Бункер"]]:[["left","Левый бункер"],["right","Правый бункер"]];E.push(["spinner","Вертушка"],["central","Центральный сброс"]);for(const[b,C]of E){const w=document.createElement("label"),I=document.createElement("input");I.type="checkbox",I.checked=!!_[b],I.onchange=()=>_[b]=I.checked,w.append(I,document.createTextNode(C)),M.append(w)}M.disabled=f.active,x.append(M)}),d.querySelector(".routeHome input").checked=l,d.querySelector(".routeHome input").disabled=f.active,d.querySelector("#addRouteStep").disabled=f.active||!m.length||a.length>=60,d.querySelector("#startRoute").disabled=f.active||!a.length||!m.length,d.querySelector("#stopRoute").disabled=!f.active,d.querySelector(".routeStatus").textContent=v(),u.hidden=!f.active&&!c||!d.hidden,u.textContent=f.active?"↗ Маршрут · "+v():"+ Маршрут",h.textContent=f.active?"⌁ Маршрут · "+(f.status==="returning"?"H":`${f.index+1}/${f.steps.length}`):"⌁ Маршрут"}return d.querySelector("#addRouteStep").onclick=()=>{const m=g();m.length&&(a.push({point:m[a.length%m.length]}),p())},d.querySelector(".routeHome input").onchange=m=>l=m.target.checked,d.querySelector("#startRoute").onclick=()=>{try{if(!r())throw Error("Сначала выберите кораблик и начните плавание.");if(a.some(m=>!i()[m.point]))throw Error("В задании есть недоступная GPS-точка.");s(),f.start(a,l)}catch(m){d.querySelector(".routeStatus").textContent=m.message}},d.querySelector("#stopRoute").onclick=()=>s(),d.addEventListener("keydown",m=>m.stopPropagation()),p(),{engine:f,refresh:p,tick:m=>f.tick(m),get active(){return f.active},arrived:m=>f.arrived(m),stop:m=>f.stop(m),snapshot:()=>({rows:a,returnHome:l}),restore(m){if(!f.active){try{a=fu(m?.rows),l=m.returnHome!==!1}catch{a=[]}p()}},setSteps(m,x=!0){return f.active?!1:(a=fu(m),l=x,p(),!0)},start(){d.querySelector("#startRoute").click()},open(){d.hidden=!1,p()}}}function KM(i){const e=document.createElement("div");return e.id="loadingTrolling",e.hidden=!0,e.innerHTML='<svg viewBox="0 0 340 90" role="img" aria-label="Центральный кормовой сброс, резинка, поводок и воблер"><defs><linearGradient id="lurePaint"><stop stop-color="#faf4dc"/><stop offset=".65" stop-color="#c2d747"/><stop offset="1" stop-color="#ed6538"/></linearGradient></defs><path d="M9 30h35" stroke="#e48632" stroke-width="4"/><rect x="12" y="44" width="18" height="22" rx="6" fill="#b3bab3" stroke="#e3e6df"/><path d="M29 45h10v7h-4v11h4v5H29" fill="#cbd1ca"/><path d="M31 57h10" stroke="#e3e7df" stroke-width="3"/><path d="M8 65h35" stroke="#9daea7" stroke-width="2"/><path d="M41 63Q62 52 78 53T112 53T145 53" fill="none" stroke="#dda944" stroke-width="3"/><path d="M145 53L243 53" stroke="#d9e4db"/><path d="M243 53L273 53" stroke="#a5bcb3" stroke-width="2"/><ellipse cx="298" cy="52" rx="23" ry="10" fill="url(#lurePaint)" stroke="#e9eacd"/><circle cx="310" cy="49" r="3" fill="#1c2b22"/><path d="M291 60v9q-7 8-10-1m26-9v9q7 8 10-1" stroke="#bdc9bd" fill="none"/><text x="6" y="17" fill="#e0dfc5" font-size="11">Центральный сброс</text><text x="96" y="83" fill="#bbccba" font-size="11">Троллинг · 1,2 м за кормой</text></svg>',document.querySelector("#baitStep").append(e),{update(){e.hidden=!i()?.attached,e.dataset.attached=String(!e.hidden)}}}function vp(i,e){return pp(i,e,6)+Ar}function yp(i,e,t=he,n){if(i==="whip"||!e||!Number.isFinite(e.x)||!Number.isFinite(e.z))return 1;const s=Math.hypot(e.x-t.x,e.z-t.z);if(i==="silver"||i==="sea")return s<=70?.2:s<100?.2+.3*(s-70)/30:.5+.5*Math.max(0,Math.min(1,(s-100)/100));if(s<=40)return 1/3;const r=vp(e.x,e.z);return r<=1.5?4:r<=5?1:2/3}function $M(i,e,t=he,n){if(i==="whip"||!e||!Number.isFinite(e.x)||!Number.isFinite(e.z))return 0;const s=Math.hypot(e.x-t.x,e.z-t.z);if(i==="silver"||i==="sea")return s<=70?-1:s<100?(s-100)/30:Math.min(1,(s-100)/100);if(s<=40)return-1;const r=vp(e.x,e.z);return Math.min(2,-1+2*Math.min(1,(s-40)/160)+(r<=1.5?1.5:r<=5?.5:0))}function _p(i,e,t,n){const s=$M(i,e,t);if(!s)return n;const r=s<0?1-s:1/(1+s);return()=>Math.pow(n(),r)}const ZM="./textures/float-fish-atlas.png",JM="./textures/float-predators.png",Mp="./textures/strange-catches.png";function QM(i){const e=po.findIndex(t=>t.id===i);return e>=0?{src:ZM,cols:4,rows:2,col:e%4,row:Math.floor(e/4)}:["perch","zander"].includes(i)?{src:JM,cols:2,rows:1,col:i==="perch"?0:1,row:0}:["crayfish","turtle","tin"].includes(i)?{src:Mp,cols:3,rows:1,col:["crayfish","turtle","tin"].indexOf(i),row:0}:{src:{pelengas:"./textures/fish-pelengas.png",silverCarp:"./textures/fish-silver-carp.png",carp:"./textures/fish-sazan.png",mirror:"./textures/fish-mirror.png",sazan:"./textures/fish-sazan.png",amur:"./textures/fish-amur.png",catfish:"./textures/fish-catfish.png",pike:"./textures/fish-pike.png"}[i]||"./textures/fish-mirror.png",cols:1,rows:1,col:0,row:0}}function ld(i,e,t){const n=QM(e);if(i.setAttribute("role","img"),i.setAttribute("aria-label",t),i.classList.toggle("unusualPortrait",n.src===Mp),i.dataset.fish===e)return;i.dataset.fish=e,i.style.position="relative",i.style.overflow="hidden",i.style.backgroundImage="none";const s=document.createElement("img");s.src=n.src,s.alt="",Object.assign(s.style,{position:"absolute",width:n.cols*100+"%",maxWidth:"none",height:"auto",left:-n.col*100+"%",top:"50%",transform:`translateY(-${(n.row+.5)/n.rows*100}%)`,margin:"0",objectFit:"initial"}),i.replaceChildren(s)}class eb{constructor(e=Math.random){this.random=e,this.carrier=null,this.anchor=null,this.aim=0,this.castAim=0,this.phase="ready",this.age=0,this.holding=!1,this.catches=[],this.weight=0,this.progress=0,this.tension=0,this.settings=Zn(),this.profiles={whip:this.settings,silver:Zn({mode:"silver"}),sea:Zn({mode:"sea"})},this.bedDepth=2,this.fish=null}configure(e){return["ready","caught","lost","waiting","nibble","bite"].includes(this.phase)?(["waiting","nibble","bite"].includes(this.phase)&&(this.phase="ready",this.holding=!1),this.rig=null,this.anchor=null,this.settings=Zn({...this.settings,...e}),this.profiles[this.settings.mode]=this.settings,!0):!1}setMode(e){this.settings.mode!==e&&(this.holding=!1,this.phase="ready",this.fish=null,this.rig=null,this.anchor=null,this.settings=Zn(this.profiles[e]||{mode:e}))}cast(){if(!["ready","caught","lost"].includes(this.phase))return!1;this.anchor=null,this.castAim=this.aim,this.biteOrigin={x:he.x,z:he.z},this.biteTarget=hi(this.castAim,this.settings.distance,this.settings.mode),this.rig={...this.settings},this.phase="casting",this.age=0;const e=this.rig.diameter/.14,t=1+(16-this.rig.hook)*.035,n=this.rig.depth>this.bedDepth+.15?1.5:1;return this.wait=(8+this.random()*16)*e*t*n,this.progress=0,this.tension=20,this.slack=0,this.fish=null,!0}strike(){if(this.phase==="bite"){const e=this.rig||this.settings,t=OM(this.random,e,this.bedDepth);this.fish=t.id,this.kind=t.kind||"fish";const n=_p(e.mode,this.anchor||this.biteTarget||hi(this.castAim,e.distance,e.mode),this.biteOrigin||he,this.random);return this.weight=this.rig.mode==="silver"&&this.silverWeight?this.silverWeight(n):Math.round((t.min+n()*(t.max-t.min))*1e3)/1e3,(this.weight<.12&&e.hook<=12||this.weight>1.5&&e.hook>=18)&&this.random()<.22?(this.phase="lost",this.reason="Неудачная подсечка: размер крючка не подходит. Попробуйте другой размер.",!1):(this.phase="fighting",this.age=0,this.tension=30,this.holding=this.rig.mode==="whip",this.relief=!1,this.overload=0,this.manualStress=0,!0)}return["waiting","nibble"].includes(this.phase)&&(this.phase="lost",this.reason="Ранняя подсечка. Дождитесь, когда поплавок уйдёт под воду."),!1}tick(e,t=!1){if(t){this.holding=!1;return}const n=Math.max(0,Math.min(.25,e)),s=this.rig||this.settings;if(this.age+=n*(this.phase==="waiting"?yp(s.mode,this.anchor||this.biteTarget||hi(this.castAim,s.distance,s.mode),this.biteOrigin||he):1),this.phase==="casting"&&this.age>1.2)this.phase="waiting",this.age=0;else if(this.phase==="waiting"&&this.age>=this.wait)this.phase="nibble",this.age=0;else if(this.phase==="nibble"&&this.age>(s.floatType==="pencil"?1.3:s.floatType==="quill"?1.5:1.9))this.phase="bite",this.age=0;else if(this.phase==="bite"&&this.age>(s.floatType==="pencil"?3.2:4.5))this.phase="lost",this.reason="Подсечка запоздала.";else if(this.phase==="fighting"){const r=Math.sin(this.age*2.3)>.55,o=this.weight/BM(s.diameter),a=Math.min(3,o),l=this.weight<.15?s.hook>=14:s.hook<=16,c=s.mode!=="whip";c?this.relief=!1:(this.tension>=78&&(this.relief=!0),this.tension<=48&&(this.relief=!1));const d=this.holding&&(c||!this.relief);if(this.tension=Math.max(18,Math.min(c?110:96,this.tension+n*(d?r?15+a*3:3:this.holding?-32:(32-this.tension)*2))),this.manualStress=c&&this.tension>96?(this.manualStress||0)+n:Math.max(0,(this.manualStress||0)-n*2),this.manualStress>1.8){this.phase="lost",this.reason="Обрыв поводка: на сильном рывке отпускайте кнопку вываживания.",this.holding=!1;return}if(this.overload=Math.max(0,(this.overload||0)+n*(r&&d?Math.max(0,o-3)*3:-2)),this.overload>50){this.phase="lost",this.reason="Рыба слишком тяжёлая для этого поводка. Выберите более прочный поводок.",this.holding=!1;return}if(this.slack=this.holding?0:(this.slack||0)+n,this.progress=Math.max(0,Math.min(1,this.progress+n*(d?(r?.045:.145)*(l?1:.86):this.holding?.012:this.slack>5?-.012:0))),this.progress>=1){this.phase="caught",this.age=0,this.holding=!1;const u={fish:this.fish,weight:this.weight,kind:this.kind};this.catches.unshift(u),this.onCatch?.(u),this.catches=this.catches.slice(0,30)}}}loadOnBoat(e){return this.settings.mode!=="silver"||!["left","right","single"].includes(e)||["casting","fighting"].includes(this.phase)?!1:(this.carrier={side:e,rig:{...this.settings}},this.phase="ready",this.anchor=null,this.holding=!1,!0)}deployFromBoat(e,t){if(this.carrier?.side!==e)return!1;const n=this.carrier.rig;return this.carrier=null,this.setMode("silver"),this.settings=Zn({...n,mode:"silver"}),this.profiles.silver=this.settings,this.phase="ready",this.cast(),this.anchor={x:t.x,z:t.z},this.phase="waiting",this.age=0,!0}snapshot(){return{carrier:this.carrier,anchor:this.anchor,biteOrigin:this.biteOrigin,biteTarget:this.biteTarget,aim:this.aim,catches:this.catches,settings:this.settings,profiles:this.profiles}}restore(e){for(const t of["biteOrigin","biteTarget"])this[t]=e?.[t]&&Number.isFinite(e[t].x)&&Number.isFinite(e[t].z)?{x:e[t].x,z:e[t].z}:null;this.carrier=e?.carrier&&["left","right","single"].includes(e.carrier.side)?{side:e.carrier.side,rig:Zn({...e.carrier.rig,mode:"silver"})}:null,this.anchor=e?.anchor&&Number.isFinite(e.anchor.x)&&Number.isFinite(e.anchor.z)?{x:e.anchor.x,z:e.anchor.z}:null,this.aim=Math.max(-55,Math.min(55,Number(e?.aim)||0)),this.castAim=this.aim,this.settings=Zn(e?.settings),this.profiles={whip:Zn(e?.profiles?.whip),silver:Zn({...e?.profiles?.silver,mode:"silver"}),sea:Zn({...e?.profiles?.sea,mode:"sea"})},this.profiles[this.settings.mode]=this.settings,this.catches=(e?.catches||[]).filter(t=>od.some(n=>n.id===t.fish)&&Number.isFinite(t.weight)&&t.weight>0&&t.weight<=80).slice(0,30)}}function tb({onEnter:i,onExit:e,onCarp:t,getDepth:n=()=>2,getCount:s=()=>2,onCarry:r=()=>!0,onTransportChange:o=()=>{},onBite:a=()=>{}}){const l=new eb;let c=null,d=!1,u=!1;const h=document.createElement("button");h.id="navFloatFishing",h.textContent="♧ Поплавочная рыбалка",document.getElementById("mainNav").append(h);const f=document.createElement("section");f.id="floatPanel",f.hidden=!0,f.innerHTML='<header><b>Маховая удочка</b><button id="floatExit">− К кораблику</button></header><p role="status"></p><div class="floatCatchImage" hidden></div><meter min="0" max="100" value="0"></meter><div><button id="floatCast">Забросить</button><button id="floatStrike">Подсечь!</button><button id="floatHold">Удерживать · поднимать</button><button id="floatCarp">🔔 Карповая поклёвка — перейти</button></div>',document.body.append(f);const g=f.querySelector("#floatCast"),v=document.createElement("div");v.className="floatCastDock",v.append(g),f.append(v);const p=document.createElement("label");p.className="floatAim",p.innerHTML='<span>Куда забросить: <output>Прямо</output></span><span>Влево <input id="floatAim" aria-label="Направление заброса" type="range" min="-55" max="55" step="1" value="0"> Вправо</span>',f.querySelector("header").after(p);const m=p.querySelector("input");m.oninput=()=>{l.aim=Number(m.value),p.querySelector("output").textContent=l.aim===0?"Прямо":Math.abs(l.aim)+"° "+(l.aim<0?"влево":"вправо")};const x=document.createElement("label");x.className="floatDistance",x.innerHTML='<span>Дальность заброса <output></output></span><input id="floatCastDistance" type="range" min="5" max="12" step="0.5" aria-label="Дальность заброса">',p.after(x);const _=x.querySelector("input");_.oninput=()=>{l.configure({distance:Number(_.value)}),fe()};const y=document.createElement("div");y.className="silverTransport",y.hidden=!0,y.innerHTML='<select id="silverCarrierSide" aria-label="Бункер для снасти на толстолобика"></select><button id="loadSilverOnBoat">Завезти корабликом</button><button id="unloadSilverFromBoat" hidden>Снять снасть с кораблика</button><output></output>',x.after(y);const M=document.createElement("button");M.id="silverDeliveryBadge",M.hidden=!0,document.body.append(M);const S=()=>l.anchor||hi(l.aim,l.settings.distance,l.settings.mode),T=document.createElement("details");T.className="floatRigOptions",T.open=!1,T.innerHTML='<summary>Настройка снасти</summary><fieldset><label>Насадка <select id="floatBait"></select></label><label>Спуск <input id="floatDepth" type="range" min="0.2" max="6" step="0.1"><output id="floatDepthValue"></output></label><label>Поплавок <select id="floatType"></select></label><label>Поводок <select id="floatLeader"></select></label><label>Крючок <select id="floatHook"></select></label></fieldset><small>Тоньше — чаще поклёвки, выше риск обрыва. Изменение снасти — перед следующим забросом.</small>',y.after(T);for(const[te,xe,q]of[["floatBait",La,"bait"],["floatType",lu,"floatType"],["floatLeader",[.08,.1,.12,.14,.16,.18,.2,.22,.25].map(K=>[K,K.toFixed(2)+" мм"]),"diameter"],["floatHook",uu.map(K=>[K,"№ "+K]),"hook"]]){const K=T.querySelector("#"+te);for(const[ve,Me]of xe)K.add(new Option(Me,String(ve)));K.onchange=()=>{const ve={[q]:K.value};q==="bait"&&l.settings.mode==="silver"&&(ve.color=ts.find(Me=>Me[0]===K.value)?.[2]),l.configure(ve),fe()}}const L=document.createElement("label");L.className="techColorLabel",L.innerHTML='Цвет технопланктона <select id="floatRigColor"></select>',T.querySelector("fieldset").append(L);for(const[,te,xe]of ts)L.querySelector("select").add(new Option(te,xe));L.querySelector("select").onchange=te=>{l.configure({color:te.target.value}),fe()};const E=document.createElement("div");E.className="techRigInfo",E.innerHTML='<svg viewBox="0 0 280 100" aria-label="Снасть убийца толстолобика: светлячок, поплавок, технопланктон и три крючка" role="img"><path d="M25 5v30" stroke="#b6ff62" stroke-width="6"/><ellipse cx="25" cy="43" rx="14" ry="22" fill="#e99b45" stroke="#f7d795"/><path d="M25 65v20h85V22h125" fill="none" stroke="#bdc9b0"/><rect x="142" y="12" width="58" height="24" rx="5" fill="#c6a06d" stroke="#e3c28b"/><g fill="none" stroke="#d3dec5"><path d="M137 23v37q0 20-12 10l4-7"/><path d="M172 36v37q0 20-12 10l4-7"/><path d="M210 23v37q0 20 12 10l-4-7"/></g></svg><span>Убийца толстолобика · прессованный технопланктон · три крючка · светлячок</span>',T.append(E),T.querySelector("#floatDepth").oninput=te=>{l.configure({depth:Number(te.target.value)}),fe()},g.hidden=!0;const b=()=>{d=!1,l.holding=!1,f.hidden=!0,document.body.classList.remove("floatView","seaView"),g.hidden=!0},C=te=>{l.settings.mode!==te&&(T.open=!1),l.setMode(te),d=!0,f.hidden=!1,document.body.classList.add("floatView"),document.body.classList.toggle("seaView",te==="sea"),i(),fe()};h.onclick=()=>C("whip");const w=document.createElement("button");w.id="navSilverCarp",w.textContent="♧ Ловля толстолобика",w.onclick=()=>C("silver"),document.getElementById("mainNav").append(w);const I=document.createElement("button");I.id="navSeaFishing",I.textContent="⚓ Морская рыбалка",I.onclick=()=>C("sea"),document.getElementById("mainNav").append(I),f.querySelector("#floatExit").onclick=b,M.onclick=()=>C("silver"),y.querySelector("#loadSilverOnBoat").onclick=()=>{const te=y.querySelector("select").value;if(!s()||!r(te)){y.querySelector("output").textContent="Выберите свободный от карповой снасти бункер.";return}l.loadOnBoat(te)&&(b(),o(),ae())},y.querySelector("#unloadSilverFromBoat").onclick=()=>{l.carrier=null,o(),ae()},g.onclick=()=>{l.bedDepth=n(hi(l.aim,l.settings.distance,l.settings.mode)),l.cast(),T.open=!1,fe()},f.querySelector("#floatCarp").onclick=()=>{b(),t()};const N=f.querySelector("#floatHold"),F=f.querySelector("#floatStrike");let B=null,Y=null;const O=F.parentElement;O.classList.add("floatFightActions"),f.insertBefore(O,f.querySelector('[role="status"]'));function j(){u||(["waiting","nibble","bite"].includes(l.phase)&&l.strike(),l.phase==="fighting"&&(l.holding=!0),fe())}F.onpointerdown=te=>{l.settings.mode!=="whip"||u||(te.preventDefault(),B=te.pointerId,F.setPointerCapture(te.pointerId),j())};const ue=te=>{te.pointerId===B&&(B=null,l.holding=!1,fe())};for(const te of["pointerup","pointercancel","lostpointercapture"])F.addEventListener(te,ue);F.onclick=()=>{l.settings.mode!=="whip"&&!u&&(l.strike(),fe())},N.onpointerdown=te=>{u||l.phase!=="fighting"||(te.preventDefault(),Y=te.pointerId,N.setPointerCapture(te.pointerId),l.holding=!0,fe())};const ie=te=>{te.pointerId===Y&&(Y=null,l.holding=!1,fe())};for(const te of["pointerup","pointercancel","lostpointercapture"])N.addEventListener(te,ie);for(const te of[F,N])te.onkeydown=xe=>{[" ","Enter"].includes(xe.key)&&(xe.preventDefault(),!(xe.repeat||u)&&(te===N?l.phase==="fighting"&&(l.holding=!0):l.settings.mode!=="whip"?l.strike():j(),fe()))},te.onkeyup=xe=>{[" ","Enter"].includes(xe.key)&&(xe.preventDefault(),l.holding=!1,fe())};window.addEventListener("blur",()=>{B=Y=null,l.holding=!1,fe()});for(const te of["pointerdown","pointerup","pointercancel","contextmenu"])f.addEventListener(te,xe=>{xe.stopPropagation(),te==="contextmenu"&&xe.preventDefault()});f.addEventListener("keydown",te=>{[" ","Enter"].includes(te.key)&&te.stopPropagation()});function ae(){const te=l.carrier?.side;M.hidden=d||!te&&!l.anchor,M.textContent=te?"Толстолобик · в "+(te==="single"?"бункере":te==="left"?"левом бункере":"правом бункере")+" · завезите и откройте бункер":l.phase==="bite"?"🔔 Толстолобик · поклёвка!":"Толстолобик · снасть на воде · ловить",M.classList.toggle("bite",l.phase==="bite")}function fe(){if(ae(),!d)return;const te=l.settings.mode==="silver",xe=l.settings.mode==="sea",q=te||xe,K=["ready","caught","lost"].includes(l.phase);f.dataset.phase=l.phase,p.hidden=x.hidden=!K,y.hidden=!te||!K,y.querySelector("#unloadSilverFromBoat").hidden=!l.carrier,y.querySelector("#loadSilverOnBoat").disabled=u||["casting","fighting"].includes(l.phase);const ve=y.querySelector("select");if(ve.dataset.count!==String(s())){ve.dataset.count=String(s()),ve.replaceChildren();for(const[ce,le]of s()===1?[["single","Бункер"]]:[["left","Левый бункер"],["right","Правый бункер"]])ve.add(new Option(le,ce))}if(_.max=xe?"300":te?"70":"12",_.value=String(l.settings.distance),_.disabled=u||["casting","fighting"].includes(l.phase),x.querySelector("output").textContent=l.settings.distance+" м",f.querySelector("header b").textContent=xe?"Морская рыбалка · пеленгас":te?"Толстолобик · убийца толстолобика":"Маховая удочка",T.dataset.mode!==l.settings.mode){T.dataset.mode=l.settings.mode;for(const[ce,le]of[["floatBait",xe?cu:te?ts:La],["floatType",xe?[["sea-rig","Два поплавка у крючков"]]:te?[["tech","Крупный со светлячком"]]:lu],["floatLeader",(q?[.2,.22,.25,.28,.3,.35,.4,.45]:[.08,.1,.12,.14,.16,.18,.2,.22,.25]).map(re=>[re,re.toFixed(2)+" мм"])],["floatHook",(q?[6,4,2]:uu).map(re=>[re,"№ "+re])]]){const re=T.querySelector("#"+ce);re.replaceChildren();for(const[oe,be]of le)re.add(new Option(be,String(oe)))}}L.hidden=!te,E.hidden=!te,L.querySelector("select").value=l.settings.color,m.value=String(l.aim),p.querySelector("output").textContent=l.aim===0?"Прямо":Math.abs(l.aim)+"° "+(l.aim<0?"влево":"вправо"),m.disabled=u||!["ready","caught","lost"].includes(l.phase);const Me=l.phase,Te={ready:xe?"Морская снасть: грузило, 2 крючка с поплавками и нереис. Забросьте.":te?"Забросьте снасть. Технопланктон создаёт кормовое облако.":"Забросьте возле берега. Удочка без колец и катушки.",casting:"Заброс…",waiting:xe?"Морская снасть на дне. Следите за кончиком удилища.":l.anchor?"Снасть завезена корабликом. Следите за поплавком.":"Следите за поплавком.",nibble:xe?"Кончик удилища дрожит. Подождите…":"Поплавок шевелится. Подождите…",bite:xe?"Потяжка — подсекайте!":l.age<.45?"Поплавок уходит под воду — подсекайте!":"Поплавок ушёл под воду — подсекайте!",fighting:q?"Удерживайте кнопку, чтобы тянуть. На сильном рывке отпускайте, снижая натяжение.":l.holding?l.relief?"Рыба рвётся — снасть автоматически ослабляет натяжение.":"Тянете рыбу — продолжайте удерживать эту кнопку.":"Отпустили — снасть отдыхает. Удерживайте ту же кнопку, чтобы продолжить.",caught:`${Jn(l.fish)?.name||"Улов"} · ${fr(l.weight)}${l.kind==="turtle"?" · отпущена":l.kind==="crayfish"?" · отпущен":l.kind==="debris"?" · находка":" · пойман!"}`,lost:l.reason};f.classList.toggle("floatCaught",Me==="caught");const We=f.querySelector(".floatCatchImage");We.hidden=Me!=="caught"||u,Me==="caught"&&ld(We,l.fish,Jn(l.fish)?.name||"Улов");const $e=!["casting","fighting"].includes(Me)&&!u;T.querySelector("fieldset").disabled=!$e;for(const[ce,le]of[["floatBait","bait"],["floatType","floatType"],["floatLeader","diameter"],["floatHook","hook"],["floatDepth","depth"]])T.querySelector("#"+ce).value=String(l.settings[le]);T.querySelector("#floatDepthValue").textContent=l.settings.depth.toFixed(1)+" м · дно "+n(S()).toFixed(1)+" м",T.querySelector("summary").textContent=((xe?cu:te?ts:La).find(ce=>ce[0]===l.settings.bait)?.[1]||"Насадка")+" · "+l.settings.depth.toFixed(1)+" м · "+l.settings.diameter.toFixed(2)+" мм · №"+l.settings.hook,f.querySelector('[role="status"]').textContent=u?"Карповая снасть требует внимания. Поплавочная рыбалка приостановлена.":Te[Me],g.hidden=u||!["ready","caught","lost"].includes(Me),F.hidden=u||!["waiting","nibble","bite",...q?[]:["fighting"]].includes(Me),F.textContent=q?"Подсечь!":Me==="fighting"?"Тянуть · удерживайте":"Подсечь · удерживайте",F.classList.toggle("held",!q&&l.holding),F.setAttribute("aria-pressed",String(!q&&l.holding)),N.hidden=u||!q||Me!=="fighting",N.classList.toggle("held",l.holding),N.textContent="Тянуть · удерживайте",N.setAttribute("aria-pressed",String(l.holding));const U=f.querySelector("meter");U.hidden=!["waiting","nibble","bite","fighting"].includes(Me)||u,U.style.visibility=Me==="fighting"?"visible":"hidden",U.value=l.tension,U.setAttribute("aria-label","Натяжение "+Math.round(l.tension)+" процентов"),f.querySelector("#floatCarp").hidden=!u}return{engine:l,exit:b,loadForBoat(te){return te===null?(l.carrier=null,o(),fe(),!0):!s()||!r(te)||!l.loadOnBoat(te)?!1:(b(),o(),ae(),!0)},deployFromBoat(te,xe){if(l.carrier?.side!==te)return!1;l.bedDepth=n(xe);const q=l.deployFromBoat(te,xe);return q&&(c={side:te,x:xe.x,z:xe.z,a:xe.a||0,at:performance.now()/1e3},o(),fe()),q},resumeLive(te){if(!(!te?.engine||!["ready","casting","waiting","nibble","bite","fighting","caught","lost"].includes(te.engine.phase))){te.active&&C(l.settings.mode);for(const xe of["biteOrigin","biteTarget","phase","age","wait","progress","tension","slack","fish","weight","kind","rig","aim","castAim","relief","overload","manualStress","reason","bedDepth"])xe in te.engine&&(l[xe]=te.engine[xe]);l.holding=!1,fe()}},get active(){return d},tick(te,xe){u=!!xe;const q=d||l.anchor&&["waiting","nibble","bite"].includes(l.phase),K=l.phase;l.tick(q?te:0,u||!q),K!=="bite"&&l.phase==="bite"&&!d&&a(),fe()},get sceneState(){return{carrier:l.carrier,deployed:!!l.anchor&&["waiting","nibble","bite"].includes(l.phase),deployment:c,target:l.anchor||hi(["ready","caught","lost"].includes(l.phase)?l.aim:l.castAim,(l.rig||l.settings).distance,l.settings.mode),active:d&&!u,phase:l.phase,rig:l.rig||l.settings,age:l.age,holding:l.holding,weight:l.weight,tension:l.tension}}}}function nb(){let i=null,e=!0,t=0,n="";try{e=localStorage.getItem("camarad-drag-audio")!=="off"}catch{}const s=()=>{try{const o=window.AudioContext||window.webkitAudioContext;!i&&o&&(i=new o),i?.resume()}catch{}};window.addEventListener("pointerdown",s);const r=()=>{const o=document.querySelector("#sceneSettings form");if(!o||document.getElementById("dragSound"))return;const a=document.createElement("label");a.innerHTML='<input id="dragSound" type="checkbox"> Звук фрикциона',o.insertBefore(a,o.lastElementChild);const l=a.querySelector("input");l.checked=e,l.onchange=()=>{e=l.checked;try{localStorage.setItem("camarad-drag-audio",e?"on":"off")}catch{}}};return r(),new MutationObserver(r).observe(document.body,{childList:!0,subtree:!0}),{update(o){const a=o?.splashSerial?String(o.id)+":"+o.splashSerial:"",l=a&&a!==n;if(l&&e&&i?.state==="running"&&(n=a),!e||!i||i.state!=="running"||!l&&(!["fighting","biting"].includes(o?.phase)||o.phase==="fighting"&&(o.tension<70||o.surge<.5)))return;const c=i.currentTime,d=Math.max(.025,.11-(o.tension-70)*.0018);if(c-t<d)return;t=c;const u=i.createBuffer(1,Math.ceil(i.sampleRate*(l?.45:.022)),i.sampleRate),h=u.getChannelData(0);for(let p=0;p<h.length;p++)h[p]=(Math.random()*2-1)*Math.exp(-p/(i.sampleRate*(l?.11:.003)));const f=i.createBufferSource(),g=i.createBiquadFilter(),v=i.createGain();f.buffer=u,g.type="bandpass",g.frequency.value=l?650:2300,g.Q.value=.9,v.gain.value=l?.32:.16,f.connect(g),g.connect(v),v.connect(i.destination),f.start(),f.onended=()=>{f.disconnect(),g.disconnect(),v.disconnect()}}}}const io=(i,e,t)=>Math.max(e,Math.min(t,i));function ib(i,e,t,{surge:n=0,weight:s=0,phase:r="towing",age:o=0}={}){const a=e.a||0,l=Math.abs(e.speed||0),c=(e.length||.8)/2+.02,d=e.x-c*Math.sin(a),u=e.z-c*Math.cos(a),h=io(s/12,0,1),f=r==="fighting",g=i&&["x","z","vx","vz","stretch","stretchVelocity"].every(y=>Number.isFinite(i[y]))?{...i}:{x:d-1.2*Math.sin(a),z:u-1.2*Math.cos(a),vx:0,vz:0,stretch:0,stretchVelocity:0,lastSpeed:l},v=io((l-(g.lastSpeed??l))/Math.max(.001,t),-20,20),p=io(Math.min(.12,l*.016)+(f?n*(.09+h*.19):0)+Math.max(0,v)*.006,0,.38),m=Math.max(1,Math.ceil(t*120)),x=t/m,_=Math.sin(o*2.8)*n*h*.27+(l>.04?Math.sin(o*10)*.035:0);for(let y=0;y<m;y++){g.stretchVelocity+=((p-g.stretch)*100-g.stretchVelocity*8)*x,g.stretch=io(g.stretch+g.stretchVelocity*x,0,.42),g.stretch===0&&g.stretchVelocity<0&&(g.stretchVelocity=0);const M=1.2+g.stretch,S=Math.sqrt(Math.max(.1,M*M-_*_)),T=d-S*Math.sin(a)+_*Math.cos(a),L=u-S*Math.cos(a)-_*Math.sin(a);g.vx+=((T-g.x)*90-g.vx*16)*x,g.vz+=((L-g.z)*90-g.vz*16)*x,g.x+=g.vx*x,g.z+=g.vz*x;const E=g.x-d,b=g.z-u,C=Math.hypot(E,b);C>M&&(g.x=d+E/C*M,g.z=u+b/C*M)}return g.lastSpeed=l,g}function sb(i,e,t,n,{stretch:s=0,speed:r=0,surge:o=0}={}){const a=e.x-i.x,l=e.z-i.z,c=Math.max(.001,Math.hypot(a,l)),d=Math.sin(Math.PI*t),u=io(s/.35,0,1),h=d*((.025+.065*(1-u))*Math.sin(n*3.2-t*4.8)+o*.025*Math.sin(n*7-t*5)),f=d*(r>.1?-.012:-.055)*(1-u*.65);return{x:i.x+a*t+l/c*h,y:i.y+(e.y-i.y)*t+f,z:i.z+l*t-a/c*h}}const Wa=[{id:"tiger",name:"Тигровый",color:"#9bc940"},{id:"silver",name:"Серебро",color:"#c9d5dc"},{id:"redhead",name:"Красная голова",color:"#eee7da"}],Rr=[{id:"pike",name:"Щука",chance:.7,min:1.5,max:10,cap:18},{id:"zander",name:"Судак",chance:.27,min:1.2,max:7,cap:12},{id:"perch",name:"Окунь",chance:.03,min:.8,max:2.2,cap:3}];function so(i){return Rr.find(e=>e.id===i)||Rr[0]}function rb(i=Math.random){let e=i();for(const t of Rr)if(e-=t.chance,e<0)return t;return Rr.at(-1)}class ob{constructor(e=Math.random,t=()=>{}){this.random=e,this.onEvent=t,this.reset()}reset(){this.fish="pike",this.tow=null,this.attached=!1,this.clipOpen=!1,this.lure="tiger",this.phase="empty",this.weight=0,this.energy=1,this.age=0,this.travelled=0,this.wait=0,this.catches=[],this.landing=null,this.serial=0}attach(e){return!Wa.some(t=>t.id===e)||this.phase==="fighting"?!1:(this.fish="pike",this.tow=null,this.lure=e,this.attached=!0,this.clipOpen=!1,this.phase="towing",this.weight=0,this.energy=1,this.recoveredFight=!1,this.idleTime=0,this.age=this.travelled=0,this.wait=18+this.random()*32,!0)}release(){const e=this.phase==="fighting";this.attached=!1,this.clipOpen=!0,this.phase=e?"lost":"empty",this.landing&&(this.landing.phase=this.phase),this.weight=0,this.onEvent(e?"Снасть отцеплена. Рыба сошла":"Центральный сброс открыт")}close(){this.clipOpen=!1,this.onEvent("Центральный сброс закрыт")}get surge(){return this.phase==="fighting"?Math.min(1,Math.max(0,Math.sin(this.age*2.1)+.4*Math.sin(this.age*5.3)))*(.4+this.energy*.6):0}get motion(){if(this.phase!=="fighting")return{yaw:0,roll:0,pitch:0,heave:0};const e=Math.min(1,this.weight/12),t=Math.max(0,Math.sin(this.age*1.45+.4))**4*(.5+this.surge*.5);return{yaw:Math.sin(this.age*1.6)*this.surge*(.06+e*.55),roll:Math.sin(this.age*1.6)*this.surge*e*.1,pitch:-t*e*.42,heave:-t*e*.055}}get sidePull(){if(this.phase!=="fighting")return 0;const e=Math.min(1,this.weight/12),t=Math.max(0,Math.sin(this.age*2.35+.7))**3;return Math.sin(this.age*.83+1.1)*t*this.surge*(.12+e*.85)}get pull(){return this.motion.yaw+this.sidePull*.75}get load(){return this.phase==="fighting"?Math.min(.85,.2+this.weight*.045+this.surge*.22):0}tick(e,t,n){const s=Math.max(0,Math.min(.25,e));if(!this.attached&&this.phase!=="caught")return;this.age+=s;const r=Math.abs(t.speed||0),o=r>.2;if(this.tow=ib(this.tow,t,s,{surge:this.surge,weight:this.weight,phase:this.phase,age:this.age}),this.phase==="towing"&&o){if(this.travelled+=r*s,this.wait-=s,this.travelled>12&&this.wait<=0){this.phase="fighting";const a=rb(this.random);this.fish=a.id,this.weight=Math.round((a.min+this.random()*(a.max-a.min))*10)/10,this.energy=1,this.landing={id:"trolling-"+ ++this.serial,homeX:n.x,homeZ:n.z,x:t.x,z:t.z,phase:"fighting",fish:this.fish,weight:this.weight},this.onEvent("Поклёвка! "+so(this.fish).name+" на троллинге")}}else if(this.phase==="fighting"){const a=r>.025||Math.abs(t.motorPower||0)>.05;this.idleTime=a?0:(this.idleTime||0)+s,a?this.energy=Math.max(0,this.energy-s*(.006+r*.012)):this.idleTime>3&&(this.energy=Math.min(1,this.energy+s*.02)),Math.hypot(t.x-n.x,t.z-n.z)<3&&r<.6&&this.energy<(this.recoveredFight?.1:.55)&&(this.phase="caught",this.attached=!1,this.energy=0,this.landing&&(this.landing.phase="caught"),this.landing?.netCalled||(this.requestNet(n),this.onEvent("Подсак!")),this.onEvent(so(this.fish).name+" у берега — напарник готовит подсак"))}else if(this.phase==="caught")if(["scooping","carrying","done"].includes(this.landing?.netStage)){if(!this.landing.catchRecorded){this.landing.catchRecorded=!0;const l={id:this.landing.id,fish:this.fish,weight:this.weight,weighed:!!this.landing.weighed};this.catches.unshift(l),this.catches=this.catches.slice(0,20),this.onCatch?.(l)}}else this.energy=Math.min(1,this.energy+s*.025),this.energy>=.2&&(this.phase="fighting",this.attached=!0,this.recoveredFight=!0,this.idleTime=0,this.landing&&(this.landing.phase="fighting"),this.onEvent("Рыба восстановила силы и снова сопротивляется"))}requestNet(e={x:0,z:8}){return this.landing||(this.landing={id:"trolling-"+ ++this.serial,homeX:e.x,homeZ:e.z,x:e.x,z:e.z,phase:this.phase,fish:this.fish,weight:this.weight}),this.landing.phase=this.phase,gp(this.landing,void 0,this.random)}acknowledge(){if(this.landing?.weighing)return!1;["caught","lost"].includes(this.phase)&&(this.phase="empty")}markWeighed(e){if(this.landing?.id!==e||!this.landing.weighed)return!1;const t=this.catches.find(n=>n.id===e);return t&&(t.weighed=!0),!0}snapshot(){return{fish:this.fish,tow:this.tow,sidePull:this.sidePull,attached:this.attached,clipOpen:this.clipOpen,lure:this.lure,phase:this.phase,weight:this.weight,energy:this.energy,recoveredFight:!!this.recoveredFight,idleTime:this.idleTime||0,age:this.age,travelled:this.travelled,wait:this.wait,catches:this.catches,landing:this.landing,serial:this.serial}}restore(e){!e||!Wa.some(t=>t.id===e.lure)||(this.attach(e.lure),this.fish=Rr.some(t=>t.id===e.fish)?e.fish:"pike",this.tow=e.tow&&["x","z","vx","vz","stretch","stretchVelocity"].every(t=>Number.isFinite(e.tow[t]))?{...e.tow,stretch:Math.max(0,Math.min(.42,e.tow.stretch))}:null,this.clipOpen=!!e.clipOpen,this.attached=!!e.attached&&!this.clipOpen,this.phase=["empty","towing","fighting","caught","lost"].includes(e.phase)?e.phase:"empty",this.recoveredFight=!!e.recoveredFight,this.idleTime=Math.max(0,Number(e.idleTime)||0),this.weight=Math.max(0,Math.min(so(this.fish).cap,Number(e.weight)||0)),this.energy=Math.max(0,Math.min(1,Number(e.energy)||0)),this.age=Math.max(0,Number(e.age)||0),this.travelled=Math.max(0,Number(e.travelled)||0),this.wait=Math.max(0,Math.min(60,Number(e.wait)||0)),this.serial=Math.max(0,Number(e.serial)||0),this.landing=e.landing&&Number.isFinite(e.landing.homeX)?{...e.landing,fish:this.fish,phase:this.phase,netDelay:Math.max(1,Math.min(12,e.landing.netDelay||2.5))}:null,this.catches=(Array.isArray(e.catches)?e.catches:[]).filter(t=>Rr.some(n=>n.id===t.fish)&&Number.isFinite(t.weight)&&t.weight>0&&t.weight<=so(t.fish).cap).slice(0,20),this.phase==="fighting"&&!this.attached&&(this.phase="lost"))}}const ab=3.3,lb=5.4;function cb(i,e){return!i||i.phase!=="caught"||i.netStage!=="done"||i.weighing?!1:(i.weighing=!0,i.weighStarted=e,!0)}function il(i,e){if(!i?.weighing)return{active:!1,lift:0,reveal:!!i?.weighed,packing:0};const t=Math.max(0,e-i.weighStarted),n=s=>(s=Math.max(0,Math.min(1,s)),s*s*(3-2*s));return{active:t<lb,lift:.48*n((t-1)/1.5)*(1-n((t-4)/1.4)),reveal:t>=ab,packing:n(t),age:t}}function ub(i,e){if(!i?.weighing)return!1;e<i.weighStarted&&(i.weighStarted=e);const t=il(i,e),n=t.reveal&&!i.weighed;return t.reveal&&(i.weighed=!0),t.active||(i.weighing=!1),n}function bp(i,e,t,n=()=>{}){const s=document.createElement("div");s.className="trophyCare",s.hidden=!0,s.innerHTML='<button data-care="weigh">Взвесить</button><button data-care="treat">Антисептик</button><button data-care="release">Отпустить</button><output aria-live="polite"></output>',i.append(s);const r=s.querySelector("output"),o=s.querySelector('[data-care="weigh"]');let a=null;return o.onclick=()=>{const l=e();cb(l,performance.now()/1e3)&&(r.textContent="Укладываем рыбу в сумку для взвешивания…")},s.querySelector('[data-care="treat"]').onclick=()=>{const l=e();l&&(l.treated=!0,l.careAt=performance.now()/1e3,r.textContent="Место прокола обработано антисептиком")},s.querySelector('[data-care="release"]').onclick=()=>{const l=e();l&&!l.weighing&&(l.released=!0,t())},{update(){const l=e();s.hidden=!l||l.phase!=="caught"||l.netStage!=="done",l?.id!==a&&(a=l?.id,r.textContent=l?.weighed?"Вес: "+l.weight.toFixed(1)+" кг":""),ub(l,performance.now()/1e3)&&n(l),o.disabled=!!l?.weighing,o.textContent=l?.weighing?"Взвешивание…":l?.weighed?"Взвесить ещё раз":"Взвесить";for(const c of s.querySelectorAll('[data-care="treat"],[data-care="release"]'))c.disabled=!!l?.weighing;l?.weighed&&l.weighing?r.textContent="На весах: "+l.weight.toFixed(1)+" кг":l?.weighing&&performance.now()/1e3-l.weighStarted>1&&(r.textContent="Поднимаем сумку — ждём показания весов…")}}}function db({engine:i,onChange:e,onSpeak:t,onRelease:n=()=>{},onNet:s=()=>{},getHome:r=()=>({x:0,z:8})}){let o=i.lure;const a=document.querySelector("#baitStep .quickRig"),l=[...a.children],c=document.createElement("div");c.className="rigKindTabs",c.innerHTML='<button type="button" aria-pressed="true">Карповая</button><button type="button" aria-pressed="false">Троллинг</button>',a.prepend(c);const d=[];function u(y){const M=document.createElement("section");M.className="trollingPrep",M.innerHTML='<h3>Троллинговая снасть</h3><p>Резинка 0,5 м · флюорокарбон 0,5 м · защитный поводок 0,2 м</p><div class="trollLures" role="group" aria-label="Выбрать воблер"></div><button class="trollAttach" type="button">Прицепить к центральному сбросу</button><p class="trollState" role="status"></p>',y.append(M);for(const S of Wa){const T=document.createElement("button");T.type="button",T.textContent=S.name,T.dataset.lure=S.id,T.onclick=()=>{o=S.id,_()},M.querySelector(".trollLures").append(T)}return M.querySelector(".trollAttach").onclick=()=>{i.attached?(n(),i.release()):i.attach(o)&&t("Троллинговая снасть закреплена"),e(),_()},d.push(M),M}const h=u(a);h.hidden=!0,c.querySelectorAll("button").forEach((y,M)=>y.onclick=()=>{l.forEach(S=>S.hidden=M===1),h.hidden=M===0,c.querySelectorAll("button").forEach((S,T)=>S.setAttribute("aria-pressed",String(T===M)))});const f=document.createElement("aside");f.id="trollPopup",f.hidden=!0,f.innerHTML='<button class="closeTroll" aria-label="Свернуть троллинг">−</button>',document.body.append(f),u(f),f.querySelector(".closeTroll").onclick=()=>f.hidden=!0;const g=document.createElement("button");g.textContent="Троллинг",g.id="navTrolling",g.onclick=()=>{f.hidden=!f.hidden,_()},document.getElementById("mainNav").append(g);const v=document.createElement("div");v.className="switchBox centralControl",v.innerHTML='<button id="centralRelease" type="button" aria-pressed="false">Ц</button><span>Центр</span>',document.getElementById("remoteExtras").append(v),v.querySelector("button").onclick=()=>{i.clipOpen?i.close():(n(),i.release()),e(),_()};const p=document.createElement("div");p.id="trollingBadge",p.hidden=!0,p.innerHTML='<span></span><button type="button" id="trollingCallNet">Подсак!</button>',document.body.append(p),p.querySelector("button").onclick=s;const m=document.createElement("section");m.id="trollingResult",m.hidden=!0,m.innerHTML='<b></b><div class="trollingFishPhoto"></div><button>Продолжить</button>',document.body.append(m),m.querySelector("button").onclick=()=>{i.acknowledge(),_()};const x=bp(m,()=>i.phase==="caught"?i.landing:null,()=>{i.acknowledge(),_()},y=>i.markWeighed(y.id));function _(){x.update(),m.classList.toggle("weighing",!!i.landing?.weighing);const y=so(i.fish).name;ld(m.querySelector(".trollingFishPhoto"),i.fish||"pike",y);for(const M of d){M.querySelectorAll("[data-lure]").forEach(T=>T.setAttribute("aria-pressed",String(T.dataset.lure===o)));const S=M.querySelector(".trollAttach");S.disabled=i.phase==="fighting",S.textContent=i.attached?"Отцепить снасть":"Прицепить к центральному сбросу",M.querySelector(".trollState").textContent=i.phase==="fighting"?y+" на крючке · управляйте корабликом к берегу":i.attached?"Снасть закреплена · общая длина 1,2 м":"Центральный сброс снизу на корме"}v.querySelector("button").setAttribute("aria-pressed",String(i.clipOpen)),p.hidden=i.phase!=="fighting"&&!(i.phase==="caught"&&i.landing?.netStage!=="done"),p.querySelector("span").textContent=y+" · нагрузка "+Math.round(i.load*100)+"% · утомление "+Math.round((1-i.energy)*100)+"% · к берегу",m.hidden=i.phase!=="caught",i.phase==="caught"&&!i.landing?.netCalled&&i.requestNet(r()),m.querySelector("button").disabled=i.phase==="caught"&&(i.landing?.netStage!=="done"||i.landing?.weighing),m.querySelector("b").textContent=y+(i.landing?.weighed?" · "+i.weight.toFixed(1)+" кг":" · вес ещё не измерен"),document.body.classList.toggle("trollingTrophy",i.phase==="caught")}return _(),{update:_,popup:f}}const hb=80;function Wh(i){const e=Math.max(0,Math.min(100,Number(i)||0));return e<=80?.5+3*(1-e/80)**1.5:.5-.1*(e-80)/20}function fb(i){let e=hb;try{const n=localStorage.getItem("camarad-turn-level");n!==null&&Number.isFinite(Number(n))&&(e=Math.max(0,Math.min(100,Number(n))))}catch{}i.turnRadius=Wh(e);function t(){const n=document.querySelector("#sceneSettings form");if(!n)return!1;const s=document.createElement("label");s.className="turnSetting",s.innerHTML='<span>Радиус поворота <output></output></span><input id="turnLevel" aria-label="Резкость поворота" type="range" min="0" max="100" step="1"><small>Меньше процентов — плавнее · 80% — обычный поворот</small>';const r=s.querySelector("input"),o=s.querySelector("output");r.value=e;function a(){e=Number(r.value),i.turnRadius=Wh(e),o.textContent=e+"% · ≈ "+i.turnRadius.toFixed(2)+" м";try{localStorage.setItem("camarad-turn-level",String(e))}catch{}}return r.oninput=a,a(),n.insertBefore(s,n.querySelector(":scope > button")),!0}if(!t()){const n=new MutationObserver(()=>{t()&&n.disconnect()});n.observe(document.body,{childList:!0})}return{get level(){return e}}}function pb(){if(typeof document.createElement!="function")return{text:()=>"Подсак!",play:async()=>!1,stop(){}};const i=new Map,e=["Подсак!","Подсак!","Подсак!"];let t=null,n=null,s=null,r=null,o=null;try{const p=JSON.parse(localStorage.getItem("camarad-net-texts"));Array.isArray(p)&&p.slice(0,3).forEach((m,x)=>{typeof m=="string"&&m.trim()&&(e[x]=m.slice(0,100))})}catch{}const a=new Promise(p=>{if(!globalThis.indexedDB){p();return}const m=indexedDB.open("camarad-user-audio",1);m.onupgradeneeded=()=>m.result.createObjectStore("netCalls"),m.onerror=()=>p(),m.onsuccess=()=>{t=m.result;const x=t.transaction("netCalls"),_=x.objectStore("netCalls");for(let y=0;y<3;y++){const M=_.get(y);M.onsuccess=()=>{M.result instanceof Blob&&i.set(y,M.result)}}x.oncomplete=()=>{d(),p()},x.onerror=()=>p()}});let l=null,c=null;function d(){if(l)for(const p of l.querySelectorAll("[data-tier]")){const m=Number(p.dataset.tier);p.querySelector(".recordState").textContent=i.has(m)?"Своя запись сохранена":"Системный голос",p.querySelector(".recordMic").textContent=s?.tier===m?"■ Стоп":"🎙 Записать",p.querySelector(".recordPlay").disabled=!i.has(m)}}function u(p,m){if(i.set(p,m),t){const x=t.transaction("netCalls","readwrite");x.objectStore("netCalls").put(m,p),x.onerror=()=>{c&&(c.textContent="Не удалось сохранить запись в хранилище. Она доступна до закрытия игры.")}}d()}function h(){n&&(n.pause(),n.onended?.(),n=null)}async function f(p,m=1){await a;const x=i.get(p);return x?(h(),new Promise(_=>{const y=URL.createObjectURL(x),M=new Audio(y);n=M,M.volume=Math.max(0,Math.min(1,m));const S=T=>{URL.revokeObjectURL(y),n===M&&(n=null),_(T)};M.onended=()=>S(!0),M.onerror=()=>S(!1),M.play().catch(()=>S(!1))})):!1}async function g(p){if(s){s.recorder.stop();return}if(!navigator.mediaDevices?.getUserMedia||!globalThis.MediaRecorder){c.textContent="Запись недоступна в этом браузере. Используйте HTTPS, localhost или Android-приложение.";return}try{r=await navigator.mediaDevices.getUserMedia({audio:!0});const m=new MediaRecorder(r),x=[];s={recorder:m,tier:p},m.ondataavailable=_=>{_.data.size&&x.push(_.data)},m.onstop=()=>{clearTimeout(o),r?.getTracks().forEach(_=>_.stop()),r=null,s=null,x.length&&u(p,new Blob(x,{type:m.mimeType||"audio/webm"})),c.textContent="Запись сохранена на этом устройстве.",d()},m.start(),o=setTimeout(()=>{m.state==="recording"&&m.stop()},8e3),c.textContent="Говорите. До 8 секунд; нажмите «Стоп», чтобы закончить.",d()}catch{c.textContent="Нет доступа к микрофону. Разрешите его в настройках приложения или браузера.",r?.getTracks().forEach(m=>m.stop()),s=null,d()}}function v(){const p=document.querySelector("#sceneSettings form");if(!(!p||document.getElementById("netRecordings"))){l=document.createElement("details"),l.id="netRecordings",l.innerHTML="<summary>Своя команда «Подсак!» · 3 варианта</summary><p>Повторные нажатия усиливают вызов. После 3 секунд ожидания — настойчивый, после 10 — громкий. Записи остаются на устройстве.</p>";for(const[m,x]of["Спокойный","Настойчивый","Громкий"].entries()){const _=document.createElement("section");_.dataset.tier=m;const y=document.createElement("b");y.textContent=m+1+". "+x;const M=document.createElement("input");M.type="text",M.maxLength=100,M.value=e[m],M.setAttribute("aria-label","Текст команды: "+x),M.oninput=()=>{e[m]=M.value.trim()||"Подсак!";try{localStorage.setItem("camarad-net-texts",JSON.stringify(e))}catch{}},_.append(y,M);for(const[T,L,E]of[["recordMic","🎙 Записать",()=>g(m)],["recordPlay","▶ Прослушать",()=>f(m)],["recordDelete","🗑 Удалить",()=>{i.delete(m),t&&t.transaction("netCalls","readwrite").objectStore("netCalls").delete(m),d()}]]){const b=document.createElement("button");b.type="button",b.className=T,b.textContent=L,b.onclick=E,_.append(b)}const S=document.createElement("small");S.className="recordState",_.append(S),l.append(_)}c=document.createElement("p"),c.setAttribute("role","status"),l.append(c),p.insertBefore(l,p.querySelector(":scope > button")),p.closest("dialog")?.addEventListener("close",()=>document.dispatchEvent(new Event("camarad-stop-recording"))),d()}}return document.addEventListener("camarad-stop-recording",()=>{s?.recorder.state==="recording"&&s.recorder.stop(),r?.getTracks().forEach(p=>p.stop())}),document.addEventListener("visibilitychange",()=>{document.hidden&&document.dispatchEvent(new Event("camarad-stop-recording"))}),v(),new MutationObserver(v).observe(document.body,{childList:!0,subtree:!0}),window.addEventListener("pagehide",()=>{h(),s?.recorder.state==="recording"&&s.recorder.stop(),r?.getTracks().forEach(p=>p.stop())}),{text:p=>e[p]||"Подсак!",play:f,stop:h}}function mb(){let i=!0;try{i=localStorage.getItem("camarad-voice")!=="off"}catch{}const e=pb(),t=[];let n=!1,s=0,r=-1/0,o=0;async function a(){if(!i||n||!t.length)return;const h=t.shift(),f=h.text;if(h.shout){const x=s;n=!0;const _=await e.play(h.tier,h.volume);if(x!==s||!i)return;if(n=!1,_){a();return}}if(h.shout&&window.AndroidVoice?.shout){window.AndroidVoice.shout(f,h.volume),a();return}if(window.AndroidVoice?.say){window.AndroidVoice.say(f),a();return}if(!window.speechSynthesis||!window.SpeechSynthesisUtterance)return;const g=s,v=new SpeechSynthesisUtterance(f),p=speechSynthesis.getVoices().filter(x=>x.lang.toLowerCase().startsWith("ru")),m=(h.shout?p.find(x=>/pavel|dmitri|yuri|maxim|павел|дмитрий|михаил|александр|\bmale\b/i.test(x.name||"")):null)||p[0];v.lang="ru-RU",m&&(v.voice=m),v.rate=h.shout?.84:.98,v.pitch=h.shout?.63:1,v.volume=h.volume,n=!0,v.onend=v.onerror=()=>{g===s&&(n=!1,a())},speechSynthesis.speak(v)}function l(h={}){if(!i)return;const f=Date.now();o=h.count||(f-r<6e3?o+1:1),r=f;const g=Math.max(Math.min(2,o-1),(h.elapsed||0)>10?2:(h.elapsed||0)>3?1:0);t.push({text:e.text(g),tier:g,shout:!0,volume:[.66,.84,1][g]}),a()}function c(h){if(!(!i||!h)){if(h==="Подсак!"){l();return}t.push({text:h,shout:!1,volume:.9}),a()}}function d(h){i=!!h;try{localStorage.setItem("camarad-voice",i?"on":"off")}catch{}i||(s++,t.length=0,n=!1,window.speechSynthesis?.cancel(),window.AndroidVoice?.stop(),e.stop())}function u(){const h=document.querySelector("#sceneSettings form");if(!h)return!1;if(document.getElementById("voiceFeedback"))return!0;const f=document.createElement("label");f.className="voiceSetting",f.innerHTML='<input type="checkbox" id="voiceFeedback"> Голосовые уведомления';const g=f.querySelector("input");return g.checked=i,g.onchange=()=>{d(g.checked),i&&c("Голосовые уведомления включены")},h.insertBefore(f,h.querySelector(":scope > button")),!0}if(!u()){const h=new MutationObserver(()=>{u()&&h.disconnect()});h.observe(document.body,{childList:!0})}return window.addEventListener("pagehide",()=>{s++,t.length=0,window.speechSynthesis?.cancel(),window.AndroidVoice?.stop(),e.stop()}),{say:c,shoutNet:l,setEnabled:d,get enabled(){return i}}}const wa={high:{name:"Высокое",pixelRatio:1.5},medium:{name:"Среднее",pixelRatio:1},low:{name:"Низкое",pixelRatio:.7}};function gb(i){let e="high";try{const r=localStorage.getItem("camarad-graphics-quality");Object.prototype.hasOwnProperty.call(wa,r)&&(e=r)}catch{}function t(){i.setPixelRatio(Math.min(devicePixelRatio||1,wa[e].pixelRatio))}function n(r){if(Object.prototype.hasOwnProperty.call(wa,r)){e=r,t();try{localStorage.setItem("camarad-graphics-quality",e)}catch{}window.dispatchEvent(new Event("camarad-quality-change"))}}function s(){const r=document.querySelector('.settingsPage[data-settings-page="1"]');if(!r)return!1;if(document.getElementById("graphicsQuality"))return!0;const o=document.createElement("label");o.className="graphicsQualitySetting",o.innerHTML='<span>Качество графики</span><select id="graphicsQuality" aria-label="Качество графики"><option value="high">Высокое</option><option value="medium">Среднее</option><option value="low">Низкое</option></select>',r.append(o);const a=o.querySelector("select");return a.value=e,a.onchange=()=>n(a.value),!0}if(t(),!s()){const r=new MutationObserver(()=>{s()&&r.disconnect()});r.observe(document.body,{childList:!0,subtree:!0})}return{set:n,get value(){return e},get name(){return wa[e].name}}}function Jt(i){return Math.max(1,Math.min(12,Math.floor((i+205)/36.666666666666664)+1))%3===0?.16:0}function xb(i,e,t){const n=e.geometry,s=new Mn(2200,2e3,120,120);s.translate(0,-1005,0),s.setAttribute("shoreFade",new Ge(new Float32Array(s.getAttribute("position").count).fill(1),1));const r=new J(new Mn(2200,100,40,4),new we({color:"#b9a985",roughness:.95}));r.name="sea-sandy-bank",r.rotation.x=-Math.PI/2,r.position.z=-45,i.add(r),r.visible=!1;let o=!1,a=[];return{sand:r,update(l){if(l!==o)if(o=l,l){a=t.map(c=>[c,c.visible]);for(const[c]of a)c.visible=!1;e.geometry=s}else{for(const[c,d]of a)c.visible=d;e.geometry=n}r.visible=o,r.position.y=Jt(he.x)}}}const vb=(i,e)=>i.left<e.right&&i.right>e.left&&i.top<e.bottom&&i.bottom>e.top;function yb(i,e,t,n,s=36){const r=(c,d)=>({left:c-s,right:c+s,top:d-s,bottom:d+s}),o=(c,d)=>c>=s&&c<=e-s&&d>=s&&d<=t-s&&!n.some(u=>vb(r(c,d),u));if(o(i.x,i.y))return{...i,moved:!1};let a=null,l=1/0;for(let c=0;c<=16;c++)for(let d=0;d<=14;d++){const u=s+(e-2*s)*c/16,h=s+(t-2*s)*d/14;if(!o(u,h))continue;const f=(u-i.x)**2+(h-i.y)**2;f<l&&(a={x:u,y:h,moved:!0},l=f)}return a||{x:e/2,y:t*.45,moved:!0,blocked:!0}}function _b(){let i=0,e=0;const t="#sceneSettings,#boatPreferences,#trainingPanel,#gpsPanel,#echoMonitor,#sonarDialog,#mainNav,.mission,#remoteExtras,#fishingPanel,#routeMission,#quickRigPopup,#trollPopup,#timeOfDay,#cameraView,#cameraZoom,#premiumTelemetry,#mobileBar,.panelRestore,.bottom>.panel";return{update(n,s,r,o,a,l=!0){if(!l){i=e=0;return}s.updateWorldMatrix(!0,!1);const c=s.getWorldPosition(new A);c.y+=.12;const d=c.clone().project(n);if(d.z<0||d.z>1)return;const u=(d.x+1)*r/2,h=(1-d.y)*o/2,f=[...document.querySelectorAll(t)].filter(x=>{const _=getComputedStyle(x);return _.display!=="none"&&_.visibility!=="hidden"}).map(x=>x.getBoundingClientRect()).filter(x=>x.width&&x.height),g=Math.min(Math.min(r,o)*.22,Math.max(Math.min(44,r*.09),.48*o/(2*Math.max(.5,c.distanceTo(n.position))*Math.tan(n.fov*Math.PI/360))+10)),v=yb({x:u,y:h},r,o,f,g),p=1-Math.exp(-a*5);i+=(v.x-u-i)*p,e+=(v.y-h-e)*p;const m=Math.tan(n.fov*Math.PI/360);n.rotateX(Math.atan(2*e/o*m)),n.rotateY(Math.atan(2*i/r*m*n.aspect)),n.updateMatrixWorld(),n.userData.boatFrame={target:v,offsetX:i,offsetY:e}}}}function Mb(i,e,t,n,s=hi(),r=null){const o=vt.smoothstep(e,1,5),a=Jt(he.x),l=Math.max(1,Math.min(2,1/Math.max(.2,e))),c=s.x<he.x-3.3?1:-1,d=new A(he.x-3.3+c*3.8,a+3.1*l,4+3*(l-1)),u=new A(he.x-3.3+c*.3,a+1.75,-2.5),h=new A(s.x,.12,-s.z);i.position.copy(d).lerp(u,o),i.up.set(0,1,0),i.fov=43,i.lookAt(h),i.updateProjectionMatrix();let f=c<0?.68:.32,g=.28;r&&f*t>r.left-25&&f*t<r.right+25&&g*n>r.top-30&&(r.width<t*.7?f=r.left>t/2?.22:.78:g=Math.max(.08,Math.min(.28,(r.top-30)/n)));const v=Math.tan(43*Math.PI/360);return i.rotateX(-Math.atan((1-2*g)*v)),i.rotateY(Math.atan((2*f-1)*v*i.aspect)),i.updateMatrixWorld(),{firstPerson:o>.92,t:o}}const bb=3.66,qh=[.05,.04,.03,.025,.02,.016,.012];function Sb(i,e=!1){const t=(i?.pumpAge??i?.fightAge??0)%5.2/5.2,n=t>=.46,s=a=>a*a*(3-2*a),r=n?1-s((t-.46)/.54):s(t/.46),o=(i?.surge||0)>.82;return{yaw:-(i?.fishSide||0)*.65,reelAngle:i?.reelAngle||0,lift:o?r*.6:r,angle:(25+(o?25:40)*r)*Math.PI/180,downstroke:n,reeling:e&&n&&!o}}function loadedRod(hand,pose,weight,tension,target){
 const delta=new A(target.x-hand.x,(target.y??0)-hand.y,target.z-hand.z);
 const reach=Math.hypot(delta.x,delta.z),yaw=Math.atan2(delta.x,delta.z);
 const load=Math.min(1,Math.max(0,tension*.88+Math.min(weight,28)*.009));
 const pitch=Math.max(.24,pose.angle||.4);
 const tipPitch=Math.atan2(delta.y-.65,Math.max(.35,reach-bb*.78));
 const bend=Math.min(1.65,(pitch-tipPitch)*(.63+.45*load));
 // The stiff handle stays raised; the working section turns toward the line.
 const out=[hand.clone()],right=new A(Math.cos(yaw),0,-Math.sin(yaw));
 const along=new A(Math.sin(yaw),0,Math.cos(yaw));
 const lateral=Math.min(.14,.08+.06*load);
 for(let j=1;j<=48;j++){
  const u=(j-.5)/48, flex=Math.max(0,(u-.13)/.87);
  const a=pitch-bend*flex**1.42;
  const tangent=along.clone().multiplyScalar(Math.cos(a));
  tangent.y=Math.sin(a);
  tangent.addScaledVector(right,lateral*(1-2.65*flex**1.5)).normalize();
  out.push(out.at(-1).clone().addScaledVector(tangent,bb/48))
 }
 return {points:out,bend}
}

function wb(i,e,t,n){const s=(.25+Math.min(1.2,t/30))*(.35+n*.9),r=Math.min(1.85,s*3),o=[new A(i.x,i.y,i.z)],a=48;let l=o[0].clone();for(let d=1;d<=a;d++){const u=(d-.5)/a,h=Math.max(0,(u-.18)/.82),f=e-r*h*h;l=l.clone().add(new A(0,Math.sin(f),Math.cos(f)).multiplyScalar(bb/a)),o.push(l)}const c=Math.min(...o.map(d=>d.y));if(c<.15){const d=.15-c;o.forEach((u,h)=>u.y+=d*(h/a)**2)}return{points:o,bend:s*3}}function Sp(){const i=new Ve;i.name="12ft-carp-rod-50mm-guides";const e=new we({color:"#202724",roughness:.36,metalness:.25}),t=new we({color:"#a8b3b0",metalness:.85,roughness:.23}),n=new we({color:"#1a2124",metalness:.35,roughness:.2}),s=new A(0,1,0),r=new A(0,0,1),o=[];for(let p=0;p<24;p++){const m=p/24,x=.007*(1-m)+.001,_=new J(new pt(x*.94,x,1,8),e);i.add(_),o.push(_)}const a=qh.map(p=>{const m=new Ve;m.userData.diameter=p;const x=new J(new St(p/2,.0018,6,24),t),_=new J(new St(p/2-.0018,.0013,4,24),n);return m.add(x,_),i.add(m),m}),l=new Ve;i.add(l);const c=new J(new pt(.033,.033,.052,24),t);c.rotation.x=Math.PI/2,l.add(c);const d=new Ve;d.position.x=-.04,l.add(d);const u=new J(new en(.012,.065,.012),t);u.position.y=-.024,d.add(u);const h=new J(new ft(.014,12,8),e);h.position.y=-.06,d.add(h);let f=null;const g=[];function v(p,m,x,_,y,goal){if(f=goal?loadedRod(p,m,x,_,goal):wb(p,m.angle,x,_),!goal&&m.yaw)for(const M of f.points)M.sub(p).applyAxisAngle(new A(0,1,0),m.yaw).add(p);i.userData.bend=f.bend;for(let M=0;M<o.length;M++){const S=f.points[M*2],T=f.points[M*2+2],L=T.clone().sub(S),E=o[M];E.position.copy(S).add(T).multiplyScalar(.5),E.scale.y=L.length(),E.quaternion.setFromUnitVectors(s,L.normalize())}g.length=0,a.forEach((M,S)=>{const T=[.26,.46,.63,.76,.86,.94,1][S],L=Math.min(47,Math.floor(T*48)),E=f.points[L],b=f.points[Math.min(48,L+1)],C=b.clone().sub(E).normalize(),w=new A(0,-1,0).addScaledVector(C,C.y).normalize(),I=qh[S]/2;M.position.copy(E).addScaledVector(w,I+.006),M.quaternion.setFromUnitVectors(r,C),g.push(M.position.clone())}),l.position.set(p.x,p.y-.075,p.z+.08),d.rotation.x=m.reelAngle||0}return{root:i,guides:a,guideCenters:g,update:v,get curve(){return f}}}function Eb(i){const e=new Ve;e.name="pelengas-two-hook-nereis-rig",i.add(e);const t=new we({color:"#59636a",roughness:.7,metalness:.4}),n=new we({color:"#f5dc39",roughness:.8}),s=new we({color:"#a15e48",roughness:.65}),r=new sn({color:"#d4d9ca",transparent:!0,opacity:.7}),o=new J(new Fo(.038,.14,18),t);o.rotation.z=Math.PI,o.position.y=-.42,e.add(o),e.add(new Qt(new Je().setFromPoints([new A(0,0,0),new A(0,-.42,0)]),r));const a=[];for(let l=0;l<2;l++){const c=new Ve;c.name="nereis-hook-"+(l+1),c.position.set(l?-.14:.14,-.11-l*.17,0),e.add(c);const d=new J(new ft(.023,14,10),n);d.position.y=.04,c.add(d);const u=new J(new St(.021,.003,7,24,Math.PI*1.7),t);c.add(u);const h=new J(new St(.006,.0018,5,14),t);h.position.set(.016,.026,0),c.add(h);const f=Array.from({length:18},(v,p)=>new A(Math.sin(p*.65)*.009,-p*.0045,.008+Math.cos(p*.5)*.003)),g=new J(new Ns(new br(f),20,.006,7,!1),s);c.add(g),e.add(new Qt(new Je().setFromPoints([new A(0,-.06-l*.17,0),c.position.clone().add(new A(0,.05,0))]),r)),a.push(c)}return{root:e,hooks:a,update(l,c,d){e.visible=!!l?.active&&l.rig?.mode==="sea",e.visible&&(e.position.set(c.x,-Math.max(.6,l.rig.depth||1)+.48,c.z),a.forEach((u,h)=>u.rotation.z=Math.sin(d*1.7+h)*.1))}}}function Tb(i,e){const t=new Ve;t.name="silver-carp-killer-tech-rig",i.add(t);const n=new we({color:"#8d9993",metalness:.8,roughness:.25}),s=new we({color:"#e8c581",roughness:1}),r=new J(new pt(.035,.035,.08,24),s);r.rotation.z=Math.PI/2,t.add(r);const o=new J(new pt(.002,.002,.17,10),n);o.rotation.z=Math.PI/2,t.add(o);for(const v of[-.065,0,.065]){const p=new Qt(new Je().setFromPoints([new A(v,0,0),new A(v+.02,-.14,.02)]),new sn({color:"#c6d0b9",transparent:!0,opacity:.6}));t.add(p);const m=new J(new St(.013,.002,6,20,Math.PI*1.65),n);m.position.set(v+.02,-.15,.02),t.add(m)}const a=new J(new pt(.01,.01,.065,16),new we({color:"#b7ff64",emissive:"#98ff25",emissiveIntensity:0,roughness:.3}));a.position.y=.255,e.add(a);const l=document.createElement("canvas");l.width=l.height=64;const c=l.getContext("2d"),d=c.createRadialGradient(32,32,0,32,32,32);d.addColorStop(0,"#ffffffcc"),d.addColorStop(1,"#ffffff00"),c.fillStyle=d,c.fillRect(0,0,64,64);const u=new us(new Oi({map:new xi(l),color:"#b4ff63",transparent:!0,opacity:0,depthWrite:!1,depthTest:!1}));u.position.y=.255,u.scale.set(.075,.035,1),e.add(u);const h=new Je,f=new Float32Array(420);h.setAttribute("position",new un(f,3));const g=new Gf(h,new Wu({color:"#cabc85",size:.025,transparent:!0,opacity:.22,depthWrite:!1,depthTest:!1}));return g.name="dissolving-tech-plankton-cloud",i.add(g),{root:t,plankton:r,cloud:g,glow:a,update(v,p,m){const x=v?.active&&v.rig?.mode==="silver";if(t.visible=g.visible=a.visible=u.visible=!!x,!x)return;const _=Math.min(2.5,v.rig.depth||1);t.position.set(e.position.x,-_,e.position.z),s.color.set(v.rig.color||"#ed6f89"),g.material.color.copy(s.color),r.scale.setScalar(Math.max(.4,1-(v.age||0)/250)),a.material.emissiveIntensity=.3+p*7,u.material.opacity=p*.22;for(let y=0;y<140;y++){const M=(m*.08+y*.037)%1,S=y*2.399+m*.08,T=.05+M*.5;f[y*3]=t.position.x+Math.cos(S)*T,f[y*3+1]=Math.max(-_-.7,-_+.1-M*.65),f[y*3+2]=t.position.z+Math.sin(S)*T}h.attributes.position.needsUpdate=!0}}}function Ab(i,e=null){const t=new Ve;t.name="whip-pole-without-guides-or-reel",i.add(t);const n=new we({color:"#252d26",roughness:.3,metalness:.25}),s=[];for(let p=0;p<28;p++){const m=.012*(1-p/28)+.001,x=new J(new pt(m*.95,m,1,10),n);t.add(x),s.push(x)}const r=new Ve;r.name="bite-float",i.add(r);const o=new J(new ft(.035,16,12),new we({color:"#f47724",roughness:.25}));o.scale.y=2,r.add(o);for(const[p,m]of[[.11,"#f8f4dd"],[.18,"#ff3928"]]){const x=new J(new pt(.009,.009,.07,10),new At({color:m}));x.position.y=p,r.add(x)}for(const p of[.075,.14]){const m=new J(new pt(.0105,.0105,.012,12),new At({color:"#151e18"}));m.position.y=p,r.add(m)}const a=new J(new ft(.014,12,8),new At({color:"#fbf879"}));a.position.y=.22,r.add(a);const l=new Qt(new Je().setFromPoints([new A,new A,new A]),new sn({color:"#d1ddc4",transparent:!0,opacity:.65}));i.add(l);const c=new J(new St(.18,.004,5,40),new At({color:"#d1dfd1",transparent:!0,opacity:.5}));c.rotation.x=Math.PI/2,i.add(c);const d=new A(0,1,0),u=kh();u.name="silver-carp-rig-in-hopper",e&&e.add(u),u.visible=!1;const h=kh();h.name="silver-rig-dropping-from-hopper",i.add(h),h.visible=!1;const f=Sp();i.add(f.root),f.root.name="heavy-float-and-sea-carp-rod";const g=Eb(i),v=Tb(i,r);return{root:t,float:r,line:l,ripple:c,tech:v,seaRig:g,seaRod:f,cargo:u,dropping:h,update(p,m,x,_,y=720,M=0,S=null){if(u.visible=!!p?.carrier&&!!e,u.visible){const O=p.carrier.side;u.position.set(O==="left"?-.11:O==="right"?.11:0,.22,-.13),u.userData.plankton.material.color.set(p.carrier.rig?.color||"#c9a377")}const T=p?.deployment,L=T?performance.now()/1e3-T.at:100;if(h.visible=L>=0&&L<1.2,h.visible){const O=Math.min(1,L/1.2),j=T.side==="left"?-.11:T.side==="right"?.11:0,ue=e?.scale.x||1;h.position.set(T.x+(Math.cos(T.a)*j-Math.sin(T.a)*.13)*ue*(1-O),.22*(e?.scale.y||1)-.48*O,T.z+(-Math.sin(T.a)*j-Math.cos(T.a)*.13)*ue*(1-O)),h.rotation.set(0,T.a,O*.7),h.userData.plankton.material.color.set(p.rig?.color||"#c9a377")}const E=!!p?.active||!!p?.deployed,b=p?.rig?.mode==="sea"||p?.rig?.mode==="silver";if(f.root.visible=!!p?.active&&b,g.update(p,p?.target||hi(),x),t.visible=!!p?.active&&!b,r.visible=l.visible=c.visible=E,!E){v.update(p,M,x);return}const C=p.phase==="casting"?Math.sin(Math.min(1,p.age/1.2)*Math.PI)*.9:p.phase==="fighting"?p.holding?.45:.15:.12;let w=m.clone();s.forEach((O,j)=>{const ue=w.clone(),ie=j/28,ae=p.target||hi(),fe=Math.atan2(ae.x-m.x,ae.z-m.z);w.add(new A(Math.sin(fe)*Math.cos(C-ie*ie*.13),Math.sin(C-ie*ie*.13),Math.cos(fe)*Math.cos(C-ie*ie*.13)).multiplyScalar(5/28)),O.position.copy(ue).add(w).multiplyScalar(.5);const te=w.clone().sub(ue);O.scale.y=te.length(),O.quaternion.setFromUnitVectors(d,te.normalize())}),b&&(f.update(m,S||{angle:C,reelAngle:p.holding?x*8:0},p.weight||2,(p.tension||20)/100,x,p.phase==="fighting"?p.target:null),w=f.curve.points.at(-1).clone());const I=p.rig?.floatType||"drop";o.scale.set(I==="pencil"?.4:I==="quill"?.25:1,I==="pencil"?2.8:I==="quill"?3.3:2,I==="pencil"?.4:I==="quill"?.25:1),o.material.color.set(I==="tech"?p.rig.color||"#ed6f89":I==="quill"?"#efe4bc":I==="pencil"?"#d0df32":"#f47724");const N=p.phase==="nibble"?Math.sin(x*12)*.045:0,F=p.target||hi();if(r.position.set(F.x,.02+N+Math.sin(x*2)*.008,F.z),r.rotation.z=p.phase==="nibble"?Math.sin(x*8)*.15:0,_){const O=_.position.distanceTo(new A(r.position.x,r.position.y,-r.position.z));r.scale.setScalar(Math.max(1,Math.min(p.rig?.mode!=="whip"?20:3,2*O*Math.tan(_.fov*Math.PI/360)*24/y/.3)))}const B=p.phase==="bite"?vt.smoothstep(p.age||0,0,.45):["fighting","caught"].includes(p.phase)?1:0;r.position.y=.02+Math.sin(x*2)*.008+N*r.scale.y-.36*r.scale.y*B,r.visible=E&&B<1&&p.rig?.mode!=="sea"&&!(L<.65),r.userData.submerged=B===1,c.material.depthTest=!1,c.renderOrder=300,r.traverse(O=>{O.material&&(O.material.depthTest=!1,O.renderOrder=301)}),c.position.set(r.position.x,.025,r.position.z),c.scale.setScalar(1+x%1*.5);const Y=l.geometry.attributes.position;[w,r.position.clone().add(new A(0,.18,0)),r.position.clone().add(new A(0,-Math.min(p.rig?.depth||1,6),0))].forEach((O,j)=>Y.setXYZ(j,O.x,O.y,O.z)),Y.needsUpdate=!0,v.update({...p,active:E},M,x)}}}function Rb(i,e,t,n,s,r,o=!1){const l=r?.height>0?Math.max(s*.3,Math.min(s,r.top-16)):s,c=new A(e+1,.57+t,-2.4),d=Math.tan(vt.degToRad(36/2)),u=Math.PI/3;let h=2.1;for(let f=0;f<60;f++){i.fov=36,i.up.set(0,1,0),i.position.copy(c).add(new A(0,Math.sin(u)*h,Math.cos(u)*h)),i.lookAt(c),i.updateProjectionMatrix(),i.rotateX(-Math.atan((1-l/s)*d)),i.updateMatrixWorld();let g=!0;for(const v of[-.73,.73])for(const p of[-.55,o?1.4:.3])for(const m of[-.5,.5]){const x=c.clone().add(new A(v,p,m)).project(i),_=(x.x+1)*n/2,y=(1-x.y)*s/2;(_<14||_>n-14||y<14||y>l-8)&&(g=!1)}if(g)break;h*=1.06}return{freeHeight:l,distance:h}}function Cb(i,e){const t=[],n=new je,s=new A,r=new si,o=new A,a=new je().makeScale(0,0,0);return i.traverse(l=>{if(!l.isInstancedMesh||!/trees-|meadow-|reed|understory/.test(l.name))return;const c=l.name.startsWith("meadow-");for(let d=0;d<l.count;d++){l.getMatrixAt(d,n);const u=n.elements[12],h=n.elements[14];if(!(Math.abs(u-e)>12||h<-18||h>8)){if(t.push([l,d,n.clone()]),c){n.decompose(s,r,o);const g=Jt(e)>.1&&Math.abs(u-e)<5.1&&h>-2.1&&h<7?0:Math.min(1,.08/Math.max(.01,o.y));o.multiplyScalar(g),n.compose(s,r,o),l.setMatrixAt(d,n)}else l.setMatrixAt(d,a);l.instanceMatrix.needsUpdate=!0}}}),()=>{for(const[l,c,d]of t)l.setMatrixAt(c,d),l.instanceMatrix.needsUpdate=!0}}const nc={x:0,y:.055,z:-.502};function Pb(i){const e=new Ve;e.name="photo-reference-central-release",e.position.set(nc.x,nc.y,nc.z),i.add(e);const t=new we({color:"#c0c4bf",metalness:.8,roughness:.33}),n=new we({color:"#d5d9d5",metalness:.95,roughness:.22}),s=new we({color:"#171d1a",roughness:.65}),r=new J(new pt(.022,.022,.006,40),s);r.rotation.x=Math.PI/2,e.add(r);const o=new J(new pt(.019,.019,.029,48,1,!0),t);o.rotation.x=Math.PI/2,o.position.z=-.015,e.add(o);const a=new J(new Uo(.0175,40),s);a.rotation.y=Math.PI,a.position.z=-.0295,e.add(a);for(const h of[-.012,.012]){const f=new J(new en(.011,.026,.012),t);f.position.set(h,-.002,-.034),e.add(f)}const l=new J(new en(.027,.009,.012),t);l.position.set(0,.014,-.034),e.add(l);const c=new J(new pt(.003,.003,.026,16),n);c.rotation.z=Math.PI/2,c.position.set(0,-.002,-.034),e.add(c);const d=new ht;d.name="central-release-tackle-anchor",d.position.set(0,-.002,-.042),e.add(d);const u=new J(new St(.0045,.0012,8,20),n);return u.position.copy(d.position),e.add(u),{root:e,pin:c,attachment:d,swivel:u,update(h,f){c.position.x=h?.024:0,u.visible=!!f&&!h,e.userData.open=!!h}}}function Lb(i,e,t={}){const n=(i.length||.8)/2+.02,s=i.a||0,r=Math.sin(e*10)*.035,o=1.2+(t.tow?.stretch||0),a=Math.sqrt(o**2-r**2),l=-n-a,c=t.tow?.x??i.x+r*Math.cos(s)+l*Math.sin(s),d=t.tow?.z??i.z-r*Math.sin(s)+l*Math.cos(s),u=i.x-n*Math.sin(s),h=i.z-n*Math.cos(s);return{x:c,z:d,y:.012+Math.sin(e*9)*.006,yaw:Math.atan2(u-c,h-d)+Math.sin(e*10)*.16,stern:n,side:r,back:a}}function Ib(i,e,t){const n=Pb(e),s=n.root,r=n.pin,o=new we({color:"#b2bab7",metalness:.85,roughness:.22}),a=new we({color:"#252b27",roughness:.4}),l=[["#efbe56",.95],["#cbdcce",.75],["#b6c9c4",.9]].map(([x,_])=>{const y=new Qt(new Je().setFromPoints(Array.from({length:25},()=>new A)),new sn({color:x,transparent:!0,opacity:_}));return y.frustumCulled=!1,i.add(y),y}),c=new Ve;c.name="surface-wobbling-lure-1.2m-astern",i.add(c);const d=new J(new ft(1,24,16),new we({color:"#b8db39",roughness:.18,metalness:.48,emissive:"#6b7219",emissiveIntensity:.2}));d.scale.set(.027,.022,.08),c.add(d);const u=new J(new ft(1,16,10),a);u.scale.set(.019,.008,.067),u.position.y=.017,c.add(u);const h=new J(new en(.038,.003,.035),new we({color:"#d4e5e3",transparent:!0,opacity:.7,roughness:.1}));h.position.set(0,-.01,.08),c.add(h);for(const x of[-.045,.03]){const _=new Ve;_.position.set(0,-.027,x);for(let y=0;y<3;y++){const M=new J(new St(.011,.0015,5,16,Math.PI*1.6),o);M.rotation.y=y*Math.PI*2/3,_.add(M)}c.add(_)}for(const x of[-.024,.024]){const _=new J(new ft(.005,10,8),new At({color:"#ffb332"}));_.position.set(x,.004,.05),c.add(_)}const f=new Ve;i.add(f);for(let x=0;x<5;x++){const _=new J(new St(.06+x*.035,.002,4,28,Math.PI*1.4),new At({color:"#e7f1e0",transparent:!0,opacity:.35-x*.05,depthWrite:!1}));_.rotation.x=Math.PI/2,_.position.z=-x*.055,f.add(_)}const g=new Mn(1,t.pike.image.height/t.pike.image.width,40,8),v=g.attributes.position.array.slice(),p=new J(g,new At({map:t.pike,transparent:!0,alphaTest:.35,side:Bt,depthWrite:!1,toneMapped:!1}));p.name="mouth-hooked-swimming-predator",i.add(p);function m(x,_,y,M){x??={},n.update(x.clipOpen,x.attached);const S=!!x.attached,T=Lb(_,y,x),L=new A(_.x-T.stern*Math.sin(_.a),.025,_.z-T.stern*Math.cos(_.a)),E=new A(T.x,T.y,T.z);e.updateWorldMatrix(!0,!0),L.copy(i.worldToLocal(n.attachment.getWorldPosition(new A)));const b=x.tow?.stretch||0,C=1.2+b,w=(.5+b)/C,I=(1+b)/C,N=[[0,w],[w,I],[I,1]];l.forEach((ae,fe)=>{ae.visible=S;const te=ae.geometry.attributes.position;for(let xe=0;xe<25;xe++){const q=N[fe][0]+(N[fe][1]-N[fe][0])*xe/24,K=sb(L,E,q,y,{stretch:b,speed:Math.abs(_.speed||0),surge:x.surge||0});te.setXYZ(xe,K.x,K.y,K.z)}te.needsUpdate=!0}),c.visible=f.visible=S,c.position.copy(E),c.rotation.set(0,T.yaw,Math.sin(y*10)*.22),f.position.copy(E),f.position.y=.025,f.rotation.y=_.a,f.visible=S&&Math.abs(_.speed)>.04,d.material.color.set(Wa.find(ae=>ae.id===x.lure)?.color||"#b8db39"),p.visible=["fighting","caught"].includes(x.phase);const F=.6+(x.weight||2)*.045,B=Math.atan2(_.x-E.x,_.z-E.z)+(x.phase==="fighting"?Math.sin(y*2.1)*(x.surge||0)*.15:0),Y=new A(Math.sin(B),0,Math.cos(B));p.scale.setScalar(x.phase==="caught"?Math.min(1.08,F):F),p.rotation.set(-Math.PI/2,0,0),p.quaternion.setFromEuler(new In(0,B-Math.PI/2,0)).multiply(new si().setFromEuler(new In(-Math.PI/2,0,0))),p.position.copy(E).addScaledVector(Y,-F*.48),p.position.y=-.012+Math.sin(y*5)*.012;const O=t[x.fish]||t.pike;p.material.map=O;const j=O.image.height/(O.image.width*O.repeat.x),ue=t.pike.image.height/t.pike.image.width;p.userData.species=x.fish||"pike";const ie=g.attributes.position;for(let ae=0;ae<ie.count;ae++){const fe=v[ae*3],te=(.5-fe)**2;ie.setXYZ(ae,fe,v[ae*3+1]*j/ue+Math.sin(y*(5+(x.surge||0)*5)-fe*8)*te*.055,v[ae*3+2])}ie.needsUpdate=!0,p.material.depthTest=x.phase!=="caught",p.renderOrder=x.phase==="caught"?100:0,x.phase==="caught"&&(p.position.set(he.x+1,.62+Jt(he.x)+il(x.landing,performance.now()/1e3).lift,2.4),p.rotation.set(-Math.PI/2,0,0),x.landing?.netCalled&&x.landing.netStage!=="done"&&M&&p.position.copy(M.fishPosition))}return{release:n,clip:s,hook:r,lines:l,lure:c,fish:p,wake:f,update:m}}function Db(i,e){const t=new Ve;t.name="carp-bivvy-with-two-bedchairs-and-spare-rods",t.userData={beds:2,tables:1,spareRods:4};const n=new us(new Oi({map:e,transparent:!0,alphaTest:.5,depthWrite:!0,toneMapped:!1}));return n.scale.set(2.5*e.image.width/e.image.height,2.5,1),n.position.y=1.25,t.add(n),i.add(t),{group:t,sprite:n,update(s=0){t.position.set(he.x+7,.015,-4),n.material.color.setScalar(1-s*.75)}}}function Nb(i,e){const t=i.onBeforeRender;return i.onBeforeRender=function(...n){const s=e.map(r=>r.visible);e.forEach(r=>r.visible=!1);try{return t.apply(this,n)}finally{e.forEach((r,o)=>r.visible=s[o])}},()=>i.onBeforeRender=t}function Ub(i,e,t,n,s,r=1){const o=e.homeX??0,a=50,l=Math.tan(vt.degToRad(a/2)),c=s?.height>0&&s.left>t*.5,d=c?Math.max(t*.5,s.left-12):t,u=!c&&s?.height>0?Math.max(n*.45,s.top-10):n,h=d/u;let f=Math.max(9.5,7.2/(2*l*h));const g=1-u/n,v=d/t-1,p=new A(o-1.1,2,-3.4),m=[];for(const x of[o-4.2,o+1.8])for(const _ of[0,4.9])for(const y of[-1,-6.3])m.push(new A(x,_,y));for(let x=0;x<40&&(i.fov=a,i.up.set(0,1,0),i.position.set(o-1.2,3.1,f-3.4),i.lookAt(p),i.updateProjectionMatrix(),i.rotateX(-Math.atan(g*l)),i.rotateY(Math.atan(v*l*i.aspect)),i.updateMatrixWorld(),!m.every(y=>{const M=y.clone().project(i),S=(M.x+1)*t/2,T=(1-M.y)*n/2;return S>12&&S<d-12&&T>12&&T<u-12}));x++)f*=1.08;if(r>1){const x=vt.smoothstep(r,1,5),_=new A(o-3.5,1.68+Jt(o),-2.15),y=new A(o-3.35,1.35+Jt(o),-8);i.position.lerp(_,x);const M=new A;i.getWorldDirection(M);const S=i.position.clone().addScaledVector(M,8);i.lookAt(S.lerp(y,x)),i.updateMatrixWorld()}return{freeWidth:d,freeHeight:u,distance:f}}function Fb(i,e){const t=[],n=new je,s=new je().makeScale(0,0,0);return i.traverse(r=>{if(!(!r.isInstancedMesh||!/trees-|meadow-|reed|understory/.test(r.name)))for(let o=0;o<r.count;o++){r.getMatrixAt(o,n);const a=n.elements[12],l=n.elements[14];Math.abs(a-e)<9&&l<9&&l>-35&&(t.push([r,o,n.clone()]),r.setMatrixAt(o,s),r.instanceMatrix.needsUpdate=!0)}}),()=>{for(const[r,o,a]of t)r.setMatrixAt(o,a),r.instanceMatrix.needsUpdate=!0}}function Ob(i){const e=new Ve;e.name="single-hopper-model",i.add(e);const t=new we({color:"#f47c16",roughness:.42,metalness:.15}),n=new we({color:"#151b20",roughness:.5}),s=new we({color:"#090f12",roughness:.85}),r=new J(new ft(1,32,16),t);r.scale.set(.245,.105,.485),r.position.y=.065,e.add(r);const o=new J(new ft(1,24,12),n);o.scale.set(.225,.09,.47),o.position.y=.005,e.add(o);const a=new Ve;a.name="one-open-hopper",e.add(a);function l(g,v,p,m,x,_,y=n){const M=new J(new en(g,v,p),y);return M.position.set(m,x,_),a.add(M),M}l(.34,.018,.42,0,.155,-.11,s);for(const g of[-.18,.18])l(.025,.09,.45,g,.195,-.11);for(const g of[-.34,.12])l(.38,.09,.025,0,.195,g);const c=l(.31,.015,.38,0,.18,-.11,new we({color:"#e7ba3e",roughness:1}));c.name="single-hopper-food";c.material.color.set("#886035");granularFood(c,true,0);const d=l(.32,.015,.17,0,.13,-.31),u=new Ve;u.position.set(0,.13,-.4),d.position.set(0,0,.09),a.remove(d),u.add(d),e.add(u);const h=new J(new ft(1,20,12),n);h.scale.set(.14,.065,.11),h.position.set(0,.16,.27),e.add(h);const f=new J(new en(.11,.025,.018),n);return f.position.set(0,.01,-.49),e.add(f),{group:e,hopper:a,food:c,pivot:u,update(g,v,p){e.visible=g.model!=="v5",t.color.set(g.model==="chinese"?"#343b3e":"#f47c16"),c.userData.refreshFeed(v.single),c.visible=!!v.single.length&&!p.single,u.rotation.x=p.single?1.3:0}}}const pu=i=>i%3===0?"Мостик":i%2===0?"Спорыш":"Луговая трава";function Bb(i,e){const t=new Ve;t.name="twelve-fishing-sectors",i.add(t);function n(l){const c=document.createElement("canvas");c.width=c.height=256;const d=c.getContext("2d");d.fillStyle=l?"#486036":"#35312a",d.fillRect(0,0,256,256);let u=231;const h=()=>((u=Math.imul(u,1664525)+1013904223)>>>0)/4294967296;for(let g=0;g<16e3;g++){const v=25+h()*45;d.fillStyle=l?`rgb(${v+8},${v+30},${v*.65})`:`rgb(${v},${v*.92},${v*.8})`,d.fillRect(h()*256,h()*256,.5+h()*2,.5+h()*(l?6:2))}const f=new xi(c);return f.colorSpace=Dt,f.wrapS=f.wrapT=pi,f.repeat.set(4,4),f}const s=new we({map:n(!0),roughness:1}),r=new we({map:n(!1),roughness:1}),o=new we({color:"#7d7660",roughness:.92}),a=[];for(const l of As){const c=new Ve;if(c.position.x=l.x,c.name="sector-"+l.id,c.userData.kind=pu(l.id),t.add(c),a.push(c),l.id%3===0){for(let d=0;d<24;d++){const u=new J(new en(10,.13,.36),o);u.position.set(0,.09,-2+d*.38),c.add(u)}for(const d of[-4.5,4.5])for(const u of[-1,3,6]){const h=new J(new pt(.08,.09,1.2,8),o);h.position.set(d,-.5,u),c.add(h)}}else{const d=new J(new Mn(24,13,8,6),s.clone());d.rotation.x=-Math.PI/2,d.position.set(0,.012,-1.7),d.material.color.set(l.id%2===0?"#b5c68a":"#e2e6ba"),c.add(d);const u=new J(new Uo(.6,18),r);u.rotation.x=-Math.PI/2,u.scale.set(1,1.8,1),u.position.set(2,.018,1),c.add(u)}}return{root:t,patches:a}}function kb({renderer:i,scene:e,root:t,hideObjects:n=[]}){const s=document.createElement("aside");s.id="fpvMonitor",s.hidden=!0,s.setAttribute("aria-label","FPV монитор приближения к камышу"),s.innerHTML='<header><span><i></i> FPV · НОС</span><button type="button" aria-label="Скрыть FPV до следующего подхода">−</button></header><div class="fpvScreen"></div><footer><span class="fpvDistance"></span><small>КАМЕРА НА КОРАБЛИКЕ</small></footer>',document.body.append(s);const r=document.createElement("button");r.id="fpvRestore",r.className="panelRestore",r.textContent="+ FPV",r.hidden=!0,document.body.append(r),r.onclick=()=>{c=!1,l=!0,s.hidden=!1,r.hidden=!0};const o=s.querySelector(".fpvScreen"),a=s.querySelector(".fpvDistance");let l=!1,c=!1,d=1/0,u=-1/0,h=-1/0,f="shore";s.querySelector("button").onclick=()=>{c=!0,l=!1,s.hidden=!0,r.hidden=!1};const g=new tn(68,16/9,.025,1800),v=new Ni(384,216,{depthBuffer:!0});v.texture.generateMipmaps=!1;const p=new kf,m=new Za(-1,1,1,-1,0,1),x=new J(new Mn(2,2),new At({map:v.texture,depthTest:!1,depthWrite:!1,toneMapped:!1}));p.add(x);function _(M,S,T){(T-u>.15||S!==f)&&(d=pp(M.x,M.z),u=T),S!==f&&(c=!1,f=S),d>18&&(c=!1,l=!1),!l&&d<15&&!c&&(l=!0),l=l&&S==="shore"&&document.getElementById("loading").classList.contains("hidden"),s.hidden=!l,r.hidden=!(c&&d<18&&S==="shore"),l&&(a.textContent="Камыш · "+d.toFixed(1)+" м")}function y(M){if(!l)return;const S=i.getViewport(new ct),T=i.getScissor(new ct),L=i.getScissorTest(),E=i.getRenderTarget();if(M-h>.1||h===-1/0){t.updateWorldMatrix(!0,!1),g.position.copy(t.localToWorld(new A(0,.38,.44))),g.up.set(0,1,0),g.lookAt(t.localToWorld(new A(0,.31,30))),g.updateProjectionMatrix();const C=n.map(w=>w.visible);n.forEach(w=>w.visible=!1),i.setScissorTest(!1),i.setRenderTarget(v),i.render(e,g),i.setRenderTarget(E),n.forEach((w,I)=>w.visible=C[I]),h=M}const b=o.getBoundingClientRect();i.setViewport(b.left,innerHeight-b.bottom,b.width,b.height),i.setScissor(b.left,innerHeight-b.bottom,b.width,b.height),i.setScissorTest(!0),i.render(p,m),i.setViewport(S),i.setScissor(T),i.setScissorTest(L)}return{panel:s,camera:g,target:v,update:_,draw:y,get active(){return l},get distance(){return d}}}const zb={mirror:"./textures/fish-mirror.png",sazan:"./textures/fish-sazan.png",amur:"./textures/fish-amur.png",catfish:"./textures/fish-catfish.png",pike:"./textures/fish-pike.png"},Hb="./textures/angler-reeling.png";async function Vb(i){const e=[...Object.entries(zb),["angler",Hb],["anglerTying","./textures/angler-tying.png"],["anglerDriver","./textures/angler-driver.png"],["camp","./textures/carp-camp.png"],["netPartner","./textures/net-partner.png"],["predators","./textures/float-predators.png"]],t={};await Promise.all(e.map(async([n,s])=>{const r=await new Bo().loadAsync(s);r.colorSpace=Dt,r.anisotropy=Math.min(4,i.capabilities.getMaxAnisotropy()),t[n]=r}));for(const[n,s]of[["perch",0],["zander",1]]){const r=t.predators.clone();r.repeat.set(.5,1),r.offset.set(s*.5,0),r.needsUpdate=!0,t[n]=r}return t}function Gb(i){return i==="carp"?"sazan":i}function cd(i="#555746",e=13){const t=document.createElement("canvas");t.width=t.height=256;const n=t.getContext("2d");n.fillStyle=i,n.fillRect(0,0,256,256);let s=e;const r=()=>((s=Math.imul(s,1664525)+1013904223)>>>0)/4294967296;for(let a=0;a<28e3;a++){const l=r()>.5?180:10;n.fillStyle=`rgba(${l},${l},${l},${.03+r()*.1})`,n.fillRect(r()*256,r()*256,.5+r(),.5+r()*2)}for(let a=0;a<256;a+=3)n.strokeStyle="#ffffff0c",n.beginPath(),n.moveTo(0,a),n.lineTo(256,a),n.stroke();const o=new xi(t);return o.colorSpace=Dt,o.wrapS=o.wrapT=pi,o.repeat.set(3,3),o}function an(i,e,t,n,s,r=n){const o=new A(...e),a=new A(...t),l=new J(new pt(r,n,o.distanceTo(a),16),s);return l.position.copy(o).add(a).multiplyScalar(.5),l.quaternion.setFromUnitVectors(new A(0,1,0),a.sub(o).normalize()),i.add(l),l}function mn(i,e,t,n,s){const r=new Ka,o=-i/2,a=-e/2;r.moveTo(o+n,a),r.lineTo(o+i-n,a),r.quadraticCurveTo(o+i,a,o+i,a+n),r.lineTo(o+i,a+e-n),r.quadraticCurveTo(o+i,a+e,o+i-n,a+e),r.lineTo(o+n,a+e),r.quadraticCurveTo(o,a+e,o,a+e-n),r.lineTo(o,a+n),r.quadraticCurveTo(o,a,o+n,a);const l=new ju(r,{depth:Math.max(.001,t-n),bevelEnabled:!0,bevelSegments:3,steps:1,bevelSize:n/3,bevelThickness:n/2,curveSegments:8});return l.translate(0,0,-t/2),new J(l,s)}function Wb(i){const e=new we({color:"#89928f",metalness:.85,roughness:.25}),t=new we({color:"#111c1b",roughness:.65});for(const n of[-.65,.65])for(const s of[-.5,0,.5]){const r=new J(new pt(.022,.022,.018,6),e);r.position.set(s,.85,n),i.add(r)}for(const n of[-.55,.55]){an(i,[-.06,.58,n],[.06,.58,n],.014,t);const s=new J(new pt(.033,.033,.025,14),t);s.rotation.z=Math.PI/2,s.position.set(.075,.58,n),i.add(s)}for(const n of[-.5,0,.5]){const s=new J(new pt(.035,.035,.055,24),e);s.rotation.x=Math.PI/2,s.position.set(n,.72,-.63),i.add(s);for(let r=0;r<8;r++){const o=new J(new St(.036,.0015,3,24),e);o.position.set(n,.72,-.65+r*.006),i.add(o)}an(i,[n,.72,-.65],[n+.08,.67,-.7],.005,e)}}function qb(i){const e=new Ve;e.name="carp-weigh-sling-and-digital-scales",i.add(e);const t=new we({color:"#4c5944",map:cd("#6c755b"),roughness:.95,side:Bt}),n=new we({color:"#222c22",roughness:.9}),s=new we({color:"#aeb8b0",metalness:.85,roughness:.24}),r=new Ve;e.add(r);const o=mn(1.1,.035,.49,.025,t);o.position.y=.57,r.add(o);for(const x of[-.25,.25]){const _=mn(1.1,.12,.015,.012,t);_.position.set(0,.61,x),r.add(_)}for(const x of[-.54,.54]){const _=mn(.015,.12,.5,.01,t);_.position.set(x,.61,0),r.add(_)}const a=new Ve;r.add(a);for(const x of[-.39,.39])for(const _ of[-.25,.25])an(a,[x,.61,_],[0,1.01,0],.009,n);const l=mn(.3,.3,.065,.035,n);l.name="digital-fish-scales",l.position.set(0,1.18,0),r.add(l);const c=new J(new St(.026,.006,6,20,Math.PI*1.6),s);c.position.set(0,1.01,0),r.add(c);const d=new J(new St(.065,.011,8,28),s);d.position.set(0,1.35,0),r.add(d);const u=document.createElement("canvas");u.width=256,u.height=128;const h=u.getContext("2d"),f=new xi(u),g=new us(new Oi({map:f,depthTest:!1,toneMapped:!1}));g.scale.set(.28,.14,1),g.position.set(0,1.2,-.04),g.renderOrder=110,r.add(g);let v="";function p(x){x!==v&&(v=x,h.fillStyle="#c3d9ad",h.fillRect(0,0,256,128),h.fillStyle="#14281c",h.textAlign="center",h.font="bold 45px monospace",h.fillText(x,128,69),h.font="20px sans-serif",h.fillText("kg",128,105),f.needsUpdate=!0)}function m(x,_){const y=il(x,_);return e.visible=!!x&&x.phase==="caught"&&x.netStage==="done",e.visible&&(e.position.set((x.homeX??he.x)+1,Jt(x.homeX??he.x),2.4),r.position.y=y.lift,a.visible=l.visible=c.visible=d.visible=g.visible=y.active,p(x.weighed?x.weight.toFixed(1):"— —")),y}return e.visible=!1,{root:e,bag:r,scale:l,display:g,update:m}}function Xb(){const i=new Ve;i.name="carp-hair-rig-with-eye";const e=new we({color:"#70736a",metalness:.7,roughness:.5}),t=new we({color:"#5c6258",roughness:.9,flatShading:!0}),n=[[0,-.045],[.017,-.04],[.024,-.024],[.023,0],[.01,.035],[.004,.045]],s=new J(new $u(n.map(([m,x])=>new ge(m,x)),6),t);s.name="six-rib-elongated-carp-lead",s.rotation.z=-Math.PI/3,s.scale.setScalar(.05/.09),s.userData.grams=90,s.position.set(-.02-.025*Math.cos(Math.PI/6),-.012-.025*Math.sin(Math.PI/6),0);for(let m=0;m<6;m++){const x=m*Math.PI/3,_=new br(n.slice(1).map(([M,S])=>new A(Math.sin(x)*M,S,Math.cos(x)*M))),y=new J(new Ns(_,16,7e-4,4,!1),t);y.name="lead-rib",s.add(y)}i.add(s);const r=new we({color:"#586344",roughness:.9}),o=new J(new pt(.005,.005,.033,12),r);o.rotation.z=Math.PI/2,o.position.x=-.024,o.name="safety-lead-clip",i.add(o);for(const[m,x,_]of[[-.056,.009,.03],[-.002,.005,.015]]){const y=new J(new Fo(x,_,14),r);y.rotation.z=Math.PI/2,y.position.x=m,y.name="rubber-tail-sleeve",i.add(y)}const a=new J(new St(.005,.001,6,16),e);a.position.set(-.02,-.007,0),i.add(a);const l=new Qt(new Je().setFromPoints([new A(-.19,0,0),new A(-.056,0,0)]),new sn({color:"#9da56b"}));l.name="continuing-main-line",i.add(l);
 const clip=.052-.20;
 for(const part of i.children)part.position.x+=clip-.008;
 const c=new J(new St(.004,.0013,6,18),e);c.position.set(.052,0,0),c.name="hook-eye",i.add(c);const d=[[.056,0],[.07,0],[.083,-.004],[.09,-.019],[.08,-.027],[.067,-.022],[.071,-.015]].map(([m,x])=>new A(m,x,0)),u=new J(new Ns(new br(d),30,.0012,8,!1),e);u.name="carp-hook",i.add(u);const h=new sn({color:"#9da56b"}),f=new Qt(new Je().setFromPoints([new A(clip,0,0),new A(.052,0,0)]),h);f.name="leader-to-hook-eye",i.add(f);const g=new we({color:"#738044"});for(let m=0;m<7;m++){const x=new J(new St(.0024,65e-5,4,10),g);x.rotation.y=Math.PI/2,x.position.set(.064+m*.0018,0,0),i.add(x)}const v=new Qt(new Je,h);v.name="separate-hair",i.add(v);const p=[];for(let m=0;m<3;m++){const x=new J(new ft(m===1?.005:.006,12,9),new we({color:m===1?"#efdb3b":"#dbb641",roughness:m===1?.95:.45}));x.position.set(.105+m*.011,-.009,0),i.add(x),p.push(x)}return Object.assign(i.userData,{baitMesh:p[0],baitPieces:p,hair:v}),mu(i,"Кукуруза"),i}function mu(i,e){const{baitPieces:t,hair:n}=i.userData;if(!t)return;const s=e!=="Кукуруза"&&e!=="Горох";t.forEach((o,a)=>{o.visible=!s||a===0,o.material.color.set(a===1&&!s?"#efdb3b":e==="Горох"?"#78a23c":e==="Кукуруза"?"#e5bb3e":"#b97835"),o.scale.set(1,!s&&e==="Кукуруза"&&a!==1?1.2:1,1)});const r=s?.105:.127;n.geometry.dispose(),n.geometry=new Je().setFromPoints([[.076,-.002],[.086,-.008],[.098,-.009],[r,-.009]].map(([o,a])=>new A(o,a,0)))}function Yb(i,e,t=Math.random){if(i.phase==="fighting"){if(Number.isFinite(i.jumpTime)&&i.jumpTime>=0){i.jumpTime+=e,i.jumpTime>=1.15&&(i.jumpTime=-1,i.splashSerial=(i.splashSerial||0)+1,i.jumpWait=7+t()*7);return}i.distance>12||i.distance<2.1||(i.jumpWait=(i.jumpWait??2.5+t()*4)-e,i.jumpWait<=0&&(i.jumpTime=0,i.jumpType=i.fish==="catfish"||t()>.65?"tail":"full"))}}function jb(i){if(!Number.isFinite(i?.jumpTime)||i.jumpTime<0||i.jumpTime>1.15)return{active:!1,height:0,roll:0};const e=i.jumpTime/1.15,t=i.jumpType!=="tail";return{active:!0,height:Math.sin(Math.PI*e)*(t?1.1+Math.min(20,i.weight||5)*.025:.45),roll:Math.sin(Math.PI*e)*(t?1.12:.55),time:i.jumpTime}}function Kb(i,e){const t=new us(new Oi({map:e,transparent:!0,alphaTest:.45,depthWrite:!0,toneMapped:!1}));t.name="landing-net-partner",t.scale.set(1.8*e.image.width/e.image.height,1.8,1),i.add(t);const n=new Ve;n.name="carp-landing-net",i.add(n);const s=new sn({color:"#667774"}),r=new Gu(new Je().setFromPoints([new A(0,0,-.6),new A(-.5,0,.25),new A(.5,0,.25)]),s);n.add(r);const o=new J(new Fo(.58,.5,3,12,!0),new At({color:"#687d65",wireframe:!0,transparent:!0,opacity:.5}));o.position.y=-.23,n.add(o);const a=new Qt(new Je().setFromPoints([new A,new A]),new sn({color:"#344444"}));i.add(a);let l=null,c="hidden",d=0;const u=new A;function h(f,g){if(!f?.netCalled){t.visible=n.visible=a.visible=!1,l=null,c="hidden";return}l!==f.id&&(l=f.id,c=f.netStage==="done"?"done":f.netDelay>2?"waiting":"walking",d=g);const v=f.homeX??0,p=f.netDelay?Math.min(2,f.netDelay):2.5;c==="waiting"&&g-d>=Math.max(0,(f.netDelay||2.5)-p)&&(c="walking",d=g),c==="walking"&&g-d>=p&&(c="ready",d=g),c==="ready"&&f.phase==="caught"&&(c="scooping",d=g),c==="scooping"&&g-d>=1.2&&(c="carrying",d=g),c==="carrying"&&g-d>=2.5&&(c="done",d=g),f.netStage=c,t.visible=c!=="done"&&c!=="waiting",n.visible=a.visible=c!=="done"&&c!=="waiting";let m=v+.4,x=4.1,_=v+.2,y=6.2,M=.04;if(c==="walking"){const T=Math.min(1,(g-d)/p);m=v+7+(v+.4-(v+7))*T,x=-4+8.1*T,_=m,y=x+1,M=.7}if(c==="scooping"&&(M=-.08+.4*Math.min(1,(g-d)/1.2)),c==="carrying"){const T=Math.min(1,(g-d)/2.5);m=v+.4+T*.1,x=4.1-T*1.9,_=v+.2+T*.8,y=6.2-T*3.8,M=.32+T*.4}c==="done"&&(m=v+.5,x=2.2),t.position.set(m,.9+Jt(v)+(c==="walking"?Math.sin(g*11)*.018:0),x),n.position.set(_,M,y);const S=a.geometry.attributes.position;S.setXYZ(0,m+.22,1.1+Jt(v),x+.13),S.setXYZ(1,_,M,y-.6),S.needsUpdate=!0,a.frustumCulled=!1,u.set(_,M+.07,y),c==="done"&&u.set(v+1,.73+Jt(v),2.4)}return{sprite:t,net:n,handle:a,fishPosition:u,update:h,get stage(){return c}}}function $b(i){const e=new Ve;e.name="right-grip-left-reeling-hands",i.add(e);const t=new we({color:"#b58d72",roughness:.78}),n=new we({color:"#56604a",roughness:.94}),s=new we({color:"#c9aa94",roughness:.6}),r=[];for(let l=0;l<2;l++){const c=new Ve,d=new J(new No(.028,.035,6,12),t);c.add(d);for(let h=0;h<4;h++){const f=-.025+h*.016;an(c,[f,.009,.005],[f,.005,.036],.007,t),an(c,[f,.005,.036],[f,-.018,.041],.0065,t);const g=new J(new ft(.006,10,8),s);g.scale.set(.7,.6,.8),g.position.set(f,-.02,.038),c.add(g)}an(c,[.032,-.015,0],[.038,-.012,.025],.01,t);const u=new J(new pt(.047,.039,1,16),n);e.add(c,u),r.push({hand:c,arm:u})}const o=new A(0,1,0);function a(l,c,d){const u=d.clone().sub(c);l.position.copy(c).add(d).multiplyScalar(.5),l.scale.y=u.length(),l.quaternion.setFromUnitVectors(o,u.normalize())}return{root:e,update(l,c,d,u){if(e.visible=u,!u)return;const h=r[0],f=r[1];h.hand.position.copy(l),h.hand.rotation.x=c.angle-Math.PI/2;const g=c.reelAngle||0;f.hand.position.copy(l).add(new A(-.04,-.075-Math.cos(g)*.06,.08-Math.sin(g)*.06)),f.hand.rotation.set(0,0,.3),a(h.arm,l.clone().add(new A(.14,-.22,-.25)),l),a(f.arm,l.clone().add(new A(-.28,-.18,-.24)),f.hand.position)}}}function Zb(i){const e=new Ve;e.name="premium-padded-carp-cradle",e.userData.dimensions={length:1.26,width:.78},i.add(e);const t=cd("#85816b",47);t.repeat.set(2,2);const n=new we({color:"#ded5bd",map:t,bumpMap:t,bumpScale:.0018,roughness:.92,emissive:"#44402e",emissiveIntensity:.24}),s=n.clone();s.color.set("#e2d7be");const r=new we({color:"#42473b",metalness:.75,roughness:.32}),o=new we({color:"#22271e",roughness:.85}),a=new sn({color:"#aaa085"}),l=mn(1.22,.075,.72,.06,s);l.position.y=.49,e.add(l);const c=new Mn(1.12,.62,96,56),d=c.attributes.position;for(let m=0;m<d.count;m++){const x=d.getX(m),_=d.getY(m),y=Math.max(Math.abs(x)/.56,Math.abs(_)/.31);d.setZ(m,-.012*(1-y*y)+Math.pow(y,6)*(.013+.007*Math.sin(x*73+_*61))+.0015*Math.cos(x*49+_*37)+.003*Math.sin((x+_)*39)*Math.sin((x-_)*39))}c.computeVertexNormals();const u=new J(c,s);u.rotation.x=-Math.PI/2,u.position.y=.534,e.add(u);for(const m of[-.375,.375]){const x=mn(1.22,.215,.075,.045,n);x.position.set(0,.6,m),e.add(x)}for(const m of[-.595,.595]){const x=mn(.075,.215,.69,.035,n);x.position.set(m,.6,0),e.add(x)}const h=[];for(let m=0;m<=160;m++){const x=m/160*Math.PI*2;h.push(new A(.59*Math.sign(Math.cos(x))*Math.pow(Math.abs(Math.cos(x)),.25),.716,.355*Math.sign(Math.sin(x))*Math.pow(Math.abs(Math.sin(x)),.25)))}const f=new J(new Ns(new br(h,!0),160,.037,12,!0),n);e.add(f);for(const m of[.675,.69]){const x=h.map(_=>new A(_.x,m,_.z*1.055));e.add(new Gu(new Je().setFromPoints(x),a))}for(const m of[-.34,.34]){an(e,[-.56,.43,m],[.56,.43,m],.018,r);for(let x=-.48;x<.5;x+=.16){const _=mn(.026,.12,.012,.004,o);_.position.set(x,.45,m),e.add(_)}}for(const m of[-.48,.48])for(const x of[-.25,.25]){const _=[m*1.17,.035,x*1.4];an(e,[m,.45,x],_,.019,r),an(e,[m,.23,x*1.14],_,.012,new we({color:"#8c9285",metalness:.85,roughness:.25}));const y=mn(.075,.075,.065,.012,o);y.position.set(m,.39,x),e.add(y);const M=new J(new pt(.027,.027,.028,12),o);M.rotation.x=Math.PI/2,M.position.set(m,.39,x+Math.sign(x)*.045),e.add(M);const S=new J(new ft(.065,24,12),o);S.scale.set(1,.24,1.2),S.position.fromArray(_),e.add(S)}for(const m of[-.48,.48])an(e,[m,.35,-.25],[m,.35,.25],.012,r);for(const m of[-.415,.415]){const x=new br([new A(-.14,.61,m),new A(-.12,.52,m*1.13),new A(.12,.52,m*1.13),new A(.14,.61,m)]),_=new J(new Ns(x,24,.011,8,!1),o);e.add(_)}const g=document.createElement("canvas");g.width=512,g.height=128;const v=g.getContext("2d");v.fillStyle="#272a21",v.fillRect(0,0,512,128),v.fillStyle="#d4c6a2",v.textAlign="center",v.font="600 42px sans-serif",v.fillText("CamaraD",256,56),v.font="19px sans-serif",v.fillText("CARP CARE • PADDED CRADLE",256,92);const p=new J(new Mn(.25,.0625),new we({map:new xi(g),roughness:.95,side:Bt}));return p.position.set(0,.6,.417),e.add(p),e.traverse(m=>{m.isMesh&&(m.castShadow=!0,m.receiveShadow=!0)}),{root:e,liner:u,update(){e.position.set(he.x+1,.04,2.4)}}}function Xh(i,e,t,n,s){const r=new A(...e),o=new A(...t),a=new J(new pt(n,n,r.distanceTo(o),10),s);return a.position.copy(r).add(o).multiplyScalar(.5),a.quaternion.setFromUnitVectors(new A(0,1,0),o.sub(r).normalize()),i.add(a),a}function Jb(i){const e=new Ve;e.name="animated-fisherman",i.add(e);const t=new we({color:"#7c8769",map:cd("#526348",31),roughness:.94}),n=new we({color:"#bd9173",roughness:.9}),s=new we({color:"#202723",roughness:.9}),r=new J(new No(.19,.43,5,12),t);r.position.y=1.12,e.add(r);const o=new J(new ft(.125,32,24),n);o.position.set(0,1.68,.015),e.add(o);const a=new J(new ft(.134,16,8,0,Math.PI*2,0,Math.PI/2),s);a.position.set(0,1.72,.015),e.add(a);const l=new J(new en(.26,.025,.16),s);l.position.set(0,1.73,.12),e.add(l);const c=[];for(const b of[-.11,.11]){const C=Xh(e,[b,.86,0],[b,.46,.02],.075,s),w=Xh(e,[b,.46,.02],[b,.11,.09],.065,s),I=new J(new en(.14,.14,.29),s);I.position.set(b,.08,.13),e.add(I),c.push({x:b,upper:C,lower:w,shoe:I})}const d=new we({color:"#bd927a",roughness:.7}),u=new we({color:"#34312a",roughness:.95}),h=new J(new ft(.025,12,10),d);h.scale.set(.65,1,1.3),h.position.set(0,1.67,.134),e.add(h);for(const b of[-1,1]){const C=new J(new ft(.027,12,10),d);C.scale.set(.5,1,.6),C.position.set(b*.123,1.675,.012),e.add(C);const w=new J(new ft(.012,12,8),new we({color:"#d1c7b3",roughness:.4}));w.position.set(b*.043,1.705,.123),e.add(w);const I=new J(new ft(.006,10,8),u);I.position.set(b*.043,1.705,.132),e.add(I)}an(e,[0,.91,.193],[0,1.36,.193],.004,new we({color:"#8d9284",metalness:.6,roughness:.4}));for(const b of[-.105,.105]){const C=mn(.135,.14,.025,.02,t);C.position.set(b,1.08,.18),e.add(C);const w=mn(.14,.045,.012,.008,t);w.position.set(b,1.13,.2),e.add(w)}for(let b=.98;b<1.35;b+=.09){const C=new J(new St(.19,.0025,4,32),t);C.rotation.x=Math.PI/2,C.scale.z=.8,C.position.y=b,e.add(C)}const f=[],g=new A(0,1,0);function v(b,C){return new J(new pt(C,C,1,16),b)}function p(b,C,w){const I=new A(...C),N=new A(...w),F=I.distanceTo(N);b.position.copy(I).add(N).multiplyScalar(.5),b.scale.y=F,b.quaternion.setFromUnitVectors(g,N.sub(I).normalize())}for(let b=0;b<2;b++){const C=v(t,.06),w=v(n,.043),I=new Ve;e.add(C,w,I);const N=new J(new ft(.04,16,12),d);N.scale.set(.8,1,.65),I.add(N);for(let F=0;F<4;F++)an(I,[-.025+F*.015,-.02,0],[-.025+F*.015,-.06,.014],.007,d);f.push({upper:C,lower:w,palm:I})}const m=mn(.22,.11,.065,.015,s);m.position.set(0,1.08,.27),e.add(m);for(const b of[-.065,.065])an(m,[b,0,.03],[b,.018,.055],.008,d);an(m,[-.07,.06,0],[-.07,.2,0],.004,s);const x=new Ve;x.name="tackle-tying-table",i.add(x);const _=mn(.85,.05,.54,.02,s);_.position.y=.72,x.add(_);for(const b of[-.34,.34])for(const C of[-.2,.2])an(x,[b,.7,C],[b,0,C],.015,s);const y=new J(new pt(.045,.045,.035,24),t);y.position.set(.18,.76,0),x.add(y);const M=new J(new St(.015,.002,5,18,Math.PI*1.6),d);M.position.set(-.08,.76,.05),M.rotation.x=Math.PI/2,x.add(M);const S=new Ve;i.add(S);const T=mn(.43,.06,.4,.02,t);T.position.y=.47,S.add(T);const L=mn(.43,.38,.05,.02,t);L.position.set(0,.7,-.18),S.add(L);for(const b of[-.17,.17])for(const C of[-.14,.14])an(S,[b,.46,C],[b,0,C],.012,s);const E=new A;return{root:e,hand:E,table:x,chair:S,update(b,C,w,I){e.visible=!0;const N=!b&&I==="return";m.visible=!b&&!N,x.visible=S.visible=N,e.position.set((b?.homeX??he.x)-3.5,N?-.35:0,2.15),x.position.set(he.x-3.5,0,2.9),S.position.set(he.x-3.5,0,2.1);for(const O of c)N?(O.upper.rotation.x=-1.1,O.upper.position.set(O.x,.85,.15),O.lower.position.set(O.x,.63,.34),O.shoe.position.set(O.x,.42,.39)):(O.upper.rotation.x=0,O.upper.position.set(O.x,.66,.01),O.lower.position.set(O.x,.285,.055),O.shoe.position.set(O.x,.08,.13));const F=C%5/5,B=b?F<.48?F/.48:1-(F-.48)/.52:0,Y=.38+B*.95;e.rotation.z=b?Math.sin(C*1.25)*.018:0,E.set(e.position.x,1.12+B*.15,2.45);for(let O=0;O<2;O++){const j=O===0?-1:1,ue=f[O],ie=b?O===0?[0,1.15+B*.15,.3]:[.06+(w&&F>.48?Math.sin(C*13)*.05:0),1.05+B*.15,.24]:[j*.065+(N?Math.sin(C*2+O)*.018:0),1.08,N?.58:.27],ae=[j*.25,1.1,.12];p(ue.upper,[j*.2,1.4,0],ae),p(ue.lower,ae,ie),ue.palm.position.fromArray(ie)}return{lift:B,angle:Y,hand:E.clone(),downstroke:F>=.48}}}}const Qb=10,e1=2;function t1(){let i=null,e=null,t=null,n=0;return{update({time:s,fighting:r=!1,boat:o={},manualActive:a=!1,autoPhase:l="idle",homeX:c=0}){(e===null||t!==c||s<e)&&(i=s,n=0,t=c,e=s);const d=Math.max(0,Math.min(.25,s-e));e=s;const u=l!=="idle",h=a||Math.abs(o.speed||0)>.04||Math.abs(o.motorPower||0)>.04||Math.abs(o.yawRate||0)>.04;if(!u&&h&&(i=s),r)return n=0,i=s,{mode:"fighting",blend:n,idleFor:0};const f=Math.max(0,s-i),g=u||!h&&f>=Qb,v=g?1:0;return n=Math.max(0,Math.min(1,n+(v?1:-1)*d/e1)),{mode:v?n>=1?"tying":"walkingToTable":n>0?"walkingToBoat":"driving",blend:n,idleFor:f}}}}function n1(i,e){const t=$b(i),n=e.angler,s=Jb(i),r=1.82*n.image.width/n.image.height,o=new Mn(r,1.82,24,36),a=o.attributes.position.array.slice(),l=new At({map:n,transparent:!0,alphaTest:.45,side:Bt,depthWrite:!0,toneMapped:!1}),c=new J(o,l);c.name="realistic-angler-with-activity",c.position.y=.91,s.root.add(c);const d=new Ve;d.name="FlySky-FS-i6X";const u=new J(new en(.2,.19,.06),new we({color:"#181c21",roughness:.65}));d.add(u);const h=new J(new Mn(.1,.045),new At({color:"#99b6a0"}));h.position.set(0,-.05,.031),d.add(h);for(const S of[-.055,.055]){const T=new J(new St(.031,.004,6,20),new we({color:"#747a80",metalness:.4}));T.position.set(S,.025,.033),d.add(T);const L=new J(new pt(.004,.004,.026,8),new we({color:"#b5bbbf",metalness:.7}));L.rotation.x=Math.PI/2,L.position.set(S,.025,.045),d.add(L)}const f=new J(new pt(.004,.006,.1,8),u.material);f.position.y=.14,d.add(f),s.root.add(d);const g=new A(1,0,0),v=new A(0,1,0),p=new A,m=new je,x=t1(),_=s.update.bind(s);let y=null,M=null;return{...s,portrait:c,radio:d,hands:t,get activity(){return M},setCamera(S){y=S},update(S,T,L,E,b={},C=!1){const w=x.update({time:T,fighting:!!S,boat:b,manualActive:C,autoPhase:E,homeX:he.x});M=w;const I=w.mode==="tying",N=w.mode==="walkingToTable"||w.mode==="walkingToBoat",F=_(S,T,L,I?"return":"idle"),B=S?.floatMode&&S.rig?.mode==="whip"?{lift:S.holding?.7:.1,angle:S.holding?.45:.12,reeling:!1,downstroke:!1}:Sb(S,S?.floatMode?!!S.holding:L);for(const xe of s.root.children)xe.visible=xe===c;s.table.visible=s.chair.visible=!1,c.visible=!s.root.userData.firstPerson,s.root.position.set((S?.homeX??he.x)-3.5-w.blend*(Jt(S?.homeX??he.x)>.1?.5:2),Jt(S?.homeX??he.x),2.15-w.blend*(Jt(S?.homeX??he.x)>.1?2.9:2)),S&&!S.floatMode&&(s.root.position.x-=(S.fishSide||0)*1.8),s.root.rotation.set(0,0,0),s.root.userData.activity=w.mode,s.root.userData.lookTarget=I?null:{x:b.x||he.x,z:b.z||8};const Y=!!y&&y.position.z<-.5,O=I?e.anglerTying:!S&&Y?e.anglerDriver:e.angler,j=I?1.45:1.82,ue=j*O.image.width/O.image.height;l.map=O,c.scale.set(ue/r,j/1.82,1),c.position.y=j/2,y&&(y.updateMatrixWorld(),g.setFromMatrixColumn(y.matrixWorld,0),v.setFromMatrixColumn(y.matrixWorld,1),g.z*=-1,v.z*=-1,p.crossVectors(g,v).normalize(),m.makeBasis(g,v,p),c.quaternion.setFromRotationMatrix(m));const ie=o.attributes.position,ae=o.attributes.uv;for(let xe=0;xe<ie.count;xe++){const q=a[xe*3],K=a[xe*3+1],ve=ae.getX(xe),Me=ae.getY(xe),Te=Math.exp(-(((ve-.7)/.23)**2+((Me-.64)/.2)**2)),We=Math.exp(-(((ve-.62)/.16)**2+((Me-.66)/.12)**2));let $e=0,U=0;S?($e=B.lift*.025*Math.max(0,Me-.25),U=Te*B.lift*.12):I?($e=We*Math.sin(T*2.8)*.008,U=We*Math.cos(T*3.4)*.006):N&&(U=Math.sin(T*8+(ve>.5?Math.PI:0))*.012*(1-Me),$e=Math.sin(T*4)*.008*Me),ie.setXYZ(xe,q+$e,K+U,0)}ie.needsUpdate=!0,d.visible=!S&&!I&&!Y,d.position.copy(g).multiplyScalar(.25).addScaledVector(v,1.19),d.quaternion.copy(c.quaternion);const fe=s.root.userData.firstPerson,te=s.root.position.clone().add(fe?new A(.12*Math.min(1,y?.aspect||1),1.56+(S?B.lift:0)*.06,.85):new A(.18,1.2+(S?B.lift:0)*.1,.34));anglerView.grip(te,s.root.position,S);return t.update(te,B,T,!!S),{...F,...B,hand:te}}}}function i1(i){return Number.isInteger(i.rodSlot)&&i.rodSlot>=0&&i.rodSlot<3?i.rodSlot:i.side==="right"?1:0}function s1(i,e){const t=i?.phase==="biting",n=i?.biteDirection==="toward",s=t&&Math.sin(e*(n?7:14))>0;return{biting:t,toward:n,pulse:s,swing:t?n?.18:-1.12:-.35}}function r1(i){const e=new Ve;e.name="three-rod-pod-with-alarms-and-swingers",e.userData.rods=3,i.add(e);const t=new we({color:"#303c40",metalness:.65,roughness:.35}),n=new we({color:"#172025",roughness:.8}),s=new we({color:"#283336",metalness:.2,roughness:.5});function r(u,h,f,g=.018,v=t){const p=new A(...h),m=new A(...f),x=new J(new pt(g,g,p.distanceTo(m),20),v);return x.position.copy(p).add(m).multiplyScalar(.5),x.quaternion.setFromUnitVectors(new A(0,1,0),m.sub(p).normalize()),u.add(x),x}const o=new we({color:"#a91f28",metalness:.65,roughness:.32});for(const u of[-1,1])for(const h of[-1,1])r(e,[u*.07,.45,h*.06],[u*.7,0,h*.65],.023),r(e,[u*.43,.19,h*.4],[u*.7,0,h*.65],.015);const a=new J(new pt(.095,.095,.11,16),o);a.position.y=.48,e.add(a),r(e,[0,.56,-.8],[0,.56,.8],.029);for(const u of[-.65,.65]){r(e,[0,.55,u],[0,.7,u],.026,o);for(const h of[-1,1])r(e,[0,.65,u],[h*.26,.84,u],.018);r(e,[-.6,.84,u],[.6,.84,u],.022,o);for(const h of[-.5,0,.5])r(e,[h,.84,u],[h,.9,u],.009)}const l=[],c=[],d=[];for(let u=0;u<3;u++){const h=(u-1)*.5,f=new Ve;f.name="carp-rod-"+(u+1),e.add(f),l.push(f),r(f,[h,.79,-1.15],[h,1.01,2.5],.009,s),r(f,[h,.79,-1.15],[h,.82,-.65],.02,n);const g=new A(0,.22,3.65).normalize(),v=new A(0,-g.z,g.y);for(const[M,S]of[.26,.46,.63,.76,.86,.94,1].entries()){const T=[.05,.04,.03,.025,.02,.016,.012][M],L=new Ve;L.name="carp-guide-"+(M+1),L.userData.diameter=T,L.add(new J(new St(T/2,.0018,6,24),t),new J(new St(T/2-.0018,.0012,4,24),n)),L.position.set(h,.79+.22*S,-1.15+3.65*S).addScaledVector(v,T/2+.006),L.quaternion.setFromUnitVectors(new A(0,0,1),g),f.add(L)}const p=new J(new ft(.055,10,8),t);p.scale.set(.75,1,1.25),p.position.set(h,.72,-.65),f.add(p),r(f,[h,.72,-.65],[h+.1,.71,-.65],.009);const m=new J(new en(.075,.1,.065),n);m.position.set(h,.9,.65),e.add(m);const x=new J(new ft(.012,8,6),new At({color:[16733508,8775275,6863103][u]}));x.position.set(h,.95,.69),e.add(x),c.push(x);const _=new Ve;_.position.set(h,.85,.69),e.add(_),r(_,[0,0,0],[0,-.19,.035],.006);const y=new J(new No(.02,.04,3,6),new we({color:[15225922,8245597,6400489][u],roughness:.4}));y.position.set(0,-.21,.035),_.add(y),d.push(_)}return Wb(e),{root:e,rods:l,alarms:c,swingers:d,update(u,h){e.position.set(he.x-3,-.02,2);const f=u?.deployed||[];for(let g=0;g<3;g++){const v=f.find(m=>i1(m)===g),p=s1(v,h);l[g].visible=v?.phase!=="fighting",c[g].material.color.set([16733508,8775275,6863103][g]).multiplyScalar(p.pulse?1:p.biting?.18:.1),c[g].scale.setScalar(p.pulse?1.7:1),d[g].rotation.x=p.swing+(p.biting?Math.sin(h*9)*.04:0),d[g].userData.direction=p.toward?"toward":"away"}}}}const Li=[{id:"carp",name:"Карп",min:8,max:26,chance:.28,color:"#a48c49"},{id:"mirror",name:"Зеркальный карп",min:10,max:30,chance:.24,color:"#c39b55"},{id:"sazan",name:"Сазан",min:8,max:25,chance:.21,color:"#9b792e"},{id:"amur",name:"Белый амур",min:10,max:32,chance:.2,color:"#8a9e78"},{id:"catfish",name:"Сом",min:18,max:55,chance:.07,color:"#59696a"}],mo=["Бойл","Кукуруза","Горох"],$i=(i,e,t)=>Math.max(e,Math.min(t,i));class o1{constructor(e=Math.random){this.random=e,this.reset()}reset(){this.loaded={left:null,right:null,single:null},this.deployed=[],this.catches=[],this.serial=0,this.reeling=!1,this.drag=50}get active(){return this.deployed.find(e=>["biting","fighting","caught","lost"].includes(e.phase))||null}hasLoaded(){return Object.values(this.loaded).some(Boolean)}load(e,t="Бойл"){return!(e in this.loaded)||!mo.includes(t)?!1:(this.loaded[e]={bait:t,lead:100},!0)}deploy(e,t){const n=this.loaded[e];if(!n)return null;this.deployed=this.deployed.filter(r=>r.side!==e||r.phase!=="waiting");this.loaded[e]=null;const s={...n,id:++this.serial,side:e,x:t.x,z:t.z,homeX:he.x,homeZ:he.z,phase:"waiting",age:0,wait:22+this.random()*48};return this.deployed.push(s),s}hook(){const e=this.active;return e?.phase!=="biting"?!1:(e.phase="fighting",e.fightAge=0,e.pumpAge=0,e.reelAngle=0,e.distance=Math.max(3,Math.hypot(e.x-(e.homeX??0),e.z-(e.homeZ??8))),e.initialDistance=e.distance,e.stamina=1,e.tension=40,e.overload=0,e.seed=this.random()*100,this.reeling=!1,!0)}acknowledge(){const e=this.active;return e&&["caught","lost"].includes(e.phase)?(this.deployed=this.deployed.filter(t=>t!==e),this.reeling=!1,!0):!1}tick(e){const t=$i(e,0,.25),n=this.active;for(const s of this.deployed)if(s.age+=t,s.phase==="waiting"&&!n){if(s.wait-=t*yp("carp",s,{x:s.homeX??he.x,z:s.homeZ??he.z}),s.wait<=0){let r=this.random(),o=Li.at(-1);for(const l of Li)if(r-=l.chance,r<=0){o=l;break}s.fish=o.id;const a=_p("carp",s,{x:s.homeX??he.x,z:s.homeZ??he.z},this.random);s.weight=this.selectWeight?this.selectWeight(a,o.id):Math.round((o.min+a()*(o.max-o.min))*10)/10,s.phase="biting",s.biteDirection=this.random()<.3?"toward":"away",s.rodSlot=s.side==="right"?1:s.side==="left"?0:2,s.biteLeft=15;break}}else if(s.phase==="biting")s.biteLeft-=t,s.biteLeft<=0&&(s.phase="lost",s.reason="Рыба ушла: подсечка запоздала.");else if(s.phase==="fighting"){s.fightAge+=t,s.fishSide=Math.sin(s.fightAge*.24+s.seed)*Math.min(1,s.distance/8),this.reeling&&(s.pumpAge=(s.pumpAge||0)+t);const r=(Math.sin(s.fightAge*1.15+s.seed)+1)/2,o=(.8+s.weight/50)*(.4+.6*s.stamina);s.surge=r,this.reeling&&s.pumpAge%5.2/5.2>=.46&&r<=.82&&(s.reelAngle=(s.reelAngle||0)+t*12);const a=15+this.drag*.55+r*34*o+(this.reeling?25:0);if(s.tension+=(a-s.tension)*(1-Math.exp(-t*4)),s.tension=$i(s.tension,0,120),s.overload=s.tension>96?s.overload+t:Math.max(0,s.overload-t*2),s.overload>1.8){s.phase="lost",s.reason="Обрыв лески. Во время рывка отпускайте катушку или ослабьте фрикцион.",this.reeling=!1;continue}s.idleTime=this.reeling?0:(s.idleTime||0)+t,s.stamina=$i(s.stamina+t*(this.reeling?-.014:s.idleTime>3?.015:0),0,1),this.reeling&&s.tension<92&&(s.distance-=t*(1.3+(1-s.stamina)*2.2)*(.4+this.drag/100)),r>.78&&s.stamina>.15&&(s.distance+=t*.65*s.stamina),s.distance=$i(s.distance,1.5,s.initialDistance+35),Yb(s,t,this.random),s.distance<=2&&s.stamina<.45&&(s.phase="caught",s.stamina=0,this.reeling=!1)}else if(s.phase==="caught")if(["scooping","carrying","done"].includes(s.netStage)){if(!s.catchRecorded){s.catchRecorded=!0;const o={fish:s.fish,weight:s.weight};this.catches.unshift(o),this.catches=this.catches.slice(0,20),this.onCatch?.(o)}}else s.stamina=$i((s.stamina||0)+t*.025,0,1),s.stamina>=.2&&(s.phase="fighting",s.idleTime=0,s.distance=Math.max(2.5,s.distance||2),this.reeling=!1)}snapshot(){return JSON.parse(JSON.stringify({loaded:this.loaded,deployed:this.deployed,catches:this.catches,serial:this.serial,drag:this.drag}))}restore(e){if(!e||typeof e!="object")return;this.reset();for(const n of Object.keys(this.loaded)){const s=e.loaded?.[n];s&&mo.includes(s.bait)&&this.load(n,s.bait)}const t=["waiting","biting","fighting","caught","lost"];for(const n of(Array.isArray(e.deployed)?e.deployed:[]).slice(0,8))!Number.isFinite(n.x)||!Number.isFinite(n.z)||Math.abs(n.x)>1e3||Math.abs(n.z)>1e3||!t.includes(n.phase)||n.phase!=="waiting"&&!Li.some(s=>s.id===n.fish)||n.phase==="fighting"&&![n.distance,n.initialDistance,n.stamina,n.tension,n.fightAge,n.seed,n.weight].every(Number.isFinite)||mo.includes(n.bait)&&this.deployed.push({...n,age:Math.max(0,Number(n.age)||0),wait:$i(Number(n.wait)||30,1,70),biteLeft:$i(Number(n.biteLeft)||15,1,15),overload:0});this.serial=Math.max(Number(e.serial)||0,...this.deployed.map(n=>Number(n.id)||0)),this.drag=$i(Number(e.drag)||50,10,85),this.catches=(Array.isArray(e.catches)?e.catches:[]).filter(n=>Li.some(s=>s.id===n.fish)&&Number.isFinite(n.weight)&&n.weight>0&&n.weight<100).slice(0,20)}}function stowRig(rig,side){
 const lead=rig.getObjectByName("six-rib-elongated-carp-lead");
 for(const part of rig.children)part.visible=part===lead;
 lead.rotation.set(Math.PI/2,0,0);
 lead.position.set(-.009,0,-.031);
 const line=new we({color:0xb8a972,roughness:.7});
 const metal=new we({color:0x909794,metalness:.4,roughness:.42});
 function curve(points,width,material){
  const path=new br(points.map(p=>new A(...p)));
  if(material===line&&width===.0008){
   // Fold 20 cm of braid into the hopper without moving either attachment.
   const braid=path.points;
   let lo=-.057,hi=-.014;
   for(let j=0;j<20;j++){
    braid[5].z=(lo+hi)/2;path.updateArcLengths();
    if(path.getLength()>.20)lo=braid[5].z;else hi=braid[5].z
   }
  }
  const mesh=new J(new Ns(path,96,width,6,false),material);
  if(width===.0008)mesh.name="folded-leader";
  rig.add(mesh)
 }
 curve([[-.009,0,-.006],[-.018,0,.016],[-.009,.002,.032],[.019,.001,.015],[.019,0,-.015],[.012,0,-.04],[.005,0,-.016],[.006,.001,.022]],.0008,line);
 curve([[.006,.001,.022],[.006,0,.035],[.014,0,.037],[.016,0,.029]],.0013,metal);
 curve([[.006,.001,.033],[.003,0,.04],[-.005,0,.044]],.00085,line);
 const bait=new J(new ft(.008,16,10),new we({color:0xe37f27,roughness:.65}));
 bait.position.set(-.005,0,.044);rig.add(bait);
 rig.userData.stowedBait=bait;
 rig.position.set(side==="single"?0:side==="left"?-.125:.125,.164,-.285);
}
const Yh=Xb;function a1(i,e,t){const n=new J(new pt(.025,.025,.09,16),new we({color:"#358776",roughness:.35}));n.name="fish-antiseptic-bottle",n.visible=!1,i.add(n);const s=Kb(i,t.netPartner),r=qb(i),o=r1(i),a=Zb(i),l=n1(i,t),c=l.root,d={};for(const[p,m]of[["left",-.14],["right",.14],["single",0]]){const x=Yh();stowRig(x,p),x.visible=!1,e.add(x),d[p]=x}const u=new Ve;u.name="fishing-lines-and-rigs",i.add(u);let h="";const f=[];function g(p){for(const m of f)m.group.traverse(x=>{x.geometry?.dispose(),x.material&&x.material.dispose()});u.clear(),f.length=0,p.forEach((m,x)=>{const _=new Ve,y=Yh(),M=(m.homeX??0)-3.5+x%3*.5,S=new Qt(new Je().setFromPoints(Array.from({length:9},()=>new A)),new sn({color:"#283d36"})),T=Sp();_.add(T.root);const L=new Qt(new Je().setFromPoints(Array.from({length:10},()=>new A)),new sn({color:"#d0d9ca",transparent:!0,opacity:.5}));L.frustumCulled=S.frustumCulled=!1;const E=new J(new St(.22,.009,4,32),new At({color:"#f6cf6a",transparent:!0,opacity:.65,depthWrite:!1}));E.rotation.x=-Math.PI/2;const b=new Ve,C=new J(new ft(1,20,12),new we({color:"#b59a57",roughness:.35,metalness:.15}));C.scale.set(.17,.24,.57),b.add(C);const w=new Je;w.setAttribute("position",new Ge([0,0,-.48,-.24,.14,-.85,.24,-.14,-.85,0,0,-.48,.24,.14,-.85,-.24,-.14,-.85],3)),w.computeVertexNormals();const I=new J(w,new we({color:"#85744c",side:Bt,roughness:.5}));b.add(I);for(const F of[-1,1]){const B=new J(new ft(.025,8,6),new At({color:"#0b1417"}));B.position.set(F*.13,.09,.4),b.add(B)}const N=new us(new Oi({map:t.mirror,transparent:!0,alphaTest:.35,depthWrite:!1,toneMapped:!1}));N.name="photorealistic-fish",_.add(N),_.add(y,S,L,E,b),u.add(_),f.push({group:_,gear:y,rod:S,line:L,ring:E,fish:b,photo:N,body:C,tail:I,rodX:M,carpRod:T,id:m.id})})}function v(p,m){const x=p?.deployed.find(w=>w.phase==="caught"&&w.netStage==="done")||(p?.netLanding?.phase==="caught"?p.netLanding:null),_=r.update(x,performance.now()/1e3);s.update(p?.deployed.find(w=>w.netCalled&&["fighting","caught"].includes(w.phase))||(p?.netLanding?.netCalled&&["fighting","caught"].includes(p.netLanding.phase)?p.netLanding:null),m),o.update(p,m),a.update();const y=p?.deployed.find(w=>w.phase==="fighting"||w.phase==="caught"&&w.netStage!=="done")||(p?.floatFishing?.active?{...p.floatFishing,homeX:he.x,floatMode:!0,fightAge:p.floatFishing.age}:null),M=p?.deployed.find(w=>["fighting","caught"].includes(w.phase)),S=M?.homeX??he.x,T=Jt(S);o.root.position.y+=T,a.root.position.set(S+1,.04+T,2.4),y&&o.root.position.set((y.homeX??he.x)-1.6,-.02+T,3.8);const L=l.update(y,m,p?.reeling,p?.autoPhase,p?.boat,p?.manualActive);l.lastPose=L,p??={loaded:{},deployed:[]};for(const w of Object.keys(d)){d[w].visible=!!p.loaded[w];const I=p.loaded[w]?.bait;
 if(I){
 const rig=d[w];rig.scale.setScalar(1/e.scale.x);
 rig.position.y=p.bins?.[w]?.length?.182:.156;
 rig.userData.stowedBait.material.color.set(I==="Кукуруза"?0xffd24b:I==="Горох"?0x90ba42:0xec802a)
 }}const E=p.deployed||[],b=E.map(w=>w.id).join(",");if(b!==h&&(h=b,g(E)),E.forEach((w,I)=>{const N=f[I];if(!N)return;const F=w.phase==="fighting",B=w.phase==="caught",Y=w.phase==="biting",O=F||B?(w.distance||1.5)/Math.max(3,w.initialDistance||3):1,j=w.homeX??0,ue=w.homeZ??8,drift=F?(.28+.61*(w.surge||0))*Math.sin(m*1.35+(w.seed||0))*Math.min(1,w.distance/3):0,ie=j+(w.x-j)*O+drift,ae=ue+(w.z-ue)*O+(F?.17*Math.sin(m*2.7):0),fe=F?(w.tension||40)/100:.2;mu(N.gear,w.bait),N.gear.position.set(w.x,.16-Math.min(2,w.age*.8),w.z),N.gear.visible=w.age<3,N.rod.visible=!1,N.carpRod.root.visible=F||B&&w.netStage!=="done";const te=L?.hand??new A(N.rodX,1.15,2.45);N.carpRod.update(te,F&&anglerView.eyes?{...L,angle:L?.angle??.4,yaw:Math.atan2(ie-te.x,ae-te.z)}:L||{angle:.4,reeling:!1},w.weight||10,fe,m,F?{x:ie,z:ae,y:.015}:null);const xe=N.line.geometry.attributes.position,q=F?[...N.carpRod.guideCenters,N.carpRod.guideCenters.at(-1).clone().lerp(new A(ie,.015,ae),.5),new A(ie,-.08,ae)]:[new A(N.rodX,.98,4.5),new A((N.rodX+ie)/2,.2,(4.5+ae)/2),new A(ie,-1.8,ae)];q.forEach((U,ce)=>xe.setXYZ(ce,U.x,U.y,U.z)),xe.needsUpdate=!0,N.line.geometry.setDrawRange(0,q.length),N.line.visible=!["lost","caught"].includes(w.phase),N.ring.position.set(ie,.025,ae),N.ring.scale.setScalar(Y?1+Math.sin(m*8)*.25:F?1+Math.sin(m*4)*.15:1),N.ring.visible=Y||F||w.age<2,N.fish.visible=!1,N.photo.visible=B,N.photo.material.depthTest=!B,N.photo.renderOrder=B?100:0;const K=t[Gb(w.fish)]||t.mirror;N.photo.material.map=K;const ve=(w.fish==="catfish"?1.25:w.fish==="amur"?.85:.7)+(w.weight||10)/70,Me=B?Math.min(1.08,ve):ve;N.photo.scale.set(Me,Me*K.image.height/K.image.width,1),N.photo.position.set(ie+(F?Math.sin(m*2)*.2:0),B?.3:-.1,ae),B&&(N.photo.position.set((w.homeX??he.x)+1,.61+Jt(w.homeX??he.x)+il(w,performance.now()/1e3).lift,2.4),w.netCalled&&s.stage!=="done"&&N.photo.position.copy(s.fishPosition));const Te=jb(w);N.photo.rotation.z=Te.active?Te.roll:0,Te.active&&(N.photo.position.y=Te.height,N.ring.scale.setScalar(1.5+Te.height));const We=Li.find(U=>U.id===w.fish);We&&N.body.material.color.set(We.color);const $e=.7+(w.weight||10)/45;N.fish.scale.setScalar($e),N.body.scale.z=w.fish==="catfish"?.9:w.fish==="amur"?.75:.57,N.body.scale.x=w.fish==="catfish"?.22:.17,N.fish.position.set(ie+(F?Math.sin(m*2)*.25:0),B?.15:-.12,ae),B&&N.fish.position.set(N.rodX,.25,2.4),N.fish.rotation.set(0,Math.atan2(-w.x,8-w.z)+Math.sin(m*4)*.12,B?Math.PI/2:Math.sin(m*3)*.12),N.tail.rotation.y=Math.sin(m*6)*.35,lakeLens.fight(N,w,m,ie,ae,Te,F,Me);if(F)anglerView.track(ie,Te.active?Te.height:.015,ae)}),_.active&&x){const w=x.homeX??he.x;l.hands.update(new A(w+1,1.35+Jt(w)+_.lift,2.4),{angle:.4,reelAngle:0},m,!0)}const C=E.find(w=>w.phase==="caught"&&w.netStage==="done"&&m-(w.careAt??-100)<2.5)||(p.netLanding?.phase==="caught"&&p.netLanding.netStage==="done"&&m-(p.netLanding.careAt??-100)<2.5?p.netLanding:null);if(n.visible=!!C,C){const w=C.homeX??he.x,I=new A(w+1+Math.sin(m*5)*.09,.9+Jt(w),2.4);l.hands.update(I,{angle:.2,reelAngle:0},m,!0),n.position.copy(I).add(new A(0,-.06,.03)),n.rotation.z=.4}}return{loaded:d,deployed:u,helper:s,weighing:r,pod:o,cradle:a,actor:l,angler:c,textures:t,update:v}}const ic=[{id:"couch-grass",name:"Пырей",min:.3,max:.7},{id:"dandelion",name:"Одуванчик",min:.16,max:.32},{id:"hemp",name:"Конопля",min:.8,max:1.45},{id:"hogweed",name:"Борщевик",min:1.2,max:1.8}],l1=["./textures/grass-couch-grass.png","./textures/grass-dandelion.png","./textures/grass-hemp.png","./textures/grass-hogweed.png"];async function c1(i){return Promise.all(l1.map(async e=>{const t=await new Bo().loadAsync(e);return t.colorSpace=Dt,t.anisotropy=Math.min(8,i.capabilities.getMaxAnisotropy()),t}))}function u1(i,e,t,n){const s=ic.map(()=>[]),r={value:0};for(let u=0;u<9500;u++){const h=u<5e3?-203+t()*436:-38+t()*76,f=-9+t()*13.3,g=(Math.sin(h*.31+f*.7)+Math.cos(h*.17-f*.8)+2)/4;if(t()>.35+g*.65)continue;const v=t();let p=v<.72?0:v<.91?1:v<.965?2:3;Math.abs(h)<9&&p>1&&(p=0);const m=ic[p],x=Math.abs(h)<4&&f>-3?.1+t()*.08:m.min+t()*(m.max-m.min);Math.abs(h)<2.5&&f>-3&&t()<.85||s[p].push({x:h,z:f,y:n(h,f)-.025,height:x,angle:t()*Math.PI*2,tint:.85+t()*.15})}const o=new Ve;o.name="fisherman-shore-meadow",o.count=s.reduce((u,h)=>u+h.length,0);const a=new ht,l=new Ie;let c=NaN;const d=ic.map((u,h)=>{const f=e[h],g=f.image.width/f.image.height,v=[],p=[];for(let y=0;y<3;y++){const M=y*Math.PI/3;for(const[S,T,L,E]of[[-.5,0,0,0],[.5,0,1,0],[.5,1,1,1],[-.5,0,0,0],[.5,1,1,1],[-.5,1,0,1]])v.push(S*g*Math.cos(M),T,S*g*Math.sin(M)),p.push(L,E)}const m=new Je;m.setAttribute("position",new Ge(v,3)),m.setAttribute("uv",new Ge(p,2)),m.computeVertexNormals();const x=new we({map:f,emissiveMap:f,emissive:16777215,emissiveIntensity:.1,alphaTest:.62,side:Bt,roughness:1});x.onBeforeCompile=y=>{y.uniforms.meadowWind=r,y.vertexShader=`uniform float meadowWind;
`+y.vertexShader,y.vertexShader=y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
transformed.x+=sin(meadowWind*1.3+instanceMatrix[3].x*.8+instanceMatrix[3].z)*position.y*position.y*.025;
#endif`)};const _=new Dn(m,x,s[h].length);return _.name="meadow-"+u.id,_.userData.species=u.name,s[h].forEach((y,M)=>{a.position.set(y.x,y.y,y.z),a.rotation.set(0,y.angle,0),a.scale.setScalar(y.height),a.updateMatrix(),_.setMatrixAt(M,a.matrix),l.setRGB(y.tint,y.tint,y.tint*.96),_.setColorAt(M,l)}),_.computeBoundingSphere(),_.boundingSphere&&(_.boundingSphere.radius+=.1),o.add(_),_});return i.add(o),{group:o,meshes:d,plants:s,update(u,h=0){c!==he.x&&(c=he.x,d.forEach((f,g)=>{s[g].forEach((v,p)=>{const m=Math.abs(v.x-he.x)<4&&v.z>-3,x=m&&(g>1||Math.abs(v.x-he.x)<2.5&&p%5!==0),_=m?Math.min(v.height,.15):v.height;a.position.set(v.x,v.y,v.z),a.rotation.set(0,v.angle,0),a.scale.setScalar(x?0:_),a.updateMatrix(),f.setMatrixAt(p,a.matrix)}),f.instanceMatrix.needsUpdate=!0})),r.value=u,d.forEach(f=>f.material.emissiveIntensity=.1*(1-h))}}}const Rs=[{id:"acacia",name:"Акация",min:9,max:16,weight:26},{id:"poplar",name:"Тополь",min:16,max:24,weight:22},{id:"apple",name:"Яблоня",min:4.5,max:7.5,weight:18},{id:"apricot",name:"Абрикос",min:5,max:8,weight:16},{id:"cherry-plum",name:"Алыча",min:4,max:7,weight:16},{id:"lilac",name:"Сирень",min:2,max:3.5,weight:2}],d1=["./textures/tree-acacia.png","./textures/tree-poplar.png","./textures/tree-apple.png","./textures/tree-apricot.png","./textures/tree-cherry-plum.png","./textures/tree-lilac.png"];async function h1(i){return Promise.all(Rs.map(async(e,t)=>{const n=await new Bo().loadAsync(d1[t]);return n.colorSpace=Dt,n.anisotropy=Math.min(8,i.capabilities.getMaxAnisotropy()),n}))}function f1(i){let e=0;for(let t=0;t<Rs.length;t++)if(e+=Rs[t].weight,i*100<e)return t;return Rs.length-1}function p1(i,e,t,n,s){const r=Rs.map(()=>[]),o={value:0};for(const u of e){const h=f1(t()),f=Rs[h],g=(u.forestRow?32:7)+t()*(u.forestRow?32:14),v=u.x-u.nx*g,p=u.z-u.nz*g;r[h].push({x:v,z:p,y:n(v,p)-.04,height:f.min+t()*(f.max-f.min),angle:t()*Math.PI*2,tint:.9+t()*.1})}const a=new Ve;a.name="mixed-botanical-shore",a.count=e.length;const l=new ht,c=new Ie,d=Rs.map((u,h)=>{const f=s[h],g=f.image.width/f.image.height,v=[],p=[];for(let y=0;y<3;y++){const M=y*Math.PI/3;for(const[S,T,L,E]of[[-.5,0,0,0],[.5,0,1,0],[.5,1,1,1],[-.5,0,0,0],[.5,1,1,1],[-.5,1,0,1]])v.push(S*g*Math.cos(M),T,S*g*Math.sin(M)),p.push(L,E)}const m=new Je;m.setAttribute("position",new Ge(v,3)),m.setAttribute("uv",new Ge(p,2)),m.computeVertexNormals();const x=new we({map:f,emissiveMap:f,emissive:16777215,emissiveIntensity:.12,alphaTest:.65,alphaToCoverage:!1,side:Bt,roughness:1});x.onBeforeCompile=y=>{y.uniforms.treeWind=o,y.vertexShader=`uniform float treeWind;
`+y.vertexShader,y.vertexShader=y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
transformed.x+=sin(treeWind*.65+instanceMatrix[3].x*.13+instanceMatrix[3].z*.09)*pow(position.y,2.)*.008;
#endif`)};const _=new Dn(m,x,r[h].length);return _.name="trees-"+u.id,_.userData.species=u.name,r[h].forEach((y,M)=>{l.position.set(y.x,y.y,y.z),l.rotation.set(0,y.angle,0),l.scale.setScalar(y.height),l.updateMatrix(),_.setMatrixAt(M,l.matrix),c.setRGB(y.tint,y.tint,y.tint*.98),_.setColorAt(M,c)}),_.computeBoundingSphere(),_.boundingSphere&&(_.boundingSphere.radius+=.25),a.add(_),_});return i.add(a),{group:a,meshes:d,plants:r,update(u,h){o.value=u,d.forEach(f=>f.material.emissiveIntensity=.12*(1-h))}}}const m1=.8,wp=.978973388671875,ls=m1/wp,gu=.217,jh=.054*ls,sc=.055*ls,g1=gu*ls-.035,x1=["./textures/reeds-1.png","./textures/reeds-2.png","./textures/reeds-3.png","./textures/reeds-4.png"];async function Ep(i,e){const t=await new Bo().loadAsync(i).catch(()=>{throw new Error("Не загружена текстура берега. Откройте полный архив или CamaraD-START.html")});return t.colorSpace=Dt,t.anisotropy=Math.min(8,e.capabilities.getMaxAnisotropy()),t.wrapS=t.wrapT=Ri,t}function v1(i){return Ep("./textures/shore-vegetation.png",i)}function y1(i){return Promise.all(x1.map(e=>Ep(e,i)))}function _1(){const i=[],e=[];for(let n=0;n<3;n++){const s=n*Math.PI/3,r=Math.cos(s),o=Math.sin(s);for(const[a,l,c,d]of[[-.41,-.045,0,0],[.41,-.045,1,0],[.41,2.7,1,1],[-.41,-.045,0,0],[.41,2.7,1,1],[-.41,2.7,0,1]])i.push(a*r,l,a*o),e.push(.003+c*.994,.003+d*.994)}const t=new Je;return t.setAttribute("position",new Ge(i,3)),t.setAttribute("uv",new Ge(e,2)),t.computeVertexNormals(),t}const sr=i=>{const e=Math.sin(i*127.13+45.7)*43758.5453;return e-Math.floor(e)};function reedBeam(shader,uniforms){
 shader.uniforms.reedLampOrigin=uniforms.boatLampPosition;
 shader.uniforms.reedLampAxis=uniforms.boatLampDirection;
 shader.uniforms.reedLampPower=uniforms.boatLampPower;
 shader.vertexShader='varying vec3 reedWorld;\n'+shader.vertexShader.replace('#include <project_vertex>',`
  reedWorld=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
  #include <project_vertex>`);
 shader.fragmentShader=`varying vec3 reedWorld;
 uniform vec3 reedLampOrigin;
 uniform vec3 reedLampAxis;
 uniform float reedLampPower;
 `+shader.fragmentShader.replace('#include <emissivemap_fragment>',`
  #include <emissivemap_fragment>
  vec3 beamVec=reedWorld-reedLampOrigin;
  float beamDist=length(beamVec);
  vec2 aim=normalize(reedLampAxis.xz);
  float ahead=dot(beamVec.xz,aim);
  float across=abs(dot(beamVec.xz,vec2(aim.y,-aim.x)));
  float cone=(1.-smoothstep(.085,.29,across/max(.01,ahead)))*step(.01,ahead);
  float beamHeight=beamVec.y-ahead*clamp(reedLampAxis.y-.078,-.05,.05);
  cone*=1.-smoothstep(.07,.17,abs(beamHeight)/max(1.5,ahead));
  float reach=(1.-smoothstep(45.,56.,beamDist))/(1.+.00045*beamDist*beamDist);
  totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.88,.59)*reedLampPower*cone*reach*4.8;
 `)
}

function M1(i,e,t,water){if(!Array.isArray(e)||e.length!==4)throw new Error("Для камыша нужны четыре текстуры");const n=NM(),s={value:0},r=_1(),o=new Ve;o.name="mixed-natural-reed-beds",o.count=n.length;const a=e.map((l,c)=>{const d=n.filter(p=>p.variant===c),u=t()*1e3,h=new we({map:l,emissiveMap:l,emissive:16777215,emissiveIntensity:.08,alphaTest:.42,alphaToCoverage:!0,side:Bt,roughness:.96});h.onBeforeCompile=p=>{p.uniforms.reedWind=s,p.vertexShader=`uniform float reedWind;
`+p.vertexShader,p.vertexShader=p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
    #ifdef USE_INSTANCING
    float reedHeight=max(0.,position.y);
    float reedPhase=instanceMatrix[3].x*.37+instanceMatrix[3].z*.19;
    transformed.x+=sin(reedWind*1.15+reedPhase+reedHeight*.7)*reedHeight*.008;
    transformed.z+=cos(reedWind*.83+reedPhase)*reedHeight*.004;
    #endif`);reedBeam(p,water.material.uniforms)};const f=new Dn(r,h,d.length);f.name="natural-reeds-variant-"+(c+1),f.userData.variant=c;const g=new ht,v=new Ie;return d.forEach((p,m)=>{const x=(p.seed??m*31+c)*997+u,_=.78+sr(x+1)*.34,y=.63+sr(x+2)*.49;g.position.set(p.x,.005,p.z),g.rotation.set(0,sr(x+3)*Math.PI*2,0),g.scale.set(_,y,_),g.updateMatrix(),f.setMatrixAt(m,g.matrix);const M=.91+sr(x+5)*.09;v.setRGB(M,.94+sr(x+6)*.06,.88+sr(x+7)*.1),f.setColorAt(m,v)}),f.instanceMatrix.needsUpdate=!0,f.instanceColor&&(f.instanceColor.needsUpdate=!0),f.computeBoundingSphere(),f.boundingSphere&&(f.boundingSphere.radius+=.06),o.add(f),f});return o.userData.variantCounts=a.map(l=>l.count),o.userData.clumpRadius=es,i.add(o),{reeds:o,meshes:a,samples:n,textures:e,passages:UM(),update:(l,c=0)=>{s.value=l,a.forEach(d=>{d.material.emissiveIntensity=.08*(1-c)})}}}function Tp(i){let e=i;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function Kh(i,e){if(Bi(i,e))return-.4;const t=Math.max(0,ko(i,e)-5)*.025,n=Math.sin(i*.037+e*.021)*Math.cos(e*.028-i*.013);return-.025+Math.min(7,t)*(.85+n*.15)+Math.min(1,t)*n*.06}function b1(){const i=Tp(723),e=document.createElement("canvas");e.width=e.height=512;const t=e.getContext("2d");t.fillStyle="#a0a18d",t.fillRect(0,0,512,512);for(let s=0;s<42e3;s++){const r=75+i()*100;t.fillStyle=`rgba(${r},${r+i()*12},${r-8},${.12+i()*.22})`;const o=i()*512,a=i()*512;t.fillRect(o,a,.5+i()*3,.5+i()*3)}for(let s=0;s<1800;s++){const r=i()*512,o=i()*512;t.strokeStyle=i()>.4?"#8e987176":"#665d4d55",t.lineWidth=.4+i(),t.beginPath(),t.moveTo(r,o),t.lineTo(r+(i()-.5)*8,o-i()*8),t.stroke()}const n=new xi(e);return n.colorSpace=Dt,n.wrapS=n.wrapT=pi,n}function S1(i){const e=b1();e.repeat.set(120,120);const t=new Mn(1800,1800,160,160);t.rotateX(-Math.PI/2);const n=t.getAttribute("position"),s=[];for(let a=0;a<n.count;a++){const l=n.getX(a),c=n.getZ(a)+220,d=Kh(l,c);n.setXYZ(a,l,d,c);const u=ko(l,c),h=(Math.sin(l*.09)*Math.cos(c*.07)+1)/2,f=vt.smoothstep(u,2,20),g=new Ie("#3c3930").lerp(new Ie("#70835a"),f).multiplyScalar(.77+h*.32);if(c<4.8&&c>-20&&l>-205&&l<235){const v=vt.smoothstep(5-c,.4,2);g.lerp(new Ie("#526e38").multiplyScalar(.8+h*.35),v*.85),Math.abs(l)<2.5&&c>-3&&g.lerp(new Ie("#39362e"),.7)}s.push(g.r,g.g,g.b)}t.setAttribute("color",new Ge(s,3)),t.computeVertexNormals();const r=new J(t,new we({map:e,bumpMap:e,bumpScale:.035,vertexColors:!0,roughness:1}));r.name="textured-shore-terrain",i.add(r);const o=e.clone();return o.repeat.set(1,1),o.needsUpdate=!0,{land:r,heightAt:Kh,bankMaterial:new we({map:o,bumpMap:o,bumpScale:.02,color:"#4a473b",side:Bt,roughness:.87})}}function w1(){const i=Tp(6543),e=[],t=[],n=[],s=[],r=new si,o=new A;for(let l=0;l<30;l++){const c=i()*Math.PI*2,d=i()*2-1,u=Math.sqrt(1-d*d),h=Math.cbrt(.25+i()*.75),f=new A(Math.cos(c)*u*h,d*h,Math.sin(c)*u*h),g=.82+i()*.44;r.setFromEuler(new In(i()*Math.PI,i()*Math.PI*2,i()*Math.PI*2)),o.set(0,0,1).applyQuaternion(r);const v=[[-1,-1],[1,-1],[1,1],[-1,1]],p=[0,1,2,0,2,3],m=.86+i()*.14;for(const x of p){const[_,y]=v[x],M=new A(_*g*.5,y*g*.65,0).applyQuaternion(r).add(f);e.push(M.x,M.y,M.z),t.push(o.x,o.y,o.z),n.push(.504+(_+1)/2*.492,.005+(y+1)/2*.99),s.push(m,m,m*.92)}}const a=new Je;return a.setAttribute("position",new Ge(e,3)),a.setAttribute("normal",new Ge(t,3)),a.setAttribute("uv",new Ge(n,2)),a.setAttribute("color",new Ge(s,3)),a}function E1(i,e,t,n,s,r){const o=p1(i,e,t,n,r),a=o.group,l=new we({map:s,alphaTest:.62,side:Bt,vertexColors:!0,roughness:1,emissive:16777215,emissiveMap:s,emissiveIntensity:.12}),c=w1(),d=new ht,u=fp(3.5),h=new Dn(c,l,u.length);h.name="layered-shore-understory",u.forEach((v,p)=>{const m=4+t()*7,x=v.x-v.nx*m,_=v.z-v.nz*m,y=1.1+t()*1.2;d.position.set(x,n(x,_)+y*.85,_),d.rotation.set(t()*.3,t()*Math.PI*2,0),d.scale.set(y,y*.8,y),d.updateMatrix(),h.setMatrixAt(p,d.matrix)}),i.add(h);const f=Va(4),g=new Dn(new Ku(.1,1),new we({color:"#77796d",roughness:.9}),f.length);return f.forEach((v,p)=>{const m=.5+t()*2.7,x=v.x-v.nx*m,_=v.z-v.nz*m;d.position.set(x,.035,_),d.rotation.set(t()*3,t()*6,0),d.scale.set(.4+t(),.3+t()*.5,.4+t()),d.updateMatrix(),g.setMatrixAt(p,d.matrix)}),i.add(g),{foliage:a,shrubs:h,stones:g,species:o,update:(v,p=0)=>{o.update(v,p),l.emissiveIntensity=.12*(1-p)}}}function T1(i){const e=new Dn(new ft(.0055,6,4),new we({color:"#d8f2ed",roughness:.25,transparent:!0,opacity:.35}),220);e.name="powered-propeller-bubbles",e.frustumCulled=!1,e.count=0,i.add(e);const t=new Dn(new Uo(.012,6),new At({color:"#d7ece4",transparent:!0,opacity:.24,depthWrite:!1,side:Bt}),220);t.frustumCulled=!1,t.count=0,i.add(t);const n=new Uint8Array(1024*4);for(let l=0;l<32;l++)for(let c=0;c<32;c++){const d=(l*32+c)*4,u=Math.max(0,1-Math.hypot(c-15.5,l-15.5)/15.5);n[d]=n[d+1]=n[d+2]=255,n[d+3]=Math.round(u*u*210)}const s=new Do(n,32,32);s.needsUpdate=!0,t.material.map=s,t.material.needsUpdate=!0;const r=new ht;let o=0;function a(l,c,d){if(o=vt.damp(o,Math.abs(l.motorPower||0),5,d),o<.015){e.count=t.count=0;return}let u=0;const h=Math.floor(120*o),f=Math.cos(l.a),g=Math.sin(l.a),v=(l.motorPower||0)<0?1:-1;for(let p=0;p<h;p++){const m=(c*1.4+p*.618033)%1,x=Math.sin(p*12.9+c*7),_=x*(.012+m*.16)*o,y=-.46*ls*((l.length||.8)/.8)+v*m*(.35+o*1),M=l.x+_*f+y*g,S=l.z-_*g+y*f;if(!Bi(M,S))continue;r.position.set(M,.002+Math.sin(m*Math.PI)*.012*o,S),r.rotation.set(0,p,0);const T=(.4+m*.55)*o;r.scale.set(T,T*.6,T),r.updateMatrix(),e.setMatrixAt(u,r.matrix),r.position.y=.012,r.rotation.set(-Math.PI/2,0,p),r.scale.setScalar((.5+m*1.4)*o),r.updateMatrix(),t.setMatrixAt(u++,r.matrix)}e.count=t.count=u,e.instanceMatrix.needsUpdate=!0,t.instanceMatrix.needsUpdate=!0}return{bubbles:e,foam:t,update:a,get intensity(){return o}}}const xu=3,A1=5.5,Ia=1350,rc=9.81,oc=1.35,Ap=640,Rp=.45;function $h(i){const e=Math.sin(i*127.13+45.7)*43758.5453;return e-Math.floor(e)}function R1(i,e,t,landing=false){const n=e/Ia*xu,s=t-n;if(!landing&&s<0)return null;let r=i;const o=i.path||[];if(o.length){let g=0,v=o.length-1;for(;g<v;){const p=Math.ceil((g+v)/2);o[p].age<=n?g=p:v=p-1}r=o[g]}const a=Math.max(.035,r.height??g1),l=(oc+Math.sqrt(oc**2+2*rc*a))/rc;if(!landing&&s>l+Rp)return null;const c=r.a+e*2.399963+n*Ap,d=.75+(A1-.75)*$h(e+1)**1.5,u=Math.sqrt(d*d-sc**2)*(landing?1:Math.min(1,s/l)),h=r.x+Math.sin(r.a)*jh,f=r.z+Math.cos(r.a)*jh;return{x:h+Math.sin(c)*sc+Math.cos(c)*u,z:f+Math.cos(c)*sc-Math.sin(c)*u,y:s<l?a+oc*s-.5*rc*s*s:-(s-l)*.12,age:s,contact:l,radius:d,scale:1.52+$h(e+7)*1.12}}function tipFloors(boat){
 const plates=[];
 for(const side of ['left','right','single']){
  const mono=side==='single',sign=side==='left'?-1:1,root=new Ve();
  const width=mono?.304:.084,length=mono?.36:.168;
  root.position.set(mono?0:sign*.169,mono?.239:.163,mono?-.309:-.284);
  const tray=new Ve();tray.position.set(mono?0:-sign*width/2,0,mono?length/2:0);root.add(tray);
  const material=new we({color:0x30363a,metalness:.48,roughness:.48});
  const plate=new J(new en(width,.007,length),material);tray.add(plate);
  for(let j=-1;j<=1;j++){
   const rib=new J(new en(width*.85,.005,.006),new we({color:0x888d83,metalness:.53,roughness:.4}));
   rib.position.set(0,.005,j*length*.28);tray.add(rib)
  }
  const load=new Dn(new ft(1,6,4),new we({roughness:.9}),mono?560:190);
  load.frustumCulled=false;tray.add(load);
  const pose=new ht();
  for(let j=0;j<load.count;j++){
   pose.position.set(($h(j+31)-.5)*width*.94,.011+$h(j+829)*.01,($h(j+47)-.5)*length*.94);
   pose.scale.setScalar((mono?.006:.003)*(.8+$h(j)*.9));pose.updateMatrix();
   load.setMatrixAt(j,pose.matrix);load.setColorAt(j,new Ie([0xe6b242,0x965422,0xffcb53,0xb1833a][j%4]))
  }
  boat.add(root);root.visible=false;
  plates.push((events)=>{
   const e=events.findLast(r=>r.side===side);
   root.visible=!!e&&e.age<2.2;
   if(!root.visible)return;
   const open=vt.smoothstep(e.age,.12,1.12)*(1-vt.smoothstep(e.age,1.65,2.18));
   if(mono)root.rotation.x=-1.24*open;else root.rotation.z=-sign*1.22*open;
   load.count=e.food.length?Math.floor(load.instanceMatrix.count*(1-vt.smoothstep(e.age,.36,1.3))):0;
   load.position.set(mono?0:sign*width*.32*open,0,mono?-length*.3*open:0)
  })
 }
 return events=>plates.forEach(update=>update(events))
}

function C1(i,e){const t=new Ve;t.name="centrifugal-spinner-rotor",t.position.set(0,gu,.054);const n=new en(.054,.006,.012),s=new we({color:"#313a32",metalness:.4,roughness:.4});for(let d=0;d<4;d++){const u=new J(n,s),h=d*Math.PI/2;u.position.set(Math.cos(h)*.028,0,Math.sin(h)*.028),u.rotation.y=-h,t.add(u)}e.add(t);const r=new Dn(new ft(.007,6,4),new we({color:16777215,roughness:.8}),Ia*2);r.frustumCulled=!1,r.count=0,r.name="centrifugal-bait",i.add(r);const o=new Dn(new St(.05,.003,3,16),new At({color:"#d4ded3",transparent:!0,opacity:.58,depthWrite:!1}),Ia*2);o.name="centrifugal-water-impacts",o.frustumCulled=!1,o.count=0,i.add(o);const a=new ht,l=new Ie;function c(d,u,h){let f=0,g=0,v=!1;for(const p of d){if(p.side!=="spinner"||p.age>4)continue;if(v||=p.age<xu,p.age<=xu){const _=e.position.y+gu*e.scale.y;p.path??=[];const y=p.path.at(-1);y&&(y.height??=_),(!y||p.age-y.age>.015)&&p.path.push({age:p.age,x:u.x,z:u.z,a:u.a,height:_})}const m=p.food.join(" "),x=m.includes("Кукуруза")?"#ffd138":m.includes("Горох")?"#94c343":m.includes("Бойлы")?"#d17c4b":"#e6b16c";for(let _=0;_<Ia&&f<r.instanceMatrix.count;_++){const y=R1(p,_,p.age);if(!y)continue;a.position.set(y.x,y.y,y.z),a.rotation.set(_+y.age*5,_*2,0),a.scale.set(y.scale,y.scale*.75,y.scale),a.updateMatrix(),r.setMatrixAt(f,a.matrix),l.set(x).multiplyScalar(.8+_%5*.06),r.setColorAt(f++,l);const M=y.age-y.contact;M>=0&&M<Rp&&Bi(y.x,y.z)&&(a.position.y=.018,a.rotation.set(-Math.PI/2,0,0),a.scale.setScalar(.19+M*1.95),a.updateMatrix(),o.setMatrixAt(g++,a.matrix))}}v&&(t.rotation.y+=h*Ap),r.count=f,r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),o.count=g,o.instanceMatrix.needsUpdate=!0,t.userData.active=v}return{rotor:t,particles:r,ripples:o,update:c}}const Po=i=>i*Math.PI/180,pr=43,Da=2.5,vu=70;function yu(i,e){const t=Math.tan(Po(i)/2)/e;return Math.max(Da,Math.min(vu,Math.atan(t)*360/Math.PI))}function Zh(i){return Math.tan(Po(pr)/2)/Math.tan(Po(i)/2)}function P1(i,e,t){let n=pr,s=pr;const r=new Map;let o=null;const a=document.createElement("div");a.id="cameraZoom",a.setAttribute("aria-label","Масштаб сцены"),a.innerHTML='<button type="button" data-zoom="out" aria-label="Отдалить сцену">−</button><button type="button" data-zoom="reset" aria-label="Сбросить масштаб">1×</button><button type="button" data-zoom="in" aria-label="Приблизить сцену">+</button>',document.body.append(a);const l=a.querySelector('[data-zoom="reset"]');function c(f){n=Math.max(Da,Math.min(vu,f)),t.value=String(n),l.textContent=Zh(n).toFixed(1)+"×"}function d(f){c(yu(n,f))}i.addEventListener("wheel",f=>{if(!document.getElementById("loading").classList.contains("hidden"))return;f.preventDefault();const g=f.deltaY*(f.deltaMode===1?16:f.deltaMode===2?innerHeight:1);d(Math.exp(-Math.max(-500,Math.min(500,g))*.002))},{passive:!1}),a.querySelector('[data-zoom="in"]').onclick=()=>d(1.5),a.querySelector('[data-zoom="out"]').onclick=()=>d(1/1.5),l.onclick=()=>c(s),t.min=String(Da),t.max=String(vu),t.step=".1",t.addEventListener("input",()=>c(Number(t.value)));function u(){if(r.size!==2)return null;const[f,g]=[...r.values()];return Math.hypot(f.x-g.x,f.y-g.y)}i.addEventListener("pointerdown",f=>{f.pointerType==="touch"&&(r.set(f.pointerId,{x:f.clientX,y:f.clientY}),i.setPointerCapture(f.pointerId),o=u())}),i.addEventListener("pointermove",f=>{if(!r.has(f.pointerId))return;r.set(f.pointerId,{x:f.clientX,y:f.clientY});const g=u();g&&o&&o>10&&d(g/o),o=g});const h=f=>{r.delete(f.pointerId),o=u()};return i.addEventListener("pointerup",h),i.addEventListener("pointercancel",h),window.addEventListener("blur",()=>{r.clear(),o=null}),c(pr),{set:c,change:d,setDefault(f){s=f},get target(){return n},get magnification(){return Zh(e.fov)},update(f,g=1,v=Da){const p=Math.tan(Po(e.fov)/2),m=Math.tan(Po(Math.max(v,yu(n,g)))/2),x=p+(m-p)*(1-Math.exp(-f*12));e.fov=Math.atan(x)*360/Math.PI,e.updateProjectionMatrix()}}}
const anglerView=(()=>{
 const key='camarad.reeling.pov',panel=document.createElement('div');
 let enabled=true,active=false,current='',lens=null,previous=0,aim=null;
 try{enabled=localStorage.getItem(key)!=='shore'}catch{}
 panel.id='reelView';panel.hidden=true;
 panel.setAttribute('role','group');panel.setAttribute('aria-label','Вид вываживания');
 const css=document.createElement('style');
 css.textContent=`
 #reelView[hidden]{display:none!important}
 #reelView{position:fixed;z-index:220;display:flex;gap:2px;top:max(8px,env(safe-area-inset-top));left:max(8px,env(safe-area-inset-left));padding:3px;border:1px solid #8cc4cd88;background:#051b25e8;border-radius:16px;touch-action:manipulation}
 #reelView button{border:0;color:#e3f7fa;background:transparent;padding:0 12px;border-radius:12px;min-height:40px;font:600 14px system-ui}
 #reelView button[aria-pressed=true]{background:#ffd681;color:#072334}
 body.reelingPOV #cameraZoom,body.reelingFloat #cameraZoom,body.reelingFloat #cameraView,body.reelingFloat #timeOfDay,body.reelingFloat #moonTodayBadge,body.reelingFloat #mobileBar,body.reelingFloat #mainNav,body.reelingFloat #remoteExtras,body.reelingFloat #gpsPanel,body.reelingFloat #premiumTelemetry,body.reelingFloat .bottom{display:none!important}
 @media(max-width:410px){#reelView button{font-size:12px;padding:0 7px}}
 @media(max-width:330px){body.fightView:has(#reelView:not([hidden])) #cameraZoom{top:60px!important}}
 `;
 document.head.append(css);
 const choices=['Глазами','С берега'].map((label,i)=>{
   const b=document.createElement('button');b.type='button';b.textContent=label;
   b.onclick=()=>{enabled=!i;aim=null;sync();try{localStorage.setItem(key,enabled?'eyes':'shore')}catch{}};
   panel.append(b);return b
 });
 document.body.append(panel);
 function sync(){
  choices.forEach((b,i)=>b.setAttribute('aria-pressed',String(enabled===(i===0))));
  document.body.classList.toggle('reelingPOV',active&&enabled);
  document.body.classList.toggle('reelingFloat',current==='float')
 }
 function begin(carp,float,landing){
  const next=carp?'carp':!landing&&float?.active&&float.phase==='fighting'?'float':'';
  if(current!==next){active=!!next;current=next;panel.hidden=!active;aim=null;sync()}
 }
 let mouth=null;
 function grip(hand,root,rig){
  if(!active||!enabled||!rig)return;
  const goal=rig.floatMode?rig.target:rig;
  if(!goal||!Number.isFinite(goal.x))return;
  const yaw=Math.atan2(goal.x-root.x,goal.z-root.z),offset=hand.x-root.x;
  hand.x=root.x+Math.sin(yaw)*.85+offset*Math.cos(yaw);
  hand.z=root.z+Math.cos(yaw)*.85-offset*Math.sin(yaw)
 }
 function camera(base,actor,state,t){
  if(!active||!enabled)return base;
  if(!lens){lens=new tn(62,1,.035,base.far);lens.name='angler-eyes'}
  const eye=actor.root.getWorldPosition(new A());eye.y+=1.71;
  const fish=state.fishing?.deployed.find(f=>f.phase==='fighting');
  const end=fish?mouth:state.floatFishing?.target;
  if(!end)return base;
  const dt=Math.max(.001,Math.min(.1,t-previous));previous=t;
  const desired=new A(end.x,end.y??.05,-end.z);
  if(!aim)aim=desired;else aim.lerp(desired,1-Math.exp(-dt*5));
  const dist=Math.max(.4,Math.hypot(aim.x-eye.x,aim.z-eye.z));
  const angle=Math.atan2(aim.x-eye.x,eye.z-aim.z);
  const tilt=Math.atan2(aim.y-eye.y,dist);
  lens.aspect=base.aspect;lens.far=base.far;
  lens.fov=Math.min(92,Math.max(58,2*Math.atan(.38/lens.aspect)*180/Math.PI,Math.abs(tilt)*85+26));
  lens.position.copy(eye);lens.up.set(0,1,0);
  const pitch=tilt*.66+.085;
  lens.lookAt(eye.x+Math.sin(angle),eye.y+Math.tan(pitch),eye.z-Math.cos(angle));
  lens.updateProjectionMatrix();lens.updateMatrixWorld();
  return lens
 }
 return {begin,camera,grip,track(x,y,z){mouth={x,y,z}},get active(){return active},get eyes(){return active&&enabled}}
})();

// Only the close chase view uses this lens. Do not feed its field of view back into the zoom controller.
const closeApproach=(()=>{
 let lens;
 const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*x*(10+x*(6*x-15))};
 return function(base,mode,boat,actor,busy){
  if(mode!=='closeBoat'||busy)return base;
  const foot=actor.root.getWorldPosition(new A()),center=boat.getWorldPosition(new A());
  const dir=foot.clone().sub(center);dir.y=0;
  const meters=dir.length();
  if(meters>=45||meters<.001)return base;
  dir.divideScalar(meters);
  const ahead=boat.localToWorld(new A(0,0,1)).sub(center);ahead.y=0;ahead.normalize();
  const facing=smooth((ahead.dot(dir)-.14)/.58);
  const mix=smooth((45-meters)/25)*facing;
  if(mix<=0)return base;
  lens??=new tn();
  lens.copy(base,false);
  const near=smooth((12-meters)/11);
  const back=Math.max(1.65,.91/base.aspect)+near*1.35;
  const side=new A(-dir.z,0,dir.x);
  const desired=center.clone().addScaledVector(dir,-back).addScaledVector(side,.13*Math.min(1,base.aspect));
  desired.y=center.y+.57+near*.23;
  const range=Math.hypot(foot.x-desired.x,foot.z-desired.z);
  const headY=foot.y+1.88;
  const top=Math.atan2(headY-desired.y,range);
  const stern=Math.atan2(center.y+.015-desired.y,Math.max(.5,back-.48));
  const fov=Math.max(base.fov,49,Math.min(78,(top-stern)*180/Math.PI*1.68));
  const topMargin=Math.min(.38,Math.max(.245,64/Math.max(240,innerHeight)+.08));
  const pitch=top-Math.atan((1-2*topMargin)*Math.tan(fov*Math.PI/360));
  const original=base.quaternion.clone();
  lens.position.copy(desired);
  lens.lookAt(foot.x,desired.y+range*Math.tan(pitch),foot.z);
  lens.quaternion.slerp(original,1-mix);
  lens.position.lerp(base.position,1-mix);
  lens.fov=base.fov+(fov-base.fov)*mix;
  lens.updateProjectionMatrix();lens.updateMatrixWorld();
  return lens
 }
})();

// Add a gently damped optical zoom only in shore mode. Fade the assist out at manual zoom extremes.
const shoreAssist=(()=>{
 let scale=1;
 const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
 return (active,meters,aspect,userFov,dt)=>{
  if(!active){scale=1;return 1}
  const blend=smooth((userFov-14)/27)*smooth((60-userFov)/16);
  const target=1+blend*(.36+.56*smooth((meters-4)/28)+.65*smooth((meters-28)/75));
  scale+=(target-scale)*(1-Math.exp(-Math.min(.1,Math.max(0,dt))*1.12));
  const cap=meters*Math.tan(userFov*Math.PI/360)*Math.min(.84,aspect*1.03);
  return Math.min(scale,Math.max(1,cap))
 }
})();

const lakeLens=(()=>{
 const pi=Math.PI,{sin,cos,pow,max,min,abs}=Math;
 const group=()=>new Ve(),mat=(color,options={})=>new we({color,roughness:.58,...options});
 function add(parent,geo,material,x=0,y=0,z=0){
  const mesh=new J(geo,material);mesh.position.set(x,y,z);parent.add(mesh);return mesh
 }
 function oval(parent,material,x,y,z,a,b,c,detail=12){
  const mesh=add(parent,new ft(1,detail,8),material,x,y,z);
  mesh.scale.set(a,b,c);return mesh
 }
 function canvasMap(w,h,draw){
  const el=document.createElement('canvas');el.width=w;el.height=h;draw(el.getContext('2d'));const texture=new xi(el);texture.colorSpace=Dt;return texture
 }
 const skins=new Map();
 function skin(species){
  if(skins.has(species))return skins.get(species);
  const gold=species==='carp'||species==='sazan',dark=species==='catfish';
  const map=canvasMap(1024,512,c=>{
   const g=c.createLinearGradient(0,0,0,512);
   ['#232f2a',gold?'#796634':'#48554c',dark?'#606750':gold?'#c19855':'#a2a691','#e9dfbc','#fff2d6'].forEach((a,i)=>g.addColorStop(i*.25,a));
   c.fillStyle=g;c.fillRect(0,0,1024,512);
   for(let j=0;j<20;j++)for(let i=0;i<36;i++){
    const x=i*27+j%2*13,y=26*j;
    if(x>805||dark||species==='mirror'&&j>4&&j<14&&i%7)continue;
    c.beginPath();c.ellipse(x,y,21,15,0,pi*.49,pi*1.51);
    c.strokeStyle='rgba(35,24,12,.46)';c.lineWidth=3;c.stroke();
    c.strokeStyle='rgba(255,244,181,.52)';c.lineWidth=1;c.stroke();
   }
   c.fillStyle='#27241855';c.fillRect(24,240,740,3);
   c.beginPath();c.ellipse(850,239,57,152,0,1.9,4.4);c.strokeStyle='#3728189a';c.lineWidth=6;c.stroke();
  });
  const result=mat(0xffffff,{map,roughness:.39,metalness:.1});skins.set(species,result);return result
 }
 function fish(species='carp'){
  const root=group(),body=new ft(1,40,28),pos=body.attributes.position,uv=body.attributes.uv;
  const slim=species==='amur'||species==='catfish',height=slim?.117:.158;
  for(let i=0;i<pos.count;i++){
   const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i),u=.5+.5*x;
   const width=.42+.65*Math.sin(u*2.35);
   pos.setXYZ(i,-.33+.805*u,y*height*width+.018*sin(u*pi),z*.098*width);
   uv.setXY(i,u,.49+y*.49)
  }
  body.computeVertexNormals();add(root,body,skin(species));
  const neutral=pos.array.slice(),eyeMat=mat(0x161611),iris=mat(0xdcb361),fin=mat(species==='sazan'?0x9b5934:0x736344,{side:2,transparent:true,opacity:.91});
  function blade(x,y,outline){
   const geo=new Je(),pts=[];
   for(let i=1;i<outline.length;i++)pts.push(new A(),new A(...outline[i-1]),new A(...outline[i]));
   geo.setFromPoints(pts);geo.computeVertexNormals();return add(root,geo,fin,x,y)
  }
  const tail=blade(-.286,0,[[-.024,.053,0],[-.214,.157,0],[-.165,.028,0],[-.155,-.008,0],[-.207,-.141,0],[-.028,-.048,0]]);
  blade(.14,height*.9,[[0,-.025,0],[-.07,.102,0],[-.146,.068,0],[-.28,-.004,0],[-.23,-.047,0]]);
  const fins=[];
  for(const sign of [-1,1]){
   oval(root,iris,.367,.047,sign*.066,.026,.026,.012);
   oval(root,eyeMat,.37,.047,sign*.076,.016,.017,.007);
   oval(root,new At({color:0xffffff}),.376,.055,sign*.083,.004,.004,.002);
   const p=blade(.21,-.034,[[0,0,0],[-.094,-.094,sign*.1],[-.16,-.075,sign*.074],[-.07,-.005,0]]);
   p.position.z=sign*.074;fins.push(p)
  }
  const jaw=oval(root,mat(0xad835a),.452,-.028,0,.033,.014,.038);
  oval(root,eyeMat,.472,-.015,0,.009,.006,.034);
  let phase=0,last=0;
  return {root,swim(t,effort,feeding=0){
   const dt=min(.12,max(0,t-last));last=t;phase+=dt*(4.4+effort*11);
   const wave=u=>(.025+.078*effort)*u*u*sin(phase-u*4.6);
   for(let i=0;i<pos.count;i++)pos.setZ(i,neutral[i*3+2]+wave((.475-neutral[i*3])/.805));
   pos.needsUpdate=true;
   tail.position.z=wave(.945);tail.rotation.y=(.26+.54*effort)*sin(phase-5.3);
   fins.forEach((f,i)=>f.rotation.x=(i?1:-1)*(.18+.34*sin(t*4.8+i*.71)));
   jaw.position.y=-.028-(.002+.008*feeding)*(.5+.5*sin(t*(5+feeding*5)))
  }}
 }
 function fight(N,w,t,x,z,jump,active,scale){
  if(!active){if(N.live)N.live.root.visible=false;return}
  if(!N.live){N.live=fish(w.fish);N.group.add(N.live.root)}
  const f=N.live,root=f.root,effort=.22+.74*(w.surge||0)*(.5+.5*(w.stamina??1));
  root.visible=true;root.scale.setScalar(scale);f.swim(t,effort);
  const yaw=Math.atan2(z-(w.homeZ??8),(w.homeX??0)-x)+.85*sin(t*1.6+(w.seed||0))+.16*sin(t*4);
  const pitch=jump.active?.83*cos(pi*jump.time/1.15):.09*sin(t*3);
  root.rotation.set(.16*sin(t*4)+jump.roll,yaw,pitch,'YZX');
  const mouth=new A(.47*scale,0,0).applyQuaternion(root.quaternion);
  root.position.set(x-mouth.x,(jump.active?jump.height:.012+.05*sin(t*2.7))-mouth.y,z-mouth.z);
  const points=N.line.geometry.attributes.position;
  points.setXYZ(N.line.geometry.drawRange.count-1,x,root.position.y+mouth.y,z);points.needsUpdate=true;
 }
  let tank,cut,lake,spots=[],shoal=0;
 const seen=new WeakSet(),fall=new WeakMap(),key='camarad-bed-v1:';
 const near=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)<=3;
 const valid=(p,now)=>p&&Number.isFinite(p.x)&&Number.isFinite(p.z)&&Number.isFinite(p.at)&&now>=p.at&&now-p.at<1260;
  let anchor=null,requested=null,priorView='',submergeAt=-Infinity;
 function isWet(mode){return mode==='underwater'||mode==='bottomPoint'}
 document.addEventListener('change',e=>{
  if(e.target.id!=='cameraView')return;
  requested=e.target.value==='bottomPoint'&&cut?{x:cut.x,z:cut.z,a:0}:null;
  if(e.target.value==='bottomPoint')anchor=null;
  if(opening)opening.cancel=true;if(cut)priorView='underwater';
  cut=null
 },true);
 function diveView(mode,state,now,renderer,scene,camera,busy){
  const wet=isWet(mode),b=state.boat;
  if(wet&&!isWet(priorView)&&!busy&&!cut&&camera&&b)submergeAt=now;
  if(!wet||busy||cut)submergeAt=-Infinity;
  if(mode==='bottomPoint'){
   if(!anchor||anchor.lake!==lake){
    const p=requested||b;
    anchor={lake,x:p.x,z:p.z,a:p.a||0};requested=null
   }
  }else anchor=null;
  priorView=mode;
  const u=(now-submergeAt)/.76;
  if(u>=1||!camera)return false;
  const d=u*u*(3-2*u),a=b.a||0;
  const pos=(x,y,z)=>new A(b.x+cos(a)*x+sin(a)*z,y,-b.z+sin(a)*x-cos(a)*z);
  camera.position.copy(pos(.32-.2*d,.59-.57*d,-1.45+.53*d));
  camera.up.set(0,1,0);camera.lookAt(pos(0,.15-.27*d,.08-.5*d));
  camera.updateMatrixWorld();renderer.render(scene,camera);
  if(tank)tank.badge.hidden=true;
  return true
 }

 let opening=null,dropLens;
 const queued=new WeakMap();let trail=null;
 function openingView(renderer,scene,camera,boat){
  const event=opening.event,spinner=event.side==='spinner',mono=event.side==='single';
  const follow=spinner?Math.min(1,event.age/1.82):0;
  const side=event.side==='left'?-1:event.side==='right'?1:0;
  dropLens??=new tn(49,1,.025,2500);
  const lens=dropLens;lens.aspect=innerWidth/innerHeight;
  const narrow=max(1,.83/lens.aspect);
  const span=(1.82+follow*follow*(3-2*follow)*4.15)*narrow;
  const pos=spinner?new A(.19*span,.87*span,-.69*span):new A(side*.32,.75*narrow,-.27-.47*narrow);
  const focus=spinner?new A(0,.085,0):new A(side*.068,.14,mono?-.12:-.267);
  lens.position.copy(boat.localToWorld(pos));lens.lookAt(boat.localToWorld(focus));
  lens.updateProjectionMatrix();renderer.render(scene,lens);
  if(tank)tank.badge.hidden=true
 }
 function rememberDrops(state,views,now){
  const id=state.lake;
  if(id!==lake){
   lake=id;cut=null;opening=null;spots=[];
   try{spots=JSON.parse(localStorage.getItem(key+id)||'[]').filter(p=>valid(p,now)).slice(-48)}catch{}
  }
  if(cut&&(now-cut.at>=cut.duration||cut.mode!==views.mode))cut=null;
  if(trail&&(trail.event.age>=3||id!==trail.lake)){
   if(id===trail.lake)try{localStorage.setItem(key+id,JSON.stringify(spots))}catch{}
   trail=null
  }
  opening=null;
  for(const e of state.releaseEffects||[]){
   if(seen.has(e))continue;
   const spinner=e.side==='spinner',delay=spinner?1.85:1.55;
   let rig=state.fishing?.deployed.findLast(r=>r.side===e.side&&near(e,r)&&!fall.has(r)&&(r.age<4||e.gearType)&&r.phase==="waiting");
   if(!rig&&e.gearType)rig=e.previewRig??={x:e.x,z:e.z,side:e.side,bait:e.gearType,phase:"waiting"};
   if(!e.food?.length&&!rig)continue;
   if(!queued.has(e))queued.set(e,{event:e,mode:views.mode});
   const q=queued.get(e);
   if(q.mode!==views.mode)q.cancel=true;
   if(e.age<delay){if(!q.cancel)opening=q;continue}
   seen.add(e);
   const depth=max(.5,as(e.x,e.z)||.5);
   const p={x:e.x,z:e.z,depth,at:now-max(0,e.age-delay)};
   if(!valid(p,now))continue;
   if(spinner){p.scatter=true;p.path=e.path||[];p.a=e.a||0;trail={event:e,lake:id}}
   if(rig)fall.set(rig,p);
   if(e.food?.length){
    spots=spots.filter(q=>valid(q,now)).slice(-47);spots.push(p);
    try{localStorage.setItem(key+id,JSON.stringify(spots))}catch{}
   }
   if(q.cancel)continue;
   if(!cut||!near(p,cut))shoal=Math.random()<.45?0:1+Math.floor(Math.random()*3);
   cut={...p,side:e.side,previewRig:e.previewRig,mode:views.mode,duration:3.85+1.55*depth+(spinner?.65:0)}
  }
 }
 function sinkTime(p){return 1.05+1.32*(p.depth||2)}
 function rigTime(r,now){
  const p=fall.get(r);
  return p?(now-p.at)*3.6/sinkTime(p):10
 }
 const impactCache=new WeakMap();
 function scatterPoint(p,j){
  let cache=impactCache.get(p);
  if(!cache){cache=[];impactCache.set(p,cache)}
  if(cache[j])return cache[j];
  const hit=R1(p,j,0,true);
  const value={x:hit.x-p.x,z:p.z-hit.z,delay:j/Ia*xu+hit.contact-1.85};
  if(!p.path?.length||j/Ia*xu<=(p.path.at(-1)?.age||0))cache[j]=value;
  return value
 }
 function onTrail(point,p){
  const inside=q=>Math.hypot(point.x-q.x,point.z-q.z)<=5.5;
  return inside(p)||p.path?.some(inside)
 }
 function tackle(scene){
  const root=group();scene.add(root);
  const metal=mat(0x484739,{metalness:.36,roughness:.36}),steel=mat(0x242b2a),
   nylon=new At({color:0xc2ded4,transparent:true,opacity:.66}),braid=mat(0x998956);
  const sinker=oval(root,metal,0,0,0,.025,.011,.012,20);
  const eye=oval(root,steel,0,0,0,.004,.003,.003);
  const end=group();end.scale.setScalar(.45);root.add(end);
  const ball=oval(end,mat(0xeb772f),.043,0,0,.021,.021,.021);
  const up=new A(0,1,0);
  function strand(parent,m,r){
   const part=add(parent,new pt(r,r,1,6),m);
   return (a,b)=>{
    part.position.lerpVectors(a,b,.5);part.scale.y=a.distanceTo(b);
    part.quaternion.setFromUnitVectors(up,new A().subVectors(b,a).normalize())
   }
  }
  const main=strand(root,nylon,.0018),leader=Array.from({length:12},()=>strand(root,braid,.0022));
  let prev=new A(-.048,0,0);
  for(let i=0;i<=12;i++){
   const a=pi*i/10,next=new A(.015*sin(a),-.015+.015*cos(a),0);
   strand(end,steel,.003)(prev,next);prev=next
  }
  strand(end,braid,.0018)(new A(0,-.03,0),ball.position);
  const shade=oval(root,new At({color:0x151e15,transparent:true,opacity:.38}),0,-.003,0,.032,.001,.014);
  return {root,update(r,age,t,offset){
   root.visible=!!r;if(!r)return;
   root.position.set(offset,0,offset*.45);const height=max(.82,fall.get(r)?.depth||1.48);
   const h=max(0,1-age/1.94),w=max(0,1-max(0,age-.34)/2.52),bite=r.phase==='biting';
   const x=-.266+.035*h*sin(age*4),y=.012+height*.92*h;
   sinker.position.set(x,y,.155);sinker.rotation.z=1.24*min(1,h*5);
   shade.position.x=x;shade.position.z=.155;shade.material.opacity=.38*(1-h);
   eye.position.set(x+.025*cos(sinker.rotation.z),y+.025*sin(sinker.rotation.z),.155);
   main(new A(-3,1.83,-1),eye.position);
   // Keep the hook 20 cm from the lead throughout descent and settling.
   const tilt=bite?.13+.06*sin(t*5):.009+w*(1.24+.09*sin(age*6));
   const drift=.22*w*cos(age*4),reach=.20*cos(tilt);
   const hookEye=eye.position.clone().add(new A(reach*cos(drift),.20*sin(tilt),reach*sin(drift)));
   end.rotation.z=min(1,w*4)*(.95+.22*sin(age*6));
   ball.material.color.setHex(r.bait==='Кукуруза'?0xffd24b:0xeb772f);
   const tip=hookEye;
   end.position.copy(tip).sub(new A(-.048*end.scale.x,0,0).applyQuaternion(end.quaternion));
   let last=eye.position;
   leader.forEach((segment,i)=>{
    const u=(i+1)/leader.length,p=new A().lerpVectors(eye.position,tip,u);
    
    segment(last,p);last=p
   })
  }}
 }

 function create(){
  const scene=new kf(),cam=new tn(46,1,.025,23);scene.background=new Ie(0x236155);scene.fog=new zu(0x31776b,.24);
  const light=new rp(0xfff2c4,2.4);light.position.set(-2,6,3);scene.add(light,new L0(0xd6fff4,0x765633,1.6));
  let seed=585;const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const stone=mat(0x8e835d),weed=mat(0x46602e),pose=new ht();
  function batch(count,material,size,init){
   const mesh=new Dn(new ft(1,7,5),material,count);mesh.frustumCulled=false;scene.add(mesh);
   for(let i=0;i<count;i++){pose.rotation.set(0,0,0);pose.scale.setScalar(size);init(pose,i,mesh);pose.updateMatrix();mesh.setMatrixAt(i,pose.matrix)}
   return mesh
  }
  const sand=canvasMap(1024,1024,c=>{
   c.fillStyle='#84774d';c.fillRect(0,0,1024,1024);
   for(let i=0;i<56000;i++){
    const r=i<2000?rnd()*35:rnd()*1.7;c.fillStyle=i%2?'#2a2a1a24':'#e2cb872d';
    c.beginPath();c.arc(rnd()*1024,rnd()*1024,r,0,2*pi);c.fill()
   }
  });
  const ground=add(scene,new en(14,.05,14),mat(0xffffff,{map:sand}),0,-.04,0);
  const rocks=batch(330,stone,1,(o,i,m)=>{
   const a=rnd()*pi*2,r=.46+rnd()*4.6,s=.014+rnd()**3*.16;
   o.position.set(cos(a)*r,-.025,sin(a)*r);o.scale.set(s,s*.52,s*.76);o.rotation.y=a;
   m.setColorAt(i,new Ie().setScalar(.35+rnd()*.8))
  });
  const plants=batch(520,weed,1,(o,i,m)=>{
   const a=Math.floor(i/13)*2.4,r=1.28+1.25*(.5+.5*sin(Math.floor(i/13)*7.3));
   const h=.08+rnd()**2*.56;
   o.position.set(cos(a)*r+rnd()*.2,h*.67,min(-.58,sin(a)*r-1.42));o.scale.set(.008+rnd()*.013,h,.014);
   o.rotation.z=(rnd()-.5)*.8;m.setColorAt(i,new Ie().setScalar(.37+rnd()))
  });
  const dust=batch(450,new At({color:0xb8e0b3,transparent:true,opacity:.4,depthWrite:false}),.002,(o)=>o.position.set(rnd()*6-3,rnd()*3,rnd()*5-3.5));
  const grains=[],food=batch(4200,mat(0xffffff),1,(o,i,m)=>{
   const a=rnd()*pi*2,r=.48*rnd()**1.8;
   grains.push([r*cos(a),.002+rnd()*.037*(1-r*2),r*sin(a),rnd(),rnd()]);
   m.setColorAt(i,new Ie([0xffc749,0xdeb55f,0x9c572c,0xeba734,0xeccd80][i%5]))
  });
  const gear=[tackle(scene),tackle(scene)];
  const school=['carp','amur','mirror','amur'].map((type,i)=>{
   const f=fish(type);scene.add(f.root);
   f.root.scale.setScalar([.68,.16,.12,.19][i]);
   f.shadow=oval(scene,new At({color:0x152319,transparent:true,opacity:.32,depthWrite:false}),0,0,0,.3,.001,.083);
   return f
  });
    // Keep the bottom fixed in lake space while the camera follows the hull.
  const bed=group(),site=group();
  scene.add(bed,site);bed.add(ground,rocks,plants);bed.add(site);
  site.add(food,...gear.map(g=>g.root),...school.flatMap(f=>[f.root,f.shadow]));
  const fields=[rocks,plants,dust].map(m=>[m,m.instanceMatrix.array.slice()]);
  bed.add(dust);
  const wrap=(v,span)=>v-span*Math.floor(v/span+.5);
  const scale=1;
  sand.wrapS=sand.wrapT=1000;
  let start=null;
  function travel(state,target,t){
   const b=anchor||state.boat,watch=cut||!b;
   if(!start||start.lake!==lake)start={lake,x:b?.x||0,z:b?.z||0};
   const focus=watch?target:b;
   const dx=watch?0:(focus.x-start.x)*scale,dz=watch?0:(focus.z-start.z)*scale;
   const yaw=watch?0:(b.a||0);
   bed.rotation.y=yaw;
   site.position.set((target.x-focus.x)*scale,0,-(target.z-focus.z)*scale);
   sand.offset.set(dx/14,dz/14);
   dust.position.set(.17*sin(t*.4),.065*sin(t*.77),0);
   for(const [mesh,base] of fields){
    const data=mesh.instanceMatrix.array;
    for(let i=0;i<base.length;i+=16){
     const x=wrap(base[i+12]-dx,10),z=wrap(base[i+14]+dz,10);
     data[i+12]=x;data[i+14]=z;
     if(mesh===plants){
      const along=-sin(yaw)*x+cos(yaw)*z,side=cos(yaw)*x+sin(yaw)*z;
      const f=along>-.58?min(1,max(.02,(abs(side)-.35)*1.8)):1;
      data[i+5]=base[i+5]*f;data[i+13]=base[i+13]*f
     }
    }
    mesh.instanceMatrix.needsUpdate=true
   }
  }

  const bubbles=batch(64,new At({color:0xc2f8f6,transparent:true,opacity:.35,depthWrite:false}),.009,(o,i)=>{
   o.position.set((rnd()-.5)*1.6,rnd()*2.9,rnd()*.55+.31);o.scale.setScalar(.004+.012*rnd())
  });
  const badge=document.createElement('button');badge.type='button';badge.id='lakeLensStatus';
  badge.style.cssText='position:fixed;right:4%;top:19%;pointer-events:none;z-index:22;background:#031f27b8;color:#effffe;font:600 14px system-ui;padding:7px 13px;border-radius:20px;text-align:center;max-width:70vw';
  document.body.append(badge);
  badge.onclick=()=>{cut=null;badge.hidden=true};
  return {badge,draw(renderer,state,t,now){
   const rigs=(state.fishing?.deployed||[]).filter(r=>['waiting','biting'].includes(r.phase));
   if(cut?.previewRig)rigs.push(cut.previewRig);const boat=anchor||state.boat;
   const close=p=>!boat||near(boat,p)||(p.scatter&&onTrail(boat,p));
   const target=cut||rigs.find(r=>r.phase==='biting'&&close(r))||rigs.find(close)||spots.findLast(p=>valid(p,now)&&close(p))||boat;
   travel(state,target,t);
   const local=rigs.filter(r=>near(r,target)&&(cut||close(r))),rig=local.find(r=>r.phase==='biting')||local[0];
   const biting=rig?.phase==='biting',patch=spots.filter(p=>valid(p,now)&&(near(p,target)||p.scatter&&onTrail(target,p)));
   const age=now-(patch.at(-1)?.at??now-10),fed=patch.length>0;
   const rain=cut?.scatter,span=cut?sinkTime(cut):3.6;
   const wide=rain?1-vt.smoothstep(now-cut.at,span+.1,span+2):0;
   const carp=biting||patch.some(p=>now-p.at>=8&&now-p.at<720);
   badge.hidden=false;badge.style.pointerEvents=cut?'auto':'none';
   const source=({right:'Правый',left:'Левый',single:'Бункер',spinner:'Вертушка'})[cut?.side];
   const msg=biting?'Поклёвка · Подсекайте!':cut?'↑ Вернуться · '+source+' · '+cut.depth.toFixed(1)+' м':rig?'У насадки · '+rig.bait:anchor?'На точке':fed?'На прикормке':'За корабликом';
   if(badge.textContent!==msg)badge.textContent=msg;
   const aspect=innerWidth/innerHeight;
   const a=cut?now-cut.at:10,u=min(1,max(0,a/span)),lift=1-u*u*(3-2*u);
   const descent=min(1,max(0,(now-submergeAt-.76)/1.85)),rise=1-descent*descent*(3-2*descent);
   bubbles.visible=rise>0;bubbles.position.y=descent*2.35;bubbles.material.opacity=.32*rise;
   scene.fog.density=.24+.36*rise-.139*wide;
   cam.aspect=aspect;cam.position.set(.04*sin(.3*t),.59+.47*lift+1.79*rise,max(1.19,1.02/aspect)+.92*lift);
   const high=cut?max(0,cut.depth-1.48)*max(0,1-u*1.25):0;
   cam.position.y+=high+wide*max(3.55,3.35/aspect);
   cam.position.z+=wide*1.04+high*.17;
   cam.lookAt(-.12,.19+.54*lift+.65*rise+high,0);cam.updateProjectionMatrix();
   dust.position.set(.17*sin(t*.4),.065*sin(t*.77),0);
   gear.forEach((g,i)=>g.update(local[i],rigTime(local[i],now),t,i*.19));
   const stamp=patch.map(p=>p.at).join('/')+'-'+Math.floor(now)+'-'+(fed?target.x+','+target.z:'');
   if(age<14||this.stamp!==stamp){
    this.stamp=stamp;let count=0;
    for(const p of patch.slice().reverse()){
     const elapsed=now-p.at,n=Math.floor((p.scatter?Ia:560)*2**(-elapsed/180));
     const dx=.10*(p.x-target.x)+.05*sin(p.at),dz=.10*(p.z-target.z)-.09+.05*cos(p.at);
     for(let j=0;j<n&&count<grains.length;j++){
      const [x,y,z,b,d]=grains[(j+Math.floor(p.at*113))%grains.length];
      const hit=p.scatter?scatterPoint(p,j):null;
      const seconds=elapsed-(hit?hit.delay:b*.78);
      if(seconds<0)continue;
      const depth=max(.82,p.depth||1.48),h=depth*max(0,1-seconds/(sinkTime(p)*(.64+.36*d)));
      const drift=hit?0:min(1,h)*.034;
      const gx=hit?hit.x+(p.x-target.x):dx+x*(1-.42*h/depth);
      const gz=hit?hit.z-(p.z-target.z):dz+z*(1-.42*h/depth);
      pose.position.set(gx+drift*sin(j+2*h),y+h,gz+drift*cos(j+h));
      pose.scale.setScalar((.004+.008*d)*(hit?1.27+wide*.67:1));pose.rotation.set(j,2*j+h,j*.4);pose.updateMatrix();food.setMatrixAt(count++,pose.matrix)
     }
    }
    food.count=count;food.instanceMatrix.needsUpdate=true
   }
   school.forEach((f,i)=>{
    f.root.visible=f.shadow.visible=i===0?carp:i<=shoal;
    if(!f.root.visible)return;
    const o=f.root,phase=t*(.35+.08*i)+i*2.4;
    if(i===0&&carp){
     const browse=min(1,max(0,(age-1)*.34))*(.5+.5*cos(t*1.04));const reach=biting?browse+(1-browse)*min(1,(15-(rig.biteLeft??14))*2.4):browse;
     const yaw=.34*sin(t*.85),pitch=-.11-.35*reach;
     o.rotation.set(.07*sin(t*2),yaw,pitch,'YZX');
     const nose=new A(.32,0,0).applyQuaternion(o.quaternion);
     o.position.set(-nose.x-.18*(1-reach),.054-nose.y+.21*(1-reach)+.012*sin(t*5),.155-nose.z-.48*(1-reach));
     if(biting)o.position.x+=.014*sin(t*9)
     f.swim(t,biting?.52:.19,reach)
    }else{
     const r=.39+i*.12;
     o.position.set(r*sin(phase),.29+i*.095+.069*sin(phase*2.5),-.26-i*.18+.32*cos(phase));
     o.rotation.set(.11*cos(phase),Math.atan2(.32*sin(phase),r*cos(phase)),.1*cos(phase*2.5),'YZX');f.swim(t,.35)
    }
    f.shadow.scale.set(i?.074:.30,.001,i?.019:.083);f.shadow.position.set(o.position.x+.06,-.01,o.position.z-.08);f.shadow.rotation.y=o.rotation.y
   });
   renderer.render(scene,cam)
  }}
 }
 return {fight,draw(renderer,scene,camera,views,state,t,boatMesh){
  const now=Date.now()/1000;
  rememberDrops(state,views,now);
  const busy=anglerView.active||(state.floatFishing?.active&&(!state.floatFishing.deployed||state.floatFishing.phase==='fighting'))||state.fishing?.deployed.some(r=>r.phase==='fighting');
  if(busy){
   cut=null;if(opening)opening.cancel=true
  }
  if(opening&&!opening.cancel&&boatMesh){
   openingView(renderer,scene,camera,boatMesh);return false
  }
  if(diveView(views.mode,state,now,renderer,scene,camera,busy))return false;
  if((cut||isWet(views.mode))&&!busy){
   tank??=create();tank.draw(renderer,state,t,now);return false
  }else{if(tank)tank.badge.hidden=true;renderer.render(scene,camera);return true}
 }}
})();

// Dolly-free optical zoom. Distance uses the angler's actual shoreline position.
// The lens controller damps the target each frame. Retain the player's zoom setting.
function droneApproach(boat,angler,aspect,fov){
 const d=Math.hypot(boat.x-angler.x,boat.z-angler.z);
 const t=Math.max(0,Math.min(1,(45-d)/25));
 const scale=3*(1+t*t*t*(10+t*(6*t-15)));
 const range=Math.hypot(Math.min(35,Math.hypot(boat.x-he.x,boat.z)),3.05);
 const maxScale=range*Math.tan(fov*Math.PI/360)*Math.min(.83,aspect*1.04);
 return Math.max(1,Math.min(scale,maxScale));
}

function closeTurn(){
 let last=null,lag=0;
 const axis=new A(0,1,0);
 return (heading,dt,position,target,strength=1)=>{
  const change=last===null?0:Math.atan2(Math.sin(heading-last),Math.cos(heading-last));
  last=heading;
  if(Math.abs(change)>.75||dt>.35)lag=0;
  else{
   const rate=Math.abs(change)/Math.max(.00001,dt);
   const tau=.22+.4*Math.min(1,rate/.45);
   const decay=Math.exp(-dt/tau);
   lag=lag*decay+change*(dt>0?tau*(1-decay)/dt:1);
   lag=Math.max(-.55,Math.min(.55,lag));
  }
  const limit=Math.PI/12;
  const angle=-limit*strength*Math.tanh(lag/limit);
  if(position){
   position.applyAxisAngle(axis,angle);
   target.applyAxisAngle(axis,angle);
  }
  return angle;
 }
}

function deckTaps(canvas,boat,hull){
 // Limits in boat coordinates, including each hopper's rim.
 const zones=[
  ['left',[-.184,.135,-.39],[-.066,.188,-.182]],
  ['right',[.066,.135,-.39],[.184,.188,-.182]],
  ['spinner',[-.078,.192,-.027],[.078,.246,.136]],
  ['single',[-.19,.15,-.352],[.19,.245,.132]]
 ].map(([name,lo,hi])=>({name,min:new A(...lo),max:new A(...hi)}));
 const shell=hull.getObjectByProperty('isMesh',true);
 let camera=null,mode,press;
 const fingers=new Set();
 function available(name){
  if(name==='spinner')return !cn&&lt.spinner.length>0;
  return !Vt[name]&&(lt[name].length||Lt?.engine.loaded[name]||xt?.engine.carrier?.side===name)
 }
 function pick(x,y){
  if(!camera||!Hi||Ln||!bt||!Xn.classList.contains('hidden'))return null;
  const rect=canvas.getBoundingClientRect();
  const origin=camera.getWorldPosition(new A());
  const point=new A(2*(x-rect.left)/rect.width-1,1-2*(y-rect.top)/rect.height,.5).unproject(camera);
  const ray=new ja(origin,point.sub(origin).normalize());
  const local=ray.clone().applyMatrix4(new je().copy(boat.matrixWorld).invert());
  if(local.direction.y>=-.035)return null;
  let best=null,depth=Infinity;
  for(const z of zones){
   if((z.name==='single')!==(bt===1))continue;
   const hit=local.intersectBox(z,new A());
   if(!hit)continue;
   const world=hit.applyMatrix4(boat.matrixWorld),distance=world.distanceTo(origin);
   const screen=world.clone().project(camera);
   if(Math.abs(screen.z)>1||distance>=depth)continue;
   const width=(z.max.x-z.min.x)*rect.height*camera.projectionMatrix.elements[5]/(2*distance);
   if(width<16)continue;
   best=z.name;depth=distance
  }
  if(!best||!available(best))return null;
  if(bt===2&&shell){
   const hits=[];
   shell.raycast({ray,near:camera.near,far:depth-.012},hits);
   if(hits.length)return null
  }
  return best
 }
 canvas.addEventListener('pointerdown',e=>{
  fingers.add(e.pointerId);press=null;
  if(e.button!==0||fingers.size!==1)return;
  const name=pick(e.clientX,e.clientY);
  if(name)press={name,id:e.pointerId,x:e.clientX,y:e.clientY,time:e.timeStamp}
 });
 const moved=e=>Math.hypot(e.clientX-press.x,e.clientY-press.y)>10;
 window.addEventListener('pointermove',e=>{if(press?.id===e.pointerId&&moved(e))press=null},true);
 function finish(e){
  fingers.delete(e.pointerId);
  if(!press||press.id!==e.pointerId)return;
  const tap=press,ok=e.type==='pointerup'&&e.target===canvas&&!moved(e)&&e.timeStamp-tap.time<=480;
  press=null;
  if(ok&&camera&&Hi&&!Ln&&Xn.classList.contains('hidden')&&available(tap.name)){
   if(tap.name==='spinner')ol();else sl(tap.name)
  }
 }
 window.addEventListener('pointerup',finish,true);
 window.addEventListener('pointercancel',finish,true);
 window.addEventListener('blur',()=>{press=null;fingers.clear()});
 return (view,nextMode)=>{
  if(!view||mode!==nextMode)press=null;
  camera=view;mode=nextMode
 }
}

function boatOrbit(){
 const touches=new Set(),focus=new A();
 let enabled=false,drag=null,azimuth=.32,pitch=.38,yaw=azimuth,elevation=pitch;
 const clamp=(n,lo,hi)=>Math.max(lo,Math.min(n,hi));
 function reset(){
  drag=null;touches.clear()
 }
 function allow(on){
  if(!on)reset();
  enabled=on
 }
 function bind(canvas){
  canvas.addEventListener('pointerdown',e=>{
   if(!enabled||e.button!==0)return;
   touches.add(e.pointerId);
   drag=touches.size===1?{id:e.pointerId,x:e.clientX,y:e.clientY,a:azimuth,p:pitch,active:false}:null;
   if(e.pointerType!=='touch')canvas.setPointerCapture(e.pointerId)
  });
  canvas.addEventListener('pointermove',e=>{
   if(!drag||drag.id!==e.pointerId||!enabled)return;
   const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
   if(!drag.active&&Math.hypot(dx,dy)<=10)return;
   drag.active=true;
   azimuth=drag.a-dx*Math.PI/Math.max(145,Math.min(innerWidth*.65,innerHeight*.89));
   pitch=clamp(drag.p+dy*1.95/innerHeight,.085,1.42)
  });
  function end(e){
   touches.delete(e.pointerId);
   if(drag?.id===e.pointerId)drag=null
  }
  for(const name of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(name,end);
  window.addEventListener('blur',reset);
  window.addEventListener('resize',reset)
 }
 function update(cam,boat,dt,turnOffset=0){
  const k=1-Math.exp(-Math.max(0,dt)*20);
  yaw+=(azimuth-yaw)*k;elevation+=(pitch-elevation)*k;
  const relativeYaw=yaw-turnOffset;
  const c=Math.cos(relativeYaw),s=Math.sin(relativeYaw);
  const halfWidth=Math.hypot(.42*s,.20*c);
  const distance=Math.max(1.27,halfWidth*3.48/Math.max(.26,cam.aspect)+.19);
  const level=distance*Math.cos(elevation),angle=relativeYaw-boat.rotation.y;
  boat.getWorldPosition(focus);focus.y+=.155;
  cam.position.set(focus.x+Math.sin(angle)*level,focus.y+distance*Math.sin(elevation),focus.z+Math.cos(angle)*level);
  cam.up.set(0,1,0);cam.lookAt(focus)
 }
 return {allow,bind,update}
}

const Jh={shore:"Берег",drone:"С коптера",follow:"За корабликом",closeBoat:"Крупный план",orbit:"Вокруг кораблика 360°",underwater:"Под водой · за корабликом",bottomPoint:"Под водой · на точке",top:"Сверху",forward:"С носа · вперёд",rear:"С кормы · назад"};function L1(i,e,t=null){
 let speedBefore=null,surge=0,offset=0;
 function track(towing,dt=1/60,speed=0){
  f(towing,dt);
  const limit=({closeBoat:.31,follow:.58,orbit:.19,top:.64})[n];
  if(!limit||dt>.35||dt<=0||!Number.isFinite(speed)){speedBefore=null;surge=offset=0;return}
  if(speedBefore===null)speedBefore=speed;
  const direction=Math.sign(speed),reverse=direction<0;
  if(speedBefore*speed<=0)surge=0;
  const gain=Math.abs(speed)-Math.max(0,speedBefore*direction);
  speedBefore=speed;
  const decay=Math.exp(-dt/.39);
  surge=surge*decay+Math.max(0,gain)*.39*(1-decay)/dt;
  const desired=direction*limit*(reverse?.5:1)*Math.tanh(surge/(reverse?.28:.56))*Math.min(1,Math.abs(speed)*(reverse?4:2));
  offset+=(desired-offset)*(1-Math.exp(-dt/.12));
  if(Math.abs(offset)>1e-6)i.position.addScaledVector(new A(0,0,1).transformDirection(e.matrixWorld),-offset)
 }
 const orbit=boatOrbit();let turn=closeTurn();let n="shore",s=!1,r=!1,o=!1,a=null;const l=new Map,c=document.createElement("select");c.id="cameraView",c.setAttribute("aria-label","Вид камеры");for(const[g,v]of Object.entries(Jh)){const p=document.createElement("option");p.value=g,p.textContent="Камера: "+v,g==="shore"&&(a=p),c.append(p)}document.body.append(c),c.title="Вид камеры";function d(){const g=r&&n==="shore"&&s;g!==o&&(o=g,c.classList.toggle("cameraDistanceHint",g),a.textContent=g?"Сменить вид · Берег":"Камера: Берег",c.title=g?"Кораблик далеко — выберите другой вид камеры":"Вид камеры",c.setAttribute("aria-label",g?"Кораблик далеко. Сменить вид камеры":"Вид камеры"))}function u(g,v=!0){r=!!v,!Number.isFinite(g)||g<0?s=!1:g>60?s=!0:g<50&&(s=!1),d()}function h(g){if(Jh[g]){if(g!==n){speedBefore=null;surge=offset=0;turn=closeTurn();orbit.allow(false)}if(t&&g!==n){l.set(n,t.target);const v=g==="follow"?yu(pr,.69):g==="forward"||g==="rear"?62:pr;t.setDefault(v),t.set(l.get(g)??v)}n=g,c.value=n,i.up.set(0,1,0),n==="shore"&&i.position.set(he.x,2.1,0),i.near=n==="forward"||n==="rear"?.025:.1,i.updateProjectionMatrix(),d()}}c.onchange=()=>h(c.value);function f(g=!1,dt=1/60){if(n==="orbit")return orbit.update(i,e,dt,turn(e.rotation.y,dt));if(n==="shore")return;if(e.updateWorldMatrix(!0,!1),n==="drone"){const _=e.getWorldPosition(new A),y=_.x-he.x,M=_.z,S=Math.hypot(y,M),T=Math.max(0,S-35)/Math.max(1,S);i.position.set(he.x+y*T,3.2,M*T),i.up.set(0,1,0),i.lookAt(_.x,_.y+.15,_.z);return}const v={closeBoat:[.37,.64,-(innerWidth<innerHeight?1.54:1.13)],underwater:[0,1.55,-3.2],bottomPoint:[0,1.55,-3.2],forward:[0,.37,-.185],rear:[0,.37,.135],follow:g?[0,1.65,-4.8]:[0,1.55,-3.2],top:[0,7,-.1]},p={closeBoat:[0,.16,.28],underwater:[0,.2,1.5],bottomPoint:[0,.2,1.5],forward:[0,.10,.815],rear:[0,.10,-.865],follow:g?[0,.1,-.3]:[0,.2,1.5],top:[0,.1,0]},m=new A(...v[n]),x=new A(...p[n]);if(n==="top"){
   const delta=turn(e.rotation.y,dt,m,x);
   i.up.set(Math.sin(delta),0,Math.cos(delta)).transformDirection(e.matrixWorld)
  }else if(n==="closeBoat"||n==="follow")turn(e.rotation.y,dt,m,x);
 else if(n==="forward"||n==="rear"){
  const narrow=Math.max(0,Math.min(1,(.82-i.aspect)/.43));
  const sign=n==="forward"?1:-1;
  m.z-=sign*narrow*.115;x.z-=sign*narrow*.115;
  m.y+=narrow*.045;x.y+=narrow*.045;
  turn(e.rotation.y,dt,m,x,.6)
 }e.localToWorld(m),e.localToWorld(x),i.position.copy(m),n!=="top"&&i.up.set(0,1,0),i.lookAt(x)}return{orbit,setMode:h,update:track,updateDistanceHint:u,get mode(){return n}}}const I1=1200,Qh=[{h:[.75,.87,.96],z:[.19,.45,.72],cloud:[.86,.89,.92],ambient:2,sun:3.2,night:0,elevation:.65,water:"#17444c",fog:"#afc4c9",exposure:.9},{h:[.98,.59,.3],z:[.2,.37,.52],cloud:[.53,.43,.43],ambient:1.6,sun:2.7,night:0,elevation:.085,water:"#113d35",fog:"#c59c73",exposure:.85},{h:[.025,.04,.075],z:[.004,.009,.025],cloud:[.03,.04,.065],ambient:.25,sun:.05,night:1,elevation:-.3,water:"#020c17",fog:"#081222",exposure:.7},{h:[.84,.48,.39],z:[.18,.27,.43],cloud:[.46,.39,.47],ambient:1.2,sun:1.8,night:.1,elevation:.08,water:"#16303c",fog:"#a393a5",exposure:.85}];function D1(i){const e=(i%1+1)%1*4,t=Math.floor(e),n=e-t,s=n*n*(3-2*n),r=Qh[t],o=Qh[(t+1)%4],a={};for(const l of["ambient","sun","night","elevation","exposure"])a[l]=vt.lerp(r[l],o[l],s);for(const l of["h","z","cloud"])a[l]=r[l].map((c,d)=>vt.lerp(c,o[l][d],s));for(const l of["water","fog"])a[l]=new Ie(r[l]).lerp(new Ie(o[l]),s);return a}function N1(i){return["day","sunset","night","dawn"][Math.floor((i%1+1)%1*4+.5)%4]}function U1({sky:i,ambientLight:e,sunLight:t,water:n,scene:s,renderer:r}){const o=nd(),a=["#17444c","#264c42","#294a36","#174555","#204c49","#305048","#1b4c53","#193e59","#244f41","#183e4d"];let l="auto",c=.25;const d=["auto","day","sunset","night","dawn"],u={auto:"Авто",day:"День",sunset:"Закат",night:"Ночь",dawn:"Рассвет"};Object.assign(i.material.uniforms,{horizon:{value:new Ie(.98,.59,.3)},zenith:{value:new Ie(.2,.37,.52)},cloudTint:{value:new Ie(.53,.43,.43)},nightAmount:{value:0},sunVisibility:{value:1}});const h=document.createElement("div");h.id="timeOfDay",h.setAttribute("role","group"),h.setAttribute("aria-label","Время суток"),document.body.append(h);const f=document.createElement("button");f.id="timeToggle",f.type="button",f.setAttribute("aria-expanded","false"),f.setAttribute("aria-controls","timeMenu"),f.innerHTML='<span class="timeModeLabel"></span><span class="timeChevron" aria-hidden="true">▾</span>',h.append(f);const g=document.createElement("div");g.id="timeMenu",g.hidden=!0,g.setAttribute("role","group"),g.setAttribute("aria-label","Выберите время суток"),h.append(g);const v=f.querySelector(".timeModeLabel");function p(y,M=!1){g.hidden=!y,f.setAttribute("aria-expanded",String(y)),M&&(y?g.querySelector('[aria-pressed="true"]').focus():f.focus())}for(const y of d){const M=document.createElement("button");M.type="button",M.dataset.time=y,M.textContent=u[y],M.onclick=()=>{x(y),p(!1,!0)},g.append(M)}f.onclick=()=>p(g.hidden),f.addEventListener("keydown",y=>{y.key==="ArrowDown"&&(y.preventDefault(),p(!0,!0))}),h.addEventListener("keydown",y=>{if(y.stopPropagation(),y.key==="Escape"&&!g.hidden&&(y.preventDefault(),p(!1,!0)),y.target.parentElement===g&&["ArrowDown","ArrowUp","Home","End"].includes(y.key)){y.preventDefault();const M=[...g.children],S=M.indexOf(y.target),T=y.key==="Home"?0:y.key==="End"?M.length-1:(S+(y.key==="ArrowDown"?1:-1)+M.length)%M.length;M[T].focus()}}),h.addEventListener("focusout",y=>{h.contains(y.relatedTarget)||p(!1)}),document.addEventListener("pointerdown",y=>{h.contains(y.target)||p(!1)});function m(){const y=N1(c),M=l==="auto"?"Авто · "+u[y]:u[l];v.textContent!==M&&(v.textContent=M,f.setAttribute("aria-label","Время суток: "+(l==="auto"?"автоматически, ":"вручную, ")+u[y]+". Выбрать режим"),f.title=l==="auto"?"Автоматически · "+u[y]+". Полный цикл — 20 минут.":"Вручную · "+u[l]),h.dataset.period=y}function x(y){if(d.includes(y)){l=y,y!=="auto"&&(c={day:0,sunset:.25,night:.5,dawn:.75}[y]),h.dataset.mode=l;for(const M of g.children)M.setAttribute("aria-pressed",String(M.dataset.time===l));m()}}x(l);function _(y){l==="auto"&&(c=(c+Math.max(0,y)/I1)%1);const M=D1(c),S=1-Math.exp(-Math.max(0,y)*2);m();for(const[L,E]of[["horizon",M.h],["zenith",M.z],["cloudTint",M.cloud]])i.material.uniforms[L].value.lerp(new Ie(...E),S);i.material.uniforms.nightAmount.value=vt.lerp(i.material.uniforms.nightAmount.value,M.night,S),i.material.uniforms.sunVisibility.value=1-i.material.uniforms.nightAmount.value;const T=new A(-.32,M.elevation,.94).normalize();i.material.uniforms.sun.value.lerp(T,S).normalize(),t.position.copy(i.material.uniforms.sun.value).multiplyScalar(450),e.intensity=vt.lerp(e.intensity,M.ambient,S),t.intensity=vt.lerp(t.intensity,M.sun,S),t.color.copy(new Ie("#a7c5fa").lerp(new Ie("#ffdeb5"),1-M.night)),n.material.uniforms.sunDirection.value.copy(i.material.uniforms.sun.value).multiply(new A(1,1,-1)),n.material.uniforms.sunColor.value.copy(t.color).multiplyScalar(1-M.night*.97),n.material.uniforms.waterColor.value.lerp(M.water.clone().lerp(new Ie(a[o.id-1]),.24*(1-M.night)),S),s.fog.color.lerp(M.fog,S),s.environmentIntensity=1-M.night*.94,r.toneMappingExposure=vt.lerp(r.toneMappingExposure,M.exposure,S)}return{setMode:x,update:_,get mode(){return l},get phase(){return c}}}const F1={left:-1,right:1},Cp=780;
function feedTint(food,i){
 const item=String(food[i%food.length]||'');
 if(i%5<2)return ['#b77834','#ddb471','#80502c','#f0cd89'][i%4];
 return /кукуруз/i.test(item)?'#ffc83c':/горох/i.test(item)?'#a6b948':/бойл/i.test(item)?'#bd502c':/пеллет/i.test(item)?'#87522e':'#dfaa5b';
}
function granularFood(parent,single,side){
 const count=single?1050:290, mesh=new Dn(new ft(1,6,4),new we({roughness:.93}),count);
 const pose=new ht(),color=new Ie();let seed=side===1?184:421;
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 mesh.name="CamaraD-grains";mesh.frustumCulled=false;
 for(let j=0;j<count;j++){
  const x=random()*2-1,y=random()*2-1,size=(single?.003:.0018)*(1+random()**2*1.6);
  const mound=Math.max(0,1-x*x*.64-y*y*.66);
  if(single)pose.position.set(x*.151,.008+mound*.028+random()*.008,y*.183);
  else pose.position.set(-.285+x*.078,side*.125+y*.035,.166+mound*.008+random()*.004);
  pose.rotation.set(random()*3,random()*3,random()*3);
  pose.scale.set(size,size*.73,size*1.22);pose.updateMatrix();mesh.setMatrixAt(j,pose.matrix);
 }
 parent.add(mesh);let key=null;
 parent.userData.refreshFeed=food=>{
  const id=food.join('|');if(!food.length||id===key)return;key=id;
  for(let j=0;j<count;j++)mesh.setColorAt(j,color.set(feedTint(food,j)).multiplyScalar(.68+j%7*.075));
  mesh.instanceColor.needsUpdate=true;
 };
}
function O1(i,e,t){const n=m=>{const x=Math.sin(m*127.1+e*31.7)*43758.5453;return x-Math.floor(x)},s=.32+.92*(.5-Math.asin(1-2*e/Cp)/Math.PI),r=t-s;if(r<0||r>1.15)return null;const o=i.side==="single"?e%2?-1:1:F1[i.side],a=n(1),l=o*((.13+a*.06)*ls+r*(.23+a*.61)),c=-.3*ls-r*(.08+n(2)*.61),d=Math.cos(i.a),u=Math.sin(i.a),h=i.x+l*d+c*u,f=i.z-l*u+c*d,lift=.04+n(6)*.52,g=.145+lift*r-1.65*r*r,v=(lift+Math.sqrt(lift*lift+6.6*.145))/3.3,p=r>v?.006-(r-v)*(.12+.26*n(7)):g;return{x:h,y:p,z:f,age:r,contact:v,scale:.22+Math.pow(n(4),1.55)*.69,spin:n(5)*Math.PI*2}}function B1(i){const e=new Dn(new ft(.009,6,4),new we({color:16777215,roughness:.8}),1200);e.name="falling-bait-grains",e.frustumCulled=!1,e.count=0,e.instanceMatrix.setUsage(Hm),i.add(e);const t=new Dn(new St(.025,.0013,3,14),new At({color:"#d4f5ff",transparent:!0,opacity:.36,depthWrite:!1}),1200);t.name="bait-water-ripples",t.frustumCulled=!1,t.count=0,i.add(t);const n=new ht,s=new Ie;function r(o){let a=0,l=0;for(const c of o){if(c.side==="spinner"||c.age>3||!c.food?.length)continue;const d=(c.food||[]).join(" "),u=d.includes("Кукуруза")?"#ffcc24":d.includes("Горох")?"#92b943":d.includes("Бойлы")?"#ca6838":"#d9ac61";for(let h=0;h<Cp&&a<1200;h++){const f=O1(c,h,c.age);if(!f)continue;n.position.set(f.x,f.y,f.z),n.rotation.set(f.spin+f.age*4,f.spin,f.age*3),n.scale.set(f.scale,f.scale*.72,f.scale*1.12),n.updateMatrix(),e.setMatrixAt(a,n.matrix),s.set(feedTint(c.food,h)).multiplyScalar(.65+h%7*.082),e.setColorAt(a++,s);const g=f.age-f.contact;h%5===0&&g>0&&g<.34&&Bi(f.x,f.z)&&(n.position.set(f.x,.018,f.z),n.rotation.set(-Math.PI/2,0,0),n.scale.setScalar(.7+g*3),n.updateMatrix(),t.setMatrixAt(l++,n.matrix))}}e.count=a,e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),t.count=l,t.instanceMatrix.needsUpdate=!0}return{mesh:e,splashes:t,update:r}}const Pp=(i,e,t)=>Math.max(e,Math.min(t,i));function ef(i){const e=Pp((i-18)/27,0,1);return 1-e*e*(3-2*e)}function k1(i,e,t=[],n=[]){const s=Math.min(i*.32,130),r=i/2-s,o=i/2+s,a=h=>h.width>0&&h.height>0&&h.right>r&&h.left<o;let l=e*.12,c=e*.85;for(const h of t)a(h)&&(l=Math.max(l,h.bottom+12));for(const h of n)a(h)&&(c=Math.min(c,h.top-12));c-l<80&&(l=e*.48,c=e*.72);const d=Math.min(i<700?180:300,(c-l)*.82);return{centerY:Pp(e*.56,l+d/2,c-d/2),boatPixels:d,top:l,bottom:c}}function z1(i,e,t){return Math.atan(.5*ls*e/(Math.max(1,i)*t))*360/Math.PI}function tf(i,e,t,n){const s=1-2*e/t;return i-Math.atan(s*Math.tan(n*Math.PI/360))}function H1(i){let e=0;const t=new Ie("#ff6a16");return i.traverse(n=>{if(!n.isMesh||!n.name.includes("original_STL"))return;const s=n.geometry.getAttribute("position"),r=n.geometry.getAttribute("color");if(r){for(let o=0;o<r.count;o++){const a=r.getX(o),l=r.getY(o),c=r.getZ(o);if(s&&s.getZ(o)<.07){r.setXYZ(o,.012,.017,.021);continue}if(l>a*1.12&&l>c*1.2&&l>.06){const d=.7+.3*Math.min(1,l);r.setXYZ(o,t.r*d,t.g*d,t.b*d),e++}}r.needsUpdate=!0}}),e}function V1(i){const e=document.createElement("canvas");e.width=384,e.height=128;const t=e.getContext("2d"),n=new xi(e),s=new us(new Oi({map:n,transparent:!0,depthTest:!0,depthWrite:!1,toneMapped:!1}));s.name="distant-boat-locator",s.visible=!1,i.add(s);let r=-1;function o(a,l,c){const d=Math.hypot(a.x-he.x,a.z-he.z);if(s.visible=d>=45,!s.visible)return;const u=Math.round(d);u!==r&&(r=u,t.clearRect(0,0,384,128),t.fillStyle="rgba(3,16,20,.88)",t.beginPath(),t.roundRect(4,4,376,84,24),t.fill(),t.strokeStyle="#ff8a38",t.lineWidth=5,t.stroke(),t.fillStyle="#ff822c",t.beginPath(),t.moveTo(168,93),t.lineTo(216,93),t.lineTo(192,126),t.fill(),t.fillStyle="#ffffff",t.font="bold 43px sans-serif",t.textAlign="center",t.fillText("Кораблик · "+u+" м",192,60),n.needsUpdate=!0);const h=Math.hypot(a.x-l.position.x,a.z+l.position.z,l.position.y),f=2*h*Math.tan(vt.degToRad(l.fov/2))*32/c;s.scale.set(f*3,f,1),s.position.set(a.x,.25+f*.55,a.z)}return{sprite:s,update:o}}function G1(i){const e=new Zu(i);e.rotateX(-Math.PI/2);const t=e.toNonIndexed(),n=t.getAttribute("position"),s=[];function r(l,c,d,u=0){const h=[l.distanceToSquared(c),c.distanceToSquared(d),d.distanceToSquared(l)],f=Math.max(...h),v=l.clone().add(c).add(d).multiplyScalar(1/3).length()<60?3:10;if(f<=v*v||u>=22){s.push(...l.toArray(),...c.toArray(),...d.toArray());return}const p=h.indexOf(f);if(p===0){const m=l.clone().add(c).multiplyScalar(.5);r(l,m,d,u+1),r(m,c,d,u+1)}else if(p===1){const m=c.clone().add(d).multiplyScalar(.5);r(l,c,m,u+1),r(l,m,d,u+1)}else{const m=d.clone().add(l).multiplyScalar(.5);r(l,c,m,u+1),r(m,c,d,u+1)}}for(let l=0;l<n.count;l+=3)r(new A().fromBufferAttribute(n,l),new A().fromBufferAttribute(n,l+1),new A().fromBufferAttribute(n,l+2));e.dispose(),t.dispose();const o=new Je;o.setAttribute("position",new Ge(s,3));const a=[];for(let l=0;l<s.length;l+=3)a.push(Math.min(1,ko(s[l],s[l+2])/2));return o.setAttribute("shoreFade",new Ge(a,1)),o.computeVertexNormals(),o.computeBoundingSphere(),o}function W1(i){const e=i.material;e.vertexShader=`attribute float shoreFade;
`+e.vertexShader,e.vertexShader=e.vertexShader.replace("void main() {",`void main() {
 vec3 wavePosition=position;
 vec2 waveCoordinates=vec2(position.x,-position.y);
 float height=0.018*sin(dot(waveCoordinates,vec2(0.78,0.62))*1.12-time*1.05)
 +0.011*sin(dot(waveCoordinates,vec2(-0.32,0.95))*1.83-time*1.42)
 +0.006*sin(dot(waveCoordinates,vec2(0.92,-0.39))*2.81-time*1.86)
 +0.008*sin(dot(waveCoordinates,vec2(0.54,0.84))*4.06-time*4.8);
 wavePosition.z+=height*shoreFade;`),e.vertexShader=e.vertexShader.replaceAll("vec4( position, 1.0 )","vec4( wavePosition, 1.0 )");const t=e.fragmentShader.indexOf("vec4 getNoise("),n=e.fragmentShader.indexOf("void sunLight",t);if(t<0||n<0)throw new Error("Water shader format changed");e.fragmentShader=e.fragmentShader.slice(0,t)+`
 vec2 windWave(vec2 p,vec2 direction,float frequency,float speed,float amplitude,float phaseShift){
  vec2 d=normalize(direction);float phase=dot(p,d)*frequency-time*speed+phaseShift;
  phase+=0.7*sin(dot(p,vec2(.17,.11))+time*.11)+0.45*sin(dot(p,vec2(-.13,.23))-time*.13);
  float filterAmount=1.0-smoothstep(0.4,2.0,fwidth(phase));
  return d*(amplitude*cos(phase)*filterAmount);
 }
 vec4 getNoise(vec2 p){
  vec2 slope=vec2(0.0);
  slope+=windWave(p,vec2(.78,.62),1.12,1.05,.020,0.0);
  slope+=windWave(p,vec2(-.32,.95),1.83,1.42,.020,1.7);
  slope+=windWave(p,vec2(.92,-.39),2.81,1.86,.017,2.8);
  slope+=windWave(p,vec2(.54,.84),4.06,4.8,.032,0.0);
  // Incommensurate wavelengths, crossed wind directions and dispersion.
  slope+=windWave(p,vec2(.81,.58),8.4,3.1,.030,.5);
  slope+=windWave(p,vec2(.59,.81),13.7,4.2,.026,2.1);
  slope+=windWave(p,vec2(-.24,.97),21.3,5.8,.020,.9);
  slope+=windWave(p,vec2(.98,-.21),32.9,7.2,.016,4.3);
  slope+=windWave(p,vec2(.75,.66),51.1,9.0,.013,3.1);
  slope+=windWave(p,vec2(-.53,.85),76.3,11.2,.010,5.2);
  slope+=windWave(p,vec2(.92,.38),112.9,14.4,.008,1.2);
  slope+=windWave(p,vec2(.34,-.94),157.7,17.0,.006,4.8);
  float gust=0.76+0.19*sin(dot(p,vec2(.51,-.26))+time*.31)+.12*sin(dot(p,vec2(.28,.65))-time*.53);
  slope*=gust;
  slope+=windWave(p,vec2(.66,.75),44.3,6.45,.012*gust,2.4);
  return vec4(-slope.x,-slope.y,1.0,1.0);
 }
 `+e.fragmentShader.slice(n),e.uniforms.distortionScale.value=.85,e.uniforms.size.value=1,e.needsUpdate=!0}function q1(i,e,t){return .018*Math.sin((i*.78+e*.62)*1.12-t*1.05)+.011*Math.sin((i*-.32+e*.95)*1.83-t*1.42)+.006*Math.sin((i*.92-e*.39)*2.81-t*1.86)+.008*Math.sin((i*.54+e*.84)*4.06-t*4.8)}function hullRide(){
 let prev=null,y=0,pitch=0,roll=0;
 return function(mesh,base,b,time,dt,extra){
  const length=b.length||.8,half=length*.41,beam=length*.185;
  const s=Math.sin(b.a),c=Math.cos(b.a),wet=Math.min(1,ko(b.x,b.z)/2);
  const height=(right,forward)=>wet*q1(b.x+forward*s+right*c,b.z+forward*c-right*s,time);
  const bow=height(0,half),stern=height(0,-half),left=height(-beam,0),right=height(beam,0);
  const mean=(bow+stern+left+right+2*height(0,0))/6;
  const trim=Math.atan2(stern-bow,2*half),bank=Math.atan2(right-left,2*beam);
  const reset=!prev||Math.hypot(b.x-prev.x,b.z-prev.z)>2||dt>.35;
  const blend=reset?1:1-Math.exp(-dt/(.19+.03*Math.abs(b.speed||0)));
  y+=(mean*.84-y)*(reset?1:1-Math.exp(-dt/.155));
  pitch+=(trim*.8-pitch)*blend;roll+=(bank*.8-roll)*blend;
  prev={x:b.x,z:b.z};
  base.scale.copy(mesh.scale);base.position.set(b.x,-.035,b.z);base.rotation.set(0,b.a,0);
  mesh.position.set(b.x,-.035+y+(extra.heave||0),b.z);
  mesh.rotation.set(pitch+(extra.pitch||0),b.a,(b.lean||0)+roll+(extra.roll||0),'YXZ')
 }
}

function X1(i){i.geometry.rotateX(Math.PI/2),i.rotation.x=-Math.PI/2}function Y1(i,e,t=1){const n=Math.abs(i),s=Math.max(0,Math.min(1,t));if(!s||n>=90)return{opacity:0,pixels:0};const r=(c,d,u)=>c+(d-c)*u,o=c=>(c=Math.max(0,Math.min(1,c)),c*c*(3-2*c)),a=n<=15?r(1,.65,o(n/15)):n<=30?r(.65,.025,o((n-15)/15)):r(.025,0,o((n-30)/60)),l=1-.5*o((e-500)/500);return{opacity:s*a*l,pixels:(3+10*Math.sqrt(a))*Math.sqrt(s)}}const j1=[{name:"front-left",color:16777215,position:[-.189,.171,.196],yaw:-Math.PI/2},{name:"front-right",color:16777215,position:[.189,.171,.196],yaw:Math.PI/2},{name:"rear-left",color:16718098,position:[-.176,.16,-.491],yaw:Math.PI},{name:"rear-right",color:16718098,position:[.176,.16,-.491],yaw:Math.PI}];function K1(i,e){function t(c,d,u,h,f=0){const g=new Ve;g.name=c,g.position.fromArray(d),g.rotation.y=f,i.add(g);const v=new J(new St(h,.003,6,24),new we({color:2106916,roughness:.4,metalness:.4}));g.add(v);const p=new J(new ft(h,24,12,0,Math.PI),new we({color:3358788,emissive:u,emissiveIntensity:0,roughness:.15,metalness:.05}));p.scale.set(1,.65,.65),g.add(p);const m=document.createElement("canvas");m.width=64,m.height=64;const x=m.getContext("2d"),_=x.createRadialGradient(32,32,0,32,32,32);_.addColorStop(0,"#ffffff"),_.addColorStop(.18,"#ffffffbb"),_.addColorStop(1,"#ffffff00"),x.fillStyle=_,x.fillRect(0,0,64,64);const y=new us(new Oi({map:new xi(m),color:u,transparent:!0,blending:hc,depthWrite:!1,toneMapped:!1}));return y.position.z=h*.65,y.scale.setScalar(h*4.5),y.visible=!1,g.add(y),{mount:g,lens:p,glow:y,radius:h}}const n=j1.map(c=>t(c.name,c.position,c.color,.012,c.yaw)),s=t("bow-headlamp",[0,.171,.404],16775399,.034);s.lens.scale.set(1,.6,.65);const r=new sp(16775399,0,56,.32,.45,1.55);r.name="headlamp-beam";const o=new Uint8Array(16384*4);for(let c=0;c<128;c++)for(let d=0;d<128;d++){const u=Math.abs((d+.5)/64-1),h=Math.abs((c+.5)/64-1),f=c<64?.28:.22,g=Math.max(0,u-(1.04-f)),v=Math.max(0,h-(.4624-f)),p=Math.hypot(g,v)-f,m=1-vt.smoothstep(p,-.12,.055),x=(c*128+d)*4;o[x]=o[x+1]=o[x+2]=Math.round(m*255),o[x+3]=255}r.map=new Do(o,128,128),r.map.needsUpdate=!0,r.map.magFilter=ln,r.map.minFilter=ln,r.position.copy(s.mount.position),r.target.position.set(0,.41,10.5),i.add(r,r.target),Object.assign(e.material.uniforms,{boatLampPosition:{value:new A},boatLampDirection:{value:new A(0,0,-1)},boatLampPower:{value:0}}),e.material.fragmentShader=`uniform vec3 boatLampPosition;
uniform vec3 boatLampDirection;
uniform float boatLampPower;
`+e.material.fragmentShader.replace("gl_FragColor = vec4( outgoingLight, alpha );",`
 vec3 lampDelta=worldPosition.xyz-boatLampPosition;
 float lampLength=length(lampDelta);
 float lampCosine=dot(lampDelta/max(lampLength,0.001),boatLampDirection);
 vec3 lampRight=normalize(cross(boatLampDirection,vec3(0.0,1.0,0.0)));
 vec3 lampUp=normalize(cross(lampRight,boatLampDirection));
 float lampForward=max(0.001,dot(lampDelta,boatLampDirection));
 vec2 lampUV=vec2(dot(lampDelta,lampRight)/lampForward/.375,dot(lampDelta,lampUp)/lampForward/.1496);
 float lampCone=(1.0-smoothstep(.65,1.0,max(abs(lampUV.x),abs(lampUV.y))))*step(0.0,lampCosine);
 float lampRange=1.0-smoothstep(42.0,55.0,lampLength);
 float lampAmount=boatLampPower*lampCone*lampRange/(1.0+0.085*lampLength*lampLength);
 outgoingLight+=vec3(1.0,0.96,0.84)*lampAmount*(0.8+0.2*max(surfaceNormal.y,0.0));
 gl_FragColor = vec4( outgoingLight, alpha );`),e.material.needsUpdate=!0;function a(c,d){c.lens.material.color.setHex(d>0?13293525:2634290),c.lens.material.emissiveIntensity=d*(c===s?12:64),c.glow.visible=d>0,c.glow.material.opacity=d*.95}function l(c,d,u=null,h=800){if(c=vt.clamp(c,0,1),d=vt.clamp(d,0,1),n.forEach(f=>{if(a(f,c),u&&c>0){const p=2*i.localToWorld(f.mount.position.clone()).distanceTo(u.position)*Math.tan(vt.degToRad(u.fov/2))*(3.5*Math.SQRT2*c)/h;f.glow.scale.setScalar(Math.max(f.radius*4.5*Math.SQRT2,p))}}),a(s,d),r.intensity=d*45,i.updateWorldMatrix(!0,!1),u&&d>0){const f=s.mount.getWorldPosition(new A),g=u.getWorldPosition(new A).sub(f),v=g.length(),p=new A(0,0,1).transformDirection(i.matrixWorld);p.y=0,g.y=0;const m=vt.radToDeg(Math.acos(vt.clamp(p.normalize().dot(g.normalize()),-1,1))),x=Y1(m,v,d),_=i.getWorldScale(new A),y=2*v*Math.tan(vt.degToRad(u.fov/2))*x.pixels/Math.max(1,h);s.glow.scale.setScalar(Math.max(s.radius*4.5,y/Math.max(.001,Math.abs(_.x)))),s.glow.material.opacity=x.opacity,s.glow.visible=x.opacity>0,s.lens.material.emissiveIntensity=d*12*(x.opacity/Math.max(.001,d))}e.material.uniforms.boatLampPosition.value.copy(r.position),i.localToWorld(e.material.uniforms.boatLampPosition.value),e.material.uniforms.boatLampDirection.value.copy(r.target.position).sub(r.position).normalize().transformDirection(i.matrixWorld),e.material.uniforms.boatLampPower.value=d*.65}return l(0,0),{navigation:n,headlamp:s,spotlight:r,update:l}}function $1(i){i.scale.z=-1}function Z1(i){return{x:Math.sin(i)*120,y:3.6,z:-Math.cos(i)*120}}function nf(i,e){if(e===Pm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Jc||e===Af){let t=i.getIndex();if(t===null){const o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===Jc)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}class J1 extends Dr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new iS(t)}),this.register(function(t){return new sS(t)}),this.register(function(t){return new fS(t)}),this.register(function(t){return new pS(t)}),this.register(function(t){return new mS(t)}),this.register(function(t){return new oS(t)}),this.register(function(t){return new aS(t)}),this.register(function(t){return new lS(t)}),this.register(function(t){return new cS(t)}),this.register(function(t){return new nS(t)}),this.register(function(t){return new uS(t)}),this.register(function(t){return new rS(t)}),this.register(function(t){return new hS(t)}),this.register(function(t){return new dS(t)}),this.register(function(t){return new eS(t)}),this.register(function(t){return new gS(t)}),this.register(function(t){return new xS(t)})}load(e,t,n,s){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=uo.extractUrlBase(e);o=uo.resolveURL(c,this.path)}else o=uo.extractUrlBase(e);this.manager.itemStart(e);const a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new ip(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(d){t(d),r.manager.itemEnd(e)},a)}catch(d){a(d)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Lp){try{o[ot.KHR_BINARY_GLTF]=new vS(e)}catch(u){s&&s(u);return}r=JSON.parse(o[ot.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new LS(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){const u=this.pluginCallbacks[d](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let d=0;d<r.extensionsUsed.length;++d){const u=r.extensionsUsed[d],h=r.extensionsRequired||[];switch(u){case ot.KHR_MATERIALS_UNLIT:o[u]=new tS;break;case ot.KHR_DRACO_MESH_COMPRESSION:o[u]=new yS(r,this.dracoLoader);break;case ot.KHR_TEXTURE_TRANSFORM:o[u]=new _S;break;case ot.KHR_MESH_QUANTIZATION:o[u]=new MS;break;default:h.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function Q1(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const ot={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class eS{constructor(e){this.parser=e,this.name=ot.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const d=new Ie(16777215);l.color!==void 0&&d.setRGB(l.color[0],l.color[1],l.color[2],_n);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new rp(d),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new N0(d),c.distance=u;break;case"spot":c=new sp(d),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),ai(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}}class tS{constructor(){this.name=ot.KHR_MATERIALS_UNLIT}getMaterialType(){return At}extendParams(e,t,n){const s=[];e.color=new Ie(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],_n),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Dt))}return Promise.all(s)}}class nS{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class iS{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_i}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ge(a,a)}return Promise.all(r)}}class sS{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_i}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class rS{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_i}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class oS{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_i}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new Ie(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],_n)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Dt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class aS{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_i}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class lS{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_i}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ie().setRGB(a[0],a[1],a[2],_n),Promise.all(r)}}class cS{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_i}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class uS{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_i}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ie().setRGB(a[0],a[1],a[2],_n),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Dt)),Promise.all(r)}}class dS{constructor(e){this.parser=e,this.name=ot.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_i}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class hS{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_i}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class fS{constructor(e){this.parser=e,this.name=ot.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class pS{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}}class mS{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}}class gS{constructor(e){this.name=ot.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const l=s.byteOffset||0,c=s.byteLength||0,d=s.count,u=s.byteStride,h=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(d,u,h,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(d*u);return o.decodeGltfBuffer(new Uint8Array(f),d,u,h,s.mode,s.filter),f})})}else return null}}class xS{constructor(e){this.name=ot.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const c of s.primitives)if(c.mode!==kn.TRIANGLES&&c.mode!==kn.TRIANGLE_STRIP&&c.mode!==kn.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(d=>(l[c]=d,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{const d=c.pop(),u=d.isGroup?d.children:[d],h=c[0].count,f=[];for(const g of u){const v=new je,p=new A,m=new si,x=new A(1,1,1),_=new Dn(g.geometry,g.material,h);for(let y=0;y<h;y++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,y),l.SCALE&&x.fromBufferAttribute(l.SCALE,y),_.setMatrixAt(y,v.compose(p,m,x));for(const y in l)if(y==="_COLOR_0"){const M=l[y];_.instanceColor=new tu(M.array,M.itemSize,M.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,l[y]);ht.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),f.push(_)}return d.isGroup?(d.clear(),d.add(...f),d):f[0]}))}}const Lp="glTF",Qr=12,sf={JSON:1313821514,BIN:5130562};class vS{constructor(e){this.name=ot.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Qr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Lp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Qr,r=new DataView(e,Qr);let o=0;for(;o<s;){const a=r.getUint32(o,!0);o+=4;const l=r.getUint32(o,!0);if(o+=4,l===sf.JSON){const c=new Uint8Array(e,Qr+o,a);this.content=n.decode(c)}else if(l===sf.BIN){const c=Qr+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class yS{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ot.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(const d in o){const u=_u[d]||d.toLowerCase();a[u]=o[d]}for(const d in e.attributes){const u=_u[d]||d.toLowerCase();if(o[d]!==void 0){const h=n.accessors[e.attributes[d]],f=mr[h.componentType];c[u]=f.name,l[u]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(d){return new Promise(function(u,h){s.decodeDracoFile(d,function(f){for(const g in f.attributes){const v=f.attributes[g],p=l[g];p!==void 0&&(v.normalized=p)}u(f)},a,c,_n,h)})})}}class _S{constructor(){this.name=ot.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class MS{constructor(){this.name=ot.KHR_MESH_QUANTIZATION}}class Ip extends Oo{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,d=s-t,u=(n-t)/d,h=u*u,f=h*u,g=e*c,v=g-c,p=-2*f+3*h,m=f-h,x=1-p,_=m-h+u;for(let y=0;y!==a;y++){const M=o[v+y+a],S=o[v+y+l]*d,T=o[g+y+a],L=o[g+y]*d;r[y]=x*M+_*S+p*T+m*L}return r}}const bS=new si;class SS extends Ip{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return bS.fromArray(r).normalize().toArray(r),r}}const kn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},mr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},rf={9728:vn,9729:ln,9984:yf,9985:Ea,9986:eo,9987:ui},of={33071:Ri,33648:Fa,10497:pi},ac={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},_u={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Zi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},wS={CUBICSPLINE:void 0,LINEAR:bo,STEP:Mo},lc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function ES(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new we({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:fi})),i.DefaultMaterial}function Ss(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ai(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function TS(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,d=e.length;c<d;c++){const u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const o=[],a=[],l=[];for(let c=0,d=e.length;c<d;c++){const u=e[c];if(n){const h=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(h)}if(s){const h=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(h)}if(r){const h=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const d=c[0],u=c[1],h=c[2];return n&&(i.morphAttributes.position=d),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=h),i.morphTargetsRelative=!0,i})}function AS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function RS(i){let e;const t=i.extensions&&i.extensions[ot.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+cc(t.attributes):e=i.indices+":"+cc(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+cc(i.targets[n]);return e}function cc(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Mu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function CS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const PS=new je;class LS{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Q1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Bo(this.options.manager):this.textureLoader=new F0(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ip(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Ss(r,a,s),ai(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,d]of o.children.entries())r(d,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ot.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,o){n.load(uo.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const o=ac[s.type],a=mr[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new un(c,o,l))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],l=ac[s.type],c=mr[s.componentType],d=c.BYTES_PER_ELEMENT,u=d*l,h=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0;let v,p;if(f&&f!==u){const m=Math.floor(h/f),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count;let _=t.cache.get(x);_||(v=new c(a,m*f,s.count*f/d),_=new zf(v,f/d),t.cache.add(x,_)),p=new Eo(_,l,h%f/d,g)}else a===null?v=new c(s.count*l):v=new c(a,h,s.count*l),p=new un(v,l,g);if(s.sparse!==void 0){const m=ac.SCALAR,x=mr[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,M=new x(o[1],_,s.sparse.count*m),S=new c(o[2],y,s.sparse.count*l);a!==null&&(p=new un(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let T=0,L=M.length;T<L;T++){const E=M[T];if(p.setX(E,S[T*l]),l>=2&&p.setY(E,S[T*l+1]),l>=3&&p.setZ(E,S[T*l+2]),l>=4&&p.setW(E,S[T*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(d){d.flipY=!1,d.name=o.name||a.name||"",d.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(d.name=a.uri);const h=(r.samplers||{})[o.sampler]||{};return d.magFilter=rf[h.magFilter]||ln,d.minFilter=rf[h.minFilter]||ui,d.wrapS=of[h.wrapS]||pi,d.wrapT=of[h.wrapT]||pi,d.generateMipmaps=!d.isCompressedTexture&&d.minFilter!==vn&&d.minFilter!==ln,s.associations.set(d,{textures:e}),d}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const o=s.images[e],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;const h=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(h),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const d=Promise.resolve(l).then(function(u){return new Promise(function(h,f){let g=h;t.isImageBitmapLoader===!0&&(g=function(v){const p=new qt(v);p.needsUpdate=!0,h(p)}),t.load(uo.resolveURL(u,r.path),g,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),ai(u,o),u.userData.mimeType=o.mimeType||CS(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=d,d}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ot.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[ot.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=r.associations.get(o);o=r.extensions[ot.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Wu,ti.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new sn,ti.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return we}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let o;const a={},l=r.extensions||{},c=[];if(l[ot.KHR_MATERIALS_UNLIT]){const u=s[ot.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{const u=r.pbrMetallicRoughness||{};if(a.color=new Ie(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const h=u.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],_n),a.opacity=h[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Dt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Bt);const d=r.alphaMode||lc.OPAQUE;if(d===lc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,d===lc.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==At&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ge(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==At&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==At){const u=r.emissiveFactor;a.emissive=new Ie().setRGB(u[0],u[1],u[2],_n)}return r.emissiveTexture!==void 0&&o!==At&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Dt)),Promise.all(c).then(function(){const u=new o(a);return r.name&&(u.name=r.name),ai(u,r),t.associations.set(u,{materials:e}),r.extensions&&Ss(s,u,r),u})}createUniqueName(e){const t=Mt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[ot.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return af(l,a,t)})}const o=[];for(let a=0,l=e.length;a<l;a++){const c=e[a],d=RS(c),u=s[d];if(u)o.push(u.promise);else{let h;c.extensions&&c.extensions[ot.KHR_DRACO_MESH_COMPRESSION]?h=r(c):h=af(new Je,c,t),s[d]={primitive:c,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const d=o[l].material===void 0?ES(this.cache):this.getDependency("material",o[l].material);a.push(d)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),d=l[l.length-1],u=[];for(let f=0,g=d.length;f<g;f++){const v=d[f],p=o[f];let m;const x=c[f];if(p.mode===kn.TRIANGLES||p.mode===kn.TRIANGLE_STRIP||p.mode===kn.TRIANGLE_FAN||p.mode===void 0)m=r.isSkinnedMesh===!0?new Pg(v,x):new J(v,x),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===kn.TRIANGLE_STRIP?m.geometry=nf(m.geometry,Af):p.mode===kn.TRIANGLE_FAN&&(m.geometry=nf(m.geometry,Jc));else if(p.mode===kn.LINES)m=new Fg(v,x);else if(p.mode===kn.LINE_STRIP)m=new Qt(v,x);else if(p.mode===kn.LINE_LOOP)m=new Gu(v,x);else if(p.mode===kn.POINTS)m=new Gf(v,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&AS(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),ai(m,r),p.extensions&&Ss(s,m,p),t.assignFinalMaterial(m),u.push(m)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Ss(s,u[0],r),u[0];const h=new Ve;r.extensions&&Ss(s,h,r),t.associations.set(h,{meshes:e});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new tn(vt.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Za(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ai(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),o=s,a=[],l=[];for(let c=0,d=o.length;c<d;c++){const u=o[c];if(u){a.push(u);const h=new je;r!==null&&h.fromArray(r.array,c*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Hu(a,l)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],d=[];for(let u=0,h=s.channels.length;u<h;u++){const f=s.channels[u],g=s.samplers[f.sampler],v=f.target,p=v.node,m=s.parameters!==void 0?s.parameters[g.input]:g.input,x=s.parameters!==void 0?s.parameters[g.output]:g.output;v.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",x)),c.push(g),d.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(d)]).then(function(u){const h=u[0],f=u[1],g=u[2],v=u[3],p=u[4],m=[];for(let _=0,y=h.length;_<y;_++){const M=h[_],S=f[_],T=g[_],L=v[_],E=p[_];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();const b=n._createAnimationTracks(M,S,T,L,E);if(b)for(let C=0;C<b.length;C++)m.push(b[C])}const x=new w0(r,void 0,m);return ai(x,s),x})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,d=a.length;c<d;c++)o.push(n.getDependency("node",a[c]));const l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){const d=c[0],u=c[1],h=c[2];h!==null&&d.traverse(function(f){f.isSkinnedMesh&&f.bind(h,PS)});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let d;if(r.isBone===!0?d=new Vf:c.length>1?d=new Ve:c.length===1?d=c[0]:d=new ht,d!==c[0])for(let u=0,h=c.length;u<h;u++)d.add(c[u]);if(r.name&&(d.userData.name=r.name,d.name=o),ai(d,r),r.extensions&&Ss(n,d,r),r.matrix!==void 0){const u=new je;u.fromArray(r.matrix),d.applyMatrix4(u)}else r.translation!==void 0&&d.position.fromArray(r.translation),r.rotation!==void 0&&d.quaternion.fromArray(r.rotation),r.scale!==void 0&&d.scale.fromArray(r.scale);if(!s.associations.has(d))s.associations.set(d,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const u=s.associations.get(d);s.associations.set(d,{...u})}return s.associations.get(d).nodes=e,d}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new Ve;n.name&&(r.name=s.createUniqueName(n.name)),ai(r,n),n.extensions&&Ss(t,r,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let d=0,u=l.length;d<u;d++)r.add(l[d]);const c=d=>{const u=new Map;for(const[h,f]of s.associations)(h instanceof ti||h instanceof qt)&&u.set(h,f);return d.traverse(h=>{const f=s.associations.get(h);f!=null&&u.set(h,f)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){const o=[],a=e.name?e.name:e.uuid,l=[];Zi[r.path]===Zi.weights?e.traverse(function(h){h.morphTargetInfluences&&l.push(h.name?h.name:h.uuid)}):l.push(a);let c;switch(Zi[r.path]){case Zi.weights:c=wr;break;case Zi.rotation:c=Er;break;case Zi.translation:case Zi.scale:c=Tr;break;default:switch(n.itemSize){case 1:c=wr;break;case 2:case 3:default:c=Tr;break}break}const d=s.interpolation!==void 0?wS[s.interpolation]:bo,u=this._getArrayFromAccessor(n);for(let h=0,f=l.length;h<f;h++){const g=new c(l[h]+"."+Zi[r.path],t.array,u,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Mu(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof Er?SS:Ip;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function IS(i,e,t){const n=e.attributes,s=new Fi;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new A(l[0],l[1],l[2]),new A(c[0],c[1],c[2])),a.normalized){const d=Mu(mr[a.componentType]);s.min.multiplyScalar(d),s.max.multiplyScalar(d)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new A,l=new A;for(let c=0,d=r.length;c<d;c++){const u=r[c];if(u.POSITION!==void 0){const h=t.json.accessors[u.POSITION],f=h.min,g=h.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),h.normalized){const v=Mu(mr[h.componentType]);l.multiplyScalar(v)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;const o=new vi;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function af(i,e,t){const n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(const o in n){const a=_u[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){const o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return ut.workingColorSpace!==_n&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ut.workingColorSpace}" not supported.`),ai(i,e),IS(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?TS(i,e.targets,t):i})}class DS extends J{constructor(e,t={}){super(e),this.isWater=!0;const n=this,s=t.textureWidth!==void 0?t.textureWidth:512,r=t.textureHeight!==void 0?t.textureHeight:512,o=t.clipBias!==void 0?t.clipBias:0,a=t.alpha!==void 0?t.alpha:1,l=t.time!==void 0?t.time:0,c=t.waterNormals!==void 0?t.waterNormals:null,d=t.sunDirection!==void 0?t.sunDirection:new A(.70707,.70707,0),u=new Ie(t.sunColor!==void 0?t.sunColor:16777215),h=new Ie(t.waterColor!==void 0?t.waterColor:8355711),f=t.eye!==void 0?t.eye:new A(0,0,0),g=t.distortionScale!==void 0?t.distortionScale:20,v=t.side!==void 0?t.side:fi,p=t.fog!==void 0?t.fog:!1,m=new Ji,x=new A,_=new A,y=new A,M=new je,S=new A(0,0,-1),T=new ct,L=new A,E=new A,b=new ct,C=new je,w=new tn,I=new Ni(s,r),N={name:"MirrorShader",uniforms:eu.merge([Ce.fog,Ce.lights,{normalSampler:{value:null},mirrorSampler:{value:null},alpha:{value:1},time:{value:0},size:{value:1},distortionScale:{value:20},textureMatrix:{value:new je},sunColor:{value:new Ie(8355711)},sunDirection:{value:new A(.70707,.70707,0)},eye:{value:new A},waterColor:{value:new Ie(5592405)}}]),vertexShader:`
				uniform mat4 textureMatrix;
				uniform float time;

				varying vec4 mirrorCoord;
				varying vec4 worldPosition;

				#include <common>
				#include <fog_pars_vertex>
				#include <shadowmap_pars_vertex>
				#include <logdepthbuf_pars_vertex>

				void main() {
					mirrorCoord = modelMatrix * vec4( position, 1.0 );
					worldPosition = mirrorCoord.xyzw;
					mirrorCoord = textureMatrix * mirrorCoord;
					vec4 mvPosition =  modelViewMatrix * vec4( position, 1.0 );
					gl_Position = projectionMatrix * mvPosition;

				#include <beginnormal_vertex>
				#include <defaultnormal_vertex>
				#include <logdepthbuf_vertex>
				#include <fog_vertex>
				#include <shadowmap_vertex>
			}`,fragmentShader:`
				uniform sampler2D mirrorSampler;
				uniform float alpha;
				uniform float time;
				uniform float size;
				uniform float distortionScale;
				uniform sampler2D normalSampler;
				uniform vec3 sunColor;
				uniform vec3 sunDirection;
				uniform vec3 eye;
				uniform vec3 waterColor;

				varying vec4 mirrorCoord;
				varying vec4 worldPosition;

				vec4 getNoise( vec2 uv ) {
					vec2 uv0 = ( uv / 103.0 ) + vec2(time / 17.0, time / 29.0);
					vec2 uv1 = uv / 107.0-vec2( time / -19.0, time / 31.0 );
					vec2 uv2 = uv / vec2( 8907.0, 9803.0 ) + vec2( time / 101.0, time / 97.0 );
					vec2 uv3 = uv / vec2( 1091.0, 1027.0 ) - vec2( time / 109.0, time / -113.0 );
					vec4 noise = texture2D( normalSampler, uv0 ) +
						texture2D( normalSampler, uv1 ) +
						texture2D( normalSampler, uv2 ) +
						texture2D( normalSampler, uv3 );
					return noise * 0.5 - 1.0;
				}

				void sunLight( const vec3 surfaceNormal, const vec3 eyeDirection, float shiny, float spec, float diffuse, inout vec3 diffuseColor, inout vec3 specularColor ) {
					vec3 reflection = normalize( reflect( -sunDirection, surfaceNormal ) );
					float direction = max( 0.0, dot( eyeDirection, reflection ) );
					specularColor += pow( direction, shiny ) * sunColor * spec;
					diffuseColor += max( dot( sunDirection, surfaceNormal ), 0.0 ) * sunColor * diffuse;
				}

				#include <common>
				#include <packing>
				#include <bsdfs>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <lights_pars_begin>
				#include <shadowmap_pars_fragment>
				#include <shadowmask_pars_fragment>

				void main() {

					#include <logdepthbuf_fragment>
					vec4 noise = getNoise( worldPosition.xz * size );
					vec3 surfaceNormal = normalize( noise.xzy * vec3( 1.5, 1.0, 1.5 ) );

					vec3 diffuseLight = vec3(0.0);
					vec3 specularLight = vec3(0.0);

					vec3 worldToEye = eye-worldPosition.xyz;
					vec3 eyeDirection = normalize( worldToEye );
					sunLight( surfaceNormal, eyeDirection, 185.0, 2.35, 0.42, diffuseLight, specularLight );

					float distance = length(worldToEye);

					vec2 distortion = surfaceNormal.xz * ( 0.003 + 0.64 / max(distance,1.45) ) * distortionScale;
					vec3 reflectionSample = vec3( texture2D( mirrorSampler, mirrorCoord.xy / mirrorCoord.w + distortion ) );

					float theta = max( dot( eyeDirection, surfaceNormal ), 0.0 );
					float rf0 = 0.19;
					float reflectance = rf0 + ( 1.0 - rf0 ) * pow( ( 1.0 - theta ), 3.2 );
					vec3 scatter = max( 0.0, dot( surfaceNormal, eyeDirection ) ) * waterColor;
					vec3 albedo = mix( ( sunColor * diffuseLight * 0.3 + scatter ) * getShadowMask(), ( vec3(0.008,0.017,0.026) + reflectionSample * 1.06 + specularLight * 0.72 ), reflectance);
					vec3 outgoingLight = albedo;
					gl_FragColor = vec4( outgoingLight, alpha );

					#include <tonemapping_fragment>
					#include <colorspace_fragment>
					#include <fog_fragment>	
				}`},F=new gi({name:N.name,uniforms:eu.clone(N.uniforms),vertexShader:N.vertexShader,fragmentShader:N.fragmentShader,lights:!0,side:v,fog:p});F.uniforms.mirrorSampler.value=I.texture,F.uniforms.textureMatrix.value=C,F.uniforms.alpha.value=a,F.uniforms.time.value=l,F.uniforms.normalSampler.value=c,F.uniforms.sunColor.value=u,F.uniforms.waterColor.value=h,F.uniforms.sunDirection.value=d,F.uniforms.distortionScale.value=g,F.uniforms.eye.value=f,n.material=F,n.onBeforeRender=function(B,Y,O){if(_.setFromMatrixPosition(n.matrixWorld),y.setFromMatrixPosition(O.matrixWorld),M.extractRotation(n.matrixWorld),x.set(0,0,1),x.applyMatrix4(M),L.subVectors(_,y),L.dot(x)>0)return;L.reflect(x).negate(),L.add(_),M.extractRotation(O.matrixWorld),S.set(0,0,-1),S.applyMatrix4(M),S.add(y),E.subVectors(_,S),E.reflect(x).negate(),E.add(_),w.position.copy(L),w.up.set(0,1,0),w.up.applyMatrix4(M),w.up.reflect(x),w.lookAt(E),w.far=O.far,w.updateMatrixWorld(),w.projectionMatrix.copy(O.projectionMatrix),C.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),C.multiply(w.projectionMatrix),C.multiply(w.matrixWorldInverse),m.setFromNormalAndCoplanarPoint(x,_),m.applyMatrix4(w.matrixWorldInverse),T.set(m.normal.x,m.normal.y,m.normal.z,m.constant);const j=w.projectionMatrix;b.x=(Math.sign(T.x)+j.elements[8])/j.elements[0],b.y=(Math.sign(T.y)+j.elements[9])/j.elements[5],b.z=-1,b.w=(1+j.elements[10])/j.elements[14],T.multiplyScalar(2/T.dot(b)),j.elements[2]=T.x,j.elements[6]=T.y,j.elements[10]=T.z+1-o,j.elements[14]=T.w,f.setFromMatrixPosition(O.matrixWorld);const ue=B.getRenderTarget(),ie=B.xr.enabled,ae=B.shadowMap.autoUpdate;n.visible=!1,B.xr.enabled=!1,B.shadowMap.autoUpdate=!1,B.setRenderTarget(I),B.state.buffers.depth.setMask(!0),B.autoClear===!1&&B.clear(),B.render(Y,w),n.visible=!0,B.xr.enabled=ie,B.shadowMap.autoUpdate=ae,B.setRenderTarget(ue);const fe=O.viewport;fe!==void 0&&B.state.viewport(fe)}}}async function NS(){const i=document.getElementById("scene"),e=new CM({canvas:i,antialias:!0,powerPreference:"high-performance"}),t=gb(e);e.setSize(innerWidth,innerHeight),e.toneMapping=xf,e.toneMappingExposure=.85;const n=new kf;$1(n),n.fog=new zu("#c59c73",9e-4);const s=new tn(43,innerWidth/innerHeight,.1,2500);s.position.set(he.x,2.1,0);const r=new L0("#e5d3b7","#273829",2);n.add(r);const o=new rp("#ffd8a0",3.2);o.position.set(-170,65,420),n.add(o);const a=new A(-.32,.085,.94).normalize(),l=new J(new ft(1500,48,24),new gi({side:xn,depthWrite:!1,toneMapped:!1,uniforms:{sun:{value:a},horizon:{value:new Ie(.98,.59,.3)},zenith:{value:new Ie(.2,.37,.52)},cloudTint:{value:new Ie(.53,.43,.43)},nightAmount:{value:0},sunVisibility:{value:1}},vertexShader:"varying vec3 vDir;void main(){vDir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform vec3 sun;uniform vec3 horizon;uniform vec3 zenith;uniform vec3 cloudTint;uniform float nightAmount;uniform float sunVisibility;varying vec3 vDir;float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}void main(){vec3 d=normalize(vDir);float h=max(d.y,0.);vec3 col=mix(horizon,zenith,smoothstep(0.,.65,h));float glow=pow(max(dot(d,sun),0.),18.);col+=vec3(.35,.19,.06)*glow*sunVisibility;float disk=smoothstep(.99988,.99996,dot(d,sun));col=mix(col,vec3(1.,.95,.68),disk*sunVisibility);vec2 uv=d.xz/max(.08,d.y)*1.4;float cloud=noise(uv)*.6+noise(uv*2.7)*.25+noise(uv*6.)*.15;float mask=smoothstep(.50,.72,cloud)*smoothstep(.02,.12,h)*(1.-smoothstep(.5,.9,h));col=mix(col,cloudTint,mask*.65);vec2 stars=vec2(atan(d.z,d.x),asin(d.y))*vec2(640.,480.);float star=step(.998,hash(floor(stars)))*(1.-smoothstep(.06,.3,length(fract(stars)-.5)))*step(.1,h);col+=vec3(.8,.86,1.)*star*nightAmount;gl_FragColor=vec4(col,1.);}"}));n.add(l);const c=new ru(e),d=c.fromScene(l);n.environment=d.texture,c.dispose();const u=n.children.length,h=S1(n),f=new Ka;gt.forEach(([se,Z],ne)=>ne?f.lineTo(se,-Z):f.moveTo(se,-Z)),f.closePath();const g=G1(f),v=2,p=new Uint8Array([128,128,255,255,128,128,255,255,128,128,255,255,128,128,255,255]),m=new Do(p,v,v);m.wrapS=m.wrapT=pi,m.magFilter=ln,m.minFilter=ui,m.generateMipmaps=!0,m.needsUpdate=!0;const x=new DS(g,{textureWidth:512,textureHeight:512,waterNormals:m,sunDirection:new A(a.x,a.y,-a.z),sunColor:16767664,waterColor:0x15516a,distortionScale:.4,fog:!0});x.position.y=0,x.material.uniforms.size.value=1,X1(x),W1(x),n.add(x);const _=[];for(let se=0;se<gt.length;se++){const Z=gt[se],ne=gt[(se+1)%gt.length],W=ne[0]-Z[0],Le=ne[1]-Z[1],Ne=Math.hypot(W,Le);let nt=-Le/Ne,Ke=W/Ne;Bi((Z[0]+ne[0])/2+nt,(Z[1]+ne[1])/2+Ke)&&(nt=-nt,Ke=-Ke);const Gt=[Z[0],.025,Z[1]],kt=[ne[0],.025,ne[1]],Kt=[Z[0]+nt*4,.04,Z[1]+Ke*4],dn=[ne[0]+nt*4,.04,ne[1]+Ke*4];_.push(...Gt,...kt,...Kt,...kt,...dn,...Kt)}const y=new Je;y.setAttribute("position",new Ge(_,3)),y.setAttribute("uv",new Ge(_.flatMap((se,Z)=>Z%3===0?[se*.7,_[Z+2]*.7]:[]),2)),y.computeVertexNormals(),n.add(new J(y,h.bankMaterial));let M=349;function S(){return M=Math.imul(M,1664525)+1013904223>>>0,M/4294967296}const T=new ht;new Ie;const[L,E,b,C,w]=await Promise.all([v1(e),y1(e),h1(e),c1(e),Vb(e)]),I=M1(n,E,S,x),N=I.reeds,F=Va(8).filter(se=>se.z>18||Math.abs(se.x)>12),B=[...F,...F.filter((se,Z)=>Z%2===0).map(se=>({...se,forestRow:1}))],Y=E1(n,B,S,h.heightAt,L,b),O=Bb(n,h.heightAt),j=u1(n,C,S,h.heightAt),ue=xb(n,x,n.children.slice(u).filter(se=>se!==x)),ie=new Ve;n.add(ie),ie.visible=!1;for(const se of[0,IM]){const Z=[];for(const ne of Va(1))Z.push(new A(ne.x+ne.nx*se,.13,ne.z+ne.nz*se));Z.push(Z[0]),ie.add(new Qt(new Je().setFromPoints(Z),new sn({color:se?16725835:5701531,depthTest:!1})))}const ae=new Ve,stableHull=new Ve,ride=hullRide();ae.scale.setScalar(ls),n.add(ae,stableHull);let fe;try{fe=(await new J1().loadAsync("./models/boat.glb")).scene}catch(se){throw document.body.insertAdjacentHTML("beforeend",'<div class="fatal">Не удалось загрузить 3D-модель. Перезагрузите страницу.</div>'),se}const te=new je().set(0,-1,0,0,0,0,1,0,1,0,0,0,0,0,0,1);fe.applyMatrix4(te),ae.add(fe);const tip=tipFloors(ae),taps=deckTaps(i,ae,fe),xe=H1(fe),q=V1(n),K={};fe.traverse(se=>{se.isMesh&&(se.name.includes("Left_hopper")&&(K.left=se),se.name.includes("Right_hopper")&&(K.right=se),se.name.includes("Spinner")&&(K.spinner=se),se.material&&(se.material.roughness=.56,se.material.metalness=.08))});if(K.left)granularFood(K.left,false,1);if(K.right)granularFood(K.right,false,-1);const ve={};for(const[se,Z]of[["left",-.125],["right",.125]]){const ne=new Ve;ne.position.set(Z,.065,-.37);const W=new J(new en(.09,.012,.17),new we({color:"#17241a",roughness:.45}));W.position.z=.075,ne.add(W),ae.add(ne),ve[se]=ne}const Me=new J(new pt(.004,.006,.43,6),new we({color:"#151c1b"}));Me.position.set(-.15,.39,-.2),ae.add(Me);const Te=Ob(ae),We=K1(ae,x),$e=document.createElement("canvas");$e.width=512,$e.height=128;const U=$e.getContext("2d");U.fillStyle="#e8e9c1",U.font="italic bold 76px sans-serif",U.textAlign="center",U.textBaseline="middle",U.fillText("CamaraD",$e.width/2,$e.height/2);const ce=new J(new Mn(.32,.08),new At({map:new xi($e),transparent:!0,side:Bt}));ce.position.set(0,.16,-.495),ce.rotation.y=0,ce.name="centered-CamaraD-stern",ae.add(ce);const le=[];for(let se=0;se<4;se++){const Z=["#f5f5da","#ffc947","#8eff38","#d57bfa"][se],ne=new Ve,W=new J(new St(2.1,.07,6,40),new At({color:Z,transparent:!0,opacity:.8}));W.rotation.x=Math.PI/2,ne.add(W);const Le=document.createElement("canvas");Le.width=128,Le.height=160;const Ne=Le.getContext("2d");Ne.fillStyle=Z,Ne.beginPath(),Ne.arc(64,57,44,0,Math.PI*2),Ne.fill(),Ne.beginPath(),Ne.moveTo(36,80),Ne.lineTo(64,137),Ne.lineTo(92,80),Ne.fill(),Ne.fillStyle="#13271f",Ne.textAlign="center",Ne.font="bold 50px sans-serif",Ne.fillText(se||"H",64,74);const nt=new us(new Oi({map:new xi(Le),depthTest:!0}));nt.position.y=5,nt.scale.set(6,7.5,1),ne.add(nt),n.add(ne),le.push(ne)}const re=new x0({color:"#ffe0a0",dashSize:3,gapSize:2,transparent:!0,opacity:.8}),oe=new Qt(new Je,re);n.add(oe);const be=new Dn(new St(.55,.015,4,20,Math.PI),new At({color:"#d8e4d3",transparent:!0,opacity:.4,depthWrite:!1}),80);be.frustumCulled=!1,n.add(be);const ye=Ab(n,ae),Ee=Db(n,w.camp),tt=Ib(n,ae,w),He=a1(n,ae,w),D=B1(n),R=C1(n,ae),G=T1(n),Q=U1({sky:l,ambientLight:r,sunLight:o,water:x,scene:n,renderer:e});let de=null,ee=null,Fe=null;const Se=_b();let De=0,Oe=!1,me=null,Pe=null,Xe=null,Be=null;const Ae=document.createElement("dialog");Ae.id="sceneSettings",Ae.innerHTML='<form method="dialog"><h2>Настройки сцены</h2><label><input id="debugShore" type="checkbox"> Границы воды и берегового запаса</label><p>Зелёная — кромка воды.<br>Красная — запас до берега для корпуса. Столкновения с камышом учитывают отдельные заросли и свободные заводи.</p><label>Угол обзора <input id="cameraFov" type="range" min="30" max="75" value="43"></label><p>Выберите вид камеры в списке на экране. WASD — управление, пробел — остановка круиза.</p><button class="settingsFold" aria-label="Свернуть настройки">−</button></form>',document.body.append(Ae),document.getElementById("debugShore").onchange=se=>{Oe=se.target.checked,ie.visible=Oe};const ze=P1(i,s,document.getElementById("cameraFov")),k=L1(s,stableHull,ze);k.orbit.bind(i);window.addEventListener("resize",()=>{e.setSize(innerWidth,innerHeight),s.aspect=innerWidth/innerHeight,s.updateProjectionMatrix()}),Nb(x,[q.sprite,...le,oe]);const _e=kb({renderer:e,scene:n,root:ae,hideObjects:[q.sprite,...le,oe]});return window.sceneDiagnostics={graphicsQuality:t,seaView:ue,floatVisuals:ye,trollingVisuals:tt,fishingCamp:Ee,alternateBoats:Te,fishingSectors:O,fpvMonitor:_e,renderer:e,scene:n,camera:s,boatRoot:ae,model:fe,debugGroup:ie,water:x,reeds:N,markers:le,baitMeshes:K,lighting:We,locator:q,recoloredVertices:xe,zoomControls:ze,baitRelease:D,fishingVisuals:He,spinner:R,propellerWash:G,timeOfDay:Q,cameraViews:k,naturalTrees:Y,reedBeds:I,vegetationAtlas:L,reedTextures:E,shoreMeadow:j,terrain:h,get nearBank(){return ef(Math.hypot(ae.position.x-he.x,ae.position.z-he.z))}},function(Z,ne){const{boat:W,points:Le,bins:Ne,opened:nt,clock:Ke}=Z;if(Ae.open||document.getElementById("boatPreferences")?.open){ee||(ee={position:s.position.clone(),rotation:s.quaternion.clone(),fov:s.fov},Fe=ze.target),Fe!==ze.target&&(Fe=ze.target,ee.fov=Fe),s.position.copy(ee.position),s.quaternion.copy(ee.rotation),s.fov=ee.fov,s.updateProjectionMatrix(),de=Ke,e.render(n,s);return}ee=null,Xe!==he.x&&Be&&(Be(),Be=null),ue.update(!!Z.floatFishing?.active&&Z.floatFishing.rig?.mode==="sea");const Gt=l.material.uniforms.nightAmount.value;He.actor.portrait.material.color.setScalar(1-Gt*.6),He.helper.sprite.material.color.setScalar(1-Gt*.6),Ee.update(Gt),Y.update(Ke,Gt),I.update(Ke,Gt),j.update(Ke,Gt),Xe!==he.x&&(Xe=he.x,Be=Cb(n,he.x)),Q.update(de===null?0:Math.min(2,Math.max(0,Ke-de))),de=Ke,_e.update(W,Z.floatFishing?.active?"float":Z.fishing?.deployed.some(z=>z.phase==="caught")?"trophy":k.mode,Ke);const kt=k.mode==="shore",Kt=Z.fishing?.deployed.find(z=>z.phase==="caught")||(Z.trolling?.phase==="caught"?Z.trolling.landing||{homeX:he.x}:null),dn=Z.fishing?.deployed.find(z=>z.phase==="fighting");document.body.classList.toggle("fightView",!!(dn||Kt?.netCalled&&Kt.netStage!=="done"));const Fs=Kt?.netCalled&&Kt.netStage!=="done"?Kt:null,bn=dn||Fs;anglerView.begin(dn,Z.floatFishing,Kt);k.updateDistanceHint(Math.hypot(W.x-he.x,W.z-he.z),!bn&&!Kt&&!Z.floatFishing?.active),bn&&!me&&(Pe=bn.homeX??he.x,me=Fb(n,Pe)),!bn&&me&&(me(),me=null);const hs=kt&&!dn&&ze.target<60?ef(Math.hypot(Z.boat.x-he.x,Z.boat.z-he.z)):0;kt&&(s.position.x=he.x,s.position.z=ze.target>=60?10:0),kt&&(s.position.y=vt.damp(s.position.y,2.1+hs*2.8,3,ne));const fs=z=>[...document.querySelectorAll(z)].map(H=>H.getBoundingClientRect()),ps=document.getElementById("cameraView").getBoundingClientRect(),ms=k1(innerWidth,innerHeight,[...fs("#gpsPanel,.mission,.remoteExtras,#mainNav,#timeOfDay,#mobileBar"),...ps.top<innerHeight/2?[ps]:[]],[...fs("#premiumTelemetry,#cameraZoom,.bottom .pad"),...ps.top>=innerHeight/2?[ps]:[]]),Vo=Math.hypot(Z.boat.x-he.x,Z.boat.z,s.position.y),Go=z1(Vo,innerHeight,ms.boatPixels)*hs;ze.update(ne,k.mode==="drone"&&!bn&&!Kt&&!Z.floatFishing?.active?droneApproach(W,He.angler.position,s.aspect,ze.target):shoreAssist(kt&&!bn&&!Kt&&!Z.floatFishing?.active,Vo,s.aspect,ze.target,ne),Go),x.material.uniforms.time.value+=ne*.65,ae.scale.setScalar((W.length||.8)/wp),Te.update(W,Ne,nt),tip(Z.releaseEffects),fe.visible=W.model==="v5";for(const z of Object.values(ve))z.visible=W.model==="v5";fe.traverse(z=>{z.isMesh&&z.material?.color&&z.material.color.set(W.model==="chinese"?5592405:16777215)}),ce.visible=W.model!=="chinese";const kr=Z.trolling?.motion||{};ride(ae,stableHull,W,x.material.uniforms.time.value,ne,kr);for(const z of["left","right"]){const H=nt[z]||nt.single?Z.releaseEffects.findLast(Re=>Re.side===z||Re.side==="single"):null,pe=H?1-vt.smoothstep(H.age,.22,.74):1;if(K[z]){const Re=Ne[z].length>0||Z.bunkerCount===1&&Ne.single.length>0&&!nt.single;K[z].userData.refreshFeed(Ne[z]),K[z].visible=Re||!!(H&&pe>.01),K[z].scale.z=pe,K[z].position.z=.146*(1-pe)}ve[z].rotation.x=vt.damp(ve[z].rotation.x,nt[z]||nt.single?1.3:0,3,ne)}if(K.spinner){const z=Z.releaseEffects.findLast(pe=>pe.side==="spinner"),H=Ne.spinner.length?1:z?1-vt.smoothstep(z.age,0,3):0;K.spinner.visible=H>.01,K.spinner.scale.z=H,K.spinner.position.z=.21*(1-H)}R.update(Z.releaseEffects,W,ne);const Wo=Math.atan2(W.x-he.x,Math.max(1,W.z));De+=Math.atan2(Math.sin(Wo-De),Math.cos(Wo-De))*(1-Math.exp(-ne*1.35*Math.min(8,Math.max(1+hs*3,ze.magnification))));const oi=Z1(De);oi.x+=he.x;const hl=vt.smoothstep(ze.magnification,1.1,2.5),fl=Math.atan2(ae.position.y-s.position.y,Math.max(1,Math.hypot(W.x-he.x,W.z))),pl=s.position.y+Math.tan(fl)*120;oi.y=vt.lerp(oi.y,pl,hl);const P=Math.atan2(ae.position.y+.22-s.position.y,Math.max(1,Math.hypot(W.x-he.x,W.z))),V=tf(P,ms.centerY,innerHeight,s.fov);oi.y=vt.lerp(oi.y,s.position.y+Math.tan(V)*120,hs);kt?s.lookAt(oi.x,oi.y,oi.z):k.update(!!Z.trolling?.attached,ne,W.speed);if(kt&&ze.target>=60&&!dn&&s.lookAt(he.x,0,-7),bn&&!anglerView.eyes&&Ub(s,bn,innerWidth,innerHeight,document.getElementById(Z.trolling?.phase==="caught"&&!Z.fishing?.deployed.some(z=>z.phase==="caught")?"trollingResult":"fishingPanel").getBoundingClientRect(),Math.max(1,Math.tan(43*Math.PI/360)/Math.tan(ze.target*Math.PI/360))),He.actor.root.userData.firstPerson=anglerView.active?anglerView.eyes:Z.floatFishing?.active?Math.tan(43*Math.PI/360)/Math.tan(ze.target*Math.PI/360)>4.3:!!bn&&ze.target<10,document.body.classList.toggle("firstPersonFight",!!bn&&(anglerView.active?anglerView.eyes:ze.target<10)),kt&&_e.active&&matchMedia("(orientation:landscape) and (max-height:500px) and (pointer:coarse)").matches&&!dn){const z=Math.max(1,Math.hypot(W.x-he.x,W.z)),H=tf(Math.atan2(-s.position.y,z),innerHeight*.3,innerHeight,s.fov);s.lookAt(W.x,s.position.y+Math.tan(H)*z,-W.z)}if(Kt&&!Fs&&Rb(s,Kt.homeX??he.x,Jt(Kt.homeX??he.x),innerWidth,innerHeight,document.getElementById(Z.trolling?.phase==="caught"&&!Z.fishing?.deployed.some(z=>z.phase==="caught")?"trollingResult":"fishingPanel").getBoundingClientRect(),!!Kt.weighing),Z.floatFishing?.active&&!bn&&!Kt){const z=Mb(s,anglerView.active?(anglerView.eyes?5:1):Math.tan(43*Math.PI/360)/Math.tan(ze.target*Math.PI/360),innerWidth,innerHeight,Z.floatFishing.target,document.getElementById("floatPanel").getBoundingClientRect());He.actor.root.userData.firstPerson=z.firstPerson}if(We.update(Z.navBrightness*(W.model==="chinese"?.04:1),W.model==="chinese"?0:Z.headBrightness,s,innerHeight),We.headlamp.mount.visible=W.model!=="chinese",le.forEach((z,H)=>{z.visible=!Z.floatFishing?.active&&H>0&&!!Le[H],Le[H]&&z.position.set(Le[H].x,.08,Le[H].z)}),oe.visible=!!Z.autoTarget,Z.autoTarget){const z=oe.geometry;oe.geometry=new Je().setFromPoints([new A(W.x,.12,W.z),new A(Z.autoTarget.x,.12,Z.autoTarget.z)]),z.dispose(),oe.computeLineDistances()}let $=0;for(const z of Z.wake.slice(0,80))T.position.set(z.x,.03,z.z),T.rotation.set(-Math.PI/2,0,W.a),T.scale.setScalar(.6+z.age*1.1),T.updateMatrix(),be.setMatrixAt($++,T.matrix);be.count=$,be.instanceMatrix.needsUpdate=!0,He.actor.setCamera(s),He.update({...Z.fishing,bins:Z.bins,netLanding:Z.trolling?.landing,floatFishing:Z.floatFishing,autoPhase:Z.autoPhase,boat:Z.boat,manualActive:Z.manualActive},Ke),D.update(Z.releaseEffects),G.update(W,Ke,ne),tt.update(Z.trolling,W,Ke,He.helper),ye.update(Z.floatFishing,He.actor.lastPose?.hand||new A(he.x-3.3,1.2,2.5),Ke,s,innerHeight,Gt,He.actor.lastPose),Se.update(s,stableHull,innerWidth,innerHeight,ne,!bn&&!Kt&&!Z.floatFishing?.active&&["shore","drone","follow","top"].includes(k.mode)),q.update(W,s,innerHeight),kt||(q.sprite.visible=!1),(()=>{const lens=anglerView.camera(closeApproach(s,k.mode,stableHull,He.actor,bn||Kt||Z.floatFishing?.active),He.actor,Z,Ke);const surface=lakeLens.draw(e,n,lens,k,Z,Ke,ae);const playable=surface&&!bn&&!Kt&&!Z.floatFishing?.active&&!anglerView.active;k.orbit.allow(playable&&k.mode==="orbit");taps(playable?lens:null,k.mode)})(),_e.draw(Ke)}}const uc=.5,bu=3.6;function US(i,e){return Math.abs(i)>.45?.25:e*Math.max(.75,1-Math.abs(i)*.5)}function FS(i,e,t,n,s=uc){const r=Math.min(bu*(uc/s),Math.abs(e)/s);if(Math.abs(e)<.05)return 0;const o=Math.max(-r,Math.min(r,i*bu*(uc/s)))*Math.sign(e),a=t+(o-t)*Math.min(1,n*3.5);return Math.max(-r,Math.min(r,a))}const OS=.015;function BS(i,e,t,n=6){return i<2&&Math.abs(e)<.45?Math.min(t,Math.max(.004,i*.45/n)):t}function kS(i,e){return i<OS&&Math.abs(e)<.12}function zS({step:i,onLoad:e}){const t=[...i.querySelectorAll(".bait")],n=[...i.querySelectorAll(".hopper")],s=i.querySelector("#baitCarryStatus"),r=i.querySelector("#cancelBait"),o=document.createElement("div");o.className="baitScoop",o.hidden=!0,o.setAttribute("aria-hidden","true"),o.innerHTML=`<svg viewBox="0 0 160 110" focusable="false"><path d="M94 69 143 91Q155 96 150 105Q146 111 138 106L88 82Z" fill="#172e37" stroke="#a6b6ba" stroke-width="3"/><path d="M19 24Q53 6 96 32L108 67Q91 94 57 87L16 62Z" fill="#8faab2" stroke="#def0ed" stroke-width="3"/><path d="M19 24Q57 9 96 32L92 62Q56 80 20 53Z" fill="#334e54" stroke="#bdd3d2" stroke-width="2"/><g class="scoopGrains">${Array.from({length:24},(x,_)=>`<ellipse cx="${29+_%6*11+_%2*3}" cy="${31+Math.floor(_/6)*8}" rx="5.8" ry="4.5" transform="rotate(${_*31} ${29+_%6*11+_%2*3} ${31+Math.floor(_/6)*8})"/>`).join("")}</g><path d="M18 52Q54 77 93 61L107 67Q85 91 57 87L16 62Z" fill="#90a9af" stroke="#d9e6e4" stroke-width="2"/><path d="m34 67 32 12" stroke="#e6f0ed" stroke-width="3" stroke-linecap="round"/></svg><span class="scoopLabel"></span>`,document.body.appendChild(o);let a=null,l=null,c=0,d=0,u=!1;function h(x,_){const y=document.elementFromPoint(x,_)?.closest(".hopper");return n.includes(y)?y:null}function f(x){n.forEach(_=>_.classList.toggle("over",_===x))}function g(x,_){c=x,d=_,o.style.left=x+"px",o.style.top=_+"px",f(a?h(x,_):null)}function v(){a=null,l=null,o.hidden=!0,f(null),t.forEach(x=>{x.classList.remove("selected"),x.setAttribute("aria-pressed","false")}),r.hidden=!0,s.textContent="Возьмите прикормку и нажмите на бункер или перетащите её в него.",i.classList.remove("carryingBait")}function p(x,_,y){a=x,t.forEach(L=>{L.classList.toggle("selected",L===x),L.setAttribute("aria-pressed",String(L===x))});const M={Кукуруза:["#ffd54a","#af7611"],Горох:["#98bb4b","#4c7023"],Бойлы:["#c56a45","#783b28"],"Тигровый орех":["#d6b079","#866139"]},[S,T]=M[x.dataset.bait]||M.Кукуруза;o.style.setProperty("--grain",S),o.style.setProperty("--grain-edge",T),o.querySelector(".scoopLabel").textContent=x.dataset.bait+" · 1 кг",o.hidden=!1,r.hidden=!1,i.classList.add("carryingBait"),s.textContent=x.dataset.bait+" в совочке. Нажмите на бункер или вертушку, чтобы загрузить 1 кг.",g(_,y)}function m(x){if(!a||!x)return;const _=a.dataset.bait,y=x.dataset.side;e(y,_,a.dataset.icon)!==!1&&(v(),s.textContent="Загружено 1 кг: "+_+(y==="spinner"?" — в вертушку.":y==="left"?" — в левый бункер.":y==="right"?" — в правый бункер.":" — в бункер."))}return t.forEach(x=>{x.tabIndex=0,x.setAttribute("role","button"),x.setAttribute("aria-pressed","false"),x.addEventListener("pointerdown",_=>{_.button!==0||!_.isPrimary||(u=!1,p(x,_.clientX,_.clientY),l={id:_.pointerId,x:_.clientX,y:_.clientY,moved:!1,card:x},x.setPointerCapture(_.pointerId))}),x.addEventListener("click",_=>{if(_.detail===0){const y=x.getBoundingClientRect();p(x,y.right,y.top+y.height/2)}}),x.addEventListener("keydown",_=>{(_.key==="Enter"||_.key===" ")&&(_.preventDefault(),x.click())})}),document.addEventListener("pointerdown",()=>{u=!1},!0),document.addEventListener("pointermove",x=>{!a||i.hidden||l&&x.pointerId!==l.id||(l&&Math.hypot(x.clientX-l.x,x.clientY-l.y)>6&&(l.moved=!0),g(x.clientX,x.clientY))}),document.addEventListener("pointerup",x=>{if(!l||x.pointerId!==l.id)return;const _=l.moved;l=null,_&&(m(h(x.clientX,x.clientY)),u=!0)}),document.addEventListener("click",x=>{u&&x.detail>0&&(u=!1,x.preventDefault(),x.stopImmediatePropagation())},!0),document.addEventListener("pointercancel",()=>{l&&v()}),document.addEventListener("keydown",x=>{x.key==="Escape"&&a&&(x.preventDefault(),v())}),window.addEventListener("blur",v),window.addEventListener("resize",()=>{a&&g(c,d)}),i.addEventListener("scroll",()=>{a&&g(c,d)},!0),n.forEach(x=>{x.tabIndex=0,x.setAttribute("role","button"),x.setAttribute("aria-label","Загрузить "+(x.dataset.side==="spinner"?"вертушку":x.dataset.side==="left"?"левый бункер":x.dataset.side==="right"?"правый бункер":"бункер")),x.addEventListener("click",()=>m(x)),x.addEventListener("keydown",_=>{(_.key==="Enter"||_.key===" ")&&(_.preventDefault(),x.click())}),x.addEventListener("focus",()=>{if(a){const _=x.getBoundingClientRect();g(_.left+_.width/2,_.top+_.height/2)}})}),r.addEventListener("click",v),v(),{reset:v}}function HS({onConfirm:i,onBack:e}){let t=6;const n=document.createElement("section");n.id="sectorStep",n.hidden=!0,n.innerHTML='<h2>Выберите сектор</h2><p>12 участков на берегу рыбака. Крайние — ближе к камышу.</p><canvas id="sectorMap" role="img" aria-label="Карта водоёма: 12 секторов на нижнем берегу, слева направо"></canvas><div class="sectorChoices" role="group" aria-label="Сектора берега"></div><p id="sectorDescription" role="status"></p><div class="sectorActions"><button type="button" id="backSector">← Кораблик</button><button type="button" id="confirmSector">Далее · загрузка</button></div>',document.getElementById("baitStep").before(n);const s=n.querySelector("#sectorMap");function r(){const a=s.getBoundingClientRect();if(a.width<1||a.height<1)return;const l=Math.min(devicePixelRatio||1,2),c=a.width,d=a.height;s.width=Math.round(c*l),s.height=Math.round(d*l);const u=s.getContext("2d");u.scale(l,l),u.fillStyle="#102c25",u.fillRect(0,0,c,d);const h=(x,_)=>[18+(x+220)/495*(c-36),d-20-(_+35)/570*(d-40)];u.beginPath(),gt.forEach((x,_)=>{const[y,M]=h(...x);_?u.lineTo(y,M):u.moveTo(y,M)}),u.closePath();const f=u.createLinearGradient(0,0,0,d);f.addColorStop(0,"#1b4e68"),f.addColorStop(1,"#246b77"),u.fillStyle=f,u.fill(),u.strokeStyle="#bad38c",u.lineWidth=2,u.stroke();for(const x of[Qa,el])u.beginPath(),x.forEach((_,y)=>{const M=h(..._);y?u.lineTo(...M):u.moveTo(...M)}),u.strokeStyle="#809f50",u.lineWidth=5,u.stroke();const g=h(0,5)[1];for(const x of As){const _=h(x.left,5)[0],y=h(x.right,5)[0];u.fillStyle=x.id===t?"#ffd27a":"#365d43",u.fillRect(_+1,g+3,y-_-2,23),u.strokeStyle=x.id===t?"#fff1b9":"#91ab7c",u.lineWidth=1,u.strokeRect(_+1,g+3,y-_-2,23),u.fillStyle=x.id===t?"#16333e":"#eef0d5",u.font="bold "+(c<400?10:12)+"px Arial",u.textAlign="center",u.fillText(String(x.id),(_+y)/2,g+19)}for(const[x,_]of tl.slice(1).entries()){const[y,M]=h(_.x,_.z);u.fillStyle=["#ffbc4c","#a5e863","#c093e4"][x],u.beginPath(),u.arc(y,M,4,0,Math.PI*2),u.fill(),u.font="10px Arial",u.fillText("GPS "+(x+1),y,M-8)}const v=As[t-1],[p,m]=h(v.x,v.z);u.strokeStyle="#ffe1a0",u.lineWidth=2,u.beginPath(),u.moveTo(p,m+5),u.lineTo(p,m-12),u.stroke(),u.fillStyle="#fff6d0",u.beginPath(),u.arc(p,m-15,8,0,Math.PI*2),u.fill(),u.fillStyle="#173440",u.font="bold 10px Arial",u.fillText("H",p,m-12),u.textAlign="left",u.fillStyle="#c9dfcd",u.font="10px Arial",u.fillText("КАРТА ВОДОЁМА",12,16)}s.addEventListener("click",a=>{const l=s.getBoundingClientRect(),c=a.clientX-l.left,d=a.clientY-l.top,u=l.height-20-40/570*(l.height-40);if(d<u-24)return;const h=(c-18)/(l.width-36)*495-220;h>=-205&&h<=235&&o(Math.min(12,Math.floor((h+205)/(440/12))+1))}),new ResizeObserver(r).observe(s);for(const a of As){const l=document.createElement("button");l.type="button",l.dataset.sector=String(a.id),l.innerHTML="<b>"+a.id+"</b><small>"+pu(a.id)+"</small>",l.onclick=()=>o(a.id),n.querySelector(".sectorChoices").append(l)}function o(a){if(As.some(l=>l.id===Number(a))){t=Number(a);for(const l of n.querySelectorAll("[data-sector]"))l.setAttribute("aria-pressed",String(Number(l.dataset.sector)===t));document.getElementById("sectorDescription").textContent="Сектор "+t+" · "+pu(t)+" · "+(t<=2?"ближе к левому камышу":t>=11?"ближе к правому камышу":t<=5?"левая часть берега":t>=8?"правая часть берега":"центральная часть берега"),r()}}return document.getElementById("confirmSector").onclick=()=>i(t),document.getElementById("backSector").onclick=e,o(t),{element:n,select:o,refresh:r,get selected(){return t}}}function VS(i,{load:e,status:t}){i.draggable=!1,i.classList.add("draggableRig"),i.title="Перетащите снасть в бункер";let n=null;const s=document.createElement("div");s.className="rigDragGhost",s.hidden=!0,s.setAttribute("aria-hidden","true");const r=document.createElement("img");r.src=i.currentSrc||i.src,r.alt="",s.append(r),document.body.append(s);const o=()=>[...document.querySelectorAll("#baitStep .hopper")].filter(c=>c.dataset.side!=="spinner"&&c.getBoundingClientRect().width>0),a=c=>{const d=document.elementFromPoint(c.clientX,c.clientY)?.closest(".hopper");return o().includes(d)?d:null},l=()=>{n=null,s.hidden=!0,document.querySelectorAll(".rigDropTarget").forEach(c=>c.classList.remove("rigDropTarget")),i.classList.remove("rigDragging")};i.addEventListener("pointerdown",c=>{if(c.button!==0||!c.isPrimary)return;if(document.getElementById("baitStep").hidden){t("Перетаскивание доступно на экране загрузки кораблика. Здесь используйте кнопки бункеров.");return}document.dispatchEvent(new Event("camarad-rig-pick"));const d=i.parentElement.classList.contains("rigBaitPortrait")?i.parentElement.cloneNode(!0):i.cloneNode(!0);d.style.width="180px",s.replaceChildren(d),n={id:c.pointerId,x:c.clientX,y:c.clientY,moved:!1},i.setPointerCapture(c.pointerId),c.preventDefault()}),i.addEventListener("pointermove",c=>{if(!n||c.pointerId!==n.id||(Math.hypot(c.clientX-n.x,c.clientY-n.y)>5&&(n.moved=!0),!n.moved))return;s.hidden=!1,s.style.left=c.clientX+"px",s.style.top=c.clientY+"px",i.classList.add("rigDragging");const d=a(c);for(const u of o())u.classList.toggle("rigDropTarget",u===d)}),i.addEventListener("pointerup",c=>{if(!n||c.pointerId!==n.id)return;const d=n.moved?a(c):null;d?e(d.dataset.side):n.moved&&t("Снасть не загружена. Отпустите её над бункером."),l()});for(const c of["pointercancel","lostpointercapture"])i.addEventListener(c,l);return window.addEventListener("blur",l),window.addEventListener("keydown",c=>{c.key==="Escape"&&l()}),{cancel:l}}function GS({engine:i,getCount:e,canLoad:t,onChange:n,render:s}){let r="Бойл";try{const u=localStorage.getItem("camarad-rig-bait");mo.includes(u)&&(r=u)}catch{}const o=document.createElement("aside");o.id="quickRigPopup",o.hidden=!0,o.setAttribute("aria-label","Быстрая загрузка снасти"),document.body.append(o);const a=[];function l(u,h=!1){const f=document.createElement("section");f.className="quickRig",f.innerHTML="<header><h3>Карповая снасть</h3>"+(h?'<button class="quickRigClose" aria-label="Свернуть загрузку снасти">−</button>':"")+'</header><div class="rigBaitPortrait" role="img"><img src="./textures/carp-rig-baits.png" alt="Карповая снасть с волосяным монтажом"></div><div class="quickRigBaits" role="group" aria-label="Насадка"></div><div class="quickRigActions"></div><p class="quickRigStatus" role="status">Последняя насадка сохранена</p>',u.append(f);const g={section:f,status:f.querySelector(".quickRigStatus")};a.push(g),VS(f.querySelector("img"),{status:v=>a.forEach(p=>p.status.textContent=v),load:v=>{if(!t()||!(e()===1?["single"]:["left","right"]).includes(v)){g.status.textContent="В этот бункер сейчас нельзя загрузить снасть";return}if(i.loaded[v]?.bait===r){g.status.textContent="Снасть уже лежит в этом бункере";return}const p=i.loaded[v];i.loaded[v]=null,i.load(v,r)?(n(v),a.forEach(m=>m.status.textContent=(v==="left"?"Левый бункер":v==="right"?"Правый бункер":"Бункер")+" · "+r+" · снасть загружена"),s()):i.loaded[v]=p}});for(const v of mo){const p=document.createElement("button");p.type="button",p.textContent=v,p.dataset.rigBait=v,p.onclick=()=>{r=v;try{localStorage.setItem("camarad-rig-bait",r)}catch{}c()},f.querySelector(".quickRigBaits").append(p)}return f.querySelector(".quickRigClose")?.addEventListener("click",()=>o.hidden=!0),g}l(document.querySelector("#baitStep .loadLeft")),l(o,!0);function c(){const u=e();for(const h of a){const f=r==="Кукуруза"?1:r==="Горох"?2:0,g=h.section.querySelector(".rigBaitPortrait"),v=g.querySelector("img");g.dataset.bait=r,g.setAttribute("aria-label","Карповая снасть: "+(f?r+" — жёлтый пенопласт — "+r:"бойл")+" на волосе, крючок с кольцом, шестигранное грузило 90 г, наклонённое вниз-влево на 30 градусов"),v.style.top="50%",v.style.transform="translateY(-"+[22,53.4,84.1][f]+"%)",v.alt=g.getAttribute("aria-label"),h.section.querySelectorAll("[data-rig-bait]").forEach(x=>x.setAttribute("aria-pressed",String(x.dataset.rigBait===r)));const p=h.section.querySelector(".quickRigActions"),m=u===1?["single"]:["left","right"];for(const x of p.querySelectorAll("button"))m.includes(x.dataset.rigLoad)||x.remove();for(const x of m){let _=p.querySelector(`[data-rig-load="${x}"]`);_||(_=document.createElement("button"),_.type="button",_.dataset.rigLoad=x,p.append(_),_.onclick=()=>{if(!t())return;i.loaded[x]?.bait===r?(i.loaded[x]=null,n(),a.forEach(S=>S.status.textContent="Снасть убрана")):i.load(x,r)&&(n(x),a.forEach(S=>S.status.textContent=(x==="left"?"Левый бункер":x==="right"?"Правый бункер":"Бункер")+" · "+r+" · снасть загружена")),s()});const y=i.loaded[x];_.disabled=!u||!t(),_.classList.toggle("rigReady",!!y),_.textContent=y?(y.bait===r?"Убрать":"Заменить")+(x==="left"?" слева":x==="right"?" справа":" снасть"):x==="single"?"В бункер":x==="left"?"В левый бункер":"В правый бункер"}}}function d(){o.hidden=!o.hidden,c()}return o.addEventListener("keydown",u=>{u.key==="Escape"&&(o.hidden=!0)}),c(),{open:d,update:c,popup:o}}function WS({getBoat:i,getBins:e,getCount:t,canLoad:n,onChange:s,onHook:r,onNet:o=()=>{}}){const badgeStyle=document.createElement("style");badgeStyle.textContent=`#baitStep .hopper:has(.rigBadge){container-type:size;isolation:isolate}
#baitStep .hopper:has(.rigBadge)>b{position:absolute!important;inset:2% 0 auto!important;text-align:center;line-height:1!important;font-size:clamp(7px,10cqw,11px)!important;z-index:7}
#baitStep .hopper .rigBadge{position:absolute!important;inset:24% 2% 20%!important;padding:0!important;border:0!important;background:radial-gradient(ellipse,#041517eb,#04151777 77%,transparent)!important;z-index:6!important}
#baitStep .hopper .rigBadge svg{display:block!important;width:100%!important;height:100%!important;max-height:none!important;filter:drop-shadow(0 1px 1px #000)}
#baitStep .hopper:has(.rigBadge) .contents{display:none!important}
#baitStep .hopper .rigBadge::after{content:attr(data-caption);position:absolute;top:102%;left:-2%;right:-2%;background:#06372e;color:#a6ffd9;font:700 clamp(7px,11cqw,12px)/1.3 system-ui;text-align:center;border-radius:4px;white-space:nowrap}
#baitStep .hopper:has(.rigBadge){outline:2px solid #74d8aa;outline-offset:-3px}
#baitStep .hopper .rigBadge{background:transparent!important;inset:23% 4% 21%!important}
#baitStep .hopper .rigBadge svg{filter:drop-shadow(0 1px 1px black) drop-shadow(0 0 1px black)}
#baitStep .hopper .rigBadge::after{top:105%;font-size:clamp(7px,12cqw,14px);background:#042c26;color:#ecffdf}
#baitStep .foodLayer{inset:24% 6% 20%!important;opacity:1!important;filter:none!important;pointer-events:none;overflow:hidden}
#baitStep .foodLayer .foodDot{position:absolute!important;width:14%!important;height:auto!important;aspect-ratio:1;border-radius:50%;opacity:1!important;box-shadow:inset -1px -1px 2px #0005,0 1px 2px #0009;filter:saturate(1.3) brightness(1.18)}
#baitStep .hopper:has(.foodDot):not(:has(.rigBadge)) .contents{position:absolute!important;inset:auto 5% 5%!important;color:#fff4ab;background:#102123ed;border-radius:4px;text-align:center;font-weight:700}
@media(prefers-reduced-motion:no-preference){#baitStep .foodDot.fresh{animation:grainIn .34s ease-out both}}
@keyframes grainIn{from{transform:translateY(-180%);opacity:.2}to{transform:none;opacity:1}}
`;document.head.append(badgeStyle);const a=new o1;let l="",c=null,d=null;const u=document.createElement("button");u.id="navRig",u.textContent="♧ Карповая снасть",document.getElementById("mainNav").append(u);const h=document.createElement("button");h.id="loadCarpRig",h.type="button",h.innerHTML='<svg viewBox="0 0 48 56" aria-hidden="true"><path d="M10 5Q20 2 19 18" fill="none" stroke="#61716b" stroke-width="2"/><path d="M17 11Q30 18 26 29Q18 36 12 27Q10 18 17 11" fill="#668085" stroke="#e3eadb"/><path d="M26 22Q37 25 33 37Q31 45 24 40L27 33" fill="none" stroke="#384d4e" stroke-width="3"/><path d="M27 41Q34 53 41 44" fill="none" stroke="#78856a"/><circle cx="41" cy="40" r="5" fill="#bf792c" stroke="#ffe6a0"/></svg><span><b>Карповая снасть</b><small>Крючок · волос · грузило</small></span>',h.setAttribute("aria-label","Загрузить карповую снасть");const f=document.createElement("div");f.className="baitSectionTitle",f.textContent="Прикормка",document.querySelector("#baitStep .loadLeft").prepend(f),document.querySelector("#baitStep .loadLeft").append(h);const g=document.createElement("dialog");g.id="carpRigDialog",g.innerHTML=`<form method="dialog"><header><h2>Карповая снасть</h2><button aria-label="Свернуть">−</button></header></form>
 <svg viewBox="0 0 360 180" role="img" aria-label="Грузило, поводок, крючок и волос с бойлом"><path d="M18 45Q65 20 112 48" fill="none" stroke="#c0d0b4" stroke-width="2"/><path d="M113 32Q139 37 148 58Q133 88 113 68Q97 52 113 32" fill="#8b9698" stroke="#cdd9d2" stroke-width="2"/><path d="M145 59Q211 20 258 70L276 94" fill="none" stroke="#b1b897" stroke-width="2"/><path d="M276 94L296 122Q310 147 286 152Q267 151 274 134L279 130" fill="none" stroke="#e5ded0" stroke-width="4"/><path d="M282 145Q291 171 318 146" fill="none" stroke="#d4c7a5"/><circle id="rigBaitDrawing" cx="327" cy="139" r="13" fill="#d6a43d" stroke="#ffe39a"/><g fill="#d6e7df" font-size="12" font-family="Arial"><text x="70" y="110">Грузило · 100 г</text><text x="171" y="32">Поводок</text><text x="232" y="103">Крючок</text><text x="285" y="177">Волос</text><text id="rigBaitCaption" x="307" y="115">Бойл</text></g></svg>
 <label>Насадка на волосе <select id="rigBait"><option>Бойл</option><option>Кукуруза</option><option>Горох</option></select></label>
 <div id="rigLoadActions"></div><p id="rigStatus" role="status"></p><div id="rigInventory"></div><p id="rigCatchLog"></p>`,document.body.append(g);const v=document.createElement("button");v.id="fishingBadge",v.type="button",v.setAttribute("aria-controls","fishingPanel"),v.setAttribute("aria-expanded","false"),v.hidden=!0,document.body.append(v);const p=document.createElement("section");p.id="fishingPanel",p.hidden=!0,p.setAttribute("aria-label","Рыбалка"),p.innerHTML='<header><b id="fishingTitle"></b><button id="minimizeFishing" aria-label="Свернуть рыбалку">−</button></header><div id="fishingStatus" role="status"></div><div id="fightMeters"><span>Леска <b id="fishDistance"></b></span><span>Утомление <b id="fishFatigue"></b></span></div><label id="tensionLabel">Натяжение <strong id="fishTension"></strong><meter id="tensionMeter" min="0" max="120" low="20" high="90" optimum="55" value="40"></meter></label><div class="fightActions"><button id="hookFish">Подсечь!</button><button id="reelFish">Удерживать · тянуть</button><button id="ackFish">Продолжить</button></div><label id="dragLabel">Фрикцион <input id="fishDrag" type="range" min="10" max="85" value="50"></label>',document.body.append(p);const m=(w,I)=>document.getElementById(w).textContent=I;function x(){try{if(!c){const w=window.AudioContext||window.webkitAudioContext;w&&(c=new w)}c?.resume()}catch{}}let _=0;const y=document.createElement("output");y.id="bitePager",y.hidden=!0,document.body.append(y);function M(){try{if(c?.state==="running")for(let w=0;w<3;w++){const I=c.createOscillator(),N=c.createGain(),F=c.currentTime+w*.22;I.frequency.value=1300,N.gain.value=.035,I.connect(N),N.connect(c.destination),I.start(F),I.stop(F+.1)}}catch{}}function S(){x();const w=document.getElementById("rigLoadActions");w.replaceChildren();const I=t();for(const N of I===1?["single"]:["left","right"]){const F=document.createElement("button");F.type="button",F.textContent=N==="single"?"В бункер":N==="left"?"В левый бункер":"В правый бункер",a.loaded[N]&&(F.textContent=N==="single"?"Убрать снасть":N==="left"?"Убрать из левого":"Убрать из правого"),F.disabled=!I||!n(),F.onclick=()=>{if(n()){if(a.loaded[N]){a.loaded[N]=null,s(),C(),m("rigStatus","Снасть убрана."),T();return}a.load(N,document.getElementById("rigBait").value)&&(s(N),C(),m("rigStatus","Снасть загружена. Отправляйтесь на точку и откройте выбранный бункер."),T())}},w.append(F)}I&&n()?a.hasLoaded()||m("rigStatus","Выберите бункер для перевозки снасти."):m("rigStatus","Сначала выберите кораблик."),m("rigInventory",Object.entries(a.loaded).filter(([,N])=>N).map(([N,F])=>(N==="single"?"Бункер":N==="left"?"Левый":"Правый")+": "+F.bait+" · грузило 100 г").join(" / ")+(a.deployed.length?" · На точке: "+a.deployed.length:"")),m("rigCatchLog",a.catches.length?"Улов: "+a.catches.slice(0,3).map(N=>Li.find(F=>F.id===N.fish).name+" · "+N.weight.toFixed(1)+" кг").join("; "):""),g.open||g.showModal()}function T(){S()}document.getElementById("rigBait").onchange=w=>{document.getElementById("rigBaitCaption").textContent=w.target.value,document.getElementById("rigBaitDrawing").setAttribute("fill",w.target.value==="Горох"?"#8ead3c":w.target.value==="Кукуруза"?"#f3d04b":"#d6a43d")},u.onclick=S,h.onclick=S,v.onclick=()=>{p.hidden=!1,C(),document.getElementById(a.active?.phase==="biting"?"hookFish":a.active?.phase==="fighting"?"reelFish":"minimizeFishing").focus()},document.getElementById("minimizeFishing").onclick=()=>{a.reeling=!1,p.hidden=!0,C(),v.focus()};const L=bp(p,()=>a.active,()=>{a.acknowledge(),p.hidden=!0,s(),C()}),E=document.createElement("button");E.id="callNet",E.textContent="Подсак! Позвать напарника",p.append(E),E.onclick=()=>{const w=a.active;w&&["fighting","caught"].includes(w.phase)&&(o(w),C())},document.getElementById("hookFish").onclick=()=>{a.hook()&&(r(),C())},document.getElementById("ackFish").onclick=()=>{a.acknowledge(),p.hidden=!0,s(),C()};const b=document.getElementById("reelFish");
 let shownFight=null,lossNotice=null,lossTimer;
 function resumeFight(){
  const rig=a.active;
  if(rig?.phase!=="fighting"||document.hidden)return;
  shownFight=rig;
  p.hidden=false;b.hidden=false;
  v.setAttribute("aria-expanded","true");
  document.body.classList.remove("deckBiting");
  requestAnimationFrame(()=>{
   if(a.active!==rig||rig.phase!=="fighting"||p.hidden)return;
   const box=p.getBoundingClientRect(),button=b.getBoundingClientRect();
   if(button.bottom>box.bottom||button.top<box.top)p.scrollTop+=button.top-box.top-box.height*.45;
  })
 }
 document.addEventListener("visibilitychange",resumeFight);
 for(const event of ["focus","pageshow"])window.addEventListener(event,resumeFight);
 document.addEventListener("click",event=>{if(event.target.closest?.("#reelView button"))resumeFight()});
 b.addEventListener("pointerdown",w=>{w.preventDefault(),a.reeling=!0,b.setPointerCapture(w.pointerId)});for(const w of["pointerup","pointercancel","lostpointercapture"])b.addEventListener(w,()=>a.reeling=!1);b.addEventListener("keydown",w=>{(w.key===" "||w.key==="Enter")&&(w.preventDefault(),w.stopPropagation(),a.reeling=!0)}),b.addEventListener("keyup",()=>a.reeling=!1),window.addEventListener("blur",()=>a.reeling=!1),document.getElementById("fishDrag").oninput=w=>a.drag=Number(w.target.value),p.addEventListener("keydown",w=>w.stopPropagation()),g.addEventListener("keydown",w=>w.stopPropagation());function C(){L.update();const w=a.active?.phase==="biting";y.hidden=!w,w&&(y.textContent="🔔 Пейджер · удилище "+((a.active.rodSlot??0)+1),performance.now()>_&&(_=performance.now()+1500,M())),d?.update();for(const j of["left","right","single"]){const ue=document.getElementById(j+"Hopper");let ie=ue?.querySelector(".rigBadge");a.loaded[j]?(ie||(ie=document.createElement("div"),ie.className="rigBadge",ie.innerHTML='<svg viewBox="0 0 140 90" role="img"><path d="M21 1Q29 3 35 15" fill="none" stroke="#fff4ba" stroke-width="3"/><path d="M35 13Q51 31 47 45Q35 57 23 45Q19 31 35 13" fill="#95b5bd" stroke="#edf4ef" stroke-width="2"/><path d="M35 14C71 -6 99 30 74 47S44 80 74 81Q92 82 101 48" fill="none" stroke="#ffe799" stroke-width="3.5"/><path d="M100 44L111 60Q121 77 105 78Q91 78 96 66L100 62" fill="none" stroke="#fff" stroke-width="5"/><path d="M102 75Q115 88 127 72" fill="none" stroke="#e1d2aa" stroke-width="1.5"/><circle class="rigBaitIcon" cx="126" cy="65" r="8" fill="#dca63c" stroke="#ffe9a7"/><path d="M36 23L34 36" stroke="#cddbd9" stroke-width="2"/></svg>',ue.append(ie)),ie.dataset.caption=e()[j].length?e()[j].length+" кг + снасть":"Снасть",ie.querySelector("circle").setAttribute("fill",a.loaded[j].bait==="Кукуруза"?"#ffe05c":a.loaded[j].bait==="Горох"?"#a8eb73":"#ff8b38"),ie.setAttribute("aria-label","Карповая снасть: грузило, поводок, крючок, волос и "+a.loaded[j].bait),ie.title=ie.getAttribute("aria-label"),ie.querySelector("svg").setAttribute("aria-label",ie.title),ie.querySelector(".rigBaitIcon").setAttribute("fill",a.loaded[j].bait==="Горох"?"#91bd4e":a.loaded[j].bait==="Кукуруза"?"#ffe05a":"#dca63c")):ie?.remove();const ae=document.getElementById(j+"Contents");ae&&!e()[j].length&&(ae.textContent=a.loaded[j]?"Снасть":"Пустой")}const I=a.active,N=a.deployed.filter(j=>j.phase==="waiting").length;
 const lost=I?.phase==="lost"?I:null;
 if(lossNotice!==lost){
  clearTimeout(lossTimer);lossNotice=lost;
  if(lost)lossTimer=setTimeout(()=>{
   if(a.active===lost&&lost.phase==="lost")document.getElementById("ackFish").click()
  },5000)
 }
 if(I?.phase!=="fighting")shownFight=null;
 else if(shownFight!==I)resumeFight();
 if(v.hidden=!I&&!N,v.classList.toggle("bite",I?.phase==="biting"),v.textContent=I?.phase==="biting"?"🔔 Поклёвка · подсечь":I?.phase==="fighting"?"Рыба на крючке":I?.phase==="caught"?"Трофей пойман":I?.phase==="lost"?"Рыба ушла":`Снасть на точке · ${N}`,!I){v.setAttribute("aria-expanded","false"),E.hidden=!0,document.body.classList.remove("trophyShow"),p.hidden=!0,l="";return}I.phase!==l&&(I.phase==="biting"&&(p.hidden=!1,M()),["caught","lost"].includes(I.phase)&&(p.hidden=!1),I.phase==="caught"&&document.getElementById("closeMobileGPS").click(),l=I.phase),document.body.classList.toggle("trophyShow",I.phase==="caught"),p.classList.toggle("trophy",I.phase==="caught"),p.classList.toggle("netLanding",I.phase==="caught"&&I.netStage!=="done"),I.phase==="caught"&&!I.netCalled&&o(I),E.hidden=I.phase!=="fighting"&&!(I.phase==="caught"&&I.netStage!=="done"),E.disabled=!1,E.textContent=I.netCalled?["walking","waiting"].includes(I.netStage)?"Подсак! · ждём напарника":"Подсак! · позвать ещё раз":"Подсак! Позвать напарника",document.getElementById("ackFish").disabled=I.phase==="caught"&&I.netStage!=="done";const F=I.phase==="fighting",B=I.phase==="biting",Y=["caught","lost"].includes(I.phase),O=Li.find(j=>j.id===I.fish);m("fishingTitle",B?"Поклёвка!":F?"Вываживание":I.phase==="caught"?`${O.name} · ${I.weight.toFixed(1)} кг`:"Рыба ушла"),m("fishingStatus",B?`Подсеките · ${Math.ceil(I.biteLeft)} с`:F?I.tension>88?"Рывок — отпустите катушку.":I.distance<=2&&I.stamina>=.45?"Утомляйте рыбу, сохраняя натяжение.":"Тяните между рывками.":I.phase==="caught"?I.netStage==="done"?"Рыба в карповой люльке. Можно загрузить новую снасть.":"Напарник берёт рыбу подсаком и переносит в люльку.":I.reason);for(const j of["fightMeters","tensionLabel","dragLabel"])document.getElementById(j).hidden=!F;document.getElementById("hookFish").hidden=!B,b.hidden=!F,document.getElementById("ackFish").hidden=!Y,v.setAttribute("aria-expanded",String(!p.hidden)),p.hidden&&F&&(v.textContent="↗ Вываживание · развернуть"),F&&(m("fishDistance",Math.ceil(I.distance)+" м"),m("fishFatigue",Math.round((1-I.stamina)*100)+"%"),m("fishTension",Math.round(I.tension)+"%"),document.getElementById("tensionMeter").value=I.tension,b.classList.toggle("held",a.reeling))}return h.hidden=!0,d=GS({engine:a,getCount:t,canLoad:n,onChange:s,render:C}),u.onclick=d.open,C(),{engine:a,openRig:d.open,render:C,hasLoaded:()=>a.hasLoaded(),tick(w){a.tick(w),C()},deploy(w,I){const N=a.deploy(w,I);return N&&s(),C(),N},reset(){a.reset(),p.hidden=!0,C()},resetLoaded(){a.loaded={left:null,right:null,single:null},C()},snapshot:()=>a.snapshot(),restore(w){shownFight=null;a.restore(w),document.getElementById("fishDrag").value=a.drag,C()},get sceneState(){return{loaded:a.loaded,deployed:a.deployed,drag:a.drag,reeling:a.reeling}}}}function qS(i,e){const t=document.createElement("dialog");t.id="fishingResults",t.innerHTML='<header><h2>Результаты рыбалки</h2><button aria-label="Свернуть результаты">−</button></header><div class="catchStats"></div><div class="catchGallery"></div><footer><button id="shareResults">↗ Поделиться результатами</button></footer>',document.body.append(t),t.querySelector("header button").onclick=()=>t.close(),t.querySelector("#shareResults").onclick=e;function n(){const s=i(),r=s.filter(hr),o=r.filter(u=>u.weighed!==!1),a=o.reduce((u,h)=>u+Math.round(h.weight*1e3),0)/1e3,l=Math.max(0,...o.map(u=>u.weight)),c=t.querySelector(".catchStats");c.replaceChildren();for(const[u,h]of[["Поймано",String(r.length)],["Вес взвешенных",o.length?fr(a):"—"],["Крупнейшая",l?fr(l):"—"]]){const f=document.createElement("div"),g=document.createElement("span"),v=document.createElement("b");g.textContent=u,v.textContent=h,f.append(g,v),c.append(f)}const d=t.querySelector(".catchGallery");if(d.replaceChildren(),!s.length){const u=document.createElement("p");u.textContent="Улова пока нет. Завезите снасть или попробуйте поплавочную рыбалку.",d.append(u)}for(const u of s){const h=document.createElement("article"),f=document.createElement("div"),g=document.createElement("h3"),v=document.createElement("strong");if(g.textContent=Li.find(p=>p.id===u.fish)?.name||Jn(u.fish)?.name||u.fish,f.className="catchPortrait",ld(f,u.fish,g.textContent),v.textContent=u.weighed===!1?"Не взвешена":fr(u.weight),!hr(u)){const p=document.createElement("small");p.textContent=u.fish==="tin"?"Находка":"Отпущен в водоём",h.append(p)}if(h.append(f,g,v),hr(u)&&u.weighed!==!1&&u.weight===l){h.className="bestCatch";const p=document.createElement("small");p.textContent="★ Трофей этой рыбалки",h.append(p)}d.append(h)}t.open||t.showModal()}return{dialog:t,open:n}}const XS={...Object.fromEntries(od.map(i=>[i.id,i.name])),carp:"Карп",mirror:"Зеркальный карп",sazan:"Сазан",amur:"Белый амур",catfish:"Сом",pike:"Щука"};function YS(i){if(!i||typeof i.id!="string"||!/^[a-zA-Z0-9-]{1,80}$/.test(i.id)||!Array.isArray(i.catches)||i.catches.length>100)throw Error("Некорректная сессия");const e=i.catches.map(t=>{const n=Number(t.weight);if(!XS[t.fish]||!Number.isFinite(n)||n<=0||n>300)throw Error("Некорректный улов");return{fish:t.fish,weight:Math.round(n*1e3)/1e3}});return{id:i.id,catches:e}}function jS(i){const e=JSON.stringify(YS(i));return btoa(String.fromCharCode(...new TextEncoder().encode(e))).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"")}function KS(i,e){if(!i)return"";const t=new URL(i);if(t.protocol!=="https:"&&t.hostname!=="localhost")throw Error("Нужен HTTPS адрес результатов");return t.search="",t.hash="",t.searchParams.set("s",jS(e)),t.href}const Dp={},$S=Dp?.VITE_OFFICIAL_SITE_URL||"https://camarad.ru/game/",ZS=Dp?.VITE_RESULTS_URL||"";function JS(i){const e=i.filter(hr),t=e.filter(n=>n.weighed!==!1);return i.length?`Моя рыбалка в CamaraD:
`+i.map(n=>(Li.find(s=>s.id===n.fish)?.name||Jn(n.fish)?.name||n.fish)+" — "+(n.weighed===!1?"не взвешена":fr(n.weight))+(hr(n)?"":" · находка")).join(`
`)+`
Всего: `+e.length+" рыб · "+fr(t.reduce((n,s)=>n+Math.round(s.weight*1e3),0)/1e3)+(e.some(n=>n.weighed===!1)?" (только взвешенные)":""):"Моя рыбалка в CamaraD — пока без улова. Присоединяйтесь!"}function QS(i){const e=globalThis.crypto?.randomUUID?.()||"session-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2),t=document.createElement("dialog");t.id="shareDialog",t.innerHTML='<header><h2>Поделиться</h2><button aria-label="Свернуть">−</button></header><textarea readonly aria-label="Текст для отправки"></textarea><button id="copyShare">Скопировать</button><button id="saveShare">Сохранить текст</button><p role="status"></p>',document.body.append(t),t.querySelector("header button").onclick=()=>t.close();let n="";const s=async()=>{try{await navigator.clipboard.writeText(n),t.querySelector("p").textContent="Скопировано"}catch{const l=t.querySelector("textarea");l.focus(),l.select(),t.querySelector("p").textContent="Выделено — скопируйте текст через меню устройства."}};t.querySelector("#copyShare").onclick=s,t.querySelector("#saveShare").onclick=()=>{const l=document.createElement("a");l.href=URL.createObjectURL(new Blob([n],{type:"text/plain;charset=utf-8"})),l.download="CamaraD-рыбалка.txt",l.click(),setTimeout(()=>URL.revokeObjectURL(l.href),1e3)};async function r(l){const c=l?i():[];let d="";try{d=l?KS(ZS,{id:e,catches:c.filter(u=>u.weighed!==!1)}):$S}catch{}if(n=(l?JS(c):"CamaraD — симулятор прикормочного кораблика и карповой рыбалки")+(d?`
`+d:""),window.AndroidShare?.share){window.AndroidShare.share(n);return}if(navigator.share)try{await navigator.share({title:"CamaraD",text:n});return}catch(u){if(u.name==="AbortError")return}t.querySelector("textarea").value=n,t.querySelector("p").textContent=d?"Выберите, как передать текст.":"Публичный адрес ещё не настроен. Можно отправить результаты текстом.",t.showModal()}const o=qS(i,()=>r(!0));for(const[l,c,d]of[["shareGame","↗ Поделиться игрой",!1],["shareCatch","↗ Результаты рыбалки",!0]]){const u=document.createElement("button");u.id=l,u.textContent=c,u.onclick=()=>d?o.open():r(!1),document.getElementById("mainNav").append(u)}const a=document.createElement("button");return a.id="shareTrophy",a.textContent="Улов и результаты",a.onclick=o.open,document.getElementById("fishingPanel").append(a),{share:r,results:o}}function ew(i){return i<.53?{category:"small",label:"Мелкая",radius:6,height:3,tail:5}:i<.77?{category:"medium",label:"Средняя",radius:10,height:5,tail:7}:{category:"large",label:"Крупная",radius:15,height:7,tail:9}}class tw{constructor(e=5){this.rearmSeconds=e,this.seen=new Map}update(e,t){const n=[];for(const s of e){const r=this.seen.get(s.id);(r===void 0||t-r>=this.rearmSeconds)&&n.push(s),this.seen.set(s.id,t)}for(const[s,r]of this.seen)t-r>=this.rearmSeconds&&this.seen.delete(s);return n}}function nw(i,e,t,n){const s=ew(n);i.save(),i.translate(e,t),i.fillStyle="#fff195",i.strokeStyle="#082b4a",i.lineWidth=1.5,i.beginPath(),i.ellipse(0,0,s.radius,s.height,0,0,Math.PI*2),i.fill(),i.stroke(),i.beginPath(),i.moveTo(-s.radius+1,0),i.lineTo(-s.radius-s.tail,-s.height),i.lineTo(-s.radius-s.tail,s.height),i.closePath(),i.fill(),i.stroke(),i.fillStyle="#082b4a",i.beginPath(),i.arc(s.radius*.55,-s.height*.15,1.2,0,Math.PI*2),i.fill(),i.restore()}function iw(){let i=null,e=!0,t=0;try{e=localStorage.getItem("camarad-sonar-audio")!=="off"}catch{}function n(){try{const s=window.AudioContext||window.webkitAudioContext;!i&&s&&(i=new s),i?.state==="suspended"&&i.resume().catch(()=>{})}catch{}}return window.addEventListener("pointerdown",n),window.addEventListener("keydown",n),{get enabled(){return e},setEnabled(s){e=s;try{localStorage.setItem("camarad-sonar-audio",s?"on":"off")}catch{}s&&n()},unlock:n,ping(s=1){if(!(!e||i?.state!=="running"))try{for(let r=0;r<s;r++){const o=Math.max(i.currentTime,t),a=i.createOscillator(),l=i.createGain();a.type="sine",a.frequency.setValueAtTime(1350,o),l.gain.setValueAtTime(0,o),l.gain.linearRampToValueAtTime(.12,o+.008),l.gain.exponentialRampToValueAtTime(.001,o+.105),a.connect(l),l.connect(i.destination),a.start(o),a.stop(o+.12),a.onended=()=>{a.disconnect(),l.disconnect()},t=o+.18}}catch{}},destroy(){window.removeEventListener("pointerdown",n),window.removeEventListener("keydown",n),i?.close().catch(()=>{})}}}function Na(i){if(i.hidden||i.tagName==="DIALOG"&&!i.open||!i.getBoundingClientRect().width)return;i.style.maxHeight="",i.style.top="",i.style.removeProperty("--echo-plot-height"),i.classList.remove("tight");const e=i.getBoundingClientRect(),t=["throttle","steer"].map(a=>document.getElementById(a)?.getBoundingClientRect()).filter(a=>a&&a.width>0&&a.height>0),n=t.filter(a=>e.left<a.right&&e.right>a.left);if(!n.length)return;const s=Math.min(...n.map(a=>a.top))-12;if(e.bottom<=s)return;const r=Math.min(e.top,Math.max(8,s-130)),o=Math.max(90,s-r);i.style.top=r+"px",i.style.maxHeight=o+"px",i.style.setProperty("--echo-plot-height",Math.max(55,o-43)+"px"),i.classList.add("tight")}function sw(i,e){let t=!1,n=0,s="",r=1,o=.5,a=.5;const l=document.createElement("button");l.id="navDepthMap",l.textContent="≋ Карта глубин",document.getElementById("mainNav").append(l);const c=document.createElement("dialog");c.id="sonarDialog",c.innerHTML='<header><h2>Карта глубин</h2><button id="depthMapSize" aria-pressed="false">Крупно</button><button id="depthMapClose" aria-label="Свернуть карту глубин">−</button></header><div class="depthMapZoom" role="group" aria-label="Масштаб карты"><button id="depthZoomOut" aria-label="Уменьшить карту">−</button><button id="depthZoomReset" aria-label="Показать весь водоём">1×</button><button id="depthZoomIn" aria-label="Увеличить карту">+</button></div><div class="depthMapPlot"><canvas aria-label="Карта глубин: кораблик, GPS-точки и домашние места"></canvas></div><output></output><p class="depthMapLegend">Жёлтый — кораблик · H — дом · ○ сохранена · ✓ завезена<span class="depthHomeLegend"> · С1–С12 — домашние места секторов</span></p><details class="depthPointList"><summary>Точки и глубины</summary><div></div></details>',document.body.append(c);const d=c.querySelector("canvas"),u=d.getContext("2d"),h={minX:Math.min(...gt.map(w=>w[0]))-12,maxX:Math.max(...gt.map(w=>w[0]))+12,minZ:-22,maxZ:Math.max(...gt.map(w=>w[1]))+14},f=document.createElement("canvas");f.width=960,f.height=680;const g=f.getContext("2d"),v=(w,I)=>({x:h.minX+w/960*(h.maxX-h.minX),z:h.maxZ-I/680*(h.maxZ-h.minZ)});for(let w=0;w<680;w+=3)for(let I=0;I<960;I+=3){const N=v(I,w),F=as(N.x,N.z);g.fillStyle=F?`hsl(${195+xp(N.x,N.z)*15} 60% ${62-F*6.7}%)`:"#263d31",g.fillRect(I,w,3,3),F&&Math.abs(F-Math.round(F))<.028&&(g.fillStyle="#d6ece440",g.fillRect(I,w,3,3))}function p(){if(c.open){if(t){for(const w of["left","right","top","bottom","transform","max-height","width","height"])c.style.removeProperty(w);c.classList.remove("tight"),delete c.dataset.userPosition}else Na(c);C()}}function m(w){t=w,c.classList.toggle("depthExpanded",t),document.body.classList.toggle("depthMapLarge",t&&c.open);const I=c.querySelector("#depthMapSize");I.textContent=t?"Компактно":"Крупно",I.setAttribute("aria-pressed",String(t)),p()}function x(){c.close(),document.body.classList.remove("depthMapLarge"),l.setAttribute("aria-expanded","false")}c.querySelector("#depthMapClose").onclick=x,c.addEventListener("close",()=>document.body.classList.remove("depthMapLarge")),c.querySelector("#depthMapSize").onclick=()=>m(!t),l.setAttribute("aria-controls","sonarDialog"),l.setAttribute("aria-expanded","false");function _(){c.show(),l.setAttribute("aria-expanded","true"),document.body.classList.toggle("depthMapLarge",t),p()}const y=(w,I,N)=>({x:12+((w.x-h.minX)/(h.maxX-h.minX)-o+1/(2*r))*r*(I-24),y:12+((h.maxZ-w.z)/(h.maxZ-h.minZ)-a+1/(2*r))*r*(N-24)});function M(){o=Math.max(.5/r,Math.min(1-.5/r,o)),a=Math.max(.5/r,Math.min(1-.5/r,a))}function S(w){r=Math.max(1,Math.min(8,w)),M(),c.dataset.zoom=r.toFixed(2),c.querySelector("#depthZoomReset").textContent=r.toFixed(1)+"×",C()}c.querySelector("#depthZoomIn").onclick=()=>S(r*1.35),c.querySelector("#depthZoomOut").onclick=()=>S(r/1.35),c.querySelector("#depthZoomReset").onclick=()=>{o=a=.5,S(1)},d.addEventListener("wheel",w=>{w.preventDefault(),w.stopPropagation(),S(r*Math.exp(-w.deltaY*.0015))},{passive:!1});const T=new Map;let L=null;function E(){const w=[...T.values()];return w.length>1?{x:(w[0].x+w[1].x)/2,y:(w[0].y+w[1].y)/2,d:Math.hypot(w[0].x-w[1].x,w[0].y-w[1].y)}:{...w[0],d:0}}d.addEventListener("pointerdown",w=>{w.stopPropagation(),d.setPointerCapture(w.pointerId),T.set(w.pointerId,{x:w.clientX,y:w.clientY}),L=E()}),d.addEventListener("pointermove",w=>{if(!T.has(w.pointerId))return;w.preventDefault(),w.stopPropagation(),T.set(w.pointerId,{x:w.clientX,y:w.clientY});const I=E(),N=d.getBoundingClientRect();o-=(I.x-L.x)/Math.max(1,N.width-24)/r,a-=(I.y-L.y)/Math.max(1,N.height-24)/r,I.d&&L.d?S(r*I.d/L.d):(M(),C()),L=I});const b=w=>{T.delete(w.pointerId),L=T.size?E():null};d.addEventListener("pointerup",b),d.addEventListener("pointercancel",b);function C(){if(!c.open)return;const w=d.getBoundingClientRect();if(w.width<1||w.height<1)return;const I=Math.min(devicePixelRatio||1,2),N=w.width,F=w.height;d.width=Math.round(N*I),d.height=Math.round(F*I),u.setTransform(I,0,0,I,0,0),u.clearRect(0,0,N,F),u.drawImage(f,(o-.5/r)*960,(a-.5/r)*680,960/r,680/r,12,12,N-24,F-24);const B=e(),Y=[];if(u.font=`600 ${t?13:10}px system-ui`,u.textBaseline="middle",t){u.fillStyle="#a6beaa";for(const ie of As){const ae=y(ie,N,F);u.beginPath(),u.arc(ae.x,ae.y,3,0,Math.PI*2),u.fill(),u.textAlign="center",u.fillText("С"+ie.id,ae.x,ae.y+12)}}B.forEach((ie,ae)=>{if(!ie)return;const fe=y(ie,N,F);if(fe.x<0||fe.x>N||fe.y<0||fe.y>F)return;const te=ae===0,xe=ie.delivered===!0;u.fillStyle=te?"#fff1ae":xe?"#92ed9d":"#f6f2d7",u.strokeStyle="#0b2726",u.lineWidth=2,u.beginPath(),u.arc(fe.x,fe.y,te?7:5,0,Math.PI*2),u.fill(),u.stroke(),xe&&!te&&(u.strokeStyle="#123a24",u.lineWidth=1.6,u.beginPath(),u.moveTo(fe.x-3,fe.y),u.lineTo(fe.x-1,fe.y+2),u.lineTo(fe.x+3,fe.y-3),u.stroke());const q=(te?"H":"№ "+ae)+" · "+Ga(ie).toFixed(1)+" м"+(xe?" ✓":""),K=u.measureText(q).width+10,ve=t?20:16;let Me=Math.min(N-K-3,Math.max(3,fe.x+9)),Te=Math.min(F-ve-3,Math.max(3,fe.y-ve-4));for(let We=0;We<6&&Y.some($e=>Me<$e.x+$e.w&&Me+K>$e.x&&Te<$e.y+$e.h&&Te+ve>$e.y);We++)Te=Math.max(3,Math.min(F-ve-3,Te+(We%2?-1:1)*(ve+2)*(We+1)));Y.push({x:Me,y:Te,w:K,h:ve}),u.fillStyle=ae===n?"#294b3ef5":"#0b2525db",u.fillRect(Me,Te,K,ve),u.fillStyle=te?"#ffe49c":xe?"#a7f5ab":"#edf4e6",u.textAlign="left",u.fillText(q,Me+5,Te+ve/2)});const O=i(),j=y(O,N,F);u.save(),u.translate(j.x,j.y),u.rotate(O.a||0),u.fillStyle="#ffb83e",u.strokeStyle="#262d20",u.lineWidth=1.5,u.beginPath(),u.moveTo(0,-9),u.lineTo(-6,7),u.lineTo(0,4),u.lineTo(6,7),u.closePath(),u.fill(),u.stroke(),u.restore(),c.querySelector("output").textContent="Под корабликом: "+as(O.x,O.z).toFixed(1)+" м";const ue=JSON.stringify(B);if(ue!==s){s=ue;const ie=c.querySelector(".depthPointList>div");ie.replaceChildren(),B.forEach((ae,fe)=>{if(!ae)return;const te=document.createElement("button");te.type="button",te.textContent=(fe?"№ "+fe:"H · Дом")+" — "+Ga(ae).toFixed(1)+" м"+(ae.delivered?" · ✓ Завезена":""),te.onclick=()=>{n=fe,o=(ae.x-h.minX)/(h.maxX-h.minX),a=(h.maxZ-ae.z)/(h.maxZ-h.minZ),M(),C(),c.querySelector("output").textContent=te.textContent},ie.append(te)})}c.dataset.delivered=B.filter(ie=>ie?.delivered).length,c.dataset.pointCount=B.filter(Boolean).length}return c.addEventListener("keydown",w=>{w.stopPropagation(),w.key==="Escape"&&x()}),new ResizeObserver(()=>{c.open&&C()}).observe(c.querySelector(".depthMapPlot")),window.addEventListener("resize",p),setInterval(C,500),{dialog:c,draw:C,open:_,close:x,button:l,setLarge:m}}function rw(i,e=()=>[]){const t=sw(i,e),n=ow(i,()=>{t.dialog.open&&t.close()});return t.button.onclick=()=>{n.toggle(!1),t.open()},{...t,live:n}}function ow(i,e){const t=new tw,n=iw(),s=document.createElement("button");s.id="navSonar",s.textContent="⌁ Эхолот",document.getElementById("mainNav").append(s);const r=document.createElement("section");r.id="echoMonitor",r.hidden=!0,r.setAttribute("aria-label","Монитор эхолота"),r.innerHTML='<header><b>ЭХОЛОТ</b><span>Под корабликом · сейчас</span><button id="echoCompact" aria-pressed="false" aria-label="Изменить размер эхолота">Компактно</button><button id="echoClose" aria-label="Свернуть эхолот">−</button></header><div class="echoDevice"><div class="echoDisplay"><canvas width="640" height="360" role="img" aria-label="Эхограмма: история дна, рыба и водоросли под корабликом"></canvas><output id="echoDepth" aria-live="off">— м</output><span class="echoUnit">ГЛУБИНА</span><span id="echoSignal">Ожидание сигнала</span></div><div class="echoKeys"><b>SONAR<br><small>LIVE</small></b><button id="echoRange" aria-label="Диапазон глубины">AUTO</button><button id="echoFish" aria-pressed="true" aria-label="Показывать символы рыбы">РЫБА</button><button id="echoSound" aria-pressed="true" aria-label="Звук обнаружения рыбы">ЗВУК</button><button id="echoPause" aria-pressed="false" aria-label="Остановить историю эхолота">ПАУЗА</button><span>●<br><small>SONAR</small></span></div></div><footer><span>← История · текущий сигнал справа</span></footer><p class="echoLegend"><i class="echoBottom"></i> Дно <i class="echoWeeds"></i> Водоросли <i class="echoFish"></i> Рыба: мелкая · средняя · крупная <span>Игровые показания</span></p>',document.body.append(r);const o=r.querySelector("canvas"),a=o.getContext("2d"),l=r.querySelector("#echoDepth"),c=r.querySelector("#echoSignal");let d=[],u=5,h=0,f=!1,g=!0,v=null,p=null;function m(M){r.hidden=!M,s.setAttribute("aria-expanded",String(M)),v&&(clearInterval(v),v=null),M?(n.unlock(),e?.(),f=!1,r.querySelector("#echoPause").setAttribute("aria-pressed","false"),r.querySelector("#echoPause").textContent="ПАУЗА",_(),Na(r),v=setInterval(_,200)):s.focus()}s.setAttribute("aria-controls","echoMonitor"),s.setAttribute("aria-expanded","false"),s.onclick=()=>m(r.hidden),r.querySelector("#echoClose").onclick=()=>m(!1);const x=r.querySelector("#echoSound");x.setAttribute("aria-pressed",String(n.enabled)),x.textContent=n.enabled?"ЗВУК":"БЕЗ ЗВУКА",x.onclick=()=>{n.setEnabled(!n.enabled),x.setAttribute("aria-pressed",String(n.enabled)),x.textContent=n.enabled?"ЗВУК":"БЕЗ ЗВУКА"},r.querySelector("#echoFish").onclick=M=>{g=!g,M.currentTarget.setAttribute("aria-pressed",String(g)),y()},r.querySelector("#echoPause").onclick=M=>{f=!f,M.currentTarget.setAttribute("aria-pressed",String(f)),M.currentTarget.textContent=f?"ПУСК":"ПАУЗА",y()},r.querySelector("#echoRange").onclick=M=>{h={0:5,5:10,10:15,15:20,20:0}[h],u=h||Gh(p?.depth||0,5),M.currentTarget.textContent=h?h+" м":"AUTO",y()},r.querySelector("#echoCompact").onclick=M=>{const S=r.classList.toggle("compact");M.currentTarget.setAttribute("aria-pressed",String(S)),M.currentTarget.textContent=S?"Крупнее":"Компактно",Na(r)},window.addEventListener("resize",()=>Na(r)),r.addEventListener("keydown",M=>{M.key==="Escape"?(M.stopPropagation(),m(!1)):(M.key===" "||M.key==="Enter")&&M.stopPropagation()});function _(){if(document.hidden||f)return;p=XM(i(),performance.now()/1e3);const M=t.update(p.fish,p.time);n.ping(M.length),d.push(p),d.length>210&&d.shift(),h||(u=Gh(p.depth,u)),y()}function y(){const w=2.7714285714285714;a.fillStyle="#063b69",a.fillRect(0,0,640,360);const I=a.createLinearGradient(0,45,0,330);I.addColorStop(0,"#075c91"),I.addColorStop(1,"#031f49"),a.fillStyle=I,a.fillRect(8,45,582,285),a.font="12px system-ui",a.textAlign="left";for(let F=0;F<=u;F+=u/5){const B=45+F/u*285;a.strokeStyle="#9cd6ee36",a.beginPath(),a.moveTo(8,B),a.lineTo(590,B),a.stroke(),a.fillStyle="#d9f4ff",a.fillText(F.toFixed(0)+" м",598,B+4)}const N=F=>45+F/u*285;if(a.save(),a.beginPath(),a.rect(8,45,582,285),a.clip(),d.forEach((F,B)=>{const Y=590-(d.length-B)*w;if(!F.depth)return;const O=N(F.depth),j=4+F.hardness*5;if(a.fillStyle="#826735",a.fillRect(Y,O,w+.5,330-O),a.fillStyle="#ffc548",a.fillRect(Y,O,w+.5,j),a.fillStyle="#f43f24",a.fillRect(Y,O+j,w+.5,3),a.fillStyle="#ccb16855",a.fillRect(Y,O+j+3,w+.5,8),F.weeds>.04){const ue=F.weeds*(.7+.3*Math.sin(F.x*2+F.z*3+F.time*1.7)**2);a.strokeStyle="#8bdb48",a.lineWidth=1.6,a.beginPath(),a.moveTo(Y,O),a.lineTo(Y+1,N(F.depth-ue)),a.stroke()}for(const ue of F.fish)a.fillStyle=ue.strength>.6?"#ffb238":"#74dcec",a.fillRect(Y,N(ue.depth)-1-ue.strength*2,w+.5,2+ue.strength*4)}),g){const F=new Map;d.forEach((B,Y)=>{const O=590-(d.length-Y)*w;for(const j of B.fish){const ue=F.get(j.id);(ue===void 0||O-ue>=48)&&(nw(a,Math.min(O,573),N(j.depth),j.size),F.set(j.id,O))}})}a.restore(),a.strokeStyle="#e5ffff",a.setLineDash([3,3]),a.beginPath(),a.moveTo(590,45),a.lineTo(590,330),a.stroke(),a.setLineDash([]),a.fillStyle="#d0f1fd",a.font="11px system-ui",a.fillText("−42 с",8,350),a.fillText("СЕЙЧАС",542,350),l.textContent=p?.depth?p.depth.toFixed(1)+" м":"— м",c.textContent=f?"ПАУЗА · история остановлена":p?.depth?"0–"+u+" м · дно "+(p.hardness>.65?"твёрдое":p.hardness<.35?"мягкое":"среднее")+" · рыба "+p.fish.length:"Нет воды под датчиком",r.classList.toggle("echoPaused",f)}return{panel:r,toggle:m,tick:_,get history(){return d},get current(){return p},destroy(){n.destroy(),v&&clearInterval(v),r.remove(),s.remove()}}}function Np(i,e=i.querySelector("header,h2,.gpsTitle,.trainingHeader")){if(!i||i.dataset.movable)return;i.dataset.movable="true",e||(e=document.createElement("div"),e.className="moveHandle",e.textContent="⋮⋮",e.setAttribute("aria-label","Перетащить окно"),i.prepend(e)),e.classList.add("moveHandle"),e.title="Перетащите окно";let t=null;const n=(r,o)=>{const a=i.getBoundingClientRect();i.style.position="fixed",i.style.margin="0",i.style.setProperty("left",Math.max(4,Math.min(innerWidth-a.width-4,r))+"px","important"),i.style.setProperty("top",Math.max(4,Math.min(innerHeight-Math.min(a.height,innerHeight)+0,o))+"px","important");for(const l of["right","bottom"])i.style.setProperty(l,"auto","important");i.style.setProperty("transform","none","important")};e.addEventListener("pointerdown",r=>{if(r.target.closest("button,input,select,a"))return;const o=i.getBoundingClientRect();t={x:r.clientX,y:r.clientY,left:o.left,top:o.top},e.setPointerCapture(r.pointerId),i.dataset.userPosition="true",r.preventDefault()}),e.addEventListener("pointermove",r=>{t&&n(t.left+r.clientX-t.x,t.top+r.clientY-t.y)});const s=()=>{t=null};e.addEventListener("pointerup",s),e.addEventListener("pointercancel",s),window.addEventListener("resize",()=>{if(i.dataset.userPosition){const r=i.getBoundingClientRect();n(r.left,r.top)}})}function aw(){const i=()=>{for(const e of document.querySelectorAll("#fishingResults,#routeMission,#boatPreferences,#mainNav,#fpvMonitor,#floatPanel,#trollingResult,#gpsPanel,#echoMonitor,#sonarDialog,#fishingPanel,#trainingPanel,#quickRigPopup,#trollPopup,#sceneSettings,#shareDialog,#pilotPanel,#remoteExtras,#premiumTelemetry"))Np(e)};i(),new MutationObserver(i).observe(document.body,{childList:!0,subtree:!0})}const rr=[["Подготовка кораблика","#backToBait","Выберите прикормку. Можно перетащить её в бункер или нажать один раз, перенести совочек и нажать на бункер. Кнопка «Очистить бункеры» убирает прикормку."],["Карповая снасть","#navRig","Кнопка «Карповая снасть» находится отдельно от прикормки. Выберите насадку и бункер. При разгрузке снасть останется на точке; позже возможна поклёвка. После загрузки нажмите «Начать плавание»."],["Правый стик: вперёд и назад","#steer","Потяните правый стик вверх — кораблик пойдёт вперёд. Вниз — задний ход. После отпускания правый стик возвращается в центр. Если круиз выключен, кораблик постепенно остановится."],["Правый стик: поворот","#steer","Направьте стик вверх и вправо или влево: кораблик повернёт в эту сторону. Разворот требует движения; на месте кораблик не вращается. На компьютере также работают W, S, A, D."],["Левый стик: круиз-контроль","#throttle","Плюс вверху увеличивает постоянную скорость, минус внизу уменьшает её. После отпускания ЛЕВОГО стика скорость сохраняется — кораблик продолжает плыть. Скорость показана под стиком."],["Как выключить круиз","#throttle","Опустите левый стик до самого низа или нажмите пробел на компьютере. Можно воспользоваться кнопкой «Выключить круиз» в этом обучении. Для остановки автопилота есть отдельная кнопка «Стоп» в GPS."],["GPS и разгрузка","#gpsPanel","Откройте «GPS» справа. Плюс и минус выбирают номер точки, «Сохранить» запоминает текущее место, «Отправить» включает автопилот. Выберите: левый бункер, правый, оба или без сброса. Вертушка включается отдельно. Разгрузка происходит в центре точки."],["Ручной сброс и свет",".remoteExtras","Вверху расположены бункеры, вертушка, фара и габариты. Бункеры можно открыть и закрыть повторным нажатием. Вертушка разбрасывает прикормку по воде на расстояние до 6 м. Ползунки регулируют свет."],["Камеры и масштаб","#cameraView","Камеры идут по порядку: берег, за корабликом, сверху, с носа вперёд, с кормы назад. Колесо мыши или жест двумя пальцами меняют масштаб. У камыша при виде с берега автоматически появляется монитор FPV."],["Время суток и меню","#timeOfDay","В левом верхнем углу видны режим и текущее время суток. В режиме «Авто» день меняется постепенно. В меню слева можно загрузить снасть, выбрать сектор, сохранить состояние или повторить обучение."],["Поклёвка и вываживание","#navRig","После завоза снасти дождитесь поклёвки и нажмите «Подсечь». При вываживании удерживайте подмотку, следите за натяжением и отпускайте при сильном рывке. Настройте фрикцион: слишком сильное натяжение может оборвать леску."],["Можно начинать","#steer","Правый стик — временный газ и поворот. Левый — постоянная скорость. Проверьте, что круиз показывает 0,0 м/с, если хотите остановиться. Обучение доступно в любой момент слева."]];function lw({getState:i,stop:e}){let t=0,n=!1,s=!1;const r=document.createElement("div");r.id="trainingHighlight",r.hidden=!0;const o=document.createElement("section");o.id="trainingPanel",o.hidden=!0,o.setAttribute("aria-label","Обучение управлению"),o.innerHTML='<div class="trainingHeader"><span id="trainingProgress"></span><button id="trainingMinimize" aria-label="Свернуть подсказку">−</button></div><h2 tabindex="-1"></h2><p></p><output></output><button id="trainingStop">Выключить круиз</button><div class="trainingActions"><button id="trainingBack">Назад</button><button id="trainingNext">Далее →</button></div>',document.body.append(r,o),Np(o,o.querySelector(".trainingHeader"));const a=document.createElement("button");a.id="trainingRestore",a.textContent="ⓘ Продолжить обучение",a.hidden=!0,document.body.append(a),a.onclick=()=>{o.dataset.userPosition="true",o.style.left="8px",o.style.right="auto",o.style.top="8px",s=!1,a.hidden=!0,o.hidden=!1,h()},o.querySelector("#trainingMinimize").onclick=()=>{s=!0,o.hidden=!0,a.hidden=!1,r.hidden=!0,u.style.display="none"};const l=()=>{document.getElementById("loading").classList.contains("hidden")&&(n=!0,s=!1,a.hidden=!0,t=2,o.hidden=!1,document.body.classList.add("trainingActive"),f())},c=()=>{n=!1,s=!1,a.hidden=!0,o.hidden=!0,r.hidden=!0,u.style.display="none",document.body.classList.remove("trainingActive")},d=document.createElement("button");d.id="navTraining",d.textContent="ⓘ Обучение",d.onclick=l,document.getElementById("mainNav").append(d);const u=document.createElementNS("http://www.w3.org/2000/svg","svg");u.id="trainingConnector",u.innerHTML='<path fill="none" stroke="#ff4545" stroke-width="3"/><circle r="6" fill="#ff4545"/>',u.hidden=!0,document.body.append(u);function h(){if(!n||s)return;const v=document.querySelector(rr[t][1]),p=v?.getBoundingClientRect();r.hidden=!p||p.width===0||p.height===0,r.hidden||Object.assign(r.style,{left:p.left-4+"px",top:p.top-4+"px",width:p.width+8+"px",height:p.height+8+"px"});const m=window.sceneDiagnostics,x=m?.boatRoot?.position.clone();let _=null;if(x&&m.camera){x.z*=-1,x.project(m.camera);const M=(x.x+1)*innerWidth/2,S=(1-x.y)*innerHeight/2;_={left:M-65,right:M+65,top:S-65,bottom:S+65}}if(!o.dataset.userPosition){const M=Math.min(310,innerWidth-16),S=o.offsetHeight,T=[];for(const C of[8,Math.max(8,(innerWidth-M)/2),Math.max(8,innerWidth-M-8)])for(const w of[8,Math.max(8,(innerHeight-S)/2),Math.max(8,innerHeight-S-8)])T.push([C,w]);const L=(C,w)=>w?Math.max(0,Math.min(C.right,w.right)-Math.max(C.left,w.left))*Math.max(0,Math.min(C.bottom,w.bottom)-Math.max(C.top,w.top)):0,E=([C,w])=>{const I={left:C,top:w,right:C+M,bottom:w+S};return L(I,p)*4+L(I,_)*6};T.sort((C,w)=>E(C)-E(w)),o.style.left=T[0][0]+"px",o.style.right="auto",o.style.top=Math.max(8,T[0][1])+"px",o.style.bottom="auto";const b=E(T[0])>0;if(b&&o.classList.contains("compactTraining")){s=!0,o.hidden=!0,a.hidden=!1,a.textContent="ⓘ "+rr[t][0],r.hidden=!0,u.style.display="none";return}b&&o.classList.add("compactTraining")}const y=o.getBoundingClientRect();if(u.style.display=r.hidden?"none":"block",!r.hidden){const M=p.left+p.width/2,S=p.top+p.height/2,T=M<y.left?y.left:M>y.right?y.right:y.left+y.width/2,L=Math.max(y.top+20,Math.min(y.bottom-20,S));u.querySelector("path").setAttribute("d",`M ${T} ${L} L ${M} ${S}`),u.querySelector("circle").setAttribute("cx",M),u.querySelector("circle").setAttribute("cy",S)}}function f(){document.getElementById("mainNav").expandPanel?.(),t===6&&(document.getElementById("gpsPanel").expandPanel?.(),document.getElementById("gpsPanel").classList.add("mobileOpen")),t===7&&document.getElementById("remoteExtras").expandPanel?.(),o.classList.remove("compactTraining"),delete o.dataset.userPosition;for(const m of["left","right","top","bottom","transform"])o.style.removeProperty(m);const[v,,p]=rr[t];o.querySelector("h2").textContent=v,o.querySelector("p").textContent=p,o.querySelector("#trainingProgress").textContent=t+1+" / "+rr.length,o.querySelector("#trainingBack").disabled=t===2,o.querySelector("#trainingNext").textContent=t===rr.length-1?"Завершить":"Далее →",o.querySelector("#trainingStop").hidden=![4,5,11].includes(t),h(),o.querySelector("h2").focus({preventScroll:!0})}o.querySelector("#trainingBack").onclick=()=>{t=Math.max(2,t-1),f()},o.querySelector("#trainingNext").onclick=()=>{t===rr.length-1?c():(t++,f())},o.querySelector("#trainingStop").onclick=()=>{e(),o.querySelector("output").textContent="Круиз выключен · 0,0 м/с"},o.addEventListener("keydown",v=>{v.stopPropagation(),v.key==="Escape"&&o.querySelector("#trainingMinimize").click()}),window.addEventListener("resize",h);const g=setInterval(()=>{if(!n)return;h();const v=i();o.querySelector("output").textContent="Круиз: "+(v.cruise*v.boat.maxSpeed).toFixed(1)+" м/с"+(v.cruise>0?" · включён, скорость сохраняется":" · выключен")},250);return{open:l,close:c,get active(){return n},destroy(){clearInterval(g)}}}function cw({onChoose:i}){let e=!1;try{e=localStorage.getItem("camarad-compare-chinese")==="true"}catch{}const t=document.createElement("div");t.className="modelRef chineseChoice",t.hidden=!e,t.tabIndex=0,t.setAttribute("role","button"),t.setAttribute("aria-label","Выбрать компактный китайский кораблик"),t.innerHTML='<img src="./boat-choice-chinese.png" alt="Компактный чёрный прикормочный кораблик"><b>Китайский D12</b><small>40 см · 0,5 м/с<br>Один бункер</small><button type="button">Выбрать D12</button>',document.querySelector(".modelRefs").append(t),t.onclick=i,t.onkeydown=l=>{l.target===t&&["Enter"," "].includes(l.key)&&(l.preventDefault(),i())};const n=document.createElement("label");n.className="comparisonSetting",n.innerHTML='<input type="checkbox"> Добавить китайский кораблик <small>Третий вариант для сравнения: 40 см, 0,5 м/с. Иллюстрация, без привязки к точной модели D012.</small>';const s=n.querySelector("input");s.checked=e,s.onchange=()=>{e=s.checked,t.hidden=!e;try{localStorage.setItem("camarad-compare-chinese",String(e))}catch{}};const r=document.createElement("dialog");r.id="boatPreferences",r.innerHTML='<form method="dialog"><h2>Выбор кораблика</h2><button aria-label="Свернуть выбор кораблика">−</button></form>',r.querySelector("form").prepend(n),document.body.append(r);const o=document.createElement("button");o.id="boatChoiceSettings",o.textContent="⚙ Настройки выбора",o.onclick=()=>r.showModal(),document.getElementById("choiceStep").append(o);const a=()=>{const l=document.querySelector("#sceneSettings form");if(!l)return!1;const c=document.createElement("button");return c.type="button",c.textContent="Настройки выбора кораблика",c.onclick=()=>r.showModal(),l.append(c),!0};if(!a()){const l=new MutationObserver(()=>{a()&&l.disconnect()});l.observe(document.body,{childList:!0})}return{get enabled(){return e}}}function uw(){const i=[["mainNav","Меню"],["gpsPanel","GPS"],["remoteExtras","Пульт"],["premiumTelemetry","Показания"]],e=document.querySelector(".mission");e&&(e.id="pilotPanel",i.push(["pilotPanel","Автопилот"]));for(const[n,s]of i){let c=function(d){r.classList.toggle("userCollapsed",d),l.hidden=!d,a.setAttribute("aria-expanded",String(!d))};var t=c;const r=document.getElementById(n);if(!r)continue;const o=n==="gpsPanel"?document.getElementById("closeMobileGPS"):null,a=o||document.createElement("button");a.type="button",a.className="panelFold",a.setAttribute("aria-label","Свернуть: "+s),a.setAttribute("aria-expanded","true"),a.textContent="−",o||r.prepend(a);const l=document.createElement("button");l.className="panelRestore restore-"+n,l.textContent="+ "+s,l.hidden=!0,l.onclick=()=>c(!1),document.body.append(l),a.onclick=d=>{d.stopPropagation(),c(!0)},r.expandPanel=()=>c(!1)}}function dw(){const i=document.getElementById("gpsPanel"),e=document.getElementById("mainNav"),t=document.createElement("div");t.id="mobileBar",t.innerHTML='<button id="mobileMenu" aria-expanded="false">☰ Меню</button><button id="mobileHome">⌂ Домой</button><button id="mobileStop">■ Стоп</button><button id="mobileGPS" aria-expanded="false">GPS · <span>№ 1</span></button>',document.body.append(t);const n=document.getElementById("closeMobileGPS");function s(o){o&&i.expandPanel?.(),i.classList.toggle("mobileOpen",o),document.getElementById("mobileGPS").setAttribute("aria-expanded",String(o)),e.classList.remove("mobileOpen"),document.getElementById("mobileMenu").setAttribute("aria-expanded","false")}n.addEventListener("click",()=>s(!1)),document.getElementById("mobileGPS").onclick=()=>s(!i.classList.contains("mobileOpen")),document.getElementById("mobileMenu").onclick=o=>{const a=!e.classList.contains("mobileOpen");a&&e.expandPanel?.(),s(!1),e.classList.toggle("mobileOpen",a),o.currentTarget.setAttribute("aria-expanded",String(a))},document.getElementById("mobileHome").onclick=()=>document.getElementById("gpsHome").click(),document.getElementById("mobileStop").onclick=()=>document.getElementById("gpsStop").click(),document.getElementById("navPoints").addEventListener("click",()=>s(!0)),e.addEventListener("click",o=>{const a=o.target.closest("button");a&&a.id!=="navPoints"&&(e.classList.remove("mobileOpen"),document.getElementById("mobileMenu").setAttribute("aria-expanded","false"))});for(const o of["gpsGo","gpsHome","gpsStop"])document.getElementById(o).addEventListener("click",()=>s(!1));const r=document.getElementById("gpsSelected");new MutationObserver(()=>{t.querySelector("span").textContent=r.textContent}).observe(r,{childList:!0,characterData:!0,subtree:!0}),t.querySelector("span").textContent=r.textContent}function hw(){const i=e=>e instanceof Element&&!!e.closest("input:not([type=range]):not([type=checkbox]):not([type=radio]),textarea,[contenteditable=true]");for(const e of["selectstart","contextmenu","dragstart"])document.addEventListener(e,t=>{i(t.target)||t.preventDefault()})}const fw="#mainNav,#gpsPanel,#remoteExtras,#premiumTelemetry,#pilotPanel,#boatPreferences,#sceneSettings,#fishingResults,#carpRigDialog,#fishingPanel,#sonarDialog,#echoMonitor,#trainingPanel,#floatPanel,#fpvMonitor,#routeMission,#shareDialog,#quickRigPopup,#trollPopup,.loadcard";function pw(){function i(){for(const e of document.querySelectorAll('button[aria-label^="Свернуть"],.panelFold,#floatExit,#fpvMonitor header button')){if(e.classList.contains("windowFold"))continue;const t=e.closest(fw);if(t){t.classList.add("windowPanel"),e.classList.add("windowFold"),e.textContent="−",e.title=e.getAttribute("aria-label")||"Свернуть и вернуться к кораблику",e.hasAttribute("aria-label")||e.setAttribute("aria-label",e.title);for(let n=e.parentElement;n&&n!==t;n=n.parentElement)n.classList.add("windowFoldHost")}}}i(),new MutationObserver(i).observe(document.body,{childList:!0,subtree:!0})}const lf=[{name:"С друзьями",tag:"Первый этап · 2–4 игрока",text:"Один водоём, разные секторы. Видите кораблики друзей и их взвешенные уловы.",points:["Закрытая комната по приглашению","Общая погода и время суток","Совместная цель: собрать командный улов"]},{name:"Мини-турнир",tag:"Следующий этап",text:"Дружеское соревнование на 20 минут: самый крупный трофей или общий вес улова.",points:["Общий старт и одинаковые условия","Командный зачёт 2 на 2","Итоги с фотографиями и кнопкой «Поделиться»"]},{name:"Рыболовный клуб",tag:"Развитие режима",text:"Свой клуб для постоянной компании: встречи, общие рекорды и дружеские состязания.",points:["Доска рекордов вашей компании","Добровольные совместные задания","Помощь напарнику и наблюдение за вываживанием"]}];function mw(){const i=document.createElement("button");i.id="navOnline",i.type="button",i.textContent="♧ Онлайн с друзьями",document.getElementById("mainNav").append(i);const e=document.createElement("dialog");e.id="onlineMode",e.setAttribute("aria-labelledby","onlineTitle"),e.innerHTML='<header><div><small>CAMARAD · ВМЕСТЕ НА ВОДОЁМЕ</small><h2 id="onlineTitle">Онлайн с друзьями</h2></div><button type="button" class="onlineFold" aria-label="Свернуть онлайн-режим">−</button></header><p class="onlineStatus" role="status">В разработке · сетевое подключение ещё не запущено</p><div class="onlineConceptTabs" role="group" aria-label="Варианты онлайн-рыбалки"></div><article class="onlineConcept"></article><footer>Первый запуск: создать комнату → пригласить друга → выбрать секторы → рыбачить вместе.</footer>',document.body.append(e);const t=e.querySelector(".onlineConceptTabs"),n=e.querySelector("article");let s=0;function r(){const o=lf[s];n.innerHTML=`<span>${o.tag}</span><h3>${o.name}</h3><p>${o.text}</p><ul>${o.points.map(a=>"<li>"+a+"</li>").join("")}</ul>`,t.querySelectorAll("button").forEach((a,l)=>a.setAttribute("aria-pressed",String(l===s)))}return lf.forEach((o,a)=>{const l=document.createElement("button");l.type="button",l.textContent=o.name,l.onclick=()=>{s=a,r()},t.append(l)}),i.onclick=()=>{r(),e.open||e.showModal()},e.querySelector(".onlineFold").onclick=()=>e.close(),r(),{panel:e,open:()=>i.click()}}const Su=[{id:"carrot",name:"Морковка",purpose:"Леска или флюорокарбон + плетёнка",intro:"Компактное соединение двух материалов. Незатянутая петля делается на мононити или флюорокарбоне, витки — свободным концом плетёнки.",steps:["На конце лески или флюорокарбона завяжите простой узел, но оставьте его раскрытым. Оставьте хвост 10–15 см.","Проденьте конец плетёнки в эту петлю. Для работы оставьте 20–25 см свободного конца.","Сделайте плетёнкой 10 аккуратных витков вокруг основной лески, двигаясь от раскрытой петли. Укладывайте витки рядом.","Вернитесь к петле ещё 8–10 витками поверх первых, в обратном направлении.","Введите конец плетёнки обратно в петлю с той же стороны, с которой он входил в начале. Оба участка плетёнки у петли должны оказаться с одной стороны.","Смочите узел водой. Постепенно стяните витки, затем затяните петлю лески и обе основные нити. Не затягивайте рывком.","Проверьте соединение плавной нагрузкой. Только после проверки обрежьте хвосты, оставив 2–3 мм."],tip:"На жёстком или очень толстом флюорокарбоне сначала проверьте соединение на отдельном отрезке. Прочность зависит от материалов и аккуратности витков."},{id:"knotless",name:"Безузловой",purpose:"Карповый крючок и волосяной монтаж",intro:"Крепит крючок к поводку и оставляет отдельный волос для бойла, кукурузы или гороха.",steps:["Сделайте небольшую петлю на конце поводкового материала. Наденьте насадку иглой на волос и закрепите стопором.","Проденьте свободный конец поводка через ушко крючка со стороны спинки к жалу. Выставьте длину волоса: насадка должна свободно располагаться за изгибом.","Прижмите волос к наружной стороне цевья. Сделайте 6–8 плотных витков поводком по цевью и волосу, от ушка к изгибу. Не заводите витки на остриё.","Верните свободный конец через ушко со стороны спинки к жалу. Основной поводок должен выходить со стороны жала.","Смочите и плавно затяните. Проверьте, что волос не зажат поперёк витков, жало открыто, а насадка не мешает крючку."],tip:"Если используется поводок в оболочке, мягкий участок под монтаж подготовьте заранее. Термоусадка или силиконовая трубочка — отдельный элемент монтажа, а не замена правильной вязке."},{id:"palomar",name:"Паломар",purpose:"Крючок, вертлюг или застёжка",intro:"Простой узел с удвоенной леской. Подходит и для многих плетёных шнуров, если это допускает производитель.",steps:["Сложите конец лески вдвое и проведите получившуюся петлю через ушко. Оставьте петлю достаточно большой, чтобы через неё прошёл крючок или вертлюг.","Удвоенным участком завяжите свободный простой узел вокруг основной лески. Пока не затягивайте.","Проведите весь крючок или вертлюг через большую петлю. Переместите петлю выше ушка, чтобы она не зацепилась за жало.","Смочите леску. Плавно подтяните основной конец и хвост, следя, чтобы две нити лежали ровно и не перекручивались.","Проверьте узел нагрузкой и обрежьте хвост с небольшим запасом."],tip:"Для крупной приманки нужна большая петля. Не затягивайте петлю на цевье вместо ушка."}];function gw(i){const e='fill="none" stroke-linecap="round" stroke-linejoin="round"';let t;if(i==="carrot"){let n="";for(let s=0;s<10;s++){const r=180+s*20;n+=`M${r} 78 Q${r+7} 43 ${r+14} 78 Q${r+20} 109 ${r+24} 78`}t=`<path d="M22 78H146 C178 23 98 23 132 78 C155 116 177 78 146 78 H478" stroke="#82cce2" stroke-width="5"/><path d="M22 111 Q102 111 147 80 ${n} M394 78 Q260 131 148 87 L106 119" stroke="#efc869" stroke-width="3"/><text x="215" y="32">10 витков →</text><text x="225" y="151">← 8–10 витков</text>`}else if(i==="knotless"){t='<path d="M279 59V99 C279 150 361 150 361 99 L354 110 M279 59 C260 40 298 40 279 59" stroke="#aebdc5" stroke-width="6"/><path d="M30 45 L279 55 L290 124 L424 124" stroke="#82cce2" stroke-width="3"/>';for(let n=0;n<7;n++)t+=`<path d="M270 ${65+n*5}L290 ${68+n*5}" stroke="#efc869" stroke-width="3"/>`;t+='<circle cx="438" cy="124" r="15" fill="#d99e38" stroke="#efc869"/><text x="70" y="29">Поводок</text><text x="367" y="94">Волос →</text>'}else t='<path d="M24 75 H196 C240 16 288 32 264 77 C232 119 197 89 226 72 C281 12 409 30 414 91 C416 158 292 160 293 104" stroke="#82cce2" stroke-width="4"/><path d="M24 83 H194 C232 27 283 39 258 81 C232 109 204 90 232 78 C283 23 402 38 406 92 C409 147 302 150 301 104" stroke="#efc869" stroke-width="3"/><circle cx="297" cy="93" r="12" stroke="#afbec6" stroke-width="5"/><path d="M297 105V133" stroke="#afbec6" stroke-width="5"/><text x="58" y="44">Леска вдвое</text><text x="337" y="25">Петля</text>';return`<svg viewBox="0 0 500 175" role="img" aria-label="Условная схема узла: ${Su.find(n=>n.id===i).name}" ${e}>${t}</svg>`}const xw=864e5,or=29.530588853,vw=Date.UTC(2e3,0,6,18,14),Up=[["Новолуние","🌑"],["Растущий серп","🌒"],["Первая четверть","🌓"],["Растущая Луна","🌔"],["Полнолуние","🌕"],["Убывающая Луна","🌖"],["Последняя четверть","🌗"],["Убывающий серп","🌘"]];function cf(i=new Date){const e=((i.getTime()-vw)/xw%or+or)%or,t=e/or,n=a=>Math.abs(e-or*a)<.5,s=e<.5||e>or-.5?0:n(.25)?2:n(.5)?4:n(.75)?6:t<.25?1:t<.5?3:t<.75?5:7,[r,o]=Up[s];return{age:e,fraction:t,index:s,name:r,icon:o,illumination:Math.round((1-Math.cos(t*Math.PI*2))*50)}}function uf(i,e=32){const t=i.fraction,n=Math.cos(t*2*Math.PI),s=t<.5,r=s?"1":"0",o=s?n>=0?"0":"1":n>=0?"1":"0",a=`M 16 2 A 14 14 0 0 ${r} 16 30 A ${Math.max(.001,Math.abs(n)*14)} 14 0 0 ${o} 16 2 Z`;return`<svg width="${e}" height="${e}" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="14" fill="#344551" stroke="#7c929d"/><path d="${a}" fill="#f4e8b8"/></svg>`}function yw(){const i=document.createElement("button");i.id="navUseful",i.type="button",i.textContent="☷ Полезное",document.getElementById("mainNav").append(i);const e=document.createElement("dialog");e.id="usefulDialog",e.setAttribute("aria-labelledby","usefulTitle"),e.innerHTML='<header><div><small>СПРАВОЧНИК РЫБАКА</small><h2 id="usefulTitle">Полезное</h2></div><button class="usefulFold" type="button" aria-label="Свернуть раздел Полезное">−</button></header><div class="usefulTabs" role="group" aria-label="Раздел справочника"><button type="button" data-page="knots">Полезные узлы</button><button type="button" data-page="moon">Фазы Луны</button></div><div class="usefulContent"></div>',document.body.append(e);const t=e.querySelector(".usefulContent");let n="knots",s="carrot",r=0,o=0;function a(g,v,p,m){const x=document.createElement("div");x.className="menuPager",x.innerHTML='<button type="button" aria-label="Предыдущая страница">←</button><output></output><button type="button" aria-label="Следующая страница">→</button>',x.querySelector("output").textContent=v+1+" / "+p;const _=x.querySelectorAll("button");_[0].disabled=v===0,_[1].disabled=v===p-1,_[0].onclick=()=>m(v-1),_[1].onclick=()=>m(v+1),g.append(x)}function l(){const g=Su.find(p=>p.id===s),v=[g.intro,...g.steps,g.tip];t.innerHTML='<div class="knotChoices" role="group" aria-label="Выберите узел">'+Su.map(p=>`<button type="button" data-knot="${p.id}" aria-pressed="${p.id===s}">${p.name}</button>`).join("")+`</div><article><span class="usefulEyebrow">${g.purpose}</span><h3>${g.name}</h3><figure>${gw(g.id)}<figcaption>Условная схема</figcaption></figure><p class="knotCurrentStep"><b>${r===0?"Подготовка":r===v.length-1?"Проверка":"Шаг "+r+"."}</b> ${v[r]}</p></article>`,a(t,r,v.length,p=>{r=p,l()}),t.querySelectorAll("[data-knot]").forEach(p=>p.onclick=()=>{s=p.dataset.knot,r=0,l()})}function c(){const g=cf(),p=[`<span class="usefulEyebrow">Сегодня · ${new Intl.DateTimeFormat("ru-RU",{day:"numeric",month:"long",year:"numeric"}).format(new Date)}</span><div class="moonHero">${uf(g,112)}<div><h3>${g.name}</h3><p>Освещено около ${g.illumination}% диска</p></div></div><p>Расчёт по текущей дате устройства, независимо от выбранных в игре дня или ночи.</p>`,`<h3>Восемь фаз Луны</h3><div class="moonPhaseGrid">${Up.map(([m,x],_)=>`<div ${_===g.index?'class="current"':""}><span aria-hidden="true">${x}</span><b>${m}</b></div>`).join("")}</div><p>Лунный цикл длится примерно 29,5 суток.</p>`,'<h3>Луна и рыбалка</h3><p>На растущей Луне освещённая часть увеличивается, на убывающей — уменьшается.</p><p class="usefulTip">Фаза Луны сама по себе не гарантирует клёв. Учитывайте погоду, температуру воды, место и активность рыбы.</p>'];t.innerHTML='<article class="moonToday">'+p[o]+"</article>",a(t,o,p.length,m=>{o=m,c()})}function d(g=n){n=g,e.dataset.page=n,e.querySelectorAll("[data-page]").forEach(v=>v.setAttribute("aria-pressed",String(v.dataset.page===n))),n==="knots"?l():c(),t.scrollTop=0,e.open||e.showModal()}e.querySelector(".usefulFold").onclick=()=>e.close(),i.onclick=()=>d(),e.querySelectorAll("[data-page]").forEach(g=>g.onclick=()=>d(g.dataset.page));let u;function h(){if(!u)return;const g=cf();u.innerHTML=uf(g,20)+`<span>${g.name}</span>`,u.title="Сегодня: "+g.name+". Открыть фазы Луны",u.setAttribute("aria-label",u.title),e.open&&n==="moon"&&c()}function f(){const g=document.getElementById("timeOfDay");return g?(u=document.createElement("button"),u.type="button",u.id="moonTodayBadge",u.onclick=()=>d("moon"),g.append(u),h(),window.dispatchEvent(new Event("resize")),!0):!1}if(!f()){const g=new MutationObserver(()=>{f()&&g.disconnect()});g.observe(document.body,{childList:!0,subtree:!0})}return setInterval(h,6e4),document.addEventListener("visibilitychange",()=>{document.hidden||h()}),{show:d,panel:e}}const df=new WeakSet,_w="#mainNav,#gpsPanel,#remoteExtras,#pilotPanel,#premiumTelemetry,#timeOfDay,#mobileMenu,#mobileGPS,#cameraView,#cameraZoom,#throttle,#steer,.panelRestore,#trainingRestore,#fishingBadge,#routeBadge",Mw=(i,e)=>Math.max(0,Math.min(i.right,e.right)-Math.max(i.left,e.left))*Math.max(0,Math.min(i.bottom,e.bottom)-Math.max(i.top,e.top));function hf(i){const e=i.getBoundingClientRect(),t=getComputedStyle(i);return!i.hidden&&t.display!=="none"&&t.visibility!=="hidden"&&e.width&&e.height}function wu(i,e,t){const n=i.getBoundingClientRect();e=Math.max(4,Math.min(innerWidth-n.width-4,e)),t=Math.max(4,Math.min(innerHeight-n.height-4,t));for(const[s,r]of Object.entries({position:"fixed",left:e+"px",top:t+"px",right:"auto",bottom:"auto",transform:"none",margin:"0"}))i.style.setProperty(s,r,"important")}function go(i){if(!hf(i))return;if(i.dataset.tabX!==void 0){wu(i,Number(i.dataset.tabX),Number(i.dataset.tabY));return}const e=i.getBoundingClientRect(),t=[...document.querySelectorAll(_w)].filter(o=>o!==i&&hf(o)).map(o=>o.getBoundingClientRect()),n=[];for(let o=8;o<=innerHeight-e.height-4;o+=e.height+8)for(const a of[8,innerWidth-e.width-8,(innerWidth-e.width)/2])n.push({x:a,y:o});let s=null,r=1/0;for(const o of n){const a={left:o.x,top:o.y,right:o.x+e.width,bottom:o.y+e.height},l=t.reduce((c,d)=>c+Mw(a,d),0)*1e3+Math.hypot(o.x-e.left,o.y-e.top);l<r&&(r=l,s=o)}s&&wu(i,s.x,s.y)}function bw(i){if(df.has(i))return;df.add(i),i.classList.add("draggableRestore"),i.title=(i.title?i.title+". ":"")+"Нажмите, чтобы открыть; перетащите, чтобы переместить";const e="camarad-tab-"+(i.id||i.className.replace(/draggableRestore/g,"").trim());try{const r=JSON.parse(localStorage.getItem(e));Number.isFinite(r?.x)&&Number.isFinite(r?.y)&&(i.dataset.tabX=r.x,i.dataset.tabY=r.y)}catch{}let t=null,n=0;i.addEventListener("pointerdown",r=>{if(r.button!==0)return;const o=i.getBoundingClientRect();t={id:r.pointerId,x:r.clientX,y:r.clientY,left:o.left,top:o.top,moved:!1},i.setPointerCapture(r.pointerId),r.stopPropagation()}),i.addEventListener("pointermove",r=>{!t||t.id!==r.pointerId||!t.moved&&Math.hypot(r.clientX-t.x,r.clientY-t.y)<7||(t.moved=!0,r.preventDefault(),r.stopPropagation(),wu(i,t.left+r.clientX-t.x,t.top+r.clientY-t.y))});function s(r){if(!(!t||t.id!==r.pointerId)){if(t.moved){n=performance.now()+350;const o=i.getBoundingClientRect();i.dataset.tabX=o.left,i.dataset.tabY=o.top;try{localStorage.setItem(e,JSON.stringify({x:o.left,y:o.top}))}catch{}}t=null}}i.addEventListener("pointerup",s),i.addEventListener("pointercancel",s),i.addEventListener("click",r=>{performance.now()<n&&(r.preventDefault(),r.stopImmediatePropagation())},!0),window.addEventListener("resize",()=>go(i)),go(i)}function Sw(){for(const[e,t,n,s]of[["sonarDialog","Карта глубин","navDepthMap","depthMapClose"],["echoMonitor","Эхолот","navSonar","echoClose"],["quickRigPopup","Карповая снасть","navRig",null],["trollPopup","Троллинг","navTrolling",null]]){const r=document.getElementById(e),o=document.getElementById(n);if(!r||!o)continue;const a=s?document.getElementById(s):r.querySelector('button[aria-label^="Свернуть"]');if(!a)continue;const l=document.createElement("button");l.type="button",l.className="panelRestore",l.id=e+"Restore",l.textContent="+ "+t,l.hidden=!0,document.body.append(l),l.onclick=()=>{o.click(),l.hidden=!0},a.addEventListener("click",()=>{l.hidden=!1,go(l)}),o.addEventListener("click",()=>l.hidden=!0)}const i=()=>{for(const e of document.querySelectorAll(".panelRestore,#trainingRestore,#fishingBadge,#fpvRestore,#routeBadge"))bw(e)};i(),new MutationObserver(e=>{i();for(const t of e)if(t.type==="attributes"&&t.attributeName==="class"&&["mainNav","gpsPanel"].includes(t.target.id))for(const n of document.querySelectorAll(".panelRestore,#trainingRestore,#fishingBadge,#fpvRestore,#routeBadge"))go(n);else t.type==="attributes"&&!t.target.hidden&&t.target.matches(".panelRestore,#trainingRestore,#fishingBadge,#fpvRestore,#routeBadge")&&go(t.target)}).observe(document.body,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["hidden","class"]})}function ww(){function i(){const s=document.querySelector("#sceneSettings form");if(!s||s.dataset.paged||!s.querySelector("#netRecordings")||!s.querySelector("#boat6SGT"))return;s.dataset.paged="true";const r=document.createElement("div");r.className="settingsPages",r.innerHTML='<div class="settingsPageTabs" role="group" aria-label="Раздел настроек"></div>';const o=["Кораблик","Камера","Звук","Подсак","Версия"],a=o.map((g,v)=>{const p=document.createElement("section");p.className="settingsPage",p.dataset.settingsPage=v,r.append(p);const m=document.createElement("button");return m.type="button",m.textContent=g,m.onclick=()=>c(v),r.firstElementChild.append(m),p});for(const g of[...s.children]){if(g.matches("h2,button"))continue;let v=g.matches(".speedVersionSetting,.turnSetting")?0:g.matches(".voiceSetting")||g.querySelector("#dragSound")?2:g.id==="netRecordings"?3:1;a[v].append(g)}const l=[...s.children].find(g=>g.matches("button:not(.windowFold):not(.settingsFold)"));l&&a[0].append(l),s.append(r);function c(g){a.forEach((v,p)=>v.hidden=p!==g),r.querySelectorAll(".settingsPageTabs button").forEach((v,p)=>v.setAttribute("aria-pressed",String(p===g)))}c(0);const d=s.querySelector("#netRecordings");d.open=!0;const u=[...d.querySelectorAll("[data-tier]")],h=document.createElement("select");h.setAttribute("aria-label","Вариант записи команды Подсак"),["Спокойный","Настойчивый","Громкий"].forEach((g,v)=>h.add(new Option(g,v)));const f=()=>u.forEach((g,v)=>g.hidden=v!==Number(h.value));h.onchange=f,d.querySelector("summary").after(h),f()}function e(){const s=document.getElementById("fishingResults"),r=s?.querySelector(".catchGallery");if(!r||r.dataset.paged)return;r.dataset.paged="true";let o=0;const a=document.createElement("div");a.className="menuPager",a.innerHTML='<button type="button" aria-label="Предыдущие результаты">←</button><output></output><button type="button" aria-label="Следующие результаты">→</button>',r.after(a);const l=a.querySelectorAll("button");function c(){const d=[...r.children],u=innerWidth>700&&innerHeight>500?4:innerWidth>500?2:1,h=Math.max(1,Math.ceil(d.length/u));o=Math.min(o,h-1),d.forEach((f,g)=>f.classList.toggle("menuPageHidden",g<o*u||g>=(o+1)*u)),a.hidden=h<=1,a.querySelector("output").textContent=o+1+" / "+h,l[0].disabled=o===0,l[1].disabled=o===h-1,r.style.setProperty("--result-columns",Math.min(u,2))}l[0].onclick=()=>{o--,c()},l[1].onclick=()=>{o++,c()},new MutationObserver(()=>{o=0,c()}).observe(r,{childList:!0}),window.addEventListener("resize",c),c()}function t(s,r){const o=document.querySelector(s);if(!o||o.dataset.pageList)return;o.dataset.pageList="true";let a=0,l=0;const c=document.createElement("div");c.className="menuPager",c.innerHTML='<button type="button" aria-label="Предыдущая страница списка">←</button><output></output><button type="button" aria-label="Следующая страница списка">→</button>',o.after(c);const d=c.querySelectorAll("button");function u(){const h=[...o.children],f=Math.max(1,Math.ceil(h.length/r));s===".routeRows"&&h.length>l&&(a=f-1),l=h.length,a=Math.max(0,Math.min(a,f-1)),h.forEach((g,v)=>g.classList.toggle("menuPageHidden",v<a*r||v>=(a+1)*r)),c.hidden=f<=1,c.querySelector("output").textContent=a+1+" / "+f,d[0].disabled=a===0,d[1].disabled=a===f-1}d[0].onclick=()=>{a--,u()},d[1].onclick=()=>{a++,u()},new MutationObserver(u).observe(o,{childList:!0}),u()}function n(){t(".routeRows",1),t(".depthPointList>div",4)}i(),e(),n(),new MutationObserver(()=>{i(),e(),n()}).observe(document.body,{childList:!0,subtree:!0})}const dc=(i,e,t)=>i<t.right&&i+e>t.left;function Ew(i,e,t,n,s,r=null){const o=[32,28,24],a=[];for(const h of[1,2,3,4]){const f=Math.min(i-16,h===1?112:h*116+12);a.push({x:8,w:f,cols:h,center:!1})}const l=s[0],c=s[1];if(l&&c&&c.left-l.right>180){const h=Math.min(440,c.left-l.right-16);for(const f of[2,3,4])a.push({x:l.right+8,w:h,cols:f,center:!0})}let d=null,u=1/0;for(const h of a){const f=Math.max(8,...n.filter(v=>v.width&&v.height&&v.top<e*.6&&dc(h.x,h.w,v)).map(v=>v.bottom+6));let g=e-8;for(const v of s)v&&dc(h.x,h.w,v)&&(g=Math.min(g,v.top-8));r&&dc(h.x,h.w,r)&&(g=Math.min(g,r.top-6));for(const v of o){const p=Math.ceil(t/h.cols),m=48+p*v+Math.max(0,p-1)*3;if(m>g-f)continue;const x=h.cols*1e4+(32-v)*300+h.w+f*.1;x<u&&(d={x:h.x,y:f,width:h.w,columns:h.cols,row:v,height:m},u=x)}}return d||{x:8,y:8,width:Math.max(240,i-16),columns:4,row:24,height:48+Math.ceil(t/4)*27}}function Tw(){const i=document.getElementById("mainNav");if(!i)return;const e=document.createElement("details"),t=document.createElement("details");e.open=!0,e.className="navGroup quickNavGroup",t.className="navGroup menuNavGroup",e.innerHTML='<summary hidden>Рыбалка</summary><div class="navGroupItems"></div>',t.innerHTML='<summary>Меню игры</summary><div class="navGroupItems"></div>';const n=e.querySelector(".navGroupItems"),s=t.querySelector(".navGroupItems");i.append(t,e);const r=document.getElementById("navPoints");r&&(r.hidden=!0);const o=["navOnline","navDepthMap","navSonar","navPoints","navRoute","navLakes","navSector","navRig","navTrolling","navFloatFishing","navSilverCarp","navSeaFishing"];function a(){if(!i.getBoundingClientRect().width)return;const u=m=>{const x=document.getElementById(m);if(!x)return null;const _=x.getBoundingClientRect();return _.width&&_.height?_:null},h=["remoteExtras","cameraView","cameraZoom","mobileBar","timeOfDay","gpsPanel","pilotPanel"].map(u).filter(Boolean),f=["throttle","steer"].map(u).filter(Boolean),g=t.open?t:e,v=[...g.querySelectorAll("button")].filter(m=>!m.hidden).length,p=Ew(innerWidth,innerHeight,v,h,f,u("premiumTelemetry"));i.style.setProperty("top",p.y+"px","important"),i.style.setProperty("left",p.x+"px","important"),i.style.setProperty("right","auto","important"),i.style.setProperty("width",p.width+"px","important"),i.style.setProperty("transform","none","important"),i.style.setProperty("--nav-columns",p.columns),i.style.setProperty("--nav-row",p.row+"px"),i.dataset.columns=p.columns}function l(){for(const d of o){const u=document.getElementById(d);u&&u.parentElement!==n&&n.append(u)}for(const d of[...i.children])d.tagName==="BUTTON"&&!d.classList.contains("panelFold")&&s.append(d);a()}t.querySelector("summary").addEventListener("click",d=>{d.preventDefault(),t.open=!t.open,e.open=!t.open,i.classList.toggle("navGameOpen",t.open),a()}),l(),new MutationObserver(l).observe(i,{childList:!0}),new MutationObserver(a).observe(i,{attributes:!0,attributeFilter:["class"]}),window.addEventListener("resize",a);const c=new ResizeObserver(a);for(const d of["throttle","steer","remoteExtras","premiumTelemetry","cameraView","cameraZoom"]){const u=document.getElementById(d);u&&c.observe(u)}return{fit:a}}function Aw(){const i=new WeakSet;function e(){for(const t of document.querySelectorAll(".quickRigStatus,#rigStatus")){if(i.has(t))continue;i.add(t);let n;const s=()=>{clearTimeout(n),t.hidden=!t.textContent.trim(),t.hidden||(n=setTimeout(()=>t.hidden=!0,1e3))};new MutationObserver(s).observe(t,{childList:!0,characterData:!0,subtree:!0}),s()}}e(),new MutationObserver(e).observe(document.body,{childList:!0,subtree:!0})}const Pn=mb(),Rw=nb();let Fp=()=>{},rs=!1,Lt=null,Pt=null,Us=null,xt=null,dt=null,Op=null;const Cs=document.createElement("p");Cs.id="startupStatus";Cs.setAttribute("role","status");Cs.textContent="Выберите кораблик. Подготовка 3D идёт в фоне…";document.querySelector(".loadcard").prepend(Cs);function ni(){const i=bt===1?lt.single.length:lt.left.length||lt.right.length;Cr.disabled=!rs||!(i||lt.spinner.length||Lt?.hasLoaded()||Pt?.attached||xt?.engine.carrier),Cr.textContent=rs?"▶ Начать плавание":"Подготовка 3D…";const e=document.getElementById("resumeSavedGame");e&&(e.disabled=!rs)}setTimeout(()=>{NS().then(i=>{Fp=i,rs=!0,Cs.textContent="3D готово. Выберите кораблик и загрузите прикормку.",ni(),qp()}).catch(i=>{Cs.setAttribute("role","alert"),Cs.textContent="Не удалось подготовить 3D: "+i.message+". Выбор кораблика работает. Для плавания откройте CamaraD-START.html в браузере с WebGL2 и аппаратным ускорением.",ni()})},0);let Eu=0,Tu=0;const Cw=Jp({getQuality:()=>window.sceneDiagnostics?.graphicsQuality?.name||"Высокое"}),X={model:"v5",length:.8,maxSpeed:6,x:0,z:8,a:0,speed:0,yawRate:0,lean:0,motorPower:0,grounded:!1},ci=[];fb(X);const Bp=VM(X,()=>jt()),Zt={gas:0,steer:0,cruiseAdjust:0},wn={gas:0,steer:0};let Ct=0,ar=0,Au=0,ro=0,Ru=!1;const yt=Array(31).fill(null);tl.forEach((i,e)=>yt[e]=ad(i));let zt=1,et=null,En=0,Tt="idle",yn=null,Wn=0;const Lo=document.getElementById("gpsStatus");function gn(i){return i===0?"H":"№ "+i}function Wt(i){document.getElementById("gpsSelected").textContent=gn(zt),document.getElementById("gpsGo").disabled=!yt[zt],document.getElementById("gpsSave").disabled=zt===0,i?Lo.textContent=i:Lo.textContent=(et?"Автопилот → "+gn(En)+" · ":"")+(yt[zt]?"Точка "+gn(zt)+" сохранена":"Точка "+gn(zt)+" не сохранена")}let Ps=0,Ls="left";const cs=document.createElement("select");cs.id="autoBunker";cs.setAttribute("aria-label","Бункер для автопилота");cs.innerHTML='<option value="left">Разгрузить левый</option><option value="right">Разгрузить правый</option><option value="both">Разгрузить оба</option><option value="none">Не разгружать бункеры</option>';cs.hidden=!0;document.getElementById("gpsUnload").append(cs);const os=document.createElement("fieldset");os.id="bunkerChoices";os.innerHTML='<legend>Разгрузка на точке</legend><div><button type="button" data-unload="left" aria-pressed="true">Левый</button><button type="button" data-unload="right" aria-pressed="false">Правый</button><button type="button" data-unload="both" aria-pressed="false">Оба</button><button type="button" data-unload="none" aria-pressed="false">Без сброса</button></div>';document.getElementById("gpsUnload").append(os);function zo(i){Ls=i,cs.value=i;for(const e of os.querySelectorAll("button"))e.setAttribute("aria-pressed",String(e.dataset.unload===i))}cs.onchange=()=>zo(cs.value);os.onclick=i=>{const e=i.target.closest("[data-unload]");e&&zo(e.dataset.unload)};const ud=document.createElement("label");ud.className="spinnerSetting";ud.innerHTML='<input type="checkbox" id="autoSpinner"> Вертушка на точке · 6 м';document.getElementById("gpsUnload").append(ud);let Ui=!1;document.getElementById("autoSpinner").onchange=i=>Ui=i.target.checked;function Pw(i,e,t=!1){const n="Прибыл на точку "+(i===0?"H":"№ "+i);let s=e==="left"?"Разгружаю левый бункер":e==="right"?"Разгружаю правый бункер":e==="single"?"Разгружаю бункер":e==="both"?"Разгружаю оба бункера":"Бункеры не разгружаются";return t&&(s=e?s+" и включаю вертушку":"Включаю вертушку · разброс до 6 м"),document.getElementById("arrivalTitle").textContent=n,document.getElementById("arrivalDetail").textContent=s,document.getElementById("arrivalNotice").classList.add("show"),Ps=performance.now()+6500,n+". "+s}function sl(i){
 if(!bt||Vt[i]||!lt[i])return false;
 const silver=xt?.engine.carrier?.side===i;
 const tackle=Lt?.engine.loaded[i];
 if(!lt[i].length&&!tackle&&!silver){
 const msg=(i==="right"?"Правый бункер":i==="left"?"Левый бункер":"Бункер")+" пуст";
 Wt(msg);Pn.say(msg);return false
 }
 return(nl(yt,X.x,X.z,Lt?.engine.loaded[i]||xt?.engine.carrier?.side===i?"rig":"bait"),Vt[i]=!0,Pn.say(i==="left"?"Левый бункер разгружен":i==="right"?"Правый бункер разгружен":"Бункер разгружен"),Lt?.deploy(i,X),xt?.deployFromBoat(i,X),nn.push({side:i,gearType:silver?"Толстолобик":tackle?.bait,age:0,x:X.x,z:X.z,a:X.a,food:[...lt[i]]}),lt[i].length=0,document.getElementById(i+"Contents").textContent="Пустой",Or(),Un(),!0)}function Lw(){const i=En;if(dt?.active){et=null,Wn=0,Tt=i===0?"idle":"unloading",X.speed=X.yawRate=X.motorPower=Ct=0,jt(),Pn.say(i===0?"Прибыл на домашнюю точку":"Прибыл на рабочую точку номер "+i),dt.arrived(i),Wt(i===0?"Маршрутное задание выполнено":"Выполняю маршрутное задание · "+gn(i));return}if(i===0){Pn.say("Прибыл на домашнюю точку"),qn("Кораблик прибыл домой · точка H"),document.getElementById("arrivalTitle").textContent="Кораблик вернулся домой",document.getElementById("arrivalDetail").textContent="Точка H · маршрут завершён",document.getElementById("arrivalNotice").classList.add("show"),Ps=performance.now()+6e3;return}Pn.say("Прибыл на рабочую точку номер "+i);let e=null;const n=(Ls==="none"?[]:bt===1?["single"]:Ls==="both"?["left","right"]:[Ls]).filter(r=>!Vt[r]&&(lt[r].length>0||Lt?.engine.loaded[r]||xt?.engine.carrier?.side===r));n.forEach(sl),e=n.length===2?"both":n[0]||null;const s=Ui&&ol();Pw(i,e,s),et=null,Tt="unloading",Wn=performance.now()+(s?3800:3300),X.speed=0,X.yawRate=0,Ct=0,jt(),Wt("Прибыл на "+gn(i)+" · разгрузка · затем домой")}function qn(i){dt?.stop(i),et=null,Tt="idle",Wn=0,yn=null,X.yawRate=0,X.speed=0,X.motorPower=0,Ct=0,jt(),Wt(i||"Автопилот остановлен")}function rl(i,e=!1){return!e&&dt?.active&&qn("Маршрут прерван: выбран другой переход"),document.getElementById("arrivalNotice").classList.remove("show"),Ps=0,yt[i]?Co(yt[i].x,yt[i].z)?id(X.x,X.z,yt[i].x-X.x,yt[i].z-X.z).hit?(Wt("Путь перекрыт берегом или камышом. Подведите кораблик ко входу в заводь и отправьте снова."),!1):(et={...yt[i]},En=i,Tt=i===0?"return":"outbound",yn={x:X.x,z:X.z},Wn=0,Ct=0,jt(),Wt("Автопилот: движение к "+gn(i)),!0):(Wt("Точка находится на берегу или в камыше — выберите свободную воду"),!1):(Wt("Сначала сохраните точку "+gn(i)),!1)}function Iw(){if(id(X.x,X.z,he.x-X.x,he.z-X.z).hit){qn("Камыш на пути домой. Выйдите на свободную воду и нажмите «Домой».");return}et={...he},En=0,Tt="return",yn={x:X.x,z:X.z},Wn=0,document.getElementById("arrivalTitle").textContent="Возвращаюсь домой",document.getElementById("arrivalDetail").textContent="Цель H · автоматический возврат",document.getElementById("arrivalNotice").classList.add("show"),Ps=performance.now()+3200,Wt("Автопилот: возвращение домой · H")}document.getElementById("gpsPrev").onclick=()=>{zt=Math.max(0,zt-1),Wt()};document.getElementById("gpsNext").onclick=()=>{zt=Math.min(30,zt+1),Wt()};document.getElementById("gpsSave").onclick=()=>{if(zt!==0){if(!Co(X.x,X.z,.1)){Wt("Оставьте немного места между корабликом и камышом перед сохранением точки");return}yt[zt]={x:X.x,z:X.z,depth:as(X.x,X.z),delivered:!1},Wt("Сохранена "+gn(zt)+" · "+Math.round(Math.hypot(X.x-he.x,X.z-he.z))+" м от берега"),dt?.refresh()}};document.getElementById("gpsGo").onclick=()=>rl(zt);document.getElementById("gpsHome").onclick=()=>rl(0);document.getElementById("gpsStop").onclick=()=>qn();function Dw(){const i=document.getElementById("gpsMap"),e=i.getContext("2d"),t=i.width,n=i.height;e.clearRect(0,0,t,n),e.fillStyle="#16495a",e.fillRect(0,0,t,n);const s=(a,l)=>[12+(a+220)/500*(t-24),n-12-l/520*(n-24)];e.beginPath(),gt.forEach((a,l)=>{const c=s(a[0],a[1]);l===0?e.moveTo(...c):e.lineTo(...c)}),e.closePath(),e.fillStyle="#17566a",e.fill(),e.strokeStyle="#d1a86b",e.lineWidth=1.8,e.stroke();for(const a of[Qa,el])e.beginPath(),a.forEach((l,c)=>{const d=s(...l);c===0?e.moveTo(...d):e.lineTo(...d)}),e.strokeStyle="#b4b454",e.lineWidth=3.5,e.stroke();e.font="bold 10px sans-serif",e.textAlign="center";for(let a=0;a<yt.length;a++){if(!yt[a])continue;const[l,c]=s(yt[a].x,yt[a].z);e.beginPath(),e.arc(l,c,a===0?4:3,0,Math.PI*2),e.fillStyle=a===zt?"#ffe17e":"#f4f4ef",e.fill(),e.fillStyle="#fff",e.fillText(gn(a),l+12,c-4)}if(et){const a=s(X.x,X.z),l=s(et.x,et.z);e.strokeStyle="#f5d477",e.lineWidth=1.5,e.setLineDash([4,3]),e.beginPath(),e.moveTo(...a),e.lineTo(...l),e.stroke(),e.setLineDash([])}const[r,o]=s(X.x,X.z);e.save(),e.translate(r,o),e.rotate(X.a),e.fillStyle="#ff8738",e.beginPath(),e.moveTo(0,-7),e.lineTo(-4,5),e.lineTo(4,5),e.closePath(),e.fill(),e.restore(),e.fillStyle="#e6f6f4",e.textAlign="left",e.font="9px sans-serif",e.fillText("520 м",5,11),e.fillText("Берег",5,n-4)}const Xn=document.getElementById("loading"),Cr=document.getElementById("start"),lt={left:[],right:[],single:[],spinner:[]};let bt=null,cn=!1,ki=0;const nn=[];let qa=0,Xa=0;const Vt={left:!1,right:!1,single:!1};function ol(){return!lt.spinner.length||cn?!1:(nl(yt,X.x,X.z,"spinner"),cn=!0,ki=performance.now()+3e3,Pn.say("Разбрасыватель включён"),nn.push({side:"spinner",age:0,x:X.x,z:X.z,a:X.a,food:[...lt.spinner],path:[{age:0,x:X.x,z:X.z,a:X.a}]}),lt.spinner.length=0,document.getElementById("spinnerContents").textContent="Пустой",Or(),Un(),!0)}document.getElementById("dropSpinner").onclick=ol;function Un(){const i=document.getElementById("dropSpinner");i.disabled=cn||!lt.spinner.length,i.classList.toggle("running",cn),i.setAttribute("aria-label",cn?"Вертушка работает":lt.spinner.length?"Включить вертушку":"Вертушка пуста"),document.getElementById("spinnerReadout").textContent=cn?"Вертушка · работает":"Вертушка · "+(lt.spinner.length?lt.spinner.length+" кг":"пусто"),document.getElementById("dropSingle").hidden=bt!==1,document.getElementById("dropLeft").hidden=bt!==2,document.getElementById("dropRight").hidden=bt!==2,document.getElementById("leftSwitchLabel").hidden=bt!==2,document.getElementById("rightSwitchLabel").hidden=bt!==2,document.getElementById("singleSwitchLabel").hidden=bt!==1;for(const e of["left","right","single"]){const t=document.getElementById(e==="single"?"singleSwitchLabel":e+"SwitchLabel");t.textContent=(e==="single"?"Бункер":e==="left"?"Левый бункер":"Правый бункер")+(xt?.engine.carrier?.side===e?" · толстолобик":"");const n=document.getElementById("drop"+e[0].toUpperCase()+e.slice(1));n.disabled=Vt[e],n.setAttribute("aria-label",Vt[e]?"Бункер открыт":"Открыть "+(e==="single"?"бункер":e==="left"?"левый бункер":"правый бункер")),n.title=n.getAttribute("aria-label")}Op?.update()}for(const i of["left","right","single"])document.getElementById("drop"+i[0].toUpperCase()+i.slice(1)).addEventListener("click",()=>{sl(i)});for(const[i,e,t,n]of[["navLights","navDial","navPercent","nav"],["headLights","headDial","headPercent","head"]])document.getElementById(i).addEventListener("input",s=>{const r=Number(s.target.value)/100;n==="nav"?qa=r:Xa=r,document.getElementById(e).style.setProperty("--angle",-135+r*270+"deg"),document.getElementById(t).textContent=Math.round(r*100)+"%"});const zi=document.getElementById("choiceStep"),ii=document.getElementById("baitStep");let dd=!1;window.addEventListener("camarad-lake-change",()=>dd=!0);let Di=6,Hi=!1,Ln=null,kp=0,Ur=null,al=!1;const ds=document.createElement("button");ds.id="resumeSavedGame";ds.type="button";ds.hidden=!0;ds.textContent="▶ Продолжить сохранённую игру";ds.onclick=()=>{!rs||!Ur||(al=!0,qp())};zi.prepend(ds);function Fr(){Ur=null,al=!1,ds.hidden=!0}const Nn=HS({onConfirm:i=>{hd(i),Nn.element.hidden=!0,ii.hidden=!1,ni()},onBack:()=>{Nn.element.hidden=!0,zi.hidden=!1,ii.hidden=!0,bt=null}});function hd(i){const e=hp(i);e&&(Di=e.id,yt[0]={...he},Object.assign(X,{x:he.x,z:he.z,a:0,speed:0,yawRate:0}),et=null,Tt="idle",Ct=0,jt(),document.getElementById("navSector").textContent="⌖ Сектор "+Di,Wt("Домашняя точка H · сектор "+Di))}const ll=document.createElement("button");ll.id="navSector";ll.textContent="⌖ Сектор 6";document.getElementById("mainNav").append(ll);ll.onclick=()=>{cl(),Xn.classList.remove("hidden"),zi.hidden=!0,ii.hidden=!0,Nn.element.hidden=!1};function Ho(i,e=!1,t=i===1?"mono":"v5"){const keep=!e&&bt===i&&X.model===t&&!Ur&&!Hi;if(!e&&!Hi&&Lt){Lt.engine.deployed=[];Lt.engine.reeling=false}e||Fr(),xt?.engine.carrier&&(i===1?xt.engine.carrier.side="single":xt.engine.carrier.side==="single"&&(xt.engine.carrier.side="left")),X.model=t,X.length=t==="chinese"?.4:.8,Bp.apply(),document.getElementById("throttle").setAttribute("aria-label","Круиз-контроль: внизу ноль, вверху "+X.maxSpeed+" метров в секунду. Скорость сохраняется после отпускания."),keep||Lt?.resetLoaded(),bt=i,os.querySelector("[data-unload=right]").hidden=i===1,os.querySelector("[data-unload=both]").hidden=i===1,os.querySelector("[data-unload=left]").textContent=i===1?"Бункер":"Левый",i===1&&["right","both"].includes(Ls)&&zo("left"),cn=!1,ki=0,nn.length=0;for(const n of Object.keys(Vt))Vt[n]=!1;Un(),zi.hidden=!0,ii.hidden=!e,Nn.element.hidden=e,document.getElementById("boatload").dataset.model=t,document.querySelector(".loadingHull").src=t==="v5"?"./boat-loading.svg":t==="chinese"?"./boat-loading-chinese.svg":"./boat-loading-mono.svg",document.querySelector(".singleLogo").textContent=t==="chinese"?"D12":"MONO",document.getElementById("headLights").disabled=t==="chinese",document.getElementById("referenceBoat").src=t==="chinese"?"./boat-choice-chinese.png":i===1?"./boat-choice-1.png":"./boat-choice-2.png",document.getElementById("twoHull").hidden=i===1,document.getElementById("singleHull").hidden=i===2,Vi.reset(),document.getElementById("choiceSummary").textContent=t==="chinese"?"Компактный кораблик · 40 см · 0,5 м/с. Один бункер.":i===1?"CamaraD Mono V2 — один бункер. Загрузите прикормку.":"CamaraD Speed V5 — два бункера. В каждый можно положить свою прикормку.";if(!keep)for(const n of Object.keys(lt))lt[n].length=0,document.getElementById(n+"Contents").textContent="Пустой";Cr.disabled=!0,Or(),Lt?.render(),ni()}document.querySelectorAll("[data-count]").forEach(i=>i.addEventListener("click",()=>Ho(Number(i.dataset.count))));document.querySelectorAll(".modelRef[data-count]").forEach(i=>i.addEventListener("keydown",e=>{e.target===i&&(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),i.click())}));document.getElementById("backChoice").addEventListener("click",()=>{Vi.reset(),zi.hidden=!0,ii.hidden=!0,Nn.element.hidden=!1,Cr.disabled=!0});const Vi=zS({step:ii,onLoad:fd});function Or(){for(const i of["left","right","single","spinner"]){const e=document.getElementById(i+"Food");if(!e)continue;const t=lt[i],before=Number(e.dataset.kg||0);
 e.dataset.kg=t.length;e.replaceChildren();
 const icon=e.closest(".hopper")?.querySelector(".rigBadge");
 if(icon)icon.dataset.caption=t.length?t.length+" кг + снасть":"Снасть";
 if(t.length)document.getElementById(i+"Contents").textContent=t.length+" кг";
 const rows=Math.min(7,2*t.length+1);
 for(let n=0;n<(t.length?rows*8:0);n++){const s=document.createElement("span");s.className="foodDot";const row=Math.floor(n/8),col=n%8;
 const r=t[(n*5+row+col%3)%t.length]||"";
 if(before<t.length&&row>=rows-2)s.classList.add("fresh");s.style.background=r.includes("Кукуруза")?"radial-gradient(circle at 30% 25%,#ffe86c,#e6a000)":r.includes("Горох")?"radial-gradient(circle at 30% 25%,#c1db71,#46752e)":r.includes("Бойлы")?"radial-gradient(circle at 30% 25%,#d67b54,#87311c)":"radial-gradient(circle at 30% 25%,#f0c57a,#80602d)",s.style.left=col*12.3+(row%2)*2.1+1.25*Math.sin(n*17)+"%",s.style.top=84-row*13.4+2.6*Math.cos(n*23)+"%",e.appendChild(s)}}Un()}function fd(i,e,t){return!bt||!lt[i]||i!=="spinner"&&bt===1!=(i==="single")?!1:(lt[i].push((t+" "+e).trim()),document.getElementById(i+"Contents").textContent="Загружено",Or(),ni(),Un(),!0)}document.getElementById("clearBaits").addEventListener("click",()=>{Vi.reset();for(const i of Object.keys(lt))lt[i].length=0,document.getElementById(i+"Contents").textContent="Пустой";Or(),ni()});Cr.addEventListener("click",()=>{rs&&(Fr(),Ln&&qn("Подготовка кораблика применена"),Hi=!0,Ln=null,Yn.hidden=!0,Vi.reset(),Xn.classList.add("hidden"),gr())});const Yn=document.createElement("button");Yn.id="closeSetup";Yn.type="button";Yn.textContent="−";Yn.setAttribute("aria-label","Свернуть меню и вернуться в игру");Yn.hidden=!0;document.querySelector(".loadcard").prepend(Yn);function cl(){Fr(),!(!Hi||Ln)&&(kp=performance.now(),Ln=JSON.parse(JSON.stringify({boat:X,bunkerCount:bt,bins:lt,opened:Vt,points:yt,sectorId:Di,cruise:Ct,selectedPoint:zt,preferredBunker:Ls,autoSpinner:Ui,autoTarget:et,autoPoint:En,autoPhase:Tt,autoStart:yn,autoReturnAt:Wn,spinnerRunning:cn,spinnerEndsAt:ki,releaseEffects:nn,wake:ci,fishing:Lt?.snapshot(),trolling:Pt?.snapshot(),route:dt?.snapshot(),routeRuntime:dt?{steps:dt.engine.steps,index:dt.engine.index,status:dt.engine.status,wait:dt.engine.wait,returnHome:dt.engine.returnHome,message:dt.engine.message}:null})),Yn.hidden=!1)}function zp(){if(!Ln)return;const i=Ln,e=performance.now()-kp;Ln=null,Ho(i.bunkerCount,!0,i.boat.model),hp(i.sectorId),Di=i.sectorId,Nn.select(Di),document.getElementById("navSector").textContent="⌖ Сектор "+Di,Object.assign(X,i.boat),yt.splice(0,yt.length,...i.points);for(const t of Object.keys(lt))lt[t].splice(0,lt[t].length,...i.bins[t]),document.getElementById(t+"Contents").textContent=lt[t].length?"Загружено":"Пустой";Object.assign(Vt,i.opened),Lt?.restore(i.fishing),Pt?.restore(i.trolling),Us?.update(),dt&&(dt.stop(),dt.restore(i.route),i.routeRuntime&&Object.assign(dt.engine,i.routeRuntime),dt.refresh()),Ct=i.cruise,zt=i.selectedPoint,zo(i.preferredBunker),Ui=i.autoSpinner,document.getElementById("autoSpinner").checked=Ui,et=i.autoTarget,En=i.autoPoint,Tt=i.autoPhase,yn=i.autoStart,Wn=i.autoReturnAt?i.autoReturnAt+e:0,cn=i.spinnerRunning,ki=i.spinnerEndsAt?i.spinnerEndsAt+e:0,nn.splice(0,nn.length,...i.releaseEffects),ci.splice(0,ci.length,...i.wake),Object.assign(X,i.boat),Vi.reset(),Or(),Lt?.render(),Un(),jt(),Xn.classList.add("hidden"),Yn.hidden=!0,Wt("Вернулись в игру · изменения подготовки отменены")}Yn.onclick=zp;Xn.addEventListener("keydown",i=>{i.key==="Escape"&&Ln&&(i.preventDefault(),i.stopPropagation(),zp())});const Nw=document.getElementById("step"),Uw=document.getElementById("instruction");function gr(){Nw.textContent="АВТОПИЛОТ",Uw.textContent="Выберите GPS-точку или управляйте вручную."}function pd(){Fr(),Ln=null,Hi=!1,Yn.hidden=!0,dt?.stop("Начата новая игра"),Pt?.reset(),Us?.update(),Nn.element.hidden=!0,Lt?.reset(),Vi.reset(),cn=!1,ki=0,nn.length=0,xt&&(xt.engine.carrier=null,xt.engine.anchor=null),et=null,Tt="idle",Wn=0,yn=null,zt=0,yt.fill(null),tl.forEach((i,e)=>yt[e]=ad(i)),Wt("Точки 1, 2 и 3 сохранены"),Xn.classList.remove("hidden"),zi.hidden=!1,ii.hidden=!0,bt=null;for(const i of Object.keys(Vt))Vt[i]=!1;Un();for(const i of Object.keys(lt))lt[i].length=0,document.getElementById(i+"Contents").textContent="Пустой";Cr.disabled=!0,Ct=0,jt(),X.x=he.x,X.z=he.z,X.a=0,X.speed=0,X.yawRate=0,X.lean=0,ci.length=0,ar=0,Au=0,ro=0,Ru=!1,document.getElementById("finish").classList.remove("show"),gr(),Gi(!0)}function Fw(){const i=document.getElementById("autoDistance"),e=(!!et||Tt==="unloading")&&Xn.classList.contains("hidden");if(i.classList.toggle("visible",e),e){const t=et?Math.hypot(et.x-X.x,et.z-X.z):0;document.getElementById("autoMeters").textContent=Tt==="unloading"?"Разгрузка":Math.round(t)+" м",document.getElementById("autoPointLabel").textContent=Tt==="return"?"Возвращение домой → H":Tt==="unloading"?"На точке "+gn(En):"Автопилот → "+gn(En),i.querySelector("small").textContent=Tt==="unloading"?"Бункер открывается":Tt==="return"?"до домашней точки · H":"до точки "+gn(En)}}function Hp(i){if(Ow(),cn&&performance.now()>=ki&&(cn=!1,Pn.say("Разбрасыватель выключен"),Un()),!Xn.classList.contains("hidden")||document.getElementById("sceneSettings")?.open||document.getElementById("boatPreferences")?.open)return;Cu.active||(Lt?.tick(i),xt?.tick(i,Lt?.engine.active)),dt?.tick(i),Ct=Math.max(0,Math.min(1,Ct+Zt.cruiseAdjust*i*.35)),Zt.cruiseAdjust&&jt();let e=Zt.gas||wn.gas,t=Zt.steer||wn.steer;if((et||Tt==="unloading")&&(Math.abs(e)>.12||Math.abs(t)>.12||Zt.cruiseAdjust)&&qn("Ручное управление · автопилот отключён"),Tt==="unloading"&&Wn&&performance.now()>=Wn&&Iw(),Tt==="unloading"&&(e=0,t=0,Ct=0),et){const h=et.x-X.x,f=et.z-X.z,g=Math.hypot(h,f);if(X.model==="chinese"?g<Math.max(.015,Math.abs(X.speed)*i+.003):kS(g,X.speed))X.x=et.x,X.z=et.z,Lw(),e=0,t=0;else{const v=Math.atan2(h,f),p=Math.atan2(Math.sin(v-X.a),Math.cos(v-X.a));t=Math.max(-1,Math.min(1,p*2.3));const x=(yn?Math.hypot(X.x-yn.x,X.z-yn.z):0)<10?.25:1,_=g<10?.25:1,y=Math.min(x,_);e=X.model==="chinese"?1:BS(g,p,US(p,y),X.maxSpeed)}}const n=e<-.06?e:Math.max(e,Ct);X.motorPower=n,document.getElementById("cruiseValue").textContent=(Ct*X.maxSpeed).toFixed(1)+" м/с";const s=n*X.maxSpeed*(1-(Pt?.load||0));X.speed+=(s-X.speed)*Math.min(1,i*2);const r=et?1:Math.abs(X.speed)<.12?0:Math.min(1,Math.abs(X.speed)/2),o=t*bu*(.5/X.turnRadius)*r*Math.sign(X.speed||1);X.yawRate=et?FS(t,X.speed,X.yawRate,i,X.turnRadius):X.yawRate+(o-X.yawRate)*Math.min(1,i*3.5),X.a+=(X.yawRate+(Pt?.pull||0)*Math.max(.35,Math.min(1,Math.abs(X.speed))))*i;const a=t*.025*r;X.lean+=(a-X.lean)*Math.min(1,i*3);const l=Pt?.sidePull||0;let c=(Math.sin(X.a)*X.speed+Math.cos(X.a)*l)*i,d=(Math.cos(X.a)*X.speed-Math.sin(X.a)*l)*i;const u=id(X.x,X.z,c,d);X.x=u.x,X.z=u.z,X.grounded=u.hit,Cu.active||(Pt?.tick(i,X,he),Us?.update()),u.hit&&(X.speed=0,X.yawRate*=.25,et&&qn("Кораблик упёрся в берег или камыш. Выведите его вручную и отправьте снова.")),Math.abs(X.speed)>.1&&(ro+=Math.hypot(c,d),Eu%.1<i&&ci.unshift({x:X.x-Math.sin(X.a)*1.4,z:X.z-Math.cos(X.a)*1.4,age:0}));for(let h=ci.length-1;h>=0;h--)ci[h].age+=i,ci[h].age>3&&ci.splice(h,1);ar===0&&(X.z>18||ro>11)&&(ar=1,gr()),ar===1&&(Au+=Math.abs(t)*r*i,Au>1.15&&(ar=2,ro=0,gr())),ar===2&&ro>13&&!Ru&&(Ru=!0,gr()),document.getElementById("distance").textContent=Math.max(0,Math.round(Math.hypot(X.x-he.x,X.z-he.z)))+" м",document.getElementById("speed").textContent=Math.abs(X.speed).toFixed(1)+" м/с"+(et||Tt==="unloading"?" · "+Math.round(Math.abs(X.speed)/X.maxSpeed*100)+"%":"")}const dropFrame=new WeakMap();function Vp(i){Ps&&performance.now()>Ps&&(document.getElementById("arrivalNotice").classList.remove("show"),Ps=0);let e=i/1e3,t=Math.min(.04,e-(Tu||e));Tu=e,Eu=e,Hp(t),Fw();try{const n=document.getElementById("hudRange"),s=document.getElementById("hudSpeed"),r=document.getElementById("hudMode"),o=document.getElementById("autoMeters"),a=document.getElementById("autoPointLabel");n.textContent=o&&o.parentElement.classList.contains("visible")?o.textContent:document.getElementById("distance").textContent,s.textContent=document.getElementById("speed").textContent,r.textContent=a&&o.parentElement.classList.contains("visible")?a.textContent.includes("дом")?"ДОМОЙ":"АВТОПИЛОТ":"РУЧНОЙ"}catch{}for(const n of nn){
 const prev=dropFrame.get(n);
 n.age+=prev===undefined?0:Math.min(.16,Math.max(0,e-prev));
 dropFrame.set(n,e)
 }for(;nn.length&&nn[0].age>4;)nn.shift();Fp({floatFishing:xt?.sceneState,boat:X,points:yt,selectedPoint:zt,autoTarget:et,autoPhase:Tt,bins:lt,opened:Vt,bunkerCount:bt,navBrightness:qa,headBrightness:Xa,lake:Br.current.id,releaseEffects:nn,wake:ci,clock:Eu,manualActive:Math.abs(Zt.gas||wn.gas)>.04||Math.abs(Zt.steer||wn.steer)>.04||Math.abs(Zt.cruiseAdjust)>.01,fishing:Lt?.sceneState,trolling:Pt?{...Pt.snapshot(),load:Pt.load,surge:Pt.surge,pull:Pt.pull,motion:Pt.motion}:null},t),Cw.sample(i),zw.update(),Rw.update(Lt?.engine.active),Dw(),Bw(),requestAnimationFrame(Vp)}function jt(){const i=document.getElementById("throttle"),e=i.querySelector(".thumb");e.style.left="50%",e.style.top=80-60*Ct+"%",i.classList.toggle("cruiseEngaged",Ct>.01),i.setAttribute("aria-valuenow",(Ct*X.maxSpeed).toFixed(1))}function Gp(i,e,t){const n=document.getElementById(i),s=n.querySelector(".thumb");let r=null;function o(l){let c=n.getBoundingClientRect(),d=c.left+c.width/2,u=c.top+c.height/2,h=(t?c.height:c.width)*.3,f=l.clientX-d,g=l.clientY-u;t&&(f=0);let v=Math.hypot(f,g),p=v>h?h/v:1;f*=p,g*=p,s.style.left=`calc(50% + ${f}px)`,s.style.top=`calc(50% + ${g}px)`,t?Ct=Math.max(0,Math.min(1,(-g/h+1)/2)):(wn.gas=-g/h,wn.steer=zM(f/h),s.style.left=`calc(50% + ${wn.steer*h}px)`)}n.addEventListener("pointerdown",l=>{r===null&&((et||Tt==="unloading")&&qn("Ручное управление · автопилот отключён"),r=l.pointerId,n.setPointerCapture(r),o(l))}),n.addEventListener("pointermove",l=>{l.pointerId===r&&o(l)});function a(l){l.pointerId===r&&(r=null,t?jt():(wn.gas=0,wn.steer=0,s.style.left="50%",s.style.top="50%"))}n.addEventListener("pointerup",a),n.addEventListener("pointercancel",a),n.addEventListener("lostpointercapture",a)}Gp("throttle","cruiseAdjust",!0);Gp("steer","gas",!1);jt();window.addEventListener("resize",jt);const zn=new Set;function ul(){if(xt?.active){Zt.gas=Zt.steer=Zt.cruiseAdjust=0;return}Zt.gas=(zn.has("w")?1:0)-(zn.has("s")?1:0),Zt.steer=(zn.has("d")?1:0)-(zn.has("a")?1:0),Zt.cruiseAdjust=(zn.has("arrowup")?1:0)-(zn.has("arrowdown")?1:0)}window.addEventListener("keydown",i=>{if(["INPUT","SELECT","TEXTAREA"].includes(i.target.tagName))return;let e=i.key.toLowerCase();["w","a","s","d","arrowup","arrowdown"," "].includes(e)&&(e===" "?(Ct=0,jt()):(zn.add(e),ul()),i.preventDefault())});window.addEventListener("keyup",i=>{zn.delete(i.key.toLowerCase()),ul()});window.addEventListener("blur",()=>{zn.clear(),ul()});const Ua=document.getElementById("reloadBait");function Wp(){return Math.hypot(X.x-he.x,X.z-he.z)<18}function Ow(){const i=Wp();Ua.disabled=!i,Ua.title=i?"Загрузить прикормку и продолжить рыбалку":"Сначала вернитесь домой (не дальше 18 м от точки H)",Ua.style.opacity=i?"1":".48"}Ua.addEventListener("click",()=>{if(Wp()){cl(),cn=!1,ki=0,nn.length=0,et=null,Ct=0,jt(),X.speed=0,X.yawRate=0,X.lean=0;for(const i of Object.keys(Vt))Vt[i]=!1;for(const i of Object.keys(lt))lt[i].length=0,document.getElementById(i+"Contents").textContent="Пустой";Un(),zi.hidden=!0,Nn.element.hidden=!0,ii.hidden=!1,document.getElementById("twoHull").hidden=bt===1,document.getElementById("singleHull").hidden=bt===2,document.getElementById("choiceSummary").textContent=bt===1?"CamaraD Mono V2 — повторная загрузка прикормки.":"CamaraD Speed V5 — повторная загрузка левого и правого бункеров.",Vi.reset(),ni(),Xn.classList.remove("hidden"),Wt("Повторная загрузка прикормки · GPS-точки сохранены")}});document.getElementById("backToBait").addEventListener("click",()=>{cl(),Vi.reset(),Xn.classList.remove("hidden"),zi.hidden=!1,ii.hidden=!0});document.getElementById("reset").addEventListener("click",pd);document.getElementById("again").addEventListener("click",pd);Un();gr();Wt();requestAnimationFrame(Vp);function Bw(){const i=et?Math.hypot(et.x-X.x,et.z-X.z):Math.hypot(X.x-he.x,X.z-he.z),e=Tt==="unloading"?"Разгрузка":et?Tt==="return"?"Возвращение домой":"Движение к точке":"Ожидание";document.getElementById("pilotTarget").textContent=et?gn(En):"Ручное управление",document.getElementById("pilotStage").textContent=e,document.getElementById("pilotDistance").textContent=Math.round(i)+" м",document.getElementById("pilotSpeed").textContent=Math.abs(X.speed).toFixed(1)+" м/с",document.getElementById("hudMode").textContent=Tt==="unloading"?"РАЗГРУЗКА":et?En===0?"ДОМОЙ":"АВТОПИЛОТ":"РУЧНОЙ",document.getElementById("hudRoute").textContent=et?"→ "+gn(En):"H";const t=yn&&et?Math.hypot(et.x-yn.x,et.z-yn.z):1;document.getElementById("pilotProgressFill").style.width=(et?Math.max(0,100*(1-i/t)):0)+"%"}function Gi(i=!1){if(!(dd||!Hi&&Ur&&!al))try{if(Ln){localStorage.setItem("camarad-v5",JSON.stringify({version:1,...Ln,boatModel:Ln.boat.model,navBrightness:qa,headBrightness:Xa,floatFishing:xt?.engine.snapshot()}));return}localStorage.setItem("camarad-v5",JSON.stringify({version:1,runtime:Hw(),points:yt,bins:lt,bunkerCount:bt,boatModel:X.model,navBrightness:qa,headBrightness:Xa,autoSpinner:Ui,sectorId:Di,route:dt?.snapshot(),floatFishing:xt?.engine.snapshot(),trolling:Pt?.snapshot(),fishing:Lt?.snapshot()})),i||(Lo.textContent="Состояние сохранено")}catch{i||(Lo.textContent="Хранилище недоступно")}}function md(i=!1){i||Fr();try{const e=JSON.parse(localStorage.getItem("camarad-v5"));if(!e)return;if(i&&e.runtime?.started&&e.runtime.lake===Br.current.id&&(Ur=e.runtime),Number.isInteger(e.sectorId)&&(Nn.select(e.sectorId),hd(e.sectorId)),Array.isArray(e.points)&&e.points.slice(1,31).forEach((t,n)=>{t&&Number.isFinite(t.x)&&Number.isFinite(t.z)&&Co(t.x,t.z,.1)&&(yt[n+1]=ad(t))}),e.bunkerCount===1||e.bunkerCount===2){Ho(e.bunkerCount,!0,e.boatModel==="chinese"?"chinese":e.bunkerCount===1?"mono":"v5");for(const t of["left","right","single","spinner"])if(Array.isArray(e.bins?.[t]))for(const n of e.bins[t].slice(0,20))typeof n=="string"&&fd(t,n,"")}for(const[t,n]of[["navLights",e.navBrightness],["headLights",e.headBrightness]])if(Number.isFinite(n)){const s=document.getElementById(t);s.value=Math.max(0,Math.min(100,n*100)),s.dispatchEvent(new Event("input"))}typeof e.autoSpinner=="boolean"&&(Ui=e.autoSpinner,document.getElementById("autoSpinner").checked=Ui),dt?.restore(e.route),xt?.engine.restore(e.floatFishing),Lt?.restore(e.fishing),Pt?.restore(e.trolling),Us?.update(),ni(),Wt("Сохранённое состояние восстановлено")}catch{Lo.textContent="Сохранение повреждено — загружены исходные точки"}}const kw=document.getElementById("gpsSave").onclick;document.getElementById("gpsSave").onclick=()=>{kw(),Gi()};document.getElementById("navSave").onclick=()=>Gi();document.getElementById("navLoad").onclick=()=>{cl(),md(),Xn.classList.remove("hidden")};document.getElementById("navRestart").onclick=pd;document.getElementById("navPoints").onclick=()=>document.getElementById("gpsPanel").classList.toggle("expanded");document.getElementById("navSettings").onclick=()=>document.getElementById("sceneSettings").showModal();window.addEventListener("pagehide",Gi);window.addEventListener("blur",()=>{zn.clear(),ul(),wn.gas=0,wn.steer=0});Lt=WS({getBoat:()=>X,getBins:()=>lt,getCount:()=>bt,canLoad:()=>!!bt,onChange:i=>{i&&(Vt[i]=!1,Un()),ni()},onNet:i=>Pn.shoutNet(gp(i)),onHook:()=>{xt?.exit(),window.sceneDiagnostics?.cameraViews.setMode("shore"),window.sceneDiagnostics?.zoomControls.set(43),et||(Ct=0,jt())}});Pt=new ob(Math.random,i=>Pn.say(i));const zw=KM(()=>Pt);Us=db({engine:Pt,getHome:()=>he,onNet:()=>Pn.shoutNet(Pt.requestNet(he)),onRelease:()=>{Pt.attached&&nl(yt,X.x,X.z,"central")},onChange:ni,onSpeak:i=>Pn.say(i)});xt=tb({getCount:()=>bt,onCarry:i=>!bt||Lt?.engine.loaded[i]?!1:(Vt[i]=!1,!0),onTransportChange:()=>{ni(),Un()},onBite:()=>Pn.say("Поклёвка толстолобика"),getDepth:i=>as(i?.x??he.x-3.3,i?.z??17.5),onEnter:()=>{Cu.close(),window.sceneDiagnostics?.zoomControls.set(43),et||(Ct=0,Zt.gas=wn.gas=0,jt())},onExit:()=>{},onCarp:()=>document.getElementById("fishingBadge").click()});Op=kM({engine:xt.engine,getCount:()=>bt,load:i=>xt.loadForBoat(i)});const Br=PM();Lt.engine.selectWeight=(i,e)=>dp(i,Br.current,e);xt.engine.silverWeight=i=>dp(i,Br.current,"silverCarp");for(const i of[Lt.engine,Pt,xt.engine])i.onCatch=e=>{hr(e)&&Br.record(e)};dt=jM({getPoints:()=>yt,getCount:()=>bt,canStart:()=>Xn.classList.contains("hidden")&&!!bt,navigate:i=>rl(i,!0),stopBoat:()=>qn(),onState:i=>{["stopped","completed"].includes(i.status)&&(et||Tt==="unloading")&&qn(i.message||"Маршрутное задание завершено")},act:i=>{const e=bt===1?i.single||i.left||i.right?["single"]:[]:[...i.left?["left"]:[],...i.right?["right"]:[]];for(const t of e)!Vt[t]&&(lt[t].length||Lt.engine.loaded[t]||xt?.engine.carrier?.side===t)?sl(t):Pn.say("Бункер уже разгружен");return i.spinner&&!ol()&&Pn.say("Вертушка пуста"),i.central&&(Pt.attached&&nl(yt,X.x,X.z,"central"),Pt.release(),Us.update()),e.length||i.spinner?3.8:.8}});;(()=>{
const $=id=>document.getElementById(id),q=s=>document.querySelector(s),body=document.body;
const key='camarad.deck.layout',names={hybrid:'Панель + события',bar:'Нижняя панель',side:'Боковое меню',smart:'По ситуации'};
const icons={"House":"<svg aria-hidden=\"true\" width=\"21\" height=\"21\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.85\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\"/><path d=\"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/></svg>","Square":"<svg aria-hidden=\"true\" width=\"21\" height=\"21\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.85\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/></svg>","MapPin":"<svg aria-hidden=\"true\" width=\"21\" height=\"21\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.85\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/></svg>","Gamepad2":"<svg aria-hidden=\"true\" width=\"21\" height=\"21\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.85\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"6\" x2=\"10\" y1=\"11\" y2=\"11\"/><line x1=\"8\" x2=\"8\" y1=\"9\" y2=\"13\"/><line x1=\"15\" x2=\"15.01\" y1=\"12\" y2=\"12\"/><line x1=\"18\" x2=\"18.01\" y1=\"10\" y2=\"10\"/><path d=\"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z\"/></svg>","Fish":"<svg aria-hidden=\"true\" width=\"21\" height=\"21\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.85\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6Z\"/><path d=\"M18 12v.5\"/><path d=\"M16 17.93a9.77 9.77 0 0 1 0-11.86\"/><path d=\"M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33\"/><path d=\"M10.46 7.26C10.2 5.88 9.17 4.24 8 3h5.8a2 2 0 0 1 1.98 1.67l.23 1.4\"/><path d=\"m16.01 17.93-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98\"/></svg>","Camera":"<svg aria-hidden=\"true\" width=\"21\" height=\"21\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.85\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z\"/><circle cx=\"12\" cy=\"13\" r=\"3\"/></svg>","Menu":"<svg aria-hidden=\"true\" width=\"21\" height=\"21\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.85\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 5h16\"/><path d=\"M4 12h16\"/><path d=\"M4 19h16\"/></svg>","X":"<svg aria-hidden=\"true\" width=\"21\" height=\"21\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.85\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/></svg>","Radar":"<svg aria-hidden=\"true\" width=\"21\" height=\"21\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.85\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M19.07 4.93A10 10 0 0 0 6.99 3.34\"/><path d=\"M4 6h.01\"/><path d=\"M2.29 9.62A10 10 0 1 0 21.31 8.35\"/><path d=\"M16.24 7.76A6 6 0 1 0 8.23 16.67\"/><path d=\"M12 18h.01\"/><path d=\"M17.99 11.66A6 6 0 0 1 15.77 16.67\"/><circle cx=\"12\" cy=\"12\" r=\"2\"/><path d=\"m13.41 10.59 5.66-5.66\"/></svg>","Navigation2":"<svg aria-hidden=\"true\" width=\"21\" height=\"21\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.85\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polygon points=\"12 2 19 21 12 17 5 21 12 2\"/></svg>","ArrowDown":"<svg aria-hidden=\"true\" width=\"21\" height=\"21\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.85\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 5v14\"/><path d=\"m19 12-7 7-7-7\"/></svg>"},groups=[['MapPin','GPS'],['Gamepad2','Пульт'],['Fish','Рыбалка'],['Camera','Камера'],['Menu','Меню']];
let layout='hybrid',tab=-1,playing=false,biting=false;
try{const saved=localStorage.getItem(key);if(Object.hasOwn(names,saved))layout=saved}catch{}
const style=document.createElement('style');style.textContent="#cruiseValue,.cruiseReadout{display:none!important}\n#deckLayout{background:#102e3a;color:#fff;padding:9px;border-radius:10px;max-width:100%;width:100%;font-size:15px}\n#deckSetting{display:block;color:#ffda8b;font-size:14px;padding:6px 0}\n#deckSetting select{margin-top:5px}\n#deckHud,#deckHud [hidden]{display:none!important}\nbody.deckPlay #deckHud{display:block!important;position:fixed;inset:0;pointer-events:none;z-index:90;font:600 14px system-ui;color:#f8feff;--safe:max(9px,env(safe-area-inset-bottom));--gold:#ffda87;--glass:rgba(5,28,40,.92)}\nbody.deckPlay :is(#mobileBar,#premiumTelemetry,#timeOfDay,#moonTodayBadge,#cameraZoom,#cameraView,#remoteExtras,#mainNav,#performanceHud,#pilotPanel,#autoDistance,#ui .brand,#ui .bottom .info,#ui .bottom .label,#ui .padDirection:not(.cruiseSign),#cruiseStop,.restore-mainNav,.restore-remoteExtras,.restore-gpsPanel,.restore-premiumTelemetry,.restore-pilotPanel){display:none!important}\nbody.deckPlay #ui .bottom{display:flex!important;position:fixed!important;inset:auto max(14px,env(safe-area-inset-right)) calc(86px + env(safe-area-inset-bottom)) max(14px,env(safe-area-inset-left))!important;align-items:center!important;justify-content:space-between!important;transform:none!important;width:auto!important;pointer-events:none!important;height:clamp(98px,19dvh,142px)!important}\nbody.deckPlay #ui .bottom>.panel{display:block!important;position:static!important;transform:none!important;min-width:0!important;width:auto!important;height:auto!important;padding:0!important;margin:0!important;border:none!important;background:transparent!important;box-shadow:none!important;pointer-events:auto}\nbody.deckPlay #ui #steer,body.deckPlay #ui #throttle{height:clamp(96px,18dvh,138px)!important;max-height:none!important;margin:0!important;touch-action:none}\nbody.deckPlay #ui #steer{width:clamp(96px,18dvh,138px)!important;max-width:none!important}\nbody.deckPlay #ui #throttle{width:56px!important}\nbody.deckPlay #ui #throttle .thumb{width:44px!important;height:26px!important}\n#deckHud button,#deckHud input,#deckHud select,#deckHud nav,#deckHud section{pointer-events:auto;touch-action:manipulation}\n#deckHud button,#deckHud select{display:flex;align-items:center;justify-content:center;gap:6px;border:1px solid #87bdcc57;background:var(--glass);color:white;min-height:44px;min-width:44px;box-shadow:none;padding:6px 10px;border-radius:15px;font:600 14px system-ui;cursor:pointer;margin:0}\n#deckHud button svg{color:var(--gold);flex-shrink:0}\n#deckHud button:active,#deckHud button[aria-expanded=true],#deckHud #dBite,#deckHud button.dGold{background:var(--gold);color:#082230}\n#deckHud button:disabled{opacity:.55}\n#deckHud button[aria-expanded=true] svg,#deckHud button:active svg,#deckHud button.dGold svg,#deckHud #dBite svg{color:inherit}\n#deckHud .dTop{position:absolute;top:max(8px,env(safe-area-inset-top));left:max(10px,env(safe-area-inset-left));right:max(10px,env(safe-area-inset-right));display:flex;align-items:center;justify-content:space-between;gap:4px;max-width:900px;margin:auto}\n#deckHud #dStop{background:#832e34;border-color:#ff9b96}\n#deckHud #dStop svg{color:white;fill:white;width:13px}\n#deckHud #dRead{flex-wrap:nowrap;white-space:nowrap;gap:9px;border-radius:25px;font-size:13px}\n#deckHud #dSpeed{border-left:1px solid #618692;padding-left:9px;color:#85f5d6}\n#deckHud nav{display:flex;position:absolute;bottom:var(--safe);left:50%;transform:translateX(-50%);border-radius:21px;padding:4px;width:min(470px,calc(100vw - 20px));box-sizing:border-box;background:var(--glass);border:1px solid #89cddb50;justify-content:space-evenly}\n#deckHud nav button{flex-direction:column;flex:1;background:transparent;border:none;font-size:12px;gap:3px;padding:5px 0;min-height:52px}\n#deckHud[data-layout=side] nav{left:auto;transform:none;right:max(9px,env(safe-area-inset-right));top:max(66px,calc(env(safe-area-inset-top) + 60px));bottom:auto;width:50px;flex-direction:column;gap:2px;border:none;padding:2px}\n#deckHud[data-layout=side] nav button{min-height:44px}\n#deckHud[data-layout=side] nav span{display:none}\n#deckHud .dQuick{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(6px + var(--safe));display:flex;gap:9px}\n#deckHud[data-layout=smart] nav{background:none;border:none;width:min(310px,94vw);gap:7px;bottom:calc(var(--safe) + 2px)}\n#deckHud[data-layout=smart] nav button{background:var(--glass);min-height:48px;flex-direction:row}\n#deckHud[data-layout=smart] nav button span{display:none}\n#deckHud[data-layout=smart] nav [data-tab=\"1\"]{flex:2.4;background:var(--gold);color:#0a2330}\n#deckHud[data-layout=smart] nav [data-tab=\"1\"] :is(svg,span){display:block;color:inherit}\n#deckHud #dMini{position:absolute;left:12px;top:calc(65px + env(safe-area-inset-top));padding:3px;overflow:hidden;border-radius:14px}\n#deckHud canvas{border-radius:11px;width:clamp(80px,18vw,112px);height:auto}\n#deckHud section{position:absolute;left:50%;transform:translateX(-50%);top:calc(68px + env(safe-area-inset-top));width:min(360px,calc(100vw - 24px));max-height:calc(100dvh - 163px - env(safe-area-inset-top) - env(safe-area-inset-bottom));box-sizing:border-box;overflow:auto;overscroll-behavior:contain;background:#051e2bf7;border:1px solid #8bc6d480;padding:4px 10px 12px;border-radius:18px}\n#deckHud section header{display:flex;justify-content:space-between;align-items:center;color:var(--gold);font-size:16px;padding-left:5px}\n#deckHud section header button{border:0;background:none}\n#deckHud .dGrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}\n#deckHud .dGrid button{border:0;background:#163949;border-radius:11px;font-size:13px}\n#deckHud .dGrid button[aria-pressed=true]{color:#87f4d0;background:#245361}\n#deckHud .dGrid label{font-size:12px;padding:6px 3px;color:#cae2ea}\n#deckHud .dGrid input{width:100%;margin:0;min-height:30px;accent-color:#ffda87;touch-action:pan-y}\n#deckHud .dGrid .dFull{grid-column:1/-1}\n#deckHud .dGrid .dZoom{display:flex;gap:5px}\n#deckHud .dZoom button{flex:1}\n#deckHud[data-layout=side] section{left:auto;right:68px;transform:none;width:min(350px,calc(100vw - 80px))}\nbody.deckPlay #gpsPanel:not(.deckMap){display:none!important}\nbody.deckPlay #gpsPanel.deckMap{display:block!important;position:fixed!important;inset:calc(66px + env(safe-area-inset-top)) auto auto 50%!important;transform:translateX(-50%)!important;width:min(340px,94vw)!important;max-height:calc(100dvh - 150px - env(safe-area-inset-bottom) - env(safe-area-inset-top))!important;overflow:auto!important;z-index:98!important}\nbody.deckPlay #gpsPanel.deckMap #closeMobileGPS{display:block!important}\n#deckHud #dBite{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(var(--safe) + 74px);width:min(260px,calc(100vw - 12px));min-height:50px;font-weight:700}\nbody.deckBiting #fishingPanel,body.deckBiting #fishingBadge{display:none!important}\nbody.deckPlay #arrivalNotice{pointer-events:none}\n@media(max-width:480px){#deckHud #dHome span{display:none}#deckHud #dRead{font-size:12px;gap:6px;padding:5px 8px}#deckHud #dRead svg{display:none}#deckHud nav button{font-size:11px}}\n@media(max-height:510px) and (orientation:landscape){\nbody.deckPlay #ui .bottom{bottom:calc(12px + env(safe-area-inset-bottom))!important}\n#deckHud nav{width:min(380px,calc(100vw - 262px))}\n#deckHud[data-layout=side] nav{right:12px;flex-flow:row wrap;width:104px}\n#deckHud[data-layout=side] nav button{flex:0 0 46px}\n#deckHud section,#deckHud[data-layout=side] section{width:min(365px,calc(100vw - 243px));left:48%;right:auto;transform:translateX(-50%)}\n#deckHud #dBite{bottom:calc(69px + var(--safe))}\n}\n@media(max-width:540px) and (orientation:portrait){\n#deckHud #dBite{bottom:calc(248px + var(--safe));min-height:48px}\n}\n@media(max-height:400px) and (orientation:landscape){\n#deckHud[data-layout=side] nav{flex-wrap:nowrap;width:auto;left:auto;top:calc(56px + env(safe-area-inset-top))}\n#deckHud[data-layout=side] section{top:calc(110px + env(safe-area-inset-top));max-height:calc(100dvh - 186px - env(safe-area-inset-top))}\n}\n#deckHud #deckPilot{color:#b4eace;text-align:center;padding:6px}\nbody.deckPlay #deckHud #dBite[hidden],body.deckPlay #deckHud #dMini[hidden]{display:none!important}\n";document.head.append(style);
const hud=document.createElement('div');hud.id='deckHud';
hud.innerHTML='<div class="dTop"><button id="dHome" aria-label="Домой">'+icons.House+'<span>Домой</span></button><button id="dRead" aria-label="Расстояние, скорость и автопилот">'+icons.Navigation2+'<span id="dRange"></span><span id="dSpeed"></span></button><button id="dStop">'+icons.Square+'Стоп</button></div><button id="dMini" aria-label="Открыть карту" hidden><canvas width="210" height="150"></canvas></button><nav aria-label="Управление корабликом"></nav><div class="dQuick" hidden><button>'+icons.Gamepad2+'Бункеры</button></div><section hidden><header><span></span><button aria-label="Закрыть">'+icons.X+'</button></header><div class="dGrid"></div></section><button id="dBite" hidden>'+icons.Fish+'<span>Подсечь</span></button>';
body.append(hud);
const sheet=hud.querySelector('section'),grid=sheet.querySelector('.dGrid'),quick=hud.querySelector('.dQuick'),nav=hud.querySelector('nav');
const gps=$('gpsPanel');
function close(){tab=-1;sheet.hidden=true;grid.replaceChildren();gps.classList.remove('deckMap','mobileOpen');nav.querySelectorAll('button').forEach(b=>b.setAttribute('aria-expanded','false'))}
function click(id){close();$(id)?.click()}
function map(){close();gps.expandPanel?.();gps.classList.add('deckMap','mobileOpen')}
function build(){
 close();hud.dataset.layout=layout;quick.hidden=layout!=='side';
 nav.innerHTML=groups.map(([ico,t],i)=>'<button data-tab="'+i+'" title="'+t+'" aria-label="'+t+'" aria-expanded="false">'+icons[ico]+'<span>'+t+'</span></button>').join('');
 nav.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>open(i))
}
function control(label,fn,box=grid){const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=fn;box.append(b);return b}
function proxy(id,label){const src=$(id);if(!src)return;const b=control(label||src.textContent,()=>click(id));b.disabled=src.disabled;return b}
function light(id,label){
 const src=$(id);if(!src||src.disabled)return;
 const wrap=document.createElement('label'),span=document.createElement('span'),range=document.createElement('input');
 range.type='range';range.min='0';range.max='100';range.value=src.value;
 function render(){span.textContent=label+' · '+range.value+'%'}
 range.oninput=()=>{src.value=range.value;src.dispatchEvent(new Event('input',{bubbles:true}));render()};render();wrap.append(span,range);grid.append(wrap)
}
function open(n){
 const old=tab;close();if(n===old)return;
 tab=n;sheet.hidden=false;sheet.querySelector('header span').textContent=groups[n][1];
 nav.children[n].setAttribute('aria-expanded','true');
 if(n===0){
 control('Карта и точки',map);proxy('navRoute','Маршрут');proxy('navSonar','Эхолот');proxy('navDepthMap','Глубины');proxy('gpsSave','Сохранить точку');proxy('gpsGo','К точке '+$('gpsSelected').textContent);
 const stat=document.createElement('div');stat.className='dFull';stat.id='deckPilot';grid.append(stat)
 }else if(n===1){
 for(const [id,title] of [['dropSingle','Бункер'],['dropLeft','Левый'],['dropRight','Правый'],['dropSpinner','Вертушка'],['centralRelease','Центр']]){
 const src=$(id);if(!src||src.hidden)continue;
 const b=proxy(id,id==='dropSpinner'?$('spinnerReadout').textContent:title+(src.disabled?' · открыт':''));b.dataset.source=id
 }
 proxy('reloadBait','Загрузить корм');light('navLights','Габариты');light('headLights','Фара')
 }else if(n===2){
 for(const [id,label] of [['navRig','Карповая снасть'],['navFloatFishing','Поплавок'],['navSilverCarp','Толстолобик'],['navTrolling','Троллинг'],['navSeaFishing','Море'],['shareCatch','Мой улов']])proxy(id,label)
 }else if(n===3){
 const select=$('cameraView');
 for(const opt of select.options){
 const b=control(opt.textContent.replace(/^Камера: /,''),()=>{select.value=opt.value;select.dispatchEvent(new Event('change',{bubbles:true}));close()});b.setAttribute('aria-pressed',String(opt.selected))
 }
 const zoom=document.createElement('div');zoom.className='dZoom dFull';grid.append(zoom);
 const keys=[...document.querySelectorAll('#cameraZoom [data-zoom]')];
 for(const src of keys)control(src.textContent,()=>{src.click();[...zoom.children].forEach((b,i)=>b.textContent=keys[i].textContent)},zoom);
 for(const src of document.querySelectorAll('#timeMenu button'))control(src.textContent,()=>{src.click();close()});
 proxy('moonTodayBadge','Фазы Луны')
 }else{
 control('Время суток',()=>{
  grid.replaceChildren();sheet.querySelector('header span').textContent='Время суток';
  for(const src of document.querySelectorAll('#timeMenu button')){
   const b=control(src.textContent,()=>{src.click();close()});
   b.setAttribute('aria-pressed',src.getAttribute('aria-pressed')||'false')
  }
  control('← Меню',()=>{close();open(4)})
 });
 const pinned=['navSettings','navSave','navLoad','navLakes','navSector','navUseful','navTraining','navOnline','shareGame','appVersionButton','navRestart'];
 const labels=['Настройки','Сохранить','Загрузить','Водоём','Сектор','Полезное','Обучение','Онлайн','Поделиться','Обновления','Заново'];
 pinned.forEach((id,i)=>proxy(id,labels[i]));
 for(const el of document.querySelectorAll('#mainNav button[id]'))if(!pinned.includes(el.id)&&!['navPoints','navRoute','navSonar','navDepthMap','navFloatFishing','navSilverCarp','navTrolling','navSeaFishing','navRig'].includes(el.id))proxy(el.id);
 proxy('backToBait','Подготовка')
 }
}
function settings(){
 const page=q('#sceneSettings [data-settings-page="0"]')||q('#sceneSettings form');
 if(!page)return;
 let wrap=$('deckSetting');
 if(!wrap){
 wrap=document.createElement('label');wrap.id='deckSetting';wrap.textContent='Управление на воде';
 const select=document.createElement('select');select.id='deckLayout';select.setAttribute('aria-label','Управление на воде');
 for(const [id,title] of Object.entries(names))select.add(new Option(title,id));
 select.value=layout;select.onchange=()=>{layout=select.value;try{localStorage.setItem(key,layout)}catch{}build();refresh()};
 wrap.append(select)
 }
 if(page!==wrap.parentElement)page.prepend(wrap)
}
function refresh(){
 settings();
 const on=$('loading').classList.contains('hidden')&&!['trainingActive','floatView','fightView','trophyShow','trollingTrophy'].some(k=>body.classList.contains(k));
 if(playing!==on){playing=on;body.classList.toggle('deckPlay',on);close()}
 const smart=layout==='hybrid'||layout==='smart';
 const rig=playing&&smart&&window.simulator?.fishing?.deployed?.find(f=>f.phase==='biting');
 if(biting!==!!rig){
 biting=!!rig;body.classList.toggle('deckBiting',biting);$('dBite').hidden=!biting;if(biting)close()
 }
 if(!playing)return;
 if(rig){const t='Подсечь · удилище '+((rig.rodSlot??0)+1);const el=$('dBite').querySelector('span');if(el.textContent!==t)el.textContent=t}
 const set=(id,value)=>{const el=$(id);if(el&&el.textContent!==value)el.textContent=value};
 set('dRange',$('hudRange').textContent);set('dSpeed',$('hudSpeed').textContent);
 const auto=$('autoDistance').classList.contains('visible');
 set('deckPilot',[$('pilotTarget'),$('pilotStage'),$('pilotDistance')].map(e=>e.textContent).join(' · '));
 $('dMini').hidden=!(layout==='smart'||layout==='hybrid'&&auto)||!sheet.hidden||gps.classList.contains('deckMap')||innerHeight<480;
 if(!$('dMini').hidden){const c=$('dMini').firstElementChild;c.getContext('2d')?.drawImage($('gpsMap'),0,0,c.width,c.height)}
 if(tab===1)for(const b of grid.querySelectorAll('[data-source]'))b.disabled=$(b.dataset.source).disabled
}
$('dMini').onclick=map;$('dRead').onclick=()=>open(0);$('dHome').onclick=()=>click('gpsHome');$('dStop').onclick=()=>{click('cruiseStop');click('gpsStop')};
$('dBite').onclick=()=>{click('hookFish');refresh()};
quick.querySelector('button').onclick=()=>open(1);sheet.querySelector('header button').onclick=close;
for(const id of ['closeMobileGPS','gpsStop','gpsGo','gpsHome'])$(id)?.addEventListener('click',close);
document.addEventListener('pointerdown',e=>{if(playing&&!hud.contains(e.target)&&!gps.contains(e.target)&&(tab!==-1||gps.classList.contains('deckMap')))close()},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
build();refresh();setInterval(refresh,200);
})();

window.simulator={route:dt,lakes:Br,floatFishing:xt.engine,enterFloat:()=>document.getElementById("navFloatFishing").click(),trolling:Pt,fishing:Lt.engine,selectSector:i=>{Nn.select(i),hd(i),Nn.element.hidden=!0,ii.hidden=!1},openRig:Lt.openRig,get state(){return{sceneReady:rs,boat:X,points:yt,bins:lt,opened:Vt,bunkerCount:bt,autoPhase:Tt,autoTarget:et,autoStart:yn,cruise:Ct,releaseEffects:nn,spinnerRunning:cn,autoSpinner:Ui,sectorId:Di,home:{...he}}},goToPoint:rl,stopAuto:qn,releaseBunker:sl,releaseSpinner:ol,chooseCount:Ho,addBait:fd,saveSession:Gi,restoreSession:md,step:Hp};cw({onChoose:()=>Ho(1,!1,"chinese")});const Cu=lw({getState:()=>({cruise:Ct,boat:X}),stop:()=>{Ct=0,wn.gas=0,wn.steer=0,Zt.gas=0,Zt.steer=0,jt(),qn()}});QS(()=>[...Lt.engine.catches,...Pt.catches,...xt.engine.catches]);rw(()=>X,()=>yt);const dl=document.createElement("button");dl.id="cruiseStop";dl.textContent="■ Круиз: стоп";dl.onclick=()=>{zn.delete("arrowup"),zn.delete("arrowdown"),Zt.cruiseAdjust=0,Ct=0,jt()};document.getElementById("throttle").parentElement.append(dl);md(!0);zi.hidden=!1;Nn.element.hidden=!0;ii.hidden=!0;ds.hidden=!Ur;ni();uw();dw();aw();document.addEventListener("camarad-rig-pick",()=>Vi.reset());hw();pw();mw();yw();Sw();ww();$p();Tw();Aw();function Hw(){const i=performance.now(),e=xt?.engine,t=window.sceneDiagnostics,n={};if(e)for(const s of["biteOrigin","biteTarget","phase","age","wait","progress","tension","slack","fish","weight","kind","rig","aim","castAim","relief","overload","manualStress","reason","bedDepth"])n[s]=e[s];return{started:Hi&&!Ln,lake:Br.current.id,boat:{...X},cruise:Ct,opened:{...Vt},autoTarget:et,autoPoint:En,autoPhase:Tt,autoStart:yn,selectedPoint:zt,preferredBunker:Ls,autoReturnIn:Math.max(0,Wn-i),spinnerRunning:cn,spinnerIn:Math.max(0,ki-i),releaseEffects:nn.slice(),routeRuntime:dt?{steps:dt.engine.steps,index:dt.engine.index,status:dt.engine.status,wait:dt.engine.wait,returnHome:dt.engine.returnHome,message:dt.engine.message}:null,float:{active:!!xt?.active,engine:n},camera:t?.cameraViews.mode,zoom:t?.zoomControls.target}}function qp(){const i=Ur;if(!al||!i||!rs||(Fr(),!i.boat||!["x","z","a","speed"].every(t=>Number.isFinite(i.boat[t]))||Math.abs(i.boat.x)>1e3||Math.abs(i.boat.z)>1e3))return;for(const t of["x","z","a","speed","yawRate","lean","motorPower","grounded"])t in i.boat&&(X[t]=i.boat[t]);Bp.apply(),Ct=Math.max(0,Math.min(1,Number(i.cruise)||0)),Object.assign(Vt,i.opened||{}),et=i.autoTarget&&Number.isFinite(i.autoTarget.x)&&Number.isFinite(i.autoTarget.z)?i.autoTarget:null,En=Number(i.autoPoint)||0,Tt=typeof i.autoPhase=="string"?i.autoPhase:"idle",yn=i.autoStart||null,zt=Number(i.selectedPoint)||0,zo(i.preferredBunker||"left"),Wn=i.autoReturnIn?performance.now()+i.autoReturnIn:0,cn=!!i.spinnerRunning,ki=i.spinnerIn?performance.now()+i.spinnerIn:0,nn.splice(0,nn.length,...i.releaseEffects||[]),dt&&i.routeRuntime&&(Object.assign(dt.engine,i.routeRuntime),dt.refresh()),Hi=!0,Xn.classList.add("hidden"),Yn.hidden=!0,Nn.element.hidden=!0,xt?.resumeLive(i.float);const e=window.sceneDiagnostics;i.camera&&e?.cameraViews.setMode(i.camera),Number.isFinite(i.zoom)&&e?.zoomControls.set(i.zoom),Un(),jt(),Lt?.render(),Us?.update(),Wt("Игра продолжена с прежнего места"),Tu=0}window.addEventListener("camarad-checkpoint",()=>Gi(!0));document.addEventListener("visibilitychange",()=>{document.hidden&&Hi&&Gi(!0)});let ff;window.addEventListener("resize",()=>{clearTimeout(ff),ff=setTimeout(()=>{Hi&&Gi(!0)},250)});setInterval(()=>{Hi&&!dd&&Gi(!0)},2e3);
