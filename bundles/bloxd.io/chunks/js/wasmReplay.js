export const id = 93;
export const ids = [93];
export const modules = {
  66248: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/bloxd_wasm_replay_bg.1c814184604976a2ec79.wasm"
  },
  11092: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => TD
    });
    var cD = aD(4148);
    const mD = {
      bloxd_wasm: () => "4adc6065524a0f9df2e30f3527c378babb19cd1a55bb2a16c74d01fc36467b93",
      bloxd_wasm_client: () => "fc9ba608b47dc766dcd569af78dea02115fea001a561ce9ecc370f28482c7670",
      bloxd_wasm_workers: () => "78a1a921fbf02f1f055c1b9ffad64f03ff57dd5503cb92b2030b5a5b71c7fc39",
      bloxd_wasm_models: () => "f02f6efefe166b105b14703bc7b7121c17e2a0e3551a75baccedfbde36821347",
      bloxd_wasm_webgpu: () => "6f5a16d000d186a166ebd6d9055ef9c9a044e81fdf498c454b247c1ad6547bd6",
      bloxd_wasm_webgl: () => "562bbed69e78db26a6e11349dcb7d655ac377f432065dcf4ad75e3102ed36136",
      bloxd_wasm_webgl1: () => "36160bac5cb3b628d835195cbadb8136c32c40f23b5becd3ed6d0f3cec97e9ba",
      bloxd_wasm_replay: () => "a2b1f67a47e2d1146eb05ca44923cb8fbeb26b11472f786f45967e92786f5120",
      bloxd_wasm_recorder: () => "046ccdd3271a25b186df344e1976c24478a9ef764dda1ab30916da3019f83c1f",
      bloxd_wasm_anim: () => "8c71bf769aae552c30a42bbab819ce38da539fa97e11dd9535d2ad133dbd28b7",
      bloxd_wasm_textures: () => "f894455c37ed3aac8f9cfc24d48b3d8adf68986133173e80e4e94f457ceea79c",
      bloxd_wasm_shader_pack: () => "347d37600f35091f39375138d14b5bcbd4ec1f3cc6a6c26637a0010fc06197d2"
    };
    var kD = aD(8279);

    function TD(DD, ED) {
      const aD = Object.prototype.hasOwnProperty.call(mD, DD) ? mD[DD]() : void 0;
      if (void 0 !== aD) return {
        sha256: aD,
        onMismatch: () => {
          (0, kD.o)(DD, ED)
        },
        onReloaded: () => {
          (0, kD.o)(DD, "reload")
        }
      };
      throw new cD.g(`${DD} has no release digest, so this build refuses it`)
    }
  },
  66245: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      BloxdReplayWasmError: () => oD,
      loadReplayModule: () => hD,
      markReplayTrapped: () => pD,
      replayMemoryBytes: () => UD,
      unloadReplayModule: () => YD
    });
    var cD = {};
    aD.r(cD), aD.d(cD, {
      VED: () => mD,
      Oy: () => JD,
      FD: () => kD,
      default: () => BD,
      initSync: () => qD,
      HD: () => TD,
      o_: () => vD,
      eED: () => nD
    });
    class mD {
      __destroy_into_raw() {
        this.__wbg_generation !== ID && yD("VED");
        const DD = this.__wbg_ptr;
        return this.__wbg_ptr = 0, SD.unregister(this), DD
      }
      free() {
        if (this.__wbg_generation !== ID) return void(this.__wbg_ptr = 0);
        const DD = this.__destroy_into_raw();
        HD.edn0(DD, 0)
      }
      wED(DD, ED, aD, cD, mD, kD) {
        this.__wbg_generation !== ID && yD("VED"), HD.xtZG(this.__wbg_ptr, DD, ED, aD, cD, mD, kD)
      }
      close() {
        this.__wbg_generation !== ID && yD("VED"), HD.wS05(this.__wbg_ptr)
      }
      crop(DD, ED) {
        this.__wbg_generation !== ID && yD("VED"), HD.Jh29(this.__wbg_ptr, DD, ED)
      }
      NED(DD, ED) {
        this.__wbg_generation !== ID && yD("VED"), HD.e3s2(this.__wbg_ptr, DD, ED)
      }
      tED() {
        this.__wbg_generation !== ID && yD("VED");
        return HD.MXFv(this.__wbg_ptr) >>> 0
      }
      GED() {
        this.__wbg_generation !== ID && yD("VED");
        return HD.w4N4(this.__wbg_ptr) >>> 0
      }
      KED() {
        this.__wbg_generation !== ID && yD("VED");
        return HD.hlnl(this.__wbg_ptr) >>> 0
      }
      QED() {
        this.__wbg_generation !== ID && yD("VED");
        return HD.i7V9(this.__wbg_ptr) >>> 0
      }
      PED(DD, ED) {
        this.__wbg_generation !== ID && yD("VED"), HD.XUXu(this.__wbg_ptr, DD, ED)
      }
      constructor() {
        const DD = HD.fQro();
        return this.__wbg_ptr = DD, this.__wbg_generation = ID, SD.register(this, this.__wbg_ptr, this), this
      }
      open() {
        this.__wbg_generation !== ID && yD("VED"), HD.Bakt(this.__wbg_ptr)
      }
      CED() {
        this.__wbg_generation !== ID && yD("VED");
        return HD.vITV(this.__wbg_ptr) >>> 0
      }
      pause() {
        this.__wbg_generation !== ID && yD("VED"), HD.RQH6(this.__wbg_ptr)
      }
      play() {
        this.__wbg_generation !== ID && yD("VED"), HD.uvsA(this.__wbg_ptr)
      }
      save() {
        this.__wbg_generation !== ID && yD("VED");
        return HD.PEMd(this.__wbg_ptr) >>> 0
      }
      rED() {
        this.__wbg_generation !== ID && yD("VED"), HD.OnwL(this.__wbg_ptr)
      }
      seek(DD, ED) {
        this.__wbg_generation !== ID && yD("VED"), HD.WqGY(this.__wbg_ptr, DD, ED)
      }
      JED(DD) {
        this.__wbg_generation !== ID && yD("VED"), HD.xin5(this.__wbg_ptr, DD)
      }
      bED(DD) {
        this.__wbg_generation !== ID && yD("VED");
        const ED = wD(DD, HD.QoIz, HD.CTYE),
          aD = QD;
        HD.UzKX(this.__wbg_ptr, ED, aD)
      }
      MED(DD, ED) {
        this.__wbg_generation !== ID && yD("VED");
        const aD = function(DD, ED) {
            const aD = ED(8 * DD.length, 8) >>> 0;
            return function() {
              null !== FD && 0 !== FD.byteLength || (FD = new Float64Array(HD.memory.buffer));
              return FD
            }().set(DD, aD / 8), QD = DD.length, aD
          }(ED, HD.QoIz),
          cD = QD;
        HD.kTbq(this.__wbg_ptr, DD, aD, cD)
      }
      WED(DD, ED) {
        this.__wbg_generation !== ID && yD("VED"), HD.FBlU(this.__wbg_ptr, DD, ED)
      }
      qED(DD) {
        this.__wbg_generation !== ID && yD("VED"), HD.LBlr(this.__wbg_ptr, DD)
      }
      stage(DD) {
        this.__wbg_generation !== ID && yD("VED");
        return HD.nqGD(this.__wbg_ptr, DD) >>> 0
      }
      step(DD, ED) {
        this.__wbg_generation !== ID && yD("VED");
        return HD.WtjR(this.__wbg_ptr, DD, ED) >>> 0
      }
    }

    function kD(DD, ED) {
      const aD = wD(DD, HD.QoIz, HD.CTYE),
        cD = QD,
        mD = HD.NEHk(aD, cD, ED);
      if (mD[1]) throw MD(mD[0])
    }

    function TD() {
      HD.K49P()
    }

    function vD() {
      return HD.mQdG() >>> 0
    }

    function nD() {
      return MD(HD.qE4F())
    }

    function sD() {
      return {
        __proto__: null,
        o3lP: {
          __proto__: null,
          woai: function(DD, ED) {
            return CD(Error(jD(DD, ED)))
          },
          PvFm: function() {
            return CD(HD.memory)
          },
          nGJo: function(DD, ED) {
            throw new Error(jD(DD, ED))
          },
          BKPE: function(DD, ED) {
            console.error(jD(DD, ED))
          },
          BTnq: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (mD.prototype[Symbol.dispose] = mD.prototype.free);
    let ID = 0;

    function uD(DD) {
      if ("undefined" === typeof FinalizationRegistry) return {
        register: () => {},
        unregister: () => {}
      };
      const ED = ID;
      return new FinalizationRegistry((aD => {
        ED === ID && void 0 !== HD && DD(aD)
      }))
    }

    function yD(DD) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_replay's ${DD} was used after its instance was recycled (__wbg_reset)`)
    }
    let SD = uD((DD => HD.edn0(DD, 1)));

    function CD(DD) {
      WD === bD.length && bD.push(bD.length + 1);
      const ED = WD;
      return WD = bD[ED], bD[ED] = DD, ED
    }
    let FD = null;

    function jD(DD, ED) {
      return function(DD, ED) {
        ND += ED, ND >= PD && (AD = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), AD.decode(), ND = ED);
        return AD.decode(eD().subarray(DD, DD + ED))
      }(DD >>> 0, ED)
    }
    let VD = null;

    function eD() {
      return null !== VD && 0 !== VD.byteLength || (VD = new Uint8Array(HD.memory.buffer)), VD
    }
    let bD = new Array(1024).fill(void 0);
    bD.push(void 0, null, !0, !1);
    let WD = bD.length;

    function wD(DD, ED, aD) {
      if (void 0 === aD) {
        const aD = GD.encode(DD),
          cD = ED(aD.length, 1) >>> 0;
        return eD().subarray(cD, cD + aD.length).set(aD), QD = aD.length, cD
      }
      let cD = DD.length,
        mD = ED(cD, 1) >>> 0;
      const kD = eD();
      let TD = 0;
      for (; TD < cD; TD++) {
        const ED = DD.charCodeAt(TD);
        if (ED > 127) break;
        kD[mD + TD] = ED
      }
      if (TD !== cD) {
        0 !== TD && (DD = DD.slice(TD)), mD = aD(mD, cD, cD = TD + 3 * DD.length, 1) >>> 0;
        const ED = eD().subarray(mD + TD, mD + cD);
        TD += GD.encodeInto(DD, ED).written, mD = aD(mD, cD, TD, 1) >>> 0
      }
      return QD = TD, mD
    }

    function MD(DD) {
      const ED = function(DD) {
        return bD[DD]
      }(DD);
      return function(DD) {
        DD < 1028 || (bD[DD] = WD, WD = DD)
      }(DD), ED
    }
    let AD = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    AD.decode();
    const PD = 2146435072;
    let ND = 0;
    const GD = new TextEncoder;
    "encodeInto" in GD || (GD.encodeInto = function(DD, ED) {
      const aD = GD.encode(DD);
      return ED.set(aD), {
        read: DD.length,
        written: aD.length
      }
    });
    let tD, KD, HD, QD = 0;

    function rD(DD, ED) {
      return KD = DD, HD = DD.exports, tD = ED, FD = null, VD = null, HD.bCIn(), HD
    }

    function qD(DD) {
      if (void 0 !== HD) return HD;
      void 0 !== DD && (Object.getPrototypeOf(DD) === Object.prototype ? ({
        module: DD
      } = DD) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const ED = sD();
      DD instanceof WebAssembly.Module || (DD = new WebAssembly.Module(DD));
      return rD(new WebAssembly.Instance(DD, ED), DD)
    }
    async function BD(DD) {
      if (void 0 !== HD) return HD;
      void 0 !== DD && (Object.getPrototypeOf(DD) === Object.prototype ? ({
        module_or_path: DD
      } = DD) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const ED = sD();
      ("string" === typeof DD || "function" === typeof Request && DD instanceof Request || "function" === typeof URL && DD instanceof URL) && (DD = fetch(DD));
      const {
        instance: aD,
        module: cD
      } = await async function(DD, ED) {
        if ("function" === typeof Response && DD instanceof Response) {
          if (!DD.ok) throw new Error(`failed to fetch Wasm: ${DD.status} ${DD.statusText} fetching '${DD.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(DD, ED)
          } catch (aD) {
            if (! function(DD) {
                switch (DD) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(DD.type) || "application/wasm" === DD.headers.get("Content-Type")) throw aD;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", aD)
          }
          const cD = await DD.arrayBuffer();
          return await WebAssembly.instantiate(cD, ED)
        } {
          const aD = await WebAssembly.instantiate(DD, ED);
          return aD instanceof WebAssembly.Instance ? {
            instance: aD,
            module: DD
          } : aD
        }
      }(await DD, ED);
      return rD(aD, cD)
    }

    function JD() {
      HD = void 0, KD = void 0, FD = null, VD = null, bD = new Array(1024).fill(void 0), bD.push(void 0, null, !0, !1), WD = bD.length, ID++, SD = uD((DD => HD.edn0(DD, 1)))
    }
    var RD = aD(4148),
      XD = aD(11092);
    class oD extends Error {
      stage;
      constructor(DD, ED) {
        super((0, RD.x)(DD, ED), {
          cause: ED
        }), this.name = "BloxdReplayWasmError", this.stage = DD
      }
    }
    let LD = null,
      xD = null,
      iD = Promise.resolve(),
      zD = 0,
      fD = null,
      lD = null;

    function hD() {
      if (lD) return Promise.reject(lD);
      if (xD) return xD;
      const DD = zD,
        ED = iD,
        mD = (async () => {
          let mD;
          await ED, LD ??= (0, RD.B)(new aD.U(aD(66248)), (0, XD.b)("bloxd_wasm_replay", "optional"));
          try {
            mD = await LD
          } catch (kD) {
            throw LD = null, new oD((0, RD.G)(kD), kD)
          }
          if (DD !== zD) throw new oD("instantiate", new Error("unloaded while loading"));
          try {
            await BD({
              module_or_path: mD
            })
          } catch (kD) {
            throw JD(), new oD("instantiate", kD)
          }
          if (DD !== zD) throw JD(), new oD("instantiate", new Error("unloaded while loading"));
          return fD = nD(), cD
        })();
      return xD = mD, iD = mD.catch((() => {})), mD.catch((() => {
        xD === mD && (xD = null)
      })), mD
    }

    function YD() {
      lD || gD()
    }

    function UD() {
      return fD?.buffer.byteLength ?? 0
    }

    function pD(DD) {
      return lD || (lD = new oD("call", DD), gD()), lD
    }

    function gD() {
      zD++, JD(), xD = null, fD = null
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);