export const id = 201;
export const ids = [201];
export const modules = {
  10617: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      loadPageShaderPackCompiler: () => ir
    });
    var kt = {};
    Bt.r(kt), Bt.d(kt, {
      G9: () => St,
      RJ: () => Nt,
      default: () => et,
      mrt: () => gt,
      yrt: () => Lt,
      initSync: () => ot,
      It: () => Yt,
      Yq: () => Dt,
      Frt: () => dt,
      prt: () => xt,
      mC: () => nt,
      srt: () => Ut,
      YV: () => Mt,
      Crt: () => it
    });
    class St {
      static __wrap(tt) {
        const rt = Object.create(St.prototype);
        return rt.__wbg_ptr = tt, ft.register(rt, rt.__wbg_ptr, rt), rt
      }
      __destroy_into_raw() {
        const tt = this.__wbg_ptr;
        return this.__wbg_ptr = 0, ft.unregister(this), tt
      }
      free() {
        const tt = this.__destroy_into_raw();
        qt.MJx2(tt, 0)
      }
      get Vrt() {
        let tt, rt;
        try {
          const Bt = qt.SLyE(this.__wbg_ptr);
          return tt = Bt[0], rt = Bt[1], ht(Bt[0], Bt[1])
        } finally {
          qt.xD59(tt, rt, 1)
        }
      }
      get features() {
        const tt = qt.oq6K(this.__wbg_ptr);
        var rt = Zt(tt[0], tt[1]);
        return qt.xD59(tt[0], 4 * tt[1], 4), rt
      }
      get hooks() {
        const tt = qt.MI4u(this.__wbg_ptr);
        var rt = Xt(tt[0], tt[1]).slice();
        return qt.xD59(tt[0], 1 * tt[1], 1), rt
      }
      mapValidationMessage(tt, rt, Bt, kt, St) {
        let Nt, gt;
        try {
          const Dt = qt.lWxU(this.__wbg_ptr, tt, rt, Bt, Kt(kt), Kt(St));
          var Lt = Dt[0],
            Yt = Dt[1];
          if (Dt[3]) throw Lt = 0, Yt = 0, st(Dt[2]);
          return Nt = Lt, gt = Yt, ht(Lt, Yt)
        } finally {
          qt.xD59(Nt, gt, 1)
        }
      }
      get moduleCodes() {
        const tt = qt.r9tx(this.__wbg_ptr);
        var rt = Zt(tt[0], tt[1]);
        return qt.xD59(tt[0], 4 * tt[1], 4), rt
      }
      get Trt() {
        let tt, rt;
        try {
          const Bt = qt.mgmc(this.__wbg_ptr);
          return tt = Bt[0], rt = Bt[1], ht(Bt[0], Bt[1])
        } finally {
          qt.xD59(tt, rt, 1)
        }
      }
      get reads() {
        const tt = qt.FCAX(this.__wbg_ptr);
        var rt = Zt(tt[0], tt[1]);
        return qt.xD59(tt[0], 4 * tt[1], 4), rt
      }
      get validationModuleCodes() {
        const tt = qt.zJ3U(this.__wbg_ptr);
        var rt = Zt(tt[0], tt[1]);
        return qt.xD59(tt[0], 4 * tt[1], 4), rt
      }
      get validationModuleKeys() {
        const tt = qt.OjrI(this.__wbg_ptr);
        var rt = Xt(tt[0], tt[1]).slice();
        return qt.xD59(tt[0], 1 * tt[1], 1), rt
      }
      get variantFlags() {
        const tt = qt.yBd4(this.__wbg_ptr);
        var rt, Bt, kt = (rt = tt[0], Bt = tt[1], rt >>>= 0, (null !== Ot && 0 !== Ot.byteLength || (Ot = new Uint16Array(qt.memory.buffer)), Ot).subarray(rt / 2, rt / 2 + Bt)).slice();
        return qt.xD59(tt[0], 2 * tt[1], 2), kt
      }
      get urt() {
        let tt, rt;
        try {
          const Bt = qt.BhFT(this.__wbg_ptr);
          return tt = Bt[0], rt = Bt[1], ht(Bt[0], Bt[1])
        } finally {
          qt.xD59(tt, rt, 1)
        }
      }
    }

    function Nt(tt, rt, Bt, kt, Nt, gt, Lt) {
      const Yt = pt(tt, qt.z5Kb),
        Dt = zt,
        dt = pt(rt, qt.z5Kb),
        xt = zt,
        nt = pt(Bt, qt.z5Kb),
        Ut = zt,
        Mt = Ft(kt, qt.z5Kb),
        it = zt,
        Wt = pt(Nt, qt.z5Kb),
        ft = zt,
        Kt = pt(gt, qt.z5Kb),
        Zt = zt,
        Xt = pt(Lt, qt.z5Kb),
        Qt = zt,
        wt = qt.yIuO(Yt, Dt, dt, xt, nt, Ut, Mt, it, Wt, ft, Kt, Zt, Xt, Qt);
      if (wt[2]) throw st(wt[1]);
      return St.__wrap(wt[0])
    }

    function gt() {
      const tt = qt.znU6();
      var rt = Zt(tt[0], tt[1]);
      return qt.xD59(tt[0], 4 * tt[1], 4), rt
    }

    function Lt() {
      const tt = qt.l4Z9();
      var rt = Zt(tt[0], tt[1]);
      return qt.xD59(tt[0], 4 * tt[1], 4), rt
    }

    function Yt() {
      qt.zcBC()
    }

    function Dt(tt, rt, Bt, kt, St) {
      let Nt, gt;
      try {
        const Dt = pt(tt, qt.z5Kb),
          dt = zt,
          xt = Ft(rt, qt.z5Kb),
          nt = zt,
          Ut = pt(Bt, qt.z5Kb),
          Mt = zt,
          it = Ft(kt, qt.z5Kb),
          Wt = zt,
          ft = function(tt, rt) {
            const Bt = rt(1 * tt.length, 1) >>> 0;
            return ct().set(tt, Bt / 1), zt = tt.length, Bt
          }(St, qt.z5Kb),
          Kt = zt,
          Zt = qt.Kcau(Dt, dt, xt, nt, Ut, Mt, it, Wt, ft, Kt);
        var Lt = Zt[0],
          Yt = Zt[1];
        if (Zt[3]) throw Lt = 0, Yt = 0, st(Zt[2]);
        return Nt = Lt, gt = Yt, ht(Lt, Yt)
      } finally {
        qt.xD59(Nt, gt, 1)
      }
    }

    function dt() {
      let tt, rt;
      try {
        const Bt = qt.q0as();
        return tt = Bt[0], rt = Bt[1], ht(Bt[0], Bt[1])
      } finally {
        qt.xD59(tt, rt, 1)
      }
    }

    function xt(tt) {
      let rt, Bt;
      try {
        const Nt = qt.xWpe(tt);
        var kt = Nt[0],
          St = Nt[1];
        if (Nt[3]) throw kt = 0, St = 0, st(Nt[2]);
        return rt = kt, Bt = St, ht(kt, St)
      } finally {
        qt.xD59(rt, Bt, 1)
      }
    }

    function nt() {
      return qt.eIyc() >>> 0
    }

    function Ut() {
      let tt, rt;
      try {
        const Bt = qt.dVeN();
        return tt = Bt[0], rt = Bt[1], ht(Bt[0], Bt[1])
      } finally {
        qt.xD59(tt, rt, 1)
      }
    }

    function Mt(tt, rt) {
      let Bt, kt;
      try {
        const gt = pt(tt, qt.z5Kb),
          Lt = zt,
          Yt = Ft(rt, qt.z5Kb),
          Dt = zt,
          dt = qt.wjpO(gt, Lt, Yt, Dt);
        var St = dt[0],
          Nt = dt[1];
        if (dt[3]) throw St = 0, Nt = 0, st(dt[2]);
        return Bt = St, kt = Nt, ht(St, Nt)
      } finally {
        qt.xD59(Bt, kt, 1)
      }
    }

    function it(tt) {
      let rt, Bt;
      try {
        const Nt = qt.QJru(Kt(tt));
        var kt = Nt[0],
          St = Nt[1];
        if (Nt[3]) throw kt = 0, St = 0, st(Nt[2]);
        return rt = kt, Bt = St, ht(kt, St)
      } finally {
        qt.xD59(rt, Bt, 1)
      }
    }

    function Wt() {
      return {
        __proto__: null,
        frjo: {
          __proto__: null,
          VnKS: function(tt, rt) {
            return Kt(Error(ht(tt, rt)))
          },
          PeZ8: function(tt) {
            return null === bt(tt)
          },
          nTJn: function(tt) {
            return "string" === typeof bt(tt)
          },
          EI1Y: function(tt, rt) {
            const Bt = bt(rt),
              kt = "string" === typeof Bt ? Bt : void 0;
            var St, Nt = void 0 === (St = kt) || null === St ? 0 : function(tt, rt, Bt) {
                if (void 0 === Bt) {
                  const Bt = ut.encode(tt),
                    kt = rt(Bt.length, 1) >>> 0;
                  return ct().subarray(kt, kt + Bt.length).set(Bt), zt = Bt.length, kt
                }
                let kt = tt.length,
                  St = rt(kt, 1) >>> 0;
                const Nt = ct();
                let gt = 0;
                for (; gt < kt; gt++) {
                  const rt = tt.charCodeAt(gt);
                  if (rt > 127) break;
                  Nt[St + gt] = rt
                }
                if (gt !== kt) {
                  0 !== gt && (tt = tt.slice(gt)), St = Bt(St, kt, kt = gt + 3 * tt.length, 1) >>> 0;
                  const rt = ct().subarray(St + gt, St + kt);
                  gt += ut.encodeInto(tt, rt).written, St = Bt(St, kt, gt, 1) >>> 0
                }
                return zt = gt, St
              }(kt, qt.z5Kb, qt.pGdI),
              gt = zt;
            wt().setInt32(tt + 4, gt, !0), wt().setInt32(tt + 0, Nt, !0)
          },
          IBa4: function(tt, rt) {
            throw new Error(ht(tt, rt))
          },
          m9qJ: function(tt, rt) {
            return bt(tt).charCodeAt(rt >>> 0)
          },
          AaiK: function(tt, rt) {
            console.error(ht(tt, rt))
          },
          omCj: function(tt) {
            return bt(tt).length
          },
          AefM: function(tt, rt) {
            return Kt(ht(tt, rt))
          },
          Dc1w: function(tt) {
            st(tt)
          }
        }
      }
    }
    Symbol.dispose && (St.prototype[Symbol.dispose] = St.prototype.free);
    const ft = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((tt => qt.MJx2(tt, 1)));

    function Kt(tt) {
      yt === mt.length && mt.push(mt.length + 1);
      const rt = yt;
      return yt = mt[rt], mt[rt] = tt, rt
    }

    function Zt(tt, rt) {
      tt >>>= 0;
      const Bt = wt(),
        kt = [];
      for (let St = tt; St < tt + 4 * rt; St += 4) kt.push(st(Bt.getUint32(St, !0)));
      return kt
    }

    function Xt(tt, rt) {
      return tt >>>= 0, ct().subarray(tt / 1, tt / 1 + rt)
    }
    let Qt = null;

    function wt() {
      return null !== Qt && Qt.buffer === qt.memory.buffer || (Qt = new DataView(qt.memory.buffer)), Qt
    }

    function ht(tt, rt) {
      return function(tt, rt) {
        Tt += rt, Tt >= Vt && (Ct = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Ct.decode(), Tt = rt);
        return Ct.decode(ct().subarray(tt, tt + rt))
      }(tt >>> 0, rt)
    }
    let Ot = null;
    let jt = null;
    let Pt = null;

    function ct() {
      return null !== Pt && 0 !== Pt.byteLength || (Pt = new Uint8Array(qt.memory.buffer)), Pt
    }

    function bt(tt) {
      return mt[tt]
    }
    let mt = new Array(1024).fill(void 0);
    mt.push(void 0, null, !0, !1);
    let yt = mt.length;

    function Ft(tt, rt) {
      const Bt = rt(4 * tt.length, 4) >>> 0;
      return (null !== jt && 0 !== jt.byteLength || (jt = new Uint32Array(qt.memory.buffer)), jt).set(tt, Bt / 4), zt = tt.length, Bt
    }

    function pt(tt, rt) {
      const Bt = rt(4 * tt.length, 4) >>> 0,
        kt = wt();
      for (let St = 0; St < tt.length; St++) kt.setUint32(Bt + 4 * St, Kt(tt[St]), !0);
      return zt = tt.length, Bt
    }

    function st(tt) {
      const rt = bt(tt);
      return function(tt) {
        tt < 1028 || (mt[tt] = yt, yt = tt)
      }(tt), rt
    }
    let Ct = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    Ct.decode();
    const Vt = 2146435072;
    let Tt = 0;
    const ut = new TextEncoder;
    "encodeInto" in ut || (ut.encodeInto = function(tt, rt) {
      const Bt = ut.encode(tt);
      return rt.set(Bt), {
        read: tt.length,
        written: Bt.length
      }
    });
    let Jt, At, qt, zt = 0;

    function lt(tt, rt) {
      return At = tt, qt = tt.exports, Jt = rt, Qt = null, Ot = null, jt = null, Pt = null, qt.F8Y7(), qt
    }

    function ot(tt) {
      if (void 0 !== qt) return qt;
      void 0 !== tt && (Object.getPrototypeOf(tt) === Object.prototype ? ({
        module: tt
      } = tt) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const rt = Wt();
      tt instanceof WebAssembly.Module || (tt = new WebAssembly.Module(tt));
      return lt(new WebAssembly.Instance(tt, rt), tt)
    }
    async function et(tt) {
      if (void 0 !== qt) return qt;
      void 0 !== tt && (Object.getPrototypeOf(tt) === Object.prototype ? ({
        module_or_path: tt
      } = tt) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const rt = Wt();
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
      return lt(Bt, kt)
    }
    var Ht = Bt(3304),
      vt = Bt(10625);
    class It extends Error {
      stage;
      constructor(tt, rt) {
        super((0, Ht.D)(tt, rt), {
          cause: rt
        }), this.name = "BloxdShaderPackWasmLoadError", this.stage = tt
      }
    }
    let Gt = null,
      Rt = null;

    function Et() {
      return Gt ? Promise.resolve(Gt) : (Rt || (Rt = async function() {
        let tt;
        try {
          tt = await (0, Ht.F)(new Bt.U(Bt(10631)), (0, vt.c)("bloxd_wasm_shader_pack", "optional"))
        } catch (rt) {
          throw new It((0, Ht.K)(rt), rt)
        }
        try {
          await et({
            module_or_path: tt
          })
        } catch (rt) {
          throw new It("instantiate", rt)
        }
        return Gt = kt, Gt
      }(), Rt.then(void 0, (() => {
        Rt = null
      }))), Rt)
    }
    var tr = Bt(10644);

    function rr(tt) {
      let [rt, Bt, kt, St] = tt;
      const Nt = {
        file: rt,
        line: Bt,
        message: kt
      };
      return St && (Nt.variants = St.map(tr.k)), Nt
    }

    function Br(tt) {
      return JSON.parse(tt).map(rr)
    }

    function kr(tt, rt) {
      if (!Number.isInteger(tt) || tt < 0 || tt > 4294967295) throw new Error(`${rt} ${tt} is not a whole number from 0 to 4294967295`);
      return tt
    }

    function Sr(tt) {
      return [tt.named.map((tt => tt.name)), Uint32Array.from(tt.named, (tt => kr(tt.id, "Texture ID")))]
    }
    const Nr = new WeakMap;
    const gr = new WeakMap,
      Lr = new WeakSet;

    function Yr(tt, rt) {
      if (Lr.has(tt)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
      try {
        return rt()
      } catch (Bt) {
        throw Bt instanceof WebAssembly.RuntimeError && Lr.add(tt), Bt
      }
    }

    function Dr(tt) {
      let rt = gr.get(tt);
      if (!rt) {
        let Bt, kt;
        rt = {
          RJ: (rt, Bt) => Yr(tt, (() => function(tt, rt, Bt) {
            const kt = tt.RJ(rt.map((tt => tt.path)), rt.map((tt => tt.source)), ...Sr(Bt), Bt.aliases.map((tt => tt.name)), Bt.aliases.map((tt => tt.texture)), Bt.aliases.map((tt => tt.kind)));
            let St = !1;
            try {
              const tt = kt.validationModuleCodes,
                rt = Array.from(kt.validationModuleKeys, ((rt, Bt) => ({
                  key: (0, tr.k)(rt),
                  code: tt[Bt]
                }))),
                Bt = {
                  errors: Br(kt.Vrt),
                  offInStrict: Br(kt.Trt),
                  warnings: Br(kt.urt),
                  variants: (0, tr.f)(kt),
                  validationModules: rt,
                  features: kt.features
                };
              return rt.forEach(((tt, rt) => {
                Nr.set(tt, {
                  pack: kt,
                  index: rt
                })
              })), St = rt.length > 0, Bt
            } finally {
              St || kt.free()
            }
          }(tt, rt, Bt))),
          mapValidationMessage: (rt, Bt) => {
            const kt = Nr.get(rt);
            if (!kt) throw new Error("mapValidationMessage takes a validation module this compiler made");
            return rr(JSON.parse(Yr(tt, (() => kt.pack.mapValidationMessage(kt.index, Bt.lineNum, Bt.linePos, Bt.message, Bt.type)))))
          },
          Yq: rt => Yr(tt, (() => function(tt, rt) {
            const Bt = new Int32Array(rt.length),
              kt = [];
            return rt.forEach(((tt, rt) => {
              Bt[rt] = tt.variants ? tt.variants.length : -1;
              for (const Bt of tt.variants ?? []) kt.push((0, tr.j)(Bt))
            })), Br(tt.Yq(rt.map((tt => tt.file)), Uint32Array.from(rt, (tt => kr(tt.line, "Diagnostic line"))), rt.map((tt => tt.message)), Bt, Uint8Array.from(kt)))
          }(tt, rt))),
          YV: rt => Yr(tt, (() => tt.YV(...Sr(rt)))),
          get SHADER_PACK_HEADER_VERSION() {
            return Bt ??= Yr(tt, (() => tt.srt())), Bt
          },
          get DEFAULT_SHADER_PACK_FILES() {
            return kt ??= Yr(tt, (() => {
              const rt = tt.yrt();
              return tt.mrt().map(((tt, Bt) => ({
                path: tt,
                source: rt[Bt]
              })))
            })), kt
          },
          Crt: rt => Yr(tt, (() => tt.Crt(rt))),
          resolveHeader: rt => Yr(tt, (() => tt.prt((0, tr.j)(rt)))),
          Frt: () => Yr(tt, (() => tt.Frt()))
        }, gr.set(tt, rt)
      }
      return rt
    }
    var dr = Bt(6396),
      xr = Bt(992),
      nr = Bt(10638);
    const Ur = "bloxdShaderPackWasmFailureReported";
    let Mr = null;

    function ir() {
      return Mr ??= async function() {
        if ("undefined" === typeof WebAssembly) return Wr("unsupported", "This browser has no WebAssembly"), null;
        const tt = (0, nr.b)().then((() => !0), (tt => (console.error("Could not load the shader pack textures, so shader packs can't run", tt), !1)));
        try {
          await (0, xr.k)();
          const rt = await async function() {
            let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Et;
            return Dr(await tt())
          }();
          return await tt ? rt : null
        } catch (rt) {
          const tt = rt instanceof Error ? rt.message : String(rt);
          return Wr(dr.c[rt instanceof It ? rt.stage : "instantiate"], tt), null
        }
      }(), Mr
    }

    function Wr(tt, rt) {
      (0, dr.k)(Ur, `Shader pack wasm ${tt}, so shader packs can't run: ${rt}`, rt, `shader_pack_${tt}`)
    }
  },
  10631: (tt, rt, Bt) => {
    tt.exports = Bt.p + "static/media/bloxd_wasm_shader_pack_bg.d2dcd50d485b8aed2c50.wasm"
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
  10644: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => ct,
      f: () => bt,
      j: () => Ot,
      k: () => ht
    });
    var kt = Bt(6052);
    const St = 8,
      Nt = 3,
      gt = 1,
      Lt = 2,
      Yt = 4,
      Dt = 8,
      dt = 16,
      xt = 32,
      nt = 64,
      Ut = 128,
      Mt = 256,
      it = 512,
      Wt = 1024,
      ft = 2048,
      Kt = 16384,
      Zt = 32768,
      Xt = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", kt.l, kt.j];

    function Qt(tt) {
      if (!tt) return 0;
      const rt = Xt.indexOf(tt);
      if (rt <= 0) throw new Error(`"${tt}" is not a shader pack hook function`);
      return rt
    }

    function wt(tt) {
      if (0 === tt) return null;
      const rt = Xt[tt];
      if (void 0 === rt) throw new Error(`${tt} is not a shader pack hook function id`);
      return rt
    }

    function ht(tt) {
      const rt = kt.d.length;
      return {
        strict: tt >= rt,
        program: kt.d[tt % rt]
      }
    }

    function Ot(tt) {
      return Number(tt.strict) * kt.d.length + kt.d.indexOf(tt.program)
    }

    function jt(tt) {
      return "" === tt ? [] : tt.split(" ")
    }

    function Pt(tt) {
      if (null === tt) return 0;
      if (tt === kt.l) return Mt;
      if (tt === kt.j) return it;
      throw new Error(`"${tt}" is not what bloxdSky calls`)
    }

    function ct(tt) {
      const rt = {
        variantFlags: new Uint16Array(St),
        hooks: new Uint8Array(St * Nt),
        moduleCodes: Array(St).fill(""),
        reads: Array(2 * St).fill("")
      };
      for (const Bt of tt) {
        const tt = Ot(Bt.key),
          kt = (tt, rt) => null === Bt.hooks.surface || Bt.reads.fragment.includes(tt) ? 0 : rt;
        rt.variantFlags[tt] = (Bt.sceneDepth ? gt : 0) | (Bt.movesVertices ? Lt : 0) | (Bt.sunShadow ? Yt : 0) | (Bt.airShadow ? Dt : 0) | (Bt.discards ? dt : 0) | kt("localPosition", xt) | kt("enchantSpeed", nt) | kt("enchantTier", Ut) | Pt(Bt.sky) | (Bt.noise ? Wt : 0) | (Bt.stars ? ft : 0) | (Bt.texel ? Kt : 0) | (Bt.skyCells ? Zt : 0), rt.hooks[tt * Nt] = Qt(Bt.hooks.vertex), rt.hooks[tt * Nt + 1] = Qt(Bt.hooks.surface), rt.hooks[tt * Nt + 2] = Qt(Bt.hooks.light), rt.moduleCodes[tt] = Bt.moduleCode, rt.reads[2 * tt] = Bt.reads.vertex.join(" "), rt.reads[2 * tt + 1] = Bt.reads.fragment.join(" ")
      }
      if (tt.some((tt => void 0 !== tt.retryModuleCode))) {
        const Bt = Array(St).fill("");
        for (const rt of tt) Bt[Ot(rt.key)] = rt.retryModuleCode ?? "";
        rt.moduleCodes.push(...Bt)
      }
      return rt
    }

    function bt(tt) {
      const {
        hooks: rt,
        moduleCodes: Bt,
        reads: xt
      } = tt;
      return Array.from(tt.variantFlags, ((tt, nt) => {
        const Ut = nt * Nt,
          Xt = Bt[St + nt];
        return {
          key: ht(nt),
          hooks: {
            vertex: wt(rt[Ut]),
            surface: wt(rt[Ut + 1]),
            light: wt(rt[Ut + 2])
          },
          moduleCode: Bt[nt],
          sceneDepth: 0 !== (tt & gt),
          sunShadow: 0 !== (tt & Yt),
          airShadow: 0 !== (tt & Dt),
          movesVertices: 0 !== (tt & Lt),
          discards: 0 !== (tt & dt),
          sky: 0 !== (tt & Mt) ? kt.l : 0 !== (tt & it) ? kt.j : null,
          noise: 0 !== (tt & Wt),
          stars: 0 !== (tt & ft),
          texel: 0 !== (tt & Kt),
          skyCells: 0 !== (tt & Zt),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(Bt[nt]),
          reads: {
            vertex: jt(xt[2 * nt]),
            fragment: jt(xt[2 * nt + 1])
          },
          ...Xt ? {
            retryModuleCode: Xt
          } : {}
        }
      }))
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);