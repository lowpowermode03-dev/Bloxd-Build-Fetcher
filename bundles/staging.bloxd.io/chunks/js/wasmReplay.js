export const id = 91;
export const ids = [91];
export const modules = {
  65301: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/bloxd_wasm_replay_bg.ad6af10c0bdcd3491fc0.wasm"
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
  },
  65297: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      BloxdReplayWasmError: () => mF,
      loadReplayModule: () => lF,
      markReplayTrapped: () => YF,
      replayMemoryBytes: () => jF,
      unloadReplayModule: () => OF
    });
    var EF = {};
    yF.r(EF), yF.d(EF, {
      EyF: () => VF,
      wC: () => WF,
      sy: () => UF,
      default: () => DF,
      initSync: () => IF,
      HE: () => ZF,
      QFF: () => pF,
      VyF: () => uF
    });
    class VF {
      __destroy_into_raw() {
        this.__wbg_generation !== NF && AF("EyF");
        const FF = this.__wbg_ptr;
        return this.__wbg_ptr = 0, CF.unregister(this), FF
      }
      free() {
        if (this.__wbg_generation !== NF) return void(this.__wbg_ptr = 0);
        const FF = this.__destroy_into_raw();
        kF.ahbG(FF, 0)
      }
      pyF(FF, LF, yF, EF, VF, UF) {
        this.__wbg_generation !== NF && AF("EyF"), kF.tQqz(this.__wbg_ptr, FF, LF, yF, EF, VF, UF)
      }
      close() {
        this.__wbg_generation !== NF && AF("EyF"), kF.oRyM(this.__wbg_ptr)
      }
      crop(FF, LF) {
        this.__wbg_generation !== NF && AF("EyF"), kF.KOYX(this.__wbg_ptr, FF, LF)
      }
      NyF(FF, LF) {
        this.__wbg_generation !== NF && AF("EyF"), kF.MBky(this.__wbg_ptr, FF, LF)
      }
      CyF() {
        this.__wbg_generation !== NF && AF("EyF");
        return kF.NUOr(this.__wbg_ptr) >>> 0
      }
      AyF() {
        this.__wbg_generation !== NF && AF("EyF");
        return kF.enMe(this.__wbg_ptr) >>> 0
      }
      JyF() {
        this.__wbg_generation !== NF && AF("EyF");
        return kF.Eko3(this.__wbg_ptr) >>> 0
      }
      GyF() {
        this.__wbg_generation !== NF && AF("EyF");
        return kF.TbSm(this.__wbg_ptr) >>> 0
      }
      HyF(FF, LF) {
        this.__wbg_generation !== NF && AF("EyF"), kF.xdIg(this.__wbg_ptr, FF, LF)
      }
      constructor() {
        const FF = kF.CWuG();
        return this.__wbg_ptr = FF, this.__wbg_generation = NF, CF.register(this, this.__wbg_ptr, this), this
      }
      open() {
        this.__wbg_generation !== NF && AF("EyF"), kF.chVn(this.__wbg_ptr)
      }
      FyF() {
        this.__wbg_generation !== NF && AF("EyF");
        return kF.HH25(this.__wbg_ptr) >>> 0
      }
      pause() {
        this.__wbg_generation !== NF && AF("EyF"), kF.pETj(this.__wbg_ptr)
      }
      play() {
        this.__wbg_generation !== NF && AF("EyF"), kF.v3yb(this.__wbg_ptr)
      }
      save() {
        this.__wbg_generation !== NF && AF("EyF");
        return kF.H26e(this.__wbg_ptr) >>> 0
      }
      eyF() {
        this.__wbg_generation !== NF && AF("EyF"), kF.x1zI(this.__wbg_ptr)
      }
      seek(FF, LF) {
        this.__wbg_generation !== NF && AF("EyF"), kF.jlhb(this.__wbg_ptr, FF, LF)
      }
      vyF(FF) {
        this.__wbg_generation !== NF && AF("EyF"), kF.HZiP(this.__wbg_ptr, FF)
      }
      UyF(FF) {
        this.__wbg_generation !== NF && AF("EyF");
        const LF = wF(FF, kF.kDBL, kF.SBOe),
          yF = PF;
        kF.Cd8E(this.__wbg_ptr, LF, yF)
      }
      uyF(FF, LF) {
        this.__wbg_generation !== NF && AF("EyF");
        const yF = function(FF, LF) {
            const yF = LF(8 * FF.length, 8) >>> 0;
            return function() {
              null !== GF && 0 !== GF.byteLength || (GF = new Float64Array(kF.memory.buffer));
              return GF
            }().set(FF, yF / 8), PF = FF.length, yF
          }(LF, kF.kDBL),
          EF = PF;
        kF.atW5(this.__wbg_ptr, FF, yF, EF)
      }
      ZyF(FF, LF) {
        this.__wbg_generation !== NF && AF("EyF"), kF.HdZK(this.__wbg_ptr, FF, LF)
      }
      byF(FF) {
        this.__wbg_generation !== NF && AF("EyF"), kF.r6rg(this.__wbg_ptr, FF)
      }
      stage(FF) {
        this.__wbg_generation !== NF && AF("EyF");
        return kF.DO8f(this.__wbg_ptr, FF) >>> 0
      }
      step(FF, LF) {
        this.__wbg_generation !== NF && AF("EyF");
        return kF.rork(this.__wbg_ptr, FF, LF) >>> 0
      }
    }

    function UF(FF, LF) {
      const yF = wF(FF, kF.kDBL, kF.SBOe),
        EF = PF,
        VF = kF.rIpx(yF, EF, LF);
      if (VF[1]) throw aF(VF[0])
    }

    function ZF() {
      kF.OrHg()
    }

    function pF() {
      return kF.l3BG() >>> 0
    }

    function uF() {
      return aF(kF.PzwN())
    }

    function HF() {
      return {
        __proto__: null,
        wXiD: {
          __proto__: null,
          vQR0: function(FF, LF) {
            return JF(Error(eF(FF, LF)))
          },
          fOXQ: function() {
            return JF(kF.memory)
          },
          P8vq: function(FF, LF) {
            throw new Error(eF(FF, LF))
          },
          CKrL: function(FF, LF) {
            console.error(eF(FF, LF))
          },
          s39o: function() {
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
        LF === NF && void 0 !== kF && FF(yF)
      }))
    }

    function AF(FF) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_replay's ${FF} was used after its instance was recycled (__wbg_reset)`)
    }
    let CF = rF((FF => kF.ahbG(FF, 1)));

    function JF(FF) {
      MF === QF.length && QF.push(QF.length + 1);
      const LF = MF;
      return MF = QF[LF], QF[LF] = FF, LF
    }
    let GF = null;

    function eF(FF, LF) {
      return function(FF, LF) {
        gF += LF, gF >= qF && (RF = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), RF.decode(), gF = LF);
        return RF.decode(vF().subarray(FF, FF + LF))
      }(FF >>> 0, LF)
    }
    let bF = null;

    function vF() {
      return null !== bF && 0 !== bF.byteLength || (bF = new Uint8Array(kF.memory.buffer)), bF
    }
    let QF = new Array(1024).fill(void 0);
    QF.push(void 0, null, !0, !1);
    let MF = QF.length;

    function wF(FF, LF, yF) {
      if (void 0 === yF) {
        const yF = fF.encode(FF),
          EF = LF(yF.length, 1) >>> 0;
        return vF().subarray(EF, EF + yF.length).set(yF), PF = yF.length, EF
      }
      let EF = FF.length,
        VF = LF(EF, 1) >>> 0;
      const UF = vF();
      let ZF = 0;
      for (; ZF < EF; ZF++) {
        const LF = FF.charCodeAt(ZF);
        if (LF > 127) break;
        UF[VF + ZF] = LF
      }
      if (ZF !== EF) {
        0 !== ZF && (FF = FF.slice(ZF)), VF = yF(VF, EF, EF = ZF + 3 * FF.length, 1) >>> 0;
        const LF = vF().subarray(VF + ZF, VF + EF);
        ZF += fF.encodeInto(FF, LF).written, VF = yF(VF, EF, ZF, 1) >>> 0
      }
      return PF = ZF, VF
    }

    function aF(FF) {
      const LF = function(FF) {
        return QF[FF]
      }(FF);
      return function(FF) {
        FF < 1028 || (QF[FF] = MF, MF = FF)
      }(FF), LF
    }
    let RF = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    RF.decode();
    const qF = 2146435072;
    let gF = 0;
    const fF = new TextEncoder;
    "encodeInto" in fF || (fF.encodeInto = function(FF, LF) {
      const yF = fF.encode(FF);
      return LF.set(yF), {
        read: FF.length,
        written: yF.length
      }
    });
    let tF, XF, kF, PF = 0;

    function nF(FF, LF) {
      return XF = FF, kF = FF.exports, tF = LF, GF = null, bF = null, kF.Nyx6(), kF
    }

    function IF(FF) {
      if (void 0 !== kF) return kF;
      void 0 !== FF && (Object.getPrototypeOf(FF) === Object.prototype ? ({
        module: FF
      } = FF) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const LF = HF();
      FF instanceof WebAssembly.Module || (FF = new WebAssembly.Module(FF));
      return nF(new WebAssembly.Instance(FF, LF), FF)
    }
    async function DF(FF) {
      if (void 0 !== kF) return kF;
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
      return nF(yF, EF)
    }

    function WF() {
      kF = void 0, XF = void 0, GF = null, bF = null, QF = new Array(1024).fill(void 0), QF.push(void 0, null, !0, !1), MF = QF.length, NF++, CF = rF((FF => kF.ahbG(FF, 1)))
    }
    var KF = yF(3371),
      cF = yF(10305);
    class mF extends Error {
      stage;
      constructor(FF, LF) {
        super((0, KF.w)(FF, LF), {
          cause: LF
        }), this.name = "BloxdReplayWasmError", this.stage = FF
      }
    }
    let hF = null,
      zF = null,
      BF = Promise.resolve(),
      oF = 0,
      sF = null,
      SF = null;

    function lF() {
      if (SF) return Promise.reject(SF);
      if (zF) return zF;
      const FF = oF,
        LF = BF,
        VF = (async () => {
          let VF;
          await LF, hF ??= (0, KF.z)(new yF.U(yF(65301)), (0, cF.d)("bloxd_wasm_replay", "optional"));
          try {
            VF = await hF
          } catch (UF) {
            throw hF = null, new mF((0, KF.E)(UF), UF)
          }
          if (FF !== oF) throw new mF("instantiate", new Error("unloaded while loading"));
          try {
            await DF({
              module_or_path: VF
            })
          } catch (UF) {
            throw WF(), new mF("instantiate", UF)
          }
          if (FF !== oF) throw WF(), new mF("instantiate", new Error("unloaded while loading"));
          return sF = uF(), EF
        })();
      return zF = VF, BF = VF.catch((() => {})), VF.catch((() => {
        zF === VF && (zF = null)
      })), VF
    }

    function OF() {
      SF || xF()
    }

    function jF() {
      return sF?.buffer.byteLength ?? 0
    }

    function YF(FF) {
      return SF || (SF = new mF("call", FF), xF()), SF
    }

    function xF() {
      oF++, WF(), zF = null, sF = null
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);