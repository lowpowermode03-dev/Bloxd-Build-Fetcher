export const id = 92;
export const ids = [92];
export const modules = {
  66621: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/bloxd_wasm_recorder_bg.ba4da2d70fc0d08af367.wasm"
  },
  66617: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      BloxdRecorderWasmError: () => eU,
      RECORDER_MODULE_ID: () => jU,
      loadRecorderModule: () => JU,
      markRecorderTrapped: () => kU,
      prefetchRecorderModule: () => yU,
      recorderMemoryBytes: () => gU,
      unloadRecorderModule: () => oU
    });
    var EU = {};
    aU.r(EU), aU.d(EU, {
      GUU: () => cU,
      yA: () => GU,
      Za: () => XU,
      default: () => LU,
      initSync: () => NU,
      HE: () => dU,
      p_: () => HU,
      NUU: () => sU
    });
    class cU {
      __destroy_into_raw() {
        this.__wbg_generation !== DU && AU("GUU");
        const UU = this.__wbg_ptr;
        return this.__wbg_ptr = 0, nU.unregister(this), UU
      }
      free() {
        if (this.__wbg_generation !== DU) return void(this.__wbg_ptr = 0);
        const UU = this.__destroy_into_raw();
        zU.wQb7(UU, 0)
      }
      busy() {
        this.__wbg_generation !== DU && AU("GUU");
        return 0 !== zU.WFih(this.__wbg_ptr)
      }
      command(UU, pU) {
        this.__wbg_generation !== DU && AU("GUU");
        return 0 !== zU.hKNV(this.__wbg_ptr, UU, pU)
      }
      LUU(UU) {
        this.__wbg_generation !== DU && AU("GUU");
        return zU.Ht5V(this.__wbg_ptr, UU) >>> 0
      }
      YUU() {
        this.__wbg_generation !== DU && AU("GUU"), zU.Dn3x(this.__wbg_ptr)
      }
      uUU() {
        this.__wbg_generation !== DU && AU("GUU");
        return zU.E8HY(this.__wbg_ptr) >>> 0
      }
      BUU() {
        this.__wbg_generation !== DU && AU("GUU");
        return zU.jBtv(this.__wbg_ptr)
      }
      iUU() {
        this.__wbg_generation !== DU && AU("GUU");
        return zU.XGLI(this.__wbg_ptr) >>> 0
      }
      jUU() {
        this.__wbg_generation !== DU && AU("GUU");
        return zU.EZUU(this.__wbg_ptr) >>> 0
      }
      feed(UU) {
        this.__wbg_generation !== DU && AU("GUU");
        return zU.Tik2(this.__wbg_ptr, UU) >>> 0
      }
      constructor() {
        const UU = zU.Qyz4();
        return this.__wbg_ptr = UU, this.__wbg_generation = DU, nU.register(this, this.__wbg_ptr, this), this
      }
      SUU() {
        this.__wbg_generation !== DU && AU("GUU");
        return zU.IGKv(this.__wbg_ptr) >>> 0
      }
      WpU() {
        this.__wbg_generation !== DU && AU("GUU");
        return zU.aQu8(this.__wbg_ptr) >>> 0
      }
      zUU(UU, pU, aU) {
        this.__wbg_generation !== DU && AU("GUU");
        return 0 !== zU.bqDC(this.__wbg_ptr, UU, pU, aU)
      }
      stage(UU) {
        this.__wbg_generation !== DU && AU("GUU");
        return zU.oPx2(this.__wbg_ptr, UU) >>> 0
      }
      step() {
        this.__wbg_generation !== DU && AU("GUU");
        return zU.ENtw(this.__wbg_ptr) >>> 0
      }
    }

    function XU(UU, pU) {
      const aU = WU(UU, zU.dr1J, zU.z6ZR),
        EU = BU,
        cU = zU.Qq14(aU, EU, pU);
      if (cU[1]) throw qU(cU[0])
    }

    function dU() {
      zU.BGAD()
    }

    function HU() {
      return zU.yPFv() >>> 0
    }

    function sU() {
      return qU(zU.MnyT())
    }

    function hU() {
      return {
        __proto__: null,
        xgnO: {
          __proto__: null,
          e95M: function(UU, pU) {
            return MU(Error(VU(UU, pU)))
          },
          oUMA: function() {
            return MU(zU.memory)
          },
          V6JQ: function(UU, pU) {
            throw new Error(VU(UU, pU))
          },
          cFQW: function(UU, pU) {
            console.error(VU(UU, pU))
          },
          lrB9: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (cU.prototype[Symbol.dispose] = cU.prototype.free);
    let DU = 0;

    function vU(UU) {
      if ("undefined" === typeof FinalizationRegistry) return {
        register: () => {},
        unregister: () => {}
      };
      const pU = DU;
      return new FinalizationRegistry((aU => {
        pU === DU && void 0 !== zU && UU(aU)
      }))
    }

    function AU(UU) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_recorder's ${UU} was used after its instance was recycled (__wbg_reset)`)
    }
    let nU = vU((UU => zU.wQb7(UU, 1)));

    function MU(UU) {
      fU === TU.length && TU.push(TU.length + 1);
      const pU = fU;
      return fU = TU[pU], TU[pU] = UU, pU
    }

    function KU(UU) {
      UU < 1028 || (TU[UU] = fU, fU = UU)
    }

    function VU(UU, pU) {
      return PU(UU >>> 0, pU)
    }
    let bU = null;

    function CU() {
      return null !== bU && 0 !== bU.byteLength || (bU = new Uint8Array(zU.memory.buffer)), bU
    }

    function rU(UU) {
      return TU[UU]
    }
    let TU = new Array(1024).fill(void 0);
    TU.push(void 0, null, !0, !1);
    let fU = TU.length;

    function WU(UU, pU, aU) {
      if (void 0 === aU) {
        const aU = IU.encode(UU),
          EU = pU(aU.length, 1) >>> 0;
        return CU().subarray(EU, EU + aU.length).set(aU), BU = aU.length, EU
      }
      let EU = UU.length,
        cU = pU(EU, 1) >>> 0;
      const XU = CU();
      let dU = 0;
      for (; dU < EU; dU++) {
        const pU = UU.charCodeAt(dU);
        if (pU > 127) break;
        XU[cU + dU] = pU
      }
      if (dU !== EU) {
        0 !== dU && (UU = UU.slice(dU)), cU = aU(cU, EU, EU = dU + 3 * UU.length, 1) >>> 0;
        const pU = CU().subarray(cU + dU, cU + EU);
        dU += IU.encodeInto(UU, pU).written, cU = aU(cU, EU, dU, 1) >>> 0
      }
      return BU = dU, cU
    }

    function qU(UU) {
      const pU = rU(UU);
      return KU(UU), pU
    }
    let lU = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    lU.decode();
    const RU = 2146435072;
    let FU = 0;

    function PU(UU, pU) {
      return FU += pU, FU >= RU && (lU = new TextDecoder("utf-8", {
        ignoreBOM: !0,
        fatal: !0
      }), lU.decode(), FU = pU), lU.decode(CU().subarray(UU, UU + pU))
    }
    const IU = new TextEncoder;
    "encodeInto" in IU || (IU.encodeInto = function(UU, pU) {
      const aU = IU.encode(UU);
      return pU.set(aU), {
        read: UU.length,
        written: aU.length
      }
    });
    let ZU, xU, zU, BU = 0;

    function uU(UU, pU) {
      return xU = UU, zU = UU.exports, ZU = pU, bU = null, zU.zsKO(), zU
    }
    async function YU(UU, pU) {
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

    function NU(UU) {
      if (void 0 !== zU) return zU;
      void 0 !== UU && (Object.getPrototypeOf(UU) === Object.prototype ? ({
        module: UU
      } = UU) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const pU = hU();
      UU instanceof WebAssembly.Module || (UU = new WebAssembly.Module(UU));
      return uU(new WebAssembly.Instance(UU, pU), UU)
    }
    async function LU(UU) {
      if (void 0 !== zU) return zU;
      void 0 !== UU && (Object.getPrototypeOf(UU) === Object.prototype ? ({
        module_or_path: UU
      } = UU) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const pU = hU();
      ("string" === typeof UU || "function" === typeof Request && UU instanceof Request || "function" === typeof URL && UU instanceof URL) && (UU = fetch(UU));
      const {
        instance: aU,
        module: EU
      } = await YU(await UU, pU);
      return uU(aU, EU)
    }

    function GU() {
      zU = void 0, xU = void 0, bU = null, TU = new Array(1024).fill(void 0), TU.push(void 0, null, !0, !1), fU = TU.length, DU++, nU = vU((UU => zU.wQb7(UU, 1)))
    }
    var SU = aU(4233),
      iU = aU(11225);
    const jU = 2;
    class eU extends Error {
      stage;
      constructor(UU, pU) {
        super((0, SU.D)(UU, pU), {
          cause: pU
        }), this.name = "BloxdRecorderWasmError", this.stage = UU
      }
    }
    let QU = null;
    const tU = function(UU) {
      let pU = null,
        aU = null,
        EU = null,
        cU = null;
      const XU = async () => {
        let aU = null;
        try {
          return aU = pU ??= (0, SU.H)(UU.url(), (0, iU.c)(UU.name, "optional")), await aU
        } catch (EU) {
          throw pU === aU && (pU = null), UU.error((0, SU.M)(EU), EU)
        }
      };
      return {
        load: () => {
          if (cU) return Promise.reject(cU);
          if (aU) return aU;
          const pU = (async () => {
            const pU = await XU();
            try {
              await UU.init(pU)
            } catch (aU) {
              throw UU.error("instantiate", aU)
            }
            return UU.bindings
          })();
          aU = pU, EU = pU;
          const dU = () => {
            EU === pU && (EU = null)
          };
          return pU.then(dU, (() => {
            dU(), aU === pU && (aU = null)
          })), pU
        },
        prefetch: async () => {
          cU || aU || await XU()
        },
        markTrapped: pU => (cU ??= UU.error("call", pU), cU),
        unload: () => {
          cU || !UU.reset || EU || (UU.reset(), aU = null)
        }
      }
    }({
      name: "bloxd_wasm_recorder",
      url: () => new aU.U(aU(66621)),
      init: async UU => {
        await LU({
          module_or_path: UU
        }), QU = sU()
      },
      bindings: EU,
      error: (UU, pU) => new eU(UU, pU),
      reset: () => {
        GU(), QU = null
      }
    });

    function JU() {
      return tU.load()
    }

    function yU() {
      return tU.prefetch()
    }

    function kU(UU) {
      return tU.markTrapped(UU)
    }

    function oU() {
      tU.unload()
    }

    function gU() {
      return QU?.buffer.byteLength ?? 0
    }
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
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);