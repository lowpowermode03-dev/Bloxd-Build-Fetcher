export const id = 202;
export const ids = [202, 301];
export const modules = {
  41544: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      CAPPED_COUNTS_VISIT_CAP: () => Wi,
      reportCappedWasmFailure: () => Gi,
      reportUncappedWasmFailure: () => li,
      reportWasmCrash: () => Ri,
      reportWasmFailure: () => mi
    });
    var ei = Ui(2396);

    function Ri(ii) {
      (0, ei.reportClientError)("wasm_load", ii.message, ii.code)
    }
    const Wi = ei.MAX_ERRORS_PER_VISIT - 4;

    function mi(ii, ui, Ui, Ri) {
      (0, ei.reportClientError)(ii, ui, Ui, !1, ei.MAX_ERRORS_PER_VISIT, {
        context: Ri
      })
    }

    function li(ii, ui, Ui, Ri) {
      (0, ei.reportClientError)(ii, ui, Ui, !1, 1 / 0, {
        context: Ri
      })
    }

    function Gi(ii, ui, Ui, Ri) {
      (0, ei.reportClientError)(ii, ui, Ui, !1, Wi, {
        context: Ri
      })
    }
  },
  41535: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      WasmTextureWorker: () => qi
    });
    var ei = Ui(442),
      Ri = Ui(6501),
      Wi = Ui(41539),
      mi = Ui.n(Wi);

    function li() {
      return mi()('(()=>{var ii={d:(ui,Ui)=>{for(var ei in Ui)ii.o(Ui,ei)&&!ii.o(ui,ei)&&Object.defineProperty(ui,ei,{enumerable:!0,get:Ui[ei]})},o:(ii,ui)=>Object.prototype.hasOwnProperty.call(ii,ui),r:ii=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(ii,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(ii,"__esModule",{value:!0})}},ui={};ii.r(ui),ii.d(ui,{fi:()=>Ui,Nu:()=>ei,default:()=>Vi,initSync:()=>ni,We:()=>Ri});class Ui{__destroy_into_raw(){const ii=this.__wbg_ptr;return this.__wbg_ptr=0,mi.unregister(this),ii}free(){const ii=this.__destroy_into_raw();ri.kn9h(ii,0)}me(ii){const ui=function(ii,ui){const Ui=ui(1*ii.length,1)>>>0;return Zi().set(ii,Ui/1),ki=ii.length,Ui}(ii,ri.S9PC),Ui=ki;return ri.Vopp(this.__wbg_ptr,ui,Ui)>>>0}le(){const ii=ri.GxsE(this.__wbg_ptr);var ui=li(ii[0],ii[1]).slice();return ri.hxj2(ii[0],4*ii[1],4),ui}ve(){let ii,ui;try{const Ui=ri.Smsk(this.__wbg_ptr);return ii=Ui[0],ui=Ui[1],vi(Ui[0],Ui[1])}finally{ri.hxj2(ii,ui,1)}}re(){return ri.PApr(this.__wbg_ptr)>>>0}we(){return ri.dVVd(this.__wbg_ptr)>>>0}SR(){let ii,ui;try{const Ui=ri.hSo6(this.__wbg_ptr);return ii=Ui[0],ui=Ui[1],vi(Ui[0],Ui[1])}finally{ri.hxj2(ii,ui,1)}}TR(){const ii=ri.RSVw(this.__wbg_ptr);var ui=li(ii[0],ii[1]).slice();return ri.hxj2(ii[0],4*ii[1],4),ui}ll(){const ii=ri.XQbc(this.__wbg_ptr);var ui,Ui,ei=(ui=ii[0],Ui=ii[1],ui>>>=0,Ii().subarray(ui/8,ui/8+Ui)).slice();return ri.hxj2(ii[0],8*ii[1],8),ei}EG(){return ri.gp6M(this.__wbg_ptr)>>>0}TS(ii){const ui=ri.gvSB(this.__wbg_ptr,ii);if(ui[1])throw di(ui[0])}ES(){ri.aFge(this.__wbg_ptr)}wS(){ri.xQba(this.__wbg_ptr)}PS(){const ii=ri.X665(this.__wbg_ptr);if(ii[1])throw di(ii[0])}pS(){return ri.Hhmy(this.__wbg_ptr)>>>0}bS(){const ii=ri.lGqf(this.__wbg_ptr);if(ii[1])throw di(ii[0])}LS(ii,ui){const Ui=ri.ZgPg(this.__wbg_ptr,ii,ui);if(Ui[1])throw di(Ui[0])}CS(ii){let ui,Ui;try{const Wi=ri.rpn3(this.__wbg_ptr,ii);var ei=Wi[0],Ri=Wi[1];if(Wi[3])throw ei=0,Ri=0,di(Wi[2]);return ui=ei,Ui=Ri,vi(ei,Ri)}finally{ri.hxj2(ui,Ui,1)}}iP(ii){return ri.QV3E(this.__wbg_ptr,ii)>>>0}uP(ii){return ri.OH0o(this.__wbg_ptr,ii)>>>0}BG(){const ii=ri.ZJ4v(this.__wbg_ptr);var ui=li(ii[0],ii[1]).slice();return ri.hxj2(ii[0],4*ii[1],4),ui}UP(){return 0!==ri.kP9S(this.__wbg_ptr)}constructor(ii,ui,Ui,ei,Ri,Wi){const li=Yi(ii,ri.S9PC,ri.oS6V),Gi=ki,vi=zi(ui,ri.S9PC),Si=ki,Pi=function(ii,ui){const Ui=ui(8*ii.length,8)>>>0;return Ii().set(ii,Ui/8),ki=ii.length,Ui}(Ui,ri.S9PC),Di=ki,Zi=zi(ei,ri.S9PC),Xi=ki,Qi=zi(Ri,ri.S9PC),si=ki,Oi=ri.bzRR(li,Gi,vi,Si,Pi,Di,Zi,Xi,Qi,si,Wi);if(Oi[2])throw di(Oi[1]);return this.__wbg_ptr=Oi[0],mi.register(this,this.__wbg_ptr,this),this}eP(){let ii,ui;try{const Ui=ri.SvgR(this.__wbg_ptr);return ii=Ui[0],ui=Ui[1],vi(Ui[0],Ui[1])}finally{ri.hxj2(ii,ui,1)}}RP(ii,ui){const Ui=Yi(ii,ri.S9PC,ri.oS6V),ei=ki,Ri=zi(ui,ri.S9PC),Wi=ki,mi=ri.c0tL(this.__wbg_ptr,Ui,ei,Ri,Wi);if(mi[1])throw di(mi[0])}WP(){return ri.x6RM(this.__wbg_ptr)>>>0}mP(){return ri.TImH(this.__wbg_ptr)>>>0}BS(){return ri.fBKa(this.__wbg_ptr)>>>0}US(){return ri.Cvhn(this.__wbg_ptr)>>>0}warnings(){let ii,ui;try{const Ui=ri.iZYG(this.__wbg_ptr);return ii=Ui[0],ui=Ui[1],vi(Ui[0],Ui[1])}finally{ri.hxj2(ii,ui,1)}}}function ei(ii,ui){const Ui=Yi(ii,ri.S9PC,ri.oS6V),ei=ki,Ri=ri.bT5n(Ui,ei,ui);if(Ri[1])throw di(Ri[0])}function Ri(){ri.ieLa()}function Wi(){return{__proto__:null,MgCw:{__proto__:null,I14K:function(ii,ui){return function(ii){Qi===Xi.length&&Xi.push(Xi.length+1);const ui=Qi;return Qi=Xi[ui],Xi[ui]=ii,ui}(Error(vi(ii,ui)))},LPQZ:function(ii,ui){throw new Error(vi(ii,ui))},RBDr:function(ii,ui){console.error(vi(ii,ui))}}}}Symbol.dispose&&(Ui.prototype[Symbol.dispose]=Ui.prototype.free);const mi="undefined"===typeof FinalizationRegistry?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((ii=>ri.kn9h(ii,1)));function li(ii,ui){return ii>>>=0,Pi().subarray(ii/4,ii/4+ui)}let Gi=null;function Ii(){return null!==Gi&&0!==Gi.byteLength||(Gi=new Float64Array(ri.memory.buffer)),Gi}function vi(ii,ui){return function(ii,ui){ti+=ui,ti>=Oi&&(si=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0}),si.decode(),ti=ui);return si.decode(Zi().subarray(ii,ii+ui))}(ii>>>0,ui)}let Si=null;function Pi(){return null!==Si&&0!==Si.byteLength||(Si=new Uint32Array(ri.memory.buffer)),Si}let Di=null;function Zi(){return null!==Di&&0!==Di.byteLength||(Di=new Uint8Array(ri.memory.buffer)),Di}let Xi=new Array(1024).fill(void 0);Xi.push(void 0,null,!0,!1);let Qi=Xi.length;function zi(ii,ui){const Ui=ui(4*ii.length,4)>>>0;return Pi().set(ii,Ui/4),ki=ii.length,Ui}function Yi(ii,ui,Ui){if(void 0===Ui){const Ui=Ti.encode(ii),ei=ui(Ui.length,1)>>>0;return Zi().subarray(ei,ei+Ui.length).set(Ui),ki=Ui.length,ei}let ei=ii.length,Ri=ui(ei,1)>>>0;const Wi=Zi();let mi=0;for(;mi<ei;mi++){const ui=ii.charCodeAt(mi);if(ui>127)break;Wi[Ri+mi]=ui}if(mi!==ei){0!==mi&&(ii=ii.slice(mi)),Ri=Ui(Ri,ei,ei=mi+3*ii.length,1)>>>0;const ui=Zi().subarray(Ri+mi,Ri+ei);mi+=Ti.encodeInto(ii,ui).written,Ri=Ui(Ri,ei,mi,1)>>>0}return ki=mi,Ri}function di(ii){const ui=function(ii){return Xi[ii]}(ii);return function(ii){ii<1028||(Xi[ii]=Qi,Qi=ii)}(ii),ui}let si=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0});si.decode();const Oi=2146435072;let ti=0;const Ti=new TextEncoder;"encodeInto"in Ti||(Ti.encodeInto=function(ii,ui){const Ui=Ti.encode(ii);return ui.set(Ui),{read:ii.length,written:Ui.length}});let qi,gi,ri,ki=0;function ji(ii,ui){return gi=ii,ri=ii.exports,qi=ui,Gi=null,Si=null,Di=null,ri.qPFb(),ri}function ni(ii){if(void 0!==ri)return ri;void 0!==ii&&(Object.getPrototypeOf(ii)===Object.prototype?({module:ii}=ii):console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));const ui=Wi();ii instanceof WebAssembly.Module||(ii=new WebAssembly.Module(ii));return ji(new WebAssembly.Instance(ii,ui),ii)}async function Vi(ii){if(void 0!==ri)return ri;void 0!==ii&&(Object.getPrototypeOf(ii)===Object.prototype?({module_or_path:ii}=ii):console.warn("using deprecated parameters for the initialization function; pass a single object instead"));const ui=Wi();("string"===typeof ii||"function"===typeof Request&&ii instanceof Request||"function"===typeof URL&&ii instanceof URL)&&(ii=fetch(ii));const{instance:Ui,module:ei}=await async function(ii,ui){if("function"===typeof Response&&ii instanceof Response){if(!ii.ok)throw new Error(`failed to fetch Wasm: ${ii.status} ${ii.statusText} fetching \'${ii.url}\'`);if("function"===typeof WebAssembly.instantiateStreaming)try{return await WebAssembly.instantiateStreaming(ii,ui)}catch(Ui){if(!function(ii){switch(ii){case"basic":case"cors":case"default":return!0}return!1}(ii.type)||"application/wasm"===ii.headers.get("Content-Type"))throw Ui;console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\\n",Ui)}const ei=await ii.arrayBuffer();return await WebAssembly.instantiate(ei,ui)}{const Ui=await WebAssembly.instantiate(ii,ui);return Ui instanceof WebAssembly.Instance?{instance:Ui,module:ii}:Ui}}(await ii,ui);return ji(Ui,ei)}let Hi=null,Ei=null;function fi(ii){if(null!==Ei)throw Ei;if(null===Hi)try{const{memory:Ui}=ni({module:ii});Hi={wasm:ui,memory:Ui}}catch(Ui){throw Ei=function(ii,ui){return new Error(`${ii}: ${ui instanceof Error?`${ui.name}: ${ui.message}`:String(ui)}`,{cause:ui})}("instantiate",Ui),Ei}return Hi}function Ni(ii){return ii instanceof Error?ii.message:String(ii)}const yi=0,Ki=1,ci=2,oi=3,Fi=4;Error;function xi(ii){return`the texture module didn\'t load (${Ni(ii)})`}function ai(ii){return""===ii?[]:ii.split("\\0")}const Ai=self;let Mi=null,bi=null,Ji=yi,wi=0;function Bi(ii){const ui=performance.now();var Ui,ei;(ii!==Ji||ui-wi>=1e3)&&(Ji=ii,wi=ui,Ai.postMessage({type:"progress",stage:ii,wasmBytes:null!==(Ui=null===(ei=bi)||void 0===ei?void 0:ei.buffer.byteLength)&&void 0!==Ui?Ui:0}))}const{FileReaderSync:Li}=self;function Ci(ii){return(new Li).readAsDataURL(new Blob([ii],{type:"image/png"}))}function iu(ii,ui){Ai.postMessage({type:"sheet",sheet:ii,pixels:ui},[ui.buffer])}function uu(ii){let ui;Bi(Ki);try{ui=fi(ii.module)}catch(mi){return void Ai.postMessage({type:"failed",reason:xi(mi),moduleLoad:!0})}bi=ui.memory,Bi(ci);const{assets:Ui,layerCap:ei,warnings:Ri,generator:Wi}=function(ii,ui,Ui,ei,Ri,Wi,mi){var li;const{wasm:Gi,memory:Ii}=ii,{strings:vi,blocks:Si,numbers:Pi,index:Di,armour:Zi}=ui,Xi=new Gi.fi(vi,Si,Pi,Di,Zi,Ui),Qi=ei.sources.map((ii=>(null===Wi||void 0===Wi||Wi(ci),Xi.me(ii)))),zi=new Uint32Array(2*ei.sourceOfName.length);for(const[ki,ji]of ei.sourceOfName.entries())zi[2*ki]=ki,zi[2*ki+1]=Qi[ji];Xi.RP(ei.names,zi),null===Wi||void 0===Wi||Wi(oi),Xi.LS(Ri,null!==(li=null===mi||void 0===mi?void 0:mi.layers)&&void 0!==li?li:0),null===Wi||void 0===Wi||Wi(Fi);const Yi={};for(const[ki,ji]of ai(Xi.eP()).entries())null===Wi||void 0===Wi||Wi(Fi),Yi[ji]=Xi.CS(ki);const di={},si=Xi.le(),Oi=new Map;for(const[ki,ji]of ai(Xi.ve()).entries()){const ii=si[ki];Oi.has(ii)||(null===Wi||void 0===Wi||Wi(Fi),Oi.set(ii,Xi.CS(ii))),di[ji]=Oi.get(ii)}Xi.ES();const ti=Array.from(Xi.BG()),Ti=[],qi=[],gi=(ii,ui)=>new Uint8ClampedArray(Ii.buffer,ii,ui).slice();if(mi){for(let ii=0;ii<ti.length;ii++)null===Wi||void 0===Wi||Wi(Fi),Xi.TS(ii),Xi.PS(),Ti.push(mi.dataUrl(new Uint8Array(Ii.buffer,Xi.BS(),Xi.mP()))),mi.onSheet(ii,gi(Xi.US(),Xi.WP()));Xi.wS()}const ri=Xi.pS();for(let ki=ri;ki<ri+Xi.we();ki++)null===Wi||void 0===Wi||Wi(Fi),Ti.push(Xi.CS(ki)),qi.push(gi(Xi.uP(ki),Xi.iP(ki)));return{assets:{rotatedBlockTextures:Yi,animatedBlockTextures:di,blockAtlasArr:Ti,blockAtlasPixels:qi,armourAtlas:Xi.CS(Xi.re()),imagesPerAtlas:ti,blockAtlasWidth:Xi.EG()},layerCap:Xi.UP()?Ri:0,warnings:Xi.warnings(),generator:Xi}}(ui,ii.inputs,ii.isDefaultPack,{sources:ii.sources,names:ii.names,sourceOfName:ii.sourceOfName},ii.maxLayerWidth,Bi,ii.sheetLayers>0?{layers:ii.sheetLayers,onSheet:iu,dataUrl:Ci}:void 0);Mi=Wi,Ai.postMessage({type:"required",assets:Ui,layerCap:ei,warnings:Ri},Ui.blockAtlasPixels.map((ii=>ii.buffer)))}self.onmessageerror=()=>{Ai.postMessage({type:"failed",reason:"the request couldn\'t be deserialised"})},self.onmessage=ii=>{let{data:ui}=ii;try{"required"===ui.type?uu(ui):function(){if(!Mi)throw new Error("No required assets to follow");const{colours:ii,warnings:ui}=function(ii){return ii.bS(),{colours:{blocks:ii.SR(),counts:ii.TR(),values:ii.ll()},warnings:ii.warnings()}}(Mi);Ai.postMessage({type:"optional",...ii,warnings:ui},[ii.counts.buffer,ii.values.buffer])}()}catch(Ui){const ii=Ni(Ui),ui=Ui instanceof WebAssembly.RuntimeError?`wasm trapped (${ii})`:ii;Ai.postMessage({type:"failed",reason:ui,stack:Ui instanceof Error?Ui.stack:void 0})}}})();', "Worker", void 0, Ui.p + "generation.worker.6bb7c332.worker.js")
    }
    var Gi = Ui(3395),
      Ii = Ui(41566),
      vi = Ui(10615);
    let Si = null;

    function Pi() {
      return Si ??= (async () => (0, Ii.e)((() => (0, Gi.E)(new URL(new URL(new Ui.U(Ui(41575)).href, globalThis.location?.href).href), (0, vi.d)("bloxd_wasm_textures", "optional")))))().catch((ii => {
        throw function(ii, ui) {
          return new Error(`${ii}: ${ui instanceof Error?`${ui.name}: ${ui.message}`:String(ui)}`, {
            cause: ui
          })
        }((0, Gi.M)(ii), ii)
      })), Si
    }
    var Di = Ui(3390),
      Zi = (Ui(41544), Ui(6556), Ui(6547));
    Ui(2396), Ui(41550), Ui(41559);
    Ui(1004);

    function Xi() {
      return "undefined" === typeof WebAssembly
    }
    var Qi = Ui(6561),
      zi = Ui(6559),
      Yi = Ui(6532);

    function di(ii) {
      return "" === ii ? [] : ii.split("\0")
    }

    function si(ii) {
      if ("" !== ii)
        for (const ui of ii.split("\n")) console.error(ui)
    }

    function Oi(ii, ui) {
      return async function(ii, ui) {
        const Ui = Object.keys(ii),
          ei = [],
          Ri = new Map,
          Wi = new Uint32Array(Ui.length);
        for (const [mi, li] of Ui.entries()) {
          const {
            url: ui
          } = ii[li];
          Ri.has(ui) || (Ri.set(ui, ei.length), ei.push(ui)), Wi[mi] = Ri.get(ui)
        }
        return {
          sources: await ui(ei),
          names: Ui.join("\0"),
          sourceOfName: Wi
        }
      }(ii, (async ii => {
        const Ui = await async function(ii, ui) {
          const Ui = new AbortController,
            ei = () => {
              Ui.abort()
            };
          ui.addEventListener("abort", ei);
          try {
            const ui = await Promise.all(ii.map((async ii => {
              try {
                const ui = await fetch(ii, {
                  signal: Ui.signal
                });
                if (!ui.ok) throw new Error(`HTTP ${ui.status}`);
                return [ii, await ui.blob()]
              } catch (ui) {
                throw Ui.abort(), new Qi.n(Qi.k.Fetch, `fetching ${ii} failed: ${(0,zi.e)(ui)}`)
              }
            })));
            return new Map(ui)
          } finally {
            ui.removeEventListener("abort", ei)
          }
        }(ii.filter((ii => !ii.startsWith("data:"))), ui);
        return Promise.all(ii.map((ii => {
          var ui;
          return (0, Yi.g)(null !== (ui = Ui.get(ii)) && void 0 !== ui ? ui : ii)
        })))
      }))
    }

    function ti(ii, ui) {
      const Ui = Qi.n.from(ii, ui ? Qi.k.Optional : Qi.k.Error);
      return Ui.code !== Qi.k.Fetch && Ui.code !== Qi.k.Error && (0, Zi.g)(Ui.message), Ui
    }

    function Ti(ii) {
      return ii.message ? new Error(`the texture worker failed: ${ii.message}`) : new Qi.n(Qi.k.Load, "the texture worker failed to start")
    }
    class qi {
      constructor(ii) {
        this.worker = ii, this.failure = void 0, this.abandonStep = null, ii.addEventListener("error", (ii => {
          ii.preventDefault(), this.failure ??= Ti(ii)
        }))
      }
      static async generateRequired(ii, ui, Ui, Wi) {
        let mi = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Qi.e,
          Gi = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        const Ii = function() {
          if (Xi()) return "this browser has no WebAssembly";
          const ii = (0, Di.m)();
          return "compile" === ii || "instantiate" === ii ? `the core wasm didn't load here (${(0,Di.d)()})` : null
        }();
        if (null !== Ii) throw ti(new Qi.n(Qi.k.Load, Ii), !1);
        let vi;
        const Si = new AbortController;
        try {
          vi = new qi(function() {
            try {
              return new li
            } catch (ii) {
              throw new Qi.n(Qi.k.Load, `the texture worker failed to start: ${(0,zi.e)(ii)}`)
            }
          }());
          const Ii = Pi().catch((ii => {
              throw new Qi.n(Qi.k.Load, function(ii) {
                return `the texture module didn't load (${(0,zi.e)(ii)})`
              }(ii))
            })),
            Di = (async () => {
              const Wi = function(ii, ui, Ui) {
                const ei = [],
                  Ri = new Map,
                  Wi = ii => {
                    let ui = Ri.get(ii);
                    return void 0 === ui && (ui = ei.length, ei.push(ii), Ri.set(ii, ui)), ui
                  },
                  mi = [],
                  li = [],
                  Gi = new Map,
                  Ii = (ii, ui) => {
                    const Ui = "object" === typeof ii && null !== ii && "animTextures" in ii ? ii.animTextures : void 0;
                    if (!Array.isArray(Ui) || !Ui.every((ii => "string" === typeof ii))) throw new Error(`Block ${ui} has textureInfo the encoding doesn't cover`);
                    mi.push(Ui.length, ...Ui.map(Wi))
                  };
                let vi = 0;
                for (const Di in ii) {
                  const ui = ii[Di];
                  mi.push(Wi(Di));
                  const Ui = (ui.transTex ? 1 : 0) | (ui.lP ? 2 : 0) | (ui.particlesIgnoreBlack ? 4 : 0),
                    ei = "string" === typeof ui.itemTexture ? Wi(ui.itemTexture) : 4294967295,
                    Ri = `${Ui},${ei}`,
                    Si = ui.textureInfo,
                    Pi = Gi.get(Si);
                  if ((null === Pi || void 0 === Pi ? void 0 : Pi.fields) !== Ri)
                    if (Gi.set(Si, {
                        entry: vi++,
                        fields: Ri
                      }), mi.push(1, Ui, ei), "string" === typeof Si) mi.push(1, Wi(Si));
                    else if (Array.isArray(Si)) {
                    mi.push(3, Si.length);
                    for (const ii of Si) "string" === typeof ii ? mi.push(0, Wi(ii)) : "number" === typeof ii ? (mi.push(2, li.length), li.push(ii)) : (mi.push(1), Ii(ii, Di))
                  } else Si ? (mi.push(2), Ii(Si, Di)) : mi.push(0);
                  else mi.push(0, Pi.entry), vi++
                }
                const Si = [];
                for (const Di in ui) Si.push(Wi(Di), ui[Di]);
                const Pi = new Uint32Array(Ui.map(Wi));
                return {
                  strings: ei.join("\0"),
                  blocks: new Uint32Array(mi),
                  numbers: new Float64Array(li),
                  index: new Uint32Array(Si),
                  armour: Pi
                }
              }(ii, ui, ei.c.map(Ri.c));
              return {
                inputs: Wi,
                sources: await Oi(Ui, Si.signal)
              }
            })(),
            [Zi, {
              inputs: Xi,
              sources: Yi
            }] = await Promise.all([Ii, Di]),
            di = [Xi.blocks.buffer, Xi.numbers.buffer, Xi.index.buffer, Xi.armour.buffer, Yi.sourceOfName.buffer];
          for (const ii of Yi.sources) di.push(ii.buffer);
          const ti = [],
            {
              assets: Ti,
              layerCap: gi,
              warnings: ri
            } = await vi.request({
              type: "required",
              module: Zi,
              inputs: Xi,
              isDefaultPack: Wi,
              maxLayerWidth: mi,
              sheetLayers: Gi,
              ...Yi
            }, di, ((ii, ui) => {
              ti[ii] = ui
            }));
          return Gi > 0 && (Ti.blockAtlasPixels = function(ii, ui) {
            const Ui = [];
            for (let ei = 0; ei < ui; ei++) {
              const Ri = ii[ei];
              if (void 0 === Ri) throw new Error(`the texture worker's sheet ${ei} of ${ui} didn't arrive`);
              Ui.push(Ri)
            }
            return Ui
          }(ti, Ti.imagesPerAtlas.length)), si(ri), {
            assets: Ti,
            layerCap: gi,
            worker: vi
          }
        } catch (Yi) {
          var Zi;
          throw Si.abort(), null === (Zi = vi) || void 0 === Zi || Zi.terminate(), ti(Yi, !1)
        }
      }
      async generateOptional() {
        let ii;
        try {
          ii = await this.request({
            type: "optional"
          }, [])
        } catch (ui) {
          throw ti(ui, !0)
        } finally {
          this.terminate()
        }
        return si(ii.warnings),
          function(ii) {
            let {
              blocks: ui,
              counts: Ui,
              values: ei
            } = ii;
            const Ri = {};
            let Wi = 0;
            for (const [mi, li] of di(ui).entries()) {
              const ii = [];
              for (let ui = 0; ui < Ui[mi]; ui++, Wi += 3) ii.push([ei[Wi], ei[Wi + 1], ei[Wi + 2]]);
              Ri[li] = ii
            }
            return Ri
          }(ii)
      }
      terminate() {
        var ii;
        this.worker.terminate(), null === (ii = this.abandonStep) || void 0 === ii || ii.call(this)
      }
      request(ii, ui, Ui) {
        return new Promise(((ei, Ri) => {
          if (void 0 !== this.failure) return void Ri(this.failure);
          let Wi = Qi.o.None,
            mi = 0,
            li = null;
          const Gi = () => {
            var ii;
            null === (ii = li) || void 0 === ii || ii.stop(), this.abandonStep = null, this.worker.onmessage = null, this.worker.onerror = null, this.worker.onmessageerror = null
          };
          this.abandonStep = () => {
            Gi(), Ri(new Error("the texture worker was terminated"))
          }, this.worker.onmessage = ui => {
            let {
              data: Ii
            } = ui;
            var vi;
            if ("progress" === Ii.type) return Wi = Ii.stage, mi = Ii.wasmBytes, void(null === (vi = li) || void 0 === vi || vi.restart(Wi === Qi.o.Generating ? Qi.f : Qi.j));
            "sheet" === Ii.type && Ui ? Ui(Ii.sheet, Ii.pixels) : (Gi(), "failed" === Ii.type ? Ri(Ii.moduleLoad ? new Qi.n(Qi.k.Load, Ii.reason) : function(ii, ui) {
              let {
                reason: Ui,
                stack: ei
              } = ii;
              const Ri = new Error(gi(Ui, ui));
              void 0 !== ei && (Ri.stack = ei);
              return Ri
            }(Ii, mi)) : Ii.type !== ii.type ? Ri(new Error(`the texture worker answered ${Ii.type} to ${ii.type}`)) : ei(Ii))
          }, this.worker.onerror = ii => {
            Gi(), Ri(Ti(ii))
          }, this.worker.onmessageerror = () => {
            Gi(), Ri(new Error("the texture worker's answer couldn't be read"))
          };
          try {
            this.worker.postMessage(ii, ui), li = (0, Qi.r)((() => {
              Gi();
              const ui = new Qi.n("required" === ii.type ? `${Qi.k.Stalled}${Wi}` : Qi.k.Optional, gi("the texture worker stopped responding", mi));
              Ri(ui)
            }))
          } catch (Ii) {
            Gi(), Ri(Ii)
          }
        }))
      }
    }

    function gi(ii, ui) {
      return ui > 0 ? `${ii}, its module's memory ${Math.round(ui/2**20)} MiB` : ii
    }
  },
  41550: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => ei,
      h: () => Ri,
      k: () => Wi
    });
    const ei = 1024,
      Ri = 1024 * ei;

    function Wi(ii) {
      return (ii / Ri).toFixed(1)
    }
  },
  41559: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => li,
      d: () => Wi,
      h: () => Ii
    });
    var ei = Ui(11);
    const Ri = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function Wi(ii) {
      if (ii instanceof WebAssembly.RuntimeError) return !0;
      const ui = ii instanceof Error ? ii.stack : void 0;
      return "string" === typeof ui && Ri.test(ui)
    }
    const mi = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function li(ii) {
      var ui;
      let Ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(ii instanceof Error) || !mi.test(ii.message)) return {};
      if (!("detached" in Ui)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, ei.U)(null === (ui = (0, ei.N)(Ui, "detached")) || void 0 === ui ? void 0 : ui.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const Gi = 500;

    function Ii(ii) {
      let ui = "[object Object]";
      try {
        ui = String(ii)
      } catch {}
      if ("[object Object]" !== ui) return ui;
      try {
        var Ui, ei;
        return null !== (Ui = null === (ei = JSON.stringify(ii)) || void 0 === ei ? void 0 : ei.slice(0, Gi)) && void 0 !== Ui ? Ui : ui
      } catch {
        return ui
      }
    }
  },
  41539: ii => {
    ii.exports = function(ii, ui, Ui, ei) {
      var Ri = self || window;
      try {
        try {
          var Wi;
          try {
            Wi = new Ri.Blob([ii])
          } catch (Ii) {
            (Wi = new(Ri.BlobBuilder || Ri.WebKitBlobBuilder || Ri.MozBlobBuilder || Ri.MSBlobBuilder)).append(ii), Wi = Wi.getBlob()
          }
          var mi = Ri.URL || Ri.webkitURL,
            li = mi.createObjectURL(Wi),
            Gi = new Ri[ui](li, Ui);
          return mi.revokeObjectURL(li), Gi
        } catch (Ii) {
          return new Ri[ui]("data:application/javascript,".concat(encodeURIComponent(ii)), Ui)
        }
      } catch (Ii) {
        if (!ei) throw Error("Inline worker is not supported");
        return new Ri[ui](ei, Ui)
      }
    }
  },
  41575: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/bloxd_wasm_textures_bg.3566500a95e08112fddb.wasm"
  },
  41566: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Gi,
      f: () => Ii,
      h: () => vi,
      j: () => Wi
    });
    var ei = Ui(3409);
    let Ri = null;

    function Wi() {
      if (null === Ri) {
        const ii = (0, ei.j)((ii => {
          ii()
        }));
        Ri = {
          core: ii,
          optional: ii
        }
      }
    }

    function mi(ii) {
      return (0, ei.j)((ui => {
        const Ui = () => {
          ui()
        };
        (0, ei.s)(ii, Ui, Ui)
      }))
    }

    function li(ii, ui) {
      return (0, ei.j)(((Ui, Ri) => {
        const Wi = () => {
          let ii;
          try {
            ii = ui()
          } catch (Wi) {
            return void Ri(Wi)
          }(0, ei.s)(ii, Ui, Ri)
        };
        (0, ei.s)(ii, Wi, Wi)
      }))
    }

    function Gi(ii) {
      if (null === Ri) return ii();
      const ui = li(Ri.core, ii);
      return Ri.core = mi(ui), ui
    }

    function Ii(ii) {
      if (null === Ri) return ii();
      const ui = Ri.optional,
        Ui = li((0, ei.j)((ii => {
          const Ui = () => {
              ii()
            },
            Wi = () => {
              (0, ei.s)((0, ei.j)((ii => {
                const ui = () => {
                  const Ui = Ri?.core;
                  if (void 0 === Ui) return void ii();
                  const Wi = () => {
                    Ri?.core === Ui ? ii() : ui()
                  };
                  (0, ei.s)(Ui, Wi, Wi)
                };
                ui()
              })), Ui, Ui)
            };
          (0, ei.s)(ui, Wi, Wi)
        })), ii);
      return Ri.optional = mi(Ui), Ui
    }

    function vi() {
      return null !== Ri
    }
  },
  10615: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => mi
    });
    var ei = Ui(3395);
    const Ri = {
      bloxd_wasm: () => "7273cec2333aa5aa6a83d9b3e8a837fd0198183210cd84b1fc4fccc4ac29b3b9",
      bloxd_wasm_client: () => "64c6e5da8987777f7fc71323a390b1fef12004cbc1eeaded25bb2c1325cb0a5a",
      bloxd_wasm_workers: () => "1a3bab9ae7bb68c71e3c0754935268a6b245ebd328fea2af324f30e8f74fc0b2",
      bloxd_wasm_models: () => "930e058839bef5b3119dca1d77fce7d3d396f8d107e18cc6c55184d468b11a9e",
      bloxd_wasm_webgpu: () => "0d599a89ab41b5baada28e683a6c05b4bec0702d22b24b47a579af57d66b6639",
      bloxd_wasm_webgl: () => "66902d6ffb10d3b11604eb175f45f8ad2bc23b3e119dfeab05a79e6e332252d6",
      bloxd_wasm_webgl1: () => "397fd6225c6c62442e3f510e4fcd7936146b3ae83262e43283c4e7a6b0c3cdd3",
      bloxd_wasm_replay: () => "e603c0d6cb51791e5f75d506c5f79d16a2b2513b1f7a77d41e50f4c653b50da1",
      bloxd_wasm_recorder: () => "bf615129b4c10c8f0b091bdfea7461fac8390cafcf96c45ed5f6a149849d7020",
      bloxd_wasm_anim: () => "3177526810935da3a50e9464e9f1f723ac4d5be4530adabc25af1090bf6ac5d1",
      bloxd_wasm_textures: () => "86b24501934a25475b54d0f3eddb5db82679b1a4a08304aac8c9ed453d4d9be4",
      bloxd_wasm_shader_pack: () => "c866b4a7080533042d4fb394e4aac1c3ebbf41d90bba7ce15b0a45599858ffd3"
    };
    var Wi = Ui(7858);

    function mi(ii, ui) {
      const Ui = Object.prototype.hasOwnProperty.call(Ri, ii) ? Ri[ii]() : void 0;
      if (void 0 !== Ui) return {
        sha256: Ui,
        onMismatch: () => {
          (0, Wi.l)(ii, ui)
        },
        onReloaded: () => {
          (0, Wi.l)(ii, "reload")
        }
      };
      throw new ei.g(`${ii} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);