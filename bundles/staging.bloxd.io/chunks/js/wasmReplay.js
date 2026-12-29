export const id = 93;
export const ids = [93];
export const modules = {
  66036: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/bloxd_wasm_replay_bg.3affe2c832260c464009.wasm"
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
  66033: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      BloxdReplayWasmError: () => qh,
      loadReplayModule: () => yh,
      markReplayTrapped: () => Uh,
      replayMemoryBytes: () => rh,
      unloadReplayModule: () => Ph
    });
    var xh = {};
    Bh.r(xh), Bh.d(xh, {
      jbh: () => Vh,
      hT: () => gh,
      th: () => kh,
      default: () => Nh,
      initSync: () => ah,
      MB: () => Oh,
      Whh: () => vh,
      ebh: () => Zh
    });
    class Vh {
      __destroy_into_raw() {
        this.__wbg_generation !== nh && Wh("jbh");
        const hh = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Th.unregister(this), hh
      }
      free() {
        if (this.__wbg_generation !== nh) return void(this.__wbg_ptr = 0);
        const hh = this.__destroy_into_raw();
        Ih.tYWI(hh, 0)
      }
      rbh(hh, bh, Bh, xh, Vh, kh) {
        this.__wbg_generation !== nh && Wh("jbh"), Ih.TYpD(this.__wbg_ptr, hh, bh, Bh, xh, Vh, kh)
      }
      close() {
        this.__wbg_generation !== nh && Wh("jbh"), Ih.JYQb(this.__wbg_ptr)
      }
      crop(hh, bh) {
        this.__wbg_generation !== nh && Wh("jbh"), Ih.A5Se(this.__wbg_ptr, hh, bh)
      }
      Mbh(hh, bh) {
        this.__wbg_generation !== nh && Wh("jbh"), Ih.lKX3(this.__wbg_ptr, hh, bh)
      }
      ubh() {
        this.__wbg_generation !== nh && Wh("jbh");
        return Ih.O35c(this.__wbg_ptr) >>> 0
      }
      Ebh() {
        this.__wbg_generation !== nh && Wh("jbh");
        return Ih.eoQ8(this.__wbg_ptr) >>> 0
      }
      hBh() {
        this.__wbg_generation !== nh && Wh("jbh");
        return Ih.kfXe(this.__wbg_ptr) >>> 0
      }
      bBh() {
        this.__wbg_generation !== nh && Wh("jbh");
        return Ih.rcRY(this.__wbg_ptr) >>> 0
      }
      Abh(hh, bh) {
        this.__wbg_generation !== nh && Wh("jbh"), Ih.Wn7u(this.__wbg_ptr, hh, bh)
      }
      constructor() {
        const hh = Ih.rd9d();
        return this.__wbg_ptr = hh, this.__wbg_generation = nh, Th.register(this, this.__wbg_ptr, this), this
      }
      open() {
        this.__wbg_generation !== nh && Wh("jbh"), Ih.O30n(this.__wbg_ptr)
      }
      zbh() {
        this.__wbg_generation !== nh && Wh("jbh");
        return Ih.mpez(this.__wbg_ptr) >>> 0
      }
      pause() {
        this.__wbg_generation !== nh && Wh("jbh"), Ih.heXK(this.__wbg_ptr)
      }
      play() {
        this.__wbg_generation !== nh && Wh("jbh"), Ih.haar(this.__wbg_ptr)
      }
      save() {
        this.__wbg_generation !== nh && Wh("jbh");
        return Ih.uK65(this.__wbg_ptr) >>> 0
      }
      BBh() {
        this.__wbg_generation !== nh && Wh("jbh"), Ih.pqRf(this.__wbg_ptr)
      }
      seek(hh, bh) {
        this.__wbg_generation !== nh && Wh("jbh"), Ih.pgMS(this.__wbg_ptr, hh, bh)
      }
      VBh(hh) {
        this.__wbg_generation !== nh && Wh("jbh"), Ih.dTHD(this.__wbg_ptr, hh)
      }
      Gbh(hh) {
        this.__wbg_generation !== nh && Wh("jbh");
        const bh = lh(hh, Ih.wV95, Ih.MxyY),
          Bh = Jh;
        Ih.CbCR(this.__wbg_ptr, bh, Bh)
      }
      Ubh(hh, bh) {
        this.__wbg_generation !== nh && Wh("jbh");
        const Bh = function(hh, bh) {
            const Bh = bh(8 * hh.length, 8) >>> 0;
            return function() {
              null !== th && 0 !== th.byteLength || (th = new Float64Array(Ih.memory.buffer));
              return th
            }().set(hh, Bh / 8), Jh = hh.length, Bh
          }(bh, Ih.wV95),
          xh = Jh;
        Ih.jTuL(this.__wbg_ptr, hh, Bh, xh)
      }
      Pbh(hh, bh) {
        this.__wbg_generation !== nh && Wh("jbh"), Ih.LzoB(this.__wbg_ptr, hh, bh)
      }
      xBh(hh) {
        this.__wbg_generation !== nh && Wh("jbh"), Ih.Ljf1(this.__wbg_ptr, hh)
      }
      stage(hh) {
        this.__wbg_generation !== nh && Wh("jbh");
        return Ih.OIx7(this.__wbg_ptr, hh) >>> 0
      }
      step(hh, bh) {
        this.__wbg_generation !== nh && Wh("jbh");
        return Ih.myrS(this.__wbg_ptr, hh, bh) >>> 0
      }
    }

    function kh(hh, bh) {
      const Bh = lh(hh, Ih.wV95, Ih.MxyY),
        xh = Jh,
        Vh = Ih.ng4Y(Bh, xh, bh);
      if (Vh[1]) throw Ch(Vh[0])
    }

    function Oh() {
      Ih.ccMe()
    }

    function vh() {
      return Ih.JBOt() >>> 0
    }

    function Zh() {
      return Ch(Ih.kfEX())
    }

    function Rh() {
      return {
        __proto__: null,
        lmaC: {
          __proto__: null,
          dRxA: function(hh, bh) {
            return Hh(Error(fh(hh, bh)))
          },
          j5kE: function() {
            return Hh(Ih.memory)
          },
          uVNe: function(hh, bh) {
            throw new Error(fh(hh, bh))
          },
          J4Am: function(hh, bh) {
            console.error(fh(hh, bh))
          },
          CZOM: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (Vh.prototype[Symbol.dispose] = Vh.prototype.free);
    let nh = 0;

    function oh(hh) {
      if ("undefined" === typeof FinalizationRegistry) return {
        register: () => {},
        unregister: () => {}
      };
      const bh = nh;
      return new FinalizationRegistry((Bh => {
        bh === nh && void 0 !== Ih && hh(Bh)
      }))
    }

    function Wh(hh) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_replay's ${hh} was used after its instance was recycled (__wbg_reset)`)
    }
    let Th = oh((hh => Ih.tYWI(hh, 1)));

    function Hh(hh) {
      wh === mh.length && mh.push(mh.length + 1);
      const bh = wh;
      return wh = mh[bh], mh[bh] = hh, bh
    }
    let th = null;

    function fh(hh, bh) {
      return function(hh, bh) {
        Qh += bh, Qh >= Yh && (ih = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), ih.decode(), Qh = bh);
        return ih.decode(Kh().subarray(hh, hh + bh))
      }(hh >>> 0, bh)
    }
    let Xh = null;

    function Kh() {
      return null !== Xh && 0 !== Xh.byteLength || (Xh = new Uint8Array(Ih.memory.buffer)), Xh
    }
    let mh = new Array(1024).fill(void 0);
    mh.push(void 0, null, !0, !1);
    let wh = mh.length;

    function lh(hh, bh, Bh) {
      if (void 0 === Bh) {
        const Bh = Lh.encode(hh),
          xh = bh(Bh.length, 1) >>> 0;
        return Kh().subarray(xh, xh + Bh.length).set(Bh), Jh = Bh.length, xh
      }
      let xh = hh.length,
        Vh = bh(xh, 1) >>> 0;
      const kh = Kh();
      let Oh = 0;
      for (; Oh < xh; Oh++) {
        const bh = hh.charCodeAt(Oh);
        if (bh > 127) break;
        kh[Vh + Oh] = bh
      }
      if (Oh !== xh) {
        0 !== Oh && (hh = hh.slice(Oh)), Vh = Bh(Vh, xh, xh = Oh + 3 * hh.length, 1) >>> 0;
        const bh = Kh().subarray(Vh + Oh, Vh + xh);
        Oh += Lh.encodeInto(hh, bh).written, Vh = Bh(Vh, xh, Oh, 1) >>> 0
      }
      return Jh = Oh, Vh
    }

    function Ch(hh) {
      const bh = function(hh) {
        return mh[hh]
      }(hh);
      return function(hh) {
        hh < 1028 || (mh[hh] = wh, wh = hh)
      }(hh), bh
    }
    let ih = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    ih.decode();
    const Yh = 2146435072;
    let Qh = 0;
    const Lh = new TextEncoder;
    "encodeInto" in Lh || (Lh.encodeInto = function(hh, bh) {
      const Bh = Lh.encode(hh);
      return bh.set(Bh), {
        read: hh.length,
        written: Bh.length
      }
    });
    let ph, dh, Ih, Jh = 0;

    function Sh(hh, bh) {
      return dh = hh, Ih = hh.exports, ph = bh, th = null, Xh = null, Ih.PWcG(), Ih
    }

    function ah(hh) {
      if (void 0 !== Ih) return Ih;
      void 0 !== hh && (Object.getPrototypeOf(hh) === Object.prototype ? ({
        module: hh
      } = hh) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const bh = Rh();
      hh instanceof WebAssembly.Module || (hh = new WebAssembly.Module(hh));
      return Sh(new WebAssembly.Instance(hh, bh), hh)
    }
    async function Nh(hh) {
      if (void 0 !== Ih) return Ih;
      void 0 !== hh && (Object.getPrototypeOf(hh) === Object.prototype ? ({
        module_or_path: hh
      } = hh) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const bh = Rh();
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
      return Sh(Bh, xh)
    }

    function gh() {
      Ih = void 0, dh = void 0, th = null, Xh = null, mh = new Array(1024).fill(void 0), mh.push(void 0, null, !0, !1), wh = mh.length, nh++, Th = oh((hh => Ih.tYWI(hh, 1)))
    }
    var Fh = Bh(4039),
      sh = Bh(10888);
    class qh extends Error {
      stage;
      constructor(hh, bh) {
        super((0, Fh.B)(hh, bh), {
          cause: bh
        }), this.name = "BloxdReplayWasmError", this.stage = hh
      }
    }
    let zh = null,
      ch = null,
      Dh = Promise.resolve(),
      jh = 0,
      eh = null,
      Gh = null;

    function yh() {
      if (Gh) return Promise.reject(Gh);
      if (ch) return ch;
      const hh = jh,
        bh = Dh,
        Vh = (async () => {
          let Vh;
          await bh, zh ??= (0, Fh.F)(new Bh.U(Bh(66036)), (0, sh.c)("bloxd_wasm_replay", "optional"));
          try {
            Vh = await zh
          } catch (kh) {
            throw zh = null, new qh((0, Fh.L)(kh), kh)
          }
          if (hh !== jh) throw new qh("instantiate", new Error("unloaded while loading"));
          try {
            await Nh({
              module_or_path: Vh
            })
          } catch (kh) {
            throw gh(), new qh("instantiate", kh)
          }
          if (hh !== jh) throw gh(), new qh("instantiate", new Error("unloaded while loading"));
          return eh = Zh(), xh
        })();
      return ch = Vh, Dh = Vh.catch((() => {})), Vh.catch((() => {
        ch === Vh && (ch = null)
      })), Vh
    }

    function Ph() {
      Gh || Ah()
    }

    function rh() {
      return eh?.buffer.byteLength ?? 0
    }

    function Uh(hh) {
      return Gh || (Gh = new qh("call", hh), Ah()), Gh
    }

    function Ah() {
      jh++, gh(), ch = null, eh = null
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);