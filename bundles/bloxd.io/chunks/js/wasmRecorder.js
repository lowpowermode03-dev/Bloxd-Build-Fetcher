export const id = 90;
export const ids = [90];
export const modules = {
  65294: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/bloxd_wasm_recorder_bg.2619352e6c139ceacffd.wasm"
  },
  65289: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      BloxdRecorderWasmError: () => cF,
      RECORDER_MODULE_ID: () => KF,
      loadRecorderModule: () => zF,
      markRecorderTrapped: () => oF,
      prefetchRecorderModule: () => BF,
      recorderMemoryBytes: () => SF,
      unloadRecorderModule: () => sF
    });
    var EF = {};
    yF.r(EF), yF.d(EF, {
      dLF: () => VF,
      wC: () => IF,
      sy: () => UF,
      default: () => nF,
      initSync: () => PF,
      HE: () => ZF,
      QFF: () => pF,
      TLF: () => uF
    });
    class VF {
      __destroy_into_raw() {
        this.__wbg_generation !== NF && AF("dLF");
        const FF = this.__wbg_ptr;
        return this.__wbg_ptr = 0, CF.unregister(this), FF
      }
      free() {
        if (this.__wbg_generation !== NF) return void(this.__wbg_ptr = 0);
        const FF = this.__destroy_into_raw();
        tF.k9c7(FF, 0)
      }
      busy() {
        this.__wbg_generation !== NF && AF("dLF");
        return 0 !== tF.WCWu(this.__wbg_ptr)
      }
      command(FF, LF) {
        this.__wbg_generation !== NF && AF("dLF");
        return 0 !== tF.EALV(this.__wbg_ptr, FF, LF)
      }
      iLF(FF) {
        this.__wbg_generation !== NF && AF("dLF");
        return tF.GLxb(this.__wbg_ptr, FF) >>> 0
      }
      xLF() {
        this.__wbg_generation !== NF && AF("dLF"), tF.z4Eu(this.__wbg_ptr)
      }
      YLF() {
        this.__wbg_generation !== NF && AF("dLF");
        return tF.oxYB(this.__wbg_ptr) >>> 0
      }
      jLF() {
        this.__wbg_generation !== NF && AF("dLF");
        return tF.b6fg(this.__wbg_ptr)
      }
      LyF() {
        this.__wbg_generation !== NF && AF("dLF");
        return tF.HrKY(this.__wbg_ptr) >>> 0
      }
      yyF() {
        this.__wbg_generation !== NF && AF("dLF");
        return tF.trl8(this.__wbg_ptr) >>> 0
      }
      feed(FF) {
        this.__wbg_generation !== NF && AF("dLF");
        return tF.RqkS(this.__wbg_ptr, FF) >>> 0
      }
      constructor() {
        const FF = tF.d2Pg();
        return this.__wbg_ptr = FF, this.__wbg_generation = NF, CF.register(this, this.__wbg_ptr, this), this
      }
      FyF() {
        this.__wbg_generation !== NF && AF("dLF");
        return tF.ffZ8(this.__wbg_ptr) >>> 0
      }
      jyF() {
        this.__wbg_generation !== NF && AF("dLF");
        return tF.v25g(this.__wbg_ptr) >>> 0
      }
      OLF(FF, LF, yF) {
        this.__wbg_generation !== NF && AF("dLF");
        return 0 !== tF.Q3qh(this.__wbg_ptr, FF, LF, yF)
      }
      stage(FF) {
        this.__wbg_generation !== NF && AF("dLF");
        return tF.PJbt(this.__wbg_ptr, FF) >>> 0
      }
      step() {
        this.__wbg_generation !== NF && AF("dLF");
        return tF.yylj(this.__wbg_ptr) >>> 0
      }
    }

    function UF(FF, LF) {
      const yF = function(FF, LF, yF) {
          if (void 0 === yF) {
            const yF = qF.encode(FF),
              EF = LF(yF.length, 1) >>> 0;
            return bF().subarray(EF, EF + yF.length).set(yF), XF = yF.length, EF
          }
          let EF = FF.length,
            VF = LF(EF, 1) >>> 0;
          const UF = bF();
          let ZF = 0;
          for (; ZF < EF; ZF++) {
            const LF = FF.charCodeAt(ZF);
            if (LF > 127) break;
            UF[VF + ZF] = LF
          }
          if (ZF !== EF) {
            0 !== ZF && (FF = FF.slice(ZF)), VF = yF(VF, EF, EF = ZF + 3 * FF.length, 1) >>> 0;
            const LF = bF().subarray(VF + ZF, VF + EF);
            ZF += qF.encodeInto(FF, LF).written, VF = yF(VF, EF, ZF, 1) >>> 0
          }
          return XF = ZF, VF
        }(FF, tF.ZG5M, tF.wr9i),
        EF = XF,
        VF = tF.Wv14(yF, EF, LF);
      if (VF[1]) throw MF(VF[0])
    }

    function ZF() {
      tF.jBBZ()
    }

    function pF() {
      return tF.hmLp() >>> 0
    }

    function uF() {
      return MF(tF.wxhP())
    }

    function HF() {
      return {
        __proto__: null,
        tIe5: {
          __proto__: null,
          gdeD: function(FF, LF) {
            return JF(Error(GF(FF, LF)))
          },
          iqoF: function() {
            return JF(tF.memory)
          },
          CThA: function(FF, LF) {
            throw new Error(GF(FF, LF))
          },
          AC3S: function(FF, LF) {
            console.error(GF(FF, LF))
          },
          K1zM: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (VF.prototype[Symbol.dispose] = VF.prototype.free);
    let NF = 0;

    function rF(FF) {
      if ("undefined" === typeof FinalizationRegistry) return {
        register: () => {},
        unregister: () => {}
      };
      const LF = NF;
      return new FinalizationRegistry((yF => {
        LF === NF && void 0 !== tF && FF(yF)
      }))
    }

    function AF(FF) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_recorder's ${FF} was used after its instance was recycled (__wbg_reset)`)
    }
    let CF = rF((FF => tF.k9c7(FF, 1)));

    function JF(FF) {
      QF === vF.length && vF.push(vF.length + 1);
      const LF = QF;
      return QF = vF[LF], vF[LF] = FF, LF
    }

    function GF(FF, LF) {
      return function(FF, LF) {
        RF += LF, RF >= aF && (wF = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), wF.decode(), RF = LF);
        return wF.decode(bF().subarray(FF, FF + LF))
      }(FF >>> 0, LF)
    }
    let eF = null;

    function bF() {
      return null !== eF && 0 !== eF.byteLength || (eF = new Uint8Array(tF.memory.buffer)), eF
    }
    let vF = new Array(1024).fill(void 0);
    vF.push(void 0, null, !0, !1);
    let QF = vF.length;

    function MF(FF) {
      const LF = function(FF) {
        return vF[FF]
      }(FF);
      return function(FF) {
        FF < 1028 || (vF[FF] = QF, QF = FF)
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
      return fF = FF, tF = FF.exports, gF = LF, eF = null, tF.Yuj2(), tF
    }

    function PF(FF) {
      if (void 0 !== tF) return tF;
      void 0 !== FF && (Object.getPrototypeOf(FF) === Object.prototype ? ({
        module: FF
      } = FF) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const LF = HF();
      FF instanceof WebAssembly.Module || (FF = new WebAssembly.Module(FF));
      return kF(new WebAssembly.Instance(FF, LF), FF)
    }
    async function nF(FF) {
      if (void 0 !== tF) return tF;
      void 0 !== FF && (Object.getPrototypeOf(FF) === Object.prototype ? ({
        module_or_path: FF
      } = FF) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const LF = HF();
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

    function IF() {
      tF = void 0, fF = void 0, eF = null, vF = new Array(1024).fill(void 0), vF.push(void 0, null, !0, !1), QF = vF.length, NF++, CF = rF((FF => tF.k9c7(FF, 1)))
    }
    var DF = yF(3371),
      WF = yF(10305);
    const KF = 2;
    class cF extends Error {
      stage;
      constructor(FF, LF) {
        super((0, DF.w)(FF, LF), {
          cause: LF
        }), this.name = "BloxdRecorderWasmError", this.stage = FF
      }
    }
    let mF = null;
    const hF = function(FF) {
      let LF = null,
        yF = null,
        EF = null,
        VF = null;
      const UF = async () => {
        let yF = null;
        try {
          return yF = LF ??= (0, DF.z)(FF.url(), (0, WF.d)(FF.name, "optional")), await yF
        } catch (EF) {
          throw LF === yF && (LF = null), FF.error((0, DF.E)(EF), EF)
        }
      };
      return {
        load: () => {
          if (VF) return Promise.reject(VF);
          if (yF) return yF;
          const LF = (async () => {
            const LF = await UF();
            try {
              await FF.init(LF)
            } catch (yF) {
              throw FF.error("instantiate", yF)
            }
            return FF.bindings
          })();
          yF = LF, EF = LF;
          const ZF = () => {
            EF === LF && (EF = null)
          };
          return LF.then(ZF, (() => {
            ZF(), yF === LF && (yF = null)
          })), LF
        },
        prefetch: async () => {
          VF || yF || await UF()
        },
        markTrapped: LF => (VF ??= FF.error("call", LF), VF),
        unload: () => {
          VF || !FF.reset || EF || (FF.reset(), yF = null)
        }
      }
    }({
      name: "bloxd_wasm_recorder",
      url: () => new yF.U(yF(65294)),
      init: async FF => {
        await nF({
          module_or_path: FF
        }), mF = uF()
      },
      bindings: EF,
      error: (FF, LF) => new cF(FF, LF),
      reset: () => {
        IF(), mF = null
      }
    });

    function zF() {
      return hF.load()
    }

    function BF() {
      return hF.prefetch()
    }

    function oF(FF) {
      return hF.markTrapped(FF)
    }

    function sF() {
      hF.unload()
    }

    function SF() {
      return mF?.buffer.byteLength ?? 0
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