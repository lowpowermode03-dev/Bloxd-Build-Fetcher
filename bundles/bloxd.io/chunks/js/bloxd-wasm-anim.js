export const id = 4;
export const ids = [4];
export const modules = {
  45199: (II, LI, eI) => {
    II.exports = eI.p + "static/media/bloxd_wasm_anim_bg.6dcf9ea4611d16378247.wasm"
  },
  45195: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      BloxdAnimWasmError: () => NI,
      compileAnimationPackInWasm: () => iI
    });
    var AI = {};

    function XI(II, LI, eI, AI, XI, aI) {
      const KI = hI(II, WI.x2m8),
        SI = FI,
        fI = hI(LI, WI.x2m8),
        GI = FI,
        uI = hI(eI, WI.x2m8),
        yI = FI,
        TI = hI(AI, WI.x2m8),
        vI = FI,
        cI = hI(XI, WI.x2m8),
        JI = FI;
      var pI = BI(aI) ? 0 : function(II, LI) {
          const eI = LI(1 * II.length, 1) >>> 0;
          return HI().set(II, eI / 1), FI = II.length, eI
        }(aI, WI.x2m8),
        dI = FI;
      const CI = WI.arV7(KI, SI, fI, GI, uI, yI, TI, vI, cI, JI, pI, dI);
      if (CI[3]) throw zI(CI[2]);
      var wI, mI, UI = (wI = CI[0], mI = CI[1], wI >>>= 0, HI().subarray(wI / 1, wI / 1 + mI)).slice();
      return WI.W8Az(CI[0], 1 * CI[1], 1), UI
    }

    function aI(II, LI) {
      const eI = pI(II, WI.x2m8, WI.XkTL),
        AI = FI,
        XI = WI.cyi4(eI, AI, LI);
      if (XI[1]) throw zI(XI[0])
    }

    function KI() {
      WI.xMXu()
    }

    function SI() {
      return {
        __proto__: null,
        Tmgz: {
          __proto__: null,
          MgMb: function(II, LI) {
            return fI(Error(yI(II, LI)))
          },
          qVO8: function(II, LI) {
            const eI = vI(LI),
              AI = "string" === typeof eI ? eI : void 0;
            var XI = BI(AI) ? 0 : pI(AI, WI.x2m8, WI.XkTL),
              aI = FI;
            uI().setInt32(II + 4, aI, !0), uI().setInt32(II + 0, XI, !0)
          },
          fj85: function(II, LI) {
            throw new Error(yI(II, LI))
          },
          ETKM: function(II, LI) {
            console.error(yI(II, LI))
          },
          Rkg1: function(II) {
            zI(II)
          }
        }
      }
    }

    function fI(II) {
      JI === cI.length && cI.push(cI.length + 1);
      const LI = JI;
      return JI = cI[LI], cI[LI] = II, LI
    }
    eI.r(AI), eI.d(AI, {
      PII: () => XI,
      ve: () => aI,
      default: () => DI,
      initSync: () => nI,
      we: () => KI
    });
    let GI = null;

    function uI() {
      return null !== GI && GI.buffer === WI.memory.buffer || (GI = new DataView(WI.memory.buffer)), GI
    }

    function yI(II, LI) {
      return function(II, LI) {
        wI += LI, wI >= CI && (dI = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), dI.decode(), wI = LI);
        return dI.decode(HI().subarray(II, II + LI))
      }(II >>> 0, LI)
    }
    let TI = null;

    function HI() {
      return null !== TI && 0 !== TI.byteLength || (TI = new Uint8Array(WI.memory.buffer)), TI
    }

    function vI(II) {
      return cI[II]
    }
    let cI = new Array(1024).fill(void 0);
    cI.push(void 0, null, !0, !1);
    let JI = cI.length;

    function BI(II) {
      return void 0 === II || null === II
    }

    function hI(II, LI) {
      const eI = LI(4 * II.length, 4) >>> 0,
        AI = uI();
      for (let XI = 0; XI < II.length; XI++) AI.setUint32(eI + 4 * XI, fI(II[XI]), !0);
      return FI = II.length, eI
    }

    function pI(II, LI, eI) {
      if (void 0 === eI) {
        const eI = mI.encode(II),
          AI = LI(eI.length, 1) >>> 0;
        return HI().subarray(AI, AI + eI.length).set(eI), FI = eI.length, AI
      }
      let AI = II.length,
        XI = LI(AI, 1) >>> 0;
      const aI = HI();
      let KI = 0;
      for (; KI < AI; KI++) {
        const LI = II.charCodeAt(KI);
        if (LI > 127) break;
        aI[XI + KI] = LI
      }
      if (KI !== AI) {
        0 !== KI && (II = II.slice(KI)), XI = eI(XI, AI, AI = KI + 3 * II.length, 1) >>> 0;
        const LI = HI().subarray(XI + KI, XI + AI);
        KI += mI.encodeInto(II, LI).written, XI = eI(XI, AI, KI, 1) >>> 0
      }
      return FI = KI, XI
    }

    function zI(II) {
      const LI = vI(II);
      return function(II) {
        II < 1028 || (cI[II] = JI, JI = II)
      }(II), LI
    }
    let dI = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    dI.decode();
    const CI = 2146435072;
    let wI = 0;
    const mI = new TextEncoder;
    "encodeInto" in mI || (mI.encodeInto = function(II, LI) {
      const eI = mI.encode(II);
      return LI.set(eI), {
        read: II.length,
        written: eI.length
      }
    });
    let UI, sI, WI, FI = 0;

    function lI(II, LI) {
      return sI = II, WI = II.exports, UI = LI, GI = null, TI = null, WI.Klfl(), WI
    }

    function nI(II) {
      if (void 0 !== WI) return WI;
      void 0 !== II && (Object.getPrototypeOf(II) === Object.prototype ? ({
        module: II
      } = II) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const LI = SI();
      II instanceof WebAssembly.Module || (II = new WebAssembly.Module(II));
      return lI(new WebAssembly.Instance(II, LI), II)
    }
    async function DI(II) {
      if (void 0 !== WI) return WI;
      void 0 !== II && (Object.getPrototypeOf(II) === Object.prototype ? ({
        module_or_path: II
      } = II) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const LI = SI();
      ("string" === typeof II || "function" === typeof Request && II instanceof Request || "function" === typeof URL && II instanceof URL) && (II = fetch(II));
      const {
        instance: eI,
        module: AI
      } = await async function(II, LI) {
        if ("function" === typeof Response && II instanceof Response) {
          if (!II.ok) throw new Error(`failed to fetch Wasm: ${II.status} ${II.statusText} fetching '${II.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(II, LI)
          } catch (eI) {
            if (! function(II) {
                switch (II) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(II.type) || "application/wasm" === II.headers.get("Content-Type")) throw eI;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", eI)
          }
          const AI = await II.arrayBuffer();
          return await WebAssembly.instantiate(AI, LI)
        } {
          const eI = await WebAssembly.instantiate(II, LI);
          return eI instanceof WebAssembly.Instance ? {
            instance: eI,
            module: II
          } : eI
        }
      }(await II, LI);
      return lI(eI, AI)
    }
    var OI = eI(3263),
      MI = eI(10110);
    class NI extends Error {
      stage;
      constructor(II, LI) {
        super((0, OI.w)(II, LI), {
          cause: LI
        }), this.name = "BloxdAnimWasmError", this.stage = II
      }
    }
    let ZI = null,
      jI = null;

    function QI() {
      if (jI) throw jI
    }
    async function iI(II, LI, XI) {
      QI();
      const aI = await (ZI ??= (async () => {
        let II;
        try {
          II = await (0, OI.z)(new eI.U(eI(45199)), (0, MI.b)("bloxd_wasm_anim", "optional"))
        } catch (LI) {
          throw new NI((0, OI.B)(LI), LI)
        }
        try {
          await DI({
            module_or_path: II
          })
        } catch (LI) {
          throw new NI("instantiate", LI)
        }
        return AI
      })(), ZI.catch((() => {
        ZI = null
      })), ZI);
      QI();
      try {
        return aI.PII(Object.entries(II).flat(), [...LI.mobTypes], [...LI.vehicleTypes], [...LI.mobAiStates], [...LI.playerPoses], "builtIns" in XI ? XI.builtIns : void 0)
      } catch (KI) {
        const II = new NI("call", KI);
        throw KI instanceof WebAssembly.RuntimeError && (jI = II), II
      }
    }
  },
  10110: (II, LI, eI) => {
    eI.d(LI, {
      b: () => KI
    });
    var AI = eI(3263);
    const XI = {
      bloxd_wasm: () => "41ae748d997eb95d68b16644fe095d771e5af79406b90bcfbe0c7739217aadea",
      bloxd_wasm_client: () => "4f05507a3163c9064c5390a99f1eed9c8e3ed6cad54e97c8366cbe58ef8eefc7",
      bloxd_wasm_workers: () => "216cb6ea49d65edf1573b2acb70e83ac98f4893ec6d868f83766d49b97b514bc",
      bloxd_wasm_models: () => "ce3f20827477061bd38e91919f31f69ddf5f63954c1bb5a71862be113d24ca48",
      bloxd_wasm_webgpu: () => "215b9fce81f96f024a3e02e474d85a82191dc3d53b0a04c05587d30973d69c5e",
      bloxd_wasm_webgl: () => "aa9b1155bcfef1821d46a4c5ed09c54531e8ce0f35fa697681ac06e0069e9498",
      bloxd_wasm_webgl1: () => "1d97cb9a46c78d80f3988de9e33db874bbd2f7cd537f2b9410e45296355854e4",
      bloxd_wasm_replay: () => "d5a85dd719e2785bcaba0f10922dd299af9daf6a6b09b2f1bb256d398ae4063b",
      bloxd_wasm_recorder: () => "9d99761186d18cc043e759de6804b6dc855cb707add0965578ad185706893632",
      bloxd_wasm_anim: () => "6f849d9c182c0faa0be396880417f5e7c4a2bfce458771d023d8e2f35abddcd6",
      bloxd_wasm_textures: () => "b6a16d90710ed98f0b18fdc4649b0217140e4edf8c7ece8b5e55185a590f7024",
      bloxd_wasm_shader_pack: () => "80947b7b0efa3c4d5c4968979c77c82288f6c3c1804f29e66d000b365e44bb13"
    };
    var aI = eI(7475);

    function KI(II, LI) {
      const eI = Object.prototype.hasOwnProperty.call(XI, II) ? XI[II]() : void 0;
      if (void 0 !== eI) return {
        sha256: eI,
        onMismatch: () => {
          (0, aI.o)(II, LI)
        },
        onReloaded: () => {
          (0, aI.o)(II, "reload")
        }
      };
      throw new AI.j(`${II} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);