export const id = 199;
export const ids = [199, 301];
export const modules = {
  41551: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      CAPPED_COUNTS_VISIT_CAP: () => UF,
      reportCappedWasmFailure: () => uF,
      reportUncappedWasmFailure: () => pF,
      reportWasmCrash: () => VF,
      reportWasmFailure: () => ZF
    });
    var EF = yF(2426);

    function VF(FF) {
      (0, EF.reportClientError)("wasm_load", FF.message, FF.code)
    }
    const UF = EF.MAX_ERRORS_PER_VISIT - 4;

    function ZF(FF, LF, yF, VF) {
      (0, EF.reportClientError)(FF, LF, yF, !1, EF.MAX_ERRORS_PER_VISIT, {
        context: VF
      })
    }

    function pF(FF, LF, yF, VF) {
      (0, EF.reportClientError)(FF, LF, yF, !1, 1 / 0, {
        context: VF
      })
    }

    function uF(FF, LF, yF, VF) {
      (0, EF.reportClientError)(FF, LF, yF, !1, UF, {
        context: VF
      })
    }
  },
  41542: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      WasmTextureWorker: () => qF
    });
    var EF = yF(691),
      VF = yF(6186),
      UF = yF(41546),
      ZF = yF.n(UF);

    function pF() {
      return ZF()('(()=>{var FF={d:(LF,yF)=>{for(var EF in yF)FF.o(yF,EF)&&!FF.o(LF,EF)&&Object.defineProperty(LF,EF,{enumerable:!0,get:yF[EF]})},o:(FF,LF)=>Object.prototype.hasOwnProperty.call(FF,LF),r:FF=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(FF,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(FF,"__esModule",{value:!0})}},LF={};FF.r(LF),FF.d(LF,{SL:()=>yF,sy:()=>EF,default:()=>PF,initSync:()=>kF,HE:()=>VF});class yF{__destroy_into_raw(){const FF=this.__wbg_ptr;return this.__wbg_ptr=0,ZF.unregister(this),FF}free(){const FF=this.__destroy_into_raw();fF.Aswg(FF,0)}BE(FF){const LF=function(FF,LF){const yF=LF(1*FF.length,1)>>>0;return JF().set(FF,yF/1),tF=FF.length,yF}(FF,fF.ks1x),yF=tF;return fF.kTA6(this.__wbg_ptr,LF,yF)>>>0}UV(){const FF=fF.m4Ly(this.__wbg_ptr);var LF=pF(FF[0],FF[1]).slice();return fF.azL0(FF[0],4*FF[1],4),LF}op(){let FF,LF;try{const yF=fF.AWE2(this.__wbg_ptr);return FF=yF[0],LF=yF[1],NF(yF[0],yF[1])}finally{fF.azL0(FF,LF,1)}}Nu(){return fF.AfAe(this.__wbg_ptr)>>>0}LH(){return fF.ZHqK(this.__wbg_ptr)>>>0}MH(){let FF,LF;try{const yF=fF.X9Nj(this.__wbg_ptr);return FF=yF[0],LF=yF[1],NF(yF[0],yF[1])}finally{fF.azL0(FF,LF,1)}}IN(){const FF=fF.P4Um(this.__wbg_ptr);var LF=pF(FF[0],FF[1]).slice();return fF.azL0(FF[0],4*FF[1],4),LF}Br(){const FF=fF.XORs(this.__wbg_ptr);var LF,yF,EF=(LF=FF[0],yF=FF[1],LF>>>=0,HF().subarray(LF/8,LF/8+yF)).slice();return fF.azL0(FF[0],8*FF[1],8),EF}sr(){return fF.VcGp(this.__wbg_ptr)>>>0}jr(FF){const LF=fF.GrzE(this.__wbg_ptr,FF);if(LF[1])throw QF(LF[0])}Yr(){fF.DqVN(this.__wbg_ptr)}ir(){fF.Bqli(this.__wbg_ptr)}Or(){const FF=fF.T9Os(this.__wbg_ptr);if(FF[1])throw QF(FF[0])}FA(){return fF.t8hn(this.__wbg_ptr)>>>0}Tr(){const FF=fF.AwUl(this.__wbg_ptr);if(FF[1])throw QF(FF[0])}LA(FF,LF){const yF=fF.FpWM(this.__wbg_ptr,FF,LF);if(yF[1])throw QF(yF[0])}yA(FF){let LF,yF;try{const UF=fF.mawl(this.__wbg_ptr,FF);var EF=UF[0],VF=UF[1];if(UF[3])throw EF=0,VF=0,QF(UF[2]);return LF=EF,yF=VF,NF(EF,VF)}finally{fF.azL0(LF,yF,1)}}EA(FF){return fF.Um10(this.__wbg_ptr,FF)>>>0}VA(FF){return fF.kBGs(this.__wbg_ptr,FF)>>>0}Sr(){const FF=fF.OiU5(this.__wbg_ptr);var LF=pF(FF[0],FF[1]).slice();return fF.azL0(FF[0],4*FF[1],4),LF}UA(){return 0!==fF.UUnE(this.__wbg_ptr)}constructor(FF,LF,yF,EF,VF,UF){const pF=vF(FF,fF.ks1x,fF.WPwg),uF=tF,NF=bF(LF,fF.ks1x),rF=tF,AF=function(FF,LF){const yF=LF(8*FF.length,8)>>>0;return HF().set(FF,yF/8),tF=FF.length,yF}(yF,fF.ks1x),CF=tF,JF=bF(EF,fF.ks1x),GF=tF,eF=bF(VF,fF.ks1x),MF=tF,wF=fF.JFbu(pF,uF,NF,rF,AF,CF,JF,GF,eF,MF,UF);if(wF[2])throw QF(wF[1]);return this.__wbg_ptr=wF[0],ZF.register(this,this.__wbg_ptr,this),this}ZA(){let FF,LF;try{const yF=fF.TKGw(this.__wbg_ptr);return FF=yF[0],LF=yF[1],NF(yF[0],yF[1])}finally{fF.azL0(FF,LF,1)}}pA(FF,LF){const yF=vF(FF,fF.ks1x,fF.WPwg),EF=tF,VF=bF(LF,fF.ks1x),UF=tF,ZF=fF.W4pY(this.__wbg_ptr,yF,EF,VF,UF);if(ZF[1])throw QF(ZF[0])}uA(){return fF.lCx7(this.__wbg_ptr)>>>0}HA(){return fF.e5Aq(this.__wbg_ptr)>>>0}dr(){return fF.D9TG(this.__wbg_ptr)>>>0}lr(){return fF.BYt2(this.__wbg_ptr)>>>0}warnings(){let FF,LF;try{const yF=fF.XdPC(this.__wbg_ptr);return FF=yF[0],LF=yF[1],NF(yF[0],yF[1])}finally{fF.azL0(FF,LF,1)}}}function EF(FF,LF){const yF=vF(FF,fF.ks1x,fF.WPwg),EF=tF,VF=fF.oQxg(yF,EF,LF);if(VF[1])throw QF(VF[0])}function VF(){fF.cDYM()}function UF(){return{__proto__:null,PAKv:{__proto__:null,d7sW:function(FF,LF){return function(FF){eF===GF.length&&GF.push(GF.length+1);const LF=eF;return eF=GF[LF],GF[LF]=FF,LF}(Error(NF(FF,LF)))},MyOh:function(FF,LF){throw new Error(NF(FF,LF))},ZFxD:function(FF,LF){console.error(NF(FF,LF))}}}}Symbol.dispose&&(yF.prototype[Symbol.dispose]=yF.prototype.free);const ZF="undefined"===typeof FinalizationRegistry?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((FF=>fF.Aswg(FF,1)));function pF(FF,LF){return FF>>>=0,AF().subarray(FF/4,FF/4+LF)}let uF=null;function HF(){return null!==uF&&0!==uF.byteLength||(uF=new Float64Array(fF.memory.buffer)),uF}function NF(FF,LF){return function(FF,LF){aF+=LF,aF>=wF&&(MF=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0}),MF.decode(),aF=LF);return MF.decode(JF().subarray(FF,FF+LF))}(FF>>>0,LF)}let rF=null;function AF(){return null!==rF&&0!==rF.byteLength||(rF=new Uint32Array(fF.memory.buffer)),rF}let CF=null;function JF(){return null!==CF&&0!==CF.byteLength||(CF=new Uint8Array(fF.memory.buffer)),CF}let GF=new Array(1024).fill(void 0);GF.push(void 0,null,!0,!1);let eF=GF.length;function bF(FF,LF){const yF=LF(4*FF.length,4)>>>0;return AF().set(FF,yF/4),tF=FF.length,yF}function vF(FF,LF,yF){if(void 0===yF){const yF=RF.encode(FF),EF=LF(yF.length,1)>>>0;return JF().subarray(EF,EF+yF.length).set(yF),tF=yF.length,EF}let EF=FF.length,VF=LF(EF,1)>>>0;const UF=JF();let ZF=0;for(;ZF<EF;ZF++){const LF=FF.charCodeAt(ZF);if(LF>127)break;UF[VF+ZF]=LF}if(ZF!==EF){0!==ZF&&(FF=FF.slice(ZF)),VF=yF(VF,EF,EF=ZF+3*FF.length,1)>>>0;const LF=JF().subarray(VF+ZF,VF+EF);ZF+=RF.encodeInto(FF,LF).written,VF=yF(VF,EF,ZF,1)>>>0}return tF=ZF,VF}function QF(FF){const LF=function(FF){return GF[FF]}(FF);return function(FF){FF<1028||(GF[FF]=eF,eF=FF)}(FF),LF}let MF=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0});MF.decode();const wF=2146435072;let aF=0;const RF=new TextEncoder;"encodeInto"in RF||(RF.encodeInto=function(FF,LF){const yF=RF.encode(FF);return LF.set(yF),{read:FF.length,written:yF.length}});let qF,gF,fF,tF=0;function XF(FF,LF){return gF=FF,fF=FF.exports,qF=LF,uF=null,rF=null,CF=null,fF.Cy0j(),fF}function kF(FF){if(void 0!==fF)return fF;void 0!==FF&&(Object.getPrototypeOf(FF)===Object.prototype?({module:FF}=FF):console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));const LF=UF();FF instanceof WebAssembly.Module||(FF=new WebAssembly.Module(FF));return XF(new WebAssembly.Instance(FF,LF),FF)}async function PF(FF){if(void 0!==fF)return fF;void 0!==FF&&(Object.getPrototypeOf(FF)===Object.prototype?({module_or_path:FF}=FF):console.warn("using deprecated parameters for the initialization function; pass a single object instead"));const LF=UF();("string"===typeof FF||"function"===typeof Request&&FF instanceof Request||"function"===typeof URL&&FF instanceof URL)&&(FF=fetch(FF));const{instance:yF,module:EF}=await async function(FF,LF){if("function"===typeof Response&&FF instanceof Response){if(!FF.ok)throw new Error(`failed to fetch Wasm: ${FF.status} ${FF.statusText} fetching \'${FF.url}\'`);if("function"===typeof WebAssembly.instantiateStreaming)try{return await WebAssembly.instantiateStreaming(FF,LF)}catch(yF){if(!function(FF){switch(FF){case"basic":case"cors":case"default":return!0}return!1}(FF.type)||"application/wasm"===FF.headers.get("Content-Type"))throw yF;console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\\n",yF)}const EF=await FF.arrayBuffer();return await WebAssembly.instantiate(EF,LF)}{const yF=await WebAssembly.instantiate(FF,LF);return yF instanceof WebAssembly.Instance?{instance:yF,module:FF}:yF}}(await FF,LF);return XF(yF,EF)}let nF=null,IF=null;function DF(FF){if(null!==IF)throw IF;if(null===nF)try{const{memory:yF}=kF({module:FF});nF={wasm:LF,memory:yF}}catch(yF){throw IF=function(FF,LF){return new Error(`${FF}: ${LF instanceof Error?`${LF.name}: ${LF.message}`:String(LF)}`,{cause:LF})}("instantiate",yF),IF}return nF}function WF(FF){return FF instanceof Error?FF.message:String(FF)}const KF=0,cF=1,mF=2,hF=3,zF=4;Error;function BF(FF){return`the texture module didn\'t load (${WF(FF)})`}function oF(FF){return""===FF?[]:FF.split("\\0")}const sF=self;let SF=null,lF=null,OF=KF,jF=0;function YF(FF){const LF=performance.now();var yF,EF;(FF!==OF||LF-jF>=1e3)&&(OF=FF,jF=LF,sF.postMessage({type:"progress",stage:FF,wasmBytes:null!==(yF=null===(EF=lF)||void 0===EF?void 0:EF.buffer.byteLength)&&void 0!==yF?yF:0}))}const{FileReaderSync:xF}=self;function TF(FF){return(new xF).readAsDataURL(new Blob([FF],{type:"image/png"}))}function iF(FF,LF){sF.postMessage({type:"sheet",sheet:FF,pixels:LF},[LF.buffer])}function dF(FF){let LF;YF(cF);try{LF=DF(FF.module)}catch(ZF){return void sF.postMessage({type:"failed",reason:BF(ZF),moduleLoad:!0})}lF=LF.memory,YF(mF);const{assets:yF,layerCap:EF,warnings:VF,generator:UF}=function(FF,LF,yF,EF,VF,UF,ZF){var pF;const{wasm:uF,memory:HF}=FF,{strings:NF,blocks:rF,numbers:AF,index:CF,armour:JF}=LF,GF=new uF.SL(NF,rF,AF,CF,JF,yF),eF=EF.sources.map((FF=>(null===UF||void 0===UF||UF(mF),GF.BE(FF)))),bF=new Uint32Array(2*EF.sourceOfName.length);for(const[tF,XF]of EF.sourceOfName.entries())bF[2*tF]=tF,bF[2*tF+1]=eF[XF];GF.pA(EF.names,bF),null===UF||void 0===UF||UF(hF),GF.LA(VF,null!==(pF=null===ZF||void 0===ZF?void 0:ZF.layers)&&void 0!==pF?pF:0),null===UF||void 0===UF||UF(zF);const vF={};for(const[tF,XF]of oF(GF.ZA()).entries())null===UF||void 0===UF||UF(zF),vF[XF]=GF.yA(tF);const QF={},MF=GF.UV(),wF=new Map;for(const[tF,XF]of oF(GF.op()).entries()){const FF=MF[tF];wF.has(FF)||(null===UF||void 0===UF||UF(zF),wF.set(FF,GF.yA(FF))),QF[XF]=wF.get(FF)}GF.Yr();const aF=Array.from(GF.Sr()),RF=[],qF=[],gF=(FF,LF)=>new Uint8ClampedArray(HF.buffer,FF,LF).slice();if(ZF){for(let FF=0;FF<aF.length;FF++)null===UF||void 0===UF||UF(zF),GF.jr(FF),GF.Or(),RF.push(ZF.dataUrl(new Uint8Array(HF.buffer,GF.dr(),GF.HA()))),ZF.onSheet(FF,gF(GF.lr(),GF.uA()));GF.ir()}const fF=GF.FA();for(let tF=fF;tF<fF+GF.LH();tF++)null===UF||void 0===UF||UF(zF),RF.push(GF.yA(tF)),qF.push(gF(GF.VA(tF),GF.EA(tF)));return{assets:{rotatedBlockTextures:vF,animatedBlockTextures:QF,blockAtlasArr:RF,blockAtlasPixels:qF,armourAtlas:GF.yA(GF.Nu()),imagesPerAtlas:aF,blockAtlasWidth:GF.sr()},layerCap:GF.UA()?VF:0,warnings:GF.warnings(),generator:GF}}(LF,FF.inputs,FF.isDefaultPack,{sources:FF.sources,names:FF.names,sourceOfName:FF.sourceOfName},FF.maxLayerWidth,YF,FF.sheetLayers>0?{layers:FF.sheetLayers,onSheet:iF,dataUrl:TF}:void 0);SF=UF,sF.postMessage({type:"required",assets:yF,layerCap:EF,warnings:VF},yF.blockAtlasPixels.map((FF=>FF.buffer)))}self.onmessageerror=()=>{sF.postMessage({type:"failed",reason:"the request couldn\'t be deserialised"})},self.onmessage=FF=>{let{data:LF}=FF;try{"required"===LF.type?dF(LF):function(){if(!SF)throw new Error("No required assets to follow");const{colours:FF,warnings:LF}=function(FF){return FF.Tr(),{colours:{blocks:FF.MH(),counts:FF.IN(),values:FF.Br()},warnings:FF.warnings()}}(SF);sF.postMessage({type:"optional",...FF,warnings:LF},[FF.counts.buffer,FF.values.buffer])}()}catch(yF){const FF=WF(yF),LF=yF instanceof WebAssembly.RuntimeError?`wasm trapped (${FF})`:FF;sF.postMessage({type:"failed",reason:LF,stack:yF instanceof Error?yF.stack:void 0})}}})();', "Worker", void 0, yF.p + "generation.worker.8de62d8d.worker.js")
    }
    var uF = yF(3371),
      HF = yF(41568),
      NF = yF(10305);
    let rF = null;

    function AF() {
      return rF ??= (async () => (0, HF.b)((() => (0, uF.z)(new URL(new URL(new yF.U(yF(41576)).href, globalThis.location?.href).href), (0, NF.d)("bloxd_wasm_textures", "optional")))))().catch((FF => {
        throw function(FF, LF) {
          return new Error(`${FF}: ${LF instanceof Error?`${LF.name}: ${LF.message}`:String(LF)}`, {
            cause: LF
          })
        }((0, uF.E)(FF), FF)
      })), rF
    }
    var CF = yF(3363),
      JF = (yF(41551), yF(6248), yF(6244));
    yF(2426), yF(41556), yF(41559);
    yF(952);

    function GF() {
      return "undefined" === typeof WebAssembly
    }
    var eF = yF(6256),
      bF = yF(6252),
      vF = yF(6225);

    function QF(FF) {
      return "" === FF ? [] : FF.split("\0")
    }

    function MF(FF) {
      if ("" !== FF)
        for (const LF of FF.split("\n")) console.error(LF)
    }

    function wF(FF, LF) {
      return async function(FF, LF) {
        const yF = Object.keys(FF),
          EF = [],
          VF = new Map,
          UF = new Uint32Array(yF.length);
        for (const [ZF, pF] of yF.entries()) {
          const {
            url: LF
          } = FF[pF];
          VF.has(LF) || (VF.set(LF, EF.length), EF.push(LF)), UF[ZF] = VF.get(LF)
        }
        return {
          sources: await LF(EF),
          names: yF.join("\0"),
          sourceOfName: UF
        }
      }(FF, (async FF => {
        const yF = await async function(FF, LF) {
          const yF = new AbortController,
            EF = () => {
              yF.abort()
            };
          LF.addEventListener("abort", EF);
          try {
            const LF = await Promise.all(FF.map((async FF => {
              try {
                const LF = await fetch(FF, {
                  signal: yF.signal
                });
                if (!LF.ok) throw new Error(`HTTP ${LF.status}`);
                return [FF, await LF.blob()]
              } catch (LF) {
                throw yF.abort(), new eF.q(eF.o.Fetch, `fetching ${FF} failed: ${(0,bF.e)(LF)}`)
              }
            })));
            return new Map(LF)
          } finally {
            LF.removeEventListener("abort", EF)
          }
        }(FF.filter((FF => !FF.startsWith("data:"))), LF);
        return Promise.all(FF.map((FF => {
          var LF;
          return (0, vF.g)(null !== (LF = yF.get(FF)) && void 0 !== LF ? LF : FF)
        })))
      }))
    }

    function aF(FF, LF) {
      const yF = eF.q.from(FF, LF ? eF.o.Optional : eF.o.Error);
      return yF.code !== eF.o.Fetch && yF.code !== eF.o.Error && (0, JF.f)(yF.message), yF
    }

    function RF(FF) {
      return FF.message ? new Error(`the texture worker failed: ${FF.message}`) : new eF.q(eF.o.Load, "the texture worker failed to start")
    }
    class qF {
      constructor(FF) {
        this.worker = FF, this.failure = void 0, this.abandonStep = null, FF.addEventListener("error", (FF => {
          FF.preventDefault(), this.failure ??= RF(FF)
        }))
      }
      static async generateRequired(FF, LF, yF, UF) {
        let ZF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : eF.e,
          uF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        const HF = function() {
          if (GF()) return "this browser has no WebAssembly";
          const FF = (0, CF.n)();
          return "compile" === FF || "instantiate" === FF ? `the core wasm didn't load here (${(0,CF.d)()})` : null
        }();
        if (null !== HF) throw aF(new eF.q(eF.o.Load, HF), !1);
        let NF;
        const rF = new AbortController;
        try {
          NF = new qF(function() {
            try {
              return new pF
            } catch (FF) {
              throw new eF.q(eF.o.Load, `the texture worker failed to start: ${(0,bF.e)(FF)}`)
            }
          }());
          const HF = AF().catch((FF => {
              throw new eF.q(eF.o.Load, function(FF) {
                return `the texture module didn't load (${(0,bF.e)(FF)})`
              }(FF))
            })),
            CF = (async () => {
              const UF = function(FF, LF, yF) {
                const EF = [],
                  VF = new Map,
                  UF = FF => {
                    let LF = VF.get(FF);
                    return void 0 === LF && (LF = EF.length, EF.push(FF), VF.set(FF, LF)), LF
                  },
                  ZF = [],
                  pF = [],
                  uF = new Map,
                  HF = (FF, LF) => {
                    const yF = "object" === typeof FF && null !== FF && "animTextures" in FF ? FF.animTextures : void 0;
                    if (!Array.isArray(yF) || !yF.every((FF => "string" === typeof FF))) throw new Error(`Block ${LF} has textureInfo the encoding doesn't cover`);
                    ZF.push(yF.length, ...yF.map(UF))
                  };
                let NF = 0;
                for (const CF in FF) {
                  const LF = FF[CF];
                  ZF.push(UF(CF));
                  const yF = (LF.transTex ? 1 : 0) | (LF.NA ? 2 : 0) | (LF.particlesIgnoreBlack ? 4 : 0),
                    EF = "string" === typeof LF.itemTexture ? UF(LF.itemTexture) : 4294967295,
                    VF = `${yF},${EF}`,
                    rF = LF.textureInfo,
                    AF = uF.get(rF);
                  if ((null === AF || void 0 === AF ? void 0 : AF.fields) !== VF)
                    if (uF.set(rF, {
                        entry: NF++,
                        fields: VF
                      }), ZF.push(1, yF, EF), "string" === typeof rF) ZF.push(1, UF(rF));
                    else if (Array.isArray(rF)) {
                    ZF.push(3, rF.length);
                    for (const FF of rF) "string" === typeof FF ? ZF.push(0, UF(FF)) : "number" === typeof FF ? (ZF.push(2, pF.length), pF.push(FF)) : (ZF.push(1), HF(FF, CF))
                  } else rF ? (ZF.push(2), HF(rF, CF)) : ZF.push(0);
                  else ZF.push(0, AF.entry), NF++
                }
                const rF = [];
                for (const CF in LF) rF.push(UF(CF), LF[CF]);
                const AF = new Uint32Array(yF.map(UF));
                return {
                  strings: EF.join("\0"),
                  blocks: new Uint32Array(ZF),
                  numbers: new Float64Array(pF),
                  index: new Uint32Array(rF),
                  armour: AF
                }
              }(FF, LF, EF.d.map(VF.c));
              return {
                inputs: UF,
                sources: await wF(yF, rF.signal)
              }
            })(),
            [JF, {
              inputs: GF,
              sources: vF
            }] = await Promise.all([HF, CF]),
            QF = [GF.blocks.buffer, GF.numbers.buffer, GF.index.buffer, GF.armour.buffer, vF.sourceOfName.buffer];
          for (const FF of vF.sources) QF.push(FF.buffer);
          const aF = [],
            {
              assets: RF,
              layerCap: gF,
              warnings: fF
            } = await NF.request({
              type: "required",
              module: JF,
              inputs: GF,
              isDefaultPack: UF,
              maxLayerWidth: ZF,
              sheetLayers: uF,
              ...vF
            }, QF, ((FF, LF) => {
              aF[FF] = LF
            }));
          return uF > 0 && (RF.blockAtlasPixels = function(FF, LF) {
            const yF = [];
            for (let EF = 0; EF < LF; EF++) {
              const VF = FF[EF];
              if (void 0 === VF) throw new Error(`the texture worker's sheet ${EF} of ${LF} didn't arrive`);
              yF.push(VF)
            }
            return yF
          }(aF, RF.imagesPerAtlas.length)), MF(fF), {
            assets: RF,
            layerCap: gF,
            worker: NF
          }
        } catch (vF) {
          var JF;
          throw rF.abort(), null === (JF = NF) || void 0 === JF || JF.terminate(), aF(vF, !1)
        }
      }
      async generateOptional() {
        let FF;
        try {
          FF = await this.request({
            type: "optional"
          }, [])
        } catch (LF) {
          throw aF(LF, !0)
        } finally {
          this.terminate()
        }
        return MF(FF.warnings),
          function(FF) {
            let {
              blocks: LF,
              counts: yF,
              values: EF
            } = FF;
            const VF = {};
            let UF = 0;
            for (const [ZF, pF] of QF(LF).entries()) {
              const FF = [];
              for (let LF = 0; LF < yF[ZF]; LF++, UF += 3) FF.push([EF[UF], EF[UF + 1], EF[UF + 2]]);
              VF[pF] = FF
            }
            return VF
          }(FF)
      }
      terminate() {
        var FF;
        this.worker.terminate(), null === (FF = this.abandonStep) || void 0 === FF || FF.call(this)
      }
      request(FF, LF, yF) {
        return new Promise(((EF, VF) => {
          if (void 0 !== this.failure) return void VF(this.failure);
          let UF = eF.t.None,
            ZF = 0,
            pF = null;
          const uF = () => {
            var FF;
            null === (FF = pF) || void 0 === FF || FF.stop(), this.abandonStep = null, this.worker.onmessage = null, this.worker.onerror = null, this.worker.onmessageerror = null
          };
          this.abandonStep = () => {
            uF(), VF(new Error("the texture worker was terminated"))
          }, this.worker.onmessage = LF => {
            let {
              data: HF
            } = LF;
            var NF;
            if ("progress" === HF.type) return UF = HF.stage, ZF = HF.wasmBytes, void(null === (NF = pF) || void 0 === NF || NF.restart(UF === eF.t.Generating ? eF.i : eF.k));
            "sheet" === HF.type && yF ? yF(HF.sheet, HF.pixels) : (uF(), "failed" === HF.type ? VF(HF.moduleLoad ? new eF.q(eF.o.Load, HF.reason) : function(FF, LF) {
              let {
                reason: yF,
                stack: EF
              } = FF;
              const VF = new Error(gF(yF, LF));
              void 0 !== EF && (VF.stack = EF);
              return VF
            }(HF, ZF)) : HF.type !== FF.type ? VF(new Error(`the texture worker answered ${HF.type} to ${FF.type}`)) : EF(HF))
          }, this.worker.onerror = FF => {
            uF(), VF(RF(FF))
          }, this.worker.onmessageerror = () => {
            uF(), VF(new Error("the texture worker's answer couldn't be read"))
          };
          try {
            this.worker.postMessage(FF, LF), pF = (0, eF.u)((() => {
              uF();
              const LF = new eF.q("required" === FF.type ? `${eF.o.Stalled}${UF}` : eF.o.Optional, gF("the texture worker stopped responding", ZF));
              VF(LF)
            }))
          } catch (HF) {
            uF(), VF(HF)
          }
        }))
      }
    }

    function gF(FF, LF) {
      return LF > 0 ? `${FF}, its module's memory ${Math.round(LF/2**20)} MiB` : FF
    }
  },
  41556: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => EF,
      c: () => VF,
      e: () => UF
    });
    const EF = 1024,
      VF = 1024 * EF;

    function UF(FF) {
      return (FF / VF).toFixed(1)
    }
  },
  41559: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => pF,
      e: () => UF,
      i: () => HF
    });
    var EF = yF(6);
    const VF = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function UF(FF) {
      if (FF instanceof WebAssembly.RuntimeError) return !0;
      const LF = FF instanceof Error ? FF.stack : void 0;
      return "string" === typeof LF && VF.test(LF)
    }
    const ZF = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function pF(FF) {
      var LF;
      let yF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(FF instanceof Error) || !ZF.test(FF.message)) return {};
      if (!("detached" in yF)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, EF.S)(null === (LF = (0, EF.J)(yF, "detached")) || void 0 === LF ? void 0 : LF.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const uF = 500;

    function HF(FF) {
      let LF = "[object Object]";
      try {
        LF = String(FF)
      } catch {}
      if ("[object Object]" !== LF) return LF;
      try {
        var yF, EF;
        return null !== (yF = null === (EF = JSON.stringify(FF)) || void 0 === EF ? void 0 : EF.slice(0, uF)) && void 0 !== yF ? yF : LF
      } catch {
        return LF
      }
    }
  },
  41546: FF => {
    FF.exports = function(FF, LF, yF, EF) {
      var VF = self || window;
      try {
        try {
          var UF;
          try {
            UF = new VF.Blob([FF])
          } catch (HF) {
            (UF = new(VF.BlobBuilder || VF.WebKitBlobBuilder || VF.MozBlobBuilder || VF.MSBlobBuilder)).append(FF), UF = UF.getBlob()
          }
          var ZF = VF.URL || VF.webkitURL,
            pF = ZF.createObjectURL(UF),
            uF = new VF[LF](pF, yF);
          return ZF.revokeObjectURL(pF), uF
        } catch (HF) {
          return new VF[LF]("data:application/javascript,".concat(encodeURIComponent(FF)), yF)
        }
      } catch (HF) {
        if (!EF) throw Error("Inline worker is not supported");
        return new VF[LF](EF, yF)
      }
    }
  },
  41576: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/bloxd_wasm_textures_bg.4d086a9b4d2c2d2a5827.wasm"
  },
  41568: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => uF,
      f: () => HF,
      j: () => NF,
      m: () => UF
    });
    var EF = yF(3380);
    let VF = null;

    function UF() {
      if (null === VF) {
        const FF = (0, EF.j)((FF => {
          FF()
        }));
        VF = {
          core: FF,
          optional: FF
        }
      }
    }

    function ZF(FF) {
      return (0, EF.j)((LF => {
        const yF = () => {
          LF()
        };
        (0, EF.t)(FF, yF, yF)
      }))
    }

    function pF(FF, LF) {
      return (0, EF.j)(((yF, VF) => {
        const UF = () => {
          let FF;
          try {
            FF = LF()
          } catch (UF) {
            return void VF(UF)
          }(0, EF.t)(FF, yF, VF)
        };
        (0, EF.t)(FF, UF, UF)
      }))
    }

    function uF(FF) {
      if (null === VF) return FF();
      const LF = pF(VF.core, FF);
      return VF.core = ZF(LF), LF
    }

    function HF(FF) {
      if (null === VF) return FF();
      const LF = VF.optional,
        yF = pF((0, EF.j)((FF => {
          const yF = () => {
              FF()
            },
            UF = () => {
              (0, EF.t)((0, EF.j)((FF => {
                const LF = () => {
                  const yF = VF?.core;
                  if (void 0 === yF) return void FF();
                  const UF = () => {
                    VF?.core === yF ? FF() : LF()
                  };
                  (0, EF.t)(yF, UF, UF)
                };
                LF()
              })), yF, yF)
            };
          (0, EF.t)(LF, UF, UF)
        })), FF);
      return VF.optional = ZF(yF), yF
    }

    function NF() {
      return null !== VF
    }
  },
  10305: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => ZF
    });
    var EF = yF(3371);
    const VF = {
      bloxd_wasm: () => "3285a8eb0912c0076a6b42ffc998734a03d9b682521224b02e367a1f45824a1f",
      bloxd_wasm_client: () => "c56eaebf766e69fb08c622498d93dfc0a51d5a4cad10d7f6f375945ddb4e8da9",
      bloxd_wasm_workers: () => "c3113c3804619866e2b76efaebc42a3c82984faa1767cc3ccdb59a2c06bd87cd",
      bloxd_wasm_models: () => "4b31569f6dbd2b5943fd5e05124366f0410883f025c46c8162faad0a6fe8a536",
      bloxd_wasm_webgpu: () => "8963a5ae4256c1f8dd56c2d4d3de6c17fd41ba27d78224149eddda88bf661fcd",
      bloxd_wasm_webgl: () => "acd870c5ded36570958ed231bdb3a6ca6064b7545cdb3887c44bb15c44aef927",
      bloxd_wasm_webgl1: () => "a2005c5d2d56906c1ef0563aca9603c399fad972282492ca73293ea4d3edcb94",
      bloxd_wasm_replay: () => "ec97a06b4c2e50b42f466cfb4069260e106813bd266cdc5541a5b26d5e0c0270",
      bloxd_wasm_recorder: () => "44e7f0c496bf317caaa447449accdaec783812f89e5e5bccc212a4831cd0849a",
      bloxd_wasm_anim: () => "fa3f3e3dc0dfab9cf9ee49fc2bdbda1451fed373597c3f276615d2bca7279064",
      bloxd_wasm_textures: () => "6cee8e6e845176daeb89a8446ec0cf8f225d55bff57c7d50d4a9612da2244cb6",
      bloxd_wasm_shader_pack: () => "12fdc2a2dfbb1b95c79f2bd3255c979bd287ec8e04cc57a80553f995bf325942"
    };
    var UF = yF(7578);

    function ZF(FF, LF) {
      const yF = Object.prototype.hasOwnProperty.call(VF, FF) ? VF[FF]() : void 0;
      if (void 0 !== yF) return {
        sha256: yF,
        onMismatch: () => {
          (0, UF.p)(FF, LF)
        },
        onReloaded: () => {
          (0, UF.p)(FF, "reload")
        }
      };
      throw new EF.h(`${FF} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);