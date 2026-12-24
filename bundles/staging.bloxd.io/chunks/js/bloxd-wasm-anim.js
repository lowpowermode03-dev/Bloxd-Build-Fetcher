export const id = 4;
export const ids = [4];
export const modules = {
  45309: (ii, ui, Ui) => {
    ii.exports = Ui.p + "static/media/bloxd_wasm_anim_bg.7806736491851fd3b34d.wasm"
  },
  45304: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      BloxdAnimWasmError: () => Ni,
      compileAnimationPackInWasm: () => oi
    });
    var ei = {};

    function Ri(ii, ui, Ui, ei, Ri, Wi) {
      const mi = Yi(ii, ki.kwo7),
        li = ji,
        Gi = Yi(ui, ki.kwo7),
        Ii = ji,
        vi = Yi(Ui, ki.kwo7),
        Si = ji,
        Pi = Yi(ei, ki.kwo7),
        Zi = ji,
        Xi = Yi(Ri, ki.kwo7),
        Qi = ji;
      var di = zi(Wi) ? 0 : function(ii, ui) {
          const Ui = ui(1 * ii.length, 1) >>> 0;
          return Di().set(ii, Ui / 1), ji = ii.length, Ui
        }(Wi, ki.kwo7),
        Oi = ji;
      const ti = ki.ayj6(mi, li, Gi, Ii, vi, Si, Pi, Zi, Xi, Qi, di, Oi);
      if (ti[3]) throw si(ti[2]);
      var Ti, qi, gi = (Ti = ti[0], qi = ti[1], Ti >>>= 0, Di().subarray(Ti / 1, Ti / 1 + qi)).slice();
      return ki.vQA2(ti[0], 1 * ti[1], 1), gi
    }

    function Wi(ii, ui) {
      const Ui = di(ii, ki.kwo7, ki.Yf0O),
        ei = ji,
        Ri = ki.vDIB(Ui, ei, ui);
      if (Ri[1]) throw si(Ri[0])
    }

    function mi() {
      ki.q5xx()
    }

    function li() {
      return {
        __proto__: null,
        XvY5: {
          __proto__: null,
          e1DD: function(ii, ui) {
            return Gi(Error(Si(ii, ui)))
          },
          YbYu: function(ii, ui) {
            const Ui = Zi(ui),
              ei = "string" === typeof Ui ? Ui : void 0;
            var Ri = zi(ei) ? 0 : di(ei, ki.kwo7, ki.Yf0O),
              Wi = ji;
            vi().setInt32(ii + 4, Wi, !0), vi().setInt32(ii + 0, Ri, !0)
          },
          i97p: function(ii, ui) {
            throw new Error(Si(ii, ui))
          },
          qQJo: function(ii, ui) {
            console.error(Si(ii, ui))
          },
          Jv1O: function(ii) {
            si(ii)
          }
        }
      }
    }

    function Gi(ii) {
      Qi === Xi.length && Xi.push(Xi.length + 1);
      const ui = Qi;
      return Qi = Xi[ui], Xi[ui] = ii, ui
    }
    Ui.r(ei), Ui.d(ei, {
      cii: () => Ri,
      Nu: () => Wi,
      default: () => Hi,
      initSync: () => Vi,
      We: () => mi
    });
    let Ii = null;

    function vi() {
      return null !== Ii && Ii.buffer === ki.memory.buffer || (Ii = new DataView(ki.memory.buffer)), Ii
    }

    function Si(ii, ui) {
      return function(ii, ui) {
        Ti += ui, Ti >= ti && (Oi = new TextDecoder("utf-8", {
          ignoreBOM: !0,
          fatal: !0
        }), Oi.decode(), Ti = ui);
        return Oi.decode(Di().subarray(ii, ii + ui))
      }(ii >>> 0, ui)
    }
    let Pi = null;

    function Di() {
      return null !== Pi && 0 !== Pi.byteLength || (Pi = new Uint8Array(ki.memory.buffer)), Pi
    }

    function Zi(ii) {
      return Xi[ii]
    }
    let Xi = new Array(1024).fill(void 0);
    Xi.push(void 0, null, !0, !1);
    let Qi = Xi.length;

    function zi(ii) {
      return void 0 === ii || null === ii
    }

    function Yi(ii, ui) {
      const Ui = ui(4 * ii.length, 4) >>> 0,
        ei = vi();
      for (let Ri = 0; Ri < ii.length; Ri++) ei.setUint32(Ui + 4 * Ri, Gi(ii[Ri]), !0);
      return ji = ii.length, Ui
    }

    function di(ii, ui, Ui) {
      if (void 0 === Ui) {
        const Ui = qi.encode(ii),
          ei = ui(Ui.length, 1) >>> 0;
        return Di().subarray(ei, ei + Ui.length).set(Ui), ji = Ui.length, ei
      }
      let ei = ii.length,
        Ri = ui(ei, 1) >>> 0;
      const Wi = Di();
      let mi = 0;
      for (; mi < ei; mi++) {
        const ui = ii.charCodeAt(mi);
        if (ui > 127) break;
        Wi[Ri + mi] = ui
      }
      if (mi !== ei) {
        0 !== mi && (ii = ii.slice(mi)), Ri = Ui(Ri, ei, ei = mi + 3 * ii.length, 1) >>> 0;
        const ui = Di().subarray(Ri + mi, Ri + ei);
        mi += qi.encodeInto(ii, ui).written, Ri = Ui(Ri, ei, mi, 1) >>> 0
      }
      return ji = mi, Ri
    }

    function si(ii) {
      const ui = Zi(ii);
      return function(ii) {
        ii < 1028 || (Xi[ii] = Qi, Qi = ii)
      }(ii), ui
    }
    let Oi = new TextDecoder("utf-8", {
      ignoreBOM: !0,
      fatal: !0
    });
    Oi.decode();
    const ti = 2146435072;
    let Ti = 0;
    const qi = new TextEncoder;
    "encodeInto" in qi || (qi.encodeInto = function(ii, ui) {
      const Ui = qi.encode(ii);
      return ui.set(Ui), {
        read: ii.length,
        written: Ui.length
      }
    });
    let gi, ri, ki, ji = 0;

    function ni(ii, ui) {
      return ri = ii, ki = ii.exports, gi = ui, Ii = null, Pi = null, ki.zndq(), ki
    }

    function Vi(ii) {
      if (void 0 !== ki) return ki;
      void 0 !== ii && (Object.getPrototypeOf(ii) === Object.prototype ? ({
        module: ii
      } = ii) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
      const ui = li();
      ii instanceof WebAssembly.Module || (ii = new WebAssembly.Module(ii));
      return ni(new WebAssembly.Instance(ii, ui), ii)
    }
    async function Hi(ii) {
      if (void 0 !== ki) return ki;
      void 0 !== ii && (Object.getPrototypeOf(ii) === Object.prototype ? ({
        module_or_path: ii
      } = ii) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
      const ui = li();
      ("string" === typeof ii || "function" === typeof Request && ii instanceof Request || "function" === typeof URL && ii instanceof URL) && (ii = fetch(ii));
      const {
        instance: Ui,
        module: ei
      } = await async function(ii, ui) {
        if ("function" === typeof Response && ii instanceof Response) {
          if (!ii.ok) throw new Error(`failed to fetch Wasm: ${ii.status} ${ii.statusText} fetching '${ii.url}'`);
          if ("function" === typeof WebAssembly.instantiateStreaming) try {
            return await WebAssembly.instantiateStreaming(ii, ui)
          } catch (Ui) {
            if (! function(ii) {
                switch (ii) {
                  case "basic":
                  case "cors":
                  case "default":
                    return !0
                }
                return !1
              }(ii.type) || "application/wasm" === ii.headers.get("Content-Type")) throw Ui;
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", Ui)
          }
          const ei = await ii.arrayBuffer();
          return await WebAssembly.instantiate(ei, ui)
        } {
          const Ui = await WebAssembly.instantiate(ii, ui);
          return Ui instanceof WebAssembly.Instance ? {
            instance: Ui,
            module: ii
          } : Ui
        }
      }(await ii, ui);
      return ni(Ui, ei)
    }
    var Ei = Ui(3395),
      fi = Ui(10615);
    class Ni extends Error {
      stage;
      constructor(ii, ui) {
        super((0, Ei.A)(ii, ui), {
          cause: ui
        }), this.name = "BloxdAnimWasmError", this.stage = ii
      }
    }
    let yi = null,
      Ki = null;

    function ci() {
      if (Ki) throw Ki
    }
    async function oi(ii, ui, Ri) {
      ci();
      const Wi = await (yi ??= (async () => {
        let ii;
        try {
          ii = await (0, Ei.E)(new Ui.U(Ui(45309)), (0, fi.d)("bloxd_wasm_anim", "optional"))
        } catch (ui) {
          throw new Ni((0, Ei.M)(ui), ui)
        }
        try {
          await Hi({
            module_or_path: ii
          })
        } catch (ui) {
          throw new Ni("instantiate", ui)
        }
        return ei
      })(), yi.catch((() => {
        yi = null
      })), yi);
      ci();
      try {
        return Wi.cii(Object.entries(ii).flat(), [...ui.mobTypes], [...ui.vehicleTypes], [...ui.mobAiStates], [...ui.playerPoses], "builtIns" in Ri ? Ri.builtIns : void 0)
      } catch (mi) {
        const ii = new Ni("call", mi);
        throw mi instanceof WebAssembly.RuntimeError && (Ki = ii), ii
      }
    }
  },
  10615: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => mi
    });
    var ei = Ui(3395);
    const Ri = {
      bloxd_wasm: () => "7273cec2333aa5aa6a83d9b3e8a837fd0198183210cd84b1fc4fccc4ac29b3b9",
      bloxd_wasm_client: () => "64c6e5da8987777f7fc71323a390b1fef12004cbc1eeaded25bb2c1325cb0a5a",
      bloxd_wasm_workers: () => "1a3bab9ae7bb68c71e3c0754935268a6b245ebd328fea2af324f30e8f74fc0b2",
      bloxd_wasm_models: () => "930e058839bef5b3119dca1d77fce7d3d396f8d107e18cc6c55184d468b11a9e",
      bloxd_wasm_webgpu: () => "0d599a89ab41b5baada28e683a6c05b4bec0702d22b24b47a579af57d66b6639",
      bloxd_wasm_webgl: () => "66902d6ffb10d3b11604eb175f45f8ad2bc23b3e119dfeab05a79e6e332252d6",
      bloxd_wasm_webgl1: () => "397fd6225c6c62442e3f510e4fcd7936146b3ae83262e43283c4e7a6b0c3cdd3",
      bloxd_wasm_replay: () => "e603c0d6cb51791e5f75d506c5f79d16a2b2513b1f7a77d41e50f4c653b50da1",
      bloxd_wasm_recorder: () => "bf615129b4c10c8f0b091bdfea7461fac8390cafcf96c45ed5f6a149849d7020",
      bloxd_wasm_anim: () => "3177526810935da3a50e9464e9f1f723ac4d5be4530adabc25af1090bf6ac5d1",
      bloxd_wasm_textures: () => "86b24501934a25475b54d0f3eddb5db82679b1a4a08304aac8c9ed453d4d9be4",
      bloxd_wasm_shader_pack: () => "c866b4a7080533042d4fb394e4aac1c3ebbf41d90bba7ce15b0a45599858ffd3"
    };
    var Wi = Ui(7858);

    function mi(ii, ui) {
      const Ui = Object.prototype.hasOwnProperty.call(Ri, ii) ? Ri[ii]() : void 0;
      if (void 0 !== Ui) return {
        sha256: Ui,
        onMismatch: () => {
          (0, Wi.l)(ii, ui)
        },
        onReloaded: () => {
          (0, Wi.l)(ii, "reload")
        }
      };
      throw new ei.g(`${ii} has no release digest, so this build refuses it`)
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);