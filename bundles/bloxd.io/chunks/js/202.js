export const id = 202;
export const ids = [202, 301];
export const modules = {
  41603: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      CAPPED_COUNTS_VISIT_CAP: () => Nt,
      reportCappedWasmFailure: () => Yt,
      reportUncappedWasmFailure: () => Lt,
      reportWasmCrash: () => St,
      reportWasmFailure: () => gt
    });
    var kt = Bt(2362);

    function St(tt) {
      (0, kt.reportClientError)("wasm_load", tt.message, tt.code)
    }
    const Nt = kt.MAX_ERRORS_PER_VISIT - 4;

    function gt(tt, rt, Bt, St) {
      (0, kt.reportClientError)(tt, rt, Bt, !1, kt.MAX_ERRORS_PER_VISIT, {
        context: St
      })
    }

    function Lt(tt, rt, Bt, St) {
      (0, kt.reportClientError)(tt, rt, Bt, !1, 1 / 0, {
        context: St
      })
    }

    function Yt(tt, rt, Bt, St) {
      (0, kt.reportClientError)(tt, rt, Bt, !1, Nt, {
        context: St
      })
    }
  },
  41587: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      WasmTextureWorker: () => Ot
    });
    var kt = Bt(461),
      St = Bt(6334),
      Nt = Bt(41596),
      gt = Bt.n(Nt);

    function Lt() {
      return gt()('(()=>{var tt={d:(rt,Bt)=>{for(var kt in Bt)tt.o(Bt,kt)&&!tt.o(rt,kt)&&Object.defineProperty(rt,kt,{enumerable:!0,get:Bt[kt]})},o:(tt,rt)=>Object.prototype.hasOwnProperty.call(tt,rt),r:tt=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(tt,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(tt,"__esModule",{value:!0})}},rt={};tt.r(rt),tt.d(rt,{At:()=>Bt,qt:()=>kt,default:()=>yt,initSync:()=>mt,It:()=>St});class Bt{__destroy_into_raw(){const tt=this.__wbg_ptr;return this.__wbg_ptr=0,gt.unregister(this),tt}free(){const tt=this.__destroy_into_raw();Pt.sWS9(tt,0)}Or(tt){const rt=function(tt,rt){const Bt=rt(1*tt.length,1)>>>0;return Mt().set(tt,Bt/1),ct=tt.length,Bt}(tt,Pt.FzsU),Bt=ct;return Pt.KO5t(this.__wbg_ptr,rt,Bt)>>>0}MB(){const tt=Pt.jai9(this.__wbg_ptr);var rt=Lt(tt[0],tt[1]).slice();return Pt.SxHi(tt[0],4*tt[1],4),rt}US(){let tt,rt;try{const Bt=Pt.pOIP(this.__wbg_ptr);return tt=Bt[0],rt=Bt[1],dt(Bt[0],Bt[1])}finally{Pt.SxHi(tt,rt,1)}}PS(){return Pt.p7OE(this.__wbg_ptr)>>>0}TS(){return Pt.sR5K(this.__wbg_ptr)>>>0}ES(){let tt,rt;try{const Bt=Pt.a5Tn(this.__wbg_ptr);return tt=Bt[0],rt=Bt[1],dt(Bt[0],Bt[1])}finally{Pt.SxHi(tt,rt,1)}}AN(){const tt=Pt.j8Dm(this.__wbg_ptr);var rt=Lt(tt[0],tt[1]).slice();return Pt.SxHi(tt[0],4*tt[1],4),rt}IN(){const tt=Pt.mcD2(this.__wbg_ptr);var rt,Bt,kt=(rt=tt[0],Bt=tt[1],rt>>>=0,Dt().subarray(rt/8,rt/8+Bt)).slice();return Pt.SxHi(tt[0],8*tt[1],8),kt}wg(){return Pt.qeRe(this.__wbg_ptr)>>>0}HD(tt){const rt=Pt.xbfi(this.__wbg_ptr,tt);if(rt[1])throw Zt(rt[0])}ID(){Pt.XSeY(this.__wbg_ptr)}md(){Pt.R2oI(this.__wbg_ptr)}FD(){const tt=Pt.rbcN(this.__wbg_ptr);if(tt[1])throw Zt(tt[0])}xx(){return Pt.px9X(this.__wbg_ptr)>>>0}td(){const tt=Pt.pRdZ(this.__wbg_ptr);if(tt[1])throw Zt(tt[0])}sx(tt,rt){const Bt=Pt.s87h(this.__wbg_ptr,tt,rt);if(Bt[1])throw Zt(Bt[0])}gn(tt){let rt,Bt;try{const Nt=Pt.kNz2(this.__wbg_ptr,tt);var kt=Nt[0],St=Nt[1];if(Nt[3])throw kt=0,St=0,Zt(Nt[2]);return rt=kt,Bt=St,dt(kt,St)}finally{Pt.SxHi(rt,Bt,1)}}Ln(tt){return Pt.xq5C(this.__wbg_ptr,tt)>>>0}Yn(tt){return Pt.O1X0(this.__wbg_ptr,tt)>>>0}eg(){const tt=Pt.bCWK(this.__wbg_ptr);var rt=Lt(tt[0],tt[1]).slice();return Pt.SxHi(tt[0],4*tt[1],4),rt}Dn(){return 0!==Pt.QR5e(this.__wbg_ptr)}constructor(tt,rt,Bt,kt,St,Nt){const Lt=Kt(tt,Pt.FzsU,Pt.qHMi),Yt=ct,dt=ft(rt,Pt.FzsU),xt=ct,nt=function(tt,rt){const Bt=rt(8*tt.length,8)>>>0;return Dt().set(tt,Bt/8),ct=tt.length,Bt}(Bt,Pt.FzsU),Ut=ct,Mt=ft(kt,Pt.FzsU),it=ct,Wt=ft(St,Pt.FzsU),Xt=ct,Qt=Pt.T4Aa(Lt,Yt,dt,xt,nt,Ut,Mt,it,Wt,Xt,Nt);if(Qt[2])throw Zt(Qt[1]);return this.__wbg_ptr=Qt[0],gt.register(this,this.__wbg_ptr,this),this}dn(){let tt,rt;try{const Bt=Pt.aT9r(this.__wbg_ptr);return tt=Bt[0],rt=Bt[1],dt(Bt[0],Bt[1])}finally{Pt.SxHi(tt,rt,1)}}xn(tt,rt){const Bt=Kt(tt,Pt.FzsU,Pt.qHMi),kt=ct,St=ft(rt,Pt.FzsU),Nt=ct,gt=Pt.WO1z(this.__wbg_ptr,Bt,kt,St,Nt);if(gt[1])throw Zt(gt[0])}nn(){return Pt.Z6kz(this.__wbg_ptr)>>>0}Un(){return Pt.Crig(this.__wbg_ptr)>>>0}tx(){return Pt.uiB2(this.__wbg_ptr)>>>0}SL(){return Pt.iwd6(this.__wbg_ptr)>>>0}warnings(){let tt,rt;try{const Bt=Pt.lIir(this.__wbg_ptr);return tt=Bt[0],rt=Bt[1],dt(Bt[0],Bt[1])}finally{Pt.SxHi(tt,rt,1)}}}function kt(tt,rt){const Bt=Kt(tt,Pt.FzsU,Pt.qHMi),kt=ct,St=Pt.ppEE(Bt,kt,rt);if(St[1])throw Zt(St[0])}function St(){Pt.JZfl()}function Nt(){return{__proto__:null,KqhC:{__proto__:null,MfVG:function(tt,rt){return function(tt){Wt===it.length&&it.push(it.length+1);const rt=Wt;return Wt=it[rt],it[rt]=tt,rt}(Error(dt(tt,rt)))},bAuS:function(tt,rt){throw new Error(dt(tt,rt))},LSIE:function(tt,rt){console.error(dt(tt,rt))}}}}Symbol.dispose&&(Bt.prototype[Symbol.dispose]=Bt.prototype.free);const gt="undefined"===typeof FinalizationRegistry?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((tt=>Pt.sWS9(tt,1)));function Lt(tt,rt){return tt>>>=0,nt().subarray(tt/4,tt/4+rt)}let Yt=null;function Dt(){return null!==Yt&&0!==Yt.byteLength||(Yt=new Float64Array(Pt.memory.buffer)),Yt}function dt(tt,rt){return function(tt,rt){wt+=rt,wt>=Qt&&(Xt=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0}),Xt.decode(),wt=rt);return Xt.decode(Mt().subarray(tt,tt+rt))}(tt>>>0,rt)}let xt=null;function nt(){return null!==xt&&0!==xt.byteLength||(xt=new Uint32Array(Pt.memory.buffer)),xt}let Ut=null;function Mt(){return null!==Ut&&0!==Ut.byteLength||(Ut=new Uint8Array(Pt.memory.buffer)),Ut}let it=new Array(1024).fill(void 0);it.push(void 0,null,!0,!1);let Wt=it.length;function ft(tt,rt){const Bt=rt(4*tt.length,4)>>>0;return nt().set(tt,Bt/4),ct=tt.length,Bt}function Kt(tt,rt,Bt){if(void 0===Bt){const Bt=ht.encode(tt),kt=rt(Bt.length,1)>>>0;return Mt().subarray(kt,kt+Bt.length).set(Bt),ct=Bt.length,kt}let kt=tt.length,St=rt(kt,1)>>>0;const Nt=Mt();let gt=0;for(;gt<kt;gt++){const rt=tt.charCodeAt(gt);if(rt>127)break;Nt[St+gt]=rt}if(gt!==kt){0!==gt&&(tt=tt.slice(gt)),St=Bt(St,kt,kt=gt+3*tt.length,1)>>>0;const rt=Mt().subarray(St+gt,St+kt);gt+=ht.encodeInto(tt,rt).written,St=Bt(St,kt,gt,1)>>>0}return ct=gt,St}function Zt(tt){const rt=function(tt){return it[tt]}(tt);return function(tt){tt<1028||(it[tt]=Wt,Wt=tt)}(tt),rt}let Xt=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0});Xt.decode();const Qt=2146435072;let wt=0;const ht=new TextEncoder;"encodeInto"in ht||(ht.encodeInto=function(tt,rt){const Bt=ht.encode(tt);return rt.set(Bt),{read:tt.length,written:Bt.length}});let Ot,jt,Pt,ct=0;function bt(tt,rt){return jt=tt,Pt=tt.exports,Ot=rt,Yt=null,xt=null,Ut=null,Pt.bAbF(),Pt}function mt(tt){if(void 0!==Pt)return Pt;void 0!==tt&&(Object.getPrototypeOf(tt)===Object.prototype?({module:tt}=tt):console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));const rt=Nt();tt instanceof WebAssembly.Module||(tt=new WebAssembly.Module(tt));return bt(new WebAssembly.Instance(tt,rt),tt)}async function yt(tt){if(void 0!==Pt)return Pt;void 0!==tt&&(Object.getPrototypeOf(tt)===Object.prototype?({module_or_path:tt}=tt):console.warn("using deprecated parameters for the initialization function; pass a single object instead"));const rt=Nt();("string"===typeof tt||"function"===typeof Request&&tt instanceof Request||"function"===typeof URL&&tt instanceof URL)&&(tt=fetch(tt));const{instance:Bt,module:kt}=await async function(tt,rt){if("function"===typeof Response&&tt instanceof Response){if(!tt.ok)throw new Error(`failed to fetch Wasm: ${tt.status} ${tt.statusText} fetching \'${tt.url}\'`);if("function"===typeof WebAssembly.instantiateStreaming)try{return await WebAssembly.instantiateStreaming(tt,rt)}catch(Bt){if(!function(tt){switch(tt){case"basic":case"cors":case"default":return!0}return!1}(tt.type)||"application/wasm"===tt.headers.get("Content-Type"))throw Bt;console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\\n",Bt)}const kt=await tt.arrayBuffer();return await WebAssembly.instantiate(kt,rt)}{const Bt=await WebAssembly.instantiate(tt,rt);return Bt instanceof WebAssembly.Instance?{instance:Bt,module:tt}:Bt}}(await tt,rt);return bt(Bt,kt)}let Ft=null,pt=null;function st(tt){if(null!==pt)throw pt;if(null===Ft)try{const{memory:Bt}=mt({module:tt});Ft={wasm:rt,memory:Bt}}catch(Bt){throw pt=function(tt,rt){return new Error(`${tt}: ${rt instanceof Error?`${rt.name}: ${rt.message}`:String(rt)}`,{cause:rt})}("instantiate",Bt),pt}return Ft}function Ct(tt){return tt instanceof Error?tt.message:String(tt)}const Vt=0,Tt=1,ut=2,Jt=3,At=4;Error;function qt(tt){return`the texture module didn\'t load (${Ct(tt)})`}function zt(tt){return""===tt?[]:tt.split("\\0")}const lt=self;let ot=null,et=null,Ht=Vt,vt=0;function It(tt){const rt=performance.now();var Bt,kt;(tt!==Ht||rt-vt>=1e3)&&(Ht=tt,vt=rt,lt.postMessage({type:"progress",stage:tt,wasmBytes:null!==(Bt=null===(kt=et)||void 0===kt?void 0:kt.buffer.byteLength)&&void 0!==Bt?Bt:0}))}const{FileReaderSync:Gt}=self;function Rt(tt){return(new Gt).readAsDataURL(new Blob([tt],{type:"image/png"}))}function Et(tt,rt){lt.postMessage({type:"sheet",sheet:tt,pixels:rt},[rt.buffer])}function tr(tt){let rt;It(Tt);try{rt=st(tt.module)}catch(gt){return void lt.postMessage({type:"failed",reason:qt(gt),moduleLoad:!0})}et=rt.memory,It(ut);const{assets:Bt,layerCap:kt,warnings:St,generator:Nt}=function(tt,rt,Bt,kt,St,Nt,gt){var Lt;const{wasm:Yt,memory:Dt}=tt,{strings:dt,blocks:xt,numbers:nt,index:Ut,armour:Mt}=rt,it=new Yt.At(dt,xt,nt,Ut,Mt,Bt),Wt=kt.sources.map((tt=>(null===Nt||void 0===Nt||Nt(ut),it.Or(tt)))),ft=new Uint32Array(2*kt.sourceOfName.length);for(const[ct,bt]of kt.sourceOfName.entries())ft[2*ct]=ct,ft[2*ct+1]=Wt[bt];it.xn(kt.names,ft),null===Nt||void 0===Nt||Nt(Jt),it.sx(St,null!==(Lt=null===gt||void 0===gt?void 0:gt.layers)&&void 0!==Lt?Lt:0),null===Nt||void 0===Nt||Nt(At);const Kt={};for(const[ct,bt]of zt(it.dn()).entries())null===Nt||void 0===Nt||Nt(At),Kt[bt]=it.gn(ct);const Zt={},Xt=it.MB(),Qt=new Map;for(const[ct,bt]of zt(it.US()).entries()){const tt=Xt[ct];Qt.has(tt)||(null===Nt||void 0===Nt||Nt(At),Qt.set(tt,it.gn(tt))),Zt[bt]=Qt.get(tt)}it.ID();const wt=Array.from(it.eg()),ht=[],Ot=[],jt=(tt,rt)=>new Uint8ClampedArray(Dt.buffer,tt,rt).slice();if(gt){for(let tt=0;tt<wt.length;tt++)null===Nt||void 0===Nt||Nt(At),it.HD(tt),it.FD(),ht.push(gt.dataUrl(new Uint8Array(Dt.buffer,it.tx(),it.Un()))),gt.onSheet(tt,jt(it.SL(),it.nn()));it.md()}const Pt=it.xx();for(let ct=Pt;ct<Pt+it.TS();ct++)null===Nt||void 0===Nt||Nt(At),ht.push(it.gn(ct)),Ot.push(jt(it.Yn(ct),it.Ln(ct)));return{assets:{rotatedBlockTextures:Kt,animatedBlockTextures:Zt,blockAtlasArr:ht,blockAtlasPixels:Ot,armourAtlas:it.gn(it.PS()),imagesPerAtlas:wt,blockAtlasWidth:it.wg()},layerCap:it.Dn()?St:0,warnings:it.warnings(),generator:it}}(rt,tt.inputs,tt.isDefaultPack,{sources:tt.sources,names:tt.names,sourceOfName:tt.sourceOfName},tt.maxLayerWidth,It,tt.sheetLayers>0?{layers:tt.sheetLayers,onSheet:Et,dataUrl:Rt}:void 0);ot=Nt,lt.postMessage({type:"required",assets:Bt,layerCap:kt,warnings:St},Bt.blockAtlasPixels.map((tt=>tt.buffer)))}self.onmessageerror=()=>{lt.postMessage({type:"failed",reason:"the request couldn\'t be deserialised"})},self.onmessage=tt=>{let{data:rt}=tt;try{"required"===rt.type?tr(rt):function(){if(!ot)throw new Error("No required assets to follow");const{colours:tt,warnings:rt}=function(tt){return tt.td(),{colours:{blocks:tt.ES(),counts:tt.AN(),values:tt.IN()},warnings:tt.warnings()}}(ot);lt.postMessage({type:"optional",...tt,warnings:rt},[tt.counts.buffer,tt.values.buffer])}()}catch(Bt){const tt=Ct(Bt),rt=Bt instanceof WebAssembly.RuntimeError?`wasm trapped (${tt})`:tt;lt.postMessage({type:"failed",reason:rt,stack:Bt instanceof Error?Bt.stack:void 0})}}})();', "Worker", void 0, Bt.p + "generation.worker.1da5eb2a.worker.js")
    }
    var Yt = Bt(3304),
      Dt = Bt(41616),
      dt = Bt(10625);
    let xt = null;

    function nt() {
      return xt ??= (async () => (0, Dt.e)((() => (0, Yt.F)(new URL(new URL(new Bt.U(Bt(41624)).href, globalThis.location?.href).href), (0, dt.c)("bloxd_wasm_textures", "optional")))))().catch((tt => {
        throw function(tt, rt) {
          return new Error(`${tt}: ${rt instanceof Error?`${rt.name}: ${rt.message}`:String(rt)}`, {
            cause: rt
          })
        }((0, Yt.K)(tt), tt)
      })), xt
    }
    var Ut = Bt(3299),
      Mt = (Bt(41603), Bt(6398), Bt(6396));
    Bt(2362), Bt(41610), Bt(41614);
    Bt(992);

    function it() {
      return "undefined" === typeof WebAssembly
    }
    var Wt = Bt(6406),
      ft = Bt(6400),
      Kt = Bt(6371);

    function Zt(tt) {
      return "" === tt ? [] : tt.split("\0")
    }

    function Xt(tt) {
      if ("" !== tt)
        for (const rt of tt.split("\n")) console.error(rt)
    }

    function Qt(tt, rt) {
      return async function(tt, rt) {
        const Bt = Object.keys(tt),
          kt = [],
          St = new Map,
          Nt = new Uint32Array(Bt.length);
        for (const [gt, Lt] of Bt.entries()) {
          const {
            url: rt
          } = tt[Lt];
          St.has(rt) || (St.set(rt, kt.length), kt.push(rt)), Nt[gt] = St.get(rt)
        }
        return {
          sources: await rt(kt),
          names: Bt.join("\0"),
          sourceOfName: Nt
        }
      }(tt, (async tt => {
        const Bt = await async function(tt, rt) {
          const Bt = new AbortController,
            kt = () => {
              Bt.abort()
            };
          rt.addEventListener("abort", kt);
          try {
            const rt = await Promise.all(tt.map((async tt => {
              try {
                const rt = await fetch(tt, {
                  signal: Bt.signal
                });
                if (!rt.ok) throw new Error(`HTTP ${rt.status}`);
                return [tt, await rt.blob()]
              } catch (rt) {
                throw Bt.abort(), new Wt.l(Wt.k.Fetch, `fetching ${tt} failed: ${(0,ft.f)(rt)}`)
              }
            })));
            return new Map(rt)
          } finally {
            rt.removeEventListener("abort", kt)
          }
        }(tt.filter((tt => !tt.startsWith("data:"))), rt);
        return Promise.all(tt.map((tt => {
          var rt;
          return (0, Kt.i)(null !== (rt = Bt.get(tt)) && void 0 !== rt ? rt : tt)
        })))
      }))
    }

    function wt(tt, rt) {
      const Bt = Wt.l.from(tt, rt ? Wt.k.Optional : Wt.k.Error);
      return Bt.code !== Wt.k.Fetch && Bt.code !== Wt.k.Error && (0, Mt.g)(Bt.message), Bt
    }

    function ht(tt) {
      return tt.message ? new Error(`the texture worker failed: ${tt.message}`) : new Wt.l(Wt.k.Load, "the texture worker failed to start")
    }
    class Ot {
      constructor(tt) {
        this.worker = tt, this.failure = void 0, this.abandonStep = null, tt.addEventListener("error", (tt => {
          tt.preventDefault(), this.failure ??= ht(tt)
        }))
      }
      static async generateRequired(tt, rt, Bt, Nt) {
        let gt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Wt.e,
          Yt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        const Dt = function() {
          if (it()) return "this browser has no WebAssembly";
          const tt = (0, Ut.n)();
          return "compile" === tt || "instantiate" === tt ? `the core wasm didn't load here (${(0,Ut.h)()})` : null
        }();
        if (null !== Dt) throw wt(new Wt.l(Wt.k.Load, Dt), !1);
        let dt;
        const xt = new AbortController;
        try {
          dt = new Ot(function() {
            try {
              return new Lt
            } catch (tt) {
              throw new Wt.l(Wt.k.Load, `the texture worker failed to start: ${(0,ft.f)(tt)}`)
            }
          }());
          const Dt = nt().catch((tt => {
              throw new Wt.l(Wt.k.Load, function(tt) {
                return `the texture module didn't load (${(0,ft.f)(tt)})`
              }(tt))
            })),
            Ut = (async () => {
              const Nt = function(tt, rt, Bt) {
                const kt = [],
                  St = new Map,
                  Nt = tt => {
                    let rt = St.get(tt);
                    return void 0 === rt && (rt = kt.length, kt.push(tt), St.set(tt, rt)), rt
                  },
                  gt = [],
                  Lt = [],
                  Yt = new Map,
                  Dt = (tt, rt) => {
                    const Bt = "object" === typeof tt && null !== tt && "animTextures" in tt ? tt.animTextures : void 0;
                    if (!Array.isArray(Bt) || !Bt.every((tt => "string" === typeof tt))) throw new Error(`Block ${rt} has textureInfo the encoding doesn't cover`);
                    gt.push(Bt.length, ...Bt.map(Nt))
                  };
                let dt = 0;
                for (const Ut in tt) {
                  const rt = tt[Ut];
                  gt.push(Nt(Ut));
                  const Bt = (rt.transTex ? 1 : 0) | (rt.Mn ? 2 : 0) | (rt.particlesIgnoreBlack ? 4 : 0),
                    kt = "string" === typeof rt.itemTexture ? Nt(rt.itemTexture) : 4294967295,
                    St = `${Bt},${kt}`,
                    xt = rt.textureInfo,
                    nt = Yt.get(xt);
                  if ((null === nt || void 0 === nt ? void 0 : nt.fields) !== St)
                    if (Yt.set(xt, {
                        entry: dt++,
                        fields: St
                      }), gt.push(1, Bt, kt), "string" === typeof xt) gt.push(1, Nt(xt));
                    else if (Array.isArray(xt)) {
                    gt.push(3, xt.length);
                    for (const tt of xt) "string" === typeof tt ? gt.push(0, Nt(tt)) : "number" === typeof tt ? (gt.push(2, Lt.length), Lt.push(tt)) : (gt.push(1), Dt(tt, Ut))
                  } else xt ? (gt.push(2), Dt(xt, Ut)) : gt.push(0);
                  else gt.push(0, nt.entry), dt++
                }
                const xt = [];
                for (const Ut in rt) xt.push(Nt(Ut), rt[Ut]);
                const nt = new Uint32Array(Bt.map(Nt));
                return {
                  strings: kt.join("\0"),
                  blocks: new Uint32Array(gt),
                  numbers: new Float64Array(Lt),
                  index: new Uint32Array(xt),
                  armour: nt
                }
              }(tt, rt, kt.e.map(St.e));
              return {
                inputs: Nt,
                sources: await Qt(Bt, xt.signal)
              }
            })(),
            [Mt, {
              inputs: it,
              sources: Kt
            }] = await Promise.all([Dt, Ut]),
            Zt = [it.blocks.buffer, it.numbers.buffer, it.index.buffer, it.armour.buffer, Kt.sourceOfName.buffer];
          for (const tt of Kt.sources) Zt.push(tt.buffer);
          const wt = [],
            {
              assets: ht,
              layerCap: jt,
              warnings: Pt
            } = await dt.request({
              type: "required",
              module: Mt,
              inputs: it,
              isDefaultPack: Nt,
              maxLayerWidth: gt,
              sheetLayers: Yt,
              ...Kt
            }, Zt, ((tt, rt) => {
              wt[tt] = rt
            }));
          return Yt > 0 && (ht.blockAtlasPixels = function(tt, rt) {
            const Bt = [];
            for (let kt = 0; kt < rt; kt++) {
              const St = tt[kt];
              if (void 0 === St) throw new Error(`the texture worker's sheet ${kt} of ${rt} didn't arrive`);
              Bt.push(St)
            }
            return Bt
          }(wt, ht.imagesPerAtlas.length)), Xt(Pt), {
            assets: ht,
            layerCap: jt,
            worker: dt
          }
        } catch (Kt) {
          var Mt;
          throw xt.abort(), null === (Mt = dt) || void 0 === Mt || Mt.terminate(), wt(Kt, !1)
        }
      }
      async generateOptional() {
        let tt;
        try {
          tt = await this.request({
            type: "optional"
          }, [])
        } catch (rt) {
          throw wt(rt, !0)
        } finally {
          this.terminate()
        }
        return Xt(tt.warnings),
          function(tt) {
            let {
              blocks: rt,
              counts: Bt,
              values: kt
            } = tt;
            const St = {};
            let Nt = 0;
            for (const [gt, Lt] of Zt(rt).entries()) {
              const tt = [];
              for (let rt = 0; rt < Bt[gt]; rt++, Nt += 3) tt.push([kt[Nt], kt[Nt + 1], kt[Nt + 2]]);
              St[Lt] = tt
            }
            return St
          }(tt)
      }
      terminate() {
        var tt;
        this.worker.terminate(), null === (tt = this.abandonStep) || void 0 === tt || tt.call(this)
      }
      request(tt, rt, Bt) {
        return new Promise(((kt, St) => {
          if (void 0 !== this.failure) return void St(this.failure);
          let Nt = Wt.p.None,
            gt = 0,
            Lt = null;
          const Yt = () => {
            var tt;
            null === (tt = Lt) || void 0 === tt || tt.stop(), this.abandonStep = null, this.worker.onmessage = null, this.worker.onerror = null, this.worker.onmessageerror = null
          };
          this.abandonStep = () => {
            Yt(), St(new Error("the texture worker was terminated"))
          }, this.worker.onmessage = rt => {
            let {
              data: Dt
            } = rt;
            var dt;
            if ("progress" === Dt.type) return Nt = Dt.stage, gt = Dt.wasmBytes, void(null === (dt = Lt) || void 0 === dt || dt.restart(Nt === Wt.p.Generating ? Wt.h : Wt.j));
            "sheet" === Dt.type && Bt ? Bt(Dt.sheet, Dt.pixels) : (Yt(), "failed" === Dt.type ? St(Dt.moduleLoad ? new Wt.l(Wt.k.Load, Dt.reason) : function(tt, rt) {
              let {
                reason: Bt,
                stack: kt
              } = tt;
              const St = new Error(jt(Bt, rt));
              void 0 !== kt && (St.stack = kt);
              return St
            }(Dt, gt)) : Dt.type !== tt.type ? St(new Error(`the texture worker answered ${Dt.type} to ${tt.type}`)) : kt(Dt))
          }, this.worker.onerror = tt => {
            Yt(), St(ht(tt))
          }, this.worker.onmessageerror = () => {
            Yt(), St(new Error("the texture worker's answer couldn't be read"))
          };
          try {
            this.worker.postMessage(tt, rt), Lt = (0, Wt.s)((() => {
              Yt();
              const rt = new Wt.l("required" === tt.type ? `${Wt.k.Stalled}${Nt}` : Wt.k.Optional, jt("the texture worker stopped responding", gt));
              St(rt)
            }))
          } catch (Dt) {
            Yt(), St(Dt)
          }
        }))
      }
    }

    function jt(tt, rt) {
      return rt > 0 ? `${tt}, its module's memory ${Math.round(rt/2**20)} MiB` : tt
    }
  },
  41610: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => kt,
      f: () => St,
      g: () => Nt
    });
    const kt = 1024,
      St = 1024 * kt;

    function Nt(tt) {
      return (tt / St).toFixed(1)
    }
  },
  41614: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Lt,
      g: () => Nt,
      h: () => Dt
    });
    var kt = Bt(5);
    const St = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function Nt(tt) {
      if (tt instanceof WebAssembly.RuntimeError) return !0;
      const rt = tt instanceof Error ? tt.stack : void 0;
      return "string" === typeof rt && St.test(rt)
    }
    const gt = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function Lt(tt) {
      var rt;
      let Bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(tt instanceof Error) || !gt.test(tt.message)) return {};
      if (!("detached" in Bt)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, kt.Y)(null === (rt = (0, kt.S)(Bt, "detached")) || void 0 === rt ? void 0 : rt.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const Yt = 500;

    function Dt(tt) {
      let rt = "[object Object]";
      try {
        rt = String(tt)
      } catch {}
      if ("[object Object]" !== rt) return rt;
      try {
        var Bt, kt;
        return null !== (Bt = null === (kt = JSON.stringify(tt)) || void 0 === kt ? void 0 : kt.slice(0, Yt)) && void 0 !== Bt ? Bt : rt
      } catch {
        return rt
      }
    }
  },
  41596: tt => {
    tt.exports = function(tt, rt, Bt, kt) {
      var St = self || window;
      try {
        try {
          var Nt;
          try {
            Nt = new St.Blob([tt])
          } catch (Dt) {
            (Nt = new(St.BlobBuilder || St.WebKitBlobBuilder || St.MozBlobBuilder || St.MSBlobBuilder)).append(tt), Nt = Nt.getBlob()
          }
          var gt = St.URL || St.webkitURL,
            Lt = gt.createObjectURL(Nt),
            Yt = new St[rt](Lt, Bt);
          return gt.revokeObjectURL(Lt), Yt
        } catch (Dt) {
          return new St[rt]("data:application/javascript,".concat(encodeURIComponent(tt)), Bt)
        }
      } catch (Dt) {
        if (!kt) throw Error("Inline worker is not supported");
        return new St[rt](kt, Bt)
      }
    }
  },
  41624: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/bloxd_wasm_textures_bg.24e5a039cad9c7228c04.wasm"
  },
  41616: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Yt,
      i: () => Dt,
      m: () => dt,
      o: () => Nt
    });
    var kt = Bt(3318);
    let St = null;

    function Nt() {
      if (null === St) {
        const tt = (0, kt.h)((tt => {
          tt()
        }));
        St = {
          core: tt,
          optional: tt
        }
      }
    }

    function gt(tt) {
      return (0, kt.h)((rt => {
        const Bt = () => {
          rt()
        };
        (0, kt.q)(tt, Bt, Bt)
      }))
    }

    function Lt(tt, rt) {
      return (0, kt.h)(((Bt, St) => {
        const Nt = () => {
          let tt;
          try {
            tt = rt()
          } catch (Nt) {
            return void St(Nt)
          }(0, kt.q)(tt, Bt, St)
        };
        (0, kt.q)(tt, Nt, Nt)
      }))
    }

    function Yt(tt) {
      if (null === St) return tt();
      const rt = Lt(St.core, tt);
      return St.core = gt(rt), rt
    }

    function Dt(tt) {
      if (null === St) return tt();
      const rt = St.optional,
        Bt = Lt((0, kt.h)((tt => {
          const Bt = () => {
              tt()
            },
            Nt = () => {
              (0, kt.q)((0, kt.h)((tt => {
                const rt = () => {
                  const Bt = St?.core;
                  if (void 0 === Bt) return void tt();
                  const Nt = () => {
                    St?.core === Bt ? tt() : rt()
                  };
                  (0, kt.q)(Bt, Nt, Nt)
                };
                rt()
              })), Bt, Bt)
            };
          (0, kt.q)(rt, Nt, Nt)
        })), tt);
      return St.optional = gt(Bt), Bt
    }

    function dt() {
      return null !== St
    }
  },
  10625: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => gt
    });
    var kt = Bt(3304);
    const St = {
      bloxd_wasm: () => "5f7389f643962d30e875121f9d26d13dc41ab75955bbdc9c9d83d76cda7fa151",
      bloxd_wasm_client: () => "990ebe5a5d70b6b140df244d39bf2a36d87317efc80687fde6fce4d7b4b2c60b",
      bloxd_wasm_workers: () => "c79f956ada8c073baa8b706d63f7e27f754d249d68bf6c77046487f7f185f69e",
      bloxd_wasm_models: () => "0d2b29a44b7a68a5cbc5f27bc9f4f943589a92489cf76c409699f33c466f1482",
      bloxd_wasm_webgpu: () => "328bc911e6c7b61e1ba346d71950fc655bbf4f32cc37f3687a603d9347f66086",
      bloxd_wasm_webgl: () => "4e99985893ec8e3b0d720390c6f9bdb4493d945d989a027bed82a3ee3c81ea56",
      bloxd_wasm_webgl1: () => "9163bf7230ad525ce190bba4907a800f735e5a1516499727037531045ff6d020",
      bloxd_wasm_replay: () => "b3bf9661bddf195ab704d231fc26b010701258615c5fe16bf90b9618ca6abb5b",
      bloxd_wasm_recorder: () => "0eb91aeae1cacde729fd4c5ee43dd3df8326a3a80cf5303c5ee977ee01355214",
      bloxd_wasm_anim: () => "28a0c4feaa7d2beb551d2cca0e97647691cdaf5c0ebe9e36d5e86eab0d5f1817",
      bloxd_wasm_textures: () => "06e4393b0098acbc8fbae8d661d0569cf71d862a61ad7de0957663e882848793",
      bloxd_wasm_shader_pack: () => "9afb7c672cf3e7b4c63b97df1c3e79ec7209fc784e1e701257c7533ca37d955c"
    };
    var Nt = Bt(7806);

    function gt(tt, rt) {
      const Bt = Object.prototype.hasOwnProperty.call(St, tt) ? St[tt]() : void 0;
      if (void 0 !== Bt) return {
        sha256: Bt,
        onMismatch: () => {
          (0, Nt.o)(tt, rt)
        },
        onReloaded: () => {
          (0, Nt.o)(tt, "reload")
        }
      };
      throw new kt.j(`${tt} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);