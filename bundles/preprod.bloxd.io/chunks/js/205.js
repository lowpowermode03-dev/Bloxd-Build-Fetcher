export const id = 205;
export const ids = [205, 306];
export const modules = {
  41923: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      CAPPED_COUNTS_VISIT_CAP: () => Om,
      reportCappedWasmFailure: () => Ym,
      reportUncappedWasmFailure: () => gm,
      reportWasmCrash: () => Xm,
      reportWasmFailure: () => nm
    });
    var am = Qm(2469);

    function Xm(mm) {
      (0, am.reportClientError)("wasm_load", mm.message, mm.code)
    }
    const Om = am.MAX_ERRORS_PER_VISIT - 4;

    function nm(mm, xm, Qm, Xm) {
      (0, am.reportClientError)(mm, xm, Qm, !1, am.MAX_ERRORS_PER_VISIT, {
        context: Xm
      })
    }

    function gm(mm, xm, Qm, Xm) {
      (0, am.reportClientError)(mm, xm, Qm, !1, 1 / 0, {
        context: Xm
      })
    }

    function Ym(mm, xm, Qm, Xm) {
      (0, am.reportClientError)(mm, xm, Qm, !1, Om, {
        context: Xm
      })
    }
  },
  41916: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      WasmTextureWorker: () => om
    });
    var am = Qm(436),
      Xm = Qm(6842),
      Om = Qm(41921),
      nm = Qm.n(Om);

    function gm() {
      return nm()('(()=>{var mm={d:(xm,Qm)=>{for(var am in Qm)mm.o(Qm,am)&&!mm.o(xm,am)&&Object.defineProperty(xm,am,{enumerable:!0,get:Qm[am]})},o:(mm,xm)=>Object.prototype.hasOwnProperty.call(mm,xm),r:mm=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(mm,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(mm,"__esModule",{value:!0})}},xm={};mm.r(xm),mm.d(xm,{tx:()=>Qm,sx:()=>am,default:()=>Gm,initSync:()=>sm,XQ:()=>Xm});class Qm{__destroy_into_raw(){const mm=this.__wbg_ptr;return this.__wbg_ptr=0,nm.unregister(this),mm}free(){const mm=this.__destroy_into_raw();Tm.jRNB(mm,0)}PQ(mm){const xm=function(mm,xm){const Qm=xm(1*mm.length,1)>>>0;return bm().set(mm,Qm/1),rm=mm.length,Qm}(mm,Tm.oeDh),Qm=rm;return Tm.IMc9(this.__wbg_ptr,xm,Qm)>>>0}HQ(){const mm=Tm.D260(this.__wbg_ptr);var xm=gm(mm[0],mm[1]).slice();return Tm.OGXc(mm[0],4*mm[1],4),xm}Za(){let mm,xm;try{const Qm=Tm.EfXx(this.__wbg_ptr);return mm=Qm[0],xm=Qm[1],Km(Qm[0],Qm[1])}finally{Tm.OGXc(mm,xm,1)}}On(){return Tm.TTXA(this.__wbg_ptr)>>>0}en(){return Tm.YHer(this.__wbg_ptr)>>>0}fn(){let mm,xm;try{const Qm=Tm.kpWH(this.__wbg_ptr);return mm=Qm[0],xm=Qm[1],Km(Qm[0],Qm[1])}finally{Tm.OGXc(mm,xm,1)}}In(){const mm=Tm.zOej(this.__wbg_ptr);var xm=gm(mm[0],mm[1]).slice();return Tm.OGXc(mm[0],4*mm[1],4),xm}eg(){const mm=Tm.pX2P(this.__wbg_ptr);var xm,Qm,am=(xm=mm[0],Qm=mm[1],xm>>>=0,cm().subarray(xm/8,xm/8+Qm)).slice();return Tm.OGXc(mm[0],8*mm[1],8),am}wg(){return Tm.eUgI(this.__wbg_ptr)>>>0}Ay(mm){const xm=Tm.VsBy(this.__wbg_ptr,mm);if(xm[1])throw tm(xm[0])}Zy(){Tm.c67D(this.__wbg_ptr)}oy(){Tm.Zumd(this.__wbg_ptr)}ec(){const mm=Tm.X6QR(this.__wbg_ptr);if(mm[1])throw tm(mm[0])}Ty(){return Tm.ymw6(this.__wbg_ptr)>>>0}ky(){const mm=Tm.l9UU(this.__wbg_ptr);if(mm[1])throw tm(mm[0])}sy(mm,xm){const Qm=Tm.jF0H(this.__wbg_ptr,mm,xm);if(Qm[1])throw tm(Qm[0])}Gy(mm){let xm,Qm;try{const Om=Tm.pswv(this.__wbg_ptr,mm);var am=Om[0],Xm=Om[1];if(Om[3])throw am=0,Xm=0,tm(Om[2]);return xm=am,Qm=Xm,Km(am,Xm)}finally{Tm.OGXc(xm,Qm,1)}}hy(mm){return Tm.lhn4(this.__wbg_ptr,mm)>>>0}Uy(mm){return Tm.IHIj(this.__wbg_ptr,mm)>>>0}ac(){const mm=Tm.qpX5(this.__wbg_ptr);var xm=gm(mm[0],mm[1]).slice();return Tm.OGXc(mm[0],4*mm[1],4),xm}Ny(){return 0!==Tm.cAQw(this.__wbg_ptr)}constructor(mm,xm,Qm,am,Xm,Om){const gm=Pm(mm,Tm.oeDh,Tm.Sa6r),Ym=rm,Km=um(xm,Tm.oeDh),ym=rm,em=function(mm,xm){const Qm=xm(8*mm.length,8)>>>0;return cm().set(mm,Qm/8),rm=mm.length,Qm}(Qm,Tm.oeDh),Fm=rm,bm=um(am,Tm.oeDh),Vm=rm,Dm=um(Xm,Tm.oeDh),Jm=rm,Am=Tm.BE0p(gm,Ym,Km,ym,em,Fm,bm,Vm,Dm,Jm,Om);if(Am[2])throw tm(Am[1]);return this.__wbg_ptr=Am[0],nm.register(this,this.__wbg_ptr,this),this}wy(){let mm,xm;try{const Qm=Tm.KzOI(this.__wbg_ptr);return mm=Qm[0],xm=Qm[1],Km(Qm[0],Qm[1])}finally{Tm.OGXc(mm,xm,1)}}Iy(mm,xm){const Qm=Pm(mm,Tm.oeDh,Tm.Sa6r),am=rm,Xm=um(xm,Tm.oeDh),Om=rm,nm=Tm.Q42O(this.__wbg_ptr,Qm,am,Xm,Om);if(nm[1])throw tm(nm[0])}Ey(){return Tm.LjNs(this.__wbg_ptr)>>>0}py(){return Tm.CAda(this.__wbg_ptr)>>>0}Sy(){return Tm.xPBp(this.__wbg_ptr)>>>0}cc(){return Tm.WMo3(this.__wbg_ptr)>>>0}warnings(){let mm,xm;try{const Qm=Tm.LLTB(this.__wbg_ptr);return mm=Qm[0],xm=Qm[1],Km(Qm[0],Qm[1])}finally{Tm.OGXc(mm,xm,1)}}}function am(mm,xm){const Qm=Pm(mm,Tm.oeDh,Tm.Sa6r),am=rm,Xm=Tm.fRK1(Qm,am,xm);if(Xm[1])throw tm(Xm[0])}function Xm(){Tm.iw23()}function Om(){return{__proto__:null,oTFk:{__proto__:null,Y8U9:function(mm,xm){return function(mm){Dm===Vm.length&&Vm.push(Vm.length+1);const xm=Dm;return Dm=Vm[xm],Vm[xm]=mm,xm}(Error(Km(mm,xm)))},g1aR:function(mm,xm){throw new Error(Km(mm,xm))},cdiz:function(mm,xm){console.error(Km(mm,xm))}}}}Symbol.dispose&&(Qm.prototype[Symbol.dispose]=Qm.prototype.free);const nm="undefined"===typeof FinalizationRegistry?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((mm=>Tm.jRNB(mm,1)));function gm(mm,xm){return mm>>>=0,em().subarray(mm/4,mm/4+xm)}let Ym=null;function cm(){return null!==Ym&&0!==Ym.byteLength||(Ym=new Float64Array(Tm.memory.buffer)),Ym}function Km(mm,xm){return function(mm,xm){Zm+=xm,Zm>=Am&&(Jm=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0}),Jm.decode(),Zm=xm);return Jm.decode(bm().subarray(mm,mm+xm))}(mm>>>0,xm)}let ym=null;function em(){return null!==ym&&0!==ym.byteLength||(ym=new Uint32Array(Tm.memory.buffer)),ym}let Fm=null;function bm(){return null!==Fm&&0!==Fm.byteLength||(Fm=new Uint8Array(Tm.memory.buffer)),Fm}let Vm=new Array(1024).fill(void 0);Vm.push(void 0,null,!0,!1);let Dm=Vm.length;function um(mm,xm){const Qm=xm(4*mm.length,4)>>>0;return em().set(mm,Qm/4),rm=mm.length,Qm}function Pm(mm,xm,Qm){if(void 0===Qm){const Qm=km.encode(mm),am=xm(Qm.length,1)>>>0;return bm().subarray(am,am+Qm.length).set(Qm),rm=Qm.length,am}let am=mm.length,Xm=xm(am,1)>>>0;const Om=bm();let nm=0;for(;nm<am;nm++){const xm=mm.charCodeAt(nm);if(xm>127)break;Om[Xm+nm]=xm}if(nm!==am){0!==nm&&(mm=mm.slice(nm)),Xm=Qm(Xm,am,am=nm+3*mm.length,1)>>>0;const xm=bm().subarray(Xm+nm,Xm+am);nm+=km.encodeInto(mm,xm).written,Xm=Qm(Xm,am,nm,1)>>>0}return rm=nm,Xm}function tm(mm){const xm=function(mm){return Vm[mm]}(mm);return function(mm){mm<1028||(Vm[mm]=Dm,Dm=mm)}(mm),xm}let Jm=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0});Jm.decode();const Am=2146435072;let Zm=0;const km=new TextEncoder;"encodeInto"in km||(km.encodeInto=function(mm,xm){const Qm=km.encode(mm);return xm.set(Qm),{read:mm.length,written:Qm.length}});let om,Sm,Tm,rm=0;function dm(mm,xm){return Sm=mm,Tm=mm.exports,om=xm,Ym=null,ym=null,Fm=null,Tm.jZ4M(),Tm}function sm(mm){if(void 0!==Tm)return Tm;void 0!==mm&&(Object.getPrototypeOf(mm)===Object.prototype?({module:mm}=mm):console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));const xm=Om();mm instanceof WebAssembly.Module||(mm=new WebAssembly.Module(mm));return dm(new WebAssembly.Instance(mm,xm),mm)}async function Gm(mm){if(void 0!==Tm)return Tm;void 0!==mm&&(Object.getPrototypeOf(mm)===Object.prototype?({module_or_path:mm}=mm):console.warn("using deprecated parameters for the initialization function; pass a single object instead"));const xm=Om();("string"===typeof mm||"function"===typeof Request&&mm instanceof Request||"function"===typeof URL&&mm instanceof URL)&&(mm=fetch(mm));const{instance:Qm,module:am}=await async function(mm,xm){if("function"===typeof Response&&mm instanceof Response){if(!mm.ok)throw new Error(`failed to fetch Wasm: ${mm.status} ${mm.statusText} fetching \'${mm.url}\'`);if("function"===typeof WebAssembly.instantiateStreaming)try{return await WebAssembly.instantiateStreaming(mm,xm)}catch(Qm){if(!function(mm){switch(mm){case"basic":case"cors":case"default":return!0}return!1}(mm.type)||"application/wasm"===mm.headers.get("Content-Type"))throw Qm;console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\\n",Qm)}const am=await mm.arrayBuffer();return await WebAssembly.instantiate(am,xm)}{const Qm=await WebAssembly.instantiate(mm,xm);return Qm instanceof WebAssembly.Instance?{instance:Qm,module:mm}:Qm}}(await mm,xm);return dm(Qm,am)}let fm=null,hm=null;function Um(mm){if(null!==hm)throw hm;if(null===fm)try{const{memory:Qm}=sm({module:mm});fm={wasm:xm,memory:Qm}}catch(Qm){throw hm=function(mm,xm){return new Error(`${mm}: ${xm instanceof Error?`${xm.name}: ${xm.message}`:String(xm)}`,{cause:xm})}("instantiate",Qm),hm}return fm}function Nm(mm){return mm instanceof Error?mm.message:String(mm)}const wm=0,Im=1,Em=2,Bm=3,pm=4;Error;function lm(mm){return`the texture module didn\'t load (${Nm(mm)})`}function Mm(mm){return""===mm?[]:mm.split("\\0")}const im=self;let Wm=null,jm=null,qm=wm,zm=0;function Lm(mm){const xm=performance.now();var Qm,am;(mm!==qm||xm-zm>=1e3)&&(qm=mm,zm=xm,im.postMessage({type:"progress",stage:mm,wasmBytes:null!==(Qm=null===(am=jm)||void 0===am?void 0:am.buffer.byteLength)&&void 0!==Qm?Qm:0}))}const{FileReaderSync:Cm}=self;function Rm(mm){return(new Cm).readAsDataURL(new Blob([mm],{type:"image/png"}))}function Hm(mm,xm){im.postMessage({type:"sheet",sheet:mm,pixels:xm},[xm.buffer])}function mx(mm){let xm;Lm(Im);try{xm=Um(mm.module)}catch(nm){return void im.postMessage({type:"failed",reason:lm(nm),moduleLoad:!0})}jm=xm.memory,Lm(Em);const{assets:Qm,layerCap:am,warnings:Xm,generator:Om}=function(mm,xm,Qm,am,Xm,Om,nm){var gm;const{wasm:Ym,memory:cm}=mm,{strings:Km,blocks:ym,numbers:em,index:Fm,armour:bm}=xm,Vm=new Ym.tx(Km,ym,em,Fm,bm,Qm),Dm=am.sources.map((mm=>(null===Om||void 0===Om||Om(Em),Vm.PQ(mm)))),um=new Uint32Array(2*am.sourceOfName.length);for(const[rm,dm]of am.sourceOfName.entries())um[2*rm]=rm,um[2*rm+1]=Dm[dm];Vm.Iy(am.names,um),null===Om||void 0===Om||Om(Bm),Vm.sy(Xm,null!==(gm=null===nm||void 0===nm?void 0:nm.layers)&&void 0!==gm?gm:0),null===Om||void 0===Om||Om(pm);const Pm={};for(const[rm,dm]of Mm(Vm.wy()).entries())null===Om||void 0===Om||Om(pm),Pm[dm]=Vm.Gy(rm);const tm={},Jm=Vm.HQ(),Am=new Map;for(const[rm,dm]of Mm(Vm.Za()).entries()){const mm=Jm[rm];Am.has(mm)||(null===Om||void 0===Om||Om(pm),Am.set(mm,Vm.Gy(mm))),tm[dm]=Am.get(mm)}Vm.Zy();const Zm=Array.from(Vm.ac()),km=[],om=[],Sm=(mm,xm)=>new Uint8ClampedArray(cm.buffer,mm,xm).slice();if(nm){for(let mm=0;mm<Zm.length;mm++)null===Om||void 0===Om||Om(pm),Vm.Ay(mm),Vm.ec(),km.push(nm.dataUrl(new Uint8Array(cm.buffer,Vm.Sy(),Vm.py()))),nm.onSheet(mm,Sm(Vm.cc(),Vm.Ey()));Vm.oy()}const Tm=Vm.Ty();for(let rm=Tm;rm<Tm+Vm.en();rm++)null===Om||void 0===Om||Om(pm),km.push(Vm.Gy(rm)),om.push(Sm(Vm.Uy(rm),Vm.hy(rm)));return{assets:{rotatedBlockTextures:Pm,animatedBlockTextures:tm,blockAtlasArr:km,blockAtlasPixels:om,armourAtlas:Vm.Gy(Vm.On()),imagesPerAtlas:Zm,blockAtlasWidth:Vm.wg()},layerCap:Vm.Ny()?Xm:0,warnings:Vm.warnings(),generator:Vm}}(xm,mm.inputs,mm.isDefaultPack,{sources:mm.sources,names:mm.names,sourceOfName:mm.sourceOfName},mm.maxLayerWidth,Lm,mm.sheetLayers>0?{layers:mm.sheetLayers,onSheet:Hm,dataUrl:Rm}:void 0);Wm=Om,im.postMessage({type:"required",assets:Qm,layerCap:am,warnings:Xm},Qm.blockAtlasPixels.map((mm=>mm.buffer)))}self.onmessageerror=()=>{im.postMessage({type:"failed",reason:"the request couldn\'t be deserialised"})},self.onmessage=mm=>{let{data:xm}=mm;try{"required"===xm.type?mx(xm):function(){if(!Wm)throw new Error("No required assets to follow");const{colours:mm,warnings:xm}=function(mm){return mm.ky(),{colours:{blocks:mm.fn(),counts:mm.In(),values:mm.eg()},warnings:mm.warnings()}}(Wm);im.postMessage({type:"optional",...mm,warnings:xm},[mm.counts.buffer,mm.values.buffer])}()}catch(Qm){const mm=Nm(Qm),xm=Qm instanceof WebAssembly.RuntimeError?`wasm trapped (${mm})`:mm;im.postMessage({type:"failed",reason:xm,stack:Qm instanceof Error?Qm.stack:void 0})}}})();', "Worker", void 0, Qm.p + "generation.worker.985f1823.worker.js")
    }
    var Ym = Qm(4176),
      cm = Qm(41947),
      Km = Qm(11069);
    let ym = null;

    function em() {
      return ym ??= (async () => (0, cm.c)((() => (0, Ym.B)(new URL(new URL(new Qm.U(Qm(41949)).href, globalThis.location?.href).href), (0, Km.d)("bloxd_wasm_textures", "optional")))))().catch((mm => {
        throw function(mm, xm) {
          return new Error(`${mm}: ${xm instanceof Error?`${xm.name}: ${xm.message}`:String(xm)}`, {
            cause: xm
          })
        }((0, Ym.D)(mm), mm)
      })), ym
    }
    var Fm = Qm(4168),
      bm = (Qm(41923), Qm(6905), Qm(6897));
    Qm(2469), Qm(41929), Qm(41938);
    Qm(978);

    function Vm() {
      return "undefined" === typeof WebAssembly
    }
    var Dm = Qm(6919),
      um = Qm(6910),
      Pm = Qm(6882);

    function tm(mm) {
      return "" === mm ? [] : mm.split("\0")
    }

    function Jm(mm) {
      if ("" !== mm)
        for (const xm of mm.split("\n")) console.error(xm)
    }

    function Am(mm, xm) {
      return async function(mm, xm) {
        const Qm = Object.keys(mm),
          am = [],
          Xm = new Map,
          Om = new Uint32Array(Qm.length);
        for (const [nm, gm] of Qm.entries()) {
          const {
            url: xm
          } = mm[gm];
          Xm.has(xm) || (Xm.set(xm, am.length), am.push(xm)), Om[nm] = Xm.get(xm)
        }
        return {
          sources: await xm(am),
          names: Qm.join("\0"),
          sourceOfName: Om
        }
      }(mm, (async mm => {
        const Qm = await async function(mm, xm) {
          const Qm = new AbortController,
            am = () => {
              Qm.abort()
            };
          xm.addEventListener("abort", am);
          try {
            const xm = await Promise.all(mm.map((async mm => {
              try {
                const xm = await fetch(mm, {
                  signal: Qm.signal
                });
                if (!xm.ok) throw new Error(`HTTP ${xm.status}`);
                return [mm, await xm.blob()]
              } catch (xm) {
                throw Qm.abort(), new Dm.r(Dm.n.Fetch, `fetching ${mm} failed: ${(0,um.h)(xm)}`)
              }
            })));
            return new Map(xm)
          } finally {
            xm.removeEventListener("abort", am)
          }
        }(mm.filter((mm => !mm.startsWith("data:"))), xm);
        return Promise.all(mm.map((mm => {
          var xm;
          return (0, Pm.d)(null !== (xm = Qm.get(mm)) && void 0 !== xm ? xm : mm)
        })))
      }))
    }

    function Zm(mm, xm) {
      const Qm = Dm.r.from(mm, xm ? Dm.n.Optional : Dm.n.Error);
      return Qm.code !== Dm.n.Fetch && Qm.code !== Dm.n.Error && (0, bm.c)(Qm.message), Qm
    }

    function km(mm) {
      return mm.message ? new Error(`the texture worker failed: ${mm.message}`) : new Dm.r(Dm.n.Load, "the texture worker failed to start")
    }
    class om {
      constructor(mm) {
        this.worker = mm, this.failure = void 0, this.abandonStep = null, mm.addEventListener("error", (mm => {
          mm.preventDefault(), this.failure ??= km(mm)
        }))
      }
      static async generateRequired(mm, xm, Qm, Om) {
        let nm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Dm.c,
          Ym = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        const cm = function() {
          if (Vm()) return "this browser has no WebAssembly";
          const mm = (0, Fm.p)();
          return "compile" === mm || "instantiate" === mm ? `the core wasm didn't load here (${(0,Fm.i)()})` : null
        }();
        if (null !== cm) throw Zm(new Dm.r(Dm.n.Load, cm), !1);
        let Km;
        const ym = new AbortController;
        try {
          Km = new om(function() {
            try {
              return new gm
            } catch (mm) {
              throw new Dm.r(Dm.n.Load, `the texture worker failed to start: ${(0,um.h)(mm)}`)
            }
          }());
          const cm = em().catch((mm => {
              throw new Dm.r(Dm.n.Load, function(mm) {
                return `the texture module didn't load (${(0,um.h)(mm)})`
              }(mm))
            })),
            Fm = (async () => {
              const Om = function(mm, xm, Qm) {
                const am = [],
                  Xm = new Map,
                  Om = mm => {
                    let xm = Xm.get(mm);
                    return void 0 === xm && (xm = am.length, am.push(mm), Xm.set(mm, xm)), xm
                  },
                  nm = [],
                  gm = [],
                  Ym = new Map,
                  cm = (mm, xm) => {
                    const Qm = "object" === typeof mm && null !== mm && "animTextures" in mm ? mm.animTextures : void 0;
                    if (!Array.isArray(Qm) || !Qm.every((mm => "string" === typeof mm))) throw new Error(`Block ${xm} has textureInfo the encoding doesn't cover`);
                    nm.push(Qm.length, ...Qm.map(Om))
                  };
                let Km = 0;
                for (const Fm in mm) {
                  const xm = mm[Fm];
                  nm.push(Om(Fm));
                  const Qm = (xm.transTex ? 1 : 0) | (xm.ly ? 2 : 0) | (xm.particlesIgnoreBlack ? 4 : 0),
                    am = "string" === typeof xm.itemTexture ? Om(xm.itemTexture) : 4294967295,
                    Xm = `${Qm},${am}`,
                    ym = xm.textureInfo,
                    em = Ym.get(ym);
                  if ((null === em || void 0 === em ? void 0 : em.fields) !== Xm)
                    if (Ym.set(ym, {
                        entry: Km++,
                        fields: Xm
                      }), nm.push(1, Qm, am), "string" === typeof ym) nm.push(1, Om(ym));
                    else if (Array.isArray(ym)) {
                    nm.push(3, ym.length);
                    for (const mm of ym) "string" === typeof mm ? nm.push(0, Om(mm)) : "number" === typeof mm ? (nm.push(2, gm.length), gm.push(mm)) : (nm.push(1), cm(mm, Fm))
                  } else ym ? (nm.push(2), cm(ym, Fm)) : nm.push(0);
                  else nm.push(0, em.entry), Km++
                }
                const ym = [];
                for (const Fm in xm) ym.push(Om(Fm), xm[Fm]);
                const em = new Uint32Array(Qm.map(Om));
                return {
                  strings: am.join("\0"),
                  blocks: new Uint32Array(nm),
                  numbers: new Float64Array(gm),
                  index: new Uint32Array(ym),
                  armour: em
                }
              }(mm, xm, am.d.map(Xm.d));
              return {
                inputs: Om,
                sources: await Am(Qm, ym.signal)
              }
            })(),
            [bm, {
              inputs: Vm,
              sources: Pm
            }] = await Promise.all([cm, Fm]),
            tm = [Vm.blocks.buffer, Vm.numbers.buffer, Vm.index.buffer, Vm.armour.buffer, Pm.sourceOfName.buffer];
          for (const mm of Pm.sources) tm.push(mm.buffer);
          const Zm = [],
            {
              assets: km,
              layerCap: Sm,
              warnings: Tm
            } = await Km.request({
              type: "required",
              module: bm,
              inputs: Vm,
              isDefaultPack: Om,
              maxLayerWidth: nm,
              sheetLayers: Ym,
              ...Pm
            }, tm, ((mm, xm) => {
              Zm[mm] = xm
            }));
          return Ym > 0 && (km.blockAtlasPixels = function(mm, xm) {
            const Qm = [];
            for (let am = 0; am < xm; am++) {
              const Xm = mm[am];
              if (void 0 === Xm) throw new Error(`the texture worker's sheet ${am} of ${xm} didn't arrive`);
              Qm.push(Xm)
            }
            return Qm
          }(Zm, km.imagesPerAtlas.length)), Jm(Tm), {
            assets: km,
            layerCap: Sm,
            worker: Km
          }
        } catch (Pm) {
          var bm;
          throw ym.abort(), null === (bm = Km) || void 0 === bm || bm.terminate(), Zm(Pm, !1)
        }
      }
      async generateOptional() {
        let mm;
        try {
          mm = await this.request({
            type: "optional"
          }, [])
        } catch (xm) {
          throw Zm(xm, !0)
        } finally {
          this.terminate()
        }
        return Jm(mm.warnings),
          function(mm) {
            let {
              blocks: xm,
              counts: Qm,
              values: am
            } = mm;
            const Xm = {};
            let Om = 0;
            for (const [nm, gm] of tm(xm).entries()) {
              const mm = [];
              for (let xm = 0; xm < Qm[nm]; xm++, Om += 3) mm.push([am[Om], am[Om + 1], am[Om + 2]]);
              Xm[gm] = mm
            }
            return Xm
          }(mm)
      }
      terminate() {
        var mm;
        this.worker.terminate(), null === (mm = this.abandonStep) || void 0 === mm || mm.call(this)
      }
      request(mm, xm, Qm) {
        return new Promise(((am, Xm) => {
          if (void 0 !== this.failure) return void Xm(this.failure);
          let Om = Dm.v.None,
            nm = 0,
            gm = null;
          const Ym = () => {
            var mm;
            null === (mm = gm) || void 0 === mm || mm.stop(), this.abandonStep = null, this.worker.onmessage = null, this.worker.onerror = null, this.worker.onmessageerror = null
          };
          this.abandonStep = () => {
            Ym(), Xm(new Error("the texture worker was terminated"))
          }, this.worker.onmessage = xm => {
            let {
              data: cm
            } = xm;
            var Km;
            if ("progress" === cm.type) return Om = cm.stage, nm = cm.wasmBytes, void(null === (Km = gm) || void 0 === Km || Km.restart(Om === Dm.v.Generating ? Dm.f : Dm.j));
            "sheet" === cm.type && Qm ? Qm(cm.sheet, cm.pixels) : (Ym(), "failed" === cm.type ? Xm(cm.moduleLoad ? new Dm.r(Dm.n.Load, cm.reason) : function(mm, xm) {
              let {
                reason: Qm,
                stack: am
              } = mm;
              const Xm = new Error(Sm(Qm, xm));
              void 0 !== am && (Xm.stack = am);
              return Xm
            }(cm, nm)) : cm.type !== mm.type ? Xm(new Error(`the texture worker answered ${cm.type} to ${mm.type}`)) : am(cm))
          }, this.worker.onerror = mm => {
            Ym(), Xm(km(mm))
          }, this.worker.onmessageerror = () => {
            Ym(), Xm(new Error("the texture worker's answer couldn't be read"))
          };
          try {
            this.worker.postMessage(mm, xm), gm = (0, Dm.z)((() => {
              Ym();
              const xm = new Dm.r("required" === mm.type ? `${Dm.n.Stalled}${Om}` : Dm.n.Optional, Sm("the texture worker stopped responding", nm));
              Xm(xm)
            }))
          } catch (cm) {
            Ym(), Xm(cm)
          }
        }))
      }
    }

    function Sm(mm, xm) {
      return xm > 0 ? `${mm}, its module's memory ${Math.round(xm/2**20)} MiB` : mm
    }
  },
  41929: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => am,
      h: () => Xm,
      l: () => Om
    });
    const am = 1024,
      Xm = 1024 * am;

    function Om(mm) {
      return (mm / Xm).toFixed(1)
    }
  },
  41938: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => gm,
      c: () => Om,
      d: () => cm
    });
    var am = Qm(10);
    const Xm = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function Om(mm) {
      if (mm instanceof WebAssembly.RuntimeError) return !0;
      const xm = mm instanceof Error ? mm.stack : void 0;
      return "string" === typeof xm && Xm.test(xm)
    }
    const nm = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function gm(mm) {
      var xm;
      let Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(mm instanceof Error) || !nm.test(mm.message)) return {};
      if (!("detached" in Qm)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, am.U)(null === (xm = (0, am.M)(Qm, "detached")) || void 0 === xm ? void 0 : xm.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const Ym = 500;

    function cm(mm) {
      let xm = "[object Object]";
      try {
        xm = String(mm)
      } catch {}
      if ("[object Object]" !== xm) return xm;
      try {
        var Qm, am;
        return null !== (Qm = null === (am = JSON.stringify(mm)) || void 0 === am ? void 0 : am.slice(0, Ym)) && void 0 !== Qm ? Qm : xm
      } catch {
        return xm
      }
    }
  },
  41921: mm => {
    mm.exports = function(mm, xm, Qm, am) {
      var Xm = self || window;
      try {
        try {
          var Om;
          try {
            Om = new Xm.Blob([mm])
          } catch (cm) {
            (Om = new(Xm.BlobBuilder || Xm.WebKitBlobBuilder || Xm.MozBlobBuilder || Xm.MSBlobBuilder)).append(mm), Om = Om.getBlob()
          }
          var nm = Xm.URL || Xm.webkitURL,
            gm = nm.createObjectURL(Om),
            Ym = new Xm[xm](gm, Qm);
          return nm.revokeObjectURL(gm), Ym
        } catch (cm) {
          return new Xm[xm]("data:application/javascript,".concat(encodeURIComponent(mm)), Qm)
        }
      } catch (cm) {
        if (!am) throw Error("Inline worker is not supported");
        return new Xm[xm](am, Qm)
      }
    }
  },
  41949: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/bloxd_wasm_textures_bg.a0abd7b53707c2dc16d8.wasm"
  },
  41947: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Ym,
      e: () => cm,
      f: () => Km,
      g: () => Om
    });
    var am = Qm(4182);
    let Xm = null;

    function Om() {
      if (null === Xm) {
        const mm = (0, am.l)((mm => {
          mm()
        }));
        Xm = {
          core: mm,
          optional: mm
        }
      }
    }

    function nm(mm) {
      return (0, am.l)((xm => {
        const Qm = () => {
          xm()
        };
        (0, am.u)(mm, Qm, Qm)
      }))
    }

    function gm(mm, xm) {
      return (0, am.l)(((Qm, Xm) => {
        const Om = () => {
          let mm;
          try {
            mm = xm()
          } catch (Om) {
            return void Xm(Om)
          }(0, am.u)(mm, Qm, Xm)
        };
        (0, am.u)(mm, Om, Om)
      }))
    }

    function Ym(mm) {
      if (null === Xm) return mm();
      const xm = gm(Xm.core, mm);
      return Xm.core = nm(xm), xm
    }

    function cm(mm) {
      if (null === Xm) return mm();
      const xm = Xm.optional,
        Qm = gm((0, am.l)((mm => {
          const Qm = () => {
              mm()
            },
            Om = () => {
              (0, am.u)((0, am.l)((mm => {
                const xm = () => {
                  const Qm = Xm?.core;
                  if (void 0 === Qm) return void mm();
                  const Om = () => {
                    Xm?.core === Qm ? mm() : xm()
                  };
                  (0, am.u)(Qm, Om, Om)
                };
                xm()
              })), Qm, Qm)
            };
          (0, am.u)(xm, Om, Om)
        })), mm);
      return Xm.optional = nm(Qm), Qm
    }

    function Km() {
      return null !== Xm
    }
  },
  11069: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => nm
    });
    var am = Qm(4176);
    const Xm = {
      bloxd_wasm: () => "322627dcd18ed9f5187fcd654a44696aa56bc474c4c7f3d77d111ea4e4bc6ef2",
      bloxd_wasm_client: () => "83b73ae97fa9fb1271c2edbb583493976ce846b9e946979e3306c290b2f723b6",
      bloxd_wasm_workers: () => "6f724ba16b49b043c32a2f47e75d3e35b65afa513bfa6cbaacbce7cb3fd8af88",
      bloxd_wasm_models: () => "1ec358e5f84606ca5d427b4ef51fbccf6c64d5b312cbbe9b4f0de44d06da9bdc",
      bloxd_wasm_webgpu: () => "b400becfde18e5bad49f30950f1ac018cec5ac378ad3908ca7875bc761c1b7d3",
      bloxd_wasm_webgl: () => "20120ac1b09ddc62d0fe7b080febbc4c501ef97ae07b82c75495d4ac0f8ad684",
      bloxd_wasm_webgl1: () => "8a769de1ef15ebe1c9d9f219fa7dcf2cdf1474fd7bee7b101af69ab96550e9c8",
      bloxd_wasm_replay: () => "4b599687275f9463da17222c8dd82e12898ce899197fe8e3559739c055742fe3",
      bloxd_wasm_recorder: () => "c6b414eb38ae8354fbcbf981a5d45e6884be2b5aee62bb43ac77f86b503dca49",
      bloxd_wasm_anim: () => "e974d3dc478344047d0475be9d3bf84ceefb2eba62f3043f502328b4fc40d05d",
      bloxd_wasm_textures: () => "0c46d9a17a7f7b3692f8bc1e14281a93ef62655a6a788ff5deefe242545f3bc5",
      bloxd_wasm_shader_pack: () => "a729c00b2d3047b6338485eb9fa6eb683834e184f209428e66c201123348b328"
    };
    var Om = Qm(8265);

    function nm(mm, xm) {
      const Qm = Object.prototype.hasOwnProperty.call(Xm, mm) ? Xm[mm]() : void 0;
      if (void 0 !== Qm) return {
        sha256: Qm,
        onMismatch: () => {
          (0, Om.o)(mm, xm)
        },
        onReloaded: () => {
          (0, Om.o)(mm, "reload")
        }
      };
      throw new am.h(`${mm} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);