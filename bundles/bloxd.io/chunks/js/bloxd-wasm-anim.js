export const id = 4;
export const ids = [4];
export const modules = {
  46146: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/bloxd_wasm_anim_bg.097f44c43854ca362beb.wasm"
  },
  46138: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      BloxdAnimWasmError: () => JD,
      compileAnimationPackInWasm: () => LD
    });
    var cD = {};

    function mD(DD, ED, aD, cD, mD, kD) {
      const TD = eD(DD, tD.R2HQ),
        vD = KD,
        nD = eD(ED, tD.R2HQ),
        sD = KD,
        ID = eD(aD, tD.R2HQ),
        uD = KD,
        yD = eD(cD, tD.R2HQ),
        CD = KD,
        FD = eD(mD, tD.R2HQ),
        jD = KD;
      var bD = VD(kD) ? 0 : function(DD, ED) {
          const aD = ED(1 * DD.length, 1) >>> 0;
          return SD().set(DD, aD / 1), KD = DD.length, aD
        }(kD, tD.R2HQ),
        wD = KD;
      const MD = tD.b0HP(TD, vD, nD, sD, ID, uD, yD, CD, FD, jD, bD, wD);
      if (MD[3]) throw WD(MD[2]);
      var AD, PD, ND = (AD = MD[0], PD = MD[1], AD >>>= 0, SD().subarray(AD / 1, AD / 1 + PD)).slice();
      return tD.HN0s(MD[0], 1 * MD[1], 1), ND
    }

    function kD(DD, ED) {
      const aD = bD(DD, tD.R2HQ, tD.b1k8),
        cD = KD,
        mD = tD.IEBG(aD, cD, ED);
      if (mD[1]) throw WD(mD[0])
    }

    function TD() {
      tD.T2MO()
    }

    function vD() {
      return {
        __proto__: null,
        TQ2C: {
          __proto__: null,
          CMjw: function(DD, ED) {
            return nD(Error(uD(DD, ED)))
          },
          kifO: function(DD, ED) {
            const aD = CD(ED),
              cD = "string" === typeof aD ? aD : void 0;
            var mD = VD(cD) ? 0 : bD(cD, tD.R2HQ, tD.b1k8),
              kD = KD;
            ID().setInt32(DD + 4, kD, !0), ID().setInt32(DD + 0, mD, !0)
          },
          IMjm: function(DD, ED) {
            throw new Error(uD(DD, ED))
          },
          WNvb: function(DD, ED) {
            console.error(uD(DD, ED))
          },
          Xh4M: function(DD) {
            WD(DD)
          }
        }
      }
    }

    function nD(DD) {
      jD === FD.length && FD.push(FD.length + 1);
      const ED = jD;
      return jD = FD[ED], FD[ED] = DD, ED
    }
    aD.r(cD), aD.d(cD, {
      ZDD: () => mD,
      FD: () => kD,
      default: () => rD,
      initSync: () => QD,
      HD: () => TD
    });
    let sD = null;

    function ID() {
      return null !== sD && sD.buffer === tD.memory.buffer || (sD = new DataView(tD.memory.buffer)), sD
    }

    function uD(DD, ED) {
      return function(DD, ED) {
        AD += ED, AD >= MD && (wD = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), wD.decode(), AD = ED);
        return wD.decode(SD().subarray(DD, DD + ED))
      }(DD >>> 0, ED)
    }
    let yD = null;

    function SD() {
      return null !== yD && 0 !== yD.byteLength || (yD = new Uint8Array(tD.memory.buffer)), yD
    }

    function CD(DD) {
      return FD[DD]
    }
    let FD = new Array(1024).fill(void 0);
    FD.push(void 0, null, !0, !1);
    let jD = FD.length;

    function VD(DD) {
      return void 0 === DD || null === DD
    }

    function eD(DD, ED) {
      const aD = ED(4 * DD.length, 4) >>> 0,
        cD = ID();
      for (let mD = 0; mD < DD.length; mD++) cD.setUint32(aD + 4 * mD, nD(DD[mD]), !0);
      return KD = DD.length, aD
    }

    function bD(DD, ED, aD) {
      if (void 0 === aD) {
        const aD = PD.encode(DD),
          cD = ED(aD.length, 1) >>> 0;
        return SD().subarray(cD, cD + aD.length).set(aD), KD = aD.length, cD
      }
      let cD = DD.length,
        mD = ED(cD, 1) >>> 0;
      const kD = SD();
      let TD = 0;
      for (; TD < cD; TD++) {
        const ED = DD.charCodeAt(TD);
        if (ED > 127) break;
        kD[mD + TD] = ED
      }
      if (TD !== cD) {
        0 !== TD && (DD = DD.slice(TD)), mD = aD(mD, cD, cD = TD + 3 * DD.length, 1) >>> 0;
        const ED = SD().subarray(mD + TD, mD + cD);
        TD += PD.encodeInto(DD, ED).written, mD = aD(mD, cD, TD, 1) >>> 0
      }
      return KD = TD, mD
    }

    function WD(DD) {
      const ED = CD(DD);
      return function(DD) {
        DD < 1028 || (FD[DD] = jD, jD = DD)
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
      return GD = DD, tD = DD.exports, ND = ED, sD = null, yD = null, tD.UCRK(), tD
    }

    function QD(DD) {
      if (void 0 !== tD) return tD;
      void 0 !== DD && (Object.getPrototypeOf(DD) === Object.prototype ? ({
        module: DD
      } = DD) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const ED = vD();
      DD instanceof WebAssembly.Module || (DD = new WebAssembly.Module(DD));
      return HD(new WebAssembly.Instance(DD, ED), DD)
    }
    async function rD(DD) {
      if (void 0 !== tD) return tD;
      void 0 !== DD && (Object.getPrototypeOf(DD) === Object.prototype ? ({
        module_or_path: DD
      } = DD) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const ED = vD();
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
    var qD = aD(4148),
      BD = aD(11092);
    class JD extends Error {
      stage;
      constructor(DD, ED) {
        super((0, qD.x)(DD, ED), {
          cause: ED
        }), this.name = "BloxdAnimWasmError", this.stage = DD
      }
    }
    let RD = null,
      XD = null;

    function oD() {
      if (XD) throw XD
    }
    async function LD(DD, ED, mD) {
      oD();
      const kD = await (RD ??= (async () => {
        let DD;
        try {
          DD = await (0, qD.B)(new aD.U(aD(46146)), (0, BD.b)("bloxd_wasm_anim", "optional"))
        } catch (ED) {
          throw new JD((0, qD.G)(ED), ED)
        }
        try {
          await rD({
            module_or_path: DD
          })
        } catch (ED) {
          throw new JD("instantiate", ED)
        }
        return cD
      })(), RD.catch((() => {
        RD = null
      })), RD);
      oD();
      try {
        return kD.ZDD(Object.entries(DD).flat(), [...ED.mobTypes], [...ED.vehicleTypes], [...ED.mobAiStates], [...ED.playerPoses], "builtIns" in mD ? mD.builtIns : void 0)
      } catch (TD) {
        const DD = new JD("call", TD);
        throw TD instanceof WebAssembly.RuntimeError && (XD = DD), DD
      }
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