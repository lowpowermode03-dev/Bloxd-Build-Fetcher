export const id = 199;
export const ids = [199];
export const modules = {
  10375: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      loadPageShaderPackCompiler: () => jG
    });
    var kV = {};
    FV.r(kV), FV.d(kV, {
      wVV: () => iV,
      eW: () => lV,
      default: () => nV,
      zGV: () => fV,
      bGV: () => KV,
      initSync: () => HV,
      EG: () => yV,
      wW: () => IV,
      hGV: () => dV,
      QGV: () => XV,
      aU: () => MV,
      VFV: () => LV,
      mJ: () => jV,
      GFV: () => RV
    });
    class iV {
      static __wrap(VV) {
        const GV = Object.create(iV.prototype);
        return GV.__wbg_ptr = VV, gV.register(GV, GV.__wbg_ptr, GV), GV
      }
      __destroy_into_raw() {
        const VV = this.__wbg_ptr;
        return this.__wbg_ptr = 0, gV.unregister(this), VV
      }
      free() {
        const VV = this.__destroy_into_raw();
        vV.wHa5(VV, 0)
      }
      get FFV() {
        let VV, GV;
        try {
          const FV = vV.TgQn(this.__wbg_ptr);
          return VV = FV[0], GV = FV[1], qV(FV[0], FV[1])
        } finally {
          vV.wUum(VV, GV, 1)
        }
      }
      get features() {
        const VV = vV.WLOj(this.__wbg_ptr);
        var GV = wV(VV[0], VV[1]);
        return vV.wUum(VV[0], 4 * VV[1], 4), GV
      }
      get hooks() {
        const VV = vV.x8mi(this.__wbg_ptr);
        var GV = oV(VV[0], VV[1]).slice();
        return vV.wUum(VV[0], 1 * VV[1], 1), GV
      }
      mapValidationMessage(VV, GV, FV, kV, iV) {
        let lV, fV;
        try {
          const IV = vV.b0ZD(this.__wbg_ptr, VV, GV, FV, YV(kV), YV(iV));
          var KV = IV[0],
            yV = IV[1];
          if (IV[3]) throw KV = 0, yV = 0, UV(IV[2]);
          return lV = KV, fV = yV, qV(KV, yV)
        } finally {
          vV.wUum(lV, fV, 1)
        }
      }
      get moduleCodes() {
        const VV = vV.MU5y(this.__wbg_ptr);
        var GV = wV(VV[0], VV[1]);
        return vV.wUum(VV[0], 4 * VV[1], 4), GV
      }
      get kFV() {
        let VV, GV;
        try {
          const FV = vV.DqeM(this.__wbg_ptr);
          return VV = FV[0], GV = FV[1], qV(FV[0], FV[1])
        } finally {
          vV.wUum(VV, GV, 1)
        }
      }
      get reads() {
        const VV = vV.bNBR(this.__wbg_ptr);
        var GV = wV(VV[0], VV[1]);
        return vV.wUum(VV[0], 4 * VV[1], 4), GV
      }
      get validationModuleCodes() {
        const VV = vV.vZ81(this.__wbg_ptr);
        var GV = wV(VV[0], VV[1]);
        return vV.wUum(VV[0], 4 * VV[1], 4), GV
      }
      get validationModuleKeys() {
        const VV = vV.dLv7(this.__wbg_ptr);
        var GV = oV(VV[0], VV[1]).slice();
        return vV.wUum(VV[0], 1 * VV[1], 1), GV
      }
      get variantFlags() {
        const VV = vV.LdNb(this.__wbg_ptr);
        var GV, FV, kV = (GV = VV[0], FV = VV[1], GV >>>= 0, (null !== AV && 0 !== AV.byteLength || (AV = new Uint16Array(vV.memory.buffer)), AV).subarray(GV / 2, GV / 2 + FV)).slice();
        return vV.wUum(VV[0], 2 * VV[1], 2), kV
      }
      get iFV() {
        let VV, GV;
        try {
          const FV = vV.SVbM(this.__wbg_ptr);
          return VV = FV[0], GV = FV[1], qV(FV[0], FV[1])
        } finally {
          vV.wUum(VV, GV, 1)
        }
      }
    }

    function lV(VV, GV, FV, kV, lV, fV, KV) {
      const yV = CV(VV, vV.QlMB),
        IV = SV,
        dV = CV(GV, vV.QlMB),
        XV = SV,
        MV = CV(FV, vV.QlMB),
        LV = SV,
        jV = DV(kV, vV.QlMB),
        RV = SV,
        eV = CV(lV, vV.QlMB),
        gV = SV,
        YV = CV(fV, vV.QlMB),
        wV = SV,
        oV = CV(KV, vV.QlMB),
        OV = SV,
        tV = vV.kg65(yV, IV, dV, XV, MV, LV, jV, RV, eV, gV, YV, wV, oV, OV);
      if (tV[2]) throw UV(tV[1]);
      return iV.__wrap(tV[0])
    }

    function fV() {
      const VV = vV.qnqa();
      var GV = wV(VV[0], VV[1]);
      return vV.wUum(VV[0], 4 * VV[1], 4), GV
    }

    function KV() {
      const VV = vV.uOV9();
      var GV = wV(VV[0], VV[1]);
      return vV.wUum(VV[0], 4 * VV[1], 4), GV
    }

    function yV() {
      vV.xdOX()
    }

    function IV(VV, GV, FV, kV, iV) {
      let lV, fV;
      try {
        const IV = CV(VV, vV.QlMB),
          dV = SV,
          XV = DV(GV, vV.QlMB),
          MV = SV,
          LV = CV(FV, vV.QlMB),
          jV = SV,
          RV = DV(kV, vV.QlMB),
          eV = SV,
          gV = function(VV, GV) {
            const FV = GV(1 * VV.length, 1) >>> 0;
            return pV().set(VV, FV / 1), SV = VV.length, FV
          }(iV, vV.QlMB),
          YV = SV,
          wV = vV.tUt5(IV, dV, XV, MV, LV, jV, RV, eV, gV, YV);
        var KV = wV[0],
          yV = wV[1];
        if (wV[3]) throw KV = 0, yV = 0, UV(wV[2]);
        return lV = KV, fV = yV, qV(KV, yV)
      } finally {
        vV.wUum(lV, fV, 1)
      }
    }

    function dV() {
      let VV, GV;
      try {
        const FV = vV.MqZC();
        return VV = FV[0], GV = FV[1], qV(FV[0], FV[1])
      } finally {
        vV.wUum(VV, GV, 1)
      }
    }

    function XV(VV) {
      let GV, FV;
      try {
        const lV = vV.lGIy(VV);
        var kV = lV[0],
          iV = lV[1];
        if (lV[3]) throw kV = 0, iV = 0, UV(lV[2]);
        return GV = kV, FV = iV, qV(kV, iV)
      } finally {
        vV.wUum(GV, FV, 1)
      }
    }

    function MV() {
      return vV.Yu3P() >>> 0
    }

    function LV() {
      let VV, GV;
      try {
        const FV = vV.w72j();
        return VV = FV[0], GV = FV[1], qV(FV[0], FV[1])
      } finally {
        vV.wUum(VV, GV, 1)
      }
    }

    function jV(VV, GV) {
      let FV, kV;
      try {
        const fV = CV(VV, vV.QlMB),
          KV = SV,
          yV = DV(GV, vV.QlMB),
          IV = SV,
          dV = vV.HpGo(fV, KV, yV, IV);
        var iV = dV[0],
          lV = dV[1];
        if (dV[3]) throw iV = 0, lV = 0, UV(dV[2]);
        return FV = iV, kV = lV, qV(iV, lV)
      } finally {
        vV.wUum(FV, kV, 1)
      }
    }

    function RV(VV) {
      let GV, FV;
      try {
        const lV = vV.fIqL(YV(VV));
        var kV = lV[0],
          iV = lV[1];
        if (lV[3]) throw kV = 0, iV = 0, UV(lV[2]);
        return GV = kV, FV = iV, qV(kV, iV)
      } finally {
        vV.wUum(GV, FV, 1)
      }
    }

    function eV() {
      return {
        __proto__: null,
        nWJT: {
          __proto__: null,
          K6OH: function(VV, GV) {
            return YV(Error(qV(VV, GV)))
          },
          IRtz: function(VV) {
            return null === aV(VV)
          },
          iYcr: function(VV) {
            return "string" === typeof aV(VV)
          },
          MOrg: function(VV, GV) {
            const FV = aV(GV),
              kV = "string" === typeof FV ? FV : void 0;
            var iV, lV = void 0 === (iV = kV) || null === iV ? 0 : function(VV, GV, FV) {
                if (void 0 === FV) {
                  const FV = rV.encode(VV),
                    kV = GV(FV.length, 1) >>> 0;
                  return pV().subarray(kV, kV + FV.length).set(FV), SV = FV.length, kV
                }
                let kV = VV.length,
                  iV = GV(kV, 1) >>> 0;
                const lV = pV();
                let fV = 0;
                for (; fV < kV; fV++) {
                  const GV = VV.charCodeAt(fV);
                  if (GV > 127) break;
                  lV[iV + fV] = GV
                }
                if (fV !== kV) {
                  0 !== fV && (VV = VV.slice(fV)), iV = FV(iV, kV, kV = fV + 3 * VV.length, 1) >>> 0;
                  const GV = pV().subarray(iV + fV, iV + kV);
                  fV += rV.encodeInto(VV, GV).written, iV = FV(iV, kV, fV, 1) >>> 0
                }
                return SV = fV, iV
              }(kV, vV.QlMB, vV.nGzW),
              fV = SV;
            tV().setInt32(VV + 4, fV, !0), tV().setInt32(VV + 0, lV, !0)
          },
          fy9Q: function(VV, GV) {
            throw new Error(qV(VV, GV))
          },
          PPuh: function(VV, GV) {
            return aV(VV).charCodeAt(GV >>> 0)
          },
          Cso0: function(VV, GV) {
            console.error(qV(VV, GV))
          },
          e00S: function(VV) {
            return aV(VV).length
          },
          gaZN: function(VV, GV) {
            return YV(qV(VV, GV))
          },
          ynLV: function(VV) {
            UV(VV)
          }
        }
      }
    }
    Symbol.dispose && (iV.prototype[Symbol.dispose] = iV.prototype.free);
    const gV = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((VV => vV.wHa5(VV, 1)));

    function YV(VV) {
      mV === BV.length && BV.push(BV.length + 1);
      const GV = mV;
      return mV = BV[GV], BV[GV] = VV, GV
    }

    function wV(VV, GV) {
      VV >>>= 0;
      const FV = tV(),
        kV = [];
      for (let iV = VV; iV < VV + 4 * GV; iV += 4) kV.push(UV(FV.getUint32(iV, !0)));
      return kV
    }

    function oV(VV, GV) {
      return VV >>>= 0, pV().subarray(VV / 1, VV / 1 + GV)
    }
    let OV = null;

    function tV() {
      return null !== OV && OV.buffer === vV.memory.buffer || (OV = new DataView(vV.memory.buffer)), OV
    }

    function qV(VV, GV) {
      return function(VV, GV) {
        uV += GV, uV >= EV && (JV = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), JV.decode(), uV = GV);
        return JV.decode(pV().subarray(VV, VV + GV))
      }(VV >>> 0, GV)
    }
    let AV = null;
    let TV = null;
    let cV = null;

    function pV() {
      return null !== cV && 0 !== cV.byteLength || (cV = new Uint8Array(vV.memory.buffer)), cV
    }

    function aV(VV) {
      return BV[VV]
    }
    let BV = new Array(1024).fill(void 0);
    BV.push(void 0, null, !0, !1);
    let mV = BV.length;

    function DV(VV, GV) {
      const FV = GV(4 * VV.length, 4) >>> 0;
      return (null !== TV && 0 !== TV.byteLength || (TV = new Uint32Array(vV.memory.buffer)), TV).set(VV, FV / 4), SV = VV.length, FV
    }

    function CV(VV, GV) {
      const FV = GV(4 * VV.length, 4) >>> 0,
        kV = tV();
      for (let iV = 0; iV < VV.length; iV++) kV.setUint32(FV + 4 * iV, YV(VV[iV]), !0);
      return SV = VV.length, FV
    }

    function UV(VV) {
      const GV = aV(VV);
      return function(VV) {
        VV < 1028 || (BV[VV] = mV, mV = VV)
      }(VV), GV
    }
    let JV = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    JV.decode();
    const EV = 2146435072;
    let uV = 0;
    const rV = new TextEncoder;
    "encodeInto" in rV || (rV.encodeInto = function(VV, GV) {
      const FV = rV.encode(VV);
      return GV.set(FV), {
        read: VV.length,
        written: FV.length
      }
    });
    let ZV, WV, vV, SV = 0;

    function PV(VV, GV) {
      return WV = VV, vV = VV.exports, ZV = GV, OV = null, AV = null, TV = null, cV = null, vV.uHxt(), vV
    }

    function HV(VV) {
      if (void 0 !== vV) return vV;
      void 0 !== VV && (Object.getPrototypeOf(VV) === Object.prototype ? ({
        module: VV
      } = VV) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const GV = eV();
      VV instanceof WebAssembly.Module || (VV = new WebAssembly.Module(VV));
      return PV(new WebAssembly.Instance(VV, GV), VV)
    }
    async function nV(VV) {
      if (void 0 !== vV) return vV;
      void 0 !== VV && (Object.getPrototypeOf(VV) === Object.prototype ? ({
        module_or_path: VV
      } = VV) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const GV = eV();
      ("string" === typeof VV || "function" === typeof Request && VV instanceof Request || "function" === typeof URL && VV instanceof URL) && (VV = fetch(VV));
      const {
        instance: FV,
        module: kV
      } = await async function(VV, GV) {
        if ("function" === typeof Response && VV instanceof Response) {
          if (!VV.ok) throw new Error(`failed to fetch Wasm: ${VV.status} ${VV.statusText} fetching '${VV.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(VV, GV)
          } catch (FV) {
            if (! function(VV) {
                switch (VV) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(VV.type) || "application/wasm" === VV.headers.get("Content-Type")) throw FV;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", FV)
          }
          const kV = await VV.arrayBuffer();
          return await WebAssembly.instantiate(kV, GV)
        } {
          const FV = await WebAssembly.instantiate(VV, GV);
          return FV instanceof WebAssembly.Instance ? {
            instance: FV,
            module: VV
          } : FV
        }
      }(await VV, GV);
      return PV(FV, kV)
    }
    var xV = FV(3376),
      sV = FV(10381);
    class NV extends Error {
      stage;
      constructor(VV, GV) {
        super((0, xV.F)(VV, GV), {
          cause: GV
        }), this.name = "BloxdShaderPackWasmLoadError", this.stage = VV
      }
    }
    let zV = null,
      bV = null;

    function hV() {
      return zV ? Promise.resolve(zV) : (bV || (bV = async function() {
        let VV;
        try {
          VV = await (0, xV.I)(new FV.U(FV(10384)), (0, sV.e)("bloxd_wasm_shader_pack", "optional"))
        } catch (GV) {
          throw new NV((0, xV.N)(GV), GV)
        }
        try {
          await nV({
            module_or_path: VV
          })
        } catch (GV) {
          throw new NV("instantiate", GV)
        }
        return zV = kV, zV
      }(), bV.then(void 0, (() => {
        bV = null
      }))), bV)
    }
    var QV = FV(10397);

    function VG(VV) {
      let [GV, FV, kV, iV] = VV;
      const lV = {
        file: GV,
        line: FV,
        message: kV
      };
      return iV && (lV.variants = iV.map(QV.l)), lV
    }

    function GG(VV) {
      return JSON.parse(VV).map(VG)
    }

    function FG(VV, GV) {
      if (!Number.isInteger(VV) || VV < 0 || VV > 4294967295) throw new Error(`${GV} ${VV} is not a whole number from 0 to 4294967295`);
      return VV
    }

    function kG(VV) {
      return [VV.named.map((VV => VV.name)), Uint32Array.from(VV.named, (VV => FG(VV.id, "Texture ID")))]
    }
    const iG = new WeakMap;
    const lG = new WeakMap,
      fG = new WeakSet;

    function KG(VV, GV) {
      if (fG.has(VV)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
      try {
        return GV()
      } catch (FV) {
        throw FV instanceof WebAssembly.RuntimeError && fG.add(VV), FV
      }
    }

    function yG(VV) {
      let GV = lG.get(VV);
      if (!GV) {
        let FV, kV;
        GV = {
          eW: (GV, FV) => KG(VV, (() => function(VV, GV, FV) {
            const kV = VV.eW(GV.map((VV => VV.path)), GV.map((VV => VV.source)), ...kG(FV), FV.aliases.map((VV => VV.name)), FV.aliases.map((VV => VV.texture)), FV.aliases.map((VV => VV.kind)));
            let iV = !1;
            try {
              const VV = kV.validationModuleCodes,
                GV = Array.from(kV.validationModuleKeys, ((GV, FV) => ({
                  key: (0, QV.l)(GV),
                  code: VV[FV]
                }))),
                FV = {
                  errors: GG(kV.FFV),
                  offInStrict: GG(kV.kFV),
                  warnings: GG(kV.iFV),
                  variants: (0, QV.g)(kV),
                  validationModules: GV,
                  features: kV.features
                };
              return GV.forEach(((VV, GV) => {
                iG.set(VV, {
                  pack: kV,
                  index: GV
                })
              })), iV = GV.length > 0, FV
            } finally {
              iV || kV.free()
            }
          }(VV, GV, FV))),
          mapValidationMessage: (GV, FV) => {
            const kV = iG.get(GV);
            if (!kV) throw new Error("mapValidationMessage takes a validation module this compiler made");
            return VG(JSON.parse(KG(VV, (() => kV.pack.mapValidationMessage(kV.index, FV.lineNum, FV.linePos, FV.message, FV.type)))))
          },
          wW: GV => KG(VV, (() => function(VV, GV) {
            const FV = new Int32Array(GV.length),
              kV = [];
            return GV.forEach(((VV, GV) => {
              FV[GV] = VV.variants ? VV.variants.length : -1;
              for (const FV of VV.variants ?? []) kV.push((0, QV.i)(FV))
            })), GG(VV.wW(GV.map((VV => VV.file)), Uint32Array.from(GV, (VV => FG(VV.line, "Diagnostic line"))), GV.map((VV => VV.message)), FV, Uint8Array.from(kV)))
          }(VV, GV))),
          mJ: GV => KG(VV, (() => VV.mJ(...kG(GV)))),
          get SHADER_PACK_HEADER_VERSION() {
            return FV ??= KG(VV, (() => VV.VFV())), FV
          },
          get DEFAULT_SHADER_PACK_FILES() {
            return kV ??= KG(VV, (() => {
              const GV = VV.bGV();
              return VV.zGV().map(((VV, FV) => ({
                path: VV,
                source: GV[FV]
              })))
            })), kV
          },
          GFV: GV => KG(VV, (() => VV.GFV(GV))),
          resolveHeader: GV => KG(VV, (() => VV.QGV((0, QV.i)(GV)))),
          hGV: () => KG(VV, (() => VV.hGV()))
        }, lG.set(VV, GV)
      }
      return GV
    }
    var IG = FV(6255),
      dG = FV(1021),
      XG = FV(10393);
    const MG = "bloxdShaderPackWasmFailureReported";
    let LG = null;

    function jG() {
      return LG ??= async function() {
        if ("undefined" === typeof WebAssembly) return RG("unsupported", "This browser has no WebAssembly"), null;
        const VV = (0, XG.e)().then((() => !0), (VV => (console.error("Could not load the shader pack textures, so shader packs can't run", VV), !1)));
        try {
          await (0, dG.p)();
          const GV = await async function() {
            let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : hV;
            return yG(await VV())
          }();
          return await VV ? GV : null
        } catch (GV) {
          const VV = GV instanceof Error ? GV.message : String(GV);
          return RG(IG.c[GV instanceof NV ? GV.stage : "instantiate"], VV), null
        }
      }(), LG
    }

    function RG(VV, GV) {
      (0, IG.i)(MG, `Shader pack wasm ${VV}, so shader packs can't run: ${GV}`, GV, `shader_pack_${VV}`)
    }
  },
  10384: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/bloxd_wasm_shader_pack_bg.934481e0116f595f5c00.wasm"
  },
  10381: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => fV
    });
    var kV = FV(3376);
    const iV = {
      bloxd_wasm: () => "faad68e291a93e90f5683bbe10c7297d0a6af583296540c0c555d41a6ad8562c",
      bloxd_wasm_client: () => "a7f74cd7c62b500344627c644b4b3aa840848b3ceb1ed79c3981104712054204",
      bloxd_wasm_workers: () => "63f4ab4e95ca4473984320215771d88803277dcd8b72f6b43734e7bec6b517c4",
      bloxd_wasm_models: () => "6d517c05385089173f3e7e89cebc8c80a5ed990f832cb7d613285ad31ddf04af",
      bloxd_wasm_webgpu: () => "dd86d9a58b52af6be52186168e5f8d84e4f5d4c9b30738c8cf405044252256aa",
      bloxd_wasm_webgl: () => "8a4dbf4ae3ed201f118d3d9aa6f57159edc1265c798eb7a90547bfa45eb3786d",
      bloxd_wasm_webgl1: () => "4ff53b493098b0de453f5212531ab3adf5de525d953e812ec89fa29d6edae1b8",
      bloxd_wasm_replay: () => "cca838c5ce731a7a562d205a15913a80ccccd5ee122a7d83ba08cfe22477bd8d",
      bloxd_wasm_recorder: () => "52710b253107c2e3c4152197e18a47747e303d22ec6b8bd73ea7c4867c925438",
      bloxd_wasm_anim: () => "5e70632cea77dc935b1fdbd0a7bea2e9936a05eab563e85d2f758b02d02a00e8",
      bloxd_wasm_textures: () => "dd42de4f978ebe1c59793a92bd314bd2d168de3b7693a43a0cf54a117ca8cc95",
      bloxd_wasm_shader_pack: () => "e8024a29fc9fe6cdf07521d3714cd56f8787d87244a67aedcff14c0cfdfc9464"
    };
    var lV = FV(7670);

    function fV(VV, GV) {
      const FV = Object.prototype.hasOwnProperty.call(iV, VV) ? iV[VV]() : void 0;
      if (void 0 !== FV) return {
        sha256: FV,
        onMismatch: () => {
          (0, lV.k)(VV, GV)
        },
        onReloaded: () => {
          (0, lV.k)(VV, "reload")
        }
      };
      throw new kV.j(`${VV} has no release digest, so this build refuses it`)
    }
  },
  10397: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => pV,
      g: () => aV,
      i: () => AV,
      l: () => qV
    });
    var kV = FV(5888);
    const iV = 8,
      lV = 3,
      fV = 1,
      KV = 2,
      yV = 4,
      IV = 8,
      dV = 16,
      XV = 32,
      MV = 64,
      LV = 128,
      jV = 256,
      RV = 512,
      eV = 1024,
      gV = 2048,
      YV = 16384,
      wV = 32768,
      oV = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", kV.l, kV.j];

    function OV(VV) {
      if (!VV) return 0;
      const GV = oV.indexOf(VV);
      if (GV <= 0) throw new Error(`"${VV}" is not a shader pack hook function`);
      return GV
    }

    function tV(VV) {
      if (0 === VV) return null;
      const GV = oV[VV];
      if (void 0 === GV) throw new Error(`${VV} is not a shader pack hook function id`);
      return GV
    }

    function qV(VV) {
      const GV = kV.d.length;
      return {
        strict: VV >= GV,
        program: kV.d[VV % GV]
      }
    }

    function AV(VV) {
      return Number(VV.strict) * kV.d.length + kV.d.indexOf(VV.program)
    }

    function TV(VV) {
      return "" === VV ? [] : VV.split(" ")
    }

    function cV(VV) {
      if (null === VV) return 0;
      if (VV === kV.l) return jV;
      if (VV === kV.j) return RV;
      throw new Error(`"${VV}" is not what bloxdSky calls`)
    }

    function pV(VV) {
      const GV = {
        variantFlags: new Uint16Array(iV),
        hooks: new Uint8Array(iV * lV),
        moduleCodes: Array(iV).fill(""),
        reads: Array(2 * iV).fill("")
      };
      for (const FV of VV) {
        const VV = AV(FV.key),
          kV = (VV, GV) => null === FV.hooks.surface || FV.reads.fragment.includes(VV) ? 0 : GV;
        GV.variantFlags[VV] = (FV.sceneDepth ? fV : 0) | (FV.movesVertices ? KV : 0) | (FV.sunShadow ? yV : 0) | (FV.airShadow ? IV : 0) | (FV.discards ? dV : 0) | kV("localPosition", XV) | kV("enchantSpeed", MV) | kV("enchantTier", LV) | cV(FV.sky) | (FV.noise ? eV : 0) | (FV.stars ? gV : 0) | (FV.texel ? YV : 0) | (FV.skyCells ? wV : 0), GV.hooks[VV * lV] = OV(FV.hooks.vertex), GV.hooks[VV * lV + 1] = OV(FV.hooks.surface), GV.hooks[VV * lV + 2] = OV(FV.hooks.light), GV.moduleCodes[VV] = FV.moduleCode, GV.reads[2 * VV] = FV.reads.vertex.join(" "), GV.reads[2 * VV + 1] = FV.reads.fragment.join(" ")
      }
      if (VV.some((VV => void 0 !== VV.retryModuleCode))) {
        const FV = Array(iV).fill("");
        for (const GV of VV) FV[AV(GV.key)] = GV.retryModuleCode ?? "";
        GV.moduleCodes.push(...FV)
      }
      return GV
    }

    function aV(VV) {
      const {
        hooks: GV,
        moduleCodes: FV,
        reads: XV
      } = VV;
      return Array.from(VV.variantFlags, ((VV, MV) => {
        const LV = MV * lV,
          oV = FV[iV + MV];
        return {
          key: qV(MV),
          hooks: {
            vertex: tV(GV[LV]),
            surface: tV(GV[LV + 1]),
            light: tV(GV[LV + 2])
          },
          moduleCode: FV[MV],
          sceneDepth: 0 !== (VV & fV),
          sunShadow: 0 !== (VV & yV),
          airShadow: 0 !== (VV & IV),
          movesVertices: 0 !== (VV & KV),
          discards: 0 !== (VV & dV),
          sky: 0 !== (VV & jV) ? kV.l : 0 !== (VV & RV) ? kV.j : null,
          noise: 0 !== (VV & eV),
          stars: 0 !== (VV & gV),
          texel: 0 !== (VV & YV),
          skyCells: 0 !== (VV & wV),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(FV[MV]),
          reads: {
            vertex: TV(XV[2 * MV]),
            fragment: TV(XV[2 * MV + 1])
          },
          ...oV ? {
            retryModuleCode: oV
          } : {}
        }
      }))
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);