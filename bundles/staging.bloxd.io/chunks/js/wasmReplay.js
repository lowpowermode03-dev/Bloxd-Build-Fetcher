export const id = 93;
export const ids = [93];
export const modules = {
  66632: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/bloxd_wasm_replay_bg.b4514c7185e8cbd33eda.wasm"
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
  66629: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      BloxdReplayWasmError: () => QU,
      loadReplayModule: () => mU,
      markReplayTrapped: () => Up,
      replayMemoryBytes: () => OU,
      unloadReplayModule: () => wU
    });
    var EU = {};
    aU.r(EU), aU.d(EU, {
      eUU: () => cU,
      yA: () => iU,
      Za: () => XU,
      default: () => SU,
      initSync: () => GU,
      HE: () => dU,
      p_: () => HU,
      QUU: () => sU
    });
    class cU {
      __destroy_into_raw() {
        this.__wbg_generation !== DU && AU("eUU");
        const UU = this.__wbg_ptr;
        return this.__wbg_ptr = 0, nU.unregister(this), UU
      }
      free() {
        if (this.__wbg_generation !== DU) return void(this.__wbg_ptr = 0);
        const UU = this.__destroy_into_raw();
        uU.IcEZ(UU, 0)
      }
      yUU(UU, pU, aU, EU, cU, XU) {
        this.__wbg_generation !== DU && AU("eUU"), uU.vxlW(this.__wbg_ptr, UU, pU, aU, EU, cU, XU)
      }
      close() {
        this.__wbg_generation !== DU && AU("eUU"), uU.D9o9(this.__wbg_ptr)
      }
      crop(UU, pU) {
        this.__wbg_generation !== DU && AU("eUU"), uU.umOM(this.__wbg_ptr, UU, pU)
      }
      gUU(UU, pU) {
        this.__wbg_generation !== DU && AU("eUU"), uU.zNNy(this.__wbg_ptr, UU, pU)
      }
      wUU() {
        this.__wbg_generation !== DU && AU("eUU");
        return uU.Y7sG(this.__wbg_ptr) >>> 0
      }
      mUU() {
        this.__wbg_generation !== DU && AU("eUU");
        return uU.AyNU(this.__wbg_ptr) >>> 0
      }
      OUU() {
        this.__wbg_generation !== DU && AU("eUU");
        return uU.Ex4q(this.__wbg_ptr) >>> 0
      }
      UpU() {
        this.__wbg_generation !== DU && AU("eUU");
        return uU.sF1T(this.__wbg_ptr) >>> 0
      }
      oUU(UU, pU) {
        this.__wbg_generation !== DU && AU("eUU"), uU.eXyx(this.__wbg_ptr, UU, pU)
      }
      constructor() {
        const UU = uU.O4El();
        return this.__wbg_ptr = UU, this.__wbg_generation = DU, nU.register(this, this.__wbg_ptr, this), this
      }
      open() {
        this.__wbg_generation !== DU && AU("eUU"), uU.BW8I(this.__wbg_ptr)
      }
      SUU() {
        this.__wbg_generation !== DU && AU("eUU");
        return uU.xkH6(this.__wbg_ptr) >>> 0
      }
      pause() {
        this.__wbg_generation !== DU && AU("eUU"), uU.Zx8Q(this.__wbg_ptr)
      }
      play() {
        this.__wbg_generation !== DU && AU("eUU"), uU.aRF3(this.__wbg_ptr)
      }
      save() {
        this.__wbg_generation !== DU && AU("eUU");
        return uU.nIVS(this.__wbg_ptr) >>> 0
      }
      ppU() {
        this.__wbg_generation !== DU && AU("eUU"), uU.Czpj(this.__wbg_ptr)
      }
      seek(UU, pU) {
        this.__wbg_generation !== DU && AU("eUU"), uU.YZHj(this.__wbg_ptr, UU, pU)
      }
      EpU(UU) {
        this.__wbg_generation !== DU && AU("eUU"), uU.ccoY(this.__wbg_ptr, UU)
      }
      tUU(UU) {
        this.__wbg_generation !== DU && AU("eUU");
        const pU = lU(UU, uU.gc90, uU.UZ9o),
          aU = YU;
        uU.tPGX(this.__wbg_ptr, pU, aU)
      }
      kUU(UU, pU) {
        this.__wbg_generation !== DU && AU("eUU");
        const aU = qU(pU, uU.gc90),
          EU = YU;
        uU.QNK5(this.__wbg_ptr, UU, aU, EU)
      }
      JUU(UU, pU) {
        this.__wbg_generation !== DU && AU("eUU"), uU.kOO2(this.__wbg_ptr, UU, pU)
      }
      apU(UU) {
        this.__wbg_generation !== DU && AU("eUU"), uU.etO2(this.__wbg_ptr, UU)
      }
      stage(UU) {
        this.__wbg_generation !== DU && AU("eUU");
        return uU.cwwf(this.__wbg_ptr, UU) >>> 0
      }
      step(UU, pU) {
        this.__wbg_generation !== DU && AU("eUU");
        return uU.t81q(this.__wbg_ptr, UU, pU) >>> 0
      }
    }

    function XU(UU, pU) {
      const aU = lU(UU, uU.gc90, uU.UZ9o),
        EU = YU,
        cU = uU.bdjG(aU, EU, pU);
      if (cU[1]) throw RU(cU[0])
    }

    function dU() {
      uU.NUay()
    }

    function HU() {
      return uU.VZnk() >>> 0
    }

    function sU() {
      return RU(uU.h9b2())
    }

    function hU() {
      return {
        __proto__: null,
        QS9g: {
          __proto__: null,
          mpOr: function(UU, pU) {
            return MU(Error(bU(UU, pU)))
          },
          rILm: function() {
            return MU(uU.memory)
          },
          SY0G: function(UU, pU) {
            throw new Error(bU(UU, pU))
          },
          q1iD: function(UU, pU) {
            console.error(bU(UU, pU))
          },
          Ul82: function() {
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
        pU === DU && void 0 !== uU && UU(aU)
      }))
    }

    function AU(UU) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_replay's ${UU} was used after its instance was recycled (__wbg_reset)`)
    }
    let nU = vU((UU => uU.IcEZ(UU, 1)));

    function MU(UU) {
      WU === fU.length && fU.push(fU.length + 1);
      const pU = WU;
      return WU = fU[pU], fU[pU] = UU, pU
    }

    function KU(UU) {
      UU < 1028 || (fU[UU] = WU, WU = UU)
    }
    let VU = null;

    function bU(UU, pU) {
      return ZU(UU >>> 0, pU)
    }
    let CU = null;

    function rU() {
      return null !== CU && 0 !== CU.byteLength || (CU = new Uint8Array(uU.memory.buffer)), CU
    }

    function TU(UU) {
      return fU[UU]
    }
    let fU = new Array(1024).fill(void 0);
    fU.push(void 0, null, !0, !1);
    let WU = fU.length;

    function qU(UU, pU) {
      const aU = pU(8 * UU.length, 8) >>> 0;
      return (null !== VU && 0 !== VU.byteLength || (VU = new Float64Array(uU.memory.buffer)), VU).set(UU, aU / 8), YU = UU.length, aU
    }

    function lU(UU, pU, aU) {
      if (void 0 === aU) {
        const aU = xU.encode(UU),
          EU = pU(aU.length, 1) >>> 0;
        return rU().subarray(EU, EU + aU.length).set(aU), YU = aU.length, EU
      }
      let EU = UU.length,
        cU = pU(EU, 1) >>> 0;
      const XU = rU();
      let dU = 0;
      for (; dU < EU; dU++) {
        const pU = UU.charCodeAt(dU);
        if (pU > 127) break;
        XU[cU + dU] = pU
      }
      if (dU !== EU) {
        0 !== dU && (UU = UU.slice(dU)), cU = aU(cU, EU, EU = dU + 3 * UU.length, 1) >>> 0;
        const pU = rU().subarray(cU + dU, cU + EU);
        dU += xU.encodeInto(UU, pU).written, cU = aU(cU, EU, dU, 1) >>> 0
      }
      return YU = dU, cU
    }

    function RU(UU) {
      const pU = TU(UU);
      return KU(UU), pU
    }
    let FU = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    FU.decode();
    const PU = 2146435072;
    let IU = 0;

    function ZU(UU, pU) {
      return IU += pU, IU >= PU && (FU = new TextDecoder("utf-8", {
        ignoreBOM: !0,
        fatal: !0
      }), FU.decode(), IU = pU), FU.decode(rU().subarray(UU, UU + pU))
    }
    const xU = new TextEncoder;
    "encodeInto" in xU || (xU.encodeInto = function(UU, pU) {
      const aU = xU.encode(UU);
      return pU.set(aU), {
        read: UU.length,
        written: aU.length
      }
    });
    let zU, BU, uU, YU = 0;

    function NU(UU, pU) {
      return BU = UU, uU = UU.exports, zU = pU, VU = null, CU = null, uU.ycnz(), uU
    }
    async function LU(UU, pU) {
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

    function GU(UU) {
      if (void 0 !== uU) return uU;
      void 0 !== UU && (Object.getPrototypeOf(UU) === Object.prototype ? ({
        module: UU
      } = UU) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const pU = hU();
      UU instanceof WebAssembly.Module || (UU = new WebAssembly.Module(UU));
      return NU(new WebAssembly.Instance(UU, pU), UU)
    }
    async function SU(UU) {
      if (void 0 !== uU) return uU;
      void 0 !== UU && (Object.getPrototypeOf(UU) === Object.prototype ? ({
        module_or_path: UU
      } = UU) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const pU = hU();
      ("string" === typeof UU || "function" === typeof Request && UU instanceof Request || "function" === typeof URL && UU instanceof URL) && (UU = fetch(UU));
      const {
        instance: aU,
        module: EU
      } = await LU(await UU, pU);
      return NU(aU, EU)
    }

    function iU() {
      uU = void 0, BU = void 0, VU = null, CU = null, fU = new Array(1024).fill(void 0), fU.push(void 0, null, !0, !1), WU = fU.length, DU++, nU = vU((UU => uU.IcEZ(UU, 1)))
    }
    var jU = aU(4233),
      eU = aU(11225);
    class QU extends Error {
      stage;
      constructor(UU, pU) {
        super((0, jU.D)(UU, pU), {
          cause: pU
        }), this.name = "BloxdReplayWasmError", this.stage = UU
      }
    }
    let tU = null,
      JU = null,
      yU = Promise.resolve(),
      kU = 0,
      oU = null,
      gU = null;

    function mU() {
      if (gU) return Promise.reject(gU);
      if (JU) return JU;
      const UU = kU,
        pU = yU,
        cU = (async () => {
          let cU;
          await pU, tU ??= (0, jU.H)(new aU.U(aU(66632)), (0, eU.c)("bloxd_wasm_replay", "optional"));
          try {
            cU = await tU
          } catch (XU) {
            throw tU = null, new QU((0, jU.M)(XU), XU)
          }
          if (UU !== kU) throw new QU("instantiate", new Error("unloaded while loading"));
          try {
            await SU({
              module_or_path: cU
            })
          } catch (XU) {
            throw iU(), new QU("instantiate", XU)
          }
          if (UU !== kU) throw iU(), new QU("instantiate", new Error("unloaded while loading"));
          return oU = sU(), EU
        })();
      return JU = cU, yU = cU.catch((() => {})), cU.catch((() => {
        JU === cU && (JU = null)
      })), cU
    }

    function wU() {
      gU || pp()
    }

    function OU() {
      return oU?.buffer.byteLength ?? 0
    }

    function Up(UU) {
      return gU || (gU = new QU("call", UU), pp()), gU
    }

    function pp() {
      kU++, iU(), JU = null, oU = null
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);