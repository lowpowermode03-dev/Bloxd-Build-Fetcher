export const id = 105;
export const ids = [105];
export const modules = {
  7858: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => zU,
      d: () => UU,
      e: () => Cu,
      i: () => fu,
      l: () => QU,
      p: () => XU,
      r: () => xu
    });
    var ei = Ui(3390);
    const Ri = Function.prototype.toString,
      Wi = RegExp.prototype.exec,
      mi = Reflect.apply,
      li = Function.prototype.call,
      Gi = Function.prototype.apply,
      Ii = Function.prototype.bind,
      vi = Object.defineProperty,
      Si = Uint8Array;
    let Pi, Di;
    try {
      Pi = globalThis.crypto, Di = void 0 === Pi || null === Pi ? void 0 : Pi.getRandomValues
    } catch {}
    const Zi = "bloxdBindApply";
    let Xi;
    try {
      const ii = li;
      vi(ii, Zi, {
        __proto__: null,
        value: Ii,
        configurable: !0
      });
      try {
        Xi = ii[Zi](Gi)
      } finally {
        delete ii[Zi]
      }
    } catch {}
    const Qi = 16,
      zi = 256,
      Yi = 0,
      di = 1,
      si = 2,
      Oi = 3;
    let ti, Ti = Yi,
      qi = mi,
      gi = 0;

    function ri(ii, ui) {
      return ii === `function ${ui}() { [native code] }` || ii === `function ${ui}() {\n    [native code]\n}`
    }
    const ki = 0,
      ji = 1,
      ni = 2;
    let Vi = ki;

    function Hi(ii, ui, Ui) {
      if (Vi === ni && Ti === di && ! function() {
          const ii = ti;
          return gi >= zi && (qi(Di, Pi, [ii]), gi = 0), ii[gi++] < 256 / Qi
        }()) return function(ii, ui, Ui) {
        return qi(ii, ui, Ui ?? 0)
      }(...arguments);
      if (Vi === ki || Ti === si) return mi(ii, ui, Ui);
      let ei;
      Vi = ki;
      try {
        Ti === Yi && (Ti = Oi, Ti = function() {
          const ii = mi(Ri, mi, []);
          if (ri(ii, "apply")) return si;
          if (null === mi(Wi, /\(\.\.\.arguments\)/, [ii]) && null === mi(Wi, /^function\s*\(\.\.\.[\w$]+\)/, [ii])) return si;
          if ("function" !== typeof Xi || "function" !== typeof li || "function" !== typeof Gi || "function" !== typeof Ii || "function" !== typeof vi || "function" !== typeof Di || "function" !== typeof Si || !ri(mi(Ri, li, []), "call") || !ri(mi(Ri, Gi, []), "apply") || !ri(mi(Ri, Ii, []), "bind") || !ri(mi(Ri, vi, []), "defineProperty") || !ri(mi(Ri, Di, []), "getRandomValues") || !ri(mi(Ri, Si, []), "Uint8Array")) return si;
          const ui = Xi,
            Ui = {},
            ei = function(ii) {
              return this === Ui && ii === Ui
            };
          try {
            if (!0 !== ui(ei, Ui, [Ui])) return si;
            const ii = new Si(zi);
            ui(Di, Pi, [ii]), ti = ii
          } catch {
            return si
          }
          return qi = ui, di
        }()), ei = mi(ii, ui, Ui)
      } catch (Zi) {
        throw Ti = si, Zi
      }
      return Vi = ni, ei
    }
    let Ei = mi;

    function fi() {
      return (Ei === mi ? 0 : 3) + Vi
    }

    function Ni() {
      const ii = fi();
      return Ei = mi, ii
    }

    function yi(ii) {
      Ei = ii >= 3 ? Hi : mi, Vi = ii % 3
    }
    const Ki = Function.prototype.toString,
      ci = Object.getOwnPropertyDescriptor,
      oi = Object.prototype.hasOwnProperty,
      Fi = RegExp.prototype.exec,
      xi = TextEncoder.prototype.encodeInto,
      ai = String.prototype.startsWith,
      Ai = Number.prototype.toString,
      Mi = WeakMap.prototype.get,
      bi = WeakMap.prototype.set,
      Ji = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
      wi = new TextEncoder,
      Bi = new Uint8Array(1024),
      Li = 9999999,
      Ci = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
      iu = new WeakMap;

    function uu(ii) {
      if ("function" !== typeof ii) return "#a0.0";
      const ui = Ei(Mi, iu, [ii]);
      if (void 0 !== ui) return ui;
      const Ui = Ei(Ki, ii, []),
        ei = Ui.length > Li ? Li : Ui.length,
        Ri = `#${function(ii,ui){const Ui=Ei(Fi,Ji,[ui]);if(null===Ui)return"s";const ei=Ui[1];if("ProxyObject"===ei)return"p";if(""!==ei)return Ei(ai,ei,["bound "])?"b":"n";try{const ui=ci(ii,"name"),Ui=void 0!==ui&&Ei(oi,ui,["value"])?ui.value:void 0;return"string"===typeof Ui&&Ei(ai,Ui,["bound "])?"b":"p"}catch{return"p"}}(ii,Ui)}${ei}.${function(ii){const{written:ui}=Ei(xi,wi,[ii,Bi]);let Ui=2166136261;for(let ei=0;ei<ui;ei++)Ui=(Ui^Bi[ei])>>>0,Ui=Ui+(Ui<<1)+(Ui<<4)+(Ui<<7)+(Ui<<8)+(Ui<<24)>>>0;return Ei(Ai,Ui,[36])}(Ui)}`;
      return Ei(bi, iu, [ii, Ri]), Ri
    }
    var Uu = Ui(3409);

    function eu(ii, ui) {
      return "load" === ui ? `wb:${ii}` : `wb:${ii}:${ui}`
    }

    function Ru(ii) {
      if (ii.length < 2 || "w" !== ii[0] || "b" !== ii[1]) return null;
      if (2 === ii.length) return "load";
      if (3 === ii.length || ":" !== ii[2]) return null;
      let ui = 3;
      for (; ui < ii.length && ":" !== ii[ui];) ui++;
      return ui === ii.length ? "load" : Wu(ii, ui + 1, "ahead") ? "ahead" : Wu(ii, ui + 1, "reload") ? "reload" : "optional"
    }

    function Wu(ii, ui, Ui) {
      if (ii.length - ui !== Ui.length) return !1;
      for (let ei = 0; ei < Ui.length; ei++)
        if (ii[ui + ei] !== Ui[ei]) return !1;
      return !0
    }

    function mu(ii) {
      return "load" === Ru(ii)
    }
    const lu = Function.prototype.toString,
      Gu = Object.getOwnPropertyDescriptor,
      Iu = RegExp.prototype.exec,
      vu = Object.prototype.hasOwnProperty,
      Su = Set.prototype.has,
      Pu = WeakMap.prototype.get,
      Du = WeakMap.prototype.set,
      Zu = Reflect.get,
      Xu = Object.getPrototypeOf,
      Qu = Date.now,
      zu = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;

    function Yu(ii, ui, Ui) {
      return {
        code: ii,
        holder: ui,
        key: Ui,
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        native: new RegExp(`^function (get )?${Ui}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
      }
    }

    function du() {
      return zu
    }
    const su = zu?.Instance.prototype,
      Ou = zu?.Memory.prototype;

    function tu() {
      return Ou
    }
    let Tu, qu;
    try {
      const ii = globalThis.crypto,
        ui = ii?.subtle;
      Tu = ii ? Xu(ii) : void 0, qu = ui ? Xu(ui) : void 0
    } catch {}

    function hu(ii, ui) {
      for (let Ui = ii; void 0 !== Ui && null !== Ui; Ui = Xu(Ui)) {
        const ii = Gu(Ui, ui);
        if (ii) return ii
      }
    }
    const gu = [Yu("in", du, "instantiate", {
      tier: "weighted",
      onNamespace: !0
    }), Yu("is", du, "instantiateStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), Yu("co", du, "compile", {
      tier: "weighted",
      onNamespace: !0
    }), Yu("cs", du, "compileStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), Yu("mo", du, "Module", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), Yu("it", du, "Instance", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), Yu("me", du, "Memory", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), Yu("ex", (function() {
      return su
    }), "exports", {
      isGetter: !0,
      tier: "punished"
    }), Yu("bu", tu, "buffer", {
      isGetter: !0,
      tier: "punished"
    }), Yu("gr", tu, "grow", {
      tier: "punished"
    }), Yu("rc", (function() {
      return "undefined" === typeof Response ? void 0 : Response.prototype
    }), "clone"), Yu("cr", (function() {
      return globalThis
    }), "crypto", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), Yu("su", (function() {
      return Tu
    }), "subtle", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), Yu("dg", (function() {
      return qu
    }), "digest", {
      tier: "punished",
      inSecureContext: !0
    })];

    function ru(ii) {
      let ui;
      try {
        const Ui = Zu(globalThis, ii);
        ui = "function" === typeof Ui ? Ui.prototype : void 0
      } catch {}
      return () => ui
    }

    function ku(ii, ui, Ui) {
      return Ui.map((Ui => Yu(ii, ui, Ui)))
    }
    const ju = Yu("rx", ru("HTMLCanvasElement"), "getContext"),
      nu = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
      Vu = {
        webgpu: [...ku("gd", ru("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...ku("gq", ru("GPUQueue"), ["submit", "writeBuffer"]), ...ku("ge", ru("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...ku("gp", ru("GPURenderPassEncoder"), ["setPipeline", "setBindGroup", "draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect", "executeBundles"]), ju],
        webgl: [...ku("g2", ru("WebGL2RenderingContext"), [...nu, "drawArraysInstanced", "drawElementsInstanced"]), ju],
        webgl1: [...ku("g1", ru("WebGLRenderingContext"), nu), ju]
      };
    let Hu = [];
    const Eu = new WeakMap;

    function fu(ii, ui) {
      const Ui = Ni();
      try {
        Ei(Du, Eu, [ii, ui])
      } finally {
        yi(Ui)
      }
    }

    function Nu(ii) {
      try {
        const ui = DU(ii),
          Ui = Ei(Pu, Eu, [ui]);
        return uU(Ui, ii) ? yu(ii, !0) : `${yu(ii,!1)}${uu(Ui??ui)}`
      } catch {
        return `${yu(ii,!1)}${uu(void 0)}`
      }
    }

    function yu(ii, ui) {
      let {
        code: Ui,
        key: ei
      } = ii;
      return `wh:${Ui}${ui?"-dbg":""}:${ei}`
    }

    function Ku(ii) {
      return Object.values(Vu).flatMap((ui => ui.map((ui => yu(ui, ii)))))
    }
    const cu = new Set(Ku(!0)),
      ou = new Set([...Ku(!1), ...cu]),
      Fu = yu(ju, !1);

    function xu(ii) {
      Hu = Vu[ii]
    }

    function au(ii) {
      return Ei(Su, ou, [ii])
    }

    function Au(ii) {
      return new Set(gu.filter((ui => ui.tier === ii)).map((ii => `wh:${ii.code}`)))
    }
    const Mu = Au("punished"),
      bu = !1,
      Ju = new Set(Uu.c),
      wu = Au("weighted");

    function Bu(ii) {
      return Ei(Su, wu, [ii])
    }

    function pu(ii) {
      return Ei(Su, Ju, [ii])
    }

    function Lu(ii) {
      return mu(ii) || Ei(Su, Mu, [ii])
    }

    function Cu(ii) {
      const ui = Ni();
      try {
        return mu(ii) || bu && Lu(ii)
      } finally {
        yi(ui)
      }
    }

    function iU(ii, ui) {
      let {
        isGetter: Ui
      } = ui;
      const ei = Gu(ii, Ui ? "get" : "value");
      return void 0 === ei ? void 0 : ei.value
    }

    function uU(ii, ui) {
      let {
        isConstructor: Ui,
        native: ei
      } = ui;
      return "function" === typeof ii && (!(!Ui && Ei(vu, ii, ["prototype"])) && null !== Ei(Iu, ei, [Ei(lu, ii, [])]))
    }

    function UU(ii, ui) {
      return uU(ii, Yu("", (() => {}), ui, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
        isConstructor: !0
      } : {}))
    }
    let eU = null,
      RU = null;
    const WU = {
      __proto__: null
    };
    let mU = 0,
      lU = null;
    const GU = 24,
      IU = 2e4;

    function vU() {
      try {
        return globalThis.WebAssembly === zu
      } catch {
        return !1
      }
    }

    function SU(ii) {
      try {
        return function(ii) {
          const {
            holder: ui,
            key: Ui,
            onNamespace: ei,
            inSecureContext: Ri
          } = ii, Wi = ui(), mi = hu(Wi, Ui);
          if (!mi) return !(Ri && !0 === globalThis.isSecureContext);
          const li = iU(mi, ii);
          if (!uU(li, ii)) return !1;
          if (ei) {
            const ui = globalThis.WebAssembly;
            if (ui !== Wi && null !== ui && ("object" === typeof ui || "function" === typeof ui)) {
              const ei = Zu(ui, Ui);
              return ei === li || void 0 === ei || uU(ei, ii)
            }
          }
          return !0
        }(ii)
      } catch {
        return !1
      }
    }

    function PU(ii) {
      const ui = `wh:${ii.code}`;
      if ("punished" === ii.tier) return ui;
      try {
        return `${ui}${uu(DU(ii))}`
      } catch {
        return `${ui}${uu(void 0)}`
      }
    }

    function DU(ii) {
      const ui = hu(ii.holder(), ii.key),
        Ui = void 0 === ui ? void 0 : iU(ui, ii);
      return ii.onNamespace && !vU() && uU(Ui, ii) ? Zu(globalThis.WebAssembly, ii.key) : Ui
    }

    function ZU(ii) {
      if (Lu(ii)) return 5;
      const ui = function(ii) {
        const ui = Ei(Fi, Ci, [ii]);
        return null === ui ? ii : ui[1]
      }(ii);
      return Bu(ui) ? 4 : pu(ii) ? 3 : au(ui) ? function(ii) {
        return Ei(Su, cu, [ii])
      }(ui) ? -1 : ui === Fu ? 0 : 1 : 2
    }

    function XU() {
      const ii = function() {
        const ii = fi();
        return Ti === Yi || Ti === di ? (Ei = Hi, Vi = ji) : Ei = mi, ii
      }();
      try {
        if (null === eU || !Lu(eU)) {
          const ii = function() {
            if (void 0 === zu) return null;
            let ii = vU() ? null : "wh:wa";
            const ui = ui => {
              null !== ui && (null === ii || ZU(ui) > ZU(ii)) && (ii = ui)
            };
            for (let Ui = 0; Ui < gu.length; Ui++) {
              const ii = gu[Ui];
              void 0 === ii || SU(ii) || ui(PU(ii))
            }
            ui((0, Uu.n)());
            for (let Ui = 0; Ui < Hu.length; Ui++) {
              const ii = Hu[Ui];
              void 0 === ii || SU(ii) || ui(Nu(ii))
            }
            return ii
          }();
          (null === eU || null !== ii && ZU(ii) > ZU(eU)) && (eU = ii)
        }
      } finally {
        yi(ii)
      }
    }

    function QU(ii, ui) {
      if ("load" === ui) return void(RU ??= eu(ii, ui));
      const Ui = eu(ii, ui);
      for (let ei = 0; ei < mU; ei++)
        if (WU[ei] === Ui) return;
      mU < GU && (WU[mU++] = Ui)
    }

    function zU() {
      let ii = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if (null !== RU) return RU;
      if (ii && XU(), null !== eU) return eU;
      if (void 0 === zu) return "wn:unsupported";
      const ui = (0, ei.m)();
      return null === ui ? function(ii) {
        if (0 === mU) return null;
        if (ii || null === lU) {
          let ii = 0;
          try {
            ii = (Qu() / IU | 0) % mU
          } catch {}
          lU = WU[ii] ?? WU[0]
        }
        return lU
      }(ii) : `wn:${ui}`
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);