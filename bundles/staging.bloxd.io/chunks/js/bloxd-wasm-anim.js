export const id = 4;
export const ids = [4];
export const modules = {
  45669: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/bloxd_wasm_anim_bg.10b983ce862ccdd6c573.wasm"
  },
  45666: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      BloxdAnimWasmError: () => Nm,
      compileAnimationPackInWasm: () => Bm
    });
    var am = {};

    function Xm(mm, xm, Qm, am, Xm, Om) {
      const nm = Pm(mm, rm.teGy),
        gm = dm,
        Ym = Pm(xm, rm.teGy),
        cm = dm,
        Km = Pm(Qm, rm.teGy),
        ym = dm,
        em = Pm(am, rm.teGy),
        bm = dm,
        Vm = Pm(Xm, rm.teGy),
        Dm = dm;
      var tm = um(Om) ? 0 : function(mm, xm) {
          const Qm = xm(1 * mm.length, 1) >>> 0;
          return Fm().set(mm, Qm / 1), dm = mm.length, Qm
        }(Om, rm.teGy),
        Am = dm;
      const Zm = rm.PLH4(nm, gm, Ym, cm, Km, ym, em, bm, Vm, Dm, tm, Am);
      if (Zm[3]) throw Jm(Zm[2]);
      var km, om, Sm = (km = Zm[0], om = Zm[1], km >>>= 0, Fm().subarray(km / 1, km / 1 + om)).slice();
      return rm.g2YL(Zm[0], 1 * Zm[1], 1), Sm
    }

    function Om(mm, xm) {
      const Qm = tm(mm, rm.teGy, rm.JyT6),
        am = dm,
        Xm = rm.xcaz(Qm, am, xm);
      if (Xm[1]) throw Jm(Xm[0])
    }

    function nm() {
      rm.vURh()
    }

    function gm() {
      return {
        __proto__: null,
        PpoD: {
          __proto__: null,
          xwZ3: function(mm, xm) {
            return Ym(Error(ym(mm, xm)))
          },
          RYEt: function(mm, xm) {
            const Qm = bm(xm),
              am = "string" === typeof Qm ? Qm : void 0;
            var Xm = um(am) ? 0 : tm(am, rm.teGy, rm.JyT6),
              Om = dm;
            Km().setInt32(mm + 4, Om, !0), Km().setInt32(mm + 0, Xm, !0)
          },
          cYAC: function(mm, xm) {
            throw new Error(ym(mm, xm))
          },
          TExG: function(mm, xm) {
            console.error(ym(mm, xm))
          },
          Alu3: function(mm) {
            Jm(mm)
          }
        }
      }
    }

    function Ym(mm) {
      Dm === Vm.length && Vm.push(Vm.length + 1);
      const xm = Dm;
      return Dm = Vm[xm], Vm[xm] = mm, xm
    }
    Qm.r(am), Qm.d(am, {
      Vmm: () => Xm,
      sx: () => Om,
      default: () => fm,
      initSync: () => Gm,
      XQ: () => nm
    });
    let cm = null;

    function Km() {
      return null !== cm && cm.buffer === rm.memory.buffer || (cm = new DataView(rm.memory.buffer)), cm
    }

    function ym(mm, xm) {
      return function(mm, xm) {
        km += xm, km >= Zm && (Am = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Am.decode(), km = xm);
        return Am.decode(Fm().subarray(mm, mm + xm))
      }(mm >>> 0, xm)
    }
    let em = null;

    function Fm() {
      return null !== em && 0 !== em.byteLength || (em = new Uint8Array(rm.memory.buffer)), em
    }

    function bm(mm) {
      return Vm[mm]
    }
    let Vm = new Array(1024).fill(void 0);
    Vm.push(void 0, null, !0, !1);
    let Dm = Vm.length;

    function um(mm) {
      return void 0 === mm || null === mm
    }

    function Pm(mm, xm) {
      const Qm = xm(4 * mm.length, 4) >>> 0,
        am = Km();
      for (let Xm = 0; Xm < mm.length; Xm++) am.setUint32(Qm + 4 * Xm, Ym(mm[Xm]), !0);
      return dm = mm.length, Qm
    }

    function tm(mm, xm, Qm) {
      if (void 0 === Qm) {
        const Qm = om.encode(mm),
          am = xm(Qm.length, 1) >>> 0;
        return Fm().subarray(am, am + Qm.length).set(Qm), dm = Qm.length, am
      }
      let am = mm.length,
        Xm = xm(am, 1) >>> 0;
      const Om = Fm();
      let nm = 0;
      for (; nm < am; nm++) {
        const xm = mm.charCodeAt(nm);
        if (xm > 127) break;
        Om[Xm + nm] = xm
      }
      if (nm !== am) {
        0 !== nm && (mm = mm.slice(nm)), Xm = Qm(Xm, am, am = nm + 3 * mm.length, 1) >>> 0;
        const xm = Fm().subarray(Xm + nm, Xm + am);
        nm += om.encodeInto(mm, xm).written, Xm = Qm(Xm, am, nm, 1) >>> 0
      }
      return dm = nm, Xm
    }

    function Jm(mm) {
      const xm = bm(mm);
      return function(mm) {
        mm < 1028 || (Vm[mm] = Dm, Dm = mm)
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
      return Tm = mm, rm = mm.exports, Sm = xm, cm = null, em = null, rm.Ax6n(), rm
    }

    function Gm(mm) {
      if (void 0 !== rm) return rm;
      void 0 !== mm && (Object.getPrototypeOf(mm) === Object.prototype ? ({
        module: mm
      } = mm) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const xm = gm();
      mm instanceof WebAssembly.Module || (mm = new WebAssembly.Module(mm));
      return sm(new WebAssembly.Instance(mm, xm), mm)
    }
    async function fm(mm) {
      if (void 0 !== rm) return rm;
      void 0 !== mm && (Object.getPrototypeOf(mm) === Object.prototype ? ({
        module_or_path: mm
      } = mm) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const xm = gm();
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
    var hm = Qm(4176),
      Um = Qm(11069);
    class Nm extends Error {
      stage;
      constructor(mm, xm) {
        super((0, hm.y)(mm, xm), {
          cause: xm
        }), this.name = "BloxdAnimWasmError", this.stage = mm
      }
    }
    let wm = null,
      Im = null;

    function Em() {
      if (Im) throw Im
    }
    async function Bm(mm, xm, Xm) {
      Em();
      const Om = await (wm ??= (async () => {
        let mm;
        try {
          mm = await (0, hm.B)(new Qm.U(Qm(45669)), (0, Um.d)("bloxd_wasm_anim", "optional"))
        } catch (xm) {
          throw new Nm((0, hm.D)(xm), xm)
        }
        try {
          await fm({
            module_or_path: mm
          })
        } catch (xm) {
          throw new Nm("instantiate", xm)
        }
        return am
      })(), wm.catch((() => {
        wm = null
      })), wm);
      Em();
      try {
        return Om.Vmm(Object.entries(mm).flat(), [...xm.mobTypes], [...xm.vehicleTypes], [...xm.mobAiStates], [...xm.playerPoses], "builtIns" in Xm ? Xm.builtIns : void 0)
      } catch (nm) {
        const mm = new Nm("call", nm);
        throw nm instanceof WebAssembly.RuntimeError && (Im = mm), mm
      }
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