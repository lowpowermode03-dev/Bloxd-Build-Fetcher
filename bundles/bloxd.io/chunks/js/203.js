export const id = 203;
export const ids = [203];
export const modules = {
  10883: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      loadPageShaderPackCompiler: () => Hb
    });
    var xh = {};
    Bh.r(xh), Bh.d(xh, {
      ahh: () => Vh,
      rG: () => kh,
      default: () => yh,
      kBh: () => Oh,
      OBh: () => vh,
      initSync: () => Gh,
      MB: () => Zh,
      uG: () => Rh,
      vBh: () => nh,
      ZBh: () => oh,
      yN: () => Wh,
      RBh: () => Th,
      Qq: () => Hh,
      nBh: () => th
    });
    class Vh {
      static __wrap(hh) {
        const bh = Object.create(Vh.prototype);
        return bh.__wbg_ptr = hh, Xh.register(bh, bh.__wbg_ptr, bh), bh
      }
      __destroy_into_raw() {
        const hh = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Xh.unregister(this), hh
      }
      free() {
        const hh = this.__destroy_into_raw();
        Dh.Hlti(hh, 0)
      }
      get oBh() {
        let hh, bh;
        try {
          const Bh = Dh.Mp5J(this.__wbg_ptr);
          return hh = Bh[0], bh = Bh[1], ih(Bh[0], Bh[1])
        } finally {
          Dh.gtt1(hh, bh, 1)
        }
      }
      get features() {
        const hh = Dh.Q89s(this.__wbg_ptr);
        var bh = mh(hh[0], hh[1]);
        return Dh.gtt1(hh[0], 4 * hh[1], 4), bh
      }
      get hooks() {
        const hh = Dh.zC6m(this.__wbg_ptr);
        var bh = wh(hh[0], hh[1]).slice();
        return Dh.gtt1(hh[0], 1 * hh[1], 1), bh
      }
      mapValidationMessage(hh, bh, Bh, xh, Vh) {
        let kh, Oh;
        try {
          const Rh = Dh.A7pO(this.__wbg_ptr, hh, bh, Bh, Kh(xh), Kh(Vh));
          var vh = Rh[0],
            Zh = Rh[1];
          if (Rh[3]) throw vh = 0, Zh = 0, Nh(Rh[2]);
          return kh = vh, Oh = Zh, ih(vh, Zh)
        } finally {
          Dh.gtt1(kh, Oh, 1)
        }
      }
      get moduleCodes() {
        const hh = Dh.eM1I(this.__wbg_ptr);
        var bh = mh(hh[0], hh[1]);
        return Dh.gtt1(hh[0], 4 * hh[1], 4), bh
      }
      get WBh() {
        let hh, bh;
        try {
          const Bh = Dh.fwRg(this.__wbg_ptr);
          return hh = Bh[0], bh = Bh[1], ih(Bh[0], Bh[1])
        } finally {
          Dh.gtt1(hh, bh, 1)
        }
      }
      get reads() {
        const hh = Dh.ml0i(this.__wbg_ptr);
        var bh = mh(hh[0], hh[1]);
        return Dh.gtt1(hh[0], 4 * hh[1], 4), bh
      }
      get validationModuleCodes() {
        const hh = Dh.jMgY(this.__wbg_ptr);
        var bh = mh(hh[0], hh[1]);
        return Dh.gtt1(hh[0], 4 * hh[1], 4), bh
      }
      get validationModuleKeys() {
        const hh = Dh.b89t(this.__wbg_ptr);
        var bh = wh(hh[0], hh[1]).slice();
        return Dh.gtt1(hh[0], 1 * hh[1], 1), bh
      }
      get variantFlags() {
        const hh = Dh.U5Vz(this.__wbg_ptr);
        var bh, Bh, xh = (bh = hh[0], Bh = hh[1], bh >>>= 0, (null !== Yh && 0 !== Yh.byteLength || (Yh = new Uint16Array(Dh.memory.buffer)), Yh).subarray(bh / 2, bh / 2 + Bh)).slice();
        return Dh.gtt1(hh[0], 2 * hh[1], 2), xh
      }
      get TBh() {
        let hh, bh;
        try {
          const Bh = Dh.B3zP(this.__wbg_ptr);
          return hh = Bh[0], bh = Bh[1], ih(Bh[0], Bh[1])
        } finally {
          Dh.gtt1(hh, bh, 1)
        }
      }
    }

    function kh(hh, bh, Bh, xh, kh, Oh, vh) {
      const Zh = ah(hh, Dh.wQ2i),
        Rh = jh,
        nh = ah(bh, Dh.wQ2i),
        oh = jh,
        Wh = ah(Bh, Dh.wQ2i),
        Th = jh,
        Hh = Sh(xh, Dh.wQ2i),
        th = jh,
        fh = ah(kh, Dh.wQ2i),
        Xh = jh,
        Kh = ah(Oh, Dh.wQ2i),
        mh = jh,
        wh = ah(vh, Dh.wQ2i),
        lh = jh,
        Ch = Dh.cFU2(Zh, Rh, nh, oh, Wh, Th, Hh, th, fh, Xh, Kh, mh, wh, lh);
      if (Ch[2]) throw Nh(Ch[1]);
      return Vh.__wrap(Ch[0])
    }

    function Oh() {
      const hh = Dh.gXAt();
      var bh = mh(hh[0], hh[1]);
      return Dh.gtt1(hh[0], 4 * hh[1], 4), bh
    }

    function vh() {
      const hh = Dh.mRhr();
      var bh = mh(hh[0], hh[1]);
      return Dh.gtt1(hh[0], 4 * hh[1], 4), bh
    }

    function Zh() {
      Dh.Xyaf()
    }

    function Rh(hh, bh, Bh, xh, Vh) {
      let kh, Oh;
      try {
        const Rh = ah(hh, Dh.wQ2i),
          nh = jh,
          oh = Sh(bh, Dh.wQ2i),
          Wh = jh,
          Th = ah(Bh, Dh.wQ2i),
          Hh = jh,
          th = Sh(xh, Dh.wQ2i),
          fh = jh,
          Xh = function(hh, bh) {
            const Bh = bh(1 * hh.length, 1) >>> 0;
            return ph().set(hh, Bh / 1), jh = hh.length, Bh
          }(Vh, Dh.wQ2i),
          Kh = jh,
          mh = Dh.y8wE(Rh, nh, oh, Wh, Th, Hh, th, fh, Xh, Kh);
        var vh = mh[0],
          Zh = mh[1];
        if (mh[3]) throw vh = 0, Zh = 0, Nh(mh[2]);
        return kh = vh, Oh = Zh, ih(vh, Zh)
      } finally {
        Dh.gtt1(kh, Oh, 1)
      }
    }

    function nh() {
      let hh, bh;
      try {
        const Bh = Dh.pTq3();
        return hh = Bh[0], bh = Bh[1], ih(Bh[0], Bh[1])
      } finally {
        Dh.gtt1(hh, bh, 1)
      }
    }

    function oh(hh) {
      let bh, Bh;
      try {
        const kh = Dh.sUqb(hh);
        var xh = kh[0],
          Vh = kh[1];
        if (kh[3]) throw xh = 0, Vh = 0, Nh(kh[2]);
        return bh = xh, Bh = Vh, ih(xh, Vh)
      } finally {
        Dh.gtt1(bh, Bh, 1)
      }
    }

    function Wh() {
      return Dh.lqsE() >>> 0
    }

    function Th() {
      let hh, bh;
      try {
        const Bh = Dh.sKL1();
        return hh = Bh[0], bh = Bh[1], ih(Bh[0], Bh[1])
      } finally {
        Dh.gtt1(hh, bh, 1)
      }
    }

    function Hh(hh, bh) {
      let Bh, xh;
      try {
        const Oh = ah(hh, Dh.wQ2i),
          vh = jh,
          Zh = Sh(bh, Dh.wQ2i),
          Rh = jh,
          nh = Dh.tsLt(Oh, vh, Zh, Rh);
        var Vh = nh[0],
          kh = nh[1];
        if (nh[3]) throw Vh = 0, kh = 0, Nh(nh[2]);
        return Bh = Vh, xh = kh, ih(Vh, kh)
      } finally {
        Dh.gtt1(Bh, xh, 1)
      }
    }

    function th(hh) {
      let bh, Bh;
      try {
        const kh = Dh.UVrC(Kh(hh));
        var xh = kh[0],
          Vh = kh[1];
        if (kh[3]) throw xh = 0, Vh = 0, Nh(kh[2]);
        return bh = xh, Bh = Vh, ih(xh, Vh)
      } finally {
        Dh.gtt1(bh, Bh, 1)
      }
    }

    function fh() {
      return {
        __proto__: null,
        aqIK: {
          __proto__: null,
          IvPd: function(hh, bh) {
            return Kh(Error(ih(hh, bh)))
          },
          WgG2: function(hh) {
            return null === dh(hh)
          },
          GjHq: function(hh) {
            return "string" === typeof dh(hh)
          },
          xMJY: function(hh, bh) {
            const Bh = dh(bh),
              xh = "string" === typeof Bh ? Bh : void 0;
            var Vh, kh = void 0 === (Vh = xh) || null === Vh ? 0 : function(hh, bh, Bh) {
                if (void 0 === Bh) {
                  const Bh = qh.encode(hh),
                    xh = bh(Bh.length, 1) >>> 0;
                  return ph().subarray(xh, xh + Bh.length).set(Bh), jh = Bh.length, xh
                }
                let xh = hh.length,
                  Vh = bh(xh, 1) >>> 0;
                const kh = ph();
                let Oh = 0;
                for (; Oh < xh; Oh++) {
                  const bh = hh.charCodeAt(Oh);
                  if (bh > 127) break;
                  kh[Vh + Oh] = bh
                }
                if (Oh !== xh) {
                  0 !== Oh && (hh = hh.slice(Oh)), Vh = Bh(Vh, xh, xh = Oh + 3 * hh.length, 1) >>> 0;
                  const bh = ph().subarray(Vh + Oh, Vh + xh);
                  Oh += qh.encodeInto(hh, bh).written, Vh = Bh(Vh, xh, Oh, 1) >>> 0
                }
                return jh = Oh, Vh
              }(xh, Dh.wQ2i, Dh.vWel),
              Oh = jh;
            Ch().setInt32(hh + 4, Oh, !0), Ch().setInt32(hh + 0, kh, !0)
          },
          wKye: function(hh, bh) {
            throw new Error(ih(hh, bh))
          },
          uZLe: function(hh, bh) {
            return dh(hh).charCodeAt(bh >>> 0)
          },
          Vfq1: function(hh, bh) {
            console.error(ih(hh, bh))
          },
          xw6I: function(hh) {
            return dh(hh).length
          },
          yNns: function(hh, bh) {
            return Kh(ih(hh, bh))
          },
          XcLN: function(hh) {
            Nh(hh)
          }
        }
      }
    }
    Symbol.dispose && (Vh.prototype[Symbol.dispose] = Vh.prototype.free);
    const Xh = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((hh => Dh.Hlti(hh, 1)));

    function Kh(hh) {
      Jh === Ih.length && Ih.push(Ih.length + 1);
      const bh = Jh;
      return Jh = Ih[bh], Ih[bh] = hh, bh
    }

    function mh(hh, bh) {
      hh >>>= 0;
      const Bh = Ch(),
        xh = [];
      for (let Vh = hh; Vh < hh + 4 * bh; Vh += 4) xh.push(Nh(Bh.getUint32(Vh, !0)));
      return xh
    }

    function wh(hh, bh) {
      return hh >>>= 0, ph().subarray(hh / 1, hh / 1 + bh)
    }
    let lh = null;

    function Ch() {
      return null !== lh && lh.buffer === Dh.memory.buffer || (lh = new DataView(Dh.memory.buffer)), lh
    }

    function ih(hh, bh) {
      return function(hh, bh) {
        sh += bh, sh >= Fh && (gh = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), gh.decode(), sh = bh);
        return gh.decode(ph().subarray(hh, hh + bh))
      }(hh >>> 0, bh)
    }
    let Yh = null;
    let Qh = null;
    let Lh = null;

    function ph() {
      return null !== Lh && 0 !== Lh.byteLength || (Lh = new Uint8Array(Dh.memory.buffer)), Lh
    }

    function dh(hh) {
      return Ih[hh]
    }
    let Ih = new Array(1024).fill(void 0);
    Ih.push(void 0, null, !0, !1);
    let Jh = Ih.length;

    function Sh(hh, bh) {
      const Bh = bh(4 * hh.length, 4) >>> 0;
      return (null !== Qh && 0 !== Qh.byteLength || (Qh = new Uint32Array(Dh.memory.buffer)), Qh).set(hh, Bh / 4), jh = hh.length, Bh
    }

    function ah(hh, bh) {
      const Bh = bh(4 * hh.length, 4) >>> 0,
        xh = Ch();
      for (let Vh = 0; Vh < hh.length; Vh++) xh.setUint32(Bh + 4 * Vh, Kh(hh[Vh]), !0);
      return jh = hh.length, Bh
    }

    function Nh(hh) {
      const bh = dh(hh);
      return function(hh) {
        hh < 1028 || (Ih[hh] = Jh, Jh = hh)
      }(hh), bh
    }
    let gh = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    gh.decode();
    const Fh = 2146435072;
    let sh = 0;
    const qh = new TextEncoder;
    "encodeInto" in qh || (qh.encodeInto = function(hh, bh) {
      const Bh = qh.encode(hh);
      return bh.set(Bh), {
        read: hh.length,
        written: Bh.length
      }
    });
    let zh, ch, Dh, jh = 0;

    function eh(hh, bh) {
      return ch = hh, Dh = hh.exports, zh = bh, lh = null, Yh = null, Qh = null, Lh = null, Dh.HJXN(), Dh
    }

    function Gh(hh) {
      if (void 0 !== Dh) return Dh;
      void 0 !== hh && (Object.getPrototypeOf(hh) === Object.prototype ? ({
        module: hh
      } = hh) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const bh = fh();
      hh instanceof WebAssembly.Module || (hh = new WebAssembly.Module(hh));
      return eh(new WebAssembly.Instance(hh, bh), hh)
    }
    async function yh(hh) {
      if (void 0 !== Dh) return Dh;
      void 0 !== hh && (Object.getPrototypeOf(hh) === Object.prototype ? ({
        module_or_path: hh
      } = hh) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const bh = fh();
      ("string" === typeof hh || "function" === typeof Request && hh instanceof Request || "function" === typeof URL && hh instanceof URL) && (hh = fetch(hh));
      const {
        instance: Bh,
        module: xh
      } = await async function(hh, bh) {
        if ("function" === typeof Response && hh instanceof Response) {
          if (!hh.ok) throw new Error(`failed to fetch Wasm: ${hh.status} ${hh.statusText} fetching '${hh.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(hh, bh)
          } catch (Bh) {
            if (! function(hh) {
                switch (hh) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(hh.type) || "application/wasm" === hh.headers.get("Content-Type")) throw Bh;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", Bh)
          }
          const xh = await hh.arrayBuffer();
          return await WebAssembly.instantiate(xh, bh)
        } {
          const Bh = await WebAssembly.instantiate(hh, bh);
          return Bh instanceof WebAssembly.Instance ? {
            instance: Bh,
            module: hh
          } : Bh
        }
      }(await hh, bh);
      return eh(Bh, xh)
    }
    var Ph = Bh(4039),
      rh = Bh(10888);
    class Uh extends Error {
      stage;
      constructor(hh, bh) {
        super((0, Ph.B)(hh, bh), {
          cause: bh
        }), this.name = "BloxdShaderPackWasmLoadError", this.stage = hh
      }
    }
    let Ah = null,
      Mh = null;

    function Eh() {
      return Ah ? Promise.resolve(Ah) : (Mh || (Mh = async function() {
        let hh;
        try {
          hh = await (0, Ph.F)(new Bh.U(Bh(10892)), (0, rh.c)("bloxd_wasm_shader_pack", "optional"))
        } catch (bh) {
          throw new Uh((0, Ph.L)(bh), bh)
        }
        try {
          await yh({
            module_or_path: hh
          })
        } catch (bh) {
          throw new Uh("instantiate", bh)
        }
        return Ah = xh, Ah
      }(), Mh.then(void 0, (() => {
        Mh = null
      }))), Mh)
    }
    var uh = Bh(10897);

    function hb(hh) {
      let [bh, Bh, xh, Vh] = hh;
      const kh = {
        file: bh,
        line: Bh,
        message: xh
      };
      return Vh && (kh.variants = Vh.map(uh.j)), kh
    }

    function bb(hh) {
      return JSON.parse(hh).map(hb)
    }

    function Bb(hh, bh) {
      if (!Number.isInteger(hh) || hh < 0 || hh > 4294967295) throw new Error(`${bh} ${hh} is not a whole number from 0 to 4294967295`);
      return hh
    }

    function xb(hh) {
      return [hh.named.map((hh => hh.name)), Uint32Array.from(hh.named, (hh => Bb(hh.id, "Texture ID")))]
    }
    const Vb = new WeakMap;
    const kb = new WeakMap,
      Ob = new WeakSet;

    function vb(hh, bh) {
      if (Ob.has(hh)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
      try {
        return bh()
      } catch (Bh) {
        throw Bh instanceof WebAssembly.RuntimeError && Ob.add(hh), Bh
      }
    }

    function Zb(hh) {
      let bh = kb.get(hh);
      if (!bh) {
        let Bh, xh;
        bh = {
          rG: (bh, Bh) => vb(hh, (() => function(hh, bh, Bh) {
            const xh = hh.rG(bh.map((hh => hh.path)), bh.map((hh => hh.source)), ...xb(Bh), Bh.aliases.map((hh => hh.name)), Bh.aliases.map((hh => hh.texture)), Bh.aliases.map((hh => hh.kind)));
            let Vh = !1;
            try {
              const hh = xh.validationModuleCodes,
                bh = Array.from(xh.validationModuleKeys, ((bh, Bh) => ({
                  key: (0, uh.j)(bh),
                  code: hh[Bh]
                }))),
                Bh = {
                  errors: bb(xh.oBh),
                  offInStrict: bb(xh.WBh),
                  warnings: bb(xh.TBh),
                  variants: (0, uh.f)(xh),
                  validationModules: bh,
                  features: xh.features
                };
              return bh.forEach(((hh, bh) => {
                Vb.set(hh, {
                  pack: xh,
                  index: bh
                })
              })), Vh = bh.length > 0, Bh
            } finally {
              Vh || xh.free()
            }
          }(hh, bh, Bh))),
          mapValidationMessage: (bh, Bh) => {
            const xh = Vb.get(bh);
            if (!xh) throw new Error("mapValidationMessage takes a validation module this compiler made");
            return hb(JSON.parse(vb(hh, (() => xh.pack.mapValidationMessage(xh.index, Bh.lineNum, Bh.linePos, Bh.message, Bh.type)))))
          },
          uG: bh => vb(hh, (() => function(hh, bh) {
            const Bh = new Int32Array(bh.length),
              xh = [];
            return bh.forEach(((hh, bh) => {
              Bh[bh] = hh.variants ? hh.variants.length : -1;
              for (const Bh of hh.variants ?? []) xh.push((0, uh.h)(Bh))
            })), bb(hh.uG(bh.map((hh => hh.file)), Uint32Array.from(bh, (hh => Bb(hh.line, "Diagnostic line"))), bh.map((hh => hh.message)), Bh, Uint8Array.from(xh)))
          }(hh, bh))),
          Qq: bh => vb(hh, (() => hh.Qq(...xb(bh)))),
          get SHADER_PACK_HEADER_VERSION() {
            return Bh ??= vb(hh, (() => hh.RBh())), Bh
          },
          get DEFAULT_SHADER_PACK_FILES() {
            return xh ??= vb(hh, (() => {
              const bh = hh.OBh();
              return hh.kBh().map(((hh, Bh) => ({
                path: hh,
                source: bh[Bh]
              })))
            })), xh
          },
          nBh: bh => vb(hh, (() => hh.nBh(bh))),
          resolveHeader: bh => vb(hh, (() => hh.ZBh((0, uh.h)(bh)))),
          vBh: () => vb(hh, (() => hh.vBh()))
        }, kb.set(hh, bh)
      }
      return bh
    }
    var Rb = Bh(6746),
      nb = Bh(974),
      ob = Bh(10894);
    const Wb = "bloxdShaderPackWasmFailureReported";
    let Tb = null;

    function Hb() {
      return Tb ??= async function() {
        if ("undefined" === typeof WebAssembly) return tb("unsupported", "This browser has no WebAssembly"), null;
        const hh = (0, ob.d)().then((() => !0), (hh => (console.error("Could not load the shader pack textures, so shader packs can't run", hh), !1)));
        try {
          await (0, nb.m)();
          const bh = await async function() {
            let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Eh;
            return Zb(await hh())
          }();
          return await hh ? bh : null
        } catch (bh) {
          const hh = bh instanceof Error ? bh.message : String(bh);
          return tb(Rb.b[bh instanceof Uh ? bh.stage : "instantiate"], hh), null
        }
      }(), Tb
    }

    function tb(hh, bh) {
      (0, Rb.g)(Wb, `Shader pack wasm ${hh}, so shader packs can't run: ${bh}`, bh, `shader_pack_${hh}`)
    }
  },
  10892: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/bloxd_wasm_shader_pack_bg.332f561c34898a1efbd5.wasm"
  },
  10888: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Oh
    });
    var xh = Bh(4039);
    const Vh = {
      bloxd_wasm: () => "f3a0cb5b65978d6a5b81c33463cfa84e7848be6337498e9eb1fed6b4906e1cbb",
      bloxd_wasm_client: () => "1ad084aa2782ff2dfc6a27e837e4462ccd3267a2b6ca1c85b94c4744c2bf48c6",
      bloxd_wasm_workers: () => "318fa6f5eef158ef63c9cfa23340fe0e412ef8ea1a144a43e2b99b05a11bcf40",
      bloxd_wasm_models: () => "9936a6f874235bc422b2869b6b50a92eca8b2f498dfe1b6f9900e69d404d9fea",
      bloxd_wasm_webgpu: () => "4e8d2ea538cc18875d6149e1f0e8681f56fe2d2b1c72261698da3c5abbdd903d",
      bloxd_wasm_webgl: () => "b36e61e9c24fb3af4080ab2a146a40643a7c7e87cb3ff1c7391af7b73bad02cd",
      bloxd_wasm_webgl1: () => "8dc1751b8ccfc80e7ba53d3f036e63194ecda975663f9ed6d92798e320fb5d3b",
      bloxd_wasm_replay: () => "854a75fb4c5e84aa1d430cb33a5dc9d113d2fd877107b642b6e80374291cdbfe",
      bloxd_wasm_recorder: () => "f43902b686ce39ea6e9d8037ab2eb7bf24f9d0686bdfd310e51a59413d92cf59",
      bloxd_wasm_anim: () => "8de4fab54e03dcafa49eff076c407aeeaee2017b44bb262085860a7ba3fe70da",
      bloxd_wasm_textures: () => "91fdbcab2f77381a55639cb21824888820bbdba54523b2d4c03fc00edef11900",
      bloxd_wasm_shader_pack: () => "cbdbbe832300b9b2a79f910c7ae033666cfc49e860e9004a177cea17570c1d20"
    };
    var kh = Bh(8124);

    function Oh(hh, bh) {
      const Bh = Object.prototype.hasOwnProperty.call(Vh, hh) ? Vh[hh]() : void 0;
      if (void 0 !== Bh) return {
        sha256: Bh,
        onMismatch: () => {
          (0, kh.j)(hh, bh)
        },
        onReloaded: () => {
          (0, kh.j)(hh, "reload")
        }
      };
      throw new xh.f(`${hh} has no release digest, so this build refuses it`)
    }
  },
  10897: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => dh,
      f: () => Ih,
      h: () => Qh,
      j: () => Yh
    });
    var xh = Bh(6322);
    const Vh = 8,
      kh = 3,
      Oh = 1,
      vh = 2,
      Zh = 4,
      Rh = 8,
      nh = 16,
      oh = 32,
      Wh = 64,
      Th = 128,
      Hh = 256,
      th = 512,
      fh = 1024,
      Xh = 2048,
      Kh = 4096,
      mh = 16384,
      wh = 32768,
      lh = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", xh.k, xh.g];

    function Ch(hh) {
      if (!hh) return 0;
      const bh = lh.indexOf(hh);
      if (bh <= 0) throw new Error(`"${hh}" is not a shader pack hook function`);
      return bh
    }

    function ih(hh) {
      if (0 === hh) return null;
      const bh = lh[hh];
      if (void 0 === bh) throw new Error(`${hh} is not a shader pack hook function id`);
      return bh
    }

    function Yh(hh) {
      const bh = xh.d.length;
      return {
        strict: hh >= bh,
        program: xh.d[hh % bh]
      }
    }

    function Qh(hh) {
      return Number(hh.strict) * xh.d.length + xh.d.indexOf(hh.program)
    }

    function Lh(hh) {
      return "" === hh ? [] : hh.split(" ")
    }

    function ph(hh) {
      if (null === hh) return 0;
      if (hh === xh.k) return Hh;
      if (hh === xh.g) return th;
      throw new Error(`"${hh}" is not what bloxdSky calls`)
    }

    function dh(hh) {
      const bh = {
        variantFlags: new Uint16Array(Vh),
        hooks: new Uint8Array(Vh * kh),
        moduleCodes: Array(Vh).fill(""),
        reads: Array(2 * Vh).fill("")
      };
      for (const Bh of hh) {
        const hh = Qh(Bh.key),
          xh = (hh, bh) => null === Bh.hooks.surface || Bh.reads.fragment.includes(hh) ? 0 : bh;
        bh.variantFlags[hh] = (Bh.sceneDepth ? Oh : 0) | (Bh.movesVertices ? vh : 0) | (Bh.sunShadow ? Zh : 0) | (Bh.airShadow ? Rh : 0) | (Bh.discards ? nh : 0) | xh("localPosition", oh) | xh("enchantSpeed", Wh) | xh("enchantTier", Th) | ph(Bh.sky) | (Bh.noise ? fh : 0) | (Bh.stars ? Xh : 0) | (Bh.fogsLast ? Kh : 0) | (Bh.texel ? mh : 0) | (Bh.skyCells ? wh : 0), bh.hooks[hh * kh] = Ch(Bh.hooks.vertex), bh.hooks[hh * kh + 1] = Ch(Bh.hooks.surface), bh.hooks[hh * kh + 2] = Ch(Bh.hooks.light), bh.moduleCodes[hh] = Bh.moduleCode, bh.reads[2 * hh] = Bh.reads.vertex.join(" "), bh.reads[2 * hh + 1] = Bh.reads.fragment.join(" ")
      }
      if (hh.some((hh => void 0 !== hh.retryModuleCode))) {
        const Bh = Array(Vh).fill("");
        for (const bh of hh) Bh[Qh(bh.key)] = bh.retryModuleCode ?? "";
        bh.moduleCodes.push(...Bh)
      }
      return bh
    }

    function Ih(hh) {
      const {
        hooks: bh,
        moduleCodes: Bh,
        reads: oh
      } = hh;
      return Array.from(hh.variantFlags, ((hh, Wh) => {
        const Th = Wh * kh,
          lh = Bh[Vh + Wh];
        return {
          key: Yh(Wh),
          hooks: {
            vertex: ih(bh[Th]),
            surface: ih(bh[Th + 1]),
            light: ih(bh[Th + 2])
          },
          moduleCode: Bh[Wh],
          sceneDepth: 0 !== (hh & Oh),
          sunShadow: 0 !== (hh & Zh),
          airShadow: 0 !== (hh & Rh),
          movesVertices: 0 !== (hh & vh),
          discards: 0 !== (hh & nh),
          sky: 0 !== (hh & Hh) ? xh.k : 0 !== (hh & th) ? xh.g : null,
          noise: 0 !== (hh & fh),
          stars: 0 !== (hh & Xh),
          fogsLast: 0 !== (hh & Kh),
          texel: 0 !== (hh & mh),
          skyCells: 0 !== (hh & wh),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(Bh[Wh]),
          reads: {
            vertex: Lh(oh[2 * Wh]),
            fragment: Lh(oh[2 * Wh + 1])
          },
          ...lh ? {
            retryModuleCode: lh
          } : {}
        }
      }))
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);