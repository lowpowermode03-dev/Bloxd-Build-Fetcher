export const id = 90;
export const ids = [90];
export const modules = {
  65330: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/bloxd_wasm_recorder_bg.f71c9e67df650ede896b.wasm"
  },
  65327: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      BloxdRecorderWasmError: () => Ok,
      RECORDER_MODULE_ID: () => Yk,
      loadRecorderModule: () => tk,
      markRecorderTrapped: () => Nk,
      prefetchRecorderModule: () => Bk,
      recorderMemoryBytes: () => Vk,
      unloadRecorderModule: () => Wk
    });
    var Qk = {};
    Gk.r(Qk), Gk.d(Qk, {
      Pmk: () => hk,
      Dn: () => ak,
      BG: () => ck,
      default: () => Dk,
      initSync: () => uk,
      HQ: () => xk,
      A_: () => Hk,
      omk: () => Jk
    });
    class hk {
      __destroy_into_raw() {
        this.__wbg_generation !== Zk && Mk("Pmk");
        const kk = this.__wbg_ptr;
        return this.__wbg_ptr = 0, nk.unregister(this), kk
      }
      free() {
        if (this.__wbg_generation !== Zk) return void(this.__wbg_ptr = 0);
        const kk = this.__destroy_into_raw();
        Tk.Hacw(kk, 0)
      }
      busy() {
        this.__wbg_generation !== Zk && Mk("Pmk");
        return 0 !== Tk.udTG(this.__wbg_ptr)
      }
      command(kk, mk) {
        this.__wbg_generation !== Zk && Mk("Pmk");
        return 0 !== Tk.gTcY(this.__wbg_ptr, kk, mk)
      }
      Rmk(kk) {
        this.__wbg_generation !== Zk && Mk("Pmk");
        return Tk.zx2P(this.__wbg_ptr, kk) >>> 0
      }
      Cmk() {
        this.__wbg_generation !== Zk && Mk("Pmk"), Tk.NaGJ(this.__wbg_ptr)
      }
      qmk() {
        this.__wbg_generation !== Zk && Mk("Pmk");
        return Tk.Vddi(this.__wbg_ptr) >>> 0
      }
      pmk() {
        this.__wbg_generation !== Zk && Mk("Pmk");
        return Tk.zdlr(this.__wbg_ptr)
      }
      imk() {
        this.__wbg_generation !== Zk && Mk("Pmk");
        return Tk.Xg1b(this.__wbg_ptr) >>> 0
      }
      Imk() {
        this.__wbg_generation !== Zk && Mk("Pmk");
        return Tk.qPiy(this.__wbg_ptr) >>> 0
      }
      feed(kk) {
        this.__wbg_generation !== Zk && Mk("Pmk");
        return Tk.YmKr(this.__wbg_ptr, kk) >>> 0
      }
      constructor() {
        const kk = Tk.EZ2X();
        return this.__wbg_ptr = kk, this.__wbg_generation = Zk, nk.register(this, this.__wbg_ptr, this), this
      }
      Lmk() {
        this.__wbg_generation !== Zk && Mk("Pmk");
        return Tk.KLV2(this.__wbg_ptr) >>> 0
      }
      pGk() {
        this.__wbg_generation !== Zk && Mk("Pmk");
        return Tk.vCMM(this.__wbg_ptr) >>> 0
      }
      lmk(kk, mk, Gk) {
        this.__wbg_generation !== Zk && Mk("Pmk");
        return 0 !== Tk.cO8T(this.__wbg_ptr, kk, mk, Gk)
      }
      stage(kk) {
        this.__wbg_generation !== Zk && Mk("Pmk");
        return Tk.eV2E(this.__wbg_ptr, kk) >>> 0
      }
      step() {
        this.__wbg_generation !== Zk && Mk("Pmk");
        return Tk.rdx0(this.__wbg_ptr) >>> 0
      }
    }

    function ck(kk, mk) {
      const Gk = function(kk, mk, Gk) {
          if (void 0 === Gk) {
            const Gk = Lk.encode(kk),
              Qk = mk(Gk.length, 1) >>> 0;
            return gk().subarray(Qk, Qk + Gk.length).set(Gk), vk = Gk.length, Qk
          }
          let Qk = kk.length,
            hk = mk(Qk, 1) >>> 0;
          const ck = gk();
          let xk = 0;
          for (; xk < Qk; xk++) {
            const mk = kk.charCodeAt(xk);
            if (mk > 127) break;
            ck[hk + xk] = mk
          }
          if (xk !== Qk) {
            0 !== xk && (kk = kk.slice(xk)), hk = Gk(hk, Qk, Qk = xk + 3 * kk.length, 1) >>> 0;
            const mk = gk().subarray(hk + xk, hk + Qk);
            xk += Lk.encodeInto(kk, mk).written, hk = Gk(hk, Qk, xk, 1) >>> 0
          }
          return vk = xk, hk
        }(kk, Tk.NfIa, Tk.ODlE),
        Qk = vk,
        hk = Tk.WygH(Gk, Qk, mk);
      if (hk[1]) throw qk(hk[0])
    }

    function xk() {
      Tk.whZ3()
    }

    function Hk() {
      return Tk.Kh7z() >>> 0
    }

    function Jk() {
      return qk(Tk.cu3l())
    }

    function dk() {
      return {
        __proto__: null,
        h5e2: {
          __proto__: null,
          nvCH: function(kk, mk) {
            return ek(Error(Xk(kk, mk)))
          },
          owxr: function() {
            return ek(Tk.memory)
          },
          IHnT: function(kk, mk) {
            throw new Error(Xk(kk, mk))
          },
          ASLH: function(kk, mk) {
            console.error(Xk(kk, mk))
          },
          rYLO: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (hk.prototype[Symbol.dispose] = hk.prototype.free);
    let Zk = 0;

    function jk(kk) {
      if ("undefined" === typeof FinalizationRegistry) return {
        register: () => {},
        unregister: () => {}
      };
      const mk = Zk;
      return new FinalizationRegistry((Gk => {
        mk === Zk && void 0 !== Tk && kk(Gk)
      }))
    }

    function Mk(kk) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_recorder's ${kk} was used after its instance was recycled (__wbg_reset)`)
    }
    let nk = jk((kk => Tk.Hacw(kk, 1)));

    function ek(kk) {
      pk === lk.length && lk.push(lk.length + 1);
      const mk = pk;
      return pk = lk[mk], lk[mk] = kk, mk
    }

    function Xk(kk, mk) {
      return function(kk, mk) {
        Pk += mk, Pk >= Rk && (Ck = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Ck.decode(), Pk = mk);
        return Ck.decode(gk().subarray(kk, kk + mk))
      }(kk >>> 0, mk)
    }
    let Uk = null;

    function gk() {
      return null !== Uk && 0 !== Uk.byteLength || (Uk = new Uint8Array(Tk.memory.buffer)), Uk
    }
    let lk = new Array(1024).fill(void 0);
    lk.push(void 0, null, !0, !1);
    let pk = lk.length;

    function qk(kk) {
      const mk = function(kk) {
        return lk[kk]
      }(kk);
      return function(kk) {
        kk < 1028 || (lk[kk] = pk, pk = kk)
      }(kk), mk
    }
    let Ck = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    Ck.decode();
    const Rk = 2146435072;
    let Pk = 0;
    const Lk = new TextEncoder;
    "encodeInto" in Lk || (Lk.encodeInto = function(kk, mk) {
      const Gk = Lk.encode(kk);
      return mk.set(Gk), {
        read: kk.length,
        written: Gk.length
      }
    });
    let ik, Ik, Tk, vk = 0;

    function Sk(kk, mk) {
      return Ik = kk, Tk = kk.exports, ik = mk, Uk = null, Tk.Qihm(), Tk
    }

    function uk(kk) {
      if (void 0 !== Tk) return Tk;
      void 0 !== kk && (Object.getPrototypeOf(kk) === Object.prototype ? ({
        module: kk
      } = kk) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const mk = dk();
      kk instanceof WebAssembly.Module || (kk = new WebAssembly.Module(kk));
      return Sk(new WebAssembly.Instance(kk, mk), kk)
    }
    async function Dk(kk) {
      if (void 0 !== Tk) return Tk;
      void 0 !== kk && (Object.getPrototypeOf(kk) === Object.prototype ? ({
        module_or_path: kk
      } = kk) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const mk = dk();
      ("string" === typeof kk || "function" === typeof Request && kk instanceof Request || "function" === typeof URL && kk instanceof URL) && (kk = fetch(kk));
      const {
        instance: Gk,
        module: Qk
      } = await async function(kk, mk) {
        if ("function" === typeof Response && kk instanceof Response) {
          if (!kk.ok) throw new Error(`failed to fetch Wasm: ${kk.status} ${kk.statusText} fetching '${kk.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(kk, mk)
          } catch (Gk) {
            if (! function(kk) {
                switch (kk) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(kk.type) || "application/wasm" === kk.headers.get("Content-Type")) throw Gk;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", Gk)
          }
          const Qk = await kk.arrayBuffer();
          return await WebAssembly.instantiate(Qk, mk)
        } {
          const Gk = await WebAssembly.instantiate(kk, mk);
          return Gk instanceof WebAssembly.Instance ? {
            instance: Gk,
            module: kk
          } : Gk
        }
      }(await kk, mk);
      return Sk(Gk, Qk)
    }

    function ak() {
      Tk = void 0, Ik = void 0, Uk = null, lk = new Array(1024).fill(void 0), lk.push(void 0, null, !0, !1), pk = lk.length, Zk++, nk = jk((kk => Tk.Hacw(kk, 1)))
    }
    var wk = Gk(3363),
      Ek = Gk(10358);
    const Yk = 2;
    class Ok extends Error {
      stage;
      constructor(kk, mk) {
        super((0, wk.C)(kk, mk), {
          cause: mk
        }), this.name = "BloxdRecorderWasmError", this.stage = kk
      }
    }
    let Kk = null;
    const bk = function(kk) {
      let mk = null,
        Gk = null,
        Qk = null,
        hk = null;
      const ck = async () => {
        let Gk = null;
        try {
          return Gk = mk ??= (0, wk.E)(kk.url(), (0, Ek.c)(kk.name, "optional")), await Gk
        } catch (Qk) {
          throw mk === Gk && (mk = null), kk.error((0, wk.I)(Qk), Qk)
        }
      };
      return {
        load: () => {
          if (hk) return Promise.reject(hk);
          if (Gk) return Gk;
          const mk = (async () => {
            const mk = await ck();
            try {
              await kk.init(mk)
            } catch (Gk) {
              throw kk.error("instantiate", Gk)
            }
            return kk.bindings
          })();
          Gk = mk, Qk = mk;
          const xk = () => {
            Qk === mk && (Qk = null)
          };
          return mk.then(xk, (() => {
            xk(), Gk === mk && (Gk = null)
          })), mk
        },
        prefetch: async () => {
          hk || Gk || await ck()
        },
        markTrapped: mk => (hk ??= kk.error("call", mk), hk),
        unload: () => {
          hk || !kk.reset || Qk || (kk.reset(), Gk = null)
        }
      }
    }({
      name: "bloxd_wasm_recorder",
      url: () => new Gk.U(Gk(65330)),
      init: async kk => {
        await Dk({
          module_or_path: kk
        }), Kk = Jk()
      },
      bindings: Qk,
      error: (kk, mk) => new Ok(kk, mk),
      reset: () => {
        ak(), Kk = null
      }
    });

    function tk() {
      return bk.load()
    }

    function Bk() {
      return bk.prefetch()
    }

    function Nk(kk) {
      return bk.markTrapped(kk)
    }

    function Wk() {
      bk.unload()
    }

    function Vk() {
      return Kk?.buffer.byteLength ?? 0
    }
  },
  10358: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => xk
    });
    var Qk = Gk(3363);
    const hk = {
      bloxd_wasm: () => "1588cb9bbdee13f0053759b5a58740c0f1fa26c3a2dd67120be4d43ae1b5bbaf",
      bloxd_wasm_client: () => "76e233cfbf52a556d608282fc9ff8a1d30d2cbcb09e6f2b0ce78f6d33806433b",
      bloxd_wasm_workers: () => "acb2639dd31e8995720a2bdd32eef36e4e9961076f9378e998a8ff2ea6af3ddd",
      bloxd_wasm_models: () => "765a12d1f152b7a90d24cbe5ff2fbb41cc99e52b981225f3486e07cd111ca950",
      bloxd_wasm_webgpu: () => "87b175f232207d5be32030488dde2c6628903d144fdb599f8ef24db4c87267c3",
      bloxd_wasm_webgl: () => "22913a9318f812e94a363042831d002136b634cc4d8bcf26b0db7047e1290c58",
      bloxd_wasm_webgl1: () => "3a50a6d447ccace5c7159178f38c261aee252e6f13008c6700de2622a44947d7",
      bloxd_wasm_replay: () => "f97cd3f32f2d450e49d6c5b2f9667582524c9288e189b5bb24dd404e6b20d517",
      bloxd_wasm_recorder: () => "e85551c38d36dd885fc71dc82efcfc8501283652f763a4de1f61f61875385c06",
      bloxd_wasm_anim: () => "769b662ea827ada901daa79597f57f7037362c3ad13b2378edc432042e28b692",
      bloxd_wasm_textures: () => "bb7e919be9910aaa703af5eecd0c919a54eb1f94bf38e82f3fc3222b84713507",
      bloxd_wasm_shader_pack: () => "678d91441cee240b68f01589804c9e0dcaaf9369253c7272497c27b03035a76b"
    };
    var ck = Gk(7574);

    function xk(kk, mk) {
      const Gk = Object.prototype.hasOwnProperty.call(hk, kk) ? hk[kk]() : void 0;
      if (void 0 !== Gk) return {
        sha256: Gk,
        onMismatch: () => {
          (0, ck.p)(kk, mk)
        },
        onReloaded: () => {
          (0, ck.p)(kk, "reload")
        }
      };
      throw new Qk.l(`${kk} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);