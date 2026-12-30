export const id = 92;
export const ids = [92];
export const modules = {
  66082: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/bloxd_wasm_recorder_bg.de6610980d05cc2c2ceb.wasm"
  },
  66077: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      BloxdRecorderWasmError: () => Tm,
      RECORDER_MODULE_ID: () => um,
      loadRecorderModule: () => rm,
      markRecorderTrapped: () => ym,
      prefetchRecorderModule: () => gm,
      recorderMemoryBytes: () => Vm,
      unloadRecorderModule: () => Em
    });
    var dm = {};
    Um.r(dm), Um.d(dm, {
      qHm: () => xm,
      Vb: () => om,
      MH: () => Am,
      default: () => nm,
      initSync: () => Cm,
      md: () => Dm,
      f_: () => Bm,
      KHm: () => Pm
    });
    class xm {
      __destroy_into_raw() {
        this.__wbg_generation !== Fm && bm("qHm");
        const mm = this.__wbg_ptr;
        return this.__wbg_ptr = 0, am.unregister(this), mm
      }
      free() {
        if (this.__wbg_generation !== Fm) return void(this.__wbg_ptr = 0);
        const mm = this.__destroy_into_raw();
        tm.O30q(mm, 0)
      }
      busy() {
        this.__wbg_generation !== Fm && bm("qHm");
        return 0 !== tm.c07F(this.__wbg_ptr)
      }
      command(mm, Hm) {
        this.__wbg_generation !== Fm && bm("qHm");
        return 0 !== tm.mDQX(this.__wbg_ptr, mm, Hm)
      }
      QHm(mm) {
        this.__wbg_generation !== Fm && bm("qHm");
        return tm.tqJY(this.__wbg_ptr, mm) >>> 0
      }
      MHm() {
        this.__wbg_generation !== Fm && bm("qHm"), tm.ebqP(this.__wbg_ptr)
      }
      pHm() {
        this.__wbg_generation !== Fm && bm("qHm");
        return tm.vlAG(this.__wbg_ptr) >>> 0
      }
      sHm() {
        this.__wbg_generation !== Fm && bm("qHm");
        return tm.K0du(this.__wbg_ptr)
      }
      vHm() {
        this.__wbg_generation !== Fm && bm("qHm");
        return tm.VJEn(this.__wbg_ptr) >>> 0
      }
      XHm() {
        this.__wbg_generation !== Fm && bm("qHm");
        return tm.EXEH(this.__wbg_ptr) >>> 0
      }
      feed(mm) {
        this.__wbg_generation !== Fm && bm("qHm");
        return tm.PI3d(this.__wbg_ptr, mm) >>> 0
      }
      constructor() {
        const mm = tm.uGAV();
        return this.__wbg_ptr = mm, this.__wbg_generation = Fm, am.register(this, this.__wbg_ptr, this), this
      }
      cHm() {
        this.__wbg_generation !== Fm && bm("qHm");
        return tm.h5Al(this.__wbg_ptr) >>> 0
      }
      PUm() {
        this.__wbg_generation !== Fm && bm("qHm");
        return tm.hRX9(this.__wbg_ptr) >>> 0
      }
      NHm(mm, Hm, Um) {
        this.__wbg_generation !== Fm && bm("qHm");
        return 0 !== tm.UYQH(this.__wbg_ptr, mm, Hm, Um)
      }
      stage(mm) {
        this.__wbg_generation !== Fm && bm("qHm");
        return tm.f68G(this.__wbg_ptr, mm) >>> 0
      }
      step() {
        this.__wbg_generation !== Fm && bm("qHm");
        return tm.KuCp(this.__wbg_ptr) >>> 0
      }
    }

    function Am(mm, Hm) {
      const Um = function(mm, Hm, Um) {
          if (void 0 === Um) {
            const Um = qm.encode(mm),
              dm = Hm(Um.length, 1) >>> 0;
            return Im().subarray(dm, dm + Um.length).set(Um), jm = Um.length, dm
          }
          let dm = mm.length,
            xm = Hm(dm, 1) >>> 0;
          const Am = Im();
          let Dm = 0;
          for (; Dm < dm; Dm++) {
            const Hm = mm.charCodeAt(Dm);
            if (Hm > 127) break;
            Am[xm + Dm] = Hm
          }
          if (Dm !== dm) {
            0 !== Dm && (mm = mm.slice(Dm)), xm = Um(xm, dm, dm = Dm + 3 * mm.length, 1) >>> 0;
            const Hm = Im().subarray(xm + Dm, xm + dm);
            Dm += qm.encodeInto(mm, Hm).written, xm = Um(xm, dm, Dm, 1) >>> 0
          }
          return jm = Dm, xm
        }(mm, tm.dsgL, tm.NJkW),
        dm = jm,
        xm = tm.lD2o(Um, dm, Hm);
      if (xm[1]) throw pm(xm[0])
    }

    function Dm() {
      tm.kqbw()
    }

    function Bm() {
      return tm.cQrR() >>> 0
    }

    function Pm() {
      return pm(tm.w9cg())
    }

    function Lm() {
      return {
        __proto__: null,
        CU48: {
          __proto__: null,
          jMG1: function(mm, Hm) {
            return km(Error(Rm(mm, Hm)))
          },
          OmM2: function() {
            return km(tm.memory)
          },
          MeLj: function(mm, Hm) {
            throw new Error(Rm(mm, Hm))
          },
          xyhZ: function(mm, Hm) {
            console.error(Rm(mm, Hm))
          },
          RpKS: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (xm.prototype[Symbol.dispose] = xm.prototype.free);
    let Fm = 0;

    function hm(mm) {
      if ("undefined" === typeof FinalizationRegistry) return {
        register: () => {},
        unregister: () => {}
      };
      const Hm = Fm;
      return new FinalizationRegistry((Um => {
        Hm === Fm && void 0 !== tm && mm(Um)
      }))
    }

    function bm(mm) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_recorder's ${mm} was used after its instance was recycled (__wbg_reset)`)
    }
    let am = hm((mm => tm.O30q(mm, 1)));

    function km(mm) {
      sm === Nm.length && Nm.push(Nm.length + 1);
      const Hm = sm;
      return sm = Nm[Hm], Nm[Hm] = mm, Hm
    }

    function Rm(mm, Hm) {
      return function(mm, Hm) {
        Qm += Hm, Qm >= Km && (Mm = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Mm.decode(), Qm = Hm);
        return Mm.decode(Im().subarray(mm, mm + Hm))
      }(mm >>> 0, Hm)
    }
    let lm = null;

    function Im() {
      return null !== lm && 0 !== lm.byteLength || (lm = new Uint8Array(tm.memory.buffer)), lm
    }
    let Nm = new Array(1024).fill(void 0);
    Nm.push(void 0, null, !0, !1);
    let sm = Nm.length;

    function pm(mm) {
      const Hm = function(mm) {
        return Nm[mm]
      }(mm);
      return function(mm) {
        mm < 1028 || (Nm[mm] = sm, sm = mm)
      }(mm), Hm
    }
    let Mm = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    Mm.decode();
    const Km = 2146435072;
    let Qm = 0;
    const qm = new TextEncoder;
    "encodeInto" in qm || (qm.encodeInto = function(mm, Hm) {
      const Um = qm.encode(mm);
      return Hm.set(Um), {
        read: mm.length,
        written: Um.length
      }
    });
    let cm, Xm, tm, jm = 0;

    function Zm(mm, Hm) {
      return Xm = mm, tm = mm.exports, cm = Hm, lm = null, tm.Rqnw(), tm
    }

    function Cm(mm) {
      if (void 0 !== tm) return tm;
      void 0 !== mm && (Object.getPrototypeOf(mm) === Object.prototype ? ({
        module: mm
      } = mm) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Hm = Lm();
      mm instanceof WebAssembly.Module || (mm = new WebAssembly.Module(mm));
      return Zm(new WebAssembly.Instance(mm, Hm), mm)
    }
    async function nm(mm) {
      if (void 0 !== tm) return tm;
      void 0 !== mm && (Object.getPrototypeOf(mm) === Object.prototype ? ({
        module_or_path: mm
      } = mm) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const Hm = Lm();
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
      return Zm(Um, dm)
    }

    function om() {
      tm = void 0, Xm = void 0, lm = null, Nm = new Array(1024).fill(void 0), Nm.push(void 0, null, !0, !1), sm = Nm.length, Fm++, am = hm((mm => tm.O30q(mm, 1)))
    }
    var zm = Um(4164),
      Jm = Um(11066);
    const um = 2;
    class Tm extends Error {
      stage;
      constructor(mm, Hm) {
        super((0, zm.C)(mm, Hm), {
          cause: Hm
        }), this.name = "BloxdRecorderWasmError", this.stage = mm
      }
    }
    let em = null;
    const Sm = function(mm) {
      let Hm = null,
        Um = null,
        dm = null,
        xm = null;
      const Am = async () => {
        let Um = null;
        try {
          return Um = Hm ??= (0, zm.F)(mm.url(), (0, Jm.b)(mm.name, "optional")), await Um
        } catch (dm) {
          throw Hm === Um && (Hm = null), mm.error((0, zm.M)(dm), dm)
        }
      };
      return {
        load: () => {
          if (xm) return Promise.reject(xm);
          if (Um) return Um;
          const Hm = (async () => {
            const Hm = await Am();
            try {
              await mm.init(Hm)
            } catch (Um) {
              throw mm.error("instantiate", Um)
            }
            return mm.bindings
          })();
          Um = Hm, dm = Hm;
          const Dm = () => {
            dm === Hm && (dm = null)
          };
          return Hm.then(Dm, (() => {
            Dm(), Um === Hm && (Um = null)
          })), Hm
        },
        prefetch: async () => {
          xm || Um || await Am()
        },
        markTrapped: Hm => (xm ??= mm.error("call", Hm), xm),
        unload: () => {
          xm || !mm.reset || dm || (mm.reset(), Um = null)
        }
      }
    }({
      name: "bloxd_wasm_recorder",
      url: () => new Um.U(Um(66082)),
      init: async mm => {
        await nm({
          module_or_path: mm
        }), em = Pm()
      },
      bindings: dm,
      error: (mm, Hm) => new Tm(mm, Hm),
      reset: () => {
        om(), em = null
      }
    });

    function rm() {
      return Sm.load()
    }

    function gm() {
      return Sm.prefetch()
    }

    function ym(mm) {
      return Sm.markTrapped(mm)
    }

    function Em() {
      Sm.unload()
    }

    function Vm() {
      return em?.buffer.byteLength ?? 0
    }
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
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);