export const id = 106;
export const ids = [106];
export const modules = {
  8333: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => ci,
      e: () => wi,
      g: () => nw,
      k: () => Ow,
      l: () => Ri,
      o: () => ti,
      s: () => xw
    });
    var pK = iK(4146);
    const aK = Function.prototype.toString,
      AK = RegExp.prototype.exec,
      XK = Reflect.apply,
      VK = Function.prototype.call,
      rK = Function.prototype.apply,
      QK = Function.prototype.bind,
      WK = Object.defineProperty,
      UK = Uint8Array;
    let vK, sK;
    try {
      vK = globalThis.crypto, sK = void 0 === vK || null === vK ? void 0 : vK.getRandomValues
    } catch {}
    const jK = "bloxdBindApply";
    let tK;
    try {
      const KK = VK;
      WK(KK, jK, {
        __proto__: null,
        value: QK,
        configurable: !0
      });
      try {
        tK = KK[jK](rK)
      } finally {
        delete KK[jK]
      }
    } catch {}
    const RK = 16,
      cK = 256,
      PK = 0,
      uK = 1,
      YK = 2,
      qK = 3;
    let gK, IK = PK,
      LK = XK,
      HK = 0;

    function hK(KK, wK) {
      return KK === `function ${wK}() { [native code] }` || KK === `function ${wK}() {\n    [native code]\n}`
    }
    const NK = 0,
      bK = 1,
      CK = 2;
    let DK = NK;

    function JK(KK, wK, iK) {
      if (DK === CK && IK === uK && ! function() {
          const KK = gK;
          return HK >= cK && (LK(sK, vK, [KK]), HK = 0), KK[HK++] < 256 / RK
        }()) return function(KK, wK, iK) {
        return LK(KK, wK, iK ?? 0)
      }(...arguments);
      if (DK === NK || IK === YK) return XK(KK, wK, iK);
      let pK;
      DK = NK;
      try {
        IK === PK && (IK = qK, IK = function() {
          const KK = XK(aK, XK, []);
          if (hK(KK, "apply")) return YK;
          if (null === XK(AK, /\(\.\.\.arguments\)/, [KK]) && null === XK(AK, /^function\s*\(\.\.\.[\w$]+\)/, [KK])) return YK;
          if ("function" !== typeof tK || "function" !== typeof VK || "function" !== typeof rK || "function" !== typeof QK || "function" !== typeof WK || "function" !== typeof sK || "function" !== typeof UK || !hK(XK(aK, VK, []), "call") || !hK(XK(aK, rK, []), "apply") || !hK(XK(aK, QK, []), "bind") || !hK(XK(aK, WK, []), "defineProperty") || !hK(XK(aK, sK, []), "getRandomValues") || !hK(XK(aK, UK, []), "Uint8Array")) return YK;
          const wK = tK,
            iK = {},
            pK = function(KK) {
              return this === iK && KK === iK
            };
          try {
            if (!0 !== wK(pK, iK, [iK])) return YK;
            const KK = new UK(cK);
            wK(sK, vK, [KK]), gK = KK
          } catch {
            return YK
          }
          return LK = wK, uK
        }()), pK = XK(KK, wK, iK)
      } catch (jK) {
        throw IK = YK, jK
      }
      return DK = CK, pK
    }
    let MK = XK;

    function OK() {
      return (MK === XK ? 0 : 3) + DK
    }

    function dK() {
      const KK = OK();
      return MK = XK, KK
    }

    function fK(KK) {
      MK = KK >= 3 ? JK : XK, DK = KK % 3
    }
    const eK = Function.prototype.toString,
      oK = Object.getOwnPropertyDescriptor,
      FK = Object.prototype.hasOwnProperty,
      ZK = RegExp.prototype.exec,
      xK = TextEncoder.prototype.encodeInto,
      yK = String.prototype.startsWith,
      zK = Number.prototype.toString,
      SK = WeakMap.prototype.get,
      mK = WeakMap.prototype.set,
      TK = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
      GK = new TextEncoder,
      EK = new Uint8Array(1024),
      kK = 9999999,
      lK = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
      nK = new WeakMap;

    function BK(KK) {
      if ("function" !== typeof KK) return "#a0.0";
      const wK = MK(SK, nK, [KK]);
      if (void 0 !== wK) return wK;
      const iK = MK(eK, KK, []),
        pK = iK.length > kK ? kK : iK.length,
        aK = `#${function(KK,wK){const iK=MK(ZK,TK,[wK]);if(null===iK)return"s";const pK=iK[1];if("ProxyObject"===pK)return"p";if(""!==pK)return MK(yK,pK,["bound "])?"b":"n";try{const wK=oK(KK,"name"),iK=void 0!==wK&&MK(FK,wK,["value"])?wK.value:void 0;return"string"===typeof iK&&MK(yK,iK,["bound "])?"b":"p"}catch{return"p"}}(KK,iK)}${pK}.${function(KK){const{written:wK}=MK(xK,GK,[KK,EK]);let iK=2166136261;for(let pK=0;pK<wK;pK++)iK=(iK^EK[pK])>>>0,iK=iK+(iK<<1)+(iK<<4)+(iK<<7)+(iK<<8)+(iK<<24)>>>0;return MK(zK,iK,[36])}(iK)}`;
      return MK(mK, nK, [KK, aK]), aK
    }
    var Kw = iK(4166);

    function ww(KK, wK) {
      return "load" === wK ? `wb:${KK}` : `wb:${KK}:${wK}`
    }

    function iw(KK) {
      if (KK.length < 2 || "w" !== KK[0] || "b" !== KK[1]) return null;
      if (2 === KK.length) return "load";
      if (3 === KK.length || ":" !== KK[2]) return null;
      let wK = 3;
      for (; wK < KK.length && ":" !== KK[wK];) wK++;
      return wK === KK.length ? "load" : pw(KK, wK + 1, "ahead") ? "ahead" : pw(KK, wK + 1, "reload") ? "reload" : "optional"
    }

    function pw(KK, wK, iK) {
      if (KK.length - wK !== iK.length) return !1;
      for (let pK = 0; pK < iK.length; pK++)
        if (KK[wK + pK] !== iK[pK]) return !1;
      return !0
    }

    function aw(KK) {
      return "load" === iw(KK)
    }
    const Aw = Function.prototype.toString,
      Xw = Object.getOwnPropertyDescriptor,
      Vw = RegExp.prototype.exec,
      rw = Object.prototype.hasOwnProperty,
      Qw = Set.prototype.has,
      Ww = WeakMap.prototype.get,
      Uw = WeakMap.prototype.set,
      vw = Reflect.get,
      sw = Object.getPrototypeOf,
      jw = Date.now,
      tw = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;

    function Rw(KK, wK, iK) {
      return {
        code: KK,
        holder: wK,
        key: iK,
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        native: new RegExp(`^function (get )?${iK}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
      }
    }

    function Pw() {
      return tw
    }
    const uw = tw?.Instance.prototype,
      Yw = tw?.Memory.prototype;

    function qw() {
      return Yw
    }
    let gw, Iw;
    try {
      const KK = globalThis.crypto,
        wK = KK?.subtle;
      gw = KK ? sw(KK) : void 0, Iw = wK ? sw(wK) : void 0
    } catch {}

    function Lw(KK, wK) {
      for (let iK = KK; void 0 !== iK && null !== iK; iK = sw(iK)) {
        const KK = Xw(iK, wK);
        if (KK) return KK
      }
    }
    const Hw = [Rw("in", Pw, "instantiate", {
      tier: "weighted",
      onNamespace: !0
    }), Rw("is", Pw, "instantiateStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), Rw("co", Pw, "compile", {
      tier: "weighted",
      onNamespace: !0
    }), Rw("cs", Pw, "compileStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), Rw("mo", Pw, "Module", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), Rw("it", Pw, "Instance", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), Rw("me", Pw, "Memory", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), Rw("ex", (function() {
      return uw
    }), "exports", {
      isGetter: !0,
      tier: "punished"
    }), Rw("bu", qw, "buffer", {
      isGetter: !0,
      tier: "punished"
    }), Rw("gr", qw, "grow", {
      tier: "punished"
    }), Rw("rc", (function() {
      return "undefined" === typeof Response ? void 0 : Response.prototype
    }), "clone"), Rw("cr", (function() {
      return globalThis
    }), "crypto", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), Rw("su", (function() {
      return gw
    }), "subtle", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), Rw("dg", (function() {
      return Iw
    }), "digest", {
      tier: "punished",
      inSecureContext: !0
    })];

    function hw(KK) {
      let wK;
      try {
        const iK = vw(globalThis, KK);
        wK = "function" === typeof iK ? iK.prototype : void 0
      } catch {}
      return () => wK
    }

    function Nw(KK, wK, iK) {
      return iK.map((iK => Rw(KK, wK, iK)))
    }
    const bw = Rw("rx", hw("HTMLCanvasElement"), "getContext"),
      Cw = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
      Dw = {
        webgpu: [...Nw("gd", hw("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...Nw("gq", hw("GPUQueue"), ["submit", "writeBuffer"]), ...Nw("ge", hw("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...Nw("gp", hw("GPURenderPassEncoder"), ["setPipeline", "setBindGroup", "draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect", "executeBundles"]), bw],
        webgl: [...Nw("g2", hw("WebGL2RenderingContext"), [...Cw, "drawArraysInstanced", "drawElementsInstanced"]), bw],
        webgl1: [...Nw("g1", hw("WebGLRenderingContext"), Cw), bw]
      };
    let Jw = [];
    const Mw = new WeakMap;

    function Ow(KK, wK) {
      const iK = dK();
      try {
        MK(Uw, Mw, [KK, wK])
      } finally {
        fK(iK)
      }
    }

    function dw(KK) {
      try {
        const wK = si(KK),
          iK = MK(Ww, Mw, [wK]);
        return Ki(iK, KK) ? fw(KK, !0) : `${fw(KK,!1)}${BK(iK??wK)}`
      } catch {
        return `${fw(KK,!1)}${BK(void 0)}`
      }
    }

    function fw(KK, wK) {
      let {
        code: iK,
        key: pK
      } = KK;
      return `wh:${iK}${wK?"-dbg":""}:${pK}`
    }

    function ew(KK) {
      return Object.values(Dw).flatMap((wK => wK.map((wK => fw(wK, KK)))))
    }
    const ow = new Set(ew(!0)),
      Fw = new Set([...ew(!1), ...ow]),
      Zw = fw(bw, !1);

    function xw(KK) {
      Jw = Dw[KK]
    }

    function yw(KK) {
      return MK(Qw, Fw, [KK])
    }

    function zw(KK) {
      return new Set(Hw.filter((wK => wK.tier === KK)).map((KK => `wh:${KK.code}`)))
    }
    const Sw = zw("punished"),
      mw = !1,
      Tw = new Set(Kw.d),
      Gw = zw("weighted");

    function Ew(KK) {
      return MK(Qw, Gw, [KK])
    }

    function kw(KK) {
      return MK(Qw, Tw, [KK])
    }

    function lw(KK) {
      return aw(KK) || MK(Qw, Sw, [KK])
    }

    function nw(KK) {
      const wK = dK();
      try {
        return aw(KK) || mw && lw(KK)
      } finally {
        fK(wK)
      }
    }

    function Bw(KK, wK) {
      let {
        isGetter: iK
      } = wK;
      const pK = Xw(KK, iK ? "get" : "value");
      return void 0 === pK ? void 0 : pK.value
    }

    function Ki(KK, wK) {
      let {
        isConstructor: iK,
        native: pK
      } = wK;
      return "function" === typeof KK && (!(!iK && MK(rw, KK, ["prototype"])) && null !== MK(Vw, pK, [MK(Aw, KK, [])]))
    }

    function wi(KK, wK) {
      return Ki(KK, Rw("", (() => {}), wK, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
        isConstructor: !0
      } : {}))
    }
    let ii = null,
      ai = null;
    const Ai = {
      __proto__: null
    };
    let Xi = 0,
      Vi = null;
    const ri = 24,
      Qi = 2e4;

    function Wi() {
      try {
        return globalThis.WebAssembly === tw
      } catch {
        return !1
      }
    }

    function Ui(KK) {
      try {
        return function(KK) {
          const {
            holder: wK,
            key: iK,
            onNamespace: pK,
            inSecureContext: aK
          } = KK, AK = wK(), XK = Lw(AK, iK);
          if (!XK) return !(aK && !0 === globalThis.isSecureContext);
          const VK = Bw(XK, KK);
          if (!Ki(VK, KK)) return !1;
          if (pK) {
            const wK = globalThis.WebAssembly;
            if (wK !== AK && null !== wK && ("object" === typeof wK || "function" === typeof wK)) {
              const pK = vw(wK, iK);
              return pK === VK || void 0 === pK || Ki(pK, KK)
            }
          }
          return !0
        }(KK)
      } catch {
        return !1
      }
    }

    function vi(KK) {
      const wK = `wh:${KK.code}`;
      if ("punished" === KK.tier) return wK;
      try {
        return `${wK}${BK(si(KK))}`
      } catch {
        return `${wK}${BK(void 0)}`
      }
    }

    function si(KK) {
      const wK = Lw(KK.holder(), KK.key),
        iK = void 0 === wK ? void 0 : Bw(wK, KK);
      return KK.onNamespace && !Wi() && Ki(iK, KK) ? vw(globalThis.WebAssembly, KK.key) : iK
    }

    function ji(KK) {
      if (lw(KK)) return 5;
      const wK = function(KK) {
        const wK = MK(ZK, lK, [KK]);
        return null === wK ? KK : wK[1]
      }(KK);
      return Ew(wK) ? 4 : kw(KK) ? 3 : yw(wK) ? function(KK) {
        return MK(Qw, ow, [KK])
      }(wK) ? -1 : wK === Zw ? 0 : 1 : 2
    }

    function ti() {
      const KK = function() {
        const KK = OK();
        return IK === PK || IK === uK ? (MK = JK, DK = bK) : MK = XK, KK
      }();
      try {
        if (null === ii || !lw(ii)) {
          const KK = function() {
            if (void 0 === tw) return null;
            let KK = Wi() ? null : "wh:wa";
            const wK = wK => {
              null !== wK && (null === KK || ji(wK) > ji(KK)) && (KK = wK)
            };
            for (let iK = 0; iK < Hw.length; iK++) {
              const KK = Hw[iK];
              void 0 === KK || Ui(KK) || wK(vi(KK))
            }
            wK((0, Kw.n)());
            for (let iK = 0; iK < Jw.length; iK++) {
              const KK = Jw[iK];
              void 0 === KK || Ui(KK) || wK(dw(KK))
            }
            return KK
          }();
          (null === ii || null !== KK && ji(KK) > ji(ii)) && (ii = KK)
        }
      } finally {
        fK(KK)
      }
    }

    function Ri(KK, wK) {
      if ("load" === wK) return void(ai ??= ww(KK, wK));
      const iK = ww(KK, wK);
      for (let pK = 0; pK < Xi; pK++)
        if (Ai[pK] === iK) return;
      Xi < ri && (Ai[Xi++] = iK)
    }

    function ci() {
      let KK = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if (null !== ai) return ai;
      if (KK && ti(), null !== ii) return ii;
      if (void 0 === tw) return "wn:unsupported";
      const wK = (0, pK.n)();
      return null === wK ? function(KK) {
        if (0 === Xi) return null;
        if (KK || null === Vi) {
          let KK = 0;
          try {
            KK = (jw() / Qi | 0) % Xi
          } catch {}
          Vi = Ai[KK] ?? Ai[0]
        }
        return Vi
      }(KK) : `wn:${wK}`
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);