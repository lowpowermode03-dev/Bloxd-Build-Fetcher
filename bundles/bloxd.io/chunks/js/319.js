export const id = 319;
export const ids = [319];
export const modules = {
  42873: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => EU,
      g: () => DU,
      h: () => dU,
      l: () => cU,
      m: () => HU,
      o: () => hU
    });
    class EU extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function cU(UU) {
      return UU instanceof RangeError && /call stack/i.test(UU.message) || UU instanceof Error && "InternalError" === UU.name && /recursion/i.test(UU.message)
    }
    const XU = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function dU(UU) {
      var pU;
      return UU instanceof WebAssembly.RuntimeError || UU instanceof EU || cU(UU) && XU.test(null !== (pU = UU.stack) && void 0 !== pU ? pU : "")
    }

    function HU(UU, pU) {
      if (dU(UU)) throw UU;
      console.error(pU, UU)
    }

    function sU(UU, pU, aU, cU, XU) {
      if (pU % cU !== 0 || pU + aU > UU.byteLength) throw new EU(`${XU}: ${aU} bytes at ${pU}, ${cU}-aligned, outside ${UU.byteLength} bytes of memory`)
    }

    function hU(UU, pU, aU, EU, cU) {
      return 0 === aU ? null : (sU(pU, aU, EU * UU.BYTES_PER_ELEMENT, UU.BYTES_PER_ELEMENT, cU), new UU(pU, aU, EU))
    }

    function DU(UU, pU, aU, EU, cU) {
      return 0 === pU ? null : (sU(UU, pU, aU, EU, cU), new DataView(UU, pU, aU))
    }
  },
  42720: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => za,
      f: () => Mp,
      i: () => La,
      l: () => Np,
      o: () => op,
      p: () => kp,
      q: () => qa,
      r: () => Zp,
      s: () => Ip,
      v: () => Za,
      z: () => Ca,
      A: () => ra,
      C: () => Pa,
      F: () => Ra,
      J: () => Na,
      M: () => Ua,
      Q: () => tp,
      R: () => Sp,
      T: () => Lp,
      V: () => sa,
      X: () => da,
      Y: () => Xa,
      _: () => Ea,
      cb: () => Da,
      gb: () => va,
      hb: () => xa,
      jb: () => Aa,
      lb: () => na,
      ob: () => ha,
      rb: () => ca,
      vb: () => Ma,
      zb: () => Ka,
      Ab: () => Dp,
      Bb: () => vp,
      Cb: () => fa,
      Fb: () => qp,
      Hb: () => Pp,
      Kb: () => la,
      Lb: () => mp,
      Nb: () => Ia,
      Rb: () => np,
      Qb: () => Ap
    });
    var EU = aU(856),
      cU = aU(467),
      XU = aU(993),
      dU = aU(996),
      HU = aU(28),
      sU = aU(2387),
      hU = aU(1722),
      DU = aU(7778),
      vU = aU(1058),
      AU = aU(1052),
      nU = aU(6593),
      MU = aU(106),
      KU = aU(851),
      VU = aU(871),
      bU = aU(1045),
      CU = aU(43),
      rU = aU(1041),
      TU = aU(829),
      fU = aU(6844),
      WU = aU(7081),
      qU = aU(6588),
      lU = aU(1088),
      RU = aU(1111),
      FU = aU(1015),
      PU = aU(1030),
      IU = aU(843),
      ZU = aU(840),
      xU = aU(832),
      zU = aU(8673),
      BU = aU(42725),
      uU = aU(1182),
      YU = aU(42730),
      NU = aU(42739),
      LU = aU(42747),
      GU = aU(40236),
      SU = aU(42756),
      iU = aU(40254),
      jU = aU(42762);
    const eU = 64,
      QU = 5e3,
      tU = 8,
      JU = 4,
      yU = eU * JU,
      kU = [0, 0, 0, 255],
      oU = [{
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
      gU = 4,
      mU = [{
        x: 16,
        y: 16,
        color: oU[0].color
      }, {
        x: 48,
        y: 16,
        color: oU[1].color
      }, {
        x: 16,
        y: 48,
        color: oU[2].color
      }, {
        x: 48,
        y: 48,
        color: oU[3].color
      }, {
        x: 28,
        y: 28,
        color: oU[4].color
      }, {
        x: 35,
        y: 35,
        color: oU[4].color
      }, {
        x: 0,
        y: 0,
        color: kU
      }, {
        x: 63,
        y: 63,
        color: kU
      }, {
        x: 1,
        y: 32,
        color: kU
      }, {
        x: 32,
        y: 1,
        color: kU
      }, {
        x: 32,
        y: 62,
        color: kU
      }, {
        x: 62,
        y: 32,
        color: kU
      }],
      wU = "\n@group(0) @binding(0) var<storage, read> rects: array<vec4f>;\n\nstruct Out {\n\t@builtin(position) position: vec4f,\n\t@location(0) color: vec4f,\n}\n\n@vertex\nfn vs(@location(0) corner: vec2f, @location(1) color: vec4f, @builtin(instance_index) instance: u32) -> Out {\n\tlet rect = rects[instance];\n\tvar out: Out;\n\tout.position = vec4f(rect.xy + corner * rect.zw, 0.0, 1.0);\n\tout.color = color;\n\treturn out;\n}\n\n@fragment\nfn fs(@location(0) color: vec4f) -> @location(0) vec4f {\n\treturn color;\n}\n";

    function OU(UU) {
      return !(UU.length < yU * eU) && mU.every((pU => {
        let {
          x: aU,
          y: EU,
          color: cU
        } = pU;
        const XU = EU * yU + aU * JU;
        return cU.every(((pU, aU) => Math.abs(UU[XU + aU] - pU) <= tU))
      }))
    }
    async function Up(UU, pU) {
      const aU = "rgba8unorm";
      UU.pushErrorScope("validation");
      const EU = UU.createShaderModule({
          code: wU
        }),
        cU = UU.createRenderPipeline({
          layout: "auto",
          vertex: {
            module: EU,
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
            module: EU,
            entryPoint: "fs",
            targets: [{
              format: aU
            }]
          },
          primitive: {
            topology: "triangle-list"
          },
          multisample: {
            count: 4
          }
        }),
        XU = (pU, aU) => {
          const EU = UU.createBuffer({
            size: aU.byteLength,
            usage: pU | GPUBufferUsage.COPY_DST
          });
          return UU.queue.writeBuffer(EU, 0, aU), EU
        },
        dU = XU(GPUBufferUsage.VERTEX, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1])),
        HU = XU(GPUBufferUsage.INDEX, new Uint16Array([0, 1, 2, 2, 1, 3])),
        sU = XU(GPUBufferUsage.VERTEX, new Uint8Array(oU.flatMap((UU => {
          let {
            color: pU
          } = UU;
          return [...pU]
        })))),
        hU = XU(GPUBufferUsage.STORAGE, new Float32Array(oU.flatMap((UU => {
          let {
            rect: pU
          } = UU;
          return [...pU]
        })))),
        DU = UU.createBindGroup({
          layout: cU.getBindGroupLayout(0),
          entries: [{
            binding: 0,
            resource: {
              buffer: hU
            }
          }]
        }),
        vU = UU => {
          UU.setPipeline(cU), UU.setBindGroup(0, DU), UU.setVertexBuffer(0, dU), UU.setVertexBuffer(1, sU), UU.setIndexBuffer(HU, "uint16")
        };
      let AU = null;
      if (pU) {
        const pU = UU.createRenderBundleEncoder({
          colorFormats: [aU],
          sampleCount: 4
        });
        vU(pU), pU.drawIndexedIndirect(XU(GPUBufferUsage.INDIRECT, new Uint32Array([6, gU, 0, 0, 0])), 0), AU = pU.finish()
      }
      const nU = [eU, eU],
        MU = UU.createTexture({
          size: nU,
          format: aU,
          sampleCount: 4,
          usage: GPUTextureUsage.RENDER_ATTACHMENT
        }),
        KU = UU.createTexture({
          size: nU,
          format: aU,
          usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.COPY_SRC
        }),
        VU = UU.createBuffer({
          size: yU * eU,
          usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
        }),
        bU = UU.createCommandEncoder(),
        CU = bU.beginRenderPass({
          colorAttachments: [{
            view: MU.createView(),
            resolveTarget: KU.createView(),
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
      return vU(CU), null === AU ? CU.drawIndexed(6, gU) : (CU.executeBundles([AU]), vU(CU)), CU.drawIndexed(6, 1, 0, 0, gU), CU.end(), bU.copyTextureToBuffer({
        texture: KU
      }, {
        buffer: VU,
        bytesPerRow: yU
      }, nU), UU.queue.submit([bU.finish()]), null !== await UU.popErrorScope() ? "error" : (await VU.mapAsync(GPUMapMode.READ), new Uint8Array(VU.getMappedRange().slice(0)))
    }
    async function pp(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : QU,
        EU = null,
        cU = !1;
      const XU = async () => {
        const aU = await UU.requestAdapter({
          powerPreference: ZU.c
        });
        if (null === aU) return "error";
        const XU = await aU.requestDevice();
        if (cU) return XU.destroy(), "timeout";
        EU = XU;
        const dU = EU.lost.then((() => "error")),
          HU = await Promise.race([Up(EU, pU), dU]);
        return "error" === HU ? "error" : OU(HU) ? "pass" : "misdraw"
      };
      try {
        return await (0, uU.l)(XU(), aU, `the old Intel draw check didn't settle in ${aU/1e3} s`)
      } catch (HU) {
        return HU instanceof uU.f ? (cU = !0, "timeout") : (console.warn("The old Intel draw check failed.", HU), "error")
      } finally {
        var dU;
        null === (dU = EU) || void 0 === dU || dU.destroy()
      }
    }
    const ap = "oldIntelDrawCheck";

    function Ep() {
      try {
        return new URLSearchParams(window.location.search).has(ap)
      } catch {
        return !1
      }
    }
    async function cp(UU, pU) {
      const aU = navigator.gpu,
        EU = void 0 === aU ? "error" : await pp(aU, pU);
      return UU && (0, IU.F)(EU, pU), (0, IU.f)(EU), console.info(`Old Intel draw check: ${EU}.`), EU
    }
    var Xp = aU(42771);
    const dp = "bloxd-webgpuOffAfterLoss",
      Hp = "context:webgl",
      sp = "probe:threw";

    function hp(UU) {
      let pU, aU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : BU.d;
      try {
        pU = UU.getContext("webgl")
      } catch {
        pU = null
      }
      if (null === pU) return [Hp];
      const EU = [];
      try {
        for (const cU of aU.extensions) null === pU.getExtension(cU) && EU.push(cU);
        for (const [cU, XU] of Object.entries(aU.limits)) {
          const UU = pU[cU],
            aU = "number" === typeof UU ? pU.getParameter(UU) : null;
          ("number" !== typeof aU || aU < XU) && EU.push(`limit:${cU}`)
        }
        const UU = pU.getShaderPrecisionFormat(pU.VERTEX_SHADER, pU.HIGH_FLOAT);
        (null === UU || UU.precision < aU.vertexHighFloatBits) && EU.push("precision:vertex_high_float")
      } catch {
        EU.push(sp)
      }
      try {
        var cU;
        null === (cU = pU.getExtension("WEBGL_lose_context")) || void 0 === cU || cU.loseContext()
      } catch {}
      return EU
    }

    function Dp(UU) {
      return UU.includes("Web page caused context loss and was blocked")
    }

    function vp(UU) {
      return /\bGL_(?:VENDOR|RENDERER) = Disabled\b/.test(UU) || UU.includes("disabled by enterprise policy or commandline switch") || UU.includes("WebGL is currently disabled")
    }

    function Ap() {
      const UU = document.createElement("canvas");
      let pU = "";
      UU.addEventListener("webglcontextcreationerror", (UU => {
        pU = UU.statusMessage
      }));
      try {
        var aU, EU;
        null === (aU = UU.getContext("webgl")) || void 0 === aU || null === (EU = aU.getExtension("WEBGL_lose_context")) || void 0 === EU || EU.loseContext()
      } catch (cU) {
        return String(cU)
      }
      return pU
    }

    function np(UU) {
      let pU;
      try {
        pU = UU.getContext("webgl", {
          powerPreference: ZU.c
        })
      } catch {
        pU = null
      }
      if (null === pU) return null;
      let aU = null;
      try {
        const UU = pU.getParameter(pU.MAX_TEXTURE_SIZE);
        aU = "number" === typeof UU && UU > 0 ? UU : null
      } catch {
        aU = null
      }
      try {
        var EU;
        null === (EU = pU.getExtension("WEBGL_lose_context")) || void 0 === EU || EU.loseContext()
      } catch {}
      return aU
    }
    const Mp = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]),
      Kp = "mali_valhall",
      Vp = "mali_bifrost",
      bp = "adreno_6",
      Cp = new Map([
        ["intel_gen11", "gen11_low_webgl2"],
        ["intel_xe_lp", "n100_webgl2"]
      ]);

    function rp(UU, pU, aU) {
      let EU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      return aU === Vp && ("" === UU || (0, dU.s)(UU, Vp)) ? Vp : EU && null !== aU && (0, dU.s)(UU, aU) ? aU : (0, dU.j)(UU, pU)
    }
    const Tp = new Set(["nvidia_pre_turing"]),
      fp = new Set(["intel_gen7_8"]),
      Wp = new Set(["intel_gen11"]);

    function qp(UU, pU) {
      return fp.has(pU) || "chrome_os" === UU && Wp.has(pU)
    }

    function lp(UU, pU, aU) {
      const EU = pU.architecture.toLowerCase(),
        cU = UU => "" === EU || UU.includes(EU);
      if ("windows" !== UU || "amd" !== (0, MU.normaliseGpuVendor)(pU.vendor) || ![...fU.d.values()].some(cU)) return !1;
      const dU = aU(),
        HU = null === dU ? void 0 : (0, XU.q)(dU.renderer),
        sU = void 0 === HU ? void 0 : fU.d.get(HU);
      return void 0 !== sU && cU(sU)
    }
    const Rp = 2,
      Fp = new Set(["powervr_rogue"]);

    function Pp(UU, pU) {
      if ("chrome_os" !== UU) return !1;
      const aU = pU();
      return null !== aU && Fp.has((0, dU.k)(aU.vendor, aU.renderer))
    }

    function Ip(UU) {
      return Tp.has(UU)
    }

    function Zp(UU, pU, aU) {
      if ("android_qualcomm" === UU && pU === bp && "mobileAndroid" === aU) return "adreno6_webgl2";
      if (!Mp.has(UU)) return null;
      if ("android_arm" === UU && pU === Vp) return "bifrost_webgl2";
      if ("chromeos_intel" === UU) return "cros_intel_webgl2";
      const EU = "windows_intel_low" === UU ? Cp.get(pU) : void 0;
      return void 0 !== EU ? EU : "android_arm" === UU && pU === Kp && "mobileAndroid" !== aU ? "webgpu_default" : "webgl_default"
    }

    function xp(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      return jp((() => {
        var aU, EU, cU, HU;
        const sU = null !== (aU = null === (EU = UU.info) || void 0 === EU ? void 0 : EU.vendor) && void 0 !== aU ? aU : "";
        return "windows" === (0, MU.getOperatingSystem)() && "" !== sU && "intel" !== (0, MU.normaliseGpuVendor)(sU) ? null : ((0, MU.seedGpuVendor)(sU), (0, RU.h)() ? "webgl_default" : Zp((0, XU.j)(), rp(sU, null !== (cU = null === (HU = UU.info) || void 0 === HU ? void 0 : HU.architecture) && void 0 !== cU ? cU : "", (0, dU.u)(), pU), VU.siteUsed))
      }))
    }

    function zp(UU) {
      return jp((() => {
        var pU;
        let aU = !1,
          cU = null;
        const XU = lp(null !== (pU = (0, MU.pageOperatingSystem)()) && void 0 !== pU ? pU : "other", UU, (() => {
          var UU;
          return aU = !0, cU = null !== (UU = (0, ZU.l)()) && void 0 !== UU ? UU : (0, ZU.x)(), cU
        }));
        if ((0, fU.y)(XU, aU ? Bp(XU, UU, cU) : "" === UU.vendor ? "unknown" : "other"), !XU) return null;
        const dU = KU.b.vega_igpu_webgpu_v1;
        return "vega_webgl2" !== dU && EU.Yb.has(dU) ? "vega_webgl2" : dU
      }))
    }

    function Bp(UU, pU, aU) {
      const EU = null === aU ? "unknown" : (0, fU.h)(aU.renderer);
      return UU || "other" === EU && null !== aU && Yp(pU, aU) ? EU : "unknown"
    }

    function Yp(UU, pU) {
      const aU = (0, dU.k)(pU.vendor, pU.renderer),
        EU = (0, dU.j)(UU.vendor, UU.architecture);
      return "amd_gcn" === aU && "amd_gcn" === EU ? /vega/i.test(pU.renderer) : "other_amd" === aU || ("other_amd" === EU ? (0, dU.s)("amd", aU) : aU === EU)
    }

    function Np() {
      var UU;
      return {
        gpu: null !== (UU = navigator.gpu) && void 0 !== UU ? UU : null,
        webgl2: jU.g,
        webgl1: () => hp(document.createElement("canvas")),
        webgl1First: () => ep((() => Pp((0, MU.getOperatingSystem)(), ZU.x))),
        offAfterLoss: UU => ep((() => UU ? (0, rU.H)() : HU.e.isWebGpuOffAfterLoss())),
        fewWasmMemories: PU.d,
        firefox148: FU.b,
        winOldChromium: () => lU.n,
        oldIntelDriver: UU => ep((() => (0, TU.g)(UU))),
        intelGen9: UU => ep((() => (0, TU.v)(UU))),
        storeIntelGen9Verdict: UU => {
          CU.g.setItem(TU.O, UU)
        },
        gpuClassWebGlArm: xp,
        storeGpuClassVerdict: UU => {
          CU.g.setItem(TU.N, UU)
        },
        gpuClassOnWebGl: UU => (0, lU.b)(UU),
        webGlDefaultFamily: UU => {
          var pU;
          const aU = (0, dU.j)(UU.vendor, UU.architecture);
          return qp(null !== (pU = (0, MU.pageOperatingSystem)()) && void 0 !== pU ? pU : "other", aU) || "vega_webgl2" === zp(UU)
        },
        storeWebGlDefaultFamilyVerdict: UU => {
          CU.g.setItem(TU.R, UU);
          const pU = ep((() => {
            const pU = (0, MU.pageOperatingSystem)();
            if ("chrome_os" !== pU && "windows" !== pU) return !1;
            const aU = CU.g.getItem(TU.N);
            if ("windows" === pU && !qU.c.has(aU)) return !1;
            const EU = (0, ZU.j)();
            return (0, qU.f)({
              gpuClass: (0, XU.j)(),
              webGpuSettingOn: !0 === CU.g.getItem(cU.Nc),
              classVerdict: aU,
              classVerdictOnWebGl: (0, lU.b)(aU),
              familyVerdictOnWebGl: UU,
              adapterFamily: null === EU ? null : (0, dU.j)(EU.vendor, EU.architecture)
            })
          }));
          (0, qU.i)(pU)
        },
        vegaWebGpuArm: zp,
        storeOldIntelSeen: IU.d,
        oldIntelDefault: IU.B,
        oldIntelDrawCheck: cp,
        drawsIndirect: (UU, pU) => !0 !== jp((() => pU ? aa(UU) : pa(UU, window.location.search))),
        oldIntelPassDirect: IU.k,
        drawCheckAsked: Ep,
        override: () => {
          var UU, pU;
          const aU = ip();
          return Gp ??= null !== (UU = null === aU || void 0 === aU ? void 0 : aU.from) && void 0 !== UU ? UU : null, null !== (pU = null === aU || void 0 === aU ? void 0 : aU.asked) && void 0 !== pU ? pU : null
        },
        claimed: () => {
          const UU = Qp((0, hU.m)());
          return "webgpu" === UU && (0, RU.h)() ? null : UU
        },
        webGpuSetting: () => {
          if ((0, RU.h)()) return null;
          if ("setting" === (0, AU.i)()) return !1;
          const UU = CU.g.getItem(cU.Nc);
          return "boolean" === typeof UU ? UU : null
        },
        heldBack: () => lU.e,
        storeHoldbackSpared: UU => {
          CU.g.setItem(TU.L, UU)
        },
        intelGen9OnWebGl: () => lU.h,
        EM: () => ep((() => (0, nU.i)(MU.featureFlags.settings.canUseShaderPacks))),
        windows: () => ep((() => "windows" === (0, MU.getOperatingSystem)())),
        defaultCompatibility: iU.c
      }
    }

    function Lp() {
      var UU, pU;
      return null !== (UU = null === (pU = ip(!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0])) || void 0 === pU ? void 0 : pU.asked) && void 0 !== UU ? UU : null
    }
    let Gp = null;

    function Sp() {
      return Gp
    }

    function ip() {
      let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if ((0, sU.m)("render") && "webgl1" === (0, sU.k)("renderer")) return {
        asked: "webgl1",
        from: "debug"
      };
      const pU = [
        ["url", () => new URLSearchParams(window.location.search).get(vU.e)],
        ["key", () => CU.g.getItem(vU.i)],
        ["legacy", () => {
          const pU = localStorage.getItem(dp);
          return null !== pU && UU && localStorage.removeItem(dp), "1" === pU ? "webgl2" : null
        }]
      ];
      for (const [aU, EU] of pU) {
        let UU = null;
        try {
          UU = Qp(EU())
        } catch {}
        if (null !== UU) return {
          asked: UU,
          from: aU
        }
      }
      return null
    }

    function jp(UU) {
      try {
        return UU()
      } catch {
        return null
      }
    }

    function ep(UU) {
      try {
        return UU()
      } catch {
        return !1
      }
    }

    function Qp(UU) {
      return "lite" === UU ? "webgpu" : "webgl2" === UU || "babylon" === UU ? "webgl" : null
    }

    function tp(UU) {
      return "none" === UU || "compatibility_mode" === UU
    }
    async function Jp() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Np();
      const pU = await yp(UU).finally(IU.C);
      if (tp(pU.reason)) return {
        backend: "webgpu",
        ...pU
      };
      const aU = "webgl1" === UU.override(),
        EU = "not_requested" === pU.reason && ("override" === pU.source || "claim" === pU.source),
        cU = !aU && !EU && UU.webgl1First();
      if (!aU && !cU && UU.webgl2()) return {
        backend: "webgl",
        ...pU
      };
      const XU = UU.webgl1();
      return 0 === XU.length ? {
        backend: "webgl1",
        ...pU
      } : cU && UU.webgl2() ? {
        backend: "webgl",
        ...pU
      } : {
        missing: XU
      }
    }
    async function yp(UU) {
      var pU, aU, EU, cU, XU, HU, sU, hU, DU, vU;
      const AU = mp(UU),
        {
          source: nU
        } = AU,
        MU = !AU.asked,
        KU = "gpu" in AU && AU.heldBack;
      let VU = {};
      const bU = function(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return KU && !tp(UU) ? {
          reason: "webgl_holdback",
          adapter: null,
          source: nU
        } : {
          reason: UU,
          adapter: pU,
          source: nU,
          ...VU
        }
      };
      if (!("gpu" in AU)) return bU(AU.refused);
      let CU;
      try {
        CU = await (0, uU.l)((0, xU.s)(AU.gpu, {
          compatibility: op(UU, AU)
        }), ua, `requestAdapter didn't settle in ${ua/1e3} s`)
      } catch {
        return bU("adapter_error")
      }
      if ("string" === typeof CU) return bU(CU);
      const {
        adapter: rU,
        compatibility: TU
      } = CU;
      TU && (VU = {
        featureLevel: "compatibility"
      });
      const fU = (0, xU.e)(rU);
      if ((0, xU.l)(rU)) return bU("software_adapter", fU);
      const WU = UU.windows() && Ip((0, dU.j)(fU.vendor, fU.architecture));
      if (UU.storeHoldbackSpared(WU), KU && !WU) return bU("webgl_holdback");
      const qU = UU.intelGen9(rU);
      UU.storeIntelGen9Verdict(qU);
      const lU = qU ? null : UU.gpuClassWebGlArm(rU, TU);
      UU.storeGpuClassVerdict(null !== lU && void 0 !== lU && lU);
      const RU = UU.webGlDefaultFamily(fU);
      UU.storeWebGlDefaultFamilyVerdict(RU);
      const FU = UU.oldIntelDriver(rU);
      null === (pU = UU.storeOldIntelSeen) || void 0 === pU || pU.call(UU, FU);
      const PU = MU && FU ? null !== (aU = null === (EU = UU.oldIntelDefault) || void 0 === EU ? void 0 : EU.call(UU)) && void 0 !== aU ? aU : "webgl2" : null,
        ZU = null === PU ? null : (0, IU.o)(PU);
      if (null !== ZU) return bU(ZU, fU);
      const zU = bU(null !== (cU = kp(nU, {
          intelGen9: qU,
          webGlArm: lU,
          webGlDefaultFamily: RU
        }, UU)) && void 0 !== cU ? cU : TU ? "compatibility_mode" : "none", fU),
        BU = tp(zU.reason),
        YU = BU && null !== (XU = null === (HU = UU.vegaWebGpuArm) || void 0 === HU ? void 0 : HU.call(UU, fU)) && void 0 !== XU ? XU : null,
        NU = null === YU || "vega_webgl2" === YU ? zU : {
          ...zU,
          vegaArm: YU
        },
        LU = {
          backend: "webgpu",
          ...NU
        },
        GU = !BU || "check" !== PU && "passed" !== PU ? null : null === (sU = null === (hU = UU.drawsIndirect) || void 0 === hU ? void 0 : hU.call(UU, LU, !0)) || void 0 === sU || sU,
        SU = "passed" === PU && !0 === GU && !0 === (null === (DU = UU.oldIntelPassDirect) || void 0 === DU ? void 0 : DU.call(UU)),
        iU = BU && ("check" === PU || SU);
      if (BU && (iU || !0 === (null === (vU = UU.drawCheckAsked) || void 0 === vU ? void 0 : vU.call(UU)))) {
        var jU, eU, QU, tU;
        const pU = null === (jU = iU ? GU : null === (eU = UU.drawsIndirect) || void 0 === eU ? void 0 : eU.call(UU, LU, !1)) || void 0 === jU || jU;
        if ("pass" !== (null !== (QU = await (null === (tU = UU.oldIntelDrawCheck) || void 0 === tU ? void 0 : tU.call(UU, iU, pU))) && void 0 !== QU ? QU : "error")) return bU("old_intel_selftest", fU)
      }
      return NU
    }

    function kp(UU, pU, aU) {
      let {
        intelGen9: EU,
        webGlArm: cU,
        webGlDefaultFamily: XU
      } = pU;
      return "default" !== UU ? null : EU && aU.intelGen9OnWebGl() ? "intel_gen9" : null !== cU && aU.gpuClassOnWebGl(cU) ? "gpu_class_webgl" : XU ? "gpu_wasm_arm" : null
    }

    function op(UU, pU) {
      let {
        source: aU
      } = pU;
      return "pack" === aU || "claim" === aU ? void 0 : (0, iU.k)(aU, UU.defaultCompatibility)
    }

    function gp(UU) {
      return "override" === UU || "setting" === UU
    }

    function mp(UU) {
      const pU = UU.override(),
        aU = UU.webGpuSetting(),
        EU = null === pU && !0 !== aU && UU.EM(),
        cU = null !== pU || null !== aU || EU ? null : UU.claimed(),
        XU = null !== pU ? "override" : !0 === aU ? "setting" : EU ? "pack" : !1 === aU ? "setting" : null !== cU ? "claim" : "default",
        dU = gp(XU);
      if ("webgl" === pU || "webgl1" === pU || "webgl" === cU || "setting" === XU && !1 === aU) return {
        source: XU,
        asked: dU,
        refused: "not_requested"
      };
      if (!UU.gpu) return {
        source: XU,
        asked: dU,
        refused: "no_webgpu_api"
      };
      const HU = "default" === XU && UU.heldBack();
      if (HU && !UU.windows()) return {
        source: XU,
        asked: dU,
        refused: "webgl_holdback"
      };
      const sU = dU ? null : wp(UU, XU);
      return null !== sU ? {
        source: XU,
        asked: dU,
        refused: HU ? "webgl_holdback" : sU
      } : {
        source: XU,
        asked: dU,
        heldBack: HU,
        gpu: UU.gpu
      }
    }

    function wp(UU, pU) {
      return UU.offAfterLoss("pack" === pU) ? "off_after_loss" : UU.fewWasmMemories() ? "few_wasm_memories" : UU.firefox148() ? "firefox_148" : "default" === pU && UU.winOldChromium() ? "win_old_chromium" : null
    }
    let Op = !1;
    async function Ua(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Np();
      if (null === UU) return null;
      const aU = await Jp(pU);
      Op = !("missing" in aU) && "webgpu" === aU.backend && "claim" === aU.source, (0, WU.e)(!("missing" in aU) && "webgpu" === aU.backend);
      const EU = (0, ZU.l)();
      return "missing" in aU || "webgpu" === aU.backend ? (0, fU.C)() : null !== EU && (0, fU.u)(EU.renderer), "missing" in aU ? aU : {
        ...aU,
        load: UU[aU.backend]
      }
    }

    function pa(UU, pU, aU) {
      var EU;
      return "webgpu" === UU.backend && (null !== (EU = ba(UU, pU, "indirectDraws", "off", "on")) && void 0 !== EU ? EU : aa(UU, aU))
    }

    function aa(UU, pU) {
      return "vega_webgpu_no_indirect" === UU.vegaArm || (!(null === UU.adapter || !(0, TU.D)(UU.adapter, pU) || "gen9_no_indirect" !== KU.b.intel_gen9_indirect_v1) || (!(null === UU.adapter || !(0, TU.A)(UU.adapter, pU)) || null))
    }
    async function Ea(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Np().gpu,
        EU = arguments.length > 3 ? arguments[3] : void 0;
      const cU = pa(UU, pU, EU);
      if (null !== cU) return cU;
      if (null === aU || !(0, TU.C)(EU)) return !1;
      try {
        var XU;
        const UU = await (0, uU.l)(aU.requestAdapter({
          powerPreference: "low-power"
        }).then((async UU => (null !== UU && await (0, xU.i)(UU), UU))), ua, `the low-power requestAdapter didn't settle in ${ua/1e3} s`);
        return (0, TU.A)(null !== (XU = null === UU || void 0 === UU ? void 0 : UU.info) && void 0 !== XU ? XU : {}, EU)
      } catch (dU) {
        return dU instanceof uU.f
      }
    }

    function ca(UU, pU, aU) {
      let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, MU.pageOperatingSystem)();
      if ("webgpu" !== UU.backend) return !1;
      const cU = ba(UU, pU, "terrainFetch", "texture", "storage");
      return null !== cU ? cU : null !== UU.adapter && ((0, TU.n)(UU.adapter, aU) || (0, TU.m)(UU.adapter, EU))
    }

    function Xa(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, MU.pageOperatingSystem)();
      if ("webgpu" !== UU.backend) return !1;
      const EU = ba(UU, pU, "terrainSlots", "offset", "instance");
      return null !== EU ? EU : null !== UU.adapter && null !== aU && (0, TU.k)(UU.adapter, aU)
    }

    function da(UU, pU) {
      if ("webgpu" !== UU.backend) return !1;
      const aU = ba(UU, pU, "skyOrder", "early", "last");
      return null !== aU ? aU : null !== UU.adapter && (0, dU.j)(UU.adapter.vendor, UU.adapter.architecture) === Kp
    }
    const Ha = new Set(["android", "chrome_os", "linux"]);

    function sa(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, MU.pageOperatingSystem)();
      if ("webgpu" !== UU.backend) return !1;
      const EU = ba(UU, pU, "uploadCopies", "off", "on");
      return null !== EU ? EU : !("compatibility_mode" !== UU.reason || null === aU || !Ha.has(aU)) || null !== UU.adapter && "powervr_rogue" === (0, dU.j)(UU.adapter.vendor, UU.adapter.architecture)
    }

    function ha(UU, pU, aU) {
      if ("webgpu" !== UU.backend) return !1;
      const EU = ba(UU, pU, "sceneDepth", "off", "on");
      return null !== EU ? EU : null !== UU.adapter && (0, TU.r)(UU.adapter, aU)
    }

    function Da(UU, pU) {
      return "webgl" === UU.backend || "webgl1" === UU.backend ? ba(UU, pU, "instancedTerrain", "1", "0") : null
    }

    function va(UU, pU, aU) {
      var EU;
      return "webgl" !== UU.backend ? null : null !== (EU = ba(UU, pU, "lifeformFold", "1", "0")) && void 0 !== EU ? EU : !aU && null
    }

    function Aa(UU, pU, aU) {
      if ("webgl" === UU.backend) {
        var EU;
        const aU = !0 === ba(UU, pU, "glFenceTrim", "on", "off"),
          cU = !0 === ba(UU, pU, "constantArrays", "on", "off"),
          XU = null !== (EU = ba(UU, pU, "particleRecords", "inst", "tex")) && void 0 !== EU ? EU : "inst" === KU.b.infernal_records_inst_v1;
        return (aU ? SU.d : 0) | (cU ? SU.c : 0) | (XU ? SU.i : 0)
      }
      if ("webgpu" === UU.backend) {
        return (!0 === ba(UU, pU, "gpuWorkDoneTrim", "on", "off") ? SU.h : 0) | (null !== UU.adapter && (0, TU.x)(UU.adapter, aU) ? SU.s : 0) | ("vega_webgpu_pacing" === UU.vegaArm ? SU.o : 0)
      }
      return 0
    }

    function na(UU, pU) {
      if ("webgl1" !== UU.backend) return 0;
      const aU = ba(UU, pU, "slowLinks", "on", "off");
      return null === aU ? 0 : aU ? SU.x : SU.t
    }

    function Ma(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, MU.pageOperatingSystem)();
      if ("webgl" !== UU.backend) return 0;
      const EU = ba(UU, pU, "vaoPool", "1", "0");
      if (!(null !== EU && void 0 !== EU ? EU : "ios" === aU)) return 0;
      const cU = !0 === ba(UU, pU, "vaoPoolSize", "256", "64");
      return SU.D | (cU ? SU.A : 0)
    }

    function Ka(UU, pU) {
      return "webgpu" !== UU.backend || pU && (null === UU.adapter || !(0, rU.L)(UU.adapter))
    }

    function Va(UU, pU, aU, EU) {
      const cU = new URLSearchParams(pU).get(aU),
        XU = null !== cU && void 0 !== cU ? cU : null === UU ? null : (0, hU.i)(aU);
      return null !== XU && EU(XU) ? (Op ||= null === cU && "webgpu" === (null === UU || void 0 === UU ? void 0 : UU.backend), XU) : null
    }

    function ba(UU, pU, aU, EU, cU) {
      const XU = Va(UU, pU, aU, (UU => UU === EU || UU === cU));
      return null === XU ? null : XU === EU
    }

    function Ca(UU) {
      return null !== UU && "missing" in UU
    }

    function ra(UU) {
      return 1 === UU.missing.length && UU.missing[0] === Hp
    }

    function Ta(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HU.e,
        aU = arguments.length > 2 ? arguments[2] : void 0;
      try {
        const EU = "start_failed" === UU || "pipeline_failed" === UU,
          cU = (0, Xp.f)(UU, aU),
          XU = pU.turnOffWebGpuAfterDeviceLoss(EU ? "visible" : (0, rU.k)((0, bU.i)()), EU, cU);
        return Op && (0, hU.x)("webgpuLoss"), pU.isWebGpuOffAfterLoss() && "webgpu" === Qp(CU.g.getItem(vU.i)) && CU.g.removeItem(vU.i), (0, sU.m)("webgpuloss") && (0, DU.d)((pU => {
          var aU;
          pU.noteWebGpuLoss(XU ? UU : `${UU}, which nothing kept`, null !== (aU = cU.message) && void 0 !== aU ? aU : null)
        })), XU
      } catch {
        return !1
      }
    }

    function fa(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !la(),
        aU = arguments.length > 2 ? arguments[2] : void 0;
      return pU ? Ta(UU, HU.e, aU) ? null : "neither storage nor the address keeps WebGPU off" : "the URL asks for WebGPU"
    }
    const Wa = "framePacing";

    function qa(UU, pU) {
      const aU = Va("webgpu" === (null === pU || void 0 === pU ? void 0 : pU.backend) ? pU : null, UU, Wa, (UU => /^\d{1,9}$/.test(UU)));
      return null !== aU ? Number(aU) : "webgpu" === (null === pU || void 0 === pU ? void 0 : pU.backend) && "vega_webgpu_pacing" === pU.vegaArm ? Rp : void 0
    }

    function la() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
      try {
        return "webgpu" === Qp(new URLSearchParams(UU).get(vU.e))
      } catch {
        return !1
      }
    }

    function Ra(UU) {
      return !!Pa(UU) || UU instanceof Error && !(UU instanceof WebAssembly.RuntimeError) && UU.message.startsWith(`${zU.M.RenderSurfaceUnusable}:`)
    }
    const Fa = /^GPU(?:CommandEncoder\.(?:beginRenderPass|beginComputePass|finish)|RenderBundleEncoder\.finish|Texture\.createView): Unable to /;

    function Pa(UU) {
      const pU = UU instanceof YU.c ? UU.trap : UU,
        {
          name: aU,
          message: EU
        } = null !== pU && void 0 !== pU ? pU : {};
      return "InvalidStateError" === aU && "string" === typeof EU && (EU.startsWith("GPUDevice.") || Fa.test(EU))
    }

    function Ia(UU, pU) {
      return UU === za ? Ra(pU) ? "start_failed" : null : Pa(pU) ? "frames_refused" : null
    }

    function Za(UU) {
      const pU = UU;
      return "function" === typeof pU.YG && "function" === typeof pU.mG ? pU : null
    }

    function xa(UU) {
      return "function" === typeof UU.iM ? UU : null
    }
    const za = "openRenderer";

    function Ba(UU, pU, aU, EU, cU, XU) {
      const dU = (0, YU.e)(UU, pU, (() => UU.iM(aU, EU, cU, XU.indirectHangs, XU.storagePullBreaks, XU.splitPassBreaks, XU.earlySky, XU.instancedTerrain, XU.cellLight, XU.framesAhead, XU.webGpuRestores, XU.bufferCopiesCrash, XU.khrWarmLinks, XU.heldFrames, XU.lifeformFold, XU.underwaterTwins, XU.iosWebKit15, XU.firstInstanceBreaks, XU.ios15SerialLinks))),
        {
          firstVertex: HU
        } = XU,
        sU = void 0 !== UU.TUU;
      return void 0 !== HU || sU ? dU.then((UU => (void 0 !== HU && (0, LU.c)(aU, HU), sU && (0, GU.b)(aU), UU))) : dU
    }
    const ua = 5e3,
      Ya = 15e3;
    async function Na(UU, pU, aU, EU, cU, XU) {
      const dU = () => (0, uU.l)(Ba(UU, pU, aU, EU, cU, XU), Ya, `${zU.M.RenderSurfaceUnusable}: the renderer didn't open in ${Ya/1e3} s`, Ga),
        HU = new NU.d(aU);
      try {
        return await dU()
      } catch (sU) {
        if (!(0, NU.f)(sU)) throw sU;
        const UU = await HU.waitForRestore();
        if ("restored" !== UU) throw sU.message += "not_restored" === UU ? `; not restored in ${NU.c/1e3} s` : "; no loss event", sU;
        return console.info("[bloxd-wasm-client] the WebGL context was handed over lost and the browser restored it: opening again"), await dU()
      } finally {
        HU.stop()
      }
    }
    async function La(UU, pU, aU, EU, cU, XU) {
      if ("function" !== typeof UU.L_) throw new Error("this core has no set_renderer");
      const dU = await Na(pU, za, aU, cU, EU, XU);
      try {
        UU.L_(dU)
      } catch (HU) {
        throw Ga(dU), HU
      }
    }

    function Ga(UU) {
      try {
        UU.free()
      } catch {}
    }
  },
  42927: (UU, pU, aU) => {
    aU.d(pU, {
      D: () => MU,
      d: () => EU,
      f: () => bU,
      j: () => KU,
      m: () => VU,
      q: () => AU,
      t: () => nU,
      x: () => DU,
      z: () => vU
    });
    class EU extends Error {
      constructor(UU) {
        super(`the join's code did not load: ${UU instanceof Error?UU.message:String(UU)}`, {
          cause: UU
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === UU || void 0 === UU ? void 0 : UU.request
      }
    }
    let cU = null,
      XU = null,
      dU = null;
    const HU = [];
    let sU = null;

    function hU(UU, pU) {
      try {
        UU(pU)
      } catch (aU) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", aU)
      }
    }

    function DU() {
      return sU
    }

    function vU(UU) {
      null === sU ? HU.push(UU) : hU(UU, sU)
    }

    function AU(UU) {
      return cU ??= Promise.all([aU.e(103), aU.e(102), aU.e(140), aU.e(230), aU.e(107), aU.e(268), aU.e(311), aU.e(166), aU.e(294), aU.e(137), aU.e(315), aU.e(293), aU.e(351), aU.e(352), aU.e(113), aU.e(114), aU.e(170), aU.e(272), aU.e(60), aU.e(128), aU.e(353), aU.e(339), aU.e(325), aU.e(310), aU.e(193), aU.e(82)]).then((() => aU(46344))).then((pU => {
        pU.loadAudio(UU), sU = pU;
        for (const UU of HU.splice(0)) hU(UU, pU);
        return pU
      })).catch((UU => {
        throw cU = null, UU
      })), cU
    }
    async function nU(UU, pU) {
      try {
        const aU = await AU(UU);
        await aU.loadClientGame(pU)
      } catch (aU) {
        throw new EU(aU)
      }
    }

    function MU(UU, pU) {
      XU = {
        running: UU,
        shell: pU
      }
    }

    function KU() {
      return dU
    }
    async function VU(UU) {
      const pU = XU;
      if ((null === pU || void 0 === pU ? void 0 : pU.running) !== UU) throw new Error("the core's session has ended");
      const aU = await AU(pU.shell.audio).catch((UU => {
        throw new EU(UU)
      }));
      if (null !== dU) return dU;
      if (XU !== pU || UU.isStopped) throw new Error("the core stopped while the game code loaded");
      if (dU = aU.startGameHost(UU, pU.shell), null === dU) throw new Error("the core's shared tables didn't read, so the game can't start");
      return dU
    }

    function bU() {
      null !== dU && (null !== sU ? sU.endGameHost(dU) : dU.closeGame()), dU = null, XU = null
    }
  },
  42725: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => EU
    });
    const EU = {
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
  42774: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => KU,
      e: () => bU,
      i: () => HU
    });
    var EU = aU(8427),
      cU = aU(6598),
      XU = aU(1135),
      dU = aU(6617);

    function HU() {
      return (0, cU.g)() || (0, dU.shaderPackPresetV2ArmLowAppliesOnGl)() || (0, XU.e)() ? "low" : "classic"
    }
    const sU = {
        classic: 0,
        low: 1
      },
      hU = 0,
      DU = 1,
      vU = 2,
      AU = 3,
      nU = {
        [DU]: "another build's",
        [vU]: "altered",
        [AU]: "not a look's file"
      },
      MU = {};

    function KU(UU) {
      const pU = MU[UU] ??= ("low" === UU ? aU.e(46).then((() => aU.t(46295, 17))) : aU.e(45).then((() => aU.t(46300, 17)))).then((UU => {
        let {
          default: pU
        } = UU;
        return pU
      }));
      return pU.catch((() => {
        MU[UU] === pU && delete MU[UU]
      })), pU
    }
    class VU {
      constructor(UU) {
        this.module = UU, this.loading = {}
      }
      oV() {
        return this.module.oV()
      }
      loaded(UU) {
        return this.module.CUU(sU[UU])
      }
      ensure(UU) {
        if (this.loaded(UU)) return Promise.resolve();
        const pU = this.loading[UU] ??= KU(UU).then((pU => {
          var aU;
          const cU = this.module.rUU(sU[UU], pU);
          if (cU !== hU) throw cU === vU && (0, EU.r)("bloxd_wasm_webgl", "optional"), new Error(`WebGL2's ${UU} look's file was refused (${null!==(aU=nU[cU])&&void 0!==aU?aU:cU})`)
        }));
        return pU.catch((() => {
          this.loading[UU] === pU && delete this.loading[UU]
        })), pU
      }
    }

    function bU(UU) {
      const pU = UU;
      return "function" !== typeof pU.rUU || "function" !== typeof pU.CUU ? null : new VU(pU)
    }
  },
  42778: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => sU,
      i: () => DU,
      m: () => hU
    });
    var EU = aU(1729),
      cU = aU(1041);
    const XU = "wasmNoContextWaited",
      dU = "wasmNoContextBlockedAt",
      HU = cU.b + 1e4;

    function sU(UU, pU) {
      return UU && (0, EU.e)(dU, pU, EU.c), (0, EU.e)(XU, pU, EU.c) ? "full" : UU && hU(pU) > 0 ? "blockLeft" : null
    }

    function hU(UU) {
      var pU;
      const aU = Number(null !== (pU = (0, EU.n)((0, EU.u)(), dU)) && void 0 !== pU ? pU : NaN) + HU - UU;
      return aU > 0 && aU <= HU ? aU : 0
    }

    function DU() {
      try {
        var UU;
        null === (UU = (0, EU.u)()) || void 0 === UU || UU.removeItem(dU)
      } catch {}
    }
  },
  42756: (UU, pU, aU) => {
    aU.d(pU, {
      A: () => AU,
      D: () => vU,
      F: () => WU,
      H: () => rU,
      c: () => DU,
      d: () => sU,
      h: () => hU,
      i: () => MU,
      m: () => bU,
      o: () => nU,
      s: () => CU,
      t: () => VU,
      x: () => KU
    });
    var EU = aU(6655),
      cU = aU(851),
      XU = aU(106);
    const dU = 1,
      HU = 3,
      sU = 4,
      hU = 8,
      DU = 16,
      vU = 32,
      AU = 64,
      nU = 128,
      MU = 512,
      KU = 256,
      VU = 1024,
      bU = 2048,
      CU = 16384;

    function rU(UU, pU) {
      return 0 === pU ? UU : (null !== UU && void 0 !== UU ? UU : 0) | pU
    }

    function TU(UU, pU, aU, EU) {
      return (aU ? EU : "android" === pU) && "webgl" === UU ? dU : void 0
    }

    function fU(UU, pU, aU) {
      return "windows" !== pU || "webgl" !== UU && "webgpu" !== UU || "capped" !== aU ? void 0 : HU
    }

    function WU(UU) {
      var pU;
      const aU = (0, XU.pageOperatingSystem)();
      return null !== (pU = TU(UU, aU, (0, XU.isMobileApp)(), (0, EU.h)())) && void 0 !== pU ? pU : fU(UU, aU, cU.b.cpu_warm_links_v1)
    }
  },
  42715: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => Cp,
      i: () => vp,
      l: () => lp,
      n: () => sp,
      o: () => Fp,
      r: () => Wp,
      v: () => Hp,
      z: () => Dp,
      B: () => Xp,
      F: () => Mp,
      H: () => Vp,
      I: () => Lp,
      J: () => Gp,
      L: () => Np,
      O: () => fp,
      P: () => Ap,
      Q: () => rp,
      U: () => ip,
      X: () => Sp,
      $: () => Tp,
      cb: () => Pp,
      eb: () => qp,
      fb: () => bp,
      ib: () => jp
    });
    var EU = aU(139),
      cU = aU(28),
      XU = aU(7357),
      dU = aU(106),
      HU = aU(840),
      sU = aU(6686),
      hU = aU(2605),
      DU = aU(7661),
      vU = aU(1045),
      AU = aU(1041),
      nU = aU(43),
      MU = aU(2603),
      KU = aU(1030),
      VU = aU(42720),
      bU = aU(42774),
      CU = aU(42778),
      rU = aU(42747),
      TU = aU(42784),
      fU = aU(42756),
      WU = aU(851),
      qU = aU(42813);
    const lU = 1,
      RU = new Set(["intel_gen7_8", "intel_gen9"]),
      FU = new Set(["intel_gen11", "intel_xe_lp", "other_intel"]),
      PU = RU;

    function IU(UU, pU, aU) {
      return "webgl" === UU && "windows" === pU ? aU() : null
    }

    function ZU(UU, pU, aU, EU) {
      const cU = IU(UU, pU, EU);
      if (null !== cU) return RU.has(cU) || FU.has(cU) && "capped" === aU ? lU : void 0
    }

    function xU(UU) {
      return ZU(UU.backend, (0, dU.pageOperatingSystem)(), WU.b.khr_warm_links_v1, (() => (0, qU.c)(UU)))
    }

    function zU(UU, pU, aU) {
      const EU = IU(UU, pU, aU);
      return null !== EU && FU.has(EU)
    }

    function BU(UU) {
      const {
        khr_warm_links_v1: pU,
        khr_later_links_v1: aU
      } = WU.b;
      return EU = UU.backend, cU = (0, dU.pageOperatingSystem)(), XU = aU, HU = () => (0, qU.c)(UU), "capped" === pU && "side_by_side" === XU && zU(EU, cU, HU) ? fU.m : 0;
      var EU, cU, XU, HU
    }

    function uU(UU) {
      return zU(UU.backend, (0, dU.pageOperatingSystem)(), (() => (0, qU.c)(UU)))
    }

    function YU(UU, pU, aU) {
      if ("android" === pU) return !1;
      const EU = IU(UU, pU, aU);
      return (null === EU || !PU.has(EU)) && void 0
    }

    function NU(UU) {
      return YU(UU.backend, (0, dU.pageOperatingSystem)(), (() => (0, qU.c)(UU)))
    }
    var LU = aU(42817),
      GU = (aU(42877), aU(43036)),
      SU = aU(993),
      iU = aU(996),
      jU = aU(871),
      eU = aU(924);
    const QU = new Set(["windows", "macos", "chrome_os"]);

    function tU() {
      const UU = (0, dU.getOperatingSystem)();
      if ((0, dU.isWebKit)()) return {
        vendor: "apple",
        family: "apple",
        gpuClass: "ios" === UU ? "ios" : "other",
        os: UU
      };
      if (!(0, dU.isBlink)() || !QU.has(UU)) return null;
      const pU = (0, HU.t)();
      if (!pU || "none" !== (0, eU.b)(pU)) return null;
      const aU = (0, iU.k)(pU.vendor, pU.renderer),
        EU = (0, SU.t)("");
      return "unknown" === aU || "other" === aU || null === EU ? null : {
        vendor: (0, dU.normaliseGpuVendor)(pU.vendor),
        family: aU,
        gpuClass: EU,
        os: UU
      }
    }

    function JU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          ...(0, VU.l)(),
          override: () => (0, VU.T)(!1)
        },
        pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tU;
      try {
        const aU = pU();
        if (null === aU) return !1;
        const EU = (0, VU.Lb)(UU);
        if (!("gpu" in EU) || EU.heldBack && (!UU.windows() || !(0, VU.s)(aU.family))) return !1;
        if ("windows" === aU.os && "qualcomm" === aU.vendor && void 0 === (0, VU.o)(UU, EU)) return !1;
        const cU = "windows" === aU.os && "intel_gen9" === aU.family,
          XU = {
            intelGen9: cU,
            webGlArm: cU ? null : (0, VU.r)(aU.gpuClass, aU.family, jU.siteUsed),
            webGlDefaultFamily: (0, VU.Fb)(aU.os, aU.family)
          };
        return null === (0, VU.p)(EU.source, XU, UU)
      } catch (aU) {
        return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", aU), !1
      }
    }

    function yU() {
      try {
        return (0, VU.Hb)((0, dU.getOperatingSystem)(), HU.l)
      } catch (UU) {
        return console.warn("[bloxd-wasm-client] the WebGL1 guess failed: guessing WebGL2", UU), !1
      }
    }
    var kU = aU(42841),
      oU = aU(2349),
      gU = aU(1082);

    function mU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      switch (UU) {
        case "override":
          return `override:${null!==pU&&void 0!==pU?pU:"unknown"}`;
        case "setting":
          return `setting:${(0,gU.t)(!1,aU)}`;
        case "claim":
          return "claim:diag";
        case "pack":
        case "default":
          return UU;
        default:
          return UU
      }
    }

    function wU(UU) {
      if (null !== UU && !("missing" in UU) && "not_requested" === UU.reason) try {
        (0, oU.d)({
          id: "device.webgpu_not_requested",
          value: mU(UU.source, (0, VU.R)())
        })
      } catch (pU) {
        console.error("Failed to report device.webgpu_not_requested", pU)
      }
    }

    function OU(UU) {
      if (null !== UU && !("missing" in UU) && "setting" === UU.source) try {
        const UU = (0, gU.l)();
        null !== UU && (0, oU.d)({
          id: "device.webgpu_off_reset",
          value: UU
        })
      } catch (pU) {
        console.error("Failed to report the WebGPU setting given back", pU)
      }
    }
    var Up = aU(42762);
    const pp = "wasmJoinBuild";
    let ap = null,
      Ep = null,
      cp = null;

    function Xp(UU) {
      cp = UU
    }
    let dp = !1;

    function Hp() {
      dp = !0
    }

    function sp() {
      return dp
    }
    let hp = !1;

    function Dp() {
      hp = !0
    }

    function vp() {
      return hp
    }

    function Ap() {
      return cp
    }
    let np = null;

    function Mp(UU) {
      np = UU, (0, vU.d)(UU), MU.c.noteOpened()
    }
    const Kp = "wasmClientRenderLost";

    function Vp() {
      nU.j.setItem(Kp, !0)
    }

    function bp() {
      return !0 === nU.j.getItem(Kp)
    }

    function Cp() {
      np = null
    }

    function rp() {
      return np
    }

    function Tp() {
      if (null === ap) {
        nU.g.removeItem("wasmLastPick"), nU.g.removeItem("wasmGuessVerdict");
        try {
          localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
        } catch {}(0, vU.m)(), ap = (0, KU.k)().then((() => (0, VU.M)(LU.e))).then((UU => (MU.c.notePick(UU, (0, dU.pageOperatingSystem)()), wU(UU), OU(UU), aU.e(360).then((() => aU(46290))).then((UU => {
          let {
            scheduleWebGpuOffReset: pU
          } = UU;
          pU()
        }), (UU => {
          console.warn("The WebGPU setting's off reset didn't load", UU)
        })), null === UU || (0, VU.z)(UU) && (0, VU.A)(UU) || (0, CU.i)(), null === UU || (0, VU.z)(UU) || (Ep = GU.d[UU.backend], (0, DU.p)(UU), cU.e.followGameGpu("webgpu" === UU.backend ? UU.adapter : null), "webgpu" === UU.backend && (0, kU.h)()), UU)))
      }
      return ap
    }

    function fp() {
      return Ep
    }

    function Wp(UU) {
      return UU ? UU.load() : Promise.resolve().then((function() {
        var UU = new Error("Cannot find module '@bloxd/wasm/client'");
        throw UU.code = "MODULE_NOT_FOUND", UU
      })).then((UU => UU.bloxdWasmClient))
    }

    function qp(UU) {
      nU.g.setItem(pp, UU)
    }

    function lp() {
      return null !== nU.g.getItem(pp)
    }

    function Rp(UU, pU) {
      const aU = nU.g.getItem(pp);
      return null === aU ? Ip(UU) : "none" === aU ? null : "string" === typeof aU && void 0 !== (0, EU.c)(UU, aU) ? aU : (pU && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(aU)}, is none of this client's: guessing WebGL2's`), "webgl")
    }
    async function Fp() {
      if (null === LU.e) return Wp(null);
      const UU = Rp(LU.e, !0);
      return "webgl" === UU && (0, bU.b)((0, bU.i)()).catch((() => {})), null === UU ? null : LU.e[UU]()
    }

    function Pp() {
      if (null !== ap || null === LU.e) return;
      const UU = Rp(LU.e, !1);
      ("webgl" === UU || "webgpu" === UU && (0, HU.n)()) && (0, Up.d)()
    }

    function Ip(UU) {
      return !1 === (0, HU.q)() ? "webgl1" : void 0 !== (0, EU.c)(UU, "webgpu") && JU() ? "webgpu" : yU() ? "webgl1" : "webgl"
    }
    let Zp = null,
      xp = null,
      zp = !1,
      Bp = null,
      Yp = null;

    function Np() {
      return Zp ??= Tp().then((async UU => {
        const pU = null !== UU && !(0, VU.z)(UU),
          aU = pU ? xU(UU) : void 0,
          EU = pU && (0, hU.e)(),
          cU = {
            indirectHangs: pU && await (0, VU._)(UU, window.location.search),
            storagePullBreaks: pU && (0, VU.rb)(UU, window.location.search),
            firstInstanceBreaks: pU && (0, VU.Y)(UU, window.location.search),
            splitPassBreaks: pU && (0, VU.ob)(UU, window.location.search),
            earlySky: pU && (0, VU.X)(UU, window.location.search),
            instancedTerrain: pU ? (0, VU.cb)(UU, window.location.search) : null,
            cellLight: pU && await (0, XU.j)("cellLight"),
            framesAhead: (0, VU.q)(window.location.search, pU ? UU : null),
            webGpuRestores: !pU || (0, VU.zb)(UU, (0, TU.e)()),
            bufferCopiesCrash: pU && (0, VU.V)(UU, window.location.search),
            firstVertex: pU ? (0, rU.f)(UU.backend, window.location.search) : void 0,
            khrWarmLinks: aU,
            underwaterTwins: pU ? NU(UU) : void 0,
            heldFrames: pU ? (0, fU.H)((0, fU.F)(UU.backend), (0, VU.jb)(UU, window.location.search) | (0, VU.vb)(UU, window.location.search) | (0, VU.lb)(UU, window.location.search) | BU(UU)) : void 0,
            lifeformFold: pU ? (0, VU.gb)(UU, window.location.search, EU) : null,
            iosWebKit15: pU ? EU : void 0,
            ios15SerialLinks: EU ? (0, sU.f)() : void 0
          };
        return xp = cU.indirectHangs, zp = pU && uU(UU), Bp = !cU.webGpuRestores, Yp = pU && "webgpu" === UU.backend && null !== UU.adapter && (0, AU.L)(UU.adapter), cU
      })), Zp
    }

    function Lp() {
      return xp
    }

    function Gp() {
      return zp
    }

    function Sp() {
      return Bp
    }

    function ip() {
      return Yp
    }
    async function jp() {
      const UU = null === ap ? null : await ap;
      return null !== UU && (0, VU.z)(UU) && (ap = null, Zp = null, xp = null, Bp = null), Tp()
    }
  },
  42747: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => sU,
      f: () => XU
    });
    var EU = aU(996);
    const cU = "provokingVertex";

    function XU(UU, pU) {
      if ("webgl" !== UU) return;
      const aU = new URLSearchParams(pU).get(cU);
      return "first" === aU || "last" !== aU && null
    }

    function dU(UU, pU, aU) {
      return aU.includes("Windows") && "adreno_6" === (0, EU.k)(UU, pU)
    }
    const HU = new WeakSet;

    function sU(UU, pU) {
      var aU, EU;
      let cU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (aU = null === (EU = globalThis.navigator) || void 0 === EU ? void 0 : EU.userAgent) && void 0 !== aU ? aU : "";
      try {
        !1 === pU || HU.has(UU) || (HU.add(UU), UU.addEventListener("webglcontextrestored", (() => {
          sU(UU, pU, cU)
        })));
        const aU = UU.getContext("webgl2");
        if (null === aU || aU.isContextLost()) return !1;
        if (!(null !== pU && void 0 !== pU ? pU : hU(aU, cU))) return !1;
        const EU = aU.getExtension("WEBGL_provoking_vertex");
        return null !== EU && (EU.provokingVertexWEBGL(EU.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
      } catch (XU) {
        return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", XU), !1
      }
    }

    function hU(UU, pU) {
      var aU, EU;
      const cU = UU.getExtension("WEBGL_debug_renderer_info");
      return null !== cU && dU(String(null !== (aU = UU.getParameter(cU.UNMASKED_VENDOR_WEBGL)) && void 0 !== aU ? aU : ""), String(null !== (EU = UU.getParameter(cU.UNMASKED_RENDERER_WEBGL)) && void 0 !== EU ? EU : ""), pU)
    }
  },
  42771: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => hU,
      d: () => HU,
      f: () => DU,
      g: () => dU
    });
    var EU = aU(1064),
      cU = aU(1072);
    let XU;

    function dU(UU) {
      var pU;
      const aU = XU;
      return XU = void 0, null !== (pU = sU(UU)) && void 0 !== pU ? pU : aU
    }

    function HU(UU) {
      let pU;
      try {
        pU = sU(UU), void 0 !== pU && (XU = pU, (0, cU.f)((0, EU.q)(pU.reason, pU.message)))
      } catch (aU) {
        console.warn("Couldn't keep the WebGPU loss's cause", aU)
      }
      return pU
    }

    function sU(UU) {
      var pU;
      const aU = null === UU || void 0 === UU || null === (pU = UU.AJ) || void 0 === pU ? void 0 : pU.call(UU),
        EU = null === UU || void 0 === UU ? void 0 : UU.HJ();
      if (void 0 === EU) return;
      const cU = new Error(EU);
      return void 0 !== aU && (cU.reason = aU), cU
    }

    function hU(UU) {
      return UU instanceof Error ? UU : void 0
    }

    function DU(UU, pU) {
      return "lost" !== UU && "frames_refused" !== UU ? {} : (0, EU.q)("frames_refused" === UU ? UU : null === pU || void 0 === pU ? void 0 : pU.reason, null === pU || void 0 === pU ? void 0 : pU.message)
    }
  },
  42817: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => VU,
      e: () => KU
    });
    var EU = aU(42826);
    const cU = new WeakSet;

    function XU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
      if (void 0 === UU || cU.has(UU.prototype)) return;
      cU.add(UU.prototype);
      const pU = UU.prototype.requestDevice;
      UU.prototype.requestDevice = function(UU) {
        var aU;
        const cU = null !== (aU = null === UU || void 0 === UU ? void 0 : UU.requiredLimits) && void 0 !== aU ? aU : {},
          XU = Object.keys(cU).filter((UU => !(UU in this.limits)));
        if (0 === XU.length) return pU.call(this, UU);
        const dU = Object.fromEntries(Object.entries(cU).filter((UU => {
          let [pU] = UU;
          return pU in this.limits
        })));
        return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${XU.join(", ")}`), (0, EU.reportDroppedRequiredLimits)(XU), pU.call(this, {
          ...UU,
          requiredLimits: dU
        })
      }
    }
    const dU = "bloxd",
      HU = ["scene", "scene-batches", "scene-depth", "scene-depth-copy", "scene-texture", "terrain", "terrain-frame", "terrain-material", "terrain-chunk-slots", "terrain-chunk-table", "terrain-page-grow", "mesh-frame", "mesh-instances", "sun-shadow-volume", "sun-shadow-volume-work", "sun-shadow-mask", "sun-shadow-sweep", "entity-sweep", "camera-tint", "particles", "particles-frame", "particles-ring", "earth-sky", "mip-blit", "uploads", "uploads-grow"],
      sU = new WeakSet;
    let hU = !1;

    function DU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
      if (void 0 === UU || sU.has(UU.prototype)) return;
      sU.add(UU.prototype);
      const pU = UU.prototype.requestDevice;
      UU.prototype.requestDevice = function(UU) {
        const aU = pU.call(this, UU);
        return (null === UU || void 0 === UU ? void 0 : UU.label) === dU && aU.then(vU).catch((() => {})), aU
      }
    }

    function vU(UU) {
      var pU;
      const aU = UU;
      aU.addEventListener("uncapturederror", AU, {
        once: !0
      }), null === (pU = aU.lost) || void 0 === pU || pU.then((() => {
        aU.removeEventListener("uncapturederror", AU)
      })).catch((() => {}))
    }

    function AU(UU) {
      if (!hU) {
        hU = !0;
        try {
          const {
            error: pU
          } = UU;
          (0, EU.reportGpuRefused)(nU(pU), MU(null === pU || void 0 === pU ? void 0 : pU.message))
        } catch {}
      }
    }

    function nU(UU) {
      const pU = globalThis,
        aU = aU => {
          const EU = pU[aU];
          return "function" === typeof EU && UU instanceof EU
        };
      return aU("GPUValidationError") ? "validation" : aU("GPUOutOfMemoryError") ? "memory" : aU("GPUInternalError") ? "internal" : "other"
    }

    function MU(UU) {
      if ("string" !== typeof UU) return "unknown";
      for (const [, pU] of UU.matchAll(/"([a-z0-9]+(?:-[a-z0-9]+)*)"/g))
        if (pU !== dU) return HU.includes(pU) ? pU : "unlisted";
      return "unknown"
    }
    const KU = {
        webgpu: async () => (XU(), DU(), (await aU.e(7).then((() => aU(46305)))).bloxdWasmWebgpu),
        webgl: async () => (await aU.e(5).then((() => aU(46318)))).bloxdWasmWebgl,
        webgl1: async () => (await aU.e(6).then((() => aU(46322)))).bloxdWasmWebgl1
      },
      VU = async () => (await aU.e(4).then((() => aU(46329)))).compileAnimationPackInWasm
  },
  42813: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => vU
    });
    var EU = aU(996),
      cU = aU(106),
      XU = aU(840);
    const dU = new Set(["android", "ios"]);

    function HU(UU, pU, aU) {
      const cU = "software_adapter" === UU.reason ? null : UU.adapter,
        XU = null === cU || "" === cU.vendor ? null : (0, EU.j)(cU.vendor, cU.architecture);
      return null !== XU && "other_intel" !== XU ? XU : dU.has(pU) ? null : aU()
    }
    let sU = null;

    function hU() {
      return sU ??= DU(), sU
    }

    function DU() {
      let UU = null;
      try {
        var pU, aU, cU;
        const dU = document.createElement("canvas"),
          HU = {
            powerPreference: XU.c
          };
        if (UU = null !== (pU = dU.getContext("webgl2", HU)) && void 0 !== pU ? pU : dU.getContext("webgl", HU), !UU) return null;
        const sU = UU.getExtension("WEBGL_debug_renderer_info");
        if (!sU) return "unknown";
        const hU = String(null !== (aU = UU.getParameter(sU.UNMASKED_RENDERER_WEBGL)) && void 0 !== aU ? aU : "");
        return "" === hU ? "unknown" : (0, EU.k)(String(null !== (cU = UU.getParameter(sU.UNMASKED_VENDOR_WEBGL)) && void 0 !== cU ? cU : ""), hU)
      } catch {
        return null
      } finally {
        try {
          var dU, HU;
          null === (dU = UU) || void 0 === dU || null === (HU = dU.getExtension("WEBGL_lose_context")) || void 0 === HU || HU.loseContext()
        } catch {}
      }
    }

    function vU(UU) {
      const pU = (0, cU.pageOperatingSystem)();
      return null === pU ? null : HU(UU, pU, hU)
    }
  },
  42762: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => HU,
      g: () => sU
    });
    var EU = aU(840);
    let cU = !1;

    function XU() {
      let UU = null;
      try {
        return UU = document.createElement("canvas").getContext("webgl2"), null !== UU
      } catch {
        return !1
      } finally {
        try {
          var pU, aU;
          null === (pU = UU) || void 0 === pU || null === (aU = pU.getExtension("WEBGL_lose_context")) || void 0 === aU || aU.loseContext()
        } catch {}
      }
    }

    function dU() {
      "hidden" === document.visibilityState && (cU = !1, document.removeEventListener("visibilitychange", dU))
    }

    function HU() {
      cU || "visible" !== document.visibilityState || !(0, EU.n)() && !XU() || (cU = !0, document.addEventListener("visibilitychange", dU))
    }

    function sU() {
      return cU || XU()
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);