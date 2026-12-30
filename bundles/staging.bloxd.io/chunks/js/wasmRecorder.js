export const id = 92;
export const ids = [92];
export const modules = {
  66042: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/bloxd_wasm_recorder_bg.557cadb46d3da5889a05.wasm"
  },
  66039: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      BloxdRecorderWasmError: () => eK,
      RECORDER_MODULE_ID: () => fK,
      loadRecorderModule: () => ZK,
      markRecorderTrapped: () => yK,
      prefetchRecorderModule: () => xK,
      recorderMemoryBytes: () => SK,
      unloadRecorderModule: () => zK
    });
    var pK = {};
    iK.r(pK), iK.d(pK, {
      qwK: () => aK,
      ev: () => MK,
      fi: () => AK,
      default: () => JK,
      initSync: () => DK,
      op: () => XK,
      Y5: () => VK,
      uwK: () => rK
    });
    class aK {
      __destroy_into_raw() {
        this.__wbg_generation !== WK && vK("qwK");
        const KK = this.__wbg_ptr;
        return this.__wbg_ptr = 0, sK.unregister(this), KK
      }
      free() {
        if (this.__wbg_generation !== WK) return void(this.__wbg_ptr = 0);
        const KK = this.__destroy_into_raw();
        NK.mXOV(KK, 0)
      }
      busy() {
        this.__wbg_generation !== WK && vK("qwK");
        return 0 !== NK.tm5R(this.__wbg_ptr)
      }
      command(KK, wK) {
        this.__wbg_generation !== WK && vK("qwK");
        return 0 !== NK.FrhH(this.__wbg_ptr, KK, wK)
      }
      YwK(KK) {
        this.__wbg_generation !== WK && vK("qwK");
        return NK.U2LK(this.__wbg_ptr, KK) >>> 0
      }
      PwK() {
        this.__wbg_generation !== WK && vK("qwK"), NK.ZNF3(this.__wbg_ptr)
      }
      cwK() {
        this.__wbg_generation !== WK && vK("qwK");
        return NK.Ow7s(this.__wbg_ptr) >>> 0
      }
      RwK() {
        this.__wbg_generation !== WK && vK("qwK");
        return NK.aV19(this.__wbg_ptr)
      }
      IwK() {
        this.__wbg_generation !== WK && vK("qwK");
        return NK.rRHY(this.__wbg_ptr) >>> 0
      }
      LwK() {
        this.__wbg_generation !== WK && vK("qwK");
        return NK.n1oa(this.__wbg_ptr) >>> 0
      }
      feed(KK) {
        this.__wbg_generation !== WK && vK("qwK");
        return NK.mp8d(this.__wbg_ptr, KK) >>> 0
      }
      constructor() {
        const KK = NK.u2wp();
        return this.__wbg_ptr = KK, this.__wbg_generation = WK, sK.register(this, this.__wbg_ptr, this), this
      }
      gwK() {
        this.__wbg_generation !== WK && vK("qwK");
        return NK.eIQr(this.__wbg_ptr) >>> 0
      }
      AiK() {
        this.__wbg_generation !== WK && vK("qwK");
        return NK.q19e(this.__wbg_ptr) >>> 0
      }
      twK(KK, wK, iK) {
        this.__wbg_generation !== WK && vK("qwK");
        return 0 !== NK.gMzL(this.__wbg_ptr, KK, wK, iK)
      }
      stage(KK) {
        this.__wbg_generation !== WK && vK("qwK");
        return NK.kXqo(this.__wbg_ptr, KK) >>> 0
      }
      step() {
        this.__wbg_generation !== WK && vK("qwK");
        return NK.g0o6(this.__wbg_ptr) >>> 0
      }
    }

    function AK(KK, wK) {
      const iK = function(KK, wK, iK) {
          if (void 0 === iK) {
            const iK = LK.encode(KK),
              pK = wK(iK.length, 1) >>> 0;
            return cK().subarray(pK, pK + iK.length).set(iK), bK = iK.length, pK
          }
          let pK = KK.length,
            aK = wK(pK, 1) >>> 0;
          const AK = cK();
          let XK = 0;
          for (; XK < pK; XK++) {
            const wK = KK.charCodeAt(XK);
            if (wK > 127) break;
            AK[aK + XK] = wK
          }
          if (XK !== pK) {
            0 !== XK && (KK = KK.slice(XK)), aK = iK(aK, pK, pK = XK + 3 * KK.length, 1) >>> 0;
            const wK = cK().subarray(aK + XK, aK + pK);
            XK += LK.encodeInto(KK, wK).written, aK = iK(aK, pK, XK, 1) >>> 0
          }
          return bK = XK, aK
        }(KK, NK.Lvot, NK.CZyl),
        pK = bK,
        aK = NK.qtLl(iK, pK, wK);
      if (aK[1]) throw YK(aK[0])
    }

    function XK() {
      NK.I7uL()
    }

    function VK() {
      return NK.cx1D() >>> 0
    }

    function rK() {
      return YK(NK.WuzJ())
    }

    function QK() {
      return {
        __proto__: null,
        ClkH: {
          __proto__: null,
          Gf8M: function(KK, wK) {
            return jK(Error(tK(KK, wK)))
          },
          gJ46: function() {
            return jK(NK.memory)
          },
          gfPr: function(KK, wK) {
            throw new Error(tK(KK, wK))
          },
          rGEX: function(KK, wK) {
            console.error(tK(KK, wK))
          },
          UnaS: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (aK.prototype[Symbol.dispose] = aK.prototype.free);
    let WK = 0;

    function UK(KK) {
      if ("undefined" === typeof FinalizationRegistry) return {
        register: () => {},
        unregister: () => {}
      };
      const wK = WK;
      return new FinalizationRegistry((iK => {
        wK === WK && void 0 !== NK && KK(iK)
      }))
    }

    function vK(KK) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_recorder's ${KK} was used after its instance was recycled (__wbg_reset)`)
    }
    let sK = UK((KK => NK.mXOV(KK, 1)));

    function jK(KK) {
      uK === PK.length && PK.push(PK.length + 1);
      const wK = uK;
      return uK = PK[wK], PK[wK] = KK, wK
    }

    function tK(KK, wK) {
      return function(KK, wK) {
        IK += wK, IK >= gK && (qK = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), qK.decode(), IK = wK);
        return qK.decode(cK().subarray(KK, KK + wK))
      }(KK >>> 0, wK)
    }
    let RK = null;

    function cK() {
      return null !== RK && 0 !== RK.byteLength || (RK = new Uint8Array(NK.memory.buffer)), RK
    }
    let PK = new Array(1024).fill(void 0);
    PK.push(void 0, null, !0, !1);
    let uK = PK.length;

    function YK(KK) {
      const wK = function(KK) {
        return PK[KK]
      }(KK);
      return function(KK) {
        KK < 1028 || (PK[KK] = uK, uK = KK)
      }(KK), wK
    }
    let qK = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    qK.decode();
    const gK = 2146435072;
    let IK = 0;
    const LK = new TextEncoder;
    "encodeInto" in LK || (LK.encodeInto = function(KK, wK) {
      const iK = LK.encode(KK);
      return wK.set(iK), {
        read: KK.length,
        written: iK.length
      }
    });
    let HK, hK, NK, bK = 0;

    function CK(KK, wK) {
      return hK = KK, NK = KK.exports, HK = wK, RK = null, NK.B8VH(), NK
    }

    function DK(KK) {
      if (void 0 !== NK) return NK;
      void 0 !== KK && (Object.getPrototypeOf(KK) === Object.prototype ? ({
        module: KK
      } = KK) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const wK = QK();
      KK instanceof WebAssembly.Module || (KK = new WebAssembly.Module(KK));
      return CK(new WebAssembly.Instance(KK, wK), KK)
    }
    async function JK(KK) {
      if (void 0 !== NK) return NK;
      void 0 !== KK && (Object.getPrototypeOf(KK) === Object.prototype ? ({
        module_or_path: KK
      } = KK) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const wK = QK();
      ("string" === typeof KK || "function" === typeof Request && KK instanceof Request || "function" === typeof URL && KK instanceof URL) && (KK = fetch(KK));
      const {
        instance: iK,
        module: pK
      } = await async function(KK, wK) {
        if ("function" === typeof Response && KK instanceof Response) {
          if (!KK.ok) throw new Error(`failed to fetch Wasm: ${KK.status} ${KK.statusText} fetching '${KK.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(KK, wK)
          } catch (iK) {
            if (! function(KK) {
                switch (KK) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(KK.type) || "application/wasm" === KK.headers.get("Content-Type")) throw iK;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", iK)
          }
          const pK = await KK.arrayBuffer();
          return await WebAssembly.instantiate(pK, wK)
        } {
          const iK = await WebAssembly.instantiate(KK, wK);
          return iK instanceof WebAssembly.Instance ? {
            instance: iK,
            module: KK
          } : iK
        }
      }(await KK, wK);
      return CK(iK, pK)
    }

    function MK() {
      NK = void 0, hK = void 0, RK = null, PK = new Array(1024).fill(void 0), PK.push(void 0, null, !0, !1), uK = PK.length, WK++, sK = UK((KK => NK.mXOV(KK, 1)))
    }
    var OK = iK(4155),
      dK = iK(11210);
    const fK = 2;
    class eK extends Error {
      stage;
      constructor(KK, wK) {
        super((0, OK.B)(KK, wK), {
          cause: wK
        }), this.name = "BloxdRecorderWasmError", this.stage = KK
      }
    }
    let oK = null;
    const FK = function(KK) {
      let wK = null,
        iK = null,
        pK = null,
        aK = null;
      const AK = async () => {
        let iK = null;
        try {
          return iK = wK ??= (0, OK.C)(KK.url(), (0, dK.c)(KK.name, "optional")), await iK
        } catch (pK) {
          throw wK === iK && (wK = null), KK.error((0, OK.J)(pK), pK)
        }
      };
      return {
        load: () => {
          if (aK) return Promise.reject(aK);
          if (iK) return iK;
          const wK = (async () => {
            const wK = await AK();
            try {
              await KK.init(wK)
            } catch (iK) {
              throw KK.error("instantiate", iK)
            }
            return KK.bindings
          })();
          iK = wK, pK = wK;
          const XK = () => {
            pK === wK && (pK = null)
          };
          return wK.then(XK, (() => {
            XK(), iK === wK && (iK = null)
          })), wK
        },
        prefetch: async () => {
          aK || iK || await AK()
        },
        markTrapped: wK => (aK ??= KK.error("call", wK), aK),
        unload: () => {
          aK || !KK.reset || pK || (KK.reset(), iK = null)
        }
      }
    }({
      name: "bloxd_wasm_recorder",
      url: () => new iK.U(iK(66042)),
      init: async KK => {
        await JK({
          module_or_path: KK
        }), oK = rK()
      },
      bindings: pK,
      error: (KK, wK) => new eK(KK, wK),
      reset: () => {
        MK(), oK = null
      }
    });

    function ZK() {
      return FK.load()
    }

    function xK() {
      return FK.prefetch()
    }

    function yK(KK) {
      return FK.markTrapped(KK)
    }

    function zK() {
      FK.unload()
    }

    function SK() {
      return oK?.buffer.byteLength ?? 0
    }
  },
  11210: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => XK
    });
    var pK = iK(4155);
    const aK = {
      bloxd_wasm: () => "48547b4c7ed06c2a1af730c90052c6ad8f9fe12ae9c4b0c857ea7f4ae5cb0b71",
      bloxd_wasm_client: () => "990ce23fc3e3fa49e3c67b8f8c83fd5e64f89986f8b29c18527ba8489375776d",
      bloxd_wasm_workers: () => "463ae99ac4fb34d8420c69f4ee289cd562e50ebca3aee3ba72ecc03f0be6902f",
      bloxd_wasm_models: () => "ca92dd2172ff81c1a146cd20fc9ade59f8da38dd4796f569fa077620dceceaf4",
      bloxd_wasm_webgpu: () => "48dcee633dd5c94871aabd6dd56c327668a84a999859fd7b3126f4079dd1366f",
      bloxd_wasm_webgl: () => "b165b4d2f2d03c287bcdb29417d61f7cca901be8657ba7f2f2c995fb0f27dc66",
      bloxd_wasm_webgl1: () => "a2cabf975acedfd1edc4df72908465bf73f17a9e77314e1c77f549ae508f3366",
      bloxd_wasm_replay: () => "511e9367cdc2b77bf3ce9f606aeddba10f23718ed4df7984b257c4a56bc7dc7f",
      bloxd_wasm_recorder: () => "1791edd68c77e8e502b5a6df12f3b3950bde66fbc5f5f3437786602b95f3f35d",
      bloxd_wasm_anim: () => "d9bed1555249882ca9d0880af9def9f2987f3779a9f56af2301c4c3df0958eff",
      bloxd_wasm_textures: () => "23986a3f318f15eac302306fdd03241361d4d6cb6f1adf5b5683817dd1dca461",
      bloxd_wasm_shader_pack: () => "9e28d41a9b1544d637a9a5fc5a911acb5db1875c89a29aaff6ce0bda6348c5be"
    };
    var AK = iK(8333);

    function XK(KK, wK) {
      const iK = Object.prototype.hasOwnProperty.call(aK, KK) ? aK[KK]() : void 0;
      if (void 0 !== iK) return {
        sha256: iK,
        onMismatch: () => {
          (0, AK.l)(KK, wK)
        },
        onReloaded: () => {
          (0, AK.l)(KK, "reload")
        }
      };
      throw new pK.g(`${KK} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);