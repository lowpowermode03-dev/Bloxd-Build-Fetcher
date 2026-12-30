export const id = 92;
export const ids = [92];
export const modules = {
  65634: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/bloxd_wasm_recorder_bg.659ec0f5a8963da5ba17.wasm"
  },
  65625: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      BloxdRecorderWasmError: () => uw,
      RECORDER_MODULE_ID: () => qw,
      loadRecorderModule: () => kw,
      markRecorderTrapped: () => Rw,
      prefetchRecorderModule: () => Qw,
      recorderMemoryBytes: () => ew,
      unloadRecorderModule: () => zw
    });
    var sw = {};
    xw.r(sw), xw.d(sw, {
      idw: () => Kw,
      xm: () => Aw,
      md: () => ow,
      default: () => aw,
      initSync: () => iw,
      td: () => vw,
      sww: () => Ow,
      Tdw: () => Ww
    });
    class Kw {
      __destroy_into_raw() {
        this.__wbg_generation !== Cw && bw("idw");
        const ww = this.__wbg_ptr;
        return this.__wbg_ptr = 0, mw.unregister(this), ww
      }
      free() {
        if (this.__wbg_generation !== Cw) return void(this.__wbg_ptr = 0);
        const ww = this.__destroy_into_raw();
        pw.ZHzT(ww, 0)
      }
      busy() {
        this.__wbg_generation !== Cw && bw("idw");
        return 0 !== pw.x79q(this.__wbg_ptr)
      }
      command(ww, dw) {
        this.__wbg_generation !== Cw && bw("idw");
        return 0 !== pw.Jciw(this.__wbg_ptr, ww, dw)
      }
      Udw(ww) {
        this.__wbg_generation !== Cw && bw("idw");
        return pw.SYqN(this.__wbg_ptr, ww) >>> 0
      }
      pdw() {
        this.__wbg_generation !== Cw && bw("idw"), pw.Ni3D(this.__wbg_ptr)
      }
      Jdw() {
        this.__wbg_generation !== Cw && bw("idw");
        return pw.T6gd(this.__wbg_ptr) >>> 0
      }
      fdw() {
        this.__wbg_generation !== Cw && bw("idw");
        return pw.ZjAR(this.__wbg_ptr)
      }
      jdw() {
        this.__wbg_generation !== Cw && bw("idw");
        return pw.PGnY(this.__wbg_ptr) >>> 0
      }
      hdw() {
        this.__wbg_generation !== Cw && bw("idw");
        return pw.RvhT(this.__wbg_ptr) >>> 0
      }
      feed(ww) {
        this.__wbg_generation !== Cw && bw("idw");
        return pw.kEIE(this.__wbg_ptr, ww) >>> 0
      }
      constructor() {
        const ww = pw.xLCh();
        return this.__wbg_ptr = ww, this.__wbg_generation = Cw, mw.register(this, this.__wbg_ptr, this), this
      }
      Adw() {
        this.__wbg_generation !== Cw && bw("idw");
        return pw.qULL(this.__wbg_ptr) >>> 0
      }
      Mxw() {
        this.__wbg_generation !== Cw && bw("idw");
        return pw.pM1P(this.__wbg_ptr) >>> 0
      }
      Edw(ww, dw, xw) {
        this.__wbg_generation !== Cw && bw("idw");
        return 0 !== pw.rMsH(this.__wbg_ptr, ww, dw, xw)
      }
      stage(ww) {
        this.__wbg_generation !== Cw && bw("idw");
        return pw.Rota(this.__wbg_ptr, ww) >>> 0
      }
      step() {
        this.__wbg_generation !== Cw && bw("idw");
        return pw.MGGH(this.__wbg_ptr) >>> 0
      }
    }

    function ow(ww, dw) {
      const xw = function(ww, dw, xw) {
          if (void 0 === xw) {
            const xw = Ew.encode(ww),
              sw = dw(xw.length, 1) >>> 0;
            return Mw().subarray(sw, sw + xw.length).set(xw), Tw = xw.length, sw
          }
          let sw = ww.length,
            Kw = dw(sw, 1) >>> 0;
          const ow = Mw();
          let vw = 0;
          for (; vw < sw; vw++) {
            const dw = ww.charCodeAt(vw);
            if (dw > 127) break;
            ow[Kw + vw] = dw
          }
          if (vw !== sw) {
            0 !== vw && (ww = ww.slice(vw)), Kw = xw(Kw, sw, sw = vw + 3 * ww.length, 1) >>> 0;
            const dw = Mw().subarray(Kw + vw, Kw + sw);
            vw += Ew.encodeInto(ww, dw).written, Kw = xw(Kw, sw, vw, 1) >>> 0
          }
          return Tw = vw, Kw
        }(ww, pw.Jv4d, pw.vGLr),
        sw = Tw,
        Kw = pw.B7Ro(xw, sw, dw);
      if (Kw[1]) throw Iw(Kw[0])
    }

    function vw() {
      pw.nEVm()
    }

    function Ow() {
      return pw.MbsS() >>> 0
    }

    function Ww() {
      return Iw(pw.c1Ej())
    }

    function Sw() {
      return {
        __proto__: null,
        H0vX: {
          __proto__: null,
          Vbp9: function(ww, dw) {
            return Dw(Error(Yw(ww, dw)))
          },
          XHEA: function() {
            return Dw(pw.memory)
          },
          rHDh: function(ww, dw) {
            throw new Error(Yw(ww, dw))
          },
          AquZ: function(ww, dw) {
            console.error(Yw(ww, dw))
          },
          vwzO: function() {
            return performance.now()
          }
        }
      }
    }
    Symbol.dispose && (Kw.prototype[Symbol.dispose] = Kw.prototype.free);
    let Cw = 0;

    function Hw(ww) {
      if ("undefined" === typeof FinalizationRegistry) return {
        register: () => {},
        unregister: () => {}
      };
      const dw = Cw;
      return new FinalizationRegistry((xw => {
        dw === Cw && void 0 !== pw && ww(xw)
      }))
    }

    function bw(ww) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_recorder's ${ww} was used after its instance was recycled (__wbg_reset)`)
    }
    let mw = Hw((ww => pw.ZHzT(ww, 1)));

    function Dw(ww) {
      Vw === nw.length && nw.push(nw.length + 1);
      const dw = Vw;
      return Vw = nw[dw], nw[dw] = ww, dw
    }

    function Yw(ww, dw) {
      return function(ww, dw) {
        yw += dw, yw >= Pw && (Nw = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Nw.decode(), yw = dw);
        return Nw.decode(Mw().subarray(ww, ww + dw))
      }(ww >>> 0, dw)
    }
    let tw = null;

    function Mw() {
      return null !== tw && 0 !== tw.byteLength || (tw = new Uint8Array(pw.memory.buffer)), tw
    }
    let nw = new Array(1024).fill(void 0);
    nw.push(void 0, null, !0, !1);
    let Vw = nw.length;

    function Iw(ww) {
      const dw = function(ww) {
        return nw[ww]
      }(ww);
      return function(ww) {
        ww < 1028 || (nw[ww] = Vw, Vw = ww)
      }(ww), dw
    }
    let Nw = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    Nw.decode();
    const Pw = 2146435072;
    let yw = 0;
    const Ew = new TextEncoder;
    "encodeInto" in Ew || (Ew.encodeInto = function(ww, dw) {
      const xw = Ew.encode(ww);
      return dw.set(xw), {
        read: ww.length,
        written: xw.length
      }
    });
    let fw, Jw, pw, Tw = 0;

    function Uw(ww, dw) {
      return Jw = ww, pw = ww.exports, fw = dw, tw = null, pw.jt3z(), pw
    }

    function iw(ww) {
      if (void 0 !== pw) return pw;
      void 0 !== ww && (Object.getPrototypeOf(ww) === Object.prototype ? ({
        module: ww
      } = ww) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const dw = Sw();
      ww instanceof WebAssembly.Module || (ww = new WebAssembly.Module(ww));
      return Uw(new WebAssembly.Instance(ww, dw), ww)
    }
    async function aw(ww) {
      if (void 0 !== pw) return pw;
      void 0 !== ww && (Object.getPrototypeOf(ww) === Object.prototype ? ({
        module_or_path: ww
      } = ww) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const dw = Sw();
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
      return Uw(xw, sw)
    }

    function Aw() {
      pw = void 0, Jw = void 0, tw = null, nw = new Array(1024).fill(void 0), nw.push(void 0, null, !0, !1), Vw = nw.length, Cw++, mw = Hw((ww => pw.ZHzT(ww, 1)))
    }
    var jw = xw(4181),
      hw = xw(10990);
    const qw = 2;
    class uw extends Error {
      stage;
      constructor(ww, dw) {
        super((0, jw.x)(ww, dw), {
          cause: dw
        }), this.name = "BloxdRecorderWasmError", this.stage = ww
      }
    }
    let rw = null;
    const lw = function(ww) {
      let dw = null,
        xw = null,
        sw = null,
        Kw = null;
      const ow = async () => {
        let xw = null;
        try {
          return xw = dw ??= (0, jw.B)(ww.url(), (0, hw.b)(ww.name, "optional")), await xw
        } catch (sw) {
          throw dw === xw && (dw = null), ww.error((0, jw.F)(sw), sw)
        }
      };
      return {
        load: () => {
          if (Kw) return Promise.reject(Kw);
          if (xw) return xw;
          const dw = (async () => {
            const dw = await ow();
            try {
              await ww.init(dw)
            } catch (xw) {
              throw ww.error("instantiate", xw)
            }
            return ww.bindings
          })();
          xw = dw, sw = dw;
          const vw = () => {
            sw === dw && (sw = null)
          };
          return dw.then(vw, (() => {
            vw(), xw === dw && (xw = null)
          })), dw
        },
        prefetch: async () => {
          Kw || xw || await ow()
        },
        markTrapped: dw => (Kw ??= ww.error("call", dw), Kw),
        unload: () => {
          Kw || !ww.reset || sw || (ww.reset(), xw = null)
        }
      }
    }({
      name: "bloxd_wasm_recorder",
      url: () => new xw.U(xw(65634)),
      init: async ww => {
        await aw({
          module_or_path: ww
        }), rw = Ww()
      },
      bindings: sw,
      error: (ww, dw) => new uw(ww, dw),
      reset: () => {
        Aw(), rw = null
      }
    });

    function kw() {
      return lw.load()
    }

    function Qw() {
      return lw.prefetch()
    }

    function Rw(ww) {
      return lw.markTrapped(ww)
    }

    function zw() {
      lw.unload()
    }

    function ew() {
      return rw?.buffer.byteLength ?? 0
    }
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
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);