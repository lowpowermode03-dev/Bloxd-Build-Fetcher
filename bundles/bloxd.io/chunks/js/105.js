export const id = 105;
export const ids = [105];
export const modules = {
  8099: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => zQ,
      e: () => QQ,
      i: () => Bf,
      l: () => tf,
      p: () => qQ,
      q: () => uQ,
      r: () => Yf
    });
    var aZ = QZ(3416);
    const sZ = Function.prototype.toString,
      GZ = RegExp.prototype.exec,
      pZ = Reflect.apply,
      yZ = Function.prototype.call,
      rZ = Function.prototype.apply,
      NZ = Function.prototype.bind,
      gZ = Object.defineProperty,
      IZ = Uint8Array;
    let CZ, KZ;
    try {
      CZ = globalThis.crypto, KZ = void 0 === CZ || null === CZ ? void 0 : CZ.getRandomValues
    } catch {}
    const vZ = "bloxdBindApply";
    let uZ;
    try {
      const ZZ = yZ;
      gZ(ZZ, vZ, {
        __proto__: null,
        value: NZ,
        configurable: !0
      });
      try {
        uZ = ZZ[vZ](rZ)
      } finally {
        delete ZZ[vZ]
      }
    } catch {}
    const qZ = 16,
      zZ = 256,
      hZ = 0,
      oZ = 1,
      nZ = 2,
      JZ = 3;
    let cZ, bZ = hZ,
      AZ = pZ,
      WZ = 0;

    function SZ(ZZ, fZ) {
      return ZZ === `function ${fZ}() { [native code] }` || ZZ === `function ${fZ}() {\n    [native code]\n}`
    }
    const LZ = 0,
      eZ = 1,
      MZ = 2;
    let XZ = LZ;

    function dZ(ZZ, fZ, QZ) {
      if (XZ === MZ && bZ === oZ && ! function() {
          const ZZ = cZ;
          return WZ >= zZ && (AZ(KZ, CZ, [ZZ]), WZ = 0), ZZ[WZ++] < 256 / qZ
        }()) return function(ZZ, fZ, QZ) {
        return AZ(ZZ, fZ, QZ ?? 0)
      }(...arguments);
      if (XZ === LZ || bZ === nZ) return pZ(ZZ, fZ, QZ);
      let aZ;
      XZ = LZ;
      try {
        bZ === hZ && (bZ = JZ, bZ = function() {
          const ZZ = pZ(sZ, pZ, []);
          if (SZ(ZZ, "apply")) return nZ;
          if (null === pZ(GZ, /\(\.\.\.arguments\)/, [ZZ]) && null === pZ(GZ, /^function\s*\(\.\.\.[\w$]+\)/, [ZZ])) return nZ;
          if ("function" !== typeof uZ || "function" !== typeof yZ || "function" !== typeof rZ || "function" !== typeof NZ || "function" !== typeof gZ || "function" !== typeof KZ || "function" !== typeof IZ || !SZ(pZ(sZ, yZ, []), "call") || !SZ(pZ(sZ, rZ, []), "apply") || !SZ(pZ(sZ, NZ, []), "bind") || !SZ(pZ(sZ, gZ, []), "defineProperty") || !SZ(pZ(sZ, KZ, []), "getRandomValues") || !SZ(pZ(sZ, IZ, []), "Uint8Array")) return nZ;
          const fZ = uZ,
            QZ = {},
            aZ = function(ZZ) {
              return this === QZ && ZZ === QZ
            };
          try {
            if (!0 !== fZ(aZ, QZ, [QZ])) return nZ;
            const ZZ = new IZ(zZ);
            fZ(KZ, CZ, [ZZ]), cZ = ZZ
          } catch {
            return nZ
          }
          return AZ = fZ, oZ
        }()), aZ = pZ(ZZ, fZ, QZ)
      } catch (vZ) {
        throw bZ = nZ, vZ
      }
      return XZ = MZ, aZ
    }
    let EZ = pZ;

    function tZ() {
      return (EZ === pZ ? 0 : 3) + XZ
    }

    function iZ() {
      const ZZ = tZ();
      return EZ = pZ, ZZ
    }

    function HZ(ZZ) {
      EZ = ZZ >= 3 ? dZ : pZ, XZ = ZZ % 3
    }
    const PZ = Function.prototype.toString,
      UZ = Object.getOwnPropertyDescriptor,
      kZ = Object.prototype.hasOwnProperty,
      VZ = RegExp.prototype.exec,
      DZ = TextEncoder.prototype.encodeInto,
      YZ = String.prototype.startsWith,
      OZ = Number.prototype.toString,
      FZ = WeakMap.prototype.get,
      TZ = WeakMap.prototype.set,
      RZ = /^function ([\w$ ]*)\(\) \{\s*\[native code\]\s*\}$/,
      mZ = new TextEncoder,
      lZ = new Uint8Array(1024),
      xZ = 9999999,
      wZ = /^(wh:[^#]+)#[abnps]\d{1,7}\.[0-9a-z]{1,7}$/,
      jZ = new WeakMap;

    function BZ(ZZ) {
      if ("function" !== typeof ZZ) return "#a0.0";
      const fZ = EZ(FZ, jZ, [ZZ]);
      if (void 0 !== fZ) return fZ;
      const QZ = EZ(PZ, ZZ, []),
        aZ = QZ.length > xZ ? xZ : QZ.length,
        sZ = `#${function(ZZ,fZ){const QZ=EZ(VZ,RZ,[fZ]);if(null===QZ)return"s";const aZ=QZ[1];if("ProxyObject"===aZ)return"p";if(""!==aZ)return EZ(YZ,aZ,["bound "])?"b":"n";try{const fZ=UZ(ZZ,"name"),QZ=void 0!==fZ&&EZ(kZ,fZ,["value"])?fZ.value:void 0;return"string"===typeof QZ&&EZ(YZ,QZ,["bound "])?"b":"p"}catch{return"p"}}(ZZ,QZ)}${aZ}.${function(ZZ){const{written:fZ}=EZ(DZ,mZ,[ZZ,lZ]);let QZ=2166136261;for(let aZ=0;aZ<fZ;aZ++)QZ=(QZ^lZ[aZ])>>>0,QZ=QZ+(QZ<<1)+(QZ<<4)+(QZ<<7)+(QZ<<8)+(QZ<<24)>>>0;return EZ(OZ,QZ,[36])}(QZ)}`;
      return EZ(TZ, jZ, [ZZ, sZ]), sZ
    }
    var Zf = QZ(3432);

    function ff(ZZ, fZ) {
      return "load" === fZ ? `wb:${ZZ}` : `wb:${ZZ}:${fZ}`
    }

    function Qf(ZZ) {
      if (ZZ.length < 2 || "w" !== ZZ[0] || "b" !== ZZ[1]) return null;
      if (2 === ZZ.length) return "load";
      if (3 === ZZ.length || ":" !== ZZ[2]) return null;
      let fZ = 3;
      for (; fZ < ZZ.length && ":" !== ZZ[fZ];) fZ++;
      return fZ === ZZ.length ? "load" : af(ZZ, fZ + 1, "ahead") ? "ahead" : af(ZZ, fZ + 1, "reload") ? "reload" : "optional"
    }

    function af(ZZ, fZ, QZ) {
      if (ZZ.length - fZ !== QZ.length) return !1;
      for (let aZ = 0; aZ < QZ.length; aZ++)
        if (ZZ[fZ + aZ] !== QZ[aZ]) return !1;
      return !0
    }

    function sf(ZZ) {
      return "load" === Qf(ZZ)
    }
    const Gf = Function.prototype.toString,
      pf = Object.getOwnPropertyDescriptor,
      yf = RegExp.prototype.exec,
      rf = Object.prototype.hasOwnProperty,
      Nf = Set.prototype.has,
      gf = WeakMap.prototype.get,
      If = WeakMap.prototype.set,
      Cf = Reflect.get,
      Kf = Object.getPrototypeOf,
      vf = Date.now,
      uf = "undefined" === typeof WebAssembly ? void 0 : WebAssembly;

    function qf(ZZ, fZ, QZ) {
      return {
        code: ZZ,
        holder: fZ,
        key: QZ,
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        native: new RegExp(`^function (get )?${QZ}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
      }
    }

    function zf() {
      return uf
    }
    const hf = uf?.Instance.prototype,
      of = uf?.Memory.prototype;

    function nf() {
      return of
    }
    let Jf, bf;
    try {
      const ZZ = globalThis.crypto,
        fZ = ZZ?.subtle;
      Jf = ZZ ? Kf(ZZ) : void 0, bf = fZ ? Kf(fZ) : void 0
    } catch {}

    function Af(ZZ, fZ) {
      for (let QZ = ZZ; void 0 !== QZ && null !== QZ; QZ = Kf(QZ)) {
        const ZZ = pf(QZ, fZ);
        if (ZZ) return ZZ
      }
    }
    const Wf = [qf("in", zf, "instantiate", {
      tier: "weighted",
      onNamespace: !0
    }), qf("is", zf, "instantiateStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), qf("co", zf, "compile", {
      tier: "weighted",
      onNamespace: !0
    }), qf("cs", zf, "compileStreaming", {
      tier: "weighted",
      onNamespace: !0
    }), qf("mo", zf, "Module", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), qf("it", zf, "Instance", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), qf("me", zf, "Memory", {
      isConstructor: !0,
      tier: "punished",
      onNamespace: !0
    }), qf("ex", (function() {
      return hf
    }), "exports", {
      isGetter: !0,
      tier: "punished"
    }), qf("bu", nf, "buffer", {
      isGetter: !0,
      tier: "punished"
    }), qf("gr", nf, "grow", {
      tier: "punished"
    }), qf("rc", (function() {
      return "undefined" === typeof Response ? void 0 : Response.prototype
    }), "clone"), qf("cr", (function() {
      return globalThis
    }), "crypto", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), qf("su", (function() {
      return Jf
    }), "subtle", {
      isGetter: !0,
      tier: "punished",
      inSecureContext: !0
    }), qf("dg", (function() {
      return bf
    }), "digest", {
      tier: "punished",
      inSecureContext: !0
    })];

    function Sf(ZZ) {
      let fZ;
      try {
        const QZ = Cf(globalThis, ZZ);
        fZ = "function" === typeof QZ ? QZ.prototype : void 0
      } catch {}
      return () => fZ
    }

    function Lf(ZZ, fZ, QZ) {
      return QZ.map((QZ => qf(ZZ, fZ, QZ)))
    }
    const ef = qf("rx", Sf("HTMLCanvasElement"), "getContext"),
      Mf = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
      Xf = {
        webgpu: [...Lf("gd", Sf("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...Lf("gq", Sf("GPUQueue"), ["submit", "writeBuffer"]), ...Lf("ge", Sf("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...Lf("gp", Sf("GPURenderPassEncoder"), ["setPipeline", "setBindGroup", "draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect", "executeBundles"]), ef],
        webgl: [...Lf("g2", Sf("WebGL2RenderingContext"), [...Mf, "drawArraysInstanced", "drawElementsInstanced"]), ef],
        webgl1: [...Lf("g1", Sf("WebGLRenderingContext"), Mf), ef]
      };
    let df = [];
    const Ef = new WeakMap;

    function tf(ZZ, fZ) {
      const QZ = iZ();
      try {
        EZ(If, Ef, [ZZ, fZ])
      } finally {
        HZ(QZ)
      }
    }

    function Hf(ZZ) {
      try {
        const fZ = KQ(ZZ),
          QZ = EZ(gf, Ef, [fZ]);
        return fQ(QZ, ZZ) ? Pf(ZZ, !0) : `${Pf(ZZ,!1)}${BZ(QZ??fZ)}`
      } catch {
        return `${Pf(ZZ,!1)}${BZ(void 0)}`
      }
    }

    function Pf(ZZ, fZ) {
      let {
        code: QZ,
        key: aZ
      } = ZZ;
      return `wh:${QZ}${fZ?"-dbg":""}:${aZ}`
    }

    function Uf(ZZ) {
      return Object.values(Xf).flatMap((fZ => fZ.map((fZ => Pf(fZ, ZZ)))))
    }
    const kf = new Set(Uf(!0)),
      Vf = new Set([...Uf(!1), ...kf]),
      Df = Pf(ef, !1);

    function Yf(ZZ) {
      df = Xf[ZZ]
    }

    function Of(ZZ) {
      return EZ(Nf, Vf, [ZZ])
    }

    function Ff(ZZ) {
      return new Set(Wf.filter((fZ => fZ.tier === ZZ)).map((ZZ => `wh:${ZZ.code}`)))
    }
    const Tf = Ff("punished"),
      Rf = !1,
      mf = new Set(Zf.e),
      lf = Ff("weighted");

    function xf(ZZ) {
      return EZ(Nf, lf, [ZZ])
    }

    function wf(ZZ) {
      return EZ(Nf, mf, [ZZ])
    }

    function jf(ZZ) {
      return sf(ZZ) || EZ(Nf, Tf, [ZZ])
    }

    function Bf(ZZ) {
      const fZ = iZ();
      try {
        return sf(ZZ) || Rf && jf(ZZ)
      } finally {
        HZ(fZ)
      }
    }

    function ZQ(ZZ, fZ) {
      let {
        isGetter: QZ
      } = fZ;
      const aZ = pf(ZZ, QZ ? "get" : "value");
      return void 0 === aZ ? void 0 : aZ.value
    }

    function fQ(ZZ, fZ) {
      let {
        isConstructor: QZ,
        native: aZ
      } = fZ;
      return "function" === typeof ZZ && (!(!QZ && EZ(rf, ZZ, ["prototype"])) && null !== EZ(yf, aZ, [EZ(Gf, ZZ, [])]))
    }

    function QQ(ZZ, fZ) {
      return fQ(ZZ, qf("", (() => {}), fZ, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
        isConstructor: !0
      } : {}))
    }
    let aQ = null,
      sQ = null;
    const GQ = {
      __proto__: null
    };
    let pQ = 0,
      yQ = null;
    const rQ = 24,
      NQ = 2e4;

    function gQ() {
      try {
        return globalThis.WebAssembly === uf
      } catch {
        return !1
      }
    }

    function IQ(ZZ) {
      try {
        return function(ZZ) {
          const {
            holder: fZ,
            key: QZ,
            onNamespace: aZ,
            inSecureContext: sZ
          } = ZZ, GZ = fZ(), pZ = Af(GZ, QZ);
          if (!pZ) return !(sZ && !0 === globalThis.isSecureContext);
          const yZ = ZQ(pZ, ZZ);
          if (!fQ(yZ, ZZ)) return !1;
          if (aZ) {
            const fZ = globalThis.WebAssembly;
            if (fZ !== GZ && null !== fZ && ("object" === typeof fZ || "function" === typeof fZ)) {
              const aZ = Cf(fZ, QZ);
              return aZ === yZ || void 0 === aZ || fQ(aZ, ZZ)
            }
          }
          return !0
        }(ZZ)
      } catch {
        return !1
      }
    }

    function CQ(ZZ) {
      const fZ = `wh:${ZZ.code}`;
      if ("punished" === ZZ.tier) return fZ;
      try {
        return `${fZ}${BZ(KQ(ZZ))}`
      } catch {
        return `${fZ}${BZ(void 0)}`
      }
    }

    function KQ(ZZ) {
      const fZ = Af(ZZ.holder(), ZZ.key),
        QZ = void 0 === fZ ? void 0 : ZQ(fZ, ZZ);
      return ZZ.onNamespace && !gQ() && fQ(QZ, ZZ) ? Cf(globalThis.WebAssembly, ZZ.key) : QZ
    }

    function vQ(ZZ) {
      if (jf(ZZ)) return 5;
      const fZ = function(ZZ) {
        const fZ = EZ(VZ, wZ, [ZZ]);
        return null === fZ ? ZZ : fZ[1]
      }(ZZ);
      return xf(fZ) ? 4 : wf(ZZ) ? 3 : Of(fZ) ? function(ZZ) {
        return EZ(Nf, kf, [ZZ])
      }(fZ) ? -1 : fZ === Df ? 0 : 1 : 2
    }

    function uQ() {
      const ZZ = function() {
        const ZZ = tZ();
        return bZ === hZ || bZ === oZ ? (EZ = dZ, XZ = eZ) : EZ = pZ, ZZ
      }();
      try {
        if (null === aQ || !jf(aQ)) {
          const ZZ = function() {
            if (void 0 === uf) return null;
            let ZZ = gQ() ? null : "wh:wa";
            const fZ = fZ => {
              null !== fZ && (null === ZZ || vQ(fZ) > vQ(ZZ)) && (ZZ = fZ)
            };
            for (let QZ = 0; QZ < Wf.length; QZ++) {
              const ZZ = Wf[QZ];
              void 0 === ZZ || IQ(ZZ) || fZ(CQ(ZZ))
            }
            fZ((0, Zf.n)());
            for (let QZ = 0; QZ < df.length; QZ++) {
              const ZZ = df[QZ];
              void 0 === ZZ || IQ(ZZ) || fZ(Hf(ZZ))
            }
            return ZZ
          }();
          (null === aQ || null !== ZZ && vQ(ZZ) > vQ(aQ)) && (aQ = ZZ)
        }
      } finally {
        HZ(ZZ)
      }
    }

    function qQ(ZZ, fZ) {
      if ("load" === fZ) return void(sQ ??= ff(ZZ, fZ));
      const QZ = ff(ZZ, fZ);
      for (let aZ = 0; aZ < pQ; aZ++)
        if (GQ[aZ] === QZ) return;
      pQ < rQ && (GQ[pQ++] = QZ)
    }

    function zQ() {
      let ZZ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if (null !== sQ) return sQ;
      if (ZZ && uQ(), null !== aQ) return aQ;
      if (void 0 === uf) return "wn:unsupported";
      const fZ = (0, aZ.n)();
      return null === fZ ? function(ZZ) {
        if (0 === pQ) return null;
        if (ZZ || null === yQ) {
          let ZZ = 0;
          try {
            ZZ = (vf() / NQ | 0) % pQ
          } catch {}
          yQ = GQ[ZZ] ?? GQ[0]
        }
        return yQ
      }(ZZ) : `wn:${fZ}`
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);