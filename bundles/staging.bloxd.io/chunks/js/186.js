export const id = 186;
export const ids = [186];
export const modules = {
  10098: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      loadPageShaderPackCompiler: () => Mm
    });
    var uE = {};
    XE.r(uE), XE.d(uE, {
      VZ: () => OE,
      WG: () => pE,
      default: () => VE,
      K8: () => lE,
      W8: () => UE,
      initSync: () => nE,
      Nu: () => DE,
      xG: () => qE,
      Z2: () => CE,
      J9: () => IE,
      iN: () => cE,
      i9: () => LE,
      wG: () => ME,
      G9: () => eE
    });
    class OE {
      static __wrap(EE) {
        const mE = Object.create(OE.prototype);
        return mE.__wbg_ptr = EE, PE.register(mE, mE.__wbg_ptr, mE), mE
      }
      __destroy_into_raw() {
        const EE = this.__wbg_ptr;
        return this.__wbg_ptr = 0, PE.unregister(this), EE
      }
      free() {
        const EE = this.__destroy_into_raw();
        wE.EsV9(EE, 0)
      }
      get E_() {
        let EE, mE;
        try {
          const XE = wE.b0Rs(this.__wbg_ptr);
          return EE = XE[0], mE = XE[1], HE(XE[0], XE[1])
        } finally {
          wE.wuAF(EE, mE, 1)
        }
      }
      get features() {
        const EE = wE.hg9E(this.__wbg_ptr);
        var mE = JE(EE[0], EE[1]);
        return wE.wuAF(EE[0], 4 * EE[1], 4), mE
      }
      get hooks() {
        const EE = wE.n6y9(this.__wbg_ptr);
        var mE = TE(EE[0], EE[1]).slice();
        return wE.wuAF(EE[0], 1 * EE[1], 1), mE
      }
      mapValidationMessage(EE, mE, XE, uE, OE) {
        let pE, lE;
        try {
          const qE = wE.sq4n(this.__wbg_ptr, EE, mE, XE, oE(uE), oE(OE));
          var UE = qE[0],
            DE = qE[1];
          if (qE[3]) throw UE = 0, DE = 0, fE(qE[2]);
          return pE = UE, lE = DE, HE(UE, DE)
        } finally {
          wE.wuAF(pE, lE, 1)
        }
      }
      get moduleCodes() {
        const EE = wE.afbg(this.__wbg_ptr);
        var mE = JE(EE[0], EE[1]);
        return wE.wuAF(EE[0], 4 * EE[1], 4), mE
      }
      get m_() {
        let EE, mE;
        try {
          const XE = wE.vWiy(this.__wbg_ptr);
          return EE = XE[0], mE = XE[1], HE(XE[0], XE[1])
        } finally {
          wE.wuAF(EE, mE, 1)
        }
      }
      get reads() {
        const EE = wE.FGfb(this.__wbg_ptr);
        var mE = JE(EE[0], EE[1]);
        return wE.wuAF(EE[0], 4 * EE[1], 4), mE
      }
      get validationModuleCodes() {
        const EE = wE.L3Vu(this.__wbg_ptr);
        var mE = JE(EE[0], EE[1]);
        return wE.wuAF(EE[0], 4 * EE[1], 4), mE
      }
      get validationModuleKeys() {
        const EE = wE.owGM(this.__wbg_ptr);
        var mE = TE(EE[0], EE[1]).slice();
        return wE.wuAF(EE[0], 1 * EE[1], 1), mE
      }
      get variantFlags() {
        const EE = wE.QR4M(this.__wbg_ptr);
        var mE, XE, uE = (mE = EE[0], XE = EE[1], mE >>>= 0, (null !== hE && 0 !== hE.byteLength || (hE = new Uint16Array(wE.memory.buffer)), hE).subarray(mE / 2, mE / 2 + XE)).slice();
        return wE.wuAF(EE[0], 2 * EE[1], 2), uE
      }
      get p_() {
        let EE, mE;
        try {
          const XE = wE.kWGs(this.__wbg_ptr);
          return EE = XE[0], mE = XE[1], HE(XE[0], XE[1])
        } finally {
          wE.wuAF(EE, mE, 1)
        }
      }
    }

    function pE(EE, mE, XE, uE, pE, lE, UE) {
      const DE = BE(EE, wE.Q1JQ),
        qE = GE,
        CE = BE(mE, wE.Q1JQ),
        IE = GE,
        cE = BE(XE, wE.Q1JQ),
        LE = GE,
        ME = RE(uE, wE.Q1JQ),
        eE = GE,
        AE = BE(pE, wE.Q1JQ),
        PE = GE,
        oE = BE(lE, wE.Q1JQ),
        JE = GE,
        TE = BE(UE, wE.Q1JQ),
        yE = GE,
        bE = wE.sFxp(DE, qE, CE, IE, cE, LE, ME, eE, AE, PE, oE, JE, TE, yE);
      if (bE[2]) throw fE(bE[1]);
      return OE.__wrap(bE[0])
    }

    function lE() {
      const EE = wE.PQWD();
      var mE = JE(EE[0], EE[1]);
      return wE.wuAF(EE[0], 4 * EE[1], 4), mE
    }

    function UE() {
      const EE = wE.Zxbn();
      var mE = JE(EE[0], EE[1]);
      return wE.wuAF(EE[0], 4 * EE[1], 4), mE
    }

    function DE() {
      wE.r1b7()
    }

    function qE(EE, mE, XE, uE, OE) {
      let pE, lE;
      try {
        const qE = BE(EE, wE.Q1JQ),
          CE = GE,
          IE = RE(mE, wE.Q1JQ),
          cE = GE,
          LE = BE(XE, wE.Q1JQ),
          ME = GE,
          eE = RE(uE, wE.Q1JQ),
          AE = GE,
          PE = function(EE, mE) {
            const XE = mE(1 * EE.length, 1) >>> 0;
            return QE().set(EE, XE / 1), GE = EE.length, XE
          }(OE, wE.Q1JQ),
          oE = GE,
          JE = wE.HFH5(qE, CE, IE, cE, LE, ME, eE, AE, PE, oE);
        var UE = JE[0],
          DE = JE[1];
        if (JE[3]) throw UE = 0, DE = 0, fE(JE[2]);
        return pE = UE, lE = DE, HE(UE, DE)
      } finally {
        wE.wuAF(pE, lE, 1)
      }
    }

    function CE() {
      let EE, mE;
      try {
        const XE = wE.GK7v();
        return EE = XE[0], mE = XE[1], HE(XE[0], XE[1])
      } finally {
        wE.wuAF(EE, mE, 1)
      }
    }

    function IE(EE) {
      let mE, XE;
      try {
        const pE = wE.t8pp(EE);
        var uE = pE[0],
          OE = pE[1];
        if (pE[3]) throw uE = 0, OE = 0, fE(pE[2]);
        return mE = uE, XE = OE, HE(uE, OE)
      } finally {
        wE.wuAF(mE, XE, 1)
      }
    }

    function cE() {
      return wE.Yfbg() >>> 0
    }

    function LE() {
      let EE, mE;
      try {
        const XE = wE.GXTY();
        return EE = XE[0], mE = XE[1], HE(XE[0], XE[1])
      } finally {
        wE.wuAF(EE, mE, 1)
      }
    }

    function ME(EE, mE) {
      let XE, uE;
      try {
        const lE = BE(EE, wE.Q1JQ),
          UE = GE,
          DE = RE(mE, wE.Q1JQ),
          qE = GE,
          CE = wE.FGAR(lE, UE, DE, qE);
        var OE = CE[0],
          pE = CE[1];
        if (CE[3]) throw OE = 0, pE = 0, fE(CE[2]);
        return XE = OE, uE = pE, HE(OE, pE)
      } finally {
        wE.wuAF(XE, uE, 1)
      }
    }

    function eE(EE) {
      let mE, XE;
      try {
        const pE = wE.gu86(oE(EE));
        var uE = pE[0],
          OE = pE[1];
        if (pE[3]) throw uE = 0, OE = 0, fE(pE[2]);
        return mE = uE, XE = OE, HE(uE, OE)
      } finally {
        wE.wuAF(mE, XE, 1)
      }
    }

    function AE() {
      return {
        __proto__: null,
        rI4u: {
          __proto__: null,
          BOOQ: function(EE, mE) {
            return oE(Error(HE(EE, mE)))
          },
          jOrv: function(EE) {
            return null === SE(EE)
          },
          UofN: function(EE) {
            return "string" === typeof SE(EE)
          },
          DvhI: function(EE, mE) {
            const XE = SE(mE),
              uE = "string" === typeof XE ? XE : void 0;
            var OE, pE = void 0 === (OE = uE) || null === OE ? 0 : function(EE, mE, XE) {
                if (void 0 === XE) {
                  const XE = xE.encode(EE),
                    uE = mE(XE.length, 1) >>> 0;
                  return QE().subarray(uE, uE + XE.length).set(XE), GE = XE.length, uE
                }
                let uE = EE.length,
                  OE = mE(uE, 1) >>> 0;
                const pE = QE();
                let lE = 0;
                for (; lE < uE; lE++) {
                  const mE = EE.charCodeAt(lE);
                  if (mE > 127) break;
                  pE[OE + lE] = mE
                }
                if (lE !== uE) {
                  0 !== lE && (EE = EE.slice(lE)), OE = XE(OE, uE, uE = lE + 3 * EE.length, 1) >>> 0;
                  const mE = QE().subarray(OE + lE, OE + uE);
                  lE += xE.encodeInto(EE, mE).written, OE = XE(OE, uE, lE, 1) >>> 0
                }
                return GE = lE, OE
              }(uE, wE.Q1JQ, wE.UqP7),
              lE = GE;
            bE().setInt32(EE + 4, lE, !0), bE().setInt32(EE + 0, pE, !0)
          },
          Qsrg: function(EE, mE) {
            throw new Error(HE(EE, mE))
          },
          HDCt: function(EE, mE) {
            return SE(EE).charCodeAt(mE >>> 0)
          },
          RuQD: function(EE, mE) {
            console.error(HE(EE, mE))
          },
          qOUW: function(EE) {
            return SE(EE).length
          },
          PFtn: function(EE, mE) {
            return oE(HE(EE, mE))
          },
          XxCy: function(EE) {
            fE(EE)
          }
        }
      }
    }
    Symbol.dispose && (OE.prototype[Symbol.dispose] = OE.prototype.free);
    const PE = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((EE => wE.EsV9(EE, 1)));

    function oE(EE) {
      sE === iE.length && iE.push(iE.length + 1);
      const mE = sE;
      return sE = iE[mE], iE[mE] = EE, mE
    }

    function JE(EE, mE) {
      EE >>>= 0;
      const XE = bE(),
        uE = [];
      for (let OE = EE; OE < EE + 4 * mE; OE += 4) uE.push(fE(XE.getUint32(OE, !0)));
      return uE
    }

    function TE(EE, mE) {
      return EE >>>= 0, QE().subarray(EE / 1, EE / 1 + mE)
    }
    let yE = null;

    function bE() {
      return null !== yE && yE.buffer === wE.memory.buffer || (yE = new DataView(wE.memory.buffer)), yE
    }

    function HE(EE, mE) {
      return function(EE, mE) {
        WE += mE, WE >= gE && (KE = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), KE.decode(), WE = mE);
        return KE.decode(QE().subarray(EE, EE + mE))
      }(EE >>> 0, mE)
    }
    let hE = null;
    let jE = null;
    let zE = null;

    function QE() {
      return null !== zE && 0 !== zE.byteLength || (zE = new Uint8Array(wE.memory.buffer)), zE
    }

    function SE(EE) {
      return iE[EE]
    }
    let iE = new Array(1024).fill(void 0);
    iE.push(void 0, null, !0, !1);
    let sE = iE.length;

    function RE(EE, mE) {
      const XE = mE(4 * EE.length, 4) >>> 0;
      return (null !== jE && 0 !== jE.byteLength || (jE = new Uint32Array(wE.memory.buffer)), jE).set(EE, XE / 4), GE = EE.length, XE
    }

    function BE(EE, mE) {
      const XE = mE(4 * EE.length, 4) >>> 0,
        uE = bE();
      for (let OE = 0; OE < EE.length; OE++) uE.setUint32(XE + 4 * OE, oE(EE[OE]), !0);
      return GE = EE.length, XE
    }

    function fE(EE) {
      const mE = SE(EE);
      return function(EE) {
        EE < 1028 || (iE[EE] = sE, sE = EE)
      }(EE), mE
    }
    let KE = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    KE.decode();
    const gE = 2146435072;
    let WE = 0;
    const xE = new TextEncoder;
    "encodeInto" in xE || (xE.encodeInto = function(EE, mE) {
      const XE = xE.encode(EE);
      return mE.set(XE), {
        read: EE.length,
        written: XE.length
      }
    });
    let NE, FE, wE, GE = 0;

    function vE(EE, mE) {
      return FE = EE, wE = EE.exports, NE = mE, yE = null, hE = null, jE = null, zE = null, wE.Z2xe(), wE
    }

    function nE(EE) {
      if (void 0 !== wE) return wE;
      void 0 !== EE && (Object.getPrototypeOf(EE) === Object.prototype ? ({
        module: EE
      } = EE) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const mE = AE();
      EE instanceof WebAssembly.Module || (EE = new WebAssembly.Module(EE));
      return vE(new WebAssembly.Instance(EE, mE), EE)
    }
    async function VE(EE) {
      if (void 0 !== wE) return wE;
      void 0 !== EE && (Object.getPrototypeOf(EE) === Object.prototype ? ({
        module_or_path: EE
      } = EE) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const mE = AE();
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
      return vE(XE, uE)
    }
    var YE = XE(3375),
      kE = XE(10102);
    class rE extends Error {
      stage;
      constructor(EE, mE) {
        super((0, YE.z)(EE, mE), {
          cause: mE
        }), this.name = "BloxdShaderPackWasmLoadError", this.stage = EE
      }
    }
    let ZE = null,
      dE = null;

    function aE() {
      return ZE ? Promise.resolve(ZE) : (dE || (dE = async function() {
        let EE;
        try {
          EE = await (0, YE.B)(new XE.U(XE(10107)), (0, kE.d)("bloxd_wasm_shader_pack", "optional"))
        } catch (mE) {
          throw new rE((0, YE.J)(mE), mE)
        }
        try {
          await VE({
            module_or_path: EE
          })
        } catch (mE) {
          throw new rE("instantiate", mE)
        }
        return ZE = uE, ZE
      }(), dE.then(void 0, (() => {
        dE = null
      }))), dE)
    }
    var tE = XE(10112);

    function Em(EE) {
      let [mE, XE, uE, OE] = EE;
      const pE = {
        file: mE,
        line: XE,
        message: uE
      };
      return OE && (pE.variants = OE.map(tE.i)), pE
    }

    function mm(EE) {
      return JSON.parse(EE).map(Em)
    }

    function Xm(EE, mE) {
      if (!Number.isInteger(EE) || EE < 0 || EE > 4294967295) throw new Error(`${mE} ${EE} is not a whole number from 0 to 4294967295`);
      return EE
    }

    function um(EE) {
      return [EE.named.map((EE => EE.name)), Uint32Array.from(EE.named, (EE => Xm(EE.id, "Texture ID")))]
    }
    const Om = new WeakMap;
    const pm = new WeakMap,
      lm = new WeakSet;

    function Um(EE, mE) {
      if (lm.has(EE)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
      try {
        return mE()
      } catch (XE) {
        throw XE instanceof WebAssembly.RuntimeError && lm.add(EE), XE
      }
    }

    function Dm(EE) {
      let mE = pm.get(EE);
      if (!mE) {
        let XE, uE;
        mE = {
          WG: (mE, XE) => Um(EE, (() => function(EE, mE, XE) {
            const uE = EE.WG(mE.map((EE => EE.path)), mE.map((EE => EE.source)), ...um(XE), XE.aliases.map((EE => EE.name)), XE.aliases.map((EE => EE.texture)), XE.aliases.map((EE => EE.kind)));
            let OE = !1;
            try {
              const EE = uE.validationModuleCodes,
                mE = Array.from(uE.validationModuleKeys, ((mE, XE) => ({
                  key: (0, tE.i)(mE),
                  code: EE[XE]
                }))),
                XE = {
                  errors: mm(uE.E_),
                  offInStrict: mm(uE.m_),
                  warnings: mm(uE.p_),
                  variants: (0, tE.d)(uE),
                  validationModules: mE,
                  features: uE.features
                };
              return mE.forEach(((EE, mE) => {
                Om.set(EE, {
                  pack: uE,
                  index: mE
                })
              })), OE = mE.length > 0, XE
            } finally {
              OE || uE.free()
            }
          }(EE, mE, XE))),
          mapValidationMessage: (mE, XE) => {
            const uE = Om.get(mE);
            if (!uE) throw new Error("mapValidationMessage takes a validation module this compiler made");
            return Em(JSON.parse(Um(EE, (() => uE.pack.mapValidationMessage(uE.index, XE.lineNum, XE.linePos, XE.message, XE.type)))))
          },
          xG: mE => Um(EE, (() => function(EE, mE) {
            const XE = new Int32Array(mE.length),
              uE = [];
            return mE.forEach(((EE, mE) => {
              XE[mE] = EE.variants ? EE.variants.length : -1;
              for (const XE of EE.variants ?? []) uE.push((0, tE.h)(XE))
            })), mm(EE.xG(mE.map((EE => EE.file)), Uint32Array.from(mE, (EE => Xm(EE.line, "Diagnostic line"))), mE.map((EE => EE.message)), XE, Uint8Array.from(uE)))
          }(EE, mE))),
          wG: mE => Um(EE, (() => EE.wG(...um(mE)))),
          get SHADER_PACK_HEADER_VERSION() {
            return XE ??= Um(EE, (() => EE.i9())), XE
          },
          get DEFAULT_SHADER_PACK_FILES() {
            return uE ??= Um(EE, (() => {
              const mE = EE.W8();
              return EE.K8().map(((EE, XE) => ({
                path: EE,
                source: mE[XE]
              })))
            })), uE
          },
          G9: mE => Um(EE, (() => EE.G9(mE))),
          resolveHeader: mE => Um(EE, (() => EE.J9((0, tE.h)(mE)))),
          Z2: () => Um(EE, (() => EE.Z2()))
        }, pm.set(EE, mE)
      }
      return mE
    }
    var qm = XE(6288),
      Cm = XE(1040),
      Im = XE(5810);
    const cm = "bloxdShaderPackWasmFailureReported";
    let Lm = null;

    function Mm() {
      return Lm ??= async function() {
        if ("undefined" === typeof WebAssembly) return em("unsupported", "This browser has no WebAssembly"), null;
        const EE = (0, Im.b)().then((() => !0), (EE => (console.error("Could not load the shader pack textures, so shader packs can't run", EE), !1)));
        try {
          await (0, Cm.j)();
          const mE = await async function() {
            let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : aE;
            return Dm(await EE())
          }();
          return await EE ? mE : null
        } catch (mE) {
          const EE = mE instanceof Error ? mE.message : String(mE);
          return em(qm.e[mE instanceof rE ? mE.stage : "instantiate"], EE), null
        }
      }(), Lm
    }

    function em(EE, mE) {
      (0, qm.i)(cm, `Shader pack wasm ${EE}, so shader packs can't run: ${mE}`, mE, `shader_pack_${EE}`)
    }
  },
  10107: (EE, mE, XE) => {
    EE.exports = XE.p + "static/media/bloxd_wasm_shader_pack_bg.a55c90baf4ee547ae254.wasm"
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
  },
  10112: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => QE,
      d: () => SE,
      h: () => hE,
      i: () => HE
    });
    var uE = XE(5755);
    const OE = 8,
      pE = 3,
      lE = 1,
      UE = 2,
      DE = 4,
      qE = 8,
      CE = 16,
      IE = 32,
      cE = 64,
      LE = 128,
      ME = 256,
      eE = 512,
      AE = 1024,
      PE = 2048,
      oE = 16384,
      JE = 32768,
      TE = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", uE.e, uE.d];

    function yE(EE) {
      if (!EE) return 0;
      const mE = TE.indexOf(EE);
      if (mE <= 0) throw new Error(`"${EE}" is not a shader pack hook function`);
      return mE
    }

    function bE(EE) {
      if (0 === EE) return null;
      const mE = TE[EE];
      if (void 0 === mE) throw new Error(`${EE} is not a shader pack hook function id`);
      return mE
    }

    function HE(EE) {
      const mE = uE.b.length;
      return {
        strict: EE >= mE,
        program: uE.b[EE % mE]
      }
    }

    function hE(EE) {
      return Number(EE.strict) * uE.b.length + uE.b.indexOf(EE.program)
    }

    function jE(EE) {
      return "" === EE ? [] : EE.split(" ")
    }

    function zE(EE) {
      if (null === EE) return 0;
      if (EE === uE.e) return ME;
      if (EE === uE.d) return eE;
      throw new Error(`"${EE}" is not what bloxdSky calls`)
    }

    function QE(EE) {
      const mE = {
        variantFlags: new Uint16Array(OE),
        hooks: new Uint8Array(OE * pE),
        moduleCodes: Array(OE).fill(""),
        reads: Array(2 * OE).fill("")
      };
      for (const XE of EE) {
        const EE = hE(XE.key),
          uE = (EE, mE) => null === XE.hooks.surface || XE.reads.fragment.includes(EE) ? 0 : mE;
        mE.variantFlags[EE] = (XE.sceneDepth ? lE : 0) | (XE.movesVertices ? UE : 0) | (XE.sunShadow ? DE : 0) | (XE.airShadow ? qE : 0) | (XE.discards ? CE : 0) | uE("localPosition", IE) | uE("enchantSpeed", cE) | uE("enchantTier", LE) | zE(XE.sky) | (XE.noise ? AE : 0) | (XE.stars ? PE : 0) | (XE.texel ? oE : 0) | (XE.skyCells ? JE : 0), mE.hooks[EE * pE] = yE(XE.hooks.vertex), mE.hooks[EE * pE + 1] = yE(XE.hooks.surface), mE.hooks[EE * pE + 2] = yE(XE.hooks.light), mE.moduleCodes[EE] = XE.moduleCode, mE.reads[2 * EE] = XE.reads.vertex.join(" "), mE.reads[2 * EE + 1] = XE.reads.fragment.join(" ")
      }
      if (EE.some((EE => void 0 !== EE.retryModuleCode))) {
        const XE = Array(OE).fill("");
        for (const mE of EE) XE[hE(mE.key)] = mE.retryModuleCode ?? "";
        mE.moduleCodes.push(...XE)
      }
      return mE
    }

    function SE(EE) {
      const {
        hooks: mE,
        moduleCodes: XE,
        reads: IE
      } = EE;
      return Array.from(EE.variantFlags, ((EE, cE) => {
        const LE = cE * pE,
          TE = XE[OE + cE];
        return {
          key: HE(cE),
          hooks: {
            vertex: bE(mE[LE]),
            surface: bE(mE[LE + 1]),
            light: bE(mE[LE + 2])
          },
          moduleCode: XE[cE],
          sceneDepth: 0 !== (EE & lE),
          sunShadow: 0 !== (EE & DE),
          airShadow: 0 !== (EE & qE),
          movesVertices: 0 !== (EE & UE),
          discards: 0 !== (EE & CE),
          sky: 0 !== (EE & ME) ? uE.e : 0 !== (EE & eE) ? uE.d : null,
          noise: 0 !== (EE & AE),
          stars: 0 !== (EE & PE),
          texel: 0 !== (EE & oE),
          skyCells: 0 !== (EE & JE),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(XE[cE]),
          reads: {
            vertex: jE(IE[2 * cE]),
            fragment: jE(IE[2 * cE + 1])
          },
          ...TE ? {
            retryModuleCode: TE
          } : {}
        }
      }))
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);