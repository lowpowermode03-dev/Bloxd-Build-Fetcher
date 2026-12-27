export const id = 202;
export const ids = [202];
export const modules = {
  10843: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      loadPageShaderPackCompiler: () => vf
    });
    var aZ = {};
    QZ.r(aZ), QZ.d(aZ, {
      i_: () => sZ,
      bY: () => GZ,
      default: () => TZ,
      gfZ: () => pZ,
      IfZ: () => yZ,
      initSync: () => FZ,
      XQ: () => rZ,
      EY: () => NZ,
      CfZ: () => gZ,
      KfZ: () => IZ,
      Lk: () => CZ,
      vfZ: () => KZ,
      GV: () => vZ,
      ufZ: () => uZ
    });
    class sZ {
      static __wrap(ZZ) {
        const fZ = Object.create(sZ.prototype);
        return fZ.__wbg_ptr = ZZ, zZ.register(fZ, fZ.__wbg_ptr, fZ), fZ
      }
      __destroy_into_raw() {
        const ZZ = this.__wbg_ptr;
        return this.__wbg_ptr = 0, zZ.unregister(this), ZZ
      }
      free() {
        const ZZ = this.__destroy_into_raw();
        DZ.jXxS(ZZ, 0)
      }
      get qfZ() {
        let ZZ, fZ;
        try {
          const QZ = DZ.AfRN(this.__wbg_ptr);
          return ZZ = QZ[0], fZ = QZ[1], bZ(QZ[0], QZ[1])
        } finally {
          DZ.NNxW(ZZ, fZ, 1)
        }
      }
      get features() {
        const ZZ = DZ.Qv5o(this.__wbg_ptr);
        var fZ = oZ(ZZ[0], ZZ[1]);
        return DZ.NNxW(ZZ[0], 4 * ZZ[1], 4), fZ
      }
      get hooks() {
        const ZZ = DZ.kTpD(this.__wbg_ptr);
        var fZ = nZ(ZZ[0], ZZ[1]).slice();
        return DZ.NNxW(ZZ[0], 1 * ZZ[1], 1), fZ
      }
      mapValidationMessage(ZZ, fZ, QZ, aZ, sZ) {
        let GZ, pZ;
        try {
          const NZ = DZ.DJLo(this.__wbg_ptr, ZZ, fZ, QZ, hZ(aZ), hZ(sZ));
          var yZ = NZ[0],
            rZ = NZ[1];
          if (NZ[3]) throw yZ = 0, rZ = 0, tZ(NZ[2]);
          return GZ = yZ, pZ = rZ, bZ(yZ, rZ)
        } finally {
          DZ.NNxW(GZ, pZ, 1)
        }
      }
      get moduleCodes() {
        const ZZ = DZ.NP4S(this.__wbg_ptr);
        var fZ = oZ(ZZ[0], ZZ[1]);
        return DZ.NNxW(ZZ[0], 4 * ZZ[1], 4), fZ
      }
      get zfZ() {
        let ZZ, fZ;
        try {
          const QZ = DZ.XndB(this.__wbg_ptr);
          return ZZ = QZ[0], fZ = QZ[1], bZ(QZ[0], QZ[1])
        } finally {
          DZ.NNxW(ZZ, fZ, 1)
        }
      }
      get reads() {
        const ZZ = DZ.HS3X(this.__wbg_ptr);
        var fZ = oZ(ZZ[0], ZZ[1]);
        return DZ.NNxW(ZZ[0], 4 * ZZ[1], 4), fZ
      }
      get validationModuleCodes() {
        const ZZ = DZ.bnBV(this.__wbg_ptr);
        var fZ = oZ(ZZ[0], ZZ[1]);
        return DZ.NNxW(ZZ[0], 4 * ZZ[1], 4), fZ
      }
      get validationModuleKeys() {
        const ZZ = DZ.KJZx(this.__wbg_ptr);
        var fZ = nZ(ZZ[0], ZZ[1]).slice();
        return DZ.NNxW(ZZ[0], 1 * ZZ[1], 1), fZ
      }
      get variantFlags() {
        const ZZ = DZ.iTBd(this.__wbg_ptr);
        var fZ, QZ, aZ = (fZ = ZZ[0], QZ = ZZ[1], fZ >>>= 0, (null !== AZ && 0 !== AZ.byteLength || (AZ = new Uint16Array(DZ.memory.buffer)), AZ).subarray(fZ / 2, fZ / 2 + QZ)).slice();
        return DZ.NNxW(ZZ[0], 2 * ZZ[1], 2), aZ
      }
      get hfZ() {
        let ZZ, fZ;
        try {
          const QZ = DZ.UbWz(this.__wbg_ptr);
          return ZZ = QZ[0], fZ = QZ[1], bZ(QZ[0], QZ[1])
        } finally {
          DZ.NNxW(ZZ, fZ, 1)
        }
      }
    }

    function GZ(ZZ, fZ, QZ, aZ, GZ, pZ, yZ) {
      const rZ = EZ(ZZ, DZ.hd2T),
        NZ = YZ,
        gZ = EZ(fZ, DZ.hd2T),
        IZ = YZ,
        CZ = EZ(QZ, DZ.hd2T),
        KZ = YZ,
        vZ = dZ(aZ, DZ.hd2T),
        uZ = YZ,
        qZ = EZ(GZ, DZ.hd2T),
        zZ = YZ,
        hZ = EZ(pZ, DZ.hd2T),
        oZ = YZ,
        nZ = EZ(yZ, DZ.hd2T),
        JZ = YZ,
        cZ = DZ.vghp(rZ, NZ, gZ, IZ, CZ, KZ, vZ, uZ, qZ, zZ, hZ, oZ, nZ, JZ);
      if (cZ[2]) throw tZ(cZ[1]);
      return sZ.__wrap(cZ[0])
    }

    function pZ() {
      const ZZ = DZ.g4kc();
      var fZ = oZ(ZZ[0], ZZ[1]);
      return DZ.NNxW(ZZ[0], 4 * ZZ[1], 4), fZ
    }

    function yZ() {
      const ZZ = DZ.wi9s();
      var fZ = oZ(ZZ[0], ZZ[1]);
      return DZ.NNxW(ZZ[0], 4 * ZZ[1], 4), fZ
    }

    function rZ() {
      DZ.yawk()
    }

    function NZ(ZZ, fZ, QZ, aZ, sZ) {
      let GZ, pZ;
      try {
        const NZ = EZ(ZZ, DZ.hd2T),
          gZ = YZ,
          IZ = dZ(fZ, DZ.hd2T),
          CZ = YZ,
          KZ = EZ(QZ, DZ.hd2T),
          vZ = YZ,
          uZ = dZ(aZ, DZ.hd2T),
          qZ = YZ,
          zZ = function(ZZ, fZ) {
            const QZ = fZ(1 * ZZ.length, 1) >>> 0;
            return LZ().set(ZZ, QZ / 1), YZ = ZZ.length, QZ
          }(sZ, DZ.hd2T),
          hZ = YZ,
          oZ = DZ.UjpD(NZ, gZ, IZ, CZ, KZ, vZ, uZ, qZ, zZ, hZ);
        var yZ = oZ[0],
          rZ = oZ[1];
        if (oZ[3]) throw yZ = 0, rZ = 0, tZ(oZ[2]);
        return GZ = yZ, pZ = rZ, bZ(yZ, rZ)
      } finally {
        DZ.NNxW(GZ, pZ, 1)
      }
    }

    function gZ() {
      let ZZ, fZ;
      try {
        const QZ = DZ.SMQH();
        return ZZ = QZ[0], fZ = QZ[1], bZ(QZ[0], QZ[1])
      } finally {
        DZ.NNxW(ZZ, fZ, 1)
      }
    }

    function IZ(ZZ) {
      let fZ, QZ;
      try {
        const GZ = DZ.sd7Y(ZZ);
        var aZ = GZ[0],
          sZ = GZ[1];
        if (GZ[3]) throw aZ = 0, sZ = 0, tZ(GZ[2]);
        return fZ = aZ, QZ = sZ, bZ(aZ, sZ)
      } finally {
        DZ.NNxW(fZ, QZ, 1)
      }
    }

    function CZ() {
      return DZ.nEFH() >>> 0
    }

    function KZ() {
      let ZZ, fZ;
      try {
        const QZ = DZ.vU6e();
        return ZZ = QZ[0], fZ = QZ[1], bZ(QZ[0], QZ[1])
      } finally {
        DZ.NNxW(ZZ, fZ, 1)
      }
    }

    function vZ(ZZ, fZ) {
      let QZ, aZ;
      try {
        const pZ = EZ(ZZ, DZ.hd2T),
          yZ = YZ,
          rZ = dZ(fZ, DZ.hd2T),
          NZ = YZ,
          gZ = DZ.Pw3l(pZ, yZ, rZ, NZ);
        var sZ = gZ[0],
          GZ = gZ[1];
        if (gZ[3]) throw sZ = 0, GZ = 0, tZ(gZ[2]);
        return QZ = sZ, aZ = GZ, bZ(sZ, GZ)
      } finally {
        DZ.NNxW(QZ, aZ, 1)
      }
    }

    function uZ(ZZ) {
      let fZ, QZ;
      try {
        const GZ = DZ.BPAW(hZ(ZZ));
        var aZ = GZ[0],
          sZ = GZ[1];
        if (GZ[3]) throw aZ = 0, sZ = 0, tZ(GZ[2]);
        return fZ = aZ, QZ = sZ, bZ(aZ, sZ)
      } finally {
        DZ.NNxW(fZ, QZ, 1)
      }
    }

    function qZ() {
      return {
        __proto__: null,
        knYh: {
          __proto__: null,
          DQIe: function(ZZ, fZ) {
            return hZ(Error(bZ(ZZ, fZ)))
          },
          m6Yu: function(ZZ) {
            return null === eZ(ZZ)
          },
          yQgP: function(ZZ) {
            return "string" === typeof eZ(ZZ)
          },
          nW08: function(ZZ, fZ) {
            const QZ = eZ(fZ),
              aZ = "string" === typeof QZ ? QZ : void 0;
            var sZ, GZ = void 0 === (sZ = aZ) || null === sZ ? 0 : function(ZZ, fZ, QZ) {
                if (void 0 === QZ) {
                  const QZ = UZ.encode(ZZ),
                    aZ = fZ(QZ.length, 1) >>> 0;
                  return LZ().subarray(aZ, aZ + QZ.length).set(QZ), YZ = QZ.length, aZ
                }
                let aZ = ZZ.length,
                  sZ = fZ(aZ, 1) >>> 0;
                const GZ = LZ();
                let pZ = 0;
                for (; pZ < aZ; pZ++) {
                  const fZ = ZZ.charCodeAt(pZ);
                  if (fZ > 127) break;
                  GZ[sZ + pZ] = fZ
                }
                if (pZ !== aZ) {
                  0 !== pZ && (ZZ = ZZ.slice(pZ)), sZ = QZ(sZ, aZ, aZ = pZ + 3 * ZZ.length, 1) >>> 0;
                  const fZ = LZ().subarray(sZ + pZ, sZ + aZ);
                  pZ += UZ.encodeInto(ZZ, fZ).written, sZ = QZ(sZ, aZ, pZ, 1) >>> 0
                }
                return YZ = pZ, sZ
              }(aZ, DZ.hd2T, DZ.iDBc),
              pZ = YZ;
            cZ().setInt32(ZZ + 4, pZ, !0), cZ().setInt32(ZZ + 0, GZ, !0)
          },
          N6b4: function(ZZ, fZ) {
            throw new Error(bZ(ZZ, fZ))
          },
          we9L: function(ZZ, fZ) {
            return eZ(ZZ).charCodeAt(fZ >>> 0)
          },
          nPl8: function(ZZ, fZ) {
            console.error(bZ(ZZ, fZ))
          },
          t0bK: function(ZZ) {
            return eZ(ZZ).length
          },
          k6nr: function(ZZ, fZ) {
            return hZ(bZ(ZZ, fZ))
          },
          tjbd: function(ZZ) {
            tZ(ZZ)
          }
        }
      }
    }
    Symbol.dispose && (sZ.prototype[Symbol.dispose] = sZ.prototype.free);
    const zZ = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((ZZ => DZ.jXxS(ZZ, 1)));

    function hZ(ZZ) {
      XZ === MZ.length && MZ.push(MZ.length + 1);
      const fZ = XZ;
      return XZ = MZ[fZ], MZ[fZ] = ZZ, fZ
    }

    function oZ(ZZ, fZ) {
      ZZ >>>= 0;
      const QZ = cZ(),
        aZ = [];
      for (let sZ = ZZ; sZ < ZZ + 4 * fZ; sZ += 4) aZ.push(tZ(QZ.getUint32(sZ, !0)));
      return aZ
    }

    function nZ(ZZ, fZ) {
      return ZZ >>>= 0, LZ().subarray(ZZ / 1, ZZ / 1 + fZ)
    }
    let JZ = null;

    function cZ() {
      return null !== JZ && JZ.buffer === DZ.memory.buffer || (JZ = new DataView(DZ.memory.buffer)), JZ
    }

    function bZ(ZZ, fZ) {
      return function(ZZ, fZ) {
        PZ += fZ, PZ >= HZ && (iZ = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), iZ.decode(), PZ = fZ);
        return iZ.decode(LZ().subarray(ZZ, ZZ + fZ))
      }(ZZ >>> 0, fZ)
    }
    let AZ = null;
    let WZ = null;
    let SZ = null;

    function LZ() {
      return null !== SZ && 0 !== SZ.byteLength || (SZ = new Uint8Array(DZ.memory.buffer)), SZ
    }

    function eZ(ZZ) {
      return MZ[ZZ]
    }
    let MZ = new Array(1024).fill(void 0);
    MZ.push(void 0, null, !0, !1);
    let XZ = MZ.length;

    function dZ(ZZ, fZ) {
      const QZ = fZ(4 * ZZ.length, 4) >>> 0;
      return (null !== WZ && 0 !== WZ.byteLength || (WZ = new Uint32Array(DZ.memory.buffer)), WZ).set(ZZ, QZ / 4), YZ = ZZ.length, QZ
    }

    function EZ(ZZ, fZ) {
      const QZ = fZ(4 * ZZ.length, 4) >>> 0,
        aZ = cZ();
      for (let sZ = 0; sZ < ZZ.length; sZ++) aZ.setUint32(QZ + 4 * sZ, hZ(ZZ[sZ]), !0);
      return YZ = ZZ.length, QZ
    }

    function tZ(ZZ) {
      const fZ = eZ(ZZ);
      return function(ZZ) {
        ZZ < 1028 || (MZ[ZZ] = XZ, XZ = ZZ)
      }(ZZ), fZ
    }
    let iZ = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    iZ.decode();
    const HZ = 2146435072;
    let PZ = 0;
    const UZ = new TextEncoder;
    "encodeInto" in UZ || (UZ.encodeInto = function(ZZ, fZ) {
      const QZ = UZ.encode(ZZ);
      return fZ.set(QZ), {
        read: ZZ.length,
        written: QZ.length
      }
    });
    let kZ, VZ, DZ, YZ = 0;

    function OZ(ZZ, fZ) {
      return VZ = ZZ, DZ = ZZ.exports, kZ = fZ, JZ = null, AZ = null, WZ = null, SZ = null, DZ.NYx0(), DZ
    }

    function FZ(ZZ) {
      if (void 0 !== DZ) return DZ;
      void 0 !== ZZ && (Object.getPrototypeOf(ZZ) === Object.prototype ? ({
        module: ZZ
      } = ZZ) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const fZ = qZ();
      ZZ instanceof WebAssembly.Module || (ZZ = new WebAssembly.Module(ZZ));
      return OZ(new WebAssembly.Instance(ZZ, fZ), ZZ)
    }
    async function TZ(ZZ) {
      if (void 0 !== DZ) return DZ;
      void 0 !== ZZ && (Object.getPrototypeOf(ZZ) === Object.prototype ? ({
        module_or_path: ZZ
      } = ZZ) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const fZ = qZ();
      ("string" === typeof ZZ || "function" === typeof Request && ZZ instanceof Request || "function" === typeof URL && ZZ instanceof URL) && (ZZ = fetch(ZZ));
      const {
        instance: QZ,
        module: aZ
      } = await async function(ZZ, fZ) {
        if ("function" === typeof Response && ZZ instanceof Response) {
          if (!ZZ.ok) throw new Error(`failed to fetch Wasm: ${ZZ.status} ${ZZ.statusText} fetching '${ZZ.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(ZZ, fZ)
          } catch (QZ) {
            if (! function(ZZ) {
                switch (ZZ) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(ZZ.type) || "application/wasm" === ZZ.headers.get("Content-Type")) throw QZ;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", QZ)
          }
          const aZ = await ZZ.arrayBuffer();
          return await WebAssembly.instantiate(aZ, fZ)
        } {
          const QZ = await WebAssembly.instantiate(ZZ, fZ);
          return QZ instanceof WebAssembly.Instance ? {
            instance: QZ,
            module: ZZ
          } : QZ
        }
      }(await ZZ, fZ);
      return OZ(QZ, aZ)
    }
    var RZ = QZ(3420),
      mZ = QZ(10848);
    class lZ extends Error {
      stage;
      constructor(ZZ, fZ) {
        super((0, RZ.r)(ZZ, fZ), {
          cause: fZ
        }), this.name = "BloxdShaderPackWasmLoadError", this.stage = ZZ
      }
    }
    let xZ = null,
      wZ = null;

    function jZ() {
      return xZ ? Promise.resolve(xZ) : (wZ || (wZ = async function() {
        let ZZ;
        try {
          ZZ = await (0, RZ.u)(new QZ.U(QZ(10853)), (0, mZ.e)("bloxd_wasm_shader_pack", "optional"))
        } catch (fZ) {
          throw new lZ((0, RZ.w)(fZ), fZ)
        }
        try {
          await TZ({
            module_or_path: ZZ
          })
        } catch (fZ) {
          throw new lZ("instantiate", fZ)
        }
        return xZ = aZ, xZ
      }(), wZ.then(void 0, (() => {
        wZ = null
      }))), wZ)
    }
    var BZ = QZ(10866);

    function Zf(ZZ) {
      let [fZ, QZ, aZ, sZ] = ZZ;
      const GZ = {
        file: fZ,
        line: QZ,
        message: aZ
      };
      return sZ && (GZ.variants = sZ.map(BZ.g)), GZ
    }

    function ff(ZZ) {
      return JSON.parse(ZZ).map(Zf)
    }

    function Qf(ZZ, fZ) {
      if (!Number.isInteger(ZZ) || ZZ < 0 || ZZ > 4294967295) throw new Error(`${fZ} ${ZZ} is not a whole number from 0 to 4294967295`);
      return ZZ
    }

    function af(ZZ) {
      return [ZZ.named.map((ZZ => ZZ.name)), Uint32Array.from(ZZ.named, (ZZ => Qf(ZZ.id, "Texture ID")))]
    }
    const sf = new WeakMap;
    const Gf = new WeakMap,
      pf = new WeakSet;

    function yf(ZZ, fZ) {
      if (pf.has(ZZ)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
      try {
        return fZ()
      } catch (QZ) {
        throw QZ instanceof WebAssembly.RuntimeError && pf.add(ZZ), QZ
      }
    }

    function rf(ZZ) {
      let fZ = Gf.get(ZZ);
      if (!fZ) {
        let QZ, aZ;
        fZ = {
          bY: (fZ, QZ) => yf(ZZ, (() => function(ZZ, fZ, QZ) {
            const aZ = ZZ.bY(fZ.map((ZZ => ZZ.path)), fZ.map((ZZ => ZZ.source)), ...af(QZ), QZ.aliases.map((ZZ => ZZ.name)), QZ.aliases.map((ZZ => ZZ.texture)), QZ.aliases.map((ZZ => ZZ.kind)));
            let sZ = !1;
            try {
              const ZZ = aZ.validationModuleCodes,
                fZ = Array.from(aZ.validationModuleKeys, ((fZ, QZ) => ({
                  key: (0, BZ.g)(fZ),
                  code: ZZ[QZ]
                }))),
                QZ = {
                  errors: ff(aZ.qfZ),
                  offInStrict: ff(aZ.zfZ),
                  warnings: ff(aZ.hfZ),
                  variants: (0, BZ.d)(aZ),
                  validationModules: fZ,
                  features: aZ.features
                };
              return fZ.forEach(((ZZ, fZ) => {
                sf.set(ZZ, {
                  pack: aZ,
                  index: fZ
                })
              })), sZ = fZ.length > 0, QZ
            } finally {
              sZ || aZ.free()
            }
          }(ZZ, fZ, QZ))),
          mapValidationMessage: (fZ, QZ) => {
            const aZ = sf.get(fZ);
            if (!aZ) throw new Error("mapValidationMessage takes a validation module this compiler made");
            return Zf(JSON.parse(yf(ZZ, (() => aZ.pack.mapValidationMessage(aZ.index, QZ.lineNum, QZ.linePos, QZ.message, QZ.type)))))
          },
          EY: fZ => yf(ZZ, (() => function(ZZ, fZ) {
            const QZ = new Int32Array(fZ.length),
              aZ = [];
            return fZ.forEach(((ZZ, fZ) => {
              QZ[fZ] = ZZ.variants ? ZZ.variants.length : -1;
              for (const QZ of ZZ.variants ?? []) aZ.push((0, BZ.e)(QZ))
            })), ff(ZZ.EY(fZ.map((ZZ => ZZ.file)), Uint32Array.from(fZ, (ZZ => Qf(ZZ.line, "Diagnostic line"))), fZ.map((ZZ => ZZ.message)), QZ, Uint8Array.from(aZ)))
          }(ZZ, fZ))),
          GV: fZ => yf(ZZ, (() => ZZ.GV(...af(fZ)))),
          get SHADER_PACK_HEADER_VERSION() {
            return QZ ??= yf(ZZ, (() => ZZ.vfZ())), QZ
          },
          get DEFAULT_SHADER_PACK_FILES() {
            return aZ ??= yf(ZZ, (() => {
              const fZ = ZZ.IfZ();
              return ZZ.gfZ().map(((ZZ, QZ) => ({
                path: ZZ,
                source: fZ[QZ]
              })))
            })), aZ
          },
          ufZ: fZ => yf(ZZ, (() => ZZ.ufZ(fZ))),
          resolveHeader: fZ => yf(ZZ, (() => ZZ.KfZ((0, BZ.e)(fZ)))),
          CfZ: () => yf(ZZ, (() => ZZ.CfZ()))
        }, Gf.set(ZZ, fZ)
      }
      return fZ
    }
    var Nf = QZ(6658),
      gf = QZ(1003),
      If = QZ(10859);
    const Cf = "bloxdShaderPackWasmFailureReported";
    let Kf = null;

    function vf() {
      return Kf ??= async function() {
        if ("undefined" === typeof WebAssembly) return uf("unsupported", "This browser has no WebAssembly"), null;
        const ZZ = (0, If.e)().then((() => !0), (ZZ => (console.error("Could not load the shader pack textures, so shader packs can't run", ZZ), !1)));
        try {
          await (0, gf.m)();
          const fZ = await async function() {
            let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jZ;
            return rf(await ZZ())
          }();
          return await ZZ ? fZ : null
        } catch (fZ) {
          const ZZ = fZ instanceof Error ? fZ.message : String(fZ);
          return uf(Nf.d[fZ instanceof lZ ? fZ.stage : "instantiate"], ZZ), null
        }
      }(), Kf
    }

    function uf(ZZ, fZ) {
      (0, Nf.k)(Cf, `Shader pack wasm ${ZZ}, so shader packs can't run: ${fZ}`, fZ, `shader_pack_${ZZ}`)
    }
  },
  10853: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/bloxd_wasm_shader_pack_bg.97a2626a597458b2ece6.wasm"
  },
  10848: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => pZ
    });
    var aZ = QZ(3420);
    const sZ = {
      bloxd_wasm: () => "caa608396c8713548fbee8c29eca1e89d158f93c91387b98316a0e3bd5e622f7",
      bloxd_wasm_client: () => "227b6033f90ad701e7716d760b9899e39e169ea43d59169be86b702d5f6f6fa1",
      bloxd_wasm_workers: () => "13d1b5bd74498a4f4658b13f1b15cd24229c4c121a65725b967801f2c222a35f",
      bloxd_wasm_models: () => "f7bdd875d7da1ffc88bffad5ab9bf1739a92fa2f4c41b4eccce212df5421fa3f",
      bloxd_wasm_webgpu: () => "4b5bef39f1af9abd9e4474b48e532ae9079dd9eb1229f2d00c7c9f5a8af35e93",
      bloxd_wasm_webgl: () => "7cf8853d09e725cf5cdca0347af4ea7f9acd42044f665d3ed7ba89e2d266279d",
      bloxd_wasm_webgl1: () => "f4adeeb98fa60142263662f49db9e949d5ecf80c7391d0668c03d87c773bf35a",
      bloxd_wasm_replay: () => "de6678c325b6ad1335c5fd78d00fa910ddca668b800c09525a00cb58c1ed141a",
      bloxd_wasm_recorder: () => "fe24e1d9a8376a4aceb2be117f2a693e4097d1c8244ec248d1a59bc71014051a",
      bloxd_wasm_anim: () => "6496e2359def597aa67f0598f7cff6c46d4d24974702936dac36bfab25870b34",
      bloxd_wasm_textures: () => "be9c33776a389a8ba8ce19aa39e46af820ace291db1215d79d6fee9a8669fd61",
      bloxd_wasm_shader_pack: () => "1e290de9bd3b6b98b58140f12feb69bcbbe4db3d3b3ab968e9f56555e5c54009"
    };
    var GZ = QZ(8099);

    function pZ(ZZ, fZ) {
      const QZ = Object.prototype.hasOwnProperty.call(sZ, ZZ) ? sZ[ZZ]() : void 0;
      if (void 0 !== QZ) return {
        sha256: QZ,
        onMismatch: () => {
          (0, GZ.p)(ZZ, fZ)
        },
        onReloaded: () => {
          (0, GZ.p)(ZZ, "reload")
        }
      };
      throw new aZ.h(`${ZZ} has no release digest, so this build refuses it`)
    }
  },
  10866: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => LZ,
      d: () => eZ,
      e: () => AZ,
      g: () => bZ
    });
    var aZ = QZ(6282);
    const sZ = 8,
      GZ = 3,
      pZ = 1,
      yZ = 2,
      rZ = 4,
      NZ = 8,
      gZ = 16,
      IZ = 32,
      CZ = 64,
      KZ = 128,
      vZ = 256,
      uZ = 512,
      qZ = 1024,
      zZ = 2048,
      hZ = 16384,
      oZ = 32768,
      nZ = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", aZ.k, aZ.h];

    function JZ(ZZ) {
      if (!ZZ) return 0;
      const fZ = nZ.indexOf(ZZ);
      if (fZ <= 0) throw new Error(`"${ZZ}" is not a shader pack hook function`);
      return fZ
    }

    function cZ(ZZ) {
      if (0 === ZZ) return null;
      const fZ = nZ[ZZ];
      if (void 0 === fZ) throw new Error(`${ZZ} is not a shader pack hook function id`);
      return fZ
    }

    function bZ(ZZ) {
      const fZ = aZ.c.length;
      return {
        strict: ZZ >= fZ,
        program: aZ.c[ZZ % fZ]
      }
    }

    function AZ(ZZ) {
      return Number(ZZ.strict) * aZ.c.length + aZ.c.indexOf(ZZ.program)
    }

    function WZ(ZZ) {
      return "" === ZZ ? [] : ZZ.split(" ")
    }

    function SZ(ZZ) {
      if (null === ZZ) return 0;
      if (ZZ === aZ.k) return vZ;
      if (ZZ === aZ.h) return uZ;
      throw new Error(`"${ZZ}" is not what bloxdSky calls`)
    }

    function LZ(ZZ) {
      const fZ = {
        variantFlags: new Uint16Array(sZ),
        hooks: new Uint8Array(sZ * GZ),
        moduleCodes: Array(sZ).fill(""),
        reads: Array(2 * sZ).fill("")
      };
      for (const QZ of ZZ) {
        const ZZ = AZ(QZ.key),
          aZ = (ZZ, fZ) => null === QZ.hooks.surface || QZ.reads.fragment.includes(ZZ) ? 0 : fZ;
        fZ.variantFlags[ZZ] = (QZ.sceneDepth ? pZ : 0) | (QZ.movesVertices ? yZ : 0) | (QZ.sunShadow ? rZ : 0) | (QZ.airShadow ? NZ : 0) | (QZ.discards ? gZ : 0) | aZ("localPosition", IZ) | aZ("enchantSpeed", CZ) | aZ("enchantTier", KZ) | SZ(QZ.sky) | (QZ.noise ? qZ : 0) | (QZ.stars ? zZ : 0) | (QZ.texel ? hZ : 0) | (QZ.skyCells ? oZ : 0), fZ.hooks[ZZ * GZ] = JZ(QZ.hooks.vertex), fZ.hooks[ZZ * GZ + 1] = JZ(QZ.hooks.surface), fZ.hooks[ZZ * GZ + 2] = JZ(QZ.hooks.light), fZ.moduleCodes[ZZ] = QZ.moduleCode, fZ.reads[2 * ZZ] = QZ.reads.vertex.join(" "), fZ.reads[2 * ZZ + 1] = QZ.reads.fragment.join(" ")
      }
      if (ZZ.some((ZZ => void 0 !== ZZ.retryModuleCode))) {
        const QZ = Array(sZ).fill("");
        for (const fZ of ZZ) QZ[AZ(fZ.key)] = fZ.retryModuleCode ?? "";
        fZ.moduleCodes.push(...QZ)
      }
      return fZ
    }

    function eZ(ZZ) {
      const {
        hooks: fZ,
        moduleCodes: QZ,
        reads: IZ
      } = ZZ;
      return Array.from(ZZ.variantFlags, ((ZZ, CZ) => {
        const KZ = CZ * GZ,
          nZ = QZ[sZ + CZ];
        return {
          key: bZ(CZ),
          hooks: {
            vertex: cZ(fZ[KZ]),
            surface: cZ(fZ[KZ + 1]),
            light: cZ(fZ[KZ + 2])
          },
          moduleCode: QZ[CZ],
          sceneDepth: 0 !== (ZZ & pZ),
          sunShadow: 0 !== (ZZ & rZ),
          airShadow: 0 !== (ZZ & NZ),
          movesVertices: 0 !== (ZZ & yZ),
          discards: 0 !== (ZZ & gZ),
          sky: 0 !== (ZZ & vZ) ? aZ.k : 0 !== (ZZ & uZ) ? aZ.h : null,
          noise: 0 !== (ZZ & qZ),
          stars: 0 !== (ZZ & zZ),
          texel: 0 !== (ZZ & hZ),
          skyCells: 0 !== (ZZ & oZ),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(QZ[CZ]),
          reads: {
            vertex: WZ(IZ[2 * CZ]),
            fragment: WZ(IZ[2 * CZ + 1])
          },
          ...nZ ? {
            retryModuleCode: nZ
          } : {}
        }
      }))
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);