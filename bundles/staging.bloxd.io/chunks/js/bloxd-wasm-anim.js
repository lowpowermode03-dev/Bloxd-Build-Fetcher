export const id = 4;
export const ids = [4];
export const modules = {
  45237: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/bloxd_wasm_anim_bg.00639c4aa37f4a946a4d.wasm"
  },
  45231: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      BloxdAnimWasmError: () => Ek,
      compileAnimationPackInWasm: () => bk
    });
    var Qk = {};

    function hk(kk, mk, Gk, Qk, hk, ck) {
      const xk = lk(kk, Tk.lTBZ),
        Hk = vk,
        Jk = lk(mk, Tk.lTBZ),
        dk = vk,
        Zk = lk(Gk, Tk.lTBZ),
        jk = vk,
        Mk = lk(Qk, Tk.lTBZ),
        ek = vk,
        Xk = lk(hk, Tk.lTBZ),
        Uk = vk;
      var pk = gk(ck) ? 0 : function(kk, mk) {
          const Gk = mk(1 * kk.length, 1) >>> 0;
          return nk().set(kk, Gk / 1), vk = kk.length, Gk
        }(ck, Tk.lTBZ),
        Ck = vk;
      const Rk = Tk.cucA(xk, Hk, Jk, dk, Zk, jk, Mk, ek, Xk, Uk, pk, Ck);
      if (Rk[3]) throw qk(Rk[2]);
      var Pk, Lk, ik = (Pk = Rk[0], Lk = Rk[1], Pk >>>= 0, nk().subarray(Pk / 1, Pk / 1 + Lk)).slice();
      return Tk.Cm0t(Rk[0], 1 * Rk[1], 1), ik
    }

    function ck(kk, mk) {
      const Gk = pk(kk, Tk.lTBZ, Tk.aplP),
        Qk = vk,
        hk = Tk.Y0qK(Gk, Qk, mk);
      if (hk[1]) throw qk(hk[0])
    }

    function xk() {
      Tk.QP93()
    }

    function Hk() {
      return {
        __proto__: null,
        uF5s: {
          __proto__: null,
          yABd: function(kk, mk) {
            return Jk(Error(jk(kk, mk)))
          },
          xiMA: function(kk, mk) {
            const Gk = ek(mk),
              Qk = "string" === typeof Gk ? Gk : void 0;
            var hk = gk(Qk) ? 0 : pk(Qk, Tk.lTBZ, Tk.aplP),
              ck = vk;
            Zk().setInt32(kk + 4, ck, !0), Zk().setInt32(kk + 0, hk, !0)
          },
          nWhp: function(kk, mk) {
            throw new Error(jk(kk, mk))
          },
          AK0n: function(kk, mk) {
            console.error(jk(kk, mk))
          },
          lfil: function(kk) {
            qk(kk)
          }
        }
      }
    }

    function Jk(kk) {
      Uk === Xk.length && Xk.push(Xk.length + 1);
      const mk = Uk;
      return Uk = Xk[mk], Xk[mk] = kk, mk
    }
    Gk.r(Qk), Gk.d(Qk, {
      Gmk: () => hk,
      BG: () => ck,
      default: () => Dk,
      initSync: () => uk,
      HQ: () => xk
    });
    let dk = null;

    function Zk() {
      return null !== dk && dk.buffer === Tk.memory.buffer || (dk = new DataView(Tk.memory.buffer)), dk
    }

    function jk(kk, mk) {
      return function(kk, mk) {
        Pk += mk, Pk >= Rk && (Ck = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Ck.decode(), Pk = mk);
        return Ck.decode(nk().subarray(kk, kk + mk))
      }(kk >>> 0, mk)
    }
    let Mk = null;

    function nk() {
      return null !== Mk && 0 !== Mk.byteLength || (Mk = new Uint8Array(Tk.memory.buffer)), Mk
    }

    function ek(kk) {
      return Xk[kk]
    }
    let Xk = new Array(1024).fill(void 0);
    Xk.push(void 0, null, !0, !1);
    let Uk = Xk.length;

    function gk(kk) {
      return void 0 === kk || null === kk
    }

    function lk(kk, mk) {
      const Gk = mk(4 * kk.length, 4) >>> 0,
        Qk = Zk();
      for (let hk = 0; hk < kk.length; hk++) Qk.setUint32(Gk + 4 * hk, Jk(kk[hk]), !0);
      return vk = kk.length, Gk
    }

    function pk(kk, mk, Gk) {
      if (void 0 === Gk) {
        const Gk = Lk.encode(kk),
          Qk = mk(Gk.length, 1) >>> 0;
        return nk().subarray(Qk, Qk + Gk.length).set(Gk), vk = Gk.length, Qk
      }
      let Qk = kk.length,
        hk = mk(Qk, 1) >>> 0;
      const ck = nk();
      let xk = 0;
      for (; xk < Qk; xk++) {
        const mk = kk.charCodeAt(xk);
        if (mk > 127) break;
        ck[hk + xk] = mk
      }
      if (xk !== Qk) {
        0 !== xk && (kk = kk.slice(xk)), hk = Gk(hk, Qk, Qk = xk + 3 * kk.length, 1) >>> 0;
        const mk = nk().subarray(hk + xk, hk + Qk);
        xk += Lk.encodeInto(kk, mk).written, hk = Gk(hk, Qk, xk, 1) >>> 0
      }
      return vk = xk, hk
    }

    function qk(kk) {
      const mk = ek(kk);
      return function(kk) {
        kk < 1028 || (Xk[kk] = Uk, Uk = kk)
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
      return Ik = kk, Tk = kk.exports, ik = mk, dk = null, Mk = null, Tk.JCuU(), Tk
    }

    function uk(kk) {
      if (void 0 !== Tk) return Tk;
      void 0 !== kk && (Object.getPrototypeOf(kk) === Object.prototype ? ({
        module: kk
      } = kk) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const mk = Hk();
      kk instanceof WebAssembly.Module || (kk = new WebAssembly.Module(kk));
      return Sk(new WebAssembly.Instance(kk, mk), kk)
    }
    async function Dk(kk) {
      if (void 0 !== Tk) return Tk;
      void 0 !== kk && (Object.getPrototypeOf(kk) === Object.prototype ? ({
        module_or_path: kk
      } = kk) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const mk = Hk();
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
    var ak = Gk(3363),
      wk = Gk(10358);
    class Ek extends Error {
      stage;
      constructor(kk, mk) {
        super((0, ak.C)(kk, mk), {
          cause: mk
        }), this.name = "BloxdAnimWasmError", this.stage = kk
      }
    }
    let Yk = null,
      Ok = null;

    function Kk() {
      if (Ok) throw Ok
    }
    async function bk(kk, mk, hk) {
      Kk();
      const ck = await (Yk ??= (async () => {
        let kk;
        try {
          kk = await (0, ak.E)(new Gk.U(Gk(45237)), (0, wk.c)("bloxd_wasm_anim", "optional"))
        } catch (mk) {
          throw new Ek((0, ak.I)(mk), mk)
        }
        try {
          await Dk({
            module_or_path: kk
          })
        } catch (mk) {
          throw new Ek("instantiate", mk)
        }
        return Qk
      })(), Yk.catch((() => {
        Yk = null
      })), Yk);
      Kk();
      try {
        return ck.Gmk(Object.entries(kk).flat(), [...mk.mobTypes], [...mk.vehicleTypes], [...mk.mobAiStates], [...mk.playerPoses], "builtIns" in hk ? hk.builtIns : void 0)
      } catch (xk) {
        const kk = new Ek("call", xk);
        throw xk instanceof WebAssembly.RuntimeError && (Ok = kk), kk
      }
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