export const id = 91;
export const ids = [91];
export const modules = {
  65340: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/bloxd_wasm_replay_bg.b263b152289ae7aa68f9.wasm"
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
  },
  65338: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      BloxdReplayWasmError: () => Kk,
      loadReplayModule: () => zk,
      markReplayTrapped: () => Fk,
      replayMemoryBytes: () => yk,
      unloadReplayModule: () => Ak
    });
    var Qk = {};
    Gk.r(Qk), Gk.d(Qk, {
      Tmk: () => hk,
      Dn: () => Ek,
      BG: () => ck,
      default: () => wk,
      initSync: () => ak,
      HQ: () => xk,
      A_: () => Hk,
      vmk: () => Jk
    });
    class hk {
      __destroy_into_raw() {
        this.__wbg_generation !== Zk && Mk("Tmk");
        const kk = this.__wbg_ptr;
        return this.__wbg_ptr = 0, nk.unregister(this), kk
      }
      free() {
        if (this.__wbg_generation !== Zk) return void(this.__wbg_ptr = 0);
        const kk = this.__destroy_into_raw();
        Sk.d2ot(kk, 0)
      }
      Dmk(kk, mk, Gk, Qk, hk, ck) {
        this.__wbg_generation !== Zk && Mk("Tmk"), Sk.ywif(this.__wbg_ptr, kk, mk, Gk, Qk, hk, ck)
      }
      close() {
        this.__wbg_generation !== Zk && Mk("Tmk"), Sk.vnZG(this.__wbg_ptr)
      }
      crop(kk, mk) {
        this.__wbg_generation !== Zk && Mk("Tmk"), Sk.KRp2(this.__wbg_ptr, kk, mk)
      }
      Emk(kk, mk) {
        this.__wbg_generation !== Zk && Mk("Tmk"), Sk.DZ8l(this.__wbg_ptr, kk, mk)
      }
      Omk() {
        this.__wbg_generation !== Zk && Mk("Tmk");
        return Sk.OnP0(this.__wbg_ptr) >>> 0
      }
      Ymk() {
        this.__wbg_generation !== Zk && Mk("Tmk");
        return Sk.uPRU(this.__wbg_ptr) >>> 0
      }
      Kmk() {
        this.__wbg_generation !== Zk && Mk("Tmk");
        return Sk.Hzv3(this.__wbg_ptr) >>> 0
      }
      bmk() {
        this.__wbg_generation !== Zk && Mk("Tmk");
        return Sk.HV7X(this.__wbg_ptr) >>> 0
      }
      wmk(kk, mk) {
        this.__wbg_generation !== Zk && Mk("Tmk"), Sk.HA61(this.__wbg_ptr, kk, mk)
      }
      constructor() {
        const kk = Sk.qkZZ();
        return this.__wbg_ptr = kk, this.__wbg_generation = Zk, nk.register(this, this.__wbg_ptr, this), this
      }
      open() {
        this.__wbg_generation !== Zk && Mk("Tmk"), Sk.VWDr(this.__wbg_ptr)
      }
      Lmk() {
        this.__wbg_generation !== Zk && Mk("Tmk");
        return Sk.gnuS(this.__wbg_ptr) >>> 0
      }
      pause() {
        this.__wbg_generation !== Zk && Mk("Tmk"), Sk.chf1(this.__wbg_ptr)
      }
      play() {
        this.__wbg_generation !== Zk && Mk("Tmk"), Sk.aknU(this.__wbg_ptr)
      }
      save() {
        this.__wbg_generation !== Zk && Mk("Tmk");
        return Sk.M31P(this.__wbg_ptr) >>> 0
      }
      tmk() {
        this.__wbg_generation !== Zk && Mk("Tmk"), Sk.CPXx(this.__wbg_ptr)
      }
      seek(kk, mk) {
        this.__wbg_generation !== Zk && Mk("Tmk"), Sk.lJFw(this.__wbg_ptr, kk, mk)
      }
      Nmk(kk) {
        this.__wbg_generation !== Zk && Mk("Tmk"), Sk.rLTy(this.__wbg_ptr, kk)
      }
      Smk(kk) {
        this.__wbg_generation !== Zk && Mk("Tmk");
        const mk = Ck(kk, Sk.NOTL, Sk.jmA9),
          Gk = uk;
        Sk.gp2a(this.__wbg_ptr, mk, Gk)
      }
      amk(kk, mk) {
        this.__wbg_generation !== Zk && Mk("Tmk");
        const Gk = function(kk, mk) {
            const Gk = mk(8 * kk.length, 8) >>> 0;
            return function() {
              null !== Xk && 0 !== Xk.byteLength || (Xk = new Float64Array(Sk.memory.buffer));
              return Xk
            }().set(kk, Gk / 8), uk = kk.length, Gk
          }(mk, Sk.NOTL),
          Qk = uk;
        Sk.YWn5(this.__wbg_ptr, kk, Gk, Qk)
      }
      umk(kk, mk) {
        this.__wbg_generation !== Zk && Mk("Tmk"), Sk.lzrw(this.__wbg_ptr, kk, mk)
      }
      Bmk(kk) {
        this.__wbg_generation !== Zk && Mk("Tmk"), Sk.UA89(this.__wbg_ptr, kk)
      }
      stage(kk) {
        this.__wbg_generation !== Zk && Mk("Tmk");
        return Sk.kiQ0(this.__wbg_ptr, kk) >>> 0
      }
      step(kk, mk) {
        this.__wbg_generation !== Zk && Mk("Tmk");
        return Sk.l1OB(this.__wbg_ptr, kk, mk) >>> 0
      }
    }

    function ck(kk, mk) {
      const Gk = Ck(kk, Sk.NOTL, Sk.jmA9),
        Qk = uk,
        hk = Sk.EXFB(Gk, Qk, mk);
      if (hk[1]) throw Rk(hk[0])
    }

    function xk() {
      Sk.SR37()
    }

    function Hk() {
      return Sk.YVIx() >>> 0
    }

    function Jk() {
      return Rk(Sk.pM9a())
    }

    function dk() {
      return {
        __proto__: null,
        n1mO: {
          __proto__: null,
          o2Ly: function(kk, mk) {
            return ek(Error(Uk(kk, mk)))
          },
          mgZU: function() {
            return ek(Sk.memory)
          },
          Cnzt: function(kk, mk) {
            throw new Error(Uk(kk, mk))
          },
          E0J6: function(kk, mk) {
            console.error(Uk(kk, mk))
          },
          SFbx: function() {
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
        mk === Zk && void 0 !== Sk && kk(Gk)
      }))
    }

    function Mk(kk) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_replay's ${kk} was used after its instance was recycled (__wbg_reset)`)
    }
    let nk = jk((kk => Sk.d2ot(kk, 1)));

    function ek(kk) {
      qk === pk.length && pk.push(pk.length + 1);
      const mk = qk;
      return qk = pk[mk], pk[mk] = kk, mk
    }
    let Xk = null;

    function Uk(kk, mk) {
      return function(kk, mk) {
        ik += mk, ik >= Lk && (Pk = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Pk.decode(), ik = mk);
        return Pk.decode(lk().subarray(kk, kk + mk))
      }(kk >>> 0, mk)
    }
    let gk = null;

    function lk() {
      return null !== gk && 0 !== gk.byteLength || (gk = new Uint8Array(Sk.memory.buffer)), gk
    }
    let pk = new Array(1024).fill(void 0);
    pk.push(void 0, null, !0, !1);
    let qk = pk.length;

    function Ck(kk, mk, Gk) {
      if (void 0 === Gk) {
        const Gk = Ik.encode(kk),
          Qk = mk(Gk.length, 1) >>> 0;
        return lk().subarray(Qk, Qk + Gk.length).set(Gk), uk = Gk.length, Qk
      }
      let Qk = kk.length,
        hk = mk(Qk, 1) >>> 0;
      const ck = lk();
      let xk = 0;
      for (; xk < Qk; xk++) {
        const mk = kk.charCodeAt(xk);
        if (mk > 127) break;
        ck[hk + xk] = mk
      }
      if (xk !== Qk) {
        0 !== xk && (kk = kk.slice(xk)), hk = Gk(hk, Qk, Qk = xk + 3 * kk.length, 1) >>> 0;
        const mk = lk().subarray(hk + xk, hk + Qk);
        xk += Ik.encodeInto(kk, mk).written, hk = Gk(hk, Qk, xk, 1) >>> 0
      }
      return uk = xk, hk
    }

    function Rk(kk) {
      const mk = function(kk) {
        return pk[kk]
      }(kk);
      return function(kk) {
        kk < 1028 || (pk[kk] = qk, qk = kk)
      }(kk), mk
    }
    let Pk = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    Pk.decode();
    const Lk = 2146435072;
    let ik = 0;
    const Ik = new TextEncoder;
    "encodeInto" in Ik || (Ik.encodeInto = function(kk, mk) {
      const Gk = Ik.encode(kk);
      return mk.set(Gk), {
        read: kk.length,
        written: Gk.length
      }
    });
    let Tk, vk, Sk, uk = 0;

    function Dk(kk, mk) {
      return vk = kk, Sk = kk.exports, Tk = mk, Xk = null, gk = null, Sk.AYv9(), Sk
    }

    function ak(kk) {
      if (void 0 !== Sk) return Sk;
      void 0 !== kk && (Object.getPrototypeOf(kk) === Object.prototype ? ({
        module: kk
      } = kk) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const mk = dk();
      kk instanceof WebAssembly.Module || (kk = new WebAssembly.Module(kk));
      return Dk(new WebAssembly.Instance(kk, mk), kk)
    }
    async function wk(kk) {
      if (void 0 !== Sk) return Sk;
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
      return Dk(Gk, Qk)
    }

    function Ek() {
      Sk = void 0, vk = void 0, Xk = null, gk = null, pk = new Array(1024).fill(void 0), pk.push(void 0, null, !0, !1), qk = pk.length, Zk++, nk = jk((kk => Sk.d2ot(kk, 1)))
    }
    var Yk = Gk(3363),
      Ok = Gk(10358);
    class Kk extends Error {
      stage;
      constructor(kk, mk) {
        super((0, Yk.C)(kk, mk), {
          cause: mk
        }), this.name = "BloxdReplayWasmError", this.stage = kk
      }
    }
    let bk = null,
      tk = null,
      Bk = Promise.resolve(),
      Nk = 0,
      Wk = null,
      Vk = null;

    function zk() {
      if (Vk) return Promise.reject(Vk);
      if (tk) return tk;
      const kk = Nk,
        mk = Bk,
        hk = (async () => {
          let hk;
          await mk, bk ??= (0, Yk.E)(new Gk.U(Gk(65340)), (0, Ok.c)("bloxd_wasm_replay", "optional"));
          try {
            hk = await bk
          } catch (ck) {
            throw bk = null, new Kk((0, Yk.I)(ck), ck)
          }
          if (kk !== Nk) throw new Kk("instantiate", new Error("unloaded while loading"));
          try {
            await wk({
              module_or_path: hk
            })
          } catch (ck) {
            throw Ek(), new Kk("instantiate", ck)
          }
          if (kk !== Nk) throw Ek(), new Kk("instantiate", new Error("unloaded while loading"));
          return Wk = Jk(), Qk
        })();
      return tk = hk, Bk = hk.catch((() => {})), hk.catch((() => {
        tk === hk && (tk = null)
      })), hk
    }

    function Ak() {
      Vk || fk()
    }

    function yk() {
      return Wk?.buffer.byteLength ?? 0
    }

    function Fk(kk) {
      return Vk || (Vk = new Kk("call", kk), fk()), Vk
    }

    function fk() {
      Nk++, Ek(), tk = null, Wk = null
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);