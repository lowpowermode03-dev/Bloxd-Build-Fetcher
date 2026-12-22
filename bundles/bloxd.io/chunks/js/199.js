export const id = 199;
export const ids = [199, 301];
export const modules = {
  41434: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      CAPPED_COUNTS_VISIT_CAP: () => aI,
      reportCappedWasmFailure: () => fI,
      reportUncappedWasmFailure: () => SI,
      reportWasmCrash: () => XI,
      reportWasmFailure: () => KI
    });
    var AI = eI(2337);

    function XI(II) {
      (0, AI.reportClientError)("wasm_load", II.message, II.code)
    }
    const aI = AI.MAX_ERRORS_PER_VISIT - 4;

    function KI(II, LI, eI, XI) {
      (0, AI.reportClientError)(II, LI, eI, !1, AI.MAX_ERRORS_PER_VISIT, {
        context: XI
      })
    }

    function SI(II, LI, eI, XI) {
      (0, AI.reportClientError)(II, LI, eI, !1, 1 / 0, {
        context: XI
      })
    }

    function fI(II, LI, eI, XI) {
      (0, AI.reportClientError)(II, LI, eI, !1, aI, {
        context: XI
      })
    }
  },
  41423: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      WasmTextureWorker: () => mI
    });
    var AI = eI(716),
      XI = eI(6018),
      aI = eI(41428),
      KI = eI.n(aI);

    function SI() {
      return KI()('(()=>{var II={d:(LI,eI)=>{for(var AI in eI)II.o(eI,AI)&&!II.o(LI,AI)&&Object.defineProperty(LI,AI,{enumerable:!0,get:eI[AI]})},o:(II,LI)=>Object.prototype.hasOwnProperty.call(II,LI),r:II=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(II,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(II,"__esModule",{value:!0})}},LI={};II.r(LI),II.d(LI,{SL:()=>eI,ve:()=>AI,default:()=>nI,initSync:()=>lI,we:()=>XI});class eI{__destroy_into_raw(){const II=this.__wbg_ptr;return this.__wbg_ptr=0,KI.unregister(this),II}free(){const II=this.__destroy_into_raw();sI.eXp5(II,0)}me(II){const LI=function(II,LI){const eI=LI(1*II.length,1)>>>0;return vI().set(II,eI/1),WI=II.length,eI}(II,sI.f4Y4),eI=WI;return sI.M9Z8(this.__wbg_ptr,LI,eI)>>>0}We(){const II=sI.PwjI(this.__wbg_ptr);var LI=SI(II[0],II[1]).slice();return sI.h9N5(II[0],4*II[1],4),LI}le(){let II,LI;try{const eI=sI.OnSy(this.__wbg_ptr);return II=eI[0],LI=eI[1],uI(eI[0],eI[1])}finally{sI.h9N5(II,LI,1)}}re(){return sI.rqy5(this.__wbg_ptr)>>>0}fA(){return sI.kywM(this.__wbg_ptr)>>>0}Za(){let II,LI;try{const eI=sI.Y5Op(this.__wbg_ptr);return II=eI[0],LI=eI[1],uI(eI[0],eI[1])}finally{sI.h9N5(II,LI,1)}}TS(){const II=sI.Vuqo(this.__wbg_ptr);var LI=SI(II[0],II[1]).slice();return sI.h9N5(II[0],4*II[1],4),LI}US(){const II=sI.MjDe(this.__wbg_ptr);var LI,eI,AI=(LI=II[0],eI=II[1],LI>>>=0,GI().subarray(LI/8,LI/8+eI)).slice();return sI.h9N5(II[0],8*II[1],8),AI}ES(){return sI.vaAw(this.__wbg_ptr)>>>0}BG(II){const LI=sI.jjld(this.__wbg_ptr,II);if(LI[1])throw pI(LI[0])}EG(){sI.YosQ(this.__wbg_ptr)}sy(){sI.WD45(this.__wbg_ptr)}xf(){const II=sI.GhxF(this.__wbg_ptr);if(II[1])throw pI(II[0])}AT(){return sI.pbZH(this.__wbg_ptr)>>>0}Nu(){const II=sI.Ahd8(this.__wbg_ptr);if(II[1])throw pI(II[0])}XT(II,LI){const eI=sI.FTuT(this.__wbg_ptr,II,LI);if(eI[1])throw pI(eI[0])}aT(II){let LI,eI;try{const aI=sI.BHqP(this.__wbg_ptr,II);var AI=aI[0],XI=aI[1];if(aI[3])throw AI=0,XI=0,pI(aI[2]);return LI=AI,eI=XI,uI(AI,XI)}finally{sI.h9N5(LI,eI,1)}}KT(II){return sI.dqlB(this.__wbg_ptr,II)>>>0}ST(II){return sI.q1On(this.__wbg_ptr,II)>>>0}PS(){const II=sI.Ub6o(this.__wbg_ptr);var LI=SI(II[0],II[1]).slice();return sI.h9N5(II[0],4*II[1],4),LI}fT(){return 0!==sI.Ii2c(this.__wbg_ptr)}constructor(II,LI,eI,AI,XI,aI){const SI=hI(II,sI.f4Y4,sI.FSpd),fI=WI,uI=BI(LI,sI.f4Y4),yI=WI,TI=function(II,LI){const eI=LI(8*II.length,8)>>>0;return GI().set(II,eI/8),WI=II.length,eI}(eI,sI.f4Y4),HI=WI,vI=BI(AI,sI.f4Y4),cI=WI,JI=BI(XI,sI.f4Y4),zI=WI,dI=sI.xHit(SI,fI,uI,yI,TI,HI,vI,cI,JI,zI,aI);if(dI[2])throw pI(dI[1]);return this.__wbg_ptr=dI[0],KI.register(this,this.__wbg_ptr,this),this}GT(){let II,LI;try{const eI=sI.G1O7(this.__wbg_ptr);return II=eI[0],LI=eI[1],uI(eI[0],eI[1])}finally{sI.h9N5(II,LI,1)}}uT(II,LI){const eI=hI(II,sI.f4Y4,sI.FSpd),AI=WI,XI=BI(LI,sI.f4Y4),aI=WI,KI=sI.tPGg(this.__wbg_ptr,eI,AI,XI,aI);if(KI[1])throw pI(KI[0])}yT(){return sI.fCfg(this.__wbg_ptr)>>>0}TT(){return sI.sFhL(this.__wbg_ptr)>>>0}LT(){return sI.vukY(this.__wbg_ptr)>>>0}If(){return sI.TsHg(this.__wbg_ptr)>>>0}warnings(){let II,LI;try{const eI=sI.HI4B(this.__wbg_ptr);return II=eI[0],LI=eI[1],uI(eI[0],eI[1])}finally{sI.h9N5(II,LI,1)}}}function AI(II,LI){const eI=hI(II,sI.f4Y4,sI.FSpd),AI=WI,XI=sI.lsGD(eI,AI,LI);if(XI[1])throw pI(XI[0])}function XI(){sI.Eeiy()}function aI(){return{__proto__:null,aEWH:{__proto__:null,N1o5:function(II,LI){return function(II){JI===cI.length&&cI.push(cI.length+1);const LI=JI;return JI=cI[LI],cI[LI]=II,LI}(Error(uI(II,LI)))},cPZu:function(II,LI){throw new Error(uI(II,LI))},uJqq:function(II,LI){console.error(uI(II,LI))}}}}Symbol.dispose&&(eI.prototype[Symbol.dispose]=eI.prototype.free);const KI="undefined"===typeof FinalizationRegistry?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((II=>sI.eXp5(II,1)));function SI(II,LI){return II>>>=0,TI().subarray(II/4,II/4+LI)}let fI=null;function GI(){return null!==fI&&0!==fI.byteLength||(fI=new Float64Array(sI.memory.buffer)),fI}function uI(II,LI){return function(II,LI){CI+=LI,CI>=dI&&(zI=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0}),zI.decode(),CI=LI);return zI.decode(vI().subarray(II,II+LI))}(II>>>0,LI)}let yI=null;function TI(){return null!==yI&&0!==yI.byteLength||(yI=new Uint32Array(sI.memory.buffer)),yI}let HI=null;function vI(){return null!==HI&&0!==HI.byteLength||(HI=new Uint8Array(sI.memory.buffer)),HI}let cI=new Array(1024).fill(void 0);cI.push(void 0,null,!0,!1);let JI=cI.length;function BI(II,LI){const eI=LI(4*II.length,4)>>>0;return TI().set(II,eI/4),WI=II.length,eI}function hI(II,LI,eI){if(void 0===eI){const eI=wI.encode(II),AI=LI(eI.length,1)>>>0;return vI().subarray(AI,AI+eI.length).set(eI),WI=eI.length,AI}let AI=II.length,XI=LI(AI,1)>>>0;const aI=vI();let KI=0;for(;KI<AI;KI++){const LI=II.charCodeAt(KI);if(LI>127)break;aI[XI+KI]=LI}if(KI!==AI){0!==KI&&(II=II.slice(KI)),XI=eI(XI,AI,AI=KI+3*II.length,1)>>>0;const LI=vI().subarray(XI+KI,XI+AI);KI+=wI.encodeInto(II,LI).written,XI=eI(XI,AI,KI,1)>>>0}return WI=KI,XI}function pI(II){const LI=function(II){return cI[II]}(II);return function(II){II<1028||(cI[II]=JI,JI=II)}(II),LI}let zI=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0});zI.decode();const dI=2146435072;let CI=0;const wI=new TextEncoder;"encodeInto"in wI||(wI.encodeInto=function(II,LI){const eI=wI.encode(II);return LI.set(eI),{read:II.length,written:eI.length}});let mI,UI,sI,WI=0;function FI(II,LI){return UI=II,sI=II.exports,mI=LI,fI=null,yI=null,HI=null,sI.F0gE(),sI}function lI(II){if(void 0!==sI)return sI;void 0!==II&&(Object.getPrototypeOf(II)===Object.prototype?({module:II}=II):console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));const LI=aI();II instanceof WebAssembly.Module||(II=new WebAssembly.Module(II));return FI(new WebAssembly.Instance(II,LI),II)}async function nI(II){if(void 0!==sI)return sI;void 0!==II&&(Object.getPrototypeOf(II)===Object.prototype?({module_or_path:II}=II):console.warn("using deprecated parameters for the initialization function; pass a single object instead"));const LI=aI();("string"===typeof II||"function"===typeof Request&&II instanceof Request||"function"===typeof URL&&II instanceof URL)&&(II=fetch(II));const{instance:eI,module:AI}=await async function(II,LI){if("function"===typeof Response&&II instanceof Response){if(!II.ok)throw new Error(`failed to fetch Wasm: ${II.status} ${II.statusText} fetching \'${II.url}\'`);if("function"===typeof WebAssembly.instantiateStreaming)try{return await WebAssembly.instantiateStreaming(II,LI)}catch(eI){if(!function(II){switch(II){case"basic":case"cors":case"default":return!0}return!1}(II.type)||"application/wasm"===II.headers.get("Content-Type"))throw eI;console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\\n",eI)}const AI=await II.arrayBuffer();return await WebAssembly.instantiate(AI,LI)}{const eI=await WebAssembly.instantiate(II,LI);return eI instanceof WebAssembly.Instance?{instance:eI,module:II}:eI}}(await II,LI);return FI(eI,AI)}let DI=null,OI=null;function MI(II){if(null!==OI)throw OI;if(null===DI)try{const{memory:eI}=lI({module:II});DI={wasm:LI,memory:eI}}catch(eI){throw OI=function(II,LI){return new Error(`${II}: ${LI instanceof Error?`${LI.name}: ${LI.message}`:String(LI)}`,{cause:LI})}("instantiate",eI),OI}return DI}function NI(II){return II instanceof Error?II.message:String(II)}const ZI=0,jI=1,QI=2,iI=3,VI=4;Error;function EI(II){return`the texture module didn\'t load (${NI(II)})`}function xI(II){return""===II?[]:II.split("\\0")}const YI=self;let rI=null,RI=null,qI=ZI,tI=0;function gI(II){const LI=performance.now();var eI,AI;(II!==qI||LI-tI>=1e3)&&(qI=II,tI=LI,YI.postMessage({type:"progress",stage:II,wasmBytes:null!==(eI=null===(AI=RI)||void 0===AI?void 0:AI.buffer.byteLength)&&void 0!==eI?eI:0}))}const{FileReaderSync:PI}=self;function bI(II){return(new PI).readAsDataURL(new Blob([II],{type:"image/png"}))}function kI(II,LI){YI.postMessage({type:"sheet",sheet:II,pixels:LI},[LI.buffer])}function oI(II){let LI;gI(jI);try{LI=MI(II.module)}catch(KI){return void YI.postMessage({type:"failed",reason:EI(KI),moduleLoad:!0})}RI=LI.memory,gI(QI);const{assets:eI,layerCap:AI,warnings:XI,generator:aI}=function(II,LI,eI,AI,XI,aI,KI){var SI;const{wasm:fI,memory:GI}=II,{strings:uI,blocks:yI,numbers:TI,index:HI,armour:vI}=LI,cI=new fI.SL(uI,yI,TI,HI,vI,eI),JI=AI.sources.map((II=>(null===aI||void 0===aI||aI(QI),cI.me(II)))),BI=new Uint32Array(2*AI.sourceOfName.length);for(const[WI,FI]of AI.sourceOfName.entries())BI[2*WI]=WI,BI[2*WI+1]=JI[FI];cI.uT(AI.names,BI),null===aI||void 0===aI||aI(iI),cI.XT(XI,null!==(SI=null===KI||void 0===KI?void 0:KI.layers)&&void 0!==SI?SI:0),null===aI||void 0===aI||aI(VI);const hI={};for(const[WI,FI]of xI(cI.GT()).entries())null===aI||void 0===aI||aI(VI),hI[FI]=cI.aT(WI);const pI={},zI=cI.We(),dI=new Map;for(const[WI,FI]of xI(cI.le()).entries()){const II=zI[WI];dI.has(II)||(null===aI||void 0===aI||aI(VI),dI.set(II,cI.aT(II))),pI[FI]=dI.get(II)}cI.EG();const CI=Array.from(cI.PS()),wI=[],mI=[],UI=(II,LI)=>new Uint8ClampedArray(GI.buffer,II,LI).slice();if(KI){for(let II=0;II<CI.length;II++)null===aI||void 0===aI||aI(VI),cI.BG(II),cI.xf(),wI.push(KI.dataUrl(new Uint8Array(GI.buffer,cI.LT(),cI.TT()))),KI.onSheet(II,UI(cI.If(),cI.yT()));cI.sy()}const sI=cI.AT();for(let WI=sI;WI<sI+cI.fA();WI++)null===aI||void 0===aI||aI(VI),wI.push(cI.aT(WI)),mI.push(UI(cI.ST(WI),cI.KT(WI)));return{assets:{rotatedBlockTextures:hI,animatedBlockTextures:pI,blockAtlasArr:wI,blockAtlasPixels:mI,armourAtlas:cI.aT(cI.re()),imagesPerAtlas:CI,blockAtlasWidth:cI.ES()},layerCap:cI.fT()?XI:0,warnings:cI.warnings(),generator:cI}}(LI,II.inputs,II.isDefaultPack,{sources:II.sources,names:II.names,sourceOfName:II.sourceOfName},II.maxLayerWidth,gI,II.sheetLayers>0?{layers:II.sheetLayers,onSheet:kI,dataUrl:bI}:void 0);rI=aI,YI.postMessage({type:"required",assets:eI,layerCap:AI,warnings:XI},eI.blockAtlasPixels.map((II=>II.buffer)))}self.onmessageerror=()=>{YI.postMessage({type:"failed",reason:"the request couldn\'t be deserialised"})},self.onmessage=II=>{let{data:LI}=II;try{"required"===LI.type?oI(LI):function(){if(!rI)throw new Error("No required assets to follow");const{colours:II,warnings:LI}=function(II){return II.Nu(),{colours:{blocks:II.Za(),counts:II.TS(),values:II.US()},warnings:II.warnings()}}(rI);YI.postMessage({type:"optional",...II,warnings:LI},[II.counts.buffer,II.values.buffer])}()}catch(eI){const II=NI(eI),LI=eI instanceof WebAssembly.RuntimeError?`wasm trapped (${II})`:II;YI.postMessage({type:"failed",reason:LI,stack:eI instanceof Error?eI.stack:void 0})}}})();', "Worker", void 0, eI.p + "generation.worker.211c2f6e.worker.js")
    }
    var fI = eI(3263),
      GI = eI(41455),
      uI = eI(10110);
    let yI = null;

    function TI() {
      return yI ??= (async () => (0, GI.e)((() => (0, fI.z)(new URL(new URL(new eI.U(eI(41464)).href, globalThis.location?.href).href), (0, uI.b)("bloxd_wasm_textures", "optional")))))().catch((II => {
        throw function(II, LI) {
          return new Error(`${II}: ${LI instanceof Error?`${LI.name}: ${LI.message}`:String(LI)}`, {
            cause: LI
          })
        }((0, fI.B)(II), II)
      })), yI
    }
    var HI = eI(3261),
      vI = (eI(41434), eI(6072), eI(6070));
    eI(2337), eI(41442), eI(41447);
    eI(977);

    function cI() {
      return "undefined" === typeof WebAssembly
    }
    var JI = eI(6086),
      BI = eI(6079),
      hI = eI(6053);

    function pI(II) {
      return "" === II ? [] : II.split("\0")
    }

    function zI(II) {
      if ("" !== II)
        for (const LI of II.split("\n")) console.error(LI)
    }

    function dI(II, LI) {
      return async function(II, LI) {
        const eI = Object.keys(II),
          AI = [],
          XI = new Map,
          aI = new Uint32Array(eI.length);
        for (const [KI, SI] of eI.entries()) {
          const {
            url: LI
          } = II[SI];
          XI.has(LI) || (XI.set(LI, AI.length), AI.push(LI)), aI[KI] = XI.get(LI)
        }
        return {
          sources: await LI(AI),
          names: eI.join("\0"),
          sourceOfName: aI
        }
      }(II, (async II => {
        const eI = await async function(II, LI) {
          const eI = new AbortController,
            AI = () => {
              eI.abort()
            };
          LI.addEventListener("abort", AI);
          try {
            const LI = await Promise.all(II.map((async II => {
              try {
                const LI = await fetch(II, {
                  signal: eI.signal
                });
                if (!LI.ok) throw new Error(`HTTP ${LI.status}`);
                return [II, await LI.blob()]
              } catch (LI) {
                throw eI.abort(), new JI.n(JI.k.Fetch, `fetching ${II} failed: ${(0,BI.f)(LI)}`)
              }
            })));
            return new Map(LI)
          } finally {
            LI.removeEventListener("abort", AI)
          }
        }(II.filter((II => !II.startsWith("data:"))), LI);
        return Promise.all(II.map((II => {
          var LI;
          return (0, hI.h)(null !== (LI = eI.get(II)) && void 0 !== LI ? LI : II)
        })))
      }))
    }

    function CI(II, LI) {
      const eI = JI.n.from(II, LI ? JI.k.Optional : JI.k.Error);
      return eI.code !== JI.k.Fetch && eI.code !== JI.k.Error && (0, vI.g)(eI.message), eI
    }

    function wI(II) {
      return II.message ? new Error(`the texture worker failed: ${II.message}`) : new JI.n(JI.k.Load, "the texture worker failed to start")
    }
    class mI {
      constructor(II) {
        this.worker = II, this.failure = void 0, this.abandonStep = null, II.addEventListener("error", (II => {
          II.preventDefault(), this.failure ??= wI(II)
        }))
      }
      static async generateRequired(II, LI, eI, aI) {
        let KI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : JI.d,
          fI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        const GI = function() {
          if (cI()) return "this browser has no WebAssembly";
          const II = (0, HI.m)();
          return "compile" === II || "instantiate" === II ? `the core wasm didn't load here (${(0,HI.d)()})` : null
        }();
        if (null !== GI) throw CI(new JI.n(JI.k.Load, GI), !1);
        let uI;
        const yI = new AbortController;
        try {
          uI = new mI(function() {
            try {
              return new SI
            } catch (II) {
              throw new JI.n(JI.k.Load, `the texture worker failed to start: ${(0,BI.f)(II)}`)
            }
          }());
          const GI = TI().catch((II => {
              throw new JI.n(JI.k.Load, function(II) {
                return `the texture module didn't load (${(0,BI.f)(II)})`
              }(II))
            })),
            HI = (async () => {
              const aI = function(II, LI, eI) {
                const AI = [],
                  XI = new Map,
                  aI = II => {
                    let LI = XI.get(II);
                    return void 0 === LI && (LI = AI.length, AI.push(II), XI.set(II, LI)), LI
                  },
                  KI = [],
                  SI = [],
                  fI = new Map,
                  GI = (II, LI) => {
                    const eI = "object" === typeof II && null !== II && "animTextures" in II ? II.animTextures : void 0;
                    if (!Array.isArray(eI) || !eI.every((II => "string" === typeof II))) throw new Error(`Block ${LI} has textureInfo the encoding doesn't cover`);
                    KI.push(eI.length, ...eI.map(aI))
                  };
                let uI = 0;
                for (const HI in II) {
                  const LI = II[HI];
                  KI.push(aI(HI));
                  const eI = (LI.transTex ? 1 : 0) | (LI.HT ? 2 : 0) | (LI.particlesIgnoreBlack ? 4 : 0),
                    AI = "string" === typeof LI.itemTexture ? aI(LI.itemTexture) : 4294967295,
                    XI = `${eI},${AI}`,
                    yI = LI.textureInfo,
                    TI = fI.get(yI);
                  if ((null === TI || void 0 === TI ? void 0 : TI.fields) !== XI)
                    if (fI.set(yI, {
                        entry: uI++,
                        fields: XI
                      }), KI.push(1, eI, AI), "string" === typeof yI) KI.push(1, aI(yI));
                    else if (Array.isArray(yI)) {
                    KI.push(3, yI.length);
                    for (const II of yI) "string" === typeof II ? KI.push(0, aI(II)) : "number" === typeof II ? (KI.push(2, SI.length), SI.push(II)) : (KI.push(1), GI(II, HI))
                  } else yI ? (KI.push(2), GI(yI, HI)) : KI.push(0);
                  else KI.push(0, TI.entry), uI++
                }
                const yI = [];
                for (const HI in LI) yI.push(aI(HI), LI[HI]);
                const TI = new Uint32Array(eI.map(aI));
                return {
                  strings: AI.join("\0"),
                  blocks: new Uint32Array(KI),
                  numbers: new Float64Array(SI),
                  index: new Uint32Array(yI),
                  armour: TI
                }
              }(II, LI, AI.f.map(XI.c));
              return {
                inputs: aI,
                sources: await dI(eI, yI.signal)
              }
            })(),
            [vI, {
              inputs: cI,
              sources: hI
            }] = await Promise.all([GI, HI]),
            pI = [cI.blocks.buffer, cI.numbers.buffer, cI.index.buffer, cI.armour.buffer, hI.sourceOfName.buffer];
          for (const II of hI.sources) pI.push(II.buffer);
          const CI = [],
            {
              assets: wI,
              layerCap: UI,
              warnings: sI
            } = await uI.request({
              type: "required",
              module: vI,
              inputs: cI,
              isDefaultPack: aI,
              maxLayerWidth: KI,
              sheetLayers: fI,
              ...hI
            }, pI, ((II, LI) => {
              CI[II] = LI
            }));
          return fI > 0 && (wI.blockAtlasPixels = function(II, LI) {
            const eI = [];
            for (let AI = 0; AI < LI; AI++) {
              const XI = II[AI];
              if (void 0 === XI) throw new Error(`the texture worker's sheet ${AI} of ${LI} didn't arrive`);
              eI.push(XI)
            }
            return eI
          }(CI, wI.imagesPerAtlas.length)), zI(sI), {
            assets: wI,
            layerCap: UI,
            worker: uI
          }
        } catch (hI) {
          var vI;
          throw yI.abort(), null === (vI = uI) || void 0 === vI || vI.terminate(), CI(hI, !1)
        }
      }
      async generateOptional() {
        let II;
        try {
          II = await this.request({
            type: "optional"
          }, [])
        } catch (LI) {
          throw CI(LI, !0)
        } finally {
          this.terminate()
        }
        return zI(II.warnings),
          function(II) {
            let {
              blocks: LI,
              counts: eI,
              values: AI
            } = II;
            const XI = {};
            let aI = 0;
            for (const [KI, SI] of pI(LI).entries()) {
              const II = [];
              for (let LI = 0; LI < eI[KI]; LI++, aI += 3) II.push([AI[aI], AI[aI + 1], AI[aI + 2]]);
              XI[SI] = II
            }
            return XI
          }(II)
      }
      terminate() {
        var II;
        this.worker.terminate(), null === (II = this.abandonStep) || void 0 === II || II.call(this)
      }
      request(II, LI, eI) {
        return new Promise(((AI, XI) => {
          if (void 0 !== this.failure) return void XI(this.failure);
          let aI = JI.p.None,
            KI = 0,
            SI = null;
          const fI = () => {
            var II;
            null === (II = SI) || void 0 === II || II.stop(), this.abandonStep = null, this.worker.onmessage = null, this.worker.onerror = null, this.worker.onmessageerror = null
          };
          this.abandonStep = () => {
            fI(), XI(new Error("the texture worker was terminated"))
          }, this.worker.onmessage = LI => {
            let {
              data: GI
            } = LI;
            var uI;
            if ("progress" === GI.type) return aI = GI.stage, KI = GI.wasmBytes, void(null === (uI = SI) || void 0 === uI || uI.restart(aI === JI.p.Generating ? JI.g : JI.h));
            "sheet" === GI.type && eI ? eI(GI.sheet, GI.pixels) : (fI(), "failed" === GI.type ? XI(GI.moduleLoad ? new JI.n(JI.k.Load, GI.reason) : function(II, LI) {
              let {
                reason: eI,
                stack: AI
              } = II;
              const XI = new Error(UI(eI, LI));
              void 0 !== AI && (XI.stack = AI);
              return XI
            }(GI, KI)) : GI.type !== II.type ? XI(new Error(`the texture worker answered ${GI.type} to ${II.type}`)) : AI(GI))
          }, this.worker.onerror = II => {
            fI(), XI(wI(II))
          }, this.worker.onmessageerror = () => {
            fI(), XI(new Error("the texture worker's answer couldn't be read"))
          };
          try {
            this.worker.postMessage(II, LI), SI = (0, JI.q)((() => {
              fI();
              const LI = new JI.n("required" === II.type ? `${JI.k.Stalled}${aI}` : JI.k.Optional, UI("the texture worker stopped responding", KI));
              XI(LI)
            }))
          } catch (GI) {
            fI(), XI(GI)
          }
        }))
      }
    }

    function UI(II, LI) {
      return LI > 0 ? `${II}, its module's memory ${Math.round(LI/2**20)} MiB` : II
    }
  },
  41442: (II, LI, eI) => {
    eI.d(LI, {
      c: () => AI,
      g: () => XI,
      i: () => aI
    });
    const AI = 1024,
      XI = 1024 * AI;

    function aI(II) {
      return (II / XI).toFixed(1)
    }
  },
  41447: (II, LI, eI) => {
    eI.d(LI, {
      b: () => SI,
      c: () => aI,
      f: () => GI
    });
    var AI = eI(10);
    const XI = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function aI(II) {
      if (II instanceof WebAssembly.RuntimeError) return !0;
      const LI = II instanceof Error ? II.stack : void 0;
      return "string" === typeof LI && XI.test(LI)
    }
    const KI = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function SI(II) {
      var LI;
      let eI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(II instanceof Error) || !KI.test(II.message)) return {};
      if (!("detached" in eI)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, AI.P)(null === (LI = (0, AI.J)(eI, "detached")) || void 0 === LI ? void 0 : LI.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const fI = 500;

    function GI(II) {
      let LI = "[object Object]";
      try {
        LI = String(II)
      } catch {}
      if ("[object Object]" !== LI) return LI;
      try {
        var eI, AI;
        return null !== (eI = null === (AI = JSON.stringify(II)) || void 0 === AI ? void 0 : AI.slice(0, fI)) && void 0 !== eI ? eI : LI
      } catch {
        return LI
      }
    }
  },
  41428: II => {
    II.exports = function(II, LI, eI, AI) {
      var XI = self || window;
      try {
        try {
          var aI;
          try {
            aI = new XI.Blob([II])
          } catch (GI) {
            (aI = new(XI.BlobBuilder || XI.WebKitBlobBuilder || XI.MozBlobBuilder || XI.MSBlobBuilder)).append(II), aI = aI.getBlob()
          }
          var KI = XI.URL || XI.webkitURL,
            SI = KI.createObjectURL(aI),
            fI = new XI[LI](SI, eI);
          return KI.revokeObjectURL(SI), fI
        } catch (GI) {
          return new XI[LI]("data:application/javascript,".concat(encodeURIComponent(II)), eI)
        }
      } catch (GI) {
        if (!AI) throw Error("Inline worker is not supported");
        return new XI[LI](AI, eI)
      }
    }
  },
  41464: (II, LI, eI) => {
    II.exports = eI.p + "static/media/bloxd_wasm_textures_bg.18745d4b44e351f8b357.wasm"
  },
  41455: (II, LI, eI) => {
    eI.d(LI, {
      e: () => fI,
      h: () => GI,
      j: () => uI,
      l: () => aI
    });
    var AI = eI(3275);
    let XI = null;

    function aI() {
      if (null === XI) {
        const II = (0, AI.e)((II => {
          II()
        }));
        XI = {
          core: II,
          optional: II
        }
      }
    }

    function KI(II) {
      return (0, AI.e)((LI => {
        const eI = () => {
          LI()
        };
        (0, AI.n)(II, eI, eI)
      }))
    }

    function SI(II, LI) {
      return (0, AI.e)(((eI, XI) => {
        const aI = () => {
          let II;
          try {
            II = LI()
          } catch (aI) {
            return void XI(aI)
          }(0, AI.n)(II, eI, XI)
        };
        (0, AI.n)(II, aI, aI)
      }))
    }

    function fI(II) {
      if (null === XI) return II();
      const LI = SI(XI.core, II);
      return XI.core = KI(LI), LI
    }

    function GI(II) {
      if (null === XI) return II();
      const LI = XI.optional,
        eI = SI((0, AI.e)((II => {
          const eI = () => {
              II()
            },
            aI = () => {
              (0, AI.n)((0, AI.e)((II => {
                const LI = () => {
                  const eI = XI?.core;
                  if (void 0 === eI) return void II();
                  const aI = () => {
                    XI?.core === eI ? II() : LI()
                  };
                  (0, AI.n)(eI, aI, aI)
                };
                LI()
              })), eI, eI)
            };
          (0, AI.n)(LI, aI, aI)
        })), II);
      return XI.optional = KI(eI), eI
    }

    function uI() {
      return null !== XI
    }
  },
  10110: (II, LI, eI) => {
    eI.d(LI, {
      b: () => KI
    });
    var AI = eI(3263);
    const XI = {
      bloxd_wasm: () => "41ae748d997eb95d68b16644fe095d771e5af79406b90bcfbe0c7739217aadea",
      bloxd_wasm_client: () => "4f05507a3163c9064c5390a99f1eed9c8e3ed6cad54e97c8366cbe58ef8eefc7",
      bloxd_wasm_workers: () => "216cb6ea49d65edf1573b2acb70e83ac98f4893ec6d868f83766d49b97b514bc",
      bloxd_wasm_models: () => "ce3f20827477061bd38e91919f31f69ddf5f63954c1bb5a71862be113d24ca48",
      bloxd_wasm_webgpu: () => "215b9fce81f96f024a3e02e474d85a82191dc3d53b0a04c05587d30973d69c5e",
      bloxd_wasm_webgl: () => "aa9b1155bcfef1821d46a4c5ed09c54531e8ce0f35fa697681ac06e0069e9498",
      bloxd_wasm_webgl1: () => "1d97cb9a46c78d80f3988de9e33db874bbd2f7cd537f2b9410e45296355854e4",
      bloxd_wasm_replay: () => "d5a85dd719e2785bcaba0f10922dd299af9daf6a6b09b2f1bb256d398ae4063b",
      bloxd_wasm_recorder: () => "9d99761186d18cc043e759de6804b6dc855cb707add0965578ad185706893632",
      bloxd_wasm_anim: () => "6f849d9c182c0faa0be396880417f5e7c4a2bfce458771d023d8e2f35abddcd6",
      bloxd_wasm_textures: () => "b6a16d90710ed98f0b18fdc4649b0217140e4edf8c7ece8b5e55185a590f7024",
      bloxd_wasm_shader_pack: () => "80947b7b0efa3c4d5c4968979c77c82288f6c3c1804f29e66d000b365e44bb13"
    };
    var aI = eI(7475);

    function KI(II, LI) {
      const eI = Object.prototype.hasOwnProperty.call(XI, II) ? XI[II]() : void 0;
      if (void 0 !== eI) return {
        sha256: eI,
        onMismatch: () => {
          (0, aI.o)(II, LI)
        },
        onReloaded: () => {
          (0, aI.o)(II, "reload")
        }
      };
      throw new AI.j(`${II} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);