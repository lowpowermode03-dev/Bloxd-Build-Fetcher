export const id = 286;
export const ids = [286];
export const modules = {
  41655: (II, LI, eI) => {
    eI.d(LI, {
      b: () => AI,
      c: () => XI
    });
    const AI = "renderer",
      XI = "bloxdRenderer"
  },
  41652: (II, LI, eI) => {
    eI.d(LI, {
      e: () => ve,
      f: () => JL,
      h: () => SL,
      l: () => he,
      n: () => mL,
      o: () => ZL,
      r: () => NL,
      t: () => fe,
      u: () => dL,
      w: () => zL,
      z: () => Te,
      D: () => Xe,
      G: () => ae,
      J: () => ye,
      L: () => ue,
      N: () => Be,
      O: () => iL,
      P: () => OL,
      Q: () => WL,
      R: () => UL,
      V: () => tL,
      Z: () => RL,
      _: () => rL,
      cb: () => xL,
      gb: () => PL,
      ib: () => bL,
      mb: () => He,
      nb: () => kL,
      pb: () => oL,
      tb: () => gL,
      wb: () => YL,
      yb: () => Ie,
      Ab: () => Le,
      Cb: () => XL,
      Eb: () => Ke,
      Ib: () => cL,
      Kb: () => pL,
      Nb: () => Ge,
      Ob: () => jL,
      Sb: () => KL,
      Qb: () => aL
    });
    var AI = eI(803),
      XI = eI(435),
      aI = eI(929),
      KI = eI(936),
      SI = eI(26),
      fI = eI(1615),
      GI = eI(1592),
      uI = eI(6799),
      yI = eI(41655),
      TI = eI(5691),
      HI = eI(121),
      vI = eI(791),
      cI = eI(813),
      JI = eI(988),
      BI = eI(42),
      hI = eI(986),
      pI = eI(769),
      zI = eI(5683),
      dI = eI(1018),
      CI = eI(1035),
      wI = eI(965),
      mI = eI(977),
      UI = eI(787),
      sI = eI(784),
      WI = eI(775),
      FI = eI(7679),
      lI = eI(41662),
      nI = eI(1097),
      DI = eI(41666),
      OI = eI(41675),
      MI = eI(41682),
      NI = eI(41688),
      ZI = eI(39129),
      jI = eI(41692);
    const QI = 64,
      iI = 5e3,
      VI = 8,
      EI = 4,
      xI = QI * EI,
      YI = [0, 0, 0, 255],
      rI = [{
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
      RI = 4,
      qI = [{
        x: 16,
        y: 16,
        color: rI[0].color
      }, {
        x: 48,
        y: 16,
        color: rI[1].color
      }, {
        x: 16,
        y: 48,
        color: rI[2].color
      }, {
        x: 48,
        y: 48,
        color: rI[3].color
      }, {
        x: 28,
        y: 28,
        color: rI[4].color
      }, {
        x: 35,
        y: 35,
        color: rI[4].color
      }, {
        x: 0,
        y: 0,
        color: YI
      }, {
        x: 63,
        y: 63,
        color: YI
      }, {
        x: 1,
        y: 32,
        color: YI
      }, {
        x: 32,
        y: 1,
        color: YI
      }, {
        x: 32,
        y: 62,
        color: YI
      }, {
        x: 62,
        y: 32,
        color: YI
      }],
      tI = "\n@group(0) @binding(0) var<storage, read> rects: array<vec4f>;\n\nstruct Out {\n\t@builtin(position) position: vec4f,\n\t@location(0) color: vec4f,\n}\n\n@vertex\nfn vs(@location(0) corner: vec2f, @location(1) color: vec4f, @builtin(instance_index) instance: u32) -> Out {\n\tlet rect = rects[instance];\n\tvar out: Out;\n\tout.position = vec4f(rect.xy + corner * rect.zw, 0.0, 1.0);\n\tout.color = color;\n\treturn out;\n}\n\n@fragment\nfn fs(@location(0) color: vec4f) -> @location(0) vec4f {\n\treturn color;\n}\n";
    async function gI(II, LI) {
      const eI = "rgba8unorm";
      II.pushErrorScope("validation");
      const AI = II.createShaderModule({
          code: tI
        }),
        XI = II.createRenderPipeline({
          layout: "auto",
          vertex: {
            module: AI,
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
            module: AI,
            entryPoint: "fs",
            targets: [{
              format: eI
            }]
          },
          primitive: {
            topology: "triangle-list"
          },
          multisample: {
            count: 4
          }
        }),
        aI = (LI, eI) => {
          const AI = II.createBuffer({
            size: eI.byteLength,
            usage: LI | GPUBufferUsage.COPY_DST
          });
          return II.queue.writeBuffer(AI, 0, eI), AI
        },
        KI = aI(GPUBufferUsage.VERTEX, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1])),
        SI = aI(GPUBufferUsage.INDEX, new Uint16Array([0, 1, 2, 2, 1, 3])),
        fI = aI(GPUBufferUsage.VERTEX, new Uint8Array(rI.flatMap((II => {
          let {
            color: LI
          } = II;
          return [...LI]
        })))),
        GI = aI(GPUBufferUsage.STORAGE, new Float32Array(rI.flatMap((II => {
          let {
            rect: LI
          } = II;
          return [...LI]
        })))),
        uI = II.createBindGroup({
          layout: XI.getBindGroupLayout(0),
          entries: [{
            binding: 0,
            resource: {
              buffer: GI
            }
          }]
        }),
        yI = II => {
          II.setPipeline(XI), II.setBindGroup(0, uI), II.setVertexBuffer(0, KI), II.setVertexBuffer(1, fI), II.setIndexBuffer(SI, "uint16")
        };
      let TI = null;
      if (LI) {
        const LI = II.createRenderBundleEncoder({
          colorFormats: [eI],
          sampleCount: 4
        });
        yI(LI), LI.drawIndexedIndirect(aI(GPUBufferUsage.INDIRECT, new Uint32Array([6, RI, 0, 0, 0])), 0), TI = LI.finish()
      }
      const HI = [QI, QI],
        vI = II.createTexture({
          size: HI,
          format: eI,
          sampleCount: 4,
          usage: GPUTextureUsage.RENDER_ATTACHMENT
        }),
        cI = II.createTexture({
          size: HI,
          format: eI,
          usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.COPY_SRC
        }),
        JI = II.createBuffer({
          size: xI * QI,
          usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
        }),
        BI = II.createCommandEncoder(),
        hI = BI.beginRenderPass({
          colorAttachments: [{
            view: vI.createView(),
            resolveTarget: cI.createView(),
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
      return yI(hI), null === TI ? hI.drawIndexed(6, RI) : (hI.executeBundles([TI]), yI(hI)), hI.drawIndexed(6, 1, 0, 0, RI), hI.end(), BI.copyTextureToBuffer({
        texture: cI
      }, {
        buffer: JI,
        bytesPerRow: xI
      }, HI), II.queue.submit([BI.finish()]), null !== await II.popErrorScope() ? "error" : (await JI.mapAsync(GPUMapMode.READ), new Uint8Array(JI.getMappedRange().slice(0)))
    }
    async function PI(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : iI,
        AI = null,
        XI = !1;
      const aI = async () => {
        const eI = await II.requestAdapter({
          powerPreference: sI.d
        });
        if (null === eI) return "error";
        const aI = await eI.requestDevice();
        if (XI) return aI.destroy(), "timeout";
        AI = aI;
        const KI = AI.lost.then((() => "error")),
          SI = await Promise.race([gI(AI, LI), KI]);
        return "error" === SI ? "error" : function(II) {
          return !(II.length < xI * QI) && qI.every((LI => {
            let {
              x: eI,
              y: AI,
              color: XI
            } = LI;
            const aI = AI * xI + eI * EI;
            return XI.every(((LI, eI) => Math.abs(II[aI + eI] - LI) <= VI))
          }))
        }(SI) ? "pass" : "misdraw"
      };
      try {
        return await (0, nI.i)(aI(), eI, `the old Intel draw check didn't settle in ${eI/1e3} s`)
      } catch (SI) {
        return SI instanceof nI.d ? (XI = !0, "timeout") : (console.warn("The old Intel draw check failed.", SI), "error")
      } finally {
        var KI;
        null === (KI = AI) || void 0 === KI || KI.destroy()
      }
    }
    const bI = "oldIntelDrawCheck";

    function kI() {
      try {
        return new URLSearchParams(window.location.search).has(bI)
      } catch {
        return !1
      }
    }
    async function oI(II, LI) {
      const eI = navigator.gpu,
        AI = void 0 === eI ? "error" : await PI(eI, LI);
      return II && (0, UI.E)(AI, LI), (0, UI.e)(AI), console.info(`Old Intel draw check: ${AI}.`), AI
    }
    var IL = eI(41700);
    const LL = "bloxd-webgpuOffAfterLoss",
      eL = "context:webgl",
      AL = "probe:threw";

    function XL(II) {
      return II.includes("Web page caused context loss and was blocked")
    }

    function aL() {
      const II = document.createElement("canvas");
      let LI = "";
      II.addEventListener("webglcontextcreationerror", (II => {
        LI = II.statusMessage
      }));
      try {
        var eI, AI;
        null === (eI = II.getContext("webgl")) || void 0 === eI || null === (AI = eI.getExtension("WEBGL_lose_context")) || void 0 === AI || AI.loseContext()
      } catch (XI) {
        return String(XI)
      }
      return LI
    }

    function KL(II) {
      let LI;
      try {
        LI = II.getContext("webgl", {
          powerPreference: sI.d
        })
      } catch {
        LI = null
      }
      if (null === LI) return null;
      let eI = null;
      try {
        const II = LI.getParameter(LI.MAX_TEXTURE_SIZE);
        eI = "number" === typeof II && II > 0 ? II : null
      } catch {
        eI = null
      }
      try {
        var AI;
        null === (AI = LI.getExtension("WEBGL_lose_context")) || void 0 === AI || AI.loseContext()
      } catch {}
      return eI
    }
    const SL = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]),
      fL = "mali_valhall",
      GL = "mali_bifrost",
      uL = "adreno_6",
      yL = new Map([
        ["intel_gen11", "gen11_low_webgl2"],
        ["intel_xe_lp", "n100_webgl2"]
      ]);
    const TL = new Set(["nvidia_pre_turing"]),
      HL = new Set(["intel_gen7_8"]),
      vL = new Set(["intel_gen11"]);

    function cL(II, LI) {
      return HL.has(LI) || "chrome_os" === II && vL.has(LI)
    }
    const JL = new Map([
      ["1636", ["gcn-5"]],
      ["1638", ["gcn-5"]],
      ["164c", ["rdna-2", "gcn-5"]],
      ["15e7", ["rdna-2", "gcn-5"]]
    ]);
    const BL = 2,
      hL = new Set(["powervr_rogue"]);

    function pL(II, LI) {
      if ("chrome_os" !== II) return !1;
      const eI = LI();
      return null !== eI && hL.has((0, KI.l)(eI.vendor, eI.renderer))
    }

    function zL(II) {
      return TL.has(II)
    }

    function dL(II, LI, eI) {
      if ("android_qualcomm" === II && LI === uL && "mobileAndroid" === eI) return "adreno6_webgl2";
      if (!SL.has(II)) return null;
      if ("android_arm" === II && LI === GL) return "bifrost_webgl2";
      if ("chromeos_intel" === II) return "cros_intel_webgl2";
      const AI = "windows_intel_low" === II ? yL.get(LI) : void 0;
      return void 0 !== AI ? AI : "android_arm" === II && LI === fL && "mobileAndroid" !== eI ? "webgpu_default" : "webgl_default"
    }

    function CL(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      return lL((() => {
        var eI, AI, XI, SI;
        const fI = null !== (eI = null === (AI = II.info) || void 0 === AI ? void 0 : AI.vendor) && void 0 !== eI ? eI : "";
        return "windows" === (0, HI.getOperatingSystem)() && "" !== fI && "intel" !== (0, HI.normaliseGpuVendor)(fI) ? null : ((0, HI.seedGpuVendor)(fI), (0, CI.p)() ? "webgl_default" : dL((0, aI.g)(), function(II, LI, eI) {
          let AI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          return eI !== GL || "" !== II && !(0, KI.r)(II, GL) ? AI && null !== eI && (0, KI.r)(II, eI) ? eI : (0, KI.k)(II, LI) : GL
        }(fI, null !== (XI = null === (SI = II.info) || void 0 === SI ? void 0 : SI.architecture) && void 0 !== XI ? XI : "", (0, KI.t)(), LI), cI.siteUsed))
      }))
    }

    function wL(II) {
      return lL((() => {
        var LI;
        const eI = function(II, LI, eI) {
          const AI = LI.architecture.toLowerCase(),
            XI = II => "" === AI || II.includes(AI);
          if ("windows" !== II || "amd" !== (0, HI.normaliseGpuVendor)(LI.vendor) || ![...JL.values()].some(XI)) return !1;
          const KI = eI(),
            SI = null === KI ? void 0 : (0, aI.n)(KI.renderer),
            fI = void 0 === SI ? void 0 : JL.get(SI);
          return void 0 !== fI && XI(fI)
        }(null !== (LI = (0, HI.pageOperatingSystem)()) && void 0 !== LI ? LI : "other", II, (() => {
          var II;
          return null !== (II = (0, sI.o)()) && void 0 !== II ? II : (0, sI.B)()
        }));
        if (!eI) return null;
        const XI = vI.b.vega_igpu_webgpu_v1;
        return "vega_webgl2" !== XI && AI.Hb.has(XI) ? "vega_webgl2" : XI
      }))
    }

    function mL() {
      var II;
      return {
        gpu: null !== (II = navigator.gpu) && void 0 !== II ? II : null,
        webgl2: jI.e,
        webgl1: () => function(II) {
          let LI, eI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lI.b;
          try {
            LI = II.getContext("webgl")
          } catch {
            LI = null
          }
          if (null === LI) return [eL];
          const AI = [];
          try {
            for (const XI of eI.extensions) null === LI.getExtension(XI) && AI.push(XI);
            for (const [XI, aI] of Object.entries(eI.limits)) {
              const II = LI[XI],
                eI = "number" === typeof II ? LI.getParameter(II) : null;
              ("number" !== typeof eI || eI < aI) && AI.push(`limit:${XI}`)
            }
            const II = LI.getShaderPrecisionFormat(LI.VERTEX_SHADER, LI.HIGH_FLOAT);
            (null === II || II.precision < eI.vertexHighFloatBits) && AI.push("precision:vertex_high_float")
          } catch {
            AI.push(AL)
          }
          try {
            var XI;
            null === (XI = LI.getExtension("WEBGL_lose_context")) || void 0 === XI || XI.loseContext()
          } catch {}
          return AI
        }(document.createElement("canvas")),
        webgl1First: () => nL((() => pL((0, HI.getOperatingSystem)(), sI.B))),
        offAfterLoss: II => nL((() => II ? (0, hI.I)() : SI.e.isWebGpuOffAfterLoss())),
        fewWasmMemories: mI.b,
        firefox148: wI.d,
        winOldChromium: () => dI.n,
        oldIntelDriver: II => nL((() => (0, pI.f)(II))),
        intelGen9: II => nL((() => (0, pI.q)(II))),
        storeIntelGen9Verdict: II => {
          BI.g.setItem(pI.F, II)
        },
        gpuClassWebGlArm: CL,
        storeGpuClassVerdict: II => {
          BI.g.setItem(pI.C, II)
        },
        gpuClassOnWebGl: II => (0, dI.d)(II),
        webGlDefaultFamily: II => {
          var LI;
          const eI = (0, KI.k)(II.vendor, II.architecture);
          return cL(null !== (LI = (0, HI.pageOperatingSystem)()) && void 0 !== LI ? LI : "other", eI) || "vega_webgl2" === wL(II)
        },
        storeWebGlDefaultFamilyVerdict: II => {
          BI.g.setItem(pI.Q, II);
          const LI = nL((() => {
            const LI = (0, HI.pageOperatingSystem)();
            if ("chrome_os" !== LI && "windows" !== LI) return !1;
            const eI = BI.g.getItem(pI.C);
            if ("windows" === LI && !zI.b.has(eI)) return !1;
            const AI = (0, sI.m)();
            return (0, zI.i)({
              gpuClass: (0, aI.g)(),
              webGpuSettingOn: !0 === BI.g.getItem(XI.Yc),
              classVerdict: eI,
              classVerdictOnWebGl: (0, dI.d)(eI),
              familyVerdictOnWebGl: II,
              adapterFamily: null === AI ? null : (0, KI.k)(AI.vendor, AI.architecture)
            })
          }));
          (0, zI.k)(LI)
        },
        vegaWebGpuArm: wL,
        storeOldIntelSeen: UI.b,
        oldIntelDefault: UI.z,
        oldIntelDrawCheck: oI,
        drawsIndirect: (II, LI) => !0 !== lL((() => LI ? EL(II) : VL(II, window.location.search))),
        oldIntelPassDirect: UI.j,
        drawCheckAsked: kI,
        override: () => {
          var II, LI;
          const eI = FL();
          return sL ??= null !== (II = null === eI || void 0 === eI ? void 0 : eI.from) && void 0 !== II ? II : null, null !== (LI = null === eI || void 0 === eI ? void 0 : eI.asked) && void 0 !== LI ? LI : null
        },
        claimed: () => {
          const II = DL((0, GI.k)());
          return "webgpu" === II && (0, CI.p)() ? null : II
        },
        webGpuSetting: () => {
          if ((0, CI.p)()) return null;
          const II = BI.g.getItem(XI.Yc);
          return "boolean" === typeof II ? II : null
        },
        heldBack: () => dI.e,
        storeHoldbackSpared: II => {
          BI.g.setItem(pI.y, II)
        },
        intelGen9OnWebGl: () => dI.f,
        zH: () => nL((() => (0, TI.g)(HI.featureFlags.settings.canUseShaderPacks))),
        windows: () => nL((() => "windows" === (0, HI.getOperatingSystem)())),
        defaultCompatibility: ZI.b
      }
    }

    function UL() {
      var II, LI;
      return null !== (II = null === (LI = FL(!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0])) || void 0 === LI ? void 0 : LI.asked) && void 0 !== II ? II : null
    }
    let sL = null;

    function WL() {
      return sL
    }

    function FL() {
      let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if ((0, fI.q)("render") && "webgl1" === (0, fI.o)("renderer")) return {
        asked: "webgl1",
        from: "debug"
      };
      const LI = [
        ["url", () => new URLSearchParams(window.location.search).get(yI.b)],
        ["key", () => BI.g.getItem(yI.c)],
        ["legacy", () => {
          const LI = localStorage.getItem(LL);
          return null !== LI && II && localStorage.removeItem(LL), "1" === LI ? "webgl2" : null
        }]
      ];
      for (const [eI, AI] of LI) {
        let II = null;
        try {
          II = DL(AI())
        } catch {}
        if (null !== II) return {
          asked: II,
          from: eI
        }
      }
      return null
    }

    function lL(II) {
      try {
        return II()
      } catch {
        return null
      }
    }

    function nL(II) {
      try {
        return II()
      } catch {
        return !1
      }
    }

    function DL(II) {
      return "lite" === II ? "webgpu" : "webgl2" === II || "babylon" === II ? "webgl" : null
    }

    function OL(II) {
      return "none" === II || "compatibility_mode" === II
    }
    async function ML() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mL();
      const LI = await async function(II) {
        var LI, eI, AI, XI, aI, SI, fI, GI, uI, yI;
        const TI = jL(II),
          {
            source: HI
          } = TI,
          vI = !TI.asked,
          cI = "gpu" in TI && TI.heldBack;
        let JI = {};
        const BI = function(II) {
          let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          return cI && !OL(II) ? {
            reason: "webgl_holdback",
            adapter: null,
            source: HI
          } : {
            reason: II,
            adapter: LI,
            source: HI,
            ...JI
          }
        };
        if (!("gpu" in TI)) return BI(TI.refused);
        let hI;
        try {
          hI = await (0, nI.i)((0, WI.n)(TI.gpu, {
            compatibility: ZL(II, TI)
          }), ce, `requestAdapter didn't settle in ${ce/1e3} s`)
        } catch {
          return BI("adapter_error")
        }
        if ("string" === typeof hI) return BI(hI);
        const {
          adapter: pI,
          compatibility: zI
        } = hI;
        zI && (JI = {
          featureLevel: "compatibility"
        });
        const dI = (0, WI.b)(pI);
        if ((0, WI.i)(pI)) return BI("software_adapter", dI);
        const CI = II.windows() && zL((0, KI.k)(dI.vendor, dI.architecture));
        if (II.storeHoldbackSpared(CI), cI && !CI) return BI("webgl_holdback");
        const wI = II.intelGen9(pI);
        II.storeIntelGen9Verdict(wI);
        const mI = wI ? null : II.gpuClassWebGlArm(pI, zI);
        II.storeGpuClassVerdict(null !== mI && void 0 !== mI && mI);
        const sI = II.webGlDefaultFamily(dI);
        II.storeWebGlDefaultFamilyVerdict(sI);
        const FI = II.oldIntelDriver(pI);
        null === (LI = II.storeOldIntelSeen) || void 0 === LI || LI.call(II, FI);
        const lI = vI && FI ? null !== (eI = null === (AI = II.oldIntelDefault) || void 0 === AI ? void 0 : AI.call(II)) && void 0 !== eI ? eI : "webgl2" : null,
          DI = null === lI ? null : (0, UI.p)(lI);
        if (null !== DI) return BI(DI, dI);
        const OI = BI(null !== (XI = NL(HI, {
            intelGen9: wI,
            webGlArm: mI,
            webGlDefaultFamily: sI
          }, II)) && void 0 !== XI ? XI : zI ? "compatibility_mode" : "none", dI),
          MI = OL(OI.reason),
          NI = MI && null !== (aI = null === (SI = II.vegaWebGpuArm) || void 0 === SI ? void 0 : SI.call(II, dI)) && void 0 !== aI ? aI : null,
          ZI = null === NI || "vega_webgl2" === NI ? OI : {
            ...OI,
            vegaArm: NI
          },
          jI = {
            backend: "webgpu",
            ...ZI
          },
          QI = !MI || "check" !== lI && "passed" !== lI ? null : null === (fI = null === (GI = II.drawsIndirect) || void 0 === GI ? void 0 : GI.call(II, jI, !0)) || void 0 === fI || fI,
          iI = "passed" === lI && !0 === QI && !0 === (null === (uI = II.oldIntelPassDirect) || void 0 === uI ? void 0 : uI.call(II)),
          VI = MI && ("check" === lI || iI);
        if (MI && (VI || !0 === (null === (yI = II.drawCheckAsked) || void 0 === yI ? void 0 : yI.call(II)))) {
          var EI, xI, YI, rI;
          const LI = null === (EI = VI ? QI : null === (xI = II.drawsIndirect) || void 0 === xI ? void 0 : xI.call(II, jI, !1)) || void 0 === EI || EI;
          if ("pass" !== (null !== (YI = await (null === (rI = II.oldIntelDrawCheck) || void 0 === rI ? void 0 : rI.call(II, VI, LI))) && void 0 !== YI ? YI : "error")) return BI("old_intel_selftest", dI)
        }
        return ZI
      }(II).finally(UI.C);
      if (OL(LI.reason)) return {
        backend: "webgpu",
        ...LI
      };
      const eI = "webgl1" === II.override(),
        AI = "not_requested" === LI.reason && ("override" === LI.source || "claim" === LI.source),
        XI = !eI && !AI && II.webgl1First();
      if (!eI && !XI && II.webgl2()) return {
        backend: "webgl",
        ...LI
      };
      const aI = II.webgl1();
      return 0 === aI.length ? {
        backend: "webgl1",
        ...LI
      } : XI && II.webgl2() ? {
        backend: "webgl",
        ...LI
      } : {
        missing: aI
      }
    }

    function NL(II, LI, eI) {
      let {
        intelGen9: AI,
        webGlArm: XI,
        webGlDefaultFamily: aI
      } = LI;
      return "default" !== II ? null : AI && eI.intelGen9OnWebGl() ? "intel_gen9" : null !== XI && eI.gpuClassOnWebGl(XI) ? "gpu_class_webgl" : aI ? "gpu_wasm_arm" : null
    }

    function ZL(II, LI) {
      let {
        source: eI
      } = LI;
      return "pack" === eI || "claim" === eI ? void 0 : (0, ZI.h)(eI, II.defaultCompatibility)
    }

    function jL(II) {
      const LI = II.override(),
        eI = II.webGpuSetting(),
        AI = null === LI && !0 !== eI && II.zH(),
        XI = null !== LI || null !== eI || AI ? null : II.claimed(),
        aI = null !== LI ? "override" : !0 === eI ? "setting" : AI ? "pack" : !1 === eI ? "setting" : null !== XI ? "claim" : "default",
        KI = function(II) {
          return "override" === II || "setting" === II
        }(aI);
      if ("webgl" === LI || "webgl1" === LI || "webgl" === XI || "setting" === aI && !1 === eI) return {
        source: aI,
        asked: KI,
        refused: "not_requested"
      };
      if (!II.gpu) return {
        source: aI,
        asked: KI,
        refused: "no_webgpu_api"
      };
      const SI = "default" === aI && II.heldBack();
      if (SI && !II.windows()) return {
        source: aI,
        asked: KI,
        refused: "webgl_holdback"
      };
      const fI = KI ? null : function(II, LI) {
        if (II.offAfterLoss("pack" === LI)) return "off_after_loss";
        if (II.fewWasmMemories()) return "few_wasm_memories";
        if (II.firefox148()) return "firefox_148";
        return "default" === LI && II.winOldChromium() ? "win_old_chromium" : null
      }(II, aI);
      return null !== fI ? {
        source: aI,
        asked: KI,
        refused: SI ? "webgl_holdback" : fI
      } : {
        source: aI,
        asked: KI,
        heldBack: SI,
        gpu: II.gpu
      }
    }
    let QL = !1;
    async function iL(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mL();
      if (null === II) return null;
      const eI = await ML(LI);
      return QL = !("missing" in eI) && "webgpu" === eI.backend && "claim" === eI.source, "missing" in eI ? eI : {
        ...eI,
        load: II[eI.backend]
      }
    }

    function VL(II, LI, eI) {
      var AI;
      return "webgpu" === II.backend && (null !== (AI = Ae(II, LI, "indirectDraws", "off", "on")) && void 0 !== AI ? AI : EL(II, eI))
    }

    function EL(II, LI) {
      return "vega_webgpu_no_indirect" === II.vegaArm || (!(null === II.adapter || !(0, pI.t)(II.adapter, LI) || "gen9_no_indirect" !== vI.b.intel_gen9_indirect_v1) || (!(null === II.adapter || !(0, pI.r)(II.adapter, LI)) || null))
    }
    async function xL(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mL().gpu,
        AI = arguments.length > 3 ? arguments[3] : void 0;
      const XI = VL(II, LI, AI);
      if (null !== XI) return XI;
      if (null === eI) return !1;
      try {
        var aI;
        const II = await (0, nI.i)(eI.requestAdapter({
          powerPreference: "low-power"
        }).then((async II => (null !== II && await (0, WI.f)(II), II))), ce, `the low-power requestAdapter didn't settle in ${ce/1e3} s`);
        return (0, pI.r)(null !== (aI = null === II || void 0 === II ? void 0 : II.info) && void 0 !== aI ? aI : {}, AI)
      } catch (KI) {
        return KI instanceof nI.d
      }
    }

    function YL(II, LI, eI) {
      let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, HI.pageOperatingSystem)();
      if ("webgpu" !== II.backend) return !1;
      const XI = Ae(II, LI, "terrainFetch", "texture", "storage");
      return null !== XI ? XI : null !== II.adapter && ((0, pI.l)(II.adapter, eI) || (0, pI.h)(II.adapter, AI))
    }

    function rL(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, HI.pageOperatingSystem)();
      if ("webgpu" !== II.backend) return !1;
      const AI = Ae(II, LI, "terrainSlots", "offset", "instance");
      return null !== AI ? AI : null !== II.adapter && null !== eI && (0, pI.g)(II.adapter, eI)
    }

    function RL(II, LI) {
      if ("webgpu" !== II.backend) return !1;
      const eI = Ae(II, LI, "skyOrder", "early", "last");
      return null !== eI ? eI : null !== II.adapter && (0, KI.k)(II.adapter.vendor, II.adapter.architecture) === fL
    }
    const qL = new Set(["android", "chrome_os", "linux"]);

    function tL(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, HI.pageOperatingSystem)();
      if ("webgpu" !== II.backend) return !1;
      const AI = Ae(II, LI, "uploadCopies", "off", "on");
      return null !== AI ? AI : !("compatibility_mode" !== II.reason || null === eI || !qL.has(eI)) || null !== II.adapter && "powervr_rogue" === (0, KI.k)(II.adapter.vendor, II.adapter.architecture)
    }

    function gL(II, LI, eI) {
      if ("webgpu" !== II.backend) return !1;
      const AI = Ae(II, LI, "sceneDepth", "off", "on");
      return null !== AI ? AI : null !== II.adapter && (0, pI.n)(II.adapter, eI)
    }

    function PL(II, LI) {
      return "webgl" === II.backend || "webgl1" === II.backend ? Ae(II, LI, "instancedTerrain", "1", "0") : null
    }

    function bL(II, LI, eI) {
      var AI;
      return "webgl" !== II.backend ? null : null !== (AI = Ae(II, LI, "lifeformFold", "1", "0")) && void 0 !== AI ? AI : !eI && null
    }

    function kL(II, LI) {
      if ("webgl" === II.backend) {
        var eI;
        const AI = !0 === Ae(II, LI, "glFenceTrim", "on", "off"),
          XI = !0 === Ae(II, LI, "constantArrays", "on", "off"),
          aI = null !== (eI = Ae(II, LI, "particleRecords", "inst", "tex")) && void 0 !== eI ? eI : "inst" === vI.b.infernal_records_inst_v1;
        return (AI ? NI.c : 0) | (XI ? NI.b : 0) | (aI ? NI.h : 0)
      }
      if ("webgpu" === II.backend) {
        return (!0 === Ae(II, LI, "gpuWorkDoneTrim", "on", "off") ? NI.e : 0) | ("vega_webgpu_pacing" === II.vegaArm ? NI.i : 0)
      }
      return 0
    }

    function oL(II, LI) {
      if ("webgl1" !== II.backend) return 0;
      const eI = Ae(II, LI, "slowLinks", "on", "off");
      return null === eI ? 0 : eI ? NI.l : NI.k
    }

    function Ie(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, HI.pageOperatingSystem)();
      if ("webgl" !== II.backend) return 0;
      const AI = Ae(II, LI, "vaoPool", "1", "0");
      if (!(null !== AI && void 0 !== AI ? AI : "ios" === eI)) return 0;
      const XI = !0 === Ae(II, LI, "vaoPoolSize", "256", "64");
      return NI.s | (XI ? NI.o : 0)
    }

    function Le(II, LI) {
      return "webgpu" !== II.backend || LI && (null === II.adapter || !(0, hI.J)(II.adapter))
    }

    function ee(II, LI, eI, AI) {
      const XI = new URLSearchParams(LI).get(eI),
        aI = null !== XI && void 0 !== XI ? XI : null === II ? null : (0, GI.g)(eI);
      return null !== aI && AI(aI) ? (QL ||= null === XI && "webgpu" === (null === II || void 0 === II ? void 0 : II.backend), aI) : null
    }

    function Ae(II, LI, eI, AI, XI) {
      const aI = ee(II, LI, eI, (II => II === AI || II === XI));
      return null === aI ? null : aI === AI
    }

    function Xe(II) {
      return null !== II && "missing" in II
    }

    function ae(II) {
      return 1 === II.missing.length && II.missing[0] === eL
    }

    function Ke(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !Ge(),
        eI = arguments.length > 2 ? arguments[2] : void 0;
      return LI ? function(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SI.e,
          eI = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const AI = "start_failed" === II || "pipeline_failed" === II,
            XI = (0, IL.h)(II, eI),
            aI = LI.turnOffWebGpuAfterDeviceLoss(AI ? "visible" : (0, hI.j)((0, JI.l)()), AI, XI);
          return QL && (0, GI.u)("webgpuLoss"), LI.isWebGpuOffAfterLoss() && "webgpu" === DL(BI.g.getItem(yI.c)) && BI.g.removeItem(yI.c), (0, fI.q)("webgpuloss") && (0, uI.b)((LI => {
            var eI;
            LI.noteWebGpuLoss("wasm", aI ? II : `${II}, which storage didn't keep`, null !== (eI = XI.message) && void 0 !== eI ? eI : null)
          })), aI
        } catch {
          return !1
        }
      }(II, SI.e, eI) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
    }
    const Se = "framePacing";

    function fe(II, LI) {
      const eI = ee("webgpu" === (null === LI || void 0 === LI ? void 0 : LI.backend) ? LI : null, II, Se, (II => /^\d{1,9}$/.test(II)));
      return null !== eI ? Number(eI) : "webgpu" === (null === LI || void 0 === LI ? void 0 : LI.backend) && "vega_webgpu_pacing" === LI.vegaArm ? BL : void 0
    }

    function Ge() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
      try {
        return "webgpu" === DL(new URLSearchParams(II).get(yI.b))
      } catch {
        return !1
      }
    }

    function ue(II) {
      return !!ye(II) || II instanceof Error && !(II instanceof WebAssembly.RuntimeError) && II.message.startsWith(`${FI.v.RenderSurfaceUnusable}:`)
    }

    function ye(II) {
      const {
        name: LI,
        message: eI
      } = null !== II && void 0 !== II ? II : {};
      return "InvalidStateError" === LI && "string" === typeof eI && eI.startsWith("GPUDevice.")
    }

    function Te(II) {
      const LI = II;
      return "function" === typeof LI.gR && "function" === typeof LI.oR ? LI : null
    }

    function He(II) {
      return "function" === typeof II.tH ? II : null
    }
    const ve = "openRenderer";
    const ce = 5e3,
      Je = 15e3;
    async function Be(II, LI, eI, AI, XI, aI) {
      const KI = () => (0, nI.i)(function(II, LI, eI, AI, XI, aI) {
          const KI = (0, DI.f)(II, LI, (() => II.tH(eI, AI, XI, aI.indirectHangs, aI.storagePullBreaks, aI.splitPassBreaks, aI.earlySky, aI.instancedTerrain, aI.cellLight, aI.framesAhead, aI.webGpuRestores, aI.bufferCopiesCrash, aI.khrWarmLinks, aI.heldFrames, aI.lifeformFold, aI.underwaterTwins, aI.khrWarmGate, aI.iosWebKit15, aI.firstInstanceBreaks, aI.ios15SerialLinks))),
            {
              firstVertex: SI
            } = aI;
          return void 0 === SI ? KI : KI.then((II => ((0, MI.e)(eI, SI), II)))
        }(II, LI, eI, AI, XI, aI), Je, `${FI.v.RenderSurfaceUnusable}: the renderer didn't open in ${Je/1e3} s`, pe),
        SI = new OI.e(eI);
      try {
        return await KI()
      } catch (fI) {
        if (!(0, OI.f)(fI)) throw fI;
        const II = await SI.waitForRestore();
        if ("restored" !== II) throw fI.message += "not_restored" === II ? `; not restored in ${OI.d/1e3} s` : "; no loss event", fI;
        return console.info("[bloxd-wasm-client] the WebGL context was handed over lost and the browser restored it: opening again"), await KI()
      } finally {
        SI.stop()
      }
    }
    async function he(II, LI, eI, AI, XI, aI) {
      if ("function" !== typeof II.SII) throw new Error("this core has no set_renderer");
      const KI = await Be(LI, ve, eI, XI, AI, aI);
      try {
        II.SII(KI)
      } catch (SI) {
        throw pe(KI), SI
      }
    }

    function pe(II) {
      try {
        II.free()
      } catch {}
    }
  },
  41662: (II, LI, eI) => {
    eI.d(LI, {
      b: () => AI
    });
    const AI = {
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
  41703: (II, LI, eI) => {
    eI.d(LI, {
      d: () => cI,
      e: () => BI,
      i: () => SI
    });
    var AI = eI(7475),
      XI = eI(5700),
      aI = eI(1059),
      KI = eI(5715);

    function SI() {
      return (0, XI.f)() || (0, KI.shaderPackPresetV2ArmLowAppliesOnGl)() || (0, aI.e)() ? "low" : "classic"
    }
    const fI = {
        classic: 0,
        low: 1
      },
      GI = 0,
      uI = 1,
      yI = 2,
      TI = 3,
      HI = {
        [uI]: "another build's",
        [yI]: "altered",
        [TI]: "not a look's file"
      },
      vI = {};

    function cI(II) {
      const LI = vI[II] ??= ("low" === II ? eI.e(46).then((() => eI.t(45152, 17))) : eI.e(45).then((() => eI.t(45156, 17)))).then((II => {
        let {
          default: LI
        } = II;
        return LI
      }));
      return LI.catch((() => {
        vI[II] === LI && delete vI[II]
      })), LI
    }
    class JI {
      constructor(II) {
        this.module = II, this.loading = {}
      }
      Ip() {
        return this.module.Ip()
      }
      loaded(II) {
        return this.module.qII(fI[II])
      }
      ensure(II) {
        if (this.loaded(II)) return Promise.resolve();
        const LI = this.loading[II] ??= cI(II).then((LI => {
          var eI;
          const XI = this.module.tII(fI[II], LI);
          if (XI !== GI) throw XI === yI && (0, AI.o)("bloxd_wasm_webgl", "optional"), new Error(`WebGL2's ${II} look's file was refused (${null!==(eI=HI[XI])&&void 0!==eI?eI:XI})`)
        }));
        return LI.catch((() => {
          this.loading[II] === LI && delete this.loading[II]
        })), LI
      }
    }

    function BI(II) {
      const LI = II;
      return "function" !== typeof LI.tII || "function" !== typeof LI.qII ? null : new JI(LI)
    }
  },
  41675: (II, LI, eI) => {
    eI.d(LI, {
      d: () => AI,
      e: () => KI,
      f: () => XI,
      h: () => aI
    });
    const AI = 1e4;

    function XI(II) {
      return II instanceof Error && /GPU device creation failed: the WebGL[12]? context is lost/.test(II.message)
    }

    function aI(II) {
      return II instanceof Error && /^\d+: (GPU device creation failed: the WebGL[12]? context is lost|no GPU adapter: the browser has no WebGL[12]? \(a new canvas has one\))/.test(II.message)
    }
    class KI {
      constructor(II) {
        var LI, eI;
        this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = II => {
          var LI;
          II.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (LI = this.wake) || void 0 === LI || LI.call(this)
        }, this.onRestored = () => {
          var II;
          this.restoredSeen = !0, null === (II = this.wake) || void 0 === II || II.call(this)
        };
        const AI = II;
        this.target = "function" === typeof(null === AI || void 0 === AI ? void 0 : AI.addEventListener) && "function" === typeof AI.removeEventListener ? AI : null, null === (LI = this.target) || void 0 === LI || LI.addEventListener("webglcontextlost", this.onLost), null === (eI = this.target) || void 0 === eI || eI.addEventListener("webglcontextrestored", this.onRestored)
      }
      waitForRestore() {
        if (null === this.target) return Promise.resolve("no_loss_event");
        const II = Date.now();
        return new Promise((LI => {
          let eI = null;
          const XI = II => {
              this.wake = null, null !== eI && clearTimeout(eI), LI(II)
            },
            aI = () => {
              if (this.restoredSeen) return void XI("restored");
              null !== eI && clearTimeout(eI);
              const LI = Date.now() - II,
                KI = this.lossSeen ? AI : 1e3;
              LI >= KI ? XI(this.lossSeen ? "not_restored" : "no_loss_event") : eI = setTimeout(aI, KI - LI)
            };
          this.wake = aI, aI()
        }))
      }
      stop() {
        var II, LI;
        this.wake = null, null === (II = this.target) || void 0 === II || II.removeEventListener("webglcontextlost", this.onLost), null === (LI = this.target) || void 0 === LI || LI.removeEventListener("webglcontextrestored", this.onRestored)
      }
    }
  },
  41688: (II, LI, eI) => {
    eI.d(LI, {
      b: () => uI,
      c: () => fI,
      e: () => GI,
      h: () => vI,
      i: () => HI,
      k: () => JI,
      l: () => cI,
      o: () => TI,
      s: () => yI,
      w: () => hI,
      y: () => BI
    });
    var AI = eI(791),
      XI = eI(121);
    const aI = 1,
      KI = 2,
      SI = 3,
      fI = 4,
      GI = 8,
      uI = 16,
      yI = 32,
      TI = 64,
      HI = 128,
      vI = 512,
      cI = 256,
      JI = 1024;

    function BI(II, LI) {
      return 0 === LI ? II : (null !== II && void 0 !== II ? II : 0) | LI
    }

    function hI(II) {
      var LI;
      const eI = (0, XI.pageOperatingSystem)();
      return null !== (LI = function(II, LI, eI, AI) {
        if ("android" === LI && !eI) return "flush" === AI ? "webgl" === II ? aI : void 0 : "pause_compiles" !== AI || "webgl" !== II && "webgpu" !== II ? void 0 : KI
      }(II, eI, (0, XI.isMobileApp)(), AI.b.android_held_frames_v1)) && void 0 !== LI ? LI : function(II, LI, eI) {
        return "windows" !== LI || "webgl" !== II && "webgpu" !== II || "capped" !== eI ? void 0 : SI
      }(II, eI, AI.b.cpu_warm_links_v1)
    }
  },
  41643: (II, LI, eI) => {
    eI.d(LI, {
      d: () => SL,
      h: () => IL,
      k: () => HL,
      m: () => bI,
      n: () => cL,
      p: () => yL,
      q: () => PI,
      t: () => oI,
      u: () => tI,
      v: () => AL,
      z: () => aL,
      D: () => CL,
      E: () => dL,
      I: () => uL,
      K: () => LL,
      M: () => fL,
      N: () => mL,
      R: () => wL,
      U: () => GL,
      Y: () => JL,
      ab: () => TL,
      eb: () => KL,
      ib: () => UL
    });
    var AI = eI(162),
      XI = eI(26),
      aI = eI(6397),
      KI = eI(121),
      SI = eI(784),
      fI = eI(5769),
      GI = eI(2401),
      uI = eI(988),
      yI = eI(986),
      TI = eI(42),
      HI = eI(2392),
      vI = eI(977),
      cI = eI(41652),
      JI = eI(41703),
      BI = eI(41682),
      hI = eI(41708),
      pI = eI(41688),
      zI = eI(791),
      dI = eI(41731);
    const CI = 1,
      wI = new Set(["intel_gen7_8", "intel_gen9"]),
      mI = new Set(["intel_gen11", "intel_xe_lp", "other_intel"]),
      UI = wI;

    function sI(II) {
      return function(II, LI, eI, AI) {
        if ("webgl" !== II || "windows" !== LI) return;
        const XI = AI();
        return null !== XI && (wI.has(XI) || mI.has(XI) && "capped" === eI) ? CI : void 0
      }(II.backend, (0, KI.pageOperatingSystem)(), zI.b.khr_warm_links_v1, (() => (0, dI.c)(II)))
    }

    function WI(II) {
      return function(II, LI, eI) {
        if ("android" === LI) return !1;
        if ("webgl" !== II || "windows" !== LI) return;
        const AI = eI();
        return (null === AI || !UI.has(AI)) && void 0
      }(II.backend, (0, KI.pageOperatingSystem)(), (() => (0, dI.c)(II)))
    }
    var FI = eI(41737),
      lI = (eI(41779), eI(41908)),
      nI = eI(929),
      DI = eI(936),
      OI = eI(813),
      MI = eI(870);
    const NI = new Set(["windows", "macos", "chrome_os"]);

    function ZI() {
      const II = (0, KI.getOperatingSystem)();
      if ((0, KI.isWebKit)()) return {
        vendor: "apple",
        family: "apple",
        gpuClass: "ios" === II ? "ios" : "other",
        os: II
      };
      if (!(0, KI.isBlink)() || !NI.has(II)) return null;
      const LI = (0, SI.w)();
      if (!LI || "none" !== (0, MI.d)(LI)) return null;
      const eI = (0, DI.l)(LI.vendor, LI.renderer),
        AI = (0, nI.p)("");
      return "unknown" === eI || "other" === eI || null === AI ? null : {
        vendor: (0, KI.normaliseGpuVendor)(LI.vendor),
        family: eI,
        gpuClass: AI,
        os: II
      }
    }

    function jI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          ...(0, cI.n)(),
          override: () => (0, cI.R)(!1)
        },
        LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ZI;
      try {
        const eI = LI();
        if (null === eI) return !1;
        const AI = (0, cI.Ob)(II);
        if (!("gpu" in AI) || AI.heldBack && (!II.windows() || !(0, cI.w)(eI.family))) return !1;
        if ("windows" === eI.os && "qualcomm" === eI.vendor && void 0 === (0, cI.o)(II, AI)) return !1;
        const XI = "windows" === eI.os && "intel_gen9" === eI.family,
          aI = {
            intelGen9: XI,
            webGlArm: XI ? null : (0, cI.u)(eI.gpuClass, eI.family, OI.siteUsed),
            webGlDefaultFamily: (0, cI.Ib)(eI.os, eI.family)
          };
        return null === (0, cI.r)(AI.source, aI, II)
      } catch (eI) {
        return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", eI), !1
      }
    }
    var QI = eI(41763),
      iI = eI(2183),
      VI = eI(1010);

    function EI(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      switch (II) {
        case "override":
          return `override:${null!==LI&&void 0!==LI?LI:"unknown"}`;
        case "setting":
          return `setting:${(0,VI.m)(!1,eI)}`;
        case "claim":
          return "claim:diag";
        case "pack":
        case "default":
          return II;
        default:
          return II
      }
    }
    var xI = eI(41692);
    const YI = "wasmJoinBuild";
    let rI = null,
      RI = null,
      qI = null;

    function tI(II) {
      qI = II
    }
    let gI = !1;

    function PI() {
      gI = !0
    }

    function bI() {
      return gI
    }
    let kI = !1;

    function oI() {
      kI = !0
    }

    function IL() {
      return kI
    }

    function LL() {
      return qI
    }
    let eL = null;

    function AL(II) {
      eL = II, (0, uI.e)(II), HI.b.noteOpened()
    }
    const XL = "wasmClientRenderLost";

    function aL() {
      TI.j.setItem(XL, !0)
    }

    function KL() {
      return !0 === TI.j.getItem(XL)
    }

    function SL() {
      eL = null
    }

    function fL() {
      return eL
    }

    function GL() {
      if (null === rI) {
        TI.g.removeItem("wasmLastPick"), TI.g.removeItem("wasmGuessVerdict");
        try {
          localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
        } catch {}(0, uI.o)(), rI = (0, vI.i)().then((() => (0, cI.O)(FI.g))).then((II => (HI.b.notePick(II, (0, KI.pageOperatingSystem)()), function(II) {
          if (null !== II && !("missing" in II) && "not_requested" === II.reason) try {
            (0, iI.f)({
              id: "device.webgpu_not_requested",
              value: EI(II.source, (0, cI.Q)())
            })
          } catch (LI) {
            console.error("Failed to report device.webgpu_not_requested", LI)
          }
        }(II), eI.e(353).then((() => eI(45149))).then((II => {
          let {
            scheduleWebGpuOffReset: LI
          } = II;
          LI()
        }), (II => {
          console.warn("The WebGPU setting's off reset didn't load", II)
        })), null === II || (0, cI.D)(II) || (RI = lI.b[II.backend], XI.e.followGameGpu("webgpu" === II.backend ? II.adapter : null), "webgpu" === II.backend && (0, QI.d)()), II)))
      }
      return rI
    }

    function uL() {
      return RI
    }

    function yL(II) {
      return II ? II.load() : Promise.resolve().then((function() {
        var II = new Error("Cannot find module '@bloxd/wasm/client'");
        throw II.code = "MODULE_NOT_FOUND", II
      })).then((II => II.bloxdWasmClient))
    }

    function TL(II) {
      TI.g.setItem(YI, II)
    }

    function HL() {
      return null !== TI.g.getItem(YI)
    }

    function vL(II, LI) {
      const eI = TI.g.getItem(YI);
      return null === eI ? function(II) {
        if (!1 === (0, SI.t)()) return "webgl1";
        if (void 0 !== (0, AI.b)(II, "webgpu") && jI()) return "webgpu";
        return function() {
          try {
            return (0, cI.Kb)((0, KI.getOperatingSystem)(), SI.o)
          } catch (II) {
            return console.warn("[bloxd-wasm-client] the WebGL1 guess failed: guessing WebGL2", II), !1
          }
        }() ? "webgl1" : "webgl"
      }(II) : "none" === eI ? null : "string" === typeof eI && void 0 !== (0, AI.b)(II, eI) ? eI : (LI && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(eI)}, is none of this client's: guessing WebGL2's`), "webgl")
    }
    async function cL() {
      if (null === FI.g) return yL(null);
      const II = vL(FI.g, !0);
      return "webgl" === II && (0, JI.d)((0, JI.i)()).catch((() => {})), null === II ? null : FI.g[II]()
    }

    function JL() {
      if (null !== rI || null === FI.g) return;
      const II = vL(FI.g, !1);
      ("webgl" === II || "webgpu" === II && (0, SI.r)()) && (0, xI.b)()
    }
    let BL = null,
      hL = null,
      pL = null,
      zL = null;

    function dL() {
      return BL ??= GL().then((async II => {
        const LI = null !== II && !(0, cI.D)(II),
          eI = LI ? sI(II) : void 0,
          AI = LI && (0, GI.d)(),
          XI = {
            indirectHangs: LI && await (0, cI.cb)(II, window.location.search),
            storagePullBreaks: LI && (0, cI.wb)(II, window.location.search),
            firstInstanceBreaks: LI && (0, cI._)(II, window.location.search),
            splitPassBreaks: LI && (0, cI.tb)(II, window.location.search),
            earlySky: LI && (0, cI.Z)(II, window.location.search),
            instancedTerrain: LI ? (0, cI.gb)(II, window.location.search) : null,
            cellLight: LI && await (0, aI.j)("cellLight"),
            framesAhead: (0, cI.t)(window.location.search, LI ? II : null),
            webGpuRestores: !LI || (0, cI.Ab)(II, (0, hI.e)()),
            bufferCopiesCrash: LI && (0, cI.V)(II, window.location.search),
            firstVertex: LI ? (0, BI.f)(II.backend, window.location.search) : void 0,
            khrWarmLinks: eI,
            khrWarmGate: (KI = eI, function(II, LI) {
              return (void 0 === II || "gate_off" !== LI) && void 0
            }(KI, zI.b.khr_warm_gate_v1)),
            underwaterTwins: LI ? WI(II) : void 0,
            heldFrames: LI ? (0, pI.y)((0, pI.w)(II.backend), (0, cI.nb)(II, window.location.search) | (0, cI.yb)(II, window.location.search) | (0, cI.pb)(II, window.location.search)) : void 0,
            lifeformFold: LI ? (0, cI.ib)(II, window.location.search, AI) : null,
            iosWebKit15: LI ? AI : void 0,
            ios15SerialLinks: AI ? (0, fI.f)() : void 0
          };
        var KI;
        return hL = XI.indirectHangs, pL = !XI.webGpuRestores, zL = LI && "webgpu" === II.backend && null !== II.adapter && (0, yI.J)(II.adapter), XI
      })), BL
    }

    function CL() {
      return hL
    }

    function wL() {
      return pL
    }

    function mL() {
      return zL
    }
    async function UL() {
      const II = null === rI ? null : await rI;
      return null !== II && (0, cI.D)(II) && (rI = null, BL = null, hL = null, pL = null), GL()
    }
  },
  41682: (II, LI, eI) => {
    eI.d(LI, {
      e: () => SI,
      f: () => aI
    });
    var AI = eI(936);
    const XI = "provokingVertex";

    function aI(II, LI) {
      if ("webgl" !== II) return;
      const eI = new URLSearchParams(LI).get(XI);
      return "first" === eI || "last" !== eI && null
    }
    const KI = new WeakSet;

    function SI(II, LI) {
      var eI, XI;
      let aI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (eI = null === (XI = globalThis.navigator) || void 0 === XI ? void 0 : XI.userAgent) && void 0 !== eI ? eI : "";
      try {
        !1 === LI || KI.has(II) || (KI.add(II), II.addEventListener("webglcontextrestored", (() => {
          SI(II, LI, aI)
        })));
        const eI = II.getContext("webgl2");
        if (null === eI || eI.isContextLost()) return !1;
        if (!(null !== LI && void 0 !== LI ? LI : function(II, LI) {
            var eI, XI;
            const aI = II.getExtension("WEBGL_debug_renderer_info");
            if (null === aI) return !1;
            return function(II, LI, eI) {
              return eI.includes("Windows") && "adreno_6" === (0, AI.l)(II, LI)
            }(String(null !== (eI = II.getParameter(aI.UNMASKED_VENDOR_WEBGL)) && void 0 !== eI ? eI : ""), String(null !== (XI = II.getParameter(aI.UNMASKED_RENDERER_WEBGL)) && void 0 !== XI ? XI : ""), LI)
          }(eI, aI))) return !1;
        const XI = eI.getExtension("WEBGL_provoking_vertex");
        return null !== XI && (XI.provokingVertexWEBGL(XI.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
      } catch (fI) {
        return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", fI), !1
      }
    }
  },
  41700: (II, LI, eI) => {
    eI.d(LI, {
      e: () => GI,
      g: () => SI,
      h: () => uI,
      i: () => KI
    });
    var AI = eI(996),
      XI = eI(1008);
    let aI;

    function KI(II) {
      var LI;
      const eI = aI;
      return aI = void 0, null !== (LI = fI(II)) && void 0 !== LI ? LI : eI
    }

    function SI(II) {
      let LI;
      try {
        LI = fI(II), void 0 !== LI && (aI = LI, (0, XI.e)((0, AI.q)(LI.reason, LI.message)))
      } catch (eI) {
        console.warn("Couldn't keep the WebGPU loss's cause", eI)
      }
      return LI
    }

    function fI(II) {
      var LI;
      const eI = null === II || void 0 === II || null === (LI = II.oq) || void 0 === LI ? void 0 : LI.call(II),
        AI = null === II || void 0 === II ? void 0 : II.bq();
      if (void 0 === AI) return;
      const XI = new Error(AI);
      return void 0 !== eI && (XI.reason = eI), XI
    }

    function GI(II) {
      return II instanceof Error ? II : void 0
    }

    function uI(II, LI) {
      return "lost" !== II && "frames_refused" !== II ? {} : (0, AI.q)("frames_refused" === II ? II : null === LI || void 0 === LI ? void 0 : LI.reason, null === LI || void 0 === LI ? void 0 : LI.message)
    }
  },
  41737: (II, LI, eI) => {
    eI.d(LI, {
      d: () => KI,
      g: () => aI
    });
    var AI = eI(41746);
    const XI = new WeakSet;
    const aI = {
        webgpu: async () => (function() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
          if (void 0 === II || XI.has(II.prototype)) return;
          XI.add(II.prototype);
          const LI = II.prototype.requestDevice;
          II.prototype.requestDevice = function(II) {
            var eI;
            const XI = null !== (eI = null === II || void 0 === II ? void 0 : II.requiredLimits) && void 0 !== eI ? eI : {},
              aI = Object.keys(XI).filter((II => !(II in this.limits)));
            if (0 === aI.length) return LI.call(this, II);
            const KI = Object.fromEntries(Object.entries(XI).filter((II => {
              let [LI] = II;
              return LI in this.limits
            })));
            return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${aI.join(", ")}`), (0, AI.reportDroppedRequiredLimits)(aI), LI.call(this, {
              ...II,
              requiredLimits: KI
            })
          }
        }(), (await eI.e(7).then((() => eI(45162)))).bloxdWasmWebgpu),
        webgl: async () => (await eI.e(5).then((() => eI(45175)))).bloxdWasmWebgl,
        webgl1: async () => (await eI.e(6).then((() => eI(45183)))).bloxdWasmWebgl1
      },
      KI = async () => (await eI.e(4).then((() => eI(45195)))).compileAnimationPackInWasm
  },
  41731: (II, LI, eI) => {
    eI.d(LI, {
      c: () => GI
    });
    var AI = eI(936),
      XI = eI(121),
      aI = eI(784);
    const KI = new Set(["android", "ios"]);
    let SI = null;

    function fI() {
      return SI ??= function() {
        let II = null;
        try {
          var LI, eI, XI;
          const KI = document.createElement("canvas"),
            SI = {
              powerPreference: aI.d
            };
          if (II = null !== (LI = KI.getContext("webgl2", SI)) && void 0 !== LI ? LI : KI.getContext("webgl", SI), !II) return null;
          const fI = II.getExtension("WEBGL_debug_renderer_info");
          if (!fI) return "unknown";
          const GI = String(null !== (eI = II.getParameter(fI.UNMASKED_RENDERER_WEBGL)) && void 0 !== eI ? eI : "");
          return "" === GI ? "unknown" : (0, AI.l)(String(null !== (XI = II.getParameter(fI.UNMASKED_VENDOR_WEBGL)) && void 0 !== XI ? XI : ""), GI)
        } catch {
          return null
        } finally {
          try {
            var KI, SI;
            null === (KI = II) || void 0 === KI || null === (SI = KI.getExtension("WEBGL_lose_context")) || void 0 === SI || SI.loseContext()
          } catch {}
        }
      }(), SI
    }

    function GI(II) {
      const LI = (0, XI.pageOperatingSystem)();
      return null === LI ? null : function(II, LI, eI) {
        const XI = "software_adapter" === II.reason ? null : II.adapter,
          aI = null === XI || "" === XI.vendor ? null : (0, AI.k)(XI.vendor, XI.architecture);
        return null !== aI && "other_intel" !== aI ? aI : KI.has(LI) ? null : eI()
      }(II, LI, fI)
    }
  },
  39129: (II, LI, eI) => {
    eI.d(LI, {
      b: () => GI,
      f: () => TI,
      h: () => yI
    });
    var AI = eI(936),
      XI = eI(5786),
      aI = eI(121),
      KI = eI(775),
      SI = eI(1018);
    const fI = new Set;

    function GI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fI;
      if (SI.e) return;
      const LI = (0, aI.pageOperatingSystem)();
      if ("android" !== LI && "windows" !== LI) return;
      if ("windows" === LI) {
        if ((0, SI.d)("webgl_default")) return;
        return II => "qualcomm" === (0, aI.normaliseGpuVendor)((0, KI.b)(II).vendor)
      }
      const eI = (0, AI.t)();
      return null !== eI && II.has(eI) ? II => (0, AI.r)((0, KI.b)(II).vendor, eI) : "compat" === (0, XI.g)() ? function(II) {
        if (null !== II && XI.d.has(II)) return;
        return LI => {
          const {
            vendor: eI,
            architecture: SI
          } = (0, KI.b)(LI);
          return null !== II ? function(II, LI) {
            return (0, AI.r)(II, LI) || (0, AI.k)(II, "") === LI
          }(eI, II) : !uI.has((0, aI.normaliseGpuVendor)(eI)) && !XI.d.has((0, AI.k)(eI, SI))
        }
      }(eI) : void 0
    }
    const uI = new Set(["arm", "powervr"]);

    function yI(II, LI) {
      return "override" === II ? () => !0 : LI()
    }
    async function TI() {
      try {
        const II = GI(),
          LI = navigator.gpu;
        if (void 0 === II || void 0 === LI) return !1;
        const eI = await (0, KI.n)(LI, {
          seed: !1,
          compatibility: II
        });
        return "string" !== typeof eI && eI.compatibility && !(0, KI.i)(eI.adapter)
      } catch (II) {
        return console.error("WebGPU compatibility-mode adapter request failed.", II), !1
      }
    }
  },
  41692: (II, LI, eI) => {
    eI.d(LI, {
      b: () => SI,
      e: () => fI
    });
    var AI = eI(784);
    let XI = !1;

    function aI() {
      let II = null;
      try {
        return II = document.createElement("canvas").getContext("webgl2"), null !== II
      } catch {
        return !1
      } finally {
        try {
          var LI, eI;
          null === (LI = II) || void 0 === LI || null === (eI = LI.getExtension("WEBGL_lose_context")) || void 0 === eI || eI.loseContext()
        } catch {}
      }
    }

    function KI() {
      "hidden" === document.visibilityState && (XI = !1, document.removeEventListener("visibilitychange", KI))
    }

    function SI() {
      XI || "visible" !== document.visibilityState || !(0, AI.r)() && !aI() || (XI = !0, document.addEventListener("visibilitychange", KI))
    }

    function fI() {
      return XI || aI()
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);