(()=>{var Sh=2;var cu=0,Vl=1,Wl=2;var Xl=2;var Ti=100,hu=101,uu=102;var du=200,pu=201,fu=202,mu=203,_o=204,xo=205,gu=206,vu=207,yu=208,_u=209,xu=210,Mu=211,bu=212,Su=213,wu=214,Tu=0,Eu=1,Au=2,Ru=3,Cu=4,Iu=5,Pu=6,Lu=7;var wh=4;var Th=300,ar=301,or=302,Mo=303,bo=304,Ta=306,So=1e3,Hr=1001,wo=1002,Sn=1003,Uu=1004;var ys=1005;var jn=1006,Na=1007;var nr=1008;var hi=1009,Eh=1010,Ah=1011,Gr=1012,ql=1013,Ri=1014,Yn=1015,rs=1016,jl=1017,Yl=1018,lr=1020,Rh=35902,Ch=1021,Ih=1022,Cn=1023,Ph=1024,Lh=1025,Vr=1026,cr=1027,Uh=1028,Zl=1029,Dh=1030,Jl=1031;var Kl=1033,Zs=33776,Js=33777,Ks=33778,$s=33779,To=35840,Eo=35841,Ao=35842,Ro=35843,Co=36196,Io=37492,Po=37496,Lo=37808,Uo=37809,Do=37810,No=37811,ko=37812,Oo=37813,Fo=37814,Bo=37815,zo=37816,Ho=37817,Go=37818,Vo=37819,Wo=37820,Xo=37821,Qs=36492,qo=36494,jo=36495,Nh=36283,Yo=36284,Zo=36285,Jo=36286;var ta=2300,Ko=2301,ka=2302,yc=2400,_c=2401,xc=2402;var tr="",en="srgb",Mr="srgb-linear",Ea="linear",vt="srgb";var Fi=7680;var Du=512,Nu=513,ku=514,Ou=515,Fu=516,Bu=517,zu=518,Hu=519,$o=35044;var Mc="300 es",hr=2e3,na=2001,ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let i=n.indexOf(t);i!==-1&&n.splice(i,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let i=0,s=n.length;i<s;i++)n[i].call(this,e);e.target=null}}},qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ea=Math.PI/180,Qo=180/Math.PI;function Zn(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(qt[255&r]+qt[r>>8&255]+qt[r>>16&255]+qt[r>>24&255]+"-"+qt[255&e]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[63&t|128]+qt[t>>8&255]+"-"+qt[t>>16&255]+qt[t>>24&255]+qt[255&n]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]).toLowerCase()}function Ft(r,e,t){return Math.max(e,Math.min(t,r))}function Gu(r,e){return(r%e+e)%e}function Oa(r,e,t){return(1-t)*r+t*e}function Rn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function yt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var pe=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},je=class r{constructor(e,t,n,i,s,a,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c)}set(e,t,n,i,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],p=n[5],m=n[8],_=i[0],f=i[3],g=i[6],v=i[1],y=i[4],x=i[7],I=i[2],A=i[5],F=i[8];return s[0]=a*_+o*v+l*I,s[3]=a*f+o*y+l*A,s[6]=a*g+o*x+l*F,s[1]=c*_+h*v+d*I,s[4]=c*f+h*y+d*A,s[7]=c*g+h*x+d*F,s[2]=u*_+p*v+m*I,s[5]=u*f+p*y+m*A,s[8]=u*g+p*x+m*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*s,p=c*s-a*l,m=t*d+n*u+i*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=d*_,e[1]=(i*c-h*n)*_,e[2]=(o*n-i*a)*_,e[3]=u*_,e[4]=(h*t-i*l)*_,e[5]=(i*s-o*t)*_,e[6]=p*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Fa.makeScale(e,t)),this}rotate(e){return this.premultiply(Fa.makeRotation(-e)),this}translate(e,t){return this.premultiply(Fa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Fa=new je;function kh(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function ia(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Vu(){let r=ia("canvas");return r.style.display="block",r}var bc={};function Or(r){r in bc||(bc[r]=!0,console.warn(r))}var rt={enabled:!0,workingColorSpace:Mr,spaces:{},convert:function(r,e,t){return this.enabled!==!1&&e!==t&&e&&t&&(this.spaces[e].transfer===vt&&(r.r=Jn(r.r),r.g=Jn(r.g),r.b=Jn(r.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(r.applyMatrix3(this.spaces[e].toXYZ),r.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===vt&&(r.r=rr(r.r),r.g=rr(r.g),r.b=rr(r.b))),r},fromWorkingColorSpace:function(r,e){return this.convert(r,this.workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===tr?Ea:this.spaces[r].transfer},getLuminanceCoefficients:function(r,e=this.workingColorSpace){return r.fromArray(this.spaces[e].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,e,t){return r.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function Jn(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function rr(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var Sc=[.64,.33,.3,.6,.15,.06],wc=[.2126,.7152,.0722],Tc=[.3127,.329],Ec=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ac=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Bi;rt.define({[Mr]:{primaries:Sc,whitePoint:Tc,transfer:Ea,toXYZ:Ec,fromXYZ:Ac,luminanceCoefficients:wc,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:Sc,whitePoint:Tc,transfer:vt,toXYZ:Ec,fromXYZ:Ac,luminanceCoefficients:wc,outputColorSpaceConfig:{drawingBufferColorSpace:en}}});var el=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Bi===void 0&&(Bi=ia("canvas")),Bi.width=e.width,Bi.height=e.height;let n=Bi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Bi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ia("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=255*Jn(s[a]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*Jn(t[n]/255)):t[n]=Jn(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Wu=0,ra=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=Zn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Ba(i[a].image)):s.push(Ba(i[a]))}else s=Ba(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Ba(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?el.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Xu=0,hn=class r extends ui{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=1001,i=1001,s=1006,a=1008,o=1023,l=1009,c=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xu++}),this.uuid=Zn(),this.name="",this.source=new ra(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Th)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case So:e.x=e.x-Math.floor(e.x);break;case Hr:e.x=e.x<0?0:1;break;case wo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case So:e.y=e.y-Math.floor(e.y);break;case Hr:e.y=e.y<0?0:1;break;case wo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null,hn.DEFAULT_MAPPING=Th,hn.DEFAULT_ANISOTROPY=1;var ct=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],m=l[9],_=l[2],f=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(m-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(m+f)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,x=(p+1)/2,I=(g+1)/2,A=(h+u)/4,F=(d+_)/4,z=(m+f)/4;return y>x&&y>I?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=A/n,s=F/n):x>I?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=A/i,s=z/i):I<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(I),n=F/s,i=z/s),this.set(n,i,s,t),this}let v=Math.sqrt((f-m)*(f-m)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(f-m)/v,this.y=(d-_)/v,this.z=(u-h)/v,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},tl=class extends ui{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new hn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ra(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kn=class extends tl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},sa=class extends hn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Hr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var nl=class extends hn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Hr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var In=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=s[a+0],p=s[a+1],m=s[a+2],_=s[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=d);if(o===1)return e[t+0]=u,e[t+1]=p,e[t+2]=m,void(e[t+3]=_);if(d!==_||l!==u||c!==p||h!==m){let f=1-o,g=l*u+c*p+h*m+d*_,v=g>=0?1:-1,y=1-g*g;if(y>Number.EPSILON){let I=Math.sqrt(y),A=Math.atan2(I,g*v);f=Math.sin(f*A)/I,o=Math.sin(o*A)/I}let x=o*v;if(l=l*f+u*x,c=c*f+p*x,h=h*f+m*x,d=d*f+_*x,f===1-o){let I=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=I,c*=I,h*=I,d*=I}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=s[a],u=s[a+1],p=s[a+2],m=s[a+3];return e[t]=o*m+h*d+l*p-c*u,e[t+1]=l*m+h*u+c*d-o*p,e[t+2]=c*m+h*p+o*u-l*d,e[t+3]=h*m-o*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(s/2),u=l(n/2),p=l(i/2),m=l(s/2);switch(a){case"XYZ":this._x=u*h*d+c*p*m,this._y=c*p*d-u*h*m,this._z=c*h*m+u*p*d,this._w=c*h*d-u*p*m;break;case"YXZ":this._x=u*h*d+c*p*m,this._y=c*p*d-u*h*m,this._z=c*h*m-u*p*d,this._w=c*h*d+u*p*m;break;case"ZXY":this._x=u*h*d-c*p*m,this._y=c*p*d+u*h*m,this._z=c*h*m+u*p*d,this._w=c*h*d-u*p*m;break;case"ZYX":this._x=u*h*d-c*p*m,this._y=c*p*d+u*h*m,this._z=c*h*m-u*p*d,this._w=c*h*d+u*p*m;break;case"YZX":this._x=u*h*d+c*p*m,this._y=c*p*d+u*h*m,this._z=c*h*m-u*p*d,this._w=c*h*d-u*p*m;break;case"XZY":this._x=u*h*d-c*p*m,this._y=c*p*d-u*h*m,this._z=c*h*m+u*p*d,this._w=c*h*d+u*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-i)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(s+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(s-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-i)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},E=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-s*i),d=2*(s*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-s*d,this.z=i+l*d+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return za.copy(this).projectOnVector(e),this.sub(za)}reflect(e){return this.sub(za.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},za=new E,Rc=new In,Pn=class{constructor(e=new E(1/0,1/0,1/0),t=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,xn):xn.fromBufferAttribute(s,a),xn.applyMatrix4(e.matrixWorld),this.expandByPoint(xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_s.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_s.copy(n.boundingBox)),_s.applyMatrix4(e.matrixWorld),this.union(_s)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xn),xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ar),xs.subVectors(this.max,Ar),zi.subVectors(e.a,Ar),Hi.subVectors(e.b,Ar),Gi.subVectors(e.c,Ar),ii.subVectors(Hi,zi),ri.subVectors(Gi,Hi),yi.subVectors(zi,Gi);let t=[0,-ii.z,ii.y,0,-ri.z,ri.y,0,-yi.z,yi.y,ii.z,0,-ii.x,ri.z,0,-ri.x,yi.z,0,-yi.x,-ii.y,ii.x,0,-ri.y,ri.x,0,-yi.y,yi.x,0];return!!Ha(t,zi,Hi,Gi,xs)&&(t=[1,0,0,0,1,0,0,0,1],!!Ha(t,zi,Hi,Gi,xs)&&(Ms.crossVectors(ii,ri),t=[Ms.x,Ms.y,Ms.z],Ha(t,zi,Hi,Gi,xs)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(xn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},zn=[new E,new E,new E,new E,new E,new E,new E,new E],xn=new E,_s=new Pn,zi=new E,Hi=new E,Gi=new E,ii=new E,ri=new E,yi=new E,Ar=new E,xs=new E,Ms=new E,_i=new E;function Ha(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){_i.fromArray(r,s);let o=i.x*Math.abs(_i.x)+i.y*Math.abs(_i.y)+i.z*Math.abs(_i.z),l=e.dot(_i),c=t.dot(_i),h=n.dot(_i);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var qu=new Pn,Rr=new E,Ga=new E,Ln=class{constructor(e=new E,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):qu.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Rr.subVectors(e,this.center);let t=Rr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(Rr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ga.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Rr.copy(e.center).add(Ga)),this.expandByPoint(Rr.copy(e.center).sub(Ga))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Hn=new E,Va=new E,bs=new E,si=new E,Wa=new E,Ss=new E,Xa=new E,ur=class{constructor(e=new E,t=new E(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hn.copy(this.origin).addScaledVector(this.direction,t),Hn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Va.copy(e).add(t).multiplyScalar(.5),bs.copy(t).sub(e).normalize(),si.copy(this.origin).sub(Va);let s=.5*e.distanceTo(t),a=-this.direction.dot(bs),o=si.dot(this.direction),l=-si.dot(bs),c=si.lengthSq(),h=Math.abs(1-a*a),d,u,p,m;if(h>0)if(d=a*l-o,u=a*o-l,m=s*h,d>=0)if(u>=-m)if(u<=m){let _=1/h;d*=_,u*=_,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+c):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Va).addScaledVector(bs,u),p}intersectSphere(e,t){Hn.subVectors(e.center,this.origin);let n=Hn.dot(this.direction),i=Hn.dot(Hn)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||s>i?null:((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>i?null:((o>n||n!=n)&&(n=o),(l<i||i!=i)&&(i=l),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,Hn)!==null}intersectTriangle(e,t,n,i,s){Wa.subVectors(t,e),Ss.subVectors(n,e),Xa.crossVectors(Wa,Ss);let a,o=this.direction.dot(Xa);if(o>0){if(i)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}si.subVectors(this.origin,e);let l=a*this.direction.dot(Ss.crossVectors(si,Ss));if(l<0)return null;let c=a*this.direction.dot(Wa.cross(si));if(c<0||l+c>o)return null;let h=-a*si.dot(Xa);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ke=class r{constructor(e,t,n,i,s,a,o,l,c,h,d,u,p,m,_,f){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c,h,d,u,p,m,_,f)}set(e,t,n,i,s,a,o,l,c,h,d,u,p,m,_,f){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=p,g[7]=m,g[11]=_,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Vi.setFromMatrixColumn(e,0).length(),s=1/Vi.setFromMatrixColumn(e,1).length(),a=1/Vi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=a*h,p=a*d,m=o*h,_=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+m*c,t[5]=u-_*c,t[9]=-o*l,t[2]=_-u*c,t[6]=m+p*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,p=l*d,m=c*h,_=c*d;t[0]=u+_*o,t[4]=m*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-m,t[6]=_+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,p=l*d,m=c*h,_=c*d;t[0]=u-_*o,t[4]=-a*d,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*h,t[9]=_-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,p=a*d,m=o*h,_=o*d;t[0]=l*h,t[4]=m*c-p,t[8]=u*c+_,t[1]=l*d,t[5]=_*c+u,t[9]=p*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*c,m=o*l,_=o*c;t[0]=l*h,t[4]=_-u*d,t[8]=m*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*d+m,t[10]=u-_*d}else if(e.order==="XZY"){let u=a*l,p=a*c,m=o*l,_=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+_,t[5]=a*h,t[9]=p*d-m,t[2]=m*d-p,t[6]=o*h,t[10]=_*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ju,e,Yu)}lookAt(e,t,n){let i=this.elements;return ln.subVectors(e,t),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),ai.crossVectors(n,ln),ai.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),ai.crossVectors(n,ln)),ai.normalize(),ws.crossVectors(ln,ai),i[0]=ai.x,i[4]=ws.x,i[8]=ln.x,i[1]=ai.y,i[5]=ws.y,i[9]=ln.y,i[2]=ai.z,i[6]=ws.z,i[10]=ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],p=n[13],m=n[2],_=n[6],f=n[10],g=n[14],v=n[3],y=n[7],x=n[11],I=n[15],A=i[0],F=i[4],z=i[8],P=i[12],X=i[1],H=i[5],Y=i[9],U=i[13],G=i[2],N=i[6],Z=i[10],j=i[14],W=i[3],le=i[7],fe=i[11],$=i[15];return s[0]=a*A+o*X+l*G+c*W,s[4]=a*F+o*H+l*N+c*le,s[8]=a*z+o*Y+l*Z+c*fe,s[12]=a*P+o*U+l*j+c*$,s[1]=h*A+d*X+u*G+p*W,s[5]=h*F+d*H+u*N+p*le,s[9]=h*z+d*Y+u*Z+p*fe,s[13]=h*P+d*U+u*j+p*$,s[2]=m*A+_*X+f*G+g*W,s[6]=m*F+_*H+f*N+g*le,s[10]=m*z+_*Y+f*Z+g*fe,s[14]=m*P+_*U+f*j+g*$,s[3]=v*A+y*X+x*G+I*W,s[7]=v*F+y*H+x*N+I*le,s[11]=v*z+y*Y+x*Z+I*fe,s[15]=v*P+y*U+x*j+I*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14];return e[3]*(+s*l*d-i*c*d-s*o*u+n*c*u+i*o*p-n*l*p)+e[7]*(+t*l*p-t*c*u+s*a*u-i*a*p+i*c*h-s*l*h)+e[11]*(+t*c*d-t*o*p-s*a*d+n*a*p+s*o*h-n*c*h)+e[15]*(-i*o*h-t*l*d+t*o*u+i*a*d-n*a*u+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],m=e[12],_=e[13],f=e[14],g=e[15],v=d*f*c-_*u*c+_*l*p-o*f*p-d*l*g+o*u*g,y=m*u*c-h*f*c-m*l*p+a*f*p+h*l*g-a*u*g,x=h*_*c-m*d*c+m*o*p-a*_*p-h*o*g+a*d*g,I=m*d*l-h*_*l-m*o*u+a*_*u+h*o*f-a*d*f,A=t*v+n*y+i*x+s*I;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/A;return e[0]=v*F,e[1]=(_*u*s-d*f*s-_*i*p+n*f*p+d*i*g-n*u*g)*F,e[2]=(o*f*s-_*l*s+_*i*c-n*f*c-o*i*g+n*l*g)*F,e[3]=(d*l*s-o*u*s-d*i*c+n*u*c+o*i*p-n*l*p)*F,e[4]=y*F,e[5]=(h*f*s-m*u*s+m*i*p-t*f*p-h*i*g+t*u*g)*F,e[6]=(m*l*s-a*f*s-m*i*c+t*f*c+a*i*g-t*l*g)*F,e[7]=(a*u*s-h*l*s+h*i*c-t*u*c-a*i*p+t*l*p)*F,e[8]=x*F,e[9]=(m*d*s-h*_*s-m*n*p+t*_*p+h*n*g-t*d*g)*F,e[10]=(a*_*s-m*o*s+m*n*c-t*_*c-a*n*g+t*o*g)*F,e[11]=(h*o*s-a*d*s-h*n*c+t*d*c+a*n*p-t*o*p)*F,e[12]=I*F,e[13]=(h*_*i-m*d*i+m*n*u-t*_*u-h*n*f+t*d*f)*F,e[14]=(m*o*i-a*_*i-m*n*l+t*_*l+a*n*f-t*o*f)*F,e[15]=(a*d*i-h*o*i+h*n*l-t*d*l-a*n*u+t*o*u)*F,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,d=o+o,u=s*c,p=s*h,m=s*d,_=a*h,f=a*d,g=o*d,v=l*c,y=l*h,x=l*d,I=n.x,A=n.y,F=n.z;return i[0]=(1-(_+g))*I,i[1]=(p+x)*I,i[2]=(m-y)*I,i[3]=0,i[4]=(p-x)*A,i[5]=(1-(u+g))*A,i[6]=(f+v)*A,i[7]=0,i[8]=(m+y)*F,i[9]=(f-v)*F,i[10]=(1-(u+_))*F,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=Vi.set(i[0],i[1],i[2]).length(),a=Vi.set(i[4],i[5],i[6]).length(),o=Vi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Mn.copy(this);let l=1/s,c=1/a,h=1/o;return Mn.elements[0]*=l,Mn.elements[1]*=l,Mn.elements[2]*=l,Mn.elements[4]*=c,Mn.elements[5]*=c,Mn.elements[6]*=c,Mn.elements[8]*=h,Mn.elements[9]*=h,Mn.elements[10]*=h,t.setFromRotationMatrix(Mn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=2e3){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i),p,m;if(o===hr)p=-(a+s)/(a-s),m=-2*a*s/(a-s);else{if(o!==na)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-a/(a-s),m=-a*s/(a-s)}return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=2e3){let l=this.elements,c=1/(t-e),h=1/(n-i),d=1/(a-s),u=(t+e)*c,p=(n+i)*h,m,_;if(o===hr)m=(a+s)*d,_=-2*d;else{if(o!==na)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);m=s*d,_=-1*d}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Vi=new E,Mn=new Ke,ju=new E(0,0,0),Yu=new E(1,1,1),ai=new E,ws=new E,ln=new E,Cc=new Ke,Ic=new In,Un=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(Ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ft(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ft(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Cc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ic.setFromEuler(this),this.setFromQuaternion(Ic,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Un.DEFAULT_ORDER="XYZ";var aa=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},Zu=0,Pc=new E,Wi=new In,Gn=new Ke,Ts=new E,Cr=new E,Ju=new E,Ku=new In,Lc=new E(1,0,0),Uc=new E(0,1,0),Dc=new E(0,0,1),Nc={type:"added"},$u={type:"removed"},Xi={type:"childadded",child:null},qa={type:"childremoved",child:null},Zt=class r extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=Zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new E,t=new Un,n=new In,i=new E(1,1,1);t._onChange((function(){n.setFromEuler(t,!1)})),n._onChange((function(){t.setFromQuaternion(n,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ke},normalMatrix:{value:new je}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new aa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wi.setFromAxisAngle(e,t),this.quaternion.multiply(Wi),this}rotateOnWorldAxis(e,t){return Wi.setFromAxisAngle(e,t),this.quaternion.premultiply(Wi),this}rotateX(e){return this.rotateOnAxis(Lc,e)}rotateY(e){return this.rotateOnAxis(Uc,e)}rotateZ(e){return this.rotateOnAxis(Dc,e)}translateOnAxis(e,t){return Pc.copy(e).applyQuaternion(this.quaternion),this.position.add(Pc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lc,e)}translateY(e){return this.translateOnAxis(Uc,e)}translateZ(e){return this.translateOnAxis(Dc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ts.copy(e):Ts.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gn.lookAt(Cr,Ts,this.up):Gn.lookAt(Ts,Cr,this.up),this.quaternion.setFromRotationMatrix(Gn),i&&(Gn.extractRotation(i.matrixWorld),Wi.setFromRotationMatrix(Gn),this.quaternion.premultiply(Wi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nc),Xi.child=e,this.dispatchEvent(Xi),Xi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($u),qa.child=e,this.dispatchEvent(qa),qa.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nc),Xi.child=e,this.dispatchEvent(Xi),Xi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,e,Ju),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,Ku,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Zt.DEFAULT_UP=new E(0,1,0),Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bn=new E,Vn=new E,ja=new E,Wn=new E,qi=new E,ji=new E,kc=new E,Ya=new E,Za=new E,Ja=new E,Ka=new ct,$a=new ct,Qa=new ct,qn=class r{constructor(e=new E,t=new E,n=new E){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),bn.subVectors(e,t),i.cross(bn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){bn.subVectors(i,t),Vn.subVectors(n,t),ja.subVectors(e,t);let a=bn.dot(bn),o=bn.dot(Vn),l=bn.dot(ja),c=Vn.dot(Vn),h=Vn.dot(ja),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let u=1/d,p=(c*l-o*h)*u,m=(a*h-o*l)*u;return s.set(1-p-m,m,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Wn)!==null&&Wn.x>=0&&Wn.y>=0&&Wn.x+Wn.y<=1}static getInterpolation(e,t,n,i,s,a,o,l){return this.getBarycoord(e,t,n,i,Wn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Wn.x),l.addScaledVector(a,Wn.y),l.addScaledVector(o,Wn.z),l)}static getInterpolatedAttribute(e,t,n,i,s,a){return Ka.setScalar(0),$a.setScalar(0),Qa.setScalar(0),Ka.fromBufferAttribute(e,t),$a.fromBufferAttribute(e,n),Qa.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Ka,s.x),a.addScaledVector($a,s.y),a.addScaledVector(Qa,s.z),a}static isFrontFacing(e,t,n,i){return bn.subVectors(n,t),Vn.subVectors(e,t),bn.cross(Vn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bn.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),.5*bn.cross(Vn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;qi.subVectors(i,n),ji.subVectors(s,n),Ya.subVectors(e,n);let l=qi.dot(Ya),c=ji.dot(Ya);if(l<=0&&c<=0)return t.copy(n);Za.subVectors(e,i);let h=qi.dot(Za),d=ji.dot(Za);if(h>=0&&d<=h)return t.copy(i);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(qi,a);Ja.subVectors(e,s);let p=qi.dot(Ja),m=ji.dot(Ja);if(m>=0&&p<=m)return t.copy(s);let _=p*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(ji,o);let f=h*m-p*d;if(f<=0&&d-h>=0&&p-m>=0)return kc.subVectors(s,i),o=(d-h)/(d-h+(p-m)),t.copy(i).addScaledVector(kc,o);let g=1/(f+_+u);return a=_*g,o=u*g,t.copy(n).addScaledVector(qi,a).addScaledVector(ji,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Oh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},Es={h:0,s:0,l:0};function eo(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var We=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=en){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,rt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=rt.workingColorSpace){if(e=Gu(e,1),t=Ft(t,0,1),n=Ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=eo(a,s,e+1/3),this.g=eo(a,s,e),this.b=eo(a,s,e-1/3)}return rt.toWorkingColorSpace(this,i),this}setStyle(e,t=en){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=en){let n=Oh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Jn(e.r),this.g=Jn(e.g),this.b=Jn(e.b),this}copyLinearToSRGB(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=en){return rt.fromWorkingColorSpace(jt.copy(this),e),65536*Math.round(Ft(255*jt.r,0,255))+256*Math.round(Ft(255*jt.g,0,255))+Math.round(Ft(255*jt.b,0,255))}getHexString(e=en){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.fromWorkingColorSpace(jt.copy(this),t);let n=jt.r,i=jt.g,s=jt.b,a=Math.max(n,i,s),o=Math.min(n,i,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=rt.workingColorSpace){return rt.fromWorkingColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=en){rt.fromWorkingColorSpace(jt.copy(this),e);let t=jt.r,n=jt.g,i=jt.b;return e!==en?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(oi),this.setHSL(oi.h+e,oi.s+t,oi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(oi),e.getHSL(Es);let n=Oa(oi.h,Es.h,t),i=Oa(oi.s,Es.s,t),s=Oa(oi.l,Es.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jt=new We;We.NAMES=Oh;var Qu=0,di=class extends ui{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=Zn(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_o,this.blendDst=xo,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fi,this.stencilZFail=Fi,this.stencilZPass=Fi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function i(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==_o&&(n.blendSrc=this.blendSrc),this.blendDst!==xo&&(n.blendDst=this.blendDst),this.blendEquation!==Ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Fi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Fi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},$n=class extends di{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},af=ed();function ed(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,i[l]=24,i[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,i[l]=-c-1,i[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,i[l]=13,i[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,i[l]=24,i[256|l]=24):(n[l]=31744,n[256|l]=64512,i[l]=13,i[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}var Ut=new E,As=new pe,un=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=$o,this.updateRanges=[],this.gpuType=Yn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)As.fromBufferAttribute(this,t),As.applyMatrix3(e),this.setXY(t,As.x,As.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Rn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=yt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Rn(t,this.array)),t}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Rn(t,this.array)),t}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Rn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Rn(t,this.array)),t}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),i=yt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),i=yt(i,this.array),s=yt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==$o&&(e.usage=this.usage),e}};var oa=class extends un{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var la=class extends un{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Xe=class extends un{constructor(e,t,n){super(new Float32Array(e),t,n)}},td=0,fn=new Ke,to=new Zt,Yi=new E,cn=new Pn,Ir=new Pn,Ot=new E,It=class r extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=Zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kh(e)?la:oa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new je().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return fn.makeRotationFromQuaternion(e),this.applyMatrix4(fn),this}rotateX(e){return fn.makeRotationX(e),this.applyMatrix4(fn),this}rotateY(e){return fn.makeRotationY(e),this.applyMatrix4(fn),this}rotateZ(e){return fn.makeRotationZ(e),this.applyMatrix4(fn),this}translate(e,t,n){return fn.makeTranslation(e,t,n),this.applyMatrix4(fn),this}scale(e,t,n){return fn.makeScale(e,t,n),this.applyMatrix4(fn),this}lookAt(e){return to.lookAt(e),to.updateMatrix(),this.applyMatrix4(to.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yi).negate(),this.translate(Yi.x,Yi.y,Yi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Xe(n,3))}else{for(let n=0,i=t.count;n<i;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];cn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ot.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(Ot),Ot.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Ot)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new E,1/0);if(e){let n=this.boundingSphere.center;if(cn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Ir.setFromBufferAttribute(o),this.morphTargetsRelative?(Ot.addVectors(cn.min,Ir.min),cn.expandByPoint(Ot),Ot.addVectors(cn.max,Ir.max),cn.expandByPoint(Ot)):(cn.expandByPoint(Ir.min),cn.expandByPoint(Ir.max))}cn.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)Ot.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Ot));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ot.fromBufferAttribute(o,c),l&&(Yi.fromBufferAttribute(e,c),Ot.add(Yi)),i=Math.max(i,n.distanceToSquared(Ot))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new un(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let z=0;z<n.count;z++)o[z]=new E,l[z]=new E;let c=new E,h=new E,d=new E,u=new pe,p=new pe,m=new pe,_=new E,f=new E;function g(z,P,X){c.fromBufferAttribute(n,z),h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,X),u.fromBufferAttribute(s,z),p.fromBufferAttribute(s,P),m.fromBufferAttribute(s,X),h.sub(c),d.sub(c),p.sub(u),m.sub(u);let H=1/(p.x*m.y-m.x*p.y);isFinite(H)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(H),f.copy(d).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(H),o[z].add(_),o[P].add(_),o[X].add(_),l[z].add(f),l[P].add(f),l[X].add(f))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let z=0,P=v.length;z<P;++z){let X=v[z],H=X.start;for(let Y=H,U=H+X.count;Y<U;Y+=3)g(e.getX(Y+0),e.getX(Y+1),e.getX(Y+2))}let y=new E,x=new E,I=new E,A=new E;function F(z){I.fromBufferAttribute(i,z),A.copy(I);let P=o[z];y.copy(P),y.sub(I.multiplyScalar(I.dot(P))).normalize(),x.crossVectors(A,P);let X=x.dot(l[z])<0?-1:1;a.setXYZW(z,y.x,y.y,y.z,X)}for(let z=0,P=v.length;z<P;++z){let X=v[z],H=X.start;for(let Y=H,U=H+X.count;Y<U;Y+=3)F(e.getX(Y+0)),F(e.getX(Y+1)),F(e.getX(Y+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new un(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let i=new E,s=new E,a=new E,o=new E,l=new E,c=new E,h=new E,d=new E;if(e)for(let u=0,p=e.count;u<p;u+=3){let m=e.getX(u+0),_=e.getX(u+1),f=e.getX(u+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,f),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,f),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)i.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ot.fromBufferAttribute(e,t),Ot.normalize(),e.setXYZ(t,Ot.x,Ot.y,Ot.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),p=0,m=0;for(let _=0,f=l.length;_<f;_++){p=o.isInterleavedBufferAttribute?l[_]*o.data.stride+o.offset:l[_]*h;for(let g=0;g<h;g++)u[m++]=c[p++]}return new un(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let l=e(i[o],n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){let u=e(c[h],n);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],d=s[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oc=new Ke,xi=new ur,Rs=new Ln,Fc=new E,Cs=new E,Is=new E,Ps=new E,no=new E,Ls=new E,Bc=new E,Us=new E,ht=class extends Zt{constructor(e=new It,t=new $n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){Ls.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],d=s[l];h!==0&&(no.fromBufferAttribute(d,e),a?Ls.addScaledVector(no,h):Ls.addScaledVector(no.sub(t),h))}t.add(Ls)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Rs.copy(n.boundingSphere),Rs.applyMatrix4(s),xi.copy(e.ray).recast(e.near),Rs.containsPoint(xi.origin)===!1&&(xi.intersectSphere(Rs,Fc)===null||xi.origin.distanceToSquared(Fc)>(e.far-e.near)**2))return;Oc.copy(s).invert(),xi.copy(e.ray).applyMatrix4(Oc),n.boundingBox!==null&&xi.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,xi)}}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=u.length;m<_;m++){let f=u[m],g=a[f.materialIndex];for(let v=Math.max(f.start,p.start),y=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));v<y;v+=3)i=Ds(this,g,e,n,c,h,d,o.getX(v),o.getX(v+1),o.getX(v+2)),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=f.materialIndex,t.push(i))}else for(let m=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);m<_;m+=3)i=Ds(this,a,e,n,c,h,d,o.getX(m),o.getX(m+1),o.getX(m+2)),i&&(i.faceIndex=Math.floor(m/3),t.push(i));else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=u.length;m<_;m++){let f=u[m],g=a[f.materialIndex];for(let v=Math.max(f.start,p.start),y=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));v<y;v+=3)i=Ds(this,g,e,n,c,h,d,v,v+1,v+2),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=f.materialIndex,t.push(i))}else for(let m=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);m<_;m+=3)i=Ds(this,a,e,n,c,h,d,m,m+1,m+2),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}};function Ds(r,e,t,n,i,s,a,o,l,c){r.getVertexPosition(o,Cs),r.getVertexPosition(l,Is),r.getVertexPosition(c,Ps);let h=(function(d,u,p,m,_,f,g,v){let y;if(y=u.side===1?m.intersectTriangle(g,f,_,!0,v):m.intersectTriangle(_,f,g,u.side===0,v),y===null)return null;Us.copy(v),Us.applyMatrix4(d.matrixWorld);let x=p.ray.origin.distanceTo(Us);return x<p.near||x>p.far?null:{distance:x,point:Us.clone(),object:d}})(r,e,t,n,Cs,Is,Ps,Bc);if(h){let d=new E;qn.getBarycoord(Bc,Cs,Is,Ps,d),i&&(h.uv=qn.getInterpolatedAttribute(i,o,l,c,d,new pe)),s&&(h.uv1=qn.getInterpolatedAttribute(s,o,l,c,d,new pe)),a&&(h.normal=qn.getInterpolatedAttribute(a,o,l,c,d,new E),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new E,materialIndex:0};qn.getNormal(Cs,Is,Ps,u.normal),h.face=u,h.barycoord=d}return h}var pi=class r extends It{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,p=0;function m(_,f,g,v,y,x,I,A,F,z,P){let X=x/F,H=I/z,Y=x/2,U=I/2,G=A/2,N=F+1,Z=z+1,j=0,W=0,le=new E;for(let fe=0;fe<Z;fe++){let $=fe*H-U;for(let ie=0;ie<N;ie++){let re=ie*X-Y;le[_]=re*v,le[f]=$*y,le[g]=G,c.push(le.x,le.y,le.z),le[_]=0,le[f]=0,le[g]=A>0?1:-1,h.push(le.x,le.y,le.z),d.push(ie/F),d.push(1-fe/z),j+=1}}for(let fe=0;fe<z;fe++)for(let $=0;$<F;$++){let ie=u+$+N*fe,re=u+$+N*(fe+1),ge=u+($+1)+N*(fe+1),ce=u+($+1)+N*fe;l.push(ie,re,ce),l.push(re,ge,ce),W+=6}o.addGroup(p,W,P),p+=W,u+=j}m("z","y","x",-1,-1,n,t,e,a,s,0),m("z","y","x",1,-1,n,t,-e,a,s,1),m("x","z","y",1,1,e,n,t,i,a,2),m("x","z","y",1,-1,e,n,-t,i,a,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function dr(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Qt(r){let e={};for(let t=0;t<r.length;t++){let n=dr(r[t]);for(let i in n)e[i]=n[i]}return e}function Fh(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}var nd={clone:dr,merge:Qt},Dn=class extends di{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=dr(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?t.uniforms[i]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[i]={type:"m4",value:s.toArray()}:t.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Wr=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=hr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},li=new E,zc=new pe,Hc=new pe,Yt=class extends Wr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Qo*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*ea*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Qo*Math.atan(Math.tan(.5*ea*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(li.x,li.y).multiplyScalar(-e/li.z),li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(li.x,li.y).multiplyScalar(-e/li.z)}getViewSize(e,t){return this.getViewBounds(e,zc,Hc),t.subVectors(Hc,zc)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*ea*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Zi=-90,il=class extends Zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Yt(Zi,1,e,t);i.layers=this.layers,this.add(i);let s=new Yt(Zi,1,e,t);s.layers=this.layers,this.add(s);let a=new Yt(Zi,1,e,t);a.layers=this.layers,this.add(a);let o=new Yt(Zi,1,e,t);o.layers=this.layers,this.add(o);let l=new Yt(Zi,1,e,t);l.layers=this.layers,this.add(l);let c=new Yt(Zi,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===hr)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==na)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ca=class extends hn{constructor(e,t,n,i,s,a,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:ar,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},rl=class extends Kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ca(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:jn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new pi(5,5,5),s=new Dn({name:"CubemapFromEquirect",uniforms:dr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let a=new ht(i,s),o=t.minFilter;return t.minFilter===nr&&(t.minFilter=jn),new il(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},io=new E,id=new E,rd=new je,Xn=class{constructor(e=new E(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=io.subVectors(n,t).cross(id.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(io),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||rd.getNormalMatrix(e),i=this.coplanarPoint(io).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Mi=new Ln,Ns=new E,pr=class{constructor(e=new Xn,t=new Xn,n=new Xn,i=new Xn,s=new Xn,a=new Xn){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,i=e.elements,s=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],d=i[6],u=i[7],p=i[8],m=i[9],_=i[10],f=i[11],g=i[12],v=i[13],y=i[14],x=i[15];if(n[0].setComponents(l-s,u-c,f-p,x-g).normalize(),n[1].setComponents(l+s,u+c,f+p,x+g).normalize(),n[2].setComponents(l+a,u+h,f+m,x+v).normalize(),n[3].setComponents(l-a,u-h,f-m,x-v).normalize(),n[4].setComponents(l-o,u-d,f-_,x-y).normalize(),t===hr)n[5].setComponents(l+o,u+d,f+_,x+y).normalize();else{if(t!==na)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(o,d,_,y).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(e){return Mi.center.set(0,0,0),Mi.radius=.7071067811865476,Mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Ns.x=i.normal.x>0?e.max.x:e.min.x,Ns.y=i.normal.y>0?e.max.y:e.min.y,Ns.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ns)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Bh(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function sd(r){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(r.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let i=e.get(t);if(i===void 0)e.set(t,(function(s,a){let o=s.array,l=s.usage,c=o.byteLength,h=r.createBuffer(),d;if(r.bindBuffer(a,h),r.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)d=r.FLOAT;else if(o instanceof Uint16Array)d=s.isFloat16BufferAttribute?r.HALF_FLOAT:r.UNSIGNED_SHORT;else if(o instanceof Int16Array)d=r.SHORT;else if(o instanceof Uint32Array)d=r.UNSIGNED_INT;else if(o instanceof Int32Array)d=r.INT;else if(o instanceof Int8Array)d=r.BYTE;else if(o instanceof Uint8Array)d=r.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);d=r.UNSIGNED_BYTE}return{buffer:h,type:d,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:c}})(t,n));else if(i.version<t.version){if(i.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,c=a.updateRanges;if(r.bindBuffer(o,s),c.length===0)r.bufferSubData(o,0,l);else{c.sort(((d,u)=>d.start-u.start));let h=0;for(let d=1;d<c.length;d++){let u=c[h],p=c[d];p.start<=u.start+u.count+1?u.count=Math.max(u.count,p.start+p.count-u.start):(++h,c[h]=p)}c.length=h+1;for(let d=0,u=c.length;d<u;d++){let p=c[d];r.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(i.buffer,t,n),i.version=t.version}}}}var Ci=class r extends It{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=e/o,u=t/l,p=[],m=[],_=[],f=[];for(let g=0;g<h;g++){let v=g*u-a;for(let y=0;y<c;y++){let x=y*d-s;m.push(x,-v,0),_.push(0,0,1),f.push(y/o),f.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let y=v+c*g,x=v+c*(g+1),I=v+1+c*(g+1),A=v+1+c*g;p.push(y,x,A),p.push(x,I,A)}this.setIndex(p),this.setAttribute("position",new Xe(m,3)),this.setAttribute("normal",new Xe(_,3)),this.setAttribute("uv",new Xe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},Je={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},be={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},An={basic:{uniforms:Qt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:Qt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new We(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:Qt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:Qt([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:Qt([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new We(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:Qt([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:Qt([be.points,be.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:Qt([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:Qt([be.common,be.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:Qt([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:Qt([be.sprite,be.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:Qt([be.common,be.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:Qt([be.lights,be.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};An.physical={uniforms:Qt([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var ks={r:0,b:0,g:0},bi=new Un,ad=new Ke;function od(r,e,t,n,i,s,a){let o=new We(0),l,c,h=s===!0?0:1,d=null,u=0,p=null;function m(f){let g=f.isScene===!0?f.background:null;return g&&g.isTexture&&(g=(f.backgroundBlurriness>0?t:e).get(g)),g}function _(f,g){f.getRGB(ks,Fh(r)),n.buffers.color.setClear(ks.r,ks.g,ks.b,g,a)}return{getClearColor:function(){return o},setClearColor:function(f,g=1){o.set(f),h=g,_(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(f){h=f,_(o,h)},render:function(f){let g=!1,v=m(f);v===null?_(o,h):v&&v.isColor&&(_(v,1),g=!0);let y=r.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,a):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||g)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))},addToRenderList:function(f,g){let v=m(g);v&&(v.isCubeTexture||v.mapping===Ta)?(c===void 0&&(c=new ht(new pi(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:dr(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,x,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),bi.copy(g.backgroundRotation),bi.x*=-1,bi.y*=-1,bi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(bi.y*=-1,bi.z*=-1),c.material.uniforms.envMap.value=v,c.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ad.makeRotationFromEuler(bi)),c.material.toneMapped=rt.getTransfer(v.colorSpace)!==vt,d===v&&u===v.version&&p===r.toneMapping||(c.material.needsUpdate=!0,d=v,u=v.version,p=r.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ht(new Ci(2,2),new Dn({name:"BackgroundMaterial",uniforms:dr(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=rt.getTransfer(v.colorSpace)!==vt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),d===v&&u===v.version&&p===r.toneMapping||(l.material.needsUpdate=!0,d=v,u=v.version,p=r.toneMapping),l.layers.enableAll(),f.unshift(l,l.geometry,l.material,0,0,null))}}}function ld(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=c(null),s=i,a=!1;function o(g){return r.bindVertexArray(g)}function l(g){return r.deleteVertexArray(g)}function c(g){let v=[],y=[],x=[];for(let I=0;I<t;I++)v[I]=0,y[I]=0,x[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:v,enabledAttributes:y,attributeDivisors:x,object:g,attributes:{},index:null}}function h(){let g=s.newAttributes;for(let v=0,y=g.length;v<y;v++)g[v]=0}function d(g){u(g,0)}function u(g,v){let y=s.newAttributes,x=s.enabledAttributes,I=s.attributeDivisors;y[g]=1,x[g]===0&&(r.enableVertexAttribArray(g),x[g]=1),I[g]!==v&&(r.vertexAttribDivisor(g,v),I[g]=v)}function p(){let g=s.newAttributes,v=s.enabledAttributes;for(let y=0,x=v.length;y<x;y++)v[y]!==g[y]&&(r.disableVertexAttribArray(y),v[y]=0)}function m(g,v,y,x,I,A,F){F===!0?r.vertexAttribIPointer(g,v,y,I,A):r.vertexAttribPointer(g,v,y,x,I,A)}function _(){f(),a=!0,s!==i&&(s=i,o(s.object))}function f(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(g,v,y,x,I){let A=!1,F=(function(z,P,X){let H=X.wireframe===!0,Y=n[z.id];Y===void 0&&(Y={},n[z.id]=Y);let U=Y[P.id];U===void 0&&(U={},Y[P.id]=U);let G=U[H];return G===void 0&&(G=c(r.createVertexArray()),U[H]=G),G})(x,y,v);s!==F&&(s=F,o(s.object)),A=(function(z,P,X,H){let Y=s.attributes,U=P.attributes,G=0,N=X.getAttributes();for(let Z in N)if(N[Z].location>=0){let j=Y[Z],W=U[Z];if(W===void 0&&(Z==="instanceMatrix"&&z.instanceMatrix&&(W=z.instanceMatrix),Z==="instanceColor"&&z.instanceColor&&(W=z.instanceColor)),j===void 0||j.attribute!==W||W&&j.data!==W.data)return!0;G++}return s.attributesNum!==G||s.index!==H})(g,x,y,I),A&&(function(z,P,X,H){let Y={},U=P.attributes,G=0,N=X.getAttributes();for(let Z in N)if(N[Z].location>=0){let j=U[Z];j===void 0&&(Z==="instanceMatrix"&&z.instanceMatrix&&(j=z.instanceMatrix),Z==="instanceColor"&&z.instanceColor&&(j=z.instanceColor));let W={};W.attribute=j,j&&j.data&&(W.data=j.data),Y[Z]=W,G++}s.attributes=Y,s.attributesNum=G,s.index=H})(g,x,y,I),I!==null&&e.update(I,r.ELEMENT_ARRAY_BUFFER),(A||a)&&(a=!1,(function(z,P,X,H){h();let Y=H.attributes,U=X.getAttributes(),G=P.defaultAttributeValues;for(let N in U){let Z=U[N];if(Z.location>=0){let j=Y[N];if(j===void 0&&(N==="instanceMatrix"&&z.instanceMatrix&&(j=z.instanceMatrix),N==="instanceColor"&&z.instanceColor&&(j=z.instanceColor)),j!==void 0){let W=j.normalized,le=j.itemSize,fe=e.get(j);if(fe===void 0)continue;let $=fe.buffer,ie=fe.type,re=fe.bytesPerElement,ge=ie===r.INT||ie===r.UNSIGNED_INT||j.gpuType===ql;if(j.isInterleavedBufferAttribute){let ce=j.data,w=ce.stride,b=j.offset;if(ce.isInstancedInterleavedBuffer){for(let T=0;T<Z.locationSize;T++)u(Z.location+T,ce.meshPerAttribute);z.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let T=0;T<Z.locationSize;T++)d(Z.location+T);r.bindBuffer(r.ARRAY_BUFFER,$);for(let T=0;T<Z.locationSize;T++)m(Z.location+T,le/Z.locationSize,ie,W,w*re,(b+le/Z.locationSize*T)*re,ge)}else{if(j.isInstancedBufferAttribute){for(let ce=0;ce<Z.locationSize;ce++)u(Z.location+ce,j.meshPerAttribute);z.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ce=0;ce<Z.locationSize;ce++)d(Z.location+ce);r.bindBuffer(r.ARRAY_BUFFER,$);for(let ce=0;ce<Z.locationSize;ce++)m(Z.location+ce,le/Z.locationSize,ie,W,le*re,le/Z.locationSize*ce*re,ge)}}else if(G!==void 0){let W=G[N];if(W!==void 0)switch(W.length){case 2:r.vertexAttrib2fv(Z.location,W);break;case 3:r.vertexAttrib3fv(Z.location,W);break;case 4:r.vertexAttrib4fv(Z.location,W);break;default:r.vertexAttrib1fv(Z.location,W)}}}}p()})(g,v,y,x),I!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))},reset:_,resetDefaultState:f,dispose:function(){_();for(let g in n){let v=n[g];for(let y in v){let x=v[y];for(let I in x)l(x[I].object),delete x[I];delete v[y]}delete n[g]}},releaseStatesOfGeometry:function(g){if(n[g.id]===void 0)return;let v=n[g.id];for(let y in v){let x=v[y];for(let I in x)l(x[I].object),delete x[I];delete v[y]}delete n[g.id]},releaseStatesOfProgram:function(g){for(let v in n){let y=n[v];if(y[g.id]===void 0)continue;let x=y[g.id];for(let I in x)l(x[I].object),delete x[I];delete y[g.id]}},initAttributes:h,enableAttribute:d,disableUnusedAttributes:p}}function cd(r,e,t){let n;function i(s,a,o){o!==0&&(r.drawArraysInstanced(n,s,a,o),t.update(a,n,o))}this.setMode=function(s){n=s},this.render=function(s,a){r.drawArrays(n,s,a),t.update(a,n,1)},this.renderInstances=i,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];t.update(l,n,1)},this.renderMultiDrawInstances=function(s,a,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<s.length;h++)i(s[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(n,s,0,a,0,l,0,o);let h=0;for(let d=0;d<o;d++)h+=a[d]*l[d];t.update(h,n,1)}}}function hd(r,e,t,n){let i;function s(u){if(u==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),d=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let u=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:s,textureFormatReadable:function(u){return u===Cn||n.convert(u)===r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(u){let p=u===rs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(u!==hi&&n.convert(u)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&u!==Yn&&!p)},precision:a,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:d,maxTextureSize:r.getParameter(r.MAX_TEXTURE_SIZE),maxCubemapSize:r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:r.getParameter(r.MAX_VERTEX_ATTRIBS),maxVertexUniforms:r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:r.getParameter(r.MAX_VARYING_VECTORS),maxFragmentUniforms:r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:d>0,maxSamples:r.getParameter(r.MAX_SAMPLES)}}function ud(r){let e=this,t=null,n=0,i=!1,s=!1,a=new Xn,o=new je,l={value:null,needsUpdate:!1};function c(h,d,u,p){let m=h!==null?h.length:0,_=null;if(m!==0){if(_=l.value,p!==!0||_===null){let f=u+4*m,g=d.matrixWorldInverse;o.getNormalMatrix(g),(_===null||_.length<f)&&(_=new Float32Array(f));for(let v=0,y=u;v!==m;++v,y+=4)a.copy(h[v]).applyMatrix4(g,o),a.normal.toArray(_,y),_[y+3]=a.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,_}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let u=h.length!==0||d||n!==0||i;return i=d,n=h.length,u},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=c(h,d,0)},this.setState=function(h,d,u){let p=h.clippingPlanes,m=h.clipIntersection,_=h.clipShadows,f=r.get(h);if(!i||p===null||p.length===0||s&&!_)s?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let g=s?0:n,v=4*g,y=f.clippingState||null;l.value=y,y=c(p,d,v,u);for(let x=0;x!==v;++x)y[x]=t[x];f.clippingState=y,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=g}}}function dd(r){let e=new WeakMap;function t(i,s){return s===Mo?i.mapping=ar:s===bo&&(i.mapping=or),i}function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping;if(s===Mo||s===bo){if(e.has(i))return t(e.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new rl(a.height);return o.fromEquirectangularTexture(r,i),e.set(i,o),i.addEventListener("dispose",n),t(o.texture,i.mapping)}return null}}}return i},dispose:function(){e=new WeakMap}}}var ha=class extends Wr{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Gc=[.125,.215,.35,.446,.526,.582],Pr=20,ro=new ha,Vc=new We,so=null,ao=0,oo=0,lo=!1,wi=(1+Math.sqrt(5))/2,Ji=1/wi,Wc=[new E(-wi,Ji,0),new E(wi,Ji,0),new E(-Ji,0,wi),new E(Ji,0,wi),new E(0,wi,-Ji),new E(0,wi,Ji),new E(-1,1,-1),new E(1,1,-1),new E(-1,1,1),new E(1,1,1)],fr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){so=this._renderer.getRenderTarget(),ao=this._renderer.getActiveCubeFace(),oo=this._renderer.getActiveMipmapLevel(),lo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(so,ao,oo),this._renderer.xr.enabled=lo,e.scissorTest=!1,Os(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ar||e.mapping===or?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),so=this._renderer.getRenderTarget(),ao=this._renderer.getActiveCubeFace(),oo=this._renderer.getActiveMipmapLevel(),lo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:jn,minFilter:jn,generateMipmaps:!1,type:rs,format:Cn,colorSpace:Mr,depthBuffer:!1},i=Xc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xc(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,d=a-4+1+Gc.length;for(let u=0;u<d;u++){let p=Math.pow(2,h);l.push(p);let m=1/p;u>a-4?m=Gc[u-a+4-1]:u===0&&(m=0),c.push(m);let _=1/(p-2),f=-_,g=1+_,v=[f,f,g,f,g,g,f,f,g,g,f,g],y=6,x=6,I=3,A=2,F=1,z=new Float32Array(I*x*y),P=new Float32Array(A*x*y),X=new Float32Array(F*x*y);for(let Y=0;Y<y;Y++){let U=Y%3*2/3-1,G=Y>2?0:-1,N=[U,G,0,U+2/3,G,0,U+2/3,G+1,0,U,G,0,U+2/3,G+1,0,U,G+1,0];z.set(N,I*x*Y),P.set(v,A*x*Y);let Z=[Y,Y,Y,Y,Y,Y];X.set(Z,F*x*Y)}let H=new It;H.setAttribute("position",new un(z,I)),H.setAttribute("uv",new un(P,A)),H.setAttribute("faceIndex",new un(X,F)),o.push(H),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(Pr),h=new E(0,1,0);return new Dn({name:"SphericalGaussianBlur",defines:{n:Pr,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:$l(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return i}_compileMaterial(e){let t=new ht(this._lodPlanes[0],e);this._renderer.compile(t,ro)}_sceneToCubeUV(e,t,n,i){let s=new Yt(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Vc),l.toneMapping=0,l.autoClear=!1;let d=new $n({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),u=new ht(new pi,d),p=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,p=!0):(d.color.copy(Vc),p=!0);for(let _=0;_<6;_++){let f=_%3;f===0?(s.up.set(0,a[_],0),s.lookAt(o[_],0,0)):f===1?(s.up.set(0,0,a[_]),s.lookAt(0,o[_],0)):(s.up.set(0,a[_],0),s.lookAt(0,0,o[_]));let g=this._cubeSize;Os(i,f*g,_>2?g:0,g,g),l.setRenderTarget(i),p&&l.render(u,s),l.render(e,s)}u.geometry.dispose(),u.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===ar||e.mapping===or;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=jc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qc());let s=i?this._cubemapMaterial:this._equirectMaterial,a=new ht(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;Os(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,ro)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Wc[(i-s-1)%Wc.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new ht(this._lodPlanes[i],c),d=c.uniforms,u=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*u):2*Math.PI/39,m=s/p,_=isFinite(s)?1+Math.floor(3*m):Pr;_>Pr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${_} samples when the maximum is set to 20`);let f=[],g=0;for(let x=0;x<Pr;++x){let I=x/m,A=Math.exp(-I*I/2);f.push(A),x===0?g+=A:x<_&&(g+=2*A)}for(let x=0;x<f.length;x++)f[x]=f[x]/g;d.envMap.value=e.texture,d.samples.value=_,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:v}=this;d.dTheta.value=p,d.mipInt.value=v-n;let y=this._sizeLods[i];Os(t,3*y*(i>v-4?i-v+4:0),4*(this._cubeSize-y),3*y,2*y),l.setRenderTarget(t),l.render(h,ro)}};function Xc(r,e,t){let n=new Kn(r,e,t);return n.texture.mapping=Ta,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Os(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function qc(){return new Dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$l(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function jc(){return new Dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$l(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function $l(){return`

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
	`}function pd(r){let e=new WeakMap,t=null;function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping,a=s===Mo||s===bo,o=s===ar||s===or;if(a||o){let l=e.get(i),c=l!==void 0?l.texture.pmremVersion:0;if(i.isRenderTargetTexture&&i.pmremVersion!==c)return t===null&&(t=new fr(r)),l=a?t.fromEquirectangular(i,l):t.fromCubemap(i,l),l.texture.pmremVersion=i.pmremVersion,e.set(i,l),l.texture;if(l!==void 0)return l.texture;{let h=i.image;return a&&h&&h.height>0||o&&h&&(function(d){let u=0,p=6;for(let m=0;m<p;m++)d[m]!==void 0&&u++;return u===p})(h)?(t===null&&(t=new fr(r)),l=a?t.fromEquirectangular(i):t.fromCubemap(i),l.texture.pmremVersion=i.pmremVersion,e.set(i,l),i.addEventListener("dispose",n),l.texture):null}}}return i},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function fd(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Or("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function md(r,e,t,n){let i={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let d in c.attributes)e.remove(c.attributes[d]);for(let d in c.morphAttributes){let u=c.morphAttributes[d];for(let p=0,m=u.length;p<m;p++)e.remove(u[p])}c.removeEventListener("dispose",a),delete i[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,d=l.attributes.position,u=0;if(h!==null){let _=h.array;u=h.version;for(let f=0,g=_.length;f<g;f+=3){let v=_[f+0],y=_[f+1],x=_[f+2];c.push(v,y,y,x,x,v)}}else{if(d===void 0)return;{let _=d.array;u=d.version;for(let f=0,g=_.length/3-1;f<g;f+=3){let v=f+0,y=f+1,x=f+2;c.push(v,y,y,x,x,v)}}}let p=new(kh(c)?la:oa)(c,1);p.version=u;let m=s.get(l);m&&e.remove(m),s.set(l,p)}return{get:function(l,c){return i[c.id]===!0||(c.addEventListener("dispose",a),i[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let d in c)e.update(c[d],r.ARRAY_BUFFER);let h=l.morphAttributes;for(let d in h){let u=h[d];for(let p=0,m=u.length;p<m;p++)e.update(u[p],r.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function gd(r,e,t){let n,i,s;function a(o,l,c){c!==0&&(r.drawElementsInstanced(n,l,i,o*s,c),t.update(l,n,c))}this.setMode=function(o){n=o},this.setIndex=function(o){i=o.type,s=o.bytesPerElement},this.render=function(o,l){r.drawElements(n,l,i,o*s),t.update(l,n,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,i,o,0,c);let h=0;for(let d=0;d<c;d++)h+=l[d];t.update(h,n,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<o.length;u++)a(o[u]/s,l[u],h[u]);else{d.multiDrawElementsInstancedWEBGL(n,l,0,i,o,0,h,0,c);let u=0;for(let p=0;p<c;p++)u+=l[p]*h[p];t.update(u,n,1)}}}function vd(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case r.TRIANGLES:e.triangles+=i*(t/3);break;case r.LINES:e.lines+=i*(t/2);break;case r.LINE_STRIP:e.lines+=i*(t-1);break;case r.LINE_LOOP:e.lines+=i*t;break;case r.POINTS:e.points+=i*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function yd(r,e,t){let n=new WeakMap,i=new ct;return{update:function(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,d=n.get(a);if(d===void 0||d.count!==h){let z=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",z)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,_=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],g=a.morphAttributes.color||[],v=0;u===!0&&(v=1),p===!0&&(v=2),m===!0&&(v=3);let y=a.attributes.position.count*v,x=1;y>e.maxTextureSize&&(x=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let I=new Float32Array(y*x*4*h),A=new sa(I,y,x,h);A.type=Yn,A.needsUpdate=!0;let F=4*v;for(let P=0;P<h;P++){let X=_[P],H=f[P],Y=g[P],U=y*x*4*P;for(let G=0;G<X.count;G++){let N=G*F;u===!0&&(i.fromBufferAttribute(X,G),I[U+N+0]=i.x,I[U+N+1]=i.y,I[U+N+2]=i.z,I[U+N+3]=0),p===!0&&(i.fromBufferAttribute(H,G),I[U+N+4]=i.x,I[U+N+5]=i.y,I[U+N+6]=i.z,I[U+N+7]=0),m===!0&&(i.fromBufferAttribute(Y,G),I[U+N+8]=i.x,I[U+N+9]=i.y,I[U+N+10]=i.z,I[U+N+11]=Y.itemSize===4?i.w:1)}}d={count:h,texture:A,size:new pe(y,x)},n.set(a,d),a.addEventListener("dispose",z)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(r,"morphTexture",s.morphTexture,t);else{let u=0;for(let m=0;m<l.length;m++)u+=l[m];let p=a.morphTargetsRelative?1:1-u;o.getUniforms().setValue(r,"morphTargetBaseInfluence",p),o.getUniforms().setValue(r,"morphTargetInfluences",l)}o.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),o.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}}}function _d(r,e,t,n){let i=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,l=a.geometry,c=e.get(a,l);if(i.get(c)!==o&&(e.update(c),i.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),i.get(a)!==o&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;i.get(h)!==o&&(h.update(),i.set(h,o))}return c},dispose:function(){i=new WeakMap}}}var ua=class extends hn{constructor(e,t,n,i,s,a,o,l,c,h=1026){if(h!==Vr&&h!==cr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Vr&&(n=Ri),n===void 0&&h===cr&&(n=lr),super(null,i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Sn,this.minFilter=l!==void 0?l:Sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},zh=new hn,Yc=new ua(1,1),Hh=new sa,Gh=new nl,Vh=new ca,Zc=[],Jc=[],Kc=new Float32Array(16),$c=new Float32Array(9),Qc=new Float32Array(4);function br(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=Zc[i];if(s===void 0&&(s=new Float32Array(i),Zc[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function Dt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Nt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Aa(r,e){let t=Jc[e];t===void 0&&(t=new Int32Array(e),Jc[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function xd(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Md(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;r.uniform2fv(this.addr,e),Nt(t,e)}}function bd(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;r.uniform3fv(this.addr,e),Nt(t,e)}}function Sd(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;r.uniform4fv(this.addr,e),Nt(t,e)}}function wd(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,n))return;Qc.set(n),r.uniformMatrix2fv(this.addr,!1,Qc),Nt(t,n)}}function Td(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,n))return;$c.set(n),r.uniformMatrix3fv(this.addr,!1,$c),Nt(t,n)}}function Ed(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,n))return;Kc.set(n),r.uniformMatrix4fv(this.addr,!1,Kc),Nt(t,n)}}function Ad(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Rd(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;r.uniform2iv(this.addr,e),Nt(t,e)}}function Cd(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;r.uniform3iv(this.addr,e),Nt(t,e)}}function Id(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;r.uniform4iv(this.addr,e),Nt(t,e)}}function Pd(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Ld(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;r.uniform2uiv(this.addr,e),Nt(t,e)}}function Ud(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;r.uniform3uiv(this.addr,e),Nt(t,e)}}function Dd(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;r.uniform4uiv(this.addr,e),Nt(t,e)}}function Nd(r,e,t){let n=this.cache,i=t.allocateTextureUnit(),s;n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),this.type===r.SAMPLER_2D_SHADOW?(Yc.compareFunction=515,s=Yc):s=zh,t.setTexture2D(e||s,i)}function kd(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Gh,i)}function Od(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Vh,i)}function Fd(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Hh,i)}function Bd(r,e){r.uniform1fv(this.addr,e)}function zd(r,e){let t=br(e,this.size,2);r.uniform2fv(this.addr,t)}function Hd(r,e){let t=br(e,this.size,3);r.uniform3fv(this.addr,t)}function Gd(r,e){let t=br(e,this.size,4);r.uniform4fv(this.addr,t)}function Vd(r,e){let t=br(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Wd(r,e){let t=br(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Xd(r,e){let t=br(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function qd(r,e){r.uniform1iv(this.addr,e)}function jd(r,e){r.uniform2iv(this.addr,e)}function Yd(r,e){r.uniform3iv(this.addr,e)}function Zd(r,e){r.uniform4iv(this.addr,e)}function Jd(r,e){r.uniform1uiv(this.addr,e)}function Kd(r,e){r.uniform2uiv(this.addr,e)}function $d(r,e){r.uniform3uiv(this.addr,e)}function Qd(r,e){r.uniform4uiv(this.addr,e)}function ep(r,e,t){let n=this.cache,i=e.length,s=Aa(t,i);Dt(n,s)||(r.uniform1iv(this.addr,s),Nt(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||zh,s[a])}function tp(r,e,t){let n=this.cache,i=e.length,s=Aa(t,i);Dt(n,s)||(r.uniform1iv(this.addr,s),Nt(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Gh,s[a])}function np(r,e,t){let n=this.cache,i=e.length,s=Aa(t,i);Dt(n,s)||(r.uniform1iv(this.addr,s),Nt(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Vh,s[a])}function ip(r,e,t){let n=this.cache,i=e.length,s=Aa(t,i);Dt(n,s)||(r.uniform1iv(this.addr,s),Nt(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Hh,s[a])}var sl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(i){switch(i){case 5126:return xd;case 35664:return Md;case 35665:return bd;case 35666:return Sd;case 35674:return wd;case 35675:return Td;case 35676:return Ed;case 5124:case 35670:return Ad;case 35667:case 35671:return Rd;case 35668:case 35672:return Cd;case 35669:case 35673:return Id;case 5125:return Pd;case 36294:return Ld;case 36295:return Ud;case 36296:return Dd;case 35678:case 36198:case 36298:case 36306:case 35682:return Nd;case 35679:case 36299:case 36307:return kd;case 35680:case 36300:case 36308:case 36293:return Od;case 36289:case 36303:case 36311:case 36292:return Fd}})(t.type)}},al=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(i){switch(i){case 5126:return Bd;case 35664:return zd;case 35665:return Hd;case 35666:return Gd;case 35674:return Vd;case 35675:return Wd;case 35676:return Xd;case 5124:case 35670:return qd;case 35667:case 35671:return jd;case 35668:case 35672:return Yd;case 35669:case 35673:return Zd;case 5125:return Jd;case 36294:return Kd;case 36295:return $d;case 36296:return Qd;case 35678:case 36198:case 36298:case 36306:case 35682:return ep;case 35679:case 36299:case 36307:return tp;case 35680:case 36300:case 36308:case 36293:return np;case 36289:case 36303:case 36311:case 36292:return ip}})(t.type)}},ol=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},co=/(\w+)(\])?(\[|\.)?/g;function eh(r,e){r.seq.push(e),r.map[e.id]=e}function rp(r,e,t){let n=r.name,i=n.length;for(co.lastIndex=0;;){let s=co.exec(n),a=co.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===i){eh(t,c===void 0?new sl(o,r,e):new al(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new ol(o),eh(t,h)),t=h}}}var sr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i);rp(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function th(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var sp=0,nh=new je;function ih(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+(function(o,l){let c=o.split(`
`),h=[],d=Math.max(l-6,0),u=Math.min(l+6,c.length);for(let p=d;p<u;p++){let m=p+1;h.push(`${m===l?">":" "} ${m}: ${c[p]}`)}return h.join(`
`)})(r.getShaderSource(e),a)}return i}function ap(r,e){let t=(function(n){rt._getMatrix(nh,rt.workingColorSpace,n);let i=`mat3( ${nh.elements.map((s=>s.toFixed(4)))} )`;switch(rt.getTransfer(n)){case Ea:return[i,"LinearTransferOETF"];case vt:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[i,"LinearTransferOETF"]}})(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function op(r,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Fs=new E;function lp(){return rt.getLuminanceCoefficients(Fs),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Fs.x.toFixed(4)}, ${Fs.y.toFixed(4)}, ${Fs.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lr(r){return r!==""}function rh(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function sh(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var cp=/^[ \t]*#include +<([\w\d./]+)>/gm;function ll(r){return r.replace(cp,up)}var hp=new Map;function up(r,e){let t=Je[e];if(t===void 0){let n=hp.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=Je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return ll(t)}var dp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ah(r){return r.replace(dp,pp)}function pp(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function oh(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function fp(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(H){let Y="SHADOWMAP_TYPE_BASIC";return H.shadowMapType===1?Y="SHADOWMAP_TYPE_PCF":H.shadowMapType===2?Y="SHADOWMAP_TYPE_PCF_SOFT":H.shadowMapType===3&&(Y="SHADOWMAP_TYPE_VSM"),Y})(t),c=(function(H){let Y="ENVMAP_TYPE_CUBE";if(H.envMap)switch(H.envMapMode){case ar:case or:Y="ENVMAP_TYPE_CUBE";break;case Ta:Y="ENVMAP_TYPE_CUBE_UV"}return Y})(t),h=(function(H){let Y="ENVMAP_MODE_REFLECTION";return H.envMap&&H.envMapMode===or&&(Y="ENVMAP_MODE_REFRACTION"),Y})(t),d=(function(H){let Y="ENVMAP_BLENDING_NONE";if(H.envMap)switch(H.combine){case 0:Y="ENVMAP_BLENDING_MULTIPLY";break;case 1:Y="ENVMAP_BLENDING_MIX";break;case 2:Y="ENVMAP_BLENDING_ADD"}return Y})(t),u=(function(H){let Y=H.envMapCubeUVHeight;if(Y===null)return null;let U=Math.log2(Y)-2,G=1/Y;return{texelWidth:1/(3*Math.max(Math.pow(2,U),112)),texelHeight:G,maxMip:U}})(t),p=(function(H){return[H.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",H.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lr).join(`
`)})(t),m=(function(H){let Y=[];for(let U in H){let G=H[U];G!==!1&&Y.push("#define "+U+" "+G)}return Y.join(`
`)})(s),_=i.createProgram(),f,g,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Lr).join(`
`),f.length>0&&(f+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Lr).join(`
`),g.length>0&&(g+=`
`)):(f=[oh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lr).join(`
`),g=[oh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?Je.tonemapping_pars_fragment:"",t.toneMapping!==0?op("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,ap("linearToOutputTexel",t.outputColorSpace),lp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Lr).join(`
`)),a=ll(a),a=rh(a,t),a=sh(a,t),o=ll(o),o=rh(o,t),o=sh(o,t),a=ah(a),o=ah(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,g=["#define varying in",t.glslVersion===Mc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Mc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=v+f+a,x=v+g+o,I=th(i,i.VERTEX_SHADER,y),A=th(i,i.FRAGMENT_SHADER,x);function F(H){if(r.debug.checkShaderErrors){let Y=i.getProgramInfoLog(_).trim(),U=i.getShaderInfoLog(I).trim(),G=i.getShaderInfoLog(A).trim(),N=!0,Z=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(N=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,_,I,A);else{let j=ih(i,I,"vertex"),W=ih(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+Y+`
`+j+`
`+W)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):U!==""&&G!==""||(Z=!1);Z&&(H.diagnostics={runnable:N,programLog:Y,vertexShader:{log:U,prefix:f},fragmentShader:{log:G,prefix:g}})}i.deleteShader(I),i.deleteShader(A),z=new sr(i,_),P=(function(Y,U){let G={},N=Y.getProgramParameter(U,Y.ACTIVE_ATTRIBUTES);for(let Z=0;Z<N;Z++){let j=Y.getActiveAttrib(U,Z),W=j.name,le=1;j.type===Y.FLOAT_MAT2&&(le=2),j.type===Y.FLOAT_MAT3&&(le=3),j.type===Y.FLOAT_MAT4&&(le=4),G[W]={type:j.type,location:Y.getAttribLocation(U,W),locationSize:le}}return G})(i,_)}let z,P;i.attachShader(_,I),i.attachShader(_,A),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_),this.getUniforms=function(){return z===void 0&&F(this),z},this.getAttributes=function(){return P===void 0&&F(this),P};let X=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return X===!1&&(X=i.getProgramParameter(_,37297)),X},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=sp++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=I,this.fragmentShader=A,this}var mp=0,cl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new hl(e),t.set(e,n)),n}},hl=class{constructor(e){this.id=mp++,this.code=e,this.usedTimes=0}};function gp(r,e,t,n,i,s,a){let o=new aa,l=new cl,c=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(f){return c.add(f),f===0?"uv":`uv${f}`}return{getParameters:function(f,g,v,y,x){let I=y.fog,A=x.geometry,F=f.isMeshStandardMaterial?y.environment:null,z=(f.isMeshStandardMaterial?t:e).get(f.envMap||F),P=z&&z.mapping===Ta?z.image.height:null,X=m[f.type];f.precision!==null&&(p=i.getMaxPrecision(f.precision),p!==f.precision&&console.warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let H=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,Y=H!==void 0?H.length:0,U,G,N,Z,j=0;if(A.morphAttributes.position!==void 0&&(j=1),A.morphAttributes.normal!==void 0&&(j=2),A.morphAttributes.color!==void 0&&(j=3),X){let Be=An[X];U=Be.vertexShader,G=Be.fragmentShader}else U=f.vertexShader,G=f.fragmentShader,l.update(f),N=l.getVertexShaderID(f),Z=l.getFragmentShaderID(f);let W=r.getRenderTarget(),le=r.state.buffers.depth.getReversed(),fe=x.isInstancedMesh===!0,$=x.isBatchedMesh===!0,ie=!!f.map,re=!!f.matcap,ge=!!z,ce=!!f.aoMap,w=!!f.lightMap,b=!!f.bumpMap,T=!!f.normalMap,L=!!f.displacementMap,R=!!f.emissiveMap,D=!!f.metalnessMap,M=!!f.roughnessMap,C=f.anisotropy>0,V=f.clearcoat>0,ee=f.dispersion>0,B=f.iridescence>0,ne=f.sheen>0,Q=f.transmission>0,te=C&&!!f.anisotropyMap,me=V&&!!f.clearcoatMap,Se=V&&!!f.clearcoatNormalMap,Me=V&&!!f.clearcoatRoughnessMap,Pe=B&&!!f.iridescenceMap,he=B&&!!f.iridescenceThicknessMap,ke=ne&&!!f.sheenColorMap,we=ne&&!!f.sheenRoughnessMap,Ue=!!f.specularMap,Ae=!!f.specularColorMap,De=!!f.specularIntensityMap,ve=Q&&!!f.transmissionMap,ze=Q&&!!f.thicknessMap,tt=!!f.gradientMap,Vt=!!f.alphaMap,Re=f.alphaTest>0,oe=!!f.alphaHash,ue=!!f.extensions,_e=0;f.toneMapped&&(W!==null&&W.isXRRenderTarget!==!0||(_e=r.toneMapping));let O={shaderID:X,shaderType:f.type,shaderName:f.name,vertexShader:U,fragmentShader:G,defines:f.defines,customVertexShaderID:N,customFragmentShaderID:Z,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:$,batchingColor:$&&x._colorsTexture!==null,instancing:fe,instancingColor:fe&&x.instanceColor!==null,instancingMorph:fe&&x.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:W===null?r.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:Mr,alphaToCoverage:!!f.alphaToCoverage,map:ie,matcap:re,envMap:ge,envMapMode:ge&&z.mapping,envMapCubeUVHeight:P,aoMap:ce,lightMap:w,bumpMap:b,normalMap:T,displacementMap:u&&L,emissiveMap:R,normalMapObjectSpace:T&&f.normalMapType===1,normalMapTangentSpace:T&&f.normalMapType===0,metalnessMap:D,roughnessMap:M,anisotropy:C,anisotropyMap:te,clearcoat:V,clearcoatMap:me,clearcoatNormalMap:Se,clearcoatRoughnessMap:Me,dispersion:ee,iridescence:B,iridescenceMap:Pe,iridescenceThicknessMap:he,sheen:ne,sheenColorMap:ke,sheenRoughnessMap:we,specularMap:Ue,specularColorMap:Ae,specularIntensityMap:De,transmission:Q,transmissionMap:ve,thicknessMap:ze,gradientMap:tt,opaque:f.transparent===!1&&f.blending===1&&f.alphaToCoverage===!1,alphaMap:Vt,alphaTest:Re,alphaHash:oe,combine:f.combine,mapUv:ie&&_(f.map.channel),aoMapUv:ce&&_(f.aoMap.channel),lightMapUv:w&&_(f.lightMap.channel),bumpMapUv:b&&_(f.bumpMap.channel),normalMapUv:T&&_(f.normalMap.channel),displacementMapUv:L&&_(f.displacementMap.channel),emissiveMapUv:R&&_(f.emissiveMap.channel),metalnessMapUv:D&&_(f.metalnessMap.channel),roughnessMapUv:M&&_(f.roughnessMap.channel),anisotropyMapUv:te&&_(f.anisotropyMap.channel),clearcoatMapUv:me&&_(f.clearcoatMap.channel),clearcoatNormalMapUv:Se&&_(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&_(f.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&_(f.iridescenceMap.channel),iridescenceThicknessMapUv:he&&_(f.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&_(f.sheenColorMap.channel),sheenRoughnessMapUv:we&&_(f.sheenRoughnessMap.channel),specularMapUv:Ue&&_(f.specularMap.channel),specularColorMapUv:Ae&&_(f.specularColorMap.channel),specularIntensityMapUv:De&&_(f.specularIntensityMap.channel),transmissionMapUv:ve&&_(f.transmissionMap.channel),thicknessMapUv:ze&&_(f.thicknessMap.channel),alphaMapUv:Vt&&_(f.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(T||C),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:x.isPoints===!0&&!!A.attributes.uv&&(ie||Vt),fog:!!I,useFog:f.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:f.flatShading===!0,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:le,skinning:x.isSkinnedMesh===!0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:j,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:f.dithering,shadowMapEnabled:r.shadowMap.enabled&&v.length>0,shadowMapType:r.shadowMap.type,toneMapping:_e,decodeVideoTexture:ie&&f.map.isVideoTexture===!0&&rt.getTransfer(f.map.colorSpace)===vt,decodeVideoTextureEmissive:R&&f.emissiveMap.isVideoTexture===!0&&rt.getTransfer(f.emissiveMap.colorSpace)===vt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===2,flipSided:f.side===1,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:ue&&f.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&f.extensions.multiDraw===!0||$)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return O.vertexUv1s=c.has(1),O.vertexUv2s=c.has(2),O.vertexUv3s=c.has(3),c.clear(),O},getProgramCacheKey:function(f){let g=[];if(f.shaderID?g.push(f.shaderID):(g.push(f.customVertexShaderID),g.push(f.customFragmentShaderID)),f.defines!==void 0)for(let v in f.defines)g.push(v),g.push(f.defines[v]);return f.isRawShaderMaterial===!1&&((function(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapCubeUVHeight),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.morphAttributeCount),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbes),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)})(g,f),(function(v,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),v.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),v.push(o.mask)})(g,f),g.push(r.outputColorSpace)),g.push(f.customProgramCacheKey),g.join()},getUniforms:function(f){let g=m[f.type],v;if(g){let y=An[g];v=nd.clone(y.uniforms)}else v=f.uniforms;return v},acquireProgram:function(f,g){let v;for(let y=0,x=h.length;y<x;y++){let I=h[y];if(I.cacheKey===g){v=I,++v.usedTimes;break}}return v===void 0&&(v=new fp(r,g,f,s),h.push(v)),v},releaseProgram:function(f){if(--f.usedTimes==0){let g=h.indexOf(f);h[g]=h[h.length-1],h.pop(),f.destroy()}},releaseShaderCache:function(f){l.remove(f)},programs:h,dispose:function(){l.dispose()}}}function vp(){let r=new WeakMap;return{has:function(e){return r.has(e)},get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,n){r.get(e)[t]=n},dispose:function(){r=new WeakMap}}}function yp(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function lh(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function ch(){let r=[],e=0,t=[],n=[],i=[];function s(a,o,l,c,h,d){let u=r[e];return u===void 0?(u={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:d},r[e]=u):(u.id=a.id,u.object=a,u.geometry=o,u.material=l,u.groupOrder=c,u.renderOrder=a.renderOrder,u.z=h,u.group=d),e++,u}return{opaque:t,transmissive:n,transparent:i,init:function(){e=0,t.length=0,n.length=0,i.length=0},push:function(a,o,l,c,h,d){let u=s(a,o,l,c,h,d);l.transmission>0?n.push(u):l.transparent===!0?i.push(u):t.push(u)},unshift:function(a,o,l,c,h,d){let u=s(a,o,l,c,h,d);l.transmission>0?n.unshift(u):l.transparent===!0?i.unshift(u):t.unshift(u)},finish:function(){for(let a=e,o=r.length;a<o;a++){let l=r[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||yp),n.length>1&&n.sort(o||lh),i.length>1&&i.sort(o||lh)}}}function _p(){let r=new WeakMap;return{get:function(e,t){let n=r.get(e),i;return n===void 0?(i=new ch,r.set(e,[i])):t>=n.length?(i=new ch,n.push(i)):i=n[t],i},dispose:function(){r=new WeakMap}}}function xp(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new E,color:new We};break;case"SpotLight":t={position:new E,direction:new E,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new E,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new E,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new E,halfWidth:new E,halfHeight:new E}}return r[e.id]=t,t}}}var Mp=0;function bp(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Sp(r){let e=new xp,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new E);let i=new E,s=new Ke,a=new Ke;return{setup:function(o){let l=0,c=0,h=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let d=0,u=0,p=0,m=0,_=0,f=0,g=0,v=0,y=0,x=0,I=0;o.sort(bp);for(let F=0,z=o.length;F<z;F++){let P=o[F],X=P.color,H=P.intensity,Y=P.distance,U=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)l+=X.r*H,c+=X.g*H,h+=X.b*H;else if(P.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(P.sh.coefficients[G],H);I++}else if(P.isDirectionalLight){let G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let N=P.shadow,Z=t.get(P);Z.shadowIntensity=N.intensity,Z.shadowBias=N.bias,Z.shadowNormalBias=N.normalBias,Z.shadowRadius=N.radius,Z.shadowMapSize=N.mapSize,n.directionalShadow[d]=Z,n.directionalShadowMap[d]=U,n.directionalShadowMatrix[d]=P.shadow.matrix,f++}n.directional[d]=G,d++}else if(P.isSpotLight){let G=e.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(X).multiplyScalar(H),G.distance=Y,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,n.spot[p]=G;let N=P.shadow;if(P.map&&(n.spotLightMap[y]=P.map,y++,N.updateMatrices(P),P.castShadow&&x++),n.spotLightMatrix[p]=N.matrix,P.castShadow){let Z=t.get(P);Z.shadowIntensity=N.intensity,Z.shadowBias=N.bias,Z.shadowNormalBias=N.normalBias,Z.shadowRadius=N.radius,Z.shadowMapSize=N.mapSize,n.spotShadow[p]=Z,n.spotShadowMap[p]=U,v++}p++}else if(P.isRectAreaLight){let G=e.get(P);G.color.copy(X).multiplyScalar(H),G.halfWidth.set(.5*P.width,0,0),G.halfHeight.set(0,.5*P.height,0),n.rectArea[m]=G,m++}else if(P.isPointLight){let G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){let N=P.shadow,Z=t.get(P);Z.shadowIntensity=N.intensity,Z.shadowBias=N.bias,Z.shadowNormalBias=N.normalBias,Z.shadowRadius=N.radius,Z.shadowMapSize=N.mapSize,Z.shadowCameraNear=N.camera.near,Z.shadowCameraFar=N.camera.far,n.pointShadow[u]=Z,n.pointShadowMap[u]=U,n.pointShadowMatrix[u]=P.shadow.matrix,g++}n.point[u]=G,u++}else if(P.isHemisphereLight){let G=e.get(P);G.skyColor.copy(P.color).multiplyScalar(H),G.groundColor.copy(P.groundColor).multiplyScalar(H),n.hemi[_]=G,_++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=be.LTC_FLOAT_1,n.rectAreaLTC2=be.LTC_FLOAT_2):(n.rectAreaLTC1=be.LTC_HALF_1,n.rectAreaLTC2=be.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let A=n.hash;A.directionalLength===d&&A.pointLength===u&&A.spotLength===p&&A.rectAreaLength===m&&A.hemiLength===_&&A.numDirectionalShadows===f&&A.numPointShadows===g&&A.numSpotShadows===v&&A.numSpotMaps===y&&A.numLightProbes===I||(n.directional.length=d,n.spot.length=p,n.rectArea.length=m,n.point.length=u,n.hemi.length=_,n.directionalShadow.length=f,n.directionalShadowMap.length=f,n.pointShadow.length=g,n.pointShadowMap.length=g,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=f,n.pointShadowMatrix.length=g,n.spotLightMatrix.length=v+y-x,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=x,n.numLightProbes=I,A.directionalLength=d,A.pointLength=u,A.spotLength=p,A.rectAreaLength=m,A.hemiLength=_,A.numDirectionalShadows=f,A.numPointShadows=g,A.numSpotShadows=v,A.numSpotMaps=y,A.numLightProbes=I,n.version=Mp++)},setupView:function(o,l){let c=0,h=0,d=0,u=0,p=0,m=l.matrixWorldInverse;for(let _=0,f=o.length;_<f;_++){let g=o[_];if(g.isDirectionalLight){let v=n.directional[c];v.direction.setFromMatrixPosition(g.matrixWorld),i.setFromMatrixPosition(g.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),c++}else if(g.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(g.matrixWorld),i.setFromMatrixPosition(g.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),d++}else if(g.isRectAreaLight){let v=n.rectArea[u];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(m),a.identity(),s.copy(g.matrixWorld),s.premultiply(m),a.extractRotation(s),v.halfWidth.set(.5*g.width,0,0),v.halfHeight.set(0,.5*g.height,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),u++}else if(g.isPointLight){let v=n.point[h];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(m),h++}else if(g.isHemisphereLight){let v=n.hemi[p];v.direction.setFromMatrixPosition(g.matrixWorld),v.direction.transformDirection(m),p++}}},state:n}}function hh(r){let e=new Sp(r),t=[],n=[],i={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){i.camera=s,t.length=0,n.length=0},state:i,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){n.push(s)}}}function wp(r){let e=new WeakMap;return{get:function(t,n=0){let i=e.get(t),s;return i===void 0?(s=new hh(r),e.set(t,[s])):n>=i.length?(s=new hh(r),i.push(s)):s=i[n],s},dispose:function(){e=new WeakMap}}}var ul=class extends di{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},dl=class extends di{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Tp(r,e,t){let n=new pr,i=new pe,s=new pe,a=new ct,o=new ul({depthPacking:3201}),l=new dl,c={},h=t.maxTextureSize,d={[cu]:1,[Vl]:0,[Wl]:2},u=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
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
}`}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let m=new It;m.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ht(m,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let g=this.type;function v(A,F){let z=e.update(_);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Kn(i.x,i.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,r.setRenderTarget(A.mapPass),r.clear(),r.renderBufferDirect(F,null,z,u,_,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,r.setRenderTarget(A.map),r.clear(),r.renderBufferDirect(F,null,z,p,_,null)}function y(A,F,z,P){let X=null,H=z.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(H!==void 0)X=H;else if(X=z.isPointLight===!0?l:o,r.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0){let Y=X.uuid,U=F.uuid,G=c[Y];G===void 0&&(G={},c[Y]=G);let N=G[U];N===void 0&&(N=X.clone(),G[U]=N,F.addEventListener("dispose",I)),X=N}return X.visible=F.visible,X.wireframe=F.wireframe,X.side=P===3?F.shadowSide!==null?F.shadowSide:F.side:F.shadowSide!==null?F.shadowSide:d[F.side],X.alphaMap=F.alphaMap,X.alphaTest=F.alphaTest,X.map=F.map,X.clipShadows=F.clipShadows,X.clippingPlanes=F.clippingPlanes,X.clipIntersection=F.clipIntersection,X.displacementMap=F.displacementMap,X.displacementScale=F.displacementScale,X.displacementBias=F.displacementBias,X.wireframeLinewidth=F.wireframeLinewidth,X.linewidth=F.linewidth,z.isPointLight===!0&&X.isMeshDistanceMaterial===!0&&(r.properties.get(X).light=z),X}function x(A,F,z,P,X){if(A.visible===!1)return;if(A.layers.test(F.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&X===3)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,A.matrixWorld);let Y=e.update(A),U=A.material;if(Array.isArray(U)){let G=Y.groups;for(let N=0,Z=G.length;N<Z;N++){let j=G[N],W=U[j.materialIndex];if(W&&W.visible){let le=y(A,W,P,X);A.onBeforeShadow(r,A,F,z,Y,le,j),r.renderBufferDirect(z,null,Y,le,A,j),A.onAfterShadow(r,A,F,z,Y,le,j)}}}else if(U.visible){let G=y(A,U,P,X);A.onBeforeShadow(r,A,F,z,Y,G,null),r.renderBufferDirect(z,null,Y,G,A,null),A.onAfterShadow(r,A,F,z,Y,G,null)}}let H=A.children;for(let Y=0,U=H.length;Y<U;Y++)x(H[Y],F,z,P,X)}function I(A){A.target.removeEventListener("dispose",I);for(let F in c){let z=c[F],P=A.target.uuid;P in z&&(z[P].dispose(),delete z[P])}}this.render=function(A,F,z){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||A.length===0)return;let P=r.getRenderTarget(),X=r.getActiveCubeFace(),H=r.getActiveMipmapLevel(),Y=r.state;Y.setBlending(0),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let U=g!==3&&this.type===3,G=g===3&&this.type!==3;for(let N=0,Z=A.length;N<Z;N++){let j=A[N],W=j.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);let le=W.getFrameExtents();if(i.multiply(le),s.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/le.x),i.x=s.x*le.x,W.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/le.y),i.y=s.y*le.y,W.mapSize.y=s.y)),W.map===null||U===!0||G===!0){let $=this.type!==3?{minFilter:Sn,magFilter:Sn}:{};W.map!==null&&W.map.dispose(),W.map=new Kn(i.x,i.y,$),W.map.texture.name=j.name+".shadowMap",W.camera.updateProjectionMatrix()}r.setRenderTarget(W.map),r.clear();let fe=W.getViewportCount();for(let $=0;$<fe;$++){let ie=W.getViewport($);a.set(s.x*ie.x,s.y*ie.y,s.x*ie.z,s.y*ie.w),Y.viewport(a),W.updateMatrices(j,$),n=W.getFrustum(),x(F,z,W.camera,j,this.type)}W.isPointLightShadow!==!0&&this.type===3&&v(W,z),W.needsUpdate=!1}g=this.type,f.needsUpdate=!1,r.setRenderTarget(P,X,H)}}var Ep={[Tu]:1,[Au]:6,[Cu]:7,[Ru]:5,[Eu]:0,[Pu]:2,[Lu]:4,[Iu]:3};function Ap(r,e){let t=new function(){let M=!1,C=new ct,V=null,ee=new ct(0,0,0,0);return{setMask:function(B){V===B||M||(r.colorMask(B,B,B,B),V=B)},setLocked:function(B){M=B},setClear:function(B,ne,Q,te,me){me===!0&&(B*=te,ne*=te,Q*=te),C.set(B,ne,Q,te),ee.equals(C)===!1&&(r.clearColor(B,ne,Q,te),ee.copy(C))},reset:function(){M=!1,V=null,ee.set(-1,0,0,0)}}},n=new function(){let M=!1,C=!1,V=null,ee=null,B=null;return{setReversed:function(ne){if(C!==ne){let Q=e.get("EXT_clip_control");C?Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.ZERO_TO_ONE_EXT):Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.NEGATIVE_ONE_TO_ONE_EXT);let te=B;B=null,this.setClear(te)}C=ne},getReversed:function(){return C},setTest:function(ne){ne?ge(r.DEPTH_TEST):ce(r.DEPTH_TEST)},setMask:function(ne){V===ne||M||(r.depthMask(ne),V=ne)},setFunc:function(ne){if(C&&(ne=Ep[ne]),ee!==ne){switch(ne){case 0:r.depthFunc(r.NEVER);break;case 1:r.depthFunc(r.ALWAYS);break;case 2:r.depthFunc(r.LESS);break;case 3:default:r.depthFunc(r.LEQUAL);break;case 4:r.depthFunc(r.EQUAL);break;case 5:r.depthFunc(r.GEQUAL);break;case 6:r.depthFunc(r.GREATER);break;case 7:r.depthFunc(r.NOTEQUAL)}ee=ne}},setLocked:function(ne){M=ne},setClear:function(ne){B!==ne&&(C&&(ne=1-ne),r.clearDepth(ne),B=ne)},reset:function(){M=!1,V=null,ee=null,B=null,C=!1}}},i=new function(){let M=!1,C=null,V=null,ee=null,B=null,ne=null,Q=null,te=null,me=null;return{setTest:function(Se){M||(Se?ge(r.STENCIL_TEST):ce(r.STENCIL_TEST))},setMask:function(Se){C===Se||M||(r.stencilMask(Se),C=Se)},setFunc:function(Se,Me,Pe){V===Se&&ee===Me&&B===Pe||(r.stencilFunc(Se,Me,Pe),V=Se,ee=Me,B=Pe)},setOp:function(Se,Me,Pe){ne===Se&&Q===Me&&te===Pe||(r.stencilOp(Se,Me,Pe),ne=Se,Q=Me,te=Pe)},setLocked:function(Se){M=Se},setClear:function(Se){me!==Se&&(r.clearStencil(Se),me=Se)},reset:function(){M=!1,C=null,V=null,ee=null,B=null,ne=null,Q=null,te=null,me=null}}},s=new WeakMap,a=new WeakMap,o={},l={},c=new WeakMap,h=[],d=null,u=!1,p=null,m=null,_=null,f=null,g=null,v=null,y=null,x=new We(0,0,0),I=0,A=!1,F=null,z=null,P=null,X=null,H=null,Y=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,G=0,N=r.getParameter(r.VERSION);N.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(N)[1]),U=G>=1):N.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),U=G>=2);let Z=null,j={},W=r.getParameter(r.SCISSOR_BOX),le=r.getParameter(r.VIEWPORT),fe=new ct().fromArray(W),$=new ct().fromArray(le);function ie(M,C,V,ee){let B=new Uint8Array(4),ne=r.createTexture();r.bindTexture(M,ne),r.texParameteri(M,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(M,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Q=0;Q<V;Q++)M===r.TEXTURE_3D||M===r.TEXTURE_2D_ARRAY?r.texImage3D(C,0,r.RGBA,1,1,ee,0,r.RGBA,r.UNSIGNED_BYTE,B):r.texImage2D(C+Q,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,B);return ne}let re={};function ge(M){o[M]!==!0&&(r.enable(M),o[M]=!0)}function ce(M){o[M]!==!1&&(r.disable(M),o[M]=!1)}re[r.TEXTURE_2D]=ie(r.TEXTURE_2D,r.TEXTURE_2D,1),re[r.TEXTURE_CUBE_MAP]=ie(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[r.TEXTURE_2D_ARRAY]=ie(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),re[r.TEXTURE_3D]=ie(r.TEXTURE_3D,r.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),i.setClear(0),ge(r.DEPTH_TEST),n.setFunc(3),L(!1),R(1),ge(r.CULL_FACE),T(0);let w={[Ti]:r.FUNC_ADD,[hu]:r.FUNC_SUBTRACT,[uu]:r.FUNC_REVERSE_SUBTRACT};w[103]=r.MIN,w[104]=r.MAX;let b={[du]:r.ZERO,[pu]:r.ONE,[fu]:r.SRC_COLOR,[_o]:r.SRC_ALPHA,[xu]:r.SRC_ALPHA_SATURATE,[yu]:r.DST_COLOR,[gu]:r.DST_ALPHA,[mu]:r.ONE_MINUS_SRC_COLOR,[xo]:r.ONE_MINUS_SRC_ALPHA,[_u]:r.ONE_MINUS_DST_COLOR,[vu]:r.ONE_MINUS_DST_ALPHA,[Mu]:r.CONSTANT_COLOR,[bu]:r.ONE_MINUS_CONSTANT_COLOR,[Su]:r.CONSTANT_ALPHA,[wu]:r.ONE_MINUS_CONSTANT_ALPHA};function T(M,C,V,ee,B,ne,Q,te,me,Se){if(M!==0){if(u===!1&&(ge(r.BLEND),u=!0),M===5)B=B||C,ne=ne||V,Q=Q||ee,C===m&&B===g||(r.blendEquationSeparate(w[C],w[B]),m=C,g=B),V===_&&ee===f&&ne===v&&Q===y||(r.blendFuncSeparate(b[V],b[ee],b[ne],b[Q]),_=V,f=ee,v=ne,y=Q),te.equals(x)!==!1&&me===I||(r.blendColor(te.r,te.g,te.b,me),x.copy(te),I=me),p=M,A=!1;else if(M!==p||Se!==A){if(m===Ti&&g===Ti||(r.blendEquation(r.FUNC_ADD),m=Ti,g=Ti),Se)switch(M){case 1:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.ONE,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",M)}else switch(M){case 1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",M)}_=null,f=null,v=null,y=null,x.set(0,0,0),I=0,p=M,A=Se}}else u===!0&&(ce(r.BLEND),u=!1)}function L(M){F!==M&&(M?r.frontFace(r.CW):r.frontFace(r.CCW),F=M)}function R(M){M!==0?(ge(r.CULL_FACE),M!==z&&(M===1?r.cullFace(r.BACK):M===2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ce(r.CULL_FACE),z=M}function D(M,C,V){M?(ge(r.POLYGON_OFFSET_FILL),X===C&&H===V||(r.polygonOffset(C,V),X=C,H=V)):ce(r.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:i},enable:ge,disable:ce,bindFramebuffer:function(M,C){return l[M]!==C&&(r.bindFramebuffer(M,C),l[M]=C,M===r.DRAW_FRAMEBUFFER&&(l[r.FRAMEBUFFER]=C),M===r.FRAMEBUFFER&&(l[r.DRAW_FRAMEBUFFER]=C),!0)},drawBuffers:function(M,C){let V=h,ee=!1;if(M){V=c.get(C),V===void 0&&(V=[],c.set(C,V));let B=M.textures;if(V.length!==B.length||V[0]!==r.COLOR_ATTACHMENT0){for(let ne=0,Q=B.length;ne<Q;ne++)V[ne]=r.COLOR_ATTACHMENT0+ne;V.length=B.length,ee=!0}}else V[0]!==r.BACK&&(V[0]=r.BACK,ee=!0);ee&&r.drawBuffers(V)},useProgram:function(M){return d!==M&&(r.useProgram(M),d=M,!0)},setBlending:T,setMaterial:function(M,C){M.side===2?ce(r.CULL_FACE):ge(r.CULL_FACE);let V=M.side===1;C&&(V=!V),L(V),M.blending===1&&M.transparent===!1?T(0):T(M.blending,M.blendEquation,M.blendSrc,M.blendDst,M.blendEquationAlpha,M.blendSrcAlpha,M.blendDstAlpha,M.blendColor,M.blendAlpha,M.premultipliedAlpha),n.setFunc(M.depthFunc),n.setTest(M.depthTest),n.setMask(M.depthWrite),t.setMask(M.colorWrite);let ee=M.stencilWrite;i.setTest(ee),ee&&(i.setMask(M.stencilWriteMask),i.setFunc(M.stencilFunc,M.stencilRef,M.stencilFuncMask),i.setOp(M.stencilFail,M.stencilZFail,M.stencilZPass)),D(M.polygonOffset,M.polygonOffsetFactor,M.polygonOffsetUnits),M.alphaToCoverage===!0?ge(r.SAMPLE_ALPHA_TO_COVERAGE):ce(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:L,setCullFace:R,setLineWidth:function(M){M!==P&&(U&&r.lineWidth(M),P=M)},setPolygonOffset:D,setScissorTest:function(M){M?ge(r.SCISSOR_TEST):ce(r.SCISSOR_TEST)},activeTexture:function(M){M===void 0&&(M=r.TEXTURE0+Y-1),Z!==M&&(r.activeTexture(M),Z=M)},bindTexture:function(M,C,V){V===void 0&&(V=Z===null?r.TEXTURE0+Y-1:Z);let ee=j[V];ee===void 0&&(ee={type:void 0,texture:void 0},j[V]=ee),ee.type===M&&ee.texture===C||(Z!==V&&(r.activeTexture(V),Z=V),r.bindTexture(M,C||re[M]),ee.type=M,ee.texture=C)},unbindTexture:function(){let M=j[Z];M!==void 0&&M.type!==void 0&&(r.bindTexture(M.type,null),M.type=void 0,M.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexImage3D:function(){try{r.compressedTexImage3D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texImage2D:function(){try{r.texImage2D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texImage3D:function(){try{r.texImage3D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},updateUBOMapping:function(M,C){let V=a.get(C);V===void 0&&(V=new WeakMap,a.set(C,V));let ee=V.get(M);ee===void 0&&(ee=r.getUniformBlockIndex(C,M.name),V.set(M,ee))},uniformBlockBinding:function(M,C){let V=a.get(C).get(M);s.get(C)!==V&&(r.uniformBlockBinding(C,V,M.__bindingPointIndex),s.set(C,V))},texStorage2D:function(){try{r.texStorage2D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texStorage3D:function(){try{r.texStorage3D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texSubImage2D:function(){try{r.texSubImage2D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texSubImage3D:function(){try{r.texSubImage3D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},scissor:function(M){fe.equals(M)===!1&&(r.scissor(M.x,M.y,M.z,M.w),fe.copy(M))},viewport:function(M){$.equals(M)===!1&&(r.viewport(M.x,M.y,M.z,M.w),$.copy(M))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),n.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),o={},Z=null,j={},l={},c=new WeakMap,h=[],d=null,u=!1,p=null,m=null,_=null,f=null,g=null,v=null,y=null,x=new We(0,0,0),I=0,A=!1,F=null,z=null,P=null,X=null,H=null,fe.set(0,0,r.canvas.width,r.canvas.height),$.set(0,0,r.canvas.width,r.canvas.height),t.reset(),n.reset(),i.reset()}}}function uh(r,e,t,n){let i=(function(s){switch(s){case hi:case Eh:return{byteLength:1,components:1};case Gr:case Ah:case rs:return{byteLength:2,components:1};case jl:case Yl:return{byteLength:2,components:4};case Ri:case ql:case Yn:return{byteLength:4,components:1};case Rh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(n);switch(t){case Ch:case Ph:return r*e;case Lh:return r*e*2;case Uh:case Zl:return r*e/i.components*i.byteLength;case Dh:case Jl:return r*e*2/i.components*i.byteLength;case Ih:return r*e*3/i.components*i.byteLength;case Cn:case Kl:return r*e*4/i.components*i.byteLength;case Zs:case Js:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Ks:case $s:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Eo:case Ro:return Math.max(r,16)*Math.max(e,8)/4;case To:case Ao:return Math.max(r,8)*Math.max(e,8)/2;case Co:case Io:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Po:case Lo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Uo:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Do:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case No:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case ko:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Oo:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Fo:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Bo:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case zo:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Ho:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Go:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Vo:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Wo:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Xo:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Qs:case qo:case jo:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Nh:case Yo:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Zo:case Jo:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Rp(r,e,t,n,i,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new pe,h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,b){return p?new OffscreenCanvas(w,b):ia("canvas")}function _(w,b,T){let L=1,R=ce(w);if((R.width>T||R.height>T)&&(L=T/Math.max(R.width,R.height)),L<1){if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let D=Math.floor(L*R.width),M=Math.floor(L*R.height);d===void 0&&(d=m(D,M));let C=b?m(D,M):d;return C.width=D,C.height=M,C.getContext("2d").drawImage(w,0,0,D,M),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+R.width+"x"+R.height+") to ("+D+"x"+M+")."),C}return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+R.width+"x"+R.height+")."),w}return w}function f(w){return w.generateMipmaps}function g(w){r.generateMipmap(w)}function v(w){return w.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?r.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(w,b,T,L,R=!1){if(w!==null){if(r[w]!==void 0)return r[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let D=b;if(b===r.RED&&(T===r.FLOAT&&(D=r.R32F),T===r.HALF_FLOAT&&(D=r.R16F),T===r.UNSIGNED_BYTE&&(D=r.R8)),b===r.RED_INTEGER&&(T===r.UNSIGNED_BYTE&&(D=r.R8UI),T===r.UNSIGNED_SHORT&&(D=r.R16UI),T===r.UNSIGNED_INT&&(D=r.R32UI),T===r.BYTE&&(D=r.R8I),T===r.SHORT&&(D=r.R16I),T===r.INT&&(D=r.R32I)),b===r.RG&&(T===r.FLOAT&&(D=r.RG32F),T===r.HALF_FLOAT&&(D=r.RG16F),T===r.UNSIGNED_BYTE&&(D=r.RG8)),b===r.RG_INTEGER&&(T===r.UNSIGNED_BYTE&&(D=r.RG8UI),T===r.UNSIGNED_SHORT&&(D=r.RG16UI),T===r.UNSIGNED_INT&&(D=r.RG32UI),T===r.BYTE&&(D=r.RG8I),T===r.SHORT&&(D=r.RG16I),T===r.INT&&(D=r.RG32I)),b===r.RGB_INTEGER&&(T===r.UNSIGNED_BYTE&&(D=r.RGB8UI),T===r.UNSIGNED_SHORT&&(D=r.RGB16UI),T===r.UNSIGNED_INT&&(D=r.RGB32UI),T===r.BYTE&&(D=r.RGB8I),T===r.SHORT&&(D=r.RGB16I),T===r.INT&&(D=r.RGB32I)),b===r.RGBA_INTEGER&&(T===r.UNSIGNED_BYTE&&(D=r.RGBA8UI),T===r.UNSIGNED_SHORT&&(D=r.RGBA16UI),T===r.UNSIGNED_INT&&(D=r.RGBA32UI),T===r.BYTE&&(D=r.RGBA8I),T===r.SHORT&&(D=r.RGBA16I),T===r.INT&&(D=r.RGBA32I)),b===r.RGB&&T===r.UNSIGNED_INT_5_9_9_9_REV&&(D=r.RGB9_E5),b===r.RGBA){let M=R?Ea:rt.getTransfer(L);T===r.FLOAT&&(D=r.RGBA32F),T===r.HALF_FLOAT&&(D=r.RGBA16F),T===r.UNSIGNED_BYTE&&(D=M===vt?r.SRGB8_ALPHA8:r.RGBA8),T===r.UNSIGNED_SHORT_4_4_4_4&&(D=r.RGBA4),T===r.UNSIGNED_SHORT_5_5_5_1&&(D=r.RGB5_A1)}return D!==r.R16F&&D!==r.R32F&&D!==r.RG16F&&D!==r.RG32F&&D!==r.RGBA16F&&D!==r.RGBA32F||e.get("EXT_color_buffer_float"),D}function x(w,b){let T;return w?b===null||b===Ri||b===lr?T=r.DEPTH24_STENCIL8:b===Yn?T=r.DEPTH32F_STENCIL8:b===Gr&&(T=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ri||b===lr?T=r.DEPTH_COMPONENT24:b===Yn?T=r.DEPTH_COMPONENT32F:b===Gr&&(T=r.DEPTH_COMPONENT16),T}function I(w,b){return f(w)===!0||w.isFramebufferTexture&&w.minFilter!==Sn&&w.minFilter!==jn?Math.log2(Math.max(b.width,b.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?b.mipmaps.length:1}function A(w){let b=w.target;b.removeEventListener("dispose",A),(function(T){let L=n.get(T);if(L.__webglInit===void 0)return;let R=T.source,D=u.get(R);if(D){let M=D[L.__cacheKey];M.usedTimes--,M.usedTimes===0&&z(T),Object.keys(D).length===0&&u.delete(R)}n.remove(T)})(b),b.isVideoTexture&&h.delete(b)}function F(w){let b=w.target;b.removeEventListener("dispose",F),(function(T){let L=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let D=0;D<6;D++){if(Array.isArray(L.__webglFramebuffer[D]))for(let M=0;M<L.__webglFramebuffer[D].length;M++)r.deleteFramebuffer(L.__webglFramebuffer[D][M]);else r.deleteFramebuffer(L.__webglFramebuffer[D]);L.__webglDepthbuffer&&r.deleteRenderbuffer(L.__webglDepthbuffer[D])}else{if(Array.isArray(L.__webglFramebuffer))for(let D=0;D<L.__webglFramebuffer.length;D++)r.deleteFramebuffer(L.__webglFramebuffer[D]);else r.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&r.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&r.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let D=0;D<L.__webglColorRenderbuffer.length;D++)L.__webglColorRenderbuffer[D]&&r.deleteRenderbuffer(L.__webglColorRenderbuffer[D]);L.__webglDepthRenderbuffer&&r.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let R=T.textures;for(let D=0,M=R.length;D<M;D++){let C=n.get(R[D]);C.__webglTexture&&(r.deleteTexture(C.__webglTexture),a.memory.textures--),n.remove(R[D])}n.remove(T)})(b)}function z(w){let b=n.get(w);r.deleteTexture(b.__webglTexture);let T=w.source;delete u.get(T)[b.__cacheKey],a.memory.textures--}let P=0;function X(w,b){let T=n.get(w);if(w.isVideoTexture&&(function(L){let R=a.render.frame;h.get(L)!==R&&(h.set(L,R),L.update())})(w),w.isRenderTargetTexture===!1&&w.version>0&&T.__version!==w.version){let L=w.image;if(L===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(L.complete!==!1)return void Z(T,w,b);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(r.TEXTURE_2D,T.__webglTexture,r.TEXTURE0+b)}let H={[So]:r.REPEAT,[Hr]:r.CLAMP_TO_EDGE,[wo]:r.MIRRORED_REPEAT},Y={[Sn]:r.NEAREST,[Uu]:r.NEAREST_MIPMAP_NEAREST,[ys]:r.NEAREST_MIPMAP_LINEAR,[jn]:r.LINEAR,[Na]:r.LINEAR_MIPMAP_NEAREST,[nr]:r.LINEAR_MIPMAP_LINEAR},U={[Du]:r.NEVER,[Hu]:r.ALWAYS,[Nu]:r.LESS,[Ou]:r.LEQUAL,[ku]:r.EQUAL,[zu]:r.GEQUAL,[Fu]:r.GREATER,[Bu]:r.NOTEQUAL};function G(w,b){if(b.type!==Yn||e.has("OES_texture_float_linear")!==!1||b.magFilter!==jn&&b.magFilter!==Na&&b.magFilter!==ys&&b.magFilter!==nr&&b.minFilter!==jn&&b.minFilter!==Na&&b.minFilter!==ys&&b.minFilter!==nr||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(w,r.TEXTURE_WRAP_S,H[b.wrapS]),r.texParameteri(w,r.TEXTURE_WRAP_T,H[b.wrapT]),w!==r.TEXTURE_3D&&w!==r.TEXTURE_2D_ARRAY||r.texParameteri(w,r.TEXTURE_WRAP_R,H[b.wrapR]),r.texParameteri(w,r.TEXTURE_MAG_FILTER,Y[b.magFilter]),r.texParameteri(w,r.TEXTURE_MIN_FILTER,Y[b.minFilter]),b.compareFunction&&(r.texParameteri(w,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(w,r.TEXTURE_COMPARE_FUNC,U[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Sn||b.minFilter!==ys&&b.minFilter!==nr||b.type===Yn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let T=e.get("EXT_texture_filter_anisotropic");r.texParameterf(w,T.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function N(w,b){let T=!1;w.__webglInit===void 0&&(w.__webglInit=!0,b.addEventListener("dispose",A));let L=b.source,R=u.get(L);R===void 0&&(R={},u.set(L,R));let D=(function(M){let C=[];return C.push(M.wrapS),C.push(M.wrapT),C.push(M.wrapR||0),C.push(M.magFilter),C.push(M.minFilter),C.push(M.anisotropy),C.push(M.internalFormat),C.push(M.format),C.push(M.type),C.push(M.generateMipmaps),C.push(M.premultiplyAlpha),C.push(M.flipY),C.push(M.unpackAlignment),C.push(M.colorSpace),C.join()})(b);if(D!==w.__cacheKey){R[D]===void 0&&(R[D]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,T=!0),R[D].usedTimes++;let M=R[w.__cacheKey];M!==void 0&&(R[w.__cacheKey].usedTimes--,M.usedTimes===0&&z(b)),w.__cacheKey=D,w.__webglTexture=R[D].texture}return T}function Z(w,b,T){let L=r.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(L=r.TEXTURE_2D_ARRAY),b.isData3DTexture&&(L=r.TEXTURE_3D);let R=N(w,b),D=b.source;t.bindTexture(L,w.__webglTexture,r.TEXTURE0+T);let M=n.get(D);if(D.version!==M.__version||R===!0){t.activeTexture(r.TEXTURE0+T);let C=rt.getPrimaries(rt.workingColorSpace),V=b.colorSpace===tr?null:rt.getPrimaries(b.colorSpace),ee=b.colorSpace===tr||C===V?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let B=_(b.image,!1,i.maxTextureSize);B=ge(b,B);let ne=s.convert(b.format,b.colorSpace),Q=s.convert(b.type),te,me=y(b.internalFormat,ne,Q,b.colorSpace,b.isVideoTexture);G(L,b);let Se=b.mipmaps,Me=b.isVideoTexture!==!0,Pe=M.__version===void 0||R===!0,he=D.dataReady,ke=I(b,B);if(b.isDepthTexture)me=x(b.format===cr,b.type),Pe&&(Me?t.texStorage2D(r.TEXTURE_2D,1,me,B.width,B.height):t.texImage2D(r.TEXTURE_2D,0,me,B.width,B.height,0,ne,Q,null));else if(b.isDataTexture)if(Se.length>0){Me&&Pe&&t.texStorage2D(r.TEXTURE_2D,ke,me,Se[0].width,Se[0].height);for(let we=0,Ue=Se.length;we<Ue;we++)te=Se[we],Me?he&&t.texSubImage2D(r.TEXTURE_2D,we,0,0,te.width,te.height,ne,Q,te.data):t.texImage2D(r.TEXTURE_2D,we,me,te.width,te.height,0,ne,Q,te.data);b.generateMipmaps=!1}else Me?(Pe&&t.texStorage2D(r.TEXTURE_2D,ke,me,B.width,B.height),he&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,B.width,B.height,ne,Q,B.data)):t.texImage2D(r.TEXTURE_2D,0,me,B.width,B.height,0,ne,Q,B.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Me&&Pe&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ke,me,Se[0].width,Se[0].height,B.depth);for(let we=0,Ue=Se.length;we<Ue;we++)if(te=Se[we],b.format!==Cn)if(ne!==null)if(Me){if(he)if(b.layerUpdates.size>0){let Ae=uh(te.width,te.height,b.format,b.type);for(let De of b.layerUpdates){let ve=te.data.subarray(De*Ae/te.data.BYTES_PER_ELEMENT,(De+1)*Ae/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,we,0,0,De,te.width,te.height,1,ne,ve)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,we,0,0,0,te.width,te.height,B.depth,ne,te.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,we,me,te.width,te.height,B.depth,0,te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?he&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,we,0,0,0,te.width,te.height,B.depth,ne,Q,te.data):t.texImage3D(r.TEXTURE_2D_ARRAY,we,me,te.width,te.height,B.depth,0,ne,Q,te.data)}else{Me&&Pe&&t.texStorage2D(r.TEXTURE_2D,ke,me,Se[0].width,Se[0].height);for(let we=0,Ue=Se.length;we<Ue;we++)te=Se[we],b.format!==Cn?ne!==null?Me?he&&t.compressedTexSubImage2D(r.TEXTURE_2D,we,0,0,te.width,te.height,ne,te.data):t.compressedTexImage2D(r.TEXTURE_2D,we,me,te.width,te.height,0,te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?he&&t.texSubImage2D(r.TEXTURE_2D,we,0,0,te.width,te.height,ne,Q,te.data):t.texImage2D(r.TEXTURE_2D,we,me,te.width,te.height,0,ne,Q,te.data)}else if(b.isDataArrayTexture)if(Me){if(Pe&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ke,me,B.width,B.height,B.depth),he)if(b.layerUpdates.size>0){let we=uh(B.width,B.height,b.format,b.type);for(let Ue of b.layerUpdates){let Ae=B.data.subarray(Ue*we/B.data.BYTES_PER_ELEMENT,(Ue+1)*we/B.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Ue,B.width,B.height,1,ne,Q,Ae)}b.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,B.width,B.height,B.depth,ne,Q,B.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,me,B.width,B.height,B.depth,0,ne,Q,B.data);else if(b.isData3DTexture)Me?(Pe&&t.texStorage3D(r.TEXTURE_3D,ke,me,B.width,B.height,B.depth),he&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,B.width,B.height,B.depth,ne,Q,B.data)):t.texImage3D(r.TEXTURE_3D,0,me,B.width,B.height,B.depth,0,ne,Q,B.data);else if(b.isFramebufferTexture){if(Pe)if(Me)t.texStorage2D(r.TEXTURE_2D,ke,me,B.width,B.height);else{let we=B.width,Ue=B.height;for(let Ae=0;Ae<ke;Ae++)t.texImage2D(r.TEXTURE_2D,Ae,me,we,Ue,0,ne,Q,null),we>>=1,Ue>>=1}}else if(Se.length>0){if(Me&&Pe){let we=ce(Se[0]);t.texStorage2D(r.TEXTURE_2D,ke,me,we.width,we.height)}for(let we=0,Ue=Se.length;we<Ue;we++)te=Se[we],Me?he&&t.texSubImage2D(r.TEXTURE_2D,we,0,0,ne,Q,te):t.texImage2D(r.TEXTURE_2D,we,me,ne,Q,te);b.generateMipmaps=!1}else if(Me){if(Pe){let we=ce(B);t.texStorage2D(r.TEXTURE_2D,ke,me,we.width,we.height)}he&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ne,Q,B)}else t.texImage2D(r.TEXTURE_2D,0,me,ne,Q,B);f(b)&&g(L),M.__version=D.version,b.onUpdate&&b.onUpdate(b)}w.__version=b.version}function j(w,b,T,L,R,D){let M=s.convert(T.format,T.colorSpace),C=s.convert(T.type),V=y(T.internalFormat,M,C,T.colorSpace),ee=n.get(b),B=n.get(T);if(B.__renderTarget=b,!ee.__hasExternalTextures){let ne=Math.max(1,b.width>>D),Q=Math.max(1,b.height>>D);R===r.TEXTURE_3D||R===r.TEXTURE_2D_ARRAY?t.texImage3D(R,D,V,ne,Q,b.depth,0,M,C,null):t.texImage2D(R,D,V,ne,Q,0,M,C,null)}t.bindFramebuffer(r.FRAMEBUFFER,w),re(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,L,R,B.__webglTexture,0,ie(b)):(R===r.TEXTURE_2D||R>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&R<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,L,R,B.__webglTexture,D),t.bindFramebuffer(r.FRAMEBUFFER,null)}function W(w,b,T){if(r.bindRenderbuffer(r.RENDERBUFFER,w),b.depthBuffer){let L=b.depthTexture,R=L&&L.isDepthTexture?L.type:null,D=x(b.stencilBuffer,R),M=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,C=ie(b);re(b)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,C,D,b.width,b.height):T?r.renderbufferStorageMultisample(r.RENDERBUFFER,C,D,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,D,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,M,r.RENDERBUFFER,w)}else{let L=b.textures;for(let R=0;R<L.length;R++){let D=L[R],M=s.convert(D.format,D.colorSpace),C=s.convert(D.type),V=y(D.internalFormat,M,C,D.colorSpace),ee=ie(b);T&&re(b)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,ee,V,b.width,b.height):re(b)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ee,V,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,V,b.width,b.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function le(w){let b=n.get(w),T=w.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==w.depthTexture){let L=w.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),L){let R=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,L.removeEventListener("dispose",R)};L.addEventListener("dispose",R),b.__depthDisposeCallback=R}b.__boundDepthTexture=L}if(w.depthTexture&&!b.__autoAllocateDepthBuffer){if(T)throw new Error("target.depthTexture not supported in Cube render targets");(function(L,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,L),!R.depthTexture||!R.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let D=n.get(R.depthTexture);D.__renderTarget=R,D.__webglTexture&&R.depthTexture.image.width===R.width&&R.depthTexture.image.height===R.height||(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),X(R.depthTexture,0);let M=D.__webglTexture,C=ie(R);if(R.depthTexture.format===Vr)re(R)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,M,0,C):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,M,0);else{if(R.depthTexture.format!==cr)throw new Error("Unknown depthTexture format");re(R)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,M,0,C):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,M,0)}})(b.__webglFramebuffer,w)}else if(T){b.__webglDepthbuffer=[];for(let L=0;L<6;L++)if(t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[L]),b.__webglDepthbuffer[L]===void 0)b.__webglDepthbuffer[L]=r.createRenderbuffer(),W(b.__webglDepthbuffer[L],w,!1);else{let R=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,D=b.__webglDepthbuffer[L];r.bindRenderbuffer(r.RENDERBUFFER,D),r.framebufferRenderbuffer(r.FRAMEBUFFER,R,r.RENDERBUFFER,D)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=r.createRenderbuffer(),W(b.__webglDepthbuffer,w,!1);else{let L=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,R=b.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,R),r.framebufferRenderbuffer(r.FRAMEBUFFER,L,r.RENDERBUFFER,R)}t.bindFramebuffer(r.FRAMEBUFFER,null)}let fe=[],$=[];function ie(w){return Math.min(i.maxSamples,w.samples)}function re(w){let b=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ge(w,b){let T=w.colorSpace,L=w.format,R=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||T!==Mr&&T!==tr&&(rt.getTransfer(T)===vt?L===Cn&&R===hi||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",T)),b}function ce(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=function(){let w=P;return w>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+i.maxTextures),P+=1,w},this.resetTextureUnits=function(){P=0},this.setTexture2D=X,this.setTexture2DArray=function(w,b){let T=n.get(w);w.version>0&&T.__version!==w.version?Z(T,w,b):t.bindTexture(r.TEXTURE_2D_ARRAY,T.__webglTexture,r.TEXTURE0+b)},this.setTexture3D=function(w,b){let T=n.get(w);w.version>0&&T.__version!==w.version?Z(T,w,b):t.bindTexture(r.TEXTURE_3D,T.__webglTexture,r.TEXTURE0+b)},this.setTextureCube=function(w,b){let T=n.get(w);w.version>0&&T.__version!==w.version?(function(L,R,D){if(R.image.length!==6)return;let M=N(L,R),C=R.source;t.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture,r.TEXTURE0+D);let V=n.get(C);if(C.version!==V.__version||M===!0){t.activeTexture(r.TEXTURE0+D);let ee=rt.getPrimaries(rt.workingColorSpace),B=R.colorSpace===tr?null:rt.getPrimaries(R.colorSpace),ne=R.colorSpace===tr||ee===B?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,R.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,R.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let Q=R.isCompressedTexture||R.image[0].isCompressedTexture,te=R.image[0]&&R.image[0].isDataTexture,me=[];for(let ve=0;ve<6;ve++)me[ve]=Q||te?te?R.image[ve].image:R.image[ve]:_(R.image[ve],!0,i.maxCubemapSize),me[ve]=ge(R,me[ve]);let Se=me[0],Me=s.convert(R.format,R.colorSpace),Pe=s.convert(R.type),he=y(R.internalFormat,Me,Pe,R.colorSpace),ke=R.isVideoTexture!==!0,we=V.__version===void 0||M===!0,Ue=C.dataReady,Ae,De=I(R,Se);if(G(r.TEXTURE_CUBE_MAP,R),Q){ke&&we&&t.texStorage2D(r.TEXTURE_CUBE_MAP,De,he,Se.width,Se.height);for(let ve=0;ve<6;ve++){Ae=me[ve].mipmaps;for(let ze=0;ze<Ae.length;ze++){let tt=Ae[ze];R.format!==Cn?Me!==null?ke?Ue&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ze,0,0,tt.width,tt.height,Me,tt.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ze,he,tt.width,tt.height,0,tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?Ue&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ze,0,0,tt.width,tt.height,Me,Pe,tt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ze,he,tt.width,tt.height,0,Me,Pe,tt.data)}}}else{if(Ae=R.mipmaps,ke&&we){Ae.length>0&&De++;let ve=ce(me[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,De,he,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(te){ke?Ue&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,me[ve].width,me[ve].height,Me,Pe,me[ve].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,he,me[ve].width,me[ve].height,0,Me,Pe,me[ve].data);for(let ze=0;ze<Ae.length;ze++){let tt=Ae[ze].image[ve].image;ke?Ue&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ze+1,0,0,tt.width,tt.height,Me,Pe,tt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ze+1,he,tt.width,tt.height,0,Me,Pe,tt.data)}}else{ke?Ue&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,Me,Pe,me[ve]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,he,Me,Pe,me[ve]);for(let ze=0;ze<Ae.length;ze++){let tt=Ae[ze];ke?Ue&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ze+1,0,0,Me,Pe,tt.image[ve]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ze+1,he,Me,Pe,tt.image[ve])}}}f(R)&&g(r.TEXTURE_CUBE_MAP),V.__version=C.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version})(T,w,b):t.bindTexture(r.TEXTURE_CUBE_MAP,T.__webglTexture,r.TEXTURE0+b)},this.rebindTextures=function(w,b,T){let L=n.get(w);b!==void 0&&j(L.__webglFramebuffer,w,w.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),T!==void 0&&le(w)},this.setupRenderTarget=function(w){let b=w.texture,T=n.get(w),L=n.get(b);w.addEventListener("dispose",F);let R=w.textures,D=w.isWebGLCubeRenderTarget===!0,M=R.length>1;if(M||(L.__webglTexture===void 0&&(L.__webglTexture=r.createTexture()),L.__version=b.version,a.memory.textures++),D){T.__webglFramebuffer=[];for(let C=0;C<6;C++)if(b.mipmaps&&b.mipmaps.length>0){T.__webglFramebuffer[C]=[];for(let V=0;V<b.mipmaps.length;V++)T.__webglFramebuffer[C][V]=r.createFramebuffer()}else T.__webglFramebuffer[C]=r.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){T.__webglFramebuffer=[];for(let C=0;C<b.mipmaps.length;C++)T.__webglFramebuffer[C]=r.createFramebuffer()}else T.__webglFramebuffer=r.createFramebuffer();if(M)for(let C=0,V=R.length;C<V;C++){let ee=n.get(R[C]);ee.__webglTexture===void 0&&(ee.__webglTexture=r.createTexture(),a.memory.textures++)}if(w.samples>0&&re(w)===!1){T.__webglMultisampledFramebuffer=r.createFramebuffer(),T.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,T.__webglMultisampledFramebuffer);for(let C=0;C<R.length;C++){let V=R[C];T.__webglColorRenderbuffer[C]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,T.__webglColorRenderbuffer[C]);let ee=s.convert(V.format,V.colorSpace),B=s.convert(V.type),ne=y(V.internalFormat,ee,B,V.colorSpace,w.isXRRenderTarget===!0),Q=ie(w);r.renderbufferStorageMultisample(r.RENDERBUFFER,Q,ne,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+C,r.RENDERBUFFER,T.__webglColorRenderbuffer[C])}r.bindRenderbuffer(r.RENDERBUFFER,null),w.depthBuffer&&(T.__webglDepthRenderbuffer=r.createRenderbuffer(),W(T.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(D){t.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture),G(r.TEXTURE_CUBE_MAP,b);for(let C=0;C<6;C++)if(b.mipmaps&&b.mipmaps.length>0)for(let V=0;V<b.mipmaps.length;V++)j(T.__webglFramebuffer[C][V],w,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+C,V);else j(T.__webglFramebuffer[C],w,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+C,0);f(b)&&g(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(M){for(let C=0,V=R.length;C<V;C++){let ee=R[C],B=n.get(ee);t.bindTexture(r.TEXTURE_2D,B.__webglTexture),G(r.TEXTURE_2D,ee),j(T.__webglFramebuffer,w,ee,r.COLOR_ATTACHMENT0+C,r.TEXTURE_2D,0),f(ee)&&g(r.TEXTURE_2D)}t.unbindTexture()}else{let C=r.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(C=w.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(C,L.__webglTexture),G(C,b),b.mipmaps&&b.mipmaps.length>0)for(let V=0;V<b.mipmaps.length;V++)j(T.__webglFramebuffer[V],w,b,r.COLOR_ATTACHMENT0,C,V);else j(T.__webglFramebuffer,w,b,r.COLOR_ATTACHMENT0,C,0);f(b)&&g(C),t.unbindTexture()}w.depthBuffer&&le(w)},this.updateRenderTargetMipmap=function(w){let b=w.textures;for(let T=0,L=b.length;T<L;T++){let R=b[T];if(f(R)){let D=v(w),M=n.get(R).__webglTexture;t.bindTexture(D,M),g(D),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(w){if(w.samples>0){if(re(w)===!1){let b=w.textures,T=w.width,L=w.height,R=r.COLOR_BUFFER_BIT,D=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,M=n.get(w),C=b.length>1;if(C)for(let V=0;V<b.length;V++)t.bindFramebuffer(r.FRAMEBUFFER,M.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+V,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+V,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,M.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,M.__webglFramebuffer);for(let V=0;V<b.length;V++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(R|=r.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(R|=r.STENCIL_BUFFER_BIT)),C){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,M.__webglColorRenderbuffer[V]);let ee=n.get(b[V]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,ee,0)}r.blitFramebuffer(0,0,T,L,0,0,T,L,R,r.NEAREST),l===!0&&(fe.length=0,$.length=0,fe.push(r.COLOR_ATTACHMENT0+V),w.depthBuffer&&w.resolveDepthBuffer===!1&&(fe.push(D),$.push(D),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,$)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,fe))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),C)for(let V=0;V<b.length;V++){t.bindFramebuffer(r.FRAMEBUFFER,M.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+V,r.RENDERBUFFER,M.__webglColorRenderbuffer[V]);let ee=n.get(b[V]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+V,r.TEXTURE_2D,ee,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,M.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let b=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[b])}}},this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=j,this.useMultisampledRTT=re}function Cp(r,e){return{convert:function(t,n=""){let i,s=rt.getTransfer(n);if(t===hi)return r.UNSIGNED_BYTE;if(t===jl)return r.UNSIGNED_SHORT_4_4_4_4;if(t===Yl)return r.UNSIGNED_SHORT_5_5_5_1;if(t===Rh)return r.UNSIGNED_INT_5_9_9_9_REV;if(t===Eh)return r.BYTE;if(t===Ah)return r.SHORT;if(t===Gr)return r.UNSIGNED_SHORT;if(t===ql)return r.INT;if(t===Ri)return r.UNSIGNED_INT;if(t===Yn)return r.FLOAT;if(t===rs)return r.HALF_FLOAT;if(t===Ch)return r.ALPHA;if(t===Ih)return r.RGB;if(t===Cn)return r.RGBA;if(t===Ph)return r.LUMINANCE;if(t===Lh)return r.LUMINANCE_ALPHA;if(t===Vr)return r.DEPTH_COMPONENT;if(t===cr)return r.DEPTH_STENCIL;if(t===Uh)return r.RED;if(t===Zl)return r.RED_INTEGER;if(t===Dh)return r.RG;if(t===Jl)return r.RG_INTEGER;if(t===Kl)return r.RGBA_INTEGER;if(t===Zs||t===Js||t===Ks||t===$s)if(s===vt){if(i=e.get("WEBGL_compressed_texture_s3tc_srgb"),i===null)return null;if(t===Zs)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Js)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Ks)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===$s)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(i=e.get("WEBGL_compressed_texture_s3tc"),i===null)return null;if(t===Zs)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Js)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Ks)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===$s)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===To||t===Eo||t===Ao||t===Ro){if(i=e.get("WEBGL_compressed_texture_pvrtc"),i===null)return null;if(t===To)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Eo)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Ao)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Ro)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Co||t===Io||t===Po){if(i=e.get("WEBGL_compressed_texture_etc"),i===null)return null;if(t===Co||t===Io)return s===vt?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(t===Po)return s===vt?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}if(t===Lo||t===Uo||t===Do||t===No||t===ko||t===Oo||t===Fo||t===Bo||t===zo||t===Ho||t===Go||t===Vo||t===Wo||t===Xo){if(i=e.get("WEBGL_compressed_texture_astc"),i===null)return null;if(t===Lo)return s===vt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Uo)return s===vt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Do)return s===vt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===No)return s===vt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===ko)return s===vt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Oo)return s===vt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Fo)return s===vt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Bo)return s===vt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===zo)return s===vt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Ho)return s===vt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Go)return s===vt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Vo)return s===vt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Wo)return s===vt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Xo)return s===vt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Qs||t===qo||t===jo){if(i=e.get("EXT_texture_compression_bptc"),i===null)return null;if(t===Qs)return s===vt?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===qo)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===jo)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Nh||t===Yo||t===Zo||t===Jo){if(i=e.get("EXT_texture_compression_rgtc"),i===null)return null;if(t===Qs)return i.COMPRESSED_RED_RGTC1_EXT;if(t===Yo)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Zo)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Jo)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===lr?r.UNSIGNED_INT_24_8:r[t]!==void 0?r[t]:null}}}var pl=class extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Rt=class extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ip={type:"move"},Fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new E,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new E),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new E,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new E),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let f=t.getJointPose(_,n),g=this._getHandJoint(c,_);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,m=.005;c.inputState.pinching&&u>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ip)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Rt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},fl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new hn;e.properties.get(i).__webglTexture=t.texture,t.depthNear==n.depthNear&&t.depthFar==n.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Dn({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new Ci(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ml=class extends ui{constructor(e,t){super();let n=this,i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,m=null,_=new fl,f=t.getContextAttributes(),g=null,v=null,y=[],x=[],I=new pe,A=null,F=new Yt;F.viewport=new ct;let z=new Yt;z.viewport=new ct;let P=[F,z],X=new pl,H=null,Y=null;function U($){let ie=x.indexOf($.inputSource);if(ie===-1)return;let re=y[ie];re!==void 0&&(re.update($.inputSource,$.frame,c||a),re.dispatchEvent({type:$.type,data:$.inputSource}))}function G(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",N);for(let $=0;$<y.length;$++){let ie=x[$];ie!==null&&(x[$]=null,y[$].disconnect(ie))}H=null,Y=null,_.reset(),e.setRenderTarget(g),p=null,u=null,d=null,i=null,v=null,fe.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}function N($){for(let ie=0;ie<$.removed.length;ie++){let re=$.removed[ie],ge=x.indexOf(re);ge>=0&&(x[ge]=null,y[ge].disconnect(re))}for(let ie=0;ie<$.added.length;ie++){let re=$.added[ie],ge=x.indexOf(re);if(ge===-1){for(let w=0;w<y.length;w++){if(w>=x.length){x.push(re),ge=w;break}if(x[w]===null){x[w]=re,ge=w;break}}if(ge===-1)break}let ce=y[ge];ce&&ce.connect(re)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ie=y[$];return ie===void 0&&(ie=new Fr,y[$]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function($){let ie=y[$];return ie===void 0&&(ie=new Fr,y[$]=ie),ie.getGripSpace()},this.getHand=function($){let ie=y[$];return ie===void 0&&(ie=new Fr,y[$]=ie),ie.getHandSpace()},this.setFramebufferScaleFactor=function($){s=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(g=e.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",G),i.addEventListener("inputsourceschange",N),f.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(I),i.renderState.layers===void 0){let ie={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(i,t,ie),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Kn(p.framebufferWidth,p.framebufferHeight,{format:Cn,type:hi,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil})}else{let ie=null,re=null,ge=null;f.depth&&(ge=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=f.stencil?cr:Vr,re=f.stencil?lr:Ri);let ce={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:s};d=new XRWebGLBinding(i,t),u=d.createProjectionLayer(ce),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new Kn(u.textureWidth,u.textureHeight,{format:Cn,type:hi,depthTexture:new ua(u.textureWidth,u.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),fe.setContext(i),fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};let Z=new E,j=new E;function W($,ie){ie===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ie.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let ie=$.near,re=$.far;_.texture!==null&&(_.depthNear>0&&(ie=_.depthNear),_.depthFar>0&&(re=_.depthFar)),X.near=z.near=F.near=ie,X.far=z.far=F.far=re,H===X.near&&Y===X.far||(i.updateRenderState({depthNear:X.near,depthFar:X.far}),H=X.near,Y=X.far),F.layers.mask=2|$.layers.mask,z.layers.mask=4|$.layers.mask,X.layers.mask=F.layers.mask|z.layers.mask;let ge=$.parent,ce=X.cameras;W(X,ge);for(let w=0;w<ce.length;w++)W(ce[w],ge);ce.length===2?(function(w,b,T){Z.setFromMatrixPosition(b.matrixWorld),j.setFromMatrixPosition(T.matrixWorld);let L=Z.distanceTo(j),R=b.projectionMatrix.elements,D=T.projectionMatrix.elements,M=R[14]/(R[10]-1),C=R[14]/(R[10]+1),V=(R[9]+1)/R[5],ee=(R[9]-1)/R[5],B=(R[8]-1)/R[0],ne=(D[8]+1)/D[0],Q=M*B,te=M*ne,me=L/(-B+ne),Se=me*-B;if(b.matrixWorld.decompose(w.position,w.quaternion,w.scale),w.translateX(Se),w.translateZ(me),w.matrixWorld.compose(w.position,w.quaternion,w.scale),w.matrixWorldInverse.copy(w.matrixWorld).invert(),R[10]===-1)w.projectionMatrix.copy(b.projectionMatrix),w.projectionMatrixInverse.copy(b.projectionMatrixInverse);else{let Me=M+me,Pe=C+me,he=Q-Se,ke=te+(L-Se),we=V*C/Pe*Me,Ue=ee*C/Pe*Me;w.projectionMatrix.makePerspective(he,ke,we,Ue,Me,Pe),w.projectionMatrixInverse.copy(w.projectionMatrix).invert()}})(X,F,z):X.projectionMatrix.copy(F.projectionMatrix),(function(w,b,T){T===null?w.matrix.copy(b.matrixWorld):(w.matrix.copy(T.matrixWorld),w.matrix.invert(),w.matrix.multiply(b.matrixWorld)),w.matrix.decompose(w.position,w.quaternion,w.scale),w.updateMatrixWorld(!0),w.projectionMatrix.copy(b.projectionMatrix),w.projectionMatrixInverse.copy(b.projectionMatrixInverse),w.isPerspectiveCamera&&(w.fov=2*Qo*Math.atan(1/w.projectionMatrix.elements[5]),w.zoom=1)})($,X,ge)},this.getCamera=function(){return X},this.getFoveation=function(){if(u!==null||p!==null)return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(X)};let le=null,fe=new Bh;fe.setAnimationLoop((function($,ie){if(h=ie.getViewerPose(c||a),m=ie,h!==null){let re=h.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let ge=!1;re.length!==X.cameras.length&&(X.cameras.length=0,ge=!0);for(let w=0;w<re.length;w++){let b=re[w],T=null;if(p!==null)T=p.getViewport(b);else{let R=d.getViewSubImage(u,b);T=R.viewport,w===0&&(e.setRenderTargetTextures(v,R.colorTexture,u.ignoreDepthValues?void 0:R.depthStencilTexture),e.setRenderTarget(v))}let L=P[w];L===void 0&&(L=new Yt,L.layers.enable(w),L.viewport=new ct,P[w]=L),L.matrix.fromArray(b.transform.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale),L.projectionMatrix.fromArray(b.projectionMatrix),L.projectionMatrixInverse.copy(L.projectionMatrix).invert(),L.viewport.set(T.x,T.y,T.width,T.height),w===0&&(X.matrix.copy(L.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),ge===!0&&X.cameras.push(L)}let ce=i.enabledFeatures;if(ce&&ce.includes("depth-sensing")){let w=d.getDepthInformation(re[0]);w&&w.isValid&&w.texture&&_.init(e,w,i.renderState)}}for(let re=0;re<y.length;re++){let ge=x[re],ce=y[re];ge!==null&&ce!==void 0&&ce.update(ge,ie,c||a)}le&&le($,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),m=null})),this.setAnimationLoop=function($){le=$},this.dispose=function(){}}},Si=new Un,Pp=new Ke;function Lp(r,e){function t(i,s){i.matrixAutoUpdate===!0&&i.updateMatrix(),s.value.copy(i.matrix)}function n(i,s){i.opacity.value=s.opacity,s.color&&i.diffuse.value.copy(s.color),s.emissive&&i.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(i.map.value=s.map,t(s.map,i.mapTransform)),s.alphaMap&&(i.alphaMap.value=s.alphaMap,t(s.alphaMap,i.alphaMapTransform)),s.bumpMap&&(i.bumpMap.value=s.bumpMap,t(s.bumpMap,i.bumpMapTransform),i.bumpScale.value=s.bumpScale,s.side===1&&(i.bumpScale.value*=-1)),s.normalMap&&(i.normalMap.value=s.normalMap,t(s.normalMap,i.normalMapTransform),i.normalScale.value.copy(s.normalScale),s.side===1&&i.normalScale.value.negate()),s.displacementMap&&(i.displacementMap.value=s.displacementMap,t(s.displacementMap,i.displacementMapTransform),i.displacementScale.value=s.displacementScale,i.displacementBias.value=s.displacementBias),s.emissiveMap&&(i.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,i.emissiveMapTransform)),s.specularMap&&(i.specularMap.value=s.specularMap,t(s.specularMap,i.specularMapTransform)),s.alphaTest>0&&(i.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,l=a.envMapRotation;o&&(i.envMap.value=o,Si.copy(l),Si.x*=-1,Si.y*=-1,Si.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),i.envMapRotation.value.setFromMatrix4(Pp.makeRotationFromEuler(Si)),i.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=s.reflectivity,i.ior.value=s.ior,i.refractionRatio.value=s.refractionRatio),s.lightMap&&(i.lightMap.value=s.lightMap,i.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,i.lightMapTransform)),s.aoMap&&(i.aoMap.value=s.aoMap,i.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,s){s.color.getRGB(i.fogColor.value,Fh(r)),s.isFog?(i.fogNear.value=s.near,i.fogFar.value=s.far):s.isFogExp2&&(i.fogDensity.value=s.density)},refreshMaterialUniforms:function(i,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(i,s):s.isMeshToonMaterial?(n(i,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(i,s)):s.isMeshPhongMaterial?(n(i,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(i,s)):s.isMeshStandardMaterial?(n(i,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(i,s),s.isMeshPhysicalMaterial&&(function(c,h,d){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===1&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=d.texture,c.transmissionSamplerSize.value.set(d.width,d.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(i,s,l)):s.isMeshMatcapMaterial?(n(i,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(i,s)):s.isMeshDepthMaterial?n(i,s):s.isMeshDistanceMaterial?(n(i,s),(function(c,h){let d=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(d.matrixWorld),c.nearDistance.value=d.shadow.camera.near,c.farDistance.value=d.shadow.camera.far})(i,s)):s.isMeshNormalMaterial?n(i,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(i,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(i,s)):s.isPointsMaterial?(function(c,h,d,u){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*d,c.scale.value=.5*u,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,s):s.isShadowMaterial?(i.color.value.copy(s.color),i.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function Up(r,e,t,n){let i={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(d,u,p,m){let _=d.value,f=u+"_"+p;if(m[f]===void 0)return m[f]=typeof _=="number"||typeof _=="boolean"?_:_.clone(),!0;{let g=m[f];if(typeof _=="number"||typeof _=="boolean"){if(g!==_)return m[f]=_,!0}else if(g.equals(_)===!1)return g.copy(_),!0}return!1}function c(d){let u={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(u.boundary=4,u.storage=4):d.isVector2?(u.boundary=8,u.storage=8):d.isVector3||d.isColor?(u.boundary=16,u.storage=12):d.isVector4?(u.boundary=16,u.storage=16):d.isMatrix3?(u.boundary=48,u.storage=48):d.isMatrix4?(u.boundary=64,u.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),u}function h(d){let u=d.target;u.removeEventListener("dispose",h);let p=a.indexOf(u.__bindingPointIndex);a.splice(p,1),r.deleteBuffer(i[u.id]),delete i[u.id],delete s[u.id]}return{bind:function(d,u){let p=u.program;n.uniformBlockBinding(d,p)},update:function(d,u){let p=i[d.id];p===void 0&&((function(f){let g=f.uniforms,v=0,y=16;for(let I=0,A=g.length;I<A;I++){let F=Array.isArray(g[I])?g[I]:[g[I]];for(let z=0,P=F.length;z<P;z++){let X=F[z],H=Array.isArray(X.value)?X.value:[X.value];for(let Y=0,U=H.length;Y<U;Y++){let G=c(H[Y]),N=v%y,Z=N%G.boundary,j=N+Z;v+=Z,j!==0&&y-j<G.storage&&(v+=y-j),X.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=v,v+=G.storage}}}let x=v%y;x>0&&(v+=y-x),f.__size=v,f.__cache={}})(d),p=(function(f){let g=(function(){for(let I=0;I<o;I++)if(a.indexOf(I)===-1)return a.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();f.__bindingPointIndex=g;let v=r.createBuffer(),y=f.__size,x=f.usage;return r.bindBuffer(r.UNIFORM_BUFFER,v),r.bufferData(r.UNIFORM_BUFFER,y,x),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,g,v),v})(d),i[d.id]=p,d.addEventListener("dispose",h));let m=u.program;n.updateUBOMapping(d,m);let _=e.render.frame;s[d.id]!==_&&((function(f){let g=i[f.id],v=f.uniforms,y=f.__cache;r.bindBuffer(r.UNIFORM_BUFFER,g);for(let x=0,I=v.length;x<I;x++){let A=Array.isArray(v[x])?v[x]:[v[x]];for(let F=0,z=A.length;F<z;F++){let P=A[F];if(l(P,x,F,y)===!0){let X=P.__offset,H=Array.isArray(P.value)?P.value:[P.value],Y=0;for(let U=0;U<H.length;U++){let G=H[U],N=c(G);typeof G=="number"||typeof G=="boolean"?(P.__data[0]=G,r.bufferSubData(r.UNIFORM_BUFFER,X+Y,P.__data)):G.isMatrix3?(P.__data[0]=G.elements[0],P.__data[1]=G.elements[1],P.__data[2]=G.elements[2],P.__data[3]=0,P.__data[4]=G.elements[3],P.__data[5]=G.elements[4],P.__data[6]=G.elements[5],P.__data[7]=0,P.__data[8]=G.elements[6],P.__data[9]=G.elements[7],P.__data[10]=G.elements[8],P.__data[11]=0):(G.toArray(P.__data,Y),Y+=N.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,X,P.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(d),s[d.id]=_)},dispose:function(){for(let d in i)r.deleteBuffer(i[d]);a=[],i={},s={}}}}var da=class{constructor(e={}){let{canvas:t=Vu(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=e,p;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let m=new Uint32Array(4),_=new Int32Array(4),f=null,g=null,v=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=en,this.toneMapping=0,this.toneMappingExposure=1;let x=this,I=!1,A=0,F=0,z=null,P=-1,X=null,H=new ct,Y=new ct,U=null,G=new We(0),N=0,Z=t.width,j=t.height,W=1,le=null,fe=null,$=new ct(0,0,Z,j),ie=new ct(0,0,Z,j),re=!1,ge=new pr,ce=!1,w=!1,b=new Ke,T=new Ke,L=new E,R=new ct,D={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},M=!1;function C(){return z===null?W:1}let V,ee,B,ne,Q,te,me,Se,Me,Pe,he,ke,we,Ue,Ae,De,ve,ze,tt,Vt,Re,oe,ue,_e,O=n;function Be(S,q){return t.getContext(S,q)}try{let S={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",ut,!1),t.addEventListener("webglcontextrestored",at,!1),t.addEventListener("webglcontextcreationerror",Ye,!1),O===null){let q="webgl2";if(O=Be(q,S),O===null)throw Be(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}function ft(){V=new fd(O),V.init(),oe=new Cp(O,V),ee=new hd(O,V,e,oe),B=new Ap(O,V),ee.reverseDepthBuffer&&u&&B.buffers.depth.setReversed(!0),ne=new vd(O),Q=new vp,te=new Rp(O,V,B,Q,ee,oe,ne),me=new dd(x),Se=new pd(x),Me=new sd(O),ue=new ld(O,Me),Pe=new md(O,Me,ne,ue),he=new _d(O,Pe,Me,ne),tt=new yd(O,ee,te),De=new ud(Q),ke=new gp(x,me,Se,V,ee,ue,De),we=new Lp(x,Q),Ue=new _p,Ae=new wp(V),ze=new od(x,me,Se,B,he,p,l),ve=new Tp(x,he,ee),_e=new Up(O,ne,ee,B),Vt=new cd(O,V,ne),Re=new gd(O,V,ne),ne.programs=ke.programs,x.capabilities=ee,x.extensions=V,x.properties=Q,x.renderLists=Ue,x.shadowMap=ve,x.state=B,x.info=ne}ft();let Ce=new ml(x,O);function ut(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function at(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let S=ne.autoReset,q=ve.enabled,K=ve.autoUpdate,ae=ve.needsUpdate,J=ve.type;ft(),ne.autoReset=S,ve.enabled=q,ve.autoUpdate=K,ve.needsUpdate=ae,ve.type=J}function Ye(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Ze(S){let q=S.target;q.removeEventListener("dispose",Ze),(function(K){(function(ae){let J=Q.get(ae).programs;J!==void 0&&(J.forEach((function(de){ke.releaseProgram(de)})),ae.isShaderMaterial&&ke.releaseShaderCache(ae))})(K),Q.remove(K)})(q)}function St(S,q,K){S.transparent===!0&&S.side===2&&S.forceSinglePass===!1?(S.side=1,S.needsUpdate=!0,vn(S,q,K),S.side=0,S.needsUpdate=!0,vn(S,q,K),S.side=2):vn(S,q,K)}this.xr=Ce,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let S=V.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=V.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(S){S!==void 0&&(W=S,this.setSize(Z,j,!1))},this.getSize=function(S){return S.set(Z,j)},this.setSize=function(S,q,K=!0){Ce.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(Z=S,j=q,t.width=Math.floor(S*W),t.height=Math.floor(q*W),K===!0&&(t.style.width=S+"px",t.style.height=q+"px"),this.setViewport(0,0,S,q))},this.getDrawingBufferSize=function(S){return S.set(Z*W,j*W).floor()},this.setDrawingBufferSize=function(S,q,K){Z=S,j=q,W=K,t.width=Math.floor(S*K),t.height=Math.floor(q*K),this.setViewport(0,0,S,q)},this.getCurrentViewport=function(S){return S.copy(H)},this.getViewport=function(S){return S.copy($)},this.setViewport=function(S,q,K,ae){S.isVector4?$.set(S.x,S.y,S.z,S.w):$.set(S,q,K,ae),B.viewport(H.copy($).multiplyScalar(W).round())},this.getScissor=function(S){return S.copy(ie)},this.setScissor=function(S,q,K,ae){S.isVector4?ie.set(S.x,S.y,S.z,S.w):ie.set(S,q,K,ae),B.scissor(Y.copy(ie).multiplyScalar(W).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(S){B.setScissorTest(re=S)},this.setOpaqueSort=function(S){le=S},this.setTransparentSort=function(S){fe=S},this.getClearColor=function(S){return S.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor.apply(ze,arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha.apply(ze,arguments)},this.clear=function(S=!0,q=!0,K=!0){let ae=0;if(S){let J=!1;if(z!==null){let de=z.texture.format;J=de===Kl||de===Jl||de===Zl}if(J){let de=z.texture.type,Te=de===hi||de===Ri||de===Gr||de===lr||de===jl||de===Yl,ye=ze.getClearColor(),Ie=ze.getClearAlpha(),Le=ye.r,Oe=ye.g,Ne=ye.b;Te?(m[0]=Le,m[1]=Oe,m[2]=Ne,m[3]=Ie,O.clearBufferuiv(O.COLOR,0,m)):(_[0]=Le,_[1]=Oe,_[2]=Ne,_[3]=Ie,O.clearBufferiv(O.COLOR,0,_))}else ae|=O.COLOR_BUFFER_BIT}q&&(ae|=O.DEPTH_BUFFER_BIT),K&&(ae|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",at,!1),t.removeEventListener("webglcontextcreationerror",Ye,!1),Ue.dispose(),Ae.dispose(),Q.dispose(),me.dispose(),Se.dispose(),he.dispose(),ue.dispose(),_e.dispose(),ke.dispose(),Ce.dispose(),Ce.removeEventListener("sessionstart",kt),Ce.removeEventListener("sessionend",qe),ot.stop()},this.renderBufferDirect=function(S,q,K,ae,J,de){q===null&&(q=D);let Te=J.isMesh&&J.matrixWorld.determinant()<0,ye=(function($e,At,wt,Fe,xe){At.isScene!==!0&&(At=D),te.resetTextureUnits();let Xt=At.fog,Tt=Fe.isMeshStandardMaterial?At.environment:null,zt=z===null?x.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Mr,it=(Fe.isMeshStandardMaterial?Se:me).get(Fe.envMap||Tt),mi=Fe.vertexColors===!0&&!!wt.attributes.color&&wt.attributes.color.itemSize===4,gi=!!wt.attributes.tangent&&(!!Fe.normalMap||Fe.anisotropy>0),Ui=!!wt.morphAttributes.position,Ht=!!wt.morphAttributes.normal,Ct=!!wt.morphAttributes.color,wr=0;Fe.toneMapped&&(z!==null&&z.isXRRenderTarget!==!0||(wr=x.toneMapping));let kn=wt.morphAttributes.position||wt.morphAttributes.normal||wt.morphAttributes.color,On=kn!==void 0?kn.length:0,Ge=Q.get(Fe),Qn=g.state.lights;if(ce===!0&&(w===!0||$e!==X)){let Kt=$e===X&&Fe.id===P;De.setState(Fe,$e,Kt)}let tn=!1;Fe.version===Ge.__version?Ge.needsLights&&Ge.lightsStateVersion!==Qn.state.version||Ge.outputColorSpace!==zt||xe.isBatchedMesh&&Ge.batching===!1?tn=!0:xe.isBatchedMesh||Ge.batching!==!0?xe.isBatchedMesh&&Ge.batchingColor===!0&&xe.colorTexture===null||xe.isBatchedMesh&&Ge.batchingColor===!1&&xe.colorTexture!==null||xe.isInstancedMesh&&Ge.instancing===!1?tn=!0:xe.isInstancedMesh||Ge.instancing!==!0?xe.isSkinnedMesh&&Ge.skinning===!1?tn=!0:xe.isSkinnedMesh||Ge.skinning!==!0?xe.isInstancedMesh&&Ge.instancingColor===!0&&xe.instanceColor===null||xe.isInstancedMesh&&Ge.instancingColor===!1&&xe.instanceColor!==null||xe.isInstancedMesh&&Ge.instancingMorph===!0&&xe.morphTexture===null||xe.isInstancedMesh&&Ge.instancingMorph===!1&&xe.morphTexture!==null||Ge.envMap!==it||Fe.fog===!0&&Ge.fog!==Xt?tn=!0:Ge.numClippingPlanes===void 0||Ge.numClippingPlanes===De.numPlanes&&Ge.numIntersection===De.numIntersection?(Ge.vertexAlphas!==mi||Ge.vertexTangents!==gi||Ge.morphTargets!==Ui||Ge.morphNormals!==Ht||Ge.morphColors!==Ct||Ge.toneMapping!==wr||Ge.morphTargetsCount!==On)&&(tn=!0):tn=!0:tn=!0:tn=!0:tn=!0:(tn=!0,Ge.__version=Fe.version);let Fn=Ge.currentProgram;tn===!0&&(Fn=vn(Fe,At,xe));let ss=!1,Tn=!1,ei=!1,Mt=Fn.getUniforms(),nn=Ge.uniforms;if(B.useProgram(Fn.program)&&(ss=!0,Tn=!0,ei=!0),Fe.id!==P&&(P=Fe.id,Tn=!0),ss||X!==$e){B.buffers.depth.getReversed()?(b.copy($e.projectionMatrix),(function(En){let gt=En.elements;gt[2]=.5*gt[2]+.5*gt[3],gt[6]=.5*gt[6]+.5*gt[7],gt[10]=.5*gt[10]+.5*gt[11],gt[14]=.5*gt[14]+.5*gt[15]})(b),(function(En){let gt=En.elements;gt[11]===-1?(gt[10]=-gt[10]-1,gt[14]=-gt[14]):(gt[10]=-gt[10],gt[14]=1-gt[14])})(b),Mt.setValue(O,"projectionMatrix",b)):Mt.setValue(O,"projectionMatrix",$e.projectionMatrix),Mt.setValue(O,"viewMatrix",$e.matrixWorldInverse);let Kt=Mt.map.cameraPosition;Kt!==void 0&&Kt.setValue(O,L.setFromMatrixPosition($e.matrixWorld)),ee.logarithmicDepthBuffer&&Mt.setValue(O,"logDepthBufFC",2/(Math.log($e.far+1)/Math.LN2)),(Fe.isMeshPhongMaterial||Fe.isMeshToonMaterial||Fe.isMeshLambertMaterial||Fe.isMeshBasicMaterial||Fe.isMeshStandardMaterial||Fe.isShaderMaterial)&&Mt.setValue(O,"isOrthographic",$e.isOrthographicCamera===!0),X!==$e&&(X=$e,Tn=!0,ei=!0)}if(xe.isSkinnedMesh){Mt.setOptional(O,xe,"bindMatrix"),Mt.setOptional(O,xe,"bindMatrixInverse");let Kt=xe.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),Mt.setValue(O,"boneTexture",Kt.boneTexture,te))}xe.isBatchedMesh&&(Mt.setOptional(O,xe,"batchingTexture"),Mt.setValue(O,"batchingTexture",xe._matricesTexture,te),Mt.setOptional(O,xe,"batchingIdTexture"),Mt.setValue(O,"batchingIdTexture",xe._indirectTexture,te),Mt.setOptional(O,xe,"batchingColorTexture"),xe._colorsTexture!==null&&Mt.setValue(O,"batchingColorTexture",xe._colorsTexture,te));let Di=wt.morphAttributes;Di.position===void 0&&Di.normal===void 0&&Di.color===void 0||tt.update(xe,wt,Fn),(Tn||Ge.receiveShadow!==xe.receiveShadow)&&(Ge.receiveShadow=xe.receiveShadow,Mt.setValue(O,"receiveShadow",xe.receiveShadow)),Fe.isMeshGouraudMaterial&&Fe.envMap!==null&&(nn.envMap.value=it,nn.flipEnvMap.value=it.isCubeTexture&&it.isRenderTargetTexture===!1?-1:1),Fe.isMeshStandardMaterial&&Fe.envMap===null&&At.environment!==null&&(nn.envMapIntensity.value=At.environmentIntensity),Tn&&(Mt.setValue(O,"toneMappingExposure",x.toneMappingExposure),Ge.needsLights&&(Jt=ei,(an=nn).ambientLightColor.needsUpdate=Jt,an.lightProbe.needsUpdate=Jt,an.directionalLights.needsUpdate=Jt,an.directionalLightShadows.needsUpdate=Jt,an.pointLights.needsUpdate=Jt,an.pointLightShadows.needsUpdate=Jt,an.spotLights.needsUpdate=Jt,an.spotLightShadows.needsUpdate=Jt,an.rectAreaLights.needsUpdate=Jt,an.hemisphereLights.needsUpdate=Jt),Xt&&Fe.fog===!0&&we.refreshFogUniforms(nn,Xt),we.refreshMaterialUniforms(nn,Fe,W,j,g.state.transmissionRenderTarget[$e.id]),sr.upload(O,dn(Ge),nn,te));var an,Jt;if(Fe.isShaderMaterial&&Fe.uniformsNeedUpdate===!0&&(sr.upload(O,dn(Ge),nn,te),Fe.uniformsNeedUpdate=!1),Fe.isSpriteMaterial&&Mt.setValue(O,"center",xe.center),Mt.setValue(O,"modelViewMatrix",xe.modelViewMatrix),Mt.setValue(O,"normalMatrix",xe.normalMatrix),Mt.setValue(O,"modelMatrix",xe.matrixWorld),Fe.isShaderMaterial||Fe.isRawShaderMaterial){let Kt=Fe.uniformsGroups;for(let En=0,gt=Kt.length;En<gt;En++){let Ni=Kt[En];_e.update(Ni,Fn),_e.bind(Ni,Fn)}}return Fn})(S,q,K,ae,J);B.setMaterial(ae,Te);let Ie=K.index,Le=1;if(ae.wireframe===!0){if(Ie=Pe.getWireframeAttribute(K),Ie===void 0)return;Le=2}let Oe=K.drawRange,Ne=K.attributes.position,He=Oe.start*Le,_t=(Oe.start+Oe.count)*Le;de!==null&&(He=Math.max(He,de.start*Le),_t=Math.min(_t,(de.start+de.count)*Le)),Ie!==null?(He=Math.max(He,0),_t=Math.min(_t,Ie.count)):Ne!=null&&(He=Math.max(He,0),_t=Math.min(_t,Ne.count));let et=_t-He;if(et<0||et===1/0)return;let dt;ue.setup(J,ae,ye,K,Ie);let pt=Vt;if(Ie!==null&&(dt=Me.get(Ie),pt=Re,pt.setIndex(dt)),J.isMesh)ae.wireframe===!0?(B.setLineWidth(ae.wireframeLinewidth*C()),pt.setMode(O.LINES)):pt.setMode(O.TRIANGLES);else if(J.isLine){let $e=ae.linewidth;$e===void 0&&($e=1),B.setLineWidth($e*C()),J.isLineSegments?pt.setMode(O.LINES):J.isLineLoop?pt.setMode(O.LINE_LOOP):pt.setMode(O.LINE_STRIP)}else J.isPoints?pt.setMode(O.POINTS):J.isSprite&&pt.setMode(O.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)pt.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(V.get("WEBGL_multi_draw"))pt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let $e=J._multiDrawStarts,At=J._multiDrawCounts,wt=J._multiDrawCount,Fe=Ie?Me.get(Ie).bytesPerElement:1,xe=Q.get(ae).currentProgram.getUniforms();for(let Xt=0;Xt<wt;Xt++)xe.setValue(O,"_gl_DrawID",Xt),pt.render($e[Xt]/Fe,At[Xt])}else if(J.isInstancedMesh)pt.renderInstances(He,et,J.count);else if(K.isInstancedBufferGeometry){let $e=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,At=Math.min(K.instanceCount,$e);pt.renderInstances(He,et,At)}else pt.render(He,et)},this.compile=function(S,q,K=null){K===null&&(K=S),g=Ae.get(K),g.init(q),y.push(g),K.traverseVisible((function(J){J.isLight&&J.layers.test(q.layers)&&(g.pushLight(J),J.castShadow&&g.pushShadow(J))})),S!==K&&S.traverseVisible((function(J){J.isLight&&J.layers.test(q.layers)&&(g.pushLight(J),J.castShadow&&g.pushShadow(J))})),g.setupLights();let ae=new Set;return S.traverse((function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let de=J.material;if(de)if(Array.isArray(de))for(let Te=0;Te<de.length;Te++){let ye=de[Te];St(ye,K,J),ae.add(ye)}else St(de,K,J),ae.add(de)})),y.pop(),g=null,ae},this.compileAsync=function(S,q,K=null){let ae=this.compile(S,q,K);return new Promise((J=>{function de(){ae.forEach((function(Te){Q.get(Te).currentProgram.isReady()&&ae.delete(Te)})),ae.size!==0?setTimeout(de,10):J(S)}V.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)}))};let Bt=null;function kt(){ot.stop()}function qe(){ot.start()}let ot=new Bh;function Qe(S,q,K,ae){if(S.visible===!1)return;if(S.layers.test(q.layers)){if(S.isGroup)K=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(q);else if(S.isLight)g.pushLight(S),S.castShadow&&g.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||ge.intersectsSprite(S)){ae&&R.setFromMatrixPosition(S.matrixWorld).applyMatrix4(T);let de=he.update(S),Te=S.material;Te.visible&&f.push(S,de,Te,K,R.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||ge.intersectsObject(S))){let de=he.update(S),Te=S.material;if(ae&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),R.copy(S.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),R.copy(de.boundingSphere.center)),R.applyMatrix4(S.matrixWorld).applyMatrix4(T)),Array.isArray(Te)){let ye=de.groups;for(let Ie=0,Le=ye.length;Ie<Le;Ie++){let Oe=ye[Ie],Ne=Te[Oe.materialIndex];Ne&&Ne.visible&&f.push(S,de,Ne,K,R.z,Oe)}}else Te.visible&&f.push(S,de,Te,K,R.z,null)}}let J=S.children;for(let de=0,Te=J.length;de<Te;de++)Qe(J[de],q,K,ae)}function nt(S,q,K,ae){let J=S.opaque,de=S.transmissive,Te=S.transparent;g.setupLightsView(K),ce===!0&&De.setGlobalState(x.clippingPlanes,K),ae&&B.viewport(H.copy(ae)),J.length>0&&st(J,q,K),de.length>0&&st(de,q,K),Te.length>0&&st(Te,q,K),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function mt(S,q,K,ae){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[ae.id]===void 0&&(g.state.transmissionRenderTarget[ae.id]=new Kn(1,1,{generateMipmaps:!0,type:V.has("EXT_color_buffer_half_float")||V.has("EXT_color_buffer_float")?rs:hi,minFilter:nr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:rt.workingColorSpace}));let J=g.state.transmissionRenderTarget[ae.id],de=ae.viewport||H;J.setSize(de.z,de.w);let Te=x.getRenderTarget();x.setRenderTarget(J),x.getClearColor(G),N=x.getClearAlpha(),N<1&&x.setClearColor(16777215,.5),x.clear(),M&&ze.render(K);let ye=x.toneMapping;x.toneMapping=0;let Ie=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),g.setupLightsView(ae),ce===!0&&De.setGlobalState(x.clippingPlanes,ae),st(S,K,ae),te.updateMultisampleRenderTarget(J),te.updateRenderTargetMipmap(J),V.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let Oe=0,Ne=q.length;Oe<Ne;Oe++){let He=q[Oe],_t=He.object,et=He.geometry,dt=He.material,pt=He.group;if(dt.side===2&&_t.layers.test(ae.layers)){let $e=dt.side;dt.side=1,dt.needsUpdate=!0,Lt(_t,K,ae,et,dt,pt),dt.side=$e,dt.needsUpdate=!0,Le=!0}}Le===!0&&(te.updateMultisampleRenderTarget(J),te.updateRenderTargetMipmap(J))}x.setRenderTarget(Te),x.setClearColor(G,N),Ie!==void 0&&(ae.viewport=Ie),x.toneMapping=ye}function st(S,q,K){let ae=q.isScene===!0?q.overrideMaterial:null;for(let J=0,de=S.length;J<de;J++){let Te=S[J],ye=Te.object,Ie=Te.geometry,Le=ae===null?Te.material:ae,Oe=Te.group;ye.layers.test(K.layers)&&Lt(ye,q,K,Ie,Le,Oe)}}function Lt(S,q,K,ae,J,de){S.onBeforeRender(x,q,K,ae,J,de),S.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),J.onBeforeRender(x,q,K,ae,S,de),J.transparent===!0&&J.side===2&&J.forceSinglePass===!1?(J.side=1,J.needsUpdate=!0,x.renderBufferDirect(K,q,ae,J,S,de),J.side=0,J.needsUpdate=!0,x.renderBufferDirect(K,q,ae,J,S,de),J.side=2):x.renderBufferDirect(K,q,ae,J,S,de),S.onAfterRender(x,q,K,ae,J,de)}function vn(S,q,K){q.isScene!==!0&&(q=D);let ae=Q.get(S),J=g.state.lights,de=g.state.shadowsArray,Te=J.state.version,ye=ke.getParameters(S,J.state,de,q,K),Ie=ke.getProgramCacheKey(ye),Le=ae.programs;ae.environment=S.isMeshStandardMaterial?q.environment:null,ae.fog=q.fog,ae.envMap=(S.isMeshStandardMaterial?Se:me).get(S.envMap||ae.environment),ae.envMapRotation=ae.environment!==null&&S.envMap===null?q.environmentRotation:S.envMapRotation,Le===void 0&&(S.addEventListener("dispose",Ze),Le=new Map,ae.programs=Le);let Oe=Le.get(Ie);if(Oe!==void 0){if(ae.currentProgram===Oe&&ae.lightsStateVersion===Te)return Wt(S,ye),Oe}else ye.uniforms=ke.getUniforms(S),S.onBeforeCompile(ye,x),Oe=ke.acquireProgram(ye,Ie),Le.set(Ie,Oe),ae.uniforms=ye.uniforms;let Ne=ae.uniforms;return(S.isShaderMaterial||S.isRawShaderMaterial)&&S.clipping!==!0||(Ne.clippingPlanes=De.uniform),Wt(S,ye),ae.needsLights=(function(He){return He.isMeshLambertMaterial||He.isMeshToonMaterial||He.isMeshPhongMaterial||He.isMeshStandardMaterial||He.isShadowMaterial||He.isShaderMaterial&&He.lights===!0})(S),ae.lightsStateVersion=Te,ae.needsLights&&(Ne.ambientLightColor.value=J.state.ambient,Ne.lightProbe.value=J.state.probe,Ne.directionalLights.value=J.state.directional,Ne.directionalLightShadows.value=J.state.directionalShadow,Ne.spotLights.value=J.state.spot,Ne.spotLightShadows.value=J.state.spotShadow,Ne.rectAreaLights.value=J.state.rectArea,Ne.ltc_1.value=J.state.rectAreaLTC1,Ne.ltc_2.value=J.state.rectAreaLTC2,Ne.pointLights.value=J.state.point,Ne.pointLightShadows.value=J.state.pointShadow,Ne.hemisphereLights.value=J.state.hemi,Ne.directionalShadowMap.value=J.state.directionalShadowMap,Ne.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ne.spotShadowMap.value=J.state.spotShadowMap,Ne.spotLightMatrix.value=J.state.spotLightMatrix,Ne.spotLightMap.value=J.state.spotLightMap,Ne.pointShadowMap.value=J.state.pointShadowMap,Ne.pointShadowMatrix.value=J.state.pointShadowMatrix),ae.currentProgram=Oe,ae.uniformsList=null,Oe}function dn(S){if(S.uniformsList===null){let q=S.currentProgram.getUniforms();S.uniformsList=sr.seqWithValue(q.seq,S.uniforms)}return S.uniformsList}function Wt(S,q){let K=Q.get(S);K.outputColorSpace=q.outputColorSpace,K.batching=q.batching,K.batchingColor=q.batchingColor,K.instancing=q.instancing,K.instancingColor=q.instancingColor,K.instancingMorph=q.instancingMorph,K.skinning=q.skinning,K.morphTargets=q.morphTargets,K.morphNormals=q.morphNormals,K.morphColors=q.morphColors,K.morphTargetsCount=q.morphTargetsCount,K.numClippingPlanes=q.numClippingPlanes,K.numIntersection=q.numClipIntersection,K.vertexAlphas=q.vertexAlphas,K.vertexTangents=q.vertexTangents,K.toneMapping=q.toneMapping}ot.setAnimationLoop((function(S){Bt&&Bt(S)})),typeof self<"u"&&ot.setContext(self),this.setAnimationLoop=function(S){Bt=S,Ce.setAnimationLoop(S),S===null?ot.stop():ot.start()},Ce.addEventListener("sessionstart",kt),Ce.addEventListener("sessionend",qe),this.render=function(S,q){if(q!==void 0&&q.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(I===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Ce.enabled===!0&&Ce.isPresenting===!0&&(Ce.cameraAutoUpdate===!0&&Ce.updateCamera(q),q=Ce.getCamera()),S.isScene===!0&&S.onBeforeRender(x,S,q,z),g=Ae.get(S,y.length),g.init(q),y.push(g),T.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),ge.setFromProjectionMatrix(T),w=this.localClippingEnabled,ce=De.init(this.clippingPlanes,w),f=Ue.get(S,v.length),f.init(),v.push(f),Ce.enabled===!0&&Ce.isPresenting===!0){let de=x.xr.getDepthSensingMesh();de!==null&&Qe(de,q,-1/0,x.sortObjects)}Qe(S,q,0,x.sortObjects),f.finish(),x.sortObjects===!0&&f.sort(le,fe),M=Ce.enabled===!1||Ce.isPresenting===!1||Ce.hasDepthSensing()===!1,M&&ze.addToRenderList(f,S),this.info.render.frame++,ce===!0&&De.beginShadows();let K=g.state.shadowsArray;ve.render(K,S,q),ce===!0&&De.endShadows(),this.info.autoReset===!0&&this.info.reset();let ae=f.opaque,J=f.transmissive;if(g.setupLights(),q.isArrayCamera){let de=q.cameras;if(J.length>0)for(let Te=0,ye=de.length;Te<ye;Te++)mt(ae,J,S,de[Te]);M&&ze.render(S);for(let Te=0,ye=de.length;Te<ye;Te++){let Ie=de[Te];nt(f,S,Ie,Ie.viewport)}}else J.length>0&&mt(ae,J,S,q),M&&ze.render(S),nt(f,S,q);z!==null&&(te.updateMultisampleRenderTarget(z),te.updateRenderTargetMipmap(z)),S.isScene===!0&&S.onAfterRender(x,S,q),ue.resetDefaultState(),P=-1,X=null,y.pop(),y.length>0?(g=y[y.length-1],ce===!0&&De.setGlobalState(x.clippingPlanes,g.state.camera)):g=null,v.pop(),f=v.length>0?v[v.length-1]:null},this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(S,q,K){Q.get(S.texture).__webglTexture=q,Q.get(S.depthTexture).__webglTexture=K;let ae=Q.get(S);ae.__hasExternalTextures=!0,ae.__autoAllocateDepthBuffer=K===void 0,ae.__autoAllocateDepthBuffer||V.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ae.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,q){let K=Q.get(S);K.__webglFramebuffer=q,K.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(S,q=0,K=0){z=S,A=q,F=K;let ae=!0,J=null,de=!1,Te=!1;if(S){let ye=Q.get(S);if(ye.__useDefaultFramebuffer!==void 0)B.bindFramebuffer(O.FRAMEBUFFER,null),ae=!1;else if(ye.__webglFramebuffer===void 0)te.setupRenderTarget(S);else if(ye.__hasExternalTextures)te.rebindTextures(S,Q.get(S.texture).__webglTexture,Q.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Oe=S.depthTexture;if(ye.__boundDepthTexture!==Oe){if(Oe!==null&&Q.has(Oe)&&(S.width!==Oe.image.width||S.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(S)}}let Ie=S.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(Te=!0);let Le=Q.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(J=Array.isArray(Le[q])?Le[q][K]:Le[q],de=!0):J=S.samples>0&&te.useMultisampledRTT(S)===!1?Q.get(S).__webglMultisampledFramebuffer:Array.isArray(Le)?Le[K]:Le,H.copy(S.viewport),Y.copy(S.scissor),U=S.scissorTest}else H.copy($).multiplyScalar(W).floor(),Y.copy(ie).multiplyScalar(W).floor(),U=re;if(B.bindFramebuffer(O.FRAMEBUFFER,J)&&ae&&B.drawBuffers(S,J),B.viewport(H),B.scissor(Y),B.setScissorTest(U),de){let ye=Q.get(S.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+q,ye.__webglTexture,K)}else if(Te){let ye=Q.get(S.texture),Ie=q||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,ye.__webglTexture,K||0,Ie)}P=-1},this.readRenderTargetPixels=function(S,q,K,ae,J,de,Te){if(!S||!S.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Q.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Te!==void 0&&(ye=ye[Te]),ye){B.bindFramebuffer(O.FRAMEBUFFER,ye);try{let Ie=S.texture,Le=Ie.format,Oe=Ie.type;if(!ee.textureFormatReadable(Le))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable(Oe))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");q>=0&&q<=S.width-ae&&K>=0&&K<=S.height-J&&O.readPixels(q,K,ae,J,oe.convert(Le),oe.convert(Oe),de)}finally{let Ie=z!==null?Q.get(z).__webglFramebuffer:null;B.bindFramebuffer(O.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(S,q,K,ae,J,de,Te){if(!S||!S.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Q.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Te!==void 0&&(ye=ye[Te]),ye){let Ie=S.texture,Le=Ie.format,Oe=Ie.type;if(!ee.textureFormatReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=S.width-ae&&K>=0&&K<=S.height-J){B.bindFramebuffer(O.FRAMEBUFFER,ye);let Ne=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ne),O.bufferData(O.PIXEL_PACK_BUFFER,de.byteLength,O.STREAM_READ),O.readPixels(q,K,ae,J,oe.convert(Le),oe.convert(Oe),0);let He=z!==null?Q.get(z).__webglFramebuffer:null;B.bindFramebuffer(O.FRAMEBUFFER,He);let _t=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await(function(et,dt,pt){return new Promise((function($e,At){setTimeout((function wt(){switch(et.clientWaitSync(dt,et.SYNC_FLUSH_COMMANDS_BIT,0)){case et.WAIT_FAILED:At();break;case et.TIMEOUT_EXPIRED:setTimeout(wt,pt);break;default:$e()}}),pt)}))})(O,_t,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ne),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,de),O.deleteBuffer(Ne),O.deleteSync(_t),de}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,q=null,K=0){S.isTexture!==!0&&(Or("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,S=arguments[1]);let ae=Math.pow(2,-K),J=Math.floor(S.image.width*ae),de=Math.floor(S.image.height*ae),Te=q!==null?q.x:0,ye=q!==null?q.y:0;te.setTexture2D(S,0),O.copyTexSubImage2D(O.TEXTURE_2D,K,0,0,Te,ye,J,de),B.unbindTexture()},this.copyTextureToTexture=function(S,q,K=null,ae=null,J=0){let de,Te,ye,Ie,Le,Oe,Ne,He,_t;S.isTexture!==!0&&(Or("WebGLRenderer: copyTextureToTexture function signature has changed."),ae=arguments[0]||null,S=arguments[1],q=arguments[2],J=arguments[3]||0,K=null);let et=S.isCompressedTexture?S.mipmaps[J]:S.image;K!==null?(de=K.max.x-K.min.x,Te=K.max.y-K.min.y,ye=K.isBox3?K.max.z-K.min.z:1,Ie=K.min.x,Le=K.min.y,Oe=K.isBox3?K.min.z:0):(de=et.width,Te=et.height,ye=et.depth||1,Ie=0,Le=0,Oe=0),ae!==null?(Ne=ae.x,He=ae.y,_t=ae.z):(Ne=0,He=0,_t=0);let dt=oe.convert(q.format),pt=oe.convert(q.type),$e;q.isData3DTexture?(te.setTexture3D(q,0),$e=O.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(te.setTexture2DArray(q,0),$e=O.TEXTURE_2D_ARRAY):(te.setTexture2D(q,0),$e=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,q.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,q.unpackAlignment);let At=O.getParameter(O.UNPACK_ROW_LENGTH),wt=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Fe=O.getParameter(O.UNPACK_SKIP_PIXELS),xe=O.getParameter(O.UNPACK_SKIP_ROWS),Xt=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,et.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,et.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Ie),O.pixelStorei(O.UNPACK_SKIP_ROWS,Le),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Oe);let Tt=S.isDataArrayTexture||S.isData3DTexture,zt=q.isDataArrayTexture||q.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let it=Q.get(S),mi=Q.get(q),gi=Q.get(it.__renderTarget),Ui=Q.get(mi.__renderTarget);B.bindFramebuffer(O.READ_FRAMEBUFFER,gi.__webglFramebuffer),B.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ui.__webglFramebuffer);for(let Ht=0;Ht<ye;Ht++)Tt&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Q.get(S).__webglTexture,J,Oe+Ht),S.isDepthTexture?(zt&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Q.get(q).__webglTexture,J,_t+Ht),O.blitFramebuffer(Ie,Le,de,Te,Ne,He,de,Te,O.DEPTH_BUFFER_BIT,O.NEAREST)):zt?O.copyTexSubImage3D($e,J,Ne,He,_t+Ht,Ie,Le,de,Te):O.copyTexSubImage2D($e,J,Ne,He,_t+Ht,Ie,Le,de,Te);B.bindFramebuffer(O.READ_FRAMEBUFFER,null),B.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else zt?S.isDataTexture||S.isData3DTexture?O.texSubImage3D($e,J,Ne,He,_t,de,Te,ye,dt,pt,et.data):q.isCompressedArrayTexture?O.compressedTexSubImage3D($e,J,Ne,He,_t,de,Te,ye,dt,et.data):O.texSubImage3D($e,J,Ne,He,_t,de,Te,ye,dt,pt,et):S.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,J,Ne,He,de,Te,dt,pt,et.data):S.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,J,Ne,He,et.width,et.height,dt,et.data):O.texSubImage2D(O.TEXTURE_2D,J,Ne,He,de,Te,dt,pt,et);O.pixelStorei(O.UNPACK_ROW_LENGTH,At),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,wt),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Fe),O.pixelStorei(O.UNPACK_SKIP_ROWS,xe),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Xt),J===0&&q.generateMipmaps&&O.generateMipmap($e),B.unbindTexture()},this.copyTextureToTexture3D=function(S,q,K=null,ae=null,J=0){return S.isTexture!==!0&&(Or("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,ae=arguments[1]||null,S=arguments[2],q=arguments[3],J=arguments[4]||0),Or('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,q,K,ae,J)},this.initRenderTarget=function(S){Q.get(S).__webglFramebuffer===void 0&&te.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?te.setTextureCube(S,0):S.isData3DTexture?te.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?te.setTexture2DArray(S,0):te.setTexture2D(S,0),B.unbindTexture()},this.resetState=function(){A=0,F=0,z=null,B.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}};var mr=class extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},gl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=$o,this.updateRanges=[],this.version=0,this.uuid=Zn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},$t=new E,pa=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Rn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=yt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Rn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Rn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Rn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Rn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),i=yt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),i=yt(i,this.array),s=yt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new un(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Xr=class extends di{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new We(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ki,Ur=new E,$i=new E,Qi=new E,er=new pe,Dr=new pe,Wh=new Ke,Bs=new E,Nr=new E,zs=new E,dh=new pe,ho=new pe,ph=new pe,fa=class extends Zt{constructor(e=new Xr){if(super(),this.isSprite=!0,this.type="Sprite",Ki===void 0){Ki=new It;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new gl(t,5);Ki.setIndex([0,1,2,0,2,3]),Ki.setAttribute("position",new pa(n,3,0,!1)),Ki.setAttribute("uv",new pa(n,2,3,!1))}this.geometry=Ki,this.material=e,this.center=new pe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),$i.setFromMatrixScale(this.matrixWorld),Wh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Qi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&$i.multiplyScalar(-Qi.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let a=this.center;Hs(Bs.set(-.5,-.5,0),Qi,a,$i,i,s),Hs(Nr.set(.5,-.5,0),Qi,a,$i,i,s),Hs(zs.set(.5,.5,0),Qi,a,$i,i,s),dh.set(0,0),ho.set(1,0),ph.set(1,1);let o=e.ray.intersectTriangle(Bs,Nr,zs,!1,Ur);if(o===null&&(Hs(Nr.set(-.5,.5,0),Qi,a,$i,i,s),ho.set(0,1),o=e.ray.intersectTriangle(Bs,zs,Nr,!1,Ur),o===null))return;let l=e.ray.origin.distanceTo(Ur);l<e.near||l>e.far||t.push({distance:l,point:Ur.clone(),uv:qn.getInterpolation(Ur,Bs,Nr,zs,dh,ho,ph,new pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Hs(r,e,t,n,i,s){er.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(Dr.x=s*er.x-i*er.y,Dr.y=i*er.x+s*er.y):Dr.copy(er),r.copy(e),r.x+=Dr.x,r.y+=Dr.y,r.applyMatrix4(Wh)}var of=new E,lf=new E;var cf=new E,hf=new ct,uf=new ct,df=new E,pf=new Ke,ff=new E,mf=new Ln,gf=new Ke,vf=new ur;var yf=new Ke,_f=new Ke;var xf=new Ke,Mf=new Ke;var bf=new Pn,Sf=new Ke,wf=new ht,Tf=new Ln;var vl=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},Ef=new Ke,Af=new We(1,1,1),Rf=new pr,Cf=new Pn,If=new Ln,Pf=new E,Lf=new E,Uf=new E,Df=new vl,Nf=new ht;var kf=new E,Of=new E,Ff=new Ke,Bf=new ur,zf=new Ln,Hf=new E,Gf=new E;var Vf=new E,Wf=new E;var Xf=new Ke,qf=new ur,jf=new Ln,Yf=new E;var qr=class extends hn{constructor(e,t,n,i,s,a,o,l,c){super(e,t,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,s=n.length,a;a=t||e*n[s-1];let o,l=0,c=s-1;for(;l<=c;)if(i=Math.floor(l+(c-l)/2),o=n[i]-a,o<0)l=i+1;else{if(!(o>0)){c=i;break}c=i-1}if(i=c,n[i]===a)return i/(s-1);let h=n[i];return(i+(a-h)/(n[i+1]-h))/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),l=t||(a.isVector2?new pe:new E);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new E,i=[],s=[],a=[],o=new E,l=new Ke;for(let p=0;p<=e;p++){let m=p/e;i[p]=this.getTangentAt(m,new E)}s[0]=new E,a[0]=new E;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Ft(i[p-1].dot(i[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(i[p],s[p])}if(t===!0){let p=Math.acos(Ft(s[0].dot(s[e]),-1,1));p/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(i[m],p*m)),a[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},jr=class extends mn{constructor(e=0,t=0,n=1,i=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new pe){let n=t,i=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(s=a?0:i),this.aClockwise!==!0||a||(s===i?s=-i:s-=i);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},yl=class extends jr{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ql(){let r=0,e=0,t=0,n=0;function i(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){i(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,d){let u=(a-s)/c-(o-s)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,p*=h,i(a,o,u,p)},calc:function(s){let a=s*s;return r+e*s+t*a+n*(a*s)}}}var Gs=new E,uo=new Ql,po=new Ql,fo=new Ql,Yr=class extends mn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new E){let n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=i[(c-1)%s]:(Gs.subVectors(i[0],i[1]).add(i[0]),o=Gs);let d=i[c%s],u=i[(c+1)%s];if(this.closed||c+2<s?l=i[(c+2)%s]:(Gs.subVectors(i[s-1],i[s-2]).add(i[s-1]),l=Gs),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(d),p),_=Math.pow(d.distanceToSquared(u),p),f=Math.pow(u.distanceToSquared(l),p);_<1e-4&&(_=1),m<1e-4&&(m=_),f<1e-4&&(f=_),uo.initNonuniformCatmullRom(o.x,d.x,u.x,l.x,m,_,f),po.initNonuniformCatmullRom(o.y,d.y,u.y,l.y,m,_,f),fo.initNonuniformCatmullRom(o.z,d.z,u.z,l.z,m,_,f)}else this.curveType==="catmullrom"&&(uo.initCatmullRom(o.x,d.x,u.x,l.x,this.tension),po.initCatmullRom(o.y,d.y,u.y,l.y,this.tension),fo.initCatmullRom(o.z,d.z,u.z,l.z,this.tension));return n.set(uo.calc(h),po.calc(h),fo.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new E().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function fh(r,e,t,n,i){let s=.5*(n-e),a=.5*(i-t),o=r*r;return(2*t-2*n+s+a)*(r*o)+(-3*t+3*n-2*s-a)*o+s*r+t}function Br(r,e,t,n){return(function(i,s){let a=1-i;return a*a*s})(r,e)+(function(i,s){return 2*(1-i)*i*s})(r,t)+(function(i,s){return i*i*s})(r,n)}function zr(r,e,t,n,i){return(function(s,a){let o=1-s;return o*o*o*a})(r,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,t)+(function(s,a){return 3*(1-s)*s*s*a})(r,n)+(function(s,a){return s*s*s*a})(r,i)}var ma=class extends mn{constructor(e=new pe,t=new pe,n=new pe,i=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new pe){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(zr(e,i.x,s.x,a.x,o.x),zr(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_l=class extends mn{constructor(e=new E,t=new E,n=new E,i=new E){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new E){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(zr(e,i.x,s.x,a.x,o.x),zr(e,i.y,s.y,a.y,o.y),zr(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ga=class extends mn{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xl=class extends mn{constructor(e=new E,t=new E){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new E){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new E){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},va=class extends mn{constructor(e=new pe,t=new pe,n=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new pe){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(Br(e,i.x,s.x,a.x),Br(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ya=class extends mn{constructor(e=new E,t=new E,n=new E){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new E){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(Br(e,i.x,s.x,a.x),Br(e,i.y,s.y,a.y),Br(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_a=class extends mn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(fh(o,l.x,c.x,h.x,d.x),fh(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new pe().fromArray(i))}return this}},xa=Object.freeze({__proto__:null,ArcCurve:yl,CatmullRomCurve3:Yr,CubicBezierCurve:ma,CubicBezierCurve3:_l,EllipseCurve:jr,LineCurve:ga,LineCurve3:xl,QuadraticBezierCurve:va,QuadraticBezierCurve3:ya,SplineCurve:_a}),Ml=class extends mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xa[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new xa[i.type]().fromJSON(i))}return this}},Zr=class extends Ml{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ga(this.currentPoint.clone(),new pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new va(this.currentPoint.clone(),new pe(e,t),new pe(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){let o=new ma(this.currentPoint.clone(),new pe(e,t),new pe(n,i),new pe(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new _a(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,s,a,o,l),this}absellipse(e,t,n,i,s,a,o,l){let c=new jr(e,t,n,i,s,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ma=class r extends It{constructor(e=[new pe(0,-.5),new pe(.5,0),new pe(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Ft(i,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/t,d=new E,u=new pe,p=new E,m=new E,_=new E,f=0,g=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:f=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,p.x=1*g,p.y=-f,p.z=0*g,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:f=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,p.x=1*g,p.y=-f,p.z=0*g,m.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(m)}for(let v=0;v<=t;v++){let y=n+v*h*i,x=Math.sin(y),I=Math.cos(y);for(let A=0;A<=e.length-1;A++){d.x=e[A].x*x,d.y=e[A].y,d.z=e[A].x*I,a.push(d.x,d.y,d.z),u.x=v/t,u.y=A/(e.length-1),o.push(u.x,u.y);let F=l[3*A+0]*x,z=l[3*A+1],P=l[3*A+0]*I;c.push(F,z,P)}}for(let v=0;v<t;v++)for(let y=0;y<e.length-1;y++){let x=y+v*e.length,I=x,A=x+e.length,F=x+e.length+1,z=x+1;s.push(I,A,z),s.push(F,z,A)}this.setIndex(s),this.setAttribute("position",new Xe(a,3)),this.setAttribute("uv",new Xe(o,2)),this.setAttribute("normal",new Xe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},gr=class r extends Ma{constructor(e=1,t=1,n=4,i=8){let s=new Zr;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},Jr=class r extends It{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new E,h=new pe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=n+d/t*i;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Xe(a,3)),this.setAttribute("normal",new Xe(o,3)),this.setAttribute("uv",new Xe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},vr=class r extends It{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],d=[],u=[],p=[],m=0,_=[],f=n/2,g=0;function v(y){let x=m,I=new pe,A=new E,F=0,z=y===!0?e:t,P=y===!0?1:-1;for(let H=1;H<=i;H++)d.push(0,f*P,0),u.push(0,P,0),p.push(.5,.5),m++;let X=m;for(let H=0;H<=i;H++){let Y=H/i*l+o,U=Math.cos(Y),G=Math.sin(Y);A.x=z*G,A.y=f*P,A.z=z*U,d.push(A.x,A.y,A.z),u.push(0,P,0),I.x=.5*U+.5,I.y=.5*G*P+.5,p.push(I.x,I.y),m++}for(let H=0;H<i;H++){let Y=x+H,U=X+H;y===!0?h.push(U,U+1,Y):h.push(U+1,U,Y),F+=3}c.addGroup(g,F,y===!0?1:2),g+=F}(function(){let y=new E,x=new E,I=0,A=(t-e)/n;for(let F=0;F<=s;F++){let z=[],P=F/s,X=P*(t-e)+e;for(let H=0;H<=i;H++){let Y=H/i,U=Y*l+o,G=Math.sin(U),N=Math.cos(U);x.x=X*G,x.y=-P*n+f,x.z=X*N,d.push(x.x,x.y,x.z),y.set(G,A,N).normalize(),u.push(y.x,y.y,y.z),p.push(Y,1-P),z.push(m++)}_.push(z)}for(let F=0;F<i;F++)for(let z=0;z<s;z++){let P=_[z][F],X=_[z+1][F],H=_[z+1][F+1],Y=_[z][F+1];(e>0||z!==0)&&(h.push(P,X,Y),I+=3),(t>0||z!==s-1)&&(h.push(X,H,Y),I+=3)}c.addGroup(g,I,0),g+=I})(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Xe(d,3)),this.setAttribute("normal",new Xe(u,3)),this.setAttribute("uv",new Xe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Kr=class r extends vr{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ii=class r extends It{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],a=[];function o(u,p,m,_){let f=_+1,g=[];for(let v=0;v<=f;v++){g[v]=[];let y=u.clone().lerp(m,v/f),x=p.clone().lerp(m,v/f),I=f-v;for(let A=0;A<=I;A++)g[v][A]=A===0&&v===f?y:y.clone().lerp(x,A/I)}for(let v=0;v<f;v++)for(let y=0;y<2*(f-v)-1;y++){let x=Math.floor(y/2);y%2==0?(l(g[v][x+1]),l(g[v+1][x]),l(g[v][x])):(l(g[v][x+1]),l(g[v+1][x+1]),l(g[v+1][x]))}}function l(u){s.push(u.x,u.y,u.z)}function c(u,p){let m=3*u;p.x=e[m+0],p.y=e[m+1],p.z=e[m+2]}function h(u,p,m,_){_<0&&u.x===1&&(a[p]=u.x-1),m.x===0&&m.z===0&&(a[p]=_/2/Math.PI+.5)}function d(u){return Math.atan2(u.z,-u.x)}(function(u){let p=new E,m=new E,_=new E;for(let f=0;f<t.length;f+=3)c(t[f+0],p),c(t[f+1],m),c(t[f+2],_),o(p,m,_,u)})(i),(function(u){let p=new E;for(let m=0;m<s.length;m+=3)p.x=s[m+0],p.y=s[m+1],p.z=s[m+2],p.normalize().multiplyScalar(u),s[m+0]=p.x,s[m+1]=p.y,s[m+2]=p.z})(n),(function(){let u=new E;for(let m=0;m<s.length;m+=3){u.x=s[m+0],u.y=s[m+1],u.z=s[m+2];let _=d(u)/2/Math.PI+.5,f=(p=u,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);a.push(_,1-f)}var p;(function(){let m=new E,_=new E,f=new E,g=new E,v=new pe,y=new pe,x=new pe;for(let I=0,A=0;I<s.length;I+=9,A+=6){m.set(s[I+0],s[I+1],s[I+2]),_.set(s[I+3],s[I+4],s[I+5]),f.set(s[I+6],s[I+7],s[I+8]),v.set(a[A+0],a[A+1]),y.set(a[A+2],a[A+3]),x.set(a[A+4],a[A+5]),g.copy(m).add(_).add(f).divideScalar(3);let F=d(g);h(v,A+0,m,F),h(y,A+2,_,F),h(x,A+4,f,F)}})(),(function(){for(let m=0;m<a.length;m+=6){let _=a[m+0],f=a[m+2],g=a[m+4],v=Math.max(_,f,g),y=Math.min(_,f,g);v>.9&&y<.1&&(_<.2&&(a[m+0]+=1),f<.2&&(a[m+2]+=1),g<.2&&(a[m+4]+=1))}})()})(),this.setAttribute("position",new Xe(s,3)),this.setAttribute("normal",new Xe(s.slice(),3)),this.setAttribute("uv",new Xe(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},bl=class r extends Ii{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Vs=new E,Ws=new E,mo=new E,Xs=new qn,Sl=class extends It{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(ea*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u={},p=[];for(let m=0;m<l;m+=3){a?(c[0]=a.getX(m),c[1]=a.getX(m+1),c[2]=a.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:_,b:f,c:g}=Xs;if(_.fromBufferAttribute(o,c[0]),f.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),Xs.getNormal(mo),d[0]=`${Math.round(_.x*i)},${Math.round(_.y*i)},${Math.round(_.z*i)}`,d[1]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,d[2]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,d[0]!==d[1]&&d[1]!==d[2]&&d[2]!==d[0])for(let v=0;v<3;v++){let y=(v+1)%3,x=d[v],I=d[y],A=Xs[h[v]],F=Xs[h[y]],z=`${x}_${I}`,P=`${I}_${x}`;P in u&&u[P]?(mo.dot(u[P].normal)<=s&&(p.push(A.x,A.y,A.z),p.push(F.x,F.y,F.z)),u[P]=null):z in u||(u[z]={index0:c[v],index1:c[y],normal:mo.clone()})}}for(let m in u)if(u[m]){let{index0:_,index1:f}=u[m];Vs.fromBufferAttribute(o,_),Ws.fromBufferAttribute(o,f),p.push(Vs.x,Vs.y,Vs.z),p.push(Ws.x,Ws.y,Ws.z)}this.setAttribute("position",new Xe(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Nn=class extends Zr{constructor(e){super(e),this.uuid=Zn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Zr().fromJSON(i))}return this}},Dp=function(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=mh(r,0,i,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,d,u,p;if(n&&(s=(function(m,_,f,g){let v=[],y,x,I,A,F;for(y=0,x=_.length;y<x;y++)I=_[y]*g,A=y<x-1?_[y+1]*g:m.length,F=mh(m,I,A,g,!1),F===F.next&&(F.steiner=!0),v.push(Gp(F));for(v.sort(Bp),y=0;y<v.length;y++)f=zp(v[y],f);return f})(r,e,s,t)),r.length>80*t){o=c=r[0],l=h=r[1];for(let m=t;m<i;m+=t)d=r[m],u=r[m+1],d<o&&(o=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return $r(s,a,t,o,l,p,0),a};function mh(r,e,t,n,i){let s,a;if(i===(function(o,l,c,h){let d=0;for(let u=l,p=c-h;u<c;u+=h)d+=(o[p]-o[u])*(o[u+1]+o[p+1]),p=u;return d})(r,e,t,n)>0)for(s=e;s<t;s+=n)a=gh(s,r[s],r[s+1],a);else for(s=t-n;s>=e;s-=n)a=gh(s,r[s],r[s+1],a);return a&&Ra(a,a.next)&&(es(a),a=a.next),a}function Pi(r,e){if(!r)return r;e||(e=r);let t,n=r;do if(t=!1,n.steiner||!Ra(n,n.next)&&Et(n.prev,n,n.next)!==0)n=n.next;else{if(es(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function $r(r,e,t,n,i,s,a){if(!r)return;!a&&s&&(function(h,d,u,p){let m=h;do m.z===0&&(m.z=wl(m.x,m.y,d,u,p)),m.prevZ=m.prev,m.nextZ=m.next,m=m.next;while(m!==h);m.prevZ.nextZ=null,m.prevZ=null,(function(_){let f,g,v,y,x,I,A,F,z=1;do{for(g=_,_=null,x=null,I=0;g;){for(I++,v=g,A=0,f=0;f<z&&(A++,v=v.nextZ,v);f++);for(F=z;A>0||F>0&&v;)A!==0&&(F===0||!v||g.z<=v.z)?(y=g,g=g.nextZ,A--):(y=v,v=v.nextZ,F--),x?x.nextZ=y:_=y,y.prevZ=x,x=y;g=v}x.nextZ=null,z*=2}while(I>1)})(m)})(r,n,i,s);let o,l,c=r;for(;r.prev!==r.next;)if(o=r.prev,l=r.next,s?kp(r,n,i,s):Np(r))e.push(o.i/t|0),e.push(r.i/t|0),e.push(l.i/t|0),es(r),r=l.next,c=l.next;else if((r=l)===c){a?a===1?$r(r=Op(Pi(r),e,t),e,t,n,i,s,2):a===2&&Fp(r,e,t,n,i,s):$r(Pi(r),e,t,n,i,s,1);break}}function Np(r){let e=r.prev,t=r,n=r.next;if(Et(e,t,n)>=0)return!1;let i=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=i<s?i<a?i:a:s<a?s:a,d=o<l?o<c?o:c:l<c?l:c,u=i>s?i>a?i:a:s>a?s:a,p=o>l?o>c?o:c:l>c?l:c,m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=p&&ir(i,o,s,l,a,c,m.x,m.y)&&Et(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function kp(r,e,t,n){let i=r.prev,s=r,a=r.next;if(Et(i,s,a)>=0)return!1;let o=i.x,l=s.x,c=a.x,h=i.y,d=s.y,u=a.y,p=o<l?o<c?o:c:l<c?l:c,m=h<d?h<u?h:u:d<u?d:u,_=o>l?o>c?o:c:l>c?l:c,f=h>d?h>u?h:u:d>u?d:u,g=wl(p,m,e,t,n),v=wl(_,f,e,t,n),y=r.prevZ,x=r.nextZ;for(;y&&y.z>=g&&x&&x.z<=v;){if(y.x>=p&&y.x<=_&&y.y>=m&&y.y<=f&&y!==i&&y!==a&&ir(o,h,l,d,c,u,y.x,y.y)&&Et(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=p&&x.x<=_&&x.y>=m&&x.y<=f&&x!==i&&x!==a&&ir(o,h,l,d,c,u,x.x,x.y)&&Et(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=g;){if(y.x>=p&&y.x<=_&&y.y>=m&&y.y<=f&&y!==i&&y!==a&&ir(o,h,l,d,c,u,y.x,y.y)&&Et(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=v;){if(x.x>=p&&x.x<=_&&x.y>=m&&x.y<=f&&x!==i&&x!==a&&ir(o,h,l,d,c,u,x.x,x.y)&&Et(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Op(r,e,t){let n=r;do{let i=n.prev,s=n.next.next;!Ra(i,s)&&Xh(i,n,n.next,s)&&Qr(i,s)&&Qr(s,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),es(n),es(n.next),n=r=s),n=n.next}while(n!==r);return Pi(n)}function Fp(r,e,t,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Vp(a,o)){let l=qh(a,o);return a=Pi(a,a.next),l=Pi(l,l.next),$r(a,e,t,n,i,s,0),void $r(l,e,t,n,i,s,0)}o=o.next}a=a.next}while(a!==r)}function Bp(r,e){return r.x-e.x}function zp(r,e){let t=(function(i,s){let a,o=s,l=-1/0,c=i.x,h=i.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let f=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(f<=c&&f>l&&(l=f,a=o.x<o.next.x?o:o.next,f===c))return a}o=o.next}while(o!==s);if(!a)return null;let d=a,u=a.x,p=a.y,m,_=1/0;o=a;do c>=o.x&&o.x>=u&&c!==o.x&&ir(h<p?c:l,h,u,p,h<p?l:c,h,o.x,o.y)&&(m=Math.abs(h-o.y)/(c-o.x),Qr(o,i)&&(m<_||m===_&&(o.x>a.x||o.x===a.x&&Hp(a,o)))&&(a=o,_=m)),o=o.next;while(o!==d);return a})(r,e);if(!t)return e;let n=qh(t,r);return Pi(n,n.next),Pi(t,t.next)}function Hp(r,e){return Et(r.prev,r,e.prev)<0&&Et(e.next,r,r.next)<0}function wl(r,e,t,n,i){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*i|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Gp(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function ir(r,e,t,n,i,s,a,o){return(i-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(i-a)*(n-o)}function Vp(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&Xh(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1})(r,e)&&(Qr(r,e)&&Qr(e,r)&&(function(t,n){let i=t,s=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do i.y>o!=i.next.y>o&&i.next.y!==i.y&&a<(i.next.x-i.x)*(o-i.y)/(i.next.y-i.y)+i.x&&(s=!s),i=i.next;while(i!==t);return s})(r,e)&&(Et(r.prev,r,e.prev)||Et(r,e.prev,e))||Ra(r,e)&&Et(r.prev,r,r.next)>0&&Et(e.prev,e,e.next)>0)}function Et(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Ra(r,e){return r.x===e.x&&r.y===e.y}function Xh(r,e,t,n){let i=js(Et(r,e,t)),s=js(Et(r,e,n)),a=js(Et(t,n,r)),o=js(Et(t,n,e));return i!==s&&a!==o||!(i!==0||!qs(r,t,e))||!(s!==0||!qs(r,n,e))||!(a!==0||!qs(t,r,n))||!(o!==0||!qs(t,e,n))}function qs(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function js(r){return r>0?1:r<0?-1:0}function Qr(r,e){return Et(r.prev,r,r.next)<0?Et(r,e,r.next)>=0&&Et(r,r.prev,e)>=0:Et(r,e,r.prev)<0||Et(r,r.next,e)<0}function qh(r,e){let t=new Tl(r.i,r.x,r.y),n=new Tl(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function gh(r,e,t,n){let i=new Tl(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function es(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Tl(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var ci=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return .5*n}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];vh(e),yh(n,e);let a=e.length;t.forEach(vh);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,yh(n,t[l]);let o=Dp(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function vh(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function yh(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var fi=class r extends It{constructor(e=new Nn([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Wp,y,x,I,A,F,z=!1;g&&(y=g.getSpacedPoints(h),z=!0,u=!1,x=g.computeFrenetFrames(h,!1),I=new E,A=new E,F=new E),u||(f=0,p=0,m=0,_=0);let P=o.extractPoints(c),X=P.shape,H=P.holes;if(!ci.isClockWise(X)){X=X.reverse();for(let L=0,R=H.length;L<R;L++){let D=H[L];ci.isClockWise(D)&&(H[L]=D.reverse())}}let Y=ci.triangulateShape(X,H),U=X;for(let L=0,R=H.length;L<R;L++){let D=H[L];X=X.concat(D)}function G(L,R,D){return R||console.error("THREE.ExtrudeGeometry: vec does not exist"),L.clone().addScaledVector(R,D)}let N=X.length,Z=Y.length;function j(L,R,D){let M,C,V,ee=L.x-R.x,B=L.y-R.y,ne=D.x-L.x,Q=D.y-L.y,te=ee*ee+B*B,me=ee*Q-B*ne;if(Math.abs(me)>Number.EPSILON){let Se=Math.sqrt(te),Me=Math.sqrt(ne*ne+Q*Q),Pe=R.x-B/Se,he=R.y+ee/Se,ke=((D.x-Q/Me-Pe)*Q-(D.y+ne/Me-he)*ne)/(ee*Q-B*ne);M=Pe+ee*ke-L.x,C=he+B*ke-L.y;let we=M*M+C*C;if(we<=2)return new pe(M,C);V=Math.sqrt(we/2)}else{let Se=!1;ee>Number.EPSILON?ne>Number.EPSILON&&(Se=!0):ee<-Number.EPSILON?ne<-Number.EPSILON&&(Se=!0):Math.sign(B)===Math.sign(Q)&&(Se=!0),Se?(M=-B,C=ee,V=Math.sqrt(te)):(M=ee,C=B,V=Math.sqrt(te/2))}return new pe(M/V,C/V)}let W=[];for(let L=0,R=U.length,D=R-1,M=L+1;L<R;L++,D++,M++)D===R&&(D=0),M===R&&(M=0),W[L]=j(U[L],U[D],U[M]);let le=[],fe,$=W.concat();for(let L=0,R=H.length;L<R;L++){let D=H[L];fe=[];for(let M=0,C=D.length,V=C-1,ee=M+1;M<C;M++,V++,ee++)V===C&&(V=0),ee===C&&(ee=0),fe[M]=j(D[M],D[V],D[ee]);le.push(fe),$=$.concat(fe)}for(let L=0;L<f;L++){let R=L/f,D=p*Math.cos(R*Math.PI/2),M=m*Math.sin(R*Math.PI/2)+_;for(let C=0,V=U.length;C<V;C++){let ee=G(U[C],W[C],M);ge(ee.x,ee.y,-D)}for(let C=0,V=H.length;C<V;C++){let ee=H[C];fe=le[C];for(let B=0,ne=ee.length;B<ne;B++){let Q=G(ee[B],fe[B],M);ge(Q.x,Q.y,-D)}}}let ie=m+_;for(let L=0;L<N;L++){let R=u?G(X[L],$[L],ie):X[L];z?(A.copy(x.normals[0]).multiplyScalar(R.x),I.copy(x.binormals[0]).multiplyScalar(R.y),F.copy(y[0]).add(A).add(I),ge(F.x,F.y,F.z)):ge(R.x,R.y,0)}for(let L=1;L<=h;L++)for(let R=0;R<N;R++){let D=u?G(X[R],$[R],ie):X[R];z?(A.copy(x.normals[L]).multiplyScalar(D.x),I.copy(x.binormals[L]).multiplyScalar(D.y),F.copy(y[L]).add(A).add(I),ge(F.x,F.y,F.z)):ge(D.x,D.y,d/h*L)}for(let L=f-1;L>=0;L--){let R=L/f,D=p*Math.cos(R*Math.PI/2),M=m*Math.sin(R*Math.PI/2)+_;for(let C=0,V=U.length;C<V;C++){let ee=G(U[C],W[C],M);ge(ee.x,ee.y,d+D)}for(let C=0,V=H.length;C<V;C++){let ee=H[C];fe=le[C];for(let B=0,ne=ee.length;B<ne;B++){let Q=G(ee[B],fe[B],M);z?ge(Q.x,Q.y+y[h-1].y,y[h-1].x+D):ge(Q.x,Q.y,d+D)}}}function re(L,R){let D=L.length;for(;--D>=0;){let M=D,C=D-1;C<0&&(C=L.length-1);for(let V=0,ee=h+2*f;V<ee;V++){let B=N*V,ne=N*(V+1);w(R+M+B,R+C+B,R+C+ne,R+M+ne)}}}function ge(L,R,D){l.push(L),l.push(R),l.push(D)}function ce(L,R,D){b(L),b(R),b(D);let M=i.length/3,C=v.generateTopUV(n,i,M-3,M-2,M-1);T(C[0]),T(C[1]),T(C[2])}function w(L,R,D,M){b(L),b(R),b(M),b(R),b(D),b(M);let C=i.length/3,V=v.generateSideWallUV(n,i,C-6,C-3,C-2,C-1);T(V[0]),T(V[1]),T(V[3]),T(V[1]),T(V[2]),T(V[3])}function b(L){i.push(l[3*L+0]),i.push(l[3*L+1]),i.push(l[3*L+2])}function T(L){s.push(L.x),s.push(L.y)}(function(){let L=i.length/3;if(u){let R=0,D=N*R;for(let M=0;M<Z;M++){let C=Y[M];ce(C[2]+D,C[1]+D,C[0]+D)}R=h+2*f,D=N*R;for(let M=0;M<Z;M++){let C=Y[M];ce(C[0]+D,C[1]+D,C[2]+D)}}else{for(let R=0;R<Z;R++){let D=Y[R];ce(D[2],D[1],D[0])}for(let R=0;R<Z;R++){let D=Y[R];ce(D[0]+N*h,D[1]+N*h,D[2]+N*h)}}n.addGroup(L,i.length/3-L,0)})(),(function(){let L=i.length/3,R=0;re(U,R),R+=U.length;for(let D=0,M=H.length;D<M;D++){let C=H[D];re(C,R),R+=C.length}n.addGroup(L,i.length/3-L,1)})()}this.setAttribute("position",new Xe(i,3)),this.setAttribute("uv",new Xe(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];i.shapes.push(o.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new xa[i.type]().fromJSON(i)),new r(n,e.options)}},Wp={generateTopUV:function(r,e,t,n,i){let s=e[3*t],a=e[3*t+1],o=e[3*n],l=e[3*n+1],c=e[3*i],h=e[3*i+1];return[new pe(s,a),new pe(o,l),new pe(c,h)]},generateSideWallUV:function(r,e,t,n,i,s){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],d=e[3*n+2],u=e[3*i],p=e[3*i+1],m=e[3*i+2],_=e[3*s],f=e[3*s+1],g=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new pe(a,1-l),new pe(c,1-d),new pe(u,1-m),new pe(_,1-g)]:[new pe(o,1-l),new pe(h,1-d),new pe(p,1-m),new pe(f,1-g)]}},El=class r extends Ii{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Al=class r extends Ii{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Rl=class r extends It{constructor(e=.5,t=1,n=32,i=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/(i=Math.max(1,i)),p=new E,m=new pe;for(let _=0;_<=i;_++){for(let f=0;f<=n;f++){let g=s+f/n*a;p.x=d*Math.cos(g),p.y=d*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,h.push(m.x,m.y)}d+=u}for(let _=0;_<i;_++){let f=_*(n+1);for(let g=0;g<n;g++){let v=g+f,y=v,x=v+n+1,I=v+n+2,A=v+1;o.push(y,x,A),o.push(x,I,A)}}this.setIndex(o),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(c,3)),this.setAttribute("uv",new Xe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ts=class r extends It{constructor(e=new Nn([new pe(0,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let d=i.length/3,u=h.extractPoints(t),p=u.shape,m=u.holes;ci.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,g=m.length;f<g;f++){let v=m[f];ci.isClockWise(v)===!0&&(m[f]=v.reverse())}let _=ci.triangulateShape(p,m);for(let f=0,g=m.length;f<g;f++){let v=m[f];p=p.concat(v)}for(let f=0,g=p.length;f<g;f++){let v=p[f];i.push(v.x,v.y,0),s.push(0,0,1),a.push(v.x,v.y)}for(let f=0,g=_.length;f<g;f++){let v=_[f],y=v[0]+d,x=v[1]+d,I=v[2]+d;n.push(y,x,I),l+=3}}this.setIndex(n),this.setAttribute("position",new Xe(i,3)),this.setAttribute("normal",new Xe(s,3)),this.setAttribute("uv",new Xe(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let a=t[i];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let a=t[e.shapes[i]];n.push(a)}return new r(n,e.curveSegments)}},Pt=class r extends It{constructor(e=1,t=32,n=16,i=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new E,u=new E,p=[],m=[],_=[],f=[];for(let g=0;g<=n;g++){let v=[],y=g/n,x=0;g===0&&a===0?x=.5/t:g===n&&l===Math.PI&&(x=-.5/t);for(let I=0;I<=t;I++){let A=I/t;d.x=-e*Math.cos(i+A*s)*Math.sin(a+y*o),d.y=e*Math.cos(a+y*o),d.z=e*Math.sin(i+A*s)*Math.sin(a+y*o),m.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),f.push(A+x,1-y),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let y=h[g][v+1],x=h[g][v],I=h[g+1][v],A=h[g+1][v+1];(g!==0||a>0)&&p.push(y,x,A),(g!==n-1||l<Math.PI)&&p.push(x,I,A)}this.setIndex(p),this.setAttribute("position",new Xe(m,3)),this.setAttribute("normal",new Xe(_,3)),this.setAttribute("uv",new Xe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Cl=class r extends Ii{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},gn=class r extends It{constructor(e=1,t=.4,n=12,i=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],l=[],c=[],h=new E,d=new E,u=new E;for(let p=0;p<=n;p++)for(let m=0;m<=i;m++){let _=m/i*s,f=p/n*Math.PI*2;d.x=(e+t*Math.cos(f))*Math.cos(_),d.y=(e+t*Math.cos(f))*Math.sin(_),d.z=t*Math.sin(f),o.push(d.x,d.y,d.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(m/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let m=1;m<=i;m++){let _=(i+1)*p+m-1,f=(i+1)*(p-1)+m-1,g=(i+1)*(p-1)+m,v=(i+1)*p+m;a.push(_,f,v),a.push(f,g,v)}this.setIndex(a),this.setAttribute("position",new Xe(o,3)),this.setAttribute("normal",new Xe(l,3)),this.setAttribute("uv",new Xe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Il=class r extends It{constructor(e=1,t=.4,n=64,i=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:s,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],d=new E,u=new E,p=new E,m=new E,_=new E,f=new E,g=new E;for(let y=0;y<=n;++y){let x=y/n*s*Math.PI*2;v(x,s,a,e,p),v(x+.01,s,a,e,m),f.subVectors(m,p),g.addVectors(m,p),_.crossVectors(f,g),g.crossVectors(_,f),_.normalize(),g.normalize();for(let I=0;I<=i;++I){let A=I/i*Math.PI*2,F=-t*Math.cos(A),z=t*Math.sin(A);d.x=p.x+(F*g.x+z*_.x),d.y=p.y+(F*g.y+z*_.y),d.z=p.z+(F*g.z+z*_.z),l.push(d.x,d.y,d.z),u.subVectors(d,p).normalize(),c.push(u.x,u.y,u.z),h.push(y/n),h.push(I/i)}}for(let y=1;y<=n;y++)for(let x=1;x<=i;x++){let I=(i+1)*(y-1)+(x-1),A=(i+1)*y+(x-1),F=(i+1)*y+x,z=(i+1)*(y-1)+x;o.push(I,A,z),o.push(A,F,z)}function v(y,x,I,A,F){let z=Math.cos(y),P=Math.sin(y),X=I/x*y,H=Math.cos(X);F.x=A*(2+H)*.5*z,F.y=A*(2+H)*P*.5,F.z=A*Math.sin(X)*.5}this.setIndex(o),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(c,3)),this.setAttribute("uv",new Xe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},ns=class r extends It{constructor(e=new ya(new E(-1,-1,0),new E(-1,1,0),new E(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new E,l=new E,c=new pe,h=new E,d=[],u=[],p=[],m=[];function _(f){h=e.getPointAt(f/t,h);let g=a.normals[f],v=a.binormals[f];for(let y=0;y<=i;y++){let x=y/i*Math.PI*2,I=Math.sin(x),A=-Math.cos(x);l.x=A*g.x+I*v.x,l.y=A*g.y+I*v.y,l.z=A*g.z+I*v.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}(function(){for(let f=0;f<t;f++)_(f);_(s===!1?t:0),(function(){for(let f=0;f<=t;f++)for(let g=0;g<=i;g++)c.x=f/t,c.y=g/i,p.push(c.x,c.y)})(),(function(){for(let f=1;f<=t;f++)for(let g=1;g<=i;g++){let v=(i+1)*(f-1)+(g-1),y=(i+1)*f+(g-1),x=(i+1)*f+g,I=(i+1)*(f-1)+g;m.push(v,y,I),m.push(y,x,I)}})()})(),this.setIndex(m),this.setAttribute("position",new Xe(d,3)),this.setAttribute("normal",new Xe(u,3)),this.setAttribute("uv",new Xe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new xa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Pl=class extends It{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new E,s=new E;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let d=l[c],u=d.start;for(let p=u,m=u+d.count;p<m;p+=3)for(let _=0;_<3;_++){let f=o.getX(p+_),g=o.getX(p+(_+1)%3);i.fromBufferAttribute(a,f),s.fromBufferAttribute(a,g),_h(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,d=3*o+(c+1)%3;i.fromBufferAttribute(a,h),s.fromBufferAttribute(a,d),_h(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Xe(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function _h(r,e,t){let n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var Zf=Object.freeze({__proto__:null,BoxGeometry:pi,CapsuleGeometry:gr,CircleGeometry:Jr,ConeGeometry:Kr,CylinderGeometry:vr,DodecahedronGeometry:bl,EdgesGeometry:Sl,ExtrudeGeometry:fi,IcosahedronGeometry:El,LatheGeometry:Ma,OctahedronGeometry:Al,PlaneGeometry:Ci,PolyhedronGeometry:Ii,RingGeometry:Rl,ShapeGeometry:ts,SphereGeometry:Pt,TetrahedronGeometry:Cl,TorusGeometry:gn,TorusKnotGeometry:Il,TubeGeometry:ns,WireframeGeometry:Pl});var rn=class extends di{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},sn=class extends rn{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ft(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new We(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new We(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new We(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Ys(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Xp(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var yr=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];t:{e:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break n}if(e>=s)break t;{let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0}}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ll=class extends yr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yc,endingEnd:yc}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case _c:s=e,o=2*t-n;break;case xc:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case _c:a=e,l=2*n-t;break;case xc:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,m=(n-t)/(i-t),_=m*m,f=_*m,g=-u*f+2*u*_-u*m,v=(1+u)*f+(-1.5-2*u)*_+(-.5+u)*m+1,y=(-1-p)*f+(1.5+p)*_+.5*m,x=p*f-p*_;for(let I=0;I!==o;++I)s[I]=g*a[h+I]+v*a[c+I]+y*a[l+I]+x*a[d+I];return s}},Ul=class extends yr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),d=1-h;for(let u=0;u!==o;++u)s[u]=a[c+u]*d+a[l+u]*h;return s}},Dl=class extends yr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},wn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ys(t,this.TimeBufferType),this.values=Ys(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ys(e.times,Array),values:Ys(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ll(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ta:t=this.InterpolantFactoryMethodDiscrete;break;case Ko:t=this.InterpolantFactoryMethodLinear;break;case ka:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ta;case this.InterpolantFactoryMethodLinear:return Ko;case this.InterpolantFactoryMethodSmooth:return ka}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&Xp(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ka,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(i)l=!0;else{let h=o*n,d=h-n,u=h+n;for(let p=0;p!==n;++p){let m=t[h+p];if(m!==t[d+p]||m!==t[u+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let u=0;u!==n;++u)t[d+u]=t[h+u]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};wn.prototype.TimeBufferType=Float32Array,wn.prototype.ValueBufferType=Float32Array,wn.prototype.DefaultInterpolation=Ko;var Ei=class extends wn{constructor(e,t,n){super(e,t,n)}};Ei.prototype.ValueTypeName="bool",Ei.prototype.ValueBufferType=Array,Ei.prototype.DefaultInterpolation=ta,Ei.prototype.InterpolantFactoryMethodLinear=void 0,Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var Nl=class extends wn{};Nl.prototype.ValueTypeName="color";var kl=class extends wn{};kl.prototype.ValueTypeName="number";var Ol=class extends yr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)In.slerpFlat(s,0,a,c-o,a,c,l);return s}},ba=class extends wn{InterpolantFactoryMethodLinear(e){return new Ol(this.times,this.values,this.getValueSize(),e)}};ba.prototype.ValueTypeName="quaternion",ba.prototype.InterpolantFactoryMethodSmooth=void 0;var Ai=class extends wn{constructor(e,t,n){super(e,t,n)}};Ai.prototype.ValueTypeName="string",Ai.prototype.ValueBufferType=Array,Ai.prototype.DefaultInterpolation=ta,Ai.prototype.InterpolantFactoryMethodLinear=void 0,Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Fl=class extends wn{};Fl.prototype.ValueTypeName="vector";var Bl=class{constructor(e,t,n){let i=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){l++,a===!1&&i.onStart!==void 0&&i.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,l),o===l&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],m=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null}}},qp=new Bl,zl=class{constructor(e){this.manager=e!==void 0?e:qp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise((function(i,s){n.load(e,i,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};zl.DEFAULT_MATERIAL_NAME="__DEFAULT";var is=class extends Zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Sa=class extends is{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},go=new Ke,xh=new E,Mh=new E,wa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pr,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;xh.setFromMatrixPosition(e.matrixWorld),t.position.copy(xh),Mh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Mh),t.updateMatrixWorld(),go.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(go),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(go)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var bh=new Ke,kr=new E,vo=new E,Hl=class extends wa{constructor(){super(new Yt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pe(4,2),this._viewportCount=6,this._viewports=[new ct(2,1,1,1),new ct(0,1,1,1),new ct(3,1,1,1),new ct(1,1,1,1),new ct(3,0,1,1),new ct(1,0,1,1)],this._cubeDirections=[new E(1,0,0),new E(-1,0,0),new E(0,0,1),new E(0,0,-1),new E(0,1,0),new E(0,-1,0)],this._cubeUps=[new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,0,1),new E(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),kr.setFromMatrixPosition(e.matrixWorld),n.position.copy(kr),vo.copy(n.position),vo.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(vo),n.updateMatrixWorld(),i.makeTranslation(-kr.x,-kr.y,-kr.z),bh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bh)}},_r=class extends is{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Hl}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Gl=class extends wa{constructor(){super(new ha(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xr=class extends is{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new Gl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Jf=new Ke,Kf=new Ke,$f=new Ke;var Qf=new E,em=new In,tm=new E,nm=new E;var im=new E,rm=new In,sm=new E,am=new E;var ec="\\[\\]\\.:\\/",jp=new RegExp("["+ec+"]","g"),yo="[^"+ec+"]",Yp="[^"+ec.replace("\\.","")+"]",Zp=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",yo)+/(WCOD+)?/.source.replace("WCOD",Yp)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yo)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yo)+"$"),Jp=["material","materials","bones","map"],bt=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(jp,"")}static parseTrackName(e){let t=Zp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Jp.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=class{constructor(r,e,t){let n=t||bt.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,n)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray],bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var om=new Float32Array(1);var lm=new Ke;var cm=new pe;var hm=new E,um=new E;var dm=new E;var pm=new E,fm=new Ke,mm=new Ke;var gm=new E,vm=new We,ym=new We;var _m=new E,xm=new E,Mm=new E;var bm=new E,Sm=new Wr;var wm=new Pn;var Tm=new E;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Ca=class extends mr{constructor(){super();let e=new pi;e.deleteAttribute("uv");let t=new rn({side:Vl}),n=new rn,i=new _r(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let s=new ht(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new ht(e,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new ht(e,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let l=new ht(e,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new ht(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new ht(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let d=new ht(e,n);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);let u=new ht(e,Sr(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);let p=new ht(e,Sr(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);let m=new ht(e,Sr(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let _=new ht(e,Sr(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);let f=new ht(e,Sr(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let g=new ht(e,Sr(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Sr(r){let e=new $n;return e.color.setScalar(r),e}function jh(r,e={}){let t=new da({canvas:r,antialias:!0,alpha:!0,preserveDrawingBuffer:!!e.still});t.setPixelRatio(e.pixelRatio||Math.min(devicePixelRatio,2)),t.outputColorSpace=en,t.toneMapping=wh,t.toneMappingExposure=1.05,t.shadowMap.enabled=!0,t.shadowMap.type=Sh;let n=new mr,i=new fr(t);n.environment=i.fromScene(new Ca,.04).texture,n.environmentIntensity=.5;let s=new Yt(28,1,.1,100);s.position.set(0,.2,11.5),s.lookAt(0,.1,0);let a=new xr(16773606,2.5);a.position.set(-3,4,5),a.castShadow=!0,a.shadow.mapSize.set(1024,1024),a.shadow.radius=8,a.shadow.bias=-5e-4,Object.assign(a.shadow.camera,{left:-3,right:3,top:3,bottom:-3}),n.add(a);let o=new xr(11774207,3);o.position.set(4,2.5,-4),n.add(o);let l=new xr(16756948,1.2);l.position.set(-4,1,-3),n.add(l),n.add(new Sa(14275839,2759200,.55));let c=new _r(10656255,5,4,1.6);c.position.set(0,-2.2,.6),n.add(c);let h=new sn({color:7225640,roughness:.5,sheen:.5,sheenColor:13205594,sheenRoughness:.5,clearcoat:.06,clearcoatRoughness:.6}),d=h.clone();d.color.set(6042656);let u=new sn({color:1708559,roughness:.55,sheen:.8,sheenColor:8017478,sheenRoughness:.35,clearcoat:.15,clearcoatRoughness:.4}),p=new rn({color:15317852,metalness:1,roughness:.22}),m=new rn({color:15131631,metalness:1,roughness:.2}),_=new sn({color:8002347,roughness:.34,clearcoat:1,clearcoatRoughness:.1,sheen:.35,sheenColor:16747168}),f=new sn({color:16052201,roughness:.2,clearcoat:1,clearcoatRoughness:.05}),g=new sn({color:2758156,roughness:.15,clearcoat:1,clearcoatRoughness:.02}),v=new sn({color:328451,roughness:.1,clearcoat:1}),y=new sn({color:5186593,roughness:.4,clearcoat:.4}),x=new rn({color:2755856,roughness:.85}),I=new sn({color:16513267,roughness:.3,clearcoat:.5,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),A=new rn({color:16736168,emissive:16736168,emissiveIntensity:.7,roughness:.3}),F=new rn({color:13222655,emissive:13222655,emissiveIntensity:4,roughness:.3}),z=new Rt;n.add(z),z.position.y=.3;let P=new Rt;z.add(P);let X=new Rt;X.position.set(0,.55,0),P.add(X);let H=(oe,ue,_e=X,O=!0)=>{let Be=new ht(oe,ue);return Be.castShadow=O,Be.receiveShadow=!0,_e.add(Be),Be},Y=(oe,ue,_e,O=X,Be=48)=>H(new ns(new Yr(oe),Be,ue,12),_e,O),U=(oe,ue,_e)=>new E(oe,ue,_e);H(new Pt(1,96,64),h).scale.set(.9,1,.88);let N=H(new Pt(.7,64,48),h);N.position.set(0,-.3,.07),N.scale.set(1.05,.82,.92);for(let oe of[-1,1]){let ue=H(new Pt(.15,32,24),d);ue.position.set(.87*oe,-.02,-.02),ue.scale.set(.5,1,.8),H(new Pt(.05,24,16),p).position.set(.89*oe,-.19,.02)}let Z=H(new Pt(.11,32,24),h);Z.position.set(0,-.1,.85),Z.scale.set(1,.72,.75);let j=[];for(let oe of[-1,1]){let ue=new Rt;ue.position.set(.32*oe,.1,.72),X.add(ue),H(new Pt(.165,48,32),f,ue).scale.set(1,1.05,.7);let _e=new Rt;ue.add(_e),H(new Pt(.1,48,32),g,_e).position.set(0,-.005,.085),H(new Pt(.057,32,24),v,_e).position.set(0,-.005,.132),H(new Pt(.02,16,12),new $n({color:16777215}),_e,!1).position.set(.034,.04,.155);let O=H(new Pt(.182,48,24,0,Math.PI*2,0,Math.PI*.5),h,ue);O.scale.set(1.03,1.06,1.12),O.rotation.x=-.8;let Be=H(new Pt(.18,48,24,0,Math.PI*2,Math.PI*.5,Math.PI*.5),h,ue);Be.scale.set(1.03,1,1.1),Be.rotation.x=.85;let ft=H(new gn(.168,.014,12,48,Math.PI*.9),u,ue);ft.rotation.set(-.35,0,Math.PI*.05),ft.position.set(0,.035,.03),ft.scale.set(1,.84,1),j.push({g:ue,iris:_e,lid:O,lowLid:Be,lash:ft})}let W=[];for(let oe of[-1,1])W.push(Y([U(.15*oe,.33,.83),U(.32*oe,.39,.79),U(.48*oe,.33,.67)],.028,u,X,24));function le(oe,ue,_e,O,Be,ft=!0){let Ce=new fi(oe,{depth:ue,bevelEnabled:ft,bevelThickness:.012,bevelSize:.012,bevelSegments:4,curveSegments:48}),ut=Ce.attributes.position;for(let at=0;at<ut.count;at++){let Ye=ut.getX(at);ut.setZ(at,ut.getZ(at)-Ye*Ye*Be)}return Ce.computeVertexNormals(),Ce.translate(0,O,_e),Ce}let fe=new Rt;X.add(fe);let $=new Nn;$.moveTo(-.27,0),$.quadraticCurveTo(0,-.05,.27,0),$.quadraticCurveTo(0,-.36,-.27,0),H(le($,.03,.77,-.38,.9),x,fe);let ie=new Nn;ie.moveTo(-.23,-.012),ie.quadraticCurveTo(0,-.055,.23,-.012),ie.lineTo(.19,-.085),ie.quadraticCurveTo(0,-.125,-.19,-.085),ie.closePath(),H(le(ie,.02,.83,-.38,.9,!1),I,fe).receiveShadow=!1,fe.traverse(oe=>{oe.castShadow=!1}),Y([-.28,-.14,0,.14,.28].map(oe=>U(oe,-.38-.012*(1-(oe/.28)**2),.855-oe*oe*.9)),.018,y,fe,40),Y([-.27,-.13,0,.13,.27].map(oe=>{let ue=1-(oe/.27)**2;return U(oe,-.38-.19*ue,.85-oe*oe*.9-ue*.035)}),.03,y,fe,40);let re=new Rt;X.add(re),Y([-.22,-.11,0,.11,.22].map(oe=>U(oe,-.4-.07*(1-(oe/.22)**2),.84-oe*oe*.9)),.026,y,re,40);let ge=new Rt;X.add(ge);let ce=H(new Pt(.1,32,24),x,ge);ce.position.set(0,-.42,.79),ce.scale.set(.9,1.15,.4);let w=H(new gn(.095,.028,16,40),y,ge);w.position.set(0,-.42,.82),w.scale.set(.9,1.15,1);let b=H(new Pt(1.03,96,48,0,Math.PI*2,0,1.2),u);b.scale.set(.92,1,.91),b.rotation.x=-.32;let T=new Rt;T.position.set(0,1.22,-.14),T.rotation.x=-.15,X.add(T),H(new Pt(.42,64,48),u,T).scale.set(1.15,.85,1.1),[[.43,.13,-.12],[.34,.12,.06],[.22,.11,.2]].forEach(([oe,ue,_e])=>{let O=H(new gn(oe,ue,32,96),u,T);O.rotation.x=Math.PI/2,O.position.y=_e,O.scale.set(1.1,1.05,1)});let L=H(new gn(.4,.05,16,64),u,T);L.rotation.x=Math.PI/2,L.position.y=-.24,L.scale.set(1.12,1.05,1);for(let[oe,ue,_e]of[[-.95,1,.036],[-1.08,.82,.032]]){let O=[];for(let Be=0;Be<=10;Be++){let ft=Be/10,Ce=.55-ft*ue,ut=.96,at=oe-ft*.1;O.push(U(Math.sin(at)*ut*.93,Ce,Math.cos(at)*ut*.88*Math.sqrt(Math.max(.15,1-Ce*Ce*.8))))}Y(O,_e,u,X,64)}H(new vr(.2,.24,.42,32),d,P).position.set(0,-.48,-.04);let R=H(new gr(.44,.78,16,48),_,P);R.rotation.z=Math.PI/2,R.position.set(0,-.98,0),R.scale.set(1,1,.78);let D=H(new gn(.27,.03,12,48),_,P);D.rotation.x=Math.PI/2,D.position.set(0,-.6,-.02),D.scale.set(1,.9,1);let M=H(new gn(.31,.008,8,64,Math.PI),m,P);M.rotation.set(-.5,0,Math.PI),M.position.set(0,-.6,.26);let C=new Nn;C.moveTo(0,-.1),C.bezierCurveTo(-.16,.02,-.12,.13,-.05,.12),C.bezierCurveTo(-.02,.12,0,.09,0,.07),C.bezierCurveTo(0,.09,.02,.12,.05,.12),C.bezierCurveTo(.12,.13,.16,.02,0,-.1);let V=H(new fi(C,{depth:.035,bevelEnabled:!0,bevelThickness:.018,bevelSize:.018,bevelSegments:4}),A,P);V.position.set(0,-.93,.33);let ee=[];for(let oe of[-1,1]){let ue=new Rt;ue.position.set(.72*oe,-.8,.02),P.add(ue),H(new gr(.1,.34,8,24),_,ue).position.y=-.24;let _e=H(new Pt(.115,32,24),h,ue);_e.position.y=-.5,_e.scale.set(.95,1.05,.85),ue.rotation.z=.42*oe,ee.push({g:ue,s:oe,rest:.42*oe})}let B={};{let oe=new rn({color:723216,roughness:.55,metalness:0,envMapIntensity:.3}),ue=new rn({color:14275839,roughness:.08,metalness:0,transparent:!0,opacity:.1,envMapIntensity:.35,depthWrite:!1}),_e=new Rt;_e.visible=!1,X.add(_e);let O=(qe,ot,Qe)=>{let nt=new Nn,mt=-qe/2,st=-ot/2;return nt.moveTo(mt+Qe,st),nt.lineTo(mt+qe-Qe,st),nt.quadraticCurveTo(mt+qe,st,mt+qe,st+Qe),nt.lineTo(mt+qe,st+ot-Qe),nt.quadraticCurveTo(mt+qe,st+ot,mt+qe-Qe,st+ot),nt.lineTo(mt+Qe,st+ot),nt.quadraticCurveTo(mt,st+ot,mt,st+ot-Qe),nt.lineTo(mt,st+Qe),nt.quadraticCurveTo(mt,st,mt+Qe,st),nt},Be=.46,ft=.34,Ce=.036;for(let qe of[-1,1]){let ot=new Rt;ot.position.set(.335*qe,.095,.95),ot.rotation.set(-.06,.26*qe,0),_e.add(ot);let Qe=O(Be,ft,.15);Qe.holes.push(O(Be-Ce*2,ft-Ce*2,.12));let nt=new fi(Qe,{depth:.03,bevelEnabled:!0,bevelThickness:.012,bevelSize:.01,bevelSegments:3,curveSegments:24});nt.translate(0,0,-.015),H(nt,oe,ot),H(new ts(O(Be-Ce*2+.01,ft-Ce*2+.01,.12),24),ue,ot,!1).renderOrder=2,Y([U(.555*qe,.17,.87),U(.7*qe,.17,.66),U(.86*qe,.15,.36),U(.925*qe,.12,.08),U(.9*qe,.06,-.1)],.02,oe,_e,24)}Y([U(-.115,.16,.99),U(0,.2,1.01),U(.115,.16,.99)],.02,oe,_e,16),B.glasses=_e;let ut=new Rt;ut.visible=!1,ut.position.set(.4,.9,.42),ut.rotation.set(.32,0,-.5),ut.scale.setScalar(1.15),X.add(ut);let at=document.createElement("canvas");at.width=64,at.height=256;let Ye=at.getContext("2d");for(let qe=0;qe<8;qe++)Ye.fillStyle=qe%2?"#6f5cff":"#ff3f93",Ye.fillRect(0,qe*32,64,32);let Ze=new qr(at);Ze.colorSpace=en,H(new Kr(.24,.56,48,1,!0),new sn({map:Ze,roughness:.35,clearcoat:.6,side:Wl}),ut).position.y=.28,H(new gn(.235,.03,12,48),new sn({color:16052714,roughness:.5,sheen:1,sheenColor:16777215}),ut).rotation.x=Math.PI/2,H(new Pt(.075,24,16),p,ut).position.y=.58,B.hat=ut;let St=new Rt;St.visible=!1,St.position.set(0,-.6,.3),St.rotation.x=-.3,P.add(St);let Bt=new sn({color:4864720,roughness:.42,sheen:.25,sheenColor:9405695,sheenRoughness:.5,clearcoat:.2,envMapIntensity:.5}),kt=new Nn;kt.moveTo(0,-.05),kt.quadraticCurveTo(.12,-.16,.2,-.12),kt.quadraticCurveTo(.24,0,.2,.12),kt.quadraticCurveTo(.12,.16,0,.05),kt.closePath();for(let qe of[-1,1]){let ot=new fi(kt,{depth:.05,bevelEnabled:!0,bevelThickness:.025,bevelSize:.02,bevelSegments:4,curveSegments:24});ot.translate(0,0,-.025),H(ot,Bt,St).scale.set(qe,1,1)}H(new Pt(.06,24,16),Bt,St).scale.set(1,1.15,.8),B.bow=St}function ne(oe,ue){let _e=B[oe];return _e?(_e.visible=!!ue,!0):!1}let Q=document.createElement("canvas");Q.width=Q.height=128;let te=Q.getContext("2d"),me=te.createRadialGradient(64,64,0,64,64,64);me.addColorStop(0,"rgba(210,200,255,1)"),me.addColorStop(.35,"rgba(162,153,255,.55)"),me.addColorStop(1,"rgba(162,153,255,0)"),te.fillStyle=me,te.fillRect(0,0,128,128);let Se=new qr(Q),Me=[];for(let oe of[-1,1]){let ue=new Rt;ue.position.set(.42*oe,-1.38,0),P.add(ue),H(new gn(.14,.035,12,40),m,ue).rotation.x=Math.PI/2;let _e=H(new Jr(.12,32),F,ue,!1);_e.rotation.x=Math.PI/2,_e.position.y=-.01;let O=new fa(new Xr({map:Se,blending:Xl,depthWrite:!1,opacity:.9}));O.scale.set(.8,.8,1),O.position.y=-.18,ue.add(O),Me.push(O)}let Pe=new ht(new Ci(2.4,2.4),new $n({map:Se,transparent:!0,blending:Xl,depthWrite:!1}));Pe.rotation.x=-Math.PI/2,Pe.position.set(0,-2.3,0),z.add(Pe);let he={lookX:0,lookY:0,tx:0,ty:0,t:0,blinkAt:2.5,face:"smile",sleeping:!1,speed:0,scroll:0,mood:null,emote:null,emoteT:0},ke=typeof matchMedia<"u"&&matchMedia("(prefers-reduced-motion: reduce)").matches,we=new We;function Ue(oe,ue){he.tx=oe,he.ty=ue}function Ae(oe={}){if(oe.face&&(he.face=oe.face),typeof oe.sleeping=="boolean"&&(he.sleeping=oe.sleeping),typeof oe.speed=="number"&&(he.speed=oe.speed),typeof oe.scroll=="number"&&(he.scroll=oe.scroll),oe.mood&&oe.mood!==he.mood&&(he.mood=oe.mood,!String(oe.mood).startsWith("var(")))try{we.setStyle(oe.mood),A.color.copy(we),A.emissive.copy(we)}catch{}}let De=20,ve={r:0,l:0,tw:0,t0:0};function ze(oe){he.emote=oe,he.emoteT=0,oe==="groove"&&(ve.r=ve.l=0,ve.tw=0,ve.t0=performance.now()),oe==="sleep"&&(he.sleeping=!0)}function tt(oe,ue){t.setSize(oe,ue,!1),s.aspect=oe/ue,s.updateProjectionMatrix()}let Vt=oe=>oe<.5?2*oe*oe:1-Math.pow(-2*oe+2,2)/2;function Re(oe){he.t+=oe;let ue=Math.min(1,oe*5);he.lookX+=(he.tx-he.lookX)*ue,he.lookY+=(he.ty-he.lookY)*ue,X.rotation.set(-he.lookY*.3+(he.sleeping?.25:0),he.lookX*.55,0);for(let Ye of j)Ye.iris.position.x=he.lookX*.035,Ye.iris.position.y=he.lookY*.03;P.rotation.set(Math.max(-.25,Math.min(.25,he.scroll*.004)),0,0),P.position.set(0,0,0),z.rotation.set(0,0,0);let _e=he.sleeping?1.1:2;ke||(P.position.y=Math.sin(he.t*_e)*(he.sleeping?.05:.08));let O=he.sleeping?"sleep":he.face;if(ee.forEach(Ye=>{Ye.g.rotation.z=Ye.rest+(ke?0:Math.sin(he.t*2+Ye.s)*.05)*Ye.s}),he.emote){he.emoteT+=oe;let Ye=he.emote,Ze=he.emoteT,St=ee[1],Bt=ee[0];if(Ye==="wave")if(Ze<1.6){let qe=Vt(Math.min(1,Ze/.25))*(Ze>1.35?Vt((1.6-Ze)/.25):1);St.g.rotation.z=St.rest+qe*(2.5+Math.sin(Ze*14)*.35),O=he.sleeping?O:"happy"}else he.emote=null;else if(Ye==="celebrate")if(Ze<1.4){let qe=Math.sin(Math.min(1,Ze/1.4)*Math.PI);St.g.rotation.z=St.rest+qe*2.6,Bt.g.rotation.z=Bt.rest-qe*2.6,P.position.y+=Math.abs(Math.sin(Ze*9))*.25*qe,z.rotation.y=Vt(Math.min(1,Ze/1.4))*Math.PI*2,O="happy"}else he.emote=null;else if(Ye==="roll")Ze<.9?z.rotation.z=-Vt(Ze/.9)*Math.PI*2:he.emote=null;else if(Ye==="surprised")Ze<1?(P.position.y+=Math.sin(Math.min(1,Ze/.3)*Math.PI)*.2,St.g.rotation.z=St.rest+.5,Bt.g.rotation.z=Bt.rest-.5,O="surprised"):he.emote=null;else if(Ye==="happy")Ze<1.2?(O="happy",P.rotation.z=Math.sin(Ze*10)*.06):he.emote=null;else if(Ye==="groove"){let qe=De*.5,ot=(performance.now()-ve.t0)/1e3;if(ot<qe){let Qe=ot/.5,nt=Math.sin(Math.PI*Qe),mt=(q,K)=>Qe<q||Qe>K?0:Math.sin(Math.PI*(Qe-q)/(K-q)),st=.15,Lt=.15,vn=0,dn=Math.abs(nt)*.09,Wt=0;if(Qe<4)st=.3+.25*nt,Lt=.3-.25*nt,vn=.28*nt,Wt=.08*nt;else if(Qe<8)st=.2+.8*Math.max(0,nt),Lt=.2+.8*Math.max(0,-nt),dn*=1.4;else if(Qe<10)st=Lt=.6,z.rotation.y=Vt((Qe-8)/2)*Math.PI*2,dn=0;else if(Qe<14){let q=Math.sin(Math.PI*(Qe-10)/2);st=.95+.12*q,Lt=.95-.12*q,Wt=-.12*q,vn=.18*q}else if(Qe<16){let q=Math.sin(Math.PI*4*(Qe-14));st=.4+.2*q,Lt=.4-.2*q,P.rotation.y=.2*q*mt(14,16),dn=.04}else Qe<18?(st=Lt=.08,dn=.16*mt(16,18)):(st=Lt=1.05*(Qe>19.4?Vt((20-Qe)/.6):1),dn=-.1*mt(18,20));let S=1-Math.exp(-oe*16);ve.r+=(st-ve.r)*S,ve.l+=(Lt-ve.l)*S,ve.tw+=(vn-ve.tw)*S,St.g.rotation.z=St.rest+ve.r*2.5,Bt.g.rotation.z=Bt.rest-ve.l*2.5,P.rotation.y+=ve.tw,X.rotation.x+=dn,X.rotation.z+=Wt,O=Qe>=16&&Qe<18?"smile":"happy"}else he.emote=null,ve.r=ve.l=0,ve.tw=0}else he.emote=null}let Be=0,ft=0,Ce="open",ut=0;if(O==="happy"&&(ft=.55,ut=.02),O==="squint"&&(Be=.45,ft=.4,Ce="closed"),O==="surprised"&&(Ce="o",ut=.06),O==="sleep"&&(Be=1,Ce="closed"),O==="dizzy"&&(Ce="o",X.rotation.z=Math.sin(he.t*8)*.08),!ke&&O!=="sleep"){let Ye=he.t-he.blinkAt;Ye>0&&Ye<.16&&(Be=Math.max(Be,Math.sin(Ye/.16*Math.PI))),Ye>.16&&(he.blinkAt=he.t+2.5+Math.random()*3)}for(let Ye of j)Ye.lid.rotation.x=-.8+Be*1.55,Ye.lowLid.rotation.x=.85-ft*.5,Ye.lash.rotation.x=-.35+Be*1.55,Ye.lash.visible=Be<.35;W.forEach(Ye=>Ye.position.y=ut),fe.visible=Ce==="open",re.visible=Ce==="closed",ge.visible=Ce==="o";let at=Math.min(1,he.speed/20);Me.forEach(Ye=>{let Ze=.7+at*.6+(ke?0:Math.sin(he.t*20)*.03);Ye.scale.set(Ze,Ze*(1+at*.6),1)}),F.emissiveIntensity=3+at*4,Pe.material.opacity=.8-(ke?0:Math.sin(he.t*_e)*.15),V.scale.setScalar(1+(ke?0:Math.max(0,Math.sin(he.t*(O==="happy"?6:4)))*(O==="happy"?.18:.08))),t.render(n,s)}return{renderer:t,scene:n,camera:s,root:z,frame:Re,resize:tt,setLook:Ue,look:Ue,set:Ae,emote:ze,accessory:ne,state:he}}window.KIVA_LINES={hello:["Hi! I'm Kiva. Nakkie built me.","Welcome! I'm the tour guide.","Oh, a visitor! Come in."],back:["You came back! I knew it.","Oh hey, it's you again.","Next stop. Keep up!"],poke:["Hi! Need a hand?","Mascot by day. Junior designer by night.","Fun fact: she studied computer science.","I'm 40 pixels of pure confidence.","Small drone. Big opinions.","Fun fact: she designed me in Figma."],dizzy:["Okay, okay. I'm seeing kerning.","You really like me. Put in a good word?"],idle:["Still there? I'll hover.","Take your time. I'm patient. Mostly.","Psst. The case studies are great."],wake:["I wasn't asleep. I was buffering.","I'm up! Where were we?"],link:["Ooh, where to?","Good choice.","Noted: you like clicking."],fast:["Whoa. Speed reader, huh?","Noted: a fast scroller.","Hold on to your cursor!"],form:["Ooh, tell her more.","She reads every word.","Research says this will be good."],sent:["Delivered! She'll reply by email."]};window.KIVA_SECTIONS={hero:"Hi! I'm Kiva. Nakkie built me.",story:"Origin story time.","product-work":"Ooh, the good stuff.","brand-work":"Plot twist: she started in brand.",capabilities:"Where product meets brand. My favourite spot.",process:"Listen. Define. Explore. Prove. Ship!",numbers:"Seven years. Zero boring screens.",testimonials:"Don't take my word for it.","two-doors":"Hiring or building? Pick a door.",footer:"Go on. She doesn't bite.",services:"Yes! She's taking on work.",studio:"Welcome to the brand side.",notes:"Short reads. Big ideas.",resume:"The one-page version. Very official.","off-the-clock":"Spaces, places and plates. Yum.","case-study":"I'll be quiet. This part's good.","case-end":"Another one? Go on.",404:"Even I got lost. Let's go home."};window.KIVA_QA={intro:"Hi! I'm Kiva, Nakkie's sidekick. Ask me anything about her work. I'm basically her hype drone.",chips:["Who is Nakkie?","What does she work on now?","Which case study should I read first?","Is she available for work?","Can I see her r\xE9sum\xE9?","Who are you, Kiva?"],items:[{q:"Who is Nakkie?",keys:["who is nakkie","nakkie","about her","herself","who is she"],a:"A senior product and brand designer. Computer scientist by training, brand designer by instinct, product designer by obsession. Seven years and counting.",more:["How did she get into design?","What does she work on now?","What are her skills?"],link:{label:"Read her story",href:"/about"}},{q:"How did she get into design?",keys:["start","began","story","background","journey"],a:"She studied computer science, then fell for design at a digital agency, building brands and websites for clients. A master's at the University of Waterloo pulled her into product design. Now she does both.",more:["Where did she study?","Does she do brand design too?","What does she work on now?"]},{q:"What does she work on now?",keys:["now","current","job","moneris","today"],a:"She's a senior product designer at Moneris, designing the Go Portal: the place merchants check sales, take payments and manage their accounts. Big stakes. Clean screens.",more:["Which case study should I read first?","How long has she been at Moneris?","How does she work?"],link:{label:"See the case studies",href:"/work"}},{q:"How long has she been at Moneris?",keys:["how long","since","years","moneris"],a:"Since November 2021. She started as a platform designer, moved into UX/UI, and now designs products. Promoted twice. I keep the confetti handy.",more:["What does she work on now?","Where has she worked?"]},{q:"Which case study should I read first?",keys:["case study","first","best","start","favourite"],a:"Start with Reports, Transaction Details and Fraud Detection. It's how merchants answer 'How much did I sell?' on one screen. Ask her about the page vs modal decision.",more:["What are all the case studies?","How does she work?"],link:{label:"Open it",href:"/moneris-reporting"}},{q:"What are all the case studies?",keys:["list","all","projects","portfolio"],a:"Four parts of the Go Portal: Reporting, Invoicing and Virtual Terminal, Recurring Payments with Vault and Visa Installments, and Secure Access with the Design System.",more:["Which case study should I read first?","Does she do brand design too?"],link:{label:"See all work",href:"/work"}},{q:"How does she work?",keys:["process","approach","method","how she works"],a:"Listen, define, explore, prove, ship. She talks to real users first, designs more than one option, writes down the trade-offs, and works side by side with developers.",more:["Does she do user research?","Does she design for accessibility?","Does she work well with developers?"]},{q:"Does she do user research?",keys:["research","testing","interviews","usability"],a:"Lots. Usability sessions on usertesting.com, client interviews, support-ticket analysis and journey mapping. I learned it from her. That's why I take notes on you.",more:["How does she work?","Does she design for accessibility?"]},{q:"Does she design for accessibility?",keys:["accessibility","a11y","wcag","inclusive"],a:"Always. She designs to WCAG 2.1 AA: contrast, keyboard order, clear labels, and errors that don't rely on colour. She even led an app for shoppers with low vision.",more:["What's Shopper's Lens?","Has she built design systems?"]},{q:"Has she built design systems?",keys:["design system","components","library"],a:"Yes. At Moneris she builds and documents a shared, accessible component library. At Value Connect she built a component system and brand guidelines side by side.",more:["Does she do brand design too?","Does she work well with developers?"]},{q:"Does she work well with developers?",keys:["developers","engineers","handoff","team"],a:"Very. Specs, component docs, build reviews, and follow-ups after launch. What ships matches what she designed.",more:["How does she work?","Is she available for work?"]},{q:"Does she do brand design too?",keys:["brand","logo","identity","graphic"],a:"That's where she started! Logos, identities and websites, like the Coupled identity and the Citimobile Media site. She also won first prize in the #FusionBig10 logo contest.",more:["What's Coupled?","Tell me about the logo prize.","What's in the Studio?"],link:{label:"Visit the Studio",href:"/studio"}},{q:"What's Coupled?",keys:["coupled"],a:"A logo and identity about love and marriage. Two marks that read as one. I get misty every time.",more:["Does she do brand design too?","What's in the Studio?"]},{q:"Tell me about the logo prize.",keys:["prize","award","fusionbig10","contest","won"],a:"First prize in the #FusionBig10 logo contest in 2019. She doesn't brag about it. That's my job.",more:["Does she do brand design too?","Any awards?"]},{q:"What's Shopper's Lens?",keys:["shopper","lens","lcbo","low vision"],a:"An app concept with the LCBO that helps people with low vision find products in stores. She was the UX design lead, designed the logo, and steered a four-person team.",more:["Does she design for accessibility?","Where did she study?"]},{q:"What's in the Studio?",keys:["studio","gallery","visual"],a:"Her brand side: logos, identities, websites and illustration. Coupled, Citimobile Media, Ad-vise, YOHCal and more.",more:["Does she do brand design too?","What's Coupled?"],link:{label:"Go to the Studio",href:"/studio"}},{q:"What are her skills?",keys:["skills","can she","abilities","strengths"],a:"Product design, UX research, design systems, accessibility, prototyping and handoff, brand identity and visual design. Plus deep fintech know-how.",more:["What tools does she use?","What can I hire her for?"]},{q:"What tools does she use?",keys:["tools","figma","software","adobe"],a:"Figma and FigJam every day, usertesting.com for research, and Adobe Illustrator and Photoshop for brand work. I'm told I was made in Figma. Very flattering.",more:["What are her skills?","How does she work?"]},{q:"Where did she study?",keys:["study","school","education","degree","masters","university"],a:"A Master of Digital Experience Innovation from the University of Waterloo, with a 4.0 GPA. Before that, a bachelor's in computer science.",more:["How did she get into design?","Any awards?"]},{q:"Any awards?",keys:["awards","honours","achievements","gpa"],a:"First prize in the #FusionBig10 logo contest, and a 4.0 GPA in her master's. I also gave her 'Best Creator', but I may be biased.",more:["Tell me about the logo prize.","Where did she study?"]},{q:"Where has she worked?",keys:["experience","worked","career","jobs","history"],a:"Moneris (2021 to now), Value Connect, and Ad-vise Digital Media, plus studio projects at Waterloo like Shopper's Lens with the LCBO. The full list is on her r\xE9sum\xE9 page.",more:["Can I see her r\xE9sum\xE9?","What does she work on now?"],link:{label:"Read the r\xE9sum\xE9",href:"/resume"}},{q:"Is she available for work?",keys:["available","hire","hiring","freelance","open to work","full-time","contract"],a:"Yes! Full-time roles, freelance, contract, and brand or product projects. Tell her what you're building.",more:["What can I hire her for?","How do I contact her?","Can I see her r\xE9sum\xE9?"],link:{label:"Start a conversation",href:"/contact"}},{q:"What can I hire her for?",keys:["services","offer","help with"],a:"Brand identity, product design, design systems, UX audits, or brand and product together so they feel like one thing.",more:["Is she available for work?","How much does she charge?"],link:{label:"See services",href:"/services"}},{q:"How much does she charge?",keys:["price","cost","rate","charge","budget","quote"],a:"It depends on the project. Tell her what you need and she'll send a plan with a price. I'd do it for snacks, but I'm not in charge.",more:["How do I contact her?","What can I hire her for?"],link:{label:"Ask for a quote",href:"/contact"}},{q:"Can I see her r\xE9sum\xE9?",keys:["resume","r\xE9sum\xE9","cv"],a:"Of course. It opens right here on the site, and you can download the PDF from that page.",more:["Where has she worked?","Is she available for work?"],link:{label:"Open the r\xE9sum\xE9",href:"/resume"}},{q:"How do I contact her?",keys:["contact","email","reach","message","talk"],a:"The contact form is the fastest way. She reads every message and replies by email. You can also find her on LinkedIn and Behance.",more:["Is she available for work?","How much does she charge?"],link:{label:"Open the contact form",href:"/contact"}},{q:"What does she do for fun?",keys:["fun","hobbies","free time","outside work","weekend"],a:"Spaces, places and plates. She designs interiors, travels to new places, and orders the dish she's never heard of. I stay home and guard the website.",more:["Who is Nakkie?","Who are you, Kiva?"],link:{label:"Off the clock",href:"/about#off-the-clock"}},{q:"Who are you, Kiva?",keys:["kiva","who are you","mascot","drone","about you"],a:"I'm Kiva, Nakkie's design drone and official tour guide. Her name inspired mine. I'm 40 pixels of pure confidence.",more:["How were you made?","What tricks can you do?"]},{q:"How were you made?",keys:["made","built","created","design you"],a:"Nakkie designed me, and I was built in 3D for the web. I follow your cursor, react to what you do, and keep notes. Professionally.",more:["What tricks can you do?","Who are you, Kiva?"]},{q:"What tricks can you do?",keys:["tricks","play","game","dance","do something"],a:"Tap me and find out. I spin, wave, high-five and dance. Visit my page for games. Bring your A-game.",more:["Who are you, Kiva?","Who is Nakkie?"],link:{label:"Go to Kiva's page",href:"/kiva"}},{q:"Hello?",keys:["hello","hi","hey"],a:"Hi yourself! What do you want to know about Nakkie?",more:["Who is Nakkie?","What does she work on now?"],hidden:!0},{q:"Thank?",keys:["thank","thanks"],a:"Anytime. Want to see her case studies next?",more:["Who is Nakkie?","What does she work on now?"],hidden:!0},{q:"Joke?",keys:["joke"],a:"Why did the designer break up with the grid? Too many boundaries. Okay, I'll stick to tours.",more:["Who is Nakkie?","What does she work on now?"],hidden:!0},{q:"Love you?",keys:["love you","cute"],a:"Stop it. I'm blushing in RGB.",more:["Who is Nakkie?","What does she work on now?"],hidden:!0},{q:"Coffee?",keys:["coffee","tea"],a:"I run on good typography. She runs on something warmer.",more:["Who is Nakkie?","What does she work on now?"],hidden:!0},{q:"Are you ai?",keys:["are you ai","are you real","robot","chatgpt"],a:"I'm a scripted sidekick, not a chatbot. Small brain, big heart, excellent answers.",more:["Who is Nakkie?","What does she work on now?"],hidden:!0},{q:"Dark mode?",keys:["dark mode","light mode"],a:"This site is dark on purpose. Easy on the eyes, great for my glow.",more:["Who is Nakkie?","What does she work on now?"],hidden:!0},{q:"Where does she live?",keys:["address","where does she live","phone","number","age","salary","married","location","city"],a:"That's Nakkie's to share, not mine. Send her a message and she'll tell you what she can.",more:["How do I contact her?","What does she work on now?"],hidden:!0},{q:"What's your favourite colour?",keys:["favourite colour","favorite color","colour","color"],a:"Lilac with a little glow. It's in my genes. Well, my code.",more:["Who are you, Kiva?","Does she do brand design too?"],hidden:!0}],fallback:["Hmm, that's beyond my propellers. Ask Nakkie directly. She replies by email.","Good question! I don't know that one. Try one of these, or ask her yourself.","I don't know that one yet. The case studies might, or Nakkie can answer on the contact page."]};(function(){"use strict";var r=window,e=document,t={lilac:"#A299FF",pink:"#FF7AB8",apricot:"#FFB86B",teal:"#4FD1C5"},n=[t.lilac,t.pink,t.teal,t.apricot],i=0;function s(U){return function(){return U=U*16807%2147483647,(U-1)/2147483646}}function a(U){for(var G=s(7),N="",Z="",j="",W=0;W<17;W++){var le=(-188+W*12.25+(G()-.5)*14)*Math.PI/180,fe=20+G()*15,$=(G()-.5)*16,ie=Math.cos(le)*9,re=-64+Math.sin(le)*7,ge=Math.cos(le)*(fe+8)+$*.4,ce=-64+Math.sin(le)*(fe*.85)-4,w=(ie+ge)/2+Math.sin(le)*$,b=(re+ce)/2-Math.cos(le)*$*.5,T="M"+ie.toFixed(1)+" "+re.toFixed(1)+" Q"+w.toFixed(1)+" "+b.toFixed(1)+" "+ge.toFixed(1)+" "+ce.toFixed(1);N+='<path d="'+T+'" stroke="url(#'+U+'loc)" stroke-width="'+(6.4+G()*2.2).toFixed(1)+'"/>',Z+='<path d="'+T+'" stroke="#f3cdb5" stroke-opacity=".16" stroke-width="1.6" transform="translate(-1.2 -1.2)" stroke-dasharray="3 3.5"/>',j+='<circle cx="'+ge.toFixed(1)+'" cy="'+ce.toFixed(1)+'" r="2.4" fill="#2b1912"/>'}return'<g class="nd-bun" fill="none" stroke-linecap="round"><ellipse cx="0" cy="-58" rx="25" ry="15" fill="url(#'+U+'loc)"/>'+N+j+Z+'<path d="M-17 -50 Q0 -42 17 -50" stroke="#3a241a" stroke-width="4" stroke-dasharray="2.5 2"/></g>'}function o(U,G){G=G||{};var N="nd"+ ++i+"-",Z=G.mood||"var(--nd-mood, "+t.lilac+")",j='style="stop-color:'+Z+'"',W='<defs><radialGradient id="'+N+'skin" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="#9a603f"/><stop offset=".45" stop-color="#6e3e28"/><stop offset=".85" stop-color="#4a2618"/><stop offset="1" stop-color="#341a10"/></radialGradient><radialGradient id="'+N+'skin2" cx="40%" cy="30%" r="80%"><stop offset="0" stop-color="#7c4a31"/><stop offset="1" stop-color="#3c1f14"/></radialGradient><linearGradient id="'+N+'loc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b261c"/><stop offset=".6" stop-color="#1f130e"/><stop offset="1" stop-color="#120a07"/></linearGradient><radialGradient id="'+N+'cap" cx="45%" cy="25%" r="80%"><stop offset="0" stop-color="#3a251b"/><stop offset="1" stop-color="#140b08"/></radialGradient><radialGradient id="'+N+'top" cx="40%" cy="25%" r="85%"><stop offset="0" stop-color="#b23a4e"/><stop offset=".5" stop-color="#7d1d2e"/><stop offset="1" stop-color="#3d0a15"/></radialGradient><linearGradient id="'+N+'metal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4f2fa"/><stop offset=".45" stop-color="#a9a6b8"/><stop offset=".55" stop-color="#d9d6e6"/><stop offset="1" stop-color="#6e6a80"/></linearGradient><radialGradient id="'+N+'glow"><stop offset="0" '+j+' stop-opacity=".9"/><stop offset="1" '+j+' stop-opacity="0"/></radialGradient><radialGradient id="'+N+'eye" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#6b3a22"/><stop offset=".6" stop-color="#2a140b"/><stop offset="1" stop-color="#0d0604"/></radialGradient><radialGradient id="'+N+'gold" cx="35%" cy="30%"><stop offset="0" stop-color="#fff3c4"/><stop offset=".5" stop-color="#e2b65a"/><stop offset="1" stop-color="#8a6420"/></radialGradient><linearGradient id="'+N+'ring" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="'+t.lilac+'"/><stop offset=".5" stop-color="'+t.pink+'"/><stop offset="1" stop-color="'+t.apricot+'"/></linearGradient><pattern id="'+N+'dots" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.05" fill="#c2485d" fill-opacity=".55"/></pattern><filter id="'+N+'soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter><filter id="'+N+'blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4"/></filter><filter id="'+N+'shade" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur in="SourceAlpha" stdDeviation="4" result="b"/><feOffset dx="3" dy="5"/><feComposite in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="s"/><feFlood flood-color="#120607" flood-opacity=".55"/><feComposite in2="s" operator="in"/><feComposite in2="SourceGraphic" operator="over"/></filter><clipPath id="'+N+'eyeL"><path d="M-25 4 Q-16 -4.8 -7 4 Q-16 10.4 -25 4Z"/></clipPath><clipPath id="'+N+'eyeR"><path d="M7 4 Q16 -4.8 25 4 Q16 10.4 7 4Z"/></clipPath></defs>';function le(re){var ge=re==="L"?-1:1,ce=ge*16,w=re==="L"?"M-25 4 Q-16 -4.8 -7 4 Q-16 10.4 -25 4Z":"M7 4 Q16 -4.8 25 4 Q16 10.4 7 4Z";return'<g class="nd-eye" style="transform-origin:'+ce+'px 4px"><g class="nd-eye-open"><path d="'+w+'" fill="#f7eee6"/><g clip-path="url(#'+N+"eye"+re+')"><g class="nd-iris"><circle cx="'+ce+'" cy="3.6" r="5.6" fill="url(#'+N+'eye)"/><circle cx="'+ce+'" cy="3.6" r="2.6" fill="#070302"/><circle cx="'+(ce-1.9)+'" cy="1.6" r="1.7" fill="#fff"/><circle cx="'+(ce+2)+'" cy="5.6" r=".8" fill="#fff" fill-opacity=".8"/></g><path d="'+w+'" fill="none" stroke="#3a1c10" stroke-opacity=".35" stroke-width="3" transform="translate(0 -1.5)"/></g><path d="M'+(ce-9.5*1)+" 4.4 Q"+ce+" -5.8 "+(ce+9.5)+' 3.6" fill="none" stroke="#150a06" stroke-width="2" stroke-linecap="round"/><path d="M'+(ce+ge*9)+" "+(ge>0,3.4)+" l"+ge*3.4+' -3" stroke="#150a06" stroke-width="1.6" stroke-linecap="round"/></g><path class="nd-eye-happy" d="M'+(ce-7)+" 6 Q"+ce+" -3 "+(ce+7)+' 6" fill="none" stroke="#150a06" stroke-width="2.6" stroke-linecap="round"/><path class="nd-eye-shut" d="M'+(ce-7)+" 4 Q"+ce+" 9 "+(ce+7)+' 4" fill="none" stroke="#150a06" stroke-width="2.4" stroke-linecap="round"/><g class="nd-eye-dizzy" fill="none" stroke="#150a06" stroke-width="1.6" stroke-linecap="round"><path d="M'+ce+' 4 m-1 0 a1 1 0 1 1 2 0 a3 3 0 1 1 -5 -1 a5 5 0 1 1 9 2"/></g></g>'}var fe="",$="";U==="twin"?[-1,1].forEach(function(re){fe+='<path d="M'+re*38+" -14 Q"+re*56+" -20 "+re*70+' -34" stroke="url(#'+N+'metal)" stroke-width="5" stroke-linecap="round" fill="none"/><rect x="'+(re*70-3)+'" y="-44" width="6" height="12" rx="3" fill="url(#'+N+'metal)"/>',$+='<g transform="translate('+re*70+' -45)"><ellipse rx="25" ry="5" fill="url(#'+N+'glow)" opacity=".55" filter="url(#'+N+'soft)"/><g class="nd-blades" data-phase="'+(re>0?1.3:0)+'"><ellipse rx="23" ry="2.6" fill="url(#'+N+'metal)"/></g><circle r="3.6" fill="url(#'+N+'metal)" stroke="#4a465a" stroke-width=".6"/></g>'}):U==="halo"?(fe+='<g class="nd-halo-back"><path d="M-44 -66 A44 11 0 0 1 44 -66" fill="none" stroke="url(#'+N+'ring)" stroke-width="4.5" opacity=".75"/></g>',$+='<g class="nd-halo-front"><path d="M-44 -66 A44 11 0 0 0 44 -66" fill="none" stroke="url(#'+N+'ring)" stroke-width="9" opacity=".35" filter="url(#'+N+'soft)"/><path d="M-44 -66 A44 11 0 0 0 44 -66" fill="none" stroke="url(#'+N+'ring)" stroke-width="4.5"/><path class="nd-halo-run" d="M-44 -66 A44 11 0 0 0 44 -66" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="1.6" stroke-dasharray="6 22" stroke-linecap="round"/></g>'):$+='<rect x="-2.6" y="-104" width="5.2" height="22" rx="2.6" fill="url(#'+N+'metal)"/><g transform="translate(0 -104)"><ellipse rx="56" ry="7" fill="url(#'+N+'glow)" opacity=".5" filter="url(#'+N+'soft)"/><g class="nd-blades"><path d="M-54 0 Q-30 -4.2 0 -1.6 Q30 -4.2 54 0 Q30 3.4 0 1.6 Q-30 3.4 -54 0Z" fill="url(#'+N+'metal)" stroke="#575269" stroke-width=".5"/></g><circle r="5.4" fill="url(#'+N+'metal)" stroke="#4a465a" stroke-width=".6"/><circle r="1.8" style="fill:'+Z+'"/></g>';var ie=function(re){return'<g class="nd-arm nd-arm-'+(re<0?"l":"r")+'" style="transform-origin:'+re*30+'px 52px"><path d="M'+re*30+" 52 Q"+re*44+" 58 "+re*46+' 72" stroke="url(#'+N+'top)" stroke-width="11" stroke-linecap="round" fill="none"/><circle cx="'+re*46.5+'" cy="76" r="5.6" fill="url(#'+N+'skin2)"/></g>'};return'<svg class="nd-svg" viewBox="-112 -128 224 268" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">'+W+'<ellipse class="nd-shadow" cx="0" cy="128" rx="40" ry="6" fill="#000" opacity=".35" filter="url(#'+N+'soft)"/><g class="nd-body"><ellipse class="nd-thrust" cx="0" cy="84" rx="30" ry="14" fill="url(#'+N+'glow)"/>'+fe+a(N)+'<rect x="-11" y="30" width="22" height="20" rx="8" fill="url(#'+N+'skin2)"/><ellipse cx="-43.5" cy="6" rx="6" ry="9" fill="url(#'+N+'skin2)"/><ellipse cx="43.5" cy="6" rx="6" ry="9" fill="url(#'+N+'skin2)"/><circle cx="-45" cy="15.5" r="2.6" fill="url(#'+N+'gold)"/><circle cx="45" cy="15.5" r="2.6" fill="url(#'+N+'gold)"/>'+ie(-1)+ie(1)+'<g filter="url(#'+N+'shade)"><path d="M-36 58 C-36 44 -22 40 0 40 C22 40 36 44 36 58 C36 74 20 82 0 82 C-20 82 -36 74 -36 58Z" fill="url(#'+N+'top)"/></g><path d="M-30 50 C-20 44 -8 43 4 43" stroke="#fff" stroke-opacity=".18" stroke-width="2.4" fill="none" stroke-linecap="round"/><ellipse cx="0" cy="42" rx="14" ry="5" fill="#5e1322"/><ellipse cx="0" cy="40.6" rx="11" ry="3.2" fill="url(#'+N+'skin2)"/><path d="M-9 41 L0 60 L9 41" fill="none" stroke="#e8e6f0" stroke-opacity=".8" stroke-width=".8"/><g class="nd-heart"><circle cx="0" cy="63" r="9" fill="url(#'+N+'glow)"/><path d="M0 67.5 C-6.5 63 -5.6 57.6 -2.6 57.6 C-1.2 57.6 -.4 58.6 0 59.6 C.4 58.6 1.2 57.6 2.6 57.6 C5.6 57.6 6.5 63 0 67.5Z" fill="#f6f4fb" stroke="url(#'+N+'metal)" stroke-width=".8"/><path d="M0 66 C-4 63 -3.6 60 -2.2 59.6" fill="none" style="stroke:'+Z+'" stroke-width="1.6" stroke-linecap="round"/></g><g filter="url(#'+N+'shade)"><ellipse cx="0" cy="2" rx="43" ry="46" fill="url(#'+N+'skin)"/></g><path class="nd-rim" d="M30 -30 A43 46 0 0 1 36 30" fill="none" style="stroke:'+Z+'" stroke-width="2.4" stroke-linecap="round" opacity=".7" filter="url(#'+N+'blur)"/><ellipse cx="-14" cy="-14" rx="16" ry="10" fill="#fff" opacity=".07"/><path d="M-44 0 C-47 -30 -28 -50 0 -50 C28 -50 47 -30 44 0 C40 -12 30 -20 16 -21 C7 -22 -7 -22 -16 -21 C-30 -20 -40 -12 -44 0Z" fill="url(#'+N+'cap)"/><g stroke="#4a3024" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".9"><path d="M-33 -14 Q-22 -30 -9 -46"/><path d="M-17 -21 Q-10 -36 -3 -48"/><path d="M0 -22 L0 -49"/><path d="M17 -21 Q10 -36 3 -48"/><path d="M33 -14 Q22 -30 9 -46"/></g><g fill="none" stroke-linecap="round"><path d="M-14 -21 C-24 -4 -18 12 -27 34" stroke="#1a0f0b" stroke-width="3.2"/><path d="M-20 -19 C-31 0 -27 16 -35 30" stroke="#1a0f0b" stroke-width="2.6"/><path d="M-14 -21 C-24 -4 -18 12 -27 34" stroke="#f3cdb5" stroke-opacity=".18" stroke-width="1" transform="translate(-.8 0)"/></g><g class="nd-brows" fill="none" stroke="#1e110b" stroke-width="2.3" stroke-linecap="round"><path d="M-26 -8 Q-17 -14 -8 -9.5"/><path d="M8 -9.5 Q17 -14 26 -8"/></g><g class="nd-eyes">'+le("L")+le("R")+'</g><path d="M-3.6 18 Q0 21 3.6 18" fill="none" stroke="#3a1c10" stroke-width="1.5" stroke-linecap="round"/><ellipse cx="0" cy="12" rx="1.6" ry="3" fill="#fff" opacity=".1"/><g class="nd-mouth"><g class="nd-m nd-m-smile"><path d="M-13 25 Q0 38 13 25 Q0 29.5 -13 25Z" fill="#4a1216"/><path d="M-10.5 26.4 Q0 31.6 10.5 26.4 Q0 28.6 -10.5 26.4Z" fill="#fbf7f2"/><path d="M-13 25 Q0 38 13 25" fill="none" stroke="#8a3c3a" stroke-width="2.2" stroke-linecap="round"/></g><g class="nd-m nd-m-grin"><path d="M-15 24 Q0 44 15 24 Q0 28 -15 24Z" fill="#4a1216"/><path d="M-12.5 25.4 Q0 31 12.5 25.4 Q0 27.6 -12.5 25.4Z" fill="#fbf7f2"/><ellipse cx="0" cy="35.5" rx="5" ry="2.4" fill="#d0606c"/><path d="M-15 24 Q0 44 15 24" fill="none" stroke="#8a3c3a" stroke-width="2.2" stroke-linecap="round"/></g><g class="nd-m nd-m-o"><ellipse cx="0" cy="29" rx="4.6" ry="5.6" fill="#4a1216" stroke="#8a3c3a" stroke-width="2"/></g><g class="nd-m nd-m-flat"><path d="M-6 28 Q0 30.5 6 28" fill="none" stroke="#8a3c3a" stroke-width="2.4" stroke-linecap="round"/></g></g>'+$+'<ellipse class="nd-hit" cx="0" cy="0" rx="58" ry="92" fill="transparent"/></g></svg>'}var l='.nd-wrap{--nd-size:118px;position:fixed;left:0;top:0;width:var(--nd-size);height:calc(var(--nd-size)*var(--nd-aspect,1.2));z-index:9990;pointer-events:auto;cursor:pointer;outline:none;-webkit-tap-highlight-color:transparent;will-change:transform;contain:layout style}.nd-wrap:focus-visible::after{content:"";position:absolute;inset:6% 12%;border-radius:50%;box-shadow:0 0 0 3px var(--nd-mood,#A299FF),0 0 24px var(--nd-mood,#A299FF)}.nd-wrap .nd-svg{width:100%;height:100%;overflow:visible;pointer-events:none;display:block}.nd-wrap .nd-hit{pointer-events:all;cursor:pointer}.nd-wrap.nd-ext svg{width:100%;height:100%;overflow:visible;pointer-events:visiblePainted;cursor:pointer;display:block}.nd-r-body,.nd-r-shadow,.nd-r-blades,.nd-r-eyes{transform-box:fill-box;transform-origin:center}.nd-wrap.nd-ext .nd-r-body,.nd-wrap.nd-ext .nd-r-shadow,.nd-wrap.nd-ext .nd-r-eyes,.nd-wrap.nd-ext .nd-r-eye{animation:none!important}.nd-m{display:none}.nd-wrap[data-face=smile] .nd-m-smile,.nd-wrap[data-face=happy] .nd-m-grin,.nd-wrap[data-face=grin] .nd-m-grin,.nd-wrap[data-face=o] .nd-m-o,.nd-wrap[data-face=dizzy] .nd-m-o,.nd-wrap[data-face=sleep] .nd-m-flat,.nd-wrap[data-face=squint] .nd-m-flat{display:inline}.nd-eye-happy,.nd-eye-shut,.nd-eye-dizzy{display:none}.nd-wrap[data-face=happy] .nd-eye-open,.nd-wrap[data-face=sleep] .nd-eye-open,.nd-wrap[data-face=dizzy] .nd-eye-open{display:none}.nd-wrap[data-face=happy] .nd-eye-happy,.nd-wrap[data-face=sleep] .nd-eye-shut,.nd-wrap[data-face=dizzy] .nd-eye-dizzy{display:inline}.nd-wrap[data-face=o] .nd-brows{transform:translateY(-3px)}.nd-wrap[data-face=squint] .nd-eye{transform:scaleY(.55)}.nd-brows{transition:transform .25s}.nd-eye,.nd-r-eye{transform-box:fill-box;transform-origin:center;transition:transform .07s}.nd-blink{transform:scaleY(.08)!important}.nd-arm{transform-box:view-box;transition:transform .35s cubic-bezier(.3,1.6,.5,1)}.nd-wrap[data-wave] .nd-arm-r{animation:nd-wave .5s ease-in-out infinite alternate}.nd-wrap[data-cheer] .nd-arm-l{transform:rotate(130deg)}.nd-wrap[data-cheer] .nd-arm-r{transform:rotate(-130deg)}@keyframes nd-wave{from{transform:rotate(-150deg)}to{transform:rotate(-105deg)}}.nd-halo-run{animation:nd-run 1.6s linear infinite}@keyframes nd-run{to{stroke-dashoffset:-56}}.nd-heart{animation:nd-pulse 2.4s ease-in-out infinite;transform-box:view-box;transform-origin:0 63px}@keyframes nd-pulse{50%{transform:scale(1.12)}}.nd-bubble{position:fixed;left:0;top:0;z-index:9991;width:max-content;max-width:240px;padding:11px 16px;border-radius:16px;font:500 16px/1.3 "Instrument Sans",Manrope,system-ui,sans-serif;color:#121019;background:#F4F1EA;border:1px solid rgba(18,16,25,.12);box-shadow:0 10px 28px rgba(0,0,0,.35),0 0 0 3px color-mix(in srgb,var(--nd-mood,#A299FF) 55%,transparent);pointer-events:auto;opacity:0;visibility:hidden;transform-origin:var(--ox,0) 100%;transition:opacity .18s,visibility .18s;will-change:transform}.nd-bubble.is-on{opacity:1;visibility:visible}.nd-bubble::after{content:"";position:absolute;left:var(--tail,24px);width:12px;height:12px;background:#F4F1EA;transform:rotate(45deg);bottom:-7px;border:1px solid rgba(18,16,25,.12);border-top:0;border-left:0}.nd-bubble.below::after{bottom:auto;top:-7px;border:1px solid rgba(18,16,25,.12);border-bottom:0;border-right:0}.nd-fx{position:fixed;left:0;top:0;z-index:9989;pointer-events:none;font-size:18px;animation:nd-float 1s ease-out forwards}@keyframes nd-float{from{opacity:1;transform:translate(var(--x0),var(--y0)) scale(.6)}to{opacity:0;transform:translate(var(--x1),var(--y1)) scale(1.2) rotate(var(--r))}}.nd-zzz{position:absolute;right:-6px;top:-4px;font:700 16px/1 "Instrument Serif",serif;color:#F4F1EA;opacity:0;pointer-events:none}.nd-wrap[data-face=sleep] .nd-zzz{animation:nd-z 2.2s ease-in-out infinite}@keyframes nd-z{0%{opacity:0;transform:translate(0,6px)}40%{opacity:.9}100%{opacity:0;transform:translate(12px,-22px)}}.nd-toggle{position:fixed;right:18px;bottom:18px;z-index:9992;display:flex;align-items:center;gap:8px;padding:8px 12px 8px 10px;border-radius:999px;border:1px solid rgba(255,255,255,.14);background:rgba(26,23,36,.78);backdrop-filter:blur(12px);color:#F4F1EA;font:600 12px/1 "Instrument Sans",Manrope,system-ui,sans-serif;letter-spacing:.02em;cursor:pointer;transition:background .2s,transform .2s}.nd-toggle:hover{background:rgba(36,32,47,.95);transform:translateY(-1px)}.nd-toggle:focus-visible{outline:2px solid var(--nd-mood,#A299FF);outline-offset:3px}.nd-toggle i{width:8px;height:8px;border-radius:50%;background:var(--nd-mood,#A299FF);box-shadow:0 0 10px var(--nd-mood,#A299FF)}.nd-toggle[aria-pressed=false] i{background:#ABA6B8;box-shadow:none}.nd-curtain{position:fixed;inset:0;z-index:9988;pointer-events:none;background:linear-gradient(100deg,#121019 0 60%,var(--nd-mood,#A299FF) 80%,#FF7AB8 90%,#FFB86B);transform:scaleX(0);transform-origin:0 50%}@media (pointer:coarse){.nd-wrap{--nd-size:84px}.nd-toggle{right:12px;bottom:12px}}',c=`
.nd-wrap{display:none;pointer-events:none;cursor:default;outline:none;touch-action:none;-webkit-tap-highlight-color:transparent}
.nd-wrap.nd-on{display:block}
.nd-wrap .nd-hit{pointer-events:none}
.nd-hitbox{position:absolute;left:16%;right:16%;top:2%;bottom:10%;border-radius:42%;pointer-events:auto;cursor:grab;touch-action:none;-webkit-user-select:none;user-select:none}
.nd-wrap.nd-drag .nd-hitbox{cursor:grabbing}
.nd-wrap:focus-visible::after{content:"";position:absolute;inset:6% 12%;border-radius:50%;box-shadow:0 0 0 3px var(--nd-mood,#A299FF),0 0 24px var(--nd-mood,#A299FF);pointer-events:none}
.nd-bubble{font-family:var(--nd-font,"Manrope","Instrument Sans",system-ui,sans-serif);pointer-events:none}
.nd-launch{position:fixed;right:20px;bottom:20px;z-index:9992;width:60px;height:60px;padding:0;border:0;border-radius:50%;background:#1A1724;cursor:pointer;
  box-shadow:0 8px 24px rgba(0,0,0,.45),inset 0 0 0 1px rgba(255,255,255,.12);transition:transform .25s cubic-bezier(.2,.8,.2,1),box-shadow .25s}
.nd-launch::before{content:"";position:absolute;inset:-3px;border-radius:50%;background:conic-gradient(from 200deg,var(--nd-mood,#A299FF),#FF7AB8,#FFB86B,var(--nd-mood,#A299FF));z-index:-1;opacity:.85;transition:opacity .25s}
.nd-launch img{position:absolute;inset:2px;width:calc(100% - 4px);height:calc(100% - 4px);border-radius:50%;object-fit:cover;display:block;transform-origin:50% 100%}
.nd-launch:hover{transform:translateY(-2px) scale(1.05)}
.nd-launch:focus-visible{outline:2px solid #F4F1EA;outline-offset:5px}
.nd-launch[aria-expanded=true]{transform:scale(.96)}
.nd-launch[aria-expanded=true] img{filter:saturate(.85)}
.nd-launch .nd-tip{position:absolute;right:68px;top:50%;transform:translate(6px,-50%);white-space:nowrap;padding:8px 12px;border-radius:12px;background:#F4F1EA;color:#121019;font:600 14px/1 var(--nd-font,"Manrope",system-ui,sans-serif);opacity:0;pointer-events:none;transition:opacity .18s,transform .18s}
.nd-launch:hover .nd-tip,.nd-launch:focus-visible .nd-tip{opacity:1;transform:translate(0,-50%)}
.nd-launch[aria-expanded=true] .nd-tip{display:none}
@media (prefers-reduced-motion:no-preference){.nd-launch img{animation:nd-peek 11s ease-in-out 4s infinite}}
@keyframes nd-peek{0%,90%,100%{transform:translateY(0) scale(1)}94%{transform:translateY(-4px) scale(1.07)}97%{transform:translateY(0) scale(1)}}
.nd-panel{position:fixed;right:20px;bottom:92px;z-index:9992;width:min(360px,calc(100vw - 24px));height:min(520px,calc(100vh - 120px));display:flex;flex-direction:column;border-radius:22px;background:#F4F1EA;color:#121019;
  box-shadow:0 24px 60px rgba(0,0,0,.5),0 0 0 1px rgba(18,16,25,.1);overflow:hidden;opacity:0;visibility:hidden;transform:translateY(12px) scale(.98);transform-origin:100% 100%;
  transition:opacity .22s,transform .3s cubic-bezier(.2,.8,.2,1),visibility .22s;font-family:var(--nd-font,"Manrope",system-ui,sans-serif)}
.nd-panel.is-open{opacity:1;visibility:visible;transform:none}
.nd-panel .nd-head{display:flex;align-items:center;gap:12px;padding:14px 14px 12px 16px;border-bottom:1px solid rgba(18,16,25,.1)}
.nd-panel .nd-head img{width:36px;height:36px;border-radius:50%;object-fit:cover;background:#1A1724}
.nd-panel .nd-head div{flex:1;min-width:0}
.nd-panel .nd-title{margin:0;font:600 17px/1.15 var(--nd-display,"Bricolage","Bricolage Grotesque","Manrope",system-ui,sans-serif);letter-spacing:-.01em}
.nd-panel .nd-head p{margin:2px 0 0;font-size:13px;color:#5b5668}
.nd-panel .nd-x{width:34px;height:34px;border:0;border-radius:50%;background:rgba(18,16,25,.07);color:#121019;font-size:18px;line-height:1;cursor:pointer}
.nd-panel .nd-x:hover{background:rgba(18,16,25,.14)}
.nd-panel .nd-foot{display:flex;justify-content:space-between;gap:10px;padding:10px 16px;border-top:1px solid rgba(18,16,25,.1);font-size:13px}
.nd-panel .nd-foot a,.nd-panel .nd-foot button{color:#121019;font:600 13px/1.2 var(--nd-font,"Manrope",system-ui,sans-serif);background:none;border:0;padding:0;cursor:pointer;text-decoration:underline;text-underline-offset:3px;text-decoration-color:rgba(18,16,25,.35)}
.nd-panel .nd-foot a:hover,.nd-panel .nd-foot button:hover{text-decoration-color:#121019}
.nd-panel .nk-chat{flex:1;min-height:0;min-width:0;width:100%}.nd-panel .nd-chatroot{min-width:0}.nk-chips{min-width:0;max-width:100%}
@media (max-width:640px){.nd-panel{right:12px;left:12px;width:auto;bottom:88px}.nd-launch{right:14px;bottom:14px}}
/* chat (used in the panel and on the Kiva page) */
.nk-chat{display:flex;flex-direction:column;min-height:0;font-family:var(--nd-font,"Manrope",system-ui,sans-serif);font-size:16px;line-height:1.45}
.nk-log{flex:1;min-height:0;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:10px;scroll-behavior:smooth;overscroll-behavior:contain}
.nk-msg{max-width:88%;padding:10px 14px;border-radius:18px;animation:nk-in .28s cubic-bezier(.2,.8,.2,1) both;white-space:pre-line}
.nk-msg.k{align-self:flex-start;background:var(--nk-k-bg,#fff);color:var(--nk-k-fg,#121019);border-bottom-left-radius:6px;box-shadow:0 1px 0 rgba(18,16,25,.08)}
.nk-msg.u{align-self:flex-end;background:var(--nk-u-bg,#121019);color:var(--nk-u-fg,#F4F1EA);border-bottom-right-radius:6px}
.nk-msg a.nk-link{display:inline-block;margin-top:8px;padding:7px 13px;border-radius:999px;background:var(--nk-u-bg,#121019);color:var(--nk-u-fg,#F4F1EA);font-weight:600;font-size:14px;text-decoration:none;white-space:normal}
.nk-msg a.nk-link:hover{opacity:.88}
.nk-typing{display:inline-flex;gap:4px;padding:14px 16px}
.nk-typing i{width:7px;height:7px;border-radius:50%;background:currentColor;opacity:.35;animation:nk-dot 1s infinite ease-in-out}
.nk-typing i:nth-child(2){animation-delay:.15s}.nk-typing i:nth-child(3){animation-delay:.3s}
.nk-chips{display:flex;flex-wrap:wrap;gap:8px;padding:0 16px 12px}
.nd-panel .nk-chips{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:thin;padding-bottom:12px}.nd-panel .nk-chip{flex:none;white-space:nowrap}
.nk-chip{padding:8px 13px;border-radius:999px;border:1px solid var(--nk-chip-bd,rgba(18,16,25,.22));background:transparent;color:inherit;font:600 14px/1.2 var(--nd-font,"Manrope",system-ui,sans-serif);cursor:pointer;text-align:left;transition:background .15s,transform .15s}
.nk-chip:hover{background:var(--nk-chip-hv,rgba(18,16,25,.07));transform:translateY(-1px)}
.nk-chip:focus-visible,.nk-form input:focus-visible,.nk-form button:focus-visible{outline:2px solid var(--nd-mood,#A299FF);outline-offset:2px}
.nk-form{display:flex;gap:8px;padding:12px 16px 14px;border-top:1px solid var(--nk-line,rgba(18,16,25,.1))}
.nk-form input{flex:1;min-width:0;padding:12px 14px;border-radius:14px;border:1px solid var(--nk-chip-bd,rgba(18,16,25,.22));background:var(--nk-in-bg,#fff);color:inherit;font:500 16px/1.2 var(--nd-font,"Manrope",system-ui,sans-serif)}
.nk-form button{width:46px;border:0;border-radius:14px;background:var(--nk-u-bg,#121019);color:var(--nk-u-fg,#F4F1EA);font-size:18px;cursor:pointer}
@keyframes nk-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@keyframes nk-dot{0%,80%,100%{transform:translateY(0);opacity:.3}40%{transform:translateY(-4px);opacity:.9}}
@media (prefers-reduced-motion:reduce){.nk-msg,.nd-panel,.nd-launch,.nd-launch img{animation:none!important;transition:none!important}.nk-typing i{animation:none}}
`,h={hello:["Hi! I'm Kiva. Nakkie built me.","Welcome! I'm the tour guide.","Oh, a visitor! Come in."],back:["You came back! I knew it.","Oh hey, it's you again.","Next stop. Keep up!"],poke:["Hi! Need a hand?","Mascot by day. Junior designer by night.","Fun fact: she studied computer science.","I'm 40 pixels of pure confidence.","Small drone. Big opinions.","Fun fact: she designed me in Figma."],dizzy:["Okay, okay. I'm seeing kerning.","You really like me. Put in a good word?"],idle:["Still there? I'll hover.","Take your time. I'm patient. Mostly.","Psst. The case studies are great."],wake:["I wasn't asleep. I was buffering.","I'm up! Where were we?"],link:["Ooh, where to?","Good choice.","Noted: you like clicking."],fast:["Whoa. Speed reader, huh?","Noted: a fast scroller.","Hold on to your cursor!"],form:["Ooh, tell her more.","She reads every word.","Research says this will be good."],sent:["Delivered! She'll reply by email."],hide:["Fine. I'll be in my button, sulking quietly."],show:["Missed me? Thought so."],taps:[["wave","Hi again!"],["spin","Nailed the landing."],["highfive","Up top! Nice."],["heart","Thanks for visiting."],["peek","Found you."],["loop","Still got it."],["dance","This is my portfolio dance."],["fact","Fun fact: she studied computer science."]],listen:["Yes? Ask me anything."],bye:["Bye! I'll be in my button."],drag:["Careful, these propellers are custom.","Mind the pixels.","Gently, please."],drop:["Thank you. Soft landing.","Nailed it.","Back to work."],stay:["Research note: you're still here. Promising.","Noted: a thoughtful reader."],bottom:["You reached the bottom. Ready to say hello to Nakkie?"],egg:["You said my name.","Say it again. I like it."],click10:["You're my favourite visitor. Don't tell the others."],click25:["Okay, now you're stress-testing me. Respect."],morning:["Good morning. Coffee first, portfolio second."],evening:["Good evening. Nice hour for browsing."],late:["Up late? Same. Mascots barely sleep."]};function d(U){return U[Math.floor(Math.random()*U.length)]}function u(U,G,N){return Math.max(G,Math.min(N,U))}function p(U){return U<.5?4*U*U*U:1-Math.pow(-2*U+2,3)/2}function m(U){return 1-Math.pow(1-U,3)}function _(U,G,N,Z,j,W){var le=2/Math.max(1e-4,j),fe=le*W,$=1/(1+fe+.48*fe*fe+.235*fe*fe*fe),ie=U-G,re=(N[Z]+le*ie)*W;return N[Z]=(N[Z]-le*re)*$,G+(ie+re)*$}var f={};function g(U,G){G=G||h[U]||[];var N=f[U];if(!N||!N.length){N=G.slice();for(var Z=N.length-1;Z>0;Z--){var j=Math.floor(Math.random()*(Z+1)),W=N[Z];N[Z]=N[j],N[j]=W}f[U+"_last"]===N[N.length-1]&&N.length>1&&N.unshift(N.pop()),f[U]=N}var le=N.pop();return f[U+"_last"]=le,le}var v={intro:"Hi! I'm Kiva. Ask me about Nakkie's work.",chips:[],items:[],fallback:["I don't know that one yet. Try the contact page and ask Nakkie directly."]},y=/^(the|a|an|is|are|was|were|do|does|did|can|could|you|your|her|she|he|his|i|me|my|to|of|and|or|in|on|at|for|it|what|whats|how|about|tell|please|with|be|have|has|any|some|there|this|that)$/;function x(U){return" "+String(U).toLowerCase().replace(/[’']/g,"").replace(/[^a-z0-9àâçéèêëîïôûùüÿñæœ ]+/g," ").replace(/\s+/g," ").trim()+" "}var I={data:function(){return r.KIVA_QA||v},answer:function(U){var G=I.data(),N=x(U),Z=N.trim().split(" ").filter(function(le){return le&&!y.test(le)}),j=null,W=0;return G.items.forEach(function(le){if(x(le.q)===N){W<100&&(j=le,W=100);return}var fe=0;(le.keys||[]).forEach(function(ie){var re=x(ie);if(re.trim().indexOf(" ")>-1)N.indexOf(re)>-1&&(fe+=3);else{var ge=re.trim();Z.indexOf(ge)>-1?fe+=2:ge.length>=5&&Z.some(function(ce){return ce.indexOf(ge)===0||ce.length>=5&&ge.indexOf(ce)===0})&&(fe+=1)}});var $=x(le.q).trim().split(" ").filter(function(ie){return ie&&!y.test(ie)});$.forEach(function(ie){Z.indexOf(ie)>-1&&(fe+=1)}),fe>W&&(W=fe,j=le)}),j&&W>=2?j:{q:"",a:g("qafb",G.fallback&&G.fallback.length?G.fallback:v.fallback),more:[],fallback:!0}}};function A(U,G){G=G||{};var N=I.data(),Z={},j=!1;U.classList.add("nk-chat"),U.innerHTML='<div class="nk-log" role="log" aria-live="polite" aria-label="Conversation with Kiva"></div><div class="nk-chips" role="group" aria-label="Suggested questions"></div><form class="nk-form" autocomplete="off"><input type="text" maxlength="160" placeholder="'+(G.placeholder||"Ask about her work, process or availability\u2026").replace(/"/g,"&quot;")+'" aria-label="Ask Kiva a question"><button type="submit" aria-label="Send">&#8594;</button></form>';var W=U.querySelector(".nk-log"),le=U.querySelector(".nk-chips"),fe=U.querySelector("form"),$=U.querySelector("input");function ie(){W.scrollTop=W.scrollHeight}function re(b,T,L){var R=e.createElement("div");if(R.className="nk-msg "+b,R.textContent=T,L&&L.href){var D=e.createElement("a");D.className="nk-link",D.href=L.href,D.textContent=L.label||"Open",R.appendChild(e.createElement("br")),R.appendChild(D)}return W.appendChild(R),ie(),R}function ge(b){le.innerHTML="",(b||[]).slice(0,6).forEach(function(T){var L=e.createElement("button");L.type="button",L.className="nk-chip",L.textContent=T,L.addEventListener("click",function(){w(T)}),le.appendChild(L)})}function ce(){return(N.chips||[]).filter(function(b){return!Z[b]})}function w(b){if(b=String(b||"").trim(),!(!b||j)){j=!0,Z[b]=1,re("u",b),$.value="";var T=I.answer(b);T.q&&(Z[T.q]=1);var L=e.createElement("div");L.className="nk-msg k nk-typing",L.setAttribute("aria-hidden","true"),L.innerHTML="<i></i><i></i><i></i>",W.appendChild(L),ie(),le.style.visibility="hidden",G.onThink&&G.onThink(T),setTimeout(function(){L.remove(),re("k",T.a,T.link),le.style.visibility="",j=!1;var R=(T.more||[]).filter(function(M){return!Z[M]}),D=(N.items||[]).map(function(M){return M.q});ge(R.length?R:T.fallback?ce().slice(0,4):ce().slice(0,3).concat(D.filter(function(M){return!Z[M]&&ce().indexOf(M)<0}).slice(0,2))),G.onAnswer&&G.onAnswer(T)},F()?120:380+Math.min(900,T.a.length*7))}}return fe.addEventListener("submit",function(b){b.preventDefault(),w($.value)}),$.addEventListener("keydown",function(b){b.key!=="Escape"&&b.stopPropagation()}),re("k",N.intro||v.intro),ge(N.chips),{ask:w,focus:function(){$.focus({preventScroll:!0})},el:U}}function F(){return r.matchMedia("(prefers-reduced-motion: reduce)").matches}var z={body:"[data-rig=body],.nd-body",shadow:"[data-rig=shadow],.nd-shadow",thrust:"[data-rig=thrust],.nd-thrust",eye:"[data-rig=eye],.nd-eye",pupil:"[data-rig=pupil],.nd-iris",blades:"[data-rig=blades],.nd-blades",armL:"[data-rig=arm-l],.nd-arm-l",armR:"[data-rig=arm-r],.nd-arm-r"},P=r.NakkieDrone={render:o,LINES:h,RIG:z,qa:I,chat:A};function X(U){if(U=U||{},P._el)return P;var G={get:function(k){try{return localStorage.getItem(k||"nk-drone")}catch{return null}},set:function(k,se){try{localStorage.setItem(se||"nk-drone",k)}catch{}}},N={get:function(k){try{return sessionStorage.getItem(k)}catch{return null}},set:function(k,se){try{sessionStorage.setItem(k,se)}catch{}}},Z=r.matchMedia("(prefers-reduced-motion: reduce)"),j=r.matchMedia("(pointer: coarse)").matches,W=Z.matches||!!U.reduce,le=U.variant||"bun",fe=U.transitions!==!1&&!W;/[?&]drone=off/.test(location.search)&&G.set("off");var $=U.lines||r.KIVA_LINES;if($)for(var ie in $)h[ie]=$[ie];var re=typeof U.stage=="string"?e.querySelector(U.stage):U.stage||null,ge=U.presence||(re?"stage":"hero"),ce=ge==="hero"?e.querySelector(U.hero||"[data-kiva-hero]"):null,w=ge==="always"||ge==="stage",b=e.createElement("style");b.textContent=l+c,e.head.appendChild(b);var T=e.createElement("div");T.className="nd-wrap",T.setAttribute("data-face","smile"),T.setAttribute("role","button"),T.setAttribute("tabindex","0"),T.setAttribute("aria-label","Kiva, the site mascot. Press Enter for a trick, or Space to ask a question.");var L=null,R={};for(var D in z)R[D]=U.rig&&U.rig[D]||z[D];function M(){return U.art?typeof U.art=="string"?U.art.charAt(0)==="<"?U.art:(e.querySelector(U.art)||{}).innerHTML:U.art.innerHTML:null}L=M();var C=U.adapter||null;C&&(L=""),L!==null&&(T.classList.add("nd-ext"),T.style.setProperty("--nd-aspect",U.aspect||1),U.size&&T.style.setProperty("--nd-size",U.size+"px")),T.innerHTML=(L!==null?L:o(le))+'<span class="nd-zzz">z<small>z</small></span>',C&&(C.el.style.cssText+=";width:100%;height:100%;display:block;pointer-events:none",T.insertBefore(C.el,T.firstChild));var V=e.createElement("div");V.className="nd-acc",V.setAttribute("aria-hidden","true"),V.style.cssText="position:absolute;inset:0;pointer-events:none;transform-origin:50% 50%;will-change:transform",T.appendChild(V);var ee=e.createElement("div");ee.className="nd-hitbox",T.appendChild(ee);var B=e.createElement("div");B.className="nd-bubble",B.setAttribute("aria-hidden","true");var ne=e.createElement("div");ne.setAttribute("role","status"),ne.setAttribute("aria-live","polite"),ne.style.cssText="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap",e.body.appendChild(ne);var Q=e.createElement("div");Q.className="nd-curtain",e.body.appendChild(Q),e.body.appendChild(T),e.body.appendChild(B),P._el=T;var te=null,me=null,Se=null,Me=!1,Pe=U.avatar||"";U.launcher!==!1&&!re&&(te=e.createElement("button"),te.type="button",te.className="nd-launch",te.setAttribute("aria-label","Ask Kiva"),te.setAttribute("aria-expanded","false"),te.setAttribute("aria-controls","nd-panel"),te.innerHTML=(Pe?'<img alt="" src="'+Pe+'" width="56" height="56" decoding="async">':"")+'<span class="nd-tip" aria-hidden="true">Questions? Ask Kiva.</span>',e.body.appendChild(te));var he;function ke(){var k=function(Ve){return T.querySelector(R[Ve])},se=function(Ve){return[].slice.call(T.querySelectorAll(R[Ve]))},Ee=e.createElementNS("http://www.w3.org/2000/svg","g");he={body:C?C.el:k("body")||T.querySelector("svg"),shadow:k("shadow")||Ee,thrust:k("thrust")||Ee,irises:se("pupil"),eyes:se("eye"),blades:se("blades"),arms:!!(k("armL")||k("armR"))},he.body.classList.add("nd-r-body"),he.shadow.classList.add("nd-r-shadow"),he.eyes.forEach(function(Ve){Ve.classList.add("nd-r-eye")}),k("armL")&&k("armL").classList.add("nd-arm-l"),k("armR")&&k("armR").classList.add("nd-arm-r")}ke();var we=r.innerWidth,Ue=r.innerHeight,Ae=118,De=142;function ve(){var k=T.style.display;Ae=T.offsetWidth||Ae,De=T.offsetHeight||De}function ze(){if(re){var k=re.getBoundingClientRect();return{l:k.left,t:k.top,r:k.right,b:k.bottom}}return{l:0,t:0,r:we,b:Ue}}function tt(){var k=ze();if(re)return{x:(k.l+k.r)/2-Ae/2,y:k.b-De-18};if(Me&&me){var se=me.getBoundingClientRect();return se.left-Ae-12>8?{x:se.left-Ae-12,y:Ue-De-22}:{x:we-Ae-16,y:Math.max(8,se.top-De-6)}}return{x:we-Ae-96,y:Ue-De-24}}function Vt(){if(!te){var k=tt();return{x:k.x,y:k.y}}var se=te.getBoundingClientRect();return{x:se.left+se.width/2-Ae/2,y:se.top+se.height/2-De/2}}var Re={x:we+80,y:Ue*.3},oe={x:0,y:0},ue={x:Re.x,y:Re.y},_e={x:we/2,y:Ue/2,t:0,seen:!1},O={x:0,y:0},Be=null,ft=null,Ce=W||j?"dock":"follow",ut="lazy",at=null,Ye=0,Ze=null,St=performance.now(),Bt=St,kt=0,qe=0,ot=r.scrollY,Qe=St,nt=0,mt="smile",st=0,Lt=0,vn=0,dn=!0,Wt=G.get()!=="off",S=t.lilac,q=[],K=!1,ae=0,J=!1,de=!1,Te=0,ye=!1,Ie=!1,Le=0,Oe=0,Ne={k:0},He=null,_t={},et=null,dt=[],pt=0,$e=+(N.get("nd-tap")||0)||0,At=!1,wt=160,Fe=40;function xe(k,se){mt=k,T.setAttribute("data-face",k),st=se?performance.now()+se:0}function Xt(k,se,Ee){se?(T.setAttribute(k,""),Ee&&setTimeout(function(){T.removeAttribute(k)},Ee)):T.removeAttribute(k)}function Tt(k,se){W||(_t[k]={t0:performance.now(),dur:se})}function zt(k,se){var Ee=_t[k];if(!Ee)return-1;var Ve=(se-Ee.t0)/Ee.dur;return Ve>=1?(delete _t[k],-1):Ve}function it(k,se,Ee){if(!(!dn||!k||!ye)){var Ve=performance.now();if(!(Ee&&(B.classList.contains("is-on")||Ve-vn<7e3))){vn=Ve,B.textContent=k,wt=B.offsetWidth,Fe=B.offsetHeight,Mt(),B.classList.add("is-on");var xt=k.trim().split(/\s+/).length;Lt=Ve+(se||2500+xt*300)}}}function mi(k){S=k,e.documentElement.style.setProperty("--nd-mood",k)}mi(S);function gi(k,se){if(!W)for(var Ee=Re.x+Ae/2,Ve=Re.y+De*.4,xt=0;xt<se;xt++){var Gt=e.createElement("span");Gt.className="nd-fx",Gt.textContent=d(k);var Bn=Math.random()*Math.PI*2,os=50+Math.random()*50;Gt.style.cssText="--x0:"+Ee+"px;--y0:"+Ve+"px;--x1:"+(Ee+Math.cos(Bn)*os)+"px;--y1:"+(Ve+Math.sin(Bn)*os-30)+"px;--r:"+(Math.random()*60-30)+"deg;color:"+d(n),e.body.appendChild(Gt),setTimeout(Gt.remove.bind(Gt),1e3)}}var Ui=1e4,Ht={t:0,i:0};function Ct(k){if(!(!dn||!ye)){On();var se={wave:1,celebrate:1,surprised:1,happy:1,sleep:1,groove:1};switch(C&&C.emote&&se[k]&&C.emote(k),k){case"wave":Xt("data-wave",!0,1800),xe("happy",1800),!he.arms&&!(C&&C.emote)&&!W&&(ae=performance.now()+1100);break;case"celebrate":Xt("data-cheer",!0,1400),xe("happy",1600),gi(["\u2726","\u2665","\u2727","\u2605"],12),Tt("roll",900);break;case"roll":case"spin":Tt("roll",900),Tt("hop",700),xe("grin",1100);break;case"flip":Tt("flip",1200),Tt("hop",900),xe("grin",1300);break;case"loop":Tt("loop",1400),xe("grin",1500);break;case"dance":Tt("dance",2400),xe("happy",2500);break;case"groove":Tt("groove",Ui),xe("happy",Ui),clearTimeout(Ht.t),Ht.i=0,(function Ee(){var Ve=[0,4,8,10,14,18];Ht.i>=Ve.length||!_t.groove||(gi(["\u266A","\u266B"],3),Ht.i++,Ht.i<Ve.length&&(Ht.t=setTimeout(Ee,(Ve[Ht.i]-Ve[Ht.i-1])*500)))})();break;case"highfive":C&&C.emote&&C.emote("wave"),Xt("data-wave",!0,2e3),xe("happy",2e3),Tt("hop",600);break;case"heart":C&&C.emote&&C.emote("celebrate"),Xt("data-cheer",!0,1500),gi(["\u2665","\u2661"],10),xe("happy",1600);break;case"peek":xe("sleep",800),Tt("lean",800),setTimeout(function(){ye&&(xe("o",500),Tt("hop",600))},820);break;case"nod":Tt("nod",900),xe("happy",1e3);break;case"shake":Tt("shakehead",900),xe("squint",900);break;case"dizzy":xe("dizzy",2200),Tt("wobble",2200);break;case"surprised":xe("o",900),Tt("hop",500);break;case"sleep":xe("sleep"),nt=2;break;case"think":xe("squint",900),Tt("tilt",900);break;default:xe(k,1500)}}}function wr(){var k=h.taps[$e%h.taps.length];$e++,N.set("nd-tap",String($e));var se=k[0];Ct(se==="fact"?"nod":se),it(k[1])}function kn(k,se,Ee){W||(Ze={x:k,y:se,until:performance.now()+(Ee||1400)})}function On(){Qe=performance.now(),nt===2&&(xe("o",700),setTimeout(function(){it(g("wake"),0,!0)},300)),nt=0}function Ge(k){if(!(ye&&Oe===1)){if(ve(),C&&C.onShow&&C.onShow(k),ye=!0,T.classList.add("nd-on"),Oe=1,W?Le=1:k!=="arrive"&&(Le=Math.max(Le,.001)),k==="launcher"){var se=He||Vt();if(Re.x=se.x,Re.y=se.y,oe.x=oe.y=0,!W){var Ee=tt();kn(Me||re?Ee.x:we*.62,Me||re?Ee.y:Ue*.3,1100)}}else k==="arrive"&&(Le=1,Fn());Ce=W||j?"dock":"follow",Kt()}}function Qn(){if(ye){if(Oe=0,Ze=null,Ie=!1,B.classList.remove("is-on"),Lt=0,W){tn();return}var k=He||Vt();Ze={x:k.x,y:k.y,until:performance.now()+1200}}}function tn(){ye=!1,Le=0,Ne.k=0,T.classList.remove("nd-on"),B.classList.remove("is-on"),En()}function Fn(){var k=N.get("nd-swoop")==="1";if(k&&fe){N.set("nd-swoop",""),Re.x=-Ae*1.5,Re.y=Ue*.4,kn(we*.55,Ue*.3,1500),setTimeout(function(){Ct("wave"),it(g("back"))},800);return}if(re){var se=ze(),Ee=tt();Re.x=W?Ee.x:se.l-Ae,Re.y=W?Ee.y:Ee.y-40,kn(Ee.x,Ee.y,1400),setTimeout(function(){Ct("wave")},W?200:900);return}if(!W)Re.x=we+Ae,Re.y=Ue*.3,kn(we*.62,Ue*.28,1600);else{var Ve=tt();Re.x=Ve.x,Re.y=Ve.y}setTimeout(function(){Ct("wave");var xt=new Date().getHours(),Gt=xt<5||xt>=23?h.late:xt<11?h.morning:xt>=18?h.evening:null,Bn=U.hello||(Gt&&Math.random()<.4?d(Gt):g("hello"));it(Bn,3200)},W?300:900)}function ss(){me=e.createElement("div"),me.id="nd-panel",me.className="nd-panel",me.setAttribute("role","dialog"),me.setAttribute("aria-label","Ask Kiva");var k=U.pageHref||"/kiva";me.innerHTML='<div class="nd-head">'+(Pe?'<img alt="" src="'+Pe+'" width="36" height="36">':"")+`<div><div class="nd-title" role="heading" aria-level="2">Ask Kiva</div><p>Nakkie's sidekick. Scripted, but charming.</p></div><button type="button" class="nd-x" aria-label="Close">&times;</button></div><div class="nd-chatroot" style="flex:1;min-height:0;display:flex;flex-direction:column"></div><div class="nd-foot"><a href="`+k+`">Open Kiva's page</a><button type="button" class="nd-auto"></button></div>`,e.body.appendChild(me),Se=A(me.querySelector(".nd-chatroot"),{onThink:function(){Ct("think")},onAnswer:function(Ve){Ct(Ve.fallback?"shake":"nod")}}),me.querySelector(".nd-x").addEventListener("click",ei);var se=me.querySelector(".nd-auto");function Ee(){se.textContent=Wt?"Hide Kiva on the home page":"Show Kiva on the home page"}Ee(),se.addEventListener("click",function(){Wt=!Wt,G.set(Wt?"on":"off"),Ee(),!Wt&&!Me&&Qn()}),me.addEventListener("keydown",function(Ve){Ve.key==="Escape"&&(ei(),te&&te.focus())})}function Tn(k){if(te){if(me||ss(),Me){Se.focus();return}Me=!0,te.setAttribute("aria-expanded","true"),me.classList.add("is-open"),ye?Ie=!0:(Ie=!0,Ge("launcher")),Ce="panel",Ze=null,setTimeout(function(){it(g("listen"),1800),Ct("wave")},W?50:420),setTimeout(function(){Se.focus()},260)}}function ei(){if(Me){Me=!1,te.setAttribute("aria-expanded","false"),me.classList.remove("is-open");var k=ce&&nn;if(k){Ie=!1,Ce=W||j?"dock":"follow";return}it(g("bye"),1300),xe("happy",1300),setTimeout(function(){Me||Qn()},W?200:1350)}}te&&te.addEventListener("click",function(){Me?ei():Tn()});function Mt(){var k=ze(),se=Re.x+Ae*.5>(k.l+k.r)/2,Ee=Re.y-Fe-14<Math.max(8,k.t),Ve=se?Re.x-wt+Ae*.45:Re.x+Ae*.55,xt=Ee?Re.y+De*.88:Re.y-Fe-10+De*.08;Ve=u(Ve,10,we-wt-10),xt=u(xt,10,Ue-Fe-10);var Gt=u(Re.x+Ae*.5-Ve-6,14,Math.max(14,wt-26));Ee!==B._below&&(B._below=Ee,B.classList.toggle("below",Ee)),Gt!==B._tail&&(B._tail=Gt,B.style.setProperty("--tail",Gt+"px"),B.style.setProperty("--ox",Gt+"px")),B.style.transform="translate3d("+Ve.toFixed(2)+"px,"+xt.toFixed(2)+"px,0)"}var nn=!ce,Di=0,an=0;function Jt(k){if(K){var se=performance.now(),Ee=Math.min(.05,(k-Bt)/1e3);if(Bt=k,Ee<=0){Te=r.requestAnimationFrame(Jt);return}var Ve=(k-St)/1e3,xt=ze();if(Le=W?Oe:_(Le,Oe,Ne,"k",.28,Ee),Oe===0&&Le<.025){tn();return}var Gt=k-Qe;!W&&nt===0&&Gt>9e3&&!Me&&ge!=="stage"&&(nt=1,Ct("wave"),it(g("idle"),0,!0),Qe=k-9e3),nt===1&&Gt>24e3&&(nt=2,xe("sleep")),st&&k>st&&nt!==2&&xe("smile");var Bn=j?10:22,os=J;J=_e.seen&&_e.x>Re.x-Bn&&_e.x<Re.x+Ae+Bn&&_e.y>Re.y-Bn&&_e.y<Re.y+De+Bn,J&&!os&&!et&&(On(),nt!==2&&xe("happy",1400),Tt("hop",500));var vi=.36;if(et)ue.x=_e.x-et.ox,ue.y=_e.y-et.oy,vi=.05;else if(Ze&&k<Ze.until)ue.x=Ze.x,ue.y=Ze.y,vi=.5;else if(Ze=null,Ce==="focus"&&at){var yn=at.getBoundingClientRect();ue.x=yn.left+Math.min(yn.width*.78,yn.width-Ae*.3)-Ae/2,ue.y=yn.top-De*.86,ue.y<8&&(ue.x=yn.right+Ae+20<we?yn.right+8:yn.left-Ae-8,ue.y=u(yn.top+yn.height/2-De*.6,8,Ue-De)),(yn.bottom<0||yn.top>Ue)&&(Ce="follow",at=null)}else if(Ce==="panel"){var oc=tt();ue.x=oc.x,ue.y=oc.y,vi=.5}else if(Ce==="follow"&&ut==="stay")ue.x=Re.x,ue.y=Re.y;else if(Ce==="follow"&&_e.seen&&k-_e.t<2600&&nt<2&&(!re||_e.x>xt.l&&_e.x<xt.r&&_e.y>xt.t&&_e.y<xt.b))if(ut==="tight")ue.x=_e.x-Ae/2,ue.y=_e.y-De*.55,vi=.14;else{var ls=120,tu=_e.x>Re.x-ls&&_e.x<Re.x+Ae+ls&&_e.y>Re.y-ls&&_e.y<Re.y+De+ls;if(tu||J)ue.x=Re.x,ue.y=Re.y;else{var nu=Re.x+Ae/2<_e.x?-1:1;ue.x=_e.x+nu*(Ae/2+90)-Ae/2,ue.y=_e.y-De*.5}}else if(Ce==="dock"||!_e.seen||re){var lc=tt();ue.x=lc.x,ue.y=lc.y,vi=re?.6:.5}else ue.x=Re.x,ue.y=Re.y;var cs=6;ue.x=u(ue.x,xt.l+cs-(Ze?Ae*2:0),xt.r-Ae-cs+(Ze?Ae*2:0)),ue.y=u(ue.y,xt.t+cs-(Ze?De:0),xt.b-De-cs+(Ze?De:0)),W?(Re.x=ue.x,Re.y=ue.y,oe.x=oe.y=0):(Re.x=_(Re.x,ue.x,oe,"x",vi,Ee),Re.y=_(Re.y,ue.y,oe,"y",vi,Ee)),Math.abs(ue.x-Re.x)<.02&&Math.abs(oe.x)<.05&&(Re.x=ue.x,oe.x=0),Math.abs(ue.y-Re.y)<.02&&Math.abs(oe.y)<.05&&(Re.y=ue.y,oe.y=0),qe*=Math.pow(.9,Ee*60);var Tr=nt===2,hs=oe.x/60,cc=oe.y/60,hc=W?0:Math.sin(Ve*(Tr?1.2:2.3))*(Tr?3:5)+Math.sin(Ve*.7)*2,_n=W?0:u(hs*1.6,-24,24)+u(qe*.25,-10,10),us=0,ti=0,Er=0,ds=0,ps=1,lt;if(k<ae&&(_n+=Math.sin(Ve*16)*9),ft=null,(lt=zt("roll",k))>=0&&(us=p(lt)*360),(lt=zt("flip",k))>=0&&(us=p(lt)*720),(lt=zt("hop",k))>=0&&(ti=-Math.sin(Math.PI*lt)*26),(lt=zt("loop",k))>=0){var uc=p(lt)*Math.PI*2;Er=Math.sin(uc)*52,ds=-(1-Math.cos(uc))*40,us=p(lt)*360}if((lt=zt("dance",k))>=0){var La=Math.sin(Math.PI*lt);_n+=Math.sin(lt*24)*12*La,ti+=-Math.abs(Math.sin(lt*12))*12*La,Er+=Math.sin(lt*12)*12*La}if((lt=zt("groove",k))>=0){var on=lt*20,ki=Math.sin(Math.PI*on),Oi=function(ni,vs){return on<ni||on>vs?0:Math.sin(Math.PI*(on-ni)/(vs-ni))};if(on<4)Er+=ki*26,_n+=-ki*7,ti+=-Math.abs(ki)*6;else if(on<8)ti+=-Math.abs(ki)*24,_n+=ki*3;else if(on<10)ti+=-Oi(8,10)*30;else if(on<14){var iu=Math.sin(Math.PI*(on-10)/2);Er+=iu*58,_n+=-Math.cos(Math.PI*(on-10)/2)*10*Oi(10,14),ti+=-Math.abs(ki)*5}else on<16?_n+=Math.sin(Math.PI*4*(on-14))*7*Oi(14,16):on<18?(ds+=Oi(16,18)*18,ps*=1-Oi(16,18)*.06):ti+=-Oi(18,19)*34}(lt=zt("wobble",k))>=0&&(_n+=Math.sin(lt*40)*10*(1-lt)),(lt=zt("tilt",k))>=0&&(_n+=Math.sin(Math.PI*lt)*9),(lt=zt("lean",k))>=0&&(ds+=Math.sin(Math.PI*lt)*14,ps=1-Math.sin(Math.PI*lt)*.08),(lt=zt("nod",k))>=0&&(ft={x:0,y:Math.sin(lt*Math.PI*3)*.7*(1-lt)}),(lt=zt("shakehead",k))>=0&&(ft={x:Math.sin(lt*Math.PI*4)*.8*(1-lt),y:0}),et&&(_n+=u(hs*2.2,-30,30));var dc=.25+.75*Le,ru=Re.x+Er,su=Re.y+hc+ti+ds;T.style.transform="translate3d("+ru.toFixed(2)+"px,"+su.toFixed(2)+"px,0)",T.style.opacity=Le<1?u(Le*1.8,0,1).toFixed(3):"1";var pc="rotate("+(_n+us).toFixed(2)+"deg) scale("+(dc*ps*(1-Math.abs(qe)*.002)).toFixed(4)+","+(dc*ps*(1+Math.abs(qe)*.002)).toFixed(4)+")";if(he.body.style.transform=pc,V.firstChild&&(V.style.transform=pc),he.shadow.style.opacity=(.22+hc*.02).toFixed(2),!W){var fc=Math.hypot(hs,cc),au=(Tr?.12:.55)+Math.min(.5,fc*.03)+Math.abs(qe)*.004;kt+=au*Ee*60,he.blades.forEach(function(ni){var vs=+(ni.getAttribute("data-phase")||0);ni.style.transform="scaleX("+Math.cos(kt+vs).toFixed(3)+")"}),he.thrust.style.opacity=(.55+Math.sin(Ve*13)*.08+Math.min(.35,fc*.02)).toFixed(2)}var mc=_e.x,gc=_e.y;if(Be){var fs=Be.getBoundingClientRect();mc=fs.left+fs.width/2,gc=fs.top+fs.height/2}var Ua=mc-(Re.x+Ae/2),Da=gc-(Re.y+De*.38),ms=Math.hypot(Ua,Da)||1,gs={x:Ua/ms*Math.min(3.4,ms/40),y:Da/ms*Math.min(2.4,ms/50)};(!_e.seen||Tr)&&(gs.x=Math.sin(Ve*.6)*2.4,gs.y=0);var vc=1-Math.exp(-Ee*11);if(O.x+=(gs.x-O.x)*vc,O.y+=(gs.y-O.y)*vc,he.irises.forEach(function(ni){ni.style.transform="translate("+O.x.toFixed(2)+"px,"+O.y.toFixed(2)+"px)"}),C){var ou=ft?ft.x:u(Ua/320,-1,1),lu=ft?ft.y:u(Da/320,-1,1)*(U.lookYSign||1);C.look(ou,lu),C.set&&C.set({tilt:_n,speed:Math.hypot(hs,cc),scroll:qe,face:mt,sleeping:Tr,mood:S}),C.frame(Ee)}Lt&&(de||et)&&B.classList.contains("is-on")&&(Lt=Math.max(Lt,k+600)),Lt&&k>Lt&&(B.classList.remove("is-on"),Lt=0),B.classList.contains("is-on")&&Mt(),Di++,an+=performance.now()-se,Te=r.requestAnimationFrame(Jt)}}function Kt(){K||!ye||(K=!0,Bt=performance.now(),Te=r.requestAnimationFrame(Jt))}function En(){K=!1,r.cancelAnimationFrame(Te)}ee.addEventListener("pointerenter",function(){de=!0}),ee.addEventListener("pointerleave",function(){de=!1}),B.addEventListener("pointerenter",function(){de=!0}),B.addEventListener("pointerleave",function(){de=!1}),(function k(){setTimeout(function(){ye&&mt!=="sleep"&&mt!=="happy"&&(he.eyes.forEach(function(se){se.classList.add("nd-blink")}),setTimeout(function(){he.eyes.forEach(function(se){se.classList.remove("nd-blink")})},110)),k()},2400+Math.random()*3600)})();var gt="[data-drone-say],a[href],button:not(.nd-launch),input,textarea,select,[data-cursor]",Ni=".nd-panel,.nd-launch,.nd-wrap";e.addEventListener("pointermove",function(k){k.pointerType==="touch"&&!re||(_e.x=k.clientX,_e.y=k.clientY,_e.t=performance.now(),_e.seen=!0,On(),Ce==="dock"&&!W&&!j&&!Me&&(Ce="follow"))},{passive:!0}),e.documentElement.addEventListener("pointerleave",function(){_e.seen=!1,Be=null}),e.addEventListener("pointerover",function(k){if(ye){var se=k.target.closest&&k.target.closest(gt);if(!(!se||se.closest(Ni))){Be=se,clearTimeout(Ye);var Ee=se.getAttribute("data-drone-say");Ye=setTimeout(function(){Be===se&&(xe(Ee?"grin":"happy",900),Ee&&(!W&&!j&&Ce!=="panel"&&!et&&(Ce="focus",at=se),it(Ee)))},Ee?260:120)}}}),e.addEventListener("pointerout",function(k){var se=k.target.closest&&k.target.closest(gt);!se||k.relatedTarget&&(se.contains(k.relatedTarget)||T.contains(k.relatedTarget))||(Be===se&&(Be=null),at===se&&(at=null,Ce==="focus"&&(Ce=W||j?"dock":"follow")))}),e.addEventListener("focusin",function(k){var se=k.target;!ye||se.closest(Ni)||(Be=se,/INPUT|TEXTAREA|SELECT/.test(se.tagName)?(!W&&!j&&Ce!=="panel"&&(Ce="focus",at=se),P._formHi||(P._formHi=1,it(g("form")))):se.getAttribute("data-drone-say")&&it(se.getAttribute("data-drone-say")))}),e.addEventListener("focusout",function(k){at===k.target&&(at=null,Ce==="focus"&&(Ce=W||j?"dock":"follow"))}),e.addEventListener("submit",function(k){if(!(k.target.closest&&k.target.closest(".nk-chat"))&&(!k.defaultPrevented||k.target.hasAttribute("data-drone-demo"))){Ct("celebrate");var se=g("sent");it(se),ne.textContent=se}});var pn=null,Ia=0;ee.addEventListener("pointerdown",function(k){if(!k.button){On(),pn={x:k.clientX,y:k.clientY,id:k.pointerId,moved:!1,t:performance.now(),long:!1};try{ee.setPointerCapture(k.pointerId)}catch{}Ia=setTimeout(function(){pn&&!pn.moved&&te&&(pn.long=!0,At=!0,xe("o",600),Tn(!0))},600)}}),ee.addEventListener("pointermove",function(k){if(pn&&(!pn.moved&&Math.hypot(k.clientX-pn.x,k.clientY-pn.y)>7&&(pn.moved=!0,clearTimeout(Ia),et={ox:k.clientX-Re.x,oy:k.clientY-Re.y},T.classList.add("nd-drag"),xe("o",0),_e.x=k.clientX,_e.y=k.clientY,_e.seen=!0,dt=[],it(g("drag"),2200),Ze=null),et)){var se=Math.sign(k.movementX||0),Ee=performance.now();se&&(!dt.length||dt[dt.length-1].s!==se)&&Math.abs(k.movementX)>3&&dt.push({s:se,t:Ee}),dt=dt.filter(function(Ve){return Ee-Ve.t<900}),dt.length>=6&&(dt=[],Ct("dizzy"),it(g("dizzy")))}});function tc(k){if(pn){clearTimeout(Ia);var se=!!et,Ee=pn;pn=null;try{ee.releasePointerCapture(Ee.id)}catch{}se?(et=null,T.classList.remove("nd-drag"),At=!0,xe("happy",900),Tt("hop",500),it(g("drop"),1800),setTimeout(function(){At=!1},60)):!Ee.long&&k.type==="pointerup"&&(At=!1)}}ee.addEventListener("pointerup",tc),ee.addEventListener("pointercancel",tc),ee.addEventListener("click",function(){if(At){At=!1;return}var k=performance.now();if(q=q.filter(function(se){return k-se<1800}),q.push(k),pt++,q.length>=5){q=[],Ct("dizzy"),it(g("dizzy"));return}if(pt===10){Ct("celebrate"),it(h.click10[0]);return}if(pt===25){Ct("flip"),it(h.click25[0]);return}wr()}),T.addEventListener("keydown",function(k){k.key==="Enter"?(k.preventDefault(),ee.click()):k.key===" "&&(k.preventDefault(),te?Tn(!0):wr())}),T.addEventListener("focus",function(){ye&&(xe("happy",1200),On())}),e.addEventListener("pointerdown",function(k){!ye||k.target.closest(Ni)||(On(),k.pointerType==="touch"&&!W&&!Me&&!re?(kn(k.clientX-Ae/2,k.clientY-De*1.3,1200),Be=null,_e.x=k.clientX,_e.y=k.clientY):k.target.closest(gt)||xe("o",500))});var as="";e.addEventListener("keydown",function(k){!ye||k.target.closest("input,textarea,select,[contenteditable]")||k.key.length!==1||(as=(as+k.key.toLowerCase()).slice(-4),as==="kiva"&&(as="",Ct("celebrate"),Tt("flip",1200),it(g("egg"))))});var nc=!1;r.addEventListener("scroll",function(){var k=r.scrollY,se=k-ot;ot=k,qe=u(qe+se*.5,-60,60),On(),ye&&(Math.abs(se)>120&&mt!=="o"&&(xe("squint",700),Math.random()<.15&&it(g("fast"),1400,!0)),!nc&&k+Ue>=e.documentElement.scrollHeight-24&&e.documentElement.scrollHeight>Ue*1.6&&(nc=!0,it(g("bottom"),0,!0)))},{passive:!0});var ic=new WeakSet,rc=e.querySelectorAll("[data-drone-mood],[data-drone-section],[data-bg]");if("IntersectionObserver"in r){var eu=new IntersectionObserver(function(k){k.forEach(function(se){if(se.isIntersecting){var Ee=se.target,Ve=[].indexOf.call(rc,Ee);mi(Ee.getAttribute("data-drone-mood")||n[Ve%n.length]);var xt=Ee.getAttribute("data-drone-section");xt&&!ic.has(Ee)&&ye&&(ic.add(Ee),it(xt,0,!0),xe("happy",1200))}})},{threshold:.45});[].forEach.call(rc,function(k){eu.observe(k)})}ce&&"IntersectionObserver"in r&&new IntersectionObserver(function(k){k.forEach(function(se){nn=se.intersectionRatio>.3,nn&&Wt&&!ye?Ge(sc?"arrive":"launcher"):!nn&&ye&&!Ie&&!Me&&Qn(),sc=!1})},{threshold:[0,.15,.3,.5]}).observe(ce);var sc=!0;setTimeout(function(){ye&&!Me&&it(g("stay"),0,!0)},45e3);var Pa=0;e.addEventListener("visibilitychange",function(){e.hidden?(Pa=performance.now(),En()):(ye&&Kt(),ye&&Pa&&performance.now()-Pa>2e4&&setTimeout(function(){it(g("back"),0,!0),Ct("wave")},400))}),r.addEventListener("resize",function(){we=r.innerWidth,Ue=r.innerHeight,ve()},{passive:!0}),"ResizeObserver"in r&&new ResizeObserver(function(){ve(),ye&&(wt=B.offsetWidth,Fe=B.offsetHeight)}).observe(T),Z.addEventListener&&Z.addEventListener("change",function(){location.reload()}),r.addEventListener("pageshow",function(k){k.persisted&&(Q.getAnimations().forEach(function(se){se.cancel()}),Q.style.transform="scaleX(0)")});function ac(k){if(!fe){location.href=k;return}N.set("nd-swoop","1"),ye&&(xe("grin"),it(g("link"),900),Ze={x:we+Ae,y:Ue*.42,until:performance.now()+2e3}),Q.style.transformOrigin="0 50%",Q.animate([{transform:"scaleX(0)"},{transform:"scaleX(1)"}],{duration:620,easing:"cubic-bezier(.7,0,.3,1)",fill:"forwards"}),setTimeout(function(){location.href=k},640)}return fe&&U.transitions!=="external"&&e.addEventListener("click",function(k){var se=k.target.closest&&k.target.closest("a[href]");if(!(!se||k.defaultPrevented||k.button||k.metaKey||k.ctrlKey||k.shiftKey||k.altKey)&&!(se.target&&se.target!=="_self"||se.hasAttribute("download")||se.hasAttribute("data-no-swoop"))){var Ee=new URL(se.href,location.href);Ee.origin!==location.origin||Ee.pathname===location.pathname&&Ee.hash||(k.preventDefault(),ac(Ee.href))}}),(function(){N.get("nd-swoop")!=="1"||!fe||(Q.style.transform="scaleX(1)",Q.style.transformOrigin="100% 50%",Q.animate([{transform:"scaleX(1)"},{transform:"scaleX(0)"}],{duration:650,delay:80,easing:"cubic-bezier(.7,0,.3,1)",fill:"forwards"}).onfinish=function(){Q.style.transform="scaleX(0)"},!ce&&!w&&N.set("nd-swoop",""))})(),P.say=function(k,se){it(k,se)},P.emote=Ct,P.trick=Ct,P.flyTo=kn,P.swoopOut=ac,P.mood=mi,P.vanishTo=function(k,se){He={x:k-Ae/2,y:se-De/2},Qn()},P.appearAt=function(k,se){He={x:k-Ae/2,y:se-De/2},Ge("launcher"),setTimeout(function(){He=null},50)},P.layer=V,P.accessory=function(k,se){return!!(C&&C.accessory&&C.accessory(k,se))},P.open=function(){Tn()},P.close=ei,P.summon=function(){Ie=!0,Ge("launcher")},P.dismiss=Qn,P.on=function(){Wt=!0,G.set("on"),(w||nn)&&(Ge("launcher"),Ct("wave"),it(g("show")))},P.off=function(){Wt=!1,G.set("off"),Me||Qn()},P.setFollow=function(k){ut=k,Ce==="dock"&&k!=="stay"&&(Ce="follow")},P.setStage=function(k,se){re=typeof k=="string"?e.querySelector(k):k,se&&se.size&&(T.style.setProperty("--nd-size",se.size+"px"),ve())},P.setVariant=function(k){le=k,L=null,T.classList.remove("nd-ext"),T.style.removeProperty("--nd-aspect"),T.innerHTML=o(k)+'<span class="nd-zzz">z<small>z</small></span>',T.appendChild(V),T.appendChild(ee),ke(),xe(mt)},P.setArt=function(k,se){L=k,T.classList.add("nd-ext"),T.style.setProperty("--nd-aspect",se||1),T.innerHTML=k+'<span class="nd-zzz">z<small>z</small></span>',T.appendChild(V),T.appendChild(ee),ke()},P.state=function(){return{x:Re.x,y:Re.y,mode:Ce,face:mt,enabled:Wt,visible:ye,panelOpen:Me,pk:Le,variant:le,followMode:ut,vx:oe.x,vy:oe.y,frames:Di,jsMs:an}},P.center=function(){return{x:Re.x+Ae/2,y:Re.y+De*.45}},P.size=function(){return{w:Ae,h:De}},ve(),w&&Ge("arrive"),P}P.init=X;var H=e.currentScript;if(H&&/drone[\w.-]*\.js/.test(H.src||"")&&!H.hasAttribute("data-manual")){var Y=function(){X({art:H.getAttribute("data-art")||null,variant:H.getAttribute("data-variant")||"bun",presence:H.getAttribute("data-presence")||void 0,transitions:H.getAttribute("data-transitions")==="off"?!1:H.getAttribute("data-transitions")||!0})};e.readyState==="loading"?e.addEventListener("DOMContentLoaded",Y):Y()}})();var Yh="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHAAAABwCAYAAADG4PRLAAAvU0lEQVR42u29aZBkZ3ae93zLXXKpvauq9w0NoBuNtTHAgANiZmiIMyRtiVJM2JJJkaZEy1bYNMNhh/1Hotc/smxJDNtS2AqapIJhS2OKNDnkUOIMh7NxhrNgBxpLA93ovXqpPbd777f5x3czK6sBiraD3V2AUYjblVWVlY2+b57znfOec94j9i4eC3z08YH9kB/dgo8A/OjjIwA/+vj/+qE/TP8YIQDEn/KsQAgfAbiDQBNAwPuA8zU4AQLhT3y+kgIpo/MJH3A09QcZOB8C1jqEgDzRNLOULFVkaYJWkiBAIACBcwFjHYPS0CtKBmWJ955Ea5RU+OA/AvBOusrKOjIt2bNrkl3TTdqtjCTV0Y0KiZBEGwxjFwIpFMFrBqXjxuoGl29cpzsY0MjyD6Q1ig9aHigEVMZxcGGK+w8u0GimGOeorMN4z8hzClG7VxgeelJIlNJkSUa7Ocn0xC4g4buvvMILb7xKnmUfOBDVRHv2v/pAAFf/UVaWx+7ZwxMPHEZoSWUszrnoKAMoKdFSIgQk9WMpBFoqlBAoIdBS44PHO0ur1eCpR55A64zX33mLNE23gP/Ihf4Znnc+4Kzj8WN7eejYXtZ6AwZliXEO6z0eEEKCFAgRAQzB4bzHe4+3Du8DQgS00KRJRqtRYoyjKiueOfUI3pV8+Y+/RZqmKCnx3n8E4J8FeMY5EiX52H0H2bcwybnrK5SmIghBkqU0J9q0W21arSZJmiKExPuAdY6yqhgMBvS6PbrdLv1+j6LYxFmLQNDMm8xOL7LerXjq0Sdp5g2++PWvYIEszXY8iDv6DBRCYKxjYarJg0f3EPCsbHawwaO0Is9S8kZOluckSYJUCu8DxlgqYzDGYKzFGktlKqqyYlAMqMoKZy3BewQBrTVTk/McOfg4jz/8NMZ1+fxv/xrnLl+g1WztaBB3LIDj4D3zwDF6/YKltRU2ii69qsQHj5QCJSRKKZSUCARSCgQi5oEh5nnee3wA5x3G2hrgCmMNzjmkAC0lk+1p7r/3k3z2M3+V/ftm+Tu/+Lc4feY0zUZzx4K4YwEMAZSEn/rkJ2iInBfeeYOLq1fpu5I8S5lstWjkOWmSoJRCKhVDVCGQQiCkfD8SJv6jgyDUOWRRlvQHAzY6m2x01iirkr17Hudzf+nnWFyc4b/5uz9PURYoqf5EcuAjAG/5kEIwqCqeuvcePnfqKb7z5stc7lwnaaRkeQZCYoPHhXhLhZBIJVFao4ZAQgx8nMVahzEGawzOWbzzIASJUjTSBq1Gm2beRkvN2uYq569coDPIeeYH/wqXr7zG9174A/KsuSOT/Z0ZxAiwLrB7ssXZlXN004L23DRFZdgsSpCCNE1ptlq02y1azSZ5o4FOEmCLobE2noVlWTIYFAz6ffr9Hv1+n3JQsGEqnFtGAFmaMzu9wL7Fo/y5o4/jXcnqxgWqQQ/jHA0pwH0Uhf4/OvvKynLfvjlcajmzeoPuoKCoKhwenWhSlQBgraXX61MUJYg1fIiphqnBs87hnMNZh3X196yhLEqqqsI5h/eOEAKD/oDNzXWu37jM7oV7OXHfJ3js0Sd46GQX57q8+MZLtFsTO+4s3FEuVAhBZS0nDyzw4KG9rG32We9s0in79EyB8a5O6COBHeogJYSAH352dd5Xfz1+IcSoVrHt+zUDLhFICVop5mb288CJZ/nBp3+UI4d388u/9ov8zpe/sONA1DsKPGM5ND/NZx9+hG6nYrXssNnrstLbYGCqrcjylpJQqKOecEuw8p6axC00mbglwnEEvAPnAkvXz7K+cZNr1y7wqU9/jp/5qf+Ma8vLPP/Sd2juoNRiR1FpAviJZ55h78Qib19+l7M3LrHcXadfFTjna4vZjoMgIGpgxTgoY4CGW35p+OXWFQgePOA9uOBxQTCoBlxfvsDb587S72tO3P8oL7/6rR0Vi+4IAKPrdBzaNcvTx+7luTOv8ubSOTYGXYwzCEDJyGNKMSwQBYKv64Ah4JzH+oCt64IuBGyof+a55evhz2MkO7z86HF8vkfggmNQbHDt+iXydJreYIP1zWW00h+50HHLCyEwkaecv3aOC8sXMb5CykCiJFKAcQHjfX2j2ZY+aBELtFLKEekttp1ztdv19ddACDG53/bz0Zm49RrxT0e3t8S7F16o2ZudQ3bvCABDbYVFVdIpN0F6ggDjA33rKZ0DIVFSxcoCYWSJEakISHCurspvBy4+TbCtyBDCqCFISIEgEuEISSCyNsEHRF2WEsJRFmuUpYkkQfgIwG03U0nJcndAYVtUQbBRWrrWI5VmttFGeUdhSipno9uEmO85h3M+lod8QI5McCtSdfVhF+rWC1Vb65CCg4DzHkIELNEJed5CCIfzDpAkWqKEZ1D2kULuGFZmx1igloKNQcWZ6xtIrfBKM51lHGhPstnd4EZ3QOl97TbBOouSgqlmm+l2m4lWi8lWm2ajgdYapROEjCGODx5jHVVl6A36bPZ6rG92WNvcpDvoAYIsTZFSYqyltAbX7zE7sxspK6yraOYNjLGUVYWUO8eF7qg8MNTBydGFFqXw7G236Pd6nF1dRcqEVGkaqUZLweLMJPsXFpidniLLcoKQ0SLrQCQEQMi6Ci/RSqOVQqtItwlgUJTcWFnh3cuXOH9tCWMMqRBU3jEwBilSZqfnQfTAKm6slVjndlTBd8dxoSFAIgW7ZzN2TaRcXe/SMSUz2Qz7Fvaxe8oxNzuL1prSOfplRVHFspGpWZWt4KgOboSqgxyFkookScjSjGbeYKLZopFnVFXFles3uHT+ApeWLrLuHVppJhptBlXJyprBeb/jqvU7ksz2IaYNk5lEKsvcdJsHDu5nbmamBq1kUFYYa3Hex2urnzDasQijKHKrzLQFolKaRGsSnZClOZPtCaYmJkm15urSEt97/WUuLi1BSOlXoa7m70DaeKdWIwpjaaYJT5/cz6G985QeOoMBZW1t48Btb0Sqm5mEGGNbwshHC2KpSYkIolYRxDTJaOQN2q02c9OzZEnC6TPv8MVvfpvNXpdmo7Eja4I7jAuNLrSyjmN7ZnjyxEHSPGO9N6CoqkhSuxgZOh/wwY8lCYw60cR4R9o27nOra02KoTVqtEpIdEqWZORZTiNvMjExyeLcPINBwe9+7Wu88MbrNPIcIcSO6lzbMVSaEGKUwz11/AAfO3GQwgVWOz2KsqI0lqquMFgfm5WGuR5AGPJotfWF+s0wagutn+9CwPv4JvAubBHfPhIE3gd8EHgHg9LQak3w8Uceo5XnvHnubLxpUu4YOm3HUGnWeRIlefaxYxzaN89Kb0B3UFAZGwMUG9sHrfejFvow9JFjHdjjAcwW6xJGrRWjyoUPEUTvI0MzZGJqdjXO/SisC7ggefjEQxzau59Xz7xOZQxa6x1hiXcdwCF4rUzz7GP3MDszyfJmtLrK2tg2OHSb9c1nZGhb7lKK2E4oBdvcpxhjrWM1I0DYAi3WA+uvR+8ICUKCUAiZIISmsoF7Dh/jxNH7eO3M6/QGA5IdAOJdBXAIXp4oPvv4fbQnWqx0ehhrqepWiKGV+ODrGxyzRQ+4IGriGWwA56nzQHA+cqfDq3Keynoq6+Jj5zAuWnNkW/woyEFIhFBIqZBSo1SCVhnWBQ7uP8rJe0/w3KvPUVQlWum7ysrcNSZGEM+bRAmefeQeGs0Gq51ebAV0Q+Bc7GfxHuNiwKKkINOCdqpppZpmqmilmjxR5FqSKkmiBGp4BoboNo2N7feldQwqR7+y9OqrX3kKaymNRxlP5sAFiZQJOqliW4ax5Fawstnh0KH7+Y/+nZ/nH/xvfx/nHVLKu2aJdw3ASBh7fujho8zOTHCz06vbIDyltRRVTBUSBXMNza5WwnwrYa6ZMt1IaGWaLNEkKjItQohRlWBU4K0jz+ADwTsIvj7zPN45rPMY5yiMp2scm4VjrRJsGkXHeSpbEgYDkDlJWmGcg6DY7A149NEf4G/8xN/kf/yVXyTP8v//WOAw3C8qy8fv28eBxTmWOwMqY+kWBucdrURweFfO/smU3a2EyVyTJ5FVCaK+alfnkFi/lfsNwQNRAxdb7L0TsWjrQoxIna/TikCmoaE1i01dt+fnWNmkR5NN12TDpxTCMyhLssrQQtPpD/jXPv1jXFq6zK//7j9lsj1Vu+IPMYCBYZjuObwwzclDe1jvlXQGJVJ4js3mHJlK2NPWNLVAiDA60wobYwupanpMSYRUCBn5zhh0bP1FIQSCjNYWfKzpxSDG44MgCAE+/v+EEM/LGNYIhPDoVDCZp8xPaFRjAp/N0VdTFKIR/x1ISuf4yb/8s7x19k1On3n1rjQA37EgJgRItWBxV4vZVsKePVO8cfE6u9oTnFxo8In9E5ycz5nJJIRh8BHwwwRdxuZdqRRSa4TSSK2RKkHoBKni94TUoBRCKJByq7Q0SikYizr9WBHXj6NfB04SFxReaJKkwfTkNLvn55mbnyHLc4IQtCcnObz/KF//oz/A19WSDx2Aw/f/VJ6yMN9EeIdME7qdgp9+8hjH53Ok9yNSetRAO2RUpEQohZAK5BC8BJkkCJ3WQEbwtp4n482s3ep4PriVC/o6gY/JfPQOQ/cbwUXGVAKZEmSOSBo02i2mZyZotXMqU3Lo4D2Ug4rvPP9HNBvNOxrQyDvpP6UE5xwgsN7TTBSTmaJbRJZlaBGMGJRQu6t43qVJQiPPyPOMJM0QOo0AJtnoEkk6+r5QSbTKcesUKl4I4mhLfINpAokIKDzexbPY2QJbdrddpoxNwVVlUVoyO9ni/NnTPPnE05w8/ij9fm80f//hOwNDrHxrKbHWoWW8kQwtwcfAYtRNFhsdaKQag2apa+h7RzPPmZ1ImJlsoNMkutpQJ/Ujy/J4sRWdCh9AepAKj42t9VLgHHSdZKMSDCpLS2tmM8CXVMbhQ58gu6CaiKSD6ndJmwNsZdA2RTcSpicn+NV/+j9x8sRjvHvhbbwPH04AtVJ4H7vHnJO0dYISgqqOCEdNR3UOlyQxUHnpUodvv3uN88sbuACTE232zs9x394FHjiwwJE9u2ikmtLY+IvCg4jNRyKAkNEVIlW0ZK0orOTqQHBuU3LmZoeL11fY7PbIpOT+3Yv8wOF5DjRLrO1RFRohG8hkE9XfoOxNkjQnSPKMUsChw/fw4P0n+Ce/8b+zML+HGzevolVyRxL8O3YG+gAz7QylQQlBGTyTKuUHjuymrAq8d/jgRgR1ohU3+57ffuUq/9dzb3Lx+jIHplsc3zODCpaLV6/x6ruXeXtpjatrPbTWLM5N10GPHEW9284+75F43l7u8+2rPb7x7grfO3OetZvX2J06DrY11pa8fPEKL11dx6Xz7J2eJmOADQIhEpAZQmXIJEclGSrRGGc5uOcQX/rqv2BlbSWmO3eInbmjFhgrCJDohM3K0MgVUrBleXW/ZpYIvn1+ld96+SLdXof7ds/y5594nIeOHqDZbiGSjLV+xQtvnefrL77Bv/yj73B07xx5ltHpR9mRIGXs0hWiTjHimZdpzY2NDr/77Zc40NZ89vAsD+85wHRDI7yjNI53Vgd85e3r/N7z3+X58wf4kfvneXhhk7JoInQblU6g8wl01kBohUodk5NTfPLjn+ZX//kvMzUxjQt3Jie8c1xogHZDI1VAC0W3MhybneGRfbvoFn28t3VnmUdryfnlDTIZ+LefOs6PnTrGvoVZnFDYoPBS0Z6Y4MH7jvLJxx/m0OIcx/bvptHI8TXlNkwTxtmXUNNz2hkOT2X8pceOcP/CFMFbitJQuvgGmksDj+yZ5P7FKTq9VRrSsH8qx3hRk9sZQqYIlSKVHrUiZirnG9/7Gi74O9Y5escsUAiBVhLvzajvcle7OSwOjIIYCAxKw1OH5/nU/ftA6diwayoaiUN6CIXFItgIgiRJeOZjD1NUFVVV1Q28fixdYGz4BYz1zE22WGwfoNPtsD4oaDWbLO6dImu0cMbR6xvWVm6w393kyCMHqVygX5TIpEtVbCL0GjJpIZMmQqXkHipt2L97P/ceupeX33rljiX1d9SFxkrbVrS4Z6qNrS0lVhvqzyJQ2UAVYLKpaGlBNruLsqrorC2TpDlqUCGrgJyeZLPTifliiIVbX1tbGFleHSTV1Jl1jkFR4n1gZqJF3sjpdzZZubbErkP3Mn/oAFPz93J96RJXzn0XpfPogs0Aik2EasZLNxAqiXFTmpJnDR489iAvvvHShysK9SGQa81UM2Nj0MWHQCtN2T01SWXsqNjqnCcQKS2UZCZNmN57mCOf/ctM7T9Klucsv/0qb3/9d6O1CYmrDEKJrWBlmEL42Knth5etx87qlCU28UKvKLlxcxmtEz7x1/4TDj/5aYpiwPqli+SnryCzCS69/mWEbhB8RRBdhOog1AZCN0GleCQqa+KM59jBY+R5fscoNXknXKdxnj3TLRanWgwqS2kM080mU40mxprRDY9XLCUlQnKFKe753L/P7hOPAoFXX3yRM8s9OtkctiwQyuNciasqbFXhqgpnTX1ZnBteLp6x9UDnsL5ojKUsSpwxNE48xXpjntdfe40QAovHH+DgD5ykN3kA29iPt9FirRlQlR3KYpOyv07RXaO/ucagu0lnY525yRnmp2axzt6RFkR9+90mGOc4PD9DlgbajQZKSWZbTVKl6Fg7As57hwuePJWcXlrn0L/+4+w9cIilpSv8yj/6h/z+b/1zTj78KAfvfwBVaI77PlmWxOpETV8No9k4K7H1ut7aLWt0LgY73mMDvOWneeM3f48jL77Bwr79HLnvUf7cZ59lcd8+Jg8t8uI3Sg7lCus9+IogeqA6IHOCTHFBoZ3Hq4xmlrN3bpEry9dJdXrb0wl9Bw4+Qggc3jXDlc1ldk1MsDHos2dqCkkYjTmP3BueorAcXJjhsz/0Sayz/LN//Et86yt/wA/84DNcuHSZexNFNncvlR2gB2/jRDKccRkBuK3254duNI5b+3r0WonA6ZsDLjnBqUcf5uKVJfboqFx4/uwKzYkGJx44wbsThrJnR9GmZwCyByLHiyGAAacyEgG75xbqiWBu+xDM7QcwRA2WhakJ3lleYnF6htVel/l2G2urWjXC1UDG868qB+zef5SJmVk2V9foLq1w9p0zZDOzuKzFf//f/V0ajQYff+RxfvIH78G4wVYQMz5GNlbM9XURd+hSnbUoKVHpDG9+9zsIEVAz8/zjX/oVGipw/OEf4h/8w78DSUbanqa/dh2Z1koVoSLIPqEG0KMxDpxqkCjJTGsCJRV3QllW3wH8UFIy1cworWO60cKHwFwjpzJVfeaNnYHEFKC0FmMMvU6Hbzz/x+hGk1dffZUCxcKevXR6PdbWr+Cq/RjrkKNi7njVwW9VHIYg2giiDx5rLG9fWoIk5bXTp+kHxez8PL4quHTlTTqb60jVrKefAtQtiB6LNwVB9KMFohEenDQkStJMU7hDXMxtBVAKwcBY7l+cZP90E+M8zVRDgIaSGFPGm+nHzkECQUgG6yt01laYmp/ngSce59qXVlicnKCyBh8gm5jm1D0HsGWBdT4CGLZI8201v2ETcG2FwzPQOsPhhQkuGE2GZSoEEIp1Y3nqySeYmJzk4ruXKTrrBKFGTJLH421JEAWOPhKNcAKvAh1g7+wsxw8d5Y0L58jT2ytheVujUB8CiVL8m48dIa0lsBRxlCyTbFmg8yNLdM6BVJRrK1z43tcQOuen/tpf5+iJk6yXBpEvYHSbx/bPcGI2p9cf4KoKUxbYqsRUBbaKj2+9TFVFsZ86cCqt51ATjs2kVMkEsrlIzwWOn3yQn/6Zn2Fg4dLzX6ezto6QkYh3dV+qtQZjS4wpqKo+RdmnrHqURQ8VHP/Ws3+eJElve23wtlFpUggK67h3YYYfOb6fMgheuXyN3ZMTnF9e5uP792CrAVVVYF2F8zZOxdYJt1QJy+fOYKzhwLH7OfXow/iVK0xKwxN7W3xsdwPv4g0NPlqUdy5O6dZ6aM7Gy5oq/mwU0Pg677R469jfgNlmSjMRPHjsID/7N/492s0mL33pt3j5K79PriF4Gzu36zdmVIlSeBQuKKyPhL3WGmd6TDUavHN9hZX1ZbTWH0wX6rxn/8wk3jmqsiSEQGWq2q0ZrDM1cFsV8eHJYZwFB9/8P36V7//OrzM32eS+YGA2YLyg27ekSawnxvhlKK/l0Eox3cpIk4SAoLKCjc1NBr0NpExq1icm/R6wNrCbHnsST1jv8I1/9N9yo1tyfa3L/qkWEosNETgfIlBRDMEgqMAXOCmQSBKTYoTk5pXXmW60CCHc1mD0tgcxqYR+v0NoSiprKMoSCQRnsNaMirijzyHO4AU8UhlarYzzN9d57eINhEzQOme2qTkwm6BEMhIkGDE+acbi7DSN6WlEmlP1OoiNNRYWj7G8coON5bOIcRDrxuCrPcXaQFCYAmM75Klm/3STCWWpXN0ZUAM4bBwOwQKGIA1OKBKhsa4k+JTllSs4E9s7wgc1iBEiBir9gSDNojiOrSNAV0s9jueA3kciTdSgBAeZcty/2GJgmlQukCWKVhbLUNbYLUWK+u9sqJz1zS5l2kIawaBTsHH9JkV5AzlxDO8FBLs1+BICSgYWm57JJGCcRsmEXIF3lsoxIsW3WaD3eBwBi/cGLyXSaZyt8Klio9ehKPRtH8e+jQBGwYC13oCyEmBNpK+cwThPaSp8fe6NmopG4jzDUqzA2the2NCSVhJbB511uFtGyEJ97q6srbLZ76CXrtVvmNhSv7TeJch1ju9u4pwl1FHreKUiV4FMRnCMY6ySwej/z9Ut/FFvxhGCxQqDUCq+bnB4Z+gUBf1KD5mMDx6AoZ6yXeqWdIoEyhLjHZ1BgfUeY6uaLQmj3sxQD6BszfxtnR/e+Xp6bAw4MZxIGs5LRKms1b6nMIaAorCejaKg9JIHF3VN1zHWZhjBi2fwELQtRsezHbwoLDScw4hRsxMWLRzBWwie/qDP+qCib7jtmjK3D0AgU4LL6wUXupqH5gz90rKZFHU7uyGTW2WkUf2uLjkNJUKEoHapw6ZbEMPHQ30ttt7kQsBkM2HQFXSNxCOZaefsmdC0kzhMs9VqEf/wY+JBw2Gm8Yhz6Db9uPKTDxgfsDiQDhViS4j3jrwhsWnG6s0eWapuKyEjb9/5JyiN5+BCi5//hb/A4onDdDo9ShcnhAYmWuC4/tnWDdxaoeNHN3irn9PVxd/RuTn2tXOeRgJHpjUP7BI8uCC5bzalqQSVDWPqTOF9X9uPARoHPsdA9IxkuIayXsa5+vc9QkBZGE6c3M1//bc/y5FDByjL6rZWJW6bBUoBpQ08fLhNNjjParePQ9CtKqz39CvDdJrWbYRbA5ZD690SqxNs2duWqB1ibDPL0O1ujcJv7y8NW4559AYZPh6T2Kq1frYHLIynDVs7mlwIGOexBNRoTt/HrgO3yWDpNQ7MWN4+p8hv4zF42wD0PtBIFc+dWeYPv9mjO2jhhIyidM7TNxZIx86cMbf2HmcsRuy+gG1gjWdYgXF3GrZzo+PVim2UWwQpbAtYbg1gGMv/qC0vutC44md4VgeSRJOIDV4/t8mr7/TJUxWrIx/EM1BLWOkE/offKNk77VlopyghsT6wWZjtChLDm/1+LzRM9gIEEW6pNm5/chh/nVu0RbeNXG9z11tAjs7DW8+9MfBciDpuLsQbOIyloqiQ55f+xRLvLg8oyngPbmceeFu50AAkGnoDyztLBT/9sePsnWpSGEvX+G1mEy1EvI+W55irY+y8DOI9ir3jNz6EW8EIY5Z1i8XVOttbUegWaMPv+frMszV4xo+/iWJknOmEgTG8cXmTovRodfs18W5/OSlAqiWd0nBhtY+W8WYN7HjB9/3Bv/UboxNyKBkyWm415j5v/TqEbdbIWAQ6tEZnI4Ee3tf62Lrq88/UzMywQWs4n5+nCRfXB3gcmdKjef4PdkG3vlkCwWvXNmgkvo4uxVY0cos7DH+SO62dpFIJSWMGUxmEr+KErpT1Dds6j4ahrGfLWp0No0q9ddH6Juem6Kxdx9UMzRbbwijqHVpf5eLncV0aKeRIh+3KRndr290HvR44XlbKlOTtm10WJmI5SdSDJ2xTlRjbuPI+ljhkW9Z6hmZjEqssfWdIhEYEEdfpuFgqGr6icz7O3RuL8wGlE7RWUfjAOg4d3MdmWbHcvchsW2Pt9lRi/Owz9TVKOMeEZhtZSt84Lq93SO7gzPwdbOyFynkGJiqxJPWkbZw/ClvyWEGMsTHvdY8BSDW8886bHNx/kGc/9zlOfurTrC8vUxYFvU6XtbUNOps9TGUJCHSimJicYHpmil2Lu2g2m8hEsXLuHb7y+c/znee+z327mzgXtlnfeL43jDwZCccOZU3iTsJ2nnN2pUevMuSJ/vABOCwaSDGMUKOCoJACUcssifdxvbdmDC5AriX7ZzWXLl/mrW9+nYc+/iQPfuxjuKqKZDUglSRLE9JU3xKterr9PptLV/n6V7/KV7/+R9y7p0UuA6ULY7RZZFyG4FW1khMj8IauU5MlKUomvLO8hLrDWqJ3DEApBNYHLq1Z/uKDx3jywAxFMRjt6RNiCKIYCzVuze3ih/GBVirZNRF44YWXaPyv/wuHH/k4tpkztzjL3Nwusjyva32xyFsWA5aWlrh26RLHFue58Oab/Ppv/jYH5pu0EijNWNLu2Q6ei8HMSECvHphRKgrmTbWaXN3sc22zR6LvrOTIHRY5CBgnOLdS8pnjDZaNQUqLEL6+ZOQ8R5JX4b2WWD82NjDTUlTO8a1vfpu1q9dY7xnevnqFIljSNAUh6fQHrHU2sWXJbJ7xyVMP0929yO999Y+Ym0yZa0gKE2cy/EjRHmwtGmR8FBHaShdimUxIgVaaPMtIk4xXrl4eMUd3UlD7jis1pVpyca3P/ukmB2ea9EuzbfPKMJQfBTXhvVY4vJ/OQztXGO+4eHOdfXvnefDoUSYbzVi9CIHJRsbBuV187Pi9/PDTH6f0gT/49neZaUr2TCSU1tfDNozyPhu23OYoaBkHTwiUUqRJxsL0DDe6lhcu3yDV6o4L/txxnZhAQEnBF19f4v6Fe8myuCVTeo+oV6RGKxzmbWNrdrYBGV2tcYGFdkKmHa+cfp1We5LD+/fx0LHDpGmCkJG+W9nY5Itf/zbra6scmm8xkQpK67ZRZEOpLluvOLAe3k/KUtaCsa1Gk1TnPH/pwl0Tg73zAAbItOL8Wp8/fPsmP3J8gaIySOcR0iOG5+FQLYKhO/0TAhsExsFErjm+N2W5W/H6mTN4kZIkOT5AUfYIrmK2nXBy/wzBuxo8UbvNIUUWzzvjtryAGDv3RJ02KCVJkpT5qSlOX1tjabNHI7kziftdB3CYFzYTxe+/eY375tvsnWyxsu6QsgYxbC1/D2NUzXYrHDKp8WyyPmrC7Go32NVuUTkobd3aONmOtJZzVM7ivMAjccGNAhYXYvWkGs/zhvZXu04pRb1sUrNrcopOEXj+0g0yre4KeLedC/3Tyk3WB/7ZCxcpnaDRaIzUAUWtvBTYAmlcvNUHMZIfCUQwCJKAwnqF8RolU5ppRivLUTLFOEXlJT6oKODjRa12KDAeiho8cct/1OlCtDyNVIp2s0Urb/HNs1exd1kI/a4B6GtXemmj4P984RKNLEeneVRkkgpRAzh0n0Owwjh4QYye45EENIgEIVOCyPAyx4scLzIQKUGkeFRtfQLrotUVNp53I9HYmlQQcotpUUqhlSJLcxanZvjuuze4utkjVequaobe1cUfcdBT8+LVdaZfS/iRB/bUe+EDUsboYqgbM6TY/Bg7E9OKoUCrAhSQIESKFxoX4j55pCMEgwtQeYdxjspSq/GOsytbtOyw/2a0rkApdJqwMDPN6aUNTl9bJU/unuvcEQCOzsNU8dWzN0mk5FP3ztdRYIxG6wxtWx/L1ucxi6kb94PQiNoKnZP0jScEgXcOYwXWxjMv6p+Leo2Ofw/tJ+pFyqp2nTpNmZ+a5NzNPt+9cIMsUewE7fMdsXrHB2ikij945wbWe54+Mo8JINxwMCXcsmlsPIgZRjViRMsJFAJNqjUOT78CF5sfohKvkHhRW24Ita6MH8v1trvONMuYbrc4c73LC5dWSdVHy6/elyzNtOSr525SGM8njs5TJeDcAEe9X/M9IAZGXlSEKKdVn4gieBBxZauWAe+2cszxCsiwB26oMhjBE6PV5s1Gg1Yj5/UrG7x8dT2Cx47Bb+cAOLwheaL440srrA8qPnlskTxvsdrtRr40bLUCRiBF7f4ECEcQFuGHa+Q8Hl3rs1lCMBDclsTdGCm9rbZXa5EmOmGi3cQHwXfO3uTd1T6ZloQdtiZlx22xDgEaieKNlS43+xWfvmeB+alJbnb79AYFeAfjQLJ9d4QQASE8CDuyqth3WoOIj88Bgqj3BopItkspkFrTzDNajZzrGwOeu7DKemF2JHiwQ1fvDKsXlfNI4KHdUzy0bwYkrPUHlGU9LjbqHx0GMzKef0KNcsnhuyIERwiOkXLvMDERRNVfKcnzjFaeURjH61fXeftmF0QsQIcdeZd2MIDDaDAEKKxjOks4uWeKQ7smUFpQlIaiNFHOo259GAIZhvuTxjSYw4jd8bXFxfNOaU0jS8jShMI43r3Z4a3rm/SMI1XyDtcWPmQAjlujrVcPTOcJh+baHJhtM9lMIQR6ZVWLGYwLHLxPWiCoo0uBkNBIUxCCjX7JheUuF1a7dEoX9/ZKdqzVfeAArHPruCjEe6yLLRnTjZRj8xM8fmiRbhlnLrYYm7HemhBGi0OkiHPwaRInaM/dXGd9YDAuoJVEfUCA27FBzL8qSg0hoIRAJdG1Xd0cMJknPLq4wNnL77JerJLkDZoTk+i8ETd6Vobe5garKyus9ArWiwqdzXNg30kurC5xrTOgmaZk8r076j8C8M/I6t6PLJZCkCrJXLuBdZ5BVWGdI2NLXkSKaHFKBJoadCshU4F15wnBMdXMudmJi5B9eJ8Fj2Od3B8B+P8SNIgSXXENj3/PTZRC0C0rvJnBmNhKOBR39T5gbOwcLitHr3J0yxi1ttOEXCXI4HEusNnvkd2qJlE/VErWWz4VBLGlpv8RgH9ysOK8p19VSCmZn2izb2aG3VNTTDQaW53YdfJdWMcje2ZIUkfAIETABUeuJUmmo/qhFygJLljWBxXd0qAyODwVeObBExw9sDuqKolhSxUgBb3KcHN9navXbrC8uUEQgkaaomrd748A3JYuRHHyblkx0cj47LGjfOrIEY7v2sVslpHWvZej3fDex60tgJGSblXQ39VlafM6OkvJVQMtc4IIOBy6JWh6yYL1dEtLs7nIUycfYbrZQPS7CCmx1lINmzi0Jp2ZRk5N0rGW0+fO880XX+a5M2foDvq08kbtYe++a73rUagUIrrKEHj2nqP8xAMnuLc9Ad0BxWCAJSDyLE7J1NYnW018txdFWL1n8+p1EALVzMl2zZBOtvHOQ5LiK0N54ybFzTXK7gBjDE4I5Pw8+w4fICtjKzytFuVmp57ZB18ZqBxZo0VzbhbbaPJOt8tvvvIiX3vtZbRUJErfdbd6VwGMYkCWdp7xHz7yCJ/Zs5dgLP3VdYIP6FYDPT2BWpijdeohkumpSJdNzcL66oi/7K5tcO3Ns9w8e5Fup49zINDItIH3garo4jAEGciaObvuOcA9D97P7NwMw4TPT80iN9aQAszaBr2XXsPcWKFa7WA6A5AJ2dw8yZ79/OGNK/zPX/otuoM+eZrdVZd61wAcgrcw0eZvP3aKxw7sp5ibpnjlTUKnh0gTZJ4hGxmi2SBZmENkGXhP+tCDVG+dAWsAgUo0UkmssVRDms2H7Zs8pUAqRZam6ERHrbRabFakKfKeY9jTpxFK4osKc3MZ1y9wRYkrKoJQ0GgRGtPMHn6It4PhF/7J3+PGxgp5lt81EPXdOvMq55hq5PwXj53igfl53GMPEE6/jev0In1laiXfqoJOl2rpBgC+32eiNUF5/jLm3HlEltUTsGFUhN029DQWWYYQKEbj0LF+GMqK9MhBBAnlN7+LaDZHyaC3Hl/v7iVNkO0G6WzGptvk0Uee4Rf/y7/P3/xbP0e36pOqu9OVdscbe4dpggP+81OneHxiip6SmLfPU5y/jMzTONYqJSJRoGTcuKLrSwhIErJ7j1GeexfRaiCURGgdf64kQUmCFAQpty4l42tpjdBxSRaJBmtJnzhFefESotuFNCUIga8svqhwgwpf2bqZypHsXWDXp0/R7fU49ewzHNi9ny/83u+QZsn7vGs+ZBY4rLvd6Pf5yZMn+dT8Xja6m4heDxcCyeG9qIkW9vpNVDtHNhoxmXZh1KGGEPiih5ibpvHEo5ibNxGJHuVuYrz38BYmevu0hSAYQ3L8Htz0JLIaIA7vG013uk6PsN6JGqEDSygrkNA7e47pT5xi4uhezr3wCv/Gj/84f+Vr3+BXvvBrzLQmkFJ9OGcjBMOGJM+/+/BD/NVHnsQUJaEsCVIg2zmzf+GzmBs36CtP+8HjyDzHrKzjrUM0atcmBDgLWFqfehr77rtxWnfcWw577XyNl4zACc829QspwO49gLx+jfzRBwhSxd83hvLildjw5BzBWlxlCKXAX1/m0ue/wMwnn2Kw7Cg3BH/9M5/jSDXgl1/6PqsbyyQ6uWMg3rEgRoooMfJzj53iZx99BI6c4MZz36e7dAmRp+jpCVoP3ItbW6V5/xH2/9iP4sqSG8+/SL64m+a+vVsdTfUyJlO3w+c6Vho8sWMi6wSEg3IiWm3WjaCVE4KgQNbn4Ua/Ik0UDS0IQjJ8cWcMy1//FpvPvUx1fQWz0cH2iigxmWq8loipSdTMAnL6CEJOcFjf5K1j9/Mf/MJ/yh3cPndnLFAKwaAsOX7kKH/x5COst5vsu+8wgy9+MQYIxuBW1zDf+j75wUWQkv7NG9huD+896ews2cQEwY1t2RSCDCiKisoGGs2UzMPkOwVsxL1FvilBC2SnFj5rSTZPNKhEoLPRp9luMdHOxzTaogv2AvTsNEErgowrz70UOOPwZYVzEre6CoVBbPZx6SLrV19lT+F45tFn+NL3/iUTzYkPz+YWIQRFVfGjTzyBv3EdvftBNl5/m8HmBkELgqkQgMoTqo0uvbMXqDY7teC2pti9ClISxm9IfcelFATjWFlzNGUDXUkS6dEOZMfGs06A1VAax/qlgoEqaGiF9JpOv/PeykfwVGvruEGBtTYK/AjwSmCNxRmLVWArC0VFlZbIgWPluW/wmVM/zLdO/zHOmg/H3ggAay27Zmf55L4DrJ3+MguHj3H9lbcwzhBcnFkQIeCMiTfKWtRSDE5EklJcX0U28vchnENt4RJrC3YvPIC77xS93CGUHLUeQiBYR+ZSzLefY2XjLbRKI1sjeM+bInhPdWOZarOL6Q1qmea4kMQ5h7EOa8EYE3NPbdFCUnTW2ddb5ekHnuJL3//9O2KFtx1AJSUbvR4/9PGnmN/Y5EwxYOP8BXpLV7C1djXWxdEyK2OCXRpU1okA6gT0DYSsz6hwa2gUoi5pNaB5EI7ue5wJG0AG3BBgBCJICIJzb73B2tIbJPpfJUYecEWF7Q2w/QJXVztcLV9prMUSqESgMpZKeYJM2aUyemdf4YdPPsO3Xv8O3hpu99zZHdGJEVrxow89wsZrr0Oa0Ll5narbrRXrPUNxTuEEzjmksYikRGg1WjXO+wK4hWMIgUvrz3Pvo8/S2rOPUBaosa408pzO2Xe5dPoFEAFH/1bNrm2G6E2MPEfghRpA77E1d2sIlBhKFfA6IFsNBqs32ddf5xPHn+TLz3/5tlvh7V87UAx44J5jPJTlXLh6GTXRpqyKKLdcd5YN+49EnfP54BAuIIQdLW/8097JQkpM0efFL36ep3/6P645zjp9UIrQt7z05d+gv7pKkjXfk3rcCmFcFFJfIWrzRr0YjxVQiy1jgEo4HJ4gJKmOVviZk0/znTefw9nitq4mv60BrxCC0hp++LFThIsXMSHW57wSOBGwweOVIGQa8hTyDJGlkGgCIs6ru6EUM+9zia0RMx/QeYsLbzzPG1/5QpxQGi5U9prXv/zbXHznJXTeqqNO8Z5r/HWDkASlCIkiJBqvFD5RhDSBPCXkmpAnhEzjUoWvUxGdZgzWl9k72ODJ+09RVOVt3Wr9fwNtzrpnfXz3iwAAAABJRU5ErkJggg==";var Zh="data:image/webp;base64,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";var Jh="data:image/webp;base64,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";var Kh="data:image/webp;base64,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";var $h=document.currentScript,Li=$h&&$h.dataset||{},nf={grin:"happy",o:"surprised"},rf=()=>new Promise(r=>window.requestIdleCallback?requestIdleCallback(r,{timeout:250}):setTimeout(r,16));async function sf(r){let e=[];r.scene.traverse(n=>{n.material&&(n.isMesh||n.isSprite||n.isPoints||n.isLine)&&e.push([n,n.visible])});let t=new Map;e.forEach(([n])=>{let s=(Array.isArray(n.material)?n.material:[n.material]).map(a=>a.uuid).join();t.has(s)||t.set(s,[]),t.get(s).push(n)}),e.forEach(([n])=>{n.visible=!1});for(let n of t.values()){n.forEach(i=>{i.visible=!0});try{r.renderer.compile(r.scene,r.camera)}catch{}n.forEach(i=>{i.visible=!1}),await rf()}e.forEach(([n,i])=>{n.visible=i})}function Qh(){let r=matchMedia("(pointer: coarse)").matches,e=Li.stage||null,t=Li.presence||(e?"stage":"hero"),n=+Li.size||(e?280:r?120:176),i=document.createElement("div");i.setAttribute("aria-hidden","true"),i.style.cssText="position:relative;width:100%;height:100%;opacity:0;transition:opacity .35s ease";let s=document.createElement("canvas");s.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block",i.appendChild(s);let a={c:new Image,l:new Image,r:new Image};a.c.src=Zh,a.l.src=Jh,a.r.src=Kh,Object.values(a).forEach(j=>{j.alt="",j.decoding="async",j.draggable=!1,j.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:none;pointer-events:none;-webkit-user-drag:none",i.appendChild(j)});let o=!1,l="c";function c(){try{let j=document.createElement("canvas"),W=j.getContext("webgl2")||j.getContext("webgl");if(!W)return!0;let le=W.getExtension("WEBGL_debug_renderer_info"),fe=le?String(W.getParameter(le.UNMASKED_RENDERER_WEBGL)):"",$=W.getExtension("WEBGL_lose_context");return $&&$.loseContext(),/swiftshader|llvmpipe|software|basic render|softpipe/i.test(fe)}catch{return!0}}function h(j){if(!o){o=!0,window.__kivaLite=j;try{window.dispatchEvent(new CustomEvent("kiva:lite",{detail:j}))}catch{}s.style.display="none",a.c.style.display="block",l="c",i.style.opacity="1"}}let d=!window.__kivaForce3d&&(c()||(navigator.hardwareConcurrency||8)<=2||(navigator.deviceMemory||8)<=2);d&&h("weak-gpu");let u=null,p=!1,m=!1,_=!0,f=0,g=0,v=0,y=4,x=.0167,I=0,A=0,F=0,z=0,P=0,X=[0,0],H=null,Y={},U=()=>Math.min(devicePixelRatio||1,I>=2?1:1.5);function G(){if(u||m)return;if(m=!0,d){h("weak-gpu");return}let j=performance.now();u=jh(s,{pixelRatio:U()}),window.__kivaModel=u,u.renderer.shadowMap.autoUpdate=!1,u.renderer.shadowMap.needsUpdate=!0,P=s.clientWidth||n,u.resize(P,P),u.setLook(X[0],X[1]),H&&u.set&&u.set(H),Object.keys(Y).forEach(le=>u.accessory(le,Y[le]));let W=()=>{p=!0,i.style.opacity="1"};sf(u).then(W,W),window.__kivaBootMs=Math.round(performance.now()-j)}function N(j){if(j){setTimeout(G,0);return}let W=()=>window.requestIdleCallback?requestIdleCallback(G,{timeout:1500}):setTimeout(G,400);document.readyState==="complete"?W():addEventListener("load",W,{once:!0})}new IntersectionObserver(j=>{_=j[j.length-1].isIntersecting},{threshold:0}).observe(i),addEventListener("scroll",()=>{F=performance.now()},{passive:!0});let Z={el:i,onShow:j=>N(j==="launcher"),look:(j,W)=>{if(X=[j,W],u&&u.setLook(j,W),o){let le=j<-.35?"l":j>.35?"r":Math.abs(j)<.2?"c":l;le!==l&&(a[l].style.display="none",a[le].style.display="block",l=le)}},set:j=>{j=Object.assign({},j,{face:nf[j.face]||j.face}),H=j,u&&u.set&&u.set(j)},emote:j=>{u&&u.emote&&u.emote(j)},accessory:(j,W)=>(Y[j]=!!W,u&&u.accessory&&u.accessory(j,W),!o),isLite:()=>o,frame:j=>{if(o||!u||!p)return;if(x+=(Math.min(j,.1)-x)*.05,document.hidden||!_){g=0;return}g+=j;let W=performance.now();if(I===2&&x>.034){if(f=f||W,W-f>6e3&&!window.__kivaNoAdapt){h("slow-frames");return}}else f=0;if(!window.__kivaNoAdapt&&W-A>2500){let re=x>.034?2:x>.021||y>14?1:0;re!==I&&(I=re,A=W,u.renderer.getPixelRatio()!==U()&&(u.renderer.setPixelRatio(U()),u.resize(P,P)))}let fe=W-F<200?window.__kivaScrollGap||66:I===0?0:I===1?33:50;if(W-v<fe-3)return;let $=s.clientWidth||n;$!==P&&(P=$,u.resize(P,P)),z++%(I===0?3:15)===0&&(u.renderer.shadowMap.needsUpdate=!0);let ie=performance.now();u.frame(Math.min(g,.1)),g=0,v=W,y+=(performance.now()-ie-y)*.1},stats:()=>({lite:!!window.__kivaLite,tier:I,renderMs:+y.toFixed(2),dtEma:+(x*1e3).toFixed(1),ready:p,booted:!!u,bootMs:window.__kivaBootMs})};window.__kivaAdapter=Z,window.NakkieDrone.init({adapter:Z,aspect:1,size:n,lookYSign:-1,avatar:Yh,presence:t,stage:e,pageHref:Li.pageHref||"/kiva",hero:Li.hero||void 0,transitions:Li.transitions!=="off",launcher:Li.launcher==="off"?!1:void 0})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Qh):Qh();})();
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
