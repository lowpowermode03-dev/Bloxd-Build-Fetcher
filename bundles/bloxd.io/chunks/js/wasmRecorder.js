export const id = 92;
export const ids = [92];
export const modules = {
  66240: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/bloxd_wasm_recorder_bg.e8c7f0dfad87e5baea6c.wasm"
  },
  66231: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      BloxdRecorderWasmError: () => XD,
      RECORDER_MODULE_ID: () => RD,
      loadRecorderModule: () => xD,
      markRecorderTrapped: () => zD,
      prefetchRecorderModule: () => iD,
      recorderMemoryBytes: () => lD,
      unloadRecorderModule: () => fD
    });
    var cD = {};
    aD.r(cD), aD.d(cD, {
      SED: () => mD,
      Oy: () => qD,
      FD: () => kD,
      default: () => rD,
      initSync: () => QD,
      HD: () => TD,
      o_: () => vD,
      uED: () => nD
    });
    class mD {
      __destroy_into_raw() {
        this.__wbg_generation !== ID && yD("SED");
        const DD = this.__wbg_ptr;
        return this.__wbg_ptr = 0, SD.unregister(this), DD
      }
      free() {
        if (this.__wbg_generation !== ID) return void(this.__wbg_ptr = 0);
        const DD = this.__destroy_into_raw();
        tD.FG1z(DD, 0)
      }
      busy() {
        this.__wbg_generation !== ID && yD("SED");
        return 0 !== tD.zAiM(this.__wbg_ptr)
      }
      command(DD, ED) {
        this.__wbg_generation !== ID && yD("SED");
        return 0 !== tD.Eqdw(this.__wbg_ptr, DD, ED)
      }
      yED(DD) {
        this.__wbg_generation !== ID && yD("SED");
        return tD.Koec(this.__wbg_ptr, DD) >>> 0
      }
      IED() {
        this.__wbg_generation !== ID && yD("SED"), tD.O4k1(this.__wbg_ptr)
      }
      sED() {
        this.__wbg_generation !== ID && yD("SED");
        return tD.eBqA(this.__wbg_ptr) >>> 0
      }
      nED() {
        this.__wbg_generation !== ID && yD("SED");
        return tD.eu9F(this.__wbg_ptr)
      }
      FED() {
        this.__wbg_generation !== ID && yD("SED");
        return tD.UQOJ(this.__wbg_ptr) >>> 0
      }
      jED() {
        this.__wbg_generation !== ID && yD("SED");
        return tD.JIhJ(this.__wbg_ptr) >>> 0
      }
      feed(DD) {
        this.__wbg_generation !== ID && yD("SED");
        return tD.M1Oo(this.__wbg_ptr, DD) >>> 0
      }
      constructor() {
        const DD = tD.lXqL();
        return this.__wbg_ptr = DD, this.__wbg_generation = ID, SD.register(this, this.__wbg_ptr, this), this
      }
      CED() {
        this.__wbg_generation !== ID && yD("SED");
        return tD.Zh05(this.__wbg_ptr) >>> 0
      }
      EaD() {
        this.__wbg_generation !== ID && yD("SED");
        return tD.xKxZ(this.__wbg_ptr) >>> 0
      }
      vED(DD, ED, aD) {
        this.__wbg_generation !== ID && yD("SED");
        return 0 !== tD.zqAM(this.__wbg_ptr, DD, ED, aD)
      }
      stage(DD) {
        this.__wbg_generation !== ID && yD("SED");
        return tD.bHBq(this.__wbg_ptr, DD) >>> 0
      }
      step() {
        this.__wbg_generation !== ID && yD("SED");
        return tD.zc7c(this.__wbg_ptr) >>> 0
      }
    }

    function kD(DD, ED) {
      const aD = function(DD, ED, aD) {
          if (void 0 === aD) {
            const aD = PD.encode(DD),
              cD = ED(aD.length, 1) >>> 0;
            return VD().subarray(cD, cD + aD.length).set(aD), KD = aD.length, cD
          }
          let cD = DD.length,
            mD = ED(cD, 1) >>> 0;
          const kD = VD();
          let TD = 0;
          for (; TD < cD; TD++) {
            const ED = DD.charCodeAt(TD);
            if (ED > 127) break;
            kD[mD + TD] = ED
          }
          if (TD !== cD) {
            0 !== TD && (DD = DD.slice(TD)), mD = aD(mD, cD, cD = TD + 3 * DD.length, 1) >>> 0;
            const ED = VD().subarray(mD + TD, mD + cD);
            TD += PD.encodeInto(DD, ED).written, mD = aD(mD, cD, TD, 1) >>> 0
          }
          return KD = TD, mD
        }(DD, tD.mmmg, tD.Zs52),
        cD = KD,
        mD = tD.qm3K(aD, cD, ED);
      if (mD[1]) throw WD(mD[0])
    }

    function TD() {
      tD.rt2K()
    }

    function vD() {
      return tD.yLWp() >>> 0
    }

    function nD() {
      return WD(tD.PiFR())
    }

    function sD() {
      return {
        __proto__: null,
        QJPV: {
          __proto__: null,
          cuzb: function(DD, ED) {
            return CD(Error(FD(DD, ED)))
          },
          epW2: function() {
            return CD(tD.memory)
          },
          dzXh: function(DD, ED) {
            throw new Error(FD(DD, ED))
          },
          xvXz: function(DD, ED) {
            console.error(FD(DD, ED))
          },
          qv3u: function() {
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
        ED === ID && void 0 !== tD && DD(aD)
      }))
    }

    function yD(DD) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_recorder's ${DD} was used after its instance was recycled (__wbg_reset)`)
    }
    let SD = uD((DD => tD.FG1z(DD, 1)));

    function CD(DD) {
      bD === eD.length && eD.push(eD.length + 1);
      const ED = bD;
      return bD = eD[ED], eD[ED] = DD, ED
    }

    function FD(DD, ED) {
      return function(DD, ED) {
        AD += ED, AD >= MD && (wD = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), wD.decode(), AD = ED);
        return wD.decode(VD().subarray(DD, DD + ED))
      }(DD >>> 0, ED)
    }
    let jD = null;

    function VD() {
      return null !== jD && 0 !== jD.byteLength || (jD = new Uint8Array(tD.memory.buffer)), jD
    }
    let eD = new Array(1024).fill(void 0);
    eD.push(void 0, null, !0, !1);
    let bD = eD.length;

    function WD(DD) {
      const ED = function(DD) {
        return eD[DD]
      }(DD);
      return function(DD) {
        DD < 1028 || (eD[DD] = bD, bD = DD)
      }(DD), ED
    }
    let wD = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    wD.decode();
    const MD = 2146435072;
    let AD = 0;
    const PD = new TextEncoder;
    "encodeInto" in PD || (PD.encodeInto = function(DD, ED) {
      const aD = PD.encode(DD);
      return ED.set(aD), {
        read: DD.length,
        written: aD.length
      }
    });
    let ND, GD, tD, KD = 0;

    function HD(DD, ED) {
      return GD = DD, tD = DD.exports, ND = ED, jD = null, tD.uU9o(), tD
    }

    function QD(DD) {
      if (void 0 !== tD) return tD;
      void 0 !== DD && (Object.getPrototypeOf(DD) === Object.prototype ? ({
        module: DD
      } = DD) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const ED = sD();
      DD instanceof WebAssembly.Module || (DD = new WebAssembly.Module(DD));
      return HD(new WebAssembly.Instance(DD, ED), DD)
    }
    async function rD(DD) {
      if (void 0 !== tD) return tD;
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
      return HD(aD, cD)
    }

    function qD() {
      tD = void 0, GD = void 0, jD = null, eD = new Array(1024).fill(void 0), eD.push(void 0, null, !0, !1), bD = eD.length, ID++, SD = uD((DD => tD.FG1z(DD, 1)))
    }
    var BD = aD(4148),
      JD = aD(11092);
    const RD = 2;
    class XD extends Error {
      stage;
      constructor(DD, ED) {
        super((0, BD.x)(DD, ED), {
          cause: ED
        }), this.name = "BloxdRecorderWasmError", this.stage = DD
      }
    }
    let oD = null;
    const LD = function(DD) {
      let ED = null,
        aD = null,
        cD = null,
        mD = null;
      const kD = async () => {
        let aD = null;
        try {
          return aD = ED ??= (0, BD.B)(DD.url(), (0, JD.b)(DD.name, "optional")), await aD
        } catch (cD) {
          throw ED === aD && (ED = null), DD.error((0, BD.G)(cD), cD)
        }
      };
      return {
        load: () => {
          if (mD) return Promise.reject(mD);
          if (aD) return aD;
          const ED = (async () => {
            const ED = await kD();
            try {
              await DD.init(ED)
            } catch (aD) {
              throw DD.error("instantiate", aD)
            }
            return DD.bindings
          })();
          aD = ED, cD = ED;
          const TD = () => {
            cD === ED && (cD = null)
          };
          return ED.then(TD, (() => {
            TD(), aD === ED && (aD = null)
          })), ED
        },
        prefetch: async () => {
          mD || aD || await kD()
        },
        markTrapped: ED => (mD ??= DD.error("call", ED), mD),
        unload: () => {
          mD || !DD.reset || cD || (DD.reset(), aD = null)
        }
      }
    }({
      name: "bloxd_wasm_recorder",
      url: () => new aD.U(aD(66240)),
      init: async DD => {
        await rD({
          module_or_path: DD
        }), oD = nD()
      },
      bindings: cD,
      error: (DD, ED) => new XD(DD, ED),
      reset: () => {
        qD(), oD = null
      }
    });

    function xD() {
      return LD.load()
    }

    function iD() {
      return LD.prefetch()
    }

    function zD(DD) {
      return LD.markTrapped(DD)
    }

    function fD() {
      LD.unload()
    }

    function lD() {
      return oD?.buffer.byteLength ?? 0
    }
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
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);