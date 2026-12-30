export const id = 316;
export const ids = [316];
export const modules = {
  42417: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => sw,
      f: () => Cw,
      i: () => vw,
      m: () => Kw,
      q: () => Ow,
      r: () => Sw
    });
    class sw extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function Kw(ww) {
      return ww instanceof RangeError && /call stack/i.test(ww.message) || ww instanceof Error && "InternalError" === ww.name && /recursion/i.test(ww.message)
    }
    const ow = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function vw(ww) {
      var dw;
      return ww instanceof WebAssembly.RuntimeError || ww instanceof sw || Kw(ww) && ow.test(null !== (dw = ww.stack) && void 0 !== dw ? dw : "")
    }

    function Ow(ww, dw) {
      if (vw(ww)) throw ww;
      console.error(dw, ww)
    }

    function Ww(ww, dw, xw, Kw, ow) {
      if (dw % Kw !== 0 || dw + xw > ww.byteLength) throw new sw(`${ow}: ${xw} bytes at ${dw}, ${Kw}-aligned, outside ${ww.byteLength} bytes of memory`)
    }

    function Sw(ww, dw, xw, sw, Kw) {
      return 0 === xw ? null : (Ww(dw, xw, sw * ww.BYTES_PER_ELEMENT, ww.BYTES_PER_ELEMENT, Kw), new ww(dw, xw, sw))
    }

    function Cw(ww, dw, xw, sw, Kw) {
      return 0 === dw ? null : (Ww(ww, dw, xw, sw, Kw), new DataView(ww, dw, xw))
    }
  },
  42294: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Px,
      c: () => md,
      e: () => Jx,
      f: () => Td,
      h: () => Rd,
      k: () => Qd,
      m: () => Yx,
      n: () => fd,
      p: () => Ed,
      q: () => Ix,
      s: () => Hx,
      v: () => bx,
      x: () => nx,
      y: () => cx,
      A: () => fx,
      D: () => Gd,
      F: () => ld,
      I: () => jd,
      L: () => Ud,
      M: () => dx,
      N: () => gd,
      Q: () => Ld,
      T: () => Xd,
      X: () => sx,
      $: () => Kx,
      bb: () => Nx,
      cb: () => ox,
      fb: () => vx,
      jb: () => xx,
      lb: () => Bd,
      ob: () => Ox,
      pb: () => Wx,
      sb: () => Sd,
      ub: () => Cd,
      wb: () => mx,
      zb: () => Id,
      Bb: () => yd,
      Cb: () => tx,
      Fb: () => zd,
      Ib: () => Vx,
      Mb: () => bd,
      Kb: () => Hd
    });
    var sw = xw(872),
      Kw = xw(486),
      ow = xw(997),
      vw = xw(1005),
      Ow = xw(14),
      Ww = xw(2482),
      Sw = xw(1700),
      Cw = xw(7595),
      Hw = xw(1074),
      bw = xw(1071),
      mw = xw(6396),
      Dw = xw(106),
      Yw = xw(858),
      tw = xw(879),
      Mw = xw(1065),
      nw = xw(30),
      Vw = xw(1061),
      Iw = xw(842),
      Nw = xw(6582),
      Pw = xw(6838),
      yw = xw(6393),
      Ew = xw(1107),
      fw = xw(1118),
      Jw = xw(1037),
      pw = xw(1049),
      Tw = xw(855),
      Uw = xw(850),
      iw = xw(847),
      aw = xw(8527),
      Aw = xw(42301),
      jw = xw(1173),
      hw = xw(42305),
      qw = xw(42312),
      uw = xw(42319),
      rw = xw(39785),
      lw = xw(42323),
      kw = xw(39799),
      Qw = xw(42331);
    const Rw = 64,
      zw = 5e3,
      ew = 8,
      Gw = 4,
      Fw = Rw * Gw,
      Zw = [0, 0, 0, 255],
      Xw = [{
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
      Bw = 4,
      Lw = [{
        x: 16,
        y: 16,
        color: Xw[0].color
      }, {
        x: 48,
        y: 16,
        color: Xw[1].color
      }, {
        x: 16,
        y: 48,
        color: Xw[2].color
      }, {
        x: 48,
        y: 48,
        color: Xw[3].color
      }, {
        x: 28,
        y: 28,
        color: Xw[4].color
      }, {
        x: 35,
        y: 35,
        color: Xw[4].color
      }, {
        x: 0,
        y: 0,
        color: Zw
      }, {
        x: 63,
        y: 63,
        color: Zw
      }, {
        x: 1,
        y: 32,
        color: Zw
      }, {
        x: 32,
        y: 1,
        color: Zw
      }, {
        x: 32,
        y: 62,
        color: Zw
      }, {
        x: 62,
        y: 32,
        color: Zw
      }],
      gw = "\n@group(0) @binding(0) var<storage, read> rects: array<vec4f>;\n\nstruct Out {\n\t@builtin(position) position: vec4f,\n\t@location(0) color: vec4f,\n}\n\n@vertex\nfn vs(@location(0) corner: vec2f, @location(1) color: vec4f, @builtin(instance_index) instance: u32) -> Out {\n\tlet rect = rects[instance];\n\tvar out: Out;\n\tout.position = vec4f(rect.xy + corner * rect.zw, 0.0, 1.0);\n\tout.color = color;\n\treturn out;\n}\n\n@fragment\nfn fs(@location(0) color: vec4f) -> @location(0) vec4f {\n\treturn color;\n}\n";
    async function wd(ww, dw) {
      const xw = "rgba8unorm";
      ww.pushErrorScope("validation");
      const sw = ww.createShaderModule({
          code: gw
        }),
        Kw = ww.createRenderPipeline({
          layout: "auto",
          vertex: {
            module: sw,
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
            module: sw,
            entryPoint: "fs",
            targets: [{
              format: xw
            }]
          },
          primitive: {
            topology: "triangle-list"
          },
          multisample: {
            count: 4
          }
        }),
        ow = (dw, xw) => {
          const sw = ww.createBuffer({
            size: xw.byteLength,
            usage: dw | GPUBufferUsage.COPY_DST
          });
          return ww.queue.writeBuffer(sw, 0, xw), sw
        },
        vw = ow(GPUBufferUsage.VERTEX, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1])),
        Ow = ow(GPUBufferUsage.INDEX, new Uint16Array([0, 1, 2, 2, 1, 3])),
        Ww = ow(GPUBufferUsage.VERTEX, new Uint8Array(Xw.flatMap((ww => {
          let {
            color: dw
          } = ww;
          return [...dw]
        })))),
        Sw = ow(GPUBufferUsage.STORAGE, new Float32Array(Xw.flatMap((ww => {
          let {
            rect: dw
          } = ww;
          return [...dw]
        })))),
        Cw = ww.createBindGroup({
          layout: Kw.getBindGroupLayout(0),
          entries: [{
            binding: 0,
            resource: {
              buffer: Sw
            }
          }]
        }),
        Hw = ww => {
          ww.setPipeline(Kw), ww.setBindGroup(0, Cw), ww.setVertexBuffer(0, vw), ww.setVertexBuffer(1, Ww), ww.setIndexBuffer(Ow, "uint16")
        };
      let bw = null;
      if (dw) {
        const dw = ww.createRenderBundleEncoder({
          colorFormats: [xw],
          sampleCount: 4
        });
        Hw(dw), dw.drawIndexedIndirect(ow(GPUBufferUsage.INDIRECT, new Uint32Array([6, Bw, 0, 0, 0])), 0), bw = dw.finish()
      }
      const mw = [Rw, Rw],
        Dw = ww.createTexture({
          size: mw,
          format: xw,
          sampleCount: 4,
          usage: GPUTextureUsage.RENDER_ATTACHMENT
        }),
        Yw = ww.createTexture({
          size: mw,
          format: xw,
          usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.COPY_SRC
        }),
        tw = ww.createBuffer({
          size: Fw * Rw,
          usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
        }),
        Mw = ww.createCommandEncoder(),
        nw = Mw.beginRenderPass({
          colorAttachments: [{
            view: Dw.createView(),
            resolveTarget: Yw.createView(),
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
      return Hw(nw), null === bw ? nw.drawIndexed(6, Bw) : (nw.executeBundles([bw]), Hw(nw)), nw.drawIndexed(6, 1, 0, 0, Bw), nw.end(), Mw.copyTextureToBuffer({
        texture: Yw
      }, {
        buffer: tw,
        bytesPerRow: Fw
      }, mw), ww.queue.submit([Mw.finish()]), null !== await ww.popErrorScope() ? "error" : (await tw.mapAsync(GPUMapMode.READ), new Uint8Array(tw.getMappedRange().slice(0)))
    }
    async function dd(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : zw,
        sw = null,
        Kw = !1;
      const ow = async () => {
        const xw = await ww.requestAdapter({
          powerPreference: Uw.d
        });
        if (null === xw) return "error";
        const ow = await xw.requestDevice();
        if (Kw) return ow.destroy(), "timeout";
        sw = ow;
        const vw = sw.lost.then((() => "error")),
          Ow = await Promise.race([wd(sw, dw), vw]);
        return "error" === Ow ? "error" : function(ww) {
          return !(ww.length < Fw * Rw) && Lw.every((dw => {
            let {
              x: xw,
              y: sw,
              color: Kw
            } = dw;
            const ow = sw * Fw + xw * Gw;
            return Kw.every(((dw, xw) => Math.abs(ww[ow + xw] - dw) <= ew))
          }))
        }(Ow) ? "pass" : "misdraw"
      };
      try {
        return await (0, jw.m)(ow(), xw, `the old Intel draw check didn't settle in ${xw/1e3} s`)
      } catch (Ow) {
        return Ow instanceof jw.h ? (Kw = !0, "timeout") : (console.warn("The old Intel draw check failed.", Ow), "error")
      } finally {
        var vw;
        null === (vw = sw) || void 0 === vw || vw.destroy()
      }
    }
    const xd = "oldIntelDrawCheck";

    function sd() {
      try {
        return new URLSearchParams(window.location.search).has(xd)
      } catch {
        return !1
      }
    }
    async function Kd(ww, dw) {
      const xw = navigator.gpu,
        sw = void 0 === xw ? "error" : await dd(xw, dw);
      return ww && (0, Tw.v)(sw, dw), (0, Tw.f)(sw), console.info(`Old Intel draw check: ${sw}.`), sw
    }
    var od = xw(42334);
    const vd = "bloxd-webgpuOffAfterLoss",
      Od = "context:webgl",
      Wd = "probe:threw";

    function Sd(ww) {
      return ww.includes("Web page caused context loss and was blocked")
    }

    function Cd(ww) {
      return /\bGL_(?:VENDOR|RENDERER) = Disabled\b/.test(ww) || ww.includes("disabled by enterprise policy or commandline switch") || ww.includes("WebGL is currently disabled")
    }

    function Hd() {
      const ww = document.createElement("canvas");
      let dw = "";
      ww.addEventListener("webglcontextcreationerror", (ww => {
        dw = ww.statusMessage
      }));
      try {
        var xw, sw;
        null === (xw = ww.getContext("webgl")) || void 0 === xw || null === (sw = xw.getExtension("WEBGL_lose_context")) || void 0 === sw || sw.loseContext()
      } catch (Kw) {
        return String(Kw)
      }
      return dw
    }

    function bd(ww) {
      let dw;
      try {
        dw = ww.getContext("webgl", {
          powerPreference: Uw.d
        })
      } catch {
        dw = null
      }
      if (null === dw) return null;
      let xw = null;
      try {
        const ww = dw.getParameter(dw.MAX_TEXTURE_SIZE);
        xw = "number" === typeof ww && ww > 0 ? ww : null
      } catch {
        xw = null
      }
      try {
        var sw;
        null === (sw = dw.getExtension("WEBGL_lose_context")) || void 0 === sw || sw.loseContext()
      } catch {}
      return xw
    }
    const md = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]),
      Dd = "mali_valhall",
      Yd = "mali_bifrost",
      td = "adreno_6",
      cd = new Map([
        ["intel_gen11", "gen11_low_webgl2"],
        ["intel_xe_lp", "n100_webgl2"]
      ]);
    const Md = new Set(["nvidia_pre_turing"]),
      nd = new Set(["intel_gen7_8"]),
      Vd = new Set(["intel_gen11"]);

    function Id(ww, dw) {
      return nd.has(dw) || "chrome_os" === ww && Vd.has(dw)
    }
    const Nd = 2,
      Pd = new Set(["powervr_rogue"]);

    function yd(ww, dw) {
      if ("chrome_os" !== ww) return !1;
      const xw = dw();
      return null !== xw && Pd.has((0, vw.o)(xw.vendor, xw.renderer))
    }

    function Ed(ww) {
      return Md.has(ww)
    }

    function fd(ww, dw, xw) {
      if ("android_qualcomm" === ww && dw === td && "mobileAndroid" === xw) return "adreno6_webgl2";
      if (!md.has(ww)) return null;
      if ("android_arm" === ww && dw === Yd) return "bifrost_webgl2";
      if ("chromeos_intel" === ww) return "cros_intel_webgl2";
      const sw = "windows_intel_low" === ww ? cd.get(dw) : void 0;
      return void 0 !== sw ? sw : "android_arm" === ww && dw === Dd && "mobileAndroid" !== xw ? "webgpu_default" : "webgl_default"
    }

    function Jd(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      return qd((() => {
        var xw, sw, Kw, Ow;
        const Ww = null !== (xw = null === (sw = ww.info) || void 0 === sw ? void 0 : sw.vendor) && void 0 !== xw ? xw : "";
        return "windows" === (0, Dw.getOperatingSystem)() && "" !== Ww && "intel" !== (0, Dw.normaliseGpuVendor)(Ww) ? null : ((0, Dw.seedGpuVendor)(Ww), (0, fw.e)() ? "webgl_default" : fd((0, ow.l)(), function(ww, dw, xw) {
          let sw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          return xw !== Yd || "" !== ww && !(0, vw.s)(ww, Yd) ? sw && null !== xw && (0, vw.s)(ww, xw) ? xw : (0, vw.l)(ww, dw) : Yd
        }(Ww, null !== (Kw = null === (Ow = ww.info) || void 0 === Ow ? void 0 : Ow.architecture) && void 0 !== Kw ? Kw : "", (0, vw.v)(), dw), tw.siteUsed))
      }))
    }

    function pd(ww) {
      return qd((() => {
        var dw;
        let xw = !1,
          Kw = null;
        const Ow = function(ww, dw, xw) {
          const sw = dw.architecture.toLowerCase(),
            Kw = ww => "" === sw || ww.includes(sw);
          if ("windows" !== ww || "amd" !== (0, Dw.normaliseGpuVendor)(dw.vendor) || ![...Nw.e.values()].some(Kw)) return !1;
          const vw = xw(),
            Ow = null === vw ? void 0 : (0, ow.q)(vw.renderer),
            Ww = void 0 === Ow ? void 0 : Nw.e.get(Ow);
          return void 0 !== Ww && Kw(Ww)
        }(null !== (dw = (0, Dw.pageOperatingSystem)()) && void 0 !== dw ? dw : "other", ww, (() => {
          var ww;
          return xw = !0, Kw = null !== (ww = (0, Uw.l)()) && void 0 !== ww ? ww : (0, Uw.v)(), Kw
        }));
        if ((0, Nw.r)(Ow, xw ? function(ww, dw, xw) {
            const sw = null === xw ? "unknown" : (0, Nw.g)(xw.renderer);
            return ww || "other" === sw && null !== xw && function(ww, dw) {
              const xw = (0, vw.o)(dw.vendor, dw.renderer),
                sw = (0, vw.l)(ww.vendor, ww.architecture);
              if ("amd_gcn" === xw && "amd_gcn" === sw) return /vega/i.test(dw.renderer);
              return "other_amd" === xw || ("other_amd" === sw ? (0, vw.s)("amd", xw) : xw === sw)
            }(dw, xw) ? sw : "unknown"
          }(Ow, ww, Kw) : "" === ww.vendor ? "unknown" : "other"), !Ow) return null;
        const Ww = Yw.c.vega_igpu_webgpu_v1;
        return "vega_webgl2" !== Ww && sw.Db.has(Ww) ? "vega_webgl2" : Ww
      }))
    }

    function Td() {
      var ww;
      return {
        gpu: null !== (ww = navigator.gpu) && void 0 !== ww ? ww : null,
        webgl2: Qw.i,
        webgl1: () => function(ww) {
          let dw, xw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Aw.c;
          try {
            dw = ww.getContext("webgl")
          } catch {
            dw = null
          }
          if (null === dw) return [Od];
          const sw = [];
          try {
            for (const Kw of xw.extensions) null === dw.getExtension(Kw) && sw.push(Kw);
            for (const [Kw, ow] of Object.entries(xw.limits)) {
              const ww = dw[Kw],
                xw = "number" === typeof ww ? dw.getParameter(ww) : null;
              ("number" !== typeof xw || xw < ow) && sw.push(`limit:${Kw}`)
            }
            const ww = dw.getShaderPrecisionFormat(dw.VERTEX_SHADER, dw.HIGH_FLOAT);
            (null === ww || ww.precision < xw.vertexHighFloatBits) && sw.push("precision:vertex_high_float")
          } catch {
            sw.push(Wd)
          }
          try {
            var Kw;
            null === (Kw = dw.getExtension("WEBGL_lose_context")) || void 0 === Kw || Kw.loseContext()
          } catch {}
          return sw
        }(document.createElement("canvas")),
        webgl1First: () => ud((() => yd((0, Dw.getOperatingSystem)(), Uw.v))),
        offAfterLoss: ww => ud((() => ww ? (0, Vw.F)() : Ow.c.isWebGpuOffAfterLoss())),
        fewWasmMemories: pw.d,
        firefox148: Jw.c,
        winOldChromium: () => Ew.m,
        oldIntelDriver: ww => ud((() => (0, Iw.e)(ww))),
        intelGen9: ww => ud((() => (0, Iw.m)(ww))),
        storeIntelGen9Verdict: ww => {
          nw.k.setItem(Iw.F, ww)
        },
        gpuClassWebGlArm: Jd,
        storeGpuClassVerdict: ww => {
          nw.k.setItem(Iw.E, ww)
        },
        gpuClassOnWebGl: ww => (0, Ew.d)(ww),
        webGlDefaultFamily: ww => {
          var dw;
          const xw = (0, vw.l)(ww.vendor, ww.architecture);
          return Id(null !== (dw = (0, Dw.pageOperatingSystem)()) && void 0 !== dw ? dw : "other", xw) || "vega_webgl2" === pd(ww)
        },
        storeWebGlDefaultFamilyVerdict: ww => {
          nw.k.setItem(Iw.P, ww);
          const dw = ud((() => {
            const dw = (0, Dw.pageOperatingSystem)();
            if ("chrome_os" !== dw && "windows" !== dw) return !1;
            const xw = nw.k.getItem(Iw.E);
            if ("windows" === dw && !yw.c.has(xw)) return !1;
            const sw = (0, Uw.k)();
            return (0, yw.h)({
              gpuClass: (0, ow.l)(),
              webGpuSettingOn: !0 === nw.k.getItem(Kw.gd),
              classVerdict: xw,
              classVerdictOnWebGl: (0, Ew.d)(xw),
              familyVerdictOnWebGl: ww,
              adapterFamily: null === sw ? null : (0, vw.l)(sw.vendor, sw.architecture)
            })
          }));
          (0, yw.i)(dw)
        },
        vegaWebGpuArm: pd,
        storeOldIntelSeen: Tw.c,
        oldIntelDefault: Tw.r,
        oldIntelDrawCheck: Kd,
        drawsIndirect: (ww, dw) => !0 !== qd((() => dw ? Zd(ww) : Fd(ww, window.location.search))),
        oldIntelPassDirect: Tw.k,
        drawCheckAsked: sd,
        override: () => {
          var ww, dw;
          const xw = hd();
          return Ad ??= null !== (ww = null === xw || void 0 === xw ? void 0 : xw.from) && void 0 !== ww ? ww : null, null !== (dw = null === xw || void 0 === xw ? void 0 : xw.asked) && void 0 !== dw ? dw : null
        },
        claimed: () => {
          const ww = rd((0, Sw.h)());
          return "webgpu" === ww && (0, fw.e)() ? null : ww
        },
        webGpuSetting: () => {
          if ((0, fw.e)()) return null;
          if ("setting" === (0, bw.h)()) return !1;
          const ww = nw.k.getItem(Kw.gd);
          return "boolean" === typeof ww ? ww : null
        },
        heldBack: () => Ew.h,
        storeHoldbackSpared: ww => {
          nw.k.setItem(Iw.A, ww)
        },
        intelGen9OnWebGl: () => Ew.k,
        KD: () => ud((() => (0, mw.e)(Dw.featureFlags.settings.canUseShaderPacks))),
        windows: () => ud((() => "windows" === (0, Dw.getOperatingSystem)())),
        defaultCompatibility: kw.e
      }
    }

    function Ud() {
      var ww, dw;
      return null !== (ww = null === (dw = hd(!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0])) || void 0 === dw ? void 0 : dw.asked) && void 0 !== ww ? ww : null
    }
    let Ad = null;

    function jd() {
      return Ad
    }

    function hd() {
      let ww = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if ((0, Ww.m)("render") && "webgl1" === (0, Ww.l)("renderer")) return {
        asked: "webgl1",
        from: "debug"
      };
      const dw = [
        ["url", () => new URLSearchParams(window.location.search).get(Hw.d)],
        ["key", () => nw.k.getItem(Hw.g)],
        ["legacy", () => {
          const dw = localStorage.getItem(vd);
          return null !== dw && ww && localStorage.removeItem(vd), "1" === dw ? "webgl2" : null
        }]
      ];
      for (const [xw, sw] of dw) {
        let ww = null;
        try {
          ww = rd(sw())
        } catch {}
        if (null !== ww) return {
          asked: ww,
          from: xw
        }
      }
      return null
    }

    function qd(ww) {
      try {
        return ww()
      } catch {
        return null
      }
    }

    function ud(ww) {
      try {
        return ww()
      } catch {
        return !1
      }
    }

    function rd(ww) {
      return "lite" === ww ? "webgpu" : "webgl2" === ww || "babylon" === ww ? "webgl" : null
    }

    function ld(ww) {
      return "none" === ww || "compatibility_mode" === ww
    }
    async function kd() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Td();
      const dw = await async function(ww) {
        var dw, xw, sw, Kw, ow, Ow, Ww, Sw, Cw, Hw;
        const bw = zd(ww),
          {
            source: mw
          } = bw,
          Dw = !bw.asked,
          Yw = "gpu" in bw && bw.heldBack;
        let tw = {};
        const Mw = function(ww) {
          let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          return Yw && !ld(ww) ? {
            reason: "webgl_holdback",
            adapter: null,
            source: mw
          } : {
            reason: ww,
            adapter: dw,
            source: mw,
            ...tw
          }
        };
        if (!("gpu" in bw)) return Mw(bw.refused);
        let nw;
        try {
          nw = await (0, jw.m)((0, iw.m)(bw.gpu, {
            compatibility: Rd(ww, bw)
          }), yx, `requestAdapter didn't settle in ${yx/1e3} s`)
        } catch {
          return Mw("adapter_error")
        }
        if ("string" === typeof nw) return Mw(nw);
        const {
          adapter: Vw,
          compatibility: Iw
        } = nw;
        Iw && (tw = {
          featureLevel: "compatibility"
        });
        const Nw = (0, iw.d)(Vw);
        if ((0, iw.j)(Vw)) return Mw("software_adapter", Nw);
        const Pw = ww.windows() && Ed((0, vw.l)(Nw.vendor, Nw.architecture));
        if (ww.storeHoldbackSpared(Pw), Yw && !Pw) return Mw("webgl_holdback");
        const yw = ww.intelGen9(Vw);
        ww.storeIntelGen9Verdict(yw);
        const Ew = yw ? null : ww.gpuClassWebGlArm(Vw, Iw);
        ww.storeGpuClassVerdict(null !== Ew && void 0 !== Ew && Ew);
        const fw = ww.webGlDefaultFamily(Nw);
        ww.storeWebGlDefaultFamilyVerdict(fw);
        const Jw = ww.oldIntelDriver(Vw);
        null === (dw = ww.storeOldIntelSeen) || void 0 === dw || dw.call(ww, Jw);
        const pw = Dw && Jw ? null !== (xw = null === (sw = ww.oldIntelDefault) || void 0 === sw ? void 0 : sw.call(ww)) && void 0 !== xw ? xw : "webgl2" : null,
          Uw = null === pw ? null : (0, Tw.m)(pw);
        if (null !== Uw) return Mw(Uw, Nw);
        const aw = Mw(null !== (Kw = Qd(mw, {
            intelGen9: yw,
            webGlArm: Ew,
            webGlDefaultFamily: fw
          }, ww)) && void 0 !== Kw ? Kw : Iw ? "compatibility_mode" : "none", Nw),
          Aw = ld(aw.reason),
          hw = Aw && null !== (ow = null === (Ow = ww.vegaWebGpuArm) || void 0 === Ow ? void 0 : Ow.call(ww, Nw)) && void 0 !== ow ? ow : null,
          qw = null === hw || "vega_webgl2" === hw ? aw : {
            ...aw,
            vegaArm: hw
          },
          uw = {
            backend: "webgpu",
            ...qw
          },
          rw = !Aw || "check" !== pw && "passed" !== pw ? null : null === (Ww = null === (Sw = ww.drawsIndirect) || void 0 === Sw ? void 0 : Sw.call(ww, uw, !0)) || void 0 === Ww || Ww,
          lw = "passed" === pw && !0 === rw && !0 === (null === (Cw = ww.oldIntelPassDirect) || void 0 === Cw ? void 0 : Cw.call(ww)),
          kw = Aw && ("check" === pw || lw);
        if (Aw && (kw || !0 === (null === (Hw = ww.drawCheckAsked) || void 0 === Hw ? void 0 : Hw.call(ww)))) {
          var Qw, Rw, zw, ew;
          const dw = null === (Qw = kw ? rw : null === (Rw = ww.drawsIndirect) || void 0 === Rw ? void 0 : Rw.call(ww, uw, !1)) || void 0 === Qw || Qw;
          if ("pass" !== (null !== (zw = await (null === (ew = ww.oldIntelDrawCheck) || void 0 === ew ? void 0 : ew.call(ww, kw, dw))) && void 0 !== zw ? zw : "error")) return Mw("old_intel_selftest", Nw)
        }
        return qw
      }(ww).finally(Tw.t);
      if (ld(dw.reason)) return {
        backend: "webgpu",
        ...dw
      };
      const xw = "webgl1" === ww.override(),
        sw = "not_requested" === dw.reason && ("override" === dw.source || "claim" === dw.source),
        Kw = !xw && !sw && ww.webgl1First();
      if (!xw && !Kw && ww.webgl2()) return {
        backend: "webgl",
        ...dw
      };
      const ow = ww.webgl1();
      return 0 === ow.length ? {
        backend: "webgl1",
        ...dw
      } : Kw && ww.webgl2() ? {
        backend: "webgl",
        ...dw
      } : {
        missing: ow
      }
    }

    function Qd(ww, dw, xw) {
      let {
        intelGen9: sw,
        webGlArm: Kw,
        webGlDefaultFamily: ow
      } = dw;
      return "default" !== ww ? null : sw && xw.intelGen9OnWebGl() ? "intel_gen9" : null !== Kw && xw.gpuClassOnWebGl(Kw) ? "gpu_class_webgl" : ow ? "gpu_wasm_arm" : null
    }

    function Rd(ww, dw) {
      let {
        source: xw
      } = dw;
      return "pack" === xw || "claim" === xw ? void 0 : (0, kw.j)(xw, ww.defaultCompatibility)
    }

    function zd(ww) {
      const dw = ww.override(),
        xw = ww.webGpuSetting(),
        sw = null === dw && !0 !== xw && ww.KD(),
        Kw = null !== dw || null !== xw || sw ? null : ww.claimed(),
        ow = null !== dw ? "override" : !0 === xw ? "setting" : sw ? "pack" : !1 === xw ? "setting" : null !== Kw ? "claim" : "default",
        vw = function(ww) {
          return "override" === ww || "setting" === ww
        }(ow);
      if ("webgl" === dw || "webgl1" === dw || "webgl" === Kw || "setting" === ow && !1 === xw) return {
        source: ow,
        asked: vw,
        refused: "not_requested"
      };
      if (!ww.gpu) return {
        source: ow,
        asked: vw,
        refused: "no_webgpu_api"
      };
      const Ow = "default" === ow && ww.heldBack();
      if (Ow && !ww.windows()) return {
        source: ow,
        asked: vw,
        refused: "webgl_holdback"
      };
      const Ww = vw ? null : function(ww, dw) {
        if (ww.offAfterLoss("pack" === dw)) return "off_after_loss";
        if (ww.fewWasmMemories()) return "few_wasm_memories";
        if (ww.firefox148()) return "firefox_148";
        return "default" === dw && ww.winOldChromium() ? "win_old_chromium" : null
      }(ww, ow);
      return null !== Ww ? {
        source: ow,
        asked: vw,
        refused: Ow ? "webgl_holdback" : Ww
      } : {
        source: ow,
        asked: vw,
        heldBack: Ow,
        gpu: ww.gpu
      }
    }
    let ed = !1;
    async function Gd(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Td();
      if (null === ww) return null;
      const xw = await kd(dw);
      ed = !("missing" in xw) && "webgpu" === xw.backend && "claim" === xw.source, (0, Pw.i)(!("missing" in xw) && "webgpu" === xw.backend);
      const sw = (0, Uw.l)();
      return "missing" in xw || "webgpu" === xw.backend ? (0, Nw.u)() : null !== sw && (0, Nw.p)(sw.renderer), "missing" in xw ? xw : {
        ...xw,
        load: ww[xw.backend]
      }
    }

    function Fd(ww, dw, xw) {
      var sw;
      return "webgpu" === ww.backend && (null !== (sw = Cx(ww, dw, "indirectDraws", "off", "on")) && void 0 !== sw ? sw : Zd(ww, xw))
    }

    function Zd(ww, dw) {
      return "vega_webgpu_no_indirect" === ww.vegaArm || (!(null === ww.adapter || !(0, Iw.s)(ww.adapter, dw) || "gen9_no_indirect" !== Yw.c.intel_gen9_indirect_v1) || (!(null === ww.adapter || !(0, Iw.o)(ww.adapter, dw)) || null))
    }
    async function Xd(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Td().gpu,
        sw = arguments.length > 3 ? arguments[3] : void 0;
      const Kw = Fd(ww, dw, sw);
      if (null !== Kw) return Kw;
      if (null === xw) return !1;
      try {
        var ow;
        const ww = await (0, jw.m)(xw.requestAdapter({
          powerPreference: "low-power"
        }).then((async ww => (null !== ww && await (0, iw.g)(ww), ww))), yx, `the low-power requestAdapter didn't settle in ${yx/1e3} s`);
        return (0, Iw.o)(null !== (ow = null === ww || void 0 === ww ? void 0 : ww.info) && void 0 !== ow ? ow : {}, sw)
      } catch (vw) {
        return vw instanceof jw.h
      }
    }

    function Bd(ww, dw, xw) {
      let sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Dw.pageOperatingSystem)();
      if ("webgpu" !== ww.backend) return !1;
      const Kw = Cx(ww, dw, "terrainFetch", "texture", "storage");
      return null !== Kw ? Kw : null !== ww.adapter && ((0, Iw.h)(ww.adapter, xw) || (0, Iw.g)(ww.adapter, sw))
    }

    function Ld(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, Dw.pageOperatingSystem)();
      if ("webgpu" !== ww.backend) return !1;
      const sw = Cx(ww, dw, "terrainSlots", "offset", "instance");
      return null !== sw ? sw : null !== ww.adapter && null !== xw && (0, Iw.f)(ww.adapter, xw)
    }

    function gd(ww, dw) {
      if ("webgpu" !== ww.backend) return !1;
      const xw = Cx(ww, dw, "skyOrder", "early", "last");
      return null !== xw ? xw : null !== ww.adapter && (0, vw.l)(ww.adapter.vendor, ww.adapter.architecture) === Dd
    }
    const wx = new Set(["android", "chrome_os", "linux"]);

    function dx(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, Dw.pageOperatingSystem)();
      if ("webgpu" !== ww.backend) return !1;
      const sw = Cx(ww, dw, "uploadCopies", "off", "on");
      return null !== sw ? sw : !("compatibility_mode" !== ww.reason || null === xw || !wx.has(xw)) || null !== ww.adapter && "powervr_rogue" === (0, vw.l)(ww.adapter.vendor, ww.adapter.architecture)
    }

    function xx(ww, dw, xw) {
      if ("webgpu" !== ww.backend) return !1;
      const sw = Cx(ww, dw, "sceneDepth", "off", "on");
      return null !== sw ? sw : null !== ww.adapter && (0, Iw.i)(ww.adapter, xw)
    }

    function sx(ww, dw) {
      return "webgl" === ww.backend || "webgl1" === ww.backend ? Cx(ww, dw, "instancedTerrain", "1", "0") : null
    }

    function Kx(ww, dw, xw) {
      var sw;
      return "webgl" !== ww.backend ? null : null !== (sw = Cx(ww, dw, "lifeformFold", "1", "0")) && void 0 !== sw ? sw : !xw && null
    }

    function ox(ww, dw) {
      if ("webgl" === ww.backend) {
        var xw;
        const sw = !0 === Cx(ww, dw, "glFenceTrim", "on", "off"),
          Kw = !0 === Cx(ww, dw, "constantArrays", "on", "off"),
          ow = null !== (xw = Cx(ww, dw, "particleRecords", "inst", "tex")) && void 0 !== xw ? xw : "inst" === Yw.c.infernal_records_inst_v1;
        return (sw ? lw.d : 0) | (Kw ? lw.c : 0) | (ow ? lw.h : 0)
      }
      if ("webgpu" === ww.backend) {
        return (!0 === Cx(ww, dw, "gpuWorkDoneTrim", "on", "off") ? lw.f : 0) | ("vega_webgpu_pacing" === ww.vegaArm ? lw.m : 0)
      }
      return 0
    }

    function vx(ww, dw) {
      if ("webgl1" !== ww.backend) return 0;
      const xw = Cx(ww, dw, "slowLinks", "on", "off");
      return null === xw ? 0 : xw ? lw.r : lw.q
    }

    function Ox(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, Dw.pageOperatingSystem)();
      if ("webgl" !== ww.backend) return 0;
      const sw = Cx(ww, dw, "vaoPool", "1", "0");
      if (!(null !== sw && void 0 !== sw ? sw : "ios" === xw)) return 0;
      const Kw = !0 === Cx(ww, dw, "vaoPoolSize", "256", "64");
      return lw.t | (Kw ? lw.s : 0)
    }

    function Wx(ww, dw) {
      return "webgpu" !== ww.backend || dw && (null === ww.adapter || !(0, Vw.H)(ww.adapter))
    }

    function Sx(ww, dw, xw, sw) {
      const Kw = new URLSearchParams(dw).get(xw),
        ow = null !== Kw && void 0 !== Kw ? Kw : null === ww ? null : (0, Sw.g)(xw);
      return null !== ow && sw(ow) ? (ed ||= null === Kw && "webgpu" === (null === ww || void 0 === ww ? void 0 : ww.backend), ow) : null
    }

    function Cx(ww, dw, xw, sw, Kw) {
      const ow = Sx(ww, dw, xw, (ww => ww === sw || ww === Kw));
      return null === ow ? null : ow === sw
    }

    function Hx(ww) {
      return null !== ww && "missing" in ww
    }

    function bx(ww) {
      return 1 === ww.missing.length && ww.missing[0] === Od
    }

    function mx(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !tx(),
        xw = arguments.length > 2 ? arguments[2] : void 0;
      return dw ? function(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ow.c,
          xw = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const sw = "start_failed" === ww || "pipeline_failed" === ww,
            Kw = (0, od.g)(ww, xw),
            ow = dw.turnOffWebGpuAfterDeviceLoss(sw ? "visible" : (0, Vw.j)((0, Mw.h)()), sw, Kw);
          return ed && (0, Sw.s)("webgpuLoss"), dw.isWebGpuOffAfterLoss() && "webgpu" === rd(nw.k.getItem(Hw.g)) && nw.k.removeItem(Hw.g), (0, Ww.m)("webgpuloss") && (0, Cw.b)((dw => {
            var xw;
            dw.noteWebGpuLoss(ow ? ww : `${ww}, which nothing kept`, null !== (xw = Kw.message) && void 0 !== xw ? xw : null)
          })), ow
        } catch {
          return !1
        }
      }(ww, Ow.c, xw) ? null : "neither storage nor the address keeps WebGPU off" : "the URL asks for WebGPU"
    }
    const Dx = "framePacing";

    function Yx(ww, dw) {
      const xw = Sx("webgpu" === (null === dw || void 0 === dw ? void 0 : dw.backend) ? dw : null, ww, Dx, (ww => /^\d{1,9}$/.test(ww)));
      return null !== xw ? Number(xw) : "webgpu" === (null === dw || void 0 === dw ? void 0 : dw.backend) && "vega_webgpu_pacing" === dw.vegaArm ? Nd : void 0
    }

    function tx() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
      try {
        return "webgpu" === rd(new URLSearchParams(ww).get(Hw.d))
      } catch {
        return !1
      }
    }

    function cx(ww) {
      return !!nx(ww) || ww instanceof Error && !(ww instanceof WebAssembly.RuntimeError) && ww.message.startsWith(`${aw.I.RenderSurfaceUnusable}:`)
    }
    const Mx = /^GPU(?:CommandEncoder\.(?:beginRenderPass|beginComputePass|finish)|RenderBundleEncoder\.finish|Texture\.createView): Unable to /;

    function nx(ww) {
      const dw = ww instanceof hw.e ? ww.trap : ww,
        {
          name: xw,
          message: sw
        } = null !== dw && void 0 !== dw ? dw : {};
      return "InvalidStateError" === xw && "string" === typeof sw && (sw.startsWith("GPUDevice.") || Mx.test(sw))
    }

    function Vx(ww, dw) {
      return ww === Px ? cx(dw) ? "start_failed" : null : nx(dw) ? "frames_refused" : null
    }

    function Ix(ww) {
      const dw = ww;
      return "function" === typeof dw.nZ && "function" === typeof dw.FX ? dw : null
    }

    function Nx(ww) {
      return "function" === typeof ww.iD ? ww : null
    }
    const Px = "openRenderer";
    const yx = 5e3,
      Ex = 15e3;
    async function fx(ww, dw, xw, sw, Kw, ow) {
      const vw = () => (0, jw.m)(function(ww, dw, xw, sw, Kw, ow) {
          const vw = (0, hw.i)(ww, dw, (() => ww.iD(xw, sw, Kw, ow.indirectHangs, ow.storagePullBreaks, ow.splitPassBreaks, ow.earlySky, ow.instancedTerrain, ow.cellLight, ow.framesAhead, ow.webGpuRestores, ow.bufferCopiesCrash, ow.khrWarmLinks, ow.heldFrames, ow.lifeformFold, ow.underwaterTwins, ow.iosWebKit15, ow.firstInstanceBreaks, ow.ios15SerialLinks))),
            {
              firstVertex: Ow
            } = ow,
            Ww = void 0 !== ww.mdw;
          return void 0 !== Ow || Ww ? vw.then((ww => (void 0 !== Ow && (0, uw.c)(xw, Ow), Ww && (0, rw.d)(xw), ww))) : vw
        }(ww, dw, xw, sw, Kw, ow), Ex, `${aw.I.RenderSurfaceUnusable}: the renderer didn't open in ${Ex/1e3} s`, px),
        Ow = new qw.f(xw);
      try {
        return await vw()
      } catch (Ww) {
        if (!(0, qw.h)(Ww)) throw Ww;
        const ww = await Ow.waitForRestore();
        if ("restored" !== ww) throw Ww.message += "not_restored" === ww ? `; not restored in ${qw.e/1e3} s` : "; no loss event", Ww;
        return console.info("[bloxd-wasm-client] the WebGL context was handed over lost and the browser restored it: opening again"), await vw()
      } finally {
        Ow.stop()
      }
    }
    async function Jx(ww, dw, xw, sw, Kw, ow) {
      if ("function" !== typeof ww.Iww) throw new Error("this core has no set_renderer");
      const vw = await fx(dw, Px, xw, Kw, sw, ow);
      try {
        ww.Iww(vw)
      } catch (Ow) {
        throw px(vw), Ow
      }
    }

    function px(ww) {
      try {
        ww.free()
      } catch {}
    }
  },
  42468: (ww, dw, xw) => {
    xw.d(dw, {
      B: () => Dw,
      c: () => sw,
      f: () => Mw,
      i: () => Yw,
      m: () => tw,
      o: () => bw,
      s: () => mw,
      w: () => Cw,
      x: () => Hw
    });
    class sw extends Error {
      constructor(ww) {
        super(`the join's code did not load: ${ww instanceof Error?ww.message:String(ww)}`, {
          cause: ww
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === ww || void 0 === ww ? void 0 : ww.request
      }
    }
    let Kw = null,
      ow = null,
      vw = null;
    const Ow = [];
    let Ww = null;

    function Sw(ww, dw) {
      try {
        ww(dw)
      } catch (xw) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", xw)
      }
    }

    function Cw() {
      return Ww
    }

    function Hw(ww) {
      null === Ww ? Ow.push(ww) : Sw(ww, Ww)
    }

    function bw(ww) {
      return Kw ??= Promise.all([xw.e(102), xw.e(139), xw.e(227), xw.e(106), xw.e(265), xw.e(308), xw.e(166), xw.e(291), xw.e(136), xw.e(347), xw.e(348), xw.e(312), xw.e(111), xw.e(113), xw.e(290), xw.e(170), xw.e(269), xw.e(60), xw.e(127), xw.e(349), xw.e(335), xw.e(322), xw.e(307), xw.e(82)]).then((() => xw(45825))).then((dw => {
        dw.loadAudio(ww), Ww = dw;
        for (const ww of Ow.splice(0)) Sw(ww, dw);
        return dw
      })).catch((ww => {
        throw Kw = null, ww
      })), Kw
    }
    async function mw(ww, dw) {
      try {
        const xw = await bw(ww);
        await xw.loadClientGame(dw)
      } catch (xw) {
        throw new sw(xw)
      }
    }

    function Dw(ww, dw) {
      ow = {
        running: ww,
        shell: dw
      }
    }

    function Yw() {
      return vw
    }
    async function tw(ww) {
      const dw = ow;
      if ((null === dw || void 0 === dw ? void 0 : dw.running) !== ww) throw new Error("the core's session has ended");
      const xw = await bw(dw.shell.audio).catch((ww => {
        throw new sw(ww)
      }));
      if (null !== vw) return vw;
      if (ow !== dw || ww.isStopped) throw new Error("the core stopped while the game code loaded");
      if (vw = xw.startGameHost(ww, dw.shell), null === vw) throw new Error("the core's shared tables didn't read, so the game can't start");
      return vw
    }

    function Mw() {
      null !== vw && (null !== Ww ? Ww.endGameHost(vw) : vw.closeGame()), vw = null, ow = null
    }
  },
  42301: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => sw
    });
    const sw = {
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
  42341: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Yw,
      h: () => Mw,
      k: () => Ow
    });
    var sw = xw(8244),
      Kw = xw(6402),
      ow = xw(1133),
      vw = xw(6419);

    function Ow() {
      return (0, Kw.j)() || (0, vw.shaderPackPresetV2ArmLowAppliesOnGl)() || (0, ow.g)() ? "low" : "classic"
    }
    const Ww = {
        classic: 0,
        low: 1
      },
      Sw = 0,
      Cw = 1,
      Hw = 2,
      bw = 3,
      mw = {
        [Cw]: "another build's",
        [Hw]: "altered",
        [bw]: "not a look's file"
      },
      Dw = {};

    function Yw(ww) {
      const dw = Dw[ww] ??= ("low" === ww ? xw.e(46).then((() => xw.t(45780, 17))) : xw.e(45).then((() => xw.t(45785, 17)))).then((ww => {
        let {
          default: dw
        } = ww;
        return dw
      }));
      return dw.catch((() => {
        Dw[ww] === dw && delete Dw[ww]
      })), dw
    }
    class tw {
      constructor(ww) {
        this.module = ww, this.loading = {}
      }
      gM() {
        return this.module.gM()
      }
      loaded(ww) {
        return this.module.Cdw(Ww[ww])
      }
      ensure(ww) {
        if (this.loaded(ww)) return Promise.resolve();
        const dw = this.loading[ww] ??= Yw(ww).then((dw => {
          var xw;
          const Kw = this.module.Hdw(Ww[ww], dw);
          if (Kw !== Sw) throw Kw === Hw && (0, sw.g)("bloxd_wasm_webgl", "optional"), new Error(`WebGL2's ${ww} look's file was refused (${null!==(xw=mw[Kw])&&void 0!==xw?xw:Kw})`)
        }));
        return dw.catch((() => {
          this.loading[ww] === dw && delete this.loading[ww]
        })), dw
      }
    }

    function Mw(ww) {
      const dw = ww;
      return "function" !== typeof dw.Hdw || "function" !== typeof dw.Cdw ? null : new tw(dw)
    }
  },
  42348: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Ww,
      e: () => Cw,
      h: () => Sw
    });
    var sw = xw(1708),
      Kw = xw(1061);
    const ow = "wasmNoContextWaited",
      vw = "wasmNoContextBlockedAt",
      Ow = Kw.c + 1e4;

    function Ww(ww, dw) {
      return ww && (0, sw.h)(vw, dw, sw.e), (0, sw.h)(ow, dw, sw.e) ? "full" : ww && Sw(dw) > 0 ? "blockLeft" : null
    }

    function Sw(ww) {
      var dw;
      const xw = Number(null !== (dw = (0, sw.q)((0, sw.A)(), vw)) && void 0 !== dw ? dw : NaN) + Ow - ww;
      return xw > 0 && xw <= Ow ? xw : 0
    }

    function Cw() {
      try {
        var ww;
        null === (ww = (0, sw.A)()) || void 0 === ww || ww.removeItem(vw)
      } catch {}
    }
  },
  42323: (ww, dw, xw) => {
    xw.d(dw, {
      A: () => nw,
      c: () => Cw,
      d: () => Ww,
      f: () => Sw,
      h: () => Dw,
      j: () => Mw,
      m: () => mw,
      q: () => tw,
      r: () => Yw,
      s: () => bw,
      t: () => Hw,
      x: () => Vw
    });
    var sw = xw(6452),
      Kw = xw(858),
      ow = xw(106);
    const vw = 1,
      Ow = 3,
      Ww = 4,
      Sw = 8,
      Cw = 16,
      Hw = 32,
      bw = 64,
      mw = 128,
      Dw = 512,
      Yw = 256,
      tw = 1024,
      Mw = 2048;

    function nw(ww, dw) {
      return 0 === dw ? ww : (null !== ww && void 0 !== ww ? ww : 0) | dw
    }

    function Vw(ww) {
      var dw;
      const xw = (0, ow.pageOperatingSystem)();
      return null !== (dw = function(ww, dw, xw, sw) {
        return (xw ? sw : "android" === dw) && "webgl" === ww ? vw : void 0
      }(ww, xw, (0, ow.isMobileApp)(), (0, sw.e)())) && void 0 !== dw ? dw : function(ww, dw, xw) {
        return "windows" !== dw || "webgl" !== ww && "webgpu" !== ww || "capped" !== xw ? void 0 : Ow
      }(ww, xw, Kw.c.cpu_warm_links_v1)
    }
  },
  42291: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => md,
      f: () => vd,
      i: () => nd,
      k: () => sd,
      m: () => Id,
      p: () => cd,
      q: () => xd,
      s: () => od,
      u: () => wd,
      y: () => Sd,
      C: () => Hd,
      G: () => Td,
      K: () => Ud,
      M: () => pd,
      P: () => td,
      T: () => Od,
      X: () => Dd,
      _: () => jd,
      bb: () => Ad,
      db: () => Yd,
      gb: () => Nd,
      ib: () => Md,
      lb: () => bd,
      ob: () => hd
    });
    var sw = xw(149),
      Kw = xw(14),
      ow = xw(7161),
      vw = xw(106),
      Ow = xw(850),
      Ww = xw(6468),
      Sw = xw(2682),
      Cw = xw(7475),
      Hw = xw(1065),
      bw = xw(1061),
      mw = xw(30),
      Dw = xw(2680),
      Yw = xw(1049),
      tw = xw(42294),
      Mw = xw(42341),
      nw = xw(42348),
      Vw = xw(42319),
      Iw = xw(42354),
      Nw = xw(42323),
      Pw = xw(858),
      yw = xw(42370);
    const Ew = 1,
      fw = new Set(["intel_gen7_8", "intel_gen9"]),
      Jw = new Set(["intel_gen11", "intel_xe_lp", "other_intel"]),
      pw = fw;

    function Tw(ww, dw, xw) {
      return "webgl" === ww && "windows" === dw ? xw() : null
    }

    function Uw(ww) {
      return function(ww, dw, xw, sw) {
        const Kw = Tw(ww, dw, sw);
        if (null !== Kw) return fw.has(Kw) || Jw.has(Kw) && "capped" === xw ? Ew : void 0
      }(ww.backend, (0, vw.pageOperatingSystem)(), Pw.c.khr_warm_links_v1, (() => (0, yw.b)(ww)))
    }

    function iw(ww, dw, xw) {
      const sw = Tw(ww, dw, xw);
      return null !== sw && Jw.has(sw)
    }

    function aw(ww) {
      const {
        khr_warm_links_v1: dw,
        khr_later_links_v1: xw
      } = Pw.c;
      return sw = ww.backend, Kw = (0, vw.pageOperatingSystem)(), ow = xw, Ow = () => (0, yw.b)(ww), "capped" === dw && "side_by_side" === ow && iw(sw, Kw, Ow) ? Nw.j : 0;
      var sw, Kw, ow, Ow
    }

    function Aw(ww) {
      return function(ww, dw, xw) {
        if ("android" === dw) return !1;
        const sw = Tw(ww, dw, xw);
        return (null === sw || !pw.has(sw)) && void 0
      }(ww.backend, (0, vw.pageOperatingSystem)(), (() => (0, yw.b)(ww)))
    }
    var jw = xw(42375),
      hw = (xw(42423), xw(42569)),
      qw = xw(997),
      uw = xw(1005),
      rw = xw(879),
      lw = xw(924);
    const kw = new Set(["windows", "macos", "chrome_os"]);

    function Qw() {
      const ww = (0, vw.getOperatingSystem)();
      if ((0, vw.isWebKit)()) return {
        vendor: "apple",
        family: "apple",
        gpuClass: "ios" === ww ? "ios" : "other",
        os: ww
      };
      if (!(0, vw.isBlink)() || !kw.has(ww)) return null;
      const dw = (0, Ow.s)();
      if (!dw || "none" !== (0, lw.d)(dw)) return null;
      const xw = (0, uw.o)(dw.vendor, dw.renderer),
        sw = (0, qw.r)("");
      return "unknown" === xw || "other" === xw || null === sw ? null : {
        vendor: (0, vw.normaliseGpuVendor)(dw.vendor),
        family: xw,
        gpuClass: sw,
        os: ww
      }
    }

    function Rw() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          ...(0, tw.f)(),
          override: () => (0, tw.L)(!1)
        },
        dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Qw;
      try {
        const xw = dw();
        if (null === xw) return !1;
        const sw = (0, tw.Fb)(ww);
        if (!("gpu" in sw) || sw.heldBack && (!ww.windows() || !(0, tw.p)(xw.family))) return !1;
        if ("windows" === xw.os && "qualcomm" === xw.vendor && void 0 === (0, tw.h)(ww, sw)) return !1;
        const Kw = "windows" === xw.os && "intel_gen9" === xw.family,
          ow = {
            intelGen9: Kw,
            webGlArm: Kw ? null : (0, tw.n)(xw.gpuClass, xw.family, rw.siteUsed),
            webGlDefaultFamily: (0, tw.zb)(xw.os, xw.family)
          };
        return null === (0, tw.k)(sw.source, ow, ww)
      } catch (xw) {
        return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", xw), !1
      }
    }
    var zw = xw(42400),
      ew = xw(2424),
      Gw = xw(1101);

    function Fw(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      switch (ww) {
        case "override":
          return `override:${null!==dw&&void 0!==dw?dw:"unknown"}`;
        case "setting":
          return `setting:${(0,Gw.l)(!1,xw)}`;
        case "claim":
          return "claim:diag";
        case "pack":
        case "default":
          return ww;
        default:
          return ww
      }
    }
    var Zw = xw(42331);
    const Xw = "wasmJoinBuild";
    let Bw = null,
      Lw = null,
      gw = null;

    function wd(ww) {
      gw = ww
    }
    let dd = !1;

    function xd() {
      dd = !0
    }

    function sd() {
      return dd
    }
    let Kd = !1;

    function od() {
      Kd = !0
    }

    function vd() {
      return Kd
    }

    function Od() {
      return gw
    }
    let Wd = null;

    function Sd(ww) {
      Wd = ww, (0, Hw.e)(ww), Dw.e.noteOpened()
    }
    const Cd = "wasmClientRenderLost";

    function Hd() {
      mw.n.setItem(Cd, !0)
    }

    function bd() {
      return !0 === mw.n.getItem(Cd)
    }

    function md() {
      Wd = null
    }

    function Dd() {
      return Wd
    }

    function Yd() {
      if (null === Bw) {
        mw.k.removeItem("wasmLastPick"), mw.k.removeItem("wasmGuessVerdict");
        try {
          localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
        } catch {}(0, Hw.i)(), Bw = (0, Yw.j)().then((() => (0, tw.D)(jw.f))).then((ww => (Dw.e.notePick(ww, (0, vw.pageOperatingSystem)()), function(ww) {
          if (null !== ww && !("missing" in ww) && "not_requested" === ww.reason) try {
            (0, ew.h)({
              id: "device.webgpu_not_requested",
              value: Fw(ww.source, (0, tw.I)())
            })
          } catch (dw) {
            console.error("Failed to report device.webgpu_not_requested", dw)
          }
        }(ww), xw.e(356).then((() => xw(45777))).then((ww => {
          let {
            scheduleWebGpuOffReset: dw
          } = ww;
          dw()
        }), (ww => {
          console.warn("The WebGPU setting's off reset didn't load", ww)
        })), null === ww || (0, tw.s)(ww) && (0, tw.v)(ww) || (0, nw.e)(), null === ww || (0, tw.s)(ww) || (Lw = hw.c[ww.backend], (0, Cw.q)(ww), Kw.c.followGameGpu("webgpu" === ww.backend ? ww.adapter : null), "webgpu" === ww.backend && (0, zw.i)()), ww)))
      }
      return Bw
    }

    function td() {
      return Lw
    }

    function cd(ww) {
      return ww ? ww.load() : Promise.resolve().then((function() {
        var ww = new Error("Cannot find module '@bloxd/wasm/client'");
        throw ww.code = "MODULE_NOT_FOUND", ww
      })).then((ww => ww.bloxdWasmClient))
    }

    function Md(ww) {
      mw.k.setItem(Xw, ww)
    }

    function nd() {
      return null !== mw.k.getItem(Xw)
    }

    function Vd(ww, dw) {
      const xw = mw.k.getItem(Xw);
      return null === xw ? function(ww) {
        if (!1 === (0, Ow.r)()) return "webgl1";
        if (void 0 !== (0, sw.e)(ww, "webgpu") && Rw()) return "webgpu";
        return function() {
          try {
            return (0, tw.Bb)((0, vw.getOperatingSystem)(), Ow.l)
          } catch (ww) {
            return console.warn("[bloxd-wasm-client] the WebGL1 guess failed: guessing WebGL2", ww), !1
          }
        }() ? "webgl1" : "webgl"
      }(ww) : "none" === xw ? null : "string" === typeof xw && void 0 !== (0, sw.e)(ww, xw) ? xw : (dw && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(xw)}, is none of this client's: guessing WebGL2's`), "webgl")
    }
    async function Id() {
      if (null === jw.f) return cd(null);
      const ww = Vd(jw.f, !0);
      return "webgl" === ww && (0, Mw.e)((0, Mw.k)()).catch((() => {})), null === ww ? null : jw.f[ww]()
    }

    function Nd() {
      if (null !== Bw || null === jw.f) return;
      const ww = Vd(jw.f, !1);
      ("webgl" === ww || "webgpu" === ww && (0, Ow.n)()) && (0, Zw.e)()
    }
    let Pd = null,
      yd = null,
      Ed = !1,
      fd = null,
      Jd = null;

    function pd() {
      return Pd ??= Yd().then((async ww => {
        const dw = null !== ww && !(0, tw.s)(ww),
          xw = dw ? Uw(ww) : void 0,
          sw = dw && (0, Sw.b)(),
          Kw = {
            indirectHangs: dw && await (0, tw.T)(ww, window.location.search),
            storagePullBreaks: dw && (0, tw.lb)(ww, window.location.search),
            firstInstanceBreaks: dw && (0, tw.Q)(ww, window.location.search),
            splitPassBreaks: dw && (0, tw.jb)(ww, window.location.search),
            earlySky: dw && (0, tw.N)(ww, window.location.search),
            instancedTerrain: dw ? (0, tw.X)(ww, window.location.search) : null,
            cellLight: dw && await (0, ow.j)("cellLight"),
            framesAhead: (0, tw.m)(window.location.search, dw ? ww : null),
            webGpuRestores: !dw || (0, tw.pb)(ww, (0, Iw.b)()),
            bufferCopiesCrash: dw && (0, tw.M)(ww, window.location.search),
            firstVertex: dw ? (0, Vw.d)(ww.backend, window.location.search) : void 0,
            khrWarmLinks: xw,
            underwaterTwins: dw ? Aw(ww) : void 0,
            heldFrames: dw ? (0, Nw.A)((0, Nw.x)(ww.backend), (0, tw.cb)(ww, window.location.search) | (0, tw.ob)(ww, window.location.search) | (0, tw.fb)(ww, window.location.search) | aw(ww)) : void 0,
            lifeformFold: dw ? (0, tw.$)(ww, window.location.search, sw) : null,
            iosWebKit15: dw ? sw : void 0,
            ios15SerialLinks: sw ? (0, Ww.k)() : void 0
          };
        return yd = Kw.indirectHangs, Ed = dw && function(ww) {
          return iw(ww.backend, (0, vw.pageOperatingSystem)(), (() => (0, yw.b)(ww)))
        }(ww), fd = !Kw.webGpuRestores, Jd = dw && "webgpu" === ww.backend && null !== ww.adapter && (0, bw.H)(ww.adapter), Kw
      })), Pd
    }

    function Td() {
      return yd
    }

    function Ud() {
      return Ed
    }

    function Ad() {
      return fd
    }

    function jd() {
      return Jd
    }
    async function hd() {
      const ww = null === Bw ? null : await Bw;
      return null !== ww && (0, tw.s)(ww) && (Bw = null, Pd = null, yd = null, fd = null), Yd()
    }
  },
  42319: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Ow,
      d: () => ow
    });
    var sw = xw(1005);
    const Kw = "provokingVertex";

    function ow(ww, dw) {
      if ("webgl" !== ww) return;
      const xw = new URLSearchParams(dw).get(Kw);
      return "first" === xw || "last" !== xw && null
    }
    const vw = new WeakSet;

    function Ow(ww, dw) {
      var xw, Kw;
      let ow = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (xw = null === (Kw = globalThis.navigator) || void 0 === Kw ? void 0 : Kw.userAgent) && void 0 !== xw ? xw : "";
      try {
        !1 === dw || vw.has(ww) || (vw.add(ww), ww.addEventListener("webglcontextrestored", (() => {
          Ow(ww, dw, ow)
        })));
        const xw = ww.getContext("webgl2");
        if (null === xw || xw.isContextLost()) return !1;
        if (!(null !== dw && void 0 !== dw ? dw : function(ww, dw) {
            var xw, Kw;
            const ow = ww.getExtension("WEBGL_debug_renderer_info");
            if (null === ow) return !1;
            return function(ww, dw, xw) {
              return xw.includes("Windows") && "adreno_6" === (0, sw.o)(ww, dw)
            }(String(null !== (xw = ww.getParameter(ow.UNMASKED_VENDOR_WEBGL)) && void 0 !== xw ? xw : ""), String(null !== (Kw = ww.getParameter(ow.UNMASKED_RENDERER_WEBGL)) && void 0 !== Kw ? Kw : ""), dw)
          }(xw, ow))) return !1;
        const Kw = xw.getExtension("WEBGL_provoking_vertex");
        return null !== Kw && (Kw.provokingVertexWEBGL(Kw.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
      } catch (Ww) {
        return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", Ww), !1
      }
    }
  },
  42334: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Sw,
      e: () => Ow,
      g: () => Cw,
      h: () => vw
    });
    var sw = xw(1079),
      Kw = xw(1089);
    let ow;

    function vw(ww) {
      var dw;
      const xw = ow;
      return ow = void 0, null !== (dw = Ww(ww)) && void 0 !== dw ? dw : xw
    }

    function Ow(ww) {
      let dw;
      try {
        dw = Ww(ww), void 0 !== dw && (ow = dw, (0, Kw.h)((0, sw.r)(dw.reason, dw.message)))
      } catch (xw) {
        console.warn("Couldn't keep the WebGPU loss's cause", xw)
      }
      return dw
    }

    function Ww(ww) {
      var dw;
      const xw = null === ww || void 0 === ww || null === (dw = ww.YL) || void 0 === dw ? void 0 : dw.call(ww),
        sw = null === ww || void 0 === ww ? void 0 : ww.dL();
      if (void 0 === sw) return;
      const Kw = new Error(sw);
      return void 0 !== xw && (Kw.reason = xw), Kw
    }

    function Sw(ww) {
      return ww instanceof Error ? ww : void 0
    }

    function Cw(ww, dw) {
      return "lost" !== ww && "frames_refused" !== ww ? {} : (0, sw.r)("frames_refused" === ww ? ww : null === dw || void 0 === dw ? void 0 : dw.reason, null === dw || void 0 === dw ? void 0 : dw.message)
    }
  },
  42375: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => vw,
      f: () => ow
    });
    var sw = xw(42380);
    const Kw = new WeakSet;
    const ow = {
        webgpu: async () => (function() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
          if (void 0 === ww || Kw.has(ww.prototype)) return;
          Kw.add(ww.prototype);
          const dw = ww.prototype.requestDevice;
          ww.prototype.requestDevice = function(ww) {
            var xw;
            const Kw = null !== (xw = null === ww || void 0 === ww ? void 0 : ww.requiredLimits) && void 0 !== xw ? xw : {},
              ow = Object.keys(Kw).filter((ww => !(ww in this.limits)));
            if (0 === ow.length) return dw.call(this, ww);
            const vw = Object.fromEntries(Object.entries(Kw).filter((ww => {
              let [dw] = ww;
              return dw in this.limits
            })));
            return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${ow.join(", ")}`), (0, sw.reportDroppedRequiredLimits)(ow), dw.call(this, {
              ...ww,
              requiredLimits: vw
            })
          }
        }(), (await xw.e(7).then((() => xw(45787)))).bloxdWasmWebgpu),
        webgl: async () => (await xw.e(5).then((() => xw(45800)))).bloxdWasmWebgl,
        webgl1: async () => (await xw.e(6).then((() => xw(45807)))).bloxdWasmWebgl1
      },
      vw = async () => (await xw.e(4).then((() => xw(45815)))).compileAnimationPackInWasm
  },
  42370: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Sw
    });
    var sw = xw(1005),
      Kw = xw(106),
      ow = xw(850);
    const vw = new Set(["android", "ios"]);
    let Ow = null;

    function Ww() {
      return Ow ??= function() {
        let ww = null;
        try {
          var dw, xw, Kw;
          const vw = document.createElement("canvas"),
            Ow = {
              powerPreference: ow.d
            };
          if (ww = null !== (dw = vw.getContext("webgl2", Ow)) && void 0 !== dw ? dw : vw.getContext("webgl", Ow), !ww) return null;
          const Ww = ww.getExtension("WEBGL_debug_renderer_info");
          if (!Ww) return "unknown";
          const Sw = String(null !== (xw = ww.getParameter(Ww.UNMASKED_RENDERER_WEBGL)) && void 0 !== xw ? xw : "");
          return "" === Sw ? "unknown" : (0, sw.o)(String(null !== (Kw = ww.getParameter(Ww.UNMASKED_VENDOR_WEBGL)) && void 0 !== Kw ? Kw : ""), Sw)
        } catch {
          return null
        } finally {
          try {
            var vw, Ow;
            null === (vw = ww) || void 0 === vw || null === (Ow = vw.getExtension("WEBGL_lose_context")) || void 0 === Ow || Ow.loseContext()
          } catch {}
        }
      }(), Ow
    }

    function Sw(ww) {
      const dw = (0, Kw.pageOperatingSystem)();
      return null === dw ? null : function(ww, dw, xw) {
        const Kw = "software_adapter" === ww.reason ? null : ww.adapter,
          ow = null === Kw || "" === Kw.vendor ? null : (0, sw.l)(Kw.vendor, Kw.architecture);
        return null !== ow && "other_intel" !== ow ? ow : vw.has(dw) ? null : xw()
      }(ww, dw, Ww)
    }
  },
  42331: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Ow,
      i: () => Ww
    });
    var sw = xw(850);
    let Kw = !1;

    function ow() {
      let ww = null;
      try {
        return ww = document.createElement("canvas").getContext("webgl2"), null !== ww
      } catch {
        return !1
      } finally {
        try {
          var dw, xw;
          null === (dw = ww) || void 0 === dw || null === (xw = dw.getExtension("WEBGL_lose_context")) || void 0 === xw || xw.loseContext()
        } catch {}
      }
    }

    function vw() {
      "hidden" === document.visibilityState && (Kw = !1, document.removeEventListener("visibilitychange", vw))
    }

    function Ow() {
      Kw || "visible" !== document.visibilityState || !(0, sw.n)() && !ow() || (Kw = !0, document.addEventListener("visibilitychange", vw))
    }

    function Ww() {
      return Kw || ow()
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);