export const id = 107;
export const ids = [107];
export const modules = {
  8427: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => Pa,
      h: () => ha,
      l: () => da,
      n: () => jp,
      r: () => Ra,
      t: () => la,
      u: () => op
    });
    var EU = aU(4231);
    const cU = Function.prototype.toString,
      XU = RegExp.prototype.exec,
      dU = Reflect.apply,
      HU = Function.prototype.call,
      sU = Function.prototype.apply,
      hU = Function.prototype.bind,
      DU = Object.defineProperty,
      vU = Uint8Array;
    let AU, nU;
    try {
      AU = globalThis.crypto, nU = void 0 === AU || null === AU ? void 0 : AU.getRandomValues
    } catch {}
    const MU = "bloxdBindApply";
    let KU;
    try {
      const UU = HU;
      DU(UU, MU, {
        __proto__: null,
        value: hU,
        configurable: !0
      });
      try {
        KU = UU[MU](sU)
      } finally {
        delete UU[MU]
      }
    } catch {}
    const VU = 16,
      bU = 256,
      CU = 0,
      rU = 1,
      TU = 2,
      fU = 3;
    let WU, qU = CU,
      lU = dU,
      RU = 0;

    function FU(UU, pU) {
      return UU === `function ${pU}() { [native code] }` || UU === `function ${pU}() {\n    [native code]\n}`
    }

    function PU() {
      const UU = dU(cU, dU, []);
      if (FU(UU, "apply")) return TU;
      if (null === dU(XU, /\(\.\.\.arguments\)/, [UU]) && null === dU(XU, /^function\s*\(\.\.\.[\w$]+\)/, [UU])) return TU;
      if ("function" !== typeof KU || "function" !== typeof HU || "function" !== typeof sU || "function" !== typeof hU || "function" !== typeof DU || "function" !== typeof nU || "function" !== typeof vU || !FU(dU(cU, HU, []), "call") || !FU(dU(cU, sU, []), "apply") || !FU(dU(cU, hU, []), "bind") || !FU(dU(cU, DU, []), "defineProperty") || !FU(dU(cU, nU, []), "getRandomValues") || !FU(dU(cU, vU, []), "Uint8Array")) return TU;
      const pU = KU,
        aU = {},
        EU = function(UU) {
          return this === aU && UU === aU
        };
      try {
        if (!0 !== pU(EU, aU, [aU])) return TU;
        const UU = new vU(bU);
        pU(nU, AU, [UU]), WU = UU
      } catch {
        return TU
      }
      return lU = pU, rU
    }

    function IU() {
      const UU = WU;
      return RU >= bU && (lU(nU, AU, [UU]), RU = 0), UU[RU++] < 256 / VU
    }
    const ZU = 0,
      xU = 1,
      zU = 2;
    let BU = ZU;

    function uU(UU, pU, aU) {
      if (BU === zU && qU === rU && !IU()) return YU(...arguments);
      if (BU === ZU || qU === TU) return dU(UU, pU, aU);
      let EU;
      BU = ZU;
      try {
        qU === CU && (qU = fU, qU = PU()), EU = dU(UU, pU, aU)
      } catch (cU) {
        throw qU = TU, cU
      }
      return BU = zU, EU
    }

    function YU(UU, pU, aU) {
      return lU(UU, pU, aU ?? 0)
    }
    let NU = dU;

    function LU() {
      return (NU === dU ? 0 : 3) + BU
    }

    function GU() {
      const UU = LU();
      return qU === CU || qU === rU ? (NU = uU, BU = xU) : NU = dU, UU
    }

    function SU() {
      const UU = LU();
      return NU = dU, UU
    }

    function iU(UU) {
      NU = UU >= 3 ? uU : dU, BU = UU % 3
    }
    const jU = Function.prototype.toString,
      eU = Object.getOwnPropertyDescriptor,
      QU = Object.prototype.hasOwnProperty,
      tU = RegExp.prototype.exec,
      JU = TextEncoder.prototype.encodeInto,
      yU = String.prototype.startsWith,
      kU = Number.prototype.toString,
      oU = WeakMap.prototype.get,
      gU = WeakMap.prototype.set,
      mU = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
      wU = new TextEncoder,
      OU = new Uint8Array(1024),
      Up = 9999999,
      pp = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
      ap = new WeakMap;

    function Ep(UU) {
      if ("function" !== typeof UU) return "#a0.0";
      const pU = NU(oU, ap, [UU]);
      if (void 0 !== pU) return pU;
      const aU = NU(jU, UU, []),
        EU = aU.length > Up ? Up : aU.length,
        cU = `#${Xp(UU,aU)}${EU}.${dp(aU)}`;
      return NU(gU, ap, [UU, cU]), cU
    }

    function cp(UU) {
      const pU = NU(tU, pp, [UU]);
      return null === pU ? UU : pU[1]
    }

    function Xp(UU, pU) {
      const aU = NU(tU, mU, [pU]);
      if (null === aU) return "s";
      const EU = aU[1];
      if ("ProxyObject" === EU) return "p";
      if ("" !== EU) return NU(yU, EU, ["bound "]) ? "b" : "n";
      try {
        const pU = eU(UU, "name"),
          aU = void 0 !== pU && NU(QU, pU, ["value"]) ? pU.value : void 0;
        return "string" === typeof aU && NU(yU, aU, ["bound "]) ? "b" : "p"
      } catch {
        return "p"
      }
    }

    function dp(UU) {
      const {
        written: pU
      } = NU(JU, wU, [UU, OU]);
      let aU = 2166136261;
      for (let EU = 0; EU < pU; EU++) aU = (aU ^ OU[EU]) >>> 0, aU = aU + (aU << 1) + (aU << 4) + (aU << 7) + (aU << 8) + (aU << 24) >>> 0;
      return NU(kU, aU, [36])
    }
    var Hp = aU(4245);

    function sp(UU, pU) {
      return "load" === pU ? `wb:${UU}` : `wb:${UU}:${pU}`
    }

    function hp(UU) {
      if (UU.length < 2 || "w" !== UU[0] || "b" !== UU[1]) return null;
      if (2 === UU.length) return "load";
      if (3 === UU.length || ":" !== UU[2]) return null;
      let pU = 3;
      for (; pU < UU.length && ":" !== UU[pU];) pU++;
      return pU === UU.length ? "load" : Dp(UU, pU + 1, "ahead") ? "ahead" : Dp(UU, pU + 1, "reload") ? "reload" : "optional"
    }

    function Dp(UU, pU, aU) {
      if (UU.length - pU !== aU.length) return !1;
      for (let EU = 0; EU < aU.length; EU++)
        if (UU[pU + EU] !== aU[EU]) return !1;
      return !0
    }

    function vp(UU) {
      return "load" === hp(UU)
    }
    const Ap = Function.prototype.toString,
      np = Object.getOwnPropertyDescriptor,
      Mp = RegExp.prototype.exec,
      Kp = Object.prototype.hasOwnProperty,
      Vp = Set.prototype.has,
      bp = WeakMap.prototype.get,
      Cp = WeakMap.prototype.set,
      rp = Reflect.get,
      Tp = Object.getPrototypeOf,
      fp = Date.now,
      Wp = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;

    function qp(UU, pU, aU) {
      return {
        code: UU,
        holder: pU,
        key: aU,
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        native: new RegExp(`^function (get )?${aU}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
      }
    }

    function lp() {
      return Wp
    }
    const Rp = Wp?.Instance.prototype,
      Fp = Wp?.Memory.prototype;

    function Pp() {
      return Fp
    }
    let Ip, Zp;
    try {
      const UU = globalThis.crypto,
        pU = UU?.subtle;
      Ip = UU ? Tp(UU) : void 0, Zp = pU ? Tp(pU) : void 0
    } catch {}

    function xp(UU, pU) {
      for (let aU = UU; void 0 !== aU && null !== aU; aU = Tp(aU)) {
        const UU = np(aU, pU);
        if (UU) return UU
      }
    }
    const zp = [qp("in", lp, "instantiate", {
      tier: "weighted",
      onNamespace: !0
    }), qp("is", lp, "instantiateStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), qp("co", lp, "compile", {
      tier: "weighted",
      onNamespace: !0
    }), qp("cs", lp, "compileStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), qp("mo", lp, "Module", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), qp("it", lp, "Instance", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), qp("me", lp, "Memory", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), qp("ex", (function() {
      return Rp
    }), "exports", {
      isGetter: !0,
      tier: "punished"
    }), qp("bu", Pp, "buffer", {
      isGetter: !0,
      tier: "punished"
    }), qp("gr", Pp, "grow", {
      tier: "punished"
    }), qp("rc", (function() {
      return "undefined" === typeof Response ? void 0 : Response.prototype
    }), "clone"), qp("cr", (function() {
      return globalThis
    }), "crypto", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), qp("su", (function() {
      return Ip
    }), "subtle", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), qp("dg", (function() {
      return Zp
    }), "digest", {
      tier: "punished",
      inSecureContext: !0
    })];

    function Bp(UU) {
      let pU;
      try {
        const aU = rp(globalThis, UU);
        pU = "function" === typeof aU ? aU.prototype : void 0
      } catch {}
      return () => pU
    }

    function Yp(UU, pU, aU) {
      return aU.map((aU => qp(UU, pU, aU)))
    }
    const Np = qp("rx", Bp("HTMLCanvasElement"), "getContext"),
      Lp = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
      Gp = {
        webgpu: [...Yp("gd", Bp("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...Yp("gq", Bp("GPUQueue"), ["submit", "writeBuffer"]), ...Yp("ge", Bp("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...Yp("gp", Bp("GPURenderPassEncoder"), ["setPipeline", "setBindGroup", "draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect", "executeBundles"]), Np],
        webgl: [...Yp("g2", Bp("WebGL2RenderingContext"), [...Lp, "drawArraysInstanced", "drawElementsInstanced"]), Np],
        webgl1: [...Yp("g1", Bp("WebGLRenderingContext"), Lp), Np]
      };
    let Sp = [];
    const ip = new WeakMap;

    function jp(UU, pU) {
      const aU = SU();
      try {
        NU(Cp, ip, [UU, pU])
      } finally {
        iU(aU)
      }
    }

    function ep(UU) {
      try {
        const pU = fa(UU),
          aU = NU(bp, ip, [pU]);
        return sa(aU, UU) ? Qp(UU, !0) : `${Qp(UU,!1)}${Ep(aU??pU)}`
      } catch {
        return `${Qp(UU,!1)}${Ep(void 0)}`
      }
    }

    function Qp(UU, pU) {
      let {
        code: aU,
        key: EU
      } = UU;
      return `wh:${aU}${pU?"-dbg":""}:${EU}`
    }

    function tp(UU) {
      return Object.values(Gp).flatMap((pU => pU.map((pU => Qp(pU, UU)))))
    }
    const Jp = new Set(tp(!0)),
      yp = new Set([...tp(!1), ...Jp]),
      kp = Qp(Np, !1);

    function op(UU) {
      Sp = Gp[UU]
    }

    function gp(UU) {
      return NU(Vp, yp, [UU])
    }

    function mp(UU) {
      return NU(Vp, Jp, [UU])
    }

    function wp(UU) {
      return new Set(zp.filter((pU => pU.tier === UU)).map((UU => `wh:${UU.code}`)))
    }
    const Op = wp("punished"),
      Ua = !1,
      pa = new Set(Hp.c),
      aa = wp("weighted");

    function Ea(UU) {
      return NU(Vp, aa, [UU])
    }

    function ca(UU) {
      return NU(Vp, pa, [UU])
    }

    function Xa(UU) {
      return vp(UU) || NU(Vp, Op, [UU])
    }

    function da(UU) {
      const pU = SU();
      try {
        return vp(UU) || Ua && Xa(UU)
      } finally {
        iU(pU)
      }
    }

    function Ha(UU, pU) {
      let {
        isGetter: aU
      } = pU;
      const EU = np(UU, aU ? "get" : "value");
      return void 0 === EU ? void 0 : EU.value
    }

    function sa(UU, pU) {
      let {
        isConstructor: aU,
        native: EU
      } = pU;
      return "function" === typeof UU && (!(!aU && NU(Kp, UU, ["prototype"])) && null !== NU(Mp, EU, [NU(Ap, UU, [])]))
    }

    function ha(UU, pU) {
      return sa(UU, qp("", (() => {}), pU, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
        isConstructor: !0
      } : {}))
    }

    function Da(UU) {
      const {
        holder: pU,
        key: aU,
        onNamespace: EU,
        inSecureContext: cU
      } = UU, XU = pU(), dU = xp(XU, aU);
      if (!dU) return !(cU && !0 === globalThis.isSecureContext);
      const HU = Ha(dU, UU);
      if (!sa(HU, UU)) return !1;
      if (EU) {
        const pU = globalThis.WebAssembly;
        if (pU !== XU && null !== pU && ("object" === typeof pU || "function" === typeof pU)) {
          const EU = rp(pU, aU);
          return EU === HU || void 0 === EU || sa(EU, UU)
        }
      }
      return !0
    }
    let va = null,
      Aa = null;
    const na = {
      __proto__: null
    };
    let Ma = 0,
      Ka = null;
    const Va = 24,
      ba = 2e4;

    function Ca() {
      try {
        return globalThis.WebAssembly === Wp
      } catch {
        return !1
      }
    }

    function ra(UU) {
      try {
        return Da(UU)
      } catch {
        return !1
      }
    }

    function Ta(UU) {
      const pU = `wh:${UU.code}`;
      if ("punished" === UU.tier) return pU;
      try {
        return `${pU}${Ep(fa(UU))}`
      } catch {
        return `${pU}${Ep(void 0)}`
      }
    }

    function fa(UU) {
      const pU = xp(UU.holder(), UU.key),
        aU = void 0 === pU ? void 0 : Ha(pU, UU);
      return UU.onNamespace && !Ca() && sa(aU, UU) ? rp(globalThis.WebAssembly, UU.key) : aU
    }

    function Wa() {
      if (void 0 === Wp) return null;
      let UU = Ca() ? null : "wh:wa";
      const pU = pU => {
        null !== pU && (null === UU || qa(pU) > qa(UU)) && (UU = pU)
      };
      for (let aU = 0; aU < zp.length; aU++) {
        const UU = zp[aU];
        void 0 === UU || ra(UU) || pU(Ta(UU))
      }
      pU((0, Hp.m)());
      for (let aU = 0; aU < Sp.length; aU++) {
        const UU = Sp[aU];
        void 0 === UU || ra(UU) || pU(ep(UU))
      }
      return UU
    }

    function qa(UU) {
      if (Xa(UU)) return 5;
      const pU = cp(UU);
      return Ea(pU) ? 4 : ca(UU) ? 3 : gp(pU) ? mp(pU) ? -1 : pU === kp ? 0 : 1 : 2
    }

    function la() {
      const UU = GU();
      try {
        if (null === va || !Xa(va)) {
          const UU = Wa();
          (null === va || null !== UU && qa(UU) > qa(va)) && (va = UU)
        }
      } finally {
        iU(UU)
      }
    }

    function Ra(UU, pU) {
      if ("load" === pU) return void(Aa ??= sp(UU, pU));
      const aU = sp(UU, pU);
      for (let EU = 0; EU < Ma; EU++)
        if (na[EU] === aU) return;
      Ma < Va && (na[Ma++] = aU)
    }

    function Fa(UU) {
      if (0 === Ma) return null;
      if (UU || null === Ka) {
        let UU = 0;
        try {
          UU = (fp() / ba | 0) % Ma
        } catch {}
        Ka = na[UU] ?? na[0]
      }
      return Ka
    }

    function Pa() {
      let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if (null !== Aa) return Aa;
      if (UU && la(), null !== va) return va;
      if (void 0 === Wp) return "wn:unsupported";
      const pU = (0, EU.l)();
      return null === pU ? Fa(UU) : `wn:${pU}`
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);