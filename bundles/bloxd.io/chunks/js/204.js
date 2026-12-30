export const id = 204;
export const ids = [204, 304];
export const modules = {
  42086: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      CAPPED_COUNTS_VISIT_CAP: () => ow,
      reportCappedWasmFailure: () => Ww,
      reportUncappedWasmFailure: () => Ow,
      reportWasmCrash: () => Kw,
      reportWasmFailure: () => vw
    });
    var sw = xw(2606);

    function Kw(ww) {
      (0, sw.reportClientError)("wasm_load", ww.message, ww.code)
    }
    const ow = sw.MAX_ERRORS_PER_VISIT - 4;

    function vw(ww, dw, xw, Kw) {
      (0, sw.reportClientError)(ww, dw, xw, !1, sw.MAX_ERRORS_PER_VISIT, {
        context: Kw
      })
    }

    function Ow(ww, dw, xw, Kw) {
      (0, sw.reportClientError)(ww, dw, xw, !1, 1 / 0, {
        context: Kw
      })
    }

    function Ww(ww, dw, xw, Kw) {
      (0, sw.reportClientError)(ww, dw, xw, !1, ow, {
        context: Kw
      })
    }
  },
  42072: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      WasmTextureWorker: () => Ew
    });
    var sw = xw(460),
      Kw = xw(6746),
      ow = xw(42081),
      vw = xw.n(ow);

    function Ow() {
      return vw()('(()=>{var ww={d:(dw,xw)=>{for(var sw in xw)ww.o(xw,sw)&&!ww.o(dw,sw)&&Object.defineProperty(dw,sw,{enumerable:!0,get:xw[sw]})},o:(ww,dw)=>Object.prototype.hasOwnProperty.call(ww,dw),r:ww=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(ww,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(ww,"__esModule",{value:!0})}},dw={};ww.r(dw),ww.d(dw,{sw:()=>xw,md:()=>sw,default:()=>iw,initSync:()=>Uw,td:()=>Kw});class xw{__destroy_into_raw(){const ww=this.__wbg_ptr;return this.__wbg_ptr=0,vw.unregister(this),ww}free(){const ww=this.__destroy_into_raw();Jw.DIk0(ww,0)}sx(ww){const dw=function(ww,dw){const xw=dw(1*ww.length,1)>>>0;return Dw().set(ww,xw/1),pw=ww.length,xw}(ww,Jw.AqPT),xw=pw;return Jw.iWSs(this.__wbg_ptr,dw,xw)>>>0}tx(){const ww=Jw.Bmh4(this.__wbg_ptr);var dw=Ow(ww[0],ww[1]).slice();return Jw.iehJ(ww[0],4*ww[1],4),dw}ns(){let ww,dw;try{const xw=Jw.p8VG(this.__wbg_ptr);return ww=xw[0],dw=xw[1],Cw(xw[0],xw[1])}finally{Jw.iehJ(ww,dw,1)}}fs(){return Jw.dZcu(this.__wbg_ptr)>>>0}As(){return Jw.GwYi(this.__wbg_ptr)>>>0}us(){let ww,dw;try{const xw=Jw.OQa2(this.__wbg_ptr);return ww=xw[0],dw=xw[1],Cw(xw[0],xw[1])}finally{Jw.iehJ(ww,dw,1)}}do(){const ww=Jw.yXzz(this.__wbg_ptr);var dw=Ow(ww[0],ww[1]).slice();return Jw.iehJ(ww[0],4*ww[1],4),dw}So(){const ww=Jw.XIkK(this.__wbg_ptr);var dw,xw,sw=(dw=ww[0],xw=ww[1],dw>>>=0,Sw().subarray(dw/8,dw/8+xw)).slice();return Jw.iehJ(ww[0],8*ww[1],8),sw}Do(){return Jw.khQG(this.__wbg_ptr)>>>0}IS(ww){const dw=Jw.cpDI(this.__wbg_ptr,ww);if(dw[1])throw Vw(dw[0])}PS(){Jw.RmfH(this.__wbg_ptr)}TS(){Jw.P246(this.__wbg_ptr)}Lo(){const ww=Jw.nAwm(this.__wbg_ptr);if(ww[1])throw Vw(ww[0])}AS(){return Jw.CYMF(this.__wbg_ptr)>>>0}ES(){const ww=Jw.XoeN(this.__wbg_ptr);if(ww[1])throw Vw(ww[0])}EC(ww,dw){const xw=Jw.Lye6(this.__wbg_ptr,ww,dw);if(xw[1])throw Vw(xw[0])}AC(ww){let dw,xw;try{const ow=Jw.VZGW(this.__wbg_ptr,ww);var sw=ow[0],Kw=ow[1];if(ow[3])throw sw=0,Kw=0,Vw(ow[2]);return dw=sw,xw=Kw,Cw(sw,Kw)}finally{Jw.iehJ(dw,xw,1)}}GC(ww){return Jw.DqAd(this.__wbg_ptr,ww)>>>0}LC(ww){return Jw.UkOr(this.__wbg_ptr,ww)>>>0}To(){const ww=Jw.AGb8(this.__wbg_ptr);var dw=Ow(ww[0],ww[1]).slice();return Jw.iehJ(ww[0],4*ww[1],4),dw}MH(){return 0!==Jw.JhVU(this.__wbg_ptr)}constructor(ww,dw,xw,sw,Kw,ow){const Ow=nw(ww,Jw.AqPT,Jw.dDgt),Ww=pw,Cw=Mw(dw,Jw.AqPT),Hw=pw,bw=function(ww,dw){const xw=dw(8*ww.length,8)>>>0;return Sw().set(ww,xw/8),pw=ww.length,xw}(xw,Jw.AqPT),mw=pw,Dw=Mw(sw,Jw.AqPT),Yw=pw,tw=Mw(Kw,Jw.AqPT),Iw=pw,Nw=Jw.vIpP(Ow,Ww,Cw,Hw,bw,mw,Dw,Yw,tw,Iw,ow);if(Nw[2])throw Vw(Nw[1]);return this.__wbg_ptr=Nw[0],vw.register(this,this.__wbg_ptr,this),this}LH(){let ww,dw;try{const xw=Jw.JZ2U(this.__wbg_ptr);return ww=xw[0],dw=xw[1],Cw(xw[0],xw[1])}finally{Jw.iehJ(ww,dw,1)}}Qb(ww,dw){const xw=nw(ww,Jw.AqPT,Jw.dDgt),sw=pw,Kw=Mw(dw,Jw.AqPT),ow=pw,vw=Jw.i2Tn(this.__wbg_ptr,xw,sw,Kw,ow);if(vw[1])throw Vw(vw[0])}Rb(){return Jw.KrUG(this.__wbg_ptr)>>>0}zb(){return Jw.FELH(this.__wbg_ptr)>>>0}US(){return Jw.leVE(this.__wbg_ptr)>>>0}io(){return Jw.Eh4X(this.__wbg_ptr)>>>0}warnings(){let ww,dw;try{const xw=Jw.iVSR(this.__wbg_ptr);return ww=xw[0],dw=xw[1],Cw(xw[0],xw[1])}finally{Jw.iehJ(ww,dw,1)}}}function sw(ww,dw){const xw=nw(ww,Jw.AqPT,Jw.dDgt),sw=pw,Kw=Jw.iP6h(xw,sw,dw);if(Kw[1])throw Vw(Kw[0])}function Kw(){Jw.dA0o()}function ow(){return{__proto__:null,xcv3:{__proto__:null,dZP1:function(ww,dw){return function(ww){tw===Yw.length&&Yw.push(Yw.length+1);const dw=tw;return tw=Yw[dw],Yw[dw]=ww,dw}(Error(Cw(ww,dw)))},qMDP:function(ww,dw){throw new Error(Cw(ww,dw))},NKy3:function(ww,dw){console.error(Cw(ww,dw))}}}}Symbol.dispose&&(xw.prototype[Symbol.dispose]=xw.prototype.free);const vw="undefined"===typeof FinalizationRegistry?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((ww=>Jw.DIk0(ww,1)));function Ow(ww,dw){return ww>>>=0,bw().subarray(ww/4,ww/4+dw)}let Ww=null;function Sw(){return null!==Ww&&0!==Ww.byteLength||(Ww=new Float64Array(Jw.memory.buffer)),Ww}function Cw(ww,dw){return function(ww,dw){Pw+=dw,Pw>=Nw&&(Iw=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0}),Iw.decode(),Pw=dw);return Iw.decode(Dw().subarray(ww,ww+dw))}(ww>>>0,dw)}let Hw=null;function bw(){return null!==Hw&&0!==Hw.byteLength||(Hw=new Uint32Array(Jw.memory.buffer)),Hw}let mw=null;function Dw(){return null!==mw&&0!==mw.byteLength||(mw=new Uint8Array(Jw.memory.buffer)),mw}let Yw=new Array(1024).fill(void 0);Yw.push(void 0,null,!0,!1);let tw=Yw.length;function Mw(ww,dw){const xw=dw(4*ww.length,4)>>>0;return bw().set(ww,xw/4),pw=ww.length,xw}function nw(ww,dw,xw){if(void 0===xw){const xw=yw.encode(ww),sw=dw(xw.length,1)>>>0;return Dw().subarray(sw,sw+xw.length).set(xw),pw=xw.length,sw}let sw=ww.length,Kw=dw(sw,1)>>>0;const ow=Dw();let vw=0;for(;vw<sw;vw++){const dw=ww.charCodeAt(vw);if(dw>127)break;ow[Kw+vw]=dw}if(vw!==sw){0!==vw&&(ww=ww.slice(vw)),Kw=xw(Kw,sw,sw=vw+3*ww.length,1)>>>0;const dw=Dw().subarray(Kw+vw,Kw+sw);vw+=yw.encodeInto(ww,dw).written,Kw=xw(Kw,sw,vw,1)>>>0}return pw=vw,Kw}function Vw(ww){const dw=function(ww){return Yw[ww]}(ww);return function(ww){ww<1028||(Yw[ww]=tw,tw=ww)}(ww),dw}let Iw=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0});Iw.decode();const Nw=2146435072;let Pw=0;const yw=new TextEncoder;"encodeInto"in yw||(yw.encodeInto=function(ww,dw){const xw=yw.encode(ww);return dw.set(xw),{read:ww.length,written:xw.length}});let Ew,fw,Jw,pw=0;function Tw(ww,dw){return fw=ww,Jw=ww.exports,Ew=dw,Ww=null,Hw=null,mw=null,Jw.ecCB(),Jw}function Uw(ww){if(void 0!==Jw)return Jw;void 0!==ww&&(Object.getPrototypeOf(ww)===Object.prototype?({module:ww}=ww):console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));const dw=ow();ww instanceof WebAssembly.Module||(ww=new WebAssembly.Module(ww));return Tw(new WebAssembly.Instance(ww,dw),ww)}async function iw(ww){if(void 0!==Jw)return Jw;void 0!==ww&&(Object.getPrototypeOf(ww)===Object.prototype?({module_or_path:ww}=ww):console.warn("using deprecated parameters for the initialization function; pass a single object instead"));const dw=ow();("string"===typeof ww||"function"===typeof Request&&ww instanceof Request||"function"===typeof URL&&ww instanceof URL)&&(ww=fetch(ww));const{instance:xw,module:sw}=await async function(ww,dw){if("function"===typeof Response&&ww instanceof Response){if(!ww.ok)throw new Error(`failed to fetch Wasm: ${ww.status} ${ww.statusText} fetching \'${ww.url}\'`);if("function"===typeof WebAssembly.instantiateStreaming)try{return await WebAssembly.instantiateStreaming(ww,dw)}catch(xw){if(!function(ww){switch(ww){case"basic":case"cors":case"default":return!0}return!1}(ww.type)||"application/wasm"===ww.headers.get("Content-Type"))throw xw;console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\\n",xw)}const sw=await ww.arrayBuffer();return await WebAssembly.instantiate(sw,dw)}{const xw=await WebAssembly.instantiate(ww,dw);return xw instanceof WebAssembly.Instance?{instance:xw,module:ww}:xw}}(await ww,dw);return Tw(xw,sw)}let aw=null,Aw=null;function jw(ww){if(null!==Aw)throw Aw;if(null===aw)try{const{memory:xw}=Uw({module:ww});aw={wasm:dw,memory:xw}}catch(xw){throw Aw=function(ww,dw){return new Error(`${ww}: ${dw instanceof Error?`${dw.name}: ${dw.message}`:String(dw)}`,{cause:dw})}("instantiate",xw),Aw}return aw}function hw(ww){return ww instanceof Error?ww.message:String(ww)}const qw=0,uw=1,rw=2,lw=3,kw=4;Error;function Qw(ww){return`the texture module didn\'t load (${hw(ww)})`}function Rw(ww){return""===ww?[]:ww.split("\\0")}const zw=self;let ew=null,Gw=null,Fw=qw,Zw=0;function Xw(ww){const dw=performance.now();var xw,sw;(ww!==Fw||dw-Zw>=1e3)&&(Fw=ww,Zw=dw,zw.postMessage({type:"progress",stage:ww,wasmBytes:null!==(xw=null===(sw=Gw)||void 0===sw?void 0:sw.buffer.byteLength)&&void 0!==xw?xw:0}))}const{FileReaderSync:Bw}=self;function Lw(ww){return(new Bw).readAsDataURL(new Blob([ww],{type:"image/png"}))}function gw(ww,dw){zw.postMessage({type:"sheet",sheet:ww,pixels:dw},[dw.buffer])}function wd(ww){let dw;Xw(uw);try{dw=jw(ww.module)}catch(vw){return void zw.postMessage({type:"failed",reason:Qw(vw),moduleLoad:!0})}Gw=dw.memory,Xw(rw);const{assets:xw,layerCap:sw,warnings:Kw,generator:ow}=function(ww,dw,xw,sw,Kw,ow,vw){var Ow;const{wasm:Ww,memory:Sw}=ww,{strings:Cw,blocks:Hw,numbers:bw,index:mw,armour:Dw}=dw,Yw=new Ww.sw(Cw,Hw,bw,mw,Dw,xw),tw=sw.sources.map((ww=>(null===ow||void 0===ow||ow(rw),Yw.sx(ww)))),Mw=new Uint32Array(2*sw.sourceOfName.length);for(const[pw,Tw]of sw.sourceOfName.entries())Mw[2*pw]=pw,Mw[2*pw+1]=tw[Tw];Yw.Qb(sw.names,Mw),null===ow||void 0===ow||ow(lw),Yw.EC(Kw,null!==(Ow=null===vw||void 0===vw?void 0:vw.layers)&&void 0!==Ow?Ow:0),null===ow||void 0===ow||ow(kw);const nw={};for(const[pw,Tw]of Rw(Yw.LH()).entries())null===ow||void 0===ow||ow(kw),nw[Tw]=Yw.AC(pw);const Vw={},Iw=Yw.tx(),Nw=new Map;for(const[pw,Tw]of Rw(Yw.ns()).entries()){const ww=Iw[pw];Nw.has(ww)||(null===ow||void 0===ow||ow(kw),Nw.set(ww,Yw.AC(ww))),Vw[Tw]=Nw.get(ww)}Yw.PS();const Pw=Array.from(Yw.To()),yw=[],Ew=[],fw=(ww,dw)=>new Uint8ClampedArray(Sw.buffer,ww,dw).slice();if(vw){for(let ww=0;ww<Pw.length;ww++)null===ow||void 0===ow||ow(kw),Yw.IS(ww),Yw.Lo(),yw.push(vw.dataUrl(new Uint8Array(Sw.buffer,Yw.US(),Yw.zb()))),vw.onSheet(ww,fw(Yw.io(),Yw.Rb()));Yw.TS()}const Jw=Yw.AS();for(let pw=Jw;pw<Jw+Yw.As();pw++)null===ow||void 0===ow||ow(kw),yw.push(Yw.AC(pw)),Ew.push(fw(Yw.LC(pw),Yw.GC(pw)));return{assets:{rotatedBlockTextures:nw,animatedBlockTextures:Vw,blockAtlasArr:yw,blockAtlasPixels:Ew,armourAtlas:Yw.AC(Yw.fs()),imagesPerAtlas:Pw,blockAtlasWidth:Yw.Do()},layerCap:Yw.MH()?Kw:0,warnings:Yw.warnings(),generator:Yw}}(dw,ww.inputs,ww.isDefaultPack,{sources:ww.sources,names:ww.names,sourceOfName:ww.sourceOfName},ww.maxLayerWidth,Xw,ww.sheetLayers>0?{layers:ww.sheetLayers,onSheet:gw,dataUrl:Lw}:void 0);ew=ow,zw.postMessage({type:"required",assets:xw,layerCap:sw,warnings:Kw},xw.blockAtlasPixels.map((ww=>ww.buffer)))}self.onmessageerror=()=>{zw.postMessage({type:"failed",reason:"the request couldn\'t be deserialised"})},self.onmessage=ww=>{let{data:dw}=ww;try{"required"===dw.type?wd(dw):function(){if(!ew)throw new Error("No required assets to follow");const{colours:ww,warnings:dw}=function(ww){return ww.ES(),{colours:{blocks:ww.us(),counts:ww.do(),values:ww.So()},warnings:ww.warnings()}}(ew);zw.postMessage({type:"optional",...ww,warnings:dw},[ww.counts.buffer,ww.values.buffer])}()}catch(xw){const ww=hw(xw),dw=xw instanceof WebAssembly.RuntimeError?`wasm trapped (${ww})`:ww;zw.postMessage({type:"failed",reason:dw,stack:xw instanceof Error?xw.stack:void 0})}}})();', "Worker", void 0, xw.p + "generation.worker.b85baa8f.worker.js")
    }
    var Ww = xw(4181),
      Sw = xw(42100),
      Cw = xw(10990);
    let Hw = null;

    function bw() {
      return Hw ??= (async () => (0, Sw.e)((() => (0, Ww.B)(new URL(new URL(new xw.U(xw(42103)).href, globalThis.location?.href).href), (0, Cw.b)("bloxd_wasm_textures", "optional")))))().catch((ww => {
        throw function(ww, dw) {
          return new Error(`${ww}: ${dw instanceof Error?`${dw.name}: ${dw.message}`:String(dw)}`, {
            cause: dw
          })
        }((0, Ww.F)(ww), ww)
      })), Hw
    }
    var mw = xw(4179),
      Dw = (xw(42086), xw(6811), xw(6805));
    xw(2606), xw(42094), xw(42097);
    xw(1049);

    function Yw() {
      return "undefined" === typeof WebAssembly
    }
    var tw = xw(6820),
      Mw = xw(6818),
      nw = xw(6781);

    function Vw(ww) {
      return "" === ww ? [] : ww.split("\0")
    }

    function Iw(ww) {
      if ("" !== ww)
        for (const dw of ww.split("\n")) console.error(dw)
    }

    function Nw(ww, dw) {
      return async function(ww, dw) {
        const xw = Object.keys(ww),
          sw = [],
          Kw = new Map,
          ow = new Uint32Array(xw.length);
        for (const [vw, Ow] of xw.entries()) {
          const {
            url: dw
          } = ww[Ow];
          Kw.has(dw) || (Kw.set(dw, sw.length), sw.push(dw)), ow[vw] = Kw.get(dw)
        }
        return {
          sources: await dw(sw),
          names: xw.join("\0"),
          sourceOfName: ow
        }
      }(ww, (async ww => {
        const xw = await async function(ww, dw) {
          const xw = new AbortController,
            sw = () => {
              xw.abort()
            };
          dw.addEventListener("abort", sw);
          try {
            const dw = await Promise.all(ww.map((async ww => {
              try {
                const dw = await fetch(ww, {
                  signal: xw.signal
                });
                if (!dw.ok) throw new Error(`HTTP ${dw.status}`);
                return [ww, await dw.blob()]
              } catch (dw) {
                throw xw.abort(), new tw.m(tw.i.Fetch, `fetching ${ww} failed: ${(0,Mw.e)(dw)}`)
              }
            })));
            return new Map(dw)
          } finally {
            dw.removeEventListener("abort", sw)
          }
        }(ww.filter((ww => !ww.startsWith("data:"))), dw);
        return Promise.all(ww.map((ww => {
          var dw;
          return (0, nw.g)(null !== (dw = xw.get(ww)) && void 0 !== dw ? dw : ww)
        })))
      }))
    }

    function Pw(ww, dw) {
      const xw = tw.m.from(ww, dw ? tw.i.Optional : tw.i.Error);
      return xw.code !== tw.i.Fetch && xw.code !== tw.i.Error && (0, Dw.f)(xw.message), xw
    }

    function yw(ww) {
      return ww.message ? new Error(`the texture worker failed: ${ww.message}`) : new tw.m(tw.i.Load, "the texture worker failed to start")
    }
    class Ew {
      constructor(ww) {
        this.worker = ww, this.failure = void 0, this.abandonStep = null, ww.addEventListener("error", (ww => {
          ww.preventDefault(), this.failure ??= yw(ww)
        }))
      }
      static async generateRequired(ww, dw, xw, ow) {
        let vw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : tw.c,
          Ww = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        const Sw = function() {
          if (Yw()) return "this browser has no WebAssembly";
          const ww = (0, mw.l)();
          return "compile" === ww || "instantiate" === ww ? `the core wasm didn't load here (${(0,mw.e)()})` : null
        }();
        if (null !== Sw) throw Pw(new tw.m(tw.i.Load, Sw), !1);
        let Cw;
        const Hw = new AbortController;
        try {
          Cw = new Ew(function() {
            try {
              return new Ow
            } catch (ww) {
              throw new tw.m(tw.i.Load, `the texture worker failed to start: ${(0,Mw.e)(ww)}`)
            }
          }());
          const Sw = bw().catch((ww => {
              throw new tw.m(tw.i.Load, function(ww) {
                return `the texture module didn't load (${(0,Mw.e)(ww)})`
              }(ww))
            })),
            mw = (async () => {
              const ow = function(ww, dw, xw) {
                const sw = [],
                  Kw = new Map,
                  ow = ww => {
                    let dw = Kw.get(ww);
                    return void 0 === dw && (dw = sw.length, sw.push(ww), Kw.set(ww, dw)), dw
                  },
                  vw = [],
                  Ow = [],
                  Ww = new Map,
                  Sw = (ww, dw) => {
                    const xw = "object" === typeof ww && null !== ww && "animTextures" in ww ? ww.animTextures : void 0;
                    if (!Array.isArray(xw) || !xw.every((ww => "string" === typeof ww))) throw new Error(`Block ${dw} has textureInfo the encoding doesn't cover`);
                    vw.push(xw.length, ...xw.map(ow))
                  };
                let Cw = 0;
                for (const mw in ww) {
                  const dw = ww[mw];
                  vw.push(ow(mw));
                  const xw = (dw.transTex ? 1 : 0) | (dw.eb ? 2 : 0) | (dw.particlesIgnoreBlack ? 4 : 0),
                    sw = "string" === typeof dw.itemTexture ? ow(dw.itemTexture) : 4294967295,
                    Kw = `${xw},${sw}`,
                    Hw = dw.textureInfo,
                    bw = Ww.get(Hw);
                  if ((null === bw || void 0 === bw ? void 0 : bw.fields) !== Kw)
                    if (Ww.set(Hw, {
                        entry: Cw++,
                        fields: Kw
                      }), vw.push(1, xw, sw), "string" === typeof Hw) vw.push(1, ow(Hw));
                    else if (Array.isArray(Hw)) {
                    vw.push(3, Hw.length);
                    for (const ww of Hw) "string" === typeof ww ? vw.push(0, ow(ww)) : "number" === typeof ww ? (vw.push(2, Ow.length), Ow.push(ww)) : (vw.push(1), Sw(ww, mw))
                  } else Hw ? (vw.push(2), Sw(Hw, mw)) : vw.push(0);
                  else vw.push(0, bw.entry), Cw++
                }
                const Hw = [];
                for (const mw in dw) Hw.push(ow(mw), dw[mw]);
                const bw = new Uint32Array(xw.map(ow));
                return {
                  strings: sw.join("\0"),
                  blocks: new Uint32Array(vw),
                  numbers: new Float64Array(Ow),
                  index: new Uint32Array(Hw),
                  armour: bw
                }
              }(ww, dw, sw.g.map(Kw.d));
              return {
                inputs: ow,
                sources: await Nw(xw, Hw.signal)
              }
            })(),
            [Dw, {
              inputs: Yw,
              sources: nw
            }] = await Promise.all([Sw, mw]),
            Vw = [Yw.blocks.buffer, Yw.numbers.buffer, Yw.index.buffer, Yw.armour.buffer, nw.sourceOfName.buffer];
          for (const ww of nw.sources) Vw.push(ww.buffer);
          const Pw = [],
            {
              assets: yw,
              layerCap: fw,
              warnings: Jw
            } = await Cw.request({
              type: "required",
              module: Dw,
              inputs: Yw,
              isDefaultPack: ow,
              maxLayerWidth: vw,
              sheetLayers: Ww,
              ...nw
            }, Vw, ((ww, dw) => {
              Pw[ww] = dw
            }));
          return Ww > 0 && (yw.blockAtlasPixels = function(ww, dw) {
            const xw = [];
            for (let sw = 0; sw < dw; sw++) {
              const Kw = ww[sw];
              if (void 0 === Kw) throw new Error(`the texture worker's sheet ${sw} of ${dw} didn't arrive`);
              xw.push(Kw)
            }
            return xw
          }(Pw, yw.imagesPerAtlas.length)), Iw(Jw), {
            assets: yw,
            layerCap: fw,
            worker: Cw
          }
        } catch (nw) {
          var Dw;
          throw Hw.abort(), null === (Dw = Cw) || void 0 === Dw || Dw.terminate(), Pw(nw, !1)
        }
      }
      async generateOptional() {
        let ww;
        try {
          ww = await this.request({
            type: "optional"
          }, [])
        } catch (dw) {
          throw Pw(dw, !0)
        } finally {
          this.terminate()
        }
        return Iw(ww.warnings),
          function(ww) {
            let {
              blocks: dw,
              counts: xw,
              values: sw
            } = ww;
            const Kw = {};
            let ow = 0;
            for (const [vw, Ow] of Vw(dw).entries()) {
              const ww = [];
              for (let dw = 0; dw < xw[vw]; dw++, ow += 3) ww.push([sw[ow], sw[ow + 1], sw[ow + 2]]);
              Kw[Ow] = ww
            }
            return Kw
          }(ww)
      }
      terminate() {
        var ww;
        this.worker.terminate(), null === (ww = this.abandonStep) || void 0 === ww || ww.call(this)
      }
      request(ww, dw, xw) {
        return new Promise(((sw, Kw) => {
          if (void 0 !== this.failure) return void Kw(this.failure);
          let ow = tw.p.None,
            vw = 0,
            Ow = null;
          const Ww = () => {
            var ww;
            null === (ww = Ow) || void 0 === ww || ww.stop(), this.abandonStep = null, this.worker.onmessage = null, this.worker.onerror = null, this.worker.onmessageerror = null
          };
          this.abandonStep = () => {
            Ww(), Kw(new Error("the texture worker was terminated"))
          }, this.worker.onmessage = dw => {
            let {
              data: Sw
            } = dw;
            var Cw;
            if ("progress" === Sw.type) return ow = Sw.stage, vw = Sw.wasmBytes, void(null === (Cw = Ow) || void 0 === Cw || Cw.restart(ow === tw.p.Generating ? tw.e : tw.f));
            "sheet" === Sw.type && xw ? xw(Sw.sheet, Sw.pixels) : (Ww(), "failed" === Sw.type ? Kw(Sw.moduleLoad ? new tw.m(tw.i.Load, Sw.reason) : function(ww, dw) {
              let {
                reason: xw,
                stack: sw
              } = ww;
              const Kw = new Error(fw(xw, dw));
              void 0 !== sw && (Kw.stack = sw);
              return Kw
            }(Sw, vw)) : Sw.type !== ww.type ? Kw(new Error(`the texture worker answered ${Sw.type} to ${ww.type}`)) : sw(Sw))
          }, this.worker.onerror = ww => {
            Ww(), Kw(yw(ww))
          }, this.worker.onmessageerror = () => {
            Ww(), Kw(new Error("the texture worker's answer couldn't be read"))
          };
          try {
            this.worker.postMessage(ww, dw), Ow = (0, tw.q)((() => {
              Ww();
              const dw = new tw.m("required" === ww.type ? `${tw.i.Stalled}${ow}` : tw.i.Optional, fw("the texture worker stopped responding", vw));
              Kw(dw)
            }))
          } catch (Sw) {
            Ww(), Kw(Sw)
          }
        }))
      }
    }

    function fw(ww, dw) {
      return dw > 0 ? `${ww}, its module's memory ${Math.round(dw/2**20)} MiB` : ww
    }
  },
  42094: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => sw,
      e: () => Kw,
      g: () => ow
    });
    const sw = 1024,
      Kw = 1024 * sw;

    function ow(ww) {
      return (ww / Kw).toFixed(1)
    }
  },
  42097: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Ow,
      h: () => ow,
      l: () => Sw
    });
    var sw = xw(7);
    const Kw = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function ow(ww) {
      if (ww instanceof WebAssembly.RuntimeError) return !0;
      const dw = ww instanceof Error ? ww.stack : void 0;
      return "string" === typeof dw && Kw.test(dw)
    }
    const vw = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function Ow(ww) {
      var dw;
      let xw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(ww instanceof Error) || !vw.test(ww.message)) return {};
      if (!("detached" in xw)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, sw.Q)(null === (dw = (0, sw.M)(xw, "detached")) || void 0 === dw ? void 0 : dw.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const Ww = 500;

    function Sw(ww) {
      let dw = "[object Object]";
      try {
        dw = String(ww)
      } catch {}
      if ("[object Object]" !== dw) return dw;
      try {
        var xw, sw;
        return null !== (xw = null === (sw = JSON.stringify(ww)) || void 0 === sw ? void 0 : sw.slice(0, Ww)) && void 0 !== xw ? xw : dw
      } catch {
        return dw
      }
    }
  },
  42081: ww => {
    ww.exports = function(ww, dw, xw, sw) {
      var Kw = self || window;
      try {
        try {
          var ow;
          try {
            ow = new Kw.Blob([ww])
          } catch (Sw) {
            (ow = new(Kw.BlobBuilder || Kw.WebKitBlobBuilder || Kw.MozBlobBuilder || Kw.MSBlobBuilder)).append(ww), ow = ow.getBlob()
          }
          var vw = Kw.URL || Kw.webkitURL,
            Ow = vw.createObjectURL(ow),
            Ww = new Kw[dw](Ow, xw);
          return vw.revokeObjectURL(Ow), Ww
        } catch (Sw) {
          return new Kw[dw]("data:application/javascript,".concat(encodeURIComponent(ww)), xw)
        }
      } catch (Sw) {
        if (!sw) throw Error("Inline worker is not supported");
        return new Kw[dw](sw, xw)
      }
    }
  },
  42103: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/bloxd_wasm_textures_bg.c1ec42bb2380d21c5824.wasm"
  },
  42100: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Ww,
      i: () => Sw,
      l: () => Cw,
      o: () => ow
    });
    var sw = xw(4193);
    let Kw = null;

    function ow() {
      if (null === Kw) {
        const ww = (0, sw.h)((ww => {
          ww()
        }));
        Kw = {
          core: ww,
          optional: ww
        }
      }
    }

    function vw(ww) {
      return (0, sw.h)((dw => {
        const xw = () => {
          dw()
        };
        (0, sw.q)(ww, xw, xw)
      }))
    }

    function Ow(ww, dw) {
      return (0, sw.h)(((xw, Kw) => {
        const ow = () => {
          let ww;
          try {
            ww = dw()
          } catch (ow) {
            return void Kw(ow)
          }(0, sw.q)(ww, xw, Kw)
        };
        (0, sw.q)(ww, ow, ow)
      }))
    }

    function Ww(ww) {
      if (null === Kw) return ww();
      const dw = Ow(Kw.core, ww);
      return Kw.core = vw(dw), dw
    }

    function Sw(ww) {
      if (null === Kw) return ww();
      const dw = Kw.optional,
        xw = Ow((0, sw.h)((ww => {
          const xw = () => {
              ww()
            },
            ow = () => {
              (0, sw.q)((0, sw.h)((ww => {
                const dw = () => {
                  const xw = Kw?.core;
                  if (void 0 === xw) return void ww();
                  const ow = () => {
                    Kw?.core === xw ? ww() : dw()
                  };
                  (0, sw.q)(xw, ow, ow)
                };
                dw()
              })), xw, xw)
            };
          (0, sw.q)(dw, ow, ow)
        })), ww);
      return Kw.optional = vw(xw), xw
    }

    function Cw() {
      return null !== Kw
    }
  },
  10990: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => vw
    });
    var sw = xw(4181);
    const Kw = {
      bloxd_wasm: () => "e3a89bc6e16df388499889a90069dc484d1c28722ef4f50e5654496322ecb535",
      bloxd_wasm_client: () => "ef91c4d3fbc573ef43a286a1653f6f6788250e2cc87dc24b9c42eefa91cad880",
      bloxd_wasm_workers: () => "0eddc6b1b4bcded0372b5756a5e704d5c22ed322e121ae7a9b1fab2536d8cfaf",
      bloxd_wasm_models: () => "429855f630664589f47966d19bef63f9a3bae0c50d22494cc50a270a3e5074d1",
      bloxd_wasm_webgpu: () => "e8bb6a8efe7a4a5a6d15f73e4012fe2d2965c3956440a18c6cc4bfced0303a9d",
      bloxd_wasm_webgl: () => "fc9d8b4c39337b6f3d66fa7cdab40e1362bfb48fbcd9d6ca6486d25f6a475f6a",
      bloxd_wasm_webgl1: () => "c9f418f4a2a04ea1109140dc389120d812144bcb3d757065c978d4a28006bedf",
      bloxd_wasm_replay: () => "153c6f3bb0455507701dab703abdc57d2b6f319fc0b5d19aa6c142c424fc2a90",
      bloxd_wasm_recorder: () => "c598d255aae0e6a438d3017ef7dab0ea25340249628c24d4cfd53096af4eacf3",
      bloxd_wasm_anim: () => "cc2e1832287c3b7256daf03442f99a8c73d5006ccd7f12449240474047b1b178",
      bloxd_wasm_textures: () => "424a8dce4eea5c72ce561490df585d0f094eb45a8011d18d3519586a3e05fe9e",
      bloxd_wasm_shader_pack: () => "2f976eae6b7185ecd186b7c3ad9cf8072a1a39c97cdab625007a2cbb29282d4f"
    };
    var ow = xw(8244);

    function vw(ww, dw) {
      const xw = Object.prototype.hasOwnProperty.call(Kw, ww) ? Kw[ww]() : void 0;
      if (void 0 !== xw) return {
        sha256: xw,
        onMismatch: () => {
          (0, ow.g)(ww, dw)
        },
        onReloaded: () => {
          (0, ow.g)(ww, "reload")
        }
      };
      throw new sw.j(`${ww} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);