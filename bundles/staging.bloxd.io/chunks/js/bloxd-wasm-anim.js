export const id = 4;
export const ids = [4];
export const modules = {
  45377: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/bloxd_wasm_anim_bg.a321243cea7c326f8149.wasm"
  },
  45374: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      BloxdAnimWasmError: () => WF,
      compileAnimationPackInWasm: () => hF
    });
    var EF = {};

    function VF(FF, LF, yF, EF, VF, UF) {
      const ZF = vF(FF, tF.oxfW),
        pF = XF,
        uF = vF(LF, tF.oxfW),
        HF = XF,
        NF = vF(yF, tF.oxfW),
        rF = XF,
        AF = vF(EF, tF.oxfW),
        JF = XF,
        GF = vF(VF, tF.oxfW),
        eF = XF;
      var QF = bF(UF) ? 0 : function(FF, LF) {
          const yF = LF(1 * FF.length, 1) >>> 0;
          return CF().set(FF, yF / 1), XF = FF.length, yF
        }(UF, tF.oxfW),
        wF = XF;
      const aF = tF.lf6Y(ZF, pF, uF, HF, NF, rF, AF, JF, GF, eF, QF, wF);
      if (aF[3]) throw MF(aF[2]);
      var RF, qF, gF = (RF = aF[0], qF = aF[1], RF >>>= 0, CF().subarray(RF / 1, RF / 1 + qF)).slice();
      return tF.jLAj(aF[0], 1 * aF[1], 1), gF
    }

    function UF(FF, LF) {
      const yF = QF(FF, tF.oxfW, tF.TUih),
        EF = XF,
        VF = tF.yGpw(yF, EF, LF);
      if (VF[1]) throw MF(VF[0])
    }

    function ZF() {
      tF.lCus()
    }

    function pF() {
      return {
        __proto__: null,
        M8fH: {
          __proto__: null,
          CPPP: function(FF, LF) {
            return uF(Error(rF(FF, LF)))
          },
          dRVW: function(FF, LF) {
            const yF = JF(LF),
              EF = "string" === typeof yF ? yF : void 0;
            var VF = bF(EF) ? 0 : QF(EF, tF.oxfW, tF.TUih),
              UF = XF;
            NF().setInt32(FF + 4, UF, !0), NF().setInt32(FF + 0, VF, !0)
          },
          GMrr: function(FF, LF) {
            throw new Error(rF(FF, LF))
          },
          RF65: function(FF, LF) {
            console.error(rF(FF, LF))
          },
          Avbs: function(FF) {
            MF(FF)
          }
        }
      }
    }

    function uF(FF) {
      eF === GF.length && GF.push(GF.length + 1);
      const LF = eF;
      return eF = GF[LF], GF[LF] = FF, LF
    }
    yF.r(EF), yF.d(EF, {
      kLF: () => VF,
      sy: () => UF,
      default: () => nF,
      initSync: () => PF,
      HE: () => ZF
    });
    let HF = null;

    function NF() {
      return null !== HF && HF.buffer === tF.memory.buffer || (HF = new DataView(tF.memory.buffer)), HF
    }

    function rF(FF, LF) {
      return function(FF, LF) {
        RF += LF, RF >= aF && (wF = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), wF.decode(), RF = LF);
        return wF.decode(CF().subarray(FF, FF + LF))
      }(FF >>> 0, LF)
    }
    let AF = null;

    function CF() {
      return null !== AF && 0 !== AF.byteLength || (AF = new Uint8Array(tF.memory.buffer)), AF
    }

    function JF(FF) {
      return GF[FF]
    }
    let GF = new Array(1024).fill(void 0);
    GF.push(void 0, null, !0, !1);
    let eF = GF.length;

    function bF(FF) {
      return void 0 === FF || null === FF
    }

    function vF(FF, LF) {
      const yF = LF(4 * FF.length, 4) >>> 0,
        EF = NF();
      for (let VF = 0; VF < FF.length; VF++) EF.setUint32(yF + 4 * VF, uF(FF[VF]), !0);
      return XF = FF.length, yF
    }

    function QF(FF, LF, yF) {
      if (void 0 === yF) {
        const yF = qF.encode(FF),
          EF = LF(yF.length, 1) >>> 0;
        return CF().subarray(EF, EF + yF.length).set(yF), XF = yF.length, EF
      }
      let EF = FF.length,
        VF = LF(EF, 1) >>> 0;
      const UF = CF();
      let ZF = 0;
      for (; ZF < EF; ZF++) {
        const LF = FF.charCodeAt(ZF);
        if (LF > 127) break;
        UF[VF + ZF] = LF
      }
      if (ZF !== EF) {
        0 !== ZF && (FF = FF.slice(ZF)), VF = yF(VF, EF, EF = ZF + 3 * FF.length, 1) >>> 0;
        const LF = CF().subarray(VF + ZF, VF + EF);
        ZF += qF.encodeInto(FF, LF).written, VF = yF(VF, EF, ZF, 1) >>> 0
      }
      return XF = ZF, VF
    }

    function MF(FF) {
      const LF = JF(FF);
      return function(FF) {
        FF < 1028 || (GF[FF] = eF, eF = FF)
      }(FF), LF
    }
    let wF = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    wF.decode();
    const aF = 2146435072;
    let RF = 0;
    const qF = new TextEncoder;
    "encodeInto" in qF || (qF.encodeInto = function(FF, LF) {
      const yF = qF.encode(FF);
      return LF.set(yF), {
        read: FF.length,
        written: yF.length
      }
    });
    let gF, fF, tF, XF = 0;

    function kF(FF, LF) {
      return fF = FF, tF = FF.exports, gF = LF, HF = null, AF = null, tF.E1w8(), tF
    }

    function PF(FF) {
      if (void 0 !== tF) return tF;
      void 0 !== FF && (Object.getPrototypeOf(FF) === Object.prototype ? ({
        module: FF
      } = FF) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const LF = pF();
      FF instanceof WebAssembly.Module || (FF = new WebAssembly.Module(FF));
      return kF(new WebAssembly.Instance(FF, LF), FF)
    }
    async function nF(FF) {
      if (void 0 !== tF) return tF;
      void 0 !== FF && (Object.getPrototypeOf(FF) === Object.prototype ? ({
        module_or_path: FF
      } = FF) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const LF = pF();
      ("string" === typeof FF || "function" === typeof Request && FF instanceof Request || "function" === typeof URL && FF instanceof URL) && (FF = fetch(FF));
      const {
        instance: yF,
        module: EF
      } = await async function(FF, LF) {
        if ("function" === typeof Response && FF instanceof Response) {
          if (!FF.ok) throw new Error(`failed to fetch Wasm: ${FF.status} ${FF.statusText} fetching '${FF.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(FF, LF)
          } catch (yF) {
            if (! function(FF) {
                switch (FF) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(FF.type) || "application/wasm" === FF.headers.get("Content-Type")) throw yF;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", yF)
          }
          const EF = await FF.arrayBuffer();
          return await WebAssembly.instantiate(EF, LF)
        } {
          const yF = await WebAssembly.instantiate(FF, LF);
          return yF instanceof WebAssembly.Instance ? {
            instance: yF,
            module: FF
          } : yF
        }
      }(await FF, LF);
      return kF(yF, EF)
    }
    var IF = yF(3371),
      DF = yF(10305);
    class WF extends Error {
      stage;
      constructor(FF, LF) {
        super((0, IF.w)(FF, LF), {
          cause: LF
        }), this.name = "BloxdAnimWasmError", this.stage = FF
      }
    }
    let KF = null,
      cF = null;

    function mF() {
      if (cF) throw cF
    }
    async function hF(FF, LF, VF) {
      mF();
      const UF = await (KF ??= (async () => {
        let FF;
        try {
          FF = await (0, IF.z)(new yF.U(yF(45377)), (0, DF.d)("bloxd_wasm_anim", "optional"))
        } catch (LF) {
          throw new WF((0, IF.E)(LF), LF)
        }
        try {
          await nF({
            module_or_path: FF
          })
        } catch (LF) {
          throw new WF("instantiate", LF)
        }
        return EF
      })(), KF.catch((() => {
        KF = null
      })), KF);
      mF();
      try {
        return UF.kLF(Object.entries(FF).flat(), [...LF.mobTypes], [...LF.vehicleTypes], [...LF.mobAiStates], [...LF.playerPoses], "builtIns" in VF ? VF.builtIns : void 0)
      } catch (ZF) {
        const FF = new WF("call", ZF);
        throw ZF instanceof WebAssembly.RuntimeError && (cF = FF), FF
      }
    }
  },
  10305: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => ZF
    });
    var EF = yF(3371);
    const VF = {
      bloxd_wasm: () => "3285a8eb0912c0076a6b42ffc998734a03d9b682521224b02e367a1f45824a1f",
      bloxd_wasm_client: () => "c56eaebf766e69fb08c622498d93dfc0a51d5a4cad10d7f6f375945ddb4e8da9",
      bloxd_wasm_workers: () => "c3113c3804619866e2b76efaebc42a3c82984faa1767cc3ccdb59a2c06bd87cd",
      bloxd_wasm_models: () => "4b31569f6dbd2b5943fd5e05124366f0410883f025c46c8162faad0a6fe8a536",
      bloxd_wasm_webgpu: () => "8963a5ae4256c1f8dd56c2d4d3de6c17fd41ba27d78224149eddda88bf661fcd",
      bloxd_wasm_webgl: () => "acd870c5ded36570958ed231bdb3a6ca6064b7545cdb3887c44bb15c44aef927",
      bloxd_wasm_webgl1: () => "a2005c5d2d56906c1ef0563aca9603c399fad972282492ca73293ea4d3edcb94",
      bloxd_wasm_replay: () => "ec97a06b4c2e50b42f466cfb4069260e106813bd266cdc5541a5b26d5e0c0270",
      bloxd_wasm_recorder: () => "44e7f0c496bf317caaa447449accdaec783812f89e5e5bccc212a4831cd0849a",
      bloxd_wasm_anim: () => "fa3f3e3dc0dfab9cf9ee49fc2bdbda1451fed373597c3f276615d2bca7279064",
      bloxd_wasm_textures: () => "6cee8e6e845176daeb89a8446ec0cf8f225d55bff57c7d50d4a9612da2244cb6",
      bloxd_wasm_shader_pack: () => "12fdc2a2dfbb1b95c79f2bd3255c979bd287ec8e04cc57a80553f995bf325942"
    };
    var UF = yF(7578);

    function ZF(FF, LF) {
      const yF = Object.prototype.hasOwnProperty.call(VF, FF) ? VF[FF]() : void 0;
      if (void 0 !== yF) return {
        sha256: yF,
        onMismatch: () => {
          (0, UF.p)(FF, LF)
        },
        onReloaded: () => {
          (0, UF.p)(FF, "reload")
        }
      };
      throw new EF.h(`${FF} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);