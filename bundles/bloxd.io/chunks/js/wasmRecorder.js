export const id = 91;
export const ids = [91];
export const modules = {
  66010: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ.p + "static/media/bloxd_wasm_recorder_bg.37a16ec821ecb91d6b15.wasm"
  },
  66003: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      BloxdRecorderWasmError: () => PZ,
      RECORDER_MODULE_ID: () => HZ,
      loadRecorderModule: () => VZ,
      markRecorderTrapped: () => YZ,
      prefetchRecorderModule: () => DZ,
      recorderMemoryBytes: () => FZ,
      unloadRecorderModule: () => OZ
    });
    var aZ = {};
    QZ.r(aZ), QZ.d(aZ, {
      FZZ: () => sZ,
      YK: () => EZ,
      xf: () => GZ,
      default: () => dZ,
      initSync: () => XZ,
      XQ: () => pZ,
      O4: () => yZ,
      YZZ: () => rZ
    });
    class sZ {
      __destroy_into_raw() {
        this.__wbg_generation !== gZ && CZ("FZZ");
        const ZZ = this.__wbg_ptr;
        return this.__wbg_ptr = 0, KZ.unregister(this), ZZ
      }
      free() {
        if (this.__wbg_generation !== gZ) return void(this.__wbg_ptr = 0);
        const ZZ = this.__destroy_into_raw();
        LZ.XlqY(ZZ, 0)
      }
      busy() {
        this.__wbg_generation !== gZ && CZ("FZZ");
        return 0 !== LZ.VQQ8(this.__wbg_ptr)
      }
      command(ZZ, fZ) {
        this.__wbg_generation !== gZ && CZ("FZZ");
        return 0 !== LZ.GRAP(this.__wbg_ptr, ZZ, fZ)
      }
      OZZ(ZZ) {
        this.__wbg_generation !== gZ && CZ("FZZ");
        return LZ.XFUL(this.__wbg_ptr, ZZ) >>> 0
      }
      DZZ() {
        this.__wbg_generation !== gZ && CZ("FZZ"), LZ.yTsg(this.__wbg_ptr)
      }
      VZZ() {
        this.__wbg_generation !== gZ && CZ("FZZ");
        return LZ.RIyL(this.__wbg_ptr) >>> 0
      }
      kZZ() {
        this.__wbg_generation !== gZ && CZ("FZZ");
        return LZ.vV1u(this.__wbg_ptr)
      }
      RZZ() {
        this.__wbg_generation !== gZ && CZ("FZZ");
        return LZ.ct6g(this.__wbg_ptr) >>> 0
      }
      mZZ() {
        this.__wbg_generation !== gZ && CZ("FZZ");
        return LZ.zFWa(this.__wbg_ptr) >>> 0
      }
      feed(ZZ) {
        this.__wbg_generation !== gZ && CZ("FZZ");
        return LZ.DhLG(this.__wbg_ptr, ZZ) >>> 0
      }
      constructor() {
        const ZZ = LZ.L7At();
        return this.__wbg_ptr = ZZ, this.__wbg_generation = gZ, KZ.register(this, this.__wbg_ptr, this), this
      }
      TZZ() {
        this.__wbg_generation !== gZ && CZ("FZZ");
        return LZ.vYjR(this.__wbg_ptr) >>> 0
      }
      MfZ() {
        this.__wbg_generation !== gZ && CZ("FZZ");
        return LZ.GCqD(this.__wbg_ptr) >>> 0
      }
      UZZ(ZZ, fZ, QZ) {
        this.__wbg_generation !== gZ && CZ("FZZ");
        return 0 !== LZ.WjYJ(this.__wbg_ptr, ZZ, fZ, QZ)
      }
      stage(ZZ) {
        this.__wbg_generation !== gZ && CZ("FZZ");
        return LZ.ZO1p(this.__wbg_ptr, ZZ) >>> 0
      }
      step() {
        this.__wbg_generation !== gZ && CZ("FZZ");
        return LZ.IU8e(this.__wbg_ptr) >>> 0
      }
    }

    function GZ(ZZ, fZ) {
      const QZ = function(ZZ, fZ, QZ) {
          if (void 0 === QZ) {
            const QZ = AZ.encode(ZZ),
              aZ = fZ(QZ.length, 1) >>> 0;
            return zZ().subarray(aZ, aZ + QZ.length).set(QZ), eZ = QZ.length, aZ
          }
          let aZ = ZZ.length,
            sZ = fZ(aZ, 1) >>> 0;
          const GZ = zZ();
          let pZ = 0;
          for (; pZ < aZ; pZ++) {
            const fZ = ZZ.charCodeAt(pZ);
            if (fZ > 127) break;
            GZ[sZ + pZ] = fZ
          }
          if (pZ !== aZ) {
            0 !== pZ && (ZZ = ZZ.slice(pZ)), sZ = QZ(sZ, aZ, aZ = pZ + 3 * ZZ.length, 1) >>> 0;
            const fZ = zZ().subarray(sZ + pZ, sZ + aZ);
            pZ += AZ.encodeInto(ZZ, fZ).written, sZ = QZ(sZ, aZ, pZ, 1) >>> 0
          }
          return eZ = pZ, sZ
        }(ZZ, LZ.n3ef, LZ.NegT),
        aZ = eZ,
        sZ = LZ.TJsf(QZ, aZ, fZ);
      if (sZ[1]) throw nZ(sZ[0])
    }

    function pZ() {
      LZ.T5R6()
    }

    function yZ() {
      return LZ.AVBY() >>> 0
    }

    function rZ() {
      return nZ(LZ.p87z())
    }

    function NZ() {
      return {
        __proto__: null,
        FA5c: {
          __proto__: null,
          bOJQ: function(ZZ, fZ) {
            return vZ(Error(uZ(ZZ, fZ)))
          },
          h61J: function() {
            return vZ(LZ.memory)
          },
          UcUf: function(ZZ, fZ) {
            throw new Error(uZ(ZZ, fZ))
          },
          ued6: function(ZZ, fZ) {
            console.error(uZ(ZZ, fZ))
          },
          f9Bm: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (sZ.prototype[Symbol.dispose] = sZ.prototype.free);
    let gZ = 0;

    function IZ(ZZ) {
      if ("undefined" === typeof FinalizationRegistry) return {
        register: () => {},
        unregister: () => {}
      };
      const fZ = gZ;
      return new FinalizationRegistry((QZ => {
        fZ === gZ && void 0 !== LZ && ZZ(QZ)
      }))
    }

    function CZ(ZZ) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_recorder's ${ZZ} was used after its instance was recycled (__wbg_reset)`)
    }
    let KZ = IZ((ZZ => LZ.XlqY(ZZ, 1)));

    function vZ(ZZ) {
      oZ === hZ.length && hZ.push(hZ.length + 1);
      const fZ = oZ;
      return oZ = hZ[fZ], hZ[fZ] = ZZ, fZ
    }

    function uZ(ZZ, fZ) {
      return function(ZZ, fZ) {
        bZ += fZ, bZ >= cZ && (JZ = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), JZ.decode(), bZ = fZ);
        return JZ.decode(zZ().subarray(ZZ, ZZ + fZ))
      }(ZZ >>> 0, fZ)
    }
    let qZ = null;

    function zZ() {
      return null !== qZ && 0 !== qZ.byteLength || (qZ = new Uint8Array(LZ.memory.buffer)), qZ
    }
    let hZ = new Array(1024).fill(void 0);
    hZ.push(void 0, null, !0, !1);
    let oZ = hZ.length;

    function nZ(ZZ) {
      const fZ = function(ZZ) {
        return hZ[ZZ]
      }(ZZ);
      return function(ZZ) {
        ZZ < 1028 || (hZ[ZZ] = oZ, oZ = ZZ)
      }(ZZ), fZ
    }
    let JZ = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    JZ.decode();
    const cZ = 2146435072;
    let bZ = 0;
    const AZ = new TextEncoder;
    "encodeInto" in AZ || (AZ.encodeInto = function(ZZ, fZ) {
      const QZ = AZ.encode(ZZ);
      return fZ.set(QZ), {
        read: ZZ.length,
        written: QZ.length
      }
    });
    let WZ, SZ, LZ, eZ = 0;

    function MZ(ZZ, fZ) {
      return SZ = ZZ, LZ = ZZ.exports, WZ = fZ, qZ = null, LZ.VJCY(), LZ
    }

    function XZ(ZZ) {
      if (void 0 !== LZ) return LZ;
      void 0 !== ZZ && (Object.getPrototypeOf(ZZ) === Object.prototype ? ({
        module: ZZ
      } = ZZ) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const fZ = NZ();
      ZZ instanceof WebAssembly.Module || (ZZ = new WebAssembly.Module(ZZ));
      return MZ(new WebAssembly.Instance(ZZ, fZ), ZZ)
    }
    async function dZ(ZZ) {
      if (void 0 !== LZ) return LZ;
      void 0 !== ZZ && (Object.getPrototypeOf(ZZ) === Object.prototype ? ({
        module_or_path: ZZ
      } = ZZ) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const fZ = NZ();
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
      return MZ(QZ, aZ)
    }

    function EZ() {
      LZ = void 0, SZ = void 0, qZ = null, hZ = new Array(1024).fill(void 0), hZ.push(void 0, null, !0, !1), oZ = hZ.length, gZ++, KZ = IZ((ZZ => LZ.XlqY(ZZ, 1)))
    }
    var tZ = QZ(3420),
      iZ = QZ(10848);
    const HZ = 2;
    class PZ extends Error {
      stage;
      constructor(ZZ, fZ) {
        super((0, tZ.r)(ZZ, fZ), {
          cause: fZ
        }), this.name = "BloxdRecorderWasmError", this.stage = ZZ
      }
    }
    let UZ = null;
    const kZ = function(ZZ) {
      let fZ = null,
        QZ = null,
        aZ = null,
        sZ = null;
      const GZ = async () => {
        let QZ = null;
        try {
          return QZ = fZ ??= (0, tZ.u)(ZZ.url(), (0, iZ.e)(ZZ.name, "optional")), await QZ
        } catch (aZ) {
          throw fZ === QZ && (fZ = null), ZZ.error((0, tZ.w)(aZ), aZ)
        }
      };
      return {
        load: () => {
          if (sZ) return Promise.reject(sZ);
          if (QZ) return QZ;
          const fZ = (async () => {
            const fZ = await GZ();
            try {
              await ZZ.init(fZ)
            } catch (QZ) {
              throw ZZ.error("instantiate", QZ)
            }
            return ZZ.bindings
          })();
          QZ = fZ, aZ = fZ;
          const pZ = () => {
            aZ === fZ && (aZ = null)
          };
          return fZ.then(pZ, (() => {
            pZ(), QZ === fZ && (QZ = null)
          })), fZ
        },
        prefetch: async () => {
          sZ || QZ || await GZ()
        },
        markTrapped: fZ => (sZ ??= ZZ.error("call", fZ), sZ),
        unload: () => {
          sZ || !ZZ.reset || aZ || (ZZ.reset(), QZ = null)
        }
      }
    }({
      name: "bloxd_wasm_recorder",
      url: () => new QZ.U(QZ(66010)),
      init: async ZZ => {
        await dZ({
          module_or_path: ZZ
        }), UZ = rZ()
      },
      bindings: aZ,
      error: (ZZ, fZ) => new PZ(ZZ, fZ),
      reset: () => {
        EZ(), UZ = null
      }
    });

    function VZ() {
      return kZ.load()
    }

    function DZ() {
      return kZ.prefetch()
    }

    function YZ(ZZ) {
      return kZ.markTrapped(ZZ)
    }

    function OZ() {
      kZ.unload()
    }

    function FZ() {
      return UZ?.buffer.byteLength ?? 0
    }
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
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);