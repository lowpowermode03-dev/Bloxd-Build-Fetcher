export const id = 107;
export const ids = [107];
export const modules = {
  8279: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => Fa,
      g: () => Da,
      i: () => ZE,
      l: () => qE,
      o: () => Ca,
      p: () => Sa,
      q: () => xE
    });
    var cD = aD(4146);
    const mD = Function.prototype.toString,
      kD = RegExp.prototype.exec,
      TD = Reflect.apply,
      vD = Function.prototype.call,
      nD = Function.prototype.apply,
      sD = Function.prototype.bind,
      ID = Object.defineProperty,
      uD = Uint8Array;
    let yD, SD;
    try {
      yD = globalThis.crypto, SD = void 0 === yD || null === yD ? void 0 : yD.getRandomValues
    } catch {}
    const CD = "bloxdBindApply";
    let FD;
    try {
      const DD = vD;
      ID(DD, CD, {
        __proto__: null,
        value: sD,
        configurable: !0
      });
      try {
        FD = DD[CD](nD)
      } finally {
        delete DD[CD]
      }
    } catch {}
    const jD = 16,
      VD = 256,
      eD = 0,
      bD = 1,
      WD = 2,
      wD = 3;
    let MD, AD = eD,
      PD = TD,
      ND = 0;

    function GD(DD, ED) {
      return DD === `function ${ED}() { [native code] }` || DD === `function ${ED}() {\n    [native code]\n}`
    }
    const tD = 0,
      KD = 1,
      HD = 2;
    let QD = tD;

    function rD(DD, ED, aD) {
      if (QD === HD && AD === bD && ! function() {
          const DD = MD;
          return ND >= VD && (PD(SD, yD, [DD]), ND = 0), DD[ND++] < 256 / jD
        }()) return function(DD, ED, aD) {
        return PD(DD, ED, aD ?? 0)
      }(...arguments);
      if (QD === tD || AD === WD) return TD(DD, ED, aD);
      let cD;
      QD = tD;
      try {
        AD === eD && (AD = wD, AD = function() {
          const DD = TD(mD, TD, []);
          if (GD(DD, "apply")) return WD;
          if (null === TD(kD, /\(\.\.\.arguments\)/, [DD]) && null === TD(kD, /^function\s*\(\.\.\.[\w$]+\)/, [DD])) return WD;
          if ("function" !== typeof FD || "function" !== typeof vD || "function" !== typeof nD || "function" !== typeof sD || "function" !== typeof ID || "function" !== typeof SD || "function" !== typeof uD || !GD(TD(mD, vD, []), "call") || !GD(TD(mD, nD, []), "apply") || !GD(TD(mD, sD, []), "bind") || !GD(TD(mD, ID, []), "defineProperty") || !GD(TD(mD, SD, []), "getRandomValues") || !GD(TD(mD, uD, []), "Uint8Array")) return WD;
          const ED = FD,
            aD = {},
            cD = function(DD) {
              return this === aD && DD === aD
            };
          try {
            if (!0 !== ED(cD, aD, [aD])) return WD;
            const DD = new uD(VD);
            ED(SD, yD, [DD]), MD = DD
          } catch {
            return WD
          }
          return PD = ED, bD
        }()), cD = TD(DD, ED, aD)
      } catch (CD) {
        throw AD = WD, CD
      }
      return QD = HD, cD
    }
    let qD = TD;

    function BD() {
      return (qD === TD ? 0 : 3) + QD
    }

    function JD() {
      const DD = BD();
      return qD = TD, DD
    }

    function RD(DD) {
      qD = DD >= 3 ? rD : TD, QD = DD % 3
    }
    const XD = Function.prototype.toString,
      oD = Object.getOwnPropertyDescriptor,
      LD = Object.prototype.hasOwnProperty,
      xD = RegExp.prototype.exec,
      iD = TextEncoder.prototype.encodeInto,
      zD = String.prototype.startsWith,
      fD = Number.prototype.toString,
      lD = WeakMap.prototype.get,
      hD = WeakMap.prototype.set,
      YD = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
      UD = new TextEncoder,
      pD = new Uint8Array(1024),
      gD = 9999999,
      ZD = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
      OD = new WeakMap;

    function dD(DD) {
      if ("function" !== typeof DD) return "#a0.0";
      const ED = qD(lD, OD, [DD]);
      if (void 0 !== ED) return ED;
      const aD = qD(XD, DD, []),
        cD = aD.length > gD ? gD : aD.length,
        mD = `#${function(DD,ED){const aD=qD(xD,YD,[ED]);if(null===aD)return"s";const cD=aD[1];if("ProxyObject"===cD)return"p";if(""!==cD)return qD(zD,cD,["bound "])?"b":"n";try{const ED=oD(DD,"name"),aD=void 0!==ED&&qD(LD,ED,["value"])?ED.value:void 0;return"string"===typeof aD&&qD(zD,aD,["bound "])?"b":"p"}catch{return"p"}}(DD,aD)}${cD}.${function(DD){const{written:ED}=qD(iD,UD,[DD,pD]);let aD=2166136261;for(let cD=0;cD<ED;cD++)aD=(aD^pD[cD])>>>0,aD=aD+(aD<<1)+(aD<<4)+(aD<<7)+(aD<<8)+(aD<<24)>>>0;return qD(fD,aD,[36])}(aD)}`;
      return qD(hD, OD, [DD, mD]), mD
    }
    var DE = aD(4159);

    function EE(DD, ED) {
      return "load" === ED ? `wb:${DD}` : `wb:${DD}:${ED}`
    }

    function aE(DD) {
      if (DD.length < 2 || "w" !== DD[0] || "b" !== DD[1]) return null;
      if (2 === DD.length) return "load";
      if (3 === DD.length || ":" !== DD[2]) return null;
      let ED = 3;
      for (; ED < DD.length && ":" !== DD[ED];) ED++;
      return ED === DD.length ? "load" : cE(DD, ED + 1, "ahead") ? "ahead" : cE(DD, ED + 1, "reload") ? "reload" : "optional"
    }

    function cE(DD, ED, aD) {
      if (DD.length - ED !== aD.length) return !1;
      for (let cD = 0; cD < aD.length; cD++)
        if (DD[ED + cD] !== aD[cD]) return !1;
      return !0
    }

    function mE(DD) {
      return "load" === aE(DD)
    }
    const kE = Function.prototype.toString,
      TE = Object.getOwnPropertyDescriptor,
      vE = RegExp.prototype.exec,
      nE = Object.prototype.hasOwnProperty,
      sE = Set.prototype.has,
      IE = WeakMap.prototype.get,
      uE = WeakMap.prototype.set,
      yE = Reflect.get,
      SE = Object.getPrototypeOf,
      CE = Date.now,
      FE = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;

    function jE(DD, ED, aD) {
      return {
        code: DD,
        holder: ED,
        key: aD,
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        native: new RegExp(`^function (get )?${aD}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
      }
    }

    function VE() {
      return FE
    }
    const eE = FE?.Instance.prototype,
      bE = FE?.Memory.prototype;

    function WE() {
      return bE
    }
    let wE, ME;
    try {
      const DD = globalThis.crypto,
        ED = DD?.subtle;
      wE = DD ? SE(DD) : void 0, ME = ED ? SE(ED) : void 0
    } catch {}

    function AE(DD, ED) {
      for (let aD = DD; void 0 !== aD && null !== aD; aD = SE(aD)) {
        const DD = TE(aD, ED);
        if (DD) return DD
      }
    }
    const PE = [jE("in", VE, "instantiate", {
      tier: "weighted",
      onNamespace: !0
    }), jE("is", VE, "instantiateStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), jE("co", VE, "compile", {
      tier: "weighted",
      onNamespace: !0
    }), jE("cs", VE, "compileStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), jE("mo", VE, "Module", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), jE("it", VE, "Instance", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), jE("me", VE, "Memory", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), jE("ex", (function() {
      return eE
    }), "exports", {
      isGetter: !0,
      tier: "punished"
    }), jE("bu", WE, "buffer", {
      isGetter: !0,
      tier: "punished"
    }), jE("gr", WE, "grow", {
      tier: "punished"
    }), jE("rc", (function() {
      return "undefined" === typeof Response ? void 0 : Response.prototype
    }), "clone"), jE("cr", (function() {
      return globalThis
    }), "crypto", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), jE("su", (function() {
      return wE
    }), "subtle", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), jE("dg", (function() {
      return ME
    }), "digest", {
      tier: "punished",
      inSecureContext: !0
    })];

    function NE(DD) {
      let ED;
      try {
        const aD = yE(globalThis, DD);
        ED = "function" === typeof aD ? aD.prototype : void 0
      } catch {}
      return () => ED
    }

    function GE(DD, ED, aD) {
      return aD.map((aD => jE(DD, ED, aD)))
    }
    const tE = jE("rx", NE("HTMLCanvasElement"), "getContext"),
      KE = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
      HE = {
        webgpu: [...GE("gd", NE("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...GE("gq", NE("GPUQueue"), ["submit", "writeBuffer"]), ...GE("ge", NE("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...GE("gp", NE("GPURenderPassEncoder"), ["setPipeline", "setBindGroup", "draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect", "executeBundles"]), tE],
        webgl: [...GE("g2", NE("WebGL2RenderingContext"), [...KE, "drawArraysInstanced", "drawElementsInstanced"]), tE],
        webgl1: [...GE("g1", NE("WebGLRenderingContext"), KE), tE]
      };
    let QE = [];
    const rE = new WeakMap;

    function qE(DD, ED) {
      const aD = JD();
      try {
        qD(uE, rE, [DD, ED])
      } finally {
        RD(aD)
      }
    }

    function BE(DD) {
      try {
        const ED = ua(DD),
          aD = qD(IE, rE, [ED]);
        return dE(aD, DD) ? JE(DD, !0) : `${JE(DD,!1)}${dD(aD??ED)}`
      } catch {
        return `${JE(DD,!1)}${dD(void 0)}`
      }
    }

    function JE(DD, ED) {
      let {
        code: aD,
        key: cD
      } = DD;
      return `wh:${aD}${ED?"-dbg":""}:${cD}`
    }

    function RE(DD) {
      return Object.values(HE).flatMap((ED => ED.map((ED => JE(ED, DD)))))
    }
    const XE = new Set(RE(!0)),
      oE = new Set([...RE(!1), ...XE]),
      LE = JE(tE, !1);

    function xE(DD) {
      QE = HE[DD]
    }

    function iE(DD) {
      return qD(sE, oE, [DD])
    }

    function zE(DD) {
      return new Set(PE.filter((ED => ED.tier === DD)).map((DD => `wh:${DD.code}`)))
    }
    const fE = zE("punished"),
      lE = !1,
      hE = new Set(DE.e),
      YE = zE("weighted");

    function UE(DD) {
      return qD(sE, YE, [DD])
    }

    function pE(DD) {
      return qD(sE, hE, [DD])
    }

    function gE(DD) {
      return mE(DD) || qD(sE, fE, [DD])
    }

    function ZE(DD) {
      const ED = JD();
      try {
        return mE(DD) || lE && gE(DD)
      } finally {
        RD(ED)
      }
    }

    function OE(DD, ED) {
      let {
        isGetter: aD
      } = ED;
      const cD = TE(DD, aD ? "get" : "value");
      return void 0 === cD ? void 0 : cD.value
    }

    function dE(DD, ED) {
      let {
        isConstructor: aD,
        native: cD
      } = ED;
      return "function" === typeof DD && (!(!aD && qD(nE, DD, ["prototype"])) && null !== qD(vE, cD, [qD(kE, DD, [])]))
    }

    function Da(DD, ED) {
      return dE(DD, jE("", (() => {}), ED, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
        isConstructor: !0
      } : {}))
    }
    let Ea = null,
      aa = null;
    const ca = {
      __proto__: null
    };
    let ma = 0,
      ka = null;
    const Ta = 24,
      va = 2e4;

    function na() {
      try {
        return globalThis.WebAssembly === FE
      } catch {
        return !1
      }
    }

    function sa(DD) {
      try {
        return function(DD) {
          const {
            holder: ED,
            key: aD,
            onNamespace: cD,
            inSecureContext: mD
          } = DD, kD = ED(), TD = AE(kD, aD);
          if (!TD) return !(mD && !0 === globalThis.isSecureContext);
          const vD = OE(TD, DD);
          if (!dE(vD, DD)) return !1;
          if (cD) {
            const ED = globalThis.WebAssembly;
            if (ED !== kD && null !== ED && ("object" === typeof ED || "function" === typeof ED)) {
              const cD = yE(ED, aD);
              return cD === vD || void 0 === cD || dE(cD, DD)
            }
          }
          return !0
        }(DD)
      } catch {
        return !1
      }
    }

    function Ia(DD) {
      const ED = `wh:${DD.code}`;
      if ("punished" === DD.tier) return ED;
      try {
        return `${ED}${dD(ua(DD))}`
      } catch {
        return `${ED}${dD(void 0)}`
      }
    }

    function ua(DD) {
      const ED = AE(DD.holder(), DD.key),
        aD = void 0 === ED ? void 0 : OE(ED, DD);
      return DD.onNamespace && !na() && dE(aD, DD) ? yE(globalThis.WebAssembly, DD.key) : aD
    }

    function ya(DD) {
      if (gE(DD)) return 5;
      const ED = function(DD) {
        const ED = qD(xD, ZD, [DD]);
        return null === ED ? DD : ED[1]
      }(DD);
      return UE(ED) ? 4 : pE(DD) ? 3 : iE(ED) ? function(DD) {
        return qD(sE, XE, [DD])
      }(ED) ? -1 : ED === LE ? 0 : 1 : 2
    }

    function Sa() {
      const DD = function() {
        const DD = BD();
        return AD === eD || AD === bD ? (qD = rD, QD = KD) : qD = TD, DD
      }();
      try {
        if (null === Ea || !gE(Ea)) {
          const DD = function() {
            if (void 0 === FE) return null;
            let DD = na() ? null : "wh:wa";
            const ED = ED => {
              null !== ED && (null === DD || ya(ED) > ya(DD)) && (DD = ED)
            };
            for (let aD = 0; aD < PE.length; aD++) {
              const DD = PE[aD];
              void 0 === DD || sa(DD) || ED(Ia(DD))
            }
            ED((0, DE.s)());
            for (let aD = 0; aD < QE.length; aD++) {
              const DD = QE[aD];
              void 0 === DD || sa(DD) || ED(BE(DD))
            }
            return DD
          }();
          (null === Ea || null !== DD && ya(DD) > ya(Ea)) && (Ea = DD)
        }
      } finally {
        RD(DD)
      }
    }

    function Ca(DD, ED) {
      if ("load" === ED) return void(aa ??= EE(DD, ED));
      const aD = EE(DD, ED);
      for (let cD = 0; cD < ma; cD++)
        if (ca[cD] === aD) return;
      ma < Ta && (ca[ma++] = aD)
    }

    function Fa() {
      let DD = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if (null !== aa) return aa;
      if (DD && Sa(), null !== Ea) return Ea;
      if (void 0 === FE) return "wn:unsupported";
      const ED = (0, cD.o)();
      return null === ED ? function(DD) {
        if (0 === ma) return null;
        if (DD || null === ka) {
          let DD = 0;
          try {
            DD = (CE() / va | 0) % ma
          } catch {}
          ka = ca[DD] ?? ca[0]
        }
        return ka
      }(DD) : `wn:${ED}`
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);