export const id = 90;
export const ids = [90];
export const modules = {
  65223: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/bloxd_wasm_recorder_bg.1d3513dc636df154f60b.wasm"
  },
  65221: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      BloxdRecorderWasmError: () => uV,
      RECORDER_MODULE_ID: () => EV,
      loadRecorderModule: () => WV,
      markRecorderTrapped: () => SV,
      prefetchRecorderModule: () => vV,
      recorderMemoryBytes: () => HV,
      unloadRecorderModule: () => PV
    });
    var kV = {};
    FV.r(kV), FV.d(kV, {
      aGV: () => iV,
      UL: () => CV,
      BG: () => lV,
      default: () => DV,
      initSync: () => mV,
      EG: () => fV,
      w6: () => KV,
      cGV: () => yV
    });
    class iV {
      __destroy_into_raw() {
        this.__wbg_generation !== dV && MV("aGV");
        const VV = this.__wbg_ptr;
        return this.__wbg_ptr = 0, LV.unregister(this), VV
      }
      free() {
        if (this.__wbg_generation !== dV) return void(this.__wbg_ptr = 0);
        const VV = this.__destroy_into_raw();
        pV.bFVL(VV, 0)
      }
      busy() {
        this.__wbg_generation !== dV && MV("aGV");
        return 0 !== pV.X6Lp(this.__wbg_ptr)
      }
      command(VV, GV) {
        this.__wbg_generation !== dV && MV("aGV");
        return 0 !== pV.KnFW(this.__wbg_ptr, VV, GV)
      }
      pGV(VV) {
        this.__wbg_generation !== dV && MV("aGV");
        return pV.X33V(this.__wbg_ptr, VV) >>> 0
      }
      TGV() {
        this.__wbg_generation !== dV && MV("aGV"), pV.svHr(this.__wbg_ptr)
      }
      AGV() {
        this.__wbg_generation !== dV && MV("aGV");
        return pV.FKC7(this.__wbg_ptr) >>> 0
      }
      qGV() {
        this.__wbg_generation !== dV && MV("aGV");
        return pV.MxNq(this.__wbg_ptr)
      }
      mGV() {
        this.__wbg_generation !== dV && MV("aGV");
        return pV.sKxX(this.__wbg_ptr) >>> 0
      }
      DGV() {
        this.__wbg_generation !== dV && MV("aGV");
        return pV.wZX0(this.__wbg_ptr) >>> 0
      }
      feed(VV) {
        this.__wbg_generation !== dV && MV("aGV");
        return pV.nNzD(this.__wbg_ptr, VV) >>> 0
      }
      constructor() {
        const VV = pV.VXiN();
        return this.__wbg_ptr = VV, this.__wbg_generation = dV, LV.register(this, this.__wbg_ptr, this), this
      }
      BGV() {
        this.__wbg_generation !== dV && MV("aGV");
        return pV.hGdw(this.__wbg_ptr) >>> 0
      }
      wFV() {
        this.__wbg_generation !== dV && MV("aGV");
        return pV.HjEO(this.__wbg_ptr) >>> 0
      }
      tGV(VV, GV, FV) {
        this.__wbg_generation !== dV && MV("aGV");
        return 0 !== pV.HdW6(this.__wbg_ptr, VV, GV, FV)
      }
      stage(VV) {
        this.__wbg_generation !== dV && MV("aGV");
        return pV.UZwT(this.__wbg_ptr, VV) >>> 0
      }
      step() {
        this.__wbg_generation !== dV && MV("aGV");
        return pV.d5GT(this.__wbg_ptr) >>> 0
      }
    }

    function lV(VV, GV) {
      const FV = function(VV, GV, FV) {
          if (void 0 === FV) {
            const FV = AV.encode(VV),
              kV = GV(FV.length, 1) >>> 0;
            return gV().subarray(kV, kV + FV.length).set(FV), aV = FV.length, kV
          }
          let kV = VV.length,
            iV = GV(kV, 1) >>> 0;
          const lV = gV();
          let fV = 0;
          for (; fV < kV; fV++) {
            const GV = VV.charCodeAt(fV);
            if (GV > 127) break;
            lV[iV + fV] = GV
          }
          if (fV !== kV) {
            0 !== fV && (VV = VV.slice(fV)), iV = FV(iV, kV, kV = fV + 3 * VV.length, 1) >>> 0;
            const GV = gV().subarray(iV + fV, iV + kV);
            fV += AV.encodeInto(VV, GV).written, iV = FV(iV, kV, fV, 1) >>> 0
          }
          return aV = fV, iV
        }(VV, pV.wS6D, pV.aWH5),
        kV = aV,
        iV = pV.Wzkv(FV, kV, GV);
      if (iV[1]) throw oV(iV[0])
    }

    function fV() {
      pV.AcOO()
    }

    function KV() {
      return pV.AFDE() >>> 0
    }

    function yV() {
      return oV(pV.sTDF())
    }

    function IV() {
      return {
        __proto__: null,
        ooY4: {
          __proto__: null,
          ueSO: function(VV, GV) {
            return jV(Error(RV(VV, GV)))
          },
          KiDt: function() {
            return jV(pV.memory)
          },
          VS9x: function(VV, GV) {
            throw new Error(RV(VV, GV))
          },
          R5S3: function(VV, GV) {
            console.error(RV(VV, GV))
          },
          mZMr: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (iV.prototype[Symbol.dispose] = iV.prototype.free);
    let dV = 0;

    function XV(VV) {
      if ("undefined" === typeof FinalizationRegistry) return {
        register: () => {},
        unregister: () => {}
      };
      const GV = dV;
      return new FinalizationRegistry((FV => {
        GV === dV && void 0 !== pV && VV(FV)
      }))
    }

    function MV(VV) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_recorder's ${VV} was used after its instance was recycled (__wbg_reset)`)
    }
    let LV = XV((VV => pV.bFVL(VV, 1)));

    function jV(VV) {
      wV === YV.length && YV.push(YV.length + 1);
      const GV = wV;
      return wV = YV[GV], YV[GV] = VV, GV
    }

    function RV(VV, GV) {
      return function(VV, GV) {
        qV += GV, qV >= tV && (OV = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), OV.decode(), qV = GV);
        return OV.decode(gV().subarray(VV, VV + GV))
      }(VV >>> 0, GV)
    }
    let eV = null;

    function gV() {
      return null !== eV && 0 !== eV.byteLength || (eV = new Uint8Array(pV.memory.buffer)), eV
    }
    let YV = new Array(1024).fill(void 0);
    YV.push(void 0, null, !0, !1);
    let wV = YV.length;

    function oV(VV) {
      const GV = function(VV) {
        return YV[VV]
      }(VV);
      return function(VV) {
        VV < 1028 || (YV[VV] = wV, wV = VV)
      }(VV), GV
    }
    let OV = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    OV.decode();
    const tV = 2146435072;
    let qV = 0;
    const AV = new TextEncoder;
    "encodeInto" in AV || (AV.encodeInto = function(VV, GV) {
      const FV = AV.encode(VV);
      return GV.set(FV), {
        read: VV.length,
        written: FV.length
      }
    });
    let TV, cV, pV, aV = 0;

    function BV(VV, GV) {
      return cV = VV, pV = VV.exports, TV = GV, eV = null, pV.DqMz(), pV
    }

    function mV(VV) {
      if (void 0 !== pV) return pV;
      void 0 !== VV && (Object.getPrototypeOf(VV) === Object.prototype ? ({
        module: VV
      } = VV) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const GV = IV();
      VV instanceof WebAssembly.Module || (VV = new WebAssembly.Module(VV));
      return BV(new WebAssembly.Instance(VV, GV), VV)
    }
    async function DV(VV) {
      if (void 0 !== pV) return pV;
      void 0 !== VV && (Object.getPrototypeOf(VV) === Object.prototype ? ({
        module_or_path: VV
      } = VV) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const GV = IV();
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
      return BV(FV, kV)
    }

    function CV() {
      pV = void 0, cV = void 0, eV = null, YV = new Array(1024).fill(void 0), YV.push(void 0, null, !0, !1), wV = YV.length, dV++, LV = XV((VV => pV.bFVL(VV, 1)))
    }
    var UV = FV(3376),
      JV = FV(10381);
    const EV = 2;
    class uV extends Error {
      stage;
      constructor(VV, GV) {
        super((0, UV.F)(VV, GV), {
          cause: GV
        }), this.name = "BloxdRecorderWasmError", this.stage = VV
      }
    }
    let rV = null;
    const ZV = function(VV) {
      let GV = null,
        FV = null,
        kV = null,
        iV = null;
      const lV = async () => {
        let FV = null;
        try {
          return FV = GV ??= (0, UV.I)(VV.url(), (0, JV.e)(VV.name, "optional")), await FV
        } catch (kV) {
          throw GV === FV && (GV = null), VV.error((0, UV.N)(kV), kV)
        }
      };
      return {
        load: () => {
          if (iV) return Promise.reject(iV);
          if (FV) return FV;
          const GV = (async () => {
            const GV = await lV();
            try {
              await VV.init(GV)
            } catch (FV) {
              throw VV.error("instantiate", FV)
            }
            return VV.bindings
          })();
          FV = GV, kV = GV;
          const fV = () => {
            kV === GV && (kV = null)
          };
          return GV.then(fV, (() => {
            fV(), FV === GV && (FV = null)
          })), GV
        },
        prefetch: async () => {
          iV || FV || await lV()
        },
        markTrapped: GV => (iV ??= VV.error("call", GV), iV),
        unload: () => {
          iV || !VV.reset || kV || (VV.reset(), FV = null)
        }
      }
    }({
      name: "bloxd_wasm_recorder",
      url: () => new FV.U(FV(65223)),
      init: async VV => {
        await DV({
          module_or_path: VV
        }), rV = yV()
      },
      bindings: kV,
      error: (VV, GV) => new uV(VV, GV),
      reset: () => {
        CV(), rV = null
      }
    });

    function WV() {
      return ZV.load()
    }

    function vV() {
      return ZV.prefetch()
    }

    function SV(VV) {
      return ZV.markTrapped(VV)
    }

    function PV() {
      ZV.unload()
    }

    function HV() {
      return rV?.buffer.byteLength ?? 0
    }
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
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);