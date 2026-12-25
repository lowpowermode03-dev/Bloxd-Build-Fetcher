export const id = 92;
export const ids = [92];
export const modules = {
  65184: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/bloxd_wasm_replay_bg.9be7123991bbed8d717c.wasm"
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
  },
  65176: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      BloxdReplayWasmError: () => ut,
      loadReplayModule: () => et,
      markReplayTrapped: () => It,
      replayMemoryBytes: () => vt,
      unloadReplayModule: () => Ht
    });
    var kt = {};
    Bt.r(kt), Bt.d(kt, {
      Urt: () => St,
      PU: () => Ct,
      qt: () => Nt,
      default: () => st,
      initSync: () => pt,
      It: () => gt,
      y_: () => Lt,
      Mrt: () => Yt
    });
    class St {
      __destroy_into_raw() {
        this.__wbg_generation !== dt && nt("Urt");
        const tt = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Ut.unregister(this), tt
      }
      free() {
        if (this.__wbg_generation !== dt) return void(this.__wbg_ptr = 0);
        const tt = this.__destroy_into_raw();
        mt.fmGf(tt, 0)
      }
      frt(tt, rt, Bt, kt, St, Nt) {
        this.__wbg_generation !== dt && nt("Urt"), mt.WnAv(this.__wbg_ptr, tt, rt, Bt, kt, St, Nt)
      }
      close() {
        this.__wbg_generation !== dt && nt("Urt"), mt.mOXv(this.__wbg_ptr)
      }
      crop(tt, rt) {
        this.__wbg_generation !== dt && nt("Urt"), mt.xqqW(this.__wbg_ptr, tt, rt)
      }
      Xrt(tt, rt) {
        this.__wbg_generation !== dt && nt("Urt"), mt.Nv0L(this.__wbg_ptr, tt, rt)
      }
      wrt() {
        this.__wbg_generation !== dt && nt("Urt");
        return mt.DJ98(this.__wbg_ptr) >>> 0
      }
      Qrt() {
        this.__wbg_generation !== dt && nt("Urt");
        return mt.kd4h(this.__wbg_ptr) >>> 0
      }
      hrt() {
        this.__wbg_generation !== dt && nt("Urt");
        return mt.Zh8M(this.__wbg_ptr) >>> 0
      }
      Ort() {
        this.__wbg_generation !== dt && nt("Urt");
        return mt.xmWV(this.__wbg_ptr) >>> 0
      }
      Zrt(tt, rt) {
        this.__wbg_generation !== dt && nt("Urt"), mt.nyaN(this.__wbg_ptr, tt, rt)
      }
      constructor() {
        const tt = mt.ZEWl();
        return this.__wbg_ptr = tt, this.__wbg_generation = dt, Ut.register(this, this.__wbg_ptr, this), this
      }
      open() {
        this.__wbg_generation !== dt && nt("Urt"), mt.Rw1v(this.__wbg_ptr)
      }
      Drt() {
        this.__wbg_generation !== dt && nt("Urt");
        return mt.Wtdb(this.__wbg_ptr) >>> 0
      }
      pause() {
        this.__wbg_generation !== dt && nt("Urt"), mt.vTP0(this.__wbg_ptr)
      }
      play() {
        this.__wbg_generation !== dt && nt("Urt"), mt.AHDI(this.__wbg_ptr)
      }
      save() {
        this.__wbg_generation !== dt && nt("Urt");
        return mt.CQbq(this.__wbg_ptr) >>> 0
      }
      jrt() {
        this.__wbg_generation !== dt && nt("Urt"), mt.Ud6B(this.__wbg_ptr)
      }
      seek(tt, rt) {
        this.__wbg_generation !== dt && nt("Urt"), mt.QG6S(this.__wbg_ptr, tt, rt)
      }
      crt(tt) {
        this.__wbg_generation !== dt && nt("Urt"), mt.kYkZ(this.__wbg_ptr, tt)
      }
      irt(tt) {
        this.__wbg_generation !== dt && nt("Urt");
        const rt = Qt(tt, mt.Ib7B, mt.SJWd),
          Bt = yt;
        mt.dT0Q(this.__wbg_ptr, rt, Bt)
      }
      Krt(tt, rt) {
        this.__wbg_generation !== dt && nt("Urt");
        const Bt = function(tt, rt) {
            const Bt = rt(8 * tt.length, 8) >>> 0;
            return function() {
              null !== it && 0 !== it.byteLength || (it = new Float64Array(mt.memory.buffer));
              return it
            }().set(tt, Bt / 8), yt = tt.length, Bt
          }(rt, mt.Ib7B),
          kt = yt;
        mt.sLJD(this.__wbg_ptr, tt, Bt, kt)
      }
      Wrt(tt, rt) {
        this.__wbg_generation !== dt && nt("Urt"), mt.uuO2(this.__wbg_ptr, tt, rt)
      }
      Prt(tt) {
        this.__wbg_generation !== dt && nt("Urt"), mt.aYUg(this.__wbg_ptr, tt)
      }
      stage(tt) {
        this.__wbg_generation !== dt && nt("Urt");
        return mt.mz3Y(this.__wbg_ptr, tt) >>> 0
      }
      step(tt, rt) {
        this.__wbg_generation !== dt && nt("Urt");
        return mt.XD6q(this.__wbg_ptr, tt, rt) >>> 0
      }
    }

    function Nt(tt, rt) {
      const Bt = Qt(tt, mt.Ib7B, mt.SJWd),
        kt = yt,
        St = mt.CRsI(Bt, kt, rt);
      if (St[1]) throw wt(St[0])
    }

    function gt() {
      mt.YixP()
    }

    function Lt() {
      return mt.PnQ1() >>> 0
    }

    function Yt() {
      return wt(mt.H4vN())
    }

    function Dt() {
      return {
        __proto__: null,
        qm26: {
          __proto__: null,
          eNuw: function(tt, rt) {
            return Mt(Error(Wt(tt, rt)))
          },
          jQ3J: function() {
            return Mt(mt.memory)
          },
          eBrA: function(tt, rt) {
            throw new Error(Wt(tt, rt))
          },
          EL6E: function(tt, rt) {
            console.error(Wt(tt, rt))
          },
          KIUs: function() {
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
        rt === dt && void 0 !== mt && tt(Bt)
      }))
    }

    function nt(tt) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_replay's ${tt} was used after its instance was recycled (__wbg_reset)`)
    }
    let Ut = xt((tt => mt.fmGf(tt, 1)));

    function Mt(tt) {
      Xt === Zt.length && Zt.push(Zt.length + 1);
      const rt = Xt;
      return Xt = Zt[rt], Zt[rt] = tt, rt
    }
    let it = null;

    function Wt(tt, rt) {
      return function(tt, rt) {
        jt += rt, jt >= Ot && (ht = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), ht.decode(), jt = rt);
        return ht.decode(Kt().subarray(tt, tt + rt))
      }(tt >>> 0, rt)
    }
    let ft = null;

    function Kt() {
      return null !== ft && 0 !== ft.byteLength || (ft = new Uint8Array(mt.memory.buffer)), ft
    }
    let Zt = new Array(1024).fill(void 0);
    Zt.push(void 0, null, !0, !1);
    let Xt = Zt.length;

    function Qt(tt, rt, Bt) {
      if (void 0 === Bt) {
        const Bt = Pt.encode(tt),
          kt = rt(Bt.length, 1) >>> 0;
        return Kt().subarray(kt, kt + Bt.length).set(Bt), yt = Bt.length, kt
      }
      let kt = tt.length,
        St = rt(kt, 1) >>> 0;
      const Nt = Kt();
      let gt = 0;
      for (; gt < kt; gt++) {
        const rt = tt.charCodeAt(gt);
        if (rt > 127) break;
        Nt[St + gt] = rt
      }
      if (gt !== kt) {
        0 !== gt && (tt = tt.slice(gt)), St = Bt(St, kt, kt = gt + 3 * tt.length, 1) >>> 0;
        const rt = Kt().subarray(St + gt, St + kt);
        gt += Pt.encodeInto(tt, rt).written, St = Bt(St, kt, gt, 1) >>> 0
      }
      return yt = gt, St
    }

    function wt(tt) {
      const rt = function(tt) {
        return Zt[tt]
      }(tt);
      return function(tt) {
        tt < 1028 || (Zt[tt] = Xt, Xt = tt)
      }(tt), rt
    }
    let ht = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    ht.decode();
    const Ot = 2146435072;
    let jt = 0;
    const Pt = new TextEncoder;
    "encodeInto" in Pt || (Pt.encodeInto = function(tt, rt) {
      const Bt = Pt.encode(tt);
      return rt.set(Bt), {
        read: tt.length,
        written: Bt.length
      }
    });
    let ct, bt, mt, yt = 0;

    function Ft(tt, rt) {
      return bt = tt, mt = tt.exports, ct = rt, it = null, ft = null, mt.TYTn(), mt
    }

    function pt(tt) {
      if (void 0 !== mt) return mt;
      void 0 !== tt && (Object.getPrototypeOf(tt) === Object.prototype ? ({
        module: tt
      } = tt) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const rt = Dt();
      tt instanceof WebAssembly.Module || (tt = new WebAssembly.Module(tt));
      return Ft(new WebAssembly.Instance(tt, rt), tt)
    }
    async function st(tt) {
      if (void 0 !== mt) return mt;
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
      return Ft(Bt, kt)
    }

    function Ct() {
      mt = void 0, bt = void 0, it = null, ft = null, Zt = new Array(1024).fill(void 0), Zt.push(void 0, null, !0, !1), Xt = Zt.length, dt++, Ut = xt((tt => mt.fmGf(tt, 1)))
    }
    var Vt = Bt(3304),
      Tt = Bt(10625);
    class ut extends Error {
      stage;
      constructor(tt, rt) {
        super((0, Vt.D)(tt, rt), {
          cause: rt
        }), this.name = "BloxdReplayWasmError", this.stage = tt
      }
    }
    let Jt = null,
      At = null,
      qt = Promise.resolve(),
      zt = 0,
      lt = null,
      ot = null;

    function et() {
      if (ot) return Promise.reject(ot);
      if (At) return At;
      const tt = zt,
        rt = qt,
        St = (async () => {
          let St;
          await rt, Jt ??= (0, Vt.F)(new Bt.U(Bt(65184)), (0, Tt.c)("bloxd_wasm_replay", "optional"));
          try {
            St = await Jt
          } catch (Nt) {
            throw Jt = null, new ut((0, Vt.K)(Nt), Nt)
          }
          if (tt !== zt) throw new ut("instantiate", new Error("unloaded while loading"));
          try {
            await st({
              module_or_path: St
            })
          } catch (Nt) {
            throw Ct(), new ut("instantiate", Nt)
          }
          if (tt !== zt) throw Ct(), new ut("instantiate", new Error("unloaded while loading"));
          return lt = Yt(), kt
        })();
      return At = St, qt = St.catch((() => {})), St.catch((() => {
        At === St && (At = null)
      })), St
    }

    function Ht() {
      ot || Gt()
    }

    function vt() {
      return lt?.buffer.byteLength ?? 0
    }

    function It(tt) {
      return ot || (ot = new ut("call", tt), Gt()), ot
    }

    function Gt() {
      zt++, Ct(), At = null, lt = null
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);