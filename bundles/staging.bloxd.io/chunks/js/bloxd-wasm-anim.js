export const id = 4;
export const ids = [4];
export const modules = {
  45259: (VV, GV, FV) => {
    VV.exports = FV.p + "static/media/bloxd_wasm_anim_bg.e842978423819b5fdf54.wasm"
  },
  45257: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      BloxdAnimWasmError: () => JV,
      compileAnimationPackInWasm: () => ZV
    });
    var kV = {};

    function iV(VV, GV, FV, kV, iV, lV) {
      const fV = YV(VV, pV.xneb),
        KV = aV,
        yV = YV(GV, pV.xneb),
        IV = aV,
        dV = YV(FV, pV.xneb),
        XV = aV,
        MV = YV(kV, pV.xneb),
        jV = aV,
        RV = YV(iV, pV.xneb),
        eV = aV;
      var wV = gV(lV) ? 0 : function(VV, GV) {
          const FV = GV(1 * VV.length, 1) >>> 0;
          return LV().set(VV, FV / 1), aV = VV.length, FV
        }(lV, pV.xneb),
        OV = aV;
      const tV = pV.nCLM(fV, KV, yV, IV, dV, XV, MV, jV, RV, eV, wV, OV);
      if (tV[3]) throw oV(tV[2]);
      var qV, AV, TV = (qV = tV[0], AV = tV[1], qV >>>= 0, LV().subarray(qV / 1, qV / 1 + AV)).slice();
      return pV.eXkV(tV[0], 1 * tV[1], 1), TV
    }

    function lV(VV, GV) {
      const FV = wV(VV, pV.xneb, pV.Lqi7),
        kV = aV,
        iV = pV.Emgh(FV, kV, GV);
      if (iV[1]) throw oV(iV[0])
    }

    function fV() {
      pV.bZsy()
    }

    function KV() {
      return {
        __proto__: null,
        Pcp8: {
          __proto__: null,
          tTlN: function(VV, GV) {
            return yV(Error(XV(VV, GV)))
          },
          pMz6: function(VV, GV) {
            const FV = jV(GV),
              kV = "string" === typeof FV ? FV : void 0;
            var iV = gV(kV) ? 0 : wV(kV, pV.xneb, pV.Lqi7),
              lV = aV;
            dV().setInt32(VV + 4, lV, !0), dV().setInt32(VV + 0, iV, !0)
          },
          VDEP: function(VV, GV) {
            throw new Error(XV(VV, GV))
          },
          nnOJ: function(VV, GV) {
            console.error(XV(VV, GV))
          },
          gZQp: function(VV) {
            oV(VV)
          }
        }
      }
    }

    function yV(VV) {
      eV === RV.length && RV.push(RV.length + 1);
      const GV = eV;
      return eV = RV[GV], RV[GV] = VV, GV
    }
    FV.r(kV), FV.d(kV, {
      KGV: () => iV,
      BG: () => lV,
      default: () => DV,
      initSync: () => mV,
      EG: () => fV
    });
    let IV = null;

    function dV() {
      return null !== IV && IV.buffer === pV.memory.buffer || (IV = new DataView(pV.memory.buffer)), IV
    }

    function XV(VV, GV) {
      return function(VV, GV) {
        qV += GV, qV >= tV && (OV = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), OV.decode(), qV = GV);
        return OV.decode(LV().subarray(VV, VV + GV))
      }(VV >>> 0, GV)
    }
    let MV = null;

    function LV() {
      return null !== MV && 0 !== MV.byteLength || (MV = new Uint8Array(pV.memory.buffer)), MV
    }

    function jV(VV) {
      return RV[VV]
    }
    let RV = new Array(1024).fill(void 0);
    RV.push(void 0, null, !0, !1);
    let eV = RV.length;

    function gV(VV) {
      return void 0 === VV || null === VV
    }

    function YV(VV, GV) {
      const FV = GV(4 * VV.length, 4) >>> 0,
        kV = dV();
      for (let iV = 0; iV < VV.length; iV++) kV.setUint32(FV + 4 * iV, yV(VV[iV]), !0);
      return aV = VV.length, FV
    }

    function wV(VV, GV, FV) {
      if (void 0 === FV) {
        const FV = AV.encode(VV),
          kV = GV(FV.length, 1) >>> 0;
        return LV().subarray(kV, kV + FV.length).set(FV), aV = FV.length, kV
      }
      let kV = VV.length,
        iV = GV(kV, 1) >>> 0;
      const lV = LV();
      let fV = 0;
      for (; fV < kV; fV++) {
        const GV = VV.charCodeAt(fV);
        if (GV > 127) break;
        lV[iV + fV] = GV
      }
      if (fV !== kV) {
        0 !== fV && (VV = VV.slice(fV)), iV = FV(iV, kV, kV = fV + 3 * VV.length, 1) >>> 0;
        const GV = LV().subarray(iV + fV, iV + kV);
        fV += AV.encodeInto(VV, GV).written, iV = FV(iV, kV, fV, 1) >>> 0
      }
      return aV = fV, iV
    }

    function oV(VV) {
      const GV = jV(VV);
      return function(VV) {
        VV < 1028 || (RV[VV] = eV, eV = VV)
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
      return cV = VV, pV = VV.exports, TV = GV, IV = null, MV = null, pV.vpKZ(), pV
    }

    function mV(VV) {
      if (void 0 !== pV) return pV;
      void 0 !== VV && (Object.getPrototypeOf(VV) === Object.prototype ? ({
        module: VV
      } = VV) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const GV = KV();
      VV instanceof WebAssembly.Module || (VV = new WebAssembly.Module(VV));
      return BV(new WebAssembly.Instance(VV, GV), VV)
    }
    async function DV(VV) {
      if (void 0 !== pV) return pV;
      void 0 !== VV && (Object.getPrototypeOf(VV) === Object.prototype ? ({
        module_or_path: VV
      } = VV) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const GV = KV();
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
    var CV = FV(3376),
      UV = FV(10381);
    class JV extends Error {
      stage;
      constructor(VV, GV) {
        super((0, CV.F)(VV, GV), {
          cause: GV
        }), this.name = "BloxdAnimWasmError", this.stage = VV
      }
    }
    let EV = null,
      uV = null;

    function rV() {
      if (uV) throw uV
    }
    async function ZV(VV, GV, iV) {
      rV();
      const lV = await (EV ??= (async () => {
        let VV;
        try {
          VV = await (0, CV.I)(new FV.U(FV(45259)), (0, UV.e)("bloxd_wasm_anim", "optional"))
        } catch (GV) {
          throw new JV((0, CV.N)(GV), GV)
        }
        try {
          await DV({
            module_or_path: VV
          })
        } catch (GV) {
          throw new JV("instantiate", GV)
        }
        return kV
      })(), EV.catch((() => {
        EV = null
      })), EV);
      rV();
      try {
        return lV.KGV(Object.entries(VV).flat(), [...GV.mobTypes], [...GV.vehicleTypes], [...GV.mobAiStates], [...GV.playerPoses], "builtIns" in iV ? iV.builtIns : void 0)
      } catch (fV) {
        const VV = new JV("call", fV);
        throw fV instanceof WebAssembly.RuntimeError && (uV = VV), VV
      }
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