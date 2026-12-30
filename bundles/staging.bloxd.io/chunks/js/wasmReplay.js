export const id = 93;
export const ids = [93];
export const modules = {
  66056: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/bloxd_wasm_replay_bg.1ffdcbac56d6ba916b0f.wasm"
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
  },
  66049: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      BloxdReplayWasmError: () => oK,
      loadReplayModule: () => mK,
      markReplayTrapped: () => EK,
      replayMemoryBytes: () => GK,
      unloadReplayModule: () => TK
    });
    var pK = {};
    iK.r(pK), iK.d(pK, {
      HwK: () => aK,
      ev: () => dK,
      fi: () => AK,
      default: () => OK,
      initSync: () => MK,
      op: () => XK,
      Y5: () => VK,
      hwK: () => rK
    });
    class aK {
      __destroy_into_raw() {
        this.__wbg_generation !== WK && vK("HwK");
        const KK = this.__wbg_ptr;
        return this.__wbg_ptr = 0, sK.unregister(this), KK
      }
      free() {
        if (this.__wbg_generation !== WK) return void(this.__wbg_ptr = 0);
        const KK = this.__destroy_into_raw();
        CK.QN23(KK, 0)
      }
      CwK(KK, wK, iK, pK, aK, AK) {
        this.__wbg_generation !== WK && vK("HwK"), CK.RBu6(this.__wbg_ptr, KK, wK, iK, pK, aK, AK)
      }
      close() {
        this.__wbg_generation !== WK && vK("HwK"), CK.ylwl(this.__wbg_ptr)
      }
      crop(KK, wK) {
        this.__wbg_generation !== WK && vK("HwK"), CK.erDw(this.__wbg_ptr, KK, wK)
      }
      MwK(KK, wK) {
        this.__wbg_generation !== WK && vK("HwK"), CK.vGOJ(this.__wbg_ptr, KK, wK)
      }
      dwK() {
        this.__wbg_generation !== WK && vK("HwK");
        return CK.Gyab(this.__wbg_ptr) >>> 0
      }
      OwK() {
        this.__wbg_generation !== WK && vK("HwK");
        return CK.BvqV(this.__wbg_ptr) >>> 0
      }
      fwK() {
        this.__wbg_generation !== WK && vK("HwK");
        return CK.MYUO(this.__wbg_ptr) >>> 0
      }
      ewK() {
        this.__wbg_generation !== WK && vK("HwK");
        return CK.fH3Q(this.__wbg_ptr) >>> 0
      }
      JwK(KK, wK) {
        this.__wbg_generation !== WK && vK("HwK"), CK.WxE2(this.__wbg_ptr, KK, wK)
      }
      constructor() {
        const KK = CK.hvKn();
        return this.__wbg_ptr = KK, this.__wbg_generation = WK, sK.register(this, this.__wbg_ptr, this), this
      }
      open() {
        this.__wbg_generation !== WK && vK("HwK"), CK.lc5a(this.__wbg_ptr)
      }
      gwK() {
        this.__wbg_generation !== WK && vK("HwK");
        return CK.HSH4(this.__wbg_ptr) >>> 0
      }
      pause() {
        this.__wbg_generation !== WK && vK("HwK"), CK.Sncy(this.__wbg_ptr)
      }
      play() {
        this.__wbg_generation !== WK && vK("HwK"), CK.Q6Hp(this.__wbg_ptr)
      }
      save() {
        this.__wbg_generation !== WK && vK("HwK");
        return CK.VxBw(this.__wbg_ptr) >>> 0
      }
      owK() {
        this.__wbg_generation !== WK && vK("HwK"), CK.Kr5m(this.__wbg_ptr)
      }
      seek(KK, wK) {
        this.__wbg_generation !== WK && vK("HwK"), CK.GGEY(this.__wbg_ptr, KK, wK)
      }
      ZwK(KK) {
        this.__wbg_generation !== WK && vK("HwK"), CK.enml(this.__wbg_ptr, KK)
      }
      NwK(KK) {
        this.__wbg_generation !== WK && vK("HwK");
        const wK = qK(KK, CK.GmvE, CK.GQm5),
          iK = DK;
        CK.heIe(this.__wbg_ptr, wK, iK)
      }
      DwK(KK, wK) {
        this.__wbg_generation !== WK && vK("HwK");
        const iK = function(KK, wK) {
            const iK = wK(8 * KK.length, 8) >>> 0;
            return function() {
              null !== tK && 0 !== tK.byteLength || (tK = new Float64Array(CK.memory.buffer));
              return tK
            }().set(KK, iK / 8), DK = KK.length, iK
          }(wK, CK.GmvE),
          pK = DK;
        CK.JAld(this.__wbg_ptr, KK, iK, pK)
      }
      bwK(KK, wK) {
        this.__wbg_generation !== WK && vK("HwK"), CK.vrtj(this.__wbg_ptr, KK, wK)
      }
      FwK(KK) {
        this.__wbg_generation !== WK && vK("HwK"), CK.krWl(this.__wbg_ptr, KK)
      }
      stage(KK) {
        this.__wbg_generation !== WK && vK("HwK");
        return CK.jXzB(this.__wbg_ptr, KK) >>> 0
      }
      step(KK, wK) {
        this.__wbg_generation !== WK && vK("HwK");
        return CK.c9eK(this.__wbg_ptr, KK, wK) >>> 0
      }
    }

    function AK(KK, wK) {
      const iK = qK(KK, CK.GmvE, CK.GQm5),
        pK = DK,
        aK = CK.taCC(iK, pK, wK);
      if (aK[1]) throw gK(aK[0])
    }

    function XK() {
      CK.SoC7()
    }

    function VK() {
      return CK.FJcn() >>> 0
    }

    function rK() {
      return gK(CK.gIdL())
    }

    function QK() {
      return {
        __proto__: null,
        ds6f: {
          __proto__: null,
          cV4A: function(KK, wK) {
            return jK(Error(RK(KK, wK)))
          },
          SEOb: function() {
            return jK(CK.memory)
          },
          F40b: function(KK, wK) {
            throw new Error(RK(KK, wK))
          },
          d73D: function(KK, wK) {
            console.error(RK(KK, wK))
          },
          BYiS: function() {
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
        wK === WK && void 0 !== CK && KK(iK)
      }))
    }

    function vK(KK) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_replay's ${KK} was used after its instance was recycled (__wbg_reset)`)
    }
    let sK = UK((KK => CK.QN23(KK, 1)));

    function jK(KK) {
      YK === uK.length && uK.push(uK.length + 1);
      const wK = YK;
      return YK = uK[wK], uK[wK] = KK, wK
    }
    let tK = null;

    function RK(KK, wK) {
      return function(KK, wK) {
        HK += wK, HK >= LK && (IK = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), IK.decode(), HK = wK);
        return IK.decode(PK().subarray(KK, KK + wK))
      }(KK >>> 0, wK)
    }
    let cK = null;

    function PK() {
      return null !== cK && 0 !== cK.byteLength || (cK = new Uint8Array(CK.memory.buffer)), cK
    }
    let uK = new Array(1024).fill(void 0);
    uK.push(void 0, null, !0, !1);
    let YK = uK.length;

    function qK(KK, wK, iK) {
      if (void 0 === iK) {
        const iK = hK.encode(KK),
          pK = wK(iK.length, 1) >>> 0;
        return PK().subarray(pK, pK + iK.length).set(iK), DK = iK.length, pK
      }
      let pK = KK.length,
        aK = wK(pK, 1) >>> 0;
      const AK = PK();
      let XK = 0;
      for (; XK < pK; XK++) {
        const wK = KK.charCodeAt(XK);
        if (wK > 127) break;
        AK[aK + XK] = wK
      }
      if (XK !== pK) {
        0 !== XK && (KK = KK.slice(XK)), aK = iK(aK, pK, pK = XK + 3 * KK.length, 1) >>> 0;
        const wK = PK().subarray(aK + XK, aK + pK);
        XK += hK.encodeInto(KK, wK).written, aK = iK(aK, pK, XK, 1) >>> 0
      }
      return DK = XK, aK
    }

    function gK(KK) {
      const wK = function(KK) {
        return uK[KK]
      }(KK);
      return function(KK) {
        KK < 1028 || (uK[KK] = YK, YK = KK)
      }(KK), wK
    }
    let IK = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    IK.decode();
    const LK = 2146435072;
    let HK = 0;
    const hK = new TextEncoder;
    "encodeInto" in hK || (hK.encodeInto = function(KK, wK) {
      const iK = hK.encode(KK);
      return wK.set(iK), {
        read: KK.length,
        written: iK.length
      }
    });
    let NK, bK, CK, DK = 0;

    function JK(KK, wK) {
      return bK = KK, CK = KK.exports, NK = wK, tK = null, cK = null, CK.Mv8M(), CK
    }

    function MK(KK) {
      if (void 0 !== CK) return CK;
      void 0 !== KK && (Object.getPrototypeOf(KK) === Object.prototype ? ({
        module: KK
      } = KK) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const wK = QK();
      KK instanceof WebAssembly.Module || (KK = new WebAssembly.Module(KK));
      return JK(new WebAssembly.Instance(KK, wK), KK)
    }
    async function OK(KK) {
      if (void 0 !== CK) return CK;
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
      return JK(iK, pK)
    }

    function dK() {
      CK = void 0, bK = void 0, tK = null, cK = null, uK = new Array(1024).fill(void 0), uK.push(void 0, null, !0, !1), YK = uK.length, WK++, sK = UK((KK => CK.QN23(KK, 1)))
    }
    var fK = iK(4155),
      eK = iK(11210);
    class oK extends Error {
      stage;
      constructor(KK, wK) {
        super((0, fK.B)(KK, wK), {
          cause: wK
        }), this.name = "BloxdReplayWasmError", this.stage = KK
      }
    }
    let FK = null,
      ZK = null,
      xK = Promise.resolve(),
      yK = 0,
      zK = null,
      SK = null;

    function mK() {
      if (SK) return Promise.reject(SK);
      if (ZK) return ZK;
      const KK = yK,
        wK = xK,
        aK = (async () => {
          let aK;
          await wK, FK ??= (0, fK.C)(new iK.U(iK(66056)), (0, eK.c)("bloxd_wasm_replay", "optional"));
          try {
            aK = await FK
          } catch (AK) {
            throw FK = null, new oK((0, fK.J)(AK), AK)
          }
          if (KK !== yK) throw new oK("instantiate", new Error("unloaded while loading"));
          try {
            await OK({
              module_or_path: aK
            })
          } catch (AK) {
            throw dK(), new oK("instantiate", AK)
          }
          if (KK !== yK) throw dK(), new oK("instantiate", new Error("unloaded while loading"));
          return zK = rK(), pK
        })();
      return ZK = aK, xK = aK.catch((() => {})), aK.catch((() => {
        ZK === aK && (ZK = null)
      })), aK
    }

    function TK() {
      SK || kK()
    }

    function GK() {
      return zK?.buffer.byteLength ?? 0
    }

    function EK(KK) {
      return SK || (SK = new oK("call", KK), kK()), SK
    }

    function kK() {
      yK++, dK(), ZK = null, zK = null
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);