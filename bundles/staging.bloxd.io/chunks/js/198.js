export const id = 198;
export const ids = [198];
export const modules = {
  10297: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      loadPageShaderPackCompiler: () => JL
    });
    var EF = {};
    yF.r(EF), yF.d(EF, {
      zFF: () => VF,
      mY: () => UF,
      default: () => lF,
      MyF: () => ZF,
      wyF: () => pF,
      initSync: () => SF,
      HE: () => uF,
      TY: () => HF,
      ayF: () => NF,
      RyF: () => rF,
      dW: () => AF,
      qyF: () => CF,
      YK: () => JF,
      gyF: () => GF
    });
    class VF {
      static __wrap(FF) {
        const LF = Object.create(VF.prototype);
        return LF.__wbg_ptr = FF, bF.register(LF, LF.__wbg_ptr, LF), LF
      }
      __destroy_into_raw() {
        const FF = this.__wbg_ptr;
        return this.__wbg_ptr = 0, bF.unregister(this), FF
      }
      free() {
        const FF = this.__destroy_into_raw();
        BF.TlsR(FF, 0)
      }
      get fyF() {
        let FF, LF;
        try {
          const yF = BF.eWNo(this.__wbg_ptr);
          return FF = yF[0], LF = yF[1], RF(yF[0], yF[1])
        } finally {
          BF.N5oP(FF, LF, 1)
        }
      }
      get features() {
        const FF = BF.rMLy(this.__wbg_ptr);
        var LF = QF(FF[0], FF[1]);
        return BF.N5oP(FF[0], 4 * FF[1], 4), LF
      }
      get hooks() {
        const FF = BF.rRfG(this.__wbg_ptr);
        var LF = MF(FF[0], FF[1]).slice();
        return BF.N5oP(FF[0], 1 * FF[1], 1), LF
      }
      mapValidationMessage(FF, LF, yF, EF, VF) {
        let UF, ZF;
        try {
          const HF = BF.TYJz(this.__wbg_ptr, FF, LF, yF, vF(EF), vF(VF));
          var pF = HF[0],
            uF = HF[1];
          if (HF[3]) throw pF = 0, uF = 0, DF(HF[2]);
          return UF = pF, ZF = uF, RF(pF, uF)
        } finally {
          BF.N5oP(UF, ZF, 1)
        }
      }
      get moduleCodes() {
        const FF = BF.xYPr(this.__wbg_ptr);
        var LF = QF(FF[0], FF[1]);
        return BF.N5oP(FF[0], 4 * FF[1], 4), LF
      }
      get tyF() {
        let FF, LF;
        try {
          const yF = BF.FsuT(this.__wbg_ptr);
          return FF = yF[0], LF = yF[1], RF(yF[0], yF[1])
        } finally {
          BF.N5oP(FF, LF, 1)
        }
      }
      get reads() {
        const FF = BF.gsL5(this.__wbg_ptr);
        var LF = QF(FF[0], FF[1]);
        return BF.N5oP(FF[0], 4 * FF[1], 4), LF
      }
      get validationModuleCodes() {
        const FF = BF.C32A(this.__wbg_ptr);
        var LF = QF(FF[0], FF[1]);
        return BF.N5oP(FF[0], 4 * FF[1], 4), LF
      }
      get validationModuleKeys() {
        const FF = BF.GXxd(this.__wbg_ptr);
        var LF = MF(FF[0], FF[1]).slice();
        return BF.N5oP(FF[0], 1 * FF[1], 1), LF
      }
      get variantFlags() {
        const FF = BF.aUcK(this.__wbg_ptr);
        var LF, yF, EF = (LF = FF[0], yF = FF[1], LF >>>= 0, (null !== qF && 0 !== qF.byteLength || (qF = new Uint16Array(BF.memory.buffer)), qF).subarray(LF / 2, LF / 2 + yF)).slice();
        return BF.N5oP(FF[0], 2 * FF[1], 2), EF
      }
      get XyF() {
        let FF, LF;
        try {
          const yF = BF.xuFc(this.__wbg_ptr);
          return FF = yF[0], LF = yF[1], RF(yF[0], yF[1])
        } finally {
          BF.N5oP(FF, LF, 1)
        }
      }
    }

    function UF(FF, LF, yF, EF, UF, ZF, pF) {
      const uF = IF(FF, BF.CWV7),
        HF = oF,
        NF = IF(LF, BF.CWV7),
        rF = oF,
        AF = IF(yF, BF.CWV7),
        CF = oF,
        JF = nF(EF, BF.CWV7),
        GF = oF,
        eF = IF(UF, BF.CWV7),
        bF = oF,
        vF = IF(ZF, BF.CWV7),
        QF = oF,
        MF = IF(pF, BF.CWV7),
        wF = oF,
        aF = BF.IAF0(uF, HF, NF, rF, AF, CF, JF, GF, eF, bF, vF, QF, MF, wF);
      if (aF[2]) throw DF(aF[1]);
      return VF.__wrap(aF[0])
    }

    function ZF() {
      const FF = BF.oT8k();
      var LF = QF(FF[0], FF[1]);
      return BF.N5oP(FF[0], 4 * FF[1], 4), LF
    }

    function pF() {
      const FF = BF.gaQx();
      var LF = QF(FF[0], FF[1]);
      return BF.N5oP(FF[0], 4 * FF[1], 4), LF
    }

    function uF() {
      BF.bPdu()
    }

    function HF(FF, LF, yF, EF, VF) {
      let UF, ZF;
      try {
        const HF = IF(FF, BF.CWV7),
          NF = oF,
          rF = nF(LF, BF.CWV7),
          AF = oF,
          CF = IF(yF, BF.CWV7),
          JF = oF,
          GF = nF(EF, BF.CWV7),
          eF = oF,
          bF = function(FF, LF) {
            const yF = LF(1 * FF.length, 1) >>> 0;
            return tF().set(FF, yF / 1), oF = FF.length, yF
          }(VF, BF.CWV7),
          vF = oF,
          QF = BF.PRIX(HF, NF, rF, AF, CF, JF, GF, eF, bF, vF);
        var pF = QF[0],
          uF = QF[1];
        if (QF[3]) throw pF = 0, uF = 0, DF(QF[2]);
        return UF = pF, ZF = uF, RF(pF, uF)
      } finally {
        BF.N5oP(UF, ZF, 1)
      }
    }

    function NF() {
      let FF, LF;
      try {
        const yF = BF.siyD();
        return FF = yF[0], LF = yF[1], RF(yF[0], yF[1])
      } finally {
        BF.N5oP(FF, LF, 1)
      }
    }

    function rF(FF) {
      let LF, yF;
      try {
        const UF = BF.q0Za(FF);
        var EF = UF[0],
          VF = UF[1];
        if (UF[3]) throw EF = 0, VF = 0, DF(UF[2]);
        return LF = EF, yF = VF, RF(EF, VF)
      } finally {
        BF.N5oP(LF, yF, 1)
      }
    }

    function AF() {
      return BF.ifiM() >>> 0
    }

    function CF() {
      let FF, LF;
      try {
        const yF = BF.xoQK();
        return FF = yF[0], LF = yF[1], RF(yF[0], yF[1])
      } finally {
        BF.N5oP(FF, LF, 1)
      }
    }

    function JF(FF, LF) {
      let yF, EF;
      try {
        const ZF = IF(FF, BF.CWV7),
          pF = oF,
          uF = nF(LF, BF.CWV7),
          HF = oF,
          NF = BF.jAi1(ZF, pF, uF, HF);
        var VF = NF[0],
          UF = NF[1];
        if (NF[3]) throw VF = 0, UF = 0, DF(NF[2]);
        return yF = VF, EF = UF, RF(VF, UF)
      } finally {
        BF.N5oP(yF, EF, 1)
      }
    }

    function GF(FF) {
      let LF, yF;
      try {
        const UF = BF.jcHd(vF(FF));
        var EF = UF[0],
          VF = UF[1];
        if (UF[3]) throw EF = 0, VF = 0, DF(UF[2]);
        return LF = EF, yF = VF, RF(EF, VF)
      } finally {
        BF.N5oP(LF, yF, 1)
      }
    }

    function eF() {
      return {
        __proto__: null,
        BzYq: {
          __proto__: null,
          NpSK: function(FF, LF) {
            return vF(Error(RF(FF, LF)))
          },
          kuRI: function(FF) {
            return null === XF(FF)
          },
          czQb: function(FF) {
            return "string" === typeof XF(FF)
          },
          H5ct: function(FF, LF) {
            const yF = XF(LF),
              EF = "string" === typeof yF ? yF : void 0;
            var VF, UF = void 0 === (VF = EF) || null === VF ? 0 : function(FF, LF, yF) {
                if (void 0 === yF) {
                  const yF = mF.encode(FF),
                    EF = LF(yF.length, 1) >>> 0;
                  return tF().subarray(EF, EF + yF.length).set(yF), oF = yF.length, EF
                }
                let EF = FF.length,
                  VF = LF(EF, 1) >>> 0;
                const UF = tF();
                let ZF = 0;
                for (; ZF < EF; ZF++) {
                  const LF = FF.charCodeAt(ZF);
                  if (LF > 127) break;
                  UF[VF + ZF] = LF
                }
                if (ZF !== EF) {
                  0 !== ZF && (FF = FF.slice(ZF)), VF = yF(VF, EF, EF = ZF + 3 * FF.length, 1) >>> 0;
                  const LF = tF().subarray(VF + ZF, VF + EF);
                  ZF += mF.encodeInto(FF, LF).written, VF = yF(VF, EF, ZF, 1) >>> 0
                }
                return oF = ZF, VF
              }(EF, BF.CWV7, BF.FtV3),
              ZF = oF;
            aF().setInt32(FF + 4, ZF, !0), aF().setInt32(FF + 0, UF, !0)
          },
          yCon: function(FF, LF) {
            throw new Error(RF(FF, LF))
          },
          n2Zl: function(FF, LF) {
            return XF(FF).charCodeAt(LF >>> 0)
          },
          KDCT: function(FF, LF) {
            console.error(RF(FF, LF))
          },
          XSLC: function(FF) {
            return XF(FF).length
          },
          A7Zi: function(FF, LF) {
            return vF(RF(FF, LF))
          },
          JY8j: function(FF) {
            DF(FF)
          }
        }
      }
    }
    Symbol.dispose && (VF.prototype[Symbol.dispose] = VF.prototype.free);
    const bF = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((FF => BF.TlsR(FF, 1)));

    function vF(FF) {
      PF === kF.length && kF.push(kF.length + 1);
      const LF = PF;
      return PF = kF[LF], kF[LF] = FF, LF
    }

    function QF(FF, LF) {
      FF >>>= 0;
      const yF = aF(),
        EF = [];
      for (let VF = FF; VF < FF + 4 * LF; VF += 4) EF.push(DF(yF.getUint32(VF, !0)));
      return EF
    }

    function MF(FF, LF) {
      return FF >>>= 0, tF().subarray(FF / 1, FF / 1 + LF)
    }
    let wF = null;

    function aF() {
      return null !== wF && wF.buffer === BF.memory.buffer || (wF = new DataView(BF.memory.buffer)), wF
    }

    function RF(FF, LF) {
      return function(FF, LF) {
        cF += LF, cF >= KF && (WF = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), WF.decode(), cF = LF);
        return WF.decode(tF().subarray(FF, FF + LF))
      }(FF >>> 0, LF)
    }
    let qF = null;
    let gF = null;
    let fF = null;

    function tF() {
      return null !== fF && 0 !== fF.byteLength || (fF = new Uint8Array(BF.memory.buffer)), fF
    }

    function XF(FF) {
      return kF[FF]
    }
    let kF = new Array(1024).fill(void 0);
    kF.push(void 0, null, !0, !1);
    let PF = kF.length;

    function nF(FF, LF) {
      const yF = LF(4 * FF.length, 4) >>> 0;
      return (null !== gF && 0 !== gF.byteLength || (gF = new Uint32Array(BF.memory.buffer)), gF).set(FF, yF / 4), oF = FF.length, yF
    }

    function IF(FF, LF) {
      const yF = LF(4 * FF.length, 4) >>> 0,
        EF = aF();
      for (let VF = 0; VF < FF.length; VF++) EF.setUint32(yF + 4 * VF, vF(FF[VF]), !0);
      return oF = FF.length, yF
    }

    function DF(FF) {
      const LF = XF(FF);
      return function(FF) {
        FF < 1028 || (kF[FF] = PF, PF = FF)
      }(FF), LF
    }
    let WF = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    WF.decode();
    const KF = 2146435072;
    let cF = 0;
    const mF = new TextEncoder;
    "encodeInto" in mF || (mF.encodeInto = function(FF, LF) {
      const yF = mF.encode(FF);
      return LF.set(yF), {
        read: FF.length,
        written: yF.length
      }
    });
    let hF, zF, BF, oF = 0;

    function sF(FF, LF) {
      return zF = FF, BF = FF.exports, hF = LF, wF = null, qF = null, gF = null, fF = null, BF.oSeP(), BF
    }

    function SF(FF) {
      if (void 0 !== BF) return BF;
      void 0 !== FF && (Object.getPrototypeOf(FF) === Object.prototype ? ({
        module: FF
      } = FF) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const LF = eF();
      FF instanceof WebAssembly.Module || (FF = new WebAssembly.Module(FF));
      return sF(new WebAssembly.Instance(FF, LF), FF)
    }
    async function lF(FF) {
      if (void 0 !== BF) return BF;
      void 0 !== FF && (Object.getPrototypeOf(FF) === Object.prototype ? ({
        module_or_path: FF
      } = FF) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const LF = eF();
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
      return sF(yF, EF)
    }
    var OF = yF(3371),
      jF = yF(10305);
    class YF extends Error {
      stage;
      constructor(FF, LF) {
        super((0, OF.w)(FF, LF), {
          cause: LF
        }), this.name = "BloxdShaderPackWasmLoadError", this.stage = FF
      }
    }
    let xF = null,
      TF = null;

    function iF() {
      return xF ? Promise.resolve(xF) : (TF || (TF = async function() {
        let FF;
        try {
          FF = await (0, OF.z)(new yF.U(yF(10308)), (0, jF.d)("bloxd_wasm_shader_pack", "optional"))
        } catch (LF) {
          throw new YF((0, OF.E)(LF), LF)
        }
        try {
          await lF({
            module_or_path: FF
          })
        } catch (LF) {
          throw new YF("instantiate", LF)
        }
        return xF = EF, xF
      }(), TF.then(void 0, (() => {
        TF = null
      }))), TF)
    }
    var dF = yF(10318);

    function FL(FF) {
      let [LF, yF, EF, VF] = FF;
      const UF = {
        file: LF,
        line: yF,
        message: EF
      };
      return VF && (UF.variants = VF.map(dF.m)), UF
    }

    function LL(FF) {
      return JSON.parse(FF).map(FL)
    }

    function yL(FF, LF) {
      if (!Number.isInteger(FF) || FF < 0 || FF > 4294967295) throw new Error(`${LF} ${FF} is not a whole number from 0 to 4294967295`);
      return FF
    }

    function EL(FF) {
      return [FF.named.map((FF => FF.name)), Uint32Array.from(FF.named, (FF => yL(FF.id, "Texture ID")))]
    }
    const VL = new WeakMap;
    const UL = new WeakMap,
      ZL = new WeakSet;

    function pL(FF, LF) {
      if (ZL.has(FF)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
      try {
        return LF()
      } catch (yF) {
        throw yF instanceof WebAssembly.RuntimeError && ZL.add(FF), yF
      }
    }

    function uL(FF) {
      let LF = UL.get(FF);
      if (!LF) {
        let yF, EF;
        LF = {
          mY: (LF, yF) => pL(FF, (() => function(FF, LF, yF) {
            const EF = FF.mY(LF.map((FF => FF.path)), LF.map((FF => FF.source)), ...EL(yF), yF.aliases.map((FF => FF.name)), yF.aliases.map((FF => FF.texture)), yF.aliases.map((FF => FF.kind)));
            let VF = !1;
            try {
              const FF = EF.validationModuleCodes,
                LF = Array.from(EF.validationModuleKeys, ((LF, yF) => ({
                  key: (0, dF.m)(LF),
                  code: FF[yF]
                }))),
                yF = {
                  errors: LL(EF.fyF),
                  offInStrict: LL(EF.tyF),
                  warnings: LL(EF.XyF),
                  variants: (0, dF.f)(EF),
                  validationModules: LF,
                  features: EF.features
                };
              return LF.forEach(((FF, LF) => {
                VL.set(FF, {
                  pack: EF,
                  index: LF
                })
              })), VF = LF.length > 0, yF
            } finally {
              VF || EF.free()
            }
          }(FF, LF, yF))),
          mapValidationMessage: (LF, yF) => {
            const EF = VL.get(LF);
            if (!EF) throw new Error("mapValidationMessage takes a validation module this compiler made");
            return FL(JSON.parse(pL(FF, (() => EF.pack.mapValidationMessage(EF.index, yF.lineNum, yF.linePos, yF.message, yF.type)))))
          },
          TY: LF => pL(FF, (() => function(FF, LF) {
            const yF = new Int32Array(LF.length),
              EF = [];
            return LF.forEach(((FF, LF) => {
              yF[LF] = FF.variants ? FF.variants.length : -1;
              for (const yF of FF.variants ?? []) EF.push((0, dF.j)(yF))
            })), LL(FF.TY(LF.map((FF => FF.file)), Uint32Array.from(LF, (FF => yL(FF.line, "Diagnostic line"))), LF.map((FF => FF.message)), yF, Uint8Array.from(EF)))
          }(FF, LF))),
          YK: LF => pL(FF, (() => FF.YK(...EL(LF)))),
          get SHADER_PACK_HEADER_VERSION() {
            return yF ??= pL(FF, (() => FF.qyF())), yF
          },
          get DEFAULT_SHADER_PACK_FILES() {
            return EF ??= pL(FF, (() => {
              const LF = FF.wyF();
              return FF.MyF().map(((FF, yF) => ({
                path: FF,
                source: LF[yF]
              })))
            })), EF
          },
          gyF: LF => pL(FF, (() => FF.gyF(LF))),
          resolveHeader: LF => pL(FF, (() => FF.RyF((0, dF.j)(LF)))),
          ayF: () => pL(FF, (() => FF.ayF()))
        }, UL.set(FF, LF)
      }
      return LF
    }
    var HL = yF(6244),
      NL = yF(952),
      rL = yF(10313);
    const AL = "bloxdShaderPackWasmFailureReported";
    let CL = null;

    function JL() {
      return CL ??= async function() {
        if ("undefined" === typeof WebAssembly) return GL("unsupported", "This browser has no WebAssembly"), null;
        const FF = (0, rL.c)().then((() => !0), (FF => (console.error("Could not load the shader pack textures, so shader packs can't run", FF), !1)));
        try {
          await (0, NL.g)();
          const LF = await async function() {
            let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : iF;
            return uL(await FF())
          }();
          return await FF ? LF : null
        } catch (LF) {
          const FF = LF instanceof Error ? LF.message : String(LF);
          return GL(HL.d[LF instanceof YF ? LF.stage : "instantiate"], FF), null
        }
      }(), CL
    }

    function GL(FF, LF) {
      (0, HL.j)(AL, `Shader pack wasm ${FF}, so shader packs can't run: ${LF}`, LF, `shader_pack_${FF}`)
    }
  },
  10308: (FF, LF, yF) => {
    FF.exports = yF.p + "static/media/bloxd_wasm_shader_pack_bg.bb19ad0e4548a34bc7ce.wasm"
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
  10318: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => tF,
      f: () => XF,
      j: () => qF,
      m: () => RF
    });
    var EF = yF(5871);
    const VF = 8,
      UF = 3,
      ZF = 1,
      pF = 2,
      uF = 4,
      HF = 8,
      NF = 16,
      rF = 32,
      AF = 64,
      CF = 128,
      JF = 256,
      GF = 512,
      eF = 1024,
      bF = 2048,
      vF = 16384,
      QF = 32768,
      MF = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", EF.n, EF.k];

    function wF(FF) {
      if (!FF) return 0;
      const LF = MF.indexOf(FF);
      if (LF <= 0) throw new Error(`"${FF}" is not a shader pack hook function`);
      return LF
    }

    function aF(FF) {
      if (0 === FF) return null;
      const LF = MF[FF];
      if (void 0 === LF) throw new Error(`${FF} is not a shader pack hook function id`);
      return LF
    }

    function RF(FF) {
      const LF = EF.d.length;
      return {
        strict: FF >= LF,
        program: EF.d[FF % LF]
      }
    }

    function qF(FF) {
      return Number(FF.strict) * EF.d.length + EF.d.indexOf(FF.program)
    }

    function gF(FF) {
      return "" === FF ? [] : FF.split(" ")
    }

    function fF(FF) {
      if (null === FF) return 0;
      if (FF === EF.n) return JF;
      if (FF === EF.k) return GF;
      throw new Error(`"${FF}" is not what bloxdSky calls`)
    }

    function tF(FF) {
      const LF = {
        variantFlags: new Uint16Array(VF),
        hooks: new Uint8Array(VF * UF),
        moduleCodes: Array(VF).fill(""),
        reads: Array(2 * VF).fill("")
      };
      for (const yF of FF) {
        const FF = qF(yF.key),
          EF = (FF, LF) => null === yF.hooks.surface || yF.reads.fragment.includes(FF) ? 0 : LF;
        LF.variantFlags[FF] = (yF.sceneDepth ? ZF : 0) | (yF.movesVertices ? pF : 0) | (yF.sunShadow ? uF : 0) | (yF.airShadow ? HF : 0) | (yF.discards ? NF : 0) | EF("localPosition", rF) | EF("enchantSpeed", AF) | EF("enchantTier", CF) | fF(yF.sky) | (yF.noise ? eF : 0) | (yF.stars ? bF : 0) | (yF.texel ? vF : 0) | (yF.skyCells ? QF : 0), LF.hooks[FF * UF] = wF(yF.hooks.vertex), LF.hooks[FF * UF + 1] = wF(yF.hooks.surface), LF.hooks[FF * UF + 2] = wF(yF.hooks.light), LF.moduleCodes[FF] = yF.moduleCode, LF.reads[2 * FF] = yF.reads.vertex.join(" "), LF.reads[2 * FF + 1] = yF.reads.fragment.join(" ")
      }
      if (FF.some((FF => void 0 !== FF.retryModuleCode))) {
        const yF = Array(VF).fill("");
        for (const LF of FF) yF[qF(LF.key)] = LF.retryModuleCode ?? "";
        LF.moduleCodes.push(...yF)
      }
      return LF
    }

    function XF(FF) {
      const {
        hooks: LF,
        moduleCodes: yF,
        reads: rF
      } = FF;
      return Array.from(FF.variantFlags, ((FF, AF) => {
        const CF = AF * UF,
          MF = yF[VF + AF];
        return {
          key: RF(AF),
          hooks: {
            vertex: aF(LF[CF]),
            surface: aF(LF[CF + 1]),
            light: aF(LF[CF + 2])
          },
          moduleCode: yF[AF],
          sceneDepth: 0 !== (FF & ZF),
          sunShadow: 0 !== (FF & uF),
          airShadow: 0 !== (FF & HF),
          movesVertices: 0 !== (FF & pF),
          discards: 0 !== (FF & NF),
          sky: 0 !== (FF & JF) ? EF.n : 0 !== (FF & GF) ? EF.k : null,
          noise: 0 !== (FF & eF),
          stars: 0 !== (FF & bF),
          texel: 0 !== (FF & vF),
          skyCells: 0 !== (FF & QF),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(yF[AF]),
          reads: {
            vertex: gF(rF[2 * AF]),
            fragment: gF(rF[2 * AF + 1])
          },
          ...MF ? {
            retryModuleCode: MF
          } : {}
        }
      }))
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);