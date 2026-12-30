export const id = 107;
export const ids = [107];
export const modules = {
  8265: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => VQ,
      g: () => xQ,
      k: () => Rx,
      m: () => hx,
      o: () => bQ,
      p: () => FQ,
      t: () => px
    });
    var am = Qm(4168);
    const Xm = Function.prototype.toString,
      Om = RegExp.prototype.exec,
      nm = Reflect.apply,
      gm = Function.prototype.call,
      Ym = Function.prototype.apply,
      cm = Function.prototype.bind,
      Km = Object.defineProperty,
      ym = Uint8Array;
    let em, Fm;
    try {
      em = globalThis.crypto, Fm = void 0 === em || null === em ? void 0 : em.getRandomValues
    } catch {}
    const bm = "bloxdBindApply";
    let Vm;
    try {
      const mm = gm;
      Km(mm, bm, {
        __proto__: null,
        value: cm,
        configurable: !0
      });
      try {
        Vm = mm[bm](Ym)
      } finally {
        delete mm[bm]
      }
    } catch {}
    const Dm = 16,
      um = 256,
      Pm = 0,
      tm = 1,
      Jm = 2,
      Am = 3;
    let Zm, km = Pm,
      om = nm,
      Sm = 0;

    function Tm(mm, xm) {
      return mm === `function ${xm}() { [native code] }` || mm === `function ${xm}() {\n    [native code]\n}`
    }
    const rm = 0,
      dm = 1,
      sm = 2;
    let Gm = rm;

    function fm(mm, xm, Qm) {
      if (Gm === sm && km === tm && ! function() {
          const mm = Zm;
          return Sm >= um && (om(Fm, em, [mm]), Sm = 0), mm[Sm++] < 256 / Dm
        }()) return function(mm, xm, Qm) {
        return om(mm, xm, Qm ?? 0)
      }(...arguments);
      if (Gm === rm || km === Jm) return nm(mm, xm, Qm);
      let am;
      Gm = rm;
      try {
        km === Pm && (km = Am, km = function() {
          const mm = nm(Xm, nm, []);
          if (Tm(mm, "apply")) return Jm;
          if (null === nm(Om, /\(\.\.\.arguments\)/, [mm]) && null === nm(Om, /^function\s*\(\.\.\.[\w$]+\)/, [mm])) return Jm;
          if ("function" !== typeof Vm || "function" !== typeof gm || "function" !== typeof Ym || "function" !== typeof cm || "function" !== typeof Km || "function" !== typeof Fm || "function" !== typeof ym || !Tm(nm(Xm, gm, []), "call") || !Tm(nm(Xm, Ym, []), "apply") || !Tm(nm(Xm, cm, []), "bind") || !Tm(nm(Xm, Km, []), "defineProperty") || !Tm(nm(Xm, Fm, []), "getRandomValues") || !Tm(nm(Xm, ym, []), "Uint8Array")) return Jm;
          const xm = Vm,
            Qm = {},
            am = function(mm) {
              return this === Qm && mm === Qm
            };
          try {
            if (!0 !== xm(am, Qm, [Qm])) return Jm;
            const mm = new ym(um);
            xm(Fm, em, [mm]), Zm = mm
          } catch {
            return Jm
          }
          return om = xm, tm
        }()), am = nm(mm, xm, Qm)
      } catch (bm) {
        throw km = Jm, bm
      }
      return Gm = sm, am
    }
    let hm = nm;

    function Um() {
      return (hm === nm ? 0 : 3) + Gm
    }

    function Nm() {
      const mm = Um();
      return hm = nm, mm
    }

    function wm(mm) {
      hm = mm >= 3 ? fm : nm, Gm = mm % 3
    }
    const Im = Function.prototype.toString,
      Em = Object.getOwnPropertyDescriptor,
      Bm = Object.prototype.hasOwnProperty,
      pm = RegExp.prototype.exec,
      lm = TextEncoder.prototype.encodeInto,
      Mm = String.prototype.startsWith,
      im = Number.prototype.toString,
      Wm = WeakMap.prototype.get,
      jm = WeakMap.prototype.set,
      qm = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
      zm = new TextEncoder,
      Lm = new Uint8Array(1024),
      Cm = 9999999,
      Rm = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
      Hm = new WeakMap;

    function mx(mm) {
      if ("function" !== typeof mm) return "#a0.0";
      const xm = hm(Wm, Hm, [mm]);
      if (void 0 !== xm) return xm;
      const Qm = hm(Im, mm, []),
        am = Qm.length > Cm ? Cm : Qm.length,
        Xm = `#${function(mm,xm){const Qm=hm(pm,qm,[xm]);if(null===Qm)return"s";const am=Qm[1];if("ProxyObject"===am)return"p";if(""!==am)return hm(Mm,am,["bound "])?"b":"n";try{const xm=Em(mm,"name"),Qm=void 0!==xm&&hm(Bm,xm,["value"])?xm.value:void 0;return"string"===typeof Qm&&hm(Mm,Qm,["bound "])?"b":"p"}catch{return"p"}}(mm,Qm)}${am}.${function(mm){const{written:xm}=hm(lm,zm,[mm,Lm]);let Qm=2166136261;for(let am=0;am<xm;am++)Qm=(Qm^Lm[am])>>>0,Qm=Qm+(Qm<<1)+(Qm<<4)+(Qm<<7)+(Qm<<8)+(Qm<<24)>>>0;return hm(im,Qm,[36])}(Qm)}`;
      return hm(jm, Hm, [mm, Xm]), Xm
    }
    var xx = Qm(4182);

    function Qx(mm, xm) {
      return "load" === xm ? `wb:${mm}` : `wb:${mm}:${xm}`
    }

    function ax(mm) {
      if (mm.length < 2 || "w" !== mm[0] || "b" !== mm[1]) return null;
      if (2 === mm.length) return "load";
      if (3 === mm.length || ":" !== mm[2]) return null;
      let xm = 3;
      for (; xm < mm.length && ":" !== mm[xm];) xm++;
      return xm === mm.length ? "load" : Xx(mm, xm + 1, "ahead") ? "ahead" : Xx(mm, xm + 1, "reload") ? "reload" : "optional"
    }

    function Xx(mm, xm, Qm) {
      if (mm.length - xm !== Qm.length) return !1;
      for (let am = 0; am < Qm.length; am++)
        if (mm[xm + am] !== Qm[am]) return !1;
      return !0
    }

    function Ox(mm) {
      return "load" === ax(mm)
    }
    const nx = Function.prototype.toString,
      gx = Object.getOwnPropertyDescriptor,
      Yx = RegExp.prototype.exec,
      vx = Object.prototype.hasOwnProperty,
      cx = Set.prototype.has,
      Kx = WeakMap.prototype.get,
      yx = WeakMap.prototype.set,
      ex = Reflect.get,
      Fx = Object.getPrototypeOf,
      bx = Date.now,
      Vx = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;

    function Dx(mm, xm, Qm) {
      return {
        code: mm,
        holder: xm,
        key: Qm,
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        native: new RegExp(`^function (get )?${Qm}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
      }
    }

    function ux() {
      return Vx
    }
    const Px = Vx?.Instance.prototype,
      tx = Vx?.Memory.prototype;

    function Jx() {
      return tx
    }
    let Ax, Zx;
    try {
      const mm = globalThis.crypto,
        xm = mm?.subtle;
      Ax = mm ? Fx(mm) : void 0, Zx = xm ? Fx(xm) : void 0
    } catch {}

    function kx(mm, xm) {
      for (let Qm = mm; void 0 !== Qm && null !== Qm; Qm = Fx(Qm)) {
        const mm = gx(Qm, xm);
        if (mm) return mm
      }
    }
    const ox = [Dx("in", ux, "instantiate", {
      tier: "weighted",
      onNamespace: !0
    }), Dx("is", ux, "instantiateStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), Dx("co", ux, "compile", {
      tier: "weighted",
      onNamespace: !0
    }), Dx("cs", ux, "compileStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), Dx("mo", ux, "Module", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), Dx("it", ux, "Instance", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), Dx("me", ux, "Memory", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), Dx("ex", (function() {
      return Px
    }), "exports", {
      isGetter: !0,
      tier: "punished"
    }), Dx("bu", Jx, "buffer", {
      isGetter: !0,
      tier: "punished"
    }), Dx("gr", Jx, "grow", {
      tier: "punished"
    }), Dx("rc", (function() {
      return "undefined" === typeof Response ? void 0 : Response.prototype
    }), "clone"), Dx("cr", (function() {
      return globalThis
    }), "crypto", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), Dx("su", (function() {
      return Ax
    }), "subtle", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), Dx("dg", (function() {
      return Zx
    }), "digest", {
      tier: "punished",
      inSecureContext: !0
    })];

    function Sx(mm) {
      let xm;
      try {
        const Qm = ex(globalThis, mm);
        xm = "function" === typeof Qm ? Qm.prototype : void 0
      } catch {}
      return () => xm
    }

    function Tx(mm, xm, Qm) {
      return Qm.map((Qm => Dx(mm, xm, Qm)))
    }
    const rx = Dx("rx", Sx("HTMLCanvasElement"), "getContext"),
      dx = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
      sx = {
        webgpu: [...Tx("gd", Sx("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...Tx("gq", Sx("GPUQueue"), ["submit", "writeBuffer"]), ...Tx("ge", Sx("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...Tx("gp", Sx("GPURenderPassEncoder"), ["setPipeline", "setBindGroup", "draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect", "executeBundles"]), rx],
        webgl: [...Tx("g2", Sx("WebGL2RenderingContext"), [...dx, "drawArraysInstanced", "drawElementsInstanced"]), rx],
        webgl1: [...Tx("g1", Sx("WebGLRenderingContext"), dx), rx]
      };
    let Gx = [];
    const fx = new WeakMap;

    function hx(mm, xm) {
      const Qm = Nm();
      try {
        hm(yx, fx, [mm, xm])
      } finally {
        wm(Qm)
      }
    }

    function Ux(mm) {
      try {
        const xm = yQ(mm),
          Qm = hm(Kx, fx, [xm]);
        return mQ(Qm, mm) ? Nx(mm, !0) : `${Nx(mm,!1)}${mx(Qm??xm)}`
      } catch {
        return `${Nx(mm,!1)}${mx(void 0)}`
      }
    }

    function Nx(mm, xm) {
      let {
        code: Qm,
        key: am
      } = mm;
      return `wh:${Qm}${xm?"-dbg":""}:${am}`
    }

    function wx(mm) {
      return Object.values(sx).flatMap((xm => xm.map((xm => Nx(xm, mm)))))
    }
    const Ix = new Set(wx(!0)),
      Ex = new Set([...wx(!1), ...Ix]),
      Bx = Nx(rx, !1);

    function px(mm) {
      Gx = sx[mm]
    }

    function lx(mm) {
      return hm(cx, Ex, [mm])
    }

    function Mx(mm) {
      return new Set(ox.filter((xm => xm.tier === mm)).map((mm => `wh:${mm.code}`)))
    }
    const ix = Mx("punished"),
      Wx = !1,
      jx = new Set(xx.d),
      qx = Mx("weighted");

    function zx(mm) {
      return hm(cx, qx, [mm])
    }

    function Lx(mm) {
      return hm(cx, jx, [mm])
    }

    function Cx(mm) {
      return Ox(mm) || hm(cx, ix, [mm])
    }

    function Rx(mm) {
      const xm = Nm();
      try {
        return Ox(mm) || Wx && Cx(mm)
      } finally {
        wm(xm)
      }
    }

    function Hx(mm, xm) {
      let {
        isGetter: Qm
      } = xm;
      const am = gx(mm, Qm ? "get" : "value");
      return void 0 === am ? void 0 : am.value
    }

    function mQ(mm, xm) {
      let {
        isConstructor: Qm,
        native: am
      } = xm;
      return "function" === typeof mm && (!(!Qm && hm(vx, mm, ["prototype"])) && null !== hm(Yx, am, [hm(nx, mm, [])]))
    }

    function xQ(mm, xm) {
      return mQ(mm, Dx("", (() => {}), xm, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
        isConstructor: !0
      } : {}))
    }
    let QQ = null,
      aQ = null;
    const XQ = {
      __proto__: null
    };
    let OQ = 0,
      nQ = null;
    const gQ = 24,
      YQ = 2e4;

    function vQ() {
      try {
        return globalThis.WebAssembly === Vx
      } catch {
        return !1
      }
    }

    function cQ(mm) {
      try {
        return function(mm) {
          const {
            holder: xm,
            key: Qm,
            onNamespace: am,
            inSecureContext: Xm
          } = mm, Om = xm(), nm = kx(Om, Qm);
          if (!nm) return !(Xm && !0 === globalThis.isSecureContext);
          const gm = Hx(nm, mm);
          if (!mQ(gm, mm)) return !1;
          if (am) {
            const xm = globalThis.WebAssembly;
            if (xm !== Om && null !== xm && ("object" === typeof xm || "function" === typeof xm)) {
              const am = ex(xm, Qm);
              return am === gm || void 0 === am || mQ(am, mm)
            }
          }
          return !0
        }(mm)
      } catch {
        return !1
      }
    }

    function KQ(mm) {
      const xm = `wh:${mm.code}`;
      if ("punished" === mm.tier) return xm;
      try {
        return `${xm}${mx(yQ(mm))}`
      } catch {
        return `${xm}${mx(void 0)}`
      }
    }

    function yQ(mm) {
      const xm = kx(mm.holder(), mm.key),
        Qm = void 0 === xm ? void 0 : Hx(xm, mm);
      return mm.onNamespace && !vQ() && mQ(Qm, mm) ? ex(globalThis.WebAssembly, mm.key) : Qm
    }

    function eQ(mm) {
      if (Cx(mm)) return 5;
      const xm = function(mm) {
        const xm = hm(pm, Rm, [mm]);
        return null === xm ? mm : xm[1]
      }(mm);
      return zx(xm) ? 4 : Lx(mm) ? 3 : lx(xm) ? function(mm) {
        return hm(cx, Ix, [mm])
      }(xm) ? -1 : xm === Bx ? 0 : 1 : 2
    }

    function FQ() {
      const mm = function() {
        const mm = Um();
        return km === Pm || km === tm ? (hm = fm, Gm = dm) : hm = nm, mm
      }();
      try {
        if (null === QQ || !Cx(QQ)) {
          const mm = function() {
            if (void 0 === Vx) return null;
            let mm = vQ() ? null : "wh:wa";
            const xm = xm => {
              null !== xm && (null === mm || eQ(xm) > eQ(mm)) && (mm = xm)
            };
            for (let Qm = 0; Qm < ox.length; Qm++) {
              const mm = ox[Qm];
              void 0 === mm || cQ(mm) || xm(KQ(mm))
            }
            xm((0, xx.p)());
            for (let Qm = 0; Qm < Gx.length; Qm++) {
              const mm = Gx[Qm];
              void 0 === mm || cQ(mm) || xm(Ux(mm))
            }
            return mm
          }();
          (null === QQ || null !== mm && eQ(mm) > eQ(QQ)) && (QQ = mm)
        }
      } finally {
        wm(mm)
      }
    }

    function bQ(mm, xm) {
      if ("load" === xm) return void(aQ ??= Qx(mm, xm));
      const Qm = Qx(mm, xm);
      for (let am = 0; am < OQ; am++)
        if (XQ[am] === Qm) return;
      OQ < gQ && (XQ[OQ++] = Qm)
    }

    function VQ() {
      let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if (null !== aQ) return aQ;
      if (mm && FQ(), null !== QQ) return QQ;
      if (void 0 === Vx) return "wn:unsupported";
      const xm = (0, am.p)();
      return null === xm ? function(mm) {
        if (0 === OQ) return null;
        if (mm || null === nQ) {
          let mm = 0;
          try {
            mm = (bx() / YQ | 0) % OQ
          } catch {}
          nQ = XQ[mm] ?? XQ[0]
        }
        return nQ
      }(mm) : `wn:${xm}`
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);