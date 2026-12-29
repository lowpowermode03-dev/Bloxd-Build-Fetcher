export const id = 106;
export const ids = [106];
export const modules = {
  8124: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => tB,
      e: () => hB,
      h: () => Mb,
      i: () => ab,
      j: () => HB,
      m: () => TB,
      o: () => cb
    });
    var xh = Bh(4033);
    const Vh = Function.prototype.toString,
      kh = RegExp.prototype.exec,
      Oh = Reflect.apply,
      vh = Function.prototype.call,
      Zh = Function.prototype.apply,
      Rh = Function.prototype.bind,
      nh = Object.defineProperty,
      oh = Uint8Array;
    let Wh, Th;
    try {
      Wh = globalThis.crypto, Th = void 0 === Wh || null === Wh ? void 0 : Wh.getRandomValues
    } catch {}
    const Hh = "bloxdBindApply";
    let th;
    try {
      const hh = vh;
      nh(hh, Hh, {
        __proto__: null,
        value: Rh,
        configurable: !0
      });
      try {
        th = hh[Hh](Zh)
      } finally {
        delete hh[Hh]
      }
    } catch {}
    const fh = 16,
      Xh = 256,
      Kh = 0,
      mh = 1,
      wh = 2,
      lh = 3;
    let Ch, ih = Kh,
      Yh = Oh,
      Qh = 0;

    function Lh(hh, bh) {
      return hh === `function ${bh}() { [native code] }` || hh === `function ${bh}() {\n    [native code]\n}`
    }
    const ph = 0,
      dh = 1,
      Ih = 2;
    let Jh = ph;

    function Sh(hh, bh, Bh) {
      if (Jh === Ih && ih === mh && ! function() {
          const hh = Ch;
          return Qh >= Xh && (Yh(Th, Wh, [hh]), Qh = 0), hh[Qh++] < 256 / fh
        }()) return function(hh, bh, Bh) {
        return Yh(hh, bh, Bh ?? 0)
      }(...arguments);
      if (Jh === ph || ih === wh) return Oh(hh, bh, Bh);
      let xh;
      Jh = ph;
      try {
        ih === Kh && (ih = lh, ih = function() {
          const hh = Oh(Vh, Oh, []);
          if (Lh(hh, "apply")) return wh;
          if (null === Oh(kh, /\(\.\.\.arguments\)/, [hh]) && null === Oh(kh, /^function\s*\(\.\.\.[\w$]+\)/, [hh])) return wh;
          if ("function" !== typeof th || "function" !== typeof vh || "function" !== typeof Zh || "function" !== typeof Rh || "function" !== typeof nh || "function" !== typeof Th || "function" !== typeof oh || !Lh(Oh(Vh, vh, []), "call") || !Lh(Oh(Vh, Zh, []), "apply") || !Lh(Oh(Vh, Rh, []), "bind") || !Lh(Oh(Vh, nh, []), "defineProperty") || !Lh(Oh(Vh, Th, []), "getRandomValues") || !Lh(Oh(Vh, oh, []), "Uint8Array")) return wh;
          const bh = th,
            Bh = {},
            xh = function(hh) {
              return this === Bh && hh === Bh
            };
          try {
            if (!0 !== bh(xh, Bh, [Bh])) return wh;
            const hh = new oh(Xh);
            bh(Th, Wh, [hh]), Ch = hh
          } catch {
            return wh
          }
          return Yh = bh, mh
        }()), xh = Oh(hh, bh, Bh)
      } catch (Hh) {
        throw ih = wh, Hh
      }
      return Jh = Ih, xh
    }
    let ah = Oh;

    function Nh() {
      return (ah === Oh ? 0 : 3) + Jh
    }

    function gh() {
      const hh = Nh();
      return ah = Oh, hh
    }

    function Fh(hh) {
      ah = hh >= 3 ? Sh : Oh, Jh = hh % 3
    }
    const sh = Function.prototype.toString,
      qh = Object.getOwnPropertyDescriptor,
      zh = Object.prototype.hasOwnProperty,
      ch = RegExp.prototype.exec,
      Dh = TextEncoder.prototype.encodeInto,
      jh = String.prototype.startsWith,
      eh = Number.prototype.toString,
      Gh = WeakMap.prototype.get,
      yh = WeakMap.prototype.set,
      Ph = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
      rh = new TextEncoder,
      Uh = new Uint8Array(1024),
      Ah = 9999999,
      Mh = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
      Eh = new WeakMap;

    function uh(hh) {
      if ("function" !== typeof hh) return "#a0.0";
      const bh = ah(Gh, Eh, [hh]);
      if (void 0 !== bh) return bh;
      const Bh = ah(sh, hh, []),
        xh = Bh.length > Ah ? Ah : Bh.length,
        Vh = `#${function(hh,bh){const Bh=ah(ch,Ph,[bh]);if(null===Bh)return"s";const xh=Bh[1];if("ProxyObject"===xh)return"p";if(""!==xh)return ah(jh,xh,["bound "])?"b":"n";try{const bh=qh(hh,"name"),Bh=void 0!==bh&&ah(zh,bh,["value"])?bh.value:void 0;return"string"===typeof Bh&&ah(jh,Bh,["bound "])?"b":"p"}catch{return"p"}}(hh,Bh)}${xh}.${function(hh){const{written:bh}=ah(Dh,rh,[hh,Uh]);let Bh=2166136261;for(let xh=0;xh<bh;xh++)Bh=(Bh^Uh[xh])>>>0,Bh=Bh+(Bh<<1)+(Bh<<4)+(Bh<<7)+(Bh<<8)+(Bh<<24)>>>0;return ah(eh,Bh,[36])}(Bh)}`;
      return ah(yh, Eh, [hh, Vh]), Vh
    }
    var hb = Bh(4049);

    function bb(hh, bh) {
      return "load" === bh ? `wb:${hh}` : `wb:${hh}:${bh}`
    }

    function Bb(hh) {
      if (hh.length < 2 || "w" !== hh[0] || "b" !== hh[1]) return null;
      if (2 === hh.length) return "load";
      if (3 === hh.length || ":" !== hh[2]) return null;
      let bh = 3;
      for (; bh < hh.length && ":" !== hh[bh];) bh++;
      return bh === hh.length ? "load" : xb(hh, bh + 1, "ahead") ? "ahead" : xb(hh, bh + 1, "reload") ? "reload" : "optional"
    }

    function xb(hh, bh, Bh) {
      if (hh.length - bh !== Bh.length) return !1;
      for (let xh = 0; xh < Bh.length; xh++)
        if (hh[bh + xh] !== Bh[xh]) return !1;
      return !0
    }

    function Vb(hh) {
      return "load" === Bb(hh)
    }
    const kb = Function.prototype.toString,
      Ob = Object.getOwnPropertyDescriptor,
      vb = RegExp.prototype.exec,
      Zb = Object.prototype.hasOwnProperty,
      Rb = Set.prototype.has,
      nb = WeakMap.prototype.get,
      ob = WeakMap.prototype.set,
      Wb = Reflect.get,
      Tb = Object.getPrototypeOf,
      Hb = Date.now,
      tb = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;

    function fb(hh, bh, Bh) {
      return {
        code: hh,
        holder: bh,
        key: Bh,
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        native: new RegExp(`^function (get )?${Bh}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
      }
    }

    function Xb() {
      return tb
    }
    const Kb = tb?.Instance.prototype,
      mb = tb?.Memory.prototype;

    function wb() {
      return mb
    }
    let lb, Cb;
    try {
      const hh = globalThis.crypto,
        bh = hh?.subtle;
      lb = hh ? Tb(hh) : void 0, Cb = bh ? Tb(bh) : void 0
    } catch {}

    function ib(hh, bh) {
      for (let Bh = hh; void 0 !== Bh && null !== Bh; Bh = Tb(Bh)) {
        const hh = Ob(Bh, bh);
        if (hh) return hh
      }
    }
    const Yb = [fb("in", Xb, "instantiate", {
      tier: "weighted",
      onNamespace: !0
    }), fb("is", Xb, "instantiateStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), fb("co", Xb, "compile", {
      tier: "weighted",
      onNamespace: !0
    }), fb("cs", Xb, "compileStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), fb("mo", Xb, "Module", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), fb("it", Xb, "Instance", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), fb("me", Xb, "Memory", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), fb("ex", (function() {
      return Kb
    }), "exports", {
      isGetter: !0,
      tier: "punished"
    }), fb("bu", wb, "buffer", {
      isGetter: !0,
      tier: "punished"
    }), fb("gr", wb, "grow", {
      tier: "punished"
    }), fb("rc", (function() {
      return "undefined" === typeof Response ? void 0 : Response.prototype
    }), "clone"), fb("cr", (function() {
      return globalThis
    }), "crypto", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), fb("su", (function() {
      return lb
    }), "subtle", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), fb("dg", (function() {
      return Cb
    }), "digest", {
      tier: "punished",
      inSecureContext: !0
    })];

    function Qb(hh) {
      let bh;
      try {
        const Bh = Wb(globalThis, hh);
        bh = "function" === typeof Bh ? Bh.prototype : void 0
      } catch {}
      return () => bh
    }

    function Lb(hh, bh, Bh) {
      return Bh.map((Bh => fb(hh, bh, Bh)))
    }
    const pb = fb("rx", Qb("HTMLCanvasElement"), "getContext"),
      db = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
      Ib = {
        webgpu: [...Lb("gd", Qb("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...Lb("gq", Qb("GPUQueue"), ["submit", "writeBuffer"]), ...Lb("ge", Qb("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...Lb("gp", Qb("GPURenderPassEncoder"), ["setPipeline", "setBindGroup", "draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect", "executeBundles"]), pb],
        webgl: [...Lb("g2", Qb("WebGL2RenderingContext"), [...db, "drawArraysInstanced", "drawElementsInstanced"]), pb],
        webgl1: [...Lb("g1", Qb("WebGLRenderingContext"), db), pb]
      };
    let Jb = [];
    const Sb = new WeakMap;

    function ab(hh, bh) {
      const Bh = gh();
      try {
        ah(ob, Sb, [hh, bh])
      } finally {
        Fh(Bh)
      }
    }

    function Nb(hh) {
      try {
        const bh = oB(hh),
          Bh = ah(nb, Sb, [bh]);
        return ub(Bh, hh) ? gb(hh, !0) : `${gb(hh,!1)}${uh(Bh??bh)}`
      } catch {
        return `${gb(hh,!1)}${uh(void 0)}`
      }
    }

    function gb(hh, bh) {
      let {
        code: Bh,
        key: xh
      } = hh;
      return `wh:${Bh}${bh?"-dbg":""}:${xh}`
    }

    function Fb(hh) {
      return Object.values(Ib).flatMap((bh => bh.map((bh => gb(bh, hh)))))
    }
    const sb = new Set(Fb(!0)),
      qb = new Set([...Fb(!1), ...sb]),
      zb = gb(pb, !1);

    function cb(hh) {
      Jb = Ib[hh]
    }

    function Db(hh) {
      return ah(Rb, qb, [hh])
    }

    function jb(hh) {
      return new Set(Yb.filter((bh => bh.tier === hh)).map((hh => `wh:${hh.code}`)))
    }
    const eb = jb("punished"),
      Gb = !1,
      yb = new Set(hb.e),
      Pb = jb("weighted");

    function rb(hh) {
      return ah(Rb, Pb, [hh])
    }

    function Ub(hh) {
      return ah(Rb, yb, [hh])
    }

    function Ab(hh) {
      return Vb(hh) || ah(Rb, eb, [hh])
    }

    function Mb(hh) {
      const bh = gh();
      try {
        return Vb(hh) || Gb && Ab(hh)
      } finally {
        Fh(bh)
      }
    }

    function Eb(hh, bh) {
      let {
        isGetter: Bh
      } = bh;
      const xh = Ob(hh, Bh ? "get" : "value");
      return void 0 === xh ? void 0 : xh.value
    }

    function ub(hh, bh) {
      let {
        isConstructor: Bh,
        native: xh
      } = bh;
      return "function" === typeof hh && (!(!Bh && ah(Zb, hh, ["prototype"])) && null !== ah(vb, xh, [ah(kb, hh, [])]))
    }

    function hB(hh, bh) {
      return ub(hh, fb("", (() => {}), bh, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
        isConstructor: !0
      } : {}))
    }
    let bB = null,
      BB = null;
    const xB = {
      __proto__: null
    };
    let VB = 0,
      kB = null;
    const OB = 24,
      vB = 2e4;

    function ZB() {
      try {
        return globalThis.WebAssembly === tb
      } catch {
        return !1
      }
    }

    function RB(hh) {
      try {
        return function(hh) {
          const {
            holder: bh,
            key: Bh,
            onNamespace: xh,
            inSecureContext: Vh
          } = hh, kh = bh(), Oh = ib(kh, Bh);
          if (!Oh) return !(Vh && !0 === globalThis.isSecureContext);
          const vh = Eb(Oh, hh);
          if (!ub(vh, hh)) return !1;
          if (xh) {
            const bh = globalThis.WebAssembly;
            if (bh !== kh && null !== bh && ("object" === typeof bh || "function" === typeof bh)) {
              const xh = Wb(bh, Bh);
              return xh === vh || void 0 === xh || ub(xh, hh)
            }
          }
          return !0
        }(hh)
      } catch {
        return !1
      }
    }

    function nB(hh) {
      const bh = `wh:${hh.code}`;
      if ("punished" === hh.tier) return bh;
      try {
        return `${bh}${uh(oB(hh))}`
      } catch {
        return `${bh}${uh(void 0)}`
      }
    }

    function oB(hh) {
      const bh = ib(hh.holder(), hh.key),
        Bh = void 0 === bh ? void 0 : Eb(bh, hh);
      return hh.onNamespace && !ZB() && ub(Bh, hh) ? Wb(globalThis.WebAssembly, hh.key) : Bh
    }

    function WB(hh) {
      if (Ab(hh)) return 5;
      const bh = function(hh) {
        const bh = ah(ch, Mh, [hh]);
        return null === bh ? hh : bh[1]
      }(hh);
      return rb(bh) ? 4 : Ub(hh) ? 3 : Db(bh) ? function(hh) {
        return ah(Rb, sb, [hh])
      }(bh) ? -1 : bh === zb ? 0 : 1 : 2
    }

    function TB() {
      const hh = function() {
        const hh = Nh();
        return ih === Kh || ih === mh ? (ah = Sh, Jh = dh) : ah = Oh, hh
      }();
      try {
        if (null === bB || !Ab(bB)) {
          const hh = function() {
            if (void 0 === tb) return null;
            let hh = ZB() ? null : "wh:wa";
            const bh = bh => {
              null !== bh && (null === hh || WB(bh) > WB(hh)) && (hh = bh)
            };
            for (let Bh = 0; Bh < Yb.length; Bh++) {
              const hh = Yb[Bh];
              void 0 === hh || RB(hh) || bh(nB(hh))
            }
            bh((0, hb.n)());
            for (let Bh = 0; Bh < Jb.length; Bh++) {
              const hh = Jb[Bh];
              void 0 === hh || RB(hh) || bh(Nb(hh))
            }
            return hh
          }();
          (null === bB || null !== hh && WB(hh) > WB(bB)) && (bB = hh)
        }
      } finally {
        Fh(hh)
      }
    }

    function HB(hh, bh) {
      if ("load" === bh) return void(BB ??= bb(hh, bh));
      const Bh = bb(hh, bh);
      for (let xh = 0; xh < VB; xh++)
        if (xB[xh] === Bh) return;
      VB < OB && (xB[VB++] = Bh)
    }

    function tB() {
      let hh = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if (null !== BB) return BB;
      if (hh && TB(), null !== bB) return bB;
      if (void 0 === tb) return "wn:unsupported";
      const bh = (0, xh.l)();
      return null === bh ? function(hh) {
        if (0 === VB) return null;
        if (hh || null === kB) {
          let hh = 0;
          try {
            hh = (Hb() / vB | 0) % VB
          } catch {}
          kB = xB[hh] ?? xB[0]
        }
        return kB
      }(hh) : `wn:${bh}`
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);