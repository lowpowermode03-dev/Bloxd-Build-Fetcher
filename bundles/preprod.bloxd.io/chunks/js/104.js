export const id = 104;
export const ids = [104];
export const modules = {
  7670: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => RF,
      e: () => VF,
      g: () => bG,
      h: () => CG,
      k: () => jF,
      l: () => LF,
      m: () => WG
    });
    var kV = FV(3374);
    const iV = Function.prototype.toString,
      lV = RegExp.prototype.exec,
      fV = Reflect.apply,
      KV = Function.prototype.call,
      yV = Function.prototype.apply,
      IV = Function.prototype.bind,
      dV = Object.defineProperty,
      XV = Uint8Array;
    let MV, LV;
    try {
      MV = globalThis.crypto, LV = void 0 === MV || null === MV ? void 0 : MV.getRandomValues
    } catch {}
    const jV = "bloxdBindApply";
    let RV;
    try {
      const VV = KV;
      dV(VV, jV, {
        __proto__: null,
        value: IV,
        configurable: !0
      });
      try {
        RV = VV[jV](yV)
      } finally {
        delete VV[jV]
      }
    } catch {}
    const eV = 16,
      gV = 256,
      YV = 0,
      wV = 1,
      oV = 2,
      OV = 3;
    let tV, qV = YV,
      AV = fV,
      TV = 0;

    function cV(VV, GV) {
      return VV === `function ${GV}() { [native code] }` || VV === `function ${GV}() {\n    [native code]\n}`
    }
    const pV = 0,
      aV = 1,
      BV = 2;
    let mV = pV;

    function DV(VV, GV, FV) {
      if (mV === BV && qV === wV && ! function() {
          const VV = tV;
          return TV >= gV && (AV(LV, MV, [VV]), TV = 0), VV[TV++] < 256 / eV
        }()) return function(VV, GV, FV) {
        return AV(VV, GV, FV ?? 0)
      }(...arguments);
      if (mV === pV || qV === oV) return fV(VV, GV, FV);
      let kV;
      mV = pV;
      try {
        qV === YV && (qV = OV, qV = function() {
          const VV = fV(iV, fV, []);
          if (cV(VV, "apply")) return oV;
          if (null === fV(lV, /\(\.\.\.arguments\)/, [VV]) && null === fV(lV, /^function\s*\(\.\.\.[\w$]+\)/, [VV])) return oV;
          if ("function" !== typeof RV || "function" !== typeof KV || "function" !== typeof yV || "function" !== typeof IV || "function" !== typeof dV || "function" !== typeof LV || "function" !== typeof XV || !cV(fV(iV, KV, []), "call") || !cV(fV(iV, yV, []), "apply") || !cV(fV(iV, IV, []), "bind") || !cV(fV(iV, dV, []), "defineProperty") || !cV(fV(iV, LV, []), "getRandomValues") || !cV(fV(iV, XV, []), "Uint8Array")) return oV;
          const GV = RV,
            FV = {},
            kV = function(VV) {
              return this === FV && VV === FV
            };
          try {
            if (!0 !== GV(kV, FV, [FV])) return oV;
            const VV = new XV(gV);
            GV(LV, MV, [VV]), tV = VV
          } catch {
            return oV
          }
          return AV = GV, wV
        }()), kV = fV(VV, GV, FV)
      } catch (jV) {
        throw qV = oV, jV
      }
      return mV = BV, kV
    }
    let CV = fV;

    function UV() {
      return (CV === fV ? 0 : 3) + mV
    }

    function JV() {
      const VV = UV();
      return CV = fV, VV
    }

    function EV(VV) {
      CV = VV >= 3 ? DV : fV, mV = VV % 3
    }
    const uV = Function.prototype.toString,
      rV = Object.getOwnPropertyDescriptor,
      ZV = Object.prototype.hasOwnProperty,
      WV = RegExp.prototype.exec,
      vV = TextEncoder.prototype.encodeInto,
      SV = String.prototype.startsWith,
      PV = Number.prototype.toString,
      HV = WeakMap.prototype.get,
      nV = WeakMap.prototype.set,
      xV = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
      sV = new TextEncoder,
      NV = new Uint8Array(1024),
      zV = 9999999,
      bV = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
      hV = new WeakMap;

    function QV(VV) {
      if ("function" !== typeof VV) return "#a0.0";
      const GV = CV(HV, hV, [VV]);
      if (void 0 !== GV) return GV;
      const FV = CV(uV, VV, []),
        kV = FV.length > zV ? zV : FV.length,
        iV = `#${function(VV,GV){const FV=CV(WV,xV,[GV]);if(null===FV)return"s";const kV=FV[1];if("ProxyObject"===kV)return"p";if(""!==kV)return CV(SV,kV,["bound "])?"b":"n";try{const GV=rV(VV,"name"),FV=void 0!==GV&&CV(ZV,GV,["value"])?GV.value:void 0;return"string"===typeof FV&&CV(SV,FV,["bound "])?"b":"p"}catch{return"p"}}(VV,FV)}${kV}.${function(VV){const{written:GV}=CV(vV,sV,[VV,NV]);let FV=2166136261;for(let kV=0;kV<GV;kV++)FV=(FV^NV[kV])>>>0,FV=FV+(FV<<1)+(FV<<4)+(FV<<7)+(FV<<8)+(FV<<24)>>>0;return CV(PV,FV,[36])}(FV)}`;
      return CV(nV, hV, [VV, iV]), iV
    }
    var VG = FV(3382);

    function GG(VV, GV) {
      return "load" === GV ? `wb:${VV}` : `wb:${VV}:${GV}`
    }

    function FG(VV) {
      if (VV.length < 2 || "w" !== VV[0] || "b" !== VV[1]) return null;
      if (2 === VV.length) return "load";
      if (3 === VV.length || ":" !== VV[2]) return null;
      let GV = 3;
      for (; GV < VV.length && ":" !== VV[GV];) GV++;
      return GV === VV.length ? "load" : kG(VV, GV + 1, "ahead") ? "ahead" : kG(VV, GV + 1, "reload") ? "reload" : "optional"
    }

    function kG(VV, GV, FV) {
      if (VV.length - GV !== FV.length) return !1;
      for (let kV = 0; kV < FV.length; kV++)
        if (VV[GV + kV] !== FV[kV]) return !1;
      return !0
    }

    function iG(VV) {
      return "load" === FG(VV)
    }
    const lG = Function.prototype.toString,
      fG = Object.getOwnPropertyDescriptor,
      KG = RegExp.prototype.exec,
      yG = Object.prototype.hasOwnProperty,
      IG = Set.prototype.has,
      dG = WeakMap.prototype.get,
      XG = WeakMap.prototype.set,
      MG = Reflect.get,
      LG = Object.getPrototypeOf,
      jG = Date.now,
      RG = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;

    function eG(VV, GV, FV) {
      return {
        code: VV,
        holder: GV,
        key: FV,
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        native: new RegExp(`^function (get )?${FV}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
      }
    }

    function gG() {
      return RG
    }
    const YG = RG?.Instance.prototype,
      wG = RG?.Memory.prototype;

    function oG() {
      return wG
    }
    let OG, tG;
    try {
      const VV = globalThis.crypto,
        GV = VV?.subtle;
      OG = VV ? LG(VV) : void 0, tG = GV ? LG(GV) : void 0
    } catch {}

    function qG(VV, GV) {
      for (let FV = VV; void 0 !== FV && null !== FV; FV = LG(FV)) {
        const VV = fG(FV, GV);
        if (VV) return VV
      }
    }
    const AG = [eG("in", gG, "instantiate", {
      tier: "weighted",
      onNamespace: !0
    }), eG("is", gG, "instantiateStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), eG("co", gG, "compile", {
      tier: "weighted",
      onNamespace: !0
    }), eG("cs", gG, "compileStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), eG("mo", gG, "Module", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), eG("it", gG, "Instance", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), eG("me", gG, "Memory", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), eG("ex", (function() {
      return YG
    }), "exports", {
      isGetter: !0,
      tier: "punished"
    }), eG("bu", oG, "buffer", {
      isGetter: !0,
      tier: "punished"
    }), eG("gr", oG, "grow", {
      tier: "punished"
    }), eG("rc", (function() {
      return "undefined" === typeof Response ? void 0 : Response.prototype
    }), "clone"), eG("cr", (function() {
      return globalThis
    }), "crypto", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), eG("su", (function() {
      return OG
    }), "subtle", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), eG("dg", (function() {
      return tG
    }), "digest", {
      tier: "punished",
      inSecureContext: !0
    })];

    function TG(VV) {
      let GV;
      try {
        const FV = MG(globalThis, VV);
        GV = "function" === typeof FV ? FV.prototype : void 0
      } catch {}
      return () => GV
    }

    function cG(VV, GV, FV) {
      return FV.map((FV => eG(VV, GV, FV)))
    }
    const pG = eG("rx", TG("HTMLCanvasElement"), "getContext"),
      aG = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
      BG = {
        webgpu: [...cG("gd", TG("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...cG("gq", TG("GPUQueue"), ["submit", "writeBuffer"]), ...cG("ge", TG("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...cG("gp", TG("GPURenderPassEncoder"), ["setPipeline", "setBindGroup", "draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect", "executeBundles"]), pG],
        webgl: [...cG("g2", TG("WebGL2RenderingContext"), [...aG, "drawArraysInstanced", "drawElementsInstanced"]), pG],
        webgl1: [...cG("g1", TG("WebGLRenderingContext"), aG), pG]
      };
    let mG = [];
    const DG = new WeakMap;

    function CG(VV, GV) {
      const FV = JV();
      try {
        CV(XG, DG, [VV, GV])
      } finally {
        EV(FV)
      }
    }

    function UG(VV) {
      try {
        const GV = XF(VV),
          FV = CV(dG, DG, [GV]);
        return QG(FV, VV) ? JG(VV, !0) : `${JG(VV,!1)}${QV(FV??GV)}`
      } catch {
        return `${JG(VV,!1)}${QV(void 0)}`
      }
    }

    function JG(VV, GV) {
      let {
        code: FV,
        key: kV
      } = VV;
      return `wh:${FV}${GV?"-dbg":""}:${kV}`
    }

    function EG(VV) {
      return Object.values(BG).flatMap((GV => GV.map((GV => JG(GV, VV)))))
    }
    const uG = new Set(EG(!0)),
      rG = new Set([...EG(!1), ...uG]),
      ZG = JG(pG, !1);

    function WG(VV) {
      mG = BG[VV]
    }

    function vG(VV) {
      return CV(IG, rG, [VV])
    }

    function SG(VV) {
      return new Set(AG.filter((GV => GV.tier === VV)).map((VV => `wh:${VV.code}`)))
    }
    const PG = SG("punished"),
      HG = !1,
      nG = new Set(VG.d),
      xG = SG("weighted");

    function sG(VV) {
      return CV(IG, xG, [VV])
    }

    function NG(VV) {
      return CV(IG, nG, [VV])
    }

    function zG(VV) {
      return iG(VV) || CV(IG, PG, [VV])
    }

    function bG(VV) {
      const GV = JV();
      try {
        return iG(VV) || HG && zG(VV)
      } finally {
        EV(GV)
      }
    }

    function hG(VV, GV) {
      let {
        isGetter: FV
      } = GV;
      const kV = fG(VV, FV ? "get" : "value");
      return void 0 === kV ? void 0 : kV.value
    }

    function QG(VV, GV) {
      let {
        isConstructor: FV,
        native: kV
      } = GV;
      return "function" === typeof VV && (!(!FV && CV(yG, VV, ["prototype"])) && null !== CV(KG, kV, [CV(lG, VV, [])]))
    }

    function VF(VV, GV) {
      return QG(VV, eG("", (() => {}), GV, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
        isConstructor: !0
      } : {}))
    }
    let GF = null,
      FF = null;
    const kF = {
      __proto__: null
    };
    let iF = 0,
      lF = null;
    const fF = 24,
      KF = 2e4;

    function yF() {
      try {
        return globalThis.WebAssembly === RG
      } catch {
        return !1
      }
    }

    function IF(VV) {
      try {
        return function(VV) {
          const {
            holder: GV,
            key: FV,
            onNamespace: kV,
            inSecureContext: iV
          } = VV, lV = GV(), fV = qG(lV, FV);
          if (!fV) return !(iV && !0 === globalThis.isSecureContext);
          const KV = hG(fV, VV);
          if (!QG(KV, VV)) return !1;
          if (kV) {
            const GV = globalThis.WebAssembly;
            if (GV !== lV && null !== GV && ("object" === typeof GV || "function" === typeof GV)) {
              const kV = MG(GV, FV);
              return kV === KV || void 0 === kV || QG(kV, VV)
            }
          }
          return !0
        }(VV)
      } catch {
        return !1
      }
    }

    function dF(VV) {
      const GV = `wh:${VV.code}`;
      if ("punished" === VV.tier) return GV;
      try {
        return `${GV}${QV(XF(VV))}`
      } catch {
        return `${GV}${QV(void 0)}`
      }
    }

    function XF(VV) {
      const GV = qG(VV.holder(), VV.key),
        FV = void 0 === GV ? void 0 : hG(GV, VV);
      return VV.onNamespace && !yF() && QG(FV, VV) ? MG(globalThis.WebAssembly, VV.key) : FV
    }

    function MF(VV) {
      if (zG(VV)) return 5;
      const GV = function(VV) {
        const GV = CV(WV, bV, [VV]);
        return null === GV ? VV : GV[1]
      }(VV);
      return sG(GV) ? 4 : NG(VV) ? 3 : vG(GV) ? function(VV) {
        return CV(IG, uG, [VV])
      }(GV) ? -1 : GV === ZG ? 0 : 1 : 2
    }

    function LF() {
      const VV = function() {
        const VV = UV();
        return qV === YV || qV === wV ? (CV = DV, mV = aV) : CV = fV, VV
      }();
      try {
        if (null === GF || !zG(GF)) {
          const VV = function() {
            if (void 0 === RG) return null;
            let VV = yF() ? null : "wh:wa";
            const GV = GV => {
              null !== GV && (null === VV || MF(GV) > MF(VV)) && (VV = GV)
            };
            for (let FV = 0; FV < AG.length; FV++) {
              const VV = AG[FV];
              void 0 === VV || IF(VV) || GV(dF(VV))
            }
            GV((0, VG.p)());
            for (let FV = 0; FV < mG.length; FV++) {
              const VV = mG[FV];
              void 0 === VV || IF(VV) || GV(UG(VV))
            }
            return VV
          }();
          (null === GF || null !== VV && MF(VV) > MF(GF)) && (GF = VV)
        }
      } finally {
        EV(VV)
      }
    }

    function jF(VV, GV) {
      if ("load" === GV) return void(FF ??= GG(VV, GV));
      const FV = GG(VV, GV);
      for (let kV = 0; kV < iF; kV++)
        if (kF[kV] === FV) return;
      iF < fF && (kF[iF++] = FV)
    }

    function RF() {
      let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if (null !== FF) return FF;
      if (VV && LF(), null !== GF) return GF;
      if (void 0 === RG) return "wn:unsupported";
      const GV = (0, kV.s)();
      return null === GV ? function(VV) {
        if (0 === iF) return null;
        if (VV || null === lF) {
          let VV = 0;
          try {
            VV = (jG() / KF | 0) % iF
          } catch {}
          lF = kF[VV] ?? kF[0]
        }
        return lF
      }(VV) : `wn:${GV}`
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);