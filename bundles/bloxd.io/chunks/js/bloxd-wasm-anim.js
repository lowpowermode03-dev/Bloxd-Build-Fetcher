export const id = 4;
export const ids = [4];
export const modules = {
  45818: (ww, dw, xw) => {
    ww.exports = xw.p + "static/media/bloxd_wasm_anim_bg.8d58166840ef1d5d6bd5.wasm"
  },
  45815: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      BloxdAnimWasmError: () => hw,
      compileAnimationPackInWasm: () => lw
    });
    var sw = {};

    function Kw(ww, dw, xw, sw, Kw, ow) {
      const vw = nw(ww, pw.SskD),
        Ow = Tw,
        Ww = nw(dw, pw.SskD),
        Sw = Tw,
        Cw = nw(xw, pw.SskD),
        Hw = Tw,
        bw = nw(sw, pw.SskD),
        Dw = Tw,
        Yw = nw(Kw, pw.SskD),
        tw = Tw;
      var Vw = Mw(ow) ? 0 : function(ww, dw) {
          const xw = dw(1 * ww.length, 1) >>> 0;
          return mw().set(ww, xw / 1), Tw = ww.length, xw
        }(ow, pw.SskD),
        Nw = Tw;
      const Pw = pw.qf0c(vw, Ow, Ww, Sw, Cw, Hw, bw, Dw, Yw, tw, Vw, Nw);
      if (Pw[3]) throw Iw(Pw[2]);
      var yw, Ew, fw = (yw = Pw[0], Ew = Pw[1], yw >>>= 0, mw().subarray(yw / 1, yw / 1 + Ew)).slice();
      return pw.GKzp(Pw[0], 1 * Pw[1], 1), fw
    }

    function ow(ww, dw) {
      const xw = Vw(ww, pw.SskD, pw.ZXKS),
        sw = Tw,
        Kw = pw.rDEX(xw, sw, dw);
      if (Kw[1]) throw Iw(Kw[0])
    }

    function vw() {
      pw.qFA1()
    }

    function Ow() {
      return {
        __proto__: null,
        UpE3: {
          __proto__: null,
          jwXh: function(ww, dw) {
            return Ww(Error(Hw(ww, dw)))
          },
          tyLo: function(ww, dw) {
            const xw = Dw(dw),
              sw = "string" === typeof xw ? xw : void 0;
            var Kw = Mw(sw) ? 0 : Vw(sw, pw.SskD, pw.ZXKS),
              ow = Tw;
            Cw().setInt32(ww + 4, ow, !0), Cw().setInt32(ww + 0, Kw, !0)
          },
          fh0H: function(ww, dw) {
            throw new Error(Hw(ww, dw))
          },
          YOIG: function(ww, dw) {
            console.error(Hw(ww, dw))
          },
          X96I: function(ww) {
            Iw(ww)
          }
        }
      }
    }

    function Ww(ww) {
      tw === Yw.length && Yw.push(Yw.length + 1);
      const dw = tw;
      return tw = Yw[dw], Yw[dw] = ww, dw
    }
    xw.r(sw), xw.d(sw, {
      Ydw: () => Kw,
      md: () => ow,
      default: () => aw,
      initSync: () => iw,
      td: () => vw
    });
    let Sw = null;

    function Cw() {
      return null !== Sw && Sw.buffer === pw.memory.buffer || (Sw = new DataView(pw.memory.buffer)), Sw
    }

    function Hw(ww, dw) {
      return function(ww, dw) {
        yw += dw, yw >= Pw && (Nw = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Nw.decode(), yw = dw);
        return Nw.decode(mw().subarray(ww, ww + dw))
      }(ww >>> 0, dw)
    }
    let bw = null;

    function mw() {
      return null !== bw && 0 !== bw.byteLength || (bw = new Uint8Array(pw.memory.buffer)), bw
    }

    function Dw(ww) {
      return Yw[ww]
    }
    let Yw = new Array(1024).fill(void 0);
    Yw.push(void 0, null, !0, !1);
    let tw = Yw.length;

    function Mw(ww) {
      return void 0 === ww || null === ww
    }

    function nw(ww, dw) {
      const xw = dw(4 * ww.length, 4) >>> 0,
        sw = Cw();
      for (let Kw = 0; Kw < ww.length; Kw++) sw.setUint32(xw + 4 * Kw, Ww(ww[Kw]), !0);
      return Tw = ww.length, xw
    }

    function Vw(ww, dw, xw) {
      if (void 0 === xw) {
        const xw = Ew.encode(ww),
          sw = dw(xw.length, 1) >>> 0;
        return mw().subarray(sw, sw + xw.length).set(xw), Tw = xw.length, sw
      }
      let sw = ww.length,
        Kw = dw(sw, 1) >>> 0;
      const ow = mw();
      let vw = 0;
      for (; vw < sw; vw++) {
        const dw = ww.charCodeAt(vw);
        if (dw > 127) break;
        ow[Kw + vw] = dw
      }
      if (vw !== sw) {
        0 !== vw && (ww = ww.slice(vw)), Kw = xw(Kw, sw, sw = vw + 3 * ww.length, 1) >>> 0;
        const dw = mw().subarray(Kw + vw, Kw + sw);
        vw += Ew.encodeInto(ww, dw).written, Kw = xw(Kw, sw, vw, 1) >>> 0
      }
      return Tw = vw, Kw
    }

    function Iw(ww) {
      const dw = Dw(ww);
      return function(ww) {
        ww < 1028 || (Yw[ww] = tw, tw = ww)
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
      return Jw = ww, pw = ww.exports, fw = dw, Sw = null, bw = null, pw.GY6x(), pw
    }

    function iw(ww) {
      if (void 0 !== pw) return pw;
      void 0 !== ww && (Object.getPrototypeOf(ww) === Object.prototype ? ({
        module: ww
      } = ww) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const dw = Ow();
      ww instanceof WebAssembly.Module || (ww = new WebAssembly.Module(ww));
      return Uw(new WebAssembly.Instance(ww, dw), ww)
    }
    async function aw(ww) {
      if (void 0 !== pw) return pw;
      void 0 !== ww && (Object.getPrototypeOf(ww) === Object.prototype ? ({
        module_or_path: ww
      } = ww) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const dw = Ow();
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
    var Aw = xw(4181),
      jw = xw(10990);
    class hw extends Error {
      stage;
      constructor(ww, dw) {
        super((0, Aw.x)(ww, dw), {
          cause: dw
        }), this.name = "BloxdAnimWasmError", this.stage = ww
      }
    }
    let qw = null,
      uw = null;

    function rw() {
      if (uw) throw uw
    }
    async function lw(ww, dw, Kw) {
      rw();
      const ow = await (qw ??= (async () => {
        let ww;
        try {
          ww = await (0, Aw.B)(new xw.U(xw(45818)), (0, jw.b)("bloxd_wasm_anim", "optional"))
        } catch (dw) {
          throw new hw((0, Aw.F)(dw), dw)
        }
        try {
          await aw({
            module_or_path: ww
          })
        } catch (dw) {
          throw new hw("instantiate", dw)
        }
        return sw
      })(), qw.catch((() => {
        qw = null
      })), qw);
      rw();
      try {
        return ow.Ydw(Object.entries(ww).flat(), [...dw.mobTypes], [...dw.vehicleTypes], [...dw.mobAiStates], [...dw.playerPoses], "builtIns" in Kw ? Kw.builtIns : void 0)
      } catch (vw) {
        const ww = new hw("call", vw);
        throw vw instanceof WebAssembly.RuntimeError && (uw = ww), ww
      }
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