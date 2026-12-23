export const id = 91;
export const ids = [91];
export const modules = {
  65230: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/bloxd_wasm_replay_bg.40a1f58ac52efdaeb54f.wasm"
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
  65228: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      BloxdReplayWasmError: () => rV,
      loadReplayModule: () => nV,
      markReplayTrapped: () => NV,
      replayMemoryBytes: () => sV,
      unloadReplayModule: () => xV
    });
    var kV = {};
    FV.r(kV), FV.d(kV, {
      CGV: () => iV,
      UL: () => JV,
      BG: () => lV,
      default: () => UV,
      initSync: () => CV,
      EG: () => fV,
      w6: () => KV,
      UGV: () => yV
    });
    class iV {
      __destroy_into_raw() {
        this.__wbg_generation !== dV && MV("CGV");
        const VV = this.__wbg_ptr;
        return this.__wbg_ptr = 0, LV.unregister(this), VV
      }
      free() {
        if (this.__wbg_generation !== dV) return void(this.__wbg_ptr = 0);
        const VV = this.__destroy_into_raw();
        BV.TiOz(VV, 0)
      }
      uGV(VV, GV, FV, kV, iV, lV) {
        this.__wbg_generation !== dV && MV("CGV"), BV.xOQ1(this.__wbg_ptr, VV, GV, FV, kV, iV, lV)
      }
      close() {
        this.__wbg_generation !== dV && MV("CGV"), BV.WPeY(this.__wbg_ptr)
      }
      crop(VV, GV) {
        this.__wbg_generation !== dV && MV("CGV"), BV.VgdC(this.__wbg_ptr, VV, GV)
      }
      WGV(VV, GV) {
        this.__wbg_generation !== dV && MV("CGV"), BV.zDDT(this.__wbg_ptr, VV, GV)
      }
      SGV() {
        this.__wbg_generation !== dV && MV("CGV");
        return BV.LXsP(this.__wbg_ptr) >>> 0
      }
      vGV() {
        this.__wbg_generation !== dV && MV("CGV");
        return BV.XKSF(this.__wbg_ptr) >>> 0
      }
      PGV() {
        this.__wbg_generation !== dV && MV("CGV");
        return BV.TKpK(this.__wbg_ptr) >>> 0
      }
      HGV() {
        this.__wbg_generation !== dV && MV("CGV");
        return BV.eYEA(this.__wbg_ptr) >>> 0
      }
      ZGV(VV, GV) {
        this.__wbg_generation !== dV && MV("CGV"), BV.Itof(this.__wbg_ptr, VV, GV)
      }
      constructor() {
        const VV = BV.OXqN();
        return this.__wbg_ptr = VV, this.__wbg_generation = dV, LV.register(this, this.__wbg_ptr, this), this
      }
      open() {
        this.__wbg_generation !== dV && MV("CGV"), BV.qfdd(this.__wbg_ptr)
      }
      BGV() {
        this.__wbg_generation !== dV && MV("CGV");
        return BV.aLvR(this.__wbg_ptr) >>> 0
      }
      pause() {
        this.__wbg_generation !== dV && MV("CGV"), BV.CWE6(this.__wbg_ptr)
      }
      play() {
        this.__wbg_generation !== dV && MV("CGV"), BV.t2sH(this.__wbg_ptr)
      }
      save() {
        this.__wbg_generation !== dV && MV("CGV");
        return BV.s748(this.__wbg_ptr) >>> 0
      }
      nGV() {
        this.__wbg_generation !== dV && MV("CGV"), BV.EeWl(this.__wbg_ptr)
      }
      seek(VV, GV) {
        this.__wbg_generation !== dV && MV("CGV"), BV.u6mb(this.__wbg_ptr, VV, GV)
      }
      sGV(VV) {
        this.__wbg_generation !== dV && MV("CGV"), BV.d6v9(this.__wbg_ptr, VV)
      }
      JGV(VV) {
        this.__wbg_generation !== dV && MV("CGV");
        const GV = OV(VV, BV.sSJN, BV.s6Wt),
          FV = mV;
        BV.jDdo(this.__wbg_ptr, GV, FV)
      }
      rGV(VV, GV) {
        this.__wbg_generation !== dV && MV("CGV");
        const FV = function(VV, GV) {
            const FV = GV(8 * VV.length, 8) >>> 0;
            return function() {
              null !== RV && 0 !== RV.byteLength || (RV = new Float64Array(BV.memory.buffer));
              return RV
            }().set(VV, FV / 8), mV = VV.length, FV
          }(GV, BV.sSJN),
          kV = mV;
        BV.Voz0(this.__wbg_ptr, VV, FV, kV)
      }
      EGV(VV, GV) {
        this.__wbg_generation !== dV && MV("CGV"), BV.CGuG(this.__wbg_ptr, VV, GV)
      }
      xGV(VV) {
        this.__wbg_generation !== dV && MV("CGV"), BV.jfaH(this.__wbg_ptr, VV)
      }
      stage(VV) {
        this.__wbg_generation !== dV && MV("CGV");
        return BV.EdbS(this.__wbg_ptr, VV) >>> 0
      }
      step(VV, GV) {
        this.__wbg_generation !== dV && MV("CGV");
        return BV.raRQ(this.__wbg_ptr, VV, GV) >>> 0
      }
    }

    function lV(VV, GV) {
      const FV = OV(VV, BV.sSJN, BV.s6Wt),
        kV = mV,
        iV = BV.B98C(FV, kV, GV);
      if (iV[1]) throw tV(iV[0])
    }

    function fV() {
      BV.wLvd()
    }

    function KV() {
      return BV.JwxX() >>> 0
    }

    function yV() {
      return tV(BV.jTLG())
    }

    function IV() {
      return {
        __proto__: null,
        jhGS: {
          __proto__: null,
          Z8Fb: function(VV, GV) {
            return jV(Error(eV(VV, GV)))
          },
          p10U: function() {
            return jV(BV.memory)
          },
          uFMu: function(VV, GV) {
            throw new Error(eV(VV, GV))
          },
          JhqV: function(VV, GV) {
            console.error(eV(VV, GV))
          },
          NSjM: function() {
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
        GV === dV && void 0 !== BV && VV(FV)
      }))
    }

    function MV(VV) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_replay's ${VV} was used after its instance was recycled (__wbg_reset)`)
    }
    let LV = XV((VV => BV.TiOz(VV, 1)));

    function jV(VV) {
      oV === wV.length && wV.push(wV.length + 1);
      const GV = oV;
      return oV = wV[GV], wV[GV] = VV, GV
    }
    let RV = null;

    function eV(VV, GV) {
      return function(VV, GV) {
        TV += GV, TV >= AV && (qV = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), qV.decode(), TV = GV);
        return qV.decode(YV().subarray(VV, VV + GV))
      }(VV >>> 0, GV)
    }
    let gV = null;

    function YV() {
      return null !== gV && 0 !== gV.byteLength || (gV = new Uint8Array(BV.memory.buffer)), gV
    }
    let wV = new Array(1024).fill(void 0);
    wV.push(void 0, null, !0, !1);
    let oV = wV.length;

    function OV(VV, GV, FV) {
      if (void 0 === FV) {
        const FV = cV.encode(VV),
          kV = GV(FV.length, 1) >>> 0;
        return YV().subarray(kV, kV + FV.length).set(FV), mV = FV.length, kV
      }
      let kV = VV.length,
        iV = GV(kV, 1) >>> 0;
      const lV = YV();
      let fV = 0;
      for (; fV < kV; fV++) {
        const GV = VV.charCodeAt(fV);
        if (GV > 127) break;
        lV[iV + fV] = GV
      }
      if (fV !== kV) {
        0 !== fV && (VV = VV.slice(fV)), iV = FV(iV, kV, kV = fV + 3 * VV.length, 1) >>> 0;
        const GV = YV().subarray(iV + fV, iV + kV);
        fV += cV.encodeInto(VV, GV).written, iV = FV(iV, kV, fV, 1) >>> 0
      }
      return mV = fV, iV
    }

    function tV(VV) {
      const GV = function(VV) {
        return wV[VV]
      }(VV);
      return function(VV) {
        VV < 1028 || (wV[VV] = oV, oV = VV)
      }(VV), GV
    }
    let qV = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    qV.decode();
    const AV = 2146435072;
    let TV = 0;
    const cV = new TextEncoder;
    "encodeInto" in cV || (cV.encodeInto = function(VV, GV) {
      const FV = cV.encode(VV);
      return GV.set(FV), {
        read: VV.length,
        written: FV.length
      }
    });
    let pV, aV, BV, mV = 0;

    function DV(VV, GV) {
      return aV = VV, BV = VV.exports, pV = GV, RV = null, gV = null, BV.m92t(), BV
    }

    function CV(VV) {
      if (void 0 !== BV) return BV;
      void 0 !== VV && (Object.getPrototypeOf(VV) === Object.prototype ? ({
        module: VV
      } = VV) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const GV = IV();
      VV instanceof WebAssembly.Module || (VV = new WebAssembly.Module(VV));
      return DV(new WebAssembly.Instance(VV, GV), VV)
    }
    async function UV(VV) {
      if (void 0 !== BV) return BV;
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
      return DV(FV, kV)
    }

    function JV() {
      BV = void 0, aV = void 0, RV = null, gV = null, wV = new Array(1024).fill(void 0), wV.push(void 0, null, !0, !1), oV = wV.length, dV++, LV = XV((VV => BV.TiOz(VV, 1)))
    }
    var EV = FV(3376),
      uV = FV(10381);
    class rV extends Error {
      stage;
      constructor(VV, GV) {
        super((0, EV.F)(VV, GV), {
          cause: GV
        }), this.name = "BloxdReplayWasmError", this.stage = VV
      }
    }
    let ZV = null,
      WV = null,
      vV = Promise.resolve(),
      SV = 0,
      PV = null,
      HV = null;

    function nV() {
      if (HV) return Promise.reject(HV);
      if (WV) return WV;
      const VV = SV,
        GV = vV,
        iV = (async () => {
          let iV;
          await GV, ZV ??= (0, EV.I)(new FV.U(FV(65230)), (0, uV.e)("bloxd_wasm_replay", "optional"));
          try {
            iV = await ZV
          } catch (lV) {
            throw ZV = null, new rV((0, EV.N)(lV), lV)
          }
          if (VV !== SV) throw new rV("instantiate", new Error("unloaded while loading"));
          try {
            await UV({
              module_or_path: iV
            })
          } catch (lV) {
            throw JV(), new rV("instantiate", lV)
          }
          if (VV !== SV) throw JV(), new rV("instantiate", new Error("unloaded while loading"));
          return PV = yV(), kV
        })();
      return WV = iV, vV = iV.catch((() => {})), iV.catch((() => {
        WV === iV && (WV = null)
      })), iV
    }

    function xV() {
      HV || zV()
    }

    function sV() {
      return PV?.buffer.byteLength ?? 0
    }

    function NV(VV) {
      return HV || (HV = new rV("call", VV), zV()), HV
    }

    function zV() {
      SV++, JV(), WV = null, PV = null
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);