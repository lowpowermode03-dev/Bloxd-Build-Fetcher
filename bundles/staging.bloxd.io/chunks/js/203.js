export const id = 203;
export const ids = [203];
export const modules = {
  10986: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      loadPageShaderPackCompiler: () => Yd
    });
    var sw = {};
    xw.r(sw), xw.d(sw, {
      Nww: () => Kw,
      mG: () => ow,
      default: () => Gw,
      gdw: () => vw,
      wxw: () => Ow,
      initSync: () => ew,
      td: () => Ww,
      YG: () => Sw,
      dxw: () => Cw,
      xxw: () => Hw,
      aU: () => bw,
      sxw: () => mw,
      Mq: () => Dw,
      Kxw: () => Yw
    });
    class Kw {
      static __wrap(ww) {
        const dw = Object.create(Kw.prototype);
        return dw.__wbg_ptr = ww, Mw.register(dw, dw.__wbg_ptr, dw), dw
      }
      __destroy_into_raw() {
        const ww = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Mw.unregister(this), ww
      }
      free() {
        const ww = this.__destroy_into_raw();
        Qw.OB6M(ww, 0)
      }
      get oxw() {
        let ww, dw;
        try {
          const xw = Qw.nHOA(this.__wbg_ptr);
          return ww = xw[0], dw = xw[1], yw(xw[0], xw[1])
        } finally {
          Qw.g7mi(ww, dw, 1)
        }
      }
      get features() {
        const ww = Qw.Cy1p(this.__wbg_ptr);
        var dw = Vw(ww[0], ww[1]);
        return Qw.g7mi(ww[0], 4 * ww[1], 4), dw
      }
      get hooks() {
        const ww = Qw.gZM9(this.__wbg_ptr);
        var dw = Iw(ww[0], ww[1]).slice();
        return Qw.g7mi(ww[0], 1 * ww[1], 1), dw
      }
      mapValidationMessage(ww, dw, xw, sw, Kw) {
        let ow, vw;
        try {
          const Sw = Qw.hun7(this.__wbg_ptr, ww, dw, xw, nw(sw), nw(Kw));
          var Ow = Sw[0],
            Ww = Sw[1];
          if (Sw[3]) throw Ow = 0, Ww = 0, jw(Sw[2]);
          return ow = Ow, vw = Ww, yw(Ow, Ww)
        } finally {
          Qw.g7mi(ow, vw, 1)
        }
      }
      get moduleCodes() {
        const ww = Qw.r0HQ(this.__wbg_ptr);
        var dw = Vw(ww[0], ww[1]);
        return Qw.g7mi(ww[0], 4 * ww[1], 4), dw
      }
      get Oxw() {
        let ww, dw;
        try {
          const xw = Qw.I6x8(this.__wbg_ptr);
          return ww = xw[0], dw = xw[1], yw(xw[0], xw[1])
        } finally {
          Qw.g7mi(ww, dw, 1)
        }
      }
      get reads() {
        const ww = Qw.UkVj(this.__wbg_ptr);
        var dw = Vw(ww[0], ww[1]);
        return Qw.g7mi(ww[0], 4 * ww[1], 4), dw
      }
      get validationModuleCodes() {
        const ww = Qw.TC9d(this.__wbg_ptr);
        var dw = Vw(ww[0], ww[1]);
        return Qw.g7mi(ww[0], 4 * ww[1], 4), dw
      }
      get validationModuleKeys() {
        const ww = Qw.fdjl(this.__wbg_ptr);
        var dw = Iw(ww[0], ww[1]).slice();
        return Qw.g7mi(ww[0], 1 * ww[1], 1), dw
      }
      get variantFlags() {
        const ww = Qw.HBN5(this.__wbg_ptr);
        var dw, xw, sw = (dw = ww[0], xw = ww[1], dw >>>= 0, (null !== Ew && 0 !== Ew.byteLength || (Ew = new Uint16Array(Qw.memory.buffer)), Ew).subarray(dw / 2, dw / 2 + xw)).slice();
        return Qw.g7mi(ww[0], 2 * ww[1], 2), sw
      }
      get Wxw() {
        let ww, dw;
        try {
          const xw = Qw.gnG8(this.__wbg_ptr);
          return ww = xw[0], dw = xw[1], yw(xw[0], xw[1])
        } finally {
          Qw.g7mi(ww, dw, 1)
        }
      }
    }

    function ow(ww, dw, xw, sw, ow, vw, Ow) {
      const Ww = Aw(ww, Qw.bzfe),
        Sw = Rw,
        Cw = Aw(dw, Qw.bzfe),
        Hw = Rw,
        bw = Aw(xw, Qw.bzfe),
        mw = Rw,
        Dw = aw(sw, Qw.bzfe),
        Yw = Rw,
        tw = Aw(ow, Qw.bzfe),
        Mw = Rw,
        nw = Aw(vw, Qw.bzfe),
        Vw = Rw,
        Iw = Aw(Ow, Qw.bzfe),
        Nw = Rw,
        Pw = Qw.MZO0(Ww, Sw, Cw, Hw, bw, mw, Dw, Yw, tw, Mw, nw, Vw, Iw, Nw);
      if (Pw[2]) throw jw(Pw[1]);
      return Kw.__wrap(Pw[0])
    }

    function vw() {
      const ww = Qw.zQFz();
      var dw = Vw(ww[0], ww[1]);
      return Qw.g7mi(ww[0], 4 * ww[1], 4), dw
    }

    function Ow() {
      const ww = Qw.WlyQ();
      var dw = Vw(ww[0], ww[1]);
      return Qw.g7mi(ww[0], 4 * ww[1], 4), dw
    }

    function Ww() {
      Qw.xHnL()
    }

    function Sw(ww, dw, xw, sw, Kw) {
      let ow, vw;
      try {
        const Sw = Aw(ww, Qw.bzfe),
          Cw = Rw,
          Hw = aw(dw, Qw.bzfe),
          bw = Rw,
          mw = Aw(xw, Qw.bzfe),
          Dw = Rw,
          Yw = aw(sw, Qw.bzfe),
          tw = Rw,
          Mw = function(ww, dw) {
            const xw = dw(1 * ww.length, 1) >>> 0;
            return pw().set(ww, xw / 1), Rw = ww.length, xw
          }(Kw, Qw.bzfe),
          nw = Rw,
          Vw = Qw.pGfp(Sw, Cw, Hw, bw, mw, Dw, Yw, tw, Mw, nw);
        var Ow = Vw[0],
          Ww = Vw[1];
        if (Vw[3]) throw Ow = 0, Ww = 0, jw(Vw[2]);
        return ow = Ow, vw = Ww, yw(Ow, Ww)
      } finally {
        Qw.g7mi(ow, vw, 1)
      }
    }

    function Cw() {
      let ww, dw;
      try {
        const xw = Qw.BzTz();
        return ww = xw[0], dw = xw[1], yw(xw[0], xw[1])
      } finally {
        Qw.g7mi(ww, dw, 1)
      }
    }

    function Hw(ww) {
      let dw, xw;
      try {
        const ow = Qw.avbl(ww);
        var sw = ow[0],
          Kw = ow[1];
        if (ow[3]) throw sw = 0, Kw = 0, jw(ow[2]);
        return dw = sw, xw = Kw, yw(sw, Kw)
      } finally {
        Qw.g7mi(dw, xw, 1)
      }
    }

    function bw() {
      return Qw.eYDy() >>> 0
    }

    function mw() {
      let ww, dw;
      try {
        const xw = Qw.mecP();
        return ww = xw[0], dw = xw[1], yw(xw[0], xw[1])
      } finally {
        Qw.g7mi(ww, dw, 1)
      }
    }

    function Dw(ww, dw) {
      let xw, sw;
      try {
        const vw = Aw(ww, Qw.bzfe),
          Ow = Rw,
          Ww = aw(dw, Qw.bzfe),
          Sw = Rw,
          Cw = Qw.i8T7(vw, Ow, Ww, Sw);
        var Kw = Cw[0],
          ow = Cw[1];
        if (Cw[3]) throw Kw = 0, ow = 0, jw(Cw[2]);
        return xw = Kw, sw = ow, yw(Kw, ow)
      } finally {
        Qw.g7mi(xw, sw, 1)
      }
    }

    function Yw(ww) {
      let dw, xw;
      try {
        const ow = Qw.Faxx(nw(ww));
        var sw = ow[0],
          Kw = ow[1];
        if (ow[3]) throw sw = 0, Kw = 0, jw(ow[2]);
        return dw = sw, xw = Kw, yw(sw, Kw)
      } finally {
        Qw.g7mi(dw, xw, 1)
      }
    }

    function tw() {
      return {
        __proto__: null,
        eq6Q: {
          __proto__: null,
          WsoR: function(ww, dw) {
            return nw(Error(yw(ww, dw)))
          },
          laqL: function(ww) {
            return null === Tw(ww)
          },
          UHwK: function(ww) {
            return "string" === typeof Tw(ww)
          },
          irVA: function(ww, dw) {
            const xw = Tw(dw),
              sw = "string" === typeof xw ? xw : void 0;
            var Kw, ow = void 0 === (Kw = sw) || null === Kw ? 0 : function(ww, dw, xw) {
                if (void 0 === xw) {
                  const xw = rw.encode(ww),
                    sw = dw(xw.length, 1) >>> 0;
                  return pw().subarray(sw, sw + xw.length).set(xw), Rw = xw.length, sw
                }
                let sw = ww.length,
                  Kw = dw(sw, 1) >>> 0;
                const ow = pw();
                let vw = 0;
                for (; vw < sw; vw++) {
                  const dw = ww.charCodeAt(vw);
                  if (dw > 127) break;
                  ow[Kw + vw] = dw
                }
                if (vw !== sw) {
                  0 !== vw && (ww = ww.slice(vw)), Kw = xw(Kw, sw, sw = vw + 3 * ww.length, 1) >>> 0;
                  const dw = pw().subarray(Kw + vw, Kw + sw);
                  vw += rw.encodeInto(ww, dw).written, Kw = xw(Kw, sw, vw, 1) >>> 0
                }
                return Rw = vw, Kw
              }(sw, Qw.bzfe, Qw.fLAD),
              vw = Rw;
            Pw().setInt32(ww + 4, vw, !0), Pw().setInt32(ww + 0, ow, !0)
          },
          Sip8: function(ww, dw) {
            throw new Error(yw(ww, dw))
          },
          f47d: function(ww, dw) {
            return Tw(ww).charCodeAt(dw >>> 0)
          },
          b7fS: function(ww, dw) {
            console.error(yw(ww, dw))
          },
          SUg7: function(ww) {
            return Tw(ww).length
          },
          hnuM: function(ww, dw) {
            return nw(yw(ww, dw))
          },
          vI0h: function(ww) {
            jw(ww)
          }
        }
      }
    }
    Symbol.dispose && (Kw.prototype[Symbol.dispose] = Kw.prototype.free);
    const Mw = "undefined" === typeof FinalizationRegistry ? {
      register: () => {},
      unregister: () => {}
    } : new FinalizationRegistry((ww => Qw.OB6M(ww, 1)));

    function nw(ww) {
      iw === Uw.length && Uw.push(Uw.length + 1);
      const dw = iw;
      return iw = Uw[dw], Uw[dw] = ww, dw
    }

    function Vw(ww, dw) {
      ww >>>= 0;
      const xw = Pw(),
        sw = [];
      for (let Kw = ww; Kw < ww + 4 * dw; Kw += 4) sw.push(jw(xw.getUint32(Kw, !0)));
      return sw
    }

    function Iw(ww, dw) {
      return ww >>>= 0, pw().subarray(ww / 1, ww / 1 + dw)
    }
    let Nw = null;

    function Pw() {
      return null !== Nw && Nw.buffer === Qw.memory.buffer || (Nw = new DataView(Qw.memory.buffer)), Nw
    }

    function yw(ww, dw) {
      return function(ww, dw) {
        uw += dw, uw >= qw && (hw = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), hw.decode(), uw = dw);
        return hw.decode(pw().subarray(ww, ww + dw))
      }(ww >>> 0, dw)
    }
    let Ew = null;
    let fw = null;
    let Jw = null;

    function pw() {
      return null !== Jw && 0 !== Jw.byteLength || (Jw = new Uint8Array(Qw.memory.buffer)), Jw
    }

    function Tw(ww) {
      return Uw[ww]
    }
    let Uw = new Array(1024).fill(void 0);
    Uw.push(void 0, null, !0, !1);
    let iw = Uw.length;

    function aw(ww, dw) {
      const xw = dw(4 * ww.length, 4) >>> 0;
      return (null !== fw && 0 !== fw.byteLength || (fw = new Uint32Array(Qw.memory.buffer)), fw).set(ww, xw / 4), Rw = ww.length, xw
    }

    function Aw(ww, dw) {
      const xw = dw(4 * ww.length, 4) >>> 0,
        sw = Pw();
      for (let Kw = 0; Kw < ww.length; Kw++) sw.setUint32(xw + 4 * Kw, nw(ww[Kw]), !0);
      return Rw = ww.length, xw
    }

    function jw(ww) {
      const dw = Tw(ww);
      return function(ww) {
        ww < 1028 || (Uw[ww] = iw, iw = ww)
      }(ww), dw
    }
    let hw = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    hw.decode();
    const qw = 2146435072;
    let uw = 0;
    const rw = new TextEncoder;
    "encodeInto" in rw || (rw.encodeInto = function(ww, dw) {
      const xw = rw.encode(ww);
      return dw.set(xw), {
        read: ww.length,
        written: xw.length
      }
    });
    let lw, kw, Qw, Rw = 0;

    function zw(ww, dw) {
      return kw = ww, Qw = ww.exports, lw = dw, Nw = null, Ew = null, fw = null, Jw = null, Qw.OPBl(), Qw
    }

    function ew(ww) {
      if (void 0 !== Qw) return Qw;
      void 0 !== ww && (Object.getPrototypeOf(ww) === Object.prototype ? ({
        module: ww
      } = ww) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const dw = tw();
      ww instanceof WebAssembly.Module || (ww = new WebAssembly.Module(ww));
      return zw(new WebAssembly.Instance(ww, dw), ww)
    }
    async function Gw(ww) {
      if (void 0 !== Qw) return Qw;
      void 0 !== ww && (Object.getPrototypeOf(ww) === Object.prototype ? ({
        module_or_path: ww
      } = ww) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const dw = tw();
      ("string" === typeof ww || "function" === typeof Request && ww instanceof Request || "function" === typeof URL && ww instanceof URL) && (ww = fetch(ww));
      const {
        instance: xw,
        module: sw
      } = await async function(ww, dw) {
        if ("function" === typeof Response && ww instanceof Response) {
          if (!ww.ok) throw new Error(`failed to fetch Wasm: ${ww.status} ${ww.statusText} fetching '${ww.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(ww, dw)
          } catch (xw) {
            if (! function(ww) {
                switch (ww) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(ww.type) || "application/wasm" === ww.headers.get("Content-Type")) throw xw;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", xw)
          }
          const sw = await ww.arrayBuffer();
          return await WebAssembly.instantiate(sw, dw)
        } {
          const xw = await WebAssembly.instantiate(ww, dw);
          return xw instanceof WebAssembly.Instance ? {
            instance: xw,
            module: ww
          } : xw
        }
      }(await ww, dw);
      return zw(xw, sw)
    }
    var Fw = xw(4181),
      Zw = xw(10990);
    class Xw extends Error {
      stage;
      constructor(ww, dw) {
        super((0, Fw.x)(ww, dw), {
          cause: dw
        }), this.name = "BloxdShaderPackWasmLoadError", this.stage = ww
      }
    }
    let Bw = null,
      Lw = null;

    function gw() {
      return Bw ? Promise.resolve(Bw) : (Lw || (Lw = async function() {
        let ww;
        try {
          ww = await (0, Fw.B)(new xw.U(xw(10995)), (0, Zw.b)("bloxd_wasm_shader_pack", "optional"))
        } catch (dw) {
          throw new Xw((0, Fw.F)(dw), dw)
        }
        try {
          await Gw({
            module_or_path: ww
          })
        } catch (dw) {
          throw new Xw("instantiate", dw)
        }
        return Bw = sw, Bw
      }(), Lw.then(void 0, (() => {
        Lw = null
      }))), Lw)
    }
    var wd = xw(11002);

    function dd(ww) {
      let [dw, xw, sw, Kw] = ww;
      const ow = {
        file: dw,
        line: xw,
        message: sw
      };
      return Kw && (ow.variants = Kw.map(wd.l)), ow
    }

    function xd(ww) {
      return JSON.parse(ww).map(dd)
    }

    function sd(ww, dw) {
      if (!Number.isInteger(ww) || ww < 0 || ww > 4294967295) throw new Error(`${dw} ${ww} is not a whole number from 0 to 4294967295`);
      return ww
    }

    function Kd(ww) {
      return [ww.named.map((ww => ww.name)), Uint32Array.from(ww.named, (ww => sd(ww.id, "Texture ID")))]
    }
    const od = new WeakMap;
    const vd = new WeakMap,
      Od = new WeakSet;

    function Wd(ww, dw) {
      if (Od.has(ww)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
      try {
        return dw()
      } catch (xw) {
        throw xw instanceof WebAssembly.RuntimeError && Od.add(ww), xw
      }
    }

    function Sd(ww) {
      let dw = vd.get(ww);
      if (!dw) {
        let xw, sw;
        dw = {
          mG: (dw, xw) => Wd(ww, (() => function(ww, dw, xw) {
            const sw = ww.mG(dw.map((ww => ww.path)), dw.map((ww => ww.source)), ...Kd(xw), xw.aliases.map((ww => ww.name)), xw.aliases.map((ww => ww.texture)), xw.aliases.map((ww => ww.kind)));
            let Kw = !1;
            try {
              const ww = sw.validationModuleCodes,
                dw = Array.from(sw.validationModuleKeys, ((dw, xw) => ({
                  key: (0, wd.l)(dw),
                  code: ww[xw]
                }))),
                xw = {
                  errors: xd(sw.oxw),
                  offInStrict: xd(sw.Oxw),
                  warnings: xd(sw.Wxw),
                  variants: (0, wd.f)(sw),
                  validationModules: dw,
                  features: sw.features
                };
              return dw.forEach(((ww, dw) => {
                od.set(ww, {
                  pack: sw,
                  index: dw
                })
              })), Kw = dw.length > 0, xw
            } finally {
              Kw || sw.free()
            }
          }(ww, dw, xw))),
          mapValidationMessage: (dw, xw) => {
            const sw = od.get(dw);
            if (!sw) throw new Error("mapValidationMessage takes a validation module this compiler made");
            return dd(JSON.parse(Wd(ww, (() => sw.pack.mapValidationMessage(sw.index, xw.lineNum, xw.linePos, xw.message, xw.type)))))
          },
          YG: dw => Wd(ww, (() => function(ww, dw) {
            const xw = new Int32Array(dw.length),
              sw = [];
            return dw.forEach(((ww, dw) => {
              xw[dw] = ww.variants ? ww.variants.length : -1;
              for (const xw of ww.variants ?? []) sw.push((0, wd.j)(xw))
            })), xd(ww.YG(dw.map((ww => ww.file)), Uint32Array.from(dw, (ww => sd(ww.line, "Diagnostic line"))), dw.map((ww => ww.message)), xw, Uint8Array.from(sw)))
          }(ww, dw))),
          Mq: dw => Wd(ww, (() => ww.Mq(...Kd(dw)))),
          get SHADER_PACK_HEADER_VERSION() {
            return xw ??= Wd(ww, (() => ww.sxw())), xw
          },
          get DEFAULT_SHADER_PACK_FILES() {
            return sw ??= Wd(ww, (() => {
              const dw = ww.wxw();
              return ww.gdw().map(((ww, xw) => ({
                path: ww,
                source: dw[xw]
              })))
            })), sw
          },
          Kxw: dw => Wd(ww, (() => ww.Kxw(dw))),
          resolveHeader: dw => Wd(ww, (() => ww.xxw((0, wd.j)(dw)))),
          dxw: () => Wd(ww, (() => ww.dxw()))
        }, vd.set(ww, dw)
      }
      return dw
    }
    var Cd = xw(6805),
      Hd = xw(1049),
      bd = xw(11e3);
    const md = "bloxdShaderPackWasmFailureReported";
    let Dd = null;

    function Yd() {
      return Dd ??= async function() {
        if ("undefined" === typeof WebAssembly) return td("unsupported", "This browser has no WebAssembly"), null;
        const ww = (0, bd.d)().then((() => !0), (ww => (console.error("Could not load the shader pack textures, so shader packs can't run", ww), !1)));
        try {
          await (0, Hd.j)();
          const dw = await async function() {
            let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gw;
            return Sd(await ww())
          }();
          return await ww ? dw : null
        } catch (dw) {
          const ww = dw instanceof Error ? dw.message : String(dw);
          return td(Cd.c[dw instanceof Xw ? dw.stage : "instantiate"], ww), null
        }
      }(), Dd
    }

    function td(ww, dw) {
      (0, Cd.i)(md, `Shader pack wasm ${ww}, so shader packs can't run: ${dw}`, dw, `shader_pack_${ww}`)
    }
  },
  10995: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/bloxd_wasm_shader_pack_bg.5c376d341dd7db9ee37a.wasm"
  },
  10990: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => vw
    });
    var sw = xw(4181);
    const Kw = {
      bloxd_wasm: () => "e3a89bc6e16df388499889a90069dc484d1c28722ef4f50e5654496322ecb535",
      bloxd_wasm_client: () => "ef91c4d3fbc573ef43a286a1653f6f6788250e2cc87dc24b9c42eefa91cad880",
      bloxd_wasm_workers: () => "0eddc6b1b4bcded0372b5756a5e704d5c22ed322e121ae7a9b1fab2536d8cfaf",
      bloxd_wasm_models: () => "429855f630664589f47966d19bef63f9a3bae0c50d22494cc50a270a3e5074d1",
      bloxd_wasm_webgpu: () => "e8bb6a8efe7a4a5a6d15f73e4012fe2d2965c3956440a18c6cc4bfced0303a9d",
      bloxd_wasm_webgl: () => "fc9d8b4c39337b6f3d66fa7cdab40e1362bfb48fbcd9d6ca6486d25f6a475f6a",
      bloxd_wasm_webgl1: () => "c9f418f4a2a04ea1109140dc389120d812144bcb3d757065c978d4a28006bedf",
      bloxd_wasm_replay: () => "153c6f3bb0455507701dab703abdc57d2b6f319fc0b5d19aa6c142c424fc2a90",
      bloxd_wasm_recorder: () => "c598d255aae0e6a438d3017ef7dab0ea25340249628c24d4cfd53096af4eacf3",
      bloxd_wasm_anim: () => "cc2e1832287c3b7256daf03442f99a8c73d5006ccd7f12449240474047b1b178",
      bloxd_wasm_textures: () => "424a8dce4eea5c72ce561490df585d0f094eb45a8011d18d3519586a3e05fe9e",
      bloxd_wasm_shader_pack: () => "2f976eae6b7185ecd186b7c3ad9cf8072a1a39c97cdab625007a2cbb29282d4f"
    };
    var ow = xw(8244);

    function vw(ww, dw) {
      const xw = Object.prototype.hasOwnProperty.call(Kw, ww) ? Kw[ww]() : void 0;
      if (void 0 !== xw) return {
        sha256: xw,
        onMismatch: () => {
          (0, ow.g)(ww, dw)
        },
        onReloaded: () => {
          (0, ow.g)(ww, "reload")
        }
      };
      throw new sw.j(`${ww} has no release digest, so this build refuses it`)
    }
  },
  11002: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Tw,
      f: () => Uw,
      j: () => fw,
      l: () => Ew
    });
    var sw = xw(6436);
    const Kw = 8,
      ow = 3,
      vw = 1,
      Ow = 2,
      Ww = 4,
      Sw = 8,
      Cw = 16,
      Hw = 32,
      bw = 64,
      mw = 128,
      Dw = 256,
      Yw = 512,
      tw = 1024,
      Mw = 2048,
      nw = 4096,
      Vw = 16384,
      Iw = 32768,
      Nw = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", sw.k, sw.i];

    function Pw(ww) {
      if (!ww) return 0;
      const dw = Nw.indexOf(ww);
      if (dw <= 0) throw new Error(`"${ww}" is not a shader pack hook function`);
      return dw
    }

    function yw(ww) {
      if (0 === ww) return null;
      const dw = Nw[ww];
      if (void 0 === dw) throw new Error(`${ww} is not a shader pack hook function id`);
      return dw
    }

    function Ew(ww) {
      const dw = sw.d.length;
      return {
        strict: ww >= dw,
        program: sw.d[ww % dw]
      }
    }

    function fw(ww) {
      return Number(ww.strict) * sw.d.length + sw.d.indexOf(ww.program)
    }

    function Jw(ww) {
      return "" === ww ? [] : ww.split(" ")
    }

    function pw(ww) {
      if (null === ww) return 0;
      if (ww === sw.k) return Dw;
      if (ww === sw.i) return Yw;
      throw new Error(`"${ww}" is not what bloxdSky calls`)
    }

    function Tw(ww) {
      const dw = {
        variantFlags: new Uint16Array(Kw),
        hooks: new Uint8Array(Kw * ow),
        moduleCodes: Array(Kw).fill(""),
        reads: Array(2 * Kw).fill("")
      };
      for (const xw of ww) {
        const ww = fw(xw.key),
          sw = (ww, dw) => null === xw.hooks.surface || xw.reads.fragment.includes(ww) ? 0 : dw;
        dw.variantFlags[ww] = (xw.sceneDepth ? vw : 0) | (xw.movesVertices ? Ow : 0) | (xw.sunShadow ? Ww : 0) | (xw.airShadow ? Sw : 0) | (xw.discards ? Cw : 0) | sw("localPosition", Hw) | sw("enchantSpeed", bw) | sw("enchantTier", mw) | pw(xw.sky) | (xw.noise ? tw : 0) | (xw.stars ? Mw : 0) | (xw.fogsLast ? nw : 0) | (xw.texel ? Vw : 0) | (xw.skyCells ? Iw : 0), dw.hooks[ww * ow] = Pw(xw.hooks.vertex), dw.hooks[ww * ow + 1] = Pw(xw.hooks.surface), dw.hooks[ww * ow + 2] = Pw(xw.hooks.light), dw.moduleCodes[ww] = xw.moduleCode, dw.reads[2 * ww] = xw.reads.vertex.join(" "), dw.reads[2 * ww + 1] = xw.reads.fragment.join(" ")
      }
      if (ww.some((ww => void 0 !== ww.retryModuleCode))) {
        const xw = Array(Kw).fill("");
        for (const dw of ww) xw[fw(dw.key)] = dw.retryModuleCode ?? "";
        dw.moduleCodes.push(...xw)
      }
      return dw
    }

    function Uw(ww) {
      const {
        hooks: dw,
        moduleCodes: xw,
        reads: Hw
      } = ww;
      return Array.from(ww.variantFlags, ((ww, bw) => {
        const mw = bw * ow,
          Nw = xw[Kw + bw];
        return {
          key: Ew(bw),
          hooks: {
            vertex: yw(dw[mw]),
            surface: yw(dw[mw + 1]),
            light: yw(dw[mw + 2])
          },
          moduleCode: xw[bw],
          sceneDepth: 0 !== (ww & vw),
          sunShadow: 0 !== (ww & Ww),
          airShadow: 0 !== (ww & Sw),
          movesVertices: 0 !== (ww & Ow),
          discards: 0 !== (ww & Cw),
          sky: 0 !== (ww & Dw) ? sw.k : 0 !== (ww & Yw) ? sw.i : null,
          noise: 0 !== (ww & tw),
          stars: 0 !== (ww & Mw),
          fogsLast: 0 !== (ww & nw),
          texel: 0 !== (ww & Vw),
          skyCells: 0 !== (ww & Iw),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(xw[bw]),
          reads: {
            vertex: Jw(Hw[2 * bw]),
            fragment: Jw(Hw[2 * bw + 1])
          },
          ...Nw ? {
            retryModuleCode: Nw
          } : {}
        }
      }))
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);