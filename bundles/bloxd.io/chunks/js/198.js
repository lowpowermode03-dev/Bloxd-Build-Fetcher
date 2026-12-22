export const id = 198;
export const ids = [198];
export const modules = {
  10102: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      loadPageShaderPackCompiler: () => vL
    });
    var AI = {};
    eI.r(AI), eI.d(AI, {
      fII: () => XI,
      Bx: () => aI,
      default: () => RI,
      iLI: () => KI,
      VLI: () => SI,
      initSync: () => rI,
      we: () => fI,
      Cx: () => GI,
      ELI: () => uI,
      xLI: () => yI,
      gM: () => TI,
      YLI: () => HI,
      kN: () => vI,
      rLI: () => cI
    });
    class XI {
      static __wrap(II) {
        const LI = Object.create(XI.prototype);
        return LI.__wbg_ptr = II, BI.register(LI, LI.__wbg_ptr, LI), LI
      }
      __destroy_into_raw() {
        const II = this.__wbg_ptr;
        return this.__wbg_ptr = 0, BI.unregister(this), II
      }
      free() {
        const II = this.__destroy_into_raw();
        EI.vQy8(II, 0)
      }
      get RLI() {
        let II, LI;
        try {
          const eI = EI.kkCZ(this.__wbg_ptr);
          return II = eI[0], LI = eI[1], wI(eI[0], eI[1])
        } finally {
          EI.gSld(II, LI, 1)
        }
      }
      get features() {
        const II = EI.XbkQ(this.__wbg_ptr);
        var LI = pI(II[0], II[1]);
        return EI.gSld(II[0], 4 * II[1], 4), LI
      }
      get hooks() {
        const II = EI.pTAb(this.__wbg_ptr);
        var LI = zI(II[0], II[1]).slice();
        return EI.gSld(II[0], 1 * II[1], 1), LI
      }
      mapValidationMessage(II, LI, eI, AI, XI) {
        let aI, KI;
        try {
          const GI = EI.vgLj(this.__wbg_ptr, II, LI, eI, hI(AI), hI(XI));
          var SI = GI[0],
            fI = GI[1];
          if (GI[3]) throw SI = 0, fI = 0, MI(GI[2]);
          return aI = SI, KI = fI, wI(SI, fI)
        } finally {
          EI.gSld(aI, KI, 1)
        }
      }
      get moduleCodes() {
        const II = EI.ibeP(this.__wbg_ptr);
        var LI = pI(II[0], II[1]);
        return EI.gSld(II[0], 4 * II[1], 4), LI
      }
      get qLI() {
        let II, LI;
        try {
          const eI = EI.D1zz(this.__wbg_ptr);
          return II = eI[0], LI = eI[1], wI(eI[0], eI[1])
        } finally {
          EI.gSld(II, LI, 1)
        }
      }
      get reads() {
        const II = EI.ryzI(this.__wbg_ptr);
        var LI = pI(II[0], II[1]);
        return EI.gSld(II[0], 4 * II[1], 4), LI
      }
      get validationModuleCodes() {
        const II = EI.Yc7N(this.__wbg_ptr);
        var LI = pI(II[0], II[1]);
        return EI.gSld(II[0], 4 * II[1], 4), LI
      }
      get validationModuleKeys() {
        const II = EI.CQ6C(this.__wbg_ptr);
        var LI = zI(II[0], II[1]).slice();
        return EI.gSld(II[0], 1 * II[1], 1), LI
      }
      get variantFlags() {
        const II = EI.IAOj(this.__wbg_ptr);
        var LI, eI, AI = (LI = II[0], eI = II[1], LI >>>= 0, (null !== mI && 0 !== mI.byteLength || (mI = new Uint16Array(EI.memory.buffer)), mI).subarray(LI / 2, LI / 2 + eI)).slice();
        return EI.gSld(II[0], 2 * II[1], 2), AI
      }
      get tLI() {
        let II, LI;
        try {
          const eI = EI.vyAt(this.__wbg_ptr);
          return II = eI[0], LI = eI[1], wI(eI[0], eI[1])
        } finally {
          EI.gSld(II, LI, 1)
        }
      }
    }

    function aI(II, LI, eI, AI, aI, KI, SI) {
      const fI = OI(II, EI.DBgo),
        GI = xI,
        uI = OI(LI, EI.DBgo),
        yI = xI,
        TI = OI(eI, EI.DBgo),
        HI = xI,
        vI = DI(AI, EI.DBgo),
        cI = xI,
        JI = OI(aI, EI.DBgo),
        BI = xI,
        hI = OI(KI, EI.DBgo),
        pI = xI,
        zI = OI(SI, EI.DBgo),
        dI = xI,
        CI = EI.dWPg(fI, GI, uI, yI, TI, HI, vI, cI, JI, BI, hI, pI, zI, dI);
      if (CI[2]) throw MI(CI[1]);
      return XI.__wrap(CI[0])
    }

    function KI() {
      const II = EI.R4BV();
      var LI = pI(II[0], II[1]);
      return EI.gSld(II[0], 4 * II[1], 4), LI
    }

    function SI() {
      const II = EI.ZiEc();
      var LI = pI(II[0], II[1]);
      return EI.gSld(II[0], 4 * II[1], 4), LI
    }

    function fI() {
      EI.nEH4()
    }

    function GI(II, LI, eI, AI, XI) {
      let aI, KI;
      try {
        const GI = OI(II, EI.DBgo),
          uI = xI,
          yI = DI(LI, EI.DBgo),
          TI = xI,
          HI = OI(eI, EI.DBgo),
          vI = xI,
          cI = DI(AI, EI.DBgo),
          JI = xI,
          BI = function(II, LI) {
            const eI = LI(1 * II.length, 1) >>> 0;
            return WI().set(II, eI / 1), xI = II.length, eI
          }(XI, EI.DBgo),
          hI = xI,
          pI = EI.l8lV(GI, uI, yI, TI, HI, vI, cI, JI, BI, hI);
        var SI = pI[0],
          fI = pI[1];
        if (pI[3]) throw SI = 0, fI = 0, MI(pI[2]);
        return aI = SI, KI = fI, wI(SI, fI)
      } finally {
        EI.gSld(aI, KI, 1)
      }
    }

    function uI() {
      let II, LI;
      try {
        const eI = EI.CtAV();
        return II = eI[0], LI = eI[1], wI(eI[0], eI[1])
      } finally {
        EI.gSld(II, LI, 1)
      }
    }

    function yI(II) {
      let LI, eI;
      try {
        const aI = EI.PdPG(II);
        var AI = aI[0],
          XI = aI[1];
        if (aI[3]) throw AI = 0, XI = 0, MI(aI[2]);
        return LI = AI, eI = XI, wI(AI, XI)
      } finally {
        EI.gSld(LI, eI, 1)
      }
    }

    function TI() {
      return EI.XKYb() >>> 0
    }

    function HI() {
      let II, LI;
      try {
        const eI = EI.A5HE();
        return II = eI[0], LI = eI[1], wI(eI[0], eI[1])
      } finally {
        EI.gSld(II, LI, 1)
      }
    }

    function vI(II, LI) {
      let eI, AI;
      try {
        const KI = OI(II, EI.DBgo),
          SI = xI,
          fI = DI(LI, EI.DBgo),
          GI = xI,
          uI = EI.OYXu(KI, SI, fI, GI);
        var XI = uI[0],
          aI = uI[1];
        if (uI[3]) throw XI = 0, aI = 0, MI(uI[2]);
        return eI = XI, AI = aI, wI(XI, aI)
      } finally {
        EI.gSld(eI, AI, 1)
      }
    }

    function cI(II) {
      let LI, eI;
      try {
        const aI = EI.J8Kq(hI(II));
        var AI = aI[0],
          XI = aI[1];
        if (aI[3]) throw AI = 0, XI = 0, MI(aI[2]);
        return LI = AI, eI = XI, wI(AI, XI)
      } finally {
        EI.gSld(LI, eI, 1)
      }
    }

    function JI() {
      return {
        __proto__: null,
        uGjj: {
          __proto__: null,
          tjVf: function(II, LI) {
            return hI(Error(wI(II, LI)))
          },
          uBEa: function(II) {
            return null === FI(II)
          },
          IQBS: function(II) {
            return "string" === typeof FI(II)
          },
          EcdX: function(II, LI) {
            const eI = FI(LI),
              AI = "string" === typeof eI ? eI : void 0;
            var XI, aI = void 0 === (XI = AI) || null === XI ? 0 : function(II, LI, eI) {
                if (void 0 === eI) {
                  const eI = QI.encode(II),
                    AI = LI(eI.length, 1) >>> 0;
                  return WI().subarray(AI, AI + eI.length).set(eI), xI = eI.length, AI
                }
                let AI = II.length,
                  XI = LI(AI, 1) >>> 0;
                const aI = WI();
                let KI = 0;
                for (; KI < AI; KI++) {
                  const LI = II.charCodeAt(KI);
                  if (LI > 127) break;
                  aI[XI + KI] = LI
                }
                if (KI !== AI) {
                  0 !== KI && (II = II.slice(KI)), XI = eI(XI, AI, AI = KI + 3 * II.length, 1) >>> 0;
                  const LI = WI().subarray(XI + KI, XI + AI);
                  KI += QI.encodeInto(II, LI).written, XI = eI(XI, AI, KI, 1) >>> 0
                }
                return xI = KI, XI
              }(AI, EI.DBgo, EI.Jiag),
              KI = xI;
            CI().setInt32(II + 4, KI, !0), CI().setInt32(II + 0, aI, !0)
          },
          qXEn: function(II, LI) {
            throw new Error(wI(II, LI))
          },
          C4Ly: function(II, LI) {
            return FI(II).charCodeAt(LI >>> 0)
          },
          JRzh: function(II, LI) {
            console.error(wI(II, LI))
          },
          O2PL: function(II) {
            return FI(II).length
          },
          Sjxy: function(II, LI) {
            return hI(wI(II, LI))
          },
          oEfE: function(II) {
            MI(II)
          }
        }
      }
    }
    Symbol.dispose && (XI.prototype[Symbol.dispose] = XI.prototype.free);
    const BI = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((II => EI.vQy8(II, 1)));

    function hI(II) {
      nI === lI.length && lI.push(lI.length + 1);
      const LI = nI;
      return nI = lI[LI], lI[LI] = II, LI
    }

    function pI(II, LI) {
      II >>>= 0;
      const eI = CI(),
        AI = [];
      for (let XI = II; XI < II + 4 * LI; XI += 4) AI.push(MI(eI.getUint32(XI, !0)));
      return AI
    }

    function zI(II, LI) {
      return II >>>= 0, WI().subarray(II / 1, II / 1 + LI)
    }
    let dI = null;

    function CI() {
      return null !== dI && dI.buffer === EI.memory.buffer || (dI = new DataView(EI.memory.buffer)), dI
    }

    function wI(II, LI) {
      return function(II, LI) {
        jI += LI, jI >= ZI && (NI = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), NI.decode(), jI = LI);
        return NI.decode(WI().subarray(II, II + LI))
      }(II >>> 0, LI)
    }
    let mI = null;
    let UI = null;
    let sI = null;

    function WI() {
      return null !== sI && 0 !== sI.byteLength || (sI = new Uint8Array(EI.memory.buffer)), sI
    }

    function FI(II) {
      return lI[II]
    }
    let lI = new Array(1024).fill(void 0);
    lI.push(void 0, null, !0, !1);
    let nI = lI.length;

    function DI(II, LI) {
      const eI = LI(4 * II.length, 4) >>> 0;
      return (null !== UI && 0 !== UI.byteLength || (UI = new Uint32Array(EI.memory.buffer)), UI).set(II, eI / 4), xI = II.length, eI
    }

    function OI(II, LI) {
      const eI = LI(4 * II.length, 4) >>> 0,
        AI = CI();
      for (let XI = 0; XI < II.length; XI++) AI.setUint32(eI + 4 * XI, hI(II[XI]), !0);
      return xI = II.length, eI
    }

    function MI(II) {
      const LI = FI(II);
      return function(II) {
        II < 1028 || (lI[II] = nI, nI = II)
      }(II), LI
    }
    let NI = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    NI.decode();
    const ZI = 2146435072;
    let jI = 0;
    const QI = new TextEncoder;
    "encodeInto" in QI || (QI.encodeInto = function(II, LI) {
      const eI = QI.encode(II);
      return LI.set(eI), {
        read: II.length,
        written: eI.length
      }
    });
    let iI, VI, EI, xI = 0;

    function YI(II, LI) {
      return VI = II, EI = II.exports, iI = LI, dI = null, mI = null, UI = null, sI = null, EI.InFC(), EI
    }

    function rI(II) {
      if (void 0 !== EI) return EI;
      void 0 !== II && (Object.getPrototypeOf(II) === Object.prototype ? ({
        module: II
      } = II) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const LI = JI();
      II instanceof WebAssembly.Module || (II = new WebAssembly.Module(II));
      return YI(new WebAssembly.Instance(II, LI), II)
    }
    async function RI(II) {
      if (void 0 !== EI) return EI;
      void 0 !== II && (Object.getPrototypeOf(II) === Object.prototype ? ({
        module_or_path: II
      } = II) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const LI = JI();
      ("string" === typeof II || "function" === typeof Request && II instanceof Request || "function" === typeof URL && II instanceof URL) && (II = fetch(II));
      const {
        instance: eI,
        module: AI
      } = await async function(II, LI) {
        if ("function" === typeof Response && II instanceof Response) {
          if (!II.ok) throw new Error(`failed to fetch Wasm: ${II.status} ${II.statusText} fetching '${II.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(II, LI)
          } catch (eI) {
            if (! function(II) {
                switch (II) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(II.type) || "application/wasm" === II.headers.get("Content-Type")) throw eI;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", eI)
          }
          const AI = await II.arrayBuffer();
          return await WebAssembly.instantiate(AI, LI)
        } {
          const eI = await WebAssembly.instantiate(II, LI);
          return eI instanceof WebAssembly.Instance ? {
            instance: eI,
            module: II
          } : eI
        }
      }(await II, LI);
      return YI(eI, AI)
    }
    var qI = eI(3263),
      tI = eI(10110);
    class gI extends Error {
      stage;
      constructor(II, LI) {
        super((0, qI.w)(II, LI), {
          cause: LI
        }), this.name = "BloxdShaderPackWasmLoadError", this.stage = II
      }
    }
    let PI = null,
      bI = null;

    function kI() {
      return PI ? Promise.resolve(PI) : (bI || (bI = async function() {
        let II;
        try {
          II = await (0, qI.z)(new eI.U(eI(10116)), (0, tI.b)("bloxd_wasm_shader_pack", "optional"))
        } catch (LI) {
          throw new gI((0, qI.B)(LI), LI)
        }
        try {
          await RI({
            module_or_path: II
          })
        } catch (LI) {
          throw new gI("instantiate", LI)
        }
        return PI = AI, PI
      }(), bI.then(void 0, (() => {
        bI = null
      }))), bI)
    }
    var oI = eI(10129);

    function IL(II) {
      let [LI, eI, AI, XI] = II;
      const aI = {
        file: LI,
        line: eI,
        message: AI
      };
      return XI && (aI.variants = XI.map(oI.j)), aI
    }

    function LL(II) {
      return JSON.parse(II).map(IL)
    }

    function eL(II, LI) {
      if (!Number.isInteger(II) || II < 0 || II > 4294967295) throw new Error(`${LI} ${II} is not a whole number from 0 to 4294967295`);
      return II
    }

    function AL(II) {
      return [II.named.map((II => II.name)), Uint32Array.from(II.named, (II => eL(II.id, "Texture ID")))]
    }
    const XL = new WeakMap;
    const aL = new WeakMap,
      KL = new WeakSet;

    function SL(II, LI) {
      if (KL.has(II)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
      try {
        return LI()
      } catch (eI) {
        throw eI instanceof WebAssembly.RuntimeError && KL.add(II), eI
      }
    }

    function fL(II) {
      let LI = aL.get(II);
      if (!LI) {
        let eI, AI;
        LI = {
          Bx: (LI, eI) => SL(II, (() => function(II, LI, eI) {
            const AI = II.Bx(LI.map((II => II.path)), LI.map((II => II.source)), ...AL(eI), eI.aliases.map((II => II.name)), eI.aliases.map((II => II.texture)), eI.aliases.map((II => II.kind)));
            let XI = !1;
            try {
              const II = AI.validationModuleCodes,
                LI = Array.from(AI.validationModuleKeys, ((LI, eI) => ({
                  key: (0, oI.j)(LI),
                  code: II[eI]
                }))),
                eI = {
                  errors: LL(AI.RLI),
                  offInStrict: LL(AI.qLI),
                  warnings: LL(AI.tLI),
                  variants: (0, oI.f)(AI),
                  validationModules: LI,
                  features: AI.features
                };
              return LI.forEach(((II, LI) => {
                XL.set(II, {
                  pack: AI,
                  index: LI
                })
              })), XI = LI.length > 0, eI
            } finally {
              XI || AI.free()
            }
          }(II, LI, eI))),
          mapValidationMessage: (LI, eI) => {
            const AI = XL.get(LI);
            if (!AI) throw new Error("mapValidationMessage takes a validation module this compiler made");
            return IL(JSON.parse(SL(II, (() => AI.pack.mapValidationMessage(AI.index, eI.lineNum, eI.linePos, eI.message, eI.type)))))
          },
          Cx: LI => SL(II, (() => function(II, LI) {
            const eI = new Int32Array(LI.length),
              AI = [];
            return LI.forEach(((II, LI) => {
              eI[LI] = II.variants ? II.variants.length : -1;
              for (const eI of II.variants ?? []) AI.push((0, oI.i)(eI))
            })), LL(II.Cx(LI.map((II => II.file)), Uint32Array.from(LI, (II => eL(II.line, "Diagnostic line"))), LI.map((II => II.message)), eI, Uint8Array.from(AI)))
          }(II, LI))),
          kN: LI => SL(II, (() => II.kN(...AL(LI)))),
          get SHADER_PACK_HEADER_VERSION() {
            return eI ??= SL(II, (() => II.YLI())), eI
          },
          get DEFAULT_SHADER_PACK_FILES() {
            return AI ??= SL(II, (() => {
              const LI = II.VLI();
              return II.iLI().map(((II, eI) => ({
                path: II,
                source: LI[eI]
              })))
            })), AI
          },
          rLI: LI => SL(II, (() => II.rLI(LI))),
          resolveHeader: LI => SL(II, (() => II.xLI((0, oI.i)(LI)))),
          ELI: () => SL(II, (() => II.ELI()))
        }, aL.set(II, LI)
      }
      return LI
    }
    var GL = eI(6070),
      uL = eI(977),
      yL = eI(10120);
    const TL = "bloxdShaderPackWasmFailureReported";
    let HL = null;

    function vL() {
      return HL ??= async function() {
        if ("undefined" === typeof WebAssembly) return cL("unsupported", "This browser has no WebAssembly"), null;
        const II = (0, yL.d)().then((() => !0), (II => (console.error("Could not load the shader pack textures, so shader packs can't run", II), !1)));
        try {
          await (0, uL.i)();
          const LI = await async function() {
            let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : kI;
            return fL(await II())
          }();
          return await II ? LI : null
        } catch (LI) {
          const II = LI instanceof Error ? LI.message : String(LI);
          return cL(GL.d[LI instanceof gI ? LI.stage : "instantiate"], II), null
        }
      }(), HL
    }

    function cL(II, LI) {
      (0, GL.j)(TL, `Shader pack wasm ${II}, so shader packs can't run: ${LI}`, LI, `shader_pack_${II}`)
    }
  },
  10116: (II, LI, eI) => {
    II.exports = eI.p + "static/media/bloxd_wasm_shader_pack_bg.e5a7eadbf1b8ddceb204.wasm"
  },
  10110: (II, LI, eI) => {
    eI.d(LI, {
      b: () => KI
    });
    var AI = eI(3263);
    const XI = {
      bloxd_wasm: () => "41ae748d997eb95d68b16644fe095d771e5af79406b90bcfbe0c7739217aadea",
      bloxd_wasm_client: () => "4f05507a3163c9064c5390a99f1eed9c8e3ed6cad54e97c8366cbe58ef8eefc7",
      bloxd_wasm_workers: () => "216cb6ea49d65edf1573b2acb70e83ac98f4893ec6d868f83766d49b97b514bc",
      bloxd_wasm_models: () => "ce3f20827477061bd38e91919f31f69ddf5f63954c1bb5a71862be113d24ca48",
      bloxd_wasm_webgpu: () => "215b9fce81f96f024a3e02e474d85a82191dc3d53b0a04c05587d30973d69c5e",
      bloxd_wasm_webgl: () => "aa9b1155bcfef1821d46a4c5ed09c54531e8ce0f35fa697681ac06e0069e9498",
      bloxd_wasm_webgl1: () => "1d97cb9a46c78d80f3988de9e33db874bbd2f7cd537f2b9410e45296355854e4",
      bloxd_wasm_replay: () => "d5a85dd719e2785bcaba0f10922dd299af9daf6a6b09b2f1bb256d398ae4063b",
      bloxd_wasm_recorder: () => "9d99761186d18cc043e759de6804b6dc855cb707add0965578ad185706893632",
      bloxd_wasm_anim: () => "6f849d9c182c0faa0be396880417f5e7c4a2bfce458771d023d8e2f35abddcd6",
      bloxd_wasm_textures: () => "b6a16d90710ed98f0b18fdc4649b0217140e4edf8c7ece8b5e55185a590f7024",
      bloxd_wasm_shader_pack: () => "80947b7b0efa3c4d5c4968979c77c82288f6c3c1804f29e66d000b365e44bb13"
    };
    var aI = eI(7475);

    function KI(II, LI) {
      const eI = Object.prototype.hasOwnProperty.call(XI, II) ? XI[II]() : void 0;
      if (void 0 !== eI) return {
        sha256: eI,
        onMismatch: () => {
          (0, aI.o)(II, LI)
        },
        onReloaded: () => {
          (0, aI.o)(II, "reload")
        }
      };
      throw new AI.j(`${II} has no release digest, so this build refuses it`)
    }
  },
  10129: (II, LI, eI) => {
    eI.d(LI, {
      b: () => WI,
      f: () => FI,
      i: () => mI,
      j: () => wI
    });
    var AI = eI(5735);
    const XI = 8,
      aI = 3,
      KI = 1,
      SI = 2,
      fI = 4,
      GI = 8,
      uI = 16,
      yI = 32,
      TI = 64,
      HI = 128,
      vI = 256,
      cI = 512,
      JI = 1024,
      BI = 2048,
      hI = 16384,
      pI = 32768,
      zI = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", AI.k, AI.g];

    function dI(II) {
      if (!II) return 0;
      const LI = zI.indexOf(II);
      if (LI <= 0) throw new Error(`"${II}" is not a shader pack hook function`);
      return LI
    }

    function CI(II) {
      if (0 === II) return null;
      const LI = zI[II];
      if (void 0 === LI) throw new Error(`${II} is not a shader pack hook function id`);
      return LI
    }

    function wI(II) {
      const LI = AI.d.length;
      return {
        strict: II >= LI,
        program: AI.d[II % LI]
      }
    }

    function mI(II) {
      return Number(II.strict) * AI.d.length + AI.d.indexOf(II.program)
    }

    function UI(II) {
      return "" === II ? [] : II.split(" ")
    }

    function sI(II) {
      if (null === II) return 0;
      if (II === AI.k) return vI;
      if (II === AI.g) return cI;
      throw new Error(`"${II}" is not what bloxdSky calls`)
    }

    function WI(II) {
      const LI = {
        variantFlags: new Uint16Array(XI),
        hooks: new Uint8Array(XI * aI),
        moduleCodes: Array(XI).fill(""),
        reads: Array(2 * XI).fill("")
      };
      for (const eI of II) {
        const II = mI(eI.key),
          AI = (II, LI) => null === eI.hooks.surface || eI.reads.fragment.includes(II) ? 0 : LI;
        LI.variantFlags[II] = (eI.sceneDepth ? KI : 0) | (eI.movesVertices ? SI : 0) | (eI.sunShadow ? fI : 0) | (eI.airShadow ? GI : 0) | (eI.discards ? uI : 0) | AI("localPosition", yI) | AI("enchantSpeed", TI) | AI("enchantTier", HI) | sI(eI.sky) | (eI.noise ? JI : 0) | (eI.stars ? BI : 0) | (eI.texel ? hI : 0) | (eI.skyCells ? pI : 0), LI.hooks[II * aI] = dI(eI.hooks.vertex), LI.hooks[II * aI + 1] = dI(eI.hooks.surface), LI.hooks[II * aI + 2] = dI(eI.hooks.light), LI.moduleCodes[II] = eI.moduleCode, LI.reads[2 * II] = eI.reads.vertex.join(" "), LI.reads[2 * II + 1] = eI.reads.fragment.join(" ")
      }
      if (II.some((II => void 0 !== II.retryModuleCode))) {
        const eI = Array(XI).fill("");
        for (const LI of II) eI[mI(LI.key)] = LI.retryModuleCode ?? "";
        LI.moduleCodes.push(...eI)
      }
      return LI
    }

    function FI(II) {
      const {
        hooks: LI,
        moduleCodes: eI,
        reads: yI
      } = II;
      return Array.from(II.variantFlags, ((II, TI) => {
        const HI = TI * aI,
          zI = eI[XI + TI];
        return {
          key: wI(TI),
          hooks: {
            vertex: CI(LI[HI]),
            surface: CI(LI[HI + 1]),
            light: CI(LI[HI + 2])
          },
          moduleCode: eI[TI],
          sceneDepth: 0 !== (II & KI),
          sunShadow: 0 !== (II & fI),
          airShadow: 0 !== (II & GI),
          movesVertices: 0 !== (II & SI),
          discards: 0 !== (II & uI),
          sky: 0 !== (II & vI) ? AI.k : 0 !== (II & cI) ? AI.g : null,
          noise: 0 !== (II & JI),
          stars: 0 !== (II & BI),
          texel: 0 !== (II & hI),
          skyCells: 0 !== (II & pI),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(eI[TI]),
          reads: {
            vertex: UI(yI[2 * TI]),
            fragment: UI(yI[2 * TI + 1])
          },
          ...zI ? {
            retryModuleCode: zI
          } : {}
        }
      }))
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);