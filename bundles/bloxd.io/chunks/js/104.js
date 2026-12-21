export const id = 104;
export const ids = [104];
export const modules = {
  7630: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => AX,
      d: () => mX,
      f: () => am,
      j: () => Bm,
      m: () => eX,
      q: () => MX,
      u: () => Fm
    });
    var uE = XE(3369);
    const OE = Function.prototype.toString,
      pE = RegExp.prototype.exec,
      lE = Reflect.apply,
      UE = Function.prototype.call,
      DE = Function.prototype.apply,
      qE = Function.prototype.bind,
      CE = Object.defineProperty,
      IE = Uint8Array;
    let cE, LE;
    try {
      cE = globalThis.crypto, LE = void 0 === cE || null === cE ? void 0 : cE.getRandomValues
    } catch {}
    const ME = "bloxdBindApply";
    let eE;
    try {
      const EE = UE;
      CE(EE, ME, {
        __proto__: null,
        value: qE,
        configurable: !0
      });
      try {
        eE = EE[ME](DE)
      } finally {
        delete EE[ME]
      }
    } catch {}
    const AE = 16,
      PE = 256,
      oE = 0,
      JE = 1,
      TE = 2,
      yE = 3;
    let bE, HE = oE,
      hE = lE,
      jE = 0;

    function zE(EE, mE) {
      return EE === `function ${mE}() { [native code] }` || EE === `function ${mE}() {\n    [native code]\n}`
    }
    const QE = 0,
      SE = 1,
      iE = 2;
    let sE = QE;

    function RE(EE, mE, XE) {
      if (sE === iE && HE === JE && ! function() {
          const EE = bE;
          return jE >= PE && (hE(LE, cE, [EE]), jE = 0), EE[jE++] < 256 / AE
        }()) return function(EE, mE, XE) {
        return hE(EE, mE, XE ?? 0)
      }(...arguments);
      if (sE === QE || HE === TE) return lE(EE, mE, XE);
      let uE;
      sE = QE;
      try {
        HE === oE && (HE = yE, HE = function() {
          const EE = lE(OE, lE, []);
          if (zE(EE, "apply")) return TE;
          if (null === lE(pE, /\(\.\.\.arguments\)/, [EE]) && null === lE(pE, /^function\s*\(\.\.\.[\w$]+\)/, [EE])) return TE;
          if ("function" !== typeof eE || "function" !== typeof UE || "function" !== typeof DE || "function" !== typeof qE || "function" !== typeof CE || "function" !== typeof LE || "function" !== typeof IE || !zE(lE(OE, UE, []), "call") || !zE(lE(OE, DE, []), "apply") || !zE(lE(OE, qE, []), "bind") || !zE(lE(OE, CE, []), "defineProperty") || !zE(lE(OE, LE, []), "getRandomValues") || !zE(lE(OE, IE, []), "Uint8Array")) return TE;
          const mE = eE,
            XE = {},
            uE = function(EE) {
              return this === XE && EE === XE
            };
          try {
            if (!0 !== mE(uE, XE, [XE])) return TE;
            const EE = new IE(PE);
            mE(LE, cE, [EE]), bE = EE
          } catch {
            return TE
          }
          return hE = mE, JE
        }()), uE = lE(EE, mE, XE)
      } catch (ME) {
        throw HE = TE, ME
      }
      return sE = iE, uE
    }
    let BE = lE;

    function fE() {
      return (BE === lE ? 0 : 3) + sE
    }

    function KE() {
      const EE = fE();
      return BE = lE, EE
    }

    function gE(EE) {
      BE = EE >= 3 ? RE : lE, sE = EE % 3
    }
    const WE = Function.prototype.toString,
      xE = Object.getOwnPropertyDescriptor,
      NE = Object.prototype.hasOwnProperty,
      FE = RegExp.prototype.exec,
      wE = TextEncoder.prototype.encodeInto,
      GE = String.prototype.startsWith,
      vE = Number.prototype.toString,
      nE = WeakMap.prototype.get,
      VE = WeakMap.prototype.set,
      YE = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
      kE = new TextEncoder,
      rE = new Uint8Array(1024),
      ZE = 9999999,
      dE = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
      aE = new WeakMap;

    function tE(EE) {
      if ("function" !== typeof EE) return "#a0.0";
      const mE = BE(nE, aE, [EE]);
      if (void 0 !== mE) return mE;
      const XE = BE(WE, EE, []),
        uE = XE.length > ZE ? ZE : XE.length,
        OE = `#${function(EE,mE){const XE=BE(FE,YE,[mE]);if(null===XE)return"s";const uE=XE[1];if("ProxyObject"===uE)return"p";if(""!==uE)return BE(GE,uE,["bound "])?"b":"n";try{const mE=xE(EE,"name"),XE=void 0!==mE&&BE(NE,mE,["value"])?mE.value:void 0;return"string"===typeof XE&&BE(GE,XE,["bound "])?"b":"p"}catch{return"p"}}(EE,XE)}${uE}.${function(EE){const{written:mE}=BE(wE,kE,[EE,rE]);let XE=2166136261;for(let uE=0;uE<mE;uE++)XE=(XE^rE[uE])>>>0,XE=XE+(XE<<1)+(XE<<4)+(XE<<7)+(XE<<8)+(XE<<24)>>>0;return BE(vE,XE,[36])}(XE)}`;
      return BE(VE, aE, [EE, OE]), OE
    }
    var Em = XE(3387);

    function mm(EE, mE) {
      return "load" === mE ? `wb:${EE}` : `wb:${EE}:${mE}`
    }

    function Xm(EE) {
      if (EE.length < 2 || "w" !== EE[0] || "b" !== EE[1]) return null;
      if (2 === EE.length) return "load";
      if (3 === EE.length || ":" !== EE[2]) return null;
      let mE = 3;
      for (; mE < EE.length && ":" !== EE[mE];) mE++;
      return mE === EE.length ? "load" : um(EE, mE + 1, "ahead") ? "ahead" : um(EE, mE + 1, "reload") ? "reload" : "optional"
    }

    function um(EE, mE, XE) {
      if (EE.length - mE !== XE.length) return !1;
      for (let uE = 0; uE < XE.length; uE++)
        if (EE[mE + uE] !== XE[uE]) return !1;
      return !0
    }

    function Om(EE) {
      return "load" === Xm(EE)
    }
    const pm = Function.prototype.toString,
      lm = Object.getOwnPropertyDescriptor,
      Um = RegExp.prototype.exec,
      Dm = Object.prototype.hasOwnProperty,
      qm = Set.prototype.has,
      Cm = WeakMap.prototype.get,
      Im = WeakMap.prototype.set,
      cm = Reflect.get,
      Lm = Object.getPrototypeOf,
      Mm = Date.now,
      em = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;

    function Am(EE, mE, XE) {
      return {
        code: EE,
        holder: mE,
        key: XE,
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        native: new RegExp(`^function (get )?${XE}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
      }
    }

    function Pm() {
      return em
    }
    const om = em?.Instance.prototype,
      Jm = em?.Memory.prototype;

    function Tm() {
      return Jm
    }
    let ym, bm;
    try {
      const EE = globalThis.crypto,
        mE = EE?.subtle;
      ym = EE ? Lm(EE) : void 0, bm = mE ? Lm(mE) : void 0
    } catch {}

    function Hm(EE, mE) {
      for (let XE = EE; void 0 !== XE && null !== XE; XE = Lm(XE)) {
        const EE = lm(XE, mE);
        if (EE) return EE
      }
    }
    const hm = [Am("in", Pm, "instantiate", {
      tier: "weighted",
      onNamespace: !0
    }), Am("is", Pm, "instantiateStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), Am("co", Pm, "compile", {
      tier: "weighted",
      onNamespace: !0
    }), Am("cs", Pm, "compileStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), Am("mo", Pm, "Module", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), Am("it", Pm, "Instance", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), Am("me", Pm, "Memory", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), Am("ex", (function() {
      return om
    }), "exports", {
      isGetter: !0,
      tier: "punished"
    }), Am("bu", Tm, "buffer", {
      isGetter: !0,
      tier: "punished"
    }), Am("gr", Tm, "grow", {
      tier: "punished"
    }), Am("rc", (function() {
      return "undefined" === typeof Response ? void 0 : Response.prototype
    }), "clone"), Am("cr", (function() {
      return globalThis
    }), "crypto", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), Am("su", (function() {
      return ym
    }), "subtle", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), Am("dg", (function() {
      return bm
    }), "digest", {
      tier: "punished",
      inSecureContext: !0
    })];

    function jm(EE) {
      let mE;
      try {
        const XE = cm(globalThis, EE);
        mE = "function" === typeof XE ? XE.prototype : void 0
      } catch {}
      return () => mE
    }

    function zm(EE, mE, XE) {
      return XE.map((XE => Am(EE, mE, XE)))
    }
    const Qm = Am("rx", jm("HTMLCanvasElement"), "getContext"),
      Sm = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
      im = {
        webgpu: [...zm("gd", jm("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...zm("gq", jm("GPUQueue"), ["submit", "writeBuffer"]), ...zm("ge", jm("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...zm("gp", jm("GPURenderPassEncoder"), ["setPipeline", "setBindGroup", "draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect", "executeBundles"]), Qm],
        webgl: [...zm("g2", jm("WebGL2RenderingContext"), [...Sm, "drawArraysInstanced", "drawElementsInstanced"]), Qm],
        webgl1: [...zm("g1", jm("WebGLRenderingContext"), Sm), Qm]
      };
    let sm = [];
    const Rm = new WeakMap;

    function Bm(EE, mE) {
      const XE = KE();
      try {
        BE(Im, Rm, [EE, mE])
      } finally {
        gE(XE)
      }
    }

    function fm(EE) {
      try {
        const mE = cX(EE),
          XE = BE(Cm, Rm, [mE]);
        return EX(XE, EE) ? Km(EE, !0) : `${Km(EE,!1)}${tE(XE??mE)}`
      } catch {
        return `${Km(EE,!1)}${tE(void 0)}`
      }
    }

    function Km(EE, mE) {
      let {
        code: XE,
        key: uE
      } = EE;
      return `wh:${XE}${mE?"-dbg":""}:${uE}`
    }

    function gm(EE) {
      return Object.values(im).flatMap((mE => mE.map((mE => Km(mE, EE)))))
    }
    const Wm = new Set(gm(!0)),
      xm = new Set([...gm(!1), ...Wm]),
      Nm = Km(Qm, !1);

    function Fm(EE) {
      sm = im[EE]
    }

    function wm(EE) {
      return BE(qm, xm, [EE])
    }

    function Gm(EE) {
      return new Set(hm.filter((mE => mE.tier === EE)).map((EE => `wh:${EE.code}`)))
    }
    const nm = Gm("punished"),
      Vm = !1,
      Ym = new Set(Em.d),
      km = Gm("weighted");

    function rm(EE) {
      return BE(qm, km, [EE])
    }

    function Zm(EE) {
      return BE(qm, Ym, [EE])
    }

    function dm(EE) {
      return Om(EE) || BE(qm, nm, [EE])
    }

    function am(EE) {
      const mE = KE();
      try {
        return Om(EE) || Vm && dm(EE)
      } finally {
        gE(mE)
      }
    }

    function tm(EE, mE) {
      let {
        isGetter: XE
      } = mE;
      const uE = lm(EE, XE ? "get" : "value");
      return void 0 === uE ? void 0 : uE.value
    }

    function EX(EE, mE) {
      let {
        isConstructor: XE,
        native: uE
      } = mE;
      return "function" === typeof EE && (!(!XE && BE(Dm, EE, ["prototype"])) && null !== BE(Um, uE, [BE(pm, EE, [])]))
    }

    function mX(EE, mE) {
      return EX(EE, Am("", (() => {}), mE, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
        isConstructor: !0
      } : {}))
    }
    let XX = null,
      uX = null;
    const OX = {
      __proto__: null
    };
    let pX = 0,
      lX = null;
    const UX = 24,
      DX = 2e4;

    function qX() {
      try {
        return globalThis.WebAssembly === em
      } catch {
        return !1
      }
    }

    function CX(EE) {
      try {
        return function(EE) {
          const {
            holder: mE,
            key: XE,
            onNamespace: uE,
            inSecureContext: OE
          } = EE, pE = mE(), lE = Hm(pE, XE);
          if (!lE) return !(OE && !0 === globalThis.isSecureContext);
          const UE = tm(lE, EE);
          if (!EX(UE, EE)) return !1;
          if (uE) {
            const mE = globalThis.WebAssembly;
            if (mE !== pE && null !== mE && ("object" === typeof mE || "function" === typeof mE)) {
              const uE = cm(mE, XE);
              return uE === UE || void 0 === uE || EX(uE, EE)
            }
          }
          return !0
        }(EE)
      } catch {
        return !1
      }
    }

    function IX(EE) {
      const mE = `wh:${EE.code}`;
      if ("punished" === EE.tier) return mE;
      try {
        return `${mE}${tE(cX(EE))}`
      } catch {
        return `${mE}${tE(void 0)}`
      }
    }

    function cX(EE) {
      const mE = Hm(EE.holder(), EE.key),
        XE = void 0 === mE ? void 0 : tm(mE, EE);
      return EE.onNamespace && !qX() && EX(XE, EE) ? cm(globalThis.WebAssembly, EE.key) : XE
    }

    function LX(EE) {
      if (dm(EE)) return 5;
      const mE = function(EE) {
        const mE = BE(FE, dE, [EE]);
        return null === mE ? EE : mE[1]
      }(EE);
      return rm(mE) ? 4 : Zm(EE) ? 3 : wm(mE) ? function(EE) {
        return BE(qm, Wm, [EE])
      }(mE) ? -1 : mE === Nm ? 0 : 1 : 2
    }

    function MX() {
      const EE = function() {
        const EE = fE();
        return HE === oE || HE === JE ? (BE = RE, sE = SE) : BE = lE, EE
      }();
      try {
        if (null === XX || !dm(XX)) {
          const EE = function() {
            if (void 0 === em) return null;
            let EE = qX() ? null : "wh:wa";
            const mE = mE => {
              null !== mE && (null === EE || LX(mE) > LX(EE)) && (EE = mE)
            };
            for (let XE = 0; XE < hm.length; XE++) {
              const EE = hm[XE];
              void 0 === EE || CX(EE) || mE(IX(EE))
            }
            mE((0, Em.m)());
            for (let XE = 0; XE < sm.length; XE++) {
              const EE = sm[XE];
              void 0 === EE || CX(EE) || mE(fm(EE))
            }
            return EE
          }();
          (null === XX || null !== EE && LX(EE) > LX(XX)) && (XX = EE)
        }
      } finally {
        gE(EE)
      }
    }

    function eX(EE, mE) {
      if ("load" === mE) return void(uX ??= mm(EE, mE));
      const XE = mm(EE, mE);
      for (let uE = 0; uE < pX; uE++)
        if (OX[uE] === XE) return;
      pX < UX && (OX[pX++] = XE)
    }

    function AX() {
      let EE = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if (null !== uX) return uX;
      if (EE && MX(), null !== XX) return XX;
      if (void 0 === em) return "wn:unsupported";
      const mE = (0, uE.q)();
      return null === mE ? function(EE) {
        if (0 === pX) return null;
        if (EE || null === lX) {
          let EE = 0;
          try {
            EE = (Mm() / DX | 0) % pX
          } catch {}
          lX = OX[EE] ?? OX[0]
        }
        return lX
      }(EE) : `wn:${mE}`
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);