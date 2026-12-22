export const id = 104;
export const ids = [104];
export const modules = {
  7578: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => Gy,
      h: () => Fy,
      l: () => TL,
      m: () => IL,
      p: () => Jy,
      q: () => Cy,
      r: () => zL
    });
    var EF = yF(3363);
    const VF = Function.prototype.toString,
      UF = RegExp.prototype.exec,
      ZF = Reflect.apply,
      pF = Function.prototype.call,
      uF = Function.prototype.apply,
      HF = Function.prototype.bind,
      NF = Object.defineProperty,
      rF = Uint8Array;
    let AF, CF;
    try {
      AF = globalThis.crypto, CF = void 0 === AF || null === AF ? void 0 : AF.getRandomValues
    } catch {}
    const JF = "bloxdBindApply";
    let GF;
    try {
      const FF = pF;
      NF(FF, JF, {
        __proto__: null,
        value: HF,
        configurable: !0
      });
      try {
        GF = FF[JF](uF)
      } finally {
        delete FF[JF]
      }
    } catch {}
    const eF = 16,
      bF = 256,
      vF = 0,
      QF = 1,
      MF = 2,
      wF = 3;
    let aF, RF = vF,
      qF = ZF,
      gF = 0;

    function fF(FF, LF) {
      return FF === `function ${LF}() { [native code] }` || FF === `function ${LF}() {\n    [native code]\n}`
    }
    const tF = 0,
      XF = 1,
      kF = 2;
    let PF = tF;

    function nF(FF, LF, yF) {
      if (PF === kF && RF === QF && ! function() {
          const FF = aF;
          return gF >= bF && (qF(CF, AF, [FF]), gF = 0), FF[gF++] < 256 / eF
        }()) return function(FF, LF, yF) {
        return qF(FF, LF, yF ?? 0)
      }(...arguments);
      if (PF === tF || RF === MF) return ZF(FF, LF, yF);
      let EF;
      PF = tF;
      try {
        RF === vF && (RF = wF, RF = function() {
          const FF = ZF(VF, ZF, []);
          if (fF(FF, "apply")) return MF;
          if (null === ZF(UF, /\(\.\.\.arguments\)/, [FF]) && null === ZF(UF, /^function\s*\(\.\.\.[\w$]+\)/, [FF])) return MF;
          if ("function" !== typeof GF || "function" !== typeof pF || "function" !== typeof uF || "function" !== typeof HF || "function" !== typeof NF || "function" !== typeof CF || "function" !== typeof rF || !fF(ZF(VF, pF, []), "call") || !fF(ZF(VF, uF, []), "apply") || !fF(ZF(VF, HF, []), "bind") || !fF(ZF(VF, NF, []), "defineProperty") || !fF(ZF(VF, CF, []), "getRandomValues") || !fF(ZF(VF, rF, []), "Uint8Array")) return MF;
          const LF = GF,
            yF = {},
            EF = function(FF) {
              return this === yF && FF === yF
            };
          try {
            if (!0 !== LF(EF, yF, [yF])) return MF;
            const FF = new rF(bF);
            LF(CF, AF, [FF]), aF = FF
          } catch {
            return MF
          }
          return qF = LF, QF
        }()), EF = ZF(FF, LF, yF)
      } catch (JF) {
        throw RF = MF, JF
      }
      return PF = kF, EF
    }
    let IF = ZF;

    function DF() {
      return (IF === ZF ? 0 : 3) + PF
    }

    function WF() {
      const FF = DF();
      return IF = ZF, FF
    }

    function KF(FF) {
      IF = FF >= 3 ? nF : ZF, PF = FF % 3
    }
    const cF = Function.prototype.toString,
      mF = Object.getOwnPropertyDescriptor,
      hF = Object.prototype.hasOwnProperty,
      zF = RegExp.prototype.exec,
      BF = TextEncoder.prototype.encodeInto,
      oF = String.prototype.startsWith,
      sF = Number.prototype.toString,
      SF = WeakMap.prototype.get,
      lF = WeakMap.prototype.set,
      OF = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
      jF = new TextEncoder,
      YF = new Uint8Array(1024),
      xF = 9999999,
      TF = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
      iF = new WeakMap;

    function dF(FF) {
      if ("function" !== typeof FF) return "#a0.0";
      const LF = IF(SF, iF, [FF]);
      if (void 0 !== LF) return LF;
      const yF = IF(cF, FF, []),
        EF = yF.length > xF ? xF : yF.length,
        VF = `#${function(FF,LF){const yF=IF(zF,OF,[LF]);if(null===yF)return"s";const EF=yF[1];if("ProxyObject"===EF)return"p";if(""!==EF)return IF(oF,EF,["bound "])?"b":"n";try{const LF=mF(FF,"name"),yF=void 0!==LF&&IF(hF,LF,["value"])?LF.value:void 0;return"string"===typeof yF&&IF(oF,yF,["bound "])?"b":"p"}catch{return"p"}}(FF,yF)}${EF}.${function(FF){const{written:LF}=IF(BF,jF,[FF,YF]);let yF=2166136261;for(let EF=0;EF<LF;EF++)yF=(yF^YF[EF])>>>0,yF=yF+(yF<<1)+(yF<<4)+(yF<<7)+(yF<<8)+(yF<<24)>>>0;return IF(sF,yF,[36])}(yF)}`;
      return IF(lF, iF, [FF, VF]), VF
    }
    var FL = yF(3380);

    function LL(FF, LF) {
      return "load" === LF ? `wb:${FF}` : `wb:${FF}:${LF}`
    }

    function yL(FF) {
      if (FF.length < 2 || "w" !== FF[0] || "b" !== FF[1]) return null;
      if (2 === FF.length) return "load";
      if (3 === FF.length || ":" !== FF[2]) return null;
      let LF = 3;
      for (; LF < FF.length && ":" !== FF[LF];) LF++;
      return LF === FF.length ? "load" : EL(FF, LF + 1, "ahead") ? "ahead" : EL(FF, LF + 1, "reload") ? "reload" : "optional"
    }

    function EL(FF, LF, yF) {
      if (FF.length - LF !== yF.length) return !1;
      for (let EF = 0; EF < yF.length; EF++)
        if (FF[LF + EF] !== yF[EF]) return !1;
      return !0
    }

    function VL(FF) {
      return "load" === yL(FF)
    }
    const UL = Function.prototype.toString,
      ZL = Object.getOwnPropertyDescriptor,
      pL = RegExp.prototype.exec,
      uL = Object.prototype.hasOwnProperty,
      HL = Set.prototype.has,
      NL = WeakMap.prototype.get,
      rL = WeakMap.prototype.set,
      AL = Reflect.get,
      CL = Object.getPrototypeOf,
      JL = Date.now,
      GL = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;

    function eL(FF, LF, yF) {
      return {
        code: FF,
        holder: LF,
        key: yF,
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        native: new RegExp(`^function (get )?${yF}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
      }
    }

    function bL() {
      return GL
    }
    const vL = GL?.Instance.prototype,
      QL = GL?.Memory.prototype;

    function ML() {
      return QL
    }
    let wL, aL;
    try {
      const FF = globalThis.crypto,
        LF = FF?.subtle;
      wL = FF ? CL(FF) : void 0, aL = LF ? CL(LF) : void 0
    } catch {}

    function RL(FF, LF) {
      for (let yF = FF; void 0 !== yF && null !== yF; yF = CL(yF)) {
        const FF = ZL(yF, LF);
        if (FF) return FF
      }
    }
    const qL = [eL("in", bL, "instantiate", {
      tier: "weighted",
      onNamespace: !0
    }), eL("is", bL, "instantiateStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), eL("co", bL, "compile", {
      tier: "weighted",
      onNamespace: !0
    }), eL("cs", bL, "compileStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), eL("mo", bL, "Module", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), eL("it", bL, "Instance", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), eL("me", bL, "Memory", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), eL("ex", (function() {
      return vL
    }), "exports", {
      isGetter: !0,
      tier: "punished"
    }), eL("bu", ML, "buffer", {
      isGetter: !0,
      tier: "punished"
    }), eL("gr", ML, "grow", {
      tier: "punished"
    }), eL("rc", (function() {
      return "undefined" === typeof Response ? void 0 : Response.prototype
    }), "clone"), eL("cr", (function() {
      return globalThis
    }), "crypto", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), eL("su", (function() {
      return wL
    }), "subtle", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), eL("dg", (function() {
      return aL
    }), "digest", {
      tier: "punished",
      inSecureContext: !0
    })];

    function gL(FF) {
      let LF;
      try {
        const yF = AL(globalThis, FF);
        LF = "function" === typeof yF ? yF.prototype : void 0
      } catch {}
      return () => LF
    }

    function fL(FF, LF, yF) {
      return yF.map((yF => eL(FF, LF, yF)))
    }
    const tL = eL("rx", gL("HTMLCanvasElement"), "getContext"),
      XL = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
      kL = {
        webgpu: [...fL("gd", gL("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...fL("gq", gL("GPUQueue"), ["submit", "writeBuffer"]), ...fL("ge", gL("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...fL("gp", gL("GPURenderPassEncoder"), ["setPipeline", "setBindGroup", "draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect", "executeBundles"]), tL],
        webgl: [...fL("g2", gL("WebGL2RenderingContext"), [...XL, "drawArraysInstanced", "drawElementsInstanced"]), tL],
        webgl1: [...fL("g1", gL("WebGLRenderingContext"), XL), tL]
      };
    let PL = [];
    const nL = new WeakMap;

    function IL(FF, LF) {
      const yF = WF();
      try {
        IF(rL, nL, [FF, LF])
      } finally {
        KF(yF)
      }
    }

    function DL(FF) {
      try {
        const LF = ry(FF),
          yF = IF(NL, nL, [LF]);
        return dL(yF, FF) ? WL(FF, !0) : `${WL(FF,!1)}${dF(yF??LF)}`
      } catch {
        return `${WL(FF,!1)}${dF(void 0)}`
      }
    }

    function WL(FF, LF) {
      let {
        code: yF,
        key: EF
      } = FF;
      return `wh:${yF}${LF?"-dbg":""}:${EF}`
    }

    function KL(FF) {
      return Object.values(kL).flatMap((LF => LF.map((LF => WL(LF, FF)))))
    }
    const cL = new Set(KL(!0)),
      mL = new Set([...KL(!1), ...cL]),
      hL = WL(tL, !1);

    function zL(FF) {
      PL = kL[FF]
    }

    function BL(FF) {
      return IF(HL, mL, [FF])
    }

    function oL(FF) {
      return new Set(qL.filter((LF => LF.tier === FF)).map((FF => `wh:${FF.code}`)))
    }
    const sL = oL("punished"),
      SL = !1,
      lL = new Set(FL.d),
      OL = oL("weighted");

    function jL(FF) {
      return IF(HL, OL, [FF])
    }

    function YL(FF) {
      return IF(HL, lL, [FF])
    }

    function xL(FF) {
      return VL(FF) || IF(HL, sL, [FF])
    }

    function TL(FF) {
      const LF = WF();
      try {
        return VL(FF) || SL && xL(FF)
      } finally {
        KF(LF)
      }
    }

    function iL(FF, LF) {
      let {
        isGetter: yF
      } = LF;
      const EF = ZL(FF, yF ? "get" : "value");
      return void 0 === EF ? void 0 : EF.value
    }

    function dL(FF, LF) {
      let {
        isConstructor: yF,
        native: EF
      } = LF;
      return "function" === typeof FF && (!(!yF && IF(uL, FF, ["prototype"])) && null !== IF(pL, EF, [IF(UL, FF, [])]))
    }

    function Fy(FF, LF) {
      return dL(FF, eL("", (() => {}), LF, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
        isConstructor: !0
      } : {}))
    }
    let Ly = null,
      yy = null;
    const Ey = {
      __proto__: null
    };
    let Vy = 0,
      Uy = null;
    const Zy = 24,
      py = 2e4;

    function uy() {
      try {
        return globalThis.WebAssembly === GL
      } catch {
        return !1
      }
    }

    function Hy(FF) {
      try {
        return function(FF) {
          const {
            holder: LF,
            key: yF,
            onNamespace: EF,
            inSecureContext: VF
          } = FF, UF = LF(), ZF = RL(UF, yF);
          if (!ZF) return !(VF && !0 === globalThis.isSecureContext);
          const pF = iL(ZF, FF);
          if (!dL(pF, FF)) return !1;
          if (EF) {
            const LF = globalThis.WebAssembly;
            if (LF !== UF && null !== LF && ("object" === typeof LF || "function" === typeof LF)) {
              const EF = AL(LF, yF);
              return EF === pF || void 0 === EF || dL(EF, FF)
            }
          }
          return !0
        }(FF)
      } catch {
        return !1
      }
    }

    function Ny(FF) {
      const LF = `wh:${FF.code}`;
      if ("punished" === FF.tier) return LF;
      try {
        return `${LF}${dF(ry(FF))}`
      } catch {
        return `${LF}${dF(void 0)}`
      }
    }

    function ry(FF) {
      const LF = RL(FF.holder(), FF.key),
        yF = void 0 === LF ? void 0 : iL(LF, FF);
      return FF.onNamespace && !uy() && dL(yF, FF) ? AL(globalThis.WebAssembly, FF.key) : yF
    }

    function Ay(FF) {
      if (xL(FF)) return 5;
      const LF = function(FF) {
        const LF = IF(zF, TF, [FF]);
        return null === LF ? FF : LF[1]
      }(FF);
      return jL(LF) ? 4 : YL(FF) ? 3 : BL(LF) ? function(FF) {
        return IF(HL, cL, [FF])
      }(LF) ? -1 : LF === hL ? 0 : 1 : 2
    }

    function Cy() {
      const FF = function() {
        const FF = DF();
        return RF === vF || RF === QF ? (IF = nF, PF = XF) : IF = ZF, FF
      }();
      try {
        if (null === Ly || !xL(Ly)) {
          const FF = function() {
            if (void 0 === GL) return null;
            let FF = uy() ? null : "wh:wa";
            const LF = LF => {
              null !== LF && (null === FF || Ay(LF) > Ay(FF)) && (FF = LF)
            };
            for (let yF = 0; yF < qL.length; yF++) {
              const FF = qL[yF];
              void 0 === FF || Hy(FF) || LF(Ny(FF))
            }
            LF((0, FL.n)());
            for (let yF = 0; yF < PL.length; yF++) {
              const FF = PL[yF];
              void 0 === FF || Hy(FF) || LF(DL(FF))
            }
            return FF
          }();
          (null === Ly || null !== FF && Ay(FF) > Ay(Ly)) && (Ly = FF)
        }
      } finally {
        KF(FF)
      }
    }

    function Jy(FF, LF) {
      if ("load" === LF) return void(yy ??= LL(FF, LF));
      const yF = LL(FF, LF);
      for (let EF = 0; EF < Vy; EF++)
        if (Ey[EF] === yF) return;
      Vy < Zy && (Ey[Vy++] = yF)
    }

    function Gy() {
      let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if (null !== yy) return yy;
      if (FF && Cy(), null !== Ly) return Ly;
      if (void 0 === GL) return "wn:unsupported";
      const LF = (0, EF.n)();
      return null === LF ? function(FF) {
        if (0 === Vy) return null;
        if (FF || null === Uy) {
          let FF = 0;
          try {
            FF = (JL() / py | 0) % Vy
          } catch {}
          Uy = Ey[FF] ?? Ey[0]
        }
        return Uy
      }(FF) : `wn:${LF}`
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);