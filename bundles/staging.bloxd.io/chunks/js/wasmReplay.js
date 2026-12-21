export const id = 91;
export const ids = [91];
export const modules = {
  64448: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/bloxd_wasm_replay_bg.d03115834f7c315b6e41.wasm"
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
  },
  64440: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      BloxdReplayWasmError: () => xE,
      loadReplayModule: () => VE,
      markReplayTrapped: () => rE,
      replayMemoryBytes: () => kE,
      unloadReplayModule: () => YE
    });
    var uE = {};
    XE.r(uE), XE.d(uE, {
      mXE: () => OE,
      Zc: () => KE,
      BE: () => pE,
      default: () => fE,
      initSync: () => BE,
      Nu: () => lE,
      HEE: () => UE,
      XXE: () => DE
    });
    class OE {
      __destroy_into_raw() {
        this.__wbg_generation !== CE && cE("mXE");
        const EE = this.__wbg_ptr;
        return this.__wbg_ptr = 0, LE.unregister(this), EE
      }
      free() {
        if (this.__wbg_generation !== CE) return void(this.__wbg_ptr = 0);
        const EE = this.__destroy_into_raw();
        iE.gHW5(EE, 0)
      }
      pXE(EE, mE, XE, uE, OE, pE) {
        this.__wbg_generation !== CE && cE("mXE"), iE.sM3y(this.__wbg_ptr, EE, mE, XE, uE, OE, pE)
      }
      close() {
        this.__wbg_generation !== CE && cE("mXE"), iE.xNI8(this.__wbg_ptr)
      }
      crop(EE, mE) {
        this.__wbg_generation !== CE && cE("mXE"), iE.uc9q(this.__wbg_ptr, EE, mE)
      }
      DXE(EE, mE) {
        this.__wbg_generation !== CE && cE("mXE"), iE.z5Ki(this.__wbg_ptr, EE, mE)
      }
      CXE() {
        this.__wbg_generation !== CE && cE("mXE");
        return iE.T1Qi(this.__wbg_ptr) >>> 0
      }
      qXE() {
        this.__wbg_generation !== CE && cE("mXE");
        return iE.MDO4(this.__wbg_ptr) >>> 0
      }
      IXE() {
        this.__wbg_generation !== CE && cE("mXE");
        return iE.xHX0(this.__wbg_ptr) >>> 0
      }
      cXE() {
        this.__wbg_generation !== CE && cE("mXE");
        return iE.R8Lf(this.__wbg_ptr) >>> 0
      }
      UXE(EE, mE) {
        this.__wbg_generation !== CE && cE("mXE"), iE.QfuK(this.__wbg_ptr, EE, mE)
      }
      constructor() {
        const EE = iE.Dc4a();
        return this.__wbg_ptr = EE, this.__wbg_generation = CE, LE.register(this, this.__wbg_ptr, this), this
      }
      open() {
        this.__wbg_generation !== CE && cE("mXE"), iE.lkJM(this.__wbg_ptr)
      }
      amE() {
        this.__wbg_generation !== CE && cE("mXE");
        return iE.ZPDA(this.__wbg_ptr) >>> 0
      }
      pause() {
        this.__wbg_generation !== CE && cE("mXE"), iE.I4tS(this.__wbg_ptr)
      }
      play() {
        this.__wbg_generation !== CE && cE("mXE"), iE.Y2RW(this.__wbg_ptr)
      }
      save() {
        this.__wbg_generation !== CE && cE("mXE");
        return iE.sJUU(this.__wbg_ptr) >>> 0
      }
      LXE() {
        this.__wbg_generation !== CE && cE("mXE"), iE.hzJd(this.__wbg_ptr)
      }
      seek(EE, mE) {
        this.__wbg_generation !== CE && cE("mXE"), iE.d4B3(this.__wbg_ptr, EE, mE)
      }
      eXE(EE) {
        this.__wbg_generation !== CE && cE("mXE"), iE.Hngs(this.__wbg_ptr, EE)
      }
      uXE(EE) {
        this.__wbg_generation !== CE && cE("mXE");
        const mE = yE(EE, iE.uHrL, iE.jUqQ),
          XE = sE;
        iE.rJwq(this.__wbg_ptr, mE, XE)
      }
      lXE(EE, mE) {
        this.__wbg_generation !== CE && cE("mXE");
        const XE = function(EE, mE) {
            const XE = mE(8 * EE.length, 8) >>> 0;
            return function() {
              null !== eE && 0 !== eE.byteLength || (eE = new Float64Array(iE.memory.buffer));
              return eE
            }().set(EE, XE / 8), sE = EE.length, XE
          }(mE, iE.uHrL),
          uE = sE;
        iE.NSBQ(this.__wbg_ptr, EE, XE, uE)
      }
      OXE(EE, mE) {
        this.__wbg_generation !== CE && cE("mXE"), iE.SPHz(this.__wbg_ptr, EE, mE)
      }
      MXE(EE) {
        this.__wbg_generation !== CE && cE("mXE"), iE.UTgb(this.__wbg_ptr, EE)
      }
      stage(EE) {
        this.__wbg_generation !== CE && cE("mXE");
        return iE.bRI0(this.__wbg_ptr, EE) >>> 0
      }
      step(EE, mE) {
        this.__wbg_generation !== CE && cE("mXE");
        return iE.vO3Q(this.__wbg_ptr, EE, mE) >>> 0
      }
    }

    function pE(EE, mE) {
      const XE = yE(EE, iE.uHrL, iE.jUqQ),
        uE = sE,
        OE = iE.ZB0m(XE, uE, mE);
      if (OE[1]) throw bE(OE[0])
    }

    function lE() {
      iE.ERxo()
    }

    function UE() {
      return iE.tPuO() >>> 0
    }

    function DE() {
      return bE(iE.OIgk())
    }

    function qE() {
      return {
        __proto__: null,
        BWtV: {
          __proto__: null,
          T02z: function(EE, mE) {
            return ME(Error(AE(EE, mE)))
          },
          iuzk: function() {
            return ME(iE.memory)
          },
          FYZn: function(EE, mE) {
            throw new Error(AE(EE, mE))
          },
          Crmu: function(EE, mE) {
            console.error(AE(EE, mE))
          },
          nILc: function() {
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
        mE === CE && void 0 !== iE && EE(XE)
      }))
    }

    function cE(EE) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_replay's ${EE} was used after its instance was recycled (__wbg_reset)`)
    }
    let LE = IE((EE => iE.gHW5(EE, 1)));

    function ME(EE) {
      TE === JE.length && JE.push(JE.length + 1);
      const mE = TE;
      return TE = JE[mE], JE[mE] = EE, mE
    }
    let eE = null;

    function AE(EE, mE) {
      return function(EE, mE) {
        jE += mE, jE >= hE && (HE = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), HE.decode(), jE = mE);
        return HE.decode(oE().subarray(EE, EE + mE))
      }(EE >>> 0, mE)
    }
    let PE = null;

    function oE() {
      return null !== PE && 0 !== PE.byteLength || (PE = new Uint8Array(iE.memory.buffer)), PE
    }
    let JE = new Array(1024).fill(void 0);
    JE.push(void 0, null, !0, !1);
    let TE = JE.length;

    function yE(EE, mE, XE) {
      if (void 0 === XE) {
        const XE = zE.encode(EE),
          uE = mE(XE.length, 1) >>> 0;
        return oE().subarray(uE, uE + XE.length).set(XE), sE = XE.length, uE
      }
      let uE = EE.length,
        OE = mE(uE, 1) >>> 0;
      const pE = oE();
      let lE = 0;
      for (; lE < uE; lE++) {
        const mE = EE.charCodeAt(lE);
        if (mE > 127) break;
        pE[OE + lE] = mE
      }
      if (lE !== uE) {
        0 !== lE && (EE = EE.slice(lE)), OE = XE(OE, uE, uE = lE + 3 * EE.length, 1) >>> 0;
        const mE = oE().subarray(OE + lE, OE + uE);
        lE += zE.encodeInto(EE, mE).written, OE = XE(OE, uE, lE, 1) >>> 0
      }
      return sE = lE, OE
    }

    function bE(EE) {
      const mE = function(EE) {
        return JE[EE]
      }(EE);
      return function(EE) {
        EE < 1028 || (JE[EE] = TE, TE = EE)
      }(EE), mE
    }
    let HE = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    HE.decode();
    const hE = 2146435072;
    let jE = 0;
    const zE = new TextEncoder;
    "encodeInto" in zE || (zE.encodeInto = function(EE, mE) {
      const XE = zE.encode(EE);
      return mE.set(XE), {
        read: EE.length,
        written: XE.length
      }
    });
    let QE, SE, iE, sE = 0;

    function RE(EE, mE) {
      return SE = EE, iE = EE.exports, QE = mE, eE = null, PE = null, iE.h1h8(), iE
    }

    function BE(EE) {
      if (void 0 !== iE) return iE;
      void 0 !== EE && (Object.getPrototypeOf(EE) === Object.prototype ? ({
        module: EE
      } = EE) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const mE = qE();
      EE instanceof WebAssembly.Module || (EE = new WebAssembly.Module(EE));
      return RE(new WebAssembly.Instance(EE, mE), EE)
    }
    async function fE(EE) {
      if (void 0 !== iE) return iE;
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
      return RE(XE, uE)
    }

    function KE() {
      iE = void 0, SE = void 0, eE = null, PE = null, JE = new Array(1024).fill(void 0), JE.push(void 0, null, !0, !1), TE = JE.length, CE++, LE = IE((EE => iE.gHW5(EE, 1)))
    }
    var gE = XE(3375),
      WE = XE(10102);
    class xE extends Error {
      stage;
      constructor(EE, mE) {
        super((0, gE.z)(EE, mE), {
          cause: mE
        }), this.name = "BloxdReplayWasmError", this.stage = EE
      }
    }
    let NE = null,
      FE = null,
      wE = Promise.resolve(),
      GE = 0,
      vE = null,
      nE = null;

    function VE() {
      if (nE) return Promise.reject(nE);
      if (FE) return FE;
      const EE = GE,
        mE = wE,
        OE = (async () => {
          let OE;
          await mE, NE ??= (0, gE.B)(new XE.U(XE(64448)), (0, WE.d)("bloxd_wasm_replay", "optional"));
          try {
            OE = await NE
          } catch (pE) {
            throw NE = null, new xE((0, gE.J)(pE), pE)
          }
          if (EE !== GE) throw new xE("instantiate", new Error("unloaded while loading"));
          try {
            await fE({
              module_or_path: OE
            })
          } catch (pE) {
            throw KE(), new xE("instantiate", pE)
          }
          if (EE !== GE) throw KE(), new xE("instantiate", new Error("unloaded while loading"));
          return vE = DE(), uE
        })();
      return FE = OE, wE = OE.catch((() => {})), OE.catch((() => {
        FE === OE && (FE = null)
      })), OE
    }

    function YE() {
      nE || ZE()
    }

    function kE() {
      return vE?.buffer.byteLength ?? 0
    }

    function rE(EE) {
      return nE || (nE = new xE("call", EE), ZE()), nE
    }

    function ZE() {
      GE++, KE(), FE = null, vE = null
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);