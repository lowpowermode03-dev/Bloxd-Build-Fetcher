export const id = 90;
export const ids = [90];
export const modules = {
  65384: (II, LI, eI) => {
    II.exports = eI.p + "static/media/bloxd_wasm_recorder_bg.d485df8f5d4c6ce76628.wasm"
  },
  65382: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      BloxdRecorderWasmError: () => jI,
      RECORDER_MODULE_ID: () => ZI,
      loadRecorderModule: () => VI,
      markRecorderTrapped: () => xI,
      prefetchRecorderModule: () => EI,
      recorderMemoryBytes: () => rI,
      unloadRecorderModule: () => YI
    });
    var AI = {};
    eI.r(AI), eI.d(AI, {
      BLI: () => XI,
      dH: () => OI,
      ve: () => aI,
      default: () => DI,
      initSync: () => nI,
      we: () => KI,
      j_: () => SI,
      cLI: () => fI
    });
    class XI {
      __destroy_into_raw() {
        this.__wbg_generation !== uI && TI("BLI");
        const II = this.__wbg_ptr;
        return this.__wbg_ptr = 0, HI.unregister(this), II
      }
      free() {
        if (this.__wbg_generation !== uI) return void(this.__wbg_ptr = 0);
        const II = this.__destroy_into_raw();
        WI.etWt(II, 0)
      }
      busy() {
        this.__wbg_generation !== uI && TI("BLI");
        return 0 !== WI.F7pp(this.__wbg_ptr)
      }
      command(II, LI) {
        this.__wbg_generation !== uI && TI("BLI");
        return 0 !== WI.NTOi(this.__wbg_ptr, II, LI)
      }
      JLI(II) {
        this.__wbg_generation !== uI && TI("BLI");
        return WI.TDLF(this.__wbg_ptr, II) >>> 0
      }
      vLI() {
        this.__wbg_generation !== uI && TI("BLI"), WI.Vmrx(this.__wbg_ptr)
      }
      HLI() {
        this.__wbg_generation !== uI && TI("BLI");
        return WI.wFPc(this.__wbg_ptr) >>> 0
      }
      TLI() {
        this.__wbg_generation !== uI && TI("BLI");
        return WI.sc18(this.__wbg_ptr)
      }
      pLI() {
        this.__wbg_generation !== uI && TI("BLI");
        return WI.H0ma(this.__wbg_ptr) >>> 0
      }
      zLI() {
        this.__wbg_generation !== uI && TI("BLI");
        return WI.mnTi(this.__wbg_ptr) >>> 0
      }
      feed(II) {
        this.__wbg_generation !== uI && TI("BLI");
        return WI.wXZN(this.__wbg_ptr, II) >>> 0
      }
      constructor() {
        const II = WI.yqV6();
        return this.__wbg_ptr = II, this.__wbg_generation = uI, HI.register(this, this.__wbg_ptr, this), this
      }
      hLI() {
        this.__wbg_generation !== uI && TI("BLI");
        return WI.RNyx(this.__wbg_ptr) >>> 0
      }
      HeI() {
        this.__wbg_generation !== uI && TI("BLI");
        return WI.xFS0(this.__wbg_ptr) >>> 0
      }
      yLI(II, LI, eI) {
        this.__wbg_generation !== uI && TI("BLI");
        return 0 !== WI.o84T(this.__wbg_ptr, II, LI, eI)
      }
      stage(II) {
        this.__wbg_generation !== uI && TI("BLI");
        return WI.MFfb(this.__wbg_ptr, II) >>> 0
      }
      step() {
        this.__wbg_generation !== uI && TI("BLI");
        return WI.b4da(this.__wbg_ptr) >>> 0
      }
    }

    function aI(II, LI) {
      const eI = function(II, LI, eI) {
          if (void 0 === eI) {
            const eI = mI.encode(II),
              AI = LI(eI.length, 1) >>> 0;
            return BI().subarray(AI, AI + eI.length).set(eI), FI = eI.length, AI
          }
          let AI = II.length,
            XI = LI(AI, 1) >>> 0;
          const aI = BI();
          let KI = 0;
          for (; KI < AI; KI++) {
            const LI = II.charCodeAt(KI);
            if (LI > 127) break;
            aI[XI + KI] = LI
          }
          if (KI !== AI) {
            0 !== KI && (II = II.slice(KI)), XI = eI(XI, AI, AI = KI + 3 * II.length, 1) >>> 0;
            const LI = BI().subarray(XI + KI, XI + AI);
            KI += mI.encodeInto(II, LI).written, XI = eI(XI, AI, KI, 1) >>> 0
          }
          return FI = KI, XI
        }(II, WI.FQFQ, WI.n9Kt),
        AI = FI,
        XI = WI.Ri7V(eI, AI, LI);
      if (XI[1]) throw zI(XI[0])
    }

    function KI() {
      WI.ZVHt()
    }

    function SI() {
      return WI.DGI7() >>> 0
    }

    function fI() {
      return zI(WI.giSc())
    }

    function GI() {
      return {
        __proto__: null,
        TjGE: {
          __proto__: null,
          uvUH: function(II, LI) {
            return vI(Error(cI(II, LI)))
          },
          Ry4t: function() {
            return vI(WI.memory)
          },
          QLu5: function(II, LI) {
            throw new Error(cI(II, LI))
          },
          TTdl: function(II, LI) {
            console.error(cI(II, LI))
          },
          HXKw: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (XI.prototype[Symbol.dispose] = XI.prototype.free);
    let uI = 0;

    function yI(II) {
      if ("undefined" === typeof FinalizationRegistry) return {
        register: () => {},
        unregister: () => {}
      };
      const LI = uI;
      return new FinalizationRegistry((eI => {
        LI === uI && void 0 !== WI && II(eI)
      }))
    }

    function TI(II) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_recorder's ${II} was used after its instance was recycled (__wbg_reset)`)
    }
    let HI = yI((II => WI.etWt(II, 1)));

    function vI(II) {
      pI === hI.length && hI.push(hI.length + 1);
      const LI = pI;
      return pI = hI[LI], hI[LI] = II, LI
    }

    function cI(II, LI) {
      return function(II, LI) {
        wI += LI, wI >= CI && (dI = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), dI.decode(), wI = LI);
        return dI.decode(BI().subarray(II, II + LI))
      }(II >>> 0, LI)
    }
    let JI = null;

    function BI() {
      return null !== JI && 0 !== JI.byteLength || (JI = new Uint8Array(WI.memory.buffer)), JI
    }
    let hI = new Array(1024).fill(void 0);
    hI.push(void 0, null, !0, !1);
    let pI = hI.length;

    function zI(II) {
      const LI = function(II) {
        return hI[II]
      }(II);
      return function(II) {
        II < 1028 || (hI[II] = pI, pI = II)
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
      return sI = II, WI = II.exports, UI = LI, JI = null, WI.ioaA(), WI
    }

    function nI(II) {
      if (void 0 !== WI) return WI;
      void 0 !== II && (Object.getPrototypeOf(II) === Object.prototype ? ({
        module: II
      } = II) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const LI = GI();
      II instanceof WebAssembly.Module || (II = new WebAssembly.Module(II));
      return lI(new WebAssembly.Instance(II, LI), II)
    }
    async function DI(II) {
      if (void 0 !== WI) return WI;
      void 0 !== II && (Object.getPrototypeOf(II) === Object.prototype ? ({
        module_or_path: II
      } = II) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const LI = GI();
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

    function OI() {
      WI = void 0, sI = void 0, JI = null, hI = new Array(1024).fill(void 0), hI.push(void 0, null, !0, !1), pI = hI.length, uI++, HI = yI((II => WI.etWt(II, 1)))
    }
    var MI = eI(3263),
      NI = eI(10110);
    const ZI = 2;
    class jI extends Error {
      stage;
      constructor(II, LI) {
        super((0, MI.w)(II, LI), {
          cause: LI
        }), this.name = "BloxdRecorderWasmError", this.stage = II
      }
    }
    let QI = null;
    const iI = function(II) {
      let LI = null,
        eI = null,
        AI = null,
        XI = null;
      const aI = async () => {
        let eI = null;
        try {
          return eI = LI ??= (0, MI.z)(II.url(), (0, NI.b)(II.name, "optional")), await eI
        } catch (AI) {
          throw LI === eI && (LI = null), II.error((0, MI.B)(AI), AI)
        }
      };
      return {
        load: () => {
          if (XI) return Promise.reject(XI);
          if (eI) return eI;
          const LI = (async () => {
            const LI = await aI();
            try {
              await II.init(LI)
            } catch (eI) {
              throw II.error("instantiate", eI)
            }
            return II.bindings
          })();
          eI = LI, AI = LI;
          const KI = () => {
            AI === LI && (AI = null)
          };
          return LI.then(KI, (() => {
            KI(), eI === LI && (eI = null)
          })), LI
        },
        prefetch: async () => {
          XI || eI || await aI()
        },
        markTrapped: LI => (XI ??= II.error("call", LI), XI),
        unload: () => {
          XI || !II.reset || AI || (II.reset(), eI = null)
        }
      }
    }({
      name: "bloxd_wasm_recorder",
      url: () => new eI.U(eI(65384)),
      init: async II => {
        await DI({
          module_or_path: II
        }), QI = fI()
      },
      bindings: AI,
      error: (II, LI) => new jI(II, LI),
      reset: () => {
        OI(), QI = null
      }
    });

    function VI() {
      return iI.load()
    }

    function EI() {
      return iI.prefetch()
    }

    function xI(II) {
      return iI.markTrapped(II)
    }

    function YI() {
      iI.unload()
    }

    function rI() {
      return QI?.buffer.byteLength ?? 0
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