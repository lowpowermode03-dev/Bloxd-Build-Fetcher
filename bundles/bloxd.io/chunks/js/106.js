export const id = 106;
export const ids = [106];
export const modules = {
  8276: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => lU,
      h: () => HU,
      l: () => YH,
      n: () => oH,
      p: () => RU,
      s: () => kU,
      v: () => rH
    });
    var dm = Um(4159);
    const xm = Function.prototype.toString,
      Am = RegExp.prototype.exec,
      Dm = Reflect.apply,
      Bm = Function.prototype.call,
      Pm = Function.prototype.apply,
      Lm = Function.prototype.bind,
      Fm = Object.defineProperty,
      hm = Uint8Array;
    let bm, am;
    try {
      bm = globalThis.crypto, am = void 0 === bm || null === bm ? void 0 : bm.getRandomValues
    } catch {}
    const km = "bloxdBindApply";
    let Rm;
    try {
      const mm = Bm;
      Fm(mm, km, {
        __proto__: null,
        value: Lm,
        configurable: !0
      });
      try {
        Rm = mm[km](Pm)
      } finally {
        delete mm[km]
      }
    } catch {}
    const lm = 16,
      Im = 256,
      Nm = 0,
      sm = 1,
      pm = 2,
      Mm = 3;
    let Km, Qm = Nm,
      qm = Dm,
      cm = 0;

    function Xm(mm, Hm) {
      return mm === `function ${Hm}() { [native code] }` || mm === `function ${Hm}() {\n    [native code]\n}`
    }
    const tm = 0,
      jm = 1,
      Zm = 2;
    let Cm = tm;

    function nm(mm, Hm, Um) {
      if (Cm === Zm && Qm === sm && ! function() {
          const mm = Km;
          return cm >= Im && (qm(am, bm, [mm]), cm = 0), mm[cm++] < 256 / lm
        }()) return function(mm, Hm, Um) {
        return qm(mm, Hm, Um ?? 0)
      }(...arguments);
      if (Cm === tm || Qm === pm) return Dm(mm, Hm, Um);
      let dm;
      Cm = tm;
      try {
        Qm === Nm && (Qm = Mm, Qm = function() {
          const mm = Dm(xm, Dm, []);
          if (Xm(mm, "apply")) return pm;
          if (null === Dm(Am, /\(\.\.\.arguments\)/, [mm]) && null === Dm(Am, /^function\s*\(\.\.\.[\w$]+\)/, [mm])) return pm;
          if ("function" !== typeof Rm || "function" !== typeof Bm || "function" !== typeof Pm || "function" !== typeof Lm || "function" !== typeof Fm || "function" !== typeof am || "function" !== typeof hm || !Xm(Dm(xm, Bm, []), "call") || !Xm(Dm(xm, Pm, []), "apply") || !Xm(Dm(xm, Lm, []), "bind") || !Xm(Dm(xm, Fm, []), "defineProperty") || !Xm(Dm(xm, am, []), "getRandomValues") || !Xm(Dm(xm, hm, []), "Uint8Array")) return pm;
          const Hm = Rm,
            Um = {},
            dm = function(mm) {
              return this === Um && mm === Um
            };
          try {
            if (!0 !== Hm(dm, Um, [Um])) return pm;
            const mm = new hm(Im);
            Hm(am, bm, [mm]), Km = mm
          } catch {
            return pm
          }
          return qm = Hm, sm
        }()), dm = Dm(mm, Hm, Um)
      } catch (km) {
        throw Qm = pm, km
      }
      return Cm = Zm, dm
    }
    let om = Dm;

    function zm() {
      return (om === Dm ? 0 : 3) + Cm
    }

    function Jm() {
      const mm = zm();
      return om = Dm, mm
    }

    function um(mm) {
      om = mm >= 3 ? nm : Dm, Cm = mm % 3
    }
    const Tm = Function.prototype.toString,
      em = Object.getOwnPropertyDescriptor,
      Sm = Object.prototype.hasOwnProperty,
      rm = RegExp.prototype.exec,
      gm = TextEncoder.prototype.encodeInto,
      ym = String.prototype.startsWith,
      Em = Number.prototype.toString,
      Vm = WeakMap.prototype.get,
      Wm = WeakMap.prototype.set,
      Om = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
      fm = new TextEncoder,
      Gm = new Uint8Array(1024),
      wm = 9999999,
      Ym = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
      im = new WeakMap;

    function mH(mm) {
      if ("function" !== typeof mm) return "#a0.0";
      const Hm = om(Vm, im, [mm]);
      if (void 0 !== Hm) return Hm;
      const Um = om(Tm, mm, []),
        dm = Um.length > wm ? wm : Um.length,
        xm = `#${function(mm,Hm){const Um=om(rm,Om,[Hm]);if(null===Um)return"s";const dm=Um[1];if("ProxyObject"===dm)return"p";if(""!==dm)return om(ym,dm,["bound "])?"b":"n";try{const Hm=em(mm,"name"),Um=void 0!==Hm&&om(Sm,Hm,["value"])?Hm.value:void 0;return"string"===typeof Um&&om(ym,Um,["bound "])?"b":"p"}catch{return"p"}}(mm,Um)}${dm}.${function(mm){const{written:Hm}=om(gm,fm,[mm,Gm]);let Um=2166136261;for(let dm=0;dm<Hm;dm++)Um=(Um^Gm[dm])>>>0,Um=Um+(Um<<1)+(Um<<4)+(Um<<7)+(Um<<8)+(Um<<24)>>>0;return om(Em,Um,[36])}(Um)}`;
      return om(Wm, im, [mm, xm]), xm
    }
    var HH = Um(4176);

    function UH(mm, Hm) {
      return "load" === Hm ? `wb:${mm}` : `wb:${mm}:${Hm}`
    }

    function dH(mm) {
      if (mm.length < 2 || "w" !== mm[0] || "b" !== mm[1]) return null;
      if (2 === mm.length) return "load";
      if (3 === mm.length || ":" !== mm[2]) return null;
      let Hm = 3;
      for (; Hm < mm.length && ":" !== mm[Hm];) Hm++;
      return Hm === mm.length ? "load" : xH(mm, Hm + 1, "ahead") ? "ahead" : xH(mm, Hm + 1, "reload") ? "reload" : "optional"
    }

    function xH(mm, Hm, Um) {
      if (mm.length - Hm !== Um.length) return !1;
      for (let dm = 0; dm < Um.length; dm++)
        if (mm[Hm + dm] !== Um[dm]) return !1;
      return !0
    }

    function AH(mm) {
      return "load" === dH(mm)
    }
    const DH = Function.prototype.toString,
      BH = Object.getOwnPropertyDescriptor,
      PH = RegExp.prototype.exec,
      LH = Object.prototype.hasOwnProperty,
      FH = Set.prototype.has,
      hH = WeakMap.prototype.get,
      bH = WeakMap.prototype.set,
      aH = Reflect.get,
      kH = Object.getPrototypeOf,
      RH = Date.now,
      lH = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;

    function IH(mm, Hm, Um) {
      return {
        code: mm,
        holder: Hm,
        key: Um,
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        native: new RegExp(`^function (get )?${Um}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
      }
    }

    function NH() {
      return lH
    }
    const sH = lH?.Instance.prototype,
      pH = lH?.Memory.prototype;

    function MH() {
      return pH
    }
    let KH, QH;
    try {
      const mm = globalThis.crypto,
        Hm = mm?.subtle;
      KH = mm ? kH(mm) : void 0, QH = Hm ? kH(Hm) : void 0
    } catch {}

    function qH(mm, Hm) {
      for (let Um = mm; void 0 !== Um && null !== Um; Um = kH(Um)) {
        const mm = BH(Um, Hm);
        if (mm) return mm
      }
    }
    const cH = [IH("in", NH, "instantiate", {
      tier: "weighted",
      onNamespace: !0
    }), IH("is", NH, "instantiateStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), IH("co", NH, "compile", {
      tier: "weighted",
      onNamespace: !0
    }), IH("cs", NH, "compileStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), IH("mo", NH, "Module", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), IH("it", NH, "Instance", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), IH("me", NH, "Memory", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), IH("ex", (function() {
      return sH
    }), "exports", {
      isGetter: !0,
      tier: "punished"
    }), IH("bu", MH, "buffer", {
      isGetter: !0,
      tier: "punished"
    }), IH("gr", MH, "grow", {
      tier: "punished"
    }), IH("rc", (function() {
      return "undefined" === typeof Response ? void 0 : Response.prototype
    }), "clone"), IH("cr", (function() {
      return globalThis
    }), "crypto", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), IH("su", (function() {
      return KH
    }), "subtle", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), IH("dg", (function() {
      return QH
    }), "digest", {
      tier: "punished",
      inSecureContext: !0
    })];

    function vH(mm) {
      let Hm;
      try {
        const Um = aH(globalThis, mm);
        Hm = "function" === typeof Um ? Um.prototype : void 0
      } catch {}
      return () => Hm
    }

    function XH(mm, Hm, Um) {
      return Um.map((Um => IH(mm, Hm, Um)))
    }
    const tH = IH("rx", vH("HTMLCanvasElement"), "getContext"),
      jH = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
      ZH = {
        webgpu: [...XH("gd", vH("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...XH("gq", vH("GPUQueue"), ["submit", "writeBuffer"]), ...XH("ge", vH("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...XH("gp", vH("GPURenderPassEncoder"), ["setPipeline", "setBindGroup", "draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect", "executeBundles"]), tH],
        webgl: [...XH("g2", vH("WebGL2RenderingContext"), [...jH, "drawArraysInstanced", "drawElementsInstanced"]), tH],
        webgl1: [...XH("g1", vH("WebGLRenderingContext"), jH), tH]
      };
    let CH = [];
    const nH = new WeakMap;

    function oH(mm, Hm) {
      const Um = Jm();
      try {
        om(bH, nH, [mm, Hm])
      } finally {
        um(Um)
      }
    }

    function zH(mm) {
      try {
        const Hm = bU(mm),
          Um = om(hH, nH, [Hm]);
        return mU(Um, mm) ? JH(mm, !0) : `${JH(mm,!1)}${mH(Um??Hm)}`
      } catch {
        return `${JH(mm,!1)}${mH(void 0)}`
      }
    }

    function JH(mm, Hm) {
      let {
        code: Um,
        key: dm
      } = mm;
      return `wh:${Um}${Hm?"-dbg":""}:${dm}`
    }

    function uH(mm) {
      return Object.values(ZH).flatMap((Hm => Hm.map((Hm => JH(Hm, mm)))))
    }
    const TH = new Set(uH(!0)),
      eH = new Set([...uH(!1), ...TH]),
      SH = JH(tH, !1);

    function rH(mm) {
      CH = ZH[mm]
    }

    function gH(mm) {
      return om(FH, eH, [mm])
    }

    function yH(mm) {
      return new Set(cH.filter((Hm => Hm.tier === mm)).map((mm => `wh:${mm.code}`)))
    }
    const EH = yH("punished"),
      VH = !1,
      WH = new Set(HH.d),
      OH = yH("weighted");

    function fH(mm) {
      return om(FH, OH, [mm])
    }

    function GH(mm) {
      return om(FH, WH, [mm])
    }

    function wH(mm) {
      return AH(mm) || om(FH, EH, [mm])
    }

    function YH(mm) {
      const Hm = Jm();
      try {
        return AH(mm) || VH && wH(mm)
      } finally {
        um(Hm)
      }
    }

    function iH(mm, Hm) {
      let {
        isGetter: Um
      } = Hm;
      const dm = BH(mm, Um ? "get" : "value");
      return void 0 === dm ? void 0 : dm.value
    }

    function mU(mm, Hm) {
      let {
        isConstructor: Um,
        native: dm
      } = Hm;
      return "function" === typeof mm && (!(!Um && om(LH, mm, ["prototype"])) && null !== om(PH, dm, [om(DH, mm, [])]))
    }

    function HU(mm, Hm) {
      return mU(mm, IH("", (() => {}), Hm, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
        isConstructor: !0
      } : {}))
    }
    let UU = null,
      dU = null;
    const xU = {
      __proto__: null
    };
    let AU = 0,
      DU = null;
    const BU = 24,
      PU = 2e4;

    function LU() {
      try {
        return globalThis.WebAssembly === lH
      } catch {
        return !1
      }
    }

    function FU(mm) {
      try {
        return function(mm) {
          const {
            holder: Hm,
            key: Um,
            onNamespace: dm,
            inSecureContext: xm
          } = mm, Am = Hm(), Dm = qH(Am, Um);
          if (!Dm) return !(xm && !0 === globalThis.isSecureContext);
          const Bm = iH(Dm, mm);
          if (!mU(Bm, mm)) return !1;
          if (dm) {
            const Hm = globalThis.WebAssembly;
            if (Hm !== Am && null !== Hm && ("object" === typeof Hm || "function" === typeof Hm)) {
              const dm = aH(Hm, Um);
              return dm === Bm || void 0 === dm || mU(dm, mm)
            }
          }
          return !0
        }(mm)
      } catch {
        return !1
      }
    }

    function hU(mm) {
      const Hm = `wh:${mm.code}`;
      if ("punished" === mm.tier) return Hm;
      try {
        return `${Hm}${mH(bU(mm))}`
      } catch {
        return `${Hm}${mH(void 0)}`
      }
    }

    function bU(mm) {
      const Hm = qH(mm.holder(), mm.key),
        Um = void 0 === Hm ? void 0 : iH(Hm, mm);
      return mm.onNamespace && !LU() && mU(Um, mm) ? aH(globalThis.WebAssembly, mm.key) : Um
    }

    function aU(mm) {
      if (wH(mm)) return 5;
      const Hm = function(mm) {
        const Hm = om(rm, Ym, [mm]);
        return null === Hm ? mm : Hm[1]
      }(mm);
      return fH(Hm) ? 4 : GH(mm) ? 3 : gH(Hm) ? function(mm) {
        return om(FH, TH, [mm])
      }(Hm) ? -1 : Hm === SH ? 0 : 1 : 2
    }

    function kU() {
      const mm = function() {
        const mm = zm();
        return Qm === Nm || Qm === sm ? (om = nm, Cm = jm) : om = Dm, mm
      }();
      try {
        if (null === UU || !wH(UU)) {
          const mm = function() {
            if (void 0 === lH) return null;
            let mm = LU() ? null : "wh:wa";
            const Hm = Hm => {
              null !== Hm && (null === mm || aU(Hm) > aU(mm)) && (mm = Hm)
            };
            for (let Um = 0; Um < cH.length; Um++) {
              const mm = cH[Um];
              void 0 === mm || FU(mm) || Hm(hU(mm))
            }
            Hm((0, HH.j)());
            for (let Um = 0; Um < CH.length; Um++) {
              const mm = CH[Um];
              void 0 === mm || FU(mm) || Hm(zH(mm))
            }
            return mm
          }();
          (null === UU || null !== mm && aU(mm) > aU(UU)) && (UU = mm)
        }
      } finally {
        um(mm)
      }
    }

    function RU(mm, Hm) {
      if ("load" === Hm) return void(dU ??= UH(mm, Hm));
      const Um = UH(mm, Hm);
      for (let dm = 0; dm < AU; dm++)
        if (xU[dm] === Um) return;
      AU < BU && (xU[AU++] = Um)
    }

    function lU() {
      let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if (null !== dU) return dU;
      if (mm && kU(), null !== UU) return UU;
      if (void 0 === lH) return "wn:unsupported";
      const Hm = (0, dm.p)();
      return null === Hm ? function(mm) {
        if (0 === AU) return null;
        if (mm || null === DU) {
          let mm = 0;
          try {
            mm = (RH() / PU | 0) % AU
          } catch {}
          DU = xU[mm] ?? xU[0]
        }
        return DU
      }(mm) : `wn:${Hm}`
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);