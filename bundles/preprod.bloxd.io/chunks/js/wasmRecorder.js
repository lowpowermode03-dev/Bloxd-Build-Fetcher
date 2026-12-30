export const id = 92;
export const ids = [92];
export const modules = {
  65791: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/bloxd_wasm_recorder_bg.0d8cdd936a59b29d9af0.wasm"
  },
  65786: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      BloxdRecorderWasmError: () => Im,
      RECORDER_MODULE_ID: () => wm,
      loadRecorderModule: () => pm,
      markRecorderTrapped: () => Mm,
      prefetchRecorderModule: () => lm,
      recorderMemoryBytes: () => Wm,
      unloadRecorderModule: () => im
    });
    var am = {};
    Qm.r(am), Qm.d(am, {
      Umm: () => Xm,
      Hy: () => hm,
      sx: () => Om,
      default: () => fm,
      initSync: () => Gm,
      XQ: () => nm,
      K9: () => gm,
      fmm: () => Ym
    });
    class Xm {
      __destroy_into_raw() {
        this.__wbg_generation !== Km && em("Umm");
        const mm = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Fm.unregister(this), mm
      }
      free() {
        if (this.__wbg_generation !== Km) return void(this.__wbg_ptr = 0);
        const mm = this.__destroy_into_raw();
        rm.xmC2(mm, 0)
      }
      busy() {
        this.__wbg_generation !== Km && em("Umm");
        return 0 !== rm.qKXi(this.__wbg_ptr)
      }
      command(mm, xm) {
        this.__wbg_generation !== Km && em("Umm");
        return 0 !== rm.Vlgm(this.__wbg_ptr, mm, xm)
      }
      hmm(mm) {
        this.__wbg_generation !== Km && em("Umm");
        return rm.rgxY(this.__wbg_ptr, mm) >>> 0
      }
      Gmm() {
        this.__wbg_generation !== Km && em("Umm"), rm.XW3O(this.__wbg_ptr)
      }
      dmm() {
        this.__wbg_generation !== Km && em("Umm");
        return rm.LeLI(this.__wbg_ptr) >>> 0
      }
      rmm() {
        this.__wbg_generation !== Km && em("Umm");
        return rm.jmqB(this.__wbg_ptr)
      }
      wmm() {
        this.__wbg_generation !== Km && em("Umm");
        return rm.xJi0(this.__wbg_ptr) >>> 0
      }
      Imm() {
        this.__wbg_generation !== Km && em("Umm");
        return rm.luiI(this.__wbg_ptr) >>> 0
      }
      feed(mm) {
        this.__wbg_generation !== Km && em("Umm");
        return rm.nIMa(this.__wbg_ptr, mm) >>> 0
      }
      constructor() {
        const mm = rm.qD0v();
        return this.__wbg_ptr = mm, this.__wbg_generation = Km, Fm.register(this, this.__wbg_ptr, this), this
      }
      Nmm() {
        this.__wbg_generation !== Km && em("Umm");
        return rm.fKjm(this.__wbg_ptr) >>> 0
      }
      txm() {
        this.__wbg_generation !== Km && em("Umm");
        return rm.qgZQ(this.__wbg_ptr) >>> 0
      }
      Tmm(mm, xm, Qm) {
        this.__wbg_generation !== Km && em("Umm");
        return 0 !== rm.WUt6(this.__wbg_ptr, mm, xm, Qm)
      }
      stage(mm) {
        this.__wbg_generation !== Km && em("Umm");
        return rm.U7ha(this.__wbg_ptr, mm) >>> 0
      }
      step() {
        this.__wbg_generation !== Km && em("Umm");
        return rm.tBhw(this.__wbg_ptr) >>> 0
      }
    }

    function Om(mm, xm) {
      const Qm = function(mm, xm, Qm) {
          if (void 0 === Qm) {
            const Qm = om.encode(mm),
              am = xm(Qm.length, 1) >>> 0;
            return um().subarray(am, am + Qm.length).set(Qm), dm = Qm.length, am
          }
          let am = mm.length,
            Xm = xm(am, 1) >>> 0;
          const Om = um();
          let nm = 0;
          for (; nm < am; nm++) {
            const xm = mm.charCodeAt(nm);
            if (xm > 127) break;
            Om[Xm + nm] = xm
          }
          if (nm !== am) {
            0 !== nm && (mm = mm.slice(nm)), Xm = Qm(Xm, am, am = nm + 3 * mm.length, 1) >>> 0;
            const xm = um().subarray(Xm + nm, Xm + am);
            nm += om.encodeInto(mm, xm).written, Xm = Qm(Xm, am, nm, 1) >>> 0
          }
          return dm = nm, Xm
        }(mm, rm.e9eO, rm.VSdC),
        am = dm,
        Xm = rm.q6Yl(Qm, am, xm);
      if (Xm[1]) throw Jm(Xm[0])
    }

    function nm() {
      rm.qqsY()
    }

    function gm() {
      return rm.Uj7g() >>> 0
    }

    function Ym() {
      return Jm(rm.jYNV())
    }

    function cm() {
      return {
        __proto__: null,
        OxQx: {
          __proto__: null,
          Xs81: function(mm, xm) {
            return bm(Error(Vm(mm, xm)))
          },
          Tw49: function() {
            return bm(rm.memory)
          },
          cnSq: function(mm, xm) {
            throw new Error(Vm(mm, xm))
          },
          T7rD: function(mm, xm) {
            console.error(Vm(mm, xm))
          },
          UTVL: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (Xm.prototype[Symbol.dispose] = Xm.prototype.free);
    let Km = 0;

    function ym(mm) {
      if ("undefined" === typeof FinalizationRegistry) return {
        register: () => {},
        unregister: () => {}
      };
      const xm = Km;
      return new FinalizationRegistry((Qm => {
        xm === Km && void 0 !== rm && mm(Qm)
      }))
    }

    function em(mm) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_recorder's ${mm} was used after its instance was recycled (__wbg_reset)`)
    }
    let Fm = ym((mm => rm.xmC2(mm, 1)));

    function bm(mm) {
      tm === Pm.length && Pm.push(Pm.length + 1);
      const xm = tm;
      return tm = Pm[xm], Pm[xm] = mm, xm
    }

    function Vm(mm, xm) {
      return function(mm, xm) {
        km += xm, km >= Zm && (Am = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Am.decode(), km = xm);
        return Am.decode(um().subarray(mm, mm + xm))
      }(mm >>> 0, xm)
    }
    let Dm = null;

    function um() {
      return null !== Dm && 0 !== Dm.byteLength || (Dm = new Uint8Array(rm.memory.buffer)), Dm
    }
    let Pm = new Array(1024).fill(void 0);
    Pm.push(void 0, null, !0, !1);
    let tm = Pm.length;

    function Jm(mm) {
      const xm = function(mm) {
        return Pm[mm]
      }(mm);
      return function(mm) {
        mm < 1028 || (Pm[mm] = tm, tm = mm)
      }(mm), xm
    }
    let Am = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    Am.decode();
    const Zm = 2146435072;
    let km = 0;
    const om = new TextEncoder;
    "encodeInto" in om || (om.encodeInto = function(mm, xm) {
      const Qm = om.encode(mm);
      return xm.set(Qm), {
        read: mm.length,
        written: Qm.length
      }
    });
    let Sm, Tm, rm, dm = 0;

    function sm(mm, xm) {
      return Tm = mm, rm = mm.exports, Sm = xm, Dm = null, rm.G2de(), rm
    }

    function Gm(mm) {
      if (void 0 !== rm) return rm;
      void 0 !== mm && (Object.getPrototypeOf(mm) === Object.prototype ? ({
        module: mm
      } = mm) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const xm = cm();
      mm instanceof WebAssembly.Module || (mm = new WebAssembly.Module(mm));
      return sm(new WebAssembly.Instance(mm, xm), mm)
    }
    async function fm(mm) {
      if (void 0 !== rm) return rm;
      void 0 !== mm && (Object.getPrototypeOf(mm) === Object.prototype ? ({
        module_or_path: mm
      } = mm) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const xm = cm();
      ("string" === typeof mm || "function" === typeof Request && mm instanceof Request || "function" === typeof URL && mm instanceof URL) && (mm = fetch(mm));
      const {
        instance: Qm,
        module: am
      } = await async function(mm, xm) {
        if ("function" === typeof Response && mm instanceof Response) {
          if (!mm.ok) throw new Error(`failed to fetch Wasm: ${mm.status} ${mm.statusText} fetching '${mm.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(mm, xm)
          } catch (Qm) {
            if (! function(mm) {
                switch (mm) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(mm.type) || "application/wasm" === mm.headers.get("Content-Type")) throw Qm;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", Qm)
          }
          const am = await mm.arrayBuffer();
          return await WebAssembly.instantiate(am, xm)
        } {
          const Qm = await WebAssembly.instantiate(mm, xm);
          return Qm instanceof WebAssembly.Instance ? {
            instance: Qm,
            module: mm
          } : Qm
        }
      }(await mm, xm);
      return sm(Qm, am)
    }

    function hm() {
      rm = void 0, Tm = void 0, Dm = null, Pm = new Array(1024).fill(void 0), Pm.push(void 0, null, !0, !1), tm = Pm.length, Km++, Fm = ym((mm => rm.xmC2(mm, 1)))
    }
    var Um = Qm(4176),
      Nm = Qm(11069);
    const wm = 2;
    class Im extends Error {
      stage;
      constructor(mm, xm) {
        super((0, Um.y)(mm, xm), {
          cause: xm
        }), this.name = "BloxdRecorderWasmError", this.stage = mm
      }
    }
    let Em = null;
    const Bm = function(mm) {
      let xm = null,
        Qm = null,
        am = null,
        Xm = null;
      const Om = async () => {
        let Qm = null;
        try {
          return Qm = xm ??= (0, Um.B)(mm.url(), (0, Nm.d)(mm.name, "optional")), await Qm
        } catch (am) {
          throw xm === Qm && (xm = null), mm.error((0, Um.D)(am), am)
        }
      };
      return {
        load: () => {
          if (Xm) return Promise.reject(Xm);
          if (Qm) return Qm;
          const xm = (async () => {
            const xm = await Om();
            try {
              await mm.init(xm)
            } catch (Qm) {
              throw mm.error("instantiate", Qm)
            }
            return mm.bindings
          })();
          Qm = xm, am = xm;
          const nm = () => {
            am === xm && (am = null)
          };
          return xm.then(nm, (() => {
            nm(), Qm === xm && (Qm = null)
          })), xm
        },
        prefetch: async () => {
          Xm || Qm || await Om()
        },
        markTrapped: xm => (Xm ??= mm.error("call", xm), Xm),
        unload: () => {
          Xm || !mm.reset || am || (mm.reset(), Qm = null)
        }
      }
    }({
      name: "bloxd_wasm_recorder",
      url: () => new Qm.U(Qm(65791)),
      init: async mm => {
        await fm({
          module_or_path: mm
        }), Em = Ym()
      },
      bindings: am,
      error: (mm, xm) => new Im(mm, xm),
      reset: () => {
        hm(), Em = null
      }
    });

    function pm() {
      return Bm.load()
    }

    function lm() {
      return Bm.prefetch()
    }

    function Mm(mm) {
      return Bm.markTrapped(mm)
    }

    function im() {
      Bm.unload()
    }

    function Wm() {
      return Em?.buffer.byteLength ?? 0
    }
  },
  11069: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => nm
    });
    var am = Qm(4176);
    const Xm = {
      bloxd_wasm: () => "322627dcd18ed9f5187fcd654a44696aa56bc474c4c7f3d77d111ea4e4bc6ef2",
      bloxd_wasm_client: () => "83b73ae97fa9fb1271c2edbb583493976ce846b9e946979e3306c290b2f723b6",
      bloxd_wasm_workers: () => "6f724ba16b49b043c32a2f47e75d3e35b65afa513bfa6cbaacbce7cb3fd8af88",
      bloxd_wasm_models: () => "1ec358e5f84606ca5d427b4ef51fbccf6c64d5b312cbbe9b4f0de44d06da9bdc",
      bloxd_wasm_webgpu: () => "b400becfde18e5bad49f30950f1ac018cec5ac378ad3908ca7875bc761c1b7d3",
      bloxd_wasm_webgl: () => "20120ac1b09ddc62d0fe7b080febbc4c501ef97ae07b82c75495d4ac0f8ad684",
      bloxd_wasm_webgl1: () => "8a769de1ef15ebe1c9d9f219fa7dcf2cdf1474fd7bee7b101af69ab96550e9c8",
      bloxd_wasm_replay: () => "4b599687275f9463da17222c8dd82e12898ce899197fe8e3559739c055742fe3",
      bloxd_wasm_recorder: () => "c6b414eb38ae8354fbcbf981a5d45e6884be2b5aee62bb43ac77f86b503dca49",
      bloxd_wasm_anim: () => "e974d3dc478344047d0475be9d3bf84ceefb2eba62f3043f502328b4fc40d05d",
      bloxd_wasm_textures: () => "0c46d9a17a7f7b3692f8bc1e14281a93ef62655a6a788ff5deefe242545f3bc5",
      bloxd_wasm_shader_pack: () => "a729c00b2d3047b6338485eb9fa6eb683834e184f209428e66c201123348b328"
    };
    var Om = Qm(8265);

    function nm(mm, xm) {
      const Qm = Object.prototype.hasOwnProperty.call(Xm, mm) ? Xm[mm]() : void 0;
      if (void 0 !== Qm) return {
        sha256: Qm,
        onMismatch: () => {
          (0, Om.o)(mm, xm)
        },
        onReloaded: () => {
          (0, Om.o)(mm, "reload")
        }
      };
      throw new am.h(`${mm} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);