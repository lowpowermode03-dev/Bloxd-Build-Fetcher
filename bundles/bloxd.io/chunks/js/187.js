export const id = 187;
export const ids = [187, 274];
export const modules = {
  38517: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      CAPPED_COUNTS_VISIT_CAP: () => pE,
      reportCappedWasmFailure: () => DE,
      reportUncappedWasmFailure: () => UE,
      reportWasmCrash: () => OE,
      reportWasmFailure: () => lE
    });
    var uE = XE(2433);

    function OE(EE) {
      (0, uE.reportClientError)("wasm_load", EE.message, EE.code)
    }
    const pE = uE.MAX_ERRORS_PER_VISIT - 4;

    function lE(EE, mE, XE, OE) {
      (0, uE.reportClientError)(EE, mE, XE, !1, uE.MAX_ERRORS_PER_VISIT, {
        context: OE
      })
    }

    function UE(EE, mE, XE, OE) {
      (0, uE.reportClientError)(EE, mE, XE, !1, 1 / 0, {
        context: OE
      })
    }

    function DE(EE, mE, XE, OE) {
      (0, uE.reportClientError)(EE, mE, XE, !1, pE, {
        context: OE
      })
    }
  },
  41076: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      WasmTextureWorker: () => hE
    });
    var uE = XE(743),
      OE = XE(6227),
      pE = XE(41081),
      lE = XE.n(pE);

    function UE() {
      return lE()('(()=>{var EE={d:(mE,XE)=>{for(var uE in XE)EE.o(XE,uE)&&!EE.o(mE,uE)&&Object.defineProperty(mE,uE,{enumerable:!0,get:XE[uE]})},o:(EE,mE)=>Object.prototype.hasOwnProperty.call(EE,mE),r:EE=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(EE,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(EE,"__esModule",{value:!0})}},mE={};EE.r(mE),EE.d(mE,{HE:()=>XE,BE:()=>uE,default:()=>sE,initSync:()=>iE,Nu:()=>OE});class XE{__destroy_into_raw(){const EE=this.__wbg_ptr;return this.__wbg_ptr=0,lE.unregister(this),EE}free(){const EE=this.__destroy_into_raw();zE.JfoT(EE,0)}op(EE){const mE=function(EE,mE){const XE=mE(1*EE.length,1)>>>0;return ME().set(EE,XE/1),QE=EE.length,XE}(EE,zE.GKjH),XE=QE;return zE.yMdc(this.__wbg_ptr,mE,XE)>>>0}ll(){const EE=zE.MtFJ(this.__wbg_ptr);var mE=UE(EE[0],EE[1]).slice();return zE.J3de(EE[0],4*EE[1],4),mE}ID(){let EE,mE;try{const XE=zE.KvHu(this.__wbg_ptr);return EE=XE[0],mE=XE[1],CE(XE[0],XE[1])}finally{zE.J3de(EE,mE,1)}}HD(){return zE.Y7aU(this.__wbg_ptr)>>>0}FD(){return zE.EbPl(this.__wbg_ptr)>>>0}pq(){let EE,mE;try{const XE=zE.KX07(this.__wbg_ptr);return EE=XE[0],mE=XE[1],CE(XE[0],XE[1])}finally{zE.J3de(EE,mE,1)}}EC(){const EE=zE.jtl5(this.__wbg_ptr);var mE=UE(EE[0],EE[1]).slice();return zE.J3de(EE[0],4*EE[1],4),mE}LC(){const EE=zE.NCjL(this.__wbg_ptr);var mE,XE,uE=(mE=EE[0],XE=EE[1],mE>>>=0,qE().subarray(mE/8,mE/8+XE)).slice();return zE.J3de(EE[0],8*EE[1],8),uE}AC(){return zE.MMYb(this.__wbg_ptr)>>>0}GI(EE){const mE=zE.O0RZ(this.__wbg_ptr,EE);if(mE[1])throw JE(mE[0])}vI(){zE.UvrQ(this.__wbg_ptr)}VI(){zE.Gqps(this.__wbg_ptr)}wI(){const EE=zE.T3WO(this.__wbg_ptr);if(EE[1])throw JE(EE[0])}kI(){return zE.RdRp(this.__wbg_ptr)>>>0}nI(){const EE=zE.tVRb(this.__wbg_ptr);if(EE[1])throw JE(EE[0])}rI(EE,mE){const XE=zE.En0V(this.__wbg_ptr,EE,mE);if(XE[1])throw JE(XE[0])}ZI(EE){let mE,XE;try{const pE=zE.nVUL(this.__wbg_ptr,EE);var uE=pE[0],OE=pE[1];if(pE[3])throw uE=0,OE=0,JE(pE[2]);return mE=uE,XE=OE,CE(uE,OE)}finally{zE.J3de(mE,XE,1)}}dI(EE){return zE.YGuW(this.__wbg_ptr,EE)>>>0}aI(EE){return zE.ViDJ(this.__wbg_ptr,EE)>>>0}GC(){const EE=zE.pXco(this.__wbg_ptr);var mE=UE(EE[0],EE[1]).slice();return zE.J3de(EE[0],4*EE[1],4),mE}tI(){return 0!==zE.ka88(this.__wbg_ptr)}constructor(EE,mE,XE,uE,OE,pE){const UE=oE(EE,zE.GKjH,zE.LMFk),DE=QE,CE=PE(mE,zE.GKjH),IE=QE,cE=function(EE,mE){const XE=mE(8*EE.length,8)>>>0;return qE().set(EE,XE/8),QE=EE.length,XE}(XE,zE.GKjH),LE=QE,ME=PE(uE,zE.GKjH),eE=QE,AE=PE(OE,zE.GKjH),TE=QE,yE=zE.ktwD(UE,DE,CE,IE,cE,LE,ME,eE,AE,TE,pE);if(yE[2])throw JE(yE[1]);return this.__wbg_ptr=yE[0],lE.register(this,this.__wbg_ptr,this),this}Ec(){let EE,mE;try{const XE=zE.sNFd(this.__wbg_ptr);return EE=XE[0],mE=XE[1],CE(XE[0],XE[1])}finally{zE.J3de(EE,mE,1)}}mc(EE,mE){const XE=oE(EE,zE.GKjH,zE.LMFk),uE=QE,OE=PE(mE,zE.GKjH),pE=QE,lE=zE.iZbd(this.__wbg_ptr,XE,uE,OE,pE);if(lE[1])throw JE(lE[0])}Xc(){return zE.pfiy(this.__wbg_ptr)>>>0}uc(){return zE.Skzs(this.__wbg_ptr)>>>0}YI(){return zE.EE4N(this.__wbg_ptr)>>>0}FI(){return zE.VgfO(this.__wbg_ptr)>>>0}warnings(){let EE,mE;try{const XE=zE.DY2N(this.__wbg_ptr);return EE=XE[0],mE=XE[1],CE(XE[0],XE[1])}finally{zE.J3de(EE,mE,1)}}}function uE(EE,mE){const XE=oE(EE,zE.GKjH,zE.LMFk),uE=QE,OE=zE.rwcq(XE,uE,mE);if(OE[1])throw JE(OE[0])}function OE(){zE.HJf9()}function pE(){return{__proto__:null,ZPR6:{__proto__:null,qvnj:function(EE,mE){return function(EE){AE===eE.length&&eE.push(eE.length+1);const mE=AE;return AE=eE[mE],eE[mE]=EE,mE}(Error(CE(EE,mE)))},H87s:function(EE,mE){throw new Error(CE(EE,mE))},w7dt:function(EE,mE){console.error(CE(EE,mE))}}}}Symbol.dispose&&(XE.prototype[Symbol.dispose]=XE.prototype.free);const lE="undefined"===typeof FinalizationRegistry?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((EE=>zE.JfoT(EE,1)));function UE(EE,mE){return EE>>>=0,cE().subarray(EE/4,EE/4+mE)}let DE=null;function qE(){return null!==DE&&0!==DE.byteLength||(DE=new Float64Array(zE.memory.buffer)),DE}function CE(EE,mE){return function(EE,mE){bE+=mE,bE>=yE&&(TE=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0}),TE.decode(),bE=mE);return TE.decode(ME().subarray(EE,EE+mE))}(EE>>>0,mE)}let IE=null;function cE(){return null!==IE&&0!==IE.byteLength||(IE=new Uint32Array(zE.memory.buffer)),IE}let LE=null;function ME(){return null!==LE&&0!==LE.byteLength||(LE=new Uint8Array(zE.memory.buffer)),LE}let eE=new Array(1024).fill(void 0);eE.push(void 0,null,!0,!1);let AE=eE.length;function PE(EE,mE){const XE=mE(4*EE.length,4)>>>0;return cE().set(EE,XE/4),QE=EE.length,XE}function oE(EE,mE,XE){if(void 0===XE){const XE=HE.encode(EE),uE=mE(XE.length,1)>>>0;return ME().subarray(uE,uE+XE.length).set(XE),QE=XE.length,uE}let uE=EE.length,OE=mE(uE,1)>>>0;const pE=ME();let lE=0;for(;lE<uE;lE++){const mE=EE.charCodeAt(lE);if(mE>127)break;pE[OE+lE]=mE}if(lE!==uE){0!==lE&&(EE=EE.slice(lE)),OE=XE(OE,uE,uE=lE+3*EE.length,1)>>>0;const mE=ME().subarray(OE+lE,OE+uE);lE+=HE.encodeInto(EE,mE).written,OE=XE(OE,uE,lE,1)>>>0}return QE=lE,OE}function JE(EE){const mE=function(EE){return eE[EE]}(EE);return function(EE){EE<1028||(eE[EE]=AE,AE=EE)}(EE),mE}let TE=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0});TE.decode();const yE=2146435072;let bE=0;const HE=new TextEncoder;"encodeInto"in HE||(HE.encodeInto=function(EE,mE){const XE=HE.encode(EE);return mE.set(XE),{read:EE.length,written:XE.length}});let hE,jE,zE,QE=0;function SE(EE,mE){return jE=EE,zE=EE.exports,hE=mE,DE=null,IE=null,LE=null,zE.Q1k0(),zE}function iE(EE){if(void 0!==zE)return zE;void 0!==EE&&(Object.getPrototypeOf(EE)===Object.prototype?({module:EE}=EE):console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));const mE=pE();EE instanceof WebAssembly.Module||(EE=new WebAssembly.Module(EE));return SE(new WebAssembly.Instance(EE,mE),EE)}async function sE(EE){if(void 0!==zE)return zE;void 0!==EE&&(Object.getPrototypeOf(EE)===Object.prototype?({module_or_path:EE}=EE):console.warn("using deprecated parameters for the initialization function; pass a single object instead"));const mE=pE();("string"===typeof EE||"function"===typeof Request&&EE instanceof Request||"function"===typeof URL&&EE instanceof URL)&&(EE=fetch(EE));const{instance:XE,module:uE}=await async function(EE,mE){if("function"===typeof Response&&EE instanceof Response){if(!EE.ok)throw new Error(`failed to fetch Wasm: ${EE.status} ${EE.statusText} fetching \'${EE.url}\'`);if("function"===typeof WebAssembly.instantiateStreaming)try{return await WebAssembly.instantiateStreaming(EE,mE)}catch(XE){if(!function(EE){switch(EE){case"basic":case"cors":case"default":return!0}return!1}(EE.type)||"application/wasm"===EE.headers.get("Content-Type"))throw XE;console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\\n",XE)}const uE=await EE.arrayBuffer();return await WebAssembly.instantiate(uE,mE)}{const XE=await WebAssembly.instantiate(EE,mE);return XE instanceof WebAssembly.Instance?{instance:XE,module:EE}:XE}}(await EE,mE);return SE(XE,uE)}let RE=null,BE=null;function fE(EE){if(null!==BE)throw BE;if(null===RE)try{const{memory:XE}=iE({module:EE});RE={wasm:mE,memory:XE}}catch(XE){throw BE=function(EE,mE){return new Error(`${EE}: ${mE instanceof Error?`${mE.name}: ${mE.message}`:String(mE)}`,{cause:mE})}("instantiate",XE),BE}return RE}function KE(EE){return EE instanceof Error?EE.message:String(EE)}const gE=0,WE=1,xE=2,NE=3,FE=4;Error;function wE(EE){return`the texture module didn\'t load (${KE(EE)})`}function GE(EE){return""===EE?[]:EE.split("\\0")}const vE=self;let nE=null,VE=null,YE=gE,kE=0;function rE(EE){const mE=performance.now();var XE,uE;(EE!==YE||mE-kE>=1e3)&&(YE=EE,kE=mE,vE.postMessage({type:"progress",stage:EE,wasmBytes:null!==(XE=null===(uE=VE)||void 0===uE?void 0:uE.buffer.byteLength)&&void 0!==XE?XE:0}))}const{FileReaderSync:ZE}=self;function dE(EE){return(new ZE).readAsDataURL(new Blob([EE],{type:"image/png"}))}function aE(EE,mE){vE.postMessage({type:"sheet",sheet:EE,pixels:mE},[mE.buffer])}function tE(EE){let mE;rE(WE);try{mE=fE(EE.module)}catch(lE){return void vE.postMessage({type:"failed",reason:wE(lE),moduleLoad:!0})}VE=mE.memory,rE(xE);const{assets:XE,layerCap:uE,warnings:OE,generator:pE}=function(EE,mE,XE,uE,OE,pE,lE){var UE;const{wasm:DE,memory:qE}=EE,{strings:CE,blocks:IE,numbers:cE,index:LE,armour:ME}=mE,eE=new DE.HE(CE,IE,cE,LE,ME,XE),AE=uE.sources.map((EE=>(null===pE||void 0===pE||pE(xE),eE.op(EE)))),PE=new Uint32Array(2*uE.sourceOfName.length);for(const[QE,SE]of uE.sourceOfName.entries())PE[2*QE]=QE,PE[2*QE+1]=AE[SE];eE.mc(uE.names,PE),null===pE||void 0===pE||pE(NE),eE.rI(OE,null!==(UE=null===lE||void 0===lE?void 0:lE.layers)&&void 0!==UE?UE:0),null===pE||void 0===pE||pE(FE);const oE={};for(const[QE,SE]of GE(eE.Ec()).entries())null===pE||void 0===pE||pE(FE),oE[SE]=eE.ZI(QE);const JE={},TE=eE.ll(),yE=new Map;for(const[QE,SE]of GE(eE.ID()).entries()){const EE=TE[QE];yE.has(EE)||(null===pE||void 0===pE||pE(FE),yE.set(EE,eE.ZI(EE))),JE[SE]=yE.get(EE)}eE.vI();const bE=Array.from(eE.GC()),HE=[],hE=[],jE=(EE,mE)=>new Uint8ClampedArray(qE.buffer,EE,mE).slice();if(lE){for(let EE=0;EE<bE.length;EE++)null===pE||void 0===pE||pE(FE),eE.GI(EE),eE.wI(),HE.push(lE.dataUrl(new Uint8Array(qE.buffer,eE.YI(),eE.uc()))),lE.onSheet(EE,jE(eE.FI(),eE.Xc()));eE.VI()}const zE=eE.kI();for(let QE=zE;QE<zE+eE.FD();QE++)null===pE||void 0===pE||pE(FE),HE.push(eE.ZI(QE)),hE.push(jE(eE.aI(QE),eE.dI(QE)));return{assets:{rotatedBlockTextures:oE,animatedBlockTextures:JE,blockAtlasArr:HE,blockAtlasPixels:hE,armourAtlas:eE.ZI(eE.HD()),imagesPerAtlas:bE,blockAtlasWidth:eE.AC()},layerCap:eE.tI()?OE:0,warnings:eE.warnings(),generator:eE}}(mE,EE.inputs,EE.isDefaultPack,{sources:EE.sources,names:EE.names,sourceOfName:EE.sourceOfName},EE.maxLayerWidth,rE,EE.sheetLayers>0?{layers:EE.sheetLayers,onSheet:aE,dataUrl:dE}:void 0);nE=pE,vE.postMessage({type:"required",assets:XE,layerCap:uE,warnings:OE},XE.blockAtlasPixels.map((EE=>EE.buffer)))}self.onmessageerror=()=>{vE.postMessage({type:"failed",reason:"the request couldn\'t be deserialised"})},self.onmessage=EE=>{let{data:mE}=EE;try{"required"===mE.type?tE(mE):function(){if(!nE)throw new Error("No required assets to follow");const{colours:EE,warnings:mE}=function(EE){return EE.nI(),{colours:{blocks:EE.pq(),counts:EE.EC(),values:EE.LC()},warnings:EE.warnings()}}(nE);vE.postMessage({type:"optional",...EE,warnings:mE},[EE.counts.buffer,EE.values.buffer])}()}catch(XE){const EE=KE(XE),mE=XE instanceof WebAssembly.RuntimeError?`wasm trapped (${EE})`:EE;vE.postMessage({type:"failed",reason:mE,stack:XE instanceof Error?XE.stack:void 0})}}})();', "Worker", void 0, XE.p + "generation.worker.fb1998e1.worker.js")
    }
    var DE = XE(3375),
      qE = XE(41100),
      CE = XE(10102);
    let IE = null;

    function cE() {
      return IE ??= (async () => (0, qE.e)((() => (0, DE.B)(new URL(new URL(new XE.U(XE(41102)).href, globalThis.location?.href).href), (0, CE.d)("bloxd_wasm_textures", "optional")))))().catch((EE => {
        throw function(EE, mE) {
          return new Error(`${EE}: ${mE instanceof Error?`${mE.name}: ${mE.message}`:String(mE)}`, {
            cause: mE
          })
        }((0, DE.J)(EE), EE)
      })), IE
    }
    var LE = XE(3369),
      ME = (XE(38517), XE(6297), XE(6288));
    XE(2433), XE(41090), XE(41095);
    XE(1040);

    function eE() {
      return "undefined" === typeof WebAssembly
    }
    var AE = XE(6308),
      PE = XE(6304),
      oE = XE(6269);

    function JE(EE) {
      return "" === EE ? [] : EE.split("\0")
    }

    function TE(EE) {
      if ("" !== EE)
        for (const mE of EE.split("\n")) console.error(mE)
    }

    function yE(EE, mE) {
      return async function(EE, mE) {
        const XE = Object.keys(EE),
          uE = [],
          OE = new Map,
          pE = new Uint32Array(XE.length);
        for (const [lE, UE] of XE.entries()) {
          const {
            url: mE
          } = EE[UE];
          OE.has(mE) || (OE.set(mE, uE.length), uE.push(mE)), pE[lE] = OE.get(mE)
        }
        return {
          sources: await mE(uE),
          names: XE.join("\0"),
          sourceOfName: pE
        }
      }(EE, (async EE => {
        const XE = await async function(EE, mE) {
          const XE = new AbortController,
            uE = () => {
              XE.abort()
            };
          mE.addEventListener("abort", uE);
          try {
            const mE = await Promise.all(EE.map((async EE => {
              try {
                const mE = await fetch(EE, {
                  signal: XE.signal
                });
                if (!mE.ok) throw new Error(`HTTP ${mE.status}`);
                return [EE, await mE.blob()]
              } catch (mE) {
                throw XE.abort(), new AE.m(AE.j.Fetch, `fetching ${EE} failed: ${(0,PE.i)(mE)}`)
              }
            })));
            return new Map(mE)
          } finally {
            mE.removeEventListener("abort", uE)
          }
        }(EE.filter((EE => !EE.startsWith("data:"))), mE);
        return Promise.all(EE.map((EE => {
          var mE;
          return (0, oE.g)(null !== (mE = XE.get(EE)) && void 0 !== mE ? mE : EE)
        })))
      }))
    }

    function bE(EE, mE) {
      const XE = AE.m.from(EE, mE ? AE.j.Optional : AE.j.Error);
      return XE.code !== AE.j.Fetch && XE.code !== AE.j.Error && (0, ME.f)(XE.message), XE
    }

    function HE(EE) {
      return EE.message ? new Error(`the texture worker failed: ${EE.message}`) : new AE.m(AE.j.Load, "the texture worker failed to start")
    }
    class hE {
      constructor(EE) {
        this.worker = EE, this.failure = void 0, this.abandonStep = null, EE.addEventListener("error", (EE => {
          EE.preventDefault(), this.failure ??= HE(EE)
        }))
      }
      static async generateRequired(EE, mE, XE, pE) {
        let lE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : AE.b,
          DE = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        const qE = function() {
          if (eE()) return "this browser has no WebAssembly";
          const EE = (0, LE.q)();
          return "compile" === EE || "instantiate" === EE ? `the core wasm didn't load here (${(0,LE.f)()})` : null
        }();
        if (null !== qE) throw bE(new AE.m(AE.j.Load, qE), !1);
        let CE;
        const IE = new AbortController;
        try {
          CE = new hE(function() {
            try {
              return new UE
            } catch (EE) {
              throw new AE.m(AE.j.Load, `the texture worker failed to start: ${(0,PE.i)(EE)}`)
            }
          }());
          const qE = cE().catch((EE => {
              throw new AE.m(AE.j.Load, function(EE) {
                return `the texture module didn't load (${(0,PE.i)(EE)})`
              }(EE))
            })),
            LE = (async () => {
              const pE = function(EE, mE, XE) {
                const uE = [],
                  OE = new Map,
                  pE = EE => {
                    let mE = OE.get(EE);
                    return void 0 === mE && (mE = uE.length, uE.push(EE), OE.set(EE, mE)), mE
                  },
                  lE = [],
                  UE = [],
                  DE = new Map,
                  qE = (EE, mE) => {
                    const XE = "object" === typeof EE && null !== EE && "animTextures" in EE ? EE.animTextures : void 0;
                    if (!Array.isArray(XE) || !XE.every((EE => "string" === typeof EE))) throw new Error(`Block ${mE} has textureInfo the encoding doesn't cover`);
                    lE.push(XE.length, ...XE.map(pE))
                  };
                let CE = 0;
                for (const LE in EE) {
                  const mE = EE[LE];
                  lE.push(pE(LE));
                  const XE = (mE.transTex ? 1 : 0) | (mE.Oc ? 2 : 0) | (mE.particlesIgnoreBlack ? 4 : 0),
                    uE = "string" === typeof mE.itemTexture ? pE(mE.itemTexture) : 4294967295,
                    OE = `${XE},${uE}`,
                    IE = mE.textureInfo,
                    cE = DE.get(IE);
                  if ((null === cE || void 0 === cE ? void 0 : cE.fields) !== OE)
                    if (DE.set(IE, {
                        entry: CE++,
                        fields: OE
                      }), lE.push(1, XE, uE), "string" === typeof IE) lE.push(1, pE(IE));
                    else if (Array.isArray(IE)) {
                    lE.push(3, IE.length);
                    for (const EE of IE) "string" === typeof EE ? lE.push(0, pE(EE)) : "number" === typeof EE ? (lE.push(2, UE.length), UE.push(EE)) : (lE.push(1), qE(EE, LE))
                  } else IE ? (lE.push(2), qE(IE, LE)) : lE.push(0);
                  else lE.push(0, cE.entry), CE++
                }
                const IE = [];
                for (const LE in mE) IE.push(pE(LE), mE[LE]);
                const cE = new Uint32Array(XE.map(pE));
                return {
                  strings: uE.join("\0"),
                  blocks: new Uint32Array(lE),
                  numbers: new Float64Array(UE),
                  index: new Uint32Array(IE),
                  armour: cE
                }
              }(EE, mE, uE.f.map(OE.d));
              return {
                inputs: pE,
                sources: await yE(XE, IE.signal)
              }
            })(),
            [ME, {
              inputs: eE,
              sources: oE
            }] = await Promise.all([qE, LE]),
            JE = [eE.blocks.buffer, eE.numbers.buffer, eE.index.buffer, eE.armour.buffer, oE.sourceOfName.buffer];
          for (const EE of oE.sources) JE.push(EE.buffer);
          const bE = [],
            {
              assets: HE,
              layerCap: jE,
              warnings: zE
            } = await CE.request({
              type: "required",
              module: ME,
              inputs: eE,
              isDefaultPack: pE,
              maxLayerWidth: lE,
              sheetLayers: DE,
              ...oE
            }, JE, ((EE, mE) => {
              bE[EE] = mE
            }));
          return DE > 0 && (HE.blockAtlasPixels = function(EE, mE) {
            const XE = [];
            for (let uE = 0; uE < mE; uE++) {
              const OE = EE[uE];
              if (void 0 === OE) throw new Error(`the texture worker's sheet ${uE} of ${mE} didn't arrive`);
              XE.push(OE)
            }
            return XE
          }(bE, HE.imagesPerAtlas.length)), TE(zE), {
            assets: HE,
            layerCap: jE,
            worker: CE
          }
        } catch (oE) {
          var ME;
          throw IE.abort(), null === (ME = CE) || void 0 === ME || ME.terminate(), bE(oE, !1)
        }
      }
      async generateOptional() {
        let EE;
        try {
          EE = await this.request({
            type: "optional"
          }, [])
        } catch (mE) {
          throw bE(mE, !0)
        } finally {
          this.terminate()
        }
        return TE(EE.warnings),
          function(EE) {
            let {
              blocks: mE,
              counts: XE,
              values: uE
            } = EE;
            const OE = {};
            let pE = 0;
            for (const [lE, UE] of JE(mE).entries()) {
              const EE = [];
              for (let mE = 0; mE < XE[lE]; mE++, pE += 3) EE.push([uE[pE], uE[pE + 1], uE[pE + 2]]);
              OE[UE] = EE
            }
            return OE
          }(EE)
      }
      terminate() {
        var EE;
        this.worker.terminate(), null === (EE = this.abandonStep) || void 0 === EE || EE.call(this)
      }
      request(EE, mE, XE) {
        return new Promise(((uE, OE) => {
          if (void 0 !== this.failure) return void OE(this.failure);
          let pE = AE.n.None,
            lE = 0,
            UE = null;
          const DE = () => {
            var EE;
            null === (EE = UE) || void 0 === EE || EE.stop(), this.abandonStep = null, this.worker.onmessage = null, this.worker.onerror = null, this.worker.onmessageerror = null
          };
          this.abandonStep = () => {
            DE(), OE(new Error("the texture worker was terminated"))
          }, this.worker.onmessage = mE => {
            let {
              data: qE
            } = mE;
            var CE;
            if ("progress" === qE.type) return pE = qE.stage, lE = qE.wasmBytes, void(null === (CE = UE) || void 0 === CE || CE.restart(pE === AE.n.Generating ? AE.d : AE.g));
            "sheet" === qE.type && XE ? XE(qE.sheet, qE.pixels) : (DE(), "failed" === qE.type ? OE(qE.moduleLoad ? new AE.m(AE.j.Load, qE.reason) : function(EE, mE) {
              let {
                reason: XE,
                stack: uE
              } = EE;
              const OE = new Error(jE(XE, mE));
              void 0 !== uE && (OE.stack = uE);
              return OE
            }(qE, lE)) : qE.type !== EE.type ? OE(new Error(`the texture worker answered ${qE.type} to ${EE.type}`)) : uE(qE))
          }, this.worker.onerror = EE => {
            DE(), OE(HE(EE))
          }, this.worker.onmessageerror = () => {
            DE(), OE(new Error("the texture worker's answer couldn't be read"))
          };
          try {
            this.worker.postMessage(EE, mE), UE = (0, AE.q)((() => {
              DE();
              const mE = new AE.m("required" === EE.type ? `${AE.j.Stalled}${pE}` : AE.j.Optional, jE("the texture worker stopped responding", lE));
              OE(mE)
            }))
          } catch (qE) {
            DE(), OE(qE)
          }
        }))
      }
    }

    function jE(EE, mE) {
      return mE > 0 ? `${EE}, its module's memory ${Math.round(mE/2**20)} MiB` : EE
    }
  },
  41090: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => uE,
      f: () => OE,
      h: () => pE
    });
    const uE = 1024,
      OE = 1024 * uE;

    function pE(EE) {
      return (EE / OE).toFixed(1)
    }
  },
  41095: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => UE,
      g: () => pE,
      k: () => qE
    });
    var uE = XE(8);
    const OE = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function pE(EE) {
      if (EE instanceof WebAssembly.RuntimeError) return !0;
      const mE = EE instanceof Error ? EE.stack : void 0;
      return "string" === typeof mE && OE.test(mE)
    }
    const lE = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function UE(EE) {
      var mE;
      let XE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(EE instanceof Error) || !lE.test(EE.message)) return {};
      if (!("detached" in XE)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, uE.U)(null === (mE = (0, uE.P)(XE, "detached")) || void 0 === mE ? void 0 : mE.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const DE = 500;

    function qE(EE) {
      let mE = "[object Object]";
      try {
        mE = String(EE)
      } catch {}
      if ("[object Object]" !== mE) return mE;
      try {
        var XE, uE;
        return null !== (XE = null === (uE = JSON.stringify(EE)) || void 0 === uE ? void 0 : uE.slice(0, DE)) && void 0 !== XE ? XE : mE
      } catch {
        return mE
      }
    }
  },
  41081: EE => {
    EE.exports = function(EE, mE, XE, uE) {
      var OE = self || window;
      try {
        try {
          var pE;
          try {
            pE = new OE.Blob([EE])
          } catch (qE) {
            (pE = new(OE.BlobBuilder || OE.WebKitBlobBuilder || OE.MozBlobBuilder || OE.MSBlobBuilder)).append(EE), pE = pE.getBlob()
          }
          var lE = OE.URL || OE.webkitURL,
            UE = lE.createObjectURL(pE),
            DE = new OE[mE](UE, XE);
          return lE.revokeObjectURL(UE), DE
        } catch (qE) {
          return new OE[mE]("data:application/javascript,".concat(encodeURIComponent(EE)), XE)
        }
      } catch (qE) {
        if (!uE) throw Error("Inline worker is not supported");
        return new OE[mE](uE, XE)
      }
    }
  },
  41102: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/bloxd_wasm_textures_bg.9d5e36dcc84435173f70.wasm"
  },
  41100: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => DE,
      g: () => qE,
      j: () => CE,
      l: () => pE
    });
    var uE = XE(3387);
    let OE = null;

    function pE() {
      if (null === OE) {
        const EE = (0, uE.i)((EE => {
          EE()
        }));
        OE = {
          core: EE,
          optional: EE
        }
      }
    }

    function lE(EE) {
      return (0, uE.i)((mE => {
        const XE = () => {
          mE()
        };
        (0, uE.p)(EE, XE, XE)
      }))
    }

    function UE(EE, mE) {
      return (0, uE.i)(((XE, OE) => {
        const pE = () => {
          let EE;
          try {
            EE = mE()
          } catch (pE) {
            return void OE(pE)
          }(0, uE.p)(EE, XE, OE)
        };
        (0, uE.p)(EE, pE, pE)
      }))
    }

    function DE(EE) {
      if (null === OE) return EE();
      const mE = UE(OE.core, EE);
      return OE.core = lE(mE), mE
    }

    function qE(EE) {
      if (null === OE) return EE();
      const mE = OE.optional,
        XE = UE((0, uE.i)((EE => {
          const XE = () => {
              EE()
            },
            pE = () => {
              (0, uE.p)((0, uE.i)((EE => {
                const mE = () => {
                  const XE = OE?.core;
                  if (void 0 === XE) return void EE();
                  const pE = () => {
                    OE?.core === XE ? EE() : mE()
                  };
                  (0, uE.p)(XE, pE, pE)
                };
                mE()
              })), XE, XE)
            };
          (0, uE.p)(mE, pE, pE)
        })), EE);
      return OE.optional = lE(XE), XE
    }

    function CE() {
      return null !== OE
    }
  },
  10102: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => lE
    });
    var uE = XE(3375);
    const OE = {
      bloxd_wasm: () => "8ab64c79998e3c98525adb952881b85b2701bfc7f5c347deadb1582a50be12e6",
      bloxd_wasm_client: () => "d0e1a3f2deeb3e3a92ac65d732d60a44357b361b54f97432c34aebbb13d1e54d",
      bloxd_wasm_workers: () => "ceb9bf04698174a2db7197ca1e70e01cc1a68e9102e02c9f0cb4182520883e5d",
      bloxd_wasm_models: () => "aa8ab38b7c41ed6278286976c851973bc1dad638d226ce0974319dc3c300b7a8",
      bloxd_wasm_webgpu: () => "c401bbddc6d462cc7836c0b54266651d5459a8040bfe3b375302019fd3e05464",
      bloxd_wasm_webgl: () => "8c7563d3717fa670490405d516eb56be4598f88dfdbb5010e2e76fd7d64148c7",
      bloxd_wasm_webgl1: () => "fdac81676394e1b2fbda5194c6ad97794481ea284e9aff2b7b923ca2e0376109",
      bloxd_wasm_replay: () => "a4b908ffd7f1b175046743967b33057d83fc068f2c4a7ad69349ddb7ef11e98f",
      bloxd_wasm_recorder: () => "ef589f967cfe224f0543b8baf22105b794c9e0c9010606369dc45268639e75bb",
      bloxd_wasm_anim: () => "eff941fa1e173d5055e6175b186cbac286759246731d719628e38f7503a2439e",
      bloxd_wasm_textures: () => "220e7859d45dad1ee377644a1525b9aad22de7d4e670d08194b2a9943ddefdfb",
      bloxd_wasm_shader_pack: () => "1747e0f7ea1510751652815afa1f59d663b9db6d7fa521d1b0e14c9097b8dfee"
    };
    var pE = XE(7630);

    function lE(EE, mE) {
      const XE = Object.prototype.hasOwnProperty.call(OE, EE) ? OE[EE]() : void 0;
      if (void 0 !== XE) return {
        sha256: XE,
        onMismatch: () => {
          (0, pE.m)(EE, mE)
        },
        onReloaded: () => {
          (0, pE.m)(EE, "reload")
        }
      };
      throw new uE.i(`${EE} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);