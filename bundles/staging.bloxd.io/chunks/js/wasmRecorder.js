export const id = 90;
export const ids = [90];
export const modules = {
  64438: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/bloxd_wasm_recorder_bg.752a908ea44dbceced90.wasm"
  },
  64431: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      BloxdRecorderWasmError: () => WE,
      RECORDER_MODULE_ID: () => gE,
      loadRecorderModule: () => FE,
      markRecorderTrapped: () => GE,
      prefetchRecorderModule: () => wE,
      recorderMemoryBytes: () => nE,
      unloadRecorderModule: () => vE
    });
    var uE = {};
    XE.r(uE), XE.d(uE, {
      dmE: () => OE,
      Zc: () => BE,
      BE: () => pE,
      default: () => RE,
      initSync: () => sE,
      Nu: () => lE,
      HEE: () => UE,
      rmE: () => DE
    });
    class OE {
      __destroy_into_raw() {
        this.__wbg_generation !== CE && cE("dmE");
        const EE = this.__wbg_ptr;
        return this.__wbg_ptr = 0, LE.unregister(this), EE
      }
      free() {
        if (this.__wbg_generation !== CE) return void(this.__wbg_ptr = 0);
        const EE = this.__destroy_into_raw();
        QE.hVmK(EE, 0)
      }
      busy() {
        this.__wbg_generation !== CE && cE("dmE");
        return 0 !== QE.iZ7e(this.__wbg_ptr)
      }
      command(EE, mE) {
        this.__wbg_generation !== CE && cE("dmE");
        return 0 !== QE.Ig0t(this.__wbg_ptr, EE, mE)
      }
      ZmE(EE) {
        this.__wbg_generation !== CE && cE("dmE");
        return QE.jMTk(this.__wbg_ptr, EE) >>> 0
      }
      kmE() {
        this.__wbg_generation !== CE && cE("dmE"), QE.vhvu(this.__wbg_ptr)
      }
      YmE() {
        this.__wbg_generation !== CE && cE("dmE");
        return QE.igxn(this.__wbg_ptr) >>> 0
      }
      VmE() {
        this.__wbg_generation !== CE && cE("dmE");
        return QE.SREO(this.__wbg_ptr)
      }
      tmE() {
        this.__wbg_generation !== CE && cE("dmE");
        return QE.QGPm(this.__wbg_ptr) >>> 0
      }
      EXE() {
        this.__wbg_generation !== CE && cE("dmE");
        return QE.FhrS(this.__wbg_ptr) >>> 0
      }
      feed(EE) {
        this.__wbg_generation !== CE && cE("dmE");
        return QE.JGbk(this.__wbg_ptr, EE) >>> 0
      }
      constructor() {
        const EE = QE.ttZi();
        return this.__wbg_ptr = EE, this.__wbg_generation = CE, LE.register(this, this.__wbg_ptr, this), this
      }
      amE() {
        this.__wbg_generation !== CE && cE("dmE");
        return QE.fWDU(this.__wbg_ptr) >>> 0
      }
      WXE() {
        this.__wbg_generation !== CE && cE("dmE");
        return QE.FHJY(this.__wbg_ptr) >>> 0
      }
      nmE(EE, mE, XE) {
        this.__wbg_generation !== CE && cE("dmE");
        return 0 !== QE.lMIg(this.__wbg_ptr, EE, mE, XE)
      }
      stage(EE) {
        this.__wbg_generation !== CE && cE("dmE");
        return QE.OWSt(this.__wbg_ptr, EE) >>> 0
      }
      step() {
        this.__wbg_generation !== CE && cE("dmE");
        return QE.aLdC(this.__wbg_ptr) >>> 0
      }
    }

    function pE(EE, mE) {
      const XE = function(EE, mE, XE) {
          if (void 0 === XE) {
            const XE = hE.encode(EE),
              uE = mE(XE.length, 1) >>> 0;
            return PE().subarray(uE, uE + XE.length).set(XE), SE = XE.length, uE
          }
          let uE = EE.length,
            OE = mE(uE, 1) >>> 0;
          const pE = PE();
          let lE = 0;
          for (; lE < uE; lE++) {
            const mE = EE.charCodeAt(lE);
            if (mE > 127) break;
            pE[OE + lE] = mE
          }
          if (lE !== uE) {
            0 !== lE && (EE = EE.slice(lE)), OE = XE(OE, uE, uE = lE + 3 * EE.length, 1) >>> 0;
            const mE = PE().subarray(OE + lE, OE + uE);
            lE += hE.encodeInto(EE, mE).written, OE = XE(OE, uE, lE, 1) >>> 0
          }
          return SE = lE, OE
        }(EE, QE.BAHn, QE.opZT),
        uE = SE,
        OE = QE.vLsx(XE, uE, mE);
      if (OE[1]) throw TE(OE[0])
    }

    function lE() {
      QE.rBV7()
    }

    function UE() {
      return QE.RqpH() >>> 0
    }

    function DE() {
      return TE(QE.zLO1())
    }

    function qE() {
      return {
        __proto__: null,
        FbFM: {
          __proto__: null,
          IYy0: function(EE, mE) {
            return ME(Error(eE(EE, mE)))
          },
          fSR3: function() {
            return ME(QE.memory)
          },
          rMec: function(EE, mE) {
            throw new Error(eE(EE, mE))
          },
          ByxK: function(EE, mE) {
            console.error(eE(EE, mE))
          },
          jqVL: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (OE.prototype[Symbol.dispose] = OE.prototype.free);
    let CE = 0;

    function IE(EE) {
      if ("undefined" === typeof FinalizationRegistry) return {
        register: () => {},
        unregister: () => {}
      };
      const mE = CE;
      return new FinalizationRegistry((XE => {
        mE === CE && void 0 !== QE && EE(XE)
      }))
    }

    function cE(EE) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_recorder's ${EE} was used after its instance was recycled (__wbg_reset)`)
    }
    let LE = IE((EE => QE.hVmK(EE, 1)));

    function ME(EE) {
      JE === oE.length && oE.push(oE.length + 1);
      const mE = JE;
      return JE = oE[mE], oE[mE] = EE, mE
    }

    function eE(EE, mE) {
      return function(EE, mE) {
        HE += mE, HE >= bE && (yE = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), yE.decode(), HE = mE);
        return yE.decode(PE().subarray(EE, EE + mE))
      }(EE >>> 0, mE)
    }
    let AE = null;

    function PE() {
      return null !== AE && 0 !== AE.byteLength || (AE = new Uint8Array(QE.memory.buffer)), AE
    }
    let oE = new Array(1024).fill(void 0);
    oE.push(void 0, null, !0, !1);
    let JE = oE.length;

    function TE(EE) {
      const mE = function(EE) {
        return oE[EE]
      }(EE);
      return function(EE) {
        EE < 1028 || (oE[EE] = JE, JE = EE)
      }(EE), mE
    }
    let yE = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    yE.decode();
    const bE = 2146435072;
    let HE = 0;
    const hE = new TextEncoder;
    "encodeInto" in hE || (hE.encodeInto = function(EE, mE) {
      const XE = hE.encode(EE);
      return mE.set(XE), {
        read: EE.length,
        written: XE.length
      }
    });
    let jE, zE, QE, SE = 0;

    function iE(EE, mE) {
      return zE = EE, QE = EE.exports, jE = mE, AE = null, QE.sipK(), QE
    }

    function sE(EE) {
      if (void 0 !== QE) return QE;
      void 0 !== EE && (Object.getPrototypeOf(EE) === Object.prototype ? ({
        module: EE
      } = EE) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const mE = qE();
      EE instanceof WebAssembly.Module || (EE = new WebAssembly.Module(EE));
      return iE(new WebAssembly.Instance(EE, mE), EE)
    }
    async function RE(EE) {
      if (void 0 !== QE) return QE;
      void 0 !== EE && (Object.getPrototypeOf(EE) === Object.prototype ? ({
        module_or_path: EE
      } = EE) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const mE = qE();
      ("string" === typeof EE || "function" === typeof Request && EE instanceof Request || "function" === typeof URL && EE instanceof URL) && (EE = fetch(EE));
      const {
        instance: XE,
        module: uE
      } = await async function(EE, mE) {
        if ("function" === typeof Response && EE instanceof Response) {
          if (!EE.ok) throw new Error(`failed to fetch Wasm: ${EE.status} ${EE.statusText} fetching '${EE.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(EE, mE)
          } catch (XE) {
            if (! function(EE) {
                switch (EE) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(EE.type) || "application/wasm" === EE.headers.get("Content-Type")) throw XE;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", XE)
          }
          const uE = await EE.arrayBuffer();
          return await WebAssembly.instantiate(uE, mE)
        } {
          const XE = await WebAssembly.instantiate(EE, mE);
          return XE instanceof WebAssembly.Instance ? {
            instance: XE,
            module: EE
          } : XE
        }
      }(await EE, mE);
      return iE(XE, uE)
    }

    function BE() {
      QE = void 0, zE = void 0, AE = null, oE = new Array(1024).fill(void 0), oE.push(void 0, null, !0, !1), JE = oE.length, CE++, LE = IE((EE => QE.hVmK(EE, 1)))
    }
    var fE = XE(3375),
      KE = XE(10102);
    const gE = 2;
    class WE extends Error {
      stage;
      constructor(EE, mE) {
        super((0, fE.z)(EE, mE), {
          cause: mE
        }), this.name = "BloxdRecorderWasmError", this.stage = EE
      }
    }
    let xE = null;
    const NE = function(EE) {
      let mE = null,
        XE = null,
        uE = null,
        OE = null;
      const pE = async () => {
        let XE = null;
        try {
          return XE = mE ??= (0, fE.B)(EE.url(), (0, KE.d)(EE.name, "optional")), await XE
        } catch (uE) {
          throw mE === XE && (mE = null), EE.error((0, fE.J)(uE), uE)
        }
      };
      return {
        load: () => {
          if (OE) return Promise.reject(OE);
          if (XE) return XE;
          const mE = (async () => {
            const mE = await pE();
            try {
              await EE.init(mE)
            } catch (XE) {
              throw EE.error("instantiate", XE)
            }
            return EE.bindings
          })();
          XE = mE, uE = mE;
          const lE = () => {
            uE === mE && (uE = null)
          };
          return mE.then(lE, (() => {
            lE(), XE === mE && (XE = null)
          })), mE
        },
        prefetch: async () => {
          OE || XE || await pE()
        },
        markTrapped: mE => (OE ??= EE.error("call", mE), OE),
        unload: () => {
          OE || !EE.reset || uE || (EE.reset(), XE = null)
        }
      }
    }({
      name: "bloxd_wasm_recorder",
      url: () => new XE.U(XE(64438)),
      init: async EE => {
        await RE({
          module_or_path: EE
        }), xE = DE()
      },
      bindings: uE,
      error: (EE, mE) => new WE(EE, mE),
      reset: () => {
        BE(), xE = null
      }
    });

    function FE() {
      return NE.load()
    }

    function wE() {
      return NE.prefetch()
    }

    function GE(EE) {
      return NE.markTrapped(EE)
    }

    function vE() {
      NE.unload()
    }

    function nE() {
      return xE?.buffer.byteLength ?? 0
    }
  },
  10102: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => lE
    });
    var uE = XE(3375);
    const OE = {
      bloxd_wasm: () => "8ab64c79998e3c98525adb952881b85b2701bfc7f5c347deadb1582a50be12e6",
      bloxd_wasm_client: () => "d0e1a3f2deeb3e3a92ac65d732d60a44357b361b54f97432c34aebbb13d1e54d",
      bloxd_wasm_workers: () => "ceb9bf04698174a2db7197ca1e70e01cc1a68e9102e02c9f0cb4182520883e5d",
      bloxd_wasm_models: () => "aa8ab38b7c41ed6278286976c851973bc1dad638d226ce0974319dc3c300b7a8",
      bloxd_wasm_webgpu: () => "c401bbddc6d462cc7836c0b54266651d5459a8040bfe3b375302019fd3e05464",
      bloxd_wasm_webgl: () => "8c7563d3717fa670490405d516eb56be4598f88dfdbb5010e2e76fd7d64148c7",
      bloxd_wasm_webgl1: () => "fdac81676394e1b2fbda5194c6ad97794481ea284e9aff2b7b923ca2e0376109",
      bloxd_wasm_replay: () => "a4b908ffd7f1b175046743967b33057d83fc068f2c4a7ad69349ddb7ef11e98f",
      bloxd_wasm_recorder: () => "ef589f967cfe224f0543b8baf22105b794c9e0c9010606369dc45268639e75bb",
      bloxd_wasm_anim: () => "eff941fa1e173d5055e6175b186cbac286759246731d719628e38f7503a2439e",
      bloxd_wasm_textures: () => "220e7859d45dad1ee377644a1525b9aad22de7d4e670d08194b2a9943ddefdfb",
      bloxd_wasm_shader_pack: () => "1747e0f7ea1510751652815afa1f59d663b9db6d7fa521d1b0e14c9097b8dfee"
    };
    var pE = XE(7630);

    function lE(EE, mE) {
      const XE = Object.prototype.hasOwnProperty.call(OE, EE) ? OE[EE]() : void 0;
      if (void 0 !== XE) return {
        sha256: XE,
        onMismatch: () => {
          (0, pE.m)(EE, mE)
        },
        onReloaded: () => {
          (0, pE.m)(EE, "reload")
        }
      };
      throw new uE.i(`${EE} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);