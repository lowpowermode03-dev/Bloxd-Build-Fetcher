export const id = 205;
export const ids = [205, 306];
export const modules = {
  42304: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      CAPPED_COUNTS_VISIT_CAP: () => kD,
      reportCappedWasmFailure: () => nD,
      reportUncappedWasmFailure: () => vD,
      reportWasmCrash: () => mD,
      reportWasmFailure: () => TD
    });
    var cD = aD(2536);

    function mD(DD) {
      (0, cD.reportClientError)("wasm_load", DD.message, DD.code)
    }
    const kD = cD.MAX_ERRORS_PER_VISIT - 4;

    function TD(DD, ED, aD, mD) {
      (0, cD.reportClientError)(DD, ED, aD, !1, cD.MAX_ERRORS_PER_VISIT, {
        context: mD
      })
    }

    function vD(DD, ED, aD, mD) {
      (0, cD.reportClientError)(DD, ED, aD, !1, 1 / 0, {
        context: mD
      })
    }

    function nD(DD, ED, aD, mD) {
      (0, cD.reportClientError)(DD, ED, aD, !1, kD, {
        context: mD
      })
    }
  },
  42296: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      WasmTextureWorker: () => PD
    });
    var cD = aD(421),
      mD = aD(6856),
      kD = aD(42301),
      TD = aD.n(kD);

    function vD() {
      return TD()('(()=>{var DD={d:(ED,aD)=>{for(var cD in aD)DD.o(aD,cD)&&!DD.o(ED,cD)&&Object.defineProperty(ED,cD,{enumerable:!0,get:aD[cD]})},o:(DD,ED)=>Object.prototype.hasOwnProperty.call(DD,ED),r:DD=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(DD,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(DD,"__esModule",{value:!0})}},ED={};DD.r(ED),DD.d(ED,{ID:()=>aD,FD:()=>cD,default:()=>QD,initSync:()=>HD,HD:()=>mD});class aD{__destroy_into_raw(){const DD=this.__wbg_ptr;return this.__wbg_ptr=0,TD.unregister(this),DD}free(){const DD=this.__destroy_into_raw();GD.a7Ap(DD,0)}HE(DD){const ED=function(DD,ED){const aD=ED(1*DD.length,1)>>>0;return CD().set(DD,aD/1),tD=DD.length,aD}(DD,GD.irLC),aD=tD;return GD.m10G(this.__wbg_ptr,ED,aD)>>>0}BE(){const DD=GD.SJqr(this.__wbg_ptr);var ED=vD(DD[0],DD[1]).slice();return GD.ThFJ(DD[0],4*DD[1],4),ED}Za(){let DD,ED;try{const aD=GD.Ha7V(this.__wbg_ptr);return DD=aD[0],ED=aD[1],ID(aD[0],aD[1])}finally{GD.ThFJ(DD,ED,1)}}ac(){return GD.EpSI(this.__wbg_ptr)>>>0}cc(){return GD.joxe(this.__wbg_ptr)>>>0}ec(){let DD,ED;try{const aD=GD.fG9v(this.__wbg_ptr);return DD=aD[0],ED=aD[1],ID(aD[0],aD[1])}finally{GD.ThFJ(DD,ED,1)}}BT(){const DD=GD.UAls(this.__wbg_ptr);var ED=vD(DD[0],DD[1]).slice();return GD.ThFJ(DD[0],4*DD[1],4),ED}LT(){const DD=GD.yQHp(this.__wbg_ptr);var ED,aD,cD=(ED=DD[0],aD=DD[1],ED>>>=0,sD().subarray(ED/8,ED/8+aD)).slice();return GD.ThFJ(DD[0],8*DD[1],8),cD}In(){return GD.YgkU(this.__wbg_ptr)>>>0}ns(DD){const ED=GD.Xnme(this.__wbg_ptr,DD);if(ED[1])throw bD(ED[0])}us(){GD.w4h1(this.__wbg_ptr)}fs(){GD.Wfm9(this.__wbg_ptr)}On(){const DD=GD.ytCi(this.__wbg_ptr);if(DD[1])throw bD(DD[0])}sy(){return GD.bk1d(this.__wbg_ptr)>>>0}As(){const DD=GD.kcD3(this.__wbg_ptr);if(DD[1])throw bD(DD[0])}Ky(DD,ED){const aD=GD.pFV9(this.__wbg_ptr,DD,ED);if(aD[1])throw bD(aD[0])}Hy(DD){let ED,aD;try{const kD=GD.tkhN(this.__wbg_ptr,DD);var cD=kD[0],mD=kD[1];if(kD[3])throw cD=0,mD=0,bD(kD[2]);return ED=cD,aD=mD,ID(cD,mD)}finally{GD.ThFJ(ED,aD,1)}}Qy(DD){return GD.wO8h(this.__wbg_ptr,DD)>>>0}qy(DD){return GD.eTmD(this.__wbg_ptr,DD)>>>0}en(){const DD=GD.a4cJ(this.__wbg_ptr);var ED=vD(DD[0],DD[1]).slice();return GD.ThFJ(DD[0],4*DD[1],4),ED}Jy(){return 0!==GD.HNUq(this.__wbg_ptr)}constructor(DD,ED,aD,cD,mD,kD){const vD=eD(DD,GD.irLC,GD.XjBx),nD=tD,ID=VD(ED,GD.irLC),uD=tD,yD=function(DD,ED){const aD=ED(8*DD.length,8)>>>0;return sD().set(DD,aD/8),tD=DD.length,aD}(aD,GD.irLC),SD=tD,CD=VD(cD,GD.irLC),FD=tD,jD=VD(mD,GD.irLC),WD=tD,wD=GD.ys3v(vD,nD,ID,uD,yD,SD,CD,FD,jD,WD,kD);if(wD[2])throw bD(wD[1]);return this.__wbg_ptr=wD[0],TD.register(this,this.__wbg_ptr,this),this}Ry(){let DD,ED;try{const aD=GD.j7ck(this.__wbg_ptr);return DD=aD[0],ED=aD[1],ID(aD[0],aD[1])}finally{GD.ThFJ(DD,ED,1)}}Xy(DD,ED){const aD=eD(DD,GD.irLC,GD.XjBx),cD=tD,mD=VD(ED,GD.irLC),kD=tD,TD=GD.QAYT(this.__wbg_ptr,aD,cD,mD,kD);if(TD[1])throw bD(TD[0])}oy(){return GD.VdN7(this.__wbg_ptr)>>>0}Ly(){return GD.I4ir(this.__wbg_ptr)>>>0}Nu(){return GD.Tc4w(this.__wbg_ptr)>>>0}fn(){return GD.uxPy(this.__wbg_ptr)>>>0}warnings(){let DD,ED;try{const aD=GD.P0EM(this.__wbg_ptr);return DD=aD[0],ED=aD[1],ID(aD[0],aD[1])}finally{GD.ThFJ(DD,ED,1)}}}function cD(DD,ED){const aD=eD(DD,GD.irLC,GD.XjBx),cD=tD,mD=GD.MZFa(aD,cD,ED);if(mD[1])throw bD(mD[0])}function mD(){GD.pRwP()}function kD(){return{__proto__:null,ZAVA:{__proto__:null,gLQG:function(DD,ED){return function(DD){jD===FD.length&&FD.push(FD.length+1);const ED=jD;return jD=FD[ED],FD[ED]=DD,ED}(Error(ID(DD,ED)))},Ggbt:function(DD,ED){throw new Error(ID(DD,ED))},iqXI:function(DD,ED){console.error(ID(DD,ED))}}}}Symbol.dispose&&(aD.prototype[Symbol.dispose]=aD.prototype.free);const TD="undefined"===typeof FinalizationRegistry?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((DD=>GD.a7Ap(DD,1)));function vD(DD,ED){return DD>>>=0,yD().subarray(DD/4,DD/4+ED)}let nD=null;function sD(){return null!==nD&&0!==nD.byteLength||(nD=new Float64Array(GD.memory.buffer)),nD}function ID(DD,ED){return function(DD,ED){MD+=ED,MD>=wD&&(WD=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0}),WD.decode(),MD=ED);return WD.decode(CD().subarray(DD,DD+ED))}(DD>>>0,ED)}let uD=null;function yD(){return null!==uD&&0!==uD.byteLength||(uD=new Uint32Array(GD.memory.buffer)),uD}let SD=null;function CD(){return null!==SD&&0!==SD.byteLength||(SD=new Uint8Array(GD.memory.buffer)),SD}let FD=new Array(1024).fill(void 0);FD.push(void 0,null,!0,!1);let jD=FD.length;function VD(DD,ED){const aD=ED(4*DD.length,4)>>>0;return yD().set(DD,aD/4),tD=DD.length,aD}function eD(DD,ED,aD){if(void 0===aD){const aD=AD.encode(DD),cD=ED(aD.length,1)>>>0;return CD().subarray(cD,cD+aD.length).set(aD),tD=aD.length,cD}let cD=DD.length,mD=ED(cD,1)>>>0;const kD=CD();let TD=0;for(;TD<cD;TD++){const ED=DD.charCodeAt(TD);if(ED>127)break;kD[mD+TD]=ED}if(TD!==cD){0!==TD&&(DD=DD.slice(TD)),mD=aD(mD,cD,cD=TD+3*DD.length,1)>>>0;const ED=CD().subarray(mD+TD,mD+cD);TD+=AD.encodeInto(DD,ED).written,mD=aD(mD,cD,TD,1)>>>0}return tD=TD,mD}function bD(DD){const ED=function(DD){return FD[DD]}(DD);return function(DD){DD<1028||(FD[DD]=jD,jD=DD)}(DD),ED}let WD=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0});WD.decode();const wD=2146435072;let MD=0;const AD=new TextEncoder;"encodeInto"in AD||(AD.encodeInto=function(DD,ED){const aD=AD.encode(DD);return ED.set(aD),{read:DD.length,written:aD.length}});let PD,ND,GD,tD=0;function KD(DD,ED){return ND=DD,GD=DD.exports,PD=ED,nD=null,uD=null,SD=null,GD.f6IP(),GD}function HD(DD){if(void 0!==GD)return GD;void 0!==DD&&(Object.getPrototypeOf(DD)===Object.prototype?({module:DD}=DD):console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));const ED=kD();DD instanceof WebAssembly.Module||(DD=new WebAssembly.Module(DD));return KD(new WebAssembly.Instance(DD,ED),DD)}async function QD(DD){if(void 0!==GD)return GD;void 0!==DD&&(Object.getPrototypeOf(DD)===Object.prototype?({module_or_path:DD}=DD):console.warn("using deprecated parameters for the initialization function; pass a single object instead"));const ED=kD();("string"===typeof DD||"function"===typeof Request&&DD instanceof Request||"function"===typeof URL&&DD instanceof URL)&&(DD=fetch(DD));const{instance:aD,module:cD}=await async function(DD,ED){if("function"===typeof Response&&DD instanceof Response){if(!DD.ok)throw new Error(`failed to fetch Wasm: ${DD.status} ${DD.statusText} fetching \'${DD.url}\'`);if("function"===typeof WebAssembly.instantiateStreaming)try{return await WebAssembly.instantiateStreaming(DD,ED)}catch(aD){if(!function(DD){switch(DD){case"basic":case"cors":case"default":return!0}return!1}(DD.type)||"application/wasm"===DD.headers.get("Content-Type"))throw aD;console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\\n",aD)}const cD=await DD.arrayBuffer();return await WebAssembly.instantiate(cD,ED)}{const aD=await WebAssembly.instantiate(DD,ED);return aD instanceof WebAssembly.Instance?{instance:aD,module:DD}:aD}}(await DD,ED);return KD(aD,cD)}let rD=null,qD=null;function BD(DD){if(null!==qD)throw qD;if(null===rD)try{const{memory:aD}=HD({module:DD});rD={wasm:ED,memory:aD}}catch(aD){throw qD=function(DD,ED){return new Error(`${DD}: ${ED instanceof Error?`${ED.name}: ${ED.message}`:String(ED)}`,{cause:ED})}("instantiate",aD),qD}return rD}function JD(DD){return DD instanceof Error?DD.message:String(DD)}const RD=0,XD=1,oD=2,LD=3,xD=4;Error;function iD(DD){return`the texture module didn\'t load (${JD(DD)})`}function zD(DD){return""===DD?[]:DD.split("\\0")}const fD=self;let lD=null,hD=null,YD=RD,UD=0;function pD(DD){const ED=performance.now();var aD,cD;(DD!==YD||ED-UD>=1e3)&&(YD=DD,UD=ED,fD.postMessage({type:"progress",stage:DD,wasmBytes:null!==(aD=null===(cD=hD)||void 0===cD?void 0:cD.buffer.byteLength)&&void 0!==aD?aD:0}))}const{FileReaderSync:gD}=self;function ZD(DD){return(new gD).readAsDataURL(new Blob([DD],{type:"image/png"}))}function OD(DD,ED){fD.postMessage({type:"sheet",sheet:DD,pixels:ED},[ED.buffer])}function dD(DD){let ED;pD(XD);try{ED=BD(DD.module)}catch(TD){return void fD.postMessage({type:"failed",reason:iD(TD),moduleLoad:!0})}hD=ED.memory,pD(oD);const{assets:aD,layerCap:cD,warnings:mD,generator:kD}=function(DD,ED,aD,cD,mD,kD,TD){var vD;const{wasm:nD,memory:sD}=DD,{strings:ID,blocks:uD,numbers:yD,index:SD,armour:CD}=ED,FD=new nD.ID(ID,uD,yD,SD,CD,aD),jD=cD.sources.map((DD=>(null===kD||void 0===kD||kD(oD),FD.HE(DD)))),VD=new Uint32Array(2*cD.sourceOfName.length);for(const[tD,KD]of cD.sourceOfName.entries())VD[2*tD]=tD,VD[2*tD+1]=jD[KD];FD.Xy(cD.names,VD),null===kD||void 0===kD||kD(LD),FD.Ky(mD,null!==(vD=null===TD||void 0===TD?void 0:TD.layers)&&void 0!==vD?vD:0),null===kD||void 0===kD||kD(xD);const eD={};for(const[tD,KD]of zD(FD.Ry()).entries())null===kD||void 0===kD||kD(xD),eD[KD]=FD.Hy(tD);const bD={},WD=FD.BE(),wD=new Map;for(const[tD,KD]of zD(FD.Za()).entries()){const DD=WD[tD];wD.has(DD)||(null===kD||void 0===kD||kD(xD),wD.set(DD,FD.Hy(DD))),bD[KD]=wD.get(DD)}FD.us();const MD=Array.from(FD.en()),AD=[],PD=[],ND=(DD,ED)=>new Uint8ClampedArray(sD.buffer,DD,ED).slice();if(TD){for(let DD=0;DD<MD.length;DD++)null===kD||void 0===kD||kD(xD),FD.ns(DD),FD.On(),AD.push(TD.dataUrl(new Uint8Array(sD.buffer,FD.Nu(),FD.Ly()))),TD.onSheet(DD,ND(FD.fn(),FD.oy()));FD.fs()}const GD=FD.sy();for(let tD=GD;tD<GD+FD.cc();tD++)null===kD||void 0===kD||kD(xD),AD.push(FD.Hy(tD)),PD.push(ND(FD.qy(tD),FD.Qy(tD)));return{assets:{rotatedBlockTextures:eD,animatedBlockTextures:bD,blockAtlasArr:AD,blockAtlasPixels:PD,armourAtlas:FD.Hy(FD.ac()),imagesPerAtlas:MD,blockAtlasWidth:FD.In()},layerCap:FD.Jy()?mD:0,warnings:FD.warnings(),generator:FD}}(ED,DD.inputs,DD.isDefaultPack,{sources:DD.sources,names:DD.names,sourceOfName:DD.sourceOfName},DD.maxLayerWidth,pD,DD.sheetLayers>0?{layers:DD.sheetLayers,onSheet:OD,dataUrl:ZD}:void 0);lD=kD,fD.postMessage({type:"required",assets:aD,layerCap:cD,warnings:mD},aD.blockAtlasPixels.map((DD=>DD.buffer)))}self.onmessageerror=()=>{fD.postMessage({type:"failed",reason:"the request couldn\'t be deserialised"})},self.onmessage=DD=>{let{data:ED}=DD;try{"required"===ED.type?dD(ED):function(){if(!lD)throw new Error("No required assets to follow");const{colours:DD,warnings:ED}=function(DD){return DD.As(),{colours:{blocks:DD.ec(),counts:DD.BT(),values:DD.LT()},warnings:DD.warnings()}}(lD);fD.postMessage({type:"optional",...DD,warnings:ED},[DD.counts.buffer,DD.values.buffer])}()}catch(aD){const DD=JD(aD),ED=aD instanceof WebAssembly.RuntimeError?`wasm trapped (${DD})`:DD;fD.postMessage({type:"failed",reason:ED,stack:aD instanceof Error?aD.stack:void 0})}}})();', "Worker", void 0, aD.p + "generation.worker.d11b6cec.worker.js")
    }
    var nD = aD(4148),
      sD = aD(42315),
      ID = aD(11092);
    let uD = null;

    function yD() {
      return uD ??= (async () => (0, sD.c)((() => (0, nD.B)(new URL(new URL(new aD.U(aD(42319)).href, globalThis.location?.href).href), (0, ID.b)("bloxd_wasm_textures", "optional")))))().catch((DD => {
        throw function(DD, ED) {
          return new Error(`${DD}: ${ED instanceof Error?`${ED.name}: ${ED.message}`:String(ED)}`, {
            cause: ED
          })
        }((0, nD.G)(DD), DD)
      })), uD
    }
    var SD = aD(4146),
      CD = (aD(42304), aD(6922), aD(6914));
    aD(2536), aD(42308), aD(42313);
    aD(967);

    function FD() {
      return "undefined" === typeof WebAssembly
    }
    var jD = aD(6930),
      VD = aD(6924),
      eD = aD(6896);

    function bD(DD) {
      return "" === DD ? [] : DD.split("\0")
    }

    function WD(DD) {
      if ("" !== DD)
        for (const ED of DD.split("\n")) console.error(ED)
    }

    function wD(DD, ED) {
      return async function(DD, ED) {
        const aD = Object.keys(DD),
          cD = [],
          mD = new Map,
          kD = new Uint32Array(aD.length);
        for (const [TD, vD] of aD.entries()) {
          const {
            url: ED
          } = DD[vD];
          mD.has(ED) || (mD.set(ED, cD.length), cD.push(ED)), kD[TD] = mD.get(ED)
        }
        return {
          sources: await ED(cD),
          names: aD.join("\0"),
          sourceOfName: kD
        }
      }(DD, (async DD => {
        const aD = await async function(DD, ED) {
          const aD = new AbortController,
            cD = () => {
              aD.abort()
            };
          ED.addEventListener("abort", cD);
          try {
            const ED = await Promise.all(DD.map((async DD => {
              try {
                const ED = await fetch(DD, {
                  signal: aD.signal
                });
                if (!ED.ok) throw new Error(`HTTP ${ED.status}`);
                return [DD, await ED.blob()]
              } catch (ED) {
                throw aD.abort(), new jD.k(jD.j.Fetch, `fetching ${DD} failed: ${(0,VD.d)(ED)}`)
              }
            })));
            return new Map(ED)
          } finally {
            ED.removeEventListener("abort", cD)
          }
        }(DD.filter((DD => !DD.startsWith("data:"))), ED);
        return Promise.all(DD.map((DD => {
          var ED;
          return (0, eD.f)(null !== (ED = aD.get(DD)) && void 0 !== ED ? ED : DD)
        })))
      }))
    }

    function MD(DD, ED) {
      const aD = jD.k.from(DD, ED ? jD.j.Optional : jD.j.Error);
      return aD.code !== jD.j.Fetch && aD.code !== jD.j.Error && (0, CD.e)(aD.message), aD
    }

    function AD(DD) {
      return DD.message ? new Error(`the texture worker failed: ${DD.message}`) : new jD.k(jD.j.Load, "the texture worker failed to start")
    }
    class PD {
      constructor(DD) {
        this.worker = DD, this.failure = void 0, this.abandonStep = null, DD.addEventListener("error", (DD => {
          DD.preventDefault(), this.failure ??= AD(DD)
        }))
      }
      static async generateRequired(DD, ED, aD, kD) {
        let TD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : jD.d,
          nD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        const sD = function() {
          if (FD()) return "this browser has no WebAssembly";
          const DD = (0, SD.o)();
          return "compile" === DD || "instantiate" === DD ? `the core wasm didn't load here (${(0,SD.e)()})` : null
        }();
        if (null !== sD) throw MD(new jD.k(jD.j.Load, sD), !1);
        let ID;
        const uD = new AbortController;
        try {
          ID = new PD(function() {
            try {
              return new vD
            } catch (DD) {
              throw new jD.k(jD.j.Load, `the texture worker failed to start: ${(0,VD.d)(DD)}`)
            }
          }());
          const sD = yD().catch((DD => {
              throw new jD.k(jD.j.Load, function(DD) {
                return `the texture module didn't load (${(0,VD.d)(DD)})`
              }(DD))
            })),
            SD = (async () => {
              const kD = function(DD, ED, aD) {
                const cD = [],
                  mD = new Map,
                  kD = DD => {
                    let ED = mD.get(DD);
                    return void 0 === ED && (ED = cD.length, cD.push(DD), mD.set(DD, ED)), ED
                  },
                  TD = [],
                  vD = [],
                  nD = new Map,
                  sD = (DD, ED) => {
                    const aD = "object" === typeof DD && null !== DD && "animTextures" in DD ? DD.animTextures : void 0;
                    if (!Array.isArray(aD) || !aD.every((DD => "string" === typeof DD))) throw new Error(`Block ${ED} has textureInfo the encoding doesn't cover`);
                    TD.push(aD.length, ...aD.map(kD))
                  };
                let ID = 0;
                for (const SD in DD) {
                  const ED = DD[SD];
                  TD.push(kD(SD));
                  const aD = (ED.transTex ? 1 : 0) | (ED.xy ? 2 : 0) | (ED.particlesIgnoreBlack ? 4 : 0),
                    cD = "string" === typeof ED.itemTexture ? kD(ED.itemTexture) : 4294967295,
                    mD = `${aD},${cD}`,
                    uD = ED.textureInfo,
                    yD = nD.get(uD);
                  if ((null === yD || void 0 === yD ? void 0 : yD.fields) !== mD)
                    if (nD.set(uD, {
                        entry: ID++,
                        fields: mD
                      }), TD.push(1, aD, cD), "string" === typeof uD) TD.push(1, kD(uD));
                    else if (Array.isArray(uD)) {
                    TD.push(3, uD.length);
                    for (const DD of uD) "string" === typeof DD ? TD.push(0, kD(DD)) : "number" === typeof DD ? (TD.push(2, vD.length), vD.push(DD)) : (TD.push(1), sD(DD, SD))
                  } else uD ? (TD.push(2), sD(uD, SD)) : TD.push(0);
                  else TD.push(0, yD.entry), ID++
                }
                const uD = [];
                for (const SD in ED) uD.push(kD(SD), ED[SD]);
                const yD = new Uint32Array(aD.map(kD));
                return {
                  strings: cD.join("\0"),
                  blocks: new Uint32Array(TD),
                  numbers: new Float64Array(vD),
                  index: new Uint32Array(uD),
                  armour: yD
                }
              }(DD, ED, cD.i.map(mD.b));
              return {
                inputs: kD,
                sources: await wD(aD, uD.signal)
              }
            })(),
            [CD, {
              inputs: FD,
              sources: eD
            }] = await Promise.all([sD, SD]),
            bD = [FD.blocks.buffer, FD.numbers.buffer, FD.index.buffer, FD.armour.buffer, eD.sourceOfName.buffer];
          for (const DD of eD.sources) bD.push(DD.buffer);
          const MD = [],
            {
              assets: AD,
              layerCap: ND,
              warnings: GD
            } = await ID.request({
              type: "required",
              module: CD,
              inputs: FD,
              isDefaultPack: kD,
              maxLayerWidth: TD,
              sheetLayers: nD,
              ...eD
            }, bD, ((DD, ED) => {
              MD[DD] = ED
            }));
          return nD > 0 && (AD.blockAtlasPixels = function(DD, ED) {
            const aD = [];
            for (let cD = 0; cD < ED; cD++) {
              const mD = DD[cD];
              if (void 0 === mD) throw new Error(`the texture worker's sheet ${cD} of ${ED} didn't arrive`);
              aD.push(mD)
            }
            return aD
          }(MD, AD.imagesPerAtlas.length)), WD(GD), {
            assets: AD,
            layerCap: ND,
            worker: ID
          }
        } catch (eD) {
          var CD;
          throw uD.abort(), null === (CD = ID) || void 0 === CD || CD.terminate(), MD(eD, !1)
        }
      }
      async generateOptional() {
        let DD;
        try {
          DD = await this.request({
            type: "optional"
          }, [])
        } catch (ED) {
          throw MD(ED, !0)
        } finally {
          this.terminate()
        }
        return WD(DD.warnings),
          function(DD) {
            let {
              blocks: ED,
              counts: aD,
              values: cD
            } = DD;
            const mD = {};
            let kD = 0;
            for (const [TD, vD] of bD(ED).entries()) {
              const DD = [];
              for (let ED = 0; ED < aD[TD]; ED++, kD += 3) DD.push([cD[kD], cD[kD + 1], cD[kD + 2]]);
              mD[vD] = DD
            }
            return mD
          }(DD)
      }
      terminate() {
        var DD;
        this.worker.terminate(), null === (DD = this.abandonStep) || void 0 === DD || DD.call(this)
      }
      request(DD, ED, aD) {
        return new Promise(((cD, mD) => {
          if (void 0 !== this.failure) return void mD(this.failure);
          let kD = jD.n.None,
            TD = 0,
            vD = null;
          const nD = () => {
            var DD;
            null === (DD = vD) || void 0 === DD || DD.stop(), this.abandonStep = null, this.worker.onmessage = null, this.worker.onerror = null, this.worker.onmessageerror = null
          };
          this.abandonStep = () => {
            nD(), mD(new Error("the texture worker was terminated"))
          }, this.worker.onmessage = ED => {
            let {
              data: sD
            } = ED;
            var ID;
            if ("progress" === sD.type) return kD = sD.stage, TD = sD.wasmBytes, void(null === (ID = vD) || void 0 === ID || ID.restart(kD === jD.n.Generating ? jD.f : jD.h));
            "sheet" === sD.type && aD ? aD(sD.sheet, sD.pixels) : (nD(), "failed" === sD.type ? mD(sD.moduleLoad ? new jD.k(jD.j.Load, sD.reason) : function(DD, ED) {
              let {
                reason: aD,
                stack: cD
              } = DD;
              const mD = new Error(ND(aD, ED));
              void 0 !== cD && (mD.stack = cD);
              return mD
            }(sD, TD)) : sD.type !== DD.type ? mD(new Error(`the texture worker answered ${sD.type} to ${DD.type}`)) : cD(sD))
          }, this.worker.onerror = DD => {
            nD(), mD(AD(DD))
          }, this.worker.onmessageerror = () => {
            nD(), mD(new Error("the texture worker's answer couldn't be read"))
          };
          try {
            this.worker.postMessage(DD, ED), vD = (0, jD.o)((() => {
              nD();
              const ED = new jD.k("required" === DD.type ? `${jD.j.Stalled}${kD}` : jD.j.Optional, ND("the texture worker stopped responding", TD));
              mD(ED)
            }))
          } catch (sD) {
            nD(), mD(sD)
          }
        }))
      }
    }

    function ND(DD, ED) {
      return ED > 0 ? `${DD}, its module's memory ${Math.round(ED/2**20)} MiB` : DD
    }
  },
  42308: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => cD,
      e: () => mD,
      g: () => kD
    });
    const cD = 1024,
      mD = 1024 * cD;

    function kD(DD) {
      return (DD / mD).toFixed(1)
    }
  },
  42313: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => vD,
      e: () => kD,
      g: () => sD
    });
    var cD = aD(10);
    const mD = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function kD(DD) {
      if (DD instanceof WebAssembly.RuntimeError) return !0;
      const ED = DD instanceof Error ? DD.stack : void 0;
      return "string" === typeof ED && mD.test(ED)
    }
    const TD = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function vD(DD) {
      var ED;
      let aD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(DD instanceof Error) || !TD.test(DD.message)) return {};
      if (!("detached" in aD)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, cD.Z)(null === (ED = (0, cD.P)(aD, "detached")) || void 0 === ED ? void 0 : ED.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const nD = 500;

    function sD(DD) {
      let ED = "[object Object]";
      try {
        ED = String(DD)
      } catch {}
      if ("[object Object]" !== ED) return ED;
      try {
        var aD, cD;
        return null !== (aD = null === (cD = JSON.stringify(DD)) || void 0 === cD ? void 0 : cD.slice(0, nD)) && void 0 !== aD ? aD : ED
      } catch {
        return ED
      }
    }
  },
  42301: DD => {
    DD.exports = function(DD, ED, aD, cD) {
      var mD = self || window;
      try {
        try {
          var kD;
          try {
            kD = new mD.Blob([DD])
          } catch (sD) {
            (kD = new(mD.BlobBuilder || mD.WebKitBlobBuilder || mD.MozBlobBuilder || mD.MSBlobBuilder)).append(DD), kD = kD.getBlob()
          }
          var TD = mD.URL || mD.webkitURL,
            vD = TD.createObjectURL(kD),
            nD = new mD[ED](vD, aD);
          return TD.revokeObjectURL(vD), nD
        } catch (sD) {
          return new mD[ED]("data:application/javascript,".concat(encodeURIComponent(DD)), aD)
        }
      } catch (sD) {
        if (!cD) throw Error("Inline worker is not supported");
        return new mD[ED](cD, aD)
      }
    }
  },
  42319: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/bloxd_wasm_textures_bg.af5dea797fb6aebbe064.wasm"
  },
  42315: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => nD,
      d: () => sD,
      h: () => ID,
      j: () => kD
    });
    var cD = aD(4159);
    let mD = null;

    function kD() {
      if (null === mD) {
        const DD = (0, cD.k)((DD => {
          DD()
        }));
        mD = {
          core: DD,
          optional: DD
        }
      }
    }

    function TD(DD) {
      return (0, cD.k)((ED => {
        const aD = () => {
          ED()
        };
        (0, cD.x)(DD, aD, aD)
      }))
    }

    function vD(DD, ED) {
      return (0, cD.k)(((aD, mD) => {
        const kD = () => {
          let DD;
          try {
            DD = ED()
          } catch (kD) {
            return void mD(kD)
          }(0, cD.x)(DD, aD, mD)
        };
        (0, cD.x)(DD, kD, kD)
      }))
    }

    function nD(DD) {
      if (null === mD) return DD();
      const ED = vD(mD.core, DD);
      return mD.core = TD(ED), ED
    }

    function sD(DD) {
      if (null === mD) return DD();
      const ED = mD.optional,
        aD = vD((0, cD.k)((DD => {
          const aD = () => {
              DD()
            },
            kD = () => {
              (0, cD.x)((0, cD.k)((DD => {
                const ED = () => {
                  const aD = mD?.core;
                  if (void 0 === aD) return void DD();
                  const kD = () => {
                    mD?.core === aD ? DD() : ED()
                  };
                  (0, cD.x)(aD, kD, kD)
                };
                ED()
              })), aD, aD)
            };
          (0, cD.x)(ED, kD, kD)
        })), DD);
      return mD.optional = TD(aD), aD
    }

    function ID() {
      return null !== mD
    }
  },
  11092: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => TD
    });
    var cD = aD(4148);
    const mD = {
      bloxd_wasm: () => "4adc6065524a0f9df2e30f3527c378babb19cd1a55bb2a16c74d01fc36467b93",
      bloxd_wasm_client: () => "fc9ba608b47dc766dcd569af78dea02115fea001a561ce9ecc370f28482c7670",
      bloxd_wasm_workers: () => "78a1a921fbf02f1f055c1b9ffad64f03ff57dd5503cb92b2030b5a5b71c7fc39",
      bloxd_wasm_models: () => "f02f6efefe166b105b14703bc7b7121c17e2a0e3551a75baccedfbde36821347",
      bloxd_wasm_webgpu: () => "6f5a16d000d186a166ebd6d9055ef9c9a044e81fdf498c454b247c1ad6547bd6",
      bloxd_wasm_webgl: () => "562bbed69e78db26a6e11349dcb7d655ac377f432065dcf4ad75e3102ed36136",
      bloxd_wasm_webgl1: () => "36160bac5cb3b628d835195cbadb8136c32c40f23b5becd3ed6d0f3cec97e9ba",
      bloxd_wasm_replay: () => "a2b1f67a47e2d1146eb05ca44923cb8fbeb26b11472f786f45967e92786f5120",
      bloxd_wasm_recorder: () => "046ccdd3271a25b186df344e1976c24478a9ef764dda1ab30916da3019f83c1f",
      bloxd_wasm_anim: () => "8c71bf769aae552c30a42bbab819ce38da539fa97e11dd9535d2ad133dbd28b7",
      bloxd_wasm_textures: () => "f894455c37ed3aac8f9cfc24d48b3d8adf68986133173e80e4e94f457ceea79c",
      bloxd_wasm_shader_pack: () => "347d37600f35091f39375138d14b5bcbd4ec1f3cc6a6c26637a0010fc06197d2"
    };
    var kD = aD(8279);

    function TD(DD, ED) {
      const aD = Object.prototype.hasOwnProperty.call(mD, DD) ? mD[DD]() : void 0;
      if (void 0 !== aD) return {
        sha256: aD,
        onMismatch: () => {
          (0, kD.o)(DD, ED)
        },
        onReloaded: () => {
          (0, kD.o)(DD, "reload")
        }
      };
      throw new cD.g(`${DD} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);