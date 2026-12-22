export const id = 286;
export const ids = [286];
export const modules = {
  41752: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => EF,
      d: () => VF
    });
    const EF = "renderer",
      VF = "bloxdRenderer"
  },
  41748: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => Jy,
      c: () => eL,
      g: () => pL,
      k: () => vy,
      o: () => qL,
      s: () => KL,
      v: () => WL,
      w: () => uy,
      A: () => wL,
      D: () => ML,
      H: () => Ay,
      L: () => Vy,
      P: () => Uy,
      S: () => ry,
      T: () => Ny,
      U: () => by,
      V: () => hL,
      Y: () => IL,
      Z: () => tL,
      bb: () => gL,
      db: () => jL,
      gb: () => lL,
      ib: () => SL,
      kb: () => oL,
      ob: () => xL,
      rb: () => TL,
      sb: () => Cy,
      tb: () => iL,
      vb: () => dL,
      zb: () => YL,
      Ab: () => sL,
      Eb: () => Fy,
      Hb: () => Ly,
      Kb: () => VL,
      Lb: () => Zy,
      Pb: () => GL,
      Tb: () => QL,
      Vb: () => Hy,
      Xb: () => cL,
      $b: () => ZL,
      Yb: () => UL
    });
    var EF = yF(771),
      VF = yF(430),
      UF = yF(905),
      ZF = yF(909),
      pF = yF(15),
      uF = yF(1669),
      HF = yF(1620),
      NF = yF(6944),
      rF = yF(41752),
      AF = yF(5824),
      CF = yF(104),
      JF = yF(761),
      GF = yF(784),
      eF = yF(967),
      bF = yF(36),
      vF = yF(965),
      QF = yF(740),
      MF = yF(5816),
      wF = yF(986),
      aF = yF(1e3),
      RF = yF(939),
      qF = yF(952),
      gF = yF(752),
      fF = yF(747),
      tF = yF(742),
      XF = yF(7760),
      kF = yF(41755),
      PF = yF(1059),
      nF = yF(41762),
      IF = yF(41771),
      DF = yF(41780),
      WF = yF(41783),
      KF = yF(39215),
      cF = yF(41789);
    const mF = 64,
      hF = 5e3,
      zF = 8,
      BF = 4,
      oF = mF * BF,
      sF = [0, 0, 0, 255],
      SF = [{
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
      lF = 4,
      OF = [{
        x: 16,
        y: 16,
        color: SF[0].color
      }, {
        x: 48,
        y: 16,
        color: SF[1].color
      }, {
        x: 16,
        y: 48,
        color: SF[2].color
      }, {
        x: 48,
        y: 48,
        color: SF[3].color
      }, {
        x: 28,
        y: 28,
        color: SF[4].color
      }, {
        x: 35,
        y: 35,
        color: SF[4].color
      }, {
        x: 0,
        y: 0,
        color: sF
      }, {
        x: 63,
        y: 63,
        color: sF
      }, {
        x: 1,
        y: 32,
        color: sF
      }, {
        x: 32,
        y: 1,
        color: sF
      }, {
        x: 32,
        y: 62,
        color: sF
      }, {
        x: 62,
        y: 32,
        color: sF
      }],
      jF = "\n@group(0) @binding(0) var<storage, read> rects: array<vec4f>;\n\nstruct Out {\n\t@builtin(position) position: vec4f,\n\t@location(0) color: vec4f,\n}\n\n@vertex\nfn vs(@location(0) corner: vec2f, @location(1) color: vec4f, @builtin(instance_index) instance: u32) -> Out {\n\tlet rect = rects[instance];\n\tvar out: Out;\n\tout.position = vec4f(rect.xy + corner * rect.zw, 0.0, 1.0);\n\tout.color = color;\n\treturn out;\n}\n\n@fragment\nfn fs(@location(0) color: vec4f) -> @location(0) vec4f {\n\treturn color;\n}\n";
    async function YF(FF, LF) {
      const yF = "rgba8unorm";
      FF.pushErrorScope("validation");
      const EF = FF.createShaderModule({
          code: jF
        }),
        VF = FF.createRenderPipeline({
          layout: "auto",
          vertex: {
            module: EF,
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
            module: EF,
            entryPoint: "fs",
            targets: [{
              format: yF
            }]
          },
          primitive: {
            topology: "triangle-list"
          },
          multisample: {
            count: 4
          }
        }),
        UF = (LF, yF) => {
          const EF = FF.createBuffer({
            size: yF.byteLength,
            usage: LF | GPUBufferUsage.COPY_DST
          });
          return FF.queue.writeBuffer(EF, 0, yF), EF
        },
        ZF = UF(GPUBufferUsage.VERTEX, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1])),
        pF = UF(GPUBufferUsage.INDEX, new Uint16Array([0, 1, 2, 2, 1, 3])),
        uF = UF(GPUBufferUsage.VERTEX, new Uint8Array(SF.flatMap((FF => {
          let {
            color: LF
          } = FF;
          return [...LF]
        })))),
        HF = UF(GPUBufferUsage.STORAGE, new Float32Array(SF.flatMap((FF => {
          let {
            rect: LF
          } = FF;
          return [...LF]
        })))),
        NF = FF.createBindGroup({
          layout: VF.getBindGroupLayout(0),
          entries: [{
            binding: 0,
            resource: {
              buffer: HF
            }
          }]
        }),
        rF = FF => {
          FF.setPipeline(VF), FF.setBindGroup(0, NF), FF.setVertexBuffer(0, ZF), FF.setVertexBuffer(1, uF), FF.setIndexBuffer(pF, "uint16")
        };
      let AF = null;
      if (LF) {
        const LF = FF.createRenderBundleEncoder({
          colorFormats: [yF],
          sampleCount: 4
        });
        rF(LF), LF.drawIndexedIndirect(UF(GPUBufferUsage.INDIRECT, new Uint32Array([6, lF, 0, 0, 0])), 0), AF = LF.finish()
      }
      const CF = [mF, mF],
        JF = FF.createTexture({
          size: CF,
          format: yF,
          sampleCount: 4,
          usage: GPUTextureUsage.RENDER_ATTACHMENT
        }),
        GF = FF.createTexture({
          size: CF,
          format: yF,
          usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.COPY_SRC
        }),
        eF = FF.createBuffer({
          size: oF * mF,
          usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
        }),
        bF = FF.createCommandEncoder(),
        vF = bF.beginRenderPass({
          colorAttachments: [{
            view: JF.createView(),
            resolveTarget: GF.createView(),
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
      return rF(vF), null === AF ? vF.drawIndexed(6, lF) : (vF.executeBundles([AF]), rF(vF)), vF.drawIndexed(6, 1, 0, 0, lF), vF.end(), bF.copyTextureToBuffer({
        texture: GF
      }, {
        buffer: eF,
        bytesPerRow: oF
      }, CF), FF.queue.submit([bF.finish()]), null !== await FF.popErrorScope() ? "error" : (await eF.mapAsync(GPUMapMode.READ), new Uint8Array(eF.getMappedRange().slice(0)))
    }
    async function xF(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : hF,
        EF = null,
        VF = !1;
      const UF = async () => {
        const yF = await FF.requestAdapter({
          powerPreference: fF.b
        });
        if (null === yF) return "error";
        const UF = await yF.requestDevice();
        if (VF) return UF.destroy(), "timeout";
        EF = UF;
        const ZF = EF.lost.then((() => "error")),
          pF = await Promise.race([YF(EF, LF), ZF]);
        return "error" === pF ? "error" : function(FF) {
          return !(FF.length < oF * mF) && OF.every((LF => {
            let {
              x: yF,
              y: EF,
              color: VF
            } = LF;
            const UF = EF * oF + yF * BF;
            return VF.every(((LF, yF) => Math.abs(FF[UF + yF] - LF) <= zF))
          }))
        }(pF) ? "pass" : "misdraw"
      };
      try {
        return await (0, PF.f)(UF(), yF, `the old Intel draw check didn't settle in ${yF/1e3} s`)
      } catch (pF) {
        return pF instanceof PF.d ? (VF = !0, "timeout") : (console.warn("The old Intel draw check failed.", pF), "error")
      } finally {
        var ZF;
        null === (ZF = EF) || void 0 === ZF || ZF.destroy()
      }
    }
    const TF = "oldIntelDrawCheck";

    function iF() {
      try {
        return new URLSearchParams(window.location.search).has(TF)
      } catch {
        return !1
      }
    }
    async function dF(FF, LF) {
      const yF = navigator.gpu,
        EF = void 0 === yF ? "error" : await xF(yF, LF);
      return FF && (0, gF.A)(EF, LF), (0, gF.e)(EF), console.info(`Old Intel draw check: ${EF}.`), EF
    }
    var FL = yF(41795);
    const LL = "bloxd-webgpuOffAfterLoss",
      yL = "context:webgl",
      EL = "probe:threw";

    function VL(FF) {
      return FF.includes("Web page caused context loss and was blocked")
    }

    function UL() {
      const FF = document.createElement("canvas");
      let LF = "";
      FF.addEventListener("webglcontextcreationerror", (FF => {
        LF = FF.statusMessage
      }));
      try {
        var yF, EF;
        null === (yF = FF.getContext("webgl")) || void 0 === yF || null === (EF = yF.getExtension("WEBGL_lose_context")) || void 0 === EF || EF.loseContext()
      } catch (VF) {
        return String(VF)
      }
      return LF
    }

    function ZL(FF) {
      let LF;
      try {
        LF = FF.getContext("webgl", {
          powerPreference: fF.b
        })
      } catch {
        LF = null
      }
      if (null === LF) return null;
      let yF = null;
      try {
        const FF = LF.getParameter(LF.MAX_TEXTURE_SIZE);
        yF = "number" === typeof FF && FF > 0 ? FF : null
      } catch {
        yF = null
      }
      try {
        var EF;
        null === (EF = LF.getExtension("WEBGL_lose_context")) || void 0 === EF || EF.loseContext()
      } catch {}
      return yF
    }
    const pL = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]),
      uL = "mali_valhall",
      HL = "mali_bifrost",
      NL = "adreno_6",
      rL = new Map([
        ["intel_gen11", "gen11_low_webgl2"],
        ["intel_xe_lp", "n100_webgl2"]
      ]);
    const AL = new Set(["nvidia_pre_turing"]),
      CL = new Set(["intel_gen7_8"]),
      JL = new Set(["intel_gen11"]);

    function GL(FF, LF) {
      return CL.has(LF) || "chrome_os" === FF && JL.has(LF)
    }
    const eL = new Map([
      ["1636", ["gcn-5"]],
      ["1638", ["gcn-5"]],
      ["164c", ["rdna-2", "gcn-5"]],
      ["15e7", ["rdna-2", "gcn-5"]]
    ]);
    const bL = 2,
      vL = new Set(["powervr_rogue"]);

    function QL(FF, LF) {
      if ("chrome_os" !== FF) return !1;
      const yF = LF();
      return null !== yF && vL.has((0, ZF.o)(yF.vendor, yF.renderer))
    }

    function ML(FF) {
      return AL.has(FF)
    }

    function wL(FF, LF, yF) {
      if ("android_qualcomm" === FF && LF === NL && "mobileAndroid" === yF) return "adreno6_webgl2";
      if (!pL.has(FF)) return null;
      if ("android_arm" === FF && LF === HL) return "bifrost_webgl2";
      if ("chromeos_intel" === FF) return "cros_intel_webgl2";
      const EF = "windows_intel_low" === FF ? rL.get(LF) : void 0;
      return void 0 !== EF ? EF : "android_arm" === FF && LF === uL && "mobileAndroid" !== yF ? "webgpu_default" : "webgl_default"
    }

    function aL(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      return kL((() => {
        var yF, EF, VF, pF;
        const uF = null !== (yF = null === (EF = FF.info) || void 0 === EF ? void 0 : EF.vendor) && void 0 !== yF ? yF : "";
        return "windows" === (0, CF.getOperatingSystem)() && "" !== uF && "intel" !== (0, CF.normaliseGpuVendor)(uF) ? null : ((0, CF.seedGpuVendor)(uF), (0, aF.l)() ? "webgl_default" : wL((0, UF.h)(), function(FF, LF, yF) {
          let EF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          return yF !== HL || "" !== FF && !(0, ZF.u)(FF, HL) ? EF && null !== yF && (0, ZF.u)(FF, yF) ? yF : (0, ZF.k)(FF, LF) : HL
        }(uF, null !== (VF = null === (pF = FF.info) || void 0 === pF ? void 0 : pF.architecture) && void 0 !== VF ? VF : "", (0, ZF.w)(), LF), GF.siteUsed))
      }))
    }

    function RL(FF) {
      return kL((() => {
        var LF;
        const yF = function(FF, LF, yF) {
          const EF = LF.architecture.toLowerCase(),
            VF = FF => "" === EF || FF.includes(EF);
          if ("windows" !== FF || "amd" !== (0, CF.normaliseGpuVendor)(LF.vendor) || ![...eL.values()].some(VF)) return !1;
          const ZF = yF(),
            pF = null === ZF ? void 0 : (0, UF.j)(ZF.renderer),
            uF = void 0 === pF ? void 0 : eL.get(pF);
          return void 0 !== uF && VF(uF)
        }(null !== (LF = (0, CF.pageOperatingSystem)()) && void 0 !== LF ? LF : "other", FF, (() => {
          var FF;
          return null !== (FF = (0, fF.h)()) && void 0 !== FF ? FF : (0, fF.u)()
        }));
        if (!yF) return null;
        const VF = JF.e.vega_igpu_webgpu_v1;
        return "vega_webgl2" !== VF && EF.Qb.has(VF) ? "vega_webgl2" : VF
      }))
    }

    function qL() {
      var FF;
      return {
        gpu: null !== (FF = navigator.gpu) && void 0 !== FF ? FF : null,
        webgl2: cF.d,
        webgl1: () => function(FF) {
          let LF, yF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kF.e;
          try {
            LF = FF.getContext("webgl")
          } catch {
            LF = null
          }
          if (null === LF) return [yL];
          const EF = [];
          try {
            for (const VF of yF.extensions) null === LF.getExtension(VF) && EF.push(VF);
            for (const [VF, UF] of Object.entries(yF.limits)) {
              const FF = LF[VF],
                yF = "number" === typeof FF ? LF.getParameter(FF) : null;
              ("number" !== typeof yF || yF < UF) && EF.push(`limit:${VF}`)
            }
            const FF = LF.getShaderPrecisionFormat(LF.VERTEX_SHADER, LF.HIGH_FLOAT);
            (null === FF || FF.precision < yF.vertexHighFloatBits) && EF.push("precision:vertex_high_float")
          } catch {
            EF.push(EL)
          }
          try {
            var VF;
            null === (VF = LF.getExtension("WEBGL_lose_context")) || void 0 === VF || VF.loseContext()
          } catch {}
          return EF
        }(document.createElement("canvas")),
        webgl1First: () => PL((() => QL((0, CF.getOperatingSystem)(), fF.u))),
        offAfterLoss: FF => PL((() => FF ? (0, vF.G)() : pF.b.isWebGpuOffAfterLoss())),
        fewWasmMemories: qF.c,
        firefox148: RF.c,
        winOldChromium: () => wF.l,
        oldIntelDriver: FF => PL((() => (0, QF.f)(FF))),
        intelGen9: FF => PL((() => (0, QF.s)(FF))),
        storeIntelGen9Verdict: FF => {
          bF.g.setItem(QF.G, FF)
        },
        gpuClassWebGlArm: aL,
        storeGpuClassVerdict: FF => {
          bF.g.setItem(QF.F, FF)
        },
        gpuClassOnWebGl: FF => (0, wF.c)(FF),
        webGlDefaultFamily: FF => {
          var LF;
          const yF = (0, ZF.k)(FF.vendor, FF.architecture);
          return GL(null !== (LF = (0, CF.pageOperatingSystem)()) && void 0 !== LF ? LF : "other", yF) || "vega_webgl2" === RL(FF)
        },
        storeWebGlDefaultFamilyVerdict: FF => {
          bF.g.setItem(QF.N, FF);
          const LF = PL((() => {
            const LF = (0, CF.pageOperatingSystem)();
            if ("chrome_os" !== LF && "windows" !== LF) return !1;
            const yF = bF.g.getItem(QF.F);
            if ("windows" === LF && !MF.e.has(yF)) return !1;
            const EF = (0, fF.g)();
            return (0, MF.k)({
              gpuClass: (0, UF.h)(),
              webGpuSettingOn: !0 === bF.g.getItem(VF.Lc),
              classVerdict: yF,
              classVerdictOnWebGl: (0, wF.c)(yF),
              familyVerdictOnWebGl: FF,
              adapterFamily: null === EF ? null : (0, ZF.k)(EF.vendor, EF.architecture)
            })
          }));
          (0, MF.m)(LF)
        },
        vegaWebGpuArm: RL,
        storeOldIntelSeen: gF.b,
        oldIntelDefault: gF.w,
        oldIntelDrawCheck: dF,
        drawsIndirect: (FF, LF) => !0 !== kL((() => LF ? BL(FF) : zL(FF, window.location.search))),
        oldIntelPassDirect: gF.i,
        drawCheckAsked: iF,
        override: () => {
          var FF, LF;
          const yF = XL();
          return fL ??= null !== (FF = null === yF || void 0 === yF ? void 0 : yF.from) && void 0 !== FF ? FF : null, null !== (LF = null === yF || void 0 === yF ? void 0 : yF.asked) && void 0 !== LF ? LF : null
        },
        claimed: () => {
          const FF = nL((0, HF.h)());
          return "webgpu" === FF && (0, aF.l)() ? null : FF
        },
        webGpuSetting: () => {
          if ((0, aF.l)()) return null;
          const FF = bF.g.getItem(VF.Lc);
          return "boolean" === typeof FF ? FF : null
        },
        heldBack: () => wF.e,
        storeHoldbackSpared: FF => {
          bF.g.setItem(QF.C, FF)
        },
        intelGen9OnWebGl: () => wF.i,
        QC: () => PL((() => (0, AF.e)(CF.featureFlags.settings.canUseShaderPacks))),
        windows: () => PL((() => "windows" === (0, CF.getOperatingSystem)())),
        defaultCompatibility: KF.e
      }
    }

    function gL() {
      var FF, LF;
      return null !== (FF = null === (LF = XL(!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0])) || void 0 === LF ? void 0 : LF.asked) && void 0 !== FF ? FF : null
    }
    let fL = null;

    function tL() {
      return fL
    }

    function XL() {
      let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if ((0, uF.o)("render") && "webgl1" === (0, uF.k)("renderer")) return {
        asked: "webgl1",
        from: "debug"
      };
      const LF = [
        ["url", () => new URLSearchParams(window.location.search).get(rF.b)],
        ["key", () => bF.g.getItem(rF.d)],
        ["legacy", () => {
          const LF = localStorage.getItem(LL);
          return null !== LF && FF && localStorage.removeItem(LL), "1" === LF ? "webgl2" : null
        }]
      ];
      for (const [yF, EF] of LF) {
        let FF = null;
        try {
          FF = nL(EF())
        } catch {}
        if (null !== FF) return {
          asked: FF,
          from: yF
        }
      }
      return null
    }

    function kL(FF) {
      try {
        return FF()
      } catch {
        return null
      }
    }

    function PL(FF) {
      try {
        return FF()
      } catch {
        return !1
      }
    }

    function nL(FF) {
      return "lite" === FF ? "webgpu" : "webgl2" === FF || "babylon" === FF ? "webgl" : null
    }

    function IL(FF) {
      return "none" === FF || "compatibility_mode" === FF
    }
    async function DL() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qL();
      const LF = await async function(FF) {
        var LF, yF, EF, VF, UF, pF, uF, HF, NF, rF;
        const AF = cL(FF),
          {
            source: CF
          } = AF,
          JF = !AF.asked,
          GF = "gpu" in AF && AF.heldBack;
        let eF = {};
        const bF = function(FF) {
          let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          return GF && !IL(FF) ? {
            reason: "webgl_holdback",
            adapter: null,
            source: CF
          } : {
            reason: FF,
            adapter: LF,
            source: CF,
            ...eF
          }
        };
        if (!("gpu" in AF)) return bF(AF.refused);
        let vF;
        try {
          vF = await (0, PF.f)((0, tF.n)(AF.gpu, {
            compatibility: KL(FF, AF)
          }), Gy, `requestAdapter didn't settle in ${Gy/1e3} s`)
        } catch {
          return bF("adapter_error")
        }
        if ("string" === typeof vF) return bF(vF);
        const {
          adapter: QF,
          compatibility: MF
        } = vF;
        MF && (eF = {
          featureLevel: "compatibility"
        });
        const wF = (0, tF.e)(QF);
        if ((0, tF.i)(QF)) return bF("software_adapter", wF);
        const aF = FF.windows() && ML((0, ZF.k)(wF.vendor, wF.architecture));
        if (FF.storeHoldbackSpared(aF), GF && !aF) return bF("webgl_holdback");
        const RF = FF.intelGen9(QF);
        FF.storeIntelGen9Verdict(RF);
        const qF = RF ? null : FF.gpuClassWebGlArm(QF, MF);
        FF.storeGpuClassVerdict(null !== qF && void 0 !== qF && qF);
        const fF = FF.webGlDefaultFamily(wF);
        FF.storeWebGlDefaultFamilyVerdict(fF);
        const XF = FF.oldIntelDriver(QF);
        null === (LF = FF.storeOldIntelSeen) || void 0 === LF || LF.call(FF, XF);
        const kF = JF && XF ? null !== (yF = null === (EF = FF.oldIntelDefault) || void 0 === EF ? void 0 : EF.call(FF)) && void 0 !== yF ? yF : "webgl2" : null,
          nF = null === kF ? null : (0, gF.m)(kF);
        if (null !== nF) return bF(nF, wF);
        const IF = bF(null !== (VF = WL(CF, {
            intelGen9: RF,
            webGlArm: qF,
            webGlDefaultFamily: fF
          }, FF)) && void 0 !== VF ? VF : MF ? "compatibility_mode" : "none", wF),
          DF = IL(IF.reason),
          WF = DF && null !== (UF = null === (pF = FF.vegaWebGpuArm) || void 0 === pF ? void 0 : pF.call(FF, wF)) && void 0 !== UF ? UF : null,
          KF = null === WF || "vega_webgl2" === WF ? IF : {
            ...IF,
            vegaArm: WF
          },
          cF = {
            backend: "webgpu",
            ...KF
          },
          mF = !DF || "check" !== kF && "passed" !== kF ? null : null === (uF = null === (HF = FF.drawsIndirect) || void 0 === HF ? void 0 : HF.call(FF, cF, !0)) || void 0 === uF || uF,
          hF = "passed" === kF && !0 === mF && !0 === (null === (NF = FF.oldIntelPassDirect) || void 0 === NF ? void 0 : NF.call(FF)),
          zF = DF && ("check" === kF || hF);
        if (DF && (zF || !0 === (null === (rF = FF.drawCheckAsked) || void 0 === rF ? void 0 : rF.call(FF)))) {
          var BF, oF, sF, SF;
          const LF = null === (BF = zF ? mF : null === (oF = FF.drawsIndirect) || void 0 === oF ? void 0 : oF.call(FF, cF, !1)) || void 0 === BF || BF;
          if ("pass" !== (null !== (sF = await (null === (SF = FF.oldIntelDrawCheck) || void 0 === SF ? void 0 : SF.call(FF, zF, LF))) && void 0 !== sF ? sF : "error")) return bF("old_intel_selftest", wF)
        }
        return KF
      }(FF).finally(gF.x);
      if (IL(LF.reason)) return {
        backend: "webgpu",
        ...LF
      };
      const yF = "webgl1" === FF.override(),
        EF = "not_requested" === LF.reason && ("override" === LF.source || "claim" === LF.source),
        VF = !yF && !EF && FF.webgl1First();
      if (!yF && !VF && FF.webgl2()) return {
        backend: "webgl",
        ...LF
      };
      const UF = FF.webgl1();
      return 0 === UF.length ? {
        backend: "webgl1",
        ...LF
      } : VF && FF.webgl2() ? {
        backend: "webgl",
        ...LF
      } : {
        missing: UF
      }
    }

    function WL(FF, LF, yF) {
      let {
        intelGen9: EF,
        webGlArm: VF,
        webGlDefaultFamily: UF
      } = LF;
      return "default" !== FF ? null : EF && yF.intelGen9OnWebGl() ? "intel_gen9" : null !== VF && yF.gpuClassOnWebGl(VF) ? "gpu_class_webgl" : UF ? "gpu_wasm_arm" : null
    }

    function KL(FF, LF) {
      let {
        source: yF
      } = LF;
      return "pack" === yF || "claim" === yF ? void 0 : (0, KF.i)(yF, FF.defaultCompatibility)
    }

    function cL(FF) {
      const LF = FF.override(),
        yF = FF.webGpuSetting(),
        EF = null === LF && !0 !== yF && FF.QC(),
        VF = null !== LF || null !== yF || EF ? null : FF.claimed(),
        UF = null !== LF ? "override" : !0 === yF ? "setting" : EF ? "pack" : !1 === yF ? "setting" : null !== VF ? "claim" : "default",
        ZF = function(FF) {
          return "override" === FF || "setting" === FF
        }(UF);
      if ("webgl" === LF || "webgl1" === LF || "webgl" === VF || "setting" === UF && !1 === yF) return {
        source: UF,
        asked: ZF,
        refused: "not_requested"
      };
      if (!FF.gpu) return {
        source: UF,
        asked: ZF,
        refused: "no_webgpu_api"
      };
      const pF = "default" === UF && FF.heldBack();
      if (pF && !FF.windows()) return {
        source: UF,
        asked: ZF,
        refused: "webgl_holdback"
      };
      const uF = ZF ? null : function(FF, LF) {
        if (FF.offAfterLoss("pack" === LF)) return "off_after_loss";
        if (FF.fewWasmMemories()) return "few_wasm_memories";
        if (FF.firefox148()) return "firefox_148";
        return "default" === LF && FF.winOldChromium() ? "win_old_chromium" : null
      }(FF, UF);
      return null !== uF ? {
        source: UF,
        asked: ZF,
        refused: pF ? "webgl_holdback" : uF
      } : {
        source: UF,
        asked: ZF,
        heldBack: pF,
        gpu: FF.gpu
      }
    }
    let mL = !1;
    async function hL(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qL();
      if (null === FF) return null;
      const yF = await DL(LF);
      return mL = !("missing" in yF) && "webgpu" === yF.backend && "claim" === yF.source, "missing" in yF ? yF : {
        ...yF,
        load: FF[yF.backend]
      }
    }

    function zL(FF, LF, yF) {
      var EF;
      return "webgpu" === FF.backend && (null !== (EF = Ey(FF, LF, "indirectDraws", "off", "on")) && void 0 !== EF ? EF : BL(FF, yF))
    }

    function BL(FF, LF) {
      return "vega_webgpu_no_indirect" === FF.vegaArm || (!(null === FF.adapter || !(0, QF.x)(FF.adapter, LF) || "gen9_no_indirect" !== JF.e.intel_gen9_indirect_v1) || (!(null === FF.adapter || !(0, QF.u)(FF.adapter, LF)) || null))
    }
    async function oL(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : qL().gpu,
        EF = arguments.length > 3 ? arguments[3] : void 0;
      const VF = zL(FF, LF, EF);
      if (null !== VF) return VF;
      if (null === yF) return !1;
      try {
        var UF;
        const FF = await (0, PF.f)(yF.requestAdapter({
          powerPreference: "low-power"
        }).then((async FF => (null !== FF && await (0, tF.h)(FF), FF))), Gy, `the low-power requestAdapter didn't settle in ${Gy/1e3} s`);
        return (0, QF.u)(null !== (UF = null === FF || void 0 === FF ? void 0 : FF.info) && void 0 !== UF ? UF : {}, EF)
      } catch (ZF) {
        return ZF instanceof PF.d
      }
    }

    function sL(FF, LF, yF) {
      let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, CF.pageOperatingSystem)();
      if ("webgpu" !== FF.backend) return !1;
      const VF = Ey(FF, LF, "terrainFetch", "texture", "storage");
      return null !== VF ? VF : null !== FF.adapter && ((0, QF.n)(FF.adapter, yF) || (0, QF.m)(FF.adapter, EF))
    }

    function SL(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, CF.pageOperatingSystem)();
      if ("webgpu" !== FF.backend) return !1;
      const EF = Ey(FF, LF, "terrainSlots", "offset", "instance");
      return null !== EF ? EF : null !== FF.adapter && null !== yF && (0, QF.j)(FF.adapter, yF)
    }

    function lL(FF, LF) {
      if ("webgpu" !== FF.backend) return !1;
      const yF = Ey(FF, LF, "skyOrder", "early", "last");
      return null !== yF ? yF : null !== FF.adapter && (0, ZF.k)(FF.adapter.vendor, FF.adapter.architecture) === uL
    }
    const OL = new Set(["android", "chrome_os", "linux"]);

    function jL(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, CF.pageOperatingSystem)();
      if ("webgpu" !== FF.backend) return !1;
      const EF = Ey(FF, LF, "uploadCopies", "off", "on");
      return null !== EF ? EF : !("compatibility_mode" !== FF.reason || null === yF || !OL.has(yF)) || null !== FF.adapter && "powervr_rogue" === (0, ZF.k)(FF.adapter.vendor, FF.adapter.architecture)
    }

    function YL(FF, LF, yF) {
      if ("webgpu" !== FF.backend) return !1;
      const EF = Ey(FF, LF, "sceneDepth", "off", "on");
      return null !== EF ? EF : null !== FF.adapter && (0, QF.o)(FF.adapter, yF)
    }

    function xL(FF, LF) {
      return "webgl" === FF.backend || "webgl1" === FF.backend ? Ey(FF, LF, "instancedTerrain", "1", "0") : null
    }

    function TL(FF, LF, yF) {
      var EF;
      return "webgl" !== FF.backend ? null : null !== (EF = Ey(FF, LF, "lifeformFold", "1", "0")) && void 0 !== EF ? EF : !yF && null
    }

    function iL(FF, LF) {
      if ("webgl" === FF.backend) {
        var yF;
        const EF = !0 === Ey(FF, LF, "glFenceTrim", "on", "off"),
          VF = !0 === Ey(FF, LF, "constantArrays", "on", "off"),
          UF = null !== (yF = Ey(FF, LF, "particleRecords", "inst", "tex")) && void 0 !== yF ? yF : "inst" === JF.e.infernal_records_inst_v1;
        return (EF ? WF.f : 0) | (VF ? WF.e : 0) | (UF ? WF.k : 0)
      }
      if ("webgpu" === FF.backend) {
        return (!0 === Ey(FF, LF, "gpuWorkDoneTrim", "on", "off") ? WF.g : 0) | ("vega_webgpu_pacing" === FF.vegaArm ? WF.o : 0)
      }
      return 0
    }

    function dL(FF, LF) {
      if ("webgl1" !== FF.backend) return 0;
      const yF = Ey(FF, LF, "slowLinks", "on", "off");
      return null === yF ? 0 : yF ? WF.s : WF.p
    }

    function Fy(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, CF.pageOperatingSystem)();
      if ("webgl" !== FF.backend) return 0;
      const EF = Ey(FF, LF, "vaoPool", "1", "0");
      if (!(null !== EF && void 0 !== EF ? EF : "ios" === yF)) return 0;
      const VF = !0 === Ey(FF, LF, "vaoPoolSize", "256", "64");
      return WF.A | (VF ? WF.w : 0)
    }

    function Ly(FF, LF) {
      return "webgpu" !== FF.backend || LF && (null === FF.adapter || !(0, vF.J)(FF.adapter))
    }

    function yy(FF, LF, yF, EF) {
      const VF = new URLSearchParams(LF).get(yF),
        UF = null !== VF && void 0 !== VF ? VF : null === FF ? null : (0, HF.e)(yF);
      return null !== UF && EF(UF) ? (mL ||= null === VF && "webgpu" === (null === FF || void 0 === FF ? void 0 : FF.backend), UF) : null
    }

    function Ey(FF, LF, yF, EF, VF) {
      const UF = yy(FF, LF, yF, (FF => FF === EF || FF === VF));
      return null === UF ? null : UF === EF
    }

    function Vy(FF) {
      return null !== FF && "missing" in FF
    }

    function Uy(FF) {
      return 1 === FF.missing.length && FF.missing[0] === yL
    }

    function Zy(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !Hy(),
        yF = arguments.length > 2 ? arguments[2] : void 0;
      return LF ? function(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pF.b,
          yF = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const EF = "start_failed" === FF || "pipeline_failed" === FF,
            VF = (0, FL.h)(FF, yF),
            UF = LF.turnOffWebGpuAfterDeviceLoss(EF ? "visible" : (0, vF.m)((0, eF.g)()), EF, VF);
          return mL && (0, HF.t)("webgpuLoss"), LF.isWebGpuOffAfterLoss() && "webgpu" === nL(bF.g.getItem(rF.d)) && bF.g.removeItem(rF.d), (0, uF.o)("webgpuloss") && (0, NF.c)((LF => {
            var yF;
            LF.noteWebGpuLoss("wasm", UF ? FF : `${FF}, which storage didn't keep`, null !== (yF = VF.message) && void 0 !== yF ? yF : null)
          })), UF
        } catch {
          return !1
        }
      }(FF, pF.b, yF) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
    }
    const py = "framePacing";

    function uy(FF, LF) {
      const yF = yy("webgpu" === (null === LF || void 0 === LF ? void 0 : LF.backend) ? LF : null, FF, py, (FF => /^\d{1,9}$/.test(FF)));
      return null !== yF ? Number(yF) : "webgpu" === (null === LF || void 0 === LF ? void 0 : LF.backend) && "vega_webgpu_pacing" === LF.vegaArm ? bL : void 0
    }

    function Hy() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
      try {
        return "webgpu" === nL(new URLSearchParams(FF).get(rF.b))
      } catch {
        return !1
      }
    }

    function Ny(FF) {
      return !!ry(FF) || FF instanceof Error && !(FF instanceof WebAssembly.RuntimeError) && FF.message.startsWith(`${XF.w.RenderSurfaceUnusable}:`)
    }

    function ry(FF) {
      const {
        name: LF,
        message: yF
      } = null !== FF && void 0 !== FF ? FF : {};
      return "InvalidStateError" === LF && "string" === typeof yF && yF.startsWith("GPUDevice.")
    }

    function Ay(FF) {
      const LF = FF;
      return "function" === typeof LF.N_ && "function" === typeof LF.J_ ? LF : null
    }

    function Cy(FF) {
      return "function" === typeof FF.lC ? FF : null
    }
    const Jy = "openRenderer";
    const Gy = 5e3,
      ey = 15e3;
    async function by(FF, LF, yF, EF, VF, UF) {
      const ZF = () => (0, PF.f)(function(FF, LF, yF, EF, VF, UF) {
          const ZF = (0, nF.g)(FF, LF, (() => FF.lC(yF, EF, VF, UF.indirectHangs, UF.storagePullBreaks, UF.splitPassBreaks, UF.earlySky, UF.instancedTerrain, UF.cellLight, UF.framesAhead, UF.webGpuRestores, UF.bufferCopiesCrash, UF.khrWarmLinks, UF.heldFrames, UF.lifeformFold, UF.underwaterTwins, UF.khrWarmGate, UF.iosWebKit15, UF.firstInstanceBreaks, UF.ios15SerialLinks))),
            {
              firstVertex: pF
            } = UF;
          return void 0 === pF ? ZF : ZF.then((FF => ((0, DF.e)(yF, pF), FF)))
        }(FF, LF, yF, EF, VF, UF), ey, `${XF.w.RenderSurfaceUnusable}: the renderer didn't open in ${ey/1e3} s`, Qy),
        pF = new IF.e(yF);
      try {
        return await ZF()
      } catch (uF) {
        if (!(0, IF.f)(uF)) throw uF;
        const FF = await pF.waitForRestore();
        if ("restored" !== FF) throw uF.message += "not_restored" === FF ? `; not restored in ${IF.d/1e3} s` : "; no loss event", uF;
        return console.info("[bloxd-wasm-client] the WebGL context was handed over lost and the browser restored it: opening again"), await ZF()
      } finally {
        pF.stop()
      }
    }
    async function vy(FF, LF, yF, EF, VF, UF) {
      if ("function" !== typeof FF.hFF) throw new Error("this core has no set_renderer");
      const ZF = await by(LF, Jy, yF, VF, EF, UF);
      try {
        FF.hFF(ZF)
      } catch (pF) {
        throw Qy(ZF), pF
      }
    }

    function Qy(FF) {
      try {
        FF.free()
      } catch {}
    }
  },
  41755: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => EF
    });
    const EF = {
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
  41797: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => GF,
      h: () => bF,
      k: () => pF
    });
    var EF = yF(7578),
      VF = yF(5826),
      UF = yF(1017),
      ZF = yF(5848);

    function pF() {
      return (0, VF.j)() || (0, ZF.shaderPackPresetV2ArmLowAppliesOnGl)() || (0, UF.e)() ? "low" : "classic"
    }
    const uF = {
        classic: 0,
        low: 1
      },
      HF = 0,
      NF = 1,
      rF = 2,
      AF = 3,
      CF = {
        [NF]: "another build's",
        [rF]: "altered",
        [AF]: "not a look's file"
      },
      JF = {};

    function GF(FF) {
      const LF = JF[FF] ??= ("low" === FF ? yF.e(46).then((() => yF.t(45333, 17))) : yF.e(45).then((() => yF.t(45342, 17)))).then((FF => {
        let {
          default: LF
        } = FF;
        return LF
      }));
      return LF.catch((() => {
        JF[FF] === LF && delete JF[FF]
      })), LF
    }
    class eF {
      constructor(FF) {
        this.module = FF, this.loading = {}
      }
      lG() {
        return this.module.lG()
      }
      loaded(FF) {
        return this.module.fLF(uF[FF])
      }
      ensure(FF) {
        if (this.loaded(FF)) return Promise.resolve();
        const LF = this.loading[FF] ??= GF(FF).then((LF => {
          var yF;
          const VF = this.module.tLF(uF[FF], LF);
          if (VF !== HF) throw VF === rF && (0, EF.p)("bloxd_wasm_webgl", "optional"), new Error(`WebGL2's ${FF} look's file was refused (${null!==(yF=CF[VF])&&void 0!==yF?yF:VF})`)
        }));
        return LF.catch((() => {
          this.loading[FF] === LF && delete this.loading[FF]
        })), LF
      }
    }

    function bF(FF) {
      const LF = FF;
      return "function" !== typeof LF.tLF || "function" !== typeof LF.fLF ? null : new eF(LF)
    }
  },
  41771: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => EF,
      e: () => ZF,
      f: () => VF,
      i: () => UF
    });
    const EF = 1e4;

    function VF(FF) {
      return FF instanceof Error && /GPU device creation failed: the WebGL[12]? context is lost/.test(FF.message)
    }

    function UF(FF) {
      return FF instanceof Error && /^\d+: (GPU device creation failed: the WebGL[12]? context is lost|no GPU adapter: the browser has no WebGL[12]? \(a new canvas has one\))/.test(FF.message)
    }
    class ZF {
      constructor(FF) {
        var LF, yF;
        this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = FF => {
          var LF;
          FF.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (LF = this.wake) || void 0 === LF || LF.call(this)
        }, this.onRestored = () => {
          var FF;
          this.restoredSeen = !0, null === (FF = this.wake) || void 0 === FF || FF.call(this)
        };
        const EF = FF;
        this.target = "function" === typeof(null === EF || void 0 === EF ? void 0 : EF.addEventListener) && "function" === typeof EF.removeEventListener ? EF : null, null === (LF = this.target) || void 0 === LF || LF.addEventListener("webglcontextlost", this.onLost), null === (yF = this.target) || void 0 === yF || yF.addEventListener("webglcontextrestored", this.onRestored)
      }
      waitForRestore() {
        if (null === this.target) return Promise.resolve("no_loss_event");
        const FF = Date.now();
        return new Promise((LF => {
          let yF = null;
          const VF = FF => {
              this.wake = null, null !== yF && clearTimeout(yF), LF(FF)
            },
            UF = () => {
              if (this.restoredSeen) return void VF("restored");
              null !== yF && clearTimeout(yF);
              const LF = Date.now() - FF,
                ZF = this.lossSeen ? EF : 1e3;
              LF >= ZF ? VF(this.lossSeen ? "not_restored" : "no_loss_event") : yF = setTimeout(UF, ZF - LF)
            };
          this.wake = UF, UF()
        }))
      }
      stop() {
        var FF, LF;
        this.wake = null, null === (FF = this.target) || void 0 === FF || FF.removeEventListener("webglcontextlost", this.onLost), null === (LF = this.target) || void 0 === LF || LF.removeEventListener("webglcontextrestored", this.onRestored)
      }
    }
  },
  41783: (FF, LF, yF) => {
    yF.d(LF, {
      A: () => rF,
      E: () => vF,
      G: () => bF,
      e: () => NF,
      f: () => uF,
      g: () => HF,
      k: () => JF,
      o: () => CF,
      p: () => eF,
      s: () => GF,
      w: () => AF
    });
    var EF = yF(761),
      VF = yF(104);
    const UF = 1,
      ZF = 2,
      pF = 3,
      uF = 4,
      HF = 8,
      NF = 16,
      rF = 32,
      AF = 64,
      CF = 128,
      JF = 512,
      GF = 256,
      eF = 1024;

    function bF(FF, LF) {
      return 0 === LF ? FF : (null !== FF && void 0 !== FF ? FF : 0) | LF
    }

    function vF(FF) {
      var LF;
      const yF = (0, VF.pageOperatingSystem)();
      return null !== (LF = function(FF, LF, yF, EF) {
        if ("android" === LF && !yF) return "flush" === EF ? "webgl" === FF ? UF : void 0 : "pause_compiles" !== EF || "webgl" !== FF && "webgpu" !== FF ? void 0 : ZF
      }(FF, yF, (0, VF.isMobileApp)(), EF.e.android_held_frames_v1)) && void 0 !== LF ? LF : function(FF, LF, yF) {
        return "windows" !== LF || "webgl" !== FF && "webgpu" !== FF || "capped" !== yF ? void 0 : pF
      }(FF, yF, EF.e.cpu_warm_links_v1)
    }
  },
  41740: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => pL,
      c: () => FL,
      f: () => CL,
      j: () => TF,
      m: () => GL,
      q: () => rL,
      t: () => xF,
      w: () => dF,
      x: () => jF,
      A: () => EL,
      D: () => UL,
      H: () => aL,
      J: () => wL,
      N: () => NL,
      P: () => LL,
      T: () => uL,
      X: () => qL,
      Y: () => RL,
      Z: () => HL,
      $: () => eL,
      ab: () => AL,
      db: () => ZL,
      hb: () => gL
    });
    var EF = yF(144),
      VF = yF(15),
      UF = yF(6538),
      ZF = yF(104),
      pF = yF(747),
      uF = yF(5905),
      HF = yF(2491),
      NF = yF(967),
      rF = yF(965),
      AF = yF(36),
      CF = yF(2486),
      JF = yF(952),
      GF = yF(41748),
      eF = yF(41797),
      bF = yF(41780),
      vF = yF(41806),
      QF = yF(41783),
      MF = yF(761),
      wF = yF(41831);
    const aF = 1,
      RF = new Set(["intel_gen7_8", "intel_gen9"]),
      qF = new Set(["intel_gen11", "intel_xe_lp", "other_intel"]),
      gF = RF;

    function fF(FF) {
      return function(FF, LF, yF, EF) {
        if ("webgl" !== FF || "windows" !== LF) return;
        const VF = EF();
        return null !== VF && (RF.has(VF) || qF.has(VF) && "capped" === yF) ? aF : void 0
      }(FF.backend, (0, ZF.pageOperatingSystem)(), MF.e.khr_warm_links_v1, (() => (0, wF.c)(FF)))
    }

    function tF(FF) {
      return function(FF, LF, yF) {
        if ("android" === LF) return !1;
        if ("webgl" !== FF || "windows" !== LF) return;
        const EF = yF();
        return (null === EF || !gF.has(EF)) && void 0
      }(FF.backend, (0, ZF.pageOperatingSystem)(), (() => (0, wF.c)(FF)))
    }
    var XF = yF(41837),
      kF = (yF(41885), yF(42013)),
      PF = yF(905),
      nF = yF(909),
      IF = yF(784),
      DF = yF(838);
    const WF = new Set(["windows", "macos", "chrome_os"]);

    function KF() {
      const FF = (0, ZF.getOperatingSystem)();
      if ((0, ZF.isWebKit)()) return {
        vendor: "apple",
        family: "apple",
        gpuClass: "ios" === FF ? "ios" : "other",
        os: FF
      };
      if (!(0, ZF.isBlink)() || !WF.has(FF)) return null;
      const LF = (0, pF.p)();
      if (!LF || "none" !== (0, DF.c)(LF)) return null;
      const yF = (0, nF.o)(LF.vendor, LF.renderer),
        EF = (0, PF.n)("");
      return "unknown" === yF || "other" === yF || null === EF ? null : {
        vendor: (0, ZF.normaliseGpuVendor)(LF.vendor),
        family: yF,
        gpuClass: EF,
        os: FF
      }
    }

    function cF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          ...(0, GF.o)(),
          override: () => (0, GF.bb)(!1)
        },
        LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KF;
      try {
        const yF = LF();
        if (null === yF) return !1;
        const EF = (0, GF.Xb)(FF);
        if (!("gpu" in EF) || EF.heldBack && (!FF.windows() || !(0, GF.D)(yF.family))) return !1;
        if ("windows" === yF.os && "qualcomm" === yF.vendor && void 0 === (0, GF.s)(FF, EF)) return !1;
        const VF = "windows" === yF.os && "intel_gen9" === yF.family,
          UF = {
            intelGen9: VF,
            webGlArm: VF ? null : (0, GF.A)(yF.gpuClass, yF.family, IF.siteUsed),
            webGlDefaultFamily: (0, GF.Pb)(yF.os, yF.family)
          };
        return null === (0, GF.v)(EF.source, UF, FF)
      } catch (yF) {
        return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", yF), !1
      }
    }
    var mF = yF(41865),
      hF = yF(2266),
      zF = yF(979);

    function BF(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      switch (FF) {
        case "override":
          return `override:${null!==LF&&void 0!==LF?LF:"unknown"}`;
        case "setting":
          return `setting:${(0,zF.k)(!1,yF)}`;
        case "claim":
          return "claim:diag";
        case "pack":
        case "default":
          return FF;
        default:
          return FF
      }
    }
    var oF = yF(41789);
    const sF = "wasmJoinBuild";
    let SF = null,
      lF = null,
      OF = null;

    function jF(FF) {
      OF = FF
    }
    let YF = !1;

    function xF() {
      YF = !0
    }

    function TF() {
      return YF
    }
    let iF = !1;

    function dF() {
      iF = !0
    }

    function FL() {
      return iF
    }

    function LL() {
      return OF
    }
    let yL = null;

    function EL(FF) {
      yL = FF, (0, NF.e)(FF), CF.d.noteOpened()
    }
    const VL = "wasmClientRenderLost";

    function UL() {
      AF.j.setItem(VL, !0)
    }

    function ZL() {
      return !0 === AF.j.getItem(VL)
    }

    function pL() {
      yL = null
    }

    function uL() {
      return yL
    }

    function HL() {
      if (null === SF) {
        AF.g.removeItem("wasmLastPick"), AF.g.removeItem("wasmGuessVerdict");
        try {
          localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
        } catch {}(0, NF.h)(), SF = (0, JF.g)().then((() => (0, GF.V)(XF.f))).then((FF => (CF.d.notePick(FF, (0, ZF.pageOperatingSystem)()), function(FF) {
          if (null !== FF && !("missing" in FF) && "not_requested" === FF.reason) try {
            (0, hF.d)({
              id: "device.webgpu_not_requested",
              value: BF(FF.source, (0, GF.Z)())
            })
          } catch (LF) {
            console.error("Failed to report device.webgpu_not_requested", LF)
          }
        }(FF), yF.e(353).then((() => yF(45324))).then((FF => {
          let {
            scheduleWebGpuOffReset: LF
          } = FF;
          LF()
        }), (FF => {
          console.warn("The WebGPU setting's off reset didn't load", FF)
        })), null === FF || (0, GF.L)(FF) || (lF = kF.b[FF.backend], VF.b.followGameGpu("webgpu" === FF.backend ? FF.adapter : null), "webgpu" === FF.backend && (0, mF.e)()), FF)))
      }
      return SF
    }

    function NL() {
      return lF
    }

    function rL(FF) {
      return FF ? FF.load() : Promise.resolve().then((function() {
        var FF = new Error("Cannot find module '@bloxd/wasm/client'");
        throw FF.code = "MODULE_NOT_FOUND", FF
      })).then((FF => FF.bloxdWasmClient))
    }

    function AL(FF) {
      AF.g.setItem(sF, FF)
    }

    function CL() {
      return null !== AF.g.getItem(sF)
    }

    function JL(FF, LF) {
      const yF = AF.g.getItem(sF);
      return null === yF ? function(FF) {
        if (!1 === (0, pF.o)()) return "webgl1";
        if (void 0 !== (0, EF.b)(FF, "webgpu") && cF()) return "webgpu";
        return function() {
          try {
            return (0, GF.Tb)((0, ZF.getOperatingSystem)(), pF.h)
          } catch (FF) {
            return console.warn("[bloxd-wasm-client] the WebGL1 guess failed: guessing WebGL2", FF), !1
          }
        }() ? "webgl1" : "webgl"
      }(FF) : "none" === yF ? null : "string" === typeof yF && void 0 !== (0, EF.b)(FF, yF) ? yF : (LF && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(yF)}, is none of this client's: guessing WebGL2's`), "webgl")
    }
    async function GL() {
      if (null === XF.f) return rL(null);
      const FF = JL(XF.f, !0);
      return "webgl" === FF && (0, eF.d)((0, eF.k)()).catch((() => {})), null === FF ? null : XF.f[FF]()
    }

    function eL() {
      if (null !== SF || null === XF.f) return;
      const FF = JL(XF.f, !1);
      ("webgl" === FF || "webgpu" === FF && (0, pF.l)()) && (0, oF.b)()
    }
    let bL = null,
      vL = null,
      QL = null,
      ML = null;

    function wL() {
      return bL ??= HL().then((async FF => {
        const LF = null !== FF && !(0, GF.L)(FF),
          yF = LF ? fF(FF) : void 0,
          EF = LF && (0, HF.d)(),
          VF = {
            indirectHangs: LF && await (0, GF.kb)(FF, window.location.search),
            storagePullBreaks: LF && (0, GF.Ab)(FF, window.location.search),
            firstInstanceBreaks: LF && (0, GF.ib)(FF, window.location.search),
            splitPassBreaks: LF && (0, GF.zb)(FF, window.location.search),
            earlySky: LF && (0, GF.gb)(FF, window.location.search),
            instancedTerrain: LF ? (0, GF.ob)(FF, window.location.search) : null,
            cellLight: LF && await (0, UF.h)("cellLight"),
            framesAhead: (0, GF.w)(window.location.search, LF ? FF : null),
            webGpuRestores: !LF || (0, GF.Hb)(FF, (0, vF.c)()),
            bufferCopiesCrash: LF && (0, GF.db)(FF, window.location.search),
            firstVertex: LF ? (0, bF.h)(FF.backend, window.location.search) : void 0,
            khrWarmLinks: yF,
            khrWarmGate: (ZF = yF, function(FF, LF) {
              return (void 0 === FF || "gate_off" !== LF) && void 0
            }(ZF, MF.e.khr_warm_gate_v1)),
            underwaterTwins: LF ? tF(FF) : void 0,
            heldFrames: LF ? (0, QF.G)((0, QF.E)(FF.backend), (0, GF.tb)(FF, window.location.search) | (0, GF.Eb)(FF, window.location.search) | (0, GF.vb)(FF, window.location.search)) : void 0,
            lifeformFold: LF ? (0, GF.rb)(FF, window.location.search, EF) : null,
            iosWebKit15: LF ? EF : void 0,
            ios15SerialLinks: EF ? (0, uF.f)() : void 0
          };
        var ZF;
        return vL = VF.indirectHangs, QL = !VF.webGpuRestores, ML = LF && "webgpu" === FF.backend && null !== FF.adapter && (0, rF.J)(FF.adapter), VF
      })), bL
    }

    function aL() {
      return vL
    }

    function RL() {
      return QL
    }

    function qL() {
      return ML
    }
    async function gL() {
      const FF = null === SF ? null : await SF;
      return null !== FF && (0, GF.L)(FF) && (SF = null, bL = null, vL = null, QL = null), HL()
    }
  },
  41780: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => pF,
      h: () => UF
    });
    var EF = yF(909);
    const VF = "provokingVertex";

    function UF(FF, LF) {
      if ("webgl" !== FF) return;
      const yF = new URLSearchParams(LF).get(VF);
      return "first" === yF || "last" !== yF && null
    }
    const ZF = new WeakSet;

    function pF(FF, LF) {
      var yF, VF;
      let UF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (yF = null === (VF = globalThis.navigator) || void 0 === VF ? void 0 : VF.userAgent) && void 0 !== yF ? yF : "";
      try {
        !1 === LF || ZF.has(FF) || (ZF.add(FF), FF.addEventListener("webglcontextrestored", (() => {
          pF(FF, LF, UF)
        })));
        const yF = FF.getContext("webgl2");
        if (null === yF || yF.isContextLost()) return !1;
        if (!(null !== LF && void 0 !== LF ? LF : function(FF, LF) {
            var yF, VF;
            const UF = FF.getExtension("WEBGL_debug_renderer_info");
            if (null === UF) return !1;
            return function(FF, LF, yF) {
              return yF.includes("Windows") && "adreno_6" === (0, EF.o)(FF, LF)
            }(String(null !== (yF = FF.getParameter(UF.UNMASKED_VENDOR_WEBGL)) && void 0 !== yF ? yF : ""), String(null !== (VF = FF.getParameter(UF.UNMASKED_RENDERER_WEBGL)) && void 0 !== VF ? VF : ""), LF)
          }(yF, UF))) return !1;
        const VF = yF.getExtension("WEBGL_provoking_vertex");
        return null !== VF && (VF.provokingVertexWEBGL(VF.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
      } catch (uF) {
        return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", uF), !1
      }
    }
  },
  41795: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => HF,
      f: () => pF,
      h: () => NF,
      i: () => ZF
    });
    var EF = yF(970),
      VF = yF(976);
    let UF;

    function ZF(FF) {
      var LF;
      const yF = UF;
      return UF = void 0, null !== (LF = uF(FF)) && void 0 !== LF ? LF : yF
    }

    function pF(FF) {
      let LF;
      try {
        LF = uF(FF), void 0 !== LF && (UF = LF, (0, VF.g)((0, EF.s)(LF.reason, LF.message)))
      } catch (yF) {
        console.warn("Couldn't keep the WebGPU loss's cause", yF)
      }
      return LF
    }

    function uF(FF) {
      var LF;
      const yF = null === FF || void 0 === FF || null === (LF = FF.m_) || void 0 === LF ? void 0 : LF.call(FF),
        EF = null === FF || void 0 === FF ? void 0 : FF.P_();
      if (void 0 === EF) return;
      const VF = new Error(EF);
      return void 0 !== yF && (VF.reason = yF), VF
    }

    function HF(FF) {
      return FF instanceof Error ? FF : void 0
    }

    function NF(FF, LF) {
      return "lost" !== FF && "frames_refused" !== FF ? {} : (0, EF.s)("frames_refused" === FF ? FF : null === LF || void 0 === LF ? void 0 : LF.reason, null === LF || void 0 === LF ? void 0 : LF.message)
    }
  },
  41837: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => ZF,
      f: () => UF
    });
    var EF = yF(41842);
    const VF = new WeakSet;
    const UF = {
        webgpu: async () => (function() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
          if (void 0 === FF || VF.has(FF.prototype)) return;
          VF.add(FF.prototype);
          const LF = FF.prototype.requestDevice;
          FF.prototype.requestDevice = function(FF) {
            var yF;
            const VF = null !== (yF = null === FF || void 0 === FF ? void 0 : FF.requiredLimits) && void 0 !== yF ? yF : {},
              UF = Object.keys(VF).filter((FF => !(FF in this.limits)));
            if (0 === UF.length) return LF.call(this, FF);
            const ZF = Object.fromEntries(Object.entries(VF).filter((FF => {
              let [LF] = FF;
              return LF in this.limits
            })));
            return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${UF.join(", ")}`), (0, EF.reportDroppedRequiredLimits)(UF), LF.call(this, {
              ...FF,
              requiredLimits: ZF
            })
          }
        }(), (await yF.e(7).then((() => yF(45349)))).bloxdWasmWebgpu),
        webgl: async () => (await yF.e(5).then((() => yF(45359)))).bloxdWasmWebgl,
        webgl1: async () => (await yF.e(6).then((() => yF(45366)))).bloxdWasmWebgl1
      },
      ZF = async () => (await yF.e(4).then((() => yF(45374)))).compileAnimationPackInWasm
  },
  41831: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => HF
    });
    var EF = yF(909),
      VF = yF(104),
      UF = yF(747);
    const ZF = new Set(["android", "ios"]);
    let pF = null;

    function uF() {
      return pF ??= function() {
        let FF = null;
        try {
          var LF, yF, VF;
          const ZF = document.createElement("canvas"),
            pF = {
              powerPreference: UF.b
            };
          if (FF = null !== (LF = ZF.getContext("webgl2", pF)) && void 0 !== LF ? LF : ZF.getContext("webgl", pF), !FF) return null;
          const uF = FF.getExtension("WEBGL_debug_renderer_info");
          if (!uF) return "unknown";
          const HF = String(null !== (yF = FF.getParameter(uF.UNMASKED_RENDERER_WEBGL)) && void 0 !== yF ? yF : "");
          return "" === HF ? "unknown" : (0, EF.o)(String(null !== (VF = FF.getParameter(uF.UNMASKED_VENDOR_WEBGL)) && void 0 !== VF ? VF : ""), HF)
        } catch {
          return null
        } finally {
          try {
            var ZF, pF;
            null === (ZF = FF) || void 0 === ZF || null === (pF = ZF.getExtension("WEBGL_lose_context")) || void 0 === pF || pF.loseContext()
          } catch {}
        }
      }(), pF
    }

    function HF(FF) {
      const LF = (0, VF.pageOperatingSystem)();
      return null === LF ? null : function(FF, LF, yF) {
        const VF = "software_adapter" === FF.reason ? null : FF.adapter,
          UF = null === VF || "" === VF.vendor ? null : (0, EF.k)(VF.vendor, VF.architecture);
        return null !== UF && "other_intel" !== UF ? UF : ZF.has(LF) ? null : yF()
      }(FF, LF, uF)
    }
  },
  39215: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => HF,
      g: () => AF,
      i: () => rF
    });
    var EF = yF(909),
      VF = yF(5924),
      UF = yF(104),
      ZF = yF(742),
      pF = yF(986);
    const uF = new Set;

    function HF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uF;
      if (pF.e) return;
      const LF = (0, UF.pageOperatingSystem)();
      if ("android" !== LF && "windows" !== LF) return;
      if ("windows" === LF) {
        if ((0, pF.c)("webgl_default")) return;
        return FF => "qualcomm" === (0, UF.normaliseGpuVendor)((0, ZF.e)(FF).vendor)
      }
      const yF = (0, EF.w)();
      return null !== yF && FF.has(yF) ? FF => (0, EF.u)((0, ZF.e)(FF).vendor, yF) : "compat" === (0, VF.c)() ? function(FF) {
        if (null !== FF && VF.b.has(FF)) return;
        return LF => {
          const {
            vendor: yF,
            architecture: pF
          } = (0, ZF.e)(LF);
          return null !== FF ? function(FF, LF) {
            return (0, EF.u)(FF, LF) || (0, EF.k)(FF, "") === LF
          }(yF, FF) : !NF.has((0, UF.normaliseGpuVendor)(yF)) && !VF.b.has((0, EF.k)(yF, pF))
        }
      }(yF) : void 0
    }
    const NF = new Set(["arm", "powervr"]);

    function rF(FF, LF) {
      return "override" === FF ? () => !0 : LF()
    }
    async function AF() {
      try {
        const FF = HF(),
          LF = navigator.gpu;
        if (void 0 === FF || void 0 === LF) return !1;
        const yF = await (0, ZF.n)(LF, {
          seed: !1,
          compatibility: FF
        });
        return "string" !== typeof yF && yF.compatibility && !(0, ZF.i)(yF.adapter)
      } catch (FF) {
        return console.error("WebGPU compatibility-mode adapter request failed.", FF), !1
      }
    }
  },
  41789: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => pF,
      d: () => uF
    });
    var EF = yF(747);
    let VF = !1;

    function UF() {
      let FF = null;
      try {
        return FF = document.createElement("canvas").getContext("webgl2"), null !== FF
      } catch {
        return !1
      } finally {
        try {
          var LF, yF;
          null === (LF = FF) || void 0 === LF || null === (yF = LF.getExtension("WEBGL_lose_context")) || void 0 === yF || yF.loseContext()
        } catch {}
      }
    }

    function ZF() {
      "hidden" === document.visibilityState && (VF = !1, document.removeEventListener("visibilitychange", ZF))
    }

    function pF() {
      VF || "visible" !== document.visibilityState || !(0, EF.l)() && !UF() || (VF = !0, document.addEventListener("visibilitychange", ZF))
    }

    function uF() {
      return VF || UF()
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);