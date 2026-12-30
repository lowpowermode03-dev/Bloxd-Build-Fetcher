export const id = 204;
export const ids = [204, 304];
export const modules = {
  42327: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      CAPPED_COUNTS_VISIT_CAP: () => Am,
      reportCappedWasmFailure: () => Pm,
      reportUncappedWasmFailure: () => Bm,
      reportWasmCrash: () => xm,
      reportWasmFailure: () => Dm
    });
    var dm = Um(2483);

    function xm(mm) {
      (0, dm.reportClientError)("wasm_load", mm.message, mm.code)
    }
    const Am = dm.MAX_ERRORS_PER_VISIT - 4;

    function Dm(mm, Hm, Um, xm) {
      (0, dm.reportClientError)(mm, Hm, Um, !1, dm.MAX_ERRORS_PER_VISIT, {
        context: xm
      })
    }

    function Bm(mm, Hm, Um, xm) {
      (0, dm.reportClientError)(mm, Hm, Um, !1, 1 / 0, {
        context: xm
      })
    }

    function Pm(mm, Hm, Um, xm) {
      (0, dm.reportClientError)(mm, Hm, Um, !1, Am, {
        context: xm
      })
    }
  },
  42317: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      WasmTextureWorker: () => qm
    });
    var dm = Um(456),
      xm = Um(6789),
      Am = Um(42325),
      Dm = Um.n(Am);

    function Bm() {
      return Dm()('(()=>{var mm={d:(Hm,Um)=>{for(var dm in Um)mm.o(Um,dm)&&!mm.o(Hm,dm)&&Object.defineProperty(Hm,dm,{enumerable:!0,get:Um[dm]})},o:(mm,Hm)=>Object.prototype.hasOwnProperty.call(mm,Hm),r:mm=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(mm,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(mm,"__esModule",{value:!0})}},Hm={};mm.r(Hm),mm.d(Hm,{LH:()=>Um,MH:()=>dm,default:()=>Cm,initSync:()=>Zm,md:()=>xm});class Um{__destroy_into_raw(){const mm=this.__wbg_ptr;return this.__wbg_ptr=0,Dm.unregister(this),mm}free(){const mm=this.__destroy_into_raw();Xm.yKra(mm,0)}td(mm){const Hm=function(mm,Hm){const Um=Hm(1*mm.length,1)>>>0;return km().set(mm,Um/1),tm=mm.length,Um}(mm,Xm.XgPE),Um=tm;return Xm.YZBh(this.__wbg_ptr,Hm,Um)>>>0}sx(){const mm=Xm.bOho(this.__wbg_ptr);var Hm=Bm(mm[0],mm[1]).slice();return Xm.UDFO(mm[0],4*mm[1],4),Hm}tx(){let mm,Hm;try{const Um=Xm.e731(this.__wbg_ptr);return mm=Um[0],Hm=Um[1],Fm(Um[0],Um[1])}finally{Xm.UDFO(mm,Hm,1)}}fA(){return Xm.Ua1a(this.__wbg_ptr)>>>0}HD(){return Xm.iZU8(this.__wbg_ptr)>>>0}FD(){let mm,Hm;try{const Um=Xm.Oz5m(this.__wbg_ptr);return mm=Um[0],Hm=Um[1],Fm(Um[0],Um[1])}finally{Xm.UDFO(mm,Hm,1)}}ID(){const mm=Xm.jsks(this.__wbg_ptr);var Hm=Bm(mm[0],mm[1]).slice();return Xm.UDFO(mm[0],4*mm[1],4),Hm}MB(){const mm=Xm.ukSm(this.__wbg_ptr);var Hm,Um,dm=(Hm=mm[0],Um=mm[1],Hm>>>=0,Lm().subarray(Hm/8,Hm/8+Um)).slice();return Xm.UDFO(mm[0],8*mm[1],8),dm}VP(){return Xm.LNZ0(this.__wbg_ptr)>>>0}Nb(mm){const Hm=Xm.X2TI(this.__wbg_ptr,mm);if(Hm[1])throw sm(Hm[0])}sb(){Xm.D0Os(this.__wbg_ptr)}Mb(){Xm.a0DI(this.__wbg_ptr)}oh(){const mm=Xm.S45R(this.__wbg_ptr);if(mm[1])throw sm(mm[0])}Qb(){return Xm.bAex(this.__wbg_ptr)>>>0}pb(){const mm=Xm.MgFD(this.__wbg_ptr);if(mm[1])throw sm(mm[0])}qb(mm,Hm){const Um=Xm.BAZ3(this.__wbg_ptr,mm,Hm);if(Um[1])throw sm(Um[0])}cb(mm){let Hm,Um;try{const Am=Xm.bgbu(this.__wbg_ptr,mm);var dm=Am[0],xm=Am[1];if(Am[3])throw dm=0,xm=0,sm(Am[2]);return Hm=dm,Um=xm,Fm(dm,xm)}finally{Xm.UDFO(Hm,Um,1)}}Xb(mm){return Xm.n5MS(this.__wbg_ptr,mm)>>>0}tb(mm){return Xm.taz7(this.__wbg_ptr,mm)>>>0}SL(){const mm=Xm.pwFS(this.__wbg_ptr);var Hm=Bm(mm[0],mm[1]).slice();return Xm.UDFO(mm[0],4*mm[1],4),Hm}jb(){return 0!==Xm.dSdq(this.__wbg_ptr)}constructor(mm,Hm,Um,dm,xm,Am){const Bm=Nm(mm,Xm.XgPE,Xm.Scnk),Pm=tm,Fm=Im(Hm,Xm.XgPE),hm=tm,bm=function(mm,Hm){const Um=Hm(8*mm.length,8)>>>0;return Lm().set(mm,Um/8),tm=mm.length,Um}(Um,Xm.XgPE),am=tm,km=Im(dm,Xm.XgPE),Rm=tm,lm=Im(xm,Xm.XgPE),pm=tm,Mm=Xm.G2Aa(Bm,Pm,Fm,hm,bm,am,km,Rm,lm,pm,Am);if(Mm[2])throw sm(Mm[1]);return this.__wbg_ptr=Mm[0],Dm.register(this,this.__wbg_ptr,this),this}Zb(){let mm,Hm;try{const Um=Xm.jVuA(this.__wbg_ptr);return mm=Um[0],Hm=Um[1],Fm(Um[0],Um[1])}finally{Xm.UDFO(mm,Hm,1)}}Cb(mm,Hm){const Um=Nm(mm,Xm.XgPE,Xm.Scnk),dm=tm,xm=Im(Hm,Xm.XgPE),Am=tm,Dm=Xm.QxUa(this.__wbg_ptr,Um,dm,xm,Am);if(Dm[1])throw sm(Dm[0])}nb(){return Xm.lmer(this.__wbg_ptr)>>>0}ob(){return Xm.yaZa(this.__wbg_ptr)>>>0}Kb(){return Xm.wQAT(this.__wbg_ptr)>>>0}th(){return Xm.W6S9(this.__wbg_ptr)>>>0}warnings(){let mm,Hm;try{const Um=Xm.zpXn(this.__wbg_ptr);return mm=Um[0],Hm=Um[1],Fm(Um[0],Um[1])}finally{Xm.UDFO(mm,Hm,1)}}}function dm(mm,Hm){const Um=Nm(mm,Xm.XgPE,Xm.Scnk),dm=tm,xm=Xm.Zgam(Um,dm,Hm);if(xm[1])throw sm(xm[0])}function xm(){Xm.iz4r()}function Am(){return{__proto__:null,S1iH:{__proto__:null,I7QL:function(mm,Hm){return function(mm){lm===Rm.length&&Rm.push(Rm.length+1);const Hm=lm;return lm=Rm[Hm],Rm[Hm]=mm,Hm}(Error(Fm(mm,Hm)))},NUGX:function(mm,Hm){throw new Error(Fm(mm,Hm))},kOqR:function(mm,Hm){console.error(Fm(mm,Hm))}}}}Symbol.dispose&&(Um.prototype[Symbol.dispose]=Um.prototype.free);const Dm="undefined"===typeof FinalizationRegistry?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((mm=>Xm.yKra(mm,1)));function Bm(mm,Hm){return mm>>>=0,bm().subarray(mm/4,mm/4+Hm)}let Pm=null;function Lm(){return null!==Pm&&0!==Pm.byteLength||(Pm=new Float64Array(Xm.memory.buffer)),Pm}function Fm(mm,Hm){return function(mm,Hm){Km+=Hm,Km>=Mm&&(pm=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0}),pm.decode(),Km=Hm);return pm.decode(km().subarray(mm,mm+Hm))}(mm>>>0,Hm)}let hm=null;function bm(){return null!==hm&&0!==hm.byteLength||(hm=new Uint32Array(Xm.memory.buffer)),hm}let am=null;function km(){return null!==am&&0!==am.byteLength||(am=new Uint8Array(Xm.memory.buffer)),am}let Rm=new Array(1024).fill(void 0);Rm.push(void 0,null,!0,!1);let lm=Rm.length;function Im(mm,Hm){const Um=Hm(4*mm.length,4)>>>0;return bm().set(mm,Um/4),tm=mm.length,Um}function Nm(mm,Hm,Um){if(void 0===Um){const Um=Qm.encode(mm),dm=Hm(Um.length,1)>>>0;return km().subarray(dm,dm+Um.length).set(Um),tm=Um.length,dm}let dm=mm.length,xm=Hm(dm,1)>>>0;const Am=km();let Dm=0;for(;Dm<dm;Dm++){const Hm=mm.charCodeAt(Dm);if(Hm>127)break;Am[xm+Dm]=Hm}if(Dm!==dm){0!==Dm&&(mm=mm.slice(Dm)),xm=Um(xm,dm,dm=Dm+3*mm.length,1)>>>0;const Hm=km().subarray(xm+Dm,xm+dm);Dm+=Qm.encodeInto(mm,Hm).written,xm=Um(xm,dm,Dm,1)>>>0}return tm=Dm,xm}function sm(mm){const Hm=function(mm){return Rm[mm]}(mm);return function(mm){mm<1028||(Rm[mm]=lm,lm=mm)}(mm),Hm}let pm=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0});pm.decode();const Mm=2146435072;let Km=0;const Qm=new TextEncoder;"encodeInto"in Qm||(Qm.encodeInto=function(mm,Hm){const Um=Qm.encode(mm);return Hm.set(Um),{read:mm.length,written:Um.length}});let qm,cm,Xm,tm=0;function jm(mm,Hm){return cm=mm,Xm=mm.exports,qm=Hm,Pm=null,hm=null,am=null,Xm.ocD7(),Xm}function Zm(mm){if(void 0!==Xm)return Xm;void 0!==mm&&(Object.getPrototypeOf(mm)===Object.prototype?({module:mm}=mm):console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));const Hm=Am();mm instanceof WebAssembly.Module||(mm=new WebAssembly.Module(mm));return jm(new WebAssembly.Instance(mm,Hm),mm)}async function Cm(mm){if(void 0!==Xm)return Xm;void 0!==mm&&(Object.getPrototypeOf(mm)===Object.prototype?({module_or_path:mm}=mm):console.warn("using deprecated parameters for the initialization function; pass a single object instead"));const Hm=Am();("string"===typeof mm||"function"===typeof Request&&mm instanceof Request||"function"===typeof URL&&mm instanceof URL)&&(mm=fetch(mm));const{instance:Um,module:dm}=await async function(mm,Hm){if("function"===typeof Response&&mm instanceof Response){if(!mm.ok)throw new Error(`failed to fetch Wasm: ${mm.status} ${mm.statusText} fetching \'${mm.url}\'`);if("function"===typeof WebAssembly.instantiateStreaming)try{return await WebAssembly.instantiateStreaming(mm,Hm)}catch(Um){if(!function(mm){switch(mm){case"basic":case"cors":case"default":return!0}return!1}(mm.type)||"application/wasm"===mm.headers.get("Content-Type"))throw Um;console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\\n",Um)}const dm=await mm.arrayBuffer();return await WebAssembly.instantiate(dm,Hm)}{const Um=await WebAssembly.instantiate(mm,Hm);return Um instanceof WebAssembly.Instance?{instance:Um,module:mm}:Um}}(await mm,Hm);return jm(Um,dm)}let nm=null,om=null;function zm(mm){if(null!==om)throw om;if(null===nm)try{const{memory:Um}=Zm({module:mm});nm={wasm:Hm,memory:Um}}catch(Um){throw om=function(mm,Hm){return new Error(`${mm}: ${Hm instanceof Error?`${Hm.name}: ${Hm.message}`:String(Hm)}`,{cause:Hm})}("instantiate",Um),om}return nm}function Jm(mm){return mm instanceof Error?mm.message:String(mm)}const um=0,Tm=1,em=2,Sm=3,rm=4;Error;function gm(mm){return`the texture module didn\'t load (${Jm(mm)})`}function ym(mm){return""===mm?[]:mm.split("\\0")}const Em=self;let Vm=null,Wm=null,Om=um,fm=0;function Gm(mm){const Hm=performance.now();var Um,dm;(mm!==Om||Hm-fm>=1e3)&&(Om=mm,fm=Hm,Em.postMessage({type:"progress",stage:mm,wasmBytes:null!==(Um=null===(dm=Wm)||void 0===dm?void 0:dm.buffer.byteLength)&&void 0!==Um?Um:0}))}const{FileReaderSync:wm}=self;function Ym(mm){return(new wm).readAsDataURL(new Blob([mm],{type:"image/png"}))}function im(mm,Hm){Em.postMessage({type:"sheet",sheet:mm,pixels:Hm},[Hm.buffer])}function mH(mm){let Hm;Gm(Tm);try{Hm=zm(mm.module)}catch(Dm){return void Em.postMessage({type:"failed",reason:gm(Dm),moduleLoad:!0})}Wm=Hm.memory,Gm(em);const{assets:Um,layerCap:dm,warnings:xm,generator:Am}=function(mm,Hm,Um,dm,xm,Am,Dm){var Bm;const{wasm:Pm,memory:Lm}=mm,{strings:Fm,blocks:hm,numbers:bm,index:am,armour:km}=Hm,Rm=new Pm.LH(Fm,hm,bm,am,km,Um),lm=dm.sources.map((mm=>(null===Am||void 0===Am||Am(em),Rm.td(mm)))),Im=new Uint32Array(2*dm.sourceOfName.length);for(const[tm,jm]of dm.sourceOfName.entries())Im[2*tm]=tm,Im[2*tm+1]=lm[jm];Rm.Cb(dm.names,Im),null===Am||void 0===Am||Am(Sm),Rm.qb(xm,null!==(Bm=null===Dm||void 0===Dm?void 0:Dm.layers)&&void 0!==Bm?Bm:0),null===Am||void 0===Am||Am(rm);const Nm={};for(const[tm,jm]of ym(Rm.Zb()).entries())null===Am||void 0===Am||Am(rm),Nm[jm]=Rm.cb(tm);const sm={},pm=Rm.sx(),Mm=new Map;for(const[tm,jm]of ym(Rm.tx()).entries()){const mm=pm[tm];Mm.has(mm)||(null===Am||void 0===Am||Am(rm),Mm.set(mm,Rm.cb(mm))),sm[jm]=Mm.get(mm)}Rm.sb();const Km=Array.from(Rm.SL()),Qm=[],qm=[],cm=(mm,Hm)=>new Uint8ClampedArray(Lm.buffer,mm,Hm).slice();if(Dm){for(let mm=0;mm<Km.length;mm++)null===Am||void 0===Am||Am(rm),Rm.Nb(mm),Rm.oh(),Qm.push(Dm.dataUrl(new Uint8Array(Lm.buffer,Rm.Kb(),Rm.ob()))),Dm.onSheet(mm,cm(Rm.th(),Rm.nb()));Rm.Mb()}const Xm=Rm.Qb();for(let tm=Xm;tm<Xm+Rm.HD();tm++)null===Am||void 0===Am||Am(rm),Qm.push(Rm.cb(tm)),qm.push(cm(Rm.tb(tm),Rm.Xb(tm)));return{assets:{rotatedBlockTextures:Nm,animatedBlockTextures:sm,blockAtlasArr:Qm,blockAtlasPixels:qm,armourAtlas:Rm.cb(Rm.fA()),imagesPerAtlas:Km,blockAtlasWidth:Rm.VP()},layerCap:Rm.jb()?xm:0,warnings:Rm.warnings(),generator:Rm}}(Hm,mm.inputs,mm.isDefaultPack,{sources:mm.sources,names:mm.names,sourceOfName:mm.sourceOfName},mm.maxLayerWidth,Gm,mm.sheetLayers>0?{layers:mm.sheetLayers,onSheet:im,dataUrl:Ym}:void 0);Vm=Am,Em.postMessage({type:"required",assets:Um,layerCap:dm,warnings:xm},Um.blockAtlasPixels.map((mm=>mm.buffer)))}self.onmessageerror=()=>{Em.postMessage({type:"failed",reason:"the request couldn\'t be deserialised"})},self.onmessage=mm=>{let{data:Hm}=mm;try{"required"===Hm.type?mH(Hm):function(){if(!Vm)throw new Error("No required assets to follow");const{colours:mm,warnings:Hm}=function(mm){return mm.pb(),{colours:{blocks:mm.FD(),counts:mm.ID(),values:mm.MB()},warnings:mm.warnings()}}(Vm);Em.postMessage({type:"optional",...mm,warnings:Hm},[mm.counts.buffer,mm.values.buffer])}()}catch(Um){const mm=Jm(Um),Hm=Um instanceof WebAssembly.RuntimeError?`wasm trapped (${mm})`:mm;Em.postMessage({type:"failed",reason:Hm,stack:Um instanceof Error?Um.stack:void 0})}}})();', "Worker", void 0, Um.p + "generation.worker.c242aa1e.worker.js")
    }
    var Pm = Um(4164),
      Lm = Um(42340),
      Fm = Um(11066);
    let hm = null;

    function bm() {
      return hm ??= (async () => (0, Lm.c)((() => (0, Pm.F)(new URL(new URL(new Um.U(Um(42343)).href, globalThis.location?.href).href), (0, Fm.b)("bloxd_wasm_textures", "optional")))))().catch((mm => {
        throw function(mm, Hm) {
          return new Error(`${mm}: ${Hm instanceof Error?`${Hm.name}: ${Hm.message}`:String(Hm)}`, {
            cause: Hm
          })
        }((0, Pm.M)(mm), mm)
      })), hm
    }
    var am = Um(4159),
      km = (Um(42327), Um(6848), Um(6839));
    Um(2483), Um(42335), Um(42338);
    Um(966);

    function Rm() {
      return "undefined" === typeof WebAssembly
    }
    var lm = Um(6859),
      Im = Um(6850),
      Nm = Um(6824);

    function sm(mm) {
      return "" === mm ? [] : mm.split("\0")
    }

    function pm(mm) {
      if ("" !== mm)
        for (const Hm of mm.split("\n")) console.error(Hm)
    }

    function Mm(mm, Hm) {
      return async function(mm, Hm) {
        const Um = Object.keys(mm),
          dm = [],
          xm = new Map,
          Am = new Uint32Array(Um.length);
        for (const [Dm, Bm] of Um.entries()) {
          const {
            url: Hm
          } = mm[Bm];
          xm.has(Hm) || (xm.set(Hm, dm.length), dm.push(Hm)), Am[Dm] = xm.get(Hm)
        }
        return {
          sources: await Hm(dm),
          names: Um.join("\0"),
          sourceOfName: Am
        }
      }(mm, (async mm => {
        const Um = await async function(mm, Hm) {
          const Um = new AbortController,
            dm = () => {
              Um.abort()
            };
          Hm.addEventListener("abort", dm);
          try {
            const Hm = await Promise.all(mm.map((async mm => {
              try {
                const Hm = await fetch(mm, {
                  signal: Um.signal
                });
                if (!Hm.ok) throw new Error(`HTTP ${Hm.status}`);
                return [mm, await Hm.blob()]
              } catch (Hm) {
                throw Um.abort(), new lm.p(lm.l.Fetch, `fetching ${mm} failed: ${(0,Im.h)(Hm)}`)
              }
            })));
            return new Map(Hm)
          } finally {
            Hm.removeEventListener("abort", dm)
          }
        }(mm.filter((mm => !mm.startsWith("data:"))), Hm);
        return Promise.all(mm.map((mm => {
          var Hm;
          return (0, Nm.f)(null !== (Hm = Um.get(mm)) && void 0 !== Hm ? Hm : mm)
        })))
      }))
    }

    function Km(mm, Hm) {
      const Um = lm.p.from(mm, Hm ? lm.l.Optional : lm.l.Error);
      return Um.code !== lm.l.Fetch && Um.code !== lm.l.Error && (0, km.c)(Um.message), Um
    }

    function Qm(mm) {
      return mm.message ? new Error(`the texture worker failed: ${mm.message}`) : new lm.p(lm.l.Load, "the texture worker failed to start")
    }
    class qm {
      constructor(mm) {
        this.worker = mm, this.failure = void 0, this.abandonStep = null, mm.addEventListener("error", (mm => {
          mm.preventDefault(), this.failure ??= Qm(mm)
        }))
      }
      static async generateRequired(mm, Hm, Um, Am) {
        let Dm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : lm.e,
          Pm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        const Lm = function() {
          if (Rm()) return "this browser has no WebAssembly";
          const mm = (0, am.p)();
          return "compile" === mm || "instantiate" === mm ? `the core wasm didn't load here (${(0,am.f)()})` : null
        }();
        if (null !== Lm) throw Km(new lm.p(lm.l.Load, Lm), !1);
        let Fm;
        const hm = new AbortController;
        try {
          Fm = new qm(function() {
            try {
              return new Bm
            } catch (mm) {
              throw new lm.p(lm.l.Load, `the texture worker failed to start: ${(0,Im.h)(mm)}`)
            }
          }());
          const Lm = bm().catch((mm => {
              throw new lm.p(lm.l.Load, function(mm) {
                return `the texture module didn't load (${(0,Im.h)(mm)})`
              }(mm))
            })),
            am = (async () => {
              const Am = function(mm, Hm, Um) {
                const dm = [],
                  xm = new Map,
                  Am = mm => {
                    let Hm = xm.get(mm);
                    return void 0 === Hm && (Hm = dm.length, dm.push(mm), xm.set(mm, Hm)), Hm
                  },
                  Dm = [],
                  Bm = [],
                  Pm = new Map,
                  Lm = (mm, Hm) => {
                    const Um = "object" === typeof mm && null !== mm && "animTextures" in mm ? mm.animTextures : void 0;
                    if (!Array.isArray(Um) || !Um.every((mm => "string" === typeof mm))) throw new Error(`Block ${Hm} has textureInfo the encoding doesn't cover`);
                    Dm.push(Um.length, ...Um.map(Am))
                  };
                let Fm = 0;
                for (const am in mm) {
                  const Hm = mm[am];
                  Dm.push(Am(am));
                  const Um = (Hm.transTex ? 1 : 0) | (Hm.zb ? 2 : 0) | (Hm.particlesIgnoreBlack ? 4 : 0),
                    dm = "string" === typeof Hm.itemTexture ? Am(Hm.itemTexture) : 4294967295,
                    xm = `${Um},${dm}`,
                    hm = Hm.textureInfo,
                    bm = Pm.get(hm);
                  if ((null === bm || void 0 === bm ? void 0 : bm.fields) !== xm)
                    if (Pm.set(hm, {
                        entry: Fm++,
                        fields: xm
                      }), Dm.push(1, Um, dm), "string" === typeof hm) Dm.push(1, Am(hm));
                    else if (Array.isArray(hm)) {
                    Dm.push(3, hm.length);
                    for (const mm of hm) "string" === typeof mm ? Dm.push(0, Am(mm)) : "number" === typeof mm ? (Dm.push(2, Bm.length), Bm.push(mm)) : (Dm.push(1), Lm(mm, am))
                  } else hm ? (Dm.push(2), Lm(hm, am)) : Dm.push(0);
                  else Dm.push(0, bm.entry), Fm++
                }
                const hm = [];
                for (const am in Hm) hm.push(Am(am), Hm[am]);
                const bm = new Uint32Array(Um.map(Am));
                return {
                  strings: dm.join("\0"),
                  blocks: new Uint32Array(Dm),
                  numbers: new Float64Array(Bm),
                  index: new Uint32Array(hm),
                  armour: bm
                }
              }(mm, Hm, dm.f.map(xm.b));
              return {
                inputs: Am,
                sources: await Mm(Um, hm.signal)
              }
            })(),
            [km, {
              inputs: Rm,
              sources: Nm
            }] = await Promise.all([Lm, am]),
            sm = [Rm.blocks.buffer, Rm.numbers.buffer, Rm.index.buffer, Rm.armour.buffer, Nm.sourceOfName.buffer];
          for (const mm of Nm.sources) sm.push(mm.buffer);
          const Km = [],
            {
              assets: Qm,
              layerCap: cm,
              warnings: Xm
            } = await Fm.request({
              type: "required",
              module: km,
              inputs: Rm,
              isDefaultPack: Am,
              maxLayerWidth: Dm,
              sheetLayers: Pm,
              ...Nm
            }, sm, ((mm, Hm) => {
              Km[mm] = Hm
            }));
          return Pm > 0 && (Qm.blockAtlasPixels = function(mm, Hm) {
            const Um = [];
            for (let dm = 0; dm < Hm; dm++) {
              const xm = mm[dm];
              if (void 0 === xm) throw new Error(`the texture worker's sheet ${dm} of ${Hm} didn't arrive`);
              Um.push(xm)
            }
            return Um
          }(Km, Qm.imagesPerAtlas.length)), pm(Xm), {
            assets: Qm,
            layerCap: cm,
            worker: Fm
          }
        } catch (Nm) {
          var km;
          throw hm.abort(), null === (km = Fm) || void 0 === km || km.terminate(), Km(Nm, !1)
        }
      }
      async generateOptional() {
        let mm;
        try {
          mm = await this.request({
            type: "optional"
          }, [])
        } catch (Hm) {
          throw Km(Hm, !0)
        } finally {
          this.terminate()
        }
        return pm(mm.warnings),
          function(mm) {
            let {
              blocks: Hm,
              counts: Um,
              values: dm
            } = mm;
            const xm = {};
            let Am = 0;
            for (const [Dm, Bm] of sm(Hm).entries()) {
              const mm = [];
              for (let Hm = 0; Hm < Um[Dm]; Hm++, Am += 3) mm.push([dm[Am], dm[Am + 1], dm[Am + 2]]);
              xm[Bm] = mm
            }
            return xm
          }(mm)
      }
      terminate() {
        var mm;
        this.worker.terminate(), null === (mm = this.abandonStep) || void 0 === mm || mm.call(this)
      }
      request(mm, Hm, Um) {
        return new Promise(((dm, xm) => {
          if (void 0 !== this.failure) return void xm(this.failure);
          let Am = lm.q.None,
            Dm = 0,
            Bm = null;
          const Pm = () => {
            var mm;
            null === (mm = Bm) || void 0 === mm || mm.stop(), this.abandonStep = null, this.worker.onmessage = null, this.worker.onerror = null, this.worker.onmessageerror = null
          };
          this.abandonStep = () => {
            Pm(), xm(new Error("the texture worker was terminated"))
          }, this.worker.onmessage = Hm => {
            let {
              data: Lm
            } = Hm;
            var Fm;
            if ("progress" === Lm.type) return Am = Lm.stage, Dm = Lm.wasmBytes, void(null === (Fm = Bm) || void 0 === Fm || Fm.restart(Am === lm.q.Generating ? lm.h : lm.i));
            "sheet" === Lm.type && Um ? Um(Lm.sheet, Lm.pixels) : (Pm(), "failed" === Lm.type ? xm(Lm.moduleLoad ? new lm.p(lm.l.Load, Lm.reason) : function(mm, Hm) {
              let {
                reason: Um,
                stack: dm
              } = mm;
              const xm = new Error(cm(Um, Hm));
              void 0 !== dm && (xm.stack = dm);
              return xm
            }(Lm, Dm)) : Lm.type !== mm.type ? xm(new Error(`the texture worker answered ${Lm.type} to ${mm.type}`)) : dm(Lm))
          }, this.worker.onerror = mm => {
            Pm(), xm(Qm(mm))
          }, this.worker.onmessageerror = () => {
            Pm(), xm(new Error("the texture worker's answer couldn't be read"))
          };
          try {
            this.worker.postMessage(mm, Hm), Bm = (0, lm.t)((() => {
              Pm();
              const Hm = new lm.p("required" === mm.type ? `${lm.l.Stalled}${Am}` : lm.l.Optional, cm("the texture worker stopped responding", Dm));
              xm(Hm)
            }))
          } catch (Lm) {
            Pm(), xm(Lm)
          }
        }))
      }
    }

    function cm(mm, Hm) {
      return Hm > 0 ? `${mm}, its module's memory ${Math.round(Hm/2**20)} MiB` : mm
    }
  },
  42335: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => dm,
      e: () => xm,
      h: () => Am
    });
    const dm = 1024,
      xm = 1024 * dm;

    function Am(mm) {
      return (mm / xm).toFixed(1)
    }
  },
  42338: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Bm,
      e: () => Am,
      g: () => Lm
    });
    var dm = Um(8);
    const xm = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function Am(mm) {
      if (mm instanceof WebAssembly.RuntimeError) return !0;
      const Hm = mm instanceof Error ? mm.stack : void 0;
      return "string" === typeof Hm && xm.test(Hm)
    }
    const Dm = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function Bm(mm) {
      var Hm;
      let Um = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(mm instanceof Error) || !Dm.test(mm.message)) return {};
      if (!("detached" in Um)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, dm.Z)(null === (Hm = (0, dm.V)(Um, "detached")) || void 0 === Hm ? void 0 : Hm.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const Pm = 500;

    function Lm(mm) {
      let Hm = "[object Object]";
      try {
        Hm = String(mm)
      } catch {}
      if ("[object Object]" !== Hm) return Hm;
      try {
        var Um, dm;
        return null !== (Um = null === (dm = JSON.stringify(mm)) || void 0 === dm ? void 0 : dm.slice(0, Pm)) && void 0 !== Um ? Um : Hm
      } catch {
        return Hm
      }
    }
  },
  42325: mm => {
    mm.exports = function(mm, Hm, Um, dm) {
      var xm = self || window;
      try {
        try {
          var Am;
          try {
            Am = new xm.Blob([mm])
          } catch (Lm) {
            (Am = new(xm.BlobBuilder || xm.WebKitBlobBuilder || xm.MozBlobBuilder || xm.MSBlobBuilder)).append(mm), Am = Am.getBlob()
          }
          var Dm = xm.URL || xm.webkitURL,
            Bm = Dm.createObjectURL(Am),
            Pm = new xm[Hm](Bm, Um);
          return Dm.revokeObjectURL(Bm), Pm
        } catch (Lm) {
          return new xm[Hm]("data:application/javascript,".concat(encodeURIComponent(mm)), Um)
        }
      } catch (Lm) {
        if (!dm) throw Error("Inline worker is not supported");
        return new xm[Hm](dm, Um)
      }
    }
  },
  42343: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/bloxd_wasm_textures_bg.11cb8ca62cf940581d29.wasm"
  },
  42340: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Pm,
      f: () => Lm,
      g: () => Fm,
      i: () => Am
    });
    var dm = Um(4176);
    let xm = null;

    function Am() {
      if (null === xm) {
        const mm = (0, dm.g)((mm => {
          mm()
        }));
        xm = {
          core: mm,
          optional: mm
        }
      }
    }

    function Dm(mm) {
      return (0, dm.g)((Hm => {
        const Um = () => {
          Hm()
        };
        (0, dm.l)(mm, Um, Um)
      }))
    }

    function Bm(mm, Hm) {
      return (0, dm.g)(((Um, xm) => {
        const Am = () => {
          let mm;
          try {
            mm = Hm()
          } catch (Am) {
            return void xm(Am)
          }(0, dm.l)(mm, Um, xm)
        };
        (0, dm.l)(mm, Am, Am)
      }))
    }

    function Pm(mm) {
      if (null === xm) return mm();
      const Hm = Bm(xm.core, mm);
      return xm.core = Dm(Hm), Hm
    }

    function Lm(mm) {
      if (null === xm) return mm();
      const Hm = xm.optional,
        Um = Bm((0, dm.g)((mm => {
          const Um = () => {
              mm()
            },
            Am = () => {
              (0, dm.l)((0, dm.g)((mm => {
                const Hm = () => {
                  const Um = xm?.core;
                  if (void 0 === Um) return void mm();
                  const Am = () => {
                    xm?.core === Um ? mm() : Hm()
                  };
                  (0, dm.l)(Um, Am, Am)
                };
                Hm()
              })), Um, Um)
            };
          (0, dm.l)(Hm, Am, Am)
        })), mm);
      return xm.optional = Dm(Um), Um
    }

    function Fm() {
      return null !== xm
    }
  },
  11066: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Dm
    });
    var dm = Um(4164);
    const xm = {
      bloxd_wasm: () => "080fcbd9ffbac58d49ba9377c84847c1d5dfe80b70b8fba24f0bc8e409383526",
      bloxd_wasm_client: () => "666b6bfae30aeb63e81f1018f8a6f2a248b97904b3f56df6bf3307ab64cba811",
      bloxd_wasm_workers: () => "0d16a928c179189e6ed72835047ffc10cbcf4a82b8e3c3569cb84d980695b8a9",
      bloxd_wasm_models: () => "37ce4953d6d0fb69e239b3eceb58f54ec8a2a27bce1ebc2cbb8f6f9befbccb0f",
      bloxd_wasm_webgpu: () => "78b55aa9c4c3695511bad4f0242e234c26bac055eed6d562e0c7540f55bb0466",
      bloxd_wasm_webgl: () => "08abfb1b89cb5fe1816ccde5aaedaf4fdfd933dceb3f60223a61ea7125b861e1",
      bloxd_wasm_webgl1: () => "911ba81bb545b377aeebbe66ce58dbb97db90f4a710ed6fab4a923a9508f1988",
      bloxd_wasm_replay: () => "76f9effce4c8cfb50ff0297c216d69310cdb2c54da84bf8debdded5be2c34f77",
      bloxd_wasm_recorder: () => "cbfb54e7077c7efc4f20936c2ac4b943c21d488d627ef3ada40f58b64e49bafe",
      bloxd_wasm_anim: () => "19920f553f462fb0e6c0cf2b131431ee140d429bc5bddf198b7772ae0854945e",
      bloxd_wasm_textures: () => "d055afce806e31ec8e1ce851108ef896410eb2cf2191f51783eb6409a9360780",
      bloxd_wasm_shader_pack: () => "8728b420385910319821d331bb4c3864dc3787fc95f78eac015c58bd7955d5f3"
    };
    var Am = Um(8276);

    function Dm(mm, Hm) {
      const Um = Object.prototype.hasOwnProperty.call(xm, mm) ? xm[mm]() : void 0;
      if (void 0 !== Um) return {
        sha256: Um,
        onMismatch: () => {
          (0, Am.p)(mm, Hm)
        },
        onReloaded: () => {
          (0, Am.p)(mm, "reload")
        }
      };
      throw new dm.j(`${mm} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);