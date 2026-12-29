export const id = 316;
export const ids = [316];
export const modules = {
  42340: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => xh,
      f: () => nh,
      g: () => Oh,
      k: () => Vh,
      m: () => vh,
      q: () => Rh
    });
    class xh extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function Vh(hh) {
      return hh instanceof RangeError && /call stack/i.test(hh.message) || hh instanceof Error && "InternalError" === hh.name && /recursion/i.test(hh.message)
    }
    const kh = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function Oh(hh) {
      var bh;
      return hh instanceof WebAssembly.RuntimeError || hh instanceof xh || Vh(hh) && kh.test(null !== (bh = hh.stack) && void 0 !== bh ? bh : "")
    }

    function vh(hh, bh) {
      if (Oh(hh)) throw hh;
      console.error(bh, hh)
    }

    function Zh(hh, bh, Bh, Vh, kh) {
      if (bh % Vh !== 0 || bh + Bh > hh.byteLength) throw new xh(`${kh}: ${Bh} bytes at ${bh}, ${Vh}-aligned, outside ${hh.byteLength} bytes of memory`)
    }

    function Rh(hh, bh, Bh, xh, Vh) {
      return 0 === Bh ? null : (Zh(bh, Bh, xh * hh.BYTES_PER_ELEMENT, hh.BYTES_PER_ELEMENT, Vh), new hh(bh, Bh, xh))
    }

    function nh(hh, bh, Bh, xh, Vh) {
      return 0 === bh ? null : (Zh(hh, bh, Bh, xh, Vh), new DataView(hh, bh, Bh))
    }
  },
  42209: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => wB,
      f: () => Wb,
      g: () => YB,
      i: () => db,
      m: () => cb,
      o: () => zb,
      s: () => WB,
      v: () => Qb,
      w: () => Yb,
      x: () => KB,
      y: () => ZB,
      A: () => RB,
      C: () => fB,
      D: () => HB,
      G: () => iB,
      I: () => eb,
      K: () => sb,
      N: () => Sb,
      O: () => Ib,
      Q: () => Eb,
      U: () => Ab,
      V: () => Ub,
      X: () => Pb,
      Y: () => hB,
      ab: () => bB,
      bb: () => mB,
      db: () => BB,
      gb: () => xB,
      kb: () => ub,
      lb: () => rb,
      pb: () => VB,
      sb: () => kB,
      ub: () => Zb,
      wb: () => Rb,
      yb: () => nB,
      Cb: () => wb,
      Gb: () => ib,
      Jb: () => TB,
      Lb: () => Db,
      Nb: () => XB,
      Sb: () => ob,
      Rb: () => nb
    });
    var xh = Bh(805),
      Vh = Bh(429),
      kh = Bh(925),
      Oh = Bh(933),
      vh = Bh(19),
      Zh = Bh(2275),
      Rh = Bh(1604),
      nh = Bh(7463),
      oh = Bh(987),
      Wh = Bh(985),
      Th = Bh(6288),
      Hh = Bh(87),
      th = Bh(790),
      fh = Bh(810),
      Xh = Bh(981),
      Kh = Bh(34),
      mh = Bh(979),
      wh = Bh(765),
      lh = Bh(6528),
      Ch = Bh(6785),
      ih = Bh(6281),
      Yh = Bh(1020),
      Qh = Bh(1036),
      Lh = Bh(963),
      ph = Bh(974),
      dh = Bh(785),
      Ih = Bh(777),
      Jh = Bh(768),
      Sh = Bh(8393),
      ah = Bh(42217),
      Nh = Bh(1093),
      gh = Bh(42221),
      Fh = Bh(42224),
      sh = Bh(42231),
      qh = Bh(39660),
      zh = Bh(42237),
      ch = Bh(39674),
      Dh = Bh(42243);
    const jh = 64,
      eh = 5e3,
      Gh = 8,
      yh = 4,
      Ph = jh * yh,
      rh = [0, 0, 0, 255],
      Uh = [{
        rect: [-.9, .1, .8, .8],
        color: [255, 0, 0, 255]
      }, {
        rect: [.1, .1, .8, .8],
        color: [0, 255, 0, 255]
      }, {
        rect: [-.9, -.9, .8, .8],
        color: [0, 0, 255, 255]
      }, {
        rect: [.1, -.9, .8, .8],
        color: [255, 255, 0, 255]
      }, {
        rect: [-.25, -.25, .5, .5],
        color: [255, 0, 255, 255]
      }],
      Ah = 4,
      Mh = [{
        x: 16,
        y: 16,
        color: Uh[0].color
      }, {
        x: 48,
        y: 16,
        color: Uh[1].color
      }, {
        x: 16,
        y: 48,
        color: Uh[2].color
      }, {
        x: 48,
        y: 48,
        color: Uh[3].color
      }, {
        x: 28,
        y: 28,
        color: Uh[4].color
      }, {
        x: 35,
        y: 35,
        color: Uh[4].color
      }, {
        x: 0,
        y: 0,
        color: rh
      }, {
        x: 63,
        y: 63,
        color: rh
      }, {
        x: 1,
        y: 32,
        color: rh
      }, {
        x: 32,
        y: 1,
        color: rh
      }, {
        x: 32,
        y: 62,
        color: rh
      }, {
        x: 62,
        y: 32,
        color: rh
      }],
      Eh = "\n@group(0) @binding(0) var<storage, read> rects: array<vec4f>;\n\nstruct Out {\n\t@builtin(position) position: vec4f,\n\t@location(0) color: vec4f,\n}\n\n@vertex\nfn vs(@location(0) corner: vec2f, @location(1) color: vec4f, @builtin(instance_index) instance: u32) -> Out {\n\tlet rect = rects[instance];\n\tvar out: Out;\n\tout.position = vec4f(rect.xy + corner * rect.zw, 0.0, 1.0);\n\tout.color = color;\n\treturn out;\n}\n\n@fragment\nfn fs(@location(0) color: vec4f) -> @location(0) vec4f {\n\treturn color;\n}\n";
    async function uh(hh, bh) {
      const Bh = "rgba8unorm";
      hh.pushErrorScope("validation");
      const xh = hh.createShaderModule({
          code: Eh
        }),
        Vh = hh.createRenderPipeline({
          layout: "auto",
          vertex: {
            module: xh,
            entryPoint: "vs",
            buffers: [{
              arrayStride: 8,
              stepMode: "vertex",
              attributes: [{
                shaderLocation: 0,
                offset: 0,
                format: "float32x2"
              }]
            }, {
              arrayStride: 4,
              stepMode: "instance",
              attributes: [{
                shaderLocation: 1,
                offset: 0,
                format: "unorm8x4"
              }]
            }]
          },
          fragment: {
            module: xh,
            entryPoint: "fs",
            targets: [{
              format: Bh
            }]
          },
          primitive: {
            topology: "triangle-list"
          },
          multisample: {
            count: 4
          }
        }),
        kh = (bh, Bh) => {
          const xh = hh.createBuffer({
            size: Bh.byteLength,
            usage: bh | GPUBufferUsage.COPY_DST
          });
          return hh.queue.writeBuffer(xh, 0, Bh), xh
        },
        Oh = kh(GPUBufferUsage.VERTEX, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1])),
        vh = kh(GPUBufferUsage.INDEX, new Uint16Array([0, 1, 2, 2, 1, 3])),
        Zh = kh(GPUBufferUsage.VERTEX, new Uint8Array(Uh.flatMap((hh => {
          let {
            color: bh
          } = hh;
          return [...bh]
        })))),
        Rh = kh(GPUBufferUsage.STORAGE, new Float32Array(Uh.flatMap((hh => {
          let {
            rect: bh
          } = hh;
          return [...bh]
        })))),
        nh = hh.createBindGroup({
          layout: Vh.getBindGroupLayout(0),
          entries: [{
            binding: 0,
            resource: {
              buffer: Rh
            }
          }]
        }),
        oh = hh => {
          hh.setPipeline(Vh), hh.setBindGroup(0, nh), hh.setVertexBuffer(0, Oh), hh.setVertexBuffer(1, Zh), hh.setIndexBuffer(vh, "uint16")
        };
      let Wh = null;
      if (bh) {
        const bh = hh.createRenderBundleEncoder({
          colorFormats: [Bh],
          sampleCount: 4
        });
        oh(bh), bh.drawIndexedIndirect(kh(GPUBufferUsage.INDIRECT, new Uint32Array([6, Ah, 0, 0, 0])), 0), Wh = bh.finish()
      }
      const Th = [jh, jh],
        Hh = hh.createTexture({
          size: Th,
          format: Bh,
          sampleCount: 4,
          usage: GPUTextureUsage.RENDER_ATTACHMENT
        }),
        th = hh.createTexture({
          size: Th,
          format: Bh,
          usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.COPY_SRC
        }),
        fh = hh.createBuffer({
          size: Ph * jh,
          usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
        }),
        Xh = hh.createCommandEncoder(),
        Kh = Xh.beginRenderPass({
          colorAttachments: [{
            view: Hh.createView(),
            resolveTarget: th.createView(),
            clearValue: {
              r: 0,
              g: 0,
              b: 0,
              a: 1
            },
            loadOp: "clear",
            storeOp: "discard"
          }]
        });
      return oh(Kh), null === Wh ? Kh.drawIndexed(6, Ah) : (Kh.executeBundles([Wh]), oh(Kh)), Kh.drawIndexed(6, 1, 0, 0, Ah), Kh.end(), Xh.copyTextureToBuffer({
        texture: th
      }, {
        buffer: fh,
        bytesPerRow: Ph
      }, Th), hh.queue.submit([Xh.finish()]), null !== await hh.popErrorScope() ? "error" : (await fh.mapAsync(GPUMapMode.READ), new Uint8Array(fh.getMappedRange().slice(0)))
    }
    async function hb(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : eh,
        xh = null,
        Vh = !1;
      const kh = async () => {
        const Bh = await hh.requestAdapter({
          powerPreference: Ih.e
        });
        if (null === Bh) return "error";
        const kh = await Bh.requestDevice();
        if (Vh) return kh.destroy(), "timeout";
        xh = kh;
        const Oh = xh.lost.then((() => "error")),
          vh = await Promise.race([uh(xh, bh), Oh]);
        return "error" === vh ? "error" : function(hh) {
          return !(hh.length < Ph * jh) && Mh.every((bh => {
            let {
              x: Bh,
              y: xh,
              color: Vh
            } = bh;
            const kh = xh * Ph + Bh * yh;
            return Vh.every(((bh, Bh) => Math.abs(hh[kh + Bh] - bh) <= Gh))
          }))
        }(vh) ? "pass" : "misdraw"
      };
      try {
        return await (0, Nh.k)(kh(), Bh, `the old Intel draw check didn't settle in ${Bh/1e3} s`)
      } catch (vh) {
        return vh instanceof Nh.f ? (Vh = !0, "timeout") : (console.warn("The old Intel draw check failed.", vh), "error")
      } finally {
        var Oh;
        null === (Oh = xh) || void 0 === Oh || Oh.destroy()
      }
    }
    const bb = "oldIntelDrawCheck";

    function Bb() {
      try {
        return new URLSearchParams(window.location.search).has(bb)
      } catch {
        return !1
      }
    }
    async function xb(hh, bh) {
      const Bh = navigator.gpu,
        xh = void 0 === Bh ? "error" : await hb(Bh, bh);
      return hh && (0, dh.J)(xh, bh), (0, dh.i)(xh), console.info(`Old Intel draw check: ${xh}.`), xh
    }
    var Vb = Bh(42248);
    const kb = "bloxd-webgpuOffAfterLoss",
      Ob = "context:webgl",
      vb = "probe:threw";

    function Zb(hh) {
      return hh.includes("Web page caused context loss and was blocked")
    }

    function Rb(hh) {
      return /\bGL_(?:VENDOR|RENDERER) = Disabled\b/.test(hh) || hh.includes("disabled by enterprise policy or commandline switch") || hh.includes("WebGL is currently disabled")
    }

    function nb() {
      const hh = document.createElement("canvas");
      let bh = "";
      hh.addEventListener("webglcontextcreationerror", (hh => {
        bh = hh.statusMessage
      }));
      try {
        var Bh, xh;
        null === (Bh = hh.getContext("webgl")) || void 0 === Bh || null === (xh = Bh.getExtension("WEBGL_lose_context")) || void 0 === xh || xh.loseContext()
      } catch (Vh) {
        return String(Vh)
      }
      return bh
    }

    function ob(hh) {
      let bh;
      try {
        bh = hh.getContext("webgl", {
          powerPreference: Ih.e
        })
      } catch {
        bh = null
      }
      if (null === bh) return null;
      let Bh = null;
      try {
        const hh = bh.getParameter(bh.MAX_TEXTURE_SIZE);
        Bh = "number" === typeof hh && hh > 0 ? hh : null
      } catch {
        Bh = null
      }
      try {
        var xh;
        null === (xh = bh.getExtension("WEBGL_lose_context")) || void 0 === xh || xh.loseContext()
      } catch {}
      return Bh
    }
    const Wb = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]),
      Tb = "mali_valhall",
      Hb = "mali_bifrost",
      tb = "adreno_6",
      fb = new Map([
        ["intel_gen11", "gen11_low_webgl2"],
        ["intel_xe_lp", "n100_webgl2"]
      ]);
    const Xb = new Set(["nvidia_pre_turing"]),
      Kb = new Set(["intel_gen7_8"]),
      mb = new Set(["intel_gen11"]);

    function wb(hh, bh) {
      return Kb.has(bh) || "chrome_os" === hh && mb.has(bh)
    }
    const lb = 2,
      Cb = new Set(["powervr_rogue"]);

    function ib(hh, bh) {
      if ("chrome_os" !== hh) return !1;
      const Bh = bh();
      return null !== Bh && Cb.has((0, Oh.n)(Bh.vendor, Bh.renderer))
    }

    function Yb(hh) {
      return Xb.has(hh)
    }

    function Qb(hh, bh, Bh) {
      if ("android_qualcomm" === hh && bh === tb && "mobileAndroid" === Bh) return "adreno6_webgl2";
      if (!Wb.has(hh)) return null;
      if ("android_arm" === hh && bh === Hb) return "bifrost_webgl2";
      if ("chromeos_intel" === hh) return "cros_intel_webgl2";
      const xh = "windows_intel_low" === hh ? fb.get(bh) : void 0;
      return void 0 !== xh ? xh : "android_arm" === hh && bh === Tb && "mobileAndroid" !== Bh ? "webgpu_default" : "webgl_default"
    }

    function Lb(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      return Nb((() => {
        var Bh, xh, Vh, vh;
        const Zh = null !== (Bh = null === (xh = hh.info) || void 0 === xh ? void 0 : xh.vendor) && void 0 !== Bh ? Bh : "";
        return "windows" === (0, Hh.getOperatingSystem)() && "" !== Zh && "intel" !== (0, Hh.normaliseGpuVendor)(Zh) ? null : ((0, Hh.seedGpuVendor)(Zh), (0, Qh.g)() ? "webgl_default" : Qb((0, kh.g)(), function(hh, bh, Bh) {
          let xh = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          return Bh !== Hb || "" !== hh && !(0, Oh.s)(hh, Hb) ? xh && null !== Bh && (0, Oh.s)(hh, Bh) ? Bh : (0, Oh.m)(hh, bh) : Hb
        }(Zh, null !== (Vh = null === (vh = hh.info) || void 0 === vh ? void 0 : vh.architecture) && void 0 !== Vh ? Vh : "", (0, Oh.t)(), bh), fh.siteUsed))
      }))
    }

    function pb(hh) {
      return Nb((() => {
        var bh;
        let Bh = !1,
          Vh = null;
        const vh = function(hh, bh, Bh) {
          const xh = bh.architecture.toLowerCase(),
            Vh = hh => "" === xh || hh.includes(xh);
          if ("windows" !== hh || "amd" !== (0, Hh.normaliseGpuVendor)(bh.vendor) || ![...lh.e.values()].some(Vh)) return !1;
          const Oh = Bh(),
            vh = null === Oh ? void 0 : (0, kh.m)(Oh.renderer),
            Zh = void 0 === vh ? void 0 : lh.e.get(vh);
          return void 0 !== Zh && Vh(Zh)
        }(null !== (bh = (0, Hh.pageOperatingSystem)()) && void 0 !== bh ? bh : "other", hh, (() => {
          var hh;
          return Bh = !0, Vh = null !== (hh = (0, Ih.o)()) && void 0 !== hh ? hh : (0, Ih.D)(), Vh
        }));
        if ((0, lh.s)(vh, Bh ? function(hh, bh, Bh) {
            const xh = null === Bh ? "unknown" : (0, lh.h)(Bh.renderer);
            return hh || "other" === xh && null !== Bh && function(hh, bh) {
              const Bh = (0, Oh.n)(bh.vendor, bh.renderer),
                xh = (0, Oh.m)(hh.vendor, hh.architecture);
              if ("amd_gcn" === Bh && "amd_gcn" === xh) return /vega/i.test(bh.renderer);
              return "other_amd" === Bh || ("other_amd" === xh ? (0, Oh.s)("amd", Bh) : Bh === xh)
            }(bh, Bh) ? xh : "unknown"
          }(vh, hh, Vh) : "" === hh.vendor ? "unknown" : "other"), !vh) return null;
        const Zh = th.d.vega_igpu_webgpu_v1;
        return "vega_webgl2" !== Zh && xh.Eb.has(Zh) ? "vega_webgl2" : Zh
      }))
    }

    function db() {
      var hh;
      return {
        gpu: null !== (hh = navigator.gpu) && void 0 !== hh ? hh : null,
        webgl2: Dh.e,
        webgl1: () => function(hh) {
          let bh, Bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ah.d;
          try {
            bh = hh.getContext("webgl")
          } catch {
            bh = null
          }
          if (null === bh) return [Ob];
          const xh = [];
          try {
            for (const Vh of Bh.extensions) null === bh.getExtension(Vh) && xh.push(Vh);
            for (const [Vh, kh] of Object.entries(Bh.limits)) {
              const hh = bh[Vh],
                Bh = "number" === typeof hh ? bh.getParameter(hh) : null;
              ("number" !== typeof Bh || Bh < kh) && xh.push(`limit:${Vh}`)
            }
            const hh = bh.getShaderPrecisionFormat(bh.VERTEX_SHADER, bh.HIGH_FLOAT);
            (null === hh || hh.precision < Bh.vertexHighFloatBits) && xh.push("precision:vertex_high_float")
          } catch {
            xh.push(vb)
          }
          try {
            var Vh;
            null === (Vh = bh.getExtension("WEBGL_lose_context")) || void 0 === Vh || Vh.loseContext()
          } catch {}
          return xh
        }(document.createElement("canvas")),
        webgl1First: () => gb((() => ib((0, Hh.getOperatingSystem)(), Ih.D))),
        offAfterLoss: hh => gb((() => hh ? (0, mh.J)() : vh.d.isWebGpuOffAfterLoss())),
        fewWasmMemories: ph.c,
        firefox148: Lh.e,
        winOldChromium: () => Yh.n,
        oldIntelDriver: hh => gb((() => (0, wh.f)(hh))),
        intelGen9: hh => gb((() => (0, wh.u)(hh))),
        storeIntelGen9Verdict: hh => {
          Kh.e.setItem(wh.S, hh)
        },
        gpuClassWebGlArm: Lb,
        storeGpuClassVerdict: hh => {
          Kh.e.setItem(wh.P, hh)
        },
        gpuClassOnWebGl: hh => (0, Yh.b)(hh),
        webGlDefaultFamily: hh => {
          var bh;
          const Bh = (0, Oh.m)(hh.vendor, hh.architecture);
          return wb(null !== (bh = (0, Hh.pageOperatingSystem)()) && void 0 !== bh ? bh : "other", Bh) || "vega_webgl2" === pb(hh)
        },
        storeWebGlDefaultFamilyVerdict: hh => {
          Kh.e.setItem(wh._, hh);
          const bh = gb((() => {
            const bh = (0, Hh.pageOperatingSystem)();
            if ("chrome_os" !== bh && "windows" !== bh) return !1;
            const Bh = Kh.e.getItem(wh.P);
            if ("windows" === bh && !ih.d.has(Bh)) return !1;
            const xh = (0, Ih.k)();
            return (0, ih.j)({
              gpuClass: (0, kh.g)(),
              webGpuSettingOn: !0 === Kh.e.getItem(Vh.Nc),
              classVerdict: Bh,
              classVerdictOnWebGl: (0, Yh.b)(Bh),
              familyVerdictOnWebGl: hh,
              adapterFamily: null === xh ? null : (0, Oh.m)(xh.vendor, xh.architecture)
            })
          }));
          (0, ih.m)(bh)
        },
        vegaWebGpuArm: pb,
        storeOldIntelSeen: dh.e,
        oldIntelDefault: dh.B,
        oldIntelDrawCheck: xb,
        drawsIndirect: (hh, bh) => !0 !== Nb((() => bh ? yb(hh) : Gb(hh, window.location.search))),
        oldIntelPassDirect: dh.k,
        drawCheckAsked: Bb,
        override: () => {
          var hh, bh;
          const Bh = ab();
          return Jb ??= null !== (hh = null === Bh || void 0 === Bh ? void 0 : Bh.from) && void 0 !== hh ? hh : null, null !== (bh = null === Bh || void 0 === Bh ? void 0 : Bh.asked) && void 0 !== bh ? bh : null
        },
        claimed: () => {
          const hh = Fb((0, Rh.f)());
          return "webgpu" === hh && (0, Qh.g)() ? null : hh
        },
        webGpuSetting: () => {
          if ((0, Qh.g)()) return null;
          if ("setting" === (0, Wh.l)()) return !1;
          const hh = Kh.e.getItem(Vh.Nc);
          return "boolean" === typeof hh ? hh : null
        },
        heldBack: () => Yh.e,
        storeHoldbackSpared: hh => {
          Kh.e.setItem(wh.L, hh)
        },
        intelGen9OnWebGl: () => Yh.f,
        oH: () => gb((() => (0, Th.i)(Hh.featureFlags.settings.canUseShaderPacks))),
        windows: () => gb((() => "windows" === (0, Hh.getOperatingSystem)())),
        defaultCompatibility: ch.d
      }
    }

    function Ib() {
      var hh, bh;
      return null !== (hh = null === (bh = ab(!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0])) || void 0 === bh ? void 0 : bh.asked) && void 0 !== hh ? hh : null
    }
    let Jb = null;

    function Sb() {
      return Jb
    }

    function ab() {
      let hh = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if ((0, Zh.m)("render") && "webgl1" === (0, Zh.i)("renderer")) return {
        asked: "webgl1",
        from: "debug"
      };
      const bh = [
        ["url", () => new URLSearchParams(window.location.search).get(oh.b)],
        ["key", () => Kh.e.getItem(oh.d)],
        ["legacy", () => {
          const bh = localStorage.getItem(kb);
          return null !== bh && hh && localStorage.removeItem(kb), "1" === bh ? "webgl2" : null
        }]
      ];
      for (const [Bh, xh] of bh) {
        let hh = null;
        try {
          hh = Fb(xh())
        } catch {}
        if (null !== hh) return {
          asked: hh,
          from: Bh
        }
      }
      return null
    }

    function Nb(hh) {
      try {
        return hh()
      } catch {
        return null
      }
    }

    function gb(hh) {
      try {
        return hh()
      } catch {
        return !1
      }
    }

    function Fb(hh) {
      return "lite" === hh ? "webgpu" : "webgl2" === hh || "babylon" === hh ? "webgl" : null
    }

    function sb(hh) {
      return "none" === hh || "compatibility_mode" === hh
    }
    async function qb() {
      let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : db();
      const bh = await async function(hh) {
        var bh, Bh, xh, Vh, kh, vh, Zh, Rh, nh, oh;
        const Wh = Db(hh),
          {
            source: Th
          } = Wh,
          Hh = !Wh.asked,
          th = "gpu" in Wh && Wh.heldBack;
        let fh = {};
        const Xh = function(hh) {
          let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          return th && !sb(hh) ? {
            reason: "webgl_holdback",
            adapter: null,
            source: Th
          } : {
            reason: hh,
            adapter: bh,
            source: Th,
            ...fh
          }
        };
        if (!("gpu" in Wh)) return Xh(Wh.refused);
        let Kh;
        try {
          Kh = await (0, Nh.k)((0, Jh.o)(Wh.gpu, {
            compatibility: cb(hh, Wh)
          }), lB, `requestAdapter didn't settle in ${lB/1e3} s`)
        } catch {
          return Xh("adapter_error")
        }
        if ("string" === typeof Kh) return Xh(Kh);
        const {
          adapter: mh,
          compatibility: wh
        } = Kh;
        wh && (fh = {
          featureLevel: "compatibility"
        });
        const lh = (0, Jh.e)(mh);
        if ((0, Jh.i)(mh)) return Xh("software_adapter", lh);
        const Ch = hh.windows() && Yb((0, Oh.m)(lh.vendor, lh.architecture));
        if (hh.storeHoldbackSpared(Ch), th && !Ch) return Xh("webgl_holdback");
        const ih = hh.intelGen9(mh);
        hh.storeIntelGen9Verdict(ih);
        const Yh = ih ? null : hh.gpuClassWebGlArm(mh, wh);
        hh.storeGpuClassVerdict(null !== Yh && void 0 !== Yh && Yh);
        const Qh = hh.webGlDefaultFamily(lh);
        hh.storeWebGlDefaultFamilyVerdict(Qh);
        const Lh = hh.oldIntelDriver(mh);
        null === (bh = hh.storeOldIntelSeen) || void 0 === bh || bh.call(hh, Lh);
        const ph = Hh && Lh ? null !== (Bh = null === (xh = hh.oldIntelDefault) || void 0 === xh ? void 0 : xh.call(hh)) && void 0 !== Bh ? Bh : "webgl2" : null,
          Ih = null === ph ? null : (0, dh.s)(ph);
        if (null !== Ih) return Xh(Ih, lh);
        const Sh = Xh(null !== (Vh = zb(Th, {
            intelGen9: ih,
            webGlArm: Yh,
            webGlDefaultFamily: Qh
          }, hh)) && void 0 !== Vh ? Vh : wh ? "compatibility_mode" : "none", lh),
          ah = sb(Sh.reason),
          gh = ah && null !== (kh = null === (vh = hh.vegaWebGpuArm) || void 0 === vh ? void 0 : vh.call(hh, lh)) && void 0 !== kh ? kh : null,
          Fh = null === gh || "vega_webgl2" === gh ? Sh : {
            ...Sh,
            vegaArm: gh
          },
          sh = {
            backend: "webgpu",
            ...Fh
          },
          qh = !ah || "check" !== ph && "passed" !== ph ? null : null === (Zh = null === (Rh = hh.drawsIndirect) || void 0 === Rh ? void 0 : Rh.call(hh, sh, !0)) || void 0 === Zh || Zh,
          zh = "passed" === ph && !0 === qh && !0 === (null === (nh = hh.oldIntelPassDirect) || void 0 === nh ? void 0 : nh.call(hh)),
          ch = ah && ("check" === ph || zh);
        if (ah && (ch || !0 === (null === (oh = hh.drawCheckAsked) || void 0 === oh ? void 0 : oh.call(hh)))) {
          var Dh, jh, eh, Gh;
          const bh = null === (Dh = ch ? qh : null === (jh = hh.drawsIndirect) || void 0 === jh ? void 0 : jh.call(hh, sh, !1)) || void 0 === Dh || Dh;
          if ("pass" !== (null !== (eh = await (null === (Gh = hh.oldIntelDrawCheck) || void 0 === Gh ? void 0 : Gh.call(hh, ch, bh))) && void 0 !== eh ? eh : "error")) return Xh("old_intel_selftest", lh)
        }
        return Fh
      }(hh).finally(dh.F);
      if (sb(bh.reason)) return {
        backend: "webgpu",
        ...bh
      };
      const Bh = "webgl1" === hh.override(),
        xh = "not_requested" === bh.reason && ("override" === bh.source || "claim" === bh.source),
        Vh = !Bh && !xh && hh.webgl1First();
      if (!Bh && !Vh && hh.webgl2()) return {
        backend: "webgl",
        ...bh
      };
      const kh = hh.webgl1();
      return 0 === kh.length ? {
        backend: "webgl1",
        ...bh
      } : Vh && hh.webgl2() ? {
        backend: "webgl",
        ...bh
      } : {
        missing: kh
      }
    }

    function zb(hh, bh, Bh) {
      let {
        intelGen9: xh,
        webGlArm: Vh,
        webGlDefaultFamily: kh
      } = bh;
      return "default" !== hh ? null : xh && Bh.intelGen9OnWebGl() ? "intel_gen9" : null !== Vh && Bh.gpuClassOnWebGl(Vh) ? "gpu_class_webgl" : kh ? "gpu_wasm_arm" : null
    }

    function cb(hh, bh) {
      let {
        source: Bh
      } = bh;
      return "pack" === Bh || "claim" === Bh ? void 0 : (0, ch.j)(Bh, hh.defaultCompatibility)
    }

    function Db(hh) {
      const bh = hh.override(),
        Bh = hh.webGpuSetting(),
        xh = null === bh && !0 !== Bh && hh.oH(),
        Vh = null !== bh || null !== Bh || xh ? null : hh.claimed(),
        kh = null !== bh ? "override" : !0 === Bh ? "setting" : xh ? "pack" : !1 === Bh ? "setting" : null !== Vh ? "claim" : "default",
        Oh = function(hh) {
          return "override" === hh || "setting" === hh
        }(kh);
      if ("webgl" === bh || "webgl1" === bh || "webgl" === Vh || "setting" === kh && !1 === Bh) return {
        source: kh,
        asked: Oh,
        refused: "not_requested"
      };
      if (!hh.gpu) return {
        source: kh,
        asked: Oh,
        refused: "no_webgpu_api"
      };
      const vh = "default" === kh && hh.heldBack();
      if (vh && !hh.windows()) return {
        source: kh,
        asked: Oh,
        refused: "webgl_holdback"
      };
      const Zh = Oh ? null : function(hh, bh) {
        if (hh.offAfterLoss("pack" === bh)) return "off_after_loss";
        if (hh.fewWasmMemories()) return "few_wasm_memories";
        if (hh.firefox148()) return "firefox_148";
        return "default" === bh && hh.winOldChromium() ? "win_old_chromium" : null
      }(hh, kh);
      return null !== Zh ? {
        source: kh,
        asked: Oh,
        refused: vh ? "webgl_holdback" : Zh
      } : {
        source: kh,
        asked: Oh,
        heldBack: vh,
        gpu: hh.gpu
      }
    }
    let jb = !1;
    async function eb(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : db();
      if (null === hh) return null;
      const Bh = await qb(bh);
      jb = !("missing" in Bh) && "webgpu" === Bh.backend && "claim" === Bh.source, (0, Ch.i)(!("missing" in Bh) && "webgpu" === Bh.backend);
      const xh = (0, Ih.o)();
      return "missing" in Bh || "webgpu" === Bh.backend ? (0, lh.x)() : null !== xh && (0, lh.r)(xh.renderer), "missing" in Bh ? Bh : {
        ...Bh,
        load: hh[Bh.backend]
      }
    }

    function Gb(hh, bh, Bh) {
      var xh;
      return "webgpu" === hh.backend && (null !== (xh = vB(hh, bh, "indirectDraws", "off", "on")) && void 0 !== xh ? xh : yb(hh, Bh))
    }

    function yb(hh, bh) {
      return "vega_webgpu_no_indirect" === hh.vegaArm || (!(null === hh.adapter || !(0, wh.B)(hh.adapter, bh) || "gen9_no_indirect" !== th.d.intel_gen9_indirect_v1) || (!(null === hh.adapter || !(0, wh.y)(hh.adapter, bh)) || null))
    }
    async function Pb(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : db().gpu,
        xh = arguments.length > 3 ? arguments[3] : void 0;
      const Vh = Gb(hh, bh, xh);
      if (null !== Vh) return Vh;
      if (null === Bh) return !1;
      try {
        var kh;
        const hh = await (0, Nh.k)(Bh.requestAdapter({
          powerPreference: "low-power"
        }).then((async hh => (null !== hh && await (0, Jh.h)(hh), hh))), lB, `the low-power requestAdapter didn't settle in ${lB/1e3} s`);
        return (0, wh.y)(null !== (kh = null === hh || void 0 === hh ? void 0 : hh.info) && void 0 !== kh ? kh : {}, xh)
      } catch (Oh) {
        return Oh instanceof Nh.f
      }
    }

    function rb(hh, bh, Bh) {
      let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Hh.pageOperatingSystem)();
      if ("webgpu" !== hh.backend) return !1;
      const Vh = vB(hh, bh, "terrainFetch", "texture", "storage");
      return null !== Vh ? Vh : null !== hh.adapter && ((0, wh.p)(hh.adapter, Bh) || (0, wh.m)(hh.adapter, xh))
    }

    function Ub(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, Hh.pageOperatingSystem)();
      if ("webgpu" !== hh.backend) return !1;
      const xh = vB(hh, bh, "terrainSlots", "offset", "instance");
      return null !== xh ? xh : null !== hh.adapter && null !== Bh && (0, wh.i)(hh.adapter, Bh)
    }

    function Ab(hh, bh) {
      if ("webgpu" !== hh.backend) return !1;
      const Bh = vB(hh, bh, "skyOrder", "early", "last");
      return null !== Bh ? Bh : null !== hh.adapter && (0, Oh.m)(hh.adapter.vendor, hh.adapter.architecture) === Tb
    }
    const Mb = new Set(["android", "chrome_os", "linux"]);

    function Eb(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, Hh.pageOperatingSystem)();
      if ("webgpu" !== hh.backend) return !1;
      const xh = vB(hh, bh, "uploadCopies", "off", "on");
      return null !== xh ? xh : !("compatibility_mode" !== hh.reason || null === Bh || !Mb.has(Bh)) || null !== hh.adapter && "powervr_rogue" === (0, Oh.m)(hh.adapter.vendor, hh.adapter.architecture)
    }

    function ub(hh, bh, Bh) {
      if ("webgpu" !== hh.backend) return !1;
      const xh = vB(hh, bh, "sceneDepth", "off", "on");
      return null !== xh ? xh : null !== hh.adapter && (0, wh.q)(hh.adapter, Bh)
    }

    function hB(hh, bh) {
      return "webgl" === hh.backend || "webgl1" === hh.backend ? vB(hh, bh, "instancedTerrain", "1", "0") : null
    }

    function bB(hh, bh, Bh) {
      var xh;
      return "webgl" !== hh.backend ? null : null !== (xh = vB(hh, bh, "lifeformFold", "1", "0")) && void 0 !== xh ? xh : !Bh && null
    }

    function BB(hh, bh) {
      if ("webgl" === hh.backend) {
        var Bh;
        const xh = !0 === vB(hh, bh, "glFenceTrim", "on", "off"),
          Vh = !0 === vB(hh, bh, "constantArrays", "on", "off"),
          kh = null !== (Bh = vB(hh, bh, "particleRecords", "inst", "tex")) && void 0 !== Bh ? Bh : "inst" === th.d.infernal_records_inst_v1;
        return (xh ? zh.i : 0) | (Vh ? zh.e : 0) | (kh ? zh.k : 0)
      }
      if ("webgpu" === hh.backend) {
        return (!0 === vB(hh, bh, "gpuWorkDoneTrim", "on", "off") ? zh.j : 0) | ("vega_webgpu_pacing" === hh.vegaArm ? zh.o : 0)
      }
      return 0
    }

    function xB(hh, bh) {
      if ("webgl1" !== hh.backend) return 0;
      const Bh = vB(hh, bh, "slowLinks", "on", "off");
      return null === Bh ? 0 : Bh ? zh.v : zh.r
    }

    function VB(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, Hh.pageOperatingSystem)();
      if ("webgl" !== hh.backend) return 0;
      const xh = vB(hh, bh, "vaoPool", "1", "0");
      if (!(null !== xh && void 0 !== xh ? xh : "ios" === Bh)) return 0;
      const Vh = !0 === vB(hh, bh, "vaoPoolSize", "256", "64");
      return zh.y | (Vh ? zh.w : 0)
    }

    function kB(hh, bh) {
      return "webgpu" !== hh.backend || bh && (null === hh.adapter || !(0, mh.L)(hh.adapter))
    }

    function OB(hh, bh, Bh, xh) {
      const Vh = new URLSearchParams(bh).get(Bh),
        kh = null !== Vh && void 0 !== Vh ? Vh : null === hh ? null : (0, Rh.d)(Bh);
      return null !== kh && xh(kh) ? (jb ||= null === Vh && "webgpu" === (null === hh || void 0 === hh ? void 0 : hh.backend), kh) : null
    }

    function vB(hh, bh, Bh, xh, Vh) {
      const kh = OB(hh, bh, Bh, (hh => hh === xh || hh === Vh));
      return null === kh ? null : kh === xh
    }

    function ZB(hh) {
      return null !== hh && "missing" in hh
    }

    function RB(hh) {
      return 1 === hh.missing.length && hh.missing[0] === Ob
    }

    function nB(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !TB(),
        Bh = arguments.length > 2 ? arguments[2] : void 0;
      return bh ? function(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vh.d,
          Bh = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const xh = "start_failed" === hh || "pipeline_failed" === hh,
            Vh = (0, Vb.h)(hh, Bh),
            kh = bh.turnOffWebGpuAfterDeviceLoss(xh ? "visible" : (0, mh.n)((0, Xh.e)()), xh, Vh);
          return jb && (0, Rh.q)("webgpuLoss"), bh.isWebGpuOffAfterLoss() && "webgpu" === Fb(Kh.e.getItem(oh.d)) && Kh.e.removeItem(oh.d), (0, Zh.m)("webgpuloss") && (0, nh.d)((bh => {
            var Bh;
            bh.noteWebGpuLoss(kh ? hh : `${hh}, which nothing kept`, null !== (Bh = Vh.message) && void 0 !== Bh ? Bh : null)
          })), kh
        } catch {
          return !1
        }
      }(hh, vh.d, Bh) ? null : "neither storage nor the address keeps WebGPU off" : "the URL asks for WebGPU"
    }
    const oB = "framePacing";

    function WB(hh, bh) {
      const Bh = OB("webgpu" === (null === bh || void 0 === bh ? void 0 : bh.backend) ? bh : null, hh, oB, (hh => /^\d{1,9}$/.test(hh)));
      return null !== Bh ? Number(Bh) : "webgpu" === (null === bh || void 0 === bh ? void 0 : bh.backend) && "vega_webgpu_pacing" === bh.vegaArm ? lb : void 0
    }

    function TB() {
      let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
      try {
        return "webgpu" === Fb(new URLSearchParams(hh).get(oh.b))
      } catch {
        return !1
      }
    }

    function HB(hh) {
      return !!fB(hh) || hh instanceof Error && !(hh instanceof WebAssembly.RuntimeError) && hh.message.startsWith(`${Sh.G.RenderSurfaceUnusable}:`)
    }
    const tB = /^GPU(?:CommandEncoder\.(?:beginRenderPass|beginComputePass|finish)|RenderBundleEncoder\.finish|Texture\.createView): Unable to /;

    function fB(hh) {
      const bh = hh instanceof gh.d ? hh.trap : hh,
        {
          name: Bh,
          message: xh
        } = null !== bh && void 0 !== bh ? bh : {};
      return "InvalidStateError" === Bh && "string" === typeof xh && (xh.startsWith("GPUDevice.") || tB.test(xh))
    }

    function XB(hh, bh) {
      return hh === wB ? HB(bh) ? "start_failed" : null : fB(bh) ? "frames_refused" : null
    }

    function KB(hh) {
      const bh = hh;
      return "function" === typeof bh.XE && "function" === typeof bh.f6 ? bh : null
    }

    function mB(hh) {
      return "function" === typeof hh.qH ? hh : null
    }
    const wB = "openRenderer";
    const lB = 5e3,
      CB = 15e3;
    async function iB(hh, bh, Bh, xh, Vh, kh) {
      const Oh = () => (0, Nh.k)(function(hh, bh, Bh, xh, Vh, kh) {
          const Oh = (0, gh.f)(hh, bh, (() => hh.qH(Bh, xh, Vh, kh.indirectHangs, kh.storagePullBreaks, kh.splitPassBreaks, kh.earlySky, kh.instancedTerrain, kh.cellLight, kh.framesAhead, kh.webGpuRestores, kh.bufferCopiesCrash, kh.khrWarmLinks, kh.heldFrames, kh.lifeformFold, kh.underwaterTwins, kh.iosWebKit15, kh.firstInstanceBreaks, kh.ios15SerialLinks))),
            {
              firstVertex: vh
            } = kh,
            Zh = void 0 !== hh.mbh;
          return void 0 !== vh || Zh ? Oh.then((hh => (void 0 !== vh && (0, sh.d)(Bh, vh), Zh && (0, qh.b)(Bh), hh))) : Oh
        }(hh, bh, Bh, xh, Vh, kh), CB, `${Sh.G.RenderSurfaceUnusable}: the renderer didn't open in ${CB/1e3} s`, QB),
        vh = new Fh.h(Bh);
      try {
        return await Oh()
      } catch (Zh) {
        if (!(0, Fh.k)(Zh)) throw Zh;
        const hh = await vh.waitForRestore();
        if ("restored" !== hh) throw Zh.message += "not_restored" === hh ? `; not restored in ${Fh.e/1e3} s` : "; no loss event", Zh;
        return console.info("[bloxd-wasm-client] the WebGL context was handed over lost and the browser restored it: opening again"), await Oh()
      } finally {
        vh.stop()
      }
    }
    async function YB(hh, bh, Bh, xh, Vh, kh) {
      if ("function" !== typeof hh.Jhh) throw new Error("this core has no set_renderer");
      const Oh = await iB(bh, wB, Bh, Vh, xh, kh);
      try {
        hh.Jhh(Oh)
      } catch (vh) {
        throw QB(Oh), vh
      }
    }

    function QB(hh) {
      try {
        hh.free()
      } catch {}
    }
  },
  42390: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => xh,
      f: () => Xh,
      h: () => th,
      j: () => fh,
      m: () => Wh,
      n: () => Th,
      q: () => nh,
      u: () => oh,
      w: () => Hh
    });
    class xh extends Error {
      constructor(hh) {
        super(`the join's code did not load: ${hh instanceof Error?hh.message:String(hh)}`, {
          cause: hh
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === hh || void 0 === hh ? void 0 : hh.request
      }
    }
    let Vh = null,
      kh = null,
      Oh = null;
    const vh = [];
    let Zh = null;

    function Rh(hh, bh) {
      try {
        hh(bh)
      } catch (Bh) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", Bh)
      }
    }

    function nh() {
      return Zh
    }

    function oh(hh) {
      null === Zh ? vh.push(hh) : Rh(hh, Zh)
    }

    function Wh(hh) {
      return Vh ??= Promise.all([Bh.e(102), Bh.e(139), Bh.e(227), Bh.e(106), Bh.e(265), Bh.e(308), Bh.e(166), Bh.e(291), Bh.e(136), Bh.e(347), Bh.e(348), Bh.e(312), Bh.e(111), Bh.e(113), Bh.e(290), Bh.e(170), Bh.e(269), Bh.e(60), Bh.e(127), Bh.e(349), Bh.e(335), Bh.e(322), Bh.e(307), Bh.e(82)]).then((() => Bh(45768))).then((bh => {
        bh.loadAudio(hh), Zh = bh;
        for (const hh of vh.splice(0)) Rh(hh, bh);
        return bh
      })).catch((hh => {
        throw Vh = null, hh
      })), Vh
    }
    async function Th(hh, bh) {
      try {
        const Bh = await Wh(hh);
        await Bh.loadClientGame(bh)
      } catch (Bh) {
        throw new xh(Bh)
      }
    }

    function Hh(hh, bh) {
      kh = {
        running: hh,
        shell: bh
      }
    }

    function th() {
      return Oh
    }
    async function fh(hh) {
      const bh = kh;
      if ((null === bh || void 0 === bh ? void 0 : bh.running) !== hh) throw new Error("the core's session has ended");
      const Bh = await Wh(bh.shell.audio).catch((hh => {
        throw new xh(hh)
      }));
      if (null !== Oh) return Oh;
      if (kh !== bh || hh.isStopped) throw new Error("the core stopped while the game code loaded");
      if (Oh = Bh.startGameHost(hh, bh.shell), null === Oh) throw new Error("the core's shared tables didn't read, so the game can't start");
      return Oh
    }

    function Xh() {
      null !== Oh && (null !== Zh ? Zh.endGameHost(Oh) : Oh.closeGame()), Oh = null, kh = null
    }
  },
  42217: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => xh
    });
    const xh = {
      extensions: ["ANGLE_instanced_arrays", "OES_vertex_array_object", "OES_element_index_uint", "OES_standard_derivatives"],
      limits: {
        MAX_VERTEX_ATTRIBS: 16,
        MAX_TEXTURE_SIZE: 2048,
        MAX_TEXTURE_IMAGE_UNITS: 8,
        MAX_VARYING_VECTORS: 8,
        MAX_VERTEX_UNIFORM_VECTORS: 128,
        MAX_FRAGMENT_UNIFORM_VECTORS: 34
      },
      vertexHighFloatBits: 23
    }
  },
  42254: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => th,
      f: () => Xh,
      g: () => vh
    });
    var xh = Bh(8124),
      Vh = Bh(6290),
      kh = Bh(1052),
      Oh = Bh(6304);

    function vh() {
      return (0, Vh.h)() || (0, Oh.shaderPackPresetV2ArmLowAppliesOnGl)() || (0, kh.g)() ? "low" : "classic"
    }
    const Zh = {
        classic: 0,
        low: 1
      },
      Rh = 0,
      nh = 1,
      oh = 2,
      Wh = 3,
      Th = {
        [nh]: "another build's",
        [oh]: "altered",
        [Wh]: "not a look's file"
      },
      Hh = {};

    function th(hh) {
      const bh = Hh[hh] ??= ("low" === hh ? Bh.e(46).then((() => Bh.t(45700, 17))) : Bh.e(45).then((() => Bh.t(45709, 17)))).then((hh => {
        let {
          default: bh
        } = hh;
        return bh
      }));
      return bh.catch((() => {
        Hh[hh] === bh && delete Hh[hh]
      })), bh
    }
    class fh {
      constructor(hh) {
        this.module = hh, this.loading = {}
      }
      Jm() {
        return this.module.Jm()
      }
      loaded(hh) {
        return this.module.Xbh(Zh[hh])
      }
      ensure(hh) {
        if (this.loaded(hh)) return Promise.resolve();
        const bh = this.loading[hh] ??= th(hh).then((bh => {
          var Bh;
          const Vh = this.module.Kbh(Zh[hh], bh);
          if (Vh !== Rh) throw Vh === oh && (0, xh.j)("bloxd_wasm_webgl", "optional"), new Error(`WebGL2's ${hh} look's file was refused (${null!==(Bh=Th[Vh])&&void 0!==Bh?Bh:Vh})`)
        }));
        return bh.catch((() => {
          this.loading[hh] === bh && delete this.loading[hh]
        })), bh
      }
    }

    function Xh(hh) {
      const bh = hh;
      return "function" !== typeof bh.Kbh || "function" !== typeof bh.Xbh ? null : new fh(bh)
    }
  },
  42258: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Zh,
      e: () => nh,
      h: () => Rh
    });
    var xh = Bh(1609),
      Vh = Bh(979);
    const kh = "wasmNoContextWaited",
      Oh = "wasmNoContextBlockedAt",
      vh = Vh.d + 1e4;

    function Zh(hh, bh) {
      return hh && (0, xh.e)(Oh, bh, xh.d), (0, xh.e)(kh, bh, xh.d) ? "full" : hh && Rh(bh) > 0 ? "blockLeft" : null
    }

    function Rh(hh) {
      var bh;
      const Bh = Number(null !== (bh = (0, xh.p)((0, xh.x)(), Oh)) && void 0 !== bh ? bh : NaN) + vh - hh;
      return Bh > 0 && Bh <= vh ? Bh : 0
    }

    function nh() {
      try {
        var hh;
        null === (hh = (0, xh.x)()) || void 0 === hh || hh.removeItem(Oh)
      } catch {}
    }
  },
  42237: (hh, bh, Bh) => {
    Bh.d(bh, {
      C: () => mh,
      F: () => Kh,
      e: () => nh,
      i: () => Zh,
      j: () => Rh,
      k: () => Hh,
      n: () => Xh,
      o: () => Th,
      r: () => fh,
      v: () => th,
      w: () => Wh,
      y: () => oh
    });
    var xh = Bh(6341),
      Vh = Bh(790),
      kh = Bh(87);
    const Oh = 1,
      vh = 3,
      Zh = 4,
      Rh = 8,
      nh = 16,
      oh = 32,
      Wh = 64,
      Th = 128,
      Hh = 512,
      th = 256,
      fh = 1024,
      Xh = 2048;

    function Kh(hh, bh) {
      return 0 === bh ? hh : (null !== hh && void 0 !== hh ? hh : 0) | bh
    }

    function mh(hh) {
      var bh;
      const Bh = (0, kh.pageOperatingSystem)();
      return null !== (bh = function(hh, bh, Bh, xh) {
        return (Bh ? xh : "android" === bh) && "webgl" === hh ? Oh : void 0
      }(hh, Bh, (0, kh.isMobileApp)(), (0, xh.c)())) && void 0 !== bh ? bh : function(hh, bh, Bh) {
        return "windows" !== bh || "webgl" !== hh && "webgpu" !== hh || "capped" !== Bh ? void 0 : vh
      }(hh, Bh, Vh.d.cpu_warm_links_v1)
    }
  },
  42200: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Wb,
      d: () => kb,
      f: () => Kb,
      i: () => Bb,
      k: () => wb,
      l: () => fb,
      n: () => bb,
      r: () => Vb,
      u: () => uh,
      y: () => Zb,
      A: () => nb,
      B: () => db,
      F: () => Ib,
      G: () => pb,
      K: () => tb,
      N: () => Ob,
      R: () => Tb,
      V: () => Sb,
      Y: () => Jb,
      Z: () => Hb,
      $: () => lb,
      bb: () => Xb,
      fb: () => ob,
      jb: () => ab
    });
    var xh = Bh(119),
      Vh = Bh(19),
      kh = Bh(7045),
      Oh = Bh(87),
      vh = Bh(777),
      Zh = Bh(6364),
      Rh = Bh(2516),
      nh = Bh(7345),
      oh = Bh(981),
      Wh = Bh(979),
      Th = Bh(34),
      Hh = Bh(2513),
      th = Bh(974),
      fh = Bh(42209),
      Xh = Bh(42254),
      Kh = Bh(42258),
      mh = Bh(42231),
      wh = Bh(42262),
      lh = Bh(42237),
      Ch = Bh(790),
      ih = Bh(42294);
    const Yh = 1,
      Qh = new Set(["intel_gen7_8", "intel_gen9"]),
      Lh = new Set(["intel_gen11", "intel_xe_lp", "other_intel"]),
      ph = Qh;

    function dh(hh, bh, Bh) {
      return "webgl" === hh && "windows" === bh ? Bh() : null
    }

    function Ih(hh) {
      return function(hh, bh, Bh, xh) {
        const Vh = dh(hh, bh, xh);
        if (null !== Vh) return Qh.has(Vh) || Lh.has(Vh) && "capped" === Bh ? Yh : void 0
      }(hh.backend, (0, Oh.pageOperatingSystem)(), Ch.d.khr_warm_links_v1, (() => (0, ih.e)(hh)))
    }

    function Jh(hh, bh, Bh) {
      const xh = dh(hh, bh, Bh);
      return null !== xh && Lh.has(xh)
    }

    function Sh(hh) {
      const {
        khr_warm_links_v1: bh,
        khr_later_links_v1: Bh
      } = Ch.d;
      return xh = hh.backend, Vh = (0, Oh.pageOperatingSystem)(), kh = Bh, vh = () => (0, ih.e)(hh), "capped" === bh && "side_by_side" === kh && Jh(xh, Vh, vh) ? lh.n : 0;
      var xh, Vh, kh, vh
    }

    function ah(hh) {
      return function(hh, bh, Bh) {
        if ("android" === bh) return !1;
        const xh = dh(hh, bh, Bh);
        return (null === xh || !ph.has(xh)) && void 0
      }(hh.backend, (0, Oh.pageOperatingSystem)(), (() => (0, ih.e)(hh)))
    }
    var Nh = Bh(42298),
      gh = (Bh(42348), Bh(42500)),
      Fh = Bh(925),
      sh = Bh(933),
      qh = Bh(810),
      zh = Bh(865);
    const ch = new Set(["windows", "macos", "chrome_os"]);

    function Dh() {
      const hh = (0, Oh.getOperatingSystem)();
      if ((0, Oh.isWebKit)()) return {
        vendor: "apple",
        family: "apple",
        gpuClass: "ios" === hh ? "ios" : "other",
        os: hh
      };
      if (!(0, Oh.isBlink)() || !ch.has(hh)) return null;
      const bh = (0, vh.A)();
      if (!bh || "none" !== (0, zh.e)(bh)) return null;
      const Bh = (0, sh.n)(bh.vendor, bh.renderer),
        xh = (0, Fh.p)("");
      return "unknown" === Bh || "other" === Bh || null === xh ? null : {
        vendor: (0, Oh.normaliseGpuVendor)(bh.vendor),
        family: Bh,
        gpuClass: xh,
        os: hh
      }
    }

    function jh() {
      let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          ...(0, fh.i)(),
          override: () => (0, fh.O)(!1)
        },
        bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Dh;
      try {
        const Bh = bh();
        if (null === Bh) return !1;
        const xh = (0, fh.Lb)(hh);
        if (!("gpu" in xh) || xh.heldBack && (!hh.windows() || !(0, fh.w)(Bh.family))) return !1;
        if ("windows" === Bh.os && "qualcomm" === Bh.vendor && void 0 === (0, fh.m)(hh, xh)) return !1;
        const Vh = "windows" === Bh.os && "intel_gen9" === Bh.family,
          kh = {
            intelGen9: Vh,
            webGlArm: Vh ? null : (0, fh.v)(Bh.gpuClass, Bh.family, qh.siteUsed),
            webGlDefaultFamily: (0, fh.Cb)(Bh.os, Bh.family)
          };
        return null === (0, fh.o)(xh.source, kh, hh)
      } catch (Bh) {
        return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", Bh), !1
      }
    }
    var eh = Bh(42318),
      Gh = Bh(2218),
      yh = Bh(1018);

    function Ph(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      switch (hh) {
        case "override":
          return `override:${null!==bh&&void 0!==bh?bh:"unknown"}`;
        case "setting":
          return `setting:${(0,yh.i)(!1,Bh)}`;
        case "claim":
          return "claim:diag";
        case "pack":
        case "default":
          return hh;
        default:
          return hh
      }
    }
    var rh = Bh(42243);
    const Uh = "wasmJoinBuild";
    let Ah = null,
      Mh = null,
      Eh = null;

    function uh(hh) {
      Eh = hh
    }
    let hb = !1;

    function bb() {
      hb = !0
    }

    function Bb() {
      return hb
    }
    let xb = !1;

    function Vb() {
      xb = !0
    }

    function kb() {
      return xb
    }

    function Ob() {
      return Eh
    }
    let vb = null;

    function Zb(hh) {
      vb = hh, (0, oh.b)(hh), Hh.e.noteOpened()
    }
    const Rb = "wasmClientRenderLost";

    function nb() {
      Th.g.setItem(Rb, !0)
    }

    function ob() {
      return !0 === Th.g.getItem(Rb)
    }

    function Wb() {
      vb = null
    }

    function Tb() {
      return vb
    }

    function Hb() {
      if (null === Ah) {
        Th.e.removeItem("wasmLastPick"), Th.e.removeItem("wasmGuessVerdict");
        try {
          localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
        } catch {}(0, oh.i)(), Ah = (0, th.m)().then((() => (0, fh.I)(Nh.i))).then((hh => (Hh.e.notePick(hh, (0, Oh.pageOperatingSystem)()), function(hh) {
          if (null !== hh && !("missing" in hh) && "not_requested" === hh.reason) try {
            (0, Gh.h)({
              id: "device.webgpu_not_requested",
              value: Ph(hh.source, (0, fh.N)())
            })
          } catch (bh) {
            console.error("Failed to report device.webgpu_not_requested", bh)
          }
        }(hh), Bh.e(356).then((() => Bh(45694))).then((hh => {
          let {
            scheduleWebGpuOffReset: bh
          } = hh;
          bh()
        }), (hh => {
          console.warn("The WebGPU setting's off reset didn't load", hh)
        })), null === hh || (0, fh.y)(hh) && (0, fh.A)(hh) || (0, Kh.e)(), null === hh || (0, fh.y)(hh) || (Mh = gh.e[hh.backend], (0, nh.n)(hh), Vh.d.followGameGpu("webgpu" === hh.backend ? hh.adapter : null), "webgpu" === hh.backend && (0, eh.g)()), hh)))
      }
      return Ah
    }

    function tb() {
      return Mh
    }

    function fb(hh) {
      return hh ? hh.load() : Promise.resolve().then((function() {
        var hh = new Error("Cannot find module '@bloxd/wasm/client'");
        throw hh.code = "MODULE_NOT_FOUND", hh
      })).then((hh => hh.bloxdWasmClient))
    }

    function Xb(hh) {
      Th.e.setItem(Uh, hh)
    }

    function Kb() {
      return null !== Th.e.getItem(Uh)
    }

    function mb(hh, bh) {
      const Bh = Th.e.getItem(Uh);
      return null === Bh ? function(hh) {
        if (!1 === (0, vh.w)()) return "webgl1";
        if (void 0 !== (0, xh.c)(hh, "webgpu") && jh()) return "webgpu";
        return function() {
          try {
            return (0, fh.Gb)((0, Oh.getOperatingSystem)(), vh.o)
          } catch (hh) {
            return console.warn("[bloxd-wasm-client] the WebGL1 guess failed: guessing WebGL2", hh), !1
          }
        }() ? "webgl1" : "webgl"
      }(hh) : "none" === Bh ? null : "string" === typeof Bh && void 0 !== (0, xh.c)(hh, Bh) ? Bh : (bh && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(Bh)}, is none of this client's: guessing WebGL2's`), "webgl")
    }
    async function wb() {
      if (null === Nh.i) return fb(null);
      const hh = mb(Nh.i, !0);
      return "webgl" === hh && (0, Xh.b)((0, Xh.g)()).catch((() => {})), null === hh ? null : Nh.i[hh]()
    }

    function lb() {
      if (null !== Ah || null === Nh.i) return;
      const hh = mb(Nh.i, !1);
      ("webgl" === hh || "webgpu" === hh && (0, vh.s)()) && (0, rh.c)()
    }
    let Cb = null,
      ib = null,
      Yb = !1,
      Qb = null,
      Lb = null;

    function pb() {
      return Cb ??= Hb().then((async hh => {
        const bh = null !== hh && !(0, fh.y)(hh),
          Bh = bh ? Ih(hh) : void 0,
          xh = bh && (0, Rh.e)(),
          Vh = {
            indirectHangs: bh && await (0, fh.X)(hh, window.location.search),
            storagePullBreaks: bh && (0, fh.lb)(hh, window.location.search),
            firstInstanceBreaks: bh && (0, fh.V)(hh, window.location.search),
            splitPassBreaks: bh && (0, fh.kb)(hh, window.location.search),
            earlySky: bh && (0, fh.U)(hh, window.location.search),
            instancedTerrain: bh ? (0, fh.Y)(hh, window.location.search) : null,
            cellLight: bh && await (0, kh.h)("cellLight"),
            framesAhead: (0, fh.s)(window.location.search, bh ? hh : null),
            webGpuRestores: !bh || (0, fh.sb)(hh, (0, wh.c)()),
            bufferCopiesCrash: bh && (0, fh.Q)(hh, window.location.search),
            firstVertex: bh ? (0, mh.e)(hh.backend, window.location.search) : void 0,
            khrWarmLinks: Bh,
            underwaterTwins: bh ? ah(hh) : void 0,
            heldFrames: bh ? (0, lh.F)((0, lh.C)(hh.backend), (0, fh.db)(hh, window.location.search) | (0, fh.pb)(hh, window.location.search) | (0, fh.gb)(hh, window.location.search) | Sh(hh)) : void 0,
            lifeformFold: bh ? (0, fh.ab)(hh, window.location.search, xh) : null,
            iosWebKit15: bh ? xh : void 0,
            ios15SerialLinks: xh ? (0, Zh.k)() : void 0
          };
        return ib = Vh.indirectHangs, Yb = bh && function(hh) {
          return Jh(hh.backend, (0, Oh.pageOperatingSystem)(), (() => (0, ih.e)(hh)))
        }(hh), Qb = !Vh.webGpuRestores, Lb = bh && "webgpu" === hh.backend && null !== hh.adapter && (0, Wh.L)(hh.adapter), Vh
      })), Cb
    }

    function db() {
      return ib
    }

    function Ib() {
      return Yb
    }

    function Jb() {
      return Qb
    }

    function Sb() {
      return Lb
    }
    async function ab() {
      const hh = null === Ah ? null : await Ah;
      return null !== hh && (0, fh.y)(hh) && (Ah = null, Cb = null, ib = null, Qb = null), Hb()
    }
  },
  42231: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => vh,
      e: () => kh
    });
    var xh = Bh(933);
    const Vh = "provokingVertex";

    function kh(hh, bh) {
      if ("webgl" !== hh) return;
      const Bh = new URLSearchParams(bh).get(Vh);
      return "first" === Bh || "last" !== Bh && null
    }
    const Oh = new WeakSet;

    function vh(hh, bh) {
      var Bh, Vh;
      let kh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (Bh = null === (Vh = globalThis.navigator) || void 0 === Vh ? void 0 : Vh.userAgent) && void 0 !== Bh ? Bh : "";
      try {
        !1 === bh || Oh.has(hh) || (Oh.add(hh), hh.addEventListener("webglcontextrestored", (() => {
          vh(hh, bh, kh)
        })));
        const Bh = hh.getContext("webgl2");
        if (null === Bh || Bh.isContextLost()) return !1;
        if (!(null !== bh && void 0 !== bh ? bh : function(hh, bh) {
            var Bh, Vh;
            const kh = hh.getExtension("WEBGL_debug_renderer_info");
            if (null === kh) return !1;
            return function(hh, bh, Bh) {
              return Bh.includes("Windows") && "adreno_6" === (0, xh.n)(hh, bh)
            }(String(null !== (Bh = hh.getParameter(kh.UNMASKED_VENDOR_WEBGL)) && void 0 !== Bh ? Bh : ""), String(null !== (Vh = hh.getParameter(kh.UNMASKED_RENDERER_WEBGL)) && void 0 !== Vh ? Vh : ""), bh)
          }(Bh, kh))) return !1;
        const Vh = Bh.getExtension("WEBGL_provoking_vertex");
        return null !== Vh && (Vh.provokingVertexWEBGL(Vh.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
      } catch (Zh) {
        return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", Zh), !1
      }
    }
  },
  42248: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Rh,
      d: () => vh,
      h: () => nh,
      k: () => Oh
    });
    var xh = Bh(995),
      Vh = Bh(1003);
    let kh;

    function Oh(hh) {
      var bh;
      const Bh = kh;
      return kh = void 0, null !== (bh = Zh(hh)) && void 0 !== bh ? bh : Bh
    }

    function vh(hh) {
      let bh;
      try {
        bh = Zh(hh), void 0 !== bh && (kh = bh, (0, Vh.g)((0, xh.v)(bh.reason, bh.message)))
      } catch (Bh) {
        console.warn("Couldn't keep the WebGPU loss's cause", Bh)
      }
      return bh
    }

    function Zh(hh) {
      var bh;
      const Bh = null === hh || void 0 === hh || null === (bh = hh.I5) || void 0 === bh ? void 0 : bh.call(hh),
        xh = null === hh || void 0 === hh ? void 0 : hh.Y5();
      if (void 0 === xh) return;
      const Vh = new Error(xh);
      return void 0 !== Bh && (Vh.reason = Bh), Vh
    }

    function Rh(hh) {
      return hh instanceof Error ? hh : void 0
    }

    function nh(hh, bh) {
      return "lost" !== hh && "frames_refused" !== hh ? {} : (0, xh.v)("frames_refused" === hh ? hh : null === bh || void 0 === bh ? void 0 : bh.reason, null === bh || void 0 === bh ? void 0 : bh.message)
    }
  },
  42298: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Oh,
      i: () => kh
    });
    var xh = Bh(42302);
    const Vh = new WeakSet;
    const kh = {
        webgpu: async () => (function() {
          let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
          if (void 0 === hh || Vh.has(hh.prototype)) return;
          Vh.add(hh.prototype);
          const bh = hh.prototype.requestDevice;
          hh.prototype.requestDevice = function(hh) {
            var Bh;
            const Vh = null !== (Bh = null === hh || void 0 === hh ? void 0 : hh.requiredLimits) && void 0 !== Bh ? Bh : {},
              kh = Object.keys(Vh).filter((hh => !(hh in this.limits)));
            if (0 === kh.length) return bh.call(this, hh);
            const Oh = Object.fromEntries(Object.entries(Vh).filter((hh => {
              let [bh] = hh;
              return bh in this.limits
            })));
            return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${kh.join(", ")}`), (0, xh.reportDroppedRequiredLimits)(kh), bh.call(this, {
              ...hh,
              requiredLimits: Oh
            })
          }
        }(), (await Bh.e(7).then((() => Bh(45717)))).bloxdWasmWebgpu),
        webgl: async () => (await Bh.e(5).then((() => Bh(45727)))).bloxdWasmWebgl,
        webgl1: async () => (await Bh.e(6).then((() => Bh(45738)))).bloxdWasmWebgl1
      },
      Oh = async () => (await Bh.e(4).then((() => Bh(45753)))).compileAnimationPackInWasm
  },
  42294: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Rh
    });
    var xh = Bh(933),
      Vh = Bh(87),
      kh = Bh(777);
    const Oh = new Set(["android", "ios"]);
    let vh = null;

    function Zh() {
      return vh ??= function() {
        let hh = null;
        try {
          var bh, Bh, Vh;
          const Oh = document.createElement("canvas"),
            vh = {
              powerPreference: kh.e
            };
          if (hh = null !== (bh = Oh.getContext("webgl2", vh)) && void 0 !== bh ? bh : Oh.getContext("webgl", vh), !hh) return null;
          const Zh = hh.getExtension("WEBGL_debug_renderer_info");
          if (!Zh) return "unknown";
          const Rh = String(null !== (Bh = hh.getParameter(Zh.UNMASKED_RENDERER_WEBGL)) && void 0 !== Bh ? Bh : "");
          return "" === Rh ? "unknown" : (0, xh.n)(String(null !== (Vh = hh.getParameter(Zh.UNMASKED_VENDOR_WEBGL)) && void 0 !== Vh ? Vh : ""), Rh)
        } catch {
          return null
        } finally {
          try {
            var Oh, vh;
            null === (Oh = hh) || void 0 === Oh || null === (vh = Oh.getExtension("WEBGL_lose_context")) || void 0 === vh || vh.loseContext()
          } catch {}
        }
      }(), vh
    }

    function Rh(hh) {
      const bh = (0, Vh.pageOperatingSystem)();
      return null === bh ? null : function(hh, bh, Bh) {
        const Vh = "software_adapter" === hh.reason ? null : hh.adapter,
          kh = null === Vh || "" === Vh.vendor ? null : (0, xh.m)(Vh.vendor, Vh.architecture);
        return null !== kh && "other_intel" !== kh ? kh : Oh.has(bh) ? null : Bh()
      }(hh, bh, Zh)
    }
  },
  42243: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => vh,
      e: () => Zh
    });
    var xh = Bh(777);
    let Vh = !1;

    function kh() {
      let hh = null;
      try {
        return hh = document.createElement("canvas").getContext("webgl2"), null !== hh
      } catch {
        return !1
      } finally {
        try {
          var bh, Bh;
          null === (bh = hh) || void 0 === bh || null === (Bh = bh.getExtension("WEBGL_lose_context")) || void 0 === Bh || Bh.loseContext()
        } catch {}
      }
    }

    function Oh() {
      "hidden" === document.visibilityState && (Vh = !1, document.removeEventListener("visibilitychange", Oh))
    }

    function vh() {
      Vh || "visible" !== document.visibilityState || !(0, xh.s)() && !kh() || (Vh = !0, document.addEventListener("visibilitychange", Oh))
    }

    function Zh() {
      return Vh || kh()
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);