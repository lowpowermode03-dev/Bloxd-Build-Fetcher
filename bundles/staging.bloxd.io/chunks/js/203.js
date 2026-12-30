export const id = 203;
export const ids = [203];
export const modules = {
  11061: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      loadPageShaderPackCompiler: () => RH
    });
    var dm = {};
    Um.r(dm), Um.d(dm, {
      Rmm: () => xm,
      GV: () => Am,
      default: () => Wm,
      EHm: () => Dm,
      VHm: () => Bm,
      initSync: () => Vm,
      md: () => Pm,
      YV: () => Lm,
      WHm: () => Fm,
      OHm: () => hm,
      bJ: () => bm,
      fHm: () => am,
      jT: () => km,
      GHm: () => Rm
    });
    class xm {
      static __wrap(mm) {
        const Hm = Object.create(xm.prototype);
        return Hm.__wbg_ptr = mm, Im.register(Hm, Hm.__wbg_ptr, Hm), Hm
      }
      __destroy_into_raw() {
        const mm = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Im.unregister(this), mm
      }
      free() {
        const mm = this.__destroy_into_raw();
        gm.Ceqj(mm, 0)
      }
      get wHm() {
        let mm, Hm;
        try {
          const Um = gm.GF8n(this.__wbg_ptr);
          return mm = Um[0], Hm = Um[1], Qm(Um[0], Um[1])
        } finally {
          gm.xcgc(mm, Hm, 1)
        }
      }
      get features() {
        const mm = gm.X7gz(this.__wbg_ptr);
        var Hm = sm(mm[0], mm[1]);
        return gm.xcgc(mm[0], 4 * mm[1], 4), Hm
      }
      get hooks() {
        const mm = gm.tSe1(this.__wbg_ptr);
        var Hm = pm(mm[0], mm[1]).slice();
        return gm.xcgc(mm[0], 1 * mm[1], 1), Hm
      }
      mapValidationMessage(mm, Hm, Um, dm, xm) {
        let Am, Dm;
        try {
          const Lm = gm.aaZo(this.__wbg_ptr, mm, Hm, Um, Nm(dm), Nm(xm));
          var Bm = Lm[0],
            Pm = Lm[1];
          if (Lm[3]) throw Bm = 0, Pm = 0, zm(Lm[2]);
          return Am = Bm, Dm = Pm, Qm(Bm, Pm)
        } finally {
          gm.xcgc(Am, Dm, 1)
        }
      }
      get moduleCodes() {
        const mm = gm.yddF(this.__wbg_ptr);
        var Hm = sm(mm[0], mm[1]);
        return gm.xcgc(mm[0], 4 * mm[1], 4), Hm
      }
      get YHm() {
        let mm, Hm;
        try {
          const Um = gm.m1AS(this.__wbg_ptr);
          return mm = Um[0], Hm = Um[1], Qm(Um[0], Um[1])
        } finally {
          gm.xcgc(mm, Hm, 1)
        }
      }
      get reads() {
        const mm = gm.isLw(this.__wbg_ptr);
        var Hm = sm(mm[0], mm[1]);
        return gm.xcgc(mm[0], 4 * mm[1], 4), Hm
      }
      get validationModuleCodes() {
        const mm = gm.mSiB(this.__wbg_ptr);
        var Hm = sm(mm[0], mm[1]);
        return gm.xcgc(mm[0], 4 * mm[1], 4), Hm
      }
      get validationModuleKeys() {
        const mm = gm.PGre(this.__wbg_ptr);
        var Hm = pm(mm[0], mm[1]).slice();
        return gm.xcgc(mm[0], 1 * mm[1], 1), Hm
      }
      get variantFlags() {
        const mm = gm.gXvG(this.__wbg_ptr);
        var Hm, Um, dm = (Hm = mm[0], Um = mm[1], Hm >>>= 0, (null !== qm && 0 !== qm.byteLength || (qm = new Uint16Array(gm.memory.buffer)), qm).subarray(Hm / 2, Hm / 2 + Um)).slice();
        return gm.xcgc(mm[0], 2 * mm[1], 2), dm
      }
      get iHm() {
        let mm, Hm;
        try {
          const Um = gm.wnOG(this.__wbg_ptr);
          return mm = Um[0], Hm = Um[1], Qm(Um[0], Um[1])
        } finally {
          gm.xcgc(mm, Hm, 1)
        }
      }
    }

    function Am(mm, Hm, Um, dm, Am, Dm, Bm) {
      const Pm = om(mm, gm.NnIV),
        Lm = ym,
        Fm = om(Hm, gm.NnIV),
        hm = ym,
        bm = om(Um, gm.NnIV),
        am = ym,
        km = nm(dm, gm.NnIV),
        Rm = ym,
        lm = om(Am, gm.NnIV),
        Im = ym,
        Nm = om(Dm, gm.NnIV),
        sm = ym,
        pm = om(Bm, gm.NnIV),
        Mm = ym,
        Km = gm.mIMC(Pm, Lm, Fm, hm, bm, am, km, Rm, lm, Im, Nm, sm, pm, Mm);
      if (Km[2]) throw zm(Km[1]);
      return xm.__wrap(Km[0])
    }

    function Dm() {
      const mm = gm.QCbf();
      var Hm = sm(mm[0], mm[1]);
      return gm.xcgc(mm[0], 4 * mm[1], 4), Hm
    }

    function Bm() {
      const mm = gm.HS1f();
      var Hm = sm(mm[0], mm[1]);
      return gm.xcgc(mm[0], 4 * mm[1], 4), Hm
    }

    function Pm() {
      gm.c8NV()
    }

    function Lm(mm, Hm, Um, dm, xm) {
      let Am, Dm;
      try {
        const Lm = om(mm, gm.NnIV),
          Fm = ym,
          hm = nm(Hm, gm.NnIV),
          bm = ym,
          am = om(Um, gm.NnIV),
          km = ym,
          Rm = nm(dm, gm.NnIV),
          lm = ym,
          Im = function(mm, Hm) {
            const Um = Hm(1 * mm.length, 1) >>> 0;
            return tm().set(mm, Um / 1), ym = mm.length, Um
          }(xm, gm.NnIV),
          Nm = ym,
          sm = gm.Fs8C(Lm, Fm, hm, bm, am, km, Rm, lm, Im, Nm);
        var Bm = sm[0],
          Pm = sm[1];
        if (sm[3]) throw Bm = 0, Pm = 0, zm(sm[2]);
        return Am = Bm, Dm = Pm, Qm(Bm, Pm)
      } finally {
        gm.xcgc(Am, Dm, 1)
      }
    }

    function Fm() {
      let mm, Hm;
      try {
        const Um = gm.ZQ8A();
        return mm = Um[0], Hm = Um[1], Qm(Um[0], Um[1])
      } finally {
        gm.xcgc(mm, Hm, 1)
      }
    }

    function hm(mm) {
      let Hm, Um;
      try {
        const Am = gm.wgGO(mm);
        var dm = Am[0],
          xm = Am[1];
        if (Am[3]) throw dm = 0, xm = 0, zm(Am[2]);
        return Hm = dm, Um = xm, Qm(dm, xm)
      } finally {
        gm.xcgc(Hm, Um, 1)
      }
    }

    function bm() {
      return gm.FlC9() >>> 0
    }

    function am() {
      let mm, Hm;
      try {
        const Um = gm.nXJf();
        return mm = Um[0], Hm = Um[1], Qm(Um[0], Um[1])
      } finally {
        gm.xcgc(mm, Hm, 1)
      }
    }

    function km(mm, Hm) {
      let Um, dm;
      try {
        const Dm = om(mm, gm.NnIV),
          Bm = ym,
          Pm = nm(Hm, gm.NnIV),
          Lm = ym,
          Fm = gm.W2BL(Dm, Bm, Pm, Lm);
        var xm = Fm[0],
          Am = Fm[1];
        if (Fm[3]) throw xm = 0, Am = 0, zm(Fm[2]);
        return Um = xm, dm = Am, Qm(xm, Am)
      } finally {
        gm.xcgc(Um, dm, 1)
      }
    }

    function Rm(mm) {
      let Hm, Um;
      try {
        const Am = gm.mEEB(Nm(mm));
        var dm = Am[0],
          xm = Am[1];
        if (Am[3]) throw dm = 0, xm = 0, zm(Am[2]);
        return Hm = dm, Um = xm, Qm(dm, xm)
      } finally {
        gm.xcgc(Hm, Um, 1)
      }
    }

    function lm() {
      return {
        __proto__: null,
        r623: {
          __proto__: null,
          uepY: function(mm, Hm) {
            return Nm(Error(Qm(mm, Hm)))
          },
          xhs7: function(mm) {
            return null === jm(mm)
          },
          TPYM: function(mm) {
            return "string" === typeof jm(mm)
          },
          Fg4E: function(mm, Hm) {
            const Um = jm(Hm),
              dm = "string" === typeof Um ? Um : void 0;
            var xm, Am = void 0 === (xm = dm) || null === xm ? 0 : function(mm, Hm, Um) {
                if (void 0 === Um) {
                  const Um = em.encode(mm),
                    dm = Hm(Um.length, 1) >>> 0;
                  return tm().subarray(dm, dm + Um.length).set(Um), ym = Um.length, dm
                }
                let dm = mm.length,
                  xm = Hm(dm, 1) >>> 0;
                const Am = tm();
                let Dm = 0;
                for (; Dm < dm; Dm++) {
                  const Hm = mm.charCodeAt(Dm);
                  if (Hm > 127) break;
                  Am[xm + Dm] = Hm
                }
                if (Dm !== dm) {
                  0 !== Dm && (mm = mm.slice(Dm)), xm = Um(xm, dm, dm = Dm + 3 * mm.length, 1) >>> 0;
                  const Hm = tm().subarray(xm + Dm, xm + dm);
                  Dm += em.encodeInto(mm, Hm).written, xm = Um(xm, dm, Dm, 1) >>> 0
                }
                return ym = Dm, xm
              }(dm, gm.NnIV, gm.QJqC),
              Dm = ym;
            Km().setInt32(mm + 4, Dm, !0), Km().setInt32(mm + 0, Am, !0)
          },
          wa4e: function(mm, Hm) {
            throw new Error(Qm(mm, Hm))
          },
          u86b: function(mm, Hm) {
            return jm(mm).charCodeAt(Hm >>> 0)
          },
          Ba8C: function(mm, Hm) {
            console.error(Qm(mm, Hm))
          },
          BUyh: function(mm) {
            return jm(mm).length
          },
          Y5FO: function(mm, Hm) {
            return Nm(Qm(mm, Hm))
          },
          pioQ: function(mm) {
            zm(mm)
          }
        }
      }
    }
    Symbol.dispose && (xm.prototype[Symbol.dispose] = xm.prototype.free);
    const Im = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((mm => gm.Ceqj(mm, 1)));

    function Nm(mm) {
      Cm === Zm.length && Zm.push(Zm.length + 1);
      const Hm = Cm;
      return Cm = Zm[Hm], Zm[Hm] = mm, Hm
    }

    function sm(mm, Hm) {
      mm >>>= 0;
      const Um = Km(),
        dm = [];
      for (let xm = mm; xm < mm + 4 * Hm; xm += 4) dm.push(zm(Um.getUint32(xm, !0)));
      return dm
    }

    function pm(mm, Hm) {
      return mm >>>= 0, tm().subarray(mm / 1, mm / 1 + Hm)
    }
    let Mm = null;

    function Km() {
      return null !== Mm && Mm.buffer === gm.memory.buffer || (Mm = new DataView(gm.memory.buffer)), Mm
    }

    function Qm(mm, Hm) {
      return function(mm, Hm) {
        Tm += Hm, Tm >= um && (Jm = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Jm.decode(), Tm = Hm);
        return Jm.decode(tm().subarray(mm, mm + Hm))
      }(mm >>> 0, Hm)
    }
    let qm = null;
    let cm = null;
    let Xm = null;

    function tm() {
      return null !== Xm && 0 !== Xm.byteLength || (Xm = new Uint8Array(gm.memory.buffer)), Xm
    }

    function jm(mm) {
      return Zm[mm]
    }
    let Zm = new Array(1024).fill(void 0);
    Zm.push(void 0, null, !0, !1);
    let Cm = Zm.length;

    function nm(mm, Hm) {
      const Um = Hm(4 * mm.length, 4) >>> 0;
      return (null !== cm && 0 !== cm.byteLength || (cm = new Uint32Array(gm.memory.buffer)), cm).set(mm, Um / 4), ym = mm.length, Um
    }

    function om(mm, Hm) {
      const Um = Hm(4 * mm.length, 4) >>> 0,
        dm = Km();
      for (let xm = 0; xm < mm.length; xm++) dm.setUint32(Um + 4 * xm, Nm(mm[xm]), !0);
      return ym = mm.length, Um
    }

    function zm(mm) {
      const Hm = jm(mm);
      return function(mm) {
        mm < 1028 || (Zm[mm] = Cm, Cm = mm)
      }(mm), Hm
    }
    let Jm = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    Jm.decode();
    const um = 2146435072;
    let Tm = 0;
    const em = new TextEncoder;
    "encodeInto" in em || (em.encodeInto = function(mm, Hm) {
      const Um = em.encode(mm);
      return Hm.set(Um), {
        read: mm.length,
        written: Um.length
      }
    });
    let Sm, rm, gm, ym = 0;

    function Em(mm, Hm) {
      return rm = mm, gm = mm.exports, Sm = Hm, Mm = null, qm = null, cm = null, Xm = null, gm.pW3n(), gm
    }

    function Vm(mm) {
      if (void 0 !== gm) return gm;
      void 0 !== mm && (Object.getPrototypeOf(mm) === Object.prototype ? ({
        module: mm
      } = mm) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Hm = lm();
      mm instanceof WebAssembly.Module || (mm = new WebAssembly.Module(mm));
      return Em(new WebAssembly.Instance(mm, Hm), mm)
    }
    async function Wm(mm) {
      if (void 0 !== gm) return gm;
      void 0 !== mm && (Object.getPrototypeOf(mm) === Object.prototype ? ({
        module_or_path: mm
      } = mm) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const Hm = lm();
      ("string" === typeof mm || "function" === typeof Request && mm instanceof Request || "function" === typeof URL && mm instanceof URL) && (mm = fetch(mm));
      const {
        instance: Um,
        module: dm
      } = await async function(mm, Hm) {
        if ("function" === typeof Response && mm instanceof Response) {
          if (!mm.ok) throw new Error(`failed to fetch Wasm: ${mm.status} ${mm.statusText} fetching '${mm.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(mm, Hm)
          } catch (Um) {
            if (! function(mm) {
                switch (mm) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(mm.type) || "application/wasm" === mm.headers.get("Content-Type")) throw Um;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", Um)
          }
          const dm = await mm.arrayBuffer();
          return await WebAssembly.instantiate(dm, Hm)
        } {
          const Um = await WebAssembly.instantiate(mm, Hm);
          return Um instanceof WebAssembly.Instance ? {
            instance: Um,
            module: mm
          } : Um
        }
      }(await mm, Hm);
      return Em(Um, dm)
    }
    var Om = Um(4164),
      fm = Um(11066);
    class Gm extends Error {
      stage;
      constructor(mm, Hm) {
        super((0, Om.C)(mm, Hm), {
          cause: Hm
        }), this.name = "BloxdShaderPackWasmLoadError", this.stage = mm
      }
    }
    let wm = null,
      Ym = null;

    function im() {
      return wm ? Promise.resolve(wm) : (Ym || (Ym = async function() {
        let mm;
        try {
          mm = await (0, Om.F)(new Um.U(Um(11072)), (0, fm.b)("bloxd_wasm_shader_pack", "optional"))
        } catch (Hm) {
          throw new Gm((0, Om.M)(Hm), Hm)
        }
        try {
          await Wm({
            module_or_path: mm
          })
        } catch (Hm) {
          throw new Gm("instantiate", Hm)
        }
        return wm = dm, wm
      }(), Ym.then(void 0, (() => {
        Ym = null
      }))), Ym)
    }
    var mH = Um(11086);

    function HH(mm) {
      let [Hm, Um, dm, xm] = mm;
      const Am = {
        file: Hm,
        line: Um,
        message: dm
      };
      return xm && (Am.variants = xm.map(mH.i)), Am
    }

    function UH(mm) {
      return JSON.parse(mm).map(HH)
    }

    function dH(mm, Hm) {
      if (!Number.isInteger(mm) || mm < 0 || mm > 4294967295) throw new Error(`${Hm} ${mm} is not a whole number from 0 to 4294967295`);
      return mm
    }

    function xH(mm) {
      return [mm.named.map((mm => mm.name)), Uint32Array.from(mm.named, (mm => dH(mm.id, "Texture ID")))]
    }
    const AH = new WeakMap;
    const DH = new WeakMap,
      BH = new WeakSet;

    function PH(mm, Hm) {
      if (BH.has(mm)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
      try {
        return Hm()
      } catch (Um) {
        throw Um instanceof WebAssembly.RuntimeError && BH.add(mm), Um
      }
    }

    function LH(mm) {
      let Hm = DH.get(mm);
      if (!Hm) {
        let Um, dm;
        Hm = {
          GV: (Hm, Um) => PH(mm, (() => function(mm, Hm, Um) {
            const dm = mm.GV(Hm.map((mm => mm.path)), Hm.map((mm => mm.source)), ...xH(Um), Um.aliases.map((mm => mm.name)), Um.aliases.map((mm => mm.texture)), Um.aliases.map((mm => mm.kind)));
            let xm = !1;
            try {
              const mm = dm.validationModuleCodes,
                Hm = Array.from(dm.validationModuleKeys, ((Hm, Um) => ({
                  key: (0, mH.i)(Hm),
                  code: mm[Um]
                }))),
                Um = {
                  errors: UH(dm.wHm),
                  offInStrict: UH(dm.YHm),
                  warnings: UH(dm.iHm),
                  variants: (0, mH.e)(dm),
                  validationModules: Hm,
                  features: dm.features
                };
              return Hm.forEach(((mm, Hm) => {
                AH.set(mm, {
                  pack: dm,
                  index: Hm
                })
              })), xm = Hm.length > 0, Um
            } finally {
              xm || dm.free()
            }
          }(mm, Hm, Um))),
          mapValidationMessage: (Hm, Um) => {
            const dm = AH.get(Hm);
            if (!dm) throw new Error("mapValidationMessage takes a validation module this compiler made");
            return HH(JSON.parse(PH(mm, (() => dm.pack.mapValidationMessage(dm.index, Um.lineNum, Um.linePos, Um.message, Um.type)))))
          },
          YV: Hm => PH(mm, (() => function(mm, Hm) {
            const Um = new Int32Array(Hm.length),
              dm = [];
            return Hm.forEach(((mm, Hm) => {
              Um[Hm] = mm.variants ? mm.variants.length : -1;
              for (const Um of mm.variants ?? []) dm.push((0, mH.h)(Um))
            })), UH(mm.YV(Hm.map((mm => mm.file)), Uint32Array.from(Hm, (mm => dH(mm.line, "Diagnostic line"))), Hm.map((mm => mm.message)), Um, Uint8Array.from(dm)))
          }(mm, Hm))),
          jT: Hm => PH(mm, (() => mm.jT(...xH(Hm)))),
          get SHADER_PACK_HEADER_VERSION() {
            return Um ??= PH(mm, (() => mm.fHm())), Um
          },
          get DEFAULT_SHADER_PACK_FILES() {
            return dm ??= PH(mm, (() => {
              const Hm = mm.VHm();
              return mm.EHm().map(((mm, Um) => ({
                path: mm,
                source: Hm[Um]
              })))
            })), dm
          },
          GHm: Hm => PH(mm, (() => mm.GHm(Hm))),
          resolveHeader: Hm => PH(mm, (() => mm.OHm((0, mH.h)(Hm)))),
          WHm: () => PH(mm, (() => mm.WHm()))
        }, DH.set(mm, Hm)
      }
      return Hm
    }
    var FH = Um(6839),
      hH = Um(966),
      bH = Um(11078);
    const aH = "bloxdShaderPackWasmFailureReported";
    let kH = null;

    function RH() {
      return kH ??= async function() {
        if ("undefined" === typeof WebAssembly) return lH("unsupported", "This browser has no WebAssembly"), null;
        const mm = (0, bH.d)().then((() => !0), (mm => (console.error("Could not load the shader pack textures, so shader packs can't run", mm), !1)));
        try {
          await (0, hH.j)();
          const Hm = await async function() {
            let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : im;
            return LH(await mm())
          }();
          return await mm ? Hm : null
        } catch (Hm) {
          const mm = Hm instanceof Error ? Hm.message : String(Hm);
          return lH(FH.b[Hm instanceof Gm ? Hm.stage : "instantiate"], mm), null
        }
      }(), kH
    }

    function lH(mm, Hm) {
      (0, FH.g)(aH, `Shader pack wasm ${mm}, so shader packs can't run: ${Hm}`, Hm, `shader_pack_${mm}`)
    }
  },
  11072: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/bloxd_wasm_shader_pack_bg.c2203b9be8432b5c119e.wasm"
  },
  11066: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Dm
    });
    var dm = Um(4164);
    const xm = {
      bloxd_wasm: () => "080fcbd9ffbac58d49ba9377c84847c1d5dfe80b70b8fba24f0bc8e409383526",
      bloxd_wasm_client: () => "666b6bfae30aeb63e81f1018f8a6f2a248b97904b3f56df6bf3307ab64cba811",
      bloxd_wasm_workers: () => "0d16a928c179189e6ed72835047ffc10cbcf4a82b8e3c3569cb84d980695b8a9",
      bloxd_wasm_models: () => "37ce4953d6d0fb69e239b3eceb58f54ec8a2a27bce1ebc2cbb8f6f9befbccb0f",
      bloxd_wasm_webgpu: () => "78b55aa9c4c3695511bad4f0242e234c26bac055eed6d562e0c7540f55bb0466",
      bloxd_wasm_webgl: () => "08abfb1b89cb5fe1816ccde5aaedaf4fdfd933dceb3f60223a61ea7125b861e1",
      bloxd_wasm_webgl1: () => "911ba81bb545b377aeebbe66ce58dbb97db90f4a710ed6fab4a923a9508f1988",
      bloxd_wasm_replay: () => "76f9effce4c8cfb50ff0297c216d69310cdb2c54da84bf8debdded5be2c34f77",
      bloxd_wasm_recorder: () => "cbfb54e7077c7efc4f20936c2ac4b943c21d488d627ef3ada40f58b64e49bafe",
      bloxd_wasm_anim: () => "19920f553f462fb0e6c0cf2b131431ee140d429bc5bddf198b7772ae0854945e",
      bloxd_wasm_textures: () => "d055afce806e31ec8e1ce851108ef896410eb2cf2191f51783eb6409a9360780",
      bloxd_wasm_shader_pack: () => "8728b420385910319821d331bb4c3864dc3787fc95f78eac015c58bd7955d5f3"
    };
    var Am = Um(8276);

    function Dm(mm, Hm) {
      const Um = Object.prototype.hasOwnProperty.call(xm, mm) ? xm[mm]() : void 0;
      if (void 0 !== Um) return {
        sha256: Um,
        onMismatch: () => {
          (0, Am.p)(mm, Hm)
        },
        onReloaded: () => {
          (0, Am.p)(mm, "reload")
        }
      };
      throw new dm.j(`${mm} has no release digest, so this build refuses it`)
    }
  },
  11086: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => jm,
      e: () => Zm,
      h: () => cm,
      i: () => qm
    });
    var dm = Um(6449);
    const xm = 8,
      Am = 3,
      Dm = 1,
      Bm = 2,
      Pm = 4,
      Lm = 8,
      Fm = 16,
      hm = 32,
      bm = 64,
      am = 128,
      km = 256,
      Rm = 512,
      lm = 1024,
      Im = 2048,
      Nm = 4096,
      sm = 16384,
      pm = 32768,
      Mm = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", dm.l, dm.i];

    function Km(mm) {
      if (!mm) return 0;
      const Hm = Mm.indexOf(mm);
      if (Hm <= 0) throw new Error(`"${mm}" is not a shader pack hook function`);
      return Hm
    }

    function Qm(mm) {
      if (0 === mm) return null;
      const Hm = Mm[mm];
      if (void 0 === Hm) throw new Error(`${mm} is not a shader pack hook function id`);
      return Hm
    }

    function qm(mm) {
      const Hm = dm.b.length;
      return {
        strict: mm >= Hm,
        program: dm.b[mm % Hm]
      }
    }

    function cm(mm) {
      return Number(mm.strict) * dm.b.length + dm.b.indexOf(mm.program)
    }

    function Xm(mm) {
      return "" === mm ? [] : mm.split(" ")
    }

    function tm(mm) {
      if (null === mm) return 0;
      if (mm === dm.l) return km;
      if (mm === dm.i) return Rm;
      throw new Error(`"${mm}" is not what bloxdSky calls`)
    }

    function jm(mm) {
      const Hm = {
        variantFlags: new Uint16Array(xm),
        hooks: new Uint8Array(xm * Am),
        moduleCodes: Array(xm).fill(""),
        reads: Array(2 * xm).fill("")
      };
      for (const Um of mm) {
        const mm = cm(Um.key),
          dm = (mm, Hm) => null === Um.hooks.surface || Um.reads.fragment.includes(mm) ? 0 : Hm;
        Hm.variantFlags[mm] = (Um.sceneDepth ? Dm : 0) | (Um.movesVertices ? Bm : 0) | (Um.sunShadow ? Pm : 0) | (Um.airShadow ? Lm : 0) | (Um.discards ? Fm : 0) | dm("localPosition", hm) | dm("enchantSpeed", bm) | dm("enchantTier", am) | tm(Um.sky) | (Um.noise ? lm : 0) | (Um.stars ? Im : 0) | (Um.fogsLast ? Nm : 0) | (Um.texel ? sm : 0) | (Um.skyCells ? pm : 0), Hm.hooks[mm * Am] = Km(Um.hooks.vertex), Hm.hooks[mm * Am + 1] = Km(Um.hooks.surface), Hm.hooks[mm * Am + 2] = Km(Um.hooks.light), Hm.moduleCodes[mm] = Um.moduleCode, Hm.reads[2 * mm] = Um.reads.vertex.join(" "), Hm.reads[2 * mm + 1] = Um.reads.fragment.join(" ")
      }
      if (mm.some((mm => void 0 !== mm.retryModuleCode))) {
        const Um = Array(xm).fill("");
        for (const Hm of mm) Um[cm(Hm.key)] = Hm.retryModuleCode ?? "";
        Hm.moduleCodes.push(...Um)
      }
      return Hm
    }

    function Zm(mm) {
      const {
        hooks: Hm,
        moduleCodes: Um,
        reads: hm
      } = mm;
      return Array.from(mm.variantFlags, ((mm, bm) => {
        const am = bm * Am,
          Mm = Um[xm + bm];
        return {
          key: qm(bm),
          hooks: {
            vertex: Qm(Hm[am]),
            surface: Qm(Hm[am + 1]),
            light: Qm(Hm[am + 2])
          },
          moduleCode: Um[bm],
          sceneDepth: 0 !== (mm & Dm),
          sunShadow: 0 !== (mm & Pm),
          airShadow: 0 !== (mm & Lm),
          movesVertices: 0 !== (mm & Bm),
          discards: 0 !== (mm & Fm),
          sky: 0 !== (mm & km) ? dm.l : 0 !== (mm & Rm) ? dm.i : null,
          noise: 0 !== (mm & lm),
          stars: 0 !== (mm & Im),
          fogsLast: 0 !== (mm & Nm),
          texel: 0 !== (mm & sm),
          skyCells: 0 !== (mm & pm),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(Um[bm]),
          reads: {
            vertex: Xm(hm[2 * bm]),
            fragment: Xm(hm[2 * bm + 1])
          },
          ...Mm ? {
            retryModuleCode: Mm
          } : {}
        }
      }))
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);