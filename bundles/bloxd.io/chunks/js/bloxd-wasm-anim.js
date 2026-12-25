export const id = 4;
export const ids = [4];
export const modules = {
  45316: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/bloxd_wasm_anim_bg.3c6b0f9a84301dbf75c9.wasm"
  },
  45308: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      BloxdAnimWasmError: () => Ct,
      compileAnimationPackInWasm: () => Jt
    });
    var kt = {};

    function St(tt, rt, Bt, kt, St, Nt) {
      const gt = Kt(tt, ct.HaN8),
        Lt = bt,
        Yt = Kt(rt, ct.HaN8),
        Dt = bt,
        dt = Kt(Bt, ct.HaN8),
        xt = bt,
        nt = Kt(kt, ct.HaN8),
        Mt = bt,
        it = Kt(St, ct.HaN8),
        Wt = bt;
      var Zt = ft(Nt) ? 0 : function(tt, rt) {
          const Bt = rt(1 * tt.length, 1) >>> 0;
          return Ut().set(tt, Bt / 1), bt = tt.length, Bt
        }(Nt, ct.HaN8),
        Qt = bt;
      const wt = ct.pEl2(gt, Lt, Yt, Dt, dt, xt, nt, Mt, it, Wt, Zt, Qt);
      if (wt[3]) throw Xt(wt[2]);
      var ht, Ot, jt = (ht = wt[0], Ot = wt[1], ht >>>= 0, Ut().subarray(ht / 1, ht / 1 + Ot)).slice();
      return ct.akFM(wt[0], 1 * wt[1], 1), jt
    }

    function Nt(tt, rt) {
      const Bt = Zt(tt, ct.HaN8, ct.nEnk),
        kt = bt,
        St = ct.h9oM(Bt, kt, rt);
      if (St[1]) throw Xt(St[0])
    }

    function gt() {
      ct.uJiJ()
    }

    function Lt() {
      return {
        __proto__: null,
        gjqS: {
          __proto__: null,
          ktpj: function(tt, rt) {
            return Yt(Error(xt(tt, rt)))
          },
          tR2c: function(tt, rt) {
            const Bt = Mt(rt),
              kt = "string" === typeof Bt ? Bt : void 0;
            var St = ft(kt) ? 0 : Zt(kt, ct.HaN8, ct.nEnk),
              Nt = bt;
            dt().setInt32(tt + 4, Nt, !0), dt().setInt32(tt + 0, St, !0)
          },
          Oq0P: function(tt, rt) {
            throw new Error(xt(tt, rt))
          },
          Q4gi: function(tt, rt) {
            console.error(xt(tt, rt))
          },
          SlU2: function(tt) {
            Xt(tt)
          }
        }
      }
    }

    function Yt(tt) {
      Wt === it.length && it.push(it.length + 1);
      const rt = Wt;
      return Wt = it[rt], it[rt] = tt, rt
    }
    Bt.r(kt), Bt.d(kt, {
      qtt: () => St,
      qt: () => Nt,
      default: () => Ft,
      initSync: () => yt,
      It: () => gt
    });
    let Dt = null;

    function dt() {
      return null !== Dt && Dt.buffer === ct.memory.buffer || (Dt = new DataView(ct.memory.buffer)), Dt
    }

    function xt(tt, rt) {
      return function(tt, rt) {
        ht += rt, ht >= wt && (Qt = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Qt.decode(), ht = rt);
        return Qt.decode(Ut().subarray(tt, tt + rt))
      }(tt >>> 0, rt)
    }
    let nt = null;

    function Ut() {
      return null !== nt && 0 !== nt.byteLength || (nt = new Uint8Array(ct.memory.buffer)), nt
    }

    function Mt(tt) {
      return it[tt]
    }
    let it = new Array(1024).fill(void 0);
    it.push(void 0, null, !0, !1);
    let Wt = it.length;

    function ft(tt) {
      return void 0 === tt || null === tt
    }

    function Kt(tt, rt) {
      const Bt = rt(4 * tt.length, 4) >>> 0,
        kt = dt();
      for (let St = 0; St < tt.length; St++) kt.setUint32(Bt + 4 * St, Yt(tt[St]), !0);
      return bt = tt.length, Bt
    }

    function Zt(tt, rt, Bt) {
      if (void 0 === Bt) {
        const Bt = Ot.encode(tt),
          kt = rt(Bt.length, 1) >>> 0;
        return Ut().subarray(kt, kt + Bt.length).set(Bt), bt = Bt.length, kt
      }
      let kt = tt.length,
        St = rt(kt, 1) >>> 0;
      const Nt = Ut();
      let gt = 0;
      for (; gt < kt; gt++) {
        const rt = tt.charCodeAt(gt);
        if (rt > 127) break;
        Nt[St + gt] = rt
      }
      if (gt !== kt) {
        0 !== gt && (tt = tt.slice(gt)), St = Bt(St, kt, kt = gt + 3 * tt.length, 1) >>> 0;
        const rt = Ut().subarray(St + gt, St + kt);
        gt += Ot.encodeInto(tt, rt).written, St = Bt(St, kt, gt, 1) >>> 0
      }
      return bt = gt, St
    }

    function Xt(tt) {
      const rt = Mt(tt);
      return function(tt) {
        tt < 1028 || (it[tt] = Wt, Wt = tt)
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
      return Pt = tt, ct = tt.exports, jt = rt, Dt = null, nt = null, ct.S0Ko(), ct
    }

    function yt(tt) {
      if (void 0 !== ct) return ct;
      void 0 !== tt && (Object.getPrototypeOf(tt) === Object.prototype ? ({
        module: tt
      } = tt) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const rt = Lt();
      tt instanceof WebAssembly.Module || (tt = new WebAssembly.Module(tt));
      return mt(new WebAssembly.Instance(tt, rt), tt)
    }
    async function Ft(tt) {
      if (void 0 !== ct) return ct;
      void 0 !== tt && (Object.getPrototypeOf(tt) === Object.prototype ? ({
        module_or_path: tt
      } = tt) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const rt = Lt();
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
    var pt = Bt(3304),
      st = Bt(10625);
    class Ct extends Error {
      stage;
      constructor(tt, rt) {
        super((0, pt.D)(tt, rt), {
          cause: rt
        }), this.name = "BloxdAnimWasmError", this.stage = tt
      }
    }
    let Vt = null,
      Tt = null;

    function ut() {
      if (Tt) throw Tt
    }
    async function Jt(tt, rt, St) {
      ut();
      const Nt = await (Vt ??= (async () => {
        let tt;
        try {
          tt = await (0, pt.F)(new Bt.U(Bt(45316)), (0, st.c)("bloxd_wasm_anim", "optional"))
        } catch (rt) {
          throw new Ct((0, pt.K)(rt), rt)
        }
        try {
          await Ft({
            module_or_path: tt
          })
        } catch (rt) {
          throw new Ct("instantiate", rt)
        }
        return kt
      })(), Vt.catch((() => {
        Vt = null
      })), Vt);
      ut();
      try {
        return Nt.qtt(Object.entries(tt).flat(), [...rt.mobTypes], [...rt.vehicleTypes], [...rt.mobAiStates], [...rt.playerPoses], "builtIns" in St ? St.builtIns : void 0)
      } catch (gt) {
        const tt = new Ct("call", gt);
        throw gt instanceof WebAssembly.RuntimeError && (Tt = tt), tt
      }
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