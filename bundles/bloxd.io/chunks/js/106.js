export const id = 106;
export const ids = [106];
export const modules = {
  8244: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Mx,
      d: () => sx,
      e: () => wx,
      f: () => hd,
      g: () => cx,
      j: () => tx,
      k: () => Rd
    });
    var sw = xw(4179);
    const Kw = Function.prototype.toString,
      ow = RegExp.prototype.exec,
      vw = Reflect.apply,
      Ow = Function.prototype.call,
      Ww = Function.prototype.apply,
      Sw = Function.prototype.bind,
      Cw = Object.defineProperty,
      Hw = Uint8Array;
    let bw, mw;
    try {
      bw = globalThis.crypto, mw = void 0 === bw || null === bw ? void 0 : bw.getRandomValues
    } catch {}
    const Dw = "bloxdBindApply";
    let Yw;
    try {
      const ww = Ow;
      Cw(ww, Dw, {
        __proto__: null,
        value: Sw,
        configurable: !0
      });
      try {
        Yw = ww[Dw](Ww)
      } finally {
        delete ww[Dw]
      }
    } catch {}
    const tw = 16,
      Mw = 256,
      nw = 0,
      Vw = 1,
      Iw = 2,
      Nw = 3;
    let Pw, yw = nw,
      Ew = vw,
      fw = 0;

    function Jw(ww, dw) {
      return ww === `function ${dw}() { [native code] }` || ww === `function ${dw}() {\n    [native code]\n}`
    }
    const pw = 0,
      Tw = 1,
      Uw = 2;
    let iw = pw;

    function aw(ww, dw, xw) {
      if (iw === Uw && yw === Vw && ! function() {
          const ww = Pw;
          return fw >= Mw && (Ew(mw, bw, [ww]), fw = 0), ww[fw++] < 256 / tw
        }()) return function(ww, dw, xw) {
        return Ew(ww, dw, xw ?? 0)
      }(...arguments);
      if (iw === pw || yw === Iw) return vw(ww, dw, xw);
      let sw;
      iw = pw;
      try {
        yw === nw && (yw = Nw, yw = function() {
          const ww = vw(Kw, vw, []);
          if (Jw(ww, "apply")) return Iw;
          if (null === vw(ow, /\(\.\.\.arguments\)/, [ww]) && null === vw(ow, /^function\s*\(\.\.\.[\w$]+\)/, [ww])) return Iw;
          if ("function" !== typeof Yw || "function" !== typeof Ow || "function" !== typeof Ww || "function" !== typeof Sw || "function" !== typeof Cw || "function" !== typeof mw || "function" !== typeof Hw || !Jw(vw(Kw, Ow, []), "call") || !Jw(vw(Kw, Ww, []), "apply") || !Jw(vw(Kw, Sw, []), "bind") || !Jw(vw(Kw, Cw, []), "defineProperty") || !Jw(vw(Kw, mw, []), "getRandomValues") || !Jw(vw(Kw, Hw, []), "Uint8Array")) return Iw;
          const dw = Yw,
            xw = {},
            sw = function(ww) {
              return this === xw && ww === xw
            };
          try {
            if (!0 !== dw(sw, xw, [xw])) return Iw;
            const ww = new Hw(Mw);
            dw(mw, bw, [ww]), Pw = ww
          } catch {
            return Iw
          }
          return Ew = dw, Vw
        }()), sw = vw(ww, dw, xw)
      } catch (Dw) {
        throw yw = Iw, Dw
      }
      return iw = Uw, sw
    }
    let Aw = vw;

    function jw() {
      return (Aw === vw ? 0 : 3) + iw
    }

    function hw() {
      const ww = jw();
      return Aw = vw, ww
    }

    function qw(ww) {
      Aw = ww >= 3 ? aw : vw, iw = ww % 3
    }
    const uw = Function.prototype.toString,
      rw = Object.getOwnPropertyDescriptor,
      lw = Object.prototype.hasOwnProperty,
      kw = RegExp.prototype.exec,
      Qw = TextEncoder.prototype.encodeInto,
      Rw = String.prototype.startsWith,
      zw = Number.prototype.toString,
      ew = WeakMap.prototype.get,
      Gw = WeakMap.prototype.set,
      Fw = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
      Zw = new TextEncoder,
      Xw = new Uint8Array(1024),
      Bw = 9999999,
      Lw = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
      gw = new WeakMap;

    function wd(ww) {
      if ("function" !== typeof ww) return "#a0.0";
      const dw = Aw(ew, gw, [ww]);
      if (void 0 !== dw) return dw;
      const xw = Aw(uw, ww, []),
        sw = xw.length > Bw ? Bw : xw.length,
        Kw = `#${function(ww,dw){const xw=Aw(kw,Fw,[dw]);if(null===xw)return"s";const sw=xw[1];if("ProxyObject"===sw)return"p";if(""!==sw)return Aw(Rw,sw,["bound "])?"b":"n";try{const dw=rw(ww,"name"),xw=void 0!==dw&&Aw(lw,dw,["value"])?dw.value:void 0;return"string"===typeof xw&&Aw(Rw,xw,["bound "])?"b":"p"}catch{return"p"}}(ww,xw)}${sw}.${function(ww){const{written:dw}=Aw(Qw,Zw,[ww,Xw]);let xw=2166136261;for(let sw=0;sw<dw;sw++)xw=(xw^Xw[sw])>>>0,xw=xw+(xw<<1)+(xw<<4)+(xw<<7)+(xw<<8)+(xw<<24)>>>0;return Aw(zw,xw,[36])}(xw)}`;
      return Aw(Gw, gw, [ww, Kw]), Kw
    }
    var dd = xw(4193);

    function xd(ww, dw) {
      return "load" === dw ? `wb:${ww}` : `wb:${ww}:${dw}`
    }

    function sd(ww) {
      if (ww.length < 2 || "w" !== ww[0] || "b" !== ww[1]) return null;
      if (2 === ww.length) return "load";
      if (3 === ww.length || ":" !== ww[2]) return null;
      let dw = 3;
      for (; dw < ww.length && ":" !== ww[dw];) dw++;
      return dw === ww.length ? "load" : Kd(ww, dw + 1, "ahead") ? "ahead" : Kd(ww, dw + 1, "reload") ? "reload" : "optional"
    }

    function Kd(ww, dw, xw) {
      if (ww.length - dw !== xw.length) return !1;
      for (let sw = 0; sw < xw.length; sw++)
        if (ww[dw + sw] !== xw[sw]) return !1;
      return !0
    }

    function od(ww) {
      return "load" === sd(ww)
    }
    const vd = Function.prototype.toString,
      Od = Object.getOwnPropertyDescriptor,
      Wd = RegExp.prototype.exec,
      Sd = Object.prototype.hasOwnProperty,
      Cd = Set.prototype.has,
      Hd = WeakMap.prototype.get,
      bd = WeakMap.prototype.set,
      md = Reflect.get,
      Dd = Object.getPrototypeOf,
      Yd = Date.now,
      td = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;

    function cd(ww, dw, xw) {
      return {
        code: ww,
        holder: dw,
        key: xw,
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        native: new RegExp(`^function (get )?${xw}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
      }
    }

    function Md() {
      return td
    }
    const nd = td?.Instance.prototype,
      Vd = td?.Memory.prototype;

    function Id() {
      return Vd
    }
    let Nd, Pd;
    try {
      const ww = globalThis.crypto,
        dw = ww?.subtle;
      Nd = ww ? Dd(ww) : void 0, Pd = dw ? Dd(dw) : void 0
    } catch {}

    function yd(ww, dw) {
      for (let xw = ww; void 0 !== xw && null !== xw; xw = Dd(xw)) {
        const ww = Od(xw, dw);
        if (ww) return ww
      }
    }
    const Ed = [cd("in", Md, "instantiate", {
      tier: "weighted",
      onNamespace: !0
    }), cd("is", Md, "instantiateStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), cd("co", Md, "compile", {
      tier: "weighted",
      onNamespace: !0
    }), cd("cs", Md, "compileStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), cd("mo", Md, "Module", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), cd("it", Md, "Instance", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), cd("me", Md, "Memory", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), cd("ex", (function() {
      return nd
    }), "exports", {
      isGetter: !0,
      tier: "punished"
    }), cd("bu", Id, "buffer", {
      isGetter: !0,
      tier: "punished"
    }), cd("gr", Id, "grow", {
      tier: "punished"
    }), cd("rc", (function() {
      return "undefined" === typeof Response ? void 0 : Response.prototype
    }), "clone"), cd("cr", (function() {
      return globalThis
    }), "crypto", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), cd("su", (function() {
      return Nd
    }), "subtle", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), cd("dg", (function() {
      return Pd
    }), "digest", {
      tier: "punished",
      inSecureContext: !0
    })];

    function fd(ww) {
      let dw;
      try {
        const xw = md(globalThis, ww);
        dw = "function" === typeof xw ? xw.prototype : void 0
      } catch {}
      return () => dw
    }

    function Jd(ww, dw, xw) {
      return xw.map((xw => cd(ww, dw, xw)))
    }
    const pd = cd("rx", fd("HTMLCanvasElement"), "getContext"),
      Td = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
      Ud = {
        webgpu: [...Jd("gd", fd("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...Jd("gq", fd("GPUQueue"), ["submit", "writeBuffer"]), ...Jd("ge", fd("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...Jd("gp", fd("GPURenderPassEncoder"), ["setPipeline", "setBindGroup", "draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect", "executeBundles"]), pd],
        webgl: [...Jd("g2", fd("WebGL2RenderingContext"), [...Td, "drawArraysInstanced", "drawElementsInstanced"]), pd],
        webgl1: [...Jd("g1", fd("WebGLRenderingContext"), Td), pd]
      };
    let Ad = [];
    const jd = new WeakMap;

    function hd(ww, dw) {
      const xw = hw();
      try {
        Aw(bd, jd, [ww, dw])
      } finally {
        qw(xw)
      }
    }

    function qd(ww) {
      try {
        const dw = Dx(ww),
          xw = Aw(Hd, jd, [dw]);
        return xx(xw, ww) ? ud(ww, !0) : `${ud(ww,!1)}${wd(xw??dw)}`
      } catch {
        return `${ud(ww,!1)}${wd(void 0)}`
      }
    }

    function ud(ww, dw) {
      let {
        code: xw,
        key: sw
      } = ww;
      return `wh:${xw}${dw?"-dbg":""}:${sw}`
    }

    function rd(ww) {
      return Object.values(Ud).flatMap((dw => dw.map((dw => ud(dw, ww)))))
    }
    const ld = new Set(rd(!0)),
      kd = new Set([...rd(!1), ...ld]),
      Qd = ud(pd, !1);

    function Rd(ww) {
      Ad = Ud[ww]
    }

    function zd(ww) {
      return Aw(Cd, kd, [ww])
    }

    function ed(ww) {
      return new Set(Ed.filter((dw => dw.tier === ww)).map((ww => `wh:${ww.code}`)))
    }
    const Gd = ed("punished"),
      Fd = !1,
      Zd = new Set(dd.c),
      Xd = ed("weighted");

    function Bd(ww) {
      return Aw(Cd, Xd, [ww])
    }

    function Ld(ww) {
      return Aw(Cd, Zd, [ww])
    }

    function gd(ww) {
      return od(ww) || Aw(Cd, Gd, [ww])
    }

    function wx(ww) {
      const dw = hw();
      try {
        return od(ww) || Fd && gd(ww)
      } finally {
        qw(dw)
      }
    }

    function dx(ww, dw) {
      let {
        isGetter: xw
      } = dw;
      const sw = Od(ww, xw ? "get" : "value");
      return void 0 === sw ? void 0 : sw.value
    }

    function xx(ww, dw) {
      let {
        isConstructor: xw,
        native: sw
      } = dw;
      return "function" === typeof ww && (!(!xw && Aw(Sd, ww, ["prototype"])) && null !== Aw(Wd, sw, [Aw(vd, ww, [])]))
    }

    function sx(ww, dw) {
      return xx(ww, cd("", (() => {}), dw, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
        isConstructor: !0
      } : {}))
    }
    let Kx = null,
      ox = null;
    const vx = {
      __proto__: null
    };
    let Ox = 0,
      Wx = null;
    const Sx = 24,
      Cx = 2e4;

    function Hx() {
      try {
        return globalThis.WebAssembly === td
      } catch {
        return !1
      }
    }

    function bx(ww) {
      try {
        return function(ww) {
          const {
            holder: dw,
            key: xw,
            onNamespace: sw,
            inSecureContext: Kw
          } = ww, ow = dw(), vw = yd(ow, xw);
          if (!vw) return !(Kw && !0 === globalThis.isSecureContext);
          const Ow = dx(vw, ww);
          if (!xx(Ow, ww)) return !1;
          if (sw) {
            const dw = globalThis.WebAssembly;
            if (dw !== ow && null !== dw && ("object" === typeof dw || "function" === typeof dw)) {
              const sw = md(dw, xw);
              return sw === Ow || void 0 === sw || xx(sw, ww)
            }
          }
          return !0
        }(ww)
      } catch {
        return !1
      }
    }

    function mx(ww) {
      const dw = `wh:${ww.code}`;
      if ("punished" === ww.tier) return dw;
      try {
        return `${dw}${wd(Dx(ww))}`
      } catch {
        return `${dw}${wd(void 0)}`
      }
    }

    function Dx(ww) {
      const dw = yd(ww.holder(), ww.key),
        xw = void 0 === dw ? void 0 : dx(dw, ww);
      return ww.onNamespace && !Hx() && xx(xw, ww) ? md(globalThis.WebAssembly, ww.key) : xw
    }

    function Yx(ww) {
      if (gd(ww)) return 5;
      const dw = function(ww) {
        const dw = Aw(kw, Lw, [ww]);
        return null === dw ? ww : dw[1]
      }(ww);
      return Bd(dw) ? 4 : Ld(ww) ? 3 : zd(dw) ? function(ww) {
        return Aw(Cd, ld, [ww])
      }(dw) ? -1 : dw === Qd ? 0 : 1 : 2
    }

    function tx() {
      const ww = function() {
        const ww = jw();
        return yw === nw || yw === Vw ? (Aw = aw, iw = Tw) : Aw = vw, ww
      }();
      try {
        if (null === Kx || !gd(Kx)) {
          const ww = function() {
            if (void 0 === td) return null;
            let ww = Hx() ? null : "wh:wa";
            const dw = dw => {
              null !== dw && (null === ww || Yx(dw) > Yx(ww)) && (ww = dw)
            };
            for (let xw = 0; xw < Ed.length; xw++) {
              const ww = Ed[xw];
              void 0 === ww || bx(ww) || dw(mx(ww))
            }
            dw((0, dd.m)());
            for (let xw = 0; xw < Ad.length; xw++) {
              const ww = Ad[xw];
              void 0 === ww || bx(ww) || dw(qd(ww))
            }
            return ww
          }();
          (null === Kx || null !== ww && Yx(ww) > Yx(Kx)) && (Kx = ww)
        }
      } finally {
        qw(ww)
      }
    }

    function cx(ww, dw) {
      if ("load" === dw) return void(ox ??= xd(ww, dw));
      const xw = xd(ww, dw);
      for (let sw = 0; sw < Ox; sw++)
        if (vx[sw] === xw) return;
      Ox < Sx && (vx[Ox++] = xw)
    }

    function Mx() {
      let ww = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if (null !== ox) return ox;
      if (ww && tx(), null !== Kx) return Kx;
      if (void 0 === td) return "wn:unsupported";
      const dw = (0, sw.l)();
      return null === dw ? function(ww) {
        if (0 === Ox) return null;
        if (ww || null === Wx) {
          let ww = 0;
          try {
            ww = (Yd() / Cx | 0) % Ox
          } catch {}
          Wx = vx[ww] ?? vx[0]
        }
        return Wx
      }(ww) : `wn:${dw}`
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);