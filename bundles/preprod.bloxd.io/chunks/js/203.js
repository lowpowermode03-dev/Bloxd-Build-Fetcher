export const id = 203;
export const ids = [203, 302];
export const modules = {
  42041: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      CAPPED_COUNTS_VISIT_CAP: () => GZ,
      reportCappedWasmFailure: () => rZ,
      reportUncappedWasmFailure: () => yZ,
      reportWasmCrash: () => sZ,
      reportWasmFailure: () => pZ
    });
    var aZ = QZ(2379);

    function sZ(ZZ) {
      (0, aZ.reportClientError)("wasm_load", ZZ.message, ZZ.code)
    }
    const GZ = aZ.MAX_ERRORS_PER_VISIT - 4;

    function pZ(ZZ, fZ, QZ, sZ) {
      (0, aZ.reportClientError)(ZZ, fZ, QZ, !1, aZ.MAX_ERRORS_PER_VISIT, {
        context: sZ
      })
    }

    function yZ(ZZ, fZ, QZ, sZ) {
      (0, aZ.reportClientError)(ZZ, fZ, QZ, !1, 1 / 0, {
        context: sZ
      })
    }

    function rZ(ZZ, fZ, QZ, sZ) {
      (0, aZ.reportClientError)(ZZ, fZ, QZ, !1, GZ, {
        context: sZ
      })
    }
  },
  42024: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      WasmTextureWorker: () => AZ
    });
    var aZ = QZ(461),
      sZ = QZ(6602),
      GZ = QZ(42033),
      pZ = QZ.n(GZ);

    function yZ() {
      return pZ()('(()=>{var ZZ={d:(fZ,QZ)=>{for(var aZ in QZ)ZZ.o(QZ,aZ)&&!ZZ.o(fZ,aZ)&&Object.defineProperty(fZ,aZ,{enumerable:!0,get:QZ[aZ]})},o:(ZZ,fZ)=>Object.prototype.hasOwnProperty.call(ZZ,fZ),r:ZZ=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(ZZ,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(ZZ,"__esModule",{value:!0})}},fZ={};ZZ.r(fZ),ZZ.d(fZ,{If:()=>QZ,xf:()=>aZ,default:()=>XZ,initSync:()=>MZ,XQ:()=>sZ});class QZ{__destroy_into_raw(){const ZZ=this.__wbg_ptr;return this.__wbg_ptr=0,pZ.unregister(this),ZZ}free(){const ZZ=this.__destroy_into_raw();SZ.TUqJ(ZZ,0)}HQ(ZZ){const fZ=function(ZZ,fZ){const QZ=fZ(1*ZZ.length,1)>>>0;return vZ().set(ZZ,QZ/1),LZ=ZZ.length,QZ}(ZZ,SZ.vRcL),QZ=LZ;return SZ.KE2b(this.__wbg_ptr,fZ,QZ)>>>0}PQ(){const ZZ=SZ.ozwM(this.__wbg_ptr);var fZ=yZ(ZZ[0],ZZ[1]).slice();return SZ.DZzf(ZZ[0],4*ZZ[1],4),fZ}Za(){let ZZ,fZ;try{const QZ=SZ.SeIp(this.__wbg_ptr);return ZZ=QZ[0],fZ=QZ[1],gZ(QZ[0],QZ[1])}finally{SZ.DZzf(ZZ,fZ,1)}}fs(){return SZ.ZC6g(this.__wbg_ptr)>>>0}us(){return SZ.m5qT(this.__wbg_ptr)>>>0}ns(){let ZZ,fZ;try{const QZ=SZ.rE2c(this.__wbg_ptr);return ZZ=QZ[0],fZ=QZ[1],gZ(QZ[0],QZ[1])}finally{SZ.DZzf(ZZ,fZ,1)}}As(){const ZZ=SZ.VzhG(this.__wbg_ptr);var fZ=yZ(ZZ[0],ZZ[1]).slice();return SZ.DZzf(ZZ[0],4*ZZ[1],4),fZ}EG(){const ZZ=SZ.JdTB(this.__wbg_ptr);var fZ,QZ,aZ=(fZ=ZZ[0],QZ=ZZ[1],fZ>>>=0,NZ().subarray(fZ/8,fZ/8+QZ)).slice();return SZ.DZzf(ZZ[0],8*ZZ[1],8),aZ}BG(){return SZ.Zhlk(this.__wbg_ptr)>>>0}eg(ZZ){const fZ=SZ.tYA6(this.__wbg_ptr,ZZ);if(fZ[1])throw oZ(fZ[0])}wg(){SZ.ciNZ(this.__wbg_ptr)}cC(){SZ.JWPA(this.__wbg_ptr)}Or(){const ZZ=SZ.iyPv(this.__wbg_ptr);if(ZZ[1])throw oZ(ZZ[0])}AC(){return SZ.RdyS(this.__wbg_ptr)>>>0}GC(){const ZZ=SZ.qttr(this.__wbg_ptr);if(ZZ[1])throw oZ(ZZ[0])}WC(ZZ,fZ){const QZ=SZ.s798(this.__wbg_ptr,ZZ,fZ);if(QZ[1])throw oZ(QZ[0])}SC(ZZ){let fZ,QZ;try{const GZ=SZ.DoBM(this.__wbg_ptr,ZZ);var aZ=GZ[0],sZ=GZ[1];if(GZ[3])throw aZ=0,sZ=0,oZ(GZ[2]);return fZ=aZ,QZ=sZ,gZ(aZ,sZ)}finally{SZ.DZzf(fZ,QZ,1)}}LC(ZZ){return SZ.aLGU(this.__wbg_ptr,ZZ)>>>0}eC(ZZ){return SZ.AEOb(this.__wbg_ptr,ZZ)>>>0}op(){const ZZ=SZ.f43w(this.__wbg_ptr);var fZ=yZ(ZZ[0],ZZ[1]).slice();return SZ.DZzf(ZZ[0],4*ZZ[1],4),fZ}MC(){return 0!==SZ.CEss(this.__wbg_ptr)}constructor(ZZ,fZ,QZ,aZ,sZ,GZ){const yZ=hZ(ZZ,SZ.vRcL,SZ.ANyn),rZ=LZ,gZ=zZ(fZ,SZ.vRcL),IZ=LZ,CZ=function(ZZ,fZ){const QZ=fZ(8*ZZ.length,8)>>>0;return NZ().set(ZZ,QZ/8),LZ=ZZ.length,QZ}(QZ,SZ.vRcL),KZ=LZ,vZ=zZ(aZ,SZ.vRcL),uZ=LZ,qZ=zZ(sZ,SZ.vRcL),nZ=LZ,JZ=SZ.bx2d(yZ,rZ,gZ,IZ,CZ,KZ,vZ,uZ,qZ,nZ,GZ);if(JZ[2])throw oZ(JZ[1]);return this.__wbg_ptr=JZ[0],pZ.register(this,this.__wbg_ptr,this),this}XC(){let ZZ,fZ;try{const QZ=SZ.NlUf(this.__wbg_ptr);return ZZ=QZ[0],fZ=QZ[1],gZ(QZ[0],QZ[1])}finally{SZ.DZzf(ZZ,fZ,1)}}dC(ZZ,fZ){const QZ=hZ(ZZ,SZ.vRcL,SZ.ANyn),aZ=LZ,sZ=zZ(fZ,SZ.vRcL),GZ=LZ,pZ=SZ.Ktq7(this.__wbg_ptr,QZ,aZ,sZ,GZ);if(pZ[1])throw oZ(pZ[0])}EC(){return SZ.ShVq(this.__wbg_ptr)>>>0}tC(){return SZ.AMKW(this.__wbg_ptr)>>>0}bC(){return SZ.uaKG(this.__wbg_ptr)>>>0}sy(){return SZ.ABgf(this.__wbg_ptr)>>>0}warnings(){let ZZ,fZ;try{const QZ=SZ.OpQV(this.__wbg_ptr);return ZZ=QZ[0],fZ=QZ[1],gZ(QZ[0],QZ[1])}finally{SZ.DZzf(ZZ,fZ,1)}}}function aZ(ZZ,fZ){const QZ=hZ(ZZ,SZ.vRcL,SZ.ANyn),aZ=LZ,sZ=SZ.F7Qq(QZ,aZ,fZ);if(sZ[1])throw oZ(sZ[0])}function sZ(){SZ.bAKT()}function GZ(){return{__proto__:null,d7DY:{__proto__:null,JIc7:function(ZZ,fZ){return function(ZZ){qZ===uZ.length&&uZ.push(uZ.length+1);const fZ=qZ;return qZ=uZ[fZ],uZ[fZ]=ZZ,fZ}(Error(gZ(ZZ,fZ)))},XQDK:function(ZZ,fZ){throw new Error(gZ(ZZ,fZ))},HZl2:function(ZZ,fZ){console.error(gZ(ZZ,fZ))}}}}Symbol.dispose&&(QZ.prototype[Symbol.dispose]=QZ.prototype.free);const pZ="undefined"===typeof FinalizationRegistry?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((ZZ=>SZ.TUqJ(ZZ,1)));function yZ(ZZ,fZ){return ZZ>>>=0,CZ().subarray(ZZ/4,ZZ/4+fZ)}let rZ=null;function NZ(){return null!==rZ&&0!==rZ.byteLength||(rZ=new Float64Array(SZ.memory.buffer)),rZ}function gZ(ZZ,fZ){return function(ZZ,fZ){cZ+=fZ,cZ>=JZ&&(nZ=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0}),nZ.decode(),cZ=fZ);return nZ.decode(vZ().subarray(ZZ,ZZ+fZ))}(ZZ>>>0,fZ)}let IZ=null;function CZ(){return null!==IZ&&0!==IZ.byteLength||(IZ=new Uint32Array(SZ.memory.buffer)),IZ}let KZ=null;function vZ(){return null!==KZ&&0!==KZ.byteLength||(KZ=new Uint8Array(SZ.memory.buffer)),KZ}let uZ=new Array(1024).fill(void 0);uZ.push(void 0,null,!0,!1);let qZ=uZ.length;function zZ(ZZ,fZ){const QZ=fZ(4*ZZ.length,4)>>>0;return CZ().set(ZZ,QZ/4),LZ=ZZ.length,QZ}function hZ(ZZ,fZ,QZ){if(void 0===QZ){const QZ=bZ.encode(ZZ),aZ=fZ(QZ.length,1)>>>0;return vZ().subarray(aZ,aZ+QZ.length).set(QZ),LZ=QZ.length,aZ}let aZ=ZZ.length,sZ=fZ(aZ,1)>>>0;const GZ=vZ();let pZ=0;for(;pZ<aZ;pZ++){const fZ=ZZ.charCodeAt(pZ);if(fZ>127)break;GZ[sZ+pZ]=fZ}if(pZ!==aZ){0!==pZ&&(ZZ=ZZ.slice(pZ)),sZ=QZ(sZ,aZ,aZ=pZ+3*ZZ.length,1)>>>0;const fZ=vZ().subarray(sZ+pZ,sZ+aZ);pZ+=bZ.encodeInto(ZZ,fZ).written,sZ=QZ(sZ,aZ,pZ,1)>>>0}return LZ=pZ,sZ}function oZ(ZZ){const fZ=function(ZZ){return uZ[ZZ]}(ZZ);return function(ZZ){ZZ<1028||(uZ[ZZ]=qZ,qZ=ZZ)}(ZZ),fZ}let nZ=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0});nZ.decode();const JZ=2146435072;let cZ=0;const bZ=new TextEncoder;"encodeInto"in bZ||(bZ.encodeInto=function(ZZ,fZ){const QZ=bZ.encode(ZZ);return fZ.set(QZ),{read:ZZ.length,written:QZ.length}});let AZ,WZ,SZ,LZ=0;function eZ(ZZ,fZ){return WZ=ZZ,SZ=ZZ.exports,AZ=fZ,rZ=null,IZ=null,KZ=null,SZ.LE5r(),SZ}function MZ(ZZ){if(void 0!==SZ)return SZ;void 0!==ZZ&&(Object.getPrototypeOf(ZZ)===Object.prototype?({module:ZZ}=ZZ):console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));const fZ=GZ();ZZ instanceof WebAssembly.Module||(ZZ=new WebAssembly.Module(ZZ));return eZ(new WebAssembly.Instance(ZZ,fZ),ZZ)}async function XZ(ZZ){if(void 0!==SZ)return SZ;void 0!==ZZ&&(Object.getPrototypeOf(ZZ)===Object.prototype?({module_or_path:ZZ}=ZZ):console.warn("using deprecated parameters for the initialization function; pass a single object instead"));const fZ=GZ();("string"===typeof ZZ||"function"===typeof Request&&ZZ instanceof Request||"function"===typeof URL&&ZZ instanceof URL)&&(ZZ=fetch(ZZ));const{instance:QZ,module:aZ}=await async function(ZZ,fZ){if("function"===typeof Response&&ZZ instanceof Response){if(!ZZ.ok)throw new Error(`failed to fetch Wasm: ${ZZ.status} ${ZZ.statusText} fetching \'${ZZ.url}\'`);if("function"===typeof WebAssembly.instantiateStreaming)try{return await WebAssembly.instantiateStreaming(ZZ,fZ)}catch(QZ){if(!function(ZZ){switch(ZZ){case"basic":case"cors":case"default":return!0}return!1}(ZZ.type)||"application/wasm"===ZZ.headers.get("Content-Type"))throw QZ;console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\\n",QZ)}const aZ=await ZZ.arrayBuffer();return await WebAssembly.instantiate(aZ,fZ)}{const QZ=await WebAssembly.instantiate(ZZ,fZ);return QZ instanceof WebAssembly.Instance?{instance:QZ,module:ZZ}:QZ}}(await ZZ,fZ);return eZ(QZ,aZ)}let dZ=null,EZ=null;function tZ(ZZ){if(null!==EZ)throw EZ;if(null===dZ)try{const{memory:QZ}=MZ({module:ZZ});dZ={wasm:fZ,memory:QZ}}catch(QZ){throw EZ=function(ZZ,fZ){return new Error(`${ZZ}: ${fZ instanceof Error?`${fZ.name}: ${fZ.message}`:String(fZ)}`,{cause:fZ})}("instantiate",QZ),EZ}return dZ}function iZ(ZZ){return ZZ instanceof Error?ZZ.message:String(ZZ)}const HZ=0,PZ=1,UZ=2,kZ=3,VZ=4;Error;function DZ(ZZ){return`the texture module didn\'t load (${iZ(ZZ)})`}function YZ(ZZ){return""===ZZ?[]:ZZ.split("\\0")}const OZ=self;let FZ=null,TZ=null,RZ=HZ,mZ=0;function lZ(ZZ){const fZ=performance.now();var QZ,aZ;(ZZ!==RZ||fZ-mZ>=1e3)&&(RZ=ZZ,mZ=fZ,OZ.postMessage({type:"progress",stage:ZZ,wasmBytes:null!==(QZ=null===(aZ=TZ)||void 0===aZ?void 0:aZ.buffer.byteLength)&&void 0!==QZ?QZ:0}))}const{FileReaderSync:xZ}=self;function wZ(ZZ){return(new xZ).readAsDataURL(new Blob([ZZ],{type:"image/png"}))}function jZ(ZZ,fZ){OZ.postMessage({type:"sheet",sheet:ZZ,pixels:fZ},[fZ.buffer])}function BZ(ZZ){let fZ;lZ(PZ);try{fZ=tZ(ZZ.module)}catch(pZ){return void OZ.postMessage({type:"failed",reason:DZ(pZ),moduleLoad:!0})}TZ=fZ.memory,lZ(UZ);const{assets:QZ,layerCap:aZ,warnings:sZ,generator:GZ}=function(ZZ,fZ,QZ,aZ,sZ,GZ,pZ){var yZ;const{wasm:rZ,memory:NZ}=ZZ,{strings:gZ,blocks:IZ,numbers:CZ,index:KZ,armour:vZ}=fZ,uZ=new rZ.If(gZ,IZ,CZ,KZ,vZ,QZ),qZ=aZ.sources.map((ZZ=>(null===GZ||void 0===GZ||GZ(UZ),uZ.HQ(ZZ)))),zZ=new Uint32Array(2*aZ.sourceOfName.length);for(const[LZ,eZ]of aZ.sourceOfName.entries())zZ[2*LZ]=LZ,zZ[2*LZ+1]=qZ[eZ];uZ.dC(aZ.names,zZ),null===GZ||void 0===GZ||GZ(kZ),uZ.WC(sZ,null!==(yZ=null===pZ||void 0===pZ?void 0:pZ.layers)&&void 0!==yZ?yZ:0),null===GZ||void 0===GZ||GZ(VZ);const hZ={};for(const[LZ,eZ]of YZ(uZ.XC()).entries())null===GZ||void 0===GZ||GZ(VZ),hZ[eZ]=uZ.SC(LZ);const oZ={},nZ=uZ.PQ(),JZ=new Map;for(const[LZ,eZ]of YZ(uZ.Za()).entries()){const ZZ=nZ[LZ];JZ.has(ZZ)||(null===GZ||void 0===GZ||GZ(VZ),JZ.set(ZZ,uZ.SC(ZZ))),oZ[eZ]=JZ.get(ZZ)}uZ.wg();const cZ=Array.from(uZ.op()),bZ=[],AZ=[],WZ=(ZZ,fZ)=>new Uint8ClampedArray(NZ.buffer,ZZ,fZ).slice();if(pZ){for(let ZZ=0;ZZ<cZ.length;ZZ++)null===GZ||void 0===GZ||GZ(VZ),uZ.eg(ZZ),uZ.Or(),bZ.push(pZ.dataUrl(new Uint8Array(NZ.buffer,uZ.bC(),uZ.tC()))),pZ.onSheet(ZZ,WZ(uZ.sy(),uZ.EC()));uZ.cC()}const SZ=uZ.AC();for(let LZ=SZ;LZ<SZ+uZ.us();LZ++)null===GZ||void 0===GZ||GZ(VZ),bZ.push(uZ.SC(LZ)),AZ.push(WZ(uZ.eC(LZ),uZ.LC(LZ)));return{assets:{rotatedBlockTextures:hZ,animatedBlockTextures:oZ,blockAtlasArr:bZ,blockAtlasPixels:AZ,armourAtlas:uZ.SC(uZ.fs()),imagesPerAtlas:cZ,blockAtlasWidth:uZ.BG()},layerCap:uZ.MC()?sZ:0,warnings:uZ.warnings(),generator:uZ}}(fZ,ZZ.inputs,ZZ.isDefaultPack,{sources:ZZ.sources,names:ZZ.names,sourceOfName:ZZ.sourceOfName},ZZ.maxLayerWidth,lZ,ZZ.sheetLayers>0?{layers:ZZ.sheetLayers,onSheet:jZ,dataUrl:wZ}:void 0);FZ=GZ,OZ.postMessage({type:"required",assets:QZ,layerCap:aZ,warnings:sZ},QZ.blockAtlasPixels.map((ZZ=>ZZ.buffer)))}self.onmessageerror=()=>{OZ.postMessage({type:"failed",reason:"the request couldn\'t be deserialised"})},self.onmessage=ZZ=>{let{data:fZ}=ZZ;try{"required"===fZ.type?BZ(fZ):function(){if(!FZ)throw new Error("No required assets to follow");const{colours:ZZ,warnings:fZ}=function(ZZ){return ZZ.GC(),{colours:{blocks:ZZ.ns(),counts:ZZ.As(),values:ZZ.EG()},warnings:ZZ.warnings()}}(FZ);OZ.postMessage({type:"optional",...ZZ,warnings:fZ},[ZZ.counts.buffer,ZZ.values.buffer])}()}catch(QZ){const ZZ=iZ(QZ),fZ=QZ instanceof WebAssembly.RuntimeError?`wasm trapped (${ZZ})`:ZZ;OZ.postMessage({type:"failed",reason:fZ,stack:QZ instanceof Error?QZ.stack:void 0})}}})();', "Worker", void 0, QZ.p + "generation.worker.391a3fae.worker.js")
    }
    var rZ = QZ(3420),
      NZ = QZ(42060),
      gZ = QZ(10848);
    let IZ = null;

    function CZ() {
      return IZ ??= (async () => (0, NZ.d)((() => (0, rZ.u)(new URL(new URL(new QZ.U(QZ(42068)).href, globalThis.location?.href).href), (0, gZ.e)("bloxd_wasm_textures", "optional")))))().catch((ZZ => {
        throw function(ZZ, fZ) {
          return new Error(`${ZZ}: ${fZ instanceof Error?`${fZ.name}: ${fZ.message}`:String(fZ)}`, {
            cause: fZ
          })
        }((0, rZ.w)(ZZ), ZZ)
      })), IZ
    }
    var KZ = QZ(3416),
      vZ = (QZ(42041), QZ(6664), QZ(6658));
    QZ(2379), QZ(42048), QZ(42053);
    QZ(1003);

    function uZ() {
      return "undefined" === typeof WebAssembly
    }
    var qZ = QZ(6675),
      zZ = QZ(6670),
      hZ = QZ(6643);

    function oZ(ZZ) {
      return "" === ZZ ? [] : ZZ.split("\0")
    }

    function nZ(ZZ) {
      if ("" !== ZZ)
        for (const fZ of ZZ.split("\n")) console.error(fZ)
    }

    function JZ(ZZ, fZ) {
      return async function(ZZ, fZ) {
        const QZ = Object.keys(ZZ),
          aZ = [],
          sZ = new Map,
          GZ = new Uint32Array(QZ.length);
        for (const [pZ, yZ] of QZ.entries()) {
          const {
            url: fZ
          } = ZZ[yZ];
          sZ.has(fZ) || (sZ.set(fZ, aZ.length), aZ.push(fZ)), GZ[pZ] = sZ.get(fZ)
        }
        return {
          sources: await fZ(aZ),
          names: QZ.join("\0"),
          sourceOfName: GZ
        }
      }(ZZ, (async ZZ => {
        const QZ = await async function(ZZ, fZ) {
          const QZ = new AbortController,
            aZ = () => {
              QZ.abort()
            };
          fZ.addEventListener("abort", aZ);
          try {
            const fZ = await Promise.all(ZZ.map((async ZZ => {
              try {
                const fZ = await fetch(ZZ, {
                  signal: QZ.signal
                });
                if (!fZ.ok) throw new Error(`HTTP ${fZ.status}`);
                return [ZZ, await fZ.blob()]
              } catch (fZ) {
                throw QZ.abort(), new qZ.k(qZ.g.Fetch, `fetching ${ZZ} failed: ${(0,zZ.i)(fZ)}`)
              }
            })));
            return new Map(fZ)
          } finally {
            fZ.removeEventListener("abort", aZ)
          }
        }(ZZ.filter((ZZ => !ZZ.startsWith("data:"))), fZ);
        return Promise.all(ZZ.map((ZZ => {
          var fZ;
          return (0, hZ.h)(null !== (fZ = QZ.get(ZZ)) && void 0 !== fZ ? fZ : ZZ)
        })))
      }))
    }

    function cZ(ZZ, fZ) {
      const QZ = qZ.k.from(ZZ, fZ ? qZ.g.Optional : qZ.g.Error);
      return QZ.code !== qZ.g.Fetch && QZ.code !== qZ.g.Error && (0, vZ.g)(QZ.message), QZ
    }

    function bZ(ZZ) {
      return ZZ.message ? new Error(`the texture worker failed: ${ZZ.message}`) : new qZ.k(qZ.g.Load, "the texture worker failed to start")
    }
    class AZ {
      constructor(ZZ) {
        this.worker = ZZ, this.failure = void 0, this.abandonStep = null, ZZ.addEventListener("error", (ZZ => {
          ZZ.preventDefault(), this.failure ??= bZ(ZZ)
        }))
      }
      static async generateRequired(ZZ, fZ, QZ, GZ) {
        let pZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : qZ.c,
          rZ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        const NZ = function() {
          if (uZ()) return "this browser has no WebAssembly";
          const ZZ = (0, KZ.n)();
          return "compile" === ZZ || "instantiate" === ZZ ? `the core wasm didn't load here (${(0,KZ.f)()})` : null
        }();
        if (null !== NZ) throw cZ(new qZ.k(qZ.g.Load, NZ), !1);
        let gZ;
        const IZ = new AbortController;
        try {
          gZ = new AZ(function() {
            try {
              return new yZ
            } catch (ZZ) {
              throw new qZ.k(qZ.g.Load, `the texture worker failed to start: ${(0,zZ.i)(ZZ)}`)
            }
          }());
          const NZ = CZ().catch((ZZ => {
              throw new qZ.k(qZ.g.Load, function(ZZ) {
                return `the texture module didn't load (${(0,zZ.i)(ZZ)})`
              }(ZZ))
            })),
            KZ = (async () => {
              const GZ = function(ZZ, fZ, QZ) {
                const aZ = [],
                  sZ = new Map,
                  GZ = ZZ => {
                    let fZ = sZ.get(ZZ);
                    return void 0 === fZ && (fZ = aZ.length, aZ.push(ZZ), sZ.set(ZZ, fZ)), fZ
                  },
                  pZ = [],
                  yZ = [],
                  rZ = new Map,
                  NZ = (ZZ, fZ) => {
                    const QZ = "object" === typeof ZZ && null !== ZZ && "animTextures" in ZZ ? ZZ.animTextures : void 0;
                    if (!Array.isArray(QZ) || !QZ.every((ZZ => "string" === typeof ZZ))) throw new Error(`Block ${fZ} has textureInfo the encoding doesn't cover`);
                    pZ.push(QZ.length, ...QZ.map(GZ))
                  };
                let gZ = 0;
                for (const KZ in ZZ) {
                  const fZ = ZZ[KZ];
                  pZ.push(GZ(KZ));
                  const QZ = (fZ.transTex ? 1 : 0) | (fZ.iC ? 2 : 0) | (fZ.particlesIgnoreBlack ? 4 : 0),
                    aZ = "string" === typeof fZ.itemTexture ? GZ(fZ.itemTexture) : 4294967295,
                    sZ = `${QZ},${aZ}`,
                    IZ = fZ.textureInfo,
                    CZ = rZ.get(IZ);
                  if ((null === CZ || void 0 === CZ ? void 0 : CZ.fields) !== sZ)
                    if (rZ.set(IZ, {
                        entry: gZ++,
                        fields: sZ
                      }), pZ.push(1, QZ, aZ), "string" === typeof IZ) pZ.push(1, GZ(IZ));
                    else if (Array.isArray(IZ)) {
                    pZ.push(3, IZ.length);
                    for (const ZZ of IZ) "string" === typeof ZZ ? pZ.push(0, GZ(ZZ)) : "number" === typeof ZZ ? (pZ.push(2, yZ.length), yZ.push(ZZ)) : (pZ.push(1), NZ(ZZ, KZ))
                  } else IZ ? (pZ.push(2), NZ(IZ, KZ)) : pZ.push(0);
                  else pZ.push(0, CZ.entry), gZ++
                }
                const IZ = [];
                for (const KZ in fZ) IZ.push(GZ(KZ), fZ[KZ]);
                const CZ = new Uint32Array(QZ.map(GZ));
                return {
                  strings: aZ.join("\0"),
                  blocks: new Uint32Array(pZ),
                  numbers: new Float64Array(yZ),
                  index: new Uint32Array(IZ),
                  armour: CZ
                }
              }(ZZ, fZ, aZ.d.map(sZ.d));
              return {
                inputs: GZ,
                sources: await JZ(QZ, IZ.signal)
              }
            })(),
            [vZ, {
              inputs: uZ,
              sources: hZ
            }] = await Promise.all([NZ, KZ]),
            oZ = [uZ.blocks.buffer, uZ.numbers.buffer, uZ.index.buffer, uZ.armour.buffer, hZ.sourceOfName.buffer];
          for (const ZZ of hZ.sources) oZ.push(ZZ.buffer);
          const cZ = [],
            {
              assets: bZ,
              layerCap: WZ,
              warnings: SZ
            } = await gZ.request({
              type: "required",
              module: vZ,
              inputs: uZ,
              isDefaultPack: GZ,
              maxLayerWidth: pZ,
              sheetLayers: rZ,
              ...hZ
            }, oZ, ((ZZ, fZ) => {
              cZ[ZZ] = fZ
            }));
          return rZ > 0 && (bZ.blockAtlasPixels = function(ZZ, fZ) {
            const QZ = [];
            for (let aZ = 0; aZ < fZ; aZ++) {
              const sZ = ZZ[aZ];
              if (void 0 === sZ) throw new Error(`the texture worker's sheet ${aZ} of ${fZ} didn't arrive`);
              QZ.push(sZ)
            }
            return QZ
          }(cZ, bZ.imagesPerAtlas.length)), nZ(SZ), {
            assets: bZ,
            layerCap: WZ,
            worker: gZ
          }
        } catch (hZ) {
          var vZ;
          throw IZ.abort(), null === (vZ = gZ) || void 0 === vZ || vZ.terminate(), cZ(hZ, !1)
        }
      }
      async generateOptional() {
        let ZZ;
        try {
          ZZ = await this.request({
            type: "optional"
          }, [])
        } catch (fZ) {
          throw cZ(fZ, !0)
        } finally {
          this.terminate()
        }
        return nZ(ZZ.warnings),
          function(ZZ) {
            let {
              blocks: fZ,
              counts: QZ,
              values: aZ
            } = ZZ;
            const sZ = {};
            let GZ = 0;
            for (const [pZ, yZ] of oZ(fZ).entries()) {
              const ZZ = [];
              for (let fZ = 0; fZ < QZ[pZ]; fZ++, GZ += 3) ZZ.push([aZ[GZ], aZ[GZ + 1], aZ[GZ + 2]]);
              sZ[yZ] = ZZ
            }
            return sZ
          }(ZZ)
      }
      terminate() {
        var ZZ;
        this.worker.terminate(), null === (ZZ = this.abandonStep) || void 0 === ZZ || ZZ.call(this)
      }
      request(ZZ, fZ, QZ) {
        return new Promise(((aZ, sZ) => {
          if (void 0 !== this.failure) return void sZ(this.failure);
          let GZ = qZ.o.None,
            pZ = 0,
            yZ = null;
          const rZ = () => {
            var ZZ;
            null === (ZZ = yZ) || void 0 === ZZ || ZZ.stop(), this.abandonStep = null, this.worker.onmessage = null, this.worker.onerror = null, this.worker.onmessageerror = null
          };
          this.abandonStep = () => {
            rZ(), sZ(new Error("the texture worker was terminated"))
          }, this.worker.onmessage = fZ => {
            let {
              data: NZ
            } = fZ;
            var gZ;
            if ("progress" === NZ.type) return GZ = NZ.stage, pZ = NZ.wasmBytes, void(null === (gZ = yZ) || void 0 === gZ || gZ.restart(GZ === qZ.o.Generating ? qZ.e : qZ.f));
            "sheet" === NZ.type && QZ ? QZ(NZ.sheet, NZ.pixels) : (rZ(), "failed" === NZ.type ? sZ(NZ.moduleLoad ? new qZ.k(qZ.g.Load, NZ.reason) : function(ZZ, fZ) {
              let {
                reason: QZ,
                stack: aZ
              } = ZZ;
              const sZ = new Error(WZ(QZ, fZ));
              void 0 !== aZ && (sZ.stack = aZ);
              return sZ
            }(NZ, pZ)) : NZ.type !== ZZ.type ? sZ(new Error(`the texture worker answered ${NZ.type} to ${ZZ.type}`)) : aZ(NZ))
          }, this.worker.onerror = ZZ => {
            rZ(), sZ(bZ(ZZ))
          }, this.worker.onmessageerror = () => {
            rZ(), sZ(new Error("the texture worker's answer couldn't be read"))
          };
          try {
            this.worker.postMessage(ZZ, fZ), yZ = (0, qZ.r)((() => {
              rZ();
              const fZ = new qZ.k("required" === ZZ.type ? `${qZ.g.Stalled}${GZ}` : qZ.g.Optional, WZ("the texture worker stopped responding", pZ));
              sZ(fZ)
            }))
          } catch (NZ) {
            rZ(), sZ(NZ)
          }
        }))
      }
    }

    function WZ(ZZ, fZ) {
      return fZ > 0 ? `${ZZ}, its module's memory ${Math.round(fZ/2**20)} MiB` : ZZ
    }
  },
  42048: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => aZ,
      f: () => sZ,
      h: () => GZ
    });
    const aZ = 1024,
      sZ = 1024 * aZ;

    function GZ(ZZ) {
      return (ZZ / sZ).toFixed(1)
    }
  },
  42053: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => yZ,
      e: () => GZ,
      g: () => NZ
    });
    var aZ = QZ(9);
    const sZ = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function GZ(ZZ) {
      if (ZZ instanceof WebAssembly.RuntimeError) return !0;
      const fZ = ZZ instanceof Error ? ZZ.stack : void 0;
      return "string" === typeof fZ && sZ.test(fZ)
    }
    const pZ = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function yZ(ZZ) {
      var fZ;
      let QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(ZZ instanceof Error) || !pZ.test(ZZ.message)) return {};
      if (!("detached" in QZ)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, aZ.Q)(null === (fZ = (0, aZ.H)(QZ, "detached")) || void 0 === fZ ? void 0 : fZ.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const rZ = 500;

    function NZ(ZZ) {
      let fZ = "[object Object]";
      try {
        fZ = String(ZZ)
      } catch {}
      if ("[object Object]" !== fZ) return fZ;
      try {
        var QZ, aZ;
        return null !== (QZ = null === (aZ = JSON.stringify(ZZ)) || void 0 === aZ ? void 0 : aZ.slice(0, rZ)) && void 0 !== QZ ? QZ : fZ
      } catch {
        return fZ
      }
    }
  },
  42033: ZZ => {
    ZZ.exports = function(ZZ, fZ, QZ, aZ) {
      var sZ = self || window;
      try {
        try {
          var GZ;
          try {
            GZ = new sZ.Blob([ZZ])
          } catch (NZ) {
            (GZ = new(sZ.BlobBuilder || sZ.WebKitBlobBuilder || sZ.MozBlobBuilder || sZ.MSBlobBuilder)).append(ZZ), GZ = GZ.getBlob()
          }
          var pZ = sZ.URL || sZ.webkitURL,
            yZ = pZ.createObjectURL(GZ),
            rZ = new sZ[fZ](yZ, QZ);
          return pZ.revokeObjectURL(yZ), rZ
        } catch (NZ) {
          return new sZ[fZ]("data:application/javascript,".concat(encodeURIComponent(ZZ)), QZ)
        }
      } catch (NZ) {
        if (!aZ) throw Error("Inline worker is not supported");
        return new sZ[fZ](aZ, QZ)
      }
    }
  },
  42068: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/bloxd_wasm_textures_bg.1aff270cd19257971095.wasm"
  },
  42060: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => rZ,
      h: () => NZ,
      i: () => gZ,
      l: () => GZ
    });
    var aZ = QZ(3432);
    let sZ = null;

    function GZ() {
      if (null === sZ) {
        const ZZ = (0, aZ.i)((ZZ => {
          ZZ()
        }));
        sZ = {
          core: ZZ,
          optional: ZZ
        }
      }
    }

    function pZ(ZZ) {
      return (0, aZ.i)((fZ => {
        const QZ = () => {
          fZ()
        };
        (0, aZ.q)(ZZ, QZ, QZ)
      }))
    }

    function yZ(ZZ, fZ) {
      return (0, aZ.i)(((QZ, sZ) => {
        const GZ = () => {
          let ZZ;
          try {
            ZZ = fZ()
          } catch (GZ) {
            return void sZ(GZ)
          }(0, aZ.q)(ZZ, QZ, sZ)
        };
        (0, aZ.q)(ZZ, GZ, GZ)
      }))
    }

    function rZ(ZZ) {
      if (null === sZ) return ZZ();
      const fZ = yZ(sZ.core, ZZ);
      return sZ.core = pZ(fZ), fZ
    }

    function NZ(ZZ) {
      if (null === sZ) return ZZ();
      const fZ = sZ.optional,
        QZ = yZ((0, aZ.i)((ZZ => {
          const QZ = () => {
              ZZ()
            },
            GZ = () => {
              (0, aZ.q)((0, aZ.i)((ZZ => {
                const fZ = () => {
                  const QZ = sZ?.core;
                  if (void 0 === QZ) return void ZZ();
                  const GZ = () => {
                    sZ?.core === QZ ? ZZ() : fZ()
                  };
                  (0, aZ.q)(QZ, GZ, GZ)
                };
                fZ()
              })), QZ, QZ)
            };
          (0, aZ.q)(fZ, GZ, GZ)
        })), ZZ);
      return sZ.optional = pZ(QZ), QZ
    }

    function gZ() {
      return null !== sZ
    }
  },
  10848: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => pZ
    });
    var aZ = QZ(3420);
    const sZ = {
      bloxd_wasm: () => "caa608396c8713548fbee8c29eca1e89d158f93c91387b98316a0e3bd5e622f7",
      bloxd_wasm_client: () => "227b6033f90ad701e7716d760b9899e39e169ea43d59169be86b702d5f6f6fa1",
      bloxd_wasm_workers: () => "13d1b5bd74498a4f4658b13f1b15cd24229c4c121a65725b967801f2c222a35f",
      bloxd_wasm_models: () => "f7bdd875d7da1ffc88bffad5ab9bf1739a92fa2f4c41b4eccce212df5421fa3f",
      bloxd_wasm_webgpu: () => "4b5bef39f1af9abd9e4474b48e532ae9079dd9eb1229f2d00c7c9f5a8af35e93",
      bloxd_wasm_webgl: () => "7cf8853d09e725cf5cdca0347af4ea7f9acd42044f665d3ed7ba89e2d266279d",
      bloxd_wasm_webgl1: () => "f4adeeb98fa60142263662f49db9e949d5ecf80c7391d0668c03d87c773bf35a",
      bloxd_wasm_replay: () => "de6678c325b6ad1335c5fd78d00fa910ddca668b800c09525a00cb58c1ed141a",
      bloxd_wasm_recorder: () => "fe24e1d9a8376a4aceb2be117f2a693e4097d1c8244ec248d1a59bc71014051a",
      bloxd_wasm_anim: () => "6496e2359def597aa67f0598f7cff6c46d4d24974702936dac36bfab25870b34",
      bloxd_wasm_textures: () => "be9c33776a389a8ba8ce19aa39e46af820ace291db1215d79d6fee9a8669fd61",
      bloxd_wasm_shader_pack: () => "1e290de9bd3b6b98b58140f12feb69bcbbe4db3d3b3ab968e9f56555e5c54009"
    };
    var GZ = QZ(8099);

    function pZ(ZZ, fZ) {
      const QZ = Object.prototype.hasOwnProperty.call(sZ, ZZ) ? sZ[ZZ]() : void 0;
      if (void 0 !== QZ) return {
        sha256: QZ,
        onMismatch: () => {
          (0, GZ.p)(ZZ, fZ)
        },
        onReloaded: () => {
          (0, GZ.p)(ZZ, "reload")
        }
      };
      throw new aZ.h(`${ZZ} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);