export const id = 4;
export const ids = [4];
export const modules = {
  45758: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/bloxd_wasm_anim_bg.d6661a8baecd4ef9578c.wasm"
  },
  45753: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      BloxdAnimWasmError: () => gh,
      compileAnimationPackInWasm: () => zh
    });
    var xh = {};

    function Vh(hh, bh, Bh, xh, Vh, kh) {
      const Oh = Kh(hh, ph.Iihz),
        vh = dh,
        Zh = Kh(bh, ph.Iihz),
        Rh = dh,
        nh = Kh(Bh, ph.Iihz),
        oh = dh,
        Wh = Kh(xh, ph.Iihz),
        Hh = dh,
        th = Kh(Vh, ph.Iihz),
        fh = dh;
      var mh = Xh(kh) ? 0 : function(hh, bh) {
          const Bh = bh(1 * hh.length, 1) >>> 0;
          return Th().set(hh, Bh / 1), dh = hh.length, Bh
        }(kh, ph.Iihz),
        lh = dh;
      const Ch = ph.BTRS(Oh, vh, Zh, Rh, nh, oh, Wh, Hh, th, fh, mh, lh);
      if (Ch[3]) throw wh(Ch[2]);
      var ih, Yh, Qh = (ih = Ch[0], Yh = Ch[1], ih >>>= 0, Th().subarray(ih / 1, ih / 1 + Yh)).slice();
      return ph.N1b6(Ch[0], 1 * Ch[1], 1), Qh
    }

    function kh(hh, bh) {
      const Bh = mh(hh, ph.Iihz, ph.T24K),
        xh = dh,
        Vh = ph.ncyU(Bh, xh, bh);
      if (Vh[1]) throw wh(Vh[0])
    }

    function Oh() {
      ph.FrRu()
    }

    function vh() {
      return {
        __proto__: null,
        b5gr: {
          __proto__: null,
          UYjs: function(hh, bh) {
            return Zh(Error(oh(hh, bh)))
          },
          HJbr: function(hh, bh) {
            const Bh = Hh(bh),
              xh = "string" === typeof Bh ? Bh : void 0;
            var Vh = Xh(xh) ? 0 : mh(xh, ph.Iihz, ph.T24K),
              kh = dh;
            nh().setInt32(hh + 4, kh, !0), nh().setInt32(hh + 0, Vh, !0)
          },
          fe3c: function(hh, bh) {
            throw new Error(oh(hh, bh))
          },
          QFbn: function(hh, bh) {
            console.error(oh(hh, bh))
          },
          CWkU: function(hh) {
            wh(hh)
          }
        }
      }
    }

    function Zh(hh) {
      fh === th.length && th.push(th.length + 1);
      const bh = fh;
      return fh = th[bh], th[bh] = hh, bh
    }
    Bh.r(xh), Bh.d(xh, {
      lbh: () => Vh,
      th: () => kh,
      default: () => Sh,
      initSync: () => Jh,
      MB: () => Oh
    });
    let Rh = null;

    function nh() {
      return null !== Rh && Rh.buffer === ph.memory.buffer || (Rh = new DataView(ph.memory.buffer)), Rh
    }

    function oh(hh, bh) {
      return function(hh, bh) {
        ih += bh, ih >= Ch && (lh = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), lh.decode(), ih = bh);
        return lh.decode(Th().subarray(hh, hh + bh))
      }(hh >>> 0, bh)
    }
    let Wh = null;

    function Th() {
      return null !== Wh && 0 !== Wh.byteLength || (Wh = new Uint8Array(ph.memory.buffer)), Wh
    }

    function Hh(hh) {
      return th[hh]
    }
    let th = new Array(1024).fill(void 0);
    th.push(void 0, null, !0, !1);
    let fh = th.length;

    function Xh(hh) {
      return void 0 === hh || null === hh
    }

    function Kh(hh, bh) {
      const Bh = bh(4 * hh.length, 4) >>> 0,
        xh = nh();
      for (let Vh = 0; Vh < hh.length; Vh++) xh.setUint32(Bh + 4 * Vh, Zh(hh[Vh]), !0);
      return dh = hh.length, Bh
    }

    function mh(hh, bh, Bh) {
      if (void 0 === Bh) {
        const Bh = Yh.encode(hh),
          xh = bh(Bh.length, 1) >>> 0;
        return Th().subarray(xh, xh + Bh.length).set(Bh), dh = Bh.length, xh
      }
      let xh = hh.length,
        Vh = bh(xh, 1) >>> 0;
      const kh = Th();
      let Oh = 0;
      for (; Oh < xh; Oh++) {
        const bh = hh.charCodeAt(Oh);
        if (bh > 127) break;
        kh[Vh + Oh] = bh
      }
      if (Oh !== xh) {
        0 !== Oh && (hh = hh.slice(Oh)), Vh = Bh(Vh, xh, xh = Oh + 3 * hh.length, 1) >>> 0;
        const bh = Th().subarray(Vh + Oh, Vh + xh);
        Oh += Yh.encodeInto(hh, bh).written, Vh = Bh(Vh, xh, Oh, 1) >>> 0
      }
      return dh = Oh, Vh
    }

    function wh(hh) {
      const bh = Hh(hh);
      return function(hh) {
        hh < 1028 || (th[hh] = fh, fh = hh)
      }(hh), bh
    }
    let lh = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    lh.decode();
    const Ch = 2146435072;
    let ih = 0;
    const Yh = new TextEncoder;
    "encodeInto" in Yh || (Yh.encodeInto = function(hh, bh) {
      const Bh = Yh.encode(hh);
      return bh.set(Bh), {
        read: hh.length,
        written: Bh.length
      }
    });
    let Qh, Lh, ph, dh = 0;

    function Ih(hh, bh) {
      return Lh = hh, ph = hh.exports, Qh = bh, Rh = null, Wh = null, ph.X8yh(), ph
    }

    function Jh(hh) {
      if (void 0 !== ph) return ph;
      void 0 !== hh && (Object.getPrototypeOf(hh) === Object.prototype ? ({
        module: hh
      } = hh) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const bh = vh();
      hh instanceof WebAssembly.Module || (hh = new WebAssembly.Module(hh));
      return Ih(new WebAssembly.Instance(hh, bh), hh)
    }
    async function Sh(hh) {
      if (void 0 !== ph) return ph;
      void 0 !== hh && (Object.getPrototypeOf(hh) === Object.prototype ? ({
        module_or_path: hh
      } = hh) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const bh = vh();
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
      return Ih(Bh, xh)
    }
    var ah = Bh(4039),
      Nh = Bh(10888);
    class gh extends Error {
      stage;
      constructor(hh, bh) {
        super((0, ah.B)(hh, bh), {
          cause: bh
        }), this.name = "BloxdAnimWasmError", this.stage = hh
      }
    }
    let Fh = null,
      sh = null;

    function qh() {
      if (sh) throw sh
    }
    async function zh(hh, bh, Vh) {
      qh();
      const kh = await (Fh ??= (async () => {
        let hh;
        try {
          hh = await (0, ah.F)(new Bh.U(Bh(45758)), (0, Nh.c)("bloxd_wasm_anim", "optional"))
        } catch (bh) {
          throw new gh((0, ah.L)(bh), bh)
        }
        try {
          await Sh({
            module_or_path: hh
          })
        } catch (bh) {
          throw new gh("instantiate", bh)
        }
        return xh
      })(), Fh.catch((() => {
        Fh = null
      })), Fh);
      qh();
      try {
        return kh.lbh(Object.entries(hh).flat(), [...bh.mobTypes], [...bh.vehicleTypes], [...bh.mobAiStates], [...bh.playerPoses], "builtIns" in Vh ? Vh.builtIns : void 0)
      } catch (Oh) {
        const hh = new gh("call", Oh);
        throw Oh instanceof WebAssembly.RuntimeError && (sh = hh), hh
      }
    }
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
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);