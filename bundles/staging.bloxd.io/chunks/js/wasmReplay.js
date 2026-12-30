export const id = 93;
export const ids = [93];
export const modules = {
  65644: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/bloxd_wasm_replay_bg.acd3beddca1dcf5a9945.wasm"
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
  65637: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      BloxdReplayWasmError: () => rw,
      loadReplayModule: () => Gw,
      markReplayTrapped: () => Xw,
      replayMemoryBytes: () => Zw,
      unloadReplayModule: () => Fw
    });
    var sw = {};
    xw.r(sw), xw.d(sw, {
      qdw: () => Kw,
      xm: () => hw,
      md: () => ow,
      default: () => jw,
      initSync: () => Aw,
      td: () => vw,
      sww: () => Ow,
      udw: () => Ww
    });
    class Kw {
      __destroy_into_raw() {
        this.__wbg_generation !== Cw && bw("qdw");
        const ww = this.__wbg_ptr;
        return this.__wbg_ptr = 0, mw.unregister(this), ww
      }
      free() {
        if (this.__wbg_generation !== Cw) return void(this.__wbg_ptr = 0);
        const ww = this.__destroy_into_raw();
        Uw.FHdS(ww, 0)
      }
      kdw(ww, dw, xw, sw, Kw, ow) {
        this.__wbg_generation !== Cw && bw("qdw"), Uw.Gv2G(this.__wbg_ptr, ww, dw, xw, sw, Kw, ow)
      }
      close() {
        this.__wbg_generation !== Cw && bw("qdw"), Uw.K8xn(this.__wbg_ptr)
      }
      crop(ww, dw) {
        this.__wbg_generation !== Cw && bw("qdw"), Uw.e2PP(this.__wbg_ptr, ww, dw)
      }
      zdw(ww, dw) {
        this.__wbg_generation !== Cw && bw("qdw"), Uw.yBJa(this.__wbg_ptr, ww, dw)
      }
      Gdw() {
        this.__wbg_generation !== Cw && bw("qdw");
        return Uw.bzWm(this.__wbg_ptr) >>> 0
      }
      edw() {
        this.__wbg_generation !== Cw && bw("qdw");
        return Uw.gMqN(this.__wbg_ptr) >>> 0
      }
      Fdw() {
        this.__wbg_generation !== Cw && bw("qdw");
        return Uw.kAbl(this.__wbg_ptr) >>> 0
      }
      Zdw() {
        this.__wbg_generation !== Cw && bw("qdw");
        return Uw.HF8O(this.__wbg_ptr) >>> 0
      }
      Rdw(ww, dw) {
        this.__wbg_generation !== Cw && bw("qdw"), Uw.rcB5(this.__wbg_ptr, ww, dw)
      }
      constructor() {
        const ww = Uw.jqPQ();
        return this.__wbg_ptr = ww, this.__wbg_generation = Cw, mw.register(this, this.__wbg_ptr, this), this
      }
      open() {
        this.__wbg_generation !== Cw && bw("qdw"), Uw.Qr1k(this.__wbg_ptr)
      }
      Adw() {
        this.__wbg_generation !== Cw && bw("qdw");
        return Uw.XNzs(this.__wbg_ptr) >>> 0
      }
      pause() {
        this.__wbg_generation !== Cw && bw("qdw"), Uw.ufV2(this.__wbg_ptr)
      }
      play() {
        this.__wbg_generation !== Cw && bw("qdw"), Uw.Uv0c(this.__wbg_ptr)
      }
      save() {
        this.__wbg_generation !== Cw && bw("qdw");
        return Uw.dHOY(this.__wbg_ptr) >>> 0
      }
      Xdw() {
        this.__wbg_generation !== Cw && bw("qdw"), Uw.Lqmq(this.__wbg_ptr)
      }
      seek(ww, dw) {
        this.__wbg_generation !== Cw && bw("qdw"), Uw.rARI(this.__wbg_ptr, ww, dw)
      }
      Ldw(ww) {
        this.__wbg_generation !== Cw && bw("qdw"), Uw.Bzy6(this.__wbg_ptr, ww)
      }
      rdw(ww) {
        this.__wbg_generation !== Cw && bw("qdw");
        const dw = Nw(ww, Uw.TCjY, Uw.bzxJ),
          xw = iw;
        Uw.vpGU(this.__wbg_ptr, dw, xw)
      }
      Qdw(ww, dw) {
        this.__wbg_generation !== Cw && bw("qdw");
        const xw = function(ww, dw) {
            const xw = dw(8 * ww.length, 8) >>> 0;
            return function() {
              null !== Yw && 0 !== Yw.byteLength || (Yw = new Float64Array(Uw.memory.buffer));
              return Yw
            }().set(ww, xw / 8), iw = ww.length, xw
          }(dw, Uw.TCjY),
          sw = iw;
        Uw.zyn5(this.__wbg_ptr, ww, xw, sw)
      }
      ldw(ww, dw) {
        this.__wbg_generation !== Cw && bw("qdw"), Uw.gZi1(this.__wbg_ptr, ww, dw)
      }
      Bdw(ww) {
        this.__wbg_generation !== Cw && bw("qdw"), Uw.tiXC(this.__wbg_ptr, ww)
      }
      stage(ww) {
        this.__wbg_generation !== Cw && bw("qdw");
        return Uw.hD02(this.__wbg_ptr, ww) >>> 0
      }
      step(ww, dw) {
        this.__wbg_generation !== Cw && bw("qdw");
        return Uw.kjxh(this.__wbg_ptr, ww, dw) >>> 0
      }
    }

    function ow(ww, dw) {
      const xw = Nw(ww, Uw.TCjY, Uw.bzxJ),
        sw = iw,
        Kw = Uw.IjdR(xw, sw, dw);
      if (Kw[1]) throw Pw(Kw[0])
    }

    function vw() {
      Uw.X9xa()
    }

    function Ow() {
      return Uw.GBW1() >>> 0
    }

    function Ww() {
      return Pw(Uw.BTgR())
    }

    function Sw() {
      return {
        __proto__: null,
        TLyU: {
          __proto__: null,
          VG4r: function(ww, dw) {
            return Dw(Error(tw(ww, dw)))
          },
          tKRc: function() {
            return Dw(Uw.memory)
          },
          DQUO: function(ww, dw) {
            throw new Error(tw(ww, dw))
          },
          DNZ3: function(ww, dw) {
            console.error(tw(ww, dw))
          },
          D75b: function() {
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
        dw === Cw && void 0 !== Uw && ww(xw)
      }))
    }

    function bw(ww) {
      throw new Error(`@bloxd/wasm: bloxd_wasm_replay's ${ww} was used after its instance was recycled (__wbg_reset)`)
    }
    let mw = Hw((ww => Uw.FHdS(ww, 1)));

    function Dw(ww) {
      Iw === Vw.length && Vw.push(Vw.length + 1);
      const dw = Iw;
      return Iw = Vw[dw], Vw[dw] = ww, dw
    }
    let Yw = null;

    function tw(ww, dw) {
      return function(ww, dw) {
        fw += dw, fw >= Ew && (yw = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), yw.decode(), fw = dw);
        return yw.decode(nw().subarray(ww, ww + dw))
      }(ww >>> 0, dw)
    }
    let Mw = null;

    function nw() {
      return null !== Mw && 0 !== Mw.byteLength || (Mw = new Uint8Array(Uw.memory.buffer)), Mw
    }
    let Vw = new Array(1024).fill(void 0);
    Vw.push(void 0, null, !0, !1);
    let Iw = Vw.length;

    function Nw(ww, dw, xw) {
      if (void 0 === xw) {
        const xw = Jw.encode(ww),
          sw = dw(xw.length, 1) >>> 0;
        return nw().subarray(sw, sw + xw.length).set(xw), iw = xw.length, sw
      }
      let sw = ww.length,
        Kw = dw(sw, 1) >>> 0;
      const ow = nw();
      let vw = 0;
      for (; vw < sw; vw++) {
        const dw = ww.charCodeAt(vw);
        if (dw > 127) break;
        ow[Kw + vw] = dw
      }
      if (vw !== sw) {
        0 !== vw && (ww = ww.slice(vw)), Kw = xw(Kw, sw, sw = vw + 3 * ww.length, 1) >>> 0;
        const dw = nw().subarray(Kw + vw, Kw + sw);
        vw += Jw.encodeInto(ww, dw).written, Kw = xw(Kw, sw, vw, 1) >>> 0
      }
      return iw = vw, Kw
    }

    function Pw(ww) {
      const dw = function(ww) {
        return Vw[ww]
      }(ww);
      return function(ww) {
        ww < 1028 || (Vw[ww] = Iw, Iw = ww)
      }(ww), dw
    }
    let yw = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    yw.decode();
    const Ew = 2146435072;
    let fw = 0;
    const Jw = new TextEncoder;
    "encodeInto" in Jw || (Jw.encodeInto = function(ww, dw) {
      const xw = Jw.encode(ww);
      return dw.set(xw), {
        read: ww.length,
        written: xw.length
      }
    });
    let pw, Tw, Uw, iw = 0;

    function aw(ww, dw) {
      return Tw = ww, Uw = ww.exports, pw = dw, Yw = null, Mw = null, Uw.LQxU(), Uw
    }

    function Aw(ww) {
      if (void 0 !== Uw) return Uw;
      void 0 !== ww && (Object.getPrototypeOf(ww) === Object.prototype ? ({
        module: ww
      } = ww) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const dw = Sw();
      ww instanceof WebAssembly.Module || (ww = new WebAssembly.Module(ww));
      return aw(new WebAssembly.Instance(ww, dw), ww)
    }
    async function jw(ww) {
      if (void 0 !== Uw) return Uw;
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
      return aw(xw, sw)
    }

    function hw() {
      Uw = void 0, Tw = void 0, Yw = null, Mw = null, Vw = new Array(1024).fill(void 0), Vw.push(void 0, null, !0, !1), Iw = Vw.length, Cw++, mw = Hw((ww => Uw.FHdS(ww, 1)))
    }
    var qw = xw(4181),
      uw = xw(10990);
    class rw extends Error {
      stage;
      constructor(ww, dw) {
        super((0, qw.x)(ww, dw), {
          cause: dw
        }), this.name = "BloxdReplayWasmError", this.stage = ww
      }
    }
    let lw = null,
      kw = null,
      Qw = Promise.resolve(),
      Rw = 0,
      zw = null,
      ew = null;

    function Gw() {
      if (ew) return Promise.reject(ew);
      if (kw) return kw;
      const ww = Rw,
        dw = Qw,
        Kw = (async () => {
          let Kw;
          await dw, lw ??= (0, qw.B)(new xw.U(xw(65644)), (0, uw.b)("bloxd_wasm_replay", "optional"));
          try {
            Kw = await lw
          } catch (ow) {
            throw lw = null, new rw((0, qw.F)(ow), ow)
          }
          if (ww !== Rw) throw new rw("instantiate", new Error("unloaded while loading"));
          try {
            await jw({
              module_or_path: Kw
            })
          } catch (ow) {
            throw hw(), new rw("instantiate", ow)
          }
          if (ww !== Rw) throw hw(), new rw("instantiate", new Error("unloaded while loading"));
          return zw = Ww(), sw
        })();
      return kw = Kw, Qw = Kw.catch((() => {})), Kw.catch((() => {
        kw === Kw && (kw = null)
      })), Kw
    }

    function Fw() {
      ew || Bw()
    }

    function Zw() {
      return zw?.buffer.byteLength ?? 0
    }

    function Xw(ww) {
      return ew || (ew = new rw("call", ww), Bw()), ew
    }

    function Bw() {
      Rw++, hw(), kw = null, zw = null
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);