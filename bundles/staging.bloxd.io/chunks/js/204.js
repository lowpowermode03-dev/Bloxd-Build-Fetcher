export const id = 204;
export const ids = [204, 304];
export const modules = {
  42018: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      CAPPED_COUNTS_VISIT_CAP: () => AK,
      reportCappedWasmFailure: () => rK,
      reportUncappedWasmFailure: () => VK,
      reportWasmCrash: () => aK,
      reportWasmFailure: () => XK
    });
    var pK = iK(2512);

    function aK(KK) {
      (0, pK.reportClientError)("wasm_load", KK.message, KK.code)
    }
    const AK = pK.MAX_ERRORS_PER_VISIT - 4;

    function XK(KK, wK, iK, aK) {
      (0, pK.reportClientError)(KK, wK, iK, !1, pK.MAX_ERRORS_PER_VISIT, {
        context: aK
      })
    }

    function VK(KK, wK, iK, aK) {
      (0, pK.reportClientError)(KK, wK, iK, !1, 1 / 0, {
        context: aK
      })
    }

    function rK(KK, wK, iK, aK) {
      (0, pK.reportClientError)(KK, wK, iK, !1, AK, {
        context: aK
      })
    }
  },
  42002: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      WasmTextureWorker: () => LK
    });
    var pK = iK(420),
      aK = iK(6815),
      AK = iK(42011),
      XK = iK.n(AK);

    function VK() {
      return XK()('(()=>{var KK={d:(wK,iK)=>{for(var pK in iK)KK.o(iK,pK)&&!KK.o(wK,pK)&&Object.defineProperty(wK,pK,{enumerable:!0,get:iK[pK]})},o:(KK,wK)=>Object.prototype.hasOwnProperty.call(KK,wK),r:KK=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(KK,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(KK,"__esModule",{value:!0})}},wK={};KK.r(wK),KK.d(wK,{sw:()=>iK,fi:()=>pK,default:()=>DK,initSync:()=>CK,op:()=>aK});class iK{__destroy_into_raw(){const KK=this.__wbg_ptr;return this.__wbg_ptr=0,XK.unregister(this),KK}free(){const KK=this.__destroy_into_raw();hK.HH7n(KK,0)}Za(KK){const wK=function(KK,wK){const iK=wK(1*KK.length,1)>>>0;return jK().set(KK,iK/1),NK=KK.length,iK}(KK,hK.cCdt),iK=NK;return hK.smao(this.__wbg_ptr,wK,iK)>>>0}fA(){const KK=hK.IXZT(this.__wbg_ptr);var wK=VK(KK[0],KK[1]).slice();return hK.SsQU(KK[0],4*KK[1],4),wK}UV(){let KK,wK;try{const iK=hK.pFtf(this.__wbg_ptr);return KK=iK[0],wK=iK[1],WK(iK[0],iK[1])}finally{hK.SsQU(KK,wK,1)}}Or(){return hK.sQwJ(this.__wbg_ptr)>>>0}XQ(){return hK.vjq0(this.__wbg_ptr)>>>0}PQ(){let KK,wK;try{const iK=hK.lDSS(this.__wbg_ptr);return KK=iK[0],wK=iK[1],WK(iK[0],iK[1])}finally{hK.SsQU(KK,wK,1)}}HQ(){const KK=hK.nhil(this.__wbg_ptr);var wK=VK(KK[0],KK[1]).slice();return hK.SsQU(KK[0],4*KK[1],4),wK}Xv(){const KK=hK.XKc3(this.__wbg_ptr);var wK,iK,pK=(wK=KK[0],iK=KK[1],wK>>>=0,QK().subarray(wK/8,wK/8+iK)).slice();return hK.SsQU(KK[0],8*KK[1],8),pK}Vv(){return hK.BRSW(this.__wbg_ptr)>>>0}Uv(KK){const wK=hK.n4nG(this.__wbg_ptr,KK);if(wK[1])throw uK(wK[0])}vv(){hK.jQ0M(this.__wbg_ptr)}jv(){hK.fAPI(this.__wbg_ptr)}Wv(){const KK=hK.kdP7(this.__wbg_ptr);if(KK[1])throw uK(KK[0])}Rv(){return hK.IE5A(this.__wbg_ptr)>>>0}sv(){const KK=hK.YIuI(this.__wbg_ptr);if(KK[1])throw uK(KK[0])}cv(KK,wK){const iK=hK.JgI2(this.__wbg_ptr,KK,wK);if(iK[1])throw uK(iK[0])}Pv(KK){let wK,iK;try{const AK=hK.HVrs(this.__wbg_ptr,KK);var pK=AK[0],aK=AK[1];if(AK[3])throw pK=0,aK=0,uK(AK[2]);return wK=pK,iK=aK,WK(pK,aK)}finally{hK.SsQU(wK,iK,1)}}uv(KK){return hK.VI7j(this.__wbg_ptr,KK)>>>0}Yv(KK){return hK.yG6H(this.__wbg_ptr,KK)>>>0}rv(){const KK=hK.dzyE(this.__wbg_ptr);var wK=VK(KK[0],KK[1]).slice();return hK.SsQU(KK[0],4*KK[1],4),wK}qv(){return 0!==hK.Mk0d(this.__wbg_ptr)}constructor(KK,wK,iK,pK,aK,AK){const VK=PK(KK,hK.cCdt,hK.nrsg),rK=NK,WK=cK(wK,hK.cCdt),UK=NK,vK=function(KK,wK){const iK=wK(8*KK.length,8)>>>0;return QK().set(KK,iK/8),NK=KK.length,iK}(iK,hK.cCdt),sK=NK,jK=cK(pK,hK.cCdt),tK=NK,RK=cK(aK,hK.cCdt),YK=NK,qK=hK.JY54(VK,rK,WK,UK,vK,sK,jK,tK,RK,YK,AK);if(qK[2])throw uK(qK[1]);return this.__wbg_ptr=qK[0],XK.register(this,this.__wbg_ptr,this),this}gv(){let KK,wK;try{const iK=hK.upMK(this.__wbg_ptr);return KK=iK[0],wK=iK[1],WK(iK[0],iK[1])}finally{hK.SsQU(KK,wK,1)}}Iv(KK,wK){const iK=PK(KK,hK.cCdt,hK.nrsg),pK=NK,aK=cK(wK,hK.cCdt),AK=NK,XK=hK.Ixpn(this.__wbg_ptr,iK,pK,aK,AK);if(XK[1])throw uK(XK[0])}Lv(){return hK.bQaH(this.__wbg_ptr)>>>0}Hv(){return hK.rfSW(this.__wbg_ptr)>>>0}tv(){return hK.Y4Nr(this.__wbg_ptr)>>>0}Qv(){return hK.HIZC(this.__wbg_ptr)>>>0}warnings(){let KK,wK;try{const iK=hK.LA2w(this.__wbg_ptr);return KK=iK[0],wK=iK[1],WK(iK[0],iK[1])}finally{hK.SsQU(KK,wK,1)}}}function pK(KK,wK){const iK=PK(KK,hK.cCdt,hK.nrsg),pK=NK,aK=hK.Mhsy(iK,pK,wK);if(aK[1])throw uK(aK[0])}function aK(){hK.BElA()}function AK(){return{__proto__:null,ssLK:{__proto__:null,uN1R:function(KK,wK){return function(KK){RK===tK.length&&tK.push(tK.length+1);const wK=RK;return RK=tK[wK],tK[wK]=KK,wK}(Error(WK(KK,wK)))},D3Uu:function(KK,wK){throw new Error(WK(KK,wK))},MnrS:function(KK,wK){console.error(WK(KK,wK))}}}}Symbol.dispose&&(iK.prototype[Symbol.dispose]=iK.prototype.free);const XK="undefined"===typeof FinalizationRegistry?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((KK=>hK.HH7n(KK,1)));function VK(KK,wK){return KK>>>=0,vK().subarray(KK/4,KK/4+wK)}let rK=null;function QK(){return null!==rK&&0!==rK.byteLength||(rK=new Float64Array(hK.memory.buffer)),rK}function WK(KK,wK){return function(KK,wK){gK+=wK,gK>=qK&&(YK=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0}),YK.decode(),gK=wK);return YK.decode(jK().subarray(KK,KK+wK))}(KK>>>0,wK)}let UK=null;function vK(){return null!==UK&&0!==UK.byteLength||(UK=new Uint32Array(hK.memory.buffer)),UK}let sK=null;function jK(){return null!==sK&&0!==sK.byteLength||(sK=new Uint8Array(hK.memory.buffer)),sK}let tK=new Array(1024).fill(void 0);tK.push(void 0,null,!0,!1);let RK=tK.length;function cK(KK,wK){const iK=wK(4*KK.length,4)>>>0;return vK().set(KK,iK/4),NK=KK.length,iK}function PK(KK,wK,iK){if(void 0===iK){const iK=IK.encode(KK),pK=wK(iK.length,1)>>>0;return jK().subarray(pK,pK+iK.length).set(iK),NK=iK.length,pK}let pK=KK.length,aK=wK(pK,1)>>>0;const AK=jK();let XK=0;for(;XK<pK;XK++){const wK=KK.charCodeAt(XK);if(wK>127)break;AK[aK+XK]=wK}if(XK!==pK){0!==XK&&(KK=KK.slice(XK)),aK=iK(aK,pK,pK=XK+3*KK.length,1)>>>0;const wK=jK().subarray(aK+XK,aK+pK);XK+=IK.encodeInto(KK,wK).written,aK=iK(aK,pK,XK,1)>>>0}return NK=XK,aK}function uK(KK){const wK=function(KK){return tK[KK]}(KK);return function(KK){KK<1028||(tK[KK]=RK,RK=KK)}(KK),wK}let YK=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0});YK.decode();const qK=2146435072;let gK=0;const IK=new TextEncoder;"encodeInto"in IK||(IK.encodeInto=function(KK,wK){const iK=IK.encode(KK);return wK.set(iK),{read:KK.length,written:iK.length}});let LK,HK,hK,NK=0;function bK(KK,wK){return HK=KK,hK=KK.exports,LK=wK,rK=null,UK=null,sK=null,hK.bRms(),hK}function CK(KK){if(void 0!==hK)return hK;void 0!==KK&&(Object.getPrototypeOf(KK)===Object.prototype?({module:KK}=KK):console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));const wK=AK();KK instanceof WebAssembly.Module||(KK=new WebAssembly.Module(KK));return bK(new WebAssembly.Instance(KK,wK),KK)}async function DK(KK){if(void 0!==hK)return hK;void 0!==KK&&(Object.getPrototypeOf(KK)===Object.prototype?({module_or_path:KK}=KK):console.warn("using deprecated parameters for the initialization function; pass a single object instead"));const wK=AK();("string"===typeof KK||"function"===typeof Request&&KK instanceof Request||"function"===typeof URL&&KK instanceof URL)&&(KK=fetch(KK));const{instance:iK,module:pK}=await async function(KK,wK){if("function"===typeof Response&&KK instanceof Response){if(!KK.ok)throw new Error(`failed to fetch Wasm: ${KK.status} ${KK.statusText} fetching \'${KK.url}\'`);if("function"===typeof WebAssembly.instantiateStreaming)try{return await WebAssembly.instantiateStreaming(KK,wK)}catch(iK){if(!function(KK){switch(KK){case"basic":case"cors":case"default":return!0}return!1}(KK.type)||"application/wasm"===KK.headers.get("Content-Type"))throw iK;console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\\n",iK)}const pK=await KK.arrayBuffer();return await WebAssembly.instantiate(pK,wK)}{const iK=await WebAssembly.instantiate(KK,wK);return iK instanceof WebAssembly.Instance?{instance:iK,module:KK}:iK}}(await KK,wK);return bK(iK,pK)}let JK=null,MK=null;function OK(KK){if(null!==MK)throw MK;if(null===JK)try{const{memory:iK}=CK({module:KK});JK={wasm:wK,memory:iK}}catch(iK){throw MK=function(KK,wK){return new Error(`${KK}: ${wK instanceof Error?`${wK.name}: ${wK.message}`:String(wK)}`,{cause:wK})}("instantiate",iK),MK}return JK}function dK(KK){return KK instanceof Error?KK.message:String(KK)}const fK=0,eK=1,oK=2,FK=3,ZK=4;Error;function xK(KK){return`the texture module didn\'t load (${dK(KK)})`}function yK(KK){return""===KK?[]:KK.split("\\0")}const zK=self;let SK=null,mK=null,TK=fK,GK=0;function EK(KK){const wK=performance.now();var iK,pK;(KK!==TK||wK-GK>=1e3)&&(TK=KK,GK=wK,zK.postMessage({type:"progress",stage:KK,wasmBytes:null!==(iK=null===(pK=mK)||void 0===pK?void 0:pK.buffer.byteLength)&&void 0!==iK?iK:0}))}const{FileReaderSync:kK}=self;function lK(KK){return(new kK).readAsDataURL(new Blob([KK],{type:"image/png"}))}function nK(KK,wK){zK.postMessage({type:"sheet",sheet:KK,pixels:wK},[wK.buffer])}function BK(KK){let wK;EK(eK);try{wK=OK(KK.module)}catch(XK){return void zK.postMessage({type:"failed",reason:xK(XK),moduleLoad:!0})}mK=wK.memory,EK(oK);const{assets:iK,layerCap:pK,warnings:aK,generator:AK}=function(KK,wK,iK,pK,aK,AK,XK){var VK;const{wasm:rK,memory:QK}=KK,{strings:WK,blocks:UK,numbers:vK,index:sK,armour:jK}=wK,tK=new rK.sw(WK,UK,vK,sK,jK,iK),RK=pK.sources.map((KK=>(null===AK||void 0===AK||AK(oK),tK.Za(KK)))),cK=new Uint32Array(2*pK.sourceOfName.length);for(const[NK,bK]of pK.sourceOfName.entries())cK[2*NK]=NK,cK[2*NK+1]=RK[bK];tK.Iv(pK.names,cK),null===AK||void 0===AK||AK(FK),tK.cv(aK,null!==(VK=null===XK||void 0===XK?void 0:XK.layers)&&void 0!==VK?VK:0),null===AK||void 0===AK||AK(ZK);const PK={};for(const[NK,bK]of yK(tK.gv()).entries())null===AK||void 0===AK||AK(ZK),PK[bK]=tK.Pv(NK);const uK={},YK=tK.fA(),qK=new Map;for(const[NK,bK]of yK(tK.UV()).entries()){const KK=YK[NK];qK.has(KK)||(null===AK||void 0===AK||AK(ZK),qK.set(KK,tK.Pv(KK))),uK[bK]=qK.get(KK)}tK.vv();const gK=Array.from(tK.rv()),IK=[],LK=[],HK=(KK,wK)=>new Uint8ClampedArray(QK.buffer,KK,wK).slice();if(XK){for(let KK=0;KK<gK.length;KK++)null===AK||void 0===AK||AK(ZK),tK.Uv(KK),tK.Wv(),IK.push(XK.dataUrl(new Uint8Array(QK.buffer,tK.tv(),tK.Hv()))),XK.onSheet(KK,HK(tK.Qv(),tK.Lv()));tK.jv()}const hK=tK.Rv();for(let NK=hK;NK<hK+tK.XQ();NK++)null===AK||void 0===AK||AK(ZK),IK.push(tK.Pv(NK)),LK.push(HK(tK.Yv(NK),tK.uv(NK)));return{assets:{rotatedBlockTextures:PK,animatedBlockTextures:uK,blockAtlasArr:IK,blockAtlasPixels:LK,armourAtlas:tK.Pv(tK.Or()),imagesPerAtlas:gK,blockAtlasWidth:tK.Vv()},layerCap:tK.qv()?aK:0,warnings:tK.warnings(),generator:tK}}(wK,KK.inputs,KK.isDefaultPack,{sources:KK.sources,names:KK.names,sourceOfName:KK.sourceOfName},KK.maxLayerWidth,EK,KK.sheetLayers>0?{layers:KK.sheetLayers,onSheet:nK,dataUrl:lK}:void 0);SK=AK,zK.postMessage({type:"required",assets:iK,layerCap:pK,warnings:aK},iK.blockAtlasPixels.map((KK=>KK.buffer)))}self.onmessageerror=()=>{zK.postMessage({type:"failed",reason:"the request couldn\'t be deserialised"})},self.onmessage=KK=>{let{data:wK}=KK;try{"required"===wK.type?BK(wK):function(){if(!SK)throw new Error("No required assets to follow");const{colours:KK,warnings:wK}=function(KK){return KK.sv(),{colours:{blocks:KK.PQ(),counts:KK.HQ(),values:KK.Xv()},warnings:KK.warnings()}}(SK);zK.postMessage({type:"optional",...KK,warnings:wK},[KK.counts.buffer,KK.values.buffer])}()}catch(iK){const KK=dK(iK),wK=iK instanceof WebAssembly.RuntimeError?`wasm trapped (${KK})`:KK;zK.postMessage({type:"failed",reason:wK,stack:iK instanceof Error?iK.stack:void 0})}}})();', "Worker", void 0, iK.p + "generation.worker.86674418.worker.js")
    }
    var rK = iK(4155),
      QK = iK(42032),
      WK = iK(11210);
    let UK = null;

    function vK() {
      return UK ??= (async () => (0, QK.b)((() => (0, rK.C)(new URL(new URL(new iK.U(iK(42035)).href, globalThis.location?.href).href), (0, WK.c)("bloxd_wasm_textures", "optional")))))().catch((KK => {
        throw function(KK, wK) {
          return new Error(`${KK}: ${wK instanceof Error?`${wK.name}: ${wK.message}`:String(wK)}`, {
            cause: wK
          })
        }((0, rK.J)(KK), KK)
      })), UK
    }
    var sK = iK(4146),
      jK = (iK(42018), iK(6870), iK(6865));
    iK(2512), iK(42027), iK(42030);
    iK(956);

    function tK() {
      return "undefined" === typeof WebAssembly
    }
    var RK = iK(6880),
      cK = iK(6873),
      PK = iK(6852);

    function uK(KK) {
      return "" === KK ? [] : KK.split("\0")
    }

    function YK(KK) {
      if ("" !== KK)
        for (const wK of KK.split("\n")) console.error(wK)
    }

    function qK(KK, wK) {
      return async function(KK, wK) {
        const iK = Object.keys(KK),
          pK = [],
          aK = new Map,
          AK = new Uint32Array(iK.length);
        for (const [XK, VK] of iK.entries()) {
          const {
            url: wK
          } = KK[VK];
          aK.has(wK) || (aK.set(wK, pK.length), pK.push(wK)), AK[XK] = aK.get(wK)
        }
        return {
          sources: await wK(pK),
          names: iK.join("\0"),
          sourceOfName: AK
        }
      }(KK, (async KK => {
        const iK = await async function(KK, wK) {
          const iK = new AbortController,
            pK = () => {
              iK.abort()
            };
          wK.addEventListener("abort", pK);
          try {
            const wK = await Promise.all(KK.map((async KK => {
              try {
                const wK = await fetch(KK, {
                  signal: iK.signal
                });
                if (!wK.ok) throw new Error(`HTTP ${wK.status}`);
                return [KK, await wK.blob()]
              } catch (wK) {
                throw iK.abort(), new RK.j(RK.i.Fetch, `fetching ${KK} failed: ${(0,cK.g)(wK)}`)
              }
            })));
            return new Map(wK)
          } finally {
            wK.removeEventListener("abort", pK)
          }
        }(KK.filter((KK => !KK.startsWith("data:"))), wK);
        return Promise.all(KK.map((KK => {
          var wK;
          return (0, PK.e)(null !== (wK = iK.get(KK)) && void 0 !== wK ? wK : KK)
        })))
      }))
    }

    function gK(KK, wK) {
      const iK = RK.j.from(KK, wK ? RK.i.Optional : RK.i.Error);
      return iK.code !== RK.i.Fetch && iK.code !== RK.i.Error && (0, jK.g)(iK.message), iK
    }

    function IK(KK) {
      return KK.message ? new Error(`the texture worker failed: ${KK.message}`) : new RK.j(RK.i.Load, "the texture worker failed to start")
    }
    class LK {
      constructor(KK) {
        this.worker = KK, this.failure = void 0, this.abandonStep = null, KK.addEventListener("error", (KK => {
          KK.preventDefault(), this.failure ??= IK(KK)
        }))
      }
      static async generateRequired(KK, wK, iK, AK) {
        let XK = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : RK.d,
          rK = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        const QK = function() {
          if (tK()) return "this browser has no WebAssembly";
          const KK = (0, sK.n)();
          return "compile" === KK || "instantiate" === KK ? `the core wasm didn't load here (${(0,sK.g)()})` : null
        }();
        if (null !== QK) throw gK(new RK.j(RK.i.Load, QK), !1);
        let WK;
        const UK = new AbortController;
        try {
          WK = new LK(function() {
            try {
              return new VK
            } catch (KK) {
              throw new RK.j(RK.i.Load, `the texture worker failed to start: ${(0,cK.g)(KK)}`)
            }
          }());
          const QK = vK().catch((KK => {
              throw new RK.j(RK.i.Load, function(KK) {
                return `the texture module didn't load (${(0,cK.g)(KK)})`
              }(KK))
            })),
            sK = (async () => {
              const AK = function(KK, wK, iK) {
                const pK = [],
                  aK = new Map,
                  AK = KK => {
                    let wK = aK.get(KK);
                    return void 0 === wK && (wK = pK.length, pK.push(KK), aK.set(KK, wK)), wK
                  },
                  XK = [],
                  VK = [],
                  rK = new Map,
                  QK = (KK, wK) => {
                    const iK = "object" === typeof KK && null !== KK && "animTextures" in KK ? KK.animTextures : void 0;
                    if (!Array.isArray(iK) || !iK.every((KK => "string" === typeof KK))) throw new Error(`Block ${wK} has textureInfo the encoding doesn't cover`);
                    XK.push(iK.length, ...iK.map(AK))
                  };
                let WK = 0;
                for (const sK in KK) {
                  const wK = KK[sK];
                  XK.push(AK(sK));
                  const iK = (wK.transTex ? 1 : 0) | (wK.hv ? 2 : 0) | (wK.particlesIgnoreBlack ? 4 : 0),
                    pK = "string" === typeof wK.itemTexture ? AK(wK.itemTexture) : 4294967295,
                    aK = `${iK},${pK}`,
                    UK = wK.textureInfo,
                    vK = rK.get(UK);
                  if ((null === vK || void 0 === vK ? void 0 : vK.fields) !== aK)
                    if (rK.set(UK, {
                        entry: WK++,
                        fields: aK
                      }), XK.push(1, iK, pK), "string" === typeof UK) XK.push(1, AK(UK));
                    else if (Array.isArray(UK)) {
                    XK.push(3, UK.length);
                    for (const KK of UK) "string" === typeof KK ? XK.push(0, AK(KK)) : "number" === typeof KK ? (XK.push(2, VK.length), VK.push(KK)) : (XK.push(1), QK(KK, sK))
                  } else UK ? (XK.push(2), QK(UK, sK)) : XK.push(0);
                  else XK.push(0, vK.entry), WK++
                }
                const UK = [];
                for (const sK in wK) UK.push(AK(sK), wK[sK]);
                const vK = new Uint32Array(iK.map(AK));
                return {
                  strings: pK.join("\0"),
                  blocks: new Uint32Array(XK),
                  numbers: new Float64Array(VK),
                  index: new Uint32Array(UK),
                  armour: vK
                }
              }(KK, wK, pK.h.map(aK.b));
              return {
                inputs: AK,
                sources: await qK(iK, UK.signal)
              }
            })(),
            [jK, {
              inputs: tK,
              sources: PK
            }] = await Promise.all([QK, sK]),
            uK = [tK.blocks.buffer, tK.numbers.buffer, tK.index.buffer, tK.armour.buffer, PK.sourceOfName.buffer];
          for (const KK of PK.sources) uK.push(KK.buffer);
          const gK = [],
            {
              assets: IK,
              layerCap: HK,
              warnings: hK
            } = await WK.request({
              type: "required",
              module: jK,
              inputs: tK,
              isDefaultPack: AK,
              maxLayerWidth: XK,
              sheetLayers: rK,
              ...PK
            }, uK, ((KK, wK) => {
              gK[KK] = wK
            }));
          return rK > 0 && (IK.blockAtlasPixels = function(KK, wK) {
            const iK = [];
            for (let pK = 0; pK < wK; pK++) {
              const aK = KK[pK];
              if (void 0 === aK) throw new Error(`the texture worker's sheet ${pK} of ${wK} didn't arrive`);
              iK.push(aK)
            }
            return iK
          }(gK, IK.imagesPerAtlas.length)), YK(hK), {
            assets: IK,
            layerCap: HK,
            worker: WK
          }
        } catch (PK) {
          var jK;
          throw UK.abort(), null === (jK = WK) || void 0 === jK || jK.terminate(), gK(PK, !1)
        }
      }
      async generateOptional() {
        let KK;
        try {
          KK = await this.request({
            type: "optional"
          }, [])
        } catch (wK) {
          throw gK(wK, !0)
        } finally {
          this.terminate()
        }
        return YK(KK.warnings),
          function(KK) {
            let {
              blocks: wK,
              counts: iK,
              values: pK
            } = KK;
            const aK = {};
            let AK = 0;
            for (const [XK, VK] of uK(wK).entries()) {
              const KK = [];
              for (let wK = 0; wK < iK[XK]; wK++, AK += 3) KK.push([pK[AK], pK[AK + 1], pK[AK + 2]]);
              aK[VK] = KK
            }
            return aK
          }(KK)
      }
      terminate() {
        var KK;
        this.worker.terminate(), null === (KK = this.abandonStep) || void 0 === KK || KK.call(this)
      }
      request(KK, wK, iK) {
        return new Promise(((pK, aK) => {
          if (void 0 !== this.failure) return void aK(this.failure);
          let AK = RK.n.None,
            XK = 0,
            VK = null;
          const rK = () => {
            var KK;
            null === (KK = VK) || void 0 === KK || KK.stop(), this.abandonStep = null, this.worker.onmessage = null, this.worker.onerror = null, this.worker.onmessageerror = null
          };
          this.abandonStep = () => {
            rK(), aK(new Error("the texture worker was terminated"))
          }, this.worker.onmessage = wK => {
            let {
              data: QK
            } = wK;
            var WK;
            if ("progress" === QK.type) return AK = QK.stage, XK = QK.wasmBytes, void(null === (WK = VK) || void 0 === WK || WK.restart(AK === RK.n.Generating ? RK.f : RK.h));
            "sheet" === QK.type && iK ? iK(QK.sheet, QK.pixels) : (rK(), "failed" === QK.type ? aK(QK.moduleLoad ? new RK.j(RK.i.Load, QK.reason) : function(KK, wK) {
              let {
                reason: iK,
                stack: pK
              } = KK;
              const aK = new Error(HK(iK, wK));
              void 0 !== pK && (aK.stack = pK);
              return aK
            }(QK, XK)) : QK.type !== KK.type ? aK(new Error(`the texture worker answered ${QK.type} to ${KK.type}`)) : pK(QK))
          }, this.worker.onerror = KK => {
            rK(), aK(IK(KK))
          }, this.worker.onmessageerror = () => {
            rK(), aK(new Error("the texture worker's answer couldn't be read"))
          };
          try {
            this.worker.postMessage(KK, wK), VK = (0, RK.r)((() => {
              rK();
              const wK = new RK.j("required" === KK.type ? `${RK.i.Stalled}${AK}` : RK.i.Optional, HK("the texture worker stopped responding", XK));
              aK(wK)
            }))
          } catch (QK) {
            rK(), aK(QK)
          }
        }))
      }
    }

    function HK(KK, wK) {
      return wK > 0 ? `${KK}, its module's memory ${Math.round(wK/2**20)} MiB` : KK
    }
  },
  42027: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => pK,
      e: () => aK,
      h: () => AK
    });
    const pK = 1024,
      aK = 1024 * pK;

    function AK(KK) {
      return (KK / aK).toFixed(1)
    }
  },
  42030: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => VK,
      i: () => AK,
      k: () => QK
    });
    var pK = iK(11);
    const aK = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function AK(KK) {
      if (KK instanceof WebAssembly.RuntimeError) return !0;
      const wK = KK instanceof Error ? KK.stack : void 0;
      return "string" === typeof wK && aK.test(wK)
    }
    const XK = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function VK(KK) {
      var wK;
      let iK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(KK instanceof Error) || !XK.test(KK.message)) return {};
      if (!("detached" in iK)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, pK._)(null === (wK = (0, pK.T)(iK, "detached")) || void 0 === wK ? void 0 : wK.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const rK = 500;

    function QK(KK) {
      let wK = "[object Object]";
      try {
        wK = String(KK)
      } catch {}
      if ("[object Object]" !== wK) return wK;
      try {
        var iK, pK;
        return null !== (iK = null === (pK = JSON.stringify(KK)) || void 0 === pK ? void 0 : pK.slice(0, rK)) && void 0 !== iK ? iK : wK
      } catch {
        return wK
      }
    }
  },
  42011: KK => {
    KK.exports = function(KK, wK, iK, pK) {
      var aK = self || window;
      try {
        try {
          var AK;
          try {
            AK = new aK.Blob([KK])
          } catch (QK) {
            (AK = new(aK.BlobBuilder || aK.WebKitBlobBuilder || aK.MozBlobBuilder || aK.MSBlobBuilder)).append(KK), AK = AK.getBlob()
          }
          var XK = aK.URL || aK.webkitURL,
            VK = XK.createObjectURL(AK),
            rK = new aK[wK](VK, iK);
          return XK.revokeObjectURL(VK), rK
        } catch (QK) {
          return new aK[wK]("data:application/javascript,".concat(encodeURIComponent(KK)), iK)
        }
      } catch (QK) {
        if (!pK) throw Error("Inline worker is not supported");
        return new aK[wK](pK, iK)
      }
    }
  },
  42035: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/bloxd_wasm_textures_bg.3dd3a8bb7cd4cdf78049.wasm"
  },
  42032: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => rK,
      c: () => QK,
      g: () => WK,
      i: () => AK
    });
    var pK = iK(4166);
    let aK = null;

    function AK() {
      if (null === aK) {
        const KK = (0, pK.g)((KK => {
          KK()
        }));
        aK = {
          core: KK,
          optional: KK
        }
      }
    }

    function XK(KK) {
      return (0, pK.g)((wK => {
        const iK = () => {
          wK()
        };
        (0, pK.r)(KK, iK, iK)
      }))
    }

    function VK(KK, wK) {
      return (0, pK.g)(((iK, aK) => {
        const AK = () => {
          let KK;
          try {
            KK = wK()
          } catch (AK) {
            return void aK(AK)
          }(0, pK.r)(KK, iK, aK)
        };
        (0, pK.r)(KK, AK, AK)
      }))
    }

    function rK(KK) {
      if (null === aK) return KK();
      const wK = VK(aK.core, KK);
      return aK.core = XK(wK), wK
    }

    function QK(KK) {
      if (null === aK) return KK();
      const wK = aK.optional,
        iK = VK((0, pK.g)((KK => {
          const iK = () => {
              KK()
            },
            AK = () => {
              (0, pK.r)((0, pK.g)((KK => {
                const wK = () => {
                  const iK = aK?.core;
                  if (void 0 === iK) return void KK();
                  const AK = () => {
                    aK?.core === iK ? KK() : wK()
                  };
                  (0, pK.r)(iK, AK, AK)
                };
                wK()
              })), iK, iK)
            };
          (0, pK.r)(wK, AK, AK)
        })), KK);
      return aK.optional = XK(iK), iK
    }

    function WK() {
      return null !== aK
    }
  },
  11210: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => XK
    });
    var pK = iK(4155);
    const aK = {
      bloxd_wasm: () => "48547b4c7ed06c2a1af730c90052c6ad8f9fe12ae9c4b0c857ea7f4ae5cb0b71",
      bloxd_wasm_client: () => "990ce23fc3e3fa49e3c67b8f8c83fd5e64f89986f8b29c18527ba8489375776d",
      bloxd_wasm_workers: () => "463ae99ac4fb34d8420c69f4ee289cd562e50ebca3aee3ba72ecc03f0be6902f",
      bloxd_wasm_models: () => "ca92dd2172ff81c1a146cd20fc9ade59f8da38dd4796f569fa077620dceceaf4",
      bloxd_wasm_webgpu: () => "48dcee633dd5c94871aabd6dd56c327668a84a999859fd7b3126f4079dd1366f",
      bloxd_wasm_webgl: () => "b165b4d2f2d03c287bcdb29417d61f7cca901be8657ba7f2f2c995fb0f27dc66",
      bloxd_wasm_webgl1: () => "a2cabf975acedfd1edc4df72908465bf73f17a9e77314e1c77f549ae508f3366",
      bloxd_wasm_replay: () => "511e9367cdc2b77bf3ce9f606aeddba10f23718ed4df7984b257c4a56bc7dc7f",
      bloxd_wasm_recorder: () => "1791edd68c77e8e502b5a6df12f3b3950bde66fbc5f5f3437786602b95f3f35d",
      bloxd_wasm_anim: () => "d9bed1555249882ca9d0880af9def9f2987f3779a9f56af2301c4c3df0958eff",
      bloxd_wasm_textures: () => "23986a3f318f15eac302306fdd03241361d4d6cb6f1adf5b5683817dd1dca461",
      bloxd_wasm_shader_pack: () => "9e28d41a9b1544d637a9a5fc5a911acb5db1875c89a29aaff6ce0bda6348c5be"
    };
    var AK = iK(8333);

    function XK(KK, wK) {
      const iK = Object.prototype.hasOwnProperty.call(aK, KK) ? aK[KK]() : void 0;
      if (void 0 !== iK) return {
        sha256: iK,
        onMismatch: () => {
          (0, AK.l)(KK, wK)
        },
        onReloaded: () => {
          (0, AK.l)(KK, "reload")
        }
      };
      throw new pK.g(`${KK} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);