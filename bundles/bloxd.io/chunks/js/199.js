export const id = 199;
export const ids = [199, 301];
export const modules = {
  41403: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      CAPPED_COUNTS_VISIT_CAP: () => ck,
      reportCappedWasmFailure: () => Jk,
      reportUncappedWasmFailure: () => Hk,
      reportWasmCrash: () => hk,
      reportWasmFailure: () => xk
    });
    var Qk = Gk(2349);

    function hk(kk) {
      (0, Qk.reportClientError)("wasm_load", kk.message, kk.code)
    }
    const ck = Qk.MAX_ERRORS_PER_VISIT - 4;

    function xk(kk, mk, Gk, hk) {
      (0, Qk.reportClientError)(kk, mk, Gk, !1, Qk.MAX_ERRORS_PER_VISIT, {
        context: hk
      })
    }

    function Hk(kk, mk, Gk, hk) {
      (0, Qk.reportClientError)(kk, mk, Gk, !1, 1 / 0, {
        context: hk
      })
    }

    function Jk(kk, mk, Gk, hk) {
      (0, Qk.reportClientError)(kk, mk, Gk, !1, ck, {
        context: hk
      })
    }
  },
  41395: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      WasmTextureWorker: () => Lk
    });
    var Qk = Gk(732),
      hk = Gk(6181),
      ck = Gk(41397),
      xk = Gk.n(ck);

    function Hk() {
      return xk()('(()=>{var kk={d:(mk,Gk)=>{for(var Qk in Gk)kk.o(Gk,Qk)&&!kk.o(mk,Qk)&&Object.defineProperty(mk,Qk,{enumerable:!0,get:Gk[Qk]})},o:(kk,mk)=>Object.prototype.hasOwnProperty.call(kk,mk),r:kk=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(kk,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(kk,"__esModule",{value:!0})}},mk={};kk.r(mk),kk.d(mk,{EG:()=>Gk,BG:()=>Qk,default:()=>uk,initSync:()=>Sk,HQ:()=>hk});class Gk{__destroy_into_raw(){const kk=this.__wbg_ptr;return this.__wbg_ptr=0,xk.unregister(this),kk}free(){const kk=this.__destroy_into_raw();Ik.ncgQ(kk,0)}XQ(kk){const mk=function(kk,mk){const Gk=mk(1*kk.length,1)>>>0;return ek().set(kk,Gk/1),Tk=kk.length,Gk}(kk,Ik.m92x),Gk=Tk;return Ik.jsHh(this.__wbg_ptr,mk,Gk)>>>0}PQ(){const kk=Ik.zcrW(this.__wbg_ptr);var mk=Hk(kk[0],kk[1]).slice();return Ik.Q93f(kk[0],4*kk[1],4),mk}oh(){let kk,mk;try{const Gk=Ik.Uo4V(this.__wbg_ptr);return kk=Gk[0],mk=Gk[1],Zk(Gk[0],Gk[1])}finally{Ik.Q93f(kk,mk,1)}}th(){return Ik.kHh0(this.__wbg_ptr)>>>0}cc(){return Ik.Q4Uz(this.__wbg_ptr)>>>0}ec(){let kk,mk;try{const Gk=Ik.cgbj(this.__wbg_ptr);return kk=Gk[0],mk=Gk[1],Zk(Gk[0],Gk[1])}finally{Ik.Q93f(kk,mk,1)}}ac(){const kk=Ik.ZoEg(this.__wbg_ptr);var mk=Hk(kk[0],kk[1]).slice();return Ik.Q93f(kk[0],4*kk[1],4),mk}tx(){const kk=Ik.Ndes(this.__wbg_ptr);var mk,Gk,Qk=(mk=kk[0],Gk=kk[1],mk>>>=0,dk().subarray(mk/8,mk/8+Gk)).slice();return Ik.Q93f(kk[0],8*kk[1],8),Qk}sx(){return Ik.DLt9(this.__wbg_ptr)>>>0}td(kk){const mk=Ik.FbOG(this.__wbg_ptr,kk);if(mk[1])throw pk(mk[0])}HM(){Ik.JIWX(this.__wbg_ptr)}dM(){Ik.OcBz(this.__wbg_ptr)}md(){const kk=Ik.eTmn(this.__wbg_ptr);if(kk[1])throw pk(kk[0])}jM(){return Ik.HFvM(this.__wbg_ptr)>>>0}JM(){const kk=Ik.Eth4(this.__wbg_ptr);if(kk[1])throw pk(kk[0])}MM(kk,mk){const Gk=Ik.gm6z(this.__wbg_ptr,kk,mk);if(Gk[1])throw pk(Gk[0])}nM(kk){let mk,Gk;try{const ck=Ik.MYmE(this.__wbg_ptr,kk);var Qk=ck[0],hk=ck[1];if(ck[3])throw Qk=0,hk=0,pk(ck[2]);return mk=Qk,Gk=hk,Zk(Qk,hk)}finally{Ik.Q93f(mk,Gk,1)}}eM(kk){return Ik.W2gd(this.__wbg_ptr,kk)>>>0}XM(kk){return Ik.hAid(this.__wbg_ptr,kk)>>>0}MH(){const kk=Ik.uuKi(this.__wbg_ptr);var mk=Hk(kk[0],kk[1]).slice();return Ik.Q93f(kk[0],4*kk[1],4),mk}UM(){return 0!==Ik.INmk(this.__wbg_ptr)}constructor(kk,mk,Gk,Qk,hk,ck){const Hk=lk(kk,Ik.m92x,Ik.mi2i),Jk=Tk,Zk=gk(mk,Ik.m92x),jk=Tk,Mk=function(kk,mk){const Gk=mk(8*kk.length,8)>>>0;return dk().set(kk,Gk/8),Tk=kk.length,Gk}(Gk,Ik.m92x),nk=Tk,ek=gk(Qk,Ik.m92x),Xk=Tk,Uk=gk(hk,Ik.m92x),qk=Tk,Ck=Ik.PHYp(Hk,Jk,Zk,jk,Mk,nk,ek,Xk,Uk,qk,ck);if(Ck[2])throw pk(Ck[1]);return this.__wbg_ptr=Ck[0],xk.register(this,this.__wbg_ptr,this),this}gM(){let kk,mk;try{const Gk=Ik.twKC(this.__wbg_ptr);return kk=Gk[0],mk=Gk[1],Zk(Gk[0],Gk[1])}finally{Ik.Q93f(kk,mk,1)}}lM(kk,mk){const Gk=lk(kk,Ik.m92x,Ik.mi2i),Qk=Tk,hk=gk(mk,Ik.m92x),ck=Tk,xk=Ik.fWfU(this.__wbg_ptr,Gk,Qk,hk,ck);if(xk[1])throw pk(xk[0])}pM(){return Ik.vTqO(this.__wbg_ptr)>>>0}qM(){return Ik.ZyAj(this.__wbg_ptr)>>>0}ZM(){return Ik.tW0w(this.__wbg_ptr)>>>0}LH(){return Ik.jymy(this.__wbg_ptr)>>>0}warnings(){let kk,mk;try{const Gk=Ik.NYKv(this.__wbg_ptr);return kk=Gk[0],mk=Gk[1],Zk(Gk[0],Gk[1])}finally{Ik.Q93f(kk,mk,1)}}}function Qk(kk,mk){const Gk=lk(kk,Ik.m92x,Ik.mi2i),Qk=Tk,hk=Ik.pfgk(Gk,Qk,mk);if(hk[1])throw pk(hk[0])}function hk(){Ik.zMlN()}function ck(){return{__proto__:null,Z4nW:{__proto__:null,zDdS:function(kk,mk){return function(kk){Uk===Xk.length&&Xk.push(Xk.length+1);const mk=Uk;return Uk=Xk[mk],Xk[mk]=kk,mk}(Error(Zk(kk,mk)))},GufA:function(kk,mk){throw new Error(Zk(kk,mk))},zwPd:function(kk,mk){console.error(Zk(kk,mk))}}}}Symbol.dispose&&(Gk.prototype[Symbol.dispose]=Gk.prototype.free);const xk="undefined"===typeof FinalizationRegistry?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((kk=>Ik.ncgQ(kk,1)));function Hk(kk,mk){return kk>>>=0,Mk().subarray(kk/4,kk/4+mk)}let Jk=null;function dk(){return null!==Jk&&0!==Jk.byteLength||(Jk=new Float64Array(Ik.memory.buffer)),Jk}function Zk(kk,mk){return function(kk,mk){Rk+=mk,Rk>=Ck&&(qk=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0}),qk.decode(),Rk=mk);return qk.decode(ek().subarray(kk,kk+mk))}(kk>>>0,mk)}let jk=null;function Mk(){return null!==jk&&0!==jk.byteLength||(jk=new Uint32Array(Ik.memory.buffer)),jk}let nk=null;function ek(){return null!==nk&&0!==nk.byteLength||(nk=new Uint8Array(Ik.memory.buffer)),nk}let Xk=new Array(1024).fill(void 0);Xk.push(void 0,null,!0,!1);let Uk=Xk.length;function gk(kk,mk){const Gk=mk(4*kk.length,4)>>>0;return Mk().set(kk,Gk/4),Tk=kk.length,Gk}function lk(kk,mk,Gk){if(void 0===Gk){const Gk=Pk.encode(kk),Qk=mk(Gk.length,1)>>>0;return ek().subarray(Qk,Qk+Gk.length).set(Gk),Tk=Gk.length,Qk}let Qk=kk.length,hk=mk(Qk,1)>>>0;const ck=ek();let xk=0;for(;xk<Qk;xk++){const mk=kk.charCodeAt(xk);if(mk>127)break;ck[hk+xk]=mk}if(xk!==Qk){0!==xk&&(kk=kk.slice(xk)),hk=Gk(hk,Qk,Qk=xk+3*kk.length,1)>>>0;const mk=ek().subarray(hk+xk,hk+Qk);xk+=Pk.encodeInto(kk,mk).written,hk=Gk(hk,Qk,xk,1)>>>0}return Tk=xk,hk}function pk(kk){const mk=function(kk){return Xk[kk]}(kk);return function(kk){kk<1028||(Xk[kk]=Uk,Uk=kk)}(kk),mk}let qk=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0});qk.decode();const Ck=2146435072;let Rk=0;const Pk=new TextEncoder;"encodeInto"in Pk||(Pk.encodeInto=function(kk,mk){const Gk=Pk.encode(kk);return mk.set(Gk),{read:kk.length,written:Gk.length}});let Lk,ik,Ik,Tk=0;function vk(kk,mk){return ik=kk,Ik=kk.exports,Lk=mk,Jk=null,jk=null,nk=null,Ik.iVXO(),Ik}function Sk(kk){if(void 0!==Ik)return Ik;void 0!==kk&&(Object.getPrototypeOf(kk)===Object.prototype?({module:kk}=kk):console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));const mk=ck();kk instanceof WebAssembly.Module||(kk=new WebAssembly.Module(kk));return vk(new WebAssembly.Instance(kk,mk),kk)}async function uk(kk){if(void 0!==Ik)return Ik;void 0!==kk&&(Object.getPrototypeOf(kk)===Object.prototype?({module_or_path:kk}=kk):console.warn("using deprecated parameters for the initialization function; pass a single object instead"));const mk=ck();("string"===typeof kk||"function"===typeof Request&&kk instanceof Request||"function"===typeof URL&&kk instanceof URL)&&(kk=fetch(kk));const{instance:Gk,module:Qk}=await async function(kk,mk){if("function"===typeof Response&&kk instanceof Response){if(!kk.ok)throw new Error(`failed to fetch Wasm: ${kk.status} ${kk.statusText} fetching \'${kk.url}\'`);if("function"===typeof WebAssembly.instantiateStreaming)try{return await WebAssembly.instantiateStreaming(kk,mk)}catch(Gk){if(!function(kk){switch(kk){case"basic":case"cors":case"default":return!0}return!1}(kk.type)||"application/wasm"===kk.headers.get("Content-Type"))throw Gk;console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\\n",Gk)}const Qk=await kk.arrayBuffer();return await WebAssembly.instantiate(Qk,mk)}{const Gk=await WebAssembly.instantiate(kk,mk);return Gk instanceof WebAssembly.Instance?{instance:Gk,module:kk}:Gk}}(await kk,mk);return vk(Gk,Qk)}let Dk=null,ak=null;function wk(kk){if(null!==ak)throw ak;if(null===Dk)try{const{memory:Gk}=Sk({module:kk});Dk={wasm:mk,memory:Gk}}catch(Gk){throw ak=function(kk,mk){return new Error(`${kk}: ${mk instanceof Error?`${mk.name}: ${mk.message}`:String(mk)}`,{cause:mk})}("instantiate",Gk),ak}return Dk}function Ek(kk){return kk instanceof Error?kk.message:String(kk)}const Yk=0,Ok=1,Kk=2,bk=3,tk=4;Error;function Bk(kk){return`the texture module didn\'t load (${Ek(kk)})`}function Nk(kk){return""===kk?[]:kk.split("\\0")}const Wk=self;let Vk=null,zk=null,Ak=Yk,yk=0;function Fk(kk){const mk=performance.now();var Gk,Qk;(kk!==Ak||mk-yk>=1e3)&&(Ak=kk,yk=mk,Wk.postMessage({type:"progress",stage:kk,wasmBytes:null!==(Gk=null===(Qk=zk)||void 0===Qk?void 0:Qk.buffer.byteLength)&&void 0!==Gk?Gk:0}))}const{FileReaderSync:fk}=self;function rk(kk){return(new fk).readAsDataURL(new Blob([kk],{type:"image/png"}))}function sk(kk,mk){Wk.postMessage({type:"sheet",sheet:kk,pixels:mk},[mk.buffer])}function km(kk){let mk;Fk(Ok);try{mk=wk(kk.module)}catch(xk){return void Wk.postMessage({type:"failed",reason:Bk(xk),moduleLoad:!0})}zk=mk.memory,Fk(Kk);const{assets:Gk,layerCap:Qk,warnings:hk,generator:ck}=function(kk,mk,Gk,Qk,hk,ck,xk){var Hk;const{wasm:Jk,memory:dk}=kk,{strings:Zk,blocks:jk,numbers:Mk,index:nk,armour:ek}=mk,Xk=new Jk.EG(Zk,jk,Mk,nk,ek,Gk),Uk=Qk.sources.map((kk=>(null===ck||void 0===ck||ck(Kk),Xk.XQ(kk)))),gk=new Uint32Array(2*Qk.sourceOfName.length);for(const[Tk,vk]of Qk.sourceOfName.entries())gk[2*Tk]=Tk,gk[2*Tk+1]=Uk[vk];Xk.lM(Qk.names,gk),null===ck||void 0===ck||ck(bk),Xk.MM(hk,null!==(Hk=null===xk||void 0===xk?void 0:xk.layers)&&void 0!==Hk?Hk:0),null===ck||void 0===ck||ck(tk);const lk={};for(const[Tk,vk]of Nk(Xk.gM()).entries())null===ck||void 0===ck||ck(tk),lk[vk]=Xk.nM(Tk);const pk={},qk=Xk.PQ(),Ck=new Map;for(const[Tk,vk]of Nk(Xk.oh()).entries()){const kk=qk[Tk];Ck.has(kk)||(null===ck||void 0===ck||ck(tk),Ck.set(kk,Xk.nM(kk))),pk[vk]=Ck.get(kk)}Xk.HM();const Rk=Array.from(Xk.MH()),Pk=[],Lk=[],ik=(kk,mk)=>new Uint8ClampedArray(dk.buffer,kk,mk).slice();if(xk){for(let kk=0;kk<Rk.length;kk++)null===ck||void 0===ck||ck(tk),Xk.td(kk),Xk.md(),Pk.push(xk.dataUrl(new Uint8Array(dk.buffer,Xk.ZM(),Xk.qM()))),xk.onSheet(kk,ik(Xk.LH(),Xk.pM()));Xk.dM()}const Ik=Xk.jM();for(let Tk=Ik;Tk<Ik+Xk.cc();Tk++)null===ck||void 0===ck||ck(tk),Pk.push(Xk.nM(Tk)),Lk.push(ik(Xk.XM(Tk),Xk.eM(Tk)));return{assets:{rotatedBlockTextures:lk,animatedBlockTextures:pk,blockAtlasArr:Pk,blockAtlasPixels:Lk,armourAtlas:Xk.nM(Xk.th()),imagesPerAtlas:Rk,blockAtlasWidth:Xk.sx()},layerCap:Xk.UM()?hk:0,warnings:Xk.warnings(),generator:Xk}}(mk,kk.inputs,kk.isDefaultPack,{sources:kk.sources,names:kk.names,sourceOfName:kk.sourceOfName},kk.maxLayerWidth,Fk,kk.sheetLayers>0?{layers:kk.sheetLayers,onSheet:sk,dataUrl:rk}:void 0);Vk=ck,Wk.postMessage({type:"required",assets:Gk,layerCap:Qk,warnings:hk},Gk.blockAtlasPixels.map((kk=>kk.buffer)))}self.onmessageerror=()=>{Wk.postMessage({type:"failed",reason:"the request couldn\'t be deserialised"})},self.onmessage=kk=>{let{data:mk}=kk;try{"required"===mk.type?km(mk):function(){if(!Vk)throw new Error("No required assets to follow");const{colours:kk,warnings:mk}=function(kk){return kk.JM(),{colours:{blocks:kk.ec(),counts:kk.ac(),values:kk.tx()},warnings:kk.warnings()}}(Vk);Wk.postMessage({type:"optional",...kk,warnings:mk},[kk.counts.buffer,kk.values.buffer])}()}catch(Gk){const kk=Ek(Gk),mk=Gk instanceof WebAssembly.RuntimeError?`wasm trapped (${kk})`:kk;Wk.postMessage({type:"failed",reason:mk,stack:Gk instanceof Error?Gk.stack:void 0})}}})();', "Worker", void 0, Gk.p + "generation.worker.0337cb97.worker.js")
    }
    var Jk = Gk(3363),
      dk = Gk(41424),
      Zk = Gk(10358);
    let jk = null;

    function Mk() {
      return jk ??= (async () => (0, dk.e)((() => (0, Jk.E)(new URL(new URL(new Gk.U(Gk(41429)).href, globalThis.location?.href).href), (0, Zk.c)("bloxd_wasm_textures", "optional")))))().catch((kk => {
        throw function(kk, mk) {
          return new Error(`${kk}: ${mk instanceof Error?`${mk.name}: ${mk.message}`:String(mk)}`, {
            cause: mk
          })
        }((0, Jk.I)(kk), kk)
      })), jk
    }
    var nk = Gk(3358),
      ek = (Gk(41403), Gk(6243), Gk(6240));
    Gk(2349), Gk(41412), Gk(41421);
    Gk(980);

    function Xk() {
      return "undefined" === typeof WebAssembly
    }
    var Uk = Gk(6252),
      gk = Gk(6245),
      lk = Gk(6228);

    function pk(kk) {
      return "" === kk ? [] : kk.split("\0")
    }

    function qk(kk) {
      if ("" !== kk)
        for (const mk of kk.split("\n")) console.error(mk)
    }

    function Ck(kk, mk) {
      return async function(kk, mk) {
        const Gk = Object.keys(kk),
          Qk = [],
          hk = new Map,
          ck = new Uint32Array(Gk.length);
        for (const [xk, Hk] of Gk.entries()) {
          const {
            url: mk
          } = kk[Hk];
          hk.has(mk) || (hk.set(mk, Qk.length), Qk.push(mk)), ck[xk] = hk.get(mk)
        }
        return {
          sources: await mk(Qk),
          names: Gk.join("\0"),
          sourceOfName: ck
        }
      }(kk, (async kk => {
        const Gk = await async function(kk, mk) {
          const Gk = new AbortController,
            Qk = () => {
              Gk.abort()
            };
          mk.addEventListener("abort", Qk);
          try {
            const mk = await Promise.all(kk.map((async kk => {
              try {
                const mk = await fetch(kk, {
                  signal: Gk.signal
                });
                if (!mk.ok) throw new Error(`HTTP ${mk.status}`);
                return [kk, await mk.blob()]
              } catch (mk) {
                throw Gk.abort(), new Uk.n(Uk.l.Fetch, `fetching ${kk} failed: ${(0,gk.f)(mk)}`)
              }
            })));
            return new Map(mk)
          } finally {
            mk.removeEventListener("abort", Qk)
          }
        }(kk.filter((kk => !kk.startsWith("data:"))), mk);
        return Promise.all(kk.map((kk => {
          var mk;
          return (0, lk.g)(null !== (mk = Gk.get(kk)) && void 0 !== mk ? mk : kk)
        })))
      }))
    }

    function Rk(kk, mk) {
      const Gk = Uk.n.from(kk, mk ? Uk.l.Optional : Uk.l.Error);
      return Gk.code !== Uk.l.Fetch && Gk.code !== Uk.l.Error && (0, ek.c)(Gk.message), Gk
    }

    function Pk(kk) {
      return kk.message ? new Error(`the texture worker failed: ${kk.message}`) : new Uk.n(Uk.l.Load, "the texture worker failed to start")
    }
    class Lk {
      constructor(kk) {
        this.worker = kk, this.failure = void 0, this.abandonStep = null, kk.addEventListener("error", (kk => {
          kk.preventDefault(), this.failure ??= Pk(kk)
        }))
      }
      static async generateRequired(kk, mk, Gk, ck) {
        let xk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Uk.c,
          Jk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        const dk = function() {
          if (Xk()) return "this browser has no WebAssembly";
          const kk = (0, nk.n)();
          return "compile" === kk || "instantiate" === kk ? `the core wasm didn't load here (${(0,nk.e)()})` : null
        }();
        if (null !== dk) throw Rk(new Uk.n(Uk.l.Load, dk), !1);
        let Zk;
        const jk = new AbortController;
        try {
          Zk = new Lk(function() {
            try {
              return new Hk
            } catch (kk) {
              throw new Uk.n(Uk.l.Load, `the texture worker failed to start: ${(0,gk.f)(kk)}`)
            }
          }());
          const dk = Mk().catch((kk => {
              throw new Uk.n(Uk.l.Load, function(kk) {
                return `the texture module didn't load (${(0,gk.f)(kk)})`
              }(kk))
            })),
            nk = (async () => {
              const ck = function(kk, mk, Gk) {
                const Qk = [],
                  hk = new Map,
                  ck = kk => {
                    let mk = hk.get(kk);
                    return void 0 === mk && (mk = Qk.length, Qk.push(kk), hk.set(kk, mk)), mk
                  },
                  xk = [],
                  Hk = [],
                  Jk = new Map,
                  dk = (kk, mk) => {
                    const Gk = "object" === typeof kk && null !== kk && "animTextures" in kk ? kk.animTextures : void 0;
                    if (!Array.isArray(Gk) || !Gk.every((kk => "string" === typeof kk))) throw new Error(`Block ${mk} has textureInfo the encoding doesn't cover`);
                    xk.push(Gk.length, ...Gk.map(ck))
                  };
                let Zk = 0;
                for (const nk in kk) {
                  const mk = kk[nk];
                  xk.push(ck(nk));
                  const Gk = (mk.transTex ? 1 : 0) | (mk.CM ? 2 : 0) | (mk.particlesIgnoreBlack ? 4 : 0),
                    Qk = "string" === typeof mk.itemTexture ? ck(mk.itemTexture) : 4294967295,
                    hk = `${Gk},${Qk}`,
                    jk = mk.textureInfo,
                    Mk = Jk.get(jk);
                  if ((null === Mk || void 0 === Mk ? void 0 : Mk.fields) !== hk)
                    if (Jk.set(jk, {
                        entry: Zk++,
                        fields: hk
                      }), xk.push(1, Gk, Qk), "string" === typeof jk) xk.push(1, ck(jk));
                    else if (Array.isArray(jk)) {
                    xk.push(3, jk.length);
                    for (const kk of jk) "string" === typeof kk ? xk.push(0, ck(kk)) : "number" === typeof kk ? (xk.push(2, Hk.length), Hk.push(kk)) : (xk.push(1), dk(kk, nk))
                  } else jk ? (xk.push(2), dk(jk, nk)) : xk.push(0);
                  else xk.push(0, Mk.entry), Zk++
                }
                const jk = [];
                for (const nk in mk) jk.push(ck(nk), mk[nk]);
                const Mk = new Uint32Array(Gk.map(ck));
                return {
                  strings: Qk.join("\0"),
                  blocks: new Uint32Array(xk),
                  numbers: new Float64Array(Hk),
                  index: new Uint32Array(jk),
                  armour: Mk
                }
              }(kk, mk, Qk.f.map(hk.c));
              return {
                inputs: ck,
                sources: await Ck(Gk, jk.signal)
              }
            })(),
            [ek, {
              inputs: Xk,
              sources: lk
            }] = await Promise.all([dk, nk]),
            pk = [Xk.blocks.buffer, Xk.numbers.buffer, Xk.index.buffer, Xk.armour.buffer, lk.sourceOfName.buffer];
          for (const kk of lk.sources) pk.push(kk.buffer);
          const Rk = [],
            {
              assets: Pk,
              layerCap: ik,
              warnings: Ik
            } = await Zk.request({
              type: "required",
              module: ek,
              inputs: Xk,
              isDefaultPack: ck,
              maxLayerWidth: xk,
              sheetLayers: Jk,
              ...lk
            }, pk, ((kk, mk) => {
              Rk[kk] = mk
            }));
          return Jk > 0 && (Pk.blockAtlasPixels = function(kk, mk) {
            const Gk = [];
            for (let Qk = 0; Qk < mk; Qk++) {
              const hk = kk[Qk];
              if (void 0 === hk) throw new Error(`the texture worker's sheet ${Qk} of ${mk} didn't arrive`);
              Gk.push(hk)
            }
            return Gk
          }(Rk, Pk.imagesPerAtlas.length)), qk(Ik), {
            assets: Pk,
            layerCap: ik,
            worker: Zk
          }
        } catch (lk) {
          var ek;
          throw jk.abort(), null === (ek = Zk) || void 0 === ek || ek.terminate(), Rk(lk, !1)
        }
      }
      async generateOptional() {
        let kk;
        try {
          kk = await this.request({
            type: "optional"
          }, [])
        } catch (mk) {
          throw Rk(mk, !0)
        } finally {
          this.terminate()
        }
        return qk(kk.warnings),
          function(kk) {
            let {
              blocks: mk,
              counts: Gk,
              values: Qk
            } = kk;
            const hk = {};
            let ck = 0;
            for (const [xk, Hk] of pk(mk).entries()) {
              const kk = [];
              for (let mk = 0; mk < Gk[xk]; mk++, ck += 3) kk.push([Qk[ck], Qk[ck + 1], Qk[ck + 2]]);
              hk[Hk] = kk
            }
            return hk
          }(kk)
      }
      terminate() {
        var kk;
        this.worker.terminate(), null === (kk = this.abandonStep) || void 0 === kk || kk.call(this)
      }
      request(kk, mk, Gk) {
        return new Promise(((Qk, hk) => {
          if (void 0 !== this.failure) return void hk(this.failure);
          let ck = Uk.r.None,
            xk = 0,
            Hk = null;
          const Jk = () => {
            var kk;
            null === (kk = Hk) || void 0 === kk || kk.stop(), this.abandonStep = null, this.worker.onmessage = null, this.worker.onerror = null, this.worker.onmessageerror = null
          };
          this.abandonStep = () => {
            Jk(), hk(new Error("the texture worker was terminated"))
          }, this.worker.onmessage = mk => {
            let {
              data: dk
            } = mk;
            var Zk;
            if ("progress" === dk.type) return ck = dk.stage, xk = dk.wasmBytes, void(null === (Zk = Hk) || void 0 === Zk || Zk.restart(ck === Uk.r.Generating ? Uk.f : Uk.h));
            "sheet" === dk.type && Gk ? Gk(dk.sheet, dk.pixels) : (Jk(), "failed" === dk.type ? hk(dk.moduleLoad ? new Uk.n(Uk.l.Load, dk.reason) : function(kk, mk) {
              let {
                reason: Gk,
                stack: Qk
              } = kk;
              const hk = new Error(ik(Gk, mk));
              void 0 !== Qk && (hk.stack = Qk);
              return hk
            }(dk, xk)) : dk.type !== kk.type ? hk(new Error(`the texture worker answered ${dk.type} to ${kk.type}`)) : Qk(dk))
          }, this.worker.onerror = kk => {
            Jk(), hk(Pk(kk))
          }, this.worker.onmessageerror = () => {
            Jk(), hk(new Error("the texture worker's answer couldn't be read"))
          };
          try {
            this.worker.postMessage(kk, mk), Hk = (0, Uk.t)((() => {
              Jk();
              const mk = new Uk.n("required" === kk.type ? `${Uk.l.Stalled}${ck}` : Uk.l.Optional, ik("the texture worker stopped responding", xk));
              hk(mk)
            }))
          } catch (dk) {
            Jk(), hk(dk)
          }
        }))
      }
    }

    function ik(kk, mk) {
      return mk > 0 ? `${kk}, its module's memory ${Math.round(mk/2**20)} MiB` : kk
    }
  },
  41412: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Qk,
      f: () => hk,
      h: () => ck
    });
    const Qk = 1024,
      hk = 1024 * Qk;

    function ck(kk) {
      return (kk / hk).toFixed(1)
    }
  },
  41421: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Hk,
      d: () => ck,
      g: () => dk
    });
    var Qk = Gk(8);
    const hk = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function ck(kk) {
      if (kk instanceof WebAssembly.RuntimeError) return !0;
      const mk = kk instanceof Error ? kk.stack : void 0;
      return "string" === typeof mk && hk.test(mk)
    }
    const xk = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function Hk(kk) {
      var mk;
      let Gk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(kk instanceof Error) || !xk.test(kk.message)) return {};
      if (!("detached" in Gk)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, Qk.cb)(null === (mk = (0, Qk.Y)(Gk, "detached")) || void 0 === mk ? void 0 : mk.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const Jk = 500;

    function dk(kk) {
      let mk = "[object Object]";
      try {
        mk = String(kk)
      } catch {}
      if ("[object Object]" !== mk) return mk;
      try {
        var Gk, Qk;
        return null !== (Gk = null === (Qk = JSON.stringify(kk)) || void 0 === Qk ? void 0 : Qk.slice(0, Jk)) && void 0 !== Gk ? Gk : mk
      } catch {
        return mk
      }
    }
  },
  41397: kk => {
    kk.exports = function(kk, mk, Gk, Qk) {
      var hk = self || window;
      try {
        try {
          var ck;
          try {
            ck = new hk.Blob([kk])
          } catch (dk) {
            (ck = new(hk.BlobBuilder || hk.WebKitBlobBuilder || hk.MozBlobBuilder || hk.MSBlobBuilder)).append(kk), ck = ck.getBlob()
          }
          var xk = hk.URL || hk.webkitURL,
            Hk = xk.createObjectURL(ck),
            Jk = new hk[mk](Hk, Gk);
          return xk.revokeObjectURL(Hk), Jk
        } catch (dk) {
          return new hk[mk]("data:application/javascript,".concat(encodeURIComponent(kk)), Gk)
        }
      } catch (dk) {
        if (!Qk) throw Error("Inline worker is not supported");
        return new hk[mk](Qk, Gk)
      }
    }
  },
  41429: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/bloxd_wasm_textures_bg.74607f259bcb940ff946.wasm"
  },
  41424: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Jk,
      h: () => dk,
      k: () => Zk,
      n: () => ck
    });
    var Qk = Gk(3378);
    let hk = null;

    function ck() {
      if (null === hk) {
        const kk = (0, Qk.h)((kk => {
          kk()
        }));
        hk = {
          core: kk,
          optional: kk
        }
      }
    }

    function xk(kk) {
      return (0, Qk.h)((mk => {
        const Gk = () => {
          mk()
        };
        (0, Qk.s)(kk, Gk, Gk)
      }))
    }

    function Hk(kk, mk) {
      return (0, Qk.h)(((Gk, hk) => {
        const ck = () => {
          let kk;
          try {
            kk = mk()
          } catch (ck) {
            return void hk(ck)
          }(0, Qk.s)(kk, Gk, hk)
        };
        (0, Qk.s)(kk, ck, ck)
      }))
    }

    function Jk(kk) {
      if (null === hk) return kk();
      const mk = Hk(hk.core, kk);
      return hk.core = xk(mk), mk
    }

    function dk(kk) {
      if (null === hk) return kk();
      const mk = hk.optional,
        Gk = Hk((0, Qk.h)((kk => {
          const Gk = () => {
              kk()
            },
            ck = () => {
              (0, Qk.s)((0, Qk.h)((kk => {
                const mk = () => {
                  const Gk = hk?.core;
                  if (void 0 === Gk) return void kk();
                  const ck = () => {
                    hk?.core === Gk ? kk() : mk()
                  };
                  (0, Qk.s)(Gk, ck, ck)
                };
                mk()
              })), Gk, Gk)
            };
          (0, Qk.s)(mk, ck, ck)
        })), kk);
      return hk.optional = xk(Gk), Gk
    }

    function Zk() {
      return null !== hk
    }
  },
  10358: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => xk
    });
    var Qk = Gk(3363);
    const hk = {
      bloxd_wasm: () => "1588cb9bbdee13f0053759b5a58740c0f1fa26c3a2dd67120be4d43ae1b5bbaf",
      bloxd_wasm_client: () => "76e233cfbf52a556d608282fc9ff8a1d30d2cbcb09e6f2b0ce78f6d33806433b",
      bloxd_wasm_workers: () => "acb2639dd31e8995720a2bdd32eef36e4e9961076f9378e998a8ff2ea6af3ddd",
      bloxd_wasm_models: () => "765a12d1f152b7a90d24cbe5ff2fbb41cc99e52b981225f3486e07cd111ca950",
      bloxd_wasm_webgpu: () => "87b175f232207d5be32030488dde2c6628903d144fdb599f8ef24db4c87267c3",
      bloxd_wasm_webgl: () => "22913a9318f812e94a363042831d002136b634cc4d8bcf26b0db7047e1290c58",
      bloxd_wasm_webgl1: () => "3a50a6d447ccace5c7159178f38c261aee252e6f13008c6700de2622a44947d7",
      bloxd_wasm_replay: () => "f97cd3f32f2d450e49d6c5b2f9667582524c9288e189b5bb24dd404e6b20d517",
      bloxd_wasm_recorder: () => "e85551c38d36dd885fc71dc82efcfc8501283652f763a4de1f61f61875385c06",
      bloxd_wasm_anim: () => "769b662ea827ada901daa79597f57f7037362c3ad13b2378edc432042e28b692",
      bloxd_wasm_textures: () => "bb7e919be9910aaa703af5eecd0c919a54eb1f94bf38e82f3fc3222b84713507",
      bloxd_wasm_shader_pack: () => "678d91441cee240b68f01589804c9e0dcaaf9369253c7272497c27b03035a76b"
    };
    var ck = Gk(7574);

    function xk(kk, mk) {
      const Gk = Object.prototype.hasOwnProperty.call(hk, kk) ? hk[kk]() : void 0;
      if (void 0 !== Gk) return {
        sha256: Gk,
        onMismatch: () => {
          (0, ck.p)(kk, mk)
        },
        onReloaded: () => {
          (0, ck.p)(kk, "reload")
        }
      };
      throw new Qk.l(`${kk} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);