export const id = 104;
export const ids = [104];
export const modules = {
  7574: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => gG,
      f: () => GG,
      i: () => sm,
      m: () => wm,
      p: () => UG,
      s: () => XG,
      t: () => Bm
    });
    var Qk = Gk(3358);
    const hk = Function.prototype.toString,
      ck = RegExp.prototype.exec,
      xk = Reflect.apply,
      Hk = Function.prototype.call,
      Jk = Function.prototype.apply,
      dk = Function.prototype.bind,
      Zk = Object.defineProperty,
      jk = Uint8Array;
    let Mk, nk;
    try {
      Mk = globalThis.crypto, nk = void 0 === Mk || null === Mk ? void 0 : Mk.getRandomValues
    } catch {}
    const ek = "bloxdBindApply";
    let Xk;
    try {
      const kk = Hk;
      Zk(kk, ek, {
        __proto__: null,
        value: dk,
        configurable: !0
      });
      try {
        Xk = kk[ek](Jk)
      } finally {
        delete kk[ek]
      }
    } catch {}
    const Uk = 16,
      gk = 256,
      lk = 0,
      pk = 1,
      qk = 2,
      Ck = 3;
    let Rk, Pk = lk,
      Lk = xk,
      ik = 0;

    function Ik(kk, mk) {
      return kk === `function ${mk}() { [native code] }` || kk === `function ${mk}() {\n    [native code]\n}`
    }
    const Tk = 0,
      vk = 1,
      Sk = 2;
    let uk = Tk;

    function Dk(kk, mk, Gk) {
      if (uk === Sk && Pk === pk && ! function() {
          const kk = Rk;
          return ik >= gk && (Lk(nk, Mk, [kk]), ik = 0), kk[ik++] < 256 / Uk
        }()) return function(kk, mk, Gk) {
        return Lk(kk, mk, Gk ?? 0)
      }(...arguments);
      if (uk === Tk || Pk === qk) return xk(kk, mk, Gk);
      let Qk;
      uk = Tk;
      try {
        Pk === lk && (Pk = Ck, Pk = function() {
          const kk = xk(hk, xk, []);
          if (Ik(kk, "apply")) return qk;
          if (null === xk(ck, /\(\.\.\.arguments\)/, [kk]) && null === xk(ck, /^function\s*\(\.\.\.[\w$]+\)/, [kk])) return qk;
          if ("function" !== typeof Xk || "function" !== typeof Hk || "function" !== typeof Jk || "function" !== typeof dk || "function" !== typeof Zk || "function" !== typeof nk || "function" !== typeof jk || !Ik(xk(hk, Hk, []), "call") || !Ik(xk(hk, Jk, []), "apply") || !Ik(xk(hk, dk, []), "bind") || !Ik(xk(hk, Zk, []), "defineProperty") || !Ik(xk(hk, nk, []), "getRandomValues") || !Ik(xk(hk, jk, []), "Uint8Array")) return qk;
          const mk = Xk,
            Gk = {},
            Qk = function(kk) {
              return this === Gk && kk === Gk
            };
          try {
            if (!0 !== mk(Qk, Gk, [Gk])) return qk;
            const kk = new jk(gk);
            mk(nk, Mk, [kk]), Rk = kk
          } catch {
            return qk
          }
          return Lk = mk, pk
        }()), Qk = xk(kk, mk, Gk)
      } catch (ek) {
        throw Pk = qk, ek
      }
      return uk = Sk, Qk
    }
    let ak = xk;

    function wk() {
      return (ak === xk ? 0 : 3) + uk
    }

    function Ek() {
      const kk = wk();
      return ak = xk, kk
    }

    function Yk(kk) {
      ak = kk >= 3 ? Dk : xk, uk = kk % 3
    }
    const Ok = Function.prototype.toString,
      Kk = Object.getOwnPropertyDescriptor,
      bk = Object.prototype.hasOwnProperty,
      tk = RegExp.prototype.exec,
      Bk = TextEncoder.prototype.encodeInto,
      Nk = String.prototype.startsWith,
      Wk = Number.prototype.toString,
      Vk = WeakMap.prototype.get,
      zk = WeakMap.prototype.set,
      Ak = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
      yk = new TextEncoder,
      Fk = new Uint8Array(1024),
      fk = 9999999,
      rk = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
      sk = new WeakMap;

    function km(kk) {
      if ("function" !== typeof kk) return "#a0.0";
      const mk = ak(Vk, sk, [kk]);
      if (void 0 !== mk) return mk;
      const Gk = ak(Ok, kk, []),
        Qk = Gk.length > fk ? fk : Gk.length,
        hk = `#${function(kk,mk){const Gk=ak(tk,Ak,[mk]);if(null===Gk)return"s";const Qk=Gk[1];if("ProxyObject"===Qk)return"p";if(""!==Qk)return ak(Nk,Qk,["bound "])?"b":"n";try{const mk=Kk(kk,"name"),Gk=void 0!==mk&&ak(bk,mk,["value"])?mk.value:void 0;return"string"===typeof Gk&&ak(Nk,Gk,["bound "])?"b":"p"}catch{return"p"}}(kk,Gk)}${Qk}.${function(kk){const{written:mk}=ak(Bk,yk,[kk,Fk]);let Gk=2166136261;for(let Qk=0;Qk<mk;Qk++)Gk=(Gk^Fk[Qk])>>>0,Gk=Gk+(Gk<<1)+(Gk<<4)+(Gk<<7)+(Gk<<8)+(Gk<<24)>>>0;return ak(Wk,Gk,[36])}(Gk)}`;
      return ak(zk, sk, [kk, hk]), hk
    }
    var mm = Gk(3378);

    function Gm(kk, mk) {
      return "load" === mk ? `wb:${kk}` : `wb:${kk}:${mk}`
    }

    function Qm(kk) {
      if (kk.length < 2 || "w" !== kk[0] || "b" !== kk[1]) return null;
      if (2 === kk.length) return "load";
      if (3 === kk.length || ":" !== kk[2]) return null;
      let mk = 3;
      for (; mk < kk.length && ":" !== kk[mk];) mk++;
      return mk === kk.length ? "load" : hm(kk, mk + 1, "ahead") ? "ahead" : hm(kk, mk + 1, "reload") ? "reload" : "optional"
    }

    function hm(kk, mk, Gk) {
      if (kk.length - mk !== Gk.length) return !1;
      for (let Qk = 0; Qk < Gk.length; Qk++)
        if (kk[mk + Qk] !== Gk[Qk]) return !1;
      return !0
    }

    function cm(kk) {
      return "load" === Qm(kk)
    }
    const xm = Function.prototype.toString,
      Hm = Object.getOwnPropertyDescriptor,
      Jm = RegExp.prototype.exec,
      dm = Object.prototype.hasOwnProperty,
      Zm = Set.prototype.has,
      jm = WeakMap.prototype.get,
      Mm = WeakMap.prototype.set,
      nm = Reflect.get,
      em = Object.getPrototypeOf,
      Xm = Date.now,
      Um = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;

    function gm(kk, mk, Gk) {
      return {
        code: kk,
        holder: mk,
        key: Gk,
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        native: new RegExp(`^function (get )?${Gk}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
      }
    }

    function lm() {
      return Um
    }
    const pm = Um?.Instance.prototype,
      qm = Um?.Memory.prototype;

    function Cm() {
      return qm
    }
    let om, Rm;
    try {
      const kk = globalThis.crypto,
        mk = kk?.subtle;
      om = kk ? em(kk) : void 0, Rm = mk ? em(mk) : void 0
    } catch {}

    function Pm(kk, mk) {
      for (let Gk = kk; void 0 !== Gk && null !== Gk; Gk = em(Gk)) {
        const kk = Hm(Gk, mk);
        if (kk) return kk
      }
    }
    const Lm = [gm("in", lm, "instantiate", {
      tier: "weighted",
      onNamespace: !0
    }), gm("is", lm, "instantiateStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), gm("co", lm, "compile", {
      tier: "weighted",
      onNamespace: !0
    }), gm("cs", lm, "compileStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), gm("mo", lm, "Module", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), gm("it", lm, "Instance", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), gm("me", lm, "Memory", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), gm("ex", (function() {
      return pm
    }), "exports", {
      isGetter: !0,
      tier: "punished"
    }), gm("bu", Cm, "buffer", {
      isGetter: !0,
      tier: "punished"
    }), gm("gr", Cm, "grow", {
      tier: "punished"
    }), gm("rc", (function() {
      return "undefined" === typeof Response ? void 0 : Response.prototype
    }), "clone"), gm("cr", (function() {
      return globalThis
    }), "crypto", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), gm("su", (function() {
      return om
    }), "subtle", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), gm("dg", (function() {
      return Rm
    }), "digest", {
      tier: "punished",
      inSecureContext: !0
    })];

    function im(kk) {
      let mk;
      try {
        const Gk = nm(globalThis, kk);
        mk = "function" === typeof Gk ? Gk.prototype : void 0
      } catch {}
      return () => mk
    }

    function Im(kk, mk, Gk) {
      return Gk.map((Gk => gm(kk, mk, Gk)))
    }
    const Tm = gm("rx", im("HTMLCanvasElement"), "getContext"),
      Sm = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
      um = {
        webgpu: [...Im("gd", im("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...Im("gq", im("GPUQueue"), ["submit", "writeBuffer"]), ...Im("ge", im("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...Im("gp", im("GPURenderPassEncoder"), ["setPipeline", "setBindGroup", "draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect", "executeBundles"]), Tm],
        webgl: [...Im("g2", im("WebGL2RenderingContext"), [...Sm, "drawArraysInstanced", "drawElementsInstanced"]), Tm],
        webgl1: [...Im("g1", im("WebGLRenderingContext"), Sm), Tm]
      };
    let Dm = [];
    const am = new WeakMap;

    function wm(kk, mk) {
      const Gk = Ek();
      try {
        ak(Mm, am, [kk, mk])
      } finally {
        Yk(Gk)
      }
    }

    function Em(kk) {
      try {
        const mk = nG(kk),
          Gk = ak(jm, am, [mk]);
        return mG(Gk, kk) ? Ym(kk, !0) : `${Ym(kk,!1)}${km(Gk??mk)}`
      } catch {
        return `${Ym(kk,!1)}${km(void 0)}`
      }
    }

    function Ym(kk, mk) {
      let {
        code: Gk,
        key: Qk
      } = kk;
      return `wh:${Gk}${mk?"-dbg":""}:${Qk}`
    }

    function Om(kk) {
      return Object.values(um).flatMap((mk => mk.map((mk => Ym(mk, kk)))))
    }
    const Km = new Set(Om(!0)),
      bm = new Set([...Om(!1), ...Km]),
      tm = Ym(Tm, !1);

    function Bm(kk) {
      Dm = um[kk]
    }

    function Nm(kk) {
      return ak(Zm, bm, [kk])
    }

    function Wm(kk) {
      return new Set(Lm.filter((mk => mk.tier === kk)).map((kk => `wh:${kk.code}`)))
    }
    const Vm = Wm("punished"),
      zm = !1,
      Am = new Set(mm.c),
      ym = Wm("weighted");

    function Fm(kk) {
      return ak(Zm, ym, [kk])
    }

    function fm(kk) {
      return ak(Zm, Am, [kk])
    }

    function rm(kk) {
      return cm(kk) || ak(Zm, Vm, [kk])
    }

    function sm(kk) {
      const mk = Ek();
      try {
        return cm(kk) || zm && rm(kk)
      } finally {
        Yk(mk)
      }
    }

    function kG(kk, mk) {
      let {
        isGetter: Gk
      } = mk;
      const Qk = Hm(kk, Gk ? "get" : "value");
      return void 0 === Qk ? void 0 : Qk.value
    }

    function mG(kk, mk) {
      let {
        isConstructor: Gk,
        native: Qk
      } = mk;
      return "function" === typeof kk && (!(!Gk && ak(dm, kk, ["prototype"])) && null !== ak(Jm, Qk, [ak(xm, kk, [])]))
    }

    function GG(kk, mk) {
      return mG(kk, gm("", (() => {}), mk, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
        isConstructor: !0
      } : {}))
    }
    let QG = null,
      hG = null;
    const cG = {
      __proto__: null
    };
    let xG = 0,
      HG = null;
    const JG = 24,
      dG = 2e4;

    function ZG() {
      try {
        return globalThis.WebAssembly === Um
      } catch {
        return !1
      }
    }

    function jG(kk) {
      try {
        return function(kk) {
          const {
            holder: mk,
            key: Gk,
            onNamespace: Qk,
            inSecureContext: hk
          } = kk, ck = mk(), xk = Pm(ck, Gk);
          if (!xk) return !(hk && !0 === globalThis.isSecureContext);
          const Hk = kG(xk, kk);
          if (!mG(Hk, kk)) return !1;
          if (Qk) {
            const mk = globalThis.WebAssembly;
            if (mk !== ck && null !== mk && ("object" === typeof mk || "function" === typeof mk)) {
              const Qk = nm(mk, Gk);
              return Qk === Hk || void 0 === Qk || mG(Qk, kk)
            }
          }
          return !0
        }(kk)
      } catch {
        return !1
      }
    }

    function MG(kk) {
      const mk = `wh:${kk.code}`;
      if ("punished" === kk.tier) return mk;
      try {
        return `${mk}${km(nG(kk))}`
      } catch {
        return `${mk}${km(void 0)}`
      }
    }

    function nG(kk) {
      const mk = Pm(kk.holder(), kk.key),
        Gk = void 0 === mk ? void 0 : kG(mk, kk);
      return kk.onNamespace && !ZG() && mG(Gk, kk) ? nm(globalThis.WebAssembly, kk.key) : Gk
    }

    function eG(kk) {
      if (rm(kk)) return 5;
      const mk = function(kk) {
        const mk = ak(tk, rk, [kk]);
        return null === mk ? kk : mk[1]
      }(kk);
      return Fm(mk) ? 4 : fm(kk) ? 3 : Nm(mk) ? function(kk) {
        return ak(Zm, Km, [kk])
      }(mk) ? -1 : mk === tm ? 0 : 1 : 2
    }

    function XG() {
      const kk = function() {
        const kk = wk();
        return Pk === lk || Pk === pk ? (ak = Dk, uk = vk) : ak = xk, kk
      }();
      try {
        if (null === QG || !rm(QG)) {
          const kk = function() {
            if (void 0 === Um) return null;
            let kk = ZG() ? null : "wh:wa";
            const mk = mk => {
              null !== mk && (null === kk || eG(mk) > eG(kk)) && (kk = mk)
            };
            for (let Gk = 0; Gk < Lm.length; Gk++) {
              const kk = Lm[Gk];
              void 0 === kk || jG(kk) || mk(MG(kk))
            }
            mk((0, mm.l)());
            for (let Gk = 0; Gk < Dm.length; Gk++) {
              const kk = Dm[Gk];
              void 0 === kk || jG(kk) || mk(Em(kk))
            }
            return kk
          }();
          (null === QG || null !== kk && eG(kk) > eG(QG)) && (QG = kk)
        }
      } finally {
        Yk(kk)
      }
    }

    function UG(kk, mk) {
      if ("load" === mk) return void(hG ??= Gm(kk, mk));
      const Gk = Gm(kk, mk);
      for (let Qk = 0; Qk < xG; Qk++)
        if (cG[Qk] === Gk) return;
      xG < JG && (cG[xG++] = Gk)
    }

    function gG() {
      let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if (null !== hG) return hG;
      if (kk && XG(), null !== QG) return QG;
      if (void 0 === Um) return "wn:unsupported";
      const mk = (0, Qk.n)();
      return null === mk ? function(kk) {
        if (0 === xG) return null;
        if (kk || null === HG) {
          let kk = 0;
          try {
            kk = (Xm() / dG | 0) % xG
          } catch {}
          HG = cG[kk] ?? cG[0]
        }
        return HG
      }(kk) : `wn:${mk}`
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);