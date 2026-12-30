export const id = 93;
export const ids = [93];
export const modules = {
  66092: (mm, Hm, Um) => {
    mm.exports = Um.p + "static/media/bloxd_wasm_replay_bg.6ef001f173887bf55452.wasm"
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
  66089: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      BloxdReplayWasmError: () => em,
      loadReplayModule: () => Wm,
      markReplayTrapped: () => Gm,
      replayMemoryBytes: () => fm,
      unloadReplayModule: () => Om
    });
    var dm = {};
    Um.r(dm), Um.d(dm, {
      tHm: () => xm,
      Vb: () => Jm,
      MH: () => Am,
      default: () => zm,
      initSync: () => om,
      md: () => Dm,
      f_: () => Bm,
      jHm: () => Pm
    });
    class xm {
      __destroy_into_raw() {
        this.__wbg_generation !== Fm && bm("tHm");
        const mm = this.__wbg_ptr;
        return this.__wbg_ptr = 0, am.unregister(this), mm
      }
      free() {
        if (this.__wbg_generation !== Fm) return void(this.__wbg_ptr = 0);
        const mm = this.__destroy_into_raw();
        Zm.nq20(mm, 0)
      }
      nHm(mm, Hm, Um, dm, xm, Am) {
        this.__wbg_generation !== Fm && bm("tHm"), Zm.mX0C(this.__wbg_ptr, mm, Hm, Um, dm, xm, Am)
      }
      close() {
        this.__wbg_generation !== Fm && bm("tHm"), Zm.vPyY(this.__wbg_ptr)
      }
      crop(mm, Hm) {
        this.__wbg_generation !== Fm && bm("tHm"), Zm.Kdzh(this.__wbg_ptr, mm, Hm)
      }
      JHm(mm, Hm) {
        this.__wbg_generation !== Fm && bm("tHm"), Zm.OXAS(this.__wbg_ptr, mm, Hm)
      }
      THm() {
        this.__wbg_generation !== Fm && bm("tHm");
        return Zm.wQ3p(this.__wbg_ptr) >>> 0
      }
      uHm() {
        this.__wbg_generation !== Fm && bm("tHm");
        return Zm.XnRu(this.__wbg_ptr) >>> 0
      }
      eHm() {
        this.__wbg_generation !== Fm && bm("tHm");
        return Zm.LZv6(this.__wbg_ptr) >>> 0
      }
      SHm() {
        this.__wbg_generation !== Fm && bm("tHm");
        return Zm.vK1l(this.__wbg_ptr) >>> 0
      }
      zHm(mm, Hm) {
        this.__wbg_generation !== Fm && bm("tHm"), Zm.Ju1F(this.__wbg_ptr, mm, Hm)
      }
      constructor() {
        const mm = Zm.U4Ra();
        return this.__wbg_ptr = mm, this.__wbg_generation = Fm, am.register(this, this.__wbg_ptr, this), this
      }
      open() {
        this.__wbg_generation !== Fm && bm("tHm"), Zm.tgiX(this.__wbg_ptr)
      }
      cHm() {
        this.__wbg_generation !== Fm && bm("tHm");
        return Zm.n03f(this.__wbg_ptr) >>> 0
      }
      pause() {
        this.__wbg_generation !== Fm && bm("tHm"), Zm.g72S(this.__wbg_ptr)
      }
      play() {
        this.__wbg_generation !== Fm && bm("tHm"), Zm.lFN0(this.__wbg_ptr)
      }
      save() {
        this.__wbg_generation !== Fm && bm("tHm");
        return Zm.oDUQ(this.__wbg_ptr) >>> 0
      }
      rHm() {
        this.__wbg_generation !== Fm && bm("tHm"), Zm.cIHO(this.__wbg_ptr)
      }
      seek(mm, Hm) {
        this.__wbg_generation !== Fm && bm("tHm"), Zm.jBpm(this.__wbg_ptr, mm, Hm)
      }
      yHm(mm) {
        this.__wbg_generation !== Fm && bm("tHm"), Zm.tmKw(this.__wbg_ptr, mm)
      }
      ZHm(mm) {
        this.__wbg_generation !== Fm && bm("tHm");
        const Hm = Mm(mm, Zm.GvnS, Zm.bQPh),
          Um = Cm;
        Zm.i3lu(this.__wbg_ptr, Hm, Um)
      }
      oHm(mm, Hm) {
        this.__wbg_generation !== Fm && bm("tHm");
        const Um = function(mm, Hm) {
            const Um = Hm(8 * mm.length, 8) >>> 0;
            return function() {
              null !== Rm && 0 !== Rm.byteLength || (Rm = new Float64Array(Zm.memory.buffer));
              return Rm
            }().set(mm, Um / 8), Cm = mm.length, Um
          }(Hm, Zm.GvnS),
          dm = Cm;
        Zm.LEFO(this.__wbg_ptr, mm, Um, dm)
      }
      CHm(mm, Hm) {
        this.__wbg_generation !== Fm && bm("tHm"), Zm.ck0o(this.__wbg_ptr, mm, Hm)
      }
      gHm(mm) {
        this.__wbg_generation !== Fm && bm("tHm"), Zm.EclL(this.__wbg_ptr, mm)
      }
      stage(mm) {
        this.__wbg_generation !== Fm && bm("tHm");
        return Zm.Wbvl(this.__wbg_ptr, mm) >>> 0
      }
      step(mm, Hm) {
        this.__wbg_generation !== Fm && bm("tHm");
        return Zm.RHH9(this.__wbg_ptr, mm, Hm) >>> 0
      }
    }

    function Am(mm, Hm) {
      const Um = Mm(mm, Zm.GvnS, Zm.bQPh),
        dm = Cm,
        xm = Zm.Fu9G(Um, dm, Hm);
      if (xm[1]) throw Km(xm[0])
    }

    function Dm() {
      Zm.qdsi()
    }

    function Bm() {
      return Zm.tAfy() >>> 0
    }

    function Pm() {
      return Km(Zm.nIfm())
    }

    function Lm() {
      return {
        __proto__: null,
        pfie: {
          __proto__: null,
          qSyE: function(mm, Hm) {
            return km(Error(lm(mm, Hm)))
          },
          f3P5: function() {
            return km(Zm.memory)
          },
          aDOk: function(mm, Hm) {
            throw new Error(lm(mm, Hm))
          },
          VS92: function(mm, Hm) {
            console.error(lm(mm, Hm))
          },
          M8Lc: function() {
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
        Hm === Fm && void 0 !== Zm && mm(Um)
      }))
    }

    function bm(mm) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_replay's ${mm} was used after its instance was recycled (__wbg_reset)`)
    }
    let am = hm((mm => Zm.nq20(mm, 1)));

    function km(mm) {
      pm === sm.length && sm.push(sm.length + 1);
      const Hm = pm;
      return pm = sm[Hm], sm[Hm] = mm, Hm
    }
    let Rm = null;

    function lm(mm, Hm) {
      return function(mm, Hm) {
        cm += Hm, cm >= qm && (Qm = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Qm.decode(), cm = Hm);
        return Qm.decode(Nm().subarray(mm, mm + Hm))
      }(mm >>> 0, Hm)
    }
    let Im = null;

    function Nm() {
      return null !== Im && 0 !== Im.byteLength || (Im = new Uint8Array(Zm.memory.buffer)), Im
    }
    let sm = new Array(1024).fill(void 0);
    sm.push(void 0, null, !0, !1);
    let pm = sm.length;

    function Mm(mm, Hm, Um) {
      if (void 0 === Um) {
        const Um = Xm.encode(mm),
          dm = Hm(Um.length, 1) >>> 0;
        return Nm().subarray(dm, dm + Um.length).set(Um), Cm = Um.length, dm
      }
      let dm = mm.length,
        xm = Hm(dm, 1) >>> 0;
      const Am = Nm();
      let Dm = 0;
      for (; Dm < dm; Dm++) {
        const Hm = mm.charCodeAt(Dm);
        if (Hm > 127) break;
        Am[xm + Dm] = Hm
      }
      if (Dm !== dm) {
        0 !== Dm && (mm = mm.slice(Dm)), xm = Um(xm, dm, dm = Dm + 3 * mm.length, 1) >>> 0;
        const Hm = Nm().subarray(xm + Dm, xm + dm);
        Dm += Xm.encodeInto(mm, Hm).written, xm = Um(xm, dm, Dm, 1) >>> 0
      }
      return Cm = Dm, xm
    }

    function Km(mm) {
      const Hm = function(mm) {
        return sm[mm]
      }(mm);
      return function(mm) {
        mm < 1028 || (sm[mm] = pm, pm = mm)
      }(mm), Hm
    }
    let Qm = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    Qm.decode();
    const qm = 2146435072;
    let cm = 0;
    const Xm = new TextEncoder;
    "encodeInto" in Xm || (Xm.encodeInto = function(mm, Hm) {
      const Um = Xm.encode(mm);
      return Hm.set(Um), {
        read: mm.length,
        written: Um.length
      }
    });
    let tm, jm, Zm, Cm = 0;

    function nm(mm, Hm) {
      return jm = mm, Zm = mm.exports, tm = Hm, Rm = null, Im = null, Zm.sIjH(), Zm
    }

    function om(mm) {
      if (void 0 !== Zm) return Zm;
      void 0 !== mm && (Object.getPrototypeOf(mm) === Object.prototype ? ({
        module: mm
      } = mm) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const Hm = Lm();
      mm instanceof WebAssembly.Module || (mm = new WebAssembly.Module(mm));
      return nm(new WebAssembly.Instance(mm, Hm), mm)
    }
    async function zm(mm) {
      if (void 0 !== Zm) return Zm;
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
      return nm(Um, dm)
    }

    function Jm() {
      Zm = void 0, jm = void 0, Rm = null, Im = null, sm = new Array(1024).fill(void 0), sm.push(void 0, null, !0, !1), pm = sm.length, Fm++, am = hm((mm => Zm.nq20(mm, 1)))
    }
    var um = Um(4164),
      Tm = Um(11066);
    class em extends Error {
      stage;
      constructor(mm, Hm) {
        super((0, um.C)(mm, Hm), {
          cause: Hm
        }), this.name = "BloxdReplayWasmError", this.stage = mm
      }
    }
    let Sm = null,
      rm = null,
      gm = Promise.resolve(),
      ym = 0,
      Em = null,
      Vm = null;

    function Wm() {
      if (Vm) return Promise.reject(Vm);
      if (rm) return rm;
      const mm = ym,
        Hm = gm,
        xm = (async () => {
          let xm;
          await Hm, Sm ??= (0, um.F)(new Um.U(Um(66092)), (0, Tm.b)("bloxd_wasm_replay", "optional"));
          try {
            xm = await Sm
          } catch (Am) {
            throw Sm = null, new em((0, um.M)(Am), Am)
          }
          if (mm !== ym) throw new em("instantiate", new Error("unloaded while loading"));
          try {
            await zm({
              module_or_path: xm
            })
          } catch (Am) {
            throw Jm(), new em("instantiate", Am)
          }
          if (mm !== ym) throw Jm(), new em("instantiate", new Error("unloaded while loading"));
          return Em = Pm(), dm
        })();
      return rm = xm, gm = xm.catch((() => {})), xm.catch((() => {
        rm === xm && (rm = null)
      })), xm
    }

    function Om() {
      Vm || wm()
    }

    function fm() {
      return Em?.buffer.byteLength ?? 0
    }

    function Gm(mm) {
      return Vm || (Vm = new em("call", mm), wm()), Vm
    }

    function wm() {
      ym++, Jm(), rm = null, Em = null
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);