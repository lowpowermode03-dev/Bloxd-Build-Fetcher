export const id = 204;
export const ids = [204];
export const modules = {
  11064: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      loadPageShaderPackCompiler: () => bx
    });
    var am = {};
    Qm.r(am), Qm.d(am, {
      v_: () => Xm,
      jB: () => Om,
      default: () => jm,
      axm: () => nm,
      Xxm: () => gm,
      initSync: () => Wm,
      XQ: () => Ym,
      qB: () => cm,
      Oxm: () => Km,
      nxm: () => ym,
      WU: () => em,
      gxm: () => Fm,
      oN: () => bm,
      Yxm: () => Vm
    });
    class Xm {
      static __wrap(mm) {
        const xm = Object.create(Xm.prototype);
        return xm.__wbg_ptr = mm, um.register(xm, xm.__wbg_ptr, xm), xm
      }
      __destroy_into_raw() {
        const mm = this.__wbg_ptr;
        return this.__wbg_ptr = 0, um.unregister(this), mm
      }
      free() {
        const mm = this.__destroy_into_raw();
        lm.momH(mm, 0)
      }
      get vxm() {
        let mm, xm;
        try {
          const Qm = lm.cTQB(this.__wbg_ptr);
          return mm = Qm[0], xm = Qm[1], km(Qm[0], Qm[1])
        } finally {
          lm.kOj4(mm, xm, 1)
        }
      }
      get features() {
        const mm = lm.lKlW(this.__wbg_ptr);
        var xm = tm(mm[0], mm[1]);
        return lm.kOj4(mm[0], 4 * mm[1], 4), xm
      }
      get hooks() {
        const mm = lm.rMG1(this.__wbg_ptr);
        var xm = Jm(mm[0], mm[1]).slice();
        return lm.kOj4(mm[0], 1 * mm[1], 1), xm
      }
      mapValidationMessage(mm, xm, Qm, am, Xm) {
        let Om, nm;
        try {
          const cm = lm.X1pw(this.__wbg_ptr, mm, xm, Qm, Pm(am), Pm(Xm));
          var gm = cm[0],
            Ym = cm[1];
          if (cm[3]) throw gm = 0, Ym = 0, Um(cm[2]);
          return Om = gm, nm = Ym, km(gm, Ym)
        } finally {
          lm.kOj4(Om, nm, 1)
        }
      }
      get moduleCodes() {
        const mm = lm.VzKR(this.__wbg_ptr);
        var xm = tm(mm[0], mm[1]);
        return lm.kOj4(mm[0], 4 * mm[1], 4), xm
      }
      get cxm() {
        let mm, xm;
        try {
          const Qm = lm.t1Ij(this.__wbg_ptr);
          return mm = Qm[0], xm = Qm[1], km(Qm[0], Qm[1])
        } finally {
          lm.kOj4(mm, xm, 1)
        }
      }
      get reads() {
        const mm = lm.aDaE(this.__wbg_ptr);
        var xm = tm(mm[0], mm[1]);
        return lm.kOj4(mm[0], 4 * mm[1], 4), xm
      }
      get validationModuleCodes() {
        const mm = lm.rtI7(this.__wbg_ptr);
        var xm = tm(mm[0], mm[1]);
        return lm.kOj4(mm[0], 4 * mm[1], 4), xm
      }
      get validationModuleKeys() {
        const mm = lm.U8Ai(this.__wbg_ptr);
        var xm = Jm(mm[0], mm[1]).slice();
        return lm.kOj4(mm[0], 1 * mm[1], 1), xm
      }
      get variantFlags() {
        const mm = lm.TJdq(this.__wbg_ptr);
        var xm, Qm, am = (xm = mm[0], Qm = mm[1], xm >>>= 0, (null !== om && 0 !== om.byteLength || (om = new Uint16Array(lm.memory.buffer)), om).subarray(xm / 2, xm / 2 + Qm)).slice();
        return lm.kOj4(mm[0], 2 * mm[1], 2), am
      }
      get Kxm() {
        let mm, xm;
        try {
          const Qm = lm.jXxu(this.__wbg_ptr);
          return mm = Qm[0], xm = Qm[1], km(Qm[0], Qm[1])
        } finally {
          lm.kOj4(mm, xm, 1)
        }
      }
    }

    function Om(mm, xm, Qm, am, Om, nm, gm) {
      const Ym = hm(mm, lm.mICS),
        cm = Mm,
        Km = hm(xm, lm.mICS),
        ym = Mm,
        em = hm(Qm, lm.mICS),
        Fm = Mm,
        bm = fm(am, lm.mICS),
        Vm = Mm,
        Dm = hm(Om, lm.mICS),
        um = Mm,
        Pm = hm(nm, lm.mICS),
        tm = Mm,
        Jm = hm(gm, lm.mICS),
        Am = Mm,
        Zm = lm.t3C7(Ym, cm, Km, ym, em, Fm, bm, Vm, Dm, um, Pm, tm, Jm, Am);
      if (Zm[2]) throw Um(Zm[1]);
      return Xm.__wrap(Zm[0])
    }

    function nm() {
      const mm = lm.VEPC();
      var xm = tm(mm[0], mm[1]);
      return lm.kOj4(mm[0], 4 * mm[1], 4), xm
    }

    function gm() {
      const mm = lm.XKN1();
      var xm = tm(mm[0], mm[1]);
      return lm.kOj4(mm[0], 4 * mm[1], 4), xm
    }

    function Ym() {
      lm.EWLc()
    }

    function cm(mm, xm, Qm, am, Xm) {
      let Om, nm;
      try {
        const cm = hm(mm, lm.mICS),
          Km = Mm,
          ym = fm(xm, lm.mICS),
          em = Mm,
          Fm = hm(Qm, lm.mICS),
          bm = Mm,
          Vm = fm(am, lm.mICS),
          Dm = Mm,
          um = function(mm, xm) {
            const Qm = xm(1 * mm.length, 1) >>> 0;
            return rm().set(mm, Qm / 1), Mm = mm.length, Qm
          }(Xm, lm.mICS),
          Pm = Mm,
          tm = lm.CfVh(cm, Km, ym, em, Fm, bm, Vm, Dm, um, Pm);
        var gm = tm[0],
          Ym = tm[1];
        if (tm[3]) throw gm = 0, Ym = 0, Um(tm[2]);
        return Om = gm, nm = Ym, km(gm, Ym)
      } finally {
        lm.kOj4(Om, nm, 1)
      }
    }

    function Km() {
      let mm, xm;
      try {
        const Qm = lm.ZF0G();
        return mm = Qm[0], xm = Qm[1], km(Qm[0], Qm[1])
      } finally {
        lm.kOj4(mm, xm, 1)
      }
    }

    function ym(mm) {
      let xm, Qm;
      try {
        const Om = lm.UDTm(mm);
        var am = Om[0],
          Xm = Om[1];
        if (Om[3]) throw am = 0, Xm = 0, Um(Om[2]);
        return xm = am, Qm = Xm, km(am, Xm)
      } finally {
        lm.kOj4(xm, Qm, 1)
      }
    }

    function em() {
      return lm.Skwe() >>> 0
    }

    function Fm() {
      let mm, xm;
      try {
        const Qm = lm.kJGF();
        return mm = Qm[0], xm = Qm[1], km(Qm[0], Qm[1])
      } finally {
        lm.kOj4(mm, xm, 1)
      }
    }

    function bm(mm, xm) {
      let Qm, am;
      try {
        const nm = hm(mm, lm.mICS),
          gm = Mm,
          Ym = fm(xm, lm.mICS),
          cm = Mm,
          Km = lm.Dbaa(nm, gm, Ym, cm);
        var Xm = Km[0],
          Om = Km[1];
        if (Km[3]) throw Xm = 0, Om = 0, Um(Km[2]);
        return Qm = Xm, am = Om, km(Xm, Om)
      } finally {
        lm.kOj4(Qm, am, 1)
      }
    }

    function Vm(mm) {
      let xm, Qm;
      try {
        const Om = lm.KPYm(Pm(mm));
        var am = Om[0],
          Xm = Om[1];
        if (Om[3]) throw am = 0, Xm = 0, Um(Om[2]);
        return xm = am, Qm = Xm, km(am, Xm)
      } finally {
        lm.kOj4(xm, Qm, 1)
      }
    }

    function Dm() {
      return {
        __proto__: null,
        fXLj: {
          __proto__: null,
          f6ei: function(mm, xm) {
            return Pm(Error(km(mm, xm)))
          },
          qRwx: function(mm) {
            return null === dm(mm)
          },
          ZapX: function(mm) {
            return "string" === typeof dm(mm)
          },
          SwHX: function(mm, xm) {
            const Qm = dm(xm),
              am = "string" === typeof Qm ? Qm : void 0;
            var Xm, Om = void 0 === (Xm = am) || null === Xm ? 0 : function(mm, xm, Qm) {
                if (void 0 === Qm) {
                  const Qm = Em.encode(mm),
                    am = xm(Qm.length, 1) >>> 0;
                  return rm().subarray(am, am + Qm.length).set(Qm), Mm = Qm.length, am
                }
                let am = mm.length,
                  Xm = xm(am, 1) >>> 0;
                const Om = rm();
                let nm = 0;
                for (; nm < am; nm++) {
                  const xm = mm.charCodeAt(nm);
                  if (xm > 127) break;
                  Om[Xm + nm] = xm
                }
                if (nm !== am) {
                  0 !== nm && (mm = mm.slice(nm)), Xm = Qm(Xm, am, am = nm + 3 * mm.length, 1) >>> 0;
                  const xm = rm().subarray(Xm + nm, Xm + am);
                  nm += Em.encodeInto(mm, xm).written, Xm = Qm(Xm, am, nm, 1) >>> 0
                }
                return Mm = nm, Xm
              }(am, lm.mICS, lm.dmIa),
              nm = Mm;
            Zm().setInt32(mm + 4, nm, !0), Zm().setInt32(mm + 0, Om, !0)
          },
          C6TX: function(mm, xm) {
            throw new Error(km(mm, xm))
          },
          mztD: function(mm, xm) {
            return dm(mm).charCodeAt(xm >>> 0)
          },
          C7Eq: function(mm, xm) {
            console.error(km(mm, xm))
          },
          LyLp: function(mm) {
            return dm(mm).length
          },
          asRI: function(mm, xm) {
            return Pm(km(mm, xm))
          },
          OCvX: function(mm) {
            Um(mm)
          }
        }
      }
    }
    Symbol.dispose && (Xm.prototype[Symbol.dispose] = Xm.prototype.free);
    const um = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((mm => lm.momH(mm, 1)));

    function Pm(mm) {
      Gm === sm.length && sm.push(sm.length + 1);
      const xm = Gm;
      return Gm = sm[xm], sm[xm] = mm, xm
    }

    function tm(mm, xm) {
      mm >>>= 0;
      const Qm = Zm(),
        am = [];
      for (let Xm = mm; Xm < mm + 4 * xm; Xm += 4) am.push(Um(Qm.getUint32(Xm, !0)));
      return am
    }

    function Jm(mm, xm) {
      return mm >>>= 0, rm().subarray(mm / 1, mm / 1 + xm)
    }
    let Am = null;

    function Zm() {
      return null !== Am && Am.buffer === lm.memory.buffer || (Am = new DataView(lm.memory.buffer)), Am
    }

    function km(mm, xm) {
      return function(mm, xm) {
        Im += xm, Im >= wm && (Nm = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Nm.decode(), Im = xm);
        return Nm.decode(rm().subarray(mm, mm + xm))
      }(mm >>> 0, xm)
    }
    let om = null;
    let Sm = null;
    let Tm = null;

    function rm() {
      return null !== Tm && 0 !== Tm.byteLength || (Tm = new Uint8Array(lm.memory.buffer)), Tm
    }

    function dm(mm) {
      return sm[mm]
    }
    let sm = new Array(1024).fill(void 0);
    sm.push(void 0, null, !0, !1);
    let Gm = sm.length;

    function fm(mm, xm) {
      const Qm = xm(4 * mm.length, 4) >>> 0;
      return (null !== Sm && 0 !== Sm.byteLength || (Sm = new Uint32Array(lm.memory.buffer)), Sm).set(mm, Qm / 4), Mm = mm.length, Qm
    }

    function hm(mm, xm) {
      const Qm = xm(4 * mm.length, 4) >>> 0,
        am = Zm();
      for (let Xm = 0; Xm < mm.length; Xm++) am.setUint32(Qm + 4 * Xm, Pm(mm[Xm]), !0);
      return Mm = mm.length, Qm
    }

    function Um(mm) {
      const xm = dm(mm);
      return function(mm) {
        mm < 1028 || (sm[mm] = Gm, Gm = mm)
      }(mm), xm
    }
    let Nm = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    Nm.decode();
    const wm = 2146435072;
    let Im = 0;
    const Em = new TextEncoder;
    "encodeInto" in Em || (Em.encodeInto = function(mm, xm) {
      const Qm = Em.encode(mm);
      return xm.set(Qm), {
        read: mm.length,
        written: Qm.length
      }
    });
    let Bm, pm, lm, Mm = 0;

    function im(mm, xm) {
      return pm = mm, lm = mm.exports, Bm = xm, Am = null, om = null, Sm = null, Tm = null, lm.uicE(), lm
    }

    function Wm(mm) {
      if (void 0 !== lm) return lm;
      void 0 !== mm && (Object.getPrototypeOf(mm) === Object.prototype ? ({
        module: mm
      } = mm) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const xm = Dm();
      mm instanceof WebAssembly.Module || (mm = new WebAssembly.Module(mm));
      return im(new WebAssembly.Instance(mm, xm), mm)
    }
    async function jm(mm) {
      if (void 0 !== lm) return lm;
      void 0 !== mm && (Object.getPrototypeOf(mm) === Object.prototype ? ({
        module_or_path: mm
      } = mm) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const xm = Dm();
      ("string" === typeof mm || "function" === typeof Request && mm instanceof Request || "function" === typeof URL && mm instanceof URL) && (mm = fetch(mm));
      const {
        instance: Qm,
        module: am
      } = await async function(mm, xm) {
        if ("function" === typeof Response && mm instanceof Response) {
          if (!mm.ok) throw new Error(`failed to fetch Wasm: ${mm.status} ${mm.statusText} fetching '${mm.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(mm, xm)
          } catch (Qm) {
            if (! function(mm) {
                switch (mm) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(mm.type) || "application/wasm" === mm.headers.get("Content-Type")) throw Qm;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", Qm)
          }
          const am = await mm.arrayBuffer();
          return await WebAssembly.instantiate(am, xm)
        } {
          const Qm = await WebAssembly.instantiate(mm, xm);
          return Qm instanceof WebAssembly.Instance ? {
            instance: Qm,
            module: mm
          } : Qm
        }
      }(await mm, xm);
      return im(Qm, am)
    }
    var qm = Qm(4176),
      zm = Qm(11069);
    class Lm extends Error {
      stage;
      constructor(mm, xm) {
        super((0, qm.y)(mm, xm), {
          cause: xm
        }), this.name = "BloxdShaderPackWasmLoadError", this.stage = mm
      }
    }
    let Cm = null,
      Rm = null;

    function Hm() {
      return Cm ? Promise.resolve(Cm) : (Rm || (Rm = async function() {
        let mm;
        try {
          mm = await (0, qm.B)(new Qm.U(Qm(11072)), (0, zm.d)("bloxd_wasm_shader_pack", "optional"))
        } catch (xm) {
          throw new Lm((0, qm.D)(xm), xm)
        }
        try {
          await jm({
            module_or_path: mm
          })
        } catch (xm) {
          throw new Lm("instantiate", xm)
        }
        return Cm = am, Cm
      }(), Rm.then(void 0, (() => {
        Rm = null
      }))), Rm)
    }
    var mx = Qm(11078);

    function xx(mm) {
      let [xm, Qm, am, Xm] = mm;
      const Om = {
        file: xm,
        line: Qm,
        message: am
      };
      return Xm && (Om.variants = Xm.map(mx.j)), Om
    }

    function Qx(mm) {
      return JSON.parse(mm).map(xx)
    }

    function ax(mm, xm) {
      if (!Number.isInteger(mm) || mm < 0 || mm > 4294967295) throw new Error(`${xm} ${mm} is not a whole number from 0 to 4294967295`);
      return mm
    }

    function Xx(mm) {
      return [mm.named.map((mm => mm.name)), Uint32Array.from(mm.named, (mm => ax(mm.id, "Texture ID")))]
    }
    const Ox = new WeakMap;
    const nx = new WeakMap,
      gx = new WeakSet;

    function Yx(mm, xm) {
      if (gx.has(mm)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
      try {
        return xm()
      } catch (Qm) {
        throw Qm instanceof WebAssembly.RuntimeError && gx.add(mm), Qm
      }
    }

    function vx(mm) {
      let xm = nx.get(mm);
      if (!xm) {
        let Qm, am;
        xm = {
          jB: (xm, Qm) => Yx(mm, (() => function(mm, xm, Qm) {
            const am = mm.jB(xm.map((mm => mm.path)), xm.map((mm => mm.source)), ...Xx(Qm), Qm.aliases.map((mm => mm.name)), Qm.aliases.map((mm => mm.texture)), Qm.aliases.map((mm => mm.kind)));
            let Xm = !1;
            try {
              const mm = am.validationModuleCodes,
                xm = Array.from(am.validationModuleKeys, ((xm, Qm) => ({
                  key: (0, mx.j)(xm),
                  code: mm[Qm]
                }))),
                Qm = {
                  errors: Qx(am.vxm),
                  offInStrict: Qx(am.cxm),
                  warnings: Qx(am.Kxm),
                  variants: (0, mx.f)(am),
                  validationModules: xm,
                  features: am.features
                };
              return xm.forEach(((mm, xm) => {
                Ox.set(mm, {
                  pack: am,
                  index: xm
                })
              })), Xm = xm.length > 0, Qm
            } finally {
              Xm || am.free()
            }
          }(mm, xm, Qm))),
          mapValidationMessage: (xm, Qm) => {
            const am = Ox.get(xm);
            if (!am) throw new Error("mapValidationMessage takes a validation module this compiler made");
            return xx(JSON.parse(Yx(mm, (() => am.pack.mapValidationMessage(am.index, Qm.lineNum, Qm.linePos, Qm.message, Qm.type)))))
          },
          qB: xm => Yx(mm, (() => function(mm, xm) {
            const Qm = new Int32Array(xm.length),
              am = [];
            return xm.forEach(((mm, xm) => {
              Qm[xm] = mm.variants ? mm.variants.length : -1;
              for (const Qm of mm.variants ?? []) am.push((0, mx.i)(Qm))
            })), Qx(mm.qB(xm.map((mm => mm.file)), Uint32Array.from(xm, (mm => ax(mm.line, "Diagnostic line"))), xm.map((mm => mm.message)), Qm, Uint8Array.from(am)))
          }(mm, xm))),
          oN: xm => Yx(mm, (() => mm.oN(...Xx(xm)))),
          get SHADER_PACK_HEADER_VERSION() {
            return Qm ??= Yx(mm, (() => mm.gxm())), Qm
          },
          get DEFAULT_SHADER_PACK_FILES() {
            return am ??= Yx(mm, (() => {
              const xm = mm.Xxm();
              return mm.axm().map(((mm, Qm) => ({
                path: mm,
                source: xm[Qm]
              })))
            })), am
          },
          Yxm: xm => Yx(mm, (() => mm.Yxm(xm))),
          resolveHeader: xm => Yx(mm, (() => mm.nxm((0, mx.i)(xm)))),
          Oxm: () => Yx(mm, (() => mm.Oxm()))
        }, nx.set(mm, xm)
      }
      return xm
    }
    var cx = Qm(6897),
      Kx = Qm(978),
      yx = Qm(11074);
    const ex = "bloxdShaderPackWasmFailureReported";
    let Fx = null;

    function bx() {
      return Fx ??= async function() {
        if ("undefined" === typeof WebAssembly) return Vx("unsupported", "This browser has no WebAssembly"), null;
        const mm = (0, yx.c)().then((() => !0), (mm => (console.error("Could not load the shader pack textures, so shader packs can't run", mm), !1)));
        try {
          await (0, Kx.k)();
          const xm = await async function() {
            let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Hm;
            return vx(await mm())
          }();
          return await mm ? xm : null
        } catch (xm) {
          const mm = xm instanceof Error ? xm.message : String(xm);
          return Vx(cx.b[xm instanceof Lm ? xm.stage : "instantiate"], mm), null
        }
      }(), Fx
    }

    function Vx(mm, xm) {
      (0, cx.e)(ex, `Shader pack wasm ${mm}, so shader packs can't run: ${xm}`, xm, `shader_pack_${mm}`)
    }
  },
  11072: (mm, xm, Qm) => {
    mm.exports = Qm.p + "static/media/bloxd_wasm_shader_pack_bg.666b819fef0d3785aba7.wasm"
  },
  11069: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => nm
    });
    var am = Qm(4176);
    const Xm = {
      bloxd_wasm: () => "322627dcd18ed9f5187fcd654a44696aa56bc474c4c7f3d77d111ea4e4bc6ef2",
      bloxd_wasm_client: () => "83b73ae97fa9fb1271c2edbb583493976ce846b9e946979e3306c290b2f723b6",
      bloxd_wasm_workers: () => "6f724ba16b49b043c32a2f47e75d3e35b65afa513bfa6cbaacbce7cb3fd8af88",
      bloxd_wasm_models: () => "1ec358e5f84606ca5d427b4ef51fbccf6c64d5b312cbbe9b4f0de44d06da9bdc",
      bloxd_wasm_webgpu: () => "b400becfde18e5bad49f30950f1ac018cec5ac378ad3908ca7875bc761c1b7d3",
      bloxd_wasm_webgl: () => "20120ac1b09ddc62d0fe7b080febbc4c501ef97ae07b82c75495d4ac0f8ad684",
      bloxd_wasm_webgl1: () => "8a769de1ef15ebe1c9d9f219fa7dcf2cdf1474fd7bee7b101af69ab96550e9c8",
      bloxd_wasm_replay: () => "4b599687275f9463da17222c8dd82e12898ce899197fe8e3559739c055742fe3",
      bloxd_wasm_recorder: () => "c6b414eb38ae8354fbcbf981a5d45e6884be2b5aee62bb43ac77f86b503dca49",
      bloxd_wasm_anim: () => "e974d3dc478344047d0475be9d3bf84ceefb2eba62f3043f502328b4fc40d05d",
      bloxd_wasm_textures: () => "0c46d9a17a7f7b3692f8bc1e14281a93ef62655a6a788ff5deefe242545f3bc5",
      bloxd_wasm_shader_pack: () => "a729c00b2d3047b6338485eb9fa6eb683834e184f209428e66c201123348b328"
    };
    var Om = Qm(8265);

    function nm(mm, xm) {
      const Qm = Object.prototype.hasOwnProperty.call(Xm, mm) ? Xm[mm]() : void 0;
      if (void 0 !== Qm) return {
        sha256: Qm,
        onMismatch: () => {
          (0, Om.o)(mm, xm)
        },
        onReloaded: () => {
          (0, Om.o)(mm, "reload")
        }
      };
      throw new am.h(`${mm} has no release digest, so this build refuses it`)
    }
  },
  11078: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => dm,
      f: () => sm,
      i: () => Sm,
      j: () => om
    });
    var am = Qm(6538);
    const Xm = 8,
      Om = 3,
      nm = 1,
      gm = 2,
      Ym = 4,
      cm = 8,
      Km = 16,
      ym = 32,
      em = 64,
      Fm = 128,
      bm = 256,
      Vm = 512,
      Dm = 1024,
      um = 2048,
      Pm = 4096,
      tm = 16384,
      Jm = 32768,
      Am = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", am.i, am.h];

    function Zm(mm) {
      if (!mm) return 0;
      const xm = Am.indexOf(mm);
      if (xm <= 0) throw new Error(`"${mm}" is not a shader pack hook function`);
      return xm
    }

    function km(mm) {
      if (0 === mm) return null;
      const xm = Am[mm];
      if (void 0 === xm) throw new Error(`${mm} is not a shader pack hook function id`);
      return xm
    }

    function om(mm) {
      const xm = am.d.length;
      return {
        strict: mm >= xm,
        program: am.d[mm % xm]
      }
    }

    function Sm(mm) {
      return Number(mm.strict) * am.d.length + am.d.indexOf(mm.program)
    }

    function Tm(mm) {
      return "" === mm ? [] : mm.split(" ")
    }

    function rm(mm) {
      if (null === mm) return 0;
      if (mm === am.i) return bm;
      if (mm === am.h) return Vm;
      throw new Error(`"${mm}" is not what bloxdSky calls`)
    }

    function dm(mm) {
      const xm = {
        variantFlags: new Uint16Array(Xm),
        hooks: new Uint8Array(Xm * Om),
        moduleCodes: Array(Xm).fill(""),
        reads: Array(2 * Xm).fill("")
      };
      for (const Qm of mm) {
        const mm = Sm(Qm.key),
          am = (mm, xm) => null === Qm.hooks.surface || Qm.reads.fragment.includes(mm) ? 0 : xm;
        xm.variantFlags[mm] = (Qm.sceneDepth ? nm : 0) | (Qm.movesVertices ? gm : 0) | (Qm.sunShadow ? Ym : 0) | (Qm.airShadow ? cm : 0) | (Qm.discards ? Km : 0) | am("localPosition", ym) | am("enchantSpeed", em) | am("enchantTier", Fm) | rm(Qm.sky) | (Qm.noise ? Dm : 0) | (Qm.stars ? um : 0) | (Qm.fogsLast ? Pm : 0) | (Qm.texel ? tm : 0) | (Qm.skyCells ? Jm : 0), xm.hooks[mm * Om] = Zm(Qm.hooks.vertex), xm.hooks[mm * Om + 1] = Zm(Qm.hooks.surface), xm.hooks[mm * Om + 2] = Zm(Qm.hooks.light), xm.moduleCodes[mm] = Qm.moduleCode, xm.reads[2 * mm] = Qm.reads.vertex.join(" "), xm.reads[2 * mm + 1] = Qm.reads.fragment.join(" ")
      }
      if (mm.some((mm => void 0 !== mm.retryModuleCode))) {
        const Qm = Array(Xm).fill("");
        for (const xm of mm) Qm[Sm(xm.key)] = xm.retryModuleCode ?? "";
        xm.moduleCodes.push(...Qm)
      }
      return xm
    }

    function sm(mm) {
      const {
        hooks: xm,
        moduleCodes: Qm,
        reads: ym
      } = mm;
      return Array.from(mm.variantFlags, ((mm, em) => {
        const Fm = em * Om,
          Am = Qm[Xm + em];
        return {
          key: om(em),
          hooks: {
            vertex: km(xm[Fm]),
            surface: km(xm[Fm + 1]),
            light: km(xm[Fm + 2])
          },
          moduleCode: Qm[em],
          sceneDepth: 0 !== (mm & nm),
          sunShadow: 0 !== (mm & Ym),
          airShadow: 0 !== (mm & cm),
          movesVertices: 0 !== (mm & gm),
          discards: 0 !== (mm & Km),
          sky: 0 !== (mm & bm) ? am.i : 0 !== (mm & Vm) ? am.h : null,
          noise: 0 !== (mm & Dm),
          stars: 0 !== (mm & um),
          fogsLast: 0 !== (mm & Pm),
          texel: 0 !== (mm & tm),
          skyCells: 0 !== (mm & Jm),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(Qm[em]),
          reads: {
            vertex: Tm(ym[2 * em]),
            fragment: Tm(ym[2 * em + 1])
          },
          ...Am ? {
            retryModuleCode: Am
          } : {}
        }
      }))
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);