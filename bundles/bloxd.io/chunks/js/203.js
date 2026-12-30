export const id = 203;
export const ids = [203];
export const modules = {
  11204: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      loadPageShaderPackCompiler: () => jw
    });
    var pK = {};
    iK.r(pK), iK.d(pK, {
      tKK: () => aK,
      Tm: () => AK,
      default: () => mK,
      xwK: () => XK,
      ywK: () => VK,
      initSync: () => SK,
      op: () => rK,
      XT: () => QK,
      zwK: () => WK,
      SwK: () => UK,
      LJ: () => vK,
      mwK: () => sK,
      rM: () => jK,
      TwK: () => tK
    });
    class aK {
      static __wrap(KK) {
        const wK = Object.create(aK.prototype);
        return wK.__wbg_ptr = KK, cK.register(wK, wK.__wbg_ptr, wK), wK
      }
      __destroy_into_raw() {
        const KK = this.__wbg_ptr;
        return this.__wbg_ptr = 0, cK.unregister(this), KK
      }
      free() {
        const KK = this.__destroy_into_raw();
        xK.F5L5(KK, 0)
      }
      get GwK() {
        let KK, wK;
        try {
          const iK = xK.HOvm(this.__wbg_ptr);
          return KK = iK[0], wK = iK[1], IK(iK[0], iK[1])
        } finally {
          xK.ZcnI(KK, wK, 1)
        }
      }
      get features() {
        const KK = xK.y47G(this.__wbg_ptr);
        var wK = uK(KK[0], KK[1]);
        return xK.ZcnI(KK[0], 4 * KK[1], 4), wK
      }
      get hooks() {
        const KK = xK.mGLu(this.__wbg_ptr);
        var wK = YK(KK[0], KK[1]).slice();
        return xK.ZcnI(KK[0], 1 * KK[1], 1), wK
      }
      mapValidationMessage(KK, wK, iK, pK, aK) {
        let AK, XK;
        try {
          const QK = xK.dcpJ(this.__wbg_ptr, KK, wK, iK, PK(pK), PK(aK));
          var VK = QK[0],
            rK = QK[1];
          if (QK[3]) throw VK = 0, rK = 0, OK(QK[2]);
          return AK = VK, XK = rK, IK(VK, rK)
        } finally {
          xK.ZcnI(AK, XK, 1)
        }
      }
      get moduleCodes() {
        const KK = xK.sL0r(this.__wbg_ptr);
        var wK = uK(KK[0], KK[1]);
        return xK.ZcnI(KK[0], 4 * KK[1], 4), wK
      }
      get EwK() {
        let KK, wK;
        try {
          const iK = xK.aIf6(this.__wbg_ptr);
          return KK = iK[0], wK = iK[1], IK(iK[0], iK[1])
        } finally {
          xK.ZcnI(KK, wK, 1)
        }
      }
      get reads() {
        const KK = xK.AEPV(this.__wbg_ptr);
        var wK = uK(KK[0], KK[1]);
        return xK.ZcnI(KK[0], 4 * KK[1], 4), wK
      }
      get validationModuleCodes() {
        const KK = xK.PfEP(this.__wbg_ptr);
        var wK = uK(KK[0], KK[1]);
        return xK.ZcnI(KK[0], 4 * KK[1], 4), wK
      }
      get validationModuleKeys() {
        const KK = xK.EdHA(this.__wbg_ptr);
        var wK = YK(KK[0], KK[1]).slice();
        return xK.ZcnI(KK[0], 1 * KK[1], 1), wK
      }
      get variantFlags() {
        const KK = xK.h5Fb(this.__wbg_ptr);
        var wK, iK, pK = (wK = KK[0], iK = KK[1], wK >>>= 0, (null !== LK && 0 !== LK.byteLength || (LK = new Uint16Array(xK.memory.buffer)), LK).subarray(wK / 2, wK / 2 + iK)).slice();
        return xK.ZcnI(KK[0], 2 * KK[1], 2), pK
      }
      get kwK() {
        let KK, wK;
        try {
          const iK = xK.GYiR(this.__wbg_ptr);
          return KK = iK[0], wK = iK[1], IK(iK[0], iK[1])
        } finally {
          xK.ZcnI(KK, wK, 1)
        }
      }
    }

    function AK(KK, wK, iK, pK, AK, XK, VK) {
      const rK = MK(KK, xK.eDRe),
        QK = yK,
        WK = MK(wK, xK.eDRe),
        UK = yK,
        vK = MK(iK, xK.eDRe),
        sK = yK,
        jK = JK(pK, xK.eDRe),
        tK = yK,
        RK = MK(AK, xK.eDRe),
        cK = yK,
        PK = MK(XK, xK.eDRe),
        uK = yK,
        YK = MK(VK, xK.eDRe),
        qK = yK,
        gK = xK.lD4n(rK, QK, WK, UK, vK, sK, jK, tK, RK, cK, PK, uK, YK, qK);
      if (gK[2]) throw OK(gK[1]);
      return aK.__wrap(gK[0])
    }

    function XK() {
      const KK = xK.Glpt();
      var wK = uK(KK[0], KK[1]);
      return xK.ZcnI(KK[0], 4 * KK[1], 4), wK
    }

    function VK() {
      const KK = xK.APj3();
      var wK = uK(KK[0], KK[1]);
      return xK.ZcnI(KK[0], 4 * KK[1], 4), wK
    }

    function rK() {
      xK.VaFe()
    }

    function QK(KK, wK, iK, pK, aK) {
      let AK, XK;
      try {
        const QK = MK(KK, xK.eDRe),
          WK = yK,
          UK = JK(wK, xK.eDRe),
          vK = yK,
          sK = MK(iK, xK.eDRe),
          jK = yK,
          tK = JK(pK, xK.eDRe),
          RK = yK,
          cK = function(KK, wK) {
            const iK = wK(1 * KK.length, 1) >>> 0;
            return NK().set(KK, iK / 1), yK = KK.length, iK
          }(aK, xK.eDRe),
          PK = yK,
          uK = xK.t3RP(QK, WK, UK, vK, sK, jK, tK, RK, cK, PK);
        var VK = uK[0],
          rK = uK[1];
        if (uK[3]) throw VK = 0, rK = 0, OK(uK[2]);
        return AK = VK, XK = rK, IK(VK, rK)
      } finally {
        xK.ZcnI(AK, XK, 1)
      }
    }

    function WK() {
      let KK, wK;
      try {
        const iK = xK.MFYV();
        return KK = iK[0], wK = iK[1], IK(iK[0], iK[1])
      } finally {
        xK.ZcnI(KK, wK, 1)
      }
    }

    function UK(KK) {
      let wK, iK;
      try {
        const AK = xK.AKTo(KK);
        var pK = AK[0],
          aK = AK[1];
        if (AK[3]) throw pK = 0, aK = 0, OK(AK[2]);
        return wK = pK, iK = aK, IK(pK, aK)
      } finally {
        xK.ZcnI(wK, iK, 1)
      }
    }

    function vK() {
      return xK.GHGl() >>> 0
    }

    function sK() {
      let KK, wK;
      try {
        const iK = xK.B4jN();
        return KK = iK[0], wK = iK[1], IK(iK[0], iK[1])
      } finally {
        xK.ZcnI(KK, wK, 1)
      }
    }

    function jK(KK, wK) {
      let iK, pK;
      try {
        const XK = MK(KK, xK.eDRe),
          VK = yK,
          rK = JK(wK, xK.eDRe),
          QK = yK,
          WK = xK.nqQ9(XK, VK, rK, QK);
        var aK = WK[0],
          AK = WK[1];
        if (WK[3]) throw aK = 0, AK = 0, OK(WK[2]);
        return iK = aK, pK = AK, IK(aK, AK)
      } finally {
        xK.ZcnI(iK, pK, 1)
      }
    }

    function tK(KK) {
      let wK, iK;
      try {
        const AK = xK.n6rQ(PK(KK));
        var pK = AK[0],
          aK = AK[1];
        if (AK[3]) throw pK = 0, aK = 0, OK(AK[2]);
        return wK = pK, iK = aK, IK(pK, aK)
      } finally {
        xK.ZcnI(wK, iK, 1)
      }
    }

    function RK() {
      return {
        __proto__: null,
        m6yR: {
          __proto__: null,
          Ul7a: function(KK, wK) {
            return PK(Error(IK(KK, wK)))
          },
          v7xZ: function(KK) {
            return null === bK(KK)
          },
          FjKH: function(KK) {
            return "string" === typeof bK(KK)
          },
          Gte2: function(KK, wK) {
            const iK = bK(wK),
              pK = "string" === typeof iK ? iK : void 0;
            var aK, AK = void 0 === (aK = pK) || null === aK ? 0 : function(KK, wK, iK) {
                if (void 0 === iK) {
                  const iK = oK.encode(KK),
                    pK = wK(iK.length, 1) >>> 0;
                  return NK().subarray(pK, pK + iK.length).set(iK), yK = iK.length, pK
                }
                let pK = KK.length,
                  aK = wK(pK, 1) >>> 0;
                const AK = NK();
                let XK = 0;
                for (; XK < pK; XK++) {
                  const wK = KK.charCodeAt(XK);
                  if (wK > 127) break;
                  AK[aK + XK] = wK
                }
                if (XK !== pK) {
                  0 !== XK && (KK = KK.slice(XK)), aK = iK(aK, pK, pK = XK + 3 * KK.length, 1) >>> 0;
                  const wK = NK().subarray(aK + XK, aK + pK);
                  XK += oK.encodeInto(KK, wK).written, aK = iK(aK, pK, XK, 1) >>> 0
                }
                return yK = XK, aK
              }(pK, xK.eDRe, xK.i1nZ),
              XK = yK;
            gK().setInt32(KK + 4, XK, !0), gK().setInt32(KK + 0, AK, !0)
          },
          FfiT: function(KK, wK) {
            throw new Error(IK(KK, wK))
          },
          lW4v: function(KK, wK) {
            return bK(KK).charCodeAt(wK >>> 0)
          },
          GV5I: function(KK, wK) {
            console.error(IK(KK, wK))
          },
          eVcj: function(KK) {
            return bK(KK).length
          },
          Jysh: function(KK, wK) {
            return PK(IK(KK, wK))
          },
          VnuG: function(KK) {
            OK(KK)
          }
        }
      }
    }
    Symbol.dispose && (aK.prototype[Symbol.dispose] = aK.prototype.free);
    const cK = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((KK => xK.F5L5(KK, 1)));

    function PK(KK) {
      DK === CK.length && CK.push(CK.length + 1);
      const wK = DK;
      return DK = CK[wK], CK[wK] = KK, wK
    }

    function uK(KK, wK) {
      KK >>>= 0;
      const iK = gK(),
        pK = [];
      for (let aK = KK; aK < KK + 4 * wK; aK += 4) pK.push(OK(iK.getUint32(aK, !0)));
      return pK
    }

    function YK(KK, wK) {
      return KK >>>= 0, NK().subarray(KK / 1, KK / 1 + wK)
    }
    let qK = null;

    function gK() {
      return null !== qK && qK.buffer === xK.memory.buffer || (qK = new DataView(xK.memory.buffer)), qK
    }

    function IK(KK, wK) {
      return function(KK, wK) {
        eK += wK, eK >= fK && (dK = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), dK.decode(), eK = wK);
        return dK.decode(NK().subarray(KK, KK + wK))
      }(KK >>> 0, wK)
    }
    let LK = null;
    let HK = null;
    let hK = null;

    function NK() {
      return null !== hK && 0 !== hK.byteLength || (hK = new Uint8Array(xK.memory.buffer)), hK
    }

    function bK(KK) {
      return CK[KK]
    }
    let CK = new Array(1024).fill(void 0);
    CK.push(void 0, null, !0, !1);
    let DK = CK.length;

    function JK(KK, wK) {
      const iK = wK(4 * KK.length, 4) >>> 0;
      return (null !== HK && 0 !== HK.byteLength || (HK = new Uint32Array(xK.memory.buffer)), HK).set(KK, iK / 4), yK = KK.length, iK
    }

    function MK(KK, wK) {
      const iK = wK(4 * KK.length, 4) >>> 0,
        pK = gK();
      for (let aK = 0; aK < KK.length; aK++) pK.setUint32(iK + 4 * aK, PK(KK[aK]), !0);
      return yK = KK.length, iK
    }

    function OK(KK) {
      const wK = bK(KK);
      return function(KK) {
        KK < 1028 || (CK[KK] = DK, DK = KK)
      }(KK), wK
    }
    let dK = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    dK.decode();
    const fK = 2146435072;
    let eK = 0;
    const oK = new TextEncoder;
    "encodeInto" in oK || (oK.encodeInto = function(KK, wK) {
      const iK = oK.encode(KK);
      return wK.set(iK), {
        read: KK.length,
        written: iK.length
      }
    });
    let FK, ZK, xK, yK = 0;

    function zK(KK, wK) {
      return ZK = KK, xK = KK.exports, FK = wK, qK = null, LK = null, HK = null, hK = null, xK.IRD6(), xK
    }

    function SK(KK) {
      if (void 0 !== xK) return xK;
      void 0 !== KK && (Object.getPrototypeOf(KK) === Object.prototype ? ({
        module: KK
      } = KK) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const wK = RK();
      KK instanceof WebAssembly.Module || (KK = new WebAssembly.Module(KK));
      return zK(new WebAssembly.Instance(KK, wK), KK)
    }
    async function mK(KK) {
      if (void 0 !== xK) return xK;
      void 0 !== KK && (Object.getPrototypeOf(KK) === Object.prototype ? ({
        module_or_path: KK
      } = KK) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const wK = RK();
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
      return zK(iK, pK)
    }
    var TK = iK(4155),
      GK = iK(11210);
    class EK extends Error {
      stage;
      constructor(KK, wK) {
        super((0, TK.B)(KK, wK), {
          cause: wK
        }), this.name = "BloxdShaderPackWasmLoadError", this.stage = KK
      }
    }
    let kK = null,
      lK = null;

    function nK() {
      return kK ? Promise.resolve(kK) : (lK || (lK = async function() {
        let KK;
        try {
          KK = await (0, TK.C)(new iK.U(iK(11214)), (0, GK.c)("bloxd_wasm_shader_pack", "optional"))
        } catch (wK) {
          throw new EK((0, TK.J)(wK), wK)
        }
        try {
          await mK({
            module_or_path: KK
          })
        } catch (wK) {
          throw new EK("instantiate", wK)
        }
        return kK = pK, kK
      }(), lK.then(void 0, (() => {
        lK = null
      }))), lK)
    }
    var BK = iK(11221);

    function Kw(KK) {
      let [wK, iK, pK, aK] = KK;
      const AK = {
        file: wK,
        line: iK,
        message: pK
      };
      return aK && (AK.variants = aK.map(BK.l)), AK
    }

    function ww(KK) {
      return JSON.parse(KK).map(Kw)
    }

    function iw(KK, wK) {
      if (!Number.isInteger(KK) || KK < 0 || KK > 4294967295) throw new Error(`${wK} ${KK} is not a whole number from 0 to 4294967295`);
      return KK
    }

    function pw(KK) {
      return [KK.named.map((KK => KK.name)), Uint32Array.from(KK.named, (KK => iw(KK.id, "Texture ID")))]
    }
    const aw = new WeakMap;
    const Aw = new WeakMap,
      Xw = new WeakSet;

    function Vw(KK, wK) {
      if (Xw.has(KK)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
      try {
        return wK()
      } catch (iK) {
        throw iK instanceof WebAssembly.RuntimeError && Xw.add(KK), iK
      }
    }

    function rw(KK) {
      let wK = Aw.get(KK);
      if (!wK) {
        let iK, pK;
        wK = {
          Tm: (wK, iK) => Vw(KK, (() => function(KK, wK, iK) {
            const pK = KK.Tm(wK.map((KK => KK.path)), wK.map((KK => KK.source)), ...pw(iK), iK.aliases.map((KK => KK.name)), iK.aliases.map((KK => KK.texture)), iK.aliases.map((KK => KK.kind)));
            let aK = !1;
            try {
              const KK = pK.validationModuleCodes,
                wK = Array.from(pK.validationModuleKeys, ((wK, iK) => ({
                  key: (0, BK.l)(wK),
                  code: KK[iK]
                }))),
                iK = {
                  errors: ww(pK.GwK),
                  offInStrict: ww(pK.EwK),
                  warnings: ww(pK.kwK),
                  variants: (0, BK.e)(pK),
                  validationModules: wK,
                  features: pK.features
                };
              return wK.forEach(((KK, wK) => {
                aw.set(KK, {
                  pack: pK,
                  index: wK
                })
              })), aK = wK.length > 0, iK
            } finally {
              aK || pK.free()
            }
          }(KK, wK, iK))),
          mapValidationMessage: (wK, iK) => {
            const pK = aw.get(wK);
            if (!pK) throw new Error("mapValidationMessage takes a validation module this compiler made");
            return Kw(JSON.parse(Vw(KK, (() => pK.pack.mapValidationMessage(pK.index, iK.lineNum, iK.linePos, iK.message, iK.type)))))
          },
          XT: wK => Vw(KK, (() => function(KK, wK) {
            const iK = new Int32Array(wK.length),
              pK = [];
            return wK.forEach(((KK, wK) => {
              iK[wK] = KK.variants ? KK.variants.length : -1;
              for (const iK of KK.variants ?? []) pK.push((0, BK.h)(iK))
            })), ww(KK.XT(wK.map((KK => KK.file)), Uint32Array.from(wK, (KK => iw(KK.line, "Diagnostic line"))), wK.map((KK => KK.message)), iK, Uint8Array.from(pK)))
          }(KK, wK))),
          rM: wK => Vw(KK, (() => KK.rM(...pw(wK)))),
          get SHADER_PACK_HEADER_VERSION() {
            return iK ??= Vw(KK, (() => KK.mwK())), iK
          },
          get DEFAULT_SHADER_PACK_FILES() {
            return pK ??= Vw(KK, (() => {
              const wK = KK.ywK();
              return KK.xwK().map(((KK, iK) => ({
                path: KK,
                source: wK[iK]
              })))
            })), pK
          },
          TwK: wK => Vw(KK, (() => KK.TwK(wK))),
          resolveHeader: wK => Vw(KK, (() => KK.SwK((0, BK.h)(wK)))),
          zwK: () => Vw(KK, (() => KK.zwK()))
        }, Aw.set(KK, wK)
      }
      return wK
    }
    var Qw = iK(6865),
      Ww = iK(956),
      Uw = iK(11216);
    const vw = "bloxdShaderPackWasmFailureReported";
    let sw = null;

    function jw() {
      return sw ??= async function() {
        if ("undefined" === typeof WebAssembly) return tw("unsupported", "This browser has no WebAssembly"), null;
        const KK = (0, Uw.d)().then((() => !0), (KK => (console.error("Could not load the shader pack textures, so shader packs can't run", KK), !1)));
        try {
          await (0, Ww.l)();
          const wK = await async function() {
            let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nK;
            return rw(await KK())
          }();
          return await KK ? wK : null
        } catch (wK) {
          const KK = wK instanceof Error ? wK.message : String(wK);
          return tw(Qw.c[wK instanceof EK ? wK.stage : "instantiate"], KK), null
        }
      }(), sw
    }

    function tw(KK, wK) {
      (0, Qw.j)(vw, `Shader pack wasm ${KK}, so shader packs can't run: ${wK}`, wK, `shader_pack_${KK}`)
    }
  },
  11214: (KK, wK, iK) => {
    KK.exports = iK.p + "static/media/bloxd_wasm_shader_pack_bg.82c79e6e91addb67fd4c.wasm"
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
  },
  11221: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => bK,
      e: () => CK,
      h: () => HK,
      l: () => LK
    });
    var pK = iK(6489);
    const aK = 8,
      AK = 3,
      XK = 1,
      VK = 2,
      rK = 4,
      QK = 8,
      WK = 16,
      UK = 32,
      vK = 64,
      sK = 128,
      jK = 256,
      tK = 512,
      RK = 1024,
      cK = 2048,
      PK = 4096,
      uK = 16384,
      YK = 32768,
      qK = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", pK.i, pK.e];

    function gK(KK) {
      if (!KK) return 0;
      const wK = qK.indexOf(KK);
      if (wK <= 0) throw new Error(`"${KK}" is not a shader pack hook function`);
      return wK
    }

    function IK(KK) {
      if (0 === KK) return null;
      const wK = qK[KK];
      if (void 0 === wK) throw new Error(`${KK} is not a shader pack hook function id`);
      return wK
    }

    function LK(KK) {
      const wK = pK.b.length;
      return {
        strict: KK >= wK,
        program: pK.b[KK % wK]
      }
    }

    function HK(KK) {
      return Number(KK.strict) * pK.b.length + pK.b.indexOf(KK.program)
    }

    function hK(KK) {
      return "" === KK ? [] : KK.split(" ")
    }

    function NK(KK) {
      if (null === KK) return 0;
      if (KK === pK.i) return jK;
      if (KK === pK.e) return tK;
      throw new Error(`"${KK}" is not what bloxdSky calls`)
    }

    function bK(KK) {
      const wK = {
        variantFlags: new Uint16Array(aK),
        hooks: new Uint8Array(aK * AK),
        moduleCodes: Array(aK).fill(""),
        reads: Array(2 * aK).fill("")
      };
      for (const iK of KK) {
        const KK = HK(iK.key),
          pK = (KK, wK) => null === iK.hooks.surface || iK.reads.fragment.includes(KK) ? 0 : wK;
        wK.variantFlags[KK] = (iK.sceneDepth ? XK : 0) | (iK.movesVertices ? VK : 0) | (iK.sunShadow ? rK : 0) | (iK.airShadow ? QK : 0) | (iK.discards ? WK : 0) | pK("localPosition", UK) | pK("enchantSpeed", vK) | pK("enchantTier", sK) | NK(iK.sky) | (iK.noise ? RK : 0) | (iK.stars ? cK : 0) | (iK.fogsLast ? PK : 0) | (iK.texel ? uK : 0) | (iK.skyCells ? YK : 0), wK.hooks[KK * AK] = gK(iK.hooks.vertex), wK.hooks[KK * AK + 1] = gK(iK.hooks.surface), wK.hooks[KK * AK + 2] = gK(iK.hooks.light), wK.moduleCodes[KK] = iK.moduleCode, wK.reads[2 * KK] = iK.reads.vertex.join(" "), wK.reads[2 * KK + 1] = iK.reads.fragment.join(" ")
      }
      if (KK.some((KK => void 0 !== KK.retryModuleCode))) {
        const iK = Array(aK).fill("");
        for (const wK of KK) iK[HK(wK.key)] = wK.retryModuleCode ?? "";
        wK.moduleCodes.push(...iK)
      }
      return wK
    }

    function CK(KK) {
      const {
        hooks: wK,
        moduleCodes: iK,
        reads: UK
      } = KK;
      return Array.from(KK.variantFlags, ((KK, vK) => {
        const sK = vK * AK,
          qK = iK[aK + vK];
        return {
          key: LK(vK),
          hooks: {
            vertex: IK(wK[sK]),
            surface: IK(wK[sK + 1]),
            light: IK(wK[sK + 2])
          },
          moduleCode: iK[vK],
          sceneDepth: 0 !== (KK & XK),
          sunShadow: 0 !== (KK & rK),
          airShadow: 0 !== (KK & QK),
          movesVertices: 0 !== (KK & VK),
          discards: 0 !== (KK & WK),
          sky: 0 !== (KK & jK) ? pK.i : 0 !== (KK & tK) ? pK.e : null,
          noise: 0 !== (KK & RK),
          stars: 0 !== (KK & cK),
          fogsLast: 0 !== (KK & PK),
          texel: 0 !== (KK & uK),
          skyCells: 0 !== (KK & YK),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(iK[vK]),
          reads: {
            vertex: hK(UK[2 * vK]),
            fragment: hK(UK[2 * vK + 1])
          },
          ...qK ? {
            retryModuleCode: qK
          } : {}
        }
      }))
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);