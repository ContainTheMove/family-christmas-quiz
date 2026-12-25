var PPL=(()=>{var Go=Object.defineProperty;var Ku=Object.getOwnPropertyDescriptor;var Qu=Object.getOwnPropertyNames;var ju=Object.prototype.hasOwnProperty;var gr=(i,t)=>{for(var e in t)Go(i,e,{get:t[e],enumerable:!0})},tf=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Qu(t))!ju.call(i,s)&&s!==e&&Go(i,s,{get:()=>t[s],enumerable:!(n=Ku(t,s))||n.enumerable});return i};var ef=i=>tf(Go({},"__esModule",{value:!0}),i);var uv={};gr(uv,{AC:()=>xl,Actor:()=>dn,Balance:()=>Ho,DT:()=>Ae,FLOOR:()=>Vo,M:()=>hl,Photo3:()=>Oo,Rig:()=>Io,SC:()=>fe,Show3:()=>wi,TT:()=>gl,TX:()=>qi,Team3:()=>ko,View:()=>Po,clip:()=>zu,curve:()=>Ie,dress:()=>qu,lerp:()=>dt,sm:()=>N,teamPose:()=>Yu});var nf=0,Il=1,sf=2;var Xh=1,Jc=2,Zn=3,Nn=0,nn=1,Tn=2,xi=0,fs=1,Pl=2,Ll=3,Dl=4,rf=5,Di=100,of=101,af=102,cf=103,lf=104,hf=200,uf=201,ff=202,df=203,Aa=204,Ea=205,pf=206,mf=207,gf=208,vf=209,xf=210,_f=211,yf=212,Mf=213,Sf=214,Ra=0,Ca=1,Ia=2,gs=3,Pa=4,La=5,Da=6,Ua=7,qh=0,bf=1,wf=2,_i=0,Tf=1,Af=2,Ef=3,Rf=4,Cf=5,If=6,$c=7,Ul="attached",Pf="detached",Yh=300,vs=301,xs=302,Na=303,Fa=304,Ao=306,Zs=1e3,Fi=1001,Oa=1002,un=1003,Lf=1004;var vr=1005;var Un=1006,Wo=1007;var Oi=1008;var Qn=1009,Zh=1010,Jh=1011,Js=1012,Kc=1013,Bi=1014,An=1015,or=1016,Qc=1017,jc=1018,_s=1020,$h=35902,Kh=1021,Qh=1022,xn=1023,jh=1024,tu=1025,ds=1026,ys=1027,tl=1028,el=1029,eu=1030,nl=1031;var il=1033,Wr=33776,Xr=33777,qr=33778,Yr=33779,Ba=35840,za=35841,ka=35842,Va=35843,Ha=36196,Ga=37492,Wa=37496,Xa=37808,qa=37809,Ya=37810,Za=37811,Ja=37812,$a=37813,Ka=37814,Qa=37815,ja=37816,tc=37817,ec=37818,nc=37819,ic=37820,sc=37821,Zr=36492,rc=36494,oc=36495,nu=36283,ac=36284,cc=36285,lc=36286;var Jr=2300,hc=2301,Xo=2302,Nl=2400,Fl=2401,Ol=2402;var Df=3200,Uf=3201;var iu=0,Nf=1,vi="",qe="srgb",Ts="srgb-linear",Eo="linear",me="srgb";var Ji=7680;var Bl=519,Ff=512,Of=513,Bf=514,su=515,zf=516,kf=517,Vf=518,Hf=519,zl=35044;var kl="300 es",$n=2e3,$r=2001,yi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var qo=Math.PI/180,uc=180/Math.PI;function Hi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]).toLowerCase()}function He(i,t,e){return Math.max(t,Math.min(e,i))}function Gf(i,t){return(i%t+t)%t}function Yo(i,t,e){return(1-e)*i+e*t}function Ns(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function en(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var yt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(He(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kt=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],m=n[5],v=n[8],x=s[0],p=s[3],d=s[6],_=s[1],g=s[4],y=s[7],w=s[2],M=s[5],A=s[8];return r[0]=a*x+o*_+c*w,r[3]=a*p+o*g+c*M,r[6]=a*d+o*y+c*A,r[1]=l*x+h*_+f*w,r[4]=l*p+h*g+f*M,r[7]=l*d+h*y+f*A,r[2]=u*x+m*_+v*w,r[5]=u*p+m*g+v*M,r[8]=u*d+m*y+v*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=h*a-o*l,u=o*c-h*r,m=l*r-a*c,v=e*f+n*u+s*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/v;return t[0]=f*x,t[1]=(s*l-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=u*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=m*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Zo.makeScale(t,e)),this}rotate(t){return this.premultiply(Zo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Zo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Zo=new Kt;function ru(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Kr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wf(){let i=Kr("canvas");return i.style.display="block",i}var Vl={};function Hs(i){i in Vl||(Vl[i]=!0,console.warn(i))}function Xf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function qf(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Yf(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ie={enabled:!0,workingColorSpace:Ts,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===me&&(i.r=Kn(i.r),i.g=Kn(i.g),i.b=Kn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===me&&(i.r=ps(i.r),i.g=ps(i.g),i.b=ps(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===vi?Eo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Kn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ps(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Hl=[.64,.33,.3,.6,.15,.06],Gl=[.2126,.7152,.0722],Wl=[.3127,.329],Xl=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ql=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ie.define({[Ts]:{primaries:Hl,whitePoint:Wl,transfer:Eo,toXYZ:Xl,fromXYZ:ql,luminanceCoefficients:Gl,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:Hl,whitePoint:Wl,transfer:me,toXYZ:Xl,fromXYZ:ql,luminanceCoefficients:Gl,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}});var $i,fc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{$i===void 0&&($i=Kr("canvas")),$i.width=t.width,$i.height=t.height;let n=$i.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=$i}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Kr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Kn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Kn(e[n]/255)*255):e[n]=Kn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Zf=0,Qr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=Hi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Jo(s[a].image)):r.push(Jo(s[a]))}else r=Jo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Jo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Jf=0,sn=class i extends yi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Fi,s=Fi,r=Un,a=Oi,o=xn,c=Qn,l=i.DEFAULT_ANISOTROPY,h=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=Hi(),this.name="",this.source=new Qr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Zs:t.x=t.x-Math.floor(t.x);break;case Fi:t.x=t.x<0?0:1;break;case Oa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Zs:t.y=t.y-Math.floor(t.y);break;case Fi:t.y=t.y<0?0:1;break;case Oa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=Yh;sn.DEFAULT_ANISOTROPY=1;var Se=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],m=c[5],v=c[9],x=c[2],p=c[6],d=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(v-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(v+p)<.1&&Math.abs(l+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let g=(l+1)/2,y=(m+1)/2,w=(d+1)/2,M=(h+u)/4,A=(f+x)/4,E=(v+p)/4;return g>y&&g>w?g<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(g),s=M/n,r=A/n):y>w?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=E/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=A/r,s=E/r),this.set(n,s,r,e),this}let _=Math.sqrt((p-v)*(p-v)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(p-v)/_,this.y=(f-x)/_,this.z=(u-h)/_,this.w=Math.acos((l+m+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},dc=class extends yi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new sn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Qr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},jn=class extends dc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},jr=class extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var pc=class extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ve=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],m=r[a+1],v=r[a+2],x=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=u,t[e+1]=m,t[e+2]=v,t[e+3]=x;return}if(f!==x||c!==u||l!==m||h!==v){let p=1-o,d=c*u+l*m+h*v+f*x,_=d>=0?1:-1,g=1-d*d;if(g>Number.EPSILON){let w=Math.sqrt(g),M=Math.atan2(w,d*_);p=Math.sin(p*M)/w,o=Math.sin(o*M)/w}let y=o*_;if(c=c*p+u*y,l=l*p+m*y,h=h*p+v*y,f=f*p+x*y,p===1-o){let w=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=w,l*=w,h*=w,f*=w}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[a],u=r[a+1],m=r[a+2],v=r[a+3];return t[e]=o*v+h*f+c*m-l*u,t[e+1]=c*v+h*u+l*f-o*m,t[e+2]=l*v+h*m+o*u-c*f,t[e+3]=h*v-o*f-c*u-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),f=o(r/2),u=c(n/2),m=c(s/2),v=c(r/2);switch(a){case"XYZ":this._x=u*h*f+l*m*v,this._y=l*m*f-u*h*v,this._z=l*h*v+u*m*f,this._w=l*h*f-u*m*v;break;case"YXZ":this._x=u*h*f+l*m*v,this._y=l*m*f-u*h*v,this._z=l*h*v-u*m*f,this._w=l*h*f+u*m*v;break;case"ZXY":this._x=u*h*f-l*m*v,this._y=l*m*f+u*h*v,this._z=l*h*v+u*m*f,this._w=l*h*f-u*m*v;break;case"ZYX":this._x=u*h*f-l*m*v,this._y=l*m*f+u*h*v,this._z=l*h*v-u*m*f,this._w=l*h*f+u*m*v;break;case"YZX":this._x=u*h*f+l*m*v,this._y=l*m*f+u*h*v,this._z=l*h*v-u*m*f,this._w=l*h*f-u*m*v;break;case"XZY":this._x=u*h*f-l*m*v,this._y=l*m*f-u*h*v,this._z=l*h*v+u*m*f,this._w=l*h*f+u*m*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(n>o&&n>f){let m=2*Math.sqrt(1+n-o-f);this._w=(h-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(o>f){let m=2*Math.sqrt(1+o-n-f);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+f-n-o);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(He(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let m=1-e;return this._w=m*a+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),f=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=a*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+c*l+a*f-o*h,this.y=n+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return $o.copy(this).projectOnVector(t),this.sub($o)}reflect(t){return this.sub($o.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(He(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$o=new B,Yl=new ve,Fn=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Sn):Sn.fromBufferAttribute(r,a),Sn.applyMatrix4(t.matrixWorld),this.expandByPoint(Sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xr.copy(n.boundingBox)),xr.applyMatrix4(t.matrixWorld),this.union(xr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Sn),Sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Fs),_r.subVectors(this.max,Fs),Ki.subVectors(t.a,Fs),Qi.subVectors(t.b,Fs),ji.subVectors(t.c,Fs),ui.subVectors(Qi,Ki),fi.subVectors(ji,Qi),Ai.subVectors(Ki,ji);let e=[0,-ui.z,ui.y,0,-fi.z,fi.y,0,-Ai.z,Ai.y,ui.z,0,-ui.x,fi.z,0,-fi.x,Ai.z,0,-Ai.x,-ui.y,ui.x,0,-fi.y,fi.x,0,-Ai.y,Ai.x,0];return!Ko(e,Ki,Qi,ji,_r)||(e=[1,0,0,0,1,0,0,0,1],!Ko(e,Ki,Qi,ji,_r))?!1:(yr.crossVectors(ui,fi),e=[yr.x,yr.y,yr.z],Ko(e,Ki,Qi,ji,_r))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Gn=[new B,new B,new B,new B,new B,new B,new B,new B],Sn=new B,xr=new Fn,Ki=new B,Qi=new B,ji=new B,ui=new B,fi=new B,Ai=new B,Fs=new B,_r=new B,yr=new B,Ei=new B;function Ko(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ei.fromArray(i,r);let o=s.x*Math.abs(Ei.x)+s.y*Math.abs(Ei.y)+s.z*Math.abs(Ei.z),c=t.dot(Ei),l=e.dot(Ei),h=n.dot(Ei);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var $f=new Fn,Os=new B,Qo=new B,ti=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):$f.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Os.subVectors(t,this.center);let e=Os.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Os,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Os.copy(t.center).add(Qo)),this.expandByPoint(Os.copy(t.center).sub(Qo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Wn=new B,jo=new B,Mr=new B,di=new B,ta=new B,Sr=new B,ea=new B,to=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Wn.copy(this.origin).addScaledVector(this.direction,e),Wn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){jo.copy(t).add(e).multiplyScalar(.5),Mr.copy(e).sub(t).normalize(),di.copy(this.origin).sub(jo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Mr),o=di.dot(this.direction),c=-di.dot(Mr),l=di.lengthSq(),h=Math.abs(1-a*a),f,u,m,v;if(h>0)if(f=a*c-o,u=a*o-c,v=r*h,f>=0)if(u>=-v)if(u<=v){let x=1/h;f*=x,u*=x,m=f*(f+a*u+2*o)+u*(a*f+u+2*c)+l}else u=r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*c)+l;else u<=-v?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-c),r),m=-f*f+u*(u+2*c)+l):u<=v?(f=0,u=Math.min(Math.max(-r,-c),r),m=u*(u+2*c)+l):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-c),r),m=-f*f+u*(u+2*c)+l);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(jo).addScaledVector(Mr,u),m}intersectSphere(t,e){Wn.subVectors(t.center,this.origin);let n=Wn.dot(this.direction),s=Wn.dot(Wn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Wn)!==null}intersectTriangle(t,e,n,s,r){ta.subVectors(e,t),Sr.subVectors(n,t),ea.crossVectors(ta,Sr);let a=this.direction.dot(ea),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;di.subVectors(this.origin,t);let c=o*this.direction.dot(Sr.crossVectors(di,Sr));if(c<0)return null;let l=o*this.direction.dot(ta.cross(di));if(l<0||c+l>a)return null;let h=-o*di.dot(ea);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yt=class i{constructor(t,e,n,s,r,a,o,c,l,h,f,u,m,v,x,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,f,u,m,v,x,p)}set(t,e,n,s,r,a,o,c,l,h,f,u,m,v,x,p){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=h,d[10]=f,d[14]=u,d[3]=m,d[7]=v,d[11]=x,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ts.setFromMatrixColumn(t,0).length(),r=1/ts.setFromMatrixColumn(t,1).length(),a=1/ts.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,m=a*f,v=o*h,x=o*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=m+v*l,e[5]=u-x*l,e[9]=-o*c,e[2]=x-u*l,e[6]=v+m*l,e[10]=a*c}else if(t.order==="YXZ"){let u=c*h,m=c*f,v=l*h,x=l*f;e[0]=u+x*o,e[4]=v*o-m,e[8]=a*l,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=m*o-v,e[6]=x+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*h,m=c*f,v=l*h,x=l*f;e[0]=u-x*o,e[4]=-a*f,e[8]=v+m*o,e[1]=m+v*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*h,m=a*f,v=o*h,x=o*f;e[0]=c*h,e[4]=v*l-m,e[8]=u*l+x,e[1]=c*f,e[5]=x*l+u,e[9]=m*l-v,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,m=a*l,v=o*c,x=o*l;e[0]=c*h,e[4]=x-u*f,e[8]=v*f+m,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=m*f+v,e[10]=u-x*f}else if(t.order==="XZY"){let u=a*c,m=a*l,v=o*c,x=o*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+x,e[5]=a*h,e[9]=m*f-v,e[2]=v*f-m,e[6]=o*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Kf,t,Qf)}lookAt(t,e,n){let s=this.elements;return ln.subVectors(t,e),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),pi.crossVectors(n,ln),pi.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),pi.crossVectors(n,ln)),pi.normalize(),br.crossVectors(ln,pi),s[0]=pi.x,s[4]=br.x,s[8]=ln.x,s[1]=pi.y,s[5]=br.y,s[9]=ln.y,s[2]=pi.z,s[6]=br.z,s[10]=ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],m=n[13],v=n[2],x=n[6],p=n[10],d=n[14],_=n[3],g=n[7],y=n[11],w=n[15],M=s[0],A=s[4],E=s[8],T=s[12],b=s[1],S=s[5],C=s[9],L=s[13],F=s[2],k=s[6],D=s[10],G=s[14],O=s[3],$=s[7],q=s[11],nt=s[15];return r[0]=a*M+o*b+c*F+l*O,r[4]=a*A+o*S+c*k+l*$,r[8]=a*E+o*C+c*D+l*q,r[12]=a*T+o*L+c*G+l*nt,r[1]=h*M+f*b+u*F+m*O,r[5]=h*A+f*S+u*k+m*$,r[9]=h*E+f*C+u*D+m*q,r[13]=h*T+f*L+u*G+m*nt,r[2]=v*M+x*b+p*F+d*O,r[6]=v*A+x*S+p*k+d*$,r[10]=v*E+x*C+p*D+d*q,r[14]=v*T+x*L+p*G+d*nt,r[3]=_*M+g*b+y*F+w*O,r[7]=_*A+g*S+y*k+w*$,r[11]=_*E+g*C+y*D+w*q,r[15]=_*T+g*L+y*G+w*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],m=t[14],v=t[3],x=t[7],p=t[11],d=t[15];return v*(+r*c*f-s*l*f-r*o*u+n*l*u+s*o*m-n*c*m)+x*(+e*c*m-e*l*u+r*a*u-s*a*m+s*l*h-r*c*h)+p*(+e*l*f-e*o*m-r*a*f+n*a*m+r*o*h-n*l*h)+d*(-s*o*h-e*c*f+e*o*u+s*a*f-n*a*u+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],m=t[11],v=t[12],x=t[13],p=t[14],d=t[15],_=f*p*l-x*u*l+x*c*m-o*p*m-f*c*d+o*u*d,g=v*u*l-h*p*l-v*c*m+a*p*m+h*c*d-a*u*d,y=h*x*l-v*f*l+v*o*m-a*x*m-h*o*d+a*f*d,w=v*f*c-h*x*c-v*o*u+a*x*u+h*o*p-a*f*p,M=e*_+n*g+s*y+r*w;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/M;return t[0]=_*A,t[1]=(x*u*r-f*p*r-x*s*m+n*p*m+f*s*d-n*u*d)*A,t[2]=(o*p*r-x*c*r+x*s*l-n*p*l-o*s*d+n*c*d)*A,t[3]=(f*c*r-o*u*r-f*s*l+n*u*l+o*s*m-n*c*m)*A,t[4]=g*A,t[5]=(h*p*r-v*u*r+v*s*m-e*p*m-h*s*d+e*u*d)*A,t[6]=(v*c*r-a*p*r-v*s*l+e*p*l+a*s*d-e*c*d)*A,t[7]=(a*u*r-h*c*r+h*s*l-e*u*l-a*s*m+e*c*m)*A,t[8]=y*A,t[9]=(v*f*r-h*x*r-v*n*m+e*x*m+h*n*d-e*f*d)*A,t[10]=(a*x*r-v*o*r+v*n*l-e*x*l-a*n*d+e*o*d)*A,t[11]=(h*o*r-a*f*r-h*n*l+e*f*l+a*n*m-e*o*m)*A,t[12]=w*A,t[13]=(h*x*s-v*f*s+v*n*u-e*x*u-h*n*p+e*f*p)*A,t[14]=(v*o*s-a*x*s-v*n*c+e*x*c+a*n*p-e*o*p)*A,t[15]=(a*f*s-h*o*s+h*n*c-e*f*c-a*n*u+e*o*u)*A,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,f=o+o,u=r*l,m=r*h,v=r*f,x=a*h,p=a*f,d=o*f,_=c*l,g=c*h,y=c*f,w=n.x,M=n.y,A=n.z;return s[0]=(1-(x+d))*w,s[1]=(m+y)*w,s[2]=(v-g)*w,s[3]=0,s[4]=(m-y)*M,s[5]=(1-(u+d))*M,s[6]=(p+_)*M,s[7]=0,s[8]=(v+g)*A,s[9]=(p-_)*A,s[10]=(1-(u+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ts.set(s[0],s[1],s[2]).length(),a=ts.set(s[4],s[5],s[6]).length(),o=ts.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],bn.copy(this);let l=1/r,h=1/a,f=1/o;return bn.elements[0]*=l,bn.elements[1]*=l,bn.elements[2]*=l,bn.elements[4]*=h,bn.elements[5]*=h,bn.elements[6]*=h,bn.elements[8]*=f,bn.elements[9]*=f,bn.elements[10]*=f,e.setFromRotationMatrix(bn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=$n){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),m,v;if(o===$n)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===$r)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=$n){let c=this.elements,l=1/(e-t),h=1/(n-s),f=1/(a-r),u=(e+t)*l,m=(n+s)*h,v,x;if(o===$n)v=(a+r)*f,x=-2*f;else if(o===$r)v=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=x,c[14]=-v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ts=new B,bn=new Yt,Kf=new B(0,0,0),Qf=new B(1,1,1),pi=new B,br=new B,ln=new B,Zl=new Yt,Jl=new ve,rn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-He(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(He(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-He(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(He(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Zl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Jl.setFromEuler(this),this.setFromQuaternion(Jl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rn.DEFAULT_ORDER="XYZ";var eo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},jf=0,$l=new B,es=new ve,Xn=new Yt,wr=new B,Bs=new B,td=new B,ed=new ve,Kl=new B(1,0,0),Ql=new B(0,1,0),jl=new B(0,0,1),th={type:"added"},nd={type:"removed"},ns={type:"childadded",child:null},na={type:"childremoved",child:null},Ye=class i extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=Hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new rn,n=new ve,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Yt},normalMatrix:{value:new Kt}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new eo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return es.setFromAxisAngle(t,e),this.quaternion.multiply(es),this}rotateOnWorldAxis(t,e){return es.setFromAxisAngle(t,e),this.quaternion.premultiply(es),this}rotateX(t){return this.rotateOnAxis(Kl,t)}rotateY(t){return this.rotateOnAxis(Ql,t)}rotateZ(t){return this.rotateOnAxis(jl,t)}translateOnAxis(t,e){return $l.copy(t).applyQuaternion(this.quaternion),this.position.add($l.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Kl,t)}translateY(t){return this.translateOnAxis(Ql,t)}translateZ(t){return this.translateOnAxis(jl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?wr.copy(t):wr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(Bs,wr,this.up):Xn.lookAt(wr,Bs,this.up),this.quaternion.setFromRotationMatrix(Xn),s&&(Xn.extractRotation(s.matrixWorld),es.setFromRotationMatrix(Xn),this.quaternion.premultiply(es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(th),ns.child=t,this.dispatchEvent(ns),ns.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(nd),na.child=t,this.dispatchEvent(na),na.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(th),ns.child=t,this.dispatchEvent(ns),ns.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,t,td),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,ed,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),m=a(t.animations),v=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ye.DEFAULT_UP=new B(0,1,0);Ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wn=new B,qn=new B,ia=new B,Yn=new B,is=new B,ss=new B,eh=new B,sa=new B,ra=new B,oa=new B,aa=new Se,ca=new Se,la=new Se,Ui=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),wn.subVectors(t,e),s.cross(wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){wn.subVectors(s,e),qn.subVectors(n,e),ia.subVectors(t,e);let a=wn.dot(wn),o=wn.dot(qn),c=wn.dot(ia),l=qn.dot(qn),h=qn.dot(ia),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,m=(l*c-o*h)*u,v=(a*h-o*c)*u;return r.set(1-m-v,v,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Yn)===null?!1:Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Yn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Yn.x),c.addScaledVector(a,Yn.y),c.addScaledVector(o,Yn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return aa.setScalar(0),ca.setScalar(0),la.setScalar(0),aa.fromBufferAttribute(t,e),ca.fromBufferAttribute(t,n),la.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(aa,r.x),a.addScaledVector(ca,r.y),a.addScaledVector(la,r.z),a}static isFrontFacing(t,e,n,s){return wn.subVectors(n,e),qn.subVectors(t,e),wn.cross(qn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wn.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),wn.cross(qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;is.subVectors(s,n),ss.subVectors(r,n),sa.subVectors(t,n);let c=is.dot(sa),l=ss.dot(sa);if(c<=0&&l<=0)return e.copy(n);ra.subVectors(t,s);let h=is.dot(ra),f=ss.dot(ra);if(h>=0&&f<=h)return e.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(is,a);oa.subVectors(t,r);let m=is.dot(oa),v=ss.dot(oa);if(v>=0&&m<=v)return e.copy(r);let x=m*l-c*v;if(x<=0&&l>=0&&v<=0)return o=l/(l-v),e.copy(n).addScaledVector(ss,o);let p=h*v-m*f;if(p<=0&&f-h>=0&&m-v>=0)return eh.subVectors(r,s),o=(f-h)/(f-h+(m-v)),e.copy(s).addScaledVector(eh,o);let d=1/(p+x+u);return a=x*d,o=u*d,e.copy(n).addScaledVector(is,a).addScaledVector(ss,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ou={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},Tr={h:0,s:0,l:0};function ha(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ie.workingColorSpace){if(t=Gf(t,1),e=He(e,0,1),n=He(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ha(a,r,t+1/3),this.g=ha(a,r,t),this.b=ha(a,r,t-1/3)}return ie.toWorkingColorSpace(this,s),this}setStyle(t,e=qe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){let n=ou[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Kn(t.r),this.g=Kn(t.g),this.b=Kn(t.b),this}copyLinearToSRGB(t){return this.r=ps(t.r),this.g=ps(t.g),this.b=ps(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return ie.fromWorkingColorSpace(Xe.copy(this),t),Math.round(He(Xe.r*255,0,255))*65536+Math.round(He(Xe.g*255,0,255))*256+Math.round(He(Xe.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.fromWorkingColorSpace(Xe.copy(this),e);let n=Xe.r,s=Xe.g,r=Xe.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.fromWorkingColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=qe){ie.fromWorkingColorSpace(Xe.copy(this),t);let e=Xe.r,n=Xe.g,s=Xe.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(mi),this.setHSL(mi.h+t,mi.s+e,mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(mi),t.getHSL(Tr);let n=Yo(mi.h,Tr.h,e),s=Yo(mi.s,Tr.s,e),r=Yo(mi.l,Tr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xe=new Zt;Zt.NAMES=ou;var id=0,Mi=class extends yi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=Hi(),this.name="",this.blending=fs,this.side=Nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Aa,this.blendDst=Ea,this.blendEquation=Di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ji,this.stencilZFail=Ji,this.stencilZPass=Ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==fs&&(n.blending=this.blending),this.side!==Nn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Aa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ea&&(n.blendDst=this.blendDst),this.blendEquation!==Di&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==gs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ji&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ji&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ji&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Si=class extends Mi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=qh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Le=new B,Ar=new yt,be=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=zl,this.updateRanges=[],this.gpuType=An,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ar.fromBufferAttribute(this,e),Ar.applyMatrix3(t),this.setXY(e,Ar.x,Ar.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ns(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=en(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ns(e,this.array)),e}setX(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ns(e,this.array)),e}setY(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ns(e,this.array)),e}setZ(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ns(e,this.array)),e}setW(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array),s=en(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array),s=en(s,this.array),r=en(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==zl&&(t.usage=this.usage),t}};var no=class extends be{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var io=class extends be{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var oe=class extends be{constructor(t,e,n){super(new Float32Array(t),e,n)}},sd=0,vn=new Yt,ua=new Ye,rs=new B,hn=new Fn,zs=new Fn,Be=new B,ze=class i extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=Hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ru(t)?io:no)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vn.makeRotationFromQuaternion(t),this.applyMatrix4(vn),this}rotateX(t){return vn.makeRotationX(t),this.applyMatrix4(vn),this}rotateY(t){return vn.makeRotationY(t),this.applyMatrix4(vn),this}rotateZ(t){return vn.makeRotationZ(t),this.applyMatrix4(vn),this}translate(t,e,n){return vn.makeTranslation(t,e,n),this.applyMatrix4(vn),this}scale(t,e,n){return vn.makeScale(t,e,n),this.applyMatrix4(vn),this}lookAt(t){return ua.lookAt(t),ua.updateMatrix(),this.applyMatrix4(ua.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rs).negate(),this.translate(rs.x,rs.y,rs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new oe(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(hn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];zs.setFromBufferAttribute(o),this.morphTargetsRelative?(Be.addVectors(hn.min,zs.min),hn.expandByPoint(Be),Be.addVectors(hn.max,zs.max),hn.expandByPoint(Be)):(hn.expandByPoint(zs.min),hn.expandByPoint(zs.max))}hn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Be.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Be));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Be.fromBufferAttribute(o,l),c&&(rs.fromBufferAttribute(t,l),Be.add(rs)),s=Math.max(s,n.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new be(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let E=0;E<n.count;E++)o[E]=new B,c[E]=new B;let l=new B,h=new B,f=new B,u=new yt,m=new yt,v=new yt,x=new B,p=new B;function d(E,T,b){l.fromBufferAttribute(n,E),h.fromBufferAttribute(n,T),f.fromBufferAttribute(n,b),u.fromBufferAttribute(r,E),m.fromBufferAttribute(r,T),v.fromBufferAttribute(r,b),h.sub(l),f.sub(l),m.sub(u),v.sub(u);let S=1/(m.x*v.y-v.x*m.y);isFinite(S)&&(x.copy(h).multiplyScalar(v.y).addScaledVector(f,-m.y).multiplyScalar(S),p.copy(f).multiplyScalar(m.x).addScaledVector(h,-v.x).multiplyScalar(S),o[E].add(x),o[T].add(x),o[b].add(x),c[E].add(p),c[T].add(p),c[b].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let E=0,T=_.length;E<T;++E){let b=_[E],S=b.start,C=b.count;for(let L=S,F=S+C;L<F;L+=3)d(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let g=new B,y=new B,w=new B,M=new B;function A(E){w.fromBufferAttribute(s,E),M.copy(w);let T=o[E];g.copy(T),g.sub(w.multiplyScalar(w.dot(T))).normalize(),y.crossVectors(M,T);let S=y.dot(c[E])<0?-1:1;a.setXYZW(E,g.x,g.y,g.z,S)}for(let E=0,T=_.length;E<T;++E){let b=_[E],S=b.start,C=b.count;for(let L=S,F=S+C;L<F;L+=3)A(t.getX(L+0)),A(t.getX(L+1)),A(t.getX(L+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let s=new B,r=new B,a=new B,o=new B,c=new B,l=new B,h=new B,f=new B;if(t)for(let u=0,m=t.count;u<m;u+=3){let v=t.getX(u+0),x=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,v),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),o.add(h),c.add(h),l.add(h),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,f=o.normalized,u=new l.constructor(c.length*h),m=0,v=0;for(let x=0,p=c.length;x<p;x++){o.isInterleavedBufferAttribute?m=c[x]*o.data.stride+o.offset:m=c[x]*h;for(let d=0;d<h;d++)u[v++]=l[m++]}return new be(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){let u=l[h],m=t(u,n);c.push(m)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let m=l[f];h.push(m.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,m=f.length;u<m;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},nh=new Yt,Ri=new to,Er=new ti,ih=new B,Rr=new B,Cr=new B,Ir=new B,fa=new B,Pr=new B,sh=new B,Lr=new B,ge=class extends Ye{constructor(t=new ze,e=new Si){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Pr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],f=r[c];h!==0&&(fa.fromBufferAttribute(f,t),a?Pr.addScaledVector(fa,h):Pr.addScaledVector(fa.sub(e),h))}e.add(Pr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Er.copy(n.boundingSphere),Er.applyMatrix4(r),Ri.copy(t.ray).recast(t.near),!(Er.containsPoint(Ri.origin)===!1&&(Ri.intersectSphere(Er,ih)===null||Ri.origin.distanceToSquared(ih)>(t.far-t.near)**2))&&(nh.copy(r).invert(),Ri.copy(t.ray).applyMatrix4(nh),!(n.boundingBox!==null&&Ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ri)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,x=u.length;v<x;v++){let p=u[v],d=a[p.materialIndex],_=Math.max(p.start,m.start),g=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let y=_,w=g;y<w;y+=3){let M=o.getX(y),A=o.getX(y+1),E=o.getX(y+2);s=Dr(this,d,t,n,l,h,f,M,A,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let v=Math.max(0,m.start),x=Math.min(o.count,m.start+m.count);for(let p=v,d=x;p<d;p+=3){let _=o.getX(p),g=o.getX(p+1),y=o.getX(p+2);s=Dr(this,a,t,n,l,h,f,_,g,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let v=0,x=u.length;v<x;v++){let p=u[v],d=a[p.materialIndex],_=Math.max(p.start,m.start),g=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let y=_,w=g;y<w;y+=3){let M=y,A=y+1,E=y+2;s=Dr(this,d,t,n,l,h,f,M,A,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let v=Math.max(0,m.start),x=Math.min(c.count,m.start+m.count);for(let p=v,d=x;p<d;p+=3){let _=p,g=p+1,y=p+2;s=Dr(this,a,t,n,l,h,f,_,g,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function rd(i,t,e,n,s,r,a,o){let c;if(t.side===nn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Nn,o),c===null)return null;Lr.copy(o),Lr.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Lr);return l<e.near||l>e.far?null:{distance:l,point:Lr.clone(),object:i}}function Dr(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Rr),i.getVertexPosition(c,Cr),i.getVertexPosition(l,Ir);let h=rd(i,t,e,n,Rr,Cr,Ir,sh);if(h){let f=new B;Ui.getBarycoord(sh,Rr,Cr,Ir,f),s&&(h.uv=Ui.getInterpolatedAttribute(s,o,c,l,f,new yt)),r&&(h.uv1=Ui.getInterpolatedAttribute(r,o,c,l,f,new yt)),a&&(h.normal=Ui.getInterpolatedAttribute(a,o,c,l,f,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new B,materialIndex:0};Ui.getNormal(Rr,Cr,Ir,u.normal),h.face=u,h.barycoord=f}return h}var ei=class i extends ze{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],f=[],u=0,m=0;v("z","y","x",-1,-1,n,e,t,a,r,0),v("z","y","x",1,-1,n,e,-t,a,r,1),v("x","z","y",1,1,t,n,e,s,a,2),v("x","z","y",1,-1,t,n,-e,s,a,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new oe(l,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(f,2));function v(x,p,d,_,g,y,w,M,A,E,T){let b=y/A,S=w/E,C=y/2,L=w/2,F=M/2,k=A+1,D=E+1,G=0,O=0,$=new B;for(let q=0;q<D;q++){let nt=q*S-L;for(let lt=0;lt<k;lt++){let it=lt*b-C;$[x]=it*_,$[p]=nt*g,$[d]=F,l.push($.x,$.y,$.z),$[x]=0,$[p]=0,$[d]=M>0?1:-1,h.push($.x,$.y,$.z),f.push(lt/A),f.push(1-q/E),G+=1}}for(let q=0;q<E;q++)for(let nt=0;nt<A;nt++){let lt=u+nt+k*q,it=u+nt+k*(q+1),W=u+(nt+1)+k*(q+1),K=u+(nt+1)+k*q;c.push(lt,it,K),c.push(it,W,K),O+=6}o.addGroup(m,O,T),m+=O,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ms(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function $e(i){let t={};for(let e=0;e<i.length;e++){let n=Ms(i[e]);for(let s in n)t[s]=n[s]}return t}function od(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function au(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var ad={clone:Ms,merge:$e},cd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ld=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,On=class extends Mi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cd,this.fragmentShader=ld,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ms(t.uniforms),this.uniformsGroups=od(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},so=class extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=$n}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gi=new B,rh=new yt,oh=new yt,Ke=class extends so{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=uc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(qo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return uc*2*Math.atan(Math.tan(qo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gi.x,gi.y).multiplyScalar(-t/gi.z),gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gi.x,gi.y).multiplyScalar(-t/gi.z)}getViewSize(t,e){return this.getViewBounds(t,rh,oh),e.subVectors(oh,rh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(qo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},os=-90,as=1,mc=class extends Ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ke(os,as,t,e);s.layers=this.layers,this.add(s);let r=new Ke(os,as,t,e);r.layers=this.layers,this.add(r);let a=new Ke(os,as,t,e);a.layers=this.layers,this.add(a);let o=new Ke(os,as,t,e);o.layers=this.layers,this.add(o);let c=new Ke(os,as,t,e);c.layers=this.layers,this.add(c);let l=new Ke(os,as,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===$n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===$r)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,u,m),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},ro=class extends sn{constructor(t,e,n,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:vs,super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},gc=class extends jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ro(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Un}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ei(5,5,5),r=new On({name:"CubemapFromEquirect",uniforms:Ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:xi});r.uniforms.tEquirect.value=e;let a=new ge(s,r),o=e.minFilter;return e.minFilter===Oi&&(e.minFilter=Un),new mc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},da=new B,hd=new B,ud=new Kt,Jn=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=da.subVectors(n,e).cross(hd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(da),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ud.getNormalMatrix(t),s=this.coplanarPoint(da).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ci=new ti,Ur=new B,$s=class{constructor(t=new Jn,e=new Jn,n=new Jn,s=new Jn,r=new Jn,a=new Jn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=$n){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],f=s[6],u=s[7],m=s[8],v=s[9],x=s[10],p=s[11],d=s[12],_=s[13],g=s[14],y=s[15];if(n[0].setComponents(c-r,u-l,p-m,y-d).normalize(),n[1].setComponents(c+r,u+l,p+m,y+d).normalize(),n[2].setComponents(c+a,u+h,p+v,y+_).normalize(),n[3].setComponents(c-a,u-h,p-v,y-_).normalize(),n[4].setComponents(c-o,u-f,p-x,y-g).normalize(),e===$n)n[5].setComponents(c+o,u+f,p+x,y+g).normalize();else if(e===$r)n[5].setComponents(o,f,x,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ci.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ci.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ci)}intersectsSprite(t){return Ci.center.set(0,0,0),Ci.radius=.7071067811865476,Ci.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ci)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ur.x=s.normal.x>0?t.max.x:t.min.x,Ur.y=s.normal.y>0?t.max.y:t.min.y,Ur.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ur)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function cu(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function fd(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,o),f.length===0)i.bufferSubData(l,0,h);else{f.sort((m,v)=>m.start-v.start);let u=0;for(let m=1;m<f.length;m++){let v=f[u],x=f[m];x.start<=v.start+v.count+1?v.count=Math.max(v.count,x.start+x.count-v.start):(++u,f[u]=x)}f.length=u+1;for(let m=0,v=f.length;m<v;m++){let x=f[m];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Bn=class i extends ze{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,f=t/o,u=e/c,m=[],v=[],x=[],p=[];for(let d=0;d<h;d++){let _=d*u-a;for(let g=0;g<l;g++){let y=g*f-r;v.push(y,-_,0),x.push(0,0,1),p.push(g/o),p.push(1-d/c)}}for(let d=0;d<c;d++)for(let _=0;_<o;_++){let g=_+l*d,y=_+l*(d+1),w=_+1+l*(d+1),M=_+1+l*d;m.push(g,y,M),m.push(y,w,M)}this.setIndex(m),this.setAttribute("position",new oe(v,3)),this.setAttribute("normal",new oe(x,3)),this.setAttribute("uv",new oe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},dd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pd=`#ifdef USE_ALPHAHASH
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
#endif`,md=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_d=`#ifdef USE_AOMAP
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
#endif`,yd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Md=`#ifdef USE_BATCHING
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
#endif`,Sd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Td=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ad=`#ifdef USE_IRIDESCENCE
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
#endif`,Ed=`#ifdef USE_BUMPMAP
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
#endif`,Rd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Id=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ld=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Dd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ud=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Nd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Fd=`#define PI 3.141592653589793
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
} // validated`,Od=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bd=`vec3 transformedNormal = objectNormal;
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
#endif`,zd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xd=`#ifdef USE_ENVMAP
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
#endif`,qd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yd=`#ifdef USE_ENVMAP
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
#endif`,Zd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jd=`#ifdef USE_ENVMAP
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
#endif`,$d=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tp=`#ifdef USE_GRADIENTMAP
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
}`,ep=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,np=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sp=`uniform bool receiveShadow;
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
#endif`,rp=`#ifdef USE_ENVMAP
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
#endif`,op=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hp=`PhysicalMaterial material;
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
#endif`,up=`struct PhysicalMaterial {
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
}`,fp=`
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
#endif`,dp=`#if defined( RE_IndirectDiffuse )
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
#endif`,pp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_p=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sp=`#if defined( USE_POINTS_UV )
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
#endif`,bp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ap=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ep=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rp=`#ifdef USE_MORPHTARGETS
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
#endif`,Cp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ip=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Up=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Np=`#ifdef USE_NORMALMAP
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
#endif`,Fp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Op=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,Jp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$p=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Kp=`float getShadowMask() {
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
}`,Qp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jp=`#ifdef USE_SKINNING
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
#endif`,tm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,em=`#ifdef USE_SKINNING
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
#endif`,nm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,im=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,om=`#ifdef USE_TRANSMISSION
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
#endif`,am=`#ifdef USE_TRANSMISSION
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
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,um=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dm=`uniform sampler2D t2D;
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
}`,pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xm=`#include <common>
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
}`,_m=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ym=`#define DISTANCE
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
}`,Mm=`#define DISTANCE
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
}`,Sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wm=`uniform float scale;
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
}`,Tm=`uniform vec3 diffuse;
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
}`,Am=`#include <common>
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
}`,Rm=`#define LAMBERT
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
}`,Cm=`#define LAMBERT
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
}`,Im=`#define MATCAP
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
}`,Pm=`#define MATCAP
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
}`,Lm=`#define NORMAL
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
}`,Dm=`#define NORMAL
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
}`,Um=`#define PHONG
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
}`,Nm=`#define PHONG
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
}`,Fm=`#define STANDARD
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
}`,Om=`#define STANDARD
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
}`,Bm=`#define TOON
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
}`,zm=`#define TOON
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
}`,km=`uniform float size;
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
}`,Vm=`uniform vec3 diffuse;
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
}`,Hm=`#include <common>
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
}`,Gm=`uniform vec3 color;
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
}`,Wm=`uniform float rotation;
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
}`,Xm=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:dd,alphahash_pars_fragment:pd,alphamap_fragment:md,alphamap_pars_fragment:gd,alphatest_fragment:vd,alphatest_pars_fragment:xd,aomap_fragment:_d,aomap_pars_fragment:yd,batching_pars_vertex:Md,batching_vertex:Sd,begin_vertex:bd,beginnormal_vertex:wd,bsdfs:Td,iridescence_fragment:Ad,bumpmap_pars_fragment:Ed,clipping_planes_fragment:Rd,clipping_planes_pars_fragment:Cd,clipping_planes_pars_vertex:Id,clipping_planes_vertex:Pd,color_fragment:Ld,color_pars_fragment:Dd,color_pars_vertex:Ud,color_vertex:Nd,common:Fd,cube_uv_reflection_fragment:Od,defaultnormal_vertex:Bd,displacementmap_pars_vertex:zd,displacementmap_vertex:kd,emissivemap_fragment:Vd,emissivemap_pars_fragment:Hd,colorspace_fragment:Gd,colorspace_pars_fragment:Wd,envmap_fragment:Xd,envmap_common_pars_fragment:qd,envmap_pars_fragment:Yd,envmap_pars_vertex:Zd,envmap_physical_pars_fragment:rp,envmap_vertex:Jd,fog_vertex:$d,fog_pars_vertex:Kd,fog_fragment:Qd,fog_pars_fragment:jd,gradientmap_pars_fragment:tp,lightmap_pars_fragment:ep,lights_lambert_fragment:np,lights_lambert_pars_fragment:ip,lights_pars_begin:sp,lights_toon_fragment:op,lights_toon_pars_fragment:ap,lights_phong_fragment:cp,lights_phong_pars_fragment:lp,lights_physical_fragment:hp,lights_physical_pars_fragment:up,lights_fragment_begin:fp,lights_fragment_maps:dp,lights_fragment_end:pp,logdepthbuf_fragment:mp,logdepthbuf_pars_fragment:gp,logdepthbuf_pars_vertex:vp,logdepthbuf_vertex:xp,map_fragment:_p,map_pars_fragment:yp,map_particle_fragment:Mp,map_particle_pars_fragment:Sp,metalnessmap_fragment:bp,metalnessmap_pars_fragment:wp,morphinstance_vertex:Tp,morphcolor_vertex:Ap,morphnormal_vertex:Ep,morphtarget_pars_vertex:Rp,morphtarget_vertex:Cp,normal_fragment_begin:Ip,normal_fragment_maps:Pp,normal_pars_fragment:Lp,normal_pars_vertex:Dp,normal_vertex:Up,normalmap_pars_fragment:Np,clearcoat_normal_fragment_begin:Fp,clearcoat_normal_fragment_maps:Op,clearcoat_pars_fragment:Bp,iridescence_pars_fragment:zp,opaque_fragment:kp,packing:Vp,premultiplied_alpha_fragment:Hp,project_vertex:Gp,dithering_fragment:Wp,dithering_pars_fragment:Xp,roughnessmap_fragment:qp,roughnessmap_pars_fragment:Yp,shadowmap_pars_fragment:Zp,shadowmap_pars_vertex:Jp,shadowmap_vertex:$p,shadowmask_pars_fragment:Kp,skinbase_vertex:Qp,skinning_pars_vertex:jp,skinning_vertex:tm,skinnormal_vertex:em,specularmap_fragment:nm,specularmap_pars_fragment:im,tonemapping_fragment:sm,tonemapping_pars_fragment:rm,transmission_fragment:om,transmission_pars_fragment:am,uv_pars_fragment:cm,uv_pars_vertex:lm,uv_vertex:hm,worldpos_vertex:um,background_vert:fm,background_frag:dm,backgroundCube_vert:pm,backgroundCube_frag:mm,cube_vert:gm,cube_frag:vm,depth_vert:xm,depth_frag:_m,distanceRGBA_vert:ym,distanceRGBA_frag:Mm,equirect_vert:Sm,equirect_frag:bm,linedashed_vert:wm,linedashed_frag:Tm,meshbasic_vert:Am,meshbasic_frag:Em,meshlambert_vert:Rm,meshlambert_frag:Cm,meshmatcap_vert:Im,meshmatcap_frag:Pm,meshnormal_vert:Lm,meshnormal_frag:Dm,meshphong_vert:Um,meshphong_frag:Nm,meshphysical_vert:Fm,meshphysical_frag:Om,meshtoon_vert:Bm,meshtoon_frag:zm,points_vert:km,points_frag:Vm,shadow_vert:Hm,shadow_frag:Gm,sprite_vert:Wm,sprite_frag:Xm},bt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Dn={basic:{uniforms:$e([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:$e([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:$e([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:$e([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:$e([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:$e([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:$e([bt.points,bt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:$e([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:$e([bt.common,bt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:$e([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:$e([bt.sprite,bt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:$e([bt.common,bt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:$e([bt.lights,bt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Dn.physical={uniforms:$e([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var Nr={r:0,b:0,g:0},Ii=new rn,qm=new Yt;function Ym(i,t,e,n,s,r,a){let o=new Zt(0),c=r===!0?0:1,l,h,f=null,u=0,m=null;function v(_){let g=_.isScene===!0?_.background:null;return g&&g.isTexture&&(g=(_.backgroundBlurriness>0?e:t).get(g)),g}function x(_){let g=!1,y=v(_);y===null?d(o,c):y&&y.isColor&&(d(y,1),g=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||g)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(_,g){let y=v(g);y&&(y.isCubeTexture||y.mapping===Ao)?(h===void 0&&(h=new ge(new ei(1,1,1),new On({name:"BackgroundCubeMaterial",uniforms:Ms(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,M,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ii.copy(g.backgroundRotation),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(qm.makeRotationFromEuler(Ii)),h.material.toneMapped=ie.getTransfer(y.colorSpace)!==me,(f!==y||u!==y.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,f=y,u=y.version,m=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ge(new Bn(2,2),new On({name:"BackgroundMaterial",uniforms:Ms(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=ie.getTransfer(y.colorSpace)!==me,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||u!==y.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,f=y,u=y.version,m=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function d(_,g){_.getRGB(Nr,au(i)),n.buffers.color.setClear(Nr.r,Nr.g,Nr.b,g,a)}return{getClearColor:function(){return o},setClearColor:function(_,g=1){o.set(_),c=g,d(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,d(o,c)},render:x,addToRenderList:p}}function Zm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(b,S,C,L,F){let k=!1,D=f(L,C,S);r!==D&&(r=D,l(r.object)),k=m(b,L,C,F),k&&v(b,L,C,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,y(b,S,C,L),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function f(b,S,C){let L=C.wireframe===!0,F=n[b.id];F===void 0&&(F={},n[b.id]=F);let k=F[S.id];k===void 0&&(k={},F[S.id]=k);let D=k[L];return D===void 0&&(D=u(c()),k[L]=D),D}function u(b){let S=[],C=[],L=[];for(let F=0;F<e;F++)S[F]=0,C[F]=0,L[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:C,attributeDivisors:L,object:b,attributes:{},index:null}}function m(b,S,C,L){let F=r.attributes,k=S.attributes,D=0,G=C.getAttributes();for(let O in G)if(G[O].location>=0){let q=F[O],nt=k[O];if(nt===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(nt=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(nt=b.instanceColor)),q===void 0||q.attribute!==nt||nt&&q.data!==nt.data)return!0;D++}return r.attributesNum!==D||r.index!==L}function v(b,S,C,L){let F={},k=S.attributes,D=0,G=C.getAttributes();for(let O in G)if(G[O].location>=0){let q=k[O];q===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(q=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(q=b.instanceColor));let nt={};nt.attribute=q,q&&q.data&&(nt.data=q.data),F[O]=nt,D++}r.attributes=F,r.attributesNum=D,r.index=L}function x(){let b=r.newAttributes;for(let S=0,C=b.length;S<C;S++)b[S]=0}function p(b){d(b,0)}function d(b,S){let C=r.newAttributes,L=r.enabledAttributes,F=r.attributeDivisors;C[b]=1,L[b]===0&&(i.enableVertexAttribArray(b),L[b]=1),F[b]!==S&&(i.vertexAttribDivisor(b,S),F[b]=S)}function _(){let b=r.newAttributes,S=r.enabledAttributes;for(let C=0,L=S.length;C<L;C++)S[C]!==b[C]&&(i.disableVertexAttribArray(C),S[C]=0)}function g(b,S,C,L,F,k,D){D===!0?i.vertexAttribIPointer(b,S,C,F,k):i.vertexAttribPointer(b,S,C,L,F,k)}function y(b,S,C,L){x();let F=L.attributes,k=C.getAttributes(),D=S.defaultAttributeValues;for(let G in k){let O=k[G];if(O.location>=0){let $=F[G];if($===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&($=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&($=b.instanceColor)),$!==void 0){let q=$.normalized,nt=$.itemSize,lt=t.get($);if(lt===void 0)continue;let it=lt.buffer,W=lt.type,K=lt.bytesPerElement,at=W===i.INT||W===i.UNSIGNED_INT||$.gpuType===Kc;if($.isInterleavedBufferAttribute){let st=$.data,It=st.stride,zt=$.offset;if(st.isInstancedInterleavedBuffer){for(let Et=0;Et<O.locationSize;Et++)d(O.location+Et,st.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Et=0;Et<O.locationSize;Et++)p(O.location+Et);i.bindBuffer(i.ARRAY_BUFFER,it);for(let Et=0;Et<O.locationSize;Et++)g(O.location+Et,nt/O.locationSize,W,q,It*K,(zt+nt/O.locationSize*Et)*K,at)}else{if($.isInstancedBufferAttribute){for(let st=0;st<O.locationSize;st++)d(O.location+st,$.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let st=0;st<O.locationSize;st++)p(O.location+st);i.bindBuffer(i.ARRAY_BUFFER,it);for(let st=0;st<O.locationSize;st++)g(O.location+st,nt/O.locationSize,W,q,nt*K,nt/O.locationSize*st*K,at)}}else if(D!==void 0){let q=D[G];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(O.location,q);break;case 3:i.vertexAttrib3fv(O.location,q);break;case 4:i.vertexAttrib4fv(O.location,q);break;default:i.vertexAttrib1fv(O.location,q)}}}}_()}function w(){E();for(let b in n){let S=n[b];for(let C in S){let L=S[C];for(let F in L)h(L[F].object),delete L[F];delete S[C]}delete n[b]}}function M(b){if(n[b.id]===void 0)return;let S=n[b.id];for(let C in S){let L=S[C];for(let F in L)h(L[F].object),delete L[F];delete S[C]}delete n[b.id]}function A(b){for(let S in n){let C=n[S];if(C[b.id]===void 0)continue;let L=C[b.id];for(let F in L)h(L[F].object),delete L[F];delete C[b.id]}}function E(){T(),a=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:T,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:p,disableUnusedAttributes:_}}function Jm(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),e.update(h,n,f))}function o(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let m=0;for(let v=0;v<f;v++)m+=h[v];e.update(m,n,1)}function c(l,h,f,u){if(f===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let v=0;v<l.length;v++)a(l[v],h[v],u[v]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,f);let v=0;for(let x=0;x<f;x++)v+=h[x]*u[x];e.update(v,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function $m(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==xn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let E=A===or&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Qn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==An&&!E)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),g=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=v>0,M=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:m,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:_,maxVaryings:g,maxFragmentUniforms:y,vertexTextures:w,maxSamples:M}}function Km(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Jn,o=new Kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let m=f.length!==0||u||n!==0||s;return s=u,n=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,m){let v=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,d=i.get(f);if(!s||v===null||v.length===0||r&&!p)r?h(null):l();else{let _=r?0:n,g=_*4,y=d.clippingState||null;c.value=y,y=h(v,u,g,m);for(let w=0;w!==g;++w)y[w]=e[w];d.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,m,v){let x=f!==null?f.length:0,p=null;if(x!==0){if(p=c.value,v!==!0||p===null){let d=m+x*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<d)&&(p=new Float32Array(d));for(let g=0,y=m;g!==x;++g,y+=4)a.copy(f[g]).applyMatrix4(_,o),a.normal.toArray(p,y),p[y+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function Qm(i){let t=new WeakMap;function e(a,o){return o===Na?a.mapping=vs:o===Fa&&(a.mapping=xs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Na||o===Fa)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new gc(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var oo=class extends so{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},hs=4,ah=[.125,.215,.35,.446,.526,.582],Ni=20,pa=new oo,ch=new Zt,ma=null,ga=0,va=0,xa=!1,Li=(1+Math.sqrt(5))/2,cs=1/Li,lh=[new B(-Li,cs,0),new B(Li,cs,0),new B(-cs,0,Li),new B(cs,0,Li),new B(0,Li,-cs),new B(0,Li,cs),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],Ss=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ma=this._renderer.getRenderTarget(),ga=this._renderer.getActiveCubeFace(),va=this._renderer.getActiveMipmapLevel(),xa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ma,ga,va),this._renderer.xr.enabled=xa,t.scissorTest=!1,Fr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===vs||t.mapping===xs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ma=this._renderer.getRenderTarget(),ga=this._renderer.getActiveCubeFace(),va=this._renderer.getActiveMipmapLevel(),xa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Un,minFilter:Un,generateMipmaps:!1,type:or,format:xn,colorSpace:Ts,depthBuffer:!1},s=hh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jm(r)),this._blurMaterial=t0(r,t,e)}return s}_compileMaterial(t){let e=new ge(this._lodPlanes[0],t);this._renderer.compile(e,pa)}_sceneToCubeUV(t,e,n,s){let o=new Ke(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(ch),h.toneMapping=_i,h.autoClear=!1;let m=new Si({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),v=new ge(new ei,m),x=!1,p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,x=!0):(m.color.copy(ch),x=!0);for(let d=0;d<6;d++){let _=d%3;_===0?(o.up.set(0,c[d],0),o.lookAt(l[d],0,0)):_===1?(o.up.set(0,0,c[d]),o.lookAt(0,l[d],0)):(o.up.set(0,c[d],0),o.lookAt(0,0,l[d]));let g=this._cubeSize;Fr(s,_*g,d>2?g:0,g,g),h.setRenderTarget(s),x&&h.render(v,o),h.render(t,o)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===vs||t.mapping===xs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=fh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=uh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ge(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;Fr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,pa)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=lh[(s-r-1)%lh.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new ge(this._lodPlanes[s],l),u=l.uniforms,m=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Ni-1),x=r/v,p=isFinite(r)?1+Math.floor(h*x):Ni;p>Ni&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ni}`);let d=[],_=0;for(let A=0;A<Ni;++A){let E=A/x,T=Math.exp(-E*E/2);d.push(T),A===0?_+=T:A<p&&(_+=2*T)}for(let A=0;A<d.length;A++)d[A]=d[A]/_;u.envMap.value=t.texture,u.samples.value=p,u.weights.value=d,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:g}=this;u.dTheta.value=v,u.mipInt.value=g-n;let y=this._sizeLods[s],w=3*y*(s>g-hs?s-g+hs:0),M=4*(this._cubeSize-y);Fr(e,w,M,3*y,2*y),c.setRenderTarget(e),c.render(f,pa)}};function jm(i){let t=[],e=[],n=[],s=i,r=i-hs+1+ah.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-hs?c=ah[a-i+hs-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],m=6,v=6,x=3,p=2,d=1,_=new Float32Array(x*v*m),g=new Float32Array(p*v*m),y=new Float32Array(d*v*m);for(let M=0;M<m;M++){let A=M%3*2/3-1,E=M>2?0:-1,T=[A,E,0,A+2/3,E,0,A+2/3,E+1,0,A,E,0,A+2/3,E+1,0,A,E+1,0];_.set(T,x*v*M),g.set(u,p*v*M);let b=[M,M,M,M,M,M];y.set(b,d*v*M)}let w=new ze;w.setAttribute("position",new be(_,x)),w.setAttribute("uv",new be(g,p)),w.setAttribute("faceIndex",new be(y,d)),t.push(w),s>hs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function hh(i,t,e){let n=new jn(i,t,e);return n.texture.mapping=Ao,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Fr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function t0(i,t,e){let n=new Float32Array(Ni),s=new B(0,1,0);return new On({name:"SphericalGaussianBlur",defines:{n:Ni,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:sl(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function uh(){return new On({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sl(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function fh(){return new On({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xi,depthTest:!1,depthWrite:!1})}function sl(){return`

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
	`}function e0(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Na||c===Fa,h=c===vs||c===xs;if(l||h){let f=t.get(o),u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new Ss(i)),f=l?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let m=o.image;return l&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new Ss(i)),f=l?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function n0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Hs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function i0(i,t,e,n){let s={},r=new WeakMap;function a(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let v in u.attributes)t.remove(u.attributes[v]);for(let v in u.morphAttributes){let x=u.morphAttributes[v];for(let p=0,d=x.length;p<d;p++)t.remove(x[p])}u.removeEventListener("dispose",a),delete s[u.id];let m=r.get(u);m&&(t.remove(m),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function c(f){let u=f.attributes;for(let v in u)t.update(u[v],i.ARRAY_BUFFER);let m=f.morphAttributes;for(let v in m){let x=m[v];for(let p=0,d=x.length;p<d;p++)t.update(x[p],i.ARRAY_BUFFER)}}function l(f){let u=[],m=f.index,v=f.attributes.position,x=0;if(m!==null){let _=m.array;x=m.version;for(let g=0,y=_.length;g<y;g+=3){let w=_[g+0],M=_[g+1],A=_[g+2];u.push(w,M,M,A,A,w)}}else if(v!==void 0){let _=v.array;x=v.version;for(let g=0,y=_.length/3-1;g<y;g+=3){let w=g+0,M=g+1,A=g+2;u.push(w,M,M,A,A,w)}}else return;let p=new(ru(u)?io:no)(u,1);p.version=x;let d=r.get(f);d&&t.remove(d),r.set(f,p)}function h(f){let u=r.get(f);if(u){let m=f.index;m!==null&&u.version<m.version&&l(f)}else l(f);return r.get(f)}return{get:o,update:c,getWireframeAttribute:h}}function s0(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,m){i.drawElements(n,m,r,u*a),e.update(m,n,1)}function l(u,m,v){v!==0&&(i.drawElementsInstanced(n,m,r,u*a,v),e.update(m,n,v))}function h(u,m,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,u,0,v);let p=0;for(let d=0;d<v;d++)p+=m[d];e.update(p,n,1)}function f(u,m,v,x){if(v===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<u.length;d++)l(u[d]/a,m[d],x[d]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,r,u,0,x,0,v);let d=0;for(let _=0;_<v;_++)d+=m[_]*x[_];e.update(d,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function r0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function o0(i,t,e){let n=new WeakMap,s=new Se;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let T=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();let m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],g=0;m===!0&&(g=1),v===!0&&(g=2),x===!0&&(g=3);let y=o.attributes.position.count*g,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*w*4*f),A=new jr(M,y,w,f);A.type=An,A.needsUpdate=!0;let E=g*4;for(let b=0;b<f;b++){let S=p[b],C=d[b],L=_[b],F=y*w*4*b;for(let k=0;k<S.count;k++){let D=k*E;m===!0&&(s.fromBufferAttribute(S,k),M[F+D+0]=s.x,M[F+D+1]=s.y,M[F+D+2]=s.z,M[F+D+3]=0),v===!0&&(s.fromBufferAttribute(C,k),M[F+D+4]=s.x,M[F+D+5]=s.y,M[F+D+6]=s.z,M[F+D+7]=0),x===!0&&(s.fromBufferAttribute(L,k),M[F+D+8]=s.x,M[F+D+9]=s.y,M[F+D+10]=s.z,M[F+D+11]=L.itemSize===4?s.w:1)}}u={count:f,texture:A,size:new yt(y,w)},n.set(o,u),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let x=0;x<l.length;x++)m+=l[x];let v=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function a0(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return f}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var ao=class extends sn{constructor(t,e,n,s,r,a,o,c,l,h=ds){if(h!==ds&&h!==ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ds&&(n=Bi),n===void 0&&h===ys&&(n=_s),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:un,this.minFilter=c!==void 0?c:un,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},lu=new sn,dh=new ao(1,1),hu=new jr,uu=new pc,fu=new ro,ph=[],mh=[],gh=new Float32Array(16),vh=new Float32Array(9),xh=new Float32Array(4);function As(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ph[s];if(r===void 0&&(r=new Float32Array(s),ph[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ne(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Fe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ro(i,t){let e=mh[t];e===void 0&&(e=new Int32Array(t),mh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function c0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function l0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2fv(this.addr,t),Fe(e,t)}}function h0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;i.uniform3fv(this.addr,t),Fe(e,t)}}function u0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4fv(this.addr,t),Fe(e,t)}}function f0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;xh.set(n),i.uniformMatrix2fv(this.addr,!1,xh),Fe(e,n)}}function d0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;vh.set(n),i.uniformMatrix3fv(this.addr,!1,vh),Fe(e,n)}}function p0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;gh.set(n),i.uniformMatrix4fv(this.addr,!1,gh),Fe(e,n)}}function m0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function g0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2iv(this.addr,t),Fe(e,t)}}function v0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3iv(this.addr,t),Fe(e,t)}}function x0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4iv(this.addr,t),Fe(e,t)}}function _0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function y0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2uiv(this.addr,t),Fe(e,t)}}function M0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3uiv(this.addr,t),Fe(e,t)}}function S0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4uiv(this.addr,t),Fe(e,t)}}function b0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(dh.compareFunction=su,r=dh):r=lu,e.setTexture2D(t||r,s)}function w0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||uu,s)}function T0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||fu,s)}function A0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||hu,s)}function E0(i){switch(i){case 5126:return c0;case 35664:return l0;case 35665:return h0;case 35666:return u0;case 35674:return f0;case 35675:return d0;case 35676:return p0;case 5124:case 35670:return m0;case 35667:case 35671:return g0;case 35668:case 35672:return v0;case 35669:case 35673:return x0;case 5125:return _0;case 36294:return y0;case 36295:return M0;case 36296:return S0;case 35678:case 36198:case 36298:case 36306:case 35682:return b0;case 35679:case 36299:case 36307:return w0;case 35680:case 36300:case 36308:case 36293:return T0;case 36289:case 36303:case 36311:case 36292:return A0}}function R0(i,t){i.uniform1fv(this.addr,t)}function C0(i,t){let e=As(t,this.size,2);i.uniform2fv(this.addr,e)}function I0(i,t){let e=As(t,this.size,3);i.uniform3fv(this.addr,e)}function P0(i,t){let e=As(t,this.size,4);i.uniform4fv(this.addr,e)}function L0(i,t){let e=As(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function D0(i,t){let e=As(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function U0(i,t){let e=As(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function N0(i,t){i.uniform1iv(this.addr,t)}function F0(i,t){i.uniform2iv(this.addr,t)}function O0(i,t){i.uniform3iv(this.addr,t)}function B0(i,t){i.uniform4iv(this.addr,t)}function z0(i,t){i.uniform1uiv(this.addr,t)}function k0(i,t){i.uniform2uiv(this.addr,t)}function V0(i,t){i.uniform3uiv(this.addr,t)}function H0(i,t){i.uniform4uiv(this.addr,t)}function G0(i,t,e){let n=this.cache,s=t.length,r=Ro(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||lu,r[a])}function W0(i,t,e){let n=this.cache,s=t.length,r=Ro(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||uu,r[a])}function X0(i,t,e){let n=this.cache,s=t.length,r=Ro(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||fu,r[a])}function q0(i,t,e){let n=this.cache,s=t.length,r=Ro(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||hu,r[a])}function Y0(i){switch(i){case 5126:return R0;case 35664:return C0;case 35665:return I0;case 35666:return P0;case 35674:return L0;case 35675:return D0;case 35676:return U0;case 5124:case 35670:return N0;case 35667:case 35671:return F0;case 35668:case 35672:return O0;case 35669:case 35673:return B0;case 5125:return z0;case 36294:return k0;case 36295:return V0;case 36296:return H0;case 35678:case 36198:case 36298:case 36306:case 35682:return G0;case 35679:case 36299:case 36307:return W0;case 35680:case 36300:case 36308:case 36293:return X0;case 36289:case 36303:case 36311:case 36292:return q0}}var vc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=E0(e.type)}},xc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Y0(e.type)}},_c=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},_a=/(\w+)(\])?(\[|\.)?/g;function _h(i,t){i.seq.push(t),i.map[t.id]=t}function Z0(i,t,e){let n=i.name,s=n.length;for(_a.lastIndex=0;;){let r=_a.exec(n),a=_a.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){_h(e,l===void 0?new vc(o,i,t):new xc(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new _c(o),_h(e,f)),e=f}}}var ms=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Z0(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function yh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var J0=37297,$0=0;function K0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Mh=new Kt;function Q0(i){ie._getMatrix(Mh,ie.workingColorSpace,i);let t=`mat3( ${Mh.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(i)){case Eo:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Sh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+K0(i.getShaderSource(t),a)}else return s}function j0(i,t){let e=Q0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function tg(i,t){let e;switch(t){case Tf:e="Linear";break;case Af:e="Reinhard";break;case Ef:e="Cineon";break;case Rf:e="ACESFilmic";break;case If:e="AgX";break;case $c:e="Neutral";break;case Cf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Or=new B;function eg(){ie.getLuminanceCoefficients(Or);let i=Or.x.toFixed(4),t=Or.y.toFixed(4),e=Or.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ng(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gs).join(`
`)}function ig(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function sg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Gs(i){return i!==""}function bh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function wh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var rg=/^[ \t]*#include +<([\w\d./]+)>/gm;function yc(i){return i.replace(rg,ag)}var og=new Map;function ag(i,t){let e=Qt[t];if(e===void 0){let n=og.get(t);if(n!==void 0)e=Qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return yc(e)}var cg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Th(i){return i.replace(cg,lg)}function lg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ah(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function hg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Xh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Jc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Zn&&(t="SHADOWMAP_TYPE_VSM"),t}function ug(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case vs:case xs:t="ENVMAP_TYPE_CUBE";break;case Ao:t="ENVMAP_TYPE_CUBE_UV";break}return t}function fg(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===xs&&(t="ENVMAP_MODE_REFRACTION"),t}function dg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case qh:t="ENVMAP_BLENDING_MULTIPLY";break;case bf:t="ENVMAP_BLENDING_MIX";break;case wf:t="ENVMAP_BLENDING_ADD";break}return t}function pg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function mg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=hg(e),l=ug(e),h=fg(e),f=dg(e),u=pg(e),m=ng(e),v=ig(r),x=s.createProgram(),p,d,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Gs).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Gs).join(`
`),d.length>0&&(d+=`
`)):(p=[Ah(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gs).join(`
`),d=[Ah(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_i?"#define TONE_MAPPING":"",e.toneMapping!==_i?Qt.tonemapping_pars_fragment:"",e.toneMapping!==_i?tg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,j0("linearToOutputTexel",e.outputColorSpace),eg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Gs).join(`
`)),a=yc(a),a=bh(a,e),a=wh(a,e),o=yc(o),o=bh(o,e),o=wh(o,e),a=Th(a),o=Th(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",e.glslVersion===kl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===kl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let g=_+p+a,y=_+d+o,w=yh(s,s.VERTEX_SHADER,g),M=yh(s,s.FRAGMENT_SHADER,y);s.attachShader(x,w),s.attachShader(x,M),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(S){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(x).trim(),L=s.getShaderInfoLog(w).trim(),F=s.getShaderInfoLog(M).trim(),k=!0,D=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,w,M);else{let G=Sh(s,w,"vertex"),O=Sh(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+C+`
`+G+`
`+O)}else C!==""?console.warn("THREE.WebGLProgram: Program Info Log:",C):(L===""||F==="")&&(D=!1);D&&(S.diagnostics={runnable:k,programLog:C,vertexShader:{log:L,prefix:p},fragmentShader:{log:F,prefix:d}})}s.deleteShader(w),s.deleteShader(M),E=new ms(s,x),T=sg(s,x)}let E;this.getUniforms=function(){return E===void 0&&A(this),E};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,J0)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=M,this}var gg=0,Mc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Sc(t),e.set(t,n)),n}},Sc=class{constructor(t){this.id=gg++,this.code=t,this.usedTimes=0}};function vg(i,t,e,n,s,r,a){let o=new eo,c=new Mc,l=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,m=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(T){return l.add(T),T===0?"uv":`uv${T}`}function p(T,b,S,C,L){let F=C.fog,k=L.geometry,D=T.isMeshStandardMaterial?C.environment:null,G=(T.isMeshStandardMaterial?e:t).get(T.envMap||D),O=G&&G.mapping===Ao?G.image.height:null,$=v[T.type];T.precision!==null&&(m=s.getMaxPrecision(T.precision),m!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",m,"instead."));let q=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,nt=q!==void 0?q.length:0,lt=0;k.morphAttributes.position!==void 0&&(lt=1),k.morphAttributes.normal!==void 0&&(lt=2),k.morphAttributes.color!==void 0&&(lt=3);let it,W,K,at;if($){let pt=Dn[$];it=pt.vertexShader,W=pt.fragmentShader}else it=T.vertexShader,W=T.fragmentShader,c.update(T),K=c.getVertexShaderID(T),at=c.getFragmentShaderID(T);let st=i.getRenderTarget(),It=i.state.buffers.depth.getReversed(),zt=L.isInstancedMesh===!0,Et=L.isBatchedMesh===!0,Gt=!!T.map,et=!!T.matcap,ct=!!G,U=!!T.aoMap,Ut=!!T.lightMap,rt=!!T.bumpMap,At=!!T.normalMap,gt=!!T.displacementMap,Vt=!!T.emissiveMap,Pt=!!T.metalnessMap,P=!!T.roughnessMap,R=T.anisotropy>0,X=T.clearcoat>0,j=T.dispersion>0,ot=T.iridescence>0,Q=T.sheen>0,Nt=T.transmission>0,St=R&&!!T.anisotropyMap,Rt=X&&!!T.clearcoatMap,jt=X&&!!T.clearcoatNormalMap,ht=X&&!!T.clearcoatRoughnessMap,Dt=ot&&!!T.iridescenceMap,Ht=ot&&!!T.iridescenceThicknessMap,Wt=Q&&!!T.sheenColorMap,Tt=Q&&!!T.sheenRoughnessMap,ft=!!T.specularMap,vt=!!T.specularColorMap,Lt=!!T.specularIntensityMap,z=Nt&&!!T.transmissionMap,ut=Nt&&!!T.thicknessMap,J=!!T.gradientMap,tt=!!T.alphaMap,wt=T.alphaTest>0,Mt=!!T.alphaHash,Xt=!!T.extensions,se=_i;T.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(se=i.toneMapping);let ne={shaderID:$,shaderType:T.type,shaderName:T.name,vertexShader:it,fragmentShader:W,defines:T.defines,customVertexShaderID:K,customFragmentShaderID:at,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:m,batching:Et,batchingColor:Et&&L._colorsTexture!==null,instancing:zt,instancingColor:zt&&L.instanceColor!==null,instancingMorph:zt&&L.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Ts,alphaToCoverage:!!T.alphaToCoverage,map:Gt,matcap:et,envMap:ct,envMapMode:ct&&G.mapping,envMapCubeUVHeight:O,aoMap:U,lightMap:Ut,bumpMap:rt,normalMap:At,displacementMap:u&&gt,emissiveMap:Vt,normalMapObjectSpace:At&&T.normalMapType===Nf,normalMapTangentSpace:At&&T.normalMapType===iu,metalnessMap:Pt,roughnessMap:P,anisotropy:R,anisotropyMap:St,clearcoat:X,clearcoatMap:Rt,clearcoatNormalMap:jt,clearcoatRoughnessMap:ht,dispersion:j,iridescence:ot,iridescenceMap:Dt,iridescenceThicknessMap:Ht,sheen:Q,sheenColorMap:Wt,sheenRoughnessMap:Tt,specularMap:ft,specularColorMap:vt,specularIntensityMap:Lt,transmission:Nt,transmissionMap:z,thicknessMap:ut,gradientMap:J,opaque:T.transparent===!1&&T.blending===fs&&T.alphaToCoverage===!1,alphaMap:tt,alphaTest:wt,alphaHash:Mt,combine:T.combine,mapUv:Gt&&x(T.map.channel),aoMapUv:U&&x(T.aoMap.channel),lightMapUv:Ut&&x(T.lightMap.channel),bumpMapUv:rt&&x(T.bumpMap.channel),normalMapUv:At&&x(T.normalMap.channel),displacementMapUv:gt&&x(T.displacementMap.channel),emissiveMapUv:Vt&&x(T.emissiveMap.channel),metalnessMapUv:Pt&&x(T.metalnessMap.channel),roughnessMapUv:P&&x(T.roughnessMap.channel),anisotropyMapUv:St&&x(T.anisotropyMap.channel),clearcoatMapUv:Rt&&x(T.clearcoatMap.channel),clearcoatNormalMapUv:jt&&x(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&x(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&x(T.iridescenceMap.channel),iridescenceThicknessMapUv:Ht&&x(T.iridescenceThicknessMap.channel),sheenColorMapUv:Wt&&x(T.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&x(T.sheenRoughnessMap.channel),specularMapUv:ft&&x(T.specularMap.channel),specularColorMapUv:vt&&x(T.specularColorMap.channel),specularIntensityMapUv:Lt&&x(T.specularIntensityMap.channel),transmissionMapUv:z&&x(T.transmissionMap.channel),thicknessMapUv:ut&&x(T.thicknessMap.channel),alphaMapUv:tt&&x(T.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(At||R),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!k.attributes.uv&&(Gt||tt),fog:!!F,useFog:T.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:It,skinning:L.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:lt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&S.length>0,shadowMapType:i.shadowMap.type,toneMapping:se,decodeVideoTexture:Gt&&T.map.isVideoTexture===!0&&ie.getTransfer(T.map.colorSpace)===me,decodeVideoTextureEmissive:Vt&&T.emissiveMap.isVideoTexture===!0&&ie.getTransfer(T.emissiveMap.colorSpace)===me,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Tn,flipSided:T.side===nn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Xt&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&T.extensions.multiDraw===!0||Et)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return ne.vertexUv1s=l.has(1),ne.vertexUv2s=l.has(2),ne.vertexUv3s=l.has(3),l.clear(),ne}function d(T){let b=[];if(T.shaderID?b.push(T.shaderID):(b.push(T.customVertexShaderID),b.push(T.customFragmentShaderID)),T.defines!==void 0)for(let S in T.defines)b.push(S),b.push(T.defines[S]);return T.isRawShaderMaterial===!1&&(_(b,T),g(b,T),b.push(i.outputColorSpace)),b.push(T.customProgramCacheKey),b.join()}function _(T,b){T.push(b.precision),T.push(b.outputColorSpace),T.push(b.envMapMode),T.push(b.envMapCubeUVHeight),T.push(b.mapUv),T.push(b.alphaMapUv),T.push(b.lightMapUv),T.push(b.aoMapUv),T.push(b.bumpMapUv),T.push(b.normalMapUv),T.push(b.displacementMapUv),T.push(b.emissiveMapUv),T.push(b.metalnessMapUv),T.push(b.roughnessMapUv),T.push(b.anisotropyMapUv),T.push(b.clearcoatMapUv),T.push(b.clearcoatNormalMapUv),T.push(b.clearcoatRoughnessMapUv),T.push(b.iridescenceMapUv),T.push(b.iridescenceThicknessMapUv),T.push(b.sheenColorMapUv),T.push(b.sheenRoughnessMapUv),T.push(b.specularMapUv),T.push(b.specularColorMapUv),T.push(b.specularIntensityMapUv),T.push(b.transmissionMapUv),T.push(b.thicknessMapUv),T.push(b.combine),T.push(b.fogExp2),T.push(b.sizeAttenuation),T.push(b.morphTargetsCount),T.push(b.morphAttributeCount),T.push(b.numDirLights),T.push(b.numPointLights),T.push(b.numSpotLights),T.push(b.numSpotLightMaps),T.push(b.numHemiLights),T.push(b.numRectAreaLights),T.push(b.numDirLightShadows),T.push(b.numPointLightShadows),T.push(b.numSpotLightShadows),T.push(b.numSpotLightShadowsWithMaps),T.push(b.numLightProbes),T.push(b.shadowMapType),T.push(b.toneMapping),T.push(b.numClippingPlanes),T.push(b.numClipIntersection),T.push(b.depthPacking)}function g(T,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),T.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),T.push(o.mask)}function y(T){let b=v[T.type],S;if(b){let C=Dn[b];S=ad.clone(C.uniforms)}else S=T.uniforms;return S}function w(T,b){let S;for(let C=0,L=h.length;C<L;C++){let F=h[C];if(F.cacheKey===b){S=F,++S.usedTimes;break}}return S===void 0&&(S=new mg(i,b,T,r),h.push(S)),S}function M(T){if(--T.usedTimes===0){let b=h.indexOf(T);h[b]=h[h.length-1],h.pop(),T.destroy()}}function A(T){c.remove(T)}function E(){c.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:y,acquireProgram:w,releaseProgram:M,releaseShaderCache:A,programs:h,dispose:E}}function xg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function _g(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Eh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Rh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f,u,m,v,x,p){let d=i[t];return d===void 0?(d={id:f.id,object:f,geometry:u,material:m,groupOrder:v,renderOrder:f.renderOrder,z:x,group:p},i[t]=d):(d.id=f.id,d.object=f,d.geometry=u,d.material=m,d.groupOrder=v,d.renderOrder=f.renderOrder,d.z=x,d.group=p),t++,d}function o(f,u,m,v,x,p){let d=a(f,u,m,v,x,p);m.transmission>0?n.push(d):m.transparent===!0?s.push(d):e.push(d)}function c(f,u,m,v,x,p){let d=a(f,u,m,v,x,p);m.transmission>0?n.unshift(d):m.transparent===!0?s.unshift(d):e.unshift(d)}function l(f,u){e.length>1&&e.sort(f||_g),n.length>1&&n.sort(u||Eh),s.length>1&&s.sort(u||Eh)}function h(){for(let f=t,u=i.length;f<u;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function yg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Rh,i.set(n,[a])):s>=r.length?(a=new Rh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Mg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new Zt};break;case"SpotLight":e={position:new B,direction:new B,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function Sg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var bg=0;function wg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Tg(i){let t=new Mg,e=Sg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new B);let s=new B,r=new Yt,a=new Yt;function o(l){let h=0,f=0,u=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let m=0,v=0,x=0,p=0,d=0,_=0,g=0,y=0,w=0,M=0,A=0;l.sort(wg);for(let T=0,b=l.length;T<b;T++){let S=l[T],C=S.color,L=S.intensity,F=S.distance,k=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)h+=C.r*L,f+=C.g*L,u+=C.b*L;else if(S.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(S.sh.coefficients[D],L);A++}else if(S.isDirectionalLight){let D=t.get(S);if(D.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let G=S.shadow,O=e.get(S);O.shadowIntensity=G.intensity,O.shadowBias=G.bias,O.shadowNormalBias=G.normalBias,O.shadowRadius=G.radius,O.shadowMapSize=G.mapSize,n.directionalShadow[m]=O,n.directionalShadowMap[m]=k,n.directionalShadowMatrix[m]=S.shadow.matrix,_++}n.directional[m]=D,m++}else if(S.isSpotLight){let D=t.get(S);D.position.setFromMatrixPosition(S.matrixWorld),D.color.copy(C).multiplyScalar(L),D.distance=F,D.coneCos=Math.cos(S.angle),D.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),D.decay=S.decay,n.spot[x]=D;let G=S.shadow;if(S.map&&(n.spotLightMap[w]=S.map,w++,G.updateMatrices(S),S.castShadow&&M++),n.spotLightMatrix[x]=G.matrix,S.castShadow){let O=e.get(S);O.shadowIntensity=G.intensity,O.shadowBias=G.bias,O.shadowNormalBias=G.normalBias,O.shadowRadius=G.radius,O.shadowMapSize=G.mapSize,n.spotShadow[x]=O,n.spotShadowMap[x]=k,y++}x++}else if(S.isRectAreaLight){let D=t.get(S);D.color.copy(C).multiplyScalar(L),D.halfWidth.set(S.width*.5,0,0),D.halfHeight.set(0,S.height*.5,0),n.rectArea[p]=D,p++}else if(S.isPointLight){let D=t.get(S);if(D.color.copy(S.color).multiplyScalar(S.intensity),D.distance=S.distance,D.decay=S.decay,S.castShadow){let G=S.shadow,O=e.get(S);O.shadowIntensity=G.intensity,O.shadowBias=G.bias,O.shadowNormalBias=G.normalBias,O.shadowRadius=G.radius,O.shadowMapSize=G.mapSize,O.shadowCameraNear=G.camera.near,O.shadowCameraFar=G.camera.far,n.pointShadow[v]=O,n.pointShadowMap[v]=k,n.pointShadowMatrix[v]=S.shadow.matrix,g++}n.point[v]=D,v++}else if(S.isHemisphereLight){let D=t.get(S);D.skyColor.copy(S.color).multiplyScalar(L),D.groundColor.copy(S.groundColor).multiplyScalar(L),n.hemi[d]=D,d++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let E=n.hash;(E.directionalLength!==m||E.pointLength!==v||E.spotLength!==x||E.rectAreaLength!==p||E.hemiLength!==d||E.numDirectionalShadows!==_||E.numPointShadows!==g||E.numSpotShadows!==y||E.numSpotMaps!==w||E.numLightProbes!==A)&&(n.directional.length=m,n.spot.length=x,n.rectArea.length=p,n.point.length=v,n.hemi.length=d,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=g,n.pointShadowMap.length=g,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=g,n.spotLightMatrix.length=y+w-M,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=A,E.directionalLength=m,E.pointLength=v,E.spotLength=x,E.rectAreaLength=p,E.hemiLength=d,E.numDirectionalShadows=_,E.numPointShadows=g,E.numSpotShadows=y,E.numSpotMaps=w,E.numLightProbes=A,n.version=bg++)}function c(l,h){let f=0,u=0,m=0,v=0,x=0,p=h.matrixWorldInverse;for(let d=0,_=l.length;d<_;d++){let g=l[d];if(g.isDirectionalLight){let y=n.directional[f];y.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),f++}else if(g.isSpotLight){let y=n.spot[m];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),m++}else if(g.isRectAreaLight){let y=n.rectArea[v];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(p),a.identity(),r.copy(g.matrixWorld),r.premultiply(p),a.extractRotation(r),y.halfWidth.set(g.width*.5,0,0),y.halfHeight.set(0,g.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),v++}else if(g.isPointLight){let y=n.point[u];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(p),u++}else if(g.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(g.matrixWorld),y.direction.transformDirection(p),x++}}}return{setup:o,setupView:c,state:n}}function Ch(i){let t=new Tg(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Ag(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Ch(i),t.set(s,[o])):r>=a.length?(o=new Ch(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var bc=class extends Mi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Df,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},wc=class extends Mi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Eg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rg=`uniform sampler2D shadow_pass;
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
}`;function Cg(i,t,e){let n=new $s,s=new yt,r=new yt,a=new Se,o=new bc({depthPacking:Uf}),c=new wc,l={},h=e.maxTextureSize,f={[Nn]:nn,[nn]:Nn,[Tn]:Tn},u=new On({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:Eg,fragmentShader:Rg}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let v=new ze;v.setAttribute("position",new be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ge(v,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xh;let d=this.type;this.render=function(M,A,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;let T=i.getRenderTarget(),b=i.getActiveCubeFace(),S=i.getActiveMipmapLevel(),C=i.state;C.setBlending(xi),C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let L=d!==Zn&&this.type===Zn,F=d===Zn&&this.type!==Zn;for(let k=0,D=M.length;k<D;k++){let G=M[k],O=G.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let $=O.getFrameExtents();if(s.multiply($),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,O.mapSize.y=r.y)),O.map===null||L===!0||F===!0){let nt=this.type!==Zn?{minFilter:un,magFilter:un}:{};O.map!==null&&O.map.dispose(),O.map=new jn(s.x,s.y,nt),O.map.texture.name=G.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let q=O.getViewportCount();for(let nt=0;nt<q;nt++){let lt=O.getViewport(nt);a.set(r.x*lt.x,r.y*lt.y,r.x*lt.z,r.y*lt.w),C.viewport(a),O.updateMatrices(G,nt),n=O.getFrustum(),y(A,E,O.camera,G,this.type)}O.isPointLightShadow!==!0&&this.type===Zn&&_(O,E),O.needsUpdate=!1}d=this.type,p.needsUpdate=!1,i.setRenderTarget(T,b,S)};function _(M,A){let E=t.update(x);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,m.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new jn(s.x,s.y)),u.uniforms.shadow_pass.value=M.map.texture,u.uniforms.resolution.value=M.mapSize,u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(A,null,E,u,x,null),m.uniforms.shadow_pass.value=M.mapPass.texture,m.uniforms.resolution.value=M.mapSize,m.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(A,null,E,m,x,null)}function g(M,A,E,T){let b=null,S=E.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(S!==void 0)b=S;else if(b=E.isPointLight===!0?c:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let C=b.uuid,L=A.uuid,F=l[C];F===void 0&&(F={},l[C]=F);let k=F[L];k===void 0&&(k=b.clone(),F[L]=k,A.addEventListener("dispose",w)),b=k}if(b.visible=A.visible,b.wireframe=A.wireframe,T===Zn?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:f[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,E.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let C=i.properties.get(b);C.light=E}return b}function y(M,A,E,T,b){if(M.visible===!1)return;if(M.layers.test(A.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&b===Zn)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,M.matrixWorld);let L=t.update(M),F=M.material;if(Array.isArray(F)){let k=L.groups;for(let D=0,G=k.length;D<G;D++){let O=k[D],$=F[O.materialIndex];if($&&$.visible){let q=g(M,$,T,b);M.onBeforeShadow(i,M,A,E,L,q,O),i.renderBufferDirect(E,null,L,q,M,O),M.onAfterShadow(i,M,A,E,L,q,O)}}}else if(F.visible){let k=g(M,F,T,b);M.onBeforeShadow(i,M,A,E,L,k,null),i.renderBufferDirect(E,null,L,k,M,null),M.onAfterShadow(i,M,A,E,L,k,null)}}let C=M.children;for(let L=0,F=C.length;L<F;L++)y(C[L],A,E,T,b)}function w(M){M.target.removeEventListener("dispose",w);for(let E in l){let T=l[E],b=M.target.uuid;b in T&&(T[b].dispose(),delete T[b])}}}var Ig={[Ra]:Ca,[Ia]:Da,[Pa]:Ua,[gs]:La,[Ca]:Ra,[Da]:Ia,[Ua]:Pa,[La]:gs};function Pg(i,t){function e(){let z=!1,ut=new Se,J=null,tt=new Se(0,0,0,0);return{setMask:function(wt){J!==wt&&!z&&(i.colorMask(wt,wt,wt,wt),J=wt)},setLocked:function(wt){z=wt},setClear:function(wt,Mt,Xt,se,ne){ne===!0&&(wt*=se,Mt*=se,Xt*=se),ut.set(wt,Mt,Xt,se),tt.equals(ut)===!1&&(i.clearColor(wt,Mt,Xt,se),tt.copy(ut))},reset:function(){z=!1,J=null,tt.set(-1,0,0,0)}}}function n(){let z=!1,ut=!1,J=null,tt=null,wt=null;return{setReversed:function(Mt){if(ut!==Mt){let Xt=t.get("EXT_clip_control");ut?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT);let se=wt;wt=null,this.setClear(se)}ut=Mt},getReversed:function(){return ut},setTest:function(Mt){Mt?st(i.DEPTH_TEST):It(i.DEPTH_TEST)},setMask:function(Mt){J!==Mt&&!z&&(i.depthMask(Mt),J=Mt)},setFunc:function(Mt){if(ut&&(Mt=Ig[Mt]),tt!==Mt){switch(Mt){case Ra:i.depthFunc(i.NEVER);break;case Ca:i.depthFunc(i.ALWAYS);break;case Ia:i.depthFunc(i.LESS);break;case gs:i.depthFunc(i.LEQUAL);break;case Pa:i.depthFunc(i.EQUAL);break;case La:i.depthFunc(i.GEQUAL);break;case Da:i.depthFunc(i.GREATER);break;case Ua:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}tt=Mt}},setLocked:function(Mt){z=Mt},setClear:function(Mt){wt!==Mt&&(ut&&(Mt=1-Mt),i.clearDepth(Mt),wt=Mt)},reset:function(){z=!1,J=null,tt=null,wt=null,ut=!1}}}function s(){let z=!1,ut=null,J=null,tt=null,wt=null,Mt=null,Xt=null,se=null,ne=null;return{setTest:function(pt){z||(pt?st(i.STENCIL_TEST):It(i.STENCIL_TEST))},setMask:function(pt){ut!==pt&&!z&&(i.stencilMask(pt),ut=pt)},setFunc:function(pt,Re,Pe){(J!==pt||tt!==Re||wt!==Pe)&&(i.stencilFunc(pt,Re,Pe),J=pt,tt=Re,wt=Pe)},setOp:function(pt,Re,Pe){(Mt!==pt||Xt!==Re||se!==Pe)&&(i.stencilOp(pt,Re,Pe),Mt=pt,Xt=Re,se=Pe)},setLocked:function(pt){z=pt},setClear:function(pt){ne!==pt&&(i.clearStencil(pt),ne=pt)},reset:function(){z=!1,ut=null,J=null,tt=null,wt=null,Mt=null,Xt=null,se=null,ne=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},f={},u=new WeakMap,m=[],v=null,x=!1,p=null,d=null,_=null,g=null,y=null,w=null,M=null,A=new Zt(0,0,0),E=0,T=!1,b=null,S=null,C=null,L=null,F=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,G=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(O)[1]),D=G>=1):O.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),D=G>=2);let $=null,q={},nt=i.getParameter(i.SCISSOR_BOX),lt=i.getParameter(i.VIEWPORT),it=new Se().fromArray(nt),W=new Se().fromArray(lt);function K(z,ut,J,tt){let wt=new Uint8Array(4),Mt=i.createTexture();i.bindTexture(z,Mt),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xt=0;Xt<J;Xt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(ut,0,i.RGBA,1,1,tt,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(ut+Xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return Mt}let at={};at[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),at[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),at[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),st(i.DEPTH_TEST),a.setFunc(gs),rt(!1),At(Il),st(i.CULL_FACE),U(xi);function st(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function It(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function zt(z,ut){return f[z]!==ut?(i.bindFramebuffer(z,ut),f[z]=ut,z===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ut),z===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ut),!0):!1}function Et(z,ut){let J=m,tt=!1;if(z){J=u.get(ut),J===void 0&&(J=[],u.set(ut,J));let wt=z.textures;if(J.length!==wt.length||J[0]!==i.COLOR_ATTACHMENT0){for(let Mt=0,Xt=wt.length;Mt<Xt;Mt++)J[Mt]=i.COLOR_ATTACHMENT0+Mt;J.length=wt.length,tt=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,tt=!0);tt&&i.drawBuffers(J)}function Gt(z){return v!==z?(i.useProgram(z),v=z,!0):!1}let et={[Di]:i.FUNC_ADD,[of]:i.FUNC_SUBTRACT,[af]:i.FUNC_REVERSE_SUBTRACT};et[cf]=i.MIN,et[lf]=i.MAX;let ct={[hf]:i.ZERO,[uf]:i.ONE,[ff]:i.SRC_COLOR,[Aa]:i.SRC_ALPHA,[xf]:i.SRC_ALPHA_SATURATE,[gf]:i.DST_COLOR,[pf]:i.DST_ALPHA,[df]:i.ONE_MINUS_SRC_COLOR,[Ea]:i.ONE_MINUS_SRC_ALPHA,[vf]:i.ONE_MINUS_DST_COLOR,[mf]:i.ONE_MINUS_DST_ALPHA,[_f]:i.CONSTANT_COLOR,[yf]:i.ONE_MINUS_CONSTANT_COLOR,[Mf]:i.CONSTANT_ALPHA,[Sf]:i.ONE_MINUS_CONSTANT_ALPHA};function U(z,ut,J,tt,wt,Mt,Xt,se,ne,pt){if(z===xi){x===!0&&(It(i.BLEND),x=!1);return}if(x===!1&&(st(i.BLEND),x=!0),z!==rf){if(z!==p||pt!==T){if((d!==Di||y!==Di)&&(i.blendEquation(i.FUNC_ADD),d=Di,y=Di),pt)switch(z){case fs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pl:i.blendFunc(i.ONE,i.ONE);break;case Ll:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ll:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}_=null,g=null,w=null,M=null,A.set(0,0,0),E=0,p=z,T=pt}return}wt=wt||ut,Mt=Mt||J,Xt=Xt||tt,(ut!==d||wt!==y)&&(i.blendEquationSeparate(et[ut],et[wt]),d=ut,y=wt),(J!==_||tt!==g||Mt!==w||Xt!==M)&&(i.blendFuncSeparate(ct[J],ct[tt],ct[Mt],ct[Xt]),_=J,g=tt,w=Mt,M=Xt),(se.equals(A)===!1||ne!==E)&&(i.blendColor(se.r,se.g,se.b,ne),A.copy(se),E=ne),p=z,T=!1}function Ut(z,ut){z.side===Tn?It(i.CULL_FACE):st(i.CULL_FACE);let J=z.side===nn;ut&&(J=!J),rt(J),z.blending===fs&&z.transparent===!1?U(xi):U(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let tt=z.stencilWrite;o.setTest(tt),tt&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Vt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):It(i.SAMPLE_ALPHA_TO_COVERAGE)}function rt(z){b!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),b=z)}function At(z){z!==nf?(st(i.CULL_FACE),z!==S&&(z===Il?i.cullFace(i.BACK):z===sf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):It(i.CULL_FACE),S=z}function gt(z){z!==C&&(D&&i.lineWidth(z),C=z)}function Vt(z,ut,J){z?(st(i.POLYGON_OFFSET_FILL),(L!==ut||F!==J)&&(i.polygonOffset(ut,J),L=ut,F=J)):It(i.POLYGON_OFFSET_FILL)}function Pt(z){z?st(i.SCISSOR_TEST):It(i.SCISSOR_TEST)}function P(z){z===void 0&&(z=i.TEXTURE0+k-1),$!==z&&(i.activeTexture(z),$=z)}function R(z,ut,J){J===void 0&&($===null?J=i.TEXTURE0+k-1:J=$);let tt=q[J];tt===void 0&&(tt={type:void 0,texture:void 0},q[J]=tt),(tt.type!==z||tt.texture!==ut)&&($!==J&&(i.activeTexture(J),$=J),i.bindTexture(z,ut||at[z]),tt.type=z,tt.texture=ut)}function X(){let z=q[$];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function j(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ot(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Q(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Nt(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function St(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Rt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function jt(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ht(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Dt(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ht(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Wt(z){it.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),it.copy(z))}function Tt(z){W.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),W.copy(z))}function ft(z,ut){let J=l.get(ut);J===void 0&&(J=new WeakMap,l.set(ut,J));let tt=J.get(z);tt===void 0&&(tt=i.getUniformBlockIndex(ut,z.name),J.set(z,tt))}function vt(z,ut){let tt=l.get(ut).get(z);c.get(ut)!==tt&&(i.uniformBlockBinding(ut,tt,z.__bindingPointIndex),c.set(ut,tt))}function Lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},$=null,q={},f={},u=new WeakMap,m=[],v=null,x=!1,p=null,d=null,_=null,g=null,y=null,w=null,M=null,A=new Zt(0,0,0),E=0,T=!1,b=null,S=null,C=null,L=null,F=null,it.set(0,0,i.canvas.width,i.canvas.height),W.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:st,disable:It,bindFramebuffer:zt,drawBuffers:Et,useProgram:Gt,setBlending:U,setMaterial:Ut,setFlipSided:rt,setCullFace:At,setLineWidth:gt,setPolygonOffset:Vt,setScissorTest:Pt,activeTexture:P,bindTexture:R,unbindTexture:X,compressedTexImage2D:j,compressedTexImage3D:ot,texImage2D:Dt,texImage3D:Ht,updateUBOMapping:ft,uniformBlockBinding:vt,texStorage2D:jt,texStorage3D:ht,texSubImage2D:Q,texSubImage3D:Nt,compressedTexSubImage2D:St,compressedTexSubImage3D:Rt,scissor:Wt,viewport:Tt,reset:Lt}}function Ih(i,t,e,n){let s=Lg(n);switch(e){case Kh:return i*t;case jh:return i*t;case tu:return i*t*2;case tl:return i*t/s.components*s.byteLength;case el:return i*t/s.components*s.byteLength;case eu:return i*t*2/s.components*s.byteLength;case nl:return i*t*2/s.components*s.byteLength;case Qh:return i*t*3/s.components*s.byteLength;case xn:return i*t*4/s.components*s.byteLength;case il:return i*t*4/s.components*s.byteLength;case Wr:case Xr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qr:case Yr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case za:case Va:return Math.max(i,16)*Math.max(t,8)/4;case Ba:case ka:return Math.max(i,8)*Math.max(t,8)/2;case Ha:case Ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ya:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Za:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ja:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case $a:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Qa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ja:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case tc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ec:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case nc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ic:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case sc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Zr:case rc:case oc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case nu:case ac:return Math.ceil(i/4)*Math.ceil(t/4)*8;case cc:case lc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Lg(i){switch(i){case Qn:case Zh:return{byteLength:1,components:1};case Js:case Jh:case or:return{byteLength:2,components:1};case Qc:case jc:return{byteLength:2,components:4};case Bi:case Kc:case An:return{byteLength:4,components:1};case $h:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Dg(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new yt,h=new WeakMap,f,u=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(P,R){return m?new OffscreenCanvas(P,R):Kr("canvas")}function x(P,R,X){let j=1,ot=Pt(P);if((ot.width>X||ot.height>X)&&(j=X/Math.max(ot.width,ot.height)),j<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Q=Math.floor(j*ot.width),Nt=Math.floor(j*ot.height);f===void 0&&(f=v(Q,Nt));let St=R?v(Q,Nt):f;return St.width=Q,St.height=Nt,St.getContext("2d").drawImage(P,0,0,Q,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+Q+"x"+Nt+")."),St}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),P;return P}function p(P){return P.generateMipmaps}function d(P){i.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function g(P,R,X,j,ot=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Q=R;if(R===i.RED&&(X===i.FLOAT&&(Q=i.R32F),X===i.HALF_FLOAT&&(Q=i.R16F),X===i.UNSIGNED_BYTE&&(Q=i.R8)),R===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.R8UI),X===i.UNSIGNED_SHORT&&(Q=i.R16UI),X===i.UNSIGNED_INT&&(Q=i.R32UI),X===i.BYTE&&(Q=i.R8I),X===i.SHORT&&(Q=i.R16I),X===i.INT&&(Q=i.R32I)),R===i.RG&&(X===i.FLOAT&&(Q=i.RG32F),X===i.HALF_FLOAT&&(Q=i.RG16F),X===i.UNSIGNED_BYTE&&(Q=i.RG8)),R===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RG8UI),X===i.UNSIGNED_SHORT&&(Q=i.RG16UI),X===i.UNSIGNED_INT&&(Q=i.RG32UI),X===i.BYTE&&(Q=i.RG8I),X===i.SHORT&&(Q=i.RG16I),X===i.INT&&(Q=i.RG32I)),R===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),X===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),X===i.UNSIGNED_INT&&(Q=i.RGB32UI),X===i.BYTE&&(Q=i.RGB8I),X===i.SHORT&&(Q=i.RGB16I),X===i.INT&&(Q=i.RGB32I)),R===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),X===i.UNSIGNED_INT&&(Q=i.RGBA32UI),X===i.BYTE&&(Q=i.RGBA8I),X===i.SHORT&&(Q=i.RGBA16I),X===i.INT&&(Q=i.RGBA32I)),R===i.RGB&&X===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),R===i.RGBA){let Nt=ot?Eo:ie.getTransfer(j);X===i.FLOAT&&(Q=i.RGBA32F),X===i.HALF_FLOAT&&(Q=i.RGBA16F),X===i.UNSIGNED_BYTE&&(Q=Nt===me?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function y(P,R){let X;return P?R===null||R===Bi||R===_s?X=i.DEPTH24_STENCIL8:R===An?X=i.DEPTH32F_STENCIL8:R===Js&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Bi||R===_s?X=i.DEPTH_COMPONENT24:R===An?X=i.DEPTH_COMPONENT32F:R===Js&&(X=i.DEPTH_COMPONENT16),X}function w(P,R){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==un&&P.minFilter!==Un?Math.log2(Math.max(R.width,R.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?R.mipmaps.length:1}function M(P){let R=P.target;R.removeEventListener("dispose",M),E(R),R.isVideoTexture&&h.delete(R)}function A(P){let R=P.target;R.removeEventListener("dispose",A),b(R)}function E(P){let R=n.get(P);if(R.__webglInit===void 0)return;let X=P.source,j=u.get(X);if(j){let ot=j[R.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&T(P),Object.keys(j).length===0&&u.delete(X)}n.remove(P)}function T(P){let R=n.get(P);i.deleteTexture(R.__webglTexture);let X=P.source,j=u.get(X);delete j[R.__cacheKey],a.memory.textures--}function b(P){let R=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(R.__webglFramebuffer[j]))for(let ot=0;ot<R.__webglFramebuffer[j].length;ot++)i.deleteFramebuffer(R.__webglFramebuffer[j][ot]);else i.deleteFramebuffer(R.__webglFramebuffer[j]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[j])}else{if(Array.isArray(R.__webglFramebuffer))for(let j=0;j<R.__webglFramebuffer.length;j++)i.deleteFramebuffer(R.__webglFramebuffer[j]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let j=0;j<R.__webglColorRenderbuffer.length;j++)R.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[j]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let X=P.textures;for(let j=0,ot=X.length;j<ot;j++){let Q=n.get(X[j]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),a.memory.textures--),n.remove(X[j])}n.remove(P)}let S=0;function C(){S=0}function L(){let P=S;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),S+=1,P}function F(P){let R=[];return R.push(P.wrapS),R.push(P.wrapT),R.push(P.wrapR||0),R.push(P.magFilter),R.push(P.minFilter),R.push(P.anisotropy),R.push(P.internalFormat),R.push(P.format),R.push(P.type),R.push(P.generateMipmaps),R.push(P.premultiplyAlpha),R.push(P.flipY),R.push(P.unpackAlignment),R.push(P.colorSpace),R.join()}function k(P,R){let X=n.get(P);if(P.isVideoTexture&&gt(P),P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){let j=P.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(X,P,R);return}}e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+R)}function D(P,R){let X=n.get(P);if(P.version>0&&X.__version!==P.version){W(X,P,R);return}e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+R)}function G(P,R){let X=n.get(P);if(P.version>0&&X.__version!==P.version){W(X,P,R);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+R)}function O(P,R){let X=n.get(P);if(P.version>0&&X.__version!==P.version){K(X,P,R);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+R)}let $={[Zs]:i.REPEAT,[Fi]:i.CLAMP_TO_EDGE,[Oa]:i.MIRRORED_REPEAT},q={[un]:i.NEAREST,[Lf]:i.NEAREST_MIPMAP_NEAREST,[vr]:i.NEAREST_MIPMAP_LINEAR,[Un]:i.LINEAR,[Wo]:i.LINEAR_MIPMAP_NEAREST,[Oi]:i.LINEAR_MIPMAP_LINEAR},nt={[Ff]:i.NEVER,[Hf]:i.ALWAYS,[Of]:i.LESS,[su]:i.LEQUAL,[Bf]:i.EQUAL,[Vf]:i.GEQUAL,[zf]:i.GREATER,[kf]:i.NOTEQUAL};function lt(P,R){if(R.type===An&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===Un||R.magFilter===Wo||R.magFilter===vr||R.magFilter===Oi||R.minFilter===Un||R.minFilter===Wo||R.minFilter===vr||R.minFilter===Oi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,$[R.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,$[R.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,$[R.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,q[R.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,q[R.minFilter]),R.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,nt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===un||R.minFilter!==vr&&R.minFilter!==Oi||R.type===An&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function it(P,R){let X=!1;P.__webglInit===void 0&&(P.__webglInit=!0,R.addEventListener("dispose",M));let j=R.source,ot=u.get(j);ot===void 0&&(ot={},u.set(j,ot));let Q=F(R);if(Q!==P.__cacheKey){ot[Q]===void 0&&(ot[Q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),ot[Q].usedTimes++;let Nt=ot[P.__cacheKey];Nt!==void 0&&(ot[P.__cacheKey].usedTimes--,Nt.usedTimes===0&&T(R)),P.__cacheKey=Q,P.__webglTexture=ot[Q].texture}return X}function W(P,R,X){let j=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(j=i.TEXTURE_3D);let ot=it(P,R),Q=R.source;e.bindTexture(j,P.__webglTexture,i.TEXTURE0+X);let Nt=n.get(Q);if(Q.version!==Nt.__version||ot===!0){e.activeTexture(i.TEXTURE0+X);let St=ie.getPrimaries(ie.workingColorSpace),Rt=R.colorSpace===vi?null:ie.getPrimaries(R.colorSpace),jt=R.colorSpace===vi||St===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);let ht=x(R.image,!1,s.maxTextureSize);ht=Vt(R,ht);let Dt=r.convert(R.format,R.colorSpace),Ht=r.convert(R.type),Wt=g(R.internalFormat,Dt,Ht,R.colorSpace,R.isVideoTexture);lt(j,R);let Tt,ft=R.mipmaps,vt=R.isVideoTexture!==!0,Lt=Nt.__version===void 0||ot===!0,z=Q.dataReady,ut=w(R,ht);if(R.isDepthTexture)Wt=y(R.format===ys,R.type),Lt&&(vt?e.texStorage2D(i.TEXTURE_2D,1,Wt,ht.width,ht.height):e.texImage2D(i.TEXTURE_2D,0,Wt,ht.width,ht.height,0,Dt,Ht,null));else if(R.isDataTexture)if(ft.length>0){vt&&Lt&&e.texStorage2D(i.TEXTURE_2D,ut,Wt,ft[0].width,ft[0].height);for(let J=0,tt=ft.length;J<tt;J++)Tt=ft[J],vt?z&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Tt.width,Tt.height,Dt,Ht,Tt.data):e.texImage2D(i.TEXTURE_2D,J,Wt,Tt.width,Tt.height,0,Dt,Ht,Tt.data);R.generateMipmaps=!1}else vt?(Lt&&e.texStorage2D(i.TEXTURE_2D,ut,Wt,ht.width,ht.height),z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht.width,ht.height,Dt,Ht,ht.data)):e.texImage2D(i.TEXTURE_2D,0,Wt,ht.width,ht.height,0,Dt,Ht,ht.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){vt&&Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,Wt,ft[0].width,ft[0].height,ht.depth);for(let J=0,tt=ft.length;J<tt;J++)if(Tt=ft[J],R.format!==xn)if(Dt!==null)if(vt){if(z)if(R.layerUpdates.size>0){let wt=Ih(Tt.width,Tt.height,R.format,R.type);for(let Mt of R.layerUpdates){let Xt=Tt.data.subarray(Mt*wt/Tt.data.BYTES_PER_ELEMENT,(Mt+1)*wt/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,Mt,Tt.width,Tt.height,1,Dt,Xt)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,Tt.width,Tt.height,ht.depth,Dt,Tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,Wt,Tt.width,Tt.height,ht.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else vt?z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,Tt.width,Tt.height,ht.depth,Dt,Ht,Tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,J,Wt,Tt.width,Tt.height,ht.depth,0,Dt,Ht,Tt.data)}else{vt&&Lt&&e.texStorage2D(i.TEXTURE_2D,ut,Wt,ft[0].width,ft[0].height);for(let J=0,tt=ft.length;J<tt;J++)Tt=ft[J],R.format!==xn?Dt!==null?vt?z&&e.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,Tt.width,Tt.height,Dt,Tt.data):e.compressedTexImage2D(i.TEXTURE_2D,J,Wt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):vt?z&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Tt.width,Tt.height,Dt,Ht,Tt.data):e.texImage2D(i.TEXTURE_2D,J,Wt,Tt.width,Tt.height,0,Dt,Ht,Tt.data)}else if(R.isDataArrayTexture)if(vt){if(Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,Wt,ht.width,ht.height,ht.depth),z)if(R.layerUpdates.size>0){let J=Ih(ht.width,ht.height,R.format,R.type);for(let tt of R.layerUpdates){let wt=ht.data.subarray(tt*J/ht.data.BYTES_PER_ELEMENT,(tt+1)*J/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,ht.width,ht.height,1,Dt,Ht,wt)}R.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,Dt,Ht,ht.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Wt,ht.width,ht.height,ht.depth,0,Dt,Ht,ht.data);else if(R.isData3DTexture)vt?(Lt&&e.texStorage3D(i.TEXTURE_3D,ut,Wt,ht.width,ht.height,ht.depth),z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,Dt,Ht,ht.data)):e.texImage3D(i.TEXTURE_3D,0,Wt,ht.width,ht.height,ht.depth,0,Dt,Ht,ht.data);else if(R.isFramebufferTexture){if(Lt)if(vt)e.texStorage2D(i.TEXTURE_2D,ut,Wt,ht.width,ht.height);else{let J=ht.width,tt=ht.height;for(let wt=0;wt<ut;wt++)e.texImage2D(i.TEXTURE_2D,wt,Wt,J,tt,0,Dt,Ht,null),J>>=1,tt>>=1}}else if(ft.length>0){if(vt&&Lt){let J=Pt(ft[0]);e.texStorage2D(i.TEXTURE_2D,ut,Wt,J.width,J.height)}for(let J=0,tt=ft.length;J<tt;J++)Tt=ft[J],vt?z&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Dt,Ht,Tt):e.texImage2D(i.TEXTURE_2D,J,Wt,Dt,Ht,Tt);R.generateMipmaps=!1}else if(vt){if(Lt){let J=Pt(ht);e.texStorage2D(i.TEXTURE_2D,ut,Wt,J.width,J.height)}z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Dt,Ht,ht)}else e.texImage2D(i.TEXTURE_2D,0,Wt,Dt,Ht,ht);p(R)&&d(j),Nt.__version=Q.version,R.onUpdate&&R.onUpdate(R)}P.__version=R.version}function K(P,R,X){if(R.image.length!==6)return;let j=it(P,R),ot=R.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+X);let Q=n.get(ot);if(ot.version!==Q.__version||j===!0){e.activeTexture(i.TEXTURE0+X);let Nt=ie.getPrimaries(ie.workingColorSpace),St=R.colorSpace===vi?null:ie.getPrimaries(R.colorSpace),Rt=R.colorSpace===vi||Nt===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let jt=R.isCompressedTexture||R.image[0].isCompressedTexture,ht=R.image[0]&&R.image[0].isDataTexture,Dt=[];for(let tt=0;tt<6;tt++)!jt&&!ht?Dt[tt]=x(R.image[tt],!0,s.maxCubemapSize):Dt[tt]=ht?R.image[tt].image:R.image[tt],Dt[tt]=Vt(R,Dt[tt]);let Ht=Dt[0],Wt=r.convert(R.format,R.colorSpace),Tt=r.convert(R.type),ft=g(R.internalFormat,Wt,Tt,R.colorSpace),vt=R.isVideoTexture!==!0,Lt=Q.__version===void 0||j===!0,z=ot.dataReady,ut=w(R,Ht);lt(i.TEXTURE_CUBE_MAP,R);let J;if(jt){vt&&Lt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,ft,Ht.width,Ht.height);for(let tt=0;tt<6;tt++){J=Dt[tt].mipmaps;for(let wt=0;wt<J.length;wt++){let Mt=J[wt];R.format!==xn?Wt!==null?vt?z&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,wt,0,0,Mt.width,Mt.height,Wt,Mt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,wt,ft,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):vt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,wt,0,0,Mt.width,Mt.height,Wt,Tt,Mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,wt,ft,Mt.width,Mt.height,0,Wt,Tt,Mt.data)}}}else{if(J=R.mipmaps,vt&&Lt){J.length>0&&ut++;let tt=Pt(Dt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,ft,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(ht){vt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Dt[tt].width,Dt[tt].height,Wt,Tt,Dt[tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,ft,Dt[tt].width,Dt[tt].height,0,Wt,Tt,Dt[tt].data);for(let wt=0;wt<J.length;wt++){let Xt=J[wt].image[tt].image;vt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,wt+1,0,0,Xt.width,Xt.height,Wt,Tt,Xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,wt+1,ft,Xt.width,Xt.height,0,Wt,Tt,Xt.data)}}else{vt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Wt,Tt,Dt[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,ft,Wt,Tt,Dt[tt]);for(let wt=0;wt<J.length;wt++){let Mt=J[wt];vt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,wt+1,0,0,Wt,Tt,Mt.image[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,wt+1,ft,Wt,Tt,Mt.image[tt])}}}p(R)&&d(i.TEXTURE_CUBE_MAP),Q.__version=ot.version,R.onUpdate&&R.onUpdate(R)}P.__version=R.version}function at(P,R,X,j,ot,Q){let Nt=r.convert(X.format,X.colorSpace),St=r.convert(X.type),Rt=g(X.internalFormat,Nt,St,X.colorSpace),jt=n.get(R),ht=n.get(X);if(ht.__renderTarget=R,!jt.__hasExternalTextures){let Dt=Math.max(1,R.width>>Q),Ht=Math.max(1,R.height>>Q);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,Q,Rt,Dt,Ht,R.depth,0,Nt,St,null):e.texImage2D(ot,Q,Rt,Dt,Ht,0,Nt,St,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),At(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,ot,ht.__webglTexture,0,rt(R)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,ot,ht.__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function st(P,R,X){if(i.bindRenderbuffer(i.RENDERBUFFER,P),R.depthBuffer){let j=R.depthTexture,ot=j&&j.isDepthTexture?j.type:null,Q=y(R.stencilBuffer,ot),Nt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=rt(R);At(R)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St,Q,R.width,R.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,St,Q,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Q,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Nt,i.RENDERBUFFER,P)}else{let j=R.textures;for(let ot=0;ot<j.length;ot++){let Q=j[ot],Nt=r.convert(Q.format,Q.colorSpace),St=r.convert(Q.type),Rt=g(Q.internalFormat,Nt,St,Q.colorSpace),jt=rt(R);X&&At(R)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,jt,Rt,R.width,R.height):At(R)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,jt,Rt,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function It(P,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=n.get(R.depthTexture);j.__renderTarget=R,(!j.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),k(R.depthTexture,0);let ot=j.__webglTexture,Q=rt(R);if(R.depthTexture.format===ds)At(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ot,0);else if(R.depthTexture.format===ys)At(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function zt(P){let R=n.get(P),X=P.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==P.depthTexture){let j=P.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),j){let ot=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,j.removeEventListener("dispose",ot)};j.addEventListener("dispose",ot),R.__depthDisposeCallback=ot}R.__boundDepthTexture=j}if(P.depthTexture&&!R.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");It(R.__webglFramebuffer,P)}else if(X){R.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[j]),R.__webglDepthbuffer[j]===void 0)R.__webglDepthbuffer[j]=i.createRenderbuffer(),st(R.__webglDepthbuffer[j],P,!1);else{let ot=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=R.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),st(R.__webglDepthbuffer,P,!1);else{let j=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ot)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Et(P,R,X){let j=n.get(P);R!==void 0&&at(j.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&zt(P)}function Gt(P){let R=P.texture,X=n.get(P),j=n.get(R);P.addEventListener("dispose",A);let ot=P.textures,Q=P.isWebGLCubeRenderTarget===!0,Nt=ot.length>1;if(Nt||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=R.version,a.memory.textures++),Q){X.__webglFramebuffer=[];for(let St=0;St<6;St++)if(R.mipmaps&&R.mipmaps.length>0){X.__webglFramebuffer[St]=[];for(let Rt=0;Rt<R.mipmaps.length;Rt++)X.__webglFramebuffer[St][Rt]=i.createFramebuffer()}else X.__webglFramebuffer[St]=i.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){X.__webglFramebuffer=[];for(let St=0;St<R.mipmaps.length;St++)X.__webglFramebuffer[St]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Nt)for(let St=0,Rt=ot.length;St<Rt;St++){let jt=n.get(ot[St]);jt.__webglTexture===void 0&&(jt.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&At(P)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let St=0;St<ot.length;St++){let Rt=ot[St];X.__webglColorRenderbuffer[St]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[St]);let jt=r.convert(Rt.format,Rt.colorSpace),ht=r.convert(Rt.type),Dt=g(Rt.internalFormat,jt,ht,Rt.colorSpace,P.isXRRenderTarget===!0),Ht=rt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht,Dt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,X.__webglColorRenderbuffer[St])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),st(X.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),lt(i.TEXTURE_CUBE_MAP,R);for(let St=0;St<6;St++)if(R.mipmaps&&R.mipmaps.length>0)for(let Rt=0;Rt<R.mipmaps.length;Rt++)at(X.__webglFramebuffer[St][Rt],P,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Rt);else at(X.__webglFramebuffer[St],P,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0);p(R)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let St=0,Rt=ot.length;St<Rt;St++){let jt=ot[St],ht=n.get(jt);e.bindTexture(i.TEXTURE_2D,ht.__webglTexture),lt(i.TEXTURE_2D,jt),at(X.__webglFramebuffer,P,jt,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,0),p(jt)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let St=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(St=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(St,j.__webglTexture),lt(St,R),R.mipmaps&&R.mipmaps.length>0)for(let Rt=0;Rt<R.mipmaps.length;Rt++)at(X.__webglFramebuffer[Rt],P,R,i.COLOR_ATTACHMENT0,St,Rt);else at(X.__webglFramebuffer,P,R,i.COLOR_ATTACHMENT0,St,0);p(R)&&d(St),e.unbindTexture()}P.depthBuffer&&zt(P)}function et(P){let R=P.textures;for(let X=0,j=R.length;X<j;X++){let ot=R[X];if(p(ot)){let Q=_(P),Nt=n.get(ot).__webglTexture;e.bindTexture(Q,Nt),d(Q),e.unbindTexture()}}}let ct=[],U=[];function Ut(P){if(P.samples>0){if(At(P)===!1){let R=P.textures,X=P.width,j=P.height,ot=i.COLOR_BUFFER_BIT,Q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=n.get(P),St=R.length>1;if(St)for(let Rt=0;Rt<R.length;Rt++)e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Rt=0;Rt<R.length;Rt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),St){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[Rt]);let jt=n.get(R[Rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,jt,0)}i.blitFramebuffer(0,0,X,j,0,0,X,j,ot,i.NEAREST),c===!0&&(ct.length=0,U.length=0,ct.push(i.COLOR_ATTACHMENT0+Rt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ct.push(Q),U.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ct))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),St)for(let Rt=0;Rt<R.length;Rt++){e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[Rt]);let jt=n.get(R[Rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let R=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function rt(P){return Math.min(s.maxSamples,P.samples)}function At(P){let R=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function gt(P){let R=a.render.frame;h.get(P)!==R&&(h.set(P,R),P.update())}function Vt(P,R){let X=P.colorSpace,j=P.format,ot=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||X!==Ts&&X!==vi&&(ie.getTransfer(X)===me?(j!==xn||ot!==Qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),R}function Pt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=C,this.setTexture2D=k,this.setTexture2DArray=D,this.setTexture3D=G,this.setTextureCube=O,this.rebindTextures=Et,this.setupRenderTarget=Gt,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=zt,this.setupFrameBufferTexture=at,this.useMultisampledRTT=At}function Ug(i,t){function e(n,s=vi){let r,a=ie.getTransfer(s);if(n===Qn)return i.UNSIGNED_BYTE;if(n===Qc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===jc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$h)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zh)return i.BYTE;if(n===Jh)return i.SHORT;if(n===Js)return i.UNSIGNED_SHORT;if(n===Kc)return i.INT;if(n===Bi)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===or)return i.HALF_FLOAT;if(n===Kh)return i.ALPHA;if(n===Qh)return i.RGB;if(n===xn)return i.RGBA;if(n===jh)return i.LUMINANCE;if(n===tu)return i.LUMINANCE_ALPHA;if(n===ds)return i.DEPTH_COMPONENT;if(n===ys)return i.DEPTH_STENCIL;if(n===tl)return i.RED;if(n===el)return i.RED_INTEGER;if(n===eu)return i.RG;if(n===nl)return i.RG_INTEGER;if(n===il)return i.RGBA_INTEGER;if(n===Wr||n===Xr||n===qr||n===Yr)if(a===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Wr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Wr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ba||n===za||n===ka||n===Va)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ba)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===za)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ka)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ha||n===Ga||n===Wa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ha||n===Ga)return a===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wa)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Xa||n===qa||n===Ya||n===Za||n===Ja||n===$a||n===Ka||n===Qa||n===ja||n===tc||n===ec||n===nc||n===ic||n===sc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Xa)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===qa)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ya)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Za)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ja)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$a)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ka)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qa)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ja)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ec)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ic)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zr||n===rc||n===oc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Zr)return a===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===rc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===oc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nu||n===ac||n===cc||n===lc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Zr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===cc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===lc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Tc=class extends Ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},De=class extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ng={type:"move"},Ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new De,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new De,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new De,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),d=this._getHandJoint(l,x);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),m=.02,v=.005;l.inputState.pinching&&u>m+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=m-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ng)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new De;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Fg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Og=`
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

}`,Ac=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new sn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new On({vertexShader:Fg,fragmentShader:Og,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ge(new Bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ec=class extends yi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,u=null,m=null,v=null,x=new Ac,p=e.getContextAttributes(),d=null,_=null,g=[],y=[],w=new yt,M=null,A=new Ke;A.viewport=new Se;let E=new Ke;E.viewport=new Se;let T=[A,E],b=new Tc,S=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let K=g[W];return K===void 0&&(K=new Ws,g[W]=K),K.getTargetRaySpace()},this.getControllerGrip=function(W){let K=g[W];return K===void 0&&(K=new Ws,g[W]=K),K.getGripSpace()},this.getHand=function(W){let K=g[W];return K===void 0&&(K=new Ws,g[W]=K),K.getHandSpace()};function L(W){let K=y.indexOf(W.inputSource);if(K===-1)return;let at=g[K];at!==void 0&&(at.update(W.inputSource,W.frame,l||a),at.dispatchEvent({type:W.type,data:W.inputSource}))}function F(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",k);for(let W=0;W<g.length;W++){let K=y[W];K!==null&&(y[W]=null,g[W].disconnect(K))}S=null,C=null,x.reset(),t.setRenderTarget(d),m=null,u=null,f=null,s=null,_=null,it.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return f},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",F),s.addEventListener("inputsourceschange",k),p.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(w),s.renderState.layers===void 0){let K={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,K),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),_=new jn(m.framebufferWidth,m.framebufferHeight,{format:xn,type:Qn,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let K=null,at=null,st=null;p.depth&&(st=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,K=p.stencil?ys:ds,at=p.stencil?_s:Bi);let It={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(It),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new jn(u.textureWidth,u.textureHeight,{format:xn,type:Qn,depthTexture:new ao(u.textureWidth,u.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),it.setContext(s),it.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function k(W){for(let K=0;K<W.removed.length;K++){let at=W.removed[K],st=y.indexOf(at);st>=0&&(y[st]=null,g[st].disconnect(at))}for(let K=0;K<W.added.length;K++){let at=W.added[K],st=y.indexOf(at);if(st===-1){for(let zt=0;zt<g.length;zt++)if(zt>=y.length){y.push(at),st=zt;break}else if(y[zt]===null){y[zt]=at,st=zt;break}if(st===-1)break}let It=g[st];It&&It.connect(at)}}let D=new B,G=new B;function O(W,K,at){D.setFromMatrixPosition(K.matrixWorld),G.setFromMatrixPosition(at.matrixWorld);let st=D.distanceTo(G),It=K.projectionMatrix.elements,zt=at.projectionMatrix.elements,Et=It[14]/(It[10]-1),Gt=It[14]/(It[10]+1),et=(It[9]+1)/It[5],ct=(It[9]-1)/It[5],U=(It[8]-1)/It[0],Ut=(zt[8]+1)/zt[0],rt=Et*U,At=Et*Ut,gt=st/(-U+Ut),Vt=gt*-U;if(K.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Vt),W.translateZ(gt),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),It[10]===-1)W.projectionMatrix.copy(K.projectionMatrix),W.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let Pt=Et+gt,P=Gt+gt,R=rt-Vt,X=At+(st-Vt),j=et*Gt/P*Pt,ot=ct*Gt/P*Pt;W.projectionMatrix.makePerspective(R,X,j,ot,Pt,P),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function $(W,K){K===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(K.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let K=W.near,at=W.far;x.texture!==null&&(x.depthNear>0&&(K=x.depthNear),x.depthFar>0&&(at=x.depthFar)),b.near=E.near=A.near=K,b.far=E.far=A.far=at,(S!==b.near||C!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),S=b.near,C=b.far),A.layers.mask=W.layers.mask|2,E.layers.mask=W.layers.mask|4,b.layers.mask=A.layers.mask|E.layers.mask;let st=W.parent,It=b.cameras;$(b,st);for(let zt=0;zt<It.length;zt++)$(It[zt],st);It.length===2?O(b,A,E):b.projectionMatrix.copy(A.projectionMatrix),q(W,b,st)};function q(W,K,at){at===null?W.matrix.copy(K.matrixWorld):(W.matrix.copy(at.matrixWorld),W.matrix.invert(),W.matrix.multiply(K.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(K.projectionMatrix),W.projectionMatrixInverse.copy(K.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=uc*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(u===null&&m===null))return c},this.setFoveation=function(W){c=W,u!==null&&(u.fixedFoveation=W),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=W)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let nt=null;function lt(W,K){if(h=K.getViewerPose(l||a),v=K,h!==null){let at=h.views;m!==null&&(t.setRenderTargetFramebuffer(_,m.framebuffer),t.setRenderTarget(_));let st=!1;at.length!==b.cameras.length&&(b.cameras.length=0,st=!0);for(let zt=0;zt<at.length;zt++){let Et=at[zt],Gt=null;if(m!==null)Gt=m.getViewport(Et);else{let ct=f.getViewSubImage(u,Et);Gt=ct.viewport,zt===0&&(t.setRenderTargetTextures(_,ct.colorTexture,u.ignoreDepthValues?void 0:ct.depthStencilTexture),t.setRenderTarget(_))}let et=T[zt];et===void 0&&(et=new Ke,et.layers.enable(zt),et.viewport=new Se,T[zt]=et),et.matrix.fromArray(Et.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(Et.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(Gt.x,Gt.y,Gt.width,Gt.height),zt===0&&(b.matrix.copy(et.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),st===!0&&b.cameras.push(et)}let It=s.enabledFeatures;if(It&&It.includes("depth-sensing")){let zt=f.getDepthInformation(at[0]);zt&&zt.isValid&&zt.texture&&x.init(t,zt,s.renderState)}}for(let at=0;at<g.length;at++){let st=y[at],It=g[at];st!==null&&It!==void 0&&It.update(st,K,l||a)}nt&&nt(W,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),v=null}let it=new cu;it.setAnimationLoop(lt),this.setAnimationLoop=function(W){nt=W},this.dispose=function(){}}},Pi=new rn,Bg=new Yt;function zg(i,t){function e(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,au(i)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,_,g,y){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(p,d):d.isMeshToonMaterial?(r(p,d),f(p,d)):d.isMeshPhongMaterial?(r(p,d),h(p,d)):d.isMeshStandardMaterial?(r(p,d),u(p,d),d.isMeshPhysicalMaterial&&m(p,d,y)):d.isMeshMatcapMaterial?(r(p,d),v(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),x(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(a(p,d),d.isLineDashedMaterial&&o(p,d)):d.isPointsMaterial?c(p,d,_,g):d.isSpriteMaterial?l(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,e(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===nn&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,e(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===nn&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,e(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,e(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let _=t.get(d),g=_.envMap,y=_.envMapRotation;g&&(p.envMap.value=g,Pi.copy(y),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),p.envMapRotation.value.setFromMatrix4(Bg.makeRotationFromEuler(Pi)),p.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,p.aoMapTransform))}function a(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform))}function o(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function c(p,d,_,g){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*_,p.scale.value=g*.5,d.map&&(p.map.value=d.map,e(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function l(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function f(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function u(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,_){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===nn&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,d){d.matcap&&(p.matcap.value=d.matcap)}function x(p,d){let _=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function kg(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,g){let y=g.program;n.uniformBlockBinding(_,y)}function l(_,g){let y=s[_.id];y===void 0&&(v(_),y=h(_),s[_.id]=y,_.addEventListener("dispose",p));let w=g.program;n.updateUBOMapping(_,w);let M=t.render.frame;r[_.id]!==M&&(u(_),r[_.id]=M)}function h(_){let g=f();_.__bindingPointIndex=g;let y=i.createBuffer(),w=_.__size,M=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,w,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,g,y),y}function f(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){let g=s[_.id],y=_.uniforms,w=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,g);for(let M=0,A=y.length;M<A;M++){let E=Array.isArray(y[M])?y[M]:[y[M]];for(let T=0,b=E.length;T<b;T++){let S=E[T];if(m(S,M,T,w)===!0){let C=S.__offset,L=Array.isArray(S.value)?S.value:[S.value],F=0;for(let k=0;k<L.length;k++){let D=L[k],G=x(D);typeof D=="number"||typeof D=="boolean"?(S.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,C+F,S.__data)):D.isMatrix3?(S.__data[0]=D.elements[0],S.__data[1]=D.elements[1],S.__data[2]=D.elements[2],S.__data[3]=0,S.__data[4]=D.elements[3],S.__data[5]=D.elements[4],S.__data[6]=D.elements[5],S.__data[7]=0,S.__data[8]=D.elements[6],S.__data[9]=D.elements[7],S.__data[10]=D.elements[8],S.__data[11]=0):(D.toArray(S.__data,F),F+=G.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,C,S.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(_,g,y,w){let M=_.value,A=g+"_"+y;if(w[A]===void 0)return typeof M=="number"||typeof M=="boolean"?w[A]=M:w[A]=M.clone(),!0;{let E=w[A];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return w[A]=M,!0}else if(E.equals(M)===!1)return E.copy(M),!0}return!1}function v(_){let g=_.uniforms,y=0,w=16;for(let A=0,E=g.length;A<E;A++){let T=Array.isArray(g[A])?g[A]:[g[A]];for(let b=0,S=T.length;b<S;b++){let C=T[b],L=Array.isArray(C.value)?C.value:[C.value];for(let F=0,k=L.length;F<k;F++){let D=L[F],G=x(D),O=y%w,$=O%G.boundary,q=O+$;y+=$,q!==0&&w-q<G.storage&&(y+=w-q),C.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=y,y+=G.storage}}}let M=y%w;return M>0&&(y+=w-M),_.__size=y,_.__cache={},this}function x(_){let g={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(g.boundary=4,g.storage=4):_.isVector2?(g.boundary=8,g.storage=8):_.isVector3||_.isColor?(g.boundary=16,g.storage=12):_.isVector4?(g.boundary=16,g.storage=16):_.isMatrix3?(g.boundary=48,g.storage=48):_.isMatrix4?(g.boundary=64,g.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),g}function p(_){let g=_.target;g.removeEventListener("dispose",p);let y=a.indexOf(g.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[g.id]),delete s[g.id],delete r[g.id]}function d(){for(let _ in s)i.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:c,update:l,dispose:d}}var co=class{constructor(t={}){let{canvas:e=Wf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let v=new Uint32Array(4),x=new Int32Array(4),p=null,d=null,_=[],g=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=qe,this.toneMapping=_i,this.toneMappingExposure=1;let y=this,w=!1,M=0,A=0,E=null,T=-1,b=null,S=new Se,C=new Se,L=null,F=new Zt(0),k=0,D=e.width,G=e.height,O=1,$=null,q=null,nt=new Se(0,0,D,G),lt=new Se(0,0,D,G),it=!1,W=new $s,K=!1,at=!1,st=new Yt,It=new Yt,zt=new B,Et=new Se,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},et=!1;function ct(){return E===null?O:1}let U=n;function Ut(I,V){return e.getContext(I,V)}try{let I={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),U===null){let V="webgl2";if(U=Ut(V,I),U===null)throw Ut(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let rt,At,gt,Vt,Pt,P,R,X,j,ot,Q,Nt,St,Rt,jt,ht,Dt,Ht,Wt,Tt,ft,vt,Lt,z;function ut(){rt=new n0(U),rt.init(),vt=new Ug(U,rt),At=new $m(U,rt,t,vt),gt=new Pg(U,rt),At.reverseDepthBuffer&&u&&gt.buffers.depth.setReversed(!0),Vt=new r0(U),Pt=new xg,P=new Dg(U,rt,gt,Pt,At,vt,Vt),R=new Qm(y),X=new e0(y),j=new fd(U),Lt=new Zm(U,j),ot=new i0(U,j,Vt,Lt),Q=new a0(U,ot,j,Vt),Wt=new o0(U,At,P),ht=new Km(Pt),Nt=new vg(y,R,X,rt,At,Lt,ht),St=new zg(y,Pt),Rt=new yg,jt=new Ag(rt),Ht=new Ym(y,R,X,gt,Q,m,c),Dt=new Cg(y,Q,At),z=new kg(U,Vt,At,gt),Tt=new Jm(U,rt,Vt),ft=new s0(U,rt,Vt),Vt.programs=Nt.programs,y.capabilities=At,y.extensions=rt,y.properties=Pt,y.renderLists=Rt,y.shadowMap=Dt,y.state=gt,y.info=Vt}ut();let J=new Ec(y,U);this.xr=J,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let I=rt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=rt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(I){I!==void 0&&(O=I,this.setSize(D,G,!1))},this.getSize=function(I){return I.set(D,G)},this.setSize=function(I,V,Y=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=I,G=V,e.width=Math.floor(I*O),e.height=Math.floor(V*O),Y===!0&&(e.style.width=I+"px",e.style.height=V+"px"),this.setViewport(0,0,I,V)},this.getDrawingBufferSize=function(I){return I.set(D*O,G*O).floor()},this.setDrawingBufferSize=function(I,V,Y){D=I,G=V,O=Y,e.width=Math.floor(I*Y),e.height=Math.floor(V*Y),this.setViewport(0,0,I,V)},this.getCurrentViewport=function(I){return I.copy(S)},this.getViewport=function(I){return I.copy(nt)},this.setViewport=function(I,V,Y,Z){I.isVector4?nt.set(I.x,I.y,I.z,I.w):nt.set(I,V,Y,Z),gt.viewport(S.copy(nt).multiplyScalar(O).round())},this.getScissor=function(I){return I.copy(lt)},this.setScissor=function(I,V,Y,Z){I.isVector4?lt.set(I.x,I.y,I.z,I.w):lt.set(I,V,Y,Z),gt.scissor(C.copy(lt).multiplyScalar(O).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(I){gt.setScissorTest(it=I)},this.setOpaqueSort=function(I){$=I},this.setTransparentSort=function(I){q=I},this.getClearColor=function(I){return I.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor.apply(Ht,arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha.apply(Ht,arguments)},this.clear=function(I=!0,V=!0,Y=!0){let Z=0;if(I){let H=!1;if(E!==null){let mt=E.texture.format;H=mt===il||mt===nl||mt===el}if(H){let mt=E.texture.type,Ct=mt===Qn||mt===Bi||mt===Js||mt===_s||mt===Qc||mt===jc,Ft=Ht.getClearColor(),Ot=Ht.getClearAlpha(),qt=Ft.r,$t=Ft.g,Bt=Ft.b;Ct?(v[0]=qt,v[1]=$t,v[2]=Bt,v[3]=Ot,U.clearBufferuiv(U.COLOR,0,v)):(x[0]=qt,x[1]=$t,x[2]=Bt,x[3]=Ot,U.clearBufferiv(U.COLOR,0,x))}else Z|=U.COLOR_BUFFER_BIT}V&&(Z|=U.DEPTH_BUFFER_BIT),Y&&(Z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Rt.dispose(),jt.dispose(),Pt.dispose(),R.dispose(),X.dispose(),Q.dispose(),Lt.dispose(),z.dispose(),Nt.dispose(),J.dispose(),J.removeEventListener("sessionstart",pe),J.removeEventListener("sessionend",Oe),Ee.stop()};function tt(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let I=Vt.autoReset,V=Dt.enabled,Y=Dt.autoUpdate,Z=Dt.needsUpdate,H=Dt.type;ut(),Vt.autoReset=I,Dt.enabled=V,Dt.autoUpdate=Y,Dt.needsUpdate=Z,Dt.type=H}function Mt(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Xt(I){let V=I.target;V.removeEventListener("dispose",Xt),se(V)}function se(I){ne(I),Pt.remove(I)}function ne(I){let V=Pt.get(I).programs;V!==void 0&&(V.forEach(function(Y){Nt.releaseProgram(Y)}),I.isShaderMaterial&&Nt.releaseShaderCache(I))}this.renderBufferDirect=function(I,V,Y,Z,H,mt){V===null&&(V=Gt);let Ct=H.isMesh&&H.matrixWorld.determinant()<0,Ft=Zu(I,V,Y,Z,H);gt.setMaterial(Z,Ct);let Ot=Y.index,qt=1;if(Z.wireframe===!0){if(Ot=ot.getWireframeAttribute(Y),Ot===void 0)return;qt=2}let $t=Y.drawRange,Bt=Y.attributes.position,re=$t.start*qt,_e=($t.start+$t.count)*qt;mt!==null&&(re=Math.max(re,mt.start*qt),_e=Math.min(_e,(mt.start+mt.count)*qt)),Ot!==null?(re=Math.max(re,0),_e=Math.min(_e,Ot.count)):Bt!=null&&(re=Math.max(re,0),_e=Math.min(_e,Bt.count));let ye=_e-re;if(ye<0||ye===1/0)return;Lt.setup(H,Z,Ft,Y,Ot);let tn,he=Tt;if(Ot!==null&&(tn=j.get(Ot),he=ft,he.setIndex(tn)),H.isMesh)Z.wireframe===!0?(gt.setLineWidth(Z.wireframeLinewidth*ct()),he.setMode(U.LINES)):he.setMode(U.TRIANGLES);else if(H.isLine){let kt=Z.linewidth;kt===void 0&&(kt=1),gt.setLineWidth(kt*ct()),H.isLineSegments?he.setMode(U.LINES):H.isLineLoop?he.setMode(U.LINE_LOOP):he.setMode(U.LINE_STRIP)}else H.isPoints?he.setMode(U.POINTS):H.isSprite&&he.setMode(U.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)he.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))he.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let kt=H._multiDrawStarts,Hn=H._multiDrawCounts,ue=H._multiDrawCount,Mn=Ot?j.get(Ot).bytesPerElement:1,Zi=Pt.get(Z).currentProgram.getUniforms();for(let cn=0;cn<ue;cn++)Zi.setValue(U,"_gl_DrawID",cn),he.render(kt[cn]/Mn,Hn[cn])}else if(H.isInstancedMesh)he.renderInstances(re,ye,H.count);else if(Y.isInstancedBufferGeometry){let kt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Hn=Math.min(Y.instanceCount,kt);he.renderInstances(re,ye,Hn)}else he.render(re,ye)};function pt(I,V,Y){I.transparent===!0&&I.side===Tn&&I.forceSinglePass===!1?(I.side=nn,I.needsUpdate=!0,mr(I,V,Y),I.side=Nn,I.needsUpdate=!0,mr(I,V,Y),I.side=Tn):mr(I,V,Y)}this.compile=function(I,V,Y=null){Y===null&&(Y=I),d=jt.get(Y),d.init(V),g.push(d),Y.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(d.pushLight(H),H.castShadow&&d.pushShadow(H))}),I!==Y&&I.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(d.pushLight(H),H.castShadow&&d.pushShadow(H))}),d.setupLights();let Z=new Set;return I.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let mt=H.material;if(mt)if(Array.isArray(mt))for(let Ct=0;Ct<mt.length;Ct++){let Ft=mt[Ct];pt(Ft,Y,H),Z.add(Ft)}else pt(mt,Y,H),Z.add(mt)}),g.pop(),d=null,Z},this.compileAsync=function(I,V,Y=null){let Z=this.compile(I,V,Y);return new Promise(H=>{function mt(){if(Z.forEach(function(Ct){Pt.get(Ct).currentProgram.isReady()&&Z.delete(Ct)}),Z.size===0){H(I);return}setTimeout(mt,10)}rt.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Re=null;function Pe(I){Re&&Re(I)}function pe(){Ee.stop()}function Oe(){Ee.start()}let Ee=new cu;Ee.setAnimationLoop(Pe),typeof self<"u"&&Ee.setContext(self),this.setAnimationLoop=function(I){Re=I,J.setAnimationLoop(I),I===null?Ee.stop():Ee.start()},J.addEventListener("sessionstart",pe),J.addEventListener("sessionend",Oe),this.render=function(I,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(V),V=J.getCamera()),I.isScene===!0&&I.onBeforeRender(y,I,V,E),d=jt.get(I,g.length),d.init(V),g.push(d),It.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),W.setFromProjectionMatrix(It),at=this.localClippingEnabled,K=ht.init(this.clippingPlanes,at),p=Rt.get(I,_.length),p.init(),_.push(p),J.enabled===!0&&J.isPresenting===!0){let mt=y.xr.getDepthSensingMesh();mt!==null&&mn(mt,V,-1/0,y.sortObjects)}mn(I,V,0,y.sortObjects),p.finish(),y.sortObjects===!0&&p.sort($,q),et=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,et&&Ht.addToRenderList(p,I),this.info.render.frame++,K===!0&&ht.beginShadows();let Y=d.state.shadowsArray;Dt.render(Y,I,V),K===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=p.opaque,H=p.transmissive;if(d.setupLights(),V.isArrayCamera){let mt=V.cameras;if(H.length>0)for(let Ct=0,Ft=mt.length;Ct<Ft;Ct++){let Ot=mt[Ct];Tl(Z,H,I,Ot)}et&&Ht.render(I);for(let Ct=0,Ft=mt.length;Ct<Ft;Ct++){let Ot=mt[Ct];Yi(p,I,Ot,Ot.viewport)}}else H.length>0&&Tl(Z,H,I,V),et&&Ht.render(I),Yi(p,I,V);E!==null&&(P.updateMultisampleRenderTarget(E),P.updateRenderTargetMipmap(E)),I.isScene===!0&&I.onAfterRender(y,I,V),Lt.resetDefaultState(),T=-1,b=null,g.pop(),g.length>0?(d=g[g.length-1],K===!0&&ht.setGlobalState(y.clippingPlanes,d.state.camera)):d=null,_.pop(),_.length>0?p=_[_.length-1]:p=null};function mn(I,V,Y,Z){if(I.visible===!1)return;if(I.layers.test(V.layers)){if(I.isGroup)Y=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(V);else if(I.isLight)d.pushLight(I),I.castShadow&&d.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||W.intersectsSprite(I)){Z&&Et.setFromMatrixPosition(I.matrixWorld).applyMatrix4(It);let Ct=Q.update(I),Ft=I.material;Ft.visible&&p.push(I,Ct,Ft,Y,Et.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||W.intersectsObject(I))){let Ct=Q.update(I),Ft=I.material;if(Z&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Et.copy(I.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),Et.copy(Ct.boundingSphere.center)),Et.applyMatrix4(I.matrixWorld).applyMatrix4(It)),Array.isArray(Ft)){let Ot=Ct.groups;for(let qt=0,$t=Ot.length;qt<$t;qt++){let Bt=Ot[qt],re=Ft[Bt.materialIndex];re&&re.visible&&p.push(I,Ct,re,Y,Et.z,Bt)}}else Ft.visible&&p.push(I,Ct,Ft,Y,Et.z,null)}}let mt=I.children;for(let Ct=0,Ft=mt.length;Ct<Ft;Ct++)mn(mt[Ct],V,Y,Z)}function Yi(I,V,Y,Z){let H=I.opaque,mt=I.transmissive,Ct=I.transparent;d.setupLightsView(Y),K===!0&&ht.setGlobalState(y.clippingPlanes,Y),Z&&gt.viewport(S.copy(Z)),H.length>0&&pr(H,V,Y),mt.length>0&&pr(mt,V,Y),Ct.length>0&&pr(Ct,V,Y),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function Tl(I,V,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Z.id]===void 0&&(d.state.transmissionRenderTarget[Z.id]=new jn(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?or:Qn,minFilter:Oi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));let mt=d.state.transmissionRenderTarget[Z.id],Ct=Z.viewport||S;mt.setSize(Ct.z,Ct.w);let Ft=y.getRenderTarget();y.setRenderTarget(mt),y.getClearColor(F),k=y.getClearAlpha(),k<1&&y.setClearColor(16777215,.5),y.clear(),et&&Ht.render(Y);let Ot=y.toneMapping;y.toneMapping=_i;let qt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),d.setupLightsView(Z),K===!0&&ht.setGlobalState(y.clippingPlanes,Z),pr(I,Y,Z),P.updateMultisampleRenderTarget(mt),P.updateRenderTargetMipmap(mt),rt.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let Bt=0,re=V.length;Bt<re;Bt++){let _e=V[Bt],ye=_e.object,tn=_e.geometry,he=_e.material,kt=_e.group;if(he.side===Tn&&ye.layers.test(Z.layers)){let Hn=he.side;he.side=nn,he.needsUpdate=!0,Al(ye,Y,Z,tn,he,kt),he.side=Hn,he.needsUpdate=!0,$t=!0}}$t===!0&&(P.updateMultisampleRenderTarget(mt),P.updateRenderTargetMipmap(mt))}y.setRenderTarget(Ft),y.setClearColor(F,k),qt!==void 0&&(Z.viewport=qt),y.toneMapping=Ot}function pr(I,V,Y){let Z=V.isScene===!0?V.overrideMaterial:null;for(let H=0,mt=I.length;H<mt;H++){let Ct=I[H],Ft=Ct.object,Ot=Ct.geometry,qt=Z===null?Ct.material:Z,$t=Ct.group;Ft.layers.test(Y.layers)&&Al(Ft,V,Y,Ot,qt,$t)}}function Al(I,V,Y,Z,H,mt){I.onBeforeRender(y,V,Y,Z,H,mt),I.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),H.onBeforeRender(y,V,Y,Z,I,mt),H.transparent===!0&&H.side===Tn&&H.forceSinglePass===!1?(H.side=nn,H.needsUpdate=!0,y.renderBufferDirect(Y,V,Z,H,I,mt),H.side=Nn,H.needsUpdate=!0,y.renderBufferDirect(Y,V,Z,H,I,mt),H.side=Tn):y.renderBufferDirect(Y,V,Z,H,I,mt),I.onAfterRender(y,V,Y,Z,H,mt)}function mr(I,V,Y){V.isScene!==!0&&(V=Gt);let Z=Pt.get(I),H=d.state.lights,mt=d.state.shadowsArray,Ct=H.state.version,Ft=Nt.getParameters(I,H.state,mt,V,Y),Ot=Nt.getProgramCacheKey(Ft),qt=Z.programs;Z.environment=I.isMeshStandardMaterial?V.environment:null,Z.fog=V.fog,Z.envMap=(I.isMeshStandardMaterial?X:R).get(I.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&I.envMap===null?V.environmentRotation:I.envMapRotation,qt===void 0&&(I.addEventListener("dispose",Xt),qt=new Map,Z.programs=qt);let $t=qt.get(Ot);if($t!==void 0){if(Z.currentProgram===$t&&Z.lightsStateVersion===Ct)return Rl(I,Ft),$t}else Ft.uniforms=Nt.getUniforms(I),I.onBeforeCompile(Ft,y),$t=Nt.acquireProgram(Ft,Ot),qt.set(Ot,$t),Z.uniforms=Ft.uniforms;let Bt=Z.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Bt.clippingPlanes=ht.uniform),Rl(I,Ft),Z.needsLights=$u(I),Z.lightsStateVersion=Ct,Z.needsLights&&(Bt.ambientLightColor.value=H.state.ambient,Bt.lightProbe.value=H.state.probe,Bt.directionalLights.value=H.state.directional,Bt.directionalLightShadows.value=H.state.directionalShadow,Bt.spotLights.value=H.state.spot,Bt.spotLightShadows.value=H.state.spotShadow,Bt.rectAreaLights.value=H.state.rectArea,Bt.ltc_1.value=H.state.rectAreaLTC1,Bt.ltc_2.value=H.state.rectAreaLTC2,Bt.pointLights.value=H.state.point,Bt.pointLightShadows.value=H.state.pointShadow,Bt.hemisphereLights.value=H.state.hemi,Bt.directionalShadowMap.value=H.state.directionalShadowMap,Bt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Bt.spotShadowMap.value=H.state.spotShadowMap,Bt.spotLightMatrix.value=H.state.spotLightMatrix,Bt.spotLightMap.value=H.state.spotLightMap,Bt.pointShadowMap.value=H.state.pointShadowMap,Bt.pointShadowMatrix.value=H.state.pointShadowMatrix),Z.currentProgram=$t,Z.uniformsList=null,$t}function El(I){if(I.uniformsList===null){let V=I.currentProgram.getUniforms();I.uniformsList=ms.seqWithValue(V.seq,I.uniforms)}return I.uniformsList}function Rl(I,V){let Y=Pt.get(I);Y.outputColorSpace=V.outputColorSpace,Y.batching=V.batching,Y.batchingColor=V.batchingColor,Y.instancing=V.instancing,Y.instancingColor=V.instancingColor,Y.instancingMorph=V.instancingMorph,Y.skinning=V.skinning,Y.morphTargets=V.morphTargets,Y.morphNormals=V.morphNormals,Y.morphColors=V.morphColors,Y.morphTargetsCount=V.morphTargetsCount,Y.numClippingPlanes=V.numClippingPlanes,Y.numIntersection=V.numClipIntersection,Y.vertexAlphas=V.vertexAlphas,Y.vertexTangents=V.vertexTangents,Y.toneMapping=V.toneMapping}function Zu(I,V,Y,Z,H){V.isScene!==!0&&(V=Gt),P.resetTextureUnits();let mt=V.fog,Ct=Z.isMeshStandardMaterial?V.environment:null,Ft=E===null?y.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Ts,Ot=(Z.isMeshStandardMaterial?X:R).get(Z.envMap||Ct),qt=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,$t=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Bt=!!Y.morphAttributes.position,re=!!Y.morphAttributes.normal,_e=!!Y.morphAttributes.color,ye=_i;Z.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(ye=y.toneMapping);let tn=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,he=tn!==void 0?tn.length:0,kt=Pt.get(Z),Hn=d.state.lights;if(K===!0&&(at===!0||I!==b)){let gn=I===b&&Z.id===T;ht.setState(Z,I,gn)}let ue=!1;Z.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==Hn.state.version||kt.outputColorSpace!==Ft||H.isBatchedMesh&&kt.batching===!1||!H.isBatchedMesh&&kt.batching===!0||H.isBatchedMesh&&kt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&kt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&kt.instancing===!1||!H.isInstancedMesh&&kt.instancing===!0||H.isSkinnedMesh&&kt.skinning===!1||!H.isSkinnedMesh&&kt.skinning===!0||H.isInstancedMesh&&kt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&kt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&kt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&kt.instancingMorph===!1&&H.morphTexture!==null||kt.envMap!==Ot||Z.fog===!0&&kt.fog!==mt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==ht.numPlanes||kt.numIntersection!==ht.numIntersection)||kt.vertexAlphas!==qt||kt.vertexTangents!==$t||kt.morphTargets!==Bt||kt.morphNormals!==re||kt.morphColors!==_e||kt.toneMapping!==ye||kt.morphTargetsCount!==he)&&(ue=!0):(ue=!0,kt.__version=Z.version);let Mn=kt.currentProgram;ue===!0&&(Mn=mr(Z,V,H));let Zi=!1,cn=!1,Ds=!1,Me=Mn.getUniforms(),Ln=kt.uniforms;if(gt.useProgram(Mn.program)&&(Zi=!0,cn=!0,Ds=!0),Z.id!==T&&(T=Z.id,cn=!0),Zi||b!==I){gt.buffers.depth.getReversed()?(st.copy(I.projectionMatrix),qf(st),Yf(st),Me.setValue(U,"projectionMatrix",st)):Me.setValue(U,"projectionMatrix",I.projectionMatrix),Me.setValue(U,"viewMatrix",I.matrixWorldInverse);let li=Me.map.cameraPosition;li!==void 0&&li.setValue(U,zt.setFromMatrixPosition(I.matrixWorld)),At.logarithmicDepthBuffer&&Me.setValue(U,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Me.setValue(U,"isOrthographic",I.isOrthographicCamera===!0),b!==I&&(b=I,cn=!0,Ds=!0)}if(H.isSkinnedMesh){Me.setOptional(U,H,"bindMatrix"),Me.setOptional(U,H,"bindMatrixInverse");let gn=H.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),Me.setValue(U,"boneTexture",gn.boneTexture,P))}H.isBatchedMesh&&(Me.setOptional(U,H,"batchingTexture"),Me.setValue(U,"batchingTexture",H._matricesTexture,P),Me.setOptional(U,H,"batchingIdTexture"),Me.setValue(U,"batchingIdTexture",H._indirectTexture,P),Me.setOptional(U,H,"batchingColorTexture"),H._colorsTexture!==null&&Me.setValue(U,"batchingColorTexture",H._colorsTexture,P));let Us=Y.morphAttributes;if((Us.position!==void 0||Us.normal!==void 0||Us.color!==void 0)&&Wt.update(H,Y,Mn),(cn||kt.receiveShadow!==H.receiveShadow)&&(kt.receiveShadow=H.receiveShadow,Me.setValue(U,"receiveShadow",H.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Ln.envMap.value=Ot,Ln.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&V.environment!==null&&(Ln.envMapIntensity.value=V.environmentIntensity),cn&&(Me.setValue(U,"toneMappingExposure",y.toneMappingExposure),kt.needsLights&&Ju(Ln,Ds),mt&&Z.fog===!0&&St.refreshFogUniforms(Ln,mt),St.refreshMaterialUniforms(Ln,Z,O,G,d.state.transmissionRenderTarget[I.id]),ms.upload(U,El(kt),Ln,P)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(ms.upload(U,El(kt),Ln,P),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Me.setValue(U,"center",H.center),Me.setValue(U,"modelViewMatrix",H.modelViewMatrix),Me.setValue(U,"normalMatrix",H.normalMatrix),Me.setValue(U,"modelMatrix",H.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let gn=Z.uniformsGroups;for(let li=0,hi=gn.length;li<hi;li++){let Cl=gn[li];z.update(Cl,Mn),z.bind(Cl,Mn)}}return Mn}function Ju(I,V){I.ambientLightColor.needsUpdate=V,I.lightProbe.needsUpdate=V,I.directionalLights.needsUpdate=V,I.directionalLightShadows.needsUpdate=V,I.pointLights.needsUpdate=V,I.pointLightShadows.needsUpdate=V,I.spotLights.needsUpdate=V,I.spotLightShadows.needsUpdate=V,I.rectAreaLights.needsUpdate=V,I.hemisphereLights.needsUpdate=V}function $u(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(I,V,Y){Pt.get(I.texture).__webglTexture=V,Pt.get(I.depthTexture).__webglTexture=Y;let Z=Pt.get(I);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=Y===void 0,Z.__autoAllocateDepthBuffer||rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,V){let Y=Pt.get(I);Y.__webglFramebuffer=V,Y.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(I,V=0,Y=0){E=I,M=V,A=Y;let Z=!0,H=null,mt=!1,Ct=!1;if(I){let Ot=Pt.get(I);if(Ot.__useDefaultFramebuffer!==void 0)gt.bindFramebuffer(U.FRAMEBUFFER,null),Z=!1;else if(Ot.__webglFramebuffer===void 0)P.setupRenderTarget(I);else if(Ot.__hasExternalTextures)P.rebindTextures(I,Pt.get(I.texture).__webglTexture,Pt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Bt=I.depthTexture;if(Ot.__boundDepthTexture!==Bt){if(Bt!==null&&Pt.has(Bt)&&(I.width!==Bt.image.width||I.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(I)}}let qt=I.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Ct=!0);let $t=Pt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray($t[V])?H=$t[V][Y]:H=$t[V],mt=!0):I.samples>0&&P.useMultisampledRTT(I)===!1?H=Pt.get(I).__webglMultisampledFramebuffer:Array.isArray($t)?H=$t[Y]:H=$t,S.copy(I.viewport),C.copy(I.scissor),L=I.scissorTest}else S.copy(nt).multiplyScalar(O).floor(),C.copy(lt).multiplyScalar(O).floor(),L=it;if(gt.bindFramebuffer(U.FRAMEBUFFER,H)&&Z&&gt.drawBuffers(I,H),gt.viewport(S),gt.scissor(C),gt.setScissorTest(L),mt){let Ot=Pt.get(I.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ot.__webglTexture,Y)}else if(Ct){let Ot=Pt.get(I.texture),qt=V||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ot.__webglTexture,Y||0,qt)}T=-1},this.readRenderTargetPixels=function(I,V,Y,Z,H,mt,Ct){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=Pt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ct!==void 0&&(Ft=Ft[Ct]),Ft){gt.bindFramebuffer(U.FRAMEBUFFER,Ft);try{let Ot=I.texture,qt=Ot.format,$t=Ot.type;if(!At.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!At.textureTypeReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=I.width-Z&&Y>=0&&Y<=I.height-H&&U.readPixels(V,Y,Z,H,vt.convert(qt),vt.convert($t),mt)}finally{let Ot=E!==null?Pt.get(E).__webglFramebuffer:null;gt.bindFramebuffer(U.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(I,V,Y,Z,H,mt,Ct){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=Pt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ct!==void 0&&(Ft=Ft[Ct]),Ft){let Ot=I.texture,qt=Ot.format,$t=Ot.type;if(!At.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!At.textureTypeReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=I.width-Z&&Y>=0&&Y<=I.height-H){gt.bindFramebuffer(U.FRAMEBUFFER,Ft);let Bt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Bt),U.bufferData(U.PIXEL_PACK_BUFFER,mt.byteLength,U.STREAM_READ),U.readPixels(V,Y,Z,H,vt.convert(qt),vt.convert($t),0);let re=E!==null?Pt.get(E).__webglFramebuffer:null;gt.bindFramebuffer(U.FRAMEBUFFER,re);let _e=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Xf(U,_e,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Bt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,mt),U.deleteBuffer(Bt),U.deleteSync(_e),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,V=null,Y=0){I.isTexture!==!0&&(Hs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,I=arguments[1]);let Z=Math.pow(2,-Y),H=Math.floor(I.image.width*Z),mt=Math.floor(I.image.height*Z),Ct=V!==null?V.x:0,Ft=V!==null?V.y:0;P.setTexture2D(I,0),U.copyTexSubImage2D(U.TEXTURE_2D,Y,0,0,Ct,Ft,H,mt),gt.unbindTexture()},this.copyTextureToTexture=function(I,V,Y=null,Z=null,H=0){I.isTexture!==!0&&(Hs("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,I=arguments[1],V=arguments[2],H=arguments[3]||0,Y=null);let mt,Ct,Ft,Ot,qt,$t,Bt,re,_e,ye=I.isCompressedTexture?I.mipmaps[H]:I.image;Y!==null?(mt=Y.max.x-Y.min.x,Ct=Y.max.y-Y.min.y,Ft=Y.isBox3?Y.max.z-Y.min.z:1,Ot=Y.min.x,qt=Y.min.y,$t=Y.isBox3?Y.min.z:0):(mt=ye.width,Ct=ye.height,Ft=ye.depth||1,Ot=0,qt=0,$t=0),Z!==null?(Bt=Z.x,re=Z.y,_e=Z.z):(Bt=0,re=0,_e=0);let tn=vt.convert(V.format),he=vt.convert(V.type),kt;V.isData3DTexture?(P.setTexture3D(V,0),kt=U.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(P.setTexture2DArray(V,0),kt=U.TEXTURE_2D_ARRAY):(P.setTexture2D(V,0),kt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,V.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,V.unpackAlignment);let Hn=U.getParameter(U.UNPACK_ROW_LENGTH),ue=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Mn=U.getParameter(U.UNPACK_SKIP_PIXELS),Zi=U.getParameter(U.UNPACK_SKIP_ROWS),cn=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,ye.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ye.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ot),U.pixelStorei(U.UNPACK_SKIP_ROWS,qt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,$t);let Ds=I.isDataArrayTexture||I.isData3DTexture,Me=V.isDataArrayTexture||V.isData3DTexture;if(I.isRenderTargetTexture||I.isDepthTexture){let Ln=Pt.get(I),Us=Pt.get(V),gn=Pt.get(Ln.__renderTarget),li=Pt.get(Us.__renderTarget);gt.bindFramebuffer(U.READ_FRAMEBUFFER,gn.__webglFramebuffer),gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,li.__webglFramebuffer);for(let hi=0;hi<Ft;hi++)Ds&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pt.get(I).__webglTexture,H,$t+hi),I.isDepthTexture?(Me&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pt.get(V).__webglTexture,H,_e+hi),U.blitFramebuffer(Ot,qt,mt,Ct,Bt,re,mt,Ct,U.DEPTH_BUFFER_BIT,U.NEAREST)):Me?U.copyTexSubImage3D(kt,H,Bt,re,_e+hi,Ot,qt,mt,Ct):U.copyTexSubImage2D(kt,H,Bt,re,_e+hi,Ot,qt,mt,Ct);gt.bindFramebuffer(U.READ_FRAMEBUFFER,null),gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Me?I.isDataTexture||I.isData3DTexture?U.texSubImage3D(kt,H,Bt,re,_e,mt,Ct,Ft,tn,he,ye.data):V.isCompressedArrayTexture?U.compressedTexSubImage3D(kt,H,Bt,re,_e,mt,Ct,Ft,tn,ye.data):U.texSubImage3D(kt,H,Bt,re,_e,mt,Ct,Ft,tn,he,ye):I.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,H,Bt,re,mt,Ct,tn,he,ye.data):I.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,H,Bt,re,ye.width,ye.height,tn,ye.data):U.texSubImage2D(U.TEXTURE_2D,H,Bt,re,mt,Ct,tn,he,ye);U.pixelStorei(U.UNPACK_ROW_LENGTH,Hn),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ue),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Mn),U.pixelStorei(U.UNPACK_SKIP_ROWS,Zi),U.pixelStorei(U.UNPACK_SKIP_IMAGES,cn),H===0&&V.generateMipmaps&&U.generateMipmap(kt),gt.unbindTexture()},this.copyTextureToTexture3D=function(I,V,Y=null,Z=null,H=0){return I.isTexture!==!0&&(Hs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,Z=arguments[1]||null,I=arguments[2],V=arguments[3],H=arguments[4]||0),Hs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,V,Y,Z,H)},this.initRenderTarget=function(I){Pt.get(I).__webglFramebuffer===void 0&&P.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?P.setTextureCube(I,0):I.isData3DTexture?P.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?P.setTexture2DArray(I,0):P.setTexture2D(I,0),gt.unbindTexture()},this.resetState=function(){M=0,A=0,E=null,gt.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};var Ks=class extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ph=new B,Lh=new Se,Dh=new Se,Vg=new B,Uh=new Yt,Br=new B,ya=new ti,Nh=new Yt,Ma=new to,lo=class extends ge{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ul,this.bindMatrix=new Yt,this.bindMatrixInverse=new Yt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Fn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Br),this.boundingBox.expandByPoint(Br)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ti),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Br),this.boundingSphere.expandByPoint(Br)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ya.copy(this.boundingSphere),ya.applyMatrix4(s),t.ray.intersectsSphere(ya)!==!1&&(Nh.copy(s).invert(),Ma.copy(t.ray).applyMatrix4(Nh),!(this.boundingBox!==null&&Ma.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Ma)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Se,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Ul?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Pf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Lh.fromBufferAttribute(s.attributes.skinIndex,t),Dh.fromBufferAttribute(s.attributes.skinWeight,t),Ph.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=Dh.getComponent(r);if(a!==0){let o=Lh.getComponent(r);Uh.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(Vg.copy(Ph).applyMatrix4(Uh),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},Qs=class extends Ye{constructor(){super(),this.isBone=!0,this.type="Bone"}},ho=class extends sn{constructor(t=null,e=1,n=1,s,r,a,o,c,l=un,h=un,f,u){super(null,a,o,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Fh=new Yt,Hg=new Yt,uo=class i{constructor(t=[],e=[]){this.uuid=Hi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Yt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Yt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Hg;Fh.multiplyMatrices(o,e[r]),Fh.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new ho(e,t,t,xn,An);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Qs),this.bones.push(a),this.boneInverses.push(new Yt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},fo=class extends be{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ls=new Yt,Oh=new Yt,zr=[],Bh=new Fn,Gg=new Yt,ks=new ge,Vs=new ti,js=class extends ge{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new fo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Gg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Fn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ls),Bh.copy(t.boundingBox).applyMatrix4(ls),this.boundingBox.union(Bh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ti),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ls),Vs.copy(t.boundingSphere).applyMatrix4(ls),this.boundingSphere.union(Vs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ks.geometry=this.geometry,ks.material=this.material,ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vs.copy(this.boundingSphere),Vs.applyMatrix4(n),t.ray.intersectsSphere(Vs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ls),Oh.multiplyMatrices(n,ls),ks.matrixWorld=Oh,ks.raycast(t,zr);for(let a=0,o=zr.length;a<o;a++){let c=zr[a];c.instanceId=r,c.object=this,e.push(c)}zr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new fo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ho(new Float32Array(s*this.count),s,this.count,tl,An));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var po=class extends sn{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},_n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,m=(a-h)/u;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new yt:new B);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new B,s=[],r=[],a=[],o=new B,c=new Yt;for(let m=0;m<=t;m++){let v=m/t;s[m]=this.getTangentAt(v,new B)}r[0]=new B,a[0]=new B;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(He(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(o,v))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(He(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let v=1;v<=t;v++)r[v].applyMatrix4(c.makeRotationAxis(s[v],m*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},tr=class extends _n{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new yt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,m=l-this.aY;c=u*h-m*f+this.aX,l=u*f+m*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Rc=class extends tr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function rl(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,f){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,m=(o-a)/h-(c-a)/(h+f)+(c-o)/f;u*=h,m*=h,s(a,o,u,m)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var kr=new B,Sa=new rl,ba=new rl,wa=new rl,Cc=class extends _n{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(kr.subVectors(s[0],s[1]).add(s[0]),l=kr);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(kr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=kr),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,v=Math.pow(l.distanceToSquared(f),m),x=Math.pow(f.distanceToSquared(u),m),p=Math.pow(u.distanceToSquared(h),m);x<1e-4&&(x=1),v<1e-4&&(v=x),p<1e-4&&(p=x),Sa.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,v,x,p),ba.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,v,x,p),wa.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,v,x,p)}else this.curveType==="catmullrom"&&(Sa.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),ba.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),wa.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(Sa.calc(c),ba.calc(c),wa.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function zh(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function Wg(i,t){let e=1-i;return e*e*t}function Xg(i,t){return 2*(1-i)*i*t}function qg(i,t){return i*i*t}function Xs(i,t,e,n){return Wg(i,t)+Xg(i,e)+qg(i,n)}function Yg(i,t){let e=1-i;return e*e*e*t}function Zg(i,t){let e=1-i;return 3*e*e*i*t}function Jg(i,t){return 3*(1-i)*i*i*t}function $g(i,t){return i*i*i*t}function qs(i,t,e,n,s){return Yg(i,t)+Zg(i,e)+Jg(i,n)+$g(i,s)}var mo=class extends _n{constructor(t=new yt,e=new yt,n=new yt,s=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new yt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(qs(t,s.x,r.x,a.x,o.x),qs(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ic=class extends _n{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(qs(t,s.x,r.x,a.x,o.x),qs(t,s.y,r.y,a.y,o.y),qs(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},go=class extends _n{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pc=class extends _n{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vo=class extends _n{constructor(t=new yt,e=new yt,n=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new yt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Xs(t,s.x,r.x,a.x),Xs(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lc=class extends _n{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Xs(t,s.x,r.x,a.x),Xs(t,s.y,r.y,a.y),Xs(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xo=class extends _n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(zh(o,c.x,l.x,h.x,f.x),zh(o,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new yt().fromArray(s))}return this}},Dc=Object.freeze({__proto__:null,ArcCurve:Rc,CatmullRomCurve3:Cc,CubicBezierCurve:mo,CubicBezierCurve3:Ic,EllipseCurve:tr,LineCurve:go,LineCurve3:Pc,QuadraticBezierCurve:vo,QuadraticBezierCurve3:Lc,SplineCurve:xo}),Uc=class extends _n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Dc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Dc[s.type]().fromJSON(s))}return this}},_o=class extends Uc{constructor(t){super(),this.type="Path",this.currentPoint=new yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new go(this.currentPoint.clone(),new yt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new vo(this.currentPoint.clone(),new yt(t,e),new yt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new mo(this.currentPoint.clone(),new yt(t,e),new yt(n,s),new yt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new xo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new tr(t,e,n,s,r,a,o,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},yo=class i extends ze{constructor(t=[new yt(0,-.5),new yt(.5,0),new yt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=He(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/e,f=new B,u=new yt,m=new B,v=new B,x=new B,p=0,d=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:p=t[_+1].x-t[_].x,d=t[_+1].y-t[_].y,m.x=d*1,m.y=-p,m.z=d*0,x.copy(m),m.normalize(),c.push(m.x,m.y,m.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:p=t[_+1].x-t[_].x,d=t[_+1].y-t[_].y,m.x=d*1,m.y=-p,m.z=d*0,v.copy(m),m.x+=x.x,m.y+=x.y,m.z+=x.z,m.normalize(),c.push(m.x,m.y,m.z),x.copy(v)}for(let _=0;_<=e;_++){let g=n+_*h*s,y=Math.sin(g),w=Math.cos(g);for(let M=0;M<=t.length-1;M++){f.x=t[M].x*y,f.y=t[M].y,f.z=t[M].x*w,a.push(f.x,f.y,f.z),u.x=_/e,u.y=M/(t.length-1),o.push(u.x,u.y);let A=c[3*M+0]*y,E=c[3*M+1],T=c[3*M+0]*w;l.push(A,E,T)}}for(let _=0;_<e;_++)for(let g=0;g<t.length-1;g++){let y=g+_*t.length,w=y,M=y+t.length,A=y+t.length+1,E=y+1;r.push(w,M,E),r.push(A,E,M)}this.setIndex(r),this.setAttribute("position",new oe(a,3)),this.setAttribute("uv",new oe(o,2)),this.setAttribute("normal",new oe(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Mo=class i extends ze{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new B,h=new yt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let m=n+f/e*s;l.x=t*Math.cos(m),l.y=t*Math.sin(m),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(o,3)),this.setAttribute("uv",new oe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},zn=class i extends ze{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],m=[],v=0,x=[],p=n/2,d=0;_(),a===!1&&(t>0&&g(!0),e>0&&g(!1)),this.setIndex(h),this.setAttribute("position",new oe(f,3)),this.setAttribute("normal",new oe(u,3)),this.setAttribute("uv",new oe(m,2));function _(){let y=new B,w=new B,M=0,A=(e-t)/n;for(let E=0;E<=r;E++){let T=[],b=E/r,S=b*(e-t)+t;for(let C=0;C<=s;C++){let L=C/s,F=L*c+o,k=Math.sin(F),D=Math.cos(F);w.x=S*k,w.y=-b*n+p,w.z=S*D,f.push(w.x,w.y,w.z),y.set(k,A,D).normalize(),u.push(y.x,y.y,y.z),m.push(L,1-b),T.push(v++)}x.push(T)}for(let E=0;E<s;E++)for(let T=0;T<r;T++){let b=x[T][E],S=x[T+1][E],C=x[T+1][E+1],L=x[T][E+1];(t>0||T!==0)&&(h.push(b,S,L),M+=3),(e>0||T!==r-1)&&(h.push(S,C,L),M+=3)}l.addGroup(d,M,0),d+=M}function g(y){let w=v,M=new yt,A=new B,E=0,T=y===!0?t:e,b=y===!0?1:-1;for(let C=1;C<=s;C++)f.push(0,p*b,0),u.push(0,b,0),m.push(.5,.5),v++;let S=v;for(let C=0;C<=s;C++){let F=C/s*c+o,k=Math.cos(F),D=Math.sin(F);A.x=T*D,A.y=p*b,A.z=T*k,f.push(A.x,A.y,A.z),u.push(0,b,0),M.x=k*.5+.5,M.y=D*.5*b+.5,m.push(M.x,M.y),v++}for(let C=0;C<s;C++){let L=w+C,F=S+C;y===!0?h.push(F,F+1,L):h.push(F+1,F,L),E+=3}l.addGroup(d,E,y===!0?1:2),d+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var bs=class extends _o{constructor(t){super(t),this.uuid=Hi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new _o().fromJSON(s))}return this}},Kg={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=du(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,f,u,m;if(n&&(r=n1(i,t,r,e)),i.length>80*e){o=l=i[0],c=h=i[1];for(let v=e;v<s;v+=e)f=i[v],u=i[v+1],f<o&&(o=f),u<c&&(c=u),f>l&&(l=f),u>h&&(h=u);m=Math.max(l-o,h-c),m=m!==0?32767/m:0}return er(r,a,e,o,c,m,0),a}};function du(i,t,e,n,s){let r,a;if(s===d1(i,t,e,n)>0)for(r=t;r<e;r+=n)a=kh(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=kh(r,i[r],i[r+1],a);return a&&Co(a,a.next)&&(ir(a),a=a.next),a}function zi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Co(e,e.next)||Te(e.prev,e,e.next)===0)){if(ir(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function er(i,t,e,n,s,r,a){if(!i)return;!a&&r&&a1(i,n,s,r);let o=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?jg(i,n,s,r):Qg(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),ir(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=t1(zi(i),t,e),er(i,t,e,n,s,r,2)):a===2&&e1(i,t,e,n,s,r):er(zi(i),t,e,n,s,r,1);break}}}function Qg(i){let t=i.prev,e=i,n=i.next;if(Te(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=s<r?s<a?s:a:r<a?r:a,f=o<c?o<l?o:l:c<l?c:l,u=s>r?s>a?s:a:r>a?r:a,m=o>c?o>l?o:l:c>l?c:l,v=n.next;for(;v!==t;){if(v.x>=h&&v.x<=u&&v.y>=f&&v.y<=m&&us(s,o,r,c,a,l,v.x,v.y)&&Te(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function jg(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Te(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,f=r.y,u=a.y,m=o<c?o<l?o:l:c<l?c:l,v=h<f?h<u?h:u:f<u?f:u,x=o>c?o>l?o:l:c>l?c:l,p=h>f?h>u?h:u:f>u?f:u,d=Nc(m,v,t,e,n),_=Nc(x,p,t,e,n),g=i.prevZ,y=i.nextZ;for(;g&&g.z>=d&&y&&y.z<=_;){if(g.x>=m&&g.x<=x&&g.y>=v&&g.y<=p&&g!==s&&g!==a&&us(o,h,c,f,l,u,g.x,g.y)&&Te(g.prev,g,g.next)>=0||(g=g.prevZ,y.x>=m&&y.x<=x&&y.y>=v&&y.y<=p&&y!==s&&y!==a&&us(o,h,c,f,l,u,y.x,y.y)&&Te(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;g&&g.z>=d;){if(g.x>=m&&g.x<=x&&g.y>=v&&g.y<=p&&g!==s&&g!==a&&us(o,h,c,f,l,u,g.x,g.y)&&Te(g.prev,g,g.next)>=0)return!1;g=g.prevZ}for(;y&&y.z<=_;){if(y.x>=m&&y.x<=x&&y.y>=v&&y.y<=p&&y!==s&&y!==a&&us(o,h,c,f,l,u,y.x,y.y)&&Te(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function t1(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Co(s,r)&&pu(s,n,n.next,r)&&nr(s,r)&&nr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),ir(n),ir(n.next),n=i=r),n=n.next}while(n!==i);return zi(n)}function e1(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&h1(a,o)){let c=mu(a,o);a=zi(a,a.next),c=zi(c,c.next),er(a,t,e,n,s,r,0),er(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function n1(i,t,e,n){let s=[],r,a,o,c,l;for(r=0,a=t.length;r<a;r++)o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=du(i,o,c,n,!1),l===l.next&&(l.steiner=!0),s.push(l1(l));for(s.sort(i1),r=0;r<s.length;r++)e=s1(s[r],e);return e}function i1(i,t){return i.x-t.x}function s1(i,t){let e=r1(i,t);if(!e)return t;let n=mu(e,i);return zi(n,n.next),zi(e,e.next)}function r1(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let u=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,c=s.x,l=s.y,h=1/0,f;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&us(a<l?r:n,a,c,l,a<l?n:r,a,e.x,e.y)&&(f=Math.abs(a-e.y)/(r-e.x),nr(e,i)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&o1(s,e)))&&(s=e,h=f)),e=e.next;while(e!==o);return s}function o1(i,t){return Te(i.prev,i,t.prev)<0&&Te(t.next,i,i.next)<0}function a1(i,t,e,n){let s=i;do s.z===0&&(s.z=Nc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,c1(s)}function c1(i){let t,e,n,s,r,a,o,c,l=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<l&&(o++,n=n.nextZ,!!n);t++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(a>1);return i}function Nc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function l1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function us(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function h1(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!u1(i,t)&&(nr(i,t)&&nr(t,i)&&f1(i,t)&&(Te(i.prev,i,t.prev)||Te(i,t.prev,t))||Co(i,t)&&Te(i.prev,i,i.next)>0&&Te(t.prev,t,t.next)>0)}function Te(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Co(i,t){return i.x===t.x&&i.y===t.y}function pu(i,t,e,n){let s=Hr(Te(i,t,e)),r=Hr(Te(i,t,n)),a=Hr(Te(e,n,i)),o=Hr(Te(e,n,t));return!!(s!==r&&a!==o||s===0&&Vr(i,e,t)||r===0&&Vr(i,n,t)||a===0&&Vr(e,i,n)||o===0&&Vr(e,t,n))}function Vr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Hr(i){return i>0?1:i<0?-1:0}function u1(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&pu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function nr(i,t){return Te(i.prev,i,i.next)<0?Te(i,t,i.next)>=0&&Te(i,i.prev,t)>=0:Te(i,t,i.prev)<0||Te(i,i.next,t)<0}function f1(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function mu(i,t){let e=new Fc(i.i,i.x,i.y),n=new Fc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function kh(i,t,e,n){let s=new Fc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ir(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Fc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function d1(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Ys=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Vh(t),Hh(n,t);let a=t.length;e.forEach(Vh);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Hh(n,e[c]);let o=Kg.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Vh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Hh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var sr=class i extends ze{constructor(t=new bs([new yt(.5,.5),new yt(-.5,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new oe(s,3)),this.setAttribute("uv",new oe(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,v=e.bevelSize!==void 0?e.bevelSize:m-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,d=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:p1,g,y=!1,w,M,A,E;d&&(g=d.getSpacedPoints(h),y=!0,u=!1,w=d.computeFrenetFrames(h,!1),M=new B,A=new B,E=new B),u||(p=0,m=0,v=0,x=0);let T=o.extractPoints(l),b=T.shape,S=T.holes;if(!Ys.isClockWise(b)){b=b.reverse();for(let et=0,ct=S.length;et<ct;et++){let U=S[et];Ys.isClockWise(U)&&(S[et]=U.reverse())}}let L=Ys.triangulateShape(b,S),F=b;for(let et=0,ct=S.length;et<ct;et++){let U=S[et];b=b.concat(U)}function k(et,ct,U){return ct||console.error("THREE.ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(ct,U)}let D=b.length,G=L.length;function O(et,ct,U){let Ut,rt,At,gt=et.x-ct.x,Vt=et.y-ct.y,Pt=U.x-et.x,P=U.y-et.y,R=gt*gt+Vt*Vt,X=gt*P-Vt*Pt;if(Math.abs(X)>Number.EPSILON){let j=Math.sqrt(R),ot=Math.sqrt(Pt*Pt+P*P),Q=ct.x-Vt/j,Nt=ct.y+gt/j,St=U.x-P/ot,Rt=U.y+Pt/ot,jt=((St-Q)*P-(Rt-Nt)*Pt)/(gt*P-Vt*Pt);Ut=Q+gt*jt-et.x,rt=Nt+Vt*jt-et.y;let ht=Ut*Ut+rt*rt;if(ht<=2)return new yt(Ut,rt);At=Math.sqrt(ht/2)}else{let j=!1;gt>Number.EPSILON?Pt>Number.EPSILON&&(j=!0):gt<-Number.EPSILON?Pt<-Number.EPSILON&&(j=!0):Math.sign(Vt)===Math.sign(P)&&(j=!0),j?(Ut=-Vt,rt=gt,At=Math.sqrt(R)):(Ut=gt,rt=Vt,At=Math.sqrt(R/2))}return new yt(Ut/At,rt/At)}let $=[];for(let et=0,ct=F.length,U=ct-1,Ut=et+1;et<ct;et++,U++,Ut++)U===ct&&(U=0),Ut===ct&&(Ut=0),$[et]=O(F[et],F[U],F[Ut]);let q=[],nt,lt=$.concat();for(let et=0,ct=S.length;et<ct;et++){let U=S[et];nt=[];for(let Ut=0,rt=U.length,At=rt-1,gt=Ut+1;Ut<rt;Ut++,At++,gt++)At===rt&&(At=0),gt===rt&&(gt=0),nt[Ut]=O(U[Ut],U[At],U[gt]);q.push(nt),lt=lt.concat(nt)}for(let et=0;et<p;et++){let ct=et/p,U=m*Math.cos(ct*Math.PI/2),Ut=v*Math.sin(ct*Math.PI/2)+x;for(let rt=0,At=F.length;rt<At;rt++){let gt=k(F[rt],$[rt],Ut);st(gt.x,gt.y,-U)}for(let rt=0,At=S.length;rt<At;rt++){let gt=S[rt];nt=q[rt];for(let Vt=0,Pt=gt.length;Vt<Pt;Vt++){let P=k(gt[Vt],nt[Vt],Ut);st(P.x,P.y,-U)}}}let it=v+x;for(let et=0;et<D;et++){let ct=u?k(b[et],lt[et],it):b[et];y?(A.copy(w.normals[0]).multiplyScalar(ct.x),M.copy(w.binormals[0]).multiplyScalar(ct.y),E.copy(g[0]).add(A).add(M),st(E.x,E.y,E.z)):st(ct.x,ct.y,0)}for(let et=1;et<=h;et++)for(let ct=0;ct<D;ct++){let U=u?k(b[ct],lt[ct],it):b[ct];y?(A.copy(w.normals[et]).multiplyScalar(U.x),M.copy(w.binormals[et]).multiplyScalar(U.y),E.copy(g[et]).add(A).add(M),st(E.x,E.y,E.z)):st(U.x,U.y,f/h*et)}for(let et=p-1;et>=0;et--){let ct=et/p,U=m*Math.cos(ct*Math.PI/2),Ut=v*Math.sin(ct*Math.PI/2)+x;for(let rt=0,At=F.length;rt<At;rt++){let gt=k(F[rt],$[rt],Ut);st(gt.x,gt.y,f+U)}for(let rt=0,At=S.length;rt<At;rt++){let gt=S[rt];nt=q[rt];for(let Vt=0,Pt=gt.length;Vt<Pt;Vt++){let P=k(gt[Vt],nt[Vt],Ut);y?st(P.x,P.y+g[h-1].y,g[h-1].x+U):st(P.x,P.y,f+U)}}}W(),K();function W(){let et=s.length/3;if(u){let ct=0,U=D*ct;for(let Ut=0;Ut<G;Ut++){let rt=L[Ut];It(rt[2]+U,rt[1]+U,rt[0]+U)}ct=h+p*2,U=D*ct;for(let Ut=0;Ut<G;Ut++){let rt=L[Ut];It(rt[0]+U,rt[1]+U,rt[2]+U)}}else{for(let ct=0;ct<G;ct++){let U=L[ct];It(U[2],U[1],U[0])}for(let ct=0;ct<G;ct++){let U=L[ct];It(U[0]+D*h,U[1]+D*h,U[2]+D*h)}}n.addGroup(et,s.length/3-et,0)}function K(){let et=s.length/3,ct=0;at(F,ct),ct+=F.length;for(let U=0,Ut=S.length;U<Ut;U++){let rt=S[U];at(rt,ct),ct+=rt.length}n.addGroup(et,s.length/3-et,1)}function at(et,ct){let U=et.length;for(;--U>=0;){let Ut=U,rt=U-1;rt<0&&(rt=et.length-1);for(let At=0,gt=h+p*2;At<gt;At++){let Vt=D*At,Pt=D*(At+1),P=ct+Ut+Vt,R=ct+rt+Vt,X=ct+rt+Pt,j=ct+Ut+Pt;zt(P,R,X,j)}}}function st(et,ct,U){c.push(et),c.push(ct),c.push(U)}function It(et,ct,U){Et(et),Et(ct),Et(U);let Ut=s.length/3,rt=_.generateTopUV(n,s,Ut-3,Ut-2,Ut-1);Gt(rt[0]),Gt(rt[1]),Gt(rt[2])}function zt(et,ct,U,Ut){Et(et),Et(ct),Et(Ut),Et(ct),Et(U),Et(Ut);let rt=s.length/3,At=_.generateSideWallUV(n,s,rt-6,rt-3,rt-2,rt-1);Gt(At[0]),Gt(At[1]),Gt(At[3]),Gt(At[1]),Gt(At[2]),Gt(At[3])}function Et(et){s.push(c[et*3+0]),s.push(c[et*3+1]),s.push(c[et*3+2])}function Gt(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return m1(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Dc[s.type]().fromJSON(s)),new i(n,t.options)}},p1={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new yt(r,a),new yt(o,c),new yt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],m=t[s*3+1],v=t[s*3+2],x=t[r*3],p=t[r*3+1],d=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new yt(a,1-c),new yt(l,1-f),new yt(u,1-v),new yt(x,1-d)]:[new yt(o,1-c),new yt(h,1-f),new yt(m,1-v),new yt(p,1-d)]}};function m1(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var fn=class i extends ze{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],f=new B,u=new B,m=[],v=[],x=[],p=[];for(let d=0;d<=n;d++){let _=[],g=d/n,y=0;d===0&&a===0?y=.5/e:d===n&&c===Math.PI&&(y=-.5/e);for(let w=0;w<=e;w++){let M=w/e;f.x=-t*Math.cos(s+M*r)*Math.sin(a+g*o),f.y=t*Math.cos(a+g*o),f.z=t*Math.sin(s+M*r)*Math.sin(a+g*o),v.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),p.push(M+y,1-g),_.push(l++)}h.push(_)}for(let d=0;d<n;d++)for(let _=0;_<e;_++){let g=h[d][_+1],y=h[d][_],w=h[d+1][_],M=h[d+1][_+1];(d!==0||a>0)&&m.push(g,y,M),(d!==n-1||c<Math.PI)&&m.push(y,w,M)}this.setIndex(m),this.setAttribute("position",new oe(v,3)),this.setAttribute("normal",new oe(x,3)),this.setAttribute("uv",new oe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var En=class i extends ze{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new B,f=new B,u=new B;for(let m=0;m<=n;m++)for(let v=0;v<=s;v++){let x=v/s*r,p=m/n*Math.PI*2;f.x=(t+e*Math.cos(p))*Math.cos(x),f.y=(t+e*Math.cos(p))*Math.sin(x),f.z=e*Math.sin(p),o.push(f.x,f.y,f.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),u.subVectors(f,h).normalize(),c.push(u.x,u.y,u.z),l.push(v/s),l.push(m/n)}for(let m=1;m<=n;m++)for(let v=1;v<=s;v++){let x=(s+1)*m+v-1,p=(s+1)*(m-1)+v-1,d=(s+1)*(m-1)+v,_=(s+1)*m+v;a.push(x,p,_),a.push(p,d,_)}this.setIndex(a),this.setAttribute("position",new oe(o,3)),this.setAttribute("normal",new oe(c,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var So=class extends Mi{static get type(){return"ShadowMaterial"}constructor(t){super(),this.isShadowMaterial=!0,this.color=new Zt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var Rn=class extends Mi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=iu,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Gr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function g1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ws=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Oc=class extends ws{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nl,endingEnd:Nl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Fl:r=t,o=2*e-n;break;case Ol:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Fl:a=t,c=2*n-e;break;case Ol:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,m=this._weightNext,v=(n-e)/(s-e),x=v*v,p=x*v,d=-u*p+2*u*x-u*v,_=(1+u)*p+(-1.5-2*u)*x+(-.5+u)*v+1,g=(-1-m)*p+(1.5+m)*x+.5*v,y=m*p-m*x;for(let w=0;w!==o;++w)r[w]=d*a[h+w]+_*a[l+w]+g*a[c+w]+y*a[f+w];return r}},Bc=class extends ws{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*f+a[c+u]*h;return r}},zc=class extends ws{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Cn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Gr(e,this.TimeBufferType),this.values=Gr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Gr(t.times,Array),values:Gr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new zc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Bc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Oc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Jr:e=this.InterpolantFactoryMethodDiscrete;break;case hc:e=this.InterpolantFactoryMethodLinear;break;case Xo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jr;case this.InterpolantFactoryMethodLinear:return hc;case this.InterpolantFactoryMethodSmooth:return Xo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&g1(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Xo,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let f=o*n,u=f-n,m=f+n;for(let v=0;v!==n;++v){let x=e[f+v];if(x!==e[u+v]||x!==e[m+v]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let m=0;m!==n;++m)e[u+m]=e[f+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=hc;var ki=class extends Cn{constructor(t,e,n){super(t,e,n)}};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Jr;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var kc=class extends Cn{};kc.prototype.ValueTypeName="color";var Vc=class extends Cn{};Vc.prototype.ValueTypeName="number";var Hc=class extends ws{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)ve.slerpFlat(r,0,a,l-o,a,l,c);return r}},bo=class extends Cn{InterpolantFactoryMethodLinear(t){return new Hc(this.times,this.values,this.getValueSize(),t)}};bo.prototype.ValueTypeName="quaternion";bo.prototype.InterpolantFactoryMethodSmooth=void 0;var Vi=class extends Cn{constructor(t,e,n){super(t,e,n)}};Vi.prototype.ValueTypeName="string";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Jr;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Gc=class extends Cn{};Gc.prototype.ValueTypeName="vector";var Wc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let m=l[f],v=l[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return v}return null}}},v1=new Wc,Xc=class{constructor(t){this.manager=t!==void 0?t:v1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Xc.DEFAULT_MATERIAL_NAME="__DEFAULT";var wo=class extends Ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},To=class extends wo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ta=new Yt,Gh=new B,Wh=new B,qc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $s,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Gh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gh),Wh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wh),e.updateMatrixWorld(),Ta.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ta),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ta)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Yc=class extends qc{constructor(){super(new oo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rr=class extends wo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.shadow=new Yc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ol="\\[\\]\\.:\\/",x1=new RegExp("["+ol+"]","g"),al="[^"+ol+"]",_1="[^"+ol.replace("\\.","")+"]",y1=/((?:WC+[\/:])*)/.source.replace("WC",al),M1=/(WCOD+)?/.source.replace("WCOD",_1),S1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",al),b1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",al),w1=new RegExp("^"+y1+M1+S1+b1+"$"),T1=["material","materials","bones","map"],Zc=class{constructor(t,e,n){let s=n||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},we=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(x1,"")}static parseTrackName(t){let e=w1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);T1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=Zc;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dv=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Jt=(i=0,t=0,e=0)=>new B(i,t,e),Gi=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),cl=Jt(0,0,1),Es=Jt(0,-1,0),ll=Jt(1,0,0),xu=new Yt,A1=new Yt,vu=(i,t,e)=>{let n=i.clone().normalize(),s=n.clone().cross(t);s.lengthSq()<1e-9&&s.copy(n).cross(Math.abs(n.z)<.9?cl:ll),s.normalize();let r=s.clone().cross(n);return e.makeBasis(n,r,s)},ar=(i,t,e,n)=>new ve().setFromRotationMatrix(new Yt().multiplyMatrices(vu(e,n,xu),vu(i,t,A1).transpose())),Ce=(i,t,e)=>new ve().setFromEuler(new rn(i,t,e,"ZXY")),Io=class i{constructor(t,e,n,s={}){let r=s.k||1;this.top=s.top||.86,this.ty=s.y||0,this.J=t,this.H=n||{},this.k=r,this.sz={},this.P=e,this.r={},this.par={};for(let o of e)this.r[o]=Jt(...t[o].slice(1)).multiplyScalar(r),this.par[o]=t[o][0];let a=this.r;this.UA=a.uaL.distanceTo(a.faL),this.FA=a.faL.distanceTo(a.haL),this.UL=a.ulL.distanceTo(a.llL),this.LL=a.llL.distanceTo(a.ftL),this.leg=this.UL+this.LL,this.arm=this.UA+this.FA}of(t){let e=this.H[t];return e?this.sz[t]||(this.sz[t]=new i(this.J,this.P,this.H,e)):this}hip(t){let e=Math.min(t.fl.p[2],t.fr.p[2]);return[t.h[0],t.h[1],t.h[2]-(1-this.k)*Math.max(0,t.h[2]-e)]}solve(t){let e=this.r,n={},s={},r=(c,l,h)=>{n[c]=l,s[c]=h},a=(c,l)=>e[l].clone().sub(e[c]),o=(c,l)=>{let h=this.par[c];r(c,n[h].clone().multiply(l),a(h,c).applyQuaternion(n[h]).add(s[h]))};r("hips",Ce(...t.hr),Jt(...this.hip(t))),o("spine",Ce(...t.sp)),o("chest",Ce(...t.ch)),o("neck",Ce(...t.nk)),o("head",Ce(...t.hd)),o("hair",Ce(t.hair?t.hair[0]:0,t.hair?t.hair[1]:0,0));for(let c of["L","R"]){let l=c==="L"?1:-1,h=t[c],f=n.chest,u=a("chest","ua"+c).applyQuaternion(f).add(s.chest),m=Jt(...h.p),v=m.clone().sub(u),x=Gi(v.length()/this.arm,0,1.2),p=v.clone().normalize();u.addScaledVector(p,.1*Gi(x-.55,0,.6)/.6);let d=p.dot(cl.clone().applyQuaternion(f));u.addScaledVector(cl.clone().applyQuaternion(f),.1*Gi(d,0,1));let _=m.clone().sub(u),g=Gi(_.length(),.16,this.arm*1.22),y=Math.max(1,g/(this.arm*.992)),w=this.UA*y,M=this.FA*y;_.normalize();let A=Jt(...h.e).applyQuaternion(f),E=A.clone().addScaledVector(_,-A.dot(_));E.lengthSq()<1e-6&&(E=Jt(0,1,0).applyQuaternion(f)),E.normalize();let T=Gi((w**2+g*g-M**2)/(2*w*g),-1,1),b=u.clone().addScaledVector(_,w*T).addScaledVector(E,w*Math.sqrt(1-T*T)),S=u.clone().addScaledVector(_,g),C=a("ua"+c,"fa"+c).normalize(),L=Jt(0,1,0),F=b.clone().sub(u).normalize(),k=S.clone().sub(b).normalize(),D=F.clone().cross(E);D.lengthSq()<1e-6&&D.copy(_).cross(E),D.normalize();let G=D.clone().cross(F).normalize(),O=D.clone().cross(k).normalize();r("ua"+c,ar(C,L,F,G),u);let $=ar(C,L,k,O),q=h.d?Jt(...h.d).normalize():k.clone(),nt=h.n?Jt(...h.n):null,lt;if(h.d||h.n){let st=Jt(0,0,0).copy(Jt(-l*C.z*-1,0,0)).set(-Math.sin(0),0,0),It=Jt(C.z*l,0,-C.x*l).multiplyScalar(1);nt||(nt=It.clone().applyQuaternion($)),lt=ar(C,It,q,nt)}else lt=$.clone();let it=$.clone().invert().multiply(lt),W=new ve(it.x*0,0,0,1);{let st=Jt(it.x,it.y,it.z).dot(C);W.set(C.x*st,C.y*st,C.z*st,it.w).normalize(),W.w<0&&(W.x*=-1,W.y*=-1,W.z*=-1,W.w*=-1)}r("fa"+c,$.clone().multiply(new ve().slerp(W,.55)),b),r("ha"+c,lt,S);let K=Jt(0,1,0),at=h.c||0;o("f1"+c,new ve().setFromAxisAngle(K,l*at*1.45)),o("f2"+c,new ve().setFromAxisAngle(K,l*at*1.75));{let st=at*(1-(h.x||0));o("i1"+c,new ve().setFromAxisAngle(K,l*st*1.45)),o("i2"+c,new ve().setFromAxisAngle(K,l*st*1.75))}o("th"+c,new ve().setFromAxisAngle(C,-l*(h.t??at)*.9).multiply(new ve().setFromAxisAngle(K,l*(h.t??at)*.7)))}for(let c of["L","R"]){let l=t["f"+c.toLowerCase()],h=Ce(0,0,l.yaw||0),f=l.lift||0,u=Jt(...l.p),m=e["to"+c],v=e["ft"+c],x=h.clone().multiply(new ve().setFromAxisAngle(ll,f)).multiply(new ve().setFromAxisAngle(Es,l.roll||0)),p=f>=0?Jt(0,0,-.05):Jt(0,.22,-.05),d=v.clone().sub(m),_=u.clone().add(Jt(0,0,.05)).add(p.clone().applyQuaternion(h)).add(d.clone().sub(p).applyQuaternion(x)),g=a("hips","ul"+c).applyQuaternion(n.hips).add(s.hips),y=_.clone().sub(g),w=Gi(y.length(),.3,this.leg*.998);y.normalize();let M=l.k?Jt(...l.k):Es.clone().applyQuaternion(h).lerp(Es.clone().applyQuaternion(n.hips),.5).add(Jt((c==="L"?1:-1)*.18,0,0).applyQuaternion(n.hips)),A=M.addScaledVector(y,-M.dot(y));A.lengthSq()<1e-6&&(A=Es.clone()),A.normalize();let E=Gi((this.UL**2+w*w-this.LL**2)/(2*this.UL*w),-1,1),T=g.clone().addScaledVector(y,this.UL*E).addScaledVector(A,this.UL*Math.sqrt(1-E*E)),b=g.clone().addScaledVector(y,w),S=a("ul"+c,"ll"+c).normalize(),C=a("ll"+c,"ft"+c).normalize(),L=T.clone().sub(g).normalize(),F=b.clone().sub(T).normalize(),k=L.clone().cross(A).normalize();r("ul"+c,ar(S,Es,L,k.clone().cross(L)),g),r("ll"+c,ar(C,Es,F,k.clone().cross(F)),T),r("ft"+c,x,b),o("to"+c,new ve().setFromAxisAngle(ll,f>0?-f*.92:0))}return this.q=n,this.o=s,this}write(t,e){let n=Jt(e*this.k,e*this.k,e*this.k),s=this.k,r=new Yt,a=Jt();return this.P.forEach((o,c)=>{r.compose(a.copy(this.o[o]).multiplyScalar(e),this.q[o],n),r.multiply(xu.makeTranslation(-this.r[o].x/s,-this.r[o].y/s,-this.r[o].z/s)),r.toArray(t,c*16)}),t}};var ae=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),dt=(i,t,e)=>i+(t-i)*e,N=(i,t,e)=>(e=ae((e-i)/(t-i)),e*e*(3-2*e));var Rs=i=>(i=(i+Math.PI)%(2*Math.PI),i<0?i+Math.PI:i-Math.PI),kn=Math.hypot,Ae=1/60,Ie=i=>{let t=i.length,e=Array.isArray(i[0][1]),n=e?i[0][1].length:1,s=(a,o)=>e?i[a][1][o]:i[a][1],r=[];for(let a=0;a<n;a++){let o=[],c=[];for(let l=0;l<t-1;l++)o.push((s(l+1,a)-s(l,a))/(i[l+1][0]-i[l][0]));for(let l=0;l<t;l++)c.push(l===0||l===t-1||o[l-1]*o[l]<=0?0:3*(i[l+1][0]-i[l-1][0])/((2*i[l+1][0]-i[l][0]-i[l-1][0])/o[l-1]+(i[l+1][0]+i[l][0]-2*i[l-1][0])/o[l]));r.push(c)}return a=>{let o=0;for(;o<t-2&&a>=i[o+1][0];)o++;let c=i[o+1]?i[o+1][0]-i[o][0]:1,l=t<2?0:ae((a-i[o][0])/c),h=[];for(let f=0;f<n;f++){if(t<2){h.push(s(0,f));continue}let u=l*l,m=u*l;h.push((2*m-3*u+1)*s(o,f)+(m-2*u+l)*c*r[f][o]+(-2*m+3*u)*s(o+1,f)+(m-u)*c*r[f][o+1])}return e?h:h[0]}},Ge=class{constructor(t,e,n=1){this.x=t.slice(),this.v=t.map(()=>0),this.w=e,this.z=n}to(t,e,n=this.w,s=this.z){let r=Math.max(1,Math.ceil(n*e/.5)),a=e/r;for(let o=0;o<r;o++)for(let c=0;c<this.x.length;c++){let l=n*n*(t[c]-this.x[c])-2*s*n*this.v[c];this.v[c]+=l*a,this.x[c]+=this.v[c]*a}return this.x}},dn=class{constructor(t){Object.assign(this,{seed:1,st:{}},t);let e=this.st=Object.assign({bounce:1,sway:1,arms:1,lean:0,wide:1,crouch:0},t.st),n=this.h(t.x,t.y);this.g=n,this.pos=new Ge([t.x,t.y],9,1),this.yaw=t.yaw||0,this.yv=0,this.hz=new Ge([n+1.03],16,.8),this.sp=new Ge([0,0,0],11,.75),this.hr=new Ge([0,0,0],14,.9),this.ld=new Ge([0,0,0],13,.85),this.hair=new Ge([0,0],9,.35),this.H={L:new Ge([0,0,0],15,.72),R:new Ge([0,0,0],15,.72)},this.HD={L:new Ge([0,0,-1],14,.9),R:new Ge([0,0,-1],14,.9)},this.HN={L:new Ge([-1,0,0],14,.9),R:new Ge([1,0,0],14,.9)},this.C={L:.28,R:.28},this.E={L:new Ge([.5,.8,-.2],10,1),R:new Ge([-.5,.8,-.2],10,1)};let s=Jt(1,0,0).applyQuaternion(Ce(0,0,this.yaw));this.F={};for(let[r,a]of[["L",1],["R",-1]]){let o=t.x+s.x*.19*a*e.wide,c=t.y+s.y*.19*a*e.wide,l=this.fw(this.yaw);this.F[r]={p:[o+l[0]*.1,c+l[1]*.1,this.h(o,c)],yaw:this.yaw+a*.14,lift:0,roll:0,sw:-1}}this.last="R",this.t=0,this.out=[],this.goal={v:[0,0],face:null,lean:[0,0,0],look:null,L:null,R:null,cr:0,fc:"smile",keys:null},this.first=1}fw(t){return[Math.sin(t),-Math.cos(t)]}step(t){let e=Ae,n=this.t,s=this.st,r=this.pos,a=this.F,o=!!t.hip,c=0,l=0;if(o){let ft=r.x.slice();r.x=[t.hip[0],t.hip[1]],r.v=this.first?[0,0]:[(r.x[0]-ft[0])/e,(r.x[1]-ft[1])/e]}else{let ft=r.x[0],vt=r.x[1],Lt=0;if(t.v)c=t.v[0],l=t.v[1];else if(t.to){let ut=t.to[0]-ft,J=t.to[1]-vt,tt=kn(ut,J);Lt=Math.min(t.spd||1.6,tt*(t.stop||3.2)),tt>.004&&(c=ut/tt*Lt,l=J/tt*Lt)}let z=t.acc||dt(3.2,7,N(.2,1.3,kn(...r.v)));r.v[0]+=(c-r.v[0])*Math.min(1,z*e),r.v[1]+=(l-r.v[1])*Math.min(1,z*e),t.push&&(r.v[0]+=t.push[0]*e*4,r.v[1]+=t.push[1]*e*4),r.x[0]+=r.v[0]*e,r.x[1]+=r.v[1]*e}let h=kn(...r.v),[f,u]=r.x,m=t.face!=null?t.face:h>.35?Math.atan2(r.v[0],-r.v[1]):this.yaw,v=Rs(m-this.yaw),x=t.turn||9;this.yv+=(x*x*v-2*x*this.yv)*e,o&&t.face!=null&&t.snap?(this.yaw=m,this.yv=0):this.yaw+=this.yv*e;let p=this.yaw,d=this.fw(p),_=[Math.cos(p),Math.sin(p)],g=r.v[0]*d[0]+r.v[1]*d[1],y=r.v[0]*_[0]+r.v[1]*_[1],w=N(2.1,3.2,h),M=dt(dt(.4,.33,N(.4,2,h)),.27,w)*(t.tempo||1)*(h<.9&&kn(c,l)>.8?.72:1),A=.17*s.wide*(t.wide||1),E=t.brace||0,T=t.split||0;if(t.fl&&t.fr)for(let[ft,vt]of[["L",t.fl],["R",t.fr]]){let Lt=a[ft];Lt.p=vt.p.slice(),Lt.yaw=vt.yaw??p,Lt.lift=vt.lift||0,Lt.roll=vt.roll||0,Lt.k=vt.k,Lt.sw=-1,Lt.st=n}else{let ft=(ne,pt)=>{let Re=ne==="L"?1:-1,Pe=dt(A,.09,w*.8+.2*N(.8,2,h));return[f+r.v[0]*pt+_[0]*Pe*Re+d[0]*(.08+E+(ne===(t.fwd||"L")?1:-1)*T),u+r.v[1]*pt+_[1]*Pe*Re+d[1]*(.08+E+(ne===(t.fwd||"L")?1:-1)*T)]};for(let ne of["L","R"]){let pt=a[ne];if(pt.k=null,pt.sw>=0){pt.sw+=e/pt.T;let Re=(1-Math.min(1,pt.sw))*pt.T,Pe=ft(ne,Re+M*.52*N(.2,1,h));pt.to=pt.to?[dt(pt.to[0],Pe[0],.35),dt(pt.to[1],Pe[1],.35)]:Pe;let pe=ae(pt.sw),Oe=pe*pe*(3-2*pe)*.6+.4*pe,Ee=this.h(...pt.to),mn=dt(pt.from[2],Ee,N(.05,.75,pe)),Yi=(.1+.07*N(.5,2.5,h)+.06*w)*s.bounce*(t.high||1)+Math.max(0,Ee-pt.from[2])*.35;pt.p=[dt(pt.from[0],pt.to[0],Oe),dt(pt.from[1],pt.to[1],Oe),mn+Yi*Math.sin(Math.PI*Math.pow(pe,.8))],pt.yaw+=Rs(p+(ne==="L"?1:-1)*.12*s.wide-pt.yaw)*Math.min(1,e*14),pt.lift=dt(pt.l0,-.28*N(.4,1.4,h)*(g>0?1:0),N(0,.7,pe))+.35*Math.sin(Math.PI*pe)*N(.6,2,h),pt.sw>=1&&(pt.sw=-1,pt.p=[pt.to[0],pt.to[1],Ee],pt.to=null,pt.st=n,pt.land=n,this.last=ne)}else{let Re=(f-pt.p[0])*d[0]+(u-pt.p[1])*d[1]+.08,Pe=Re>.1?ae((Re-.1)*1.9,0,.85)*N(.3,1.2,h):0;t.tapR!=null&&ne==="R"?(pt.lift=-t.tapR,pt.roll=0):pt.lift+=((pt.land!=null&&n-pt.land<.1&&pt.lift<0?0:Pe)-pt.lift)*Math.min(1,e*22),pt.roll*=.9}}let vt=this.last==="L"?"R":"L",Lt=a[vt],z=a[this.last],ut=ft(vt,M*.5),J=kn(ut[0]-Lt.p[0],ut[1]-Lt.p[1]),tt=Math.abs(Rs(p-Lt.yaw)),wt=h>.35?.1:t.still?.5:.17,Mt=ne=>{let pt=a[ne];pt.sw=0,pt.T=M*(h<.5,1),pt.from=pt.p.slice(),pt.l0=pt.lift,pt.to=null},Xt=Lt.sw>=0||z.sw>=0,se=dt(.09,-.02,N(.5,2.6,h));if(!Xt&&n-(z.st||-1)>se)if(J>wt||tt>.45)Mt(vt);else{let ne=ft(this.last,M*.5);(kn(ne[0]-z.p[0],ne[1]-z.p[1])>wt*1.25||Math.abs(Rs(p-z.yaw))>.5)&&Mt(this.last)}else w>.4&&z.sw>.62&&Lt.sw<0&&Mt(vt)}let b=a.L,S=a.R,C=ft=>{let vt=a[ft],Lt=kn(f-vt.p[0]+d[0]*.1,u-vt.p[1]+d[1]*.1);return vt.p[2]+.13+Math.sqrt(Math.max(.2,.925**2-Math.min(.8,Lt*Lt)))+vt.lift*.16+.04},L=b.sw>=0?0:1,F=S.sw>=0?0:1,k=L+F||1,D=!L&&!F,G=D?(C("L")+C("R"))/2+.05:(L*C("L")+F*C("R"))/k,O=(t.cr||0)+s.crouch+.03,$=Math.sin(n*2.1+this.seed*3)*.008,q=.55*(F-L)*0+(.045*(this.seed%2?1:-1)+Math.sin(n*.63+this.seed*2.3)*.04)*(1-N(.1,.6,h))*(t.calm??1),nt=o?(this.hz.x[0]=t.hip[2],this.hz.v[0]=0,t.hip[2]):this.hz.to([G-O*.62+$],e,w>.5?22:19,.85)[0],lt=(b.p[0]-f)*d[0]+(b.p[1]-u)*d[1],it=(S.p[0]-f)*d[0]+(S.p[1]-u)*d[1],W=ae(lt-it,-1.2,1.2),K=((F&&!L?1:0)-(L&&!F?1:0))*.075*s.sway,at=t.lean||[0,0,0],st=[c-r.v[0],l-r.v[1]],It=o?0:st[0]*d[0]+st[1]*d[1],zt=o?0:st[0]*_[0]+st[1]*_[1],Et=ae(O*1,0,.9),Gt=this.hr.to([(t.hr?t.hr[0]:0)+at[0]*.34+Et*.35+w*.1,(t.hr?t.hr[1]:0)+at[1]*.3-K+q*.8,W*.24*s.sway+(t.hr?t.hr[2]:0)],e),et=this.sp.to([at[0]*.66+s.lean+ae(It*.09,-.25,.3)+w*.14+Et*.3+$*1.5,at[1]*.7+ae(zt*.06,-.2,.2)+K*1.3-q*1.5,at[2]-W*.42*s.arms],e);this.sw??=new Ge([0],15,.9);let ct=this.sw.to([(F-L)*-.045*(h>.1?1:0)*s.sway+q],e)[0],U=f+_[0]*ct,Ut=u+_[1]*ct,rt={h:[U,Ut,nt],hr:[Gt[0],Gt[1],p+Gt[2]],sp:[et[0]*.45,et[1]*.45,et[2]*.4],ch:[et[0]*.55,et[1]*.55,et[2]*.6-Gt[2]*.5]},At=[Gt[0]+et[0],Gt[1]+et[1],p+Gt[2]*.5+et[2]],gt=0,Vt=0,Pt=0;if(t.look){let ft=[U-Math.sin(-At[2])*0,Ut,nt+1.45+.32*(this.rig.top>.9?1:0)],vt=t.look[0]-ft[0],Lt=t.look[1]-ft[1],z=t.look[2]-ft[2];Vt=ae(Rs(Math.atan2(vt,-Lt)-At[2]),-1.25,1.25),gt=ae(-Math.atan2(z,kn(vt,Lt)),-.7,.7)}else Vt=ae(Rs(m-At[2]),-.8,.8);t.nod&&(gt+=t.nod),t.tilt&&(Pt+=t.tilt);let P=1-N(.1,.8,h),R=Math.sin(n*.9+this.seed*5)*.05*P,X=Math.sin(n*1.37+this.seed*7)*.03*P,j=this.ld.to([gt-At[0]*.85+X,Pt-At[1]*.8+X*.6,Vt+R],e,t.snapl||13);rt.nk=[j[0]*.4,j[1]*.4,j[2]*.4],rt.hd=[j[0]*.6,j[1]*.6,j[2]*.6];let ot=Ce(...rt.hr).multiply(Ce(...rt.sp)).multiply(Ce(...rt.ch)),Q=this.rig.k,Nt=Jt(...this.rig.hip({h:rt.h,fl:a.L,fr:a.R})).add(Jt(0,0,.2*Q).applyQuaternion(Ce(...rt.hr))).add(Jt(0,.01*Q,.26*Q).applyQuaternion(Ce(...rt.hr).multiply(Ce(...rt.sp)))),St=ft=>Jt(...ft).multiplyScalar(Q).applyQuaternion(ot).add(Nt),Rt=ot.clone().invert(),jt=ft=>Jt(...ft).sub(Nt).applyQuaternion(Rt).divideScalar(Q);this.co=Nt,this.cq=ot;for(let[ft,vt]of[["L",1],["R",-1]]){let Lt=t[ft]||{},z=ft==="L"?it:lt,ut,J=Lt.d||null,tt=Lt.n||null,wt=Lt.c??.28,Mt=Lt.e||[vt*.45,.9,-.25],Xt=Lt.k||15;if(Lt.p)ut=Lt.w?jt(Lt.p):Jt(...Lt.p),J&&Lt.w&&(J=Jt(...J).applyQuaternion(Rt).toArray()),tt&&Lt.w&&(tt=Jt(...tt).applyQuaternion(Rt).toArray());else{let pe=ae(z*(1.05+.1*w)*s.arms,-.8,.8),Oe=w*.85+.1+.12*N(.5,1.6,h),Ee=.33,mn=-.6+w*.42+Math.abs(pe)*.1+Math.max(0,pe)*(.18+.2*w);ut=Jt(vt*(.4-w*.08-.1*Math.max(0,pe)),-pe*.72-.08-w*.1,mn+Math.sin(n*2.1+this.seed+vt)*.008),J=[vt*-.1,-.25-Oe*.6-pe*.5,-1+Oe*.5],tt=[-vt*.9,.25,-.1],Xt=17}let se=this.H[ft];if(this.first&&(se.x=ut.toArray(),J&&(this.HD[ft].x=J.slice()),tt&&(this.HN[ft].x=tt.slice())),Xt>=60){let pe=ut.toArray(),Oe=Lt.b??1;for(let Ee=0;Ee<3;Ee++){let mn=dt(se.x[Ee],pe[Ee],Oe);se.v[Ee]=(mn-se.x[Ee])/e*.6,se.x[Ee]=mn}}{let pe=ut.toArray(),Oe=(this.lq||={})[ft];this.so||={L:1,R:1},Oe&&kn(pe[0]-Oe[0],pe[1]-Oe[1],pe[2]-Oe[2])>.25&&(this.so[ft]=0),this.lq[ft]=pe,this.so[ft]=Math.min(1,this.so[ft]+e/.22)}let ne=Xt>=60?se.x:se.to(ut.toArray(),e,Xt*(.3+.7*N(0,1,this.so[ft])),Lt.z||.74),pt=St(ne),Re=this.HD[ft].to(J||Jt(...ne).sub(Jt(vt*.4,0,.25)).normalize().toArray(),e,16,.9),Pe=this.HN[ft].to(tt||[-vt*.8,0,-.4],e,16,.95);this.C[ft]+=(wt-this.C[ft])*Math.min(1,e*18),rt[ft]={p:pt.toArray(),e:(()=>{let pe=this.E[ft].to(Mt,e),Oe=this.eb&&this.eb[ft];if(!Oe)return pe.slice();let Ee=kn(...pe)||1;return pe.map((mn,Yi)=>mn/Ee*.22+Oe[Yi]*.78)})(),d:Jt(...Re).applyQuaternion(ot).toArray(),n:Jt(...Pe).applyQuaternion(ot).toArray(),c:this.C[ft],t:Lt.t,x:(this.X||={L:0,R:0},this.X[ft]+=((Lt.ix?1:0)-this.X[ft])*Math.min(1,e*18))}}let ht=[r.v[0]*d[0]+r.v[1]*d[1],r.v[0]*_[0]+r.v[1]*_[1]],Dt=this.hair.to([ae(ht[0]*.1+this.hz.v[0]*-.05-j[0]*.5,-.5,.6),ae(-ht[1]*.12-j[1]*.6-this.yv*.05,-.5,.5)],e);rt.hair=[Dt[0],Dt[1]];for(let ft of["L","R"]){let vt=a[ft];rt["f"+ft.toLowerCase()]={p:vt.p.slice(),yaw:vt.yaw,lift:vt.lift,roll:vt.roll,k:vt.k||null}}let Ht=(n*.31+this.seed*.37)%1,Wt=t.fc||"smile";rt.fc=Wt==="laugh"?(n*.23+this.seed*.61)%1<.26?"hoot":"laugh":Wt==="smile"&&(Ht<.012||Ht>.5&&Ht<.51)?"blink":Wt,this.rig.solve(rt);let Tt=this.rig.o;this.w={};{let ft=this.rig.q.chest.clone().invert();this.eb=this.eb||{};for(let vt of["L","R"]){let Lt=Tt["ua"+vt].clone().add(Tt["ha"+vt]).multiplyScalar(.5),z=Tt["ha"+vt].clone().sub(Tt["ua"+vt]).normalize(),ut=Tt["fa"+vt].clone().sub(Lt);ut.addScaledVector(z,-ut.dot(z)),ut.lengthSq()>1e-5&&(this.eb[vt]=ut.normalize().applyQuaternion(ft).toArray())}}{let ft=Tt.head.clone().add(Jt(0,-.3*Q,(this.rig.top>.9?.7:.45)*Q).applyQuaternion(this.rig.q.head));this.w.face=ft.toArray()}for(let ft of["haL","haR","head","chest","hips","f1L","f1R"])this.w[ft]=Tt[ft].toArray();return this.hc=Jt(0,-.14*Q,.6*Q).applyQuaternion(this.rig.q.head).add(Tt.head),this.hq=this.rig.q.head.clone(),this.w.joint=this.w.head,this.w.head=this.w.face,this.top=Jt(0,this.rig.ty*Q,this.rig.top*Q).applyQuaternion(this.rig.q.head).add(Tt.head).toArray(),this.headq=this.rig.q.head.toArray(),this.p=rt,this.t+=e,this.first=0,rt}};var hl={};gr(hl,{D:()=>ni,Play:()=>cr,onHead:()=>Vn});var E1=Math.hypot,cr=class{constructor(){this.A={},this.t=0,this.F=[],this.cr=null,this.crown=null}add(t,e,n){return this.A[t]={a:e,list:n,i:-1,t0:0,m:null},e}run(t){for(;this.t<t-1e-9;){let e={};for(let n in this.A){let s=this.A[n];for(;(!s.m||(s.m.d!=null?this.t-s.t0>=s.m.d-1e-6:s.m.end(s.a,this.t-s.t0,this)))&&!(s.i>=s.list.length-1&&s.m);){s.i++;let r=s.list[s.i];typeof r=="function"&&(r=r(s.a,this)),s.m=r,s.t0=this.t,r.init&&r.init(s.a,this)}e[n]=JSON.parse(JSON.stringify(s.a.step(s.m.g(this.t-s.t0,s.a,this)||{})))}e.crown=this.crown?this.crown(this.t,this):null,this.F.push(e),this.t+=Ae}return this}},ni={stand:(i,t={})=>({d:i,g:()=>({to:t.at,...t})}),walk:(i,t,e={})=>({end:(n,s)=>E1(n.pos.x[0]-i[0],n.pos.x[1]-i[1])<(e.near??.12),g:()=>({to:i,spd:t,...e})}),climb:i=>t=>{let e=i.k||1,n=i.H,s=i.z0,r=[Math.sin(i.dir),-Math.cos(i.dir)],a=[Math.cos(i.dir),Math.sin(i.dir)],o=(L,F,k)=>[i.B[0]+r[0]*L+a[0]*F,i.B[1]+r[1]*L+a[1]*F,s+k],c=L=>{let F=L[0]-i.B[0],k=L[1]-i.B[1];return[F*r[0]+k*r[1],F*a[0]+k*a[1],L[2]-s]},l=c(t.p.h),h=c(t.F.L.p),f=c(t.F.R.p),u=N(.9,1.9,n),m=Math.max(.17,i.hang??dt(.15,.75,u)),v=.38*e,x=v+.3*e,p=x+.26*e,d=p+m,_=d+.4*e,g=_+.42*e,y=g+.5*e,w=i.ln??1,M=.17,A=Ie([[0,l],[v,[-.44,l[1]*.5,.98]],[x,[-.52,0,.74]],[p,[-.24,0,n+.02]],[p+.1,[-.16,.02,n+.06]],[d,[-.12,-.05,n+.05]],[d+.2,[-.1,-.1,n+.16]],[_,[.02,-.07,n+.4]],[g,[.28,.02,n+.7]],[y,[.42,0,n+1]]]),E=Ie([[0,[0,0,0]],[v,[.16,0,0]],[x,[.55,0,0]],[p-.06,[.35,0,0]],[p+.12,[1.25,0,0]],[d,[1.18,.08,0]],[_,[1.05,.1,.15]],[g,[.75,-.05,0]],[y,[-.02,0,0]]]),T=(L,F)=>{let k=L==="L"?h:f,D=F*.18,G=L==="R",O=G?_:g-.06*e,$=G?d+.05:_;return q=>{if(q<x+.12)return{p:o(...k),lift:.55*N(x,x+.12,q)};let nt=A(q),lt=Math.sin((q-p)*15*(i.kick??1)+F*1.57)*N(p-.05,p+.12,q)*(1-N($-.1,$+.1,q))*dt(.5,1,u),it=[nt[0]-.42-.16*Math.max(0,lt)-.1*N(p,p+.2,q),D,Math.max(.05,nt[2]-.78+.3*lt+.05)],W=[k[0],k[1],k[2]].map((It,zt)=>dt(It,it[zt],N(x+.12,p+.02,q))),K=N($,O,q),at=G?[.34,D*1.15,n]:[.5,D,n],st=K>0?[dt(W[0],at[0],K)-.2*Math.sin(Math.PI*K),dt(W[1],at[1]+(D>0?.34:-.34)*Math.sin(Math.PI*K),K),dt(W[2],at[2],N(0,.8,K))+.26*Math.sin(Math.PI*K)]:W;return{p:o(...st),lift:dt(.55+.55*N(x+.1,p,q),0,N(.55,1,K))}}},b=T("L",1),S=T("R",-1),C=i.look||[0,0];return{d:y,init(){},g(L){let F=D=>{let G=D*.36;if(L>g-.05)return null;let O=Math.sin(N(.05,v,L)*Math.PI)*.22;return{w:1,k:34,z:.95,p:o(M+.02+.16*N(d,_,L),G,n+.07+O),d:[r[0],r[1],-.12],n:[0,0,-1],c:L<v?.05:.32,e:[D*.8,.25+.5*N(x,p,L),-.35+.7*N(p,d,L)]}},k=N(g,y,L);return{hip:o(...A(L)),fl:b(L),fr:S(L),face:i.dir+(i.twist||0)*N(v,p,L)*(1-N(g,y,L)),lean:E(L).map(D=>D*w),L:L<.06?null:F(1)||{p:[.75,-.25,.05+.1*k],c:.05},R:L<.06?null:F(-1)||{p:[-.75,-.25,0],c:.05},look:L<x?o(.3,0,n+.3):L<g?o(1.2,0,n+.9):o(3,0,n+1.8),fc:L<v?"smile":L<_?"shout":L<g?"talk":"shock"}}}}},Vn=(i,t=0,e=0,n=0)=>{let s=new ve().fromArray(i.headq);return{p:new B().fromArray(i.top).add(new B(n,0,t+(i.hi||0)).applyQuaternion(s)).toArray(),q:s.multiply(Ce(0,e,0)).toArray()}};var gl={};gr(gl,{BL:()=>yn,ground:()=>Is,top:()=>q1});var pn=Uint8Array,Cs=Uint16Array,R1=Int32Array,_u=new pn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),yu=new pn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),C1=new pn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Mu=function(i,t){for(var e=new Cs(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var s=new R1(e[30]),n=1;n<30;++n)for(var r=e[n];r<e[n+1];++r)s[r]=r-e[n]<<5|n;return{b:e,r:s}},Su=Mu(_u,2),bu=Su.b,I1=Su.r;bu[28]=258,I1[258]=28;var wu=Mu(yu,0),P1=wu.b,Sv=wu.r,dl=new Cs(32768);for(ce=0;ce<32768;++ce)ii=(ce&43690)>>1|(ce&21845)<<1,ii=(ii&52428)>>2|(ii&13107)<<2,ii=(ii&61680)>>4|(ii&3855)<<4,dl[ce]=((ii&65280)>>8|(ii&255)<<8)>>1;var ii,ce,lr=(function(i,t,e){for(var n=i.length,s=0,r=new Cs(t);s<n;++s)i[s]&&++r[i[s]-1];var a=new Cs(t);for(s=1;s<t;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(e){o=new Cs(1<<t);var c=15-t;for(s=0;s<n;++s)if(i[s])for(var l=s<<4|i[s],h=t-i[s],f=a[i[s]-1]++<<h,u=f|(1<<h)-1;f<=u;++f)o[dl[f]>>c]=l}else for(o=new Cs(n),s=0;s<n;++s)i[s]&&(o[s]=dl[a[i[s]-1]++]>>15-i[s]);return o}),hr=new pn(288);for(ce=0;ce<144;++ce)hr[ce]=8;var ce;for(ce=144;ce<256;++ce)hr[ce]=9;var ce;for(ce=256;ce<280;++ce)hr[ce]=7;var ce;for(ce=280;ce<288;++ce)hr[ce]=8;var ce,Tu=new pn(32);for(ce=0;ce<32;++ce)Tu[ce]=5;var ce;var L1=lr(hr,9,1);var D1=lr(Tu,5,1),ul=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},In=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},fl=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},U1=function(i){return(i+7)/8|0},N1=function(i,t,e){return(t==null||t<0)&&(t=0),(e==null||e>i.length)&&(e=i.length),new pn(i.subarray(t,e))};var F1=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Pn=function(i,t,e){var n=new Error(t||F1[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,Pn),!e)throw n;return n},O1=function(i,t,e,n){var s=i.length,r=n?n.length:0,a=s*8,o=!e,c=t.i,l=o||c!=2,h=t.f||0,f=t.p||0,u=t.b||0,m=t.l,v=t.d,x=t.m,p=t.n;if(!s||h&&!m)return o?new pn(0):e.subarray(0,t.b||0);o&&(e=new pn(s*3));var d=function(Gt){var et=e.length;if(Gt>et){var ct=new pn(Math.max(et*2,Gt));ct.set(e),e=ct}};do{if(!m){h=In(i,f,1);var _=In(i,f+1,3);if(f+=3,_)if(_==1)m=L1,v=D1,x=9,p=5;else if(_==2){var M=In(i,f,31)+257,A=In(i,f+10,15)+4,E=M+In(i,f+5,31)+1;f+=14;for(var T=new pn(E),b=new pn(19),S=0;S<A;++S)b[C1[S]]=In(i,f+S*3,7);f+=A*3;for(var C=ul(b),L=(1<<C)-1,F=lr(b,C,1),S=0;S<E;){var k=F[In(i,f,L)];f+=k&15;var g=k>>4;if(g<16)T[S++]=g;else{var D=0,G=0;for(g==16?(G=3+In(i,f,3),f+=2,D=T[S-1]):g==17?(G=3+In(i,f,7),f+=3):g==18&&(G=11+In(i,f,127),f+=7);G--;)T[S++]=D}}var O=T.subarray(0,M),$=T.subarray(M);x=ul(O),p=ul($),m=lr(O,x,1),v=lr($,p,1)}else Pn(1);else{var g=U1(f)+4,y=i[g-4]|i[g-3]<<8,w=g+y;if(w>s){c&&Pn(0);break}l&&d(u+y),e.set(i.subarray(g,Math.min(w,g+e.length-u)),u),t.b=u+=y,t.p=f=w*8,t.f=h;continue}if(f>a){c&&Pn(0);break}}l&&d(u+131072);for(var q=(1<<x)-1,nt=(1<<p)-1,lt=f;;lt=f){var D=m[fl(i,f)&q],it=D>>4;if(f+=D&15,f>a){c&&Pn(0);break}if(D||Pn(2),it<256)e[u++]=it;else if(it==256){lt=f,m=null;break}else{var W=it-254;if(it>264){var S=it-257,K=_u[S];W=In(i,f,(1<<K)-1)+bu[S],f+=K}var at=v[fl(i,f)&nt],st=at>>4;at||Pn(3),f+=at&15;var $=P1[st];if(st>3){var K=yu[st];$+=fl(i,f)&(1<<K)-1,f+=K}if(f>a){c&&Pn(0);break}l&&d(u+131072);var It=u+W;if(u<$){var zt=r-$,Et=Math.min($,It);for(zt+u<0&&Pn(3);u<Et;++u)e[u]=n[zt+u]}for(;u<It;++u)e[u]=e[u-$]}}t.l=m,t.p=lt,t.b=u,t.f=h,m&&(h=1,t.m=x,t.d=v,t.n=p)}while(!h&&(l||u<e.length));return u!=e.length&&o?N1(e,0,u):e.subarray(0,u)};var B1=new pn(0);var z1=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&Pn(6,"invalid gzip data");var t=i[3],e=10;t&4&&(e+=(i[10]|i[11]<<8)+2);for(var n=(t>>3&1)+(t>>4&1);n>0;n-=!i[e++]);return e+(t&2)},k1=function(i){var t=i.length;return(i[t-4]|i[t-3]<<8|i[t-2]<<16|i[t-1]<<24)>>>0};function Au(i,t){var e=z1(i),n=i.length-e-8,s=k1(i);return(n<0||s>n*1032)&&Pn(6,"invalid gzip data"),O1(i.subarray(e,-8),{i:2},t&&t.out||new pn(s),t&&t.dictionary)}var V1=typeof TextDecoder<"u"&&new TextDecoder,H1=0;try{V1.decode(B1,{stream:!0}),H1=1}catch{}var fe=.8,pl=2560*15/(2560/137.14),ml=3.5,Eu=15,Ru=.9*137.14,Po=class i{put(t,e,n,s=1){t.visible=!!e,e&&(t.position.set(e[0]*fe,e[1]*fe,e[2]*fe),t.quaternion.fromArray(n),t.scale.setScalar(fe*s))}constructor(t){this.rig=t,this.bx=[];let e=this.r=new co({alpha:!0,antialias:!0,premultipliedAlpha:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"});e.setClearColor(0,0),e.shadowMap.enabled=!0,e.shadowMap.type=Jc,e.toneMapping=$c,e.toneMappingExposure=.8,e.outputColorSpace=qe;let n=this.s=new Ks;this.cam=new Ke(30,2,1,60),this.cam.position.set(0,-Eu,ml),this.cam.up.set(0,0,1),this.cam.lookAt(0,0,ml),this.cam.updateMatrixWorld(),this.hemi=new To(10466559,5911584,1),this.hemi.position.set(0,0,1),n.add(this.hemi);let s=this.spot=new rr(16770752,3.4);s.position.set(-2.4,-9.5,10.5),s.target.position.set(0,0,1.2),s.castShadow=!0,Object.assign(s.shadow.camera,{left:-7.5,right:7.5,top:5.5,bottom:-4.5,near:2,far:26}),s.shadow.mapSize.set(2048,2048),s.shadow.bias=-6e-4,s.shadow.normalBias=.02,s.shadow.radius=4,n.add(s,s.target);let r=(v,x,p,d,_)=>{let g=new rr(d,_);return g.position.set(v,x,p),n.add(g),g};this.rl=r(-6,7,5,8825087,2.6),this.rr=r(6,7,5,16763024,2),this.fl=r(5,-9,2.5,16756848,.75);let a=new Ks,o=(v,x,p,d,_,g)=>{let y=new ge(new Bn(_,g),new Si({color:new Zt(v).multiplyScalar(6),side:2}));y.position.set(x,p,d),y.lookAt(0,0,0),a.add(y)};o(16773336,-4,-6,6,5,3),o(8363263,6,-3,4,3,3),o(16754784,3,-6,-2,6,1),o(6981375,0,7,4,8,3),a.add(new ge(new fn(20),new Si({color:1712184,side:1})));let c=new Ss(e);n.environment=c.fromScene(a,.04).texture,n.environmentIntensity=.55;let l=new Si({colorWrite:!1}),h=new So({opacity:.55,color:328716}),f=(v,x,p,d,_,g)=>{let y=new ei(d,_,g),w=new ge(y,l);w.position.set(v,x,p),w.renderOrder=-2,n.add(w);let M=new ge(y,h);M.position.copy(w.position),M.scale.setScalar(1.002),M.receiveShadow=!0,M.renderOrder=-1,n.add(M),this.bx.push(w,M)};if(!i.bare)for(let[v,x,p]of[[-2.6,-.1,1.25],[0,-.35,1.7],[2.6,-.1,.92]])f(v,x,.46+p/2,2.2,1.76,p);if(!i.bare)for(let v of[-6.05,6.05]){let x=new ge(new ei(.98,.6,5.7),l);x.position.set(v,.2,2.85),x.renderOrder=-2,n.add(x)}if(!i.bare)for(let[v,x,p,d,_]of[[-4.35,-1.2,.62,.5,.3],[-4.6,-.3,.7,.85,-.2],[-3.95,-1.85,.42,.34,.7],[4.3,-1.3,.6,.46,-.35],[4.6,-.3,.72,.72,.15],[3.8,-1.95,.4,.42,-.6]]){let g=new ei(p,p,d*1.12),y=new ge(g,l),w=new ge(g,h);for(let M of[y,w])M.position.set(v,x,.46+d*.56),M.rotation.z=_;y.renderOrder=-2,w.scale.setScalar(1.003),w.receiveShadow=!0,w.renderOrder=-1,n.add(y,w),this.bx.push(y,w)}let u=new ge(new Mo(5.05,64),h);u.position.set(0,.6,.465),u.receiveShadow=!0,u.renderOrder=-1,n.add(u);let m=new ge(new Bn(40,16),h);m.position.set(0,1,.02),m.receiveShadow=!0,m.renderOrder=-1,n.add(m),this.m=new Rn({vertexColors:!0,roughness:1,metalness:1,side:Tn,shadowSide:Nn}),this.m.onBeforeCompile=v=>{v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 rm;varying vec2 vRm;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRm=rm;`),v.fragmentShader=v.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vRm;`).replace("#include <color_fragment>","diffuseColor.rgb*=pow(vColor.rgb,vec3(2.2));float ao_=vColor.a;").replace("#include <roughnessmap_fragment>","float roughnessFactor=vRm.x;").replace("#include <metalnessmap_fragment>","float skin_=smoothstep(.004,.018,vRm.y)*step(vRm.y,.03);float tooth_=smoothstep(.033,.040,vRm.y)*step(vRm.y,.056);float metalnessFactor=vRm.y*(1.-skin_)*(1.-tooth_);").replace("#include <aomap_fragment>","float aa=mix(.30,1.,ao_);reflectedLight.indirectDiffuse*=aa*aa;reflectedLight.directDiffuse*=mix(.72,1.,ao_);reflectedLight.indirectSpecular*=aa*aa;").replace("#include <opaque_fragment>",`outgoingLight+=diffuseColor.rgb*vec3(1.,.78,.70)*skin_*.17;float fr=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.);outgoingLight+=diffuseColor.rgb*fr*.55*(1.-vRm.y)*smoothstep(.3,.8,vRm.x);outgoingLight=mix(outgoingLight,diffuseColor.rgb*.88,.58*tooth_);/* teeth stay white in the shade of the lip */
#include <opaque_fragment>`)},this.pp={},this.s.add(this.cw=G1()),this.cw.visible=!1}parse(t){let e=Au(new Uint8Array(t)),n=new DataView(e.buffer,e.byteOffset).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(e.subarray(4,4+n))),r=e.byteOffset+4+n,a={};for(let[o,c]of Object.entries(s.parts)){let l=c.a.map(([u,m,v])=>new{"<i2":Int16Array,"|i1":Int8Array,"|u1":Uint8Array,"<u2":Uint16Array,"<u4":Uint32Array}[v](e.buffer.slice(r+u,r+u+m*{"<i2":2,"|i1":1,"|u1":1,"<u2":2,"<u4":4}[v]))),h=new ze,f=new Float32Array(l[0].length);for(let u=0;u<f.length;u++)f[u]=l[0][u]/8192;if(h.setAttribute("position",new be(f,3)),h.setAttribute("normal",new be(l[1],4,!0)),h.setAttribute("color",new be(l[2],4,!0)),h.setAttribute("rm",new be(l[3],2,!0)),h.setAttribute("skinIndex",new be(l[4],4)),h.setAttribute("skinWeight",new be(l[5],4,!0)),h.setIndex(new be(l[6],1)),c.t){h.morphTargetsRelative=!0;let u=h.morphAttributes={position:[],normal:[]};h.names=Object.keys(c.t);for(let m of h.names){let[v,x]=c.t[m].map(([_,g,y])=>y==="<i2"?new Int16Array(e.buffer.slice(r+_,r+_+g*2)):new Int8Array(e.buffer.slice(r+_,r+_+g))),p=new Float32Array(v.length),d=new Float32Array(v.length);for(let _=0;_<v.length;_++)p[_]=v[_]/16384,d[_]=x[_]/63;u.position.push(new be(p,3)),u.normal.push(new be(d,3))}}a[o]=h}return a}add(t,e){let n=this.parse(e),s=this.rig.P.length,r=[...Array(s)].map(()=>{let l=new Qs;return l.matrixAutoUpdate=l.matrixWorldAutoUpdate=!1,l}),a=new uo(r,r.map(()=>new Yt)),o=new De,c={bones:r,g:o,rig:this.rig.of(t),part:{},on:"smile",m:new Float32Array(s*16)};for(let[l,h]of Object.entries(n)){let f=new lo(h,this.m);f.bind(a,new Yt),h.names&&f.updateMorphTargets(),f.frustumCulled=!1,f.castShadow=l!=="eyes",f.receiveShadow=!0,f.visible=!0,o.add(f),c.part[l]=f}return o.visible=!1,this.s.add(o),this.pp[t]=c}pose(t,e){let n=this.pp[t];n&&(n.g.visible=!!e,e&&(n.rig.solve(e).write(n.m,fe),n.bk=0,n.bones.forEach((s,r)=>s.matrixWorld.fromArray(n.m,r*16)),this.face(n,t,e)))}face(t,e,n){let s=n.ex||{[n.fc||"smile"]:1},r=t.part.face,a=t.part.eyes;if(!r)return;let o=e==="graham",c={};for(let f in s){let u=s[f];if(!o)c[f]=(c[f]||0)+u;else for(let[m,v]of{blink:[["blink",1]],shock:[["shock",.45]],shout:[["talk",.55]],talk:[["talk",.6]],tiny:[["smile",1]]}[f]||[])c[m]=(c[m]||0)+u*v}r.geometry.names.forEach((f,u)=>r.morphTargetInfluences[u]=c[f]||0);let l=Math.min(1,(c.blink||0)*1.3+(c.hoot||0)*1.15),h=(n.ey||[0,0]).map(f=>f*(1-l));a.geometry.names.forEach((f,u)=>a.morphTargetInfluences[u]=f==="right"?Math.max(0,h[0]):f==="left"?Math.max(0,-h[0]):f==="up"?Math.max(0,h[1]):f==="down"?Math.max(0,-h[1]):l)}snow(t){for(this.sb??=[];this.sb.length<t.length;){let e=new ge(this.sg??=new fn(1,14,10),this.sm??=new Rn({color:16054527,roughness:.9,emissive:9413840,emissiveIntensity:.25}));e.castShadow=!0,this.s.add(e),this.sb.push(e)}this.sb.forEach((e,n)=>{let s=t[n];e.visible=!!s,s&&(e.position.set(s[0]*fe,s[1]*fe,s[2]*fe),e.scale.setScalar(s[3]*fe))})}flat(t){if(this.fl_!==t){this.fl_=t;for(let e of this.bx)e.visible=!t}}soft(){let t=this.spot.shadow;t.mapSize.set(1024,1024),t.map&&(t.map.dispose(),t.map=null)}light(t){this.r.toneMappingExposure=.8*t}render(t,e,n,s){(this.w!==n||this.hh!==s)&&(this.w=n,this.hh=s,this.r.setSize(n,s,!1));let r=e.x1-e.x0,a=e.y1-e.y0,o=pl*t.z,c=1,l=60,h=this.cam.projectionMatrix,f=(2*t.x-2*e.x0)/r-1,u=1-2*(t.b-(640+Ru)*t.z-e.y0)/a;return h.set(2*o/r,0,-f,0,0,2*o/a,-u,0,0,0,-(l+c)/(l-c),-2*l*c/(l-c),0,0,-1,0),this.cam.projectionMatrixInverse.copy(h).invert(),this.r.render(this.s,this.cam),this.r.domElement}at(t,e,n,s){let r=n+Eu;return[t.x+pl*t.z*e/r,t.b-(640+Ru)*t.z-(s-ml)*pl*t.z/r]}};function G1(){let i=new De,t=(_,g,y,w={})=>new Rn({color:new Zt(_),roughness:g,metalness:y,...w}),e=t(16757542,.26,.62,{emissive:11561480,emissiveIntensity:.42}),n=t(16183784,.95,0),s=t(11013916,.7,0),r=(_,g,y=[0,0,0],w)=>{let M=new ge(_,g);return M.position.set(...y),w&&M.rotation.set(...w),M.castShadow=!0,M.receiveShadow=!0,i.add(M),M},a=.31,o=8,c=[],l=96,h=[],f=[];for(let[_,g]of[[0,a],[1,a-.022]])for(let y=0;y<=l;y++){let w=y/l*2*Math.PI,M=y/l*o%1,A=.13+.2*Math.pow(1-Math.abs(M*2-1),1.25),E=1+.16*A/.33;h.push(Math.cos(w)*g,Math.sin(w)*g,-.06,Math.cos(w)*g*E,Math.sin(w)*g*E,A)}let u=(l+1)*2;for(let _=0;_<l;_++){let g=_*2;f.push(g,g+2,g+1,g+1,g+2,g+3,u+g,u+g+1,u+g+2,u+g+1,u+g+3,u+g+2,g+1,g+3,u+g+1,u+g+1,g+3,u+g+3)}let m=new ze;m.setAttribute("position",new oe(h,3)),m.setIndex(f),m.computeVertexNormals();let v=r(m,e);v.material.side=2;let x=[14684208,1613904,2117856,14684208];for(let _=0;_<o;_++){let g=(_+.5)/o*2*Math.PI,y=a*1.16;r(new fn(.042,16,12),e,[Math.cos(g)*y,Math.sin(g)*y,.355]);let w=x[_%4];r(new fn(.04,16,12),t(w,.08,.1,{emissive:w,emissiveIntensity:.35}),[Math.cos(g)*(a+.012),Math.sin(g)*(a+.012),.055]).scale.set(1,1,1.3)}let p=r(new En(a+.005,.052,12,48),n,[0,0,-.055]);return r(new fn(a-.03,24,16,0,7,0,1.6),s,[0,0,0],[Math.PI/2,0,0]).scale.set(1,.72,1),r(new En(a+.004,.012,8,48),e,[0,0,.115]),i}var yn={p2:{x:-2.6,y:-.1,z:1.78},p1:{x:0,y:-.35,z:2.23},p3:{x:2.6,y:-.1,z:1.45}},Lo=1/fe,W1=1.11,X1=.86,q1=i=>[yn[i].x*Lo,(yn[i].y+.02)*Lo,yn[i].z*Lo],Is=(i,t)=>{i*=fe,t*=fe;let e=0,n=Math.hypot(i,t-.6);n<5?e=.465:n<5.6&&(e=.29);for(let s in yn){let r=yn[s];Math.abs(i-r.x)<W1&&Math.abs(t-r.y)<X1&&(e=Math.max(e,r.z))}return e*Lo};var xl={};gr(xl,{A:()=>xe,H:()=>te,make:()=>J1});var _t=Math.sin,Wi=Math.cos,Y1=Math.exp,te={hip:i=>({p:[i*.4,-.1,-.42],d:[-i*.75,-.5,-.4],n:[-i*.2,.4,-.9],c:.45,e:[i,.45,0]}),fist:(i,t,e,n,s={})=>({p:[i*t,e,n],d:[0,-.6,.8],n:[-i,0,0],c:.95,t:.9,e:[i*.8,.2,-.6],...s}),open:(i,t,e,n,s={})=>({p:[i*t,e,n],d:[i*.5,-.6,.3],n:[-i*.1,-.2,1],c:.08,e:[i*.7,.2,-.7],...s}),heart:i=>({p:[i*.02,-.44,.1],d:[-i*.9,-.05,.25],n:[0,1,0],c:.12,e:[i,0,-.35]}),up:(i,t=.8,e=.98,n={})=>({p:[i*t,-.26,e],d:[i*.35,-.1,1],n:[0,-1,0],c:.05,e:[i,.2,-.2],...n}),side:i=>null,lap:i=>({p:[i*.2,-.42,-.4],d:[-i*.35,-.9,-.1],n:[0,0,-1],c:.2,e:[i*.9,.5,-.1]}),mouth:i=>({p:[i*.17,-.72,.7],d:[-i*.45,-.1,.85],n:[0,1,0],c:.12,e:[i,.1,-.6],k:22})},Ue=i=>({L:i(1),R:i(-1)}),Ps=(i={})=>({hip:[0,0,i.z||.86],fl:{p:[.21,-.5,0],yaw:.16,...i.fl||{}},fr:{p:[-.21,-.5,0],yaw:-.16,...i.fr||{}},face:0,lean:[.03,0,0],...Ue(te.lap),...i}),ur=(i,t)=>Math.max(0,_t(i*t)),xe={idle1:{d:4,loop:1,g:i=>({nod:.02*_t(i*1.57)})},idle2:{d:4,loop:1,g:i=>({L:te.hip(1),R:null,tilt:.06,hr:[0,.07,0],lean:[0,-.06,0],nod:.03*_t(i*1.57)})},idle3:{d:4,loop:1,g:i=>({L:{p:[.1,-.46,-.3],d:[-.9,-.3,0],n:[0,1,0],c:.35},R:{p:[-.06,-.52,-.27],d:[.9,-.2,.05],n:[0,1,0],c:.35},cr:.02+.03*ur(i,3.14)})},armsfolded:{d:4,loop:1,g:i=>({L:{p:[-.16,-.42,-.08],d:[-.95,.1,.25],n:[0,1,0],c:.3,e:[1,-.2,-.5]},R:{p:[.16,-.52,-.02],d:[.95,.1,.2],n:[0,1,0],c:.3,e:[-1,-.2,-.5]},lean:[-.05,0,0],tilt:.04*_t(i*1.57)})},sit_idle:{d:4,loop:1,seat:1,g:i=>Ps({tilt:.05*_t(i*1.57),nod:.03*_t(i*3.14)})},sit_talk:{d:4,loop:1,seat:1,g:i=>Ps({fc:"talk",R:te.open(-1,.42+.06*_t(i*3.1),-.52,-.02+.1*_t(i*4.7)),nod:.06*_t(i*6.3),turn:0,lean:[.1+.04*_t(i*3.14),0,.1*_t(i*1.57)]})},sit_laugh:{d:2,loop:1,seat:1,g:i=>Ps({fc:"laugh",lean:[.16+.16*_t(i*3.14)+.03*_t(i*31),0,0],nod:-.2,R:{p:[-.18,-.45,-.4+.1*Math.abs(_t(i*12.6))],d:[.35,-.9,-.1],n:[0,0,-1],c:.2,k:30}})},sit_gasp:{d:2,seat:1,hit:.15,g:i=>Ps({fc:i>.15?"shock":"smile",lean:[-.22*N(.1,.25,i),0,0],...i>.12?Ue(te.mouth):{}})},sit_powder:{d:2,loop:1,seat:1,g:i=>Ps({look:null,nod:-.1,R:{p:[-.1+.09*_t(i*12.6),-.8,.86+.04*Wi(i*12.6)],d:[.3,.35,.8],n:[.2,1,0],c:.55,k:26},L:{p:[.3,-.62,.42],d:[0,-.1,1],n:[-.2,1,0],c:.55}})},talk1:{d:3,loop:1,g:i=>({fc:"talk",R:te.open(-1,.42+.07*_t(i*4.19),-.5,.02+.11*_t(i*6.28)),nod:.07*_t(i*6.28),lean:[.05,0,.08*_t(i*2.09)]})},talk2:{d:3,loop:1,g:i=>({fc:"talk",...Ue(t=>te.open(t,.38+.12*ur(i,4.19),-.5,0+.1*_t(i*4.19+t*.4))),nod:.06*_t(i*8.38),tilt:.06*_t(i*2.09),lean:[.06+.03*_t(i*4.19),0,0]})},talk3:{d:3,loop:1,g:i=>({fc:"talk",L:te.hip(1),R:{p:[-.24+.05*_t(i*8.38),-.62,.34+.07*_t(i*8.38)],d:[.05,-.55,.85],n:[.9,-.1,.1],c:.85,ix:1,k:24},nod:.08*_t(i*8.38),lean:[.12,0,.05*_t(i*2.09)]})},talk4:{d:3,loop:1,g:i=>({fc:"talk",L:{p:[.3,-.6,.36],d:[-.3,-.35,.9],n:[-.6,.7,0],c:.15},turn:0,look:[2.2,-2.6,2.5],nod:.05*_t(i*6.28),lean:[.14,.1,.18]})},listen_l:{d:4,loop:1,g:i=>({look:[4,-1.6,2.6],nod:.07*ur(i,3.14)*_t(i*9.4),lean:[.04,.05,.12]})},listen_r:{d:4,loop:1,g:i=>({look:[-4,-1.6,2.6],nod:.07*ur(i,3.14)*_t(i*9.4),lean:[.04,-.05,-.12]})},laugh:{d:2,loop:1,g:i=>({fc:"laugh",cr:.05+.05*Math.abs(_t(i*12.57)),lean:[-.08+.03*_t(i*25),0,0],nod:-.16+.03*_t(i*25),L:te.hip(1),R:{p:[-.12,-.42,-.22+.02*_t(i*25)],d:[.9,-.1,0],n:[0,1,0],c:.2}})},biglaugh:{d:3,loop:1,g:i=>{let t=.5+.5*_t(i*2.094);return{fc:"laugh",cr:.1+.22*t+.03*_t(i*25),lean:[dt(-.3,.85,t),.05*_t(i*4.19),0],nod:dt(-.3,.1,t),L:{p:[.1,-.42,-.25],d:[-.9,-.1,0],n:[0,1,0],c:.2},R:{p:Z1([-.12,-.42,-.25],[-.3,-.3-.05*_t(i*25),-.62],t),d:[.3,-.3,-.8],n:[.2,.6,-.6],c:.3}}}},gasp:{d:2,g:i=>({fc:i>.15?"shock":"smile",cr:.12*N(0,.12,i)*(1-N(.12,.25,i)),lean:[-.26*N(.12,.25,i)*(1-.4*N(.6,1.4,i)),0,0],v:[0,i>.14&&i<.4?.9:0],face:0,...i>.12?Ue(te.mouth):{}})},clap:{d:1,loop:1,g:i=>{let t=.05+.17*(.5+.5*Wi(i*18.85));return{fc:"laugh",cr:.03*Math.abs(_t(i*9.42)),...Ue(e=>({p:[e*t,-.56,.12],d:[-e*.15,-.6,.8],n:[-e,.1,0],c:.05,k:40}))}}},cheer:{d:1.4,loop:1,g:i=>({fc:"laugh",cr:.14*Math.abs(_t(i*8.976)),...Ue(t=>te.up(t,.8+.04*_t(i*8.976),.98+.06*_t(i*17.95+t),{c:.9,t:.9,k:20}))})},boo:{d:2,loop:1,g:i=>({fc:"shout",lean:[.38+.06*_t(i*6.28),0,.05*_t(i*3.14)],cr:.08,nod:-.12,...Ue(t=>({p:[t*.2,-.6,.5],d:[-t*.1,-.25,1],n:[-t,0,0],c:.1,e:[t,.1,-.3]}))})},thumbsdown:{d:2,loop:1,g:i=>({fc:"shout",lean:[.22,0,0],L:te.hip(1),R:{p:[-.42,-.64,.1+.09*_t(i*9.42)],d:[.75,-.65,0],n:[0,.3,1],c:.95,t:-.3,k:24}})},point:{d:2,g:i=>({fc:i>.3?"shout":"smile",lean:[.16*N(.3,.45,i)-.1*N(0,.2,i)*(1-N(.25,.4,i)),0,-.25*N(.3,.45,i)],R:i<.28?{p:[-.4,.02,.4],d:[.1,-.5,.8],n:[.9,0,.1],c:.9,ix:1,k:20}:{p:[-.3,-.98,.3],d:[.05,-1,.02],n:[.2,0,-1],c:.95,ix:1,t:.9,e:[-.6,.2,-.7],k:26},L:te.hip(1)})},behindyou:{d:2,loop:1,g:i=>({fc:"shout",lean:[.12,0,0],...Ue(t=>({p:[t*.34+.05*_t(i*12.6+t),-.92,.5+.06*_t(i*12.6+t*1.5)],d:[t*.1,-1,.2],n:[-t*.3,0,-1],c:.95,ix:1,t:.9,k:28})),cr:.05*Math.abs(_t(i*9.42))})},wave:{d:1.5,loop:1,g:i=>({fc:"smile",R:{p:[-(.84+.1*_t(i*8.38)),-.36,.74],d:[-(.05+.55*_t(i*8.38-.7)),-.1,1],n:[0,-1,0],c:.03,e:[-1,.25,-.6],k:20},tilt:.05*_t(i*4.19)})},salute:{d:2.4,g:i=>{let t=N(0,.22,i)*(1-N(1.7,1.95,i));return{fc:"smile",still:1,lean:[-.1*t,0,0],nod:-.06*t,wide:i<.1?1:.55,L:{p:[.36,.02,-.62],d:[0,0,-1],n:[-1,0,0],c:.5},R:t>.05?{p:[-.4,-.74,.98],d:[.62,.1,.62],n:[.1,-.75,-.5],c:0,e:[-1,-.1,-.1],k:26}:{p:[-.36,.02,-.62],d:[0,0,-1],n:[1,0,0],c:.5}}}},curtsey:{d:2.6,g:i=>{let t=N(.2,.9,i)*(1-N(1.5,2.2,i));return{fc:"smile",cr:.62*t,split:.34*N(0,.4,i)*(1-N(2,2.4,i)),fwd:"L",lean:[.22*t,0,.12*t],tilt:.16*t,nod:.18*t,...Ue(e=>({p:[e*.62,-.06,-.42+.12*t],d:[e*.6,-.1,-.6],n:[0,1,-.2],c:.75,e:[e,.3,.1]}))}}},bow:{d:2.8,g:i=>{let t=N(.1,.75,i)*(1-N(1.6,2.3,i));return{fc:"smile",lean:[1.05*t,0,0],hr:[.28*t,0,0],cr:.08*t,nod:.2*t,L:{p:[-.1,-.42,-.18],d:[-1,-.1,0],n:[0,1,0],c:.15,e:[.9,.1,-.5]},R:{p:[-.7,.1,.05+.1*t],d:[-.8,.3,.2],n:[0,-.2,1],c:.05}}}},sneak:{d:3.2,loop:1,go:[0,-1],g:i=>({fc:"sly",v:[0,-1],wide:.8,high:2.1,tempo:1.55,cr:.26+.06*_t(i*7.85),lean:[.42,0,0],nod:-.1,...Ue(t=>({p:[t*.26,-.52,.12+.06*_t(i*3.93+t)],d:[t*.1,-.55,-.8],n:[0,.6,-.8],c:.35,e:[t,.3,.15]})),look:null,turnh:1})},walk:{d:1.32,loop:1,go:[0,-2],g:()=>({v:[0,-2],fc:"smile"})},strut:{d:1.32,loop:1,go:[0,-1.8],g:i=>({v:[0,-1.8],L:te.hip(1),R:te.hip(-1),lean:[-.1,0,0],nod:-.08,high:1.5,fc:"sly"})},run:{d:1.08,loop:1,go:[0,-4],g:()=>({v:[0,-4],fc:"shout"})},panic:{d:1.08,loop:1,go:[0,-3.4],g:i=>({v:[0,-3.4],fc:"shock",lean:[-.1,0,0],...Ue(t=>te.up(t,.82+.08*_t(i*17.45+t*2),.9+.08*_t(i*23.3+t),{k:26}))})},croon:{d:4,loop:1,g:i=>({fc:"talk",R:te.heart(-1),L:{p:[.62+.08*_t(i*1.57),-.46,.34+.16*_t(i*1.57-.6)],d:[.6,-.6,.35],n:[-.1,-.2,1],c:.12},hr:[0,.09*_t(i*1.57),0],lean:[-.06,-.11*_t(i*1.57),.12*_t(i*1.57)],tilt:.1*_t(i*1.57),nod:-.08})},croonbig:{d:4,g:i=>({fc:"shout",lean:[-.22*N(.2,1.2,i),0,0],nod:-.2*N(.2,1.2,i),...Ue(t=>({p:[t*dt(.2,.86,N(.1,1.3,i)),-.34,dt(0,.46,N(.1,1.3,i))],d:[t*.8,-.3,.4],n:[0,-.5,.9],c:.05})),cr:.06*(1-N(0,1,i))})},mic:{d:4,loop:1,g:i=>({fc:"talk",R:{p:[-.05,-.62,.52],d:[.55,-.1,.75],n:[.6,.6,0],c:.9,t:.9},L:{p:[.44+.06*_t(i*3.14),-.42,.02],d:[.4,-.7,.2],n:[0,-.2,1],c:.15},hr:[0,.08*_t(i*3.14),0],lean:[0,-.1*_t(i*3.14),0],cr:.05+.04*Wi(i*6.28),tilt:.08*_t(i*3.14)})},tug:{d:2,loop:1,g:i=>{let t=_t(i*3.14);return{fc:"shout",face:Math.PI/2,cr:.34,wide:1.3,split:.34,brace:.18,lean:[-.52-.16*t,0,.1*_t(i*6.28)],...Ue(e=>({w:1,p:[.98-.16*t,e*.06,1.52+.03*_t(i*9.4)-(e<0,0)],d:[.1,-e*.95,.1],n:[e*0+1,0,.2],c:1,t:1,e:[e*.7,.35,-.6]}))}}},stagger:{d:2.2,g:i=>({fc:"shock",face:0,v:[0,i<.85?2.4*N(0,.12,i):0],lean:[-.46*N(0,.15,i)*(1-N(.8,1.2,i))+.22*N(.95,1.2,i)*(1-N(1.3,1.8,i)),.1*_t(i*8),0],tempo:.7,high:1.4,...i<1.35?Ue(t=>{let e=i*14+(t>0?0:2.4);return{p:[t*(.66+.12*Wi(e)),-.1-.5*Wi(e),.28+.68*_t(e)],c:.02,k:24,e:[t,.3,-.2]}}):{}})},snore:{d:5,loop:1,g:i=>{let t=N(.1,2.9,i)*(1-N(3.25,3.38,i)),e=Y1(-Math.max(0,i-3.3)*4)*(i>3.3?1:0);return{fc:i<3.3?"blink":i<4.1?"shock":"smile",nod:.62*t-.22*e,lean:[.2*t-.16*e,.07*_t(i*1.9)*t,0],cr:.07*t+.02*_t(i*3.1)*t-0*e,tilt:.16*t,look:null,...e>.12?Ue(n=>({p:[n*.52,-.42,-.05],d:[n*.5,-.6,.2],n:[0,-.2,1],c:.05,k:24})):{}}}},yawn:{d:4,g:i=>{let t=N(.3,1.3,i)*(1-N(2.5,3.3,i)),e=N(.9,1.6,i)*(1-N(2.4,2.8,i));return{fc:i>.4&&i<2.7?"shout":i>=2.7&&i<3.3?"blink":"smile",nod:-.34*t,lean:[-.2*t,.1*_t(i*2.2)*t,0],cr:-.03*t,tilt:.08*t,L:t>.04?{p:[dt(.4,.86,e),dt(-.1,-.06,e),dt(.3,1.02,e)],d:[.5,.1,1],n:[0,-1,0],c:.9,e:[1,.3,-.2],k:12}:null,R:t>.04?i<2?{p:[-.15,-.76,.55],d:[.4,.05,.9],n:[0,1,0],c:.1,e:[-1,.1,-.4],k:16}:{p:[-.86,-.1,.95],d:[-.5,.1,1],n:[0,-1,0],c:.9,e:[-1,.3,-.2],k:12}:null}}},wand:{d:2.8,g:i=>{let t=N(.1,.5,i)*(1-N(2.3,2.7,i)),e=i*7.2,n=N(1.35,1.5,i),s=.26*N(.3,.6,i)*(1-n);return{fc:i<1.35?"sly":"laugh",lean:[.1*n*t,0,-.18*n*t],split:.18*n*t,fwd:"R",L:{p:[.62*t+.36*(1-t),-.2,.05*t-.4*(1-t)],d:[.8,-.2,.4],n:[0,-.3,1],c:.08},R:t>.04?{p:[dt(-.62+s*Wi(e),-.34,n),dt(-.5,-.92,n),dt(.55+s*_t(e),.42,n)],d:[dt(-.1,.1,n),dt(-.5,-1,n),dt(.85,.2,n)],n:[.8,.2,-.2],c:.9,t:.9,k:24}:null}}},foottap:{d:2,loop:1,tap:1,g:(i,t)=>({fc:"sly",still:1,...Ue(te.hip),lean:[-.05,-.04,0],hr:[0,.05,0],tilt:.05,nod:.05,tapR:.42*Math.pow(ur(i,6.283),.6)})},slip:{d:1.2,g:i=>({fc:"shock",lean:[-.5*N(0,.2,i),0,0]})},powder:{d:2,loop:1,g:i=>({fc:"smile",nod:-.1,cr:.02,R:{p:[-.1+.09*_t(i*12.57),-.8,.86+.04*Wi(i*12.57)],d:[.3,.35,.8],n:[.2,1,0],c:.55,k:26},L:{p:[.3,-.64,.44],d:[0,-.1,1],n:[-.2,1,0],c:.55},tilt:.06})},button:{d:2.4,loop:1,g:i=>{let t=i%1.2/1.2,e=i<1.2?.02:-.18,n=_t(i*31)*.012;return{fc:"smile",nod:.42,look:null,...Ue(s=>({p:[s*(.1-.03*N(.2,.6,t))+n*s,-.5,e],d:[-s*.75,.15,.25],n:[0,1,0],c:.5,t:.6,e:[s,.1,-.3],k:20}))}}},hat:{d:2,g:i=>({fc:"smile",nod:.1*N(.4,.7,i),...i<1.5?Ue(t=>({p:[t*.6,-.52,dt(.95,1.16,N(0,.3,i))-.14*N(.45,.7,i)],d:[-t*.35,.15,1],n:[-t,0,0],c:.35,e:[t,.1,0]})):{}})},shrug:{d:2,g:i=>{let t=N(0,.3,i)*(1-N(1.2,1.6,i));return t>.05?{fc:"smile",tilt:.16*t,cr:.03*t,...Ue(e=>({p:[e*.6,-.4,-.02+.08*t],d:[e*.75,-.6,.1],n:[0,-.1,1],c:.08,e:[e*.3,.6,-.8]}))}:{}}},facepalm:{d:2.2,g:i=>({fc:i>.4?"blink":"smile",nod:.25*N(.3,.6,i),lean:[.1*N(.3,.6,i),0,0],L:te.hip(1),R:{p:[-.16,-.74,.86],d:[.4,.12,.9],n:[.1,1,0],c:.1,e:[-1,-.1,-.2],k:18}})},kick:{d:1.44,loop:1,kick:1,g:i=>{let t=i/.36,e=Math.floor(t),n=t-e,s=.94+.045*_t(n*Math.PI),r=_t(i*Math.PI*2/1.44)*.05,a=o=>{let c=o?1:-1,l=(e>>1)%2===(o?0:1),h=e%2,f=l?_t(n*Math.PI):0;return{p:[c*.15,-.1-(h?.72:.3)*f,(h?.86:.4)*f],lift:l?(h?-.15:.5)*f:0}};return{fc:"laugh",hip:[r,0,s],face:0,fl:a(1),fr:a(0),lean:[-.06,0,0],tilt:.05*_t(i*4.36),...Ue(o=>({p:[o*.92,-.02,.26+.02*_t(i*17.4)],d:[o,0,.05],n:[0,-.2,-1],c:.1,e:[0,.6,-.8]}))}}}};function Z1(i,t,e){return i.map((n,s)=>dt(n,t[s],e))}var vl=(i,t,e)=>{if(typeof i=="number"&&typeof t=="number")return dt(i,t,e);if(Array.isArray(i)&&Array.isArray(t))return i.map((n,s)=>vl(n,t[s],e));if(i&&t&&typeof i=="object"&&typeof t=="object"){let n={};for(let s in i)n[s]=vl(i[s],t[s]??i[s],e);return n}return i};function J1(i,t,e=1,n=25,s={}){let r=xe[t],a=new dn({x:0,y:0,yaw:t==="tug"?Math.PI/2:0,h:()=>0,rig:i,seed:e,st:s}),o=r.loop?Math.ceil(2/r.d)*r.d:0,c=r.loop?.36:0,l=[];if(!r.loop&&!r.seat)for(let d=0;d<90;d++)a.step({});if(r.seat&&!r.loop)for(let d=0;d<90;d++)a.step(Ps());let h=Math.round((o+r.d+c)/Ae);for(let d=0;d<h;d++){let _=d*Ae,g=r.g(r.loop?_%r.d:_,a);l.push(JSON.parse(JSON.stringify(a.step(r.seat||r.kick||g.to||g.v?g:{to:[0,0],face:t==="tug"?Math.PI/2:0,...g}))))}let f=Math.round(r.d*n),u=[],m=Math.round(o/Ae),v=Math.round(r.d/Ae),x=(d,_)=>{if(!r.go)return d;let g=JSON.parse(JSON.stringify(d));for(let y of[g.h,g.fl.p,g.fr.p])y[0]-=r.go[0]*_,y[1]-=r.go[1]*_;for(let y of["L","R"])g[y].p[0]-=r.go[0]*_,g[y].p[1]-=r.go[1]*_;return g},p=r.go?l[m].h.slice():[0,0,0];for(let d=0;d<f;d++){let _=d/n,g=m+Math.round(_/Ae),y=x(l[g],_);if(r.loop&&_<.3&&(y=vl(x(l[Math.min(l.length-1,g+v)],_+r.d),y,N(0,.3,_)),y.fc=l[g].fc),r.go){y=JSON.parse(JSON.stringify(y));for(let w of[y.h,y.fl.p,y.fr.p,y.L.p,y.R.p])w[0]-=p[0],w[1]-=p[1]}u.push(y)}return{fps:n,loop:!!r.loop,go:r.go||null,poses:u}}var Cu=Math.hypot,xt=Math.sin,Ze=Math.PI/2,Je=.465/.8,an={p1:yn.p1.z/.8,p2:yn.p2.z/.8,p3:yn.p3.z/.8},fr={p1:0,p2:-3.25,p3:3.25},Do={p1:(-.35-.86)/.8,p2:-.96/.8,p3:-.96/.8},Xi=i=>{let t=xt(i*127.1+311.7)*43758.5453;return t-Math.floor(t)},No=(i,t)=>{let e=Is(i,t);if(e<=Je+.01&&t<.8&&t>-1.15){if(i>-1.9&&i<-1.3)return an.p2;if(i>1.3&&i<1.9)return an.p3}return e},Iu={jamie:9,lewis:8,natalie:7,kirstie:6,kerry:5,graham:4,tsering:3,keith:2,carol:1},yl={lewis:{bounce:1.1,arms:1.1},jamie:{bounce:1.25,arms:1.25,sway:1.2},graham:{bounce:.9,arms:.8,sway:.7},keith:{bounce:.7,arms:.8,sway:.6,lean:-.03},carol:{bounce:.8,arms:.9,sway:.9},natalie:{bounce:1.1,sway:1.35},kirstie:{bounce:1.3,sway:1.3,arms:1.2},kerry:{bounce:1.2,arms:1.2},tsering:{bounce:1,sway:1.15}},Ml=["smile","blink","shout","shock","laugh","sly","talk","hoot"],ke=63;var $1=(i,t,e)=>{let n=s=>{for(let r of s)t[e++]=r};n(i.h),n(i.hr),n(i.sp),n(i.ch),n(i.nk),n(i.hd),n(i.hair);for(let s of["L","R"]){let r=i[s];n(r.p),n(r.e),n(r.d),n(r.n),t[e++]=r.c,t[e++]=r.t??r.c,t[e++]=r.x}for(let s of["fl","fr"]){let r=i[s];n(r.p),t[e++]=r.yaw,t[e++]=r.lift,t[e++]=r.roll}t[e]=Math.max(0,Ml.indexOf(i.fc))},Uo=(i,t,e,n,s)=>{let r=o=>{let c=[];for(let l=0;l<o;l++,t++,n++)c.push(i[t]+(e[n]-i[t])*s);return c},a={h:r(3),hr:r(3),sp:r(3),ch:r(3),nk:r(3),hd:r(3),hair:r(2)};for(let o of["L","R"]){let c=a[o]={p:r(3),e:r(3),d:r(3),n:r(3)};[c.c,c.t,c.x]=r(3)}for(let o of["fl","fr"]){let c=a[o]={p:r(3)};[c.yaw,c.lift,c.roll]=r(3)}return a.fc=Ml[i[t]],a},Ou=(i,t)=>({p:[t*(.82+.05*xt(i*9)),-.26,.98+.07*xt(i*9+t)],d:[t*.25,-.1,1],n:[0,-1,0],c:.05,e:[t,.2,-.2],k:13}),_l=(i,t)=>({p:[t*(.84+.1*xt(i*8.5)),-.36,.74],d:[t*(.05+.55*xt(i*8.5-.7)),-.1,1],n:[0,-1,0],c:.03,e:[t,.25,-.6],k:14}),Ls=(i,t,e=0)=>{let n=i*15+(t>0?0:2.4)+e;return{p:[t*(1+.06*Math.cos(n)),-.1-.46*Math.cos(n),.24+.66*xt(n)],c:.02,k:26,e:[t,.3,-.2]}},le=i=>({L:i(1),R:i(-1)}),Pu=i=>le(t=>({p:[t*.56,-.36+.05*xt(i*20),1.02+.06*xt(i*24+t)],d:[-t*.5,.2,.9],n:[-t,0,-.5],c:.15,e:[t,-.1,.2],k:18})),si=(i,t={})=>({...le(e=>Ou(i,e)),cr:.1*Math.abs(xt(i*9)),fc:"laugh",...t}),ri=i=>xt(i*37)*.6+xt(i*53+1)*.4,bi=(i,t,e)=>Ce(i,t,e).toArray(),Qe=(i,t,e)=>{if(e<=0)return i;if(e>=1)return t;let n=i.q[0]*t.q[0]+i.q[1]*t.q[1]+i.q[2]*t.q[2]+i.q[3]*t.q[3],s=n<0?-1:1,r=i.q.map((o,c)=>dt(o,t.q[c]*s,e)),a=Math.hypot(...r);return{p:i.p.map((o,c)=>dt(o,t.p[c],e)),q:r.map(o=>o/a)}},on={jump:(i,t={})=>e=>{let n=e.p.h.slice(),s=e.F.L.p.slice(),r=e.F.R.p.slice(),a=t.face??e.yaw,o=[xt(a),-Math.cos(a)],c=[Math.cos(a),xt(a)],l=t.w??.24,h=t.fl??.46,f=t.l??.34,u=l,m=l+h,v=m+f,x=i[2],p=Math.max(n[2],x+1)+(t.h??.45),d=Ie([[0,n],[u*.75,[n[0],n[1],n[2]-(t.sq??.24)]],[u+h*.42,[dt(n[0],i[0],.45),dt(n[1],i[1],.45),p]],[m,[i[0],i[1],x+.94]],[m+.12,[i[0]+o[0]*.04,i[1]+o[1]*.04,x+.66]],[v,[i[0],i[1],x+1]]]),_=(w,M)=>{let A=[i[0]+c[0]*.18*M+o[0]*.1,i[1]+c[1]*.18*M+o[1]*.1,x];return Ie([[0,w],[u,w],[u+h*.4,[dt(w[0],A[0],.42),dt(w[1],A[1],.42),p-.62-.06*M]],[m,A],[v,A]])},g=_(s,1),y=_(r,-1);return{d:v,g:w=>{let M=N(u-.04,u+.08,w)*(1-N(m-.06,m+.02,w)),A=t.hands&&t.hands(w);return{hip:d(w),fl:{p:g(w),lift:.55*M},fr:{p:y(w),lift:.45*M},face:a,turn:16,lean:[.45*N(0,u,w)*(1-N(u,u+.15,w))+.38*N(m-.05,m+.1,w)*(1-N(m+.12,v,w))-.05,0,0],fc:t.fc||"shout",look:t.look||null,...A||le(E=>M>.2?{p:[E*.75,-.15,.45+.12*xt(w*20+E)],c:.03,k:20}:{p:[E*.5,w<u?.4:-.35,-.25],c:.2,k:20})}}}},sit:(i,t,e,n={})=>(s,r)=>{let a=s.p.h.slice(),o=s.F.L.p.slice(),c=s.F.R.p.slice(),l=[xt(t),-Math.cos(t)],h=[Math.cos(t),xt(t)],f=i[2],u=Ie([[0,a],[.22,[dt(a[0],i[0],.5),dt(a[1],i[1],.5),Math.max(a[2]+.35,f+1.2)]],[.5,[i[0],i[1],f+.2]],[.62,[i[0]-l[0]*.05,i[1]-l[1]*.05,f+.34]],[.76,[i[0],i[1],f+.19]],[.95,[i[0],i[1],f+.2]]]),m=(p,d)=>Ie([[0,p],[.22,[dt(p[0],i[0]+l[0]*.7,.6),dt(p[1],i[1]+l[1]*.7,.6),f+1]],[.5,[i[0]+l[0]*.8+h[0]*.26*d,i[1]+l[1]*.8+h[1]*.26*d,f+.62]],[.72,[i[0]+l[0]*.92+h[0]*.3*d,i[1]+l[1]*.92+h[1]*.3*d,f+.1]],[.95,[i[0]+l[0]*.9+h[0]*.3*d,i[1]+l[1]*.9+h[1]*.3*d,f+.09]]]),v=m(o,1),x=m(c,-1);return{end:()=>r.t>=e-1e-6,g:p=>{let d=N(.8,1.1,p);return{hip:u(Math.min(p,.95)),fl:{p:v(Math.min(p,.95)),lift:-.75*N(.4,.7,p)},fr:{p:x(Math.min(p,.95)),lift:-.75*N(.4,.7,p)},hr:[-.18,0,0],face:t,turn:18,lean:[.15+.35*Math.exp(-Math.max(0,p-.5)*5)*xt(p*14),.16*xt(p*4.2)*d,.1*xt(p*3.1)*d],tilt:.22*xt(p*4.2+1)*d,fc:p<.6?"shock":n.fc?n.fc(p):p<1.5?"blink":"shock",look:n.look?n.look(p):null,...le(_=>p<.45?Ls(p,_):{w:1,p:[i[0]-l[0]*.22+h[0]*.42*_,i[1]-l[1]*.22+h[1]*.42*_,f+.04],d:[-l[0]*.4+h[0]*_*.4,-l[1]*.4+h[1]*_*.4,-.6],n:[0,0,-1],c:.1,k:18,e:[_*.8,.7,-.2]})}}}},rise:(i={})=>t=>{let e=t.p.h.slice(),n=t.F.L.p.slice(),s=t.F.R.p.slice(),r=[(n[0]+s[0])/2,(n[1]+s[1])/2],a=t.yaw,o=[xt(a),-Math.cos(a)],c=i.z??Je,l=[dt(e[0],r[0],.45),dt(e[1],r[1],.45)],h=Ie([[0,e],[.28,[dt(e[0],l[0],.6),dt(e[1],l[1],.6),c+.5]],[.65,[l[0],l[1],c+1]]]),f=(v,x)=>{let p=[l[0]+Math.cos(a)*.18*x+o[0]*.1,l[1]+xt(a)*.18*x+o[1]*.1,c];return Ie([[0,v],[x>0?.22:.34,[dt(v[0],p[0],x>0?1:.7),dt(v[1],p[1],x>0?1:.7),c+(x>0?0:.12)]],[.5,p]])},u=f(n,1),m=f(s,-1);return{d:.65,g:v=>({hip:h(v),fl:{p:u(Math.min(v,.5)),lift:0},fr:{p:m(Math.min(v,.5)),lift:0},face:a,lean:[.7*xt(Math.PI*ae(v/.6)),0,0],fc:"talk"})}},tumble:(i,t)=>(e,n)=>{let s=-i*Ze,r=i*5.72,a=-.36,o=(i<0?1.64:1.57)+.17,c=e.p.h.slice(),l=e.F.L.p.slice(),h=e.F.R.p.slice(),f=-i,u=Ie([[0,c],[.14,[c[0]-f*.42,-.4,c[2]+.02]],[.42,[r,a,o-.05]],[.56,[r-f*.02,a,o+.16]],[.7,[r,a,o-.02]],[.84,[r,a,o+.02]],[1,[r,a,o]]]),m=(p,d,_)=>Ie([[0,p],[.12+_,[p[0]+f*.05,a+d*.2,p[2]+.25]],[.36+_,[r+f*.72,a+d*.26,o+.62]],[.55+_,[r+f*.8,a+d*.28,o+.25]],[.8+_,[r+f*.66,a+d*.2,o-.42]],[1+_,[r+f*.54,a+d*.19,o-.52]],[1.2+_,[r+f*.6,a+d*.19,o-.5]]]),v=m(l,f,0),x=m(h,-f,.05);return{end:()=>n.t>=t-1e-6,g(p){let d=p<1?[r+f*3,a,o+2.6]:p<1.9?[r+f*1.5,-9,3.4]:[f*-.4,-.5,5.6],_=xt(p*3.2)*.05*N(1.2,1.6,p),g=v(Math.min(p,1.25)),y=x(Math.min(p,1.25));g[0]+=_,y[0]-=_;let w=.25-.6*N(.2,.4,p)*(1-N(.6,.8,p));return{hip:u(Math.min(p,1)),fl:{p:g,lift:w},fr:{p:y,lift:w},hr:[-.25*N(0,.3,p)*(1-N(.5,.9,p)),0,0],face:dt(s,f*.95,N(1,1.5,p)),turn:7,lean:[p<.42?-.35:.42*Math.exp(-(p-.42)*5)*Math.cos((p-.42)*13)+.08,p>.5?.1*xt((p-.5)*4.2)*Math.exp(-(p-.5)*.9):0,0],...le(M=>p<.42?{p:[M*.7,-.35,.55+.25*xt(p*22+M)],c:.02,k:24,e:[M,.3,-.2]}:{w:1,p:[r-f*.1,a+f*M*.42,o+.02],d:[-f*.2,f*M*.35,-1],n:[-f*.2,-f*M*.2,-.8],c:.2,k:20,e:[M*.8,.7,-.2]}),look:d,fc:p<.42?"shock":p<1?"blink":p<2.1?"shock":"talk"}}}},throw_:(i,t)=>(e,n)=>({d:1.15,g:s=>{let r=e.x0,a=e.y0,o=No(r,a),c=N(0,.28,s)*(1-N(.34,.56,s)),l=N(.36,.58,s)*(1-N(.62,.72,s)),h=N(.63,.76,s)*(1-N(.95,1.12,s)),f=typeof i=="function"?i():i;return{to:[r,a],face:t??Math.atan2(f[0]-r,-(f[1]-a)),turn:12,cr:.5*c+.12*l,split:.26*N(.3,.55,s)*(1-N(1,1.15,s)),fwd:"L",lean:[.4*c-.28*l+.22*h,0,-.55*l+.6*h],look:s>.3?f:null,fc:s<.4?"sly":"shout",R:s<.34?{p:[-.3,-.6,-.5],d:[.1,-.5,-.8],n:[.6,0,.2],c:.5,k:20}:s<.62?{p:[-.62,.34,.78],d:[-.1,.5,.8],n:[.3,-.8,.4],c:.55,k:24,e:[-1,.2,.1]}:s<1?{p:[-.02,-.92,.3+.5*(1-N(.66,.8,s))],d:[.15,-.9,-.2],n:[.2,.1,-1],c:s<.74?.5:.05,k:34,e:[-.8,0,.2]}:null,L:s>.36&&s<.95?{p:[.42,-.72,.42-.6*h],d:[.2,-1,.2],c:.1,k:18}:null}}})},Lu=[.22,.19,.13,.07],Du=[.4,.22,.08,0],Uu=(i,t,e)=>i.map((n,s)=>{let r=new Float32Array(t);for(let a=-3;a<=3;a++){let o=i[Math.max(0,Math.min(i.length-1,s+a))],c=e[Math.abs(a)];for(let l=0;l<t;l++)r[l]+=o[l]*c}return r}),Nu=(i,t,e)=>{let n=Math.min(i.length-1,Math.floor(t/e)),s=i[n],r=i[Math.min(i.length-1,n+1)],a=(t-n*e)/e;return s.map((o,c)=>o+(r[c]-o)*a)},K1=[[0,-.78,-.24],[0,-.6,-.55],[0,-.64,.22],[.46,-.28,-.2],[-.46,-.28,-.2],[.44,-.22,.34],[-.44,-.22,.34]],Q1={kirstie:[[.62,.2,.52],[-.62,.2,.52]],keith:[[.5,-.05,.38],[-.5,-.05,.38]]},j1={kirstie:1.02,keith:.76},Fu={keith:{z:[.93,1.05,1.15,1.25,1.35,1.45,1.55,1.65,1.74],a:[.551,.568,.526,.54,.543,.527,.51,.502,.466],f:[.4,.444,.522,.563,.567,.597,.606,.504,.431],b:[.372,.372,.349,.341,.324,.312,.302,.307,.286],o:[0,0,1.3]}},tv={keith:.21},dr=i=>tv[i]||0,ev=(i,t,e)=>{let n=t.z;if(n<i.z[0]||n>i.z[8])return null;let s=0;for(;s<7&&n>i.z[s+1];)s++;let r=(n-i.z[s])/(i.z[s+1]-i.z[s]),a=f=>f[s]+(f[s+1]-f[s])*r,o=a(i.a)+e,c=a(t.y<0?i.f:i.b)+e,l=Math.hypot(t.x/o,t.y/c);return l>=1?null:(l>.05?new B(t.x/o/o,t.y/c/c,0):new B(t.x<0?-1:1,-.3,0)).normalize().multiplyScalar(Math.min((1-l)*Math.min(o,c),.5))},nv=[["head","head",1.22],["head","chest",1.02],["chest","head",1.02],["chest","chest",.98]],iv=i=>new B(0,-.14*i.k,.6*i.k).applyQuaternion(i.q.head).add(i.o.head),wi=class i{constructor(t,e){if(this.rig=t,e.bare)return;let n=this.T=e.T,s=l=>/^(carol|keith)$/.test(l),[r,a,o]=e.top;this.k={W:r,A:a,C:o},this.vip={W:s(r),A:!!a&&s(a),C:!!o&&s(o)},this.t0=o?n.Fn-.2:n.N-.2,this.t=this.t0,this.P={},this.cr=null,this.crown=[],this.balls=[],this.cues=[],this.puffs=[],this.words=[],this.dz=[],this.splats=[];let c=this.vip;this.mode=a?c.W?o?c.A||c.C?"cheek":"sides":c.A?"kind":"cheek":"scrap":"solo",this.E=this.mode==="scrap"&&o&&!c.C?1.6:0,this.L=i.len(this.mode,!!o,c)+this.E,n.KE=n.K+this.L,n.I=n.KE+.8,this.t1=n.I+8,this.cloud={on:0,off:0,x:-.6,y:-2.4,z:Je+1},this.roles(e.rest||[])}static len(t,e,n){return t==="solo"?0:t==="kind"?7:t==="cheek"?15.5:t==="sides"?17.5:e?22.5:17}cue(t,e,n,s){this.cues.push([t,e,n,s])}add(t,e,n,s,r,a,o){let c=new dn({x:n,y:s,yaw:r,h:No,rig:this.rig.of(e),seed:Object.keys(this.P).length*1.7+1,st:yl[e]||{}});return c.hi=e==="graham"?.14:0,this.P[t]={a:c,k:e,list:o,i:-1,s0:0,m:null,on:a,F:new Float32Array(Math.ceil((this.t1-a)/Ae+2)*ke),n:0},c}roles(t){let e=this.T,n=this.vip,s=this,r=(_,g)=>({end:()=>s.t>=_-1e-6,g:typeof g=="function"?(y,w)=>g(s.t,y,w):()=>g}),a=(_,g,y={})=>({end:w=>Cu(w.pos.x[0]-_[0],w.pos.x[1]-_[1])<(y.near??.12),g:()=>({to:_,spd:g,...y})}),o=e.K,c=_=>!!this.P[_],l=_=>this.P[_]&&this.P[_].a,h=_=>()=>l(_)?l(_).w.head:[0,-.4,5],f=this.mode,u=!!this.k.C,m=(_,g={})=>[a([fr[_]+(g.dx||0),Do[_]-.54],g.spd||2.3,{near:.14,stop:4.5}),{d:.1,g:()=>({to:[fr[_]+(g.dx||0),Do[_]-.54],face:Math.PI,look:[fr[_],Do[_],an[_]]})},ni.climb({B:[fr[_]+(g.dx||0),Do[_]],dir:Math.PI,twist:g.tw??.55,z0:Je,H:an[_]-Je,hang:g.hang,k:g.k})],v=_=>[fr[_],_==="p1"?-.45:-.35],x=(_,g=()=>({}))=>(y,w,M)=>({to:v(_),spd:1.6,face:0,...g(y,w,M)});if(u){let _=4.637499999999999,g=.42/.8,y=e.Fn;this.add("C",this.k.C,_+3.1,g+.25,-Ze,y-.2,[a([_+.52,g],2.5,{near:.14,stop:4.5}),ni.climb({B:[_,g],dir:-Ze,z0:Je,H:an.p3-Je,hang:.3,k:.9}),r(e.G-1.2,(w,M)=>({to:v("p3"),spd:1.6,face:0,...M>.45?si(w):{fc:"laugh"}})),r(e.N+.25,w=>({to:v("p3"),face:0,fc:"smile",look:w>e.G?[-1,-6,5]:null,L:w<e.G+6?te.hip(1):null})),r(e.N+6.3,w=>({to:v("p3"),face:-.45,look:h("W")(),fc:w<e.N+1?"shock":"smile",...w>e.N+1.1?xe.clap.g(w):{}})),r(o-.5,w=>({to:v("p3"),face:w>e.N+8?-.25:-.4,look:w>e.N+8.2&&l("A")?h("A")():h("W")(),fc:"smile",L:te.hip(1)})),...this.third(r,a,m,v,x,h)]),this.cue(y+.1,"ck-hop",.4),this.cue(y+1.5,"ck-strain",.45,{d:1.1,fo:.2}),this.cue(y+3.5,"rvs-ok-d",.3)}{let _=e.N;this.add("W",this.k.W,-7.4,-3.6,1.2,_-.1,[a([-5.2,-3.3],n.W?2.6:4.2,{near:.6,...le(g=>null)}),...m("p2",{dx:.35,spd:n.W?2.6:3.9,hang:n.W?.12:.25,k:n.W?.95:.78,tw:-.5}),{end:g=>Cu(g.pos.x[0],g.pos.x[1]+.45)<.12,g:()=>({to:[0,-.45],spd:2.3,high:1.5,fc:"laugh"})},r(e.N+7.2,(g,y)=>({to:v("p1"),face:0,...g<e.CR-.55?si(g):g<e.CR+.25?{fc:g<e.CR?"smile":"shock",look:g<e.CR-.05?[0,-1.2,8.6]:null,...le(w=>({p:[w*.55,-.35,.35],d:[w*.5,-.4,.6],n:[0,-.3,1],c:.05}))}:si(g)})),r(o,g=>({to:v("p1"),face:0,...g<e.N+8.4||g>o-1.4?{R:_l(g,-1),fc:"smile"}:g<o-2.6&&l("A")?{look:h("A")(),face:-.4,fc:"smile"}:{fc:"laugh"}})),...this.win(r,a,m,v,x,h)]),this.cue(_+1.75,"ck-hop",.4),this.cue(_+2,"ck-strain",.4,{d:.9,fo:.2}),this.cue(e.CR-1.05,"rvf-drop",.6),this.cue(e.CR,"gold",.6)}if(this.k.A){let _=e.N+1.5,g=()=>l("W"),y=()=>g().pos.x[0]>-2.3&&g().pos.x[1]>-.8;this.add("A",this.k.A,-7.6,-3.5,1.2,_,[a([-4.3,-2.9],n.A?3:3.6,{near:.5}),{end:y,g:()=>({to:[-3.75,-2.15],spd:2.2,look:h("W")(),fc:"smile"})},...m("p2",{dx:.1,spd:n.A?2.8:3.4,hang:.08,k:n.A?.8:.74,tw:-.9}),r(e.CR+.5,(w,M)=>({to:v("p2"),spd:1.8,face:M<.9?0:-Ze*.4,look:M<.9?null:h("W")(),fc:M<.9?"smile":"sly"})),r(o-.4,(w,M)=>({to:v("p2"),spd:1.8,face:0,...w<o-.9?si(w):{fc:"laugh"}})),...this.second(r,a,m,v,x,h)]),this.cue(_+2.6,"ck-strain",.4,{d:.9,fo:.2})}{let _=[...t].sort((M,A)=>Iu[A]-Iu[M]),g=Math.ceil(_.length/2),y=[],w=[];_.forEach((M,A)=>(A%2&&w.length<_.length-g||y.length>=g?w:y).push(M)),t=[...y,...w]}let p=t.length,d=Math.ceil(p/2);this.rest=t.map((_,g)=>{let y=g<d,w=y?g:g-d,M=y?d:p-d,A=y?-1:1,E=M-1-w,T=A*(3.6+E*1.27),b=-6.2+E*.85,S="R"+g,C=e.N+5.2+w*.35;return{k:_,id:S,s:A,x:T,y:b,on:C,i:g,j:w,g:E===2||M===2&&E===1?[A*4.55,-1.75]:E>2?[A*(4.55+(E-2)*1.3),-1.4]:[A*(.82+E*1.63),-3.55-.25*(g%2)]}}),this.throws();for(let _ of this.rest){let g=this.balls.filter(C=>C.by===_.id).sort((C,L)=>C.t-L.t),y=[a([_.x,_.y],2.7+.3*Xi(_.i),{near:.15,fc:"laugh"})],w=-_.s*(.95+.2*Xi(_.i+3)),M=()=>({to:[_.x,_.y],spd:1.5,face:w}),A=["clap","cheer","clap","laugh"],E=(C,L,F)=>{let k=C+_.i*.37,D=Math.floor(k/2.6)+_.i,G=C>o+.8&&C<e.KE-3;return{...C>e.KE-1.6?xe[["cheer","clap"][D%2]].g(k):G?D%3===0?xe.laugh.g(k):D%3===1?{fc:"shock",cr:.04}:{fc:"laugh",R:{p:[-.45,-.8,.35],d:[-.2,-1,.1],n:[0,0,-1],c:.9,ix:1}}:xe[A[D%4]].g(k),...M(),face:C>e.KE-1?w*.35:w,look:C>e.KE-1?null:this.act()}};for(let C of g)y.push(r(C.t-.74,E)),y.push(on.throw_(()=>this.tgt(C)));let T=_.g,b=(C,L,F)=>({...E(C,L,F),to:T,spd:1.5,face:-T[0]*.05,look:null});y.push(r(e.KE+.1+.12*_.j,E),a(T,2.3+.3*Xi(_.i),{near:.14,fc:"laugh",stop:5}),r(1e9,b));let S=this.add(_.id,_.k,_.s*8.6,_.y-.2,-_.s*Ze,_.on,y);S.x0=_.x,S.y0=_.y}}act(){let t=this.cr;return t?t.p:[0,-.4,5]}tgt(t){let e=t.at;if(e==="cloud")return[this.cloud.x+(Xi(t.i)-.5)*1.2,this.cloud.y,this.cloud.z+(Xi(t.i+.5)-.4)*1.1];let n=this.P[e];return n?n.a.w[t.i%2&&!t.hd?"chest":"head"]:[0,-2,2]}throws(){let t=this.rest.length,e=this.T.K,n=this.vip,s=this.mode,r=["A","C"].filter(c=>this.k[c]&&!n[c]);if(!t||s==="solo"||s==="kind")return;let a=0,o=(c,l,h={})=>{let f={};for(let u=0;u<t;u++){let m=this.rest[(a*2+u)%t];if(this.balls.filter(x=>x.by===m.id).every(x=>Math.abs(x.t-c)>1.5)&&c-1>m.on+2){this.balls.push({t:c,d:.62,at:l,by:m.id,i:a++,...h});return}}};if(s==="scrap"){if(!this.k.C)if(n.A)for(let l of[9.4,10])o(e+l,"W");else for(let l of[9.6,10.2,10.9,11.5])o(e+l,"A");else{if(!n.C)for(let l of[11,11.9,12.7,13.3])o(e+l,"C",{hd:l<12.9&&l>11.5?1:0});if(this.nC>=2||this.pair())for(let l=12.45+this.E;l<14+this.E;l+=.24)o(e+l,"cloud")}o(e+this.L-3,"W",{hd:1,last:1})}else if(s==="sides"){for(let c of[9.4,10,10.7,11.4])o(e+c,"A");for(let c of[9.7,10.3,11,11.7])o(e+c,"C")}else for(let c of[8,8.5,9.6,10.2,10.9])o(e+c,r[0],{hd:1})}pair(){return["W","A","C"].filter(t=>this.k[t]&&!this.vip[t]).length>=2}tugOf(t){return this.pull(Math.max(this.TT.on,Math.min(t,this.TT.slip)))}grip(t,e,n=1){let s=this.cr;if(!s)return null;let r=t,a=r*e*.33;return{w:1,k:60,b:n,p:[s.p[0]-r*.26,s.p[1]+a,s.p[2]+.02],d:[r,-e*r*.1,.12],n:[r*.25,-r*e,0],c:.62,t:.5,e:[e*.75,.35,-.55]}}over(t,e,n=1){let s=this.cr,r=t.yaw;return s.p[2]>t.w.chest[2]+1.15*t.rig.k||Math.hypot(s.p[0]-t.pos.x[0],s.p[1]-t.pos.x[1])>1.5?Math.hypot(...t.pos.v)>1.2?null:Ou(this.t,e):{w:1,k:60,b:n,p:[s.p[0]+e*.4*Math.cos(r),s.p[1]+e*.4*xt(r),s.p[2]],d:[-e*.1,-.1,1],n:[-e*Math.cos(r),-e*xt(r),.2],c:.6,e:[e,.2,-.3]}}strain(t){return N(this.TT.on+.2,this.TT.on+.7,t)*(1-N(this.TT.slip-.1,this.TT.slip,t))}times(){if(this.TT)return this.TT;let t=this.T.K,e=[[".",0],["bow",0],["grab",1.25],["lift",1.55],["feel",2.25],["see",2.85],["on",3.3],["slip",7.05],["edge",7.85],["fall",8.3]],n=this.TT={};for(let[r,a]of e)n[r]=t+a;let s=n.on;return this.pull=Ie([[s,.45],[s+.35,.65],[s+.75,.1],[s+1.15,1],[s+1.55,.75],[s+2,-1],[s+2.45,-.6],[s+2.8,.35],[s+3.1,.1],[s+3.45,.6],[n.slip,-1.25]]),n.pluck=t+8.75,n.boom=t+12.45+this.E,n.pop=t+14.25+this.E,n.back=t+15.05+this.E,n}pinch(t,e,n,s){let r=this.TT,a=this.cr,o=e-r.bow-.35,c=N(.15,.75,o)*.72+.28*N(r.grab-.16,r.grab,e);s.look=a.p,s.fc="sly";for(let[l,h]of[["L",1],["R",-1]]){let f=[a.p[0]-.22+h*.12,a.p[1]+h*.34,a.p[2]+.02],u=[n[0]+h*.22,n[1]+h*.22,a.p[2]-.15];s[l]={w:1,k:e>r.grab?60:20,b:N(r.grab,r.grab+.1,e)*.9+.1,p:f.map((m,v)=>dt(u[v],m,c)),d:[1,-.35,-.1],n:[h*.3,-h,0],c:e>r.grab-.03?.62:.12+.15*xt(e*16+h),e:[h*.8,.3,-.4]}}return s}second(t,e,n,s,r,a){let o=this.times(),c=this.T,l=c.K,h=this.vip,f=this.mode,u=this,m=!this.k.C,v=t(1e9,g=>({to:s("p2"),spd:1.6,face:0,...g>c.KE-2.4?si(g):{fc:"laugh",look:a("W")()}}));if(f==="kind")return[t(l+1.2,g=>({to:[-2.2,-.8],face:.9,look:u.cr.p,fc:"smile"})),t(l+3.8,(g,y)=>({to:[-2.12,-.8],face:.95,lean:[.35,.25,0],look:u.cr.p,fc:"smile",R:null,L:{w:1,k:18,p:[u.cr.p[0]-.3,u.cr.p[1]-.05,u.cr.p[2]-.02+.05*xt(y*9)],d:[1,0,.2],n:[.6,0,-.4],c:.3}})),v];if(!!(f==="cheek"&&h.A))return[t(l+c.L_||1e9,(g,y)=>({to:s("p2"),face:.55,look:u.cr.p,fc:g>l+3?"laugh":"smile",...g>l+3?xe.armsfolded.g(g):{L:te.hip(1)},...g>c.KE-2.4?si(g):{},...g>c.KE-2.4?{face:0,look:null}:{}}))];if(f!=="scrap")return this.cheeky("A",-1,t,e,n,v);let p=t(o.slip,g=>{let y={spd:1.9,face:0,to:[-3.1,-.45],look:null};if(g<o.bow+.35)return y.look=u.cr.p,y;if(g<o.lift){y.to=[-2.32,-.95],y.spd=1.5,y.face=.85;let E=g-o.bow-.35;return y.lean=[.3*N(.25,.85,E),.12*N(.25,.85,E),0],this.pinch(d("A"),g,[-1.9,-1.35],y)}let w=d("A");if(g<o.on){y.to=[-2.75,-.5],y.spd=1.6,y.face=g<o.see+.1?.15:Ze,y.fc=g<o.see+.15?"laugh":"shock",y.look=g<o.see?[-2.7,-3,6.4]:[-.6,-.4,5],y.lean=[-.1,0,0];for(let[E,T]of[["L",1],["R",-1]])y[E]=g<o.see+.2?this.over(w,T):this.grip(1,T,N(o.see+.17,o.on-.05,g)*.8+.2);return y}let M=this.tugOf(g),A=this.strain(g);return y.face=Ze,y.to=[-2.75-.5*M,-.42],y.spd=2.6,y.acc=14,y.look=[-.7,-.42,4.9],y.cr=.26+.12*Math.max(0,M),y.wide=1.35,y.split=.26,y.brace=.16*M,y.lean=[(M<0?-.32:-.62)*M-.24,.05*ri(g)*A,.22*xt(g*5)*A],y.fc=M>.5?"shout":M<-.4?"shock":"sly",y.L=this.grip(1,1),y.R=this.grip(1,-1),y.tilt=.1*ri(g*.6)*A,y}),d=g=>this.P[g].a;if(this.cue(o.grab-.05,"whoosh",.5),this.cue(o.lift+.05,"rvs-gold",.4),this.cue(o.feel+.1,"ck-hit",.4),this.cue(o.see+.15,"whoosh",.45),this.cue(o.on,"nw-hit",.4),this.cue(o.on+.05,"ck-strain",.55,{d:1.6,fo:.2}),this.cue(o.on+1,"whoosh",.3),this.cue(o.on+1.8,"whoosh",.4),this.cue(o.on+1.75,"ck-strain",.55,{d:1.9,fo:.15}),this.cue(o.slip-.05,"whoosh",.7),h.A)return[p,t(o.slip+.9,(g,y)=>({to:[-2.9,-.42],face:Ze,fc:"laugh",look:[1,-.4,4.8],...le(w=>({p:[w*.62,-.38,.25],d:[w*.6,-.5,.6],n:[0,-.2,1],c:.04,k:24}))})),t(c.KE-2.4,g=>({to:s("p2"),face:.5,look:this.act(),fc:"laugh",...g<o.pluck+1?le(y=>({p:[y*(.05+.1*Math.abs(xt(g*12))),-.55,-.02],d:[0,-.7,.7],n:[-y,0,0],c:.1,k:30})):xe.armsfolded.g(g)})),v];let _=t(o.fall,(g,y)=>{let w=N(o.edge-.1,o.edge+.05,g);return{face:Ze,v:[g<o.edge-.12?-2.55:g<o.edge+.2?.15:-.5,0],acc:16,tempo:.66,...le(M=>Ls(y,M)),lean:[dt(-.42,.3*xt((g-o.edge)*13),w)-.7*N(o.fall-.18,o.fall,g),.12*xt(y*11),0],cr:.12,fc:"shock",look:g<o.edge?[0,-.4,4.4]:[-6.2,-4.5,1.6],high:1.5}});return this.cue(o.slip,"ck-hop",.45),this.cue(o.fall,"ck-fly",.5),this.cue(o.fall+.42,"bang",.45),this.cue(o.fall+.44,"rvf-drop2",.8),this.dz.push(["A",o.fall+.9,2.2]),m||!this.nF()?[p,_,on.tumble(-1,l+11.3),on.jump([-4,-2.5,Je],{face:.4,h:.3}),...n("p2",{dx:-.1,hang:.55}),v]:[p,_,on.tumble(-1,l+10.7+this.E),on.jump([-4.2,-2.7,Je],{face:.9,h:.3}),...this.heap("A",-1,t),...n("p2",{dx:-.1,hang:.45,spd:2.6}),v]}nF(){return!!this.k.C&&this.pair()&&!(this.vip.C&&this.vip.A)}heap(t,e,n){let s=this.TT,r=this.cloud;return[n(s.pop,(a,o,c)=>{let l=a>s.boom+.2,h=a*9+e*2,f=l?N(s.pop-.5,s.pop-.05,a):1;return{to:[r.x+(l?e*dt(.42,1,f):t==="W"?.95:e)+(l?.35*xt(h)*(1-f):0),r.y+(l?.25*Math.cos(h*1.3):0)],spd:l?3.4:4.4,acc:12,face:l?a*7*e:null,turn:l?20:9,fc:l?Math.floor(a*3+e)%2?"shout":"shock":"shout",lean:l?[.4*xt(h*1.1),.5*xt(h*.9+1),.4*xt(h)]:[.2,0,0],cr:l?.25+.2*xt(h):0,...le(l?u=>Ls(a+e,u):u=>({p:[u*.35,-.85,.45],d:[0,-1,.2],c:.1,k:18}))}}),on.sit([r.x+e*2.05,r.y-.75,Je],e*-.35,this.T.K+this.E+16+(e>0?.25:0),{look:a=>a>1.2?[r.x,r.y,3.6]:null}),on.rise()]}third(t,e,n,s,r,a){let o=this.times(),c=this.T,l=c.K,h=this.vip,f=this.mode,u=this,m=()=>this.P.C.a,v=t(1e9,M=>({to:s("p3"),spd:1.6,face:0,...M>c.KE-2.4?si(M):{fc:"laugh",look:a("W")()}})),x=t(l+5.5,M=>({to:s("p3"),face:-.6,look:u.act(),fc:M<l+1.6?"smile":M<l+3.2?"laugh":"sly",...M>l+1.6&&M<l+3.2?xe.laugh.g(M):M>l+3.2?xe.idle3.g(M):{}}));if(f==="cheek"&&h.C||f==="kind")return[t(1e9,M=>({to:s("p3"),face:M>c.KE-2.4?0:-.55,fc:M>l+3?"laugh":"smile",...M>c.KE-2.4?si(M):{look:u.act(),...M>l+3?xe.armsfolded.g(M):{L:te.hip(1)}}}))];if(f!=="scrap")return this.cheeky("C",1,t,e,n,v);let p=[e([1.98,-.12],2,{near:.13,look:[0,-.4,5]}),ni.climb({B:[1.39,-.12],dir:-Ze,z0:an.p3,H:an.p1-an.p3,hang:.05,k:.8,ln:.25})],d=t(o.pluck-.42,M=>({to:[1.15,-.2],face:-Ze+.35,look:u.cr.p,fc:"sly",cr:.1,...le(A=>({p:[A*.22,-.55,.3+.05*xt(M*14+A)],d:[0,-.4,.9],n:[-A,0,0],c:.35}))})),_=t(o.pluck+1,(M,A,E)=>{let T=N(o.pluck-.4,o.pluck,M);return{to:M<o.pluck?[1.1,-.25]:[1.16,-.35],face:M<o.pluck?-Ze:-.2,look:u.cr.p,fc:M<o.pluck+.1?"sly":"laugh",cr:M<o.pluck?-.12:.03,lean:[.12*(1-N(o.pluck,o.pluck+.2,M)),0,0],...le(b=>M<o.pluck?{w:1,k:60,b:.1+.9*N(o.pluck-.12,o.pluck,M),p:[u.cr.p[0]+.28,u.cr.p[1]+b*-.32,u.cr.p[2]+.02],d:[-1,0,.3],n:[0,b,0],c:.5,e:[b*.9,.1,-.2]}:this.over(E,b))}});this.cue(l+6.2,"ck-strain",.3,{d:.7,fo:.2}),this.cue(o.pluck-.05,"whoosh",.5),this.cue(o.pluck+.02,"rvs-gold",.45);let g=M=>le(A=>this.over(M,A));if(h.C)return[x,...p,d,_,t(l+18.75,(M,A,E)=>({to:M<o.back?[1.15,-.35]:[1.12,-.3],face:M<o.back?-.25:-1,look:M<o.back?[-.3,-3,1.6]:w("W").w.head,fc:M<o.boom+.6?"laugh":"smile",tilt:.12*xt(M*2.1)*(M<o.back?1:0),...M<l+18.2?{R:null,L:{w:1,k:60,b:1,p:[u.cr.p[0]+.2,u.cr.p[1]-.2,u.cr.p[2]-.02],d:[-.4,.5,.6],n:[-.5,.5,.2],c:.7,e:[.9,.3,-.4]}}:le(T=>this.over(E,T))})),t(l+19.4,M=>({to:[1.1,-.3],face:-.9,look:w("W").w.head,fc:"smile",R:{w:1,k:16,p:[w("W").w.chest[0]+.42,w("W").w.chest[1]-.05,w("W").w.chest[2]+.24+.12*Math.abs(xt(M*11))],d:[-1,0,-.2],n:[-.3,0,-1],c:.15}})),{end:M=>M.pos.x[0]>3,g:()=>({to:s("p3"),spd:2,fc:"smile"})},v];let y=this.cloud;return this.cue(l+9.8,"whoosh",.4),this.cue(l+10.5,"rvf-drop2",.5),[x,...p,d,_,on.jump([1.7,-2.75,Je],{face:.5,h:.35,fc:"laugh",hands:()=>g(m())}),{end:M=>M.pos.x[0]>3.1,g:(M,A)=>({to:[3.8,-3.45],spd:4,acc:11,fc:"laugh",...g(A),look:null})},{end:M=>M.pos.x[0]<-2.3||u.t>o.boom-.9,g:(M,A)=>({to:[-3.4,-3.6],spd:4.6,acc:12,turn:11,fc:"laugh",look:M>.5?w("W").w.head:null,...g(A)})},t(o.boom-.02,(M,A,E)=>({to:[y.x-.05,y.y-1.35],spd:4.1,acc:13,turn:11,fc:M>o.boom-.45?"shock":"laugh",look:M>o.boom-.45?[-3,-2.6,3]:w("W").w.head,...g(E)})),...this.heap("C",1,t),...n("p3",{dx:-.05,hang:.25,spd:2.6}),v];function w(M){return u.P[M].a}}win(t,e,n,s,r,a){let o=this.times(),c=this.T,l=c.K,h=this.vip,f=this.mode,u=this,m=!!this.k.C,v=this.nF(),x=()=>this.P.W.a,p=t(1e9,E=>{let T=E-c.KE+2.38,b=!h.W&&f==="scrap"&&this.rest.length&&T>0&&T<.7;return{to:s("p1"),spd:1.4,face:0,...b?{fc:"shock",lean:[-.2,.25*xt(T*9)*Math.exp(-T*3),0],...le(S=>({p:[S*.6,-.35,.5],c:.05,k:22}))}:E>c.KE-2.4?si(E):{fc:"smile",R:_l(E,-1)}}});if(f==="solo"||f==="kind")return[t(l+4,E=>({to:s("p1"),face:-.35,look:a("A")(),fc:E>l+2?"laugh":"smile",lean:[.2*N(l+.6,l+1.2,E)*(1-N(l+3.4,l+4,E)),0,0]})),p];if(h.W)return this.calm(t,p,a);let d=t(o.see,(E,T)=>{let b=N(0,.62,T)*(1-N(o.lift+.05,o.feel,E)),S={to:[-.62,-.62],spd:1.2,face:-.12,lean:[1.02*b,0,0],hr:[.25*b,0,0],cr:.1*b,fc:"smile"};return E<o.feel?(S.L={p:[-.12,-.42,-.18],n:[0,1,0],d:[-1,-.1,0],c:.15,e:[.9,.1,-.5]},S.R={p:[-.72,.18,0],d:[-.8,.4,.1],c:.05}):Object.assign(S,Pu(T),{fc:"shock",look:[-.4,-5,5.4]}),S}),_=t(o.slip,E=>{let T=E<o.on?0:this.tugOf(E),b=this.strain(E),S={face:-Ze,to:[-.42-.5*T,-.42],spd:2.6,acc:14,look:E<o.on?u.cr.p:[-2.5,-.42,4.6],fc:E<o.on?"shout":T>.5?"shock":T<-.4?"shout":"sly",cr:.3+.12*Math.max(0,-T),wide:1.35,split:.26,fwd:"R",brace:-.16*T,lean:[(T>0?.32:.62)*T-.2+(E<o.on?.12:0),-.05*ri(E+2)*b,.22*xt(E*5+2)*b],tilt:.1*ri(E*.55+3)*b};E<o.on&&(S.cr=.05);for(let[C,L]of[["L",1],["R",-1]])S[C]=this.grip(-1,L,N(o.see+.12,o.on,E));return S}),g=E=>(T,b)=>({face:b<.75?-Ze:0,to:b<.55?[E,-.4]:[Math.max(-.6,E-.42),-.5],spd:b<.55?2.4:1,acc:10,lean:[-.38*N(0,.12,b)*(1-N(.3,.7,b)),0,0],fc:b<.5?"shock":"smile",look:b<.5?null:[-5.6,-.4,3],cr:.25*N(.9,1.4,b),...b<.6?{L:this.grip(-1,1),R:this.grip(-1,-1)}:le(S=>this.over(x(),S))});if(!m)return this.cue(o.slip+1.95,"gold",.5),[d,_,t(o.slip+1.95,g(.5)),p];this.cue(o.pluck+.45,"ck-hit",.35);let y=t(l+(h.C?10.4:9.95),(E,T)=>({to:[-.42,-.55],face:E<l+9.55?0:.7,...E<l+9.65?{...Pu(T),fc:"shock",look:E<l+9.3?[0,-5,5.4]:null}:{fc:"shout",look:u.cr.p,...le(b=>({p:[b*.34,-.72,.3],d:[0,-.8,.6],c:.1,k:20}))}})),w=[...n("p1",{dx:-.05,hang:.42,k:.92,spd:2.2})];if(h.C){let E=this.cloud;return[d,_,t(o.pluck+.02,g(-.34)),y,t(l+11.55,(T,b)=>({v:[0,b<.35?-1.2:0],face:.35,acc:14,...le(S=>Ls(b,S)),cr:.08,lean:[.35*xt(b*13)+.3*N(.85,1.15,b),.1*xt(b*9),0],fc:"shock",look:[.4,-4,1.5],high:1.4})),on.jump([E.x+1,E.y-.2,Je],{face:.2,h:.12,w:.1,fl:.55,l:.3,sq:.05,fc:"shock",hands:T=>le(b=>Ls(T,b))}),...v?this.heap2(t):[on.sit([.1,-2.9,Je],0,l+14.6,{}),on.rise()],...w,t(l+19.3,T=>({to:[-.36,-.45],face:.9,look:A("C").w.head,fc:T<l+18.7?"talk":"smile",lean:[.42*N(l+17.6,l+18.1,T)*(1-N(l+18.65,l+19,T)),0,0],cr:.3*N(l+17.6,l+18.1,T)*(1-N(l+18.85,l+19.2,T))})),p]}let M=this.cloud;return[d,_,t(o.pluck+.02,g(-.34)),y,on.jump([.35,-2.2,Je],{face:.7,h:.3,fc:"shout"}),t(o.boom-.02,(E,T)=>{let b=A("C").pos.x,S=A("C").pos.v[0];return{to:E<o.boom-.75?[Math.max(-2.3,Math.min(2.7,b[0]+(S<0?1.25:-1.25))),-2.1]:[M.x+.3,M.y+.35],spd:E<o.boom-.75?S<0?4.3:3:4,acc:12,turn:12,face:Math.atan2(b[0]-x().pos.x[0],-(b[1]-x().pos.x[1])),fc:"shout",look:A("C").w.head,...le(C=>({p:[C*.34,-.72,.2],d:[0,-1,.3],c:.1,k:18}))}}),...this.heap2(t),...w,p];function A(E){return u.P[E].a}}heap2(t){let e=this.TT,n=this.cloud,s=this.T.K;return[this.heap("W",.2,t)[0],t(s+15.9+this.E,(r,a,o)=>({to:[n.x+.1,n.y],spd:1.2,face:0,turn:12,lean:[.06,.16*xt(a*5)*Math.exp(-a*.9),0],tilt:.25*xt(a*5+1)*Math.exp(-a*.9),fc:r<e.back-.1?"blink":r<e.back+.35?"shock":"laugh",...r>e.back+.1?{R:{w:1,k:18,p:[o.top[0]-.32,o.top[1]-.1,o.top[2]+.08],d:[.5,0,.8],n:[.8,.2,0],c:.3}}:{}}))]}cheeky(t,e,n,s,r,a){let o=this.T,c=o.K,l=this,h=this.TT,f=e<0?"p2":"p3",u=e<0?an.p2:an.p3,m=this.mode==="sides",v=()=>this.P[t].a,x=-e*Ze,p=e*1.18,d=e<0?[{end:S=>S.pos.x[0]>-1.3,g:()=>({to:[-1.18,-.45],spd:1.7,high:1.9,tempo:1.25,cr:.18,lean:[.25,0,0],fc:"sly",look:l.cr.p,...le(S=>({p:[S*.26,-.5,.14],d:[0,-.5,-.8],n:[0,.6,-.8],c:.35}))})}]:[s([1.98,-.3],1.9,{near:.13,look:[0,-.4,5]}),ni.climb({B:[1.39,-.3],dir:-Ze,z0:an.p3,H:an.p1-an.p3,hang:.05,k:.75,ln:.25})],_=!m||e<0,g=n(c+3.3,S=>({to:[p,-.42],face:x-e*-.5,look:l.cr.p,fc:"sly",cr:.12,...le(C=>({p:[C*.22,-.55,.32+.05*xt(S*14+C)],d:[0,-.4,.9],n:[-C,0,0],c:.35}))})),y=n(c+4.4,(S,C,L)=>{let F=c+3.75,k=l.cr.p;return{to:[p,-.62],face:S<F+.1?x*.75:0,look:k,fc:S<F?"sly":"laugh",lean:[.2*(1-N(F,F+.2,S)),0,0],...le(D=>_?S<F?{w:1,k:60,b:.08+.92*N(F-.12,F,S),p:[k[0]+D*.36*Math.cos(L.yaw),k[1]+D*.36*xt(L.yaw),k[2]-.05],d:[-e*.7,-.4,.4],n:[-D*Math.cos(L.yaw),-D*xt(L.yaw),0],c:.5}:this.over(L,D):null)}}),w=c+7.9,M=m?n(w,(S,C,L)=>{let F=xt((S-c-4.4)*5.2)*N(c+4.5,c+5,S),k=_?N(c+4.4,c+4.75,S):N(c+4.85,c+5.1,S);return{to:[p+e*(-.12+.05*F*-e),-.72],face:x*.8,spd:2.4,acc:12,cr:.22,wide:1.2,split:.12,fwd:e<0?"L":"R",lean:[-.25+.35*F*-e,0,.15*xt(S*5)],look:[-e*.9,-.8,4.8],fc:Math.floor(S*2+e)%2?"shout":"sly",...le(D=>k<=0?{p:[D*.26,-.55,-.05],d:[0,-.6,.8],n:[-D,0,0],c:.2,k:18}:this.grip(-e,D,k*.9+.1)),tilt:.08*ri(S*.6)}}):n(w,(S,C,L)=>({to:[p,-.55],face:S<c+5.4?0:x*.35,look:S<c+5.4?[0,-5,6]:b("W"),fc:S<c+5.4?"laugh":S<c+7?"shock":"smile",cr:.05+.12*N(c+5.4,c+6,S),...le(F=>this.over(L,F))}));this.cue(c+3.7,"whoosh",.45),this.cue(c+3.8,"rvs-gold",.4),m&&e<0&&this.cue(c+4.8,"ck-strain",.5,{d:2.6,fo:.2}),(e<0||!m)&&(this.cue(w-.05,"whoosh",.6),this.cue(w+.02,"gold",.35));let A=w+1.05,E=w+1.5,T=[(S,C)=>{let L=N(A-.1,A+.05,S);return{face:x,v:[e*(S<A-.12?m?3.4:3.2:S<A+.2?-.15:.5),0],acc:16,tempo:.6,...le(F=>Ls(C,F)),lean:[dt(-.42,.3*xt((S-A)*13),L)-.7*N(E-.18,E,S),.12*xt(C*11),0],cr:.12,fc:"shock",look:S<A?[0,-.4,4.4]:[e*6.2,-4.5,1.6],high:1.5}}];this.cue(E,"ck-fly",.45),this.cue(E+.42,"bang",.4),this.cue(E+.44,"rvf-drop2",.7),this.dz.push([t,E+.9,2.2]);function b(S){return l.P[S].a.w.head}return[...d,g,y,M,n(E,T[0]),on.tumble(e,c+12.2+(e>0?.3:0)),on.jump([e*4.1,-2.6,Je],{face:-e*.6,h:.3}),...r(f,{dx:e*.1,hang:.35,k:.9,spd:2.5}),a]}calm(t,e,n){let s=this.T.K,r=this,a=()=>this.P.W.a,o=this.mode==="sides",c=!this.vip.A&&this.k.A?"A":"C",l=c==="A"?-1:1,h=s+7.9,f=o?0:-l*dr(this.k.W)*2.5;return this.cue(s+9.4,"gold",.5),[t(s+4.3,(u,m)=>{let v=N(2.7,3.2,m)*(o?1-N(3.7,4,m):1-N(3.85,4.25,m));return{to:o?m>3.75?[0,-.12]:[-.12,-.8]:[m<3.4?f:f*.5,-.45],spd:f?3:2,face:0,lean:[.55*v,0,0],nod:.15*v,fc:"smile",R:m<2.2?_l(u,-1):null,L:v>.05?{p:[-.1,-.42,-.18],d:[-1,-.1,0],n:[0,1,0],c:.15}:null}}),t(h-.55,(u,m)=>o?{to:[0,-.28],face:0,look:[xt(m*2.3)>0?-1.6:1.6,-1.4,4.6],...xe.armsfolded.g(u),fc:m<.6?"shock":"smile",nod:.04}:{to:[0,-.45],face:l*-0+l*.55,look:r.P[c].a.w.head,fc:m<.6?"shock":"smile",...m<1.3?xe.armsfolded.g(u):{L:te.hip(1),R:te.hip(-1)},tilt:.1}),t(h+.02,(u,m,v)=>({to:[0,-.4],face:o?0:l*.75,look:r.cr.p,fc:"smile",...le(x=>({w:1,k:60,b:.1+.9*N(.2,.5,m),p:[r.cr.p[0]+x*.38*Math.cos(v.yaw),r.cr.p[1]+x*.38*xt(v.yaw),r.cr.p[2]],d:[0,-.3,.9],n:[-x,0,0],c:.6}))})),t(s+9.5,(u,m,v)=>({to:[0,-.45],face:0,fc:"smile",look:null,...le(x=>this.over(v,x))})),t(s+11.4,u=>({to:[0,-.45],face:0,fc:"smile",...le(m=>({p:[m*(.06+.12*Math.abs(xt(u*10))),-.55,.05],d:[0,-.6,.8],n:[-m,0,0],c:.05,k:30}))})),t(this.T.KE-2.4,u=>({to:[0,-.45],face:0,fc:"smile",look:u<s+14?[xt(u*1.3)>0?-5.5:5.5,-1,3.5]:null,L:te.hip(1),R:te.hip(-1)})),e]}crownAt(t){let e=this.T,n=this.vip,s=this.P.W;if(!s||t<e.CR-1.05)return null;let r=s.a,a=e.K,o=this.mode,c=(M,A=0)=>Vn(r,.02+Math.abs(M)*.03,M,A),l=c(-.03);if(t<e.CR+.9){let M=t-(e.CR-1.05),A=ae(M/1.05),E=l.p,T=t-e.CR;return T<0?{p:[E[0],E[1],dt(E[2]+4.4,E[2],A*A*(3-2*A)*.35+.65*A*A)],q:bi(0,.12*xt(M*3)*(1-A),M*1.5*(1-A))}:{p:[E[0],E[1],E[2]+.1*Math.exp(-T*6)*Math.abs(xt(T*16))],q:l.q}}if(t<a+.05||o==="solo")return l;let h=(M=1)=>c(-.24*M,.05*M);if(o==="kind"){let M=N(a+1.6,a+3.6,t);return Qe(c(-.16,.03),l,M)}let f=this.TT,u=M=>Vn(this.P[M].a,.02+.02*Math.abs(xt(t*8)),-.1+.05*xt(t*7)),m=M=>{let A=this.P[M].a,E=A.w.chest,T=A.rig.k;return{p:[E[0]+(.74+dr(this.P[M].k))*T*xt(A.yaw),E[1]-(.74+dr(this.P[M].k))*T*Math.cos(A.yaw),E[2]+.2*T+.03*xt(t*8)],q:bi(0,.1*xt(t*7),A.yaw)}},v=(M,A,E,T=.5)=>{let b=Qe(M,A,E);return b.p=[b.p[0],b.p[1]-.25*xt(Math.PI*E),b.p[2]+T*xt(Math.PI*E)],b};if(n.W){let M=!n.A&&this.k.A?"A":"C",A=o==="sides",E=a+3.75,T=a+7.9,b={p:[(M==="A"?-.62:.62)*(1-N(a+4.7,a+5.1,t))+.2*xt((t-a-4.4)*5.2)*N(a+4.5,a+5,t),-1.12+.03*ri(t),4.25+.08*xt(t*4.3)],q:bi(.1*xt(t*6),.25*xt((t-a-4.4)*5.2),.3*xt(t*3.7))},S=v(l,u(M),N(E-.02,E+.5,t),.7);if(S=v(S,m(M),N(T-1.35,T-.85,t),.25),A){let L=N(a+4.35,a+4.75,t);S=Qe(S,b,L),S.p=[S.p[0],S.p[1]-.32*xt(Math.PI*L),S.p[2]]}let C=t-T;return C>0&&(S=v(Qe(S,m("W"),N(0,.45,C)),l,N(1,1.5,C),.5)),S}let x=v(l,u("A"),N(f.lift-.12,f.lift+.46,t),.45),p=this.tugOf(t),d=this.strain(t),_={p:[-1.57-.5*(t<f.on?.45:p),-.42+.03*ri(t)*d,4.12+.12*xt(t*4.3)*d+.015*ri(t*1.3)*d],q:bi(.16*xt(t*6.1)*d,.28*p+.05*ri(t)*d,.35*xt(t*3.7)*d)};if(x=Qe(x,_,N(f.see+.05,f.on,t)),t<f.slip)return x;let g=t-f.slip,y={p:[r.pos.x[0]-.62,r.pos.x[1],an.p1+1.75],q:bi(0,-.4,0)},w=m("W");if(x=Qe(Qe(x,y,N(0,.35,g)),w,N(.55,1.25,g)),!this.k.C)return x=v(x,h(),N(1.4,1.92,g),.5),t>e.KE-2.4&&this.rest.length?Qe(x,c(-.24-.12*Math.exp(-(t-e.KE+2.4)*3)*Math.cos((t-e.KE+2.4)*14),.05),1):x;if(x=v(x,u("C"),N(f.pluck-.02,f.pluck+.52,t),.45),n.C){let M=this.P.C.a,A={p:[M.p.h[0]+.86,M.p.h[1]-.42,M.p.h[2]+.72+.03*xt(t*3)],q:bi(0,.15,0)};x=Qe(x,A,N(f.pluck+1,f.pluck+1.6,t));let E=u("W");E.p[2]+=.3,x=Qe(Qe(x,E,N(a+17.9,a+18.45,t)),h(.7),N(a+18.5,a+18.8,t))}else{let M=this.cloud,A=t-f.boom,E=Math.abs(xt(A*5.1)),T={p:[M.x+.5*xt(A*3.4),M.y,M.z+1.6+1*E],q:bi(.4*xt(A*7),.6*xt(A*8),A*5)},b={p:[M.x+.1,M.y,M.z+4.4],q:bi(0,0,A*5)};if(A>0){x=Qe(x,T,N(0,.25,A));let S=t-f.pop+.15;S>0&&(x=Qe(x,b,1-Math.pow(1-ae(S/.45),2)));let C=f.back-t;if(C<.5){let L=ae(1-C/.5);x=Qe(x,h(1.15),L*L)}}}if(t>f.back){let M=t-e.KE+2.38;this.rest.length&&M>0&&(x=Qe(x,c(-.27-.16*Math.exp(-M*3)*Math.cos(M*14),.06),1))}return x}room(t,e){let n=this.P[t].a;if(e.hip||!n.w||this.hid(this.t,t))return;let s=0,r=0;for(let f in this.P){let u=this.P[f].a;if(f===t||!u.w||this.hid(this.t,f))continue;let m=0;for(let[d,_,g]of nv){let y=n.w[d],w=u.w[_],M=(n.rig.k+u.rig.k)/2,A=1-Math.hypot(y[0]-w[0],y[1]-w[1],(y[2]-w[2])*.8)/((g+(d==="chest"&&_==="chest"?dr(this.P[t].k)+dr(this.P[f].k):0))*M*(t[0]==="R"?1.2:1));A>m&&(m=A)}if(!m)continue;let v=n.w.chest[0]-u.w.chest[0],x=n.w.chest[1]-u.w.chest[1],p=Math.hypot(v,x)||1;s+=v/p*m,r+=x/p*m}let a=t[0]==="R"?24:9,o=n.pos.x[0],c=n.pos.x[1],l=No(o,c),h=(f,u)=>!this.flat&&l>Je+.1&&No(o+f,c+u)<l-.2;s&&h(Math.sign(s)*.24,0)&&(s=0),r&&h(0,Math.sign(r)*.24)&&(r=0),(s||r)&&(e.push=[s*a,r*a])}hid(t,e){let n=this.TT;return!!n&&e[0]!=="R"&&this.mode==="scrap"&&this.nF()&&t>n.boom+.08&&t<n.pop+.15}off(t){if(!t||this.hid(this.t,"W"))return t;let e=new B(...t.p);for(let n=0;n<3;n++)for(let s in this.P){let r=this.P[s].a;if(!r.hc)continue;let a=r.rig.k,o=r.hq,c=e.clone().sub(r.hc).applyQuaternion(o.clone().invert()).divideScalar(a),l=r.rig.top-.6,h=Math.pow(Math.pow(Math.hypot(c.x/.9,c.y/(c.y<0?1.1:.98)),4)+Math.pow(c.z/(c.z>0?l:.92),4),.25);h<1&&h>.01&&(c.divideScalar(h),e.copy(c.multiplyScalar(a).applyQuaternion(o).add(r.hc)))}return{p:e.toArray(),q:t.q}}clear(t){let e=performance.now(),n=3,s=Object.keys(this.P),r=this.cz||(this.cz={s:0,r:0,i:0,j:0});for(;;){if(r.s===0){let a=s[r.i];if(!a){r.s=1,r.i=r.j=0;continue}let o=this.P[a];if(o.hs||=[],r.j*n>=o.n){r.i++,r.j=0;continue}let c=o.a.rig.solve(Uo(o.F,r.j*n*ke,o.F,r.j*n*ke,0));o.hs.push({c:iv(c),q:c.q.head.clone().invert(),h:c.o.chest.clone(),b:Fu[o.k]&&{B:Fu[o.k],o:c.o.spine.clone(),q:c.q.spine.clone().invert()},g:(Q1[o.k]||[]).map(([l,h,f])=>new B(l,h,f).multiplyScalar(o.a.rig.k).applyQuaternion(c.q.chest).add(c.o.chest))}),r.j++}else if(r.s===1){let a=Math.ceil((this.t-this.t0)/Ae/n);if(r.j<a){this.faces(s,r.j++,n);continue}for(let o of s)this.P[o].hx&&(this.P[o].hx=Uu(this.P[o].hx,2,r.r<5?Lu:Du));if(r.j=0,++r.r<7)continue;for(let o of s){let c=this.P[o];if(c.hx){c.hs.forEach((l,h)=>{let f=c.hx[h]||c.hx[c.hx.length-1];l.c.x+=f[0],l.c.y+=f[1],l.h.x+=f[0],l.h.y+=f[1],l.b&&(l.b.o.x+=f[0],l.b.o.y+=f[1])});for(let l=0;l<c.n;l++){let h=Nu(c.hx,l,n);c.F[l*ke]+=h[0],c.F[l*ke+1]+=h[1]}}}this.crown.forEach((o,c)=>{if(o)for(let l of s){let h=this.P[l],f=c-h.f0;if(!h.hx||f<0||f>=h.n)continue;let u=h.hs[Math.min(h.hs.length-1,Math.round(f/n))],m=Nu(h.hx,f,n),v=new B(0,.14,.42).multiplyScalar(h.a.rig.k).applyQuaternion(u.q.clone().invert()).add(u.c),x=1-N(.45,1,Math.hypot(o[0]+m[0]-v.x,o[1]+m[1]-v.y,o[2]-v.z));x>0&&(o[0]+=m[0]*x,o[1]+=m[1]*x)}}),r.s=2,r.i=r.j=r.r=0}else if(r.s===2){let a=s[r.i];if(!a){r.i=r.j=0,r.s=3;continue}let o=this.P[a],c=Math.ceil(o.n/n);if(o.of||=[...Array(c)].map(()=>new Float32Array(12)),o.un||=new Uint8Array(c).fill(1),r.j>=c){r.i++,r.j=0;continue}o.un[r.j]&&(o.un[r.j]=this.arms(a,o,r.j,n)?2:0),r.j++}else if(r.s===3){for(let a of s){let o=this.P[a];o.of=Uu(o.of,12,r.r<3?Lu:Du);let c=o.un;o.un=c.map((l,h)=>{for(let f=-3;f<=3;f++)if(c[h+f]===2)return 1;return 0})}r.r++,r.s=r.r<6?2:4}else{for(let a of s){let o=this.P[a],c=o.F,l=o.of;for(let h=0;h<o.n;h++){let f=Math.min(l.length-1,Math.floor(h/n)),u=l[Math.min(l.length-1,f+1)],m=l[f],v=(h-f*n)/n;for(let x=0;x<2;x++)for(let p=0;p<6;p++)c[h*ke+20+x*15+p]+=dt(m[x*6+p],u[x*6+p],v)}}for(let a of this.balls)if(a.f&&this.P[a.by]){let o=this.P[a.by],c=ae(Math.round((a.t-this.t0)/Ae)-o.f0,0,o.n-1);a.f=o.a.rig.solve(Uo(o.F,c*ke,o.F,c*ke,0)).o.haR.toArray()}for(let a of s)delete this.P[a].hs,delete this.P[a].of,delete this.P[a].un,delete this.P[a].hx;return!0}if(performance.now()-e>t)return!1}}faces(t,e,n){let s=e*n,r=this.t0+s*Ae,a=[];for(let o of t){let c=this.P[o],l=Math.round((s-c.f0)/n),h=c.hs[l];s<c.f0||!h||this.hid(r,o)||(c.hx||=c.hs.map(()=>new Float32Array(2)),a.push({q:c,h,o:c.hx[l],k:c.a.rig.k,w:o}))}for(let o of a)for(let c of a){if(o===c)continue;let l=o.h.c.x+o.o[0],h=o.h.c.y+o.o[1],f=c.h.c.x+c.o[0],u=c.h.c.y+c.o[1],m=l-f,v=h-u,x=0,p=Math.hypot(m,v);if(p>1.7||Math.abs(o.h.c.z-c.h.c.z)>2.2)continue;let d=o.h.q.clone().invert();for(let A of K1){let E=new B(...A).multiplyScalar(o.k).applyQuaternion(d);E.x+=m,E.y+=v,E.z+=o.h.c.z-c.h.c.z,E.applyQuaternion(c.h.q).divideScalar(c.k);let T=Math.hypot(E.x/.57,E.y/.68,E.z/.8);T<1&&(x=Math.max(x,(1/Math.max(T,.35)-1)*E.length()*c.k))}let _=1-Math.hypot(l-c.h.h.x-c.o[0],h-c.h.h.y-c.o[1],(o.h.c.z-c.h.h.z)*.85)/(.96*(o.k+c.k)/2),g=m,y=v,w=p;_>0&&_*.96>x&&(x=_*.96,g=l-c.h.h.x-c.o[0],y=h-c.h.h.y-c.o[1],w=Math.hypot(g,y));for(let A of c.h.g){let E=A.x+c.o[0],T=A.y+c.o[1],b=j1[c.q.k]*(o.k+c.k)/2,S=b-Math.hypot(l-E,h-T,(o.h.c.z-A.z)*.8);S>x&&(x=S,g=l-E,y=h-T,w=Math.hypot(g,y))}if(!x)continue;x=Math.min(x,.3)*.55/(w||1);let M=(A,E,T)=>{A[0]+=E,A[1]+=T;let b=Math.hypot(...A);b>.42&&(A[0]*=.42/b,A[1]*=.42/b)};M(o.o,g*x,y*x),M(c.o,-g*x,-y*x)}}arms(t,e,n,s){let r=n*s,a=e.f0+r,o=this.t0+a*Ae;if(this.hid(o,t))return;let c=e.a.rig,l=e.hs[n],h=[];for(let x in this.P){let p=this.P[x],d=p.hs[Math.round((a-p.f0)/s)];a<p.f0||!d||this.hid(o,x)||(x===t||d.c.distanceTo(l.h)<2.5)&&h.push([d,p.a.rig.k,x===t])}let f=e.of[n],u=Uo(e.F,r*ke,e.F,r*ke,0),m={L:[u.L.p.slice(),u.L.e.slice()],R:[u.R.p.slice(),u.R.e.slice()]};["L","R"].forEach((x,p)=>{for(let d=0;d<3;d++)u[x].p[d]+=f[p*6+d],u[x].e[d]+=f[p*6+3+d]});let v=0;for(let x=0;x<7;x++){c.solve(u);let p=0,d=c.o,_=c.k,g=c.q.chest.clone().invert();for(let y of["L","R"]){let w=d["ua"+y],M=d["fa"+y],A=d["ha"+y],E=d["f2"+y],T=new B,b=new B,S=0,C=0;for(let[F,k,D,G]of[[w,M,.55,0],[w,M,.8,0],[w,M,1,0],[M,A,.25,1],[M,A,.5,1],[M,A,.75,1],[M,A,1,1],[A,E,.5,2],[A,E,1.15,2]]){let O=F.clone().lerp(k,D);for(let[$,q,nt]of h){if($.b){let et=O.clone().sub($.b.o).applyQuaternion($.b.q).divideScalar(q);et.z+=$.b.B.o[2];let ct=G===0&&nt&&D<.75?null:ev($.b.B,et,(G===2?.12:nt?.19:.15)*_/q);if(ct){p=1,ct.multiplyScalar(q).applyQuaternion($.b.q.clone().invert());let U=G===0?D:G===1?1-D:0,Ut=G===0?0:G===1?D:1;Ut&&(T.addScaledVector(ct,Ut),S+=Ut),U&&(b.addScaledVector(ct,U),C+=U)}}let lt=((G===2?.1:.16)+(this.mg||0))*_/q,it=O.clone().sub($.c).applyQuaternion($.q).divideScalar(q),W=.5+lt,K=.6+lt,at=.74+lt,st=Math.hypot(it.x/W,it.y/K,it.z/at);if(st>=1)continue;p=1;let It=new B(it.x/W/W,it.y/K/K,it.z/at/at).normalize(),zt=(1/Math.max(st,.2)-1)*it.length();It.multiplyScalar(Math.min(zt,.5)*q).applyQuaternion($.q.clone().invert());let Et=G===0?D:G===1?1-D:0,Gt=G===0?0:G===1?D:1;Gt&&(T.addScaledVector(It,Gt),S+=Gt),Et&&(b.addScaledVector(It,Et),C+=Et)}}if(S&&T.multiplyScalar(1/S),C&&b.multiplyScalar(1/C),!S&&!C)continue;let L=u[y];if(C){let F=A.clone().sub(w).normalize(),k=w.clone().add(A).multiplyScalar(.5),D=M.clone().addScaledVector(b,1.3).sub(k);if(D.addScaledVector(F,-D.dot(F)),D.lengthSq()>1e-4){D.normalize().applyQuaternion(g);let G=Math.hypot(...L.e)||1;L.e=[D.x*G,D.y*G,D.z*G]}T.addScaledVector(b,.35)}L.p=[L.p[0]+T.x,L.p[1]+T.y,L.p[2]+T.z]}if(!p)break;v=1}return["L","R"].forEach((x,p)=>{for(let d=0;d<3;d++)f[p*6+d]=ae(u[x].p[d]-m[x][0][d],-.7,.7),f[p*6+3+d]=u[x].e[d]-m[x][1][d]}),v}bake(t=1e9){let e=performance.now();for(;this.t<this.t1;)if(this.one(),performance.now()-e>t)return!1;return this.clear(t)?(this.done=1,!0):!1}one(){let t=this.t;this.cr||(this.cr={p:[0,-.4,5.7],q:[0,0,0,1]});for(let n in this.P){let s=this.P[n];if(t<s.on-1e-6)continue;for(;(!s.m||(s.m.d!=null?t-s.s0>=s.m.d-1e-6:s.m.end(s.a,t-s.s0,this)))&&!(s.i>=s.list.length-1&&s.m);){s.i++;let o=s.list[s.i];typeof o=="function"&&(o=o(s.a,this)),s.m=o,s.s0=t,(s.log||=[]).push(+t.toFixed(2))}let r=s.m.g(t-s.s0,s.a,this)||{};this.room(n,r);let a=s.a.step(r);s.f0??=Math.round((t-this.t0)/Ae),$1(a,s.F,s.n*ke),this.ease(s),s.n++}let e=this.off(this.crownAt(t));e&&(this.cr=e),this.crown.push(e?[...e.p,...e.q]:null);for(let n of this.balls)n.f==null&&t>=n.t&&(n.f=this.P[n.by].a.w.haR.slice(),n.t=t,n.e=this.tgt(n)),n.f&&!n.z&&(n.e=this.tgt(n),t>=n.t+n.d&&(n.z=1));this.t+=Ae}ease(t){let e=t.F,n=t.n*ke,s=t.ez||(t.ez=[[20,.3],[35,.3],[50,.2],[56,.2]].map(([r,a])=>({i:r,l:a,m:r>=50?[0,1,2,4]:[0,1,2],d:null,u:0,r:null})));for(let r of s){let a=r.m.map(o=>e[n+r.i+o]);if(r.r){let o=a.map((c,l)=>c-r.r[l]);if(Math.hypot(...o)>r.l){let c=r.d?1-N(0,12,r.u):0;r.d=o.map((l,h)=>-l+(r.d?r.d[h]*c:0)),r.u=0}}if(r.r=a,r.d){r.u++;let o=1-N(0,12,r.u);o<=0?r.d=null:r.m.forEach((c,l)=>{e[n+r.i+c]+=r.d[l]*o})}}}at(t,e){let n=this.P[t];if(!n||e<n.on)return null;let s=Math.max(0,Math.min(n.n-1.001,(e-n.on)/Ae)),r=Math.floor(s);if(n.n<2)return null;let a=Uo(n.F,r*ke,n.F,(r+1)*ke,s-r),o=(x,p)=>n.F[Math.max(0,Math.min(n.n-1,r+x))*ke+p],c=9;a.ex={};for(let x=0;x<c;x++){let p=Ml[o(-x,ke-1)];a.ex[p]=(a.ex[p]||0)+1/c}n.k==="graham"&&e>this.T.KE+.6&&(a.ex={tiny:N(this.T.KE+.6,this.T.KE+1.6,e)});let l=o(13,17)-o(0,17),h=o(13,15)-o(0,15),f=e*.7+t.length*3.1+t.charCodeAt(0),u=Xi(Math.floor(f))-.5,m=Xi(Math.floor(f)-1)-.5,v=N(0,.06,f%1);return a.ey=[ae(l*2.6+dt(m,u,v)*.5,-1,1),ae(-h*2.2+dt(m,u,v)*.2,-1,1)],a}cw(t){let e=Math.max(0,Math.min(this.crown.length-1,Math.round((t-this.t0)/Ae))),n=this.crown[e];return n?{p:n.slice(0,3),q:n.slice(3)}:null}};var Ti=Math.sin,sv=Math.PI/2,Fo=i=>({L:i(1),R:i(-1)}),Sl=i=>/^(carol|keith)$/.test(i),Bu={jamie:9,lewis:8,natalie:7,kirstie:6,kerry:5,graham:4,tsering:3,keith:2,carol:1},Oo=class extends wi{constructor(t,e){super(t,{bare:1});let n=this.T={KE:1e9,F:9,...e.T};this.mode="photo",this.t0=0,this.t=0,this.t1=n.F+1.2,this.P={},this.cr=null,this.crown=[],this.balls=[],this.cues=[],this.dz=[],this.k={W:e.top[0],A:e.top[1],C:e.top[2]},this.vip={};let s=[0,-18,3.6],r=this,a=(w,M)=>({end:()=>r.t>=w-1e-6,g:(A,E)=>M(r.t,A,E)}),o=n.F,c=[...e.rest||[]].sort((w,M)=>Bu[w]-Bu[M]),l=c.length,h=l<=2?l:Math.max(2,l-2),f=c.slice(0,h),u=c.slice(h);f.sort((w,M)=>Sl(M)-Sl(w));let m=[];f.forEach((w,M)=>M%2?m.push(w):m.unshift(w));let v=w=>N(o-1.6,o-.5,w),x=(w,M)=>Ti(w*2.1+M*1.7),p=(w,M,A,E,T,b,S,C)=>{let F=[{end:D=>Math.hypot(D.pos.x[0]-A[0],D.pos.x[1]-A[1])<.14,g:()=>({to:A,spd:w[0]==="R"?3.1:1.6,fc:"laugh"})},a(1e9,(D,G,O)=>{let $=v(D);return{to:A,spd:2.6,turn:9,face:S.face??0,look:D>o-2.2?s:null,...S.g(D,$,C)}})];return this.add(w,M,E[0],E[1],b*-sv*(w[0]==="R"?1:0),T,F)},d=(w,M)=>({p:[M*(.8+.08*Ti(w*8)),-.34,.8],d:[M*(.1+.4*Ti(w*8-.7)),-.1,1],n:[0,-1,0],c:.03,e:[M,.25,-.6],k:14}),_=w=>te.hip(w),g=(w,M)=>({p:[w*.62,-.62,.42],d:[w*.1,-.5,.8],n:[w*.5,0,.2],c:.85,ix:1,k:16});p("W",e.top[0],[0,-.62],[0,-.45],0,0,{g:(w,M)=>({fc:w<o-1.8?"laugh":"talk",...Fo(A=>({p:[A*(.72+.03*Ti(w*5)),-.3,.72+.06*Ti(w*6+A)*(1-M)],d:[A*.35,-.1,1],n:[0,-1,0],c:.04,e:[A,.2,-.3],k:13}))})},0),e.top[1]&&p("A",e.top[1],[-2.75,-.55],[-3.25,-.35],0,0,{face:.16,g:(w,M,A)=>({fc:w<o-1.8?"laugh":"smile",lean:[0,.1*M,0],tilt:.1*M,L:_(1),R:w<o-1.6?d(w,-1):g(-1)})},1),e.top[2]&&p("C",e.top[2],[2.75,-.55],[3.25,-.35],0,0,{face:-.16,g:(w,M,A)=>({fc:w<o-1.8?"laugh":"smile",lean:[0,-.1*M,0],tilt:-.1*M,R:_(-1),L:w<o-1.6?d(w,1):g(1)})},2),u.forEach((w,M)=>{let A=M%2?1:-1;p("Rs"+M,w,[A*4.55,-1.75],[A*8.6,-2.2],.5+M*.35,A,{face:-A*.22,g:(E,T)=>({fc:E<o-1.8?Ti(E*1.3+M)>0?"laugh":"talk":"smile",lean:[0,-A*.16*T,0],tilt:-A*.12*T,...w==="graham"?Fo(_):A>0?{R:_(-1),L:E<o-1.6?d(E,1):{p:[.86,-.36,.78],d:[.4,-.1,.9],n:[0,-1,0],c:.02,e:[1,.2,-.5],k:14}}:{L:_(1),R:E<o-1.6?d(E,-1):{p:[-.86,-.36,.78],d:[-.4,-.1,.9],n:[0,-1,0],c:.02,e:[-1,.2,-.5],k:14}}})},M)});let y=h===1?0:Math.min(1.75,4.9/(h-1));m.forEach((w,M)=>{let A=(M-(h-1)/2)*y,E=A<=0?-1:1,T=Sl(w);p("Rf"+M,w,[A,-3.55-.25*(M%2)],[E*8.4,-3.6],.9+Math.abs(A)*-.18+M*.3,E,{face:-A*.05,g:(b,S)=>({fc:b<o-1.8?Ti(b*1.1+M*2)>.2?"laugh":"smile":T||w==="graham"||M%2?"smile":"talk",cr:T?.22*N(o-3.4,o-2.4,b):.42*N(o-3.4,o-2.4,b),tilt:-A*.05*S+.06*x(b,M)*(1-S),lean:[.1*S,0,0],...Fo(T||w==="graham"?C=>({p:[C*.1,-.52,-.12],d:[-C*.7,-.5,-.1],n:[0,0,-1],c:.35}):C=>({p:[C*(.46+.02*Ti(b*13+C)*(1-S)),-.52,.38],d:[C*.35,-.25,.9],n:[0,-1,0],c:0,e:[C,.1,-.6],k:16}))})},M)})}at(t,e){let n=super.at(t,e),s=N(this.T.F-1.5,this.T.F-1.1,e);return n&&s>0&&(n.ey=[n.ey[0]*(1-s),n.ey[1]*(1-s)]),n}times(){return null}crownAt(t){return this.P.W.a.hc?Vn(this.P.W.a,.02,-.03):null}};function zu(i,t="jamie",e="lewis"){let n=new cr,s=.58,r=yn.p2,a=r.z/.8,o=(r.x-1.11)/.8,c=.42/.8,l=Math.PI/2,h=new dn({x:7.4,y:-4.1,yaw:-1.4,h:Is,rig:i,seed:1,st:{bounce:1.15,arms:1.15}}),f=new dn({x:-.35,y:-.45,yaw:0,h:Is,rig:i,seed:2,st:{}}),u={up:8.3,bow:10,grab:11.25,lift:11.55,feel:12.25,see:12.85,on:13.3,slip:17.05,edge:17.85,fall:18.3},m=Math.hypot,v=()=>n.cr,x=Ie([[u.on,.45],[u.on+.35,.65],[u.on+.75,.1],[u.on+1.15,1],[u.on+1.55,.75],[u.on+2,-1],[u.on+2.45,-.6],[u.on+2.8,.35],[u.on+3.1,.1],[u.on+3.45,.6],[u.slip,-1.25]]),p=S=>Math.sin(S*37)*.6+Math.sin(S*53+1)*.4,d=S=>N(u.on+.2,u.on+.7,S)*(1-N(u.slip-.1,u.slip,S)),_=(S,C,L=1)=>{let F=v();if(!F)return null;let k=S==="A"?1:-1,D=k*C*.235,G=[-k*.19,D,.02];return{w:1,k:60,b:L,p:[F.p[0]+G[0],F.p[1]+G[1],F.p[2]+G[2]],d:[k,-C*k*.1,.12],n:[k*.25,-k*C,0],c:.62,t:.5,e:[C*.75,.35,-.55]}},g=(S,C)=>({p:[C*(.52+.06*Math.sin(S*9)),-.1,1.17+.06*Math.sin(S*9+C)],d:[C*.25,-.1,1],n:[0,-1,0],c:.05,e:[C,.2,-.2],k:13}),y=(S,C)=>({p:[C*(.5+.17*Math.sin(S*8.5)),-.22,.8],d:[C*(.05+.55*Math.sin(S*8.5-.7)),-.1,1],n:[0,-1,0],c:.03,e:[C,.25,-.6],k:14}),w=-.96/.8,M=-3.15,A=S=>({p:[-(.46+.12*Math.sin(S*11)),-.3,.86],d:[-(.05+.5*Math.sin(S*11-.7)),-.1,1],n:[0,-1,0],c:.03,e:[-1,.25,-.6],k:15});n.add("A",h,[ni.walk([3.4,-3.1],2.35,{near:.5}),{end:S=>S.pos.x[0]<-1.2,g:()=>{let S=h.pos.x[0];return{to:[-3.1,-2.3],spd:S<1.6&&S>-.4?1.9:2.35,look:S<2.6?[-.3,-.4,5.2]:null,fc:S<2.2?"sly":"smile"}}},{end:S=>m(S.pos.x[0]-M,S.pos.x[1]-w+.54)<.1,g:()=>({to:[M,w-.54],spd:1.9,face:Math.hypot(h.pos.x[0]-M,h.pos.x[1]-w+.54)<.7?Math.PI:null,look:[M,w,a],stop:4})},{d:.12,g:()=>({to:[M,w-.54],face:Math.PI,look:[M,w,a]})},ni.climb({B:[M,w],dir:Math.PI,twist:.55,z0:s,H:a-s,hang:.9}),{end:()=>n.t>=u.slip-1e-6,g(){let S=n.t,C={spd:1.9,face:0,to:[-3.1,-.45],look:null};if(S<u.bow-.35)return S>u.up+.25&&(C.L=g(S,1),C.R=g(S,-1),C.cr=.1*Math.abs(Math.sin(S*9))),C.fc="laugh",C;if(S<u.bow+.35)return C.look=[-.35,-.8,5.4],C;if(S<u.lift){let k=v(),D=S-u.bow-.35;C.to=[-2.22,-.95],C.spd=1.5,C.face=.85,C.look=k.p,C.fc="sly",C.lean=[.42*N(.25,.85,D),.2*N(.25,.85,D),0],C.brace=0;let G=N(.15,.75,D)*.72+.28*N(u.grab-.16,u.grab,S);for(let[O,$]of[["L",1],["R",-1]]){let q=[k.p[0]-.16+$*.1,k.p[1]+$*.24,k.p[2]+.02],nt=[-1.9+$*.22,-1.35+$*.22,k.p[2]-.15];C[O]={w:1,k:S>u.grab?60:20,b:N(u.grab,u.grab+.1,S)*.9+.1,p:q.map((lt,it)=>dt(nt[it],lt,G)),d:[1,-.35,-.1],n:[$*.3,-$,0],c:S>u.grab-.03?.62:.12+.15*Math.sin(S*16+$),e:[$*.8,.3,-.4]}}return C}if(S<u.on){let k=S-u.lift;C.to=[-2.75,-.5],C.spd=1.6,C.face=S<u.see+.1?.15:l,C.fc=S<u.see+.15?"laugh":"shock",C.look=S<u.see?[-2.7,-3,6.4]:[-.6,-.4,5],C.lean=[-.1,0,0];for(let[D,G]of[["L",1],["R",-1]])C[D]=S<u.see+.2?{w:1,k:60,b:1,p:[v().p[0]+G*.27*Math.cos(h.yaw),v().p[1]+G*.27*Math.sin(h.yaw),v().p[2]],d:[-G*.1,-.1,1],n:[-G,0,.2],c:.6,e:[G,.2,-.3]}:_("A",G,N(u.see+.17,u.on-.05,S)*.8+.2);return C}let L=x(S),F=d(S);return C.face=l,C.to=[-2.55-.5*L,-.42],C.spd=2.6,C.acc=14,C.look=[-.7,-.42,4.9],C.cr=.26+.12*Math.max(0,L),C.wide=1.35,C.split=.26,C.brace=.16*L,C.lean=[-.62*L-.24,.05*p(S)*F,.22*Math.sin(S*5)*F],C.fc=L>.5?"shout":L<-.4?"shock":"sly",C.L=_("A",1),C.R=_("A",-1),C.tilt=.1*p(S*.6)*F,C}},{end:()=>n.t>=u.fall-1e-6,g(){let S=n.t,C=S-u.slip,L=N(u.edge-.1,u.edge+.05,S),F=(k,D)=>{let G=C*15+D;return{p:[k*(.66+.12*Math.cos(G)),-.1-.55*Math.cos(G),.28+.72*Math.sin(G)],c:.02,k:26,e:[k,.3,-.2]}};return{face:l,v:[S<u.edge-.12?-2.55:S<u.edge+.2?.15:-.5,0],acc:16,tempo:.66,L:F(1,0),R:F(-1,2.4),lean:[dt(-.42,.3*Math.sin((S-u.edge)*13),L)-.7*N(u.fall-.18,u.fall,S),.12*Math.sin(C*11),0],cr:.12,fc:"shock",look:S<u.edge?[0,-.4,4.4]:[-6.2,-4.5,1.6],high:1.5}}},S=>{let C=S.p.h.slice(),L=S.F.L.p.slice(),F=S.F.R.p.slice(),k=n.t,D=-5.72,G=-.36,O=1.64+.17,$=Ie([[0,C],[.14,[C[0]-.42,-.4,C[2]+.02]],[.42,[D,G,O-.05]],[.56,[D-.02,G,O+.16]],[.7,[D,G,O-.02]],[.84,[D,G,O+.02]],[1,[D,G,O]]]),q=(it,W,K)=>Ie([[0,it],[.12+K,[it[0]+.05,G+W*.2,it[2]+.25]],[.36+K,[D+.72,G+W*.26,O+.62]],[.55+K,[D+.8,G+W*.28,O+.25]],[.8+K,[D+.66,G+W*.2,O-.42]],[1+K,[D+.54,G+W*.19,O-.52]],[1.2+K,[D+.6,G+W*.19,O-.5]]]),nt=q(L,1,0),lt=q(F,-1,.05);return{d:99,g(it){let W=n.t,K=it<1?[D+3,G,O+2.6]:it<1.9?[D+1.5,-9,3.4]:[-.4,-.5,5.6],at=Math.sin(it*3.2)*.05*N(1.2,1.6,it),st=nt(Math.min(it,1.25)),It=lt(Math.min(it,1.25));st[0]+=at,It[0]-=at;let zt=(Et,Gt)=>it<.42?{p:[Et*.7,-.35,.55+.25*Math.sin(it*22+Gt)],c:.02,k:24,e:[Et,.3,-.2]}:it<1.35?{w:1,p:[D-.1,G+Et*.42,O+.02],d:[-.2,Et*.35,-1],n:[-.2,-Et*.2,-.8],c:.2,k:20,e:[Et*.8,.7,-.2]}:Et>0?{p:[Et*.1,-.42,.02],c:.3,k:9,e:[Et,.2,-.5]}:{w:1,p:[D-.1,G+Et*.42,O+.02],d:[-.2,Et*.35,-1],n:[-.2,-Et*.2,-.8],c:.2,e:[Et*.8,.7,-.2]};return{hip:$(Math.min(it,1)),fl:{p:st,lift:.25-.6*N(.2,.4,it)*(1-N(.6,.8,it))},fr:{p:It,lift:.25-.6*N(.2,.4,it)*(1-N(.6,.8,it))},hr:[-.25*N(0,.3,it)*(1-N(.5,.9,it)),0,0],face:dt(l,.95,N(1,1.5,it)),turn:7,lean:[it<.42?-.35:.42*Math.exp(-(it-.42)*5)*Math.cos((it-.42)*13)+.08,it>.5?.1*Math.sin((it-.5)*4.2)*Math.exp(-(it-.5)*.9):0,0],L:zt(1,0),R:zt(-1,2),look:K,fc:it<.42?"shock":it<1?"blink":it<2.1?"shock":"talk"}}}}]),n.add("W",f,[{end:()=>n.t>=u.bow-1e-6,g(){let S=n.t,C={to:[-.35,-.45],spd:1,face:0,fc:"smile"};return(S<2.6||S>u.bow-1.2)&&(C.R=y(S,-1)),S>2.9&&S<u.bow-1.4&&(C.look=S<8?h.w.head:[-2.6,-3,5],C.face=S<4.3?.35:-.4,C.fc=S>5.6&&S<8?"laugh":"smile"),C}},{end:()=>n.t>=u.see-1e-6,g(S){let C=n.t,L=N(0,.62,S)*(1-N(u.lift+.05,u.feel,C)),F={to:[-.75,-.62],spd:1.2,face:-.12,lean:[1.02*L,0,0],hr:[.25*L,0,0],cr:.1*L,fc:"smile"};if(C<u.feel)F.L={p:[-.12,-.42,-.18],n:[0,1,0],d:[-1,-.1,0],c:.15,e:[.9,.1,-.5]},F.R={p:[-.72,.18,0],d:[-.8,.4,.1],c:.05};else{let k=(D,G)=>({p:[D*.2,-.1+.05*Math.sin(S*20),1.2+.05*Math.sin(S*24+G)],d:[-D*.5,0,.9],n:[-D,0,-.5],c:.15,e:[D,-.1,.2],k:18});F.L=k(1,0),F.R=k(-1,1.5),F.fc="shock",F.look=[-.4,-5,5.4]}return F}},{end:()=>n.t>=u.slip-1e-6,g(){let S=n.t,C=S<u.on?0:x(S),L=d(S),F={face:-l,to:[-.58-.5*C,-.42],spd:2.6,acc:14,look:S<u.on?v().p:[-2.5,-.42,4.6],fc:S<u.on?"shout":C>.5?"shock":C<-.4?"shout":"sly",cr:.3+.12*Math.max(0,-C),wide:1.35,split:.26,fwd:"R",brace:-.16*C,lean:[.62*C-.2+(S<u.on?.55:0),-.05*p(S+2)*L,.22*Math.sin(S*5+2)*L],tilt:.1*p(S*.55+3)*L};return S<u.on&&(F.cr=.05),F.L=_("W",1,N(u.see+.12,u.on,S)),F.R=_("W",-1,N(u.see+.12,u.on,S)),F}},{d:99,g(S){let C=n.t,L={face:S<.75?-l:0,to:S<.55?[.55,-.4]:[0,-.45],spd:S<.55?2.4:1,acc:10,lean:[-.38*N(0,.12,S)*(1-N(.3,.7,S)),0,0],fc:S<.5?"shock":S<1.6?"smile":"laugh",look:S<.5?null:S<1.9?[-5.6,-.4,3]:null},F=v(),k=f.yaw,D=N(1.95,2.1,S),G=O=>({w:1,k:60,b:1,p:[F.p[0]+O*.29*Math.cos(k),F.p[1]+O*.29*Math.sin(k),F.p[2]],d:[-O*.1-Math.sin(k)*0,0,1],n:[-O*Math.cos(k),-O*Math.sin(k),.1],c:.6,e:[O,.1,-.3]});return S<1.95?(L.L=S<.6?_("W",1):G(1),L.R=S<.6?_("W",-1):G(-1)):(L.L=S>2.5?g(C,1):{p:[.62,-.2,.2],k:9},L.R=S>2.5?g(C,-1):{p:[-.62,-.2,.2],k:9},S>2.5&&(L.cr=.08*Math.abs(Math.sin(C*9)))),L}}]);let E=(S,C,L)=>Ce(S,C,L).toArray(),T=(S,C,L)=>({p:S.p.map((F,k)=>dt(F,C.p[k],L)),q:(()=>{let F=S.q[0]*C.q[0]+S.q[1]*C.q[1]+S.q[2]*C.q[2]+S.q[3]*C.q[3],k=F<0?-1:1,D=S.q.map((O,$)=>dt(O,C.q[$]*k,L)),G=Math.hypot(...D);return D.map(O=>O/G)})()}),b=null;return n.crown=S=>{let C,L=S-u.lift;if(S<u.lift-.12)C=Vn(f);else{let F={p:[h.pos.x[0]+.12*Math.sin(h.yaw),h.pos.x[1]-.22*Math.cos(h.yaw),a+3.02+.05*Math.sin(S*8)],q:E(0,.1*Math.sin(S*7),0)},k={p:[-1.57-.5*(S<u.on?.45:x(Math.min(S,u.slip))),-.42+.03*p(S)*d(S),4.12+.12*Math.sin(S*4.3)*d(S)+.015*p(S*1.3)*d(S)],q:E(.16*Math.sin(S*6.1)*d(S),.28*x(Math.max(u.on,Math.min(S,u.slip)))+.05*p(S)*d(S),.35*Math.sin(S*3.7)*d(S))};if(S<u.on)C=T(T(Vn(f),F,N(u.lift-.12,u.lift+.42,S)),k,N(u.see+.05,u.on,S));else if(S<u.slip)C=k;else{let D=S-u.slip,G=f.pos.x[0],O={p:[G-.62*Math.cos(0)+0,f.pos.x[1],2.79+1.75],q:E(0,-.4,0)},$={p:[G,f.pos.x[1]-.18,2.79+3.25],q:E(-.1,0,0)},q=Vn(f,.02,-.24,.05);C=D<.55?T(k,O,N(0,.35,D)):D<1.35?T(O,$,N(.55,1.3,D)):T($,q,N(1.4,1.92,D))}}return n.cr=C,C},n.cr=null,n.crown.first=1,n.T=u,n}var ee=Math.sin,rv=Math.PI/2,Wu=.485/.8,ov=Math.hypot;var je=i=>({L:i(1),R:i(-1)}),Vo=Wu,qi=3.72/.8,bl=i=>/^(carol|keith)$/.test(i),ku={jamie:9,lewis:8,natalie:7,kirstie:6,kerry:5,graham:4,tsering:3,keith:2,carol:1},Bo=(i,t)=>({p:[t*(.8+.05*ee(i*9)),-.26,.98+.07*ee(i*9+t)],d:[t*.25,-.1,1],n:[0,-1,0],c:.05,e:[t,.2,-.2],k:13}),zo=(i,t=0)=>.13*Math.abs(ee(i*8.6+t)),Vu=(i,t)=>({p:[t*.34,-.02+.03*ee(i*19+t),1.46],d:[-t*.85,-.15,.35],n:[-t*.2,0,-1],c:.15,e:[t,-.3,.2],k:22}),av=(i,t)=>({p:[t*.13+.05*ee(i*13)*t,-.7,.62+.07*ee(i*13+1)],d:[-t*.3,.1,.95],n:[0,1,0],c:.15,e:[t,-.1,-.4],k:24}),Hu={graham:"armsfolded",jamie:"biglaugh",lewis:"point",natalie:"clap",kirstie:"cheer",kerry:"laugh",tsering:"clap",keith:"armsfolded",carol:"clap"},Gu={graham:"armsfolded",jamie:"idle2",lewis:"talk3",natalie:"wave",kirstie:"talk2",kerry:"idle3",tsering:"idle3",keith:"idle1",carol:"idle3"},ko=class extends wi{constructor(t,e){super(t,{bare:1}),this.flat=1;let n=this.T={KE:1e9,...e.T};this.l=e.l,this.w=e.w,this.say=e.say||{},this.mode="team",this.t0=n.B-.1,this.t=this.t0,this.t1=n.D+27,this.P={},this.cr={p:[0,-.4,5.7],q:[0,0,0,1]},this.crown=[],this.balls=[],this.cues=[],this.dz=[],this.rest=[],this.who={};let s=n.C;this.lean_=Ie([[s,0],[s+1.1,.55],[s+2.3,-.65],[s+3.5,.85],[s+4.6,-.92],[s+5.5,.62],[s+6.2,-.55],[s+6.8,.3],[s+7.3,-.12],[s+7.8,0]]),this.hit=n.D+.62,e.l.forEach((r,a)=>this.camp(r,a))}lean(t){let{C:e,D:n}=this.T;if(t<e){let a=t-this.T.B-12.2;return .05*ee(t*1.3)*N(this.T.B+4,this.T.B+5,t)+(a>0?.3*ee(a*5.2)*Math.exp(-a*1.3)*N(0,.25,a):0)*(1-N(e-.6,e,t))}if(t<n)return this.lean_(Math.min(t,e+7.8))+.03*ee(t*23)*N(e+7.6,e+8,t);if(this.w<0)return .04*ee((t-n)*9)*Math.exp(-(t-n)*2);let s=this.w===0?-1:1,r=t-n;return s*(1-Math.exp(-r*7)*Math.cos(r*13)*1)*1.12}loses(t){return this.w<0||this.w!==t}camp(t,e){let n=this.T,s=e?1:-1,r=this,a=(_,g)=>({end:()=>r.t>=_-1e-6,g:(y,w)=>g(r.t,y,w)}),o=t.filter(bl),c=t.filter(_=>!bl(_)).sort((_,g)=>ku[_]-ku[g]),l=c.length,h=this.loses(e),f=Math.ceil(l/2),u=c.slice(0,f),m=c.slice(f),v=[];for(let _=0;_<l;_++)v.push(_%2?m[_>>1]:u[_>>1]);let x=Math.min(1.36,3.5/Math.max(1,l-1)),p=Math.min(qi+.12,5.75-(l-1)/2*x),d={};v.forEach((_,g)=>{let y=p+(g-(l-1)/2)*x;d[_]=[s*y,g%2?-1.15:-2.15]}),o.forEach((_,g)=>d[_]=[s*(1.25+(o.length-1-g)*(o.includes("keith")?1.36:1.05)),-2.75]),[...v,...o].forEach((_,g)=>{let y="R"+(e?"n":"m")+g,w=d[_],M=bl(_),A=o.indexOf(_)===1?-s:s,E=n.B+.15+.28*(t.length-1-g%t.length)*.8+(e?.15:0),T=g*1.37+e*.7,b=-s*.42,S=this.say[_]??1.6+g*.6;this.who[y]={k:_,s:e,v:M,say:n.D+S,h:A<0?"haR":"haL"},(this.spot||={})[y]=w;let C=()=>[s*qi*.94,-4.6,5.7],L=O=>Math.max(0,this.lean(O)*(e?-1:1)),F=O=>Math.max(0,-this.lean(O)*(e?-1:1)),k=[A*(_==="keith"?.8:.72)+(o.length>1?s*.42:0),-3.35],D=[{end:O=>ov(O.pos.x[0]-w[0],O.pos.x[1]-w[1])<.13,g:O=>({to:w,spd:M?2.3:e?2.9:3.1,fc:e?"smile":"sly",...!e&&!M?{lean:[-.08,0,0],high:1.4}:{},...e&&g%2===0?{L:null,R:{p:[-.84+.1*ee(O*8),-.36,.74],d:[-.1-.5*ee(O*8-.7),-.1,1],n:[0,-1,0],c:.03,e:[-1,.25,-.6],k:14}}:{}})},a(n.C,(O,$)=>{let q=n.B+3.6,nt=n.B+12.1+.05*g,lt=O-n.B-10.2-.06*g,it=O+T,W=O>q&&O<q+2||O>nt&&O<nt+2.3,K=lt>0&&lt<1.75,at=K?_==="graham"?{fc:"smile",...je(te.hip)}:M?xe.clap.g(O+T):{...je(st=>Bo(O+g*.13,st)),cr:zo(O,g),fc:"laugh"}:W?{look:C(),fc:O<q+.9||O>nt&&_!=="graham"?"shock":"smile",lean:[-.12,0,0]}:Math.floor(it/3.1)%2?xe[Gu[_]].g(it):{fc:e?"smile":"sly",...e?{L:{p:[.1,-.46,-.3],d:[-.9,-.3,0],n:[0,1,0],c:.35},R:{p:[-.06,-.52,-.27],d:[.9,-.2,.05],n:[0,1,0],c:.35}}:je(te.hip)};return{to:w,face:W?b*.5:b*(1.2+.5*ee(it*.7)),spd:1.5,...at,look:W?C():at.look??null}}),...M?[a(n.C+4.4,(O,$)=>({to:w,face:b,spd:1.5,...L(O)>.45?{fc:"shock",lean:[-.1,0,0],L:te.hip(1)}:xe[Gu[_]].g(O+T),look:C()})),a(n.C+6,(O,$)=>({to:k,spd:2.4,fc:"smile",look:O<n.C+4.9?[s*.4,-9,3.2]:null})),a(n.D+.05,(O,$)=>({to:k,spd:2,face:A*.12,fc:"smile",look:O>n.C+7?[-A*1.2,-6,3.3]:null,...this.brolly(A)}))]:[a(n.D,(O,$)=>{let q=L(O),nt=F(O),lt=.5+.5*ee(O*3+g);return O>n.C+7.3?{to:w,face:b*.3,spd:1.5,look:C(),fc:_==="graham"?"smile":"shock",cr:.16*N(n.C+7.3,n.C+7.8,O),lean:[-.1,.03*ee(O*31+g),0],..._==="graham"?{L:null}:je(W=>({p:[W*.18,-.56,.4+.02*ee(O*30+W)],d:[-W*.2,-.2,1],n:[-W,0,0],c:.6,e:[W,.1,-.3]}))}:q>.28?_==="graham"?{to:w,face:b*.4,look:C(),spd:1.5,fc:"smile",lean:[-.12,0,0]}:{to:w,face:b*.4,spd:1.5,cr:.38*N(.28,.7,q),lean:[.22*q,.06*ee(O*17+g),0],fc:"shock",look:q<.5?C():null,...je(W=>Vu(O,W))}:nt>.22?{...xe[Hu[_]].g(O+T),to:w,face:-s*.95,spd:1.5,look:null,cr:Hu[_]==="armsfolded"?0:zo(O,g)*.6}:{to:w,face:b*.6,spd:1.5,look:C(),fc:"talk"}})],...h?this.snowed(_,g,e,M?A:s,w,k,M,a,T):this.wins(_,g,e,M?A:s,w,k,M,a,T,S)],G=new dn({x:s*(9+.4*g),y:-1.4-.5*(g%2),yaw:-s*rv,h:()=>Wu,rig:this.rig.of(_),seed:g*1.7+e*5+1,st:yl[_]||{}});this.P[y]={a:G,k:_,list:D,i:-1,s0:0,m:null,on:E,F:new Float32Array(Math.ceil((this.t1-E)/Ae+2)*ke),n:0}})}brolly(t,e={}){return{R:null,L:null,[t<0?"R":"L"]:{p:[t*.3,-.52,.22],d:[0,-.25,1],n:[-t,0,0],c:.92,t:.9,e:[t*.8,.3,-.6],k:20},...e.other?{[t<0?"L":"R"]:e.other}:{}}}snowed(t,e,n,s,r,a,o,c,l){let h=this.T,f=this.hit,u=f+1.25+.38*e,m=this;if(o)return[c(f+1.9,(x,p)=>({to:a,spd:1,face:s*.12,fc:x<f+.5?"smile":"laugh",look:x>f+.3?[s*qi,-1.5,2]:null,...this.brolly(s)})),c(1e9,(x,p)=>({to:a,spd:1,face:s*(.12+.5*(ee(x*.7)>.2)),fc:"laugh",nod:.05*ee(x*3),...this.brolly(s,{other:ee(x*.9)>.55&&x<h.D+14?{p:[-s*.36,-.62,.34+.05*ee(x*8)],d:[-s*.1,-.5,.8],n:[s*.5,0,.2],c:.85,ix:1,k:16}:void 0})}))];let v=t==="graham";return[c(f,(x,p)=>({to:r,face:0,spd:1,fc:"shock",cr:.3*N(0,.3,p),lean:[v?0:.25*N(.1,.4,p),0,0],look:p<.3?[r[0],-2.5,6]:null,...v?{}:je(d=>Vu(x,d))})),c(u,(x,p)=>({to:r,face:0,spd:1,fc:"blink",cr:.62*Math.exp(-Math.max(0,p-.5)*1.1),lean:[.34*Math.exp(-p*1.2),.05*ee(x*29+e),0],nod:.18,...je(d=>({p:[d*.3,-.34,.05],d:[-d*.3,-.6,.1],c:.4,k:20}))})),c(u+.9,(x,p)=>({to:r,face:0,spd:1,cr:.12*(1-N(0,.5,p)),fc:v?"smile":p<.35?"blink":"shock",lean:[-.06,v?0:.16*ee(p*27)*(1-N(.5,.9,p)),v?0:.5*ee(p*24)*(1-N(.5,.9,p))],tilt:v?0:.22*ee(p*25+1)*(1-N(.5,.9,p)),...je(v?te.hip:d=>({p:[d*.72,-.3,.1+.16*ee(p*20+d)],d:[d*.8,-.3,.2],n:[0,0,-1],c:.05,k:18}))})),c(u+2.1,(x,p)=>v?{to:r,face:0,spd:1,fc:"smile",...je(te.hip)}:{to:r,face:0,spd:1,fc:p<.7?"blink":"talk",nod:.05,...je(d=>p<.75?av(x,d):null)}),c(u+4.2,(x,p)=>({to:r,face:(e%2?-1:1)*.75,spd:1,fc:p<.6?"shock":"laugh",look:null,...v?{fc:"smile",...je(te.hip)}:p<.6?{}:xe[e%2?"biglaugh":"laugh"].g(x+l)})),c(1e9,(x,p)=>{let d=Math.floor((x+l)/3.4)%3;return{to:r,face:-s*(d===1?.75:.35),spd:1,...v?{fc:"smile",...xe.clap.g(x),cr:0}:d===0?xe.clap.g(x+l):d===1?xe.clap.g(x):xe.laugh.g(x+l)}})]}wins(t,e,n,s,r,a,o,c,l,h){let f=this.T,u=f.D+h,m=o?a:[r[0]*.96,r[1]-.55],v=x=>({...je(p=>Bo(x+e*.13,p)),cr:zo(x,e),fc:Math.floor(x*1.1+e*.7)%3?"laugh":e%2?"shout":"smile"});return o?[c(u-.1,(x,p)=>({to:a,spd:1,face:s*.12,fc:"laugh",...this.brolly(s,{other:Bo(x,-s)})})),c(1e9,(x,p)=>({to:a,spd:1,face:s*(.1+.45*(ee(x*.7)>.3)),fc:x<u+2.4?"laugh":"smile",nod:x<u+1.4?.3*ee(Math.PI*ae(p/1.2)):.04*ee(x*2.4),...this.brolly(s,{other:ee(x*.8+1)>.2||x<u+2.2?{p:[-s*(.8+.1*ee(x*8.5)),-.36,.74],d:[-s*(.05+.55*ee(x*8.5-.7)),-.1,1],n:[0,-1,0],c:.03,e:[-s,.25,-.6],k:14}:void 0})}))]:[c(u-.15,(x,p)=>({to:r,face:0,spd:2,...v(x)})),c(u+1.5,(x,p)=>({to:m,face:0,spd:2.6,...t==="graham"?{fc:"smile",lean:[.55*ee(Math.PI*ae((p-.25)/1.1)),0,0],L:{p:[-.1,-.42,-.18],d:[-1,-.1,0],n:[0,1,0],c:.15}}:p<.35?{fc:"laugh"}:{fc:"laugh",cr:zo(x,e),...je(d=>Bo(x,d))}})),c(f.D+9.5,(x,p)=>({to:r,face:0,spd:1.8,...e%2?xe.clap.g(x+l):v(x)})),c(1e9,(x,p)=>{let d=(Math.floor((x+l)/2.8)+e)%4;return{to:r,face:d===2?-s*.8:0,spd:1.4,...t==="graham"?d%2?xe.clap.g(x):{fc:"smile",...je(te.hip)}:d===0?v(x):d===1?xe.clap.g(x):d===2?xe.laugh.g(x):{fc:"smile",R:{p:[-(.84+.1*ee(x*8.5)),-.36,.74],d:[-(.05+.55*ee(x*8.5-.7)),-.1,1],n:[0,-1,0],c:.03,e:[-1,.25,-.6],k:14}}}})]}times(){return null}crownAt(){return null}off(t){return t}};var Ve=i=>{let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)},de=Math.sin,wl=Vo*fe,oi=qi*fe,cv=9,ai=(i,t,e=0,n={})=>new Rn({color:new Zt(i),roughness:t,metalness:e,...n}),Xu=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new po(n);return s.colorSpace=qe,s.anisotropy=8,s},ci=(i,t,e,n,s,r=5)=>{let a=new fn(i,r*10,r*7),o=a.attributes.position,c=new B;for(let l=0;l<o.count;l++){c.fromBufferAttribute(o,l);let h=c.clone().normalize(),f=1+.1*de(h.x*5+s)*de(h.y*4+s*2)+.07*de(h.z*7+h.x*6+s*3)+.035*de(h.x*15+h.y*13+s);o.setXYZ(l,c.x*f*t,c.y*f*e,c.z*f*n)}return a.computeVertexNormals(),a},Ho=class{constructor(t,e="ShowTitle,Georgia,serif"){let n=this.g=new De;this.gold=ai(16757542,.27,.72,{emissive:11035656,emissiveIntensity:.55}),this.snowM=ai(15988735,.85,0,{emissive:9413840,emissiveIntensity:.2}),this.wht=ai(16249060,.45);let s=this.gold,r=(d,_,g=[0,0,0],y)=>{let w=new ge(d,_);return w.position.set(...g),y&&w.rotation.set(...y),w.castShadow=w.receiveShadow=!0,w};this.mesh=r;let a=this.hang=new De;n.add(a);let o=this.beam=new De;a.add(o);let c=Xu(64,512,(d,_,g)=>{d.fillStyle="#fbf3e6",d.fillRect(0,0,_,g);for(let y=-2;y<14;y++){let w=y*g/8;d.fillStyle=y%2?"#0f6b3a":"#c0161c",d.beginPath(),d.moveTo(0,w),d.lineTo(_,w+g/8),d.lineTo(_,w+g/8+g/17),d.lineTo(0,w+g/17),d.fill()}});c.wrapS=c.wrapT=Zs,c.repeat.set(1,2),o.add(r(new zn(.125,.125,oi*2+.42,40,1),new Rn({map:c,roughness:.28}),[0,0,0],[0,0,Math.PI/2]));for(let d of[-1,1])o.add(r(new fn(.2,32,20),s,[d*(oi+.3),0,0])),o.add(r(new zn(.155,.155,.14,40),s,[d*oi,0,0],[0,0,Math.PI/2])),o.add(r(new zn(.155,.155,.1,40),s,[d*.52,0,0],[0,0,Math.PI/2]));for(let d=0;d<9;d++){let _=(d-4)*.72+.1*de(d*3);Math.abs(_)<.55||o.add(r(ci(.2,1.7,.7,.42,d),this.snowM,[_,0,.115]))}let l=new bs;for(let d=0;d<10;d++){let _=d*Math.PI/5+Math.PI/2,g=d%2?.17:.4;l[d?"lineTo":"moveTo"](Math.cos(_)*g,de(_)*g)}l.closePath();let h=this.hub=new De;a.add(h),h.add(r(new zn(.5,.5,.12,64),ai(9178900,.35,.05),[0,-.12,0])),h.add(r(new En(.5,.055,16,64),s,[0,-.17,0],[Math.PI/2,0,0]));let f=new sr(l,{depth:.07,bevelEnabled:!0,bevelSize:.025,bevelThickness:.03,bevelSegments:4});h.add(r(f,s,[0,-.2,0],[Math.PI/2,0,0]));for(let d of[-1,1])a.add(r(new zn(.032,.032,9,10),ai(14267002,.8),[d*.2,.02,4.6]));a.add(r(new En(.13,.04,12,32),s,[0,0,.62],[Math.PI/2,0,0])),this.tub=[0,1].map(d=>{let _=new De,g=new De;a.add(_),_.add(g);let y=d?744498:11735834,w=.98,M=1.36,A=.74,E=[[0,-w],[.7,-w],[.735,-w+.03],[.8,-w*.55],[.86,-w*.12],[.875,0],[.83,0],[.8,-.1],[0,-.12]].map(q=>new yt(...q)),T=new yo(E,112);T.rotateX(Math.PI/2);{let q=T.attributes.position;for(let nt=0;nt<q.count;nt++){let lt=q.getX(nt),it=q.getY(nt),W=Math.atan2(it,lt),K=Math.hypot(lt,it),at=1-.012*Math.pow(Math.abs(de(W*14)),14);q.setX(nt,lt*at*M),q.setY(nt,it*at*A)}T.computeVertexNormals()}g.add(r(T,ai(y,.34,.04,{side:2})));let b=(q,nt,lt)=>{let it=r(new En(nt,lt,12,96),s,[0,0,q]);it.scale.set(M,A,1),g.add(it)};b(-w+.1,.755,.028),b(-.16,.862,.03);{let q=new En(.885,.1,16,120),nt=q.attributes.position;for(let lt=0;lt<nt.count;lt++){let it=nt.getX(lt),W=nt.getY(lt),K=nt.getZ(lt),at=Math.atan2(W,it),st=1+.028*de(at*23+K*20)+.02*de(at*41+d);nt.setXYZ(lt,it*st*M,W*st*A,K*(1+.12*de(at*17)))}q.computeVertexNormals(),g.add(r(q,ai(16512750,.95)))}let S=Xu(1024,400,(q,nt,lt)=>{let it=t[d],W=300;q.font=`900 ${W}px ${e}`;let K=q.measureText(it).width;K>nt*.85&&(W*=nt*.85/K),q.font=`900 ${W}px ${e}`,q.textAlign="center",q.textBaseline="middle",q.lineJoin="round",q.strokeStyle="rgba(40,8,4,.85)",q.lineWidth=W*.12,q.strokeText(it,nt/2,lt*.53);let at=q.createLinearGradient(0,lt*.2,0,lt*.85);at.addColorStop(0,"#fffdf2"),at.addColorStop(1,"#ffe3a0"),q.fillStyle=at,q.fillText(it,nt/2,lt*.53)}),C=.8,L=48,F=1.06,k=new Bn(1,1,L,1),D=k.attributes.position;for(let q=0;q<D.count;q++){let nt=D.getX(q)*2*F,lt=D.getY(q)*C-.55,it=dt(.8,.86,ae((lt+.86*.55)/.4,-.6,1))+.018;D.setXYZ(q,de(nt)*it*M,-Math.cos(nt)*it*A,lt)}k.computeVertexNormals();let G=r(k,new Rn({map:S,transparent:!0,roughness:.4,emissive:16777215,emissiveMap:S,emissiveIntensity:.32,side:2}));G.castShadow=!1,G.renderOrder=2,g.add(G);let O=new De;g.add(O),O.add(r(ci(.8,M*1.02,A*1,.52,d*7+1,6),this.snowM,[0,0,.06]));for(let q=0;q<7;q++)O.add(r(ci(.24,1.2,1,.8,q+d*9),this.snowM,[(q-3)*.27*M,-.12+.22*de(q*2.7),.3+.1*Ve(q+d*5)-.05*Math.abs(q-3)]));let $=[-1,1].map(q=>{let nt=r(new zn(.026,.026,1,10),s);_.add(nt);let lt=r(new fn(.07,16,12),s,[q*.94*M,0,.02]);return _.add(lt),nt});return{g:_,b:g,sn:O,ch:$,w:M}});let u=this.N=900,m=ci(1,1.15,.9,.8,5,2),v=this.im=new js(m,this.snowM,u*2);v.castShadow=!0,v.frustumCulled=!1,n.add(v);let x=new bs;for(let d=0;d<10;d++){let _=d*Math.PI/5+Math.PI/2,g=d%2?.44:1;x[d?"lineTo":"moveTo"](Math.cos(_)*g,de(_)*g)}x.closePath();let p=this.NG=90;this.ig=new js(new sr(x,{depth:.22,bevelEnabled:!0,bevelSize:.08,bevelThickness:.08,bevelSegments:2}),this.gold,p),this.ig.frustumCulled=!1,this.ig.castShadow=!0,n.add(this.ig),this.pile=[null,null],this.um={},this.cap={}}drift(t,e){let n=this.pile[t];if(n&&(this.g.remove(n),n.geometry.dispose()),!e.length){this.pile[t]=null;return}let s=150,r=70,a=t?1:-1,o=e.map(_=>Math.abs(_[0])*fe),c=Math.min(...o)-1.15,l=Math.min(Math.max(...o)+.72,4.32),h=new Bn(l-c,3.3,s,r),f=h.attributes.position,u=e.map(_=>[Math.abs(_[0])*fe,_[1]*fe]),m=(_,g)=>.5*de(_*2.1+g*1.3+t*4)+.3*de(_*4.7-g*3.1+t)+.17*de(_*9.1+g*8.3)+.09*de(_*19-g*17)+.05*de(_*37+g*31),v=[],x=(c+l)/2,p=(l-c)/2-.03;for(let _=0;_<f.count;_++){let g=f.getX(_)+(c+l)/2,y=f.getY(_)-1.45,w=0;for(let[T,b]of u){let S=Math.hypot((g-T)/1.05,(y-b+.16)/.95);w+=Math.exp(-S*S*1.7)}let M=Math.hypot((g-x)/p,(y+1.42)/1.42),A=ae(1-Math.pow(M,3.2)+.1*m(g*.8,y*.8)),E=(1.15*(1-Math.exp(-w*1.35))+.1)*Math.pow(A,.62)+.085*m(g,y)*N(0,.3,A);v.push(E*N(0,.16,A)),f.setXYZ(_,a*g,y,v[_]-.02)}{let _=[...h.index.array],g=[];for(let y=0;y<_.length;y+=3)(v[_[y]]>.012||v[_[y+1]]>.012||v[_[y+2]]>.012)&&g.push(_[y],_[y+1],_[y+2]);h.setIndex(g)}if(a<0){let _=h.index.array;for(let g=0;g<_.length;g+=3){let y=_[g];_[g]=_[g+1],_[g+1]=y}}h.computeVertexNormals();{let _=h.attributes.normal,g=new Float32Array(f.count*3);for(let y=0;y<f.count;y++){let w=ae(.5+.5*_.getZ(y)-.35*ae(-_.getY(y))+.9*m(a*f.getX(y)*1.6,f.getY(y)*1.6)*.35),M=N(0,.22,v[y]);g[y*3]=dt(.6,1,w)*dt(.72,1,M),g[y*3+1]=dt(.71,1,w)*dt(.8,1,M),g[y*3+2]=dt(.95,1,w)*dt(.95,1,M)}h.setAttribute("color",new be(g,3))}let d=this.pile[t]=this.mesh(h,this.bankM||(this.bankM=ai(15660031,.9,0,{vertexColors:!0,emissive:5926824,emissiveIntensity:.16})));for(let _=0;_<11;_++){let g=Ve(_+t*20),y=dt(c+.3,l-.3,g),w=Math.abs(g-.5)*2,M=-2.72+.75*w*w-.35*Ve(_+3),A=.04+.13*Math.pow(Ve(_+7),2);d.add(this.mesh(ci(A,1.2,1,.8,_,4),this.snowM,[a*y,M,A*.4]))}d.position.z=wl,d.visible=!1,this.g.add(d)}umbrella(t,e){if(this.um[t])return this.um[t];let n=new De,s=new De,r=8,a=10,o=9,c=[],l=[],h=[],f=new Zt(e),u=new Zt(16511974);for(let p=0;p<r;p++){let d=p%2?f:u,_=c.length/3;for(let g=0;g<=a;g++)for(let y=0;y<=o;y++){let w=g/a,M=(p+w)/r*2*Math.PI,A=y/o,E=1-.07*de(Math.PI*w)*A,T=de(A*1.32)/de(1.32)*E,b=.46*(Math.cos(A*1.32)-Math.cos(1.32))/(1-Math.cos(1.32))-.05*de(Math.PI*w)*A*A*-1;c.push(T*Math.cos(M),T*de(M),b),l.push(d.r,d.g,d.b)}for(let g=0;g<a;g++)for(let y=0;y<o;y++){let w=_+g*(o+1)+y,M=w+o+1;h.push(w,w+1,M,M,w+1,M+1)}}let m=new ze;m.setAttribute("position",new oe(c,3)),m.setAttribute("color",new oe(l,3)),m.setIndex(h),m.computeVertexNormals(),s.add(this.mesh(m,new Rn({vertexColors:!0,roughness:.6,side:2}))),n.add(s),n.add(this.mesh(new zn(.018,.018,1.62,12),this.gold,[0,0,-.36],[Math.PI/2,0,0])),n.add(this.mesh(new fn(.045,14,10),this.gold,[0,0,.5]));let v=this.mesh(new En(.085,.03,12,24,Math.PI),ai(5909010,.4),[.085,0,-1.17],[Math.PI/2,0,0]);v.rotation.set(-Math.PI/2,0,0),n.add(v);let x=this.mesh(ci(.52,1.25,1.25,.4,3,5),this.snowM,[0,0,.42]);return n.add(x),this.g.add(n),this.um[t]={g:n,c:s,sn:x}}at(t,e){let n=e.D,s=e.B,r=e.lean*.155,a=5.42,o=N(s+2.4,s+4.2,t),c=t>s+4.2?.1*Math.exp(-(t-s-4.2)*3.2)*de((t-s-4.2)*10):0,l=N(n+4.4,n+6.3,t);this.hang.position.set(0,-.95,a+(1-o)*5.2+c+l*5.4),this.hang.visible=t>s+2.3&&l<1,this.beam.rotation.y=-r;let h=Math.cos(r),f=de(r);this.tub.forEach((g,y)=>{let w=y?1:-1,M=w*oi*h,A=-(w*oi)*f*-1*-1,E=(y?1:-1)*oi*f,T=.05*de(t*2.3+y*2)+.06*de(t*5.1+y)*Math.min(1,Math.abs(e.lean));g.g.position.set(M,0,E-.92),g.g.rotation.y=T*.8;let b=t-n-.18,S=e.lose[y],C=S&&b>0?b<.34?1.95*N(0,.34,b):1.95-.3*Math.exp(-(b-.34)*2.4)*de((b-.34)*11)-.75*N(1.6,3.2,b):.05*de(t*3.1+y)*Math.min(1,Math.abs(e.lean));g.b.rotation.x=C,g.sn.visible=!(S&&b>.42),g.sn.scale.setScalar(S&&b>.2?1-.5*N(.2,.42,b):1),g.ch.forEach((L,F)=>{let k=F?1:-1,D=new B(k*.94*g.w,0,.02),G=new B(0,0,.9).applyAxisAngle(new B(0,1,0),-T*.8),O=G.clone().sub(D);L.position.copy(D).addScaledVector(O,.5),L.scale.y=O.length(),L.quaternion.setFromUnitVectors(new B(0,1,0),O.normalize())})});let u=new Yt,m=new ve,v=new B,x=new B,p=0,d=0,_=this.N;this.imp=[0,0];for(let g=0;g<2;g++){let y=g?1:-1,w=a-.92-1.12*.17*oi-.05;for(let M=0;M<_;M++){let A=M+g*_,E=0;if(e.lose[g]){let T=Ve(M*3+g),b=n+.36+.62*Math.pow(Ve(M+.3+g),1.3),S=t-b;if(S>0&&S<1.6){let C=y*(oi+(T-.5)*2.3+(Ve(M+.7)-.5)*1.3*S),L=-.5-1.1*Ve(M+.11),F=-1.15+L*S*.7+.75*(Ve(M+.5)-.5),k=w-.9*S-.5*cv*S*S*.92,D=wl+.75+.5*Ve(M+.9);k>D&&(E=(.025+.13*Math.pow(Ve(M+.2),3))*(1-.2*S),v.set(C,F,k),d=1)}}E?u.compose(v,m.setFromAxisAngle(new B(Ve(M),Ve(M+1),.5).normalize(),t*4+M),x.set(E*1.2,E,E)):u.makeScale(0,0,0),this.im.setMatrixAt(A,u)}}this.im.visible=!!d,d&&(this.im.instanceMatrix.needsUpdate=!0);{let g=0,y=e.w;if(y>=0&&t>n+.5&&t<n+6.5){let w=y?1:-1;for(let M=0;M<this.NG;M++){let A=n+.55+2.4*Ve(M+.4),E=t-A,T=a+.1+.9*E*.6-1.15*E*Math.min(1,E*.8)-.1*E*E;if(E>0&&T>wl+.04){v.set(w*(oi+(Ve(M)-.5)*4.2+.25*de(E*2+M)),-1.4-1.4*Ve(M+.6),T);let b=.085+.055*Ve(M+.8);u.compose(v,m.setFromEuler(new rn(E*(2+Ve(M)*3)+M,E*2.2+M,M)),x.set(b,b,b)),g=1}else u.makeScale(0,0,0);this.ig.setMatrixAt(M,u)}}this.ig.visible=!!g,g&&(this.ig.instanceMatrix.needsUpdate=!0)}this.pile.forEach((g,y)=>{if(!g)return;let w=t-n-.62;g.visible=e.lose[y]&&w>0,g.visible&&(g.scale.z=Math.max(.001,1.12*N(0,.5,w)*(1-.3*N(1.4,7,w))))})}capOn(t,e,n,s,r){let a=this.cap[t];a||(a=this.cap[t]=new De,a.add(this.mesh(ci(.4,1.12,1.05,.55,t.length+t.charCodeAt(1),5),this.snowM)),a.add(this.mesh(ci(.18,1.2,1,.8,4),this.snowM,[.2,-.08,.12])),a.add(this.mesh(ci(.15,1.1,1,.8,8),this.snowM,[-.2,.03,.1])),this.g.add(a)),a.visible=r>.02,a.visible&&(a.position.set(e[0]*fe,e[1]*fe,e[2]*fe),a.quaternion.copy(n),a.scale.set(fe*s*dt(.7,1,r),fe*s*dt(.7,1,r),fe*s*r))}hold(t,e,n,s,r){let a=this.umbrella(t,e);if(a.g.visible=!!n&&s>.01,!a.g.visible)return;a.g.position.set(n[0]*fe,n[1]*fe,n[2]*fe+.92),a.g.rotation.set(.05,n[3]||0,0);let o=dt(.1,.8,s);a.c.scale.set(o,o,dt(2,1,s)),a.sn.visible=r>.02,a.sn.scale.set(r,r,r)}end(){this.g.visible=!1}},lv=(i,t,e)=>[dt(i.x,t.x+Math.sign(i.x-t.x)*.42*e,.5),i.y,Math.max(i.z,t.z-.42*e)],hv={carol:817730,keith:12063771},qu=(i,t)=>{i.l.forEach((e,n)=>t.drift(n,i.loses(n)?Object.keys(i.who).filter(s=>i.who[s].s===n&&!i.who[s].v).map(s=>i.spot[s]):[]))},Yu=(i,t,e,n)=>{let s=i.T,r={},a=i.hit;for(let o in i.P){let c=i.who[o],l=i.at(o,n);r[o]=l,t.pose(c.k,l);let h=i.loses(c.s),f=l&&t.pp[c.k].rig,u=f&&f.o;if(c.v){let m=c.h==="haL"?1:-1,v=N(s.C+6.1,s.C+6.5,n);e.hold(o,hv[c.k]||12063771,l?[...lv(u[c.h],u.head,f.k),.07*Math.sin(n*1.7+c.s)+(m<0?-.05:.05)]:null,v,h?.75*N(a-.05,a+.3,n):0)}else if(h){let m=+o.slice(2),v=a+1.25+.38*m,x=u&&f.q.head,p=l&&u.head.clone().add(new B(0,.04,.93*f.k).applyQuaternion(x));e.capOn(o,p?p.toArray():[0,0,0],x||new ve,f?f.k:1,l?N(a-.02,a+.25,n)*(c.k==="graham"?1:dt(1,0,N(v+.05,v+.6,n))):0)}}return e.at(n,{B:s.B,D:s.D,lean:i.lean(n),lose:[i.loses(0),i.loses(1)],w:i.w}),e.g.visible=!0,r};return ef(uv);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
