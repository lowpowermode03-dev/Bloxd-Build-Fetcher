export const id = 104;
export const ids = [104];
export const modules = {
  7475: (II, LI, eI) => {
    eI.d(LI, {
      d: () => ce,
      f: () => Ie,
      j: () => bL,
      k: () => OL,
      o: () => ve,
      s: () => He,
      v: () => VL
    });
    var AI = eI(3261);
    const XI = Function.prototype.toString,
      aI = RegExp.prototype.exec,
      KI = Reflect.apply,
      SI = Function.prototype.call,
      fI = Function.prototype.apply,
      GI = Function.prototype.bind,
      uI = Object.defineProperty,
      yI = Uint8Array;
    let TI, HI;
    try {
      TI = globalThis.crypto, HI = void 0 === TI || null === TI ? void 0 : TI.getRandomValues
    } catch {}
    const vI = "bloxdBindApply";
    let cI;
    try {
      const II = SI;
      uI(II, vI, {
        __proto__: null,
        value: GI,
        configurable: !0
      });
      try {
        cI = II[vI](fI)
      } finally {
        delete II[vI]
      }
    } catch {}
    const JI = 16,
      BI = 256,
      hI = 0,
      pI = 1,
      zI = 2,
      dI = 3;
    let CI, wI = hI,
      mI = KI,
      UI = 0;

    function sI(II, LI) {
      return II === `function ${LI}() { [native code] }` || II === `function ${LI}() {\n    [native code]\n}`
    }
    const WI = 0,
      FI = 1,
      lI = 2;
    let nI = WI;

    function DI(II, LI, eI) {
      if (nI === lI && wI === pI && ! function() {
          const II = CI;
          return UI >= BI && (mI(HI, TI, [II]), UI = 0), II[UI++] < 256 / JI
        }()) return function(II, LI, eI) {
        return mI(II, LI, eI ?? 0)
      }(...arguments);
      if (nI === WI || wI === zI) return KI(II, LI, eI);
      let AI;
      nI = WI;
      try {
        wI === hI && (wI = dI, wI = function() {
          const II = KI(XI, KI, []);
          if (sI(II, "apply")) return zI;
          if (null === KI(aI, /\(\.\.\.arguments\)/, [II]) && null === KI(aI, /^function\s*\(\.\.\.[\w$]+\)/, [II])) return zI;
          if ("function" !== typeof cI || "function" !== typeof SI || "function" !== typeof fI || "function" !== typeof GI || "function" !== typeof uI || "function" !== typeof HI || "function" !== typeof yI || !sI(KI(XI, SI, []), "call") || !sI(KI(XI, fI, []), "apply") || !sI(KI(XI, GI, []), "bind") || !sI(KI(XI, uI, []), "defineProperty") || !sI(KI(XI, HI, []), "getRandomValues") || !sI(KI(XI, yI, []), "Uint8Array")) return zI;
          const LI = cI,
            eI = {},
            AI = function(II) {
              return this === eI && II === eI
            };
          try {
            if (!0 !== LI(AI, eI, [eI])) return zI;
            const II = new yI(BI);
            LI(HI, TI, [II]), CI = II
          } catch {
            return zI
          }
          return mI = LI, pI
        }()), AI = KI(II, LI, eI)
      } catch (vI) {
        throw wI = zI, vI
      }
      return nI = lI, AI
    }
    let OI = KI;

    function MI() {
      return (OI === KI ? 0 : 3) + nI
    }

    function NI() {
      const II = MI();
      return OI = KI, II
    }

    function ZI(II) {
      OI = II >= 3 ? DI : KI, nI = II % 3
    }
    const jI = Function.prototype.toString,
      QI = Object.getOwnPropertyDescriptor,
      iI = Object.prototype.hasOwnProperty,
      VI = RegExp.prototype.exec,
      EI = TextEncoder.prototype.encodeInto,
      xI = String.prototype.startsWith,
      YI = Number.prototype.toString,
      rI = WeakMap.prototype.get,
      RI = WeakMap.prototype.set,
      qI = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
      tI = new TextEncoder,
      gI = new Uint8Array(1024),
      PI = 9999999,
      bI = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
      kI = new WeakMap;

    function oI(II) {
      if ("function" !== typeof II) return "#a0.0";
      const LI = OI(rI, kI, [II]);
      if (void 0 !== LI) return LI;
      const eI = OI(jI, II, []),
        AI = eI.length > PI ? PI : eI.length,
        XI = `#${function(II,LI){const eI=OI(VI,qI,[LI]);if(null===eI)return"s";const AI=eI[1];if("ProxyObject"===AI)return"p";if(""!==AI)return OI(xI,AI,["bound "])?"b":"n";try{const LI=QI(II,"name"),eI=void 0!==LI&&OI(iI,LI,["value"])?LI.value:void 0;return"string"===typeof eI&&OI(xI,eI,["bound "])?"b":"p"}catch{return"p"}}(II,eI)}${AI}.${function(II){const{written:LI}=OI(EI,tI,[II,gI]);let eI=2166136261;for(let AI=0;AI<LI;AI++)eI=(eI^gI[AI])>>>0,eI=eI+(eI<<1)+(eI<<4)+(eI<<7)+(eI<<8)+(eI<<24)>>>0;return OI(YI,eI,[36])}(eI)}`;
      return OI(RI, kI, [II, XI]), XI
    }
    var IL = eI(3275);

    function LL(II, LI) {
      return "load" === LI ? `wb:${II}` : `wb:${II}:${LI}`
    }

    function eL(II) {
      if (II.length < 2 || "w" !== II[0] || "b" !== II[1]) return null;
      if (2 === II.length) return "load";
      if (3 === II.length || ":" !== II[2]) return null;
      let LI = 3;
      for (; LI < II.length && ":" !== II[LI];) LI++;
      return LI === II.length ? "load" : AL(II, LI + 1, "ahead") ? "ahead" : AL(II, LI + 1, "reload") ? "reload" : "optional"
    }

    function AL(II, LI, eI) {
      if (II.length - LI !== eI.length) return !1;
      for (let AI = 0; AI < eI.length; AI++)
        if (II[LI + AI] !== eI[AI]) return !1;
      return !0
    }

    function XL(II) {
      return "load" === eL(II)
    }
    const aL = Function.prototype.toString,
      KL = Object.getOwnPropertyDescriptor,
      SL = RegExp.prototype.exec,
      fL = Object.prototype.hasOwnProperty,
      GL = Set.prototype.has,
      uL = WeakMap.prototype.get,
      yL = WeakMap.prototype.set,
      TL = Reflect.get,
      HL = Object.getPrototypeOf,
      vL = Date.now,
      cL = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;

    function JL(II, LI, eI) {
      return {
        code: II,
        holder: LI,
        key: eI,
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        native: new RegExp(`^function (get )?${eI}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
      }
    }

    function BL() {
      return cL
    }
    const hL = cL?.Instance.prototype,
      pL = cL?.Memory.prototype;

    function zL() {
      return pL
    }
    let dL, CL;
    try {
      const II = globalThis.crypto,
        LI = II?.subtle;
      dL = II ? HL(II) : void 0, CL = LI ? HL(LI) : void 0
    } catch {}

    function wL(II, LI) {
      for (let eI = II; void 0 !== eI && null !== eI; eI = HL(eI)) {
        const II = KL(eI, LI);
        if (II) return II
      }
    }
    const mL = [JL("in", BL, "instantiate", {
      tier: "weighted",
      onNamespace: !0
    }), JL("is", BL, "instantiateStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), JL("co", BL, "compile", {
      tier: "weighted",
      onNamespace: !0
    }), JL("cs", BL, "compileStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), JL("mo", BL, "Module", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), JL("it", BL, "Instance", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), JL("me", BL, "Memory", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), JL("ex", (function() {
      return hL
    }), "exports", {
      isGetter: !0,
      tier: "punished"
    }), JL("bu", zL, "buffer", {
      isGetter: !0,
      tier: "punished"
    }), JL("gr", zL, "grow", {
      tier: "punished"
    }), JL("rc", (function() {
      return "undefined" === typeof Response ? void 0 : Response.prototype
    }), "clone"), JL("cr", (function() {
      return globalThis
    }), "crypto", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), JL("su", (function() {
      return dL
    }), "subtle", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), JL("dg", (function() {
      return CL
    }), "digest", {
      tier: "punished",
      inSecureContext: !0
    })];

    function UL(II) {
      let LI;
      try {
        const eI = TL(globalThis, II);
        LI = "function" === typeof eI ? eI.prototype : void 0
      } catch {}
      return () => LI
    }

    function sL(II, LI, eI) {
      return eI.map((eI => JL(II, LI, eI)))
    }
    const WL = JL("rx", UL("HTMLCanvasElement"), "getContext"),
      FL = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
      lL = {
        webgpu: [...sL("gd", UL("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...sL("gq", UL("GPUQueue"), ["submit", "writeBuffer"]), ...sL("ge", UL("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...sL("gp", UL("GPURenderPassEncoder"), ["setPipeline", "setBindGroup", "draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect", "executeBundles"]), WL],
        webgl: [...sL("g2", UL("WebGL2RenderingContext"), [...FL, "drawArraysInstanced", "drawElementsInstanced"]), WL],
        webgl1: [...sL("g1", UL("WebGLRenderingContext"), FL), WL]
      };
    let nL = [];
    const DL = new WeakMap;

    function OL(II, LI) {
      const eI = NI();
      try {
        OI(yL, DL, [II, LI])
      } finally {
        ZI(eI)
      }
    }

    function ML(II) {
      try {
        const LI = ye(II),
          eI = OI(uL, DL, [LI]);
        return oL(eI, II) ? NL(II, !0) : `${NL(II,!1)}${oI(eI??LI)}`
      } catch {
        return `${NL(II,!1)}${oI(void 0)}`
      }
    }

    function NL(II, LI) {
      let {
        code: eI,
        key: AI
      } = II;
      return `wh:${eI}${LI?"-dbg":""}:${AI}`
    }

    function ZL(II) {
      return Object.values(lL).flatMap((LI => LI.map((LI => NL(LI, II)))))
    }
    const jL = new Set(ZL(!0)),
      QL = new Set([...ZL(!1), ...jL]),
      iL = NL(WL, !1);

    function VL(II) {
      nL = lL[II]
    }

    function EL(II) {
      return OI(GL, QL, [II])
    }

    function xL(II) {
      return new Set(mL.filter((LI => LI.tier === II)).map((II => `wh:${II.code}`)))
    }
    const YL = xL("punished"),
      rL = !1,
      RL = new Set(IL.c),
      qL = xL("weighted");

    function tL(II) {
      return OI(GL, qL, [II])
    }

    function gL(II) {
      return OI(GL, RL, [II])
    }

    function PL(II) {
      return XL(II) || OI(GL, YL, [II])
    }

    function bL(II) {
      const LI = NI();
      try {
        return XL(II) || rL && PL(II)
      } finally {
        ZI(LI)
      }
    }

    function kL(II, LI) {
      let {
        isGetter: eI
      } = LI;
      const AI = KL(II, eI ? "get" : "value");
      return void 0 === AI ? void 0 : AI.value
    }

    function oL(II, LI) {
      let {
        isConstructor: eI,
        native: AI
      } = LI;
      return "function" === typeof II && (!(!eI && OI(fL, II, ["prototype"])) && null !== OI(SL, AI, [OI(aL, II, [])]))
    }

    function Ie(II, LI) {
      return oL(II, JL("", (() => {}), LI, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
        isConstructor: !0
      } : {}))
    }
    let Le = null,
      ee = null;
    const Ae = {
      __proto__: null
    };
    let Xe = 0,
      ae = null;
    const Ke = 24,
      Se = 2e4;

    function fe() {
      try {
        return globalThis.WebAssembly === cL
      } catch {
        return !1
      }
    }

    function Ge(II) {
      try {
        return function(II) {
          const {
            holder: LI,
            key: eI,
            onNamespace: AI,
            inSecureContext: XI
          } = II, aI = LI(), KI = wL(aI, eI);
          if (!KI) return !(XI && !0 === globalThis.isSecureContext);
          const SI = kL(KI, II);
          if (!oL(SI, II)) return !1;
          if (AI) {
            const LI = globalThis.WebAssembly;
            if (LI !== aI && null !== LI && ("object" === typeof LI || "function" === typeof LI)) {
              const AI = TL(LI, eI);
              return AI === SI || void 0 === AI || oL(AI, II)
            }
          }
          return !0
        }(II)
      } catch {
        return !1
      }
    }

    function ue(II) {
      const LI = `wh:${II.code}`;
      if ("punished" === II.tier) return LI;
      try {
        return `${LI}${oI(ye(II))}`
      } catch {
        return `${LI}${oI(void 0)}`
      }
    }

    function ye(II) {
      const LI = wL(II.holder(), II.key),
        eI = void 0 === LI ? void 0 : kL(LI, II);
      return II.onNamespace && !fe() && oL(eI, II) ? TL(globalThis.WebAssembly, II.key) : eI
    }

    function Te(II) {
      if (PL(II)) return 5;
      const LI = function(II) {
        const LI = OI(VI, bI, [II]);
        return null === LI ? II : LI[1]
      }(II);
      return tL(LI) ? 4 : gL(II) ? 3 : EL(LI) ? function(II) {
        return OI(GL, jL, [II])
      }(LI) ? -1 : LI === iL ? 0 : 1 : 2
    }

    function He() {
      const II = function() {
        const II = MI();
        return wI === hI || wI === pI ? (OI = DI, nI = FI) : OI = KI, II
      }();
      try {
        if (null === Le || !PL(Le)) {
          const II = function() {
            if (void 0 === cL) return null;
            let II = fe() ? null : "wh:wa";
            const LI = LI => {
              null !== LI && (null === II || Te(LI) > Te(II)) && (II = LI)
            };
            for (let eI = 0; eI < mL.length; eI++) {
              const II = mL[eI];
              void 0 === II || Ge(II) || LI(ue(II))
            }
            LI((0, IL.h)());
            for (let eI = 0; eI < nL.length; eI++) {
              const II = nL[eI];
              void 0 === II || Ge(II) || LI(ML(II))
            }
            return II
          }();
          (null === Le || null !== II && Te(II) > Te(Le)) && (Le = II)
        }
      } finally {
        ZI(II)
      }
    }

    function ve(II, LI) {
      if ("load" === LI) return void(ee ??= LL(II, LI));
      const eI = LL(II, LI);
      for (let AI = 0; AI < Xe; AI++)
        if (Ae[AI] === eI) return;
      Xe < Ke && (Ae[Xe++] = eI)
    }

    function ce() {
      let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if (null !== ee) return ee;
      if (II && He(), null !== Le) return Le;
      if (void 0 === cL) return "wn:unsupported";
      const LI = (0, AI.m)();
      return null === LI ? function(II) {
        if (0 === Xe) return null;
        if (II || null === ae) {
          let II = 0;
          try {
            II = (vL() / Se | 0) % Xe
          } catch {}
          ae = Ae[II] ?? Ae[0]
        }
        return ae
      }(II) : `wn:${LI}`
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);