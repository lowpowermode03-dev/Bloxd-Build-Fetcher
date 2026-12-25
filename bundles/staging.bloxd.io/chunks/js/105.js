export const id = 105;
export const ids = [105];
export const modules = {
  7806: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => WB,
      e: () => rB,
      h: () => Rr,
      k: () => ar,
      o: () => iB,
      p: () => MB,
      t: () => Ar
    });
    var kt = Bt(3299);
    const St = Function.prototype.toString,
      Nt = RegExp.prototype.exec,
      gt = Reflect.apply,
      Lt = Function.prototype.call,
      Yt = Function.prototype.apply,
      Dt = Function.prototype.bind,
      dt = Object.defineProperty,
      xt = Uint8Array;
    let nt, Ut;
    try {
      nt = globalThis.crypto, Ut = void 0 === nt || null === nt ? void 0 : nt.getRandomValues
    } catch {}
    const Mt = "bloxdBindApply";
    let it;
    try {
      const tt = Lt;
      dt(tt, Mt, {
        __proto__: null,
        value: Dt,
        configurable: !0
      });
      try {
        it = tt[Mt](Yt)
      } finally {
        delete tt[Mt]
      }
    } catch {}
    const Wt = 16,
      ft = 256,
      Kt = 0,
      Zt = 1,
      Xt = 2,
      Qt = 3;
    let wt, ht = Kt,
      Ot = gt,
      jt = 0;

    function Pt(tt, rt) {
      return tt === `function ${rt}() { [native code] }` || tt === `function ${rt}() {\n    [native code]\n}`
    }
    const ct = 0,
      bt = 1,
      mt = 2;
    let yt = ct;

    function Ft(tt, rt, Bt) {
      if (yt === mt && ht === Zt && ! function() {
          const tt = wt;
          return jt >= ft && (Ot(Ut, nt, [tt]), jt = 0), tt[jt++] < 256 / Wt
        }()) return function(tt, rt, Bt) {
        return Ot(tt, rt, Bt ?? 0)
      }(...arguments);
      if (yt === ct || ht === Xt) return gt(tt, rt, Bt);
      let kt;
      yt = ct;
      try {
        ht === Kt && (ht = Qt, ht = function() {
          const tt = gt(St, gt, []);
          if (Pt(tt, "apply")) return Xt;
          if (null === gt(Nt, /\(\.\.\.arguments\)/, [tt]) && null === gt(Nt, /^function\s*\(\.\.\.[\w$]+\)/, [tt])) return Xt;
          if ("function" !== typeof it || "function" !== typeof Lt || "function" !== typeof Yt || "function" !== typeof Dt || "function" !== typeof dt || "function" !== typeof Ut || "function" !== typeof xt || !Pt(gt(St, Lt, []), "call") || !Pt(gt(St, Yt, []), "apply") || !Pt(gt(St, Dt, []), "bind") || !Pt(gt(St, dt, []), "defineProperty") || !Pt(gt(St, Ut, []), "getRandomValues") || !Pt(gt(St, xt, []), "Uint8Array")) return Xt;
          const rt = it,
            Bt = {},
            kt = function(tt) {
              return this === Bt && tt === Bt
            };
          try {
            if (!0 !== rt(kt, Bt, [Bt])) return Xt;
            const tt = new xt(ft);
            rt(Ut, nt, [tt]), wt = tt
          } catch {
            return Xt
          }
          return Ot = rt, Zt
        }()), kt = gt(tt, rt, Bt)
      } catch (Mt) {
        throw ht = Xt, Mt
      }
      return yt = mt, kt
    }
    let pt = gt;

    function st() {
      return (pt === gt ? 0 : 3) + yt
    }

    function Ct() {
      const tt = st();
      return pt = gt, tt
    }

    function Vt(tt) {
      pt = tt >= 3 ? Ft : gt, yt = tt % 3
    }
    const Tt = Function.prototype.toString,
      ut = Object.getOwnPropertyDescriptor,
      Jt = Object.prototype.hasOwnProperty,
      At = RegExp.prototype.exec,
      qt = TextEncoder.prototype.encodeInto,
      zt = String.prototype.startsWith,
      lt = Number.prototype.toString,
      ot = WeakMap.prototype.get,
      et = WeakMap.prototype.set,
      Ht = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
      vt = new TextEncoder,
      It = new Uint8Array(1024),
      Gt = 9999999,
      Rt = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
      Et = new WeakMap;

    function tr(tt) {
      if ("function" !== typeof tt) return "#a0.0";
      const rt = pt(ot, Et, [tt]);
      if (void 0 !== rt) return rt;
      const Bt = pt(Tt, tt, []),
        kt = Bt.length > Gt ? Gt : Bt.length,
        St = `#${function(tt,rt){const Bt=pt(At,Ht,[rt]);if(null===Bt)return"s";const kt=Bt[1];if("ProxyObject"===kt)return"p";if(""!==kt)return pt(zt,kt,["bound "])?"b":"n";try{const rt=ut(tt,"name"),Bt=void 0!==rt&&pt(Jt,rt,["value"])?rt.value:void 0;return"string"===typeof Bt&&pt(zt,Bt,["bound "])?"b":"p"}catch{return"p"}}(tt,Bt)}${kt}.${function(tt){const{written:rt}=pt(qt,vt,[tt,It]);let Bt=2166136261;for(let kt=0;kt<rt;kt++)Bt=(Bt^It[kt])>>>0,Bt=Bt+(Bt<<1)+(Bt<<4)+(Bt<<7)+(Bt<<8)+(Bt<<24)>>>0;return pt(lt,Bt,[36])}(Bt)}`;
      return pt(et, Et, [tt, St]), St
    }
    var rr = Bt(3318);

    function Br(tt, rt) {
      return "load" === rt ? `wb:${tt}` : `wb:${tt}:${rt}`
    }

    function kr(tt) {
      if (tt.length < 2 || "w" !== tt[0] || "b" !== tt[1]) return null;
      if (2 === tt.length) return "load";
      if (3 === tt.length || ":" !== tt[2]) return null;
      let rt = 3;
      for (; rt < tt.length && ":" !== tt[rt];) rt++;
      return rt === tt.length ? "load" : Sr(tt, rt + 1, "ahead") ? "ahead" : Sr(tt, rt + 1, "reload") ? "reload" : "optional"
    }

    function Sr(tt, rt, Bt) {
      if (tt.length - rt !== Bt.length) return !1;
      for (let kt = 0; kt < Bt.length; kt++)
        if (tt[rt + kt] !== Bt[kt]) return !1;
      return !0
    }

    function Nr(tt) {
      return "load" === kr(tt)
    }
    const gr = Function.prototype.toString,
      Lr = Object.getOwnPropertyDescriptor,
      Yr = RegExp.prototype.exec,
      Dr = Object.prototype.hasOwnProperty,
      dr = Set.prototype.has,
      xr = WeakMap.prototype.get,
      nr = WeakMap.prototype.set,
      Ur = Reflect.get,
      Mr = Object.getPrototypeOf,
      ir = Date.now,
      Wr = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;

    function fr(tt, rt, Bt) {
      return {
        code: tt,
        holder: rt,
        key: Bt,
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        native: new RegExp(`^function (get )?${Bt}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
      }
    }

    function Kr() {
      return Wr
    }
    const Zr = Wr?.Instance.prototype,
      Xr = Wr?.Memory.prototype;

    function Qr() {
      return Xr
    }
    let wr, hr;
    try {
      const tt = globalThis.crypto,
        rt = tt?.subtle;
      wr = tt ? Mr(tt) : void 0, hr = rt ? Mr(rt) : void 0
    } catch {}

    function Or(tt, rt) {
      for (let Bt = tt; void 0 !== Bt && null !== Bt; Bt = Mr(Bt)) {
        const tt = Lr(Bt, rt);
        if (tt) return tt
      }
    }
    const jr = [fr("in", Kr, "instantiate", {
      tier: "weighted",
      onNamespace: !0
    }), fr("is", Kr, "instantiateStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), fr("co", Kr, "compile", {
      tier: "weighted",
      onNamespace: !0
    }), fr("cs", Kr, "compileStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), fr("mo", Kr, "Module", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), fr("it", Kr, "Instance", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), fr("me", Kr, "Memory", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), fr("ex", (function() {
      return Zr
    }), "exports", {
      isGetter: !0,
      tier: "punished"
    }), fr("bu", Qr, "buffer", {
      isGetter: !0,
      tier: "punished"
    }), fr("gr", Qr, "grow", {
      tier: "punished"
    }), fr("rc", (function() {
      return "undefined" === typeof Response ? void 0 : Response.prototype
    }), "clone"), fr("cr", (function() {
      return globalThis
    }), "crypto", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), fr("su", (function() {
      return wr
    }), "subtle", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), fr("dg", (function() {
      return hr
    }), "digest", {
      tier: "punished",
      inSecureContext: !0
    })];

    function Pr(tt) {
      let rt;
      try {
        const Bt = Ur(globalThis, tt);
        rt = "function" === typeof Bt ? Bt.prototype : void 0
      } catch {}
      return () => rt
    }

    function cr(tt, rt, Bt) {
      return Bt.map((Bt => fr(tt, rt, Bt)))
    }
    const br = fr("rx", Pr("HTMLCanvasElement"), "getContext"),
      mr = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
      yr = {
        webgpu: [...cr("gd", Pr("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...cr("gq", Pr("GPUQueue"), ["submit", "writeBuffer"]), ...cr("ge", Pr("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...cr("gp", Pr("GPURenderPassEncoder"), ["setPipeline", "setBindGroup", "draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect", "executeBundles"]), br],
        webgl: [...cr("g2", Pr("WebGL2RenderingContext"), [...mr, "drawArraysInstanced", "drawElementsInstanced"]), br],
        webgl1: [...cr("g1", Pr("WebGLRenderingContext"), mr), br]
      };
    let Fr = [];
    const pr = new WeakMap;

    function ar(tt, rt) {
      const Bt = Ct();
      try {
        pt(nr, pr, [tt, rt])
      } finally {
        Vt(Bt)
      }
    }

    function sr(tt) {
      try {
        const rt = nB(tt),
          Bt = pt(xr, pr, [rt]);
        return tB(Bt, tt) ? Cr(tt, !0) : `${Cr(tt,!1)}${tr(Bt??rt)}`
      } catch {
        return `${Cr(tt,!1)}${tr(void 0)}`
      }
    }

    function Cr(tt, rt) {
      let {
        code: Bt,
        key: kt
      } = tt;
      return `wh:${Bt}${rt?"-dbg":""}:${kt}`
    }

    function Vr(tt) {
      return Object.values(yr).flatMap((rt => rt.map((rt => Cr(rt, tt)))))
    }
    const Tr = new Set(Vr(!0)),
      ur = new Set([...Vr(!1), ...Tr]),
      Jr = Cr(br, !1);

    function Ar(tt) {
      Fr = yr[tt]
    }

    function qr(tt) {
      return pt(dr, ur, [tt])
    }

    function zr(tt) {
      return new Set(jr.filter((rt => rt.tier === tt)).map((tt => `wh:${tt.code}`)))
    }
    const lr = zr("punished"),
      or = !1,
      er = new Set(rr.c),
      Hr = zr("weighted");

    function vr(tt) {
      return pt(dr, Hr, [tt])
    }

    function Ir(tt) {
      return pt(dr, er, [tt])
    }

    function Gr(tt) {
      return Nr(tt) || pt(dr, lr, [tt])
    }

    function Rr(tt) {
      const rt = Ct();
      try {
        return Nr(tt) || or && Gr(tt)
      } finally {
        Vt(rt)
      }
    }

    function Er(tt, rt) {
      let {
        isGetter: Bt
      } = rt;
      const kt = Lr(tt, Bt ? "get" : "value");
      return void 0 === kt ? void 0 : kt.value
    }

    function tB(tt, rt) {
      let {
        isConstructor: Bt,
        native: kt
      } = rt;
      return "function" === typeof tt && (!(!Bt && pt(Dr, tt, ["prototype"])) && null !== pt(Yr, kt, [pt(gr, tt, [])]))
    }

    function rB(tt, rt) {
      return tB(tt, fr("", (() => {}), rt, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
        isConstructor: !0
      } : {}))
    }
    let BB = null,
      kB = null;
    const SB = {
      __proto__: null
    };
    let NB = 0,
      gB = null;
    const LB = 24,
      YB = 2e4;

    function DB() {
      try {
        return globalThis.WebAssembly === Wr
      } catch {
        return !1
      }
    }

    function dB(tt) {
      try {
        return function(tt) {
          const {
            holder: rt,
            key: Bt,
            onNamespace: kt,
            inSecureContext: St
          } = tt, Nt = rt(), gt = Or(Nt, Bt);
          if (!gt) return !(St && !0 === globalThis.isSecureContext);
          const Lt = Er(gt, tt);
          if (!tB(Lt, tt)) return !1;
          if (kt) {
            const rt = globalThis.WebAssembly;
            if (rt !== Nt && null !== rt && ("object" === typeof rt || "function" === typeof rt)) {
              const kt = Ur(rt, Bt);
              return kt === Lt || void 0 === kt || tB(kt, tt)
            }
          }
          return !0
        }(tt)
      } catch {
        return !1
      }
    }

    function xB(tt) {
      const rt = `wh:${tt.code}`;
      if ("punished" === tt.tier) return rt;
      try {
        return `${rt}${tr(nB(tt))}`
      } catch {
        return `${rt}${tr(void 0)}`
      }
    }

    function nB(tt) {
      const rt = Or(tt.holder(), tt.key),
        Bt = void 0 === rt ? void 0 : Er(rt, tt);
      return tt.onNamespace && !DB() && tB(Bt, tt) ? Ur(globalThis.WebAssembly, tt.key) : Bt
    }

    function UB(tt) {
      if (Gr(tt)) return 5;
      const rt = function(tt) {
        const rt = pt(At, Rt, [tt]);
        return null === rt ? tt : rt[1]
      }(tt);
      return vr(rt) ? 4 : Ir(tt) ? 3 : qr(rt) ? function(tt) {
        return pt(dr, Tr, [tt])
      }(rt) ? -1 : rt === Jr ? 0 : 1 : 2
    }

    function MB() {
      const tt = function() {
        const tt = st();
        return ht === Kt || ht === Zt ? (pt = Ft, yt = bt) : pt = gt, tt
      }();
      try {
        if (null === BB || !Gr(BB)) {
          const tt = function() {
            if (void 0 === Wr) return null;
            let tt = DB() ? null : "wh:wa";
            const rt = rt => {
              null !== rt && (null === tt || UB(rt) > UB(tt)) && (tt = rt)
            };
            for (let Bt = 0; Bt < jr.length; Bt++) {
              const tt = jr[Bt];
              void 0 === tt || dB(tt) || rt(xB(tt))
            }
            rt((0, rr.n)());
            for (let Bt = 0; Bt < Fr.length; Bt++) {
              const tt = Fr[Bt];
              void 0 === tt || dB(tt) || rt(sr(tt))
            }
            return tt
          }();
          (null === BB || null !== tt && UB(tt) > UB(BB)) && (BB = tt)
        }
      } finally {
        Vt(tt)
      }
    }

    function iB(tt, rt) {
      if ("load" === rt) return void(kB ??= Br(tt, rt));
      const Bt = Br(tt, rt);
      for (let kt = 0; kt < NB; kt++)
        if (SB[kt] === Bt) return;
      NB < LB && (SB[NB++] = Bt)
    }

    function WB() {
      let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if (null !== kB) return kB;
      if (tt && MB(), null !== BB) return BB;
      if (void 0 === Wr) return "wn:unsupported";
      const rt = (0, kt.n)();
      return null === rt ? function(tt) {
        if (0 === NB) return null;
        if (tt || null === gB) {
          let tt = 0;
          try {
            tt = (ir() / YB | 0) % NB
          } catch {}
          gB = SB[tt] ?? SB[0]
        }
        return gB
      }(tt) : `wn:${rt}`
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);