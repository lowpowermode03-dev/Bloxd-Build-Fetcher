export const id = 91;
export const ids = [91];
export const modules = {
  65285: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/bloxd_wasm_recorder_bg.6a91b3bc732409101490.wasm"
  },
  65278: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      BloxdRecorderWasmError: () => Ki,
      RECORDER_MODULE_ID: () => yi,
      loadRecorderModule: () => Fi,
      markRecorderTrapped: () => ai,
      prefetchRecorderModule: () => xi,
      recorderMemoryBytes: () => Mi,
      unloadRecorderModule: () => Ai
    });
    var ei = {};
    Ui.r(ei), Ui.d(ei, {
      Wui: () => Ri,
      ZD: () => Ei,
      Nu: () => Wi,
      default: () => Hi,
      initSync: () => Vi,
      We: () => mi,
      f_: () => li,
      eui: () => Gi
    });
    class Ri {
      __destroy_into_raw() {
        this.__wbg_generation !== vi && Pi("Wui");
        const ii = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Di.unregister(this), ii
      }
      free() {
        if (this.__wbg_generation !== vi) return void(this.__wbg_ptr = 0);
        const ii = this.__destroy_into_raw();
        ki.DwKL(ii, 0)
      }
      busy() {
        this.__wbg_generation !== vi && Pi("Wui");
        return 0 !== ki.v1gv(this.__wbg_ptr)
      }
      command(ii, ui) {
        this.__wbg_generation !== vi && Pi("Wui");
        return 0 !== ki.Mmdv(this.__wbg_ptr, ii, ui)
      }
      Rui(ii) {
        this.__wbg_generation !== vi && Pi("Wui");
        return ki.j3pg(this.__wbg_ptr, ii) >>> 0
      }
      Uui() {
        this.__wbg_generation !== vi && Pi("Wui"), ki.kXqz(this.__wbg_ptr)
      }
      uui() {
        this.__wbg_generation !== vi && Pi("Wui");
        return ki.vEyx(this.__wbg_ptr) >>> 0
      }
      iui() {
        this.__wbg_generation !== vi && Pi("Wui");
        return ki.uCQi(this.__wbg_ptr)
      }
      lui() {
        this.__wbg_generation !== vi && Pi("Wui");
        return ki.rfIo(this.__wbg_ptr) >>> 0
      }
      Gui() {
        this.__wbg_generation !== vi && Pi("Wui");
        return ki.nTU6(this.__wbg_ptr) >>> 0
      }
      feed(ii) {
        this.__wbg_generation !== vi && Pi("Wui");
        return ki.OLp5(this.__wbg_ptr, ii) >>> 0
      }
      constructor() {
        const ii = ki.Umwu();
        return this.__wbg_ptr = ii, this.__wbg_generation = vi, Di.register(this, this.__wbg_ptr, this), this
      }
      mui() {
        this.__wbg_generation !== vi && Pi("Wui");
        return ki.QdKL(this.__wbg_ptr) >>> 0
      }
      wui() {
        this.__wbg_generation !== vi && Pi("Wui");
        return ki.vsLR(this.__wbg_ptr) >>> 0
      }
      Cii(ii, ui, Ui) {
        this.__wbg_generation !== vi && Pi("Wui");
        return 0 !== ki.omDx(this.__wbg_ptr, ii, ui, Ui)
      }
      stage(ii) {
        this.__wbg_generation !== vi && Pi("Wui");
        return ki.eTQp(this.__wbg_ptr, ii) >>> 0
      }
      step() {
        this.__wbg_generation !== vi && Pi("Wui");
        return ki.CqVP(this.__wbg_ptr) >>> 0
      }
    }

    function Wi(ii, ui) {
      const Ui = function(ii, ui, Ui) {
          if (void 0 === Ui) {
            const Ui = qi.encode(ii),
              ei = ui(Ui.length, 1) >>> 0;
            return zi().subarray(ei, ei + Ui.length).set(Ui), ji = Ui.length, ei
          }
          let ei = ii.length,
            Ri = ui(ei, 1) >>> 0;
          const Wi = zi();
          let mi = 0;
          for (; mi < ei; mi++) {
            const ui = ii.charCodeAt(mi);
            if (ui > 127) break;
            Wi[Ri + mi] = ui
          }
          if (mi !== ei) {
            0 !== mi && (ii = ii.slice(mi)), Ri = Ui(Ri, ei, ei = mi + 3 * ii.length, 1) >>> 0;
            const ui = zi().subarray(Ri + mi, Ri + ei);
            mi += qi.encodeInto(ii, ui).written, Ri = Ui(Ri, ei, mi, 1) >>> 0
          }
          return ji = mi, Ri
        }(ii, ki.DoN7, ki.jImH),
        ei = ji,
        Ri = ki.vQn3(Ui, ei, ui);
      if (Ri[1]) throw si(Ri[0])
    }

    function mi() {
      ki.yv5k()
    }

    function li() {
      return ki.rFDu() >>> 0
    }

    function Gi() {
      return si(ki.Gbxc())
    }

    function Ii() {
      return {
        __proto__: null,
        ZkcT: {
          __proto__: null,
          WRV2: function(ii, ui) {
            return Zi(Error(Xi(ii, ui)))
          },
          vLbH: function() {
            return Zi(ki.memory)
          },
          CI0p: function(ii, ui) {
            throw new Error(Xi(ii, ui))
          },
          BlEm: function(ii, ui) {
            console.error(Xi(ii, ui))
          },
          lyca: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (Ri.prototype[Symbol.dispose] = Ri.prototype.free);
    let vi = 0;

    function Si(ii) {
      if ("undefined" === typeof FinalizationRegistry) return {
        register: () => {},
        unregister: () => {}
      };
      const ui = vi;
      return new FinalizationRegistry((Ui => {
        ui === vi && void 0 !== ki && ii(Ui)
      }))
    }

    function Pi(ii) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_recorder's ${ii} was used after its instance was recycled (__wbg_reset)`)
    }
    let Di = Si((ii => ki.DwKL(ii, 1)));

    function Zi(ii) {
      di === Yi.length && Yi.push(Yi.length + 1);
      const ui = di;
      return di = Yi[ui], Yi[ui] = ii, ui
    }

    function Xi(ii, ui) {
      return function(ii, ui) {
        Ti += ui, Ti >= ti && (Oi = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Oi.decode(), Ti = ui);
        return Oi.decode(zi().subarray(ii, ii + ui))
      }(ii >>> 0, ui)
    }
    let Qi = null;

    function zi() {
      return null !== Qi && 0 !== Qi.byteLength || (Qi = new Uint8Array(ki.memory.buffer)), Qi
    }
    let Yi = new Array(1024).fill(void 0);
    Yi.push(void 0, null, !0, !1);
    let di = Yi.length;

    function si(ii) {
      const ui = function(ii) {
        return Yi[ii]
      }(ii);
      return function(ii) {
        ii < 1028 || (Yi[ii] = di, di = ii)
      }(ii), ui
    }
    let Oi = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    Oi.decode();
    const ti = 2146435072;
    let Ti = 0;
    const qi = new TextEncoder;
    "encodeInto" in qi || (qi.encodeInto = function(ii, ui) {
      const Ui = qi.encode(ii);
      return ui.set(Ui), {
        read: ii.length,
        written: Ui.length
      }
    });
    let gi, ri, ki, ji = 0;

    function ni(ii, ui) {
      return ri = ii, ki = ii.exports, gi = ui, Qi = null, ki.OHfF(), ki
    }

    function Vi(ii) {
      if (void 0 !== ki) return ki;
      void 0 !== ii && (Object.getPrototypeOf(ii) === Object.prototype ? ({
        module: ii
      } = ii) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const ui = Ii();
      ii instanceof WebAssembly.Module || (ii = new WebAssembly.Module(ii));
      return ni(new WebAssembly.Instance(ii, ui), ii)
    }
    async function Hi(ii) {
      if (void 0 !== ki) return ki;
      void 0 !== ii && (Object.getPrototypeOf(ii) === Object.prototype ? ({
        module_or_path: ii
      } = ii) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const ui = Ii();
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
      return ni(Ui, ei)
    }

    function Ei() {
      ki = void 0, ri = void 0, Qi = null, Yi = new Array(1024).fill(void 0), Yi.push(void 0, null, !0, !1), di = Yi.length, vi++, Di = Si((ii => ki.DwKL(ii, 1)))
    }
    var fi = Ui(3395),
      Ni = Ui(10615);
    const yi = 2;
    class Ki extends Error {
      stage;
      constructor(ii, ui) {
        super((0, fi.A)(ii, ui), {
          cause: ui
        }), this.name = "BloxdRecorderWasmError", this.stage = ii
      }
    }
    let ci = null;
    const oi = function(ii) {
      let ui = null,
        Ui = null,
        ei = null,
        Ri = null;
      const Wi = async () => {
        let Ui = null;
        try {
          return Ui = ui ??= (0, fi.E)(ii.url(), (0, Ni.d)(ii.name, "optional")), await Ui
        } catch (ei) {
          throw ui === Ui && (ui = null), ii.error((0, fi.M)(ei), ei)
        }
      };
      return {
        load: () => {
          if (Ri) return Promise.reject(Ri);
          if (Ui) return Ui;
          const ui = (async () => {
            const ui = await Wi();
            try {
              await ii.init(ui)
            } catch (Ui) {
              throw ii.error("instantiate", Ui)
            }
            return ii.bindings
          })();
          Ui = ui, ei = ui;
          const mi = () => {
            ei === ui && (ei = null)
          };
          return ui.then(mi, (() => {
            mi(), Ui === ui && (Ui = null)
          })), ui
        },
        prefetch: async () => {
          Ri || Ui || await Wi()
        },
        markTrapped: ui => (Ri ??= ii.error("call", ui), Ri),
        unload: () => {
          Ri || !ii.reset || ei || (ii.reset(), Ui = null)
        }
      }
    }({
      name: "bloxd_wasm_recorder",
      url: () => new Ui.U(Ui(65285)),
      init: async ii => {
        await Hi({
          module_or_path: ii
        }), ci = Gi()
      },
      bindings: ei,
      error: (ii, ui) => new Ki(ii, ui),
      reset: () => {
        Ei(), ci = null
      }
    });

    function Fi() {
      return oi.load()
    }

    function xi() {
      return oi.prefetch()
    }

    function ai(ii) {
      return oi.markTrapped(ii)
    }

    function Ai() {
      oi.unload()
    }

    function Mi() {
      return ci?.buffer.byteLength ?? 0
    }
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
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);