export const id = 205;
export const ids = [205];
export const modules = {
  11217: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      loadPageShaderPackCompiler: () => Rp
    });
    var EU = {};
    aU.r(EU), aU.d(EU, {
      S_: () => cU,
      yN: () => XU,
      default: () => OU,
      cpU: () => dU,
      XpU: () => HU,
      initSync: () => wU,
      HE: () => sU,
      kN: () => hU,
      HpU: () => DU,
      spU: () => vU,
      mI: () => AU,
      hpU: () => nU,
      vx: () => MU,
      DpU: () => KU
    });
    class cU {
      static __wrap(UU) {
        const pU = Object.create(cU.prototype);
        return pU.__wbg_ptr = UU, bU.register(pU, pU.__wbg_ptr, pU), pU
      }
      __destroy_into_raw() {
        const UU = this.__wbg_ptr;
        return this.__wbg_ptr = 0, bU.unregister(this), UU
      }
      free() {
        const UU = this.__destroy_into_raw();
        kU.q0G0(UU, 0)
      }
      get vpU() {
        let UU, pU;
        try {
          const aU = kU.WWkw(this.__wbg_ptr);
          return UU = aU[0], pU = aU[1], RU(aU[0], aU[1])
        } finally {
          kU.vr17(UU, pU, 1)
        }
      }
      get features() {
        const UU = kU.XTGq(this.__wbg_ptr);
        var pU = TU(UU[0], UU[1]);
        return kU.vr17(UU[0], 4 * UU[1], 4), pU
      }
      get hooks() {
        const UU = kU.FKw7(this.__wbg_ptr);
        var pU = WU(UU[0], UU[1]).slice();
        return kU.vr17(UU[0], 1 * UU[1], 1), pU
      }
      mapValidationMessage(UU, pU, aU, EU, cU) {
        let XU, dU;
        try {
          const hU = kU.wzG3(this.__wbg_ptr, UU, pU, aU, CU(EU), CU(cU));
          var HU = hU[0],
            sU = hU[1];
          if (hU[3]) throw HU = 0, sU = 0, SU(hU[2]);
          return XU = HU, dU = sU, RU(HU, sU)
        } finally {
          kU.vr17(XU, dU, 1)
        }
      }
      get moduleCodes() {
        const UU = kU.Uxh8(this.__wbg_ptr);
        var pU = TU(UU[0], UU[1]);
        return kU.vr17(UU[0], 4 * UU[1], 4), pU
      }
      get ApU() {
        let UU, pU;
        try {
          const aU = kU.VCvo(this.__wbg_ptr);
          return UU = aU[0], pU = aU[1], RU(aU[0], aU[1])
        } finally {
          kU.vr17(UU, pU, 1)
        }
      }
      get reads() {
        const UU = kU.aXqK(this.__wbg_ptr);
        var pU = TU(UU[0], UU[1]);
        return kU.vr17(UU[0], 4 * UU[1], 4), pU
      }
      get validationModuleCodes() {
        const UU = kU.QgQl(this.__wbg_ptr);
        var pU = TU(UU[0], UU[1]);
        return kU.vr17(UU[0], 4 * UU[1], 4), pU
      }
      get validationModuleKeys() {
        const UU = kU.Stnc(this.__wbg_ptr);
        var pU = WU(UU[0], UU[1]).slice();
        return kU.vr17(UU[0], 1 * UU[1], 1), pU
      }
      get variantFlags() {
        const UU = kU.Mex8(this.__wbg_ptr);
        var pU = fU(UU[0], UU[1]).slice();
        return kU.vr17(UU[0], 2 * UU[1], 2), pU
      }
      get npU() {
        let UU, pU;
        try {
          const aU = kU.S340(this.__wbg_ptr);
          return UU = aU[0], pU = aU[1], RU(aU[0], aU[1])
        } finally {
          kU.vr17(UU, pU, 1)
        }
      }
    }

    function XU(UU, pU, aU, EU, XU, dU, HU) {
      const sU = LU(UU, kU.Ugc9),
        hU = oU,
        DU = LU(pU, kU.Ugc9),
        vU = oU,
        AU = LU(aU, kU.Ugc9),
        nU = oU,
        MU = YU(EU, kU.Ugc9),
        KU = oU,
        VU = LU(XU, kU.Ugc9),
        bU = oU,
        CU = LU(dU, kU.Ugc9),
        rU = oU,
        TU = LU(HU, kU.Ugc9),
        fU = oU,
        WU = kU.l8BS(sU, hU, DU, vU, AU, nU, MU, KU, VU, bU, CU, rU, TU, fU);
      if (WU[2]) throw SU(WU[1]);
      return cU.__wrap(WU[0])
    }

    function dU() {
      const UU = kU.B374();
      var pU = TU(UU[0], UU[1]);
      return kU.vr17(UU[0], 4 * UU[1], 4), pU
    }

    function HU() {
      const UU = kU.yfWg();
      var pU = TU(UU[0], UU[1]);
      return kU.vr17(UU[0], 4 * UU[1], 4), pU
    }

    function sU() {
      kU.AOcb()
    }

    function hU(UU, pU, aU, EU, cU) {
      let XU, dU;
      try {
        const hU = LU(UU, kU.Ugc9),
          DU = oU,
          vU = YU(pU, kU.Ugc9),
          AU = oU,
          nU = LU(aU, kU.Ugc9),
          MU = oU,
          KU = YU(EU, kU.Ugc9),
          VU = oU,
          bU = NU(cU, kU.Ugc9),
          CU = oU,
          rU = kU.PI9z(hU, DU, vU, AU, nU, MU, KU, VU, bU, CU);
        var HU = rU[0],
          sU = rU[1];
        if (rU[3]) throw HU = 0, sU = 0, SU(rU[2]);
        return XU = HU, dU = sU, RU(HU, sU)
      } finally {
        kU.vr17(XU, dU, 1)
      }
    }

    function DU() {
      let UU, pU;
      try {
        const aU = kU.KhWj();
        return UU = aU[0], pU = aU[1], RU(aU[0], aU[1])
      } finally {
        kU.vr17(UU, pU, 1)
      }
    }

    function vU(UU) {
      let pU, aU;
      try {
        const XU = kU.RRIa(UU);
        var EU = XU[0],
          cU = XU[1];
        if (XU[3]) throw EU = 0, cU = 0, SU(XU[2]);
        return pU = EU, aU = cU, RU(EU, cU)
      } finally {
        kU.vr17(pU, aU, 1)
      }
    }

    function AU() {
      return kU.cQxt() >>> 0
    }

    function nU() {
      let UU, pU;
      try {
        const aU = kU.H5i4();
        return UU = aU[0], pU = aU[1], RU(aU[0], aU[1])
      } finally {
        kU.vr17(UU, pU, 1)
      }
    }

    function MU(UU, pU) {
      let aU, EU;
      try {
        const dU = LU(UU, kU.Ugc9),
          HU = oU,
          sU = YU(pU, kU.Ugc9),
          hU = oU,
          DU = kU.HvkJ(dU, HU, sU, hU);
        var cU = DU[0],
          XU = DU[1];
        if (DU[3]) throw cU = 0, XU = 0, SU(DU[2]);
        return aU = cU, EU = XU, RU(cU, XU)
      } finally {
        kU.vr17(aU, EU, 1)
      }
    }

    function KU(UU) {
      let pU, aU;
      try {
        const XU = kU.AfyU(CU(UU));
        var EU = XU[0],
          cU = XU[1];
        if (XU[3]) throw EU = 0, cU = 0, SU(XU[2]);
        return pU = EU, aU = cU, RU(EU, cU)
      } finally {
        kU.vr17(pU, aU, 1)
      }
    }

    function VU() {
      return {
        __proto__: null,
        xpNj: {
          __proto__: null,
          B2PO: function(UU, pU) {
            return CU(Error(RU(UU, pU)))
          },
          vWF2: function(UU) {
            return null === zU(UU)
          },
          IvJO: function(UU) {
            return "string" === typeof zU(UU)
          },
          qw8M: function(UU, pU) {
            const aU = zU(pU),
              EU = "string" === typeof aU ? aU : void 0;
            var cU, XU = void 0 === (cU = EU) || null === cU ? 0 : GU(EU, kU.Ugc9, kU.jR2m),
              dU = oU;
            lU().setInt32(UU + 4, dU, !0), lU().setInt32(UU + 0, XU, !0)
          },
          GdYs: function(UU, pU) {
            throw new Error(RU(UU, pU))
          },
          PhJR: function(UU, pU) {
            return zU(UU).charCodeAt(pU >>> 0)
          },
          XoXu: function(UU, pU) {
            console.error(RU(UU, pU))
          },
          Gmci: function(UU) {
            return zU(UU).length
          },
          UVsc: function(UU, pU) {
            return CU(RU(UU, pU))
          },
          ETOD: function(UU) {
            SU(UU)
          }
        }
      }
    }
    Symbol.dispose && (cU.prototype[Symbol.dispose] = cU.prototype.free);
    const bU = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((UU => kU.q0G0(UU, 1)));

    function CU(UU) {
      uU === BU.length && BU.push(BU.length + 1);
      const pU = uU;
      return uU = BU[pU], BU[pU] = UU, pU
    }

    function rU(UU) {
      UU < 1028 || (BU[UU] = uU, uU = UU)
    }

    function TU(UU, pU) {
      UU >>>= 0;
      const aU = lU(),
        EU = [];
      for (let cU = UU; cU < UU + 4 * pU; cU += 4) EU.push(SU(aU.getUint32(cU, !0)));
      return EU
    }

    function fU(UU, pU) {
      return UU >>>= 0, PU().subarray(UU / 2, UU / 2 + pU)
    }

    function WU(UU, pU) {
      return UU >>>= 0, xU().subarray(UU / 1, UU / 1 + pU)
    }
    let qU = null;

    function lU() {
      return null !== qU && qU.buffer === kU.memory.buffer || (qU = new DataView(kU.memory.buffer)), qU
    }

    function RU(UU, pU) {
      return QU(UU >>> 0, pU)
    }
    let FU = null;

    function PU() {
      return null !== FU && 0 !== FU.byteLength || (FU = new Uint16Array(kU.memory.buffer)), FU
    }
    let IU = null;
    let ZU = null;

    function xU() {
      return null !== ZU && 0 !== ZU.byteLength || (ZU = new Uint8Array(kU.memory.buffer)), ZU
    }

    function zU(UU) {
      return BU[UU]
    }
    let BU = new Array(1024).fill(void 0);
    BU.push(void 0, null, !0, !1);
    let uU = BU.length;

    function YU(UU, pU) {
      const aU = pU(4 * UU.length, 4) >>> 0;
      return (null !== IU && 0 !== IU.byteLength || (IU = new Uint32Array(kU.memory.buffer)), IU).set(UU, aU / 4), oU = UU.length, aU
    }

    function NU(UU, pU) {
      const aU = pU(1 * UU.length, 1) >>> 0;
      return xU().set(UU, aU / 1), oU = UU.length, aU
    }

    function LU(UU, pU) {
      const aU = pU(4 * UU.length, 4) >>> 0,
        EU = lU();
      for (let cU = 0; cU < UU.length; cU++) EU.setUint32(aU + 4 * cU, CU(UU[cU]), !0);
      return oU = UU.length, aU
    }

    function GU(UU, pU, aU) {
      if (void 0 === aU) {
        const aU = tU.encode(UU),
          EU = pU(aU.length, 1) >>> 0;
        return xU().subarray(EU, EU + aU.length).set(aU), oU = aU.length, EU
      }
      let EU = UU.length,
        cU = pU(EU, 1) >>> 0;
      const XU = xU();
      let dU = 0;
      for (; dU < EU; dU++) {
        const pU = UU.charCodeAt(dU);
        if (pU > 127) break;
        XU[cU + dU] = pU
      }
      if (dU !== EU) {
        0 !== dU && (UU = UU.slice(dU)), cU = aU(cU, EU, EU = dU + 3 * UU.length, 1) >>> 0;
        const pU = xU().subarray(cU + dU, cU + EU);
        dU += tU.encodeInto(UU, pU).written, cU = aU(cU, EU, dU, 1) >>> 0
      }
      return oU = dU, cU
    }

    function SU(UU) {
      const pU = zU(UU);
      return rU(UU), pU
    }
    let iU = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    iU.decode();
    const jU = 2146435072;
    let eU = 0;

    function QU(UU, pU) {
      return eU += pU, eU >= jU && (iU = new TextDecoder("utf-8", {
        ignoreBOM: !0,
        fatal: !0
      }), iU.decode(), eU = pU), iU.decode(xU().subarray(UU, UU + pU))
    }
    const tU = new TextEncoder;
    "encodeInto" in tU || (tU.encodeInto = function(UU, pU) {
      const aU = tU.encode(UU);
      return pU.set(aU), {
        read: UU.length,
        written: aU.length
      }
    });
    let JU, yU, kU, oU = 0;

    function gU(UU, pU) {
      return yU = UU, kU = UU.exports, JU = pU, qU = null, FU = null, IU = null, ZU = null, kU.DC1k(), kU
    }
    async function mU(UU, pU) {
      if ("function" === typeof Response && UU instanceof Response) {
        if (!UU.ok) throw new Error(`failed to fetch Wasm: ${UU.status} ${UU.statusText} fetching '${UU.url}'`);
        if ("function" === typeof WebAssembly.instantiateStreaming) try {
          return await WebAssembly.instantiateStreaming(UU, pU)
        } catch (aU) {
          if (! function(UU) {
              switch (UU) {
                case "basic":
                case "cors":
                case "default":
                  return !0
              }
              return !1
            }(UU.type) || "application/wasm" === UU.headers.get("Content-Type")) throw aU;
          console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", aU)
        }
        const EU = await UU.arrayBuffer();
        return await WebAssembly.instantiate(EU, pU)
      } {
        const aU = await WebAssembly.instantiate(UU, pU);
        return aU instanceof WebAssembly.Instance ? {
          instance: aU,
          module: UU
        } : aU
      }
    }

    function wU(UU) {
      if (void 0 !== kU) return kU;
      void 0 !== UU && (Object.getPrototypeOf(UU) === Object.prototype ? ({
        module: UU
      } = UU) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const pU = VU();
      UU instanceof WebAssembly.Module || (UU = new WebAssembly.Module(UU));
      return gU(new WebAssembly.Instance(UU, pU), UU)
    }
    async function OU(UU) {
      if (void 0 !== kU) return kU;
      void 0 !== UU && (Object.getPrototypeOf(UU) === Object.prototype ? ({
        module_or_path: UU
      } = UU) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const pU = VU();
      ("string" === typeof UU || "function" === typeof Request && UU instanceof Request || "function" === typeof URL && UU instanceof URL) && (UU = fetch(UU));
      const {
        instance: aU,
        module: EU
      } = await mU(await UU, pU);
      return gU(aU, EU)
    }
    var Up = aU(4233),
      pp = aU(11225);
    class ap extends Error {
      stage;
      constructor(UU, pU) {
        super((0, Up.D)(UU, pU), {
          cause: pU
        }), this.name = "BloxdShaderPackWasmLoadError", this.stage = UU
      }
    }
    let Ep = null,
      cp = null;

    function Xp() {
      return Ep ? Promise.resolve(Ep) : (cp || (cp = dp(), cp.then(void 0, (() => {
        cp = null
      }))), cp)
    }
    async function dp() {
      let UU;
      try {
        UU = await (0, Up.H)(new aU.U(aU(11231)), (0, pp.c)("bloxd_wasm_shader_pack", "optional"))
      } catch (pU) {
        throw new ap((0, Up.M)(pU), pU)
      }
      try {
        await OU({
          module_or_path: UU
        })
      } catch (pU) {
        throw new ap("instantiate", pU)
      }
      return Ep = EU, Ep
    }
    var Hp = aU(11246);

    function sp(UU) {
      let [pU, aU, EU, cU] = UU;
      const XU = {
        file: pU,
        line: aU,
        message: EU
      };
      return cU && (XU.variants = cU.map(Hp.h)), XU
    }

    function hp(UU) {
      return JSON.parse(UU).map(sp)
    }

    function Dp(UU, pU) {
      if (!Number.isInteger(UU) || UU < 0 || UU > 4294967295) throw new Error(`${pU} ${UU} is not a whole number from 0 to 4294967295`);
      return UU
    }

    function vp(UU) {
      return [UU.named.map((UU => UU.name)), Uint32Array.from(UU.named, (UU => Dp(UU.id, "Texture ID")))]
    }
    const Ap = new WeakMap;

    function np(UU, pU, aU) {
      const EU = UU.yN(pU.map((UU => UU.path)), pU.map((UU => UU.source)), ...vp(aU), aU.aliases.map((UU => UU.name)), aU.aliases.map((UU => UU.texture)), aU.aliases.map((UU => UU.kind)));
      let cU = !1;
      try {
        const UU = EU.validationModuleCodes,
          pU = Array.from(EU.validationModuleKeys, ((pU, aU) => ({
            key: (0, Hp.h)(pU),
            code: UU[aU]
          }))),
          aU = {
            errors: hp(EU.vpU),
            offInStrict: hp(EU.ApU),
            warnings: hp(EU.npU),
            variants: (0, Hp.d)(EU),
            validationModules: pU,
            features: EU.features
          };
        return pU.forEach(((UU, pU) => {
          Ap.set(UU, {
            pack: EU,
            index: pU
          })
        })), cU = pU.length > 0, aU
      } finally {
        cU || EU.free()
      }
    }

    function Mp(UU, pU) {
      const aU = new Int32Array(pU.length),
        EU = [];
      pU.forEach(((UU, pU) => {
        aU[pU] = UU.variants ? UU.variants.length : -1;
        for (const aU of UU.variants ?? []) EU.push((0, Hp.g)(aU))
      }));
      return hp(UU.kN(pU.map((UU => UU.file)), Uint32Array.from(pU, (UU => Dp(UU.line, "Diagnostic line"))), pU.map((UU => UU.message)), aU, Uint8Array.from(EU)))
    }
    const Kp = new WeakMap,
      Vp = new WeakSet;

    function bp(UU, pU) {
      if (Vp.has(UU)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
      try {
        return pU()
      } catch (aU) {
        throw aU instanceof WebAssembly.RuntimeError && Vp.add(UU), aU
      }
    }

    function Cp(UU) {
      let pU = Kp.get(UU);
      if (!pU) {
        let aU, EU;
        pU = {
          yN: (pU, aU) => bp(UU, (() => np(UU, pU, aU))),
          mapValidationMessage: (pU, aU) => {
            const EU = Ap.get(pU);
            if (!EU) throw new Error("mapValidationMessage takes a validation module this compiler made");
            return sp(JSON.parse(bp(UU, (() => EU.pack.mapValidationMessage(EU.index, aU.lineNum, aU.linePos, aU.message, aU.type)))))
          },
          kN: pU => bp(UU, (() => Mp(UU, pU))),
          vx: pU => bp(UU, (() => UU.vx(...vp(pU)))),
          get SHADER_PACK_HEADER_VERSION() {
            return aU ??= bp(UU, (() => UU.hpU())), aU
          },
          get DEFAULT_SHADER_PACK_FILES() {
            return EU ??= bp(UU, (() => {
              const pU = UU.XpU();
              return UU.cpU().map(((UU, aU) => ({
                path: UU,
                source: pU[aU]
              })))
            })), EU
          },
          DpU: pU => bp(UU, (() => UU.DpU(pU))),
          resolveHeader: pU => bp(UU, (() => UU.spU((0, Hp.g)(pU)))),
          HpU: () => bp(UU, (() => UU.HpU()))
        }, Kp.set(UU, pU)
      }
      return pU
    }
    async function rp() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Xp;
      return Cp(await UU())
    }
    var Tp = aU(7039),
      fp = aU(1030),
      Wp = aU(11237);
    const qp = "bloxdShaderPackWasmFailureReported";
    let lp = null;

    function Rp() {
      return lp ??= Fp(), lp
    }
    async function Fp() {
      if ("undefined" === typeof WebAssembly) return Pp("unsupported", "This browser has no WebAssembly"), null;
      const UU = (0, Wp.e)().then((() => !0), (UU => (console.error("Could not load the shader pack textures, so shader packs can't run", UU), !1)));
      try {
        await (0, fp.k)();
        const pU = await rp();
        return await UU ? pU : null
      } catch (pU) {
        const UU = pU instanceof Error ? pU.message : String(pU);
        return Pp(Tp.b[pU instanceof ap ? pU.stage : "instantiate"], UU), null
      }
    }

    function Pp(UU, pU) {
      (0, Tp.g)(qp, `Shader pack wasm ${UU}, so shader packs can't run: ${pU}`, pU, `shader_pack_${UU}`)
    }
  },
  11231: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/bloxd_wasm_shader_pack_bg.1078d230a217abd25fe5.wasm"
  },
  11225: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => dU
    });
    var EU = aU(4233);
    const cU = {
      bloxd_wasm: () => "5f76b2db68b0e72fddf12ef3c4d5a4a117ee810addc6b4c9d2537eab4cfc5d4c",
      bloxd_wasm_client: () => "6d313bafed14dc0bd535c30ebbb1d1fcb16226691c5d5728a6bc7faba09780ae",
      bloxd_wasm_workers: () => "62202d5dc7ee6322c43c7f32c545fa0ed27cedcffcc10524c37ccf27f6bd0188",
      bloxd_wasm_models: () => "0e8840d7e3aa628289515d8a53958a906c6f0f82911b609a3bd65d808a342f54",
      bloxd_wasm_webgpu: () => "795774dcf08118ecf9b97bb1ed939f13101b4a8896cc9e7360912a8bb40643f0",
      bloxd_wasm_webgl: () => "5db9a26c4257ceb470f7c1cf30d4224daaf7a89cb2658ce1cc60fafce0dc48d9",
      bloxd_wasm_webgl1: () => "856fef8d833212bddcb0abea30b1c24712a9b4e24cae679674e464ecf7c47ef7",
      bloxd_wasm_replay: () => "8a445ea55730d5993c40aaa1114aeb9cac546dfc4ae6b75ebdb8b981158da4f5",
      bloxd_wasm_recorder: () => "380d065ea0885306e58cf5a2f3f234e0737384a85e911eb5b122d9f6d2f7eeba",
      bloxd_wasm_anim: () => "d5ad2c2f7e4a11b67615214d8afc9414c0a82d183b1e64f498f8ce878df24661",
      bloxd_wasm_textures: () => "dce67f5c75b80da815604eaeca2b197184f9826f1f37a56f86f08c4cc3437e8a",
      bloxd_wasm_shader_pack: () => "a4eb1972ac021f4cd37cd87ea08540a112ec14bdb6253e25d177bb99ffb4866e"
    };
    var XU = aU(8427);

    function dU(UU, pU) {
      const aU = Object.prototype.hasOwnProperty.call(cU, UU) ? cU[UU]() : void 0;
      if (void 0 !== aU) return {
        sha256: aU,
        onMismatch: () => {
          (0, XU.r)(UU, pU)
        },
        onReloaded: () => {
          (0, XU.r)(UU, "reload")
        }
      };
      throw new EU.m(`${UU} has no release digest, so this build refuses it`)
    }
  },
  11246: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => IU,
      d: () => ZU,
      g: () => RU,
      h: () => lU
    });
    var EU = aU(6637);
    const cU = 8,
      XU = 3,
      dU = 1,
      HU = 2,
      sU = 4,
      hU = 8,
      DU = 16,
      vU = 32,
      AU = 64,
      nU = 128,
      MU = 256,
      KU = 512,
      VU = 1024,
      bU = 2048,
      CU = 4096,
      rU = 16384,
      TU = 32768,
      fU = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", EU.i, EU.g];

    function WU(UU) {
      if (!UU) return 0;
      const pU = fU.indexOf(UU);
      if (pU <= 0) throw new Error(`"${UU}" is not a shader pack hook function`);
      return pU
    }

    function qU(UU) {
      if (0 === UU) return null;
      const pU = fU[UU];
      if (void 0 === pU) throw new Error(`${UU} is not a shader pack hook function id`);
      return pU
    }

    function lU(UU) {
      const pU = EU.d.length;
      return {
        strict: UU >= pU,
        program: EU.d[UU % pU]
      }
    }

    function RU(UU) {
      return Number(UU.strict) * EU.d.length + EU.d.indexOf(UU.program)
    }

    function FU(UU) {
      return "" === UU ? [] : UU.split(" ")
    }

    function PU(UU) {
      if (null === UU) return 0;
      if (UU === EU.i) return MU;
      if (UU === EU.g) return KU;
      throw new Error(`"${UU}" is not what bloxdSky calls`)
    }

    function IU(UU) {
      const pU = {
        variantFlags: new Uint16Array(cU),
        hooks: new Uint8Array(cU * XU),
        moduleCodes: Array(cU).fill(""),
        reads: Array(2 * cU).fill("")
      };
      for (const aU of UU) {
        const UU = RU(aU.key),
          EU = (UU, pU) => null === aU.hooks.surface || aU.reads.fragment.includes(UU) ? 0 : pU;
        pU.variantFlags[UU] = (aU.sceneDepth ? dU : 0) | (aU.movesVertices ? HU : 0) | (aU.sunShadow ? sU : 0) | (aU.airShadow ? hU : 0) | (aU.discards ? DU : 0) | EU("localPosition", vU) | EU("enchantSpeed", AU) | EU("enchantTier", nU) | PU(aU.sky) | (aU.noise ? VU : 0) | (aU.stars ? bU : 0) | (aU.fogsLast ? CU : 0) | (aU.texel ? rU : 0) | (aU.skyCells ? TU : 0), pU.hooks[UU * XU] = WU(aU.hooks.vertex), pU.hooks[UU * XU + 1] = WU(aU.hooks.surface), pU.hooks[UU * XU + 2] = WU(aU.hooks.light), pU.moduleCodes[UU] = aU.moduleCode, pU.reads[2 * UU] = aU.reads.vertex.join(" "), pU.reads[2 * UU + 1] = aU.reads.fragment.join(" ")
      }
      if (UU.some((UU => void 0 !== UU.retryModuleCode))) {
        const aU = Array(cU).fill("");
        for (const pU of UU) aU[RU(pU.key)] = pU.retryModuleCode ?? "";
        pU.moduleCodes.push(...aU)
      }
      return pU
    }

    function ZU(UU) {
      const {
        hooks: pU,
        moduleCodes: aU,
        reads: vU
      } = UU;
      return Array.from(UU.variantFlags, ((UU, AU) => {
        const nU = AU * XU,
          fU = aU[cU + AU];
        return {
          key: lU(AU),
          hooks: {
            vertex: qU(pU[nU]),
            surface: qU(pU[nU + 1]),
            light: qU(pU[nU + 2])
          },
          moduleCode: aU[AU],
          sceneDepth: 0 !== (UU & dU),
          sunShadow: 0 !== (UU & sU),
          airShadow: 0 !== (UU & hU),
          movesVertices: 0 !== (UU & HU),
          discards: 0 !== (UU & DU),
          sky: 0 !== (UU & MU) ? EU.i : 0 !== (UU & KU) ? EU.g : null,
          noise: 0 !== (UU & VU),
          stars: 0 !== (UU & bU),
          fogsLast: 0 !== (UU & CU),
          texel: 0 !== (UU & rU),
          skyCells: 0 !== (UU & TU),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(aU[AU]),
          reads: {
            vertex: FU(vU[2 * AU]),
            fragment: FU(vU[2 * AU + 1])
          },
          ...fU ? {
            retryModuleCode: fU
          } : {}
        }
      }))
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);