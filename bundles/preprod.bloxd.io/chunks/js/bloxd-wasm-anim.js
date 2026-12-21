export const id = 4;
export const ids = [4];
export const modules = {
  44812: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/bloxd_wasm_anim_bg.a51e6708d0d04e38229c.wasm"
  },
  44809: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      BloxdAnimWasmError: () => KE,
      compileAnimationPackInWasm: () => NE
    });
    var uE = {};

    function OE(EE, mE, XE, uE, OE, pE) {
      const lE = oE(EE, QE.z8IY),
        UE = SE,
        DE = oE(mE, QE.z8IY),
        qE = SE,
        CE = oE(XE, QE.z8IY),
        IE = SE,
        cE = oE(uE, QE.z8IY),
        ME = SE,
        eE = oE(OE, QE.z8IY),
        AE = SE;
      var JE = PE(pE) ? 0 : function(EE, mE) {
          const XE = mE(1 * EE.length, 1) >>> 0;
          return LE().set(EE, XE / 1), SE = EE.length, XE
        }(pE, QE.z8IY),
        yE = SE;
      const bE = QE.kdXB(lE, UE, DE, qE, CE, IE, cE, ME, eE, AE, JE, yE);
      if (bE[3]) throw TE(bE[2]);
      var HE, hE, jE = (HE = bE[0], hE = bE[1], HE >>>= 0, LE().subarray(HE / 1, HE / 1 + hE)).slice();
      return QE.r7Pu(bE[0], 1 * bE[1], 1), jE
    }

    function pE(EE, mE) {
      const XE = JE(EE, QE.z8IY, QE.ey7p),
        uE = SE,
        OE = QE.QEdp(XE, uE, mE);
      if (OE[1]) throw TE(OE[0])
    }

    function lE() {
      QE.ovCk()
    }

    function UE() {
      return {
        __proto__: null,
        LcT5: {
          __proto__: null,
          oqhA: function(EE, mE) {
            return DE(Error(IE(EE, mE)))
          },
          KnbD: function(EE, mE) {
            const XE = ME(mE),
              uE = "string" === typeof XE ? XE : void 0;
            var OE = PE(uE) ? 0 : JE(uE, QE.z8IY, QE.ey7p),
              pE = SE;
            CE().setInt32(EE + 4, pE, !0), CE().setInt32(EE + 0, OE, !0)
          },
          BDHy: function(EE, mE) {
            throw new Error(IE(EE, mE))
          },
          ko1W: function(EE, mE) {
            console.error(IE(EE, mE))
          },
          vGIl: function(EE) {
            TE(EE)
          }
        }
      }
    }

    function DE(EE) {
      AE === eE.length && eE.push(eE.length + 1);
      const mE = AE;
      return AE = eE[mE], eE[mE] = EE, mE
    }
    XE.r(uE), XE.d(uE, {
      imE: () => OE,
      BE: () => pE,
      default: () => RE,
      initSync: () => sE,
      Nu: () => lE
    });
    let qE = null;

    function CE() {
      return null !== qE && qE.buffer === QE.memory.buffer || (qE = new DataView(QE.memory.buffer)), qE
    }

    function IE(EE, mE) {
      return function(EE, mE) {
        HE += mE, HE >= bE && (yE = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), yE.decode(), HE = mE);
        return yE.decode(LE().subarray(EE, EE + mE))
      }(EE >>> 0, mE)
    }
    let cE = null;

    function LE() {
      return null !== cE && 0 !== cE.byteLength || (cE = new Uint8Array(QE.memory.buffer)), cE
    }

    function ME(EE) {
      return eE[EE]
    }
    let eE = new Array(1024).fill(void 0);
    eE.push(void 0, null, !0, !1);
    let AE = eE.length;

    function PE(EE) {
      return void 0 === EE || null === EE
    }

    function oE(EE, mE) {
      const XE = mE(4 * EE.length, 4) >>> 0,
        uE = CE();
      for (let OE = 0; OE < EE.length; OE++) uE.setUint32(XE + 4 * OE, DE(EE[OE]), !0);
      return SE = EE.length, XE
    }

    function JE(EE, mE, XE) {
      if (void 0 === XE) {
        const XE = hE.encode(EE),
          uE = mE(XE.length, 1) >>> 0;
        return LE().subarray(uE, uE + XE.length).set(XE), SE = XE.length, uE
      }
      let uE = EE.length,
        OE = mE(uE, 1) >>> 0;
      const pE = LE();
      let lE = 0;
      for (; lE < uE; lE++) {
        const mE = EE.charCodeAt(lE);
        if (mE > 127) break;
        pE[OE + lE] = mE
      }
      if (lE !== uE) {
        0 !== lE && (EE = EE.slice(lE)), OE = XE(OE, uE, uE = lE + 3 * EE.length, 1) >>> 0;
        const mE = LE().subarray(OE + lE, OE + uE);
        lE += hE.encodeInto(EE, mE).written, OE = XE(OE, uE, lE, 1) >>> 0
      }
      return SE = lE, OE
    }

    function TE(EE) {
      const mE = ME(EE);
      return function(EE) {
        EE < 1028 || (eE[EE] = AE, AE = EE)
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
      return zE = EE, QE = EE.exports, jE = mE, qE = null, cE = null, QE.k8Ve(), QE
    }

    function sE(EE) {
      if (void 0 !== QE) return QE;
      void 0 !== EE && (Object.getPrototypeOf(EE) === Object.prototype ? ({
        module: EE
      } = EE) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const mE = UE();
      EE instanceof WebAssembly.Module || (EE = new WebAssembly.Module(EE));
      return iE(new WebAssembly.Instance(EE, mE), EE)
    }
    async function RE(EE) {
      if (void 0 !== QE) return QE;
      void 0 !== EE && (Object.getPrototypeOf(EE) === Object.prototype ? ({
        module_or_path: EE
      } = EE) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const mE = UE();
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
    var BE = XE(3375),
      fE = XE(10102);
    class KE extends Error {
      stage;
      constructor(EE, mE) {
        super((0, BE.z)(EE, mE), {
          cause: mE
        }), this.name = "BloxdAnimWasmError", this.stage = EE
      }
    }
    let gE = null,
      WE = null;

    function xE() {
      if (WE) throw WE
    }
    async function NE(EE, mE, OE) {
      xE();
      const pE = await (gE ??= (async () => {
        let EE;
        try {
          EE = await (0, BE.B)(new XE.U(XE(44812)), (0, fE.d)("bloxd_wasm_anim", "optional"))
        } catch (mE) {
          throw new KE((0, BE.J)(mE), mE)
        }
        try {
          await RE({
            module_or_path: EE
          })
        } catch (mE) {
          throw new KE("instantiate", mE)
        }
        return uE
      })(), gE.catch((() => {
        gE = null
      })), gE);
      xE();
      try {
        return pE.imE(Object.entries(EE).flat(), [...mE.mobTypes], [...mE.vehicleTypes], [...mE.mobAiStates], [...mE.playerPoses], "builtIns" in OE ? OE.builtIns : void 0)
      } catch (lE) {
        const EE = new KE("call", lE);
        throw lE instanceof WebAssembly.RuntimeError && (WE = EE), EE
      }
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