export const id = 318;
export const ids = [318];
export const modules = {
  42277: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => am,
      h: () => Km,
      k: () => nm,
      l: () => Xm,
      o: () => gm,
      p: () => cm
    });
    class am extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function Xm(mm) {
      return mm instanceof RangeError && /call stack/i.test(mm.message) || mm instanceof Error && "InternalError" === mm.name && /recursion/i.test(mm.message)
    }
    const Om = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function nm(mm) {
      var xm;
      return mm instanceof WebAssembly.RuntimeError || mm instanceof am || Xm(mm) && Om.test(null !== (xm = mm.stack) && void 0 !== xm ? xm : "")
    }

    function gm(mm, xm) {
      if (nm(mm)) throw mm;
      console.error(xm, mm)
    }

    function Ym(mm, xm, Qm, Xm, Om) {
      if (xm % Xm !== 0 || xm + Qm > mm.byteLength) throw new am(`${Om}: ${Qm} bytes at ${xm}, ${Xm}-aligned, outside ${mm.byteLength} bytes of memory`)
    }

    function cm(mm, xm, Qm, am, Xm) {
      return 0 === Qm ? null : (Ym(xm, Qm, am * mm.BYTES_PER_ELEMENT, mm.BYTES_PER_ELEMENT, Xm), new mm(xm, Qm, am))
    }

    function Km(mm, xm, Qm, am, Xm) {
      return 0 === xm ? null : (Ym(mm, xm, Qm, am, Xm), new DataView(mm, xm, Qm))
    }
  },
  42137: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => JQ,
      c: () => ex,
      f: () => oQ,
      g: () => dx,
      j: () => px,
      k: () => Bx,
      o: () => eQ,
      q: () => Sx,
      s: () => ox,
      w: () => PQ,
      y: () => vQ,
      C: () => cQ,
      D: () => DQ,
      F: () => bQ,
      I: () => kQ,
      K: () => ix,
      O: () => Ix,
      R: () => fx,
      V: () => sx,
      Z: () => Hx,
      $: () => Cx,
      ab: () => Lx,
      db: () => qx,
      eb: () => xQ,
      gb: () => QQ,
      ib: () => tQ,
      mb: () => aQ,
      qb: () => XQ,
      rb: () => mQ,
      sb: () => zx,
      ub: () => OQ,
      xb: () => nQ,
      zb: () => vx,
      Db: () => cx,
      Hb: () => KQ,
      Jb: () => Jx,
      Kb: () => kx,
      Mb: () => FQ,
      Qb: () => lx,
      Tb: () => uQ,
      Zb: () => yx,
      Wb: () => Kx
    });
    var am = Qm(811),
      Xm = Qm(454),
      Om = Qm(936),
      nm = Qm(941),
      gm = Qm(16),
      Ym = Qm(2338),
      cm = Qm(1603),
      Km = Qm(7621),
      ym = Qm(1004),
      em = Qm(1e3),
      Fm = Qm(6476),
      bm = Qm(89),
      Vm = Qm(798),
      Dm = Qm(822),
      um = Qm(998),
      Pm = Qm(32),
      tm = Qm(989),
      Jm = Qm(774),
      Am = Qm(6702),
      Zm = Qm(6936),
      km = Qm(6473),
      om = Qm(1036),
      Sm = Qm(1051),
      Tm = Qm(964),
      rm = Qm(978),
      dm = Qm(790),
      sm = Qm(785),
      Gm = Qm(779),
      fm = Qm(8532),
      hm = Qm(42142),
      Um = Qm(1123),
      Nm = Qm(42145),
      wm = Qm(42153),
      Im = Qm(42162),
      Em = Qm(39642),
      Bm = Qm(42170),
      pm = Qm(39655),
      lm = Qm(42177);
    const Mm = 64,
      im = 5e3,
      Wm = 8,
      jm = 4,
      qm = Mm * jm,
      zm = [0, 0, 0, 255],
      Lm = [{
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
      Cm = 4,
      Rm = [{
        x: 16,
        y: 16,
        color: Lm[0].color
      }, {
        x: 48,
        y: 16,
        color: Lm[1].color
      }, {
        x: 16,
        y: 48,
        color: Lm[2].color
      }, {
        x: 48,
        y: 48,
        color: Lm[3].color
      }, {
        x: 28,
        y: 28,
        color: Lm[4].color
      }, {
        x: 35,
        y: 35,
        color: Lm[4].color
      }, {
        x: 0,
        y: 0,
        color: zm
      }, {
        x: 63,
        y: 63,
        color: zm
      }, {
        x: 1,
        y: 32,
        color: zm
      }, {
        x: 32,
        y: 1,
        color: zm
      }, {
        x: 32,
        y: 62,
        color: zm
      }, {
        x: 62,
        y: 32,
        color: zm
      }],
      Hm = "\n@group(0) @binding(0) var<storage, read> rects: array<vec4f>;\n\nstruct Out {\n\t@builtin(position) position: vec4f,\n\t@location(0) color: vec4f,\n}\n\n@vertex\nfn vs(@location(0) corner: vec2f, @location(1) color: vec4f, @builtin(instance_index) instance: u32) -> Out {\n\tlet rect = rects[instance];\n\tvar out: Out;\n\tout.position = vec4f(rect.xy + corner * rect.zw, 0.0, 1.0);\n\tout.color = color;\n\treturn out;\n}\n\n@fragment\nfn fs(@location(0) color: vec4f) -> @location(0) vec4f {\n\treturn color;\n}\n";
    async function mx(mm, xm) {
      const Qm = "rgba8unorm";
      mm.pushErrorScope("validation");
      const am = mm.createShaderModule({
          code: Hm
        }),
        Xm = mm.createRenderPipeline({
          layout: "auto",
          vertex: {
            module: am,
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
            module: am,
            entryPoint: "fs",
            targets: [{
              format: Qm
            }]
          },
          primitive: {
            topology: "triangle-list"
          },
          multisample: {
            count: 4
          }
        }),
        Om = (xm, Qm) => {
          const am = mm.createBuffer({
            size: Qm.byteLength,
            usage: xm | GPUBufferUsage.COPY_DST
          });
          return mm.queue.writeBuffer(am, 0, Qm), am
        },
        nm = Om(GPUBufferUsage.VERTEX, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1])),
        gm = Om(GPUBufferUsage.INDEX, new Uint16Array([0, 1, 2, 2, 1, 3])),
        Ym = Om(GPUBufferUsage.VERTEX, new Uint8Array(Lm.flatMap((mm => {
          let {
            color: xm
          } = mm;
          return [...xm]
        })))),
        cm = Om(GPUBufferUsage.STORAGE, new Float32Array(Lm.flatMap((mm => {
          let {
            rect: xm
          } = mm;
          return [...xm]
        })))),
        Km = mm.createBindGroup({
          layout: Xm.getBindGroupLayout(0),
          entries: [{
            binding: 0,
            resource: {
              buffer: cm
            }
          }]
        }),
        ym = mm => {
          mm.setPipeline(Xm), mm.setBindGroup(0, Km), mm.setVertexBuffer(0, nm), mm.setVertexBuffer(1, Ym), mm.setIndexBuffer(gm, "uint16")
        };
      let em = null;
      if (xm) {
        const xm = mm.createRenderBundleEncoder({
          colorFormats: [Qm],
          sampleCount: 4
        });
        ym(xm), xm.drawIndexedIndirect(Om(GPUBufferUsage.INDIRECT, new Uint32Array([6, Cm, 0, 0, 0])), 0), em = xm.finish()
      }
      const Fm = [Mm, Mm],
        bm = mm.createTexture({
          size: Fm,
          format: Qm,
          sampleCount: 4,
          usage: GPUTextureUsage.RENDER_ATTACHMENT
        }),
        Vm = mm.createTexture({
          size: Fm,
          format: Qm,
          usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.COPY_SRC
        }),
        Dm = mm.createBuffer({
          size: qm * Mm,
          usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
        }),
        um = mm.createCommandEncoder(),
        Pm = um.beginRenderPass({
          colorAttachments: [{
            view: bm.createView(),
            resolveTarget: Vm.createView(),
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
      return ym(Pm), null === em ? Pm.drawIndexed(6, Cm) : (Pm.executeBundles([em]), ym(Pm)), Pm.drawIndexed(6, 1, 0, 0, Cm), Pm.end(), um.copyTextureToBuffer({
        texture: Vm
      }, {
        buffer: Dm,
        bytesPerRow: qm
      }, Fm), mm.queue.submit([um.finish()]), null !== await mm.popErrorScope() ? "error" : (await Dm.mapAsync(GPUMapMode.READ), new Uint8Array(Dm.getMappedRange().slice(0)))
    }
    async function xx(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : im,
        am = null,
        Xm = !1;
      const Om = async () => {
        const Qm = await mm.requestAdapter({
          powerPreference: sm.b
        });
        if (null === Qm) return "error";
        const Om = await Qm.requestDevice();
        if (Xm) return Om.destroy(), "timeout";
        am = Om;
        const nm = am.lost.then((() => "error")),
          gm = await Promise.race([mx(am, xm), nm]);
        return "error" === gm ? "error" : function(mm) {
          return !(mm.length < qm * Mm) && Rm.every((xm => {
            let {
              x: Qm,
              y: am,
              color: Xm
            } = xm;
            const Om = am * qm + Qm * jm;
            return Xm.every(((xm, Qm) => Math.abs(mm[Om + Qm] - xm) <= Wm))
          }))
        }(gm) ? "pass" : "misdraw"
      };
      try {
        return await (0, Um.m)(Om(), Qm, `the old Intel draw check didn't settle in ${Qm/1e3} s`)
      } catch (gm) {
        return gm instanceof Um.i ? (Xm = !0, "timeout") : (console.warn("The old Intel draw check failed.", gm), "error")
      } finally {
        var nm;
        null === (nm = am) || void 0 === nm || nm.destroy()
      }
    }
    const Qx = "oldIntelDrawCheck";

    function ax() {
      try {
        return new URLSearchParams(window.location.search).has(Qx)
      } catch {
        return !1
      }
    }
    async function Xx(mm, xm) {
      const Qm = navigator.gpu,
        am = void 0 === Qm ? "error" : await xx(Qm, xm);
      return mm && (0, dm.E)(am, xm), (0, dm.h)(am), console.info(`Old Intel draw check: ${am}.`), am
    }
    var Ox = Qm(42185);
    const nx = "bloxd-webgpuOffAfterLoss",
      gx = "context:webgl",
      Yx = "probe:threw";

    function vx(mm) {
      return mm.includes("Web page caused context loss and was blocked")
    }

    function cx(mm) {
      return /\bGL_(?:VENDOR|RENDERER) = Disabled\b/.test(mm) || mm.includes("disabled by enterprise policy or commandline switch") || mm.includes("WebGL is currently disabled")
    }

    function Kx() {
      const mm = document.createElement("canvas");
      let xm = "";
      mm.addEventListener("webglcontextcreationerror", (mm => {
        xm = mm.statusMessage
      }));
      try {
        var Qm, am;
        null === (Qm = mm.getContext("webgl")) || void 0 === Qm || null === (am = Qm.getExtension("WEBGL_lose_context")) || void 0 === am || am.loseContext()
      } catch (Xm) {
        return String(Xm)
      }
      return xm
    }

    function yx(mm) {
      let xm;
      try {
        xm = mm.getContext("webgl", {
          powerPreference: sm.b
        })
      } catch {
        xm = null
      }
      if (null === xm) return null;
      let Qm = null;
      try {
        const mm = xm.getParameter(xm.MAX_TEXTURE_SIZE);
        Qm = "number" === typeof mm && mm > 0 ? mm : null
      } catch {
        Qm = null
      }
      try {
        var am;
        null === (am = xm.getExtension("WEBGL_lose_context")) || void 0 === am || am.loseContext()
      } catch {}
      return Qm
    }
    const ex = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]),
      Fx = "mali_valhall",
      bx = "mali_bifrost",
      Vx = "adreno_6",
      Dx = new Map([
        ["intel_gen11", "gen11_low_webgl2"],
        ["intel_xe_lp", "n100_webgl2"]
      ]);
    const ux = new Set(["nvidia_pre_turing"]),
      Px = new Set(["intel_gen7_8"]),
      tx = new Set(["intel_gen11"]);

    function Jx(mm, xm) {
      return Px.has(xm) || "chrome_os" === mm && tx.has(xm)
    }
    const Ax = 2,
      Zx = new Set(["powervr_rogue"]);

    function kx(mm, xm) {
      if ("chrome_os" !== mm) return !1;
      const Qm = xm();
      return null !== Qm && Zx.has((0, nm.l)(Qm.vendor, Qm.renderer))
    }

    function ox(mm) {
      return ux.has(mm)
    }

    function Sx(mm, xm, Qm) {
      if ("android_qualcomm" === mm && xm === Vx && "mobileAndroid" === Qm) return "adreno6_webgl2";
      if (!ex.has(mm)) return null;
      if ("android_arm" === mm && xm === bx) return "bifrost_webgl2";
      if ("chromeos_intel" === mm) return "cros_intel_webgl2";
      const am = "windows_intel_low" === mm ? Dx.get(xm) : void 0;
      return void 0 !== am ? am : "android_arm" === mm && xm === Fx && "mobileAndroid" !== Qm ? "webgpu_default" : "webgl_default"
    }

    function Tx(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      return Ux((() => {
        var Qm, am, Xm, gm;
        const Ym = null !== (Qm = null === (am = mm.info) || void 0 === am ? void 0 : am.vendor) && void 0 !== Qm ? Qm : "";
        return "windows" === (0, bm.getOperatingSystem)() && "" !== Ym && "intel" !== (0, bm.normaliseGpuVendor)(Ym) ? null : ((0, bm.seedGpuVendor)(Ym), (0, Sm.h)() ? "webgl_default" : Sx((0, Om.k)(), function(mm, xm, Qm) {
          let am = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          return Qm !== bx || "" !== mm && !(0, nm.q)(mm, bx) ? am && null !== Qm && (0, nm.q)(mm, Qm) ? Qm : (0, nm.j)(mm, xm) : bx
        }(Ym, null !== (Xm = null === (gm = mm.info) || void 0 === gm ? void 0 : gm.architecture) && void 0 !== Xm ? Xm : "", (0, nm.u)(), xm), Dm.siteUsed))
      }))
    }

    function rx(mm) {
      return Ux((() => {
        var xm;
        let Qm = !1,
          Xm = null;
        const gm = function(mm, xm, Qm) {
          const am = xm.architecture.toLowerCase(),
            Xm = mm => "" === am || mm.includes(am);
          if ("windows" !== mm || "amd" !== (0, bm.normaliseGpuVendor)(xm.vendor) || ![...Am.b.values()].some(Xm)) return !1;
          const nm = Qm(),
            gm = null === nm ? void 0 : (0, Om.r)(nm.renderer),
            Ym = void 0 === gm ? void 0 : Am.b.get(gm);
          return void 0 !== Ym && Xm(Ym)
        }(null !== (xm = (0, bm.pageOperatingSystem)()) && void 0 !== xm ? xm : "other", mm, (() => {
          var mm;
          return Qm = !0, Xm = null !== (mm = (0, sm.m)()) && void 0 !== mm ? mm : (0, sm.y)(), Xm
        }));
        if ((0, Am.t)(gm, Qm ? function(mm, xm, Qm) {
            const am = null === Qm ? "unknown" : (0, Am.e)(Qm.renderer);
            return mm || "other" === am && null !== Qm && function(mm, xm) {
              const Qm = (0, nm.l)(xm.vendor, xm.renderer),
                am = (0, nm.j)(mm.vendor, mm.architecture);
              if ("amd_gcn" === Qm && "amd_gcn" === am) return /vega/i.test(xm.renderer);
              return "other_amd" === Qm || ("other_amd" === am ? (0, nm.q)("amd", Qm) : Qm === am)
            }(xm, Qm) ? am : "unknown"
          }(gm, mm, Xm) : "" === mm.vendor ? "unknown" : "other"), !gm) return null;
        const Ym = Vm.e.vega_igpu_webgpu_v1;
        return "vega_webgl2" !== Ym && am.vb.has(Ym) ? "vega_webgl2" : Ym
      }))
    }

    function dx() {
      var mm;
      return {
        gpu: null !== (mm = navigator.gpu) && void 0 !== mm ? mm : null,
        webgl2: lm.e,
        webgl1: () => function(mm) {
          let xm, Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hm.b;
          try {
            xm = mm.getContext("webgl")
          } catch {
            xm = null
          }
          if (null === xm) return [gx];
          const am = [];
          try {
            for (const Xm of Qm.extensions) null === xm.getExtension(Xm) && am.push(Xm);
            for (const [Xm, Om] of Object.entries(Qm.limits)) {
              const mm = xm[Xm],
                Qm = "number" === typeof mm ? xm.getParameter(mm) : null;
              ("number" !== typeof Qm || Qm < Om) && am.push(`limit:${Xm}`)
            }
            const mm = xm.getShaderPrecisionFormat(xm.VERTEX_SHADER, xm.HIGH_FLOAT);
            (null === mm || mm.precision < Qm.vertexHighFloatBits) && am.push("precision:vertex_high_float")
          } catch {
            am.push(Yx)
          }
          try {
            var Xm;
            null === (Xm = xm.getExtension("WEBGL_lose_context")) || void 0 === Xm || Xm.loseContext()
          } catch {}
          return am
        }(document.createElement("canvas")),
        webgl1First: () => Nx((() => kx((0, bm.getOperatingSystem)(), sm.y))),
        offAfterLoss: mm => Nx((() => mm ? (0, tm.I)() : gm.e.isWebGpuOffAfterLoss())),
        fewWasmMemories: rm.b,
        firefox148: Tm.c,
        winOldChromium: () => om.m,
        oldIntelDriver: mm => Nx((() => (0, Jm.g)(mm))),
        intelGen9: mm => Nx((() => (0, Jm.y)(mm))),
        storeIntelGen9Verdict: mm => {
          Pm.f.setItem(Jm.V, mm)
        },
        gpuClassWebGlArm: Tx,
        storeGpuClassVerdict: mm => {
          Pm.f.setItem(Jm.U, mm)
        },
        gpuClassOnWebGl: mm => (0, om.c)(mm),
        webGlDefaultFamily: mm => {
          var xm;
          const Qm = (0, nm.j)(mm.vendor, mm.architecture);
          return Jx(null !== (xm = (0, bm.pageOperatingSystem)()) && void 0 !== xm ? xm : "other", Qm) || "vega_webgl2" === rx(mm)
        },
        storeWebGlDefaultFamilyVerdict: mm => {
          Pm.f.setItem(Jm.Z, mm);
          const xm = Nx((() => {
            const xm = (0, bm.pageOperatingSystem)();
            if ("chrome_os" !== xm && "windows" !== xm) return !1;
            const Qm = Pm.f.getItem(Jm.U);
            if ("windows" === xm && !km.d.has(Qm)) return !1;
            const am = (0, sm.i)();
            return (0, km.i)({
              gpuClass: (0, Om.k)(),
              webGpuSettingOn: !0 === Pm.f.getItem(Xm.Uc),
              classVerdict: Qm,
              classVerdictOnWebGl: (0, om.c)(Qm),
              familyVerdictOnWebGl: mm,
              adapterFamily: null === am ? null : (0, nm.j)(am.vendor, am.architecture)
            })
          }));
          (0, km.m)(xm)
        },
        vegaWebGpuArm: rx,
        storeOldIntelSeen: dm.d,
        oldIntelDefault: dm.x,
        oldIntelDrawCheck: Xx,
        drawsIndirect: (mm, xm) => !0 !== Ux((() => xm ? jx(mm) : Wx(mm, window.location.search))),
        oldIntelPassDirect: dm.l,
        drawCheckAsked: ax,
        override: () => {
          var mm, xm;
          const Qm = hx();
          return Gx ??= null !== (mm = null === Qm || void 0 === Qm ? void 0 : Qm.from) && void 0 !== mm ? mm : null, null !== (xm = null === Qm || void 0 === Qm ? void 0 : Qm.asked) && void 0 !== xm ? xm : null
        },
        claimed: () => {
          const mm = wx((0, cm.e)());
          return "webgpu" === mm && (0, Sm.h)() ? null : mm
        },
        webGpuSetting: () => {
          if ((0, Sm.h)()) return null;
          if ("setting" === (0, em.p)()) return !1;
          const mm = Pm.f.getItem(Xm.Uc);
          return "boolean" === typeof mm ? mm : null
        },
        heldBack: () => om.e,
        storeHoldbackSpared: mm => {
          Pm.f.setItem(Jm.Q, mm)
        },
        intelGen9OnWebGl: () => om.g,
        mF: () => Nx((() => (0, Fm.d)(bm.featureFlags.settings.canUseShaderPacks))),
        windows: () => Nx((() => "windows" === (0, bm.getOperatingSystem)())),
        defaultCompatibility: pm.b
      }
    }

    function sx() {
      var mm, xm;
      return null !== (mm = null === (xm = hx(!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0])) || void 0 === xm ? void 0 : xm.asked) && void 0 !== mm ? mm : null
    }
    let Gx = null;

    function fx() {
      return Gx
    }

    function hx() {
      let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if ((0, Ym.o)("render") && "webgl1" === (0, Ym.k)("renderer")) return {
        asked: "webgl1",
        from: "debug"
      };
      const xm = [
        ["url", () => new URLSearchParams(window.location.search).get(ym.e)],
        ["key", () => Pm.f.getItem(ym.h)],
        ["legacy", () => {
          const xm = localStorage.getItem(nx);
          return null !== xm && mm && localStorage.removeItem(nx), "1" === xm ? "webgl2" : null
        }]
      ];
      for (const [Qm, am] of xm) {
        let mm = null;
        try {
          mm = wx(am())
        } catch {}
        if (null !== mm) return {
          asked: mm,
          from: Qm
        }
      }
      return null
    }

    function Ux(mm) {
      try {
        return mm()
      } catch {
        return null
      }
    }

    function Nx(mm) {
      try {
        return mm()
      } catch {
        return !1
      }
    }

    function wx(mm) {
      return "lite" === mm ? "webgpu" : "webgl2" === mm || "babylon" === mm ? "webgl" : null
    }

    function Ix(mm) {
      return "none" === mm || "compatibility_mode" === mm
    }
    async function Ex() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dx();
      const xm = await async function(mm) {
        var xm, Qm, am, Xm, Om, gm, Ym, cm, Km, ym;
        const em = lx(mm),
          {
            source: Fm
          } = em,
          bm = !em.asked,
          Vm = "gpu" in em && em.heldBack;
        let Dm = {};
        const um = function(mm) {
          let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          return Vm && !Ix(mm) ? {
            reason: "webgl_holdback",
            adapter: null,
            source: Fm
          } : {
            reason: mm,
            adapter: xm,
            source: Fm,
            ...Dm
          }
        };
        if (!("gpu" in em)) return um(em.refused);
        let Pm;
        try {
          Pm = await (0, Um.m)((0, Gm.p)(em.gpu, {
            compatibility: px(mm, em)
          }), AQ, `requestAdapter didn't settle in ${AQ/1e3} s`)
        } catch {
          return um("adapter_error")
        }
        if ("string" === typeof Pm) return um(Pm);
        const {
          adapter: tm,
          compatibility: Jm
        } = Pm;
        Jm && (Dm = {
          featureLevel: "compatibility"
        });
        const Am = (0, Gm.b)(tm);
        if ((0, Gm.i)(tm)) return um("software_adapter", Am);
        const Zm = mm.windows() && ox((0, nm.j)(Am.vendor, Am.architecture));
        if (mm.storeHoldbackSpared(Zm), Vm && !Zm) return um("webgl_holdback");
        const km = mm.intelGen9(tm);
        mm.storeIntelGen9Verdict(km);
        const om = km ? null : mm.gpuClassWebGlArm(tm, Jm);
        mm.storeGpuClassVerdict(null !== om && void 0 !== om && om);
        const Sm = mm.webGlDefaultFamily(Am);
        mm.storeWebGlDefaultFamilyVerdict(Sm);
        const Tm = mm.oldIntelDriver(tm);
        null === (xm = mm.storeOldIntelSeen) || void 0 === xm || xm.call(mm, Tm);
        const rm = bm && Tm ? null !== (Qm = null === (am = mm.oldIntelDefault) || void 0 === am ? void 0 : am.call(mm)) && void 0 !== Qm ? Qm : "webgl2" : null,
          sm = null === rm ? null : (0, dm.o)(rm);
        if (null !== sm) return um(sm, Am);
        const fm = um(null !== (Xm = Bx(Fm, {
            intelGen9: km,
            webGlArm: om,
            webGlDefaultFamily: Sm
          }, mm)) && void 0 !== Xm ? Xm : Jm ? "compatibility_mode" : "none", Am),
          hm = Ix(fm.reason),
          Nm = hm && null !== (Om = null === (gm = mm.vegaWebGpuArm) || void 0 === gm ? void 0 : gm.call(mm, Am)) && void 0 !== Om ? Om : null,
          wm = null === Nm || "vega_webgl2" === Nm ? fm : {
            ...fm,
            vegaArm: Nm
          },
          Im = {
            backend: "webgpu",
            ...wm
          },
          Em = !hm || "check" !== rm && "passed" !== rm ? null : null === (Ym = null === (cm = mm.drawsIndirect) || void 0 === cm ? void 0 : cm.call(mm, Im, !0)) || void 0 === Ym || Ym,
          Bm = "passed" === rm && !0 === Em && !0 === (null === (Km = mm.oldIntelPassDirect) || void 0 === Km ? void 0 : Km.call(mm)),
          pm = hm && ("check" === rm || Bm);
        if (hm && (pm || !0 === (null === (ym = mm.drawCheckAsked) || void 0 === ym ? void 0 : ym.call(mm)))) {
          var lm, Mm, im, Wm;
          const xm = null === (lm = pm ? Em : null === (Mm = mm.drawsIndirect) || void 0 === Mm ? void 0 : Mm.call(mm, Im, !1)) || void 0 === lm || lm;
          if ("pass" !== (null !== (im = await (null === (Wm = mm.oldIntelDrawCheck) || void 0 === Wm ? void 0 : Wm.call(mm, pm, xm))) && void 0 !== im ? im : "error")) return um("old_intel_selftest", Am)
        }
        return wm
      }(mm).finally(dm.A);
      if (Ix(xm.reason)) return {
        backend: "webgpu",
        ...xm
      };
      const Qm = "webgl1" === mm.override(),
        am = "not_requested" === xm.reason && ("override" === xm.source || "claim" === xm.source),
        Xm = !Qm && !am && mm.webgl1First();
      if (!Qm && !Xm && mm.webgl2()) return {
        backend: "webgl",
        ...xm
      };
      const Om = mm.webgl1();
      return 0 === Om.length ? {
        backend: "webgl1",
        ...xm
      } : Xm && mm.webgl2() ? {
        backend: "webgl",
        ...xm
      } : {
        missing: Om
      }
    }

    function Bx(mm, xm, Qm) {
      let {
        intelGen9: am,
        webGlArm: Xm,
        webGlDefaultFamily: Om
      } = xm;
      return "default" !== mm ? null : am && Qm.intelGen9OnWebGl() ? "intel_gen9" : null !== Xm && Qm.gpuClassOnWebGl(Xm) ? "gpu_class_webgl" : Om ? "gpu_wasm_arm" : null
    }

    function px(mm, xm) {
      let {
        source: Qm
      } = xm;
      return "pack" === Qm || "claim" === Qm ? void 0 : (0, pm.f)(Qm, mm.defaultCompatibility)
    }

    function lx(mm) {
      const xm = mm.override(),
        Qm = mm.webGpuSetting(),
        am = null === xm && !0 !== Qm && mm.mF(),
        Xm = null !== xm || null !== Qm || am ? null : mm.claimed(),
        Om = null !== xm ? "override" : !0 === Qm ? "setting" : am ? "pack" : !1 === Qm ? "setting" : null !== Xm ? "claim" : "default",
        nm = function(mm) {
          return "override" === mm || "setting" === mm
        }(Om);
      if ("webgl" === xm || "webgl1" === xm || "webgl" === Xm || "setting" === Om && !1 === Qm) return {
        source: Om,
        asked: nm,
        refused: "not_requested"
      };
      if (!mm.gpu) return {
        source: Om,
        asked: nm,
        refused: "no_webgpu_api"
      };
      const gm = "default" === Om && mm.heldBack();
      if (gm && !mm.windows()) return {
        source: Om,
        asked: nm,
        refused: "webgl_holdback"
      };
      const Ym = nm ? null : function(mm, xm) {
        if (mm.offAfterLoss("pack" === xm)) return "off_after_loss";
        if (mm.fewWasmMemories()) return "few_wasm_memories";
        if (mm.firefox148()) return "firefox_148";
        return "default" === xm && mm.winOldChromium() ? "win_old_chromium" : null
      }(mm, Om);
      return null !== Ym ? {
        source: Om,
        asked: nm,
        refused: gm ? "webgl_holdback" : Ym
      } : {
        source: Om,
        asked: nm,
        heldBack: gm,
        gpu: mm.gpu
      }
    }
    let Mx = !1;
    async function ix(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dx();
      if (null === mm) return null;
      const Qm = await Ex(xm);
      Mx = !("missing" in Qm) && "webgpu" === Qm.backend && "claim" === Qm.source, (0, Zm.e)(!("missing" in Qm) && "webgpu" === Qm.backend);
      const am = (0, sm.m)();
      return "missing" in Qm || "webgpu" === Qm.backend ? (0, Am.x)() : null !== am && (0, Am.q)(am.renderer), "missing" in Qm ? Qm : {
        ...Qm,
        load: mm[Qm.backend]
      }
    }

    function Wx(mm, xm, Qm) {
      var am;
      return "webgpu" === mm.backend && (null !== (am = YQ(mm, xm, "indirectDraws", "off", "on")) && void 0 !== am ? am : jx(mm, Qm))
    }

    function jx(mm, xm) {
      return "vega_webgpu_no_indirect" === mm.vegaArm || (!(null === mm.adapter || !(0, Jm.G)(mm.adapter, xm) || "gen9_no_indirect" !== Vm.e.intel_gen9_indirect_v1) || (!(null === mm.adapter || !(0, Jm.C)(mm.adapter, xm)) || null))
    }
    async function qx(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dx().gpu,
        am = arguments.length > 3 ? arguments[3] : void 0;
      const Xm = Wx(mm, xm, am);
      if (null !== Xm) return Xm;
      if (null === Qm) return !1;
      try {
        var Om;
        const mm = await (0, Um.m)(Qm.requestAdapter({
          powerPreference: "low-power"
        }).then((async mm => (null !== mm && await (0, Gm.e)(mm), mm))), AQ, `the low-power requestAdapter didn't settle in ${AQ/1e3} s`);
        return (0, Jm.C)(null !== (Om = null === mm || void 0 === mm ? void 0 : mm.info) && void 0 !== Om ? Om : {}, am)
      } catch (nm) {
        return nm instanceof Um.i
      }
    }

    function zx(mm, xm, Qm) {
      let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, bm.pageOperatingSystem)();
      if ("webgpu" !== mm.backend) return !1;
      const Xm = YQ(mm, xm, "terrainFetch", "texture", "storage");
      return null !== Xm ? Xm : null !== mm.adapter && ((0, Jm.s)(mm.adapter, Qm) || (0, Jm.o)(mm.adapter, am))
    }

    function Lx(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, bm.pageOperatingSystem)();
      if ("webgpu" !== mm.backend) return !1;
      const am = YQ(mm, xm, "terrainSlots", "offset", "instance");
      return null !== am ? am : null !== mm.adapter && null !== Qm && (0, Jm.k)(mm.adapter, Qm)
    }

    function Cx(mm, xm) {
      if ("webgpu" !== mm.backend) return !1;
      const Qm = YQ(mm, xm, "skyOrder", "early", "last");
      return null !== Qm ? Qm : null !== mm.adapter && (0, nm.j)(mm.adapter.vendor, mm.adapter.architecture) === Fx
    }
    const Rx = new Set(["android", "chrome_os", "linux"]);

    function Hx(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, bm.pageOperatingSystem)();
      if ("webgpu" !== mm.backend) return !1;
      const am = YQ(mm, xm, "uploadCopies", "off", "on");
      return null !== am ? am : !("compatibility_mode" !== mm.reason || null === Qm || !Rx.has(Qm)) || null !== mm.adapter && "powervr_rogue" === (0, nm.j)(mm.adapter.vendor, mm.adapter.architecture)
    }

    function mQ(mm, xm, Qm) {
      if ("webgpu" !== mm.backend) return !1;
      const am = YQ(mm, xm, "sceneDepth", "off", "on");
      return null !== am ? am : null !== mm.adapter && (0, Jm.v)(mm.adapter, Qm)
    }

    function xQ(mm, xm) {
      return "webgl" === mm.backend || "webgl1" === mm.backend ? YQ(mm, xm, "instancedTerrain", "1", "0") : null
    }

    function QQ(mm, xm, Qm) {
      var am;
      return "webgl" !== mm.backend ? null : null !== (am = YQ(mm, xm, "lifeformFold", "1", "0")) && void 0 !== am ? am : !Qm && null
    }

    function aQ(mm, xm) {
      if ("webgl" === mm.backend) {
        var Qm;
        const am = !0 === YQ(mm, xm, "glFenceTrim", "on", "off"),
          Xm = !0 === YQ(mm, xm, "constantArrays", "on", "off"),
          Om = null !== (Qm = YQ(mm, xm, "particleRecords", "inst", "tex")) && void 0 !== Qm ? Qm : "inst" === Vm.e.infernal_records_inst_v1;
        return (am ? Bm.f : 0) | (Xm ? Bm.d : 0) | (Om ? Bm.m : 0)
      }
      if ("webgpu" === mm.backend) {
        return (!0 === YQ(mm, xm, "gpuWorkDoneTrim", "on", "off") ? Bm.i : 0) | ("vega_webgpu_pacing" === mm.vegaArm ? Bm.t : 0)
      }
      return 0
    }

    function XQ(mm, xm) {
      if ("webgl1" !== mm.backend) return 0;
      const Qm = YQ(mm, xm, "slowLinks", "on", "off");
      return null === Qm ? 0 : Qm ? Bm.y : Bm.w
    }

    function OQ(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, bm.pageOperatingSystem)();
      if ("webgl" !== mm.backend) return 0;
      const am = YQ(mm, xm, "vaoPool", "1", "0");
      if (!(null !== am && void 0 !== am ? am : "ios" === Qm)) return 0;
      const Xm = !0 === YQ(mm, xm, "vaoPoolSize", "256", "64");
      return Bm.C | (Xm ? Bm.A : 0)
    }

    function nQ(mm, xm) {
      return "webgpu" !== mm.backend || xm && (null === mm.adapter || !(0, tm.M)(mm.adapter))
    }

    function gQ(mm, xm, Qm, am) {
      const Xm = new URLSearchParams(xm).get(Qm),
        Om = null !== Xm && void 0 !== Xm ? Xm : null === mm ? null : (0, cm.d)(Qm);
      return null !== Om && am(Om) ? (Mx ||= null === Xm && "webgpu" === (null === mm || void 0 === mm ? void 0 : mm.backend), Om) : null
    }

    function YQ(mm, xm, Qm, am, Xm) {
      const Om = gQ(mm, xm, Qm, (mm => mm === am || mm === Xm));
      return null === Om ? null : Om === am
    }

    function vQ(mm) {
      return null !== mm && "missing" in mm
    }

    function cQ(mm) {
      return 1 === mm.missing.length && mm.missing[0] === gx
    }

    function KQ(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !FQ(),
        Qm = arguments.length > 2 ? arguments[2] : void 0;
      return xm ? function(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gm.e,
          Qm = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const am = "start_failed" === mm || "pipeline_failed" === mm,
            Xm = (0, Ox.i)(mm, Qm),
            Om = xm.turnOffWebGpuAfterDeviceLoss(am ? "visible" : (0, tm.l)((0, um.h)()), am, Xm);
          return Mx && (0, cm.m)("webgpuLoss"), xm.isWebGpuOffAfterLoss() && "webgpu" === wx(Pm.f.getItem(ym.h)) && Pm.f.removeItem(ym.h), (0, Ym.o)("webgpuloss") && (0, Km.d)((xm => {
            var Qm;
            xm.noteWebGpuLoss(Om ? mm : `${mm}, which nothing kept`, null !== (Qm = Xm.message) && void 0 !== Qm ? Qm : null)
          })), Om
        } catch {
          return !1
        }
      }(mm, gm.e, Qm) ? null : "neither storage nor the address keeps WebGPU off" : "the URL asks for WebGPU"
    }
    const yQ = "framePacing";

    function eQ(mm, xm) {
      const Qm = gQ("webgpu" === (null === xm || void 0 === xm ? void 0 : xm.backend) ? xm : null, mm, yQ, (mm => /^\d{1,9}$/.test(mm)));
      return null !== Qm ? Number(Qm) : "webgpu" === (null === xm || void 0 === xm ? void 0 : xm.backend) && "vega_webgpu_pacing" === xm.vegaArm ? Ax : void 0
    }

    function FQ() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
      try {
        return "webgpu" === wx(new URLSearchParams(mm).get(ym.e))
      } catch {
        return !1
      }
    }

    function bQ(mm) {
      return !!DQ(mm) || mm instanceof Error && !(mm instanceof WebAssembly.RuntimeError) && mm.message.startsWith(`${fm.I.RenderSurfaceUnusable}:`)
    }
    const VQ = /^GPU(?:CommandEncoder\.(?:beginRenderPass|beginComputePass|finish)|RenderBundleEncoder\.finish|Texture\.createView): Unable to /;

    function DQ(mm) {
      const xm = mm instanceof Nm.d ? mm.trap : mm,
        {
          name: Qm,
          message: am
        } = null !== xm && void 0 !== xm ? xm : {};
      return "InvalidStateError" === Qm && "string" === typeof am && (am.startsWith("GPUDevice.") || VQ.test(am))
    }

    function uQ(mm, xm) {
      return mm === JQ ? bQ(xm) ? "start_failed" : null : DQ(xm) ? "frames_refused" : null
    }

    function PQ(mm) {
      const xm = mm;
      return "function" === typeof xm.UW && "function" === typeof xm.jW ? xm : null
    }

    function tQ(mm) {
      return "function" === typeof mm.kF ? mm : null
    }
    const JQ = "openRenderer";
    const AQ = 5e3,
      ZQ = 15e3;
    async function kQ(mm, xm, Qm, am, Xm, Om) {
      const nm = () => (0, Um.m)(function(mm, xm, Qm, am, Xm, Om) {
          const nm = (0, Nm.h)(mm, xm, (() => mm.kF(Qm, am, Xm, Om.indirectHangs, Om.storagePullBreaks, Om.splitPassBreaks, Om.earlySky, Om.instancedTerrain, Om.cellLight, Om.framesAhead, Om.webGpuRestores, Om.bufferCopiesCrash, Om.khrWarmLinks, Om.heldFrames, Om.lifeformFold, Om.underwaterTwins, Om.iosWebKit15, Om.firstInstanceBreaks, Om.ios15SerialLinks))),
            {
              firstVertex: gm
            } = Om,
            Ym = void 0 !== mm.Fmm;
          return void 0 !== gm || Ym ? nm.then((mm => (void 0 !== gm && (0, Im.e)(Qm, gm), Ym && (0, Em.c)(Qm), mm))) : nm
        }(mm, xm, Qm, am, Xm, Om), ZQ, `${fm.I.RenderSurfaceUnusable}: the renderer didn't open in ${ZQ/1e3} s`, SQ),
        gm = new wm.e(Qm);
      try {
        return await nm()
      } catch (Ym) {
        if (!(0, wm.f)(Ym)) throw Ym;
        const mm = await gm.waitForRestore();
        if ("restored" !== mm) throw Ym.message += "not_restored" === mm ? `; not restored in ${wm.b/1e3} s` : "; no loss event", Ym;
        return console.info("[bloxd-wasm-client] the WebGL context was handed over lost and the browser restored it: opening again"), await nm()
      } finally {
        gm.stop()
      }
    }
    async function oQ(mm, xm, Qm, am, Xm, Om) {
      if ("function" !== typeof mm.Y_) throw new Error("this core has no set_renderer");
      const nm = await kQ(xm, JQ, Qm, Xm, am, Om);
      try {
        mm.Y_(nm)
      } catch (gm) {
        throw SQ(nm), gm
      }
    }

    function SQ(mm) {
      try {
        mm.free()
      } catch {}
    }
  },
  42310: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => am,
      f: () => um,
      g: () => Vm,
      h: () => Dm,
      l: () => em,
      m: () => Fm,
      q: () => Km,
      t: () => ym,
      x: () => bm
    });
    class am extends Error {
      constructor(mm) {
        super(`the join's code did not load: ${mm instanceof Error?mm.message:String(mm)}`, {
          cause: mm
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === mm || void 0 === mm ? void 0 : mm.request
      }
    }
    let Xm = null,
      Om = null,
      nm = null;
    const gm = [];
    let Ym = null;

    function cm(mm, xm) {
      try {
        mm(xm)
      } catch (Qm) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", Qm)
      }
    }

    function Km() {
      return Ym
    }

    function ym(mm) {
      null === Ym ? gm.push(mm) : cm(mm, Ym)
    }

    function em(mm) {
      return Xm ??= Promise.all([Qm.e(103), Qm.e(102), Qm.e(140), Qm.e(228), Qm.e(107), Qm.e(267), Qm.e(310), Qm.e(167), Qm.e(293), Qm.e(137), Qm.e(314), Qm.e(349), Qm.e(350), Qm.e(112), Qm.e(114), Qm.e(292), Qm.e(171), Qm.e(271), Qm.e(60), Qm.e(128), Qm.e(351), Qm.e(337), Qm.e(324), Qm.e(309), Qm.e(82)]).then((() => Qm(45683))).then((xm => {
        xm.loadAudio(mm), Ym = xm;
        for (const mm of gm.splice(0)) cm(mm, xm);
        return xm
      })).catch((mm => {
        throw Xm = null, mm
      })), Xm
    }
    async function Fm(mm, xm) {
      try {
        const Qm = await em(mm);
        await Qm.loadClientGame(xm)
      } catch (Qm) {
        throw new am(Qm)
      }
    }

    function bm(mm, xm) {
      Om = {
        running: mm,
        shell: xm
      }
    }

    function Vm() {
      return nm
    }
    async function Dm(mm) {
      const xm = Om;
      if ((null === xm || void 0 === xm ? void 0 : xm.running) !== mm) throw new Error("the core's session has ended");
      const Qm = await em(xm.shell.audio).catch((mm => {
        throw new am(mm)
      }));
      if (null !== nm) return nm;
      if (Om !== xm || mm.isStopped) throw new Error("the core stopped while the game code loaded");
      if (nm = Qm.startGameHost(mm, xm.shell), null === nm) throw new Error("the core's shared tables didn't read, so the game can't start");
      return nm
    }

    function um() {
      null !== nm && (null !== Ym ? Ym.endGameHost(nm) : nm.closeGame()), nm = null, Om = null
    }
  },
  42142: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => am
    });
    const am = {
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
  42189: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Vm,
      f: () => um,
      h: () => gm
    });
    var am = Qm(8265),
      Xm = Qm(6485),
      Om = Qm(1067),
      nm = Qm(6511);

    function gm() {
      return (0, Xm.i)() || (0, nm.shaderPackPresetV2ArmLowAppliesOnGl)() || (0, Om.g)() ? "low" : "classic"
    }
    const Ym = {
        classic: 0,
        low: 1
      },
      cm = 0,
      Km = 1,
      ym = 2,
      em = 3,
      Fm = {
        [Km]: "another build's",
        [ym]: "altered",
        [em]: "not a look's file"
      },
      bm = {};

    function Vm(mm) {
      const xm = bm[mm] ??= ("low" === mm ? Qm.e(46).then((() => Qm.t(45623, 17))) : Qm.e(45).then((() => Qm.t(45629, 17)))).then((mm => {
        let {
          default: xm
        } = mm;
        return xm
      }));
      return xm.catch((() => {
        bm[mm] === xm && delete bm[mm]
      })), xm
    }
    class Dm {
      constructor(mm) {
        this.module = mm, this.loading = {}
      }
      pD() {
        return this.module.pD()
      }
      loaded(mm) {
        return this.module.ymm(Ym[mm])
      }
      ensure(mm) {
        if (this.loaded(mm)) return Promise.resolve();
        const xm = this.loading[mm] ??= Vm(mm).then((xm => {
          var Qm;
          const Xm = this.module.emm(Ym[mm], xm);
          if (Xm !== cm) throw Xm === ym && (0, am.o)("bloxd_wasm_webgl", "optional"), new Error(`WebGL2's ${mm} look's file was refused (${null!==(Qm=Fm[Xm])&&void 0!==Qm?Qm:Xm})`)
        }));
        return xm.catch((() => {
          this.loading[mm] === xm && delete this.loading[mm]
        })), xm
      }
    }

    function um(mm) {
      const xm = mm;
      return "function" !== typeof xm.emm || "function" !== typeof xm.ymm ? null : new Dm(xm)
    }
  },
  42198: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Ym,
      f: () => Km,
      i: () => cm
    });
    var am = Qm(1610),
      Xm = Qm(989);
    const Om = "wasmNoContextWaited",
      nm = "wasmNoContextBlockedAt",
      gm = Xm.c + 1e4;

    function Ym(mm, xm) {
      return mm && (0, am.f)(nm, xm, am.d), (0, am.f)(Om, xm, am.d) ? "full" : mm && cm(xm) > 0 ? "blockLeft" : null
    }

    function cm(mm) {
      var xm;
      const Qm = Number(null !== (xm = (0, am.o)((0, am.u)(), nm)) && void 0 !== xm ? xm : NaN) + gm - mm;
      return Qm > 0 && Qm <= gm ? Qm : 0
    }

    function Km() {
      try {
        var mm;
        null === (mm = (0, am.u)()) || void 0 === mm || mm.removeItem(nm)
      } catch {}
    }
  },
  42170: (mm, xm, Qm) => {
    Qm.d(xm, {
      A: () => em,
      C: () => ym,
      D: () => tm,
      G: () => Pm,
      d: () => Km,
      f: () => Ym,
      i: () => cm,
      m: () => bm,
      q: () => um,
      t: () => Fm,
      w: () => Dm,
      y: () => Vm
    });
    var am = Qm(6555),
      Xm = Qm(798),
      Om = Qm(89);
    const nm = 1,
      gm = 3,
      Ym = 4,
      cm = 8,
      Km = 16,
      ym = 32,
      em = 64,
      Fm = 128,
      bm = 512,
      Vm = 256,
      Dm = 1024,
      um = 2048;

    function Pm(mm, xm) {
      return 0 === xm ? mm : (null !== mm && void 0 !== mm ? mm : 0) | xm
    }

    function tm(mm) {
      var xm;
      const Qm = (0, Om.pageOperatingSystem)();
      return null !== (xm = function(mm, xm, Qm, am) {
        return (Qm ? am : "android" === xm) && "webgl" === mm ? nm : void 0
      }(mm, Qm, (0, Om.isMobileApp)(), (0, am.c)())) && void 0 !== xm ? xm : function(mm, xm, Qm) {
        return "windows" !== xm || "webgl" !== mm && "webgpu" !== mm || "capped" !== Qm ? void 0 : gm
      }(mm, Qm, Xm.e.cpu_warm_links_v1)
    }
  },
  42129: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => ex,
      g: () => nx,
      k: () => Px,
      m: () => ax,
      n: () => Jx,
      o: () => Dx,
      r: () => Qx,
      u: () => Ox,
      w: () => mx,
      x: () => vx,
      y: () => Kx,
      z: () => dx,
      A: () => sx,
      D: () => rx,
      F: () => Vx,
      I: () => gx,
      L: () => Fx,
      M: () => fx,
      N: () => Gx,
      Q: () => bx,
      T: () => Ax,
      W: () => ux,
      _: () => yx,
      cb: () => hx
    });
    var am = Qm(123),
      Xm = Qm(16),
      Om = Qm(7196),
      nm = Qm(89),
      gm = Qm(785),
      Ym = Qm(6575),
      cm = Qm(2562),
      Km = Qm(7526),
      ym = Qm(998),
      em = Qm(989),
      Fm = Qm(32),
      bm = Qm(2556),
      Vm = Qm(978),
      Dm = Qm(42137),
      um = Qm(42189),
      Pm = Qm(42198),
      tm = Qm(42162),
      Jm = Qm(42204),
      Am = Qm(42170),
      Zm = Qm(798),
      km = Qm(42224);
    const om = 1,
      Sm = new Set(["intel_gen7_8", "intel_gen9"]),
      Tm = new Set(["intel_gen11", "intel_xe_lp", "other_intel"]),
      rm = Sm;

    function dm(mm, xm, Qm) {
      return "webgl" === mm && "windows" === xm ? Qm() : null
    }

    function sm(mm) {
      return function(mm, xm, Qm, am) {
        const Xm = dm(mm, xm, am);
        if (null !== Xm) return Sm.has(Xm) || Tm.has(Xm) && "capped" === Qm ? om : void 0
      }(mm.backend, (0, nm.pageOperatingSystem)(), Zm.e.khr_warm_links_v1, (() => (0, km.c)(mm)))
    }

    function Gm(mm, xm, Qm) {
      const am = dm(mm, xm, Qm);
      return null !== am && Tm.has(am)
    }

    function fm(mm) {
      const {
        khr_warm_links_v1: xm,
        khr_later_links_v1: Qm
      } = Zm.e;
      return am = mm.backend, Xm = (0, nm.pageOperatingSystem)(), Om = Qm, gm = () => (0, km.c)(mm), "capped" === xm && "side_by_side" === Om && Gm(am, Xm, gm) ? Am.q : 0;
      var am, Xm, Om, gm
    }

    function hm(mm) {
      return function(mm, xm, Qm) {
        if ("android" === xm) return !1;
        const am = dm(mm, xm, Qm);
        return (null === am || !rm.has(am)) && void 0
      }(mm.backend, (0, nm.pageOperatingSystem)(), (() => (0, km.c)(mm)))
    }
    var Um = Qm(42230),
      Nm = (Qm(42279), Qm(42395)),
      wm = Qm(936),
      Im = Qm(941),
      Em = Qm(822),
      Bm = Qm(875);
    const pm = new Set(["windows", "macos", "chrome_os"]);

    function lm() {
      const mm = (0, nm.getOperatingSystem)();
      if ((0, nm.isWebKit)()) return {
        vendor: "apple",
        family: "apple",
        gpuClass: "ios" === mm ? "ios" : "other",
        os: mm
      };
      if (!(0, nm.isBlink)() || !pm.has(mm)) return null;
      const xm = (0, gm.u)();
      if (!xm || "none" !== (0, Bm.c)(xm)) return null;
      const Qm = (0, Im.l)(xm.vendor, xm.renderer),
        am = (0, wm.u)("");
      return "unknown" === Qm || "other" === Qm || null === am ? null : {
        vendor: (0, nm.normaliseGpuVendor)(xm.vendor),
        family: Qm,
        gpuClass: am,
        os: mm
      }
    }

    function Mm() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          ...(0, Dm.g)(),
          override: () => (0, Dm.V)(!1)
        },
        xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lm;
      try {
        const Qm = xm();
        if (null === Qm) return !1;
        const am = (0, Dm.Qb)(mm);
        if (!("gpu" in am) || am.heldBack && (!mm.windows() || !(0, Dm.s)(Qm.family))) return !1;
        if ("windows" === Qm.os && "qualcomm" === Qm.vendor && void 0 === (0, Dm.j)(mm, am)) return !1;
        const Xm = "windows" === Qm.os && "intel_gen9" === Qm.family,
          Om = {
            intelGen9: Xm,
            webGlArm: Xm ? null : (0, Dm.q)(Qm.gpuClass, Qm.family, Em.siteUsed),
            webGlDefaultFamily: (0, Dm.Jb)(Qm.os, Qm.family)
          };
        return null === (0, Dm.k)(am.source, Om, mm)
      } catch (Qm) {
        return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", Qm), !1
      }
    }
    var im = Qm(42254),
      Wm = Qm(2278),
      jm = Qm(1027);

    function qm(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      switch (mm) {
        case "override":
          return `override:${null!==xm&&void 0!==xm?xm:"unknown"}`;
        case "setting":
          return `setting:${(0,jm.i)(!1,Qm)}`;
        case "claim":
          return "claim:diag";
        case "pack":
        case "default":
          return mm;
        default:
          return mm
      }
    }
    var zm = Qm(42177);
    const Lm = "wasmJoinBuild";
    let Cm = null,
      Rm = null,
      Hm = null;

    function mx(mm) {
      Hm = mm
    }
    let xx = !1;

    function Qx() {
      xx = !0
    }

    function ax() {
      return xx
    }
    let Xx = !1;

    function Ox() {
      Xx = !0
    }

    function nx() {
      return Xx
    }

    function gx() {
      return Hm
    }
    let Yx = null;

    function vx(mm) {
      Yx = mm, (0, ym.d)(mm), bm.c.noteOpened()
    }
    const cx = "wasmClientRenderLost";

    function Kx() {
      Fm.i.setItem(cx, !0)
    }

    function yx() {
      return !0 === Fm.i.getItem(cx)
    }

    function ex() {
      Yx = null
    }

    function Fx() {
      return Yx
    }

    function bx() {
      if (null === Cm) {
        Fm.f.removeItem("wasmLastPick"), Fm.f.removeItem("wasmGuessVerdict");
        try {
          localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
        } catch {}(0, ym.k)(), Cm = (0, Vm.k)().then((() => (0, Dm.K)(Um.f))).then((mm => (bm.c.notePick(mm, (0, nm.pageOperatingSystem)()), function(mm) {
          if (null !== mm && !("missing" in mm) && "not_requested" === mm.reason) try {
            (0, Wm.d)({
              id: "device.webgpu_not_requested",
              value: qm(mm.source, (0, Dm.R)())
            })
          } catch (xm) {
            console.error("Failed to report device.webgpu_not_requested", xm)
          }
        }(mm), Qm.e(358).then((() => Qm(45620))).then((mm => {
          let {
            scheduleWebGpuOffReset: xm
          } = mm;
          xm()
        }), (mm => {
          console.warn("The WebGPU setting's off reset didn't load", mm)
        })), null === mm || (0, Dm.y)(mm) && (0, Dm.C)(mm) || (0, Pm.f)(), null === mm || (0, Dm.y)(mm) || (Rm = Nm.c[mm.backend], (0, Km.o)(mm), Xm.e.followGameGpu("webgpu" === mm.backend ? mm.adapter : null), "webgpu" === mm.backend && (0, im.d)()), mm)))
      }
      return Cm
    }

    function Vx() {
      return Rm
    }

    function Dx(mm) {
      return mm ? mm.load() : Promise.resolve().then((function() {
        var mm = new Error("Cannot find module '@bloxd/wasm/client'");
        throw mm.code = "MODULE_NOT_FOUND", mm
      })).then((mm => mm.bloxdWasmClient))
    }

    function ux(mm) {
      Fm.f.setItem(Lm, mm)
    }

    function Px() {
      return null !== Fm.f.getItem(Lm)
    }

    function tx(mm, xm) {
      const Qm = Fm.f.getItem(Lm);
      return null === Qm ? function(mm) {
        if (!1 === (0, gm.s)()) return "webgl1";
        if (void 0 !== (0, am.b)(mm, "webgpu") && Mm()) return "webgpu";
        return function() {
          try {
            return (0, Dm.Kb)((0, nm.getOperatingSystem)(), gm.m)
          } catch (mm) {
            return console.warn("[bloxd-wasm-client] the WebGL1 guess failed: guessing WebGL2", mm), !1
          }
        }() ? "webgl1" : "webgl"
      }(mm) : "none" === Qm ? null : "string" === typeof Qm && void 0 !== (0, am.b)(mm, Qm) ? Qm : (xm && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(Qm)}, is none of this client's: guessing WebGL2's`), "webgl")
    }
    async function Jx() {
      if (null === Um.f) return Dx(null);
      const mm = tx(Um.f, !0);
      return "webgl" === mm && (0, um.b)((0, um.h)()).catch((() => {})), null === mm ? null : Um.f[mm]()
    }

    function Ax() {
      if (null !== Cm || null === Um.f) return;
      const mm = tx(Um.f, !1);
      ("webgl" === mm || "webgpu" === mm && (0, gm.p)()) && (0, zm.b)()
    }
    let Zx = null,
      kx = null,
      ox = !1,
      Sx = null,
      Tx = null;

    function rx() {
      return Zx ??= bx().then((async mm => {
        const xm = null !== mm && !(0, Dm.y)(mm),
          Qm = xm ? sm(mm) : void 0,
          am = xm && (0, cm.c)(),
          Xm = {
            indirectHangs: xm && await (0, Dm.db)(mm, window.location.search),
            storagePullBreaks: xm && (0, Dm.sb)(mm, window.location.search),
            firstInstanceBreaks: xm && (0, Dm.ab)(mm, window.location.search),
            splitPassBreaks: xm && (0, Dm.rb)(mm, window.location.search),
            earlySky: xm && (0, Dm.$)(mm, window.location.search),
            instancedTerrain: xm ? (0, Dm.eb)(mm, window.location.search) : null,
            cellLight: xm && await (0, Om.g)("cellLight"),
            framesAhead: (0, Dm.o)(window.location.search, xm ? mm : null),
            webGpuRestores: !xm || (0, Dm.xb)(mm, (0, Jm.e)()),
            bufferCopiesCrash: xm && (0, Dm.Z)(mm, window.location.search),
            firstVertex: xm ? (0, tm.g)(mm.backend, window.location.search) : void 0,
            khrWarmLinks: Qm,
            underwaterTwins: xm ? hm(mm) : void 0,
            heldFrames: xm ? (0, Am.G)((0, Am.D)(mm.backend), (0, Dm.mb)(mm, window.location.search) | (0, Dm.ub)(mm, window.location.search) | (0, Dm.qb)(mm, window.location.search) | fm(mm)) : void 0,
            lifeformFold: xm ? (0, Dm.gb)(mm, window.location.search, am) : null,
            iosWebKit15: xm ? am : void 0,
            ios15SerialLinks: am ? (0, Ym.i)() : void 0
          };
        return kx = Xm.indirectHangs, ox = xm && function(mm) {
          return Gm(mm.backend, (0, nm.pageOperatingSystem)(), (() => (0, km.c)(mm)))
        }(mm), Sx = !Xm.webGpuRestores, Tx = xm && "webgpu" === mm.backend && null !== mm.adapter && (0, em.M)(mm.adapter), Xm
      })), Zx
    }

    function dx() {
      return kx
    }

    function sx() {
      return ox
    }

    function Gx() {
      return Sx
    }

    function fx() {
      return Tx
    }
    async function hx() {
      const mm = null === Cm ? null : await Cm;
      return null !== mm && (0, Dm.y)(mm) && (Cm = null, Zx = null, kx = null, Sx = null), bx()
    }
  },
  42162: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => gm,
      g: () => Om
    });
    var am = Qm(941);
    const Xm = "provokingVertex";

    function Om(mm, xm) {
      if ("webgl" !== mm) return;
      const Qm = new URLSearchParams(xm).get(Xm);
      return "first" === Qm || "last" !== Qm && null
    }
    const nm = new WeakSet;

    function gm(mm, xm) {
      var Qm, Xm;
      let Om = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (Qm = null === (Xm = globalThis.navigator) || void 0 === Xm ? void 0 : Xm.userAgent) && void 0 !== Qm ? Qm : "";
      try {
        !1 === xm || nm.has(mm) || (nm.add(mm), mm.addEventListener("webglcontextrestored", (() => {
          gm(mm, xm, Om)
        })));
        const Qm = mm.getContext("webgl2");
        if (null === Qm || Qm.isContextLost()) return !1;
        if (!(null !== xm && void 0 !== xm ? xm : function(mm, xm) {
            var Qm, Xm;
            const Om = mm.getExtension("WEBGL_debug_renderer_info");
            if (null === Om) return !1;
            return function(mm, xm, Qm) {
              return Qm.includes("Windows") && "adreno_6" === (0, am.l)(mm, xm)
            }(String(null !== (Qm = mm.getParameter(Om.UNMASKED_VENDOR_WEBGL)) && void 0 !== Qm ? Qm : ""), String(null !== (Xm = mm.getParameter(Om.UNMASKED_RENDERER_WEBGL)) && void 0 !== Xm ? Xm : ""), xm)
          }(Qm, Om))) return !1;
        const Xm = Qm.getExtension("WEBGL_provoking_vertex");
        return null !== Xm && (Xm.provokingVertexWEBGL(Xm.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
      } catch (Ym) {
        return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", Ym), !1
      }
    }
  },
  42185: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => cm,
      e: () => gm,
      i: () => Km,
      m: () => nm
    });
    var am = Qm(1010),
      Xm = Qm(1015);
    let Om;

    function nm(mm) {
      var xm;
      const Qm = Om;
      return Om = void 0, null !== (xm = Ym(mm)) && void 0 !== xm ? xm : Qm
    }

    function gm(mm) {
      let xm;
      try {
        xm = Ym(mm), void 0 !== xm && (Om = xm, (0, Xm.d)((0, am.m)(xm.reason, xm.message)))
      } catch (Qm) {
        console.warn("Couldn't keep the WebGPU loss's cause", Qm)
      }
      return xm
    }

    function Ym(mm) {
      var xm;
      const Qm = null === mm || void 0 === mm || null === (xm = mm.Aq) || void 0 === xm ? void 0 : xm.call(mm),
        am = null === mm || void 0 === mm ? void 0 : mm.Fq();
      if (void 0 === am) return;
      const Xm = new Error(am);
      return void 0 !== Qm && (Xm.reason = Qm), Xm
    }

    function cm(mm) {
      return mm instanceof Error ? mm : void 0
    }

    function Km(mm, xm) {
      return "lost" !== mm && "frames_refused" !== mm ? {} : (0, am.m)("frames_refused" === mm ? mm : null === xm || void 0 === xm ? void 0 : xm.reason, null === xm || void 0 === xm ? void 0 : xm.message)
    }
  },
  42230: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => em,
      f: () => ym
    });
    var am = Qm(42237);
    const Xm = new WeakSet;
    const Om = "bloxd",
      nm = ["scene", "scene-batches", "scene-depth", "scene-depth-copy", "scene-texture", "terrain", "terrain-frame", "terrain-material", "terrain-chunk-slots", "terrain-chunk-table", "terrain-page-grow", "mesh-frame", "mesh-instances", "sun-shadow-volume", "sun-shadow-volume-work", "sun-shadow-mask", "sun-shadow-sweep", "entity-sweep", "camera-tint", "particles", "particles-frame", "particles-ring", "earth-sky", "mip-blit", "uploads", "uploads-grow"],
      gm = new WeakSet;
    let Ym = !1;

    function cm(mm) {
      var xm;
      const Qm = mm;
      Qm.addEventListener("uncapturederror", Km, {
        once: !0
      }), null === (xm = Qm.lost) || void 0 === xm || xm.then((() => {
        Qm.removeEventListener("uncapturederror", Km)
      })).catch((() => {}))
    }

    function Km(mm) {
      if (!Ym) {
        Ym = !0;
        try {
          const {
            error: xm
          } = mm;
          (0, am.reportGpuRefused)(function(mm) {
            const xm = globalThis,
              Qm = Qm => {
                const am = xm[Qm];
                return "function" === typeof am && mm instanceof am
              };
            return Qm("GPUValidationError") ? "validation" : Qm("GPUOutOfMemoryError") ? "memory" : Qm("GPUInternalError") ? "internal" : "other"
          }(xm), function(mm) {
            if ("string" !== typeof mm) return "unknown";
            for (const [, xm] of mm.matchAll(/"([a-z0-9]+(?:-[a-z0-9]+)*)"/g))
              if (xm !== Om) return nm.includes(xm) ? xm : "unlisted";
            return "unknown"
          }(null === xm || void 0 === xm ? void 0 : xm.message))
        } catch {}
      }
    }
    const ym = {
        webgpu: async () => (function() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
          if (void 0 === mm || Xm.has(mm.prototype)) return;
          Xm.add(mm.prototype);
          const xm = mm.prototype.requestDevice;
          mm.prototype.requestDevice = function(mm) {
            var Qm;
            const Xm = null !== (Qm = null === mm || void 0 === mm ? void 0 : mm.requiredLimits) && void 0 !== Qm ? Qm : {},
              Om = Object.keys(Xm).filter((mm => !(mm in this.limits)));
            if (0 === Om.length) return xm.call(this, mm);
            const nm = Object.fromEntries(Object.entries(Xm).filter((mm => {
              let [xm] = mm;
              return xm in this.limits
            })));
            return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${Om.join(", ")}`), (0, am.reportDroppedRequiredLimits)(Om), xm.call(this, {
              ...mm,
              requiredLimits: nm
            })
          }
        }(), function() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
          if (void 0 === mm || gm.has(mm.prototype)) return;
          gm.add(mm.prototype);
          const xm = mm.prototype.requestDevice;
          mm.prototype.requestDevice = function(mm) {
            const Qm = xm.call(this, mm);
            return (null === mm || void 0 === mm ? void 0 : mm.label) === Om && Qm.then(cm).catch((() => {})), Qm
          }
        }(), (await Qm.e(7).then((() => Qm(45634)))).bloxdWasmWebgpu),
        webgl: async () => (await Qm.e(5).then((() => Qm(45642)))).bloxdWasmWebgl,
        webgl1: async () => (await Qm.e(6).then((() => Qm(45652)))).bloxdWasmWebgl1
      },
      em = async () => (await Qm.e(4).then((() => Qm(45666)))).compileAnimationPackInWasm
  },
  42224: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => cm
    });
    var am = Qm(941),
      Xm = Qm(89),
      Om = Qm(785);
    const nm = new Set(["android", "ios"]);
    let gm = null;

    function Ym() {
      return gm ??= function() {
        let mm = null;
        try {
          var xm, Qm, Xm;
          const nm = document.createElement("canvas"),
            gm = {
              powerPreference: Om.b
            };
          if (mm = null !== (xm = nm.getContext("webgl2", gm)) && void 0 !== xm ? xm : nm.getContext("webgl", gm), !mm) return null;
          const Ym = mm.getExtension("WEBGL_debug_renderer_info");
          if (!Ym) return "unknown";
          const cm = String(null !== (Qm = mm.getParameter(Ym.UNMASKED_RENDERER_WEBGL)) && void 0 !== Qm ? Qm : "");
          return "" === cm ? "unknown" : (0, am.l)(String(null !== (Xm = mm.getParameter(Ym.UNMASKED_VENDOR_WEBGL)) && void 0 !== Xm ? Xm : ""), cm)
        } catch {
          return null
        } finally {
          try {
            var nm, gm;
            null === (nm = mm) || void 0 === nm || null === (gm = nm.getExtension("WEBGL_lose_context")) || void 0 === gm || gm.loseContext()
          } catch {}
        }
      }(), gm
    }

    function cm(mm) {
      const xm = (0, Xm.pageOperatingSystem)();
      return null === xm ? null : function(mm, xm, Qm) {
        const Xm = "software_adapter" === mm.reason ? null : mm.adapter,
          Om = null === Xm || "" === Xm.vendor ? null : (0, am.j)(Xm.vendor, Xm.architecture);
        return null !== Om && "other_intel" !== Om ? Om : nm.has(xm) ? null : Qm()
      }(mm, xm, Ym)
    }
  },
  42177: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => gm,
      e: () => Ym
    });
    var am = Qm(785);
    let Xm = !1;

    function Om() {
      let mm = null;
      try {
        return mm = document.createElement("canvas").getContext("webgl2"), null !== mm
      } catch {
        return !1
      } finally {
        try {
          var xm, Qm;
          null === (xm = mm) || void 0 === xm || null === (Qm = xm.getExtension("WEBGL_lose_context")) || void 0 === Qm || Qm.loseContext()
        } catch {}
      }
    }

    function nm() {
      "hidden" === document.visibilityState && (Xm = !1, document.removeEventListener("visibilitychange", nm))
    }

    function gm() {
      Xm || "visible" !== document.visibilityState || !(0, am.p)() && !Om() || (Xm = !0, document.addEventListener("visibilitychange", nm))
    }

    function Ym() {
      return Xm || Om()
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);