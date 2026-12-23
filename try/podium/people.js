var PPL=(()=>{var qr=Object.defineProperty;var xh=Object.getOwnPropertyDescriptor;var yh=Object.getOwnPropertyNames;var Mh=Object.prototype.hasOwnProperty;var ks=(i,t)=>{for(var e in t)qr(i,e,{get:t[e],enumerable:!0})},Sh=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of yh(t))!Mh.call(i,s)&&s!==e&&qr(i,s,{get:()=>t[s],enumerable:!(n=xh(t,s))||n.enumerable});return i};var bh=i=>Sh(qr({},"__esModule",{value:!0}),i);var j0={};ks(j0,{AC:()=>hc,Actor:()=>_n,DT:()=>Se,M:()=>cc,Rig:()=>zr,SC:()=>Le,Show3:()=>Xr,TT:()=>ac,View:()=>kr,clip:()=>ch,curve:()=>Ce,lerp:()=>xt,sm:()=>N});var wh=0,_c=1,Th=2;var El=1,Ga=2,Un=3,Tn=0,Ze=1,gn=2,ei=0,qi=1,xc=2,yc=3,Mc=4,Ah=5,vi=100,Eh=101,Rh=102,Ch=103,Ih=104,Ph=200,Lh=201,Dh=202,Uh=203,Eo=204,Ro=205,Nh=206,Fh=207,Oh=208,Bh=209,zh=210,kh=211,Vh=212,Hh=213,Gh=214,Co=0,Io=1,Po=2,$i=3,Lo=4,Do=5,Uo=6,No=7,Rl=0,Wh=1,Xh=2,ni=0,qh=1,Yh=2,Zh=3,Jh=4,$h=5,Kh=6,Wa=7,Sc="attached",Qh="detached",Cl=300,Ki=301,Qi=302,Fo=303,Oo=304,Fr=306,Bo=1e3,yi=1001,zo=1002,en=1003,jh=1004;var Vs=1005;var bn=1006,Yr=1007;var Mi=1008;var zn=1009,Il=1010,Pl=1011,Ts=1012,Xa=1013,Si=1014,wn=1015,Ps=1016,qa=1017,Ya=1018,ji=1020,Ll=35902,Dl=1021,Ul=1022,ln=1023,Nl=1024,Fl=1025,Yi=1026,ts=1027,Ol=1028,Za=1029,Bl=1030,Ja=1031;var $a=1033,hr=33776,ur=33777,fr=33778,dr=33779,ko=35840,Vo=35841,Ho=35842,Go=35843,Wo=36196,Xo=37492,qo=37496,Yo=37808,Zo=37809,Jo=37810,$o=37811,Ko=37812,Qo=37813,jo=37814,ta=37815,ea=37816,na=37817,ia=37818,sa=37819,ra=37820,oa=37821,pr=36492,aa=36494,ca=36495,zl=36283,la=36284,ha=36285,ua=36286;var mr=2300,fa=2301,Zr=2302,bc=2400,wc=2401,Tc=2402;var tu=3200,eu=3201;var kl=0,nu=1,ti="",qe="srgb",rs="srgb-linear",Or="linear",ae="srgb";var Pi=7680;var Ac=519,iu=512,su=513,ru=514,Vl=515,ou=516,au=517,cu=518,lu=519,Ec=35044;var Rc="300 es",Fn=2e3,gr=2001,ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ue=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Jr=Math.PI/180,da=180/Math.PI;function os(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ue[i&255]+Ue[i>>8&255]+Ue[i>>16&255]+Ue[i>>24&255]+"-"+Ue[t&255]+Ue[t>>8&255]+"-"+Ue[t>>16&15|64]+Ue[t>>24&255]+"-"+Ue[e&63|128]+Ue[e>>8&255]+"-"+Ue[e>>16&255]+Ue[e>>24&255]+Ue[n&255]+Ue[n>>8&255]+Ue[n>>16&255]+Ue[n>>24&255]).toLowerCase()}function Ye(i,t,e){return Math.max(t,Math.min(e,i))}function hu(i,t){return(i%t+t)%t}function $r(i,t,e){return(1-e)*i+e*t}function vs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Xe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var te=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gt=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],f=n[7],h=n[2],m=n[5],g=n[8],v=s[0],p=s[3],d=s[6],M=s[1],_=s[4],x=s[7],E=s[2],b=s[5],R=s[8];return r[0]=a*v+o*M+c*E,r[3]=a*p+o*_+c*b,r[6]=a*d+o*x+c*R,r[1]=l*v+u*M+f*E,r[4]=l*p+u*_+f*b,r[7]=l*d+u*x+f*R,r[2]=h*v+m*M+g*E,r[5]=h*p+m*_+g*b,r[8]=h*d+m*x+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8];return e*a*u-e*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],f=u*a-o*l,h=o*c-u*r,m=l*r-a*c,g=e*f+n*h+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=f*v,t[1]=(s*l-u*n)*v,t[2]=(o*n-s*a)*v,t[3]=h*v,t[4]=(u*e-s*c)*v,t[5]=(s*r-o*e)*v,t[6]=m*v,t[7]=(n*c-l*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Kr.makeScale(t,e)),this}rotate(t){return this.premultiply(Kr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Kr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Kr=new Gt;function Hl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function vr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function uu(){let i=vr("canvas");return i.style.display="block",i}var Cc={};function Ss(i){i in Cc||(Cc[i]=!0,console.warn(i))}function fu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function du(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function pu(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Kt={enabled:!0,workingColorSpace:rs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ae&&(i.r=Bn(i.r),i.g=Bn(i.g),i.b=Bn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ae&&(i.r=Zi(i.r),i.g=Zi(i.g),i.b=Zi(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ti?Or:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Bn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ic=[.64,.33,.3,.6,.15,.06],Pc=[.2126,.7152,.0722],Lc=[.3127,.329],Dc=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uc=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Kt.define({[rs]:{primaries:Ic,whitePoint:Lc,transfer:Or,toXYZ:Dc,fromXYZ:Uc,luminanceCoefficients:Pc,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:Ic,whitePoint:Lc,transfer:ae,toXYZ:Dc,fromXYZ:Uc,luminanceCoefficients:Pc,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}});var Li,pa=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Li===void 0&&(Li=vr("canvas")),Li.width=t.width,Li.height=t.height;let n=Li.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Li}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=vr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Bn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Bn(e[n]/255)*255):e[n]=Bn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},mu=0,_r=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mu++}),this.uuid=os(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Qr(s[a].image)):r.push(Qr(s[a]))}else r=Qr(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Qr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var gu=0,nn=class i extends ii{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=yi,s=yi,r=bn,a=Mi,o=ln,c=zn,l=i.DEFAULT_ANISOTROPY,u=ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gu++}),this.uuid=os(),this.name="",this.source=new _r(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Cl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Bo:t.x=t.x-Math.floor(t.x);break;case yi:t.x=t.x<0?0:1;break;case zo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Bo:t.y=t.y-Math.floor(t.y);break;case yi:t.y=t.y<0?0:1;break;case zo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=Cl;nn.DEFAULT_ANISOTROPY=1;var de=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],f=c[8],h=c[1],m=c[5],g=c[9],v=c[2],p=c[6],d=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+v)<.1&&Math.abs(g+p)<.1&&Math.abs(l+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,x=(m+1)/2,E=(d+1)/2,b=(u+h)/4,R=(f+v)/4,C=(g+p)/4;return _>x&&_>E?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=b/n,r=R/n):x>E?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=b/s,r=C/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=R/r,s=C/r),this.set(n,s,r,e),this}let M=Math.sqrt((p-g)*(p-g)+(f-v)*(f-v)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(f-v)/M,this.z=(h-u)/M,this.w=Math.acos((l+m+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ma=class extends ii{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new nn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new _r(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends ma{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},xr=class extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ga=class extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ge=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],f=n[s+3],h=r[a+0],m=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f;return}if(o===1){t[e+0]=h,t[e+1]=m,t[e+2]=g,t[e+3]=v;return}if(f!==v||c!==h||l!==m||u!==g){let p=1-o,d=c*h+l*m+u*g+f*v,M=d>=0?1:-1,_=1-d*d;if(_>Number.EPSILON){let E=Math.sqrt(_),b=Math.atan2(E,d*M);p=Math.sin(p*b)/E,o=Math.sin(o*b)/E}let x=o*M;if(c=c*p+h*x,l=l*p+m*x,u=u*p+g*x,f=f*p+v*x,p===1-o){let E=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=E,l*=E,u*=E,f*=E}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],f=r[a],h=r[a+1],m=r[a+2],g=r[a+3];return t[e]=o*g+u*f+c*m-l*h,t[e+1]=c*g+u*h+l*f-o*m,t[e+2]=l*g+u*m+o*h-c*f,t[e+3]=u*g-o*f-c*h-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),f=o(r/2),h=c(n/2),m=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=h*u*f+l*m*g,this._y=l*m*f-h*u*g,this._z=l*u*g+h*m*f,this._w=l*u*f-h*m*g;break;case"YXZ":this._x=h*u*f+l*m*g,this._y=l*m*f-h*u*g,this._z=l*u*g-h*m*f,this._w=l*u*f+h*m*g;break;case"ZXY":this._x=h*u*f-l*m*g,this._y=l*m*f+h*u*g,this._z=l*u*g+h*m*f,this._w=l*u*f-h*m*g;break;case"ZYX":this._x=h*u*f-l*m*g,this._y=l*m*f+h*u*g,this._z=l*u*g-h*m*f,this._w=l*u*f+h*m*g;break;case"YZX":this._x=h*u*f+l*m*g,this._y=l*m*f+h*u*g,this._z=l*u*g-h*m*f,this._w=l*u*f-h*m*g;break;case"XZY":this._x=h*u*f-l*m*g,this._y=l*m*f-h*u*g,this._z=l*u*g+h*m*f,this._w=l*u*f+h*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],u=e[6],f=e[10],h=n+o+f;if(h>0){let m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(u-c)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(n>o&&n>f){let m=2*Math.sqrt(1+n-o-f);this._w=(u-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(o>f){let m=2*Math.sqrt(1+o-n-f);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+f-n-o);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ye(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let m=1-e;return this._w=m*a+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,o),f=Math.sin((1-e)*u)/l,h=Math.sin(e*u)/l;return this._w=a*f+this._w*h,this._x=n*f+this._x*h,this._y=s*f+this._y*h,this._z=r*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),u=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+c*l+a*f-o*u,this.y=n+c*u+o*l-r*f,this.z=s+c*f+r*u-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return jr.copy(this).projectOnVector(t),this.sub(jr)}reflect(t){return this.sub(jr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jr=new H,Nc=new ge,si=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,dn):dn.fromBufferAttribute(r,a),dn.applyMatrix4(t.matrixWorld),this.expandByPoint(dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Hs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Hs.copy(n.boundingBox)),Hs.applyMatrix4(t.matrixWorld),this.union(Hs)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,dn),dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_s),Gs.subVectors(this.max,_s),Di.subVectors(t.a,_s),Ui.subVectors(t.b,_s),Ni.subVectors(t.c,_s),Zn.subVectors(Ui,Di),Jn.subVectors(Ni,Ui),hi.subVectors(Di,Ni);let e=[0,-Zn.z,Zn.y,0,-Jn.z,Jn.y,0,-hi.z,hi.y,Zn.z,0,-Zn.x,Jn.z,0,-Jn.x,hi.z,0,-hi.x,-Zn.y,Zn.x,0,-Jn.y,Jn.x,0,-hi.y,hi.x,0];return!to(e,Di,Ui,Ni,Gs)||(e=[1,0,0,0,1,0,0,0,1],!to(e,Di,Ui,Ni,Gs))?!1:(Ws.crossVectors(Zn,Jn),e=[Ws.x,Ws.y,Ws.z],to(e,Di,Ui,Ni,Gs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Cn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Cn=[new H,new H,new H,new H,new H,new H,new H,new H],dn=new H,Hs=new si,Di=new H,Ui=new H,Ni=new H,Zn=new H,Jn=new H,hi=new H,_s=new H,Gs=new H,Ws=new H,ui=new H;function to(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ui.fromArray(i,r);let o=s.x*Math.abs(ui.x)+s.y*Math.abs(ui.y)+s.z*Math.abs(ui.z),c=t.dot(ui),l=e.dot(ui),u=n.dot(ui);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var vu=new si,xs=new H,eo=new H,bi=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):vu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xs.subVectors(t,this.center);let e=xs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(xs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(eo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xs.copy(t.center).add(eo)),this.expandByPoint(xs.copy(t.center).sub(eo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},In=new H,no=new H,Xs=new H,$n=new H,io=new H,qs=new H,so=new H,yr=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,In)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=In.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(In.copy(this.origin).addScaledVector(this.direction,e),In.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){no.copy(t).add(e).multiplyScalar(.5),Xs.copy(e).sub(t).normalize(),$n.copy(this.origin).sub(no);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Xs),o=$n.dot(this.direction),c=-$n.dot(Xs),l=$n.lengthSq(),u=Math.abs(1-a*a),f,h,m,g;if(u>0)if(f=a*c-o,h=a*o-c,g=r*u,f>=0)if(h>=-g)if(h<=g){let v=1/u;f*=v,h*=v,m=f*(f+a*h+2*o)+h*(a*f+h+2*c)+l}else h=r,f=Math.max(0,-(a*h+o)),m=-f*f+h*(h+2*c)+l;else h=-r,f=Math.max(0,-(a*h+o)),m=-f*f+h*(h+2*c)+l;else h<=-g?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-c),r),m=-f*f+h*(h+2*c)+l):h<=g?(f=0,h=Math.min(Math.max(-r,-c),r),m=h*(h+2*c)+l):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-c),r),m=-f*f+h*(h+2*c)+l);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),m=-f*f+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(no).addScaledVector(Xs,h),m}intersectSphere(t,e){In.subVectors(t.center,this.origin);let n=In.dot(this.direction),s=In.dot(In)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,s=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,s=(t.min.x-h.x)*l),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-h.z)*f,c=(t.max.z-h.z)*f):(o=(t.max.z-h.z)*f,c=(t.min.z-h.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,In)!==null}intersectTriangle(t,e,n,s,r){io.subVectors(e,t),qs.subVectors(n,t),so.crossVectors(io,qs);let a=this.direction.dot(so),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;$n.subVectors(this.origin,t);let c=o*this.direction.dot(qs.crossVectors($n,qs));if(c<0)return null;let l=o*this.direction.dot(io.cross($n));if(l<0||c+l>a)return null;let u=-o*$n.dot(so);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yt=class i{constructor(t,e,n,s,r,a,o,c,l,u,f,h,m,g,v,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,u,f,h,m,g,v,p)}set(t,e,n,s,r,a,o,c,l,u,f,h,m,g,v,p){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=u,d[10]=f,d[14]=h,d[3]=m,d[7]=g,d[11]=v,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Fi.setFromMatrixColumn(t,0).length(),r=1/Fi.setFromMatrixColumn(t,1).length(),a=1/Fi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let h=a*u,m=a*f,g=o*u,v=o*f;e[0]=c*u,e[4]=-c*f,e[8]=l,e[1]=m+g*l,e[5]=h-v*l,e[9]=-o*c,e[2]=v-h*l,e[6]=g+m*l,e[10]=a*c}else if(t.order==="YXZ"){let h=c*u,m=c*f,g=l*u,v=l*f;e[0]=h+v*o,e[4]=g*o-m,e[8]=a*l,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=m*o-g,e[6]=v+h*o,e[10]=a*c}else if(t.order==="ZXY"){let h=c*u,m=c*f,g=l*u,v=l*f;e[0]=h-v*o,e[4]=-a*f,e[8]=g+m*o,e[1]=m+g*o,e[5]=a*u,e[9]=v-h*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let h=a*u,m=a*f,g=o*u,v=o*f;e[0]=c*u,e[4]=g*l-m,e[8]=h*l+v,e[1]=c*f,e[5]=v*l+h,e[9]=m*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let h=a*c,m=a*l,g=o*c,v=o*l;e[0]=c*u,e[4]=v-h*f,e[8]=g*f+m,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-l*u,e[6]=m*f+g,e[10]=h-v*f}else if(t.order==="XZY"){let h=a*c,m=a*l,g=o*c,v=o*l;e[0]=c*u,e[4]=-f,e[8]=l*u,e[1]=h*f+v,e[5]=a*u,e[9]=m*f-g,e[2]=g*f-m,e[6]=o*u,e[10]=v*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_u,t,xu)}lookAt(t,e,n){let s=this.elements;return je.subVectors(t,e),je.lengthSq()===0&&(je.z=1),je.normalize(),Kn.crossVectors(n,je),Kn.lengthSq()===0&&(Math.abs(n.z)===1?je.x+=1e-4:je.z+=1e-4,je.normalize(),Kn.crossVectors(n,je)),Kn.normalize(),Ys.crossVectors(je,Kn),s[0]=Kn.x,s[4]=Ys.x,s[8]=je.x,s[1]=Kn.y,s[5]=Ys.y,s[9]=je.y,s[2]=Kn.z,s[6]=Ys.z,s[10]=je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],f=n[5],h=n[9],m=n[13],g=n[2],v=n[6],p=n[10],d=n[14],M=n[3],_=n[7],x=n[11],E=n[15],b=s[0],R=s[4],C=s[8],w=s[12],S=s[1],y=s[5],P=s[9],L=s[13],U=s[2],V=s[6],D=s[10],W=s[14],k=s[3],j=s[7],nt=s[11],gt=s[15];return r[0]=a*b+o*S+c*U+l*k,r[4]=a*R+o*y+c*V+l*j,r[8]=a*C+o*P+c*D+l*nt,r[12]=a*w+o*L+c*W+l*gt,r[1]=u*b+f*S+h*U+m*k,r[5]=u*R+f*y+h*V+m*j,r[9]=u*C+f*P+h*D+m*nt,r[13]=u*w+f*L+h*W+m*gt,r[2]=g*b+v*S+p*U+d*k,r[6]=g*R+v*y+p*V+d*j,r[10]=g*C+v*P+p*D+d*nt,r[14]=g*w+v*L+p*W+d*gt,r[3]=M*b+_*S+x*U+E*k,r[7]=M*R+_*y+x*V+E*j,r[11]=M*C+_*P+x*D+E*nt,r[15]=M*w+_*L+x*W+E*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],u=t[2],f=t[6],h=t[10],m=t[14],g=t[3],v=t[7],p=t[11],d=t[15];return g*(+r*c*f-s*l*f-r*o*h+n*l*h+s*o*m-n*c*m)+v*(+e*c*m-e*l*h+r*a*h-s*a*m+s*l*u-r*c*u)+p*(+e*l*f-e*o*m-r*a*f+n*a*m+r*o*u-n*l*u)+d*(-s*o*u-e*c*f+e*o*h+s*a*f-n*a*h+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],f=t[9],h=t[10],m=t[11],g=t[12],v=t[13],p=t[14],d=t[15],M=f*p*l-v*h*l+v*c*m-o*p*m-f*c*d+o*h*d,_=g*h*l-u*p*l-g*c*m+a*p*m+u*c*d-a*h*d,x=u*v*l-g*f*l+g*o*m-a*v*m-u*o*d+a*f*d,E=g*f*c-u*v*c-g*o*h+a*v*h+u*o*p-a*f*p,b=e*M+n*_+s*x+r*E;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/b;return t[0]=M*R,t[1]=(v*h*r-f*p*r-v*s*m+n*p*m+f*s*d-n*h*d)*R,t[2]=(o*p*r-v*c*r+v*s*l-n*p*l-o*s*d+n*c*d)*R,t[3]=(f*c*r-o*h*r-f*s*l+n*h*l+o*s*m-n*c*m)*R,t[4]=_*R,t[5]=(u*p*r-g*h*r+g*s*m-e*p*m-u*s*d+e*h*d)*R,t[6]=(g*c*r-a*p*r-g*s*l+e*p*l+a*s*d-e*c*d)*R,t[7]=(a*h*r-u*c*r+u*s*l-e*h*l-a*s*m+e*c*m)*R,t[8]=x*R,t[9]=(g*f*r-u*v*r-g*n*m+e*v*m+u*n*d-e*f*d)*R,t[10]=(a*v*r-g*o*r+g*n*l-e*v*l-a*n*d+e*o*d)*R,t[11]=(u*o*r-a*f*r-u*n*l+e*f*l+a*n*m-e*o*m)*R,t[12]=E*R,t[13]=(u*v*s-g*f*s+g*n*h-e*v*h-u*n*p+e*f*p)*R,t[14]=(g*o*s-a*v*s-g*n*c+e*v*c+a*n*p-e*o*p)*R,t[15]=(a*f*s-u*o*s+u*n*c-e*f*c-a*n*h+e*o*h)*R,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,u=a+a,f=o+o,h=r*l,m=r*u,g=r*f,v=a*u,p=a*f,d=o*f,M=c*l,_=c*u,x=c*f,E=n.x,b=n.y,R=n.z;return s[0]=(1-(v+d))*E,s[1]=(m+x)*E,s[2]=(g-_)*E,s[3]=0,s[4]=(m-x)*b,s[5]=(1-(h+d))*b,s[6]=(p+M)*b,s[7]=0,s[8]=(g+_)*R,s[9]=(p-M)*R,s[10]=(1-(h+v))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Fi.set(s[0],s[1],s[2]).length(),a=Fi.set(s[4],s[5],s[6]).length(),o=Fi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],pn.copy(this);let l=1/r,u=1/a,f=1/o;return pn.elements[0]*=l,pn.elements[1]*=l,pn.elements[2]*=l,pn.elements[4]*=u,pn.elements[5]*=u,pn.elements[6]*=u,pn.elements[8]*=f,pn.elements[9]*=f,pn.elements[10]*=f,e.setFromRotationMatrix(pn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Fn){let c=this.elements,l=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),h=(n+s)/(n-s),m,g;if(o===Fn)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===gr)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Fn){let c=this.elements,l=1/(e-t),u=1/(n-s),f=1/(a-r),h=(e+t)*l,m=(n+s)*u,g,v;if(o===Fn)g=(a+r)*f,v=-2*f;else if(o===gr)g=r*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Fi=new H,pn=new Yt,_u=new H(0,0,0),xu=new H(1,1,1),Kn=new H,Ys=new H,je=new H,Fc=new Yt,Oc=new ge,hn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],f=s[2],h=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ye(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ye(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Fc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Oc.setFromEuler(this),this.setFromQuaternion(Oc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";var Mr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},yu=0,Bc=new H,Oi=new ge,Pn=new Yt,Zs=new H,ys=new H,Mu=new H,Su=new ge,zc=new H(1,0,0),kc=new H(0,1,0),Vc=new H(0,0,1),Hc={type:"added"},bu={type:"removed"},Bi={type:"childadded",child:null},ro={type:"childremoved",child:null},Fe=class i extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new hn,n=new ge,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Yt},normalMatrix:{value:new Gt}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Oi.setFromAxisAngle(t,e),this.quaternion.multiply(Oi),this}rotateOnWorldAxis(t,e){return Oi.setFromAxisAngle(t,e),this.quaternion.premultiply(Oi),this}rotateX(t){return this.rotateOnAxis(zc,t)}rotateY(t){return this.rotateOnAxis(kc,t)}rotateZ(t){return this.rotateOnAxis(Vc,t)}translateOnAxis(t,e){return Bc.copy(t).applyQuaternion(this.quaternion),this.position.add(Bc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zc,t)}translateY(t){return this.translateOnAxis(kc,t)}translateZ(t){return this.translateOnAxis(Vc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Zs.copy(t):Zs.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pn.lookAt(ys,Zs,this.up):Pn.lookAt(Zs,ys,this.up),this.quaternion.setFromRotationMatrix(Pn),s&&(Pn.extractRotation(s.matrixWorld),Oi.setFromRotationMatrix(Pn),this.quaternion.premultiply(Oi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hc),Bi.child=t,this.dispatchEvent(Bi),Bi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bu),ro.child=t,this.dispatchEvent(ro),ro.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hc),Bi.child=t,this.dispatchEvent(Bi),Bi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,t,Mu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,Su,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),u=a(t.images),f=a(t.shapes),h=a(t.skeletons),m=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Fe.DEFAULT_UP=new H(0,1,0);Fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mn=new H,Ln=new H,oo=new H,Dn=new H,zi=new H,ki=new H,Gc=new H,ao=new H,co=new H,lo=new H,ho=new de,uo=new de,fo=new de,_i=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),mn.subVectors(t,e),s.cross(mn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){mn.subVectors(s,e),Ln.subVectors(n,e),oo.subVectors(t,e);let a=mn.dot(mn),o=mn.dot(Ln),c=mn.dot(oo),l=Ln.dot(Ln),u=Ln.dot(oo),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let h=1/f,m=(l*c-o*u)*h,g=(a*u-o*c)*h;return r.set(1-m-g,g,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Dn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Dn.x),c.addScaledVector(a,Dn.y),c.addScaledVector(o,Dn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return ho.setScalar(0),uo.setScalar(0),fo.setScalar(0),ho.fromBufferAttribute(t,e),uo.fromBufferAttribute(t,n),fo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ho,r.x),a.addScaledVector(uo,r.y),a.addScaledVector(fo,r.z),a}static isFrontFacing(t,e,n,s){return mn.subVectors(n,e),Ln.subVectors(t,e),mn.cross(Ln).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mn.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),mn.cross(Ln).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;zi.subVectors(s,n),ki.subVectors(r,n),ao.subVectors(t,n);let c=zi.dot(ao),l=ki.dot(ao);if(c<=0&&l<=0)return e.copy(n);co.subVectors(t,s);let u=zi.dot(co),f=ki.dot(co);if(u>=0&&f<=u)return e.copy(s);let h=c*f-u*l;if(h<=0&&c>=0&&u<=0)return a=c/(c-u),e.copy(n).addScaledVector(zi,a);lo.subVectors(t,r);let m=zi.dot(lo),g=ki.dot(lo);if(g>=0&&m<=g)return e.copy(r);let v=m*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(ki,o);let p=u*g-m*f;if(p<=0&&f-u>=0&&m-g>=0)return Gc.subVectors(r,s),o=(f-u)/(f-u+(m-g)),e.copy(s).addScaledVector(Gc,o);let d=1/(p+v+h);return a=v*d,o=h*d,e.copy(n).addScaledVector(zi,a).addScaledVector(ki,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Gl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},Js={h:0,s:0,l:0};function po(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Kt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Kt.workingColorSpace){if(t=hu(t,1),e=Ye(e,0,1),n=Ye(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=po(a,r,t+1/3),this.g=po(a,r,t),this.b=po(a,r,t-1/3)}return Kt.toWorkingColorSpace(this,s),this}setStyle(t,e=qe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){let n=Gl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bn(t.r),this.g=Bn(t.g),this.b=Bn(t.b),this}copyLinearToSRGB(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return Kt.fromWorkingColorSpace(Ne.copy(this),t),Math.round(Ye(Ne.r*255,0,255))*65536+Math.round(Ye(Ne.g*255,0,255))*256+Math.round(Ye(Ne.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.fromWorkingColorSpace(Ne.copy(this),e);let n=Ne.r,s=Ne.g,r=Ne.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=u<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=Kt.workingColorSpace){return Kt.fromWorkingColorSpace(Ne.copy(this),e),t.r=Ne.r,t.g=Ne.g,t.b=Ne.b,t}getStyle(t=qe){Kt.fromWorkingColorSpace(Ne.copy(this),t);let e=Ne.r,n=Ne.g,s=Ne.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Qn),this.setHSL(Qn.h+t,Qn.s+e,Qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qn),t.getHSL(Js);let n=$r(Qn.h,Js.h,e),s=$r(Qn.s,Js.s,e),r=$r(Qn.l,Js.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ne=new qt;qt.NAMES=Gl;var wu=0,ri=class extends ii{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wu++}),this.uuid=os(),this.name="",this.blending=qi,this.side=Tn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Eo,this.blendDst=Ro,this.blendEquation=vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=$i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ac,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pi,this.stencilZFail=Pi,this.stencilZPass=Pi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qi&&(n.blending=this.blending),this.side!==Tn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Eo&&(n.blendSrc=this.blendSrc),this.blendDst!==Ro&&(n.blendDst=this.blendDst),this.blendEquation!==vi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==$i&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ac&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Pi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Pi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Pi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},oi=class extends ri{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=Rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var we=new H,$s=new te,xe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ec,this.updateRanges=[],this.gpuType=wn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)$s.fromBufferAttribute(this,e),$s.applyMatrix3(t),this.setXY(e,$s.x,$s.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=vs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Xe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=vs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=vs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=vs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=vs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),n=Xe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),n=Xe(n,this.array),s=Xe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),n=Xe(n,this.array),s=Xe(s,this.array),r=Xe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ec&&(t.usage=this.usage),t}};var Sr=class extends xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var br=class extends xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Te=class extends xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Tu=0,cn=new Yt,mo=new Fe,Vi=new H,tn=new si,Ms=new si,Pe=new H,sn=class i extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tu++}),this.uuid=os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hl(t)?br:Sr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Gt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return cn.makeRotationFromQuaternion(t),this.applyMatrix4(cn),this}rotateX(t){return cn.makeRotationX(t),this.applyMatrix4(cn),this}rotateY(t){return cn.makeRotationY(t),this.applyMatrix4(cn),this}rotateZ(t){return cn.makeRotationZ(t),this.applyMatrix4(cn),this}translate(t,e,n){return cn.makeTranslation(t,e,n),this.applyMatrix4(cn),this}scale(t,e,n){return cn.makeScale(t,e,n),this.applyMatrix4(cn),this}lookAt(t){return mo.lookAt(t),mo.updateMatrix(),this.applyMatrix4(mo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vi).negate(),this.translate(Vi.x,Vi.y,Vi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Te(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Pe.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Pe),Pe.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Pe)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(tn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ms.setFromBufferAttribute(o),this.morphTargetsRelative?(Pe.addVectors(tn.min,Ms.min),tn.expandByPoint(Pe),Pe.addVectors(tn.max,Ms.max),tn.expandByPoint(Pe)):(tn.expandByPoint(Ms.min),tn.expandByPoint(Ms.max))}tn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Pe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Pe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Pe.fromBufferAttribute(o,l),c&&(Vi.fromBufferAttribute(t,l),Pe.add(Vi)),s=Math.max(s,n.distanceToSquared(Pe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xe(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let C=0;C<n.count;C++)o[C]=new H,c[C]=new H;let l=new H,u=new H,f=new H,h=new te,m=new te,g=new te,v=new H,p=new H;function d(C,w,S){l.fromBufferAttribute(n,C),u.fromBufferAttribute(n,w),f.fromBufferAttribute(n,S),h.fromBufferAttribute(r,C),m.fromBufferAttribute(r,w),g.fromBufferAttribute(r,S),u.sub(l),f.sub(l),m.sub(h),g.sub(h);let y=1/(m.x*g.y-g.x*m.y);isFinite(y)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(f,-m.y).multiplyScalar(y),p.copy(f).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(y),o[C].add(v),o[w].add(v),o[S].add(v),c[C].add(p),c[w].add(p),c[S].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,w=M.length;C<w;++C){let S=M[C],y=S.start,P=S.count;for(let L=y,U=y+P;L<U;L+=3)d(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let _=new H,x=new H,E=new H,b=new H;function R(C){E.fromBufferAttribute(s,C),b.copy(E);let w=o[C];_.copy(w),_.sub(E.multiplyScalar(E.dot(w))).normalize(),x.crossVectors(b,w);let y=x.dot(c[C])<0?-1:1;a.setXYZW(C,_.x,_.y,_.z,y)}for(let C=0,w=M.length;C<w;++C){let S=M[C],y=S.start,P=S.count;for(let L=y,U=y+P;L<U;L+=3)R(t.getX(L+0)),R(t.getX(L+1)),R(t.getX(L+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,m=n.count;h<m;h++)n.setXYZ(h,0,0,0);let s=new H,r=new H,a=new H,o=new H,c=new H,l=new H,u=new H,f=new H;if(t)for(let h=0,m=t.count;h<m;h+=3){let g=t.getX(h+0),v=t.getX(h+1),p=t.getX(h+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,p),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,p),o.add(u),c.add(u),l.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let h=0,m=e.count;h<m;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pe.fromBufferAttribute(t,e),Pe.normalize(),t.setXYZ(e,Pe.x,Pe.y,Pe.z)}toNonIndexed(){function t(o,c){let l=o.array,u=o.itemSize,f=o.normalized,h=new l.constructor(c.length*u),m=0,g=0;for(let v=0,p=c.length;v<p;v++){o.isInterleavedBufferAttribute?m=c[v]*o.data.stride+o.offset:m=c[v]*u;for(let d=0;d<u;d++)h[g++]=l[m++]}return new xe(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,f=l.length;u<f;u++){let h=l[u],m=t(h,n);c.push(m)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){let m=l[f];u.push(m.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],f=r[l];for(let h=0,m=f.length;h<m;h++)u.push(f[h].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,u=a.length;l<u;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wc=new Yt,fi=new yr,Ks=new bi,Xc=new H,Qs=new H,js=new H,tr=new H,go=new H,er=new H,qc=new H,nr=new H,me=class extends Fe{constructor(t=new sn,e=new oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){er.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],f=r[c];u!==0&&(go.fromBufferAttribute(f,t),a?er.addScaledVector(go,u):er.addScaledVector(go.sub(e),u))}e.add(er)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ks.copy(n.boundingSphere),Ks.applyMatrix4(r),fi.copy(t.ray).recast(t.near),!(Ks.containsPoint(fi.origin)===!1&&(fi.intersectSphere(Ks,Xc)===null||fi.origin.distanceToSquared(Xc)>(t.far-t.near)**2))&&(Wc.copy(r).invert(),fi.copy(t.ray).applyMatrix4(Wc),!(n.boundingBox!==null&&fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,fi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){let p=h[g],d=a[p.materialIndex],M=Math.max(p.start,m.start),_=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let x=M,E=_;x<E;x+=3){let b=o.getX(x),R=o.getX(x+1),C=o.getX(x+2);s=ir(this,d,t,n,l,u,f,b,R,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let p=g,d=v;p<d;p+=3){let M=o.getX(p),_=o.getX(p+1),x=o.getX(p+2);s=ir(this,a,t,n,l,u,f,M,_,x),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){let p=h[g],d=a[p.materialIndex],M=Math.max(p.start,m.start),_=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let x=M,E=_;x<E;x+=3){let b=x,R=x+1,C=x+2;s=ir(this,d,t,n,l,u,f,b,R,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),v=Math.min(c.count,m.start+m.count);for(let p=g,d=v;p<d;p+=3){let M=p,_=p+1,x=p+2;s=ir(this,a,t,n,l,u,f,M,_,x),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Au(i,t,e,n,s,r,a,o){let c;if(t.side===Ze?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Tn,o),c===null)return null;nr.copy(o),nr.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(nr);return l<e.near||l>e.far?null:{distance:l,point:nr.clone(),object:i}}function ir(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Qs),i.getVertexPosition(c,js),i.getVertexPosition(l,tr);let u=Au(i,t,e,n,Qs,js,tr,qc);if(u){let f=new H;_i.getBarycoord(qc,Qs,js,tr,f),s&&(u.uv=_i.getInterpolatedAttribute(s,o,c,l,f,new te)),r&&(u.uv1=_i.getInterpolatedAttribute(r,o,c,l,f,new te)),a&&(u.normal=_i.getInterpolatedAttribute(a,o,c,l,f,new H),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new H,materialIndex:0};_i.getNormal(Qs,js,tr,h.normal),u.face=h,u.barycoord=f}return u}var Vn=class i extends sn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],f=[],h=0,m=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Te(l,3)),this.setAttribute("normal",new Te(u,3)),this.setAttribute("uv",new Te(f,2));function g(v,p,d,M,_,x,E,b,R,C,w){let S=x/R,y=E/C,P=x/2,L=E/2,U=b/2,V=R+1,D=C+1,W=0,k=0,j=new H;for(let nt=0;nt<D;nt++){let gt=nt*y-L;for(let wt=0;wt<V;wt++){let lt=wt*S-P;j[v]=lt*M,j[p]=gt*_,j[d]=U,l.push(j.x,j.y,j.z),j[v]=0,j[p]=0,j[d]=b>0?1:-1,u.push(j.x,j.y,j.z),f.push(wt/R),f.push(1-nt/C),W+=1}}for(let nt=0;nt<C;nt++)for(let gt=0;gt<R;gt++){let wt=h+gt+V*nt,lt=h+gt+V*(nt+1),X=h+(gt+1)+V*(nt+1),K=h+(gt+1)+V*nt;c.push(wt,lt,K),c.push(lt,X,K),k+=6}o.addGroup(m,k,w),m+=k,h+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function es(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ve(i){let t={};for(let e=0;e<i.length;e++){let n=es(i[e]);for(let s in n)t[s]=n[s]}return t}function Eu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Wl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var Ru={clone:es,merge:Ve},Cu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Iu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,An=class extends ri{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cu,this.fragmentShader=Iu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=es(t.uniforms),this.uniformsGroups=Eu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},wr=class extends Fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=Fn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},jn=new H,Yc=new te,Zc=new te,He=class extends wr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=da*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Jr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return da*2*Math.atan(Math.tan(Jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(jn.x,jn.y).multiplyScalar(-t/jn.z),jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(jn.x,jn.y).multiplyScalar(-t/jn.z)}getViewSize(t,e){return this.getViewBounds(t,Yc,Zc),e.subVectors(Zc,Yc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Jr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Hi=-90,Gi=1,va=class extends Fe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new He(Hi,Gi,t,e);s.layers=this.layers,this.add(s);let r=new He(Hi,Gi,t,e);r.layers=this.layers,this.add(r);let a=new He(Hi,Gi,t,e);a.layers=this.layers,this.add(a);let o=new He(Hi,Gi,t,e);o.layers=this.layers,this.add(o);let c=new He(Hi,Gi,t,e);c.layers=this.layers,this.add(c);let l=new He(Hi,Gi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===gr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(f,h,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Tr=class extends nn{constructor(t,e,n,s,r,a,o,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:Ki,super(t,e,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},_a=class extends kn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Tr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:bn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vn(5,5,5),r=new An({name:"CubemapFromEquirect",uniforms:es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ze,blending:ei});r.uniforms.tEquirect.value=e;let a=new me(s,r),o=e.minFilter;return e.minFilter===Mi&&(e.minFilter=bn),new va(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},vo=new H,Pu=new H,Lu=new Gt,Nn=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=vo.subVectors(n,e).cross(Pu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(vo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Lu.getNormalMatrix(t),s=this.coplanarPoint(vo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},di=new bi,sr=new H,As=class{constructor(t=new Nn,e=new Nn,n=new Nn,s=new Nn,r=new Nn,a=new Nn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Fn){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],u=s[5],f=s[6],h=s[7],m=s[8],g=s[9],v=s[10],p=s[11],d=s[12],M=s[13],_=s[14],x=s[15];if(n[0].setComponents(c-r,h-l,p-m,x-d).normalize(),n[1].setComponents(c+r,h+l,p+m,x+d).normalize(),n[2].setComponents(c+a,h+u,p+g,x+M).normalize(),n[3].setComponents(c-a,h-u,p-g,x-M).normalize(),n[4].setComponents(c-o,h-f,p-v,x-_).normalize(),e===Fn)n[5].setComponents(c+o,h+f,p+v,x+_).normalize();else if(e===gr)n[5].setComponents(o,f,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),di.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),di.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(di)}intersectsSprite(t){return di.center.set(0,0,0),di.radius=.7071067811865476,di.applyMatrix4(t.matrixWorld),this.intersectsSphere(di)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(sr.x=s.normal.x>0?t.max.x:t.min.x,sr.y=s.normal.y>0?t.max.y:t.min.y,sr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(sr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Xl(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Du(i){let t=new WeakMap;function e(o,c){let l=o.array,u=o.usage,f=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,u),o.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){let u=c.array,f=c.updateRanges;if(i.bindBuffer(l,o),f.length===0)i.bufferSubData(l,0,u);else{f.sort((m,g)=>m.start-g.start);let h=0;for(let m=1;m<f.length;m++){let g=f[h],v=f[m];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++h,f[h]=v)}f.length=h+1;for(let m=0,g=f.length;m<g;m++){let v=f[m];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var wi=class i extends sn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,f=t/o,h=e/c,m=[],g=[],v=[],p=[];for(let d=0;d<u;d++){let M=d*h-a;for(let _=0;_<l;_++){let x=_*f-r;g.push(x,-M,0),v.push(0,0,1),p.push(_/o),p.push(1-d/c)}}for(let d=0;d<c;d++)for(let M=0;M<o;M++){let _=M+l*d,x=M+l*(d+1),E=M+1+l*(d+1),b=M+1+l*d;m.push(_,x,b),m.push(x,E,b)}this.setIndex(m),this.setAttribute("position",new Te(g,3)),this.setAttribute("normal",new Te(v,3)),this.setAttribute("uv",new Te(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Uu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nu=`#ifdef USE_ALPHAHASH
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
#endif`,Fu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ou=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ku=`#ifdef USE_AOMAP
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
#endif`,Vu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hu=`#ifdef USE_BATCHING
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
#endif`,Gu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yu=`#ifdef USE_IRIDESCENCE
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
#endif`,Zu=`#ifdef USE_BUMPMAP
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
#endif`,Ju=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$u=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ku=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ju=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ef=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,nf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,sf=`#define PI 3.141592653589793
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
} // validated`,rf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,of=`vec3 transformedNormal = objectNormal;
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
#endif`,af=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,uf="gl_FragColor = linearToOutputTexel( gl_FragColor );",ff=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,df=`#ifdef USE_ENVMAP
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
#endif`,pf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,mf=`#ifdef USE_ENVMAP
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
#endif`,gf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vf=`#ifdef USE_ENVMAP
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
#endif`,_f=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sf=`#ifdef USE_GRADIENTMAP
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
}`,bf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Af=`uniform bool receiveShadow;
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
#endif`,Ef=`#ifdef USE_ENVMAP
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
#endif`,Rf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,If=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lf=`PhysicalMaterial material;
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
#endif`,Df=`struct PhysicalMaterial {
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
}`,Uf=`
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
#endif`,Nf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ff=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Of=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wf=`#if defined( USE_POINTS_UV )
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
#endif`,Xf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$f=`#ifdef USE_MORPHTARGETS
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
#endif`,Kf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,td=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ed=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,id=`#ifdef USE_NORMALMAP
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
#endif`,sd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,od=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ad=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ld=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ud=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,md=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_d=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xd=`float getShadowMask() {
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
}`,yd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Md=`#ifdef USE_SKINNING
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
#endif`,Sd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bd=`#ifdef USE_SKINNING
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
#endif`,wd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Td=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ad=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ed=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rd=`#ifdef USE_TRANSMISSION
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
#endif`,Cd=`#ifdef USE_TRANSMISSION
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
#endif`,Id=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ld=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ud=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nd=`uniform sampler2D t2D;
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
}`,Fd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Od=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Bd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kd=`#include <common>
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
}`,Vd=`#if DEPTH_PACKING == 3200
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
}`,Hd=`#define DISTANCE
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
}`,Gd=`#define DISTANCE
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
}`,Wd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qd=`uniform float scale;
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
}`,Yd=`uniform vec3 diffuse;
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
}`,Zd=`#include <common>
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
}`,Jd=`uniform vec3 diffuse;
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
}`,$d=`#define LAMBERT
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
}`,Kd=`#define LAMBERT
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
}`,Qd=`#define MATCAP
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
}`,jd=`#define MATCAP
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
}`,tp=`#define NORMAL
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
}`,ep=`#define NORMAL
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
}`,np=`#define PHONG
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
}`,ip=`#define PHONG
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
}`,sp=`#define STANDARD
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
}`,rp=`#define STANDARD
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
}`,op=`#define TOON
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
}`,ap=`#define TOON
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
}`,cp=`uniform float size;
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
}`,lp=`uniform vec3 diffuse;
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
}`,hp=`#include <common>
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
}`,up=`uniform vec3 color;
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
}`,fp=`uniform float rotation;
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
}`,dp=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:Uu,alphahash_pars_fragment:Nu,alphamap_fragment:Fu,alphamap_pars_fragment:Ou,alphatest_fragment:Bu,alphatest_pars_fragment:zu,aomap_fragment:ku,aomap_pars_fragment:Vu,batching_pars_vertex:Hu,batching_vertex:Gu,begin_vertex:Wu,beginnormal_vertex:Xu,bsdfs:qu,iridescence_fragment:Yu,bumpmap_pars_fragment:Zu,clipping_planes_fragment:Ju,clipping_planes_pars_fragment:$u,clipping_planes_pars_vertex:Ku,clipping_planes_vertex:Qu,color_fragment:ju,color_pars_fragment:tf,color_pars_vertex:ef,color_vertex:nf,common:sf,cube_uv_reflection_fragment:rf,defaultnormal_vertex:of,displacementmap_pars_vertex:af,displacementmap_vertex:cf,emissivemap_fragment:lf,emissivemap_pars_fragment:hf,colorspace_fragment:uf,colorspace_pars_fragment:ff,envmap_fragment:df,envmap_common_pars_fragment:pf,envmap_pars_fragment:mf,envmap_pars_vertex:gf,envmap_physical_pars_fragment:Ef,envmap_vertex:vf,fog_vertex:_f,fog_pars_vertex:xf,fog_fragment:yf,fog_pars_fragment:Mf,gradientmap_pars_fragment:Sf,lightmap_pars_fragment:bf,lights_lambert_fragment:wf,lights_lambert_pars_fragment:Tf,lights_pars_begin:Af,lights_toon_fragment:Rf,lights_toon_pars_fragment:Cf,lights_phong_fragment:If,lights_phong_pars_fragment:Pf,lights_physical_fragment:Lf,lights_physical_pars_fragment:Df,lights_fragment_begin:Uf,lights_fragment_maps:Nf,lights_fragment_end:Ff,logdepthbuf_fragment:Of,logdepthbuf_pars_fragment:Bf,logdepthbuf_pars_vertex:zf,logdepthbuf_vertex:kf,map_fragment:Vf,map_pars_fragment:Hf,map_particle_fragment:Gf,map_particle_pars_fragment:Wf,metalnessmap_fragment:Xf,metalnessmap_pars_fragment:qf,morphinstance_vertex:Yf,morphcolor_vertex:Zf,morphnormal_vertex:Jf,morphtarget_pars_vertex:$f,morphtarget_vertex:Kf,normal_fragment_begin:Qf,normal_fragment_maps:jf,normal_pars_fragment:td,normal_pars_vertex:ed,normal_vertex:nd,normalmap_pars_fragment:id,clearcoat_normal_fragment_begin:sd,clearcoat_normal_fragment_maps:rd,clearcoat_pars_fragment:od,iridescence_pars_fragment:ad,opaque_fragment:cd,packing:ld,premultiplied_alpha_fragment:hd,project_vertex:ud,dithering_fragment:fd,dithering_pars_fragment:dd,roughnessmap_fragment:pd,roughnessmap_pars_fragment:md,shadowmap_pars_fragment:gd,shadowmap_pars_vertex:vd,shadowmap_vertex:_d,shadowmask_pars_fragment:xd,skinbase_vertex:yd,skinning_pars_vertex:Md,skinning_vertex:Sd,skinnormal_vertex:bd,specularmap_fragment:wd,specularmap_pars_fragment:Td,tonemapping_fragment:Ad,tonemapping_pars_fragment:Ed,transmission_fragment:Rd,transmission_pars_fragment:Cd,uv_pars_fragment:Id,uv_pars_vertex:Pd,uv_vertex:Ld,worldpos_vertex:Dd,background_vert:Ud,background_frag:Nd,backgroundCube_vert:Fd,backgroundCube_frag:Od,cube_vert:Bd,cube_frag:zd,depth_vert:kd,depth_frag:Vd,distanceRGBA_vert:Hd,distanceRGBA_frag:Gd,equirect_vert:Wd,equirect_frag:Xd,linedashed_vert:qd,linedashed_frag:Yd,meshbasic_vert:Zd,meshbasic_frag:Jd,meshlambert_vert:$d,meshlambert_frag:Kd,meshmatcap_vert:Qd,meshmatcap_frag:jd,meshnormal_vert:tp,meshnormal_frag:ep,meshphong_vert:np,meshphong_frag:ip,meshphysical_vert:sp,meshphysical_frag:rp,meshtoon_vert:op,meshtoon_frag:ap,points_vert:cp,points_frag:lp,shadow_vert:hp,shadow_frag:up,sprite_vert:fp,sprite_frag:dp},pt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},Sn={basic:{uniforms:Ve([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:Ve([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new qt(0)}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:Ve([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:Ve([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:Ve([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new qt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:Ve([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:Ve([pt.points,pt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:Ve([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:Ve([pt.common,pt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:Ve([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:Ve([pt.sprite,pt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distanceRGBA:{uniforms:Ve([pt.common,pt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distanceRGBA_vert,fragmentShader:Xt.distanceRGBA_frag},shadow:{uniforms:Ve([pt.lights,pt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};Sn.physical={uniforms:Ve([Sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var rr={r:0,b:0,g:0},pi=new hn,pp=new Yt;function mp(i,t,e,n,s,r,a){let o=new qt(0),c=r===!0?0:1,l,u,f=null,h=0,m=null;function g(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?e:t).get(_)),_}function v(M){let _=!1,x=g(M);x===null?d(o,c):x&&x.isColor&&(d(x,1),_=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(M,_){let x=g(_);x&&(x.isCubeTexture||x.mapping===Fr)?(u===void 0&&(u=new me(new Vn(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:es(Sn.backgroundCube.uniforms),vertexShader:Sn.backgroundCube.vertexShader,fragmentShader:Sn.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,b,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),pi.copy(_.backgroundRotation),pi.x*=-1,pi.y*=-1,pi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(pi.y*=-1,pi.z*=-1),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(pp.makeRotationFromEuler(pi)),u.material.toneMapped=Kt.getTransfer(x.colorSpace)!==ae,(f!==x||h!==x.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,f=x,h=x.version,m=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new me(new wi(2,2),new An({name:"BackgroundMaterial",uniforms:es(Sn.background.uniforms),vertexShader:Sn.background.vertexShader,fragmentShader:Sn.background.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Kt.getTransfer(x.colorSpace)!==ae,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||h!==x.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,f=x,h=x.version,m=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function d(M,_){M.getRGB(rr,Wl(i)),n.buffers.color.setClear(rr.r,rr.g,rr.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(M,_=1){o.set(M),c=_,d(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,d(o,c)},render:v,addToRenderList:p}}function gp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(S,y,P,L,U){let V=!1,D=f(L,P,y);r!==D&&(r=D,l(r.object)),V=m(S,L,P,U),V&&g(S,L,P,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,x(S,y,P,L),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function f(S,y,P){let L=P.wireframe===!0,U=n[S.id];U===void 0&&(U={},n[S.id]=U);let V=U[y.id];V===void 0&&(V={},U[y.id]=V);let D=V[L];return D===void 0&&(D=h(c()),V[L]=D),D}function h(S){let y=[],P=[],L=[];for(let U=0;U<e;U++)y[U]=0,P[U]=0,L[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:P,attributeDivisors:L,object:S,attributes:{},index:null}}function m(S,y,P,L){let U=r.attributes,V=y.attributes,D=0,W=P.getAttributes();for(let k in W)if(W[k].location>=0){let nt=U[k],gt=V[k];if(gt===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(gt=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(gt=S.instanceColor)),nt===void 0||nt.attribute!==gt||gt&&nt.data!==gt.data)return!0;D++}return r.attributesNum!==D||r.index!==L}function g(S,y,P,L){let U={},V=y.attributes,D=0,W=P.getAttributes();for(let k in W)if(W[k].location>=0){let nt=V[k];nt===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(nt=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(nt=S.instanceColor));let gt={};gt.attribute=nt,nt&&nt.data&&(gt.data=nt.data),U[k]=gt,D++}r.attributes=U,r.attributesNum=D,r.index=L}function v(){let S=r.newAttributes;for(let y=0,P=S.length;y<P;y++)S[y]=0}function p(S){d(S,0)}function d(S,y){let P=r.newAttributes,L=r.enabledAttributes,U=r.attributeDivisors;P[S]=1,L[S]===0&&(i.enableVertexAttribArray(S),L[S]=1),U[S]!==y&&(i.vertexAttribDivisor(S,y),U[S]=y)}function M(){let S=r.newAttributes,y=r.enabledAttributes;for(let P=0,L=y.length;P<L;P++)y[P]!==S[P]&&(i.disableVertexAttribArray(P),y[P]=0)}function _(S,y,P,L,U,V,D){D===!0?i.vertexAttribIPointer(S,y,P,U,V):i.vertexAttribPointer(S,y,P,L,U,V)}function x(S,y,P,L){v();let U=L.attributes,V=P.getAttributes(),D=y.defaultAttributeValues;for(let W in V){let k=V[W];if(k.location>=0){let j=U[W];if(j===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(j=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(j=S.instanceColor)),j!==void 0){let nt=j.normalized,gt=j.itemSize,wt=t.get(j);if(wt===void 0)continue;let lt=wt.buffer,X=wt.type,K=wt.bytesPerElement,ct=X===i.INT||X===i.UNSIGNED_INT||j.gpuType===Xa;if(j.isInterleavedBufferAttribute){let et=j.data,Tt=et.stride,Pt=j.offset;if(et.isInstancedInterleavedBuffer){for(let At=0;At<k.locationSize;At++)d(k.location+At,et.meshPerAttribute);S.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let At=0;At<k.locationSize;At++)p(k.location+At);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let At=0;At<k.locationSize;At++)_(k.location+At,gt/k.locationSize,X,nt,Tt*K,(Pt+gt/k.locationSize*At)*K,ct)}else{if(j.isInstancedBufferAttribute){for(let et=0;et<k.locationSize;et++)d(k.location+et,j.meshPerAttribute);S.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let et=0;et<k.locationSize;et++)p(k.location+et);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let et=0;et<k.locationSize;et++)_(k.location+et,gt/k.locationSize,X,nt,gt*K,gt/k.locationSize*et*K,ct)}}else if(D!==void 0){let nt=D[W];if(nt!==void 0)switch(nt.length){case 2:i.vertexAttrib2fv(k.location,nt);break;case 3:i.vertexAttrib3fv(k.location,nt);break;case 4:i.vertexAttrib4fv(k.location,nt);break;default:i.vertexAttrib1fv(k.location,nt)}}}}M()}function E(){C();for(let S in n){let y=n[S];for(let P in y){let L=y[P];for(let U in L)u(L[U].object),delete L[U];delete y[P]}delete n[S]}}function b(S){if(n[S.id]===void 0)return;let y=n[S.id];for(let P in y){let L=y[P];for(let U in L)u(L[U].object),delete L[U];delete y[P]}delete n[S.id]}function R(S){for(let y in n){let P=n[y];if(P[S.id]===void 0)continue;let L=P[S.id];for(let U in L)u(L[U].object),delete L[U];delete P[S.id]}}function C(){w(),a=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:w,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:p,disableUnusedAttributes:M}}function vp(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function a(l,u,f){f!==0&&(i.drawArraysInstanced(n,l,u,f),e.update(u,n,f))}function o(l,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let m=0;for(let g=0;g<f;g++)m+=u[g];e.update(m,n,1)}function c(l,u,f,h){if(f===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<l.length;g++)a(l[g],u[g],h[g]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,u,0,h,0,f);let g=0;for(let v=0;v<f;v++)g+=u[v]*h[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function _p(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==ln&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let C=R===Ps&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==zn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==wn&&!C)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:h,maxTextures:m,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:E,maxSamples:b}}function xp(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Nn,o=new Gt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let m=f.length!==0||h||n!==0||s;return s=h,n=f.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,m){let g=f.clippingPlanes,v=f.clipIntersection,p=f.clipShadows,d=i.get(f);if(!s||g===null||g.length===0||r&&!p)r?u(null):l();else{let M=r?0:n,_=M*4,x=d.clippingState||null;c.value=x,x=u(g,h,_,m);for(let E=0;E!==_;++E)x[E]=e[E];d.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,h,m,g){let v=f!==null?f.length:0,p=null;if(v!==0){if(p=c.value,g!==!0||p===null){let d=m+v*4,M=h.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<d)&&(p=new Float32Array(d));for(let _=0,x=m;_!==v;++_,x+=4)a.copy(f[_]).applyMatrix4(M,o),a.normal.toArray(p,x),p[x+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function yp(i){let t=new WeakMap;function e(a,o){return o===Fo?a.mapping=Ki:o===Oo&&(a.mapping=Qi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Fo||o===Oo)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new _a(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ar=class extends wr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Xi=4,Jc=[.125,.215,.35,.446,.526,.582],xi=20,_o=new Ar,$c=new qt,xo=null,yo=0,Mo=0,So=!1,gi=(1+Math.sqrt(5))/2,Wi=1/gi,Kc=[new H(-gi,Wi,0),new H(gi,Wi,0),new H(-Wi,0,gi),new H(Wi,0,gi),new H(0,gi,-Wi),new H(0,gi,Wi),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],ns=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){xo=this._renderer.getRenderTarget(),yo=this._renderer.getActiveCubeFace(),Mo=this._renderer.getActiveMipmapLevel(),So=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(xo,yo,Mo),this._renderer.xr.enabled=So,t.scissorTest=!1,or(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ki||t.mapping===Qi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),xo=this._renderer.getRenderTarget(),yo=this._renderer.getActiveCubeFace(),Mo=this._renderer.getActiveMipmapLevel(),So=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:bn,minFilter:bn,generateMipmaps:!1,type:Ps,format:ln,colorSpace:rs,depthBuffer:!1},s=Qc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qc(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Mp(r)),this._blurMaterial=Sp(r,t,e)}return s}_compileMaterial(t){let e=new me(this._lodPlanes[0],t);this._renderer.compile(e,_o)}_sceneToCubeUV(t,e,n,s){let o=new He(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,h=u.toneMapping;u.getClearColor($c),u.toneMapping=ni,u.autoClear=!1;let m=new oi({name:"PMREM.Background",side:Ze,depthWrite:!1,depthTest:!1}),g=new me(new Vn,m),v=!1,p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,v=!0):(m.color.copy($c),v=!0);for(let d=0;d<6;d++){let M=d%3;M===0?(o.up.set(0,c[d],0),o.lookAt(l[d],0,0)):M===1?(o.up.set(0,0,c[d]),o.lookAt(0,l[d],0)):(o.up.set(0,c[d],0),o.lookAt(0,0,l[d]));let _=this._cubeSize;or(s,M*_,d>2?_:0,_,_),u.setRenderTarget(s),v&&u.render(g,o),u.render(t,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=h,u.autoClear=f,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ki||t.mapping===Qi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=tl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new me(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;or(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,_o)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Kc[(s-r-1)%Kc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new me(this._lodPlanes[s],l),h=l.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*xi-1),v=r/g,p=isFinite(r)?1+Math.floor(u*v):xi;p>xi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${xi}`);let d=[],M=0;for(let R=0;R<xi;++R){let C=R/v,w=Math.exp(-C*C/2);d.push(w),R===0?M+=w:R<p&&(M+=2*w)}for(let R=0;R<d.length;R++)d[R]=d[R]/M;h.envMap.value=t.texture,h.samples.value=p,h.weights.value=d,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:_}=this;h.dTheta.value=g,h.mipInt.value=_-n;let x=this._sizeLods[s],E=3*x*(s>_-Xi?s-_+Xi:0),b=4*(this._cubeSize-x);or(e,E,b,3*x,2*x),c.setRenderTarget(e),c.render(f,_o)}};function Mp(i){let t=[],e=[],n=[],s=i,r=i-Xi+1+Jc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-Xi?c=Jc[a-i+Xi-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),u=-l,f=1+l,h=[u,u,f,u,f,f,u,u,f,f,u,f],m=6,g=6,v=3,p=2,d=1,M=new Float32Array(v*g*m),_=new Float32Array(p*g*m),x=new Float32Array(d*g*m);for(let b=0;b<m;b++){let R=b%3*2/3-1,C=b>2?0:-1,w=[R,C,0,R+2/3,C,0,R+2/3,C+1,0,R,C,0,R+2/3,C+1,0,R,C+1,0];M.set(w,v*g*b),_.set(h,p*g*b);let S=[b,b,b,b,b,b];x.set(S,d*g*b)}let E=new sn;E.setAttribute("position",new xe(M,v)),E.setAttribute("uv",new xe(_,p)),E.setAttribute("faceIndex",new xe(x,d)),t.push(E),s>Xi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Qc(i,t,e){let n=new kn(i,t,e);return n.texture.mapping=Fr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function or(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Sp(i,t,e){let n=new Float32Array(xi),s=new H(0,1,0);return new An({name:"SphericalGaussianBlur",defines:{n:xi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ka(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function jc(){return new An({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ka(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function tl(){return new An({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ka(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Ka(){return`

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
	`}function bp(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Fo||c===Oo,u=c===Ki||c===Qi;if(l||u){let f=t.get(o),h=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return e===null&&(e=new ns(i)),f=l?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let m=o.image;return l&&m&&m.height>0||u&&m&&s(m)?(e===null&&(e=new ns(i)),f=l?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let c=0,l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function wp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ss("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Tp(i,t,e,n){let s={},r=new WeakMap;function a(f){let h=f.target;h.index!==null&&t.remove(h.index);for(let g in h.attributes)t.remove(h.attributes[g]);for(let g in h.morphAttributes){let v=h.morphAttributes[g];for(let p=0,d=v.length;p<d;p++)t.remove(v[p])}h.removeEventListener("dispose",a),delete s[h.id];let m=r.get(h);m&&(t.remove(m),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function o(f,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,e.memory.geometries++),h}function c(f){let h=f.attributes;for(let g in h)t.update(h[g],i.ARRAY_BUFFER);let m=f.morphAttributes;for(let g in m){let v=m[g];for(let p=0,d=v.length;p<d;p++)t.update(v[p],i.ARRAY_BUFFER)}}function l(f){let h=[],m=f.index,g=f.attributes.position,v=0;if(m!==null){let M=m.array;v=m.version;for(let _=0,x=M.length;_<x;_+=3){let E=M[_+0],b=M[_+1],R=M[_+2];h.push(E,b,b,R,R,E)}}else if(g!==void 0){let M=g.array;v=g.version;for(let _=0,x=M.length/3-1;_<x;_+=3){let E=_+0,b=_+1,R=_+2;h.push(E,b,b,R,R,E)}}else return;let p=new(Hl(h)?br:Sr)(h,1);p.version=v;let d=r.get(f);d&&t.remove(d),r.set(f,p)}function u(f){let h=r.get(f);if(h){let m=f.index;m!==null&&h.version<m.version&&l(f)}else l(f);return r.get(f)}return{get:o,update:c,getWireframeAttribute:u}}function Ap(i,t,e){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,m){i.drawElements(n,m,r,h*a),e.update(m,n,1)}function l(h,m,g){g!==0&&(i.drawElementsInstanced(n,m,r,h*a,g),e.update(m,n,g))}function u(h,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,h,0,g);let p=0;for(let d=0;d<g;d++)p+=m[d];e.update(p,n,1)}function f(h,m,g,v){if(g===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<h.length;d++)l(h[d]/a,m[d],v[d]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,r,h,0,v,0,g);let d=0;for(let M=0;M<g;M++)d+=m[M]*v[M];e.update(d,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Ep(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Rp(i,t,e){let n=new WeakMap,s=new de;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==f){let w=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",w)};h!==void 0&&h.texture.dispose();let m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],_=0;m===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let x=o.attributes.position.count*_,E=1;x>t.maxTextureSize&&(E=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let b=new Float32Array(x*E*4*f),R=new xr(b,x,E,f);R.type=wn,R.needsUpdate=!0;let C=_*4;for(let S=0;S<f;S++){let y=p[S],P=d[S],L=M[S],U=x*E*4*S;for(let V=0;V<y.count;V++){let D=V*C;m===!0&&(s.fromBufferAttribute(y,V),b[U+D+0]=s.x,b[U+D+1]=s.y,b[U+D+2]=s.z,b[U+D+3]=0),g===!0&&(s.fromBufferAttribute(P,V),b[U+D+4]=s.x,b[U+D+5]=s.y,b[U+D+6]=s.z,b[U+D+7]=0),v===!0&&(s.fromBufferAttribute(L,V),b[U+D+8]=s.x,b[U+D+9]=s.y,b[U+D+10]=s.z,b[U+D+11]=L.itemSize===4?s.w:1)}}h={count:f,texture:R,size:new te(x,E)},n.set(o,h),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let v=0;v<l.length;v++)m+=l[v];let g=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Cp(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,f=t.get(c,u);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let h=c.skeleton;s.get(h)!==l&&(h.update(),s.set(h,l))}return f}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var Er=class extends nn{constructor(t,e,n,s,r,a,o,c,l,u=Yi){if(u!==Yi&&u!==ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Yi&&(n=Si),n===void 0&&u===ts&&(n=ji),super(null,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:en,this.minFilter=c!==void 0?c:en,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ql=new nn,el=new Er(1,1),Yl=new xr,Zl=new ga,Jl=new Tr,nl=[],il=[],sl=new Float32Array(16),rl=new Float32Array(9),ol=new Float32Array(4);function as(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=nl[s];if(r===void 0&&(r=new Float32Array(s),nl[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ee(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Re(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Br(i,t){let e=il[t];e===void 0&&(e=new Int32Array(t),il[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ip(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Pp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2fv(this.addr,t),Re(e,t)}}function Lp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ee(e,t))return;i.uniform3fv(this.addr,t),Re(e,t)}}function Dp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4fv(this.addr,t),Re(e,t)}}function Up(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Ee(e,n))return;ol.set(n),i.uniformMatrix2fv(this.addr,!1,ol),Re(e,n)}}function Np(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Ee(e,n))return;rl.set(n),i.uniformMatrix3fv(this.addr,!1,rl),Re(e,n)}}function Fp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Ee(e,n))return;sl.set(n),i.uniformMatrix4fv(this.addr,!1,sl),Re(e,n)}}function Op(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Bp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2iv(this.addr,t),Re(e,t)}}function zp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;i.uniform3iv(this.addr,t),Re(e,t)}}function kp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4iv(this.addr,t),Re(e,t)}}function Vp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Hp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2uiv(this.addr,t),Re(e,t)}}function Gp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;i.uniform3uiv(this.addr,t),Re(e,t)}}function Wp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4uiv(this.addr,t),Re(e,t)}}function Xp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(el.compareFunction=Vl,r=el):r=ql,e.setTexture2D(t||r,s)}function qp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Zl,s)}function Yp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Jl,s)}function Zp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Yl,s)}function Jp(i){switch(i){case 5126:return Ip;case 35664:return Pp;case 35665:return Lp;case 35666:return Dp;case 35674:return Up;case 35675:return Np;case 35676:return Fp;case 5124:case 35670:return Op;case 35667:case 35671:return Bp;case 35668:case 35672:return zp;case 35669:case 35673:return kp;case 5125:return Vp;case 36294:return Hp;case 36295:return Gp;case 36296:return Wp;case 35678:case 36198:case 36298:case 36306:case 35682:return Xp;case 35679:case 36299:case 36307:return qp;case 35680:case 36300:case 36308:case 36293:return Yp;case 36289:case 36303:case 36311:case 36292:return Zp}}function $p(i,t){i.uniform1fv(this.addr,t)}function Kp(i,t){let e=as(t,this.size,2);i.uniform2fv(this.addr,e)}function Qp(i,t){let e=as(t,this.size,3);i.uniform3fv(this.addr,e)}function jp(i,t){let e=as(t,this.size,4);i.uniform4fv(this.addr,e)}function tm(i,t){let e=as(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function em(i,t){let e=as(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function nm(i,t){let e=as(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function im(i,t){i.uniform1iv(this.addr,t)}function sm(i,t){i.uniform2iv(this.addr,t)}function rm(i,t){i.uniform3iv(this.addr,t)}function om(i,t){i.uniform4iv(this.addr,t)}function am(i,t){i.uniform1uiv(this.addr,t)}function cm(i,t){i.uniform2uiv(this.addr,t)}function lm(i,t){i.uniform3uiv(this.addr,t)}function hm(i,t){i.uniform4uiv(this.addr,t)}function um(i,t,e){let n=this.cache,s=t.length,r=Br(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||ql,r[a])}function fm(i,t,e){let n=this.cache,s=t.length,r=Br(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Zl,r[a])}function dm(i,t,e){let n=this.cache,s=t.length,r=Br(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Jl,r[a])}function pm(i,t,e){let n=this.cache,s=t.length,r=Br(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Yl,r[a])}function mm(i){switch(i){case 5126:return $p;case 35664:return Kp;case 35665:return Qp;case 35666:return jp;case 35674:return tm;case 35675:return em;case 35676:return nm;case 5124:case 35670:return im;case 35667:case 35671:return sm;case 35668:case 35672:return rm;case 35669:case 35673:return om;case 5125:return am;case 36294:return cm;case 36295:return lm;case 36296:return hm;case 35678:case 36198:case 36298:case 36306:case 35682:return um;case 35679:case 36299:case 36307:return fm;case 35680:case 36300:case 36308:case 36293:return dm;case 36289:case 36303:case 36311:case 36292:return pm}}var xa=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Jp(e.type)}},ya=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=mm(e.type)}},Ma=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},bo=/(\w+)(\])?(\[|\.)?/g;function al(i,t){i.seq.push(t),i.map[t.id]=t}function gm(i,t,e){let n=i.name,s=n.length;for(bo.lastIndex=0;;){let r=bo.exec(n),a=bo.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){al(e,l===void 0?new xa(o,i,t):new ya(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Ma(o),al(e,f)),e=f}}}var Ji=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);gm(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function cl(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var vm=37297,_m=0;function xm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var ll=new Gt;function ym(i){Kt._getMatrix(ll,Kt.workingColorSpace,i);let t=`mat3( ${ll.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(i)){case Or:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function hl(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+xm(i.getShaderSource(t),a)}else return s}function Mm(i,t){let e=ym(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Sm(i,t){let e;switch(t){case qh:e="Linear";break;case Yh:e="Reinhard";break;case Zh:e="Cineon";break;case Jh:e="ACESFilmic";break;case Kh:e="AgX";break;case Wa:e="Neutral";break;case $h:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ar=new H;function bm(){Kt.getLuminanceCoefficients(ar);let i=ar.x.toFixed(4),t=ar.y.toFixed(4),e=ar.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bs).join(`
`)}function Tm(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Am(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function bs(i){return i!==""}function ul(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function fl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Em=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sa(i){return i.replace(Em,Cm)}var Rm=new Map;function Cm(i,t){let e=Xt[t];if(e===void 0){let n=Rm.get(t);if(n!==void 0)e=Xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Sa(e)}var Im=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dl(i){return i.replace(Im,Pm)}function Pm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pl(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Lm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===El?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ga?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Un&&(t="SHADOWMAP_TYPE_VSM"),t}function Dm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ki:case Qi:t="ENVMAP_TYPE_CUBE";break;case Fr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Um(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Qi&&(t="ENVMAP_MODE_REFRACTION"),t}function Nm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Rl:t="ENVMAP_BLENDING_MULTIPLY";break;case Wh:t="ENVMAP_BLENDING_MIX";break;case Xh:t="ENVMAP_BLENDING_ADD";break}return t}function Fm(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Om(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Lm(e),l=Dm(e),u=Um(e),f=Nm(e),h=Fm(e),m=wm(e),g=Tm(r),v=s.createProgram(),p,d,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(bs).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(bs).join(`
`),d.length>0&&(d+=`
`)):(p=[pl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bs).join(`
`),d=[pl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ni?"#define TONE_MAPPING":"",e.toneMapping!==ni?Xt.tonemapping_pars_fragment:"",e.toneMapping!==ni?Sm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,Mm("linearToOutputTexel",e.outputColorSpace),bm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(bs).join(`
`)),a=Sa(a),a=ul(a,e),a=fl(a,e),o=Sa(o),o=ul(o,e),o=fl(o,e),a=dl(a),o=dl(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",e.glslVersion===Rc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Rc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let _=M+p+a,x=M+d+o,E=cl(s,s.VERTEX_SHADER,_),b=cl(s,s.FRAGMENT_SHADER,x);s.attachShader(v,E),s.attachShader(v,b),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function R(y){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(v).trim(),L=s.getShaderInfoLog(E).trim(),U=s.getShaderInfoLog(b).trim(),V=!0,D=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,E,b);else{let W=hl(s,E,"vertex"),k=hl(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+P+`
`+W+`
`+k)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(L===""||U==="")&&(D=!1);D&&(y.diagnostics={runnable:V,programLog:P,vertexShader:{log:L,prefix:p},fragmentShader:{log:U,prefix:d}})}s.deleteShader(E),s.deleteShader(b),C=new Ji(s,v),w=Am(s,v)}let C;this.getUniforms=function(){return C===void 0&&R(this),C};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,vm)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=_m++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=b,this}var Bm=0,ba=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new wa(t),e.set(t,n)),n}},wa=class{constructor(t){this.id=Bm++,this.code=t,this.usedTimes=0}};function zm(i,t,e,n,s,r,a){let o=new Mr,c=new ba,l=new Set,u=[],f=s.logarithmicDepthBuffer,h=s.vertexTextures,m=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return l.add(w),w===0?"uv":`uv${w}`}function p(w,S,y,P,L){let U=P.fog,V=L.geometry,D=w.isMeshStandardMaterial?P.environment:null,W=(w.isMeshStandardMaterial?e:t).get(w.envMap||D),k=W&&W.mapping===Fr?W.image.height:null,j=g[w.type];w.precision!==null&&(m=s.getMaxPrecision(w.precision),m!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",m,"instead."));let nt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,gt=nt!==void 0?nt.length:0,wt=0;V.morphAttributes.position!==void 0&&(wt=1),V.morphAttributes.normal!==void 0&&(wt=2),V.morphAttributes.color!==void 0&&(wt=3);let lt,X,K,ct;if(j){let ot=Sn[j];lt=ot.vertexShader,X=ot.fragmentShader}else lt=w.vertexShader,X=w.fragmentShader,c.update(w),K=c.getVertexShaderID(w),ct=c.getFragmentShaderID(w);let et=i.getRenderTarget(),Tt=i.state.buffers.depth.getReversed(),Pt=L.isInstancedMesh===!0,At=L.isBatchedMesh===!0,Zt=!!w.map,zt=!!w.matcap,le=!!W,B=!!w.aoMap,ke=!!w.lightMap,Ft=!!w.bumpMap,Wt=!!w.normalMap,Dt=!!w.displacementMap,re=!!w.emissiveMap,Ut=!!w.metalnessMap,I=!!w.roughnessMap,T=w.anisotropy>0,G=w.clearcoat>0,Q=w.dispersion>0,tt=w.iridescence>0,J=w.sheen>0,Et=w.transmission>0,vt=T&&!!w.anisotropyMap,Mt=G&&!!w.clearcoatMap,Jt=G&&!!w.clearcoatNormalMap,st=G&&!!w.clearcoatRoughnessMap,bt=tt&&!!w.iridescenceMap,Nt=tt&&!!w.iridescenceThicknessMap,Ot=J&&!!w.sheenColorMap,_t=J&&!!w.sheenRoughnessMap,rt=!!w.specularMap,ht=!!w.specularColorMap,St=!!w.specularIntensityMap,F=Et&&!!w.transmissionMap,it=Et&&!!w.thicknessMap,Z=!!w.gradientMap,$=!!w.alphaMap,mt=w.alphaTest>0,dt=!!w.alphaHash,Bt=!!w.extensions,Qt=ni;w.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(Qt=i.toneMapping);let $t={shaderID:j,shaderType:w.type,shaderName:w.name,vertexShader:lt,fragmentShader:X,defines:w.defines,customVertexShaderID:K,customFragmentShaderID:ct,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:m,batching:At,batchingColor:At&&L._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&L.instanceColor!==null,instancingMorph:Pt&&L.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:et===null?i.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:rs,alphaToCoverage:!!w.alphaToCoverage,map:Zt,matcap:zt,envMap:le,envMapMode:le&&W.mapping,envMapCubeUVHeight:k,aoMap:B,lightMap:ke,bumpMap:Ft,normalMap:Wt,displacementMap:h&&Dt,emissiveMap:re,normalMapObjectSpace:Wt&&w.normalMapType===nu,normalMapTangentSpace:Wt&&w.normalMapType===kl,metalnessMap:Ut,roughnessMap:I,anisotropy:T,anisotropyMap:vt,clearcoat:G,clearcoatMap:Mt,clearcoatNormalMap:Jt,clearcoatRoughnessMap:st,dispersion:Q,iridescence:tt,iridescenceMap:bt,iridescenceThicknessMap:Nt,sheen:J,sheenColorMap:Ot,sheenRoughnessMap:_t,specularMap:rt,specularColorMap:ht,specularIntensityMap:St,transmission:Et,transmissionMap:F,thicknessMap:it,gradientMap:Z,opaque:w.transparent===!1&&w.blending===qi&&w.alphaToCoverage===!1,alphaMap:$,alphaTest:mt,alphaHash:dt,combine:w.combine,mapUv:Zt&&v(w.map.channel),aoMapUv:B&&v(w.aoMap.channel),lightMapUv:ke&&v(w.lightMap.channel),bumpMapUv:Ft&&v(w.bumpMap.channel),normalMapUv:Wt&&v(w.normalMap.channel),displacementMapUv:Dt&&v(w.displacementMap.channel),emissiveMapUv:re&&v(w.emissiveMap.channel),metalnessMapUv:Ut&&v(w.metalnessMap.channel),roughnessMapUv:I&&v(w.roughnessMap.channel),anisotropyMapUv:vt&&v(w.anisotropyMap.channel),clearcoatMapUv:Mt&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:Jt&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:_t&&v(w.sheenRoughnessMap.channel),specularMapUv:rt&&v(w.specularMap.channel),specularColorMapUv:ht&&v(w.specularColorMap.channel),specularIntensityMapUv:St&&v(w.specularIntensityMap.channel),transmissionMapUv:F&&v(w.transmissionMap.channel),thicknessMapUv:it&&v(w.thicknessMap.channel),alphaMapUv:$&&v(w.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Wt||T),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!V.attributes.uv&&(Zt||$),fog:!!U,useFog:w.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Tt,skinning:L.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:wt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&y.length>0,shadowMapType:i.shadowMap.type,toneMapping:Qt,decodeVideoTexture:Zt&&w.map.isVideoTexture===!0&&Kt.getTransfer(w.map.colorSpace)===ae,decodeVideoTextureEmissive:re&&w.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(w.emissiveMap.colorSpace)===ae,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===gn,flipSided:w.side===Ze,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Bt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&w.extensions.multiDraw===!0||At)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return $t.vertexUv1s=l.has(1),$t.vertexUv2s=l.has(2),$t.vertexUv3s=l.has(3),l.clear(),$t}function d(w){let S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(let y in w.defines)S.push(y),S.push(w.defines[y]);return w.isRawShaderMaterial===!1&&(M(S,w),_(S,w),S.push(i.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function M(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function _(w,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),w.push(o.mask)}function x(w){let S=g[w.type],y;if(S){let P=Sn[S];y=Ru.clone(P.uniforms)}else y=w.uniforms;return y}function E(w,S){let y;for(let P=0,L=u.length;P<L;P++){let U=u[P];if(U.cacheKey===S){y=U,++y.usedTimes;break}}return y===void 0&&(y=new Om(i,S,w,r),u.push(y)),y}function b(w){if(--w.usedTimes===0){let S=u.indexOf(w);u[S]=u[u.length-1],u.pop(),w.destroy()}}function R(w){c.remove(w)}function C(){c.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:x,acquireProgram:E,releaseProgram:b,releaseShaderCache:R,programs:u,dispose:C}}function km(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Vm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ml(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function gl(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f,h,m,g,v,p){let d=i[t];return d===void 0?(d={id:f.id,object:f,geometry:h,material:m,groupOrder:g,renderOrder:f.renderOrder,z:v,group:p},i[t]=d):(d.id=f.id,d.object=f,d.geometry=h,d.material=m,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=v,d.group=p),t++,d}function o(f,h,m,g,v,p){let d=a(f,h,m,g,v,p);m.transmission>0?n.push(d):m.transparent===!0?s.push(d):e.push(d)}function c(f,h,m,g,v,p){let d=a(f,h,m,g,v,p);m.transmission>0?n.unshift(d):m.transparent===!0?s.unshift(d):e.unshift(d)}function l(f,h){e.length>1&&e.sort(f||Vm),n.length>1&&n.sort(h||ml),s.length>1&&s.sort(h||ml)}function u(){for(let f=t,h=i.length;f<h;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:u,sort:l}}function Hm(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new gl,i.set(n,[a])):s>=r.length?(a=new gl,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Gm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new qt};break;case"SpotLight":e={position:new H,direction:new H,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function Wm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Xm=0;function qm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ym(i){let t=new Gm,e=Wm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new H);let s=new H,r=new Yt,a=new Yt;function o(l){let u=0,f=0,h=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let m=0,g=0,v=0,p=0,d=0,M=0,_=0,x=0,E=0,b=0,R=0;l.sort(qm);for(let w=0,S=l.length;w<S;w++){let y=l[w],P=y.color,L=y.intensity,U=y.distance,V=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)u+=P.r*L,f+=P.g*L,h+=P.b*L;else if(y.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(y.sh.coefficients[D],L);R++}else if(y.isDirectionalLight){let D=t.get(y);if(D.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let W=y.shadow,k=e.get(y);k.shadowIntensity=W.intensity,k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize=W.mapSize,n.directionalShadow[m]=k,n.directionalShadowMap[m]=V,n.directionalShadowMatrix[m]=y.shadow.matrix,M++}n.directional[m]=D,m++}else if(y.isSpotLight){let D=t.get(y);D.position.setFromMatrixPosition(y.matrixWorld),D.color.copy(P).multiplyScalar(L),D.distance=U,D.coneCos=Math.cos(y.angle),D.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),D.decay=y.decay,n.spot[v]=D;let W=y.shadow;if(y.map&&(n.spotLightMap[E]=y.map,E++,W.updateMatrices(y),y.castShadow&&b++),n.spotLightMatrix[v]=W.matrix,y.castShadow){let k=e.get(y);k.shadowIntensity=W.intensity,k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize=W.mapSize,n.spotShadow[v]=k,n.spotShadowMap[v]=V,x++}v++}else if(y.isRectAreaLight){let D=t.get(y);D.color.copy(P).multiplyScalar(L),D.halfWidth.set(y.width*.5,0,0),D.halfHeight.set(0,y.height*.5,0),n.rectArea[p]=D,p++}else if(y.isPointLight){let D=t.get(y);if(D.color.copy(y.color).multiplyScalar(y.intensity),D.distance=y.distance,D.decay=y.decay,y.castShadow){let W=y.shadow,k=e.get(y);k.shadowIntensity=W.intensity,k.shadowBias=W.bias,k.shadowNormalBias=W.normalBias,k.shadowRadius=W.radius,k.shadowMapSize=W.mapSize,k.shadowCameraNear=W.camera.near,k.shadowCameraFar=W.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=y.shadow.matrix,_++}n.point[g]=D,g++}else if(y.isHemisphereLight){let D=t.get(y);D.skyColor.copy(y.color).multiplyScalar(L),D.groundColor.copy(y.groundColor).multiplyScalar(L),n.hemi[d]=D,d++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pt.LTC_FLOAT_1,n.rectAreaLTC2=pt.LTC_FLOAT_2):(n.rectAreaLTC1=pt.LTC_HALF_1,n.rectAreaLTC2=pt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let C=n.hash;(C.directionalLength!==m||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==p||C.hemiLength!==d||C.numDirectionalShadows!==M||C.numPointShadows!==_||C.numSpotShadows!==x||C.numSpotMaps!==E||C.numLightProbes!==R)&&(n.directional.length=m,n.spot.length=v,n.rectArea.length=p,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+E-b,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=R,C.directionalLength=m,C.pointLength=g,C.spotLength=v,C.rectAreaLength=p,C.hemiLength=d,C.numDirectionalShadows=M,C.numPointShadows=_,C.numSpotShadows=x,C.numSpotMaps=E,C.numLightProbes=R,n.version=Xm++)}function c(l,u){let f=0,h=0,m=0,g=0,v=0,p=u.matrixWorldInverse;for(let d=0,M=l.length;d<M;d++){let _=l[d];if(_.isDirectionalLight){let x=n.directional[f];x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),f++}else if(_.isSpotLight){let x=n.spot[m];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),m++}else if(_.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(p),a.identity(),r.copy(_.matrixWorld),r.premultiply(p),a.extractRotation(r),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){let x=n.point[h];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(p),h++}else if(_.isHemisphereLight){let x=n.hemi[v];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(p),v++}}}return{setup:o,setupView:c,state:n}}function vl(i){let t=new Ym(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function a(u){n.push(u)}function o(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Zm(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new vl(i),t.set(s,[o])):r>=a.length?(o=new vl(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ta=class extends ri{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=tu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Aa=class extends ri{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Jm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$m=`uniform sampler2D shadow_pass;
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
}`;function Km(i,t,e){let n=new As,s=new te,r=new te,a=new de,o=new Ta({depthPacking:eu}),c=new Aa,l={},u=e.maxTextureSize,f={[Tn]:Ze,[Ze]:Tn,[gn]:gn},h=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:Jm,fragmentShader:$m}),m=h.clone();m.defines.HORIZONTAL_PASS=1;let g=new sn;g.setAttribute("position",new xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new me(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=El;let d=this.type;this.render=function(b,R,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;let w=i.getRenderTarget(),S=i.getActiveCubeFace(),y=i.getActiveMipmapLevel(),P=i.state;P.setBlending(ei),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let L=d!==Un&&this.type===Un,U=d===Un&&this.type!==Un;for(let V=0,D=b.length;V<D;V++){let W=b[V],k=W.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let j=k.getFrameExtents();if(s.multiply(j),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/j.x),s.x=r.x*j.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/j.y),s.y=r.y*j.y,k.mapSize.y=r.y)),k.map===null||L===!0||U===!0){let gt=this.type!==Un?{minFilter:en,magFilter:en}:{};k.map!==null&&k.map.dispose(),k.map=new kn(s.x,s.y,gt),k.map.texture.name=W.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let nt=k.getViewportCount();for(let gt=0;gt<nt;gt++){let wt=k.getViewport(gt);a.set(r.x*wt.x,r.y*wt.y,r.x*wt.z,r.y*wt.w),P.viewport(a),k.updateMatrices(W,gt),n=k.getFrustum(),x(R,C,k.camera,W,this.type)}k.isPointLightShadow!==!0&&this.type===Un&&M(k,C),k.needsUpdate=!1}d=this.type,p.needsUpdate=!1,i.setRenderTarget(w,S,y)};function M(b,R){let C=t.update(v);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new kn(s.x,s.y)),h.uniforms.shadow_pass.value=b.map.texture,h.uniforms.resolution.value=b.mapSize,h.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(R,null,C,h,v,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value=b.mapSize,m.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(R,null,C,m,v,null)}function _(b,R,C,w){let S=null,y=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(y!==void 0)S=y;else if(S=C.isPointLight===!0?c:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let P=S.uuid,L=R.uuid,U=l[P];U===void 0&&(U={},l[P]=U);let V=U[L];V===void 0&&(V=S.clone(),U[L]=V,R.addEventListener("dispose",E)),S=V}if(S.visible=R.visible,S.wireframe=R.wireframe,w===Un?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:f[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let P=i.properties.get(S);P.light=C}return S}function x(b,R,C,w,S){if(b.visible===!1)return;if(b.layers.test(R.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===Un)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);let L=t.update(b),U=b.material;if(Array.isArray(U)){let V=L.groups;for(let D=0,W=V.length;D<W;D++){let k=V[D],j=U[k.materialIndex];if(j&&j.visible){let nt=_(b,j,w,S);b.onBeforeShadow(i,b,R,C,L,nt,k),i.renderBufferDirect(C,null,L,nt,b,k),b.onAfterShadow(i,b,R,C,L,nt,k)}}}else if(U.visible){let V=_(b,U,w,S);b.onBeforeShadow(i,b,R,C,L,V,null),i.renderBufferDirect(C,null,L,V,b,null),b.onAfterShadow(i,b,R,C,L,V,null)}}let P=b.children;for(let L=0,U=P.length;L<U;L++)x(P[L],R,C,w,S)}function E(b){b.target.removeEventListener("dispose",E);for(let C in l){let w=l[C],S=b.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}var Qm={[Co]:Io,[Po]:Uo,[Lo]:No,[$i]:Do,[Io]:Co,[Uo]:Po,[No]:Lo,[Do]:$i};function jm(i,t){function e(){let F=!1,it=new de,Z=null,$=new de(0,0,0,0);return{setMask:function(mt){Z!==mt&&!F&&(i.colorMask(mt,mt,mt,mt),Z=mt)},setLocked:function(mt){F=mt},setClear:function(mt,dt,Bt,Qt,$t){$t===!0&&(mt*=Qt,dt*=Qt,Bt*=Qt),it.set(mt,dt,Bt,Qt),$.equals(it)===!1&&(i.clearColor(mt,dt,Bt,Qt),$.copy(it))},reset:function(){F=!1,Z=null,$.set(-1,0,0,0)}}}function n(){let F=!1,it=!1,Z=null,$=null,mt=null;return{setReversed:function(dt){if(it!==dt){let Bt=t.get("EXT_clip_control");it?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT);let Qt=mt;mt=null,this.setClear(Qt)}it=dt},getReversed:function(){return it},setTest:function(dt){dt?et(i.DEPTH_TEST):Tt(i.DEPTH_TEST)},setMask:function(dt){Z!==dt&&!F&&(i.depthMask(dt),Z=dt)},setFunc:function(dt){if(it&&(dt=Qm[dt]),$!==dt){switch(dt){case Co:i.depthFunc(i.NEVER);break;case Io:i.depthFunc(i.ALWAYS);break;case Po:i.depthFunc(i.LESS);break;case $i:i.depthFunc(i.LEQUAL);break;case Lo:i.depthFunc(i.EQUAL);break;case Do:i.depthFunc(i.GEQUAL);break;case Uo:i.depthFunc(i.GREATER);break;case No:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}$=dt}},setLocked:function(dt){F=dt},setClear:function(dt){mt!==dt&&(it&&(dt=1-dt),i.clearDepth(dt),mt=dt)},reset:function(){F=!1,Z=null,$=null,mt=null,it=!1}}}function s(){let F=!1,it=null,Z=null,$=null,mt=null,dt=null,Bt=null,Qt=null,$t=null;return{setTest:function(ot){F||(ot?et(i.STENCIL_TEST):Tt(i.STENCIL_TEST))},setMask:function(ot){it!==ot&&!F&&(i.stencilMask(ot),it=ot)},setFunc:function(ot,ye,be){(Z!==ot||$!==ye||mt!==be)&&(i.stencilFunc(ot,ye,be),Z=ot,$=ye,mt=be)},setOp:function(ot,ye,be){(dt!==ot||Bt!==ye||Qt!==be)&&(i.stencilOp(ot,ye,be),dt=ot,Bt=ye,Qt=be)},setLocked:function(ot){F=ot},setClear:function(ot){$t!==ot&&(i.clearStencil(ot),$t=ot)},reset:function(){F=!1,it=null,Z=null,$=null,mt=null,dt=null,Bt=null,Qt=null,$t=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap,u={},f={},h=new WeakMap,m=[],g=null,v=!1,p=null,d=null,M=null,_=null,x=null,E=null,b=null,R=new qt(0,0,0),C=0,w=!1,S=null,y=null,P=null,L=null,U=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,W=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(k)[1]),D=W>=1):k.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),D=W>=2);let j=null,nt={},gt=i.getParameter(i.SCISSOR_BOX),wt=i.getParameter(i.VIEWPORT),lt=new de().fromArray(gt),X=new de().fromArray(wt);function K(F,it,Z,$){let mt=new Uint8Array(4),dt=i.createTexture();i.bindTexture(F,dt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Bt=0;Bt<Z;Bt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(it,0,i.RGBA,1,1,$,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(it+Bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return dt}let ct={};ct[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),ct[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ct[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ct[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),et(i.DEPTH_TEST),a.setFunc($i),Ft(!1),Wt(_c),et(i.CULL_FACE),B(ei);function et(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function Tt(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function Pt(F,it){return f[F]!==it?(i.bindFramebuffer(F,it),f[F]=it,F===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=it),F===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=it),!0):!1}function At(F,it){let Z=m,$=!1;if(F){Z=h.get(it),Z===void 0&&(Z=[],h.set(it,Z));let mt=F.textures;if(Z.length!==mt.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let dt=0,Bt=mt.length;dt<Bt;dt++)Z[dt]=i.COLOR_ATTACHMENT0+dt;Z.length=mt.length,$=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,$=!0);$&&i.drawBuffers(Z)}function Zt(F){return g!==F?(i.useProgram(F),g=F,!0):!1}let zt={[vi]:i.FUNC_ADD,[Eh]:i.FUNC_SUBTRACT,[Rh]:i.FUNC_REVERSE_SUBTRACT};zt[Ch]=i.MIN,zt[Ih]=i.MAX;let le={[Ph]:i.ZERO,[Lh]:i.ONE,[Dh]:i.SRC_COLOR,[Eo]:i.SRC_ALPHA,[zh]:i.SRC_ALPHA_SATURATE,[Oh]:i.DST_COLOR,[Nh]:i.DST_ALPHA,[Uh]:i.ONE_MINUS_SRC_COLOR,[Ro]:i.ONE_MINUS_SRC_ALPHA,[Bh]:i.ONE_MINUS_DST_COLOR,[Fh]:i.ONE_MINUS_DST_ALPHA,[kh]:i.CONSTANT_COLOR,[Vh]:i.ONE_MINUS_CONSTANT_COLOR,[Hh]:i.CONSTANT_ALPHA,[Gh]:i.ONE_MINUS_CONSTANT_ALPHA};function B(F,it,Z,$,mt,dt,Bt,Qt,$t,ot){if(F===ei){v===!0&&(Tt(i.BLEND),v=!1);return}if(v===!1&&(et(i.BLEND),v=!0),F!==Ah){if(F!==p||ot!==w){if((d!==vi||x!==vi)&&(i.blendEquation(i.FUNC_ADD),d=vi,x=vi),ot)switch(F){case qi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xc:i.blendFunc(i.ONE,i.ONE);break;case yc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case qi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case yc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}M=null,_=null,E=null,b=null,R.set(0,0,0),C=0,p=F,w=ot}return}mt=mt||it,dt=dt||Z,Bt=Bt||$,(it!==d||mt!==x)&&(i.blendEquationSeparate(zt[it],zt[mt]),d=it,x=mt),(Z!==M||$!==_||dt!==E||Bt!==b)&&(i.blendFuncSeparate(le[Z],le[$],le[dt],le[Bt]),M=Z,_=$,E=dt,b=Bt),(Qt.equals(R)===!1||$t!==C)&&(i.blendColor(Qt.r,Qt.g,Qt.b,$t),R.copy(Qt),C=$t),p=F,w=!1}function ke(F,it){F.side===gn?Tt(i.CULL_FACE):et(i.CULL_FACE);let Z=F.side===Ze;it&&(Z=!Z),Ft(Z),F.blending===qi&&F.transparent===!1?B(ei):B(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let $=F.stencilWrite;o.setTest($),$&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),re(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?et(i.SAMPLE_ALPHA_TO_COVERAGE):Tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(F){S!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),S=F)}function Wt(F){F!==wh?(et(i.CULL_FACE),F!==y&&(F===_c?i.cullFace(i.BACK):F===Th?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Tt(i.CULL_FACE),y=F}function Dt(F){F!==P&&(D&&i.lineWidth(F),P=F)}function re(F,it,Z){F?(et(i.POLYGON_OFFSET_FILL),(L!==it||U!==Z)&&(i.polygonOffset(it,Z),L=it,U=Z)):Tt(i.POLYGON_OFFSET_FILL)}function Ut(F){F?et(i.SCISSOR_TEST):Tt(i.SCISSOR_TEST)}function I(F){F===void 0&&(F=i.TEXTURE0+V-1),j!==F&&(i.activeTexture(F),j=F)}function T(F,it,Z){Z===void 0&&(j===null?Z=i.TEXTURE0+V-1:Z=j);let $=nt[Z];$===void 0&&($={type:void 0,texture:void 0},nt[Z]=$),($.type!==F||$.texture!==it)&&(j!==Z&&(i.activeTexture(Z),j=Z),i.bindTexture(F,it||ct[F]),$.type=F,$.texture=it)}function G(){let F=nt[j];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Q(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function tt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function J(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Et(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function vt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Mt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Jt(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function st(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function bt(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Nt(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ot(F){lt.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),lt.copy(F))}function _t(F){X.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),X.copy(F))}function rt(F,it){let Z=l.get(it);Z===void 0&&(Z=new WeakMap,l.set(it,Z));let $=Z.get(F);$===void 0&&($=i.getUniformBlockIndex(it,F.name),Z.set(F,$))}function ht(F,it){let $=l.get(it).get(F);c.get(it)!==$&&(i.uniformBlockBinding(it,$,F.__bindingPointIndex),c.set(it,$))}function St(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},j=null,nt={},f={},h=new WeakMap,m=[],g=null,v=!1,p=null,d=null,M=null,_=null,x=null,E=null,b=null,R=new qt(0,0,0),C=0,w=!1,S=null,y=null,P=null,L=null,U=null,lt.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:et,disable:Tt,bindFramebuffer:Pt,drawBuffers:At,useProgram:Zt,setBlending:B,setMaterial:ke,setFlipSided:Ft,setCullFace:Wt,setLineWidth:Dt,setPolygonOffset:re,setScissorTest:Ut,activeTexture:I,bindTexture:T,unbindTexture:G,compressedTexImage2D:Q,compressedTexImage3D:tt,texImage2D:bt,texImage3D:Nt,updateUBOMapping:rt,uniformBlockBinding:ht,texStorage2D:Jt,texStorage3D:st,texSubImage2D:J,texSubImage3D:Et,compressedTexSubImage2D:vt,compressedTexSubImage3D:Mt,scissor:Ot,viewport:_t,reset:St}}function _l(i,t,e,n){let s=t0(n);switch(e){case Dl:return i*t;case Nl:return i*t;case Fl:return i*t*2;case Ol:return i*t/s.components*s.byteLength;case Za:return i*t/s.components*s.byteLength;case Bl:return i*t*2/s.components*s.byteLength;case Ja:return i*t*2/s.components*s.byteLength;case Ul:return i*t*3/s.components*s.byteLength;case ln:return i*t*4/s.components*s.byteLength;case $a:return i*t*4/s.components*s.byteLength;case hr:case ur:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fr:case dr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vo:case Go:return Math.max(i,16)*Math.max(t,8)/4;case ko:case Ho:return Math.max(i,8)*Math.max(t,8)/2;case Wo:case Xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Jo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case $o:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ko:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Qo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case jo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ta:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ea:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case na:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ia:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case sa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ra:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case oa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case pr:case aa:case ca:return Math.ceil(i/4)*Math.ceil(t/4)*16;case zl:case la:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ha:case ua:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function t0(i){switch(i){case zn:case Il:return{byteLength:1,components:1};case Ts:case Pl:case Ps:return{byteLength:2,components:1};case qa:case Ya:return{byteLength:2,components:4};case Si:case Xa:case wn:return{byteLength:4,components:1};case Ll:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function e0(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new te,u=new WeakMap,f,h=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,T){return m?new OffscreenCanvas(I,T):vr("canvas")}function v(I,T,G){let Q=1,tt=Ut(I);if((tt.width>G||tt.height>G)&&(Q=G/Math.max(tt.width,tt.height)),Q<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let J=Math.floor(Q*tt.width),Et=Math.floor(Q*tt.height);f===void 0&&(f=g(J,Et));let vt=T?g(J,Et):f;return vt.width=J,vt.height=Et,vt.getContext("2d").drawImage(I,0,0,J,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+J+"x"+Et+")."),vt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),I;return I}function p(I){return I.generateMipmaps}function d(I){i.generateMipmap(I)}function M(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(I,T,G,Q,tt=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let J=T;if(T===i.RED&&(G===i.FLOAT&&(J=i.R32F),G===i.HALF_FLOAT&&(J=i.R16F),G===i.UNSIGNED_BYTE&&(J=i.R8)),T===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.R8UI),G===i.UNSIGNED_SHORT&&(J=i.R16UI),G===i.UNSIGNED_INT&&(J=i.R32UI),G===i.BYTE&&(J=i.R8I),G===i.SHORT&&(J=i.R16I),G===i.INT&&(J=i.R32I)),T===i.RG&&(G===i.FLOAT&&(J=i.RG32F),G===i.HALF_FLOAT&&(J=i.RG16F),G===i.UNSIGNED_BYTE&&(J=i.RG8)),T===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RG8UI),G===i.UNSIGNED_SHORT&&(J=i.RG16UI),G===i.UNSIGNED_INT&&(J=i.RG32UI),G===i.BYTE&&(J=i.RG8I),G===i.SHORT&&(J=i.RG16I),G===i.INT&&(J=i.RG32I)),T===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGB8UI),G===i.UNSIGNED_SHORT&&(J=i.RGB16UI),G===i.UNSIGNED_INT&&(J=i.RGB32UI),G===i.BYTE&&(J=i.RGB8I),G===i.SHORT&&(J=i.RGB16I),G===i.INT&&(J=i.RGB32I)),T===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),G===i.UNSIGNED_INT&&(J=i.RGBA32UI),G===i.BYTE&&(J=i.RGBA8I),G===i.SHORT&&(J=i.RGBA16I),G===i.INT&&(J=i.RGBA32I)),T===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),T===i.RGBA){let Et=tt?Or:Kt.getTransfer(Q);G===i.FLOAT&&(J=i.RGBA32F),G===i.HALF_FLOAT&&(J=i.RGBA16F),G===i.UNSIGNED_BYTE&&(J=Et===ae?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function x(I,T){let G;return I?T===null||T===Si||T===ji?G=i.DEPTH24_STENCIL8:T===wn?G=i.DEPTH32F_STENCIL8:T===Ts&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Si||T===ji?G=i.DEPTH_COMPONENT24:T===wn?G=i.DEPTH_COMPONENT32F:T===Ts&&(G=i.DEPTH_COMPONENT16),G}function E(I,T){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==en&&I.minFilter!==bn?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function b(I){let T=I.target;T.removeEventListener("dispose",b),C(T),T.isVideoTexture&&u.delete(T)}function R(I){let T=I.target;T.removeEventListener("dispose",R),S(T)}function C(I){let T=n.get(I);if(T.__webglInit===void 0)return;let G=I.source,Q=h.get(G);if(Q){let tt=Q[T.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&w(I),Object.keys(Q).length===0&&h.delete(G)}n.remove(I)}function w(I){let T=n.get(I);i.deleteTexture(T.__webglTexture);let G=I.source,Q=h.get(G);delete Q[T.__cacheKey],a.memory.textures--}function S(I){let T=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(T.__webglFramebuffer[Q]))for(let tt=0;tt<T.__webglFramebuffer[Q].length;tt++)i.deleteFramebuffer(T.__webglFramebuffer[Q][tt]);else i.deleteFramebuffer(T.__webglFramebuffer[Q]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[Q])}else{if(Array.isArray(T.__webglFramebuffer))for(let Q=0;Q<T.__webglFramebuffer.length;Q++)i.deleteFramebuffer(T.__webglFramebuffer[Q]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Q=0;Q<T.__webglColorRenderbuffer.length;Q++)T.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[Q]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let G=I.textures;for(let Q=0,tt=G.length;Q<tt;Q++){let J=n.get(G[Q]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),a.memory.textures--),n.remove(G[Q])}n.remove(I)}let y=0;function P(){y=0}function L(){let I=y;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),y+=1,I}function U(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function V(I,T){let G=n.get(I);if(I.isVideoTexture&&Dt(I),I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){let Q=I.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(G,I,T);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+T)}function D(I,T){let G=n.get(I);if(I.version>0&&G.__version!==I.version){X(G,I,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+T)}function W(I,T){let G=n.get(I);if(I.version>0&&G.__version!==I.version){X(G,I,T);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+T)}function k(I,T){let G=n.get(I);if(I.version>0&&G.__version!==I.version){K(G,I,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+T)}let j={[Bo]:i.REPEAT,[yi]:i.CLAMP_TO_EDGE,[zo]:i.MIRRORED_REPEAT},nt={[en]:i.NEAREST,[jh]:i.NEAREST_MIPMAP_NEAREST,[Vs]:i.NEAREST_MIPMAP_LINEAR,[bn]:i.LINEAR,[Yr]:i.LINEAR_MIPMAP_NEAREST,[Mi]:i.LINEAR_MIPMAP_LINEAR},gt={[iu]:i.NEVER,[lu]:i.ALWAYS,[su]:i.LESS,[Vl]:i.LEQUAL,[ru]:i.EQUAL,[cu]:i.GEQUAL,[ou]:i.GREATER,[au]:i.NOTEQUAL};function wt(I,T){if(T.type===wn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===bn||T.magFilter===Yr||T.magFilter===Vs||T.magFilter===Mi||T.minFilter===bn||T.minFilter===Yr||T.minFilter===Vs||T.minFilter===Mi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,j[T.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,j[T.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,j[T.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,nt[T.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,nt[T.minFilter]),T.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,gt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===en||T.minFilter!==Vs&&T.minFilter!==Mi||T.type===wn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function lt(I,T){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",b));let Q=T.source,tt=h.get(Q);tt===void 0&&(tt={},h.set(Q,tt));let J=U(T);if(J!==I.__cacheKey){tt[J]===void 0&&(tt[J]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),tt[J].usedTimes++;let Et=tt[I.__cacheKey];Et!==void 0&&(tt[I.__cacheKey].usedTimes--,Et.usedTimes===0&&w(T)),I.__cacheKey=J,I.__webglTexture=tt[J].texture}return G}function X(I,T,G){let Q=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Q=i.TEXTURE_3D);let tt=lt(I,T),J=T.source;e.bindTexture(Q,I.__webglTexture,i.TEXTURE0+G);let Et=n.get(J);if(J.version!==Et.__version||tt===!0){e.activeTexture(i.TEXTURE0+G);let vt=Kt.getPrimaries(Kt.workingColorSpace),Mt=T.colorSpace===ti?null:Kt.getPrimaries(T.colorSpace),Jt=T.colorSpace===ti||vt===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let st=v(T.image,!1,s.maxTextureSize);st=re(T,st);let bt=r.convert(T.format,T.colorSpace),Nt=r.convert(T.type),Ot=_(T.internalFormat,bt,Nt,T.colorSpace,T.isVideoTexture);wt(Q,T);let _t,rt=T.mipmaps,ht=T.isVideoTexture!==!0,St=Et.__version===void 0||tt===!0,F=J.dataReady,it=E(T,st);if(T.isDepthTexture)Ot=x(T.format===ts,T.type),St&&(ht?e.texStorage2D(i.TEXTURE_2D,1,Ot,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,Ot,st.width,st.height,0,bt,Nt,null));else if(T.isDataTexture)if(rt.length>0){ht&&St&&e.texStorage2D(i.TEXTURE_2D,it,Ot,rt[0].width,rt[0].height);for(let Z=0,$=rt.length;Z<$;Z++)_t=rt[Z],ht?F&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,_t.width,_t.height,bt,Nt,_t.data):e.texImage2D(i.TEXTURE_2D,Z,Ot,_t.width,_t.height,0,bt,Nt,_t.data);T.generateMipmaps=!1}else ht?(St&&e.texStorage2D(i.TEXTURE_2D,it,Ot,st.width,st.height),F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st.width,st.height,bt,Nt,st.data)):e.texImage2D(i.TEXTURE_2D,0,Ot,st.width,st.height,0,bt,Nt,st.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ht&&St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,it,Ot,rt[0].width,rt[0].height,st.depth);for(let Z=0,$=rt.length;Z<$;Z++)if(_t=rt[Z],T.format!==ln)if(bt!==null)if(ht){if(F)if(T.layerUpdates.size>0){let mt=_l(_t.width,_t.height,T.format,T.type);for(let dt of T.layerUpdates){let Bt=_t.data.subarray(dt*mt/_t.data.BYTES_PER_ELEMENT,(dt+1)*mt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,dt,_t.width,_t.height,1,bt,Bt)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,_t.width,_t.height,st.depth,bt,_t.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Z,Ot,_t.width,_t.height,st.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,_t.width,_t.height,st.depth,bt,Nt,_t.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Z,Ot,_t.width,_t.height,st.depth,0,bt,Nt,_t.data)}else{ht&&St&&e.texStorage2D(i.TEXTURE_2D,it,Ot,rt[0].width,rt[0].height);for(let Z=0,$=rt.length;Z<$;Z++)_t=rt[Z],T.format!==ln?bt!==null?ht?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,Z,0,0,_t.width,_t.height,bt,_t.data):e.compressedTexImage2D(i.TEXTURE_2D,Z,Ot,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?F&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,_t.width,_t.height,bt,Nt,_t.data):e.texImage2D(i.TEXTURE_2D,Z,Ot,_t.width,_t.height,0,bt,Nt,_t.data)}else if(T.isDataArrayTexture)if(ht){if(St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,it,Ot,st.width,st.height,st.depth),F)if(T.layerUpdates.size>0){let Z=_l(st.width,st.height,T.format,T.type);for(let $ of T.layerUpdates){let mt=st.data.subarray($*Z/st.data.BYTES_PER_ELEMENT,($+1)*Z/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$,st.width,st.height,1,bt,Nt,mt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,bt,Nt,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ot,st.width,st.height,st.depth,0,bt,Nt,st.data);else if(T.isData3DTexture)ht?(St&&e.texStorage3D(i.TEXTURE_3D,it,Ot,st.width,st.height,st.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,bt,Nt,st.data)):e.texImage3D(i.TEXTURE_3D,0,Ot,st.width,st.height,st.depth,0,bt,Nt,st.data);else if(T.isFramebufferTexture){if(St)if(ht)e.texStorage2D(i.TEXTURE_2D,it,Ot,st.width,st.height);else{let Z=st.width,$=st.height;for(let mt=0;mt<it;mt++)e.texImage2D(i.TEXTURE_2D,mt,Ot,Z,$,0,bt,Nt,null),Z>>=1,$>>=1}}else if(rt.length>0){if(ht&&St){let Z=Ut(rt[0]);e.texStorage2D(i.TEXTURE_2D,it,Ot,Z.width,Z.height)}for(let Z=0,$=rt.length;Z<$;Z++)_t=rt[Z],ht?F&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,bt,Nt,_t):e.texImage2D(i.TEXTURE_2D,Z,Ot,bt,Nt,_t);T.generateMipmaps=!1}else if(ht){if(St){let Z=Ut(st);e.texStorage2D(i.TEXTURE_2D,it,Ot,Z.width,Z.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt,Nt,st)}else e.texImage2D(i.TEXTURE_2D,0,Ot,bt,Nt,st);p(T)&&d(Q),Et.__version=J.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function K(I,T,G){if(T.image.length!==6)return;let Q=lt(I,T),tt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+G);let J=n.get(tt);if(tt.version!==J.__version||Q===!0){e.activeTexture(i.TEXTURE0+G);let Et=Kt.getPrimaries(Kt.workingColorSpace),vt=T.colorSpace===ti?null:Kt.getPrimaries(T.colorSpace),Mt=T.colorSpace===ti||Et===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let Jt=T.isCompressedTexture||T.image[0].isCompressedTexture,st=T.image[0]&&T.image[0].isDataTexture,bt=[];for(let $=0;$<6;$++)!Jt&&!st?bt[$]=v(T.image[$],!0,s.maxCubemapSize):bt[$]=st?T.image[$].image:T.image[$],bt[$]=re(T,bt[$]);let Nt=bt[0],Ot=r.convert(T.format,T.colorSpace),_t=r.convert(T.type),rt=_(T.internalFormat,Ot,_t,T.colorSpace),ht=T.isVideoTexture!==!0,St=J.__version===void 0||Q===!0,F=tt.dataReady,it=E(T,Nt);wt(i.TEXTURE_CUBE_MAP,T);let Z;if(Jt){ht&&St&&e.texStorage2D(i.TEXTURE_CUBE_MAP,it,rt,Nt.width,Nt.height);for(let $=0;$<6;$++){Z=bt[$].mipmaps;for(let mt=0;mt<Z.length;mt++){let dt=Z[mt];T.format!==ln?Ot!==null?ht?F&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,mt,0,0,dt.width,dt.height,Ot,dt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,mt,rt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ht?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,mt,0,0,dt.width,dt.height,Ot,_t,dt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,mt,rt,dt.width,dt.height,0,Ot,_t,dt.data)}}}else{if(Z=T.mipmaps,ht&&St){Z.length>0&&it++;let $=Ut(bt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,it,rt,$.width,$.height)}for(let $=0;$<6;$++)if(st){ht?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,bt[$].width,bt[$].height,Ot,_t,bt[$].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,rt,bt[$].width,bt[$].height,0,Ot,_t,bt[$].data);for(let mt=0;mt<Z.length;mt++){let Bt=Z[mt].image[$].image;ht?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,mt+1,0,0,Bt.width,Bt.height,Ot,_t,Bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,mt+1,rt,Bt.width,Bt.height,0,Ot,_t,Bt.data)}}else{ht?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Ot,_t,bt[$]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,rt,Ot,_t,bt[$]);for(let mt=0;mt<Z.length;mt++){let dt=Z[mt];ht?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,mt+1,0,0,Ot,_t,dt.image[$]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,mt+1,rt,Ot,_t,dt.image[$])}}}p(T)&&d(i.TEXTURE_CUBE_MAP),J.__version=tt.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function ct(I,T,G,Q,tt,J){let Et=r.convert(G.format,G.colorSpace),vt=r.convert(G.type),Mt=_(G.internalFormat,Et,vt,G.colorSpace),Jt=n.get(T),st=n.get(G);if(st.__renderTarget=T,!Jt.__hasExternalTextures){let bt=Math.max(1,T.width>>J),Nt=Math.max(1,T.height>>J);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,J,Mt,bt,Nt,T.depth,0,Et,vt,null):e.texImage2D(tt,J,Mt,bt,Nt,0,Et,vt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),Wt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,tt,st.__webglTexture,0,Ft(T)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,tt,st.__webglTexture,J),e.bindFramebuffer(i.FRAMEBUFFER,null)}function et(I,T,G){if(i.bindRenderbuffer(i.RENDERBUFFER,I),T.depthBuffer){let Q=T.depthTexture,tt=Q&&Q.isDepthTexture?Q.type:null,J=x(T.stencilBuffer,tt),Et=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=Ft(T);Wt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt,J,T.width,T.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,J,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,J,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,I)}else{let Q=T.textures;for(let tt=0;tt<Q.length;tt++){let J=Q[tt],Et=r.convert(J.format,J.colorSpace),vt=r.convert(J.type),Mt=_(J.internalFormat,Et,vt,J.colorSpace),Jt=Ft(T);G&&Wt(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt,Mt,T.width,T.height):Wt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt,Mt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Tt(I,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=n.get(T.depthTexture);Q.__renderTarget=T,(!Q.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),V(T.depthTexture,0);let tt=Q.__webglTexture,J=Ft(T);if(T.depthTexture.format===Yi)Wt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(T.depthTexture.format===ts)Wt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Pt(I){let T=n.get(I),G=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let Q=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Q){let tt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Q.removeEventListener("dispose",tt)};Q.addEventListener("dispose",tt),T.__depthDisposeCallback=tt}T.__boundDepthTexture=Q}if(I.depthTexture&&!T.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Tt(T.__webglFramebuffer,I)}else if(G){T.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[Q]),T.__webglDepthbuffer[Q]===void 0)T.__webglDepthbuffer[Q]=i.createRenderbuffer(),et(T.__webglDepthbuffer[Q],I,!1);else{let tt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=T.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,J)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),et(T.__webglDepthbuffer,I,!1);else{let Q=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,tt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function At(I,T,G){let Q=n.get(I);T!==void 0&&ct(Q.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Pt(I)}function Zt(I){let T=I.texture,G=n.get(I),Q=n.get(T);I.addEventListener("dispose",R);let tt=I.textures,J=I.isWebGLCubeRenderTarget===!0,Et=tt.length>1;if(Et||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=T.version,a.memory.textures++),J){G.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer[vt]=[];for(let Mt=0;Mt<T.mipmaps.length;Mt++)G.__webglFramebuffer[vt][Mt]=i.createFramebuffer()}else G.__webglFramebuffer[vt]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer=[];for(let vt=0;vt<T.mipmaps.length;vt++)G.__webglFramebuffer[vt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Et)for(let vt=0,Mt=tt.length;vt<Mt;vt++){let Jt=n.get(tt[vt]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&Wt(I)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let vt=0;vt<tt.length;vt++){let Mt=tt[vt];G.__webglColorRenderbuffer[vt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[vt]);let Jt=r.convert(Mt.format,Mt.colorSpace),st=r.convert(Mt.type),bt=_(Mt.internalFormat,Jt,st,Mt.colorSpace,I.isXRRenderTarget===!0),Nt=Ft(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,bt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,G.__webglColorRenderbuffer[vt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),et(G.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),wt(i.TEXTURE_CUBE_MAP,T);for(let vt=0;vt<6;vt++)if(T.mipmaps&&T.mipmaps.length>0)for(let Mt=0;Mt<T.mipmaps.length;Mt++)ct(G.__webglFramebuffer[vt][Mt],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Mt);else ct(G.__webglFramebuffer[vt],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);p(T)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let vt=0,Mt=tt.length;vt<Mt;vt++){let Jt=tt[vt],st=n.get(Jt);e.bindTexture(i.TEXTURE_2D,st.__webglTexture),wt(i.TEXTURE_2D,Jt),ct(G.__webglFramebuffer,I,Jt,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,0),p(Jt)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let vt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(vt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(vt,Q.__webglTexture),wt(vt,T),T.mipmaps&&T.mipmaps.length>0)for(let Mt=0;Mt<T.mipmaps.length;Mt++)ct(G.__webglFramebuffer[Mt],I,T,i.COLOR_ATTACHMENT0,vt,Mt);else ct(G.__webglFramebuffer,I,T,i.COLOR_ATTACHMENT0,vt,0);p(T)&&d(vt),e.unbindTexture()}I.depthBuffer&&Pt(I)}function zt(I){let T=I.textures;for(let G=0,Q=T.length;G<Q;G++){let tt=T[G];if(p(tt)){let J=M(I),Et=n.get(tt).__webglTexture;e.bindTexture(J,Et),d(J),e.unbindTexture()}}}let le=[],B=[];function ke(I){if(I.samples>0){if(Wt(I)===!1){let T=I.textures,G=I.width,Q=I.height,tt=i.COLOR_BUFFER_BIT,J=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(I),vt=T.length>1;if(vt)for(let Mt=0;Mt<T.length;Mt++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Mt=0;Mt<T.length;Mt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),vt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[Mt]);let Jt=n.get(T[Mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Jt,0)}i.blitFramebuffer(0,0,G,Q,0,0,G,Q,tt,i.NEAREST),c===!0&&(le.length=0,B.length=0,le.push(i.COLOR_ATTACHMENT0+Mt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(le.push(J),B.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,B)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,le))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),vt)for(let Mt=0;Mt<T.length;Mt++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,Et.__webglColorRenderbuffer[Mt]);let Jt=n.get(T[Mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,Jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let T=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Ft(I){return Math.min(s.maxSamples,I.samples)}function Wt(I){let T=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Dt(I){let T=a.render.frame;u.get(I)!==T&&(u.set(I,T),I.update())}function re(I,T){let G=I.colorSpace,Q=I.format,tt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==rs&&G!==ti&&(Kt.getTransfer(G)===ae?(Q!==ln||tt!==zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),T}function Ut(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=P,this.setTexture2D=V,this.setTexture2DArray=D,this.setTexture3D=W,this.setTextureCube=k,this.rebindTextures=At,this.setupRenderTarget=Zt,this.updateRenderTargetMipmap=zt,this.updateMultisampleRenderTarget=ke,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=Wt}function n0(i,t){function e(n,s=ti){let r,a=Kt.getTransfer(s);if(n===zn)return i.UNSIGNED_BYTE;if(n===qa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ya)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ll)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Il)return i.BYTE;if(n===Pl)return i.SHORT;if(n===Ts)return i.UNSIGNED_SHORT;if(n===Xa)return i.INT;if(n===Si)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===Ps)return i.HALF_FLOAT;if(n===Dl)return i.ALPHA;if(n===Ul)return i.RGB;if(n===ln)return i.RGBA;if(n===Nl)return i.LUMINANCE;if(n===Fl)return i.LUMINANCE_ALPHA;if(n===Yi)return i.DEPTH_COMPONENT;if(n===ts)return i.DEPTH_STENCIL;if(n===Ol)return i.RED;if(n===Za)return i.RED_INTEGER;if(n===Bl)return i.RG;if(n===Ja)return i.RG_INTEGER;if(n===$a)return i.RGBA_INTEGER;if(n===hr||n===ur||n===fr||n===dr)if(a===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===hr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===hr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===dr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ko||n===Vo||n===Ho||n===Go)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ko)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ho)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Go)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wo||n===Xo||n===qo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wo||n===Xo)return a===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Yo||n===Zo||n===Jo||n===$o||n===Ko||n===Qo||n===jo||n===ta||n===ea||n===na||n===ia||n===sa||n===ra||n===oa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$o)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ko)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ta)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ea)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===na)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ia)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sa)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ra)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===oa)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pr||n===aa||n===ca)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===pr)return a===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===aa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ca)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zl||n===la||n===ha||n===ua)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===pr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===la)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ua)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ji?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ea=class extends He{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},On=class extends Fe{constructor(){super(),this.isGroup=!0,this.type="Group"}},i0={type:"move"},ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new On,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new On,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new On,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let v of t.hand.values()){let p=e.getJointPose(v,n),d=this._getHandJoint(l,v);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),m=.02,g=.005;l.inputState.pinching&&h>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(i0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new On;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},s0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,r0=`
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

}`,Ra=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new nn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new An({vertexShader:s0,fragmentShader:r0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new wi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ca=class extends ii{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,f=null,h=null,m=null,g=null,v=new Ra,p=e.getContextAttributes(),d=null,M=null,_=[],x=[],E=new te,b=null,R=new He;R.viewport=new de;let C=new He;C.viewport=new de;let w=[R,C],S=new Ea,y=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let K=_[X];return K===void 0&&(K=new ws,_[X]=K),K.getTargetRaySpace()},this.getControllerGrip=function(X){let K=_[X];return K===void 0&&(K=new ws,_[X]=K),K.getGripSpace()},this.getHand=function(X){let K=_[X];return K===void 0&&(K=new ws,_[X]=K),K.getHandSpace()};function L(X){let K=x.indexOf(X.inputSource);if(K===-1)return;let ct=_[K];ct!==void 0&&(ct.update(X.inputSource,X.frame,l||a),ct.dispatchEvent({type:X.type,data:X.inputSource}))}function U(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",V);for(let X=0;X<_.length;X++){let K=x[X];K!==null&&(x[X]=null,_[X].disconnect(K))}y=null,P=null,v.reset(),t.setRenderTarget(d),m=null,h=null,f=null,s=null,M=null,lt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",U),s.addEventListener("inputsourceschange",V),p.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(E),s.renderState.layers===void 0){let K={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,K),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new kn(m.framebufferWidth,m.framebufferHeight,{format:ln,type:zn,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let K=null,ct=null,et=null;p.depth&&(et=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,K=p.stencil?ts:Yi,ct=p.stencil?ji:Si);let Tt={colorFormat:e.RGBA8,depthFormat:et,scaleFactor:r};f=new XRWebGLBinding(s,e),h=f.createProjectionLayer(Tt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new kn(h.textureWidth,h.textureHeight,{format:ln,type:zn,depthTexture:new Er(h.textureWidth,h.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),lt.setContext(s),lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function V(X){for(let K=0;K<X.removed.length;K++){let ct=X.removed[K],et=x.indexOf(ct);et>=0&&(x[et]=null,_[et].disconnect(ct))}for(let K=0;K<X.added.length;K++){let ct=X.added[K],et=x.indexOf(ct);if(et===-1){for(let Pt=0;Pt<_.length;Pt++)if(Pt>=x.length){x.push(ct),et=Pt;break}else if(x[Pt]===null){x[Pt]=ct,et=Pt;break}if(et===-1)break}let Tt=_[et];Tt&&Tt.connect(ct)}}let D=new H,W=new H;function k(X,K,ct){D.setFromMatrixPosition(K.matrixWorld),W.setFromMatrixPosition(ct.matrixWorld);let et=D.distanceTo(W),Tt=K.projectionMatrix.elements,Pt=ct.projectionMatrix.elements,At=Tt[14]/(Tt[10]-1),Zt=Tt[14]/(Tt[10]+1),zt=(Tt[9]+1)/Tt[5],le=(Tt[9]-1)/Tt[5],B=(Tt[8]-1)/Tt[0],ke=(Pt[8]+1)/Pt[0],Ft=At*B,Wt=At*ke,Dt=et/(-B+ke),re=Dt*-B;if(K.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(re),X.translateZ(Dt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Tt[10]===-1)X.projectionMatrix.copy(K.projectionMatrix),X.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let Ut=At+Dt,I=Zt+Dt,T=Ft-re,G=Wt+(et-re),Q=zt*Zt/I*Ut,tt=le*Zt/I*Ut;X.projectionMatrix.makePerspective(T,G,Q,tt,Ut,I),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function j(X,K){K===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(K.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let K=X.near,ct=X.far;v.texture!==null&&(v.depthNear>0&&(K=v.depthNear),v.depthFar>0&&(ct=v.depthFar)),S.near=C.near=R.near=K,S.far=C.far=R.far=ct,(y!==S.near||P!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),y=S.near,P=S.far),R.layers.mask=X.layers.mask|2,C.layers.mask=X.layers.mask|4,S.layers.mask=R.layers.mask|C.layers.mask;let et=X.parent,Tt=S.cameras;j(S,et);for(let Pt=0;Pt<Tt.length;Pt++)j(Tt[Pt],et);Tt.length===2?k(S,R,C):S.projectionMatrix.copy(R.projectionMatrix),nt(X,S,et)};function nt(X,K,ct){ct===null?X.matrix.copy(K.matrixWorld):(X.matrix.copy(ct.matrixWorld),X.matrix.invert(),X.matrix.multiply(K.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(K.projectionMatrix),X.projectionMatrixInverse.copy(K.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=da*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(h===null&&m===null))return c},this.setFoveation=function(X){c=X,h!==null&&(h.fixedFoveation=X),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=X)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(S)};let gt=null;function wt(X,K){if(u=K.getViewerPose(l||a),g=K,u!==null){let ct=u.views;m!==null&&(t.setRenderTargetFramebuffer(M,m.framebuffer),t.setRenderTarget(M));let et=!1;ct.length!==S.cameras.length&&(S.cameras.length=0,et=!0);for(let Pt=0;Pt<ct.length;Pt++){let At=ct[Pt],Zt=null;if(m!==null)Zt=m.getViewport(At);else{let le=f.getViewSubImage(h,At);Zt=le.viewport,Pt===0&&(t.setRenderTargetTextures(M,le.colorTexture,h.ignoreDepthValues?void 0:le.depthStencilTexture),t.setRenderTarget(M))}let zt=w[Pt];zt===void 0&&(zt=new He,zt.layers.enable(Pt),zt.viewport=new de,w[Pt]=zt),zt.matrix.fromArray(At.transform.matrix),zt.matrix.decompose(zt.position,zt.quaternion,zt.scale),zt.projectionMatrix.fromArray(At.projectionMatrix),zt.projectionMatrixInverse.copy(zt.projectionMatrix).invert(),zt.viewport.set(Zt.x,Zt.y,Zt.width,Zt.height),Pt===0&&(S.matrix.copy(zt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),et===!0&&S.cameras.push(zt)}let Tt=s.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")){let Pt=f.getDepthInformation(ct[0]);Pt&&Pt.isValid&&Pt.texture&&v.init(t,Pt,s.renderState)}}for(let ct=0;ct<_.length;ct++){let et=x[ct],Tt=_[ct];et!==null&&Tt!==void 0&&Tt.update(et,K,l||a)}gt&&gt(X,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),g=null}let lt=new Xl;lt.setAnimationLoop(wt),this.setAnimationLoop=function(X){gt=X},this.dispose=function(){}}},mi=new hn,o0=new Yt;function a0(i,t){function e(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,Wl(i)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,M,_,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(p,d):d.isMeshToonMaterial?(r(p,d),f(p,d)):d.isMeshPhongMaterial?(r(p,d),u(p,d)):d.isMeshStandardMaterial?(r(p,d),h(p,d),d.isMeshPhysicalMaterial&&m(p,d,x)):d.isMeshMatcapMaterial?(r(p,d),g(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),v(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(a(p,d),d.isLineDashedMaterial&&o(p,d)):d.isPointsMaterial?c(p,d,M,_):d.isSpriteMaterial?l(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,e(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Ze&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,e(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Ze&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,e(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,e(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let M=t.get(d),_=M.envMap,x=M.envMapRotation;_&&(p.envMap.value=_,mi.copy(x),mi.x*=-1,mi.y*=-1,mi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(mi.y*=-1,mi.z*=-1),p.envMapRotation.value.setFromMatrix4(o0.makeRotationFromEuler(mi)),p.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,p.aoMapTransform))}function a(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform))}function o(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function c(p,d,M,_){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*M,p.scale.value=_*.5,d.map&&(p.map.value=d.map,e(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function l(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function u(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function f(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function h(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,M){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ze&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function v(p,d){let M=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function c0(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,_){let x=_.program;n.uniformBlockBinding(M,x)}function l(M,_){let x=s[M.id];x===void 0&&(g(M),x=u(M),s[M.id]=x,M.addEventListener("dispose",p));let E=_.program;n.updateUBOMapping(M,E);let b=t.render.frame;r[M.id]!==b&&(h(M),r[M.id]=b)}function u(M){let _=f();M.__bindingPointIndex=_;let x=i.createBuffer(),E=M.__size,b=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,E,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,x),x}function f(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){let _=s[M.id],x=M.uniforms,E=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let b=0,R=x.length;b<R;b++){let C=Array.isArray(x[b])?x[b]:[x[b]];for(let w=0,S=C.length;w<S;w++){let y=C[w];if(m(y,b,w,E)===!0){let P=y.__offset,L=Array.isArray(y.value)?y.value:[y.value],U=0;for(let V=0;V<L.length;V++){let D=L[V],W=v(D);typeof D=="number"||typeof D=="boolean"?(y.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,P+U,y.__data)):D.isMatrix3?(y.__data[0]=D.elements[0],y.__data[1]=D.elements[1],y.__data[2]=D.elements[2],y.__data[3]=0,y.__data[4]=D.elements[3],y.__data[5]=D.elements[4],y.__data[6]=D.elements[5],y.__data[7]=0,y.__data[8]=D.elements[6],y.__data[9]=D.elements[7],y.__data[10]=D.elements[8],y.__data[11]=0):(D.toArray(y.__data,U),U+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,y.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(M,_,x,E){let b=M.value,R=_+"_"+x;if(E[R]===void 0)return typeof b=="number"||typeof b=="boolean"?E[R]=b:E[R]=b.clone(),!0;{let C=E[R];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return E[R]=b,!0}else if(C.equals(b)===!1)return C.copy(b),!0}return!1}function g(M){let _=M.uniforms,x=0,E=16;for(let R=0,C=_.length;R<C;R++){let w=Array.isArray(_[R])?_[R]:[_[R]];for(let S=0,y=w.length;S<y;S++){let P=w[S],L=Array.isArray(P.value)?P.value:[P.value];for(let U=0,V=L.length;U<V;U++){let D=L[U],W=v(D),k=x%E,j=k%W.boundary,nt=k+j;x+=j,nt!==0&&E-nt<W.storage&&(x+=E-nt),P.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=x,x+=W.storage}}}let b=x%E;return b>0&&(x+=E-b),M.__size=x,M.__cache={},this}function v(M){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function p(M){let _=M.target;_.removeEventListener("dispose",p);let x=a.indexOf(_.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function d(){for(let M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:c,update:l,dispose:d}}var Rr=class{constructor(t={}){let{canvas:e=uu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let g=new Uint32Array(4),v=new Int32Array(4),p=null,d=null,M=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=qe,this.toneMapping=ni,this.toneMappingExposure=1;let x=this,E=!1,b=0,R=0,C=null,w=-1,S=null,y=new de,P=new de,L=null,U=new qt(0),V=0,D=e.width,W=e.height,k=1,j=null,nt=null,gt=new de(0,0,D,W),wt=new de(0,0,D,W),lt=!1,X=new As,K=!1,ct=!1,et=new Yt,Tt=new Yt,Pt=new H,At=new de,Zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},zt=!1;function le(){return C===null?k:1}let B=n;function ke(A,O){return e.getContext(A,O)}try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",$,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",dt,!1),B===null){let O="webgl2";if(B=ke(O,A),B===null)throw ke(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Ft,Wt,Dt,re,Ut,I,T,G,Q,tt,J,Et,vt,Mt,Jt,st,bt,Nt,Ot,_t,rt,ht,St,F;function it(){Ft=new wp(B),Ft.init(),ht=new n0(B,Ft),Wt=new _p(B,Ft,t,ht),Dt=new jm(B,Ft),Wt.reverseDepthBuffer&&h&&Dt.buffers.depth.setReversed(!0),re=new Ep(B),Ut=new km,I=new e0(B,Ft,Dt,Ut,Wt,ht,re),T=new yp(x),G=new bp(x),Q=new Du(B),St=new gp(B,Q),tt=new Tp(B,Q,re,St),J=new Cp(B,tt,Q,re),Ot=new Rp(B,Wt,I),st=new xp(Ut),Et=new zm(x,T,G,Ft,Wt,St,st),vt=new a0(x,Ut),Mt=new Hm,Jt=new Zm(Ft),Nt=new mp(x,T,G,Dt,J,m,c),bt=new Km(x,J,Wt),F=new c0(B,re,Wt,Dt),_t=new vp(B,Ft,re),rt=new Ap(B,Ft,re),re.programs=Et.programs,x.capabilities=Wt,x.extensions=Ft,x.properties=Ut,x.renderLists=Mt,x.shadowMap=bt,x.state=Dt,x.info=re}it();let Z=new Ca(x,B);this.xr=Z,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let A=Ft.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Ft.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(A){A!==void 0&&(k=A,this.setSize(D,W,!1))},this.getSize=function(A){return A.set(D,W)},this.setSize=function(A,O,q=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=A,W=O,e.width=Math.floor(A*k),e.height=Math.floor(O*k),q===!0&&(e.style.width=A+"px",e.style.height=O+"px"),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(D*k,W*k).floor()},this.setDrawingBufferSize=function(A,O,q){D=A,W=O,k=q,e.width=Math.floor(A*q),e.height=Math.floor(O*q),this.setViewport(0,0,A,O)},this.getCurrentViewport=function(A){return A.copy(y)},this.getViewport=function(A){return A.copy(gt)},this.setViewport=function(A,O,q,Y){A.isVector4?gt.set(A.x,A.y,A.z,A.w):gt.set(A,O,q,Y),Dt.viewport(y.copy(gt).multiplyScalar(k).round())},this.getScissor=function(A){return A.copy(wt)},this.setScissor=function(A,O,q,Y){A.isVector4?wt.set(A.x,A.y,A.z,A.w):wt.set(A,O,q,Y),Dt.scissor(P.copy(wt).multiplyScalar(k).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(A){Dt.setScissorTest(lt=A)},this.setOpaqueSort=function(A){j=A},this.setTransparentSort=function(A){nt=A},this.getClearColor=function(A){return A.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor.apply(Nt,arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha.apply(Nt,arguments)},this.clear=function(A=!0,O=!0,q=!0){let Y=0;if(A){let z=!1;if(C!==null){let at=C.texture.format;z=at===$a||at===Ja||at===Za}if(z){let at=C.texture.type,yt=at===zn||at===Si||at===Ts||at===ji||at===qa||at===Ya,Rt=Nt.getClearColor(),Ct=Nt.getClearAlpha(),kt=Rt.r,Ht=Rt.g,It=Rt.b;yt?(g[0]=kt,g[1]=Ht,g[2]=It,g[3]=Ct,B.clearBufferuiv(B.COLOR,0,g)):(v[0]=kt,v[1]=Ht,v[2]=It,v[3]=Ct,B.clearBufferiv(B.COLOR,0,v))}else Y|=B.COLOR_BUFFER_BIT}O&&(Y|=B.DEPTH_BUFFER_BIT),q&&(Y|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",$,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),Mt.dispose(),Jt.dispose(),Ut.dispose(),T.dispose(),G.dispose(),J.dispose(),St.dispose(),F.dispose(),Et.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",oe),Z.removeEventListener("sessionend",Ie),_e.stop()};function $(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let A=re.autoReset,O=bt.enabled,q=bt.autoUpdate,Y=bt.needsUpdate,z=bt.type;it(),re.autoReset=A,bt.enabled=O,bt.autoUpdate=q,bt.needsUpdate=Y,bt.type=z}function dt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Bt(A){let O=A.target;O.removeEventListener("dispose",Bt),Qt(O)}function Qt(A){$t(A),Ut.remove(A)}function $t(A){let O=Ut.get(A).programs;O!==void 0&&(O.forEach(function(q){Et.releaseProgram(q)}),A.isShaderMaterial&&Et.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,q,Y,z,at){O===null&&(O=Zt);let yt=z.isMesh&&z.matrixWorld.determinant()<0,Rt=gh(A,O,q,Y,z);Dt.setMaterial(Y,yt);let Ct=q.index,kt=1;if(Y.wireframe===!0){if(Ct=tt.getWireframeAttribute(q),Ct===void 0)return;kt=2}let Ht=q.drawRange,It=q.attributes.position,jt=Ht.start*kt,he=(Ht.start+Ht.count)*kt;at!==null&&(jt=Math.max(jt,at.start*kt),he=Math.min(he,(at.start+at.count)*kt)),Ct!==null?(jt=Math.max(jt,0),he=Math.min(he,Ct.count)):It!=null&&(jt=Math.max(jt,0),he=Math.min(he,It.count));let ue=he-jt;if(ue<0||ue===1/0)return;St.setup(z,Y,Rt,q,Ct);let We,ie=_t;if(Ct!==null&&(We=Q.get(Ct),ie=rt,ie.setIndex(We)),z.isMesh)Y.wireframe===!0?(Dt.setLineWidth(Y.wireframeLinewidth*le()),ie.setMode(B.LINES)):ie.setMode(B.TRIANGLES);else if(z.isLine){let Lt=Y.linewidth;Lt===void 0&&(Lt=1),Dt.setLineWidth(Lt*le()),z.isLineSegments?ie.setMode(B.LINES):z.isLineLoop?ie.setMode(B.LINE_LOOP):ie.setMode(B.LINE_STRIP)}else z.isPoints?ie.setMode(B.POINTS):z.isSprite&&ie.setMode(B.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)ie.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Ft.get("WEBGL_multi_draw"))ie.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Lt=z._multiDrawStarts,Rn=z._multiDrawCounts,se=z._multiDrawCount,fn=Ct?Q.get(Ct).bytesPerElement:1,Ii=Ut.get(Y).currentProgram.getUniforms();for(let Qe=0;Qe<se;Qe++)Ii.setValue(B,"_gl_DrawID",Qe),ie.render(Lt[Qe]/fn,Rn[Qe])}else if(z.isInstancedMesh)ie.renderInstances(jt,ue,z.count);else if(q.isInstancedBufferGeometry){let Lt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Rn=Math.min(q.instanceCount,Lt);ie.renderInstances(jt,ue,Rn)}else ie.render(jt,ue)};function ot(A,O,q){A.transparent===!0&&A.side===gn&&A.forceSinglePass===!1?(A.side=Ze,A.needsUpdate=!0,zs(A,O,q),A.side=Tn,A.needsUpdate=!0,zs(A,O,q),A.side=gn):zs(A,O,q)}this.compile=function(A,O,q=null){q===null&&(q=A),d=Jt.get(q),d.init(O),_.push(d),q.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(d.pushLight(z),z.castShadow&&d.pushShadow(z))}),A!==q&&A.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(d.pushLight(z),z.castShadow&&d.pushShadow(z))}),d.setupLights();let Y=new Set;return A.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let at=z.material;if(at)if(Array.isArray(at))for(let yt=0;yt<at.length;yt++){let Rt=at[yt];ot(Rt,q,z),Y.add(Rt)}else ot(at,q,z),Y.add(at)}),_.pop(),d=null,Y},this.compileAsync=function(A,O,q=null){let Y=this.compile(A,O,q);return new Promise(z=>{function at(){if(Y.forEach(function(yt){Ut.get(yt).currentProgram.isReady()&&Y.delete(yt)}),Y.size===0){z(A);return}setTimeout(at,10)}Ft.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let ye=null;function be(A){ye&&ye(A)}function oe(){_e.stop()}function Ie(){_e.start()}let _e=new Xl;_e.setAnimationLoop(be),typeof self<"u"&&_e.setContext(self),this.setAnimationLoop=function(A){ye=A,Z.setAnimationLoop(A),A===null?_e.stop():_e.start()},Z.addEventListener("sessionstart",oe),Z.addEventListener("sessionend",Ie),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(O),O=Z.getCamera()),A.isScene===!0&&A.onBeforeRender(x,A,O,C),d=Jt.get(A,_.length),d.init(O),_.push(d),Tt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),X.setFromProjectionMatrix(Tt),ct=this.localClippingEnabled,K=st.init(this.clippingPlanes,ct),p=Mt.get(A,M.length),p.init(),M.push(p),Z.enabled===!0&&Z.isPresenting===!0){let at=x.xr.getDepthSensingMesh();at!==null&&on(at,O,-1/0,x.sortObjects)}on(A,O,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(j,nt),zt=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,zt&&Nt.addToRenderList(p,A),this.info.render.frame++,K===!0&&st.beginShadows();let q=d.state.shadowsArray;bt.render(q,A,O),K===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=p.opaque,z=p.transmissive;if(d.setupLights(),O.isArrayCamera){let at=O.cameras;if(z.length>0)for(let yt=0,Rt=at.length;yt<Rt;yt++){let Ct=at[yt];dc(Y,z,A,Ct)}zt&&Nt.render(A);for(let yt=0,Rt=at.length;yt<Rt;yt++){let Ct=at[yt];Ci(p,A,Ct,Ct.viewport)}}else z.length>0&&dc(Y,z,A,O),zt&&Nt.render(A),Ci(p,A,O);C!==null&&(I.updateMultisampleRenderTarget(C),I.updateRenderTargetMipmap(C)),A.isScene===!0&&A.onAfterRender(x,A,O),St.resetDefaultState(),w=-1,S=null,_.pop(),_.length>0?(d=_[_.length-1],K===!0&&st.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,M.pop(),M.length>0?p=M[M.length-1]:p=null};function on(A,O,q,Y){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)d.pushLight(A),A.castShadow&&d.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||X.intersectsSprite(A)){Y&&At.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Tt);let yt=J.update(A),Rt=A.material;Rt.visible&&p.push(A,yt,Rt,q,At.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||X.intersectsObject(A))){let yt=J.update(A),Rt=A.material;if(Y&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),At.copy(A.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),At.copy(yt.boundingSphere.center)),At.applyMatrix4(A.matrixWorld).applyMatrix4(Tt)),Array.isArray(Rt)){let Ct=yt.groups;for(let kt=0,Ht=Ct.length;kt<Ht;kt++){let It=Ct[kt],jt=Rt[It.materialIndex];jt&&jt.visible&&p.push(A,yt,jt,q,At.z,It)}}else Rt.visible&&p.push(A,yt,Rt,q,At.z,null)}}let at=A.children;for(let yt=0,Rt=at.length;yt<Rt;yt++)on(at[yt],O,q,Y)}function Ci(A,O,q,Y){let z=A.opaque,at=A.transmissive,yt=A.transparent;d.setupLightsView(q),K===!0&&st.setGlobalState(x.clippingPlanes,q),Y&&Dt.viewport(y.copy(Y)),z.length>0&&Bs(z,O,q),at.length>0&&Bs(at,O,q),yt.length>0&&Bs(yt,O,q),Dt.buffers.depth.setTest(!0),Dt.buffers.depth.setMask(!0),Dt.buffers.color.setMask(!0),Dt.setPolygonOffset(!1)}function dc(A,O,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Y.id]===void 0&&(d.state.transmissionRenderTarget[Y.id]=new kn(1,1,{generateMipmaps:!0,type:Ft.has("EXT_color_buffer_half_float")||Ft.has("EXT_color_buffer_float")?Ps:zn,minFilter:Mi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Kt.workingColorSpace}));let at=d.state.transmissionRenderTarget[Y.id],yt=Y.viewport||y;at.setSize(yt.z,yt.w);let Rt=x.getRenderTarget();x.setRenderTarget(at),x.getClearColor(U),V=x.getClearAlpha(),V<1&&x.setClearColor(16777215,.5),x.clear(),zt&&Nt.render(q);let Ct=x.toneMapping;x.toneMapping=ni;let kt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),d.setupLightsView(Y),K===!0&&st.setGlobalState(x.clippingPlanes,Y),Bs(A,q,Y),I.updateMultisampleRenderTarget(at),I.updateRenderTargetMipmap(at),Ft.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let It=0,jt=O.length;It<jt;It++){let he=O[It],ue=he.object,We=he.geometry,ie=he.material,Lt=he.group;if(ie.side===gn&&ue.layers.test(Y.layers)){let Rn=ie.side;ie.side=Ze,ie.needsUpdate=!0,pc(ue,q,Y,We,ie,Lt),ie.side=Rn,ie.needsUpdate=!0,Ht=!0}}Ht===!0&&(I.updateMultisampleRenderTarget(at),I.updateRenderTargetMipmap(at))}x.setRenderTarget(Rt),x.setClearColor(U,V),kt!==void 0&&(Y.viewport=kt),x.toneMapping=Ct}function Bs(A,O,q){let Y=O.isScene===!0?O.overrideMaterial:null;for(let z=0,at=A.length;z<at;z++){let yt=A[z],Rt=yt.object,Ct=yt.geometry,kt=Y===null?yt.material:Y,Ht=yt.group;Rt.layers.test(q.layers)&&pc(Rt,O,q,Ct,kt,Ht)}}function pc(A,O,q,Y,z,at){A.onBeforeRender(x,O,q,Y,z,at),A.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),z.onBeforeRender(x,O,q,Y,A,at),z.transparent===!0&&z.side===gn&&z.forceSinglePass===!1?(z.side=Ze,z.needsUpdate=!0,x.renderBufferDirect(q,O,Y,z,A,at),z.side=Tn,z.needsUpdate=!0,x.renderBufferDirect(q,O,Y,z,A,at),z.side=gn):x.renderBufferDirect(q,O,Y,z,A,at),A.onAfterRender(x,O,q,Y,z,at)}function zs(A,O,q){O.isScene!==!0&&(O=Zt);let Y=Ut.get(A),z=d.state.lights,at=d.state.shadowsArray,yt=z.state.version,Rt=Et.getParameters(A,z.state,at,O,q),Ct=Et.getProgramCacheKey(Rt),kt=Y.programs;Y.environment=A.isMeshStandardMaterial?O.environment:null,Y.fog=O.fog,Y.envMap=(A.isMeshStandardMaterial?G:T).get(A.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,kt===void 0&&(A.addEventListener("dispose",Bt),kt=new Map,Y.programs=kt);let Ht=kt.get(Ct);if(Ht!==void 0){if(Y.currentProgram===Ht&&Y.lightsStateVersion===yt)return gc(A,Rt),Ht}else Rt.uniforms=Et.getUniforms(A),A.onBeforeCompile(Rt,x),Ht=Et.acquireProgram(Rt,Ct),kt.set(Ct,Ht),Y.uniforms=Rt.uniforms;let It=Y.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(It.clippingPlanes=st.uniform),gc(A,Rt),Y.needsLights=_h(A),Y.lightsStateVersion=yt,Y.needsLights&&(It.ambientLightColor.value=z.state.ambient,It.lightProbe.value=z.state.probe,It.directionalLights.value=z.state.directional,It.directionalLightShadows.value=z.state.directionalShadow,It.spotLights.value=z.state.spot,It.spotLightShadows.value=z.state.spotShadow,It.rectAreaLights.value=z.state.rectArea,It.ltc_1.value=z.state.rectAreaLTC1,It.ltc_2.value=z.state.rectAreaLTC2,It.pointLights.value=z.state.point,It.pointLightShadows.value=z.state.pointShadow,It.hemisphereLights.value=z.state.hemi,It.directionalShadowMap.value=z.state.directionalShadowMap,It.directionalShadowMatrix.value=z.state.directionalShadowMatrix,It.spotShadowMap.value=z.state.spotShadowMap,It.spotLightMatrix.value=z.state.spotLightMatrix,It.spotLightMap.value=z.state.spotLightMap,It.pointShadowMap.value=z.state.pointShadowMap,It.pointShadowMatrix.value=z.state.pointShadowMatrix),Y.currentProgram=Ht,Y.uniformsList=null,Ht}function mc(A){if(A.uniformsList===null){let O=A.currentProgram.getUniforms();A.uniformsList=Ji.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function gc(A,O){let q=Ut.get(A);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function gh(A,O,q,Y,z){O.isScene!==!0&&(O=Zt),I.resetTextureUnits();let at=O.fog,yt=Y.isMeshStandardMaterial?O.environment:null,Rt=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:rs,Ct=(Y.isMeshStandardMaterial?G:T).get(Y.envMap||yt),kt=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Ht=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),It=!!q.morphAttributes.position,jt=!!q.morphAttributes.normal,he=!!q.morphAttributes.color,ue=ni;Y.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ue=x.toneMapping);let We=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ie=We!==void 0?We.length:0,Lt=Ut.get(Y),Rn=d.state.lights;if(K===!0&&(ct===!0||A!==S)){let an=A===S&&Y.id===w;st.setState(Y,A,an)}let se=!1;Y.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==Rn.state.version||Lt.outputColorSpace!==Rt||z.isBatchedMesh&&Lt.batching===!1||!z.isBatchedMesh&&Lt.batching===!0||z.isBatchedMesh&&Lt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Lt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Lt.instancing===!1||!z.isInstancedMesh&&Lt.instancing===!0||z.isSkinnedMesh&&Lt.skinning===!1||!z.isSkinnedMesh&&Lt.skinning===!0||z.isInstancedMesh&&Lt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Lt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Lt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Lt.instancingMorph===!1&&z.morphTexture!==null||Lt.envMap!==Ct||Y.fog===!0&&Lt.fog!==at||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==st.numPlanes||Lt.numIntersection!==st.numIntersection)||Lt.vertexAlphas!==kt||Lt.vertexTangents!==Ht||Lt.morphTargets!==It||Lt.morphNormals!==jt||Lt.morphColors!==he||Lt.toneMapping!==ue||Lt.morphTargetsCount!==ie)&&(se=!0):(se=!0,Lt.__version=Y.version);let fn=Lt.currentProgram;se===!0&&(fn=zs(Y,O,z));let Ii=!1,Qe=!1,ms=!1,fe=fn.getUniforms(),Mn=Lt.uniforms;if(Dt.useProgram(fn.program)&&(Ii=!0,Qe=!0,ms=!0),Y.id!==w&&(w=Y.id,Qe=!0),Ii||S!==A){Dt.buffers.depth.getReversed()?(et.copy(A.projectionMatrix),du(et),pu(et),fe.setValue(B,"projectionMatrix",et)):fe.setValue(B,"projectionMatrix",A.projectionMatrix),fe.setValue(B,"viewMatrix",A.matrixWorldInverse);let qn=fe.map.cameraPosition;qn!==void 0&&qn.setValue(B,Pt.setFromMatrixPosition(A.matrixWorld)),Wt.logarithmicDepthBuffer&&fe.setValue(B,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&fe.setValue(B,"isOrthographic",A.isOrthographicCamera===!0),S!==A&&(S=A,Qe=!0,ms=!0)}if(z.isSkinnedMesh){fe.setOptional(B,z,"bindMatrix"),fe.setOptional(B,z,"bindMatrixInverse");let an=z.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),fe.setValue(B,"boneTexture",an.boneTexture,I))}z.isBatchedMesh&&(fe.setOptional(B,z,"batchingTexture"),fe.setValue(B,"batchingTexture",z._matricesTexture,I),fe.setOptional(B,z,"batchingIdTexture"),fe.setValue(B,"batchingIdTexture",z._indirectTexture,I),fe.setOptional(B,z,"batchingColorTexture"),z._colorsTexture!==null&&fe.setValue(B,"batchingColorTexture",z._colorsTexture,I));let gs=q.morphAttributes;if((gs.position!==void 0||gs.normal!==void 0||gs.color!==void 0)&&Ot.update(z,q,fn),(Qe||Lt.receiveShadow!==z.receiveShadow)&&(Lt.receiveShadow=z.receiveShadow,fe.setValue(B,"receiveShadow",z.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Mn.envMap.value=Ct,Mn.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&O.environment!==null&&(Mn.envMapIntensity.value=O.environmentIntensity),Qe&&(fe.setValue(B,"toneMappingExposure",x.toneMappingExposure),Lt.needsLights&&vh(Mn,ms),at&&Y.fog===!0&&vt.refreshFogUniforms(Mn,at),vt.refreshMaterialUniforms(Mn,Y,k,W,d.state.transmissionRenderTarget[A.id]),Ji.upload(B,mc(Lt),Mn,I)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Ji.upload(B,mc(Lt),Mn,I),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&fe.setValue(B,"center",z.center),fe.setValue(B,"modelViewMatrix",z.modelViewMatrix),fe.setValue(B,"normalMatrix",z.normalMatrix),fe.setValue(B,"modelMatrix",z.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let an=Y.uniformsGroups;for(let qn=0,Yn=an.length;qn<Yn;qn++){let vc=an[qn];F.update(vc,fn),F.bind(vc,fn)}}return fn}function vh(A,O){A.ambientLightColor.needsUpdate=O,A.lightProbe.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function _h(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,O,q){Ut.get(A.texture).__webglTexture=O,Ut.get(A.depthTexture).__webglTexture=q;let Y=Ut.get(A);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=q===void 0,Y.__autoAllocateDepthBuffer||Ft.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,O){let q=Ut.get(A);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(A,O=0,q=0){C=A,b=O,R=q;let Y=!0,z=null,at=!1,yt=!1;if(A){let Ct=Ut.get(A);if(Ct.__useDefaultFramebuffer!==void 0)Dt.bindFramebuffer(B.FRAMEBUFFER,null),Y=!1;else if(Ct.__webglFramebuffer===void 0)I.setupRenderTarget(A);else if(Ct.__hasExternalTextures)I.rebindTextures(A,Ut.get(A.texture).__webglTexture,Ut.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let It=A.depthTexture;if(Ct.__boundDepthTexture!==It){if(It!==null&&Ut.has(It)&&(A.width!==It.image.width||A.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(A)}}let kt=A.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(yt=!0);let Ht=Ut.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ht[O])?z=Ht[O][q]:z=Ht[O],at=!0):A.samples>0&&I.useMultisampledRTT(A)===!1?z=Ut.get(A).__webglMultisampledFramebuffer:Array.isArray(Ht)?z=Ht[q]:z=Ht,y.copy(A.viewport),P.copy(A.scissor),L=A.scissorTest}else y.copy(gt).multiplyScalar(k).floor(),P.copy(wt).multiplyScalar(k).floor(),L=lt;if(Dt.bindFramebuffer(B.FRAMEBUFFER,z)&&Y&&Dt.drawBuffers(A,z),Dt.viewport(y),Dt.scissor(P),Dt.setScissorTest(L),at){let Ct=Ut.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ct.__webglTexture,q)}else if(yt){let Ct=Ut.get(A.texture),kt=O||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ct.__webglTexture,q||0,kt)}w=-1},this.readRenderTargetPixels=function(A,O,q,Y,z,at,yt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Ut.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&yt!==void 0&&(Rt=Rt[yt]),Rt){Dt.bindFramebuffer(B.FRAMEBUFFER,Rt);try{let Ct=A.texture,kt=Ct.format,Ht=Ct.type;if(!Wt.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Wt.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-Y&&q>=0&&q<=A.height-z&&B.readPixels(O,q,Y,z,ht.convert(kt),ht.convert(Ht),at)}finally{let Ct=C!==null?Ut.get(C).__webglFramebuffer:null;Dt.bindFramebuffer(B.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(A,O,q,Y,z,at,yt){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Ut.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&yt!==void 0&&(Rt=Rt[yt]),Rt){let Ct=A.texture,kt=Ct.format,Ht=Ct.type;if(!Wt.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Wt.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=A.width-Y&&q>=0&&q<=A.height-z){Dt.bindFramebuffer(B.FRAMEBUFFER,Rt);let It=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,It),B.bufferData(B.PIXEL_PACK_BUFFER,at.byteLength,B.STREAM_READ),B.readPixels(O,q,Y,z,ht.convert(kt),ht.convert(Ht),0);let jt=C!==null?Ut.get(C).__webglFramebuffer:null;Dt.bindFramebuffer(B.FRAMEBUFFER,jt);let he=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await fu(B,he,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,It),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,at),B.deleteBuffer(It),B.deleteSync(he),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,O=null,q=0){A.isTexture!==!0&&(Ss("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,A=arguments[1]);let Y=Math.pow(2,-q),z=Math.floor(A.image.width*Y),at=Math.floor(A.image.height*Y),yt=O!==null?O.x:0,Rt=O!==null?O.y:0;I.setTexture2D(A,0),B.copyTexSubImage2D(B.TEXTURE_2D,q,0,0,yt,Rt,z,at),Dt.unbindTexture()},this.copyTextureToTexture=function(A,O,q=null,Y=null,z=0){A.isTexture!==!0&&(Ss("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,A=arguments[1],O=arguments[2],z=arguments[3]||0,q=null);let at,yt,Rt,Ct,kt,Ht,It,jt,he,ue=A.isCompressedTexture?A.mipmaps[z]:A.image;q!==null?(at=q.max.x-q.min.x,yt=q.max.y-q.min.y,Rt=q.isBox3?q.max.z-q.min.z:1,Ct=q.min.x,kt=q.min.y,Ht=q.isBox3?q.min.z:0):(at=ue.width,yt=ue.height,Rt=ue.depth||1,Ct=0,kt=0,Ht=0),Y!==null?(It=Y.x,jt=Y.y,he=Y.z):(It=0,jt=0,he=0);let We=ht.convert(O.format),ie=ht.convert(O.type),Lt;O.isData3DTexture?(I.setTexture3D(O,0),Lt=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(I.setTexture2DArray(O,0),Lt=B.TEXTURE_2D_ARRAY):(I.setTexture2D(O,0),Lt=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);let Rn=B.getParameter(B.UNPACK_ROW_LENGTH),se=B.getParameter(B.UNPACK_IMAGE_HEIGHT),fn=B.getParameter(B.UNPACK_SKIP_PIXELS),Ii=B.getParameter(B.UNPACK_SKIP_ROWS),Qe=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,ue.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ue.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Ct),B.pixelStorei(B.UNPACK_SKIP_ROWS,kt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ht);let ms=A.isDataArrayTexture||A.isData3DTexture,fe=O.isDataArrayTexture||O.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let Mn=Ut.get(A),gs=Ut.get(O),an=Ut.get(Mn.__renderTarget),qn=Ut.get(gs.__renderTarget);Dt.bindFramebuffer(B.READ_FRAMEBUFFER,an.__webglFramebuffer),Dt.bindFramebuffer(B.DRAW_FRAMEBUFFER,qn.__webglFramebuffer);for(let Yn=0;Yn<Rt;Yn++)ms&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ut.get(A).__webglTexture,z,Ht+Yn),A.isDepthTexture?(fe&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ut.get(O).__webglTexture,z,he+Yn),B.blitFramebuffer(Ct,kt,at,yt,It,jt,at,yt,B.DEPTH_BUFFER_BIT,B.NEAREST)):fe?B.copyTexSubImage3D(Lt,z,It,jt,he+Yn,Ct,kt,at,yt):B.copyTexSubImage2D(Lt,z,It,jt,he+Yn,Ct,kt,at,yt);Dt.bindFramebuffer(B.READ_FRAMEBUFFER,null),Dt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else fe?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(Lt,z,It,jt,he,at,yt,Rt,We,ie,ue.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(Lt,z,It,jt,he,at,yt,Rt,We,ue.data):B.texSubImage3D(Lt,z,It,jt,he,at,yt,Rt,We,ie,ue):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,z,It,jt,at,yt,We,ie,ue.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,z,It,jt,ue.width,ue.height,We,ue.data):B.texSubImage2D(B.TEXTURE_2D,z,It,jt,at,yt,We,ie,ue);B.pixelStorei(B.UNPACK_ROW_LENGTH,Rn),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,se),B.pixelStorei(B.UNPACK_SKIP_PIXELS,fn),B.pixelStorei(B.UNPACK_SKIP_ROWS,Ii),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Qe),z===0&&O.generateMipmaps&&B.generateMipmap(Lt),Dt.unbindTexture()},this.copyTextureToTexture3D=function(A,O,q=null,Y=null,z=0){return A.isTexture!==!0&&(Ss("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,Y=arguments[1]||null,A=arguments[2],O=arguments[3],z=arguments[4]||0),Ss('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,O,q,Y,z)},this.initRenderTarget=function(A){Ut.get(A).__webglFramebuffer===void 0&&I.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?I.setTextureCube(A,0):A.isData3DTexture?I.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?I.setTexture2DArray(A,0):I.setTexture2D(A,0),Dt.unbindTexture()},this.resetState=function(){b=0,R=0,C=null,Dt.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}};var Es=class extends Fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var xl=new H,yl=new de,Ml=new de,l0=new H,Sl=new Yt,cr=new H,wo=new bi,bl=new Yt,To=new yr,Cr=class extends me{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Sc,this.bindMatrix=new Yt,this.bindMatrixInverse=new Yt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new si),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,cr),this.boundingBox.expandByPoint(cr)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new bi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,cr),this.boundingSphere.expandByPoint(cr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wo.copy(this.boundingSphere),wo.applyMatrix4(s),t.ray.intersectsSphere(wo)!==!1&&(bl.copy(s).invert(),To.copy(t.ray).applyMatrix4(bl),!(this.boundingBox!==null&&To.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,To)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new de,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Sc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Qh?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;yl.fromBufferAttribute(s.attributes.skinIndex,t),Ml.fromBufferAttribute(s.attributes.skinWeight,t),xl.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=Ml.getComponent(r);if(a!==0){let o=yl.getComponent(r);Sl.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(l0.copy(xl).applyMatrix4(Sl),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},Rs=class extends Fe{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ia=class extends nn{constructor(t=null,e=1,n=1,s,r,a,o,c,l=en,u=en,f,h){super(null,a,o,c,l,u,s,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},wl=new Yt,h0=new Yt,Ir=class i{constructor(t=[],e=[]){this.uuid=os(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Yt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Yt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:h0;wl.multiplyMatrices(o,e[r]),wl.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Ia(e,t,t,ln,wn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Rs),this.bones.push(a),this.boneInverses.push(new Yt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}};var Pr=class i extends sn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new H,u=new te;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,h=3;f<=e;f++,h+=3){let m=n+f/e*s;l.x=t*Math.cos(m),l.y=t*Math.sin(m),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[h]/t+1)/2,u.y=(a[h+1]/t+1)/2,c.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Te(a,3)),this.setAttribute("normal",new Te(o,3)),this.setAttribute("uv",new Te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var ai=class i extends sn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],f=new H,h=new H,m=[],g=[],v=[],p=[];for(let d=0;d<=n;d++){let M=[],_=d/n,x=0;d===0&&a===0?x=.5/e:d===n&&c===Math.PI&&(x=-.5/e);for(let E=0;E<=e;E++){let b=E/e;f.x=-t*Math.cos(s+b*r)*Math.sin(a+_*o),f.y=t*Math.cos(a+_*o),f.z=t*Math.sin(s+b*r)*Math.sin(a+_*o),g.push(f.x,f.y,f.z),h.copy(f).normalize(),v.push(h.x,h.y,h.z),p.push(b+x,1-_),M.push(l++)}u.push(M)}for(let d=0;d<n;d++)for(let M=0;M<e;M++){let _=u[d][M+1],x=u[d][M],E=u[d+1][M],b=u[d+1][M+1];(d!==0||a>0)&&m.push(_,x,b),(d!==n-1||c<Math.PI)&&m.push(x,E,b)}this.setIndex(m),this.setAttribute("position",new Te(g,3)),this.setAttribute("normal",new Te(v,3)),this.setAttribute("uv",new Te(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Cs=class i extends sn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],u=new H,f=new H,h=new H;for(let m=0;m<=n;m++)for(let g=0;g<=s;g++){let v=g/s*r,p=m/n*Math.PI*2;f.x=(t+e*Math.cos(p))*Math.cos(v),f.y=(t+e*Math.cos(p))*Math.sin(v),f.z=e*Math.sin(p),o.push(f.x,f.y,f.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),h.subVectors(f,u).normalize(),c.push(h.x,h.y,h.z),l.push(g/s),l.push(m/n)}for(let m=1;m<=n;m++)for(let g=1;g<=s;g++){let v=(s+1)*m+g-1,p=(s+1)*(m-1)+g-1,d=(s+1)*(m-1)+g,M=(s+1)*m+g;a.push(v,p,M),a.push(p,d,M)}this.setIndex(a),this.setAttribute("position",new Te(o,3)),this.setAttribute("normal",new Te(c,3)),this.setAttribute("uv",new Te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Lr=class extends ri{static get type(){return"ShadowMaterial"}constructor(t){super(),this.isShadowMaterial=!0,this.color=new qt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var is=class extends ri{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kl,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function lr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function u0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ss=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Pa=class extends ss{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bc,endingEnd:bc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case wc:r=t,o=2*e-n;break;case Tc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case wc:a=t,c=2*n-e;break;case Tc:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,m=this._weightNext,g=(n-e)/(s-e),v=g*g,p=v*g,d=-h*p+2*h*v-h*g,M=(1+h)*p+(-1.5-2*h)*v+(-.5+h)*g+1,_=(-1-m)*p+(1.5+m)*v+.5*g,x=m*p-m*v;for(let E=0;E!==o;++E)r[E]=d*a[u+E]+M*a[l+E]+_*a[c+E]+x*a[f+E];return r}},La=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=(n-e)/(s-e),f=1-u;for(let h=0;h!==o;++h)r[h]=a[l+h]*f+a[c+h]*u;return r}},Da=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},vn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=lr(e,this.TimeBufferType),this.values=lr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:lr(t.times,Array),values:lr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Da(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new La(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Pa(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case mr:e=this.InterpolantFactoryMethodDiscrete;break;case fa:e=this.InterpolantFactoryMethodLinear;break;case Zr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mr;case this.InterpolantFactoryMethodLinear:return fa;case this.InterpolantFactoryMethodSmooth:return Zr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&u0(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Zr,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],u=t[o+1];if(l!==u&&(o!==1||l!==t[0]))if(s)c=!0;else{let f=o*n,h=f-n,m=f+n;for(let g=0;g!==n;++g){let v=e[f+g];if(v!==e[h+g]||v!==e[m+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let f=o*n,h=a*n;for(let m=0;m!==n;++m)e[h+m]=e[f+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=fa;var Ti=class extends vn{constructor(t,e,n){super(t,e,n)}};Ti.prototype.ValueTypeName="bool";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=mr;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends vn{};Ua.prototype.ValueTypeName="color";var Na=class extends vn{};Na.prototype.ValueTypeName="number";var Fa=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let u=l+o;l!==u;l+=4)ge.slerpFlat(r,0,a,l-o,a,l,c);return r}},Dr=class extends vn{InterpolantFactoryMethodLinear(t){return new Fa(this.times,this.values,this.getValueSize(),t)}};Dr.prototype.ValueTypeName="quaternion";Dr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ai=class extends vn{constructor(t,e,n){super(t,e,n)}};Ai.prototype.ValueTypeName="string";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=mr;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Oa=class extends vn{};Oa.prototype.ValueTypeName="vector";var Ba=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){let m=l[f],g=l[f+1];if(m.global&&(m.lastIndex=0),m.test(u))return g}return null}}},f0=new Ba,za=class{constructor(t){this.manager=t!==void 0?t:f0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};za.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ur=class extends Fe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Nr=class extends Ur{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ao=new Yt,Tl=new H,Al=new H,ka=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new te(512,512),this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new As,this._frameExtents=new te(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Tl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Tl),Al.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Al),e.updateMatrixWorld(),Ao.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ao),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ao)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Va=class extends ka{constructor(){super(new Ar(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Is=class extends Ur{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.shadow=new Va}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Qa="\\[\\]\\.:\\/",d0=new RegExp("["+Qa+"]","g"),ja="[^"+Qa+"]",p0="[^"+Qa.replace("\\.","")+"]",m0=/((?:WC+[\/:])*)/.source.replace("WC",ja),g0=/(WCOD+)?/.source.replace("WCOD",p0),v0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ja),_0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ja),x0=new RegExp("^"+m0+g0+v0+_0+"$"),y0=["material","materials","bones","map"],Ha=class{constructor(t,e,n){let s=n||pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(d0,"")}static parseTrackName(t){let e=x0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);y0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pe.Composite=Ha;pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pe.prototype.GetterByBindingType=[pe.prototype._getValue_direct,pe.prototype._getValue_array,pe.prototype._getValue_arrayElement,pe.prototype._getValue_toArray];pe.prototype.SetterByBindingTypeAndVersioning=[[pe.prototype._setValue_direct,pe.prototype._setValue_direct_setNeedsUpdate,pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_array,pe.prototype._setValue_array_setNeedsUpdate,pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_arrayElement,pe.prototype._setValue_arrayElement_setNeedsUpdate,pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_fromArray,pe.prototype._setValue_fromArray_setNeedsUpdate,pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var eg=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Vt=(i=0,t=0,e=0)=>new H(i,t,e),Ei=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),tc=Vt(0,0,1),cs=Vt(0,-1,0),ec=Vt(1,0,0),Kl=new Yt,S0=new Yt,$l=(i,t,e)=>{let n=i.clone().normalize(),s=n.clone().cross(t);s.lengthSq()<1e-9&&s.copy(n).cross(Math.abs(n.z)<.9?tc:ec),s.normalize();let r=s.clone().cross(n);return e.makeBasis(n,r,s)},Ls=(i,t,e,n)=>new ge().setFromRotationMatrix(new Yt().multiplyMatrices($l(e,n,Kl),$l(i,t,S0).transpose())),Me=(i,t,e)=>new ge().setFromEuler(new hn(i,t,e,"ZXY")),zr=class i{constructor(t,e,n,s={}){let r=s.k||1;this.top=s.top||.86,this.ty=s.y||0,this.J=t,this.H=n||{},this.k=r,this.sz={},this.P=e,this.r={},this.par={};for(let o of e)this.r[o]=Vt(...t[o].slice(1)).multiplyScalar(r),this.par[o]=t[o][0];let a=this.r;this.UA=a.uaL.distanceTo(a.faL),this.FA=a.faL.distanceTo(a.haL),this.UL=a.ulL.distanceTo(a.llL),this.LL=a.llL.distanceTo(a.ftL),this.leg=this.UL+this.LL,this.arm=this.UA+this.FA}of(t){let e=this.H[t];return e?this.sz[t]||(this.sz[t]=new i(this.J,this.P,this.H,e)):this}hip(t){let e=Math.min(t.fl.p[2],t.fr.p[2]);return[t.h[0],t.h[1],t.h[2]-(1-this.k)*Math.max(0,t.h[2]-e)]}solve(t){let e=this.r,n={},s={},r=(c,l,u)=>{n[c]=l,s[c]=u},a=(c,l)=>e[l].clone().sub(e[c]),o=(c,l)=>{let u=this.par[c];r(c,n[u].clone().multiply(l),a(u,c).applyQuaternion(n[u]).add(s[u]))};r("hips",Me(...t.hr),Vt(...this.hip(t))),o("spine",Me(...t.sp)),o("chest",Me(...t.ch)),o("neck",Me(...t.nk)),o("head",Me(...t.hd)),o("hair",Me(t.hair?t.hair[0]:0,t.hair?t.hair[1]:0,0));for(let c of["L","R"]){let l=c==="L"?1:-1,u=t[c],f=n.chest,h=a("chest","ua"+c).applyQuaternion(f).add(s.chest),m=Vt(...u.p),g=m.clone().sub(h),v=Ei(g.length()/this.arm,0,1.2),p=g.clone().normalize();h.addScaledVector(p,.1*Ei(v-.55,0,.6)/.6);let d=p.dot(tc.clone().applyQuaternion(f));h.addScaledVector(tc.clone().applyQuaternion(f),.1*Ei(d,0,1));let M=m.clone().sub(h),_=Ei(M.length(),.16,this.arm*1.22),x=Math.max(1,_/(this.arm*.992)),E=this.UA*x,b=this.FA*x;M.normalize();let R=Vt(...u.e).applyQuaternion(f),C=R.clone().addScaledVector(M,-R.dot(M));C.lengthSq()<1e-6&&(C=Vt(0,1,0).applyQuaternion(f)),C.normalize();let w=Ei((E**2+_*_-b**2)/(2*E*_),-1,1),S=h.clone().addScaledVector(M,E*w).addScaledVector(C,E*Math.sqrt(1-w*w)),y=h.clone().addScaledVector(M,_),P=a("ua"+c,"fa"+c).normalize(),L=Vt(0,1,0),U=S.clone().sub(h).normalize(),V=y.clone().sub(S).normalize(),D=U.clone().cross(C);D.lengthSq()<1e-6&&D.copy(M).cross(C),D.normalize();let W=D.clone().cross(U).normalize(),k=D.clone().cross(V).normalize();r("ua"+c,Ls(P,L,U,W),h);let j=Ls(P,L,V,k),nt=u.d?Vt(...u.d).normalize():V.clone(),gt=u.n?Vt(...u.n):null,wt;if(u.d||u.n){let et=Vt(0,0,0).copy(Vt(-l*P.z*-1,0,0)).set(-Math.sin(0),0,0),Tt=Vt(P.z*l,0,-P.x*l).multiplyScalar(1);gt||(gt=Tt.clone().applyQuaternion(j)),wt=Ls(P,Tt,nt,gt)}else wt=j.clone();let lt=j.clone().invert().multiply(wt),X=new ge(lt.x*0,0,0,1);{let et=Vt(lt.x,lt.y,lt.z).dot(P);X.set(P.x*et,P.y*et,P.z*et,lt.w).normalize(),X.w<0&&(X.x*=-1,X.y*=-1,X.z*=-1,X.w*=-1)}r("fa"+c,j.clone().multiply(new ge().slerp(X,.55)),S),r("ha"+c,wt,y);let K=Vt(0,1,0),ct=u.c||0;o("f1"+c,new ge().setFromAxisAngle(K,l*ct*1.45)),o("f2"+c,new ge().setFromAxisAngle(K,l*ct*1.75));{let et=ct*(1-(u.x||0));o("i1"+c,new ge().setFromAxisAngle(K,l*et*1.45)),o("i2"+c,new ge().setFromAxisAngle(K,l*et*1.75))}o("th"+c,new ge().setFromAxisAngle(P,-l*(u.t??ct)*.9).multiply(new ge().setFromAxisAngle(K,l*(u.t??ct)*.7)))}for(let c of["L","R"]){let l=t["f"+c.toLowerCase()],u=Me(0,0,l.yaw||0),f=l.lift||0,h=Vt(...l.p),m=e["to"+c],g=e["ft"+c],v=u.clone().multiply(new ge().setFromAxisAngle(ec,f)).multiply(new ge().setFromAxisAngle(cs,l.roll||0)),p=f>=0?Vt(0,0,-.05):Vt(0,.22,-.05),d=g.clone().sub(m),M=h.clone().add(Vt(0,0,.05)).add(p.clone().applyQuaternion(u)).add(d.clone().sub(p).applyQuaternion(v)),_=a("hips","ul"+c).applyQuaternion(n.hips).add(s.hips),x=M.clone().sub(_),E=Ei(x.length(),.3,this.leg*.998);x.normalize();let b=l.k?Vt(...l.k):cs.clone().applyQuaternion(u).lerp(cs.clone().applyQuaternion(n.hips),.5).add(Vt((c==="L"?1:-1)*.18,0,0).applyQuaternion(n.hips)),R=b.addScaledVector(x,-b.dot(x));R.lengthSq()<1e-6&&(R=cs.clone()),R.normalize();let C=Ei((this.UL**2+E*E-this.LL**2)/(2*this.UL*E),-1,1),w=_.clone().addScaledVector(x,this.UL*C).addScaledVector(R,this.UL*Math.sqrt(1-C*C)),S=_.clone().addScaledVector(x,E),y=a("ul"+c,"ll"+c).normalize(),P=a("ll"+c,"ft"+c).normalize(),L=w.clone().sub(_).normalize(),U=S.clone().sub(w).normalize(),V=L.clone().cross(R).normalize();r("ul"+c,Ls(y,cs,L,V.clone().cross(L)),_),r("ll"+c,Ls(P,cs,U,V.clone().cross(U)),w),r("ft"+c,v,S),o("to"+c,new ge().setFromAxisAngle(ec,f>0?-f*.92:0))}return this.q=n,this.o=s,this}write(t,e){let n=Vt(e*this.k,e*this.k,e*this.k),s=this.k,r=new Yt,a=Vt();return this.P.forEach((o,c)=>{r.compose(a.copy(this.o[o]).multiplyScalar(e),this.q[o],n),r.multiply(Kl.makeTranslation(-this.r[o].x/s,-this.r[o].y/s,-this.r[o].z/s)),r.toArray(t,c*16)}),t}};var ve=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),xt=(i,t,e)=>i+(t-i)*e,N=(i,t,e)=>(e=ve((e-i)/(t-i)),e*e*(3-2*e));var ls=i=>(i=(i+Math.PI)%(2*Math.PI),i<0?i+Math.PI:i-Math.PI),En=Math.hypot,Se=1/60,Ce=i=>{let t=i.length,e=Array.isArray(i[0][1]),n=e?i[0][1].length:1,s=(a,o)=>e?i[a][1][o]:i[a][1],r=[];for(let a=0;a<n;a++){let o=[],c=[];for(let l=0;l<t-1;l++)o.push((s(l+1,a)-s(l,a))/(i[l+1][0]-i[l][0]));for(let l=0;l<t;l++)c.push(l===0||l===t-1||o[l-1]*o[l]<=0?0:3*(i[l+1][0]-i[l-1][0])/((2*i[l+1][0]-i[l][0]-i[l-1][0])/o[l-1]+(i[l+1][0]+i[l][0]-2*i[l-1][0])/o[l]));r.push(c)}return a=>{let o=0;for(;o<t-2&&a>=i[o+1][0];)o++;let c=i[o+1]?i[o+1][0]-i[o][0]:1,l=t<2?0:ve((a-i[o][0])/c),u=[];for(let f=0;f<n;f++){if(t<2){u.push(s(0,f));continue}let h=l*l,m=h*l;u.push((2*m-3*h+1)*s(o,f)+(m-2*h+l)*c*r[f][o]+(-2*m+3*h)*s(o+1,f)+(m-h)*c*r[f][o+1])}return e?u:u[0]}},De=class{constructor(t,e,n=1){this.x=t.slice(),this.v=t.map(()=>0),this.w=e,this.z=n}to(t,e,n=this.w,s=this.z){let r=Math.max(1,Math.ceil(n*e/.5)),a=e/r;for(let o=0;o<r;o++)for(let c=0;c<this.x.length;c++){let l=n*n*(t[c]-this.x[c])-2*s*n*this.v[c];this.v[c]+=l*a,this.x[c]+=this.v[c]*a}return this.x}},_n=class{constructor(t){Object.assign(this,{seed:1,st:{}},t);let e=this.st=Object.assign({bounce:1,sway:1,arms:1,lean:0,wide:1,crouch:0},t.st),n=this.h(t.x,t.y);this.g=n,this.pos=new De([t.x,t.y],9,1),this.yaw=t.yaw||0,this.yv=0,this.hz=new De([n+1.03],16,.8),this.sp=new De([0,0,0],11,.75),this.hr=new De([0,0,0],14,.9),this.ld=new De([0,0,0],13,.85),this.hair=new De([0,0],9,.35),this.H={L:new De([0,0,0],15,.72),R:new De([0,0,0],15,.72)},this.HD={L:new De([0,0,-1],14,.9),R:new De([0,0,-1],14,.9)},this.HN={L:new De([-1,0,0],14,.9),R:new De([1,0,0],14,.9)},this.C={L:.28,R:.28},this.E={L:new De([.5,.8,-.2],10,1),R:new De([-.5,.8,-.2],10,1)};let s=Vt(1,0,0).applyQuaternion(Me(0,0,this.yaw));this.F={};for(let[r,a]of[["L",1],["R",-1]]){let o=t.x+s.x*.19*a*e.wide,c=t.y+s.y*.19*a*e.wide,l=this.fw(this.yaw);this.F[r]={p:[o+l[0]*.1,c+l[1]*.1,this.h(o,c)],yaw:this.yaw+a*.14,lift:0,roll:0,sw:-1}}this.last="R",this.t=0,this.out=[],this.goal={v:[0,0],face:null,lean:[0,0,0],look:null,L:null,R:null,cr:0,fc:"smile",keys:null},this.first=1}fw(t){return[Math.sin(t),-Math.cos(t)]}step(t){let e=Se,n=this.t,s=this.st,r=this.pos,a=this.F,o=!!t.hip,c=0,l=0;if(o){let rt=r.x.slice();r.x=[t.hip[0],t.hip[1]],r.v=this.first?[0,0]:[(r.x[0]-rt[0])/e,(r.x[1]-rt[1])/e]}else{let rt=r.x[0],ht=r.x[1],St=0;if(t.v)c=t.v[0],l=t.v[1];else if(t.to){let it=t.to[0]-rt,Z=t.to[1]-ht,$=En(it,Z);St=Math.min(t.spd||1.6,$*(t.stop||3.2)),$>.004&&(c=it/$*St,l=Z/$*St)}let F=t.acc||xt(3.2,7,N(.2,1.3,En(...r.v)));r.v[0]+=(c-r.v[0])*Math.min(1,F*e),r.v[1]+=(l-r.v[1])*Math.min(1,F*e),t.push&&(r.v[0]+=t.push[0]*e*4,r.v[1]+=t.push[1]*e*4),r.x[0]+=r.v[0]*e,r.x[1]+=r.v[1]*e}let u=En(...r.v),[f,h]=r.x,m=t.face!=null?t.face:u>.35?Math.atan2(r.v[0],-r.v[1]):this.yaw,g=ls(m-this.yaw),v=t.turn||9;this.yv+=(v*v*g-2*v*this.yv)*e,o&&t.face!=null&&t.snap?(this.yaw=m,this.yv=0):this.yaw+=this.yv*e;let p=this.yaw,d=this.fw(p),M=[Math.cos(p),Math.sin(p)],_=r.v[0]*d[0]+r.v[1]*d[1],x=r.v[0]*M[0]+r.v[1]*M[1],E=N(2.1,3.2,u),b=xt(xt(.4,.33,N(.4,2,u)),.27,E)*(t.tempo||1)*(u<.9&&En(c,l)>.8?.72:1),R=.17*s.wide*(t.wide||1),C=t.brace||0,w=t.split||0;if(t.fl&&t.fr)for(let[rt,ht]of[["L",t.fl],["R",t.fr]]){let St=a[rt];St.p=ht.p.slice(),St.yaw=ht.yaw??p,St.lift=ht.lift||0,St.roll=ht.roll||0,St.k=ht.k,St.sw=-1,St.st=n}else{let rt=($t,ot)=>{let ye=$t==="L"?1:-1,be=xt(R,.09,E*.8+.2*N(.8,2,u));return[f+r.v[0]*ot+M[0]*be*ye+d[0]*(.08+C+($t===(t.fwd||"L")?1:-1)*w),h+r.v[1]*ot+M[1]*be*ye+d[1]*(.08+C+($t===(t.fwd||"L")?1:-1)*w)]};for(let $t of["L","R"]){let ot=a[$t];if(ot.k=null,ot.sw>=0){ot.sw+=e/ot.T;let ye=(1-Math.min(1,ot.sw))*ot.T,be=rt($t,ye+b*.52*N(.2,1,u));ot.to=ot.to?[xt(ot.to[0],be[0],.35),xt(ot.to[1],be[1],.35)]:be;let oe=ve(ot.sw),Ie=oe*oe*(3-2*oe)*.6+.4*oe,_e=this.h(...ot.to),on=xt(ot.from[2],_e,N(.05,.75,oe)),Ci=(.1+.07*N(.5,2.5,u)+.06*E)*s.bounce*(t.high||1)+Math.max(0,_e-ot.from[2])*.35;ot.p=[xt(ot.from[0],ot.to[0],Ie),xt(ot.from[1],ot.to[1],Ie),on+Ci*Math.sin(Math.PI*Math.pow(oe,.8))],ot.yaw+=ls(p+($t==="L"?1:-1)*.12*s.wide-ot.yaw)*Math.min(1,e*14),ot.lift=xt(ot.l0,-.28*N(.4,1.4,u)*(_>0?1:0),N(0,.7,oe))+.35*Math.sin(Math.PI*oe)*N(.6,2,u),ot.sw>=1&&(ot.sw=-1,ot.p=[ot.to[0],ot.to[1],_e],ot.to=null,ot.st=n,ot.land=n,this.last=$t)}else{let ye=(f-ot.p[0])*d[0]+(h-ot.p[1])*d[1]+.08,be=ye>.1?ve((ye-.1)*1.9,0,.85)*N(.3,1.2,u):0;t.tapR!=null&&$t==="R"?(ot.lift=-t.tapR,ot.roll=0):ot.lift+=((ot.land!=null&&n-ot.land<.1&&ot.lift<0?0:be)-ot.lift)*Math.min(1,e*22),ot.roll*=.9}}let ht=this.last==="L"?"R":"L",St=a[ht],F=a[this.last],it=rt(ht,b*.5),Z=En(it[0]-St.p[0],it[1]-St.p[1]),$=Math.abs(ls(p-St.yaw)),mt=u>.35?.1:t.still?.5:.17,dt=$t=>{let ot=a[$t];ot.sw=0,ot.T=b*(u<.5,1),ot.from=ot.p.slice(),ot.l0=ot.lift,ot.to=null},Bt=St.sw>=0||F.sw>=0,Qt=xt(.09,-.02,N(.5,2.6,u));if(!Bt&&n-(F.st||-1)>Qt)if(Z>mt||$>.45)dt(ht);else{let $t=rt(this.last,b*.5);(En($t[0]-F.p[0],$t[1]-F.p[1])>mt*1.25||Math.abs(ls(p-F.yaw))>.5)&&dt(this.last)}else E>.4&&F.sw>.62&&St.sw<0&&dt(ht)}let S=a.L,y=a.R,P=rt=>{let ht=a[rt],St=En(f-ht.p[0]+d[0]*.1,h-ht.p[1]+d[1]*.1);return ht.p[2]+.13+Math.sqrt(Math.max(.2,.925**2-Math.min(.8,St*St)))+ht.lift*.16+.04},L=S.sw>=0?0:1,U=y.sw>=0?0:1,V=L+U||1,D=!L&&!U,W=D?(P("L")+P("R"))/2+.05:(L*P("L")+U*P("R"))/V,k=(t.cr||0)+s.crouch+.03,j=Math.sin(n*2.1+this.seed*3)*.008,nt=.55*(U-L)*0+(.045*(this.seed%2?1:-1)+Math.sin(n*.63+this.seed*2.3)*.04)*(1-N(.1,.6,u))*(t.calm??1),gt=o?(this.hz.x[0]=t.hip[2],this.hz.v[0]=0,t.hip[2]):this.hz.to([W-k*.62+j],e,E>.5?22:19,.85)[0],wt=(S.p[0]-f)*d[0]+(S.p[1]-h)*d[1],lt=(y.p[0]-f)*d[0]+(y.p[1]-h)*d[1],X=ve(wt-lt,-1.2,1.2),K=((U&&!L?1:0)-(L&&!U?1:0))*.075*s.sway,ct=t.lean||[0,0,0],et=[c-r.v[0],l-r.v[1]],Tt=o?0:et[0]*d[0]+et[1]*d[1],Pt=o?0:et[0]*M[0]+et[1]*M[1],At=ve(k*1,0,.9),Zt=this.hr.to([(t.hr?t.hr[0]:0)+ct[0]*.34+At*.35+E*.1,(t.hr?t.hr[1]:0)+ct[1]*.3-K+nt*.8,X*.24*s.sway+(t.hr?t.hr[2]:0)],e),zt=this.sp.to([ct[0]*.66+s.lean+ve(Tt*.09,-.25,.3)+E*.14+At*.3+j*1.5,ct[1]*.7+ve(Pt*.06,-.2,.2)+K*1.3-nt*1.5,ct[2]-X*.42*s.arms],e);this.sw??=new De([0],15,.9);let le=this.sw.to([(U-L)*-.045*(u>.1?1:0)*s.sway+nt],e)[0],B=f+M[0]*le,ke=h+M[1]*le,Ft={h:[B,ke,gt],hr:[Zt[0],Zt[1],p+Zt[2]],sp:[zt[0]*.45,zt[1]*.45,zt[2]*.4],ch:[zt[0]*.55,zt[1]*.55,zt[2]*.6-Zt[2]*.5]},Wt=[Zt[0]+zt[0],Zt[1]+zt[1],p+Zt[2]*.5+zt[2]],Dt=0,re=0,Ut=0;if(t.look){let rt=[B-Math.sin(-Wt[2])*0,ke,gt+1.45+.32*(this.rig.top>.9?1:0)],ht=t.look[0]-rt[0],St=t.look[1]-rt[1],F=t.look[2]-rt[2];re=ve(ls(Math.atan2(ht,-St)-Wt[2]),-1.25,1.25),Dt=ve(-Math.atan2(F,En(ht,St)),-.7,.7)}else re=ve(ls(m-Wt[2]),-.8,.8);t.nod&&(Dt+=t.nod),t.tilt&&(Ut+=t.tilt);let I=1-N(.1,.8,u),T=Math.sin(n*.9+this.seed*5)*.05*I,G=Math.sin(n*1.37+this.seed*7)*.03*I,Q=this.ld.to([Dt-Wt[0]*.85+G,Ut-Wt[1]*.8+G*.6,re+T],e,t.snapl||13);Ft.nk=[Q[0]*.4,Q[1]*.4,Q[2]*.4],Ft.hd=[Q[0]*.6,Q[1]*.6,Q[2]*.6];let tt=Me(...Ft.hr).multiply(Me(...Ft.sp)).multiply(Me(...Ft.ch)),J=this.rig.k,Et=Vt(...this.rig.hip({h:Ft.h,fl:a.L,fr:a.R})).add(Vt(0,0,.2*J).applyQuaternion(Me(...Ft.hr))).add(Vt(0,.01*J,.26*J).applyQuaternion(Me(...Ft.hr).multiply(Me(...Ft.sp)))),vt=rt=>Vt(...rt).multiplyScalar(J).applyQuaternion(tt).add(Et),Mt=tt.clone().invert(),Jt=rt=>Vt(...rt).sub(Et).applyQuaternion(Mt).divideScalar(J);this.co=Et,this.cq=tt;for(let[rt,ht]of[["L",1],["R",-1]]){let St=t[rt]||{},F=rt==="L"?lt:wt,it,Z=St.d||null,$=St.n||null,mt=St.c??.28,dt=St.e||[ht*.45,.9,-.25],Bt=St.k||15;if(St.p)it=St.w?Jt(St.p):Vt(...St.p),Z&&St.w&&(Z=Vt(...Z).applyQuaternion(Mt).toArray()),$&&St.w&&($=Vt(...$).applyQuaternion(Mt).toArray());else{let oe=ve(F*(1.05+.1*E)*s.arms,-.8,.8),Ie=E*.85+.1+.12*N(.5,1.6,u),_e=.33,on=-.6+E*.42+Math.abs(oe)*.1+Math.max(0,oe)*(.18+.2*E);it=Vt(ht*(.4-E*.08-.1*Math.max(0,oe)),-oe*.72-.08-E*.1,on+Math.sin(n*2.1+this.seed+ht)*.008),Z=[ht*-.1,-.25-Ie*.6-oe*.5,-1+Ie*.5],$=[-ht*.9,.25,-.1],Bt=17}let Qt=this.H[rt];if(this.first&&(Qt.x=it.toArray(),Z&&(this.HD[rt].x=Z.slice()),$&&(this.HN[rt].x=$.slice())),Bt>=60){let oe=it.toArray(),Ie=St.b??1;for(let _e=0;_e<3;_e++){let on=xt(Qt.x[_e],oe[_e],Ie);Qt.v[_e]=(on-Qt.x[_e])/e*.6,Qt.x[_e]=on}}{let oe=it.toArray(),Ie=(this.lq||={})[rt];this.so||={L:1,R:1},Ie&&En(oe[0]-Ie[0],oe[1]-Ie[1],oe[2]-Ie[2])>.25&&(this.so[rt]=0),this.lq[rt]=oe,this.so[rt]=Math.min(1,this.so[rt]+e/.22)}let $t=Bt>=60?Qt.x:Qt.to(it.toArray(),e,Bt*(.3+.7*N(0,1,this.so[rt])),St.z||.74),ot=vt($t),ye=this.HD[rt].to(Z||Vt(...$t).sub(Vt(ht*.4,0,.25)).normalize().toArray(),e,16,.9),be=this.HN[rt].to($||[-ht*.8,0,-.4],e,16,.95);this.C[rt]+=(mt-this.C[rt])*Math.min(1,e*18),Ft[rt]={p:ot.toArray(),e:(()=>{let oe=this.E[rt].to(dt,e),Ie=this.eb&&this.eb[rt];if(!Ie)return oe.slice();let _e=En(...oe)||1;return oe.map((on,Ci)=>on/_e*.22+Ie[Ci]*.78)})(),d:Vt(...ye).applyQuaternion(tt).toArray(),n:Vt(...be).applyQuaternion(tt).toArray(),c:this.C[rt],t:St.t,x:(this.X||={L:0,R:0},this.X[rt]+=((St.ix?1:0)-this.X[rt])*Math.min(1,e*18))}}let st=[r.v[0]*d[0]+r.v[1]*d[1],r.v[0]*M[0]+r.v[1]*M[1]],bt=this.hair.to([ve(st[0]*.1+this.hz.v[0]*-.05-Q[0]*.5,-.5,.6),ve(-st[1]*.12-Q[1]*.6-this.yv*.05,-.5,.5)],e);Ft.hair=[bt[0],bt[1]];for(let rt of["L","R"]){let ht=a[rt];Ft["f"+rt.toLowerCase()]={p:ht.p.slice(),yaw:ht.yaw,lift:ht.lift,roll:ht.roll,k:ht.k||null}}let Nt=(n*.31+this.seed*.37)%1,Ot=t.fc||"smile";Ft.fc=Ot==="smile"&&(Nt<.012||Nt>.5&&Nt<.51)?"blink":Ot,this.rig.solve(Ft);let _t=this.rig.o;this.w={};{let rt=this.rig.q.chest.clone().invert();this.eb=this.eb||{};for(let ht of["L","R"]){let St=_t["ua"+ht].clone().add(_t["ha"+ht]).multiplyScalar(.5),F=_t["ha"+ht].clone().sub(_t["ua"+ht]).normalize(),it=_t["fa"+ht].clone().sub(St);it.addScaledVector(F,-it.dot(F)),it.lengthSq()>1e-5&&(this.eb[ht]=it.normalize().applyQuaternion(rt).toArray())}}{let rt=_t.head.clone().add(Vt(0,-.3*J,(this.rig.top>.9?.7:.45)*J).applyQuaternion(this.rig.q.head));this.w.face=rt.toArray()}for(let rt of["haL","haR","head","chest","hips","f1L","f1R"])this.w[rt]=_t[rt].toArray();return this.hc=Vt(0,-.14*J,.6*J).applyQuaternion(this.rig.q.head).add(_t.head),this.hq=this.rig.q.head.clone(),this.w.joint=this.w.head,this.w.head=this.w.face,this.top=Vt(0,this.rig.ty*J,this.rig.top*J).applyQuaternion(this.rig.q.head).add(_t.head).toArray(),this.headq=this.rig.q.head.toArray(),this.p=Ft,this.t+=e,this.first=0,Ft}};var rn=Uint8Array,hs=Uint16Array,b0=Int32Array,Ql=new rn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),jl=new rn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),w0=new rn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),th=function(i,t){for(var e=new hs(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var s=new b0(e[30]),n=1;n<30;++n)for(var r=e[n];r<e[n+1];++r)s[r]=r-e[n]<<5|n;return{b:e,r:s}},eh=th(Ql,2),nh=eh.b,T0=eh.r;nh[28]=258,T0[258]=28;var ih=th(jl,0),A0=ih.b,og=ih.r,sc=new hs(32768);for(ee=0;ee<32768;++ee)Hn=(ee&43690)>>1|(ee&21845)<<1,Hn=(Hn&52428)>>2|(Hn&13107)<<2,Hn=(Hn&61680)>>4|(Hn&3855)<<4,sc[ee]=((Hn&65280)>>8|(Hn&255)<<8)>>1;var Hn,ee,Ds=(function(i,t,e){for(var n=i.length,s=0,r=new hs(t);s<n;++s)i[s]&&++r[i[s]-1];var a=new hs(t);for(s=1;s<t;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(e){o=new hs(1<<t);var c=15-t;for(s=0;s<n;++s)if(i[s])for(var l=s<<4|i[s],u=t-i[s],f=a[i[s]-1]++<<u,h=f|(1<<u)-1;f<=h;++f)o[sc[f]>>c]=l}else for(o=new hs(n),s=0;s<n;++s)i[s]&&(o[s]=sc[a[i[s]-1]++]>>15-i[s]);return o}),Us=new rn(288);for(ee=0;ee<144;++ee)Us[ee]=8;var ee;for(ee=144;ee<256;++ee)Us[ee]=9;var ee;for(ee=256;ee<280;++ee)Us[ee]=7;var ee;for(ee=280;ee<288;++ee)Us[ee]=8;var ee,sh=new rn(32);for(ee=0;ee<32;++ee)sh[ee]=5;var ee;var E0=Ds(Us,9,1);var R0=Ds(sh,5,1),nc=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},xn=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},ic=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},C0=function(i){return(i+7)/8|0},I0=function(i,t,e){return(t==null||t<0)&&(t=0),(e==null||e>i.length)&&(e=i.length),new rn(i.subarray(t,e))};var P0=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],yn=function(i,t,e){var n=new Error(t||P0[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,yn),!e)throw n;return n},L0=function(i,t,e,n){var s=i.length,r=n?n.length:0,a=s*8,o=!e,c=t.i,l=o||c!=2,u=t.f||0,f=t.p||0,h=t.b||0,m=t.l,g=t.d,v=t.m,p=t.n;if(!s||u&&!m)return o?new rn(0):e.subarray(0,t.b||0);o&&(e=new rn(s*3));var d=function(Zt){var zt=e.length;if(Zt>zt){var le=new rn(Math.max(zt*2,Zt));le.set(e),e=le}};do{if(!m){u=xn(i,f,1);var M=xn(i,f+1,3);if(f+=3,M)if(M==1)m=E0,g=R0,v=9,p=5;else if(M==2){var b=xn(i,f,31)+257,R=xn(i,f+10,15)+4,C=b+xn(i,f+5,31)+1;f+=14;for(var w=new rn(C),S=new rn(19),y=0;y<R;++y)S[w0[y]]=xn(i,f+y*3,7);f+=R*3;for(var P=nc(S),L=(1<<P)-1,U=Ds(S,P,1),y=0;y<C;){var V=U[xn(i,f,L)];f+=V&15;var _=V>>4;if(_<16)w[y++]=_;else{var D=0,W=0;for(_==16?(W=3+xn(i,f,3),f+=2,D=w[y-1]):_==17?(W=3+xn(i,f,7),f+=3):_==18&&(W=11+xn(i,f,127),f+=7);W--;)w[y++]=D}}var k=w.subarray(0,b),j=w.subarray(b);v=nc(k),p=nc(j),m=Ds(k,v,1),g=Ds(j,p,1)}else yn(1);else{var _=C0(f)+4,x=i[_-4]|i[_-3]<<8,E=_+x;if(E>s){c&&yn(0);break}l&&d(h+x),e.set(i.subarray(_,Math.min(E,_+e.length-h)),h),t.b=h+=x,t.p=f=E*8,t.f=u;continue}if(f>a){c&&yn(0);break}}l&&d(h+131072);for(var nt=(1<<v)-1,gt=(1<<p)-1,wt=f;;wt=f){var D=m[ic(i,f)&nt],lt=D>>4;if(f+=D&15,f>a){c&&yn(0);break}if(D||yn(2),lt<256)e[h++]=lt;else if(lt==256){wt=f,m=null;break}else{var X=lt-254;if(lt>264){var y=lt-257,K=Ql[y];X=xn(i,f,(1<<K)-1)+nh[y],f+=K}var ct=g[ic(i,f)&gt],et=ct>>4;ct||yn(3),f+=ct&15;var j=A0[et];if(et>3){var K=jl[et];j+=ic(i,f)&(1<<K)-1,f+=K}if(f>a){c&&yn(0);break}l&&d(h+131072);var Tt=h+X;if(h<j){var Pt=r-j,At=Math.min(j,Tt);for(Pt+h<0&&yn(3);h<At;++h)e[h]=n[Pt+h]}for(;h<Tt;++h)e[h]=e[h-j]}}t.l=m,t.p=wt,t.b=h,t.f=u,m&&(u=1,t.m=v,t.d=g,t.n=p)}while(!u&&(l||h<e.length));return h!=e.length&&o?I0(e,0,h):e.subarray(0,h)};var D0=new rn(0);var U0=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&yn(6,"invalid gzip data");var t=i[3],e=10;t&4&&(e+=(i[10]|i[11]<<8)+2);for(var n=(t>>3&1)+(t>>4&1);n>0;n-=!i[e++]);return e+(t&2)},N0=function(i){var t=i.length;return(i[t-4]|i[t-3]<<8|i[t-2]<<16|i[t-1]<<24)>>>0};function rh(i,t){var e=U0(i),n=i.length-e-8,s=N0(i);return(n<0||s>n*1032)&&yn(6,"invalid gzip data"),L0(i.subarray(e,-8),{i:2},t&&t.out||new rn(s),t&&t.dictionary)}var F0=typeof TextDecoder<"u"&&new TextDecoder,O0=0;try{F0.decode(D0,{stream:!0}),O0=1}catch{}var Le=.8,rc=2560*15/(2560/137.14),oc=3.5,oh=15,ah=.9*137.14,kr=class i{put(t,e,n,s=1){t.visible=!!e,e&&(t.position.set(e[0]*Le,e[1]*Le,e[2]*Le),t.quaternion.fromArray(n),t.scale.setScalar(Le*s))}constructor(t){this.rig=t;let e=this.r=new Rr({alpha:!0,antialias:!0,premultipliedAlpha:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"});e.setClearColor(0,0),e.shadowMap.enabled=!0,e.shadowMap.type=Ga,e.toneMapping=Wa,e.toneMappingExposure=.8,e.outputColorSpace=qe;let n=this.s=new Es;this.cam=new He(30,2,1,60),this.cam.position.set(0,-oh,oc),this.cam.up.set(0,0,1),this.cam.lookAt(0,0,oc),this.cam.updateMatrixWorld(),this.hemi=new Nr(10466559,5911584,1),this.hemi.position.set(0,0,1),n.add(this.hemi);let s=this.spot=new Is(16770752,3.4);s.position.set(-2.4,-9.5,10.5),s.target.position.set(0,0,1.2),s.castShadow=!0,Object.assign(s.shadow.camera,{left:-7.5,right:7.5,top:5.5,bottom:-4.5,near:2,far:26}),s.shadow.mapSize.set(2048,2048),s.shadow.bias=-6e-4,s.shadow.normalBias=.02,s.shadow.radius=4,n.add(s,s.target);let r=(g,v,p,d,M)=>{let _=new Is(d,M);return _.position.set(g,v,p),n.add(_),_};this.rl=r(-6,7,5,8825087,2.6),this.rr=r(6,7,5,16763024,2),this.fl=r(5,-9,2.5,16756848,.75);let a=new Es,o=(g,v,p,d,M,_)=>{let x=new me(new wi(M,_),new oi({color:new qt(g).multiplyScalar(6),side:2}));x.position.set(v,p,d),x.lookAt(0,0,0),a.add(x)};o(16773336,-4,-6,6,5,3),o(8363263,6,-3,4,3,3),o(16754784,3,-6,-2,6,1),o(6981375,0,7,4,8,3),a.add(new me(new ai(20),new oi({color:1712184,side:1})));let c=new ns(e);n.environment=c.fromScene(a,.04).texture,n.environmentIntensity=.55;let l=new oi({colorWrite:!1}),u=new Lr({opacity:.55,color:328716}),f=(g,v,p,d,M,_)=>{let x=new Vn(d,M,_),E=new me(x,l);E.position.set(g,v,p),E.renderOrder=-2,n.add(E);let b=new me(x,u);b.position.copy(E.position),b.scale.setScalar(1.002),b.receiveShadow=!0,b.renderOrder=-1,n.add(b)};if(!i.bare)for(let[g,v,p]of[[-2.6,-.1,1.25],[0,-.35,1.7],[2.6,-.1,.92]])f(g,v,.46+p/2,2.2,1.76,p);if(!i.bare)for(let g of[-6.05,6.05]){let v=new me(new Vn(.98,.6,5.7),l);v.position.set(g,.2,2.85),v.renderOrder=-2,n.add(v)}if(!i.bare)for(let[g,v,p,d,M]of[[-4.35,-1.2,.62,.5,.3],[-4.6,-.3,.7,.85,-.2],[-3.95,-1.85,.42,.34,.7],[4.3,-1.3,.6,.46,-.35],[4.6,-.3,.72,.72,.15],[3.8,-1.95,.4,.42,-.6]]){let _=new Vn(p,p,d*1.12),x=new me(_,l),E=new me(_,u);for(let b of[x,E])b.position.set(g,v,.46+d*.56),b.rotation.z=M;x.renderOrder=-2,E.scale.setScalar(1.003),E.receiveShadow=!0,E.renderOrder=-1,n.add(x,E)}let h=new me(new Pr(5.05,64),u);h.position.set(0,.6,.465),h.receiveShadow=!0,h.renderOrder=-1,n.add(h);let m=new me(new wi(40,16),u);m.position.set(0,1,.02),m.receiveShadow=!0,m.renderOrder=-1,n.add(m),this.m=new is({vertexColors:!0,roughness:1,metalness:1,side:gn,shadowSide:Tn}),this.m.onBeforeCompile=g=>{g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 rm;varying vec2 vRm;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRm=rm;`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vRm;`).replace("#include <color_fragment>","diffuseColor.rgb*=pow(vColor.rgb,vec3(2.2));float ao_=vColor.a;").replace("#include <roughnessmap_fragment>","float roughnessFactor=vRm.x;").replace("#include <metalnessmap_fragment>","float skin_=smoothstep(.004,.018,vRm.y)*step(vRm.y,.03);float metalnessFactor=vRm.y*(1.-skin_);").replace("#include <aomap_fragment>","float aa=mix(.30,1.,ao_);reflectedLight.indirectDiffuse*=aa*aa;reflectedLight.directDiffuse*=mix(.72,1.,ao_);reflectedLight.indirectSpecular*=aa*aa;").replace("#include <opaque_fragment>",`outgoingLight+=diffuseColor.rgb*vec3(1.,.78,.70)*skin_*.17;float fr=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.);outgoingLight+=diffuseColor.rgb*fr*.55*(1.-vRm.y)*smoothstep(.3,.8,vRm.x);
#include <opaque_fragment>`)},this.pp={},this.s.add(this.cw=B0()),this.cw.visible=!1}parse(t){let e=rh(new Uint8Array(t)),n=new DataView(e.buffer,e.byteOffset).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(e.subarray(4,4+n))),r=e.byteOffset+4+n,a={};for(let[o,c]of Object.entries(s.parts)){let l=c.a.map(([h,m,g])=>new{"<i2":Int16Array,"|i1":Int8Array,"|u1":Uint8Array,"<u2":Uint16Array,"<u4":Uint32Array}[g](e.buffer.slice(r+h,r+h+m*{"<i2":2,"|i1":1,"|u1":1,"<u2":2,"<u4":4}[g]))),u=new sn,f=new Float32Array(l[0].length);for(let h=0;h<f.length;h++)f[h]=l[0][h]/8192;if(u.setAttribute("position",new xe(f,3)),u.setAttribute("normal",new xe(l[1],4,!0)),u.setAttribute("color",new xe(l[2],4,!0)),u.setAttribute("rm",new xe(l[3],2,!0)),u.setAttribute("skinIndex",new xe(l[4],4)),u.setAttribute("skinWeight",new xe(l[5],4,!0)),u.setIndex(new xe(l[6],1)),c.t){u.morphTargetsRelative=!0;let h=u.morphAttributes={position:[],normal:[]};u.names=Object.keys(c.t);for(let m of u.names){let[g,v]=c.t[m].map(([M,_,x])=>x==="<i2"?new Int16Array(e.buffer.slice(r+M,r+M+_*2)):new Int8Array(e.buffer.slice(r+M,r+M+_))),p=new Float32Array(g.length),d=new Float32Array(g.length);for(let M=0;M<g.length;M++)p[M]=g[M]/16384,d[M]=v[M]/63;h.position.push(new xe(p,3)),h.normal.push(new xe(d,3))}}a[o]=u}return a}add(t,e){let n=this.parse(e),s=this.rig.P.length,r=[...Array(s)].map(()=>{let l=new Rs;return l.matrixAutoUpdate=l.matrixWorldAutoUpdate=!1,l}),a=new Ir(r,r.map(()=>new Yt)),o=new On,c={bones:r,g:o,rig:this.rig.of(t),part:{},on:"smile",m:new Float32Array(s*16)};for(let[l,u]of Object.entries(n)){let f=new Cr(u,this.m);f.bind(a,new Yt),u.names&&f.updateMorphTargets(),f.frustumCulled=!1,f.castShadow=l!=="eyes",f.receiveShadow=!0,f.visible=!0,o.add(f),c.part[l]=f}return o.visible=!1,this.s.add(o),this.pp[t]=c}pose(t,e){let n=this.pp[t];n&&(n.g.visible=!!e,e&&(n.rig.solve(e).write(n.m,Le),n.bk=0,n.bones.forEach((s,r)=>s.matrixWorld.fromArray(n.m,r*16)),this.face(n,t,e)))}face(t,e,n){let s=n.ex||{[n.fc||"smile"]:1},r=t.part.face,a=t.part.eyes;if(!r)return;let o=e==="graham",c={};for(let f in s){let h=s[f];if(!o)c[f]=(c[f]||0)+h;else for(let[m,g]of{blink:[["blink",1]],shock:[["shock",.45]],shout:[["talk",.55]],talk:[["talk",.6]],tiny:[["smile",.32]]}[f]||[])c[m]=(c[m]||0)+h*g}r.geometry.names.forEach((f,h)=>r.morphTargetInfluences[h]=c[f]||0);let l=Math.min(1,(c.blink||0)*1.3+(c.laugh||0)*1.15),u=(n.ey||[0,0]).map(f=>f*(1-l));a.geometry.names.forEach((f,h)=>a.morphTargetInfluences[h]=f==="right"?Math.max(0,u[0]):f==="left"?Math.max(0,-u[0]):f==="up"?Math.max(0,u[1]):f==="down"?Math.max(0,-u[1]):l)}snow(t){for(this.sb??=[];this.sb.length<t.length;){let e=new me(this.sg??=new ai(1,14,10),this.sm??=new is({color:16054527,roughness:.9,emissive:9413840,emissiveIntensity:.25}));e.castShadow=!0,this.s.add(e),this.sb.push(e)}this.sb.forEach((e,n)=>{let s=t[n];e.visible=!!s,s&&(e.position.set(s[0]*Le,s[1]*Le,s[2]*Le),e.scale.setScalar(s[3]*Le))})}soft(){let t=this.spot.shadow;t.mapSize.set(1024,1024),t.map&&(t.map.dispose(),t.map=null)}light(t){this.r.toneMappingExposure=.8*t}render(t,e,n,s){(this.w!==n||this.hh!==s)&&(this.w=n,this.hh=s,this.r.setSize(n,s,!1));let r=e.x1-e.x0,a=e.y1-e.y0,o=rc*t.z,c=1,l=60,u=this.cam.projectionMatrix,f=Math.max(0,Math.min(1,(.95-t.z)/.21)),h=f*f*(3-2*f)*3.4;if(h)for(let v in this.pp){let p=this.pp[v],d=p.g.visible&&p.rig.o.hips;if(d&&d.x*Le>2.3&&d.y*Le<-3&&!p.bk){p.bk=1;let M=d.x*Le<3.4;p.bones.forEach(_=>{M?_.matrixWorld.elements[12]-=h*.13:_.matrixWorld.elements[13]+=h})}}let m=(2*t.x-2*e.x0)/r-1,g=1-2*(t.b-(640+ah)*t.z-e.y0)/a;return u.set(2*o/r,0,-m,0,0,2*o/a,-g,0,0,0,-(l+c)/(l-c),-2*l*c/(l-c),0,0,-1,0),this.cam.projectionMatrixInverse.copy(u).invert(),this.r.render(this.s,this.cam),this.r.domElement}at(t,e,n,s){let r=n+oh;return[t.x+rc*t.z*e/r,t.b-(640+ah)*t.z-(s-oc)*rc*t.z/r]}};function B0(){let i=new On,t=(M,_,x,E={})=>new is({color:new qt(M),roughness:_,metalness:x,...E}),e=t(16757542,.26,.62,{emissive:11561480,emissiveIntensity:.42}),n=t(16183784,.95,0),s=t(11013916,.7,0),r=(M,_,x=[0,0,0],E)=>{let b=new me(M,_);return b.position.set(...x),E&&b.rotation.set(...E),b.castShadow=!0,b.receiveShadow=!0,i.add(b),b},a=.31,o=8,c=[],l=96,u=[],f=[];for(let[M,_]of[[0,a],[1,a-.022]])for(let x=0;x<=l;x++){let E=x/l*2*Math.PI,b=x/l*o%1,R=.13+.2*Math.pow(1-Math.abs(b*2-1),1.25),C=1+.16*R/.33;u.push(Math.cos(E)*_,Math.sin(E)*_,-.06,Math.cos(E)*_*C,Math.sin(E)*_*C,R)}let h=(l+1)*2;for(let M=0;M<l;M++){let _=M*2;f.push(_,_+2,_+1,_+1,_+2,_+3,h+_,h+_+1,h+_+2,h+_+1,h+_+3,h+_+2,_+1,_+3,h+_+1,h+_+1,_+3,h+_+3)}let m=new sn;m.setAttribute("position",new Te(u,3)),m.setIndex(f),m.computeVertexNormals();let g=r(m,e);g.material.side=2;let v=[14684208,1613904,2117856,14684208];for(let M=0;M<o;M++){let _=(M+.5)/o*2*Math.PI,x=a*1.16;r(new ai(.042,16,12),e,[Math.cos(_)*x,Math.sin(_)*x,.355]);let E=v[M%4];r(new ai(.04,16,12),t(E,.08,.1,{emissive:E,emissiveIntensity:.35}),[Math.cos(_)*(a+.012),Math.sin(_)*(a+.012),.055]).scale.set(1,1,1.3)}let p=r(new Cs(a+.005,.052,12,48),n,[0,0,-.055]);return r(new ai(a-.03,24,16,0,7,0,1.6),s,[0,0,0],[Math.PI/2,0,0]).scale.set(1,.72,1),r(new Cs(a+.004,.012,8,48),e,[0,0,.115]),i}var ac={};ks(ac,{BL:()=>un,ground:()=>us,top:()=>V0});var un={p2:{x:-2.6,y:-.1,z:1.78},p1:{x:0,y:-.35,z:2.23},p3:{x:2.6,y:-.1,z:1.45}},Vr=1/Le,z0=1.11,k0=.86,V0=i=>[un[i].x*Vr,(un[i].y+.02)*Vr,un[i].z*Vr],us=(i,t)=>{i*=Le,t*=Le;let e=0,n=Math.hypot(i,t-.6);n<5?e=.465:n<5.6&&(e=.29);for(let s in un){let r=un[s];Math.abs(i-r.x)<z0&&Math.abs(t-r.y)<k0&&(e=Math.max(e,r.z))}return e*Vr};var cc={};ks(cc,{D:()=>Gn,Play:()=>Ns,onHead:()=>ci});var H0=Math.hypot,Ns=class{constructor(){this.A={},this.t=0,this.F=[],this.cr=null,this.crown=null}add(t,e,n){return this.A[t]={a:e,list:n,i:-1,t0:0,m:null},e}run(t){for(;this.t<t-1e-9;){let e={};for(let n in this.A){let s=this.A[n];for(;(!s.m||(s.m.d!=null?this.t-s.t0>=s.m.d-1e-6:s.m.end(s.a,this.t-s.t0,this)))&&!(s.i>=s.list.length-1&&s.m);){s.i++;let r=s.list[s.i];typeof r=="function"&&(r=r(s.a,this)),s.m=r,s.t0=this.t,r.init&&r.init(s.a,this)}e[n]=JSON.parse(JSON.stringify(s.a.step(s.m.g(this.t-s.t0,s.a,this)||{})))}e.crown=this.crown?this.crown(this.t,this):null,this.F.push(e),this.t+=Se}return this}},Gn={stand:(i,t={})=>({d:i,g:()=>({to:t.at,...t})}),walk:(i,t,e={})=>({end:(n,s)=>H0(n.pos.x[0]-i[0],n.pos.x[1]-i[1])<(e.near??.12),g:()=>({to:i,spd:t,...e})}),climb:i=>t=>{let e=i.k||1,n=i.H,s=i.z0,r=[Math.sin(i.dir),-Math.cos(i.dir)],a=[Math.cos(i.dir),Math.sin(i.dir)],o=(L,U,V)=>[i.B[0]+r[0]*L+a[0]*U,i.B[1]+r[1]*L+a[1]*U,s+V],c=L=>{let U=L[0]-i.B[0],V=L[1]-i.B[1];return[U*r[0]+V*r[1],U*a[0]+V*a[1],L[2]-s]},l=c(t.p.h),u=c(t.F.L.p),f=c(t.F.R.p),h=N(.9,1.9,n),m=Math.max(.17,i.hang??xt(.15,.75,h)),g=.38*e,v=g+.3*e,p=v+.26*e,d=p+m,M=d+.4*e,_=M+.42*e,x=_+.5*e,E=i.ln??1,b=.17,R=Ce([[0,l],[g,[-.44,l[1]*.5,.98]],[v,[-.52,0,.74]],[p,[-.24,0,n+.02]],[p+.1,[-.16,.02,n+.06]],[d,[-.12,-.05,n+.05]],[d+.2,[-.1,-.1,n+.16]],[M,[.02,-.07,n+.4]],[_,[.28,.02,n+.7]],[x,[.42,0,n+1]]]),C=Ce([[0,[0,0,0]],[g,[.16,0,0]],[v,[.55,0,0]],[p-.06,[.35,0,0]],[p+.12,[1.25,0,0]],[d,[1.18,.08,0]],[M,[1.05,.1,.15]],[_,[.75,-.05,0]],[x,[-.02,0,0]]]),w=(L,U)=>{let V=L==="L"?u:f,D=U*.18,W=L==="R",k=W?M:_-.06*e,j=W?d+.05:M;return nt=>{if(nt<v+.12)return{p:o(...V),lift:.55*N(v,v+.12,nt)};let gt=R(nt),wt=Math.sin((nt-p)*15*(i.kick??1)+U*1.57)*N(p-.05,p+.12,nt)*(1-N(j-.1,j+.1,nt))*xt(.5,1,h),lt=[gt[0]-.42-.16*Math.max(0,wt)-.1*N(p,p+.2,nt),D,Math.max(.05,gt[2]-.78+.3*wt+.05)],X=[V[0],V[1],V[2]].map((Tt,Pt)=>xt(Tt,lt[Pt],N(v+.12,p+.02,nt))),K=N(j,k,nt),ct=W?[.34,D*1.15,n]:[.5,D,n],et=K>0?[xt(X[0],ct[0],K)-.2*Math.sin(Math.PI*K),xt(X[1],ct[1]+(D>0?.34:-.34)*Math.sin(Math.PI*K),K),xt(X[2],ct[2],N(0,.8,K))+.26*Math.sin(Math.PI*K)]:X;return{p:o(...et),lift:xt(.55+.55*N(v+.1,p,nt),0,N(.55,1,K))}}},S=w("L",1),y=w("R",-1),P=i.look||[0,0];return{d:x,init(){},g(L){let U=D=>{let W=D*.36;if(L>_-.05)return null;let k=Math.sin(N(.05,g,L)*Math.PI)*.22;return{w:1,k:34,z:.95,p:o(b+.02+.16*N(d,M,L),W,n+.07+k),d:[r[0],r[1],-.12],n:[0,0,-1],c:L<g?.05:.32,e:[D*.8,.25+.5*N(v,p,L),-.35+.7*N(p,d,L)]}},V=N(_,x,L);return{hip:o(...R(L)),fl:S(L),fr:y(L),face:i.dir+(i.twist||0)*N(g,p,L)*(1-N(_,x,L)),lean:C(L).map(D=>D*E),L:L<.06?null:U(1)||{p:[.75,-.25,.05+.1*V],c:.05},R:L<.06?null:U(-1)||{p:[-.75,-.25,0],c:.05},look:L<v?o(.3,0,n+.3):L<_?o(1.2,0,n+.9):o(3,0,n+1.8),fc:L<g?"smile":L<M?"shout":L<_?"talk":"shock"}}}}},ci=(i,t=0,e=0,n=0)=>{let s=new ge().fromArray(i.headq);return{p:new H().fromArray(i.top).add(new H(n,0,t+(i.hi||0)).applyQuaternion(s)).toArray(),q:s.multiply(Me(0,e,0)).toArray()}};function ch(i,t="jamie",e="lewis"){let n=new Ns,s=.58,r=un.p2,a=r.z/.8,o=(r.x-1.11)/.8,c=.42/.8,l=Math.PI/2,u=new _n({x:7.4,y:-4.1,yaw:-1.4,h:us,rig:i,seed:1,st:{bounce:1.15,arms:1.15}}),f=new _n({x:-.35,y:-.45,yaw:0,h:us,rig:i,seed:2,st:{}}),h={up:8.3,bow:10,grab:11.25,lift:11.55,feel:12.25,see:12.85,on:13.3,slip:17.05,edge:17.85,fall:18.3},m=Math.hypot,g=()=>n.cr,v=Ce([[h.on,.45],[h.on+.35,.65],[h.on+.75,.1],[h.on+1.15,1],[h.on+1.55,.75],[h.on+2,-1],[h.on+2.45,-.6],[h.on+2.8,.35],[h.on+3.1,.1],[h.on+3.45,.6],[h.slip,-1.25]]),p=y=>Math.sin(y*37)*.6+Math.sin(y*53+1)*.4,d=y=>N(h.on+.2,h.on+.7,y)*(1-N(h.slip-.1,h.slip,y)),M=(y,P,L=1)=>{let U=g();if(!U)return null;let V=y==="A"?1:-1,D=V*P*.235,W=[-V*.19,D,.02];return{w:1,k:60,b:L,p:[U.p[0]+W[0],U.p[1]+W[1],U.p[2]+W[2]],d:[V,-P*V*.1,.12],n:[V*.25,-V*P,0],c:.62,t:.5,e:[P*.75,.35,-.55]}},_=(y,P)=>({p:[P*(.52+.06*Math.sin(y*9)),-.1,1.17+.06*Math.sin(y*9+P)],d:[P*.25,-.1,1],n:[0,-1,0],c:.05,e:[P,.2,-.2],k:13}),x=(y,P)=>({p:[P*(.5+.17*Math.sin(y*8.5)),-.22,.8],d:[P*(.05+.55*Math.sin(y*8.5-.7)),-.1,1],n:[0,-1,0],c:.03,e:[P,.25,-.6],k:14}),E=-.96/.8,b=-3.15,R=y=>({p:[-(.46+.12*Math.sin(y*11)),-.3,.86],d:[-(.05+.5*Math.sin(y*11-.7)),-.1,1],n:[0,-1,0],c:.03,e:[-1,.25,-.6],k:15});n.add("A",u,[Gn.walk([3.4,-3.1],2.35,{near:.5}),{end:y=>y.pos.x[0]<-1.2,g:()=>{let y=u.pos.x[0];return{to:[-3.1,-2.3],spd:y<1.6&&y>-.4?1.9:2.35,look:y<2.6?[-.3,-.4,5.2]:null,fc:y<2.2?"sly":"smile"}}},{end:y=>m(y.pos.x[0]-b,y.pos.x[1]-E+.54)<.1,g:()=>({to:[b,E-.54],spd:1.9,face:Math.hypot(u.pos.x[0]-b,u.pos.x[1]-E+.54)<.7?Math.PI:null,look:[b,E,a],stop:4})},{d:.12,g:()=>({to:[b,E-.54],face:Math.PI,look:[b,E,a]})},Gn.climb({B:[b,E],dir:Math.PI,twist:.55,z0:s,H:a-s,hang:.9}),{end:()=>n.t>=h.slip-1e-6,g(){let y=n.t,P={spd:1.9,face:0,to:[-3.1,-.45],look:null};if(y<h.bow-.35)return y>h.up+.25&&(P.L=_(y,1),P.R=_(y,-1),P.cr=.1*Math.abs(Math.sin(y*9))),P.fc="laugh",P;if(y<h.bow+.35)return P.look=[-.35,-.8,5.4],P;if(y<h.lift){let V=g(),D=y-h.bow-.35;P.to=[-2.22,-.95],P.spd=1.5,P.face=.85,P.look=V.p,P.fc="sly",P.lean=[.42*N(.25,.85,D),.2*N(.25,.85,D),0],P.brace=0;let W=N(.15,.75,D)*.72+.28*N(h.grab-.16,h.grab,y);for(let[k,j]of[["L",1],["R",-1]]){let nt=[V.p[0]-.16+j*.1,V.p[1]+j*.24,V.p[2]+.02],gt=[-1.9+j*.22,-1.35+j*.22,V.p[2]-.15];P[k]={w:1,k:y>h.grab?60:20,b:N(h.grab,h.grab+.1,y)*.9+.1,p:nt.map((wt,lt)=>xt(gt[lt],wt,W)),d:[1,-.35,-.1],n:[j*.3,-j,0],c:y>h.grab-.03?.62:.12+.15*Math.sin(y*16+j),e:[j*.8,.3,-.4]}}return P}if(y<h.on){let V=y-h.lift;P.to=[-2.75,-.5],P.spd=1.6,P.face=y<h.see+.1?.15:l,P.fc=y<h.see+.15?"laugh":"shock",P.look=y<h.see?[-2.7,-3,6.4]:[-.6,-.4,5],P.lean=[-.1,0,0];for(let[D,W]of[["L",1],["R",-1]])P[D]=y<h.see+.2?{w:1,k:60,b:1,p:[g().p[0]+W*.27*Math.cos(u.yaw),g().p[1]+W*.27*Math.sin(u.yaw),g().p[2]],d:[-W*.1,-.1,1],n:[-W,0,.2],c:.6,e:[W,.2,-.3]}:M("A",W,N(h.see+.17,h.on-.05,y)*.8+.2);return P}let L=v(y),U=d(y);return P.face=l,P.to=[-2.55-.5*L,-.42],P.spd=2.6,P.acc=14,P.look=[-.7,-.42,4.9],P.cr=.26+.12*Math.max(0,L),P.wide=1.35,P.split=.26,P.brace=.16*L,P.lean=[-.62*L-.24,.05*p(y)*U,.22*Math.sin(y*5)*U],P.fc=L>.5?"shout":L<-.4?"shock":"sly",P.L=M("A",1),P.R=M("A",-1),P.tilt=.1*p(y*.6)*U,P}},{end:()=>n.t>=h.fall-1e-6,g(){let y=n.t,P=y-h.slip,L=N(h.edge-.1,h.edge+.05,y),U=(V,D)=>{let W=P*15+D;return{p:[V*(.66+.12*Math.cos(W)),-.1-.55*Math.cos(W),.28+.72*Math.sin(W)],c:.02,k:26,e:[V,.3,-.2]}};return{face:l,v:[y<h.edge-.12?-2.55:y<h.edge+.2?.15:-.5,0],acc:16,tempo:.66,L:U(1,0),R:U(-1,2.4),lean:[xt(-.42,.3*Math.sin((y-h.edge)*13),L)-.7*N(h.fall-.18,h.fall,y),.12*Math.sin(P*11),0],cr:.12,fc:"shock",look:y<h.edge?[0,-.4,4.4]:[-6.2,-4.5,1.6],high:1.5}}},y=>{let P=y.p.h.slice(),L=y.F.L.p.slice(),U=y.F.R.p.slice(),V=n.t,D=-5.72,W=-.36,k=1.64+.17,j=Ce([[0,P],[.14,[P[0]-.42,-.4,P[2]+.02]],[.42,[D,W,k-.05]],[.56,[D-.02,W,k+.16]],[.7,[D,W,k-.02]],[.84,[D,W,k+.02]],[1,[D,W,k]]]),nt=(lt,X,K)=>Ce([[0,lt],[.12+K,[lt[0]+.05,W+X*.2,lt[2]+.25]],[.36+K,[D+.72,W+X*.26,k+.62]],[.55+K,[D+.8,W+X*.28,k+.25]],[.8+K,[D+.66,W+X*.2,k-.42]],[1+K,[D+.54,W+X*.19,k-.52]],[1.2+K,[D+.6,W+X*.19,k-.5]]]),gt=nt(L,1,0),wt=nt(U,-1,.05);return{d:99,g(lt){let X=n.t,K=lt<1?[D+3,W,k+2.6]:lt<1.9?[D+1.5,-9,3.4]:[-.4,-.5,5.6],ct=Math.sin(lt*3.2)*.05*N(1.2,1.6,lt),et=gt(Math.min(lt,1.25)),Tt=wt(Math.min(lt,1.25));et[0]+=ct,Tt[0]-=ct;let Pt=(At,Zt)=>lt<.42?{p:[At*.7,-.35,.55+.25*Math.sin(lt*22+Zt)],c:.02,k:24,e:[At,.3,-.2]}:lt<1.35?{w:1,p:[D-.1,W+At*.42,k+.02],d:[-.2,At*.35,-1],n:[-.2,-At*.2,-.8],c:.2,k:20,e:[At*.8,.7,-.2]}:At>0?{p:[At*.1,-.42,.02],c:.3,k:9,e:[At,.2,-.5]}:{w:1,p:[D-.1,W+At*.42,k+.02],d:[-.2,At*.35,-1],n:[-.2,-At*.2,-.8],c:.2,e:[At*.8,.7,-.2]};return{hip:j(Math.min(lt,1)),fl:{p:et,lift:.25-.6*N(.2,.4,lt)*(1-N(.6,.8,lt))},fr:{p:Tt,lift:.25-.6*N(.2,.4,lt)*(1-N(.6,.8,lt))},hr:[-.25*N(0,.3,lt)*(1-N(.5,.9,lt)),0,0],face:xt(l,.95,N(1,1.5,lt)),turn:7,lean:[lt<.42?-.35:.42*Math.exp(-(lt-.42)*5)*Math.cos((lt-.42)*13)+.08,lt>.5?.1*Math.sin((lt-.5)*4.2)*Math.exp(-(lt-.5)*.9):0,0],L:Pt(1,0),R:Pt(-1,2),look:K,fc:lt<.42?"shock":lt<1?"blink":lt<2.1?"shock":"talk"}}}}]),n.add("W",f,[{end:()=>n.t>=h.bow-1e-6,g(){let y=n.t,P={to:[-.35,-.45],spd:1,face:0,fc:"smile"};return(y<2.6||y>h.bow-1.2)&&(P.R=x(y,-1)),y>2.9&&y<h.bow-1.4&&(P.look=y<8?u.w.head:[-2.6,-3,5],P.face=y<4.3?.35:-.4,P.fc=y>5.6&&y<8?"laugh":"smile"),P}},{end:()=>n.t>=h.see-1e-6,g(y){let P=n.t,L=N(0,.62,y)*(1-N(h.lift+.05,h.feel,P)),U={to:[-.75,-.62],spd:1.2,face:-.12,lean:[1.02*L,0,0],hr:[.25*L,0,0],cr:.1*L,fc:"smile"};if(P<h.feel)U.L={p:[-.12,-.42,-.18],n:[0,1,0],d:[-1,-.1,0],c:.15,e:[.9,.1,-.5]},U.R={p:[-.72,.18,0],d:[-.8,.4,.1],c:.05};else{let V=(D,W)=>({p:[D*.2,-.1+.05*Math.sin(y*20),1.2+.05*Math.sin(y*24+W)],d:[-D*.5,0,.9],n:[-D,0,-.5],c:.15,e:[D,-.1,.2],k:18});U.L=V(1,0),U.R=V(-1,1.5),U.fc="shock",U.look=[-.4,-5,5.4]}return U}},{end:()=>n.t>=h.slip-1e-6,g(){let y=n.t,P=y<h.on?0:v(y),L=d(y),U={face:-l,to:[-.58-.5*P,-.42],spd:2.6,acc:14,look:y<h.on?g().p:[-2.5,-.42,4.6],fc:y<h.on?"shout":P>.5?"shock":P<-.4?"shout":"sly",cr:.3+.12*Math.max(0,-P),wide:1.35,split:.26,fwd:"R",brace:-.16*P,lean:[.62*P-.2+(y<h.on?.55:0),-.05*p(y+2)*L,.22*Math.sin(y*5+2)*L],tilt:.1*p(y*.55+3)*L};return y<h.on&&(U.cr=.05),U.L=M("W",1,N(h.see+.12,h.on,y)),U.R=M("W",-1,N(h.see+.12,h.on,y)),U}},{d:99,g(y){let P=n.t,L={face:y<.75?-l:0,to:y<.55?[.55,-.4]:[0,-.45],spd:y<.55?2.4:1,acc:10,lean:[-.38*N(0,.12,y)*(1-N(.3,.7,y)),0,0],fc:y<.5?"shock":y<1.6?"smile":"laugh",look:y<.5?null:y<1.9?[-5.6,-.4,3]:null},U=g(),V=f.yaw,D=N(1.95,2.1,y),W=k=>({w:1,k:60,b:1,p:[U.p[0]+k*.29*Math.cos(V),U.p[1]+k*.29*Math.sin(V),U.p[2]],d:[-k*.1-Math.sin(V)*0,0,1],n:[-k*Math.cos(V),-k*Math.sin(V),.1],c:.6,e:[k,.1,-.3]});return y<1.95?(L.L=y<.6?M("W",1):W(1),L.R=y<.6?M("W",-1):W(-1)):(L.L=y>2.5?_(P,1):{p:[.62,-.2,.2],k:9},L.R=y>2.5?_(P,-1):{p:[-.62,-.2,.2],k:9},y>2.5&&(L.cr=.08*Math.abs(Math.sin(P*9)))),L}}]);let C=(y,P,L)=>Me(y,P,L).toArray(),w=(y,P,L)=>({p:y.p.map((U,V)=>xt(U,P.p[V],L)),q:(()=>{let U=y.q[0]*P.q[0]+y.q[1]*P.q[1]+y.q[2]*P.q[2]+y.q[3]*P.q[3],V=U<0?-1:1,D=y.q.map((k,j)=>xt(k,P.q[j]*V,L)),W=Math.hypot(...D);return D.map(k=>k/W)})()}),S=null;return n.crown=y=>{let P,L=y-h.lift;if(y<h.lift-.12)P=ci(f);else{let U={p:[u.pos.x[0]+.12*Math.sin(u.yaw),u.pos.x[1]-.22*Math.cos(u.yaw),a+3.02+.05*Math.sin(y*8)],q:C(0,.1*Math.sin(y*7),0)},V={p:[-1.57-.5*(y<h.on?.45:v(Math.min(y,h.slip))),-.42+.03*p(y)*d(y),4.12+.12*Math.sin(y*4.3)*d(y)+.015*p(y*1.3)*d(y)],q:C(.16*Math.sin(y*6.1)*d(y),.28*v(Math.max(h.on,Math.min(y,h.slip)))+.05*p(y)*d(y),.35*Math.sin(y*3.7)*d(y))};if(y<h.on)P=w(w(ci(f),U,N(h.lift-.12,h.lift+.42,y)),V,N(h.see+.05,h.on,y));else if(y<h.slip)P=V;else{let D=y-h.slip,W=f.pos.x[0],k={p:[W-.62*Math.cos(0)+0,f.pos.x[1],2.79+1.75],q:C(0,-.4,0)},j={p:[W,f.pos.x[1]-.18,2.79+3.25],q:C(-.1,0,0)},nt=ci(f,.02,-.24,.05);P=D<.55?w(V,k,N(0,.35,D)):D<1.35?w(k,j,N(.55,1.3,D)):w(j,nt,N(1.4,1.92,D))}}return n.cr=P,P},n.cr=null,n.crown.first=1,n.T=h,n}var hc={};ks(hc,{A:()=>Je,H:()=>ce,make:()=>X0});var ft=Math.sin,Ri=Math.cos,G0=Math.exp,ce={hip:i=>({p:[i*.4,-.1,-.42],d:[-i*.75,-.5,-.4],n:[-i*.2,.4,-.9],c:.45,e:[i,.45,0]}),fist:(i,t,e,n,s={})=>({p:[i*t,e,n],d:[0,-.6,.8],n:[-i,0,0],c:.95,t:.9,e:[i*.8,.2,-.6],...s}),open:(i,t,e,n,s={})=>({p:[i*t,e,n],d:[i*.5,-.6,.3],n:[-i*.1,-.2,1],c:.08,e:[i*.7,.2,-.7],...s}),heart:i=>({p:[i*.02,-.44,.1],d:[-i*.9,-.05,.25],n:[0,1,0],c:.12,e:[i,0,-.35]}),up:(i,t=.8,e=.98,n={})=>({p:[i*t,-.26,e],d:[i*.35,-.1,1],n:[0,-1,0],c:.05,e:[i,.2,-.2],...n}),side:i=>null,lap:i=>({p:[i*.2,-.42,-.4],d:[-i*.35,-.9,-.1],n:[0,0,-1],c:.2,e:[i*.9,.5,-.1]}),mouth:i=>({p:[i*.17,-.72,.7],d:[-i*.45,-.1,.85],n:[0,1,0],c:.12,e:[i,.1,-.6],k:22})},Ae=i=>({L:i(1),R:i(-1)}),fs=(i={})=>({hip:[0,0,i.z||.86],fl:{p:[.21,-.5,0],yaw:.16,...i.fl||{}},fr:{p:[-.21,-.5,0],yaw:-.16,...i.fr||{}},face:0,lean:[.03,0,0],...Ae(ce.lap),...i}),Fs=(i,t)=>Math.max(0,ft(i*t)),Je={idle1:{d:4,loop:1,g:i=>({nod:.02*ft(i*1.57)})},idle2:{d:4,loop:1,g:i=>({L:ce.hip(1),R:null,tilt:.06,hr:[0,.07,0],lean:[0,-.06,0],nod:.03*ft(i*1.57)})},idle3:{d:4,loop:1,g:i=>({L:{p:[.1,-.46,-.3],d:[-.9,-.3,0],n:[0,1,0],c:.35},R:{p:[-.06,-.52,-.27],d:[.9,-.2,.05],n:[0,1,0],c:.35},cr:.02+.03*Fs(i,3.14)})},armsfolded:{d:4,loop:1,g:i=>({L:{p:[-.16,-.42,-.08],d:[-.95,.1,.25],n:[0,1,0],c:.3,e:[1,-.2,-.5]},R:{p:[.16,-.52,-.02],d:[.95,.1,.2],n:[0,1,0],c:.3,e:[-1,-.2,-.5]},lean:[-.05,0,0],tilt:.04*ft(i*1.57)})},sit_idle:{d:4,loop:1,seat:1,g:i=>fs({tilt:.05*ft(i*1.57),nod:.03*ft(i*3.14)})},sit_talk:{d:4,loop:1,seat:1,g:i=>fs({fc:"talk",R:ce.open(-1,.42+.06*ft(i*3.1),-.52,-.02+.1*ft(i*4.7)),nod:.06*ft(i*6.3),turn:0,lean:[.1+.04*ft(i*3.14),0,.1*ft(i*1.57)]})},sit_laugh:{d:2,loop:1,seat:1,g:i=>fs({fc:"laugh",lean:[.16+.16*ft(i*3.14)+.03*ft(i*31),0,0],nod:-.2,R:{p:[-.18,-.45,-.4+.1*Math.abs(ft(i*12.6))],d:[.35,-.9,-.1],n:[0,0,-1],c:.2,k:30}})},sit_gasp:{d:2,seat:1,hit:.15,g:i=>fs({fc:i>.15?"shock":"smile",lean:[-.22*N(.1,.25,i),0,0],...i>.12?Ae(ce.mouth):{}})},sit_powder:{d:2,loop:1,seat:1,g:i=>fs({look:null,nod:-.1,R:{p:[-.1+.09*ft(i*12.6),-.8,.86+.04*Ri(i*12.6)],d:[.3,.35,.8],n:[.2,1,0],c:.55,k:26},L:{p:[.3,-.62,.42],d:[0,-.1,1],n:[-.2,1,0],c:.55}})},talk1:{d:3,loop:1,g:i=>({fc:"talk",R:ce.open(-1,.42+.07*ft(i*4.19),-.5,.02+.11*ft(i*6.28)),nod:.07*ft(i*6.28),lean:[.05,0,.08*ft(i*2.09)]})},talk2:{d:3,loop:1,g:i=>({fc:"talk",...Ae(t=>ce.open(t,.38+.12*Fs(i,4.19),-.5,0+.1*ft(i*4.19+t*.4))),nod:.06*ft(i*8.38),tilt:.06*ft(i*2.09),lean:[.06+.03*ft(i*4.19),0,0]})},talk3:{d:3,loop:1,g:i=>({fc:"talk",L:ce.hip(1),R:{p:[-.24+.05*ft(i*8.38),-.62,.34+.07*ft(i*8.38)],d:[.05,-.55,.85],n:[.9,-.1,.1],c:.85,ix:1,k:24},nod:.08*ft(i*8.38),lean:[.12,0,.05*ft(i*2.09)]})},talk4:{d:3,loop:1,g:i=>({fc:"talk",L:{p:[.3,-.6,.36],d:[-.3,-.35,.9],n:[-.6,.7,0],c:.15},turn:0,look:[2.2,-2.6,2.5],nod:.05*ft(i*6.28),lean:[.14,.1,.18]})},listen_l:{d:4,loop:1,g:i=>({look:[4,-1.6,2.6],nod:.07*Fs(i,3.14)*ft(i*9.4),lean:[.04,.05,.12]})},listen_r:{d:4,loop:1,g:i=>({look:[-4,-1.6,2.6],nod:.07*Fs(i,3.14)*ft(i*9.4),lean:[.04,-.05,-.12]})},laugh:{d:2,loop:1,g:i=>({fc:"laugh",cr:.05+.05*Math.abs(ft(i*12.57)),lean:[-.08+.03*ft(i*25),0,0],nod:-.16+.03*ft(i*25),L:ce.hip(1),R:{p:[-.12,-.42,-.22+.02*ft(i*25)],d:[.9,-.1,0],n:[0,1,0],c:.2}})},biglaugh:{d:3,loop:1,g:i=>{let t=.5+.5*ft(i*2.094);return{fc:"laugh",cr:.1+.22*t+.03*ft(i*25),lean:[xt(-.3,.85,t),.05*ft(i*4.19),0],nod:xt(-.3,.1,t),L:{p:[.1,-.42,-.25],d:[-.9,-.1,0],n:[0,1,0],c:.2},R:{p:W0([-.12,-.42,-.25],[-.3,-.3-.05*ft(i*25),-.62],t),d:[.3,-.3,-.8],n:[.2,.6,-.6],c:.3}}}},gasp:{d:2,g:i=>({fc:i>.15?"shock":"smile",cr:.12*N(0,.12,i)*(1-N(.12,.25,i)),lean:[-.26*N(.12,.25,i)*(1-.4*N(.6,1.4,i)),0,0],v:[0,i>.14&&i<.4?.9:0],face:0,...i>.12?Ae(ce.mouth):{}})},clap:{d:1,loop:1,g:i=>{let t=.05+.17*(.5+.5*Ri(i*18.85));return{fc:"laugh",cr:.03*Math.abs(ft(i*9.42)),...Ae(e=>({p:[e*t,-.56,.12],d:[-e*.15,-.6,.8],n:[-e,.1,0],c:.05,k:40}))}}},cheer:{d:1.4,loop:1,g:i=>({fc:"laugh",cr:.14*Math.abs(ft(i*8.976)),...Ae(t=>ce.up(t,.8+.04*ft(i*8.976),.98+.06*ft(i*17.95+t),{c:.9,t:.9,k:20}))})},boo:{d:2,loop:1,g:i=>({fc:"shout",lean:[.38+.06*ft(i*6.28),0,.05*ft(i*3.14)],cr:.08,nod:-.12,...Ae(t=>({p:[t*.2,-.6,.5],d:[-t*.1,-.25,1],n:[-t,0,0],c:.1,e:[t,.1,-.3]}))})},thumbsdown:{d:2,loop:1,g:i=>({fc:"shout",lean:[.22,0,0],L:ce.hip(1),R:{p:[-.42,-.64,.1+.09*ft(i*9.42)],d:[.75,-.65,0],n:[0,.3,1],c:.95,t:-.3,k:24}})},point:{d:2,g:i=>({fc:i>.3?"shout":"smile",lean:[.16*N(.3,.45,i)-.1*N(0,.2,i)*(1-N(.25,.4,i)),0,-.25*N(.3,.45,i)],R:i<.28?{p:[-.4,.02,.4],d:[.1,-.5,.8],n:[.9,0,.1],c:.9,ix:1,k:20}:{p:[-.3,-.98,.3],d:[.05,-1,.02],n:[.2,0,-1],c:.95,ix:1,t:.9,e:[-.6,.2,-.7],k:26},L:ce.hip(1)})},behindyou:{d:2,loop:1,g:i=>({fc:"shout",lean:[.12,0,0],...Ae(t=>({p:[t*.34+.05*ft(i*12.6+t),-.92,.5+.06*ft(i*12.6+t*1.5)],d:[t*.1,-1,.2],n:[-t*.3,0,-1],c:.95,ix:1,t:.9,k:28})),cr:.05*Math.abs(ft(i*9.42))})},wave:{d:1.5,loop:1,g:i=>({fc:"smile",R:{p:[-(.84+.1*ft(i*8.38)),-.36,.74],d:[-(.05+.55*ft(i*8.38-.7)),-.1,1],n:[0,-1,0],c:.03,e:[-1,.25,-.6],k:20},tilt:.05*ft(i*4.19)})},salute:{d:2.4,g:i=>{let t=N(0,.22,i)*(1-N(1.7,1.95,i));return{fc:"smile",still:1,lean:[-.1*t,0,0],nod:-.06*t,wide:i<.1?1:.55,L:{p:[.36,.02,-.62],d:[0,0,-1],n:[-1,0,0],c:.5},R:t>.05?{p:[-.4,-.74,.98],d:[.62,.1,.62],n:[.1,-.75,-.5],c:0,e:[-1,-.1,-.1],k:26}:{p:[-.36,.02,-.62],d:[0,0,-1],n:[1,0,0],c:.5}}}},curtsey:{d:2.6,g:i=>{let t=N(.2,.9,i)*(1-N(1.5,2.2,i));return{fc:"smile",cr:.62*t,split:.34*N(0,.4,i)*(1-N(2,2.4,i)),fwd:"L",lean:[.22*t,0,.12*t],tilt:.16*t,nod:.18*t,...Ae(e=>({p:[e*.62,-.06,-.42+.12*t],d:[e*.6,-.1,-.6],n:[0,1,-.2],c:.75,e:[e,.3,.1]}))}}},bow:{d:2.8,g:i=>{let t=N(.1,.75,i)*(1-N(1.6,2.3,i));return{fc:"smile",lean:[1.05*t,0,0],hr:[.28*t,0,0],cr:.08*t,nod:.2*t,L:{p:[-.1,-.42,-.18],d:[-1,-.1,0],n:[0,1,0],c:.15,e:[.9,.1,-.5]},R:{p:[-.7,.1,.05+.1*t],d:[-.8,.3,.2],n:[0,-.2,1],c:.05}}}},sneak:{d:3.2,loop:1,go:[0,-1],g:i=>({fc:"sly",v:[0,-1],wide:.8,high:2.1,tempo:1.55,cr:.26+.06*ft(i*7.85),lean:[.42,0,0],nod:-.1,...Ae(t=>({p:[t*.26,-.52,.12+.06*ft(i*3.93+t)],d:[t*.1,-.55,-.8],n:[0,.6,-.8],c:.35,e:[t,.3,.15]})),look:null,turnh:1})},walk:{d:1.32,loop:1,go:[0,-2],g:()=>({v:[0,-2],fc:"smile"})},strut:{d:1.32,loop:1,go:[0,-1.8],g:i=>({v:[0,-1.8],L:ce.hip(1),R:ce.hip(-1),lean:[-.1,0,0],nod:-.08,high:1.5,fc:"sly"})},run:{d:1.08,loop:1,go:[0,-4],g:()=>({v:[0,-4],fc:"shout"})},panic:{d:1.08,loop:1,go:[0,-3.4],g:i=>({v:[0,-3.4],fc:"shock",lean:[-.1,0,0],...Ae(t=>ce.up(t,.82+.08*ft(i*17.45+t*2),.9+.08*ft(i*23.3+t),{k:26}))})},croon:{d:4,loop:1,g:i=>({fc:"talk",R:ce.heart(-1),L:{p:[.62+.08*ft(i*1.57),-.46,.34+.16*ft(i*1.57-.6)],d:[.6,-.6,.35],n:[-.1,-.2,1],c:.12},hr:[0,.09*ft(i*1.57),0],lean:[-.06,-.11*ft(i*1.57),.12*ft(i*1.57)],tilt:.1*ft(i*1.57),nod:-.08})},croonbig:{d:4,g:i=>({fc:"shout",lean:[-.22*N(.2,1.2,i),0,0],nod:-.2*N(.2,1.2,i),...Ae(t=>({p:[t*xt(.2,.86,N(.1,1.3,i)),-.34,xt(0,.46,N(.1,1.3,i))],d:[t*.8,-.3,.4],n:[0,-.5,.9],c:.05})),cr:.06*(1-N(0,1,i))})},mic:{d:4,loop:1,g:i=>({fc:"talk",R:{p:[-.05,-.62,.52],d:[.55,-.1,.75],n:[.6,.6,0],c:.9,t:.9},L:{p:[.44+.06*ft(i*3.14),-.42,.02],d:[.4,-.7,.2],n:[0,-.2,1],c:.15},hr:[0,.08*ft(i*3.14),0],lean:[0,-.1*ft(i*3.14),0],cr:.05+.04*Ri(i*6.28),tilt:.08*ft(i*3.14)})},tug:{d:2,loop:1,g:i=>{let t=ft(i*3.14);return{fc:"shout",face:Math.PI/2,cr:.34,wide:1.3,split:.34,brace:.18,lean:[-.52-.16*t,0,.1*ft(i*6.28)],...Ae(e=>({w:1,p:[.98-.16*t,e*.06,1.52+.03*ft(i*9.4)-(e<0,0)],d:[.1,-e*.95,.1],n:[e*0+1,0,.2],c:1,t:1,e:[e*.7,.35,-.6]}))}}},stagger:{d:2.2,g:i=>({fc:"shock",face:0,v:[0,i<.85?2.4*N(0,.12,i):0],lean:[-.46*N(0,.15,i)*(1-N(.8,1.2,i))+.22*N(.95,1.2,i)*(1-N(1.3,1.8,i)),.1*ft(i*8),0],tempo:.7,high:1.4,...i<1.35?Ae(t=>{let e=i*14+(t>0?0:2.4);return{p:[t*(.66+.12*Ri(e)),-.1-.5*Ri(e),.28+.68*ft(e)],c:.02,k:24,e:[t,.3,-.2]}}):{}})},snore:{d:5,loop:1,g:i=>{let t=N(.1,2.9,i)*(1-N(3.25,3.38,i)),e=G0(-Math.max(0,i-3.3)*4)*(i>3.3?1:0);return{fc:i<3.3?"blink":i<4.1?"shock":"smile",nod:.62*t-.22*e,lean:[.2*t-.16*e,.07*ft(i*1.9)*t,0],cr:.07*t+.02*ft(i*3.1)*t-0*e,tilt:.16*t,look:null,...e>.12?Ae(n=>({p:[n*.52,-.42,-.05],d:[n*.5,-.6,.2],n:[0,-.2,1],c:.05,k:24})):{}}}},yawn:{d:4,g:i=>{let t=N(.3,1.3,i)*(1-N(2.5,3.3,i)),e=N(.9,1.6,i)*(1-N(2.4,2.8,i));return{fc:i>.4&&i<2.7?"shout":i>=2.7&&i<3.3?"blink":"smile",nod:-.34*t,lean:[-.2*t,.1*ft(i*2.2)*t,0],cr:-.03*t,tilt:.08*t,L:t>.04?{p:[xt(.4,.86,e),xt(-.1,-.06,e),xt(.3,1.02,e)],d:[.5,.1,1],n:[0,-1,0],c:.9,e:[1,.3,-.2],k:12}:null,R:t>.04?i<2?{p:[-.15,-.76,.55],d:[.4,.05,.9],n:[0,1,0],c:.1,e:[-1,.1,-.4],k:16}:{p:[-.86,-.1,.95],d:[-.5,.1,1],n:[0,-1,0],c:.9,e:[-1,.3,-.2],k:12}:null}}},wand:{d:2.8,g:i=>{let t=N(.1,.5,i)*(1-N(2.3,2.7,i)),e=i*7.2,n=N(1.35,1.5,i),s=.26*N(.3,.6,i)*(1-n);return{fc:i<1.35?"sly":"laugh",lean:[.1*n*t,0,-.18*n*t],split:.18*n*t,fwd:"R",L:{p:[.62*t+.36*(1-t),-.2,.05*t-.4*(1-t)],d:[.8,-.2,.4],n:[0,-.3,1],c:.08},R:t>.04?{p:[xt(-.62+s*Ri(e),-.34,n),xt(-.5,-.92,n),xt(.55+s*ft(e),.42,n)],d:[xt(-.1,.1,n),xt(-.5,-1,n),xt(.85,.2,n)],n:[.8,.2,-.2],c:.9,t:.9,k:24}:null}}},foottap:{d:2,loop:1,tap:1,g:(i,t)=>({fc:"sly",still:1,...Ae(ce.hip),lean:[-.05,-.04,0],hr:[0,.05,0],tilt:.05,nod:.05,tapR:.42*Math.pow(Fs(i,6.283),.6)})},slip:{d:1.2,g:i=>({fc:"shock",lean:[-.5*N(0,.2,i),0,0]})},powder:{d:2,loop:1,g:i=>({fc:"smile",nod:-.1,cr:.02,R:{p:[-.1+.09*ft(i*12.57),-.8,.86+.04*Ri(i*12.57)],d:[.3,.35,.8],n:[.2,1,0],c:.55,k:26},L:{p:[.3,-.64,.44],d:[0,-.1,1],n:[-.2,1,0],c:.55},tilt:.06})},button:{d:2.4,loop:1,g:i=>{let t=i%1.2/1.2,e=i<1.2?.02:-.18,n=ft(i*31)*.012;return{fc:"smile",nod:.42,look:null,...Ae(s=>({p:[s*(.1-.03*N(.2,.6,t))+n*s,-.5,e],d:[-s*.75,.15,.25],n:[0,1,0],c:.5,t:.6,e:[s,.1,-.3],k:20}))}}},hat:{d:2,g:i=>({fc:"smile",nod:.1*N(.4,.7,i),...i<1.5?Ae(t=>({p:[t*.6,-.52,xt(.95,1.16,N(0,.3,i))-.14*N(.45,.7,i)],d:[-t*.35,.15,1],n:[-t,0,0],c:.35,e:[t,.1,0]})):{}})},shrug:{d:2,g:i=>{let t=N(0,.3,i)*(1-N(1.2,1.6,i));return t>.05?{fc:"smile",tilt:.16*t,cr:.03*t,...Ae(e=>({p:[e*.6,-.4,-.02+.08*t],d:[e*.75,-.6,.1],n:[0,-.1,1],c:.08,e:[e*.3,.6,-.8]}))}:{}}},facepalm:{d:2.2,g:i=>({fc:i>.4?"blink":"smile",nod:.25*N(.3,.6,i),lean:[.1*N(.3,.6,i),0,0],L:ce.hip(1),R:{p:[-.16,-.74,.86],d:[.4,.12,.9],n:[.1,1,0],c:.1,e:[-1,-.1,-.2],k:18}})},kick:{d:1.44,loop:1,kick:1,g:i=>{let t=i/.36,e=Math.floor(t),n=t-e,s=.94+.045*ft(n*Math.PI),r=ft(i*Math.PI*2/1.44)*.05,a=o=>{let c=o?1:-1,l=(e>>1)%2===(o?0:1),u=e%2,f=l?ft(n*Math.PI):0;return{p:[c*.15,-.1-(u?.72:.3)*f,(u?.86:.4)*f],lift:l?(u?-.15:.5)*f:0}};return{fc:"laugh",hip:[r,0,s],face:0,fl:a(1),fr:a(0),lean:[-.06,0,0],tilt:.05*ft(i*4.36),...Ae(o=>({p:[o*.92,-.02,.26+.02*ft(i*17.4)],d:[o,0,.05],n:[0,-.2,-1],c:.1,e:[0,.6,-.8]}))}}}};function W0(i,t,e){return i.map((n,s)=>xt(n,t[s],e))}var lc=(i,t,e)=>{if(typeof i=="number"&&typeof t=="number")return xt(i,t,e);if(Array.isArray(i)&&Array.isArray(t))return i.map((n,s)=>lc(n,t[s],e));if(i&&t&&typeof i=="object"&&typeof t=="object"){let n={};for(let s in i)n[s]=lc(i[s],t[s]??i[s],e);return n}return i};function X0(i,t,e=1,n=25,s={}){let r=Je[t],a=new _n({x:0,y:0,yaw:t==="tug"?Math.PI/2:0,h:()=>0,rig:i,seed:e,st:s}),o=r.loop?Math.ceil(2/r.d)*r.d:0,c=r.loop?.36:0,l=[];if(!r.loop&&!r.seat)for(let d=0;d<90;d++)a.step({});if(r.seat&&!r.loop)for(let d=0;d<90;d++)a.step(fs());let u=Math.round((o+r.d+c)/Se);for(let d=0;d<u;d++){let M=d*Se,_=r.g(r.loop?M%r.d:M,a);l.push(JSON.parse(JSON.stringify(a.step(r.seat||r.kick||_.to||_.v?_:{to:[0,0],face:t==="tug"?Math.PI/2:0,..._}))))}let f=Math.round(r.d*n),h=[],m=Math.round(o/Se),g=Math.round(r.d/Se),v=(d,M)=>{if(!r.go)return d;let _=JSON.parse(JSON.stringify(d));for(let x of[_.h,_.fl.p,_.fr.p])x[0]-=r.go[0]*M,x[1]-=r.go[1]*M;for(let x of["L","R"])_[x].p[0]-=r.go[0]*M,_[x].p[1]-=r.go[1]*M;return _},p=r.go?l[m].h.slice():[0,0,0];for(let d=0;d<f;d++){let M=d/n,_=m+Math.round(M/Se),x=v(l[_],M);if(r.loop&&M<.3&&(x=lc(v(l[Math.min(l.length-1,_+g)],M+r.d),x,N(0,.3,M)),x.fc=l[_].fc),r.go){x=JSON.parse(JSON.stringify(x));for(let E of[x.h,x.fl.p,x.fr.p,x.L.p,x.R.p])E[0]-=p[0],E[1]-=p[1]}h.push(x)}return{fps:n,loop:!!r.loop,go:r.go||null,poses:h}}var lh=Math.hypot,ut=Math.sin,Be=Math.PI/2,ze=.465/.8,Ke={p1:un.p1.z/.8,p2:un.p2.z/.8,p3:un.p3.z/.8},Os={p1:0,p2:-3.25,p3:3.25},Hr={p1:(-.35-.86)/.8,p2:-.96/.8,p3:-.96/.8},ds=i=>{let t=ut(i*127.1+311.7)*43758.5453;return t-Math.floor(t)},Wr=(i,t)=>{let e=us(i,t);if(e<=ze+.01&&t<.8&&t>-1.15){if(i>-1.9&&i<-1.3)return Ke.p2;if(i>1.3&&i<1.9)return Ke.p3}return e},q0={lewis:{bounce:1.1,arms:1.1},jamie:{bounce:1.25,arms:1.25,sway:1.2},graham:{bounce:.9,arms:.8,sway:.7},keith:{bounce:.7,arms:.8,sway:.6,lean:-.03},carol:{bounce:.8,arms:.9,sway:.9},natalie:{bounce:1.1,sway:1.35},kirstie:{bounce:1.3,sway:1.3,arms:1.2},kerry:{bounce:1.2,arms:1.2},tsering:{bounce:1,sway:1.15}},fc=["smile","blink","shout","shock","laugh","sly","talk"],Oe=63;var Y0=(i,t,e)=>{let n=s=>{for(let r of s)t[e++]=r};n(i.h),n(i.hr),n(i.sp),n(i.ch),n(i.nk),n(i.hd),n(i.hair);for(let s of["L","R"]){let r=i[s];n(r.p),n(r.e),n(r.d),n(r.n),t[e++]=r.c,t[e++]=r.t??r.c,t[e++]=r.x}for(let s of["fl","fr"]){let r=i[s];n(r.p),t[e++]=r.yaw,t[e++]=r.lift,t[e++]=r.roll}t[e]=Math.max(0,fc.indexOf(i.fc))},Gr=(i,t,e,n,s)=>{let r=o=>{let c=[];for(let l=0;l<o;l++,t++,n++)c.push(i[t]+(e[n]-i[t])*s);return c},a={h:r(3),hr:r(3),sp:r(3),ch:r(3),nk:r(3),hd:r(3),hair:r(2)};for(let o of["L","R"]){let c=a[o]={p:r(3),e:r(3),d:r(3),n:r(3)};[c.c,c.t,c.x]=r(3)}for(let o of["fl","fr"]){let c=a[o]={p:r(3)};[c.yaw,c.lift,c.roll]=r(3)}return a.fc=fc[i[t]],a},mh=(i,t)=>({p:[t*(.82+.05*ut(i*9)),-.26,.98+.07*ut(i*9+t)],d:[t*.25,-.1,1],n:[0,-1,0],c:.05,e:[t,.2,-.2],k:13}),uc=(i,t)=>({p:[t*(.84+.1*ut(i*8.5)),-.36,.74],d:[t*(.05+.55*ut(i*8.5-.7)),-.1,1],n:[0,-1,0],c:.03,e:[t,.25,-.6],k:14}),ps=(i,t,e=0)=>{let n=i*15+(t>0?0:2.4)+e;return{p:[t*(1+.06*Math.cos(n)),-.1-.46*Math.cos(n),.24+.66*ut(n)],c:.02,k:26,e:[t,.3,-.2]}},ne=i=>({L:i(1),R:i(-1)}),hh=i=>ne(t=>({p:[t*.56,-.36+.05*ut(i*20),1.02+.06*ut(i*24+t)],d:[-t*.5,.2,.9],n:[-t,0,-.5],c:.15,e:[t,-.1,.2],k:18})),Wn=(i,t={})=>({...ne(e=>mh(i,e)),cr:.1*Math.abs(ut(i*9)),fc:"laugh",...t}),Xn=i=>ut(i*37)*.6+ut(i*53+1)*.4,li=(i,t,e)=>Me(i,t,e).toArray(),Ge=(i,t,e)=>{if(e<=0)return i;if(e>=1)return t;let n=i.q[0]*t.q[0]+i.q[1]*t.q[1]+i.q[2]*t.q[2]+i.q[3]*t.q[3],s=n<0?-1:1,r=i.q.map((o,c)=>xt(o,t.q[c]*s,e)),a=Math.hypot(...r);return{p:i.p.map((o,c)=>xt(o,t.p[c],e)),q:r.map(o=>o/a)}},$e={jump:(i,t={})=>e=>{let n=e.p.h.slice(),s=e.F.L.p.slice(),r=e.F.R.p.slice(),a=t.face??e.yaw,o=[ut(a),-Math.cos(a)],c=[Math.cos(a),ut(a)],l=t.w??.24,u=t.fl??.46,f=t.l??.34,h=l,m=l+u,g=m+f,v=i[2],p=Math.max(n[2],v+1)+(t.h??.45),d=Ce([[0,n],[h*.75,[n[0],n[1],n[2]-(t.sq??.24)]],[h+u*.42,[xt(n[0],i[0],.45),xt(n[1],i[1],.45),p]],[m,[i[0],i[1],v+.94]],[m+.12,[i[0]+o[0]*.04,i[1]+o[1]*.04,v+.66]],[g,[i[0],i[1],v+1]]]),M=(E,b)=>{let R=[i[0]+c[0]*.18*b+o[0]*.1,i[1]+c[1]*.18*b+o[1]*.1,v];return Ce([[0,E],[h,E],[h+u*.4,[xt(E[0],R[0],.42),xt(E[1],R[1],.42),p-.62-.06*b]],[m,R],[g,R]])},_=M(s,1),x=M(r,-1);return{d:g,g:E=>{let b=N(h-.04,h+.08,E)*(1-N(m-.06,m+.02,E)),R=t.hands&&t.hands(E);return{hip:d(E),fl:{p:_(E),lift:.55*b},fr:{p:x(E),lift:.45*b},face:a,turn:16,lean:[.45*N(0,h,E)*(1-N(h,h+.15,E))+.38*N(m-.05,m+.1,E)*(1-N(m+.12,g,E))-.05,0,0],fc:t.fc||"shout",look:t.look||null,...R||ne(C=>b>.2?{p:[C*.75,-.15,.45+.12*ut(E*20+C)],c:.03,k:20}:{p:[C*.5,E<h?.4:-.35,-.25],c:.2,k:20})}}}},sit:(i,t,e,n={})=>(s,r)=>{let a=s.p.h.slice(),o=s.F.L.p.slice(),c=s.F.R.p.slice(),l=[ut(t),-Math.cos(t)],u=[Math.cos(t),ut(t)],f=i[2],h=Ce([[0,a],[.22,[xt(a[0],i[0],.5),xt(a[1],i[1],.5),Math.max(a[2]+.35,f+1.2)]],[.5,[i[0],i[1],f+.2]],[.62,[i[0]-l[0]*.05,i[1]-l[1]*.05,f+.34]],[.76,[i[0],i[1],f+.19]],[.95,[i[0],i[1],f+.2]]]),m=(p,d)=>Ce([[0,p],[.22,[xt(p[0],i[0]+l[0]*.7,.6),xt(p[1],i[1]+l[1]*.7,.6),f+1]],[.5,[i[0]+l[0]*.8+u[0]*.26*d,i[1]+l[1]*.8+u[1]*.26*d,f+.62]],[.72,[i[0]+l[0]*.92+u[0]*.3*d,i[1]+l[1]*.92+u[1]*.3*d,f+.1]],[.95,[i[0]+l[0]*.9+u[0]*.3*d,i[1]+l[1]*.9+u[1]*.3*d,f+.09]]]),g=m(o,1),v=m(c,-1);return{end:()=>r.t>=e-1e-6,g:p=>{let d=N(.8,1.1,p);return{hip:h(Math.min(p,.95)),fl:{p:g(Math.min(p,.95)),lift:-.75*N(.4,.7,p)},fr:{p:v(Math.min(p,.95)),lift:-.75*N(.4,.7,p)},hr:[-.18,0,0],face:t,turn:18,lean:[.15+.35*Math.exp(-Math.max(0,p-.5)*5)*ut(p*14),.16*ut(p*4.2)*d,.1*ut(p*3.1)*d],tilt:.22*ut(p*4.2+1)*d,fc:p<.6?"shock":n.fc?n.fc(p):p<1.5?"blink":"shock",look:n.look?n.look(p):null,...ne(M=>p<.45?ps(p,M):{w:1,p:[i[0]-l[0]*.22+u[0]*.42*M,i[1]-l[1]*.22+u[1]*.42*M,f+.04],d:[-l[0]*.4+u[0]*M*.4,-l[1]*.4+u[1]*M*.4,-.6],n:[0,0,-1],c:.1,k:18,e:[M*.8,.7,-.2]})}}}},rise:(i={})=>t=>{let e=t.p.h.slice(),n=t.F.L.p.slice(),s=t.F.R.p.slice(),r=[(n[0]+s[0])/2,(n[1]+s[1])/2],a=t.yaw,o=[ut(a),-Math.cos(a)],c=i.z??ze,l=[xt(e[0],r[0],.45),xt(e[1],r[1],.45)],u=Ce([[0,e],[.28,[xt(e[0],l[0],.6),xt(e[1],l[1],.6),c+.5]],[.65,[l[0],l[1],c+1]]]),f=(g,v)=>{let p=[l[0]+Math.cos(a)*.18*v+o[0]*.1,l[1]+ut(a)*.18*v+o[1]*.1,c];return Ce([[0,g],[v>0?.22:.34,[xt(g[0],p[0],v>0?1:.7),xt(g[1],p[1],v>0?1:.7),c+(v>0?0:.12)]],[.5,p]])},h=f(n,1),m=f(s,-1);return{d:.65,g:g=>({hip:u(g),fl:{p:h(Math.min(g,.5)),lift:0},fr:{p:m(Math.min(g,.5)),lift:0},face:a,lean:[.7*ut(Math.PI*ve(g/.6)),0,0],fc:"talk"})}},tumble:(i,t)=>(e,n)=>{let s=-i*Be,r=i*5.72,a=-.36,o=(i<0?1.64:1.57)+.17,c=e.p.h.slice(),l=e.F.L.p.slice(),u=e.F.R.p.slice(),f=-i,h=Ce([[0,c],[.14,[c[0]-f*.42,-.4,c[2]+.02]],[.42,[r,a,o-.05]],[.56,[r-f*.02,a,o+.16]],[.7,[r,a,o-.02]],[.84,[r,a,o+.02]],[1,[r,a,o]]]),m=(p,d,M)=>Ce([[0,p],[.12+M,[p[0]+f*.05,a+d*.2,p[2]+.25]],[.36+M,[r+f*.72,a+d*.26,o+.62]],[.55+M,[r+f*.8,a+d*.28,o+.25]],[.8+M,[r+f*.66,a+d*.2,o-.42]],[1+M,[r+f*.54,a+d*.19,o-.52]],[1.2+M,[r+f*.6,a+d*.19,o-.5]]]),g=m(l,f,0),v=m(u,-f,.05);return{end:()=>n.t>=t-1e-6,g(p){let d=p<1?[r+f*3,a,o+2.6]:p<1.9?[r+f*1.5,-9,3.4]:[f*-.4,-.5,5.6],M=ut(p*3.2)*.05*N(1.2,1.6,p),_=g(Math.min(p,1.25)),x=v(Math.min(p,1.25));_[0]+=M,x[0]-=M;let E=.25-.6*N(.2,.4,p)*(1-N(.6,.8,p));return{hip:h(Math.min(p,1)),fl:{p:_,lift:E},fr:{p:x,lift:E},hr:[-.25*N(0,.3,p)*(1-N(.5,.9,p)),0,0],face:xt(s,f*.95,N(1,1.5,p)),turn:7,lean:[p<.42?-.35:.42*Math.exp(-(p-.42)*5)*Math.cos((p-.42)*13)+.08,p>.5?.1*ut((p-.5)*4.2)*Math.exp(-(p-.5)*.9):0,0],...ne(b=>p<.42?{p:[b*.7,-.35,.55+.25*ut(p*22+b)],c:.02,k:24,e:[b,.3,-.2]}:{w:1,p:[r-f*.1,a+f*b*.42,o+.02],d:[-f*.2,f*b*.35,-1],n:[-f*.2,-f*b*.2,-.8],c:.2,k:20,e:[b*.8,.7,-.2]}),look:d,fc:p<.42?"shock":p<1?"blink":p<2.1?"shock":"talk"}}}},throw_:(i,t)=>(e,n)=>({d:1.15,g:s=>{let r=e.x0,a=e.y0,o=Wr(r,a),c=N(0,.28,s)*(1-N(.34,.56,s)),l=N(.36,.58,s)*(1-N(.62,.72,s)),u=N(.63,.76,s)*(1-N(.95,1.12,s)),f=typeof i=="function"?i():i;return{to:[r,a],face:t??Math.atan2(f[0]-r,-(f[1]-a)),turn:12,cr:.5*c+.12*l,split:.26*N(.3,.55,s)*(1-N(1,1.15,s)),fwd:"L",lean:[.4*c-.28*l+.22*u,0,-.55*l+.6*u],look:s>.3?f:null,fc:s<.4?"sly":"shout",R:s<.34?{p:[-.3,-.6,-.5],d:[.1,-.5,-.8],n:[.6,0,.2],c:.5,k:20}:s<.62?{p:[-.62,.34,.78],d:[-.1,.5,.8],n:[.3,-.8,.4],c:.55,k:24,e:[-1,.2,.1]}:s<1?{p:[-.02,-.92,.3+.5*(1-N(.66,.8,s))],d:[.15,-.9,-.2],n:[.2,.1,-1],c:s<.74?.5:.05,k:34,e:[-.8,0,.2]}:null,L:s>.36&&s<.95?{p:[.42,-.72,.42-.6*u],d:[.2,-1,.2],c:.1,k:18}:null}}})},uh=[.22,.19,.13,.07],fh=[.4,.22,.08,0],dh=(i,t,e)=>i.map((n,s)=>{let r=new Float32Array(t);for(let a=-3;a<=3;a++){let o=i[Math.max(0,Math.min(i.length-1,s+a))],c=e[Math.abs(a)];for(let l=0;l<t;l++)r[l]+=o[l]*c}return r}),ph=(i,t,e)=>{let n=Math.min(i.length-1,Math.floor(t/e)),s=i[n],r=i[Math.min(i.length-1,n+1)],a=(t-n*e)/e;return s.map((o,c)=>o+(r[c]-o)*a)},Z0=[[0,-.78,-.24],[0,-.6,-.55],[0,-.64,.22],[.46,-.28,-.2],[-.46,-.28,-.2],[.44,-.22,.34],[-.44,-.22,.34]],J0={kirstie:[[.62,.2,.52],[-.62,.2,.52]],keith:[[.5,-.05,.38],[-.5,-.05,.38]]},$0={kirstie:1.02,keith:.76},K0=[["head","head",1.22],["head","chest",1.02],["chest","head",1.02],["chest","chest",.98]],Q0=i=>new H(0,-.14*i.k,.6*i.k).applyQuaternion(i.q.head).add(i.o.head),Xr=class i{constructor(t,e){this.rig=t;let n=this.T=e.T,s=l=>/^(carol|keith)$/.test(l),[r,a,o]=e.top;this.k={W:r,A:a,C:o},this.vip={W:s(r),A:!!a&&s(a),C:!!o&&s(o)},this.t0=o?n.Fn-.2:n.N-.2,this.t=this.t0,this.P={},this.cr=null,this.crown=[],this.balls=[],this.cues=[],this.puffs=[],this.words=[],this.dz=[],this.splats=[];let c=this.vip;this.mode=a?c.W?o?c.A||c.C?"cheek":"sides":c.A?"kind":"cheek":"scrap":"solo",this.E=this.mode==="scrap"&&o&&!c.C?1.6:0,this.L=i.len(this.mode,!!o,c)+this.E,n.KE=n.K+this.L,n.I=n.KE+.8,this.t1=n.I+8,this.cloud={on:0,off:0,x:-.6,y:-2.4,z:ze+1},this.roles(e.rest||[])}static len(t,e,n){return t==="solo"?0:t==="kind"?7:t==="cheek"?15.5:t==="sides"?17.5:e?22.5:17}cue(t,e,n,s){this.cues.push([t,e,n,s])}add(t,e,n,s,r,a,o){let c=new _n({x:n,y:s,yaw:r,h:Wr,rig:this.rig.of(e),seed:Object.keys(this.P).length*1.7+1,st:q0[e]||{}});return c.hi=e==="graham"?.14:0,this.P[t]={a:c,k:e,list:o,i:-1,s0:0,m:null,on:a,F:new Float32Array(Math.ceil((this.t1-a)/Se+2)*Oe),n:0},c}roles(t){let e=this.T,n=this.vip,s=this,r=(M,_)=>({end:()=>s.t>=M-1e-6,g:typeof _=="function"?(x,E)=>_(s.t,x,E):()=>_}),a=(M,_,x={})=>({end:E=>lh(E.pos.x[0]-M[0],E.pos.x[1]-M[1])<(x.near??.12),g:()=>({to:M,spd:_,...x})}),o=e.K,c=M=>!!this.P[M],l=M=>this.P[M]&&this.P[M].a,u=M=>()=>l(M)?l(M).w.head:[0,-.4,5],f=this.mode,h=!!this.k.C,m=(M,_={})=>[a([Os[M]+(_.dx||0),Hr[M]-.54],_.spd||2.3,{near:.14,stop:4.5}),{d:.1,g:()=>({to:[Os[M]+(_.dx||0),Hr[M]-.54],face:Math.PI,look:[Os[M],Hr[M],Ke[M]]})},Gn.climb({B:[Os[M]+(_.dx||0),Hr[M]],dir:Math.PI,twist:_.tw??.55,z0:ze,H:Ke[M]-ze,hang:_.hang,k:_.k})],g=M=>[Os[M],M==="p1"?-.45:-.35],v=(M,_=()=>({}))=>(x,E,b)=>({to:g(M),spd:1.6,face:0,..._(x,E,b)});if(h){let M=4.637499999999999,_=.42/.8,x=e.Fn;this.add("C",this.k.C,M+3.1,_+.25,-Be,x-.2,[a([M+.52,_],2.5,{near:.14,stop:4.5}),Gn.climb({B:[M,_],dir:-Be,z0:ze,H:Ke.p3-ze,hang:.3,k:.9}),r(e.G-1.2,(E,b)=>({to:g("p3"),spd:1.6,face:0,...b>.45?Wn(E):{fc:"laugh"}})),r(e.N+.25,E=>({to:g("p3"),face:0,fc:"smile",look:E>e.G?[-1,-6,5]:null,L:E<e.G+6?ce.hip(1):null})),r(e.N+6.3,E=>({to:g("p3"),face:-.45,look:u("W")(),fc:E<e.N+1?"shock":"smile",...E>e.N+1.1?Je.clap.g(E):{}})),r(o-.5,E=>({to:g("p3"),face:E>e.N+8?-.25:-.4,look:E>e.N+8.2&&l("A")?u("A")():u("W")(),fc:"smile",L:ce.hip(1)})),...this.third(r,a,m,g,v,u)]),this.cue(x+.1,"ck-hop",.4),this.cue(x+1.5,"ck-strain",.45,{d:1.1,fo:.2}),this.cue(x+3.5,"rvs-ok-d",.3)}{let M=e.N;this.add("W",this.k.W,-7.4,-3.6,1.2,M-.1,[a([-5.2,-3.3],n.W?2.6:4.2,{near:.6,...ne(_=>null)}),...m("p2",{dx:.35,spd:n.W?2.6:3.9,hang:n.W?.12:.25,k:n.W?.95:.78,tw:-.5}),{end:_=>lh(_.pos.x[0],_.pos.x[1]+.45)<.12,g:()=>({to:[0,-.45],spd:2.3,high:1.5,fc:"laugh"})},r(e.N+7.2,(_,x)=>({to:g("p1"),face:0,..._<e.CR-.55?Wn(_):_<e.CR+.25?{fc:_<e.CR?"smile":"shock",look:_<e.CR-.05?[0,-1.2,8.6]:null,...ne(E=>({p:[E*.55,-.35,.35],d:[E*.5,-.4,.6],n:[0,-.3,1],c:.05}))}:Wn(_)})),r(o,_=>({to:g("p1"),face:0,..._<e.N+8.4||_>o-1.4?{R:uc(_,-1),fc:"smile"}:_<o-2.6&&l("A")?{look:u("A")(),face:-.4,fc:"smile"}:{fc:"laugh"}})),...this.win(r,a,m,g,v,u)]),this.cue(M+1.75,"ck-hop",.4),this.cue(M+2,"ck-strain",.4,{d:.9,fo:.2}),this.cue(e.CR-1.05,"rvf-drop",.6),this.cue(e.CR,"gold",.6)}if(this.k.A){let M=e.N+1.5,_=()=>l("W"),x=()=>_().pos.x[0]>-2.3&&_().pos.x[1]>-.8;this.add("A",this.k.A,-7.6,-3.5,1.2,M,[a([-4.3,-2.9],n.A?3:3.6,{near:.5}),{end:x,g:()=>({to:[-3.75,-2.15],spd:2.2,look:u("W")(),fc:"smile"})},...m("p2",{dx:.1,spd:n.A?2.8:3.4,hang:.08,k:n.A?.8:.74,tw:-.9}),r(e.CR+.5,(E,b)=>({to:g("p2"),spd:1.8,face:b<.9?0:-Be*.4,look:b<.9?null:u("W")(),fc:b<.9?"smile":"sly"})),r(o-.4,(E,b)=>({to:g("p2"),spd:1.8,face:0,...E<o-.9?Wn(E):{fc:"laugh"}})),...this.second(r,a,m,g,v,u)]),this.cue(M+2.6,"ck-strain",.4,{d:.9,fo:.2})}let p=t.length,d=Math.ceil(p/2);this.rest=t.map((M,_)=>{let x=_<d,E=x?_:_-d,b=x?d:p-d,R=x?-1:1,C=b-1-E,w=R*(3.6+C*1.27),S=-6.2+C*.85,y="R"+_,P=e.N+5.2+E*.35;return{k:M,id:y,s:R,x:w,y:S,on:P,i:_,j:E}}),this.throws();for(let M of this.rest){let _=this.balls.filter(S=>S.by===M.id).sort((S,y)=>S.t-y.t),x=[a([M.x,M.y],2.7+.3*ds(M.i),{near:.15,fc:"laugh"})],E=-M.s*(.95+.2*ds(M.i+3)),b=()=>({to:[M.x,M.y],spd:1.5,face:E}),R=["clap","cheer","clap","laugh"],C=(S,y,P)=>{let L=S+M.i*.37,U=Math.floor(L/2.6)+M.i,V=S>o+.8&&S<e.KE-3;return{...S>e.KE-1.6?Je[["cheer","clap"][U%2]].g(L):V?U%3===0?Je.laugh.g(L):U%3===1?{fc:"shock",cr:.04}:{fc:"laugh",R:{p:[-.45,-.8,.35],d:[-.2,-1,.1],n:[0,0,-1],c:.9,ix:1}}:Je[R[U%4]].g(L),...b(),face:S>e.KE-1?E*.35:E,look:S>e.KE-1?null:this.act()}};for(let S of _)x.push(r(S.t-.74,C)),x.push($e.throw_(()=>this.tgt(S)));x.push(r(1e9,C));let w=this.add(M.id,M.k,M.s*8.6,M.y-.2,-M.s*Be,M.on,x);w.x0=M.x,w.y0=M.y}}act(){let t=this.cr;return t?t.p:[0,-.4,5]}tgt(t){let e=t.at;if(e==="cloud")return[this.cloud.x+(ds(t.i)-.5)*1.2,this.cloud.y,this.cloud.z+(ds(t.i+.5)-.4)*1.1];let n=this.P[e];return n?n.a.w[t.i%2&&!t.hd?"chest":"head"]:[0,-2,2]}throws(){let t=this.rest.length,e=this.T.K,n=this.vip,s=this.mode,r=["A","C"].filter(c=>this.k[c]&&!n[c]);if(!t||s==="solo"||s==="kind")return;let a=0,o=(c,l,u={})=>{let f={};for(let h=0;h<t;h++){let m=this.rest[(a*2+h)%t];if(this.balls.filter(v=>v.by===m.id).every(v=>Math.abs(v.t-c)>1.5)&&c-1>m.on+2){this.balls.push({t:c,d:.62,at:l,by:m.id,i:a++,...u});return}}};if(s==="scrap"){if(!this.k.C)if(n.A)for(let l of[9.4,10])o(e+l,"W");else for(let l of[9.6,10.2,10.9,11.5])o(e+l,"A");else{if(!n.C)for(let l of[11,11.9,12.7,13.3])o(e+l,"C",{hd:l<12.9&&l>11.5?1:0});if(this.nC>=2||this.pair())for(let l=12.45+this.E;l<14+this.E;l+=.24)o(e+l,"cloud")}o(e+this.L-3,"W",{hd:1,last:1})}else if(s==="sides"){for(let c of[9.4,10,10.7,11.4])o(e+c,"A");for(let c of[9.7,10.3,11,11.7])o(e+c,"C")}else for(let c of[8,8.5,9.6,10.2,10.9])o(e+c,r[0],{hd:1})}pair(){return["W","A","C"].filter(t=>this.k[t]&&!this.vip[t]).length>=2}tugOf(t){return this.pull(Math.max(this.TT.on,Math.min(t,this.TT.slip)))}grip(t,e,n=1){let s=this.cr;if(!s)return null;let r=t,a=r*e*.33;return{w:1,k:60,b:n,p:[s.p[0]-r*.26,s.p[1]+a,s.p[2]+.02],d:[r,-e*r*.1,.12],n:[r*.25,-r*e,0],c:.62,t:.5,e:[e*.75,.35,-.55]}}over(t,e,n=1){let s=this.cr,r=t.yaw;return s.p[2]>t.w.chest[2]+1.15*t.rig.k||Math.hypot(s.p[0]-t.pos.x[0],s.p[1]-t.pos.x[1])>1.5?Math.hypot(...t.pos.v)>1.2?null:mh(this.t,e):{w:1,k:60,b:n,p:[s.p[0]+e*.4*Math.cos(r),s.p[1]+e*.4*ut(r),s.p[2]],d:[-e*.1,-.1,1],n:[-e*Math.cos(r),-e*ut(r),.2],c:.6,e:[e,.2,-.3]}}strain(t){return N(this.TT.on+.2,this.TT.on+.7,t)*(1-N(this.TT.slip-.1,this.TT.slip,t))}times(){if(this.TT)return this.TT;let t=this.T.K,e=[[".",0],["bow",0],["grab",1.25],["lift",1.55],["feel",2.25],["see",2.85],["on",3.3],["slip",7.05],["edge",7.85],["fall",8.3]],n=this.TT={};for(let[r,a]of e)n[r]=t+a;let s=n.on;return this.pull=Ce([[s,.45],[s+.35,.65],[s+.75,.1],[s+1.15,1],[s+1.55,.75],[s+2,-1],[s+2.45,-.6],[s+2.8,.35],[s+3.1,.1],[s+3.45,.6],[n.slip,-1.25]]),n.pluck=t+8.75,n.boom=t+12.45+this.E,n.pop=t+14.25+this.E,n.back=t+15.05+this.E,n}pinch(t,e,n,s){let r=this.TT,a=this.cr,o=e-r.bow-.35,c=N(.15,.75,o)*.72+.28*N(r.grab-.16,r.grab,e);s.look=a.p,s.fc="sly";for(let[l,u]of[["L",1],["R",-1]]){let f=[a.p[0]-.22+u*.12,a.p[1]+u*.34,a.p[2]+.02],h=[n[0]+u*.22,n[1]+u*.22,a.p[2]-.15];s[l]={w:1,k:e>r.grab?60:20,b:N(r.grab,r.grab+.1,e)*.9+.1,p:f.map((m,g)=>xt(h[g],m,c)),d:[1,-.35,-.1],n:[u*.3,-u,0],c:e>r.grab-.03?.62:.12+.15*ut(e*16+u),e:[u*.8,.3,-.4]}}return s}second(t,e,n,s,r,a){let o=this.times(),c=this.T,l=c.K,u=this.vip,f=this.mode,h=this,m=!this.k.C,g=t(1e9,_=>({to:s("p2"),spd:1.6,face:0,..._>c.KE-2.4?Wn(_):{fc:"laugh",look:a("W")()}}));if(f==="kind")return[t(l+1.2,_=>({to:[-2.2,-.8],face:.9,look:h.cr.p,fc:"smile"})),t(l+3.8,(_,x)=>({to:[-2.12,-.8],face:.95,lean:[.35,.25,0],look:h.cr.p,fc:"smile",R:null,L:{w:1,k:18,p:[h.cr.p[0]-.3,h.cr.p[1]-.05,h.cr.p[2]-.02+.05*ut(x*9)],d:[1,0,.2],n:[.6,0,-.4],c:.3}})),g];if(!!(f==="cheek"&&u.A))return[t(l+c.L_||1e9,(_,x)=>({to:s("p2"),face:.55,look:h.cr.p,fc:_>l+3?"laugh":"smile",..._>l+3?Je.armsfolded.g(_):{L:ce.hip(1)},..._>c.KE-2.4?Wn(_):{},..._>c.KE-2.4?{face:0,look:null}:{}}))];if(f!=="scrap")return this.cheeky("A",-1,t,e,n,g);let p=t(o.slip,_=>{let x={spd:1.9,face:0,to:[-3.1,-.45],look:null};if(_<o.bow+.35)return x.look=h.cr.p,x;if(_<o.lift){x.to=[-2.32,-.95],x.spd=1.5,x.face=.85;let C=_-o.bow-.35;return x.lean=[.3*N(.25,.85,C),.12*N(.25,.85,C),0],this.pinch(d("A"),_,[-1.9,-1.35],x)}let E=d("A");if(_<o.on){x.to=[-2.75,-.5],x.spd=1.6,x.face=_<o.see+.1?.15:Be,x.fc=_<o.see+.15?"laugh":"shock",x.look=_<o.see?[-2.7,-3,6.4]:[-.6,-.4,5],x.lean=[-.1,0,0];for(let[C,w]of[["L",1],["R",-1]])x[C]=_<o.see+.2?this.over(E,w):this.grip(1,w,N(o.see+.17,o.on-.05,_)*.8+.2);return x}let b=this.tugOf(_),R=this.strain(_);return x.face=Be,x.to=[-2.75-.5*b,-.42],x.spd=2.6,x.acc=14,x.look=[-.7,-.42,4.9],x.cr=.26+.12*Math.max(0,b),x.wide=1.35,x.split=.26,x.brace=.16*b,x.lean=[(b<0?-.32:-.62)*b-.24,.05*Xn(_)*R,.22*ut(_*5)*R],x.fc=b>.5?"shout":b<-.4?"shock":"sly",x.L=this.grip(1,1),x.R=this.grip(1,-1),x.tilt=.1*Xn(_*.6)*R,x}),d=_=>this.P[_].a;if(this.cue(o.grab-.05,"whoosh",.5),this.cue(o.lift+.05,"rvs-gold",.4),this.cue(o.feel+.1,"ck-hit",.4),this.cue(o.see+.15,"whoosh",.45),this.cue(o.on,"nw-hit",.4),this.cue(o.on+.05,"ck-strain",.55,{d:1.6,fo:.2}),this.cue(o.on+1,"whoosh",.3),this.cue(o.on+1.8,"whoosh",.4),this.cue(o.on+1.75,"ck-strain",.55,{d:1.9,fo:.15}),this.cue(o.slip-.05,"whoosh",.7),u.A)return[p,t(o.slip+.9,(_,x)=>({to:[-2.9,-.42],face:Be,fc:"laugh",look:[1,-.4,4.8],...ne(E=>({p:[E*.62,-.38,.25],d:[E*.6,-.5,.6],n:[0,-.2,1],c:.04,k:24}))})),t(c.KE-2.4,_=>({to:s("p2"),face:.5,look:this.act(),fc:"laugh",..._<o.pluck+1?ne(x=>({p:[x*(.05+.1*Math.abs(ut(_*12))),-.55,-.02],d:[0,-.7,.7],n:[-x,0,0],c:.1,k:30})):Je.armsfolded.g(_)})),g];let M=t(o.fall,(_,x)=>{let E=N(o.edge-.1,o.edge+.05,_);return{face:Be,v:[_<o.edge-.12?-2.55:_<o.edge+.2?.15:-.5,0],acc:16,tempo:.66,...ne(b=>ps(x,b)),lean:[xt(-.42,.3*ut((_-o.edge)*13),E)-.7*N(o.fall-.18,o.fall,_),.12*ut(x*11),0],cr:.12,fc:"shock",look:_<o.edge?[0,-.4,4.4]:[-6.2,-4.5,1.6],high:1.5}});return this.cue(o.slip,"ck-hop",.45),this.cue(o.fall,"ck-fly",.5),this.cue(o.fall+.42,"bang",.45),this.cue(o.fall+.44,"rvf-drop2",.8),this.dz.push(["A",o.fall+.9,2.2]),m||!this.nF()?[p,M,$e.tumble(-1,l+11.3),$e.jump([-4,-2.5,ze],{face:.4,h:.3}),...n("p2",{dx:-.1,hang:.55}),g]:[p,M,$e.tumble(-1,l+10.7+this.E),$e.jump([-4.2,-2.7,ze],{face:.9,h:.3}),...this.heap("A",-1,t),...n("p2",{dx:-.1,hang:.45,spd:2.6}),g]}nF(){return!!this.k.C&&this.pair()&&!(this.vip.C&&this.vip.A)}heap(t,e,n){let s=this.TT,r=this.cloud;return[n(s.pop,(a,o,c)=>{let l=a>s.boom+.2,u=a*9+e*2,f=l?N(s.pop-.5,s.pop-.05,a):1;return{to:[r.x+(l?e*xt(.42,1,f):t==="W"?.95:e)+(l?.35*ut(u)*(1-f):0),r.y+(l?.25*Math.cos(u*1.3):0)],spd:l?3.4:4.4,acc:12,face:l?a*7*e:null,turn:l?20:9,fc:l?Math.floor(a*3+e)%2?"shout":"shock":"shout",lean:l?[.4*ut(u*1.1),.5*ut(u*.9+1),.4*ut(u)]:[.2,0,0],cr:l?.25+.2*ut(u):0,...ne(l?h=>ps(a+e,h):h=>({p:[h*.35,-.85,.45],d:[0,-1,.2],c:.1,k:18}))}}),$e.sit([r.x+e*2.05,r.y-.75,ze],e*-.35,this.T.K+this.E+16+(e>0?.25:0),{look:a=>a>1.2?[r.x,r.y,3.6]:null}),$e.rise()]}third(t,e,n,s,r,a){let o=this.times(),c=this.T,l=c.K,u=this.vip,f=this.mode,h=this,m=()=>this.P.C.a,g=t(1e9,b=>({to:s("p3"),spd:1.6,face:0,...b>c.KE-2.4?Wn(b):{fc:"laugh",look:a("W")()}})),v=t(l+5.5,b=>({to:s("p3"),face:-.6,look:h.act(),fc:b<l+1.6?"smile":b<l+3.2?"laugh":"sly",...b>l+1.6&&b<l+3.2?Je.laugh.g(b):b>l+3.2?Je.idle3.g(b):{}}));if(f==="cheek"&&u.C||f==="kind")return[t(1e9,b=>({to:s("p3"),face:b>c.KE-2.4?0:-.55,fc:b>l+3?"laugh":"smile",...b>c.KE-2.4?Wn(b):{look:h.act(),...b>l+3?Je.armsfolded.g(b):{L:ce.hip(1)}}}))];if(f!=="scrap")return this.cheeky("C",1,t,e,n,g);let p=[e([1.98,-.12],2,{near:.13,look:[0,-.4,5]}),Gn.climb({B:[1.39,-.12],dir:-Be,z0:Ke.p3,H:Ke.p1-Ke.p3,hang:.05,k:.8,ln:.25})],d=t(o.pluck-.42,b=>({to:[1.15,-.2],face:-Be+.35,look:h.cr.p,fc:"sly",cr:.1,...ne(R=>({p:[R*.22,-.55,.3+.05*ut(b*14+R)],d:[0,-.4,.9],n:[-R,0,0],c:.35}))})),M=t(o.pluck+1,(b,R,C)=>{let w=N(o.pluck-.4,o.pluck,b);return{to:b<o.pluck?[1.1,-.25]:[1.16,-.35],face:b<o.pluck?-Be:-.2,look:h.cr.p,fc:b<o.pluck+.1?"sly":"laugh",cr:b<o.pluck?-.12:.03,lean:[.12*(1-N(o.pluck,o.pluck+.2,b)),0,0],...ne(S=>b<o.pluck?{w:1,k:60,b:.1+.9*N(o.pluck-.12,o.pluck,b),p:[h.cr.p[0]+.28,h.cr.p[1]+S*-.32,h.cr.p[2]+.02],d:[-1,0,.3],n:[0,S,0],c:.5,e:[S*.9,.1,-.2]}:this.over(C,S))}});this.cue(l+6.2,"ck-strain",.3,{d:.7,fo:.2}),this.cue(o.pluck-.05,"whoosh",.5),this.cue(o.pluck+.02,"rvs-gold",.45);let _=b=>ne(R=>this.over(b,R));if(u.C)return[v,...p,d,M,t(l+18.75,(b,R,C)=>({to:b<o.back?[1.15,-.35]:[1.12,-.3],face:b<o.back?-.25:-1,look:b<o.back?[-.3,-3,1.6]:E("W").w.head,fc:b<o.boom+.6?"laugh":"smile",tilt:.12*ut(b*2.1)*(b<o.back?1:0),...b<l+18.2?{R:null,L:{w:1,k:60,b:1,p:[h.cr.p[0]+.2,h.cr.p[1]-.2,h.cr.p[2]-.02],d:[-.4,.5,.6],n:[-.5,.5,.2],c:.7,e:[.9,.3,-.4]}}:ne(w=>this.over(C,w))})),t(l+19.4,b=>({to:[1.1,-.3],face:-.9,look:E("W").w.head,fc:"smile",R:{w:1,k:16,p:[E("W").w.chest[0]+.42,E("W").w.chest[1]-.05,E("W").w.chest[2]+.24+.12*Math.abs(ut(b*11))],d:[-1,0,-.2],n:[-.3,0,-1],c:.15}})),{end:b=>b.pos.x[0]>3,g:()=>({to:s("p3"),spd:2,fc:"smile"})},g];let x=this.cloud;return this.cue(l+9.8,"whoosh",.4),this.cue(l+10.5,"rvf-drop2",.5),[v,...p,d,M,$e.jump([1.7,-2.75,ze],{face:.5,h:.35,fc:"laugh",hands:()=>_(m())}),{end:b=>b.pos.x[0]>3.1,g:(b,R)=>({to:[3.8,-3.45],spd:4,acc:11,fc:"laugh",..._(R),look:null})},{end:b=>b.pos.x[0]<-2.3||h.t>o.boom-.9,g:(b,R)=>({to:[-3.4,-3.6],spd:4.6,acc:12,turn:11,fc:"laugh",look:b>.5?E("W").w.head:null,..._(R)})},t(o.boom-.02,(b,R,C)=>({to:[x.x-.05,x.y-1.35],spd:4.1,acc:13,turn:11,fc:b>o.boom-.45?"shock":"laugh",look:b>o.boom-.45?[-3,-2.6,3]:E("W").w.head,..._(C)})),...this.heap("C",1,t),...n("p3",{dx:-.05,hang:.25,spd:2.6}),g];function E(b){return h.P[b].a}}win(t,e,n,s,r,a){let o=this.times(),c=this.T,l=c.K,u=this.vip,f=this.mode,h=this,m=!!this.k.C,g=this.nF(),v=()=>this.P.W.a,p=t(1e9,C=>{let w=C-c.KE+2.38,S=!u.W&&f==="scrap"&&this.rest.length&&w>0&&w<.7;return{to:s("p1"),spd:1.4,face:0,...S?{fc:"shock",lean:[-.2,.25*ut(w*9)*Math.exp(-w*3),0],...ne(y=>({p:[y*.6,-.35,.5],c:.05,k:22}))}:C>c.KE-2.4?Wn(C):{fc:"smile",R:uc(C,-1)}}});if(f==="solo"||f==="kind")return[t(l+4,C=>({to:s("p1"),face:-.35,look:a("A")(),fc:C>l+2?"laugh":"smile",lean:[.2*N(l+.6,l+1.2,C)*(1-N(l+3.4,l+4,C)),0,0]})),p];if(u.W)return this.calm(t,p,a);let d=t(o.see,(C,w)=>{let S=N(0,.62,w)*(1-N(o.lift+.05,o.feel,C)),y={to:[-.62,-.62],spd:1.2,face:-.12,lean:[1.02*S,0,0],hr:[.25*S,0,0],cr:.1*S,fc:"smile"};return C<o.feel?(y.L={p:[-.12,-.42,-.18],n:[0,1,0],d:[-1,-.1,0],c:.15,e:[.9,.1,-.5]},y.R={p:[-.72,.18,0],d:[-.8,.4,.1],c:.05}):Object.assign(y,hh(w),{fc:"shock",look:[-.4,-5,5.4]}),y}),M=t(o.slip,C=>{let w=C<o.on?0:this.tugOf(C),S=this.strain(C),y={face:-Be,to:[-.42-.5*w,-.42],spd:2.6,acc:14,look:C<o.on?h.cr.p:[-2.5,-.42,4.6],fc:C<o.on?"shout":w>.5?"shock":w<-.4?"shout":"sly",cr:.3+.12*Math.max(0,-w),wide:1.35,split:.26,fwd:"R",brace:-.16*w,lean:[(w>0?.32:.62)*w-.2+(C<o.on?.12:0),-.05*Xn(C+2)*S,.22*ut(C*5+2)*S],tilt:.1*Xn(C*.55+3)*S};C<o.on&&(y.cr=.05);for(let[P,L]of[["L",1],["R",-1]])y[P]=this.grip(-1,L,N(o.see+.12,o.on,C));return y}),_=C=>(w,S)=>({face:S<.75?-Be:0,to:S<.55?[C,-.4]:[Math.max(-.6,C-.42),-.5],spd:S<.55?2.4:1,acc:10,lean:[-.38*N(0,.12,S)*(1-N(.3,.7,S)),0,0],fc:S<.5?"shock":"smile",look:S<.5?null:[-5.6,-.4,3],cr:.25*N(.9,1.4,S),...S<.6?{L:this.grip(-1,1),R:this.grip(-1,-1)}:ne(y=>this.over(v(),y))});if(!m)return this.cue(o.slip+1.95,"gold",.5),[d,M,t(o.slip+1.95,_(.5)),p];this.cue(o.pluck+.45,"ck-hit",.35);let x=t(l+(u.C?10.4:9.95),(C,w)=>({to:[-.42,-.55],face:C<l+9.55?0:.7,...C<l+9.65?{...hh(w),fc:"shock",look:C<l+9.3?[0,-5,5.4]:null}:{fc:"shout",look:h.cr.p,...ne(S=>({p:[S*.34,-.72,.3],d:[0,-.8,.6],c:.1,k:20}))}})),E=[...n("p1",{dx:-.05,hang:.42,k:.92,spd:2.2})];if(u.C){let C=this.cloud;return[d,M,t(o.pluck+.02,_(-.34)),x,t(l+11.55,(w,S)=>({v:[0,S<.35?-1.2:0],face:.35,acc:14,...ne(y=>ps(S,y)),cr:.08,lean:[.35*ut(S*13)+.3*N(.85,1.15,S),.1*ut(S*9),0],fc:"shock",look:[.4,-4,1.5],high:1.4})),$e.jump([C.x+1,C.y-.2,ze],{face:.2,h:.12,w:.1,fl:.55,l:.3,sq:.05,fc:"shock",hands:w=>ne(S=>ps(w,S))}),...g?this.heap2(t):[$e.sit([.1,-2.9,ze],0,l+14.6,{}),$e.rise()],...E,t(l+19.3,w=>({to:[-.36,-.45],face:.9,look:R("C").w.head,fc:w<l+18.7?"talk":"smile",lean:[.42*N(l+17.6,l+18.1,w)*(1-N(l+18.65,l+19,w)),0,0],cr:.3*N(l+17.6,l+18.1,w)*(1-N(l+18.85,l+19.2,w))})),p]}let b=this.cloud;return[d,M,t(o.pluck+.02,_(-.34)),x,$e.jump([.35,-2.2,ze],{face:.7,h:.3,fc:"shout"}),t(o.boom-.02,(C,w)=>{let S=R("C").pos.x,y=R("C").pos.v[0];return{to:C<o.boom-.75?[Math.max(-2.3,Math.min(2.7,S[0]+(y<0?1.25:-1.25))),-2.1]:[b.x+.3,b.y+.35],spd:C<o.boom-.75?y<0?4.3:3:4,acc:12,turn:12,face:Math.atan2(S[0]-v().pos.x[0],-(S[1]-v().pos.x[1])),fc:"shout",look:R("C").w.head,...ne(P=>({p:[P*.34,-.72,.2],d:[0,-1,.3],c:.1,k:18}))}}),...this.heap2(t),...E,p];function R(C){return h.P[C].a}}heap2(t){let e=this.TT,n=this.cloud,s=this.T.K;return[this.heap("W",.2,t)[0],t(s+15.9+this.E,(r,a,o)=>({to:[n.x+.1,n.y],spd:1.2,face:0,turn:12,lean:[.06,.16*ut(a*5)*Math.exp(-a*.9),0],tilt:.25*ut(a*5+1)*Math.exp(-a*.9),fc:r<e.back-.1?"blink":r<e.back+.35?"shock":"laugh",...r>e.back+.1?{R:{w:1,k:18,p:[o.top[0]-.32,o.top[1]-.1,o.top[2]+.08],d:[.5,0,.8],n:[.8,.2,0],c:.3}}:{}}))]}cheeky(t,e,n,s,r,a){let o=this.T,c=o.K,l=this,u=this.TT,f=e<0?"p2":"p3",h=e<0?Ke.p2:Ke.p3,m=this.mode==="sides",g=()=>this.P[t].a,v=-e*Be,p=e*1.18,d=e<0?[{end:y=>y.pos.x[0]>-1.3,g:()=>({to:[-1.18,-.45],spd:1.7,high:1.9,tempo:1.25,cr:.18,lean:[.25,0,0],fc:"sly",look:l.cr.p,...ne(y=>({p:[y*.26,-.5,.14],d:[0,-.5,-.8],n:[0,.6,-.8],c:.35}))})}]:[s([1.98,-.3],1.9,{near:.13,look:[0,-.4,5]}),Gn.climb({B:[1.39,-.3],dir:-Be,z0:Ke.p3,H:Ke.p1-Ke.p3,hang:.05,k:.75,ln:.25})],M=!m||e<0,_=n(c+3.3,y=>({to:[p,-.42],face:v-e*-.5,look:l.cr.p,fc:"sly",cr:.12,...ne(P=>({p:[P*.22,-.55,.32+.05*ut(y*14+P)],d:[0,-.4,.9],n:[-P,0,0],c:.35}))})),x=n(c+4.4,(y,P,L)=>{let U=c+3.75,V=l.cr.p;return{to:[p,-.62],face:y<U+.1?v*.75:0,look:V,fc:y<U?"sly":"laugh",lean:[.2*(1-N(U,U+.2,y)),0,0],...ne(D=>M?y<U?{w:1,k:60,b:.08+.92*N(U-.12,U,y),p:[V[0]+D*.36*Math.cos(L.yaw),V[1]+D*.36*ut(L.yaw),V[2]-.05],d:[-e*.7,-.4,.4],n:[-D*Math.cos(L.yaw),-D*ut(L.yaw),0],c:.5}:this.over(L,D):null)}}),E=c+7.9,b=m?n(E,(y,P,L)=>{let U=ut((y-c-4.4)*5.2)*N(c+4.5,c+5,y),V=M?N(c+4.4,c+4.75,y):N(c+4.85,c+5.1,y);return{to:[p+e*(-.12+.05*U*-e),-.72],face:v*.8,spd:2.4,acc:12,cr:.22,wide:1.2,split:.12,fwd:e<0?"L":"R",lean:[-.25+.35*U*-e,0,.15*ut(y*5)],look:[-e*.9,-.8,4.8],fc:Math.floor(y*2+e)%2?"shout":"sly",...ne(D=>V<=0?{p:[D*.26,-.55,-.05],d:[0,-.6,.8],n:[-D,0,0],c:.2,k:18}:this.grip(-e,D,V*.9+.1)),tilt:.08*Xn(y*.6)}}):n(E,(y,P,L)=>({to:[p,-.55],face:y<c+5.4?0:v*.35,look:y<c+5.4?[0,-5,6]:S("W"),fc:y<c+5.4?"laugh":y<c+7?"shock":"smile",cr:.05+.12*N(c+5.4,c+6,y),...ne(U=>this.over(L,U))}));this.cue(c+3.7,"whoosh",.45),this.cue(c+3.8,"rvs-gold",.4),m&&e<0&&this.cue(c+4.8,"ck-strain",.5,{d:2.6,fo:.2}),(e<0||!m)&&(this.cue(E-.05,"whoosh",.6),this.cue(E+.02,"gold",.35));let R=E+1.05,C=E+1.5,w=[(y,P)=>{let L=N(R-.1,R+.05,y);return{face:v,v:[e*(y<R-.12?m?3.4:3.2:y<R+.2?-.15:.5),0],acc:16,tempo:.6,...ne(U=>ps(P,U)),lean:[xt(-.42,.3*ut((y-R)*13),L)-.7*N(C-.18,C,y),.12*ut(P*11),0],cr:.12,fc:"shock",look:y<R?[0,-.4,4.4]:[e*6.2,-4.5,1.6],high:1.5}}];this.cue(C,"ck-fly",.45),this.cue(C+.42,"bang",.4),this.cue(C+.44,"rvf-drop2",.7),this.dz.push([t,C+.9,2.2]);function S(y){return l.P[y].a.w.head}return[...d,_,x,b,n(C,w[0]),$e.tumble(e,c+12.2+(e>0?.3:0)),$e.jump([e*4.1,-2.6,ze],{face:-e*.6,h:.3}),...r(f,{dx:e*.1,hang:.35,k:.9,spd:2.5}),a]}calm(t,e,n){let s=this.T.K,r=this,a=()=>this.P.W.a,o=this.mode==="sides",c=!this.vip.A&&this.k.A?"A":"C",l=c==="A"?-1:1,u=s+7.9;return this.cue(s+9.4,"gold",.5),[t(s+4.3,(f,h)=>{let m=N(2.7,3.2,h)*(o?1-N(3.7,4,h):1-N(3.85,4.25,h));return{to:o?h>3.75?[0,-.12]:[-.12,-.8]:[0,-.45],spd:2,face:0,lean:[.55*m,0,0],nod:.15*m,fc:"smile",R:h<2.2?uc(f,-1):null,L:m>.05?{p:[-.1,-.42,-.18],d:[-1,-.1,0],n:[0,1,0],c:.15}:null}}),t(u-.55,(f,h)=>o?{to:[0,-.28],face:0,look:[ut(h*2.3)>0?-1.6:1.6,-1.4,4.6],...Je.armsfolded.g(f),fc:h<.6?"shock":"smile",nod:.04}:{to:[0,-.45],face:l*-0+l*.55,look:r.P[c].a.w.head,fc:h<.6?"shock":"smile",...h<1.3?Je.armsfolded.g(f):{L:ce.hip(1),R:ce.hip(-1)},tilt:.1}),t(u+.02,(f,h,m)=>({to:[0,-.4],face:o?0:l*.75,look:r.cr.p,fc:"smile",...ne(g=>({w:1,k:60,b:.1+.9*N(.2,.5,h),p:[r.cr.p[0]+g*.38*Math.cos(m.yaw),r.cr.p[1]+g*.38*ut(m.yaw),r.cr.p[2]],d:[0,-.3,.9],n:[-g,0,0],c:.6}))})),t(s+9.5,(f,h,m)=>({to:[0,-.45],face:0,fc:"smile",look:null,...ne(g=>this.over(m,g))})),t(s+11.4,f=>({to:[0,-.45],face:0,fc:"smile",...ne(h=>({p:[h*(.06+.12*Math.abs(ut(f*10))),-.55,.05],d:[0,-.6,.8],n:[-h,0,0],c:.05,k:30}))})),t(this.T.KE-2.4,f=>({to:[0,-.45],face:0,fc:"smile",look:f<s+14?[ut(f*1.3)>0?-5.5:5.5,-1,3.5]:null,L:ce.hip(1),R:ce.hip(-1)})),e]}crownAt(t){let e=this.T,n=this.vip,s=this.P.W;if(!s||t<e.CR-1.05)return null;let r=s.a,a=e.K,o=this.mode,c=(b,R=0)=>ci(r,.02+Math.abs(b)*.03,b,R),l=c(-.03);if(t<e.CR+.9){let b=t-(e.CR-1.05),R=ve(b/1.05),C=l.p,w=t-e.CR;return w<0?{p:[C[0],C[1],xt(C[2]+4.4,C[2],R*R*(3-2*R)*.35+.65*R*R)],q:li(0,.12*ut(b*3)*(1-R),b*1.5*(1-R))}:{p:[C[0],C[1],C[2]+.1*Math.exp(-w*6)*Math.abs(ut(w*16))],q:l.q}}if(t<a+.05||o==="solo")return l;let u=(b=1)=>c(-.24*b,.05*b);if(o==="kind"){let b=N(a+1.6,a+3.6,t);return Ge(c(-.16,.03),l,b)}let f=this.TT,h=b=>ci(this.P[b].a,.02+.02*Math.abs(ut(t*8)),-.1+.05*ut(t*7)),m=b=>{let R=this.P[b].a,C=R.w.chest,w=R.rig.k;return{p:[C[0]+.74*w*ut(R.yaw),C[1]-.74*w*Math.cos(R.yaw),C[2]+.2*w+.03*ut(t*8)],q:li(0,.1*ut(t*7),R.yaw)}},g=(b,R,C,w=.5)=>{let S=Ge(b,R,C);return S.p=[S.p[0],S.p[1]-.25*ut(Math.PI*C),S.p[2]+w*ut(Math.PI*C)],S};if(n.W){let b=!n.A&&this.k.A?"A":"C",R=o==="sides",C=a+3.75,w=a+7.9,S={p:[(b==="A"?-.62:.62)*(1-N(a+4.7,a+5.1,t))+.2*ut((t-a-4.4)*5.2)*N(a+4.5,a+5,t),-1.12+.03*Xn(t),4.25+.08*ut(t*4.3)],q:li(.1*ut(t*6),.25*ut((t-a-4.4)*5.2),.3*ut(t*3.7))},y=g(l,h(b),N(C-.02,C+.5,t),.7);if(y=g(y,m(b),N(w-1.35,w-.85,t),.25),R){let L=N(a+4.35,a+4.75,t);y=Ge(y,S,L),y.p=[y.p[0],y.p[1]-.32*ut(Math.PI*L),y.p[2]]}let P=t-w;return P>0&&(y=g(Ge(y,m("W"),N(0,.45,P)),l,N(1,1.5,P),.5)),y}let v=g(l,h("A"),N(f.lift-.12,f.lift+.46,t),.45),p=this.tugOf(t),d=this.strain(t),M={p:[-1.57-.5*(t<f.on?.45:p),-.42+.03*Xn(t)*d,4.12+.12*ut(t*4.3)*d+.015*Xn(t*1.3)*d],q:li(.16*ut(t*6.1)*d,.28*p+.05*Xn(t)*d,.35*ut(t*3.7)*d)};if(v=Ge(v,M,N(f.see+.05,f.on,t)),t<f.slip)return v;let _=t-f.slip,x={p:[r.pos.x[0]-.62,r.pos.x[1],Ke.p1+1.75],q:li(0,-.4,0)},E=m("W");if(v=Ge(Ge(v,x,N(0,.35,_)),E,N(.55,1.25,_)),!this.k.C)return v=g(v,u(),N(1.4,1.92,_),.5),t>e.KE-2.4&&this.rest.length?Ge(v,c(-.24-.12*Math.exp(-(t-e.KE+2.4)*3)*Math.cos((t-e.KE+2.4)*14),.05),1):v;if(v=g(v,h("C"),N(f.pluck-.02,f.pluck+.52,t),.45),n.C){let b=this.P.C.a,R={p:[b.p.h[0]+.86,b.p.h[1]-.42,b.p.h[2]+.72+.03*ut(t*3)],q:li(0,.15,0)};v=Ge(v,R,N(f.pluck+1,f.pluck+1.6,t));let C=h("W");C.p[2]+=.3,v=Ge(Ge(v,C,N(a+17.9,a+18.45,t)),u(.7),N(a+18.5,a+18.8,t))}else{let b=this.cloud,R=t-f.boom,C=Math.abs(ut(R*5.1)),w={p:[b.x+.5*ut(R*3.4),b.y,b.z+1.6+1*C],q:li(.4*ut(R*7),.6*ut(R*8),R*5)},S={p:[b.x+.1,b.y,b.z+4.4],q:li(0,0,R*5)};if(R>0){v=Ge(v,w,N(0,.25,R));let y=t-f.pop+.15;y>0&&(v=Ge(v,S,1-Math.pow(1-ve(y/.45),2)));let P=f.back-t;if(P<.5){let L=ve(1-P/.5);v=Ge(v,u(1.15),L*L)}}}if(t>f.back){let b=t-e.KE+2.38;this.rest.length&&b>0&&(v=Ge(v,c(-.27-.16*Math.exp(-b*3)*Math.cos(b*14),.06),1))}return v}room(t,e){let n=this.P[t].a;if(e.hip||!n.w||this.hid(this.t,t))return;let s=0,r=0;for(let f in this.P){let h=this.P[f].a;if(f===t||!h.w||this.hid(this.t,f))continue;let m=0;for(let[d,M,_]of K0){let x=n.w[d],E=h.w[M],b=(n.rig.k+h.rig.k)/2,R=1-Math.hypot(x[0]-E[0],x[1]-E[1],(x[2]-E[2])*.8)/(_*b*(t[0]==="R"?1.2:1));R>m&&(m=R)}if(!m)continue;let g=n.w.chest[0]-h.w.chest[0],v=n.w.chest[1]-h.w.chest[1],p=Math.hypot(g,v)||1;s+=g/p*m,r+=v/p*m}let a=t[0]==="R"?24:9,o=n.pos.x[0],c=n.pos.x[1],l=Wr(o,c),u=(f,h)=>l>ze+.1&&Wr(o+f,c+h)<l-.2;s&&u(Math.sign(s)*.24,0)&&(s=0),r&&u(0,Math.sign(r)*.24)&&(r=0),(s||r)&&(e.push=[s*a,r*a])}hid(t,e){let n=this.TT;return!!n&&e[0]!=="R"&&this.mode==="scrap"&&this.nF()&&t>n.boom+.08&&t<n.pop+.15}off(t){if(!t||this.hid(this.t,"W"))return t;let e=new H(...t.p);for(let n=0;n<3;n++)for(let s in this.P){let r=this.P[s].a;if(!r.hc)continue;let a=r.rig.k,o=r.hq,c=e.clone().sub(r.hc).applyQuaternion(o.clone().invert()).divideScalar(a),l=r.rig.top-.6,u=Math.pow(Math.pow(Math.hypot(c.x/.9,c.y/(c.y<0?1.1:.98)),4)+Math.pow(c.z/(c.z>0?l:.92),4),.25);u<1&&u>.01&&(c.divideScalar(u),e.copy(c.multiplyScalar(a).applyQuaternion(o).add(r.hc)))}return{p:e.toArray(),q:t.q}}clear(t){let e=performance.now(),n=3,s=Object.keys(this.P),r=this.cz||(this.cz={s:0,r:0,i:0,j:0});for(;;){if(r.s===0){let a=s[r.i];if(!a){r.s=1,r.i=r.j=0;continue}let o=this.P[a];if(o.hs||=[],r.j*n>=o.n){r.i++,r.j=0;continue}let c=o.a.rig.solve(Gr(o.F,r.j*n*Oe,o.F,r.j*n*Oe,0));o.hs.push({c:Q0(c),q:c.q.head.clone().invert(),h:c.o.chest.clone(),g:(J0[o.k]||[]).map(([l,u,f])=>new H(l,u,f).multiplyScalar(o.a.rig.k).applyQuaternion(c.q.chest).add(c.o.chest))}),r.j++}else if(r.s===1){let a=Math.ceil((this.t-this.t0)/Se/n);if(r.j<a){this.faces(s,r.j++,n);continue}for(let o of s)this.P[o].hx&&(this.P[o].hx=dh(this.P[o].hx,2,r.r<5?uh:fh));if(r.j=0,++r.r<7)continue;for(let o of s){let c=this.P[o];if(c.hx){c.hs.forEach((l,u)=>{let f=c.hx[u]||c.hx[c.hx.length-1];l.c.x+=f[0],l.c.y+=f[1],l.h.x+=f[0],l.h.y+=f[1]});for(let l=0;l<c.n;l++){let u=ph(c.hx,l,n);c.F[l*Oe]+=u[0],c.F[l*Oe+1]+=u[1]}}}this.crown.forEach((o,c)=>{if(o)for(let l of s){let u=this.P[l],f=c-u.f0;if(!u.hx||f<0||f>=u.n)continue;let h=u.hs[Math.min(u.hs.length-1,Math.round(f/n))],m=ph(u.hx,f,n),g=new H(0,.14,.42).multiplyScalar(u.a.rig.k).applyQuaternion(h.q.clone().invert()).add(h.c),v=1-N(.45,1,Math.hypot(o[0]+m[0]-g.x,o[1]+m[1]-g.y,o[2]-g.z));v>0&&(o[0]+=m[0]*v,o[1]+=m[1]*v)}}),r.s=2,r.i=r.j=r.r=0}else if(r.s===2){let a=s[r.i];if(!a){r.i=r.j=0,r.s=3;continue}let o=this.P[a],c=Math.ceil(o.n/n);if(o.of||=[...Array(c)].map(()=>new Float32Array(12)),o.un||=new Uint8Array(c).fill(1),r.j>=c){r.i++,r.j=0;continue}o.un[r.j]&&(o.un[r.j]=this.arms(a,o,r.j,n)?2:0),r.j++}else if(r.s===3){for(let a of s){let o=this.P[a];o.of=dh(o.of,12,r.r<3?uh:fh);let c=o.un;o.un=c.map((l,u)=>{for(let f=-3;f<=3;f++)if(c[u+f]===2)return 1;return 0})}r.r++,r.s=r.r<6?2:4}else{for(let a of s){let o=this.P[a],c=o.F,l=o.of;for(let u=0;u<o.n;u++){let f=Math.min(l.length-1,Math.floor(u/n)),h=l[Math.min(l.length-1,f+1)],m=l[f],g=(u-f*n)/n;for(let v=0;v<2;v++)for(let p=0;p<6;p++)c[u*Oe+20+v*15+p]+=xt(m[v*6+p],h[v*6+p],g)}}for(let a of this.balls)if(a.f&&this.P[a.by]){let o=this.P[a.by],c=ve(Math.round((a.t-this.t0)/Se)-o.f0,0,o.n-1);a.f=o.a.rig.solve(Gr(o.F,c*Oe,o.F,c*Oe,0)).o.haR.toArray()}for(let a of s)delete this.P[a].hs,delete this.P[a].of,delete this.P[a].un,delete this.P[a].hx;return!0}if(performance.now()-e>t)return!1}}faces(t,e,n){let s=e*n,r=this.t0+s*Se,a=[];for(let o of t){let c=this.P[o],l=Math.round((s-c.f0)/n),u=c.hs[l];s<c.f0||!u||this.hid(r,o)||(c.hx||=c.hs.map(()=>new Float32Array(2)),a.push({q:c,h:u,o:c.hx[l],k:c.a.rig.k,w:o}))}for(let o of a)for(let c of a){if(o===c)continue;let l=o.h.c.x+o.o[0],u=o.h.c.y+o.o[1],f=c.h.c.x+c.o[0],h=c.h.c.y+c.o[1],m=l-f,g=u-h,v=0,p=Math.hypot(m,g);if(p>1.7||Math.abs(o.h.c.z-c.h.c.z)>2.2)continue;let d=o.h.q.clone().invert();for(let R of Z0){let C=new H(...R).multiplyScalar(o.k).applyQuaternion(d);C.x+=m,C.y+=g,C.z+=o.h.c.z-c.h.c.z,C.applyQuaternion(c.h.q).divideScalar(c.k);let w=Math.hypot(C.x/.57,C.y/.68,C.z/.8);w<1&&(v=Math.max(v,(1/Math.max(w,.35)-1)*C.length()*c.k))}let M=1-Math.hypot(l-c.h.h.x-c.o[0],u-c.h.h.y-c.o[1],(o.h.c.z-c.h.h.z)*.85)/(.96*(o.k+c.k)/2),_=m,x=g,E=p;M>0&&M*.96>v&&(v=M*.96,_=l-c.h.h.x-c.o[0],x=u-c.h.h.y-c.o[1],E=Math.hypot(_,x));for(let R of c.h.g){let C=R.x+c.o[0],w=R.y+c.o[1],S=$0[c.q.k]*(o.k+c.k)/2,y=S-Math.hypot(l-C,u-w,(o.h.c.z-R.z)*.8);y>v&&(v=y,_=l-C,x=u-w,E=Math.hypot(_,x))}if(!v)continue;v=Math.min(v,.3)*.55/(E||1);let b=(R,C,w)=>{R[0]+=C,R[1]+=w;let S=Math.hypot(...R);S>.42&&(R[0]*=.42/S,R[1]*=.42/S)};b(o.o,_*v,x*v),b(c.o,-_*v,-x*v)}}arms(t,e,n,s){let r=n*s,a=e.f0+r,o=this.t0+a*Se;if(this.hid(o,t))return;let c=e.a.rig,l=e.hs[n],u=[];for(let v in this.P){let p=this.P[v],d=p.hs[Math.round((a-p.f0)/s)];a<p.f0||!d||this.hid(o,v)||(v===t||d.c.distanceTo(l.h)<2.5)&&u.push([d,p.a.rig.k])}let f=e.of[n],h=Gr(e.F,r*Oe,e.F,r*Oe,0),m={L:[h.L.p.slice(),h.L.e.slice()],R:[h.R.p.slice(),h.R.e.slice()]};["L","R"].forEach((v,p)=>{for(let d=0;d<3;d++)h[v].p[d]+=f[p*6+d],h[v].e[d]+=f[p*6+3+d]});let g=0;for(let v=0;v<7;v++){c.solve(h);let p=0,d=c.o,M=c.k,_=c.q.chest.clone().invert();for(let x of["L","R"]){let E=d["ua"+x],b=d["fa"+x],R=d["ha"+x],C=d["f2"+x],w=new H,S=new H,y=0,P=0;for(let[U,V,D,W]of[[E,b,.55,0],[E,b,.8,0],[E,b,1,0],[b,R,.25,1],[b,R,.5,1],[b,R,.75,1],[b,R,1,1],[R,C,.5,2],[R,C,1.15,2]]){let k=U.clone().lerp(V,D);for(let[j,nt]of u){let gt=((W===2?.1:.16)+(this.mg||0))*M/nt,wt=k.clone().sub(j.c).applyQuaternion(j.q).divideScalar(nt),lt=.5+gt,X=.6+gt,K=.74+gt,ct=Math.hypot(wt.x/lt,wt.y/X,wt.z/K);if(ct>=1)continue;p=1;let et=new H(wt.x/lt/lt,wt.y/X/X,wt.z/K/K).normalize(),Tt=(1/Math.max(ct,.2)-1)*wt.length();et.multiplyScalar(Math.min(Tt,.5)*nt).applyQuaternion(j.q.clone().invert());let Pt=W===0?D:W===1?1-D:0,At=W===0?0:W===1?D:1;At&&(w.addScaledVector(et,At),y+=At),Pt&&(S.addScaledVector(et,Pt),P+=Pt)}}if(y&&w.multiplyScalar(1/y),P&&S.multiplyScalar(1/P),!y&&!P)continue;let L=h[x];if(P){let U=R.clone().sub(E).normalize(),V=E.clone().add(R).multiplyScalar(.5),D=b.clone().addScaledVector(S,1.3).sub(V);if(D.addScaledVector(U,-D.dot(U)),D.lengthSq()>1e-4){D.normalize().applyQuaternion(_);let W=Math.hypot(...L.e)||1;L.e=[D.x*W,D.y*W,D.z*W]}w.addScaledVector(S,.35)}L.p=[L.p[0]+w.x,L.p[1]+w.y,L.p[2]+w.z]}if(!p)break;g=1}return["L","R"].forEach((v,p)=>{for(let d=0;d<3;d++)f[p*6+d]=ve(h[v].p[d]-m[v][0][d],-.7,.7),f[p*6+3+d]=h[v].e[d]-m[v][1][d]}),g}bake(t=1e9){let e=performance.now();for(;this.t<this.t1;)if(this.one(),performance.now()-e>t)return!1;return this.clear(t)?(this.done=1,!0):!1}one(){let t=this.t;this.cr||(this.cr={p:[0,-.4,5.7],q:[0,0,0,1]});for(let n in this.P){let s=this.P[n];if(t<s.on-1e-6)continue;for(;(!s.m||(s.m.d!=null?t-s.s0>=s.m.d-1e-6:s.m.end(s.a,t-s.s0,this)))&&!(s.i>=s.list.length-1&&s.m);){s.i++;let o=s.list[s.i];typeof o=="function"&&(o=o(s.a,this)),s.m=o,s.s0=t,(s.log||=[]).push(+t.toFixed(2))}let r=s.m.g(t-s.s0,s.a,this)||{};this.room(n,r);let a=s.a.step(r);s.f0??=Math.round((t-this.t0)/Se),Y0(a,s.F,s.n*Oe),this.ease(s),s.n++}let e=this.off(this.crownAt(t));e&&(this.cr=e),this.crown.push(e?[...e.p,...e.q]:null);for(let n of this.balls)n.f==null&&t>=n.t&&(n.f=this.P[n.by].a.w.haR.slice(),n.t=t,n.e=this.tgt(n)),n.f&&!n.z&&(n.e=this.tgt(n),t>=n.t+n.d&&(n.z=1));this.t+=Se}ease(t){let e=t.F,n=t.n*Oe,s=t.ez||(t.ez=[[20,.3],[35,.3],[50,.2],[56,.2]].map(([r,a])=>({i:r,l:a,m:r>=50?[0,1,2,4]:[0,1,2],d:null,u:0,r:null})));for(let r of s){let a=r.m.map(o=>e[n+r.i+o]);if(r.r){let o=a.map((c,l)=>c-r.r[l]);if(Math.hypot(...o)>r.l){let c=r.d?1-N(0,12,r.u):0;r.d=o.map((l,u)=>-l+(r.d?r.d[u]*c:0)),r.u=0}}if(r.r=a,r.d){r.u++;let o=1-N(0,12,r.u);o<=0?r.d=null:r.m.forEach((c,l)=>{e[n+r.i+c]+=r.d[l]*o})}}}at(t,e){let n=this.P[t];if(!n||e<n.on)return null;let s=Math.max(0,Math.min(n.n-1.001,(e-n.on)/Se)),r=Math.floor(s);if(n.n<2)return null;let a=Gr(n.F,r*Oe,n.F,(r+1)*Oe,s-r),o=(v,p)=>n.F[Math.max(0,Math.min(n.n-1,r+v))*Oe+p],c=9;a.ex={};for(let v=0;v<c;v++){let p=fc[o(-v,Oe-1)];a.ex[p]=(a.ex[p]||0)+1/c}n.k==="graham"&&e>this.T.KE+.6&&(a.ex={tiny:N(this.T.KE+.6,this.T.KE+1.6,e)});let l=o(13,17)-o(0,17),u=o(13,15)-o(0,15),f=e*.7+t.length*3.1+t.charCodeAt(0),h=ds(Math.floor(f))-.5,m=ds(Math.floor(f)-1)-.5,g=N(0,.06,f%1);return a.ey=[ve(l*2.6+xt(m,h,g)*.5,-1,1),ve(-u*2.2+xt(m,h,g)*.2,-1,1)],a}cw(t){let e=Math.max(0,Math.min(this.crown.length-1,Math.round((t-this.t0)/Se))),n=this.crown[e];return n?{p:n.slice(0,3),q:n.slice(3)}:null}};return bh(j0);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
