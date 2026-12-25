export const id = 91;
export const ids = [91];
export const modules = {
  65173: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/bloxd_wasm_recorder_bg.1d6a656aea6bdb285d68.wasm"
  },
  65166: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      BloxdRecorderWasmError: () => Tt,
      RECORDER_MODULE_ID: () => Vt,
      loadRecorderModule: () => At,
      markRecorderTrapped: () => zt,
      prefetchRecorderModule: () => qt,
      recorderMemoryBytes: () => ot,
      unloadRecorderModule: () => lt
    });
    var kt = {};
    Bt.r(kt), Bt.d(kt, {
      Yrt: () => St,
      PU: () => pt,
      qt: () => Nt,
      default: () => Ft,
      initSync: () => yt,
      It: () => gt,
      y_: () => Lt,
      grt: () => Yt
    });
    class St {
      __destroy_into_raw() {
        this.__wbg_generation !== dt && nt("Yrt");
        const tt = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Ut.unregister(this), tt
      }
      free() {
        if (this.__wbg_generation !== dt) return void(this.__wbg_ptr = 0);
        const tt = this.__destroy_into_raw();
        ct.J55P(tt, 0)
      }
      busy() {
        this.__wbg_generation !== dt && nt("Yrt");
        return 0 !== ct.NTNT(this.__wbg_ptr)
      }
      command(tt, rt) {
        this.__wbg_generation !== dt && nt("Yrt");
        return 0 !== ct.koc9(this.__wbg_ptr, tt, rt)
      }
      Lrt(tt) {
        this.__wbg_generation !== dt && nt("Yrt");
        return ct.qXWG(this.__wbg_ptr, tt) >>> 0
      }
      Nrt() {
        this.__wbg_generation !== dt && nt("Yrt"), ct.BHxU(this.__wbg_ptr)
      }
      Srt() {
        this.__wbg_generation !== dt && nt("Yrt");
        return ct.dCrJ(this.__wbg_ptr) >>> 0
      }
      krt() {
        this.__wbg_generation !== dt && nt("Yrt");
        return ct.A5Tz(this.__wbg_ptr)
      }
      drt() {
        this.__wbg_generation !== dt && nt("Yrt");
        return ct.bZc7(this.__wbg_ptr) >>> 0
      }
      xrt() {
        this.__wbg_generation !== dt && nt("Yrt");
        return ct.Yrw7(this.__wbg_ptr) >>> 0
      }
      feed(tt) {
        this.__wbg_generation !== dt && nt("Yrt");
        return ct.kSmm(this.__wbg_ptr, tt) >>> 0
      }
      constructor() {
        const tt = ct.BMgf();
        return this.__wbg_ptr = tt, this.__wbg_generation = dt, Ut.register(this, this.__wbg_ptr, this), this
      }
      Drt() {
        this.__wbg_generation !== dt && nt("Yrt");
        return ct.biuF(this.__wbg_ptr) >>> 0
      }
      Grt() {
        this.__wbg_generation !== dt && nt("Yrt");
        return ct.GVIe(this.__wbg_ptr) >>> 0
      }
      Brt(tt, rt, Bt) {
        this.__wbg_generation !== dt && nt("Yrt");
        return 0 !== ct.Fehg(this.__wbg_ptr, tt, rt, Bt)
      }
      stage(tt) {
        this.__wbg_generation !== dt && nt("Yrt");
        return ct.p7eo(this.__wbg_ptr, tt) >>> 0
      }
      step() {
        this.__wbg_generation !== dt && nt("Yrt");
        return ct.m05u(this.__wbg_ptr) >>> 0
      }
    }

    function Nt(tt, rt) {
      const Bt = function(tt, rt, Bt) {
          if (void 0 === Bt) {
            const Bt = Ot.encode(tt),
              kt = rt(Bt.length, 1) >>> 0;
            return ft().subarray(kt, kt + Bt.length).set(Bt), bt = Bt.length, kt
          }
          let kt = tt.length,
            St = rt(kt, 1) >>> 0;
          const Nt = ft();
          let gt = 0;
          for (; gt < kt; gt++) {
            const rt = tt.charCodeAt(gt);
            if (rt > 127) break;
            Nt[St + gt] = rt
          }
          if (gt !== kt) {
            0 !== gt && (tt = tt.slice(gt)), St = Bt(St, kt, kt = gt + 3 * tt.length, 1) >>> 0;
            const rt = ft().subarray(St + gt, St + kt);
            gt += Ot.encodeInto(tt, rt).written, St = Bt(St, kt, gt, 1) >>> 0
          }
          return bt = gt, St
        }(tt, ct.XSQO, ct.JhpF),
        kt = bt,
        St = ct.LxoE(Bt, kt, rt);
      if (St[1]) throw Xt(St[0])
    }

    function gt() {
      ct.Lk7p()
    }

    function Lt() {
      return ct.z3SL() >>> 0
    }

    function Yt() {
      return Xt(ct.wIyk())
    }

    function Dt() {
      return {
        __proto__: null,
        Wk6c: {
          __proto__: null,
          fgT5: function(tt, rt) {
            return Mt(Error(it(tt, rt)))
          },
          QH0E: function() {
            return Mt(ct.memory)
          },
          X1KV: function(tt, rt) {
            throw new Error(it(tt, rt))
          },
          iApI: function(tt, rt) {
            console.error(it(tt, rt))
          },
          DJgw: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (St.prototype[Symbol.dispose] = St.prototype.free);
    let dt = 0;

    function xt(tt) {
      if ("undefined" === typeof FinalizationRegistry) return {
        register: () => {},
        unregister: () => {}
      };
      const rt = dt;
      return new FinalizationRegistry((Bt => {
        rt === dt && void 0 !== ct && tt(Bt)
      }))
    }

    function nt(tt) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_recorder's ${tt} was used after its instance was recycled (__wbg_reset)`)
    }
    let Ut = xt((tt => ct.J55P(tt, 1)));

    function Mt(tt) {
      Zt === Kt.length && Kt.push(Kt.length + 1);
      const rt = Zt;
      return Zt = Kt[rt], Kt[rt] = tt, rt
    }

    function it(tt, rt) {
      return function(tt, rt) {
        ht += rt, ht >= wt && (Qt = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Qt.decode(), ht = rt);
        return Qt.decode(ft().subarray(tt, tt + rt))
      }(tt >>> 0, rt)
    }
    let Wt = null;

    function ft() {
      return null !== Wt && 0 !== Wt.byteLength || (Wt = new Uint8Array(ct.memory.buffer)), Wt
    }
    let Kt = new Array(1024).fill(void 0);
    Kt.push(void 0, null, !0, !1);
    let Zt = Kt.length;

    function Xt(tt) {
      const rt = function(tt) {
        return Kt[tt]
      }(tt);
      return function(tt) {
        tt < 1028 || (Kt[tt] = Zt, Zt = tt)
      }(tt), rt
    }
    let Qt = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    Qt.decode();
    const wt = 2146435072;
    let ht = 0;
    const Ot = new TextEncoder;
    "encodeInto" in Ot || (Ot.encodeInto = function(tt, rt) {
      const Bt = Ot.encode(tt);
      return rt.set(Bt), {
        read: tt.length,
        written: Bt.length
      }
    });
    let jt, Pt, ct, bt = 0;

    function mt(tt, rt) {
      return Pt = tt, ct = tt.exports, jt = rt, Wt = null, ct.OFzB(), ct
    }

    function yt(tt) {
      if (void 0 !== ct) return ct;
      void 0 !== tt && (Object.getPrototypeOf(tt) === Object.prototype ? ({
        module: tt
      } = tt) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const rt = Dt();
      tt instanceof WebAssembly.Module || (tt = new WebAssembly.Module(tt));
      return mt(new WebAssembly.Instance(tt, rt), tt)
    }
    async function Ft(tt) {
      if (void 0 !== ct) return ct;
      void 0 !== tt && (Object.getPrototypeOf(tt) === Object.prototype ? ({
        module_or_path: tt
      } = tt) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const rt = Dt();
      ("string" === typeof tt || "function" === typeof Request && tt instanceof Request || "function" === typeof URL && tt instanceof URL) && (tt = fetch(tt));
      const {
        instance: Bt,
        module: kt
      } = await async function(tt, rt) {
        if ("function" === typeof Response && tt instanceof Response) {
          if (!tt.ok) throw new Error(`failed to fetch Wasm: ${tt.status} ${tt.statusText} fetching '${tt.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(tt, rt)
          } catch (Bt) {
            if (! function(tt) {
                switch (tt) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(tt.type) || "application/wasm" === tt.headers.get("Content-Type")) throw Bt;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", Bt)
          }
          const kt = await tt.arrayBuffer();
          return await WebAssembly.instantiate(kt, rt)
        } {
          const Bt = await WebAssembly.instantiate(tt, rt);
          return Bt instanceof WebAssembly.Instance ? {
            instance: Bt,
            module: tt
          } : Bt
        }
      }(await tt, rt);
      return mt(Bt, kt)
    }

    function pt() {
      ct = void 0, Pt = void 0, Wt = null, Kt = new Array(1024).fill(void 0), Kt.push(void 0, null, !0, !1), Zt = Kt.length, dt++, Ut = xt((tt => ct.J55P(tt, 1)))
    }
    var st = Bt(3304),
      Ct = Bt(10625);
    const Vt = 2;
    class Tt extends Error {
      stage;
      constructor(tt, rt) {
        super((0, st.D)(tt, rt), {
          cause: rt
        }), this.name = "BloxdRecorderWasmError", this.stage = tt
      }
    }
    let ut = null;
    const Jt = function(tt) {
      let rt = null,
        Bt = null,
        kt = null,
        St = null;
      const Nt = async () => {
        let Bt = null;
        try {
          return Bt = rt ??= (0, st.F)(tt.url(), (0, Ct.c)(tt.name, "optional")), await Bt
        } catch (kt) {
          throw rt === Bt && (rt = null), tt.error((0, st.K)(kt), kt)
        }
      };
      return {
        load: () => {
          if (St) return Promise.reject(St);
          if (Bt) return Bt;
          const rt = (async () => {
            const rt = await Nt();
            try {
              await tt.init(rt)
            } catch (Bt) {
              throw tt.error("instantiate", Bt)
            }
            return tt.bindings
          })();
          Bt = rt, kt = rt;
          const gt = () => {
            kt === rt && (kt = null)
          };
          return rt.then(gt, (() => {
            gt(), Bt === rt && (Bt = null)
          })), rt
        },
        prefetch: async () => {
          St || Bt || await Nt()
        },
        markTrapped: rt => (St ??= tt.error("call", rt), St),
        unload: () => {
          St || !tt.reset || kt || (tt.reset(), Bt = null)
        }
      }
    }({
      name: "bloxd_wasm_recorder",
      url: () => new Bt.U(Bt(65173)),
      init: async tt => {
        await Ft({
          module_or_path: tt
        }), ut = Yt()
      },
      bindings: kt,
      error: (tt, rt) => new Tt(tt, rt),
      reset: () => {
        pt(), ut = null
      }
    });

    function At() {
      return Jt.load()
    }

    function qt() {
      return Jt.prefetch()
    }

    function zt(tt) {
      return Jt.markTrapped(tt)
    }

    function lt() {
      Jt.unload()
    }

    function ot() {
      return ut?.buffer.byteLength ?? 0
    }
  },
  10625: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => gt
    });
    var kt = Bt(3304);
    const St = {
      bloxd_wasm: () => "5f7389f643962d30e875121f9d26d13dc41ab75955bbdc9c9d83d76cda7fa151",
      bloxd_wasm_client: () => "990ebe5a5d70b6b140df244d39bf2a36d87317efc80687fde6fce4d7b4b2c60b",
      bloxd_wasm_workers: () => "c79f956ada8c073baa8b706d63f7e27f754d249d68bf6c77046487f7f185f69e",
      bloxd_wasm_models: () => "0d2b29a44b7a68a5cbc5f27bc9f4f943589a92489cf76c409699f33c466f1482",
      bloxd_wasm_webgpu: () => "328bc911e6c7b61e1ba346d71950fc655bbf4f32cc37f3687a603d9347f66086",
      bloxd_wasm_webgl: () => "4e99985893ec8e3b0d720390c6f9bdb4493d945d989a027bed82a3ee3c81ea56",
      bloxd_wasm_webgl1: () => "9163bf7230ad525ce190bba4907a800f735e5a1516499727037531045ff6d020",
      bloxd_wasm_replay: () => "b3bf9661bddf195ab704d231fc26b010701258615c5fe16bf90b9618ca6abb5b",
      bloxd_wasm_recorder: () => "0eb91aeae1cacde729fd4c5ee43dd3df8326a3a80cf5303c5ee977ee01355214",
      bloxd_wasm_anim: () => "28a0c4feaa7d2beb551d2cca0e97647691cdaf5c0ebe9e36d5e86eab0d5f1817",
      bloxd_wasm_textures: () => "06e4393b0098acbc8fbae8d661d0569cf71d862a61ad7de0957663e882848793",
      bloxd_wasm_shader_pack: () => "9afb7c672cf3e7b4c63b97df1c3e79ec7209fc784e1e701257c7533ca37d955c"
    };
    var Nt = Bt(7806);

    function gt(tt, rt) {
      const Bt = Object.prototype.hasOwnProperty.call(St, tt) ? St[tt]() : void 0;
      if (void 0 !== Bt) return {
        sha256: Bt,
        onMismatch: () => {
          (0, Nt.o)(tt, rt)
        },
        onReloaded: () => {
          (0, Nt.o)(tt, "reload")
        }
      };
      throw new kt.j(`${tt} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);