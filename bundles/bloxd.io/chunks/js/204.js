export const id = 204;
export const ids = [204];
export const modules = {
  11084: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      loadPageShaderPackCompiler: () => CE
    });
    var cD = {};
    aD.r(cD), aD.d(cD, {
      mDD: () => mD,
      gR: () => kD,
      default: () => hD,
      XED: () => TD,
      oED: () => vD,
      initSync: () => lD,
      HD: () => nD,
      BX: () => sD,
      LED: () => ID,
      xED: () => uD,
      pH: () => yD,
      iED: () => SD,
      Aq: () => CD,
      zED: () => FD
    });
    class mD {
      static __wrap(DD) {
        const ED = Object.create(mD.prototype);
        return ED.__wbg_ptr = DD, VD.register(ED, ED.__wbg_ptr, ED), ED
      }
      __destroy_into_raw() {
        const DD = this.__wbg_ptr;
        return this.__wbg_ptr = 0, VD.unregister(this), DD
      }
      free() {
        const DD = this.__destroy_into_raw();
        iD.xuYM(DD, 0)
      }
      get fED() {
        let DD, ED;
        try {
          const aD = iD.H4W2(this.__wbg_ptr);
          return DD = aD[0], ED = aD[1], AD(aD[0], aD[1])
        } finally {
          iD.S7gW(DD, ED, 1)
        }
      }
      get features() {
        const DD = iD.keGp(this.__wbg_ptr);
        var ED = bD(DD[0], DD[1]);
        return iD.S7gW(DD[0], 4 * DD[1], 4), ED
      }
      get hooks() {
        const DD = iD.IZev(this.__wbg_ptr);
        var ED = WD(DD[0], DD[1]).slice();
        return iD.S7gW(DD[0], 1 * DD[1], 1), ED
      }
      mapValidationMessage(DD, ED, aD, cD, mD) {
        let kD, TD;
        try {
          const sD = iD.je97(this.__wbg_ptr, DD, ED, aD, eD(cD), eD(mD));
          var vD = sD[0],
            nD = sD[1];
          if (sD[3]) throw vD = 0, nD = 0, BD(sD[2]);
          return kD = vD, TD = nD, AD(vD, nD)
        } finally {
          iD.S7gW(kD, TD, 1)
        }
      }
      get moduleCodes() {
        const DD = iD.vBWB(this.__wbg_ptr);
        var ED = bD(DD[0], DD[1]);
        return iD.S7gW(DD[0], 4 * DD[1], 4), ED
      }
      get lED() {
        let DD, ED;
        try {
          const aD = iD.Ib2b(this.__wbg_ptr);
          return DD = aD[0], ED = aD[1], AD(aD[0], aD[1])
        } finally {
          iD.S7gW(DD, ED, 1)
        }
      }
      get reads() {
        const DD = iD.EquK(this.__wbg_ptr);
        var ED = bD(DD[0], DD[1]);
        return iD.S7gW(DD[0], 4 * DD[1], 4), ED
      }
      get validationModuleCodes() {
        const DD = iD.mcCl(this.__wbg_ptr);
        var ED = bD(DD[0], DD[1]);
        return iD.S7gW(DD[0], 4 * DD[1], 4), ED
      }
      get validationModuleKeys() {
        const DD = iD.jOdI(this.__wbg_ptr);
        var ED = WD(DD[0], DD[1]).slice();
        return iD.S7gW(DD[0], 1 * DD[1], 1), ED
      }
      get variantFlags() {
        const DD = iD.DXnI(this.__wbg_ptr);
        var ED, aD, cD = (ED = DD[0], aD = DD[1], ED >>>= 0, (null !== PD && 0 !== PD.byteLength || (PD = new Uint16Array(iD.memory.buffer)), PD).subarray(ED / 2, ED / 2 + aD)).slice();
        return iD.S7gW(DD[0], 2 * DD[1], 2), cD
      }
      get hED() {
        let DD, ED;
        try {
          const aD = iD.qrqE(this.__wbg_ptr);
          return DD = aD[0], ED = aD[1], AD(aD[0], aD[1])
        } finally {
          iD.S7gW(DD, ED, 1)
        }
      }
    }

    function kD(DD, ED, aD, cD, kD, TD, vD) {
      const nD = qD(DD, iD.FYMe),
        sD = zD,
        ID = qD(ED, iD.FYMe),
        uD = zD,
        yD = qD(aD, iD.FYMe),
        SD = zD,
        CD = rD(cD, iD.FYMe),
        FD = zD,
        jD = qD(kD, iD.FYMe),
        VD = zD,
        eD = qD(TD, iD.FYMe),
        bD = zD,
        WD = qD(vD, iD.FYMe),
        wD = zD,
        MD = iD.SoBl(nD, sD, ID, uD, yD, SD, CD, FD, jD, VD, eD, bD, WD, wD);
      if (MD[2]) throw BD(MD[1]);
      return mD.__wrap(MD[0])
    }

    function TD() {
      const DD = iD.Vyej();
      var ED = bD(DD[0], DD[1]);
      return iD.S7gW(DD[0], 4 * DD[1], 4), ED
    }

    function vD() {
      const DD = iD.Fd7s();
      var ED = bD(DD[0], DD[1]);
      return iD.S7gW(DD[0], 4 * DD[1], 4), ED
    }

    function nD() {
      iD.TOUJ()
    }

    function sD(DD, ED, aD, cD, mD) {
      let kD, TD;
      try {
        const sD = qD(DD, iD.FYMe),
          ID = zD,
          uD = rD(ED, iD.FYMe),
          yD = zD,
          SD = qD(aD, iD.FYMe),
          CD = zD,
          FD = rD(cD, iD.FYMe),
          jD = zD,
          VD = function(DD, ED) {
            const aD = ED(1 * DD.length, 1) >>> 0;
            return tD().set(DD, aD / 1), zD = DD.length, aD
          }(mD, iD.FYMe),
          eD = zD,
          bD = iD.UkOT(sD, ID, uD, yD, SD, CD, FD, jD, VD, eD);
        var vD = bD[0],
          nD = bD[1];
        if (bD[3]) throw vD = 0, nD = 0, BD(bD[2]);
        return kD = vD, TD = nD, AD(vD, nD)
      } finally {
        iD.S7gW(kD, TD, 1)
      }
    }

    function ID() {
      let DD, ED;
      try {
        const aD = iD.xcD2();
        return DD = aD[0], ED = aD[1], AD(aD[0], aD[1])
      } finally {
        iD.S7gW(DD, ED, 1)
      }
    }

    function uD(DD) {
      let ED, aD;
      try {
        const kD = iD.r9uw(DD);
        var cD = kD[0],
          mD = kD[1];
        if (kD[3]) throw cD = 0, mD = 0, BD(kD[2]);
        return ED = cD, aD = mD, AD(cD, mD)
      } finally {
        iD.S7gW(ED, aD, 1)
      }
    }

    function yD() {
      return iD.UssU() >>> 0
    }

    function SD() {
      let DD, ED;
      try {
        const aD = iD.dSTt();
        return DD = aD[0], ED = aD[1], AD(aD[0], aD[1])
      } finally {
        iD.S7gW(DD, ED, 1)
      }
    }

    function CD(DD, ED) {
      let aD, cD;
      try {
        const TD = qD(DD, iD.FYMe),
          vD = zD,
          nD = rD(ED, iD.FYMe),
          sD = zD,
          ID = iD.Z0Qd(TD, vD, nD, sD);
        var mD = ID[0],
          kD = ID[1];
        if (ID[3]) throw mD = 0, kD = 0, BD(ID[2]);
        return aD = mD, cD = kD, AD(mD, kD)
      } finally {
        iD.S7gW(aD, cD, 1)
      }
    }

    function FD(DD) {
      let ED, aD;
      try {
        const kD = iD.lpIH(eD(DD));
        var cD = kD[0],
          mD = kD[1];
        if (kD[3]) throw cD = 0, mD = 0, BD(kD[2]);
        return ED = cD, aD = mD, AD(cD, mD)
      } finally {
        iD.S7gW(ED, aD, 1)
      }
    }

    function jD() {
      return {
        __proto__: null,
        srKE: {
          __proto__: null,
          f9dL: function(DD, ED) {
            return eD(Error(AD(DD, ED)))
          },
          FByn: function(DD) {
            return null === KD(DD)
          },
          MILc: function(DD) {
            return "string" === typeof KD(DD)
          },
          GVD8: function(DD, ED) {
            const aD = KD(ED),
              cD = "string" === typeof aD ? aD : void 0;
            var mD, kD = void 0 === (mD = cD) || null === mD ? 0 : function(DD, ED, aD) {
                if (void 0 === aD) {
                  const aD = oD.encode(DD),
                    cD = ED(aD.length, 1) >>> 0;
                  return tD().subarray(cD, cD + aD.length).set(aD), zD = aD.length, cD
                }
                let cD = DD.length,
                  mD = ED(cD, 1) >>> 0;
                const kD = tD();
                let TD = 0;
                for (; TD < cD; TD++) {
                  const ED = DD.charCodeAt(TD);
                  if (ED > 127) break;
                  kD[mD + TD] = ED
                }
                if (TD !== cD) {
                  0 !== TD && (DD = DD.slice(TD)), mD = aD(mD, cD, cD = TD + 3 * DD.length, 1) >>> 0;
                  const ED = tD().subarray(mD + TD, mD + cD);
                  TD += oD.encodeInto(DD, ED).written, mD = aD(mD, cD, TD, 1) >>> 0
                }
                return zD = TD, mD
              }(cD, iD.FYMe, iD.w4H5),
              TD = zD;
            MD().setInt32(DD + 4, TD, !0), MD().setInt32(DD + 0, kD, !0)
          },
          c4Ii: function(DD, ED) {
            throw new Error(AD(DD, ED))
          },
          T5PM: function(DD, ED) {
            return KD(DD).charCodeAt(ED >>> 0)
          },
          fRTa: function(DD, ED) {
            console.error(AD(DD, ED))
          },
          dqrb: function(DD) {
            return KD(DD).length
          },
          ZAxa: function(DD, ED) {
            return eD(AD(DD, ED))
          },
          Bbw0: function(DD) {
            BD(DD)
          }
        }
      }
    }
    Symbol.dispose && (mD.prototype[Symbol.dispose] = mD.prototype.free);
    const VD = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((DD => iD.xuYM(DD, 1)));

    function eD(DD) {
      QD === HD.length && HD.push(HD.length + 1);
      const ED = QD;
      return QD = HD[ED], HD[ED] = DD, ED
    }

    function bD(DD, ED) {
      DD >>>= 0;
      const aD = MD(),
        cD = [];
      for (let mD = DD; mD < DD + 4 * ED; mD += 4) cD.push(BD(aD.getUint32(mD, !0)));
      return cD
    }

    function WD(DD, ED) {
      return DD >>>= 0, tD().subarray(DD / 1, DD / 1 + ED)
    }
    let wD = null;

    function MD() {
      return null !== wD && wD.buffer === iD.memory.buffer || (wD = new DataView(iD.memory.buffer)), wD
    }

    function AD(DD, ED) {
      return function(DD, ED) {
        XD += ED, XD >= RD && (JD = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), JD.decode(), XD = ED);
        return JD.decode(tD().subarray(DD, DD + ED))
      }(DD >>> 0, ED)
    }
    let PD = null;
    let ND = null;
    let GD = null;

    function tD() {
      return null !== GD && 0 !== GD.byteLength || (GD = new Uint8Array(iD.memory.buffer)), GD
    }

    function KD(DD) {
      return HD[DD]
    }
    let HD = new Array(1024).fill(void 0);
    HD.push(void 0, null, !0, !1);
    let QD = HD.length;

    function rD(DD, ED) {
      const aD = ED(4 * DD.length, 4) >>> 0;
      return (null !== ND && 0 !== ND.byteLength || (ND = new Uint32Array(iD.memory.buffer)), ND).set(DD, aD / 4), zD = DD.length, aD
    }

    function qD(DD, ED) {
      const aD = ED(4 * DD.length, 4) >>> 0,
        cD = MD();
      for (let mD = 0; mD < DD.length; mD++) cD.setUint32(aD + 4 * mD, eD(DD[mD]), !0);
      return zD = DD.length, aD
    }

    function BD(DD) {
      const ED = KD(DD);
      return function(DD) {
        DD < 1028 || (HD[DD] = QD, QD = DD)
      }(DD), ED
    }
    let JD = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    JD.decode();
    const RD = 2146435072;
    let XD = 0;
    const oD = new TextEncoder;
    "encodeInto" in oD || (oD.encodeInto = function(DD, ED) {
      const aD = oD.encode(DD);
      return ED.set(aD), {
        read: DD.length,
        written: aD.length
      }
    });
    let LD, xD, iD, zD = 0;

    function fD(DD, ED) {
      return xD = DD, iD = DD.exports, LD = ED, wD = null, PD = null, ND = null, GD = null, iD.xmBo(), iD
    }

    function lD(DD) {
      if (void 0 !== iD) return iD;
      void 0 !== DD && (Object.getPrototypeOf(DD) === Object.prototype ? ({
        module: DD
      } = DD) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const ED = jD();
      DD instanceof WebAssembly.Module || (DD = new WebAssembly.Module(DD));
      return fD(new WebAssembly.Instance(DD, ED), DD)
    }
    async function hD(DD) {
      if (void 0 !== iD) return iD;
      void 0 !== DD && (Object.getPrototypeOf(DD) === Object.prototype ? ({
        module_or_path: DD
      } = DD) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const ED = jD();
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
      return fD(aD, cD)
    }
    var YD = aD(4148),
      UD = aD(11092);
    class pD extends Error {
      stage;
      constructor(DD, ED) {
        super((0, YD.x)(DD, ED), {
          cause: ED
        }), this.name = "BloxdShaderPackWasmLoadError", this.stage = DD
      }
    }
    let gD = null,
      ZD = null;

    function OD() {
      return gD ? Promise.resolve(gD) : (ZD || (ZD = async function() {
        let DD;
        try {
          DD = await (0, YD.B)(new aD.U(aD(11099)), (0, UD.b)("bloxd_wasm_shader_pack", "optional"))
        } catch (ED) {
          throw new pD((0, YD.G)(ED), ED)
        }
        try {
          await hD({
            module_or_path: DD
          })
        } catch (ED) {
          throw new pD("instantiate", ED)
        }
        return gD = cD, gD
      }(), ZD.then(void 0, (() => {
        ZD = null
      }))), ZD)
    }
    var dD = aD(11106);

    function DE(DD) {
      let [ED, aD, cD, mD] = DD;
      const kD = {
        file: ED,
        line: aD,
        message: cD
      };
      return mD && (kD.variants = mD.map(dD.k)), kD
    }

    function EE(DD) {
      return JSON.parse(DD).map(DE)
    }

    function aE(DD, ED) {
      if (!Number.isInteger(DD) || DD < 0 || DD > 4294967295) throw new Error(`${ED} ${DD} is not a whole number from 0 to 4294967295`);
      return DD
    }

    function cE(DD) {
      return [DD.named.map((DD => DD.name)), Uint32Array.from(DD.named, (DD => aE(DD.id, "Texture ID")))]
    }
    const mE = new WeakMap;
    const kE = new WeakMap,
      TE = new WeakSet;

    function vE(DD, ED) {
      if (TE.has(DD)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
      try {
        return ED()
      } catch (aD) {
        throw aD instanceof WebAssembly.RuntimeError && TE.add(DD), aD
      }
    }

    function nE(DD) {
      let ED = kE.get(DD);
      if (!ED) {
        let aD, cD;
        ED = {
          gR: (ED, aD) => vE(DD, (() => function(DD, ED, aD) {
            const cD = DD.gR(ED.map((DD => DD.path)), ED.map((DD => DD.source)), ...cE(aD), aD.aliases.map((DD => DD.name)), aD.aliases.map((DD => DD.texture)), aD.aliases.map((DD => DD.kind)));
            let mD = !1;
            try {
              const DD = cD.validationModuleCodes,
                ED = Array.from(cD.validationModuleKeys, ((ED, aD) => ({
                  key: (0, dD.k)(ED),
                  code: DD[aD]
                }))),
                aD = {
                  errors: EE(cD.fED),
                  offInStrict: EE(cD.lED),
                  warnings: EE(cD.hED),
                  variants: (0, dD.g)(cD),
                  validationModules: ED,
                  features: cD.features
                };
              return ED.forEach(((DD, ED) => {
                mE.set(DD, {
                  pack: cD,
                  index: ED
                })
              })), mD = ED.length > 0, aD
            } finally {
              mD || cD.free()
            }
          }(DD, ED, aD))),
          mapValidationMessage: (ED, aD) => {
            const cD = mE.get(ED);
            if (!cD) throw new Error("mapValidationMessage takes a validation module this compiler made");
            return DE(JSON.parse(vE(DD, (() => cD.pack.mapValidationMessage(cD.index, aD.lineNum, aD.linePos, aD.message, aD.type)))))
          },
          BX: ED => vE(DD, (() => function(DD, ED) {
            const aD = new Int32Array(ED.length),
              cD = [];
            return ED.forEach(((DD, ED) => {
              aD[ED] = DD.variants ? DD.variants.length : -1;
              for (const aD of DD.variants ?? []) cD.push((0, dD.h)(aD))
            })), EE(DD.BX(ED.map((DD => DD.file)), Uint32Array.from(ED, (DD => aE(DD.line, "Diagnostic line"))), ED.map((DD => DD.message)), aD, Uint8Array.from(cD)))
          }(DD, ED))),
          Aq: ED => vE(DD, (() => DD.Aq(...cE(ED)))),
          get SHADER_PACK_HEADER_VERSION() {
            return aD ??= vE(DD, (() => DD.iED())), aD
          },
          get DEFAULT_SHADER_PACK_FILES() {
            return cD ??= vE(DD, (() => {
              const ED = DD.oED();
              return DD.XED().map(((DD, aD) => ({
                path: DD,
                source: ED[aD]
              })))
            })), cD
          },
          zED: ED => vE(DD, (() => DD.zED(ED))),
          resolveHeader: ED => vE(DD, (() => DD.xED((0, dD.h)(ED)))),
          LED: () => vE(DD, (() => DD.LED()))
        }, kE.set(DD, ED)
      }
      return ED
    }
    var sE = aD(6914),
      IE = aD(967),
      uE = aD(11104);
    const yE = "bloxdShaderPackWasmFailureReported";
    let SE = null;

    function CE() {
      return SE ??= async function() {
        if ("undefined" === typeof WebAssembly) return FE("unsupported", "This browser has no WebAssembly"), null;
        const DD = (0, uE.b)().then((() => !0), (DD => (console.error("Could not load the shader pack textures, so shader packs can't run", DD), !1)));
        try {
          await (0, IE.j)();
          const ED = await async function() {
            let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : OD;
            return nE(await DD())
          }();
          return await DD ? ED : null
        } catch (ED) {
          const DD = ED instanceof Error ? ED.message : String(ED);
          return FE(sE.b[ED instanceof pD ? ED.stage : "instantiate"], DD), null
        }
      }(), SE
    }

    function FE(DD, ED) {
      (0, sE.i)(yE, `Shader pack wasm ${DD}, so shader packs can't run: ${ED}`, ED, `shader_pack_${DD}`)
    }
  },
  11099: (DD, ED, aD) => {
    DD.exports = aD.p + "static/media/bloxd_wasm_shader_pack_bg.0d1dcf61d588dc731eea.wasm"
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
  },
  11106: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => KD,
      g: () => HD,
      h: () => ND,
      k: () => PD
    });
    var cD = aD(6521);
    const mD = 8,
      kD = 3,
      TD = 1,
      vD = 2,
      nD = 4,
      sD = 8,
      ID = 16,
      uD = 32,
      yD = 64,
      SD = 128,
      CD = 256,
      FD = 512,
      jD = 1024,
      VD = 2048,
      eD = 4096,
      bD = 16384,
      WD = 32768,
      wD = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", cD.n, cD.j];

    function MD(DD) {
      if (!DD) return 0;
      const ED = wD.indexOf(DD);
      if (ED <= 0) throw new Error(`"${DD}" is not a shader pack hook function`);
      return ED
    }

    function AD(DD) {
      if (0 === DD) return null;
      const ED = wD[DD];
      if (void 0 === ED) throw new Error(`${DD} is not a shader pack hook function id`);
      return ED
    }

    function PD(DD) {
      const ED = cD.e.length;
      return {
        strict: DD >= ED,
        program: cD.e[DD % ED]
      }
    }

    function ND(DD) {
      return Number(DD.strict) * cD.e.length + cD.e.indexOf(DD.program)
    }

    function GD(DD) {
      return "" === DD ? [] : DD.split(" ")
    }

    function tD(DD) {
      if (null === DD) return 0;
      if (DD === cD.n) return CD;
      if (DD === cD.j) return FD;
      throw new Error(`"${DD}" is not what bloxdSky calls`)
    }

    function KD(DD) {
      const ED = {
        variantFlags: new Uint16Array(mD),
        hooks: new Uint8Array(mD * kD),
        moduleCodes: Array(mD).fill(""),
        reads: Array(2 * mD).fill("")
      };
      for (const aD of DD) {
        const DD = ND(aD.key),
          cD = (DD, ED) => null === aD.hooks.surface || aD.reads.fragment.includes(DD) ? 0 : ED;
        ED.variantFlags[DD] = (aD.sceneDepth ? TD : 0) | (aD.movesVertices ? vD : 0) | (aD.sunShadow ? nD : 0) | (aD.airShadow ? sD : 0) | (aD.discards ? ID : 0) | cD("localPosition", uD) | cD("enchantSpeed", yD) | cD("enchantTier", SD) | tD(aD.sky) | (aD.noise ? jD : 0) | (aD.stars ? VD : 0) | (aD.fogsLast ? eD : 0) | (aD.texel ? bD : 0) | (aD.skyCells ? WD : 0), ED.hooks[DD * kD] = MD(aD.hooks.vertex), ED.hooks[DD * kD + 1] = MD(aD.hooks.surface), ED.hooks[DD * kD + 2] = MD(aD.hooks.light), ED.moduleCodes[DD] = aD.moduleCode, ED.reads[2 * DD] = aD.reads.vertex.join(" "), ED.reads[2 * DD + 1] = aD.reads.fragment.join(" ")
      }
      if (DD.some((DD => void 0 !== DD.retryModuleCode))) {
        const aD = Array(mD).fill("");
        for (const ED of DD) aD[ND(ED.key)] = ED.retryModuleCode ?? "";
        ED.moduleCodes.push(...aD)
      }
      return ED
    }

    function HD(DD) {
      const {
        hooks: ED,
        moduleCodes: aD,
        reads: uD
      } = DD;
      return Array.from(DD.variantFlags, ((DD, yD) => {
        const SD = yD * kD,
          wD = aD[mD + yD];
        return {
          key: PD(yD),
          hooks: {
            vertex: AD(ED[SD]),
            surface: AD(ED[SD + 1]),
            light: AD(ED[SD + 2])
          },
          moduleCode: aD[yD],
          sceneDepth: 0 !== (DD & TD),
          sunShadow: 0 !== (DD & nD),
          airShadow: 0 !== (DD & sD),
          movesVertices: 0 !== (DD & vD),
          discards: 0 !== (DD & ID),
          sky: 0 !== (DD & CD) ? cD.n : 0 !== (DD & FD) ? cD.j : null,
          noise: 0 !== (DD & jD),
          stars: 0 !== (DD & VD),
          fogsLast: 0 !== (DD & eD),
          texel: 0 !== (DD & bD),
          skyCells: 0 !== (DD & WD),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(aD[yD]),
          reads: {
            vertex: GD(uD[2 * yD]),
            fragment: GD(uD[2 * yD + 1])
          },
          ...wD ? {
            retryModuleCode: wD
          } : {}
        }
      }))
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);