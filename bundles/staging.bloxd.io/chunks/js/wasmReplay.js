export const id = 92;
export const ids = [92];
export const modules = {
  65298: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/bloxd_wasm_replay_bg.bff2dee5c106018ccc89.wasm"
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
  65293: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      BloxdReplayWasmError: () => ci,
      loadReplayModule: () => bi,
      markReplayTrapped: () => Bi,
      replayMemoryBytes: () => wi,
      unloadReplayModule: () => Ji
    });
    var ei = {};
    Ui.r(ei), Ui.d(ei, {
      Iui: () => Ri,
      ZD: () => Ni,
      Nu: () => Wi,
      default: () => fi,
      initSync: () => Ei,
      We: () => mi,
      f_: () => li,
      Sui: () => Gi
    });
    class Ri {
      __destroy_into_raw() {
        this.__wbg_generation !== vi && Pi("Iui");
        const ii = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Di.unregister(this), ii
      }
      free() {
        if (this.__wbg_generation !== vi) return void(this.__wbg_ptr = 0);
        const ii = this.__destroy_into_raw();
        ni.xmCP(ii, 0)
      }
      Zui(ii, ui, Ui, ei, Ri, Wi) {
        this.__wbg_generation !== vi && Pi("Iui"), ni.fO6g(this.__wbg_ptr, ii, ui, Ui, ei, Ri, Wi)
      }
      close() {
        this.__wbg_generation !== vi && Pi("Iui"), ni.lAh7(this.__wbg_ptr)
      }
      crop(ii, ui) {
        this.__wbg_generation !== vi && Pi("Iui"), ni.CKs8(this.__wbg_ptr, ii, ui)
      }
      zui(ii, ui) {
        this.__wbg_generation !== vi && Pi("Iui"), ni.qeW9(this.__wbg_ptr, ii, ui)
      }
      dui() {
        this.__wbg_generation !== vi && Pi("Iui");
        return ni.C6ms(this.__wbg_ptr) >>> 0
      }
      Yui() {
        this.__wbg_generation !== vi && Pi("Iui");
        return ni.rdk5(this.__wbg_ptr) >>> 0
      }
      Oui() {
        this.__wbg_generation !== vi && Pi("Iui");
        return ni.Ga6G(this.__wbg_ptr) >>> 0
      }
      tui() {
        this.__wbg_generation !== vi && Pi("Iui");
        return ni.SY0z(this.__wbg_ptr) >>> 0
      }
      Qui(ii, ui) {
        this.__wbg_generation !== vi && Pi("Iui"), ni.Tyhm(this.__wbg_ptr, ii, ui)
      }
      constructor() {
        const ii = ni.HXmv();
        return this.__wbg_ptr = ii, this.__wbg_generation = vi, Di.register(this, this.__wbg_ptr, this), this
      }
      open() {
        this.__wbg_generation !== vi && Pi("Iui"), ni.ocj1(this.__wbg_ptr)
      }
      mui() {
        this.__wbg_generation !== vi && Pi("Iui");
        return ni.HGAw(this.__wbg_ptr) >>> 0
      }
      pause() {
        this.__wbg_generation !== vi && Pi("Iui"), ni.sob9(this.__wbg_ptr)
      }
      play() {
        this.__wbg_generation !== vi && Pi("Iui"), ni.rtGV(this.__wbg_ptr)
      }
      save() {
        this.__wbg_generation !== vi && Pi("Iui");
        return ni.DHIC(this.__wbg_ptr) >>> 0
      }
      Tui() {
        this.__wbg_generation !== vi && Pi("Iui"), ni.Ku3q(this.__wbg_ptr)
      }
      seek(ii, ui) {
        this.__wbg_generation !== vi && Pi("Iui"), ni.X2nd(this.__wbg_ptr, ii, ui)
      }
      rui(ii) {
        this.__wbg_generation !== vi && Pi("Iui"), ni.g4YP(this.__wbg_ptr, ii)
      }
      Pui(ii) {
        this.__wbg_generation !== vi && Pi("Iui");
        const ui = Oi(ii, ni.YScn, ni.jnRl),
          Ui = Vi;
        ni.Bt01(this.__wbg_ptr, ui, Ui)
      }
      Xui(ii, ui) {
        this.__wbg_generation !== vi && Pi("Iui");
        const Ui = function(ii, ui) {
            const Ui = ui(8 * ii.length, 8) >>> 0;
            return function() {
              null !== Xi && 0 !== Xi.byteLength || (Xi = new Float64Array(ni.memory.buffer));
              return Xi
            }().set(ii, Ui / 8), Vi = ii.length, Ui
          }(ui, ni.YScn),
          ei = Vi;
        ni.UV9T(this.__wbg_ptr, ii, Ui, ei)
      }
      Dui(ii, ui) {
        this.__wbg_generation !== vi && Pi("Iui"), ni.ki8q(this.__wbg_ptr, ii, ui)
      }
      hui(ii) {
        this.__wbg_generation !== vi && Pi("Iui"), ni.oXyw(this.__wbg_ptr, ii)
      }
      stage(ii) {
        this.__wbg_generation !== vi && Pi("Iui");
        return ni.pGKG(this.__wbg_ptr, ii) >>> 0
      }
      step(ii, ui) {
        this.__wbg_generation !== vi && Pi("Iui");
        return ni.S0Dp(this.__wbg_ptr, ii, ui) >>> 0
      }
    }

    function Wi(ii, ui) {
      const Ui = Oi(ii, ni.YScn, ni.jnRl),
        ei = Vi,
        Ri = ni.Z3kX(Ui, ei, ui);
      if (Ri[1]) throw ti(Ri[0])
    }

    function mi() {
      ni.AzIp()
    }

    function li() {
      return ni.odmI() >>> 0
    }

    function Gi() {
      return ti(ni.w2gl())
    }

    function Ii() {
      return {
        __proto__: null,
        McOO: {
          __proto__: null,
          EChL: function(ii, ui) {
            return Zi(Error(Qi(ii, ui)))
          },
          zQtJ: function() {
            return Zi(ni.memory)
          },
          zABs: function(ii, ui) {
            throw new Error(Qi(ii, ui))
          },
          mLhk: function(ii, ui) {
            console.error(Qi(ii, ui))
          },
          nukU: function() {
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
        ui === vi && void 0 !== ni && ii(Ui)
      }))
    }

    function Pi(ii) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_replay's ${ii} was used after its instance was recycled (__wbg_reset)`)
    }
    let Di = Si((ii => ni.xmCP(ii, 1)));

    function Zi(ii) {
      si === di.length && di.push(di.length + 1);
      const ui = si;
      return si = di[ui], di[ui] = ii, ui
    }
    let Xi = null;

    function Qi(ii, ui) {
      return function(ii, ui) {
        gi += ui, gi >= qi && (Ti = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Ti.decode(), gi = ui);
        return Ti.decode(Yi().subarray(ii, ii + ui))
      }(ii >>> 0, ui)
    }
    let zi = null;

    function Yi() {
      return null !== zi && 0 !== zi.byteLength || (zi = new Uint8Array(ni.memory.buffer)), zi
    }
    let di = new Array(1024).fill(void 0);
    di.push(void 0, null, !0, !1);
    let si = di.length;

    function Oi(ii, ui, Ui) {
      if (void 0 === Ui) {
        const Ui = ri.encode(ii),
          ei = ui(Ui.length, 1) >>> 0;
        return Yi().subarray(ei, ei + Ui.length).set(Ui), Vi = Ui.length, ei
      }
      let ei = ii.length,
        Ri = ui(ei, 1) >>> 0;
      const Wi = Yi();
      let mi = 0;
      for (; mi < ei; mi++) {
        const ui = ii.charCodeAt(mi);
        if (ui > 127) break;
        Wi[Ri + mi] = ui
      }
      if (mi !== ei) {
        0 !== mi && (ii = ii.slice(mi)), Ri = Ui(Ri, ei, ei = mi + 3 * ii.length, 1) >>> 0;
        const ui = Yi().subarray(Ri + mi, Ri + ei);
        mi += ri.encodeInto(ii, ui).written, Ri = Ui(Ri, ei, mi, 1) >>> 0
      }
      return Vi = mi, Ri
    }

    function ti(ii) {
      const ui = function(ii) {
        return di[ii]
      }(ii);
      return function(ii) {
        ii < 1028 || (di[ii] = si, si = ii)
      }(ii), ui
    }
    let Ti = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    Ti.decode();
    const qi = 2146435072;
    let gi = 0;
    const ri = new TextEncoder;
    "encodeInto" in ri || (ri.encodeInto = function(ii, ui) {
      const Ui = ri.encode(ii);
      return ui.set(Ui), {
        read: ii.length,
        written: Ui.length
      }
    });
    let ki, ji, ni, Vi = 0;

    function Hi(ii, ui) {
      return ji = ii, ni = ii.exports, ki = ui, Xi = null, zi = null, ni.nXHX(), ni
    }

    function Ei(ii) {
      if (void 0 !== ni) return ni;
      void 0 !== ii && (Object.getPrototypeOf(ii) === Object.prototype ? ({
        module: ii
      } = ii) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const ui = Ii();
      ii instanceof WebAssembly.Module || (ii = new WebAssembly.Module(ii));
      return Hi(new WebAssembly.Instance(ii, ui), ii)
    }
    async function fi(ii) {
      if (void 0 !== ni) return ni;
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
      return Hi(Ui, ei)
    }

    function Ni() {
      ni = void 0, ji = void 0, Xi = null, zi = null, di = new Array(1024).fill(void 0), di.push(void 0, null, !0, !1), si = di.length, vi++, Di = Si((ii => ni.xmCP(ii, 1)))
    }
    var yi = Ui(3395),
      Ki = Ui(10615);
    class ci extends Error {
      stage;
      constructor(ii, ui) {
        super((0, yi.A)(ii, ui), {
          cause: ui
        }), this.name = "BloxdReplayWasmError", this.stage = ii
      }
    }
    let oi = null,
      Fi = null,
      xi = Promise.resolve(),
      ai = 0,
      Ai = null,
      Mi = null;

    function bi() {
      if (Mi) return Promise.reject(Mi);
      if (Fi) return Fi;
      const ii = ai,
        ui = xi,
        Ri = (async () => {
          let Ri;
          await ui, oi ??= (0, yi.E)(new Ui.U(Ui(65298)), (0, Ki.d)("bloxd_wasm_replay", "optional"));
          try {
            Ri = await oi
          } catch (Wi) {
            throw oi = null, new ci((0, yi.M)(Wi), Wi)
          }
          if (ii !== ai) throw new ci("instantiate", new Error("unloaded while loading"));
          try {
            await fi({
              module_or_path: Ri
            })
          } catch (Wi) {
            throw Ni(), new ci("instantiate", Wi)
          }
          if (ii !== ai) throw Ni(), new ci("instantiate", new Error("unloaded while loading"));
          return Ai = Gi(), ei
        })();
      return Fi = Ri, xi = Ri.catch((() => {})), Ri.catch((() => {
        Fi === Ri && (Fi = null)
      })), Ri
    }

    function Ji() {
      Mi || Li()
    }

    function wi() {
      return Ai?.buffer.byteLength ?? 0
    }

    function Bi(ii) {
      return Mi || (Mi = new ci("call", ii), Li()), Mi
    }

    function Li() {
      ai++, Ni(), Fi = null, Ai = null
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);