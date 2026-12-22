export const id = 198;
export const ids = [198];
export const modules = {
  10349: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      loadPageShaderPackCompiler: () => Xm
    });
    var Qk = {};
    Gk.r(Qk), Gk.d(Qk, {
      Mkk: () => hk,
      JN: () => ck,
      default: () => zk,
      Vmk: () => xk,
      zmk: () => Hk,
      initSync: () => Vk,
      HQ: () => Jk,
      lN: () => dk,
      Amk: () => Zk,
      ymk: () => jk,
      WE: () => Mk,
      Fmk: () => nk,
      bY: () => ek,
      fmk: () => Xk
    });
    class hk {
      static __wrap(kk) {
        const mk = Object.create(hk.prototype);
        return mk.__wbg_ptr = kk, gk.register(mk, mk.__wbg_ptr, mk), mk
      }
      __destroy_into_raw() {
        const kk = this.__wbg_ptr;
        return this.__wbg_ptr = 0, gk.unregister(this), kk
      }
      free() {
        const kk = this.__destroy_into_raw();
        Bk.AmUB(kk, 0)
      }
      get rmk() {
        let kk, mk;
        try {
          const Gk = Bk.Ek4z(this.__wbg_ptr);
          return kk = Gk[0], mk = Gk[1], Pk(Gk[0], Gk[1])
        } finally {
          Bk.RHo4(kk, mk, 1)
        }
      }
      get features() {
        const kk = Bk.fbj6(this.__wbg_ptr);
        var mk = pk(kk[0], kk[1]);
        return Bk.RHo4(kk[0], 4 * kk[1], 4), mk
      }
      get hooks() {
        const kk = Bk.nMFy(this.__wbg_ptr);
        var mk = qk(kk[0], kk[1]).slice();
        return Bk.RHo4(kk[0], 1 * kk[1], 1), mk
      }
      mapValidationMessage(kk, mk, Gk, Qk, hk) {
        let ck, xk;
        try {
          const dk = Bk.Nczt(this.__wbg_ptr, kk, mk, Gk, lk(Qk), lk(hk));
          var Hk = dk[0],
            Jk = dk[1];
          if (dk[3]) throw Hk = 0, Jk = 0, wk(dk[2]);
          return ck = Hk, xk = Jk, Pk(Hk, Jk)
        } finally {
          Bk.RHo4(ck, xk, 1)
        }
      }
      get moduleCodes() {
        const kk = Bk.iuCQ(this.__wbg_ptr);
        var mk = pk(kk[0], kk[1]);
        return Bk.RHo4(kk[0], 4 * kk[1], 4), mk
      }
      get smk() {
        let kk, mk;
        try {
          const Gk = Bk.QMNi(this.__wbg_ptr);
          return kk = Gk[0], mk = Gk[1], Pk(Gk[0], Gk[1])
        } finally {
          Bk.RHo4(kk, mk, 1)
        }
      }
      get reads() {
        const kk = Bk.pjt2(this.__wbg_ptr);
        var mk = pk(kk[0], kk[1]);
        return Bk.RHo4(kk[0], 4 * kk[1], 4), mk
      }
      get validationModuleCodes() {
        const kk = Bk.M0H9(this.__wbg_ptr);
        var mk = pk(kk[0], kk[1]);
        return Bk.RHo4(kk[0], 4 * kk[1], 4), mk
      }
      get validationModuleKeys() {
        const kk = Bk.XMuX(this.__wbg_ptr);
        var mk = qk(kk[0], kk[1]).slice();
        return Bk.RHo4(kk[0], 1 * kk[1], 1), mk
      }
      get variantFlags() {
        const kk = Bk.qqfp(this.__wbg_ptr);
        var mk, Gk, Qk = (mk = kk[0], Gk = kk[1], mk >>>= 0, (null !== Lk && 0 !== Lk.byteLength || (Lk = new Uint16Array(Bk.memory.buffer)), Lk).subarray(mk / 2, mk / 2 + Gk)).slice();
        return Bk.RHo4(kk[0], 2 * kk[1], 2), Qk
      }
      get kGk() {
        let kk, mk;
        try {
          const Gk = Bk.jEHW(this.__wbg_ptr);
          return kk = Gk[0], mk = Gk[1], Pk(Gk[0], Gk[1])
        } finally {
          Bk.RHo4(kk, mk, 1)
        }
      }
    }

    function ck(kk, mk, Gk, Qk, ck, xk, Hk) {
      const Jk = ak(kk, Bk.WNco),
        dk = Nk,
        Zk = ak(mk, Bk.WNco),
        jk = Nk,
        Mk = ak(Gk, Bk.WNco),
        nk = Nk,
        ek = Dk(Qk, Bk.WNco),
        Xk = Nk,
        Uk = ak(ck, Bk.WNco),
        gk = Nk,
        lk = ak(xk, Bk.WNco),
        pk = Nk,
        qk = ak(Hk, Bk.WNco),
        Ck = Nk,
        Rk = Bk.iDhy(Jk, dk, Zk, jk, Mk, nk, ek, Xk, Uk, gk, lk, pk, qk, Ck);
      if (Rk[2]) throw wk(Rk[1]);
      return hk.__wrap(Rk[0])
    }

    function xk() {
      const kk = Bk.WNkB();
      var mk = pk(kk[0], kk[1]);
      return Bk.RHo4(kk[0], 4 * kk[1], 4), mk
    }

    function Hk() {
      const kk = Bk.jSuA();
      var mk = pk(kk[0], kk[1]);
      return Bk.RHo4(kk[0], 4 * kk[1], 4), mk
    }

    function Jk() {
      Bk.TbVA()
    }

    function dk(kk, mk, Gk, Qk, hk) {
      let ck, xk;
      try {
        const dk = ak(kk, Bk.WNco),
          Zk = Nk,
          jk = Dk(mk, Bk.WNco),
          Mk = Nk,
          nk = ak(Gk, Bk.WNco),
          ek = Nk,
          Xk = Dk(Qk, Bk.WNco),
          Uk = Nk,
          gk = function(kk, mk) {
            const Gk = mk(1 * kk.length, 1) >>> 0;
            return Tk().set(kk, Gk / 1), Nk = kk.length, Gk
          }(hk, Bk.WNco),
          lk = Nk,
          pk = Bk.wtDB(dk, Zk, jk, Mk, nk, ek, Xk, Uk, gk, lk);
        var Hk = pk[0],
          Jk = pk[1];
        if (pk[3]) throw Hk = 0, Jk = 0, wk(pk[2]);
        return ck = Hk, xk = Jk, Pk(Hk, Jk)
      } finally {
        Bk.RHo4(ck, xk, 1)
      }
    }

    function Zk() {
      let kk, mk;
      try {
        const Gk = Bk.GhpG();
        return kk = Gk[0], mk = Gk[1], Pk(Gk[0], Gk[1])
      } finally {
        Bk.RHo4(kk, mk, 1)
      }
    }

    function jk(kk) {
      let mk, Gk;
      try {
        const ck = Bk.qFd1(kk);
        var Qk = ck[0],
          hk = ck[1];
        if (ck[3]) throw Qk = 0, hk = 0, wk(ck[2]);
        return mk = Qk, Gk = hk, Pk(Qk, hk)
      } finally {
        Bk.RHo4(mk, Gk, 1)
      }
    }

    function Mk() {
      return Bk.z0ix() >>> 0
    }

    function nk() {
      let kk, mk;
      try {
        const Gk = Bk.e9KF();
        return kk = Gk[0], mk = Gk[1], Pk(Gk[0], Gk[1])
      } finally {
        Bk.RHo4(kk, mk, 1)
      }
    }

    function ek(kk, mk) {
      let Gk, Qk;
      try {
        const xk = ak(kk, Bk.WNco),
          Hk = Nk,
          Jk = Dk(mk, Bk.WNco),
          dk = Nk,
          Zk = Bk.J6rC(xk, Hk, Jk, dk);
        var hk = Zk[0],
          ck = Zk[1];
        if (Zk[3]) throw hk = 0, ck = 0, wk(Zk[2]);
        return Gk = hk, Qk = ck, Pk(hk, ck)
      } finally {
        Bk.RHo4(Gk, Qk, 1)
      }
    }

    function Xk(kk) {
      let mk, Gk;
      try {
        const ck = Bk.IzxA(lk(kk));
        var Qk = ck[0],
          hk = ck[1];
        if (ck[3]) throw Qk = 0, hk = 0, wk(ck[2]);
        return mk = Qk, Gk = hk, Pk(Qk, hk)
      } finally {
        Bk.RHo4(mk, Gk, 1)
      }
    }

    function Uk() {
      return {
        __proto__: null,
        jcDo: {
          __proto__: null,
          rW0F: function(kk, mk) {
            return lk(Error(Pk(kk, mk)))
          },
          OL27: function(kk) {
            return null === vk(kk)
          },
          TQhK: function(kk) {
            return "string" === typeof vk(kk)
          },
          eA1M: function(kk, mk) {
            const Gk = vk(mk),
              Qk = "string" === typeof Gk ? Gk : void 0;
            var hk, ck = void 0 === (hk = Qk) || null === hk ? 0 : function(kk, mk, Gk) {
                if (void 0 === Gk) {
                  const Gk = Kk.encode(kk),
                    Qk = mk(Gk.length, 1) >>> 0;
                  return Tk().subarray(Qk, Qk + Gk.length).set(Gk), Nk = Gk.length, Qk
                }
                let Qk = kk.length,
                  hk = mk(Qk, 1) >>> 0;
                const ck = Tk();
                let xk = 0;
                for (; xk < Qk; xk++) {
                  const mk = kk.charCodeAt(xk);
                  if (mk > 127) break;
                  ck[hk + xk] = mk
                }
                if (xk !== Qk) {
                  0 !== xk && (kk = kk.slice(xk)), hk = Gk(hk, Qk, Qk = xk + 3 * kk.length, 1) >>> 0;
                  const mk = Tk().subarray(hk + xk, hk + Qk);
                  xk += Kk.encodeInto(kk, mk).written, hk = Gk(hk, Qk, xk, 1) >>> 0
                }
                return Nk = xk, hk
              }(Qk, Bk.WNco, Bk.VEqq),
              xk = Nk;
            Rk().setInt32(kk + 4, xk, !0), Rk().setInt32(kk + 0, ck, !0)
          },
          ITSd: function(kk, mk) {
            throw new Error(Pk(kk, mk))
          },
          bMvV: function(kk, mk) {
            return vk(kk).charCodeAt(mk >>> 0)
          },
          Edlj: function(kk, mk) {
            console.error(Pk(kk, mk))
          },
          qxw7: function(kk) {
            return vk(kk).length
          },
          ESST: function(kk, mk) {
            return lk(Pk(kk, mk))
          },
          u32A: function(kk) {
            wk(kk)
          }
        }
      }
    }
    Symbol.dispose && (hk.prototype[Symbol.dispose] = hk.prototype.free);
    const gk = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((kk => Bk.AmUB(kk, 1)));

    function lk(kk) {
      uk === Sk.length && Sk.push(Sk.length + 1);
      const mk = uk;
      return uk = Sk[mk], Sk[mk] = kk, mk
    }

    function pk(kk, mk) {
      kk >>>= 0;
      const Gk = Rk(),
        Qk = [];
      for (let hk = kk; hk < kk + 4 * mk; hk += 4) Qk.push(wk(Gk.getUint32(hk, !0)));
      return Qk
    }

    function qk(kk, mk) {
      return kk >>>= 0, Tk().subarray(kk / 1, kk / 1 + mk)
    }
    let Ck = null;

    function Rk() {
      return null !== Ck && Ck.buffer === Bk.memory.buffer || (Ck = new DataView(Bk.memory.buffer)), Ck
    }

    function Pk(kk, mk) {
      return function(kk, mk) {
        Ok += mk, Ok >= Yk && (Ek = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Ek.decode(), Ok = mk);
        return Ek.decode(Tk().subarray(kk, kk + mk))
      }(kk >>> 0, mk)
    }
    let Lk = null;
    let ik = null;
    let Ik = null;

    function Tk() {
      return null !== Ik && 0 !== Ik.byteLength || (Ik = new Uint8Array(Bk.memory.buffer)), Ik
    }

    function vk(kk) {
      return Sk[kk]
    }
    let Sk = new Array(1024).fill(void 0);
    Sk.push(void 0, null, !0, !1);
    let uk = Sk.length;

    function Dk(kk, mk) {
      const Gk = mk(4 * kk.length, 4) >>> 0;
      return (null !== ik && 0 !== ik.byteLength || (ik = new Uint32Array(Bk.memory.buffer)), ik).set(kk, Gk / 4), Nk = kk.length, Gk
    }

    function ak(kk, mk) {
      const Gk = mk(4 * kk.length, 4) >>> 0,
        Qk = Rk();
      for (let hk = 0; hk < kk.length; hk++) Qk.setUint32(Gk + 4 * hk, lk(kk[hk]), !0);
      return Nk = kk.length, Gk
    }

    function wk(kk) {
      const mk = vk(kk);
      return function(kk) {
        kk < 1028 || (Sk[kk] = uk, uk = kk)
      }(kk), mk
    }
    let Ek = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    Ek.decode();
    const Yk = 2146435072;
    let Ok = 0;
    const Kk = new TextEncoder;
    "encodeInto" in Kk || (Kk.encodeInto = function(kk, mk) {
      const Gk = Kk.encode(kk);
      return mk.set(Gk), {
        read: kk.length,
        written: Gk.length
      }
    });
    let bk, tk, Bk, Nk = 0;

    function Wk(kk, mk) {
      return tk = kk, Bk = kk.exports, bk = mk, Ck = null, Lk = null, ik = null, Ik = null, Bk.LE7f(), Bk
    }

    function Vk(kk) {
      if (void 0 !== Bk) return Bk;
      void 0 !== kk && (Object.getPrototypeOf(kk) === Object.prototype ? ({
        module: kk
      } = kk) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const mk = Uk();
      kk instanceof WebAssembly.Module || (kk = new WebAssembly.Module(kk));
      return Wk(new WebAssembly.Instance(kk, mk), kk)
    }
    async function zk(kk) {
      if (void 0 !== Bk) return Bk;
      void 0 !== kk && (Object.getPrototypeOf(kk) === Object.prototype ? ({
        module_or_path: kk
      } = kk) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const mk = Uk();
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
      return Wk(Gk, Qk)
    }
    var Ak = Gk(3363),
      yk = Gk(10358);
    class Fk extends Error {
      stage;
      constructor(kk, mk) {
        super((0, Ak.C)(kk, mk), {
          cause: mk
        }), this.name = "BloxdShaderPackWasmLoadError", this.stage = kk
      }
    }
    let fk = null,
      rk = null;

    function sk() {
      return fk ? Promise.resolve(fk) : (rk || (rk = async function() {
        let kk;
        try {
          kk = await (0, Ak.E)(new Gk.U(Gk(10367)), (0, yk.c)("bloxd_wasm_shader_pack", "optional"))
        } catch (mk) {
          throw new Fk((0, Ak.I)(mk), mk)
        }
        try {
          await zk({
            module_or_path: kk
          })
        } catch (mk) {
          throw new Fk("instantiate", mk)
        }
        return fk = Qk, fk
      }(), rk.then(void 0, (() => {
        rk = null
      }))), rk)
    }
    var km = Gk(10376);

    function mm(kk) {
      let [mk, Gk, Qk, hk] = kk;
      const ck = {
        file: mk,
        line: Gk,
        message: Qk
      };
      return hk && (ck.variants = hk.map(km.k)), ck
    }

    function Gm(kk) {
      return JSON.parse(kk).map(mm)
    }

    function Qm(kk, mk) {
      if (!Number.isInteger(kk) || kk < 0 || kk > 4294967295) throw new Error(`${mk} ${kk} is not a whole number from 0 to 4294967295`);
      return kk
    }

    function hm(kk) {
      return [kk.named.map((kk => kk.name)), Uint32Array.from(kk.named, (kk => Qm(kk.id, "Texture ID")))]
    }
    const cm = new WeakMap;
    const xm = new WeakMap,
      Hm = new WeakSet;

    function Jm(kk, mk) {
      if (Hm.has(kk)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
      try {
        return mk()
      } catch (Gk) {
        throw Gk instanceof WebAssembly.RuntimeError && Hm.add(kk), Gk
      }
    }

    function dm(kk) {
      let mk = xm.get(kk);
      if (!mk) {
        let Gk, Qk;
        mk = {
          JN: (mk, Gk) => Jm(kk, (() => function(kk, mk, Gk) {
            const Qk = kk.JN(mk.map((kk => kk.path)), mk.map((kk => kk.source)), ...hm(Gk), Gk.aliases.map((kk => kk.name)), Gk.aliases.map((kk => kk.texture)), Gk.aliases.map((kk => kk.kind)));
            let hk = !1;
            try {
              const kk = Qk.validationModuleCodes,
                mk = Array.from(Qk.validationModuleKeys, ((mk, Gk) => ({
                  key: (0, km.k)(mk),
                  code: kk[Gk]
                }))),
                Gk = {
                  errors: Gm(Qk.rmk),
                  offInStrict: Gm(Qk.smk),
                  warnings: Gm(Qk.kGk),
                  variants: (0, km.e)(Qk),
                  validationModules: mk,
                  features: Qk.features
                };
              return mk.forEach(((kk, mk) => {
                cm.set(kk, {
                  pack: Qk,
                  index: mk
                })
              })), hk = mk.length > 0, Gk
            } finally {
              hk || Qk.free()
            }
          }(kk, mk, Gk))),
          mapValidationMessage: (mk, Gk) => {
            const Qk = cm.get(mk);
            if (!Qk) throw new Error("mapValidationMessage takes a validation module this compiler made");
            return mm(JSON.parse(Jm(kk, (() => Qk.pack.mapValidationMessage(Qk.index, Gk.lineNum, Gk.linePos, Gk.message, Gk.type)))))
          },
          lN: mk => Jm(kk, (() => function(kk, mk) {
            const Gk = new Int32Array(mk.length),
              Qk = [];
            return mk.forEach(((kk, mk) => {
              Gk[mk] = kk.variants ? kk.variants.length : -1;
              for (const Gk of kk.variants ?? []) Qk.push((0, km.h)(Gk))
            })), Gm(kk.lN(mk.map((kk => kk.file)), Uint32Array.from(mk, (kk => Qm(kk.line, "Diagnostic line"))), mk.map((kk => kk.message)), Gk, Uint8Array.from(Qk)))
          }(kk, mk))),
          bY: mk => Jm(kk, (() => kk.bY(...hm(mk)))),
          get SHADER_PACK_HEADER_VERSION() {
            return Gk ??= Jm(kk, (() => kk.Fmk())), Gk
          },
          get DEFAULT_SHADER_PACK_FILES() {
            return Qk ??= Jm(kk, (() => {
              const mk = kk.zmk();
              return kk.Vmk().map(((kk, Gk) => ({
                path: kk,
                source: mk[Gk]
              })))
            })), Qk
          },
          fmk: mk => Jm(kk, (() => kk.fmk(mk))),
          resolveHeader: mk => Jm(kk, (() => kk.ymk((0, km.h)(mk)))),
          Amk: () => Jm(kk, (() => kk.Amk()))
        }, xm.set(kk, mk)
      }
      return mk
    }
    var Zm = Gk(6240),
      jm = Gk(980),
      Mm = Gk(10371);
    const nm = "bloxdShaderPackWasmFailureReported";
    let em = null;

    function Xm() {
      return em ??= async function() {
        if ("undefined" === typeof WebAssembly) return Um("unsupported", "This browser has no WebAssembly"), null;
        const kk = (0, Mm.b)().then((() => !0), (kk => (console.error("Could not load the shader pack textures, so shader packs can't run", kk), !1)));
        try {
          await (0, jm.l)();
          const mk = await async function() {
            let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sk;
            return dm(await kk())
          }();
          return await kk ? mk : null
        } catch (mk) {
          const kk = mk instanceof Error ? mk.message : String(mk);
          return Um(Zm.b[mk instanceof Fk ? mk.stage : "instantiate"], kk), null
        }
      }(), em
    }

    function Um(kk, mk) {
      (0, Zm.g)(nm, `Shader pack wasm ${kk}, so shader packs can't run: ${mk}`, mk, `shader_pack_${kk}`)
    }
  },
  10367: (kk, mk, Gk) => {
    kk.exports = Gk.p + "static/media/bloxd_wasm_shader_pack_bg.f82818adf523c7ea6b0f.wasm"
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
  10376: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Tk,
      e: () => vk,
      h: () => Lk,
      k: () => Pk
    });
    var Qk = Gk(5892);
    const hk = 8,
      ck = 3,
      xk = 1,
      Hk = 2,
      Jk = 4,
      dk = 8,
      Zk = 16,
      jk = 32,
      Mk = 64,
      nk = 128,
      ek = 256,
      Xk = 512,
      Uk = 1024,
      gk = 2048,
      lk = 16384,
      pk = 32768,
      qk = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", Qk.m, Qk.i];

    function Ck(kk) {
      if (!kk) return 0;
      const mk = qk.indexOf(kk);
      if (mk <= 0) throw new Error(`"${kk}" is not a shader pack hook function`);
      return mk
    }

    function Rk(kk) {
      if (0 === kk) return null;
      const mk = qk[kk];
      if (void 0 === mk) throw new Error(`${kk} is not a shader pack hook function id`);
      return mk
    }

    function Pk(kk) {
      const mk = Qk.c.length;
      return {
        strict: kk >= mk,
        program: Qk.c[kk % mk]
      }
    }

    function Lk(kk) {
      return Number(kk.strict) * Qk.c.length + Qk.c.indexOf(kk.program)
    }

    function ik(kk) {
      return "" === kk ? [] : kk.split(" ")
    }

    function Ik(kk) {
      if (null === kk) return 0;
      if (kk === Qk.m) return ek;
      if (kk === Qk.i) return Xk;
      throw new Error(`"${kk}" is not what bloxdSky calls`)
    }

    function Tk(kk) {
      const mk = {
        variantFlags: new Uint16Array(hk),
        hooks: new Uint8Array(hk * ck),
        moduleCodes: Array(hk).fill(""),
        reads: Array(2 * hk).fill("")
      };
      for (const Gk of kk) {
        const kk = Lk(Gk.key),
          Qk = (kk, mk) => null === Gk.hooks.surface || Gk.reads.fragment.includes(kk) ? 0 : mk;
        mk.variantFlags[kk] = (Gk.sceneDepth ? xk : 0) | (Gk.movesVertices ? Hk : 0) | (Gk.sunShadow ? Jk : 0) | (Gk.airShadow ? dk : 0) | (Gk.discards ? Zk : 0) | Qk("localPosition", jk) | Qk("enchantSpeed", Mk) | Qk("enchantTier", nk) | Ik(Gk.sky) | (Gk.noise ? Uk : 0) | (Gk.stars ? gk : 0) | (Gk.texel ? lk : 0) | (Gk.skyCells ? pk : 0), mk.hooks[kk * ck] = Ck(Gk.hooks.vertex), mk.hooks[kk * ck + 1] = Ck(Gk.hooks.surface), mk.hooks[kk * ck + 2] = Ck(Gk.hooks.light), mk.moduleCodes[kk] = Gk.moduleCode, mk.reads[2 * kk] = Gk.reads.vertex.join(" "), mk.reads[2 * kk + 1] = Gk.reads.fragment.join(" ")
      }
      if (kk.some((kk => void 0 !== kk.retryModuleCode))) {
        const Gk = Array(hk).fill("");
        for (const mk of kk) Gk[Lk(mk.key)] = mk.retryModuleCode ?? "";
        mk.moduleCodes.push(...Gk)
      }
      return mk
    }

    function vk(kk) {
      const {
        hooks: mk,
        moduleCodes: Gk,
        reads: jk
      } = kk;
      return Array.from(kk.variantFlags, ((kk, Mk) => {
        const nk = Mk * ck,
          qk = Gk[hk + Mk];
        return {
          key: Pk(Mk),
          hooks: {
            vertex: Rk(mk[nk]),
            surface: Rk(mk[nk + 1]),
            light: Rk(mk[nk + 2])
          },
          moduleCode: Gk[Mk],
          sceneDepth: 0 !== (kk & xk),
          sunShadow: 0 !== (kk & Jk),
          airShadow: 0 !== (kk & dk),
          movesVertices: 0 !== (kk & Hk),
          discards: 0 !== (kk & Zk),
          sky: 0 !== (kk & ek) ? Qk.m : 0 !== (kk & Xk) ? Qk.i : null,
          noise: 0 !== (kk & Uk),
          stars: 0 !== (kk & gk),
          texel: 0 !== (kk & lk),
          skyCells: 0 !== (kk & pk),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(Gk[Mk]),
          reads: {
            vertex: ik(jk[2 * Mk]),
            fragment: ik(jk[2 * Mk + 1])
          },
          ...qk ? {
            retryModuleCode: qk
          } : {}
        }
      }))
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);