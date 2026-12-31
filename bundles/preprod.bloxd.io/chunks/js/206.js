export const id = 206;
export const ids = [206, 307];
export const modules = {
  42512: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      CAPPED_COUNTS_VISIT_CAP: () => XU,
      reportCappedWasmFailure: () => sU,
      reportUncappedWasmFailure: () => HU,
      reportWasmCrash: () => cU,
      reportWasmFailure: () => dU
    });
    var EU = aU(2526);

    function cU(UU) {
      (0, EU.reportClientError)("wasm_load", UU.message, UU.code)
    }
    const XU = EU.MAX_ERRORS_PER_VISIT - 4;

    function dU(UU, pU, aU, cU) {
      (0, EU.reportClientError)(UU, pU, aU, !1, EU.MAX_ERRORS_PER_VISIT, {
        context: cU
      })
    }

    function HU(UU, pU, aU, cU) {
      (0, EU.reportClientError)(UU, pU, aU, !1, 1 / 0, {
        context: cU
      })
    }

    function sU(UU, pU, aU, cU) {
      (0, EU.reportClientError)(UU, pU, aU, !1, XU, {
        context: cU
      })
    }
  },
  42506: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      WasmTextureWorker: () => BU
    });
    var EU = aU(438),
      cU = aU(6992),
      XU = aU(42508),
      dU = aU.n(XU);

    function HU() {
      return dU()('(()=>{var UU={d:(pU,aU)=>{for(var EU in aU)UU.o(aU,EU)&&!UU.o(pU,EU)&&Object.defineProperty(pU,EU,{enumerable:!0,get:aU[EU]})},o:(UU,pU)=>Object.prototype.hasOwnProperty.call(UU,pU),r:UU=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(UU,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(UU,"__esModule",{value:!0})}},pU={};UU.r(pU),UU.d(pU,{op:()=>aU,Za:()=>EU,default:()=>SU,initSync:()=>GU,HE:()=>cU});class aU{__destroy_into_raw(){const UU=this.__wbg_ptr;return this.__wbg_ptr=0,dU.unregister(this),UU}free(){const UU=this.__destroy_into_raw();uU.tqeh(UU,0)}BE(UU){const pU=WU(UU,uU.eD81),aU=YU;return uU.vFUD(this.__wbg_ptr,pU,aU)>>>0}ac(){const UU=uU.ACnQ(this.__wbg_ptr);var pU=DU(UU[0],UU[1]).slice();return uU.oNjO(UU[0],4*UU[1],4),pU}cc(){let UU,pU;try{const aU=uU.Kmoc(this.__wbg_ptr);return UU=aU[0],pU=aU[1],nU(aU[0],aU[1])}finally{uU.oNjO(UU,pU,1)}}ec(){return uU.N6S4(this.__wbg_ptr)>>>0}td(){return uU.DhgS(this.__wbg_ptr)>>>0}md(){let UU,pU;try{const aU=uU.GWAP(this.__wbg_ptr);return UU=aU[0],pU=aU[1],nU(aU[0],aU[1])}finally{uU.oNjO(UU,pU,1)}}MH(){const UU=uU.E6XT(this.__wbg_ptr);var pU=DU(UU[0],UU[1]).slice();return uU.oNjO(UU[0],4*UU[1],4),pU}LH(){const UU=uU.gieD(this.__wbg_ptr);var pU=hU(UU[0],UU[1]).slice();return uU.oNjO(UU[0],8*UU[1],8),pU}As(){return uU.ATfj(this.__wbg_ptr)>>>0}th(UU){const pU=uU.X1QM(this.__wbg_ptr,UU);if(pU[1])throw RU(pU[0])}oh(){uU.aGGq(this.__wbg_ptr)}FD(){uU.P9sS(this.__wbg_ptr)}us(){const UU=uU.YKMy(this.__wbg_ptr);if(UU[1])throw RU(UU[0])}fA(){return uU.ar2A(this.__wbg_ptr)>>>0}HD(){const UU=uU.xTrJ(this.__wbg_ptr);if(UU[1])throw RU(UU[0])}RA(UU,pU){const aU=uU.rasE(this.__wbg_ptr,UU,pU);if(aU[1])throw RU(aU[0])}FA(UU){let pU,aU;try{const XU=uU.Uprp(this.__wbg_ptr,UU);var EU=XU[0],cU=XU[1];if(XU[3])throw EU=0,cU=0,RU(XU[2]);return pU=EU,aU=cU,nU(EU,cU)}finally{uU.oNjO(pU,aU,1)}}PA(UU){return uU.m8K0(this.__wbg_ptr,UU)>>>0}IA(UU){return uU.T1GK(this.__wbg_ptr,UU)>>>0}ns(){const UU=uU.f0aY(this.__wbg_ptr);var pU=DU(UU[0],UU[1]).slice();return uU.oNjO(UU[0],4*UU[1],4),pU}ZA(){return 0!==uU.j2y5(this.__wbg_ptr)}constructor(UU,pU,aU,EU,cU,XU){const HU=lU(UU,uU.eD81,uU.NoHM),sU=YU,hU=fU(pU,uU.eD81),DU=YU,vU=qU(aU,uU.eD81),AU=YU,nU=fU(EU,uU.eD81),MU=YU,KU=fU(cU,uU.eD81),VU=YU,bU=uU.zfPO(HU,sU,hU,DU,vU,AU,nU,MU,KU,VU,XU);if(bU[2])throw RU(bU[1]);return this.__wbg_ptr=bU[0],dU.register(this,this.__wbg_ptr,this),this}xA(){let UU,pU;try{const aU=uU.z0mW(this.__wbg_ptr);return UU=aU[0],pU=aU[1],nU(aU[0],aU[1])}finally{uU.oNjO(UU,pU,1)}}zA(UU,pU){const aU=lU(UU,uU.eD81,uU.NoHM),EU=YU,cU=fU(pU,uU.eD81),XU=YU,dU=uU.tn1a(this.__wbg_ptr,aU,EU,cU,XU);if(dU[1])throw RU(dU[0])}BA(){return uU.Esod(this.__wbg_ptr)>>>0}uA(){return uU.BFgk(this.__wbg_ptr)>>>0}ID(){return uU.N9iH(this.__wbg_ptr)>>>0}fs(){return uU.Nvhe(this.__wbg_ptr)>>>0}warnings(){let UU,pU;try{const aU=uU.P6gX(this.__wbg_ptr);return UU=aU[0],pU=aU[1],nU(aU[0],aU[1])}finally{uU.oNjO(UU,pU,1)}}}function EU(UU,pU){const aU=lU(UU,uU.eD81,uU.NoHM),EU=YU,cU=uU.IJ5B(aU,EU,pU);if(cU[1])throw RU(cU[0])}function cU(){uU.x3fc()}function XU(){return{__proto__:null,yJ3S:{__proto__:null,PyZB:function(UU,pU){return HU(Error(nU(UU,pU)))},GI8R:function(UU,pU){throw new Error(nU(UU,pU))},xzNh:function(UU,pU){console.error(nU(UU,pU))}}}}Symbol.dispose&&(aU.prototype[Symbol.dispose]=aU.prototype.free);const dU="undefined"===typeof FinalizationRegistry?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((UU=>uU.tqeh(UU,1)));function HU(UU){TU===rU.length&&rU.push(rU.length+1);const pU=TU;return TU=rU[pU],rU[pU]=UU,pU}function sU(UU){UU<1028||(rU[UU]=TU,TU=UU)}function hU(UU,pU){return UU>>>=0,AU().subarray(UU/8,UU/8+pU)}function DU(UU,pU){return UU>>>=0,KU().subarray(UU/4,UU/4+pU)}let vU=null;function AU(){return null!==vU&&0!==vU.byteLength||(vU=new Float64Array(uU.memory.buffer)),vU}function nU(UU,pU){return ZU(UU>>>0,pU)}let MU=null;function KU(){return null!==MU&&0!==MU.byteLength||(MU=new Uint32Array(uU.memory.buffer)),MU}let VU=null;function bU(){return null!==VU&&0!==VU.byteLength||(VU=new Uint8Array(uU.memory.buffer)),VU}function CU(UU){return rU[UU]}let rU=new Array(1024).fill(void 0);rU.push(void 0,null,!0,!1);let TU=rU.length;function fU(UU,pU){const aU=pU(4*UU.length,4)>>>0;return KU().set(UU,aU/4),YU=UU.length,aU}function WU(UU,pU){const aU=pU(1*UU.length,1)>>>0;return bU().set(UU,aU/1),YU=UU.length,aU}function qU(UU,pU){const aU=pU(8*UU.length,8)>>>0;return AU().set(UU,aU/8),YU=UU.length,aU}function lU(UU,pU,aU){if(void 0===aU){const aU=xU.encode(UU),EU=pU(aU.length,1)>>>0;return bU().subarray(EU,EU+aU.length).set(aU),YU=aU.length,EU}let EU=UU.length,cU=pU(EU,1)>>>0;const XU=bU();let dU=0;for(;dU<EU;dU++){const pU=UU.charCodeAt(dU);if(pU>127)break;XU[cU+dU]=pU}if(dU!==EU){0!==dU&&(UU=UU.slice(dU)),cU=aU(cU,EU,EU=dU+3*UU.length,1)>>>0;const pU=bU().subarray(cU+dU,cU+EU);dU+=xU.encodeInto(UU,pU).written,cU=aU(cU,EU,dU,1)>>>0}return YU=dU,cU}function RU(UU){const pU=CU(UU);return sU(UU),pU}let FU=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0});FU.decode();const PU=2146435072;let IU=0;function ZU(UU,pU){return IU+=pU,IU>=PU&&(FU=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0}),FU.decode(),IU=pU),FU.decode(bU().subarray(UU,UU+pU))}const xU=new TextEncoder;"encodeInto"in xU||(xU.encodeInto=function(UU,pU){const aU=xU.encode(UU);return pU.set(aU),{read:UU.length,written:aU.length}});let zU,BU,uU,YU=0;function NU(UU,pU){return BU=UU,uU=UU.exports,zU=pU,vU=null,MU=null,VU=null,uU.mMDd(),uU}async function LU(UU,pU){if("function"===typeof Response&&UU instanceof Response){if(!UU.ok)throw new Error(`failed to fetch Wasm: ${UU.status} ${UU.statusText} fetching \'${UU.url}\'`);if("function"===typeof WebAssembly.instantiateStreaming)try{return await WebAssembly.instantiateStreaming(UU,pU)}catch(aU){if(!function(UU){switch(UU){case"basic":case"cors":case"default":return!0}return!1}(UU.type)||"application/wasm"===UU.headers.get("Content-Type"))throw aU;console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\\n",aU)}const EU=await UU.arrayBuffer();return await WebAssembly.instantiate(EU,pU)}{const aU=await WebAssembly.instantiate(UU,pU);return aU instanceof WebAssembly.Instance?{instance:aU,module:UU}:aU}}function GU(UU){if(void 0!==uU)return uU;void 0!==UU&&(Object.getPrototypeOf(UU)===Object.prototype?({module:UU}=UU):console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));const pU=XU();UU instanceof WebAssembly.Module||(UU=new WebAssembly.Module(UU));return NU(new WebAssembly.Instance(UU,pU),UU)}async function SU(UU){if(void 0!==uU)return uU;void 0!==UU&&(Object.getPrototypeOf(UU)===Object.prototype?({module_or_path:UU}=UU):console.warn("using deprecated parameters for the initialization function; pass a single object instead"));const pU=XU();("string"===typeof UU||"function"===typeof Request&&UU instanceof Request||"function"===typeof URL&&UU instanceof URL)&&(UU=fetch(UU));const{instance:aU,module:EU}=await LU(await UU,pU);return NU(aU,EU)}function iU(UU,pU){return new Error(`${UU}: ${pU instanceof Error?`${pU.name}: ${pU.message}`:String(pU)}`,{cause:pU})}let jU=null,eU=null;function QU(UU){if(null!==eU)throw eU;if(null===jU)try{const{memory:aU}=GU({module:UU});jU={wasm:pU,memory:aU}}catch(aU){throw eU=iU("instantiate",aU),eU}return jU}function tU(UU){return UU instanceof Error?UU.message:String(UU)}const JU=0,yU=1,kU=2,oU=3,gU=4;Error;function mU(UU){return`the texture module didn\'t load (${tU(UU)})`}function wU(UU){return""===UU?[]:UU.split("\\0")}function OU(UU,pU,aU,EU,cU,XU,dU){var HU;const{wasm:sU,memory:hU}=UU,{strings:DU,blocks:vU,numbers:AU,index:nU,armour:MU}=pU,KU=new sU.op(DU,vU,AU,nU,MU,aU),VU=EU.sources.map((UU=>(null===XU||void 0===XU||XU(kU),KU.BE(UU)))),bU=new Uint32Array(2*EU.sourceOfName.length);for(const[PU,IU]of EU.sourceOfName.entries())bU[2*PU]=PU,bU[2*PU+1]=VU[IU];KU.zA(EU.names,bU),null===XU||void 0===XU||XU(oU),KU.RA(cU,null!==(HU=null===dU||void 0===dU?void 0:dU.layers)&&void 0!==HU?HU:0),null===XU||void 0===XU||XU(gU);const CU={};for(const[PU,IU]of wU(KU.xA()).entries())null===XU||void 0===XU||XU(gU),CU[IU]=KU.FA(PU);const rU={},TU=KU.ac(),fU=new Map;for(const[PU,IU]of wU(KU.cc()).entries()){const UU=TU[PU];fU.has(UU)||(null===XU||void 0===XU||XU(gU),fU.set(UU,KU.FA(UU))),rU[IU]=fU.get(UU)}KU.oh();const WU=Array.from(KU.ns()),qU=[],lU=[],RU=(UU,pU)=>new Uint8ClampedArray(hU.buffer,UU,pU).slice();if(dU){for(let UU=0;UU<WU.length;UU++)null===XU||void 0===XU||XU(gU),KU.th(UU),KU.us(),qU.push(dU.dataUrl(new Uint8Array(hU.buffer,KU.ID(),KU.uA()))),dU.onSheet(UU,RU(KU.fs(),KU.BA()));KU.FD()}const FU=KU.fA();for(let PU=FU;PU<FU+KU.td();PU++)null===XU||void 0===XU||XU(gU),qU.push(KU.FA(PU)),lU.push(RU(KU.IA(PU),KU.PA(PU)));return{assets:{rotatedBlockTextures:CU,animatedBlockTextures:rU,blockAtlasArr:qU,blockAtlasPixels:lU,armourAtlas:KU.FA(KU.ec()),imagesPerAtlas:WU,blockAtlasWidth:KU.As()},layerCap:KU.ZA()?cU:0,warnings:KU.warnings(),generator:KU}}function Up(UU){UU.HD();return{colours:{blocks:UU.md(),counts:UU.MH(),values:UU.LH()},warnings:UU.warnings()}}const pp=self;let ap=null,Ep=null,cp=JU,Xp=0;function dp(UU){const pU=performance.now();var aU,EU;(UU!==cp||pU-Xp>=1e3)&&(cp=UU,Xp=pU,pp.postMessage({type:"progress",stage:UU,wasmBytes:null!==(aU=null===(EU=Ep)||void 0===EU?void 0:EU.buffer.byteLength)&&void 0!==aU?aU:0}))}const{FileReaderSync:Hp}=self;function sp(UU){return(new Hp).readAsDataURL(new Blob([UU],{type:"image/png"}))}function hp(UU,pU){pp.postMessage({type:"sheet",sheet:UU,pixels:pU},[pU.buffer])}function Dp(UU){let pU;dp(yU);try{pU=QU(UU.module)}catch(dU){return void pp.postMessage({type:"failed",reason:mU(dU),moduleLoad:!0})}Ep=pU.memory,dp(kU);const{assets:aU,layerCap:EU,warnings:cU,generator:XU}=OU(pU,UU.inputs,UU.isDefaultPack,{sources:UU.sources,names:UU.names,sourceOfName:UU.sourceOfName},UU.maxLayerWidth,dp,UU.sheetLayers>0?{layers:UU.sheetLayers,onSheet:hp,dataUrl:sp}:void 0);ap=XU,pp.postMessage({type:"required",assets:aU,layerCap:EU,warnings:cU},aU.blockAtlasPixels.map((UU=>UU.buffer)))}function vp(){if(!ap)throw new Error("No required assets to follow");const{colours:UU,warnings:pU}=Up(ap);pp.postMessage({type:"optional",...UU,warnings:pU},[UU.counts.buffer,UU.values.buffer])}self.onmessageerror=()=>{pp.postMessage({type:"failed",reason:"the request couldn\'t be deserialised"})},self.onmessage=UU=>{let{data:pU}=UU;try{"required"===pU.type?Dp(pU):vp()}catch(aU){const UU=tU(aU),pU=aU instanceof WebAssembly.RuntimeError?`wasm trapped (${UU})`:UU;pp.postMessage({type:"failed",reason:pU,stack:aU instanceof Error?aU.stack:void 0})}}})();', "Worker", void 0, aU.p + "generation.worker.c5adda12.worker.js")
    }
    var sU = aU(4233),
      hU = aU(42525),
      DU = aU(11225);

    function vU(UU, pU) {
      return new Error(`${UU}: ${pU instanceof Error?`${pU.name}: ${pU.message}`:String(pU)}`, {
        cause: pU
      })
    }
    let AU = null;
    var nU = aU(4231),
      MU = (aU(42512), aU(7044), aU(7039));
    aU(2526), aU(42514), aU(42517);
    aU(1030);

    function KU() {
      return "undefined" === typeof WebAssembly
    }

    function VU() {
      return AU ??= (async () => (0, hU.b)((() => (0, sU.H)(new URL(new URL(new aU.U(aU(42532)).href, globalThis.location?.href).href), (0, DU.c)("bloxd_wasm_textures", "optional")))))().catch((UU => {
        throw vU((0, sU.M)(UU), UU)
      })), AU
    }

    function bU() {
      if (KU()) return "this browser has no WebAssembly";
      const UU = (0, nU.l)();
      return "compile" === UU || "instantiate" === UU ? `the core wasm didn't load here (${(0,nU.f)()})` : null
    }
    var CU = aU(7061),
      rU = aU(7052),
      TU = aU(7022);

    function fU(UU, pU, aU) {
      const EU = [],
        cU = new Map,
        XU = UU => {
          let pU = cU.get(UU);
          return void 0 === pU && (pU = EU.length, EU.push(UU), cU.set(UU, pU)), pU
        },
        dU = [],
        HU = [],
        sU = new Map,
        hU = (UU, pU) => {
          const aU = "object" === typeof UU && null !== UU && "animTextures" in UU ? UU.animTextures : void 0;
          if (!Array.isArray(aU) || !aU.every((UU => "string" === typeof UU))) throw new Error(`Block ${pU} has textureInfo the encoding doesn't cover`);
          dU.push(aU.length, ...aU.map(XU))
        };
      let DU = 0;
      for (const nU in UU) {
        const pU = UU[nU];
        dU.push(XU(nU));
        const aU = (pU.transTex ? 1 : 0) | (pU.YA ? 2 : 0) | (pU.particlesIgnoreBlack ? 4 : 0),
          EU = "string" === typeof pU.itemTexture ? XU(pU.itemTexture) : 4294967295,
          cU = `${aU},${EU}`,
          vU = pU.textureInfo,
          AU = sU.get(vU);
        if ((null === AU || void 0 === AU ? void 0 : AU.fields) !== cU)
          if (sU.set(vU, {
              entry: DU++,
              fields: cU
            }), dU.push(1, aU, EU), "string" === typeof vU) dU.push(1, XU(vU));
          else if (Array.isArray(vU)) {
          dU.push(3, vU.length);
          for (const UU of vU) "string" === typeof UU ? dU.push(0, XU(UU)) : "number" === typeof UU ? (dU.push(2, HU.length), HU.push(UU)) : (dU.push(1), hU(UU, nU))
        } else vU ? (dU.push(2), hU(vU, nU)) : dU.push(0);
        else dU.push(0, AU.entry), DU++
      }
      const vU = [];
      for (const nU in pU) vU.push(XU(nU), pU[nU]);
      const AU = new Uint32Array(aU.map(XU));
      return {
        strings: EU.join("\0"),
        blocks: new Uint32Array(dU),
        numbers: new Float64Array(HU),
        index: new Uint32Array(vU),
        armour: AU
      }
    }

    function WU(UU) {
      return `the texture module didn't load (${(0,rU.e)(UU)})`
    }
    async function qU(UU, pU) {
      const aU = Object.keys(UU),
        EU = [],
        cU = new Map,
        XU = new Uint32Array(aU.length);
      for (const [dU, HU] of aU.entries()) {
        const {
          url: pU
        } = UU[HU];
        cU.has(pU) || (cU.set(pU, EU.length), EU.push(pU)), XU[dU] = cU.get(pU)
      }
      return {
        sources: await pU(EU),
        names: aU.join("\0"),
        sourceOfName: XU
      }
    }

    function lU(UU) {
      return "" === UU ? [] : UU.split("\0")
    }

    function RU(UU) {
      let {
        blocks: pU,
        counts: aU,
        values: EU
      } = UU;
      const cU = {};
      let XU = 0;
      for (const [dU, HU] of lU(pU).entries()) {
        const UU = [];
        for (let pU = 0; pU < aU[dU]; pU++, XU += 3) UU.push([EU[XU], EU[XU + 1], EU[XU + 2]]);
        cU[HU] = UU
      }
      return cU
    }

    function FU(UU) {
      if ("" !== UU)
        for (const pU of UU.split("\n")) console.error(pU)
    }
    async function PU(UU, pU) {
      const aU = new AbortController,
        EU = () => {
          aU.abort()
        };
      pU.addEventListener("abort", EU);
      try {
        const pU = await Promise.all(UU.map((async UU => {
          try {
            const pU = await fetch(UU, {
              signal: aU.signal
            });
            if (!pU.ok) throw new Error(`HTTP ${pU.status}`);
            return [UU, await pU.blob()]
          } catch (pU) {
            throw aU.abort(), new CU.o(CU.l.Fetch, `fetching ${UU} failed: ${(0,rU.e)(pU)}`)
          }
        })));
        return new Map(pU)
      } finally {
        pU.removeEventListener("abort", EU)
      }
    }

    function IU(UU, pU) {
      return qU(UU, (async UU => {
        const aU = await PU(UU.filter((UU => !UU.startsWith("data:"))), pU);
        return Promise.all(UU.map((UU => {
          var pU;
          return (0, TU.f)(null !== (pU = aU.get(UU)) && void 0 !== pU ? pU : UU)
        })))
      }))
    }

    function ZU(UU, pU) {
      const aU = CU.o.from(UU, pU ? CU.l.Optional : CU.l.Error);
      return aU.code !== CU.l.Fetch && aU.code !== CU.l.Error && (0, MU.f)(aU.message), aU
    }

    function xU() {
      try {
        return new HU
      } catch (UU) {
        throw new CU.o(CU.l.Load, `the texture worker failed to start: ${(0,rU.e)(UU)}`)
      }
    }

    function zU(UU) {
      return UU.message ? new Error(`the texture worker failed: ${UU.message}`) : new CU.o(CU.l.Load, "the texture worker failed to start")
    }
    class BU {
      constructor(UU) {
        this.worker = UU, this.failure = void 0, this.abandonStep = null, UU.addEventListener("error", (UU => {
          UU.preventDefault(), this.failure ??= zU(UU)
        }))
      }
      static async generateRequired(UU, pU, aU, XU) {
        let dU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : CU.c,
          HU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        const sU = bU();
        if (null !== sU) throw ZU(new CU.o(CU.l.Load, sU), !1);
        let hU;
        const DU = new AbortController;
        try {
          hU = new BU(xU());
          const sU = VU().catch((UU => {
              throw new CU.o(CU.l.Load, WU(UU))
            })),
            vU = (async () => ({
              inputs: fU(UU, pU, EU.c.map(cU.e)),
              sources: await IU(aU, DU.signal)
            }))(),
            [AU, {
              inputs: nU,
              sources: MU
            }] = await Promise.all([sU, vU]),
            KU = [nU.blocks.buffer, nU.numbers.buffer, nU.index.buffer, nU.armour.buffer, MU.sourceOfName.buffer];
          for (const UU of MU.sources) KU.push(UU.buffer);
          const bU = [],
            {
              assets: rU,
              layerCap: TU,
              warnings: qU
            } = await hU.request({
              type: "required",
              module: AU,
              inputs: nU,
              isDefaultPack: XU,
              maxLayerWidth: dU,
              sheetLayers: HU,
              ...MU
            }, KU, ((UU, pU) => {
              bU[UU] = pU
            }));
          return HU > 0 && (rU.blockAtlasPixels = NU(bU, rU.imagesPerAtlas.length)), FU(qU), {
            assets: rU,
            layerCap: TU,
            worker: hU
          }
        } catch (AU) {
          var vU;
          throw DU.abort(), null === (vU = hU) || void 0 === vU || vU.terminate(), ZU(AU, !1)
        }
      }
      async generateOptional() {
        let UU;
        try {
          UU = await this.request({
            type: "optional"
          }, [])
        } catch (pU) {
          throw ZU(pU, !0)
        } finally {
          this.terminate()
        }
        return FU(UU.warnings), RU(UU)
      }
      terminate() {
        var UU;
        this.worker.terminate(), null === (UU = this.abandonStep) || void 0 === UU || UU.call(this)
      }
      request(UU, pU, aU) {
        return new Promise(((EU, cU) => {
          if (void 0 !== this.failure) return void cU(this.failure);
          let XU = CU.r.None,
            dU = 0,
            HU = null;
          const sU = () => {
            var UU;
            null === (UU = HU) || void 0 === UU || UU.stop(), this.abandonStep = null, this.worker.onmessage = null, this.worker.onerror = null, this.worker.onmessageerror = null
          };
          this.abandonStep = () => {
            sU(), cU(new Error("the texture worker was terminated"))
          }, this.worker.onmessage = pU => {
            let {
              data: hU
            } = pU;
            var DU;
            if ("progress" === hU.type) return XU = hU.stage, dU = hU.wasmBytes, void(null === (DU = HU) || void 0 === DU || DU.restart(XU === CU.r.Generating ? CU.f : CU.i));
            "sheet" === hU.type && aU ? aU(hU.sheet, hU.pixels) : (sU(), "failed" === hU.type ? cU(hU.moduleLoad ? new CU.o(CU.l.Load, hU.reason) : YU(hU, dU)) : hU.type !== UU.type ? cU(new Error(`the texture worker answered ${hU.type} to ${UU.type}`)) : EU(hU))
          }, this.worker.onerror = UU => {
            sU(), cU(zU(UU))
          }, this.worker.onmessageerror = () => {
            sU(), cU(new Error("the texture worker's answer couldn't be read"))
          };
          try {
            this.worker.postMessage(UU, pU), HU = (0, CU.t)((() => {
              sU();
              const pU = new CU.o("required" === UU.type ? `${CU.l.Stalled}${XU}` : CU.l.Optional, uU("the texture worker stopped responding", dU));
              cU(pU)
            }))
          } catch (hU) {
            sU(), cU(hU)
          }
        }))
      }
    }

    function uU(UU, pU) {
      return pU > 0 ? `${UU}, its module's memory ${Math.round(pU/2**20)} MiB` : UU
    }

    function YU(UU, pU) {
      let {
        reason: aU,
        stack: EU
      } = UU;
      const cU = new Error(uU(aU, pU));
      return void 0 !== EU && (cU.stack = EU), cU
    }

    function NU(UU, pU) {
      const aU = [];
      for (let EU = 0; EU < pU; EU++) {
        const cU = UU[EU];
        if (void 0 === cU) throw new Error(`the texture worker's sheet ${EU} of ${pU} didn't arrive`);
        aU.push(cU)
      }
      return aU
    }
  },
  42514: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => EU,
      e: () => cU,
      i: () => XU
    });
    const EU = 1024,
      cU = 1024 * EU;

    function XU(UU) {
      return (UU / cU).toFixed(1)
    }
  },
  42517: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => HU,
      f: () => XU,
      h: () => hU
    });
    var EU = aU(14);
    const cU = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function XU(UU) {
      if (UU instanceof WebAssembly.RuntimeError) return !0;
      const pU = UU instanceof Error ? UU.stack : void 0;
      return "string" === typeof pU && cU.test(pU)
    }
    const dU = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function HU(UU) {
      var pU;
      let aU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(UU instanceof Error) || !dU.test(UU.message)) return {};
      if (!("detached" in aU)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, EU.U)(null === (pU = (0, EU.M)(aU, "detached")) || void 0 === pU ? void 0 : pU.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const sU = 500;

    function hU(UU) {
      let pU = "[object Object]";
      try {
        pU = String(UU)
      } catch {}
      if ("[object Object]" !== pU) return pU;
      try {
        var aU, EU;
        return null !== (aU = null === (EU = JSON.stringify(UU)) || void 0 === EU ? void 0 : EU.slice(0, sU)) && void 0 !== aU ? aU : pU
      } catch {
        return pU
      }
    }
  },
  42508: UU => {
    UU.exports = function(UU, pU, aU, EU) {
      var cU = self || window;
      try {
        try {
          var XU;
          try {
            XU = new cU.Blob([UU])
          } catch (hU) {
            (XU = new(cU.BlobBuilder || cU.WebKitBlobBuilder || cU.MozBlobBuilder || cU.MSBlobBuilder)).append(UU), XU = XU.getBlob()
          }
          var dU = cU.URL || cU.webkitURL,
            HU = dU.createObjectURL(XU),
            sU = new cU[pU](HU, aU);
          return dU.revokeObjectURL(HU), sU
        } catch (hU) {
          return new cU[pU]("data:application/javascript,".concat(encodeURIComponent(UU)), aU)
        }
      } catch (hU) {
        if (!EU) throw Error("Inline worker is not supported");
        return new cU[pU](EU, aU)
      }
    }
  },
  42532: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/bloxd_wasm_textures_bg.b1460bc3d7e5b108b964.wasm"
  },
  42525: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => sU,
      d: () => hU,
      e: () => DU,
      g: () => XU
    });
    var EU = aU(4245);
    let cU = null;

    function XU() {
      if (null === cU) {
        const UU = (0, EU.h)((UU => {
          UU()
        }));
        cU = {
          core: UU,
          optional: UU
        }
      }
    }

    function dU(UU) {
      return (0, EU.h)((pU => {
        const aU = () => {
          pU()
        };
        (0, EU.q)(UU, aU, aU)
      }))
    }

    function HU(UU, pU) {
      return (0, EU.h)(((aU, cU) => {
        const XU = () => {
          let UU;
          try {
            UU = pU()
          } catch (XU) {
            return void cU(XU)
          }(0, EU.q)(UU, aU, cU)
        };
        (0, EU.q)(UU, XU, XU)
      }))
    }

    function sU(UU) {
      if (null === cU) return UU();
      const pU = HU(cU.core, UU);
      return cU.core = dU(pU), pU
    }

    function hU(UU) {
      if (null === cU) return UU();
      const pU = cU.optional,
        aU = HU((0, EU.h)((UU => {
          const aU = () => {
              UU()
            },
            XU = () => {
              (0, EU.q)((0, EU.h)((UU => {
                const pU = () => {
                  const aU = cU?.core;
                  if (void 0 === aU) return void UU();
                  const XU = () => {
                    cU?.core === aU ? UU() : pU()
                  };
                  (0, EU.q)(aU, XU, XU)
                };
                pU()
              })), aU, aU)
            };
          (0, EU.q)(pU, XU, XU)
        })), UU);
      return cU.optional = dU(aU), aU
    }

    function DU() {
      return null !== cU
    }
  },
  11225: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => dU
    });
    var EU = aU(4233);
    const cU = {
      bloxd_wasm: () => "5f76b2db68b0e72fddf12ef3c4d5a4a117ee810addc6b4c9d2537eab4cfc5d4c",
      bloxd_wasm_client: () => "6d313bafed14dc0bd535c30ebbb1d1fcb16226691c5d5728a6bc7faba09780ae",
      bloxd_wasm_workers: () => "62202d5dc7ee6322c43c7f32c545fa0ed27cedcffcc10524c37ccf27f6bd0188",
      bloxd_wasm_models: () => "0e8840d7e3aa628289515d8a53958a906c6f0f82911b609a3bd65d808a342f54",
      bloxd_wasm_webgpu: () => "795774dcf08118ecf9b97bb1ed939f13101b4a8896cc9e7360912a8bb40643f0",
      bloxd_wasm_webgl: () => "5db9a26c4257ceb470f7c1cf30d4224daaf7a89cb2658ce1cc60fafce0dc48d9",
      bloxd_wasm_webgl1: () => "856fef8d833212bddcb0abea30b1c24712a9b4e24cae679674e464ecf7c47ef7",
      bloxd_wasm_replay: () => "8a445ea55730d5993c40aaa1114aeb9cac546dfc4ae6b75ebdb8b981158da4f5",
      bloxd_wasm_recorder: () => "380d065ea0885306e58cf5a2f3f234e0737384a85e911eb5b122d9f6d2f7eeba",
      bloxd_wasm_anim: () => "d5ad2c2f7e4a11b67615214d8afc9414c0a82d183b1e64f498f8ce878df24661",
      bloxd_wasm_textures: () => "dce67f5c75b80da815604eaeca2b197184f9826f1f37a56f86f08c4cc3437e8a",
      bloxd_wasm_shader_pack: () => "a4eb1972ac021f4cd37cd87ea08540a112ec14bdb6253e25d177bb99ffb4866e"
    };
    var XU = aU(8427);

    function dU(UU, pU) {
      const aU = Object.prototype.hasOwnProperty.call(cU, UU) ? cU[UU]() : void 0;
      if (void 0 !== aU) return {
        sha256: aU,
        onMismatch: () => {
          (0, XU.r)(UU, pU)
        },
        onReloaded: () => {
          (0, XU.r)(UU, "reload")
        }
      };
      throw new EU.m(`${UU} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);