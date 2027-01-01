export const id = 206;
export const ids = [206, 307];
export const modules = {
  42275: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      CAPPED_COUNTS_VISIT_CAP: () => cC,
      reportCappedWasmFailure: () => kC,
      reportUncappedWasmFailure: () => yC,
      reportWasmCrash: () => wC,
      reportWasmFailure: () => gC
    });
    var IC = zC(2511);

    function wC(CC) {
      (0, IC.reportClientError)("wasm_load", CC.message, CC.code)
    }
    const cC = IC.MAX_ERRORS_PER_VISIT - 4;

    function gC(CC, FC, zC, wC) {
      (0, IC.reportClientError)(CC, FC, zC, !1, IC.MAX_ERRORS_PER_VISIT, {
        context: wC
      })
    }

    function yC(CC, FC, zC, wC) {
      (0, IC.reportClientError)(CC, FC, zC, !1, 1 / 0, {
        context: wC
      })
    }

    function kC(CC, FC, zC, wC) {
      (0, IC.reportClientError)(CC, FC, zC, !1, cC, {
        context: wC
      })
    }
  },
  42265: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      WasmTextureWorker: () => QC
    });
    var IC = zC(460),
      wC = zC(6998),
      cC = zC(42269),
      gC = zC.n(cC);

    function yC() {
      return gC()('(()=>{var CC={d:(FC,zC)=>{for(var IC in zC)CC.o(zC,IC)&&!CC.o(FC,IC)&&Object.defineProperty(FC,IC,{enumerable:!0,get:zC[IC]})},o:(CC,FC)=>Object.prototype.hasOwnProperty.call(CC,FC),r:CC=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(CC,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(CC,"__esModule",{value:!0})}},FC={};CC.r(FC),CC.d(FC,{GC:()=>zC,EC:()=>IC,default:()=>TC,initSync:()=>hC,LC:()=>wC});class zC{__destroy_into_raw(){const CC=this.__wbg_ptr;return this.__wbg_ptr=0,gC.unregister(this),CC}free(){const CC=this.__destroy_into_raw();DC.hdiB(CC,0)}AC(CC){const FC=WC(CC,DC.SEuC),zC=uC;return DC.M5mh(this.__wbg_ptr,FC,zC)>>>0}sw(){const CC=DC.IOHm(this.__wbg_ptr);var FC=vC(CC[0],CC[1]).slice();return DC.e4wQ(CC[0],4*CC[1],4),FC}cc(){let CC,FC;try{const zC=DC.UmlW(this.__wbg_ptr);return CC=zC[0],FC=zC[1],MC(zC[0],zC[1])}finally{DC.e4wQ(CC,FC,1)}}ac(){return DC.zZLr(this.__wbg_ptr)>>>0}ec(){return DC.qPYe(this.__wbg_ptr)>>>0}wg(){let CC,FC;try{const zC=DC.r4Xr(this.__wbg_ptr);return CC=zC[0],FC=zC[1],MC(zC[0],zC[1])}finally{DC.e4wQ(CC,FC,1)}}eg(){const CC=DC.gmck(this.__wbg_ptr);var FC=vC(CC[0],CC[1]).slice();return DC.e4wQ(CC[0],4*CC[1],4),FC}sy(){const CC=DC.wMxc(this.__wbg_ptr);var FC=GC(CC[0],CC[1]).slice();return DC.e4wQ(CC[0],8*CC[1],8),FC}EG(){return DC.DBWr(this.__wbg_ptr)>>>0}fn(CC){const FC=DC.acDw(this.__wbg_ptr,CC);if(FC[1])throw HC(FC[0])}Pn(){DC.BrEM(this.__wbg_ptr)}Vn(){DC.NBuW(this.__wbg_ptr)}In(){const CC=DC.tOUl(this.__wbg_ptr);if(CC[1])throw HC(CC[0])}Rn(){return DC.HlF7(this.__wbg_ptr)>>>0}Wn(){const CC=DC.TVla(this.__wbg_ptr);if(CC[1])throw HC(CC[0])}On(CC,FC){const zC=DC.gGUb(this.__wbg_ptr,CC,FC);if(zC[1])throw HC(zC[0])}bn(CC){let FC,zC;try{const cC=DC.iE1F(this.__wbg_ptr,CC);var IC=cC[0],wC=cC[1];if(cC[3])throw IC=0,wC=0,HC(cC[2]);return FC=IC,zC=wC,MC(IC,wC)}finally{DC.e4wQ(FC,zC,1)}}xn(CC){return DC.HAvz(this.__wbg_ptr,CC)>>>0}Zn(CC){return DC.eNL1(this.__wbg_ptr,CC)>>>0}BG(){const CC=DC.EvKa(this.__wbg_ptr);var FC=vC(CC[0],CC[1]).slice();return DC.e4wQ(CC[0],4*CC[1],4),FC}En(){return 0!==DC.lWXT(this.__wbg_ptr)}constructor(CC,FC,zC,IC,wC,cC){const yC=aC(CC,DC.SEuC,DC.ihK6),kC=uC,GC=PC(FC,DC.SEuC),vC=uC,pC=VC(zC,DC.SEuC),nC=uC,MC=PC(IC,DC.SEuC),NC=uC,iC=PC(wC,DC.SEuC),tC=uC,JC=DC.q5Eg(yC,kC,GC,vC,pC,nC,MC,NC,iC,tC,cC);if(JC[2])throw HC(JC[1]);return this.__wbg_ptr=JC[0],gC.register(this,this.__wbg_ptr,this),this}Qn(){let CC,FC;try{const zC=DC.Tz4A(this.__wbg_ptr);return CC=zC[0],FC=zC[1],MC(zC[0],zC[1])}finally{DC.e4wQ(CC,FC,1)}}Dn(CC,FC){const zC=aC(CC,DC.SEuC,DC.ihK6),IC=uC,wC=PC(FC,DC.SEuC),cC=uC,gC=DC.wY4I(this.__wbg_ptr,zC,IC,wC,cC);if(gC[1])throw HC(gC[0])}un(){return DC.i53d(this.__wbg_ptr)>>>0}qn(){return DC.AP32(this.__wbg_ptr)>>>0}Hn(){return DC.Ypjh(this.__wbg_ptr)>>>0}op(){return DC.fy4y(this.__wbg_ptr)>>>0}warnings(){let CC,FC;try{const zC=DC.RN2u(this.__wbg_ptr);return CC=zC[0],FC=zC[1],MC(zC[0],zC[1])}finally{DC.e4wQ(CC,FC,1)}}}function IC(CC,FC){const zC=aC(CC,DC.SEuC,DC.ihK6),IC=uC,wC=DC.ggkW(zC,IC,FC);if(wC[1])throw HC(wC[0])}function wC(){DC.Xs9Q()}function cC(){return{__proto__:null,Uxc6:{__proto__:null,HK1j:function(CC,FC){return yC(Error(MC(CC,FC)))},jCcH:function(CC,FC){throw new Error(MC(CC,FC))},leRL:function(CC,FC){console.error(MC(CC,FC))}}}}Symbol.dispose&&(zC.prototype[Symbol.dispose]=zC.prototype.free);const gC="undefined"===typeof FinalizationRegistry?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((CC=>DC.hdiB(CC,1)));function yC(CC){SC===UC.length&&UC.push(UC.length+1);const FC=SC;return SC=UC[FC],UC[FC]=CC,FC}function kC(CC){CC<1028||(UC[CC]=SC,SC=CC)}function GC(CC,FC){return CC>>>=0,nC().subarray(CC/8,CC/8+FC)}function vC(CC,FC){return CC>>>=0,iC().subarray(CC/4,CC/4+FC)}let pC=null;function nC(){return null!==pC&&0!==pC.byteLength||(pC=new Float64Array(DC.memory.buffer)),pC}function MC(CC,FC){return xC(CC>>>0,FC)}let NC=null;function iC(){return null!==NC&&0!==NC.byteLength||(NC=new Uint32Array(DC.memory.buffer)),NC}let tC=null;function JC(){return null!==tC&&0!==tC.byteLength||(tC=new Uint8Array(DC.memory.buffer)),tC}function fC(CC){return UC[CC]}let UC=new Array(1024).fill(void 0);UC.push(void 0,null,!0,!1);let SC=UC.length;function PC(CC,FC){const zC=FC(4*CC.length,4)>>>0;return iC().set(CC,zC/4),uC=CC.length,zC}function WC(CC,FC){const zC=FC(1*CC.length,1)>>>0;return JC().set(CC,zC/1),uC=CC.length,zC}function VC(CC,FC){const zC=FC(8*CC.length,8)>>>0;return nC().set(CC,zC/8),uC=CC.length,zC}function aC(CC,FC,zC){if(void 0===zC){const zC=ZC.encode(CC),IC=FC(zC.length,1)>>>0;return JC().subarray(IC,IC+zC.length).set(zC),uC=zC.length,IC}let IC=CC.length,wC=FC(IC,1)>>>0;const cC=JC();let gC=0;for(;gC<IC;gC++){const FC=CC.charCodeAt(gC);if(FC>127)break;cC[wC+gC]=FC}if(gC!==IC){0!==gC&&(CC=CC.slice(gC)),wC=zC(wC,IC,IC=gC+3*CC.length,1)>>>0;const FC=JC().subarray(wC+gC,wC+IC);gC+=ZC.encodeInto(CC,FC).written,wC=zC(wC,IC,gC,1)>>>0}return uC=gC,wC}function HC(CC){const FC=fC(CC);return kC(CC),FC}let RC=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0});RC.decode();const OC=2146435072;let bC=0;function xC(CC,FC){return bC+=FC,bC>=OC&&(RC=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0}),RC.decode(),bC=FC),RC.decode(JC().subarray(CC,CC+FC))}const ZC=new TextEncoder;"encodeInto"in ZC||(ZC.encodeInto=function(CC,FC){const zC=ZC.encode(CC);return FC.set(zC),{read:CC.length,written:zC.length}});let EC,QC,DC,uC=0;function qC(CC,FC){return QC=CC,DC=CC.exports,EC=FC,pC=null,NC=null,tC=null,DC.dwLO(),DC}async function dC(CC,FC){if("function"===typeof Response&&CC instanceof Response){if(!CC.ok)throw new Error(`failed to fetch Wasm: ${CC.status} ${CC.statusText} fetching \'${CC.url}\'`);if("function"===typeof WebAssembly.instantiateStreaming)try{return await WebAssembly.instantiateStreaming(CC,FC)}catch(zC){if(!function(CC){switch(CC){case"basic":case"cors":case"default":return!0}return!1}(CC.type)||"application/wasm"===CC.headers.get("Content-Type"))throw zC;console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\\n",zC)}const IC=await CC.arrayBuffer();return await WebAssembly.instantiate(IC,FC)}{const zC=await WebAssembly.instantiate(CC,FC);return zC instanceof WebAssembly.Instance?{instance:zC,module:CC}:zC}}function hC(CC){if(void 0!==DC)return DC;void 0!==CC&&(Object.getPrototypeOf(CC)===Object.prototype?({module:CC}=CC):console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));const FC=cC();CC instanceof WebAssembly.Module||(CC=new WebAssembly.Module(CC));return qC(new WebAssembly.Instance(CC,FC),CC)}async function TC(CC){if(void 0!==DC)return DC;void 0!==CC&&(Object.getPrototypeOf(CC)===Object.prototype?({module_or_path:CC}=CC):console.warn("using deprecated parameters for the initialization function; pass a single object instead"));const FC=cC();("string"===typeof CC||"function"===typeof Request&&CC instanceof Request||"function"===typeof URL&&CC instanceof URL)&&(CC=fetch(CC));const{instance:zC,module:IC}=await dC(await CC,FC);return qC(zC,IC)}function BC(CC,FC){return new Error(`${CC}: ${FC instanceof Error?`${FC.name}: ${FC.message}`:String(FC)}`,{cause:FC})}let XC=null,mC=null;function LC(CC){if(null!==mC)throw mC;if(null===XC)try{const{memory:zC}=hC({module:CC});XC={wasm:FC,memory:zC}}catch(zC){throw mC=BC("instantiate",zC),mC}return XC}function lC(CC){return CC instanceof Error?CC.message:String(CC)}const eC=0,sC=1,jC=2,KC=3,YC=4;Error;function rC(CC){return`the texture module didn\'t load (${lC(CC)})`}function AC(CC){return""===CC?[]:CC.split("\\0")}function oC(CC,FC,zC,IC,wC,cC,gC){var yC;const{wasm:kC,memory:GC}=CC,{strings:vC,blocks:pC,numbers:nC,index:MC,armour:NC}=FC,iC=new kC.GC(vC,pC,nC,MC,NC,zC),tC=IC.sources.map((CC=>(null===cC||void 0===cC||cC(jC),iC.AC(CC)))),JC=new Uint32Array(2*IC.sourceOfName.length);for(const[OC,bC]of IC.sourceOfName.entries())JC[2*OC]=OC,JC[2*OC+1]=tC[bC];iC.Dn(IC.names,JC),null===cC||void 0===cC||cC(KC),iC.On(wC,null!==(yC=null===gC||void 0===gC?void 0:gC.layers)&&void 0!==yC?yC:0),null===cC||void 0===cC||cC(YC);const fC={};for(const[OC,bC]of AC(iC.Qn()).entries())null===cC||void 0===cC||cC(YC),fC[bC]=iC.bn(OC);const UC={},SC=iC.sw(),PC=new Map;for(const[OC,bC]of AC(iC.cc()).entries()){const CC=SC[OC];PC.has(CC)||(null===cC||void 0===cC||cC(YC),PC.set(CC,iC.bn(CC))),UC[bC]=PC.get(CC)}iC.Pn();const WC=Array.from(iC.BG()),VC=[],aC=[],HC=(CC,FC)=>new Uint8ClampedArray(GC.buffer,CC,FC).slice();if(gC){for(let CC=0;CC<WC.length;CC++)null===cC||void 0===cC||cC(YC),iC.fn(CC),iC.In(),VC.push(gC.dataUrl(new Uint8Array(GC.buffer,iC.Hn(),iC.qn()))),gC.onSheet(CC,HC(iC.op(),iC.un()));iC.Vn()}const RC=iC.Rn();for(let OC=RC;OC<RC+iC.ec();OC++)null===cC||void 0===cC||cC(YC),VC.push(iC.bn(OC)),aC.push(HC(iC.Zn(OC),iC.xn(OC)));return{assets:{rotatedBlockTextures:fC,animatedBlockTextures:UC,blockAtlasArr:VC,blockAtlasPixels:aC,armourAtlas:iC.bn(iC.ac()),imagesPerAtlas:WC,blockAtlasWidth:iC.EG()},layerCap:iC.En()?wC:0,warnings:iC.warnings(),generator:iC}}function CF(CC){CC.Wn();return{colours:{blocks:CC.wg(),counts:CC.eg(),values:CC.sy()},warnings:CC.warnings()}}const FF=self;let zF=null,IF=null,wF=eC,cF=0;function gF(CC){const FC=performance.now();var zC,IC;(CC!==wF||FC-cF>=1e3)&&(wF=CC,cF=FC,FF.postMessage({type:"progress",stage:CC,wasmBytes:null!==(zC=null===(IC=IF)||void 0===IC?void 0:IC.buffer.byteLength)&&void 0!==zC?zC:0}))}const{FileReaderSync:yF}=self;function kF(CC){return(new yF).readAsDataURL(new Blob([CC],{type:"image/png"}))}function GF(CC,FC){FF.postMessage({type:"sheet",sheet:CC,pixels:FC},[FC.buffer])}function vF(CC){let FC;gF(sC);try{FC=LC(CC.module)}catch(gC){return void FF.postMessage({type:"failed",reason:rC(gC),moduleLoad:!0})}IF=FC.memory,gF(jC);const{assets:zC,layerCap:IC,warnings:wC,generator:cC}=oC(FC,CC.inputs,CC.isDefaultPack,{sources:CC.sources,names:CC.names,sourceOfName:CC.sourceOfName},CC.maxLayerWidth,gF,CC.sheetLayers>0?{layers:CC.sheetLayers,onSheet:GF,dataUrl:kF}:void 0);zF=cC,FF.postMessage({type:"required",assets:zC,layerCap:IC,warnings:wC},zC.blockAtlasPixels.map((CC=>CC.buffer)))}function pF(){if(!zF)throw new Error("No required assets to follow");const{colours:CC,warnings:FC}=CF(zF);FF.postMessage({type:"optional",...CC,warnings:FC},[CC.counts.buffer,CC.values.buffer])}self.onmessageerror=()=>{FF.postMessage({type:"failed",reason:"the request couldn\'t be deserialised"})},self.onmessage=CC=>{let{data:FC}=CC;try{"required"===FC.type?vF(FC):pF()}catch(zC){const CC=lC(zC),FC=zC instanceof WebAssembly.RuntimeError?`wasm trapped (${CC})`:CC;FF.postMessage({type:"failed",reason:FC,stack:zC instanceof Error?zC.stack:void 0})}}})();', "Worker", void 0, zC.p + "generation.worker.5c912385.worker.js")
    }
    var kC = zC(4229),
      GC = zC(42287),
      vC = zC(11352);

    function pC(CC, FC) {
      return new Error(`${CC}: ${FC instanceof Error?`${FC.name}: ${FC.message}`:String(FC)}`, {
        cause: FC
      })
    }
    let nC = null;
    var MC = zC(4226),
      NC = (zC(42275), zC(7044), zC(7039));
    zC(2511), zC(42280), zC(42282);
    zC(1066);

    function iC() {
      return "undefined" === typeof WebAssembly
    }

    function tC() {
      return nC ??= (async () => (0, GC.b)((() => (0, kC.u)(new URL(new URL(new zC.U(zC(42296)).href, globalThis.location?.href).href), (0, vC.e)("bloxd_wasm_textures", "optional")))))().catch((CC => {
        throw pC((0, kC.C)(CC), CC)
      })), nC
    }

    function JC() {
      if (iC()) return "this browser has no WebAssembly";
      const CC = (0, MC.h)();
      return "compile" === CC || "instantiate" === CC ? `the core wasm didn't load here (${(0,MC.c)()})` : null
    }
    var fC = zC(7059),
      UC = zC(7051),
      SC = zC(7027);

    function PC(CC, FC, zC) {
      const IC = [],
        wC = new Map,
        cC = CC => {
          let FC = wC.get(CC);
          return void 0 === FC && (FC = IC.length, IC.push(CC), wC.set(CC, FC)), FC
        },
        gC = [],
        yC = [],
        kC = new Map,
        GC = (CC, FC) => {
          const zC = "object" === typeof CC && null !== CC && "animTextures" in CC ? CC.animTextures : void 0;
          if (!Array.isArray(zC) || !zC.every((CC => "string" === typeof CC))) throw new Error(`Block ${FC} has textureInfo the encoding doesn't cover`);
          gC.push(zC.length, ...zC.map(cC))
        };
      let vC = 0;
      for (const MC in CC) {
        const FC = CC[MC];
        gC.push(cC(MC));
        const zC = (FC.transTex ? 1 : 0) | (FC.dn ? 2 : 0) | (FC.particlesIgnoreBlack ? 4 : 0),
          IC = "string" === typeof FC.itemTexture ? cC(FC.itemTexture) : 4294967295,
          wC = `${zC},${IC}`,
          pC = FC.textureInfo,
          nC = kC.get(pC);
        if ((null === nC || void 0 === nC ? void 0 : nC.fields) !== wC)
          if (kC.set(pC, {
              entry: vC++,
              fields: wC
            }), gC.push(1, zC, IC), "string" === typeof pC) gC.push(1, cC(pC));
          else if (Array.isArray(pC)) {
          gC.push(3, pC.length);
          for (const CC of pC) "string" === typeof CC ? gC.push(0, cC(CC)) : "number" === typeof CC ? (gC.push(2, yC.length), yC.push(CC)) : (gC.push(1), GC(CC, MC))
        } else pC ? (gC.push(2), GC(pC, MC)) : gC.push(0);
        else gC.push(0, nC.entry), vC++
      }
      const pC = [];
      for (const MC in FC) pC.push(cC(MC), FC[MC]);
      const nC = new Uint32Array(zC.map(cC));
      return {
        strings: IC.join("\0"),
        blocks: new Uint32Array(gC),
        numbers: new Float64Array(yC),
        index: new Uint32Array(pC),
        armour: nC
      }
    }

    function WC(CC) {
      return `the texture module didn't load (${(0,UC.g)(CC)})`
    }
    async function VC(CC, FC) {
      const zC = Object.keys(CC),
        IC = [],
        wC = new Map,
        cC = new Uint32Array(zC.length);
      for (const [gC, yC] of zC.entries()) {
        const {
          url: FC
        } = CC[yC];
        wC.has(FC) || (wC.set(FC, IC.length), IC.push(FC)), cC[gC] = wC.get(FC)
      }
      return {
        sources: await FC(IC),
        names: zC.join("\0"),
        sourceOfName: cC
      }
    }

    function aC(CC) {
      return "" === CC ? [] : CC.split("\0")
    }

    function HC(CC) {
      let {
        blocks: FC,
        counts: zC,
        values: IC
      } = CC;
      const wC = {};
      let cC = 0;
      for (const [gC, yC] of aC(FC).entries()) {
        const CC = [];
        for (let FC = 0; FC < zC[gC]; FC++, cC += 3) CC.push([IC[cC], IC[cC + 1], IC[cC + 2]]);
        wC[yC] = CC
      }
      return wC
    }

    function RC(CC) {
      if ("" !== CC)
        for (const FC of CC.split("\n")) console.error(FC)
    }
    async function OC(CC, FC) {
      const zC = new AbortController,
        IC = () => {
          zC.abort()
        };
      FC.addEventListener("abort", IC);
      try {
        const FC = await Promise.all(CC.map((async CC => {
          try {
            const FC = await fetch(CC, {
              signal: zC.signal
            });
            if (!FC.ok) throw new Error(`HTTP ${FC.status}`);
            return [CC, await FC.blob()]
          } catch (FC) {
            throw zC.abort(), new fC.k(fC.h.Fetch, `fetching ${CC} failed: ${(0,UC.g)(FC)}`)
          }
        })));
        return new Map(FC)
      } finally {
        FC.removeEventListener("abort", IC)
      }
    }

    function bC(CC, FC) {
      return VC(CC, (async CC => {
        const zC = await OC(CC.filter((CC => !CC.startsWith("data:"))), FC);
        return Promise.all(CC.map((CC => {
          var FC;
          return (0, SC.i)(null !== (FC = zC.get(CC)) && void 0 !== FC ? FC : CC)
        })))
      }))
    }

    function xC(CC, FC) {
      const zC = fC.k.from(CC, FC ? fC.h.Optional : fC.h.Error);
      return zC.code !== fC.h.Fetch && zC.code !== fC.h.Error && (0, NC.e)(zC.message), zC
    }

    function ZC() {
      try {
        return new yC
      } catch (CC) {
        throw new fC.k(fC.h.Load, `the texture worker failed to start: ${(0,UC.g)(CC)}`)
      }
    }

    function EC(CC) {
      return CC.message ? new Error(`the texture worker failed: ${CC.message}`) : new fC.k(fC.h.Load, "the texture worker failed to start")
    }
    class QC {
      constructor(CC) {
        this.worker = CC, this.failure = void 0, this.abandonStep = null, CC.addEventListener("error", (CC => {
          CC.preventDefault(), this.failure ??= EC(CC)
        }))
      }
      static async generateRequired(CC, FC, zC, cC) {
        let gC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : fC.c,
          yC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        const kC = JC();
        if (null !== kC) throw xC(new fC.k(fC.h.Load, kC), !1);
        let GC;
        const vC = new AbortController;
        try {
          GC = new QC(ZC());
          const kC = tC().catch((CC => {
              throw new fC.k(fC.h.Load, WC(CC))
            })),
            pC = (async () => ({
              inputs: PC(CC, FC, IC.g.map(wC.b)),
              sources: await bC(zC, vC.signal)
            }))(),
            [nC, {
              inputs: MC,
              sources: NC
            }] = await Promise.all([kC, pC]),
            iC = [MC.blocks.buffer, MC.numbers.buffer, MC.index.buffer, MC.armour.buffer, NC.sourceOfName.buffer];
          for (const CC of NC.sources) iC.push(CC.buffer);
          const JC = [],
            {
              assets: UC,
              layerCap: SC,
              warnings: VC
            } = await GC.request({
              type: "required",
              module: nC,
              inputs: MC,
              isDefaultPack: cC,
              maxLayerWidth: gC,
              sheetLayers: yC,
              ...NC
            }, iC, ((CC, FC) => {
              JC[CC] = FC
            }));
          return yC > 0 && (UC.blockAtlasPixels = qC(JC, UC.imagesPerAtlas.length)), RC(VC), {
            assets: UC,
            layerCap: SC,
            worker: GC
          }
        } catch (nC) {
          var pC;
          throw vC.abort(), null === (pC = GC) || void 0 === pC || pC.terminate(), xC(nC, !1)
        }
      }
      async generateOptional() {
        let CC;
        try {
          CC = await this.request({
            type: "optional"
          }, [])
        } catch (FC) {
          throw xC(FC, !0)
        } finally {
          this.terminate()
        }
        return RC(CC.warnings), HC(CC)
      }
      terminate() {
        var CC;
        this.worker.terminate(), null === (CC = this.abandonStep) || void 0 === CC || CC.call(this)
      }
      request(CC, FC, zC) {
        return new Promise(((IC, wC) => {
          if (void 0 !== this.failure) return void wC(this.failure);
          let cC = fC.o.None,
            gC = 0,
            yC = null;
          const kC = () => {
            var CC;
            null === (CC = yC) || void 0 === CC || CC.stop(), this.abandonStep = null, this.worker.onmessage = null, this.worker.onerror = null, this.worker.onmessageerror = null
          };
          this.abandonStep = () => {
            kC(), wC(new Error("the texture worker was terminated"))
          }, this.worker.onmessage = FC => {
            let {
              data: GC
            } = FC;
            var vC;
            if ("progress" === GC.type) return cC = GC.stage, gC = GC.wasmBytes, void(null === (vC = yC) || void 0 === vC || vC.restart(cC === fC.o.Generating ? fC.e : fC.f));
            "sheet" === GC.type && zC ? zC(GC.sheet, GC.pixels) : (kC(), "failed" === GC.type ? wC(GC.moduleLoad ? new fC.k(fC.h.Load, GC.reason) : uC(GC, gC)) : GC.type !== CC.type ? wC(new Error(`the texture worker answered ${GC.type} to ${CC.type}`)) : IC(GC))
          }, this.worker.onerror = CC => {
            kC(), wC(EC(CC))
          }, this.worker.onmessageerror = () => {
            kC(), wC(new Error("the texture worker's answer couldn't be read"))
          };
          try {
            this.worker.postMessage(CC, FC), yC = (0, fC.q)((() => {
              kC();
              const FC = new fC.k("required" === CC.type ? `${fC.h.Stalled}${cC}` : fC.h.Optional, DC("the texture worker stopped responding", gC));
              wC(FC)
            }))
          } catch (GC) {
            kC(), wC(GC)
          }
        }))
      }
    }

    function DC(CC, FC) {
      return FC > 0 ? `${CC}, its module's memory ${Math.round(FC/2**20)} MiB` : CC
    }

    function uC(CC, FC) {
      let {
        reason: zC,
        stack: IC
      } = CC;
      const wC = new Error(DC(zC, FC));
      return void 0 !== IC && (wC.stack = IC), wC
    }

    function qC(CC, FC) {
      const zC = [];
      for (let IC = 0; IC < FC; IC++) {
        const wC = CC[IC];
        if (void 0 === wC) throw new Error(`the texture worker's sheet ${IC} of ${FC} didn't arrive`);
        zC.push(wC)
      }
      return zC
    }
  },
  42280: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => IC,
      d: () => wC,
      g: () => cC
    });
    const IC = 1024,
      wC = 1024 * IC;

    function cC(CC) {
      return (CC / wC).toFixed(1)
    }
  },
  42282: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => yC,
      g: () => cC,
      j: () => GC
    });
    var IC = zC(13);
    const wC = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function cC(CC) {
      if (CC instanceof WebAssembly.RuntimeError) return !0;
      const FC = CC instanceof Error ? CC.stack : void 0;
      return "string" === typeof FC && wC.test(FC)
    }
    const gC = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function yC(CC) {
      var FC;
      let zC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(CC instanceof Error) || !gC.test(CC.message)) return {};
      if (!("detached" in zC)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, IC.R)(null === (FC = (0, IC.J)(zC, "detached")) || void 0 === FC ? void 0 : FC.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const kC = 500;

    function GC(CC) {
      let FC = "[object Object]";
      try {
        FC = String(CC)
      } catch {}
      if ("[object Object]" !== FC) return FC;
      try {
        var zC, IC;
        return null !== (zC = null === (IC = JSON.stringify(CC)) || void 0 === IC ? void 0 : IC.slice(0, kC)) && void 0 !== zC ? zC : FC
      } catch {
        return FC
      }
    }
  },
  42269: CC => {
    CC.exports = function(CC, FC, zC, IC) {
      var wC = self || window;
      try {
        try {
          var cC;
          try {
            cC = new wC.Blob([CC])
          } catch (GC) {
            (cC = new(wC.BlobBuilder || wC.WebKitBlobBuilder || wC.MozBlobBuilder || wC.MSBlobBuilder)).append(CC), cC = cC.getBlob()
          }
          var gC = wC.URL || wC.webkitURL,
            yC = gC.createObjectURL(cC),
            kC = new wC[FC](yC, zC);
          return gC.revokeObjectURL(yC), kC
        } catch (GC) {
          return new wC[FC]("data:application/javascript,".concat(encodeURIComponent(CC)), zC)
        }
      } catch (GC) {
        if (!IC) throw Error("Inline worker is not supported");
        return new wC[FC](IC, zC)
      }
    }
  },
  42296: (CC, FC, zC) => {
    CC.exports = zC.p + "static/media/bloxd_wasm_textures_bg.e6d492938d07c3a63134.wasm"
  },
  42287: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => kC,
      f: () => GC,
      j: () => vC,
      m: () => cC
    });
    var IC = zC(4243);
    let wC = null;

    function cC() {
      if (null === wC) {
        const CC = (0, IC.j)((CC => {
          CC()
        }));
        wC = {
          core: CC,
          optional: CC
        }
      }
    }

    function gC(CC) {
      return (0, IC.j)((FC => {
        const zC = () => {
          FC()
        };
        (0, IC.s)(CC, zC, zC)
      }))
    }

    function yC(CC, FC) {
      return (0, IC.j)(((zC, wC) => {
        const cC = () => {
          let CC;
          try {
            CC = FC()
          } catch (cC) {
            return void wC(cC)
          }(0, IC.s)(CC, zC, wC)
        };
        (0, IC.s)(CC, cC, cC)
      }))
    }

    function kC(CC) {
      if (null === wC) return CC();
      const FC = yC(wC.core, CC);
      return wC.core = gC(FC), FC
    }

    function GC(CC) {
      if (null === wC) return CC();
      const FC = wC.optional,
        zC = yC((0, IC.j)((CC => {
          const zC = () => {
              CC()
            },
            cC = () => {
              (0, IC.s)((0, IC.j)((CC => {
                const FC = () => {
                  const zC = wC?.core;
                  if (void 0 === zC) return void CC();
                  const cC = () => {
                    wC?.core === zC ? CC() : FC()
                  };
                  (0, IC.s)(zC, cC, cC)
                };
                FC()
              })), zC, zC)
            };
          (0, IC.s)(FC, cC, cC)
        })), CC);
      return wC.optional = gC(zC), zC
    }

    function vC() {
      return null !== wC
    }
  },
  11352: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => gC
    });
    var IC = zC(4229);
    const wC = {
      bloxd_wasm: () => "aeeaeaa597b200ee14b600391feefdfa9da87a7e3535dd5c581fa3febfe43892",
      bloxd_wasm_client: () => "d0c1e52cb534ac51de760c990dde6cf5a74244de2e228cc5a3a05c29ef7dc430",
      bloxd_wasm_workers: () => "735ae4efbba45215ea74f42cdb17e3708882aebbca40ff3482932acce2c214d4",
      bloxd_wasm_models: () => "13418edd6d8e412fea48baf002bf5b9b5f1c75cde18a1d14a3cc6edd42113c83",
      bloxd_wasm_webgpu: () => "6204341f4722b299297a9c59c13c483cd650379f51a99545da4beb595f1250ca",
      bloxd_wasm_webgl: () => "98707d5493f3445dec59f4e7027bc66e0ce50fbf4559f3e50680169255dab261",
      bloxd_wasm_webgl1: () => "3e314163de91428b6236f0ce05d724bc446277b69c37113f8c5ef85c6740f4fb",
      bloxd_wasm_replay: () => "16b9a0b5fa0f19299fb41e5dc8f94f75946b903b9f187d0a3aaf507fb916817b",
      bloxd_wasm_recorder: () => "b296d003195b9603696cca9cfa7792818833d76adff504076e1a92a0cfde6d74",
      bloxd_wasm_anim: () => "07b8e182a189145d76dcf96b16afcc52898db48deac969917376a188e0db4ef4",
      bloxd_wasm_textures: () => "6c5ff4a856f656f6ebe588cba1c900a1c2b004962dc0488747674013958f0528",
      bloxd_wasm_shader_pack: () => "634cb6fc7731215775dc40383dc153328ca9487336512a3f152da895bac9207a"
    };
    var cC = zC(8458);

    function gC(CC, FC) {
      const zC = Object.prototype.hasOwnProperty.call(wC, CC) ? wC[CC]() : void 0;
      if (void 0 !== zC) return {
        sha256: zC,
        onMismatch: () => {
          (0, cC.o)(CC, FC)
        },
        onReloaded: () => {
          (0, cC.o)(CC, "reload")
        }
      };
      throw new IC.f(`${CC} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);