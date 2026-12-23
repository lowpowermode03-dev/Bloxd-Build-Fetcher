export const id = 200;
export const ids = [200, 300];
export const modules = {
  41451: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      CAPPED_COUNTS_VISIT_CAP: () => lV,
      reportCappedWasmFailure: () => yV,
      reportUncappedWasmFailure: () => KV,
      reportWasmCrash: () => iV,
      reportWasmFailure: () => fV
    });
    var kV = FV(2461);

    function iV(VV) {
      (0, kV.reportClientError)("wasm_load", VV.message, VV.code)
    }
    const lV = kV.MAX_ERRORS_PER_VISIT - 4;

    function fV(VV, GV, FV, iV) {
      (0, kV.reportClientError)(VV, GV, FV, !1, kV.MAX_ERRORS_PER_VISIT, {
        context: iV
      })
    }

    function KV(VV, GV, FV, iV) {
      (0, kV.reportClientError)(VV, GV, FV, !1, 1 / 0, {
        context: iV
      })
    }

    function yV(VV, GV, FV, iV) {
      (0, kV.reportClientError)(VV, GV, FV, !1, lV, {
        context: iV
      })
    }
  },
  41447: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      WasmTextureWorker: () => AV
    });
    var kV = FV(460),
      iV = FV(6188),
      lV = FV(41449),
      fV = FV.n(lV);

    function KV() {
      return fV()('(()=>{var VV={d:(GV,FV)=>{for(var kV in FV)VV.o(FV,kV)&&!VV.o(GV,kV)&&Object.defineProperty(GV,kV,{enumerable:!0,get:FV[kV]})},o:(VV,GV)=>Object.prototype.hasOwnProperty.call(VV,GV),r:VV=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(VV,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(VV,"__esModule",{value:!0})}},GV={};VV.r(GV),VV.d(GV,{UV:()=>FV,BG:()=>kV,default:()=>mV,initSync:()=>BV,EG:()=>iV});class FV{__destroy_into_raw(){const VV=this.__wbg_ptr;return this.__wbg_ptr=0,fV.unregister(this),VV}free(){const VV=this.__destroy_into_raw();cV.cP7R(VV,0)}fi(VV){const GV=function(VV,GV){const FV=GV(1*VV.length,1)>>>0;return jV().set(VV,FV/1),pV=VV.length,FV}(VV,cV.UB3s),FV=pV;return cV.meyI(this.__wbg_ptr,GV,FV)>>>0}ll(){const VV=cV.TvpR(this.__wbg_ptr);var GV=KV(VV[0],VV[1]).slice();return cV.SyiR(VV[0],4*VV[1],4),GV}If(){let VV,GV;try{const FV=cV.YQ0H(this.__wbg_ptr);return VV=FV[0],GV=FV[1],dV(FV[0],FV[1])}finally{cV.SyiR(VV,GV,1)}}xf(){return cV.UC9t(this.__wbg_ptr)>>>0}sy(){return cV.hria(this.__wbg_ptr)>>>0}td(){let VV,GV;try{const FV=cV.HxQZ(this.__wbg_ptr);return VV=FV[0],GV=FV[1],dV(FV[0],FV[1])}finally{cV.SyiR(VV,GV,1)}}md(){const VV=cV.jiKR(this.__wbg_ptr);var GV=KV(VV[0],VV[1]).slice();return cV.SyiR(VV[0],4*VV[1],4),GV}bX(){const VV=cV.OIyK(this.__wbg_ptr);var GV,FV,kV=(GV=VV[0],FV=VV[1],GV>>>=0,IV().subarray(GV/8,GV/8+FV)).slice();return cV.SyiR(VV[0],8*VV[1],8),kV}hX(){return cV.E3v8(this.__wbg_ptr)>>>0}FM(VV){const GV=cV.VOeX(this.__wbg_ptr,VV);if(GV[1])throw wV(GV[0])}kM(){cV.W2wh(this.__wbg_ptr)}lM(){cV.Xfth(this.__wbg_ptr)}GM(){const VV=cV.Rrou(this.__wbg_ptr);if(VV[1])throw wV(VV[0])}KM(){return cV.FAQn(this.__wbg_ptr)>>>0}iM(){const VV=cV.ULAK(this.__wbg_ptr);if(VV[1])throw wV(VV[0])}yM(VV,GV){const FV=cV.MUEK(this.__wbg_ptr,VV,GV);if(FV[1])throw wV(FV[0])}IM(VV){let GV,FV;try{const lV=cV.n9m2(this.__wbg_ptr,VV);var kV=lV[0],iV=lV[1];if(lV[3])throw kV=0,iV=0,wV(lV[2]);return GV=kV,FV=iV,dV(kV,iV)}finally{cV.SyiR(GV,FV,1)}}dM(VV){return cV.dARq(this.__wbg_ptr,VV)>>>0}XM(VV){return cV.pLhu(this.__wbg_ptr,VV)>>>0}QX(){const VV=cV.HNsD(this.__wbg_ptr);var GV=KV(VV[0],VV[1]).slice();return cV.SyiR(VV[0],4*VV[1],4),GV}MM(){return 0!==cV.MNxN(this.__wbg_ptr)}constructor(VV,GV,FV,kV,iV,lV){const KV=YV(VV,cV.UB3s,cV.wvln),yV=pV,dV=gV(GV,cV.UB3s),XV=pV,MV=function(VV,GV){const FV=GV(8*VV.length,8)>>>0;return IV().set(VV,FV/8),pV=VV.length,FV}(FV,cV.UB3s),LV=pV,jV=gV(kV,cV.UB3s),RV=pV,eV=gV(iV,cV.UB3s),oV=pV,OV=cV.BiVo(KV,yV,dV,XV,MV,LV,jV,RV,eV,oV,lV);if(OV[2])throw wV(OV[1]);return this.__wbg_ptr=OV[0],fV.register(this,this.__wbg_ptr,this),this}LM(){let VV,GV;try{const FV=cV.NIzd(this.__wbg_ptr);return VV=FV[0],GV=FV[1],dV(FV[0],FV[1])}finally{cV.SyiR(VV,GV,1)}}jM(VV,GV){const FV=YV(VV,cV.UB3s,cV.wvln),kV=pV,iV=gV(GV,cV.UB3s),lV=pV,fV=cV.JMIL(this.__wbg_ptr,FV,kV,iV,lV);if(fV[1])throw wV(fV[0])}RM(){return cV.v912(this.__wbg_ptr)>>>0}eM(){return cV.PHcI(this.__wbg_ptr)>>>0}fM(){return cV.OQA8(this.__wbg_ptr)>>>0}VM(){return cV.begS(this.__wbg_ptr)>>>0}warnings(){let VV,GV;try{const FV=cV.UjRt(this.__wbg_ptr);return VV=FV[0],GV=FV[1],dV(FV[0],FV[1])}finally{cV.SyiR(VV,GV,1)}}}function kV(VV,GV){const FV=YV(VV,cV.UB3s,cV.wvln),kV=pV,iV=cV.Fdm7(FV,kV,GV);if(iV[1])throw wV(iV[0])}function iV(){cV.Oftm()}function lV(){return{__proto__:null,GoIi:{__proto__:null,ibkx:function(VV,GV){return function(VV){eV===RV.length&&RV.push(RV.length+1);const GV=eV;return eV=RV[GV],RV[GV]=VV,GV}(Error(dV(VV,GV)))},cTMO:function(VV,GV){throw new Error(dV(VV,GV))},cClH:function(VV,GV){console.error(dV(VV,GV))}}}}Symbol.dispose&&(FV.prototype[Symbol.dispose]=FV.prototype.free);const fV="undefined"===typeof FinalizationRegistry?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((VV=>cV.cP7R(VV,1)));function KV(VV,GV){return VV>>>=0,MV().subarray(VV/4,VV/4+GV)}let yV=null;function IV(){return null!==yV&&0!==yV.byteLength||(yV=new Float64Array(cV.memory.buffer)),yV}function dV(VV,GV){return function(VV,GV){tV+=GV,tV>=OV&&(oV=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0}),oV.decode(),tV=GV);return oV.decode(jV().subarray(VV,VV+GV))}(VV>>>0,GV)}let XV=null;function MV(){return null!==XV&&0!==XV.byteLength||(XV=new Uint32Array(cV.memory.buffer)),XV}let LV=null;function jV(){return null!==LV&&0!==LV.byteLength||(LV=new Uint8Array(cV.memory.buffer)),LV}let RV=new Array(1024).fill(void 0);RV.push(void 0,null,!0,!1);let eV=RV.length;function gV(VV,GV){const FV=GV(4*VV.length,4)>>>0;return MV().set(VV,FV/4),pV=VV.length,FV}function YV(VV,GV,FV){if(void 0===FV){const FV=qV.encode(VV),kV=GV(FV.length,1)>>>0;return jV().subarray(kV,kV+FV.length).set(FV),pV=FV.length,kV}let kV=VV.length,iV=GV(kV,1)>>>0;const lV=jV();let fV=0;for(;fV<kV;fV++){const GV=VV.charCodeAt(fV);if(GV>127)break;lV[iV+fV]=GV}if(fV!==kV){0!==fV&&(VV=VV.slice(fV)),iV=FV(iV,kV,kV=fV+3*VV.length,1)>>>0;const GV=jV().subarray(iV+fV,iV+kV);fV+=qV.encodeInto(VV,GV).written,iV=FV(iV,kV,fV,1)>>>0}return pV=fV,iV}function wV(VV){const GV=function(VV){return RV[VV]}(VV);return function(VV){VV<1028||(RV[VV]=eV,eV=VV)}(VV),GV}let oV=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0});oV.decode();const OV=2146435072;let tV=0;const qV=new TextEncoder;"encodeInto"in qV||(qV.encodeInto=function(VV,GV){const FV=qV.encode(VV);return GV.set(FV),{read:VV.length,written:FV.length}});let AV,TV,cV,pV=0;function aV(VV,GV){return TV=VV,cV=VV.exports,AV=GV,yV=null,XV=null,LV=null,cV.w3KM(),cV}function BV(VV){if(void 0!==cV)return cV;void 0!==VV&&(Object.getPrototypeOf(VV)===Object.prototype?({module:VV}=VV):console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));const GV=lV();VV instanceof WebAssembly.Module||(VV=new WebAssembly.Module(VV));return aV(new WebAssembly.Instance(VV,GV),VV)}async function mV(VV){if(void 0!==cV)return cV;void 0!==VV&&(Object.getPrototypeOf(VV)===Object.prototype?({module_or_path:VV}=VV):console.warn("using deprecated parameters for the initialization function; pass a single object instead"));const GV=lV();("string"===typeof VV||"function"===typeof Request&&VV instanceof Request||"function"===typeof URL&&VV instanceof URL)&&(VV=fetch(VV));const{instance:FV,module:kV}=await async function(VV,GV){if("function"===typeof Response&&VV instanceof Response){if(!VV.ok)throw new Error(`failed to fetch Wasm: ${VV.status} ${VV.statusText} fetching \'${VV.url}\'`);if("function"===typeof WebAssembly.instantiateStreaming)try{return await WebAssembly.instantiateStreaming(VV,GV)}catch(FV){if(!function(VV){switch(VV){case"basic":case"cors":case"default":return!0}return!1}(VV.type)||"application/wasm"===VV.headers.get("Content-Type"))throw FV;console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\\n",FV)}const kV=await VV.arrayBuffer();return await WebAssembly.instantiate(kV,GV)}{const FV=await WebAssembly.instantiate(VV,GV);return FV instanceof WebAssembly.Instance?{instance:FV,module:VV}:FV}}(await VV,GV);return aV(FV,kV)}let DV=null,CV=null;function UV(VV){if(null!==CV)throw CV;if(null===DV)try{const{memory:FV}=BV({module:VV});DV={wasm:GV,memory:FV}}catch(FV){throw CV=function(VV,GV){return new Error(`${VV}: ${GV instanceof Error?`${GV.name}: ${GV.message}`:String(GV)}`,{cause:GV})}("instantiate",FV),CV}return DV}function JV(VV){return VV instanceof Error?VV.message:String(VV)}const EV=0,uV=1,rV=2,ZV=3,WV=4;Error;function vV(VV){return`the texture module didn\'t load (${JV(VV)})`}function SV(VV){return""===VV?[]:VV.split("\\0")}const PV=self;let HV=null,nV=null,xV=EV,sV=0;function NV(VV){const GV=performance.now();var FV,kV;(VV!==xV||GV-sV>=1e3)&&(xV=VV,sV=GV,PV.postMessage({type:"progress",stage:VV,wasmBytes:null!==(FV=null===(kV=nV)||void 0===kV?void 0:kV.buffer.byteLength)&&void 0!==FV?FV:0}))}const{FileReaderSync:zV}=self;function bV(VV){return(new zV).readAsDataURL(new Blob([VV],{type:"image/png"}))}function hV(VV,GV){PV.postMessage({type:"sheet",sheet:VV,pixels:GV},[GV.buffer])}function QV(VV){let GV;NV(uV);try{GV=UV(VV.module)}catch(fV){return void PV.postMessage({type:"failed",reason:vV(fV),moduleLoad:!0})}nV=GV.memory,NV(rV);const{assets:FV,layerCap:kV,warnings:iV,generator:lV}=function(VV,GV,FV,kV,iV,lV,fV){var KV;const{wasm:yV,memory:IV}=VV,{strings:dV,blocks:XV,numbers:MV,index:LV,armour:jV}=GV,RV=new yV.UV(dV,XV,MV,LV,jV,FV),eV=kV.sources.map((VV=>(null===lV||void 0===lV||lV(rV),RV.fi(VV)))),gV=new Uint32Array(2*kV.sourceOfName.length);for(const[pV,aV]of kV.sourceOfName.entries())gV[2*pV]=pV,gV[2*pV+1]=eV[aV];RV.jM(kV.names,gV),null===lV||void 0===lV||lV(ZV),RV.yM(iV,null!==(KV=null===fV||void 0===fV?void 0:fV.layers)&&void 0!==KV?KV:0),null===lV||void 0===lV||lV(WV);const YV={};for(const[pV,aV]of SV(RV.LM()).entries())null===lV||void 0===lV||lV(WV),YV[aV]=RV.IM(pV);const wV={},oV=RV.ll(),OV=new Map;for(const[pV,aV]of SV(RV.If()).entries()){const VV=oV[pV];OV.has(VV)||(null===lV||void 0===lV||lV(WV),OV.set(VV,RV.IM(VV))),wV[aV]=OV.get(VV)}RV.kM();const tV=Array.from(RV.QX()),qV=[],AV=[],TV=(VV,GV)=>new Uint8ClampedArray(IV.buffer,VV,GV).slice();if(fV){for(let VV=0;VV<tV.length;VV++)null===lV||void 0===lV||lV(WV),RV.FM(VV),RV.GM(),qV.push(fV.dataUrl(new Uint8Array(IV.buffer,RV.fM(),RV.eM()))),fV.onSheet(VV,TV(RV.VM(),RV.RM()));RV.lM()}const cV=RV.KM();for(let pV=cV;pV<cV+RV.sy();pV++)null===lV||void 0===lV||lV(WV),qV.push(RV.IM(pV)),AV.push(TV(RV.XM(pV),RV.dM(pV)));return{assets:{rotatedBlockTextures:YV,animatedBlockTextures:wV,blockAtlasArr:qV,blockAtlasPixels:AV,armourAtlas:RV.IM(RV.xf()),imagesPerAtlas:tV,blockAtlasWidth:RV.hX()},layerCap:RV.MM()?iV:0,warnings:RV.warnings(),generator:RV}}(GV,VV.inputs,VV.isDefaultPack,{sources:VV.sources,names:VV.names,sourceOfName:VV.sourceOfName},VV.maxLayerWidth,NV,VV.sheetLayers>0?{layers:VV.sheetLayers,onSheet:hV,dataUrl:bV}:void 0);HV=lV,PV.postMessage({type:"required",assets:FV,layerCap:kV,warnings:iV},FV.blockAtlasPixels.map((VV=>VV.buffer)))}self.onmessageerror=()=>{PV.postMessage({type:"failed",reason:"the request couldn\'t be deserialised"})},self.onmessage=VV=>{let{data:GV}=VV;try{"required"===GV.type?QV(GV):function(){if(!HV)throw new Error("No required assets to follow");const{colours:VV,warnings:GV}=function(VV){return VV.iM(),{colours:{blocks:VV.td(),counts:VV.md(),values:VV.bX()},warnings:VV.warnings()}}(HV);PV.postMessage({type:"optional",...VV,warnings:GV},[VV.counts.buffer,VV.values.buffer])}()}catch(FV){const VV=JV(FV),GV=FV instanceof WebAssembly.RuntimeError?`wasm trapped (${VV})`:VV;PV.postMessage({type:"failed",reason:GV,stack:FV instanceof Error?FV.stack:void 0})}}})();', "Worker", void 0, FV.p + "generation.worker.13a6dd37.worker.js")
    }
    var yV = FV(3376),
      IV = FV(41465),
      dV = FV(10381);
    let XV = null;

    function MV() {
      return XV ??= (async () => (0, IV.e)((() => (0, yV.I)(new URL(new URL(new FV.U(FV(41471)).href, globalThis.location?.href).href), (0, dV.e)("bloxd_wasm_textures", "optional")))))().catch((VV => {
        throw function(VV, GV) {
          return new Error(`${VV}: ${GV instanceof Error?`${GV.name}: ${GV.message}`:String(GV)}`, {
            cause: GV
          })
        }((0, yV.N)(VV), VV)
      })), XV
    }
    var LV = FV(3374),
      jV = (FV(41451), FV(6262), FV(6255));
    FV(2461), FV(41457), FV(41463);
    FV(1021);

    function RV() {
      return "undefined" === typeof WebAssembly
    }
    var eV = FV(6276),
      gV = FV(6270),
      YV = FV(6238);

    function wV(VV) {
      return "" === VV ? [] : VV.split("\0")
    }

    function oV(VV) {
      if ("" !== VV)
        for (const GV of VV.split("\n")) console.error(GV)
    }

    function OV(VV, GV) {
      return async function(VV, GV) {
        const FV = Object.keys(VV),
          kV = [],
          iV = new Map,
          lV = new Uint32Array(FV.length);
        for (const [fV, KV] of FV.entries()) {
          const {
            url: GV
          } = VV[KV];
          iV.has(GV) || (iV.set(GV, kV.length), kV.push(GV)), lV[fV] = iV.get(GV)
        }
        return {
          sources: await GV(kV),
          names: FV.join("\0"),
          sourceOfName: lV
        }
      }(VV, (async VV => {
        const FV = await async function(VV, GV) {
          const FV = new AbortController,
            kV = () => {
              FV.abort()
            };
          GV.addEventListener("abort", kV);
          try {
            const GV = await Promise.all(VV.map((async VV => {
              try {
                const GV = await fetch(VV, {
                  signal: FV.signal
                });
                if (!GV.ok) throw new Error(`HTTP ${GV.status}`);
                return [VV, await GV.blob()]
              } catch (GV) {
                throw FV.abort(), new eV.k(eV.g.Fetch, `fetching ${VV} failed: ${(0,gV.f)(GV)}`)
              }
            })));
            return new Map(GV)
          } finally {
            GV.removeEventListener("abort", kV)
          }
        }(VV.filter((VV => !VV.startsWith("data:"))), GV);
        return Promise.all(VV.map((VV => {
          var GV;
          return (0, YV.e)(null !== (GV = FV.get(VV)) && void 0 !== GV ? GV : VV)
        })))
      }))
    }

    function tV(VV, GV) {
      const FV = eV.k.from(VV, GV ? eV.g.Optional : eV.g.Error);
      return FV.code !== eV.g.Fetch && FV.code !== eV.g.Error && (0, jV.f)(FV.message), FV
    }

    function qV(VV) {
      return VV.message ? new Error(`the texture worker failed: ${VV.message}`) : new eV.k(eV.g.Load, "the texture worker failed to start")
    }
    class AV {
      constructor(VV) {
        this.worker = VV, this.failure = void 0, this.abandonStep = null, VV.addEventListener("error", (VV => {
          VV.preventDefault(), this.failure ??= qV(VV)
        }))
      }
      static async generateRequired(VV, GV, FV, lV) {
        let fV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : eV.b,
          yV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        const IV = function() {
          if (RV()) return "this browser has no WebAssembly";
          const VV = (0, LV.s)();
          return "compile" === VV || "instantiate" === VV ? `the core wasm didn't load here (${(0,LV.h)()})` : null
        }();
        if (null !== IV) throw tV(new eV.k(eV.g.Load, IV), !1);
        let dV;
        const XV = new AbortController;
        try {
          dV = new AV(function() {
            try {
              return new KV
            } catch (VV) {
              throw new eV.k(eV.g.Load, `the texture worker failed to start: ${(0,gV.f)(VV)}`)
            }
          }());
          const IV = MV().catch((VV => {
              throw new eV.k(eV.g.Load, function(VV) {
                return `the texture module didn't load (${(0,gV.f)(VV)})`
              }(VV))
            })),
            LV = (async () => {
              const lV = function(VV, GV, FV) {
                const kV = [],
                  iV = new Map,
                  lV = VV => {
                    let GV = iV.get(VV);
                    return void 0 === GV && (GV = kV.length, kV.push(VV), iV.set(VV, GV)), GV
                  },
                  fV = [],
                  KV = [],
                  yV = new Map,
                  IV = (VV, GV) => {
                    const FV = "object" === typeof VV && null !== VV && "animTextures" in VV ? VV.animTextures : void 0;
                    if (!Array.isArray(FV) || !FV.every((VV => "string" === typeof VV))) throw new Error(`Block ${GV} has textureInfo the encoding doesn't cover`);
                    fV.push(FV.length, ...FV.map(lV))
                  };
                let dV = 0;
                for (const LV in VV) {
                  const GV = VV[LV];
                  fV.push(lV(LV));
                  const FV = (GV.transTex ? 1 : 0) | (GV.gM ? 2 : 0) | (GV.particlesIgnoreBlack ? 4 : 0),
                    kV = "string" === typeof GV.itemTexture ? lV(GV.itemTexture) : 4294967295,
                    iV = `${FV},${kV}`,
                    XV = GV.textureInfo,
                    MV = yV.get(XV);
                  if ((null === MV || void 0 === MV ? void 0 : MV.fields) !== iV)
                    if (yV.set(XV, {
                        entry: dV++,
                        fields: iV
                      }), fV.push(1, FV, kV), "string" === typeof XV) fV.push(1, lV(XV));
                    else if (Array.isArray(XV)) {
                    fV.push(3, XV.length);
                    for (const VV of XV) "string" === typeof VV ? fV.push(0, lV(VV)) : "number" === typeof VV ? (fV.push(2, KV.length), KV.push(VV)) : (fV.push(1), IV(VV, LV))
                  } else XV ? (fV.push(2), IV(XV, LV)) : fV.push(0);
                  else fV.push(0, MV.entry), dV++
                }
                const XV = [];
                for (const LV in GV) XV.push(lV(LV), GV[LV]);
                const MV = new Uint32Array(FV.map(lV));
                return {
                  strings: kV.join("\0"),
                  blocks: new Uint32Array(fV),
                  numbers: new Float64Array(KV),
                  index: new Uint32Array(XV),
                  armour: MV
                }
              }(VV, GV, kV.f.map(iV.d));
              return {
                inputs: lV,
                sources: await OV(FV, XV.signal)
              }
            })(),
            [jV, {
              inputs: RV,
              sources: YV
            }] = await Promise.all([IV, LV]),
            wV = [RV.blocks.buffer, RV.numbers.buffer, RV.index.buffer, RV.armour.buffer, YV.sourceOfName.buffer];
          for (const VV of YV.sources) wV.push(VV.buffer);
          const tV = [],
            {
              assets: qV,
              layerCap: TV,
              warnings: cV
            } = await dV.request({
              type: "required",
              module: jV,
              inputs: RV,
              isDefaultPack: lV,
              maxLayerWidth: fV,
              sheetLayers: yV,
              ...YV
            }, wV, ((VV, GV) => {
              tV[VV] = GV
            }));
          return yV > 0 && (qV.blockAtlasPixels = function(VV, GV) {
            const FV = [];
            for (let kV = 0; kV < GV; kV++) {
              const iV = VV[kV];
              if (void 0 === iV) throw new Error(`the texture worker's sheet ${kV} of ${GV} didn't arrive`);
              FV.push(iV)
            }
            return FV
          }(tV, qV.imagesPerAtlas.length)), oV(cV), {
            assets: qV,
            layerCap: TV,
            worker: dV
          }
        } catch (YV) {
          var jV;
          throw XV.abort(), null === (jV = dV) || void 0 === jV || jV.terminate(), tV(YV, !1)
        }
      }
      async generateOptional() {
        let VV;
        try {
          VV = await this.request({
            type: "optional"
          }, [])
        } catch (GV) {
          throw tV(GV, !0)
        } finally {
          this.terminate()
        }
        return oV(VV.warnings),
          function(VV) {
            let {
              blocks: GV,
              counts: FV,
              values: kV
            } = VV;
            const iV = {};
            let lV = 0;
            for (const [fV, KV] of wV(GV).entries()) {
              const VV = [];
              for (let GV = 0; GV < FV[fV]; GV++, lV += 3) VV.push([kV[lV], kV[lV + 1], kV[lV + 2]]);
              iV[KV] = VV
            }
            return iV
          }(VV)
      }
      terminate() {
        var VV;
        this.worker.terminate(), null === (VV = this.abandonStep) || void 0 === VV || VV.call(this)
      }
      request(VV, GV, FV) {
        return new Promise(((kV, iV) => {
          if (void 0 !== this.failure) return void iV(this.failure);
          let lV = eV.n.None,
            fV = 0,
            KV = null;
          const yV = () => {
            var VV;
            null === (VV = KV) || void 0 === VV || VV.stop(), this.abandonStep = null, this.worker.onmessage = null, this.worker.onerror = null, this.worker.onmessageerror = null
          };
          this.abandonStep = () => {
            yV(), iV(new Error("the texture worker was terminated"))
          }, this.worker.onmessage = GV => {
            let {
              data: IV
            } = GV;
            var dV;
            if ("progress" === IV.type) return lV = IV.stage, fV = IV.wasmBytes, void(null === (dV = KV) || void 0 === dV || dV.restart(lV === eV.n.Generating ? eV.c : eV.f));
            "sheet" === IV.type && FV ? FV(IV.sheet, IV.pixels) : (yV(), "failed" === IV.type ? iV(IV.moduleLoad ? new eV.k(eV.g.Load, IV.reason) : function(VV, GV) {
              let {
                reason: FV,
                stack: kV
              } = VV;
              const iV = new Error(TV(FV, GV));
              void 0 !== kV && (iV.stack = kV);
              return iV
            }(IV, fV)) : IV.type !== VV.type ? iV(new Error(`the texture worker answered ${IV.type} to ${VV.type}`)) : kV(IV))
          }, this.worker.onerror = VV => {
            yV(), iV(qV(VV))
          }, this.worker.onmessageerror = () => {
            yV(), iV(new Error("the texture worker's answer couldn't be read"))
          };
          try {
            this.worker.postMessage(VV, GV), KV = (0, eV.o)((() => {
              yV();
              const GV = new eV.k("required" === VV.type ? `${eV.g.Stalled}${lV}` : eV.g.Optional, TV("the texture worker stopped responding", fV));
              iV(GV)
            }))
          } catch (IV) {
            yV(), iV(IV)
          }
        }))
      }
    }

    function TV(VV, GV) {
      return GV > 0 ? `${VV}, its module's memory ${Math.round(GV/2**20)} MiB` : VV
    }
  },
  41457: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => kV,
      c: () => iV,
      d: () => lV
    });
    const kV = 1024,
      iV = 1024 * kV;

    function lV(VV) {
      return (VV / iV).toFixed(1)
    }
  },
  41463: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => KV,
      d: () => lV,
      f: () => IV
    });
    var kV = FV(15);
    const iV = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function lV(VV) {
      if (VV instanceof WebAssembly.RuntimeError) return !0;
      const GV = VV instanceof Error ? VV.stack : void 0;
      return "string" === typeof GV && iV.test(GV)
    }
    const fV = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function KV(VV) {
      var GV;
      let FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(VV instanceof Error) || !fV.test(VV.message)) return {};
      if (!("detached" in FV)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, kV.eb)(null === (GV = (0, kV._)(FV, "detached")) || void 0 === GV ? void 0 : GV.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const yV = 500;

    function IV(VV) {
      let GV = "[object Object]";
      try {
        GV = String(VV)
      } catch {}
      if ("[object Object]" !== GV) return GV;
      try {
        var FV, kV;
        return null !== (FV = null === (kV = JSON.stringify(VV)) || void 0 === kV ? void 0 : kV.slice(0, yV)) && void 0 !== FV ? FV : GV
      } catch {
        return GV
      }
    }
  },
  41449: VV => {
    VV.exports = function(VV, GV, FV, kV) {
      var iV = self || window;
      try {
        try {
          var lV;
          try {
            lV = new iV.Blob([VV])
          } catch (IV) {
            (lV = new(iV.BlobBuilder || iV.WebKitBlobBuilder || iV.MozBlobBuilder || iV.MSBlobBuilder)).append(VV), lV = lV.getBlob()
          }
          var fV = iV.URL || iV.webkitURL,
            KV = fV.createObjectURL(lV),
            yV = new iV[GV](KV, FV);
          return fV.revokeObjectURL(KV), yV
        } catch (IV) {
          return new iV[GV]("data:application/javascript,".concat(encodeURIComponent(VV)), FV)
        }
      } catch (IV) {
        if (!kV) throw Error("Inline worker is not supported");
        return new iV[GV](kV, FV)
      }
    }
  },
  41471: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/bloxd_wasm_textures_bg.6913099c14bae9764a79.wasm"
  },
  41465: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => yV,
      i: () => IV,
      m: () => dV,
      n: () => lV
    });
    var kV = FV(3382);
    let iV = null;

    function lV() {
      if (null === iV) {
        const VV = (0, kV.k)((VV => {
          VV()
        }));
        iV = {
          core: VV,
          optional: VV
        }
      }
    }

    function fV(VV) {
      return (0, kV.k)((GV => {
        const FV = () => {
          GV()
        };
        (0, kV.x)(VV, FV, FV)
      }))
    }

    function KV(VV, GV) {
      return (0, kV.k)(((FV, iV) => {
        const lV = () => {
          let VV;
          try {
            VV = GV()
          } catch (lV) {
            return void iV(lV)
          }(0, kV.x)(VV, FV, iV)
        };
        (0, kV.x)(VV, lV, lV)
      }))
    }

    function yV(VV) {
      if (null === iV) return VV();
      const GV = KV(iV.core, VV);
      return iV.core = fV(GV), GV
    }

    function IV(VV) {
      if (null === iV) return VV();
      const GV = iV.optional,
        FV = KV((0, kV.k)((VV => {
          const FV = () => {
              VV()
            },
            lV = () => {
              (0, kV.x)((0, kV.k)((VV => {
                const GV = () => {
                  const FV = iV?.core;
                  if (void 0 === FV) return void VV();
                  const lV = () => {
                    iV?.core === FV ? VV() : GV()
                  };
                  (0, kV.x)(FV, lV, lV)
                };
                GV()
              })), FV, FV)
            };
          (0, kV.x)(GV, lV, lV)
        })), VV);
      return iV.optional = fV(FV), FV
    }

    function dV() {
      return null !== iV
    }
  },
  10381: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => fV
    });
    var kV = FV(3376);
    const iV = {
      bloxd_wasm: () => "faad68e291a93e90f5683bbe10c7297d0a6af583296540c0c555d41a6ad8562c",
      bloxd_wasm_client: () => "a7f74cd7c62b500344627c644b4b3aa840848b3ceb1ed79c3981104712054204",
      bloxd_wasm_workers: () => "63f4ab4e95ca4473984320215771d88803277dcd8b72f6b43734e7bec6b517c4",
      bloxd_wasm_models: () => "6d517c05385089173f3e7e89cebc8c80a5ed990f832cb7d613285ad31ddf04af",
      bloxd_wasm_webgpu: () => "dd86d9a58b52af6be52186168e5f8d84e4f5d4c9b30738c8cf405044252256aa",
      bloxd_wasm_webgl: () => "8a4dbf4ae3ed201f118d3d9aa6f57159edc1265c798eb7a90547bfa45eb3786d",
      bloxd_wasm_webgl1: () => "4ff53b493098b0de453f5212531ab3adf5de525d953e812ec89fa29d6edae1b8",
      bloxd_wasm_replay: () => "cca838c5ce731a7a562d205a15913a80ccccd5ee122a7d83ba08cfe22477bd8d",
      bloxd_wasm_recorder: () => "52710b253107c2e3c4152197e18a47747e303d22ec6b8bd73ea7c4867c925438",
      bloxd_wasm_anim: () => "5e70632cea77dc935b1fdbd0a7bea2e9936a05eab563e85d2f758b02d02a00e8",
      bloxd_wasm_textures: () => "dd42de4f978ebe1c59793a92bd314bd2d168de3b7693a43a0cf54a117ca8cc95",
      bloxd_wasm_shader_pack: () => "e8024a29fc9fe6cdf07521d3714cd56f8787d87244a67aedcff14c0cfdfc9464"
    };
    var lV = FV(7670);

    function fV(VV, GV) {
      const FV = Object.prototype.hasOwnProperty.call(iV, VV) ? iV[VV]() : void 0;
      if (void 0 !== FV) return {
        sha256: FV,
        onMismatch: () => {
          (0, lV.k)(VV, GV)
        },
        onReloaded: () => {
          (0, lV.k)(VV, "reload")
        }
      };
      throw new kV.j(`${VV} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);