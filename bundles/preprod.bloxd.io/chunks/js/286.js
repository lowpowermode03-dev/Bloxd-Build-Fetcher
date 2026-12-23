export const id = 286;
export const ids = [286];
export const modules = {
  41656: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => kV,
      i: () => iV
    });
    const kV = "renderer",
      iV = "bloxdRenderer"
  },
  41648: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => jF,
      d: () => eG,
      e: () => KG,
      f: () => YF,
      h: () => AG,
      k: () => EG,
      n: () => JG,
      p: () => yF,
      q: () => OG,
      t: () => oG,
      x: () => MF,
      A: () => iF,
      D: () => lF,
      E: () => XF,
      I: () => dF,
      K: () => gF,
      L: () => ZG,
      N: () => CG,
      O: () => pG,
      P: () => TG,
      T: () => sG,
      X: () => nG,
      Y: () => HG,
      $: () => SG,
      cb: () => zG,
      db: () => bG,
      hb: () => LF,
      jb: () => hG,
      lb: () => QG,
      mb: () => NG,
      pb: () => PG,
      sb: () => VF,
      ub: () => GF,
      vb: () => iG,
      zb: () => fF,
      Db: () => RG,
      Eb: () => wG,
      Fb: () => IF,
      Jb: () => uG,
      Qb: () => fG,
      Mb: () => lG
    });
    var kV = FV(846),
      iV = FV(481),
      lV = FV(983),
      fV = FV(989),
      KV = FV(21),
      yV = FV(1754),
      IV = FV(1708),
      dV = FV(6986),
      XV = FV(41656),
      MV = FV(5834),
      LV = FV(116),
      jV = FV(838),
      RV = FV(862),
      eV = FV(1042),
      gV = FV(36),
      YV = FV(1035),
      wV = FV(817),
      oV = FV(5825),
      OV = FV(1072),
      tV = FV(1093),
      qV = FV(1010),
      AV = FV(1021),
      TV = FV(831),
      cV = FV(829),
      pV = FV(825),
      aV = FV(7867),
      BV = FV(41662),
      mV = FV(1173),
      DV = FV(41665),
      CV = FV(41669),
      UV = FV(41677),
      JV = FV(41679),
      EV = FV(39189),
      uV = FV(41688);
    const rV = 64,
      ZV = 5e3,
      WV = 8,
      vV = 4,
      SV = rV * vV,
      PV = [0, 0, 0, 255],
      HV = [{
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
      nV = 4,
      xV = [{
        x: 16,
        y: 16,
        color: HV[0].color
      }, {
        x: 48,
        y: 16,
        color: HV[1].color
      }, {
        x: 16,
        y: 48,
        color: HV[2].color
      }, {
        x: 48,
        y: 48,
        color: HV[3].color
      }, {
        x: 28,
        y: 28,
        color: HV[4].color
      }, {
        x: 35,
        y: 35,
        color: HV[4].color
      }, {
        x: 0,
        y: 0,
        color: PV
      }, {
        x: 63,
        y: 63,
        color: PV
      }, {
        x: 1,
        y: 32,
        color: PV
      }, {
        x: 32,
        y: 1,
        color: PV
      }, {
        x: 32,
        y: 62,
        color: PV
      }, {
        x: 62,
        y: 32,
        color: PV
      }],
      sV = "\n@group(0) @binding(0) var<storage, read> rects: array<vec4f>;\n\nstruct Out {\n\t@builtin(position) position: vec4f,\n\t@location(0) color: vec4f,\n}\n\n@vertex\nfn vs(@location(0) corner: vec2f, @location(1) color: vec4f, @builtin(instance_index) instance: u32) -> Out {\n\tlet rect = rects[instance];\n\tvar out: Out;\n\tout.position = vec4f(rect.xy + corner * rect.zw, 0.0, 1.0);\n\tout.color = color;\n\treturn out;\n}\n\n@fragment\nfn fs(@location(0) color: vec4f) -> @location(0) vec4f {\n\treturn color;\n}\n";
    async function NV(VV, GV) {
      const FV = "rgba8unorm";
      VV.pushErrorScope("validation");
      const kV = VV.createShaderModule({
          code: sV
        }),
        iV = VV.createRenderPipeline({
          layout: "auto",
          vertex: {
            module: kV,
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
            module: kV,
            entryPoint: "fs",
            targets: [{
              format: FV
            }]
          },
          primitive: {
            topology: "triangle-list"
          },
          multisample: {
            count: 4
          }
        }),
        lV = (GV, FV) => {
          const kV = VV.createBuffer({
            size: FV.byteLength,
            usage: GV | GPUBufferUsage.COPY_DST
          });
          return VV.queue.writeBuffer(kV, 0, FV), kV
        },
        fV = lV(GPUBufferUsage.VERTEX, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1])),
        KV = lV(GPUBufferUsage.INDEX, new Uint16Array([0, 1, 2, 2, 1, 3])),
        yV = lV(GPUBufferUsage.VERTEX, new Uint8Array(HV.flatMap((VV => {
          let {
            color: GV
          } = VV;
          return [...GV]
        })))),
        IV = lV(GPUBufferUsage.STORAGE, new Float32Array(HV.flatMap((VV => {
          let {
            rect: GV
          } = VV;
          return [...GV]
        })))),
        dV = VV.createBindGroup({
          layout: iV.getBindGroupLayout(0),
          entries: [{
            binding: 0,
            resource: {
              buffer: IV
            }
          }]
        }),
        XV = VV => {
          VV.setPipeline(iV), VV.setBindGroup(0, dV), VV.setVertexBuffer(0, fV), VV.setVertexBuffer(1, yV), VV.setIndexBuffer(KV, "uint16")
        };
      let MV = null;
      if (GV) {
        const GV = VV.createRenderBundleEncoder({
          colorFormats: [FV],
          sampleCount: 4
        });
        XV(GV), GV.drawIndexedIndirect(lV(GPUBufferUsage.INDIRECT, new Uint32Array([6, nV, 0, 0, 0])), 0), MV = GV.finish()
      }
      const LV = [rV, rV],
        jV = VV.createTexture({
          size: LV,
          format: FV,
          sampleCount: 4,
          usage: GPUTextureUsage.RENDER_ATTACHMENT
        }),
        RV = VV.createTexture({
          size: LV,
          format: FV,
          usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.COPY_SRC
        }),
        eV = VV.createBuffer({
          size: SV * rV,
          usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
        }),
        gV = VV.createCommandEncoder(),
        YV = gV.beginRenderPass({
          colorAttachments: [{
            view: jV.createView(),
            resolveTarget: RV.createView(),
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
      return XV(YV), null === MV ? YV.drawIndexed(6, nV) : (YV.executeBundles([MV]), XV(YV)), YV.drawIndexed(6, 1, 0, 0, nV), YV.end(), gV.copyTextureToBuffer({
        texture: RV
      }, {
        buffer: eV,
        bytesPerRow: SV
      }, LV), VV.queue.submit([gV.finish()]), null !== await VV.popErrorScope() ? "error" : (await eV.mapAsync(GPUMapMode.READ), new Uint8Array(eV.getMappedRange().slice(0)))
    }
    async function zV(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ZV,
        kV = null,
        iV = !1;
      const lV = async () => {
        const FV = await VV.requestAdapter({
          powerPreference: cV.d
        });
        if (null === FV) return "error";
        const lV = await FV.requestDevice();
        if (iV) return lV.destroy(), "timeout";
        kV = lV;
        const fV = kV.lost.then((() => "error")),
          KV = await Promise.race([NV(kV, GV), fV]);
        return "error" === KV ? "error" : function(VV) {
          return !(VV.length < SV * rV) && xV.every((GV => {
            let {
              x: FV,
              y: kV,
              color: iV
            } = GV;
            const lV = kV * SV + FV * vV;
            return iV.every(((GV, FV) => Math.abs(VV[lV + FV] - GV) <= WV))
          }))
        }(KV) ? "pass" : "misdraw"
      };
      try {
        return await (0, mV.l)(lV(), FV, `the old Intel draw check didn't settle in ${FV/1e3} s`)
      } catch (KV) {
        return KV instanceof mV.f ? (iV = !0, "timeout") : (console.warn("The old Intel draw check failed.", KV), "error")
      } finally {
        var fV;
        null === (fV = kV) || void 0 === fV || fV.destroy()
      }
    }
    const bV = "oldIntelDrawCheck";

    function hV() {
      try {
        return new URLSearchParams(window.location.search).has(bV)
      } catch {
        return !1
      }
    }
    async function QV(VV, GV) {
      const FV = navigator.gpu,
        kV = void 0 === FV ? "error" : await zV(FV, GV);
      return VV && (0, TV.D)(kV, GV), (0, TV.i)(kV), console.info(`Old Intel draw check: ${kV}.`), kV
    }
    var VG = FV(41694);
    const GG = "bloxd-webgpuOffAfterLoss",
      FG = "context:webgl",
      kG = "probe:threw";

    function iG(VV) {
      return VV.includes("Web page caused context loss and was blocked")
    }

    function lG() {
      const VV = document.createElement("canvas");
      let GV = "";
      VV.addEventListener("webglcontextcreationerror", (VV => {
        GV = VV.statusMessage
      }));
      try {
        var FV, kV;
        null === (FV = VV.getContext("webgl")) || void 0 === FV || null === (kV = FV.getExtension("WEBGL_lose_context")) || void 0 === kV || kV.loseContext()
      } catch (iV) {
        return String(iV)
      }
      return GV
    }

    function fG(VV) {
      let GV;
      try {
        GV = VV.getContext("webgl", {
          powerPreference: cV.d
        })
      } catch {
        GV = null
      }
      if (null === GV) return null;
      let FV = null;
      try {
        const VV = GV.getParameter(GV.MAX_TEXTURE_SIZE);
        FV = "number" === typeof VV && VV > 0 ? VV : null
      } catch {
        FV = null
      }
      try {
        var kV;
        null === (kV = GV.getExtension("WEBGL_lose_context")) || void 0 === kV || kV.loseContext()
      } catch {}
      return FV
    }
    const KG = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]),
      yG = "mali_valhall",
      IG = "mali_bifrost",
      dG = "adreno_6",
      XG = new Map([
        ["intel_gen11", "gen11_low_webgl2"],
        ["intel_xe_lp", "n100_webgl2"]
      ]);
    const MG = new Set(["nvidia_pre_turing"]),
      LG = new Set(["intel_gen7_8"]),
      jG = new Set(["intel_gen11"]);

    function RG(VV, GV) {
      return LG.has(GV) || "chrome_os" === VV && jG.has(GV)
    }
    const eG = new Map([
      ["1636", ["gcn-5"]],
      ["1638", ["gcn-5"]],
      ["164c", ["rdna-2", "gcn-5"]],
      ["15e7", ["rdna-2", "gcn-5"]]
    ]);
    const gG = 2,
      YG = new Set(["powervr_rogue"]);

    function wG(VV, GV) {
      if ("chrome_os" !== VV) return !1;
      const FV = GV();
      return null !== FV && YG.has((0, fV.m)(FV.vendor, FV.renderer))
    }

    function oG(VV) {
      return MG.has(VV)
    }

    function OG(VV, GV, FV) {
      if ("android_qualcomm" === VV && GV === dG && "mobileAndroid" === FV) return "adreno6_webgl2";
      if (!KG.has(VV)) return null;
      if ("android_arm" === VV && GV === IG) return "bifrost_webgl2";
      if ("chromeos_intel" === VV) return "cros_intel_webgl2";
      const kV = "windows_intel_low" === VV ? XG.get(GV) : void 0;
      return void 0 !== kV ? kV : "android_arm" === VV && GV === yG && "mobileAndroid" !== FV ? "webgpu_default" : "webgl_default"
    }

    function tG(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      return BG((() => {
        var FV, kV, iV, KV;
        const yV = null !== (FV = null === (kV = VV.info) || void 0 === kV ? void 0 : kV.vendor) && void 0 !== FV ? FV : "";
        return "windows" === (0, LV.getOperatingSystem)() && "" !== yV && "intel" !== (0, LV.normaliseGpuVendor)(yV) ? null : ((0, LV.seedGpuVendor)(yV), (0, tV.g)() ? "webgl_default" : OG((0, lV.g)(), function(VV, GV, FV) {
          let kV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          return FV !== IG || "" !== VV && !(0, fV.r)(VV, IG) ? kV && null !== FV && (0, fV.r)(VV, FV) ? FV : (0, fV.k)(VV, GV) : IG
        }(yV, null !== (iV = null === (KV = VV.info) || void 0 === KV ? void 0 : KV.architecture) && void 0 !== iV ? iV : "", (0, fV.s)(), GV), RV.siteUsed))
      }))
    }

    function qG(VV) {
      return BG((() => {
        var GV;
        const FV = function(VV, GV, FV) {
          const kV = GV.architecture.toLowerCase(),
            iV = VV => "" === kV || VV.includes(kV);
          if ("windows" !== VV || "amd" !== (0, LV.normaliseGpuVendor)(GV.vendor) || ![...eG.values()].some(iV)) return !1;
          const fV = FV(),
            KV = null === fV ? void 0 : (0, lV.l)(fV.renderer),
            yV = void 0 === KV ? void 0 : eG.get(KV);
          return void 0 !== yV && iV(yV)
        }(null !== (GV = (0, LV.pageOperatingSystem)()) && void 0 !== GV ? GV : "other", VV, (() => {
          var VV;
          return null !== (VV = (0, cV.q)()) && void 0 !== VV ? VV : (0, cV.E)()
        }));
        if (!FV) return null;
        const iV = jV.e.vega_igpu_webgpu_v1;
        return "vega_webgl2" !== iV && kV.Jb.has(iV) ? "vega_webgl2" : iV
      }))
    }

    function AG() {
      var VV;
      return {
        gpu: null !== (VV = navigator.gpu) && void 0 !== VV ? VV : null,
        webgl2: uV.i,
        webgl1: () => function(VV) {
          let GV, FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : BV.c;
          try {
            GV = VV.getContext("webgl")
          } catch {
            GV = null
          }
          if (null === GV) return [FG];
          const kV = [];
          try {
            for (const iV of FV.extensions) null === GV.getExtension(iV) && kV.push(iV);
            for (const [iV, lV] of Object.entries(FV.limits)) {
              const VV = GV[iV],
                FV = "number" === typeof VV ? GV.getParameter(VV) : null;
              ("number" !== typeof FV || FV < lV) && kV.push(`limit:${iV}`)
            }
            const VV = GV.getShaderPrecisionFormat(GV.VERTEX_SHADER, GV.HIGH_FLOAT);
            (null === VV || VV.precision < FV.vertexHighFloatBits) && kV.push("precision:vertex_high_float")
          } catch {
            kV.push(kG)
          }
          try {
            var iV;
            null === (iV = GV.getExtension("WEBGL_lose_context")) || void 0 === iV || iV.loseContext()
          } catch {}
          return kV
        }(document.createElement("canvas")),
        webgl1First: () => mG((() => wG((0, LV.getOperatingSystem)(), cV.E))),
        offAfterLoss: VV => mG((() => VV ? (0, YV.M)() : KV.e.isWebGpuOffAfterLoss())),
        fewWasmMemories: AV.e,
        firefox148: qV.d,
        winOldChromium: () => OV.n,
        oldIntelDriver: VV => mG((() => (0, wV.f)(VV))),
        intelGen9: VV => mG((() => (0, wV.u)(VV))),
        storeIntelGen9Verdict: VV => {
          gV.j.setItem(wV.Q, VV)
        },
        gpuClassWebGlArm: tG,
        storeGpuClassVerdict: VV => {
          gV.j.setItem(wV.N, VV)
        },
        gpuClassOnWebGl: VV => (0, OV.e)(VV),
        webGlDefaultFamily: VV => {
          var GV;
          const FV = (0, fV.k)(VV.vendor, VV.architecture);
          return RG(null !== (GV = (0, LV.pageOperatingSystem)()) && void 0 !== GV ? GV : "other", FV) || "vega_webgl2" === qG(VV)
        },
        storeWebGlDefaultFamilyVerdict: VV => {
          gV.j.setItem(wV.U, VV);
          const GV = mG((() => {
            const GV = (0, LV.pageOperatingSystem)();
            if ("chrome_os" !== GV && "windows" !== GV) return !1;
            const FV = gV.j.getItem(wV.N);
            if ("windows" === GV && !oV.b.has(FV)) return !1;
            const kV = (0, cV.m)();
            return (0, oV.g)({
              gpuClass: (0, lV.g)(),
              webGpuSettingOn: !0 === gV.j.getItem(iV._c),
              classVerdict: FV,
              classVerdictOnWebGl: (0, OV.e)(FV),
              familyVerdictOnWebGl: VV,
              adapterFamily: null === kV ? null : (0, fV.k)(kV.vendor, kV.architecture)
            })
          }));
          (0, oV.k)(GV)
        },
        vegaWebGpuArm: qG,
        storeOldIntelSeen: TV.e,
        oldIntelDefault: TV.A,
        oldIntelDrawCheck: QV,
        drawsIndirect: (VV, GV) => !0 !== BG((() => GV ? vG(VV) : WG(VV, window.location.search))),
        oldIntelPassDirect: TV.m,
        drawCheckAsked: hV,
        override: () => {
          var VV, GV;
          const FV = aG();
          return cG ??= null !== (VV = null === FV || void 0 === FV ? void 0 : FV.from) && void 0 !== VV ? VV : null, null !== (GV = null === FV || void 0 === FV ? void 0 : FV.asked) && void 0 !== GV ? GV : null
        },
        claimed: () => {
          const VV = DG((0, IV.l)());
          return "webgpu" === VV && (0, tV.g)() ? null : VV
        },
        webGpuSetting: () => {
          if ((0, tV.g)()) return null;
          const VV = gV.j.getItem(iV._c);
          return "boolean" === typeof VV ? VV : null
        },
        heldBack: () => OV.h,
        storeHoldbackSpared: VV => {
          gV.j.setItem(wV.M, VV)
        },
        intelGen9OnWebGl: () => OV.k,
        DL: () => mG((() => (0, MV.f)(LV.featureFlags.settings.canUseShaderPacks))),
        windows: () => mG((() => "windows" === (0, LV.getOperatingSystem)())),
        defaultCompatibility: EV.c
      }
    }

    function TG() {
      var VV, GV;
      return null !== (VV = null === (GV = aG(!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0])) || void 0 === GV ? void 0 : GV.asked) && void 0 !== VV ? VV : null
    }
    let cG = null;

    function pG() {
      return cG
    }

    function aG() {
      let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if ((0, yV.o)("render") && "webgl1" === (0, yV.n)("renderer")) return {
        asked: "webgl1",
        from: "debug"
      };
      const GV = [
        ["url", () => new URLSearchParams(window.location.search).get(XV.e)],
        ["key", () => gV.j.getItem(XV.i)],
        ["legacy", () => {
          const GV = localStorage.getItem(GG);
          return null !== GV && VV && localStorage.removeItem(GG), "1" === GV ? "webgl2" : null
        }]
      ];
      for (const [FV, kV] of GV) {
        let VV = null;
        try {
          VV = DG(kV())
        } catch {}
        if (null !== VV) return {
          asked: VV,
          from: FV
        }
      }
      return null
    }

    function BG(VV) {
      try {
        return VV()
      } catch {
        return null
      }
    }

    function mG(VV) {
      try {
        return VV()
      } catch {
        return !1
      }
    }

    function DG(VV) {
      return "lite" === VV ? "webgpu" : "webgl2" === VV || "babylon" === VV ? "webgl" : null
    }

    function CG(VV) {
      return "none" === VV || "compatibility_mode" === VV
    }
    async function UG() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : AG();
      const GV = await async function(VV) {
        var GV, FV, kV, iV, lV, KV, yV, IV, dV, XV;
        const MV = uG(VV),
          {
            source: LV
          } = MV,
          jV = !MV.asked,
          RV = "gpu" in MV && MV.heldBack;
        let eV = {};
        const gV = function(VV) {
          let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          return RV && !CG(VV) ? {
            reason: "webgl_holdback",
            adapter: null,
            source: LV
          } : {
            reason: VV,
            adapter: GV,
            source: LV,
            ...eV
          }
        };
        if (!("gpu" in MV)) return gV(MV.refused);
        let YV;
        try {
          YV = await (0, mV.l)((0, pV.o)(MV.gpu, {
            compatibility: EG(VV, MV)
          }), RF, `requestAdapter didn't settle in ${RF/1e3} s`)
        } catch {
          return gV("adapter_error")
        }
        if ("string" === typeof YV) return gV(YV);
        const {
          adapter: wV,
          compatibility: oV
        } = YV;
        oV && (eV = {
          featureLevel: "compatibility"
        });
        const OV = (0, pV.b)(wV);
        if ((0, pV.i)(wV)) return gV("software_adapter", OV);
        const tV = VV.windows() && oG((0, fV.k)(OV.vendor, OV.architecture));
        if (VV.storeHoldbackSpared(tV), RV && !tV) return gV("webgl_holdback");
        const qV = VV.intelGen9(wV);
        VV.storeIntelGen9Verdict(qV);
        const AV = qV ? null : VV.gpuClassWebGlArm(wV, oV);
        VV.storeGpuClassVerdict(null !== AV && void 0 !== AV && AV);
        const cV = VV.webGlDefaultFamily(OV);
        VV.storeWebGlDefaultFamilyVerdict(cV);
        const aV = VV.oldIntelDriver(wV);
        null === (GV = VV.storeOldIntelSeen) || void 0 === GV || GV.call(VV, aV);
        const BV = jV && aV ? null !== (FV = null === (kV = VV.oldIntelDefault) || void 0 === kV ? void 0 : kV.call(VV)) && void 0 !== FV ? FV : "webgl2" : null,
          DV = null === BV ? null : (0, TV.o)(BV);
        if (null !== DV) return gV(DV, OV);
        const CV = gV(null !== (iV = JG(LV, {
            intelGen9: qV,
            webGlArm: AV,
            webGlDefaultFamily: cV
          }, VV)) && void 0 !== iV ? iV : oV ? "compatibility_mode" : "none", OV),
          UV = CG(CV.reason),
          JV = UV && null !== (lV = null === (KV = VV.vegaWebGpuArm) || void 0 === KV ? void 0 : KV.call(VV, OV)) && void 0 !== lV ? lV : null,
          EV = null === JV || "vega_webgl2" === JV ? CV : {
            ...CV,
            vegaArm: JV
          },
          uV = {
            backend: "webgpu",
            ...EV
          },
          rV = !UV || "check" !== BV && "passed" !== BV ? null : null === (yV = null === (IV = VV.drawsIndirect) || void 0 === IV ? void 0 : IV.call(VV, uV, !0)) || void 0 === yV || yV,
          ZV = "passed" === BV && !0 === rV && !0 === (null === (dV = VV.oldIntelPassDirect) || void 0 === dV ? void 0 : dV.call(VV)),
          WV = UV && ("check" === BV || ZV);
        if (UV && (WV || !0 === (null === (XV = VV.drawCheckAsked) || void 0 === XV ? void 0 : XV.call(VV)))) {
          var vV, SV, PV, HV;
          const GV = null === (vV = WV ? rV : null === (SV = VV.drawsIndirect) || void 0 === SV ? void 0 : SV.call(VV, uV, !1)) || void 0 === vV || vV;
          if ("pass" !== (null !== (PV = await (null === (HV = VV.oldIntelDrawCheck) || void 0 === HV ? void 0 : HV.call(VV, WV, GV))) && void 0 !== PV ? PV : "error")) return gV("old_intel_selftest", OV)
        }
        return EV
      }(VV).finally(TV.C);
      if (CG(GV.reason)) return {
        backend: "webgpu",
        ...GV
      };
      const FV = "webgl1" === VV.override(),
        kV = "not_requested" === GV.reason && ("override" === GV.source || "claim" === GV.source),
        iV = !FV && !kV && VV.webgl1First();
      if (!FV && !iV && VV.webgl2()) return {
        backend: "webgl",
        ...GV
      };
      const lV = VV.webgl1();
      return 0 === lV.length ? {
        backend: "webgl1",
        ...GV
      } : iV && VV.webgl2() ? {
        backend: "webgl",
        ...GV
      } : {
        missing: lV
      }
    }

    function JG(VV, GV, FV) {
      let {
        intelGen9: kV,
        webGlArm: iV,
        webGlDefaultFamily: lV
      } = GV;
      return "default" !== VV ? null : kV && FV.intelGen9OnWebGl() ? "intel_gen9" : null !== iV && FV.gpuClassOnWebGl(iV) ? "gpu_class_webgl" : lV ? "gpu_wasm_arm" : null
    }

    function EG(VV, GV) {
      let {
        source: FV
      } = GV;
      return "pack" === FV || "claim" === FV ? void 0 : (0, EV.f)(FV, VV.defaultCompatibility)
    }

    function uG(VV) {
      const GV = VV.override(),
        FV = VV.webGpuSetting(),
        kV = null === GV && !0 !== FV && VV.DL(),
        iV = null !== GV || null !== FV || kV ? null : VV.claimed(),
        lV = null !== GV ? "override" : !0 === FV ? "setting" : kV ? "pack" : !1 === FV ? "setting" : null !== iV ? "claim" : "default",
        fV = function(VV) {
          return "override" === VV || "setting" === VV
        }(lV);
      if ("webgl" === GV || "webgl1" === GV || "webgl" === iV || "setting" === lV && !1 === FV) return {
        source: lV,
        asked: fV,
        refused: "not_requested"
      };
      if (!VV.gpu) return {
        source: lV,
        asked: fV,
        refused: "no_webgpu_api"
      };
      const KV = "default" === lV && VV.heldBack();
      if (KV && !VV.windows()) return {
        source: lV,
        asked: fV,
        refused: "webgl_holdback"
      };
      const yV = fV ? null : function(VV, GV) {
        if (VV.offAfterLoss("pack" === GV)) return "off_after_loss";
        if (VV.fewWasmMemories()) return "few_wasm_memories";
        if (VV.firefox148()) return "firefox_148";
        return "default" === GV && VV.winOldChromium() ? "win_old_chromium" : null
      }(VV, lV);
      return null !== yV ? {
        source: lV,
        asked: fV,
        refused: KV ? "webgl_holdback" : yV
      } : {
        source: lV,
        asked: fV,
        heldBack: KV,
        gpu: VV.gpu
      }
    }
    let rG = !1;
    async function ZG(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AG();
      if (null === VV) return null;
      const FV = await UG(GV);
      return rG = !("missing" in FV) && "webgpu" === FV.backend && "claim" === FV.source, "missing" in FV ? FV : {
        ...FV,
        load: VV[FV.backend]
      }
    }

    function WG(VV, GV, FV) {
      var kV;
      return "webgpu" === VV.backend && (null !== (kV = kF(VV, GV, "indirectDraws", "off", "on")) && void 0 !== kV ? kV : vG(VV, FV))
    }

    function vG(VV, GV) {
      return "vega_webgpu_no_indirect" === VV.vegaArm || (!(null === VV.adapter || !(0, wV.B)(VV.adapter, GV) || "gen9_no_indirect" !== jV.e.intel_gen9_indirect_v1) || (!(null === VV.adapter || !(0, wV.y)(VV.adapter, GV)) || null))
    }
    async function SG(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : AG().gpu,
        kV = arguments.length > 3 ? arguments[3] : void 0;
      const iV = WG(VV, GV, kV);
      if (null !== iV) return iV;
      if (null === FV) return !1;
      try {
        var lV;
        const VV = await (0, mV.l)(FV.requestAdapter({
          powerPreference: "low-power"
        }).then((async VV => (null !== VV && await (0, pV.f)(VV), VV))), RF, `the low-power requestAdapter didn't settle in ${RF/1e3} s`);
        return (0, wV.y)(null !== (lV = null === VV || void 0 === VV ? void 0 : VV.info) && void 0 !== lV ? lV : {}, kV)
      } catch (fV) {
        return fV instanceof mV.f
      }
    }

    function PG(VV, GV, FV) {
      let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, LV.pageOperatingSystem)();
      if ("webgpu" !== VV.backend) return !1;
      const iV = kF(VV, GV, "terrainFetch", "texture", "storage");
      return null !== iV ? iV : null !== VV.adapter && ((0, wV.r)(VV.adapter, FV) || (0, wV.n)(VV.adapter, kV))
    }

    function HG(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, LV.pageOperatingSystem)();
      if ("webgpu" !== VV.backend) return !1;
      const kV = kF(VV, GV, "terrainSlots", "offset", "instance");
      return null !== kV ? kV : null !== VV.adapter && null !== FV && (0, wV.j)(VV.adapter, FV)
    }

    function nG(VV, GV) {
      if ("webgpu" !== VV.backend) return !1;
      const FV = kF(VV, GV, "skyOrder", "early", "last");
      return null !== FV ? FV : null !== VV.adapter && (0, fV.k)(VV.adapter.vendor, VV.adapter.architecture) === yG
    }
    const xG = new Set(["android", "chrome_os", "linux"]);

    function sG(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, LV.pageOperatingSystem)();
      if ("webgpu" !== VV.backend) return !1;
      const kV = kF(VV, GV, "uploadCopies", "off", "on");
      return null !== kV ? kV : !("compatibility_mode" !== VV.reason || null === FV || !xG.has(FV)) || null !== VV.adapter && "powervr_rogue" === (0, fV.k)(VV.adapter.vendor, VV.adapter.architecture)
    }

    function NG(VV, GV, FV) {
      if ("webgpu" !== VV.backend) return !1;
      const kV = kF(VV, GV, "sceneDepth", "off", "on");
      return null !== kV ? kV : null !== VV.adapter && (0, wV.s)(VV.adapter, FV)
    }

    function zG(VV, GV) {
      return "webgl" === VV.backend || "webgl1" === VV.backend ? kF(VV, GV, "instancedTerrain", "1", "0") : null
    }

    function bG(VV, GV, FV) {
      var kV;
      return "webgl" !== VV.backend ? null : null !== (kV = kF(VV, GV, "lifeformFold", "1", "0")) && void 0 !== kV ? kV : !FV && null
    }

    function hG(VV, GV) {
      if ("webgl" === VV.backend) {
        var FV;
        const kV = !0 === kF(VV, GV, "glFenceTrim", "on", "off"),
          iV = !0 === kF(VV, GV, "constantArrays", "on", "off"),
          lV = null !== (FV = kF(VV, GV, "particleRecords", "inst", "tex")) && void 0 !== FV ? FV : "inst" === jV.e.infernal_records_inst_v1;
        return (kV ? JV.f : 0) | (iV ? JV.b : 0) | (lV ? JV.j : 0)
      }
      if ("webgpu" === VV.backend) {
        return (!0 === kF(VV, GV, "gpuWorkDoneTrim", "on", "off") ? JV.g : 0) | ("vega_webgpu_pacing" === VV.vegaArm ? JV.l : 0)
      }
      return 0
    }

    function QG(VV, GV) {
      if ("webgl1" !== VV.backend) return 0;
      const FV = kF(VV, GV, "slowLinks", "on", "off");
      return null === FV ? 0 : FV ? JV.o : JV.m
    }

    function VF(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, LV.pageOperatingSystem)();
      if ("webgl" !== VV.backend) return 0;
      const kV = kF(VV, GV, "vaoPool", "1", "0");
      if (!(null !== kV && void 0 !== kV ? kV : "ios" === FV)) return 0;
      const iV = !0 === kF(VV, GV, "vaoPoolSize", "256", "64");
      return JV.v | (iV ? JV.r : 0)
    }

    function GF(VV, GV) {
      return "webgpu" !== VV.backend || GV && (null === VV.adapter || !(0, YV.N)(VV.adapter))
    }

    function FF(VV, GV, FV, kV) {
      const iV = new URLSearchParams(GV).get(FV),
        lV = null !== iV && void 0 !== iV ? iV : null === VV ? null : (0, IV.h)(FV);
      return null !== lV && kV(lV) ? (rG ||= null === iV && "webgpu" === (null === VV || void 0 === VV ? void 0 : VV.backend), lV) : null
    }

    function kF(VV, GV, FV, kV, iV) {
      const lV = FF(VV, GV, FV, (VV => VV === kV || VV === iV));
      return null === lV ? null : lV === kV
    }

    function iF(VV) {
      return null !== VV && "missing" in VV
    }

    function lF(VV) {
      return 1 === VV.missing.length && VV.missing[0] === FG
    }

    function fF(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !IF(),
        FV = arguments.length > 2 ? arguments[2] : void 0;
      return GV ? function(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KV.e,
          FV = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const kV = "start_failed" === VV || "pipeline_failed" === VV,
            iV = (0, VG.h)(VV, FV),
            lV = GV.turnOffWebGpuAfterDeviceLoss(kV ? "visible" : (0, YV.o)((0, eV.i)()), kV, iV);
          return rG && (0, IV.y)("webgpuLoss"), GV.isWebGpuOffAfterLoss() && "webgpu" === DG(gV.j.getItem(XV.i)) && gV.j.removeItem(XV.i), (0, yV.o)("webgpuloss") && (0, dV.c)((GV => {
            var FV;
            GV.noteWebGpuLoss(lV ? VV : `${VV}, which storage didn't keep`, null !== (FV = iV.message) && void 0 !== FV ? FV : null)
          })), lV
        } catch {
          return !1
        }
      }(VV, KV.e, FV) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
    }
    const KF = "framePacing";

    function yF(VV, GV) {
      const FV = FF("webgpu" === (null === GV || void 0 === GV ? void 0 : GV.backend) ? GV : null, VV, KF, (VV => /^\d{1,9}$/.test(VV)));
      return null !== FV ? Number(FV) : "webgpu" === (null === GV || void 0 === GV ? void 0 : GV.backend) && "vega_webgpu_pacing" === GV.vegaArm ? gG : void 0
    }

    function IF() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
      try {
        return "webgpu" === DG(new URLSearchParams(VV).get(XV.e))
      } catch {
        return !1
      }
    }

    function dF(VV) {
      return !!XF(VV) || VV instanceof Error && !(VV instanceof WebAssembly.RuntimeError) && VV.message.startsWith(`${aV.z.RenderSurfaceUnusable}:`)
    }

    function XF(VV) {
      const {
        name: GV,
        message: FV
      } = null !== VV && void 0 !== VV ? VV : {};
      return "InvalidStateError" === GV && "string" === typeof FV && FV.startsWith("GPUDevice.")
    }

    function MF(VV) {
      const GV = VV;
      return "function" === typeof GV.Rx && "function" === typeof GV.Nx ? GV : null
    }

    function LF(VV) {
      return "function" === typeof VV.fj ? VV : null
    }
    const jF = "openRenderer";
    const RF = 5e3,
      eF = 15e3;
    async function gF(VV, GV, FV, kV, iV, lV) {
      const fV = () => (0, mV.l)(function(VV, GV, FV, kV, iV, lV) {
          const fV = (0, DV.h)(VV, GV, (() => VV.fj(FV, kV, iV, lV.indirectHangs, lV.storagePullBreaks, lV.splitPassBreaks, lV.earlySky, lV.instancedTerrain, lV.cellLight, lV.framesAhead, lV.webGpuRestores, lV.bufferCopiesCrash, lV.khrWarmLinks, lV.heldFrames, lV.lifeformFold, lV.underwaterTwins, lV.khrWarmGate, lV.iosWebKit15, lV.firstInstanceBreaks, lV.ios15SerialLinks))),
            {
              firstVertex: KV
            } = lV;
          return void 0 === KV ? fV : fV.then((VV => ((0, UV.d)(FV, KV), VV)))
        }(VV, GV, FV, kV, iV, lV), eF, `${aV.z.RenderSurfaceUnusable}: the renderer didn't open in ${eF/1e3} s`, wF),
        KV = new CV.h(FV);
      try {
        return await fV()
      } catch (yV) {
        if (!(0, CV.i)(yV)) throw yV;
        const VV = await KV.waitForRestore();
        if ("restored" !== VV) throw yV.message += "not_restored" === VV ? `; not restored in ${CV.e/1e3} s` : "; no loss event", yV;
        return console.info("[bloxd-wasm-client] the WebGL context was handed over lost and the browser restored it: opening again"), await fV()
      } finally {
        KV.stop()
      }
    }
    async function YF(VV, GV, FV, kV, iV, lV) {
      if ("function" !== typeof VV.gVV) throw new Error("this core has no set_renderer");
      const fV = await gF(GV, jF, FV, iV, kV, lV);
      try {
        VV.gVV(fV)
      } catch (KV) {
        throw wF(fV), KV
      }
    }

    function wF(VV) {
      try {
        VV.free()
      } catch {}
    }
  },
  41662: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => kV
    });
    const kV = {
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
  41702: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => RV,
      g: () => gV,
      j: () => KV
    });
    var kV = FV(7670),
      iV = FV(5841),
      lV = FV(1114),
      fV = FV(5860);

    function KV() {
      return (0, iV.i)() || (0, fV.shaderPackPresetV2ArmLowAppliesOnGl)() || (0, lV.f)() ? "low" : "classic"
    }
    const yV = {
        classic: 0,
        low: 1
      },
      IV = 0,
      dV = 1,
      XV = 2,
      MV = 3,
      LV = {
        [dV]: "another build's",
        [XV]: "altered",
        [MV]: "not a look's file"
      },
      jV = {};

    function RV(VV) {
      const GV = jV[VV] ??= ("low" === VV ? FV.e(46).then((() => FV.t(45207, 17))) : FV.e(45).then((() => FV.t(45210, 17)))).then((VV => {
        let {
          default: GV
        } = VV;
        return GV
      }));
      return GV.catch((() => {
        jV[VV] === GV && delete jV[VV]
      })), GV
    }
    class eV {
      constructor(VV) {
        this.module = VV, this.loading = {}
      }
      ZY() {
        return this.module.ZY()
      }
      loaded(VV) {
        return this.module.iGV(yV[VV])
      }
      ensure(VV) {
        if (this.loaded(VV)) return Promise.resolve();
        const GV = this.loading[VV] ??= RV(VV).then((GV => {
          var FV;
          const iV = this.module.lGV(yV[VV], GV);
          if (iV !== IV) throw iV === XV && (0, kV.k)("bloxd_wasm_webgl", "optional"), new Error(`WebGL2's ${VV} look's file was refused (${null!==(FV=LV[iV])&&void 0!==FV?FV:iV})`)
        }));
        return GV.catch((() => {
          this.loading[VV] === GV && delete this.loading[VV]
        })), GV
      }
    }

    function gV(VV) {
      const GV = VV;
      return "function" !== typeof GV.lGV || "function" !== typeof GV.iGV ? null : new eV(GV)
    }
  },
  41669: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => kV,
      h: () => fV,
      i: () => iV,
      l: () => lV
    });
    const kV = 1e4;

    function iV(VV) {
      return VV instanceof Error && /GPU device creation failed: the WebGL[12]? context is lost/.test(VV.message)
    }

    function lV(VV) {
      return VV instanceof Error && /^\d+: (GPU device creation failed: the WebGL[12]? context is lost|no GPU adapter: the browser has no WebGL[12]? \(a new canvas has one\))/.test(VV.message)
    }
    class fV {
      constructor(VV) {
        var GV, FV;
        this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = VV => {
          var GV;
          VV.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (GV = this.wake) || void 0 === GV || GV.call(this)
        }, this.onRestored = () => {
          var VV;
          this.restoredSeen = !0, null === (VV = this.wake) || void 0 === VV || VV.call(this)
        };
        const kV = VV;
        this.target = "function" === typeof(null === kV || void 0 === kV ? void 0 : kV.addEventListener) && "function" === typeof kV.removeEventListener ? kV : null, null === (GV = this.target) || void 0 === GV || GV.addEventListener("webglcontextlost", this.onLost), null === (FV = this.target) || void 0 === FV || FV.addEventListener("webglcontextrestored", this.onRestored)
      }
      waitForRestore() {
        if (null === this.target) return Promise.resolve("no_loss_event");
        const VV = Date.now();
        return new Promise((GV => {
          let FV = null;
          const iV = VV => {
              this.wake = null, null !== FV && clearTimeout(FV), GV(VV)
            },
            lV = () => {
              if (this.restoredSeen) return void iV("restored");
              null !== FV && clearTimeout(FV);
              const GV = Date.now() - VV,
                fV = this.lossSeen ? kV : 1e3;
              GV >= fV ? iV(this.lossSeen ? "not_restored" : "no_loss_event") : FV = setTimeout(lV, fV - GV)
            };
          this.wake = lV, lV()
        }))
      }
      stop() {
        var VV, GV;
        this.wake = null, null === (VV = this.target) || void 0 === VV || VV.removeEventListener("webglcontextlost", this.onLost), null === (GV = this.target) || void 0 === GV || GV.removeEventListener("webglcontextrestored", this.onRestored)
      }
    }
  },
  41679: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => dV,
      f: () => yV,
      g: () => IV,
      j: () => jV,
      l: () => LV,
      m: () => eV,
      o: () => RV,
      r: () => MV,
      v: () => XV,
      w: () => YV,
      z: () => gV
    });
    var kV = FV(838),
      iV = FV(116);
    const lV = 1,
      fV = 2,
      KV = 3,
      yV = 4,
      IV = 8,
      dV = 16,
      XV = 32,
      MV = 64,
      LV = 128,
      jV = 512,
      RV = 256,
      eV = 1024;

    function gV(VV, GV) {
      return 0 === GV ? VV : (null !== VV && void 0 !== VV ? VV : 0) | GV
    }

    function YV(VV) {
      var GV;
      const FV = (0, iV.pageOperatingSystem)();
      return null !== (GV = function(VV, GV, FV, kV) {
        if ("android" === GV && !FV) return "flush" === kV ? "webgl" === VV ? lV : void 0 : "pause_compiles" !== kV || "webgl" !== VV && "webgpu" !== VV ? void 0 : fV
      }(VV, FV, (0, iV.isMobileApp)(), kV.e.android_held_frames_v1)) && void 0 !== GV ? GV : function(VV, GV, FV) {
        return "windows" !== GV || "webgl" !== VV && "webgpu" !== VV || "capped" !== FV ? void 0 : KV
      }(VV, FV, kV.e.cpu_warm_links_v1)
    }
  },
  41639: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => KG,
      g: () => VG,
      k: () => LG,
      n: () => bV,
      p: () => RG,
      s: () => XG,
      w: () => zV,
      z: () => QV,
      B: () => sV,
      E: () => kG,
      H: () => lG,
      I: () => tG,
      L: () => OG,
      O: () => dG,
      P: () => GG,
      R: () => yG,
      U: () => AG,
      W: () => qG,
      _: () => IG,
      ab: () => eG,
      bb: () => MG,
      db: () => fG,
      gb: () => TG
    });
    var kV = FV(162),
      iV = FV(21),
      lV = FV(6596),
      fV = FV(116),
      KV = FV(829),
      yV = FV(5915),
      IV = FV(2522),
      dV = FV(1042),
      XV = FV(1035),
      MV = FV(36),
      LV = FV(2520),
      jV = FV(1021),
      RV = FV(41648),
      eV = FV(41702),
      gV = FV(41677),
      YV = FV(41710),
      wV = FV(41679),
      oV = FV(838),
      OV = FV(41732);
    const tV = 1,
      qV = new Set(["intel_gen7_8", "intel_gen9"]),
      AV = new Set(["intel_gen11", "intel_xe_lp", "other_intel"]),
      TV = qV;

    function cV(VV) {
      return function(VV, GV, FV, kV) {
        if ("webgl" !== VV || "windows" !== GV) return;
        const iV = kV();
        return null !== iV && (qV.has(iV) || AV.has(iV) && "capped" === FV) ? tV : void 0
      }(VV.backend, (0, fV.pageOperatingSystem)(), oV.e.khr_warm_links_v1, (() => (0, OV.c)(VV)))
    }

    function pV(VV) {
      return function(VV, GV, FV) {
        if ("android" === GV) return !1;
        if ("webgl" !== VV || "windows" !== GV) return;
        const kV = FV();
        return (null === kV || !TV.has(kV)) && void 0
      }(VV.backend, (0, fV.pageOperatingSystem)(), (() => (0, OV.c)(VV)))
    }
    var aV = FV(41735),
      BV = (FV(41788), FV(41919)),
      mV = FV(983),
      DV = FV(989),
      CV = FV(862),
      UV = FV(913);
    const JV = new Set(["windows", "macos", "chrome_os"]);

    function EV() {
      const VV = (0, fV.getOperatingSystem)();
      if ((0, fV.isWebKit)()) return {
        vendor: "apple",
        family: "apple",
        gpuClass: "ios" === VV ? "ios" : "other",
        os: VV
      };
      if (!(0, fV.isBlink)() || !JV.has(VV)) return null;
      const GV = (0, KV.x)();
      if (!GV || "none" !== (0, UV.c)(GV)) return null;
      const FV = (0, DV.m)(GV.vendor, GV.renderer),
        kV = (0, mV.m)("");
      return "unknown" === FV || "other" === FV || null === kV ? null : {
        vendor: (0, fV.normaliseGpuVendor)(GV.vendor),
        family: FV,
        gpuClass: kV,
        os: VV
      }
    }

    function uV() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          ...(0, RV.h)(),
          override: () => (0, RV.P)(!1)
        },
        GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EV;
      try {
        const FV = GV();
        if (null === FV) return !1;
        const kV = (0, RV.Jb)(VV);
        if (!("gpu" in kV) || kV.heldBack && (!VV.windows() || !(0, RV.t)(FV.family))) return !1;
        if ("windows" === FV.os && "qualcomm" === FV.vendor && void 0 === (0, RV.k)(VV, kV)) return !1;
        const iV = "windows" === FV.os && "intel_gen9" === FV.family,
          lV = {
            intelGen9: iV,
            webGlArm: iV ? null : (0, RV.q)(FV.gpuClass, FV.family, CV.siteUsed),
            webGlDefaultFamily: (0, RV.Db)(FV.os, FV.family)
          };
        return null === (0, RV.n)(kV.source, lV, VV)
      } catch (FV) {
        return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", FV), !1
      }
    }
    var rV = FV(41764),
      ZV = FV(2316),
      WV = FV(1066);

    function vV(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      switch (VV) {
        case "override":
          return `override:${null!==GV&&void 0!==GV?GV:"unknown"}`;
        case "setting":
          return `setting:${(0,WV.g)(!1,FV)}`;
        case "claim":
          return "claim:diag";
        case "pack":
        case "default":
          return VV;
        default:
          return VV
      }
    }
    var SV = FV(41688);
    const PV = "wasmJoinBuild";
    let HV = null,
      nV = null,
      xV = null;

    function sV(VV) {
      xV = VV
    }
    let NV = !1;

    function zV() {
      NV = !0
    }

    function bV() {
      return NV
    }
    let hV = !1;

    function QV() {
      hV = !0
    }

    function VG() {
      return hV
    }

    function GG() {
      return xV
    }
    let FG = null;

    function kG(VV) {
      FG = VV, (0, dV.b)(VV), LV.b.noteOpened()
    }
    const iG = "wasmClientRenderLost";

    function lG() {
      MV.m.setItem(iG, !0)
    }

    function fG() {
      return !0 === MV.m.getItem(iG)
    }

    function KG() {
      FG = null
    }

    function yG() {
      return FG
    }

    function IG() {
      if (null === HV) {
        MV.j.removeItem("wasmLastPick"), MV.j.removeItem("wasmGuessVerdict");
        try {
          localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
        } catch {}(0, dV.k)(), HV = (0, jV.p)().then((() => (0, RV.L)(aV.d))).then((VV => (LV.b.notePick(VV, (0, fV.pageOperatingSystem)()), function(VV) {
          if (null !== VV && !("missing" in VV) && "not_requested" === VV.reason) try {
            (0, ZV.f)({
              id: "device.webgpu_not_requested",
              value: vV(VV.source, (0, RV.O)())
            })
          } catch (GV) {
            console.error("Failed to report device.webgpu_not_requested", GV)
          }
        }(VV), FV.e(352).then((() => FV(45202))).then((VV => {
          let {
            scheduleWebGpuOffReset: GV
          } = VV;
          GV()
        }), (VV => {
          console.warn("The WebGPU setting's off reset didn't load", VV)
        })), null === VV || (0, RV.A)(VV) || (nV = BV.b[VV.backend], iV.e.followGameGpu("webgpu" === VV.backend ? VV.adapter : null), "webgpu" === VV.backend && (0, rV.i)()), VV)))
      }
      return HV
    }

    function dG() {
      return nV
    }

    function XG(VV) {
      return VV ? VV.load() : Promise.resolve().then((function() {
        var VV = new Error("Cannot find module '@bloxd/wasm/client'");
        throw VV.code = "MODULE_NOT_FOUND", VV
      })).then((VV => VV.bloxdWasmClient))
    }

    function MG(VV) {
      MV.j.setItem(PV, VV)
    }

    function LG() {
      return null !== MV.j.getItem(PV)
    }

    function jG(VV, GV) {
      const FV = MV.j.getItem(PV);
      return null === FV ? function(VV) {
        if (!1 === (0, KV.w)()) return "webgl1";
        if (void 0 !== (0, kV.d)(VV, "webgpu") && uV()) return "webgpu";
        return function() {
          try {
            return (0, RV.Eb)((0, fV.getOperatingSystem)(), KV.q)
          } catch (VV) {
            return console.warn("[bloxd-wasm-client] the WebGL1 guess failed: guessing WebGL2", VV), !1
          }
        }() ? "webgl1" : "webgl"
      }(VV) : "none" === FV ? null : "string" === typeof FV && void 0 !== (0, kV.d)(VV, FV) ? FV : (GV && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(FV)}, is none of this client's: guessing WebGL2's`), "webgl")
    }
    async function RG() {
      if (null === aV.d) return XG(null);
      const VV = jG(aV.d, !0);
      return "webgl" === VV && (0, eV.d)((0, eV.j)()).catch((() => {})), null === VV ? null : aV.d[VV]()
    }

    function eG() {
      if (null !== HV || null === aV.d) return;
      const VV = jG(aV.d, !1);
      ("webgl" === VV || "webgpu" === VV && (0, KV.s)()) && (0, SV.e)()
    }
    let gG = null,
      YG = null,
      wG = null,
      oG = null;

    function OG() {
      return gG ??= IG().then((async VV => {
        const GV = null !== VV && !(0, RV.A)(VV),
          FV = GV ? cV(VV) : void 0,
          kV = GV && (0, IV.b)(),
          iV = {
            indirectHangs: GV && await (0, RV.$)(VV, window.location.search),
            storagePullBreaks: GV && (0, RV.pb)(VV, window.location.search),
            firstInstanceBreaks: GV && (0, RV.Y)(VV, window.location.search),
            splitPassBreaks: GV && (0, RV.mb)(VV, window.location.search),
            earlySky: GV && (0, RV.X)(VV, window.location.search),
            instancedTerrain: GV ? (0, RV.cb)(VV, window.location.search) : null,
            cellLight: GV && await (0, lV.m)("cellLight"),
            framesAhead: (0, RV.p)(window.location.search, GV ? VV : null),
            webGpuRestores: !GV || (0, RV.ub)(VV, (0, YV.b)()),
            bufferCopiesCrash: GV && (0, RV.T)(VV, window.location.search),
            firstVertex: GV ? (0, gV.g)(VV.backend, window.location.search) : void 0,
            khrWarmLinks: FV,
            khrWarmGate: (fV = FV, function(VV, GV) {
              return (void 0 === VV || "gate_off" !== GV) && void 0
            }(fV, oV.e.khr_warm_gate_v1)),
            underwaterTwins: GV ? pV(VV) : void 0,
            heldFrames: GV ? (0, wV.z)((0, wV.w)(VV.backend), (0, RV.jb)(VV, window.location.search) | (0, RV.sb)(VV, window.location.search) | (0, RV.lb)(VV, window.location.search)) : void 0,
            lifeformFold: GV ? (0, RV.db)(VV, window.location.search, kV) : null,
            iosWebKit15: GV ? kV : void 0,
            ios15SerialLinks: kV ? (0, yV.i)() : void 0
          };
        var fV;
        return YG = iV.indirectHangs, wG = !iV.webGpuRestores, oG = GV && "webgpu" === VV.backend && null !== VV.adapter && (0, XV.N)(VV.adapter), iV
      })), gG
    }

    function tG() {
      return YG
    }

    function qG() {
      return wG
    }

    function AG() {
      return oG
    }
    async function TG() {
      const VV = null === HV ? null : await HV;
      return null !== VV && (0, RV.A)(VV) && (HV = null, gG = null, YG = null, wG = null), IG()
    }
  },
  41677: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => KV,
      g: () => lV
    });
    var kV = FV(989);
    const iV = "provokingVertex";

    function lV(VV, GV) {
      if ("webgl" !== VV) return;
      const FV = new URLSearchParams(GV).get(iV);
      return "first" === FV || "last" !== FV && null
    }
    const fV = new WeakSet;

    function KV(VV, GV) {
      var FV, iV;
      let lV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (FV = null === (iV = globalThis.navigator) || void 0 === iV ? void 0 : iV.userAgent) && void 0 !== FV ? FV : "";
      try {
        !1 === GV || fV.has(VV) || (fV.add(VV), VV.addEventListener("webglcontextrestored", (() => {
          KV(VV, GV, lV)
        })));
        const FV = VV.getContext("webgl2");
        if (null === FV || FV.isContextLost()) return !1;
        if (!(null !== GV && void 0 !== GV ? GV : function(VV, GV) {
            var FV, iV;
            const lV = VV.getExtension("WEBGL_debug_renderer_info");
            if (null === lV) return !1;
            return function(VV, GV, FV) {
              return FV.includes("Windows") && "adreno_6" === (0, kV.m)(VV, GV)
            }(String(null !== (FV = VV.getParameter(lV.UNMASKED_VENDOR_WEBGL)) && void 0 !== FV ? FV : ""), String(null !== (iV = VV.getParameter(lV.UNMASKED_RENDERER_WEBGL)) && void 0 !== iV ? iV : ""), GV)
          }(FV, lV))) return !1;
        const iV = FV.getExtension("WEBGL_provoking_vertex");
        return null !== iV && (iV.provokingVertexWEBGL(iV.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
      } catch (yV) {
        return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", yV), !1
      }
    }
  },
  41694: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => IV,
      f: () => KV,
      h: () => dV,
      k: () => fV
    });
    var kV = FV(1044),
      iV = FV(1061);
    let lV;

    function fV(VV) {
      var GV;
      const FV = lV;
      return lV = void 0, null !== (GV = yV(VV)) && void 0 !== GV ? GV : FV
    }

    function KV(VV) {
      let GV;
      try {
        GV = yV(VV), void 0 !== GV && (lV = GV, (0, iV.e)((0, kV.q)(GV.reason, GV.message)))
      } catch (FV) {
        console.warn("Couldn't keep the WebGPU loss's cause", FV)
      }
      return GV
    }

    function yV(VV) {
      var GV;
      const FV = null === VV || void 0 === VV || null === (GV = VV.JN) || void 0 === GV ? void 0 : GV.call(VV),
        kV = null === VV || void 0 === VV ? void 0 : VV.mN();
      if (void 0 === kV) return;
      const iV = new Error(kV);
      return void 0 !== FV && (iV.reason = FV), iV
    }

    function IV(VV) {
      return VV instanceof Error ? VV : void 0
    }

    function dV(VV, GV) {
      return "lost" !== VV && "frames_refused" !== VV ? {} : (0, kV.q)("frames_refused" === VV ? VV : null === GV || void 0 === GV ? void 0 : GV.reason, null === GV || void 0 === GV ? void 0 : GV.message)
    }
  },
  41735: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => fV,
      d: () => lV
    });
    var kV = FV(41744);
    const iV = new WeakSet;
    const lV = {
        webgpu: async () => (function() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
          if (void 0 === VV || iV.has(VV.prototype)) return;
          iV.add(VV.prototype);
          const GV = VV.prototype.requestDevice;
          VV.prototype.requestDevice = function(VV) {
            var FV;
            const iV = null !== (FV = null === VV || void 0 === VV ? void 0 : VV.requiredLimits) && void 0 !== FV ? FV : {},
              lV = Object.keys(iV).filter((VV => !(VV in this.limits)));
            if (0 === lV.length) return GV.call(this, VV);
            const fV = Object.fromEntries(Object.entries(iV).filter((VV => {
              let [GV] = VV;
              return GV in this.limits
            })));
            return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${lV.join(", ")}`), (0, kV.reportDroppedRequiredLimits)(lV), GV.call(this, {
              ...VV,
              requiredLimits: fV
            })
          }
        }(), (await FV.e(7).then((() => FV(45214)))).bloxdWasmWebgpu),
        webgl: async () => (await FV.e(5).then((() => FV(45225)))).bloxdWasmWebgl,
        webgl1: async () => (await FV.e(6).then((() => FV(45239)))).bloxdWasmWebgl1
      },
      fV = async () => (await FV.e(4).then((() => FV(45257)))).compileAnimationPackInWasm
  },
  41732: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => IV
    });
    var kV = FV(989),
      iV = FV(116),
      lV = FV(829);
    const fV = new Set(["android", "ios"]);
    let KV = null;

    function yV() {
      return KV ??= function() {
        let VV = null;
        try {
          var GV, FV, iV;
          const fV = document.createElement("canvas"),
            KV = {
              powerPreference: lV.d
            };
          if (VV = null !== (GV = fV.getContext("webgl2", KV)) && void 0 !== GV ? GV : fV.getContext("webgl", KV), !VV) return null;
          const yV = VV.getExtension("WEBGL_debug_renderer_info");
          if (!yV) return "unknown";
          const IV = String(null !== (FV = VV.getParameter(yV.UNMASKED_RENDERER_WEBGL)) && void 0 !== FV ? FV : "");
          return "" === IV ? "unknown" : (0, kV.m)(String(null !== (iV = VV.getParameter(yV.UNMASKED_VENDOR_WEBGL)) && void 0 !== iV ? iV : ""), IV)
        } catch {
          return null
        } finally {
          try {
            var fV, KV;
            null === (fV = VV) || void 0 === fV || null === (KV = fV.getExtension("WEBGL_lose_context")) || void 0 === KV || KV.loseContext()
          } catch {}
        }
      }(), KV
    }

    function IV(VV) {
      const GV = (0, iV.pageOperatingSystem)();
      return null === GV ? null : function(VV, GV, FV) {
        const iV = "software_adapter" === VV.reason ? null : VV.adapter,
          lV = null === iV || "" === iV.vendor ? null : (0, kV.k)(iV.vendor, iV.architecture);
        return null !== lV && "other_intel" !== lV ? lV : fV.has(GV) ? null : FV()
      }(VV, GV, yV)
    }
  },
  39189: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => IV,
      e: () => MV,
      f: () => XV
    });
    var kV = FV(989),
      iV = FV(5926),
      lV = FV(116),
      fV = FV(825),
      KV = FV(1072);
    const yV = new Set;

    function IV() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : yV;
      if (KV.h) return;
      const GV = (0, lV.pageOperatingSystem)();
      if ("android" !== GV && "windows" !== GV) return;
      if ("windows" === GV) {
        if ((0, KV.e)("webgl_default")) return;
        return VV => "qualcomm" === (0, lV.normaliseGpuVendor)((0, fV.b)(VV).vendor)
      }
      const FV = (0, kV.s)();
      return null !== FV && VV.has(FV) ? VV => (0, kV.r)((0, fV.b)(VV).vendor, FV) : "compat" === (0, iV.e)() ? function(VV) {
        if (null !== VV && iV.b.has(VV)) return;
        return GV => {
          const {
            vendor: FV,
            architecture: KV
          } = (0, fV.b)(GV);
          return null !== VV ? function(VV, GV) {
            return (0, kV.r)(VV, GV) || (0, kV.k)(VV, "") === GV
          }(FV, VV) : !dV.has((0, lV.normaliseGpuVendor)(FV)) && !iV.b.has((0, kV.k)(FV, KV))
        }
      }(FV) : void 0
    }
    const dV = new Set(["arm", "powervr"]);

    function XV(VV, GV) {
      return "override" === VV ? () => !0 : GV()
    }
    async function MV() {
      try {
        const VV = IV(),
          GV = navigator.gpu;
        if (void 0 === VV || void 0 === GV) return !1;
        const FV = await (0, fV.o)(GV, {
          seed: !1,
          compatibility: VV
        });
        return "string" !== typeof FV && FV.compatibility && !(0, fV.i)(FV.adapter)
      } catch (VV) {
        return console.error("WebGPU compatibility-mode adapter request failed.", VV), !1
      }
    }
  },
  41688: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => KV,
      i: () => yV
    });
    var kV = FV(829);
    let iV = !1;

    function lV() {
      let VV = null;
      try {
        return VV = document.createElement("canvas").getContext("webgl2"), null !== VV
      } catch {
        return !1
      } finally {
        try {
          var GV, FV;
          null === (GV = VV) || void 0 === GV || null === (FV = GV.getExtension("WEBGL_lose_context")) || void 0 === FV || FV.loseContext()
        } catch {}
      }
    }

    function fV() {
      "hidden" === document.visibilityState && (iV = !1, document.removeEventListener("visibilitychange", fV))
    }

    function KV() {
      iV || "visible" !== document.visibilityState || !(0, kV.s)() && !lV() || (iV = !0, document.addEventListener("visibilitychange", fV))
    }

    function yV() {
      return iV || lV()
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);