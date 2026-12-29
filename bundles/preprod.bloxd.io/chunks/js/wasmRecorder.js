export const id = 92;
export const ids = [92];
export const modules = {
  66025: (hh, bh, Bh) => {
    hh.exports = Bh.p + "static/media/bloxd_wasm_recorder_bg.f98d01e5351b82bfe8b6.wasm"
  },
  66016: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      BloxdRecorderWasmError: () => sh,
      RECORDER_MODULE_ID: () => Fh,
      loadRecorderModule: () => ch,
      markRecorderTrapped: () => jh,
      prefetchRecorderModule: () => Dh,
      recorderMemoryBytes: () => Gh,
      unloadRecorderModule: () => eh
    });
    var xh = {};
    Bh.r(xh), Bh.d(xh, {
      qbh: () => Vh,
      hT: () => ah,
      th: () => kh,
      default: () => Sh,
      initSync: () => Jh,
      MB: () => Oh,
      Whh: () => vh,
      Fbh: () => Zh
    });
    class Vh {
      __destroy_into_raw() {
        this.__wbg_generation !== nh && Wh("qbh");
        const hh = this.__wbg_ptr;
        return this.__wbg_ptr = 0, Th.unregister(this), hh
      }
      free() {
        if (this.__wbg_generation !== nh) return void(this.__wbg_ptr = 0);
        const hh = this.__destroy_into_raw();
        ph.F3ed(hh, 0)
      }
      busy() {
        this.__wbg_generation !== nh && Wh("qbh");
        return 0 !== ph.mSWf(this.__wbg_ptr)
      }
      command(hh, bh) {
        this.__wbg_generation !== nh && Wh("qbh");
        return 0 !== ph.PaVI(this.__wbg_ptr, hh, bh)
      }
      sbh(hh) {
        this.__wbg_generation !== nh && Wh("qbh");
        return ph.HVHj(this.__wbg_ptr, hh) >>> 0
      }
      gbh() {
        this.__wbg_generation !== nh && Wh("qbh"), ph.TvdY(this.__wbg_ptr)
      }
      Nbh() {
        this.__wbg_generation !== nh && Wh("qbh");
        return ph.SS8E(this.__wbg_ptr) >>> 0
      }
      abh() {
        this.__wbg_generation !== nh && Wh("qbh");
        return ph.AFR1(this.__wbg_ptr)
      }
      cbh() {
        this.__wbg_generation !== nh && Wh("qbh");
        return ph.YjEa(this.__wbg_ptr) >>> 0
      }
      Dbh() {
        this.__wbg_generation !== nh && Wh("qbh");
        return ph.Njmy(this.__wbg_ptr) >>> 0
      }
      feed(hh) {
        this.__wbg_generation !== nh && Wh("qbh");
        return ph.vFbH(this.__wbg_ptr, hh) >>> 0
      }
      constructor() {
        const hh = ph.y2Pa();
        return this.__wbg_ptr = hh, this.__wbg_generation = nh, Th.register(this, this.__wbg_ptr, this), this
      }
      zbh() {
        this.__wbg_generation !== nh && Wh("qbh");
        return ph.bYS2(this.__wbg_ptr) >>> 0
      }
      CBh() {
        this.__wbg_generation !== nh && Wh("qbh");
        return ph.ctfi(this.__wbg_ptr) >>> 0
      }
      Sbh(hh, bh, Bh) {
        this.__wbg_generation !== nh && Wh("qbh");
        return 0 !== ph.bgLN(this.__wbg_ptr, hh, bh, Bh)
      }
      stage(hh) {
        this.__wbg_generation !== nh && Wh("qbh");
        return ph.o62F(this.__wbg_ptr, hh) >>> 0
      }
      step() {
        this.__wbg_generation !== nh && Wh("qbh");
        return ph.PE2T(this.__wbg_ptr) >>> 0
      }
    }

    function kh(hh, bh) {
      const Bh = function(hh, bh, Bh) {
          if (void 0 === Bh) {
            const Bh = Yh.encode(hh),
              xh = bh(Bh.length, 1) >>> 0;
            return Xh().subarray(xh, xh + Bh.length).set(Bh), dh = Bh.length, xh
          }
          let xh = hh.length,
            Vh = bh(xh, 1) >>> 0;
          const kh = Xh();
          let Oh = 0;
          for (; Oh < xh; Oh++) {
            const bh = hh.charCodeAt(Oh);
            if (bh > 127) break;
            kh[Vh + Oh] = bh
          }
          if (Oh !== xh) {
            0 !== Oh && (hh = hh.slice(Oh)), Vh = Bh(Vh, xh, xh = Oh + 3 * hh.length, 1) >>> 0;
            const bh = Xh().subarray(Vh + Oh, Vh + xh);
            Oh += Yh.encodeInto(hh, bh).written, Vh = Bh(Vh, xh, Oh, 1) >>> 0
          }
          return dh = Oh, Vh
        }(hh, ph.n9TQ, ph.mMIl),
        xh = dh,
        Vh = ph.HG8L(Bh, xh, bh);
      if (Vh[1]) throw wh(Vh[0])
    }

    function Oh() {
      ph.VUTb()
    }

    function vh() {
      return ph.U4Yj() >>> 0
    }

    function Zh() {
      return wh(ph.gM0a())
    }

    function Rh() {
      return {
        __proto__: null,
        cdXT: {
          __proto__: null,
          b6mF: function(hh, bh) {
            return Hh(Error(th(hh, bh)))
          },
          TxAg: function() {
            return Hh(ph.memory)
          },
          kuWA: function(hh, bh) {
            throw new Error(th(hh, bh))
          },
          eaJq: function(hh, bh) {
            console.error(th(hh, bh))
          },
          TIgH: function() {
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
        bh === nh && void 0 !== ph && hh(Bh)
      }))
    }

    function Wh(hh) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_recorder's ${hh} was used after its instance was recycled (__wbg_reset)`)
    }
    let Th = oh((hh => ph.F3ed(hh, 1)));

    function Hh(hh) {
      mh === Kh.length && Kh.push(Kh.length + 1);
      const bh = mh;
      return mh = Kh[bh], Kh[bh] = hh, bh
    }

    function th(hh, bh) {
      return function(hh, bh) {
        ih += bh, ih >= Ch && (lh = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), lh.decode(), ih = bh);
        return lh.decode(Xh().subarray(hh, hh + bh))
      }(hh >>> 0, bh)
    }
    let fh = null;

    function Xh() {
      return null !== fh && 0 !== fh.byteLength || (fh = new Uint8Array(ph.memory.buffer)), fh
    }
    let Kh = new Array(1024).fill(void 0);
    Kh.push(void 0, null, !0, !1);
    let mh = Kh.length;

    function wh(hh) {
      const bh = function(hh) {
        return Kh[hh]
      }(hh);
      return function(hh) {
        hh < 1028 || (Kh[hh] = mh, mh = hh)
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
      return Lh = hh, ph = hh.exports, Qh = bh, fh = null, ph.H0EG(), ph
    }

    function Jh(hh) {
      if (void 0 !== ph) return ph;
      void 0 !== hh && (Object.getPrototypeOf(hh) === Object.prototype ? ({
        module: hh
      } = hh) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const bh = Rh();
      hh instanceof WebAssembly.Module || (hh = new WebAssembly.Module(hh));
      return Ih(new WebAssembly.Instance(hh, bh), hh)
    }
    async function Sh(hh) {
      if (void 0 !== ph) return ph;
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
      return Ih(Bh, xh)
    }

    function ah() {
      ph = void 0, Lh = void 0, fh = null, Kh = new Array(1024).fill(void 0), Kh.push(void 0, null, !0, !1), mh = Kh.length, nh++, Th = oh((hh => ph.F3ed(hh, 1)))
    }
    var Nh = Bh(4039),
      gh = Bh(10888);
    const Fh = 2;
    class sh extends Error {
      stage;
      constructor(hh, bh) {
        super((0, Nh.B)(hh, bh), {
          cause: bh
        }), this.name = "BloxdRecorderWasmError", this.stage = hh
      }
    }
    let qh = null;
    const zh = function(hh) {
      let bh = null,
        Bh = null,
        xh = null,
        Vh = null;
      const kh = async () => {
        let Bh = null;
        try {
          return Bh = bh ??= (0, Nh.F)(hh.url(), (0, gh.c)(hh.name, "optional")), await Bh
        } catch (xh) {
          throw bh === Bh && (bh = null), hh.error((0, Nh.L)(xh), xh)
        }
      };
      return {
        load: () => {
          if (Vh) return Promise.reject(Vh);
          if (Bh) return Bh;
          const bh = (async () => {
            const bh = await kh();
            try {
              await hh.init(bh)
            } catch (Bh) {
              throw hh.error("instantiate", Bh)
            }
            return hh.bindings
          })();
          Bh = bh, xh = bh;
          const Oh = () => {
            xh === bh && (xh = null)
          };
          return bh.then(Oh, (() => {
            Oh(), Bh === bh && (Bh = null)
          })), bh
        },
        prefetch: async () => {
          Vh || Bh || await kh()
        },
        markTrapped: bh => (Vh ??= hh.error("call", bh), Vh),
        unload: () => {
          Vh || !hh.reset || xh || (hh.reset(), Bh = null)
        }
      }
    }({
      name: "bloxd_wasm_recorder",
      url: () => new Bh.U(Bh(66025)),
      init: async hh => {
        await Sh({
          module_or_path: hh
        }), qh = Zh()
      },
      bindings: xh,
      error: (hh, bh) => new sh(hh, bh),
      reset: () => {
        ah(), qh = null
      }
    });

    function ch() {
      return zh.load()
    }

    function Dh() {
      return zh.prefetch()
    }

    function jh(hh) {
      return zh.markTrapped(hh)
    }

    function eh() {
      zh.unload()
    }

    function Gh() {
      return qh?.buffer.byteLength ?? 0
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