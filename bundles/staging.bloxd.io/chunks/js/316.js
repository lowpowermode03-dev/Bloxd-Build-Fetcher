export const id = 316;
export const ids = [316];
export const modules = {
  42680: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => dm,
      d: () => Fm,
      g: () => Dm,
      j: () => xm,
      l: () => Bm,
      m: () => Lm
    });
    class dm extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function xm(mm) {
      return mm instanceof RangeError && /call stack/i.test(mm.message) || mm instanceof Error && "InternalError" === mm.name && /recursion/i.test(mm.message)
    }
    const Am = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function Dm(mm) {
      var Hm;
      return mm instanceof WebAssembly.RuntimeError || mm instanceof dm || xm(mm) && Am.test(null !== (Hm = mm.stack) && void 0 !== Hm ? Hm : "")
    }

    function Bm(mm, Hm) {
      if (Dm(mm)) throw mm;
      console.error(Hm, mm)
    }

    function Pm(mm, Hm, Um, xm, Am) {
      if (Hm % xm !== 0 || Hm + Um > mm.byteLength) throw new dm(`${Am}: ${Um} bytes at ${Hm}, ${xm}-aligned, outside ${mm.byteLength} bytes of memory`)
    }

    function Lm(mm, Hm, Um, dm, xm) {
      return 0 === Um ? null : (Pm(Hm, Um, dm * mm.BYTES_PER_ELEMENT, mm.BYTES_PER_ELEMENT, xm), new mm(Hm, Um, dm))
    }

    function Fm(mm, Hm, Um, dm, xm) {
      return 0 === Hm ? null : (Pm(mm, Hm, Um, dm, xm), new DataView(mm, Hm, Um))
    }
  },
  42528: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => MU,
      h: () => aH,
      k: () => cU,
      n: () => jH,
      p: () => rH,
      s: () => SH,
      w: () => aU,
      x: () => vH,
      z: () => cH,
      C: () => sU,
      D: () => LU,
      G: () => FU,
      I: () => IU,
      M: () => RU,
      Q: () => qU,
      U: () => EH,
      W: () => TH,
      X: () => nH,
      $: () => ZH,
      ab: () => iH,
      db: () => wH,
      gb: () => GH,
      hb: () => OH,
      lb: () => HU,
      nb: () => UU,
      ob: () => pU,
      rb: () => dU,
      sb: () => xU,
      vb: () => mU,
      wb: () => fH,
      zb: () => AU,
      Db: () => DU,
      Fb: () => LH,
      Hb: () => FH,
      Jb: () => hU,
      Mb: () => MH,
      Nb: () => qH,
      Rb: () => kU,
      Vb: () => gH,
      Xb: () => NU,
      bc: () => bH,
      $b: () => hH
    });
    var dm = Um(831),
      xm = Um(483),
      Am = Um(934),
      Dm = Um(936),
      Bm = Um(14),
      Pm = Um(2342),
      Lm = Um(1612),
      Fm = Um(7607),
      hm = Um(996),
      bm = Um(992),
      am = Um(6409),
      km = Um(92),
      Rm = Um(825),
      lm = Um(843),
      Im = Um(986),
      Nm = Um(25),
      sm = Um(977),
      pm = Um(807),
      Mm = Um(6637),
      Km = Um(6878),
      Qm = Um(6401),
      qm = Um(1031),
      cm = Um(1045),
      Xm = Um(959),
      tm = Um(966),
      jm = Um(816),
      Zm = Um(812),
      Cm = Um(809),
      nm = Um(8576),
      om = Um(42533),
      zm = Um(1120),
      Jm = Um(42539),
      um = Um(42546),
      Tm = Um(42550),
      em = Um(39933),
      Sm = Um(42558),
      rm = Um(39948),
      gm = Um(42567);
    const ym = 64,
      Em = 5e3,
      Vm = 8,
      Wm = 4,
      Om = ym * Wm,
      fm = [0, 0, 0, 255],
      Gm = [{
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
      wm = 4,
      Ym = [{
        x: 16,
        y: 16,
        color: Gm[0].color
      }, {
        x: 48,
        y: 16,
        color: Gm[1].color
      }, {
        x: 16,
        y: 48,
        color: Gm[2].color
      }, {
        x: 48,
        y: 48,
        color: Gm[3].color
      }, {
        x: 28,
        y: 28,
        color: Gm[4].color
      }, {
        x: 35,
        y: 35,
        color: Gm[4].color
      }, {
        x: 0,
        y: 0,
        color: fm
      }, {
        x: 63,
        y: 63,
        color: fm
      }, {
        x: 1,
        y: 32,
        color: fm
      }, {
        x: 32,
        y: 1,
        color: fm
      }, {
        x: 32,
        y: 62,
        color: fm
      }, {
        x: 62,
        y: 32,
        color: fm
      }],
      im = "\n@group(0) @binding(0) var<storage, read> rects: array<vec4f>;\n\nstruct Out {\n\t@builtin(position) position: vec4f,\n\t@location(0) color: vec4f,\n}\n\n@vertex\nfn vs(@location(0) corner: vec2f, @location(1) color: vec4f, @builtin(instance_index) instance: u32) -> Out {\n\tlet rect = rects[instance];\n\tvar out: Out;\n\tout.position = vec4f(rect.xy + corner * rect.zw, 0.0, 1.0);\n\tout.color = color;\n\treturn out;\n}\n\n@fragment\nfn fs(@location(0) color: vec4f) -> @location(0) vec4f {\n\treturn color;\n}\n";
    async function mH(mm, Hm) {
      const Um = "rgba8unorm";
      mm.pushErrorScope("validation");
      const dm = mm.createShaderModule({
          code: im
        }),
        xm = mm.createRenderPipeline({
          layout: "auto",
          vertex: {
            module: dm,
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
            module: dm,
            entryPoint: "fs",
            targets: [{
              format: Um
            }]
          },
          primitive: {
            topology: "triangle-list"
          },
          multisample: {
            count: 4
          }
        }),
        Am = (Hm, Um) => {
          const dm = mm.createBuffer({
            size: Um.byteLength,
            usage: Hm | GPUBufferUsage.COPY_DST
          });
          return mm.queue.writeBuffer(dm, 0, Um), dm
        },
        Dm = Am(GPUBufferUsage.VERTEX, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1])),
        Bm = Am(GPUBufferUsage.INDEX, new Uint16Array([0, 1, 2, 2, 1, 3])),
        Pm = Am(GPUBufferUsage.VERTEX, new Uint8Array(Gm.flatMap((mm => {
          let {
            color: Hm
          } = mm;
          return [...Hm]
        })))),
        Lm = Am(GPUBufferUsage.STORAGE, new Float32Array(Gm.flatMap((mm => {
          let {
            rect: Hm
          } = mm;
          return [...Hm]
        })))),
        Fm = mm.createBindGroup({
          layout: xm.getBindGroupLayout(0),
          entries: [{
            binding: 0,
            resource: {
              buffer: Lm
            }
          }]
        }),
        hm = mm => {
          mm.setPipeline(xm), mm.setBindGroup(0, Fm), mm.setVertexBuffer(0, Dm), mm.setVertexBuffer(1, Pm), mm.setIndexBuffer(Bm, "uint16")
        };
      let bm = null;
      if (Hm) {
        const Hm = mm.createRenderBundleEncoder({
          colorFormats: [Um],
          sampleCount: 4
        });
        hm(Hm), Hm.drawIndexedIndirect(Am(GPUBufferUsage.INDIRECT, new Uint32Array([6, wm, 0, 0, 0])), 0), bm = Hm.finish()
      }
      const am = [ym, ym],
        km = mm.createTexture({
          size: am,
          format: Um,
          sampleCount: 4,
          usage: GPUTextureUsage.RENDER_ATTACHMENT
        }),
        Rm = mm.createTexture({
          size: am,
          format: Um,
          usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.COPY_SRC
        }),
        lm = mm.createBuffer({
          size: Om * ym,
          usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
        }),
        Im = mm.createCommandEncoder(),
        Nm = Im.beginRenderPass({
          colorAttachments: [{
            view: km.createView(),
            resolveTarget: Rm.createView(),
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
      return hm(Nm), null === bm ? Nm.drawIndexed(6, wm) : (Nm.executeBundles([bm]), hm(Nm)), Nm.drawIndexed(6, 1, 0, 0, wm), Nm.end(), Im.copyTextureToBuffer({
        texture: Rm
      }, {
        buffer: lm,
        bytesPerRow: Om
      }, am), mm.queue.submit([Im.finish()]), null !== await mm.popErrorScope() ? "error" : (await lm.mapAsync(GPUMapMode.READ), new Uint8Array(lm.getMappedRange().slice(0)))
    }
    async function HH(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Em,
        dm = null,
        xm = !1;
      const Am = async () => {
        const Um = await mm.requestAdapter({
          powerPreference: Zm.d
        });
        if (null === Um) return "error";
        const Am = await Um.requestDevice();
        if (xm) return Am.destroy(), "timeout";
        dm = Am;
        const Dm = dm.lost.then((() => "error")),
          Bm = await Promise.race([mH(dm, Hm), Dm]);
        return "error" === Bm ? "error" : function(mm) {
          return !(mm.length < Om * ym) && Ym.every((Hm => {
            let {
              x: Um,
              y: dm,
              color: xm
            } = Hm;
            const Am = dm * Om + Um * Wm;
            return xm.every(((Hm, Um) => Math.abs(mm[Am + Um] - Hm) <= Vm))
          }))
        }(Bm) ? "pass" : "misdraw"
      };
      try {
        return await (0, zm.i)(Am(), Um, `the old Intel draw check didn't settle in ${Um/1e3} s`)
      } catch (Bm) {
        return Bm instanceof zm.g ? (xm = !0, "timeout") : (console.warn("The old Intel draw check failed.", Bm), "error")
      } finally {
        var Dm;
        null === (Dm = dm) || void 0 === Dm || Dm.destroy()
      }
    }
    const UH = "oldIntelDrawCheck";

    function dH() {
      try {
        return new URLSearchParams(window.location.search).has(UH)
      } catch {
        return !1
      }
    }
    async function xH(mm, Hm) {
      const Um = navigator.gpu,
        dm = void 0 === Um ? "error" : await HH(Um, Hm);
      return mm && (0, jm.E)(dm, Hm), (0, jm.g)(dm), console.info(`Old Intel draw check: ${dm}.`), dm
    }
    var AH = Um(42572);
    const DH = "bloxd-webgpuOffAfterLoss",
      BH = "context:webgl",
      PH = "probe:threw";

    function LH(mm) {
      return mm.includes("Web page caused context loss and was blocked")
    }

    function FH(mm) {
      return /\bGL_(?:VENDOR|RENDERER) = Disabled\b/.test(mm) || mm.includes("disabled by enterprise policy or commandline switch") || mm.includes("WebGL is currently disabled")
    }

    function hH() {
      const mm = document.createElement("canvas");
      let Hm = "";
      mm.addEventListener("webglcontextcreationerror", (mm => {
        Hm = mm.statusMessage
      }));
      try {
        var Um, dm;
        null === (Um = mm.getContext("webgl")) || void 0 === Um || null === (dm = Um.getExtension("WEBGL_lose_context")) || void 0 === dm || dm.loseContext()
      } catch (xm) {
        return String(xm)
      }
      return Hm
    }

    function bH(mm) {
      let Hm;
      try {
        Hm = mm.getContext("webgl", {
          powerPreference: Zm.d
        })
      } catch {
        Hm = null
      }
      if (null === Hm) return null;
      let Um = null;
      try {
        const mm = Hm.getParameter(Hm.MAX_TEXTURE_SIZE);
        Um = "number" === typeof mm && mm > 0 ? mm : null
      } catch {
        Um = null
      }
      try {
        var dm;
        null === (dm = Hm.getExtension("WEBGL_lose_context")) || void 0 === dm || dm.loseContext()
      } catch {}
      return Um
    }
    const aH = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]),
      kH = "mali_valhall",
      RH = "mali_bifrost",
      lH = "adreno_6",
      IH = new Map([
        ["intel_gen11", "gen11_low_webgl2"],
        ["intel_xe_lp", "n100_webgl2"]
      ]);
    const NH = new Set(["nvidia_pre_turing"]),
      sH = new Set(["intel_gen7_8"]),
      pH = new Set(["intel_gen11"]);

    function MH(mm, Hm) {
      return sH.has(Hm) || "chrome_os" === mm && pH.has(Hm)
    }
    const KH = 2,
      QH = new Set(["powervr_rogue"]);

    function qH(mm, Hm) {
      if ("chrome_os" !== mm) return !1;
      const Um = Hm();
      return null !== Um && QH.has((0, Dm.l)(Um.vendor, Um.renderer))
    }

    function cH(mm) {
      return NH.has(mm)
    }

    function vH(mm, Hm, Um) {
      if ("android_qualcomm" === mm && Hm === lH && "mobileAndroid" === Um) return "adreno6_webgl2";
      if (!aH.has(mm)) return null;
      if ("android_arm" === mm && Hm === RH) return "bifrost_webgl2";
      if ("chromeos_intel" === mm) return "cros_intel_webgl2";
      const dm = "windows_intel_low" === mm ? IH.get(Hm) : void 0;
      return void 0 !== dm ? dm : "android_arm" === mm && Hm === kH && "mobileAndroid" !== Um ? "webgpu_default" : "webgl_default"
    }

    function XH(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      return zH((() => {
        var Um, dm, xm, Bm;
        const Pm = null !== (Um = null === (dm = mm.info) || void 0 === dm ? void 0 : dm.vendor) && void 0 !== Um ? Um : "";
        return "windows" === (0, km.getOperatingSystem)() && "" !== Pm && "intel" !== (0, km.normaliseGpuVendor)(Pm) ? null : ((0, km.seedGpuVendor)(Pm), (0, cm.i)() ? "webgl_default" : vH((0, Am.j)(), function(mm, Hm, Um) {
          let dm = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          return Um !== RH || "" !== mm && !(0, Dm.q)(mm, RH) ? dm && null !== Um && (0, Dm.q)(mm, Um) ? Um : (0, Dm.i)(mm, Hm) : RH
        }(Pm, null !== (xm = null === (Bm = mm.info) || void 0 === Bm ? void 0 : Bm.architecture) && void 0 !== xm ? xm : "", (0, Dm.t)(), Hm), lm.siteUsed))
      }))
    }

    function tH(mm) {
      return zH((() => {
        var Hm;
        let Um = !1,
          xm = null;
        const Bm = function(mm, Hm, Um) {
          const dm = Hm.architecture.toLowerCase(),
            xm = mm => "" === dm || mm.includes(dm);
          if ("windows" !== mm || "amd" !== (0, km.normaliseGpuVendor)(Hm.vendor) || ![...Mm.d.values()].some(xm)) return !1;
          const Dm = Um(),
            Bm = null === Dm ? void 0 : (0, Am.l)(Dm.renderer),
            Pm = void 0 === Bm ? void 0 : Mm.d.get(Bm);
          return void 0 !== Pm && xm(Pm)
        }(null !== (Hm = (0, km.pageOperatingSystem)()) && void 0 !== Hm ? Hm : "other", mm, (() => {
          var mm;
          return Um = !0, xm = null !== (mm = (0, Zm.o)()) && void 0 !== mm ? mm : (0, Zm.C)(), xm
        }));
        if ((0, Mm.s)(Bm, Um ? function(mm, Hm, Um) {
            const dm = null === Um ? "unknown" : (0, Mm.h)(Um.renderer);
            return mm || "other" === dm && null !== Um && function(mm, Hm) {
              const Um = (0, Dm.l)(Hm.vendor, Hm.renderer),
                dm = (0, Dm.i)(mm.vendor, mm.architecture);
              if ("amd_gcn" === Um && "amd_gcn" === dm) return /vega/i.test(Hm.renderer);
              return "other_amd" === Um || ("other_amd" === dm ? (0, Dm.q)("amd", Um) : Um === dm)
            }(Hm, Um) ? dm : "unknown"
          }(Bm, mm, xm) : "" === mm.vendor ? "unknown" : "other"), !Bm) return null;
        const Pm = Rm.d.vega_igpu_webgpu_v1;
        return "vega_webgl2" !== Pm && dm.xb.has(Pm) ? "vega_webgl2" : Pm
      }))
    }

    function jH() {
      var mm;
      return {
        gpu: null !== (mm = navigator.gpu) && void 0 !== mm ? mm : null,
        webgl2: gm.g,
        webgl1: () => function(mm) {
          let Hm, Um = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : om.b;
          try {
            Hm = mm.getContext("webgl")
          } catch {
            Hm = null
          }
          if (null === Hm) return [BH];
          const dm = [];
          try {
            for (const xm of Um.extensions) null === Hm.getExtension(xm) && dm.push(xm);
            for (const [xm, Am] of Object.entries(Um.limits)) {
              const mm = Hm[xm],
                Um = "number" === typeof mm ? Hm.getParameter(mm) : null;
              ("number" !== typeof Um || Um < Am) && dm.push(`limit:${xm}`)
            }
            const mm = Hm.getShaderPrecisionFormat(Hm.VERTEX_SHADER, Hm.HIGH_FLOAT);
            (null === mm || mm.precision < Um.vertexHighFloatBits) && dm.push("precision:vertex_high_float")
          } catch {
            dm.push(PH)
          }
          try {
            var xm;
            null === (xm = Hm.getExtension("WEBGL_lose_context")) || void 0 === xm || xm.loseContext()
          } catch {}
          return dm
        }(document.createElement("canvas")),
        webgl1First: () => JH((() => qH((0, km.getOperatingSystem)(), Zm.C))),
        offAfterLoss: mm => JH((() => mm ? (0, sm.K)() : Bm.d.isWebGpuOffAfterLoss())),
        fewWasmMemories: tm.c,
        firefox148: Xm.e,
        winOldChromium: () => qm.m,
        oldIntelDriver: mm => JH((() => (0, pm.c)(mm))),
        intelGen9: mm => JH((() => (0, pm.o)(mm))),
        storeIntelGen9Verdict: mm => {
          Nm.f.setItem(pm.F, mm)
        },
        gpuClassWebGlArm: XH,
        storeGpuClassVerdict: mm => {
          Nm.f.setItem(pm.C, mm)
        },
        gpuClassOnWebGl: mm => (0, qm.c)(mm),
        webGlDefaultFamily: mm => {
          var Hm;
          const Um = (0, Dm.i)(mm.vendor, mm.architecture);
          return MH(null !== (Hm = (0, km.pageOperatingSystem)()) && void 0 !== Hm ? Hm : "other", Um) || "vega_webgl2" === tH(mm)
        },
        storeWebGlDefaultFamilyVerdict: mm => {
          Nm.f.setItem(pm.O, mm);
          const Hm = JH((() => {
            const Hm = (0, km.pageOperatingSystem)();
            if ("chrome_os" !== Hm && "windows" !== Hm) return !1;
            const Um = Nm.f.getItem(pm.C);
            if ("windows" === Hm && !Qm.c.has(Um)) return !1;
            const dm = (0, Zm.k)();
            return (0, Qm.e)({
              gpuClass: (0, Am.j)(),
              webGpuSettingOn: !0 === Nm.f.getItem(xm.Uc),
              classVerdict: Um,
              classVerdictOnWebGl: (0, qm.c)(Um),
              familyVerdictOnWebGl: mm,
              adapterFamily: null === dm ? null : (0, Dm.i)(dm.vendor, dm.architecture)
            })
          }));
          (0, Qm.h)(Hm)
        },
        vegaWebGpuArm: tH,
        storeOldIntelSeen: jm.e,
        oldIntelDefault: jm.A,
        oldIntelDrawCheck: xH,
        drawsIndirect: (mm, Hm) => !0 !== zH((() => Hm ? WH(mm) : VH(mm, window.location.search))),
        oldIntelPassDirect: jm.m,
        drawCheckAsked: dH,
        override: () => {
          var mm, Hm;
          const Um = oH();
          return CH ??= null !== (mm = null === Um || void 0 === Um ? void 0 : Um.from) && void 0 !== mm ? mm : null, null !== (Hm = null === Um || void 0 === Um ? void 0 : Um.asked) && void 0 !== Hm ? Hm : null
        },
        claimed: () => {
          const mm = uH((0, Lm.k)());
          return "webgpu" === mm && (0, cm.i)() ? null : mm
        },
        webGpuSetting: () => {
          if ((0, cm.i)()) return null;
          if ("setting" === (0, bm.o)()) return !1;
          const mm = Nm.f.getItem(xm.Uc);
          return "boolean" === typeof mm ? mm : null
        },
        heldBack: () => qm.g,
        storeHoldbackSpared: mm => {
          Nm.f.setItem(pm.A, mm)
        },
        intelGen9OnWebGl: () => qm.h,
        ya: () => JH((() => (0, am.f)(km.featureFlags.settings.canUseShaderPacks))),
        windows: () => JH((() => "windows" === (0, km.getOperatingSystem)())),
        defaultCompatibility: rm.d
      }
    }

    function ZH() {
      var mm, Hm;
      return null !== (mm = null === (Hm = oH(!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0])) || void 0 === Hm ? void 0 : Hm.asked) && void 0 !== mm ? mm : null
    }
    let CH = null;

    function nH() {
      return CH
    }

    function oH() {
      let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if ((0, Pm.q)("render") && "webgl1" === (0, Pm.n)("renderer")) return {
        asked: "webgl1",
        from: "debug"
      };
      const Hm = [
        ["url", () => new URLSearchParams(window.location.search).get(hm.e)],
        ["key", () => Nm.f.getItem(hm.h)],
        ["legacy", () => {
          const Hm = localStorage.getItem(DH);
          return null !== Hm && mm && localStorage.removeItem(DH), "1" === Hm ? "webgl2" : null
        }]
      ];
      for (const [Um, dm] of Hm) {
        let mm = null;
        try {
          mm = uH(dm())
        } catch {}
        if (null !== mm) return {
          asked: mm,
          from: Um
        }
      }
      return null
    }

    function zH(mm) {
      try {
        return mm()
      } catch {
        return null
      }
    }

    function JH(mm) {
      try {
        return mm()
      } catch {
        return !1
      }
    }

    function uH(mm) {
      return "lite" === mm ? "webgpu" : "webgl2" === mm || "babylon" === mm ? "webgl" : null
    }

    function TH(mm) {
      return "none" === mm || "compatibility_mode" === mm
    }
    async function eH() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jH();
      const Hm = await async function(mm) {
        var Hm, Um, dm, xm, Am, Bm, Pm, Lm, Fm, hm;
        const bm = gH(mm),
          {
            source: am
          } = bm,
          km = !bm.asked,
          Rm = "gpu" in bm && bm.heldBack;
        let lm = {};
        const Im = function(mm) {
          let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          return Rm && !TH(mm) ? {
            reason: "webgl_holdback",
            adapter: null,
            source: am
          } : {
            reason: mm,
            adapter: Hm,
            source: am,
            ...lm
          }
        };
        if (!("gpu" in bm)) return Im(bm.refused);
        let Nm;
        try {
          Nm = await (0, zm.i)((0, Cm.n)(bm.gpu, {
            compatibility: rH(mm, bm)
          }), KU, `requestAdapter didn't settle in ${KU/1e3} s`)
        } catch {
          return Im("adapter_error")
        }
        if ("string" === typeof Nm) return Im(Nm);
        const {
          adapter: sm,
          compatibility: pm
        } = Nm;
        pm && (lm = {
          featureLevel: "compatibility"
        });
        const Mm = (0, Cm.c)(sm);
        if ((0, Cm.i)(sm)) return Im("software_adapter", Mm);
        const Km = mm.windows() && cH((0, Dm.i)(Mm.vendor, Mm.architecture));
        if (mm.storeHoldbackSpared(Km), Rm && !Km) return Im("webgl_holdback");
        const Qm = mm.intelGen9(sm);
        mm.storeIntelGen9Verdict(Qm);
        const qm = Qm ? null : mm.gpuClassWebGlArm(sm, pm);
        mm.storeGpuClassVerdict(null !== qm && void 0 !== qm && qm);
        const cm = mm.webGlDefaultFamily(Mm);
        mm.storeWebGlDefaultFamilyVerdict(cm);
        const Xm = mm.oldIntelDriver(sm);
        null === (Hm = mm.storeOldIntelSeen) || void 0 === Hm || Hm.call(mm, Xm);
        const tm = km && Xm ? null !== (Um = null === (dm = mm.oldIntelDefault) || void 0 === dm ? void 0 : dm.call(mm)) && void 0 !== Um ? Um : "webgl2" : null,
          Zm = null === tm ? null : (0, jm.r)(tm);
        if (null !== Zm) return Im(Zm, Mm);
        const nm = Im(null !== (xm = SH(am, {
            intelGen9: Qm,
            webGlArm: qm,
            webGlDefaultFamily: cm
          }, mm)) && void 0 !== xm ? xm : pm ? "compatibility_mode" : "none", Mm),
          om = TH(nm.reason),
          Jm = om && null !== (Am = null === (Bm = mm.vegaWebGpuArm) || void 0 === Bm ? void 0 : Bm.call(mm, Mm)) && void 0 !== Am ? Am : null,
          um = null === Jm || "vega_webgl2" === Jm ? nm : {
            ...nm,
            vegaArm: Jm
          },
          Tm = {
            backend: "webgpu",
            ...um
          },
          em = !om || "check" !== tm && "passed" !== tm ? null : null === (Pm = null === (Lm = mm.drawsIndirect) || void 0 === Lm ? void 0 : Lm.call(mm, Tm, !0)) || void 0 === Pm || Pm,
          Sm = "passed" === tm && !0 === em && !0 === (null === (Fm = mm.oldIntelPassDirect) || void 0 === Fm ? void 0 : Fm.call(mm)),
          rm = om && ("check" === tm || Sm);
        if (om && (rm || !0 === (null === (hm = mm.drawCheckAsked) || void 0 === hm ? void 0 : hm.call(mm)))) {
          var gm, ym, Em, Vm;
          const Hm = null === (gm = rm ? em : null === (ym = mm.drawsIndirect) || void 0 === ym ? void 0 : ym.call(mm, Tm, !1)) || void 0 === gm || gm;
          if ("pass" !== (null !== (Em = await (null === (Vm = mm.oldIntelDrawCheck) || void 0 === Vm ? void 0 : Vm.call(mm, rm, Hm))) && void 0 !== Em ? Em : "error")) return Im("old_intel_selftest", Mm)
        }
        return um
      }(mm).finally(jm.C);
      if (TH(Hm.reason)) return {
        backend: "webgpu",
        ...Hm
      };
      const Um = "webgl1" === mm.override(),
        dm = "not_requested" === Hm.reason && ("override" === Hm.source || "claim" === Hm.source),
        xm = !Um && !dm && mm.webgl1First();
      if (!Um && !xm && mm.webgl2()) return {
        backend: "webgl",
        ...Hm
      };
      const Am = mm.webgl1();
      return 0 === Am.length ? {
        backend: "webgl1",
        ...Hm
      } : xm && mm.webgl2() ? {
        backend: "webgl",
        ...Hm
      } : {
        missing: Am
      }
    }

    function SH(mm, Hm, Um) {
      let {
        intelGen9: dm,
        webGlArm: xm,
        webGlDefaultFamily: Am
      } = Hm;
      return "default" !== mm ? null : dm && Um.intelGen9OnWebGl() ? "intel_gen9" : null !== xm && Um.gpuClassOnWebGl(xm) ? "gpu_class_webgl" : Am ? "gpu_wasm_arm" : null
    }

    function rH(mm, Hm) {
      let {
        source: Um
      } = Hm;
      return "pack" === Um || "claim" === Um ? void 0 : (0, rm.j)(Um, mm.defaultCompatibility)
    }

    function gH(mm) {
      const Hm = mm.override(),
        Um = mm.webGpuSetting(),
        dm = null === Hm && !0 !== Um && mm.ya(),
        xm = null !== Hm || null !== Um || dm ? null : mm.claimed(),
        Am = null !== Hm ? "override" : !0 === Um ? "setting" : dm ? "pack" : !1 === Um ? "setting" : null !== xm ? "claim" : "default",
        Dm = function(mm) {
          return "override" === mm || "setting" === mm
        }(Am);
      if ("webgl" === Hm || "webgl1" === Hm || "webgl" === xm || "setting" === Am && !1 === Um) return {
        source: Am,
        asked: Dm,
        refused: "not_requested"
      };
      if (!mm.gpu) return {
        source: Am,
        asked: Dm,
        refused: "no_webgpu_api"
      };
      const Bm = "default" === Am && mm.heldBack();
      if (Bm && !mm.windows()) return {
        source: Am,
        asked: Dm,
        refused: "webgl_holdback"
      };
      const Pm = Dm ? null : function(mm, Hm) {
        if (mm.offAfterLoss("pack" === Hm)) return "off_after_loss";
        if (mm.fewWasmMemories()) return "few_wasm_memories";
        if (mm.firefox148()) return "firefox_148";
        return "default" === Hm && mm.winOldChromium() ? "win_old_chromium" : null
      }(mm, Am);
      return null !== Pm ? {
        source: Am,
        asked: Dm,
        refused: Bm ? "webgl_holdback" : Pm
      } : {
        source: Am,
        asked: Dm,
        heldBack: Bm,
        gpu: mm.gpu
      }
    }
    let yH = !1;
    async function EH(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jH();
      if (null === mm) return null;
      const Um = await eH(Hm);
      yH = !("missing" in Um) && "webgpu" === Um.backend && "claim" === Um.source, (0, Km.h)(!("missing" in Um) && "webgpu" === Um.backend);
      const dm = (0, Zm.o)();
      return "missing" in Um || "webgpu" === Um.backend ? (0, Mm.y)() : null !== dm && (0, Mm.q)(dm.renderer), "missing" in Um ? Um : {
        ...Um,
        load: mm[Um.backend]
      }
    }

    function VH(mm, Hm, Um) {
      var dm;
      return "webgpu" === mm.backend && (null !== (dm = PU(mm, Hm, "indirectDraws", "off", "on")) && void 0 !== dm ? dm : WH(mm, Um))
    }

    function WH(mm, Hm) {
      return "vega_webgpu_no_indirect" === mm.vegaArm || (!(null === mm.adapter || !(0, pm.v)(mm.adapter, Hm) || "gen9_no_indirect" !== Rm.d.intel_gen9_indirect_v1) || (!(null === mm.adapter || !(0, pm.r)(mm.adapter, Hm)) || null))
    }
    async function OH(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : jH().gpu,
        dm = arguments.length > 3 ? arguments[3] : void 0;
      const xm = VH(mm, Hm, dm);
      if (null !== xm) return xm;
      if (null === Um) return !1;
      try {
        var Am;
        const mm = await (0, zm.i)(Um.requestAdapter({
          powerPreference: "low-power"
        }).then((async mm => (null !== mm && await (0, Cm.e)(mm), mm))), KU, `the low-power requestAdapter didn't settle in ${KU/1e3} s`);
        return (0, pm.r)(null !== (Am = null === mm || void 0 === mm ? void 0 : mm.info) && void 0 !== Am ? Am : {}, dm)
      } catch (Dm) {
        return Dm instanceof zm.g
      }
    }

    function fH(mm, Hm, Um) {
      let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, km.pageOperatingSystem)();
      if ("webgpu" !== mm.backend) return !1;
      const xm = PU(mm, Hm, "terrainFetch", "texture", "storage");
      return null !== xm ? xm : null !== mm.adapter && ((0, pm.k)(mm.adapter, Um) || (0, pm.g)(mm.adapter, dm))
    }

    function GH(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, km.pageOperatingSystem)();
      if ("webgpu" !== mm.backend) return !1;
      const dm = PU(mm, Hm, "terrainSlots", "offset", "instance");
      return null !== dm ? dm : null !== mm.adapter && null !== Um && (0, pm.e)(mm.adapter, Um)
    }

    function wH(mm, Hm) {
      if ("webgpu" !== mm.backend) return !1;
      const Um = PU(mm, Hm, "skyOrder", "early", "last");
      return null !== Um ? Um : null !== mm.adapter && (0, Dm.i)(mm.adapter.vendor, mm.adapter.architecture) === kH
    }
    const YH = new Set(["android", "chrome_os", "linux"]);

    function iH(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, km.pageOperatingSystem)();
      if ("webgpu" !== mm.backend) return !1;
      const dm = PU(mm, Hm, "uploadCopies", "off", "on");
      return null !== dm ? dm : !("compatibility_mode" !== mm.reason || null === Um || !YH.has(Um)) || null !== mm.adapter && "powervr_rogue" === (0, Dm.i)(mm.adapter.vendor, mm.adapter.architecture)
    }

    function mU(mm, Hm, Um) {
      if ("webgpu" !== mm.backend) return !1;
      const dm = PU(mm, Hm, "sceneDepth", "off", "on");
      return null !== dm ? dm : null !== mm.adapter && (0, pm.n)(mm.adapter, Um)
    }

    function HU(mm, Hm) {
      return "webgl" === mm.backend || "webgl1" === mm.backend ? PU(mm, Hm, "instancedTerrain", "1", "0") : null
    }

    function UU(mm, Hm, Um) {
      var dm;
      return "webgl" !== mm.backend ? null : null !== (dm = PU(mm, Hm, "lifeformFold", "1", "0")) && void 0 !== dm ? dm : !Um && null
    }

    function dU(mm, Hm) {
      if ("webgl" === mm.backend) {
        var Um;
        const dm = !0 === PU(mm, Hm, "glFenceTrim", "on", "off"),
          xm = !0 === PU(mm, Hm, "constantArrays", "on", "off"),
          Am = null !== (Um = PU(mm, Hm, "particleRecords", "inst", "tex")) && void 0 !== Um ? Um : "inst" === Rm.d.infernal_records_inst_v1;
        return (dm ? Sm.h : 0) | (xm ? Sm.e : 0) | (Am ? Sm.n : 0)
      }
      if ("webgpu" === mm.backend) {
        return (!0 === PU(mm, Hm, "gpuWorkDoneTrim", "on", "off") ? Sm.l : 0) | ("vega_webgpu_pacing" === mm.vegaArm ? Sm.r : 0)
      }
      return 0
    }

    function xU(mm, Hm) {
      if ("webgl1" !== mm.backend) return 0;
      const Um = PU(mm, Hm, "slowLinks", "on", "off");
      return null === Um ? 0 : Um ? Sm.w : Sm.u
    }

    function AU(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, km.pageOperatingSystem)();
      if ("webgl" !== mm.backend) return 0;
      const dm = PU(mm, Hm, "vaoPool", "1", "0");
      if (!(null !== dm && void 0 !== dm ? dm : "ios" === Um)) return 0;
      const xm = !0 === PU(mm, Hm, "vaoPoolSize", "256", "64");
      return Sm.y | (xm ? Sm.x : 0)
    }

    function DU(mm, Hm) {
      return "webgpu" !== mm.backend || Hm && (null === mm.adapter || !(0, sm.N)(mm.adapter))
    }

    function BU(mm, Hm, Um, dm) {
      const xm = new URLSearchParams(Hm).get(Um),
        Am = null !== xm && void 0 !== xm ? xm : null === mm ? null : (0, Lm.g)(Um);
      return null !== Am && dm(Am) ? (yH ||= null === xm && "webgpu" === (null === mm || void 0 === mm ? void 0 : mm.backend), Am) : null
    }

    function PU(mm, Hm, Um, dm, xm) {
      const Am = BU(mm, Hm, Um, (mm => mm === dm || mm === xm));
      return null === Am ? null : Am === dm
    }

    function LU(mm) {
      return null !== mm && "missing" in mm
    }

    function FU(mm) {
      return 1 === mm.missing.length && mm.missing[0] === BH
    }

    function hU(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !kU(),
        Um = arguments.length > 2 ? arguments[2] : void 0;
      return Hm ? function(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Bm.d,
          Um = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const dm = "start_failed" === mm || "pipeline_failed" === mm,
            xm = (0, AH.h)(mm, Um),
            Am = Hm.turnOffWebGpuAfterDeviceLoss(dm ? "visible" : (0, sm.j)((0, Im.i)()), dm, xm);
          return yH && (0, Lm.s)("webgpuLoss"), Hm.isWebGpuOffAfterLoss() && "webgpu" === uH(Nm.f.getItem(hm.h)) && Nm.f.removeItem(hm.h), (0, Pm.q)("webgpuloss") && (0, Fm.b)((Hm => {
            var Um;
            Hm.noteWebGpuLoss(Am ? mm : `${mm}, which nothing kept`, null !== (Um = xm.message) && void 0 !== Um ? Um : null)
          })), Am
        } catch {
          return !1
        }
      }(mm, Bm.d, Um) ? null : "neither storage nor the address keeps WebGPU off" : "the URL asks for WebGPU"
    }
    const bU = "framePacing";

    function aU(mm, Hm) {
      const Um = BU("webgpu" === (null === Hm || void 0 === Hm ? void 0 : Hm.backend) ? Hm : null, mm, bU, (mm => /^\d{1,9}$/.test(mm)));
      return null !== Um ? Number(Um) : "webgpu" === (null === Hm || void 0 === Hm ? void 0 : Hm.backend) && "vega_webgpu_pacing" === Hm.vegaArm ? KH : void 0
    }

    function kU() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
      try {
        return "webgpu" === uH(new URLSearchParams(mm).get(hm.e))
      } catch {
        return !1
      }
    }

    function RU(mm) {
      return !!IU(mm) || mm instanceof Error && !(mm instanceof WebAssembly.RuntimeError) && mm.message.startsWith(`${nm.I.RenderSurfaceUnusable}:`)
    }
    const lU = /^GPU(?:CommandEncoder\.(?:beginRenderPass|beginComputePass|finish)|RenderBundleEncoder\.finish|Texture\.createView): Unable to /;

    function IU(mm) {
      const Hm = mm instanceof Jm.d ? mm.trap : mm,
        {
          name: Um,
          message: dm
        } = null !== Hm && void 0 !== Hm ? Hm : {};
      return "InvalidStateError" === Um && "string" === typeof dm && (dm.startsWith("GPUDevice.") || lU.test(dm))
    }

    function NU(mm, Hm) {
      return mm === MU ? RU(Hm) ? "start_failed" : null : IU(Hm) ? "frames_refused" : null
    }

    function sU(mm) {
      const Hm = mm;
      return "function" === typeof Hm.vG && "function" === typeof Hm.WG ? Hm : null
    }

    function pU(mm) {
      return "function" === typeof mm.bk ? mm : null
    }
    const MU = "openRenderer";
    const KU = 5e3,
      QU = 15e3;
    async function qU(mm, Hm, Um, dm, xm, Am) {
      const Dm = () => (0, zm.i)(function(mm, Hm, Um, dm, xm, Am) {
          const Dm = (0, Jm.h)(mm, Hm, (() => mm.bk(Um, dm, xm, Am.indirectHangs, Am.storagePullBreaks, Am.splitPassBreaks, Am.earlySky, Am.instancedTerrain, Am.cellLight, Am.framesAhead, Am.webGpuRestores, Am.bufferCopiesCrash, Am.khrWarmLinks, Am.heldFrames, Am.lifeformFold, Am.underwaterTwins, Am.iosWebKit15, Am.firstInstanceBreaks, Am.ios15SerialLinks))),
            {
              firstVertex: Bm
            } = Am,
            Pm = void 0 !== mm.AHm;
          return void 0 !== Bm || Pm ? Dm.then((mm => (void 0 !== Bm && (0, Tm.c)(Um, Bm), Pm && (0, em.c)(Um), mm))) : Dm
        }(mm, Hm, Um, dm, xm, Am), QU, `${nm.I.RenderSurfaceUnusable}: the renderer didn't open in ${QU/1e3} s`, vU),
        Bm = new um.f(Um);
      try {
        return await Dm()
      } catch (Pm) {
        if (!(0, um.j)(Pm)) throw Pm;
        const mm = await Bm.waitForRestore();
        if ("restored" !== mm) throw Pm.message += "not_restored" === mm ? `; not restored in ${um.d/1e3} s` : "; no loss event", Pm;
        return console.info("[bloxd-wasm-client] the WebGL context was handed over lost and the browser restored it: opening again"), await Dm()
      } finally {
        Bm.stop()
      }
    }
    async function cU(mm, Hm, Um, dm, xm, Am) {
      if ("function" !== typeof mm.kmm) throw new Error("this core has no set_renderer");
      const Dm = await qU(Hm, MU, Um, xm, dm, Am);
      try {
        mm.kmm(Dm)
      } catch (Bm) {
        throw vU(Dm), Bm
      }
    }

    function vU(mm) {
      try {
        mm.free()
      } catch {}
    }
  },
  42722: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => dm,
      d: () => Im,
      h: () => Rm,
      l: () => lm,
      n: () => bm,
      q: () => am,
      t: () => Fm,
      u: () => hm,
      x: () => km
    });
    class dm extends Error {
      constructor(mm) {
        super(`the join's code did not load: ${mm instanceof Error?mm.message:String(mm)}`, {
          cause: mm
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === mm || void 0 === mm ? void 0 : mm.request
      }
    }
    let xm = null,
      Am = null,
      Dm = null;
    const Bm = [];
    let Pm = null;

    function Lm(mm, Hm) {
      try {
        mm(Hm)
      } catch (Um) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", Um)
      }
    }

    function Fm() {
      return Pm
    }

    function hm(mm) {
      null === Pm ? Bm.push(mm) : Lm(mm, Pm)
    }

    function bm(mm) {
      return xm ??= Promise.all([Um.e(102), Um.e(139), Um.e(227), Um.e(106), Um.e(265), Um.e(308), Um.e(166), Um.e(291), Um.e(136), Um.e(347), Um.e(348), Um.e(312), Um.e(111), Um.e(113), Um.e(290), Um.e(170), Um.e(269), Um.e(60), Um.e(127), Um.e(349), Um.e(335), Um.e(322), Um.e(307), Um.e(82)]).then((() => Um(46116))).then((Hm => {
        Hm.loadAudio(mm), Pm = Hm;
        for (const mm of Bm.splice(0)) Lm(mm, Hm);
        return Hm
      })).catch((mm => {
        throw xm = null, mm
      })), xm
    }
    async function am(mm, Hm) {
      try {
        const Um = await bm(mm);
        await Um.loadClientGame(Hm)
      } catch (Um) {
        throw new dm(Um)
      }
    }

    function km(mm, Hm) {
      Am = {
        running: mm,
        shell: Hm
      }
    }

    function Rm() {
      return Dm
    }
    async function lm(mm) {
      const Hm = Am;
      if ((null === Hm || void 0 === Hm ? void 0 : Hm.running) !== mm) throw new Error("the core's session has ended");
      const Um = await bm(Hm.shell.audio).catch((mm => {
        throw new dm(mm)
      }));
      if (null !== Dm) return Dm;
      if (Am !== Hm || mm.isStopped) throw new Error("the core stopped while the game code loaded");
      if (Dm = Um.startGameHost(mm, Hm.shell), null === Dm) throw new Error("the core's shared tables didn't read, so the game can't start");
      return Dm
    }

    function Im() {
      null !== Dm && (null !== Pm ? Pm.endGameHost(Dm) : Dm.closeGame()), Dm = null, Am = null
    }
  },
  42533: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => dm
    });
    const dm = {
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
  42576: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Rm,
      e: () => Im,
      f: () => Bm
    });
    var dm = Um(8276),
      xm = Um(6413),
      Am = Um(1072),
      Dm = Um(6431);

    function Bm() {
      return (0, xm.l)() || (0, Dm.shaderPackPresetV2ArmLowAppliesOnGl)() || (0, Am.g)() ? "low" : "classic"
    }
    const Pm = {
        classic: 0,
        low: 1
      },
      Lm = 0,
      Fm = 1,
      hm = 2,
      bm = 3,
      am = {
        [Fm]: "another build's",
        [hm]: "altered",
        [bm]: "not a look's file"
      },
      km = {};

    function Rm(mm) {
      const Hm = km[mm] ??= ("low" === mm ? Um.e(46).then((() => Um.t(46046, 17))) : Um.e(45).then((() => Um.t(46050, 17)))).then((mm => {
        let {
          default: Hm
        } = mm;
        return Hm
      }));
      return Hm.catch((() => {
        km[mm] === Hm && delete km[mm]
      })), Hm
    }
    class lm {
      constructor(mm) {
        this.module = mm, this.loading = {}
      }
      mN() {
        return this.module.mN()
      }
      loaded(mm) {
        return this.module.dHm(Pm[mm])
      }
      ensure(mm) {
        if (this.loaded(mm)) return Promise.resolve();
        const Hm = this.loading[mm] ??= Rm(mm).then((Hm => {
          var Um;
          const xm = this.module.xHm(Pm[mm], Hm);
          if (xm !== Lm) throw xm === hm && (0, dm.p)("bloxd_wasm_webgl", "optional"), new Error(`WebGL2's ${mm} look's file was refused (${null!==(Um=am[xm])&&void 0!==Um?Um:xm})`)
        }));
        return Hm.catch((() => {
          this.loading[mm] === Hm && delete this.loading[mm]
        })), Hm
      }
    }

    function Im(mm) {
      const Hm = mm;
      return "function" !== typeof Hm.xHm || "function" !== typeof Hm.dHm ? null : new lm(Hm)
    }
  },
  42582: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Pm,
      h: () => Fm,
      k: () => Lm
    });
    var dm = Um(1616),
      xm = Um(977);
    const Am = "wasmNoContextWaited",
      Dm = "wasmNoContextBlockedAt",
      Bm = xm.b + 1e4;

    function Pm(mm, Hm) {
      return mm && (0, dm.e)(Dm, Hm, dm.b), (0, dm.e)(Am, Hm, dm.b) ? "full" : mm && Lm(Hm) > 0 ? "blockLeft" : null
    }

    function Lm(mm) {
      var Hm;
      const Um = Number(null !== (Hm = (0, dm.o)((0, dm.A)(), Dm)) && void 0 !== Hm ? Hm : NaN) + Bm - mm;
      return Um > 0 && Um <= Bm ? Um : 0
    }

    function Fm() {
      try {
        var mm;
        null === (mm = (0, dm.A)()) || void 0 === mm || mm.removeItem(Dm)
      } catch {}
    }
  },
  42558: (mm, Hm, Um) => {
    Um.d(Hm, {
      B: () => sm,
      F: () => Nm,
      e: () => Fm,
      h: () => Pm,
      l: () => Lm,
      n: () => km,
      p: () => Im,
      r: () => am,
      u: () => lm,
      w: () => Rm,
      x: () => bm,
      y: () => hm
    });
    var dm = Um(6464),
      xm = Um(825),
      Am = Um(92);
    const Dm = 1,
      Bm = 3,
      Pm = 4,
      Lm = 8,
      Fm = 16,
      hm = 32,
      bm = 64,
      am = 128,
      km = 512,
      Rm = 256,
      lm = 1024,
      Im = 2048;

    function Nm(mm, Hm) {
      return 0 === Hm ? mm : (null !== mm && void 0 !== mm ? mm : 0) | Hm
    }

    function sm(mm) {
      var Hm;
      const Um = (0, Am.pageOperatingSystem)();
      return null !== (Hm = function(mm, Hm, Um, dm) {
        return (Um ? dm : "android" === Hm) && "webgl" === mm ? Dm : void 0
      }(mm, Um, (0, Am.isMobileApp)(), (0, dm.f)())) && void 0 !== Hm ? Hm : function(mm, Hm, Um) {
        return "windows" !== Hm || "webgl" !== mm && "webgpu" !== mm || "capped" !== Um ? void 0 : Bm
      }(mm, Um, xm.d.cpu_warm_links_v1)
    }
  },
  42521: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => aH,
      g: () => DH,
      j: () => sH,
      l: () => dH,
      o: () => MH,
      s: () => IH,
      w: () => UH,
      A: () => AH,
      C: () => mH,
      G: () => LH,
      H: () => hH,
      J: () => jH,
      N: () => ZH,
      R: () => tH,
      T: () => lH,
      V: () => BH,
      Z: () => kH,
      bb: () => nH,
      db: () => CH,
      hb: () => RH,
      jb: () => KH,
      nb: () => NH,
      ob: () => bH,
      qb: () => oH
    });
    var dm = Um(135),
      xm = Um(14),
      Am = Um(7173),
      Dm = Um(92),
      Bm = Um(812),
      Pm = Um(6486),
      Lm = Um(2559),
      Fm = Um(7479),
      hm = Um(986),
      bm = Um(977),
      am = Um(25),
      km = Um(2550),
      Rm = Um(966),
      lm = Um(42528),
      Im = Um(42576),
      Nm = Um(42582),
      sm = Um(42550),
      pm = Um(42589),
      Mm = Um(42558),
      Km = Um(825),
      Qm = Um(42618);
    const qm = 1,
      cm = new Set(["intel_gen7_8", "intel_gen9"]),
      Xm = new Set(["intel_gen11", "intel_xe_lp", "other_intel"]),
      tm = cm;

    function jm(mm, Hm, Um) {
      return "webgl" === mm && "windows" === Hm ? Um() : null
    }

    function Zm(mm) {
      return function(mm, Hm, Um, dm) {
        const xm = jm(mm, Hm, dm);
        if (null !== xm) return cm.has(xm) || Xm.has(xm) && "capped" === Um ? qm : void 0
      }(mm.backend, (0, Dm.pageOperatingSystem)(), Km.d.khr_warm_links_v1, (() => (0, Qm.b)(mm)))
    }

    function Cm(mm, Hm, Um) {
      const dm = jm(mm, Hm, Um);
      return null !== dm && Xm.has(dm)
    }

    function nm(mm) {
      const {
        khr_warm_links_v1: Hm,
        khr_later_links_v1: Um
      } = Km.d;
      return dm = mm.backend, xm = (0, Dm.pageOperatingSystem)(), Am = Um, Bm = () => (0, Qm.b)(mm), "capped" === Hm && "side_by_side" === Am && Cm(dm, xm, Bm) ? Mm.p : 0;
      var dm, xm, Am, Bm
    }

    function om(mm) {
      return function(mm, Hm, Um) {
        if ("android" === Hm) return !1;
        const dm = jm(mm, Hm, Um);
        return (null === dm || !tm.has(dm)) && void 0
      }(mm.backend, (0, Dm.pageOperatingSystem)(), (() => (0, Qm.b)(mm)))
    }
    var zm = Um(42627),
      Jm = (Um(42682), Um(42829)),
      um = Um(934),
      Tm = Um(936),
      em = Um(843),
      Sm = Um(888);
    const rm = new Set(["windows", "macos", "chrome_os"]);

    function gm() {
      const mm = (0, Dm.getOperatingSystem)();
      if ((0, Dm.isWebKit)()) return {
        vendor: "apple",
        family: "apple",
        gpuClass: "ios" === mm ? "ios" : "other",
        os: mm
      };
      if (!(0, Dm.isBlink)() || !rm.has(mm)) return null;
      const Hm = (0, Bm.x)();
      if (!Hm || "none" !== (0, Sm.b)(Hm)) return null;
      const Um = (0, Tm.l)(Hm.vendor, Hm.renderer),
        dm = (0, um.m)("");
      return "unknown" === Um || "other" === Um || null === dm ? null : {
        vendor: (0, Dm.normaliseGpuVendor)(Hm.vendor),
        family: Um,
        gpuClass: dm,
        os: mm
      }
    }

    function ym() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          ...(0, lm.n)(),
          override: () => (0, lm.$)(!1)
        },
        Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gm;
      try {
        const Um = Hm();
        if (null === Um) return !1;
        const dm = (0, lm.Vb)(mm);
        if (!("gpu" in dm) || dm.heldBack && (!mm.windows() || !(0, lm.z)(Um.family))) return !1;
        if ("windows" === Um.os && "qualcomm" === Um.vendor && void 0 === (0, lm.p)(mm, dm)) return !1;
        const xm = "windows" === Um.os && "intel_gen9" === Um.family,
          Am = {
            intelGen9: xm,
            webGlArm: xm ? null : (0, lm.x)(Um.gpuClass, Um.family, em.siteUsed),
            webGlDefaultFamily: (0, lm.Mb)(Um.os, Um.family)
          };
        return null === (0, lm.s)(dm.source, Am, mm)
      } catch (Um) {
        return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", Um), !1
      }
    }
    var Em = Um(42652),
      Vm = Um(2291),
      Wm = Um(1022);

    function Om(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      switch (mm) {
        case "override":
          return `override:${null!==Hm&&void 0!==Hm?Hm:"unknown"}`;
        case "setting":
          return `setting:${(0,Wm.j)(!1,Um)}`;
        case "claim":
          return "claim:diag";
        case "pack":
        case "default":
          return mm;
        default:
          return mm
      }
    }
    var fm = Um(42567);
    const Gm = "wasmJoinBuild";
    let wm = null,
      Ym = null,
      im = null;

    function mH(mm) {
      im = mm
    }
    let HH = !1;

    function UH() {
      HH = !0
    }

    function dH() {
      return HH
    }
    let xH = !1;

    function AH() {
      xH = !0
    }

    function DH() {
      return xH
    }

    function BH() {
      return im
    }
    let PH = null;

    function LH(mm) {
      PH = mm, (0, hm.e)(mm), km.b.noteOpened()
    }
    const FH = "wasmClientRenderLost";

    function hH() {
      am.i.setItem(FH, !0)
    }

    function bH() {
      return !0 === am.i.getItem(FH)
    }

    function aH() {
      PH = null
    }

    function kH() {
      return PH
    }

    function RH() {
      if (null === wm) {
        am.f.removeItem("wasmLastPick"), am.f.removeItem("wasmGuessVerdict");
        try {
          localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
        } catch {}(0, hm.l)(), wm = (0, Rm.j)().then((() => (0, lm.U)(zm.e))).then((mm => (km.b.notePick(mm, (0, Dm.pageOperatingSystem)()), function(mm) {
          if (null !== mm && !("missing" in mm) && "not_requested" === mm.reason) try {
            (0, Vm.e)({
              id: "device.webgpu_not_requested",
              value: Om(mm.source, (0, lm.X)())
            })
          } catch (Hm) {
            console.error("Failed to report device.webgpu_not_requested", Hm)
          }
        }(mm), Um.e(356).then((() => Um(46038))).then((mm => {
          let {
            scheduleWebGpuOffReset: Hm
          } = mm;
          Hm()
        }), (mm => {
          console.warn("The WebGPU setting's off reset didn't load", mm)
        })), null === mm || (0, lm.D)(mm) && (0, lm.G)(mm) || (0, Nm.h)(), null === mm || (0, lm.D)(mm) || (Ym = Jm.c[mm.backend], (0, Fm.o)(mm), xm.d.followGameGpu("webgpu" === mm.backend ? mm.adapter : null), "webgpu" === mm.backend && (0, Em.i)()), mm)))
      }
      return wm
    }

    function lH() {
      return Ym
    }

    function IH(mm) {
      return mm ? mm.load() : Promise.resolve().then((function() {
        var mm = new Error("Cannot find module '@bloxd/wasm/client'");
        throw mm.code = "MODULE_NOT_FOUND", mm
      })).then((mm => mm.bloxdWasmClient))
    }

    function NH(mm) {
      am.f.setItem(Gm, mm)
    }

    function sH() {
      return null !== am.f.getItem(Gm)
    }

    function pH(mm, Hm) {
      const Um = am.f.getItem(Gm);
      return null === Um ? function(mm) {
        if (!1 === (0, Bm.v)()) return "webgl1";
        if (void 0 !== (0, dm.c)(mm, "webgpu") && ym()) return "webgpu";
        return function() {
          try {
            return (0, lm.Nb)((0, Dm.getOperatingSystem)(), Bm.o)
          } catch (mm) {
            return console.warn("[bloxd-wasm-client] the WebGL1 guess failed: guessing WebGL2", mm), !1
          }
        }() ? "webgl1" : "webgl"
      }(mm) : "none" === Um ? null : "string" === typeof Um && void 0 !== (0, dm.c)(mm, Um) ? Um : (Hm && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(Um)}, is none of this client's: guessing WebGL2's`), "webgl")
    }
    async function MH() {
      if (null === zm.e) return IH(null);
      const mm = pH(zm.e, !0);
      return "webgl" === mm && (0, Im.c)((0, Im.f)()).catch((() => {})), null === mm ? null : zm.e[mm]()
    }

    function KH() {
      if (null !== wm || null === zm.e) return;
      const mm = pH(zm.e, !1);
      ("webgl" === mm || "webgpu" === mm && (0, Bm.s)()) && (0, fm.c)()
    }
    let QH = null,
      qH = null,
      cH = !1,
      vH = null,
      XH = null;

    function tH() {
      return QH ??= RH().then((async mm => {
        const Hm = null !== mm && !(0, lm.D)(mm),
          Um = Hm ? Zm(mm) : void 0,
          dm = Hm && (0, Lm.e)(),
          xm = {
            indirectHangs: Hm && await (0, lm.hb)(mm, window.location.search),
            storagePullBreaks: Hm && (0, lm.wb)(mm, window.location.search),
            firstInstanceBreaks: Hm && (0, lm.gb)(mm, window.location.search),
            splitPassBreaks: Hm && (0, lm.vb)(mm, window.location.search),
            earlySky: Hm && (0, lm.db)(mm, window.location.search),
            instancedTerrain: Hm ? (0, lm.lb)(mm, window.location.search) : null,
            cellLight: Hm && await (0, Am.h)("cellLight"),
            framesAhead: (0, lm.w)(window.location.search, Hm ? mm : null),
            webGpuRestores: !Hm || (0, lm.Db)(mm, (0, pm.b)()),
            bufferCopiesCrash: Hm && (0, lm.ab)(mm, window.location.search),
            firstVertex: Hm ? (0, sm.d)(mm.backend, window.location.search) : void 0,
            khrWarmLinks: Um,
            underwaterTwins: Hm ? om(mm) : void 0,
            heldFrames: Hm ? (0, Mm.F)((0, Mm.B)(mm.backend), (0, lm.rb)(mm, window.location.search) | (0, lm.zb)(mm, window.location.search) | (0, lm.sb)(mm, window.location.search) | nm(mm)) : void 0,
            lifeformFold: Hm ? (0, lm.nb)(mm, window.location.search, dm) : null,
            iosWebKit15: Hm ? dm : void 0,
            ios15SerialLinks: dm ? (0, Pm.e)() : void 0
          };
        return qH = xm.indirectHangs, cH = Hm && function(mm) {
          return Cm(mm.backend, (0, Dm.pageOperatingSystem)(), (() => (0, Qm.b)(mm)))
        }(mm), vH = !xm.webGpuRestores, XH = Hm && "webgpu" === mm.backend && null !== mm.adapter && (0, bm.N)(mm.adapter), xm
      })), QH
    }

    function jH() {
      return qH
    }

    function ZH() {
      return cH
    }

    function CH() {
      return vH
    }

    function nH() {
      return XH
    }
    async function oH() {
      const mm = null === wm ? null : await wm;
      return null !== mm && (0, lm.D)(mm) && (wm = null, QH = null, qH = null, vH = null), RH()
    }
  },
  42550: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Bm,
      d: () => Am
    });
    var dm = Um(936);
    const xm = "provokingVertex";

    function Am(mm, Hm) {
      if ("webgl" !== mm) return;
      const Um = new URLSearchParams(Hm).get(xm);
      return "first" === Um || "last" !== Um && null
    }
    const Dm = new WeakSet;

    function Bm(mm, Hm) {
      var Um, xm;
      let Am = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (Um = null === (xm = globalThis.navigator) || void 0 === xm ? void 0 : xm.userAgent) && void 0 !== Um ? Um : "";
      try {
        !1 === Hm || Dm.has(mm) || (Dm.add(mm), mm.addEventListener("webglcontextrestored", (() => {
          Bm(mm, Hm, Am)
        })));
        const Um = mm.getContext("webgl2");
        if (null === Um || Um.isContextLost()) return !1;
        if (!(null !== Hm && void 0 !== Hm ? Hm : function(mm, Hm) {
            var Um, xm;
            const Am = mm.getExtension("WEBGL_debug_renderer_info");
            if (null === Am) return !1;
            return function(mm, Hm, Um) {
              return Um.includes("Windows") && "adreno_6" === (0, dm.l)(mm, Hm)
            }(String(null !== (Um = mm.getParameter(Am.UNMASKED_VENDOR_WEBGL)) && void 0 !== Um ? Um : ""), String(null !== (xm = mm.getParameter(Am.UNMASKED_RENDERER_WEBGL)) && void 0 !== xm ? xm : ""), Hm)
          }(Um, Am))) return !1;
        const xm = Um.getExtension("WEBGL_provoking_vertex");
        return null !== xm && (xm.provokingVertexWEBGL(xm.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
      } catch (Pm) {
        return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", Pm), !1
      }
    }
  },
  42572: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Lm,
      f: () => Bm,
      h: () => Fm,
      j: () => Dm
    });
    var dm = Um(998),
      xm = Um(1011);
    let Am;

    function Dm(mm) {
      var Hm;
      const Um = Am;
      return Am = void 0, null !== (Hm = Pm(mm)) && void 0 !== Hm ? Hm : Um
    }

    function Bm(mm) {
      let Hm;
      try {
        Hm = Pm(mm), void 0 !== Hm && (Am = Hm, (0, xm.c)((0, dm.k)(Hm.reason, Hm.message)))
      } catch (Um) {
        console.warn("Couldn't keep the WebGPU loss's cause", Um)
      }
      return Hm
    }

    function Pm(mm) {
      var Hm;
      const Um = null === mm || void 0 === mm || null === (Hm = mm.Gw) || void 0 === Hm ? void 0 : Hm.call(mm),
        dm = null === mm || void 0 === mm ? void 0 : mm.Jw();
      if (void 0 === dm) return;
      const xm = new Error(dm);
      return void 0 !== Um && (xm.reason = Um), xm
    }

    function Lm(mm) {
      return mm instanceof Error ? mm : void 0
    }

    function Fm(mm, Hm) {
      return "lost" !== mm && "frames_refused" !== mm ? {} : (0, dm.k)("frames_refused" === mm ? mm : null === Hm || void 0 === Hm ? void 0 : Hm.reason, null === Hm || void 0 === Hm ? void 0 : Hm.message)
    }
  },
  42627: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Dm,
      e: () => Am
    });
    var dm = Um(42636);
    const xm = new WeakSet;
    const Am = {
        webgpu: async () => (function() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
          if (void 0 === mm || xm.has(mm.prototype)) return;
          xm.add(mm.prototype);
          const Hm = mm.prototype.requestDevice;
          mm.prototype.requestDevice = function(mm) {
            var Um;
            const xm = null !== (Um = null === mm || void 0 === mm ? void 0 : mm.requiredLimits) && void 0 !== Um ? Um : {},
              Am = Object.keys(xm).filter((mm => !(mm in this.limits)));
            if (0 === Am.length) return Hm.call(this, mm);
            const Dm = Object.fromEntries(Object.entries(xm).filter((mm => {
              let [Hm] = mm;
              return Hm in this.limits
            })));
            return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${Am.join(", ")}`), (0, dm.reportDroppedRequiredLimits)(Am), Hm.call(this, {
              ...mm,
              requiredLimits: Dm
            })
          }
        }(), (await Um.e(7).then((() => Um(46057)))).bloxdWasmWebgpu),
        webgl: async () => (await Um.e(5).then((() => Um(46069)))).bloxdWasmWebgl,
        webgl1: async () => (await Um.e(6).then((() => Um(46079)))).bloxdWasmWebgl1
      },
      Dm = async () => (await Um.e(4).then((() => Um(46096)))).compileAnimationPackInWasm
  },
  42618: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Lm
    });
    var dm = Um(936),
      xm = Um(92),
      Am = Um(812);
    const Dm = new Set(["android", "ios"]);
    let Bm = null;

    function Pm() {
      return Bm ??= function() {
        let mm = null;
        try {
          var Hm, Um, xm;
          const Dm = document.createElement("canvas"),
            Bm = {
              powerPreference: Am.d
            };
          if (mm = null !== (Hm = Dm.getContext("webgl2", Bm)) && void 0 !== Hm ? Hm : Dm.getContext("webgl", Bm), !mm) return null;
          const Pm = mm.getExtension("WEBGL_debug_renderer_info");
          if (!Pm) return "unknown";
          const Lm = String(null !== (Um = mm.getParameter(Pm.UNMASKED_RENDERER_WEBGL)) && void 0 !== Um ? Um : "");
          return "" === Lm ? "unknown" : (0, dm.l)(String(null !== (xm = mm.getParameter(Pm.UNMASKED_VENDOR_WEBGL)) && void 0 !== xm ? xm : ""), Lm)
        } catch {
          return null
        } finally {
          try {
            var Dm, Bm;
            null === (Dm = mm) || void 0 === Dm || null === (Bm = Dm.getExtension("WEBGL_lose_context")) || void 0 === Bm || Bm.loseContext()
          } catch {}
        }
      }(), Bm
    }

    function Lm(mm) {
      const Hm = (0, xm.pageOperatingSystem)();
      return null === Hm ? null : function(mm, Hm, Um) {
        const xm = "software_adapter" === mm.reason ? null : mm.adapter,
          Am = null === xm || "" === xm.vendor ? null : (0, dm.i)(xm.vendor, xm.architecture);
        return null !== Am && "other_intel" !== Am ? Am : Dm.has(Hm) ? null : Um()
      }(mm, Hm, Pm)
    }
  },
  42567: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Bm,
      g: () => Pm
    });
    var dm = Um(812);
    let xm = !1;

    function Am() {
      let mm = null;
      try {
        return mm = document.createElement("canvas").getContext("webgl2"), null !== mm
      } catch {
        return !1
      } finally {
        try {
          var Hm, Um;
          null === (Hm = mm) || void 0 === Hm || null === (Um = Hm.getExtension("WEBGL_lose_context")) || void 0 === Um || Um.loseContext()
        } catch {}
      }
    }

    function Dm() {
      "hidden" === document.visibilityState && (xm = !1, document.removeEventListener("visibilitychange", Dm))
    }

    function Bm() {
      xm || "visible" !== document.visibilityState || !(0, dm.s)() && !Am() || (xm = !0, document.addEventListener("visibilitychange", Dm))
    }

    function Pm() {
      return xm || Am()
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);