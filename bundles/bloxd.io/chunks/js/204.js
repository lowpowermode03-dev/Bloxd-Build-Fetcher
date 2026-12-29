export const id = 204;
export const ids = [204, 304];
export const modules = {
  41994: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      CAPPED_COUNTS_VISIT_CAP: () => kh,
      reportCappedWasmFailure: () => Zh,
      reportUncappedWasmFailure: () => vh,
      reportWasmCrash: () => Vh,
      reportWasmFailure: () => Oh
    });
    var xh = Bh(2419);

    function Vh(hh) {
      (0, xh.reportClientError)("wasm_load", hh.message, hh.code)
    }
    const kh = xh.MAX_ERRORS_PER_VISIT - 4;

    function Oh(hh, bh, Bh, Vh) {
      (0, xh.reportClientError)(hh, bh, Bh, !1, xh.MAX_ERRORS_PER_VISIT, {
        context: Vh
      })
    }

    function vh(hh, bh, Bh, Vh) {
      (0, xh.reportClientError)(hh, bh, Bh, !1, 1 / 0, {
        context: Vh
      })
    }

    function Zh(hh, bh, Bh, Vh) {
      (0, xh.reportClientError)(hh, bh, Bh, !1, kh, {
        context: Vh
      })
    }
  },
  41988: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      WasmTextureWorker: () => Yh
    });
    var xh = Bh(402),
      Vh = Bh(6689),
      kh = Bh(41990),
      Oh = Bh.n(kh);

    function vh() {
      return Oh()('(()=>{var hh={d:(bh,Bh)=>{for(var xh in Bh)hh.o(Bh,xh)&&!hh.o(bh,xh)&&Object.defineProperty(bh,xh,{enumerable:!0,get:Bh[xh]})},o:(hh,bh)=>Object.prototype.hasOwnProperty.call(hh,bh),r:hh=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(hh,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(hh,"__esModule",{value:!0})}},bh={};hh.r(bh),hh.d(bh,{oh:()=>Bh,th:()=>xh,default:()=>Jh,initSync:()=>Ih,MB:()=>Vh});class Bh{__destroy_into_raw(){const hh=this.__wbg_ptr;return this.__wbg_ptr=0,Oh.unregister(this),hh}free(){const hh=this.__destroy_into_raw();Lh.xqze(hh,0)}tx(hh){const bh=function(hh,bh){const Bh=bh(1*hh.length,1)>>>0;return Hh().set(hh,Bh/1),ph=hh.length,Bh}(hh,Lh.VPKj),Bh=ph;return Lh.LhTG(this.__wbg_ptr,bh,Bh)>>>0}sx(){const hh=Lh.ubxx(this.__wbg_ptr);var bh=vh(hh[0],hh[1]).slice();return Lh.pBtu(hh[0],4*hh[1],4),bh}UV(){let hh,bh;try{const Bh=Lh.oWAx(this.__wbg_ptr);return hh=Bh[0],bh=Bh[1],nh(Bh[0],Bh[1])}finally{Lh.pBtu(hh,bh,1)}}NO(){return Lh.zoZk(this.__wbg_ptr)>>>0}OR(){return Lh.KVkb(this.__wbg_ptr)>>>0}TR(){let hh,bh;try{const Bh=Lh.wh9K(this.__wbg_ptr);return hh=Bh[0],bh=Bh[1],nh(Bh[0],Bh[1])}finally{Lh.pBtu(hh,bh,1)}}SR(){const hh=Lh.bnNn(this.__wbg_ptr);var bh=vh(hh[0],hh[1]).slice();return Lh.pBtu(hh[0],4*hh[1],4),bh}On(){const hh=Lh.Pasr(this.__wbg_ptr);var bh,Bh,xh=(bh=hh[0],Bh=hh[1],bh>>>=0,Rh().subarray(bh/8,bh/8+Bh)).slice();return Lh.pBtu(hh[0],8*hh[1],8),xh}fn(){return Lh.e7dD(this.__wbg_ptr)>>>0}io(hh){const bh=Lh.OhwE(this.__wbg_ptr,hh);if(bh[1])throw mh(bh[0])}Lo(){Lh.zGgd(this.__wbg_ptr)}So(){Lh.xpsZ(this.__wbg_ptr)}To(){const hh=Lh.J7gB(this.__wbg_ptr);if(hh[1])throw mh(hh[0])}JW(){return Lh.wUS4(this.__wbg_ptr)>>>0}do(){const hh=Lh.hOsL(this.__wbg_ptr);if(hh[1])throw mh(hh[0])}SW(hh,bh){const Bh=Lh.U10M(this.__wbg_ptr,hh,bh);if(Bh[1])throw mh(Bh[0])}aW(hh){let bh,Bh;try{const kh=Lh.rT6U(this.__wbg_ptr,hh);var xh=kh[0],Vh=kh[1];if(kh[3])throw xh=0,Vh=0,mh(kh[2]);return bh=xh,Bh=Vh,nh(xh,Vh)}finally{Lh.pBtu(bh,Bh,1)}}NW(hh){return Lh.thGA(this.__wbg_ptr,hh)>>>0}gW(hh){return Lh.Yy3I(this.__wbg_ptr,hh)>>>0}In(){const hh=Lh.DFzd(this.__wbg_ptr);var bh=vh(hh[0],hh[1]).slice();return Lh.pBtu(hh[0],4*hh[1],4),bh}FW(){return 0!==Lh.jvsr(this.__wbg_ptr)}constructor(hh,bh,Bh,xh,Vh,kh){const vh=Kh(hh,Lh.VPKj,Lh.tc7a),Zh=ph,nh=Xh(bh,Lh.VPKj),oh=ph,Wh=function(hh,bh){const Bh=bh(8*hh.length,8)>>>0;return Rh().set(hh,Bh/8),ph=hh.length,Bh}(Bh,Lh.VPKj),Th=ph,Hh=Xh(xh,Lh.VPKj),th=ph,fh=Xh(Vh,Lh.VPKj),wh=ph,lh=Lh.oEyc(vh,Zh,nh,oh,Wh,Th,Hh,th,fh,wh,kh);if(lh[2])throw mh(lh[1]);return this.__wbg_ptr=lh[0],Oh.register(this,this.__wbg_ptr,this),this}sW(){let hh,bh;try{const Bh=Lh.RWYe(this.__wbg_ptr);return hh=Bh[0],bh=Bh[1],nh(Bh[0],Bh[1])}finally{Lh.pBtu(hh,bh,1)}}qW(hh,bh){const Bh=Kh(hh,Lh.VPKj,Lh.tc7a),xh=ph,Vh=Xh(bh,Lh.VPKj),kh=ph,Oh=Lh.uCnf(this.__wbg_ptr,Bh,xh,Vh,kh);if(Oh[1])throw mh(Oh[0])}zW(){return Lh.aVP5(this.__wbg_ptr)>>>0}cW(){return Lh.uIHG(this.__wbg_ptr)>>>0}Do(){return Lh.SYmj(this.__wbg_ptr)>>>0}en(){return Lh.TJm3(this.__wbg_ptr)>>>0}warnings(){let hh,bh;try{const Bh=Lh.ateX(this.__wbg_ptr);return hh=Bh[0],bh=Bh[1],nh(Bh[0],Bh[1])}finally{Lh.pBtu(hh,bh,1)}}}function xh(hh,bh){const Bh=Kh(hh,Lh.VPKj,Lh.tc7a),xh=ph,Vh=Lh.zrPr(Bh,xh,bh);if(Vh[1])throw mh(Vh[0])}function Vh(){Lh.hOaz()}function kh(){return{__proto__:null,fKm7:{__proto__:null,NMdS:function(hh,bh){return function(hh){fh===th.length&&th.push(th.length+1);const bh=fh;return fh=th[bh],th[bh]=hh,bh}(Error(nh(hh,bh)))},gOEj:function(hh,bh){throw new Error(nh(hh,bh))},V49D:function(hh,bh){console.error(nh(hh,bh))}}}}Symbol.dispose&&(Bh.prototype[Symbol.dispose]=Bh.prototype.free);const Oh="undefined"===typeof FinalizationRegistry?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((hh=>Lh.xqze(hh,1)));function vh(hh,bh){return hh>>>=0,Wh().subarray(hh/4,hh/4+bh)}let Zh=null;function Rh(){return null!==Zh&&0!==Zh.byteLength||(Zh=new Float64Array(Lh.memory.buffer)),Zh}function nh(hh,bh){return function(hh,bh){Ch+=bh,Ch>=lh&&(wh=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0}),wh.decode(),Ch=bh);return wh.decode(Hh().subarray(hh,hh+bh))}(hh>>>0,bh)}let oh=null;function Wh(){return null!==oh&&0!==oh.byteLength||(oh=new Uint32Array(Lh.memory.buffer)),oh}let Th=null;function Hh(){return null!==Th&&0!==Th.byteLength||(Th=new Uint8Array(Lh.memory.buffer)),Th}let th=new Array(1024).fill(void 0);th.push(void 0,null,!0,!1);let fh=th.length;function Xh(hh,bh){const Bh=bh(4*hh.length,4)>>>0;return Wh().set(hh,Bh/4),ph=hh.length,Bh}function Kh(hh,bh,Bh){if(void 0===Bh){const Bh=ih.encode(hh),xh=bh(Bh.length,1)>>>0;return Hh().subarray(xh,xh+Bh.length).set(Bh),ph=Bh.length,xh}let xh=hh.length,Vh=bh(xh,1)>>>0;const kh=Hh();let Oh=0;for(;Oh<xh;Oh++){const bh=hh.charCodeAt(Oh);if(bh>127)break;kh[Vh+Oh]=bh}if(Oh!==xh){0!==Oh&&(hh=hh.slice(Oh)),Vh=Bh(Vh,xh,xh=Oh+3*hh.length,1)>>>0;const bh=Hh().subarray(Vh+Oh,Vh+xh);Oh+=ih.encodeInto(hh,bh).written,Vh=Bh(Vh,xh,Oh,1)>>>0}return ph=Oh,Vh}function mh(hh){const bh=function(hh){return th[hh]}(hh);return function(hh){hh<1028||(th[hh]=fh,fh=hh)}(hh),bh}let wh=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0});wh.decode();const lh=2146435072;let Ch=0;const ih=new TextEncoder;"encodeInto"in ih||(ih.encodeInto=function(hh,bh){const Bh=ih.encode(hh);return bh.set(Bh),{read:hh.length,written:Bh.length}});let Yh,Qh,Lh,ph=0;function dh(hh,bh){return Qh=hh,Lh=hh.exports,Yh=bh,Zh=null,oh=null,Th=null,Lh.PXZl(),Lh}function Ih(hh){if(void 0!==Lh)return Lh;void 0!==hh&&(Object.getPrototypeOf(hh)===Object.prototype?({module:hh}=hh):console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));const bh=kh();hh instanceof WebAssembly.Module||(hh=new WebAssembly.Module(hh));return dh(new WebAssembly.Instance(hh,bh),hh)}async function Jh(hh){if(void 0!==Lh)return Lh;void 0!==hh&&(Object.getPrototypeOf(hh)===Object.prototype?({module_or_path:hh}=hh):console.warn("using deprecated parameters for the initialization function; pass a single object instead"));const bh=kh();("string"===typeof hh||"function"===typeof Request&&hh instanceof Request||"function"===typeof URL&&hh instanceof URL)&&(hh=fetch(hh));const{instance:Bh,module:xh}=await async function(hh,bh){if("function"===typeof Response&&hh instanceof Response){if(!hh.ok)throw new Error(`failed to fetch Wasm: ${hh.status} ${hh.statusText} fetching \'${hh.url}\'`);if("function"===typeof WebAssembly.instantiateStreaming)try{return await WebAssembly.instantiateStreaming(hh,bh)}catch(Bh){if(!function(hh){switch(hh){case"basic":case"cors":case"default":return!0}return!1}(hh.type)||"application/wasm"===hh.headers.get("Content-Type"))throw Bh;console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\\n",Bh)}const xh=await hh.arrayBuffer();return await WebAssembly.instantiate(xh,bh)}{const Bh=await WebAssembly.instantiate(hh,bh);return Bh instanceof WebAssembly.Instance?{instance:Bh,module:hh}:Bh}}(await hh,bh);return dh(Bh,xh)}let Sh=null,ah=null;function Nh(hh){if(null!==ah)throw ah;if(null===Sh)try{const{memory:Bh}=Ih({module:hh});Sh={wasm:bh,memory:Bh}}catch(Bh){throw ah=function(hh,bh){return new Error(`${hh}: ${bh instanceof Error?`${bh.name}: ${bh.message}`:String(bh)}`,{cause:bh})}("instantiate",Bh),ah}return Sh}function gh(hh){return hh instanceof Error?hh.message:String(hh)}const Fh=0,sh=1,qh=2,zh=3,ch=4;Error;function Dh(hh){return`the texture module didn\'t load (${gh(hh)})`}function jh(hh){return""===hh?[]:hh.split("\\0")}const eh=self;let Gh=null,yh=null,Ph=Fh,rh=0;function Uh(hh){const bh=performance.now();var Bh,xh;(hh!==Ph||bh-rh>=1e3)&&(Ph=hh,rh=bh,eh.postMessage({type:"progress",stage:hh,wasmBytes:null!==(Bh=null===(xh=yh)||void 0===xh?void 0:xh.buffer.byteLength)&&void 0!==Bh?Bh:0}))}const{FileReaderSync:Ah}=self;function Mh(hh){return(new Ah).readAsDataURL(new Blob([hh],{type:"image/png"}))}function Eh(hh,bh){eh.postMessage({type:"sheet",sheet:hh,pixels:bh},[bh.buffer])}function uh(hh){let bh;Uh(sh);try{bh=Nh(hh.module)}catch(Oh){return void eh.postMessage({type:"failed",reason:Dh(Oh),moduleLoad:!0})}yh=bh.memory,Uh(qh);const{assets:Bh,layerCap:xh,warnings:Vh,generator:kh}=function(hh,bh,Bh,xh,Vh,kh,Oh){var vh;const{wasm:Zh,memory:Rh}=hh,{strings:nh,blocks:oh,numbers:Wh,index:Th,armour:Hh}=bh,th=new Zh.oh(nh,oh,Wh,Th,Hh,Bh),fh=xh.sources.map((hh=>(null===kh||void 0===kh||kh(qh),th.tx(hh)))),Xh=new Uint32Array(2*xh.sourceOfName.length);for(const[ph,dh]of xh.sourceOfName.entries())Xh[2*ph]=ph,Xh[2*ph+1]=fh[dh];th.qW(xh.names,Xh),null===kh||void 0===kh||kh(zh),th.SW(Vh,null!==(vh=null===Oh||void 0===Oh?void 0:Oh.layers)&&void 0!==vh?vh:0),null===kh||void 0===kh||kh(ch);const Kh={};for(const[ph,dh]of jh(th.sW()).entries())null===kh||void 0===kh||kh(ch),Kh[dh]=th.aW(ph);const mh={},wh=th.sx(),lh=new Map;for(const[ph,dh]of jh(th.UV()).entries()){const hh=wh[ph];lh.has(hh)||(null===kh||void 0===kh||kh(ch),lh.set(hh,th.aW(hh))),mh[dh]=lh.get(hh)}th.Lo();const Ch=Array.from(th.In()),ih=[],Yh=[],Qh=(hh,bh)=>new Uint8ClampedArray(Rh.buffer,hh,bh).slice();if(Oh){for(let hh=0;hh<Ch.length;hh++)null===kh||void 0===kh||kh(ch),th.io(hh),th.To(),ih.push(Oh.dataUrl(new Uint8Array(Rh.buffer,th.Do(),th.cW()))),Oh.onSheet(hh,Qh(th.en(),th.zW()));th.So()}const Lh=th.JW();for(let ph=Lh;ph<Lh+th.OR();ph++)null===kh||void 0===kh||kh(ch),ih.push(th.aW(ph)),Yh.push(Qh(th.gW(ph),th.NW(ph)));return{assets:{rotatedBlockTextures:Kh,animatedBlockTextures:mh,blockAtlasArr:ih,blockAtlasPixels:Yh,armourAtlas:th.aW(th.NO()),imagesPerAtlas:Ch,blockAtlasWidth:th.fn()},layerCap:th.FW()?Vh:0,warnings:th.warnings(),generator:th}}(bh,hh.inputs,hh.isDefaultPack,{sources:hh.sources,names:hh.names,sourceOfName:hh.sourceOfName},hh.maxLayerWidth,Uh,hh.sheetLayers>0?{layers:hh.sheetLayers,onSheet:Eh,dataUrl:Mh}:void 0);Gh=kh,eh.postMessage({type:"required",assets:Bh,layerCap:xh,warnings:Vh},Bh.blockAtlasPixels.map((hh=>hh.buffer)))}self.onmessageerror=()=>{eh.postMessage({type:"failed",reason:"the request couldn\'t be deserialised"})},self.onmessage=hh=>{let{data:bh}=hh;try{"required"===bh.type?uh(bh):function(){if(!Gh)throw new Error("No required assets to follow");const{colours:hh,warnings:bh}=function(hh){return hh.do(),{colours:{blocks:hh.TR(),counts:hh.SR(),values:hh.On()},warnings:hh.warnings()}}(Gh);eh.postMessage({type:"optional",...hh,warnings:bh},[hh.counts.buffer,hh.values.buffer])}()}catch(Bh){const hh=gh(Bh),bh=Bh instanceof WebAssembly.RuntimeError?`wasm trapped (${hh})`:hh;eh.postMessage({type:"failed",reason:bh,stack:Bh instanceof Error?Bh.stack:void 0})}}})();', "Worker", void 0, Bh.p + "generation.worker.5aeade83.worker.js")
    }
    var Zh = Bh(4039),
      Rh = Bh(42003),
      nh = Bh(10888);
    let oh = null;

    function Wh() {
      return oh ??= (async () => (0, Rh.c)((() => (0, Zh.F)(new URL(new URL(new Bh.U(Bh(42011)).href, globalThis.location?.href).href), (0, nh.c)("bloxd_wasm_textures", "optional")))))().catch((hh => {
        throw function(hh, bh) {
          return new Error(`${hh}: ${bh instanceof Error?`${bh.name}: ${bh.message}`:String(bh)}`, {
            cause: bh
          })
        }((0, Zh.L)(hh), hh)
      })), oh
    }
    var Th = Bh(4033),
      Hh = (Bh(41994), Bh(6751), Bh(6746));
    Bh(2419), Bh(41996), Bh(42001);
    Bh(974);

    function th() {
      return "undefined" === typeof WebAssembly
    }
    var fh = Bh(6757),
      Xh = Bh(6754),
      Kh = Bh(6726);

    function mh(hh) {
      return "" === hh ? [] : hh.split("\0")
    }

    function wh(hh) {
      if ("" !== hh)
        for (const bh of hh.split("\n")) console.error(bh)
    }

    function lh(hh, bh) {
      return async function(hh, bh) {
        const Bh = Object.keys(hh),
          xh = [],
          Vh = new Map,
          kh = new Uint32Array(Bh.length);
        for (const [Oh, vh] of Bh.entries()) {
          const {
            url: bh
          } = hh[vh];
          Vh.has(bh) || (Vh.set(bh, xh.length), xh.push(bh)), kh[Oh] = Vh.get(bh)
        }
        return {
          sources: await bh(xh),
          names: Bh.join("\0"),
          sourceOfName: kh
        }
      }(hh, (async hh => {
        const Bh = await async function(hh, bh) {
          const Bh = new AbortController,
            xh = () => {
              Bh.abort()
            };
          bh.addEventListener("abort", xh);
          try {
            const bh = await Promise.all(hh.map((async hh => {
              try {
                const bh = await fetch(hh, {
                  signal: Bh.signal
                });
                if (!bh.ok) throw new Error(`HTTP ${bh.status}`);
                return [hh, await bh.blob()]
              } catch (bh) {
                throw Bh.abort(), new fh.o(fh.m.Fetch, `fetching ${hh} failed: ${(0,Xh.d)(bh)}`)
              }
            })));
            return new Map(bh)
          } finally {
            bh.removeEventListener("abort", xh)
          }
        }(hh.filter((hh => !hh.startsWith("data:"))), bh);
        return Promise.all(hh.map((hh => {
          var bh;
          return (0, Kh.g)(null !== (bh = Bh.get(hh)) && void 0 !== bh ? bh : hh)
        })))
      }))
    }

    function Ch(hh, bh) {
      const Bh = fh.o.from(hh, bh ? fh.m.Optional : fh.m.Error);
      return Bh.code !== fh.m.Fetch && Bh.code !== fh.m.Error && (0, Hh.c)(Bh.message), Bh
    }

    function ih(hh) {
      return hh.message ? new Error(`the texture worker failed: ${hh.message}`) : new fh.o(fh.m.Load, "the texture worker failed to start")
    }
    class Yh {
      constructor(hh) {
        this.worker = hh, this.failure = void 0, this.abandonStep = null, hh.addEventListener("error", (hh => {
          hh.preventDefault(), this.failure ??= ih(hh)
        }))
      }
      static async generateRequired(hh, bh, Bh, kh) {
        let Oh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : fh.b,
          Zh = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        const Rh = function() {
          if (th()) return "this browser has no WebAssembly";
          const hh = (0, Th.l)();
          return "compile" === hh || "instantiate" === hh ? `the core wasm didn't load here (${(0,Th.d)()})` : null
        }();
        if (null !== Rh) throw Ch(new fh.o(fh.m.Load, Rh), !1);
        let nh;
        const oh = new AbortController;
        try {
          nh = new Yh(function() {
            try {
              return new vh
            } catch (hh) {
              throw new fh.o(fh.m.Load, `the texture worker failed to start: ${(0,Xh.d)(hh)}`)
            }
          }());
          const Rh = Wh().catch((hh => {
              throw new fh.o(fh.m.Load, function(hh) {
                return `the texture module didn't load (${(0,Xh.d)(hh)})`
              }(hh))
            })),
            Th = (async () => {
              const kh = function(hh, bh, Bh) {
                const xh = [],
                  Vh = new Map,
                  kh = hh => {
                    let bh = Vh.get(hh);
                    return void 0 === bh && (bh = xh.length, xh.push(hh), Vh.set(hh, bh)), bh
                  },
                  Oh = [],
                  vh = [],
                  Zh = new Map,
                  Rh = (hh, bh) => {
                    const Bh = "object" === typeof hh && null !== hh && "animTextures" in hh ? hh.animTextures : void 0;
                    if (!Array.isArray(Bh) || !Bh.every((hh => "string" === typeof hh))) throw new Error(`Block ${bh} has textureInfo the encoding doesn't cover`);
                    Oh.push(Bh.length, ...Bh.map(kh))
                  };
                let nh = 0;
                for (const Th in hh) {
                  const bh = hh[Th];
                  Oh.push(kh(Th));
                  const Bh = (bh.transTex ? 1 : 0) | (bh.DW ? 2 : 0) | (bh.particlesIgnoreBlack ? 4 : 0),
                    xh = "string" === typeof bh.itemTexture ? kh(bh.itemTexture) : 4294967295,
                    Vh = `${Bh},${xh}`,
                    oh = bh.textureInfo,
                    Wh = Zh.get(oh);
                  if ((null === Wh || void 0 === Wh ? void 0 : Wh.fields) !== Vh)
                    if (Zh.set(oh, {
                        entry: nh++,
                        fields: Vh
                      }), Oh.push(1, Bh, xh), "string" === typeof oh) Oh.push(1, kh(oh));
                    else if (Array.isArray(oh)) {
                    Oh.push(3, oh.length);
                    for (const hh of oh) "string" === typeof hh ? Oh.push(0, kh(hh)) : "number" === typeof hh ? (Oh.push(2, vh.length), vh.push(hh)) : (Oh.push(1), Rh(hh, Th))
                  } else oh ? (Oh.push(2), Rh(oh, Th)) : Oh.push(0);
                  else Oh.push(0, Wh.entry), nh++
                }
                const oh = [];
                for (const Th in bh) oh.push(kh(Th), bh[Th]);
                const Wh = new Uint32Array(Bh.map(kh));
                return {
                  strings: xh.join("\0"),
                  blocks: new Uint32Array(Oh),
                  numbers: new Float64Array(vh),
                  index: new Uint32Array(oh),
                  armour: Wh
                }
              }(hh, bh, xh.e.map(Vh.e));
              return {
                inputs: kh,
                sources: await lh(Bh, oh.signal)
              }
            })(),
            [Hh, {
              inputs: th,
              sources: Kh
            }] = await Promise.all([Rh, Th]),
            mh = [th.blocks.buffer, th.numbers.buffer, th.index.buffer, th.armour.buffer, Kh.sourceOfName.buffer];
          for (const hh of Kh.sources) mh.push(hh.buffer);
          const Ch = [],
            {
              assets: ih,
              layerCap: Qh,
              warnings: Lh
            } = await nh.request({
              type: "required",
              module: Hh,
              inputs: th,
              isDefaultPack: kh,
              maxLayerWidth: Oh,
              sheetLayers: Zh,
              ...Kh
            }, mh, ((hh, bh) => {
              Ch[hh] = bh
            }));
          return Zh > 0 && (ih.blockAtlasPixels = function(hh, bh) {
            const Bh = [];
            for (let xh = 0; xh < bh; xh++) {
              const Vh = hh[xh];
              if (void 0 === Vh) throw new Error(`the texture worker's sheet ${xh} of ${bh} didn't arrive`);
              Bh.push(Vh)
            }
            return Bh
          }(Ch, ih.imagesPerAtlas.length)), wh(Lh), {
            assets: ih,
            layerCap: Qh,
            worker: nh
          }
        } catch (Kh) {
          var Hh;
          throw oh.abort(), null === (Hh = nh) || void 0 === Hh || Hh.terminate(), Ch(Kh, !1)
        }
      }
      async generateOptional() {
        let hh;
        try {
          hh = await this.request({
            type: "optional"
          }, [])
        } catch (bh) {
          throw Ch(bh, !0)
        } finally {
          this.terminate()
        }
        return wh(hh.warnings),
          function(hh) {
            let {
              blocks: bh,
              counts: Bh,
              values: xh
            } = hh;
            const Vh = {};
            let kh = 0;
            for (const [Oh, vh] of mh(bh).entries()) {
              const hh = [];
              for (let bh = 0; bh < Bh[Oh]; bh++, kh += 3) hh.push([xh[kh], xh[kh + 1], xh[kh + 2]]);
              Vh[vh] = hh
            }
            return Vh
          }(hh)
      }
      terminate() {
        var hh;
        this.worker.terminate(), null === (hh = this.abandonStep) || void 0 === hh || hh.call(this)
      }
      request(hh, bh, Bh) {
        return new Promise(((xh, Vh) => {
          if (void 0 !== this.failure) return void Vh(this.failure);
          let kh = fh.q.None,
            Oh = 0,
            vh = null;
          const Zh = () => {
            var hh;
            null === (hh = vh) || void 0 === hh || hh.stop(), this.abandonStep = null, this.worker.onmessage = null, this.worker.onerror = null, this.worker.onmessageerror = null
          };
          this.abandonStep = () => {
            Zh(), Vh(new Error("the texture worker was terminated"))
          }, this.worker.onmessage = bh => {
            let {
              data: Rh
            } = bh;
            var nh;
            if ("progress" === Rh.type) return kh = Rh.stage, Oh = Rh.wasmBytes, void(null === (nh = vh) || void 0 === nh || nh.restart(kh === fh.q.Generating ? fh.e : fh.i));
            "sheet" === Rh.type && Bh ? Bh(Rh.sheet, Rh.pixels) : (Zh(), "failed" === Rh.type ? Vh(Rh.moduleLoad ? new fh.o(fh.m.Load, Rh.reason) : function(hh, bh) {
              let {
                reason: Bh,
                stack: xh
              } = hh;
              const Vh = new Error(Qh(Bh, bh));
              void 0 !== xh && (Vh.stack = xh);
              return Vh
            }(Rh, Oh)) : Rh.type !== hh.type ? Vh(new Error(`the texture worker answered ${Rh.type} to ${hh.type}`)) : xh(Rh))
          }, this.worker.onerror = hh => {
            Zh(), Vh(ih(hh))
          }, this.worker.onmessageerror = () => {
            Zh(), Vh(new Error("the texture worker's answer couldn't be read"))
          };
          try {
            this.worker.postMessage(hh, bh), vh = (0, fh.s)((() => {
              Zh();
              const bh = new fh.o("required" === hh.type ? `${fh.m.Stalled}${kh}` : fh.m.Optional, Qh("the texture worker stopped responding", Oh));
              Vh(bh)
            }))
          } catch (Rh) {
            Zh(), Vh(Rh)
          }
        }))
      }
    }

    function Qh(hh, bh) {
      return bh > 0 ? `${hh}, its module's memory ${Math.round(bh/2**20)} MiB` : hh
    }
  },
  41996: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => xh,
      c: () => Vh,
      f: () => kh
    });
    const xh = 1024,
      Vh = 1024 * xh;

    function kh(hh) {
      return (hh / Vh).toFixed(1)
    }
  },
  42001: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => vh,
      c: () => kh,
      e: () => Rh
    });
    var xh = Bh(6);
    const Vh = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function kh(hh) {
      if (hh instanceof WebAssembly.RuntimeError) return !0;
      const bh = hh instanceof Error ? hh.stack : void 0;
      return "string" === typeof bh && Vh.test(bh)
    }
    const Oh = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function vh(hh) {
      var bh;
      let Bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(hh instanceof Error) || !Oh.test(hh.message)) return {};
      if (!("detached" in Bh)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, xh.Z)(null === (bh = (0, xh.R)(Bh, "detached")) || void 0 === bh ? void 0 : bh.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const Zh = 500;

    function Rh(hh) {
      let bh = "[object Object]";
      try {
        bh = String(hh)
      } catch {}
      if ("[object Object]" !== bh) return bh;
      try {
        var Bh, xh;
        return null !== (Bh = null === (xh = JSON.stringify(hh)) || void 0 === xh ? void 0 : xh.slice(0, Zh)) && void 0 !== Bh ? Bh : bh
      } catch {
        return bh
      }
    }
  },
  41990: hh => {
    hh.exports = function(hh, bh, Bh, xh) {
      var Vh = self || window;
      try {
        try {
          var kh;
          try {
            kh = new Vh.Blob([hh])
          } catch (Rh) {
            (kh = new(Vh.BlobBuilder || Vh.WebKitBlobBuilder || Vh.MozBlobBuilder || Vh.MSBlobBuilder)).append(hh), kh = kh.getBlob()
          }
          var Oh = Vh.URL || Vh.webkitURL,
            vh = Oh.createObjectURL(kh),
            Zh = new Vh[bh](vh, Bh);
          return Oh.revokeObjectURL(vh), Zh
        } catch (Rh) {
          return new Vh[bh]("data:application/javascript,".concat(encodeURIComponent(hh)), Bh)
        }
      } catch (Rh) {
        if (!xh) throw Error("Inline worker is not supported");
        return new Vh[bh](xh, Bh)
      }
    }
  },
  42011: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/bloxd_wasm_textures_bg.f9d66138d35e0f927900.wasm"
  },
  42003: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Zh,
      d: () => Rh,
      f: () => nh,
      g: () => kh
    });
    var xh = Bh(4049);
    let Vh = null;

    function kh() {
      if (null === Vh) {
        const hh = (0, xh.h)((hh => {
          hh()
        }));
        Vh = {
          core: hh,
          optional: hh
        }
      }
    }

    function Oh(hh) {
      return (0, xh.h)((bh => {
        const Bh = () => {
          bh()
        };
        (0, xh.u)(hh, Bh, Bh)
      }))
    }

    function vh(hh, bh) {
      return (0, xh.h)(((Bh, Vh) => {
        const kh = () => {
          let hh;
          try {
            hh = bh()
          } catch (kh) {
            return void Vh(kh)
          }(0, xh.u)(hh, Bh, Vh)
        };
        (0, xh.u)(hh, kh, kh)
      }))
    }

    function Zh(hh) {
      if (null === Vh) return hh();
      const bh = vh(Vh.core, hh);
      return Vh.core = Oh(bh), bh
    }

    function Rh(hh) {
      if (null === Vh) return hh();
      const bh = Vh.optional,
        Bh = vh((0, xh.h)((hh => {
          const Bh = () => {
              hh()
            },
            kh = () => {
              (0, xh.u)((0, xh.h)((hh => {
                const bh = () => {
                  const Bh = Vh?.core;
                  if (void 0 === Bh) return void hh();
                  const kh = () => {
                    Vh?.core === Bh ? hh() : bh()
                  };
                  (0, xh.u)(Bh, kh, kh)
                };
                bh()
              })), Bh, Bh)
            };
          (0, xh.u)(bh, kh, kh)
        })), hh);
      return Vh.optional = Oh(Bh), Bh
    }

    function nh() {
      return null !== Vh
    }
  },
  10888: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Oh
    });
    var xh = Bh(4039);
    const Vh = {
      bloxd_wasm: () => "f3a0cb5b65978d6a5b81c33463cfa84e7848be6337498e9eb1fed6b4906e1cbb",
      bloxd_wasm_client: () => "1ad084aa2782ff2dfc6a27e837e4462ccd3267a2b6ca1c85b94c4744c2bf48c6",
      bloxd_wasm_workers: () => "318fa6f5eef158ef63c9cfa23340fe0e412ef8ea1a144a43e2b99b05a11bcf40",
      bloxd_wasm_models: () => "9936a6f874235bc422b2869b6b50a92eca8b2f498dfe1b6f9900e69d404d9fea",
      bloxd_wasm_webgpu: () => "4e8d2ea538cc18875d6149e1f0e8681f56fe2d2b1c72261698da3c5abbdd903d",
      bloxd_wasm_webgl: () => "b36e61e9c24fb3af4080ab2a146a40643a7c7e87cb3ff1c7391af7b73bad02cd",
      bloxd_wasm_webgl1: () => "8dc1751b8ccfc80e7ba53d3f036e63194ecda975663f9ed6d92798e320fb5d3b",
      bloxd_wasm_replay: () => "854a75fb4c5e84aa1d430cb33a5dc9d113d2fd877107b642b6e80374291cdbfe",
      bloxd_wasm_recorder: () => "f43902b686ce39ea6e9d8037ab2eb7bf24f9d0686bdfd310e51a59413d92cf59",
      bloxd_wasm_anim: () => "8de4fab54e03dcafa49eff076c407aeeaee2017b44bb262085860a7ba3fe70da",
      bloxd_wasm_textures: () => "91fdbcab2f77381a55639cb21824888820bbdba54523b2d4c03fc00edef11900",
      bloxd_wasm_shader_pack: () => "cbdbbe832300b9b2a79f910c7ae033666cfc49e860e9004a177cea17570c1d20"
    };
    var kh = Bh(8124);

    function Oh(hh, bh) {
      const Bh = Object.prototype.hasOwnProperty.call(Vh, hh) ? Vh[hh]() : void 0;
      if (void 0 !== Bh) return {
        sha256: Bh,
        onMismatch: () => {
          (0, kh.j)(hh, bh)
        },
        onReloaded: () => {
          (0, kh.j)(hh, "reload")
        }
      };
      throw new xh.f(`${hh} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);