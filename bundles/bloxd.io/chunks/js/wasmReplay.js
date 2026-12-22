export const id = 91;
export const ids = [91];
export const modules = {
  65397: (II, LI, eI) => {
    II.exports = eI.p + "static/media/bloxd_wasm_replay_bg.7fe94c3dc0fb27a1229d.wasm"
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
  },
  65390: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      BloxdReplayWasmError: () => QI,
      loadReplayModule: () => RI,
      markReplayTrapped: () => gI,
      replayMemoryBytes: () => tI,
      unloadReplayModule: () => qI
    });
    var AI = {};
    eI.r(AI), eI.d(AI, {
      dLI: () => XI,
      dH: () => NI,
      ve: () => aI,
      default: () => MI,
      initSync: () => OI,
      we: () => KI,
      j_: () => SI,
      wLI: () => fI
    });
    class XI {
      __destroy_into_raw() {
        this.__wbg_generation !== uI && TI("dLI");
        const II = this.__wbg_ptr;
        return this.__wbg_ptr = 0, HI.unregister(this), II
      }
      free() {
        if (this.__wbg_generation !== uI) return void(this.__wbg_ptr = 0);
        const II = this.__destroy_into_raw();
        lI.JSgT(II, 0)
      }
      sLI(II, LI, eI, AI, XI, aI) {
        this.__wbg_generation !== uI && TI("dLI"), lI.BRe7(this.__wbg_ptr, II, LI, eI, AI, XI, aI)
      }
      close() {
        this.__wbg_generation !== uI && TI("dLI"), lI.fraV(this.__wbg_ptr)
      }
      crop(II, LI) {
        this.__wbg_generation !== uI && TI("dLI"), lI.YOUA(this.__wbg_ptr, II, LI)
      }
      lLI(II, LI) {
        this.__wbg_generation !== uI && TI("dLI"), lI.Tm8U(this.__wbg_ptr, II, LI)
      }
      DLI() {
        this.__wbg_generation !== uI && TI("dLI");
        return lI.z9jr(this.__wbg_ptr) >>> 0
      }
      nLI() {
        this.__wbg_generation !== uI && TI("dLI");
        return lI.ra3j(this.__wbg_ptr) >>> 0
      }
      OLI() {
        this.__wbg_generation !== uI && TI("dLI");
        return lI.qHEc(this.__wbg_ptr) >>> 0
      }
      MLI() {
        this.__wbg_generation !== uI && TI("dLI");
        return lI.ZVAZ(this.__wbg_ptr) >>> 0
      }
      FLI(II, LI) {
        this.__wbg_generation !== uI && TI("dLI"), lI.XN35(this.__wbg_ptr, II, LI)
      }
      constructor() {
        const II = lI.agBl();
        return this.__wbg_ptr = II, this.__wbg_generation = uI, HI.register(this, this.__wbg_ptr, this), this
      }
      open() {
        this.__wbg_generation !== uI && TI("dLI"), lI.Cdye(this.__wbg_ptr)
      }
      hLI() {
        this.__wbg_generation !== uI && TI("dLI");
        return lI.WmGV(this.__wbg_ptr) >>> 0
      }
      pause() {
        this.__wbg_generation !== uI && TI("dLI"), lI.xt1r(this.__wbg_ptr)
      }
      play() {
        this.__wbg_generation !== uI && TI("dLI"), lI.RmP4(this.__wbg_ptr)
      }
      save() {
        this.__wbg_generation !== uI && TI("dLI");
        return lI.dcvK(this.__wbg_ptr) >>> 0
      }
      NLI() {
        this.__wbg_generation !== uI && TI("dLI"), lI.D30B(this.__wbg_ptr)
      }
      seek(II, LI) {
        this.__wbg_generation !== uI && TI("dLI"), lI.B92C(this.__wbg_ptr, II, LI)
      }
      jLI(II) {
        this.__wbg_generation !== uI && TI("dLI"), lI.Q1lu(this.__wbg_ptr, II)
      }
      mLI(II) {
        this.__wbg_generation !== uI && TI("dLI");
        const LI = dI(II, lI.HFYu, lI.UQSk),
          eI = nI;
        lI.gLbw(this.__wbg_ptr, LI, eI)
      }
      WLI(II, LI) {
        this.__wbg_generation !== uI && TI("dLI");
        const eI = function(II, LI) {
            const eI = LI(8 * II.length, 8) >>> 0;
            return function() {
              null !== cI && 0 !== cI.byteLength || (cI = new Float64Array(lI.memory.buffer));
              return cI
            }().set(II, eI / 8), nI = II.length, eI
          }(LI, lI.HFYu),
          AI = nI;
        lI.ZZCg(this.__wbg_ptr, II, eI, AI)
      }
      ULI(II, LI) {
        this.__wbg_generation !== uI && TI("dLI"), lI.WasC(this.__wbg_ptr, II, LI)
      }
      ZLI(II) {
        this.__wbg_generation !== uI && TI("dLI"), lI.gxt0(this.__wbg_ptr, II)
      }
      stage(II) {
        this.__wbg_generation !== uI && TI("dLI");
        return lI.S7bW(this.__wbg_ptr, II) >>> 0
      }
      step(II, LI) {
        this.__wbg_generation !== uI && TI("dLI");
        return lI.T3uT(this.__wbg_ptr, II, LI) >>> 0
      }
    }

    function aI(II, LI) {
      const eI = dI(II, lI.HFYu, lI.UQSk),
        AI = nI,
        XI = lI.oUdd(eI, AI, LI);
      if (XI[1]) throw CI(XI[0])
    }

    function KI() {
      lI.f0oY()
    }

    function SI() {
      return lI.xBRW() >>> 0
    }

    function fI() {
      return CI(lI.Ko6J())
    }

    function GI() {
      return {
        __proto__: null,
        dus6: {
          __proto__: null,
          Zrlp: function(II, LI) {
            return vI(Error(JI(II, LI)))
          },
          w1QZ: function() {
            return vI(lI.memory)
          },
          keMu: function(II, LI) {
            throw new Error(JI(II, LI))
          },
          rGpG: function(II, LI) {
            console.error(JI(II, LI))
          },
          W0J2: function() {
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
        LI === uI && void 0 !== lI && II(eI)
      }))
    }

    function TI(II) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_replay's ${II} was used after its instance was recycled (__wbg_reset)`)
    }
    let HI = yI((II => lI.JSgT(II, 1)));

    function vI(II) {
      zI === pI.length && pI.push(pI.length + 1);
      const LI = zI;
      return zI = pI[LI], pI[LI] = II, LI
    }
    let cI = null;

    function JI(II, LI) {
      return function(II, LI) {
        UI += LI, UI >= mI && (wI = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), wI.decode(), UI = LI);
        return wI.decode(hI().subarray(II, II + LI))
      }(II >>> 0, LI)
    }
    let BI = null;

    function hI() {
      return null !== BI && 0 !== BI.byteLength || (BI = new Uint8Array(lI.memory.buffer)), BI
    }
    let pI = new Array(1024).fill(void 0);
    pI.push(void 0, null, !0, !1);
    let zI = pI.length;

    function dI(II, LI, eI) {
      if (void 0 === eI) {
        const eI = sI.encode(II),
          AI = LI(eI.length, 1) >>> 0;
        return hI().subarray(AI, AI + eI.length).set(eI), nI = eI.length, AI
      }
      let AI = II.length,
        XI = LI(AI, 1) >>> 0;
      const aI = hI();
      let KI = 0;
      for (; KI < AI; KI++) {
        const LI = II.charCodeAt(KI);
        if (LI > 127) break;
        aI[XI + KI] = LI
      }
      if (KI !== AI) {
        0 !== KI && (II = II.slice(KI)), XI = eI(XI, AI, AI = KI + 3 * II.length, 1) >>> 0;
        const LI = hI().subarray(XI + KI, XI + AI);
        KI += sI.encodeInto(II, LI).written, XI = eI(XI, AI, KI, 1) >>> 0
      }
      return nI = KI, XI
    }

    function CI(II) {
      const LI = function(II) {
        return pI[II]
      }(II);
      return function(II) {
        II < 1028 || (pI[II] = zI, zI = II)
      }(II), LI
    }
    let wI = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    wI.decode();
    const mI = 2146435072;
    let UI = 0;
    const sI = new TextEncoder;
    "encodeInto" in sI || (sI.encodeInto = function(II, LI) {
      const eI = sI.encode(II);
      return LI.set(eI), {
        read: II.length,
        written: eI.length
      }
    });
    let WI, FI, lI, nI = 0;

    function DI(II, LI) {
      return FI = II, lI = II.exports, WI = LI, cI = null, BI = null, lI.cNOq(), lI
    }

    function OI(II) {
      if (void 0 !== lI) return lI;
      void 0 !== II && (Object.getPrototypeOf(II) === Object.prototype ? ({
        module: II
      } = II) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const LI = GI();
      II instanceof WebAssembly.Module || (II = new WebAssembly.Module(II));
      return DI(new WebAssembly.Instance(II, LI), II)
    }
    async function MI(II) {
      if (void 0 !== lI) return lI;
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
      return DI(eI, AI)
    }

    function NI() {
      lI = void 0, FI = void 0, cI = null, BI = null, pI = new Array(1024).fill(void 0), pI.push(void 0, null, !0, !1), zI = pI.length, uI++, HI = yI((II => lI.JSgT(II, 1)))
    }
    var ZI = eI(3263),
      jI = eI(10110);
    class QI extends Error {
      stage;
      constructor(II, LI) {
        super((0, ZI.w)(II, LI), {
          cause: LI
        }), this.name = "BloxdReplayWasmError", this.stage = II
      }
    }
    let iI = null,
      VI = null,
      EI = Promise.resolve(),
      xI = 0,
      YI = null,
      rI = null;

    function RI() {
      if (rI) return Promise.reject(rI);
      if (VI) return VI;
      const II = xI,
        LI = EI,
        XI = (async () => {
          let XI;
          await LI, iI ??= (0, ZI.z)(new eI.U(eI(65397)), (0, jI.b)("bloxd_wasm_replay", "optional"));
          try {
            XI = await iI
          } catch (aI) {
            throw iI = null, new QI((0, ZI.B)(aI), aI)
          }
          if (II !== xI) throw new QI("instantiate", new Error("unloaded while loading"));
          try {
            await MI({
              module_or_path: XI
            })
          } catch (aI) {
            throw NI(), new QI("instantiate", aI)
          }
          if (II !== xI) throw NI(), new QI("instantiate", new Error("unloaded while loading"));
          return YI = fI(), AI
        })();
      return VI = XI, EI = XI.catch((() => {})), XI.catch((() => {
        VI === XI && (VI = null)
      })), XI
    }

    function qI() {
      rI || PI()
    }

    function tI() {
      return YI?.buffer.byteLength ?? 0
    }

    function gI(II) {
      return rI || (rI = new QI("call", II), PI()), rI
    }

    function PI() {
      xI++, NI(), VI = null, YI = null
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);