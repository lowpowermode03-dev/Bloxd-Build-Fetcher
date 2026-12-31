export const id = 4;
export const ids = [4];
export const modules = {
  46332: (UU, pU, aU) => {
    UU.exports = aU.p + "static/media/bloxd_wasm_anim_bg.d235eadd5e54a2a5b6f9.wasm"
  },
  46329: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      BloxdAnimWasmError: () => iU,
      compileAnimationPackInWasm: () => tU
    });
    var EU = {};

    function cU(UU, pU, aU, EU, cU, XU) {
      const dU = fU(UU, zU.pGDB),
        HU = BU,
        sU = fU(pU, zU.pGDB),
        hU = BU,
        vU = fU(aU, zU.pGDB),
        AU = BU,
        nU = fU(EU, zU.pGDB),
        MU = BU,
        KU = fU(cU, zU.pGDB),
        VU = BU;
      var bU = rU(XU) ? 0 : TU(XU, zU.pGDB),
        CU = BU;
      const WU = zU.wdLD(dU, HU, sU, hU, vU, AU, nU, MU, KU, VU, bU, CU);
      if (WU[3]) throw qU(WU[2]);
      var lU = DU(WU[0], WU[1]).slice();
      return zU.bH3d(WU[0], 1 * WU[1], 1), lU
    }

    function XU(UU, pU) {
      const aU = WU(UU, zU.pGDB, zU.CSZh),
        EU = BU,
        cU = zU.fM7v(aU, EU, pU);
      if (cU[1]) throw qU(cU[0])
    }

    function dU() {
      zU.vQOT()
    }

    function HU() {
      return {
        __proto__: null,
        zYYF: {
          __proto__: null,
          zcXr: function(UU, pU) {
            return sU(Error(nU(UU, pU)))
          },
          ff8X: function(UU, pU) {
            const aU = VU(pU),
              EU = "string" === typeof aU ? aU : void 0;
            var cU = rU(EU) ? 0 : WU(EU, zU.pGDB, zU.CSZh),
              XU = BU;
            AU().setInt32(UU + 4, XU, !0), AU().setInt32(UU + 0, cU, !0)
          },
          n4tG: function(UU, pU) {
            throw new Error(nU(UU, pU))
          },
          YEZA: function(UU, pU) {
            console.error(nU(UU, pU))
          },
          OWzi: function(UU) {
            qU(UU)
          }
        }
      }
    }

    function sU(UU) {
      CU === bU.length && bU.push(bU.length + 1);
      const pU = CU;
      return CU = bU[pU], bU[pU] = UU, pU
    }

    function hU(UU) {
      UU < 1028 || (bU[UU] = CU, CU = UU)
    }

    function DU(UU, pU) {
      return UU >>>= 0, KU().subarray(UU / 1, UU / 1 + pU)
    }
    aU.r(EU), aU.d(EU, {
      WUU: () => cU,
      Za: () => XU,
      default: () => LU,
      initSync: () => NU,
      HE: () => dU
    });
    let vU = null;

    function AU() {
      return null !== vU && vU.buffer === zU.memory.buffer || (vU = new DataView(zU.memory.buffer)), vU
    }

    function nU(UU, pU) {
      return PU(UU >>> 0, pU)
    }
    let MU = null;

    function KU() {
      return null !== MU && 0 !== MU.byteLength || (MU = new Uint8Array(zU.memory.buffer)), MU
    }

    function VU(UU) {
      return bU[UU]
    }
    let bU = new Array(1024).fill(void 0);
    bU.push(void 0, null, !0, !1);
    let CU = bU.length;

    function rU(UU) {
      return void 0 === UU || null === UU
    }

    function TU(UU, pU) {
      const aU = pU(1 * UU.length, 1) >>> 0;
      return KU().set(UU, aU / 1), BU = UU.length, aU
    }

    function fU(UU, pU) {
      const aU = pU(4 * UU.length, 4) >>> 0,
        EU = AU();
      for (let cU = 0; cU < UU.length; cU++) EU.setUint32(aU + 4 * cU, sU(UU[cU]), !0);
      return BU = UU.length, aU
    }

    function WU(UU, pU, aU) {
      if (void 0 === aU) {
        const aU = IU.encode(UU),
          EU = pU(aU.length, 1) >>> 0;
        return KU().subarray(EU, EU + aU.length).set(aU), BU = aU.length, EU
      }
      let EU = UU.length,
        cU = pU(EU, 1) >>> 0;
      const XU = KU();
      let dU = 0;
      for (; dU < EU; dU++) {
        const pU = UU.charCodeAt(dU);
        if (pU > 127) break;
        XU[cU + dU] = pU
      }
      if (dU !== EU) {
        0 !== dU && (UU = UU.slice(dU)), cU = aU(cU, EU, EU = dU + 3 * UU.length, 1) >>> 0;
        const pU = KU().subarray(cU + dU, cU + EU);
        dU += IU.encodeInto(UU, pU).written, cU = aU(cU, EU, dU, 1) >>> 0
      }
      return BU = dU, cU
    }

    function qU(UU) {
      const pU = VU(UU);
      return hU(UU), pU
    }
    let lU = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    lU.decode();
    const RU = 2146435072;
    let FU = 0;

    function PU(UU, pU) {
      return FU += pU, FU >= RU && (lU = new TextDecoder("utf-8", {
        ignoreBOM: !0,
        fatal: !0
      }), lU.decode(), FU = pU), lU.decode(KU().subarray(UU, UU + pU))
    }
    const IU = new TextEncoder;
    "encodeInto" in IU || (IU.encodeInto = function(UU, pU) {
      const aU = IU.encode(UU);
      return pU.set(aU), {
        read: UU.length,
        written: aU.length
      }
    });
    let ZU, xU, zU, BU = 0;

    function uU(UU, pU) {
      return xU = UU, zU = UU.exports, ZU = pU, vU = null, MU = null, zU.rdUJ(), zU
    }
    async function YU(UU, pU) {
      if ("function" === typeof Response && UU instanceof Response) {
        if (!UU.ok) throw new Error(`failed to fetch Wasm: ${UU.status} ${UU.statusText} fetching '${UU.url}'`);
        if ("function" === typeof WebAssembly.instantiateStreaming) try {
          return await WebAssembly.instantiateStreaming(UU, pU)
        } catch (aU) {
          if (! function(UU) {
              switch (UU) {
                case "basic":
                case "cors":
                case "default":
                  return !0
              }
              return !1
            }(UU.type) || "application/wasm" === UU.headers.get("Content-Type")) throw aU;
          console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", aU)
        }
        const EU = await UU.arrayBuffer();
        return await WebAssembly.instantiate(EU, pU)
      } {
        const aU = await WebAssembly.instantiate(UU, pU);
        return aU instanceof WebAssembly.Instance ? {
          instance: aU,
          module: UU
        } : aU
      }
    }

    function NU(UU) {
      if (void 0 !== zU) return zU;
      void 0 !== UU && (Object.getPrototypeOf(UU) === Object.prototype ? ({
        module: UU
      } = UU) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const pU = HU();
      UU instanceof WebAssembly.Module || (UU = new WebAssembly.Module(UU));
      return uU(new WebAssembly.Instance(UU, pU), UU)
    }
    async function LU(UU) {
      if (void 0 !== zU) return zU;
      void 0 !== UU && (Object.getPrototypeOf(UU) === Object.prototype ? ({
        module_or_path: UU
      } = UU) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const pU = HU();
      ("string" === typeof UU || "function" === typeof Request && UU instanceof Request || "function" === typeof URL && UU instanceof URL) && (UU = fetch(UU));
      const {
        instance: aU,
        module: EU
      } = await YU(await UU, pU);
      return uU(aU, EU)
    }
    var GU = aU(4233),
      SU = aU(11225);
    class iU extends Error {
      stage;
      constructor(UU, pU) {
        super((0, GU.D)(UU, pU), {
          cause: pU
        }), this.name = "BloxdAnimWasmError", this.stage = UU
      }
    }
    let jU = null,
      eU = null;

    function QU() {
      if (eU) throw eU
    }
    async function tU(UU, pU, cU) {
      QU();
      const XU = await (jU ??= (async () => {
        let UU;
        try {
          UU = await (0, GU.H)(new aU.U(aU(46332)), (0, SU.c)("bloxd_wasm_anim", "optional"))
        } catch (pU) {
          throw new iU((0, GU.M)(pU), pU)
        }
        try {
          await LU({
            module_or_path: UU
          })
        } catch (pU) {
          throw new iU("instantiate", pU)
        }
        return EU
      })(), jU.catch((() => {
        jU = null
      })), jU);
      QU();
      try {
        return XU.WUU(Object.entries(UU).flat(), [...pU.mobTypes], [...pU.vehicleTypes], [...pU.mobAiStates], [...pU.playerPoses], "builtIns" in cU ? cU.builtIns : void 0)
      } catch (dU) {
        const UU = new iU("call", dU);
        throw dU instanceof WebAssembly.RuntimeError && (eU = UU), UU
      }
    }
  },
  11225: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => dU
    });
    var EU = aU(4233);
    const cU = {
      bloxd_wasm: () => "5f76b2db68b0e72fddf12ef3c4d5a4a117ee810addc6b4c9d2537eab4cfc5d4c",
      bloxd_wasm_client: () => "6d313bafed14dc0bd535c30ebbb1d1fcb16226691c5d5728a6bc7faba09780ae",
      bloxd_wasm_workers: () => "62202d5dc7ee6322c43c7f32c545fa0ed27cedcffcc10524c37ccf27f6bd0188",
      bloxd_wasm_models: () => "0e8840d7e3aa628289515d8a53958a906c6f0f82911b609a3bd65d808a342f54",
      bloxd_wasm_webgpu: () => "795774dcf08118ecf9b97bb1ed939f13101b4a8896cc9e7360912a8bb40643f0",
      bloxd_wasm_webgl: () => "5db9a26c4257ceb470f7c1cf30d4224daaf7a89cb2658ce1cc60fafce0dc48d9",
      bloxd_wasm_webgl1: () => "856fef8d833212bddcb0abea30b1c24712a9b4e24cae679674e464ecf7c47ef7",
      bloxd_wasm_replay: () => "8a445ea55730d5993c40aaa1114aeb9cac546dfc4ae6b75ebdb8b981158da4f5",
      bloxd_wasm_recorder: () => "380d065ea0885306e58cf5a2f3f234e0737384a85e911eb5b122d9f6d2f7eeba",
      bloxd_wasm_anim: () => "d5ad2c2f7e4a11b67615214d8afc9414c0a82d183b1e64f498f8ce878df24661",
      bloxd_wasm_textures: () => "dce67f5c75b80da815604eaeca2b197184f9826f1f37a56f86f08c4cc3437e8a",
      bloxd_wasm_shader_pack: () => "a4eb1972ac021f4cd37cd87ea08540a112ec14bdb6253e25d177bb99ffb4866e"
    };
    var XU = aU(8427);

    function dU(UU, pU) {
      const aU = Object.prototype.hasOwnProperty.call(cU, UU) ? cU[UU]() : void 0;
      if (void 0 !== aU) return {
        sha256: aU,
        onMismatch: () => {
          (0, XU.r)(UU, pU)
        },
        onReloaded: () => {
          (0, XU.r)(UU, "reload")
        }
      };
      throw new EU.m(`${UU} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);