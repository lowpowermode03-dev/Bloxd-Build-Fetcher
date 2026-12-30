export const id = 4;
export const ids = [4];
export const modules = {
  45777: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/bloxd_wasm_anim_bg.6a672f4d430f23527ffe.wasm"
  },
  45769: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      BloxdAnimWasmError: () => dK,
      compileAnimationPackInWasm: () => FK
    });
    var pK = {};

    function aK(KK, wK, iK, pK, aK, AK) {
      const XK = PK(KK, NK.hgKY),
        VK = bK,
        rK = PK(wK, NK.hgKY),
        QK = bK,
        WK = PK(iK, NK.hgKY),
        UK = bK,
        vK = PK(pK, NK.hgKY),
        jK = bK,
        tK = PK(aK, NK.hgKY),
        RK = bK;
      var uK = cK(AK) ? 0 : function(KK, wK) {
          const iK = wK(1 * KK.length, 1) >>> 0;
          return sK().set(KK, iK / 1), bK = KK.length, iK
        }(AK, NK.hgKY),
        qK = bK;
      const gK = NK.qOYz(XK, VK, rK, QK, WK, UK, vK, jK, tK, RK, uK, qK);
      if (gK[3]) throw YK(gK[2]);
      var IK, LK, HK = (IK = gK[0], LK = gK[1], IK >>>= 0, sK().subarray(IK / 1, IK / 1 + LK)).slice();
      return NK.RpEm(gK[0], 1 * gK[1], 1), HK
    }

    function AK(KK, wK) {
      const iK = uK(KK, NK.hgKY, NK.lMBi),
        pK = bK,
        aK = NK.zNFp(iK, pK, wK);
      if (aK[1]) throw YK(aK[0])
    }

    function XK() {
      NK.XKqw()
    }

    function VK() {
      return {
        __proto__: null,
        cRHC: {
          __proto__: null,
          pnjM: function(KK, wK) {
            return rK(Error(UK(KK, wK)))
          },
          PYcr: function(KK, wK) {
            const iK = jK(wK),
              pK = "string" === typeof iK ? iK : void 0;
            var aK = cK(pK) ? 0 : uK(pK, NK.hgKY, NK.lMBi),
              AK = bK;
            WK().setInt32(KK + 4, AK, !0), WK().setInt32(KK + 0, aK, !0)
          },
          ZUlM: function(KK, wK) {
            throw new Error(UK(KK, wK))
          },
          htOd: function(KK, wK) {
            console.error(UK(KK, wK))
          },
          xEDW: function(KK) {
            YK(KK)
          }
        }
      }
    }

    function rK(KK) {
      RK === tK.length && tK.push(tK.length + 1);
      const wK = RK;
      return RK = tK[wK], tK[wK] = KK, wK
    }
    iK.r(pK), iK.d(pK, {
      AwK: () => aK,
      fi: () => AK,
      default: () => JK,
      initSync: () => DK,
      op: () => XK
    });
    let QK = null;

    function WK() {
      return null !== QK && QK.buffer === NK.memory.buffer || (QK = new DataView(NK.memory.buffer)), QK
    }

    function UK(KK, wK) {
      return function(KK, wK) {
        IK += wK, IK >= gK && (qK = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), qK.decode(), IK = wK);
        return qK.decode(sK().subarray(KK, KK + wK))
      }(KK >>> 0, wK)
    }
    let vK = null;

    function sK() {
      return null !== vK && 0 !== vK.byteLength || (vK = new Uint8Array(NK.memory.buffer)), vK
    }

    function jK(KK) {
      return tK[KK]
    }
    let tK = new Array(1024).fill(void 0);
    tK.push(void 0, null, !0, !1);
    let RK = tK.length;

    function cK(KK) {
      return void 0 === KK || null === KK
    }

    function PK(KK, wK) {
      const iK = wK(4 * KK.length, 4) >>> 0,
        pK = WK();
      for (let aK = 0; aK < KK.length; aK++) pK.setUint32(iK + 4 * aK, rK(KK[aK]), !0);
      return bK = KK.length, iK
    }

    function uK(KK, wK, iK) {
      if (void 0 === iK) {
        const iK = LK.encode(KK),
          pK = wK(iK.length, 1) >>> 0;
        return sK().subarray(pK, pK + iK.length).set(iK), bK = iK.length, pK
      }
      let pK = KK.length,
        aK = wK(pK, 1) >>> 0;
      const AK = sK();
      let XK = 0;
      for (; XK < pK; XK++) {
        const wK = KK.charCodeAt(XK);
        if (wK > 127) break;
        AK[aK + XK] = wK
      }
      if (XK !== pK) {
        0 !== XK && (KK = KK.slice(XK)), aK = iK(aK, pK, pK = XK + 3 * KK.length, 1) >>> 0;
        const wK = sK().subarray(aK + XK, aK + pK);
        XK += LK.encodeInto(KK, wK).written, aK = iK(aK, pK, XK, 1) >>> 0
      }
      return bK = XK, aK
    }

    function YK(KK) {
      const wK = jK(KK);
      return function(KK) {
        KK < 1028 || (tK[KK] = RK, RK = KK)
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
      return hK = KK, NK = KK.exports, HK = wK, QK = null, vK = null, NK.gXxq(), NK
    }

    function DK(KK) {
      if (void 0 !== NK) return NK;
      void 0 !== KK && (Object.getPrototypeOf(KK) === Object.prototype ? ({
        module: KK
      } = KK) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const wK = VK();
      KK instanceof WebAssembly.Module || (KK = new WebAssembly.Module(KK));
      return CK(new WebAssembly.Instance(KK, wK), KK)
    }
    async function JK(KK) {
      if (void 0 !== NK) return NK;
      void 0 !== KK && (Object.getPrototypeOf(KK) === Object.prototype ? ({
        module_or_path: KK
      } = KK) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const wK = VK();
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
    var MK = iK(4155),
      OK = iK(11210);
    class dK extends Error {
      stage;
      constructor(KK, wK) {
        super((0, MK.B)(KK, wK), {
          cause: wK
        }), this.name = "BloxdAnimWasmError", this.stage = KK
      }
    }
    let fK = null,
      eK = null;

    function oK() {
      if (eK) throw eK
    }
    async function FK(KK, wK, aK) {
      oK();
      const AK = await (fK ??= (async () => {
        let KK;
        try {
          KK = await (0, MK.C)(new iK.U(iK(45777)), (0, OK.c)("bloxd_wasm_anim", "optional"))
        } catch (wK) {
          throw new dK((0, MK.J)(wK), wK)
        }
        try {
          await JK({
            module_or_path: KK
          })
        } catch (wK) {
          throw new dK("instantiate", wK)
        }
        return pK
      })(), fK.catch((() => {
        fK = null
      })), fK);
      oK();
      try {
        return AK.AwK(Object.entries(KK).flat(), [...wK.mobTypes], [...wK.vehicleTypes], [...wK.mobAiStates], [...wK.playerPoses], "builtIns" in aK ? aK.builtIns : void 0)
      } catch (XK) {
        const KK = new dK("call", XK);
        throw XK instanceof WebAssembly.RuntimeError && (eK = KK), KK
      }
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