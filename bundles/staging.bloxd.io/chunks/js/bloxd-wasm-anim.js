export const id = 4;
export const ids = [4];
export const modules = {
  46104: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/bloxd_wasm_anim_bg.e09ee229cc66a80d237d.wasm"
  },
  46096: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      BloxdAnimWasmError: () => Jm,
      compileAnimationPackInWasm: () => Sm
    });
    var dm = {};

    function xm(mm, Hm, Um, dm, xm, Am) {
      const Dm = Nm(mm, tm.MjZ5),
        Bm = jm,
        Pm = Nm(Hm, tm.MjZ5),
        Lm = jm,
        Fm = Nm(Um, tm.MjZ5),
        hm = jm,
        bm = Nm(dm, tm.MjZ5),
        km = jm,
        Rm = Nm(xm, tm.MjZ5),
        lm = jm;
      var sm = Im(Am) ? 0 : function(mm, Hm) {
          const Um = Hm(1 * mm.length, 1) >>> 0;
          return am().set(mm, Um / 1), jm = mm.length, Um
        }(Am, tm.MjZ5),
        Mm = jm;
      const Km = tm.HRP0(Dm, Bm, Pm, Lm, Fm, hm, bm, km, Rm, lm, sm, Mm);
      if (Km[3]) throw pm(Km[2]);
      var Qm, qm, cm = (Qm = Km[0], qm = Km[1], Qm >>>= 0, am().subarray(Qm / 1, Qm / 1 + qm)).slice();
      return tm.MNfM(Km[0], 1 * Km[1], 1), cm
    }

    function Am(mm, Hm) {
      const Um = sm(mm, tm.MjZ5, tm.lcZn),
        dm = jm,
        xm = tm.OFvP(Um, dm, Hm);
      if (xm[1]) throw pm(xm[0])
    }

    function Dm() {
      tm.eMKR()
    }

    function Bm() {
      return {
        __proto__: null,
        u4Pf: {
          __proto__: null,
          lXfe: function(mm, Hm) {
            return Pm(Error(hm(mm, Hm)))
          },
          K3Rd: function(mm, Hm) {
            const Um = km(Hm),
              dm = "string" === typeof Um ? Um : void 0;
            var xm = Im(dm) ? 0 : sm(dm, tm.MjZ5, tm.lcZn),
              Am = jm;
            Fm().setInt32(mm + 4, Am, !0), Fm().setInt32(mm + 0, xm, !0)
          },
          Cgn8: function(mm, Hm) {
            throw new Error(hm(mm, Hm))
          },
          rk7G: function(mm, Hm) {
            console.error(hm(mm, Hm))
          },
          W6Hr: function(mm) {
            pm(mm)
          }
        }
      }
    }

    function Pm(mm) {
      lm === Rm.length && Rm.push(Rm.length + 1);
      const Hm = lm;
      return lm = Rm[Hm], Rm[Hm] = mm, Hm
    }
    Um.r(dm), Um.d(dm, {
      PHm: () => xm,
      MH: () => Am,
      default: () => nm,
      initSync: () => Cm,
      md: () => Dm
    });
    let Lm = null;

    function Fm() {
      return null !== Lm && Lm.buffer === tm.memory.buffer || (Lm = new DataView(tm.memory.buffer)), Lm
    }

    function hm(mm, Hm) {
      return function(mm, Hm) {
        Qm += Hm, Qm >= Km && (Mm = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Mm.decode(), Qm = Hm);
        return Mm.decode(am().subarray(mm, mm + Hm))
      }(mm >>> 0, Hm)
    }
    let bm = null;

    function am() {
      return null !== bm && 0 !== bm.byteLength || (bm = new Uint8Array(tm.memory.buffer)), bm
    }

    function km(mm) {
      return Rm[mm]
    }
    let Rm = new Array(1024).fill(void 0);
    Rm.push(void 0, null, !0, !1);
    let lm = Rm.length;

    function Im(mm) {
      return void 0 === mm || null === mm
    }

    function Nm(mm, Hm) {
      const Um = Hm(4 * mm.length, 4) >>> 0,
        dm = Fm();
      for (let xm = 0; xm < mm.length; xm++) dm.setUint32(Um + 4 * xm, Pm(mm[xm]), !0);
      return jm = mm.length, Um
    }

    function sm(mm, Hm, Um) {
      if (void 0 === Um) {
        const Um = qm.encode(mm),
          dm = Hm(Um.length, 1) >>> 0;
        return am().subarray(dm, dm + Um.length).set(Um), jm = Um.length, dm
      }
      let dm = mm.length,
        xm = Hm(dm, 1) >>> 0;
      const Am = am();
      let Dm = 0;
      for (; Dm < dm; Dm++) {
        const Hm = mm.charCodeAt(Dm);
        if (Hm > 127) break;
        Am[xm + Dm] = Hm
      }
      if (Dm !== dm) {
        0 !== Dm && (mm = mm.slice(Dm)), xm = Um(xm, dm, dm = Dm + 3 * mm.length, 1) >>> 0;
        const Hm = am().subarray(xm + Dm, xm + dm);
        Dm += qm.encodeInto(mm, Hm).written, xm = Um(xm, dm, Dm, 1) >>> 0
      }
      return jm = Dm, xm
    }

    function pm(mm) {
      const Hm = km(mm);
      return function(mm) {
        mm < 1028 || (Rm[mm] = lm, lm = mm)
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
      return Xm = mm, tm = mm.exports, cm = Hm, Lm = null, bm = null, tm.FP1i(), tm
    }

    function Cm(mm) {
      if (void 0 !== tm) return tm;
      void 0 !== mm && (Object.getPrototypeOf(mm) === Object.prototype ? ({
        module: mm
      } = mm) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Hm = Bm();
      mm instanceof WebAssembly.Module || (mm = new WebAssembly.Module(mm));
      return Zm(new WebAssembly.Instance(mm, Hm), mm)
    }
    async function nm(mm) {
      if (void 0 !== tm) return tm;
      void 0 !== mm && (Object.getPrototypeOf(mm) === Object.prototype ? ({
        module_or_path: mm
      } = mm) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const Hm = Bm();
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
    var om = Um(4164),
      zm = Um(11066);
    class Jm extends Error {
      stage;
      constructor(mm, Hm) {
        super((0, om.C)(mm, Hm), {
          cause: Hm
        }), this.name = "BloxdAnimWasmError", this.stage = mm
      }
    }
    let um = null,
      Tm = null;

    function em() {
      if (Tm) throw Tm
    }
    async function Sm(mm, Hm, xm) {
      em();
      const Am = await (um ??= (async () => {
        let mm;
        try {
          mm = await (0, om.F)(new Um.U(Um(46104)), (0, zm.b)("bloxd_wasm_anim", "optional"))
        } catch (Hm) {
          throw new Jm((0, om.M)(Hm), Hm)
        }
        try {
          await nm({
            module_or_path: mm
          })
        } catch (Hm) {
          throw new Jm("instantiate", Hm)
        }
        return dm
      })(), um.catch((() => {
        um = null
      })), um);
      em();
      try {
        return Am.PHm(Object.entries(mm).flat(), [...Hm.mobTypes], [...Hm.vehicleTypes], [...Hm.mobAiStates], [...Hm.playerPoses], "builtIns" in xm ? xm.builtIns : void 0)
      } catch (Dm) {
        const mm = new Jm("call", Dm);
        throw Dm instanceof WebAssembly.RuntimeError && (Tm = mm), mm
      }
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