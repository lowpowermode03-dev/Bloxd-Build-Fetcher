export const id = 93;
export const ids = [93];
export const modules = {
  65800: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/bloxd_wasm_replay_bg.de187ca9a685e6a01811.wasm"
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
  },
  65794: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      BloxdReplayWasmError: () => Em,
      loadReplayModule: () => jm,
      markReplayTrapped: () => Lm,
      replayMemoryBytes: () => zm,
      unloadReplayModule: () => qm
    });
    var am = {};
    Qm.r(am), Qm.d(am, {
      Emm: () => Xm,
      Hy: () => Nm,
      sx: () => Om,
      default: () => Um,
      initSync: () => hm,
      XQ: () => nm,
      K9: () => gm,
      Bmm: () => Ym
    });
    class Xm {
      __destroy_into_raw() {
        this.__wbg_generation !== Km && em("Emm");
        const mm = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Fm.unregister(this), mm
      }
      free() {
        if (this.__wbg_generation !== Km) return void(this.__wbg_ptr = 0);
        const mm = this.__destroy_into_raw();
        sm.SELY(mm, 0)
      }
      imm(mm, xm, Qm, am, Xm, Om) {
        this.__wbg_generation !== Km && em("Emm"), sm.uR6O(this.__wbg_ptr, mm, xm, Qm, am, Xm, Om)
      }
      close() {
        this.__wbg_generation !== Km && em("Emm"), sm.rbln(this.__wbg_ptr)
      }
      crop(mm, xm) {
        this.__wbg_generation !== Km && em("Emm"), sm.auWP(this.__wbg_ptr, mm, xm)
      }
      qmm(mm, xm) {
        this.__wbg_generation !== Km && em("Emm"), sm.djs3(this.__wbg_ptr, mm, xm)
      }
      Lmm() {
        this.__wbg_generation !== Km && em("Emm");
        return sm.BeIb(this.__wbg_ptr) >>> 0
      }
      zmm() {
        this.__wbg_generation !== Km && em("Emm");
        return sm.twnJ(this.__wbg_ptr) >>> 0
      }
      Cmm() {
        this.__wbg_generation !== Km && em("Emm");
        return sm.MoGL(this.__wbg_ptr) >>> 0
      }
      Rmm() {
        this.__wbg_generation !== Km && em("Emm");
        return sm.cQ8w(this.__wbg_ptr) >>> 0
      }
      jmm(mm, xm) {
        this.__wbg_generation !== Km && em("Emm"), sm.ON4t(this.__wbg_ptr, mm, xm)
      }
      constructor() {
        const mm = sm.iVGy();
        return this.__wbg_ptr = mm, this.__wbg_generation = Km, Fm.register(this, this.__wbg_ptr, this), this
      }
      open() {
        this.__wbg_generation !== Km && em("Emm"), sm.n8LK(this.__wbg_ptr)
      }
      Nmm() {
        this.__wbg_generation !== Km && em("Emm");
        return sm.tL06(this.__wbg_ptr) >>> 0
      }
      pause() {
        this.__wbg_generation !== Km && em("Emm"), sm.ybiO(this.__wbg_ptr)
      }
      play() {
        this.__wbg_generation !== Km && em("Emm"), sm.wWD9(this.__wbg_ptr)
      }
      save() {
        this.__wbg_generation !== Km && em("Emm");
        return sm.Kogg(this.__wbg_ptr) >>> 0
      }
      mxm() {
        this.__wbg_generation !== Km && em("Emm"), sm.s5WQ(this.__wbg_ptr)
      }
      seek(mm, xm) {
        this.__wbg_generation !== Km && em("Emm"), sm.c5BU(this.__wbg_ptr, mm, xm)
      }
      Qxm(mm) {
        this.__wbg_generation !== Km && em("Emm"), sm.dIgj(this.__wbg_ptr, mm)
      }
      pmm(mm) {
        this.__wbg_generation !== Km && em("Emm");
        const xm = Am(mm, sm.ZBJ0, sm.WclF),
          Qm = Gm;
        sm.jmAh(this.__wbg_ptr, xm, Qm)
      }
      Wmm(mm, xm) {
        this.__wbg_generation !== Km && em("Emm");
        const Qm = function(mm, xm) {
            const Qm = xm(8 * mm.length, 8) >>> 0;
            return function() {
              null !== Vm && 0 !== Vm.byteLength || (Vm = new Float64Array(sm.memory.buffer));
              return Vm
            }().set(mm, Qm / 8), Gm = mm.length, Qm
          }(xm, sm.ZBJ0),
          am = Gm;
        sm.X3LQ(this.__wbg_ptr, mm, Qm, am)
      }
      lmm(mm, xm) {
        this.__wbg_generation !== Km && em("Emm"), sm.xKCs(this.__wbg_ptr, mm, xm)
      }
      xxm(mm) {
        this.__wbg_generation !== Km && em("Emm"), sm.H3dv(this.__wbg_ptr, mm)
      }
      stage(mm) {
        this.__wbg_generation !== Km && em("Emm");
        return sm.N7hq(this.__wbg_ptr, mm) >>> 0
      }
      step(mm, xm) {
        this.__wbg_generation !== Km && em("Emm");
        return sm.qfgz(this.__wbg_ptr, mm, xm) >>> 0
      }
    }

    function Om(mm, xm) {
      const Qm = Am(mm, sm.ZBJ0, sm.WclF),
        am = Gm,
        Xm = sm.V1QM(Qm, am, xm);
      if (Xm[1]) throw Zm(Xm[0])
    }

    function nm() {
      sm.SU7W()
    }

    function gm() {
      return sm.XPsX() >>> 0
    }

    function Ym() {
      return Zm(sm.WJJn())
    }

    function cm() {
      return {
        __proto__: null,
        Wrzz: {
          __proto__: null,
          caMP: function(mm, xm) {
            return bm(Error(Dm(mm, xm)))
          },
          LpxX: function() {
            return bm(sm.memory)
          },
          oivh: function(mm, xm) {
            throw new Error(Dm(mm, xm))
          },
          ZGii: function(mm, xm) {
            console.error(Dm(mm, xm))
          },
          g5qy: function() {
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
        xm === Km && void 0 !== sm && mm(Qm)
      }))
    }

    function em(mm) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_replay's ${mm} was used after its instance was recycled (__wbg_reset)`)
    }
    let Fm = ym((mm => sm.SELY(mm, 1)));

    function bm(mm) {
      Jm === tm.length && tm.push(tm.length + 1);
      const xm = Jm;
      return Jm = tm[xm], tm[xm] = mm, xm
    }
    let Vm = null;

    function Dm(mm, xm) {
      return function(mm, xm) {
        Sm += xm, Sm >= om && (km = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), km.decode(), Sm = xm);
        return km.decode(Pm().subarray(mm, mm + xm))
      }(mm >>> 0, xm)
    }
    let um = null;

    function Pm() {
      return null !== um && 0 !== um.byteLength || (um = new Uint8Array(sm.memory.buffer)), um
    }
    let tm = new Array(1024).fill(void 0);
    tm.push(void 0, null, !0, !1);
    let Jm = tm.length;

    function Am(mm, xm, Qm) {
      if (void 0 === Qm) {
        const Qm = Tm.encode(mm),
          am = xm(Qm.length, 1) >>> 0;
        return Pm().subarray(am, am + Qm.length).set(Qm), Gm = Qm.length, am
      }
      let am = mm.length,
        Xm = xm(am, 1) >>> 0;
      const Om = Pm();
      let nm = 0;
      for (; nm < am; nm++) {
        const xm = mm.charCodeAt(nm);
        if (xm > 127) break;
        Om[Xm + nm] = xm
      }
      if (nm !== am) {
        0 !== nm && (mm = mm.slice(nm)), Xm = Qm(Xm, am, am = nm + 3 * mm.length, 1) >>> 0;
        const xm = Pm().subarray(Xm + nm, Xm + am);
        nm += Tm.encodeInto(mm, xm).written, Xm = Qm(Xm, am, nm, 1) >>> 0
      }
      return Gm = nm, Xm
    }

    function Zm(mm) {
      const xm = function(mm) {
        return tm[mm]
      }(mm);
      return function(mm) {
        mm < 1028 || (tm[mm] = Jm, Jm = mm)
      }(mm), xm
    }
    let km = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    km.decode();
    const om = 2146435072;
    let Sm = 0;
    const Tm = new TextEncoder;
    "encodeInto" in Tm || (Tm.encodeInto = function(mm, xm) {
      const Qm = Tm.encode(mm);
      return xm.set(Qm), {
        read: mm.length,
        written: Qm.length
      }
    });
    let rm, dm, sm, Gm = 0;

    function fm(mm, xm) {
      return dm = mm, sm = mm.exports, rm = xm, Vm = null, um = null, sm.MnTd(), sm
    }

    function hm(mm) {
      if (void 0 !== sm) return sm;
      void 0 !== mm && (Object.getPrototypeOf(mm) === Object.prototype ? ({
        module: mm
      } = mm) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const xm = cm();
      mm instanceof WebAssembly.Module || (mm = new WebAssembly.Module(mm));
      return fm(new WebAssembly.Instance(mm, xm), mm)
    }
    async function Um(mm) {
      if (void 0 !== sm) return sm;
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
      return fm(Qm, am)
    }

    function Nm() {
      sm = void 0, dm = void 0, Vm = null, um = null, tm = new Array(1024).fill(void 0), tm.push(void 0, null, !0, !1), Jm = tm.length, Km++, Fm = ym((mm => sm.SELY(mm, 1)))
    }
    var wm = Qm(4176),
      Im = Qm(11069);
    class Em extends Error {
      stage;
      constructor(mm, xm) {
        super((0, wm.y)(mm, xm), {
          cause: xm
        }), this.name = "BloxdReplayWasmError", this.stage = mm
      }
    }
    let Bm = null,
      pm = null,
      lm = Promise.resolve(),
      Mm = 0,
      im = null,
      Wm = null;

    function jm() {
      if (Wm) return Promise.reject(Wm);
      if (pm) return pm;
      const mm = Mm,
        xm = lm,
        Xm = (async () => {
          let Xm;
          await xm, Bm ??= (0, wm.B)(new Qm.U(Qm(65800)), (0, Im.d)("bloxd_wasm_replay", "optional"));
          try {
            Xm = await Bm
          } catch (Om) {
            throw Bm = null, new Em((0, wm.D)(Om), Om)
          }
          if (mm !== Mm) throw new Em("instantiate", new Error("unloaded while loading"));
          try {
            await Um({
              module_or_path: Xm
            })
          } catch (Om) {
            throw Nm(), new Em("instantiate", Om)
          }
          if (mm !== Mm) throw Nm(), new Em("instantiate", new Error("unloaded while loading"));
          return im = Ym(), am
        })();
      return pm = Xm, lm = Xm.catch((() => {})), Xm.catch((() => {
        pm === Xm && (pm = null)
      })), Xm
    }

    function qm() {
      Wm || Cm()
    }

    function zm() {
      return im?.buffer.byteLength ?? 0
    }

    function Lm(mm) {
      return Wm || (Wm = new Em("call", mm), Cm()), Wm
    }

    function Cm() {
      Mm++, Nm(), pm = null, im = null
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);