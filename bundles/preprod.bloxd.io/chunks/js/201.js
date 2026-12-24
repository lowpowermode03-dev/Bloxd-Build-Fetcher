export const id = 201;
export const ids = [201];
export const modules = {
  10607: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      loadPageShaderPackCompiler: () => Qu
    });
    var ei = {};
    Ui.r(ei), Ui.d(ei, {
      i9: () => Ri,
      JF: () => Wi,
      default: () => bi,
      kui: () => mi,
      jui: () => li,
      initSync: () => Mi,
      We: () => Gi,
      Rx: () => Ii,
      nui: () => vi,
      Vui: () => Si,
      Uy: () => Pi,
      Hui: () => Di,
      Py: () => Zi,
      Eui: () => Xi
    });
    class Ri {
      static __wrap(ii) {
        const ui = Object.create(Ri.prototype);
        return ui.__wbg_ptr = ii, zi.register(ui, ui.__wbg_ptr, ui), ui
      }
      __destroy_into_raw() {
        const ii = this.__wbg_ptr;
        return this.__wbg_ptr = 0, zi.unregister(this), ii
      }
      free() {
        const ii = this.__destroy_into_raw();
        xi.AS10(ii, 0)
      }
      get fui() {
        let ii, ui;
        try {
          const Ui = xi.cYQ3(this.__wbg_ptr);
          return ii = Ui[0], ui = Ui[1], Ti(Ui[0], Ui[1])
        } finally {
          xi.cuLF(ii, ui, 1)
        }
      }
      get features() {
        const ii = xi.Sf3I(this.__wbg_ptr);
        var ui = di(ii[0], ii[1]);
        return xi.cuLF(ii[0], 4 * ii[1], 4), ui
      }
      get hooks() {
        const ii = xi.zKtM(this.__wbg_ptr);
        var ui = si(ii[0], ii[1]).slice();
        return xi.cuLF(ii[0], 1 * ii[1], 1), ui
      }
      mapValidationMessage(ii, ui, Ui, ei, Ri) {
        let Wi, mi;
        try {
          const Ii = xi.fZMO(this.__wbg_ptr, ii, ui, Ui, Yi(ei), Yi(Ri));
          var li = Ii[0],
            Gi = Ii[1];
          if (Ii[3]) throw li = 0, Gi = 0, fi(Ii[2]);
          return Wi = li, mi = Gi, Ti(li, Gi)
        } finally {
          xi.cuLF(Wi, mi, 1)
        }
      }
      get moduleCodes() {
        const ii = xi.Bqip(this.__wbg_ptr);
        var ui = di(ii[0], ii[1]);
        return xi.cuLF(ii[0], 4 * ii[1], 4), ui
      }
      get Nui() {
        let ii, ui;
        try {
          const Ui = xi.Um9C(this.__wbg_ptr);
          return ii = Ui[0], ui = Ui[1], Ti(Ui[0], Ui[1])
        } finally {
          xi.cuLF(ii, ui, 1)
        }
      }
      get reads() {
        const ii = xi.rfxy(this.__wbg_ptr);
        var ui = di(ii[0], ii[1]);
        return xi.cuLF(ii[0], 4 * ii[1], 4), ui
      }
      get validationModuleCodes() {
        const ii = xi.yAMo(this.__wbg_ptr);
        var ui = di(ii[0], ii[1]);
        return xi.cuLF(ii[0], 4 * ii[1], 4), ui
      }
      get validationModuleKeys() {
        const ii = xi.e0aB(this.__wbg_ptr);
        var ui = si(ii[0], ii[1]).slice();
        return xi.cuLF(ii[0], 1 * ii[1], 1), ui
      }
      get variantFlags() {
        const ii = xi.h69c(this.__wbg_ptr);
        var ui, Ui, ei = (ui = ii[0], Ui = ii[1], ui >>>= 0, (null !== qi && 0 !== qi.byteLength || (qi = new Uint16Array(xi.memory.buffer)), qi).subarray(ui / 2, ui / 2 + Ui)).slice();
        return xi.cuLF(ii[0], 2 * ii[1], 2), ei
      }
      get yui() {
        let ii, ui;
        try {
          const Ui = xi.ST8i(this.__wbg_ptr);
          return ii = Ui[0], ui = Ui[1], Ti(Ui[0], Ui[1])
        } finally {
          xi.cuLF(ii, ui, 1)
        }
      }
    }

    function Wi(ii, ui, Ui, ei, Wi, mi, li) {
      const Gi = Ei(ii, xi.v8jc),
        Ii = ai,
        vi = Ei(ui, xi.v8jc),
        Si = ai,
        Pi = Ei(Ui, xi.v8jc),
        Di = ai,
        Zi = Hi(ei, xi.v8jc),
        Xi = ai,
        Qi = Ei(Wi, xi.v8jc),
        zi = ai,
        Yi = Ei(mi, xi.v8jc),
        di = ai,
        si = Ei(li, xi.v8jc),
        Oi = ai,
        ti = xi.iG9u(Gi, Ii, vi, Si, Pi, Di, Zi, Xi, Qi, zi, Yi, di, si, Oi);
      if (ti[2]) throw fi(ti[1]);
      return Ri.__wrap(ti[0])
    }

    function mi() {
      const ii = xi.XpDZ();
      var ui = di(ii[0], ii[1]);
      return xi.cuLF(ii[0], 4 * ii[1], 4), ui
    }

    function li() {
      const ii = xi.cVTy();
      var ui = di(ii[0], ii[1]);
      return xi.cuLF(ii[0], 4 * ii[1], 4), ui
    }

    function Gi() {
      xi.CUTH()
    }

    function Ii(ii, ui, Ui, ei, Ri) {
      let Wi, mi;
      try {
        const Ii = Ei(ii, xi.v8jc),
          vi = ai,
          Si = Hi(ui, xi.v8jc),
          Pi = ai,
          Di = Ei(Ui, xi.v8jc),
          Zi = ai,
          Xi = Hi(ei, xi.v8jc),
          Qi = ai,
          zi = function(ii, ui) {
            const Ui = ui(1 * ii.length, 1) >>> 0;
            return ki().set(ii, Ui / 1), ai = ii.length, Ui
          }(Ri, xi.v8jc),
          Yi = ai,
          di = xi.BcPO(Ii, vi, Si, Pi, Di, Zi, Xi, Qi, zi, Yi);
        var li = di[0],
          Gi = di[1];
        if (di[3]) throw li = 0, Gi = 0, fi(di[2]);
        return Wi = li, mi = Gi, Ti(li, Gi)
      } finally {
        xi.cuLF(Wi, mi, 1)
      }
    }

    function vi() {
      let ii, ui;
      try {
        const Ui = xi.tCxy();
        return ii = Ui[0], ui = Ui[1], Ti(Ui[0], Ui[1])
      } finally {
        xi.cuLF(ii, ui, 1)
      }
    }

    function Si(ii) {
      let ui, Ui;
      try {
        const Wi = xi.ktOL(ii);
        var ei = Wi[0],
          Ri = Wi[1];
        if (Wi[3]) throw ei = 0, Ri = 0, fi(Wi[2]);
        return ui = ei, Ui = Ri, Ti(ei, Ri)
      } finally {
        xi.cuLF(ui, Ui, 1)
      }
    }

    function Pi() {
      return xi.lg2F() >>> 0
    }

    function Di() {
      let ii, ui;
      try {
        const Ui = xi.wsV6();
        return ii = Ui[0], ui = Ui[1], Ti(Ui[0], Ui[1])
      } finally {
        xi.cuLF(ii, ui, 1)
      }
    }

    function Zi(ii, ui) {
      let Ui, ei;
      try {
        const mi = Ei(ii, xi.v8jc),
          li = ai,
          Gi = Hi(ui, xi.v8jc),
          Ii = ai,
          vi = xi.lUts(mi, li, Gi, Ii);
        var Ri = vi[0],
          Wi = vi[1];
        if (vi[3]) throw Ri = 0, Wi = 0, fi(vi[2]);
        return Ui = Ri, ei = Wi, Ti(Ri, Wi)
      } finally {
        xi.cuLF(Ui, ei, 1)
      }
    }

    function Xi(ii) {
      let ui, Ui;
      try {
        const Wi = xi.Bdqt(Yi(ii));
        var ei = Wi[0],
          Ri = Wi[1];
        if (Wi[3]) throw ei = 0, Ri = 0, fi(Wi[2]);
        return ui = ei, Ui = Ri, Ti(ei, Ri)
      } finally {
        xi.cuLF(ui, Ui, 1)
      }
    }

    function Qi() {
      return {
        __proto__: null,
        MxQB: {
          __proto__: null,
          gAmm: function(ii, ui) {
            return Yi(Error(Ti(ii, ui)))
          },
          hW8i: function(ii) {
            return null === ji(ii)
          },
          ODlS: function(ii) {
            return "string" === typeof ji(ii)
          },
          JdVh: function(ii, ui) {
            const Ui = ji(ui),
              ei = "string" === typeof Ui ? Ui : void 0;
            var Ri, Wi = void 0 === (Ri = ei) || null === Ri ? 0 : function(ii, ui, Ui) {
                if (void 0 === Ui) {
                  const Ui = ci.encode(ii),
                    ei = ui(Ui.length, 1) >>> 0;
                  return ki().subarray(ei, ei + Ui.length).set(Ui), ai = Ui.length, ei
                }
                let ei = ii.length,
                  Ri = ui(ei, 1) >>> 0;
                const Wi = ki();
                let mi = 0;
                for (; mi < ei; mi++) {
                  const ui = ii.charCodeAt(mi);
                  if (ui > 127) break;
                  Wi[Ri + mi] = ui
                }
                if (mi !== ei) {
                  0 !== mi && (ii = ii.slice(mi)), Ri = Ui(Ri, ei, ei = mi + 3 * ii.length, 1) >>> 0;
                  const ui = ki().subarray(Ri + mi, Ri + ei);
                  mi += ci.encodeInto(ii, ui).written, Ri = Ui(Ri, ei, mi, 1) >>> 0
                }
                return ai = mi, Ri
              }(ei, xi.v8jc, xi.ODjW),
              mi = ai;
            ti().setInt32(ii + 4, mi, !0), ti().setInt32(ii + 0, Wi, !0)
          },
          mtT6: function(ii, ui) {
            throw new Error(Ti(ii, ui))
          },
          bKxu: function(ii, ui) {
            return ji(ii).charCodeAt(ui >>> 0)
          },
          iTma: function(ii, ui) {
            console.error(Ti(ii, ui))
          },
          YMMD: function(ii) {
            return ji(ii).length
          },
          USGj: function(ii, ui) {
            return Yi(Ti(ii, ui))
          },
          jdLP: function(ii) {
            fi(ii)
          }
        }
      }
    }
    Symbol.dispose && (Ri.prototype[Symbol.dispose] = Ri.prototype.free);
    const zi = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((ii => xi.AS10(ii, 1)));

    function Yi(ii) {
      Vi === ni.length && ni.push(ni.length + 1);
      const ui = Vi;
      return Vi = ni[ui], ni[ui] = ii, ui
    }

    function di(ii, ui) {
      ii >>>= 0;
      const Ui = ti(),
        ei = [];
      for (let Ri = ii; Ri < ii + 4 * ui; Ri += 4) ei.push(fi(Ui.getUint32(Ri, !0)));
      return ei
    }

    function si(ii, ui) {
      return ii >>>= 0, ki().subarray(ii / 1, ii / 1 + ui)
    }
    let Oi = null;

    function ti() {
      return null !== Oi && Oi.buffer === xi.memory.buffer || (Oi = new DataView(xi.memory.buffer)), Oi
    }

    function Ti(ii, ui) {
      return function(ii, ui) {
        Ki += ui, Ki >= yi && (Ni = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Ni.decode(), Ki = ui);
        return Ni.decode(ki().subarray(ii, ii + ui))
      }(ii >>> 0, ui)
    }
    let qi = null;
    let gi = null;
    let ri = null;

    function ki() {
      return null !== ri && 0 !== ri.byteLength || (ri = new Uint8Array(xi.memory.buffer)), ri
    }

    function ji(ii) {
      return ni[ii]
    }
    let ni = new Array(1024).fill(void 0);
    ni.push(void 0, null, !0, !1);
    let Vi = ni.length;

    function Hi(ii, ui) {
      const Ui = ui(4 * ii.length, 4) >>> 0;
      return (null !== gi && 0 !== gi.byteLength || (gi = new Uint32Array(xi.memory.buffer)), gi).set(ii, Ui / 4), ai = ii.length, Ui
    }

    function Ei(ii, ui) {
      const Ui = ui(4 * ii.length, 4) >>> 0,
        ei = ti();
      for (let Ri = 0; Ri < ii.length; Ri++) ei.setUint32(Ui + 4 * Ri, Yi(ii[Ri]), !0);
      return ai = ii.length, Ui
    }

    function fi(ii) {
      const ui = ji(ii);
      return function(ii) {
        ii < 1028 || (ni[ii] = Vi, Vi = ii)
      }(ii), ui
    }
    let Ni = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    Ni.decode();
    const yi = 2146435072;
    let Ki = 0;
    const ci = new TextEncoder;
    "encodeInto" in ci || (ci.encodeInto = function(ii, ui) {
      const Ui = ci.encode(ii);
      return ui.set(Ui), {
        read: ii.length,
        written: Ui.length
      }
    });
    let oi, Fi, xi, ai = 0;

    function Ai(ii, ui) {
      return Fi = ii, xi = ii.exports, oi = ui, Oi = null, qi = null, gi = null, ri = null, xi.jh6C(), xi
    }

    function Mi(ii) {
      if (void 0 !== xi) return xi;
      void 0 !== ii && (Object.getPrototypeOf(ii) === Object.prototype ? ({
        module: ii
      } = ii) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const ui = Qi();
      ii instanceof WebAssembly.Module || (ii = new WebAssembly.Module(ii));
      return Ai(new WebAssembly.Instance(ii, ui), ii)
    }
    async function bi(ii) {
      if (void 0 !== xi) return xi;
      void 0 !== ii && (Object.getPrototypeOf(ii) === Object.prototype ? ({
        module_or_path: ii
      } = ii) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const ui = Qi();
      ("string" === typeof ii || "function" === typeof Request && ii instanceof Request || "function" === typeof URL && ii instanceof URL) && (ii = fetch(ii));
      const {
        instance: Ui,
        module: ei
      } = await async function(ii, ui) {
        if ("function" === typeof Response && ii instanceof Response) {
          if (!ii.ok) throw new Error(`failed to fetch Wasm: ${ii.status} ${ii.statusText} fetching '${ii.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(ii, ui)
          } catch (Ui) {
            if (! function(ii) {
                switch (ii) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(ii.type) || "application/wasm" === ii.headers.get("Content-Type")) throw Ui;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", Ui)
          }
          const ei = await ii.arrayBuffer();
          return await WebAssembly.instantiate(ei, ui)
        } {
          const Ui = await WebAssembly.instantiate(ii, ui);
          return Ui instanceof WebAssembly.Instance ? {
            instance: Ui,
            module: ii
          } : Ui
        }
      }(await ii, ui);
      return Ai(Ui, ei)
    }
    var Ji = Ui(3395),
      wi = Ui(10615);
    class Bi extends Error {
      stage;
      constructor(ii, ui) {
        super((0, Ji.A)(ii, ui), {
          cause: ui
        }), this.name = "BloxdShaderPackWasmLoadError", this.stage = ii
      }
    }
    let Li = null,
      Ci = null;

    function iu() {
      return Li ? Promise.resolve(Li) : (Ci || (Ci = async function() {
        let ii;
        try {
          ii = await (0, Ji.E)(new Ui.U(Ui(10624)), (0, wi.d)("bloxd_wasm_shader_pack", "optional"))
        } catch (ui) {
          throw new Bi((0, Ji.M)(ui), ui)
        }
        try {
          await bi({
            module_or_path: ii
          })
        } catch (ui) {
          throw new Bi("instantiate", ui)
        }
        return Li = ei, Li
      }(), Ci.then(void 0, (() => {
        Ci = null
      }))), Ci)
    }
    var uu = Ui(10636);

    function Uu(ii) {
      let [ui, Ui, ei, Ri] = ii;
      const Wi = {
        file: ui,
        line: Ui,
        message: ei
      };
      return Ri && (Wi.variants = Ri.map(uu.h)), Wi
    }

    function eu(ii) {
      return JSON.parse(ii).map(Uu)
    }

    function Ru(ii, ui) {
      if (!Number.isInteger(ii) || ii < 0 || ii > 4294967295) throw new Error(`${ui} ${ii} is not a whole number from 0 to 4294967295`);
      return ii
    }

    function Wu(ii) {
      return [ii.named.map((ii => ii.name)), Uint32Array.from(ii.named, (ii => Ru(ii.id, "Texture ID")))]
    }
    const mu = new WeakMap;
    const lu = new WeakMap,
      Gu = new WeakSet;

    function Iu(ii, ui) {
      if (Gu.has(ii)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
      try {
        return ui()
      } catch (Ui) {
        throw Ui instanceof WebAssembly.RuntimeError && Gu.add(ii), Ui
      }
    }

    function vu(ii) {
      let ui = lu.get(ii);
      if (!ui) {
        let Ui, ei;
        ui = {
          JF: (ui, Ui) => Iu(ii, (() => function(ii, ui, Ui) {
            const ei = ii.JF(ui.map((ii => ii.path)), ui.map((ii => ii.source)), ...Wu(Ui), Ui.aliases.map((ii => ii.name)), Ui.aliases.map((ii => ii.texture)), Ui.aliases.map((ii => ii.kind)));
            let Ri = !1;
            try {
              const ii = ei.validationModuleCodes,
                ui = Array.from(ei.validationModuleKeys, ((ui, Ui) => ({
                  key: (0, uu.h)(ui),
                  code: ii[Ui]
                }))),
                Ui = {
                  errors: eu(ei.fui),
                  offInStrict: eu(ei.Nui),
                  warnings: eu(ei.yui),
                  variants: (0, uu.e)(ei),
                  validationModules: ui,
                  features: ei.features
                };
              return ui.forEach(((ii, ui) => {
                mu.set(ii, {
                  pack: ei,
                  index: ui
                })
              })), Ri = ui.length > 0, Ui
            } finally {
              Ri || ei.free()
            }
          }(ii, ui, Ui))),
          mapValidationMessage: (ui, Ui) => {
            const ei = mu.get(ui);
            if (!ei) throw new Error("mapValidationMessage takes a validation module this compiler made");
            return Uu(JSON.parse(Iu(ii, (() => ei.pack.mapValidationMessage(ei.index, Ui.lineNum, Ui.linePos, Ui.message, Ui.type)))))
          },
          Rx: ui => Iu(ii, (() => function(ii, ui) {
            const Ui = new Int32Array(ui.length),
              ei = [];
            return ui.forEach(((ii, ui) => {
              Ui[ui] = ii.variants ? ii.variants.length : -1;
              for (const Ui of ii.variants ?? []) ei.push((0, uu.f)(Ui))
            })), eu(ii.Rx(ui.map((ii => ii.file)), Uint32Array.from(ui, (ii => Ru(ii.line, "Diagnostic line"))), ui.map((ii => ii.message)), Ui, Uint8Array.from(ei)))
          }(ii, ui))),
          Py: ui => Iu(ii, (() => ii.Py(...Wu(ui)))),
          get SHADER_PACK_HEADER_VERSION() {
            return Ui ??= Iu(ii, (() => ii.Hui())), Ui
          },
          get DEFAULT_SHADER_PACK_FILES() {
            return ei ??= Iu(ii, (() => {
              const ui = ii.jui();
              return ii.kui().map(((ii, Ui) => ({
                path: ii,
                source: ui[Ui]
              })))
            })), ei
          },
          Eui: ui => Iu(ii, (() => ii.Eui(ui))),
          resolveHeader: ui => Iu(ii, (() => ii.Vui((0, uu.f)(ui)))),
          nui: () => Iu(ii, (() => ii.nui()))
        }, lu.set(ii, ui)
      }
      return ui
    }
    var Su = Ui(6547),
      Pu = Ui(1004),
      Du = Ui(10630);
    const Zu = "bloxdShaderPackWasmFailureReported";
    let Xu = null;

    function Qu() {
      return Xu ??= async function() {
        if ("undefined" === typeof WebAssembly) return zu("unsupported", "This browser has no WebAssembly"), null;
        const ii = (0, Du.b)().then((() => !0), (ii => (console.error("Could not load the shader pack textures, so shader packs can't run", ii), !1)));
        try {
          await (0, Pu.i)();
          const ui = await async function() {
            let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : iu;
            return vu(await ii())
          }();
          return await ii ? ui : null
        } catch (ui) {
          const ii = ui instanceof Error ? ui.message : String(ui);
          return zu(Su.d[ui instanceof Bi ? ui.stage : "instantiate"], ii), null
        }
      }(), Xu
    }

    function zu(ii, ui) {
      (0, Su.i)(Zu, `Shader pack wasm ${ii}, so shader packs can't run: ${ui}`, ui, `shader_pack_${ii}`)
    }
  },
  10624: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/bloxd_wasm_shader_pack_bg.92262274a643f43ef0ab.wasm"
  },
  10615: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => mi
    });
    var ei = Ui(3395);
    const Ri = {
      bloxd_wasm: () => "7273cec2333aa5aa6a83d9b3e8a837fd0198183210cd84b1fc4fccc4ac29b3b9",
      bloxd_wasm_client: () => "64c6e5da8987777f7fc71323a390b1fef12004cbc1eeaded25bb2c1325cb0a5a",
      bloxd_wasm_workers: () => "1a3bab9ae7bb68c71e3c0754935268a6b245ebd328fea2af324f30e8f74fc0b2",
      bloxd_wasm_models: () => "930e058839bef5b3119dca1d77fce7d3d396f8d107e18cc6c55184d468b11a9e",
      bloxd_wasm_webgpu: () => "0d599a89ab41b5baada28e683a6c05b4bec0702d22b24b47a579af57d66b6639",
      bloxd_wasm_webgl: () => "66902d6ffb10d3b11604eb175f45f8ad2bc23b3e119dfeab05a79e6e332252d6",
      bloxd_wasm_webgl1: () => "397fd6225c6c62442e3f510e4fcd7936146b3ae83262e43283c4e7a6b0c3cdd3",
      bloxd_wasm_replay: () => "e603c0d6cb51791e5f75d506c5f79d16a2b2513b1f7a77d41e50f4c653b50da1",
      bloxd_wasm_recorder: () => "bf615129b4c10c8f0b091bdfea7461fac8390cafcf96c45ed5f6a149849d7020",
      bloxd_wasm_anim: () => "3177526810935da3a50e9464e9f1f723ac4d5be4530adabc25af1090bf6ac5d1",
      bloxd_wasm_textures: () => "86b24501934a25475b54d0f3eddb5db82679b1a4a08304aac8c9ed453d4d9be4",
      bloxd_wasm_shader_pack: () => "c866b4a7080533042d4fb394e4aac1c3ebbf41d90bba7ce15b0a45599858ffd3"
    };
    var Wi = Ui(7858);

    function mi(ii, ui) {
      const Ui = Object.prototype.hasOwnProperty.call(Ri, ii) ? Ri[ii]() : void 0;
      if (void 0 !== Ui) return {
        sha256: Ui,
        onMismatch: () => {
          (0, Wi.l)(ii, ui)
        },
        onReloaded: () => {
          (0, Wi.l)(ii, "reload")
        }
      };
      throw new ei.g(`${ii} has no release digest, so this build refuses it`)
    }
  },
  10636: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => ki,
      e: () => ji,
      f: () => qi,
      h: () => Ti
    });
    var ei = Ui(6185);
    const Ri = 8,
      Wi = 3,
      mi = 1,
      li = 2,
      Gi = 4,
      Ii = 8,
      vi = 16,
      Si = 32,
      Pi = 64,
      Di = 128,
      Zi = 256,
      Xi = 512,
      Qi = 1024,
      zi = 2048,
      Yi = 16384,
      di = 32768,
      si = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", ei.o, ei.k];

    function Oi(ii) {
      if (!ii) return 0;
      const ui = si.indexOf(ii);
      if (ui <= 0) throw new Error(`"${ii}" is not a shader pack hook function`);
      return ui
    }

    function ti(ii) {
      if (0 === ii) return null;
      const ui = si[ii];
      if (void 0 === ui) throw new Error(`${ii} is not a shader pack hook function id`);
      return ui
    }

    function Ti(ii) {
      const ui = ei.e.length;
      return {
        strict: ii >= ui,
        program: ei.e[ii % ui]
      }
    }

    function qi(ii) {
      return Number(ii.strict) * ei.e.length + ei.e.indexOf(ii.program)
    }

    function gi(ii) {
      return "" === ii ? [] : ii.split(" ")
    }

    function ri(ii) {
      if (null === ii) return 0;
      if (ii === ei.o) return Zi;
      if (ii === ei.k) return Xi;
      throw new Error(`"${ii}" is not what bloxdSky calls`)
    }

    function ki(ii) {
      const ui = {
        variantFlags: new Uint16Array(Ri),
        hooks: new Uint8Array(Ri * Wi),
        moduleCodes: Array(Ri).fill(""),
        reads: Array(2 * Ri).fill("")
      };
      for (const Ui of ii) {
        const ii = qi(Ui.key),
          ei = (ii, ui) => null === Ui.hooks.surface || Ui.reads.fragment.includes(ii) ? 0 : ui;
        ui.variantFlags[ii] = (Ui.sceneDepth ? mi : 0) | (Ui.movesVertices ? li : 0) | (Ui.sunShadow ? Gi : 0) | (Ui.airShadow ? Ii : 0) | (Ui.discards ? vi : 0) | ei("localPosition", Si) | ei("enchantSpeed", Pi) | ei("enchantTier", Di) | ri(Ui.sky) | (Ui.noise ? Qi : 0) | (Ui.stars ? zi : 0) | (Ui.texel ? Yi : 0) | (Ui.skyCells ? di : 0), ui.hooks[ii * Wi] = Oi(Ui.hooks.vertex), ui.hooks[ii * Wi + 1] = Oi(Ui.hooks.surface), ui.hooks[ii * Wi + 2] = Oi(Ui.hooks.light), ui.moduleCodes[ii] = Ui.moduleCode, ui.reads[2 * ii] = Ui.reads.vertex.join(" "), ui.reads[2 * ii + 1] = Ui.reads.fragment.join(" ")
      }
      if (ii.some((ii => void 0 !== ii.retryModuleCode))) {
        const Ui = Array(Ri).fill("");
        for (const ui of ii) Ui[qi(ui.key)] = ui.retryModuleCode ?? "";
        ui.moduleCodes.push(...Ui)
      }
      return ui
    }

    function ji(ii) {
      const {
        hooks: ui,
        moduleCodes: Ui,
        reads: Si
      } = ii;
      return Array.from(ii.variantFlags, ((ii, Pi) => {
        const Di = Pi * Wi,
          si = Ui[Ri + Pi];
        return {
          key: Ti(Pi),
          hooks: {
            vertex: ti(ui[Di]),
            surface: ti(ui[Di + 1]),
            light: ti(ui[Di + 2])
          },
          moduleCode: Ui[Pi],
          sceneDepth: 0 !== (ii & mi),
          sunShadow: 0 !== (ii & Gi),
          airShadow: 0 !== (ii & Ii),
          movesVertices: 0 !== (ii & li),
          discards: 0 !== (ii & vi),
          sky: 0 !== (ii & Zi) ? ei.o : 0 !== (ii & Xi) ? ei.k : null,
          noise: 0 !== (ii & Qi),
          stars: 0 !== (ii & zi),
          texel: 0 !== (ii & Yi),
          skyCells: 0 !== (ii & di),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(Ui[Pi]),
          reads: {
            vertex: gi(Si[2 * Pi]),
            fragment: gi(Si[2 * Pi + 1])
          },
          ...si ? {
            retryModuleCode: si
          } : {}
        }
      }))
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);